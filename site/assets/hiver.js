/* jeremy-grosjean.fr — Lot 105 : la neige chassée tombe tout en bas de la page, s'y accumule, puis on la déneige.
   - un peu de neige : quelqu'un vient la ramasser à la pelle ; davantage : avec une souffleuse ; beaucoup trop : un chasse-neige passe ;
   - sons fabriqués en direct (aucun fichier audio), seulement si le visiteur a activé le son ;
   - toucher la personne : elle salue ; toucher le chasse-neige : il klaxonne.
   Chargé à la demande par neige.js. Tout est dessiné ici, aucune donnée ne quitte l'appareil. */
'use strict';
window.JG_HIVER = function (o) {
  const TAU = Math.PI * 2, R = (a, b) => a + Math.random() * (b - a), mix = (a, b, k) => a + (b - a) * k, borne = (v, a, b) => v < a ? a : v > b ? b : v, doux = k => k * k * (3 - 2 * k);
  const mk = () => { const c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true'); return c; };
  const C = 4, HB = 190; /* largeur d'une colonne de neige, hauteur de la toile du sol */
  const sol = mk(), sx = sol.getContext('2d'), av = mk(), ax = av.getContext('2d'); if (!sx || !ax) return null;
  sol.className = 'hiver-sol'; av.className = 'hiver-avant'; o.layer.append(sol); document.body.append(av);
  let W = 0, H = 0, g = new Float32Array(2), F = [], light = null, motif = null, acteur = null, attente = 0, vues = 0, sale = true, actif = false, T = 0;

  /* ---------- Sons : neige et moteurs fabriqués grain par grain, sans aucun fichier à télécharger ----------
     La neige qui craque est une foule de minuscules cassures : chaque grain est un choc très bref, avec sa hauteur et sa force. */
  let bus = null, vent = null, moteur = null, pofT = 0; const S = {};
  const audio = geste => o.audio && o.audio(geste);
  const sortie = a => { if (!bus || bus.context !== a) { bus = a.createDynamicsCompressor(); bus.threshold.value = -14; bus.ratio.value = 5; bus.attack.value = .004; bus.release.value = .16; bus.connect(a.destination); } return bus; };
  const grain = (q, i, f, tau, v, sr) => { const n = Math.min(q.length, tau * 6 * sr | 0), w = TAU * f / sr, e = Math.exp(-1 / (tau * sr)), p = R(0, TAU); for (let j = 0, m = v; j < n; j++, m *= e) q[(i + j) % q.length] += Math.sin(p + w * j) * m; };
  const force = () => .05 + .95 * Math.random() ** 5; /* beaucoup de petites cassures, peu de grosses */
  const souffle = (q, bas, haut, sr, env) => { let l = 0, d = 0, h = 0; const kl = 1 - Math.exp(-TAU * haut / sr), kh = 1 - Math.exp(-TAU * bas / sr); for (let i = 0; i < q.length; i++) { l += (Math.random() * 2 - 1 - l) * kl; d += (l - d) * kl; h += (d - h) * kh; q[i] += (d - h) * env(i / sr); } };
  const RECETTES = {
    /* neige poudreuse que la main balaie : souffle doux et poussière de grains (boucle) */
    poudre: [2.4, (q, sr) => { let g = 1; souffle(q, 450, 2600, sr, () => .34 * (g += (Math.random() - .5) * .024, g = borne(g, .45, 1.6))); for (let i = 0; i < 4200; i++) grain(q, Math.random() * q.length | 0, 900 * 5.2 ** Math.random(), R(.0005, .0019), force(), sr); }],
    /* un pas dans la neige : le talon tasse, puis la pointe */
    pas: [.42, (q, sr) => { souffle(q, 90, 420, sr, t => .9 * Math.exp(-(((t - .06) / .05) ** 2)) + .55 * Math.exp(-(((t - .2) / .055) ** 2))); for (let i = 0; i < 420; i++) { const u = Math.random() < .6 ? .015 + .11 * Math.random() ** 1.3 : .16 + .13 * Math.random() ** 1.2; grain(q, u * sr | 0, R(380, 2900), R(.0009, .0032), force() * .55, sr); } }],
    /* la pelle racle le sol, puis s’enfonce : la lame vibre et accroche par à-coups */
    racle: [.85, (q, sr) => { const n = q.length, x = new Float32Array(n); let c = 0; souffle(x, 700, 6500, sr, t => { c -= 1 / sr; if (c < 0) c = R(.012, .034); return (.45 + .55 * Math.min(1, c * 60)) * Math.min(1, t * 22) * Math.min(1, (.85 - t) * 5); }); for (const [f, r, v] of [[780, .93, .07], [1520, .94, .07], [2450, .93, .07], [3700, .92, .05]]) { const k = 2 * r * Math.cos(TAU * f / sr); let y1 = 0, y2 = 0; for (let i = 0; i < n; i++) { const y = x[i] + k * y1 - r * r * y2; y2 = y1; y1 = y; q[i] += y * v; } } for (let i = 0; i < n; i++) q[i] += x[i] * .8; for (let i = 0; i < 760; i++) { const u = .1 + .7 * Math.random(); grain(q, u * sr | 0, R(450, 3000), R(.0008, .003), force() * .5 * (.4 + u), sr); } }],
    /* un paquet de neige s’écrase : choc sourd, puis des miettes */
    paf: [.6, (q, sr) => { souffle(q, 45, 210, sr, t => 5 * Math.min(1, t * 260) * Math.exp(-t * 26)); souffle(q, 250, 1500, sr, t => .55 * Math.min(1, t * 160) * Math.exp(-t * 17)); for (let i = 0; i < 260; i++) { const u = .004 + .44 * Math.random() ** 2.4; grain(q, u * sr | 0, R(420, 3400), R(.0007, .0026), force() * .42 * Math.exp(-u * 5), sr); } }],
    /* petit moteur à essence, un seul cylindre : 27 explosions par seconde, jamais deux pareilles (boucle) */
    essence: [2, (q, sr) => { for (let i = 0; i < 54; i++) { const p = (i + R(-.045, .045)) * q.length / 54 + q.length | 0, v = R(.75, 1.1); grain(q, p, R(84, 92), .011, v * .5, sr); grain(q, p, R(185, 215), .008, v * .7, sr); grain(q, p, R(390, 470), .0055, v * .8, sr); grain(q, p, R(760, 900), .003, v * .5, sr); for (let j = 0; j < 14; j++) grain(q, p + R(0, .009) * sr | 0, R(500, 2300), .0016, R(.05, .26), sr); grain(q, p + q.length / 108 | 0, R(2300, 3100), .0012, R(.08, .2), sr); } souffle(q, 300, 1900, sr, () => .22); }],
    /* moteur diesel du camion : six cylindres un peu inégaux et leur cliquetis (boucle) */
    diesel: [2, (q, sr) => { const cyl = [1, .82, .94, .78, 1.05, .88]; for (let i = 0; i < 108; i++) { const p = (i + R(-.03, .03)) * q.length / 108 + q.length | 0, v = cyl[i % 6] * R(.9, 1.08); grain(q, p, R(56, 64), .012, v * .55, sr); grain(q, p, R(118, 136), .01, v * .7, sr); grain(q, p, R(250, 300), .0065, v * .75, sr); grain(q, p, R(520, 640), .0036, v * .5, sr); for (let j = 0; j < 7; j++) grain(q, p + R(0, .005) * sr | 0, R(1000, 2700), .0011, v * R(.05, .24), sr); } souffle(q, 60, 260, sr, () => .5); souffle(q, 700, 2800, sr, () => .16); }],
    /* lame du camion sur la route, neige qui roule devant (boucle) */
    lame: [2.2, (q, sr) => { let c = 0, v = 1; souffle(q, 160, 1500, sr, () => { c -= 1 / sr; if (c < 0) { c = R(.03, .11); v = R(.55, 1); } return v; }); for (let i = 0; i < 2600; i++) grain(q, Math.random() * q.length | 0, R(300, 2300), R(.001, .0035), force() * .42, sr); }]
  };
  function tampon(a, nom) { /* fabriqué au premier besoin ; deux ou quatre variantes pour les sons courts */
    const [d, f] = RECETTES[nom], L = S[nom] || (S[nom] = []), max = d < 1 ? (d < .5 ? 4 : 3) : 1; if (L.length >= max) return L[Math.random() * L.length | 0];
    const sr = a.sampleRate, b = a.createBuffer(1, d * sr | 0, sr), q = b.getChannelData(0); f(q, sr); let m = 0; for (const v of q) m = Math.max(m, Math.abs(v)); const k = .9 / (m || 1), n = q.length, fin = d < 1 ? 400 : 0; for (let i = 0; i < n; i++) q[i] = Math.tanh(q[i] * k * 1.5) / .9 * (fin ? Math.min(1, i / 40, (n - i) / fin) : 1); L.push(b); return b;
  }
  const panneau = (a, x) => { const p = a.createStereoPanner ? a.createStereoPanner() : a.createGain(); if (p.pan) p.pan.value = borne(x / Math.max(1, W) * 1.6 - .8, -.8, .8); p.connect(sortie(a)); return p; };
  /* Un son court : jamais deux fois exactement le même (variante, hauteur, brillance) */
  function joue(x, nom, v, { t = 0, h = 1, clair = 9000 } = {}) { const a = audio(); if (!a) return; const n = a.currentTime + t, s = a.createBufferSource(), k = a.createBiquadFilter(), m = a.createGain(); s.buffer = tampon(a, nom); s.playbackRate.value = h * R(.92, 1.09); k.type = 'lowpass'; k.frequency.value = clair; k.Q.value = .3; m.gain.value = v * R(.85, 1.1); s.connect(k); k.connect(m); m.connect(panneau(a, x)); s.start(n); }
  function note(x, f, d, v, type = 'sine', t = 0) { const a = audio(); if (!a) return; const n = a.currentTime + t, s = a.createOscillator(), m = a.createGain(), k = a.createBiquadFilter(); s.type = type; s.frequency.value = f; k.type = 'lowpass'; k.frequency.value = 3200; m.gain.setValueAtTime(.0001, n); m.gain.linearRampToValueAtTime(v, n + .012); m.gain.exponentialRampToValueAtTime(.0001, n + d); s.connect(k); k.connect(m); m.connect(panneau(a, x)); s.start(n); s.stop(n + d + .03); }
  const boucle = (a, nom, type, f, q, v, vers) => { const s = a.createBufferSource(), k = a.createBiquadFilter(), m = a.createGain(); s.buffer = tampon(a, nom); s.loop = true; k.type = type; k.frequency.value = f; k.Q.value = q; m.gain.value = v; s.connect(k); k.connect(m); m.connect(vers); s.start(0, Math.random()); return { s, k, m }; };
  /* Frottement continu : balayage au doigt (poudreuse, clair) ou bloc qui glisse (sourd et lourd) */
  function frotte(x, fo, grave) {
    const a = audio(true); if (!a) return; if (!vent) { const p = panneau(a, x); vent = { p, fin: boucle(a, 'poudre', 'lowpass', 3000, .3, 0, p), gros: boucle(a, 'lame', 'lowpass', 500, .3, 0, p) }; }
    const n = a.currentTime, u = (z, v, f) => { z.m.gain.cancelScheduledValues(n); z.m.gain.setTargetAtTime(v, n, .03); z.m.gain.setTargetAtTime(0, n + .1, .09); z.k.frequency.setTargetAtTime(f, n, .06); };
    if (vent.p.pan) vent.p.pan.setTargetAtTime(borne(x / Math.max(1, W) * 1.6 - .8, -.8, .8), n, .05); vent.fin.s.playbackRate.setTargetAtTime((grave ? .72 : .9) + fo * .22, n, .06);
    u(vent.fin, fo * (grave ? .4 : .62), (grave ? 1300 : 2300) + fo * (grave ? 1500 : 4200)); u(vent.gros, fo * (grave ? .6 : .1), 260 + fo * 420);
  }
  function pof(x, v) { const n = performance.now(); if (n - pofT < 45) return; pofT = n; joue(x, 'paf', .1 + v * .42, { h: 1.35 - v * .5, clair: 1500 + v * 3500 }); }
  function moteurOn(aigu) { /* aigu : petit moteur de la souffleuse */
    const a = audio(); if (!a || moteur) return; const m = a.createGain(), p = panneau(a, 0); m.gain.value = 0; m.connect(p);
    const M = boucle(a, aigu ? 'essence' : 'diesel', 'lowpass', aigu ? 2600 : 1900, .4, 1, m), N = boucle(a, aigu ? 'poudre' : 'lame', aigu ? 'bandpass' : 'lowpass', aigu ? 1500 : 1700, .35, 0, m); /* le moteur, et la neige qu’il avale */
    moteur = { a, m, p, bg: N.m, vit: M.s.playbackRate, off() { const n = a.currentTime; M.s.playbackRate.setTargetAtTime(.55, n, .35); m.gain.setTargetAtTime(0, n, .22); M.s.stop(n + 1.4); N.s.stop(n + 1.4); moteur = null; } };
  }
  /* La voix du monsieur : un bourdonnement de gorge filtré par la forme de la bouche. Il ne dit aucun mot : on le comprend dans toutes les langues */
  const BOUCHE = { ou: [330, 760, 2350], o: [470, 900, 2600], a: [800, 1350, 2700], e: [440, 1950, 2750], i: [310, 2350, 3100] };
  function voix(x, L, v = .5, h = 1) {
    const a = audio(); if (!a) return; const p = panneau(a, x);
    for (const [t, d, f0, f1, b0, b1, vib = 0] of L) {
      const n = a.currentTime + t + .02, s = a.createOscillator(), m = a.createGain(), lfo = a.createOscillator(), lg = a.createGain(); s.type = 'sawtooth'; s.frequency.setValueAtTime(f0 * h, n); s.frequency.exponentialRampToValueAtTime(f1 * h, n + d * .85); lfo.frequency.value = vib > 20 ? 7.5 : 5.5; lg.gain.value = vib * h; lfo.connect(lg); lg.connect(s.frequency);
      m.gain.setValueAtTime(.0001, n); m.gain.linearRampToValueAtTime(v, n + .035); m.gain.setValueAtTime(v, n + d * .6); m.gain.linearRampToValueAtTime(.0001, n + d); m.connect(p);
      BOUCHE[b0].forEach((f, i) => { const k = a.createBiquadFilter(), z = a.createGain(); k.type = 'bandpass'; k.Q.value = 6 + i * 2; k.frequency.setValueAtTime(f, n); k.frequency.linearRampToValueAtTime(BOUCHE[b1][i], n + d * .8); z.gain.value = [1.5, 1, .45][i]; s.connect(k); k.connect(z); z.connect(m); }); s.start(n); lfo.start(n); s.stop(n + d + .05); lfo.stop(n + d + .05);
    }
  }
  /* Sifflet à coulisse, et ressort quand le bonnet retombe */
  function glisse(x, f0, f1, d, v, t = 0, type = 'sine', ress = 0) { const a = audio(); if (!a) return; const n = a.currentTime + t, s = a.createOscillator(), m = a.createGain(), l = a.createOscillator(), z = a.createGain(); s.type = type; s.frequency.setValueAtTime(f0, n); s.frequency.exponentialRampToValueAtTime(f1, n + d); l.frequency.value = ress ? 15 : 6; z.gain.setValueAtTime(ress || f0 * .02, n); if (ress) z.gain.exponentialRampToValueAtTime(1, n + d); l.connect(z); z.connect(s.frequency); m.gain.setValueAtTime(.0001, n); m.gain.linearRampToValueAtTime(v, n + .02); m.gain.setValueAtTime(v, n + d * .5); m.gain.exponentialRampToValueAtTime(.0001, n + d); s.connect(m); m.connect(panneau(a, x)); s.start(n); l.start(n); s.stop(n + d + .03); l.stop(n + d + .03); }
  /* Réactions, de plus en plus fortes : [durée, dessin de la bulle, saut, bonnet qui s’envole, sons] */
  const SURPRISES = [
    [ /* il arrive et découvre la neige */
      [1.1, '?!', 4, 0, x => voix(x, [[0, .5, 165, 350, 'ou', 'o']])],
      [1.2, '!?', 4, 0, x => voix(x, [[0, .15, 270, 310, 'o', 'o'], [.2, .55, 390, 180, 'o', 'ou', 6]])],
      [1.2, '?!', 5, 0, x => { glisse(x, 620, 1500, .22, .09); glisse(x, 1500, 560, .5, .09, .26); }] ],
    [ /* on lui en remet une couche */
      [1.5, '!!', 9, 0, (x, h) => voix(x, [[0, .2, 330, 300, 'o', 'o'], [.25, .16, 410, 390, 'a', 'a'], [.44, .16, 360, 340, 'a', 'a'], [.63, .55, 320, 165, 'a', 'a', 9]], .55, h)],
      [1.5, '!!', 9, 0, (x, h) => voix(x, [[0, .22, 290, 420, 'a', 'i'], [.27, .22, 310, 450, 'a', 'i'], [.54, .6, 330, 560, 'a', 'i', 10]], .55, h)] ],
    [ /* encore : la catastrophe, et le bonnet s’envole */
      [2, '!!!', 15, 1, (x, h) => { voix(x, [[0, 1.15, 260, 640, 'o', 'a', 34]], .6, h); glisse(x, 500, 2100, .5, .07, .1); glisse(x, 2100, 380, .75, .07, .62); glisse(x, 210, 150, .5, .22, 1.4, 'triangle', 90); }],
      [2.3, '…', 6, 1, x => { [[0, .3, 294, 280], [.36, .3, 277, 264], [.72, .3, 262, 249], [1.08, .95, 247, 208, 11]].forEach(([t, d, a, b, w = 3]) => voix(x, [[t, d, a, b, 'ou', 'a', w]], .5)); glisse(x, 210, 150, .4, .2, 1.45, 'triangle', 90); }],
      [2.1, '!!!', 11, 1, (x, h) => { voix(x, [0, .24, .48, .72, .96].map((t, i) => [t, .2, 430 - i * 34, 330 - i * 34, 'ou', 'ou', 8]).concat([[1.25, .6, 200, 420, 'e', 'i', 16]]), .55, h); glisse(x, 210, 150, .4, .2, 1.4, 'triangle', 90); }] ]
  ];
  let dernier = null;
  function etonne(a, niveau) { const L = SURPRISES[Math.min(2, niveau)].filter(q => q !== dernier), q = L[Math.random() * L.length | 0]; dernier = q; a.nb = (a.nb || 0) + 1; a.recu = 0; a.choc = { t: 0, d: q[0], bulle: q[1], haut: q[2], vole: q[3], n: Math.min(3, niveau + 1) }; q[4](a.x, Math.min(1.5, 1 + Math.max(0, a.nb - 3) * .07)); }
  /* Le monsieur s’arrête : il vient de voir la neige, ou il en retombe pendant qu’il travaille */
  function surprise(a, dt) {
    a.depuis = (a.depuis || 0) + dt; if (a.choc) { a.choc.t += dt; a.marche *= .8; a.main = 0; a.sol = 0; if (a.choc.t < a.choc.d) return true; a.choc = null; a.depuis = 0; if (a.tas) { for (let i = 0; i < 10 * a.tas; i++) eclat(a.x + R(-8, 8), H - 58 * a.s, R(-70, 70), -R(30, 110), R(1.4, 3), 1.2); a.tas = 0; } return false; }
    const dedans = a.x > 26 && a.x < W - 26; if (!a.vu && dedans && a.etat !== 'part') { a.vu = 1; etonne(a, 0); return true; }
    if (dedans && a.recu > 260 && a.depuis > .7) { if (a.etat === 'fini' || a.etat === 'part') { a.dir = a.x > W / 2 ? -1 : 1; a.etat = 'vient'; a.q = 0; a.ok = 0; a.charge = 0; } etonne(a, a.nb); return true; } /* il avait fini : tout est à refaire */
    return false;
  }
  const klaxon = x => { for (const t of [0, .3]) { note(x, 349, .22, .06, 'square', t); note(x, 440, .22, .05, 'square', t); } };

  /* ---------- La neige au sol ---------- */
  function taille() {
    const nW = innerWidth, nH = innerHeight; if (nW === W && nH === H) return; const d = Math.min(2, devicePixelRatio || 1), old = g; W = nW; H = nH;
    sol.width = Math.round(W * d); sol.height = HB * d; sol.style.width = W + 'px'; sol.style.height = HB + 'px'; sx.setTransform(d, 0, 0, d, 0, 0); av.width = Math.round(W * d); av.height = Math.round(H * d); av.style.width = W + 'px'; av.style.height = H + 'px'; ax.setTransform(d, 0, 0, d, 0, 0);
    g = new Float32Array(Math.ceil(W / C) + 1); if (old.length > 2) for (let i = 0; i < g.length; i++) g[i] = old[Math.round(i / g.length * (old.length - 1))]; sale = true;
  }
  function tuile() {
    const c = mk(), n = 256, h = HB, x = c.getContext('2d'); c.width = n; c.height = h; const im = x.createImageData(n, h), D = im.data, B = new Float32Array(n * h).map(Math.random);
    /* la nuit, une neige bleutée et sombre : les textes du bas restent lisibles */
    const P = light ? [[246, 250, 255], [231, 240, 251], [208, 225, 246]] : [[62, 78, 132], [50, 64, 113], [40, 52, 97]];
    for (let j = 0; j < h; j++) for (let i = 0; i < n; i++) { const k = j * n + i, v = (B[k] * 2 + B[j * n + (i + 1) % n] + B[j * n + (i + n - 1) % n] + B[(j + 1) % h * n + i] + B[(j + h - 1) % h * n + i]) / 6 - .5, u = i / n * TAU, f = .5 + .18 * Math.sin(u + j * .03) + .12 * Math.sin(u * 2 - j * .05) + v * 1.3, c0 = P[f > .8 ? 2 : f > .42 ? 1 : 0]; D.set([c0[0], c0[1], c0[2], 255], k * 4); }
    x.putImageData(im, 0, 0); motif = sx.createPattern(c, 'repeat');
  }
  const hs = x => { const i = borne(x / C, 0, g.length - 1.001), a = i | 0; return mix(g[a], g[a + 1], i - a); };
  const moyenne = () => { let s = 0; for (const v of g) s += v; return s / g.length; };
  const HM = () => Math.min(120, H * .17), GAIN = () => borne(W / 520, 1, 2.1);
  function pose(x, vol) { const m = HM(), z = 1.5 + vol / 55, L = Math.ceil(z * 2.4), e2 = z * z * 2; let n = 0; for (let k = -L; k <= L; k++) n += Math.exp(-k * k / e2); for (let k = -L; k <= L; k++) { const i = Math.round(x / C) + k; if (i >= 0 && i < g.length) g[i] = Math.min(m, g[i] + vol * GAIN() / C / n * Math.exp(-k * k / e2)); } sale = true; }
  function repos(dt, gx) { const pente = Math.abs(gx) > .25 ? gx * 4 : 0; /* la neige ne tient pas en pente raide : elle s'étale */
    for (let p = 0; p < 7; p++) for (let i = 0; i < g.length - 1; i++) { const d = g[i] - g[i + 1] + (g[i] > 1 || g[i + 1] > 1 ? pente : 0), lim = C * .2; if (Math.abs(d) > lim) { let q = (Math.abs(d) - lim) * .42 * Math.sign(d); q = borne(q, -g[i + 1], g[i]); g[i] -= q; g[i + 1] += q; sale = true; } }
    const k = 1 - Math.exp(-dt * 1.2); let a = g[0]; for (let i = 1; i < g.length - 1; i++) { const c = g[i], v = (a + g[i + 1] - 2 * c) * .25 * k; if (Math.abs(v) > .002) { g[i] = c + v; sale = true; } a = c; }
  }
  function dessineSol() {
    if (!sale) return; sale = false; sx.clearRect(0, 0, W, HB); let i = 0; const n = g.length;
    while (i < n) { while (i < n && g[i] < .35) i++; if (i >= n) break; const a = i; while (i < n && g[i] >= .35) i++; const b = i - 1;
      sx.beginPath(); sx.moveTo(a * C - (a ? C : 0), HB + 4); for (let k = a; k <= b; k++) { const x = k * C, y = HB - g[k]; if (k === a) sx.lineTo(x, y); else sx.quadraticCurveTo((k - 1) * C, HB - g[k - 1], x - C / 2, (y + HB - g[k - 1]) / 2); } sx.lineTo(b * C + (b < n - 1 ? C : C), HB - (b < n - 1 ? 0 : g[b])); sx.lineTo(b * C + C, HB + 4); sx.closePath();
      if (light) { sx.strokeStyle = '#5C80AC'; sx.lineJoin = 'round'; for (const [w, o1] of [[9, .04], [5, .06], [2, .1]]) { sx.globalAlpha = o1; sx.lineWidth = w; sx.stroke(); } sx.globalAlpha = 1; }
      sx.fillStyle = motif || '#e6f0fb'; sx.fill(); sx.save(); sx.clip(); const G = sx.createLinearGradient(0, HB - 70, 0, HB); G.addColorStop(0, light ? 'rgba(160,190,228,0)' : 'rgba(10,15,36,0)'); G.addColorStop(1, light ? 'rgba(150,184,226,.3)' : 'rgba(10,15,36,.5)'); sx.fillStyle = G; sx.fillRect(0, 0, W, HB); if (!light) { sx.strokeStyle = 'rgba(206,224,255,.55)'; sx.lineWidth = 2.5; sx.stroke(); } sx.restore(); }
  }

  /* ---------- Personnage : articulations calculées, pelle tenue à deux mains ---------- */
  const trait = (c, x1, y1, x2, y2, w, col) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
  function membre(c, x1, y1, x2, y2, l, sens, w, col) { /* deux segments de même longueur, pliés au coude ou au genou */
    let dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy) || 1; if (d > l * 1.98) { dx *= l * 1.98 / d; dy *= l * 1.98 / d; d = l * 1.98; x2 = x1 + dx; y2 = y1 + dy; } const h = Math.sqrt(Math.max(0, l * l - d * d / 4)) * sens, mx = x1 + dx / 2 - dy / d * h, my = y1 + dy / 2 + dx / d * h;
    c.strokeStyle = col; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(mx, my); c.lineTo(x2, y2); c.stroke(); return [x2, y2];
  }
  const POSES = { porte: [12, -27, -19, -56, .04], pousse: [5, -33, 37, -4, .4], leve: [-3, -27, 29, -25, .02], lance: [9, -42, -20, -70, -.3], salue: [12, -20, 15, 0, -.03], tient: [15, -26, 19, -25, .2] };
  function personne(c, a) {
    const p = a.p, s = a.s, m = Math.sin(a.pas), saut = a.saut > 0 ? Math.sin(Math.min(1, a.saut / .5) * Math.PI) * 9 : 0, ch = a.choc, eh = ch ? Math.min(1, ch.t * 9) * borne((ch.d - ch.t) * 5, 0, 1) : 0, bond = ch && ch.t < .42 ? Math.sin(ch.t / .42 * Math.PI) * ch.haut : 0, vol = ch && ch.vole ? Math.sin(borne((ch.t - .1) / 1.3, 0, 1) * Math.PI) : 0; c.save(); c.translate(a.x, H - Math.max(0, a.sol) - 1); c.fillStyle = 'rgba(20,30,70,.16)'; c.beginPath(); c.ellipse(0, 1, 19 * s, 3.2 * s, 0, 0, TAU); c.fill(); c.scale(a.dir * s, s); c.translate(ch && ch.n > 2 ? Math.sin(ch.t * 46) * eh * 1.1 : 0, -saut - bond);
    const hx = -p[4] * 6, hy = -24 - Math.abs(m) * 1.1 * a.marche + Math.abs(p[4]) * 4, ex = hx + Math.sin(p[4]) * 21, ey = hy - Math.cos(p[4]) * 21, pied = q => [Math.sin(a.pas + q) * 10 * a.marche + (q ? -6 : 7) * (1 - a.marche), -2 - Math.max(0, Math.cos(a.pas + q)) * 5 * a.marche];
    const PAR = '#1f4fd8', PARF = '#173a9f', PAN = '#25305e', bot = ([x, y]) => { c.fillStyle = '#5a3520'; c.beginPath(); c.roundRect(x - 4.5, y - 4, 12, 6.5, 2.6); c.fill(); };
    const f2 = pied(Math.PI), f1 = pied(0), Gx = p[0], Gy = p[1], Jx = p[2], Jy = p[3], ux = Jx - Gx, uy = Jy - Gy, L = Math.hypot(ux, uy) || 1, M2 = a.engin ? [Gx + 4, Gy + 1] : [Gx + ux / L * 17, Gy + uy / L * 17];
    bot(membre(c, hx, hy, f2[0], f2[1], 12, -1, 7.5, '#1b2449')); if (!a.main) membre(c, ex, ey + 4, M2[0], M2[1], 12.5, 1, 6.5, PARF);
    /* pelle derrière le bras avant */
    if (a.engin) engin(c, a); else { trait(c, Gx, Gy, Jx, Jy, 2.6, '#a9743f'); trait(c, Gx - uy / L * 3.5, Gy + ux / L * 3.5, Gx + uy / L * 3.5, Gy - ux / L * 3.5, 3, '#7c5128');
    c.save(); c.translate(Jx, Jy); c.rotate(Math.atan2(uy, ux)); if (a.charge > 0) { c.fillStyle = light ? '#eef5ff' : '#dbe8fb'; c.strokeStyle = '#a9c4e6'; c.lineWidth = 1; c.beginPath(); c.ellipse(9, -5 * a.charge, 12 * a.charge, 8 * a.charge, 0, Math.PI, TAU); c.closePath(); c.fill(); c.stroke(); } c.fillStyle = a.or ? '#ffc83d' : '#e2475a'; c.strokeStyle = a.or ? '#a9791c' : '#a62a3b'; c.lineWidth = 1; c.beginPath(); c.moveTo(-1, -2); c.lineTo(17, -4.5); c.quadraticCurveTo(21, 0, 17, 3.4); c.lineTo(-1, 2.5); c.closePath(); c.fill(); c.stroke(); c.restore(); }
    bot(membre(c, hx, hy, f1[0], f1[1], 12, -1, 8, PAN));
    /* parka, bande claire, écharpe */
    c.save(); c.translate(hx, hy); c.rotate(p[4]); const K = c.createLinearGradient(-10, 0, 10, 0); K.addColorStop(0, PARF); K.addColorStop(.6, PAR); K.addColorStop(1, '#3f74ff'); c.fillStyle = K; c.beginPath(); c.moveTo(-9.5, 5); c.quadraticCurveTo(-11, -12, -7, -23); c.quadraticCurveTo(0, -27, 7, -23); c.quadraticCurveTo(11, -12, 9.5, 5); c.quadraticCurveTo(0, 8, -9.5, 5); c.fill(); c.fillStyle = '#c8f04b'; c.beginPath(); c.moveTo(-10.3, -5); c.quadraticCurveTo(0, -2.6, 10.3, -5); c.lineTo(10.4, -8.6); c.quadraticCurveTo(0, -6.2, -10.5, -8.6); c.closePath(); c.fill();
    c.translate(1.5, -24); c.rotate(-p[4] * .55); c.fillStyle = '#f3c6a5'; c.beginPath(); c.arc(1, -9, 8, 0, TAU); c.fill(); c.beginPath(); c.arc(9, -8, 1.9, 0, TAU); c.fill(); c.fillStyle = 'rgba(229,80,90,.45)'; c.beginPath(); c.arc(4.6, -6, 2, 0, TAU); c.fill();
    c.fillStyle = '#1b2340'; c.beginPath(); a.cligne && !ch ? c.rect(3.4, -10.4, 3, 1) : c.arc(5, -10.4, 1.15, 0, TAU); c.fill(); if (eh > .05) { /* yeux écarquillés, bouche grande ouverte */ c.fillStyle = '#fff'; c.strokeStyle = '#1b2340'; c.lineWidth = .7; for (const x of [2.2, 7]) { c.beginPath(); c.ellipse(x, -10.6, 2.1 * eh + .3, (2.4 + ch.n * .35) * eh, 0, 0, TAU); c.fill(); c.stroke(); } c.fillStyle = '#1b2340'; for (const x of [2.8, 7.5]) { c.beginPath(); c.arc(x, -10.4, .95, 0, TAU); c.fill(); } c.fillStyle = '#7a1f24'; c.beginPath(); c.ellipse(5.4, -4.4, (1.3 + ch.n * .35) * eh, (1.5 + ch.n * .6) * eh * (.72 + .28 * Math.abs(Math.sin(ch.t * 13))), 0, 0, TAU); c.fill(); } else { c.strokeStyle = '#8c3b32'; c.lineWidth = 1.1; c.beginPath(); c.arc(5, -6.4, 2.5, .2, 1.7); c.stroke(); }
    c.save(); if (a.nu) c.scale(0, 0); /* bonnet emporté par un renne */ if (vol || eh) { c.translate(0, -vol * 34 - eh * 1.6); c.translate(0, -15); c.rotate(vol && ch ? borne((ch.t - .1) / 1.3, 0, 1) * TAU : 0); c.translate(0, 15); }
    c.fillStyle = '#e5293f'; c.beginPath(); c.moveTo(-7.6, -11.5); c.quadraticCurveTo(-8, -20.5, 1, -20.5); c.quadraticCurveTo(9.4, -20, 9, -12.4); c.closePath(); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.roundRect(-8.6, -14, 18.6, 4.6, 2.3); c.fill(); c.beginPath(); c.arc(-1 - m * a.marche, -22, 3.7, 0, TAU); c.fill(); if (a.tas) { /* neige reçue sur la tête */ c.fillStyle = light ? '#f4f9ff' : '#e6f0fb'; c.strokeStyle = '#a9c4e6'; c.lineWidth = .8; c.beginPath(); c.moveTo(-8.5, -17); c.quadraticCurveTo(-7, -20 - a.tas * 11, 1, -21 - a.tas * 13); c.quadraticCurveTo(9, -20 - a.tas * 10, 10, -17); c.quadraticCurveTo(1, -21, -8.5, -17); c.fill(); c.stroke(); } c.restore();
    c.fillStyle = '#e5293f'; c.beginPath(); c.roundRect(-6.5, -2.6, 14, 5.2, 2.6); c.fill(); c.lineWidth = 4.4; c.lineCap = 'round'; c.strokeStyle = '#c41f35'; c.beginPath(); c.moveTo(-5, 0); c.quadraticCurveTo(-11, 2 + m * 2, -14 - a.marche * 4, 5 + m * 3); c.stroke(); c.restore();
    if (a.main) { const b = Math.sin(a.t * 13) * 5, [x, y] = membre(c, ex, ey + 4, ex + 13 + b, ey - 19, 12.5, 1, 7, PAR); c.fillStyle = '#c8f04b'; c.beginPath(); c.arc(x, y, 4, 0, TAU); c.fill(); } else { const [x, y] = membre(c, ex, ey + 4, Gx, Gy, 12.5, 1, 7, PAR); c.fillStyle = '#c8f04b'; c.beginPath(); c.arc(x, y, 3.8, 0, TAU); c.fill(); c.beginPath(); c.arc(M2[0], M2[1], 3.5, 0, TAU); c.fill(); }
    c.restore();
  }
  function bulle(c, a) { const q = a.choc, k = Math.min(1, q.t * 8) * borne((q.d - q.t) * 6, 0, 1); if (k < .05) return; const s = a.s, w = 13 + q.bulle.length * 7, x = borne(a.x - a.dir * 26 * s, w / 2 + 8, W - w / 2 - 8), y = H - 84 * s - (q.vole ? 6 : 0); c.save(); c.translate(x, y); c.scale(k * (1 + Math.sin(q.t * 18) * .05 * q.n), k * (1 + Math.sin(q.t * 18) * .05 * q.n)); c.fillStyle = '#fff'; c.strokeStyle = '#26326b'; c.lineWidth = 1.6; c.beginPath(); c.roundRect(-w / 2, -13, w, 25, 11); c.fill(); c.stroke(); c.beginPath(); c.moveTo(a.dir * 3, 11.2); c.lineTo(a.dir * 11, 19); c.lineTo(a.dir * 9, 10.4); c.fill(); c.stroke(); c.fillStyle = q.n > 2 ? '#c4182f' : '#26326b'; c.font = '800 17px Sora, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(q.bulle, 0, 0); c.restore(); }
  /* Souffleuse : tarière qui tourne, moteur qui vibre, cheminée orientable (dessinée dans le repère de la personne) */
  function engin(c, a) {
    const v = Math.sin(a.t * 60) * .5; c.save(); c.translate(0, v); trait(c, 15, -26, 34, -15, 3, '#5b678f'); trait(c, 13, -27, 19, -26, 3.4, '#1b2449');
    trait(c, 49, -22, 51, -41, 8, '#b3273a'); trait(c, 51, -41, 58, -49, 9, '#e2475a'); trait(c, 57, -48, 60, -51, 10, '#8a1f33');
    let G = c.createLinearGradient(0, -28, 0, -6); G.addColorStop(0, '#ff6676'); G.addColorStop(1, '#c42b40'); c.fillStyle = G; c.beginPath(); c.roundRect(32, -27, 26, 19, 5); c.fill(); c.fillStyle = '#26326b'; c.beginPath(); c.roundRect(34, -33, 13, 8, 2.5); c.fill(); c.fillStyle = '#c8f04b'; c.fillRect(32, -15, 26, 2.6); c.fillStyle = '#fff2b8'; c.beginPath(); c.arc(57, -23, 2.6, 0, TAU); c.fill();
    c.fillStyle = '#26326b'; c.beginPath(); c.moveTo(56, -23); c.quadraticCurveTo(76, -25, 77, -14); c.lineTo(77, 0); c.lineTo(56, 0); c.closePath(); c.fill(); c.save(); c.clip(); for (let i = -1; i < 4; i++) trait(c, 55 + i * 8 + (a.t * 46) % 8, 2, 62 + i * 8 + (a.t * 46) % 8, -24, 2.8, '#ffd23d'); c.restore(); c.restore();
    c.fillStyle = '#161d3c'; c.beginPath(); c.arc(38, -7, 7.4, 0, TAU); c.fill(); c.fillStyle = '#c7d0ea'; c.beginPath(); c.arc(38, -7, 3.2, 0, TAU); c.fill(); for (let i = 0; i < 6; i++) { const q = a.t * 5 + i / 6 * TAU; trait(c, 38 + Math.cos(q) * 5.4, -7 + Math.sin(q) * 5.4, 38 + Math.cos(q) * 7.6, -7 + Math.sin(q) * 7.6, 1.8, '#3a4678'); }
  }
  function chasse(c, a) {
    const s = a.s, y = H - 1 - Math.abs(Math.sin(a.t * 17)) * .9; c.save(); c.translate(a.x, y); c.fillStyle = 'rgba(20,30,70,.2)'; c.beginPath(); c.ellipse(-62 * s * a.dir, 1, 84 * s, 4 * s, 0, 0, TAU); c.fill(); c.scale(a.dir * s, s);
    /* phares et gyrophare */
    let G = c.createLinearGradient(-8, 0, 130, 0); G.addColorStop(0, `rgba(255,240,180,${light ? .42 : .34})`); G.addColorStop(1, 'rgba(255,240,180,0)'); c.fillStyle = G; c.beginPath(); c.moveTo(-8, -31); c.lineTo(130, -52); c.lineTo(130, 0); c.lineTo(-8, -25); c.fill();
    const tour = a.t * 5.5, vu = Math.max(0, Math.cos(tour)); G = c.createRadialGradient(-38, -73, 1, -38, -73, 60); G.addColorStop(0, `rgba(255,150,20,${.25 + vu * .5})`); G.addColorStop(1, 'rgba(255,150,20,0)'); c.fillStyle = G; c.fillRect(-100, -135, 125, 125);
    /* benne à sel */
    c.fillStyle = '#26326b'; c.beginPath(); c.roundRect(-140, -22, 132, 9, 3); c.fill(); G = c.createLinearGradient(0, -62, 0, -22); G.addColorStop(0, '#ffa24a'); G.addColorStop(1, '#ea6a12'); c.fillStyle = G; c.beginPath(); c.moveTo(-142, -58); c.lineTo(-68, -58); c.lineTo(-72, -22); c.lineTo(-132, -22); c.closePath(); c.fill(); c.strokeStyle = '#b44d08'; c.lineWidth = 1.4; for (const x of [-124, -106, -88]) { c.beginPath(); c.moveTo(x - 4, -56); c.lineTo(x, -23); c.stroke(); } c.fillStyle = '#f4f8ff'; c.beginPath(); c.moveTo(-138, -58); c.quadraticCurveTo(-122, -73, -104, -65); c.quadraticCurveTo(-86, -72, -72, -58); c.fill();
    /* cabine */
    G = c.createLinearGradient(-66, 0, -6, 0); G.addColorStop(0, '#f27a1c'); G.addColorStop(1, '#ffa040'); c.fillStyle = G; c.beginPath(); c.moveTo(-66, -20); c.lineTo(-66, -62); c.quadraticCurveTo(-66, -69, -59, -69); c.lineTo(-32, -69); c.quadraticCurveTo(-26, -69, -23, -62); c.lineTo(-16, -42); c.lineTo(-9, -39); c.quadraticCurveTo(-5, -37, -5, -32); c.lineTo(-5, -20); c.closePath(); c.fill();
    c.fillStyle = light ? '#cfe6fb' : '#9fc3ea'; c.beginPath(); c.moveTo(-59, -43); c.lineTo(-59, -62); c.lineTo(-34, -62); c.lineTo(-25, -43); c.closePath(); c.fill(); c.save(); c.clip(); c.fillStyle = '#1f4fd8'; c.beginPath(); c.ellipse(-46, -39, 10, 9, 0, 0, TAU); c.fill(); c.fillStyle = '#f3c6a5'; c.beginPath(); c.arc(-45, -51, 5.6, 0, TAU); c.fill(); c.fillStyle = '#e5293f'; c.beginPath(); c.arc(-45.5, -53, 6, Math.PI, TAU); c.fill(); c.fillStyle = '#1b2340'; c.beginPath(); c.arc(-41.8, -51, .9, 0, TAU); c.fill(); if (a.salue > 0) trait(c, -39, -42, -36 + Math.sin(a.t * 14) * 3, -56, 4, '#1f4fd8'); c.fillStyle = 'rgba(255,255,255,.35)'; c.beginPath(); c.moveTo(-54, -64); c.lineTo(-48, -64); c.lineTo(-56, -40); c.lineTo(-62, -40); c.fill(); c.restore();
    c.fillStyle = '#fff'; c.beginPath(); c.roundRect(-11, -33, 7, 7, 2); c.fill(); c.fillStyle = '#c8f04b'; c.fillRect(-66, -29, 52, 3.4); c.fillStyle = '#26326b'; c.fillRect(-42, -72, 9, 3); c.fillStyle = vu > .3 ? '#ffd27a' : '#ff8a00'; c.beginPath(); c.roundRect(-41.5, -79, 8, 7.5, 3); c.fill(); trait(c, -68, -34, -68, -78, 3, '#5b678f');
    /* roues */
    for (const x of [-122, -96, -28]) { c.fillStyle = '#161d3c'; c.beginPath(); c.arc(x, -11, 11, 0, TAU); c.fill(); c.fillStyle = '#c7d0ea'; c.beginPath(); c.arc(x, -11, 5.2, 0, TAU); c.fill(); for (let i = 0; i < 5; i++) { const q = a.x * a.dir / s / 11 + i / 5 * TAU; c.fillStyle = '#5b678f'; c.beginPath(); c.arc(x + Math.cos(q) * 3.2, -11 + Math.sin(q) * 3.2, .9, 0, TAU); c.fill(); } }
    /* lame courbe */
    trait(c, -8, -14, 9, -14, 5, '#26326b'); c.save(); c.beginPath(); c.moveTo(8, -36); c.quadraticCurveTo(1, -16, 17, 0); c.lineTo(22, 0); c.quadraticCurveTo(9, -17, 15, -38); c.closePath(); c.fillStyle = '#ffd23d'; c.fill(); c.clip(); c.strokeStyle = '#26326b'; c.lineWidth = 4; for (let i = -1; i < 6; i++) { c.beginPath(); c.moveTo(0, -40 + i * 11); c.lineTo(26, -28 + i * 11); c.stroke(); } c.restore(); c.restore();
  }

  /* ---------- Qui vient déneiger, et comment ---------- */
  const eclat = (x, y, vx, vy, r, l = 2) => { if (F.length < 340) F.push({ x, y, vx, vy, r, vol: 0, l, e: R(.7, 1), a: R(0, 3), d: 1 }); };
  function entre(quoi) {
    const G = moyenneDe(0, .5), D = moyenneDe(.5, 1), dir = G >= D ? 1 : -1, petit = W < 600; vues++;
    acteur = quoi === 'chasse' ? { quoi, dir, s: petit ? .92 : 1.25, x: dir > 0 ? -30 : W + 30, t: 0, salue: 0, v: 0, k: 0 } : { quoi, engin: quoi === 'souffleuse', k: 0, dir, s: petit ? 1.02 : 1.3, x: dir > 0 ? (quoi === 'souffleuse' ? -86 : -34) : W + (quoi === 'souffleuse' ? 86 : 34), t: 0, pas: 0, marche: 1, sol: 0, saut: 0, charge: 0, main: 0, p: [...POSES[quoi === 'souffleuse' ? 'tient' : 'porte']], etat: 'vient', q: 0, D: Math.max(46, W / 10), fait: 0, souffle: 1 };
    if (quoi === 'chasse') { moteurOn(); klaxon(dir > 0 ? 0 : W); } o.arrive && o.arrive(quoi);
  }
  const moyenneDe = (a, b) => { let s = 0, n = 0; for (let i = a * g.length | 0; i < b * g.length; i++) { s += g[i]; n++; } return n ? s / n : 0; };
  function enleve(x0, x1) { let v = 0; for (let i = Math.max(0, Math.ceil(Math.min(x0, x1) / C)); i <= Math.min(g.length - 1, Math.max(x0, x1) / C); i++) { v += g[i] * C; g[i] = 0; } if (v) sale = true; return v; }
  function jouePelle(a, dt) {
    a.t += dt; if (surprise(a, dt)) { const k = 1 - Math.exp(-dt * 12); for (let i = 0; i < 5; i++) a.p[i] += (POSES.salue[i] - a.p[i]) * k; a.p[4] = mix(a.p[4], -.16, k); return; } a.q += dt; const P = (n, v) => { const k = 1 - Math.exp(-dt * v); for (let i = 0; i < 5; i++) a.p[i] += (POSES[n][i] - a.p[i]) * k; }, bout = () => a.x + a.dir * 50 * a.s, va = (v, m = 1) => { const op = a.pas; a.x += a.dir * v * dt; a.pas += Math.abs(v) * dt / (8.2 * a.s); a.marche += (m - a.marche) * Math.min(1, dt * 9); if ((op / Math.PI | 0) !== (a.pas / Math.PI | 0)) joue(a.x, 'pas', .3); };
    a.cligne = a.t % 3.1 < .12; if (a.saut > 0) a.saut -= dt; a.main = a.saut > 0 || a.etat === 'fini' ? 1 : 0; a.sol = 0; a.souffle -= dt; if (a.souffle < 0) { a.souffle = 1.3; for (let i = 0; i < 4; i++) F.push({ x: a.x + a.dir * 13 * a.s, y: H - 49 * a.s, vx: a.dir * R(8, 26), vy: R(-14, -3), r: R(2, 4), vol: 0, l: .7, e: 1, a: 0, d: 2, brume: 1 }); }
    const loin = a.dir > 0 ? a.x > W - 24 : a.x < 24;
    if (a.saut > 0 && a.etat !== 'fini') { a.marche *= .8; P('salue', 9); return; }
    if (a.etat === 'vient') { P('porte', 8); va(86 * a.s); const b = bout(); if (loin) { a.etat = 'fini'; a.q = 0; } else if (b > 0 && b < W && hs(b + a.dir * 6) > 1.2 || (a.dir > 0 ? a.x > 0 : a.x < W) && hs(a.x) > 1) { a.etat = 'pousse'; a.q = 0; a.x0 = a.x; a.vol = 0; joue(a.x, 'racle', .34); } }
    else if (a.etat === 'pousse') { P('pousse', 13); if (a.q > .13) { const v = a.D / .48; va(v); a.vol += enleve(a.x - a.dir * 30, bout() + a.dir * 8); a.charge = Math.min(1, a.vol / 700 + .25); if (Math.random() < dt * 40) eclat(bout(), H - 8, a.dir * R(20, 110), -R(40, 130), R(1.2, 2.8), 1.2); } if (a.q > .62 || loin) { a.etat = 'leve'; a.q = 0; } }
    else if (a.etat === 'leve') { P('leve', 15); a.marche *= .82; if (a.q > .2) { a.etat = 'lance'; a.q = 0; joue(a.x, 'pas', .2, { h: .8, clair: 2600 }); } }
    else if (a.etat === 'lance') { P('lance', 17); a.marche *= .8; if (a.charge && a.q > .1) { const n = 14 + Math.min(20, a.vol / 60 | 0); for (let i = 0; i < n; i++) eclat(a.x + a.dir * (a.p[2] + R(-6, 10)) * a.s, H + (a.p[3] + R(-8, 6)) * a.s, -a.dir * R(60, 230), -R(90, 260), R(1.6, 4.4), 2.4); a.charge = 0; a.fait++; joue(a.x - a.dir * 60, 'paf', .55, { t: .5, h: .85 }); joue(a.x - a.dir * 85, 'paf', .22, { t: .62, h: 1.3 }); } if (a.q > .3) { a.etat = 'vient'; a.q = 0; } }
    else if (a.etat === 'fini') { P('salue', 8); a.marche *= .85; if (a.q < .1 && !a.ok) { a.ok = 1; [784, 988, 1319].forEach((f, i) => note(a.x, f, .22, .03, 'triangle', i * .09)); a.dir *= -1; } if (a.q > 1.7) { a.etat = 'part'; a.dir *= -1; a.main = 0; } }
    else { P('porte', 8); va(105 * a.s); }
    if (a.x < -60 || a.x > W + 60) acteur = null;
  }
  /* La souffleuse avale la neige du sol et la rejette en un long jet, d'autant plus fourni qu'il y en a */
  function joueSouffleuse(a, dt) {
    a.t += dt; if (surprise(a, dt)) { a.v = 20; a.k *= .9; if (moteur) moteur.vit.setTargetAtTime(.72, moteur.a.currentTime, .1); return; } a.cligne = a.t % 3.3 < .12; if (a.saut > 0) a.saut -= dt; a.main = a.saut > 0 ? 1 : 0; const nez = () => a.x + a.dir * 77 * a.s, h = hs(borne(nez(), 0, W)), vm = Math.max(62, W / 9.5) * (h > 1 ? 1 : 1.35) * (a.main ? .25 : 1), x0 = nez(); a.v = (a.v || vm) + (vm - (a.v || vm)) * Math.min(1, dt * 3); a.x += a.dir * a.v * dt; const op = a.pas; a.pas += a.v * dt / (8.2 * a.s); a.marche = Math.min(1, a.v / 60); if ((op / Math.PI | 0) !== (a.pas / Math.PI | 0)) joue(a.x, 'pas', .16);
    const pris = enleve(x0 - a.dir * 60 * a.s, nez()); a.reste = (a.reste || 0) + pris; a.k += (Math.min(1, a.reste / 900) - a.k) * Math.min(1, dt * 8); const part = a.reste * Math.min(1, dt * 5); a.reste -= part; const n = Math.min(12, part / 9 + (Math.random() < .5 ? 1 : 0) * (a.k > .02 ? 1 : 0) | 0), sx1 = a.x + a.dir * 59 * a.s, sy1 = H - 51 * a.s, f = Math.min(1.35, .8 + W / 2600);
    for (let i = 0; i < n; i++) { const q = 1.02 + Math.sin(a.t * 1.3) * .12 + R(-.07, .07), v = R(400, 500) * f; eclat(sx1, sy1, a.dir * Math.cos(q) * v, -Math.sin(q) * v, R(1.3, 4.2), 3); }
    if (a.k > .05 && Math.random() < dt * 24) eclat(nez(), H - R(2, 12), a.dir * R(20, 90), -R(30, 110), R(1.2, 2.6), .8); if (Math.random() < dt * 6) F.push({ x: a.x + a.dir * 36 * a.s, y: H - 36 * a.s, vx: -a.dir * R(4, 20), vy: R(-24, -10), r: R(2, 4), vol: 0, l: .8, e: 1, a: 0, d: 1.6, brume: 1 });
    if (audio()) { moteurOn(true); const M = moteur, t = M.a.currentTime, vu = borne(1 - Math.max(0, -a.x, a.x - W) / 120, 0, 1); M.m.gain.setTargetAtTime(.3 * vu, t, .1); M.bg.gain.setTargetAtTime(.06 + a.k * 1.1, t, .08); M.vit.setTargetAtTime(1.12 - a.k * .16, t, .12); /* le moteur peine quand il avale la neige */ if (M.p.pan) M.p.pan.setTargetAtTime(borne(a.x / W * 1.6 - .8, -.8, .8), t, .05); } else if (moteur) moteur.off();
    if (a.dir > 0 ? a.x > W + 50 : a.x < -50) { acteur = null; if (moteur) moteur.off(); }
  }
  function joueChasse(a, dt) {
    a.t += dt; if (a.salue > 0) a.salue -= dt; if (a.recu > 400) { a.recu = 0; a.salue = 1.6; [[392, 0], [330, .16], [392, .32], [262, .5]].forEach(([f, t]) => note(a.x, f, .17, .06, 'square', t)); } const vm = Math.max(120, W / 5.2); a.v += (vm - a.v) * Math.min(1, dt * 1.6); const x0 = a.x; a.x += a.dir * a.v * dt; const nez = a.x + a.dir * 20 * a.s, h = hs(borne(nez, 0, W)), v = enleve(x0 - a.dir * 40, nez); a.k += (Math.min(1, v / dt / 9000) - a.k) * Math.min(1, dt * 7);
    if (v > 1) { const n = Math.min(9, 1 + v / 26 | 0); for (let i = 0; i < n; i++) eclat(nez + R(-4, 6), H - R(2, 14 + h), a.dir * (a.v * R(.6, 1.7) + 30), -R(70, 250) * (.55 + Math.min(1, h / 40)), R(1.4, 5), 2.6); }
    if (Math.random() < dt * 9) F.push({ x: a.x - a.dir * 68 * a.s, y: H - 80 * a.s, vx: -a.dir * R(5, 30), vy: R(-26, -10), r: R(3, 6), vol: 0, l: 1.1, e: 1, a: 0, d: 1.6, brume: 1 });
    if (audio()) { moteurOn(); const M = moteur, n = M.a.currentTime, vu = borne(1 - Math.max(0, -a.x, a.x - W) / 200, 0, 1); M.m.gain.setTargetAtTime(.4 * vu, n, .12); M.bg.gain.setTargetAtTime(.12 + a.k * .95, n, .08); M.vit.setTargetAtTime(1.06 - a.k * .1, n, .15); if (M.p.pan) M.p.pan.setTargetAtTime(borne(a.x / W * 1.6 - .8, -.8, .8), n, .05); } else if (moteur) moteur.off();
    if (a.dir > 0 ? a.x - 150 * a.s > W : a.x + 150 * a.s < 0) { acteur = null; if (moteur) moteur.off(); }
  }
  const SEUIL = { pelle: 5, souffleuse: 10, chasse: 26 };
  function decide(dt) {
    const m = moyenne(); if (acteur) { /* trop de neige pour une pelle : le chasse-neige prend le relais */ if (acteur.quoi === 'pelle' && m > SEUIL.chasse * 1.25 && acteur.etat !== 'part') { klaxon(acteur.dir > 0 ? 0 : W); acteur.etat = 'part'; acteur.charge = 0; acteur.presse = 1; } return; }
    const chute = F.some(f => f.vol); if (m < SEUIL.pelle) { attente = 0; return; } attente += chute ? dt * .25 : dt; if (attente > 1.6) { attente = 0; entre(m > SEUIL.chasse ? 'chasse' : m > SEUIL.souffleuse ? 'souffleuse' : 'pelle'); }
  }
  const surClic = e => { const a = acteur; if (!a || e.target.closest && e.target.closest('a,button,input,select,textarea,summary,[role="dialog"]')) return; const x = e.clientX, y = e.clientY; if (a.quoi !== 'chasse') { if (Math.abs(x - a.x - (a.engin ? a.dir * 25 * a.s : 0)) < (a.engin ? 60 : 34) * a.s && y > H - 78 * a.s) { a.saut = 1.5; note(a.x, 880, .1, .03, 'triangle'); note(a.x, 1175, .14, .03, 'triangle', .1); } } else { const q = (a.x - x) * a.dir; if (q > -30 && q < 150 * a.s && y > H - 85 * a.s) { a.salue = 1.6; klaxon(a.x); } } };
  document.addEventListener('click', surClic, { passive: true });

  /* ---------- Une image ---------- */
  function image(dt, l, gx, pause) {
    if (pause) { av.hidden = true; actif = false; if (moteur) moteur.off(); return; } /* une fenêtre est ouverte : la scène attend */
    taille(); if (l !== light) { light = l; tuile(); sale = true; } T += dt; dt = Math.min(dt, .05);
    for (let i = F.length; i--;) { const f = F[i]; if (f.brume) { f.x += f.vx * dt; f.y += f.vy * dt; f.r += 7 * dt; f.l -= dt; if (f.l <= 0) F.splice(i, 1); continue; }
      f.vy += (520 - f.vy * .75 * f.d) * dt; f.vx += (gx * 160 - f.vx * f.d) * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.a += dt * 3; if (!f.vol) { f.l -= dt; if (f.l <= 0 || f.y > H + 12) F.splice(i, 1); continue; }
      if (f.x < 2 || f.x > W - 2) { f.vx *= -.3; f.x = borne(f.x, 2, W - 2); } const M = acteur; if (M && M.quoi !== 'chasse' && Math.abs(f.x - M.x) < 11 * M.s && f.y > H - 56 * M.s && f.y < H - 38 * M.s && f.vy > 0) { /* en plein sur la tête */ M.tas = Math.min(1, (M.tas || 0) + .07); M.recu = (M.recu || 0) + f.vol; f.x += (Math.random() < .5 ? -14 : 14) * M.s; f.vy *= .2; pof(f.x, .3); } if (f.y > H - hs(f.x)) { if (M) M.recu = (M.recu || 0) + f.vol; pose(f.x, f.vol); pof(f.x, Math.min(1, f.vol / 160)); if (Math.random() < .4) eclat(f.x, H - hs(f.x), R(-60, 60), -R(30, 90), R(.8, 1.7), .5); F.splice(i, 1); } }
    repos(dt, gx); decide(dt); if (acteur) ({ pelle: jouePelle, souffleuse: joueSouffleuse, chasse: joueChasse })[acteur.quoi](acteur, dt);
    dessineSol(); const plein = F.length || acteur; if (!plein && !actif) return; actif = !!plein; av.hidden = !plein; ax.clearRect(0, 0, W, H); if (!plein) return;
    const derriere = light ? '#B9D2EF' : '#DCEAF8'; if (acteur) { (acteur.quoi === 'chasse' ? chasse : personne)(ax, acteur); if (acteur.choc) bulle(ax, acteur); }
    for (const f of F) { ax.globalAlpha = f.brume ? Math.max(0, f.l) * (light ? .5 : .3) : Math.min(1, f.l * 2) * .95; ax.fillStyle = f.brume ? '#fff' : f.r > 2.6 && light ? '#CFE1F6' : derriere; ax.beginPath(); ax.ellipse(f.x, f.y, f.r, f.r * f.e, f.a, 0, TAU); ax.fill(); } ax.globalAlpha = 1;
  }
  taille(); av.hidden = true;
  return {
    /* pour le traîneau (traineau.js) : mêmes sons, même neige, et le monsieur qui réagit */
    sons: { joue, frotte, voix, glisse, note, sortie }, monsieur: () => acteur, retire() { acteur = null; if (moteur) moteur.off(); }, etonne(n) { if (acteur && acteur.quoi !== 'chasse') etonne(acteur, n); }, eclat, creuse: enleve,
    image, frotte, joue, tombe(x, y, vx, vy, r, vol) { if (F.length < 340) F.push({ x, y, vx, vy, r, vol, l: 9, e: R(.7, 1), a: R(0, 3), d: .55 }); else pose(borne(x, 0, W), vol); },
    pose, cache(v) { sol.hidden = v; if (v) av.hidden = true; if (v && moteur) moteur.off(); }, appelle: q => { if (!acteur) entre(q); },
    hauteur: x => hs(x), etat: () => ({ moyenne: moyenne(), chutes: F.length, acteur: acteur && acteur.quoi, x: acteur && acteur.x, vues, surprises: acteur ? acteur.nb || 0 : 0, choc: acteur && acteur.choc ? acteur.choc.n : 0 }),
    stop() { document.removeEventListener('click', surClic); if (moteur) moteur.off(); if (vent) { for (const k in vent) try { vent[k].s.stop(); } catch (e) {} vent = null; } sol.remove(); av.remove(); }
  };
};
