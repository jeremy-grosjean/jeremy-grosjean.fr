/* jeremy-grosjean.fr — service worker : le site reste disponible sans connexion.
   Pages : réseau d'abord (toujours la dernière version en ligne). La copie locale prend le relais sans connexion,
   si le serveur est en panne, ou si rien n'arrive au bout de 3 secondes.
   Fichiers versionnés (?v=…) : copie locale d'abord, gardée seulement si son contenu correspond à son empreinte.
   Aucune donnée personnelle n'est stockée. */
'use strict';
const VERSION = '97bb9348e6b4';
const CACHE = 'jg-' + VERSION;
const PRECACHE = ["/", "/mentions-legales.html", "/accessibilite.html", "/404.html", "/favicon.ico?v=207d79eba8", "/favicon.svg?v=3b2a8a60bb", "/apple-touch-icon.png?v=8f2070778e", "/site.webmanifest?v=f3b98af3eb", "/assets/fonts/sora.woff2?v=44c784d8e4", "/assets/depart.js?v=778d878200", "/assets/app.css?v=c624d1542d", "/assets/i18n.js?v=6bfac1840d", "/assets/labs.js?v=20998f7cc8", "/assets/labs2.js?v=71b7a50b1e", "/assets/labs3.js?v=f30826f6e3", "/assets/labs4.js?v=adaf99e57b", "/assets/labs5.js?v=0d302186af", "/assets/labs6.js?v=0a920b5efe", "/assets/labs7.js?v=3b207b1036", "/assets/labs8.js?v=13fc6d0f49", "/assets/labs9.js?v=a3c4788b31", "/assets/neige.js?v=024e700812", "/assets/plus.js?v=415ed0b285", "/assets/news.js?v=5b80be41d3", "/assets/app.js?v=dec7ad3f00", "/assets/status.js", "/assets/jg.webp?v=e6d93e3817", "/assets/metier.js?v=fb96ac2ebb", "/assets/trousse.js?v=372620614a", "/assets/base.js?v=eac081e126", "/assets/dossiers.js?v=3b4d31962a", "/assets/pratique.js?v=446b293f3f", "/assets/atelier.js?v=8eb47bd5e4", "/assets/fiches.js?v=1296e5dab5", "/qr.svg?v=01808b37a7", "/assets/traineau.js?v=837973e918", "/assets/noel.js?v=2b00fab54d", "/assets/fetes.js?v=f9b5993f89", "/assets/hiver.js?v=a4c9b9b228", "/qr-contact.svg?v=149e618002", "/assets/legal.css?v=f8220623ed", "/assets/legal.js?v=e7f63e2a55", "/assets/a11y.js?v=c7a891bfeb", "/assets/404.css?v=ece785718c", "/assets/404.js?v=314ec3e13b", "/icon-192.png"];
const LANGUES = [];
const PATIENCE = 3000;

/* « ?v= » est le début de l'empreinte SHA-256 du fichier : un fichier coupé, abîmé ou remplacé en route n'est jamais gardé */
const V = /[?&]v=([0-9a-f]{10})\b/;
async function sain(u, r) {
  const v = V.exec(u); if (!v) return true;
  const h = new Uint8Array(await crypto.subtle.digest('SHA-256', await r.clone().arrayBuffer()));
  return Array.from(h.slice(0, 5), b => b.toString(16).padStart(2, '0')).join('') === v[1];
}
/* Un fichier pour le mode hors ligne : déjà là sous la même empreinte, il n'est pas retéléchargé */
async function prends(u) {
  const v = V.test(u), deja = v && await caches.match(u); if (deja && await sain(u, deja)) return deja;
  for (const cache of v ? ['default', 'reload'] : ['no-cache']) {
    const r = await fetch(u, { cache });
    if (!r.ok) throw new Error(u + ' → ' + r.status);
    if (await sain(u, r)) return r;
  }
  throw new Error(u + ' : contenu inattendu');
}
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(PRECACHE.map(u => prends(u).then(r => c.put(u, r))))).then(() => self.skipWaiting())
    .catch(async err => { console.warn('[sw] installation impossible :', err && err.message); await caches.delete(CACHE); throw err; }));
});
self.addEventListener('activate', e => {
  /* Chrome, Edge, Android : la page est demandée au serveur pendant que le service worker démarre, pas après.
     Pas ailleurs : sans connexion, Firefox afficherait une page d'erreur au lieu de la copie, et Safari peut rester bloqué (essayé) */
  const n = navigator.userAgentData && self.registration.navigationPreload;
  e.waitUntil(Promise.all([caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('jg-') && k !== CACHE).map(k => caches.delete(k)))), n && n.enable().catch(() => {})])
    .then(() => self.clients.claim()));
});

/* Réseau d'abord ; la copie prend le relais sans connexion, serveur en panne, ou réseau muet */
async function relais(reseau, copie) {
  const r = await Promise.race([reseau.catch(() => null), new Promise(f => setTimeout(f, PATIENCE))]);
  return r && r.status < 500 ? r : await copie() || r || reseau;
}
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.searchParams.has('mesure')) return; /* « Ma connexion est-elle stable ? » (trousse.js) : toujours le vrai réseau, jamais gardé */
  const garde = cle => res => {
    if (res.ok && res.type === 'basic') { const copie = res.clone(), p = sain(req.url, copie).then(b => b && caches.open(CACHE).then(c => c.put(cle, copie))).catch(() => {}); try { e.waitUntil(p); } catch (x) {} }
    return res;
  };
  if (req.mode === 'navigate') {
    const reseau = Promise.resolve(e.preloadResponse).catch(() => null).then(r => r || fetch(req)).then(garde(url.pathname));
    e.waitUntil(Promise.race([reseau.catch(() => {}), new Promise(f => setTimeout(f, 10000))])); /* si la copie s'affiche, la page à jour est quand même rangée pour la prochaine fois */
    e.respondWith(relais(reseau, () => caches.match(url.pathname).then(hit => hit || caches.match('/'))));
  } else if (url.searchParams.has('v')) {
    /* fichier versionné : son contenu ne change jamais, la copie locale suffit */
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(garde(req))));
  } else {
    /* autres fichiers (relevés de supervision, images…) */
    e.respondWith(relais(fetch(req).then(garde(req)), () => caches.match(req, { ignoreSearch: true })));
  }
});
/* Textes de la langue affichée (un fichier par langue) : gardés à la demande de la page, pour l'usage hors connexion */
self.addEventListener('message', e => {
  if (e.origin && e.origin !== self.location.origin) return;
  const u = LANGUES.find(x => x === (e.data && e.data.garde)); if (!u) return; /* seulement les fichiers de cette version */
  e.waitUntil(caches.open(CACHE).then(c => c.match(u).then(h => h || prends(u).then(r => c.put(u, r)))).catch(() => {}));
});
