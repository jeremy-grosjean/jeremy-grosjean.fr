/* jeremy-grosjean.fr — Les décors de l'année : pétales et cerisier de printemps, feuilles d'automne, lanternes et dragon du Nouvel An lunaire,
   cœur de la Saint-Valentin, muguet du 1er mai, lucioles d'été, avions et bouquet du 14 juillet, étoiles filantes d'août, lune de la mi-automne ;
   et les confettis du Nouvel An. Chargé seulement aux dates utiles (calendrier : plus.js). Des toiles derrière les textes, jamais cliquables.
   Avec « Arrêter l'animation du fond », chaque décor devient une image fixe. */
'use strict';
window.JG_FETES = function (A) {
  const TAU = Math.PI * 2, R = (a, b) => a + Math.random() * (b - a), COL = ['#e5293f', '#f0b400', '#2fb36d', '#3d8bff', '#d9569a'];
  /* Bulles des décors : vœux de technicien (étoiles filantes d'août) et vœux de la mi-automne */
  const MOTS = {
    fr: { voeu: ['Vœu : zéro ticket un vendredi à 17 h.', 'Vœu : une sauvegarde qui se restaure du premier coup.', 'Vœu : des câbles bien étiquetés.', 'Vœu : un usager qui a déjà redémarré.', 'Vœu : une imprimante qui marche.'], lune: ['中秋快乐 : bonne fête de la mi-automne !', '풍성한 한가위 되세요 : bonne fête de Chuseok !'] },
    en: { voeu: ['Wish: zero tickets on a Friday at 5 p.m.', 'Wish: a backup that restores first time.', 'Wish: cables with proper labels.', 'Wish: a user who has already restarted.', 'Wish: a printer that works.'], lune: ['中秋快乐: happy Mid-Autumn Festival!', '풍성한 한가위 되세요: happy Chuseok!'] },
    'zh-Hans': { voeu: ['心愿：周五下午五点零工单。', '心愿：备份一次就能恢复。', '心愿：网线都贴好标签。', '心愿：用户已经重启过了。', '心愿：打印机正常工作。'], lune: ['中秋快乐，月圆人团圆！', '풍성한 한가위 되세요（韩语：秋夕快乐）'] },
    'zh-Hant': { voeu: ['心願：週五下午五點零工單。', '心願：備份一次就能還原。', '心願：網路線都貼好標籤。', '心願：使用者已經重新開機了。', '心願：印表機正常運作。'], lune: ['中秋快樂，月圓人團圓！', '풍성한 한가위 되세요（韓語：秋夕快樂）'] },
    yue: { voeu: ['心願：星期五五點鐘零工單。', '心願：備份一次就還原到。', '心願：啲網線都貼好標籤。', '心願：用戶已經重新開機咗。', '心願：部打印機正常運作。'], lune: ['中秋節快樂，人月兩團圓！', '풍성한 한가위 되세요（韓文：秋夕快樂）'] },
    ko: { voeu: ['소원: 금요일 오후 5시에 티켓 0건.', '소원: 한 번에 복원되는 백업.', '소원: 라벨이 잘 붙은 케이블.', '소원: 이미 재부팅한 사용자.', '소원: 잘 작동하는 프린터.'], lune: ['풍성한 한가위 되세요!', '中秋快乐 (중국어로 ‘즐거운 중추절’)'] }
  }, tour = {}, mots = n => { const L = (MOTS[A.lang()] || MOTS.fr)[n]; return L[(tour[n] = (tour[n] == null ? Math.random() * L.length | 0 : tour[n] + 1)) % L.length]; };
  const borne = (v, a, b) => v < a ? a : v > b ? b : v, pick = L => L[Math.random() * L.length | 0], petit = () => innerWidth < 600, fige = () => !!(A.fige && A.fige());
  function toile(hote) {
    const c = document.createElement('canvas'), d = Math.min(2, devicePixelRatio || 1); c.className = 'fete-toile'; c.setAttribute('aria-hidden', 'true'); (hote || document.body).append(c);
    const x = c.getContext('2d'), T = { c, x, W: 0, H: 0 }, E = [], taille = () => { T.W = innerWidth; T.H = innerHeight; c.width = T.W * d; c.height = T.H * d; x.setTransform(d, 0, 0, d, 0, 0); if (T.apres) T.apres(); };
    taille(); addEventListener('resize', taille); T.fin = () => { removeEventListener('resize', taille); E.forEach(([n, f]) => removeEventListener(n, f)); c.remove(); T.mort = true; };
    /* gestes : la toile les entend sans jamais les prendre ; « libre » : le doigt est sur le fond, pas sur un bouton */
    T.ecoute = (n, f) => { const g = e => f(e.clientX, e.clientY, !(e.target.closest && e.target.closest('button, a, input, select, .panel, .term, .toast'))); addEventListener(n, g, { passive: true }); E.push([n, g]); };
    T.boucle = f => {
      let l = 0, t = 0; const g = n => { if (T.mort) return; const dt = Math.min(.08, l ? (n - l) / 1000 : .016); l = n; t += dt; if (!document.hidden && !(hote && A.occupe())) { x.clearRect(0, 0, T.W, T.H); if (f(dt, n / 1000, t) === 0) { T.dort = g; return; } if (T.mort) return; } const ms = A.repos ? A.repos() : 0; if (ms) setTimeout(() => requestAnimationFrame(g), ms); else requestAnimationFrame(g); };
      if (hote && fige()) { T.apres = () => { x.clearRect(0, 0, T.W, T.H); f(0, 4, 99); }; T.apres(); return; }
      T.reveille = () => { if (T.dort) { T.dort = null; l = 0; requestAnimationFrame(g); } }; requestAnimationFrame(g);
    };
    return T;
  }
  function confettis() {
    if (A.calme()) return; const T = toile(), P = Array.from({ length: T.W < 600 ? 110 : 200 }, () => ({ x: R(0, T.W), y: R(-T.H * .9, -10), vy: R(70, 150), s: R(3, 6), a: R(0, 6), v: R(-6, 6), p: R(0, 6), c: COL[Math.random() * 5 | 0] })); let t = 0;
    T.boucle(dt => { t += dt; let n = 0; for (const p of P) { p.y += p.vy * dt; p.a += p.v * dt; p.x += Math.sin(t * 2 + p.p) * 26 * dt; if (p.y > T.H + 12) continue; n++; const x = T.x; x.save(); x.globalAlpha = Math.min(1, Math.max(0, 9 - t)); x.translate(p.x, p.y); x.rotate(p.a); x.scale(1, Math.cos(p.a * 2.3)); x.fillStyle = p.c; x.fillRect(-p.s, -p.s * .6, p.s * 2, p.s * 1.2); x.restore(); } if (!n || t > 9) T.fin(); });
  }
  /* Le premier lundi après les vacances : un coup de vent emporte la neige, une seule fois */
  function rangement(fini) {
    if (A.calme()) { fini(); return; } const T = toile(), clair = A.clair(), P = Array.from({ length: T.W < 600 ? 130 : 240 }, () => { const b = Math.random() < .55; return { x: R(0, T.W), y: b ? T.H - R(0, 26) : R(0, T.H), b, r: b ? R(3, 9) : R(1.5, 3), vx: 0, vy: b ? 0 : R(18, 50), d: R(0, .5) }; }); let t = 0;
    T.boucle(dt => { t += dt; let n = 0; for (const p of P) { if (t > 1.6 + p.d) { p.vx += (R(900, 1300) - p.vx * .4) * dt; p.vy += (R(-260, 60) - p.vy) * dt * 2; } p.x += p.vx * dt; p.y += p.vy * dt; if (p.x > T.W + 20) continue; n++; T.x.globalAlpha = .9; T.x.fillStyle = clair ? '#a9c6e8' : '#f3f8ff'; T.x.beginPath(); T.x.arc(p.x, p.y, p.r, 0, TAU); T.x.fill(); } if (!n || t > 7) { T.fin(); fini(); } });
  }
  function petales(hote, arbre = []) {
    const T = toile(hote), F = Array.from({ length: T.W < 600 ? 26 : 46 }, () => ({ x: R(0, T.W), y: R(0, T.H), v: R(20, 48), a: R(0, 6), s: R(4, 7.5), w: 0 })); let px = null;
    const vent = e => { if (px != null) { const d = Math.max(-60, Math.min(60, e.clientX - px)); for (const f of F) if (Math.hypot(f.x - e.clientX, f.y - e.clientY) < 110) f.w += d * 3; } px = e.clientX; };
    addEventListener('pointermove', vent, { passive: true }); const fin = T.fin; T.fin = () => { removeEventListener('pointermove', vent); fin(); };
    T.boucle((dt, t) => { const x = T.x; for (const f of F) { f.w *= Math.exp(-1.6 * dt); f.x += (Math.sin(t + f.a) * 20 + f.w) * dt; f.y += f.v * dt; if (f.y > T.H + 10) { const n = arbre.length && Math.random() < .5 ? pick(arbre) : null; f.y = n ? n.y : -10; f.x = n ? n.x : R(0, T.W); } if (f.x < -12) f.x = T.W + 10; if (f.x > T.W + 12) f.x = -10; x.save(); x.translate(f.x, f.y); x.rotate(f.a + t * .8); x.fillStyle = '#f09abf'; x.globalAlpha = .85; x.beginPath(); x.ellipse(0, 0, f.s, f.s * .55, 0, 0, TAU); x.fill(); x.restore(); } });
    return { stop: () => T.fin(), tombe: L => L.forEach((n, i) => { const f = F[i * 3 % F.length]; f.x = n.x; f.y = n.y; f.w = R(-60, 40); }) };
  }
  /* Feuilles d'automne : elles tombent, se posent en bas de la page, et le doigt ou la souris les pousse */
  function feuilles(hote) {
    const T = toile(hote), C = ['#c8551b', '#e39a1f', '#9c2f16', '#b8791a', '#d4731f'], F = Array.from({ length: T.W < 600 ? 34 : 64 }, (_, i) => ({ x: R(0, T.W), y: R(-T.H, T.H * .9), v: R(32, 66), a: R(0, 6), s: R(6, 11), b: R(3, 20), c: C[i % 5], w: 0, z: 0, p: R(0, 6), t: R(0, 30) })); let px = null, py = 0;
    const pousse = e => { if (px != null && Math.abs(e.clientX - px) + Math.abs(e.clientY - py) < 200) { const d = e.clientX - px; for (const f of F) { const q = Math.hypot(f.x - e.clientX, f.y - e.clientY); if (q < 80) { f.w += Math.max(-60, Math.min(60, d)) * 7 * (1 - q / 80); f.z -= Math.min(150, Math.abs(d) * 9) * (1 - q / 80); } } } px = e.clientX; py = e.clientY; };
    addEventListener('pointermove', pousse, { passive: true }); const fin = T.fin; T.fin = () => { removeEventListener('pointermove', pousse); fin(); };
    T.boucle((dt, t) => { const x = T.x; for (const f of F) {
      const sol = T.H - f.b, pose = f.y >= sol - 1 && f.z > -5; f.w *= Math.exp(-(pose ? 3.5 : 1.6) * dt); f.z *= Math.exp(-2 * dt); f.x += f.w * dt;
      if (pose) { f.y = sol; f.t -= dt; f.a += f.w * dt * .03; if (f.t < 0) { f.o = (f.o == null ? 1 : f.o) - dt * .7; if (f.o <= 0) { f.y = -14; f.x = R(0, T.W); f.o = null; f.t = R(14, 32); f.z = 0; } } } else { f.y = Math.min(sol, f.y + (f.v + f.z) * dt); f.x += Math.sin(t * 1.4 + f.p) * 34 * dt; f.a += Math.cos(t * 1.4 + f.p) * dt * 1.6; }
      if (f.x < -16) f.x = T.W + 14; if (f.x > T.W + 16) f.x = -14;
      x.save(); x.translate(f.x, f.y); x.rotate(f.a); x.scale(1, pose ? .55 : .6 + .4 * Math.abs(Math.sin(t * 1.1 + f.p))); x.globalAlpha = .9 * (f.o == null ? 1 : f.o); x.fillStyle = f.c; x.beginPath(); x.moveTo(-f.s, 0); x.quadraticCurveTo(-f.s * .1, -f.s * .95, f.s, 0); x.quadraticCurveTo(-f.s * .1, f.s * .95, -f.s, 0); x.fill(); x.strokeStyle = 'rgba(60,20,5,.45)'; x.lineWidth = 1; x.beginPath(); x.moveTo(-f.s * 1.35, 0); x.lineTo(f.s * .7, 0); x.stroke(); x.restore(); } });
    return { stop: () => T.fin() };
  }
  /* Lanternes du Nouvel An lunaire : elles montent sur les côtés, pour laisser le texte lisible ; toucher le fond en lâche une */
  function lanternes(hote) {
    const T = toile(hote), petit = () => T.W < 700, cote = () => { const g = Math.random() < .5, l = petit() ? .1 : .19; return (g ? R(.025, l) : 1 - R(.025, l)) * T.W; };
    const neuve = (x, y) => ({ x, y, s: petit() ? R(.42, .62) : R(.7, 1.15), v: R(15, 30), p: R(0, 6) }), F = Array.from({ length: petit() ? 6 : 10 }, (_, i, a) => neuve(cote(), T.H * (.08 + i / 10) + 40));
    const touche = e => { if (F.length > 24 || (e.target.closest && e.target.closest('button, a, input, .panel, .term'))) return; const l = neuve(e.clientX, e.clientY + 10); l.une = true; l.v = 46; F.push(l); };
    addEventListener('pointerdown', touche, { passive: true }); const fin = T.fin; T.fin = () => { removeEventListener('pointerdown', touche); fin(); };
    const dessin = (x, l, t) => { x.save(); x.globalAlpha = Math.max(0, Math.min(1, (l.y - 30) / 90)); /* s'efface avant l'heure et les boutons du haut */ x.translate(l.x + Math.sin(t * .6 + l.p) * 9, l.y); x.rotate(Math.sin(t * .9 + l.p) * .07); x.scale(l.s, l.s);
      const h = x.createRadialGradient(0, 0, 6, 0, 0, 62), v = .3 + .06 * Math.sin(t * 5 + l.p); h.addColorStop(0, `rgba(255,150,70,${v})`); h.addColorStop(1, 'rgba(255,120,60,0)'); x.fillStyle = h; x.fillRect(-62, -62, 124, 124);
      const c = x.createRadialGradient(0, 4, 3, 0, 0, 30); c.addColorStop(0, '#ff9a4d'); c.addColorStop(.45, '#e8352e'); c.addColorStop(1, '#b3142a'); x.fillStyle = c; x.beginPath(); x.ellipse(0, 0, 28, 24, 0, 0, TAU); x.fill();
      x.strokeStyle = 'rgba(255,214,120,.55)'; x.lineWidth = 1.2; for (const r of [9, 19]) { x.beginPath(); x.ellipse(0, 0, r, 24, 0, 0, TAU); x.stroke(); }
      x.fillStyle = '#f2b632'; x.fillRect(-11, -28, 22, 6); x.fillRect(-11, 22, 22, 6); x.strokeStyle = '#f2b632'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(0, -28); x.lineTo(0, -36); for (const q of [-6, -2, 2, 6]) { x.moveTo(q, 28); x.lineTo(q + Math.sin(t * 2 + l.p) * 2, 46); } x.stroke(); x.restore(); };
    T.boucle((dt, t) => { for (let i = F.length; i--;) { const l = F[i]; l.y -= l.v * dt; if (l.y < -60) { if (l.une) { F.splice(i, 1); continue; } F[i] = neuve(cote(), T.H + 60); } dessin(T.x, F[i], t); } });
    return { stop: () => T.fin() };
  }
  /* Printemps : une branche de cerisier pousse depuis le bord droit (en haut sur ordinateur, le long du cadre sur téléphone), fleurit,
     et lâche des pétales. La toucher la secoue. */
  function printemps(hote) {
    const fleurs = [], P = petales(hote, fleurs), T = toile(hote); let B = [], F = [];
    const trait = (x, y, a, l, w, t, courbe, n = 8) => { const L = [[x, y, a]]; for (let i = 0; i < n; i++) { a += courbe / n + R(-.07, .07); const X = x + Math.cos(a) * l / n, Y = y + Math.sin(a) * l / n; B.push([x, y, X, Y, w * (1 - i / n * .7), t + i * .09]); x = X; y = Y; L.push([x, y, a]); } return L; };
    const bouquet = (x, y, t, n, r) => { for (let i = 0; i < n; i++) F.push({ x: x + R(-r, r) * 1.15, y: y + R(-r, r) * 1.15, t: t + R(.2, 1), r: r * R(.72, 1.1), a: R(0, 6) }); };
    const pousse = () => {
      B = []; F = []; const p = petit(), l = p ? Math.min(330, T.H * .46) : Math.min(400, T.W * .235), r = p ? 6.5 : 9, M = p ? trait(T.W + 3, T.H * .2, 1.75, l, 7, 0, -.3, 14) : trait(T.W + 8, 74, Math.PI * .97, l, 11, 0, -.24, 14);
      M.forEach(([x, y, a], i) => { if (i < 2 || i > 13) return; const d = i % 2 ? 1 : -1, e = trait(x, y, a + d * R(.45, .85), l * R(.12, .24) * (p ? .62 : 1), 3.4, i * .09 + .15, -d * .4, 5); bouquet(e[3][0], e[3][1], i * .09 + .7, 1, r); bouquet(e[5][0], e[5][1], i * .09 + .9, p ? 2 : 3, r); if (i % 3 === 0) bouquet(x, y, i * .09 + .5, 1, r); }); const f = M[14]; bouquet(f[0], f[1], 1.9, 3, r); fleurs.splice(0, 1e4, ...F);
    };
    pousse(); T.apres = () => { pousse(); if (T.reveille) T.reveille(); };
    const dessin = t => { const x = T.x, n = A.clair(); x.lineCap = 'round'; x.strokeStyle = n ? '#7a5140' : '#8f6655'; for (const b of B) { const u = borne((t - b[5]) * 9, 0, 1); if (!u) continue; x.lineWidth = b[4]; x.beginPath(); x.moveTo(b[0], b[1]); x.lineTo(b[0] + (b[2] - b[0]) * u, b[1] + (b[3] - b[1]) * u); x.stroke(); }
      for (const f of F) { const u = borne((t - f.t) * 2.2, 0, 1); if (!u) continue; x.save(); x.translate(f.x, f.y); x.rotate(f.a); for (let i = 0; i < 5; i++) { x.rotate(TAU / 5); x.fillStyle = i % 2 ? (n ? '#ffa3c2' : '#ffc0d5') : (n ? '#ff93b7' : '#ffb1cb'); x.beginPath(); x.ellipse(0, -f.r * .62 * u, f.r * .46 * u, f.r * .62 * u, 0, 0, TAU); x.fill(); } x.fillStyle = '#d63a70'; x.beginPath(); x.arc(0, 0, f.r * .2 * u, 0, TAU); x.fill(); x.fillStyle = '#ffe08a'; for (let i = 0; i < 5; i++) { x.rotate(TAU / 5); x.beginPath(); x.arc(0, -f.r * .38 * u, f.r * .07, 0, TAU); x.fill(); } x.restore(); } };
    T.boucle((dt, _, t) => { dessin(t); return t > 4.5 ? 0 : 1; }); /* une fois en fleurs, elle ne coûte plus rien : on ne la redessine pas */
    T.ecoute('pointerdown', (x, y, libre) => { if (!libre || fige() || !F.some(f => Math.hypot(f.x - x, f.y - y) < 34)) return; P.tombe(F.slice().sort(() => Math.random() - .5).slice(0, 12)); A.tone(520, .2, 'sine', .03, 1.3); T.c.style.transformOrigin = petit() ? '100% 20%' : '100% 0'; if (T.c.animate) T.c.animate([0, .9, -.8, .5, -.3, 0].map(a => ({ transform: `rotate(${a}deg)` })), { duration: 700, easing: 'ease-out' }); });
    return { stop() { P.stop(); T.fin(); } };
  }

  /* Nouvel An lunaire : un dragon rouge et or ondule derrière les textes et poursuit la perle, donc le doigt ou la souris */
  const teteDragon = (c, a, s, f) => {
    c.rotate(a); if (Math.cos(a) < 0) c.scale(1, -1); c.scale(s, s); c.lineCap = 'round'; c.strokeStyle = '#ffc83d'; c.lineWidth = 3.4;
    for (const y of [-1, 1]) { c.beginPath(); c.moveTo(-3, y * 9); c.quadraticCurveTo(-18, y * 15 - 9, -25, y * 13 - 17); c.stroke(); }
    c.fillStyle = '#ffc83d'; for (let i = 0; i < 6; i++) { const b = 2.1 + i * .42, r = 25 + Math.sin(f * 7 + i) * 2; c.beginPath(); c.moveTo(Math.cos(b) * 12, Math.sin(b) * 12); c.lineTo(Math.cos(b + .16) * r, Math.sin(b + .16) * r); c.lineTo(Math.cos(b + .4) * 12, Math.sin(b + .4) * 12); c.fill(); }
    c.fillStyle = '#d3202f'; c.beginPath(); c.ellipse(0, 0, 17, 14, 0, 0, TAU); c.fill(); c.beginPath(); c.roundRect(6, -9, 23, 14, 7); c.fill(); c.fillStyle = '#a3121f'; c.beginPath(); c.roundRect(6, 4 + Math.max(0, Math.sin(f * 5)) * 4, 19, 7, 4); c.fill();
    c.fillStyle = '#fff'; c.beginPath(); c.arc(6, -7, 5, 0, TAU); c.fill(); c.fillStyle = '#121a3a'; c.beginPath(); c.arc(7.4, -7, 2.4, 0, TAU); c.fill(); c.strokeStyle = '#ffc83d'; c.lineWidth = 2;
    for (const y of [-1, 1]) { c.beginPath(); c.moveTo(27, y * 3 - 2); c.quadraticCurveTo(38, y * 9 + Math.sin(f * 6) * 4, 45, y * 14 + Math.sin(f * 6 + 1) * 5); c.stroke(); }
  };
  function dragon(hote) {
    const T = toile(hote), e = petit() ? .72 : 1.1, m = 11 * e, S = Array.from({ length: petit() ? 28 : 38 }, (_, i) => [-60 - i * m, T.H * .5]); let X = T.W * .7, Y = T.H * .3, suit = 0, a = 0;
    const vise = (x, y) => { X = x; Y = y; suit = 3; }; T.ecoute('pointermove', vise); T.ecoute('pointerdown', vise);
    const disque = (x, y, r, f, o) => { T.x.globalAlpha = o; T.x.fillStyle = f; T.x.beginPath(); T.x.arc(x, y, r, 0, TAU); T.x.fill(); T.x.globalAlpha = 1; };
    if (fige()) S.forEach((s, i) => { s[0] = T.W * .84 - i * m; s[1] = T.H * .82 + Math.sin(i * .42) * 16 * e; });
    T.boucle((dt, t) => {
      const c = T.x, h = S[0]; if (dt) {
        if ((suit -= dt) < 0) { X = T.W * (.5 + .44 * Math.cos(t * .5)); Y = T.H * (.5 + .4 * Math.sin(t * .83)); }
        let d = Math.atan2(Y - h[1], X - h[0]) - a; d = Math.atan2(Math.sin(d), Math.cos(d)); a += d * dt * 3.2 + Math.sin(t * 6) * dt * .9; const v = Math.min(230, 55 + Math.hypot(X - h[0], Y - h[1])) * e; h[0] += Math.cos(a) * v * dt; h[1] += Math.sin(a) * v * dt;
        for (let i = 1; i < S.length; i++) { const p = S[i - 1], q = S[i], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; if (l > m) S[i] = [p[0] + (q[0] - p[0]) / l * m, p[1] + (q[1] - p[1]) / l * m]; }
        disque(X, Y, 20 * e, '#ffd45e', .3); disque(X, Y, 8 * e, A.clair() ? '#f2b632' : '#fff6d8', 1);
      }
      for (let i = S.length; i--;) { const r = (16 * Math.pow(1 - i / S.length, .5) + 2) * e, n = S[Math.max(0, i - 1)], b = Math.atan2(n[1] - S[i][1], n[0] - S[i][0]); if (i % 2 === 0 && i) { c.save(); c.translate(S[i][0], S[i][1]); c.rotate(b); c.fillStyle = '#ffc83d'; c.beginPath(); c.moveTo(-6 * e, 1 - r); c.lineTo(-10 * e, -r - 8 * e); c.lineTo(5 * e, 1 - r); c.fill(); c.restore(); } disque(S[i][0], S[i][1], r, i % 2 ? '#d3202f' : '#e8394a', 1); disque(S[i][0], S[i][1], r * .45, '#ffc83d', .85); }
      c.save(); c.translate(S[0][0], S[0][1]); teteDragon(c, a, 1.6 * e, t); c.restore();
    });
    return { stop: () => T.fin() };
  }

  /* Saint-Valentin : les points du fond se rassemblent en cœur et battent, puis repartent ; toucher le fond envoie des cœurs */
  function coeur(hote) {
    const T = toile(hote), C = []; let pts = [], base = [], mx = 0, my = 0, fin = 0, prochain = 3.5;
    /* contour : points à égale distance le long de la courbe ; dedans : tirés au hasard, gardés s'ils tombent dans le cœur */
    const C0 = Array.from({ length: 301 }, (_, i) => { const t = i / 300 * TAU; return [16 * Math.sin(t) ** 3, 5 * Math.cos(2 * t) + 2 * Math.cos(3 * t) + Math.cos(4 * t) - 13 * Math.cos(t)]; }), dedans = (x, y) => { let d = false; for (let i = 0; i < 300; i++) { const [a, b] = C0[i], [e, f] = C0[i + 1]; if (b > y !== f > y && x < (e - a) * (y - b) / (f - b) + a) d = !d; } return d; };
    const place = (W, H) => { const n = W < 600 ? 66 : 100, m = W < 600 ? 26 : 50, s = Math.min(W * .92, H * .82) / 36, L = [0]; for (let i = 1; i <= 300; i++) L.push(L[i - 1] + Math.hypot(C0[i][0] - C0[i - 1][0], C0[i][1] - C0[i - 1][1])); mx = W / 2; my = H * .5; base = []; for (let k = 0, i = 0; k < n; k++) { while (L[i + 1] < L[300] * k / n) i++; base.push([C0[i][0] * s, C0[i][1] * s]); } while (base.length < n + m) { const x = R(-15, 15), y = R(-12, 16); if (dedans(x * 1.12, y * 1.12)) base.push([x * s, y * s]); } pts = base.map(b => [mx + b[0], my + b[1], '#e8467c']); return pts.slice(); };
    T.ecoute('pointerdown', (x, y, libre) => { if (libre && !fige()) for (let i = 0; i < 9 && C.length < 60; i++) C.push({ x, y, vx: R(-70, 70), vy: R(-190, -80), r: R(7, 14), l: 2.2, a: R(-.4, .4) }); });
    T.boucle((dt, t0, t) => {
      if (!dt) { place(T.W, T.H); T.x.fillStyle = '#e8467c'; for (const p of pts) { T.x.beginPath(); T.x.arc(p[0], p[1], 3, 0, TAU); T.x.fill(); } return; }
      if (t > prochain && A.libre()) { prochain = t + 40; fin = t + 15; A.forme(place, 15000, true); }
      if (t < fin) { const u = t % 1.15, b = 1 + .075 * Math.exp(-u * 9) * Math.sin(u * 26) + .06 * Math.exp(-Math.abs(u - .3) * 14); pts.forEach((p, i) => { p[0] = mx + base[i][0] * b; p[1] = my + base[i][1] * b; }); }
      const c = T.x; for (let i = C.length; i--;) { const q = C[i], r = q.r; q.vy += 40 * dt; q.x += q.vx * dt; q.y += q.vy * dt; if ((q.l -= dt) < 0) { C.splice(i, 1); continue; } c.save(); c.globalAlpha = Math.min(1, q.l); c.fillStyle = '#e8467c'; c.translate(q.x, q.y); c.rotate(q.a); c.beginPath(); c.moveTo(0, r * .9); c.bezierCurveTo(-r * 1.5, -r * .1, -r * .7, -r * 1.1, 0, -r * .35); c.bezierCurveTo(r * .7, -r * 1.1, r * 1.5, -r * .1, 0, r * .9); c.fill(); c.restore(); }
    });
    return { stop: () => T.fin() };
  }

  /* 1er mai : un brin de muguet pousse en bas à droite ; chaque clochette tinte, si le son est activé */
  function muguet(hote) {
    const T = toile(hote), D = [[.24, 58], [.36, 74], [.48, 84], [.6, 84], [.71, 76], [.81, 62], [.9, 44]], P = D.map(([u, l], i) => ({ u, l, a: 0, v: 0, n: 1047 * Math.pow(2, [0, 2, 4, 7, 9, 12, 14][i] / 12) })); let pos = [];
    const mesure = () => { if (!petit()) return { e: 1, L: Math.min(T.H * .56, 380), x: T.W - Math.max(56, T.W * .05), y: T.H + 6 }; const d = document.querySelector('.dock-left, .dock'), q = d && d.getBoundingClientRect(); return { e: .52, L: Math.min(T.H * .3, 215), x: T.W + 2, y: q && q.height ? q.top + 22 : T.H - 90 }; };
    T.ecoute('pointerdown', (x, y, libre) => { if (!libre || fige()) return; let i = -1, m = 40; pos.forEach((p, j) => { const d = p ? Math.hypot(p[0] - x, p[1] - y) : 99; if (d < m) { m = d; i = j; } }); if (i < 0) return; P[i].v += 9; A.tone(P[i].n, 1.1, 'sine', .06); A.tone(P[i].n * 2, .5, 'sine', .02); });
    T.boucle((dt, t0, t) => {
      const c = T.x, { e, L, x: X0, y: Y0 } = mesure(), g = Math.min(1, t / 1.6), pt = u => [X0 - Math.sin(u * 1.9) * 96 * e, Y0 - u * L], vent = dt ? 1 : 0;
      const feuille = (x, a, l, f) => { c.save(); c.translate(x, Y0); c.rotate(a + Math.sin(t0 * .8 + a) * .015 * vent); c.scale(g, g); c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-l * .3, -l * .4, -l * .16, -l * .86, l * .04, -l); c.bezierCurveTo(l * .3, -l * .78, l * .24, -l * .3, 0, 0); c.fill(); c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 2 * e; c.beginPath(); c.moveTo(0, -4); c.quadraticCurveTo(l * .05, -l * .5, l * .04, -l * .93); c.stroke(); c.restore(); };
      feuille(X0 + 24 * e, .3, L * .86, '#2f8f57'); feuille(X0 + 2, -.03, L * .7, '#3aa567'); c.strokeStyle = '#4fae6e'; c.lineCap = 'round'; c.lineWidth = 5 * e; c.beginPath(); for (let u = 0; u <= g; u += .04) { const [x, y] = pt(u); c.lineTo(x, y); } c.stroke();
      pos = P.map((p, i) => { const v = borne(g * 1.25 - p.u * 1.05, 0, .2) / .2; if (!v) return null; p.v += (-p.a * 70 - p.v * 2.4) * dt; p.a += p.v * dt; const [x, y] = pt(p.u), X = x + (i % 2 ? 22 : -26) * e, Y = y + 16 * e; c.strokeStyle = '#4fae6e'; c.lineWidth = 2.4 * e; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo((x + X) / 2, y - 9 * e, X, Y); c.stroke();
        c.save(); c.translate(X, Y); c.rotate(p.a + Math.sin(t0 * 1.4 + i) * .05 * vent); c.scale(v * 1.25 * e, v * 1.25 * e); c.fillStyle = '#fff'; c.strokeStyle = '#b7cbe4'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-14, 1, -12, 16, -15, 22); c.quadraticCurveTo(-10, 19, -7.5, 24); c.quadraticCurveTo(0, 19, 7.5, 24); c.quadraticCurveTo(10, 19, 15, 22); c.bezierCurveTo(12, 16, 14, 1, 0, 0); c.fill(); c.stroke(); c.restore(); return [X, Y + 14 * e]; });
    });
    return { stop: () => T.fin() };
  }

  /* Soirs d'été, thème sombre : des lucioles s'allument une à une et viennent autour du doigt */
  function lucioles(hote) {
    const T = toile(hote), n = petit() ? 20 : 36, L = Array.from({ length: n }, (_, i) => ({ x: R(0, T.W), y: R(0, T.H), a: R(0, TAU), f: R(0, 9), v: R(14, 30), t: i * 1.1 })); let D = null, vu = 0;
    const vise = (x, y) => { D = [x, y]; vu = 1.8; }; T.ecoute('pointermove', vise); T.ecoute('pointerdown', vise);
    const rond = (x, y, r, f, o) => { T.x.globalAlpha = o; T.x.fillStyle = f; T.x.beginPath(); T.x.arc(x, y, r, 0, TAU); T.x.fill(); };
    T.boucle((dt, t0, t) => { if ((vu -= dt) < 0) D = null; L.forEach((l, i) => { if (t < l.t) return; l.a += R(-3, 3) * dt; if (D) { const b = Math.atan2(D[1] + Math.sin(i) * 60 - l.y, D[0] + Math.cos(i * 2) * 60 - l.x); l.a += Math.atan2(Math.sin(b - l.a), Math.cos(b - l.a)) * dt * 3; } const v = l.v * (D ? 3 : 1); l.x = (l.x + Math.cos(l.a) * v * dt + T.W) % T.W; l.y = (l.y + Math.sin(l.a) * v * dt + T.H) % T.H;
      const b = (dt ? Math.max(0, Math.sin(t0 * 1.5 + l.f)) ** 1.5 : .3 + i % 3 * .3) * Math.min(1, (t - l.t) / 2); rond(l.x, l.y, 16, '#dfff6b', b * .13); rond(l.x, l.y, 8, '#e6ff85', b * .3); rond(l.x, l.y, 2.4, '#fbffd8', .1 + b * .85); }); T.x.globalAlpha = 1; });
    return { stop: () => T.fin() };
  }

  /* Grains de lumière du bouquet et des étoiles : [x, y, vx, vy, rayon, couleur, durée, poids] */
  function grains(T, P, dt) { const x = T.x; for (let i = P.length; i--;) { const p = P[i]; p[3] += 260 * p[7] * dt; const f = Math.exp(-1.5 * dt); p[2] *= f; p[3] *= f; p[0] += p[2] * dt; p[1] += p[3] * dt; if ((p[6] -= dt) <= 0) { P.splice(i, 1); continue; } x.globalAlpha = Math.min(1, p[6] * 1.4); x.fillStyle = p[5]; x.beginPath(); x.arc(p[0], p[1], p[4], 0, TAU); x.fill(); } x.globalAlpha = 1; }

  /* 14 juillet : le jour, trois avions et leurs fumées ; dès 21 h, un bouquet bleu, blanc, rouge derrière le nom. Toucher le fond en redemande. */
  function juillet(hote) {
    const T = toile(hote), nuit = () => { const h = A.paris().hour; return h >= 21; }, F = [], P = [], S = [[], [], []]; let x = -90, prochain = 2.5, tir = 1, n = 0;
    const C = () => A.clair() ? ['#1f4fd8', '#8f9cc0', '#d3202f'] : ['#4f8dff', '#ffffff', '#ff4256'], lance = (X, Y) => { if (F.length < 9) F.push({ x: borne(X + R(-30, 30), 20, T.W - 20), X, Y, u: 0 }); };
    const eclat = (X, Y, c, m) => { const saule = m % 3 === 2, q = petit() ? 64 : 92; for (let i = 0; i < q; i++) { const a = i / q * TAU + R(-.03, .03), v = m % 3 === 1 ? (i % 2 ? 170 : 100) : R(55, 215); P.push([X, Y, Math.cos(a) * v, Math.sin(a) * v, R(1.3, 2.5), c, saule ? R(1.6, 2.5) : R(.9, 1.6), saule ? .5 : .22]); } };
    T.ecoute('pointerdown', (X, Y, libre) => { if (!libre || fige()) return; if (nuit()) lance(X, Math.min(Y, T.H * .7)); else if (x < -80 || x > T.W + 60) prochain = 0; });
    T.boucle((dt, t0, t) => { const c = T.x, L = C(), y0 = T.H * (petit() ? .43 : .12), on = petit() ? 26 : 16;
      if (nuit()) { if ((tir -= dt) < 0) { tir = petit() ? R(.5, 1.1) : R(.3, .8); lance(R(T.W * .12, T.W * .88), R(T.H * .1, T.H * .5)); } for (let i = F.length; i--;) { const f = F[i]; f.u += dt * 1.25; const u = 1 - (1 - f.u) ** 2, X = f.x + (f.X - f.x) * u, Y = T.H + (f.Y - T.H) * u; if (f.u >= 1) { eclat(f.X, f.Y, L[n++ % 3], n); F.splice(i, 1); continue; } c.strokeStyle = '#ffd98a'; c.lineWidth = 2; c.beginPath(); c.moveTo(X, Y); c.lineTo(X, Y + 26 * (1 - f.u) + 5); c.stroke(); } grains(T, P, dt); return 1; }
      const Y = i => y0 + (i - 1) * 23 + Math.sin(x * .008) * on; if (!dt) x = T.W * .7; else if (t > prochain) { x += 190 * dt; if (x > T.W + 760) { x = -90; prochain = t + 32; } }
      if (x > -90 && x < T.W + 60 && dt) S.forEach((s, i) => s.push([x - 30 - Math.abs(i - 1) * 24, Y(i), 0]));
      if (!dt) S.forEach((s, i) => { for (let j = s.length = 0; j < 60; j++) s.push([x - 30 - j * 7, Y(i), j * .07]); });
      S.forEach((s, i) => { for (let j = s.length; j--;) { const p = s[j]; p[2] += dt; if (p[2] > 4.6) { s.splice(j, 1); continue; } c.globalAlpha = .26 * (1 - p[2] / 4.6); c.fillStyle = L[i]; c.beginPath(); c.arc(p[0] + Math.sin(p[2] * 2 + j) * 2, p[1] + p[2] * 3, 6 + p[2] * 4.2, 0, TAU); c.fill(); } }); c.globalAlpha = 1;
      if (x > -90 && x < T.W + 90) for (let i = 0; i < 3; i++) { c.save(); c.translate(x - Math.abs(i - 1) * 24, Y(i)); c.rotate(Math.cos(x * .008) * on * .007); c.fillStyle = A.clair() ? '#2b3566' : '#9fb0e8'; c.beginPath(); c.moveTo(24, 0); c.quadraticCurveTo(12, -5, -20, -3.5); c.lineTo(-27, -13); c.lineTo(-31, -13); c.lineTo(-27, 0); c.lineTo(-20, 4); c.quadraticCurveTo(12, 5, 24, 0); c.fill(); c.fillStyle = A.clair() ? '#46539a' : '#c9d4ff'; c.beginPath(); c.moveTo(6, 1); c.lineTo(-13, 14); c.lineTo(-18, 14); c.lineTo(-8, 1); c.fill(); c.restore(); }
    });
    return { stop: () => T.fin() };
  }

  /* Autour du 12 août, thème sombre : des étoiles filantes traversent la page ; en toucher une donne un vœu de technicien */
  function etoiles(hote) {
    const T = toile(hote), E = Array.from({ length: petit() ? 60 : 110 }, () => [Math.random(), Math.random(), R(.5, 1.5), R(0, 9)]), L = [], P = []; let s = 1.5;
    T.ecoute('pointerdown', (x, y, libre) => { if (!libre) return; const f = L.find(l => Math.hypot(l.x - x, l.y - y) < 80); if (!f) return; f.l = 0; for (let i = 0; i < 50; i++) { const a = R(0, TAU), v = R(40, 210); P.push([f.x, f.y, Math.cos(a) * v, Math.sin(a) * v, R(1, 2.2), '#cfe4ff', R(.6, 1.4), .15]); } A.tone(1319, .6, 'sine', .05); A.toast(mots('voeu'), 4000); });
    T.boucle((dt, t) => { const c = T.x; c.fillStyle = '#fff'; for (const e of E) { c.globalAlpha = .25 + .45 * Math.sin(t * 1.4 + e[3]) ** 2; c.beginPath(); c.arc(e[0] * T.W, e[1] * T.H, e[2], 0, TAU); c.fill(); } c.globalAlpha = 1;
      if ((s -= dt) < 0 && dt) { s = R(.8, 3.4); L.push({ x: R(T.W * .3, T.W * 1.2), y: R(-20, T.H * .35), v: R(230, 420), l: R(1, 1.8), n: R(70, 130) }); }
      for (let i = L.length; i--;) { const l = L[i]; l.x -= l.v * .8 * dt; l.y += l.v * .58 * dt; if ((l.l -= dt) <= 0) { L.splice(i, 1); continue; } const o = Math.min(1, l.l * 2), X = l.x + l.n * .81, Y = l.y - l.n * .59, g = c.createLinearGradient(l.x, l.y, X, Y); g.addColorStop(0, `rgba(235,244,255,${o})`); g.addColorStop(1, 'rgba(160,200,255,0)'); c.strokeStyle = g; c.lineCap = 'round'; c.lineWidth = 2.6; c.beginPath(); c.moveTo(l.x, l.y); c.lineTo(X, Y); c.stroke(); c.globalAlpha = o; c.beginPath(); c.arc(l.x, l.y, 3, 0, TAU); c.fill(); c.globalAlpha = 1; }
      grains(T, P, dt); });
    return { stop: () => T.fin() };
  }

  /* Mi-automne (Chuseok en Corée) : une pleine lune se lève derrière la page ; le lapin saute quand on la touche */
  function lune(hote) {
    const T = toile(hote), E = Array.from({ length: 60 }, () => [Math.random(), Math.random() * .8, R(.5, 1.4), R(0, 9)]); let s = 0, vs = 0, lx = 0, ly = 0, r = 0;
    T.ecoute('pointerdown', (x, y, libre) => { if (!libre || s || Math.hypot(x - lx, y - ly) > r + 8) return; if (!fige()) vs = 210; A.tone(880, .3, 'sine', .05); A.toast(mots('lune'), 4500); });
    T.boucle((dt, t0, t) => { const c = T.x, L = A.clair(), q = document.querySelector('.who-line'), z = q && q.getBoundingClientRect(), p = petit(); r = p ? 46 : Math.min(T.W, T.H) * .13; lx = p ? T.W - r - 16 : T.W * .86; ly = (p && z && z.height ? z.bottom + 2 : T.H * .3) + Math.max(0, 1 - t / 3.2) ** 2 * T.H * .4;
      if (dt) { vs -= 520 * dt; s = Math.max(0, s + vs * dt); if (!s) vs = 0; } if (!L) { c.fillStyle = '#fff'; for (const e of E) { c.globalAlpha = .25 + .45 * Math.sin(t0 + e[3]) ** 2; c.beginPath(); c.arc(e[0] * T.W, e[1] * T.H, e[2], 0, TAU); c.fill(); } }
      c.globalAlpha = L ? .9 : .8; const h = c.createRadialGradient(lx, ly, r * .8, lx, ly, r * 1.8); h.addColorStop(0, L ? 'rgba(240,196,92,.5)' : 'rgba(255,233,168,.34)'); h.addColorStop(1, 'rgba(255,233,168,0)'); c.fillStyle = h; c.fillRect(lx - r * 2, ly - r * 2, r * 4, r * 4); const g = c.createRadialGradient(lx - r * .3, ly - r * .3, r * .1, lx, ly, r); g.addColorStop(0, '#fff8df'); g.addColorStop(1, L ? '#f5cf6b' : '#f3d27c'); c.fillStyle = g; c.beginPath(); c.arc(lx, ly, r, 0, TAU); c.fill();
      c.globalAlpha = .16; c.fillStyle = '#a87b2a'; for (const [a, b, k] of [[-.45, -.35, .17], [.38, -.5, .11], [.5, .05, .2], [-.6, .2, .1], [.05, -.62, .08]]) { c.beginPath(); c.arc(lx + a * r, ly + b * r, k * r, 0, TAU); c.fill(); }
      c.globalAlpha = 1; c.save(); c.translate(lx - r * .04, ly + r * .56 - s * r / 330); c.scale(r / 118, r / 118); c.fillStyle = c.strokeStyle = '#8a6420'; const o = s ? -.35 : dt ? Math.sin(t0 * 2) * .05 : 0; c.beginPath(); c.ellipse(0, -18, 25, 19, -.12, 0, TAU); c.fill(); c.beginPath(); c.arc(24, -38, 13, 0, TAU); c.fill();
      for (const d of [0, 1]) { c.save(); c.translate(20 + d * 8, -48); c.rotate(-.35 + d * .26 + o); c.beginPath(); c.ellipse(0, -16, 5, 18, 0, 0, TAU); c.fill(); c.restore(); } c.beginPath(); c.arc(-24, -20, 7.5, 0, TAU); c.fill(); c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(-10, -6); c.lineTo(s ? -26 : 4, s ? 8 : 0); c.moveTo(16, -10); c.lineTo(s ? 34 : 20, s ? -2 : 0); c.stroke(); c.fillStyle = '#fff3c9'; c.beginPath(); c.arc(29, -40, 2.2, 0, TAU); c.fill(); c.restore();
    });
    return { stop: () => T.fin() };
  }
  /* Un décor par saison ; « hote » : le calque de l'accueil, retiré par le bouton du haut */
  const DECORS = { spring: [printemps], autumn: [feuilles], halloween: [feuilles], lunar: [lanternes, dragon], valentine: [coeur], muguet: [muguet], ete: [lucioles], juillet: [juillet], perseides: [etoiles], lune: [lune] };
  return { confettis, rangement, saisons: Object.keys(DECORS), decor(s, hote) { const S = (DECORS[s] || []).map(f => f(hote)); return { stop: () => S.forEach(x => x.stop()) }; } };
};
