/* jeremy-grosjean.fr — Lot 127 : la trousse du technicien : la base de pannes et trente-six outils pour « Tout chercher » (atelier.js), chargés avec lui.
   Lien décortiqué, en-têtes d'e-mail, fin de suivi des systèmes, fiche technique, connexion, accents cassés, QR du Wi-Fi, extensions, BIOS…
   et la porte d'entrée de la base de 200 pannes, dont le texte (base.js) n'est téléchargé qu'à sa première ouverture.
   Tout est calculé dans l'appareil : un lien collé n'est jamais ouvert, un texte collé n'est jamais envoyé ni gardé. */
'use strict';
window.JG_TROUSSE = function (K) {
  const { pane, bt, V, mk, esc, plur, nb, norme, juste, faux, copier, A } = K;
  let nid = 0;
  const champ = (nom, val, type = 'text', aide = '') => { const id = 'trf' + ++nid; return [`<label for="${id}">${nom}</label>` + (type === 'zone' ? `<textarea id="${id}" class="haut" spellcheck="false" autocapitalize="off" placeholder="${esc(aide)}">${esc(val)}</textarea>` : `<input id="${id}" type="${type}" value="${esc(val)}" placeholder="${esc(aide)}" autocomplete="off" autocapitalize="off" spellcheck="false">`), id]; };
  const ligne = (a, b) => `<div class="rg"><b>${esc(a)}</b><span>${esc(b)}</span></div>`;
  const avis = (n, titre, x) => `<div class="tr-avis n${n}"><b>${esc(titre)}</b>${x ? `<span>${esc(x)}</span>` : ''}</div>`;
  const chips = (e, L) => { const c = mk('div', 'chips'); L.forEach(([n, f]) => bt(c, esc(n), f, 'chip-btn')); e.append(c); return c; };
  const el = (e, id) => e.querySelector('#' + id);

  /* ================= 1. Décortiquer un lien ================= */
  const COURTS = new Set('bit.ly tinyurl.com t.ly is.gd cutt.ly rb.gy ow.ly t.co goo.gl rebrand.ly shorturl.at lnkd.in s.id v.gd urlz.fr bl.ink tiny.cc'.split(' '));
  const DOUBLES = new Set('co.uk org.uk gov.uk ac.uk com.au com.br co.jp co.kr com.cn com.hk com.tw co.nz co.za com.tr com.mx gouv.fr asso.fr com.fr'.split(' '));
  const LOUCHES = new Set('top xyz click icu cfd sbs zip mov shop live site online lol rest buzz quest cam fit monster bond'.split(' '));
  const MARQUES = [
    ['Microsoft', 'microsoft office365 office outlook onedrive sharepoint', 'microsoft.com microsoftonline.com live.com office.com office365.com outlook.com sharepoint.com windows.com cloud.microsoft aka.ms msauth.net'],
    ['Google', 'google gmail', 'google.com google.fr gmail.com youtube.com googleusercontent.com'], ['Apple', 'apple icloud', 'apple.com icloud.com'], ['Amazon', 'amazon', 'amazon.fr amazon.com'], ['PayPal', 'paypal', 'paypal.com'], ['Netflix', 'netflix', 'netflix.com'],
    ['Facebook', 'facebook', 'facebook.com'], ['Instagram', 'instagram', 'instagram.com'], ['WhatsApp', 'whatsapp', 'whatsapp.com wa.me'], ['LinkedIn', 'linkedin', 'linkedin.com lnkd.in'],
    ['La Poste', 'laposte colissimo', 'laposte.fr laposte.net colissimo.fr'], ['Chronopost', 'chronopost', 'chronopost.fr'], ['Mondial Relay', 'mondialrelay', 'mondialrelay.fr mondialrelay.com'],
    ['l’Assurance maladie', 'ameli', 'ameli.fr'], ['les impôts', 'impots', 'impots.gouv.fr'], ['l’ANTAI (amendes)', 'antai amendes', 'antai.gouv.fr amendes.gouv.fr'], ['la CAF', 'caf', 'caf.fr'], ['FranceConnect', 'franceconnect', 'franceconnect.gouv.fr'],
    ['Crédit Agricole', 'creditagricole', 'credit-agricole.fr credit-agricole.com'], ['Crédit Mutuel', 'creditmutuel', 'creditmutuel.fr creditmutuel.com'], ['BNP Paribas', 'bnpparibas', 'bnpparibas bnpparibas.net bnpparibas.com'], ['Société Générale', 'societegenerale', 'societegenerale.fr societegenerale.com'], ['La Banque Postale', 'labanquepostale', 'labanquepostale.fr'], ['Caisse d’Épargne', 'caisseepargne', 'caisse-epargne.fr'],
    ['Orange', 'orange', 'orange.fr orange.com'], ['SFR', 'sfr', 'sfr.fr'], ['EDF', 'edf', 'edf.fr'], ['SNCF', 'sncf', 'sncf-connect.com sncf.com'], ['leboncoin', 'leboncoin', 'leboncoin.fr'], ['Vinted', 'vinted', 'vinted.fr vinted.com'], ['DocuSign', 'docusign', 'docusign.com docusign.net docusign.fr'], ['Adobe', 'adobe', 'adobe.com']
  ].map(([n, m, d]) => [n, m.split(' '), d.split(' ')]);
  const site = h => { const p = h.split('.'); if (p.length < 3) return h; const k = DOUBLES.has(p.slice(-2).join('.')) ? 3 : 2; return p.slice(-k).join('.'); };
  const deguise = s => s.replace(/-/g, '').replace(/0/g, 'o').replace(/1/g, 'l').replace(/3/g, 'e').replace(/5/g, 's').replace(/rn/g, 'm').replace(/vv/g, 'w');
  function deballe(u) { /* les protections de messagerie et les redirections connues cachent la vraie adresse */
    const q = n => { const v = u.searchParams.get(n); return v && /^https?:\/\//i.test(v) ? v : null; }, h = u.hostname;
    if (/(^|\.)safelinks\.protection\.outlook\.com$/.test(h)) return [q('url'), 'la protection des liens de Microsoft'];
    const m = /(^|\.)urldefense\.(com|us)$/.test(h) && u.href.match(/__(https?:\/?\/?.+?)__;/); if (m) return [m[1].replace(/^(https?):\/*/, '$1://'), 'la protection Proofpoint'];
    if (/(^|\.)google\.[a-z.]+$/.test(h) && u.pathname === '/url') return [q('url') || q('q'), 'une redirection de Google'];
    if (/^l\.(facebook|instagram)\.com$/.test(h)) return [q('u'), 'une redirection de Meta'];
    return [null];
  }
  function lien(texte) {
    let s = String(texte).trim().replace(/^[<"'«\s]+|[>"'»\s]+$/g, ''); if (!s) return null; if (/\s/.test(s)) s = (s.match(/https?:\/\/\S+/i) || [s.split(/\s+/)[0]])[0];
    const sans = !/^[a-z][a-z0-9+.-]*:/i.test(s); let u; try { u = new URL(sans ? 'https://' + s : s); } catch (e) { return null; }
    if (!/^https?:$/.test(u.protocol)) return { u, autre: u.protocol.replace(':', '') }; if (!u.hostname.includes('.') && u.hostname !== 'localhost') return null;
    const [vrai, par] = deballe(u); if (vrai) { const r = lien(vrai); if (r) { r.par = par; return r; } }
    const h = u.hostname.replace(/\.$/, ''), ip = /^(\d+\.){3}\d+$|^\[/.test(h), d = ip ? h : site(h), nu = d.split('.')[0], S = [], dit = (n, t, x) => S.push([n, t, x]);
    const off = MARQUES.find(m => m[2].some(x => d === x || h === x || h.endsWith('.' + x)));
    if (ip) dit(2, 'Une adresse chiffrée à la place d’un nom', 'Un vrai service ne se présente presque jamais ainsi à un usager.');
    if (u.username) dit(2, 'Un @ dans l’adresse', `Tout ce qui est avant le @ est un leurre (« ${u.username.slice(0, 40)} »). Le vrai site est après.`);
    if (/xn--/.test(h)) dit(2, 'Des lettres étrangères déguisées', 'Une lettre d’un autre alphabet peut imiter un « a » ou un « o ».');
    if (!off && !ip) {
      const faux = MARQUES.find(m => m[1].some(x => x.length > 4 && deguise(nu).includes(x) && !nu.replace(/-/g, '').includes(x)));
      const cite = MARQUES.find(m => m[1].some(x => (h + u.pathname).toLowerCase().split(/[^a-z0-9]+/).includes(x) || (x.length > 5 && h.replace(/[.-]/g, '').includes(x))));
      if (faux) dit(2, `Ce nom imite ${faux[0]}`, `« ${nu} » se lit presque comme le vrai. L’adresse officielle finit par ${faux[2][0]}.`);
      else if (cite) dit(2, `L’adresse cite ${cite[0]}, mais ce n’est pas son site`, `Le vrai finit par ${cite[2][0]}. Ici, le site est ${d}.`);
    }
    if (COURTS.has(d) || COURTS.has(h)) dit(1, 'Un lien raccourci', 'Il cache la vraie destination. Demandez l’adresse complète à l’expéditeur.');
    if (u.protocol === 'http:' && !sans) dit(1, 'Pas de chiffrement (http)', 'Ne tapez ni mot de passe ni carte bancaire sur ce site.');
    if (LOUCHES.has(h.split('.').pop())) dit(1, `Une fin en « .${h.split('.').pop()} »`, 'Elle existe, mais les arnaques l’utilisent souvent.');
    if (nu.split('-').length > 3 || h.split('.').length > 5) dit(1, 'Un nom très découpé', 'Beaucoup de tirets ou de points servent souvent à noyer le vrai nom.');
    if (u.port) dit(1, `Un port inhabituel (${u.port})`, 'Normal pour un outil interne, étrange pour un site public.');
    if (/\.(exe|scr|js|vbs|bat|cmd|msi|iso|lnk|hta|apk|ps1|jar)$/i.test(u.pathname)) dit(2, 'Ce lien télécharge un programme', 'Ne l’ouvrez que si vous l’avez demandé, sur un site que vous connaissez.');
    if (/https?(:|%3a)/i.test(u.search)) dit(1, 'Une autre adresse est cachée dedans', 'Le lien peut vous renvoyer ailleurs.');
    return { u, h, d, ip, off, S, n: S.reduce((a, x) => Math.max(a, x[0]), 0) };
  }
  function vueLien(k) {
    const [h, id] = champ('Collez l’adresse. Elle ne sera pas ouverte.', '', 'text', 'https://…'), e = pane(k, '', h), i = el(e, id), r = mk('div'); r.setAttribute('role', 'status'); i.setAttribute('inputmode', 'url');
    const go = () => { const v = i.value.trim(); if (!v) { r.textContent = ''; return; } const L = lien(v);
      if (!L) { V(r).h = avis(1, 'Ce n’est pas une adresse de site', 'Copiez le lien entier : clic droit dessus, puis « Copier le lien ». Sur un téléphone, gardez le doigt appuyé.'); return; }
      if (L.autre) { V(r).h = avis(L.autre === 'mailto' || L.autre === 'tel' ? 0 : 2, L.autre === 'mailto' ? 'Ce lien ouvre un e-mail' : L.autre === 'tel' ? 'Ce lien appelle un numéro' : `Un lien « ${L.autre} »`, L.autre === 'mailto' || L.autre === 'tel' ? 'Vérifiez l’adresse ou le numéro avant de continuer.' : 'Il ne mène pas à un site ordinaire : n’y touchez pas.'); return; }
      const T = L.n === 2 ? 'Piège probable' : L.n === 1 ? 'Méfiance' : L.off ? `Ce site appartient bien à ${L.off[0]}` : 'Rien d’anormal dans l’adresse', X = L.n === 2 ? 'Ne l’ouvrez pas. Montrez-le au support.' : L.n ? 'Vérifiez par un autre moyen avant de l’ouvrir.' : L.off ? 'L’adresse est la bonne. Le message qui la donne peut quand même mentir.' : 'Cela ne prouve pas que le site est honnête : vérifiez aussi qui vous l’envoie.';
      V(r).h = avis(L.n, T, X) + `<div class="tr-url"><span>${esc(L.u.protocol)}//${esc(L.h.slice(0, L.h.length - L.d.length))}</span><b>${esc(L.d)}</b><span>${esc((L.u.pathname + L.u.search).slice(0, 160))}</span></div><p>Le vrai site, c’est le morceau en gras. Tout le reste peut être écrit pour tromper.</p>` + (L.par ? avis(0, 'Vraie adresse retrouvée', `Elle était cachée derrière ${L.par}.`) : '') + L.S.map(x => avis(x[0], x[1], x[2])).join('');
    };
    i.addEventListener('input', go); e.append(r);
    chips(e, [['Un exemple piégé', () => { i.value = 'https://microsoft.com-connexion-compte.top/login'; go(); }], ['Un exemple honnête', () => { i.value = 'https://support.microsoft.com/fr-fr/windows'; go(); }], ['Effacer', () => { i.value = ''; go(); i.focus(); }]]);
  }

  /* ================= 2. Lire les en-têtes d'un e-mail ================= */
  const octets = (b, cs) => { try { return new TextDecoder(cs || 'utf-8').decode(Uint8Array.from(b)); } catch (e) { return String.fromCharCode(...b); } };
  const decodeMime = s => s.replace(/(=\?[^?]+\?[bq]\?[^?]*\?=)\s+(?==\?)/gi, '$1').replace(/=\?([^?]+)\?([bq])\?([^?]*)\?=/gi, (m, cs, t, x) => { try { return octets(t.toLowerCase() === 'b' ? [...atob(x)].map(c => c.charCodeAt(0)) : [...x.replace(/_/g, ' ').replace(/=([0-9a-f]{2})/gi, (y, h) => String.fromCharCode(parseInt(h, 16)))].map(c => c.charCodeAt(0)), cs); } catch (e) { return m; } });
  const domaine = s => { const m = String(s || '').match(/@([a-z0-9.-]+\.[a-z]{2,})/i); return m ? m[1].toLowerCase() : ''; };
  const dure = s => s < 60 ? plur(Math.round(s), 'seconde') : s < 5400 ? plur(Math.round(s / 60), 'minute') : s < 172800 ? plur(Math.round(s / 3600), 'heure') : plur(Math.round(s / 86400), 'jour');
  function entetes(texte) {
    const H = []; for (const l of String(texte).replace(/\r/g, '').replace(/\n[ \t]+/g, ' ').split('\n')) { const m = l.match(/^\s*([A-Za-z][A-Za-z0-9-]+):\s*(.*)$/); if (m) H.push([m[1].toLowerCase(), m[2].trim()]); }
    const un = n => { const x = H.find(y => y[0] === n); return x ? decodeMime(x[1]) : ''; }, de = un('from'), R = H.filter(x => x[0] === 'received'); if (!de && !R.length) return null;
    const auth = H.filter(x => /^(arc-)?authentication-results$/.test(x[0])).sort((a, b) => a[0].length - b[0].length).map(x => x[1]).join(' ; '), test = n => { const m = auth.match(new RegExp(`\\b${n}=(\\w+)`, 'i')); return m ? m[1].toLowerCase() : ''; };
    const E = R.map(x => { const t = Date.parse((x[1].split(';').pop() || '').replace(/\([^)]*\)/g, '').trim()), m = x[1].match(/\bby\s+([^\s;]+)/i), f = x[1].match(/\bfrom\s+([^\s;]+)/i); return { t, par: m ? m[1] : '', de: f ? f[1] : '' }; }).reverse();
    const T = E.filter(x => !isNaN(x.t)), total = T.length > 1 ? Math.max(0, (T[T.length - 1].t - T[0].t) / 1000) : null; let long = null; T.forEach((x, i) => { if (i) { const s = (x.t - T[i - 1].t) / 1000; if (!long || s > long.s) long = { s, par: x.par }; } });
    const dd = domaine(de), dr = domaine(un('reply-to')), dp = domaine(un('return-path')), spf = test('spf'), dkim = test('dkim'), dmarc = test('dmarc'), S = [], dit = (n, t, x) => S.push([n, t, x]);
    if (dmarc === 'fail') dit(2, 'Le nom affiché n’est pas confirmé (DMARC)', `Rien ne prouve que ce message vient vraiment de ${dd || 'ce domaine'}.`); else if (dmarc === 'pass') dit(0, 'Le nom affiché est confirmé (DMARC)', `Le message vient bien de ${dd}. Cela ne dit pas si son contenu est honnête.`);
    if (spf && !/^(pass|none|neutral)$/.test(spf) && dmarc !== 'pass') dit(1, 'Envoyé par un serveur non autorisé (SPF)', 'Le domaine ne reconnaît pas ce serveur d’envoi.');
    if (dkim === 'fail' && dmarc !== 'pass') dit(1, 'Signature abîmée (DKIM)', 'Le message a été modifié en route, ou la signature est fausse.');
    if (dr && dd && site(dr) !== site(dd)) dit(2, 'Votre réponse partirait ailleurs', `Le message dit venir de ${dd}, mais la réponse irait à ${dr}.`);
    if (dp && dd && site(dp) !== site(dd) && dmarc !== 'pass') dit(1, 'L’expéditeur technique est différent', `Envoyé par ${dp}. C’est normal pour une lettre d’information, suspect pour une personne.`);
    const nom = de.replace(/<[^>]*>/, ''), dn = domaine(nom); if (dn && dd && site(dn) !== site(dd)) dit(2, 'Le nom contient une fausse adresse', `On lit ${dn}, mais la vraie adresse est chez ${dd}.`);
    if (long && long.s > 600) dit(1, `Le message a attendu ${dure(long.s)}`, `Le retard vient de l’étape ${long.par || 'inconnue'}.`);
    if (!S.length) dit(0, 'Aucun signal d’alerte', auth ? 'Les contrôles présents sont corrects.' : 'Ces en-têtes ne contiennent pas le résultat des contrôles.');
    return { de, a: un('reply-to'), rp: un('return-path'), obj: un('subject'), date: un('date'), n: R.length, total, E, spf, dkim, dmarc, S: S.sort((x, y) => y[0] - x[0]) };
  }
  const EX_ENTETES = `Return-Path: <envoi@serveur-promo.example.net>
Received: from mx.example.org (mx.example.org [203.0.113.5]) by boite.example.org; Mon, 4 Jan 2027 09:31:12 +0100
Received: from serveur-promo.example.net (198.51.100.23) by mx.example.org; Mon, 4 Jan 2027 09:12:40 +0100
Authentication-Results: mx.example.org; spf=softfail smtp.mailfrom=serveur-promo.example.net; dkim=none; dmarc=fail header.from=example.com
From: "Service informatique" <support@example.com>
Reply-To: validation@example.net
Subject: =?utf-8?Q?Votre_bo=C3=AEte_sera_ferm=C3=A9e_ce_soir?=
Date: Mon, 4 Jan 2027 09:12:38 +0100`;
  function vueEntetes(k) {
    const [h, id] = champ('Collez les en-têtes du message', '', 'zone', 'Received: from …'), e = pane(k, '', h), z = el(e, id), r = mk('div'); r.setAttribute('role', 'status');
    const dit = x => ({ pass: 'réussi', fail: 'échoué', softfail: 'douteux', none: 'absent', neutral: 'sans avis', temperror: 'erreur passagère', permerror: 'mal réglé' }[x] || x || 'non indiqué');
    const go = () => { const v = z.value.trim(); if (!v) { r.textContent = ''; return; } const X = entetes(v); if (!X) { V(r).h = avis(1, 'Aucun en-tête reconnu', 'Le texte doit contenir des lignes comme « From: » et « Received: ».'); return; }
      V(r).h = X.S.map(x => avis(x[0], x[1], x[2])).join('') + ligne('De', X.de || 'absent') + (X.a ? ligne('Répondre à', X.a) : '') + (X.rp ? ligne('Envoyé par', X.rp) : '') + (X.obj ? ligne('Objet', X.obj) : '') + (X.date ? ligne('Date', X.date) : '') + ligne('Trajet', plur(X.n, 'étape') + (X.total != null ? `, ${dure(X.total)} en tout` : '')) + ligne('Contrôles', `SPF ${dit(X.spf)}, DKIM ${dit(X.dkim)}, DMARC ${dit(X.dmarc)}`) + (X.E.length ? '<h3>Le chemin du message</h3><ol class="tr-etapes">' + X.E.map(x => `<li>${esc(x.par || x.de || 'serveur inconnu')}${isNaN(x.t) ? '' : ` <small>${esc(new Date(x.t).toLocaleTimeString('fr-FR'))}</small>`}</li>`).join('') + '</ol>' : ''); };
    z.addEventListener('input', go); e.append(r); chips(e, [['Voir un exemple', () => { z.value = EX_ENTETES; go(); r.scrollIntoView({ block: 'nearest' }); }], ['Effacer', () => { z.value = ''; go(); z.focus(); }]]);
    const a = mk('div'); V(a).h = '<h3>Où les trouver ?</h3>' + ligne('Outlook classique', 'Ouvrir le message, Fichier, Propriétés, puis « En-têtes Internet ».') + ligne('Nouvel Outlook, navigateur', 'Les trois points du message, Afficher, puis les détails ou la source.') + ligne('Gmail', 'Les trois points du message, « Afficher l’original ».') + ligne('Mail sur Mac', 'Présentation, Message, « Tous les en-têtes ».'); e.append(a);
  }

  /* ================= 3. Mon système est-il encore suivi ? (dates relevées sur les pages officielles de Microsoft, janvier 2027) ================= */
  const VERIFIE = '2 janvier 2027', SUIVI = [
    ['Windows', [['Windows 11, version 26H2', '2028-10-10', '2029-10-09'], ['Windows 11, version 25H2', '2027-10-12', '2028-10-10'], ['Windows 11, version 24H2', '2026-10-13', '2027-10-12'], ['Windows 11, version 23H2', '2025-11-11', '2026-11-10'], ['Windows 10', '2025-10-14', '', 'Un PC personnel inscrit au programme de prolongation (ESU) reçoit encore les correctifs de sécurité jusqu’au 12 octobre 2027.'], ['Windows 8.1', '2023-01-10'], ['Windows 7', '2020-01-14']]],
    ['Office', [['Microsoft 365 (abonnement)', 'oui'], ['Office 2024', '2029-10-09'], ['Office 2021', '2026-10-13'], ['Office 2019 et 2016', '2025-10-14']]],
    ['Mac', [['macOS 27 Golden Gate', 'oui'], ['macOS 26 Tahoe', 'oui'], ['macOS 15 Sequoia', 'oui'], ['macOS 14 Sonoma', 'non', '', 'Apple n’annonce pas de date de fin, mais corrige surtout les trois dernières versions.'], ['macOS 13 et avant', 'non']]]
  ];
  function vueSuivi(k) {
    const e = pane(k, '', '<div class="g-tabs"></div>'), g = e.firstChild, r = mk('div'), now = Date.now(), jours = d => Math.ceil((Date.parse(d + 'T23:59:59Z') - now) / 864e5), date = d => new Date(d + 'T12:00:00Z').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }).replace(/^1 /, '1er ');
    const etat = d => { if (d === 'oui') return [0, 'Suivi']; if (d === 'non') return [2, 'Plus suivi']; const j = jours(d); return j < 0 ? [2, `Plus suivi depuis le ${date(d)}`] : j < 200 ? [1, `Jusqu’au ${date(d)} : à préparer`] : [0, `Suivi jusqu’au ${date(d)}`]; };
    const vue = i => { [...g.children].forEach((b, j) => b.setAttribute('aria-pressed', String(i === j))); V(r).h = SUIVI[i][1].map(([n, a, b, x]) => { const s = etat(a); let t = s[1]; if (b) { const s2 = etat(b); t = `Famille et Pro : ${s[1].toLowerCase()}. Entreprise et Éducation : ${s2[1].toLowerCase()}.`; return avis(Math.min(s[0], s2[0]), n, t); } return avis(s[0], n, t + (x ? `. ${x}` : '.')); }).join('') + (i ? '' : '<p>Pour connaître votre version : Win + R, tapez <code>winver</code>, puis Entrée.</p>') + `<p><small>Dates relevées le ${VERIFIE} sur les pages de Microsoft${i === 2 ? ' et d’après les correctifs publiés par Apple' : ''}.</small></p>`; };
    SUIVI.forEach((x, i) => bt(g, x[0], () => vue(i))); e.append(r); vue(0);
    const p = mk('p', '', 'Un système qui n’est plus suivi marche encore, mais ses failles ne sont plus réparées. C’est la première raison d’en changer.'); e.append(p);
  }

  /* ================= 4. Ma fiche technique pour le ticket ================= */
  async function machine() {
    const u = navigator.userAgent, d = navigator.userAgentData; let nav = '', sys = ''; const v = re => { const m = u.match(re); return m ? m[1] : ''; };
    if (/Edg\//.test(u)) nav = 'Edge ' + v(/Edg\/(\d+)/); else if (/OPR\//.test(u)) nav = 'Opera ' + v(/OPR\/(\d+)/); else if (/Firefox\/|FxiOS\//.test(u)) nav = 'Firefox ' + v(/(?:Firefox|FxiOS)\/(\d+)/); else if (/Chrome\/|CriOS\//.test(u)) nav = 'Chrome ou équivalent ' + v(/(?:Chrome|CriOS)\/(\d+)/); else if (/Safari\//.test(u)) nav = 'Safari ' + v(/Version\/([\d.]+)/);
    try { if (d && d.getHighEntropyValues) { const x = await d.getHighEntropyValues(['platformVersion', 'model']), n = parseInt(x.platformVersion, 10); if (d.platform === 'Windows') sys = n >= 13 ? 'Windows 11' : n > 0 ? 'Windows 10' : 'Windows, ancienne version'; else if (d.platform === 'macOS') sys = 'macOS ' + x.platformVersion.split('.').slice(0, 2).join('.'); else if (d.platform === 'Android') sys = 'Android ' + n + (x.model ? `, ${x.model}` : ''); else sys = d.platform; } } catch (e) {}
    if (!sys) sys = /iPhone/.test(u) ? 'iPhone (version : Réglages, Général, Informations)' : /iPad/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1) ? 'iPad (version : Réglages, Général, Informations)' : /Windows/.test(u) ? 'Windows (version : Win + R, winver)' : /Android/.test(u) ? 'Android' : /Mac/.test(u) ? 'Mac (version : menu Pomme, À propos de ce Mac)' : /Linux/.test(u) ? 'Linux' : 'non reconnu';
    const r = Math.round(devicePixelRatio * 100) / 100, c = navigator.connection, q = f => matchMedia(f).matches, tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return [['Système', sys], ['Navigateur', nav.trim() || 'non reconnu'], ['Écran', `${Math.round(screen.width * r)} × ${Math.round(screen.height * r)}, affichage à ${nb(r * 100, 0)} %`], ['Fenêtre', `${innerWidth} × ${innerHeight}`], ['Toucher', navigator.maxTouchPoints > 0 ? 'oui' : 'non'], ['Langue', navigator.language], ['Heure de l’appareil', `${new Date().toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })} (${tz})`], ['Connexion', navigator.onLine ? 'en ligne' + (c && c.effectiveType ? `, débit ressenti « ${c.effectiveType} »` : '') : 'hors connexion'], ['Cookies', navigator.cookieEnabled ? 'acceptés' : 'refusés'], ['Mode sombre', q('(prefers-color-scheme: dark)') ? 'oui' : 'non'], ...(navigator.deviceMemory ? [['Mémoire', `au moins ${navigator.deviceMemory} Go`]] : []), ...(navigator.hardwareConcurrency ? [['Processeur', plur(navigator.hardwareConcurrency, 'cœur')]] : [])];
  }
  function vueFiche(k) {
    const e = pane(k, '', '<p>Lu à l’instant dans votre navigateur. Rien n’est envoyé.</p>'), r = mk('div'); e.append(r);
    machine().then(L => { if (!k.actif()) return; V(r).h = L.map(x => ligne(x[0], x[1])).join(''); const [h, id] = champ('Le problème, en une phrase (facultatif)', '', 'text', 'La page reste blanche'), z = mk('div'); V(z).h = h; e.append(...z.childNodes); bt(e, 'Copier pour le ticket', () => { const p = el(e, id).value.trim(); copier((p ? `Problème : ${p}\n\n` : '') + L.map(x => `${x[0]} : ${x[1]}`).join('\n') + '\nNom du poste : '); }, 'suite'); });
  }

  /* ================= 5. Ma connexion est-elle stable ? Trente petites images de ce site, chronométrées ================= */
  function vueStable(k) {
    const e = pane(k, '', '<div class="tr-barres" role="img" aria-label="Temps de chaque aller et retour"></div><div role="status"></div>'), g = e.firstChild, r = e.lastChild; let tour = 0;
    const un = () => new Promise(f => { const i = new Image(), t = performance.now(); let fini = 0; const fin = x => { if (!fini) { fini = 1; f(x); } }; i.onload = () => fin(performance.now() - t); i.onerror = () => fin(null); setTimeout(() => fin(null), 4000); i.src = `/favicon.svg?mesure=${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`; });
    const go = async () => {
      const moi = ++tour, T = []; b.disabled = true; g.textContent = ''; V(r).h = '<p>Mesure en cours…</p>'; await un(); /* le premier ouvre la connexion : il ne compte pas */
      for (let i = 0; i < 30; i++) { if (!k.actif() || moi !== tour) return; const x = await un(); T.push(x); const s = mk('i', x == null ? 'perdu' : x > 400 ? 'lent' : ''); s.style.height = (x == null ? 100 : Math.max(5, Math.min(100, x / 6))) + '%'; g.append(s); await new Promise(f => setTimeout(f, 90)); }
      if (!k.actif() || moi !== tour) return; b.disabled = false; b.textContent = 'Recommencer';
      const B = T.filter(x => x != null).sort((a, c) => a - c), P = T.length - B.length; if (!B.length) { V(r).h = avis(2, 'Aucune réponse', 'L’appareil semble hors connexion.'); faux(); return; }
      const med = B[B.length >> 1], haut = B[Math.min(B.length - 1, Math.floor(B.length * .95))], var_ = haut - med, n = P > 1 || med > 500 ? 2 : P || var_ > 150 || med > 200 ? 1 : 0;
      V(r).h = avis(n, ['Connexion stable', 'Connexion irrégulière', 'Connexion instable'][n], ['Une réunion avec caméra devrait bien se passer.', 'Une réunion peut saccader : rapprochez-vous de la box ou coupez la caméra.', 'Passez par un câble ou par le partage de connexion du téléphone.'][n]) + ligne('Temps habituel', `${nb(med, 0)} millisecondes`) + ligne('Les plus lents', `${nb(haut, 0)} millisecondes`) + ligne('Perdus', P ? `${P} sur ${T.length}` : 'aucun') + '<p><small>Cette mesure dit si la connexion est régulière, pas son débit. Mesurez près de la box, puis là où cela saccade : la différence donne la réponse.</small></p>'; if (!n) juste();
    };
    const b = bt(e, 'Mesurer', go, 'suite');
  }

  /* ================= 6. Réparer des accents cassés ================= */
  const W1252 = '€\x81‚ƒ„…†‡ˆ‰Š‹Œ\x8dŽ\x8f\x90‘’“”•–—˜™š›œ\x9džŸ', OCT = new Map([...W1252].map((c, i) => [c, 128 + i])); for (let i = 160; i < 256; i++) OCT.set(String.fromCharCode(i), i);
  const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: '’', nbsp: ' ', eacute: 'é', egrave: 'è', ecirc: 'ê', euml: 'ë', agrave: 'à', acirc: 'â', ccedil: 'ç', icirc: 'î', iuml: 'ï', ocirc: 'ô', ouml: 'ö', ugrave: 'ù', ucirc: 'û', uuml: 'ü', oelig: 'œ', aelig: 'æ', Eacute: 'É', Egrave: 'È', Ecirc: 'Ê', Agrave: 'À', Acirc: 'Â', Ccedil: 'Ç', Ocirc: 'Ô', Icirc: 'Î', Ugrave: 'Ù', OElig: 'Œ', laquo: '«', raquo: '»', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', hellip: '…', ndash: '–', mdash: '—', euro: '€', deg: '°', middot: '·', bull: '•', copy: '©', reg: '®', trade: '™' };
  const utf8 = b => { try { return new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(b)); } catch (e) { return null; } };
  function repare(s) {
    const fait = new Set(); let x = String(s);
    for (let t = 0; t < 4; t++) {
      const avant = x;
      x = x.replace(/=\r?\n/g, m => /=[0-9A-F]{2}/.test(avant) ? '' : m).replace(/(?:=[0-9A-F]{2})+/g, m => { const r = utf8(m.slice(1).split('=').map(h => parseInt(h, 16))); if (r == null || /[\0-\x08]/.test(r)) return m; fait.add('texte d’e-mail encodé (=C3=A9)'); return r; });
      x = x.replace(/(?:%[0-9A-F]{2})+/gi, m => { const r = utf8(m.slice(1).split('%').map(h => parseInt(h, 16))); if (r == null) return m; fait.add('adresse Web encodée (%C3%A9)'); return r; });
      x = x.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, n) => { const r = n[0] === '#' ? String.fromCodePoint(Math.min(0x10ffff, parseInt(n.slice(/x/i.test(n[1]) ? 2 : 1), /x/i.test(n[1]) ? 16 : 10) || 32)) : ENT[n]; if (!r) return m; fait.add('code de page Web (&eacute;)'); return r; });
      x = x.replace(/\\u([0-9a-f]{4})/gi, (m, h) => { fait.add('code de programme (\\u00e9)'); return String.fromCharCode(parseInt(h, 16)); });
      x = x.replace(/[\x80-\xff€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ]{2,}/g, m => { const B = [...m].map(c => OCT.get(c) || c.charCodeAt(0)), r = utf8(B); if (r == null || r.length >= m.length) return m; fait.add('texte UTF-8 lu comme du Windows (Ã©)'); return r; });
      if (x === avant) break;
    }
    if ([...fait].some(f => f.includes('UTF-8'))) x = x.replace(/Ã[ \xa0]{1,2}(?=\S)/g, 'à '); /* l'espace insécable du « à » abîmé s'est perdue en route */
    return { x, fait: [...fait], perdu: (x.match(/\ufffd/g) || []).length };
  }
  function vueAccents(k) {
    const [h, id] = champ('Collez le texte abîmé', '', 'zone', 'RÃ©union dÃ©placÃ©e'), e = pane(k, '', h), z = el(e, id), r = mk('div'); let R = null; r.setAttribute('role', 'status');
    const go = () => { if (!z.value.trim()) { r.textContent = ''; R = null; return; } R = repare(z.value); const ok = R.x !== z.value; V(r).h = avis(ok ? 0 : 1, ok ? 'Texte réparé' : 'Rien à réparer dans ce texte', ok ? `Cause : ${R.fait.join(', puis ')}.` : 'Les accents semblent corrects.') + (R.perdu ? avis(2, `${plur(R.perdu, 'lettre')} perdue${R.perdu > 1 ? 's' : ''} pour de bon`, 'Le signe � remplace une lettre effacée. Demandez le fichier d’origine.') : '') + '<div class="res"></div>'; r.querySelector('.res').textContent = R.x; };
    z.addEventListener('input', go); e.append(r); bt(e, 'Copier le texte réparé', () => { if (R) copier(R.x); else z.focus(); }, 'suite'); chips(e, [['Voir un exemple', () => { z.value = 'La rÃ©union est dÃ©placÃ©e Ã  14 h, salle dâ€™Ã©tude nÂ° 3. L&eacute;a apportera les caf=C3=A9s.'; go(); }], ['Effacer', () => { z.value = ''; go(); z.focus(); }]]);
    e.append(mk('p', '', 'Pour l’éviter dans Excel : Données, À partir d’un fichier texte/CSV, origine « Unicode (UTF-8) ».'));
  }

  /* ================= 7. QR code du Wi-Fi ================= */
  /* QR code (ISO/IEC 18004, mode octet, correction M, versions 1 à 13) */
  const ECC = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22], BL = [0, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9];
  const brut = v => { let r = (16 * v + 128) * v + 64; if (v >= 2) { const n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v >= 7) r -= 36; } return r; }, cap = v => Math.floor(brut(v) / 8) - ECC[v] * BL[v];
  const mul = (x, y) => { let z = 0; for (let i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z; };
  const diviseur = d => { const r = new Array(d - 1).fill(0).concat([1]); let q = 1; for (let i = 0; i < d; i++) { for (let j = 0; j < d; j++) { r[j] = mul(r[j], q); if (j + 1 < d) r[j] ^= r[j + 1]; } q = mul(q, 2); } return r; };
  const reste = (data, div) => { const r = new Array(div.length).fill(0); data.forEach(b => { const f = b ^ r.shift(); r.push(0); div.forEach((c, i) => { r[i] ^= mul(c, f); }); }); return r; };
  function qr(texte) {
    const data = Array.from(new TextEncoder().encode(texte)); let v = 1; for (; v < 14; v++) if (4 + (v <= 9 ? 8 : 16) + data.length * 8 <= cap(v) * 8) break; if (v > 13) return null;
    const bits = [], aj = (x, n) => { for (let i = n - 1; i >= 0; i--) bits.push((x >>> i) & 1); }; aj(4, 4); aj(data.length, v <= 9 ? 8 : 16); data.forEach(b => aj(b, 8)); const total = cap(v) * 8; aj(0, Math.min(4, total - bits.length)); aj(0, (8 - bits.length % 8) % 8); for (let p = 0xEC; bits.length < total; p ^= 0xEC ^ 0x11) aj(p, 8);
    const cw = []; for (let i = 0; i < bits.length; i += 8) cw.push(parseInt(bits.slice(i, i + 8).join(''), 2));
    const bl = BL[v], ec = ECC[v], raw = Math.floor(brut(v) / 8), courts = bl - raw % bl, long = Math.floor(raw / bl), div = diviseur(ec), blocs = []; for (let i = 0, p = 0; i < bl; i++) { const d = cw.slice(p, p + long - ec + (i < courts ? 0 : 1)); p += d.length; const s = reste(d, div); if (i < courts) d.push(0); blocs.push(d.concat(s)); }
    const tout = []; for (let i = 0; i < blocs[0].length; i++) blocs.forEach((b, j) => { if (i !== long - ec || j >= courts) tout.push(b[i]); });
    const T = v * 4 + 17, mod = [], fn = []; for (let i = 0; i < T; i++) { mod.push(new Array(T).fill(false)); fn.push(new Array(T).fill(false)); } const set = (x, y, b) => { mod[y][x] = b; fn[y][x] = true; };
    for (let i = 0; i < T; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    const oeil = (x, y) => { for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const a = x + dx, b = y + dy; if (a >= 0 && a < T && b >= 0 && b < T) { const d = Math.max(Math.abs(dx), Math.abs(dy)); set(a, b, d !== 2 && d !== 4); } } }; oeil(3, 3); oeil(T - 4, 3); oeil(3, T - 4);
    const al = []; if (v > 1) { const n = Math.floor(v / 7) + 2, pas = Math.floor((v * 4 + n * 2 + 1) / (n * 2 - 2)) * 2; for (let i = 0; i < n - 1; i++) al.push(v * 4 + 10 - i * pas); al.push(6); al.reverse(); }
    al.forEach((ax, i) => al.forEach((ay, j) => { const n = al.length - 1; if ((i === 0 && j === 0) || (i === 0 && j === n) || (i === n && j === 0)) return; for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1); }));
    const format = m => { let r = m; for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537); const b = (m << 10 | r) ^ 0x5412, g = i => ((b >>> i) & 1) !== 0; for (let i = 0; i < 6; i++) set(8, i, g(i)); set(8, 7, g(6)); set(8, 8, g(7)); set(7, 8, g(8)); for (let i = 9; i < 15; i++) set(14 - i, 8, g(i)); for (let i = 0; i < 8; i++) set(T - 1 - i, 8, g(i)); for (let i = 8; i < 15; i++) set(8, T - 15 + i, g(i)); set(8, T - 8, true); }; format(0);
    if (v >= 7) { let r = v; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1F25); const b = v << 12 | r; for (let i = 0; i < 18; i++) { const x = ((b >>> i) & 1) !== 0, a = T - 11 + i % 3, c = Math.floor(i / 3); set(a, c, x); set(c, a, x); } }
    let i = 0; for (let d = T - 1; d >= 1; d -= 2) { if (d === 6) d = 5; for (let q = 0; q < T; q++) for (let j = 0; j < 2; j++) { const x = d - j, y = ((d + 1) & 2) === 0 ? T - 1 - q : q; if (!fn[y][x] && i < tout.length * 8) { mod[y][x] = ((tout[i >>> 3] >>> (7 - (i & 7))) & 1) !== 0; i++; } } }
    const M = [(x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, x => x % 3 === 0, (x, y) => (x + y) % 3 === 0, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => x * y % 2 + x * y % 3 === 0, (x, y) => (x * y % 2 + x * y % 3) % 2 === 0, (x, y) => ((x + y) % 2 + x * y % 3) % 2 === 0];
    const masque = m => { for (let y = 0; y < T; y++) for (let x = 0; x < T; x++) if (!fn[y][x] && M[m](x, y)) mod[y][x] = !mod[y][x]; }, suites = l => { let s = 0, r = 1; for (let q = 1; q <= l.length; q++) { if (q < l.length && l[q] === l[q - 1]) r++; else { if (r >= 5) s += r - 2; r = 1; } } return s; };
    const peine = () => { let p = 0, noir = 0; for (let y = 0; y < T; y++) { const C = mod.map(r => r[y]); p += suites(mod[y]) + suites(C); [mod[y], C].forEach(l => { const s = l.map(b => b ? '1' : '0').join(''); for (let q = 0; q <= T - 11; q++) { const z = s.substr(q, 11); if (z === '10111010000' || z === '00001011101') p += 40; } }); mod[y].forEach(b => { if (b) noir++; }); } for (let y = 0; y < T - 1; y++) for (let x = 0; x < T - 1; x++) { const c = mod[y][x]; if (c === mod[y][x + 1] && c === mod[y + 1][x] && c === mod[y + 1][x + 1]) p += 3; } return p + (Math.ceil(Math.abs(noir * 20 - T * T * 10) / (T * T)) - 1) * 10; };
    let mieux = 0, mini = Infinity; for (let m = 0; m < 8; m++) { masque(m); format(m); const q = peine(); if (q < mini) { mini = q; mieux = m; } masque(m); } masque(mieux); format(mieux); return mod;
  }
  function qrDessin(texte, nom) {
    const m = qr(texte); if (!m) return null; const n = m.length, N = 'http://www.w3.org/2000/svg', s = document.createElementNS(N, 'svg'), f = document.createElementNS(N, 'rect'), p = document.createElementNS(N, 'path'); let d = '';
    m.forEach((l, y) => { for (let x = 0; x < n; x++) if (l[x]) { let w = 1; while (l[x + w]) w++; d += `M${x + 4} ${y + 4}h${w}v1h-${w}z`; x += w; } });
    s.setAttribute('viewBox', `0 0 ${n + 8} ${n + 8}`); s.setAttribute('role', 'img'); s.setAttribute('aria-label', 'QR code : ' + nom); f.setAttribute('width', n + 8); f.setAttribute('height', n + 8); f.setAttribute('fill', '#fff'); p.setAttribute('d', d); p.setAttribute('fill', '#0b1026'); s.append(f, p); return s;
  }
  /* Impression au format A5, comme les fiches de dépannage (styles : #fichePrint) */
  function imprime(icone, titre, corps, pied, format) {
    let z = document.getElementById('fichePrint'); if (!z) { z = mk('section'); z.id = 'fichePrint'; document.body.append(z); } z.textContent = ''; z.append(mk('p', 'fp-i', icone), mk('h1', '', titre), ...corps); if (pied) { const b = mk('div', 'fp-bas'); b.append(...pied); z.append(b); }
    const B = document.body.classList, fin = () => { B.remove('fiche-print'); if (format) B.remove(format); removeEventListener('afterprint', fin); }; B.add('fiche-print'); if (format) B.add(format); addEventListener('afterprint', fin); A.SND.key(); setTimeout(() => { window.print(); setTimeout(fin, 1500); }, 60);
  }
  function vueQr(k) {
    const [h1, a] = champ('Nom du réseau', '', 'text', 'Maison-5G'), [h2, b] = champ('Mot de passe (il reste dans votre appareil)', '', 'text', ''), e = pane(k, '', h1 + h2 + '<div class="tr-qr" role="status"></div>'), n = el(e, a), m = el(e, b), q = e.querySelector('.tr-qr'); let txt = '';
    const ech = s => s.replace(/([\\;,:"])/g, '\\$1'), go = () => { const r = n.value.trim(); q.textContent = ''; if (!r) { txt = ''; q.append(mk('p', '', 'Tapez le nom du réseau : le QR code se dessine tout seul.')); return; } txt = `WIFI:T:${m.value ? 'WPA' : 'nopass'};S:${ech(r)};${m.value ? `P:${ech(m.value)};` : ''};`; const s = qrDessin(txt, 'Wi-Fi ' + r); if (!s) { txt = ''; q.append(mk('p', '', 'Trop long pour un QR code.')); return; } q.append(s, mk('p', '', m.value ? 'Visez-le avec l’appareil photo : le téléphone se connecte tout seul.' : 'Réseau sans mot de passe.')); };
    n.addEventListener('input', go); m.addEventListener('input', go); go();
    bt(e, 'Enregistrer l’image', () => { const M = txt && qr(txt); if (!M) { n.focus(); return; } const T = M.length + 8, z = 12, c = mk('canvas'); c.width = c.height = T * z; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.fillStyle = '#0b1026'; M.forEach((l, y) => l.forEach((v, x) => { if (v) g.fillRect((x + 4) * z, (y + 4) * z, z, z); })); c.toBlob(o => { if (!o) return; const u = URL.createObjectURL(o), l = mk('a'); l.href = u; l.download = 'wifi-qr-code.png'; document.body.append(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); }); }, 'suite');
    bt(e, 'Imprimer, pour l’accueil ou la salle d’attente', () => { if (!txt) { n.focus(); return; } const s = qrDessin(txt, 'Wi-Fi'), g = mk('div', 'fp-qr'); g.append(s); imprime('📶', 'Wi-Fi : ' + n.value.trim(), [g, mk('p', '', 'Ouvrez l’appareil photo et visez ce carré.')]); });
    e.append(mk('p', '', 'Pour vos invités seulement : au travail, ne partagez jamais le Wi-Fi interne.'));
  }

  /* ================= 8. Avec quoi ouvrir ce fichier ? ================= */
  const EXT = `heic|Photo d’iPhone|Photos sur Windows 11 (extension HEIF gratuite), Aperçu sur Mac
webp|Image de site Web|Tous les navigateurs, Photos
svg|Dessin qui s’agrandit sans flou|Navigateur, Inkscape
psd|Image Photoshop|Photoshop, GIMP
raw cr2 cr3 nef arw dng|Photo brute d’appareil|Photos avec l’extension d’images brutes, Lightroom
odt|Texte LibreOffice|Word, LibreOffice
ods|Tableur LibreOffice|Excel, LibreOffice
odp|Présentation LibreOffice|PowerPoint, LibreOffice
pages|Texte de Mac|icloud.com, ou demander une version PDF
numbers|Tableur de Mac|icloud.com, ou demander une version Excel
key|Présentation de Mac|icloud.com, ou demander une version PowerPoint
docx|Document Word|Word, LibreOffice
xlsx|Classeur Excel|Excel, LibreOffice
pptx|Présentation PowerPoint|PowerPoint, LibreOffice
csv|Tableau en texte simple|Excel, par Données, À partir d’un fichier texte
pdf|Document figé|Navigateur, Acrobat Reader
epub|Livre numérique|Livres sur Mac et iPhone, Calibre
msg|E-mail enregistré par Outlook|Outlook
eml|E-mail enregistré|Outlook, Thunderbird, Mail
pst ost|Boîte aux lettres Outlook|Outlook : ne pas double-cliquer, ne pas déplacer
ics|Rendez-vous|Outlook, Calendrier
vcf|Carte de visite|Contacts, Outlook
p7m p7s|E-mail ou document signé|Outlook avec le certificat ; demander une copie simple sinon
winmail.dat dat|Pièce jointe mal envoyée par Outlook|Demander à l’expéditeur d’envoyer en format HTML ou texte
zip|Dossier compressé|Clic droit, Extraire tout
rar 7z|Dossier compressé|Windows 11 à jour, 7-Zip
iso|Image de disque|Ne pas ouvrir si vous ne l’attendiez pas|2
dmg|Installateur de Mac|Mac seulement|1
pkg|Installateur de Mac|Mac seulement|1
exe msi|Programme ou installateur Windows|À installer seulement depuis le site de l’éditeur, ou par le support|2
apk|Application Android|Passer par le Play Store|2
js vbs wsf hta ps1 bat cmd scr lnk jar|Script ou raccourci qui peut tout faire sur l’ordinateur|Ne jamais ouvrir s’il vient d’un e-mail|2
html htm|Page Web|Navigateur. En pièce jointe, c’est souvent une fausse page de connexion|1
docm xlsm pptm|Document avec macros|Office, sans activer le contenu sauf si vous l’attendiez|1
one|Carnet OneNote|OneNote. En pièce jointe inattendue, méfiance|1
mp4 m4v|Vidéo|Lecteur multimédia, VLC
mkv avi|Vidéo|VLC
mov|Vidéo d’iPhone ou de Mac|Photos, VLC
mp3 m4a wav flac ogg opus|Son|Lecteur multimédia, VLC
srt vtt|Sous-titres|VLC, avec la vidéo du même nom
txt log|Texte simple|Bloc-notes
json xml yaml|Données pour programmes|Bloc-notes, navigateur
sql db sqlite|Base de données|Outil de base de données ; à transmettre à l’équipe concernée
dwg dxf|Plan|AutoCAD, ou une visionneuse gratuite
vsdx|Schéma Visio|Visio, ou Visio pour le Web
mpp|Planning Microsoft Project|Project, ou demander un PDF
ttf otf woff2|Police de caractères|Double-clic, puis Installer
torrent|Lien de téléchargement entre particuliers|À éviter au travail|1
tmp bak old|Copie provisoire ou ancienne|Renommer une copie avec la bonne fin, si vous la connaissez
crdownload part partial|Téléchargement interrompu|Recommencer le téléchargement
rdp|Connexion à un bureau distant|Bureau à distance. Reçu par e-mail : ne pas ouvrir|2
reg|Réglages de Windows|Ne jamais ouvrir sans savoir ce qu’il change|2
cer crt pfx p12|Certificat|À installer avec le support|1
md|Texte mis en forme simplement|Bloc-notes, éditeur de texte`.split('\n').map(l => { const [x, n, o, r] = l.split('|'); return { x: x.split(' '), n, o, r: +r || 0 }; });
  function vueExt(k) {
    const [h, id] = champ('La fin du nom, ou le nom entier', '', 'text', 'heic, facture.pdf.exe…'), e = pane(k, '', h), i = el(e, id), r = mk('div', 'tr-sous'); r.setAttribute('role', 'status');
    const carte = f => avis(f.r, `.${f.x.slice(0, 4).join(' .')}${f.x.length > 4 ? '…' : ''} : ${f.n}`, f.o + '.');
    const go = () => { const v = norme(i.value.trim()); if (!v) { V(r).h = `<p>${EXT.reduce((a, f) => a + f.x.length, 0)} formats connus. Le nom n’apparaît pas en entier ? Explorateur, Afficher, Afficher, « Extensions de noms de fichiers ».</p>`; return; }
      const P = v.replace(/^\.+/, '').split('.'), fin = P[P.length - 1].trim(), f = EXT.find(x => x.x.includes(fin) || x.x.includes(v)), avant = P.length > 2 && EXT.find(x => x.x.includes(P[P.length - 2].trim()));
      const L = f ? [f] : EXT.filter(x => x.x.some(y => y.startsWith(fin)) || norme(x.n + ' ' + x.o).includes(v)).slice(0, 8);
      V(r).h = (f && f.r === 2 && avant ? avis(2, 'Double extension : c’est un déguisement', `Ce fichier se fait passer pour un .${P[P.length - 2]}, mais c’est un .${fin}. Ne l’ouvrez pas et prévenez le support.`) : '') + (L.length ? L.map(carte).join('') : avis(1, 'Format inconnu ici', 'Demandez à l’expéditeur avec quel logiciel il l’a créé, ou une version PDF.')); };
    i.addEventListener('input', go); e.append(r); go(); chips(e, ['heic', 'pages', 'msg', 'facture.pdf.exe', '7z'].map(x => [x, () => { i.value = x; go(); }]));
    e.append(mk('p', '', 'Changer la fin du nom ne convertit pas le fichier : il faut l’exporter depuis son logiciel.'));
  }

  /* ================= 9. Touche du BIOS et du démarrage ================= */
  const BIOS = [['Dell', 'F2', 'F12'], ['HP', 'Échap, puis F10', 'Échap, puis F9'], ['Lenovo ThinkPad', 'Entrée, puis F1', 'F12'], ['Lenovo IdeaPad, Yoga', 'F2, ou le petit bouton Novo', 'F12, ou le petit bouton Novo'], ['Lenovo, ordinateur de bureau', 'F1', 'F12'], ['Acer', 'F2, ou Suppr', 'F12, à activer d’abord dans le BIOS'], ['Asus', 'F2, ou Suppr', 'Échap, ou F8'], ['Microsoft Surface', 'Volume haut et Marche', 'Volume bas et Marche'], ['MSI', 'Suppr', 'F11'], ['Gigabyte', 'Suppr, ou F2', 'F12'], ['Samsung', 'F2', 'Échap, ou F12'], ['Toshiba, Dynabook', 'F2', 'F12'], ['Fujitsu', 'F2', 'F12'], ['Mac à processeur Intel', 'pas de BIOS à régler', 'Option'], ['Mac à puce Apple', 'pas de BIOS à régler', 'garder le bouton Marche appuyé']];
  function vueBios(k) {
    const e = pane(k, '', '<label for="trBios">Marque de l’ordinateur</label><select id="trBios">' + BIOS.map(x => `<option>${x[0]}</option>`).join('') + '</select><div role="status"></div>'), s = e.querySelector('select'), r = e.querySelector('[role=status]');
    const go = () => { const x = BIOS[s.selectedIndex]; V(r).h = `<div class="res"><b>${x[1]}</b>\npour les réglages (BIOS, ou UEFI)</div><div class="res"><b>${x[2]}</b>\npour choisir le disque ou la clé au démarrage</div>`; }; s.addEventListener('change', go); go();
    const a = mk('div'); V(a).h = '<p>Éteignez, rallumez, et tapez la touche plusieurs fois dès la première seconde. Sur un portable, essayez aussi avec Fn. La touche peut varier d’un modèle à l’autre.</p><h3>Trop rapide ? Passez par Windows</h3><p>Paramètres, Système, Récupération, Démarrage avancé. Puis Dépannage, Options avancées, « Changer les paramètres du microprogramme UEFI ».</p>'; e.append(a);
    bt(e, 'Copier la commande : shutdown /r /fw /t 0', () => copier('shutdown /r /fw /t 0')); e.append(mk('p', '', 'À taper dans un terminal ouvert en administrateur. Elle redémarre tout de suite dans les réglages : enregistrez votre travail avant. Avec BitLocker, gardez la clé de récupération à portée de main. Dans le doute, ne changez rien.'));
  }

  /* ================= 10. Épeler au téléphone ================= */
  const FR = 'Anatole Berthe Célestin Désiré Eugène François Gaston Henri Irma Joseph Kléber Louis Marcel Nicolas Oscar Pierre Quintal Raoul Suzanne Thérèse Ursule Victor William Xavier Yvonne Zoé'.split(' '), INT = 'Alfa Bravo Charlie Delta Echo Foxtrot Golf Hotel India Juliett Kilo Lima Mike November Oscar Papa Quebec Romeo Sierra Tango Uniform Victor Whiskey X-ray Yankee Zulu'.split(' ');
  const SIGNES = { '-': 'tiret', _: 'tiret bas', '@': 'arobase', '.': 'point', '/': 'barre oblique', '\\': 'barre inversée', '#': 'dièse', '&': 'et commercial', '!': 'point d’exclamation', '?': 'point d’interrogation', '*': 'étoile', '+': 'plus', '=': 'égal', ':': 'deux-points', ';': 'point-virgule', ',': 'virgule', '(': 'parenthèse ouvrante', ')': 'parenthèse fermante', $: 'dollar', '€': 'euro', '%': 'pour cent', ' ': 'espace', 'é': 'e accent aigu', 'è': 'e accent grave', 'ê': 'e accent circonflexe', 'à': 'a accent grave', 'ç': 'c cédille', 'ù': 'u accent grave' };
  const epelle = (s, T) => [...s].map(c => { const l = c.toLowerCase(); if (/\d/.test(c)) return [c, `chiffre ${c}`]; if (SIGNES[l]) return [c, SIGNES[l]]; const i = l.normalize('NFD').charCodeAt(0) - 97; return i >= 0 && i < 26 ? [c, `${c !== l ? 'majuscule ' : ''}${T[i]}`] : [c, c]; });
  function vueEpeler(k) {
    const [h, id] = champ('Un nom, un code ou une adresse', 'PC-042', 'text'), e = pane(k, '', h + '<div class="g-tabs"></div><ol class="tr-epele" aria-live="polite"></ol>'), i = el(e, id), g = e.querySelector('.g-tabs'), o = e.querySelector('ol'); let T = FR; i.maxLength = 60;
    const go = () => { o.textContent = ''; epelle(i.value, T).forEach(([c, m]) => { const l = mk('li'); l.append(mk('b', '', c === ' ' ? '␣' : c), mk('span', '', m)); o.append(l); }); [...g.children].forEach((b, j) => b.setAttribute('aria-pressed', String(T === [FR, INT][j]))); };
    bt(g, 'Anatole, Berthe…', () => { T = FR; go(); }); bt(g, 'Alfa, Bravo…', () => { T = INT; go(); }); i.addEventListener('input', go); go(); bt(e, 'Copier l’épellation', () => copier(epelle(i.value, T).map(x => x[1]).join(', ')), 'suite');
    e.append(mk('p', '', 'Jamais un vrai mot de passe : ni à l’oral, ni ici.'));
  }

  /* ================= 11. Majuscules accentuées et symboles ================= */
  const SIG = [['Majuscules', 'É 0201|È 0200|Ê 0202|Ë 0203|À 0192|Â 0194|Ç 0199|Î 0206|Ï 0207|Ô 0212|Ù 0217|Û 0219|Œ 0140|Æ 0198'], ['Minuscules rares', 'œ 0156|æ 0230|ñ 0241|ö 0246|ü 0252|ä 0228|ß 0223|ø 0248|å 0229'], ['Ponctuation', '« 0171|» 0187|’ 0146|“ 0147|” 0148|– 0150|— 0151|… 0133|· 0183|• 0149'], ['Signes', '€ 0128|° 0176|² 0178|³ 0179|½ 0189|± 0177|× 0215|÷ 0247|µ 0181|§ 0167|© 0169|® 0174|™ 0153|→|✓|≤|≥|≠']].map(([n, L]) => [n, L.split('|').map(x => x.split(' '))]);
  function vueSignes(k) {
    const e = pane(k, '', '<div class="res" role="status">Touchez un signe : il est copié.</div>'), r = e.firstChild;
    SIG.forEach(([n, L]) => { e.append(mk('h3', '', n)); const g = mk('div', 'tr-signes'); L.forEach(([c, a]) => { const b = bt(g, esc(c), () => { copier(c); V(r).h = `<b>${esc(c)}</b>\n${a ? `Windows : Alt + ${a} sur le pavé numérique` : 'Pas de code Alt : Win + ; ouvre la liste des symboles'}`; }); if (a) b.title = 'Alt + ' + a; }); e.append(g); });
    const a = mk('div'); V(a).h = '<h3>Sans code</h3>' + ligne('Word', 'Tapez le mot en minuscules, sélectionnez-le, puis Maj + F3 : il passe en majuscules et garde ses accents.') + ligne('Mac', 'Activez Verr Maj, puis tapez é, è, à ou ç.') + ligne('Téléphone', 'Gardez le doigt sur la lettre.') + ligne('Partout sous Windows', 'Win + ; puis l’onglet des symboles.'); e.append(a);
  }

  /* ================= 12. Impact et urgence ================= */
  function vuePriorite(k) {
    const I = ['Une personne', 'Un service', 'Tout le monde'], U = ['Peut attendre', 'Gêne le travail', 'Travail arrêté'], D = [['P1, critique', 'Prévenir tout de suite un responsable, puis informer les usagers.', 2], ['P2, haute', 'À prendre avant le reste, avec des nouvelles régulières.', 2], ['P3, normale', 'À traiter dans le délai habituel.', 1], ['P4, basse', 'À planifier, avec une date annoncée.', 0], ['P5, à planifier', 'À regrouper avec d’autres demandes.', 0]]; let i = 0, u = 1;
    const e = pane(k, '', '<div class="tr-mat" role="group" aria-label="Impact et urgence"></div><div role="status"></div>'), g = e.firstChild, r = e.lastChild;
    const go = () => { g.textContent = ''; g.append(mk('span')); I.forEach(x => g.append(mk('span', 'h', x))); for (let y = 2; y >= 0; y--) { g.append(mk('span', 'h', U[y])); for (let x = 0; x < 3; x++) { const p = 4 - x - y, b = bt(g, 'P' + (p + 1), () => { i = x; u = y; go(); A.SND.key(); }, 'p' + (p + 1)); b.setAttribute('aria-pressed', String(x === i && y === u)); b.setAttribute('aria-label', `P${p + 1} : ${I[x].toLowerCase()}, ${U[y].toLowerCase()}`); } } const d = D[4 - i - u]; V(r).h = avis(d[2], d[0], d[1]) + `<p>« ${I[i]}, ${U[u].toLowerCase()} » : l’impact dit combien de personnes sont touchées, l’urgence dit combien de temps elles peuvent attendre.</p>`; };
    go(); e.append(mk('p', '', 'Une échéance proche compte aussi : une seule personne, mais un examen dans dix minutes, c’est « travail arrêté ».'));
  }

  /* ================= 13. Calculateur de réseau ================= */
  const ip = s => { const m = String(s).trim().match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/); if (!m || m.slice(1).some(x => +x > 255)) return null; return m.slice(1).reduce((a, x) => a * 256 + +x, 0); }, pt = n => [24, 16, 8, 0].map(b => Math.floor(n / 2 ** b) % 256).join('.');
  const genre = n => { const d = (a, b) => { const t = 2 ** (32 - b); return Math.floor(n / t) === Math.floor(ip(a) / t); }; return d('10.0.0.0', 8) || d('172.16.0.0', 12) || d('192.168.0.0', 16) ? 'Adresse privée : elle reste dans le réseau de la maison ou de l’entreprise.' : d('169.254.0.0', 16) ? 'Adresse de secours : l’ordinateur n’a pas reçu d’adresse. Vérifiez le câble, le Wi-Fi et le DHCP.' : d('127.0.0.0', 8) ? 'L’ordinateur lui-même.' : d('100.64.0.0', 10) ? 'Adresse partagée par l’opérateur (CGNAT).' : n >= ip('224.0.0.0') ? 'Adresse réservée, pas pour un ordinateur.' : 'Adresse publique : visible sur Internet.'; };
  function vueReseau(k) {
    const [h1, a] = champ('Adresse et masque', '192.168.1.42/24', 'text'), [h2, b] = champ('Une autre machine est-elle dans le même réseau ?', '', 'text', '192.168.1.200'), e = pane(k, '', h1 + '<div role="status"></div>' + h2 + '<div role="status"></div>'), i = el(e, a), j = el(e, b), [r, s] = e.querySelectorAll('[role=status]');
    const go = () => { const m = i.value.trim().match(/^([\d.]+)(?:\s*\/\s*(\d{1,2})|\s+([\d.]+))?$/), n = m && ip(m[1]); let c = m && m[2] ? +m[2] : 24; if (m && m[3]) { const q = ip(m[3]); c = q == null ? -1 : 32 - Math.log2(2 ** 32 - q); if (c % 1) c = -1; } if (n == null || c < 0 || c > 32) { V(r).h = avis(1, 'Adresse à compléter', 'Écrivez par exemple 192.168.1.42/24, ou 192.168.1.42 255.255.255.0.'); s.textContent = ''; return; }
      const t = 2 ** (32 - c), net = Math.floor(n / t) * t, fin = net + t - 1, nbh = c >= 31 ? t : t - 2; V(r).h = avis(0, `Réseau ${pt(net)}/${c}`, genre(n)) + ligne('Masque', pt(2 ** 32 - t)) + ligne('Première machine', pt(c >= 31 ? net : net + 1)) + ligne('Dernière machine', pt(c >= 31 ? fin : fin - 1)) + (c < 31 ? ligne('Diffusion', pt(fin)) : '') + ligne('Places', nb(nbh, 0) + (c < 31 ? ', dont en général une pour la passerelle' : ''));
      const o = ip(j.value), v = j.value.trim(); if (!v) { s.textContent = ''; return; } if (o == null) { V(s).h = avis(1, 'Deuxième adresse à compléter', ''); return; } const meme = Math.floor(o / t) === Math.floor(n / t); V(s).h = avis(meme ? 0 : 1, meme ? 'Même réseau' : 'Un autre réseau', meme ? 'Les deux machines se parlent directement.' : 'Elles passent par la passerelle : un routeur ou un pare-feu décide.'); };
    i.addEventListener('input', go); j.addEventListener('input', go); go(); chips(e, [['/24', 24], ['/25', 25], ['/26', 26], ['/28', 28], ['/16', 16]].map(([n, c]) => [n, () => { const m = i.value.trim().match(/^[\d.]+/); i.value = (m && ip(m[0]) != null ? m[0] : '192.168.1.42') + '/' + c; go(); }]));
  }

  /* ================= 14. Mon message est-il clair ? ================= */
  const MOTS = [['veuillez', 'un verbe direct : « ouvrez », « cliquez »'], ['afin de', 'pour'], ['effectuer', 'faire'], ['procéder à', 'faire'], ['dans les meilleurs délais', 'une date ou une heure'], ['dès que possible', 'une date ou une heure'], ['suite à', 'après'], ['concernant', 'pour'], ['ci-joint', 'en pièce jointe'], ['au niveau de', 'dans, ou sur'], ['être en mesure de', 'pouvoir'], ['nous vous prions de', 'merci de'], ['rebooter', 'redémarrer'], ['reboot', 'redémarrage'], ['driver', 'pilote'], ['checker', 'vérifier'], ['patch', 'mise à jour'], ['logger', 'se connecter'], ['ticket escaladé', 'demande transmise'], ['escalader', 'transmettre'], ['MFA', 'double authentification'], ['DNS', 'annuaire des sites'], ['cache DNS', 'mémoire des adresses de sites'], ['session AD', 'session Windows'], ['le N2', 'l’équipe spécialisée'], ['ASAP', 'avant une heure précise'], ['forwarder', 'transférer'], ['upload', 'envoyer'], ['uploader', 'envoyer'], ['hardware', 'matériel'], ['process', 'étapes'], ['user', 'personne'], ['popup', 'petite fenêtre'], ['tick', 'case']];
  const TON = [['il suffit de', 'laisse croire que c’est évident'], ['évidemment', 'laisse croire que la question est bête'], ['comme je vous l’ai', 'sonne comme un reproche'], ['comme indiqué précédemment', 'sonne comme un reproche'], ['vous n’avez pas', 'accuse la personne'], ['vous auriez dû', 'accuse la personne'], ['ce n’est pas mon', 'ferme la porte'], ['ce n’est pas à moi', 'ferme la porte'], ['impossible.', 'ferme la porte : dites ce qui est possible'], ['calmez-vous', 'met en colère'], ['vous devez', 'donne un ordre : « il faut » ou « pouvez-vous » passe mieux'], ['mauvaise manipulation', 'accuse la personne'], ['comme tout le monde', 'compare et blesse'], ['!!', 'donne l’impression de crier']];
  function clair(s) {
    const R = [], p = x => norme(x).replace(/\s+/g, ' '), t = ' ' + p(s) + ' ', a = x => new RegExp(`(^|[^a-z])${p(x).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![a-z])`);
    s.split(/[.!?\n]+/).map(x => x.trim()).filter(Boolean).forEach(x => { const n = x.split(/\s+/).length; if (n > 22) R.push([1, `Une phrase de ${n} mots`, `« ${x.slice(0, 70)}… » : coupez-la en deux.`]); });
    TON.forEach(([x, d]) => { if (x === '!!' ? /!\s*!/.test(s) : a(x).test(t)) R.push([2, `« ${x} »`, `${d[0].toUpperCase()}${d.slice(1)}.`]); }); const vus = []; [...MOTS].sort((x, y) => y[0].length - x[0].length).forEach(([x, d]) => { if (a(x).test(t) && !vus.some(v => p(v).includes(p(x)))) { vus.push(x); R.push([1, `« ${x} »`, `Plus simple : ${d}.`]); } });
    if (/(?:\b[A-ZÀ-Ý]{4,}\b\s*){3,}/.test(s)) R.push([2, 'Des mots en majuscules', 'Ils donnent l’impression de crier.']); if (s.length > 60 && !/\b(bonjour|bonsoir|hello)\b/i.test(s)) R.push([1, 'Pas de « Bonjour »', 'Ajoutez-le, même dans une réponse rapide.']);
    if (s.length > 120 && !/(avant|demain|aujourd|lundi|mardi|mercredi|jeudi|vendredi|\d{1,2}\s?h|dans la journée|\d+ jours?|réglé|résolu)/i.test(s)) R.push([1, 'Aucune date', 'Quand la personne aura-t-elle des nouvelles ?']); return R;
  }
  function vueClair(k) {
    const [h, id] = champ('Collez votre réponse avant de l’envoyer', '', 'zone', 'Bonjour…'), e = pane(k, '', h), z = el(e, id), r = mk('div'); r.setAttribute('role', 'status');
    const go = () => { const v = z.value; if (!v.trim()) { r.textContent = ''; return; } const L = clair(v), m = v.trim().split(/\s+/).length; V(r).h = (L.length ? avis(L.some(x => x[0] === 2) ? 2 : 1, plur(L.length, 'point') + ' à revoir', '') : avis(0, 'Clair et poli', 'Phrases courtes, mots simples, ton posé.')) + L.map(x => avis(x[0], x[1], x[2])).join('') + `<p><small>${plur(m, 'mot')}, environ ${plur(Math.max(5, Math.round(m / 3.3 / 5) * 5), 'seconde')} de lecture.</small></p>`; };
    z.addEventListener('input', go); e.append(r); chips(e, [['Un mauvais exemple', () => { z.value = 'Suite à votre demande, veuillez effectuer un reboot du poste afin de vider le cache DNS. Il suffit de cliquer sur Démarrer, comme je vous l’ai déjà dit !! Nous reviendrons vers vous dans les meilleurs délais.'; go(); }], ['Le même, en clair', () => { z.value = 'Bonjour,\n\nRedémarrez l’ordinateur : menu Démarrer, bouton Marche, Redémarrer. Cela suffit presque toujours pour ce problème.\nToujours pareil ? Répondez à ce message, je vous rappelle avant 16 h.\n\nBonne journée,'; go(); }], ['Effacer', () => { z.value = ''; go(); z.focus(); }]]);
  }

  /* ================= 15. Numéro de version et dates : la base de pannes ================= */
  const attente = (k, f) => { const e = pane(k, '', '<p role="status">Chargement…</p>'); A.base().then(B => { if (k.actif()) f(B); }).catch(() => { if (k.actif()) V(e).h = `<p>${esc(A.t('atLoad'))}</p>`; }); };
  const outils = { imprime, qrDessin, avis, ligne, chips };
  const O = (id, n, d, f, m) => [id, 'o', n, d, f, m];
  const L = [
    O('lien', 'Décortiquer un lien|Take a link apart|拆解链接|拆解連結|拆解條連結|링크 뜯어보기', 'Vrai site ou piège ? L’adresse est lue morceau par morceau, sans jamais être ouverte.', vueLien, 'url adresse phishing hameçonnage arnaque site safelinks sms colis'),
    O('entetes', 'Lire les en-têtes d’un e-mail|Read e-mail headers|读懂邮件头|讀懂郵件標頭|睇電郵標頭|이메일 헤더 읽기', 'Qui l’a vraiment envoyé, par où il est passé, et pourquoi il a mis si longtemps.', vueEntetes, 'received spf dkim dmarc message source phishing retard'),
    O('suivi', 'Mon système est-il encore suivi ?|Is my system still supported?|我的系统还受支持吗？|我的系統還受支援嗎？|我個系統仲有冇支援？|내 시스템은 아직 지원되나요?', 'Windows, Office et macOS : jusqu’à quand les failles sont réparées.', vueSuivi, 'fin de support windows 10 11 office 2021 version obsolete mise à jour esu macos'),
    O('fiche', 'Ma fiche technique pour le ticket|My device details for the ticket|我的设备信息（供工单使用）|我的裝置資訊（供工單使用）|我部機嘅資料（俾工單用）|티켓용 내 기기 정보', 'Système, navigateur, écran, heure : tout ce que le support demande, à copier en une fois.', vueFiche, 'configuration navigateur version resolution systeme informations'),
    O('stable', 'Ma connexion est-elle stable ?|Is my connection stable?|我的网络稳定吗？|我的網路穩定嗎？|我個網絡穩唔穩定？|내 연결은 안정적인가요?', 'Trente petits allers et retours, pour savoir si une réunion va saccader.', vueStable, 'wifi lent ping latence visio saccade coupure internet'),
    O('accents', 'Réparer des accents cassés|Fix broken accents|修复乱码|修復亂碼|執返啲亂碼|깨진 글자 복구', '« RÃ©union » redevient « Réunion ». Aussi pour &eacute;, %C3%A9 et =C3=A9.', vueAccents, 'encodage utf-8 caractères bizarres csv excel mojibake'),
    O('qrwifi', 'QR code du Wi-Fi|Wi-Fi QR code|Wi-Fi 二维码|Wi-Fi QR 碼|Wi-Fi QR code|와이파이 QR 코드', 'Vos invités se connectent sans rien taper. À enregistrer ou à imprimer.', vueQr, 'wifi invité mot de passe partager affiche imprimer'),
    O('extension', 'Avec quoi ouvrir ce fichier ?|What opens this file?|用什么打开这个文件？|用什麼開啟這個檔案？|呢個檔案用乜嘢開？|이 파일은 무엇으로 여나요?', 'La fin du nom dit ce que c’est, avec quoi l’ouvrir, et s’il faut s’en méfier.', vueExt, 'extension format heic pages msg 7z fichier inconnu double extension'),
    O('bios', 'Touche du BIOS et du démarrage|BIOS and boot keys|BIOS 与启动按键|BIOS 與開機按鍵|BIOS 同開機掣|BIOS 및 부팅 키', 'Dell, HP, Lenovo et les autres : la bonne touche, et le chemin par Windows.', vueBios, 'uefi boot clé usb f2 f12 demarrer secure boot'),
    O('epeler', 'Épeler au téléphone|Spell it over the phone|电话拼读|電話拼讀|電話串字|전화로 철자 말하기', 'Anatole, Berthe ou Alfa, Bravo : plus jamais de B pris pour un D.', vueEpeler, 'alphabet phonetique otan nato nom code'),
    O('signes', 'Majuscules accentuées et symboles|Accented capitals and symbols|大写重音字母与符号|大寫重音字母與符號|大寫重音字母同符號|악센트 대문자와 기호', 'É, À, Ç, œ, «, €… : on touche, c’est copié. Avec le code du clavier.', vueSignes, 'accent majuscule caracteres speciaux alt code guillemets'),
    O('matrice', 'Impact et urgence|Impact and urgency|影响与紧急程度|影響與緊急程度|影響同緊急程度|영향도와 긴급도', 'Deux questions, une priorité : la grille que tout support utilise.', vuePriorite, 'priorite itil p1 p2 p3 ticket matrice'),
    O('sousreseau', 'Calculateur de réseau|Network calculator|网络计算器|網路計算機|網絡計算機|네트워크 계산기', 'Réseau, masque, première et dernière machine. Et : ces deux postes se voient-ils ?', vueReseau, 'sous-reseau subnet cidr masque ip adresse 169.254 diffusion'),
    O('clair', 'Mon message est-il clair ?|Is my message clear?|我的消息清楚吗？|我的訊息清楚嗎？|我個訊息清唔清楚？|내 메시지는 명확한가요?', 'Phrases trop longues, mots techniques, ton qui froisse : relu avant l’envoi.', vueClair, 'relire reponse usager ton jargon simplifier ecrire')
  ];
  L.unshift(['base', 'o', 'Base de pannes|Common problems|常见故障库|常見故障庫|常見問題庫|문제 해결 모음', '200 pannes courantes. Décrivez la vôtre avec vos mots : la cause la plus fréquente et les bons gestes, dans l’ordre.', k => attente(k, B => B.vue(K, k, outils)), 'panne problème dépannage aide fiche solution base de connaissances']);
  /* ================= Les dossiers pas à pas (dossiers.js) et cinq outils plus visuels (pratique.js), téléchargés à leur première ouverture ================= */
  const pret = {}, tard = (quoi, f) => k => { if (pret[quoi]) return f(pret[quoi])(k); pane(k, '', '<p role="status">Chargement…</p>'); A[quoi]().then(F => { pret[quoi] = pret[quoi] || F(Object.assign({}, K, { aide: outils, lien, SUIVI })); if (k.actif()) f(pret[quoi])(k); }).catch(() => { if (k.actif()) pane(k, '', `<p>${esc(A.t('atLoad'))}</p>`); }); };
  const G = (id, n, d, m) => [id, 'd', n, d, tard('dossiers', M => M.dossier(id, n.split('|')[0])), m + ' dossier guide étapes'], P = (id, c, n, d, f, m, q = 'pratique') => [id, c, n, d, tard(q, f), m];
  L.push(
    P('bilan', 'd', 'Mon bilan numérique|My digital check-up|我的数字体检|我的數位健檢|我嘅數碼體檢|나의 디지털 점검', 'Douze questions, une note, et les trois gestes qui changent le plus.', M => M.bilan, 'sécurité audit note score protection test conseils', 'dossiers'),
    G('d-clic', 'J’ai cliqué sur un lien piégé|I clicked a malicious link|我点了钓鱼链接|我點了釣魚連結|我撳咗釣魚連結|피싱 링크를 눌렀어요', 'Quoi faire dans la minute, puis selon ce que vous avez donné.', 'phishing hameçonnage arnaque virus carte bancaire mot de passe urgence'),
    G('d-pirate', 'Mon compte est piraté|My account has been hacked|我的账号被盗了|我的帳號被盜了|我個帳號俾人盜用咗|계정이 해킹당했어요', 'Reprendre la main, fermer les portes laissées ouvertes, prévenir.', 'piratage hacké messagerie facebook instagram gmail récupérer'),
    G('d-pc', 'Changer d’ordinateur sans rien perdre|Move to a new computer without losing anything|换电脑不丢资料|換電腦不掉資料|換電腦唔會唔見嘢|자료 손실 없이 컴퓨터 바꾸기', 'Avant, pendant, après : tout ce qu’on oublie d’habitude.', 'nouveau pc transfert fichiers migration copier'),
    G('d-perdu', 'Téléphone perdu ou volé|Lost or stolen phone|手机丢失或被盗|手機遺失或被竊|電話唔見咗或者俾人偷咗|휴대폰 분실 또는 도난', 'Le localiser, le bloquer, le déclarer : dans le bon ordre.', 'vol portable imei plainte opérateur iphone android localiser'),
    G('d-sauve', 'Sauvegarder pour de bon|Back up properly|真正做好备份|真正做好備份|認真做好備份|제대로 백업하기', 'La règle des trois copies, et comment vérifier que cela marche.', 'sauvegarde backup disque externe photos icloud onedrive time machine'),
    G('d-mdp', 'Mettre de l’ordre dans ses mots de passe|Sort out your passwords|整理密码|整理密碼|執好啲密碼|비밀번호 정리하기', 'Un coffre, une phrase à retenir, et cinq comptes à protéger d’abord.', 'mot de passe gestionnaire bitwarden double authentification coffre'),
    G('d-prep', 'Préparer un ordinateur neuf|Set up a new computer|设置新电脑|設定新電腦|執好部新電腦|새 컴퓨터 준비하기', 'Le premier démarrage, le ménage, la protection, les preuves.', 'neuf installation premier démarrage configurer achat'),
    G('d-vite', 'Redonner de la vitesse à un ordinateur|Speed up a slow computer|让旧电脑变快|讓舊電腦變快|令舊電腦快返|느린 컴퓨터 빠르게 하기', 'Mesurer, alléger, puis décider s’il faut payer.', 'lent rame vieux ralentissement ssd mémoire accélérer'),
    G('d-donner', 'Donner ou vendre son ordinateur|Give away or sell your computer|转赠或出售电脑|轉贈或出售電腦|送走或者賣咗部電腦|컴퓨터 기부 또는 판매', 'Récupérer, se détacher, effacer pour de bon.', 'vendre donner effacer réinitialiser recycler pc mac'),
    G('d-wifi', 'Un Wi-Fi propre à la maison|Good Wi-Fi at home|把家里的 Wi-Fi 弄好|把家裡的 Wi-Fi 弄好|搞好屋企個 Wi-Fi|집 와이파이 제대로 설정하기', 'Placer la box, régler, vérifier pièce par pièce.', 'wifi box internet répéteur mesh débit lent réseau'),
    G('d-mail', 'Vider et ranger sa boîte mail|Empty and tidy your mailbox|清理邮箱|清理信箱|執好個郵箱|메일함 비우고 정리하기', 'De la place tout de suite, et moins de messages demain.', 'messagerie pleine nettoyer trier tri publicité désabonner gmail outlook'),
    G('d-proche', 'Aider un proche à distance|Help a relative remotely|远程帮助家人|遠端協助家人|遙距幫屋企人|멀리 있는 가족 도와주기', 'Voir son écran, guider sans agacer, et finir proprement.', 'parents grands-parents assistance rapide prise en main'),
    G('d-enfant', 'Le premier téléphone d’un enfant|A child’s first phone|孩子的第一部手机|孩子的第一支手機|小朋友嘅第一部電話|아이의 첫 휴대폰', 'Les réglages à faire ensemble, et les règles de la maison.', 'contrôle parental family link partage familial enfant ado'),
    G('d-voyage', 'Partir en voyage avec ses appareils|Travelling with your devices|带着设备去旅行|帶著裝置去旅行|帶住電子產品去旅行|기기와 함께 여행하기', 'La veille, sur place, au retour.', 'vacances étranger esim hôtel wifi public roaming'),
    G('d-tele', 'Bien s’installer en télétravail|Set up well for working from home|布置好居家办公|布置好居家辦公|喺屋企返工點樣擺位|재택근무 환경 갖추기', 'Le poste, la connexion, les réunions, la sécurité.', 'télétravail maison vpn ergonomie visio écran'),
    P('appareils', 'd', 'Mes appareils|My devices|我的设备|我的裝置|我嘅裝置|내 기기', 'Garantie, sauvegarde, système suivi : la page dit lequel surveiller.', M => M.appareils, 'inventaire parc garantie sauvegarde ordinateur téléphone suivi liste'),
    P('rappels', 'd', 'Mes rappels d’entretien|My maintenance reminders|我的维护提醒|我的維護提醒|我嘅保養提示|나의 관리 알림', 'Huit rappels à cocher, et votre agenda s’en charge.', M => M.rappels, 'agenda calendrier ics entretien rappel sauvegarde mise à jour nettoyer', 'dossiers'),
    P('arnaque', 'm', 'Ce message est-il une arnaque ?|Is this message a scam?|这条消息是诈骗吗？|這則訊息是詐騙嗎？|呢個訊息係咪呃人？|이 메시지는 사기인가요?', 'Collez un SMS ou un e-mail : les signes qui alertent, et quoi faire.', M => M.arnaque, 'phishing hameçonnage sms colis amende banque faux conseiller vitale cpf fraude escroquerie'),
    P('achat', 'm', 'Comprendre la fiche d’un ordinateur|Read a computer’s spec sheet|看懂电脑配置|看懂電腦規格|睇得明電腦規格|컴퓨터 사양 이해하기', 'Collez l’annonce : chaque ligne expliquée, et à quoi il conviendrait.', M => M.achat, 'acheter pc portable choisir vaut vaut-il processeur ram ssd écran conseil annonce prix i5 ryzen'),
    P('affiche', 'm', 'Une affiche à imprimer|Make a printable notice|制作打印告示|製作列印告示|整張告示嚟印|인쇄용 안내문 만들기', 'En panne, en maintenance, fermé, Wi-Fi invité : lisible de loin, prête en dix secondes.', M => M.affiche, 'imprimer panneau pancarte hors service a4 porte copieur'),
    P('pcouvert', 's', 'L’intérieur d’un ordinateur|Inside a computer|电脑内部|電腦內部|電腦入面|컴퓨터 내부', 'Touchez une pièce : son rôle, ses signes de fatigue, et si elle se change.', M => M.pcouvert, 'composants carte mère processeur mémoire ram disque alimentation tour portable démonter matériel'));

  /* ================= La case unique : que vient-on de coller ? [outil, valeur à y mettre] ================= */
  const EXTS = new Set([].concat(...EXT.map(f => f.x)));
  function reconnait(s) {
    if (s.length < 2) return []; const R = [], un = !/\s/.test(s), d = (id, v = s) => R.push([id, v]); let m;
    if ((s.match(/^(received|return-path|dkim-signature|authentication-results|arc-seal|message-id|delivered-to|x-[\w-]+|from|to|subject|date):/gim) || []).length > 2) return [['entetes', s]];
    if (/^[\[{]/.test(s) && /[\]}]$/.test(s) && /["\d]/.test(s)) { try { JSON.parse(s); return [['json', s]]; } catch (e) {} }
    if (/Ã[©¨ª«¢§´®¯ ]|Â[«»° ]|â€[™œ“”¦]|&[a-z]+;|=C3=/.test(s)) d('accents');
    /* « É », ou « comment faire un É » */
    if (/(^|\s)[ÀÂÇÉÈÊËÎÏÔÙÛÜŒÆ]\s*\??$/.test(s)) d('signes', null);
    if (un) {
      const f = s.match(/\.([a-z0-9]{1,5})$/i), ext = f && f[1].toLowerCase();
      if (/^[\w.+-]+@[\w-]+(\.[\w-]+)+$/.test(s)) d('epeler');
      else if (/^(https?:\/\/|www\.)\S+$/i.test(s) || (/^[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i.test(s) && !/^[\d.]+$/.test(s) && (/\//.test(s) || !EXTS.has(ext) || ext === 'com') && /\.[a-z]{2,}(\/|$)/i.test(s))) d('lien');
      else if (/^(\d{1,3}\.){3}\d{1,3}(\/\d{1,2})?$/.test(s)) d('sousreseau');
      else if (/^([0-9a-f]{2}[:-]){5}[0-9a-f]{2}$/i.test(s) || /^([0-9a-f]{4}\.){2}[0-9a-f]{4}$/i.test(s)) d('mac');
      else if (/^[0-9a-f:]+$/i.test(s) && (s.match(/:/g) || []).length > 1) d('ipv6');
      else if (/^0x[0-9a-f]{6,8}$/i.test(s)) d('windows');
      else if (/^1\d{9}$/.test(s)) d('unix'); else if (/^1\d{12}$/.test(s)) d('unix', s.slice(0, 10));
      else if (ext && EXTS.has(ext)) d('extension');
      else if (/^[1-5]\d\d$/.test(s)) d('web');
    } else {
      if ((m = s.match(/\b0x[0-9a-f]{8}\b/i))) d('windows', m[0]);
      if ((m = s.match(/^(?:erreur|error|code|http)\s*(?:http\s*)?([45]\d\d)$/i))) d('web', m[1]);
      if ((m = s.match(/^port\s*(\d{1,5})$/i))) d('ports', m[1]);
      const N = norme(s), fiche = (N.match(/\b(\d{1,3} ?go|ssd|ddr\d|core i\d|ryzen|celeron|full hd|ips|nvme|windows 11|wi-?fi \d|\d{2}([.,]\d)? ?pouces)\b/g) || []).length;
      if (fiche > 2) d('achat');
      else if (s.length > 45 && (/https?:\/\/|www\./i.test(s) || (/\b(votre|vos|vous|maman|papa)\b/.test(N) && /\b(colis|livraison|amende|vitale|compte|carte|virement|paiement|rembours|cliqu|urgent|gagn|numero|banque|code)\w*/.test(N)))) d('arnaque');
      else if (s.length > 160) d('clair');
    }
    return R.slice(0, 2);
  }
  return { outils: L, aide: outils, reconnait, essais: { lien, entetes, repare, clair, qr, epelle, ip, SUIVI } };
};
