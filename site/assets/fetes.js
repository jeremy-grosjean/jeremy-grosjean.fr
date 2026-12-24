/* jeremy-grosjean.fr — Moments de l'année : confettis et vœux du Nouvel An, rangement des décors, pétales de printemps.
   Chargé seulement aux dates utiles (voir plus.js). Une toile posée au-dessus de la page, jamais cliquable. */
'use strict';
window.JG_FETES = function (A) {
  const TAU = Math.PI * 2, R = (a, b) => a + Math.random() * (b - a), COL = ['#e5293f', '#f0b400', '#2fb36d', '#3d8bff', '#d9569a'];
  function toile(hote) {
    const c = document.createElement('canvas'), d = Math.min(2, devicePixelRatio || 1); c.className = 'fete-toile'; c.setAttribute('aria-hidden', 'true'); (hote || document.body).append(c);
    const x = c.getContext('2d'), T = { c, x, W: 0, H: 0 }, taille = () => { T.W = innerWidth; T.H = innerHeight; c.width = T.W * d; c.height = T.H * d; x.setTransform(d, 0, 0, d, 0, 0); };
    taille(); addEventListener('resize', taille); T.fin = () => { removeEventListener('resize', taille); c.remove(); T.mort = true; };
    T.boucle = f => { let l = 0; const g = n => { if (T.mort) return; const dt = Math.min(.05, l ? (n - l) / 1000 : .016); l = n; x.clearRect(0, 0, T.W, T.H); f(dt, n / 1000); if (!T.mort) requestAnimationFrame(g); }; requestAnimationFrame(g); };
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
  return { confettis, rangement, petales };
};
