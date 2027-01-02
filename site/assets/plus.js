/* jeremy-grosjean.fr — Lot 102 : recherche sur tout le site et atelier (chargés à la demande), thème qui s'ouvre en cercle,
   cadre en relief, moments de l'année. Textes dans les 6 langues ; la logique est appelée par app.js. */
'use strict';
(L => {
  const D = {
    fr: { atChamp: 'Un problème ? Écrivez-le ici', playShort: 'Jouer', copieOk: 'Copié', tbBase: '🧰 200 pannes : trouver la bonne', atTitle: 'Tout chercher', atBtn: 'Tout chercher', atMore: 'Plus d’outils', atMoreG: 'Plus de simulations et de jeux', atMail: 'Préparer mon message', atErr: 'Signaler une erreur', atSee: 'Voir une attaque bloquée', atKnow: 'Ce que ce site sait de vous', atLoad: 'Chargement impossible. Vérifiez la connexion.', voeux: a => `Bonne année ${a} !`, feteFin: 'Fêtes terminées, retour au support !', petBtn: 'Pétales de printemps', petOn: 'Faire tomber les pétales', petOff: 'Arrêter les pétales', petIsOn: 'Les pétales tombent', petIsOff: 'Pétales arrêtés', feuBtn: 'Feuilles d’automne', feuOn: 'Faire tomber les feuilles', feuOff: 'Arrêter les feuilles', feuIsOn: 'Les feuilles tombent', feuIsOff: 'Feuilles arrêtées', lanBtn: 'Lanternes du Nouvel An lunaire', lanOn: 'Lâcher les lanternes', lanOff: 'Arrêter les lanternes', lanIsOn: 'Les lanternes s’envolent', lanIsOff: 'Lanternes arrêtées', noelCmd: 'un sapin, tout de suite', bonCmd: 'le bonhomme qui déneige vient jouer (bonhomme12 : son tour n° 12)', decBtn: 'Décor du jour', decOn: 'Afficher le décor du jour', decOff: 'Retirer le décor du jour', decIsOn: 'Décor du jour affiché', decIsOff: 'Décor du jour retiré', lune: 'Bon Nouvel An lunaire !' },
    en: { atChamp: 'A problem? Type it here', playShort: 'Play', copieOk: 'Copied', tbBase: '🧰 200 common problems (in French)', atTitle: 'Search everything', atBtn: 'Search everything', atMore: 'More tools', atMoreG: 'More simulations and games', atMail: 'Prepare my message', atErr: 'Report a mistake', atSee: 'Watch an attack get blocked', atKnow: 'What this site knows about you', atLoad: 'Could not load. Check your connection.', voeux: a => `Happy New Year ${a}!`, feteFin: 'Holidays are over, back to support!', petBtn: 'Spring petals', petOn: 'Let the petals fall', petOff: 'Stop the petals', petIsOn: 'Petals are falling', petIsOff: 'Petals stopped', feuBtn: 'Autumn leaves', feuOn: 'Let the leaves fall', feuOff: 'Stop the leaves', feuIsOn: 'Leaves are falling', feuIsOff: 'Leaves stopped', lanBtn: 'Lunar New Year lanterns', lanOn: 'Release the lanterns', lanOff: 'Stop the lanterns', lanIsOn: 'Lanterns are rising', lanIsOff: 'Lanterns stopped', noelCmd: 'a tree, right now', bonCmd: 'the snow shoveller comes to play (bonhomme12: trick no. 12)', decBtn: 'Today’s decoration', decOn: 'Show today’s decoration', decOff: 'Remove today’s decoration', decIsOn: 'Decoration shown', decIsOff: 'Decoration removed', lune: 'Happy Lunar New Year!' },
    'zh-Hans': { atChamp: '有问题？写在这里', playShort: '玩游戏', copieOk: '已复制', tbBase: '🧰 200 个常见故障（法语）', atTitle: '全站搜索', atBtn: '全站搜索', atMore: '更多工具', atMoreG: '更多模拟和游戏', atMail: '准备我的邮件', atErr: '报告错误', atSee: '看攻击如何被拦截', atKnow: '本站知道您什么', atLoad: '无法加载，请检查网络连接。', voeux: a => `${a} 新年快乐！`, feteFin: '节日结束，回到技术支持！', petBtn: '春日花瓣', petOn: '让花瓣飘落', petOff: '停止花瓣', petIsOn: '花瓣正在飘落', petIsOff: '花瓣已停止', feuBtn: '秋叶', feuOn: '让落叶飘下', feuOff: '停止落叶', feuIsOn: '落叶正在飘落', feuIsOff: '落叶已停止', lanBtn: '春节灯笼', lanOn: '放飞灯笼', lanOff: '停止灯笼', lanIsOn: '灯笼正在升起', lanIsOff: '灯笼已停止', noelCmd: '马上来一棵圣诞树', bonCmd: '铲雪小人来玩（bonhomme12：第 12 个节目）', decBtn: '今日装饰', decOn: '显示今日装饰', decOff: '移除今日装饰', decIsOn: '今日装饰已显示', decIsOff: '今日装饰已移除', lune: '春节快乐，恭喜发财！' },
    'zh-Hant': { atChamp: '有問題？寫在這裡', playShort: '玩遊戲', copieOk: '已複製', tbBase: '🧰 200 個常見故障（法文）', atTitle: '全站搜尋', atBtn: '全站搜尋', atMore: '更多工具', atMoreG: '更多模擬和遊戲', atMail: '準備我的郵件', atErr: '回報錯誤', atSee: '看攻擊如何被攔截', atKnow: '本站知道您什麼', atLoad: '無法載入，請檢查網路連線。', voeux: a => `${a} 新年快樂！`, feteFin: '節日結束，回到技術支援！', petBtn: '春日花瓣', petOn: '讓花瓣飄落', petOff: '停止花瓣', petIsOn: '花瓣正在飄落', petIsOff: '花瓣已停止', feuBtn: '秋葉', feuOn: '讓落葉飄下', feuOff: '停止落葉', feuIsOn: '落葉正在飄落', feuIsOff: '落葉已停止', lanBtn: '農曆新年燈籠', lanOn: '放飛燈籠', lanOff: '停止燈籠', lanIsOn: '燈籠正在升起', lanIsOff: '燈籠已停止', noelCmd: '馬上來一棵聖誕樹', bonCmd: '鏟雪小人來玩（bonhomme12：第 12 個節目）', decBtn: '今日裝飾', decOn: '顯示今日裝飾', decOff: '移除今日裝飾', decIsOn: '今日裝飾已顯示', decIsOff: '今日裝飾已移除', lune: '農曆新年快樂，恭喜發財！' },
    yue: { atChamp: '有問題？喺度打低', playShort: '玩遊戲', copieOk: '複製咗', tbBase: '🧰 200 個常見問題（法文）', atTitle: '全站搜尋', atBtn: '全站搜尋', atMore: '更多工具', atMoreG: '更多模擬同遊戲', atMail: '準備我嘅電郵', atErr: '回報錯誤', atSee: '睇下攻擊點樣被擋', atKnow: '呢個網站知道你啲咩', atLoad: '載入唔到，請檢查網絡連線。', voeux: a => `${a} 新年快樂！`, feteFin: '節日完咗，返去做支援！', petBtn: '春日花瓣', petOn: '俾花瓣飄落', petOff: '停咗啲花瓣', petIsOn: '花瓣飄緊', petIsOff: '花瓣停咗', feuBtn: '秋葉', feuOn: '俾落葉飄落嚟', feuOff: '停咗啲落葉', feuIsOn: '落葉飄緊', feuIsOff: '落葉停咗', lanBtn: '農曆新年燈籠', lanOn: '放燈籠', lanOff: '停咗啲燈籠', lanIsOn: '燈籠升緊', lanIsOff: '燈籠停咗', noelCmd: '即刻嚟棵聖誕樹', bonCmd: '鏟雪公仔嚟玩（bonhomme12：第 12 個節目）', decBtn: '今日裝飾', decOn: '顯示今日裝飾', decOff: '收起今日裝飾', decIsOn: '今日裝飾出咗嚟', decIsOff: '今日裝飾收起咗', lune: '恭喜發財，新年快樂！' },
    ko: { atChamp: '문제가 있나요? 여기에 적어 주세요', playShort: '게임', copieOk: '복사했습니다', tbBase: '🧰 자주 생기는 문제 200가지 (프랑스어)', atTitle: '전체 검색', atBtn: '전체 검색', atMore: '도구 더 보기', atMoreG: '시뮬레이션과 게임 더 보기', atMail: '메시지 준비하기', atErr: '오류 신고', atSee: '차단되는 공격 보기', atKnow: '이 사이트가 아는 정보', atLoad: '불러올 수 없습니다. 연결을 확인하세요.', voeux: a => `${a}년 새해 복 많이 받으세요!`, feteFin: '연휴가 끝났습니다. 다시 지원 업무로!', petBtn: '봄 꽃잎', petOn: '꽃잎 날리기', petOff: '꽃잎 멈추기', petIsOn: '꽃잎이 날립니다', petIsOff: '꽃잎을 멈췄습니다', feuBtn: '가을 낙엽', feuOn: '낙엽 날리기', feuOff: '낙엽 멈추기', feuIsOn: '낙엽이 떨어집니다', feuIsOff: '낙엽을 멈췄습니다', lanBtn: '설날 등불', lanOn: '등불 띄우기', lanOff: '등불 멈추기', lanIsOn: '등불이 떠오릅니다', lanIsOff: '등불을 멈췄습니다', noelCmd: '지금 바로 트리 한 그루', bonCmd: '눈 치우는 아저씨 부르기 (bonhomme12: 12번 묘기)', decBtn: '오늘의 장식', decOn: '오늘의 장식 보기', decOff: '오늘의 장식 끄기', decIsOn: '장식을 켰습니다', decIsOff: '장식을 껐습니다', lune: '새해 복 많이 받으세요!' }
  };
  for (const k of Object.keys(D)) if (L[k]) Object.assign(L[k], D[k]);
})(window.JG_I18N || {});

/* Le calendrier du site, à l'heure de Paris : decor(clair) donne le décor du jour (celui que coupe le bouton du haut), moments() les scènes
   et les surprises du jour, la plus rare d'abord. Les dates qui bougent sont calculées chaque année ; les deux fêtes lunaires viennent de
   tableaux vérifiés (le calendrier chinois de certains navigateurs se trompe d'un jour en 2027 et 2030) : à prolonger avant 2051. */
window.JG_CAL = (() => {
  const NOUVEL_AN = { 2027: 206, 2028: 126, 2029: 213, 2030: 203, 2031: 123, 2032: 211, 2033: 131, 2034: 219, 2035: 208, 2036: 128, 2037: 215, 2038: 204, 2039: 124, 2040: 212, 2041: 201, 2042: 122, 2043: 210, 2044: 130, 2045: 217, 2046: 206, 2047: 126, 2048: 214, 2049: 202, 2050: 123 };
  const MI_AUTOMNE = { 2027: 915, 2028: 1003, 2029: 922, 2030: 912, 2031: 1001, 2032: 919, 2033: 908, 2034: 927, 2035: 916, 2036: 1004, 2037: 924, 2038: 913, 2039: 1002, 2040: 920, 2041: 910, 2042: 928, 2043: 917, 2044: 1005, 2045: 925, 2046: 915, 2047: 1004, 2048: 922, 2049: 911, 2050: 930 };
  const paris = () => { const p = {}; new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(x => { p[x.type] = +x.value; }); return p; };
  /* un jour = son numéro depuis 1970 ; sem : 0 pour dimanche */
  const jour = (a, m, d) => Date.UTC(a, m - 1, d) / 864e5, sem = n => (n + 4) % 7, md = x => [x / 100 | 0, x % 100];
  const enieme = (a, m, s, k) => { const n = jour(a, m, 1); return n + (s - sem(n) + 7) % 7 + (k - 1) * 7; }, dernier = (a, m, s) => { const n = jour(a, m + 1, 1) - 1; return n - (sem(n) - s + 7) % 7; };
  const paques = y => { const a = y % 19, b = y / 100 | 0, c = y % 100, h = (19 * a + b - (b >> 2) - ((b - ((b + 8) / 25 | 0) + 1) / 3 | 0) + 15) % 30, l = (32 + 2 * (b % 4) + 2 * (c >> 2) - h - c % 4) % 7, q = h + l - 7 * ((a + 11 * h + 22 * l) / 451 | 0) + 114; return jour(y, q / 31 | 0, q % 31 + 1); };
  const reprise = a => 1 + ((8 - sem(jour(a, 1, 1))) % 7 || 7); /* retour des vacances de Noël : le premier lundi après le 1er janvier */
  /* Nouvel An lunaire : de la veille (-1) au 7e jour (6), sinon null */
  const lune = () => { try { const p = paris(), t = NOUVEL_AN[p.year]; if (!t) return null; const j = jour(p.year, p.month, p.day) - jour(p.year, ...md(t)); return j >= -1 && j <= 6 ? j : null; } catch (e) { return null; } };
  function decor(clair) {
    let p; try { p = paris(); } catch (e) { return null; } const x = p.month * 100 + p.day, l = lune();
    if (x >= 1015 && x <= 1102) return 'halloween';
    if (MI_AUTOMNE[p.year] === x) return 'lune';
    if (x >= 1001 && x <= 1130) return 'autumn';
    if (x >= 1201 || (p.month === 1 && p.day < reprise(p.year))) return 'winter';
    if (l !== null && (x !== 214 || !l)) return 'lunar'; /* le 14 février reste à la Saint-Valentin */
    if (x >= 207 && x <= 214) return 'valentine';
    if (x >= 320 && x <= 415) return 'spring';
    if (x === 501) return 'muguet';
    if (x === 714) return 'juillet';
    if (!clair && x >= 811 && x <= 813) return 'perseides';
    return !clair && x >= 621 && x <= 831 && (p.hour >= 21 || p.hour < 5) ? 'ete' : null;
  }
  function moments() {
    let p; try { p = paris(); } catch (e) { return []; } const a = p.year, x = p.month * 100 + p.day, n = jour(a, p.month, p.day), P = paques(a), L = [], si = (c, id) => { if (c) L.push(id); };
    si(x === 106, 'galette'); si(x === 128, 'zero'); si(x === 202, 'crepe'); si(n === P - 47, 'masque'); si(lune() !== null, 'enveloppes'); si(n === enieme(a, 3, 6, 3), 'menage');
    si([3, 10].some(m => { const d = dernier(a, m, 0); return n === d || n === d - 1; }), 'heure'); si(x === 331, 'copies'); si(x === 401, 'envers'); si(Math.abs(n - P) < 2, 'oeufs'); si(n === enieme(a, 5, 4, 1), 'coffre');
    si(a === 2027 && x === 802, 'eclipse'); si(x === 926, 'bonjour'); si(x === 1028, 'gateau'); si(x >= 1024 && x <= 1031, 'torche'); si(n === enieme(a, 11, 4, 4) + 1, 'promo'); si(p.month === 10, 'reflexe'); si(x >= 1227 || x <= 103, 'compteur');
    return L;
  }
  return { paris, jour, paques, reprise, lune, decor, moments };
})();

window.JG_PLUS = function (A) {
  const { $, t, toast, store, reduce, scriptSur } = A, calme = () => reduce || !!A.A11Y.still;
  /* ---------- Petit constructeur commun à l'atelier et aux moments de l'année : un texte balisé -> des éléments, avec une liste blanche de balises et d'attributs ---------- */
  const SVG = new Set(['svg', 'path', 'rect', 'circle', 'ellipse', 'g', 'defs', 'clipPath']), OKB = new Set(['b', 'i', 'p', 'div', 'span', 'br', 'code', 'h3', 's', 'small', 'ol', 'li', 'label', 'input', 'select', 'option', 'textarea', 'button', ...SVG]);
  const OKA = /^(class|id|for|type|value|min|max|step|placeholder|autocomplete|autocapitalize|spellcheck|maxlength|inputmode|accept|aria-[a-z]+|role|width|height|viewBox|d|x|y|rx|ry|r|cx|cy|fill|stroke|stroke-width|stroke-linecap|stroke-linejoin|transform|clip-path|lang)$/;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const brut = s => s.replace(/&(amp|lt|gt|quot|#39);/g, (m, c) => ({ amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" }[c]));
  /* Typographie : ni signe double, ni unité, ni guillemet fermant seuls en début de ligne */
  const insec = x => x.replace(/ (?=[:;?!»%€])/g, '\u00a0').replace(/« /g, '«\u00a0').replace(/(\d) (?=(?:h|min|s|[GMTK]o|cm|m|km|W|GHz)(?![\wà-ÿ]))/g, '$1\u00a0');
  function balise(e, s) {
    const pile = [e]; let i = 0, m; const re = /<(\/?)([a-zA-Z0-9]+)((?:\s+[a-zA-Z-]+(?:="[^"]*")?)*)\s*(\/?)>/g; s = String(s);
    const txt = x => { if (!x) return; const p = pile[pile.length - 1]; p.append(p.nodeName === 'CODE' ? brut(x) : insec(brut(x))); };
    while ((m = re.exec(s))) {
      txt(s.slice(i, m.index)); i = re.lastIndex; const [, fin, b, at, seul] = m; if (!OKB.has(b)) continue;
      if (fin) { if (pile.length > 1) pile.pop(); continue; }
      const n = SVG.has(b) ? document.createElementNS('http://www.w3.org/2000/svg', b) : document.createElement(b); if (b === 'button') n.type = 'button';
      for (const [, k, v] of at.matchAll(/([a-zA-Z-]+)(?:="([^"]*)")?/g)) { if (k === 'style') n.style.cssText = v; else if (OKA.test(k)) n.setAttribute(k, brut(v || '')); }
      pile[pile.length - 1].append(n); if (!seul && !['br', 'input'].includes(b)) pile.push(n);
    }
    txt(s.slice(i)); return e;
  }
  const mk = (b, c, x) => { const e = document.createElement(b); if (c) e.className = c; if (x != null) e.textContent = b === 'code' ? x : insec(String(x)); if (b === 'button') e.type = 'button'; return e; };
  /* ================= Journal « Quoi de neuf » : généré depuis les commits au moment de la mise en ligne ================= */
  const neuf = () => {
    const lang = A.lang(), ul = $('newsList'), N = Array.isArray(window.JG_NEWS) ? window.JG_NEWS : [], tags = t('newsTags');
    ul.textContent = '';
    if (!N.length) { const li = document.createElement('li'); li.textContent = t('newsEmpty'); ul.append(li); }
    let f; try { f = new Intl.DateTimeFormat(A.regionLocale(lang), { day: '2-digit', month: '2-digit', timeZone: 'UTC' }); } catch (e) { f = null; }
    let avant = '';
    for (const n of N) {
      const li = document.createElement('li'), d = document.createElement('time'), k = document.createElement('span'), x = document.createElement('span');
      d.dateTime = n.d; d.textContent = f ? f.format(new Date(n.d + 'T12:00:00Z')) : n.d;
      k.className = 'news-tag ' + (tags[n.k] ? n.k : 'misc'); k.textContent = tags[n.k] || tags.misc;
      /* la nouveauté s'ouvre d'un toucher, quand elle a une adresse dans le site */
      if (/^(outil-[a-z0-9-]+|base)$/.test(n.o || '')) { const a = document.createElement('a'); a.href = '#' + n.o; a.textContent = String(n.t).replace(/'/g, '’'); x.append(a); } else x.textContent = String(n.t).replace(/'/g, '’');
      if (lang !== 'fr') { x.lang = 'fr'; const f2 = document.createElement('abbr'); f2.className = 'news-fr'; f2.textContent = 'FR'; f2.title = t('newsFrL') || ''; f2.lang = document.documentElement.lang; x.prepend(f2, ' '); }
      /* plusieurs nouveautés du même jour : la date et l’étiquette une seule fois */
      if (avant === n.d + k.className) { li.className = 'suite'; li.append(x); } else li.append(d, k, x);
      avant = n.d + k.className;
      ul.append(li);
    }
    A.closeTerm(); A.openPanel('newsPanel', 'newsClose');
  };
  $('newsBtn').addEventListener('click', neuf);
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
  /* Lot 127 : la base de 200 pannes (base.js), téléchargée à sa première ouverture ; adresses directes /#base et /#base-ecran-noir */
  let base = null; const laBase = () => charger('findBtn', 'JG_BASE', 'baseSrc').then(F => base || (base = F()));
  const ouvreBase = id => laBase().then(b => { b.ouvre(id); return ouvrir('base'); }).catch(() => toast(t('atLoad'), 4000));
  const lienBase = () => { const m = location.hash.match(/^#base(?:-([a-z0-9-]+))?$/); if (!m) return; history.replaceState(null, '', location.pathname + location.search); A.closePanels(); setTimeout(ouvreBase, 60, m[1]); };
  /* toute la trousse a son adresse : /#outil-d-perdu, /#outil-arnaque… */
  const lienOutil = () => { const m = location.hash.match(/^#outil-([a-z0-9-]+)$/); if (!m) return; history.replaceState(null, '', location.pathname + location.search); A.closePanels(); setTimeout(id => ouvrir(id), 60, m[1]); };
  setTimeout(() => { lienBase(); lienOutil(); }, 0); addEventListener('hashchange', () => { lienBase(); lienOutil(); });
  let atelier = null, fetes = null, momentsJ = null;
  const ctxFetes = { calme, fige: A.decorFige, clair: () => A.clair(), occupe: () => ['rec-on', 'playing', 'forum-on'].some(c => document.body.classList.contains(c)), repos: A.repos, tone: A.tone, toast, forme: A.forme, lang: A.lang, paris: window.JG_CAL.paris, libre: () => libre() };
  const lesFetes = () => charger('snowBtn', 'JG_FETES').then(F => fetes || (fetes = F(ctxFetes))), confettis = () => lesFetes().then(f => f.confettis()).catch(() => {});
  /* Lot 120 : les moments de l'année (moments.js) : une pastille près du cadre de l'accueil ouvre la scène du jour ; quelques surprises se jouent toutes seules, une fois */
  const lesMoments = () => charger('snowBtn', 'JG_MOMENTS', 'momentsSrc').then(F => momentsJ || (momentsJ = F(Object.assign({}, A, ctxFetes, { mk, balise, esc, confettis, atelier: id => ouvrir(id) }))));
  /* Lot 106 : nouveautés des fêtes (noel.js), seulement du 1er décembre à la reprise de janvier */
  let fetesNoel = null; const hiverLa = () => A.saison() === 'winter';
  const leNoel = () => charger('snowBtn', 'JG_NOEL', 'noelSrc').then(F => fetesNoel || (fetesNoel = F({ calme: A.decorFige, clair: () => A.clair(), occupe: ctxFetes.occupe, repos: A.repos, libre, paris, store, tone: A.tone, lang: A.lang, forme: A.forme, fermer: A.closePanels, traineau: () => passage(), bonhomme, listeBonhomme: () => sol ? sol.tours() : [], grelot: x => { if (!sol || !A.son()) return false; sol.joue(x, 'grelot', .17, { h: 1.1 }); return true; } })));
  const noel = layer => { let s = null, arret = false; setTimeout(() => { if (!arret) leNoel().then(f => { if (!arret) s = f.decor(layer); }).catch(() => {}); if (!arret && !A.decorFige()) leTraineau().then(f => { if (!arret) rondes = f.ronde(); }).catch(() => {}); }, 1800); return { stop() { arret = true; if (s) s.stop(); if (rondes) { rondes.stop(); rondes = null; } } }; };
  /* Lot 105 : la neige du bas de page, la pelle et le chasse-neige (hiver.js). Le son est proposé une seule fois par appareil. */
  let sol = null, traineau = null, rondes = null;
  const creeHiver = layer => charger('sound', 'JG_HIVER').then(F => { let dit = !!store.get('jg-son-neige'); return F({ layer, lang: A.lang, paris, traineau: () => traineau && traineau.encours ? traineau.encours() : 0, bonhomme: () => charger('snowBtn', 'JG_BONHOMME', 'bonhommeSrc'), banque: () => Promise.all([charger('sound', 'JG_BRUITS', 'bruitsSrc'), charger('sound', 'JG_VOIX', 'voixSrc')]), audio: geste => { if (geste && !dit && A.muet()) { dit = true; store.set('jg-son-neige', '1'); toast(t('snowSon'), 4000); } return A.son(); } }); }).then(h => { if (!h) return h; const fin = h.stop; h.stop = () => { if (sol === h) sol = null; fin(); }; return h; });
  const hiver = layer => creeHiver(layer).then(h => (sol = h));
  /* Lot 110 : le traîneau du Père Noël (traineau.js), aux mêmes dates que les autres nouveautés des fêtes */
  const leTraineau = () => charger('snowBtn', 'JG_TRAINEAU', 'traineauSrc').then(F => traineau || (traineau = F({ clair: () => A.clair(), libre, son: A.son, lang: A.lang, store, hiver: () => sol, cree: creeHiver, neige: A.neige })));
  /* Lot 124 : le bonhomme qui déneige (bonhomme.js) : ses 50 scènes se demandent aussi depuis la recherche, le terminal et /#bonhomme-12 */
  const bonhomme = n => !!sol && sol.bonhomme(+n || 0);
  const passage = n => leTraineau().then(f => f.passe(n)).catch(() => {});
  function ouvrir(id, cat) {
    A.closeTerm();
    return Promise.all([charger('findBtn', 'JG_ATELIER'), charger('findBtn', 'JG_METIER', 'metierSrc').catch(() => null), charger('findBtn', 'JG_TROUSSE', 'trousseSrc').catch(() => null), hiverLa() ? leNoel().catch(() => null) : null, lesFiches().catch(() => null)]).then(([F, metier, trousse, f]) => {
      atelier = atelier || F(Object.assign({ calme, mk, balise, esc, confettis, metier, trousse, base: laBase, dossiers: () => charger('findBtn', 'JG_DOSSIERS', 'dossiersSrc'), pratique: () => charger('findBtn', 'JG_PRATIQUE', 'pratiqueSrc'), paris: window.JG_CAL.paris, series: () => charger('findBtn', 'JG_SERIES', 'seriesSrc'), arbre: () => lesFiches().then(x => x.arbre()), moments: () => momentsJ ? momentsJ.liste() : [], fetes: f && f.idees, pannes: () => fi ? fi.liste() : [] }, A)); atelier.open(id, cat);
    }).catch(e => { toast(t('atLoad'), 4000); if (window.console) console.warn('[jeremy-grosjean.fr] atelier :', e.message); });
  }
  const lier = (id, idee, cat) => { const b = $(id); if (b) b.addEventListener('click', () => ouvrir(idee, cat)); };
  lier('findBtn'); { const b = $('tbBase'); if (b) b.addEventListener('click', () => ouvreBase()); } lier('tbMore', null, 'o'); lier('gMore', null, 's'); lier('ctPrep', 'mail'); lier('secSee', 'attaque'); lier('secKnow', 'savoir'); lier('newsErr', 'erreur');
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
  const { paris, reprise } = window.JG_CAL;
  const libre = () => !document.querySelector('.panel.open') && !document.body.classList.contains('term-open') && !ctxFetes.occupe() && !document.hidden;
  /* À minuit et le 1er janvier : le compteur passe à la nouvelle année, puis les étincelles l'écrivent */
  const fete = a => { toast(t('voeux')(a), 6000); lesMoments().then(m => m.compteur(true)).catch(() => {}); setTimeout(() => leNoel().then(f => f.etincelles()).catch(() => {}), 5200); };
  const ranger = () => lesFetes().then(f => f.rangement(() => toast(t('feteFin'), 4000))).catch(() => {});
  function moments() {
    const p = paris();
    if (p.month === 12 && p.day === 31) { const s = 86400 - (p.hour * 3600 + p.minute * 60 + p.second); if (s < 86400) setTimeout(() => { if (libre()) { store.set('jg-voeux', String(p.year + 1)); fete(p.year + 1); } }, s * 1000 + 200); return; }
    if (window.JG_CAL.lune() !== null && store.get('jg-lune') !== String(p.year)) { if (libre()) { store.set('jg-lune', String(p.year)); toast(t('lune'), 6000); } return; }
    if (p.month !== 1) return; const fin = reprise(p.year);
    if (p.day < fin && store.get('jg-voeux') !== String(p.year)) { if (!libre()) return; store.set('jg-voeux', String(p.year)); if (p.day === 1) fete(p.year); else toast(t('voeux')(p.year), 5000); }
    else if (p.day >= fin && p.day < fin + 7 && store.get('jg-range') !== String(p.year) && libre()) { store.set('jg-range', String(p.year)); if (A.decor()) ranger(); }
  }
  setTimeout(() => { try { moments(); } catch (e) {} }, 3200);
  { const L = window.JG_CAL.moments(); if (L.length) setTimeout(() => lesMoments().then(m => m.jour(L)).catch(() => {}), 1200); }
  /* « En poste » : le changement s'affiche en direct pendant les 30 jours qui suivent (outils/mode-poste.py) */
  { const d = document.documentElement.dataset.poste, p = paris(), C = window.JG_CAL; if (d && C.jour(p.year, p.month, p.day) - C.jour(+d.slice(0, 4), +d.slice(4, 6), +d.slice(6)) < 30) lesMoments().then(m => m.poste(d)).catch(() => {}); }
  /* Terminal : « noel » dessine un sapin, seulement pendant les fêtes (et la commande apparaît alors dans « help ») */
  const aideNoel = () => { const H = t('tHelp'); if (hiverLa() && Array.isArray(H) && !H.some(h => h[0] === 'noel')) H.push(['noel', t('noelCmd')], ['bonhomme', t('bonCmd')]); }; aideNoel();
  const commande = (nom, ligne) => { const b = nom.match(/^(?:bonhomme|snowman)-?(\d*)$/); if (b && hiverLa()) { A.closeTerm(); setTimeout(() => bonhomme(b[1]), 300); return true; } if (!/^(noel|noël|sapin|xmas|christmas)$/.test(nom) || !hiverLa()) return false; leNoel().then(f => f.arbre(ligne)).catch(() => {}); return true; };
  /* Aperçus : /#voeux, /#rangement, /#petales, /#automne et /#lanternes montrent l'effet, à n'importe quelle date ; /#traineau fait passer le Père Noël (/#traineau-13 : le passage n° 13) ;
     /#bonhomme-12 : une des 50 scènes du bonhomme, pendant l'hiver ; /#jour-galette, /#jour-crepe… ouvrent une scène du jour, /#jour-spring, /#jour-ete… posent un décor pendant 25 secondes */
  const apercu = () => { const h = location.hash, tr = h.match(/^#traineau(?:-(\d+))?$/), jo = h.match(/^#jour-([a-z]+)$/), bo = h.match(/^#bonhomme(?:-(\d+))?$/); if (tr || jo || bo) history.replaceState(null, '', location.pathname + location.search); if (tr) { passage(tr[1]); return; } if (bo) { setTimeout(() => bonhomme(bo[1]), sol ? 0 : 4000); return; }
    if (jo) { lesFetes().then(f => { if (!f.saisons.includes(jo[1])) return lesMoments().then(m => m.essai(jo[1])); const c = mk('div', 'season-fx'); c.id = 'essaiFx'; document.querySelectorAll('#essaiFx').forEach(e => e.remove()); document.body.append(c); const s = f.decor(jo[1], c); setTimeout(() => { s.stop(); c.remove(); }, 25000); }).catch(() => {}); return; } if (!['#voeux', '#rangement', '#petales', '#automne', '#lanternes', '#chercher', '#sapin', '#cheminee', '#bouchon', '#artifice', '#etincelles'].includes(h)) return; history.replaceState(null, '', location.pathname + location.search);
    if (h === '#voeux') { const p = paris(); fete(p.month > 6 ? p.year + 1 : p.year); } else if (h === '#rangement') ranger(); else if (h === '#chercher') ouvrir(); else if (['#sapin', '#cheminee', '#bouchon', '#artifice', '#etincelles'].includes(h)) leNoel().then(f => { const n = { '#cheminee': 'alerte' }[h] || h.slice(1); if (n !== 'artifice') f[n](); else for (let i = 0; i < 6; i++) setTimeout(() => f.artifice(innerWidth * (.15 + Math.random() * .7), innerHeight * (.12 + Math.random() * .4)), i * 550); }).catch(() => {}); else { if (h === '#lanternes') toast(t('lune'), 6000); lesFetes().then(f => { const s = f.decor({ '#petales': 'spring', '#automne': 'autumn', '#lanternes': 'lunar' }[h]); setTimeout(() => s.stop(), 20000); }).catch(() => {}); } };
  setTimeout(apercu, 900); addEventListener('hashchange', apercu);
  return { cercle, ouvrir, fiches, decor: (saison, hote) => { let s = null, arret = false; lesFetes().then(f => { if (!arret) s = f.decor(saison, hote); }).catch(() => {}); return { stop() { arret = true; if (s) s.stop(); }, needAsk: () => false }; }, commande, hiver, noel, langue: () => { aideNoel(); if (atelier) atelier.langue(); } };
};
