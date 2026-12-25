/* jeremy-grosjean.fr — Lot 102 : recherche sur tout le site et atelier (chargés à la demande), thème qui s'ouvre en cercle,
   cadre en relief, moments de l'année. Textes dans les 6 langues ; la logique est appelée par app.js. */
'use strict';
(L => {
  const D = {
    fr: { atTitle: 'Tout chercher', atBtn: 'Tout chercher', atMore: 'Plus d’outils', atMoreG: 'Plus de simulations et de jeux', atMail: 'Préparer mon message', atErr: 'Signaler une erreur', atSee: 'Voir une attaque bloquée', atKnow: 'Ce que ce site sait de vous', atLoad: 'Chargement impossible. Vérifiez la connexion.', voeux: a => `Bonne année ${a} !`, feteFin: 'Fêtes terminées, retour au support !', petBtn: 'Pétales de printemps', petOn: 'Faire tomber les pétales', petOff: 'Arrêter les pétales', petIsOn: 'Les pétales tombent', petIsOff: 'Pétales arrêtés', feuBtn: 'Feuilles d’automne', feuOn: 'Faire tomber les feuilles', feuOff: 'Arrêter les feuilles', feuIsOn: 'Les feuilles tombent', feuIsOff: 'Feuilles arrêtées', lanBtn: 'Lanternes du Nouvel An lunaire', lanOn: 'Lâcher les lanternes', lanOff: 'Arrêter les lanternes', lanIsOn: 'Les lanternes s’envolent', lanIsOff: 'Lanternes arrêtées', lune: 'Bon Nouvel An lunaire !' },
    en: { atTitle: 'Search everything', atBtn: 'Search everything', atMore: 'More tools', atMoreG: 'More simulations and games', atMail: 'Prepare my message', atErr: 'Report a mistake', atSee: 'Watch an attack get blocked', atKnow: 'What this site knows about you', atLoad: 'Could not load. Check your connection.', voeux: a => `Happy New Year ${a}!`, feteFin: 'Holidays are over, back to support!', petBtn: 'Spring petals', petOn: 'Let the petals fall', petOff: 'Stop the petals', petIsOn: 'Petals are falling', petIsOff: 'Petals stopped', feuBtn: 'Autumn leaves', feuOn: 'Let the leaves fall', feuOff: 'Stop the leaves', feuIsOn: 'Leaves are falling', feuIsOff: 'Leaves stopped', lanBtn: 'Lunar New Year lanterns', lanOn: 'Release the lanterns', lanOff: 'Stop the lanterns', lanIsOn: 'Lanterns are rising', lanIsOff: 'Lanterns stopped', lune: 'Happy Lunar New Year!' },
    'zh-Hans': { atTitle: '全站搜索', atBtn: '全站搜索', atMore: '更多工具', atMoreG: '更多模拟和游戏', atMail: '准备我的邮件', atErr: '报告错误', atSee: '看攻击如何被拦截', atKnow: '本站知道您什么', atLoad: '无法加载，请检查网络连接。', voeux: a => `${a} 新年快乐！`, feteFin: '节日结束，回到技术支持！', petBtn: '春日花瓣', petOn: '让花瓣飘落', petOff: '停止花瓣', petIsOn: '花瓣正在飘落', petIsOff: '花瓣已停止', feuBtn: '秋叶', feuOn: '让落叶飘下', feuOff: '停止落叶', feuIsOn: '落叶正在飘落', feuIsOff: '落叶已停止', lanBtn: '春节灯笼', lanOn: '放飞灯笼', lanOff: '停止灯笼', lanIsOn: '灯笼正在升起', lanIsOff: '灯笼已停止', lune: '春节快乐，恭喜发财！' },
    'zh-Hant': { atTitle: '全站搜尋', atBtn: '全站搜尋', atMore: '更多工具', atMoreG: '更多模擬和遊戲', atMail: '準備我的郵件', atErr: '回報錯誤', atSee: '看攻擊如何被攔截', atKnow: '本站知道您什麼', atLoad: '無法載入，請檢查網路連線。', voeux: a => `${a} 新年快樂！`, feteFin: '節日結束，回到技術支援！', petBtn: '春日花瓣', petOn: '讓花瓣飄落', petOff: '停止花瓣', petIsOn: '花瓣正在飄落', petIsOff: '花瓣已停止', feuBtn: '秋葉', feuOn: '讓落葉飄下', feuOff: '停止落葉', feuIsOn: '落葉正在飄落', feuIsOff: '落葉已停止', lanBtn: '農曆新年燈籠', lanOn: '放飛燈籠', lanOff: '停止燈籠', lanIsOn: '燈籠正在升起', lanIsOff: '燈籠已停止', lune: '農曆新年快樂，恭喜發財！' },
    yue: { atTitle: '全站搜尋', atBtn: '全站搜尋', atMore: '更多工具', atMoreG: '更多模擬同遊戲', atMail: '準備我嘅電郵', atErr: '回報錯誤', atSee: '睇下攻擊點樣被擋', atKnow: '呢個網站知道你啲咩', atLoad: '載入唔到，請檢查網絡連線。', voeux: a => `${a} 新年快樂！`, feteFin: '節日完咗，返去做支援！', petBtn: '春日花瓣', petOn: '俾花瓣飄落', petOff: '停咗啲花瓣', petIsOn: '花瓣飄緊', petIsOff: '花瓣停咗', feuBtn: '秋葉', feuOn: '俾落葉飄落嚟', feuOff: '停咗啲落葉', feuIsOn: '落葉飄緊', feuIsOff: '落葉停咗', lanBtn: '農曆新年燈籠', lanOn: '放燈籠', lanOff: '停咗啲燈籠', lanIsOn: '燈籠升緊', lanIsOff: '燈籠停咗', lune: '恭喜發財，新年快樂！' },
    ko: { atTitle: '전체 검색', atBtn: '전체 검색', atMore: '도구 더 보기', atMoreG: '시뮬레이션과 게임 더 보기', atMail: '메시지 준비하기', atErr: '오류 신고', atSee: '차단되는 공격 보기', atKnow: '이 사이트가 아는 정보', atLoad: '불러올 수 없습니다. 연결을 확인하세요.', voeux: a => `${a}년 새해 복 많이 받으세요!`, feteFin: '연휴가 끝났습니다. 다시 지원 업무로!', petBtn: '봄 꽃잎', petOn: '꽃잎 날리기', petOff: '꽃잎 멈추기', petIsOn: '꽃잎이 날립니다', petIsOff: '꽃잎을 멈췄습니다', feuBtn: '가을 낙엽', feuOn: '낙엽 날리기', feuOff: '낙엽 멈추기', feuIsOn: '낙엽이 떨어집니다', feuIsOff: '낙엽을 멈췄습니다', lanBtn: '설날 등불', lanOn: '등불 띄우기', lanOff: '등불 멈추기', lanIsOn: '등불이 떠오릅니다', lanIsOff: '등불을 멈췄습니다', lune: '새해 복 많이 받으세요!' }
  };
  for (const k of Object.keys(D)) if (L[k]) Object.assign(L[k], D[k]);
})(window.JG_I18N || {});

/* Nouvel An lunaire (nouvelle lune, heure de Pékin). Tableau vérifié : le calendrier chinois de certains navigateurs se trompe d'un jour en 2027 et 2030.
   Décor de la veille au 7e jour. À prolonger avant 2051. */
window.JG_LUNE = function () {
  const N = { 2027: '02-06', 2028: '01-26', 2029: '02-13', 2030: '02-03', 2031: '01-23', 2032: '02-11', 2033: '01-31', 2034: '02-19', 2035: '02-08', 2036: '01-28', 2037: '02-15', 2038: '02-04', 2039: '01-24', 2040: '02-12', 2041: '02-01', 2042: '01-22', 2043: '02-10', 2044: '01-30', 2045: '02-17', 2046: '02-06', 2047: '01-26', 2048: '02-14', 2049: '02-02', 2050: '01-23' };
  try { const [y, m, d] = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()).split('-').map(Number), n = N[y]; if (!n) return false; const j = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(y, +n.slice(0, 2) - 1, +n.slice(3))) / 864e5); return j >= -1 && j <= 6; } catch (e) { return false; }
};

window.JG_PLUS = function (A) {
  const { $, t, toast, store, reduce, scriptSur } = A, calme = () => reduce || !!A.A11Y.still;
  /* ---------- Chargement à la demande : une seule fois, adresses vérifiées par la règle Trusted Types ---------- */
  const enCours = {};
  const charger = (bouton, nom, cle) => enCours[nom] || (enCours[nom] = new Promise((oui, non) => {
    if (typeof window[nom] === 'function') { oui(window[nom]); return; }
    const s = document.createElement('script'); s.src = scriptSur($(bouton).dataset[cle || 'src']); s.onload = () => oui(window[nom]); s.onerror = () => { delete enCours[nom]; s.remove(); non(new Error(nom)); }; document.head.append(s);
  }));
  /* Lot 118 : preuves des compétences et fiches de dépannage (fiches.js), chargées à l'ouverture de leur fenêtre */
  let fi = null; const lesFiches = () => charger('openTools', 'JG_FICHES', 'fichesSrc').then(F => fi || (fi = F(A)));
  const fiches = (box, quoi) => { box.className = 'fi-box fi-' + quoi; lesFiches().then(f => f[quoi](box)).catch(() => box.remove()); };
  const lienPanne = () => { const m = location.hash.match(/^#panne-([a-z]+)$/); if (!m) return; history.replaceState(null, '', location.pathname + location.search); lesFiches().then(f => f.ouvrir(f.ids.includes(m[1]) ? m[1] : null)).catch(() => $('openTools').click()); };
  setTimeout(lienPanne, 0); addEventListener('hashchange', lienPanne);
  let atelier = null, fetes = null;
  const ctxFetes = { calme, clair: () => A.clair(), occupe: () => ['rec-on', 'playing', 'forum-on'].some(c => document.body.classList.contains(c)), repos: A.repos };
  const lesFetes = () => charger('snowBtn', 'JG_FETES').then(F => fetes || (fetes = F(ctxFetes)));
  /* Lot 106 : nouveautés des fêtes (noel.js), seulement du 1er décembre à la reprise de janvier */
  let fetesNoel = null; const hiverLa = () => A.saison() === 'winter';
  const leNoel = () => charger('snowBtn', 'JG_NOEL', 'noelSrc').then(F => fetesNoel || (fetesNoel = F({ calme: A.decorFige, clair: () => A.clair(), occupe: ctxFetes.occupe, repos: A.repos, libre, paris, store, tone: A.tone, lang: A.lang, forme: A.forme, fermer: A.closePanels, traineau: () => passage() })));
  const noel = layer => { let s = null, arret = false; setTimeout(() => { if (!arret) leNoel().then(f => { if (!arret) s = f.decor(layer); }).catch(() => {}); if (!arret && !A.decorFige()) leTraineau().then(f => { if (!arret) rondes = f.ronde(); }).catch(() => {}); }, 1800); return { stop() { arret = true; if (s) s.stop(); if (rondes) { rondes.stop(); rondes = null; } } }; };
  /* Lot 105 : la neige du bas de page, la pelle et le chasse-neige (hiver.js). Le son est proposé une seule fois par appareil. */
  let sol = null, traineau = null, rondes = null;
  const creeHiver = layer => charger('sound', 'JG_HIVER').then(F => { let dit = !!store.get('jg-son-neige'); return F({ layer, banque: () => Promise.all([charger('sound', 'JG_BRUITS', 'bruitsSrc'), charger('sound', 'JG_VOIX', 'voixSrc')]), audio: geste => { if (geste && !dit && A.muet()) { dit = true; store.set('jg-son-neige', '1'); toast(t('snowSon'), 4000); } return A.son(); } }); }).then(h => { if (!h) return h; const fin = h.stop; h.stop = () => { if (sol === h) sol = null; fin(); }; return h; });
  const hiver = layer => creeHiver(layer).then(h => (sol = h));
  /* Lot 110 : le traîneau du Père Noël (traineau.js), aux mêmes dates que les autres nouveautés des fêtes */
  const leTraineau = () => charger('snowBtn', 'JG_TRAINEAU', 'traineauSrc').then(F => traineau || (traineau = F({ clair: () => A.clair(), libre, son: A.son, lang: A.lang, store, hiver: () => sol, cree: creeHiver, neige: A.neige })));
  const passage = n => leTraineau().then(f => f.passe(n)).catch(() => {});
  function ouvrir(id, cat) {
    A.closeTerm();
    return Promise.all([charger('findBtn', 'JG_ATELIER'), hiverLa() ? leNoel().catch(() => null) : null, lesFiches().catch(() => null)]).then(([F, f]) => { atelier = atelier || F(Object.assign({ calme, fetes: f && f.idees, pannes: () => fi ? fi.liste() : [] }, A)); atelier.open(id, cat); }).catch(e => { toast(t('atLoad'), 4000); if (window.console) console.warn('[jeremy-grosjean.fr] atelier :', e.message); });
  }
  const lier = (id, idee, cat) => { const b = $(id); if (b) b.addEventListener('click', () => ouvrir(idee, cat)); };
  lier('findBtn'); lier('tbMore', null, 'o'); lier('gMore', null, 's'); lier('ctPrep', 'mail'); lier('secSee', 'attaque'); lier('secKnow', 'savoir'); lier('newsErr', 'erreur');
  document.addEventListener('keydown', e => {
    if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || '')) return;
    if (document.querySelector('.panel.open') || document.body.classList.contains('term-open') || document.body.classList.contains('playing')) return;
    e.preventDefault(); ouvrir();
  });

  /* ---------- Le thème s'ouvre en cercle depuis son bouton (navigateurs récents ; sinon changement simple) ---------- */
  function cercle(changer) {
    if (calme() || !document.startViewTransition || document.hidden || ctxFetes.occupe() || document.querySelector('.panel.open')) { changer(); return; }
    const r = $('themeBtn').getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)), H = document.documentElement;
    H.classList.add('theme-cercle');
    const v = document.startViewTransition(changer);
    v.ready.then(() => H.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${R}px at ${x}px ${y}px)`] }, { duration: 520, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
    v.finished.catch(() => {}).then(() => H.classList.remove('theme-cercle'));
  }

  /* ---------- Cadre de l'accueil en relief : suit la souris, ou l'inclinaison si le téléphone la donne déjà ---------- */
  const cadre = $('bootlog'); let ax = 0, ay = 0, prevu = 0;
  const pencher = () => { prevu = 0; if (calme()) { cadre.style.transform = ''; return; } cadre.style.transform = ax || ay ? `perspective(700px) rotateY(${ax.toFixed(2)}deg) rotateX(${ay.toFixed(2)}deg)` : ''; };
  const demander = (a, b) => { ax = a; ay = b; if (!prevu) prevu = requestAnimationFrame(pencher); };
  if (!reduce) {
    addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = cadre.getBoundingClientRect(); if (!r.width) return; const dx = (e.clientX - r.left - r.width / 2) / (r.width / 2 + 160), dy = (e.clientY - r.top - r.height / 2) / (r.height / 2 + 140); demander(Math.abs(dx) < 1 && Math.abs(dy) < 1 ? dx * 9 : 0, Math.abs(dx) < 1 && Math.abs(dy) < 1 ? -dy * 9 : 0); }, { passive: true });
    document.documentElement.addEventListener('mouseleave', () => demander(0, 0));
    addEventListener('deviceorientation', e => { if (e.gamma == null || e.beta == null) return; const g = Math.max(-1, Math.min(1, e.gamma / 45)), b = Math.max(-1, Math.min(1, (e.beta - 45) / 45)); if (Math.abs(g * 7 - ax) + Math.abs(-b * 5 - ay) > .4) demander(g * 7, -b * 5); }, { passive: true });
  }

  /* ---------- Les lettres du nom s'écartent au passage du doigt ou de la souris, puis reviennent ---------- */
  const nom = $('nameFx'), plein = nom.textContent; let L = null, retour = 0;
  function decouper() {
    if (L || nom.children.length || nom.textContent !== plein) return !!L; /* pas pendant l'animation de décodage */
    const n = nom.firstChild, g = document.createRange(), X = [...plein].map((c, i) => { g.setStart(n, i); g.setEnd(n, i + 1); return g.getBoundingClientRect().left; });
    nom.parentNode.classList.add('ouvert'); nom.textContent = ''; L = [...plein].map(c => { const e = document.createElement('span'); e.className = 'nom-l'; e.textContent = c; nom.append(e); return e; });
    /* le découpage enlève le crénage : chaque lettre est recalée à sa place exacte */
    L.forEach((e, i) => { const d = X[i] - e.getBoundingClientRect().left; if (Math.abs(d) > .05) e.style.marginLeft = d + 'px'; });
    L.forEach(e => { const q = e.getBoundingClientRect(); e._x = q.left + q.width / 2 + scrollX; e._y = q.top + q.height / 2 + scrollY; }); return true;
  }
  const fermer = () => { if (L && nom.contains(L[0])) nom.textContent = plein; L = null; nom.parentNode.classList.remove('ouvert'); };
  const recoller = () => { if (!L) return; const l = L; l.forEach(e => { e.style.transform = ''; }); clearTimeout(retour); retour = setTimeout(() => { if (L === l) { fermer(); } }, 600); };
  function ecarter(e) {
    if (calme()) return; const r = nom.getBoundingClientRect(), R = Math.max(74, r.height * 1.7), x = e.clientX, y = e.clientY;
    if (x < r.left - R * .8 || x > r.right + R * .8 || y < r.top - R * .4 || y > r.bottom + R * .4 || !libre()) { recoller(); return; }
    if (L && !nom.contains(L[0])) fermer(); if (!decouper()) return; clearTimeout(retour);
    for (const l of L) { const dx = l._x - scrollX - x, dy = l._y - scrollY - y, d = Math.hypot(dx, dy) || 1, q = Math.max(0, 1 - d / R); l.style.transform = q ? `translate(${(dx / d * q * R * .19).toFixed(1)}px,${(dy / d * q * R * .2).toFixed(1)}px) rotate(${(dx / R * q * 26).toFixed(1)}deg)` : ''; }
    if (e.pointerType !== 'mouse') retour = setTimeout(recoller, 900);
  }
  addEventListener('pointermove', ecarter, { passive: true }); addEventListener('pointerdown', ecarter, { passive: true });
  document.documentElement.addEventListener('mouseleave', recoller); addEventListener('resize', () => { fermer(); });

  /* ---------- Moments de l'année, à l'heure de Paris ---------- */
  const paris = () => { const p = {}; new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(x => { p[x.type] = +x.value; }); return p; };
  const reprise = a => { const j = new Date(Date.UTC(a, 0, 1)).getUTCDay(); return 1 + ((8 - j) % 7 || 7); };
  const libre = () => !document.querySelector('.panel.open') && !document.body.classList.contains('term-open') && !ctxFetes.occupe() && !document.hidden;
  const fete = a => { toast(t('voeux')(a), 6000); lesFetes().then(f => f.confettis()).catch(() => {}); leNoel().then(f => f.etincelles()).catch(() => {}); };
  const ranger = () => lesFetes().then(f => f.rangement(() => toast(t('feteFin'), 4000))).catch(() => {});
  function moments() {
    const p = paris();
    if (p.month === 12 && p.day === 31) { const s = 86400 - (p.hour * 3600 + p.minute * 60 + p.second); if (s < 86400) setTimeout(() => { if (libre()) { store.set('jg-voeux', String(p.year + 1)); fete(p.year + 1); } }, s * 1000 + 200); return; }
    if (window.JG_LUNE() && store.get('jg-lune') !== String(p.year)) { if (libre()) { store.set('jg-lune', String(p.year)); toast(t('lune'), 6000); } return; }
    if (p.month !== 1) return; const fin = reprise(p.year);
    if (p.day < fin && store.get('jg-voeux') !== String(p.year)) { if (!libre()) return; store.set('jg-voeux', String(p.year)); if (p.day === 1) fete(p.year); else toast(t('voeux')(p.year), 5000); }
    else if (p.day >= fin && p.day < fin + 7 && store.get('jg-range') !== String(p.year) && libre()) { store.set('jg-range', String(p.year)); if (A.decor()) ranger(); }
  }
  setTimeout(() => { try { moments(); } catch (e) {} }, 3200);
  /* Aperçus : /#voeux, /#rangement, /#petales, /#automne et /#lanternes montrent l'effet, à n'importe quelle date ; /#traineau fait passer le Père Noël (/#traineau-13 : le passage n° 13) */
  const apercu = () => { const h = location.hash, tr = h.match(/^#traineau(?:-(\d+))?$/); if (tr) { history.replaceState(null, '', location.pathname + location.search); passage(tr[1]); return; } if (!['#voeux', '#rangement', '#petales', '#automne', '#lanternes', '#chercher', '#sapin', '#cheminee', '#bouchon', '#artifice', '#etincelles'].includes(h)) return; history.replaceState(null, '', location.pathname + location.search);
    if (h === '#voeux') { const p = paris(); fete(p.month > 6 ? p.year + 1 : p.year); } else if (h === '#rangement') ranger(); else if (h === '#chercher') ouvrir(); else if (['#sapin', '#cheminee', '#bouchon', '#artifice', '#etincelles'].includes(h)) leNoel().then(f => { const n = { '#cheminee': 'alerte' }[h] || h.slice(1); if (n !== 'artifice') f[n](); else for (let i = 0; i < 6; i++) setTimeout(() => f.artifice(innerWidth * (.15 + Math.random() * .7), innerHeight * (.12 + Math.random() * .4)), i * 550); }).catch(() => {}); else { if (h === '#lanternes') toast(t('lune'), 6000); lesFetes().then(f => { const s = f[{ '#petales': 'petales', '#automne': 'feuilles', '#lanternes': 'lanternes' }[h]](); setTimeout(() => s.stop(), 20000); }).catch(() => {}); } };
  setTimeout(apercu, 900); addEventListener('hashchange', apercu);
  return { cercle, ouvrir, fiches, decor: (nomF, hote) => { let s = null, arret = false; lesFetes().then(f => { if (!arret) s = f[nomF](hote); }).catch(() => {}); return { stop() { arret = true; if (s) s.stop(); }, needAsk: () => false }; }, hiver, noel, langue: () => { if (atelier) atelier.langue(); } };
};
