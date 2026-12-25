/* jeremy-grosjean.fr — Lot 95 : neige discrète.
   Des flocons fins tombent derrière la page et une congère se forme sur un seul élément (la pastille de disponibilité).
   - doigt ou souris dans la congère : la neige est poussée dans le sens du geste, s’amasse devant, puis retombe en gerbe du même côté ;
   - clic, toucher ou focus sur l’élément : toute la congère s’affaisse (400 ms), puis se reforme ;
   - téléphone secoué : la congère tombe d’un coup ;
   - téléphone incliné : les flocons suivent la gravité ; fortement incliné, la congère glisse d’un bloc et se vide entièrement par le côté, puis repart de zéro ;
   - la neige chassée tombe jusqu’en bas de la page (voir hiver.js, chargé à la demande).
   Aucune donnée ne quitte l’appareil. window.JG_NEIGE(options) renvoie { stop, redraw, sensor, needAsk }. */
'use strict';
window.JG_NEIGE = function (o) {
  const COLS = { light: ['#9DBBE0', '#9DBBE0', '#98B7DE', '#94B4DD'], dark: ['#DCEAF8', '#C5D7E8', '#FFFFFF', '#B9D0E8'] };
  /* Valeurs mesurées image par image sur la vidéo de référence (7 min 49) : montée rapide puis de plus en plus lente (constante 9 s) */
  const HMAX = 30, TAUX = 9, PAD = 60, PADX = 170, PADB = 110, OFF = .4, TH = 54;
  const layer = o.layer, target = o.target, TAU = Math.PI * 2;
  const mk = () => { const c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true'); return c; };
  const fall = mk(), fx = fall.getContext('2d'), pile = mk(), px = pile.getContext('2d');
  if (!fx || !px) return null;
  /* la bande, exactement à la hauteur de la congère, coupe tout ce qui dépasserait à droite, même un instant.
     (« overflow-x: clip » est à éviter : Safari peut couper aussi en hauteur) */
  const zone = document.createElement('div'); zone.className = 'neige-zone'; zone.setAttribute('aria-hidden', 'true');
  pile.className = 'neige-pile'; layer.append(fall); zone.append(pile); document.body.append(zone);

  /* Appareil modeste (app.js le mesure) : moins de flocons, dessin moins fin, 30 images par seconde au plus */
  const leger = () => !!(o.leger && o.leger()); let lg = false;
  let W = 0, H = 0, raf = 0, pose = 0, last = 0, dead = false, light = true, themeT = 0;
  let flakes = [], sprites = [], bits = [], tex = null, texX = 0;
  let w = 0, h = [], top = [], base = [], rad = 0, boxKey = '', bx = 0, by = 0, off = 0;
  let PL = PAD, PR = PAD, gx = 0, gy = 1, tx = 0, ty = 1, pouring = 0, sensorOn = false, finger = null, owed = 0;
  let bas = null, bloc = null, dec = 0, vit = 0, vide = 0, flot = 0, vidange = 0; /* bas de page ; bloc qui glisse ; pause quand tout est parti */

  /* Flocons irréguliers dessinés une seule fois, puis recopiés (rapide sur téléphone) */
  function makeSprites() {
    sprites = [];
    for (const c of COLS[light ? 'light' : 'dark']) for (let k = 0; k < 3; k++) {
      const s = mk(), g = s.getContext('2d'), n = 8, bean = Math.random() * n | 0, r = []; s.width = s.height = 32; g.fillStyle = c; g.translate(16, 16);
      for (let i = 0; i < n; i++) { const a = i / n * TAU, q = 10.5 * (.8 + Math.random() * .4) * (i === bean ? .45 : 1); r.push([Math.cos(a) * q * 1.3, Math.sin(a) * q * .85]); } /* un creux : forme de haricot */
      g.beginPath(); for (let i = 0; i < n; i++) { const a = r[i], b = r[(i + 1) % n], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (!i) { const z = r[n - 1]; g.moveTo((z[0] + a[0]) / 2, (z[1] + a[1]) / 2); } g.quadraticCurveTo(a[0], a[1], m[0], m[1]); }
      g.fill(); sprites.push(s);
    }
    boxKey = '';
  }
  /* Texture « aquarelle » : deux bleus mélangés en petits points, plus denses vers le bas et par nappes obliques */
  function makeTex() {
    const c = mk(), k = 2, W2 = Math.max(2, w * k), H2 = TH * k; c.width = W2; c.height = H2; const g = c.getContext('2d'), im = g.createImageData(W2, H2), d = im.data;
    const n = new Float32Array(W2 * H2); for (let i = 0; i < n.length; i++) n[i] = Math.random();
    /* trois tons posés en points, jamais fondus, comme sur la référence */
    const C = light ? [[244, 249, 255], [230, 240, 251], [208, 225, 246]] : [[250, 252, 255], [232, 241, 252], [206, 222, 241]], q = (u, m, l) => Math.exp(-((u - m) / l) * ((u - m) / l));
    for (let y = 0; y < H2; y++) for (let x = 0; x < W2; x++) {
      const i = y * W2 + x, r1 = x + 1 < W2 ? i + 1 : i, d1 = y + 1 < H2 ? i + W2 : i, L1 = x ? i - 1 : i, U1 = y ? i - W2 : i, v = (n[i] * 2 + n[r1] + n[d1] + n[L1] + n[U1]) / 6 - .5;
      const h01 = Math.max(0, (y / H2 - .3) / .7), u = x / W2 + (h01 - .6) * .12;
      const f = .12 + .5 * h01 + .34 * q(u, .27, .13) + .42 * q(u, .56, .09) + .6 * q(u, 1, .12) - .22 * q(u, .1, .07) - .12 * q(u, .42, .06) - .2 * q(u, .8, .06) + v * 1.05;
      const c0 = C[f > .82 ? 2 : f > .36 ? 1 : 0]; for (let z = 0; z < 3; z++) d[i * 4 + z] = c0[z]; d[i * 4 + 3] = 255;
    }
    g.putImageData(im, 0, 0); tex = c;
  }
  function flake(any) {
    const z = Math.pow(Math.random(), 1.5); /* profondeur : 0 loin (petit, lent, pâle), 1 près */
    return { x: Math.random() * W, y: any ? Math.random() * H : -8, z, r: 1.45 + z * 1.55, v: 23 + z * 36, a: .82 + z * .18, p: Math.random() * TAU, q: .5 + Math.random() * .7, t: Math.random() * TAU, s: Math.min(3, z * 4 | 0) * 3 + (Math.random() * 3 | 0) };
  }
  function size() {
    const nW = innerWidth, nH = innerHeight; if (nW === W && Math.abs(nH - H) < 1 && lg === leger()) return;
    const wasW = W; W = nW; H = nH; lg = leger(); const d = Math.min(lg ? 1.25 : 2, devicePixelRatio || 1);
    fall.width = Math.round(W * d); fall.height = Math.round(H * d); fx.setTransform(d, 0, 0, d, 0, 0);
    fall.style.width = W + 'px'; fall.style.height = H + 'px';
    const n = Math.round(Math.max(40, Math.min(150, W * H / 4300)) * (lg ? .6 : 1)); /* même densité que la référence : environ 75 sur un téléphone */
    if (wasW !== W || flakes.length !== n) flakes = Array.from({ length: n }, () => flake(true));
  }
  /* Place la congère sur l’élément, en coordonnées de page (elle défile donc avec lui sans décalage) */
  function place() {
    const e = target(), r = e && e.getBoundingClientRect();
    if (!r || !r.width) { pile.hidden = true; boxKey = ''; return; }
    pile.hidden = false; const nx = Math.round((r.left + scrollX) * 2) / 2, ny = Math.round((r.top + scrollY) * 2) / 2, nw = Math.round(r.width), d = Math.min(3, devicePixelRatio || 1);
    /* la toile ne dépasse jamais de la page (pas de défilement horizontal) */
    const dw = document.documentElement.clientWidth, pl = Math.max(0, Math.min(PADX, Math.floor(nx))), pr = Math.max(0, Math.min(PADX, Math.floor(dw - nx - nw - 1)));
    const hm = Math.max(7, Math.min(HMAX, o.room ? o.room(r) : HMAX)), k = nw + '|' + Math.round(r.height) + '|' + d + '|' + Math.round(hm) + '|' + pl + '|' + pr;
    if (nx !== bx || pl !== PL || ny !== by || !boxKey) { bx = nx; by = ny; pile.style.left = (bx - pl) + 'px'; zone.style.top = (by - PAD) + 'px'; zone.style.height = (PAD + PADB) + 'px'; }
    if (k === boxKey) return; boxKey = k; PL = pl; PR = pr;
    const old = h, ow = w; w = nw; h = new Float32Array(w + 1); top = new Float32Array(w + 1); base = new Float32Array(w + 1);
    rad = Math.min(parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0, r.height / 2, w / 2);
    const bo = (u, m, l) => Math.exp(-((u - m) / l) * ((u - m) / l));
    for (let x = 0; x <= w; x++) {
      const m = Math.min(x, w - x), c = m < rad ? rad - Math.sqrt(Math.max(0, rad * rad - (rad - m) * (rad - m))) : 0;
      base[x] = Math.min(c, rad * .5);
      const u = x / w; top[x] = hm * (.58 + .16 * bo(u, .08, .08) + .22 * bo(u, .43, .15) + .42 * bo(u, .79, .115) + .2 * bo(u, 1, .1));
      if (ow) h[x] = old[Math.round(x / w * ow)] || 0;
    }
    if (bloc) { const b = bloc; bloc = new Float32Array(w + 1); for (let x = 0; x <= w; x++) bloc[x] = b[Math.round(x / w * ow)] || 0; dec *= w / Math.max(1, ow); } /* la largeur change pendant la glissade : le bloc suit */
    const cw = w + PL + PR, ch = PAD + PADB; pile.width = Math.round(cw * d); pile.height = Math.round(ch * d); pile.style.width = cw + 'px'; pile.style.height = ch + 'px';
    px.setTransform(d, 0, 0, d, PL * d, PAD * d); makeTex(); if (o.still()) settle();
  }
  function settle() { for (let x = 0; x <= w; x++) h[x] = top[x] * .75; }
  function puff(x, y, vx, vy, n, sp, vol) {
    for (let i = 0; i < n && bits.length < 150; i++) bits.push({ vol: (vol || 0) / n, x: x + (Math.random() - .5) * (sp || 9), y: y - Math.random() * 6, vx: vx * (.4 + Math.random() * .8) + (Math.random() - .5) * 90, vy: vy * (.5 + Math.random()) - Math.random() * 30, r: 1 + Math.random() * 2.1, e: .75 + Math.random() * .25, t: Math.random() * 3, l: 1 });
  }
  /* Un flocon qui touche la congère s’y ajoute, à l’endroit exact */
  function land(i, q) { for (let k = -14; k <= 14; k++) { const x = i + k; if (x >= 0 && x <= w) h[x] = Math.min(top[x] + .5, h[x] + q * .2 * Math.exp(-k * k / 40)); } }
  /* Balayage : la neige part dans le sens du geste. Une partie s’amasse devant le doigt (comme devant une pelle), le reste
     s’envole du même côté puis retombe ; arrivée au bout, elle bascule dans le vide. */
  function wipe(x0, x1, speed) {
    const s = Math.sign(x1 - x0), back = s ? 24 : 26, front = s ? 12 : 26, bord = 34; let a = Math.min(x0, x1) - (s < 0 ? front : back), b = Math.max(x0, x1) + (s < 0 ? back : front), sum = 0;
    if (a < bord) a = -40; if (b > w - bord) b = w + 40; /* près d’un bout, tout part */
    for (let x = Math.max(0, Math.ceil(a)); x <= Math.min(w, b); x++) {
      const dl = Math.min(1, (x - a) / (s < 0 ? 10 : 22)), dr = Math.min(1, (b - x) / (s > 0 ? 10 : 22)), dd = Math.min(dl, dr), cap = top[x] * (1 - dd * dd * (3 - 2 * dd)), was = h[x];
      h[x] = Math.min(was, cap); sum += was - h[x];
    }
    if (bas) bas.frotte(x1 + bx, Math.min(1, .25 + Math.abs(speed) / 1100) * Math.min(1, .25 + sum / 160), false);
    if (!s) { flot += sum; if (sum > 40) { spray(x1, 0, 0, 3, null, flot); flot = 0; } return; }
    /* bourrelet poussé devant le doigt : la hauteur est limitée, le surplus s’envole */
    let give = sum * .62, over = sum - give; const c = x1 + s * 26, G = 14, n = G * Math.sqrt(TAU);
    for (let k = -34; k <= 34; k++) { const x = Math.round(c + k), q = give / n * Math.exp(-k * k / (2 * G * G)); if (x < 0 || x > w) { over += q; continue; } const m = Math.max(h[x], top[x] * 1.1), v = Math.min(m, h[x] + q); over += h[x] + q - v; h[x] = v; }
    flot += over; owed = Math.min(400, owed + over); const k = Math.min(14, owed / 26 | 0); if (k) { owed -= k * 26; spray(x1, s, Math.min(900, Math.abs(speed)), k, x0, flot); flot = 0; }
    /* presque tout est parti : les derniers restes tombent aussi */
    let reste = 0, plein = 0; for (let x = 0; x <= w; x++) { reste += h[x]; plein += top[x]; } if (reste < plein * .07 && sum > 3) vidange = s;
  }
  const volume = () => { let v = 0; for (let x = 0; x <= w; x++) v += h[x]; return v; };
  /* Tout tombe d’un coup, sur toute la largeur */
  function lache(n) { const v = volume() + flot; flot = 0; if (v < 4) return; for (let i = 0; i < n; i++) { const x = (i + Math.random()) / n * w, q = Math.round(x); puff(x, base[q] - h[q] / 2, 0, 20, 1, 6, v / n); } }
  /* Gerbe : chaque éclat garde l’élan du geste, freiné par l’air, puis tombe */
  function spray(x1, s, sp, n, x0, vol) {
    const f = 80 + sp * .42;
    for (let i = 0; i < n && bits.length < 150; i++) {
      const u = Math.random(), x = Math.max(0, Math.min(w, (x0 == null ? x1 : x1 + (x0 - x1) * u * .8) + s * (6 + Math.random() * 14))), q = Math.round(x), p = Math.pow(Math.random(), 1.6);
      bits.push({ vol: (vol || 0) / n, x, y: base[q] - 3 - Math.random() * Math.max(6, h[q]), vx: s * f * (.35 + Math.random() * .85) + (s ? 0 : (Math.random() - .5) * 60), vy: -(18 + Math.random() * (40 + sp * .09)), r: .9 + p * 2.4, e: .7 + Math.random() * .3, t: Math.random() * 3, w: (s || 1) * (2 + Math.random() * 5), d: .7 + (1 - p) * .9, l: 1.35 });
    }
  }
  
  function move(cx, cy, down) {
    if (down && w && o.still() && o.reveil && !(o.pause && o.pause())) { const x = cx + scrollX - bx, y = cy + scrollY - by; if (y > -HMAX - 14 && y < 0 && x > 0 && x < w) o.reveil(); return; }
    if (!w || pile.hidden || o.still() || o.busy() || (o.pause && o.pause())) { finger = null; return; }
    const x = cx + scrollX - bx, y = cy + scrollY - by, now = performance.now(), reach = down ? 14 : 2;
    const f = finger && now - finger.t < 200 ? finger : null, room = f ? 60 : 12; /* le geste peut finir au-delà du bord : la neige tombe dans le vide */
    if (y < -HMAX - reach || y > (down ? 6 : 3) || x < -room || x > w + room) { finger = null; return; }
    if (f && Math.abs(x - f.x) < 1) return;
    const sp = f ? (x - f.x) / Math.max(.008, (now - f.t) / 1000) : 0; wipe(f ? f.x : x, x, sp); finger = { x, t: now };
    if (f) { const X = cx, Y = cy; for (const q of flakes) { const d = Math.hypot(q.x - X, q.y - Y); if (d < 110) q.w = Math.max(-160, Math.min(160, (q.w || 0) + Math.max(-600, Math.min(600, sp)) * .1 * (1 - d / 110))); } }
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
  /* Secousse franche : la congère s’effondre d’un coup, avec des éclats */
  let shakeT = 0;
  const onShake = e => { const a = e.accelerationIncludingGravity; if (!a || off || !w || o.still()) return; const g = Math.hypot(a.x || 0, a.y || 0, a.z || 0), now = Date.now();
    if (g > 24 && now - shakeT > 1500) { shakeT = now; for (let x = 8; x < w; x += 26) if (h[x] > 3) puff(x, base[x] - h[x] / 2, 0, -60, 3, 20); if (bas) bas.frotte(bx + w / 2, 1, true); off = 1e-3; } };
  const D = window.DeviceOrientationEvent, needAsk = () => !!D && typeof D.requestPermission === 'function' && matchMedia('(pointer: coarse)').matches && !sensorOn;
  async function sensor(tap) {
    if (sensorOn) return true; if (!D || dead) return false;
    try {
      /* L’écoute démarre toujours : sans autorisation, l’iPhone n’envoie simplement rien (chute verticale) ; Android n’en demande pas. */
      addEventListener('deviceorientation', onTilt, { passive: true }); addEventListener('devicemotion', onShake, { passive: true });
      if (!tap || typeof D.requestPermission !== 'function') return false;
      if (await D.requestPermission() !== 'granted' || dead) return false; sensorOn = true; return true;
    } catch (x) { return false; }
  }

  function stepPile(dt) {
    if (off) { if (off < .002) { lache(34); bloc = null; pouring = vidange = vit = dec = 0; } /* touchée ou secouée pendant une glissade : le bloc ne doit pas revenir */ off += dt; if (off >= OFF) { off = 0; h.fill(0); texX = 0; vide = .5; } return; }
    const ang = Math.abs(gx) / Math.max(.2, gy);
    if (vidange) { let v = 0; for (let x = 0; x <= w; x++) { const q = h[x] * (1 - Math.exp(-dt * 16)); h[x] -= q; v += q; if (h[x] < .12) h[x] = 0; } flot += v; if (volume() < 6) { h.fill(0); spray(w / 2, vidange, 120, 3, vidange > 0 ? 0 : w, flot); flot = 0; vidange = 0; vide = .7; } return; }
    /* inclinaison forte (≈ 30°) : la congère part d’un bloc ; s’arrête sous ≈ 20° ; téléphone posé presque à plat : rien ne glisse */
    if (!bloc && ang > .58 && Math.abs(gx) > .44 && volume() > w * 3) { bloc = Float32Array.from(h); dec = vit = 0; pouring = Math.sign(gx); }
    if (bloc) { glisse(dt, ang); return; }
    if (vide > 0) { vide -= dt; return; }
    let sm = 0;
    for (let x = 0; x <= w; x++) { const g = top[x] - h[x]; h[x] += g * (1 - Math.exp(-dt / TAUX)); }
    /* pentes adoucies : la neige tassée ne garde pas d’arête vive */
    for (let k = 0; k < 2; k++) { sm = h[0]; for (let x = 1; x < w; x++) { const c = h[x]; if (Math.abs(sm + h[x + 1] - 2 * c) > .02) h[x] = c * .6 + (sm + h[x + 1]) * .2; sm = c; } }
    texX *= Math.exp(-dt / 3);
  }
  /* Le bloc garde sa forme, son bout arrière est arrondi, et la pastille est nue derrière lui (mesuré sur la référence : parti en 1 s) */
  function glisse(dt, ang) {
    const lache1 = dec < w * .3 && (ang < .36 || Math.abs(gx) < .3 || Math.sign(gx) !== pouring); vit += ((lache1 ? 0 : w * 1.9) - vit) * Math.min(1, dt * (lache1 ? 9 : 2.6)); const av = dec; dec += vit * dt; texX = pouring * Math.min(dec, w) * .999;
    if (lache1 && vit < 6) { bloc = null; pouring = 0; return; }
    for (let i = Math.floor(av); i < Math.min(w + 1, Math.floor(dec)); i++) flot += bloc[pouring > 0 ? w - i : i];
    for (let x = 0; x <= w; x++) { const q = pouring > 0 ? x - dec : x + dec, i = Math.floor(q), f = q - i, m = pouring > 0 ? q : w - q; if (m < 0 || i < 0 || i >= w) { h[x] = 0; continue; } const e = Math.min(1, m / 24); h[x] = (bloc[i] * (1 - f) + bloc[i + 1] * f) * (dec > 2 ? Math.sqrt(1 - (1 - e) * (1 - e)) : 1); }
    const end = pouring > 0 ? w : 0; if (bas) bas.frotte(bx + end, Math.min(1, vit / (w * 1.5)), true);
    if (flot > 60) { const n = Math.min(4, 1 + flot / 110 | 0); puff(end + pouring * 3, base[end] - 3, pouring * (22 + vit * .09), 34, n, 9, flot); flot = 0; }
    if (dec >= w) { if (flot) puff(end, base[end], pouring * 40, 30, 2, 8, flot); flot = 0; h.fill(0); bloc = null; pouring = 0; vide = .5; texX = 0; }
  }
  function drawPile() {
    px.clearRect(-PL, -PAD, w + PL + PR, PAD + PADB); if (pile.hidden || !w) return;
    const k = off ? 1 - off / OFF : 1, ease = k * k * (3 - 2 * k), lean = Math.max(-.35, Math.min(.35, gx * .6));
    /* bouts arrondis : la neige épaisse forme un dôme qui descend sur le côté ; la neige fine suit simplement le bord */
    const y = x => { const m = Math.min(x, w - x), e = Math.min(1, m / Math.min(24, 8 + h[x])), t = Math.sqrt(1 - (1 - e) * (1 - e)), hh = h[x] * (1 + lean * (x / w * 2 - 1)) / (1 + Math.abs(lean)) * ease, c = Math.min(1, hh / 10);
      return (base[x] - hh * t) * (1 - c) + (base[0] - (hh + base[0]) * t) * c; };
    px.beginPath(); let vu = false;
    for (let x = 0; x <= w; x++) { if (h[x] < .3) continue; let b = x; while (b < w && h[b + 1] >= .3) b++; vu = true;
      px.moveTo(x, base[x]); for (let i = x; i < b; i += 2) px.lineTo(i, y(i)); px.lineTo(b, y(b)); px.lineTo(b, base[b]);
      for (let i = b; i >= x; i -= 3) { const c = Math.min(1, h[i] / 8); px.lineTo(i, base[i] + c * (.6 + Math.min(1, rad / 21) * (5 + 1.5 * Math.sin(i / w * 11 + 2) + .6 * Math.sin(i / w * 23)) * Math.min(1, .4 + Math.min(i, w - i) / 30))); }
      px.closePath(); x = b; }
    if (vu) { px.globalAlpha = ease;
    /* ombre très légère : elle détache la neige du fond bleuté du site (l’application de référence a un fond blanc) */
    if (light) { px.lineJoin = 'round'; px.strokeStyle = '#5C80AC'; for (const [q, a] of [[9, .035], [6, .05], [3.5, .07], [1.6, .1]]) { px.globalAlpha = a * ease; px.lineWidth = q; px.stroke(); } px.globalAlpha = ease; }
    px.save(); px.clip(); if (tex) { const o1 = texX, y0 = 14 - TH; px.drawImage(tex, o1, y0, w, TH); if (o1) { px.translate(o1 > 0 ? o1 : o1 + 2 * w, 0); px.scale(-1, 1); px.drawImage(tex, 0, y0, w, TH); } } px.restore(); }
    px.fillStyle = light ? '#B9D2EF' : '#DCEAF8';
    for (const b of bits) { px.globalAlpha = Math.min(1, b.l * 1.6) * .9 * (bas ? 1 : Math.max(0, Math.min(1, (PADB - 4 - b.y) / 30, (b.x + PL) / 14, (w + PR - b.x) / 14))); px.beginPath(); px.ellipse(b.x, b.y, b.r, b.r * b.e, b.t, 0, TAU); px.fill(); }
    px.globalAlpha = 1;
  }
  function drawFall(dt) {
    fx.clearRect(0, 0, W, H); if (o.still()) return;
    const sx = bx - scrollX, sy = by - scrollY;
    for (const f of flakes) {
      f.p += f.q * dt; f.t += dt * .4 * (f.q - .8); const oy = f.y;
      if (f.w) { f.w *= Math.exp(-dt * 1.8); if (Math.abs(f.w) < 1) f.w = 0; }
      f.x += (gx * f.v * 1.5 + (f.w || 0) + Math.sin(f.p) * (3 + f.z * 4)) * dt; f.y += gy * f.v * dt;
      if (f.x < -10) f.x = W + 9; else if (f.x > W + 10) f.x = -9;
      const i = Math.round(f.x - sx), yy = i >= 0 && i <= w && !pile.hidden ? sy + base[i] - h[i] : 1e9;
      if (bas && f.y > H - bas.hauteur(f.x) && f.x > 0 && f.x < W) { bas.pose(f.x, f.r * 5); Object.assign(f, flake(false)); continue; }
      if (f.y > H + 8 || (oy <= yy && f.y > yy)) { if (yy < 1e8 && f.y <= H + 8 && !off && !pouring) land(i, f.r); Object.assign(f, flake(false)); continue; }
      const d = f.r * 1.6 * 2; fx.globalAlpha = f.a; fx.save(); fx.translate(f.x, f.y); fx.rotate(f.t); fx.drawImage(sprites[f.s], -d / 2, -d / 2, d, d); fx.restore();
    }
    fx.globalAlpha = 1;
  }
  function theme() { const c = document.documentElement, l = c.dataset.theme ? c.dataset.theme === 'light' : matchMedia('(prefers-color-scheme: light)').matches; if (l !== light || !sprites.length) { light = l; makeSprites(); } }
  /* Image suivante : tout de suite sur l'accueil, un peu plus tard derrière une fenêtre (fond flou) ou quand rien ne se voit */
  const suite = () => { const ms = o.repos ? o.repos() : 0; if (ms) pose = setTimeout(() => { pose = 0; raf = requestAnimationFrame(tick); }, ms); else raf = requestAnimationFrame(tick); };
  function tick(now) {
    raf = 0; if (dead || document.hidden) return;
    if (lg !== leger()) size(); if (lg && last && now - last < 30) { raf = requestAnimationFrame(tick); return; }
    const dt = Math.min(.1, last ? (now - last) / 1000 : .016); last = now;
    if (now - themeT > 600) { themeT = now; theme(); place(); }
    const hide = o.busy(); pile.classList.toggle('off', hide); if (bas && hide) bas.cache(true);
    if (!hide) {
      const q = 1 - Math.exp(-dt * 5); gx += (tx - gx) * q; gy += (Math.max(.3, ty) - gy) * q;
      if (!o.still()) stepPile(dt);
      for (let i = bits.length; i--;) { const b = bits[i]; const oy = b.y, k = b.d || 1; b.vy += (430 - b.vy * 1.5 * k) * dt; b.vx += (gx * 200 - b.vx * k) * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.t += (b.w || 0) * dt; if (!bas) b.l -= dt * 1.1;
        if (bas && (b.y > PADB - 40 || b.x < 8 - PL || b.x > w + PR - 8)) { bas.tombe(b.x + bx - scrollX, b.y + by - scrollY, b.vx, b.vy, b.r, b.vol || 4); bits.splice(i, 1); continue; }
        const i0 = Math.round(b.x); if (b.w && b.vy > 0 && i0 > 0 && i0 < w && !off && !pouring && h[i0] > 3 && oy <= base[i0] - h[i0] && b.y > base[i0] - h[i0] && !vidange) { land(i0, b.r * 1.6); b.l = 0; } /* retombe sur la congère : elle s’y ajoute */
        if (b.l <= 0) bits.splice(i, 1); }
      drawFall(dt); drawPile(); if (bas) bas.cache(o.still()); if (o.still()) return; if (bas) bas.image(dt, light, gx, o.pause && o.pause());
    }
    suite();
  }
  const wake = () => { if (!raf && !pose && !dead && !document.hidden) { last = 0; raf = requestAnimationFrame(tick); } };
  const redraw = () => { if (o.still() && w) settle(); themeT = 0; wake(); };
  const onSize = () => { size(); place(); redraw(); };
  const L = [[window, 'pointermove', onMouse], [window, 'touchstart', onTouch], [window, 'touchmove', onTouch], [document, 'click', onHit], [document, 'touchstart', onHit], [document, 'focusin', onHit], [window, 'resize', onSize], [window, 'orientationchange', onSize], [document, 'visibilitychange', wake]];
  for (const [t, n, f] of L) t.addEventListener(n, f, { passive: true });
  let ro = null; if (window.ResizeObserver) { ro = new ResizeObserver(() => { place(); redraw(); }); const e = target(); if (e) ro.observe(e); ro.observe(document.body); }
  theme(); size(); place(); sensor(false); wake();
  if (o.bas && !o.still()) o.bas(layer).then(b => { if (dead) { if (b) b.stop(); } else bas = b; }).catch(() => {});
  return {
    stop() { dead = true; if (bas) bas.stop(); cancelAnimationFrame(raf); clearTimeout(pose); if (ro) ro.disconnect(); for (const [t, n, f] of L) t.removeEventListener(n, f); removeEventListener('deviceorientation', onTilt); removeEventListener('devicemotion', onShake); fall.remove(); zone.remove(); },
    redraw, sensor, needAsk, secoue() { if (!off && w && !o.still()) { if (bas) bas.frotte(bx + w / 2, 1, true); off = 1e-3; } },
    state: () => ({ flakes: flakes.length, w, max: w ? Math.max(...h) : 0, left: w ? h[Math.round(w * .2)] : 0, right: w ? h[Math.round(w * .8)] : 0, gx, bits: bits.length, wind: bits.length ? bits.reduce((a, b) => a + b.vx, 0) / bits.length : 0, sensorOn, running: !!(raf || pose), volume: w ? volume() : 0, bas: bas && bas.etat() }), bas: () => bas
  };
};

/* Lot 95 : textes du bouton flocon (6 langues) */
(function (L) {
  const D = {
    'fr': { snowFige: 'Neige immobile : l’animer', a11yFige: ', immobile : votre appareil réduit les animations', sonIos: 'Son activé. Rien ? Vérifiez le mode silencieux', snowBtn: 'Neige', snowOff: 'Arrêter la neige', snowOn: 'Faire tomber la neige', snowIsOff: 'Neige arrêtée', snowIsOn: 'Il neige', snowTilt: 'Inclinez le téléphone : la neige suit', snowSon: 'Activez le son : vous entendrez la neige' },
    'en': { snowFige: 'Still snow: animate it', a11yFige: ', still: your device reduces motion', sonIos: 'Sound on. Nothing? Check silent mode', snowBtn: 'Snow', snowOff: 'Stop the snow', snowOn: 'Let it snow', snowIsOff: 'Snow stopped', snowIsOn: 'It’s snowing', snowTilt: 'Tilt your phone: the snow follows', snowSon: 'Turn the sound on to hear the snow' },
    'zh-Hans': { snowFige: '雪是静止的：让它动起来', a11yFige: '，静止：您的设备减少动态效果', sonIos: '声音已打开。没有声音？请检查静音模式', snowBtn: '下雪', snowOff: '停止下雪', snowOn: '开始下雪', snowIsOff: '雪停了', snowIsOn: '下雪了', snowTilt: '倾斜手机，雪花会跟着飘', snowSon: '打开声音，就能听到雪声' },
    'zh-Hant': { snowFige: '雪是靜止的：讓它動起來', a11yFige: '，靜止：您的裝置減少動態效果', sonIos: '聲音已開啟。沒有聲音？請檢查靜音模式', snowBtn: '下雪', snowOff: '停止下雪', snowOn: '開始下雪', snowIsOff: '雪停了', snowIsOn: '下雪了', snowTilt: '傾斜手機，雪花會跟著飄', snowSon: '打開聲音，就能聽到雪聲' },
    'yue': { snowFige: '雪而家唔郁：令佢郁起嚟', a11yFige: '，唔郁：你部機減少咗動態效果', sonIos: '聲音開咗。冇聲？睇下靜音模式', snowBtn: '落雪', snowOff: '停雪', snowOn: '開始落雪', snowIsOff: '雪停咗', snowIsOn: '落雪喇', snowTilt: '側一側部電話，雪會跟住飄', snowSon: '開咗聲，就聽到雪聲' },
    'ko': { snowFige: '멈춘 눈: 움직이게 하기', a11yFige: ', 정지: 기기에서 동작 줄이기 사용 중', sonIos: '소리 켜짐. 안 들리나요? 무음 모드를 확인하세요', snowBtn: '눈', snowOff: '눈 멈추기', snowOn: '눈 내리기', snowIsOff: '눈이 멈췄습니다', snowIsOn: '눈이 내립니다', snowTilt: '휴대폰을 기울이면 눈이 따라 움직입니다', snowSon: '소리를 켜면 눈 소리가 들립니다' }
  };
  for (const k of Object.keys(D)) if (L[k]) Object.assign(L[k], D[k]);
})(window.JG_I18N || {});
