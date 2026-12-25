/* jeremy-grosjean.fr — Lot 19 : jeu « Plus d'Internet », la méthode de diagnostic réseau pas à pas
   (câble → adresse IP → passerelle → Internet → DNS → navigateur), et fenêtre « Me contacter » rangée en 3 groupes. Textes en 6 langues. */
(function (L) {
  'use strict';
  const D = {
    fr: {
      playN: (n) => `Jouer : ${n} mini-jeux`, tourPlayN: (n) => `${n} mini-jeux sur mon métier : support, systèmes, réseau et sécurité.`,
      verTitle: 'Version en ligne : voir le code correspondant sur GitHub',
      briefTiles: [["Titre obtenu", "Titre professionnel TAI", "niveau 4 (équivalent bac), obtenu en 2023"], null, null, null, ["Expérience", "Près de 4 ans en support", "dont près de 3 ans chez Bosch"], ["Lieu de travail", "Paris et Île-de-France", "Pontarlier · Besançon"], ["Mobilité", "Permis A et B", "véhicule personnel · ouvert à la mobilité géographique"], ["Codes officiels", '', "titre TAI obtenu"]], briefAvail: 'Disponible immédiatement',
      bootShort: [["ok", "TAI niveau 4 obtenu"], ["wait", ''], ["info", ''], ["info", '']], skipLink: 'Aller au contenu', extTip: s => `Vérifier la note sur ${s} (nouvel onglet)`, sizeShort: 'Texte', soundShort: 'Son', themeS: { auto: 'Auto', light: 'Clair', dark: 'Sombre' },
      photoAlt: "Photo de Jérémy Grosjean", pcBtn: "Mon parcours", pcTitle: "Mon parcours", pcSub: "Près de 4 ans en support informatique, après 7 ans en supervision 24 h/24.", pcGoalL: "Objectif", pcEdu: "Formation", skToolsT: "Outils que j’utilise", skLangT: "Langues", skLang: "Français : langue maternelle · Anglais : technique à l’écrit (je lis la documentation), en progression à l’oral", skVeilleT: "Veille", pcItems: [["job", "Nov. 2023 – sept. 2026", "Technicien informatique", "Bosch · Yzeure", ["Support N1/N2 sur site et à distance (bureaux, ateliers, lignes de production), suivi des tickets dans GLPI", "Préparation et configuration des postes, logiciels et périphériques ; masterisation et déploiement (Windows 10/11, Microsoft 365)", "Installation et mises à jour des outils métiers, maintenance et sécurité du parc", "Comptes et droits d’accès dans Active Directory, arrivées et départs", "Modes opératoires, process et guides utilisateurs, en lien avec l’équipe informatique"]], ["job", "Nov. 2022 – sept. 2023", "Technicien informatique itinérant, en alternance", "Scopus · Jouy-en-Josas", ["Interventions en autonomie chez les clients partout en France, et support à distance", "Préparation du matériel en atelier, installation et dépannage d’imprimantes, de systèmes de badges et de logiciels", "Sauvegarde et migration de bases SQL Server et Access", "Hotline, suivi des tickets dans GLPI et rapports d’intervention", "Formation des utilisateurs et tests des nouvelles versions logicielles"]], ["edu", "Mai 2022 – sept. 2023", "Titre professionnel Technicien d’assistance en informatique (niveau 4)", "Simplon (Île-de-France) · en alternance chez Scopus", []], ["job", "Janv. 2015 – mars 2022", "Opérateur de télésurveillance", "Excelium · Orvault", ["Supervision en temps réel de systèmes de sécurité, 24 h/24", "Traitement des alertes, appels clients et coordination des interventions"]], ["job", "Juin 2009 – nov. 2014", "Conseiller de vente et SAV", "The Phone House · Dijon", ["SAV : diagnostic, paramétrage et transfert de données"]]], pcGoal: "Devenir administrateur systèmes, réseaux et cybersécurité, idéalement en évoluant au sein de l’entreprise qui me recrute.", skTools: ["Windows 10/11", "Windows Server", "Microsoft 365", "Active Directory", "Hyper-V", "VMware", "GLPI", "Linux (Debian, Ubuntu)", "macOS", "iOS", "SQL Server", "MS Access", "TCP/IP", "Wi-Fi", "VPN", "IA générative"], skVeille: "IT-Connect · CERT-FR · LeMagIT", skSoftT: "Savoir-être", skSoft: "Autonome · rigoureux · pédagogue · travail en équipe · envie d’apprendre", skProjT: "Projet personnel", skProj: "Ce site, jeremy-grosjean.fr : HTML, CSS, JavaScript, Python, Bash, GitHub Actions",
      slotRange: "Créneaux de 8 h à 18 h · pause de 12 h à 13 h · heure de Paris", slotDurLbl: "Durée", slotDurs: ["15 min", "30 min", "45 min", "1 h", "1 h 30", "2 h", "3 h"],
      newTab: "(nouvel onglet)", qrAlt: "QR code : fiche contact de Jérémy Grosjean", qrSiteAlt: "QR code : https://jeremy-grosjean.fr", termCmd: "Commande", wmAppSubTouch: "Mail, Gmail, Outlook… installée sur cet appareil", dispBtn: "Affichage", slotDaysL: "Jours", recReplyL: "Réponse", recReply: "Sous 24 h, du lundi au vendredi", newsFrL: "En français", appShare: "Partager", updReady: "Nouvelle version du site", updBtn: "Mettre à jour", netOffVer: d => `Hors ligne · version du ${d}`, a2hsAsk: "Ajouter ce site à l’écran d’accueil ?", a2hsHow: "Comment", briefCta: "Ma fiche en 30 s", rncpL: "Codes officiels (RNCP) :", rncpOk: "titre obtenu", ctDelayShort: "Réponse sous 24 h, lun. au ven.", ctDelay: "Réponse sous 24 h, du lundi au vendredi",
      glQ: 'Chercher : DNS, VLAN, GPO…', glQLbl: 'Chercher un mot', glN: (n, t) => n === t ? `${t} mots` : `${n} / ${t}`, glNone: 'Aucun mot trouvé. Essayez « réseau » ou « mot de passe ».',
      wmApp: 'Ma messagerie', wmAppSub: 'Mail, Outlook, Thunderbird… installée sur l’ordinateur', keepLbl: 'Garder mon contact :',
      pickNoNetT: 'Plus d’Internet', pickNoNetD: 'Un utilisateur n’a plus Internet : vérifiez dans le bon ordre, du câble au navigateur.',
      niTag: (n, t) => `Poste ${n}/${t} · Réseau`, niMethodL: 'La méthode', niLogL: 'Vos vérifications',
      niSteps: ['Câble / Wi-Fi', 'Adresse IP', 'Passerelle', 'Internet', 'DNS'],
      niChecks: ['Regarder le câble ou le Wi-Fi (voyants, icône réseau)', 'Lancer ipconfig : le poste a-t-il une adresse IP ?', 'Faire un ping de la passerelle (le routeur)', 'Faire un ping d’une adresse Internet (8.8.8.8)', 'Lancer nslookup : les noms de sites sont-ils traduits ?'],
      niOk: ['Câble branché, voyant vert allumé.', 'ipconfig : adresse 192.168.1.42, passerelle 192.168.1.1.', 'ping 192.168.1.1 : 4 réponses sur 4.', 'ping 8.8.8.8 : 4 réponses sur 4 (14 ms).', 'nslookup jeremy-grosjean.fr : adresse trouvée.'],
      niBad: ['Réinstaller Windows', 'Remplacer l’ordinateur', 'Redémarrer le serveur de l’entreprise', 'Désinstaller l’antivirus'],
      niAskStep: 'Que vérifiez-vous maintenant ?', niFound: (c) => `Cause trouvée : ${c}. Que faites-vous ?`, niAskEnd: 'Câble, IP, passerelle, Internet et DNS : tout répond. Où chercher ?',
      niGood: 'Bonne méthode : on vérifie couche par couche, du câble vers Internet.', niFoundL: 'Bien vu : voilà où ça bloque.',
      niEarly: (s) => `Trop tôt : on part du bas. Il faut d’abord vérifier : ${s}.`,
      niRash: 'Action lourde sans diagnostic : on vérifie avant d’agir, sans risquer les données de l’utilisateur.',
      niCasePts: (p, m) => `(${p}/${m} pts pour ce poste)`, niNext: 'Poste suivant', niEnd: 'Voir le résultat',
      niDoneTitle: 'Méthode de diagnostic', niDoneMsg: (s, m) => `Score : ${s} sur ${m}.`,
      niMethod: 'À retenir : du bas vers le haut, câble → adresse IP → passerelle → Internet → DNS → navigateur.',
      niScen: [
        { who: 'Sophie, comptabilité', t: 'Plus rien ne marche : ni Internet, ni le serveur de fichiers.', ko: 'Voyant de la prise éteint, icône réseau barrée : le câble est débranché.', cause: 'le câble réseau est débranché',
          fix: [['Rebrancher le câble (ou le changer) et vérifier que le voyant s’allume', 'Bien vu : la panne était physique, c’est la couche la plus basse.'], ['Réinstaller le pilote de la carte réseau', 'Inutile : le pilote fonctionne, c’est le câble qui est débranché.'], ['Redémarrer la box Internet de l’entreprise', 'La box n’y est pour rien : un seul poste est touché et son câble est débranché.']] },
        { who: 'Karim, accueil', t: 'Mon PC affiche « Aucun accès Internet » depuis ce matin.', ko: 'ipconfig : adresse 169.254.12.7, le poste n’a pas reçu d’adresse du serveur DHCP.', cause: 'le poste n’a pas obtenu d’adresse IP (DHCP)',
          fix: [['Lancer ipconfig /release puis ipconfig /renew, et vérifier le serveur DHCP si ça ne suffit pas', 'Exact : une adresse en 169.254 veut dire que le DHCP n’a pas répondu.'], ['Saisir une adresse IP fixe prise au hasard', 'Risqué : une adresse prise au hasard peut entrer en conflit avec un autre appareil.'], ['Changer le serveur DNS', 'Le DNS vient après : sans adresse IP valide, rien ne peut fonctionner.']] },
        { who: 'Léa, ressources humaines', t: 'Tout le bureau du 2e étage a perdu le réseau en même temps.', ko: 'ping 192.168.1.1 : délai d’attente dépassé, la passerelle (le routeur) ne répond pas.', cause: 'la passerelle ne répond pas',
          fix: [['Vérifier que le routeur ou le switch de l’étage est allumé et branché, puis prévenir l’équipe réseau', 'Oui : plusieurs postes touchés en même temps, c’est un équipement commun.'], ['Réinstaller Windows sur un des postes', 'Non : tout l’étage est touché, le problème ne vient pas d’un poste.'], ['Vider le cache DNS de chaque poste', 'Le DNS n’est pas en cause : même la passerelle ne répond pas.']] },
        { who: 'Marc, direction', t: 'Les sites Internet ne s’ouvrent plus, mais l’imprimante du bureau marche.', ko: 'ping 8.8.8.8 : délai d’attente dépassé, alors que la passerelle répond : la sortie vers Internet est coupée.', cause: 'la connexion Internet de l’entreprise est coupée',
          fix: [['Regarder les voyants de la box, consulter la page d’incidents de l’opérateur et lui ouvrir un ticket', 'Bien : le réseau interne fonctionne, la coupure est chez le fournisseur d’accès.'], ['Changer le câble du poste', 'Le câble va bien : la passerelle répond.'], ['Désactiver le pare-feu du poste', 'À éviter : ça affaiblit la sécurité et ne règle pas une coupure chez l’opérateur.']] },
        { who: 'Inès, service commercial', t: 'Le navigateur affiche « Ce site est inaccessible » pour tous les sites.', ko: 'nslookup jeremy-grosjean.fr : le serveur DNS ne répond pas, alors que le ping de 8.8.8.8 fonctionne.', cause: 'le serveur DNS ne répond pas',
          fix: [['Vérifier le serveur DNS du poste (ipconfig /all), le corriger, puis lancer ipconfig /flushdns', 'Exact : Internet répond, mais les noms ne sont plus traduits en adresses.'], ['Remplacer la carte réseau', 'La carte fonctionne : le ping vers Internet répond.'], ['Redémarrer la box Internet', 'La connexion marche (le ping de 8.8.8.8 répond) : c’est le DNS qui ne répond pas.']] },
        { who: 'Thomas, logistique', t: 'Aucun site ne s’ouvre dans le navigateur, mais Teams fonctionne.', ko: '', cause: '',
          fix: [['Vérifier les réglages de proxy du navigateur et de Windows', 'Bien vu : le réseau marche, seul le navigateur passe par un proxy mal réglé.'], ['Réinstaller Windows', 'Beaucoup trop lourd : le réseau fonctionne, le problème vient d’un réglage.'], ['Changer le câble réseau', 'Le câble va bien : tout répond jusqu’au DNS.']] }
      ]
    },
    en: {
      playN: (n) => `Play: ${n} mini-games`, tourPlayN: (n) => `${n} mini-games about my job: support, systems, network and security.`,
      verTitle: 'Live version: see the matching code on GitHub',
      briefTiles: [["Title earned", "Professional title TAI", "level 4 (high-school diploma level), earned in 2023"], null, null, null, ["Experience", "Almost 4 years in support", "nearly 3 years at Bosch"], ["Workplace", "Paris and Île-de-France", "Pontarlier · Besançon"], ["Mobility", "A and B licences", "own vehicle · open to geographic mobility"], ["Official codes", '', "TAI title earned"]], briefAvail: 'Available now',
      bootShort: [["ok", "TAI level 4 earned"], ["wait", ''], ["info", "4 d work / 1 d training"], ["info", '']], skipLink: 'Skip to content', extTip: s => `Check the grade on ${s} (opens in a new tab)`, sizeShort: 'Text', soundShort: 'Sound', themeS: { auto: 'Auto', light: 'Light', dark: 'Dark' },
      photoAlt: "Photo of Jérémy Grosjean", pcBtn: "My career", pcTitle: "My career", pcSub: "Almost 4 years in IT support, after 7 years in 24/7 monitoring.", pcGoalL: "Goal", pcEdu: "Training", skToolsT: "Tools I use", skLangT: "Languages", skLang: "French: native · English: technical in writing (I read documentation), improving when speaking", skVeilleT: "Tech watch", pcItems: [["job", "Nov 2023 – Sep 2026", "IT technician", "Bosch · Yzeure", ["Level 1/2 support on site and remotely (offices, workshops, production lines), ticket tracking in GLPI", "Preparing and configuring workstations, software and peripherals; imaging and deployment (Windows 10/11, Microsoft 365)", "Installing and updating business applications, maintaining and securing the IT estate", "Accounts and access rights in Active Directory, onboarding and offboarding", "Procedures, processes and user guides, working with the IT team"]], ["job", "Nov 2022 – Sep 2023", "Field IT technician, work-study", "Scopus · Jouy-en-Josas", ["Independent on-site work at customers all over France, plus remote support", "Preparing equipment in the workshop, installing and troubleshooting printers, badge systems and software", "Backup and migration of SQL Server and Access databases", "Hotline, ticket tracking in GLPI and intervention reports", "User training and testing of new software versions"]], ["edu", "May 2022 – Sep 2023", "French professional title: IT support technician (TAI, level 4)", "Simplon (Île-de-France) · work-study at Scopus", []], ["job", "Jan 2015 – Mar 2022", "Security monitoring operator", "Excelium · Orvault", ["Real-time monitoring of security systems, 24/7", "Handling alerts and customer calls, coordinating interventions"]], ["job", "Jun 2009 – Nov 2014", "Sales and after-sales advisor", "The Phone House · Dijon", ["After-sales service: diagnosis, setup and data transfer"]]], pcGoal: "To become a systems, network and cybersecurity administrator, ideally by growing within the company that hires me.", skTools: ["Windows 10/11", "Windows Server", "Microsoft 365", "Active Directory", "Hyper-V", "VMware", "GLPI", "Linux (Debian, Ubuntu)", "macOS", "iOS", "SQL Server", "MS Access", "TCP/IP", "Wi-Fi", "VPN", "Generative AI"], skVeille: "IT-Connect · CERT-FR · LeMagIT", skSoftT: "Soft skills", skSoft: "Independent · rigorous · good at explaining · team player · eager to learn", skProjT: "Personal project", skProj: "This website, jeremy-grosjean.fr: HTML, CSS, JavaScript, Python, Bash, GitHub Actions",
      slotRange: "Slots from 8 am to 6 pm · lunch break 12 to 1 pm · Paris time", slotDurLbl: "Length", slotDurs: ["15 min", "30 min", "45 min", "1 h", "1 h 30", "2 h", "3 h"],
      newTab: "(opens in a new tab)", qrAlt: "QR code: Jérémy Grosjean’s contact card", qrSiteAlt: "QR code: https://jeremy-grosjean.fr", termCmd: "Command", wmAppSubTouch: "Mail, Gmail, Outlook… installed on this device", dispBtn: "Display", slotDaysL: "Days", recReplyL: "Reply", recReply: "Within 24 hours, Monday to Friday", newsFrL: "In French", appShare: "Share", updReady: "New version of the site", updBtn: "Update", netOffVer: d => `Offline · version of ${d}`, a2hsAsk: "Add this site to your Home Screen?", a2hsHow: "How", briefCta: "My profile in 30 s", rncpL: "Official codes (RNCP):", rncpOk: "title earned", ctDelayShort: "Reply within 24 h, Mon–Fri", ctDelay: "Reply within 24 hours, Monday to Friday",
      glQ: 'Search: DNS, VLAN, GPO…', glQLbl: 'Search a word', glN: (n, t) => n === t ? `${t} words` : `${n} / ${t}`, glNone: 'No word found. Try “network” or “password”.',
      wmApp: 'My mail app', wmAppSub: 'Mail, Outlook, Thunderbird… installed on this computer', keepLbl: 'Keep my contact:',
      pickNoNetT: 'No more Internet', pickNoNetD: 'A user has lost the Internet: check things in the right order, from the cable to the browser.',
      niTag: (n, t) => `Computer ${n}/${t} · Network`, niMethodL: 'The method', niLogL: 'Your checks',
      niSteps: ['Cable / Wi-Fi', 'IP address', 'Gateway', 'Internet', 'DNS'],
      niChecks: ['Look at the cable or Wi-Fi (lights, network icon)', 'Run ipconfig: does the computer have an IP address?', 'Ping the gateway (the router)', 'Ping an Internet address (8.8.8.8)', 'Run nslookup: are website names resolved?'],
      niOk: ['Cable plugged in, green light on.', 'ipconfig: address 192.168.1.42, gateway 192.168.1.1.', 'ping 192.168.1.1: 4 replies out of 4.', 'ping 8.8.8.8: 4 replies out of 4 (14 ms).', 'nslookup jeremy-grosjean.fr: address found.'],
      niBad: ['Reinstall Windows', 'Replace the computer', 'Restart the company server', 'Uninstall the antivirus'],
      niAskStep: 'What do you check now?', niFound: (c) => `Cause found: ${c}. What do you do?`, niAskEnd: 'Cable, IP, gateway, Internet and DNS: everything answers. Where do you look?',
      niGood: 'Good method: check layer by layer, from the cable up to the Internet.', niFoundL: 'Well spotted: this is where it breaks.',
      niEarly: (s) => `Too early: start from the bottom. First check: ${s}.`,
      niRash: 'A heavy action without a diagnosis: check before acting, without risking the user’s data.',
      niCasePts: (p, m) => `(${p}/${m} pts for this computer)`, niNext: 'Next computer', niEnd: 'See the result',
      niDoneTitle: 'Troubleshooting method', niDoneMsg: (s, m) => `Score: ${s} out of ${m}.`,
      niMethod: 'Remember: bottom up, cable → IP address → gateway → Internet → DNS → browser.',
      niScen: [
        { who: 'Sophie, accounting', t: 'Nothing works any more: no Internet, no file server.', ko: 'Socket light off, network icon crossed out: the cable is unplugged.', cause: 'the network cable is unplugged',
          fix: [['Plug the cable back in (or replace it) and check the light comes on', 'Well spotted: the fault was physical, the lowest layer.'], ['Reinstall the network card driver', 'No need: the driver works, the cable is unplugged.'], ['Restart the company Internet box', 'The box isn’t the problem: only one computer is affected and its cable is unplugged.']] },
        { who: 'Karim, reception', t: 'My PC has shown “No Internet access” since this morning.', ko: 'ipconfig: address 169.254.12.7, the computer got no address from the DHCP server.', cause: 'the computer didn’t get an IP address (DHCP)',
          fix: [['Run ipconfig /release then ipconfig /renew, and check the DHCP server if that isn’t enough', 'Right: a 169.254 address means DHCP didn’t answer.'], ['Type in a random fixed IP address', 'Risky: a random address can clash with another device.'], ['Change the DNS server', 'DNS comes later: without a valid IP address nothing can work.']] },
        { who: 'Léa, human resources', t: 'The whole 2nd-floor office lost the network at the same time.', ko: 'ping 192.168.1.1: request timed out, the gateway (the router) doesn’t answer.', cause: 'the gateway doesn’t answer',
          fix: [['Check the floor’s router or switch is powered and plugged in, then alert the network team', 'Yes: several computers hit at once means shared equipment.'], ['Reinstall Windows on one computer', 'No: the whole floor is affected, it isn’t one computer.'], ['Clear the DNS cache on every computer', 'DNS isn’t the cause: even the gateway doesn’t answer.']] },
        { who: 'Marc, management', t: 'Websites won’t open any more, but the office printer works.', ko: 'ping 8.8.8.8: request timed out while the gateway answers: the way out to the Internet is cut.', cause: 'the company Internet connection is down',
          fix: [['Look at the box lights, check the provider’s outage page and open a ticket with them', 'Good: the internal network works, the outage is at the Internet provider.'], ['Replace the computer’s cable', 'The cable is fine: the gateway answers.'], ['Turn off the computer’s firewall', 'Avoid it: it weakens security and doesn’t fix a provider outage.']] },
        { who: 'Inès, sales', t: 'The browser says “This site can’t be reached” for every site.', ko: 'nslookup jeremy-grosjean.fr: the DNS server doesn’t answer, while ping 8.8.8.8 works.', cause: 'the DNS server doesn’t answer',
          fix: [['Check the computer’s DNS server (ipconfig /all), fix it, then run ipconfig /flushdns', 'Right: the Internet answers, but names are no longer turned into addresses.'], ['Replace the network card', 'The card works: the ping to the Internet answers.'], ['Restart the Internet box', 'The connection works (ping 8.8.8.8 answers): it’s DNS that doesn’t answer.']] },
        { who: 'Thomas, logistics', t: 'No website opens in the browser, but Teams works.', ko: '', cause: '',
          fix: [['Check the proxy settings in the browser and in Windows', 'Well spotted: the network works, only the browser goes through a badly set proxy.'], ['Reinstall Windows', 'Far too heavy: the network works, it’s a setting.'], ['Replace the network cable', 'The cable is fine: everything answers up to DNS.']] }
      ]
    },
    'zh-Hans': {
      playN: (n) => `玩：${n} 个小游戏`, tourPlayN: (n) => `${n} 个与我的职业相关的小游戏：技术支持、系统、网络和安全。`,
      verTitle: '当前在线版本：在 GitHub 上查看对应代码',
      briefTiles: [["已获资格", "TAI 职业资格", "4 级（相当于高中毕业），2023 年取得"], null, null, null, ["经验", "近 4 年 IT 支持", "其中近 3 年在博世"], ["工作地点", "巴黎及法兰西岛", "蓬塔尔利耶 · 贝桑松"], ["出行", "A 和 B 驾照", "自有车辆 · 可接受异地工作"], ["官方编码", '', "已获 TAI 资格"]], briefAvail: '可立即入职',
      bootShort: [["ok", "已获 TAI 4 级资格"], ["wait", ''], ["info", "4 天企业 / 1 天培训"], ["info", '']], skipLink: '跳到主要内容', extTip: s => `在 ${s} 查看评分（新标签页）`, sizeShort: '字号', soundShort: '声音', themeS: { auto: '自动', light: '浅色', dark: '深色' },
      photoAlt: "Jérémy Grosjean 的照片", pcBtn: "我的经历", pcTitle: "我的经历", pcSub: "近 4 年 IT 支持经验，此前有 7 年 24 小时监控经验。", pcGoalL: "目标", pcEdu: "培训", skToolsT: "我使用的工具", skLangT: "语言", skLang: "法语：母语 · 英语：技术英语书面良好（阅读技术文档），口语正在提高", skVeilleT: "技术关注", pcItems: [["job", "2023 年 11 月 – 2026 年 9 月", "IT 技术员", "博世（Bosch）· Yzeure", ["现场和远程提供一线/二线支持（办公室、车间、生产线），在 GLPI 中跟踪工单", "准备和配置工作站、软件及外设；制作镜像并部署（Windows 10/11、Microsoft 365）", "安装和更新业务软件，维护 IT 资产并保障安全", "在 Active Directory 中管理账户和访问权限，办理入职和离职", "编写操作流程、制度和用户指南，与 IT 团队协作"]], ["job", "2022 年 11 月 – 2023 年 9 月", "流动 IT 技术员（工学交替）", "Scopus · Jouy-en-Josas", ["独立前往法国各地客户现场，并提供远程支持", "在工作间准备设备，安装和排查打印机、门禁卡系统及软件故障", "备份和迁移 SQL Server 与 Access 数据库", "热线支持，在 GLPI 中跟踪工单并撰写服务报告", "培训用户并测试软件新版本"]], ["edu", "2022 年 5 月 – 2023 年 9 月", "法国 TAI 职业资格（IT 支持技术员，4 级）", "Simplon（法兰西岛）· 在 Scopus 工学交替", []], ["job", "2015 年 1 月 – 2022 年 3 月", "安防监控操作员", "Excelium · Orvault", ["24 小时实时监控安防系统", "处理警报和客户来电，协调现场干预"]], ["job", "2009 年 6 月 – 2014 年 11 月", "销售与售后顾问", "The Phone House · Dijon", ["售后服务：故障诊断、设置和数据迁移"]]], pcGoal: "成为系统、网络与网络安全管理员，最好能在录用我的企业内部发展。", skTools: ["Windows 10/11", "Windows Server", "Microsoft 365", "Active Directory", "Hyper-V", "VMware", "GLPI", "Linux (Debian, Ubuntu)", "macOS", "iOS", "SQL Server", "MS Access", "TCP/IP", "Wi-Fi", "VPN", "生成式 AI"], skVeille: "IT-Connect · CERT-FR · LeMagIT", skSoftT: "个人素质", skSoft: "独立 · 严谨 · 善于讲解 · 团队合作 · 乐于学习", skProjT: "个人项目", skProj: "本网站 jeremy-grosjean.fr：HTML、CSS、JavaScript、Python、Bash、GitHub Actions",
      slotRange: "可选时间 8:00–18:00 · 12:00–13:00 午休 · 巴黎时间", slotDurLbl: "时长", slotDurs: ["15 分钟", "30 分钟", "45 分钟", "1 小时", "1.5 小时", "2 小时", "3 小时"],
      newTab: "（在新标签页中打开）", qrAlt: "二维码：Jérémy Grosjean 的联系人名片", qrSiteAlt: "二维码：https://jeremy-grosjean.fr", termCmd: "命令", wmAppSubTouch: "本设备上安装的 Mail、Gmail、Outlook…", dispBtn: "显示", slotDaysL: "日期", recReplyL: "回复", recReply: "工作日 24 小时内", newsFrL: "法语", appShare: "分享", updReady: "网站有新版本", updBtn: "更新", netOffVer: d => `离线 · ${d} 的版本`, a2hsAsk: "把本网站添加到主屏幕？", a2hsHow: "怎么做", briefCta: "30 秒了解我", rncpL: "官方编码（RNCP）：", rncpOk: "已获资格", ctDelayShort: "工作日 24 小时内回复", ctDelay: "工作日 24 小时内回复",
      glQ: '搜索：DNS、VLAN、GPO…', glQLbl: '搜索词语', glN: (n, t) => n === t ? `${t} 个词` : `${n} / ${t}`, glNone: '没有找到。试试“网络”或“密码”。',
      wmApp: '本机邮件应用', wmAppSub: '电脑上安装的 Mail、Outlook、Thunderbird 等', keepLbl: '保存我的联系方式：',
      pickNoNetT: '上不了网', pickNoNetD: '用户上不了网：按正确顺序排查，从网线到浏览器。',
      niTag: (n, t) => `电脑 ${n}/${t} · 网络`, niMethodL: '排查方法', niLogL: '你的检查',
      niSteps: ['网线 / Wi-Fi', 'IP 地址', '网关', '互联网', 'DNS'],
      niChecks: ['查看网线或 Wi-Fi（指示灯、网络图标）', '运行 ipconfig：电脑有 IP 地址吗？', 'ping 网关（路由器）', 'ping 一个互联网地址（8.8.8.8）', '运行 nslookup：网站名称能解析吗？'],
      niOk: ['网线已插好，绿灯亮着。', 'ipconfig：地址 192.168.1.42，网关 192.168.1.1。', 'ping 192.168.1.1：4 次全部回复。', 'ping 8.8.8.8：4 次全部回复（14 毫秒）。', 'nslookup jeremy-grosjean.fr：找到地址。'],
      niBad: ['重装 Windows', '更换电脑', '重启公司服务器', '卸载杀毒软件'],
      niAskStep: '现在检查什么？', niFound: (c) => `找到原因：${c}。你怎么处理？`, niAskEnd: '网线、IP、网关、互联网和 DNS 都正常。该去哪里找？',
      niGood: '方法正确：逐层检查，从网线到互联网。', niFoundL: '发现得好：问题就在这里。',
      niEarly: (s) => `太早了：要从底层开始。先检查：${s}。`,
      niRash: '没有诊断就采取重大操作：先检查再动手，不要让用户的数据冒风险。',
      niCasePts: (p, m) => `（这台电脑得 ${p}/${m} 分）`, niNext: '下一台电脑', niEnd: '查看结果',
      niDoneTitle: '排查方法', niDoneMsg: (s, m) => `得分：${s} / ${m}。`,
      niMethod: '记住：从下往上，网线 → IP 地址 → 网关 → 互联网 → DNS → 浏览器。',
      niScen: [
        { who: 'Sophie，财务部', t: '什么都用不了：上不了网，也连不上文件服务器。', ko: '网口指示灯熄灭，网络图标打叉：网线没插。', cause: '网线没插好',
          fix: [['重新插好网线（或更换），确认指示灯亮起', '发现得好：故障在物理层，也就是最底层。'], ['重装网卡驱动', '没必要：驱动正常，是网线没插。'], ['重启公司的宽带路由器', '与路由器无关：只有一台电脑受影响，而且它的网线没插。']] },
        { who: 'Karim，前台', t: '我的电脑从今天早上开始显示“无法访问互联网”。', ko: 'ipconfig：地址 169.254.12.7，电脑没有从 DHCP 服务器获得地址。', cause: '电脑没有获得 IP 地址（DHCP）',
          fix: [['运行 ipconfig /release 再运行 ipconfig /renew，不行的话检查 DHCP 服务器', '正确：169.254 开头的地址说明 DHCP 没有回应。'], ['随便填一个固定 IP 地址', '有风险：随便填的地址可能和其他设备冲突。'], ['更换 DNS 服务器', 'DNS 在后面：没有有效的 IP 地址，什么都用不了。']] },
        { who: 'Léa，人力资源部', t: '二楼整个办公室同时断网了。', ko: 'ping 192.168.1.1：请求超时，网关（路由器）没有回应。', cause: '网关没有回应',
          fix: [['检查楼层的路由器或交换机是否通电并接好，然后通知网络团队', '对：多台电脑同时出问题，说明是共用设备。'], ['在其中一台电脑上重装 Windows', '不对：整层楼都受影响，问题不在某一台电脑。'], ['清空每台电脑的 DNS 缓存', '不是 DNS 的问题：连网关都没有回应。']] },
        { who: 'Marc，管理层', t: '网站都打不开了，但办公室的打印机能用。', ko: 'ping 8.8.8.8：请求超时，而网关有回应：通往互联网的出口断了。', cause: '公司的互联网连接中断了',
          fix: [['查看宽带路由器的指示灯，查看运营商的故障页面，并向运营商报修', '很好：内部网络正常，故障在网络运营商那边。'], ['更换这台电脑的网线', '网线没问题：网关有回应。'], ['关闭电脑的防火墙', '不要这样做：会削弱安全性，也解决不了运营商的故障。']] },
        { who: 'Inès，销售部', t: '浏览器打开所有网站都显示“无法访问此网站”。', ko: 'nslookup jeremy-grosjean.fr：DNS 服务器没有回应，而 ping 8.8.8.8 正常。', cause: 'DNS 服务器没有回应',
          fix: [['检查电脑的 DNS 服务器（ipconfig /all），改正后运行 ipconfig /flushdns', '正确：互联网能通，但域名无法再解析成地址。'], ['更换网卡', '网卡正常：ping 互联网有回应。'], ['重启宽带路由器', '连接是通的（ping 8.8.8.8 有回应）：是 DNS 没有回应。']] },
        { who: 'Thomas，物流部', t: '浏览器打不开任何网站，但 Teams 能用。', ko: '', cause: '',
          fix: [['检查浏览器和 Windows 的代理设置', '发现得好：网络正常，只有浏览器走了设置错误的代理。'], ['重装 Windows', '太重了：网络正常，问题出在一个设置上。'], ['更换网线', '网线没问题：一直到 DNS 都有回应。']] }
      ]
    },
    'zh-Hant': {
      playN: (n) => `玩：${n} 個小遊戲`, tourPlayN: (n) => `${n} 個與我的職業相關的小遊戲：技術支援、系統、網路和資安。`,
      verTitle: '目前上線版本：在 GitHub 上查看對應程式碼',
      briefTiles: [["已取得資格", "TAI 職業資格", "第 4 級（相當於高中畢業），2023 年取得"], null, null, null, ["經驗", "近 4 年 IT 支援", "其中近 3 年在博世"], ["工作地點", "巴黎及法蘭西島", "蓬塔爾利耶 · 貝桑松"], ["交通", "A 和 B 駕照", "自有車輛 · 可接受異地工作"], ["官方編碼", '', "已取得 TAI 資格"]], briefAvail: '可立即到職',
      bootShort: [["ok", "已取得 TAI 第 4 級"], ["wait", ''], ["info", "4 天企業 / 1 天上課"], ["info", '']], skipLink: '跳到主要內容', extTip: s => `在 ${s} 查看評分（新分頁）`, sizeShort: '字級', soundShort: '聲音', themeS: { auto: '自動', light: '淺色', dark: '深色' },
      photoAlt: "Jérémy Grosjean 的照片", pcBtn: "我的經歷", pcTitle: "我的經歷", pcSub: "近 4 年 IT 支援經驗，之前有 7 年 24 小時監控經驗。", pcGoalL: "目標", pcEdu: "培訓", skToolsT: "我使用的工具", skLangT: "語言", skLang: "法語：母語 · 英語：技術英語書面良好（閱讀技術文件），口說持續進步中", skVeilleT: "技術關注", pcItems: [["job", "2023 年 11 月 – 2026 年 9 月", "IT 技術員", "博世（Bosch）· Yzeure", ["到場與遠端提供第一線/第二線支援（辦公室、工廠、生產線），於 GLPI 追蹤工單", "準備與設定工作站、軟體及周邊設備；製作映像並部署（Windows 10/11、Microsoft 365）", "安裝與更新業務軟體，維護 IT 資產並確保安全", "在 Active Directory 管理帳號與存取權限，處理到職與離職", "撰寫作業流程、制度與使用者指南，與 IT 團隊合作"]], ["job", "2022 年 11 月 – 2023 年 9 月", "外勤 IT 技術員（建教合作）", "Scopus · Jouy-en-Josas", ["獨立前往法國各地客戶現場，並提供遠端支援", "在工作室準備設備，安裝與排除印表機、門禁卡系統及軟體問題", "備份與遷移 SQL Server 與 Access 資料庫", "客服專線，於 GLPI 追蹤工單並撰寫服務報告", "培訓使用者並測試軟體新版本"]], ["edu", "2022 年 5 月 – 2023 年 9 月", "法國 TAI 職業資格（IT 支援技術員，第 4 級）", "Simplon（法蘭西島）· 在 Scopus 建教合作", []], ["job", "2015 年 1 月 – 2022 年 3 月", "保全監控操作員", "Excelium · Orvault", ["24 小時即時監控保全系統", "處理警報與客戶來電，協調現場處理"]], ["job", "2009 年 6 月 – 2014 年 11 月", "銷售與售後顧問", "The Phone House · Dijon", ["售後服務：故障診斷、設定與資料轉移"]]], pcGoal: "成為系統、網路與資安管理員，最好能在錄用我的企業內部發展。", skTools: ["Windows 10/11", "Windows Server", "Microsoft 365", "Active Directory", "Hyper-V", "VMware", "GLPI", "Linux (Debian, Ubuntu)", "macOS", "iOS", "SQL Server", "MS Access", "TCP/IP", "Wi-Fi", "VPN", "生成式 AI"], skVeille: "IT-Connect · CERT-FR · LeMagIT", skSoftT: "個人特質", skSoft: "獨立 · 嚴謹 · 善於說明 · 團隊合作 · 樂於學習", skProjT: "個人專案", skProj: "本網站 jeremy-grosjean.fr：HTML、CSS、JavaScript、Python、Bash、GitHub Actions",
      slotRange: "可選時段 8:00–18:00 · 12:00–13:00 午休 · 巴黎時間", slotDurLbl: "時長", slotDurs: ["15 分鐘", "30 分鐘", "45 分鐘", "1 小時", "1.5 小時", "2 小時", "3 小時"],
      newTab: "（在新分頁開啟）", qrAlt: "QR 碼：Jérémy Grosjean 的聯絡人名片", qrSiteAlt: "QR 碼：https://jeremy-grosjean.fr", termCmd: "指令", wmAppSubTouch: "本裝置上安裝的 Mail、Gmail、Outlook…", dispBtn: "顯示", slotDaysL: "日期", recReplyL: "回覆", recReply: "平日 24 小時內", newsFrL: "法文", appShare: "分享", updReady: "網站有新版本", updBtn: "更新", netOffVer: d => `離線 · ${d} 的版本`, a2hsAsk: "把本網站加入主畫面？", a2hsHow: "怎麼做", briefCta: "30 秒認識我", rncpL: "官方編碼（RNCP）：", rncpOk: "已取得資格", ctDelayShort: "平日 24 小時內回覆", ctDelay: "平日 24 小時內回覆",
      glQ: '搜尋：DNS、VLAN、GPO…', glQLbl: '搜尋詞語', glN: (n, t) => n === t ? `${t} 個詞` : `${n} / ${t}`, glNone: '找不到。試試「網路」或「密碼」。',
      wmApp: '本機郵件程式', wmAppSub: '電腦上安裝的 Mail、Outlook、Thunderbird 等', keepLbl: '儲存我的聯絡方式：',
      pickNoNetT: '上不了網', pickNoNetD: '使用者上不了網：依正確順序檢查，從網路線到瀏覽器。',
      niTag: (n, t) => `電腦 ${n}/${t} · 網路`, niMethodL: '檢查方法', niLogL: '你的檢查',
      niSteps: ['網路線 / Wi-Fi', 'IP 位址', '閘道', '網際網路', 'DNS'],
      niChecks: ['查看網路線或 Wi-Fi（指示燈、網路圖示）', '執行 ipconfig：電腦有 IP 位址嗎？', 'ping 閘道（路由器）', 'ping 一個網際網路位址（8.8.8.8）', '執行 nslookup：網站名稱能解析嗎？'],
      niOk: ['網路線已插好，綠燈亮著。', 'ipconfig：位址 192.168.1.42，閘道 192.168.1.1。', 'ping 192.168.1.1：4 次全部回應。', 'ping 8.8.8.8：4 次全部回應（14 毫秒）。', 'nslookup jeremy-grosjean.fr：找到位址。'],
      niBad: ['重灌 Windows', '更換電腦', '重新啟動公司伺服器', '移除防毒軟體'],
      niAskStep: '現在要檢查什麼？', niFound: (c) => `找到原因：${c}。你要怎麼處理？`, niAskEnd: '網路線、IP、閘道、網際網路和 DNS 都正常。該去哪裡找？',
      niGood: '方法正確：逐層檢查，從網路線到網際網路。', niFoundL: '看得好：問題就在這裡。',
      niEarly: (s) => `太早了：要從底層開始。先檢查：${s}。`,
      niRash: '沒有診斷就採取重大動作：先檢查再處理，不要讓使用者的資料冒險。',
      niCasePts: (p, m) => `（這台電腦得 ${p}/${m} 分）`, niNext: '下一台電腦', niEnd: '查看結果',
      niDoneTitle: '檢查方法', niDoneMsg: (s, m) => `分數：${s} / ${m}。`,
      niMethod: '記住：由下往上，網路線 → IP 位址 → 閘道 → 網際網路 → DNS → 瀏覽器。',
      niScen: [
        { who: 'Sophie，會計部', t: '什麼都不能用：上不了網，也連不到檔案伺服器。', ko: '網路孔指示燈熄滅，網路圖示打叉：網路線沒插。', cause: '網路線沒插好',
          fix: [['重新插好網路線（或更換），確認指示燈亮起', '看得好：故障在實體層，也就是最底層。'], ['重新安裝網路卡驅動程式', '沒必要：驅動程式正常，是網路線沒插。'], ['重新啟動公司的寬頻分享器', '與分享器無關：只有一台電腦受影響，而且它的網路線沒插。']] },
        { who: 'Karim，櫃台', t: '我的電腦從今天早上開始顯示「沒有網際網路存取」。', ko: 'ipconfig：位址 169.254.12.7，電腦沒有從 DHCP 伺服器取得位址。', cause: '電腦沒有取得 IP 位址（DHCP）',
          fix: [['執行 ipconfig /release 再執行 ipconfig /renew，不行的話檢查 DHCP 伺服器', '正確：169.254 開頭的位址表示 DHCP 沒有回應。'], ['隨便輸入一個固定 IP 位址', '有風險：隨便輸入的位址可能和其他裝置衝突。'], ['更換 DNS 伺服器', 'DNS 在後面：沒有有效的 IP 位址，什麼都不能用。']] },
        { who: 'Léa，人力資源部', t: '二樓整間辦公室同時斷網了。', ko: 'ping 192.168.1.1：要求等候逾時，閘道（路由器）沒有回應。', cause: '閘道沒有回應',
          fix: [['檢查樓層的路由器或交換器是否有電並接好，然後通知網路團隊', '對：多台電腦同時出問題，表示是共用設備。'], ['在其中一台電腦重灌 Windows', '不對：整層樓都受影響，問題不在某一台電腦。'], ['清除每台電腦的 DNS 快取', '不是 DNS 的問題：連閘道都沒有回應。']] },
        { who: 'Marc，管理層', t: '網站都打不開了，但辦公室的印表機可以用。', ko: 'ping 8.8.8.8：要求等候逾時，但閘道有回應：通往網際網路的出口斷了。', cause: '公司的網際網路連線中斷了',
          fix: [['查看分享器的指示燈，查看電信業者的故障頁面，並向業者報修', '很好：內部網路正常，故障在網路業者那邊。'], ['更換這台電腦的網路線', '網路線沒問題：閘道有回應。'], ['關閉電腦的防火牆', '不要這樣做：會降低安全性，也解決不了業者的故障。']] },
        { who: 'Inès，業務部', t: '瀏覽器開所有網站都顯示「無法連上這個網站」。', ko: 'nslookup jeremy-grosjean.fr：DNS 伺服器沒有回應，但 ping 8.8.8.8 正常。', cause: 'DNS 伺服器沒有回應',
          fix: [['檢查電腦的 DNS 伺服器（ipconfig /all），修正後執行 ipconfig /flushdns', '正確：網際網路能通，但網域名稱無法再解析成位址。'], ['更換網路卡', '網路卡正常：ping 網際網路有回應。'], ['重新啟動分享器', '連線是通的（ping 8.8.8.8 有回應）：是 DNS 沒有回應。']] },
        { who: 'Thomas，物流部', t: '瀏覽器打不開任何網站，但 Teams 可以用。', ko: '', cause: '',
          fix: [['檢查瀏覽器和 Windows 的 Proxy 設定', '看得好：網路正常，只有瀏覽器經過設定錯誤的 Proxy。'], ['重灌 Windows', '太重了：網路正常，問題出在一個設定。'], ['更換網路線', '網路線沒問題：一直到 DNS 都有回應。']] }
      ]
    },
    yue: {
      playN: (n) => `玩：${n} 個小遊戲`, tourPlayN: (n) => `${n} 個同我份工有關嘅小遊戲：技術支援、系統、網絡同保安。`,
      verTitle: '而家上線嘅版本：喺 GitHub 睇對應嘅程式碼',
      briefTiles: [["已攞資格", "TAI 職業資格", "第 4 級（等同高中畢業），2023 年攞到"], null, null, null, ["經驗", "差唔多 4 年 IT 支援", "其中差唔多 3 年喺博世"], ["工作地點", "巴黎同法蘭西島", "蓬塔爾利耶 · 貝桑松"], ["交通", "A 同 B 車牌", "有自己架車 · 可以去其他地方做嘢"], ["官方編號", '', "已攞 TAI 資格"]], briefAvail: '即刻可以開工',
      bootShort: [["ok", "已攞 TAI 第 4 級"], ["wait", ''], ["info", "4 日公司 / 1 日上堂"], ["info", '']], skipLink: '跳去主要內容', extTip: s => `去 ${s} 睇評分（新分頁）`, sizeShort: '字號', soundShort: '聲音', themeS: { auto: '自動', light: '淺色', dark: '深色' },
      photoAlt: "Jérémy Grosjean 嘅相", pcBtn: "我嘅經歷", pcTitle: "我嘅經歷", pcSub: "差唔多 4 年 IT 支援經驗，之前做咗 7 年 24 小時監控。", pcGoalL: "目標", pcEdu: "培訓", skToolsT: "我用嘅工具", skLangT: "語言", skLang: "法文：母語 · 英文：技術英文寫得好（睇技術文件），口語進步緊", skVeilleT: "技術資訊", pcItems: [["job", "2023 年 11 月 – 2026 年 9 月", "IT 技術員", "博世（Bosch）· Yzeure", ["上門同遙距做第一線/第二線支援（寫字樓、工場、生產線），喺 GLPI 跟進工單", "準備同設定電腦、軟件同周邊設備；整映像同部署（Windows 10/11、Microsoft 365）", "安裝同更新業務軟件，維護 IT 資產同保安", "喺 Active Directory 管理帳戶同權限，處理入職同離職", "寫操作程序、流程同用戶指南，同 IT 團隊合作"]], ["job", "2022 年 11 月 – 2023 年 9 月", "外勤 IT 技術員（工讀交替）", "Scopus · Jouy-en-Josas", ["自己一個去法國各地客戶度上門，仲有遙距支援", "喺工場準備器材，安裝同維修打印機、門禁卡系統同軟件", "備份同搬遷 SQL Server 同 Access 資料庫", "熱線支援，喺 GLPI 跟進工單同寫服務報告", "教用戶用系統，同測試軟件新版本"]], ["edu", "2022 年 5 月 – 2023 年 9 月", "法國 TAI 職業資格（IT 支援技術員，第 4 級）", "Simplon（法蘭西島）· 喺 Scopus 工讀交替", []], ["job", "2015 年 1 月 – 2022 年 3 月", "保安監控操作員", "Excelium · Orvault", ["24 小時即時監控保安系統", "處理警報同客戶電話，協調現場處理"]], ["job", "2009 年 6 月 – 2014 年 11 月", "銷售同售後顧問", "The Phone House · Dijon", ["售後服務：診斷、設定同轉移資料"]]], pcGoal: "做系統、網絡同網絡安全管理員，最好喺請我嗰間公司入面發展。", skTools: ["Windows 10/11", "Windows Server", "Microsoft 365", "Active Directory", "Hyper-V", "VMware", "GLPI", "Linux (Debian, Ubuntu)", "macOS", "iOS", "SQL Server", "MS Access", "TCP/IP", "Wi-Fi", "VPN", "生成式 AI"], skVeille: "IT-Connect · CERT-FR · LeMagIT", skSoftT: "個人特質", skSoft: "獨立 · 認真 · 識解釋 · 團隊合作 · 好想學嘢", skProjT: "個人項目", skProj: "呢個網站 jeremy-grosjean.fr：HTML、CSS、JavaScript、Python、Bash、GitHub Actions",
      slotRange: "時段 8:00–18:00 · 12:00–13:00 食晏 · 巴黎時間", slotDurLbl: "時間", slotDurs: ["15 分鐘", "30 分鐘", "45 分鐘", "1 個鐘", "1 個半鐘", "2 個鐘", "3 個鐘"],
      newTab: "（喺新分頁開）", qrAlt: "QR 碼：Jérémy Grosjean 嘅聯絡人卡", qrSiteAlt: "QR 碼：https://jeremy-grosjean.fr", termCmd: "指令", wmAppSubTouch: "呢部裝置裝咗嘅 Mail、Gmail、Outlook…", dispBtn: "顯示", slotDaysL: "日子", recReplyL: "回覆", recReply: "平日 24 個鐘內", newsFrL: "法文", appShare: "分享", updReady: "網站有新版本", updBtn: "更新", netOffVer: d => `離線 · ${d} 嘅版本`, a2hsAsk: "將呢個網站加到主畫面？", a2hsHow: "點樣做", briefCta: "30 秒認識我", rncpL: "官方編號（RNCP）：", rncpOk: "已攞資格", ctDelayShort: "平日 24 個鐘內覆你", ctDelay: "平日 24 個鐘內覆你",
      glQ: '搵：DNS、VLAN、GPO…', glQLbl: '搵字', glN: (n, t) => n === t ? `${t} 個字` : `${n} / ${t}`, glNone: '搵唔到。試下「網絡」或者「密碼」。',
      wmApp: '部電腦嘅電郵程式', wmAppSub: '電腦裝咗嘅 Mail、Outlook、Thunderbird 等等', keepLbl: '儲低我嘅聯絡方法：',
      pickNoNetT: '上唔到網', pickNoNetD: '用戶上唔到網：跟正確次序檢查，由網線查到瀏覽器。',
      niTag: (n, t) => `電腦 ${n}/${t} · 網絡`, niMethodL: '檢查方法', niLogL: '你嘅檢查',
      niSteps: ['網線 / Wi-Fi', 'IP 地址', '閘道', '互聯網', 'DNS'],
      niChecks: ['睇下網線或者 Wi-Fi（指示燈、網絡圖示）', '行 ipconfig：部電腦有冇 IP 地址？', 'ping 閘道（路由器）', 'ping 一個互聯網地址（8.8.8.8）', '行 nslookup：網站名解唔解析到？'],
      niOk: ['網線插好咗，綠燈著咗。', 'ipconfig：地址 192.168.1.42，閘道 192.168.1.1。', 'ping 192.168.1.1：4 次都有回應。', 'ping 8.8.8.8：4 次都有回應（14 毫秒）。', 'nslookup jeremy-grosjean.fr：搵到地址。'],
      niBad: ['重裝 Windows', '換過部電腦', '重新開公司伺服器', '移除防毒軟件'],
      niAskStep: '而家檢查咩？', niFound: (c) => `搵到原因：${c}。你點處理？`, niAskEnd: '網線、IP、閘道、互聯網同 DNS 全部正常。應該去邊度搵？',
      niGood: '方法啱：一層一層咁查，由網線查到互聯網。', niFoundL: '睇得好：問題就喺度。',
      niEarly: (s) => `太早喇：要由底層開始。先檢查：${s}。`,
      niRash: '未診斷就做大動作：先檢查再郁手，唔好令用戶嘅資料冒險。',
      niCasePts: (p, m) => `（呢部電腦得 ${p}/${m} 分）`, niNext: '下一部電腦', niEnd: '睇結果',
      niDoneTitle: '檢查方法', niDoneMsg: (s, m) => `分數：${s} / ${m}。`,
      niMethod: '記住：由下而上，網線 → IP 地址 → 閘道 → 互聯網 → DNS → 瀏覽器。',
      niScen: [
        { who: 'Sophie，會計部', t: '乜都用唔到：上唔到網，又連唔到檔案伺服器。', ko: '網絡插座指示燈熄咗，網絡圖示打咗交叉：網線冇插。', cause: '網線冇插好',
          fix: [['插返好條網線（或者換過），睇下指示燈有冇著', '睇得好：問題喺實體層，即係最底嗰層。'], ['重裝網卡驅動程式', '唔使：驅動程式冇問題，係網線冇插。'], ['重新開公司嘅寬頻路由器', '同路由器無關：得一部電腦有事，而且佢條網線冇插。']] },
        { who: 'Karim，接待處', t: '我部電腦由今朝開始顯示「冇互聯網連線」。', ko: 'ipconfig：地址 169.254.12.7，部電腦冇由 DHCP 伺服器攞到地址。', cause: '部電腦攞唔到 IP 地址（DHCP）',
          fix: [['行 ipconfig /release 再行 ipconfig /renew，唔得就檢查 DHCP 伺服器', '啱：169.254 開頭嘅地址即係 DHCP 冇回應。'], ['是但打一個固定 IP 地址', '有風險：是但揀嘅地址可能同其他裝置撞。'], ['換 DNS 伺服器', 'DNS 喺後面：冇有效嘅 IP 地址，乜都用唔到。']] },
        { who: 'Léa，人力資源部', t: '二樓成個辦公室同一時間斷咗網。', ko: 'ping 192.168.1.1：要求逾時，閘道（路由器）冇回應。', cause: '閘道冇回應',
          fix: [['檢查嗰層嘅路由器或者交換機有冇電、有冇接好，再通知網絡團隊', '啱：幾部電腦同時有事，即係共用設備出問題。'], ['喺其中一部電腦重裝 Windows', '唔啱：成層樓都有事，問題唔係出喺某一部電腦。'], ['清除每部電腦嘅 DNS 快取', '唔關 DNS 事：連閘道都冇回應。']] },
        { who: 'Marc，管理層', t: '啲網站打唔開，但係辦公室部打印機用得。', ko: 'ping 8.8.8.8：要求逾時，但閘道有回應：出互聯網嘅出口斷咗。', cause: '公司嘅互聯網連線斷咗',
          fix: [['睇下路由器啲指示燈，睇電訊商嘅故障頁面，再同佢哋報障', '好：內部網絡正常，問題喺網絡供應商嗰邊。'], ['換過部電腦條網線', '網線冇問題：閘道有回應。'], ['熄咗部電腦嘅防火牆', '唔好咁做：會削弱保安，又解決唔到供應商嘅故障。']] },
        { who: 'Inès，銷售部', t: '瀏覽器開所有網站都顯示「無法連線到呢個網站」。', ko: 'nslookup jeremy-grosjean.fr：DNS 伺服器冇回應，但 ping 8.8.8.8 正常。', cause: 'DNS 伺服器冇回應',
          fix: [['檢查部電腦嘅 DNS 伺服器（ipconfig /all），改啱之後行 ipconfig /flushdns', '啱：互聯網通到，但網域名再解析唔到做地址。'], ['換網卡', '網卡冇問題：ping 互聯網有回應。'], ['重新開路由器', '連線係通嘅（ping 8.8.8.8 有回應）：係 DNS 冇回應。']] },
        { who: 'Thomas，物流部', t: '瀏覽器乜網站都開唔到，但係 Teams 用得。', ko: '', cause: '',
          fix: [['檢查瀏覽器同 Windows 嘅 Proxy 設定', '睇得好：網絡正常，淨係瀏覽器經咗個設定錯嘅 Proxy。'], ['重裝 Windows', '太大陣仗：網絡正常，問題係一個設定。'], ['換過條網線', '網線冇問題：一直到 DNS 都有回應。']] }
      ]
    },
    ko: {
      playN: (n) => `게임하기: 미니게임 ${n}개`, tourPlayN: (n) => `제 직무에 관한 미니게임 ${n}개: 지원, 시스템, 네트워크, 보안.`,
      verTitle: '현재 버전: GitHub에서 해당 코드 보기',
      briefTiles: [["취득 자격", "TAI 직업 자격", "4단계(고등학교 졸업 수준), 2023년 취득"], null, null, null, ["경력", "IT 지원 약 4년", "그중 보쉬 약 3년"], ["근무지", "파리·일드프랑스", "퐁타를리에 · 브장송"], ["이동", "A·B 면허", "개인 차량 · 지역 이동 가능"], ["공식 코드", '', "취득한 TAI 자격"]], briefAvail: '즉시 시작 가능',
      bootShort: [["ok", "TAI 4단계 취득"], ["wait", ''], ["info", "4일 근무 / 1일 교육"], ["info", '']], skipLink: '본문으로 바로가기', extTip: s => `${s}에서 점수 확인 (새 탭)`, sizeShort: '글자', soundShort: '소리', themeS: { auto: '자동', light: '라이트', dark: '다크' },
      photoAlt: "Jérémy Grosjean 사진", pcBtn: "나의 경력", pcTitle: "나의 경력", pcSub: "약 4년의 IT 지원 경력, 그 전에 24시간 관제 7년.", pcGoalL: "목표", pcEdu: "교육", skToolsT: "사용하는 도구", skLangT: "언어", skLang: "프랑스어: 모국어 · 영어: 기술 영어 읽기·쓰기 가능(기술 문서 읽기), 회화 실력 향상 중", skVeilleT: "기술 동향", pcItems: [["job", "2023년 11월 – 2026년 9월", "IT 기술자", "보쉬(Bosch) · Yzeure", ["현장·원격 1·2단계 지원(사무실, 작업장, 생산 라인), GLPI로 티켓 관리", "PC·소프트웨어·주변기기 준비와 설정, 이미지 제작·배포(Windows 10/11, Microsoft 365)", "업무용 소프트웨어 설치·업데이트, IT 자산 유지보수와 보안", "Active Directory 계정·접근 권한 관리, 입사·퇴사 처리", "작업 절차서·프로세스·사용자 가이드 작성, IT 팀과 협업"]], ["job", "2022년 11월 – 2023년 9월", "현장 IT 기술자 (일·학습 병행)", "Scopus · Jouy-en-Josas", ["프랑스 전역 고객사에 단독 출동, 원격 지원", "작업장에서 장비 준비, 프린터·출입 카드 시스템·소프트웨어 설치와 수리", "SQL Server·Access 데이터베이스 백업과 이전", "헬프데스크, GLPI 티켓 관리와 작업 보고서 작성", "사용자 교육과 새 소프트웨어 버전 테스트"]], ["edu", "2022년 5월 – 2023년 9월", "프랑스 TAI 직업 자격 (IT 지원 기술자, 4단계)", "Simplon(일드프랑스) · Scopus에서 일·학습 병행", []], ["job", "2015년 1월 – 2022년 3월", "보안 관제 요원", "Excelium · Orvault", ["보안 시스템 24시간 실시간 관제", "경보·고객 전화 처리, 현장 출동 조정"]], ["job", "2009년 6월 – 2014년 11월", "판매·A/S 상담원", "The Phone House · Dijon", ["A/S: 진단, 설정, 데이터 이전"]]], pcGoal: "시스템·네트워크·사이버보안 관리자가 되는 것이 목표이며, 저를 채용한 회사에서 성장하고 싶습니다.", skTools: ["Windows 10/11", "Windows Server", "Microsoft 365", "Active Directory", "Hyper-V", "VMware", "GLPI", "Linux (Debian, Ubuntu)", "macOS", "iOS", "SQL Server", "MS Access", "TCP/IP", "Wi-Fi", "VPN", "생성형 AI"], skVeille: "IT-Connect · CERT-FR · LeMagIT", skSoftT: "태도와 강점", skSoft: "자율성 · 꼼꼼함 · 쉬운 설명 · 팀워크 · 배우려는 의지", skProjT: "개인 프로젝트", skProj: "이 웹사이트 jeremy-grosjean.fr: HTML, CSS, JavaScript, Python, Bash, GitHub Actions",
      slotRange: "가능 시간 8:00–18:00 · 12:00–13:00 점심시간 · 파리 시간", slotDurLbl: "소요 시간", slotDurs: ["15분", "30분", "45분", "1시간", "1시간 30분", "2시간", "3시간"],
      newTab: "(새 탭에서 열림)", qrAlt: "QR 코드: Jérémy Grosjean 연락처", qrSiteAlt: "QR 코드: https://jeremy-grosjean.fr", termCmd: "명령어", wmAppSubTouch: "이 기기에 설치된 Mail, Gmail, Outlook…", dispBtn: "화면", slotDaysL: "날짜", recReplyL: "답변", recReply: "평일 24시간 이내", newsFrL: "프랑스어", appShare: "공유", updReady: "사이트 새 버전", updBtn: "업데이트", netOffVer: d => `오프라인 · ${d} 버전`, a2hsAsk: "이 사이트를 홈 화면에 추가할까요?", a2hsHow: "방법", briefCta: "30초 프로필", rncpL: "공식 코드(RNCP):", rncpOk: "취득 자격", ctDelayShort: "평일 24시간 이내 답변", ctDelay: "평일 24시간 이내 답변",
      glQ: '검색: DNS, VLAN, GPO…', glQLbl: '단어 검색', glN: (n, t) => n === t ? `${t}개 단어` : `${n} / ${t}`, glNone: '찾는 단어가 없습니다. “네트워크”나 “비밀번호”를 입력해 보세요.',
      wmApp: '내 메일 앱', wmAppSub: '이 컴퓨터에 설치된 Mail, Outlook, Thunderbird 등', keepLbl: '내 연락처 저장:',
      pickNoNetT: '인터넷이 안 돼요', pickNoNetD: '사용자의 인터넷이 끊겼습니다. 케이블부터 브라우저까지 올바른 순서로 점검하세요.',
      niTag: (n, t) => `PC ${n}/${t} · 네트워크`, niMethodL: '점검 방법', niLogL: '점검 내용',
      niSteps: ['케이블 / Wi-Fi', 'IP 주소', '게이트웨이', '인터넷', 'DNS'],
      niChecks: ['케이블이나 Wi-Fi 확인하기 (표시등, 네트워크 아이콘)', 'ipconfig 실행: PC에 IP 주소가 있나요?', '게이트웨이(라우터)에 ping 보내기', '인터넷 주소(8.8.8.8)에 ping 보내기', 'nslookup 실행: 사이트 이름이 변환되나요?'],
      niOk: ['케이블 연결됨, 녹색 표시등 켜짐.', 'ipconfig: 주소 192.168.1.42, 게이트웨이 192.168.1.1.', 'ping 192.168.1.1: 4번 모두 응답.', 'ping 8.8.8.8: 4번 모두 응답 (14ms).', 'nslookup jeremy-grosjean.fr: 주소 찾음.'],
      niBad: ['Windows 다시 설치하기', 'PC 교체하기', '회사 서버 재시작하기', '백신 프로그램 삭제하기'],
      niAskStep: '이제 무엇을 점검하나요?', niFound: (c) => `원인 발견: ${c}. 어떻게 하시겠어요?`, niAskEnd: '케이블, IP, 게이트웨이, 인터넷, DNS 모두 정상입니다. 어디를 살펴볼까요?',
      niGood: '좋은 방법입니다: 케이블부터 인터넷까지 한 단계씩 점검합니다.', niFoundL: '잘 찾았습니다: 바로 여기서 막혀 있습니다.',
      niEarly: (s) => `너무 이릅니다: 아래 단계부터 점검합니다. 먼저 확인할 것: ${s}.`,
      niRash: '진단 없이 큰 조치를 하면 안 됩니다: 사용자 데이터를 위험하게 하지 말고 먼저 점검하세요.',
      niCasePts: (p, m) => `(이 PC ${p}/${m}점)`, niNext: '다음 PC', niEnd: '결과 보기',
      niDoneTitle: '장애 점검 방법', niDoneMsg: (s, m) => `점수: ${m}점 중 ${s}점.`,
      niMethod: '기억하세요: 아래에서 위로, 케이블 → IP 주소 → 게이트웨이 → 인터넷 → DNS → 브라우저.',
      niScen: [
        { who: 'Sophie, 회계팀', t: '아무것도 안 돼요. 인터넷도, 파일 서버도 안 돼요.', ko: '랜 포트 표시등 꺼짐, 네트워크 아이콘에 X 표시: 케이블이 빠져 있습니다.', cause: '네트워크 케이블이 빠져 있음',
          fix: [['케이블을 다시 꽂거나 교체하고 표시등이 켜지는지 확인하기', '잘 찾았습니다: 가장 아래 단계인 물리적 문제였습니다.'], ['랜카드 드라이버 다시 설치하기', '필요 없습니다: 드라이버는 정상이고 케이블이 빠져 있습니다.'], ['회사 인터넷 공유기 재시작하기', '공유기 문제가 아닙니다: PC 한 대만 문제가 있고 그 PC의 케이블이 빠져 있습니다.']] },
        { who: 'Karim, 안내데스크', t: '오늘 아침부터 PC에 “인터넷 없음”이라고 떠요.', ko: 'ipconfig: 주소 169.254.12.7, DHCP 서버에서 주소를 받지 못했습니다.', cause: 'PC가 IP 주소를 받지 못함 (DHCP)',
          fix: [['ipconfig /release 후 ipconfig /renew 실행, 안 되면 DHCP 서버 확인하기', '맞습니다: 169.254 주소는 DHCP가 응답하지 않았다는 뜻입니다.'], ['아무 고정 IP 주소나 입력하기', '위험합니다: 아무 주소나 쓰면 다른 장비와 충돌할 수 있습니다.'], ['DNS 서버 바꾸기', 'DNS는 나중 단계입니다: 올바른 IP 주소가 없으면 아무것도 되지 않습니다.']] },
        { who: 'Léa, 인사팀', t: '2층 사무실 전체가 동시에 네트워크가 끊겼어요.', ko: 'ping 192.168.1.1: 요청 시간 초과, 게이트웨이(라우터)가 응답하지 않습니다.', cause: '게이트웨이가 응답하지 않음',
          fix: [['층의 라우터나 스위치에 전원과 케이블이 연결됐는지 확인하고 네트워크 팀에 알리기', '맞습니다: 여러 PC가 동시에 끊겼다면 공용 장비 문제입니다.'], ['PC 한 대에 Windows 다시 설치하기', '아닙니다: 층 전체가 문제이니 PC 한 대의 문제가 아닙니다.'], ['모든 PC의 DNS 캐시 지우기', 'DNS 문제가 아닙니다: 게이트웨이조차 응답하지 않습니다.']] },
        { who: 'Marc, 경영진', t: '웹사이트가 안 열리는데 사무실 프린터는 돼요.', ko: 'ping 8.8.8.8: 요청 시간 초과, 게이트웨이는 응답함: 인터넷으로 나가는 길이 끊겼습니다.', cause: '회사 인터넷 연결이 끊김',
          fix: [['공유기 표시등을 보고 통신사 장애 페이지를 확인한 뒤 통신사에 신고하기', '좋습니다: 내부 네트워크는 정상이고 장애는 인터넷 서비스 업체 쪽입니다.'], ['PC 케이블 교체하기', '케이블은 정상입니다: 게이트웨이가 응답합니다.'], ['PC 방화벽 끄기', '피해야 합니다: 보안이 약해지고 통신사 장애도 해결되지 않습니다.']] },
        { who: 'Inès, 영업팀', t: '모든 사이트에서 브라우저에 “사이트에 연결할 수 없음”이라고 떠요.', ko: 'nslookup jeremy-grosjean.fr: DNS 서버가 응답하지 않지만 ping 8.8.8.8은 됩니다.', cause: 'DNS 서버가 응답하지 않음',
          fix: [['PC의 DNS 서버를 확인(ipconfig /all)하고 고친 뒤 ipconfig /flushdns 실행하기', '맞습니다: 인터넷은 되지만 이름이 주소로 변환되지 않습니다.'], ['랜카드 교체하기', '랜카드는 정상입니다: 인터넷으로 보낸 ping이 응답합니다.'], ['인터넷 공유기 재시작하기', '연결은 정상입니다(ping 8.8.8.8 응답): DNS가 응답하지 않는 것입니다.']] },
        { who: 'Thomas, 물류팀', t: '브라우저에서 어떤 사이트도 안 열리는데 Teams는 돼요.', ko: '', cause: '',
          fix: [['브라우저와 Windows의 프록시 설정 확인하기', '잘 찾았습니다: 네트워크는 정상이고 브라우저만 잘못 설정된 프록시를 거칩니다.'], ['Windows 다시 설치하기', '너무 큰 조치입니다: 네트워크는 정상이고 설정 문제입니다.'], ['네트워크 케이블 교체하기', '케이블은 정상입니다: DNS까지 모두 응답합니다.']] }
      ]
    }
  };
  for (const k in D) if (L[k]) Object.assign(L[k], D[k]);
})(window.JG_I18N || {});
/* Lot 42 : carte de visite à montrer (bouton dans Affichage, commande « carte » du terminal, photo et « Disponible » à l'écran). Textes en 6 langues. */
(function (L) {
  'use strict';
  const D = {
    fr: { salonBtn: 'Carte de visite à montrer (forum, entretien)', fmAvail: '',
      tSalon: 'Carte de visite affichée : elle reste à l’écran et revient seule après 60 s sans activité.', tSalonHow: 'Bouton « Découvrir mon profil » pour voir le site ; « Quitter la carte de visite » pour revenir au site normal.',
      fmOpen: 'Découvrir mon profil', fmQrSite: 'Mon site', fmQrVcf: 'Mon contact', fmScanVcf: 'Scannez pour enregistrer mon contact', fmShare: 'Partager le lien', fmVcard: 'Envoyer mon contact', liLink: 'Mon profil LinkedIn', scoresMAria: 'Notes de sécurité et de vitesse : voir le détail', fmMore: 'Options', fmAuto: 'Rotation automatique (tour de cou)', fmMotionNo: 'Accès au mouvement refusé : utilisez « Retourner (tour de cou) »', fmHc: 'Contraste fort', fmWhere: 'Lieux de travail possibles : Paris et Île-de-France · Pontarlier · Besançon', fmFlip: 'Retourner (tour de cou)',
      fmQrZoom: 'Agrandir le QR code', fmQrWhich: 'QR code à afficher', fmBigClose: 'Touchez pour fermer', fmBigCloseKey: 'Cliquez ou appuyez sur Échap pour fermer', fmCopied: 'Lien copié',
      help: ['carte', 'carte de visite à montrer (forum, entretien)'] },
    en: { salonBtn: 'Business card to show (job fair, interview)', fmAvail: '',
      tSalon: 'Business card shown: it stays on screen and comes back by itself after 60 s without activity.', tSalonHow: '“Explore my profile” button to see the site; “Close business card” to return to the normal site.',
      fmOpen: 'Explore my profile', fmQrSite: 'My site', fmQrVcf: 'My contact', fmScanVcf: 'Scan to save my contact', fmShare: 'Share the link', fmVcard: 'Send my contact', liLink: 'My LinkedIn profile', scoresMAria: 'Security and speed scores: see details', fmMore: 'Options', fmAuto: 'Auto-rotate (lanyard)', fmMotionNo: 'Motion access denied: use “Flip (lanyard)”', fmHc: 'High contrast', fmWhere: 'Possible workplaces: Paris and Île-de-France · Pontarlier · Besançon', fmFlip: 'Flip (lanyard)',
      fmQrZoom: 'Enlarge the QR code', fmQrWhich: 'QR code to show', fmBigClose: 'Touch to close', fmBigCloseKey: 'Click or press Esc to close', fmCopied: 'Link copied',
      help: ['carte', 'business card to show (job fair, interview)'] },
    'zh-Hans': { salonBtn: '展示名片（招聘会、面试）', fmAvail: '',
      tSalon: '名片已显示：它会停留在屏幕上，无操作 60 秒后自动重新出现。', tSalonHow: '点“了解我的简介”查看网站；点“关闭名片”返回普通网站。',
      fmOpen: '了解我的简介', fmQrSite: '我的网站', fmQrVcf: '我的联系方式', fmScanVcf: '扫码保存我的联系方式', fmShare: '分享链接', fmVcard: '发送我的联系方式', liLink: '我的 LinkedIn 主页', scoresMAria: '安全与速度评分：查看详情', fmMore: '选项', fmAuto: '自动旋转（挂绳）', fmMotionNo: '未获准使用动作传感器：请用“翻转（挂绳）”', fmHc: '高对比度', fmWhere: '可工作地点：巴黎及法兰西岛 · 蓬塔尔利耶 · 贝桑松', fmFlip: '翻转（挂绳）',
      fmQrZoom: '放大二维码', fmQrWhich: '要显示的二维码', fmBigClose: '轻触关闭', fmBigCloseKey: '点击或按 Esc 关闭', fmCopied: '链接已复制',
      help: ['carte', '展示名片（招聘会、面试）'] },
    'zh-Hant': { salonBtn: '展示名片（徵才博覽會、面試）', fmAvail: '',
      tSalon: '名片已顯示：會停留在螢幕上，無操作 60 秒後自動重新出現。', tSalonHow: '點「了解我的簡介」查看網站；點「關閉名片」返回一般網站。',
      fmOpen: '了解我的簡介', fmQrSite: '我的網站', fmQrVcf: '我的聯絡方式', fmScanVcf: '掃描以儲存我的聯絡方式', fmShare: '分享連結', fmVcard: '傳送我的聯絡方式', liLink: '我的 LinkedIn 個人檔案', scoresMAria: '安全與速度評分：查看詳情', fmMore: '選項', fmAuto: '自動旋轉（掛繩）', fmMotionNo: '未獲准使用動作感應器：請用「翻轉（掛繩）」', fmHc: '高對比', fmWhere: '可工作地點：巴黎及法蘭西島 · 蓬塔爾利耶 · 貝桑松', fmFlip: '翻轉（掛繩）',
      fmQrZoom: '放大 QR 碼', fmQrWhich: '要顯示的 QR 碼', fmBigClose: '輕觸關閉', fmBigCloseKey: '點擊或按 Esc 關閉', fmCopied: '連結已複製',
      help: ['carte', '展示名片（徵才博覽會、面試）'] },
    yue: { salonBtn: '展示名片（招聘會、面試）', fmAvail: '',
      tSalon: '名片已經顯示：會留喺螢幕上，冇操作 60 秒之後自動再出現。', tSalonHow: '撳「睇我嘅簡介」睇網站；撳「關閉名片」返去普通網站。',
      fmOpen: '睇我嘅簡介', fmQrSite: '我嘅網站', fmQrVcf: '我嘅聯絡方法', fmScanVcf: '掃描儲存我嘅聯絡方法', fmShare: '分享連結', fmVcard: '傳送我嘅聯絡方法', liLink: '我嘅 LinkedIn 檔案', scoresMAria: '安全同速度評分：睇詳情', fmMore: '選項', fmAuto: '自動轉向（頸繩）', fmMotionNo: '冇權用動作感應器：請用「反轉（頸繩）」', fmHc: '高對比', fmWhere: '可以返工嘅地點：巴黎同法蘭西島 · 蓬塔爾利耶 · 貝桑松', fmFlip: '反轉（頸繩）',
      fmQrZoom: '放大 QR 碼', fmQrWhich: '要顯示嘅 QR 碼', fmBigClose: '掂一下就閂', fmBigCloseKey: '撳一下或者按 Esc 閂', fmCopied: '連結已複製',
      help: ['carte', '展示名片（招聘會、面試）'] },
    ko: { salonBtn: '보여 줄 명함 (채용 박람회, 면접)', fmAvail: '',
      tSalon: '명함 표시 중: 화면에 계속 남아 있고, 60초 동안 조작이 없으면 자동으로 다시 나타납니다.', tSalonHow: '“프로필 살펴보기” 버튼으로 사이트를 보고, “명함 닫기”로 일반 사이트로 돌아갑니다.',
      fmOpen: '프로필 살펴보기', fmQrSite: '내 사이트', fmQrVcf: '내 연락처', fmScanVcf: '스캔해서 내 연락처 저장', fmShare: '링크 공유', fmVcard: '내 연락처 보내기', liLink: '내 LinkedIn 프로필', scoresMAria: '보안·속도 점수: 자세히 보기', fmMore: '옵션', fmAuto: '자동 회전 (목걸이)', fmMotionNo: '동작 센서 접근이 거부됨: “뒤집기 (목걸이)”를 사용하세요', fmHc: '고대비', fmWhere: '가능한 근무지: 파리·일드프랑스 · 퐁타를리에 · 브장송', fmFlip: '뒤집기 (목걸이)',
      fmQrZoom: 'QR 코드 크게 보기', fmQrWhich: '표시할 QR 코드', fmBigClose: '터치하면 닫힙니다', fmBigCloseKey: '클릭하거나 Esc 키를 누르면 닫힙니다', fmCopied: '링크 복사됨',
      help: ['carte', '보여 줄 명함 (채용 박람회, 면접)'] }
  };
  for (const k in D) {
    if (!L[k]) continue;
    const d = Object.assign({}, D[k]); const help = d.help; delete d.help;
    Object.assign(L[k], d);
    const H = L[k].tHelp;
    if (H && !H.some(h => h[0] === help[0])) { const at = H.findIndex(x => x[0] === 'clear'); H.splice(at < 0 ? H.length : at, 0, help); }
    if (H && d.liLink && !H.some(h => h[0] === 'linkedin')) { const at = H.findIndex(x => x[0] === 'clear'); H.splice(at < 0 ? H.length : at, 0, ['linkedin', d.liLink]); }
  }
})(window.JG_I18N || {});
/* Lot 50 : ordinateur et portable (audit du 2 novembre 2026). Textes en 6 langues. */
(function (L) {
  'use strict';
  const D = {
    fr: { titleTab: '', bootExp: 'Près de 4 ans en support informatique (Bosch, Scopus)',
      bootTip: { ok: 'Acquis', wait: 'En cours', info: 'Information' }, whoamiTip: '« whoami » : commande qui affiche qui est connecté. Ici : qui je suis.', domTip: '',
      extTipLong: (s, g) => `Note ${g}, vérifiée par ${s}. Le test se relance à l’ouverture (1 à 2 minutes). Nouvel onglet.`, verifiedOn: d => `Notes vérifiées le ${d}`,
      themeWord: 'Thème', vcfNote: 'Fichier contact (.vcf, 1 Ko), à ouvrir dans votre carnet d’adresses', shCopySum: 'Copier un résumé en texte', shSumCopied: 'Résumé copié', closeEsc: 'Fermer (Échap)',
      lvLegend: 'Difficulté : ● facile · ●● moyen · ●●● avancé', lvEasy: 'Débutant', lvHard: 'Avancé', gKbd: 'tous jouables au clavier', termMax: 'Agrandir', termMin: 'Réduire',
      recPrinted: d => `Imprimé le ${d}`, durY: n => `${n} an${n > 1 ? 's' : ''}`, durM: n => `${n} mois`,
      secTip: 'Protections du site et notes des outils de test', supTip: 'Disponibilité, certificat, e-mail, DNS : relevés en direct', termTip: 'Terminal interactif (Ctrl + K ou `)', keysTip: 'Raccourcis clavier et affichage', langsTip: 'Site disponible en 6 langues',
      srcLink: 'Code source', skipLink: 'Aller à l’essentiel', keyDone: (k, d) => `Touche ${k} : ${d}`,
      helpGroups: { profil: 'Mon profil', site: 'Le site', jeux: 'Jeux', outils: 'Outils', autres: 'Autres' },
      faqMore: [],
      skBrief: 'En bref', skBriefTxt: 'Support N1/N2 aux utilisateurs · préparation et déploiement de postes · Active Directory et Microsoft 365 · près de 4 ans d’expérience',
      gameStart: 'Pour commencer', gameTech: 'Techniciens', briefUpd: d => `Fiche à jour le ${d}`, briefSub: '',
      supWhy: 'Je surveille mon propre site comme un parc informatique : voici les relevés.', secWhy: 'Les mêmes bonnes pratiques que sur un parc d’entreprise : HTTPS, CSP, DMARC, mises à jour.',
      supPub: (v, d) => `Dernière publication : ${v}, le ${d}, après les vérifications automatiques`, supChecks: 'Voir les vérifications sur GitHub',
      cvHelp: 'copier mon profil en texte (pour un logiciel RH)', cvCopied: 'Profil copié en texte', lastPanel: p => `Reprendre là où vous étiez : ${p}`, readTimer: s => `Lu en ${s} s`,
      offerT: 'Comparer avec une offre', offerPh: 'Collez ici le texte d’une offre d’emploi…', offerBtn: 'Comparer', offerRes: n => `${n} terme${n > 1 ? 's' : ''} en commun avec mon profil :`, offerNone: 'Aucun terme en commun trouvé.', offerNote: 'Analyse dans votre navigateur : rien n’est envoyé.',
      keysMore: [['Ctrl + E', 'vue entretien (une page, sans animation)']], a11yContrastSys: 'Le réglage « contraste élevé » du système est respecté : les textes gris passent en noir.' },
    en: { titleTab: '', bootExp: 'Almost 4 years in IT support (Bosch, Scopus)',
      bootTip: { ok: 'Done', wait: 'In progress', info: 'Information' }, whoamiTip: '“whoami”: the command that shows who is logged in. Here: who I am.', domTip: 'The areas of the target training scroll here',
      extTipLong: (s, g) => `Grade ${g}, checked by ${s}. The test runs again when opened (1 to 2 minutes). New tab.`, verifiedOn: d => `Grades checked on ${d}`,
      themeWord: 'Theme', vcfNote: 'Contact file (.vcf, 1 KB) to open in your address book', shCopySum: 'Copy a text summary', shSumCopied: 'Summary copied', closeEsc: 'Close (Esc)',
      lvLegend: 'Difficulty: ● easy · ●● medium · ●●● advanced', lvEasy: 'Beginner', lvHard: 'Advanced', gKbd: 'all playable with the keyboard', termMax: 'Maximise', termMin: 'Restore',
      recPrinted: d => `Printed on ${d}`, durY: n => `${n} yr${n > 1 ? 's' : ''}`, durM: n => `${n} mo`,
      secTip: 'Site protections and test-tool grades', supTip: 'Uptime, certificate, e-mail, DNS: live readings', termTip: 'Interactive terminal (Ctrl + K or `)', keysTip: 'Keyboard shortcuts and display', langsTip: 'Site available in 6 languages',
      srcLink: 'Source code', skipLink: 'Skip to the essentials', keyDone: (k, d) => `Key ${k}: ${d}`,
      helpGroups: { profil: 'My profile', site: 'The site', jeux: 'Games', outils: 'Tools', autres: 'Other' },
      faqMore: [],
      skBrief: 'In short', skBriefTxt: 'Level 1/2 user support · workstation preparation and deployment · Active Directory and Microsoft 365 · almost 4 years of experience',
      gameStart: 'Start here', gameTech: 'Technicians', briefUpd: d => `Profile updated on ${d}`, briefSub: '',
      supWhy: 'I monitor my own site like an IT estate: here are the readings.', secWhy: 'The same good practices as on a company estate: HTTPS, CSP, DMARC, updates.',
      supPub: (v, d) => `Last publication: ${v}, on ${d}, after the automatic checks`, supChecks: 'See the checks on GitHub',
      cvHelp: 'copy my profile as text (for an HR tool)', cvCopied: 'Profile copied as text', lastPanel: p => `Pick up where you left off: ${p}`, readTimer: s => `Read in ${s} s`,
      offerT: 'Compare with a job offer', offerPh: 'Paste the text of a job offer here…', offerBtn: 'Compare', offerRes: n => `${n} term${n > 1 ? 's' : ''} in common with my profile:`, offerNone: 'No common term found.', offerNote: 'Analysed in your browser: nothing is sent.',
      keysMore: [['Ctrl + E', 'interview view (one page, no animation)']], a11yContrastSys: 'The system “high contrast” setting is respected: grey text turns black.' },
    'zh-Hans': { titleTab: '', bootExp: '近 4 年 IT 支持经验（Bosch、Scopus）',
      bootTip: { ok: '已取得', wait: '进行中', info: '信息' }, whoamiTip: '“whoami”：显示当前登录者的命令。这里是：我是谁。', domTip: '目标培训的领域在此滚动显示',
      extTipLong: (s, g) => `评分 ${g}，由 ${s} 验证。打开时会重新测试（1 到 2 分钟）。新标签页。`, verifiedOn: d => `评分验证日期：${d}`,
      themeWord: '主题', vcfNote: '联系人文件（.vcf，1 KB），可导入通讯录', shCopySum: '复制文字摘要', shSumCopied: '摘要已复制', closeEsc: '关闭（Esc）',
      lvLegend: '难度：● 简单 · ●● 中等 · ●●● 进阶', lvEasy: '入门', lvHard: '进阶', gKbd: '全部可用键盘操作', termMax: '放大', termMin: '还原',
      recPrinted: d => `打印日期：${d}`, durY: n => `${n} 年`, durM: n => `${n} 个月`,
      secTip: '网站防护与测试工具评分', supTip: '可用性、证书、邮件、DNS：实时数据', termTip: '交互式终端（Ctrl + K 或 `）', keysTip: '快捷键与显示', langsTip: '网站提供 6 种语言',
      srcLink: '源代码', skipLink: '跳到重点', keyDone: (k, d) => `按键 ${k}：${d}`,
      helpGroups: { profil: '我的简介', site: '网站', jeux: '游戏', outils: '工具', autres: '其他' },
      faqMore: [],
      skBrief: '简述', skBriefTxt: '一线/二线用户支持 · 工作站准备与部署 · Active Directory 与 Microsoft 365 · 近 4 年经验',
      gameStart: '从这里开始', gameTech: '技术人员适用', briefUpd: d => `简介更新于 ${d}`, briefSub: '',
      supWhy: '我像管理企业 IT 资产一样监控自己的网站：这是实时数据。', secWhy: '与企业 IT 环境相同的良好实践：HTTPS、CSP、DMARC、更新。',
      supPub: (v, d) => `最近发布：${v}，${d}，已通过自动检查`, supChecks: '在 GitHub 查看检查结果',
      cvHelp: '以文字复制我的简介（用于 HR 软件）', cvCopied: '简介已复制为文字', lastPanel: p => `继续上次浏览：${p}`, readTimer: s => `阅读用时 ${s} 秒`,
      offerT: '与招聘信息对比', offerPh: '在此粘贴招聘信息文本…', offerBtn: '对比', offerRes: n => `与我的简介有 ${n} 个共同关键词：`, offerNone: '未找到共同关键词。', offerNote: '在您的浏览器中分析：不会发送任何内容。',
      keysMore: [['Ctrl + E', '面试视图（单页，无动画）']], a11yContrastSys: '遵循系统“高对比度”设置：灰色文字变为黑色。' },
    'zh-Hant': { titleTab: '', bootExp: '近 4 年 IT 支援經驗（Bosch、Scopus）',
      bootTip: { ok: '已取得', wait: '進行中', info: '資訊' }, whoamiTip: '「whoami」：顯示目前登入者的指令。這裡是：我是誰。', domTip: '目標培訓的領域在此輪播',
      extTipLong: (s, g) => `評分 ${g}，由 ${s} 驗證。開啟時會重新測試（1 到 2 分鐘）。新分頁。`, verifiedOn: d => `評分驗證日期：${d}`,
      themeWord: '主題', vcfNote: '聯絡人檔案（.vcf，1 KB），可匯入通訊錄', shCopySum: '複製文字摘要', shSumCopied: '摘要已複製', closeEsc: '關閉（Esc）',
      lvLegend: '難度：● 簡單 · ●● 中等 · ●●● 進階', lvEasy: '入門', lvHard: '進階', gKbd: '全部可用鍵盤操作', termMax: '放大', termMin: '還原',
      recPrinted: d => `列印日期：${d}`, durY: n => `${n} 年`, durM: n => `${n} 個月`,
      secTip: '網站防護與測試工具評分', supTip: '可用性、憑證、郵件、DNS：即時數據', termTip: '互動式終端機（Ctrl + K 或 `）', keysTip: '快速鍵與顯示', langsTip: '網站提供 6 種語言',
      srcLink: '原始碼', skipLink: '跳到重點', keyDone: (k, d) => `按鍵 ${k}：${d}`,
      helpGroups: { profil: '我的簡介', site: '網站', jeux: '遊戲', outils: '工具', autres: '其他' },
      faqMore: [],
      skBrief: '簡述', skBriefTxt: '第一線/第二線使用者支援 · 工作站準備與部署 · Active Directory 與 Microsoft 365 · 近 4 年經驗',
      gameStart: '從這裡開始', gameTech: '技術人員適用', briefUpd: d => `簡介更新於 ${d}`, briefSub: '',
      supWhy: '我像管理企業 IT 資產一樣監控自己的網站：這是即時數據。', secWhy: '與企業 IT 環境相同的良好實務：HTTPS、CSP、DMARC、更新。',
      supPub: (v, d) => `最近發布：${v}，${d}，已通過自動檢查`, supChecks: '在 GitHub 查看檢查結果',
      cvHelp: '以文字複製我的簡介（用於 HR 軟體）', cvCopied: '簡介已複製為文字', lastPanel: p => `繼續上次瀏覽：${p}`, readTimer: s => `閱讀用時 ${s} 秒`,
      offerT: '與職缺比對', offerPh: '在此貼上職缺內容…', offerBtn: '比對', offerRes: n => `與我的簡介有 ${n} 個共同關鍵字：`, offerNone: '找不到共同關鍵字。', offerNote: '在您的瀏覽器中分析：不會傳送任何內容。',
      keysMore: [['Ctrl + E', '面試檢視（單頁，無動畫）']], a11yContrastSys: '遵循系統「高對比」設定：灰色文字變為黑色。' },
    yue: { titleTab: '', bootExp: '差唔多 4 年 IT 支援經驗（Bosch、Scopus）',
      bootTip: { ok: '已攞到', wait: '進行緊', info: '資訊' }, whoamiTip: '「whoami」：顯示邊個登入咗嘅指令。喺呢度：我係邊個。', domTip: '目標培訓嘅範疇喺度輪流顯示',
      extTipLong: (s, g) => `評分 ${g}，由 ${s} 驗證。打開時會重新測試（1 至 2 分鐘）。新分頁。`, verifiedOn: d => `評分驗證日期：${d}`,
      themeWord: '主題', vcfNote: '聯絡人檔案（.vcf，1 KB），可以加入通訊錄', shCopySum: '複製文字摘要', shSumCopied: '摘要已複製', closeEsc: '閂（Esc）',
      lvLegend: '難度：● 簡單 · ●● 中等 · ●●● 進階', lvEasy: '入門', lvHard: '進階', gKbd: '全部都可以用鍵盤玩', termMax: '放大', termMin: '還原',
      recPrinted: d => `列印日期：${d}`, durY: n => `${n} 年`, durM: n => `${n} 個月`,
      secTip: '網站保護同測試工具評分', supTip: '可用性、證書、電郵、DNS：即時數據', termTip: '互動終端機（Ctrl + K 或者 `）', keysTip: '快捷鍵同顯示', langsTip: '網站有 6 種語言',
      srcLink: '原始碼', skipLink: '跳去重點', keyDone: (k, d) => `按鍵 ${k}：${d}`,
      helpGroups: { profil: '我嘅簡介', site: '網站', jeux: '遊戲', outils: '工具', autres: '其他' },
      faqMore: [],
      skBrief: '簡述', skBriefTxt: '第一線/第二線用戶支援 · 電腦準備同部署 · Active Directory 同 Microsoft 365 · 差唔多 4 年經驗',
      gameStart: '由呢度開始', gameTech: '技術人員適用', briefUpd: d => `簡介更新於 ${d}`, briefSub: '',
      supWhy: '我好似管理公司 IT 資產咁監察自己個網站：呢啲係即時數據。', secWhy: '同公司 IT 環境一樣嘅良好做法：HTTPS、CSP、DMARC、更新。',
      supPub: (v, d) => `最近發布：${v}，${d}，已通過自動檢查`, supChecks: '去 GitHub 睇檢查結果',
      cvHelp: '以文字複製我嘅簡介（俾 HR 軟件用）', cvCopied: '簡介已複製做文字', lastPanel: p => `繼續上次睇嘅：${p}`, readTimer: s => `睇完用咗 ${s} 秒`,
      offerT: '同職位空缺比對', offerPh: '喺度貼上職位空缺嘅內容…', offerBtn: '比對', offerRes: n => `同我嘅簡介有 ${n} 個共同關鍵字：`, offerNone: '搵唔到共同關鍵字。', offerNote: '喺你嘅瀏覽器分析：唔會傳送任何嘢。',
      keysMore: [['Ctrl + E', '面試畫面（單頁，冇動畫）']], a11yContrastSys: '跟從系統「高對比」設定：灰色文字會變做黑色。' },
    ko: { titleTab: '', bootExp: 'IT 지원 경력 약 4년 (Bosch, Scopus)',
      bootTip: { ok: '취득', wait: '진행 중', info: '정보' }, whoamiTip: '“whoami”: 로그인한 사용자를 보여 주는 명령. 여기서는 “나는 누구인가”.', domTip: '목표 교육 과정의 분야가 여기에 번갈아 표시됩니다',
      extTipLong: (s, g) => `${s}에서 확인한 ${g} 등급. 열면 테스트가 다시 실행됩니다(1~2분). 새 탭.`, verifiedOn: d => `등급 확인일: ${d}`,
      themeWord: '테마', vcfNote: '연락처 파일(.vcf, 1 KB), 주소록에서 열 수 있습니다', shCopySum: '텍스트 요약 복사', shSumCopied: '요약이 복사되었습니다', closeEsc: '닫기 (Esc)',
      lvLegend: '난이도: ● 쉬움 · ●● 보통 · ●●● 고급', lvEasy: '입문', lvHard: '고급', gKbd: '모두 키보드로 플레이 가능', termMax: '최대화', termMin: '원래 크기',
      recPrinted: d => `인쇄일: ${d}`, durY: n => `${n}년`, durM: n => `${n}개월`,
      secTip: '사이트 보호 조치와 테스트 도구 등급', supTip: '가동률, 인증서, 이메일, DNS: 실시간 측정', termTip: '대화형 터미널 (Ctrl + K 또는 `)', keysTip: '단축키와 표시 설정', langsTip: '6개 언어로 제공되는 사이트',
      srcLink: '소스 코드', skipLink: '핵심으로 건너뛰기', keyDone: (k, d) => `${k} 키: ${d}`,
      helpGroups: { profil: '내 프로필', site: '사이트', jeux: '게임', outils: '도구', autres: '기타' },
      faqMore: [],
      skBrief: '요약', skBriefTxt: '1·2단계 사용자 지원 · PC 준비와 배포 · Active Directory와 Microsoft 365 · 약 4년 경력',
      gameStart: '여기서 시작', gameTech: '기술자용', briefUpd: d => `프로필 갱신일: ${d}`, briefSub: '',
      supWhy: '제 사이트를 회사 IT 자산처럼 모니터링합니다. 측정값은 다음과 같습니다.', secWhy: '회사 IT 환경과 같은 모범 사례: HTTPS, CSP, DMARC, 업데이트.',
      supPub: (v, d) => `최근 게시: ${v}, ${d}, 자동 검사 통과 후`, supChecks: 'GitHub에서 검사 결과 보기',
      cvHelp: '내 프로필을 텍스트로 복사 (HR 소프트웨어용)', cvCopied: '프로필이 텍스트로 복사되었습니다', lastPanel: p => `이어서 보기: ${p}`, readTimer: s => `${s}초 만에 읽음`,
      offerT: '채용 공고와 비교', offerPh: '채용 공고 내용을 여기에 붙여 넣으세요…', offerBtn: '비교', offerRes: n => `내 프로필과 공통 키워드 ${n}개:`, offerNone: '공통 키워드가 없습니다.', offerNote: '브라우저에서 분석합니다. 아무것도 전송되지 않습니다.',
      keysMore: [['Ctrl + E', '면접 보기 (한 페이지, 애니메이션 없음)']], a11yContrastSys: '시스템 “고대비” 설정을 따릅니다: 회색 글자가 검은색으로 바뀝니다.' }
  };
  for (const k in D) {
    if (!L[k]) continue;
    const d = Object.assign({}, D[k]); const more = d.faqMore, km = d.keysMore; delete d.faqMore; delete d.keysMore;
    Object.assign(L[k], d);
    if (more) L[k].faqMore = more;
    if (Array.isArray(L[k].keysList) && km && !L[k].keysList.some(q => q[0] === km[0][0])) L[k].keysList.push(...km);
  }
})(window.JG_I18N || {});
/* Lot 62 : infobulle de la pastille « Disponible » (pas de préavis) */
(function (L) {
  const D = { fr: 'Sans préavis : je peux commencer tout de suite. Cliquez pour ma fiche en 30 s.', en: 'No notice period: I can start right away. Click for my 30-second profile.',
    'zh-Hans': '无需预告期：可以马上开始。点击查看 30 秒简介。', 'zh-Hant': '無需預告期：可以馬上開始。點擊查看 30 秒簡介。', yue: '唔使預告期：即刻可以開始。㩒一下睇 30 秒簡介。', ko: '예고 기간 없음: 바로 시작할 수 있습니다. 클릭하면 30초 프로필을 볼 수 있습니다.' };
  for (const k of Object.keys(D)) if (L[k]) L[k].availTip = D[k];
})(window.JG_I18N || {});

/* Lot 71 : infobulle du bouton « Affichage », libellé « E-mail » du résumé copié, raccourci de la vue sur une page (⌘ sur Mac, même nom que le bouton) */
(function (L) {
  const D = {
    fr: { dispTip: 'Taille du texte, contraste, animation du fond', mailLbl: 'E-mail', recKey: 'vue sur une page (sans animation)' },
    en: { dispTip: 'Text size, contrast, background animation', mailLbl: 'Email', recKey: 'one-page view (no animation)' },
    'zh-Hans': { dispTip: '文字大小、对比度、背景动画', mailLbl: '邮箱', recKey: '单页视图（无动画）' },
    'zh-Hant': { dispTip: '文字大小、對比、背景動畫', mailLbl: '電子郵件', recKey: '單頁檢視（無動畫）' },
    yue: { dispTip: '字體大細、對比、背景動畫', mailLbl: '電郵', recKey: '單頁版（冇動畫）' },
    ko: { dispTip: '글자 크기, 대비, 배경 애니메이션', mailLbl: '이메일', recKey: '한 페이지 보기 (애니메이션 없음)' }
  };
  for (const k of Object.keys(D)) {
    if (!L[k]) continue;
    L[k].dispTip = D[k].dispTip; L[k].mailLbl = D[k].mailLbl;
    const r = Array.isArray(L[k].keysList) && L[k].keysList.find(q => q[0] === 'Ctrl + E' || q[0] === 'MOD + E');
    if (r) { r[0] = 'MOD + E'; r[1] = D[k].recKey; }
  }
})(window.JG_I18N || {});
/* Lot 72 : recherche d'un poste de technicien support en CDI (ou CDD) ; objectif : administration systèmes et réseaux */
(function (L) {
  const D = {
    fr: {
      title: 'Jérémy Grosjean · Technicien support informatique', titleTab: 'Jérémy Grosjean · Technicien support informatique', whoRole: 'technicien support informatique',
      availLine: 'Disponible immédiatement · CDI (ou CDD)', fmAvail: 'Disponible immédiatement · CDI (ou CDD)', fmRole: 'Technicien support informatique · CDI (ou CDD)',
      briefSub: 'Technicien support informatique · CDI (ou CDD)',
      contactIntro: 'Pour un poste, une question ou un échange, écrivez-moi :',
      tWhoami: 'Jérémy Grosjean, technicien support informatique. Recherche un CDI (ou un CDD). Tapez boot ou contact.',
      tourBrief: 'Mon profil en 30 secondes : poste recherché, expérience, titre, disponibilité.',
      shText: 'Jérémy Grosjean, technicien support informatique, cherche un CDI (ou un CDD)',
      shMailSubject: 'Profil : Jérémy Grosjean, technicien support informatique',
      mailSubject: 'Poste de technicien support informatique : prise de contact',
      mailBody: 'Bonjour Jérémy,\n\nJe vous contacte au sujet d’un poste de technicien support informatique.\n\nEntreprise :\nVille :\nType de contrat :\nDate de début souhaitée :\nTéléphone :\n\nCordialement,\n',
      slotIcsTitle: 'Entretien avec Jérémy Grosjean (technicien support informatique)',
      domTip: 'Mes domaines de travail défilent ici', goalV: 'technicien support informatique, CDI (ou CDD)',
      boot: [['ok', 'Titre professionnel TAI (niveau 4) obtenu'], ['wait', 'Recherche un CDI (ou un CDD) de technicien support'], ['info', 'Windows 11, Microsoft 365, Active Directory'], ['info', 'Support N1/N2 sur site et à distance (GLPI, ITIL)']],
      bootShort: [['ok', 'TAI niveau 4 obtenu'], ['ok', 'Près de 4 ans en support'], ['wait', 'CDI (ou CDD) recherché'], ['info', 'Windows 11, M365, AD, GLPI']],
      rows: [['Recherche', 'Un poste de technicien support informatique (support N1/N2, poste de travail, proximité), en CDI de préférence, sinon en CDD, dans une entreprise ou dans la fonction publique'],
        ['Expérience', 'Près de 4 ans en support informatique, dont près de 3 ans chez Bosch, jusqu’à la fermeture du site en septembre 2026'],
        ['Objectif', 'Évoluer vers l’administration systèmes et réseaux, en continuant à me former sur le terrain'],
        ['Compétences', 'Support N1/N2, GLPI et ITIL, Windows 10/11, Microsoft 365, Active Directory, réseau, PowerShell']],
      tiles: [['Poste recherché', 'Technicien support', 'informatique, en CDI (ou CDD)'], ['Disponibilité', 'Immédiate', 'sans préavis'], ['Objectif', 'Administration', 'systèmes et réseaux, à terme']],
      q: ['Quel est votre objectif professionnel ?', 'Quelles sont vos compétences ?', 'Pourquoi avez-vous quitté Bosch ?'],
      bosch: 'Le site Bosch d’Yzeure a fermé en septembre 2026 : mon poste s’est arrêté avec la fermeture du site.',
      next: ['Maintenant', 'Technicien support informatique, en CDI (ou CDD)', 'Disponible immédiatement · Paris, Île-de-France, Pontarlier, Besançon']
    },
    en: {
      title: 'Jérémy Grosjean · IT Support Technician', titleTab: 'Jérémy Grosjean · IT Support Technician', whoRole: 'IT support technician',
      availLine: 'Available now · permanent (or fixed‑term)', fmAvail: 'Available now · permanent (or fixed‑term)', fmRole: 'IT support technician · permanent (or fixed‑term)',
      briefSub: 'IT support technician · permanent (or fixed-term) contract',
      contactIntro: 'For a job, a question or a chat, write to me:',
      tWhoami: 'Jérémy Grosjean, IT support technician. Looking for a permanent (or fixed-term) job. Type boot or contact.',
      tourBrief: 'My profile in 30 seconds: job wanted, experience, title, availability.',
      shText: 'Jérémy Grosjean, IT support technician, is looking for a permanent (or fixed-term) job',
      shMailSubject: 'Profile: Jérémy Grosjean, IT support technician',
      mailSubject: 'IT support technician job: getting in touch',
      mailBody: 'Hello Jérémy,\n\nI am contacting you about an IT support technician job.\n\nCompany:\nCity:\nContract type:\nPreferred start date:\nPhone:\n\nBest regards,\n',
      slotIcsTitle: 'Interview with Jérémy Grosjean (IT support technician)',
      domTip: 'The areas I work in scroll here', goalV: 'IT support technician, permanent (or fixed-term)',
      boot: [['ok', 'French professional title TAI (level 4) earned'], ['wait', 'Looking for a permanent (or fixed‑term) IT support job'], ['info', 'Windows 11, Microsoft 365, Active Directory'], ['info', 'Level 1/2 support, on-site and remote (GLPI, ITIL)']],
      bootShort: [['ok', 'TAI level 4 earned'], ['ok', 'Almost 4 years in support'], ['wait', 'Seeking permanent/fixed‑term'], ['info', 'Windows 11, M365, AD, GLPI']],
      rows: [['Looking for', 'An IT support technician job (level 1/2 support, workstations, on-site support), ideally permanent, otherwise fixed-term, in a company or in the public sector'],
        ['Experience', 'Almost 4 years in IT support, including nearly 3 years at Bosch, until the site closed in September 2026'],
        ['Goal', 'Grow into systems and network administration, learning on the job'],
        ['Skills', 'Level 1/2 support, GLPI and ITIL, Windows 10/11, Microsoft 365, Active Directory, networking, PowerShell']],
      tiles: [['Job wanted', 'IT support technician', 'permanent (or fixed-term)'], ['Availability', 'Now', 'no notice period'], ['Goal', 'Systems and network', 'administration, in time']],
      q: ['What is your career goal?', 'What are your skills?', 'Why did you leave Bosch?'],
      bosch: 'The Bosch site in Yzeure closed in September 2026: my job ended with the closure of the site.',
      next: ['Now', 'IT support technician, permanent (or fixed-term)', 'Available now · Paris, Île-de-France, Pontarlier, Besançon']
    },
    'zh-Hans': {
      title: 'Jérémy Grosjean · IT 支持技术员', titleTab: 'Jérémy Grosjean · IT 支持技术员', whoRole: 'IT 支持技术员',
      availLine: '可立即入职 · 无固定期限（或固定期限）合同', fmAvail: '可立即入职 · 无固定期限（或固定期限）合同', fmRole: 'IT 支持技术员 · 无固定期限（或固定期限）合同',
      briefSub: 'IT 支持技术员 · 无固定期限（或固定期限）合同',
      contactIntro: '求职、提问或交流，请给我写信：',
      tWhoami: 'Jérémy Grosjean，IT 支持技术员。正在寻找无固定期限（或固定期限）的工作。输入 boot 或 contact。',
      tourBrief: '30 秒了解我：求职岗位、经验、资格、入职时间。',
      shText: 'IT 支持技术员 Jérémy Grosjean 正在寻找无固定期限（或固定期限）的工作',
      shMailSubject: '简介：Jérémy Grosjean，IT 支持技术员',
      mailSubject: 'IT 支持技术员职位：联系',
      mailBody: '您好 Jérémy：\n\n我想就 IT 支持技术员职位与您联系。\n\n公司：\n城市：\n合同类型：\n希望开始日期：\n电话：\n\n此致\n',
      slotIcsTitle: '与 Jérémy Grosjean 面试（IT 支持技术员）',
      domTip: '我的工作领域在这里轮流显示', goalV: 'IT 支持技术员，无固定期限（或固定期限）合同',
      boot: [['ok', '已获得 TAI 职业资格（4 级）'], ['wait', '寻找 IT 支持技术员职位（无固定期限（或固定期限））'], ['info', 'Windows 11、Microsoft 365、Active Directory'], ['info', '一线/二线支持，现场及远程（GLPI、ITIL）']],
      bootShort: [['ok', '已获 TAI 4 级资格'], ['ok', '近 4 年 IT 支持经验'], ['wait', '寻找正式工作'], ['info', 'Windows 11、M365、AD、GLPI']],
      rows: [['求职意向', 'IT 支持技术员职位（一线/二线支持、工作站、现场支持），最好是无固定期限合同，否则固定期限合同，企业或公共部门均可'],
        ['经验', '近 4 年 IT 支持经验，其中近 3 年在博世（Bosch），直到该厂区于 2026 年 9 月关闭'],
        ['目标', '逐步发展为系统与网络管理员，在工作中不断学习'],
        ['技能', '一线/二线支持、GLPI 和 ITIL、Windows 10/11、Microsoft 365、Active Directory、网络、PowerShell']],
      tiles: [['求职意向', 'IT 支持技术员', '无固定期限（或固定期限）合同'], ['入职时间', '立即', '无需预告期'], ['目标', '系统与网络管理', '长期目标']],
      q: ['您的职业目标是什么？', '您有哪些技能？', '您为什么离开博世？'],
      bosch: '博世位于伊泽尔（Yzeure）的厂区于 2026 年 9 月关闭，我的岗位随之结束。',
      next: ['现在', 'IT 支持技术员，无固定期限（或固定期限）合同', '可立即入职 · 巴黎、法兰西岛、蓬塔尔利耶、贝桑松']
    },
    'zh-Hant': {
      title: 'Jérémy Grosjean · IT 支援技術員', titleTab: 'Jérémy Grosjean · IT 支援技術員', whoRole: 'IT 支援技術員',
      availLine: '可立即到職 · 不定期（或定期）契約', fmAvail: '可立即到職 · 不定期（或定期）契約', fmRole: 'IT 支援技術員 · 不定期（或定期）契約',
      briefSub: 'IT 支援技術員 · 不定期（或定期）契約',
      contactIntro: '求職、提問或交流，請寫信給我：',
      tWhoami: 'Jérémy Grosjean，IT 支援技術員。正在尋找不定期（或定期）契約的工作。輸入 boot 或 contact。',
      tourBrief: '30 秒認識我：應徵職位、經歷、資格、到職時間。',
      shText: 'IT 支援技術員 Jérémy Grosjean 正在尋找不定期（或定期）契約的工作',
      shMailSubject: '簡介：Jérémy Grosjean，IT 支援技術員',
      mailSubject: 'IT 支援技術員職缺：聯絡',
      mailBody: '您好 Jérémy：\n\n我想就 IT 支援技術員職缺與您聯絡。\n\n公司：\n城市：\n契約類型：\n希望開始日期：\n電話：\n\n敬祝 順心\n',
      slotIcsTitle: '與 Jérémy Grosjean 面試（IT 支援技術員）',
      domTip: '我的工作領域在這裡輪流顯示', goalV: 'IT 支援技術員，不定期（或定期）契約',
      boot: [['ok', '已取得 TAI 職業資格（第 4 級）'], ['wait', '尋找 IT 支援技術員職位（不定期（或定期）契約）'], ['info', 'Windows 11、Microsoft 365、Active Directory'], ['info', '第一線/第二線支援，現場及遠端（GLPI、ITIL）']],
      bootShort: [['ok', '已取得 TAI 第 4 級'], ['ok', '近 4 年 IT 支援經驗'], ['wait', '尋找正式工作'], ['info', 'Windows 11、M365、AD、GLPI']],
      rows: [['應徵職位', 'IT 支援技術員職位（第一線/第二線支援、工作站、現場支援），最好是不定期契約，否則定期契約，企業或公部門皆可'],
        ['經歷', '近 4 年 IT 支援經驗，其中近 3 年在博世（Bosch），直到該廠區於 2026 年 9 月關閉'],
        ['目標', '逐步發展為系統與網路管理員，在工作中持續學習'],
        ['技能', '第一線/第二線支援、GLPI 與 ITIL、Windows 10/11、Microsoft 365、Active Directory、網路、PowerShell']],
      tiles: [['應徵職位', 'IT 支援技術員', '不定期（或定期）契約'], ['到職時間', '立即', '無需預告期'], ['目標', '系統與網路管理', '長期目標']],
      q: ['您的職涯目標是什麼？', '您有哪些技能？', '您為什麼離開博世？'],
      bosch: '博世位於伊澤爾（Yzeure）的廠區於 2026 年 9 月關閉，我的職位隨之結束。',
      next: ['現在', 'IT 支援技術員，不定期（或定期）契約', '可立即到職 · 巴黎、法蘭西島、蓬塔利耶、貝桑松']
    },
    yue: {
      title: 'Jérémy Grosjean · IT 支援技術員', titleTab: 'Jérémy Grosjean · IT 支援技術員', whoRole: 'IT 支援技術員',
      availLine: '即刻可以開工 · 長期（或者定期）合約', fmAvail: '即刻可以開工 · 長期（或者定期）合約', fmRole: 'IT 支援技術員 · 長期（或者定期）合約',
      briefSub: 'IT 支援技術員 · 長期（或者定期）合約',
      contactIntro: '搵工、問嘢或者傾偈，寫信畀我：',
      tWhoami: 'Jérémy Grosjean，IT 支援技術員。搵緊長期（或者定期）合約嘅工。打 boot 或者 contact。',
      tourBrief: '30 秒睇晒：想搵嘅職位、經驗、資格、幾時開工。',
      shText: 'IT 支援技術員 Jérémy Grosjean 搵緊長期（或者定期）合約嘅工',
      shMailSubject: '簡介：Jérémy Grosjean，IT 支援技術員',
      mailSubject: 'IT 支援技術員職位：聯絡',
      mailBody: '你好 Jérémy：\n\n我想同你傾吓 IT 支援技術員職位。\n\n公司：\n城市：\n合約類型：\n想幾時開始：\n電話：\n\n多謝\n',
      slotIcsTitle: '同 Jérémy Grosjean 面試（IT 支援技術員）',
      domTip: '我做嘢嘅範疇喺度輪住顯示', goalV: 'IT 支援技術員，長期（或者定期）合約',
      boot: [['ok', '已攞到 TAI 職業資格（第 4 級）'], ['wait', '搵緊 IT 支援技術員職位（長期（或者定期）合約）'], ['info', 'Windows 11、Microsoft 365、Active Directory'], ['info', '第一線/第二線支援，現場同遙距（GLPI、ITIL）']],
      bootShort: [['ok', '已攞 TAI 第 4 級'], ['ok', '差唔多 4 年 IT 支援'], ['wait', '搵緊正式工'], ['info', 'Windows 11、M365、AD、GLPI']],
      rows: [['想搵嘅職位', 'IT 支援技術員（第一線/第二線支援、電腦、現場支援），最好長期合約，唔係就定期合約，私人公司或者公營機構都得'],
        ['經驗', '差唔多 4 年 IT 支援經驗，其中差唔多 3 年喺博世（Bosch），做到廠區喺 2026 年 9 月關閉為止'],
        ['目標', '慢慢發展做系統同網絡管理員，喺工作中繼續學嘢'],
        ['技能', '第一線/第二線支援、GLPI 同 ITIL、Windows 10/11、Microsoft 365、Active Directory、網絡、PowerShell']],
      tiles: [['想搵嘅職位', 'IT 支援技術員', '長期（或者定期）合約'], ['幾時開工', '即刻', '唔使預告期'], ['目標', '系統同網絡管理', '長遠目標']],
      q: ['你嘅職業目標係咩？', '你有咩技能？', '點解你離開博世？'],
      bosch: '博世喺伊澤爾（Yzeure）嘅廠區喺 2026 年 9 月關閉，我份工就跟住完咗。',
      next: ['而家', 'IT 支援技術員，長期（或者定期）合約', '即刻可以開工 · 巴黎、法蘭西島、蓬塔利耶、貝桑松']
    },
    ko: {
      title: 'Jérémy Grosjean · IT 지원 기술자', titleTab: 'Jérémy Grosjean · IT 지원 기술자', whoRole: 'IT 지원 기술자',
      availLine: '즉시 근무 가능 · 정규직(또는 계약직)', fmAvail: '즉시 근무 가능 · 정규직(또는 계약직)', fmRole: 'IT 지원 기술자 · 정규직(또는 계약직)',
      briefSub: 'IT 지원 기술자 · 정규직(또는 계약직)',
      contactIntro: '채용, 문의 또는 교류를 원하시면 메일 주세요:',
      tWhoami: 'Jérémy Grosjean, IT 지원 기술자. 정규직(또는 계약직) 일자리를 찾고 있습니다. boot 또는 contact를 입력하세요.',
      tourBrief: '30초 요약: 희망 직무, 경력, 자격, 근무 가능 시기.',
      shText: 'IT 지원 기술자 Jérémy Grosjean이 정규직(또는 계약직) 일자리를 찾고 있습니다',
      shMailSubject: '프로필: Jérémy Grosjean, IT 지원 기술자',
      mailSubject: 'IT 지원 기술자 채용: 연락드립니다',
      mailBody: '안녕하세요 Jérémy 님,\n\nIT 지원 기술자 채용과 관련해 연락드립니다.\n\n회사:\n도시:\n계약 형태:\n희망 시작일:\n전화:\n\n감사합니다.\n',
      slotIcsTitle: 'Jérémy Grosjean 면접 (IT 지원 기술자)',
      domTip: '제가 일하는 분야가 여기에 번갈아 표시됩니다', goalV: 'IT 지원 기술자, 정규직(또는 계약직)',
      boot: [['ok', 'TAI 직업 자격(4단계) 취득'], ['wait', 'IT 지원 기술자 정규직(또는 계약직) 구직 중'], ['info', 'Windows 11, Microsoft 365, Active Directory'], ['info', '1·2단계 지원, 현장 및 원격 (GLPI, ITIL)']],
      bootShort: [['ok', 'TAI 4단계 취득'], ['ok', 'IT 지원 약 4년'], ['wait', '정규직·계약직 구직 중'], ['info', 'Windows 11, M365, AD, GLPI']],
      rows: [['희망 직무', 'IT 지원 기술자(1·2단계 지원, 업무용 PC, 현장 지원), 정규직 우선, 아니면 계약직, 기업 또는 공공 부문'],
        ['경력', 'IT 지원 약 4년, 그중 보쉬(Bosch)에서 약 3년(2026년 9월 사업장 폐쇄 때까지)'],
        ['목표', '현장에서 계속 배우며 시스템·네트워크 관리자로 성장'],
        ['기술', '1·2단계 지원, GLPI와 ITIL, Windows 10/11, Microsoft 365, Active Directory, 네트워크, PowerShell']],
      tiles: [['희망 직무', 'IT 지원 기술자', '정규직(또는 계약직)'], ['근무 가능', '즉시', '예고 기간 없음'], ['목표', '시스템·네트워크 관리', '장기 목표']],
      q: ['커리어 목표는 무엇인가요?', '어떤 기술이 있나요?', '왜 보쉬를 떠났나요?'],
      bosch: '이죄르(Yzeure)의 보쉬 사업장이 2026년 9월에 문을 닫으면서 제 일자리도 끝났습니다.',
      next: ['지금', 'IT 지원 기술자, 정규직(또는 계약직)', '즉시 근무 가능 · 파리, 일드프랑스, 퐁타를리에, 브장송']
    }
  };
  for (const k of Object.keys(D)) {
    const T = L[k], d = D[k]; if (!T) continue;
    T.whoRoleShort = { fr: 'technicien support', en: 'IT support tech' }[k] || d.whoRole;
    for (const key of ['title', 'titleTab', 'whoRole', 'availLine', 'fmAvail', 'fmRole', 'briefSub', 'contactIntro', 'tWhoami', 'tourBrief', 'shText', 'shMailSubject', 'mailSubject', 'mailBody', 'slotIcsTitle', 'domTip', 'boot', 'bootShort']) T[key] = d[key];
    if (T.neo) T.neo = Object.assign({}, T.neo, { goalV: d.goalV });
    const ob = T.brief || [], ot = T.briefTiles || [], oq = T.faqQ || [], ox = T.faqExtra || [];
    /* 6 lignes (la dernière sert d'intitulé aux pastilles de domaines) : titre, recherche, disponibilité, expérience, objectif, compétences */
    T.brief = [ob[0], d.rows[0], ob[4], d.rows[1], d.rows[2], d.rows[3]];
    /* 8 tuiles ; les places 5 (lieu), 6 (mobilité) et 7 (codes officiels) ne bougent pas */
    T.briefTiles = [d.tiles[0], d.tiles[1], ot[4], ot[0], d.tiles[2], ot[5], ot[6], ot[7] && [ot[7][0], 'RNCP225', String(ot[7][2] || '').split(' · ')[0]]];
    /* Questions 0 à 5 = lignes ci-dessus, 6 à 10 = réponses supplémentaires, 11 = contact */
    T.faqQ = [oq[0], oq[1], oq[4], oq[7], d.q[0], d.q[1], oq[6], d.q[2], oq[8], oq[9], oq[10], oq[11]];
    T.faqExtra = [ox[0], d.bosch, ox[2], ox[3], ox[4]];
    T.faqMore = [];
    if (Array.isArray(T.pcItems)) T.pcItems = [['next', d.next[0], d.next[1], d.next[2], []]].concat(T.pcItems.filter(p => p[0] !== 'next'));
  }
})(window.JG_I18N || {});
/* Lot 74 : parcours aligné sur le profil LinkedIn (Bosch : ServiceNow, SCCM/MECM, Intune, Entra ID… ; Scopus : GLPI, Fortinet, Hyper-V… ; Excelium : 4 000 sites) */
(function (L) {
  const D = {
    fr: {
      boschT: 'Technicien informatique, support de proximité N1/N2',
      bosch: ['Support N1/N2 sur site et à distance pour environ 270 collaborateurs, en binôme : environ 25 à 40 tickets par semaine sous ServiceNow', 'Migration d’environ 80 postes vers Windows 11 (SCCM/MECM), déploiement d’applications et de correctifs (SCCM, Intune)', 'Active Directory et Entra ID, Microsoft 365, Exchange Online et Teams ; flotte mobile iOS/Android sous Intune', 'Sécurité des postes : BitLocker, Defender for Endpoint, MFA ; serveurs Windows de proximité (impression, partages)', 'Switchs Cisco, téléphonie IP, imprimantes réseau, utilisateurs SAP ; départ en septembre 2026 à la fermeture du site'],
      scopus: ['Support N1/N2 pour environ 30 à 35 postes et SAV client, dans une équipe de 4 techniciens : environ 40 à 55 tickets par semaine (GLPI, INCOService)', 'Windows Server et Active Directory, Hyper-V, sauvegardes sur NAS Synology', 'Pare-feu Fortinet, VPN FortiClient, correctifs WSUS, BitLocker, MFA Microsoft 365', 'Installation et SAV d’imprimantes à badges et d’encodeurs RFID chez les clients, en Île-de-France et partout en France', 'Sauvegarde et migration de bases SQL Server et Access'],
      exc: ['Supervision en temps réel d’environ 4 000 sites, 24 h/24, dans un environnement certifié APSAD P3', 'Qualification des alertes selon les délais (SLA), diagnostic N1 à distance (liaisons IP/GPRS, vidéo, contrôle d’accès)'],
      skills: 'Support N1/N2, ServiceNow et GLPI, ITIL, Windows 10/11, SCCM/MECM et Intune, Microsoft 365, Active Directory et Entra ID, réseau, PowerShell',
      b3: 'Windows 11, Microsoft 365, Intune, SCCM, Active Directory', b4: 'Support N1/N2 sur site et à distance (ServiceNow, GLPI)', bs4: 'ServiceNow, GLPI, Intune, AD'
    },
    en: {
      boschT: 'IT technician, level 1/2 on-site support',
      bosch: ['Level 1/2 support on site and remotely for about 270 employees, in a team of two: about 25 to 40 tickets a week in ServiceNow', 'Migration of about 80 workstations to Windows 11 (SCCM/MECM), deployment of applications and patches (SCCM, Intune)', 'Active Directory and Entra ID, Microsoft 365, Exchange Online and Teams; iOS/Android mobile fleet in Intune', 'Endpoint security: BitLocker, Defender for Endpoint, MFA; local Windows servers (printing, file shares)', 'Cisco switches, IP telephony, network printers, SAP users; left in September 2026 when the site closed'],
      scopus: ['Level 1/2 support for about 30 to 35 workstations and customer after-sales, in a team of 4 technicians: about 40 to 55 tickets a week (GLPI, INCOService)', 'Windows Server and Active Directory, Hyper-V, backups to a Synology NAS', 'Fortinet firewall, FortiClient VPN, WSUS patching, BitLocker, Microsoft 365 MFA', 'Installation and repair of badge printers and RFID encoders at customer sites, in the Paris region and all over France', 'Backup and migration of SQL Server and Access databases'],
      exc: ['Real-time monitoring of about 4,000 sites, 24/7, in an APSAD P3 certified environment', 'Alert triage within agreed times (SLA), remote level 1 diagnosis (IP/GPRS links, video, access control)'],
      skills: 'Level 1/2 support, ServiceNow and GLPI, ITIL, Windows 10/11, SCCM/MECM and Intune, Microsoft 365, Active Directory and Entra ID, networking, PowerShell',
      b3: 'Windows 11, Microsoft 365, Intune, SCCM, Active Directory', b4: 'Level 1/2 support, on-site and remote (ServiceNow, GLPI)', bs4: 'ServiceNow, GLPI, Intune, AD'
    },
    'zh-Hans': {
      boschT: 'IT 技术员，一线/二线现场支持',
      bosch: ['为约 270 名员工提供现场和远程一线/二线支持，两人小组：每周约 25 到 40 张 ServiceNow 工单', '将约 80 台电脑迁移到 Windows 11（SCCM/MECM），部署应用和补丁（SCCM、Intune）', 'Active Directory 和 Entra ID、Microsoft 365、Exchange Online 和 Teams；用 Intune 管理 iOS/Android 移动设备', '终端安全：BitLocker、Defender for Endpoint、多因素认证；本地 Windows 服务器（打印、共享）', 'Cisco 交换机、IP 电话、网络打印机、SAP 用户；2026 年 9 月厂区关闭时离职'],
      scopus: ['在 4 人技术团队中，为约 30 到 35 台电脑提供一线/二线支持和客户售后：每周约 40 到 55 张工单（GLPI、INCOService）', 'Windows Server 和 Active Directory、Hyper-V、备份到 Synology NAS', 'Fortinet 防火墙、FortiClient VPN、WSUS 补丁、BitLocker、Microsoft 365 多因素认证', '在法兰西岛和法国各地客户现场安装和维修证卡打印机及 RFID 编码器', 'SQL Server 和 Access 数据库的备份与迁移'],
      exc: ['在 APSAD P3 认证环境中，全天候实时监控约 4000 个站点', '按约定时限（SLA）判定告警，远程一线诊断（IP/GPRS 链路、视频、门禁）'],
      skills: '一线/二线支持、ServiceNow 和 GLPI、ITIL、Windows 10/11、SCCM/MECM 和 Intune、Microsoft 365、Active Directory 和 Entra ID、网络、PowerShell',
      b3: 'Windows 11、Microsoft 365、Intune、SCCM、Active Directory', b4: '一线/二线支持，现场及远程（ServiceNow、GLPI）', bs4: 'ServiceNow、GLPI、Intune、AD'
    },
    'zh-Hant': {
      boschT: 'IT 技術員，第一線/第二線現場支援',
      bosch: ['為約 270 名員工提供現場與遠端第一線/第二線支援，兩人小組：每週約 25 到 40 張 ServiceNow 工單', '將約 80 台電腦移轉到 Windows 11（SCCM/MECM），部署應用程式與修補程式（SCCM、Intune）', 'Active Directory 與 Entra ID、Microsoft 365、Exchange Online 與 Teams；以 Intune 管理 iOS/Android 行動裝置', '端點安全：BitLocker、Defender for Endpoint、多重要素驗證；在地 Windows 伺服器（列印、共用）', 'Cisco 交換器、IP 電話、網路印表機、SAP 使用者；2026 年 9 月廠區關閉時離職'],
      scopus: ['在 4 人技術團隊中，為約 30 到 35 台電腦提供第一線/第二線支援與客戶售後：每週約 40 到 55 張工單（GLPI、INCOService）', 'Windows Server 與 Active Directory、Hyper-V、備份到 Synology NAS', 'Fortinet 防火牆、FortiClient VPN、WSUS 修補、BitLocker、Microsoft 365 多重要素驗證', '在法蘭西島與法國各地客戶現場安裝與維修證卡印表機及 RFID 編碼器', 'SQL Server 與 Access 資料庫的備份與移轉'],
      exc: ['在 APSAD P3 認證環境中，全天候即時監控約 4000 個據點', '依約定時限（SLA）判定警報，遠端第一線診斷（IP/GPRS 連線、影像、門禁）'],
      skills: '第一線/第二線支援、ServiceNow 與 GLPI、ITIL、Windows 10/11、SCCM/MECM 與 Intune、Microsoft 365、Active Directory 與 Entra ID、網路、PowerShell',
      b3: 'Windows 11、Microsoft 365、Intune、SCCM、Active Directory', b4: '第一線/第二線支援，現場及遠端（ServiceNow、GLPI）', bs4: 'ServiceNow、GLPI、Intune、AD'
    },
    yue: {
      boschT: 'IT 技術員，第一線/第二線現場支援',
      bosch: ['兩人一組，幫大約 270 個同事做現場同遙距第一線/第二線支援：每星期大約 25 至 40 張 ServiceNow 工單', '將大約 80 部電腦轉去 Windows 11（SCCM/MECM），部署程式同修補（SCCM、Intune）', 'Active Directory 同 Entra ID、Microsoft 365、Exchange Online 同 Teams；用 Intune 管 iOS/Android 手機', '電腦保安：BitLocker、Defender for Endpoint、多重認證；本地 Windows 伺服器（打印、共享）', 'Cisco 交換機、IP 電話、網絡打印機、SAP 用戶；2026 年 9 月廠區關閉嗰陣離職'],
      scopus: ['喺 4 個技術員嘅團隊入面，幫大約 30 至 35 部電腦做第一線/第二線支援同客戶售後：每星期大約 40 至 55 張工單（GLPI、INCOService）', 'Windows Server 同 Active Directory、Hyper-V、備份去 Synology NAS', 'Fortinet 防火牆、FortiClient VPN、WSUS 修補、BitLocker、Microsoft 365 多重認證', '喺法蘭西島同全法國客戶度安裝同維修證件打印機同 RFID 編碼器', 'SQL Server 同 Access 資料庫備份同搬遷'],
      exc: ['喺 APSAD P3 認證環境，24 小時即時監察大約 4000 個地點', '按約定時限（SLA）判斷警報，遙距第一線診斷（IP/GPRS 連線、影像、門禁）'],
      skills: '第一線/第二線支援、ServiceNow 同 GLPI、ITIL、Windows 10/11、SCCM/MECM 同 Intune、Microsoft 365、Active Directory 同 Entra ID、網絡、PowerShell',
      b3: 'Windows 11、Microsoft 365、Intune、SCCM、Active Directory', b4: '第一線/第二線支援，現場同遙距（ServiceNow、GLPI）', bs4: 'ServiceNow、GLPI、Intune、AD'
    },
    ko: {
      boschT: 'IT 기술자, 현장 1·2단계 지원',
      bosch: ['직원 약 270명을 2인 1조로 현장·원격 1·2단계 지원: 주당 약 25~40건의 ServiceNow 티켓', 'PC 약 80대를 Windows 11로 마이그레이션(SCCM/MECM), 애플리케이션·패치 배포(SCCM, Intune)', 'Active Directory와 Entra ID, Microsoft 365, Exchange Online, Teams; Intune으로 iOS/Android 모바일 관리', '엔드포인트 보안: BitLocker, Defender for Endpoint, MFA; 현장 Windows 서버(인쇄, 공유)', 'Cisco 스위치, IP 전화, 네트워크 프린터, SAP 사용자; 2026년 9월 사업장 폐쇄로 퇴사'],
      scopus: ['기술자 4명 팀에서 PC 약 30~35대 1·2단계 지원과 고객 A/S: 주당 약 40~55건의 티켓(GLPI, INCOService)', 'Windows Server와 Active Directory, Hyper-V, Synology NAS 백업', 'Fortinet 방화벽, FortiClient VPN, WSUS 패치, BitLocker, Microsoft 365 MFA', '일드프랑스와 프랑스 전역 고객사에서 카드 프린터·RFID 인코더 설치 및 수리', 'SQL Server·Access 데이터베이스 백업과 이전'],
      exc: ['APSAD P3 인증 환경에서 약 4,000개 사이트를 24시간 실시간 감시', '약속된 시간(SLA) 내 경보 판단, 원격 1단계 진단(IP/GPRS 회선, 영상, 출입 통제)'],
      skills: '1·2단계 지원, ServiceNow와 GLPI, ITIL, Windows 10/11, SCCM/MECM과 Intune, Microsoft 365, Active Directory와 Entra ID, 네트워크, PowerShell',
      b3: 'Windows 11, Microsoft 365, Intune, SCCM, Active Directory', b4: '1·2단계 지원, 현장 및 원격 (ServiceNow, GLPI)', bs4: 'ServiceNow, GLPI, Intune, AD'
    }
  };
  for (const k of Object.keys(D)) {
    const T = L[k], d = D[k]; if (!T || !Array.isArray(T.pcItems)) continue;
    const jobs = T.pcItems.filter(p => p[0] === 'job');
    if (jobs[0]) { jobs[0][2] = d.boschT; jobs[0][4] = d.bosch; }
    if (jobs[1]) jobs[1][4] = d.scopus;
    if (jobs[2]) jobs[2][4] = d.exc;
    if (Array.isArray(T.brief) && T.brief[5]) T.brief[5] = [T.brief[5][0], d.skills];
    if (Array.isArray(T.boot) && T.boot.length === 4) { T.boot[2] = ['info', d.b3]; T.boot[3] = ['info', d.b4]; }
    if (Array.isArray(T.bootShort) && T.bootShort[3]) T.bootShort[3] = ['info', d.bs4];
  }
})(window.JG_I18N || {});
/* Lot 77 : activité de Scopus en quelques mots (source : scopus.fr) */
(function (L) {
  const S = { fr: 'Scopus, spécialiste français des badges sécurisés et du contrôle d’accès · Jouy-en-Josas', en: 'Scopus, French specialist in secure ID badges and access control · Jouy-en-Josas', 'zh-Hans': 'Scopus（法国安全证件卡与门禁专业公司）· Jouy-en-Josas', 'zh-Hant': 'Scopus（法國安全識別證與門禁專業公司）· Jouy-en-Josas', yue: 'Scopus（法國安全識別證同門禁專門公司）· Jouy-en-Josas', ko: 'Scopus(프랑스 보안 사원증·출입 통제 전문 기업) · Jouy-en-Josas' };
  for (const k of Object.keys(S)) {
    const T = L[k]; if (!T || !Array.isArray(T.pcItems)) continue;
    const j = T.pcItems.find(p => p[0] === 'job' && /^Scopus/.test(p[3] || ''));
    if (j) j[3] = S[k];
  }
})(window.JG_I18N || {});
/* Lot 79 : la FAQ posait deux fois la question de l'objectif (questions 5 et 10) ; la 10e porte maintenant sur la fonction publique */
(function (L) {
  const D = {
    fr: ['La fonction publique vous intéresse-t-elle ?', 'Oui : je postule aussi comme contractuel dans la fonction publique (ministères, collectivités, hôpitaux), en CDD comme en CDI.'],
    en: ['Are you open to public-sector jobs?', 'Yes: I also apply as a contract agent in the French public sector (ministries, local authorities, hospitals), on fixed-term or permanent contracts.'],
    'zh-Hans': ['您考虑公共部门的职位吗？', '考虑：我也以合同制人员身份申请法国公共部门的职位（部委、地方政府、医院），固定期限或无固定期限合同均可。'],
    'zh-Hant': ['您考慮公部門的職缺嗎？', '考慮：我也以契約人員身分應徵法國公部門的職缺（部會、地方政府、醫院），定期或不定期契約皆可。'],
    yue: ['你會唔會考慮公營機構嘅工？', '會：我都有以合約員工身份申請法國公營機構嘅職位（政府部門、地方政府、醫院），定期或者長期合約都得。'],
    ko: ['공공 부문 일자리도 고려하나요?', '네: 프랑스 공공 부문(정부 부처, 지방자치단체, 병원)에도 계약 직원으로 지원하고 있으며, 계약직과 정규직 모두 가능합니다.']
  };
  for (const k of Object.keys(D)) {
    const T = L[k]; if (!T || !Array.isArray(T.faqQ) || !Array.isArray(T.faqExtra) || T.faqQ.length !== 12) continue;
    T.faqQ[9] = D[k][0]; T.faqExtra[3] = D[k][1];
  }
})(window.JG_I18N || {});
/* Lot 84 : « Ma méthode de support » (6 étapes, 12 situations concrètes) et 16 mots du support ajoutés au glossaire */
(function (L) {
  const D = {
    fr: {
      mtBtn: 'Ma méthode', mtTitle: 'Ma méthode de support',
      mtSub: 'Comment je prends en charge une demande, du premier appel à la documentation, avec des situations concrètes du quotidien d’un technicien support et de proximité.',
      mtStepsT: 'Ma méthode en 6 étapes',
      mtSteps: ['Écouter et reformuler', 'Qualifier : incident ou demande ? urgent ?', 'Agir (ou escalader)', 'Informer l’utilisateur', 'Tracer dans l’outil de tickets (GLPI)', 'Documenter si ça se répète'],
      mtPrinciple: 'Mon principe : un utilisateur ne reste jamais sans nouvelles. Même quand je n’ai pas encore la solution, je le tiens informé et je m’engage sur un délai.',
      mtCasesT: '12 situations concrètes', mtCasesSub: 'Ouvrez une situation pour voir comment je la traite.',
      mtRefl: 'Les bons réflexes', mtEx: 'Exemple de réponse',
      mtHelp: 'ma méthode et 12 situations concrètes',
      mtCases: [
        ['Visioconférence de la direction dans 30 min', 'La direction a une réunion en visio dans 30 minutes. On m’appelle : « l’écran ne s’affiche pas, rien ne marche ».',
          ['J’y vais tout de suite, calme et souriant', 'Je vérifie dans l’ordre : câble HDMI, station d’accueil, source d’affichage, son, caméra', 'Je prévois un plan B : autre PC, autre salle ou autre outil de visio', 'Je reste à côté au début de la réunion', 'Après : ticket et, si le problème revient, une fiche pour la salle'],
          '« J’arrive tout de suite. » Sur place, je vérifie le câble HDMI et la station d’accueil, puis la source d’affichage et le son. Si rien ne repart en 10 minutes, je passe au plan B, un autre PC ou une autre salle, pour que la réunion commence à l’heure. Je reste à côté au début, puis je trace l’intervention.'],
        ['Tour des salles du matin', 'Pendant mon tour du matin, je trouve une salle débranchée et une télécommande sans piles.',
          ['Je rebranche et je teste tout de suite', 'Je remplace les piles et je vérifie le stock', 'Je trace dans l’outil de tickets', 'Si ça se répète : une petite affiche ou une procédure pour les utilisateurs'],
          'Je rebranche, je teste l’affichage et le son, je change les piles et je note le tout. Si la même salle est souvent débranchée, je propose une affiche « merci de laisser les câbles branchés » et j’en parle à mon binôme.'],
        ['Utilisateur énervé', 'Un utilisateur m’interpelle sèchement : « Ça fait trois jours que mon problème n’est pas réglé ! »',
          ['J’écoute sans couper et je reste calme', 'Je reformule et je reconnais la gêne', 'Je regarde le ticket tout de suite', 'Je m’engage : « je cherche et je reviens vers vous avant… »', 'Je tiens ma promesse et je le tiens informé'],
          'Je l’écoute jusqu’au bout, puis : « Je comprends, trois jours c’est long. Je regarde votre ticket tout de suite. » Je donne une échéance précise et je le rappelle même si je n’ai pas encore la solution.'],
        ['Ticket sans solution', 'Un ticket reste sans solution depuis plusieurs jours.',
          ['J’informe l’utilisateur : « en cours, je cherche »', 'Je cherche : documentation, base de connaissances, veille', 'Je demande à mon binôme', 'Si besoin, j’escalade (autre équipe, éditeur, responsable applicatif)', 'Je documente la solution trouvée'],
          'Je préviens l’utilisateur que c’est en cours. Je cherche dans la documentation et je demande à mon binôme. Si ça dépasse mon périmètre, j’escalade au bon interlocuteur avec toutes les informations. Une fois résolu, j’écris une fiche pour la prochaine fois.'],
        ['Nouvel arrivant dans 15 jours', 'Les RH annoncent un nouvel arrivant dans 15 jours.',
          ['Je demande la création du compte à l’équipe concernée', 'Je prépare un poste standard, identique pour tous', 'Je mets à jour l’inventaire du parc', 'Je prépare les accès : messagerie, outil collaboratif, listes de diffusion', 'Le jour J : accueil et prise en main'],
          'Dès l’annonce, je demande la création du compte et je prépare le poste. J’enregistre le matériel dans l’inventaire et je vérifie les accès. Le premier jour, je l’accueille et je lui montre l’essentiel.'],
        ['Stock bientôt vide', 'Il ne reste que deux claviers en stock.',
          ['Je préviens mon responsable à l’avance (environ 15 jours)', 'Avec la quantité, le besoin estimé et une référence', 'Je mets à jour l’inventaire'],
          '« Il ne reste que deux claviers ; au rythme actuel, il faudra recommander d’ici deux semaines. » Je donne la quantité nécessaire pour que la commande puisse être validée à temps.'],
        ['Membre de la direction sur Mac', 'Un membre de la direction, sur Mac, a un problème urgent juste avant une réunion.',
          ['Je passe la demande en priorité et je me déplace', 'Je reste discret et rassurant', 'Je connais le Mac : j’en utilise un au quotidien', 'Solution rapide d’abord, solution de fond ensuite'],
          'Je règle d’abord ce qui bloque la réunion, puis je reviens plus tard pour traiter la cause.'],
        ['Mot de passe et double authentification', 'Un utilisateur a changé de téléphone et ne reçoit plus son code de double authentification (MFA).',
          ['Je vérifie d’abord son identité', 'Je réinitialise sa méthode MFA, ou je passe par l’équipe qui gère l’annuaire', 'Je l’aide à enregistrer son nouveau téléphone', 'Je trace la demande'],
          'Je vérifie que c’est bien lui, par exemple en le rappelant sur un numéro connu ou en le voyant en personne. Ensuite je réinitialise sa méthode d’authentification, ou je fais la demande à l’équipe qui gère l’Active Directory, et je l’aide à enregistrer son nouveau téléphone.'],
        ['E-mail suspect', 'Un utilisateur a cliqué sur un lien dans un e-mail bizarre et a tapé son mot de passe.',
          ['Je le rassure, sans le culpabiliser', 'Je débranche le poste du réseau si besoin', 'Je fais changer son mot de passe tout de suite', 'Je préviens le RSSI et mon responsable', 'Je sensibilise ensuite l’équipe'],
          'Je le rassure : il a bien fait de prévenir. Je fais changer son mot de passe immédiatement, j’isole le poste si nécessaire et je transmets l’e-mail au RSSI. Ensuite, je propose un petit rappel aux collègues sur les e-mails frauduleux.'],
        ['Problème qui revient', 'Chaque semaine, plusieurs utilisateurs m’appellent pour scanner vers leur messagerie avec le photocopieur.',
          ['Je repère la répétition dans les tickets', 'Je rédige un tutoriel d’une page', 'Je propose une session d’une heure (sur place et en visio)', 'J’ajoute la fiche à la base de connaissances'],
          'J’écris un tutoriel d’une page avec captures d’écran et je propose une courte session, sur place et en visio. Je l’ajoute ensuite à la base de connaissances.'],
        ['Deux urgences en même temps', 'Une salle de réunion importante ne marche pas et, en même temps, un utilisateur n’a plus accès à sa messagerie.',
          ['Je priorise selon l’impact et l’urgence', 'La réunion qui commence passe en premier', 'Je préviens l’autre utilisateur : « j’arrive dans 15 minutes »', 'Je peux demander l’aide de mon binôme'],
          'Une réunion qui va commencer touche plusieurs personnes : j’y vais d’abord. Je préviens l’autre utilisateur que j’arrive dans 15 minutes, ou je demande à mon binôme de le prendre en charge.'],
        ['Logiciel non autorisé', 'Un utilisateur me demande d’installer un logiciel non autorisé, par exemple TeamViewer.',
          ['Je refuse poliment en expliquant la règle de sécurité', 'Je propose une solution autorisée', 'Si le besoin est réel : demande de validation au RSSI'],
          'Je lui explique que ce n’est pas autorisé pour des raisons de sécurité et je lui propose une solution autorisée, comme le partage d’écran de l’outil collaboratif. Si c’est un vrai besoin métier, je demande une validation au RSSI.']
      ],
      gloss: [
        ['MFA', 'Double authentification : en plus du mot de passe, un code ou une validation sur le téléphone.', ['double authentification']],
        ['VPN', 'Tunnel chiffré pour accéder au réseau de l’entreprise depuis l’extérieur.'],
        ['TPM 2.0', 'Puce de sécurité de l’ordinateur, obligatoire pour Windows 11.', ['TPM']],
        ['BitLocker', 'Chiffrement du disque sous Windows : sans la clé, les données d’un PC volé restent illisibles.'],
        ['SCCM', 'Outil Microsoft (aussi appelé MECM) pour déployer logiciels, mises à jour et systèmes sur les postes.', ['MECM']],
        ['Intune', 'Outil Microsoft de gestion à distance des ordinateurs et des téléphones, par Internet.'],
        ['Jamf', 'Outil de gestion à distance des Mac, iPhone et iPad.'],
        ['MDM', 'Gestion des appareils mobiles à distance : réglages, applications, effacement en cas de perte.'],
        ['GLPI', 'Logiciel libre de tickets d’assistance et d’inventaire du parc informatique.'],
        ['ITIL', 'Bonnes pratiques du support. Il distingue l’incident (un service qui marchait est interrompu) de la demande (un besoin nouveau : accès, matériel, logiciel).'],
        ['BYOD', 'Utiliser son propre appareil (ordinateur, téléphone) pour le travail.'],
        ['PSSI', 'Politique de sécurité des systèmes d’information : les règles de sécurité de l’organisation.'],
        ['RSSI', 'Responsable de la sécurité des systèmes d’information.'],
        ['ENT', 'Environnement numérique de travail : le portail web d’un établissement.'],
        ['VDI', 'Postes de travail virtuels, hébergés sur des serveurs et utilisés à distance.'],
        ['LDAP', 'Protocole utilisé pour interroger un annuaire d’utilisateurs, comme Active Directory.']
      ]
    },
    en: {
      mtBtn: 'My method', mtTitle: 'My support method',
      mtSub: 'How I handle a request, from the first call to the documentation, with real situations from the daily life of an IT support and desk-side technician.',
      mtStepsT: 'My method in 6 steps',
      mtSteps: ['Listen and rephrase', 'Qualify: incident or request? urgent?', 'Act (or escalate)', 'Keep the user informed', 'Log it in the ticketing tool (GLPI)', 'Document it if it happens again'],
      mtPrinciple: 'My rule: a user is never left without news. Even when I don’t have the solution yet, I keep them informed and commit to a time.',
      mtCasesT: '12 real situations', mtCasesSub: 'Open a situation to see how I handle it.',
      mtRefl: 'The right reflexes', mtEx: 'Example answer',
      mtHelp: 'my method and 12 real situations',
      mtCases: [
        ['Management video call in 30 min', 'Management has a video meeting in 30 minutes. I get a call: “the screen won’t display, nothing works”.',
          ['I go straight away, calm and smiling', 'I check in order: HDMI cable, docking station, display source, sound, camera', 'I have a plan B: another PC, another room or another video tool', 'I stay nearby as the meeting starts', 'Afterwards: a ticket and, if it happens again, a guide for the room'],
          '“I’m on my way.” On site, I check the HDMI cable and the docking station, then the display source and the sound. If nothing works within 10 minutes, I switch to plan B, another PC or another room, so the meeting starts on time. I stay nearby at the start, then log the intervention.'],
        ['Morning room check', 'During my morning round, I find a room unplugged and a remote control with no batteries.',
          ['I plug it back in and test right away', 'I replace the batteries and check the stock', 'I log it in the ticketing tool', 'If it happens again: a small sign or a procedure for users'],
          'I plug it back in, test the display and sound, change the batteries and log everything. If the same room is often unplugged, I suggest a “please leave the cables plugged in” sign and talk to my teammate.'],
        ['Angry user', 'A user snaps at me: “My problem hasn’t been fixed for three days!”',
          ['I listen without interrupting and stay calm', 'I rephrase and acknowledge the inconvenience', 'I look at the ticket right away', 'I commit: “I’ll look into it and get back to you before…”', 'I keep my promise and keep them informed'],
          'I listen to the end, then: “I understand, three days is a long time. I’m looking at your ticket now.” I give a precise deadline and call back even if I don’t have the solution yet.'],
        ['Ticket with no solution', 'A ticket has had no solution for several days.',
          ['I tell the user: “in progress, I’m looking into it”', 'I search: documentation, knowledge base, tech watch', 'I ask my teammate', 'If needed, I escalate (another team, the vendor, the application owner)', 'I document the solution found'],
          'I let the user know it’s in progress. I search the documentation and ask my teammate. If it’s beyond my scope, I escalate to the right person with all the details. Once solved, I write a guide for next time.'],
        ['New starter in 15 days', 'HR announces a new starter in 15 days.',
          ['I ask the right team to create the account', 'I prepare a standard workstation, identical for everyone', 'I update the asset inventory', 'I prepare access: email, collaboration tool, mailing lists', 'On day one: welcome and getting started'],
          'As soon as it’s announced, I request the account and prepare the workstation. I record the equipment in the inventory and check the access. On the first day, I welcome them and show them the essentials.'],
        ['Stock running low', 'Only two keyboards are left in stock.',
          ['I warn my manager in advance (about 15 days)', 'With the quantity, the estimated need and a reference', 'I update the inventory'],
          '“Only two keyboards left; at the current rate we’ll need to reorder within two weeks.” I give the quantity needed so the order can be approved in time.'],
        ['Executive on a Mac', 'A member of management, on a Mac, has an urgent problem just before a meeting.',
          ['I make it a priority and go there', 'I stay discreet and reassuring', 'I know the Mac: I use one every day', 'Quick fix first, root cause later'],
          'I first fix what blocks the meeting, then come back later to deal with the cause.'],
        ['Password and two-factor authentication', 'A user changed phones and no longer receives their two-factor (MFA) code.',
          ['I check their identity first', 'I reset their MFA method, or go through the team that manages the directory', 'I help them register their new phone', 'I log the request'],
          'I make sure it’s really them, for example by calling back on a known number or seeing them in person. Then I reset their authentication method, or ask the team that manages Active Directory, and help them register the new phone.'],
        ['Suspicious email', 'A user clicked a link in a strange email and typed their password.',
          ['I reassure them, without blaming', 'I disconnect the computer from the network if needed', 'I have them change their password right away', 'I alert the CISO and my manager', 'I then raise the team’s awareness'],
          'I reassure them: they did the right thing by telling me. I have the password changed immediately, isolate the computer if necessary and forward the email to the CISO. Then I suggest a short reminder to colleagues about fraudulent emails.'],
        ['Recurring problem', 'Every week, several users call me to scan to their email with the copier.',
          ['I spot the pattern in the tickets', 'I write a one-page tutorial', 'I offer a one-hour session (on site and by video)', 'I add the guide to the knowledge base'],
          'I write a one-page tutorial with screenshots and offer a short session, on site and by video. Then I add it to the knowledge base.'],
        ['Two emergencies at once', 'An important meeting room isn’t working and, at the same time, a user has lost access to their email.',
          ['I prioritise by impact and urgency', 'The meeting about to start comes first', 'I tell the other user: “I’ll be there in 15 minutes”', 'I can ask my teammate for help'],
          'A meeting about to start affects several people, so I go there first. I tell the other user I’ll be there in 15 minutes, or ask my teammate to take it.'],
        ['Unauthorised software', 'A user asks me to install unauthorised software, for example TeamViewer.',
          ['I politely refuse and explain the security rule', 'I suggest an approved alternative', 'If the need is real: approval request to the CISO'],
          'I explain that it isn’t allowed for security reasons and suggest an approved solution, such as screen sharing in the collaboration tool. If it’s a genuine business need, I ask the CISO for approval.']
      ],
      gloss: [
        ['MFA', 'Multi-factor authentication: besides the password, a code or an approval on the phone.', ['two-factor']],
        ['VPN', 'Encrypted tunnel to reach the company network from outside.'],
        ['TPM 2.0', 'Security chip in the computer, required for Windows 11.', ['TPM']],
        ['BitLocker', 'Windows disk encryption: without the key, data on a stolen PC stays unreadable.'],
        ['SCCM', 'Microsoft tool (also called MECM) to deploy software, updates and operating systems to computers.', ['MECM']],
        ['Intune', 'Microsoft tool to manage computers and phones remotely over the Internet.'],
        ['Jamf', 'Tool to manage Macs, iPhones and iPads remotely.'],
        ['MDM', 'Mobile device management: settings, apps and remote wipe if a device is lost.'],
        ['GLPI', 'Open-source helpdesk ticketing and IT asset inventory software.'],
        ['ITIL', 'IT support best practices. It separates an incident (a service that worked is interrupted) from a request (a new need: access, hardware, software).'],
        ['BYOD', 'Bring your own device: using your own computer or phone for work.'],
        ['PSSI', 'French term for the information security policy: the organisation’s security rules.'],
        ['CISO', 'Chief information security officer (RSSI in French).', ['RSSI']],
        ['ENT', 'French term for a digital workspace: an institution’s web portal.'],
        ['VDI', 'Virtual desktops hosted on servers and used remotely.'],
        ['LDAP', 'Protocol used to query a user directory such as Active Directory.']
      ]
    },
    'zh-Hans': {
      mtBtn: '我的方法', mtTitle: '我的 IT 支持方法',
      mtSub: '从第一通电话到写成文档，我如何处理一个请求，并配上 IT 支持和现场技术员日常工作中的真实情境。',
      mtStepsT: '我的方法：6 个步骤',
      mtSteps: ['倾听并复述', '定性：故障还是服务请求？是否紧急？', '处理（或升级）', '告知用户进展', '在工单系统（GLPI）中记录', '问题重复出现时写成文档'],
      mtPrinciple: '我的原则：绝不让用户没有消息。即使还没有解决方案，我也会告知进展，并承诺一个时间。',
      mtCasesT: '12 个真实情境', mtCasesSub: '打开一个情境，看看我如何处理。',
      mtRefl: '正确的做法', mtEx: '回答示例',
      mtHelp: '我的方法和 12 个真实情境',
      mtCases: [
        ['管理层 30 分钟后开视频会议', '管理层 30 分钟后有视频会议。有人打电话给我：“屏幕不显示，什么都不行”。',
          ['我马上过去，保持冷静和微笑', '依次检查：HDMI 线、扩展坞、显示信号源、声音、摄像头', '准备 B 计划：换电脑、换会议室或换视频工具', '会议开始时我留在旁边', '之后：建工单；如果问题再次出现，为会议室写一份说明'],
          '“我马上到。”到现场后，我检查 HDMI 线和扩展坞，再检查信号源和声音。如果 10 分钟内还不行，就启用 B 计划，换电脑或换会议室，让会议准时开始。会议开始时我留在旁边，之后记录这次处理。'],
        ['早上巡检会议室', '早上巡检时，我发现一间会议室没插电，一个遥控器没有电池。',
          ['马上插好电并测试', '更换电池并检查库存', '在工单系统中记录', '如果反复出现：贴一张小告示或给用户写操作说明'],
          '我插好电，测试显示和声音，换电池并全部记录下来。如果同一间会议室经常被拔线，我会建议贴上“请勿拔线”的告示，并和搭档沟通。'],
        ['用户很生气', '一位用户语气很冲：“我的问题三天了还没解决！”',
          ['耐心听完，不打断，保持冷静', '复述问题，承认给他带来的不便', '马上查看工单', '做出承诺：“我来查，……之前回复您”', '说到做到，随时告知进展'],
          '我听他说完，然后说：“我理解，三天确实很久。我现在就看您的工单。”我给出明确的时间，即使还没解决，也会按时回电。'],
        ['工单迟迟没有解决', '一个工单好几天都没找到解决办法。',
          ['告知用户：“正在处理，我在查”', '查资料：文档、知识库、技术动态', '请教搭档', '必要时升级（其他团队、厂商、应用负责人）', '把找到的解决办法写成文档'],
          '我先告诉用户正在处理。我查文档，也请教搭档。如果超出我的职责范围，就带着全部信息升级给合适的人。解决后，我写一份说明供下次参考。'],
        ['15 天后有新员工入职', '人事部门通知 15 天后有新员工入职。',
          ['请相关团队创建账户', '准备一台人人相同的标准电脑', '更新资产清单', '准备各项权限：邮箱、协作工具、邮件列表', '入职当天：迎接并带他上手'],
          '一收到通知，我就申请创建账户并准备电脑。我把设备登记到资产清单，并检查各项权限。第一天，我迎接他，带他了解最基本的操作。'],
        ['库存快用完了', '库存里只剩两个键盘。',
          ['提前约 15 天通知主管', '说明数量、预计需求和型号', '更新资产清单'],
          '“只剩两个键盘了，按现在的用量，两周内需要补货。”我说明所需数量，方便及时批准采购。'],
        ['使用 Mac 的管理层', '一位使用 Mac 的管理层成员在会议前遇到紧急问题。',
          ['优先处理，并亲自过去', '保持低调，让对方安心', '我熟悉 Mac：我每天都在用', '先快速解决，再处理根本原因'],
          '我先解决影响会议的问题，之后再回来处理根本原因。'],
        ['密码和双重认证', '一位用户换了手机，收不到双重认证（MFA）验证码了。',
          ['先核实身份', '重置他的 MFA 方式，或交给负责目录服务的团队', '帮他登记新手机', '记录这次请求'],
          '我先确认是他本人，比如拨打已知号码回电或当面确认。然后重置他的认证方式，或请负责 Active Directory 的团队处理，再帮他登记新手机。'],
        ['可疑邮件', '一位用户点了一封奇怪邮件里的链接，还输入了密码。',
          ['安抚他，不责怪', '必要时把电脑从网络断开', '立即让他修改密码', '通知信息安全负责人和我的主管', '之后提醒团队提高警惕'],
          '我先安抚他：及时报告是对的。我让他马上改密码，必要时隔离电脑，并把邮件转给信息安全负责人。之后，我建议给同事们简单讲一讲如何识别诈骗邮件。'],
        ['反复出现的问题', '每周都有几位用户打电话问怎么用复印机扫描到邮箱。',
          ['从工单中发现重复问题', '写一页图文教程', '安排一小时培训（现场加视频）', '把教程加入知识库'],
          '我写一页带截图的教程，并安排一次简短培训，现场和视频同时进行。之后把它加入知识库。'],
        ['两件急事同时发生', '一间重要会议室出了故障，同时一位用户无法登录邮箱。',
          ['按影响和紧急程度排序', '马上开始的会议优先', '告诉另一位用户：“我 15 分钟后到”', '可以请搭档帮忙'],
          '马上开始的会议影响多人，所以我先去会议室。我告诉另一位用户 15 分钟后到，或者请搭档去处理。'],
        ['未经授权的软件', '一位用户请我安装未经授权的软件，比如 TeamViewer。',
          ['礼貌拒绝，并解释安全规定', '推荐一个已批准的替代方案', '如果确有业务需要：向信息安全负责人申请批准'],
          '我向他解释出于安全原因不允许安装，并推荐已批准的方案，比如协作工具里的屏幕共享。如果确有业务需要，我会向信息安全负责人申请批准。']
      ],
      gloss: [
        ['MFA', '多重认证：除了密码，还需要验证码或在手机上确认。', ['双重认证']],
        ['VPN', '从外部访问公司网络的加密通道。'],
        ['TPM 2.0', '电脑里的安全芯片，Windows 11 必须具备。', ['TPM']],
        ['BitLocker', 'Windows 的磁盘加密：没有密钥，被盗电脑里的数据无法读取。'],
        ['SCCM', '微软工具（又称 MECM），用于向电脑部署软件、更新和系统。', ['MECM']],
        ['Intune', '微软的远程管理工具，通过互联网管理电脑和手机。'],
        ['Jamf', '远程管理 Mac、iPhone 和 iPad 的工具。'],
        ['MDM', '移动设备管理：远程设置、安装应用，设备丢失时远程擦除。'],
        ['GLPI', '开源的 IT 工单与资产清单软件。'],
        ['ITIL', 'IT 支持的最佳实践。它区分故障（原本正常的服务中断）和服务请求（新的需求：权限、设备、软件）。'],
        ['BYOD', '自带设备办公：用自己的电脑或手机工作。'],
        ['PSSI', '法语缩写，指信息系统安全政策：组织的安全规则。'],
        ['RSSI', '法语缩写，指信息安全负责人（CISO）。', ['信息安全负责人']],
        ['ENT', '法语缩写，指数字化工作环境：机构的门户网站。'],
        ['VDI', '托管在服务器上、远程使用的虚拟桌面。'],
        ['LDAP', '用于查询用户目录（如 Active Directory）的协议。']
      ]
    },
    'zh-Hant': {
      mtBtn: '我的方法', mtTitle: '我的 IT 支援方法',
      mtSub: '從第一通電話到寫成文件，我如何處理一個請求，並附上 IT 支援與現場技術員日常工作中的真實情境。',
      mtStepsT: '我的方法：6 個步驟',
      mtSteps: ['傾聽並複述', '定性：故障還是服務請求？是否緊急？', '處理（或升級）', '告知使用者進度', '在工單系統（GLPI）中記錄', '問題重複出現時寫成文件'],
      mtPrinciple: '我的原則：絕不讓使用者沒有消息。即使還沒有解決方案，我也會告知進度，並承諾一個時間。',
      mtCasesT: '12 個真實情境', mtCasesSub: '打開一個情境，看看我如何處理。',
      mtRefl: '正確的做法', mtEx: '回答範例',
      mtHelp: '我的方法和 12 個真實情境',
      mtCases: [
        ['管理層 30 分鐘後開視訊會議', '管理層 30 分鐘後有視訊會議。有人打電話給我：「螢幕不顯示，什麼都不行」。',
          ['我馬上過去，保持冷靜和微笑', '依序檢查：HDMI 線、擴充座、顯示訊號源、聲音、攝影機', '準備 B 計畫：換電腦、換會議室或換視訊工具', '會議開始時我留在旁邊', '之後：開工單；如果問題再次出現，為會議室寫一份說明'],
          '「我馬上到。」到現場後，我檢查 HDMI 線和擴充座，再檢查訊號源和聲音。如果 10 分鐘內還不行，就啟用 B 計畫，換電腦或換會議室，讓會議準時開始。會議開始時我留在旁邊，之後記錄這次處理。'],
        ['早上巡檢會議室', '早上巡檢時，我發現一間會議室沒插電，一個遙控器沒有電池。',
          ['馬上插好電並測試', '更換電池並檢查庫存', '在工單系統中記錄', '如果反覆發生：貼一張小告示或為使用者寫操作說明'],
          '我插好電，測試顯示和聲音，換電池並全部記錄下來。如果同一間會議室經常被拔線，我會建議貼上「請勿拔線」的告示，並和搭檔溝通。'],
        ['使用者很生氣', '一位使用者語氣很衝：「我的問題三天了還沒解決！」',
          ['耐心聽完，不打斷，保持冷靜', '複述問題，承認造成的不便', '馬上查看工單', '做出承諾：「我來查，……之前回覆您」', '說到做到，隨時告知進度'],
          '我聽他說完，然後說：「我理解，三天確實很久。我現在就看您的工單。」我給出明確的時間，即使還沒解決，也會按時回電。'],
        ['工單遲遲沒有解決', '一張工單好幾天都找不到解決辦法。',
          ['告知使用者：「處理中，我在查」', '查資料：文件、知識庫、技術動態', '請教搭檔', '必要時升級（其他團隊、廠商、應用程式負責人）', '把找到的解決辦法寫成文件'],
          '我先告訴使用者正在處理。我查文件，也請教搭檔。如果超出我的職責範圍，就帶著全部資訊升級給合適的人。解決後，我寫一份說明供下次參考。'],
        ['15 天後有新同事報到', '人資部門通知 15 天後有新同事報到。',
          ['請相關團隊建立帳號', '準備一台人人相同的標準電腦', '更新資產清單', '準備各項權限：電子郵件、協作工具、郵件群組', '報到當天：迎接並帶他上手'],
          '一收到通知，我就申請建立帳號並準備電腦。我把設備登記到資產清單，並檢查各項權限。第一天，我迎接他，帶他了解最基本的操作。'],
        ['庫存快用完了', '庫存裡只剩兩個鍵盤。',
          ['提前約 15 天通知主管', '說明數量、預估需求和型號', '更新資產清單'],
          '「只剩兩個鍵盤了，照現在的用量，兩週內需要補貨。」我說明所需數量，方便及時核准採購。'],
        ['使用 Mac 的管理層', '一位使用 Mac 的管理層成員在會議前遇到緊急問題。',
          ['優先處理，並親自過去', '保持低調，讓對方安心', '我熟悉 Mac：我每天都在用', '先快速解決，再處理根本原因'],
          '我先解決影響會議的問題，之後再回來處理根本原因。'],
        ['密碼與雙重驗證', '一位使用者換了手機，收不到雙重驗證（MFA）碼了。',
          ['先核實身分', '重設他的 MFA 方式，或交給負責目錄服務的團隊', '幫他登記新手機', '記錄這次請求'],
          '我先確認是他本人，例如撥打已知號碼回電或當面確認。然後重設他的驗證方式，或請負責 Active Directory 的團隊處理，再幫他登記新手機。'],
        ['可疑郵件', '一位使用者點了一封奇怪郵件裡的連結，還輸入了密碼。',
          ['安撫他，不責怪', '必要時把電腦從網路斷開', '立即讓他修改密碼', '通知資訊安全負責人和我的主管', '之後提醒團隊提高警覺'],
          '我先安撫他：及時通報是對的。我讓他馬上改密碼，必要時隔離電腦，並把郵件轉給資訊安全負責人。之後，我建議跟同事們簡單說明如何識別詐騙郵件。'],
        ['反覆出現的問題', '每週都有幾位使用者打電話問怎麼用影印機掃描到信箱。',
          ['從工單中發現重複問題', '寫一頁圖文教學', '安排一小時講習（現場加視訊）', '把教學加入知識庫'],
          '我寫一頁附截圖的教學，並安排一次簡短講習，現場和視訊同時進行。之後把它加入知識庫。'],
        ['兩件急事同時發生', '一間重要會議室故障，同時一位使用者無法登入信箱。',
          ['依影響和緊急程度排序', '即將開始的會議優先', '告訴另一位使用者：「我 15 分鐘後到」', '可以請搭檔幫忙'],
          '即將開始的會議影響多人，所以我先去會議室。我告訴另一位使用者 15 分鐘後到，或者請搭檔去處理。'],
        ['未經授權的軟體', '一位使用者請我安裝未經授權的軟體，例如 TeamViewer。',
          ['禮貌拒絕，並解釋安全規定', '推薦一個已核准的替代方案', '如果確有業務需要：向資訊安全負責人申請核准'],
          '我向他解釋基於安全原因不允許安裝，並推薦已核准的方案，例如協作工具裡的螢幕分享。如果確有業務需要，我會向資訊安全負責人申請核准。']
      ],
      gloss: [
        ['MFA', '多重驗證：除了密碼，還需要驗證碼或在手機上確認。', ['雙重驗證']],
        ['VPN', '從外部連到公司網路的加密通道。'],
        ['TPM 2.0', '電腦裡的安全晶片，Windows 11 必須具備。', ['TPM']],
        ['BitLocker', 'Windows 的磁碟加密：沒有金鑰，失竊電腦裡的資料無法讀取。'],
        ['SCCM', '微軟工具（又稱 MECM），用來向電腦部署軟體、更新和系統。', ['MECM']],
        ['Intune', '微軟的遠端管理工具，透過網際網路管理電腦和手機。'],
        ['Jamf', '遠端管理 Mac、iPhone 和 iPad 的工具。'],
        ['MDM', '行動裝置管理：遠端設定、安裝應用程式，裝置遺失時遠端清除。'],
        ['GLPI', '開源的 IT 工單與資產清單軟體。'],
        ['ITIL', 'IT 支援的最佳實務。它區分故障（原本正常的服務中斷）和服務請求（新的需求：權限、設備、軟體）。'],
        ['BYOD', '自帶裝置辦公：用自己的電腦或手機工作。'],
        ['PSSI', '法文縮寫，指資訊系統安全政策：組織的安全規則。'],
        ['RSSI', '法文縮寫，指資訊安全負責人（CISO）。', ['資訊安全負責人']],
        ['ENT', '法文縮寫，指數位工作環境：機構的入口網站。'],
        ['VDI', '架設在伺服器上、遠端使用的虛擬桌面。'],
        ['LDAP', '用來查詢使用者目錄（例如 Active Directory）的協定。']
      ]
    },
    yue: {
      mtBtn: '我嘅方法', mtTitle: '我嘅 IT 支援方法',
      mtSub: '由第一個電話到寫成文件，我點樣處理一個請求，仲有 IT 支援同現場技術員日常工作嘅真實情況。',
      mtStepsT: '我嘅方法：6 個步驟',
      mtSteps: ['聽清楚再複述', '分類：故障定服務請求？急唔急？', '處理（或者升級）', '話俾用戶知進度', '喺工單系統（GLPI）記錄', '問題重複出現就寫成文件'],
      mtPrinciple: '我嘅原則：絕對唔會由得用戶冇消息。就算未有解決方法，我都會話俾佢知進度，承諾一個時間。',
      mtCasesT: '12 個真實情況', mtCasesSub: '打開一個情況，睇吓我點處理。',
      mtRefl: '正確做法', mtEx: '回答例子',
      mtHelp: '我嘅方法同 12 個真實情況',
      mtCases: [
        ['管理層 30 分鐘後開視像會議', '管理層 30 分鐘後有視像會議。有人打俾我：「個螢幕冇畫面，乜都唔得」。',
          ['我即刻過去，保持冷靜同微笑', '順序檢查：HDMI 線、擴充座、顯示訊號源、聲音、鏡頭', '準備 B 計劃：換電腦、換會議室或者換視像工具', '會議開始嗰陣我留喺隔離', '之後：開工單；如果問題再出現，幫間會議室寫份說明'],
          '「我即刻到。」到咗之後，我檢查 HDMI 線同擴充座，再檢查訊號源同聲音。如果 10 分鐘內仲搞唔掂，就用 B 計劃，換電腦或者換房，等會議準時開始。開始嗰陣我留喺隔離，之後記錄低今次處理。'],
        ['朝早巡房', '朝早巡房嗰陣，我發現有間房冇插電，有個遙控冇電池。',
          ['即刻插返電再測試', '換電池，檢查存貨', '喺工單系統記錄', '如果成日發生：貼張小告示或者幫用戶寫操作說明'],
          '我插返電，測試畫面同聲音，換電池，全部記錄低。如果同一間房成日俾人拔線，我會建議貼張「請唔好拔線」，同埋同拍檔傾吓。'],
        ['用戶好嬲', '有個用戶好衝咁講：「我個問題三日都未搞掂！」',
          ['聽佢講完，唔打斷，保持冷靜', '複述問題，承認佢受咗影響', '即刻睇張工單', '承諾：「我查吓，……之前覆你」', '講得出做得到，隨時話俾佢知進度'],
          '我聽佢講完，然後話：「明白，三日真係好耐。我而家即刻睇你張工單。」我俾一個清楚嘅時間，就算未搞掂，都會準時打返俾佢。'],
        ['工單一直未解決', '有張工單幾日都搵唔到解決方法。',
          ['話俾用戶知：「處理緊，我查緊」', '搵資料：文件、知識庫、技術資訊', '問拍檔', '有需要就升級（其他團隊、廠商、應用程式負責人）', '將搵到嘅方法寫成文件'],
          '我先話俾用戶知處理緊。我查文件，又問拍檔。如果超出我嘅範圍，就帶齊資料升級俾啱嘅人。解決之後，我寫份說明俾下次用。'],
        ['15 日後有新同事', '人事部通知 15 日後有新同事返工。',
          ['叫相關團隊開帳戶', '準備一部人人一樣嘅標準電腦', '更新資產清單', '準備權限：電郵、協作工具、郵件群組', '第一日：迎接佢，帶佢上手'],
          '一收到通知，我就申請開帳戶同準備電腦。我將設備登記入資產清單，檢查晒啲權限。第一日，我迎接佢，教佢最基本嘅嘢。'],
        ['存貨就快冇', '存貨得返兩個鍵盤。',
          ['提早大約 15 日通知主管', '講清楚數量、預計需要同型號', '更新資產清單'],
          '「得返兩個鍵盤，照而家咁用，兩個禮拜內要補貨。」我講清楚要幾多，等張單可以及時批。'],
        ['用 Mac 嘅管理層', '有位用 Mac 嘅管理層喺開會前有緊急問題。',
          ['優先處理，親身過去', '低調啲，令佢安心', '我識 Mac：我日日都用緊', '先快速解決，再處理根本原因'],
          '我先解決阻住開會嘅問題，之後再返嚟處理根本原因。'],
        ['密碼同雙重認證', '有個用戶換咗電話，收唔到雙重認證（MFA）碼。',
          ['先核實身份', '重設佢嘅 MFA 方式，或者交俾管理目錄嘅團隊', '幫佢登記新電話', '記錄今次請求'],
          '我先確認係佢本人，例如打返佢已知嘅電話或者當面見。然後重設佢嘅認證方式，或者搵管理 Active Directory 嘅團隊處理，再幫佢登記新電話。'],
        ['可疑電郵', '有個用戶撳咗封古怪電郵入面嘅連結，仲打咗密碼。',
          ['安撫佢，唔怪佢', '有需要就將電腦斷網', '即刻叫佢改密碼', '通知資訊安全負責人同我嘅主管', '之後提醒團隊小心'],
          '我先安撫佢：即刻話俾我知係啱嘅。我叫佢即刻改密碼，有需要就隔離部電腦，再將封電郵轉俾資訊安全負責人。之後，我建議同同事簡單講吓點樣認出詐騙電郵。'],
        ['成日出現嘅問題', '每個禮拜都有幾個用戶打嚟問點用影印機掃描去電郵。',
          ['喺工單度發現重複問題', '寫一頁圖文教學', '安排一個鐘講解（現場加視像）', '將教學加入知識庫'],
          '我寫一頁有截圖嘅教學，安排一次短講解，現場同視像一齊做。之後加入知識庫。'],
        ['兩件急事同時發生', '有間重要會議室壞咗，同一時間有個用戶登入唔到電郵。',
          ['按影響同緊急程度排先後', '就快開始嘅會議行先', '話俾另一個用戶：「我 15 分鐘後到」', '可以搵拍檔幫手'],
          '就快開始嘅會議影響好多人，所以我先去會議室。我話俾另一個用戶知 15 分鐘後到，或者請拍檔去處理。'],
        ['未經批准嘅軟件', '有個用戶叫我裝未經批准嘅軟件，例如 TeamViewer。',
          ['有禮貌咁拒絕，解釋安全規定', '建議一個已批准嘅替代方法', '如果真係有工作需要：向資訊安全負責人申請批准'],
          '我解釋因為安全原因唔可以裝，建議用已批准嘅方法，例如協作工具嘅分享螢幕。如果真係有工作需要，我會向資訊安全負責人申請批准。']
      ],
      gloss: [
        ['MFA', '多重認證：除咗密碼，仲要驗證碼或者喺電話確認。', ['雙重認證']],
        ['VPN', '由外面連入公司網絡嘅加密通道。'],
        ['TPM 2.0', '電腦入面嘅安全晶片，Windows 11 一定要有。', ['TPM']],
        ['BitLocker', 'Windows 嘅磁碟加密：冇鎖匙，俾人偷咗嘅電腦啲資料都睇唔到。'],
        ['SCCM', '微軟工具（又叫 MECM），用嚟向電腦部署軟件、更新同系統。', ['MECM']],
        ['Intune', '微軟嘅遙距管理工具，經互聯網管理電腦同電話。'],
        ['Jamf', '遙距管理 Mac、iPhone 同 iPad 嘅工具。'],
        ['MDM', '流動裝置管理：遙距設定、裝程式，唔見咗可以遙距清除。'],
        ['GLPI', '開源嘅 IT 工單同資產清單軟件。'],
        ['ITIL', 'IT 支援嘅最佳做法。佢分開故障（本來正常嘅服務中斷）同服務請求（新需要：權限、設備、軟件）。'],
        ['BYOD', '自攜裝置返工：用自己部電腦或者電話做嘢。'],
        ['PSSI', '法文縮寫，指資訊系統安全政策：機構嘅安全規則。'],
        ['RSSI', '法文縮寫，指資訊安全負責人（CISO）。', ['資訊安全負責人']],
        ['ENT', '法文縮寫，指數碼工作環境：機構嘅入口網站。'],
        ['VDI', '放喺伺服器、遙距用嘅虛擬桌面。'],
        ['LDAP', '用嚟查詢用戶目錄（例如 Active Directory）嘅協定。']
      ]
    },
    ko: {
      mtBtn: '나의 방법', mtTitle: '나의 IT 지원 방법',
      mtSub: '첫 전화부터 문서화까지 요청을 처리하는 방법을, IT 지원·현장 기술자의 일상에서 겪는 실제 상황과 함께 소개합니다.',
      mtStepsT: '6단계로 보는 나의 방법',
      mtSteps: ['듣고 다시 확인하기', '분류하기: 장애인가 요청인가? 긴급한가?', '처리하기 (또는 상위 단계로 넘기기)', '사용자에게 진행 상황 알리기', '티켓 도구(GLPI)에 기록하기', '반복되면 문서로 남기기'],
      mtPrinciple: '나의 원칙: 사용자를 소식 없이 기다리게 하지 않습니다. 아직 해결책이 없어도 진행 상황을 알리고 시간을 약속합니다.',
      mtCasesT: '12가지 실제 상황', mtCasesSub: '상황을 열어 제가 어떻게 처리하는지 확인해 보세요.',
      mtRefl: '올바른 대응', mtEx: '답변 예시',
      mtHelp: '나의 방법과 12가지 실제 상황',
      mtCases: [
        ['30분 후 경영진 화상 회의', '30분 후 경영진 화상 회의가 있습니다. 전화가 옵니다: “화면이 안 나와요, 아무것도 안 돼요”.',
          ['침착하고 밝게, 바로 갑니다', '순서대로 확인: HDMI 케이블, 도킹 스테이션, 화면 입력, 소리, 카메라', '플랜 B 준비: 다른 PC, 다른 회의실 또는 다른 화상 도구', '회의 시작 때 곁에 있습니다', '이후: 티켓 기록, 반복되면 회의실 안내문 작성'],
          '“바로 가겠습니다.” 현장에서 HDMI 케이블과 도킹 스테이션, 이어서 화면 입력과 소리를 확인합니다. 10분 안에 해결되지 않으면 플랜 B로 다른 PC나 다른 회의실을 써서 회의가 제시간에 시작되게 합니다. 시작할 때 곁에 있다가 처리 내용을 기록합니다.'],
        ['아침 회의실 점검', '아침 점검 중 전원이 빠진 회의실과 건전지가 없는 리모컨을 발견합니다.',
          ['바로 다시 연결하고 테스트합니다', '건전지를 바꾸고 재고를 확인합니다', '티켓 도구에 기록합니다', '반복되면: 작은 안내문이나 사용자용 절차를 만듭니다'],
          '다시 연결하고 화면과 소리를 테스트한 뒤 건전지를 바꾸고 모두 기록합니다. 같은 회의실이 자주 빠져 있으면 “케이블을 뽑지 마세요” 안내문을 제안하고 동료와 이야기합니다.'],
        ['화난 사용자', '한 사용자가 날카롭게 말합니다: “문제가 3일째 해결이 안 됐어요!”',
          ['끊지 않고 끝까지 듣고 침착함을 유지합니다', '다시 정리해 말하고 불편을 인정합니다', '바로 티켓을 확인합니다', '약속합니다: “확인하고 … 전까지 연락드리겠습니다”', '약속을 지키고 진행 상황을 알립니다'],
          '끝까지 들은 뒤 “이해합니다, 3일은 길죠. 지금 바로 티켓을 보겠습니다.”라고 말합니다. 정확한 기한을 주고, 아직 해결하지 못했어도 다시 연락합니다.'],
        ['해결책이 없는 티켓', '며칠째 해결책을 찾지 못한 티켓이 있습니다.',
          ['사용자에게 알립니다: “진행 중이며 찾고 있습니다”', '찾아봅니다: 문서, 지식 베이스, 기술 동향', '동료에게 물어봅니다', '필요하면 상위로 넘깁니다 (다른 팀, 공급업체, 애플리케이션 담당자)', '찾은 해결책을 문서로 남깁니다'],
          '사용자에게 진행 중임을 알립니다. 문서를 찾아보고 동료에게 묻습니다. 제 범위를 넘으면 모든 정보를 담아 적절한 담당자에게 넘깁니다. 해결되면 다음을 위해 안내문을 씁니다.'],
        ['15일 후 신규 입사자', '인사팀이 15일 후 신규 입사자를 알려 옵니다.',
          ['담당 팀에 계정 생성을 요청합니다', '모두 같은 표준 PC를 준비합니다', '자산 목록을 업데이트합니다', '권한을 준비합니다: 이메일, 협업 도구, 메일링 리스트', '첫날: 맞이하고 사용법을 안내합니다'],
          '공지를 받자마자 계정을 요청하고 PC를 준비합니다. 장비를 자산 목록에 등록하고 권한을 확인합니다. 첫날에는 맞이하고 기본을 안내합니다.'],
        ['재고 부족', '재고에 키보드가 두 개만 남았습니다.',
          ['약 15일 전에 미리 관리자에게 알립니다', '수량, 예상 필요량, 모델을 함께 전달합니다', '자산 목록을 업데이트합니다'],
          '“키보드가 두 개만 남았습니다. 지금 속도라면 2주 안에 다시 주문해야 합니다.” 필요한 수량을 알려 제때 주문이 승인되게 합니다.'],
        ['Mac을 쓰는 경영진', 'Mac을 쓰는 경영진 한 분이 회의 직전에 급한 문제가 생겼습니다.',
          ['우선 처리하고 직접 갑니다', '조용하고 안심되게 대응합니다', 'Mac을 잘 압니다: 매일 쓰고 있습니다', '빠른 해결 먼저, 근본 원인은 나중에'],
          '먼저 회의를 막는 문제를 해결하고, 나중에 다시 와서 원인을 처리합니다.'],
        ['비밀번호와 2단계 인증', '한 사용자가 휴대폰을 바꿔 2단계 인증(MFA) 코드를 받지 못합니다.',
          ['먼저 본인 확인을 합니다', 'MFA 방식을 초기화하거나 디렉터리 관리 팀에 요청합니다', '새 휴대폰 등록을 돕습니다', '요청을 기록합니다'],
          '알고 있는 번호로 다시 전화하거나 직접 만나 본인인지 확인합니다. 그다음 인증 방식을 초기화하거나 Active Directory 관리 팀에 요청하고, 새 휴대폰 등록을 돕습니다.'],
        ['의심스러운 이메일', '한 사용자가 이상한 이메일의 링크를 누르고 비밀번호를 입력했습니다.',
          ['탓하지 않고 안심시킵니다', '필요하면 PC를 네트워크에서 분리합니다', '바로 비밀번호를 바꾸게 합니다', '정보보호 책임자와 관리자에게 알립니다', '이후 팀에 주의를 환기합니다'],
          '바로 알려 준 것이 잘한 일이라고 안심시킵니다. 즉시 비밀번호를 바꾸게 하고, 필요하면 PC를 격리하고, 이메일을 정보보호 책임자에게 전달합니다. 이후 동료들에게 사기 이메일에 대한 짧은 안내를 제안합니다.'],
        ['반복되는 문제', '매주 여러 사용자가 복합기로 이메일 스캔하는 방법을 물어 옵니다.',
          ['티켓에서 반복을 찾아냅니다', '한 페이지짜리 안내서를 씁니다', '1시간 교육을 제안합니다 (현장 + 화상)', '안내서를 지식 베이스에 추가합니다'],
          '스크린샷이 있는 한 페이지 안내서를 쓰고, 현장과 화상으로 짧은 교육을 제안합니다. 그다음 지식 베이스에 추가합니다.'],
        ['동시에 생긴 두 긴급 상황', '중요한 회의실이 고장 났고, 동시에 한 사용자가 이메일에 접속하지 못합니다.',
          ['영향과 긴급도로 우선순위를 정합니다', '곧 시작할 회의가 먼저입니다', '다른 사용자에게 알립니다: “15분 후에 가겠습니다”', '동료에게 도움을 요청할 수 있습니다'],
          '곧 시작할 회의는 여러 사람에게 영향을 주므로 먼저 갑니다. 다른 사용자에게는 15분 후에 간다고 알리거나 동료에게 맡깁니다.'],
        ['허용되지 않은 소프트웨어', '한 사용자가 허용되지 않은 소프트웨어(예: TeamViewer) 설치를 요청합니다.',
          ['보안 규칙을 설명하며 정중히 거절합니다', '허용된 대안을 제안합니다', '실제로 필요하면: 정보보호 책임자에게 승인을 요청합니다'],
          '보안상 허용되지 않는다고 설명하고, 협업 도구의 화면 공유 같은 허용된 방법을 제안합니다. 실제 업무상 필요하면 정보보호 책임자에게 승인을 요청합니다.']
      ],
      gloss: [
        ['MFA', '다중 인증: 비밀번호 외에 코드나 휴대폰 승인을 추가로 사용합니다.', ['2단계 인증']],
        ['VPN', '외부에서 회사 네트워크에 접속하는 암호화된 통로.'],
        ['TPM 2.0', '컴퓨터의 보안 칩으로, Windows 11에 필수입니다.', ['TPM']],
        ['BitLocker', 'Windows 디스크 암호화: 키가 없으면 도난당한 PC의 데이터를 읽을 수 없습니다.'],
        ['SCCM', '소프트웨어, 업데이트, 운영체제를 PC에 배포하는 Microsoft 도구 (MECM이라고도 함).', ['MECM']],
        ['Intune', '인터넷을 통해 컴퓨터와 휴대폰을 원격 관리하는 Microsoft 도구.'],
        ['Jamf', 'Mac, iPhone, iPad를 원격 관리하는 도구.'],
        ['MDM', '모바일 기기 관리: 원격 설정, 앱 설치, 분실 시 원격 삭제.'],
        ['GLPI', '오픈 소스 IT 티켓 및 자산 관리 소프트웨어.'],
        ['ITIL', 'IT 지원 모범 사례. 장애(잘 되던 서비스가 중단됨)와 요청(새로운 필요: 권한, 장비, 소프트웨어)을 구분합니다.'],
        ['BYOD', '개인 기기(컴퓨터, 휴대폰)를 업무에 사용하는 것.'],
        ['PSSI', '프랑스어 약어로, 정보 시스템 보안 정책: 조직의 보안 규칙.'],
        ['RSSI', '프랑스어 약어로, 정보보호 책임자 (CISO).', ['정보보호 책임자']],
        ['ENT', '프랑스어 약어로, 디지털 업무 환경: 기관의 웹 포털.'],
        ['VDI', '서버에 두고 원격으로 사용하는 가상 데스크톱.'],
        ['LDAP', 'Active Directory 같은 사용자 디렉터리를 조회하는 프로토콜.']
      ]
    }
  };
  for (const k of Object.keys(D)) {
    const T = L[k]; if (!T) continue;
    const d = Object.assign({}, D[k]), g = d.gloss; delete d.gloss;
    Object.assign(T, d);
    if (Array.isArray(T.gloss)) for (const e of g) if (!T.gloss.some(x => x[0] === e[0])) T.gloss.push(e);
    const H = T.tHelp;
    if (Array.isArray(H) && !H.some(h => h[0] === 'methode')) { const at = H.findIndex(x => x[0] === 'faq'); H.splice(at < 0 ? H.length : at + 1, 0, ['methode', d.mtHelp]); }
  }
})(window.JG_I18N || {});
/* Lot 85 : jeu « Les bons réflexes » : 8 des 12 situations de « Ma méthode de support », 3 réactions possibles, une seule est la bonne */
(function (L) {
  const D = {
    fr: {
      pickReflT: 'Les bons réflexes', pickReflD: '8 situations du quotidien d’un technicien : choisissez la bonne réaction.',
      rfAsk: 'Que faites-vous ?', rfTag: (n, t) => `Situation ${n}/${t}`, rfNext: 'Situation suivante', rfEnd: 'Voir le résultat',
      rfGood: '✓ Bon réflexe.', rfBad: '✗ Ce n’est pas le bon réflexe.', rfRetry: 'Essayez une autre réponse.', rfMine: 'Ce que je fais :',
      rfDoneTitle: (ok, n) => `${ok}/${n} bons réflexes du premier coup`,
      rfDoneMsg: (s, m) => `Score : ${s}/${m} points. Ma méthode : écouter, qualifier, agir, informer, tracer, documenter.`,
      mtPlay: 'Tester mes réflexes', rfHelp: 'jeu : les bons réflexes',
      rf: [
        ['J’y vais tout de suite : câble, station d’accueil, source, son, et un plan B prêt', 'Je crée un ticket et je passe dans l’après-midi', 'Je conseille de redémarrer le PC et je raccroche'],
        ['Je rebranche, je teste, je change les piles et je le note', 'Je laisse en l’état : personne ne s’est plaint', 'Je mets un mot sur la porte et je continue mon tour'],
        ['J’écoute, je reformule, je regarde le ticket et je m’engage sur un délai', 'Je lui explique que beaucoup de tickets sont en attente', 'Je lui demande de rappeler quand il sera calmé'],
        ['Je l’informe, je cherche, je demande à mon binôme, puis j’escalade si besoin', 'J’attends d’avoir la solution pour lui donner des nouvelles', 'Je ferme le ticket : il le rouvrira si besoin'],
        ['Je demande le compte, je prépare le poste et les accès, je mets à jour l’inventaire', 'J’attends son premier jour pour tout préparer', 'Je lui prête le PC d’un collègue absent'],
        ['Je préviens mon responsable à l’avance, avec la quantité et une référence', 'J’attends que le stock soit vide pour le signaler', 'J’achète des claviers moi-même et je me fais rembourser'],
        ['Je me déplace en priorité, je règle ce qui bloque, puis je reviens pour la cause', 'Je traite sa demande dans l’ordre d’arrivée des tickets', 'Je lui prête un PC Windows sans plus d’explications'],
        ['Je vérifie son identité, puis je réinitialise sa méthode MFA ou je passe par l’équipe AD', 'Je désactive la double authentification sur son compte', 'J’envoie un code à l’adresse qu’il me donne, sans vérifier'],
        ['Je le rassure, je fais changer le mot de passe, j’isole le poste si besoin et je préviens le RSSI', 'Je lui dis de supprimer l’e-mail et de ne plus y penser', 'Je le reprends devant ses collègues pour que ça serve de leçon'],
        ['Je rédige un tutoriel d’une page et je propose une courte session', 'Je refais la manipulation à chaque appel', 'Je conseille aux utilisateurs de chercher sur Internet'],
        ['Je vais d’abord à la réunion et je préviens l’autre utilisateur de mon délai', 'Je traite celui qui a appelé en premier, sans prévenir l’autre', 'Je les aide tous les deux au téléphone en même temps'],
        ['Je refuse poliment, j’explique la règle et je propose une solution autorisée', 'Je l’installe : c’est juste pour une fois', 'Je refuse sans donner d’explication']
      ]
    },
    en: {
      pickReflT: 'The right reflexes', pickReflD: '8 everyday situations for a technician: pick the right reaction.',
      rfAsk: 'What do you do?', rfTag: (n, t) => `Situation ${n}/${t}`, rfNext: 'Next situation', rfEnd: 'See the result',
      rfGood: '✓ Right reflex.', rfBad: '✗ That’s not the right reflex.', rfRetry: 'Try another answer.', rfMine: 'What I do:',
      rfDoneTitle: (ok, n) => `${ok}/${n} right reflexes on the first try`,
      rfDoneMsg: (s, m) => `Score: ${s}/${m} points. My method: listen, qualify, act, inform, log, document.`,
      mtPlay: 'Test my reflexes', rfHelp: 'game: the right reflexes',
      rf: [
        ['I go straight away: cable, docking station, source, sound, with a plan B ready', 'I open a ticket and drop by in the afternoon', 'I tell them to restart the PC and hang up'],
        ['I plug it back in, test, change the batteries and log it', 'I leave it as it is: nobody complained', 'I put a note on the door and carry on with my round'],
        ['I listen, rephrase, check the ticket and commit to a time', 'I explain that many tickets are waiting', 'I ask them to call back once they’ve calmed down'],
        ['I keep them informed, search, ask my teammate, then escalate if needed', 'I wait until I have the solution before giving news', 'I close the ticket: they can reopen it if needed'],
        ['I request the account, prepare the PC and access, update the inventory', 'I wait for their first day to prepare everything', 'I lend them an absent colleague’s PC'],
        ['I warn my manager in advance, with the quantity and a reference', 'I wait until the stock is empty to report it', 'I buy keyboards myself and claim it back'],
        ['I go there first, fix what blocks, then come back for the root cause', 'I handle it in ticket order', 'I lend them a Windows PC without further explanation'],
        ['I check their identity, then reset their MFA method or go through the AD team', 'I turn off two-factor authentication on their account', 'I send a code to whatever address they give me, unchecked'],
        ['I reassure them, have the password changed, isolate the PC if needed and alert the CISO', 'I tell them to delete the email and forget about it', 'I scold them in front of colleagues as a lesson'],
        ['I write a one-page tutorial and offer a short session', 'I redo the steps on every call', 'I tell users to search the Internet'],
        ['I go to the meeting first and tell the other user when I’ll come', 'I help whoever called first, without telling the other', 'I help both of them by phone at the same time'],
        ['I politely refuse, explain the rule and suggest an approved solution', 'I install it: it’s just this once', 'I refuse without any explanation']
      ]
    },
    'zh-Hans': {
      pickReflT: '正确的做法', pickReflD: '技术员日常的 8 个情境：选出正确的反应。',
      rfAsk: '您会怎么做？', rfTag: (n, t) => `情境 ${n}/${t}`, rfNext: '下一个情境', rfEnd: '查看结果',
      rfGood: '✓ 做法正确。', rfBad: '✗ 这不是正确的做法。', rfRetry: '换一个答案试试。', rfMine: '我的做法：',
      rfDoneTitle: (ok, n) => `${ok}/${n} 个情境一次答对`,
      rfDoneMsg: (s, m) => `得分：${s}/${m}。我的方法：倾听、定性、处理、告知、记录、写成文档。`,
      mtPlay: '测试我的反应', rfHelp: '游戏：正确的做法',
      rf: [
        ['马上过去：检查线缆、扩展坞、信号源、声音，并准备好 B 计划', '建一个工单，下午再过去', '让对方重启电脑，然后挂电话'],
        ['插好电、测试、换电池并记录', '保持原样：没人投诉', '在门上贴张纸条，继续巡检'],
        ['倾听、复述、查看工单，并承诺一个时间', '向他解释还有很多工单在排队', '让他冷静下来再打电话'],
        ['告知进展、查资料、请教搭档，必要时升级', '等找到解决办法再给他消息', '关闭工单：需要的话他会重新提交'],
        ['申请账户，准备电脑和权限，更新资产清单', '等他入职当天再准备', '把请假同事的电脑借给他'],
        ['提前通知主管，说明数量和型号', '等库存用完再报告', '自己买键盘再报销'],
        ['优先过去，先解决阻碍，再回来处理根本原因', '按工单先后顺序处理', '借给他一台 Windows 电脑，不多解释'],
        ['先核实身份，再重置 MFA 方式或交给 AD 团队', '关闭他账户的双重认证', '不核实就把验证码发到他给的任意地址'],
        ['安抚他，让他改密码，必要时隔离电脑，并通知信息安全负责人', '让他删掉邮件，别再想了', '当着同事的面批评他，以儆效尤'],
        ['写一页教程，并安排一次简短培训', '每次来电都重新操作一遍', '让用户自己上网查'],
        ['先去会议室，并告诉另一位用户我何时到', '先处理先打电话的人，不通知另一位', '同时在电话里帮他们两个人'],
        ['礼貌拒绝，解释规定，并推荐已批准的方案', '装吧：就这一次', '直接拒绝，不作解释']
      ]
    },
    'zh-Hant': {
      pickReflT: '正確的做法', pickReflD: '技術員日常的 8 個情境：選出正確的反應。',
      rfAsk: '您會怎麼做？', rfTag: (n, t) => `情境 ${n}/${t}`, rfNext: '下一個情境', rfEnd: '查看結果',
      rfGood: '✓ 做法正確。', rfBad: '✗ 這不是正確的做法。', rfRetry: '換一個答案試試。', rfMine: '我的做法：',
      rfDoneTitle: (ok, n) => `${ok}/${n} 個情境一次答對`,
      rfDoneMsg: (s, m) => `得分：${s}/${m}。我的方法：傾聽、定性、處理、告知、記錄、寫成文件。`,
      mtPlay: '測試我的反應', rfHelp: '遊戲：正確的做法',
      rf: [
        ['馬上過去：檢查線材、擴充座、訊號源、聲音，並準備好 B 計畫', '開一張工單，下午再過去', '請對方重新開機，然後掛電話'],
        ['插好電、測試、換電池並記錄', '保持原樣：沒人抱怨', '在門上貼張紙條，繼續巡檢'],
        ['傾聽、複述、查看工單，並承諾一個時間', '向他解釋還有很多工單在排隊', '請他冷靜下來再打電話'],
        ['告知進度、查資料、請教搭檔，必要時升級', '等找到解決辦法再給他消息', '關閉工單：需要的話他會重新提出'],
        ['申請帳號，準備電腦和權限，更新資產清單', '等他報到當天再準備', '把請假同事的電腦借給他'],
        ['提前通知主管，說明數量和型號', '等庫存用完再回報', '自己買鍵盤再報帳'],
        ['優先過去，先解決阻礙，再回來處理根本原因', '依工單先後順序處理', '借他一台 Windows 電腦，不多解釋'],
        ['先核實身分，再重設 MFA 方式或交給 AD 團隊', '關閉他帳號的雙重驗證', '不核實就把驗證碼寄到他給的任意地址'],
        ['安撫他，讓他改密碼，必要時隔離電腦，並通知資訊安全負責人', '叫他刪掉郵件，別再想了', '當著同事的面糾正他，以示警惕'],
        ['寫一頁教學，並安排一次簡短講習', '每次來電都重新操作一遍', '叫使用者自己上網查'],
        ['先去會議室，並告訴另一位使用者我何時到', '先處理先打電話的人，不通知另一位', '同時在電話裡幫他們兩個人'],
        ['禮貌拒絕，解釋規定，並推薦已核准的方案', '裝吧：就這一次', '直接拒絕，不作解釋']
      ]
    },
    yue: {
      pickReflT: '正確做法', pickReflD: '技術員日常嘅 8 個情況：揀啱嘅反應。',
      rfAsk: '你會點做？', rfTag: (n, t) => `情況 ${n}/${t}`, rfNext: '下一個情況', rfEnd: '睇結果',
      rfGood: '✓ 做得啱。', rfBad: '✗ 呢個唔係啱嘅做法。', rfRetry: '試吓另一個答案。', rfMine: '我嘅做法：',
      rfDoneTitle: (ok, n) => `${ok}/${n} 個情況一次答啱`,
      rfDoneMsg: (s, m) => `分數：${s}/${m}。我嘅方法：聽、分類、處理、通知、記錄、寫文件。`,
      mtPlay: '測試我嘅反應', rfHelp: '遊戲：正確做法',
      rf: [
        ['即刻過去：檢查線、擴充座、訊號源、聲音，準備好 B 計劃', '開張工單，下晝先過去', '叫佢重開電腦，然後收線'],
        ['插返電、測試、換電池，再記錄', '由佢：冇人投訴', '喺門口貼張紙，繼續巡房'],
        ['聽佢講、複述、睇工單，再承諾一個時間', '同佢解釋有好多工單排緊隊', '叫佢冷靜咗先再打嚟'],
        ['話俾佢知進度、搵資料、問拍檔，有需要就升級', '等搵到方法先話俾佢知', '閂咗張工單：有需要佢會再開'],
        ['申請帳戶，準備電腦同權限，更新資產清單', '等佢第一日返工先準備', '借放假同事部電腦俾佢'],
        ['提早通知主管，講清楚數量同型號', '等冇晒存貨先報告', '自己買鍵盤再報銷'],
        ['優先過去，先解決阻住嘅嘢，再返嚟處理根本原因', '按工單先後次序處理', '借部 Windows 電腦俾佢，唔解釋'],
        ['先核實身份，再重設 MFA 方式或者交俾 AD 團隊', '熄咗佢帳戶嘅雙重認證', '唔核實就將驗證碼寄去佢俾嘅任何地址'],
        ['安撫佢，叫佢改密碼，有需要就隔離電腦，再通知資訊安全負責人', '叫佢刪咗封電郵，唔使諗', '喺同事面前鬧佢，等大家記住'],
        ['寫一頁教學，安排一次短講解', '每次打嚟都重新做一次', '叫用戶自己上網搵'],
        ['先去會議室，再話俾另一個用戶知幾時到', '先幫先打嚟嗰個，唔通知另一個', '同時喺電話幫佢哋兩個'],
        ['有禮貌咁拒絕，解釋規定，建議已批准嘅方法', '裝咗佢：得一次啫', '直接拒絕，唔解釋']
      ]
    },
    ko: {
      pickReflT: '올바른 대응', pickReflD: '기술자의 일상 속 8가지 상황: 올바른 대응을 고르세요.',
      rfAsk: '어떻게 하시겠습니까?', rfTag: (n, t) => `상황 ${n}/${t}`, rfNext: '다음 상황', rfEnd: '결과 보기',
      rfGood: '✓ 올바른 대응입니다.', rfBad: '✗ 올바른 대응이 아닙니다.', rfRetry: '다른 답을 골라 보세요.', rfMine: '제가 하는 일:',
      rfDoneTitle: (ok, n) => `${n}개 중 ${ok}개를 한 번에 맞힘`,
      rfDoneMsg: (s, m) => `점수: ${s}/${m}. 나의 방법: 듣기, 분류, 처리, 알리기, 기록, 문서화.`,
      mtPlay: '내 대응 테스트하기', rfHelp: '게임: 올바른 대응',
      rf: [
        ['바로 갑니다: 케이블, 도킹 스테이션, 입력, 소리 확인, 플랜 B 준비', '티켓을 만들고 오후에 들릅니다', 'PC를 재시작하라고 하고 전화를 끊습니다'],
        ['다시 연결하고 테스트하고 건전지를 바꾼 뒤 기록합니다', '그대로 둡니다: 아무도 불평하지 않았습니다', '문에 메모를 붙이고 점검을 계속합니다'],
        ['듣고, 다시 정리하고, 티켓을 확인하고, 시간을 약속합니다', '대기 중인 티켓이 많다고 설명합니다', '진정되면 다시 전화하라고 합니다'],
        ['진행 상황을 알리고, 찾아보고, 동료에게 묻고, 필요하면 넘깁니다', '해결책을 찾을 때까지 연락하지 않습니다', '티켓을 닫습니다: 필요하면 다시 열 겁니다'],
        ['계정을 요청하고, PC와 권한을 준비하고, 자산 목록을 업데이트합니다', '첫 출근일에 모두 준비합니다', '휴가 중인 동료의 PC를 빌려줍니다'],
        ['수량과 모델을 담아 미리 관리자에게 알립니다', '재고가 바닥나면 알립니다', '직접 키보드를 사고 비용을 청구합니다'],
        ['우선 직접 가서 막힌 것부터 해결하고, 나중에 원인을 처리합니다', '티켓 도착 순서대로 처리합니다', '설명 없이 Windows PC를 빌려줍니다'],
        ['본인 확인 후 MFA 방식을 초기화하거나 AD 팀에 요청합니다', '그의 계정에서 2단계 인증을 끕니다', '확인 없이 그가 말한 주소로 코드를 보냅니다'],
        ['안심시키고, 비밀번호를 바꾸게 하고, 필요하면 PC를 격리하고, 정보보호 책임자에게 알립니다', '이메일을 지우고 잊으라고 합니다', '본보기로 동료들 앞에서 나무랍니다'],
        ['한 페이지 안내서를 쓰고 짧은 교육을 제안합니다', '전화가 올 때마다 다시 해 줍니다', '인터넷에서 찾아보라고 합니다'],
        ['먼저 회의실로 가고, 다른 사용자에게 도착 시간을 알립니다', '먼저 전화한 사람만 돕고 다른 사람에게는 알리지 않습니다', '두 사람을 동시에 전화로 돕습니다'],
        ['정중히 거절하고 규칙을 설명한 뒤 허용된 방법을 제안합니다', '설치해 줍니다: 이번 한 번만이니까요', '설명 없이 거절합니다']
      ]
    }
  };
  for (const k of Object.keys(D)) {
    const T = L[k]; if (!T) continue;
    const d = Object.assign({}, D[k]); Object.assign(T, d);
    const H = T.tHelp;
    if (Array.isArray(H) && !H.some(h => h[0] === 'reflexes')) { const at = H.findIndex(x => x[0] === 'methode'); H.splice(at < 0 ? H.length : at + 1, 0, ['reflexes', d.rfHelp]); }
  }
})(window.JG_I18N || {});

/* Lot 89 : un seul vrai jeu (« Protéger le serveur ») ; les 16 autres sont des mises en situation de technicien */
(function (L) {
  const D = {
    fr: { pre: ['jeu : ', 'mise en situation : '], playServer: 'Jouer : protéger le serveur', playN: n => `${n} mises en situation`, tourPlayN: n => `${n} mises en situation de technicien : support, systèmes, réseau et sécurité.`, gamesTitle: 'Mises en situation', catLbl: 'Catégories de mises en situation', hg: 'Jeu et mises en situation', bdAll: 'Faire le jeu et toutes les mises en situation.', endOther: 'Autre mise en situation' },
    en: { pre: ['game: ', 'scenario: '], playServer: 'Play: protect the server', playN: n => `${n} hands-on scenarios`, tourPlayN: n => `${n} IT technician scenarios: support, systems, network and security.`, gamesTitle: 'Hands-on scenarios', catLbl: 'Scenario categories', hg: 'Game and scenarios', bdAll: 'Play the game and every scenario.', endOther: 'Another scenario' },
    'zh-Hans': { pre: ['游戏：', '情景演练：'], playServer: '玩游戏：保护服务器', playN: n => `${n} 个情景演练`, tourPlayN: n => `${n} 个 IT 技术员情景演练：技术支持、系统、网络和安全。`, gamesTitle: '情景演练', catLbl: '情景演练分类', hg: '游戏与情景演练', bdAll: '玩过游戏并完成全部情景演练。', endOther: '其他情景演练' },
    'zh-Hant': { pre: ['遊戲：', '情境演練：'], playServer: '玩遊戲：保護伺服器', playN: n => `${n} 個情境演練`, tourPlayN: n => `${n} 個 IT 技術員情境演練：技術支援、系統、網路和資安。`, gamesTitle: '情境演練', catLbl: '情境演練分類', hg: '遊戲與情境演練', bdAll: '玩過遊戲並完成全部情境演練。', endOther: '其他情境演練' },
    yue: { pre: ['遊戲：', '情境演練：'], playServer: '玩遊戲：保護伺服器', playN: n => `${n} 個情境演練`, tourPlayN: n => `${n} 個 IT 技術員情境演練：技術支援、系統、網絡同保安。`, gamesTitle: '情境演練', catLbl: '情境演練分類', hg: '遊戲同情境演練', bdAll: '玩過遊戲同完成晒全部情境演練。', endOther: '其他情境演練' },
    ko: { pre: ['게임: ', '실무 시나리오: '], playServer: '게임: 서버 지키기', playN: n => `실무 시나리오 ${n}개`, tourPlayN: n => `IT 기술자 실무 시나리오 ${n}개: 지원, 시스템, 네트워크, 보안.`, gamesTitle: '실무 시나리오', catLbl: '시나리오 분류', hg: '게임과 실무 시나리오', bdAll: '게임과 모든 실무 시나리오를 해 보세요.', endOther: '다른 시나리오' }
  };
  for (const k of Object.keys(D)) {
    const T = L[k], d = D[k]; if (!T) continue;
    Object.assign(T, { playServer: d.playServer, playN: d.playN, tourPlayN: d.tourPlayN, gamesTitle: d.gamesTitle, catLbl: d.catLbl, endOther: d.endOther });
    if (T.helpGroups) T.helpGroups.jeux = d.hg;
    if (Array.isArray(T.badges) && T.badges[18]) T.badges[18] = [T.badges[18][0], d.bdAll];
    for (const list of [T.tHelp, T.helpExtra2]) if (Array.isArray(list)) list.forEach(h => { if (Array.isArray(h) && typeof h[1] === 'string' && h[1].startsWith(d.pre[0])) h[1] = d.pre[1] + h[1].slice(d.pre[0].length); });
    if (typeof T.rfHelp === 'string' && T.rfHelp.startsWith(d.pre[0])) T.rfHelp = d.pre[1] + T.rfHelp.slice(d.pre[0].length);
  }
})(window.JG_I18N || {});

/* Lot 91 : mode « en poste » (préparé, PAS ACTIVÉ : aucune date, il attend un ordre). Pour l'activer ou le retirer en une seule fois :
   python3 outils/mode-poste.py on   |   python3 outils/mode-poste.py off
   (le script change la ligne POSTE ci-dessous, la description du site, l'image de partage et la fiche contact).
   Lot 120 : pendant les 30 jours qui suivent l'activation, la ligne « Recherche un CDI… » de l'accueil se barre puis se réécrit, une fois par visiteur.
   Version discrète : l'employeur n'est pas nommé (« une université parisienne »). */
(function (L) {
  const POSTE = 0; /* 0 : en recherche ; sinon la date d'activation, 20270104 par exemple */
  if (!POSTE) return;
  if (typeof document !== 'undefined') { document.documentElement.classList.add('mode-poste'); document.documentElement.dataset.poste = POSTE; }
  const D = {
    fr: { availLine: 'En poste · support et assistance informatiques', availTip: 'Je suis en poste dans une université parisienne. Cliquez pour ma fiche en 30 s.', tWhoami: 'Jérémy Grosjean, technicien de support et d’assistance informatiques, en poste dans une université parisienne. Tapez boot ou contact.', tPingReply: 'Réponse reçue : joignable par e-mail. Tapez contact.', shText: 'Jérémy Grosjean, technicien de support et d’assistance informatiques', shMailSubject: 'Profil de Jérémy Grosjean, technicien support', shMailBody: u => `Bonjour,\n\nVoici le profil de Jérémy Grosjean, technicien de support et d’assistance informatiques :\n${u}\n`, faqContact: 'Par e-mail, depuis ce site.', fmRole: 'Technicien de support et d’assistance informatiques', fmAvail: 'En poste · université parisienne', briefAvail: 'En poste', briefSub: 'Technicien de support et d’assistance informatiques', ctDelay: 'Réponse sous quelques jours', ctDelayShort: 'Réponse sous quelques jours', recReply: 'Sous quelques jours', tourBrief: 'Mon profil en 30 secondes : poste actuel, expérience, titre.',
      boot1: 'En poste : support informatique en université', bootShort2: 'En poste (université)', goalV: 'technicien de support et d’assistance informatiques', availV: 'en poste', availK: 'Statut',
      brief1: ['Poste actuel', 'Technicien de support et d’assistance informatiques (hotline, support N1/N2) dans une université parisienne'], brief2: ['Disponibilité', 'En poste ; ouvert aux échanges professionnels'],
      tile0: ['Poste actuel', 'Technicien support', 'et assistance informatiques'], tile1: ['Statut', 'En poste', 'université parisienne'],
      pc0: ['Depuis janvier 2027', 'Technicien de support et d’assistance informatiques', 'Université parisienne · hotline, support N1/N2'],
      faq1: 'Que faites-vous aujourd’hui ?', faq2: 'Êtes-vous disponible ?', faq9: 'Travaillez-vous dans la fonction publique ?', ex3: 'Oui : je travaille aujourd’hui comme contractuel dans une université parisienne.' },
    en: { availLine: 'Employed · IT support and assistance', availTip: 'I currently work at a university in Paris. Click for my 30-second profile.', tWhoami: 'Jérémy Grosjean, IT support and assistance technician, currently working at a university in Paris. Type boot or contact.', tPingReply: 'Reply received: reachable by e-mail. Type contact.', shText: 'Jérémy Grosjean, IT support and assistance technician', shMailSubject: 'Profile of Jérémy Grosjean, IT support technician', shMailBody: u => `Hello,\n\nHere is the profile of Jérémy Grosjean, IT support and assistance technician:\n${u}\n`, faqContact: 'By e-mail, from this site.', fmRole: 'IT support and assistance technician', fmAvail: 'Employed · university in Paris', briefAvail: 'Employed', briefSub: 'IT support and assistance technician', ctDelay: 'Reply within a few days', ctDelayShort: 'Reply within a few days', recReply: 'Within a few days', tourBrief: 'My profile in 30 seconds: current job, experience, qualification.',
      boot1: 'Employed: IT support at a university', bootShort2: 'Employed (university)', goalV: 'IT support and assistance technician', availV: 'employed', availK: 'Status',
      brief1: ['Current job', 'IT support and assistance technician (helpdesk, level 1/2 support) at a university in Paris'], brief2: ['Availability', 'Employed; open to professional contacts'],
      tile0: ['Current job', 'IT support', 'and assistance technician'], tile1: ['Status', 'Employed', 'university in Paris'],
      pc0: ['Since January 2027', 'IT support and assistance technician', 'University in Paris · helpdesk, level 1/2 support'],
      faq1: 'What do you do today?', faq2: 'Are you available?', faq9: 'Do you work in the public sector?', ex3: 'Yes: I now work as a contract agent at a university in Paris.' },
    'zh-Hans': { availLine: '在职 · IT 支持与协助', availTip: '我目前在巴黎一所大学工作。点击查看 30 秒简介。', tWhoami: 'Jérémy Grosjean，IT 支持与协助技术员，目前在巴黎一所大学工作。输入 boot 或 contact。', tPingReply: '收到回复：可通过电子邮件联系。输入 contact。', shText: 'Jérémy Grosjean，IT 支持与协助技术员', shMailSubject: 'Jérémy Grosjean 的简介（IT 支持技术员）', shMailBody: u => `您好，\n\n这是 IT 支持与协助技术员 Jérémy Grosjean 的简介：\n${u}\n`, faqContact: '通过电子邮件，从本网站联系。', fmRole: 'IT 支持与协助技术员', fmAvail: '在职 · 巴黎的大学', briefAvail: '在职', briefSub: 'IT 支持与协助技术员', ctDelay: '几天内回复', ctDelayShort: '几天内回复', recReply: '几天内', tourBrief: '30 秒了解我：现任职位、经验、资格。',
      boot1: '在职：IT 支持与协助，巴黎的大学', bootShort2: '在职（大学）', goalV: 'IT 支持与协助技术员', availV: '在职', availK: '状态',
      brief1: ['现任职位', '巴黎一所大学的 IT 支持与协助技术员（服务台、一线/二线支持）'], brief2: ['可入职', '在职；欢迎专业交流'],
      tile0: ['现任职位', 'IT 支持', '与协助技术员'], tile1: ['状态', '在职', '巴黎的大学'],
      pc0: ['2027 年 1 月至今', 'IT 支持与协助技术员', '巴黎的大学 · 服务台、一线/二线支持'],
      faq1: '您现在做什么？', faq2: '您现在可以入职吗？', faq9: '您在公共部门工作吗？', ex3: '是的：我现在以合同制人员身份在巴黎一所大学工作。' },
    'zh-Hant': { availLine: '在職 · IT 支援與協助', availTip: '我目前在巴黎一所大學工作。點擊查看 30 秒簡介。', tWhoami: 'Jérémy Grosjean，IT 支援與協助技術員，目前在巴黎一所大學工作。輸入 boot 或 contact。', tPingReply: '收到回覆：可透過電子郵件聯絡。輸入 contact。', shText: 'Jérémy Grosjean，IT 支援與協助技術員', shMailSubject: 'Jérémy Grosjean 的簡介（IT 支援技術員）', shMailBody: u => `您好：\n\n這是 IT 支援與協助技術員 Jérémy Grosjean 的簡介：\n${u}\n`, faqContact: '透過電子郵件，從本網站聯絡。', fmRole: 'IT 支援與協助技術員', fmAvail: '在職 · 巴黎的大學', briefAvail: '在職', briefSub: 'IT 支援與協助技術員', ctDelay: '幾天內回覆', ctDelayShort: '幾天內回覆', recReply: '幾天內', tourBrief: '30 秒認識我：現任職位、經驗、資格。',
      boot1: '在職：IT 支援與協助，巴黎的大學', bootShort2: '在職（大學）', goalV: 'IT 支援與協助技術員', availV: '在職', availK: '狀態',
      brief1: ['現任職位', '巴黎一所大學的 IT 支援與協助技術員（服務台、第一線/第二線支援）'], brief2: ['可到職', '在職；歡迎專業交流'],
      tile0: ['現任職位', 'IT 支援', '與協助技術員'], tile1: ['狀態', '在職', '巴黎的大學'],
      pc0: ['2027 年 1 月至今', 'IT 支援與協助技術員', '巴黎的大學 · 服務台、第一線/第二線支援'],
      faq1: '您現在做什麼？', faq2: '您現在可以到職嗎？', faq9: '您在公部門工作嗎？', ex3: '是的：我現在以契約人員身分在巴黎一所大學工作。' },
    yue: { availLine: '返緊工 · IT 支援同協助', availTip: '我而家喺巴黎一間大學返工。㩒一下睇 30 秒簡介。', tWhoami: 'Jérémy Grosjean，IT 支援同協助技術員，而家喺巴黎一間大學返工。打 boot 或者 contact。', tPingReply: '收到回覆：可以用電郵搵我。打 contact。', shText: 'Jérémy Grosjean，IT 支援同協助技術員', shMailSubject: 'Jérémy Grosjean 嘅簡介（IT 支援技術員）', shMailBody: u => `你好：\n\n呢個係 IT 支援同協助技術員 Jérémy Grosjean 嘅簡介：\n${u}\n`, faqContact: '用電郵，喺呢個網站聯絡。', fmRole: 'IT 支援同協助技術員', fmAvail: '返緊工 · 巴黎嘅大學', briefAvail: '返緊工', briefSub: 'IT 支援同協助技術員', ctDelay: '幾日內覆你', ctDelayShort: '幾日內覆你', recReply: '幾日內', tourBrief: '30 秒認識我：而家份工、經驗、資格。',
      boot1: '返緊工：IT 支援同協助，巴黎嘅大學', bootShort2: '返緊工（大學）', goalV: 'IT 支援同協助技術員', availV: '返緊工', availK: '狀態',
      brief1: ['而家份工', '巴黎一間大學嘅 IT 支援同協助技術員（服務台、第一線/第二線支援）'], brief2: ['幾時開工', '返緊工；歡迎專業交流'],
      tile0: ['而家份工', 'IT 支援', '同協助技術員'], tile1: ['狀態', '返緊工', '巴黎嘅大學'],
      pc0: ['2027 年 1 月起', 'IT 支援同協助技術員', '巴黎嘅大學 · 服務台、第一線/第二線支援'],
      faq1: '你而家做緊咩？', faq2: '你而家得唔得閒開工？', faq9: '你喺公營機構返工嗎？', ex3: '係：我而家以合約員工身份喺巴黎一間大學返工。' },
    ko: { availLine: '재직 중 · IT 지원 및 사용자 지원', availTip: '현재 파리의 한 대학교에서 근무하고 있습니다. 클릭하면 30초 프로필을 볼 수 있습니다.', tWhoami: 'Jérémy Grosjean, IT 지원 및 사용자 지원 기술자, 현재 파리의 한 대학교에서 근무 중입니다. boot 또는 contact를 입력하세요.', tPingReply: '응답 수신: 이메일로 연락할 수 있습니다. contact를 입력하세요.', shText: 'Jérémy Grosjean, IT 지원 및 사용자 지원 기술자', shMailSubject: 'Jérémy Grosjean 프로필 (IT 지원 기술자)', shMailBody: u => `안녕하세요,\n\nIT 지원 및 사용자 지원 기술자 Jérémy Grosjean의 프로필입니다:\n${u}\n`, faqContact: '이 사이트에서 이메일로 연락하세요.', fmRole: 'IT 지원 및 사용자 지원 기술자', fmAvail: '재직 중 · 파리의 대학교', briefAvail: '재직 중', briefSub: 'IT 지원 및 사용자 지원 기술자', ctDelay: '며칠 이내 답변', ctDelayShort: '며칠 이내 답변', recReply: '며칠 이내', tourBrief: '30초 프로필: 현재 직무, 경력, 자격.',
      boot1: '재직 중: IT 지원 및 사용자 지원, 파리의 대학교', bootShort2: '재직 중 (대학교)', goalV: 'IT 지원 및 사용자 지원 기술자', availV: '재직 중', availK: '상태',
      brief1: ['현재 직무', '파리의 한 대학교에서 IT 지원 및 사용자 지원 기술자 (헬프데스크, 1·2단계 지원)'], brief2: ['근무 가능', '재직 중; 업무 관련 연락 환영'],
      tile0: ['현재 직무', 'IT 지원', '및 사용자 지원 기술자'], tile1: ['상태', '재직 중', '파리의 대학교'],
      pc0: ['2027년 1월부터', 'IT 지원 및 사용자 지원 기술자', '파리의 대학교 · 헬프데스크, 1·2단계 지원'],
      faq1: '지금 무슨 일을 하나요?', faq2: '지금 근무할 수 있나요?', faq9: '공공 부문에서 일하나요?', ex3: '네: 현재 파리의 한 대학교에서 계약 직원으로 일하고 있습니다.' }
  };
  const KEYS = ['availLine', 'availTip', 'tWhoami', 'tPingReply', 'shText', 'shMailSubject', 'shMailBody', 'faqContact', 'fmRole', 'fmAvail', 'briefAvail', 'briefSub', 'ctDelay', 'ctDelayShort', 'recReply', 'tourBrief'];
  for (const k of Object.keys(D)) {
    const T = L[k], d = D[k]; if (!T) continue;
    for (const key of KEYS) T[key] = d[key];
    T.bootAvant = [T.boot[1][1], T.bootShort[2][1]]; T.boot[1] = ['ok', d.boot1]; T.bootShort[2] = ['ok', d.bootShort2];
    if (T.neo) Object.assign(T.neo, { goalV: d.goalV, availV: d.availV, avail: d.availK });
    if (Array.isArray(T.brief)) { T.brief[1] = d.brief1; T.brief[2] = d.brief2; }
    if (Array.isArray(T.briefTiles)) { T.briefTiles[0] = d.tile0; T.briefTiles[1] = d.tile1; }
    if (Array.isArray(T.pcItems) && T.pcItems[0]) T.pcItems[0] = [T.pcItems[0][0], d.pc0[0], d.pc0[1], d.pc0[2], []];
    if (Array.isArray(T.faqQ)) { T.faqQ[1] = d.faq1; T.faqQ[2] = d.faq2; T.faqQ[9] = d.faq9; }
    if (Array.isArray(T.faqExtra)) T.faqExtra[3] = d.ex3;
  }
})(window.JG_I18N || {});
