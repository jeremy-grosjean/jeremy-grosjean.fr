/* jeremy-grosjean.fr — Lots 118 et 120 : « Une compétence, une preuve », l'arbre de dépannage et 12 fiches à envoyer ou à imprimer (6 langues).
   Chargé à la demande par plus.js, à l'ouverture de « Ce que je sais faire » ou de la Boîte à outils.
   Les preuves reprennent uniquement les informations déjà publiées dans « Mon parcours ». */
'use strict';
window.JG_FICHES = function (A) {
  const { $, t, toast, SND, copyText, closePanels, lang } = A;
  /* Jeu qui permet de vérifier chaque compétence, dans l'ordre des preuves (la dernière ouvre les fiches) */
  const JEUX = ['pickItil', 'pickPrep', 'pickQuiz', 'pickPhish', 'pickNoNet', 'pickPanne', 'pickRefl', null];
  const B = 'Bosch (2023-2026)', S = 'Scopus (2022-2023)', X = 'Excelium (2015-2022)', P = 'The Phone House (2009-2014)';
  const IDS = ['wifi', 'imprimante', 'motdepasse', 'pclent', 'email', 'teams', 'vpn', 'code', 'camera', 'ecran', 'onedrive', 'miseajour'], IC = ['📶', '🖨️', '🔑', '🐢', '🎣', '🎧', '🔐', '🔢', '📷', '🖥️', '☁️', '⏳'];
  /* L'arbre de dépannage : une icône, puis la fiche au bout de chaque choix (textes : « ar ») */
  const ARBRE = [['🌐', 'wifi', 'vpn', 'onedrive'], ['🔑', 'motdepasse', 'code'], ['🎧', 'teams', 'camera', 'ecran'], ['🐢', 'pclent', 'miseajour'], ['🖨️', 'imprimante'], ['🎣', 'email']];
  /* QR codes des fiches imprimées, calculés par outils/qr.py et contrôlés par outils/verifier.py : taille, puis un bit par module */
  const QR = { wifi: 'Hf5A+/wRflBuvEi7dfzF26hPrsFM5Qf6qq/gF1UAvlHD4wTl/EKJ8OFDi2Ov7SUGDAwNx7unuYKcdhJSAW1kg7f9ZN3S6WhZMykxp/uATFR/+YXrkFVTE7rYT6XWtEPuvOn9BHJwr+3VIgA', imprimante: 'If60+z/BVhPQbpA3q7dacfXbp6TS7BFg1Qf6qqr+ATDXALdydiWk6F6bU8KyZzoF9BKEeRNN1QTlNJjbJ4CROvV87PZNH24OTef26u7yvtgbM40D8POJbyP7KQTvQpwG0Gkj2o+5S/mAb6lGP62m6hBTA/HbpgWftdQRyL7rOUbZBMOjcf6TZQ4A', motdepasse: 'If40+z/BG6UQbrNaC7dTcfXbq5IK7BbNYQf6qqr+AbYMAL4PwL4kyF6bXfRpEpkkQsnov5NN06O+Wy84kVndGvV/zEKWctim2Tyba+fypt+AHjPWqIjl3worKSa8DyjdYJJPTI+5SvmAQB/Ff57LatBTg/HbrxNP3desfmbrOUbRBGV6HP7+09UA', pclent: 'Hf7M+/wVRRBunWS7dQ7F26E5LsEjfQf6qq/gFggAtzJyX+Zl/EKVK42Z+A4fueUGSHS7HqkZYvcENhIjSgDQp0pLo+nS6FGP6ES4fP4AWFR/+qhrUFnlGbo4T73WDy5upIRLBOZwr+9D+QA', email: 'Hf6WI/wXtpBuscy7dPvV26zrLsEkBQf6qq/gC5YAn9vUv6M5jY6KYqgbgO2aLOiwvJGD/l/t8KuXx9XvWSRHKwnFsKfkM+H7C82wTv8AVpRj+lTrEFirErrUn83U/KBuiU1vBBFs3+zxsAA', teams: 'Hf5Q+/wRTlBusOi7dS7F26xPrsF5pQf6qq/gFXUAvk/D5sXV/GfXcOHCV2OncIUGHrINxF+/uYK+thJHe21m4wf9aPRS6WmFMymhB/uAV1R/+T3rkFmTEbriT6XWhEPurmn9BFJwr+uVIgA', vpn: 'Hf4E+/wRelBurEi7dXPF26nPrsF7pQf6qq/gHZUAvjvD44IF/HS4cOGIl2OjpYUGVPMNxN5fuYmjthLz421mK8f9ZrZS6VjFMysvB/uAX1R/+R3rkFuTELrCT6XWZEPuv+n9BNZwr+z1IgA', code: 'Hf4g+/wRnlBupCi7dRzF264PrsFt5Qf6qq/gGEUAvjlD5Ipl/HCn8OGaK2OnqqUGEjANxCynuYQsdhJzMW1kz/f9YofS6SB5Myv1J/uAfFR/+QXrkFFTE7qwT6XWdEPutGn9BCpwr+o1IgA', camera: 'Hf7aI/wU5pButey7dAnV26urLsEZBQf6qq/gBqYAn8PUuWWJjYuL4qg44O2XKoiwqFOD/9+18KM/B9WrgyREhWnFubRkM6JnC83zbv8ASZRj+0zrEFNrEbq2n9XVTKBuiE1vBBls3+zxsAA', ecran: 'Hf6sI/wVFpBuoyy7dOnV26yrLsEYBQf6qq/gAZYAn6vUuAr5jbrjYqnawO2Vbuiw+EmD/2oN8LOhx9VHKSRGo4nFsf/kM9ErC88vzv8AXpRj+7TrEFmrErrkn83UfKBuls1vBJls3+uRsAA', onedrive: 'Hf4bc/wRnVBukti7dEQl26f+LsF6+Qf6qq/gCgkAlueFAIo2ckuWt/xC/xJmIt3lxpZ8Ao0ApfcN+CqPiHETh6Y6Z8ExZlMg9Dgpe/oAVmxf+PGqUFuVH7pDz4XWQ1+umRg7BPqTL+9k5QA', miseajour: 'If4Qvz/BMJYQbqLDi7dTJLXbrjii7BYBrQf6qqr+AQU+AL4W0b4SwnybVqnwgo+LjgnrOLnt1i/LBS1/dzucoKZPzNsnYtimVh6bQ4/rLsUyEvfYLyJF3q2+eSaqmUi9E+18b5YOWviARz3Ff4zS6tBUDzHbqFnv3dR5LkbrvybZBCpK3P7Pw/UA' };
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
        ['Expliquer simplement', '16 fiches prêtes à envoyer', [['', 'Des fiches claires pour les usagers : Wi-Fi, imprimante, mot de passe, e-mail suspect…']]]
      ],
      fT: 'En cas de panne', fG: 'Guides', fS: 'À envoyer à une personne bloquée, par SMS, messagerie ou e-mail.', env: 'Envoyer', mail: 'E-mail', sms: 'SMS',
      aT: 'Quelle panne ?', aS: 'Touchez ce qui ressemble à votre problème : la bonne fiche s’ouvre.', ret: 'Revenir', ok: 'Est-ce réglé ?', oui: 'Oui', non: 'Pas encore', bravo: 'Parfait, bonne journée !', msgOk: 'Message copié : collez-le dans votre demande au support.', msg: 'Bonjour,\n\n{n}.\nJ’ai suivi les 5 étapes de la fiche, sans succès.\nMessage affiché : \nDepuis : \nNom du poste : \n\nMerci.', imp: 'Imprimer', scan: 'Scannez pour retrouver cette fiche.',
      ar: [['Internet, VPN, fichiers en ligne', 'Aucun site ne s’ouvre', 'Le VPN ne se connecte pas', 'Mes fichiers OneDrive sont bloqués'], ['Mot de passe ou code', 'Mon mot de passe est refusé', 'Le code de sécurité n’arrive pas'], ['Son, caméra, écran', 'Je n’entends rien, ou on ne m’entend pas', 'La caméra reste noire', 'Le second écran reste noir'], ['Ordinateur lent ou bloqué', 'Tout est lent', 'Une mise à jour ne finit pas'], ['Imprimante'], ['Message bizarre']],
      f: [
        ['Le Wi-Fi ne marche plus', ['Vérifiez que le mode avion est coupé et que le Wi-Fi est allumé.', 'Éteignez le Wi-Fi 10 secondes, puis rallumez-le.', 'Choisissez de nouveau votre réseau et retapez le mot de passe si on vous le demande.', 'Chez vous, si aucun appareil ne marche : débranchez la box 30 secondes, rebranchez-la et attendez 3 minutes. Au travail, ne touchez pas aux boîtiers réseau.', 'Toujours rien ? Notez le message affiché et l’heure, puis contactez le support.']],
        ['L’imprimante n’imprime pas', ['Vérifiez qu’elle est allumée, qu’elle a du papier et qu’aucun voyant d’erreur ne clignote.', 'Dans la fenêtre d’impression, vérifiez que la bonne imprimante est choisie.', 'Ouvrez la file d’attente et annulez les documents bloqués.', 'Éteignez l’imprimante 30 secondes, rallumez-la, puis relancez l’impression.', 'Toujours rien ? Donnez au support le nom écrit sur l’imprimante et le message affiché.']],
        ['Mot de passe oublié ou refusé', ['Vérifiez que la touche Verr. Maj est éteinte et que le clavier est dans la bonne langue.', 'Arrêtez-vous après 2 ou 3 essais : le compte peut se bloquer.', 'Utilisez « Mot de passe oublié » sur la page de connexion habituelle, jamais depuis un lien reçu par e-mail.', 'Sinon, contactez le support : on vérifiera que c’est bien vous.', 'Ne donnez jamais votre mot de passe, même au support : il n’en a pas besoin.']],
        ['L’ordinateur est lent', ['Enregistrez votre travail, puis choisissez « Redémarrer » (et non « Arrêter »).', 'Fermez les programmes et les onglets dont vous ne vous servez pas.', 'Branchez le chargeur : sur batterie, un portable peut ralentir.', 'Si des mises à jour sont en cours, laissez-les finir.', 'Toujours lent ? Dites au support depuis quand, et avec quel logiciel.']],
        ['J’ai reçu un e-mail suspect', ['Ne cliquez sur aucun lien, n’ouvrez pas la pièce jointe et ne répondez pas.', 'Regardez l’adresse complète de l’expéditeur. Méfiez-vous de l’urgence et des demandes d’argent ou de code.', 'Un doute ? Appelez la personne à un numéro que vous connaissez déjà.', 'Signalez l’e-mail au support, puis supprimez-le.', 'Vous avez déjà cliqué ? Prévenez tout de suite le support, puis changez votre mot de passe depuis un autre appareil.']],
        ['Pas de son dans Teams', ['Vérifiez que le casque est bien branché ou connecté, et que le volume n’est pas à zéro.', 'Dans Teams, ouvrez Paramètres, puis Appareils, et choisissez votre casque pour le haut-parleur et le micro.', 'Vérifiez que votre micro n’est pas coupé, dans Teams et sur le casque.', 'Quittez la réunion et revenez. Si cela ne suffit pas, redémarrez l’ordinateur.', 'En attendant, rejoignez la réunion depuis votre téléphone.']],
        ['Le VPN ne se connecte pas', ['Vérifiez d’abord Internet : ouvrez un site que vous n’avez pas encore visité aujourd’hui.', 'Quittez complètement le VPN, puis relancez-le.', 'Retapez votre mot de passe, puis validez la demande sur votre téléphone, seulement si elle vient de vous.', 'À l’hôtel ou dans le train, ouvrez d’abord la page de connexion du Wi-Fi, ou passez par le partage de connexion de votre téléphone.', 'Toujours rien ? Notez le message affiché et l’heure, puis contactez le support.']],
        ['Le code de sécurité n’arrive pas', ['Attendez une minute avant d’en redemander un : seul le dernier code reçu fonctionne.', 'Vérifiez que le téléphone capte et que le mode avion est coupé.', 'Avec une application de codes, réglez l’heure du téléphone sur automatique : les codes en dépendent.', 'Téléphone perdu ou changé ? Choisissez une autre méthode sur la page de connexion, ou contactez le support, qui vérifiera votre identité.', 'Ne donnez jamais un code, même à un collègue, et refusez toute demande que vous n’avez pas faite.']],
        ['La caméra reste noire', ['Ouvrez le petit cache devant l’objectif, ou appuyez sur la touche du clavier qui coupe la caméra.', 'Fermez les autres logiciels qui pourraient s’en servir.', 'Dans la réunion, ouvrez les paramètres vidéo et choisissez la bonne caméra.', 'Sous Windows : Paramètres, Confidentialité et sécurité, Caméra, puis autorisez l’accès.', 'Toujours noire ? Redémarrez l’ordinateur, puis contactez le support. En attendant, rejoignez la réunion depuis votre téléphone.']],
        ['Le second écran reste noir', ['Vérifiez qu’il est allumé et que le câble est bien enfoncé aux deux bouts.', 'Sous Windows, appuyez sur Win + P et choisissez « Étendre ».', 'Avec les boutons de l’écran, choisissez l’entrée du câble : HDMI, DisplayPort ou USB-C.', 'Avec une station d’accueil, débranchez son alimentation 10 secondes, puis rebranchez-la.', 'Toujours rien ? Essayez un autre câble, puis donnez au support le modèle de l’écran.']],
        ['OneDrive ne synchronise plus', ['Cliquez sur le nuage, près de l’horloge, et lisez le message affiché.', 'S’il est en pause, choisissez « Reprendre la synchronisation ».', 'Vérifiez qu’il reste de la place, sur l’ordinateur et dans OneDrive.', 'Un seul fichier bloqué ? Fermez-le, puis donnez-lui un nom plus court, sans signes comme / ? ou *.', 'Toujours bloqué ? Gardez une copie du fichier ailleurs, puis contactez le support.']],
        ['Une mise à jour dure longtemps', ['Laissez l’ordinateur allumé et branché : une grosse mise à jour peut durer une heure.', 'N’éteignez rien tant que l’écran le demande : Windows pourrait ne plus démarrer.', 'Le pourcentage peut rester figé, puis avancer d’un coup : c’est normal.', 'Rien ne bouge depuis deux heures ? Appelez le support avant de forcer l’arrêt.', 'La prochaine fois, choisissez « Mettre à jour et redémarrer » en fin de journée.']]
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
        ['Explaining simply', '16 guides ready to send', [['', 'Clear guides for users: Wi-Fi, printer, password, suspicious e-mail…']]]
      ],
      fT: 'When something breaks', fG: 'Guides', fS: 'To send to someone who is stuck: by text, e-mail or messaging app.', env: 'Send', mail: 'E-mail', sms: 'Text',
      aT: 'What is wrong?', aS: 'Tap what looks like your problem: the right guide opens.', ret: 'Back', ok: 'Is it fixed?', oui: 'Yes', non: 'Not yet', bravo: 'Great, have a good day!', msgOk: 'Message copied: paste it into your request to support.', msg: 'Hello,\n\n{n}.\nI followed the 5 steps of the guide, without success.\nMessage shown: \nSince: \nComputer name: \n\nThank you.', imp: 'Print', scan: 'Scan to open this guide again.',
      ar: [['Internet, VPN, online files', 'No website opens', 'The VPN will not connect', 'My OneDrive files are stuck'], ['Password or code', 'My password is refused', 'The security code does not arrive'], ['Sound, camera, screen', 'I hear nothing, or nobody hears me', 'The camera stays black', 'The second screen stays black'], ['Slow or frozen computer', 'Everything is slow', 'An update never ends'], ['Printer'], ['Strange message']],
      f: [
        ['The Wi-Fi has stopped working', ['Check that airplane mode is off and Wi-Fi is on.', 'Turn Wi-Fi off for 10 seconds, then turn it back on.', 'Choose your network again and retype the password if asked.', 'At home, if no device works: unplug the router for 30 seconds, plug it back in and wait 3 minutes. At work, do not touch the network boxes.', 'Still nothing? Write down the message shown and the time, then contact support.']],
        ['The printer will not print', ['Check that it is on, has paper and shows no blinking error light.', 'In the print window, check that the right printer is selected.', 'Open the print queue and cancel any stuck documents.', 'Turn the printer off for 30 seconds, turn it back on, then print again.', 'Still nothing? Give support the name written on the printer and the message shown.']],
        ['Password forgotten or refused', ['Check that Caps Lock is off and the keyboard is set to the right language.', 'Stop after 2 or 3 tries: the account may lock.', 'Use “Forgot password” on your usual sign-in page, never from a link received by e-mail.', 'Otherwise, contact support: they will check that it is really you.', 'Never give your password to anyone, not even support: they do not need it.']],
        ['The computer is slow', ['Save your work, then choose “Restart” (not “Shut down”).', 'Close the programs and tabs you are not using.', 'Plug in the charger: a laptop can slow down on battery.', 'If updates are running, let them finish.', 'Still slow? Tell support since when, and with which program.']],
        ['I received a suspicious e-mail', ['Do not click any link, do not open the attachment and do not reply.', 'Look at the sender’s full address. Be wary of urgency and of requests for money or codes.', 'Any doubt? Call the person on a number you already know.', 'Report the e-mail to support, then delete it.', 'Already clicked? Tell support straight away, then change your password from another device.']],
        ['No sound in Teams', ['Check that the headset is plugged in or connected and that the volume is not at zero.', 'In Teams, open Settings, then Devices, and choose your headset for speaker and microphone.', 'Check that your microphone is not muted, in Teams and on the headset.', 'Leave the meeting and come back. If that is not enough, restart the computer.', 'In the meantime, join the meeting from your phone.']],
        ['The VPN will not connect', ['Check the internet first: open a site you have not visited today.', 'Quit the VPN completely, then open it again.', 'Retype your password, then approve the request on your phone, only if you made it.', 'In a hotel or on a train, open the Wi-Fi sign-in page first, or use your phone’s hotspot.', 'Still nothing? Write down the message shown and the time, then contact support.']],
        ['The security code does not arrive', ['Wait one minute before asking for another: only the latest code works.', 'Check that the phone has signal and that airplane mode is off.', 'With a code app, set the phone’s clock to automatic: the codes depend on it.', 'Phone lost or changed? Choose another method on the sign-in page, or contact support: they will check that it is really you.', 'Never give a code to anyone, not even a colleague, and refuse any request you did not make.']],
        ['The camera stays black', ['Open the small cover in front of the lens, or press the keyboard key that turns the camera on and off.', 'Close any other program that might be using it.', 'In the meeting, open the video settings and choose the right camera.', 'On Windows: Settings, Privacy & security, Camera, then allow access.', 'Still black? Restart the computer, then contact support. In the meantime, join the meeting from your phone.']],
        ['The second screen stays black', ['Check that it is on and that the cable is pushed in at both ends.', 'On Windows, press Win + P and choose “Extend”.', 'With the buttons on the screen, choose the input of your cable: HDMI, DisplayPort or USB-C.', 'With a docking station, unplug its power for 10 seconds, then plug it back in.', 'Still nothing? Try another cable, then give support the screen model.']],
        ['OneDrive has stopped syncing', ['Click the cloud near the clock and read the message shown.', 'If it is paused, choose “Resume syncing”.', 'Check that there is space left, on the computer and in OneDrive.', 'Only one file is stuck? Close it, then give it a shorter name, without signs such as / ? or *.', 'Still stuck? Keep a copy of the file somewhere else, then contact support.']],
        ['An update is taking a long time', ['Leave the computer on and plugged in: a big update can take an hour.', 'Do not turn it off while the screen asks you not to: Windows might not start again.', 'The percentage can freeze, then jump forward: that is normal.', 'Nothing has moved for two hours? Call support before forcing it off.', 'Next time, choose “Update and restart” at the end of the day.']]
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
        ['讲得简单易懂', '16 份可直接发送的说明', [['', '给用户的清晰说明：Wi-Fi、打印机、密码、可疑邮件……']]]
      ],
      fT: '遇到故障时', fG: '使用指南', fS: '发给遇到问题的人：短信、邮件或聊天软件都可以。', env: '发送', mail: '邮件', sms: '短信',
      aT: '遇到了什么问题？', aS: '点按与您的问题相似的一项，就能打开合适的说明。', ret: '返回', ok: '解决了吗？', oui: '解决了', non: '还没有', bravo: '太好了，祝您愉快！', msgOk: '内容已复制：请粘贴到您给技术支持的请求中。', msg: '您好：\n\n{n}。\n我已按说明完成 5 个步骤，但没有解决。\n显示的提示：\n从什么时候开始：\n电脑名称：\n\n谢谢。', imp: '打印', scan: '扫码可再次打开此说明。',
      ar: [['上网、VPN、在线文件', '所有网站都打不开', 'VPN 连接不上', 'OneDrive 文件卡住了'], ['密码或验证码', '密码被拒绝', '收不到安全验证码'], ['声音、摄像头、屏幕', '我听不到，或别人听不到我', '摄像头一直是黑的', '第二个屏幕是黑的'], ['电脑很慢或卡住', '什么都很慢', '更新一直不结束'], ['打印机'], ['奇怪的信息']],
      f: [
        ['Wi-Fi 用不了了', ['检查飞行模式是否关闭、Wi-Fi 是否打开。', '关闭 Wi-Fi 10 秒，然后重新打开。', '重新选择您的网络，如有提示请再次输入密码。', '在家里，如果所有设备都连不上：拔掉路由器电源 30 秒，再插上并等待 3 分钟。在公司，请不要动网络设备。', '还是不行？记下显示的提示和时间，然后联系技术支持。']],
        ['打印机不打印', ['检查打印机是否开机、有纸，并且没有错误指示灯闪烁。', '在打印窗口中，确认选择了正确的打印机。', '打开打印队列，取消卡住的文档。', '关闭打印机 30 秒，重新打开，然后再次打印。', '还是不行？把打印机上写的名称和显示的提示告诉技术支持。']],
        ['密码忘记或被拒绝', ['检查大写锁定是否关闭，键盘语言是否正确。', '尝试 2 到 3 次后请停下：账户可能会被锁定。', '在平常的登录页面使用“忘记密码”，绝不要点击邮件里的链接。', '否则请联系技术支持：他们会核实您的身份。', '不要把密码告诉任何人，技术支持也不需要您的密码。']],
        ['电脑很慢', ['保存工作，然后选择“重启”（不是“关机”）。', '关闭不用的程序和标签页。', '插上充电器：笔记本用电池时可能会变慢。', '如果正在更新，请等更新完成。', '还是很慢？告诉技术支持从什么时候开始、使用哪个软件时变慢。']],
        ['收到可疑邮件', ['不要点击任何链接，不要打开附件，也不要回复。', '查看发件人的完整地址。对紧急语气、要钱或要验证码的内容要当心。', '有疑问？用您已知的号码给对方打电话。', '把邮件报告给技术支持，然后删除。', '已经点击了？立即通知技术支持，然后用另一台设备更改密码。']],
        ['Teams 没有声音', ['检查耳机是否插好或已连接，音量是否为零。', '在 Teams 中打开“设置”，再打开“设备”，为扬声器和麦克风选择您的耳机。', '检查麦克风是否在 Teams 和耳机上被静音。', '退出会议再重新加入。如果还不行，请重启电脑。', '在此期间，可以用手机加入会议。']],
        ['VPN 连接不上', ['先检查网络：打开一个今天还没访问过的网站。', '完全退出 VPN，然后重新打开。', '重新输入密码，再在手机上批准请求；只批准您自己发起的请求。', '在酒店或火车上，先打开 Wi-Fi 的登录页面，或者使用手机热点。', '还是不行？记下显示的提示和时间，然后联系技术支持。']],
        ['收不到安全验证码', ['等一分钟再重新获取：只有最新的验证码有效。', '检查手机是否有信号，飞行模式是否关闭。', '如果使用验证码应用，请把手机时间设为自动：验证码取决于时间。', '手机丢失或更换了？在登录页面选择其他验证方式，或联系技术支持：他们会核实您的身份。', '不要把验证码告诉任何人，包括同事；不是您发起的请求，一律拒绝。']],
        ['摄像头一直是黑的', ['打开镜头前的小挡板，或按键盘上控制摄像头的按键。', '关闭其他可能正在使用摄像头的程序。', '在会议中打开视频设置，选择正确的摄像头。', '在 Windows 中：依次打开设置、隐私和安全性、相机，然后允许访问。', '还是黑的？重启电脑，再联系技术支持。在此期间，可以用手机加入会议。']],
        ['第二个屏幕是黑的', ['检查屏幕是否开机，线缆两端是否插紧。', '在 Windows 中按 Win + P，选择“扩展”。', '用屏幕上的按钮选择线缆对应的输入：HDMI、DisplayPort 或 USB-C。', '如果使用扩展坞，拔掉它的电源 10 秒，再插上。', '还是不行？换一根线试试，然后把屏幕型号告诉技术支持。']],
        ['OneDrive 不再同步', ['点击时钟旁边的云朵图标，查看显示的提示。', '如果已暂停，请选择“继续同步”。', '检查电脑和 OneDrive 是否还有空间。', '只有一个文件卡住？关闭它，再换一个更短的名称，不要使用 / ? * 等符号。', '还是卡住？把文件另存一份到别处，然后联系技术支持。']],
        ['更新时间很长', ['让电脑保持开机并接通电源：大型更新可能需要一小时。', '屏幕提示不要关机时，请不要关机：否则 Windows 可能无法启动。', '百分比可能停住不动，然后突然前进：这是正常的。', '两小时都没有变化？强制关机之前，请先致电技术支持。', '下次可以在下班前选择“更新并重启”。']]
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
        ['說得簡單易懂', '16 份可直接傳送的說明', [['', '給使用者的清楚說明：Wi-Fi、印表機、密碼、可疑郵件……']]]
      ],
      fT: '遇到故障時', fG: '使用指南', fS: '傳給遇到問題的人：簡訊、郵件或通訊軟體都可以。', env: '傳送', mail: '郵件', sms: '簡訊',
      aT: '遇到什麼問題？', aS: '點按與您的問題相似的一項，就能開啟合適的說明。', ret: '返回', ok: '解決了嗎？', oui: '解決了', non: '還沒有', bravo: '太好了，祝您愉快！', msgOk: '內容已複製：請貼到您給技術支援的要求中。', msg: '您好：\n\n{n}。\n我已依說明完成 5 個步驟，但沒有解決。\n顯示的訊息：\n從什麼時候開始：\n電腦名稱：\n\n謝謝。', imp: '列印', scan: '掃描即可再次開啟此說明。',
      ar: [['上網、VPN、雲端檔案', '所有網站都打不開', 'VPN 無法連線', 'OneDrive 檔案卡住了'], ['密碼或驗證碼', '密碼被拒絕', '收不到安全驗證碼'], ['聲音、攝影機、螢幕', '我聽不到，或別人聽不到我', '攝影機一直是黑的', '第二個螢幕是黑的'], ['電腦很慢或卡住', '什麼都很慢', '更新一直不結束'], ['印表機'], ['奇怪的訊息']],
      f: [
        ['Wi-Fi 不能用了', ['檢查飛航模式是否關閉、Wi-Fi 是否開啟。', '關閉 Wi-Fi 10 秒，再重新開啟。', '重新選擇您的網路，若有提示請再次輸入密碼。', '在家裡，如果所有裝置都連不上：拔掉路由器電源 30 秒，再插上並等待 3 分鐘。在公司，請不要碰網路設備。', '還是不行？記下顯示的訊息和時間，然後聯絡技術支援。']],
        ['印表機不列印', ['檢查印表機是否開機、有紙，而且沒有錯誤燈號閃爍。', '在列印視窗中，確認選擇了正確的印表機。', '開啟列印佇列，取消卡住的文件。', '關閉印表機 30 秒，重新開啟，再列印一次。', '還是不行？把印表機上寫的名稱和顯示的訊息告訴技術支援。']],
        ['密碼忘記或被拒絕', ['檢查大寫鎖定是否關閉，鍵盤語言是否正確。', '試 2 到 3 次後請停下：帳戶可能會被鎖定。', '在平常的登入頁面使用「忘記密碼」，絕不要點郵件裡的連結。', '否則請聯絡技術支援：他們會核對您的身分。', '不要把密碼告訴任何人，技術支援也不需要您的密碼。']],
        ['電腦很慢', ['儲存工作，然後選擇「重新啟動」（不是「關機」）。', '關閉不用的程式和分頁。', '接上充電器：筆電用電池時可能會變慢。', '如果正在更新，請等更新完成。', '還是很慢？告訴技術支援從什麼時候開始、使用哪個軟體時變慢。']],
        ['收到可疑郵件', ['不要點任何連結，不要開啟附件，也不要回覆。', '查看寄件者的完整地址。對緊急語氣、要錢或要驗證碼的內容要小心。', '有疑問？用您已知的號碼打電話給對方。', '把郵件回報給技術支援，然後刪除。', '已經點了？立刻通知技術支援，再用另一台裝置變更密碼。']],
        ['Teams 沒有聲音', ['檢查耳機是否插好或已連線，音量是否為零。', '在 Teams 中開啟「設定」，再開啟「裝置」，為喇叭和麥克風選擇您的耳機。', '檢查麥克風是否在 Teams 和耳機上被靜音。', '離開會議再重新加入。如果還不行，請重新啟動電腦。', '在這段期間，可以用手機加入會議。']],
        ['VPN 無法連線', ['先檢查網路：開啟一個今天還沒去過的網站。', '完全結束 VPN，再重新開啟。', '重新輸入密碼，再在手機上核准要求；只核准您自己發出的要求。', '在飯店或火車上，先開啟 Wi-Fi 的登入頁面，或使用手機熱點。', '還是不行？記下顯示的訊息和時間，然後聯絡技術支援。']],
        ['收不到安全驗證碼', ['等一分鐘再重新取得：只有最新的驗證碼有效。', '檢查手機是否有訊號，飛航模式是否關閉。', '如果使用驗證碼 App，請把手機時間設為自動：驗證碼取決於時間。', '手機遺失或更換了？在登入頁面選擇其他驗證方式，或聯絡技術支援：他們會核對您的身分。', '不要把驗證碼告訴任何人，包括同事；不是您發出的要求，一律拒絕。']],
        ['攝影機一直是黑的', ['打開鏡頭前的小蓋子，或按鍵盤上控制攝影機的按鍵。', '關閉其他可能正在使用攝影機的程式。', '在會議中開啟視訊設定，選擇正確的攝影機。', '在 Windows 中：依序開啟設定、隱私權與安全性、相機，然後允許存取。', '還是黑的？重新啟動電腦，再聯絡技術支援。在這段期間，可以用手機加入會議。']],
        ['第二個螢幕是黑的', ['檢查螢幕是否開機，連接線兩端是否插緊。', '在 Windows 中按 Win + P，選擇「延伸」。', '用螢幕上的按鈕選擇連接線對應的輸入：HDMI、DisplayPort 或 USB-C。', '如果使用擴充座，拔掉它的電源 10 秒，再插上。', '還是不行？換一條線試試，再把螢幕型號告訴技術支援。']],
        ['OneDrive 不再同步', ['點一下時鐘旁邊的雲朵圖示，查看顯示的訊息。', '如果已暫停，請選擇「繼續同步」。', '檢查電腦和 OneDrive 是否還有空間。', '只有一個檔案卡住？關閉它，再換一個較短的名稱，不要使用 / ? * 等符號。', '還是卡住？把檔案另存一份到別處，然後聯絡技術支援。']],
        ['更新花很長時間', ['讓電腦保持開機並接上電源：大型更新可能需要一小時。', '螢幕提示不要關機時，請不要關機：否則 Windows 可能無法啟動。', '百分比可能停住不動，然後突然前進：這是正常的。', '兩小時都沒有變化？強制關機之前，請先打電話給技術支援。', '下次可以在下班前選擇「更新並重新啟動」。']]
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
        ['講得簡單易明', '16 份可以即刻傳送嘅說明', [['', '畀用戶嘅清楚說明：Wi-Fi、打印機、密碼、可疑電郵……']]]
      ],
      fT: '有故障嗰陣', fG: '使用指南', fS: '傳畀有問題嘅人：短訊、電郵或者通訊軟件都得。', env: '傳送', mail: '電郵', sms: '短訊',
      aT: '有咩問題？', aS: '撳同你個問題差唔多嗰項，就開到啱用嘅說明。', ret: '返回', ok: '搞掂未？', oui: '搞掂', non: '仲未得', bravo: '好嘢，祝你有愉快嘅一日！', msgOk: '內容已複製：貼去你畀技術支援嘅要求就得。', msg: '你好：\n\n{n}。\n我跟住說明做晒 5 個步驟，但係未解決到。\n顯示嘅訊息：\n幾時開始：\n電腦名稱：\n\n多謝。', imp: '打印', scan: '掃描就可以再睇返呢份說明。',
      ar: [['上網、VPN、網上檔案', '咩網站都開唔到', 'VPN 連唔到', 'OneDrive 檔案卡住咗'], ['密碼或者驗證碼', '密碼唔啱', '收唔到安全驗證碼'], ['聲音、鏡頭、螢幕', '我聽唔到，或者人哋聽唔到我', '鏡頭一直黑住', '第二個螢幕黑住'], ['電腦好慢或者卡住', '乜都好慢', '更新極都未完'], ['打印機'], ['奇怪嘅訊息']],
      f: [
        ['Wi-Fi 用唔到', ['睇下飛行模式係咪熄咗、Wi-Fi 係咪開咗。', '熄 Wi-Fi 10 秒，再開返。', '再揀返你個網絡，如果有提示就再輸入密碼。', '喺屋企，如果所有裝置都連唔到：拔走路由器電源 30 秒，再插返，等 3 分鐘。喺公司，請唔好掂網絡設備。', '仲係唔得？記低顯示嘅訊息同時間，然後聯絡技術支援。']],
        ['打印機唔打印', ['睇下打印機有冇開、有冇紙，同埋有冇錯誤燈閃。', '喺打印視窗，確認揀啱打印機。', '打開打印佇列，取消卡住嘅文件。', '熄打印機 30 秒，開返，再打印一次。', '仲係唔得？將打印機上面寫嘅名同顯示嘅訊息話畀技術支援知。']],
        ['唔記得密碼或者密碼唔啱', ['睇下大寫鎖定係咪熄咗，鍵盤語言啱唔啱。', '試 2 至 3 次就停：帳戶可能會被鎖。', '喺平時嘅登入頁面用「忘記密碼」，千祈唔好撳電郵入面嘅連結。', '否則請聯絡技術支援：佢哋會核實係咪你本人。', '唔好將密碼話畀任何人知，技術支援都唔需要你嘅密碼。']],
        ['電腦好慢', ['儲存好工作，然後揀「重新啟動」（唔係「關機」）。', '閂咗唔用嘅程式同分頁。', '插返充電器：手提電腦用電池嗰陣可能會慢啲。', '如果更新緊，等佢更新完。', '仲係好慢？話畀技術支援知幾時開始、用邊個軟件嗰陣慢。']],
        ['收到可疑電郵', ['唔好撳任何連結，唔好開附件，亦唔好回覆。', '睇清楚寄件人嘅完整地址。對催促、要錢或者要驗證碼嘅內容要小心。', '有懷疑？用你本身知道嘅號碼打畀對方。', '將電郵報告畀技術支援，然後刪除。', '已經撳咗？即刻通知技術支援，再用另一部裝置改密碼。']],
        ['Teams 冇聲', ['睇下耳機有冇插好或者連接好，音量係咪零。', '喺 Teams 打開「設定」，再打開「裝置」，為喇叭同咪高峰揀你個耳機。', '睇下咪高峰有冇喺 Teams 或者耳機上面閂咗聲。', '離開會議再入返去。如果仲係唔得，就重新啟動電腦。', '同時，可以用手機加入會議。']],
        ['VPN 連唔到', ['先檢查網絡：打開一個今日未去過嘅網站。', '完全閂咗 VPN，再開返。', '再輸入一次密碼，然後喺手機批准要求；只批准你自己發出嘅要求。', '喺酒店或者火車上，先打開 Wi-Fi 嘅登入頁面，或者用手機熱點。', '仲係唔得？記低顯示嘅訊息同時間，然後聯絡技術支援。']],
        ['收唔到安全驗證碼', ['等一分鐘先再攞過：只有最新嗰個驗證碼有效。', '睇下手機有冇訊號，飛行模式係咪熄咗。', '如果用驗證碼 App，將手機時間設做自動：驗證碼係跟時間計嘅。', '唔見咗或者換咗手機？喺登入頁面揀第二個驗證方法，或者聯絡技術支援：佢哋會核實係咪你本人。', '唔好將驗證碼話畀任何人知，同事都唔好；唔係你發出嘅要求，一律拒絕。']],
        ['鏡頭一直黑住', ['打開鏡頭前面嘅小蓋，或者撳鍵盤上面控制鏡頭嘅按鍵。', '閂咗其他可能用緊鏡頭嘅程式。', '喺會議入面打開視像設定，揀啱個鏡頭。', '喺 Windows：順序打開設定、私隱與安全性、相機，然後允許存取。', '仲係黑？重新啟動電腦，再聯絡技術支援。同時，可以用手機加入會議。']],
        ['第二個螢幕黑住', ['睇下螢幕有冇開，條線兩邊有冇插實。', '喺 Windows 撳 Win + P，揀「延伸」。', '用螢幕上面嘅掣，揀返條線對應嘅輸入：HDMI、DisplayPort 或者 USB-C。', '如果用擴充座，拔走佢嘅電源 10 秒，再插返。', '仲係唔得？試下換條線，再將螢幕型號話畀技術支援知。']],
        ['OneDrive 唔再同步', ['撳時鐘旁邊個雲仔圖示，睇下顯示咩訊息。', '如果暫停咗，就揀「繼續同步」。', '睇下電腦同 OneDrive 仲有冇位。', '只係得一個檔案卡住？閂咗佢，再改個短啲嘅名，唔好用 / ? * 呢啲符號。', '仲係卡住？將個檔案另外儲存一份，然後聯絡技術支援。']],
        ['更新用好耐時間', ['等電腦開住同插住電：大型更新可能要一個鐘。', '螢幕叫你唔好熄機嗰陣，就唔好熄：如果唔係，Windows 可能開唔返。', '百分比可能停住，然後一下子跳前：呢個係正常嘅。', '兩個鐘都冇郁過？強制熄機之前，先打畀技術支援。', '下次可以喺收工前揀「更新並重新啟動」。']]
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
        ['쉽게 설명하기', '바로 보낼 수 있는 안내문 16개', [['', '사용자를 위한 쉬운 안내문: Wi-Fi, 프린터, 비밀번호, 의심스러운 메일…']]]
      ],
      fT: '문제가 생겼을 때', fG: '사용 안내', fS: '도움이 필요한 사람에게 문자, 이메일, 메신저로 보내세요.', env: '보내기', mail: '이메일', sms: '문자',
      aT: '어떤 문제인가요?', aS: '내 문제와 비슷한 것을 누르면 맞는 안내문이 열립니다.', ret: '뒤로', ok: '해결됐나요?', oui: '네', non: '아직요', bravo: '잘됐네요. 좋은 하루 보내세요!', msgOk: '내용을 복사했습니다. 지원팀에 보내는 요청에 붙여 넣으세요.', msg: '안녕하세요.\n\n{n}\n안내문의 5단계를 모두 해 봤지만 해결되지 않았습니다.\n표시된 메시지: \n언제부터: \n컴퓨터 이름: \n\n감사합니다.', imp: '인쇄', scan: '스캔하면 이 안내문을 다시 볼 수 있습니다.',
      ar: [['인터넷, VPN, 온라인 파일', '어떤 사이트도 열리지 않아요', 'VPN이 연결되지 않아요', 'OneDrive 파일이 멈췄어요'], ['비밀번호 또는 코드', '비밀번호가 거부돼요', '보안 코드가 오지 않아요'], ['소리, 카메라, 화면', '소리가 안 들리거나 내 소리가 안 들려요', '카메라 화면이 까매요', '두 번째 화면이 까매요'], ['컴퓨터가 느리거나 멈춤', '모든 것이 느려요', '업데이트가 끝나지 않아요'], ['프린터'], ['이상한 메시지']],
      f: [
        ['Wi-Fi가 안 돼요', ['비행기 모드가 꺼져 있고 Wi-Fi가 켜져 있는지 확인하세요.', 'Wi-Fi를 10초 동안 껐다가 다시 켜세요.', '네트워크를 다시 선택하고, 요청하면 비밀번호를 다시 입력하세요.', '집에서 모든 기기가 안 되면 공유기 전원을 30초 동안 뽑았다가 다시 꽂고 3분 기다리세요. 회사에서는 네트워크 장비를 만지지 마세요.', '그래도 안 되나요? 표시된 메시지와 시간을 적어 지원팀에 연락하세요.']],
        ['프린터가 인쇄하지 않아요', ['프린터가 켜져 있고 용지가 있으며 오류 표시등이 깜박이지 않는지 확인하세요.', '인쇄 창에서 올바른 프린터가 선택되어 있는지 확인하세요.', '인쇄 대기열을 열고 멈춘 문서를 취소하세요.', '프린터를 30초 동안 껐다가 다시 켠 뒤 다시 인쇄하세요.', '그래도 안 되나요? 프린터에 적힌 이름과 표시된 메시지를 지원팀에 알려 주세요.']],
        ['비밀번호를 잊었거나 거부돼요', ['Caps Lock이 꺼져 있고 키보드 언어가 맞는지 확인하세요.', '2~3번 시도한 뒤에는 멈추세요. 계정이 잠길 수 있습니다.', '평소 쓰는 로그인 페이지에서 ‘비밀번호 찾기’를 사용하세요. 메일로 받은 링크는 절대 쓰지 마세요.', '안 되면 지원팀에 연락하세요. 본인인지 확인해 드립니다.', '비밀번호는 누구에게도 알려 주지 마세요. 지원팀도 필요하지 않습니다.']],
        ['컴퓨터가 느려요', ['작업을 저장한 뒤 ‘다시 시작’을 선택하세요(‘종료’가 아닙니다).', '쓰지 않는 프로그램과 탭을 닫으세요.', '충전기를 연결하세요. 노트북은 배터리 사용 중에 느려질 수 있습니다.', '업데이트가 진행 중이면 끝날 때까지 기다리세요.', '그래도 느린가요? 언제부터, 어떤 프로그램에서 느린지 지원팀에 알려 주세요.']],
        ['의심스러운 메일을 받았어요', ['링크를 누르지 말고, 첨부 파일을 열지 말고, 답장하지 마세요.', '보낸 사람의 전체 주소를 확인하세요. 재촉하거나 돈이나 인증 코드를 요구하면 조심하세요.', '의심되나요? 이미 알고 있는 번호로 그 사람에게 전화하세요.', '메일을 지원팀에 신고한 뒤 삭제하세요.', '이미 눌렀나요? 바로 지원팀에 알리고, 다른 기기에서 비밀번호를 바꾸세요.']],
        ['Teams에서 소리가 안 나요', ['헤드셋이 연결되어 있고 볼륨이 0이 아닌지 확인하세요.', 'Teams에서 설정, 장치를 차례로 열고 스피커와 마이크로 헤드셋을 선택하세요.', 'Teams와 헤드셋에서 마이크가 음소거되어 있지 않은지 확인하세요.', '회의에서 나갔다가 다시 들어오세요. 그래도 안 되면 컴퓨터를 다시 시작하세요.', '그동안 휴대폰으로 회의에 참가하세요.']],
        ['VPN이 연결되지 않아요', ['먼저 인터넷을 확인하세요. 오늘 아직 열지 않은 사이트를 열어 보세요.', 'VPN을 완전히 종료한 뒤 다시 실행하세요.', '비밀번호를 다시 입력하고, 직접 요청한 경우에만 휴대폰에서 승인하세요.', '호텔이나 기차에서는 먼저 Wi-Fi 로그인 페이지를 열거나 휴대폰 핫스팟을 사용하세요.', '그래도 안 되나요? 표시된 메시지와 시간을 적어 지원팀에 연락하세요.']],
        ['보안 코드가 오지 않아요', ['1분 기다린 뒤 다시 요청하세요. 마지막으로 받은 코드만 작동합니다.', '휴대폰 신호가 있는지, 비행기 모드가 꺼져 있는지 확인하세요.', '코드 앱을 쓴다면 휴대폰 시간을 자동으로 맞추세요. 코드는 시간에 따라 만들어집니다.', '휴대폰을 잃어버렸거나 바꿨나요? 로그인 페이지에서 다른 방법을 고르거나 지원팀에 연락하세요. 본인인지 확인해 드립니다.', '코드는 동료에게도 절대 알려 주지 말고, 직접 요청하지 않은 승인은 거절하세요.']],
        ['카메라 화면이 까매요', ['렌즈 앞의 작은 덮개를 열거나, 키보드에서 카메라를 켜고 끄는 키를 누르세요.', '카메라를 쓰고 있을 수 있는 다른 프로그램을 닫으세요.', '회의에서 비디오 설정을 열고 올바른 카메라를 선택하세요.', 'Windows에서는 설정, 개인 정보 및 보안, 카메라를 차례로 열고 액세스를 허용하세요.', '아직도 까만가요? 컴퓨터를 다시 시작한 뒤 지원팀에 연락하세요. 그동안 휴대폰으로 회의에 참가하세요.']],
        ['두 번째 화면이 까매요', ['화면이 켜져 있는지, 케이블 양쪽이 잘 꽂혀 있는지 확인하세요.', 'Windows에서 Win + P를 누르고 ‘확장’을 선택하세요.', '화면의 버튼으로 케이블에 맞는 입력을 선택하세요: HDMI, DisplayPort 또는 USB-C.', '도킹 스테이션을 쓴다면 전원을 10초 동안 뽑았다가 다시 꽂으세요.', '그래도 안 되나요? 다른 케이블을 써 본 뒤 지원팀에 화면 모델을 알려 주세요.']],
        ['OneDrive가 동기화되지 않아요', ['시계 옆의 구름 아이콘을 클릭하고 표시된 메시지를 읽으세요.', '일시 중지 상태라면 ‘동기화 다시 시작’을 선택하세요.', '컴퓨터와 OneDrive에 공간이 남아 있는지 확인하세요.', '파일 하나만 멈췄나요? 파일을 닫고 / ? * 같은 기호 없이 더 짧은 이름으로 바꾸세요.', '아직도 멈춰 있나요? 파일을 다른 곳에 복사해 둔 뒤 지원팀에 연락하세요.']],
        ['업데이트가 오래 걸려요', ['컴퓨터를 켜 두고 전원에 연결해 두세요. 큰 업데이트는 한 시간이 걸릴 수 있습니다.', '화면에서 끄지 말라고 하면 끄지 마세요. Windows가 다시 시작되지 않을 수 있습니다.', '퍼센트가 멈췄다가 갑자기 올라갈 수 있습니다. 정상입니다.', '두 시간 동안 변화가 없나요? 강제로 끄기 전에 지원팀에 전화하세요.', '다음에는 퇴근 전에 ‘업데이트 및 다시 시작’을 선택하세요.']]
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
  /* Fiche imprimée au format A5, à coller près du poste : le QR code ramène à la même fiche */
  function qr(id) {
    const b = atob(QR[id]), n = b.charCodeAt(0), noir = (x, y) => x < n && b.charCodeAt(1 + (y * n + x >> 3)) >> (7 - (y * n + x & 7)) & 1, N = 'http://www.w3.org/2000/svg', s = document.createElementNS(N, 'svg'), c = document.createElementNS(N, 'path'); let d = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (noir(x, y)) { let l = 1; while (noir(x + l, y)) l++; d += `M${x + 4} ${y + 4}h${l}v1h-${l}z`; x += l; }
    s.setAttribute('viewBox', `0 0 ${n + 8} ${n + 8}`); c.setAttribute('d', d); s.append(c); return s;
  }
  function imprimer(i) {
    const T = tx(), [n, etapes] = T.f[i], ol = mk('ol'), pied = mk('div', 'fp-bas'), x = mk('p'); let z = document.getElementById('fichePrint'); if (!z) { z = mk('section'); z.id = 'fichePrint'; document.body.append(z); }
    for (const e of etapes) ol.append(mk('li', '', e)); x.append(T.scan, mk('br'), mk('b', '', 'jeremy-grosjean.fr/#panne-' + IDS[i])); pied.append(qr(IDS[i]), x); z.textContent = ''; z.append(mk('p', 'fp-i', IC[i]), mk('h1', '', n), ol, pied);
    const B = document.body.classList, fin = () => { B.remove('fiche-print'); removeEventListener('afterprint', fin); }; B.add('fiche-print'); addEventListener('afterprint', fin); SND.key(); setTimeout(() => { window.print(); setTimeout(fin, 1500); }, 60);
  }
  /* L'arbre de dépannage : on touche ce qui ressemble à sa panne, la bonne fiche s'ouvre */
  function arbre(hote, ouvre) {
    const T = tx(); hote.className = 'fi-arbre';
    const grille = (L, c, foc) => { const g = mk('div', 'fi-choix' + c); for (const [ic, x, f] of L) { const b = bouton('fi-ch', '', () => { SND.key(); f(); }); if (ic) { const s = mk('span', 'fi-i', ic); s.setAttribute('aria-hidden', 'true'); b.append(s); } b.append(mk('b', '', x)); g.append(b); } hote.append(g); if (foc) g.firstChild.focus({ preventScroll: true }); };
    const debut = foc => { hote.textContent = ''; tete(hote, T.aT, T.aS); grille(ARBRE.map(([ic, ...ids], i) => [ic, T.ar[i][0], () => { if (ids[1]) suite(i, ids); else ouvre(ids[0]); }]), '', foc); };
    const suite = (i, ids) => { hote.textContent = ''; tete(hote, T.ar[i][0]); grille(ids.map((id, j) => ['', T.ar[i][j + 1], () => { debut(); ouvre(id); }]), ' un', 1); hote.append(bouton('chip-btn', '‹ ' + T.ret, () => debut(1))); };
    debut();
  }
  function pannes(box) {
    const T = tx(), L = mk('div', 'faq-list tb-list fi-list'), A1 = mk('div'); box.textContent = ''; box.append(A1); tete(box, T.fT, T.fS);
    /* arrivé par l'arbre : « est-ce réglé ? » ; sinon, un message tout prêt pour le support */
    arbre(A1, id => {
      const d = $('panne-' + id), s = d.querySelector('summary'), z = mk('p', 'tb-row fi-ok'); L.querySelectorAll('.fi-ok').forEach(e => e.remove()); L.querySelectorAll('details').forEach(e => { e.open = e === d; });
      z.append(mk('span', '', T.ok), bouton('chip-btn', T.oui, () => { SND.block(); toast(T.bravo, 3000); s.focus({ preventScroll: true }); z.remove(); }), bouton('chip-btn', T.non, () => copyText(T.msg.replace('{n}', T.f[IDS.indexOf(id)][0])).then(ok => toast(ok ? T.msgOk : t('copyFail'), 5000)))); d.append(z);
      s.focus({ preventScroll: true }); d.scrollIntoView({ block: 'start' });
    });
    T.f.forEach(([n, etapes], i) => {
      const d = mk('details'), s = mk('summary'), z = mk('span', 'fi-t'), ol = mk('ol', 'tb-steps'), row = mk('p', 'tb-row'), plus = mk('p', 'tb-row fi-env'), ic = mk('span', 'fi-i', IC[i]); ic.setAttribute('aria-hidden', 'true'); d.id = 'panne-' + IDS[i]; plus.hidden = true;
      z.append(mk('b', '', n)); s.append(ic, z); for (const x of etapes) ol.append(mk('li', '', x));
      const e = bouton('btn fi-b', T.env, () => { envoyer(i, plus); e.setAttribute('aria-expanded', String(!plus.hidden)); }), c = bouton('chip-btn', t('tbCopy'), () => copyText(texte(i)).then(ok => { toast(t(ok ? 'copieOk' : 'copyFail')); if (ok) SND.key(); }));
      const p = bouton('chip-btn', T.imp, () => imprimer(i)); e.setAttribute('aria-label', `${T.env} · ${n}`); c.setAttribute('aria-label', `${t('tbCopy')} · ${n}`); p.setAttribute('aria-label', `${T.imp} · ${n}`); row.append(e, c, p); d.append(s, ol, row, plus); L.append(d);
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
  return { preuves, pannes, ouvrir, arbre: () => { ouvrir(null); setTimeout(() => { const b = document.querySelector('.fi-ch'); if (b) b.focus(); }, 160); }, ids: IDS, liste: () => tx().f.map((x, i) => [x[0], () => ouvrir(IDS[i])]) };
};
