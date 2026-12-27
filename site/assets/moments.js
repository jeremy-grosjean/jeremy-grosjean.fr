/* jeremy-grosjean.fr — Lot 120 : les moments de l'année. Une pastille au bord du cadre de l'accueil ouvre la scène du jour (galette, crêpe,
   enveloppes rouges, coffre, éclipse…) ; quelques surprises se jouent toutes seules, une seule fois (œufs de Pâques, 1er avril, compteur du Nouvel An…).
   Chargé seulement les jours concernés, chaque année (calendrier : JG_CAL, dans plus.js). Aperçu à n'importe quelle date : /#jour-galette, /#jour-crepe…
   Tout se joue au doigt, à la souris ou au clavier ; rien n'est envoyé. Textes dans les 6 langues. */
'use strict';
window.JG_MOMENTS = function (A) {
  /* Textes par moment et par langue : i = invitation de la pastille, t = titre, a = aide ; le reste est propre à chaque scène */
  const TX = {
    commun: {
      fr: { rejouer: 'Rejouer', record: n => `Record : ${n}`, fermer: 'Fermer' }, en: { rejouer: 'Play again', record: n => `Best: ${n}`, fermer: 'Close' }, 'zh-Hans': { rejouer: '再玩一次', record: n => `最佳：${n}`, fermer: '关闭' },
      'zh-Hant': { rejouer: '再玩一次', record: n => `最佳：${n}`, fermer: '關閉' }, yue: { rejouer: '再玩一次', record: n => `最佳：${n}`, fermer: '閂咗佢' }, ko: { rejouer: '다시 하기', record: n => `최고 기록: ${n}`, fermer: '닫기' }
    },
    galette: {
      fr: { i: 'Épiphanie : trouvez la fève', t: 'La galette et la fève', a: 'Six parts, une seule fève. Touchez une part.', part: n => `Part ${n}`, rien: 'Miam. Pas de fève dans cette part.', oui: 'La fève ! La couronne reste sur ma photo toute la journée.' },
      en: { i: 'Epiphany: find the lucky charm', t: 'The king cake', a: 'Six slices, one hidden charm. Tap a slice.', part: n => `Slice ${n}`, rien: 'Yum. No charm in this slice.', oui: 'You found the charm! The crown stays on my photo all day.' },
      'zh-Hans': { i: '主显节：找出蚕豆', t: '国王饼与幸运豆', a: '六块饼，只有一颗幸运豆。点一块试试。', part: n => `第 ${n} 块`, rien: '好吃，不过这块里没有幸运豆。', oui: '找到了！王冠会在我的照片上戴一整天。' },
      'zh-Hant': { i: '主顯節：找出幸運豆', t: '國王餅與幸運豆', a: '六塊餅，只有一顆幸運豆。點一塊試試。', part: n => `第 ${n} 塊`, rien: '好吃，不過這塊裡沒有幸運豆。', oui: '找到了！王冠會在我的照片上戴一整天。' },
      yue: { i: '主顯節：搵粒幸運豆', t: '國王餅同幸運豆', a: '六塊餅，得一粒幸運豆。撳一塊試下。', part: n => `第 ${n} 塊`, rien: '好食，不過呢塊冇幸運豆。', oui: '搵到喇！個王冠會喺我張相度戴足一日。' },
      ko: { i: '주현절: 행운의 콩을 찾아보세요', t: '왕의 케이크와 행운의 콩', a: '여섯 조각 중 하나에만 콩이 있어요. 한 조각을 눌러 보세요.', part: n => `${n}번 조각`, rien: '맛있네요. 이 조각에는 콩이 없어요.', oui: '콩을 찾았어요! 오늘 하루 제 사진에 왕관이 씌워집니다.' }
    },
    zero: {
      fr: { i: 'Journée de la protection des données : la preuve', t: 'Zéro donnée, la preuve', a: 'Compté à l’instant dans votre navigateur. Touchez le cadenas.', l: ['Cookies', 'Autres sites contactés', 'Mesures d’audience', 'Publicités'], f: 'Le cadenas est fermé : ce site ne garde rien de vous.', b: 'Vérifier' },
      en: { i: 'Data Protection Day: here is the proof', t: 'Zero data, and the proof', a: 'Counted right now in your browser. Tap the padlock.', l: ['Cookies', 'Other sites contacted', 'Audience trackers', 'Ads'], f: 'The padlock is closed: this site keeps nothing about you.', b: 'Check' },
      'zh-Hans': { i: '数据保护日：证据在这里', t: '零数据，有据可查', a: '刚刚在您的浏览器中统计。点一下挂锁。', l: ['Cookie', '联系过的其他网站', '访问统计工具', '广告'], f: '锁已锁好：本站不保留您的任何信息。', b: '检查' },
      'zh-Hant': { i: '資料保護日：證據在這裡', t: '零資料，有據可查', a: '剛剛在您的瀏覽器中統計。點一下掛鎖。', l: ['Cookie', '聯絡過的其他網站', '流量統計工具', '廣告'], f: '鎖已鎖好：本站不保留您的任何資訊。', b: '檢查' },
      yue: { i: '資料保護日：證據喺度', t: '零資料，有根有據', a: '啱啱喺你嘅瀏覽器度數。撳一下把鎖。', l: ['Cookie', '聯絡過嘅其他網站', '流量統計工具', '廣告'], f: '鎖好咗：呢個網站唔會留低你任何資料。', b: '檢查' },
      ko: { i: '개인정보 보호의 날: 증거를 확인하세요', t: '수집 데이터 0, 그 증거', a: '지금 브라우저에서 직접 센 값입니다. 자물쇠를 눌러 보세요.', l: ['쿠키', '접속한 다른 사이트', '방문 분석 도구', '광고'], f: '자물쇠가 잠겼습니다. 이 사이트는 방문자 정보를 남기지 않습니다.', b: '확인' }
    },
    crepe: {
      fr: { i: 'Chandeleur : faites sauter la crêpe', t: 'La crêpe saute', a: 'Glissez la poêle sous la crêpe. Elle repart de plus en plus haut.' }, en: { i: 'Pancake day: flip the pancake', t: 'Flip the pancake', a: 'Slide the pan under the pancake. It flies higher each time.' },
      'zh-Hans': { i: '圣烛节：来颠煎饼吧', t: '颠煎饼', a: '把平底锅滑到煎饼下面。每次都会飞得更高。' }, 'zh-Hant': { i: '聖燭節：來拋煎餅吧', t: '拋煎餅', a: '把平底鍋滑到煎餅下面。每次都會飛得更高。' },
      yue: { i: '聖燭節：嚟拋班戟喇', t: '拋班戟', a: '將個平底鑊推去班戟下面。次次都會飛得更高。' }, ko: { i: '성촉절: 크레프를 뒤집어 보세요', t: '크레프 뒤집기', a: '프라이팬을 밀어 크레프를 받으세요. 점점 더 높이 날아갑니다.' }
    },
    enveloppes: {
      fr: { i: 'Nouvel An lunaire : ouvrez une enveloppe rouge', t: 'Les enveloppes rouges', a: 'Touchez une enveloppe : un vœu vous attend.', v: ['Bonne année, en chinois simplifié', 'Bonne année, en chinois traditionnel', 'Bonne année, en coréen'], e: n => `Enveloppe ${n}` },
      en: { i: 'Lunar New Year: open a red envelope', t: 'The red envelopes', a: 'Tap an envelope: a wish is waiting for you.', v: ['Happy New Year, in simplified Chinese', 'Happy New Year, in traditional Chinese', 'Happy New Year, in Korean'], e: n => `Envelope ${n}` },
      'zh-Hans': { i: '春节：拆一个红包', t: '新年红包', a: '点一个红包，里面有一句祝福。', v: ['简体中文的新年祝福', '繁体中文的新年祝福', '韩语的新年祝福'], e: n => `红包 ${n}` }, 'zh-Hant': { i: '農曆新年：拆一個紅包', t: '新年紅包', a: '點一個紅包，裡面有一句祝福。', v: ['簡體中文的新年祝福', '繁體中文的新年祝福', '韓語的新年祝福'], e: n => `紅包 ${n}` },
      yue: { i: '農曆新年：拆封利是', t: '新年利是', a: '撳一封利是，入面有句祝福。', v: ['簡體中文嘅新年祝福', '繁體中文嘅新年祝福', '韓文嘅新年祝福'], e: n => `利是 ${n}` }, ko: { i: '설날: 빨간 봉투를 열어 보세요', t: '새해 빨간 봉투', a: '봉투를 누르면 새해 인사가 나옵니다.', v: ['중국어 간체 새해 인사', '중국어 번체 새해 인사', '한국어 새해 인사'], e: n => `봉투 ${n}` }
    },
    menage: {
      fr: { i: 'Nettoyage numérique : tout à la corbeille', t: 'Le grand ménage', a: 'Balayez les vieux fichiers vers la corbeille.', n: m => `${m} Mo libérés`, f: 'Tout est propre. Et sur votre appareil ?' }, en: { i: 'Digital Cleanup Day: sweep it all away', t: 'The big clean-up', a: 'Sweep the old files into the bin.', n: m => `${m} MB freed`, f: 'All clean. What about your own device?' },
      'zh-Hans': { i: '数字清理日：全部扫进回收站', t: '大扫除', a: '把旧文件扫进回收站。', n: m => `已释放 ${m} MB`, f: '全部干净了。您的设备呢？' }, 'zh-Hant': { i: '數位清理日：全部掃進資源回收筒', t: '大掃除', a: '把舊檔案掃進資源回收筒。', n: m => `已釋放 ${m} MB`, f: '全部乾淨了。您的裝置呢？' },
      yue: { i: '數碼清理日：全部掃入垃圾桶', t: '大掃除', a: '將啲舊檔案掃入垃圾桶。', n: m => `騰出咗 ${m} MB`, f: '乾淨晒。你部機又點呀？' }, ko: { i: '디지털 대청소의 날: 모두 휴지통으로', t: '대청소', a: '오래된 파일을 휴지통으로 쓸어 넣으세요.', n: m => `${m}MB 확보`, f: '깨끗해졌습니다. 내 기기는 어떤가요?' }
    },
    heure: {
      fr: { i: (ete, veille) => ete ? (veille ? 'Cette nuit, on avance d’une heure' : 'Cette nuit, on a avancé d’une heure') : veille ? 'Cette nuit, on recule d’une heure' : 'Cette nuit, on a reculé d’une heure', t: 'L’horloge change d’heure', a: 'Touchez l’horloge pour voir l’autre changement.', ete: ['Heure d’été', 'À 2 h, il est 3 h : une heure de sommeil en moins.'], hiver: ['Heure d’hiver', 'À 3 h, il est 2 h : une heure de sommeil en plus.'] },
      en: { i: (ete, veille) => ete ? (veille ? 'Tonight the clocks go forward one hour' : 'The clocks went forward last night') : veille ? 'Tonight the clocks go back one hour' : 'The clocks went back last night', t: 'The clocks change', a: 'Tap the clock to see the other change.', ete: ['Summer time', 'At 2 a.m. it is 3 a.m.: one hour less sleep.'], hiver: ['Winter time', 'At 3 a.m. it is 2 a.m.: one hour more sleep.'] },
      'zh-Hans': { i: (ete, veille) => ete ? (veille ? '今晚时钟拨快一小时' : '昨晚时钟拨快了一小时') : veille ? '今晚时钟拨慢一小时' : '昨晚时钟拨慢了一小时', t: '时钟换时间', a: '点一下时钟，看另一次调整。', ete: ['夏令时', '凌晨 2 点变成 3 点：少睡一小时。'], hiver: ['冬令时', '凌晨 3 点变成 2 点：多睡一小时。'] },
      'zh-Hant': { i: (ete, veille) => ete ? (veille ? '今晚時鐘撥快一小時' : '昨晚時鐘撥快了一小時') : veille ? '今晚時鐘撥慢一小時' : '昨晚時鐘撥慢了一小時', t: '時鐘換時間', a: '點一下時鐘，看另一次調整。', ete: ['夏令時間', '凌晨 2 點變成 3 點：少睡一小時。'], hiver: ['冬令時間', '凌晨 3 點變成 2 點：多睡一小時。'] },
      yue: { i: (ete, veille) => ete ? (veille ? '今晚個鐘撥快一個鐘頭' : '琴晚個鐘撥快咗一個鐘頭') : veille ? '今晚個鐘撥慢一個鐘頭' : '琴晚個鐘撥慢咗一個鐘頭', t: '個鐘轉時間', a: '撳一下個鐘，睇另一次調整。', ete: ['夏令時間', '凌晨兩點變三點：瞓少一個鐘。'], hiver: ['冬令時間', '凌晨三點變兩點：瞓多一個鐘。'] },
      ko: { i: (ete, veille) => ete ? (veille ? '오늘 밤 시계가 1시간 빨라집니다' : '어젯밤 시계가 1시간 빨라졌습니다') : veille ? '오늘 밤 시계가 1시간 늦춰집니다' : '어젯밤 시계가 1시간 늦춰졌습니다', t: '시계가 바뀌는 밤', a: '시계를 누르면 반대쪽 변경도 볼 수 있습니다.', ete: ['서머타임', '새벽 2시가 3시로: 한 시간 덜 잡니다.'], hiver: ['겨울 시간', '새벽 3시가 2시로: 한 시간 더 잡니다.'] }
    },
    oeufs: {
      fr: { i: 'Pâques : six œufs se cachent sur cette page', o: n => `Œuf caché ${n}`, n: (n, a) => `${n} sur 6 · ${a}`, f: 'Six œufs sur six, bravo ! Joyeuses Pâques.', l: ['Win + V retrouve tout ce que vous avez copié.', 'Ctrl + Maj + T rouvre l’onglet fermé.', '« Redémarrer » règle plus de pannes qu’« Arrêter ».', 'Trois copies d’un fichier, dont une ailleurs.', 'Win + L avant de quitter votre bureau.', 'Win + Maj + S capture un bout d’écran.'] },
      en: { i: 'Easter: six eggs are hidden on this page', o: n => `Hidden egg ${n}`, n: (n, a) => `${n} of 6 · ${a}`, f: 'Six eggs out of six, well done! Happy Easter.', l: ['Win + V brings back everything you copied.', 'Ctrl + Shift + T reopens a closed tab.', '“Restart” fixes more problems than “Shut down”.', 'Three copies of a file, one of them elsewhere.', 'Win + L before you leave your desk.', 'Win + Shift + S captures part of the screen.'] },
      'zh-Hans': { i: '复活节：本页藏着六个彩蛋', o: n => `隐藏的彩蛋 ${n}`, n: (n, a) => `${n}/6 · ${a}`, f: '六个彩蛋全找到了，真棒！复活节快乐。', l: ['Win + V 可找回复制过的所有内容。', 'Ctrl + Shift + T 重新打开关闭的标签页。', '“重启”比“关机”能解决更多故障。', '一份文件存三份，其中一份放在别处。', '离开座位前按 Win + L。', 'Win + Shift + S 截取部分屏幕。'] },
      'zh-Hant': { i: '復活節：本頁藏著六顆彩蛋', o: n => `隱藏的彩蛋 ${n}`, n: (n, a) => `${n}/6 · ${a}`, f: '六顆彩蛋全找到了，真棒！復活節快樂。', l: ['Win + V 可找回複製過的所有內容。', 'Ctrl + Shift + T 重新開啟關閉的分頁。', '「重新啟動」比「關機」能解決更多問題。', '一份檔案存三份，其中一份放在別處。', '離開座位前按 Win + L。', 'Win + Shift + S 擷取部分螢幕。'] },
      yue: { i: '復活節：呢頁收埋咗六隻彩蛋', o: n => `收埋咗嘅彩蛋 ${n}`, n: (n, a) => `${n}/6 · ${a}`, f: '六隻彩蛋搵晒，好叻！復活節快樂。', l: ['Win + V 搵返你複製過嘅嘢。', 'Ctrl + Shift + T 開返閂咗嘅分頁。', '「重新啟動」比「關機」搞掂到更多問題。', '一個檔案存三份，一份擺喺第二度。', '離開個位之前撳 Win + L。', 'Win + Shift + S 影低部分屏幕。'] },
      ko: { i: '부활절: 이 페이지에 달걀 여섯 개가 숨어 있어요', o: n => `숨은 달걀 ${n}`, n: (n, a) => `${n}/6 · ${a}`, f: '여섯 개를 모두 찾았어요! 즐거운 부활절 보내세요.', l: ['Win + V로 복사한 내용을 모두 다시 볼 수 있습니다.', 'Ctrl + Shift + T는 닫은 탭을 다시 엽니다.', '‘다시 시작’이 ‘종료’보다 더 많은 문제를 해결합니다.', '파일은 세 벌로, 한 벌은 다른 곳에.', '자리를 비우기 전에 Win + L.', 'Win + Shift + S로 화면 일부를 캡처합니다.'] }
    },
    copies: {
      fr: { i: 'Journée de la sauvegarde : et si l’eau montait ?', t: 'Trois copies, pas une de moins', a: 'Où se trouve votre dossier ? Choisissez, puis testez.', l: ['L’ordinateur', 'Un disque externe', 'Le cloud'], b: 'Dégât des eaux', n: n => `${n} copie${n > 1 ? 's' : ''}`, ok: 'Sauvé ! La copie dans le cloud était ailleurs.', tout: 'Trois copies, deux supports, une ailleurs : c’est la règle 3-2-1.', plus: 'Ajoutez une copie de plus pour être tranquille.', non: 'Tout est perdu : les copies étaient toutes au même endroit.', vide: 'Choisissez au moins un endroit.' },
      en: { i: 'World Backup Day: what if the water rises?', t: 'Three copies, not one less', a: 'Where is your folder? Choose, then test it.', l: ['The computer', 'An external drive', 'The cloud'], b: 'Flood the room', n: n => `${n} cop${n > 1 ? 'ies' : 'y'}`, ok: 'Saved! The cloud copy was somewhere else.', tout: 'Three copies, two media, one elsewhere: that is the 3-2-1 rule.', plus: 'Add one more copy to be safe.', non: 'Everything is lost: all the copies were in the same place.', vide: 'Choose at least one place.' },
      'zh-Hans': { i: '世界备份日：如果水淹上来呢？', t: '三份备份，一份不少', a: '您的文件夹在哪里？先选择，再测试。', l: ['电脑', '外接硬盘', '云端'], b: '水淹测试', n: n => `${n} 份`, ok: '保住了！云端的备份在别处。', tout: '三份备份、两种介质、一份在别处：这就是 3-2-1 原则。', plus: '再加一份会更安心。', non: '全没了：所有备份都在同一个地方。', vide: '请至少选择一个位置。' },
      'zh-Hant': { i: '世界備份日：如果水淹上來呢？', t: '三份備份，一份不少', a: '您的資料夾在哪裡？先選擇，再測試。', l: ['電腦', '外接硬碟', '雲端'], b: '淹水測試', n: n => `${n} 份`, ok: '保住了！雲端的備份在別處。', tout: '三份備份、兩種媒體、一份在別處：這就是 3-2-1 原則。', plus: '再加一份會更安心。', non: '全沒了：所有備份都在同一個地方。', vide: '請至少選擇一個位置。' },
      yue: { i: '世界備份日：如果水浸上嚟呢？', t: '三份備份，一份都唔少得', a: '你個資料夾喺邊？揀咗先，再試下。', l: ['電腦', '外置硬碟', '雲端'], b: '水浸測試', n: n => `${n} 份`, ok: '保住咗！雲端嗰份喺第二度。', tout: '三份備份、兩種媒體、一份喺第二度：呢個就係 3-2-1 原則。', plus: '再加多份會安心啲。', non: '乜都冇晒：啲備份全部喺同一個地方。', vide: '最少揀一個位置。' },
      ko: { i: '세계 백업의 날: 물이 차오른다면?', t: '사본 세 벌, 하나도 빠짐없이', a: '폴더가 어디에 있나요? 고른 뒤 시험해 보세요.', l: ['컴퓨터', '외장 디스크', '클라우드'], b: '침수 시험', n: n => `사본 ${n}개`, ok: '살았습니다! 클라우드 사본은 다른 곳에 있었어요.', tout: '사본 세 벌, 매체 두 종류, 한 벌은 다른 곳에: 3-2-1 규칙입니다.', plus: '안심하려면 사본을 하나 더 만드세요.', non: '모두 잃었습니다. 사본이 전부 같은 곳에 있었어요.', vide: '한 곳 이상 고르세요.' }
    },
    coffre: {
      fr: { i: 'Journée du mot de passe : combien de verrous ?', t: 'Le coffre et ses verrous', a: 'Un exemple, jamais votre vrai mot de passe. Rien n’est envoyé.', x: 'Votre exemple', d: 'soleil', n: n => `${n} verrou${n > 1 ? 's' : ''} sur 8`, s: 'En essayant tout au hasard, dix milliards de fois par seconde :', u: ['moins d’une seconde', 'minutes', 'heures', 'jours', 'ans', 'des millions d’années'], c: 'Mais ce mot est dans toutes les listes : il tombe tout de suite.', p: 'Une phrase', px: 'mon chat dort sur le clavier' },
      en: { i: 'World Password Day: how many bolts?', t: 'The safe and its bolts', a: 'An example, never your real password. Nothing is sent.', x: 'Your example', d: 'sunshine', n: n => `${n} bolt${n > 1 ? 's' : ''} out of 8`, s: 'Trying everything at random, ten billion times a second:', u: ['less than a second', 'minutes', 'hours', 'days', 'years', 'millions of years'], c: 'But this word is on every list: it falls at once.', p: 'A phrase', px: 'my cat sleeps on the keyboard' },
      'zh-Hans': { i: '世界密码日：您有几道锁？', t: '保险箱与门闩', a: '请用示例，不要输入真实密码。内容不会发送。', x: '您的示例', d: 'woaini', n: n => `8 道门闩中的 ${n} 道`, s: '每秒随机尝试一百亿次，需要：', u: ['不到一秒', '分钟', '小时', '天', '年', '数百万年'], c: '不过这个词在所有名单里：立刻就会被破解。', p: '一句话', px: 'my cat sleeps on the keyboard' },
      'zh-Hant': { i: '世界密碼日：您有幾道鎖？', t: '保險箱與門閂', a: '請用範例，不要輸入真實密碼。內容不會傳送。', x: '您的範例', d: 'woaini', n: n => `8 道門閂中的 ${n} 道`, s: '每秒隨機嘗試一百億次，需要：', u: ['不到一秒', '分鐘', '小時', '天', '年', '數百萬年'], c: '不過這個詞在所有名單裡：立刻就會被破解。', p: '一句話', px: 'my cat sleeps on the keyboard' },
      yue: { i: '世界密碼日：你有幾多道閂？', t: '夾萬同啲門閂', a: '用例子就得，千祈唔好打真密碼。內容唔會傳送。', x: '你嘅例子', d: 'woaini', n: n => `8 道門閂入面嘅 ${n} 道`, s: '每秒亂試一百億次，要：', u: ['唔使一秒', '分鐘', '個鐘', '日', '年', '幾百萬年'], c: '不過呢個字喺晒所有名單度：即刻俾人破到。', p: '一句說話', px: 'my cat sleeps on the keyboard' },
      ko: { i: '세계 비밀번호의 날: 빗장은 몇 개?', t: '금고와 빗장', a: '예시만 입력하고 실제 비밀번호는 쓰지 마세요. 아무것도 전송되지 않습니다.', x: '예시', d: 'sarang', n: n => `빗장 8개 중 ${n}개`, s: '초당 100억 번 무작위로 시도하면:', u: ['1초 미만', '분', '시간', '일', '년', '수백만 년'], c: '하지만 이 단어는 모든 목록에 있어서 바로 뚫립니다.', p: '문장으로', px: 'my cat sleeps on the keyboard' }
    },
    eclipse: {
      fr: { i: 'Ce matin, la Lune cache la moitié du Soleil', t: 'L’éclipse du 2 août 2027', a: 'À Paris, de 10 h 01 à 12 h 05. Ne regardez jamais le Soleil sans lunettes spéciales.', h: (h, m) => `${h} h ${String(m).padStart(2, 0)}`, c: p => `${p} % caché`, g: 'Heure de Paris', d: 'En direct' }, en: { i: 'This morning the Moon hides half of the Sun', t: 'The eclipse of 2 August 2027', a: 'In Paris, from 10:01 to 12:05. Never look at the Sun without special glasses.', h: (h, m) => `${h}:${String(m).padStart(2, 0)}`, c: p => `${p}% hidden`, g: 'Paris time', d: 'Live' },
      'zh-Hans': { i: '今天上午，月亮遮住半个太阳', t: '2027 年 8 月 2 日日食', a: '巴黎 10:01 至 12:05。没有专用眼镜，切勿直视太阳。', h: (h, m) => `${h}:${String(m).padStart(2, 0)}`, c: p => `遮住 ${p}%`, g: '巴黎时间', d: '实时' }, 'zh-Hant': { i: '今天上午，月亮遮住半個太陽', t: '2027 年 8 月 2 日日食', a: '巴黎 10:01 至 12:05。沒有專用眼鏡，切勿直視太陽。', h: (h, m) => `${h}:${String(m).padStart(2, 0)}`, c: p => `遮住 ${p}%`, g: '巴黎時間', d: '即時' },
      yue: { i: '今朝月亮遮住半個太陽', t: '2027 年 8 月 2 日日蝕', a: '巴黎 10:01 至 12:05。冇專用眼鏡，千祈唔好直視太陽。', h: (h, m) => `${h}:${String(m).padStart(2, 0)}`, c: p => `遮住 ${p}%`, g: '巴黎時間', d: '即時' }, ko: { i: '오늘 오전, 달이 태양의 절반을 가립니다', t: '2027년 8월 2일 일식', a: '파리 10:01~12:05. 전용 안경 없이 태양을 보지 마세요.', h: (h, m) => `${h}:${String(m).padStart(2, 0)}`, c: p => `${p}% 가려짐`, g: '파리 시간', d: '실시간' }
    },
    gateau: {
      fr: { i: 'Le site fête son anniversaire : soufflez les bougies', t: n => `${n} an${n > 1 ? 's' : ''} de site`, a: 'Touchez le gâteau pour souffler les bougies.', b: 'Souffler les bougies', r: 'Rallumer', f: 'Bravo, et merci d’être là !', c: (v, m) => `Depuis un an : ${v} mise${v > 1 ? 's' : ''} en ligne et ${m} modification${m > 1 ? 's' : ''}.` }, en: { i: 'It is this site’s birthday: blow out the candles', t: n => `The site is ${n} year${n > 1 ? 's' : ''} old`, a: 'Tap the cake to blow out the candles.', b: 'Blow out the candles', r: 'Light them again', f: 'Well done, and thank you for being here!', c: (v, m) => `Over the past year: ${v} release${v > 1 ? 's' : ''} and ${m} change${m > 1 ? 's' : ''}.` },
      'zh-Hans': { i: '本站生日：来吹蜡烛', t: n => `网站 ${n} 周年`, a: '点一下蛋糕，吹灭蜡烛。', b: '吹蜡烛', r: '重新点亮', f: '好棒，谢谢您的到来！', c: (v, m) => `过去一年：上线 ${v} 次，修改 ${m} 处。` }, 'zh-Hant': { i: '本站生日：來吹蠟燭', t: n => `網站 ${n} 週年`, a: '點一下蛋糕，吹熄蠟燭。', b: '吹蠟燭', r: '重新點亮', f: '好棒，謝謝您的到來！', c: (v, m) => `過去一年：上線 ${v} 次，修改 ${m} 處。` },
      yue: { i: '網站生日：嚟吹蠟燭喇', t: n => `網站 ${n} 週年`, a: '撳一下個蛋糕，吹熄啲蠟燭。', b: '吹蠟燭', r: '再點著', f: '好叻，多謝你嚟！', c: (v, m) => `過去一年：上線 ${v} 次，改咗 ${m} 處。` }, ko: { i: '사이트 생일입니다: 촛불을 꺼 주세요', t: n => `사이트 ${n}주년`, a: '케이크를 눌러 촛불을 끄세요.', b: '촛불 끄기', r: '다시 켜기', f: '잘했어요, 와 주셔서 감사합니다!', c: (v, m) => `지난 1년: 배포 ${v}회, 수정 ${m}건.` }
    },
    torche: {
      fr: { i: 'Halloween : panne de courant, prenez la lampe', t: 'La lampe torche', a: 'Promenez la lumière. Trois citrouilles se cachent dans le noir.', n: n => `${n} sur 3`, f: 'Le courant est revenu !' }, en: { i: 'Halloween: power cut, grab the torch', t: 'The torch', a: 'Move the light around. Three pumpkins are hiding in the dark.', n: n => `${n} of 3`, f: 'The power is back!' },
      'zh-Hans': { i: '万圣节：停电了，拿起手电筒', t: '手电筒', a: '移动光圈，黑暗里藏着三个南瓜。', n: n => `${n}/3`, f: '来电了！' }, 'zh-Hant': { i: '萬聖節：停電了，拿起手電筒', t: '手電筒', a: '移動光圈，黑暗裡藏著三顆南瓜。', n: n => `${n}/3`, f: '電來了！' },
      yue: { i: '萬聖節：停電喇，攞支電筒', t: '電筒', a: '郁下道光，黑麻麻入面收埋咗三個南瓜。', n: n => `${n}/3`, f: '返電喇！' }, ko: { i: '핼러윈: 정전입니다, 손전등을 드세요', t: '손전등', a: '빛을 움직여 보세요. 어둠 속에 호박 세 개가 숨어 있습니다.', n: n => `3개 중 ${n}개`, f: '전기가 다시 들어왔어요!' }
    },
    promo: {
      fr: { i: 'Vendredi noir : vraie ou fausse promo ?', t: 'Vraie ou fausse promo ?', a: 'Trois annonces. Que faites-vous ?', s: 'Suite', r: 'Résultat', oui: 'Bon réflexe.', non: 'Attention.', f: n => `${n} sur 3`, q: [['« –90 % sur ce PC, plus que 4 min 12 ! » sur promo-tech.example', ['Fermer la page et vérifier le vendeur', 'Acheter avant la fin du compte à rebours', 'Partager l’offre à des amis'], 'Un prix incroyable et un compte à rebours servent à empêcher de réfléchir.'], ['Le vendeur demande un virement « pour éviter les frais ».', ['Refuser et quitter le site', 'Faire le virement', 'Proposer un chèque'], 'Un virement ne se récupère presque jamais. La carte protège mieux.'], ['Un e-mail de votre boutique habituelle annonce une promo.', ['Taper soi-même l’adresse du site', 'Cliquer sur le bouton de l’e-mail', 'Répondre à l’e-mail'], 'Une vraie promo se retrouve toujours sur le vrai site.']] },
      en: { i: 'Black Friday: real or fake deal?', t: 'Real or fake deal?', a: 'Three ads. What do you do?', s: 'Next', r: 'Result', oui: 'Good reflex.', non: 'Careful.', f: n => `${n} out of 3`, q: [['“–90% on this PC, only 4 min 12 left!” on promo-tech.example', ['Close the page and check the seller', 'Buy before the countdown ends', 'Share the offer with friends'], 'An unbelievable price and a countdown are there to stop you thinking.'], ['The seller asks for a bank transfer “to avoid fees”.', ['Refuse and leave the site', 'Make the transfer', 'Offer a cheque'], 'A bank transfer is almost never recovered. A card protects you better.'], ['An e-mail from your usual shop announces a sale.', ['Type the site’s address yourself', 'Click the button in the e-mail', 'Reply to the e-mail'], 'A real offer can always be found on the real site.']] },
      'zh-Hans': { i: '黑色星期五：真优惠还是假优惠？', t: '真优惠还是假优惠？', a: '三条广告，您会怎么做？', s: '下一题', r: '结果', oui: '反应正确。', non: '小心。', f: n => `3 题答对 ${n} 题`, q: [['promo-tech.example 上写着：“这台电脑降价 90%，只剩 4 分 12 秒！”', ['关闭页面，先核实卖家', '赶在倒计时结束前购买', '把优惠分享给朋友'], '离谱的价格加倒计时，就是为了不让您思考。'], ['卖家要求银行转账，说“这样可以免手续费”。', ['拒绝并离开网站', '照做转账', '提出用支票付款'], '转账几乎追不回来，用银行卡更有保障。'], ['您常去的商店发来电子邮件，说正在促销。', ['自己输入网站地址', '点击邮件里的按钮', '回复邮件'], '真正的优惠在官网上一定找得到。']] },
      'zh-Hant': { i: '黑色星期五：真優惠還是假優惠？', t: '真優惠還是假優惠？', a: '三則廣告，您會怎麼做？', s: '下一題', r: '結果', oui: '反應正確。', non: '小心。', f: n => `3 題答對 ${n} 題`, q: [['promo-tech.example 上寫著：「這台電腦降價 90%，只剩 4 分 12 秒！」', ['關閉頁面，先查證賣家', '趕在倒數結束前購買', '把優惠分享給朋友'], '離譜的價格加倒數計時，就是為了不讓您思考。'], ['賣家要求銀行轉帳，說「這樣可以免手續費」。', ['拒絕並離開網站', '照做轉帳', '提出用支票付款'], '轉帳幾乎追不回來，用信用卡更有保障。'], ['您常去的商店寄來電子郵件，說正在促銷。', ['自己輸入網站網址', '點擊郵件裡的按鈕', '回覆郵件'], '真正的優惠在官網上一定找得到。']] },
      yue: { i: '黑色星期五：真優惠定假優惠？', t: '真優惠定假優惠？', a: '三個廣告，你會點做？', s: '下一題', r: '結果', oui: '反應啱晒。', non: '小心。', f: n => `3 題啱咗 ${n} 題`, q: [['promo-tech.example 寫住：「呢部電腦減 90%，淨返 4 分 12 秒！」', ['閂咗個頁面，查清楚賣家先', '趕喺倒數完之前買', '將優惠分享俾朋友'], '離譜嘅價錢加倒數，就係唔想你諗清楚。'], ['賣家要你過數，話「咁樣可以免手續費」。', ['拒絕，離開個網站', '照過數', '話用支票俾錢'], '過咗數幾乎攞唔返，用信用卡有保障啲。'], ['你成日幫襯嘅舖頭寄電郵嚟，話做緊優惠。', ['自己打個網址', '撳電郵入面個掣', '回覆封電郵'], '真優惠喺官網一定搵到。']] },
      ko: { i: '블랙 프라이데이: 진짜 할인일까요?', t: '진짜 할인일까, 가짜 할인일까?', a: '광고 세 개, 어떻게 하시겠어요?', s: '다음', r: '결과', oui: '좋은 판단입니다.', non: '조심하세요.', f: n => `3개 중 ${n}개 정답`, q: [['promo-tech.example: “이 PC 90% 할인, 4분 12초 남음!”', ['페이지를 닫고 판매자를 확인한다', '카운트다운이 끝나기 전에 산다', '친구들에게 공유한다'], '믿기 힘든 가격과 카운트다운은 생각할 틈을 주지 않기 위한 것입니다.'], ['판매자가 “수수료를 아끼려면” 계좌 이체를 하라고 합니다.', ['거절하고 사이트를 나간다', '계좌 이체를 한다', '수표를 제안한다'], '계좌 이체는 되찾기가 거의 불가능합니다. 카드가 더 안전합니다.'], ['자주 가는 쇼핑몰에서 할인 메일이 왔습니다.', ['사이트 주소를 직접 입력한다', '메일의 버튼을 누른다', '메일에 답장한다'], '진짜 할인은 항상 진짜 사이트에서 확인할 수 있습니다.']] }
    },
    reflexe: { fr: { i: 'Mois de la cybersécurité : le réflexe du jour' }, en: { i: 'Cybersecurity month: today’s reflex' }, 'zh-Hans': { i: '网络安全月：今日好习惯' }, 'zh-Hant': { i: '資安月：今日好習慣' }, yue: { i: '網絡安全月：今日好習慣' }, ko: { i: '사이버 보안의 달: 오늘의 습관' } },
    compteur: { fr: { i: n => n > 1 ? `Encore ${n} jours` : 'C’est ce soir' }, en: { i: n => n > 1 ? `${n} days to go` : 'It’s tonight' }, 'zh-Hans': { i: n => n > 1 ? `还有 ${n} 天` : '就在今晚' }, 'zh-Hant': { i: n => n > 1 ? `還有 ${n} 天` : '就在今晚' }, yue: { i: n => n > 1 ? `仲有 ${n} 日` : '就係今晚' }, ko: { i: n => n > 1 ? `${n}일 남음` : '바로 오늘 밤' } },
    envers: { fr: { i: 'Pardon. Un technicien est passé redresser l’écran.' }, en: { i: 'Sorry. A technician came to straighten the screen.' }, 'zh-Hans': { i: '抱歉，技术员已经把屏幕扶正了。' }, 'zh-Hant': { i: '抱歉，技術員已經把螢幕扶正了。' }, yue: { i: '唔好意思，技術員已經將個屏幕擺返正。' }, ko: { i: '죄송합니다. 기술자가 화면을 바로 세웠습니다.' } },
    masque: { fr: { i: 'C’est Mardi gras : touchez la page' }, en: { i: 'It’s Mardi Gras: tap the page' }, 'zh-Hans': { i: '今天是狂欢节：点一下页面' }, 'zh-Hant': { i: '今天是狂歡節：點一下頁面' }, yue: { i: '今日係狂歡節：撳一下個頁面' }, ko: { i: '오늘은 마르디 그라: 화면을 눌러 보세요' } },
    bonjour: { fr: { i: 'Journée des langues : touchez mon nom' }, en: { i: 'Day of Languages: tap my name' }, 'zh-Hans': { i: '语言日：点一下我的名字' }, 'zh-Hant': { i: '語言日：點一下我的名字' }, yue: { i: '語言日：撳一下我個名' }, ko: { i: '언어의 날: 제 이름을 눌러 보세요' } }
  };

  /* ================= Petites aides ================= */
  const { $, mk, balise, esc, toast, tone, store } = A, TAU = Math.PI * 2, COL = ['#e5293f', '#ffc83d', '#2fb36d', '#3d8bff', '#d9569a'];
  const R = (a, b) => b == null ? Math.random() * a : a + Math.random() * (b - a), pick = L => L[Math.random() * L.length | 0], borne = (v, a, b) => v < a ? a : v > b ? b : v, doux = u => u * u * (3 - 2 * u);
  const mel = L => { L = [...L]; for (let i = L.length; i-- > 1;) { const j = Math.random() * (i + 1) | 0; [L[i], L[j]] = [L[j], L[i]]; } return L; };
  const LOC = { fr: 'fr-FR', en: 'en-GB', 'zh-Hans': 'zh-CN', 'zh-Hant': 'zh-TW', yue: 'zh-HK', ko: 'ko-KR' }, nb = (x, d = 0) => Number(x).toLocaleString(LOC[A.lang()] || 'fr-FR', { maximumFractionDigits: d });
  const insec = v => typeof v === 'string' ? v.replace(/ (?=[?!:;»%])/g, '\u00a0').replace(/« /g, '«\u00a0') : typeof v === 'function' ? (...a) => insec(v(...a)) : Array.isArray(v) ? v.map(insec) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([c, x]) => [c, insec(x)])) : v,
    PRET = {}, tx = id => { const l = TX[id][A.lang()] ? A.lang() : 'fr'; return l === 'fr' ? PRET[id] || (PRET[id] = insec(TX[id].fr)) : TX[id][l]; }, /* français : espaces insécables devant « ? ! : ; » et dans les guillemets */
    commun = () => tx('commun'), an = () => String(A.paris().year), vibre = m => { try { if (navigator.vibrate) navigator.vibrate(m); } catch (e) {} };
  const svg = (w, vb, h, cls = '') => `<svg width="${w}" viewBox="${vb}" class="${cls}" aria-hidden="true">${h}</svg>`;
  /* un souvenir par moment et par année : « jg-mo-crepe », « jg-mo-oeufs »… */
  const garde = { lit: id => store.get('jg-mo-' + id), met: (id, v) => store.set('jg-mo-' + id, String(v)) };

  /* ================= La scène : une fenêtre plein écran, une toile, des éléments posés dessus ; tout s'arrête à la fermeture ================= */
  let run = 0, cours = null, tim = [], touches = null;
  const ouvert = () => $('jourPanel').classList.contains('open');
  const stop = () => { run++; tim.forEach(clearTimeout); tim = []; touches = null; };
  $('jourClose').addEventListener('click', () => { stop(); cours = null; A.closePanels(); });
  document.addEventListener('keydown', e => { if (touches && ouvert() && !e.ctrlKey && !e.metaKey && !e.altKey && !e.target.matches('input, textarea')) touches(e); });
  { let l = innerWidth, h = innerHeight, t = 0; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(() => { if (cours && ouvert() && (innerWidth !== l || Math.abs(innerHeight - h) > 160)) lance(cours); l = innerWidth; h = innerHeight; }, 250); }); }
  function ouvre(id) {
    $('toast').classList.remove('show'); if (id === 'reflexe') { A.atelier('reflexes31'); return; } if (!SCENES[id]) return;
    vus.add(id); pastille(); cours = id; $('jourPanel').dataset.s = id; const X = tx(id); $('jourTitle').textContent = typeof X.t === 'function' ? X.t(anniversaire()) : X.t; $('jourAide').textContent = X.a; A.openPanel('jourPanel'); lance(id);
  }
  function lance(id) {
    stop(); const moi = run, z = $('jourZone'); z.textContent = ''; const cv = mk('canvas'), ov = mk('div', 'jour-ov'), dit = mk('p', 'jour-dit'); dit.setAttribute('role', 'status'); z.append(cv, ov, dit);
    const W = z.clientWidth, H = z.clientHeight, d = Math.min(2, devicePixelRatio || 1), c = cv.getContext('2d'), P = [], haut = $('jourAide').getBoundingClientRect().bottom - z.getBoundingClientRect().top + 10, bas = H - Math.max(66, H * .09); cv.width = W * d; cv.height = H * d; c.scale(d, d);
    const vit = () => moi === run && ouvert(), loc = e => { const r = z.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const k = {
      W, H, c, P, haut, bas, z, Y: f => haut + f * (bas - haut),
      later: (ms, f) => { tim.push(setTimeout(() => vit() && f(), ms)); },
      ov: (h, css = '', cls = '') => { const e = mk('div', cls); e.style.cssText = 'position:absolute;' + css; balise(e, h); ov.append(e); return e; },
      bt: (h, nom, css, f, cls = '') => { const b = mk('button', cls); b.style.cssText = 'position:absolute;' + css; balise(b, h); if (nom) b.setAttribute('aria-label', nom); b.addEventListener('click', () => f(b)); ov.append(b); return b; },
      /* une forme dessinée devient un vrai bouton, au clavier aussi */
      forme: (g, nom, f) => { g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0'); g.setAttribute('aria-label', nom); g.addEventListener('click', f); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }); },
      dit: x => { dit.textContent = x; dit.classList.toggle('vu', !!x); },
      loop: f => { let l = 0, t = 0; const g = n => { if (moi !== run) return; if (!ouvert()) { stop(); cours = null; return; } const dt = Math.min(.05, l ? (n - l) / 1000 : .016); l = n; t += dt; c.clearRect(0, 0, W, H); f(dt, t); grains(c, P, dt, H); requestAnimationFrame(g); }; requestAnimationFrame(g); },
      tap: f => { z.onpointerdown = e => { if (!e.target.closest('button, input, label, [role="button"]')) f(...loc(e)); }; },
      /* glisser au doigt, à la souris ou avec les flèches */
      drag: (f, x = W / 2, y = (haut + bas) / 2) => {
        const va = (a, b, s) => { x = borne(a, 0, W); y = borne(b, 0, H); f(x, y, s); }; let on = false;
        z.onpointerdown = e => { if (e.target.closest('button')) return; on = true; try { z.setPointerCapture(e.pointerId); } catch (q) {} va(...loc(e), true); }; z.onpointermove = e => { if (on || e.pointerType === 'mouse') va(...loc(e), false); }; z.onpointerup = z.onpointercancel = () => { on = false; };
        touches = e => { const p = { ArrowLeft: [-34, 0], ArrowRight: [34, 0], ArrowUp: [0, -34], ArrowDown: [0, 34] }[e.key]; if (p) { e.preventDefault(); va(x + p[0], y + p[1], false); } };
      },
      rec: v => { const b = Math.max(+garde.lit(id) || 0, v); garde.met(id, b); return b; }, conf: (x, y, n, v) => conf(P, x, y, n, v), boum: (x, y, f, n) => boum(P, x, y, f, n), rejouer: () => k.bt(esc(commun().rejouer), '', `left:50%;bottom:${id === 'torche' ? 92 : 98}px;transform:translateX(-50%)`, () => lance(id), 'btn')
    };
    z.onpointerdown = z.onpointermove = z.onpointerup = z.onpointercancel = null; SCENES[id](k, tx(id));
  }
  const note = (f, d = .3, w = 0, ty = 'sine', v = .05) => setTimeout(() => tone(f, d, ty, v), w * 1000), gagne = () => { [523, 659, 784, 1047].forEach((f, i) => note(f, .3, i * .12, 'triangle')); vibre([18, 40, 18]); };
  /* Confettis (k : petits rectangles qui tournent) et éclats */
  const conf = (P, x, y, n = 60, v = 300) => { if (A.calme()) return; for (let i = 0; i < n; i++) { const a = R(-Math.PI, 0), q = R(.3, 1) * v; P.push({ x, y, vx: Math.cos(a) * q, vy: Math.sin(a) * q - 60, r: R(3, 6), c: pick(COL), l: R(1.4, 3), k: 1, a: R(6), va: R(-8, 8), g: 1 }); } };
  const boum = (P, x, y, f, n = 40) => { if (A.calme()) return; for (let i = 0; i < n; i++) { const a = R(TAU), v = R(40, 190); P.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: R(1.4, 3), c: f, l: R(.5, 1.2), g: .3 }); } };
  function grains(c, P, dt, H) {
    for (let i = P.length; i--;) { const p = P[i]; p.vy += 420 * p.g * dt; const f = Math.exp(-(p.k ? 1.1 : 1.6) * dt); p.vx *= f; p.vy *= f; p.x += p.vx * dt; p.y += p.vy * dt; if ((p.l -= dt) <= 0 || p.y > H + 20) { P.splice(i, 1); continue; } c.globalAlpha = Math.min(1, p.l * 1.6); c.fillStyle = p.c; if (p.k) { p.a += p.va * dt; c.save(); c.translate(p.x, p.y); c.rotate(p.a); c.scale(1, Math.cos(p.a * 2.1)); c.fillRect(-p.r, -p.r * .6, p.r * 2, p.r * 1.2); c.restore(); } else { c.beginPath(); c.arc(p.x, p.y, p.r, 0, TAU); c.fill(); } } c.globalAlpha = 1;
  }
  const dot = (c, x, y, r, f, o = 1) => { c.globalAlpha = Math.max(0, o); c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.globalAlpha = 1; };
  const encre = () => getComputedStyle($('jourPanel')).color, ecrit = (k, x, X, Y, t) => { const c = k.c; c.fillStyle = k.enc || (k.enc = encre()); c.font = `800 ${t}px "JG Sora", system-ui, sans-serif`; c.textAlign = 'center'; c.fillText(x, X, Y); };

  /* ================= Les scènes ================= */
  const FEVE = '<ellipse cx="30" cy="42" rx="22" ry="30" fill="#f7f9ff" stroke="#9fb0d8" stroke-width="3"/><path d="M30 13v26M9 40h42" stroke="#9fb0d8" stroke-width="3"/><rect x="26" y="19" width="8" height="13" rx="4" fill="#00759E"/><path d="M30 12C30 2 40 4 44 0" fill="none" stroke="#9fb0d8" stroke-width="3" stroke-linecap="round"/>';
  const COURONNE = '<path d="M4 36L1 9l15 12L32 2l16 19L63 9l-3 27Z" fill="#ffc83d" stroke="#b77f00" stroke-width="2" stroke-linejoin="round"/><circle cx="32" cy="28" r="4" fill="#e5293f"/><circle cx="16" cy="29" r="3" fill="#3d8bff"/><circle cx="48" cy="29" r="3" fill="#2fb36d"/>';
  const SCENES = {
    galette(k, X) {
      const f = R(6) | 0, S = Math.min(k.W * .82, (k.bas - k.haut) * .84, 430), p = (t, r = 100) => `${(Math.cos(t) * r).toFixed(1)} ${(Math.sin(t) * r).toFixed(1)}`;
      const part = i => { const a = i * TAU / 6, b = a + TAU / 6, bord = Array.from({ length: 4 }, (_, q) => { const u = a + (q + 1) * TAU / 24; return `Q${p(u - TAU / 48, 107)} ${p(u, 97)}`; }).join(''); return `<g class="part"><path d="M0 0L${p(a, 97)}${bord}Z" fill="#dd9433"/><path d="M0 0L${p(a, 84)}A84 84 0 0 1 ${p(b, 84)}Z" fill="#f0b14e"/><path d="M0 0L${p(a, 40)}A40 40 0 0 1 ${p(b, 40)}Z" fill="#f7c66c"/>${[0, 1, 2, 3].map(q => { const u = a + q * TAU / 24; return `<path d="M${p(u + .5, 9)}Q${p(u + .42, 52)} ${p(u, 88)}" stroke="#b56d18" stroke-width="3" fill="none" stroke-linecap="round"/>`; }).join('')}</g>`; };
      const e = k.ov(svg(S, '-108 -108 216 216', '<circle r="107" fill="#f3f5fb" stroke="#c9d2ea" stroke-width="2"/><circle r="98" fill="#e6eaf6"/>' + [0, 1, 2, 3, 4, 5].map(part).join(''), 'plat'), `left:${(k.W - S) / 2}px;top:${k.Y(.5) - S / 2}px`); e.firstChild.removeAttribute('aria-hidden');
      e.querySelectorAll('.part').forEach((g, i) => k.forme(g, X.part(i + 1), () => { if (g.classList.contains('prise')) return; const a = (i + .5) * TAU / 6; g.style.transform = `translate(${(Math.cos(a) * 60).toFixed(0)}px,${(Math.sin(a) * 60).toFixed(0)}px)`; g.classList.add('prise'); g.setAttribute('tabindex', '-1'); note(300 + i * 30, .1, 0, 'triangle');
        if (i !== f) { k.dit(X.rien); return; } k.dit(''); garde.met('couronne', an()); k.later(520, () => { e.remove(); const l = Math.min(170, k.W * .4); k.ov(svg(l, '0 0 64 40', COURONNE, 'mo-pop'), `left:${(k.W - l) / 2}px;top:${k.Y(.2)}px`); k.ov(svg(l * .62, '0 0 60 76', FEVE, 'mo-pop'), `left:${k.W / 2 - l * .31}px;top:${k.Y(.2) + l * .74}px`); k.conf(k.W / 2, k.Y(.4), 130, 460); gagne(); k.dit(X.oui); surPhoto(); k.rejouer(); }); }));
      k.loop(() => {});
    },
    zero(k, X) {
      let ailleurs = 0; try { ailleurs = new Set(performance.getEntriesByType('resource').map(r => new URL(r.name, location.href).origin).filter(o => o !== location.origin && o !== 'null')).size; } catch (e) {}
      const tiers = [...document.querySelectorAll('script[src], iframe')].filter(s => s.src && new URL(s.src, location.href).origin !== location.origin).length, N = [document.cookie ? document.cookie.split(';').length : 0, ailleurs, tiers, tiers], l = Math.min(150, k.W * .36, (k.bas - k.haut) * .34); let n = 0;
      const go = () => { if (n > 3) return; const r = mk('li'); r.append(mk('b', '', nb(N[n])), mk('span', '', X.l[n])); li.append(r); note(440 + n * 80, .1, 0, 'triangle'); if (++n < 4) return; b.classList.add('ferme'); b.disabled = true; k.later(380, () => { note(520, .12, .06, 'square', .03); k.boum(k.W / 2, k.Y(.07) + l * .6, '#00a3d9', 60); k.dit(X.f); }); };
      const b = k.bt(svg(l, '0 0 150 170', '<path class="anse" d="M40 82V52a35 35 0 0 1 70 0v30" fill="none" stroke="#7f8bc4" stroke-width="15"/><rect x="18" y="76" width="114" height="88" rx="16" fill="#00759E"/><path d="M75 76h41a16 16 0 0 1 16 16v56a16 16 0 0 1-16 16H75Z" fill="#005f80"/><circle cx="75" cy="113" r="11" fill="#fff"/><path d="M70 116h10l4 24H66Z" fill="#fff"/>'), X.b, `left:${(k.W - l) / 2}px;top:${k.Y(.07)}px`, go, 'cadenas'), z = k.ov('<ol class="mo-liste"></ol>', `left:50%;transform:translateX(-50%);top:${k.Y(.07) + l * 1.24}px;width:min(86%,24rem)`), li = z.firstChild; k.loop(() => {});
    },
    crepe(k) {
      const { W, H, c } = k, e = W < 600 ? 1 : 1.35, Y = k.bas - 26; let px = W / 2, tx0 = px, x = px, y = Y - 12, vy = -560, vx = 0, a = 0, va = 7, n = 0, best = k.rec(0); k.drag(u => { tx0 = u; }, W / 2);
      k.loop(dt => { px += (tx0 - px) * Math.min(1, dt * 14); vy += 900 * dt; y += vy * dt; x += vx * dt; a += va * dt; if (x < 40 || x > W - 40) { vx *= -1; x = borne(x, 40, W - 40); }
        if (vy > 0 && y > Y - 8 && y < Y + 34 && Math.abs(x - px) < 66 * e) { n++; best = k.rec(n); y = Y - 8; vy = -Math.min(Math.sqrt(1800 * (Y - k.haut)), 540 + n * 26); vx = R(-60, 60) * Math.min(3, 1 + n * .18); va = (Math.random() < .5 ? -1 : 1) * R(6, 9); note(330 + Math.min(n, 30) * 22, .12, 0, 'triangle', .06); if (n % 10 === 0) k.conf(x, y, 40, 300); }
        if (y > H + 40) { n = 0; x = px; y = Y - 10; vy = -560; vx = 0; }
        ecrit(k, String(n), W / 2, k.haut + 46, 44); ecrit(k, commun().record(best), W / 2, k.haut + 74, 15);
        c.save(); c.translate(px, Y); c.scale(e, e); c.fillStyle = '#2b2f3a'; c.beginPath(); c.roundRect(52, 2, 110, 12, 6); c.fill(); c.beginPath(); c.ellipse(0, 6, 66, 15, 0, 0, TAU); c.fill(); c.fillStyle = '#5a6072'; c.beginPath(); c.ellipse(0, 2, 58, 9, 0, 0, TAU); c.fill(); c.restore();
        const h = Math.abs(Math.cos(a)) * 11 + 3; c.save(); c.translate(x, y); c.rotate(Math.sin(a * .5) * .18); c.scale(e, e); c.fillStyle = Math.cos(a) > 0 ? '#f2c063' : '#e0a040'; c.beginPath(); c.ellipse(0, 0, 50, h, 0, 0, TAU); c.fill(); c.fillStyle = '#b9771f'; for (const [i, j, r] of [[-24, 0, 5], [6, 2, 7], [27, -1, 4], [-6, -3, 3]]) { c.beginPath(); c.ellipse(i, j * h / 10, r, r * h / 14, 0, 0, TAU); c.fill(); } c.restore(); });
    },
    enveloppes(k, X) {
      const V = ['新年快乐', '新年快樂', '새해 복 많이 받으세요'], LG = ['zh-Hans', 'zh-Hant', 'ko'], l = Math.min(150, k.W * .27, (k.bas - k.haut) * .36), z = k.ov('', `left:12px;right:12px;top:${k.Y(.04)}px;text-align:center`, 'mo-voeu');
      V.forEach((v, i) => { const x = k.W / 2 + (i - 1) * (l + k.W * .035), b = k.bt(svg(l, '0 0 100 150', '<rect width="100" height="150" rx="9" fill="#d3202f"/><path d="M50 0h41a9 9 0 0 1 9 9v132a9 9 0 0 1-9 9H50Z" fill="#b51727"/><path class="rabat" d="M0 9a9 9 0 0 1 9-9h82a9 9 0 0 1 9 9v16Q50 74 0 25Z" fill="#ef4757"/><circle cx="50" cy="60" r="15" fill="#ffc83d"/><path d="M50 50l3.6 6.6 7.4 1.4-5.2 5.4 1 7.4-6.8-3.2-6.8 3.2 1-7.4-5.2-5.4 7.4-1.4Z" fill="#b77f00"/>'), X.e(i + 1), `left:${x - l / 2}px;top:${k.Y(.42)}px;animation-delay:${-i * .7}s`, () => { b.classList.add('ouverte'); k.conf(x, k.Y(.45), 46, 320); [659, 784, 988].forEach((f, j) => note(f, .22, j * .08, 'triangle')); z.textContent = ''; const m = mk('b', '', v); m.lang = LG[i]; z.append(m, mk('span', '', X.v[i])); }, 'enveloppe'); });
      k.loop(() => {});
    },
    menage(k, X) {
      const { W, H, c } = k, n0 = W < 600 ? 16 : 26, bx = W / 2, by = k.bas - 10; let F = [], mo = 0, A0 = null, bx0 = W / 2, by0 = k.Y(.1), fini = 0;
      const neuf = () => { F = Array.from({ length: n0 }, () => ({ x: R(34, W - 34), y: R(k.haut + 40, k.haut + (k.bas - k.haut) * .66), vx: 0, vy: 0, a: R(-.5, .5), c: pick(['#3d8bff', '#ff9a3c', '#2fb36d', '#d9569a']), m: R(8, 240) | 0 })); mo = 0; fini = 0; }; neuf();
      k.drag((x, y, s) => { bx0 = x; by0 = y; if (s || !A0) { A0 = [x, y]; if (!F.length && s) neuf(); return; } const dx = x - A0[0], dy = y - A0[1]; A0 = [x, y]; F.forEach(f => { if (Math.hypot(f.x - x, f.y - y) < 56) { f.vx += dx * 11; f.vy += dy * 11; } }); }, bx0, by0);
      k.loop(dt => { c.fillStyle = '#5a659c'; c.beginPath(); c.moveTo(bx - 44, by - 34); c.lineTo(bx + 44, by - 34); c.lineTo(bx + 34, by + 44); c.lineTo(bx - 34, by + 44); c.fill(); c.fillStyle = '#414b80'; c.beginPath(); c.roundRect(bx - 52, by - 47, 104, 13, 5); c.fill(); c.strokeStyle = '#8d98cf'; c.lineWidth = 4; c.lineCap = 'round'; for (const i of [-17, 0, 17]) { c.beginPath(); c.moveTo(bx + i, by - 20); c.lineTo(bx + i * .8, by + 30); c.stroke(); }
        F = F.filter(f => { f.vx *= Math.exp(-3.5 * dt); f.vy *= Math.exp(-3.5 * dt); f.x = borne(f.x + f.vx * dt, 20, W - 20); f.y = borne(f.y + f.vy * dt, k.haut + 30, H - 24); f.a += f.vx * dt * .01; if (Math.abs(f.x - bx) < 54 && f.y > by - 56) { mo += f.m; note(260 + mo % 300, .07, 0, 'triangle', .04); if (F.length === 1) { k.conf(bx, by - 40, 110, 420); gagne(); } return false; } c.save(); c.translate(f.x, f.y); c.rotate(f.a); c.fillStyle = '#fff'; c.strokeStyle = f.c; c.lineWidth = 2.6; c.beginPath(); c.moveTo(-14, -18); c.lineTo(6, -18); c.lineTo(15, -9); c.lineTo(15, 19); c.lineTo(-14, 19); c.closePath(); c.fill(); c.stroke(); c.fillStyle = f.c; c.fillRect(-8, -3, 16, 3); c.fillRect(-8, 4, 16, 3); c.fillRect(-8, 11, 10, 3); c.restore(); return true; });
        c.save(); c.translate(bx0, by0); c.rotate(-.5); c.fillStyle = '#b98546'; c.fillRect(-3, -74, 6, 62); c.fillStyle = '#e39a1f'; c.beginPath(); c.moveTo(-10, -14); c.lineTo(10, -14); c.lineTo(22, 14); c.lineTo(-22, 14); c.fill(); c.strokeStyle = '#9c5f10'; c.lineWidth = 2; for (const i of [-12, -4, 4, 12]) { c.beginPath(); c.moveTo(i * .6, -10); c.lineTo(i, 12); c.stroke(); } c.restore();
        ecrit(k, X.n(nb(mo)), W / 2, k.haut + 26, 20); if (!F.length && !fini) { fini = 1; k.dit(X.f); } if (F.length && fini) { fini = 0; k.dit(''); } });
    },
    heure(k, X) {
      let ete = quelleHeure()[0], u = 0; const { W, c } = k, r = Math.min(W * .34, (k.bas - k.haut) * .34), x = W / 2, y = k.haut + r + 16, z = k.ov('', `left:12px;right:12px;top:${y + r + 22}px;text-align:center`, 'mo-voeu petit'), va = () => { u = 0; z.textContent = ''; [880, 988, 1175].forEach((f, i) => note(f, .1, i * .1, 'square', .02)); };
      k.tap(() => { ete = !ete; va(); }); touches = e => { if (e.key === ' ' || e.key === 'Enter') { if (e.target.closest('button')) return; e.preventDefault(); ete = !ete; va(); } }; va(); const clair = A.clair();
      k.loop(dt => { u = Math.min(1, u + dt / 2.6); const h = ete ? 2 + doux(u) : 3 - doux(u), D = k.enc || (k.enc = encre()); c.lineCap = 'round'; c.fillStyle = clair ? '#fff' : '#141d45'; c.strokeStyle = '#00759E'; c.lineWidth = 9; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.stroke(); c.strokeStyle = D; for (let i = 0; i < 12; i++) { const a = i * TAU / 12, q = i % 3 ? .87 : .8; c.lineWidth = i % 3 ? 3 : 6; c.beginPath(); c.moveTo(x + Math.cos(a) * r * q, y + Math.sin(a) * r * q); c.lineTo(x + Math.cos(a) * r * .92, y + Math.sin(a) * r * .92); c.stroke(); }
        const m = (h % 1) * TAU - TAU / 4, p = h / 12 * TAU - TAU / 4; c.lineWidth = 9; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(p) * r * .5, y + Math.sin(p) * r * .5); c.stroke(); c.lineWidth = 5; c.strokeStyle = '#e5293f'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(m) * r * .74, y + Math.sin(m) * r * .74); c.stroke(); dot(c, x, y, 8, '#e5293f');
        const mn = Math.floor((h % 1) * 60 + .001); ecrit(k, `0${Math.floor(h + .0001)}:${String(mn % 60).padStart(2, 0)}`, x, y + r * .5, Math.max(16, r * .17)); if (u === 1 && !z.firstChild) { const T = ete ? X.ete : X.hiver; z.append(mk('b', '', T[0]), mk('span', '', T[1])); note(1319, .4, 0, 'sine', .04); } });
    },
    copies(k, X) {
      const D = ['<rect x="6" y="10" width="68" height="44" rx="5" fill="none" stroke="currentColor" stroke-width="5"/><path d="M26 68h28M40 55v12" stroke="currentColor" stroke-width="5"/>', '<rect x="14" y="8" width="52" height="64" rx="8" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="40" cy="34" r="13" fill="none" stroke="currentColor" stroke-width="5"/><path d="M26 60h12" stroke="currentColor" stroke-width="5"/>', '<path d="M22 62a16 16 0 0 1-2-32 22 22 0 0 1 42-4 17 17 0 0 1 0 36Z" fill="none" stroke="currentColor" stroke-width="5"/>'], S = new Set(), l = Math.min(150, (k.W - 48) / 3), g = k.ov('', `left:0;right:0;top:${k.Y(.16)}px;height:${l * 1.05}px`); let eau = 0;
      X.l.forEach((n, i) => { const b = k.bt(svg(l * .36, '0 0 80 80', D[i]) + `<span>${esc(n)}</span>`, '', `left:${k.W / 2 + (i - 1) * (l + 8) - l / 2}px;top:0;width:${l}px;height:${l * 1.05}px`, () => { if (eau) return; S.has(i) ? S.delete(i) : S.add(i); b.setAttribute('aria-pressed', String(S.has(i))); note(S.has(i) ? 660 : 440, .08, 0, 'triangle'); k.dit(X.n(S.size)); }, 'mo-carte'); b.setAttribute('aria-pressed', 'false'); g.append(b); });
      const f = k.ov('', 'left:0;right:0;bottom:0;height:0', 'mo-eau'); f.setAttribute('aria-hidden', 'true');
      k.bt(esc(X.b), '', `left:50%;transform:translateX(-50%);top:${k.Y(.16) + l * 1.05 + 22}px`, () => { if (eau) return; if (!S.size) { k.dit(X.vide); return; } eau = 1; k.dit(''); f.style.opacity = '1'; f.style.height = k.H - k.Y(.02) + 'px'; for (let i = 0; i < 8; i++) note(160 + R(60), .25, i * .18, 'sine', .03); k.later(1900, () => { const ok = S.has(2); g.querySelectorAll('.mo-carte').forEach((b, i) => b.classList.toggle('noye', S.has(i) && i !== 2)); f.style.opacity = '0'; k.later(700, () => { f.style.height = '0'; eau = 0; g.querySelectorAll('.noye').forEach(b => b.classList.remove('noye')); }); k.dit(ok ? `${X.ok} ${S.size === 3 ? X.tout : X.plus}` : X.non); if (ok && S.size === 3) { k.conf(k.W / 2, k.Y(.3), 90, 380); gagne(); } else note(ok ? 784 : 180, .4, 0, ok ? 'triangle' : 'sawtooth', .03); }); }, 'btn');
      k.loop(() => {});
    },
    coffre(k, X) {
      const id = 'moMdp', l = Math.min(290, k.W * .72, (k.bas - k.haut) * .5), z = k.ov('', `left:${(k.W - l) / 2}px;top:${k.Y(.02)}px`), fo = k.ov(`<label for="${id}">${esc(X.x)}</label><input id="${id}" value="${esc(X.d)}" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="64"><button type="button" class="btn-ghost">${esc(X.p)}</button>`, `left:50%;transform:translateX(-50%);top:${k.Y(.02) + l * .98}px;width:min(88%,24rem)`, 'mo-champ'), i = fo.querySelector('input'); let av = -1;
      const f = () => { const s = i.value, j = (/[a-zà-ÿ]/.test(s) ? 26 : 0) + (/[A-Z]/.test(s) ? 26 : 0) + (/\d/.test(s) ? 10 : 0) + (/[^A-Za-z0-9à-ÿ]/.test(s) ? 33 : 0), b = s.length * Math.log2(j || 1), n = Math.min(8, b / 11 | 0), col = ['#c21d3b', '#c21d3b', '#c2571a', '#c2571a', '#b8860b', '#4b8a1f', '#17794c', '#17794c', '#0a7a4f'][n];
        z.textContent = ''; balise(z, svg(l, '0 0 200 190', `<rect x="2" y="2" width="196" height="186" rx="22" fill="#4a5479"/><rect x="14" y="14" width="172" height="162" rx="14" fill="#7a86b4"/>${Array.from({ length: 8 }, (_, q) => { const a = q * TAU / 8, x = 100 + Math.cos(a) * 62, y = 95 + Math.sin(a) * 62; return `<rect x="${(x - 13).toFixed(1)}" y="${(y - 7).toFixed(1)}" width="${q < n ? 30 : 15}" height="14" rx="5" fill="${q < n ? col : '#59648f'}" transform="rotate(${q * 45} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; }).join('')}<circle cx="100" cy="95" r="50" fill="#dfe5f7"/><g transform="rotate(${s.length * 24} 100 95)"><circle cx="100" cy="95" r="31" fill="none" stroke="#4a5479" stroke-width="8"/><path d="M100 60v70M65 95h70" stroke="#4a5479" stroke-width="8"/></g><circle cx="100" cy="95" r="13" fill="${col}"/>`));
        const sec = Math.pow(2, b - 1) / 1e10, U = X.u, e = (v, u) => `${nb(Math.max(2, v))}${A.lang() === 'ko' ? '' : ' '}${u}`, T = sec < 1 ? U[0] : sec < 5400 ? e(sec / 60, U[1]) : sec < 1.3e5 ? e(sec / 3600, U[2]) : sec < 6.3e7 ? e(sec / 86400, U[3]) : sec < 3.15e13 ? e(sec / 3.15e7, U[4]) : U[5], connu = /^(soleil|azerty|motdepasse|123456|password|sunshine|qwerty|woaini|sarang|iloveyou|jetaime|doudou|bonjour)/i.test(s);
        k.dit(`${X.n(n)}. ${X.s} ${T}.${connu ? ' ' + X.c : ''}`); if (n !== av) { if (av >= 0) note(300 + n * 70, .09, 0, 'square', .025); av = n; } };
      i.addEventListener('input', f); fo.querySelector('button').addEventListener('click', () => { i.value = X.px; f(); }); f();
    },
    eclipse(k, X) {
      /* Position de la Lune vue de Paris, en rayons de Soleil (droite, haut), u minutes après 10 h 01 : courbes tirées des éphémérides */
      const lune = u => [1.616 + u * (-.01398 + u * (1.263e-5 - u * 2.502e-7)), 1.281 + u * (-.0289 + u * (2.545e-7 + u * 1.353e-7))], RL = 1.0752, { W, H, c } = k, r = Math.min(W * .24, (k.bas - k.haut) * .24), x = W / 2, y = k.Y(.4);
      const m0 = () => { const p = A.paris(); return p.year === 2027 && p.month === 8 && p.day === 2 ? p.hour * 60 + p.minute + p.second / 60 - 601 : -1; }, vif = () => { const m = m0(); return m >= 0 && m <= 124; }; let u = 4, auto = 1;
      const e = k.ov(`<p class="mo-heure" aria-hidden="true"></p><label for="moEc">${esc(X.g)}</label><input id="moEc" type="range" min="0" max="124" value="4">`, `left:50%;transform:translateX(-50%);bottom:${H - k.bas}px;width:min(86%,30rem);color:#fff`, 'mo-champ'), p = e.querySelector('p'), i = e.querySelector('input'); i.addEventListener('input', () => { u = +i.value; auto = 0; });
      k.loop(dt => { if (auto) { if (vif()) u = m0(); else { u += dt * 14; if (u > 124) u = 0; } i.value = String(u | 0); } const [dx, dy] = lune(u), s = Math.hypot(dx, dy), t = s < 1 + RL, a = t ? Math.acos(borne((s * s + 1 - RL * RL) / (2 * s), -1, 1)) : 0, b = t ? Math.acos(borne((s * s + RL * RL - 1) / (2 * s * RL), -1, 1)) : 0, aire = t ? (a - Math.sin(2 * a) / 2 + RL * RL * (b - Math.sin(2 * b) / 2)) / Math.PI : 0;
        const n = 60 - aire * 40, g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `hsl(214 62% ${n - 22}%)`); g.addColorStop(1, `hsl(206 66% ${n - 8}%)`); c.fillStyle = g; c.fillRect(0, 0, W, H); const h = c.createRadialGradient(x, y, r * .9, x, y, r * 2.4); h.addColorStop(0, 'rgba(255,244,194,.65)'); h.addColorStop(1, 'rgba(255,244,194,0)'); c.fillStyle = h; c.fillRect(0, 0, W, H); dot(c, x, y, r, '#ffd84a'); c.save(); c.beginPath(); c.arc(x, y, r + 1, 0, TAU); c.clip(); dot(c, x + dx * r, y - dy * r, RL * r, `hsl(212 46% ${n - 20}%)`); c.restore();
        const M = 601 + Math.round(u), v = `${X.h(M / 60 | 0, M % 60)} · ${X.c(Math.round(aire * 100))}`; if (p.textContent !== v) { p.textContent = v; i.setAttribute('aria-valuetext', v); } });
      if (vif()) k.dit(X.d);
    },
    gateau(k, X) {
      const n = Math.min(12, anniversaire()), l = Math.min(340, k.W * .78, (k.bas - k.haut) * .72), e = l / 250, x0 = (k.W - l) / 2, y0 = k.bas - l * .86, { c } = k; let allume = 1, souffle = 0;
      const ca = k.ov(svg(l, '0 0 250 210', '<ellipse cx="125" cy="196" rx="120" ry="13" fill="#c9d4f0"/><rect x="28" y="112" width="194" height="80" rx="12" fill="#ff9fc0"/><rect x="58" y="60" width="134" height="60" rx="12" fill="#fff2d6"/><path d="M28 124a12 12 0 0 1 12-12h170a12 12 0 0 1 12 12v12q-12 18-24 0-12 18-24 0-12 18-24 0-12 18-25 0-12 18-24 0-12 18-24 0-12 18-24 0-13 18-25 0Z" fill="#fff"/><path d="M58 72a12 12 0 0 1 12-12h110a12 12 0 0 1 12 12v8q-11 15-22 0-11 15-23 0-11 15-22 0-11 15-22 0-11 15-23 0-11 15-22 0Z" fill="#7cc4ff"/><g fill="#e8467c"><circle cx="56" cy="168" r="6"/><circle cx="102" cy="168" r="6"/><circle cx="148" cy="168" r="6"/><circle cx="194" cy="168" r="6"/></g><path d="M176 60h4a12 12 0 0 1 12 12v48h-20V60ZM206 112h4a12 12 0 0 1 12 12v56a12 12 0 0 1-12 12h-6Z" fill="#000" class="ombre"/>'), `left:${x0}px;top:${y0}px`), B = Array.from({ length: n }, (_, i) => x0 + (125 + (i - (n - 1) / 2) * Math.min(22, 116 / n)) * e);
      const va = () => { if (!allume) { allume = 1; b.textContent = X.b; z.textContent = ''; note(660, .2); return; } allume = 0; souffle = 1; b.textContent = X.r; const S = window.JG_AN || {}; z.append(mk('b', '', X.f)); if (S.v) z.append(mk('span', '', X.c(S.v, S.m))); for (const X0 of B) for (let i = 0; i < 9; i++) k.P.push({ x: X0 + R(-4, 4), y: y0 + 14 * e, vx: R(-14, 14), vy: R(-60, -20), r: R(5, 10), c: 'rgba(150,164,205,.45)', l: R(1, 2), g: -.1 }); k.later(300, () => { k.conf(k.W / 2, y0 + 40, 130, 460); gagne(); }); };
      const z = k.ov('', `left:12px;right:12px;top:${k.Y(.0)}px;text-align:center`, 'mo-voeu petit'), b = k.bt(esc(X.b), '', `left:50%;transform:translateX(-50%);bottom:${Math.max(14, (k.H - k.bas - 48) / 2)}px`, va, 'btn'); ca.firstChild.style.cursor = 'pointer'; k.tap(va);
      k.loop((dt, t) => { for (const x of B) { c.fillStyle = '#fff'; c.strokeStyle = '#b9c6e6'; c.lineWidth = 1.2; c.beginPath(); c.roundRect(x - 5 * e, y0 + 22 * e, 10 * e, 40 * e, 3); c.fill(); c.stroke(); c.strokeStyle = '#e5293f'; c.lineWidth = 3.4 * e; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(x - 5 * e, y0 + (36 + i * 10) * e); c.lineTo(x + 5 * e, y0 + (30 + i * 10) * e); c.stroke(); } if (!allume) continue; const s = 1 + Math.sin(t * 13 + x) * .07, v = Math.sin(t * 7 + x) * 2; dot(c, x, y0 + 8 * e, 30 * e, '#ffd23f', .2); c.fillStyle = '#ff9a2e'; c.beginPath(); c.moveTo(x + v, y0 - 14 * s * e); c.quadraticCurveTo(x + 10 * e, y0 + 8 * e, x, y0 + 21 * e); c.quadraticCurveTo(x - 10 * e, y0 + 8 * e, x + v, y0 - 14 * s * e); c.fill(); c.fillStyle = '#ffe98a'; c.beginPath(); c.ellipse(x, y0 + 12 * e, 3.4 * e, 7 * e, 0, 0, TAU); c.fill(); } if (souffle) souffle = 0; });
    },
    torche(k, X) {
      /* Le vrai site reste derrière : seule la lampe l'éclaire */
      const { W, H, c } = k, C = [[.16, .3], [.84, .52], [.28, .86]].map(([x, y]) => ({ x: x * W, y: y * H, v: 0 })), Y = Array.from({ length: W < 600 ? 5 : 9 }, () => ({ x: R(40, W - 40), y: R(90, H - 70), t: R(6) })); let x0 = W / 2, y0 = H * .45, n = 0, jour = 0; k.drag((x, y) => { x0 = x; y0 = y; }, x0, y0);
      const cit = (x, y, r, on) => { c.fillStyle = on ? '#ff8a1f' : '#b85a12'; for (const [d, w] of [[-.55, .5], [.55, .5], [0, .62]]) { c.beginPath(); c.ellipse(x + d * r, y, r * w, r * .74, 0, 0, TAU); c.fill(); } c.fillStyle = '#3e7a35'; c.fillRect(x - 3, y - r * .98, 7, r * .3); c.fillStyle = on ? '#ffe14d' : '#3a1a05'; for (const d of [-1, 1]) { c.beginPath(); c.moveTo(x + d * r * .42, y - r * .34); c.lineTo(x + d * r * .62, y - r * .02); c.lineTo(x + d * r * .18, y - r * .02); c.fill(); } c.beginPath(); c.moveTo(x - r * .58, y + r * .16); c.lineTo(x - r * .3, y + r * .28); c.lineTo(x - r * .12, y + r * .16); c.lineTo(x + r * .12, y + r * .3); c.lineTo(x + r * .3, y + r * .16); c.lineTo(x + r * .58, y + r * .2); c.quadraticCurveTo(x, y + r * .78, x - r * .58, y + r * .16); c.fill(); };
      k.loop((dt, t) => { C.forEach(q => cit(q.x, q.y, 27, q.v)); if (n === 3) jour = Math.min(1, jour + dt * .7); const r = (W < 600 ? 96 : 140) + Math.sin(t * 13) * 2 + jour * Math.max(W, H), g = c.createRadialGradient(x0, y0, r * .35, x0, y0, r); g.addColorStop(0, 'rgba(4,6,16,0)'); g.addColorStop(1, `rgba(4,6,16,${(.96 * (1 - jour)).toFixed(3)})`); c.fillStyle = g; c.fillRect(0, 0, W, H);
        if (jour < 1) Y.forEach(e => { if (Math.hypot(e.x - x0, e.y - y0) < r + 20 || Math.abs(Math.sin(t * .7 + e.t)) < .12) return; for (const d of [-8, 8]) { c.globalAlpha = 1 - jour; c.fillStyle = '#ffe14d'; c.beginPath(); c.ellipse(e.x + d, e.y, 5, 3.4, d > 0 ? -.3 : .3, 0, TAU); c.fill(); dot(c, e.x + d, e.y, 1.7, '#120a02', 1 - jour); } c.globalAlpha = 1; });
        C.forEach(q => { if (!q.v && t > .6 && Math.hypot(q.x - x0, q.y - y0) < 46) { q.v = 1; n++; note(300 + n * 120, .3, 0, 'triangle', .07); vibre(20); k.dit(n < 3 ? X.n(n) : X.f); if (n === 3) { gagne(); k.conf(W / 2, H * .4, 90, 400); k.later(1500, () => k.rejouer()); } } if (q.v) { const h = c.createRadialGradient(q.x, q.y, 6, q.x, q.y, 74); h.addColorStop(0, 'rgba(255,170,60,.42)'); h.addColorStop(1, 'rgba(255,170,60,0)'); c.fillStyle = h; c.fillRect(q.x - 74, q.y - 74, 148, 148); cit(q.x, q.y, 27, 1); } }); });
    },
    promo(k, X) {
      let i = 0, s = 0; const e = k.ov('', `left:50%;transform:translateX(-50%);top:${k.Y(.02)}px;width:min(92%,32rem);max-height:${k.bas - k.Y(.02)}px;overflow:auto`, 'pan mo-quiz'), f = () => { e.textContent = ''; if (i === X.q.length) { const p = mk('p', 'res'); p.append(mk('b', '', X.f(s))); e.append(p); const b = mk('button', 'suite', commun().rejouer); b.addEventListener('click', () => { i = s = 0; f(); }); e.append(b); if (s === 3) { k.conf(k.W / 2, k.Y(.2), 100, 420); gagne(); } return; }
        const [q, r, ex] = X.q[i]; e.append(mk('p', 'mo-q', `${i + 1}/3. ${q}`)); let vu = 0; mel(r.map((x, j) => [x, j])).forEach(([x, j]) => { const b = mk('button', '', x); if (!j) b.dataset.b = '1'; b.addEventListener('click', () => { if (vu) return; vu = 1; const ok = !j; b.className = ok ? 'bon' : 'non'; if (ok) { s++; note(880, .12, 0, 'triangle'); } else { note(196, .25, 0, 'sawtooth', .03); e.querySelector('[data-b]').className = 'bon'; } const p = mk('div', 'res', `${ok ? X.oui : X.non} ${ex}`); p.setAttribute('role', 'status'); const n = mk('button', 'suite', i + 1 < X.q.length ? X.s : X.r); n.addEventListener('click', () => { i++; f(); }); e.append(p, n); n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest' }); }); e.append(b); }); }; f(); k.loop(() => {});
    }
  };
  /* Nombre d'anniversaires : le premier code du site date du 28 octobre 2026 */
  const anniversaire = () => { const p = A.paris(); return Math.max(1, p.year - 2026 - (p.month * 100 + p.day < 1028 ? 1 : 0)); };
  /* [heure d'été ?, la veille ?] selon la date de Paris */
  const quelleHeure = () => { const p = A.paris(); return [p.month < 7, new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay() === 6]; };

  /* ================= Sur l'accueil : la pastille du jour et les surprises qui se jouent toutes seules ================= */
  const ICONES = { galette: '👑', zero: '🔒', crepe: '🥞', enveloppes: '🧧', menage: '🧹', heure: '🕰️', copies: '💾', coffre: '🔑', eclipse: '🌘', gateau: '🎂', torche: '🔦', promo: '🏷️', reflexe: '🔐' };
  const vus = new Set(), hote = document.querySelector('main'), cadre = $('bootlog'); let duJour = [], pin = null, tour = 0;
  const invite = id => { const x = tx(id).i; return typeof x === 'function' ? x(...quelleHeure()) : x; }, dans = r => { const m = hote.getBoundingClientRect(); return [r.left - m.left, r.top - m.top]; };
  /* Une pastille au bord du cadre : elle ouvre la scène du jour, puis propose la suivante s'il y en a plusieurs. Elle ne déplace rien dans la page. */
  function pastille() {
    const L = duJour.filter(x => ICONES[x]); if (!L.length || !A.decor()) { if (pin) { pin.remove(); pin = null; } return; }
    const id = L.find(x => !vus.has(x)) || L[tour++ % L.length];
    if (!pin) { pin = mk('button', 'fete-pin'); pin.append(mk('span')); pin.addEventListener('click', () => ouvre(pin.dataset.m)); hote.append(pin); }
    pin.dataset.m = id; pin.firstChild.textContent = ICONES[id]; pin.setAttribute('aria-label', invite(id)); pin.setAttribute('aria-haspopup', 'dialog'); pin.title = invite(id); placer();
  }
  function placer() {
    if (pin) { const r = cadre.getBoundingClientRect(), l = pin.offsetWidth || 48, m = hote.getBoundingClientRect(); if (r.width) { const [x, y] = dans(r); pin.style.left = Math.min(x + r.width - l / 2, m.width - l - 4) + 'px'; pin.style.top = (innerWidth < 600 ? y + r.height * .37 - l / 2 : y - l / 2) + 'px'; } else { pin.style.left = m.width - l - 12 + 'px'; pin.style.top = '76px'; } }
    placePhoto();
  }
  /* Sur la photo : la couronne de celui qui a trouvé la fève, ou le loup du Mardi gras */
  const LOUP = '<path d="M4 22C2 6 30 2 60 16 90 2 118 6 116 22c-2 22-26 36-42 22-7-6-21-6-28 0C30 58 6 44 4 22Z" fill="#7c3aed"/><path d="M60 16C90 2 118 6 116 22c-2 22-26 36-42 22-4-3-9-4.5-14-4.5Z" fill="#5b21b6"/><ellipse cx="35" cy="26" rx="14" ry="8.5" fill="#1b1033"/><ellipse cx="85" cy="26" rx="14" ry="8.5" fill="#1b1033"/><g fill="#ffc83d"><circle cx="60" cy="19" r="5"/><circle cx="17" cy="14" r="3"/><circle cx="103" cy="14" r="3"/><circle cx="35" cy="42" r="2.6"/><circle cx="85" cy="42" r="2.6"/></g><path d="M60 14C50-14 34-20 22-18 36-10 42 0 48 12ZM62 13c4-26 20-36 34-36C82-12 78 0 72 11Z" fill="#e5293f"/><path d="M60 13c-2-22 0-34 8-42 0 16 2 28 0 42Z" fill="#ffc83d"/>';
  let photo = null;
  function surPhoto() {
    const q = duJour.includes('masque') ? 'loup' : garde.lit('couronne') === an() && duJour.includes('galette') ? 'couronne' : null; if (photo) { photo.remove(); photo = null; } if (!q || !A.decor()) return;
    photo = mk('div', 'sur-photo ' + q); balise(photo, q === 'loup' ? svg('100%', '0 0 120 62', LOUP) : svg('100%', '0 0 64 40', COURONNE)); hote.append(photo); placePhoto();
  }
  function placePhoto() { if (!photo) return; const r = $('heroPhoto').getBoundingClientRect(); photo.hidden = !r.width; const [x, y] = dans(r), l = photo.classList.contains('loup'); photo.style.width = r.width * (l ? 1.36 : 1.2) + 'px'; photo.style.left = x - r.width * (l ? .18 : .1) + 'px'; photo.style.top = y + r.width * (l ? .16 : -.52) + 'px'; }
  addEventListener('resize', () => { placer(); setTimeout(placer, 400); }); if (window.ResizeObserver) { const o = new ResizeObserver(placer); o.observe(cadre); o.observe($('domain')); }
  /* le bouton du haut et l'option « Décor de saison » retirent aussi la pastille */
  for (const [id, e] of [['snowBtn', 'click'], ['fxSeason', 'change'], ['a11yResetAll', 'click']]) $(id).addEventListener(e, () => setTimeout(() => { pastille(); surPhoto(); if (!A.decor()) document.querySelectorAll('.oeuf').forEach(o => o.remove()); }, 60));

  /* Une toile de passage au-dessus de la page, jamais cliquable, retirée quand tout est retombé */
  let ciel = null;
  function toile() {
    if (ciel) return ciel; const c = mk('canvas', 'fete-toile'), x = c.getContext('2d'), d = Math.min(2, devicePixelRatio || 1), W = innerWidth, H = innerHeight; c.setAttribute('aria-hidden', 'true'); c.width = W * d; c.height = H * d; x.scale(d, d); document.body.append(c);
    const T = ciel = { P: [], W, H }; let l = 0; const g = n => { const dt = Math.min(.05, l ? (n - l) / 1000 : .016); l = n; x.clearRect(0, 0, W, H); grains(x, T.P, dt, H); if (T.P.length) requestAnimationFrame(g); else { c.remove(); ciel = null; } }; requestAnimationFrame(g); return T;
  }
  const salve = () => { if (A.calme()) return; const T = toile(); if (T.P.length > 260) return; for (const s of [0, 1]) for (let i = 0; i < 45; i++) { const v = R(T.H * .45, T.H * 1.05); T.P.push({ x: s ? T.W + 5 : -5, y: T.H * .8, vx: (s ? -1 : 1) * R(.3, .8) * T.W * .9, vy: -v, r: R(3, 6), c: pick([...COL, '#7c3aed']), l: R(2, 4), k: 1, a: R(6), va: R(-8, 8), g: 1.1 }); } note(660, .12, 0, 'triangle', .03); note(880, .16, .08, 'triangle', .03); };

  /* Pâques : six œufs dépassent des bords, là où il n'y a aucun bouton ; chacun donne une astuce */
  let nid = null;
  function oeufs() {
    if (nid) { nid.remove(); nid = null; } if (!A.decor()) return; const X = tx('oeufs'), V = (garde.lit('oeufs') || '').split(':'), pris = new Set(V[0] === an() ? V[1] : ''); if (pris.size > 5) return;
    const l = innerWidth < 600 ? 40 : 54, h = l * 1.3, m = hote.getBoundingClientRect(), G = [...document.querySelectorAll('.stack :is(button, a, h1, .bootlog, .typeline, .hero-photo), .clock, .topbar button, .dock button, .dock a')].map(e => e.getBoundingClientRect()).filter(r => r.width), LG = document.documentElement.clientWidth; if (pin) { const x = pin.offsetLeft + m.left, y = pin.offsetTop + m.top; G.push({ left: x, right: x + 50, top: y, bottom: y + 50 }); }
    const C = [['#7cc4ff', '#ffffff'], ['#ffd166', '#e8467c'], ['#ff9fc0', '#7c3aed'], ['#a7e3b8', '#2f7d4f'], ['#c9a7ff', '#ffd166'], ['#ffb38a', '#3d8bff']], place = [];
    for (const d of [0, 1]) { const x = d ? LG - l * .68 : -l * .32, L = []; for (let y = 84; y < innerHeight - h - 60; y += 12) if (!G.some(r => x < r.right + 9 && x + l > r.left - 9 && y < r.bottom + 6 && y + h > r.top - 6)) L.push(y); const n = Math.min(3, L.length); for (let i = 0; i < n; i++) { const y = L[Math.floor((i + R(.25, .75)) / n * L.length)]; if (!place.some(p => p[0] === x && Math.abs(p[1] - y) < h)) place.push([x, y, d ? -14 : 14]); } }
    /* un cadre de la taille de l'écran coupe ce qui dépasse : la page ne s'élargit pas */
    nid = mk('div', 'oeufs'); nid.style.cssText = `left:${-m.left}px;top:${-m.top}px;width:${LG}px;height:${innerHeight}px`; hote.append(nid);
    mel(place).slice(0, 6).forEach(([x, y, a], i) => {
      if (pris.has(String(i))) return; const [f, g] = C[i], e = mk('button', 'oeuf'); e.setAttribute('aria-label', X.o(i + 1)); e.style.cssText = `width:${l}px;left:${x}px;top:${y}px;transform:rotate(${a}deg)`;
      const deco = [`<path d="M5 36l8 8 9-8 8 8 9-8 8 8 8-8" fill="none" stroke="${g}" stroke-width="5"/><path d="M4 54l9 7 8-7 9 7 9-7 8 7 9-7" fill="none" stroke="#fff" stroke-width="4"/>`, `<g fill="${g}"><circle cx="20" cy="30" r="5"/><circle cx="40" cy="26" r="4"/><circle cx="30" cy="44" r="6"/><circle cx="14" cy="52" r="4"/><circle cx="46" cy="50" r="5"/><circle cx="31" cy="64" r="4"/></g>`, `<path d="M8 27h44M3 42h54M4 57h52" stroke="${g}" stroke-width="6"/>`][i % 3];
      balise(e, svg('100%', '0 0 60 78', `<path d="M30 2C48 2 58 32 58 47a28 29 0 0 1-56 0C2 32 12 2 30 2Z" fill="${f}"/>${deco}<path d="M30 2C48 2 58 32 58 47a28 29 0 0 1-28 29Z" fill="#000" class="ombre"/>`)); nid.append(e);
      e.addEventListener('click', () => { if (e.disabled) return; e.disabled = true; pris.add(String(i)); garde.met('oeufs', `${an()}:${[...pris].join('')}`); const r = e.getBoundingClientRect(), T = A.calme() ? null : toile(); if (T) boum(T.P, r.left + r.width / 2, r.top + r.height / 2, f, 34); e.classList.add('pris'); setTimeout(() => e.remove(), 500); note(520 + pris.size * 90, .18, 0, 'triangle'); vibre(20); toast(X.n(pris.size, X.l[i]), 5200); if (pris.size === 6) setTimeout(() => { A.confettis(); gagne(); toast(X.f, 5000); }, 3200); });
    });
  }

  /* 1er avril : l'écran se retourne trois secondes, puis s'excuse. Un toucher le redresse tout de suite. */
  function envers() {
    if (A.calme()) return; const H = document.documentElement, K = [{ transform: 'none' }, { transform: 'rotate(180deg)', offset: .2 }, { transform: 'rotate(180deg)', offset: .8 }, { transform: 'rotate(360deg)' }], o = { duration: 5200, easing: 'cubic-bezier(.6,-.2,.3,1.2)' }, dit = () => toast(tx('envers').i, 5000);
    if (document.startViewTransition) {
      H.classList.add('envers'); const v = document.startViewTransition(() => {}), vite = () => v.skipTransition(); addEventListener('pointerdown', vite, { once: true });
      v.ready.then(() => H.animate(K, { ...o, pseudoElement: '::view-transition-new(root)' })).catch(() => {}); v.finished.catch(() => {}).then(() => { H.classList.remove('envers'); removeEventListener('pointerdown', vite); dit(); });
    } else if (hote.animate) hote.animate(K, o).onfinish = dit;
  }

  /* Journée des langues : le nom laisse la place à un bonjour, lettre par lettre, puis revient */
  let salue = false;
  function bonjour() {
    const nom = $('nameFx'), h = nom.parentNode; if (salue || A.calme() || nom.classList.contains('dechiffre')) return; salue = true; const z = mk('span', 'mo-bonjour'), M = [['Bonjour', 'fr'], ['Hello', 'en'], ['你好', 'zh-Hans'], ['哈囉', 'yue'], ['안녕하세요', 'ko'], ['Bienvenue', 'fr']]; let i = 0;
    z.setAttribute('aria-hidden', 'true'); h.classList.add('ouvert', 'mo-hote'); nom.style.visibility = 'hidden'; h.append(z);
    const mot = () => { if (i === M.length) { z.remove(); nom.style.visibility = ''; h.classList.remove('ouvert', 'mo-hote'); salue = false; return; } const [m, l] = M[i++]; z.textContent = ''; z.lang = l; [...m].forEach((c, j) => { const e = mk('span', '', c); e.style.animationDelay = j * 70 + 'ms'; z.append(e); }); setTimeout(mot, 1500 + m.length * 70); }; mot();
  }

  /* Changement d'heure : la petite horloge du haut saute une heure sous les yeux du visiteur */
  function horloge() {
    const b = $('cTime'), ete = quelleHeure()[0], z = mk('b', 'mo-saut'), L = ete ? ['01:57', '01:58', '01:59', '03:00'] : ['02:57', '02:58', '02:59', '02:00']; if (A.calme() || b.style.display) return; z.setAttribute('aria-hidden', 'true'); b.style.display = 'none'; b.before(z); let i = 0;
    const va = () => { if (i === L.length) { z.remove(); b.style.display = ''; return; } z.textContent = L[i]; z.classList.toggle('fini', i === 3); setTimeout(va, i++ === 3 ? 2200 : 480); }; va();
  }

  /* Nouvel An : les chiffres de l'année tournent comme un compteur de voiture. Avant minuit, le dernier avance un peu chaque jour. */
  function compteur(fini) {
    if (A.calme()) return; const p = A.paris(), a = p.month > 6 ? p.year + 1 : p.year, plein = fini || p.month < 6, reste = 32 - p.day, part = plein ? 1 : borne((p.day - 27 + p.hour / 24) / 5, .04, .96) * .82, v = String(a - 1), n = String(a);
    document.querySelectorAll('.mo-compteur').forEach(e => e.remove()); const e = mk('div', 'mo-compteur'), z = mk('div', 'mo-chiffres'); e.setAttribute('aria-hidden', 'true');
    [...n].forEach((c, i) => { const f = mk('span', 'mo-ch'), r = mk('span', 'mo-rouleau'); r.append(mk('i', '', v[i]), mk('i', '', c)); f.append(r); z.append(f); if (v[i] !== c && (plein || i === 3)) setTimeout(() => { r.style.transform = `translateY(${-50 * part}%)`; }, 700); }); e.append(z); if (!plein) e.append(mk('b', '', tx('compteur').i(reste))); document.body.append(e);
    for (let i = 0; i < 9; i++) note(1100, .02, .7 + i * .16, 'square', .012); if (plein) setTimeout(() => { note(784, .3, 0, 'triangle'); note(1047, .5, .12, 'triangle'); const T = toile(); conf(T.P, T.W / 2, T.H * .4, 110, 480); }, 2300);
    setTimeout(() => e.classList.add('fin'), plein ? 3900 : 4300); setTimeout(() => e.remove(), 5000);
  }

  /* Nouveau poste (mode « en poste ») : la ligne « Recherche un CDI… » se barre, puis se réécrit ; une seule fois par visiteur */
  function poste(cle) {
    const court = innerWidth < 600, neuf = court ? A.t('bootShort')[2][1] : A.t('boot')[1][1], vieux = (A.t('bootAvant') || [])[court ? 1 : 0], li = [...cadre.children].find(l => l.textContent.includes(neuf)), z = li && li.lastElementChild, s = li && li.querySelector('.st'); if (!z || !s || !vieux || A.calme() || !A.libre()) return;
    garde.met('poste', cle); const h = z.textContent, e = s.textContent, k = s.className, fin = () => li.isConnected; z.textContent = ''; const b = mk('span', 'mo-barre', vieux); z.append(b); s.textContent = '[  ..  ]'; s.className = 'st wait';
    setTimeout(() => b.classList.add('oui'), 1100); let n = 0; const tape = () => { if (!fin()) return; z.textContent = h.slice(0, ++n); if (n < h.length) { note(1200, .02, 0, 'square', .008); setTimeout(tape, 36); return; } s.textContent = e; s.className = k; gagne(); const T = toile(), r = li.getBoundingClientRect(); conf(T.P, r.left + r.width / 2, r.top, 70, 320); }; setTimeout(() => { if (fin()) tape(); }, 2300);
  }

  /* ================= La journée : appelé une fois par visite avec les moments du jour ================= */
  const une = (id, cle, f) => { if (garde.lit(id) === cle || !A.libre() || !A.decor()) return; garde.met(id, cle); f(); };
  function jour(L) {
    duJour = L; pastille(); surPhoto(); const p = A.paris(), date = `${p.year}-${p.month}-${p.day}`, plus = (ms, f) => setTimeout(f, ms);
    if (L.includes('oeufs')) { oeufs(); let n = 0; addEventListener('resize', () => { clearTimeout(n); n = setTimeout(oeufs, 500); }); plus(1500, () => une('oeufs-dit', date, () => toast(tx('oeufs').i, 6000))); }
    if (L.includes('envers')) plus(3500, () => une('envers', an(), envers));
    if (L.includes('bonjour')) { plus(1500, () => une('bonjour', an(), () => { bonjour(); plus(13500, () => toast(invite('bonjour'), 5000)); })); $('domain').addEventListener('click', bonjour); }
    if (L.includes('compteur')) plus(2500, () => une('compteur', p.month === 1 ? an() : date, () => compteur(p.month === 1)));
    if (L.includes('heure')) plus(2500, () => une('heure', date, horloge));
    if (L.includes('masque')) { plus(1200, () => une('masque', an(), () => { salve(); toast(tx('masque').i, 5000); })); document.addEventListener('click', e => { if (A.libre() && A.decor() && !(e.target.closest && e.target.closest('button, a, input, select, .panel, .term'))) salve(); }); }
    const id = duJour.find(x => ICONES[x]); if (id) plus(L.includes('compteur') || L.includes('enveloppes') ? 10500 : 4200, () => une('invite', date, () => A.toastBouton(`${ICONES[id]} ${invite(id)} ›`, () => ouvre(id), 9000)));
  }
  /* Aperçu à n'importe quelle date (/#jour-galette) */
  function essai(id) {
    if (SCENES[id] || id === 'reflexe') { ouvre(id); return; } const o = duJour;
    if (id === 'masque' || id === 'couronne') { if (id === 'couronne') garde.met('couronne', an()); duJour = [id === 'masque' ? 'masque' : 'galette']; surPhoto(); duJour = o; if (id === 'masque') { salve(); setTimeout(salve, 2600); } return; }
    if (id === 'oeufs') { garde.met('oeufs', ''); oeufs(); return; }
    ({ envers, bonjour, horloge, compteur: () => compteur(), minuit: () => compteur(true) }[id] || (() => {}))();
  }
  return { jour, ouvre, essai, compteur, poste: d => { if (garde.lit('poste') !== d) setTimeout(poste, 4200, d); }, liste: () => duJour.filter(x => ICONES[x]).map(x => [x, ICONES[x], invite(x), () => ouvre(x)]) };
};
