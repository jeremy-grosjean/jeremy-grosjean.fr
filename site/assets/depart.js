/* jeremy-grosjean.fr — juste avant le premier affichage : thème et taille du texte choisis, langue du visiteur, heure locale,
   et nom déchiffré sans attendre le reste. En ligne, outils/preparer.py l'intègre à la page (autorisé par son empreinte dans la CSP). */
(() => {
  'use strict';
  const H = document.documentElement, lit = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  H.classList.add('js');
  /* App de l'écran d'accueil : connue dès la première image. Sur iPhone, iOS peut annoncer un écran trop court : la vraie hauteur l'accompagne (voir app.css) */
  try { if (matchMedia('(display-mode: standalone)').matches || navigator.standalone === true) { H.classList.add('app-mode'); if (/iPhone|iPod/.test(navigator.userAgent)) H.style.setProperty('--ecran', Math.max(screen.width, screen.height) + 'px'); } } catch (e) {}
  /* Réglages gardés sur l'appareil : appliqués tout de suite, aucun changement d'aspect pendant le chargement */
  const th = lit('jg-theme'); if (th === 'light' || th === 'dark') H.dataset.theme = th;
  try { const a = JSON.parse(lit('jg-a11y') || '{}') || {}; if (/^(s|l|xl)$/.test(a.size)) H.dataset.size = a.size; if (a.contrast) H.dataset.contrast = '1'; if (a.font) H.dataset.font = '1'; H.classList.toggle('sans-neige', a.season === false); } catch (e) {}

  /* Navigateurs plus anciens (iPhone sous iOS 15, Windows 7…) : coins arrondis des dessins */
  const C2 = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype;
  if (C2 && !C2.roundRect) C2.roundRect = function (x, y, w, h, r) {
    const R = (Array.isArray(r) ? r : [r]).map(v => Math.min(Math.abs(+v || 0), Math.abs(w) / 2, Math.abs(h) / 2)), a = R[0] || 0, b = R.length > 1 ? R[1] : a, c = R.length > 2 ? R[2] : a, d = R.length > 3 ? R[3] : b;
    this.moveTo(x + a, y); this.lineTo(x + w - b, y); this.arcTo(x + w, y, x + w, y + b, b); this.lineTo(x + w, y + h - c); this.arcTo(x + w, y + h, x + w - c, y + h, c);
    this.lineTo(x + d, y + h); this.arcTo(x, y + h, x, y + h - d, d); this.lineTo(x, y + a); this.arcTo(x, y, x + a, y, a); this.closePath();
  };

  /* Langue : celle choisie sur le site, sinon la première langue du navigateur que le site parle */
  const LANGUES = ['fr', 'en', 'zh-Hans', 'zh-Hant', 'yue', 'ko'];
  function detecte() {
    const list = (navigator.languages && navigator.languages.length ? [...navigator.languages] : [navigator.language || 'fr']).map(l => String(l).toLowerCase());
    for (const l of list) {
      if (l.startsWith('fr')) return 'fr';
      if (l.startsWith('yue') || l === 'zh-hk' || l === 'zh-mo' || /^zh-hant-(hk|mo)$/.test(l)) return 'yue';
      if (l.startsWith('zh-hant') || l === 'zh-tw') return 'zh-Hant';
      if (l.startsWith('zh')) return 'zh-Hans';
      if (l.startsWith('ko')) return 'ko';
      if (l.startsWith('en')) return 'en';
    }
    return 'en';
  }
  const lg = LANGUES.includes(lit('jg-lang')) ? lit('jg-lang') : detecte();
  if (lg !== 'fr') H.dataset.attend = lg; /* la page écrite en français attend ses textes avant de se montrer (le nom, lui, est déjà là) */

  /* Date de Paris (heure d'été : du dernier dimanche de mars au dernier dimanche d'octobre), sans attendre les outils du navigateur :
     la place de la 2e horloge (visiteur d'un autre fuseau) et celle du décor de saison sont prévues dès la première image */
  {
    const d = new Date(), an = d.getUTCFullYear(), dim = m => { const x = new Date(Date.UTC(an, m, 31, 1)); return x - x.getUTCDay() * 864e5; };
    const ete = +d >= dim(2) && +d < dim(9), p = new Date(+d + (ete ? 72e5 : 36e5)), md = (p.getUTCMonth() + 1) * 100 + p.getUTCDate();
    H.classList.toggle('has-local', d.getTimezoneOffset() !== (ete ? -120 : -60));
    const reprise = 1 + ((8 - new Date(Date.UTC(p.getUTCFullYear(), 0, 1)).getUTCDay()) % 7 || 7), hiver = md >= 1201 || md < 100 + reprise; /* même règle que seasonNow (app.js) */
    H.classList.toggle('has-snow', hiver); H.classList.toggle('a-decor', hiver || (md >= 1001 && md <= 1130) || (md >= 320 && md <= 415) || (md >= 207 && md <= 214) || md === 501 || md === 714);
  }

  /* Trusted Types : les seules adresses de script ajoutées après coup (service worker, textes d'une langue, atelier, fêtes, fiches…) */
  const scriptOk = u => { if (u === '/sw.js' || /^\/assets\/(l\/(fr|en|ko|yue|zh-Hans|zh-Hant)|atelier|fiches|metier|series|trousse|base|dossiers|pratique|fetes|moments|hiver|bonhomme|noel|traineau|bruits|voix)\.js(\?v=[0-9a-f]{10})?$/.test(u)) return u; throw new TypeError('adresse refusée'); };
  let pol = null; try { if (window.trustedTypes && trustedTypes.createPolicy) pol = trustedTypes.createPolicy('jg', { createScriptURL: scriptOk }); } catch (e) {}
  const scriptSur = u => pol ? pol.createScriptURL(u) : scriptOk(u);

  /* Textes : dans les sources, les 6 langues sont déjà dans la page ; en ligne, un fichier par langue (outils/langues.js) et seul celui du visiteur est téléchargé */
  const TEXTES = {}, enCours = {};
  const charge = l => enCours[l] || (enCours[l] = new Promise((oui, non) => {
    if (!TEXTES[l]) { non(new Error(l)); return; }
    const s = document.createElement('script'); s.src = scriptSur(TEXTES[l]);
    s.onload = () => { if (window.JG_I18N && window.JG_I18N[l]) oui(l); else s.onerror(); };
    s.onerror = () => { delete enCours[l]; s.remove(); non(new Error(l)); };
    document.head.append(s);
  }));
  const D = { langues: LANGUES, lang: lg, charge, scriptSur, textes: TEXTES };
  if (TEXTES[lg]) D.pret = charge(lg).catch(() => { D.lang = 'fr'; return charge('fr'); }); /* réseau capricieux : le français, déjà écrit dans la page */

  /* Nom déchiffré : largeur fixe pendant l'effet, rien ne bouge autour ; le vrai nom est déjà là pour les lecteurs d'écran */
  const SIGNES = '!<>-_\\/[]{}=+*^?#01ABCDEFX';
  D.nom = new Promise(fin => {
    const cherche = () => {
      /* L'accueil est centré : le nom se montre quand tout l'accueil est lu, pour ne pas glisser au fil du téléchargement */
      const n = document.getElementById('nameFx'); if (!n || !document.querySelector('.site-foot ~ *')) { if (document.readyState === 'loading') requestAnimationFrame(cherche); else { H.dataset.nom = '1'; fin(); } return; }
      H.dataset.nom = '1';
      const plein = n.textContent, tx = n.firstChild; if (!plein || !tx || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) { fin(); return; } /* animations réduites : le nom, tout de suite */
      let k = 0; const total = plein.length * 3, large = () => { n.style.width = ''; tx.nodeValue = plein; const w = n.getBoundingClientRect().width; if (w) n.style.width = Math.ceil(w * 100) / 100 + 'px'; };
      const tourne = () => { const t = tx.nodeValue; large(); tx.nodeValue = t; }; addEventListener('resize', tourne); /* téléphone tourné pendant l'effet */
      n.classList.add('dechiffre'); large();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (k <= total && tx.parentNode === n) { const t = tx.nodeValue; large(); tx.nodeValue = t; } }, () => {});
      const pas = () => {
        if (tx.parentNode !== n) { fini(); return; }
        const i0 = (k / 3) | 0, max = n.getBoundingClientRect().width + 1;
        const tire = s => plein.split('').map((c, i) => (i < i0 || c === ' ') ? c : s[(Math.random() * s.length) | 0]).join('');
        tx.nodeValue = tire(SIGNES);
        for (let e = 0; e < 3 && n.scrollWidth > max; e++) tx.nodeValue = tire('!-/[]1'); /* signes trop larges : on ne garde que les étroits */
        if (k++ < total) setTimeout(pas, 28); else { tx.nodeValue = plein; fini(); }
      };
      const fini = () => { removeEventListener('resize', tourne); n.classList.remove('dechiffre'); n.style.width = ''; fin(); };
      /* La première image montre le vrai nom (c'est elle que mesurent les outils de vitesse), puis l'effet commence */
      requestAnimationFrame(() => setTimeout(pas, 40));
    };
    requestAnimationFrame(cherche);
  });
  window.JG_DEPART = D;
})();
