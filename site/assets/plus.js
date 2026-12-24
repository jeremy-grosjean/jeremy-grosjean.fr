/* jeremy-grosjean.fr — Lot 102 : recherche sur tout le site et atelier (chargés à la demande), thème qui s'ouvre en cercle,
   cadre en relief, moments de l'année. Textes dans les 6 langues ; la logique est appelée par app.js. */
'use strict';
(L => {
  const D = {
    fr: { atTitle: 'Tout chercher', atBtn: 'Tout chercher', atMore: 'Plus d’outils', atMoreG: 'Plus de simulations et de jeux', atMail: 'Préparer mon message', atErr: 'Signaler une erreur', atSee: 'Voir une attaque bloquée', atKnow: 'Ce que ce site sait de vous', atLoad: 'Chargement impossible. Vérifiez la connexion.', voeux: a => `Bonne année ${a} !`, feteFin: 'Fêtes terminées, retour au support !', petBtn: 'Pétales de printemps', petOn: 'Faire tomber les pétales', petOff: 'Arrêter les pétales', petIsOn: 'Les pétales tombent', petIsOff: 'Pétales arrêtés' },
    en: { atTitle: 'Search everything', atBtn: 'Search everything', atMore: 'More tools', atMoreG: 'More simulations and games', atMail: 'Prepare my message', atErr: 'Report a mistake', atSee: 'Watch an attack get blocked', atKnow: 'What this site knows about you', atLoad: 'Could not load. Check your connection.', voeux: a => `Happy New Year ${a}!`, feteFin: 'Holidays are over, back to support!', petBtn: 'Spring petals', petOn: 'Let the petals fall', petOff: 'Stop the petals', petIsOn: 'Petals are falling', petIsOff: 'Petals stopped' },
    'zh-Hans': { atTitle: '全站搜索', atBtn: '全站搜索', atMore: '更多工具', atMoreG: '更多模拟和游戏', atMail: '准备我的邮件', atErr: '报告错误', atSee: '看攻击如何被拦截', atKnow: '本站知道您什么', atLoad: '无法加载，请检查网络连接。', voeux: a => `${a} 新年快乐！`, feteFin: '节日结束，回到技术支持！', petBtn: '春日花瓣', petOn: '让花瓣飘落', petOff: '停止花瓣', petIsOn: '花瓣正在飘落', petIsOff: '花瓣已停止' },
    'zh-Hant': { atTitle: '全站搜尋', atBtn: '全站搜尋', atMore: '更多工具', atMoreG: '更多模擬和遊戲', atMail: '準備我的郵件', atErr: '回報錯誤', atSee: '看攻擊如何被攔截', atKnow: '本站知道您什麼', atLoad: '無法載入，請檢查網路連線。', voeux: a => `${a} 新年快樂！`, feteFin: '節日結束，回到技術支援！', petBtn: '春日花瓣', petOn: '讓花瓣飄落', petOff: '停止花瓣', petIsOn: '花瓣正在飄落', petIsOff: '花瓣已停止' },
    yue: { atTitle: '全站搜尋', atBtn: '全站搜尋', atMore: '更多工具', atMoreG: '更多模擬同遊戲', atMail: '準備我嘅電郵', atErr: '回報錯誤', atSee: '睇下攻擊點樣被擋', atKnow: '呢個網站知道你啲咩', atLoad: '載入唔到，請檢查網絡連線。', voeux: a => `${a} 新年快樂！`, feteFin: '節日完咗，返去做支援！', petBtn: '春日花瓣', petOn: '俾花瓣飄落', petOff: '停咗啲花瓣', petIsOn: '花瓣飄緊', petIsOff: '花瓣停咗' },
    ko: { atTitle: '전체 검색', atBtn: '전체 검색', atMore: '도구 더 보기', atMoreG: '시뮬레이션과 게임 더 보기', atMail: '메시지 준비하기', atErr: '오류 신고', atSee: '차단되는 공격 보기', atKnow: '이 사이트가 아는 정보', atLoad: '불러올 수 없습니다. 연결을 확인하세요.', voeux: a => `${a}년 새해 복 많이 받으세요!`, feteFin: '연휴가 끝났습니다. 다시 지원 업무로!', petBtn: '봄 꽃잎', petOn: '꽃잎 날리기', petOff: '꽃잎 멈추기', petIsOn: '꽃잎이 날립니다', petIsOff: '꽃잎을 멈췄습니다' }
  };
  for (const k of Object.keys(D)) if (L[k]) Object.assign(L[k], D[k]);
})(window.JG_I18N || {});

window.JG_PLUS = function (A) {
  const { $, t, toast, store, reduce, scriptSur } = A, calme = () => reduce || !!A.A11Y.still;
  /* ---------- Chargement à la demande : une seule fois, adresses vérifiées par la règle Trusted Types ---------- */
  const enCours = {};
  const charger = (bouton, nom) => enCours[nom] || (enCours[nom] = new Promise((oui, non) => {
    if (typeof window[nom] === 'function') { oui(window[nom]); return; }
    const s = document.createElement('script'); s.src = scriptSur($(bouton).dataset.src); s.onload = () => oui(window[nom]); s.onerror = () => { delete enCours[nom]; s.remove(); non(new Error(nom)); }; document.head.append(s);
  }));
  let atelier = null, fetes = null;
  const ctxFetes = { calme, clair: () => A.clair(), occupe: () => ['rec-on', 'playing', 'forum-on'].some(c => document.body.classList.contains(c)) };
  const lesFetes = () => charger('snowBtn', 'JG_FETES').then(F => fetes || (fetes = F(ctxFetes)));
  function ouvrir(id, cat) {
    A.closeTerm();
    return charger('findBtn', 'JG_ATELIER').then(F => { atelier = atelier || F(Object.assign({ calme }, A)); atelier.open(id, cat); }).catch(e => { toast(t('atLoad'), 4000); if (window.console) console.warn('[jeremy-grosjean.fr] atelier :', e.message); });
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

  /* ---------- Moments de l'année, à l'heure de Paris ---------- */
  const paris = () => { const p = {}; new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(x => { p[x.type] = +x.value; }); return p; };
  const reprise = a => { const j = new Date(Date.UTC(a, 0, 1)).getUTCDay(); return 1 + ((8 - j) % 7 || 7); };
  const libre = () => !document.querySelector('.panel.open') && !document.body.classList.contains('term-open') && !ctxFetes.occupe() && !document.hidden;
  const fete = a => { toast(t('voeux')(a), 6000); lesFetes().then(f => f.confettis()).catch(() => {}); };
  const ranger = () => lesFetes().then(f => f.rangement(() => toast(t('feteFin'), 4000))).catch(() => {});
  function moments() {
    const p = paris();
    if (p.month === 12 && p.day === 31) { const s = 86400 - (p.hour * 3600 + p.minute * 60 + p.second); if (s < 86400) setTimeout(() => { if (libre()) { store.set('jg-voeux', String(p.year + 1)); fete(p.year + 1); } }, s * 1000 + 200); return; }
    if (p.month !== 1) return; const fin = reprise(p.year);
    if (p.day < fin && store.get('jg-voeux') !== String(p.year)) { if (!libre()) return; store.set('jg-voeux', String(p.year)); if (p.day === 1) fete(p.year); else toast(t('voeux')(p.year), 5000); }
    else if (p.day >= fin && p.day < fin + 7 && store.get('jg-range') !== String(p.year) && libre()) { store.set('jg-range', String(p.year)); if (A.decor()) ranger(); }
  }
  setTimeout(() => { try { moments(); } catch (e) {} }, 3200);
  /* Aperçus : /#voeux, /#rangement et /#petales montrent l'effet, à n'importe quelle date */
  const apercu = () => { const h = location.hash; if (!['#voeux', '#rangement', '#petales', '#chercher'].includes(h)) return; history.replaceState(null, '', location.pathname + location.search);
    if (h === '#voeux') { const p = paris(); fete(p.month > 6 ? p.year + 1 : p.year); } else if (h === '#rangement') ranger(); else if (h === '#chercher') ouvrir(); else lesFetes().then(f => { const s = f.petales(); setTimeout(() => s.stop(), 20000); }).catch(() => {}); };
  setTimeout(apercu, 900); addEventListener('hashchange', apercu);
  return { cercle, ouvrir, petales: hote => { let s = null, arret = false; lesFetes().then(f => { if (!arret) s = f.petales(hote); }).catch(() => {}); return { stop() { arret = true; if (s) s.stop(); }, needAsk: () => false }; }, langue: () => { if (atelier) atelier.langue(); } };
};
