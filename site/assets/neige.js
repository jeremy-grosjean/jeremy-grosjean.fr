/* jeremy-grosjean.fr — Lot 95 : neige discrète.
   Des flocons fins tombent derrière la page et une congère se forme sur un seul élément (la pastille de disponibilité).
   - doigt ou souris dans la congère : la neige est balayée à cet endroit, avec quelques éclats ;
   - clic, toucher ou focus sur l’élément : toute la congère s’affaisse (400 ms), puis se reforme ;
   - téléphone incliné : les flocons suivent la gravité ; fortement incliné, la congère glisse et se vide par le côté.
   Aucune donnée ne quitte l’appareil. window.JG_NEIGE(options) renvoie { stop, redraw, sensor, needAsk }. */
'use strict';
window.JG_NEIGE = function (o) {
  const COLS = { light: ['#A8C0D8', '#A8C0D8', '#B4CAE0', '#C5D7E8'], dark: ['#DCEAF8', '#C5D7E8', '#FFFFFF', '#B9D0E8'] };
  const HMAX = 16, FILL = 25, PAD = 60, PADB = 90, OFF = .4;
  const layer = o.layer, target = o.target, TAU = Math.PI * 2;
  const mk = () => { const c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true'); return c; };
  const fall = mk(), fx = fall.getContext('2d'), pile = mk(), px = pile.getContext('2d');
  if (!fx || !px) return null;
  pile.className = 'neige-pile'; layer.append(fall); document.body.append(pile);

  let W = 0, H = 0, raf = 0, last = 0, dead = false, light = true, themeT = 0;
  let flakes = [], sprites = [], bits = [], grain = null;
  let w = 0, h = [], top = [], base = [], rad = 0, boxKey = '', bx = 0, by = 0, off = 0, age = 0;
  let PL = PAD, PR = PAD, gx = 0, gy = 1, tx = 0, ty = 1, slide = 0, pouring = 0, sensorOn = false, finger = null;

  /* Flocons irréguliers dessinés une seule fois, puis recopiés (rapide sur téléphone) */
  function makeSprites() {
    sprites = [];
    for (const c of COLS[light ? 'light' : 'dark']) for (let k = 0; k < 3; k++) {
      const s = mk(), g = s.getContext('2d'), n = 7, r = []; s.width = s.height = 32; g.fillStyle = c; g.translate(16, 16);
      for (let i = 0; i < n; i++) { const a = i / n * TAU, q = 10 * (.62 + Math.random() * .55); r.push([Math.cos(a) * q * 1.25, Math.sin(a) * q * .85]); }
      g.beginPath(); for (let i = 0; i < n; i++) { const a = r[i], b = r[(i + 1) % n], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (!i) { const z = r[n - 1]; g.moveTo((z[0] + a[0]) / 2, (z[1] + a[1]) / 2); } g.quadraticCurveTo(a[0], a[1], m[0], m[1]); }
      g.fill(); sprites.push(s);
    }
    /* Grain « aquarelle » de la congère */
    const s = mk(), g = s.getContext('2d'); s.width = s.height = 160;
    for (let i = 0; i < 2600; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,.34)' : 'rgba(150,185,222,.20)'; g.beginPath(); g.arc(Math.random() * 160, Math.random() * 160, .3 + Math.random() * .6, 0, TAU); g.fill(); }
    grain = px.createPattern(s, 'repeat');
  }
  function flake(any) {
    const z = Math.random(); /* profondeur : 0 loin (petit, lent, pâle), 1 près */
    return { x: Math.random() * W, y: any ? Math.random() * H : -8, z, r: 1.5 + z * 2, v: 20 + z * 34, a: .3 + z * .55, p: Math.random() * TAU, q: .5 + Math.random() * .7, t: Math.random() * TAU, s: Math.random() * 12 | 0 };
  }
  function size() {
    const nW = innerWidth, nH = innerHeight; if (nW === W && Math.abs(nH - H) < 1) return;
    const wasW = W; W = nW; H = nH; const d = Math.min(2, devicePixelRatio || 1);
    fall.width = Math.round(W * d); fall.height = Math.round(H * d); fx.setTransform(d, 0, 0, d, 0, 0);
    fall.style.width = W + 'px'; fall.style.height = H + 'px';
    const n = W < 700 ? Math.round(35 + W / 70) : Math.round(Math.min(90, 60 + W / 64));
    if (wasW !== W || flakes.length !== n) flakes = Array.from({ length: n }, () => flake(true));
  }
  /* Place la congère sur l’élément, en coordonnées de page (elle défile donc avec lui sans décalage) */
  function place() {
    const e = target(), r = e && e.getBoundingClientRect();
    if (!r || !r.width) { pile.hidden = true; boxKey = ''; return; }
    pile.hidden = false; const nx = Math.round((r.left + scrollX) * 2) / 2, ny = Math.round((r.top + scrollY) * 2) / 2, nw = Math.round(r.width), d = Math.min(3, devicePixelRatio || 1);
    /* la toile ne dépasse jamais de la page (pas de défilement horizontal) */
    const dw = document.documentElement.clientWidth, pl = Math.max(0, Math.min(PAD, Math.floor(nx))), pr = Math.max(0, Math.min(PAD, Math.floor(dw - nx - nw - 1)));
    const hm = Math.max(7, Math.min(HMAX, o.room ? o.room(r) : HMAX)), k = nw + '|' + Math.round(r.height) + '|' + d + '|' + Math.round(hm) + '|' + pl + '|' + pr;
    if (nx !== bx || pl !== PL || ny !== by || !boxKey) { bx = nx; by = ny; pile.style.left = (bx - pl) + 'px'; pile.style.top = (by - PAD) + 'px'; }
    if (k === boxKey) return; boxKey = k; PL = pl; PR = pr;
    const old = h, ow = w; w = nw; h = new Float32Array(w + 1); top = new Float32Array(w + 1); base = new Float32Array(w + 1);
    rad = Math.min(parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0, r.height / 2, w / 2);
    const s = Math.random() * 9;
    for (let x = 0; x <= w; x++) {
      const m = Math.min(x, w - x), c = m < rad ? rad - Math.sqrt(Math.max(0, rad * rad - (rad - m) * (rad - m))) : 0;
      base[x] = Math.min(c, rad * .5);
      const u = x / w * 9; top[x] = hm * (.84 + .09 * Math.sin(u * .9 + s) + .05 * Math.sin(u * 2.1 + s * 2) + .02 * Math.sin(u * 4.7 + s));
      if (ow) h[x] = old[Math.round(x / w * ow)] || 0;
    }
    const cw = w + PL + PR, ch = PAD + PADB; pile.width = Math.round(cw * d); pile.height = Math.round(ch * d); pile.style.width = cw + 'px'; pile.style.height = ch + 'px';
    px.setTransform(d, 0, 0, d, PL * d, PAD * d); if (o.still()) settle();
  }
  function settle() { for (let x = 0; x <= w; x++) h[x] = top[x] * .75; }
  function puff(x, y, vx, vy, n) {
    for (let i = 0; i < n && bits.length < 90; i++) bits.push({ x: x + (Math.random() - .5) * 10, y: y - Math.random() * 6, vx: vx * (.4 + Math.random() * .8) + (Math.random() - .5) * 40, vy: vy * (.5 + Math.random()) - Math.random() * 30, r: 1 + Math.random() * 2.3, l: 1 });
  }
  /* Balayage : la neige part sous le doigt ou la souris */
  function wipe(x0, x1, speed) {
    const a = Math.min(x0, x1) - 14, b = Math.max(x0, x1) + 14; let sum = 0;
    for (let x = Math.max(0, Math.ceil(a)); x <= Math.min(w, b); x++) {
      const dd = Math.min(x - a, b - x) / 14, keep = dd >= 1 ? 0 : Math.pow(1 - dd, 2), was = h[x]; h[x] = Math.min(was, was * keep + .4); sum += was - h[x];
    }
    if (sum > 14) { const m = Math.max(0, Math.min(w, x1)); puff(m, base[Math.round(m)] - 6, Math.max(-160, Math.min(160, speed)), -45, Math.min(12, 2 + sum / 22)); }
  }
  function move(cx, cy, down) {
    if (!w || pile.hidden || o.still() || o.busy()) { finger = null; return; }
    const x = cx + scrollX - bx, y = cy + scrollY - by, now = performance.now(), reach = down ? 14 : 2;
    if (y < -HMAX - reach || y > (down ? 6 : 3) || x < -12 || x > w + 12) { finger = null; return; }
    const f = finger && now - finger.t < 200 ? finger : null;
    wipe(f ? f.x : x, x, f ? (x - f.x) / Math.max(.008, (now - f.t) / 1000) * .35 : 0); finger = { x, t: now };
  }
  const onMouse = e => { if (e.pointerType === 'mouse') move(e.clientX, e.clientY, false); };
  const onTouch = e => { const t = e.touches[0]; if (t) move(t.clientX, t.clientY, true); };
  const onHit = e => { const el = target(); if (!el || !el.contains(e.target) || off || o.still()) return;
    if (e.type === 'focusin') { try { if (!el.matches(':focus-visible')) return; } catch (x) {} }
    if (e.type === 'touchstart' && e.touches[0] && e.touches[0].clientY + scrollY - by < 6) return; /* bord de la congère : balayage */
    off = 1e-3; };

  /* Gravité réelle : direction du bas, ramenée au sens de l’écran */
  const onTilt = e => {
    if (e.beta == null || e.gamma == null) return; sensorOn = true;
    const R = Math.PI / 180, b = e.beta * R, g = e.gamma * R, a = ((screen.orientation && screen.orientation.angle) || window.orientation || 0) * R;
    const dx = Math.cos(b) * Math.sin(g), dy = Math.sin(b);
    tx = dx * Math.cos(a) + dy * Math.sin(a); ty = -dx * Math.sin(a) + dy * Math.cos(a);
  };
  const D = window.DeviceOrientationEvent, needAsk = () => !!D && typeof D.requestPermission === 'function' && matchMedia('(pointer: coarse)').matches && !sensorOn;
  async function sensor(tap) {
    if (sensorOn) return true; if (!D || dead) return false;
    try {
      /* L’écoute démarre toujours : sans autorisation, l’iPhone n’envoie simplement rien (chute verticale) ; Android n’en demande pas. */
      addEventListener('deviceorientation', onTilt, { passive: true });
      if (!tap || typeof D.requestPermission !== 'function') return false;
      if (await D.requestPermission() !== 'granted' || dead) return false; sensorOn = true; return true;
    } catch (x) { return false; }
  }

  function stepPile(dt) {
    if (off) { off += dt; if (off >= OFF) { off = 0; h.fill(0); age = 0; } return; }
    age += dt; const ang = Math.abs(gx) / Math.max(.2, gy); let sm = 0;
    for (let x = 0; x <= w; x++) if (h[x] < top[x]) h[x] = Math.min(top[x], h[x] + top[x] / FILL * dt);
    /* pentes adoucies : la neige tassée ne garde pas d’arête vive */
    for (let k = 0; k < 2; k++) { sm = h[0]; for (let x = 1; x < w; x++) { const c = h[x]; if (Math.abs(sm + h[x + 1] - 2 * c) > .25) h[x] = c * .8 + (sm + h[x + 1]) * .1; sm = c; } }
    /* inclinaison forte (≈ 30°) : tout glisse ; s’arrête sous ≈ 20° */
    if (!pouring && ang > .58) pouring = Math.sign(gx); else if (pouring && (ang < .36 || Math.sign(gx) !== pouring)) pouring = 0;
    slide += ((pouring ? pouring * w * Math.min(1.3, .5 + ang * .4) : 0) - slide) * Math.min(1, dt * 4);
    if (Math.abs(slide) > 1) {
      const n = new Float32Array(w + 1), v = slide * dt; let out = 0;
      for (let x = 0; x <= w; x++) { const s = x - v, i = Math.floor(s), f = s - i, at = j => j < 0 || j > w ? 0 : Math.max(0, h[j] - 1.5); n[x] = Math.min(h[x], 1.5) + at(i) * (1 - f) + at(i + 1) * f; }
      const end = v > 0 ? w : 0; for (let x = 0; x < Math.abs(v); x++) out += Math.max(0, h[Math.max(0, Math.min(w, end - Math.sign(v) * x))] - 1.8);
      h = n; if (out > 12 && Math.random() < dt * 34) puff(end, base[end] - 5, Math.sign(v) * 60, 35, 2);
    }
  }
  function drawPile() {
    px.clearRect(-PAD, -PAD, w + PAD * 2, PAD + PADB); if (pile.hidden || !w) return;
    const k = off ? 1 - off / OFF : 1, ease = k * k * (3 - 2 * k), lean = Math.max(-.35, Math.min(.35, gx * .6));
    const y = x => { const m = Math.min(x, w - x), e = Math.min(1, m / 15), t = Math.sqrt(1 - (1 - e) * (1 - e)); return base[x] - h[x] * t * ease * (1 + lean * (x / w * 2 - 1)); };
    px.globalAlpha = ease; px.beginPath(); px.moveTo(0, base[0] + 1);
    for (let x = 0; x <= w; x += 2) px.lineTo(x, y(x)); px.lineTo(w, base[w] + 1);
    for (let x = w; x >= 0; x -= 3) { const c = Math.min(1, h[x] / 8); px.lineTo(x, base[x] + .6 + c * (1.6 + .9 * Math.sin(x / 31) + .5 * Math.sin(x / 13))); }
    px.closePath();
    const g = px.createLinearGradient(0, -HMAX, 0, 5); g.addColorStop(0, light ? 'rgba(226,238,250,.92)' : 'rgba(240,247,255,.95)'); g.addColorStop(1, light ? 'rgba(203,222,243,.9)' : 'rgba(200,219,240,.92)'); px.fillStyle = g; px.fill();
    const s = px.createLinearGradient(0, 0, w, 6); [[0, .3], [.2, 0], [.38, .22], [.5, 0], [.7, .12], [.85, .3], [1, .42]].forEach(q => s.addColorStop(q[0], 'rgba(172,203,236,' + q[1] + ')')); px.fillStyle = s; px.fill();
    if (grain) { px.fillStyle = grain; px.fill(); }
    if (light) { px.strokeStyle = 'rgba(150,180,214,.38)'; px.lineWidth = .7; px.beginPath(); for (let x = 1; x < w; x += 2) x === 1 ? px.moveTo(x, y(x)) : px.lineTo(x, y(x)); px.stroke(); }
    px.fillStyle = light ? '#C3DAF2' : '#DCEAF8';
    for (const b of bits) { px.globalAlpha = Math.min(1, b.l * 1.6) * .9; px.beginPath(); px.arc(b.x, b.y, b.r, 0, TAU); px.fill(); }
    px.globalAlpha = 1;
  }
  function drawFall(dt) {
    fx.clearRect(0, 0, W, H); if (o.still()) return;
    const sx = bx - scrollX, sy = by - scrollY;
    for (const f of flakes) {
      f.p += f.q * dt; f.t += dt * .4 * (f.q - .8); const oy = f.y;
      f.x += (gx * f.v * 1.5 + Math.sin(f.p) * (5 + f.z * 7)) * dt; f.y += gy * f.v * dt;
      if (f.x < -10) f.x = W + 9; else if (f.x > W + 10) f.x = -9;
      const i = Math.round(f.x - sx), yy = i >= 0 && i <= w && !pile.hidden ? sy + base[i] - h[i] : 1e9;
      if (f.y > H + 8 || (oy <= yy && f.y > yy)) { Object.assign(f, flake(false)); continue; }
      const d = f.r * 1.6 * 2; fx.globalAlpha = f.a; fx.save(); fx.translate(f.x, f.y); fx.rotate(f.t); fx.drawImage(sprites[f.s], -d / 2, -d / 2, d, d); fx.restore();
    }
    fx.globalAlpha = 1;
  }
  function theme() { const c = document.documentElement, l = c.dataset.theme ? c.dataset.theme === 'light' : matchMedia('(prefers-color-scheme: light)').matches; if (l !== light || !sprites.length) { light = l; makeSprites(); } }
  function tick(now) {
    raf = 0; if (dead || document.hidden) return;
    const dt = Math.min(.1, last ? (now - last) / 1000 : .016); last = now;
    if (now - themeT > 600) { themeT = now; theme(); place(); }
    const hide = o.busy(); pile.classList.toggle('off', hide);
    if (!hide) {
      const q = 1 - Math.exp(-dt * 5); gx += (tx - gx) * q; gy += (Math.max(.3, ty) - gy) * q;
      if (!o.still()) stepPile(dt);
      for (let i = bits.length; i--;) { const b = bits[i]; b.vy += 190 * dt; b.vx += gx * 120 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.l -= dt * 1.1; if (b.l <= 0) bits.splice(i, 1); }
      drawFall(dt); drawPile(); if (o.still()) return;
    }
    raf = requestAnimationFrame(tick);
  }
  const wake = () => { if (!raf && !dead && !document.hidden) { last = 0; raf = requestAnimationFrame(tick); } };
  const redraw = () => { if (o.still() && w) settle(); themeT = 0; wake(); };
  const onSize = () => { size(); place(); redraw(); };
  const L = [[window, 'pointermove', onMouse], [window, 'touchstart', onTouch], [window, 'touchmove', onTouch], [document, 'click', onHit], [document, 'touchstart', onHit], [document, 'focusin', onHit], [window, 'resize', onSize], [window, 'orientationchange', onSize], [document, 'visibilitychange', wake]];
  for (const [t, n, f] of L) t.addEventListener(n, f, { passive: true });
  let ro = null; if (window.ResizeObserver) { ro = new ResizeObserver(() => { place(); redraw(); }); const e = target(); if (e) ro.observe(e); ro.observe(document.body); }
  theme(); size(); place(); sensor(false); wake();
  return {
    stop() { dead = true; cancelAnimationFrame(raf); if (ro) ro.disconnect(); for (const [t, n, f] of L) t.removeEventListener(n, f); removeEventListener('deviceorientation', onTilt); fall.remove(); pile.remove(); },
    redraw, sensor, needAsk,
    state: () => ({ flakes: flakes.length, w, max: w ? Math.max(...h) : 0, left: w ? h[Math.round(w * .2)] : 0, right: w ? h[Math.round(w * .8)] : 0, gx, sensorOn, running: !!raf })
  };
};

/* Lot 95 : textes du bouton flocon (6 langues) */
(function (L) {
  const D = {
    'fr': { snowBtn: 'Neige', snowOff: 'Arrêter la neige', snowOn: 'Faire tomber la neige', snowIsOff: 'Neige arrêtée', snowIsOn: 'Il neige', snowTilt: 'Inclinez le téléphone : la neige suit' },
    'en': { snowBtn: 'Snow', snowOff: 'Stop the snow', snowOn: 'Let it snow', snowIsOff: 'Snow stopped', snowIsOn: 'It’s snowing', snowTilt: 'Tilt your phone: the snow follows' },
    'zh-Hans': { snowBtn: '下雪', snowOff: '停止下雪', snowOn: '开始下雪', snowIsOff: '雪停了', snowIsOn: '下雪了', snowTilt: '倾斜手机，雪花会跟着飘' },
    'zh-Hant': { snowBtn: '下雪', snowOff: '停止下雪', snowOn: '開始下雪', snowIsOff: '雪停了', snowIsOn: '下雪了', snowTilt: '傾斜手機，雪花會跟著飄' },
    'yue': { snowBtn: '落雪', snowOff: '停雪', snowOn: '開始落雪', snowIsOff: '雪停咗', snowIsOn: '落雪喇', snowTilt: '側一側部電話，雪會跟住飄' },
    'ko': { snowBtn: '눈', snowOff: '눈 멈추기', snowOn: '눈 내리기', snowIsOff: '눈이 멈췄습니다', snowIsOn: '눈이 내립니다', snowTilt: '휴대폰을 기울이면 눈이 따라 움직입니다' }
  };
  for (const k of Object.keys(D)) if (L[k]) Object.assign(L[k], D[k]);
})(window.JG_I18N || {});
