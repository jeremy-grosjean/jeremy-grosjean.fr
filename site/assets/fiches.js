/* jeremy-grosjean.fr — Lot 118 : « Une compétence, une preuve » et 6 fiches de dépannage à envoyer (6 langues).
   Chargé à la demande par plus.js, à l'ouverture de « Ce que je sais faire » ou de la Boîte à outils.
   Les preuves reprennent uniquement les informations déjà publiées dans « Mon parcours ». */
'use strict';
window.JG_FICHES = function (A) {
  const { $, t, toast, SND, copyText, closePanels, lang } = A;
  /* Jeu qui permet de vérifier chaque compétence, dans l'ordre des preuves (la dernière ouvre les fiches) */
  const JEUX = ['pickItil', 'pickPrep', 'pickQuiz', 'pickPhish', 'pickNoNet', 'pickPanne', 'pickRefl', null];
  const B = 'Bosch (2023-2026)', S = 'Scopus (2022-2023)', X = 'Excelium (2015-2022)', P = 'The Phone House (2009-2014)';
  const IDS = ['wifi', 'imprimante', 'motdepasse', 'pclent', 'email', 'teams'], IC = ['📶', '🖨️', '🔑', '🐢', '🎣', '🎧'];
  const TX = {
    fr: {
      pvT: 'Une compétence, une preuve', pvS: 'Touchez une compétence pour voir où je l’ai pratiquée.', essai: 'À essayer :', voir: 'Voir les fiches', ici: 'Sur ce site',
      pv: [
        ['Traiter les tickets', '25 à 40 par semaine chez Bosch', [[B, 'Support N1/N2 sur site et à distance pour environ 270 collaborateurs, sous ServiceNow.'], [S, '40 à 55 tickets par semaine sous GLPI et INCOService, dans une équipe de 4 techniciens.']]],
        ['Préparer et migrer des postes', 'Environ 80 postes passés à Windows 11', [[B, 'Migration avec SCCM/MECM, déploiement d’applications et de correctifs avec SCCM et Intune.']]],
        ['Gérer les comptes et Microsoft 365', 'Active Directory, Entra ID, Exchange, Teams', [[B, 'Active Directory et Entra ID, Microsoft 365, Exchange Online et Teams, flotte mobile iOS et Android sous Intune.'], [S, 'Windows Server et Active Directory, Hyper-V.']]],
        ['Protéger les postes', 'BitLocker, Defender, double authentification', [[B, 'BitLocker, Defender for Endpoint et MFA.'], [S, 'Correctifs WSUS, BitLocker, MFA Microsoft 365 et sauvegardes sur NAS Synology.']]],
        ['Intervenir sur le réseau', 'Cisco, Fortinet, VPN', [[B, 'Switchs Cisco, téléphonie IP et imprimantes réseau.'], [S, 'Pare-feu Fortinet et VPN FortiClient.']]],
        ['Dépanner chez le client', 'En Île-de-France et partout en France', [[S, 'Installation et SAV d’imprimantes à badges et d’encodeurs RFID.'], [P, 'SAV : diagnostic, paramétrage et transfert de données.']]],
        ['Réagir vite, dans les délais', 'Environ 4 000 sites surveillés, 24 h/24', [[X, 'Supervision en temps réel, alertes qualifiées selon les délais (SLA), diagnostic N1 à distance.']]],
        ['Expliquer simplement', '10 fiches prêtes à envoyer', [['', 'Des fiches claires pour les usagers : Wi-Fi, imprimante, mot de passe, e-mail suspect…']]]
      ],
      fT: 'En cas de panne', fG: 'Guides', fS: 'À envoyer à une personne bloquée, par SMS, messagerie ou e-mail.', env: 'Envoyer', mail: 'E-mail', sms: 'SMS',
      f: [
        ['Le Wi-Fi ne marche plus', ['Vérifiez que le mode avion est coupé et que le Wi-Fi est allumé.', 'Éteignez le Wi-Fi 10 secondes, puis rallumez-le.', 'Choisissez de nouveau votre réseau et retapez le mot de passe si on vous le demande.', 'Chez vous, si aucun appareil ne marche : débranchez la box 30 secondes, rebranchez-la et attendez 3 minutes. Au travail, ne touchez pas aux boîtiers réseau.', 'Toujours rien ? Notez le message affiché et l’heure, puis contactez le support.']],
        ['L’imprimante n’imprime pas', ['Vérifiez qu’elle est allumée, qu’elle a du papier et qu’aucun voyant d’erreur ne clignote.', 'Dans la fenêtre d’impression, vérifiez que la bonne imprimante est choisie.', 'Ouvrez la file d’attente et annulez les documents bloqués.', 'Éteignez l’imprimante 30 secondes, rallumez-la, puis relancez l’impression.', 'Toujours rien ? Donnez au support le nom écrit sur l’imprimante et le message affiché.']],
        ['Mot de passe oublié ou refusé', ['Vérifiez que la touche Verr. Maj est éteinte et que le clavier est dans la bonne langue.', 'Arrêtez-vous après 2 ou 3 essais : le compte peut se bloquer.', 'Utilisez « Mot de passe oublié » sur la page de connexion habituelle, jamais depuis un lien reçu par e-mail.', 'Sinon, contactez le support : on vérifiera que c’est bien vous.', 'Ne donnez jamais votre mot de passe, même au support : il n’en a pas besoin.']],
        ['L’ordinateur est lent', ['Enregistrez votre travail, puis choisissez « Redémarrer » (et non « Arrêter »).', 'Fermez les programmes et les onglets dont vous ne vous servez pas.', 'Branchez le chargeur : sur batterie, un portable peut ralentir.', 'Si des mises à jour sont en cours, laissez-les finir.', 'Toujours lent ? Dites au support depuis quand, et avec quel logiciel.']],
        ['J’ai reçu un e-mail suspect', ['Ne cliquez sur aucun lien, n’ouvrez pas la pièce jointe et ne répondez pas.', 'Regardez l’adresse complète de l’expéditeur. Méfiez-vous de l’urgence et des demandes d’argent ou de code.', 'Un doute ? Appelez la personne à un numéro que vous connaissez déjà.', 'Signalez l’e-mail au support, puis supprimez-le.', 'Vous avez déjà cliqué ? Prévenez tout de suite le support, puis changez votre mot de passe depuis un autre appareil.']],
        ['Pas de son dans Teams', ['Vérifiez que le casque est bien branché ou connecté, et que le volume n’est pas à zéro.', 'Dans Teams, ouvrez Paramètres, puis Appareils, et choisissez votre casque pour le haut-parleur et le micro.', 'Vérifiez que votre micro n’est pas coupé, dans Teams et sur le casque.', 'Quittez la réunion et revenez. Si cela ne suffit pas, redémarrez l’ordinateur.', 'En attendant, rejoignez la réunion depuis votre téléphone.']]
      ]
    },
    en: {
      pvT: 'One skill, one proof', pvS: 'Tap a skill to see where I have used it.', essai: 'Try it:', voir: 'See the guides', ici: 'On this site',
      pv: [
        ['Handling tickets', '25 to 40 a week at Bosch', [[B, 'Level 1/2 support, on site and remote, for about 270 employees, in ServiceNow.'], [S, '40 to 55 tickets a week in GLPI and INCOService, in a team of 4 technicians.']]],
        ['Preparing and migrating PCs', 'About 80 PCs moved to Windows 11', [[B, 'Migration with SCCM/MECM, deployment of applications and patches with SCCM and Intune.']]],
        ['Managing accounts and Microsoft 365', 'Active Directory, Entra ID, Exchange, Teams', [[B, 'Active Directory and Entra ID, Microsoft 365, Exchange Online and Teams, iOS and Android mobile fleet in Intune.'], [S, 'Windows Server and Active Directory, Hyper-V.']]],
        ['Protecting PCs', 'BitLocker, Defender, two-factor sign-in', [[B, 'BitLocker, Defender for Endpoint and MFA.'], [S, 'WSUS patches, BitLocker, Microsoft 365 MFA and backups to a Synology NAS.']]],
        ['Working on the network', 'Cisco, Fortinet, VPN', [[B, 'Cisco switches, IP telephony and network printers.'], [S, 'Fortinet firewall and FortiClient VPN.']]],
        ['Fixing problems at the customer’s', 'In the Paris region and all over France', [[S, 'Installation and after-sales service of badge printers and RFID encoders.'], [P, 'After-sales service: diagnosis, set-up and data transfer.']]],
        ['Reacting fast, on time', 'About 4,000 sites monitored, 24/7', [[X, 'Real-time monitoring, alerts qualified within the agreed times (SLA), remote level 1 diagnosis.']]],
        ['Explaining simply', '10 guides ready to send', [['', 'Clear guides for users: Wi-Fi, printer, password, suspicious e-mail…']]]
      ],
      fT: 'When something breaks', fG: 'Guides', fS: 'To send to someone who is stuck: by text, e-mail or messaging app.', env: 'Send', mail: 'E-mail', sms: 'Text',
      f: [
        ['The Wi-Fi has stopped working', ['Check that airplane mode is off and Wi-Fi is on.', 'Turn Wi-Fi off for 10 seconds, then turn it back on.', 'Choose your network again and retype the password if asked.', 'At home, if no device works: unplug the router for 30 seconds, plug it back in and wait 3 minutes. At work, do not touch the network boxes.', 'Still nothing? Write down the message shown and the time, then contact support.']],
        ['The printer will not print', ['Check that it is on, has paper and shows no blinking error light.', 'In the print window, check that the right printer is selected.', 'Open the print queue and cancel any stuck documents.', 'Turn the printer off for 30 seconds, turn it back on, then print again.', 'Still nothing? Give support the name written on the printer and the message shown.']],
        ['Password forgotten or refused', ['Check that Caps Lock is off and the keyboard is set to the right language.', 'Stop after 2 or 3 tries: the account may lock.', 'Use “Forgot password” on your usual sign-in page, never from a link received by e-mail.', 'Otherwise, contact support: they will check that it is really you.', 'Never give your password to anyone, not even support: they do not need it.']],
        ['The computer is slow', ['Save your work, then choose “Restart” (not “Shut down”).', 'Close the programs and tabs you are not using.', 'Plug in the charger: a laptop can slow down on battery.', 'If updates are running, let them finish.', 'Still slow? Tell support since when, and with which program.']],
        ['I received a suspicious e-mail', ['Do not click any link, do not open the attachment and do not reply.', 'Look at the sender’s full address. Be wary of urgency and of requests for money or codes.', 'Any doubt? Call the person on a number you already know.', 'Report the e-mail to support, then delete it.', 'Already clicked? Tell support straight away, then change your password from another device.']],
        ['No sound in Teams', ['Check that the headset is plugged in or connected and that the volume is not at zero.', 'In Teams, open Settings, then Devices, and choose your headset for speaker and microphone.', 'Check that your microphone is not muted, in Teams and on the headset.', 'Leave the meeting and come back. If that is not enough, restart the computer.', 'In the meantime, join the meeting from your phone.']]
      ]
    },
    'zh-Hans': {
      pvT: '一项技能，一份证明', pvS: '点按一项技能，看看我在哪里实践过。', essai: '试一试：', voir: '查看说明', ici: '在本网站',
      pv: [
        ['处理工单', '在 Bosch 每周 25 到 40 张', [[B, '使用 ServiceNow，为约 270 名员工提供现场和远程一线/二线支持。'], [S, '4 人技术团队，每周在 GLPI 和 INCOService 中处理 40 到 55 张工单。']]],
        ['准备和迁移电脑', '约 80 台电脑升级到 Windows 11', [[B, '使用 SCCM/MECM 迁移，使用 SCCM 和 Intune 部署应用和补丁。']]],
        ['管理账户和 Microsoft 365', 'Active Directory、Entra ID、Exchange、Teams', [[B, 'Active Directory 和 Entra ID、Microsoft 365、Exchange Online 和 Teams，用 Intune 管理 iOS 和 Android 设备。'], [S, 'Windows Server 和 Active Directory、Hyper-V。']]],
        ['保护电脑安全', 'BitLocker、Defender、双重验证', [[B, 'BitLocker、Defender for Endpoint 和 MFA。'], [S, 'WSUS 补丁、BitLocker、Microsoft 365 MFA，以及备份到 Synology NAS。']]],
        ['处理网络问题', 'Cisco、Fortinet、VPN', [[B, 'Cisco 交换机、IP 电话和网络打印机。'], [S, 'Fortinet 防火墙和 FortiClient VPN。']]],
        ['上门为客户排障', '巴黎大区及法国各地', [[S, '证卡打印机和 RFID 编码器的安装与售后。'], [P, '售后服务：诊断、设置和数据迁移。']]],
        ['按时快速响应', '全天候监控约 4,000 个站点', [[X, '实时监控，按时限（SLA）判定警报，远程一线诊断。']]],
        ['讲得简单易懂', '10 份可直接发送的说明', [['', '给用户的清晰说明：Wi-Fi、打印机、密码、可疑邮件……']]]
      ],
      fT: '遇到故障时', fG: '使用指南', fS: '发给遇到问题的人：短信、邮件或聊天软件都可以。', env: '发送', mail: '邮件', sms: '短信',
      f: [
        ['Wi-Fi 用不了了', ['检查飞行模式是否关闭、Wi-Fi 是否打开。', '关闭 Wi-Fi 10 秒，然后重新打开。', '重新选择您的网络，如有提示请再次输入密码。', '在家里，如果所有设备都连不上：拔掉路由器电源 30 秒，再插上并等待 3 分钟。在公司，请不要动网络设备。', '还是不行？记下显示的提示和时间，然后联系技术支持。']],
        ['打印机不打印', ['检查打印机是否开机、有纸，并且没有错误指示灯闪烁。', '在打印窗口中，确认选择了正确的打印机。', '打开打印队列，取消卡住的文档。', '关闭打印机 30 秒，重新打开，然后再次打印。', '还是不行？把打印机上写的名称和显示的提示告诉技术支持。']],
        ['密码忘记或被拒绝', ['检查大写锁定是否关闭，键盘语言是否正确。', '尝试 2 到 3 次后请停下：账户可能会被锁定。', '在平常的登录页面使用“忘记密码”，绝不要点击邮件里的链接。', '否则请联系技术支持：他们会核实您的身份。', '不要把密码告诉任何人，技术支持也不需要您的密码。']],
        ['电脑很慢', ['保存工作，然后选择“重启”（不是“关机”）。', '关闭不用的程序和标签页。', '插上充电器：笔记本用电池时可能会变慢。', '如果正在更新，请等更新完成。', '还是很慢？告诉技术支持从什么时候开始、使用哪个软件时变慢。']],
        ['收到可疑邮件', ['不要点击任何链接，不要打开附件，也不要回复。', '查看发件人的完整地址。对紧急语气、要钱或要验证码的内容要当心。', '有疑问？用您已知的号码给对方打电话。', '把邮件报告给技术支持，然后删除。', '已经点击了？立即通知技术支持，然后用另一台设备更改密码。']],
        ['Teams 没有声音', ['检查耳机是否插好或已连接，音量是否为零。', '在 Teams 中打开“设置”，再打开“设备”，为扬声器和麦克风选择您的耳机。', '检查麦克风是否在 Teams 和耳机上被静音。', '退出会议再重新加入。如果还不行，请重启电脑。', '在此期间，可以用手机加入会议。']]
      ]
    },
    'zh-Hant': {
      pvT: '一項技能，一份證明', pvS: '點按一項技能，看看我在哪裡實踐過。', essai: '試試看：', voir: '查看說明', ici: '在本網站',
      pv: [
        ['處理工單', '在 Bosch 每週 25 到 40 張', [[B, '使用 ServiceNow，為約 270 名員工提供現場與遠端第一線/第二線支援。'], [S, '4 人技術團隊，每週在 GLPI 與 INCOService 處理 40 到 55 張工單。']]],
        ['準備與移轉電腦', '約 80 台電腦升級到 Windows 11', [[B, '以 SCCM/MECM 移轉，以 SCCM 與 Intune 部署應用程式和修補程式。']]],
        ['管理帳戶與 Microsoft 365', 'Active Directory、Entra ID、Exchange、Teams', [[B, 'Active Directory 與 Entra ID、Microsoft 365、Exchange Online 與 Teams，以 Intune 管理 iOS 與 Android 裝置。'], [S, 'Windows Server 與 Active Directory、Hyper-V。']]],
        ['保護電腦安全', 'BitLocker、Defender、雙重驗證', [[B, 'BitLocker、Defender for Endpoint 與 MFA。'], [S, 'WSUS 修補程式、BitLocker、Microsoft 365 MFA，以及備份到 Synology NAS。']]],
        ['處理網路問題', 'Cisco、Fortinet、VPN', [[B, 'Cisco 交換器、IP 電話與網路印表機。'], [S, 'Fortinet 防火牆與 FortiClient VPN。']]],
        ['到客戶現場排除故障', '大巴黎地區及法國各地', [[S, '識別證印表機與 RFID 編碼器的安裝和售後服務。'], [P, '售後服務：診斷、設定與資料轉移。']]],
        ['準時快速回應', '全天候監控約 4,000 個據點', [[X, '即時監控，依時限（SLA）判定警報，遠端第一線診斷。']]],
        ['說得簡單易懂', '10 份可直接傳送的說明', [['', '給使用者的清楚說明：Wi-Fi、印表機、密碼、可疑郵件……']]]
      ],
      fT: '遇到故障時', fG: '使用指南', fS: '傳給遇到問題的人：簡訊、郵件或通訊軟體都可以。', env: '傳送', mail: '郵件', sms: '簡訊',
      f: [
        ['Wi-Fi 不能用了', ['檢查飛航模式是否關閉、Wi-Fi 是否開啟。', '關閉 Wi-Fi 10 秒，再重新開啟。', '重新選擇您的網路，若有提示請再次輸入密碼。', '在家裡，如果所有裝置都連不上：拔掉路由器電源 30 秒，再插上並等待 3 分鐘。在公司，請不要碰網路設備。', '還是不行？記下顯示的訊息和時間，然後聯絡技術支援。']],
        ['印表機不列印', ['檢查印表機是否開機、有紙，而且沒有錯誤燈號閃爍。', '在列印視窗中，確認選擇了正確的印表機。', '開啟列印佇列，取消卡住的文件。', '關閉印表機 30 秒，重新開啟，再列印一次。', '還是不行？把印表機上寫的名稱和顯示的訊息告訴技術支援。']],
        ['密碼忘記或被拒絕', ['檢查大寫鎖定是否關閉，鍵盤語言是否正確。', '試 2 到 3 次後請停下：帳戶可能會被鎖定。', '在平常的登入頁面使用「忘記密碼」，絕不要點郵件裡的連結。', '否則請聯絡技術支援：他們會核對您的身分。', '不要把密碼告訴任何人，技術支援也不需要您的密碼。']],
        ['電腦很慢', ['儲存工作，然後選擇「重新啟動」（不是「關機」）。', '關閉不用的程式和分頁。', '接上充電器：筆電用電池時可能會變慢。', '如果正在更新，請等更新完成。', '還是很慢？告訴技術支援從什麼時候開始、使用哪個軟體時變慢。']],
        ['收到可疑郵件', ['不要點任何連結，不要開啟附件，也不要回覆。', '查看寄件者的完整地址。對緊急語氣、要錢或要驗證碼的內容要小心。', '有疑問？用您已知的號碼打電話給對方。', '把郵件回報給技術支援，然後刪除。', '已經點了？立刻通知技術支援，再用另一台裝置變更密碼。']],
        ['Teams 沒有聲音', ['檢查耳機是否插好或已連線，音量是否為零。', '在 Teams 中開啟「設定」，再開啟「裝置」，為喇叭和麥克風選擇您的耳機。', '檢查麥克風是否在 Teams 和耳機上被靜音。', '離開會議再重新加入。如果還不行，請重新啟動電腦。', '在這段期間，可以用手機加入會議。']]
      ]
    },
    yue: {
      pvT: '一樣技能，一個證明', pvS: '撳一樣技能，睇下我喺邊度用過。', essai: '試下：', voir: '睇說明', ici: '喺呢個網站',
      pv: [
        ['處理工單', '喺 Bosch 每星期 25 至 40 張', [[B, '用 ServiceNow，為大約 270 名員工提供現場同遙距第一線/第二線支援。'], [S, '4 人技術團隊，每星期喺 GLPI 同 INCOService 處理 40 至 55 張工單。']]],
        ['準備同遷移電腦', '大約 80 部電腦升級到 Windows 11', [[B, '用 SCCM/MECM 遷移，用 SCCM 同 Intune 部署應用程式同修補程式。']]],
        ['管理帳戶同 Microsoft 365', 'Active Directory、Entra ID、Exchange、Teams', [[B, 'Active Directory 同 Entra ID、Microsoft 365、Exchange Online 同 Teams，用 Intune 管理 iOS 同 Android 裝置。'], [S, 'Windows Server 同 Active Directory、Hyper-V。']]],
        ['保護電腦安全', 'BitLocker、Defender、雙重驗證', [[B, 'BitLocker、Defender for Endpoint 同 MFA。'], [S, 'WSUS 修補程式、BitLocker、Microsoft 365 MFA，同埋備份去 Synology NAS。']]],
        ['處理網絡問題', 'Cisco、Fortinet、VPN', [[B, 'Cisco 交換器、IP 電話同網絡打印機。'], [S, 'Fortinet 防火牆同 FortiClient VPN。']]],
        ['上門幫客戶維修', '大巴黎地區同法國各地', [[S, '證件打印機同 RFID 編碼器嘅安裝同售後服務。'], [P, '售後服務：診斷、設定同轉移資料。']]],
        ['準時快速回應', '全天候監察大約 4,000 個地點', [[X, '實時監察，按時限（SLA）判斷警報，遙距第一線診斷。']]],
        ['講得簡單易明', '10 份可以即刻傳送嘅說明', [['', '畀用戶嘅清楚說明：Wi-Fi、打印機、密碼、可疑電郵……']]]
      ],
      fT: '有故障嗰陣', fG: '使用指南', fS: '傳畀有問題嘅人：短訊、電郵或者通訊軟件都得。', env: '傳送', mail: '電郵', sms: '短訊',
      f: [
        ['Wi-Fi 用唔到', ['睇下飛行模式係咪熄咗、Wi-Fi 係咪開咗。', '熄 Wi-Fi 10 秒，再開返。', '再揀返你個網絡，如果有提示就再輸入密碼。', '喺屋企，如果所有裝置都連唔到：拔走路由器電源 30 秒，再插返，等 3 分鐘。喺公司，請唔好掂網絡設備。', '仲係唔得？記低顯示嘅訊息同時間，然後聯絡技術支援。']],
        ['打印機唔打印', ['睇下打印機有冇開、有冇紙，同埋有冇錯誤燈閃。', '喺打印視窗，確認揀啱打印機。', '打開打印佇列，取消卡住嘅文件。', '熄打印機 30 秒，開返，再打印一次。', '仲係唔得？將打印機上面寫嘅名同顯示嘅訊息話畀技術支援知。']],
        ['唔記得密碼或者密碼唔啱', ['睇下大寫鎖定係咪熄咗，鍵盤語言啱唔啱。', '試 2 至 3 次就停：帳戶可能會被鎖。', '喺平時嘅登入頁面用「忘記密碼」，千祈唔好撳電郵入面嘅連結。', '否則請聯絡技術支援：佢哋會核實係咪你本人。', '唔好將密碼話畀任何人知，技術支援都唔需要你嘅密碼。']],
        ['電腦好慢', ['儲存好工作，然後揀「重新啟動」（唔係「關機」）。', '閂咗唔用嘅程式同分頁。', '插返充電器：手提電腦用電池嗰陣可能會慢啲。', '如果更新緊，等佢更新完。', '仲係好慢？話畀技術支援知幾時開始、用邊個軟件嗰陣慢。']],
        ['收到可疑電郵', ['唔好撳任何連結，唔好開附件，亦唔好回覆。', '睇清楚寄件人嘅完整地址。對催促、要錢或者要驗證碼嘅內容要小心。', '有懷疑？用你本身知道嘅號碼打畀對方。', '將電郵報告畀技術支援，然後刪除。', '已經撳咗？即刻通知技術支援，再用另一部裝置改密碼。']],
        ['Teams 冇聲', ['睇下耳機有冇插好或者連接好，音量係咪零。', '喺 Teams 打開「設定」，再打開「裝置」，為喇叭同咪高峰揀你個耳機。', '睇下咪高峰有冇喺 Teams 或者耳機上面閂咗聲。', '離開會議再入返去。如果仲係唔得，就重新啟動電腦。', '同時，可以用手機加入會議。']]
      ]
    },
    ko: {
      pvT: '역량마다 증거 하나', pvS: '역량을 누르면 어디에서 해 봤는지 볼 수 있습니다.', essai: '직접 해 보기:', voir: '안내문 보기', ici: '이 사이트에서',
      pv: [
        ['티켓 처리', 'Bosch에서 주당 25~40건', [[B, 'ServiceNow로 직원 약 270명을 위한 현장 및 원격 1차/2차 지원.'], [S, '기술자 4명 팀에서 GLPI와 INCOService로 주당 40~55건 처리.']]],
        ['PC 준비와 이전', 'PC 약 80대를 Windows 11로 이전', [[B, 'SCCM/MECM으로 이전하고, SCCM과 Intune으로 앱과 패치 배포.']]],
        ['계정과 Microsoft 365 관리', 'Active Directory, Entra ID, Exchange, Teams', [[B, 'Active Directory와 Entra ID, Microsoft 365, Exchange Online과 Teams, Intune으로 iOS와 Android 기기 관리.'], [S, 'Windows Server와 Active Directory, Hyper-V.']]],
        ['PC 보안', 'BitLocker, Defender, 2단계 인증', [[B, 'BitLocker, Defender for Endpoint, MFA.'], [S, 'WSUS 패치, BitLocker, Microsoft 365 MFA, Synology NAS 백업.']]],
        ['네트워크 작업', 'Cisco, Fortinet, VPN', [[B, 'Cisco 스위치, IP 전화, 네트워크 프린터.'], [S, 'Fortinet 방화벽과 FortiClient VPN.']]],
        ['고객 현장 문제 해결', '일드프랑스와 프랑스 전역', [[S, '신분증 카드 프린터와 RFID 인코더 설치 및 사후 지원.'], [P, '사후 지원: 진단, 설정, 데이터 이전.']]],
        ['제시간에 빠르게 대응', '약 4,000개 현장을 24시간 모니터링', [[X, '실시간 모니터링, 정해진 시간(SLA)에 맞춘 경보 판정, 원격 1차 진단.']]],
        ['쉽게 설명하기', '바로 보낼 수 있는 안내문 10개', [['', '사용자를 위한 쉬운 안내문: Wi-Fi, 프린터, 비밀번호, 의심스러운 메일…']]]
      ],
      fT: '문제가 생겼을 때', fG: '사용 안내', fS: '도움이 필요한 사람에게 문자, 이메일, 메신저로 보내세요.', env: '보내기', mail: '이메일', sms: '문자',
      f: [
        ['Wi-Fi가 안 돼요', ['비행기 모드가 꺼져 있고 Wi-Fi가 켜져 있는지 확인하세요.', 'Wi-Fi를 10초 동안 껐다가 다시 켜세요.', '네트워크를 다시 선택하고, 요청하면 비밀번호를 다시 입력하세요.', '집에서 모든 기기가 안 되면 공유기 전원을 30초 동안 뽑았다가 다시 꽂고 3분 기다리세요. 회사에서는 네트워크 장비를 만지지 마세요.', '그래도 안 되나요? 표시된 메시지와 시간을 적어 지원팀에 연락하세요.']],
        ['프린터가 인쇄하지 않아요', ['프린터가 켜져 있고 용지가 있으며 오류 표시등이 깜박이지 않는지 확인하세요.', '인쇄 창에서 올바른 프린터가 선택되어 있는지 확인하세요.', '인쇄 대기열을 열고 멈춘 문서를 취소하세요.', '프린터를 30초 동안 껐다가 다시 켠 뒤 다시 인쇄하세요.', '그래도 안 되나요? 프린터에 적힌 이름과 표시된 메시지를 지원팀에 알려 주세요.']],
        ['비밀번호를 잊었거나 거부돼요', ['Caps Lock이 꺼져 있고 키보드 언어가 맞는지 확인하세요.', '2~3번 시도한 뒤에는 멈추세요. 계정이 잠길 수 있습니다.', '평소 쓰는 로그인 페이지에서 ‘비밀번호 찾기’를 사용하세요. 메일로 받은 링크는 절대 쓰지 마세요.', '안 되면 지원팀에 연락하세요. 본인인지 확인해 드립니다.', '비밀번호는 누구에게도 알려 주지 마세요. 지원팀도 필요하지 않습니다.']],
        ['컴퓨터가 느려요', ['작업을 저장한 뒤 ‘다시 시작’을 선택하세요(‘종료’가 아닙니다).', '쓰지 않는 프로그램과 탭을 닫으세요.', '충전기를 연결하세요. 노트북은 배터리 사용 중에 느려질 수 있습니다.', '업데이트가 진행 중이면 끝날 때까지 기다리세요.', '그래도 느린가요? 언제부터, 어떤 프로그램에서 느린지 지원팀에 알려 주세요.']],
        ['의심스러운 메일을 받았어요', ['링크를 누르지 말고, 첨부 파일을 열지 말고, 답장하지 마세요.', '보낸 사람의 전체 주소를 확인하세요. 재촉하거나 돈이나 인증 코드를 요구하면 조심하세요.', '의심되나요? 이미 알고 있는 번호로 그 사람에게 전화하세요.', '메일을 지원팀에 신고한 뒤 삭제하세요.', '이미 눌렀나요? 바로 지원팀에 알리고, 다른 기기에서 비밀번호를 바꾸세요.']],
        ['Teams에서 소리가 안 나요', ['헤드셋이 연결되어 있고 볼륨이 0이 아닌지 확인하세요.', 'Teams에서 설정, 장치를 차례로 열고 스피커와 마이크로 헤드셋을 선택하세요.', 'Teams와 헤드셋에서 마이크가 음소거되어 있지 않은지 확인하세요.', '회의에서 나갔다가 다시 들어오세요. 그래도 안 되면 컴퓨터를 다시 시작하세요.', '그동안 휴대폰으로 회의에 참가하세요.']]
      ]
    }
  };
  const tx = () => TX[lang()] || TX.fr, mk = (g, c, s) => { const e = document.createElement(g); if (c) e.className = c; if (s !== undefined) e.textContent = s; return e; };
  const bouton = (c, s, f) => { const b = mk('button', c, s); b.type = 'button'; b.addEventListener('click', f); return b; };
  const tete = (box, h, s) => { box.append(mk('h3', 'fi-h', h)); if (s) box.append(mk('p', 'fi-s', s)); };

  /* ---------- Une compétence, une preuve ---------- */
  function preuves(box) {
    const T = tx(), L = mk('div', 'faq-list fi-list'); box.textContent = ''; tete(box, T.pvT, T.pvS);
    T.pv.forEach(([titre, chiffre, ou], i) => {
      const d = mk('details', 'pv'), s = mk('summary'), z = mk('span', 'fi-t'), pied = mk('p', 'sk-chips'); z.append(mk('b', '', titre), mk('small', '', chiffre)); s.append(z); d.append(s);
      for (const [q, x] of ou) { const p = mk('p', 'pv-l'); p.append(mk('b', '', q || T.ici), x); d.append(p); }
      if (JEUX[i]) pied.append(mk('span', '', T.essai), bouton('chip-btn', t(JEUX[i] + 'T') + ' ▸', () => { closePanels(); $(JEUX[i]).click(); }));
      else pied.append(bouton('chip-btn', T.voir + ' ▸', () => ouvrir(null)));
      d.append(pied); L.append(d);
    });
    box.append(L);
  }

  /* ---------- Fiches de dépannage ---------- */
  const texte = (i, court) => { const [n, e] = tx().f[i], u = 'https://jeremy-grosjean.fr/#panne-' + IDS[i]; return court ? n + '\n' + u : n + '\n\n' + e.map((x, k) => (k + 1) + '. ' + x).join('\n') + '\n\n' + u; };
  function envoyer(i, zone) {
    const T = tx(), n = T.f[i][0], tact = matchMedia('(pointer: coarse)').matches; SND.key();
    /* Partage natif du téléphone ; s'il est refusé (fenêtre intégrée, navigateur ancien) ou absent : liens directs */
    if (navigator.share && tact && !zone.dataset.liens) { navigator.share({ title: n, text: texte(i) }).catch(e => { if (e && e.name !== 'AbortError') { zone.dataset.liens = '1'; envoyer(i, zone); } }); return; }
    if (!zone.hidden) { zone.hidden = true; return; }
    /* Texte trop long pour un lien : le titre et l'adresse suffisent */
    const q = encodeURIComponent, c = q(texte(i)).length > 1800 ? q(texte(i, true)) : q(texte(i)), lien = (s, h) => { const a = mk('a', 'chip-btn', s); a.href = h; if (/^https/.test(h)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; } return a; };
    zone.textContent = ''; zone.append(lien(T.mail, `mailto:?subject=${q(n)}&body=${c}`), lien('WhatsApp', 'https://wa.me/?text=' + c)); if (tact) zone.append(lien(T.sms, 'sms:?&body=' + c)); zone.hidden = false; zone.previousElementSibling.firstChild.setAttribute('aria-expanded', 'true'); zone.firstChild.focus();
  }
  function pannes(box) {
    const T = tx(), L = mk('div', 'faq-list tb-list fi-list'); box.textContent = ''; tete(box, T.fT, T.fS);
    T.f.forEach(([n, etapes], i) => {
      const d = mk('details'), s = mk('summary'), z = mk('span', 'fi-t'), ol = mk('ol', 'tb-steps'), row = mk('p', 'tb-row'), plus = mk('p', 'tb-row fi-env'), ic = mk('span', 'fi-i', IC[i]); ic.setAttribute('aria-hidden', 'true'); d.id = 'panne-' + IDS[i]; plus.hidden = true;
      z.append(mk('b', '', n)); s.append(ic, z); for (const x of etapes) ol.append(mk('li', '', x));
      const e = bouton('btn fi-b', T.env, () => { envoyer(i, plus); e.setAttribute('aria-expanded', String(!plus.hidden)); }), c = bouton('chip-btn', t('tbCopy'), () => copyText(texte(i)).then(ok => { toast(t(ok ? 'copied' : 'copyFail')); if (ok) SND.key(); }));
      e.setAttribute('aria-label', `${T.env} · ${n}`); c.setAttribute('aria-label', `${t('tbCopy')} · ${n}`); row.append(e, c); d.append(s, ol, row, plus); L.append(d);
    });
    box.append(L); tete(box, T.fG);
  }
  /* Ouvre la Boîte à outils sur les fiches ; avec un identifiant, la fiche demandée est dépliée (adresse /#panne-wifi) */
  function ouvrir(id) {
    closePanels(); setTimeout(() => {
      $('openTools').click(); $('tbTab2').click(); if (!id) return;
      setTimeout(() => { const d = $('panne-' + id); if (!d) return; d.open = true; d.querySelector('summary').focus({ preventScroll: true }); d.scrollIntoView({ block: 'nearest' }); }, 80);
    }, 60);
  }
  return { preuves, pannes, ouvrir, ids: IDS, liste: () => tx().f.map((x, i) => [x[0], () => ouvrir(IDS[i])]) };
};
