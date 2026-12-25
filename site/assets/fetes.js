/* jeremy-grosjean.fr — Moments de l'année : confettis et vœux du Nouvel An, rangement des décors, pétales de printemps, feuilles d'automne, lanternes.
   Chargé seulement aux dates utiles (voir plus.js). Une toile posée au-dessus de la page, jamais cliquable. */
'use strict';
window.JG_FETES = function (A) {
  const TAU = Math.PI * 2, R = (a, b) => a + Math.random() * (b - a), COL = ['#e5293f', '#f0b400', '#2fb36d', '#3d8bff', '#d9569a'];
  function toile(hote) {
    const c = document.createElement('canvas'), d = Math.min(2, devicePixelRatio || 1); c.className = 'fete-toile'; c.setAttribute('aria-hidden', 'true'); (hote || document.body).append(c);
    const x = c.getContext('2d'), T = { c, x, W: 0, H: 0 }, taille = () => { T.W = innerWidth; T.H = innerHeight; c.width = T.W * d; c.height = T.H * d; x.setTransform(d, 0, 0, d, 0, 0); };
    taille(); addEventListener('resize', taille); T.fin = () => { removeEventListener('resize', taille); c.remove(); T.mort = true; };
    T.boucle = f => { let l = 0; const g = n => { if (T.mort) return; const dt = Math.min(.08, l ? (n - l) / 1000 : .016); l = n; x.clearRect(0, 0, T.W, T.H); f(dt, n / 1000); if (T.mort) return; const ms = A.repos ? A.repos() : 0; if (ms) setTimeout(() => requestAnimationFrame(g), ms); else requestAnimationFrame(g); }; requestAnimationFrame(g); };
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
  function petales(hote) {
    const T = toile(hote), F = Array.from({ length: T.W < 600 ? 26 : 46 }, () => ({ x: R(0, T.W), y: R(0, T.H), v: R(20, 48), a: R(0, 6), s: R(4, 7.5), w: 0 })); let px = null;
    const vent = e => { if (px != null) { const d = Math.max(-60, Math.min(60, e.clientX - px)); for (const f of F) if (Math.hypot(f.x - e.clientX, f.y - e.clientY) < 110) f.w += d * 3; } px = e.clientX; };
    addEventListener('pointermove', vent, { passive: true }); const fin = T.fin; T.fin = () => { removeEventListener('pointermove', vent); fin(); };
    T.boucle((dt, t) => { if (document.hidden || A.occupe()) return; const x = T.x; for (const f of F) { f.w *= Math.exp(-1.6 * dt); f.x += (Math.sin(t + f.a) * 20 + f.w) * dt; f.y += f.v * dt; if (f.y > T.H + 10) { f.y = -10; f.x = R(0, T.W); } if (f.x < -12) f.x = T.W + 10; if (f.x > T.W + 12) f.x = -10; x.save(); x.translate(f.x, f.y); x.rotate(f.a + t * .8); x.fillStyle = '#f09abf'; x.globalAlpha = .85; x.beginPath(); x.ellipse(0, 0, f.s, f.s * .55, 0, 0, TAU); x.fill(); x.restore(); } });
    return { stop: () => T.fin() };
  }
  /* Feuilles d'automne : elles tombent, se posent en bas de la page, et le doigt ou la souris les pousse */
  function feuilles(hote) {
    const T = toile(hote), C = ['#c8551b', '#e39a1f', '#9c2f16', '#b8791a', '#d4731f'], F = Array.from({ length: T.W < 600 ? 34 : 64 }, (_, i) => ({ x: R(0, T.W), y: R(-T.H, T.H * .9), v: R(32, 66), a: R(0, 6), s: R(6, 11), b: R(3, 20), c: C[i % 5], w: 0, z: 0, p: R(0, 6), t: R(0, 30) })); let px = null, py = 0;
    const pousse = e => { if (px != null && Math.abs(e.clientX - px) + Math.abs(e.clientY - py) < 200) { const d = e.clientX - px; for (const f of F) { const q = Math.hypot(f.x - e.clientX, f.y - e.clientY); if (q < 80) { f.w += Math.max(-60, Math.min(60, d)) * 7 * (1 - q / 80); f.z -= Math.min(150, Math.abs(d) * 9) * (1 - q / 80); } } } px = e.clientX; py = e.clientY; };
    addEventListener('pointermove', pousse, { passive: true }); const fin = T.fin; T.fin = () => { removeEventListener('pointermove', pousse); fin(); };
    T.boucle((dt, t) => { if (document.hidden || A.occupe()) return; const x = T.x; for (const f of F) {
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
    T.boucle((dt, t) => { if (document.hidden || A.occupe()) return; for (let i = F.length; i--;) { const l = F[i]; l.y -= l.v * dt; if (l.y < -60) { if (l.une) { F.splice(i, 1); continue; } F[i] = neuve(cote(), T.H + 60); } dessin(T.x, F[i], t); } });
    return { stop: () => T.fin() };
  }
  return { confettis, rangement, petales, feuilles, lanternes };
};
