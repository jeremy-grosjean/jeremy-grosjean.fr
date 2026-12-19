/* jeremy-grosjean.fr — Lot 92 : boîte à outils du technicien (réponses types, incident ou demande et priorité, fiches pour les usagers,
   commandes utiles) et 4 mises en situation : incident ou demande, OneDrive/SharePoint/Teams, double authentification,
   questions d'entretien technique (questions réellement posées en entretien : DNS et DHCP, ordinateur inconnu sur le réseau, VPN…).
   Textes en 6 langues ; la logique est branchée par app.js (window.JG_LOT92), qui lui prête ses outils internes. */
(function (L) {
  'use strict';
  const D = {
    fr: {
      tbBtn: 'Boîte à outils', tbTitle: 'Boîte à outils du technicien',
      tbSub: 'Réponses types, tri des tickets, fiches pour les usagers et commandes utiles. Tout fonctionne aussi hors connexion.',
      tbTabs: ['Réponses types', 'Incident ou demande', 'Fiches usager', 'Commandes'], tbCopy: 'Copier',
      tbFill: 'Copiez la réponse, puis remplacez les [crochets] avant de l’envoyer.',
      tbTpl: [
        ['Accusé de réception', 'Bonjour [Prénom],\n\nNous avons bien reçu votre demande, enregistrée sous le numéro [numéro]. Je m’en occupe et je reviens vers vous [aujourd’hui / demain matin].\n\nBien cordialement,\n[Votre prénom], assistance informatique'],
        ['Demande de précisions', 'Bonjour [Prénom],\n\nPour traiter votre demande au plus vite, pouvez-vous me préciser :\n– ce qui ne fonctionne pas, avec le message d’erreur (une capture d’écran suffit) ;\n– depuis quand ;\n– sur quel appareil ;\n– si des collègues ont le même problème.\n\nBien cordialement,\n[Votre prénom], assistance informatique'],
        ['Problème résolu', 'Bonjour [Prénom],\n\nLe problème est résolu : [ce qui a été fait, en une phrase].\nPouvez-vous vérifier de votre côté ? Sans retour de votre part, le ticket sera clôturé le [date]. Il pourra être rouvert si le problème revient.\n\nBien cordialement,\n[Votre prénom], assistance informatique'],
        ['Transmission à une autre équipe', 'Bonjour [Prénom],\n\nVotre demande nécessite l’intervention de [l’équipe concernée]. Je lui ai transmis votre ticket avec les vérifications déjà faites : vous n’aurez pas à tout réexpliquer. Elle vous contactera directement.\n\nBien cordialement,\n[Votre prénom], assistance informatique'],
        ['Relance sans réponse', 'Bonjour [Prénom],\n\nJe reviens vers vous au sujet de votre demande [numéro]. Sans nouvelles de votre part, je considérerai le problème comme réglé et je clôturerai le ticket le [date]. Il suffit de répondre à ce message pour le rouvrir.\n\nBien cordialement,\n[Votre prénom], assistance informatique'],
        ['Panne générale en cours', 'Bonjour,\n\nUn incident touche actuellement [le service concerné]. Nos équipes travaillent à le rétablir au plus vite. Inutile de créer un nouveau ticket : nous vous informerons dès le retour à la normale.\n\nMerci de votre patience,\nL’assistance informatique']
      ],
      tbKindDef: 'Incident : un service qui fonctionnait est cassé ou dégradé. Demande : on ajoute ou on modifie quelque chose. Une demande peut aussi être urgente.',
      tbKindQ: [
        ['Un service qui fonctionnait est-il cassé ou dégradé ?', ['Oui', 'Non, il faut ajouter ou modifier quelque chose']],
        ['Impact : combien de personnes sont touchées ?', ['Fort : plusieurs personnes ou tout un service', 'Faible : une personne, ou il existe un contournement']],
        ['Urgence : combien de temps peut-on attendre ?', ['Urgent : c’est bloquant, ou l’échéance est proche', 'Pas urgent : le travail peut continuer']]
      ],
      tbKindWait: 'Répondez aux trois questions pour obtenir le type et la priorité.',
      tbAdvice: ['Traiter tout de suite, prévenir son responsable et informer les usagers touchés.', 'Traiter dans la journée et donner un délai à l’usager.', 'Planifier, puis prévenir l’usager du délai.'],
      tbLvl: [['fort', 'faible'], ['urgent', 'pas urgent']],
      tbSum: (ty, im, ur, pr) => `Type : ${ty} · Impact : ${im} · Urgence : ${ur} · Priorité : ${pr}`, tbAgain: 'Nouveau ticket',
      tbSheets: [
        ['OneDrive : fichiers à la demande', 'Vos fichiers OneDrive peuvent rester en ligne pour ne pas remplir le disque. L’icône à côté de chaque fichier indique où il se trouve.', [
          '☁️ Nuage : le fichier est seulement en ligne. Il ne prend pas de place, mais il faut Internet pour l’ouvrir.',
          '✅ Coche verte sur fond blanc : le fichier a été téléchargé à l’ouverture. Il s’ouvre sans Internet.',
          '🟢 Rond vert plein : « Toujours conserver sur cet appareil ». Le fichier reste sur l’ordinateur.',
          'Pour travailler sans Internet : clic droit sur le dossier, puis « Toujours conserver sur cet appareil ».',
          'Pour libérer de la place : clic droit, puis « Libérer de l’espace ». Le fichier reste dans OneDrive.']],
        ['OneDrive, SharePoint ou Teams ?', 'Trois outils, trois usages.', [
          'OneDrive : vos fichiers de travail personnels, que vous partagez au cas par cas.',
          'SharePoint : les fichiers d’un service ou d’un projet, pour toute l’équipe.',
          'Teams : pour échanger en équipe. Les fichiers d’un canal sont rangés dans le site SharePoint de l’équipe.',
          'Pour partager, envoyez un lien plutôt qu’une pièce jointe : tout le monde travaille sur la même version.',
          'Fichier supprimé par erreur ? Regardez dans la corbeille de OneDrive ou du site SharePoint.']],
        ['Double authentification', 'Elle protège votre compte, même si votre mot de passe est volé.', [
          'Avant de changer de téléphone, gardez l’ancien : il sert à valider le nouveau.',
          'Ajoutez le nouveau téléphone dans les paramètres de sécurité de votre compte, puis testez-le.',
          'Téléphone perdu ? Contactez l’assistance : votre identité sera vérifiée avant toute réinitialisation.',
          'Une demande de validation que vous n’avez pas faite ? Refusez-la et prévenez l’assistance.',
          'Ne communiquez jamais un code de validation, même à l’assistance.']],
        ['Mots de passe et poste de travail', 'Quelques gestes simples protègent vos comptes.', [
          'Un mot de passe long vaut mieux qu’un mot de passe compliqué : plusieurs mots sans lien entre eux.',
          'Un mot de passe différent pour chaque compte, retenu par un gestionnaire de mots de passe.',
          'Personne ne vous demandera votre mot de passe, pas même l’assistance informatique.',
          'Verrouillez votre écran dès que vous partez : touche Windows + L, ou Contrôle + Commande + Q sur Mac.',
          'Un doute (lien suspect, faux site) ? Changez votre mot de passe et prévenez l’assistance.']]
      ],
      tbCmdG: ['Windows (invite de commandes)', 'PowerShell', 'macOS (Terminal)'],
      tbCmdD: ['Adresse IP, passerelle, serveurs DNS et adresse MAC du poste', 'Vider le cache DNS', 'Tester si une machine répond', 'Voir le chemin réseau jusqu’à une machine',
        'Vérifier qu’un nom donne la bonne adresse IP', 'Voir les GPO appliquées au poste et à l’utilisateur', 'Réappliquer les GPO tout de suite', 'Voir les groupes du compte connecté',
        'Vérifier et réparer les fichiers système (en administrateur)', 'Tester un port précis (443 : HTTPS)', 'Compte verrouillé ? Mot de passe changé quand ?', 'Lister les comptes verrouillés',
        'Déverrouiller un compte (identité vérifiée)', 'Relancer le service d’impression', 'Nom, système et version du poste', 'Version de macOS', 'Adresse IP (en0 : souvent le Wi-Fi)',
        'Vider le cache DNS', 'Lister les mises à jour disponibles', 'État de la batterie'],
      tbCmdNote: 'Remplacez srv01 et jdupont par les vrais noms. Les commandes Active Directory demandent les outils RSAT et des droits suffisants.',
      xgTag: (n, t) => `Situation ${n}/${t}`, xgNext: 'Situation suivante', xgEnd: 'Voir le résultat',
      xgGood: '✓ Bonne réponse.', xgBad: '✗ Ce n’est pas la bonne réponse.', xgRetry: 'Essayez une autre réponse.',
      xgDoneTitle: (ok, n) => `${ok}/${n} bonnes réponses du premier coup`, xgDoneMsg: (s, m) => `Score : ${s}/${m} points.`,
      pickKindT: 'Incident ou demande ?', pickKindD: '8 tickets à trier : un service est cassé, ou il faut ajouter quelque chose ?',
      kdAsk: 'Incident ou demande ?', kdOpts: ['Incident', 'Demande'],
      kdItems: [
        ['« Depuis ce matin, Outlook se ferme dès que je l’ouvre. »', 0, 'Outlook fonctionnait et ne fonctionne plus : un service existant est cassé.'],
        ['« Pouvez-vous installer un logiciel de retouche photo sur mon poste ? »', 1, 'Rien n’est cassé : on ajoute un logiciel à l’existant.'],
        ['« L’imprimante du 2ᵉ étage affiche un bourrage et plus rien ne sort. »', 0, 'L’impression marchait et ne marche plus : c’est un incident.'],
        ['« Une stagiaire arrive lundi : il lui faut un compte et un ordinateur. »', 1, 'C’est un ajout à l’existant. Une demande peut être urgente : l’arrivée est lundi.'],
        ['« Je n’ai plus de Wi-Fi depuis la mise à jour d’hier. »', 0, 'La connexion fonctionnait avant la mise à jour : un service existant est cassé.'],
        ['« J’aimerais accéder au dossier partagé de la comptabilité. »', 1, 'Un nouvel accès modifie l’existant. Il faut aussi l’accord du responsable du dossier.'],
        ['« L’intranet est très lent pour tout le service depuis 10 h. »', 0, 'Un service dégradé, même s’il fonctionne encore, est un incident.'],
        ['« Je voudrais un deuxième écran. »', 1, 'C’est une demande de matériel en plus : rien n’est cassé.']
      ],
      pickCloudT: 'OneDrive, SharePoint et Teams', pickCloudD: '8 questions d’usagers sur leurs fichiers : où les ranger, comment les garder, comment les partager.',
      cdAsk: 'Que répondez-vous ?',
      cdItems: [
        ['« Mes fichiers OneDrive ont un petit nuage. Où sont-ils passés ? »', ['Ils sont en ligne : ils s’ouvrent d’un double-clic, avec Internet', 'Ils sont perdus : il faut les restaurer depuis une sauvegarde', 'Ils vont être supprimés : il faut vite les copier ailleurs'], 'Le nuage veut dire « en ligne uniquement » : le fichier ne prend pas de place et se télécharge à l’ouverture.'],
        ['« Je pars en déplacement sans Internet et je veux mes fichiers. »', ['Clic droit sur le dossier : « Toujours conserver sur cet appareil »', 'Clic droit sur le dossier : « Libérer de l’espace » avant de partir', 'Envoyer tous les fichiers sur sa messagerie personnelle'], 'Le rond vert plein confirme que les fichiers restent sur l’ordinateur. « Libérer de l’espace » fait l’inverse, et des fichiers de travail ne vont jamais sur une messagerie personnelle.'],
        ['« Mon disque est plein à cause de OneDrive. »', ['« Libérer de l’espace » sur les dossiers peu utilisés', 'Supprimer des fichiers dans OneDrive pour faire de la place', 'Arrêter la synchronisation et tout copier sur le bureau'], 'Les fichiers restent en ligne et ne prennent plus de place. Supprimer un fichier du dossier OneDrive le supprime aussi en ligne.'],
        ['« Toute l’équipe travaille sur les mêmes documents. Je les range où ? »', ['Dans le site SharePoint ou l’équipe Teams du service', 'Dans le OneDrive de la personne qui les a créés', 'Sur une clé USB qui passe de bureau en bureau'], 'OneDrive, ce sont les fichiers d’une personne ; SharePoint, ceux d’une équipe. Si la personne part, les fichiers de l’équipe restent.'],
        ['« J’ai déposé un fichier dans un canal Teams. Où est-il stocké ? »', ['Dans le site SharePoint de l’équipe', 'Dans le OneDrive de chaque membre', 'Seulement dans le message du canal'], 'Chaque équipe Teams a un site SharePoint. Les fichiers envoyés dans une conversation privée vont, eux, dans le OneDrive de l’expéditeur.'],
        ['« J’ai supprimé un fichier important de mon OneDrive hier. »', ['Le récupérer dans la corbeille de OneDrive, en ligne', 'Il est perdu : il faut refaire le travail', 'Redémarrer l’ordinateur pour qu’il revienne'], 'Un fichier supprimé passe par la corbeille de OneDrive (ou du site SharePoint) et peut être restauré pendant un certain temps.'],
        ['« Un collègue a écrasé ma version du rapport. »', ['Restaurer une version précédente avec l’historique des versions', 'Lui demander de tout retaper de mémoire', 'Supprimer le fichier et en créer un nouveau'], 'OneDrive et SharePoint gardent les versions : clic droit, « Historique des versions », puis « Restaurer ».'],
        ['« Je dois envoyer un fichier de 200 Mo à un partenaire. »', ['Partager un lien OneDrive, si le partage externe est autorisé', 'Le couper en morceaux et envoyer dix e-mails', 'Le déposer sur un site de transfert trouvé en ligne'], 'Un lien de partage évite les pièces jointes trop lourdes et garde le contrôle : on choisit les droits et on peut retirer l’accès.']
      ],
      pickMfaT: 'Double authentification', pickMfaD: '8 appels d’usagers bloqués ou inquiets : aidez-les sans jamais affaiblir la sécurité.',
      mfAsk: 'Que faites-vous ?',
      mfItems: [
        ['« J’ai un nouveau téléphone, l’ancien marche encore. »', ['Ajouter le nouveau téléphone tant que l’ancien fonctionne, puis tester', 'Réinitialiser sa double authentification sans rien vérifier', 'Lui conseiller de désactiver la double authentification'], 'Tant que l’ancien téléphone marche, l’usager valide lui-même la nouvelle méthode : c’est le plus simple et le plus sûr.'],
        ['« J’ai perdu mon téléphone, je ne peux plus me connecter. »', ['Vérifier son identité, puis réinitialiser selon la procédure', 'Réinitialiser tout de suite : il a l’air sincère', 'Envoyer un code à l’adresse e-mail qu’il donne'], 'Un pirate peut se faire passer pour un usager : on vérifie l’identité avec la procédure maison avant toute réinitialisation.'],
        ['« Je reçois des demandes de validation alors que je ne me connecte pas. »', ['Tout refuser, changer le mot de passe et prévenir la sécurité', 'Accepter une fois pour que les notifications s’arrêtent', 'Couper les notifications de l’application'], 'Quelqu’un connaît sans doute son mot de passe et espère une validation par lassitude. On refuse, on change le mot de passe et on alerte.'],
        ['« Le code de l’application est refusé à chaque fois. »', ['Vérifier que l’heure du téléphone se règle automatiquement', 'Lui faire désinstaller l’application tout de suite', 'Lui dire d’attendre demain et de réessayer'], 'Les codes à 6 chiffres changent toutes les 30 secondes : une heure décalée les rend faux. Désinstaller l’application ferait perdre les comptes enregistrés.'],
        ['« Je suis à l’étranger, sans données mobiles. »', ['Utiliser le code affiché dans l’application : il marche sans réseau', 'Désactiver la double authentification pendant le voyage', 'Lui dicter un code de secours sans vérifier qui appelle'], 'Les codes temporaires sont calculés par le téléphone lui-même : ils fonctionnent même sans réseau.'],
        ['« Quelqu’un de l’assistance m’a appelé pour me demander mon code. »', ['Dire qu’on ne demande jamais de code et signaler l’appel', 'Répondre que c’est normal, pour une vérification', 'Lui conseiller de rappeler ce collègue pour vérifier'], 'Un code de validation ne se donne à personne. C’est une arnaque classique : on prévient la sécurité.'],
        ['« C’est trop pénible, enlevez-moi la double authentification. »', ['Expliquer qu’elle protège son compte et l’aider à l’utiliser plus simplement', 'La désactiver pour lui, juste cette fois', 'Lui répondre que ce n’est pas votre problème'], 'On ne contourne pas une règle de sécurité : on explique à quoi elle sert et on aide l’usager à l’utiliser sans gêne.'],
        ['« Je découvre la double authentification et je n’y comprends rien. »', ['L’accompagner pas à pas et lui envoyer la fiche explicative', 'Lui dire de chercher sur Internet', 'Configurer son compte à sa place avec son mot de passe'], 'On guide l’usager pour qu’il soit autonome la prochaine fois, sans jamais utiliser son mot de passe. Une fiche claire évite d’autres appels.']
      ],
      pickIvT: 'Questions d’entretien technique', pickIvD: 'De vraies questions d’entretien de technicien : choisissez la meilleure réponse et retenez la formulation.',
      ivAsk: 'Quelle est la meilleure réponse ?', ivTag: (n, t) => `Question ${n}/${t}`, ivNext: 'Question suivante',
      ivItems: [
        ['Quelle est la différence entre le DNS et le DHCP ?', ['Le DNS traduit un nom en adresse IP ; le DHCP donne automatiquement une adresse IP aux appareils', 'Le DNS donne les adresses IP aux appareils ; le DHCP traduit les noms en adresses IP', 'Ce sont deux noms du même service, qui gère le réseau local de l’entreprise'], 'À dire : le DNS, c’est l’annuaire du réseau (un nom → une adresse IP). Le DHCP distribue la configuration réseau : adresse IP, masque, passerelle et serveurs DNS, pour une durée limitée (le bail).'],
        ['Un ordinateur inconnu est branché sur le réseau. Que faites-vous ?', ['Je ne l’éteins pas et je n’y touche pas, je préviens la sécurité et mon responsable, je l’isole sur consigne, puis je note tout', 'Je l’allume pour voir ce qu’il contient, puis je décide seul de la suite à donner', 'Je le laisse branché : s’il est sur le réseau, quelqu’un a forcément dû l’autoriser'], 'À dire : c’est peut-être une intrusion. Je préserve les traces, j’alerte tout de suite, j’isole le poste (câble ou port du switch) selon les consignes et je retrouve son adresse dans les baux DHCP ou sur le switch. Sur un site sensible, aucune photo sans autorisation.'],
        ['C’est quoi un Active Directory ?', ['L’annuaire central : comptes, groupes, ordinateurs et droits, avec une seule connexion pour tout', 'La messagerie de Microsoft qui gère les adresses e-mail des utilisateurs', 'Le dossier partagé du serveur où l’on range les documents communs'], 'À dire : c’est l’annuaire de Microsoft. Il centralise les comptes, les groupes, les ordinateurs et les droits, authentifie les connexions (contrôleurs de domaine) et permet d’appliquer des GPO.'],
        ['C’est quoi une GPO ? Donnez un exemple.', ['Une règle appliquée automatiquement aux postes ou aux comptes d’une OU, comme un lecteur réseau ou le verrouillage de l’écran', 'Un groupe d’utilisateurs qui partagent le même mot de passe et les mêmes dossiers', 'Un antivirus installé sur les serveurs pour protéger l’Active Directory'], 'À dire : une stratégie de groupe s’applique à une unité d’organisation (OU) : imprimantes, lecteurs réseau, fond d’écran, règles de mot de passe… Je vérifie avec gpresult /r et je force avec gpupdate /force.'],
        ['C’est quoi un VPN ?', ['Un tunnel chiffré entre l’appareil et le réseau de l’entreprise, pour travailler à distance en sécurité', 'Un Wi-Fi plus rapide réservé aux bureaux et aux salles de réunion', 'Un antivirus qui bloque les sites dangereux sur les postes'], 'À dire : le VPN crée un tunnel chiffré au-dessus d’Internet. À distance, l’usager accède aux ressources internes (partages, applications) comme au bureau, sans que ses échanges puissent être lus.'],
        ['C’est quoi la double authentification ?', ['Prouver son identité avec deux éléments différents : ce que je sais et ce que j’ai', 'Taper deux fois son mot de passe pour éviter les fautes de frappe', 'Avoir deux comptes séparés : un personnel et un professionnel'], 'À dire : un mot de passe (ce que je sais) plus un téléphone, une application ou une clé (ce que j’ai), voire une empreinte (ce que je suis). Un mot de passe volé ne suffit plus.'],
        ['Quelle différence entre un incident et une demande ?', ['Un incident, un service existant est cassé ; une demande, on ajoute ou on modifie l’existant', 'Un incident est toujours urgent ; une demande ne l’est jamais', 'Un incident vient d’un VIP ; une demande vient des autres utilisateurs'], 'À dire : l’incident est une rupture ou une dégradation d’un service qui marchait ; la demande est un ajout ou une modification (logiciel, accès, matériel). Une demande peut tout de même être urgente.'],
        ['C’est quoi un VLAN ?', ['Un réseau virtuel qui sépare des appareils branchés sur les mêmes switchs', 'Un câble réseau plus rapide, réservé aux serveurs', 'Un logiciel qui surveille la bande passante du réseau'], 'À dire : les VLAN séparent logiquement le réseau (postes, téléphonie, invités, serveurs) sur le même matériel. C’est plus sûr et plus clair ; pour passer d’un VLAN à l’autre, il faut un routeur ou un switch de niveau 3.'],
        ['Comment masterisez-vous un poste ?', ['Je déploie une image de référence par le réseau (PXE avec MECM ou WDS) ou par clé, puis je vérifie', 'Je copie le disque d’un collègue sur le nouveau poste, puis je le renomme', 'J’installe Windows à la main et je laisse l’utilisateur finir'], 'À dire : une image de référence déployée par le réseau (démarrage PXE, MECM/SCCM ou WDS) ou par clé USB, puis les applications, l’ajout au domaine et une vérification. Aujourd’hui, Windows Autopilot avec Intune permet aussi de préparer un poste neuf sans image.'],
        ['C’est quoi l’enrôlement d’un appareil ?', ['L’inscrire dans l’outil de gestion (Intune, Jamf…) pour lui appliquer réglages, applications et sécurité', 'Créer un compte personnel pour l’utilisateur sur la boutique d’applications', 'Charger la batterie et mettre à jour l’appareil avant de le livrer'], 'À dire : une fois enrôlé, l’appareil reçoit automatiquement sa configuration et ses applications, et on peut le bloquer ou l’effacer à distance s’il est perdu.'],
        ['Où conservez-vous les mots de passe ?', ['Dans un gestionnaire de mots de passe validé par l’entreprise, protégé par un mot de passe maître solide', 'Dans un fichier Excel protégé sur le bureau, pour les retrouver vite', 'Dans le navigateur de mon ordinateur personnel, qui les retient tout seul'], 'À dire : un coffre-fort chiffré (par exemple KeePass ou l’outil choisi par l’entreprise), un mot de passe différent par compte et la double authentification quand elle existe.'],
        ['Quelle est une bonne stratégie de sauvegarde ?', ['La règle 3-2-1 : 3 copies, sur 2 supports différents, dont 1 hors site, et des restaurations testées', 'Une copie sur un disque externe branché en permanence au serveur', 'Une synchronisation OneDrive, qui suffit comme sauvegarde'], 'À dire : 3 copies des données, sur 2 supports différents, dont 1 hors site (ou hors ligne, contre les rançongiciels). Une sauvegarde ne vaut que si l’on a testé la restauration.'],
        ['Un utilisateur veut que vous installiez un logiciel interdit. Que faites-vous ?', ['Je refuse poliment, j’explique pourquoi et je propose l’outil autorisé', 'Je l’installe, mais seulement pour cette fois', 'Je refuse, sans perdre de temps à expliquer'], 'À dire : la règle protège tout le monde. J’écoute le besoin réel et je propose l’outil autorisé (par exemple le partage d’écran de Teams à la place d’un logiciel de prise en main interdit).'],
        ['Deux enseignants appellent en même temps : vidéoprojecteur en panne au début du cours.', ['Je vais d’abord au cours qui commence, je préviens l’autre de mon arrivée et je cherche une cause commune', 'Je traite les appels dans l’ordre d’arrivée, sans prévenir personne', 'Je demande aux deux enseignants de reporter leur cours'], 'À dire : je priorise selon l’urgence, j’informe chacun du délai, et deux pannes identiques au même moment peuvent avoir une cause commune (réseau, mise à jour, coupure).']
      ],
      tbHelp: [['outils', 'boîte à outils : réponses types, tri, fiches, commandes'], ['incident', 'mise en situation : incident ou demande ?'], ['onedrive', 'mise en situation : OneDrive, SharePoint et Teams'], ['mfa', 'mise en situation : double authentification'], ['technique', 'mise en situation : questions d’entretien technique']]
    },
    en: {
      tbBtn: 'Toolbox', tbTitle: 'IT technician’s toolbox',
      tbSub: 'Reply templates, ticket triage, user guides and handy commands. Everything also works offline.',
      tbTabs: ['Reply templates', 'Incident or request', 'User guides', 'Commands'], tbCopy: 'Copy',
      tbFill: 'Copy the reply, then replace the [brackets] before sending it.',
      tbTpl: [
        ['Acknowledgement', 'Hello [First name],\n\nWe have received your request, logged as ticket [number]. I am handling it and will get back to you [today / tomorrow morning].\n\nKind regards,\n[Your first name], IT support'],
        ['Asking for details', 'Hello [First name],\n\nTo handle your request as quickly as possible, could you tell me:\n– what is not working, with the error message (a screenshot is enough);\n– since when;\n– on which device;\n– whether colleagues have the same problem.\n\nKind regards,\n[Your first name], IT support'],
        ['Problem solved', 'Hello [First name],\n\nThe problem is solved: [what was done, in one sentence].\nCould you check on your side? Without a reply, the ticket will be closed on [date]. It can be reopened if the problem comes back.\n\nKind regards,\n[Your first name], IT support'],
        ['Handover to another team', 'Hello [First name],\n\nYour request needs [the team concerned]. I have passed your ticket on with the checks already done, so you will not have to explain everything again. They will contact you directly.\n\nKind regards,\n[Your first name], IT support'],
        ['Follow-up without reply', 'Hello [First name],\n\nI am following up on your request [number]. If I do not hear from you, I will consider the problem solved and close the ticket on [date]. Simply reply to this message to reopen it.\n\nKind regards,\n[Your first name], IT support'],
        ['Major outage in progress', 'Hello,\n\nAn incident is currently affecting [the service concerned]. Our teams are working to restore it as quickly as possible. There is no need to open a new ticket: we will let you know as soon as it is back to normal.\n\nThank you for your patience,\nIT support']
      ],
      tbKindDef: 'Incident: a service that worked is broken or degraded. Request: something is added or changed. A request can also be urgent.',
      tbKindQ: [
        ['Is a service that worked broken or degraded?', ['Yes', 'No, something needs to be added or changed']],
        ['Impact: how many people are affected?', ['High: several people or a whole department', 'Low: one person, or there is a workaround']],
        ['Urgency: how long can it wait?', ['Urgent: it is blocking, or the deadline is close', 'Not urgent: work can carry on']]
      ],
      tbKindWait: 'Answer the three questions to get the type and the priority.',
      tbAdvice: ['Handle it right away, alert your manager and inform the affected users.', 'Handle it within the day and give the user a timeframe.', 'Schedule it, then tell the user when it will be done.'],
      tbLvl: [['high', 'low'], ['urgent', 'not urgent']],
      tbSum: (ty, im, ur, pr) => `Type: ${ty} · Impact: ${im} · Urgency: ${ur} · Priority: ${pr}`, tbAgain: 'New ticket',
      tbSheets: [
        ['OneDrive: files on demand', 'Your OneDrive files can stay online so they do not fill up the disk. The icon next to each file shows where it is.', [
          '☁️ Cloud: the file is online only. It takes no space, but you need the Internet to open it.',
          '✅ Green tick on white: the file was downloaded when you opened it. It opens without the Internet.',
          '🟢 Solid green circle: “Always keep on this device”. The file stays on the computer.',
          'To work offline: right-click the folder, then “Always keep on this device”.',
          'To free up space: right-click, then “Free up space”. The file stays in OneDrive.']],
        ['OneDrive, SharePoint or Teams?', 'Three tools, three uses.', [
          'OneDrive: your own work files, shared case by case.',
          'SharePoint: the files of a department or a project, for the whole team.',
          'Teams: for working together. The files of a channel are stored in the team’s SharePoint site.',
          'To share, send a link rather than an attachment: everyone works on the same version.',
          'Deleted a file by mistake? Look in the OneDrive or SharePoint site recycle bin.']],
        ['Two-factor authentication', 'It protects your account, even if your password is stolen.', [
          'Before changing phones, keep the old one: you need it to approve the new one.',
          'Add the new phone in your account’s security settings, then test it.',
          'Lost your phone? Contact IT support: your identity will be checked before any reset.',
          'An approval request you did not make? Deny it and tell IT support.',
          'Never share a verification code, not even with IT support.']],
        ['Passwords and your workstation', 'A few simple habits protect your accounts.', [
          'A long password beats a complicated one: use several unrelated words.',
          'Use a different password for each account, kept in a password manager.',
          'Nobody will ever ask for your password, not even IT support.',
          'Lock your screen whenever you leave: Windows key + L, or Control + Command + Q on a Mac.',
          'In doubt (suspicious link, fake site)? Change your password and tell IT support.']]
      ],
      tbCmdG: ['Windows (command prompt)', 'PowerShell', 'macOS (Terminal)'],
      tbCmdD: ['IP address, gateway, DNS servers and MAC address of the computer', 'Clear the DNS cache', 'Check whether a machine responds', 'See the network path to a machine',
        'Check that a name returns the right IP address', 'See the GPOs applied to the computer and the user', 'Apply the GPOs again right away', 'See the groups of the signed-in account',
        'Check and repair system files (as administrator)', 'Test a specific port (443: HTTPS)', 'Account locked? Password changed when?', 'List locked accounts',
        'Unlock an account (identity checked)', 'Restart the print service', 'Computer name, system and version', 'macOS version', 'IP address (en0: often Wi-Fi)',
        'Clear the DNS cache', 'List available updates', 'Battery status'],
      tbCmdNote: 'Replace srv01 and jdupont with the real names. Active Directory commands require the RSAT tools and sufficient rights.',
      xgTag: (n, t) => `Situation ${n}/${t}`, xgNext: 'Next situation', xgEnd: 'See the result',
      xgGood: '✓ Right answer.', xgBad: '✗ That’s not the right answer.', xgRetry: 'Try another answer.',
      xgDoneTitle: (ok, n) => `${ok}/${n} right answers on the first try`, xgDoneMsg: (s, m) => `Score: ${s}/${m} points.`,
      pickKindT: 'Incident or request?', pickKindD: '8 tickets to sort: is a service broken, or does something need to be added?',
      kdAsk: 'Incident or request?', kdOpts: ['Incident', 'Request'],
      kdItems: [
        ['“Since this morning, Outlook closes as soon as I open it.”', 0, 'Outlook used to work and no longer does: an existing service is broken.'],
        ['“Could you install photo editing software on my computer?”', 1, 'Nothing is broken: software is being added to what exists.'],
        ['“The 2nd-floor printer shows a paper jam and nothing comes out.”', 0, 'Printing used to work and no longer does: it is an incident.'],
        ['“An intern starts on Monday: she needs an account and a computer.”', 1, 'It is an addition to what exists. A request can be urgent: she starts on Monday.'],
        ['“I have had no Wi-Fi since yesterday’s update.”', 0, 'The connection worked before the update: an existing service is broken.'],
        ['“I would like access to the accounting department’s shared folder.”', 1, 'New access changes what exists. The folder owner must also approve it.'],
        ['“The intranet has been very slow for the whole department since 10 a.m.”', 0, 'A degraded service, even if it still works, is an incident.'],
        ['“I would like a second screen.”', 1, 'It is a request for extra equipment: nothing is broken.']
      ],
      pickCloudT: 'OneDrive, SharePoint and Teams', pickCloudD: '8 user questions about their files: where to store them, how to keep them, how to share them.',
      cdAsk: 'What do you answer?',
      cdItems: [
        ['“My OneDrive files have a little cloud. Where did they go?”', ['They are online: a double-click opens them, with the Internet', 'They are lost: they must be restored from a backup', 'They are about to be deleted: copy them somewhere quickly'], 'The cloud means “online only”: the file takes no space and downloads when opened.'],
        ['“I am travelling without the Internet and I want my files.”', ['Right-click the folder: “Always keep on this device”', 'Right-click the folder: “Free up space” before leaving', 'Send all the files to a personal mailbox'], 'The solid green circle confirms the files stay on the computer. “Free up space” does the opposite, and work files never go to a personal mailbox.'],
        ['“My disk is full because of OneDrive.”', ['“Free up space” on folders that are rarely used', 'Delete files in OneDrive to make room', 'Stop syncing and copy everything to the desktop'], 'The files stay online and no longer take space. Deleting a file from the OneDrive folder also deletes it online.'],
        ['“The whole team works on the same documents. Where do I store them?”', ['In the department’s SharePoint site or Teams team', 'In the OneDrive of the person who created them', 'On a USB stick passed from desk to desk'], 'OneDrive holds one person’s files; SharePoint holds a team’s. If the person leaves, the team’s files stay.'],
        ['“I put a file in a Teams channel. Where is it stored?”', ['In the team’s SharePoint site', 'In each member’s OneDrive', 'Only in the channel message'], 'Every Teams team has a SharePoint site. Files sent in a private chat go to the sender’s OneDrive instead.'],
        ['“I deleted an important file from my OneDrive yesterday.”', ['Restore it from the OneDrive recycle bin, online', 'It is lost: the work must be redone', 'Restart the computer so that it comes back'], 'A deleted file goes to the OneDrive (or SharePoint site) recycle bin and can be restored for a while.'],
        ['“A colleague overwrote my version of the report.”', ['Restore an earlier version from the version history', 'Ask them to retype everything from memory', 'Delete the file and create a new one'], 'OneDrive and SharePoint keep versions: right-click, “Version history”, then “Restore”.'],
        ['“I need to send a 200 MB file to a partner.”', ['Share a OneDrive link, if external sharing is allowed', 'Split it into pieces and send ten emails', 'Upload it to a transfer site found online'], 'A sharing link avoids oversized attachments and keeps control: you choose the rights and can remove access.']
      ],
      pickMfaT: 'Two-factor authentication', pickMfaD: '8 calls from blocked or worried users: help them without ever weakening security.',
      mfAsk: 'What do you do?',
      mfItems: [
        ['“I have a new phone; the old one still works.”', ['Add the new phone while the old one works, then test it', 'Reset their two-factor authentication without checking anything', 'Advise them to turn two-factor authentication off'], 'As long as the old phone works, the user approves the new method themselves: it is the simplest and safest way.'],
        ['“I lost my phone and cannot sign in.”', ['Check their identity, then reset it following the procedure', 'Reset it right away: they sound sincere', 'Send a code to the email address they give'], 'An attacker can pose as a user: identity is checked with the in-house procedure before any reset.'],
        ['“I get approval requests when I am not signing in.”', ['Deny them all, change the password and alert security', 'Approve one so the notifications stop', 'Turn off the app’s notifications'], 'Someone probably knows the password and hopes for an approval out of fatigue. Deny, change the password and raise the alert.'],
        ['“The app’s code is rejected every time.”', ['Check that the phone’s time is set automatically', 'Have them uninstall the app right away', 'Tell them to wait until tomorrow and try again'], 'The 6-digit codes change every 30 seconds: a phone clock that is off makes them wrong. Uninstalling the app would lose the saved accounts.'],
        ['“I am abroad with no mobile data.”', ['Use the code shown in the app: it works offline', 'Turn off two-factor authentication during the trip', 'Read them a backup code without checking who is calling'], 'Temporary codes are calculated by the phone itself: they work even without a network.'],
        ['“Someone from IT support called me and asked for my code.”', ['Say that a code is never requested and report the call', 'Reply that it is normal, for a check', 'Advise them to call that colleague back to check'], 'A verification code is given to nobody. It is a classic scam: alert security.'],
        ['“It is too much hassle, remove two-factor authentication.”', ['Explain that it protects their account and help them use it more easily', 'Turn it off for them, just this once', 'Reply that it is not your problem'], 'A security rule is never bypassed: explain what it is for and help the user use it painlessly.'],
        ['“Two-factor authentication is new to me and I don’t understand it.”', ['Guide them step by step and send them the user guide', 'Tell them to search the Internet', 'Set up their account for them with their password'], 'Guide users so they can manage on their own next time, without ever using their password. A clear guide prevents further calls.']
      ],
      pickIvT: 'Technical interview questions', pickIvD: 'Real questions from IT technician interviews: pick the best answer and remember how to phrase it.',
      ivAsk: 'What is the best answer?', ivTag: (n, t) => `Question ${n}/${t}`, ivNext: 'Next question',
      ivItems: [
        ['What is the difference between DNS and DHCP?', ['DNS turns a name into an IP address; DHCP automatically gives devices an IP address', 'DNS gives devices their IP addresses; DHCP turns names into IP addresses', 'They are two names for the same service that runs the local network'], 'Say: DNS is the network’s directory (a name → an IP address). DHCP hands out the network settings: IP address, mask, gateway and DNS servers, for a limited time (the lease).'],
        ['An unknown computer is plugged into the network. What do you do?', ['I don’t switch it off or touch it, I alert security and my manager, isolate it when told to, then note everything', 'I switch it on to see what is on it, then decide on my own what to do next', 'I leave it plugged in: if it is on the network, someone must have authorised it'], 'Say: it may be an intrusion. I preserve the evidence, raise the alert at once, isolate it (cable or switch port) as instructed and find its address in the DHCP leases or on the switch. On a sensitive site, no photos without permission.'],
        ['What is Active Directory?', ['The central directory: accounts, groups, computers and rights, with one sign-in for everything', 'Microsoft’s email service that manages users’ email addresses', 'The shared folder on the server where common documents are stored'], 'Say: it is Microsoft’s directory service. It centralises accounts, groups, computers and rights, authenticates sign-ins (domain controllers) and lets you apply GPOs.'],
        ['What is a GPO? Give an example.', ['A rule applied automatically to the computers or accounts in an OU, such as a network drive or screen locking', 'A group of users who share the same password and the same folders', 'Antivirus software installed on the servers to protect Active Directory'], 'Say: a Group Policy Object applies to an organisational unit (OU): printers, network drives, wallpaper, password rules… I check with gpresult /r and force it with gpupdate /force.'],
        ['What is a VPN?', ['An encrypted tunnel between the device and the company network, to work remotely and securely', 'A faster Wi-Fi network reserved for offices and meeting rooms', 'Antivirus software that blocks dangerous websites on computers'], 'Say: a VPN creates an encrypted tunnel over the Internet. Remotely, the user reaches internal resources (shares, applications) as if in the office, and nobody can read the traffic.'],
        ['What is two-factor authentication?', ['Proving your identity with two different things: something I know and something I have', 'Typing your password twice to avoid typing mistakes', 'Having two separate accounts: a personal one and a work one'], 'Say: a password (something I know) plus a phone, an app or a key (something I have), or even a fingerprint (something I am). A stolen password is no longer enough.'],
        ['What is the difference between an incident and a request?', ['An incident: an existing service is broken; a request: something is added or changed', 'An incident is always urgent; a request never is', 'An incident comes from a VIP; a request comes from other users'], 'Say: an incident is a break or degradation of a service that worked; a request is an addition or change (software, access, equipment). A request can still be urgent.'],
        ['What is a VLAN?', ['A virtual network that separates devices plugged into the same switches', 'A faster network cable reserved for servers', 'Software that monitors the network’s bandwidth'], 'Say: VLANs separate the network logically (computers, phones, guests, servers) on the same hardware. It is safer and clearer; moving between VLANs requires a router or a layer 3 switch.'],
        ['How do you image a computer?', ['I deploy a reference image over the network (PXE with MECM or WDS) or from a USB key, then I check', 'I copy a colleague’s disk onto the new computer, then rename it', 'I install Windows by hand and let the user finish'], 'Say: a reference image deployed over the network (PXE boot, MECM/SCCM or WDS) or from a USB key, then applications, domain join and a check. Today Windows Autopilot with Intune can also prepare a new computer without an image.'],
        ['What is device enrolment?', ['Registering the device in the management tool (Intune, Jamf…) so it gets its settings, apps and security', 'Creating a personal app store account for the user', 'Charging the battery and updating the device before handing it over'], 'Say: once enrolled, the device automatically receives its configuration and apps, and it can be locked or wiped remotely if it is lost.'],
        ['Where do you keep passwords?', ['In a password manager approved by the company, protected by a strong master password', 'In a protected Excel file on the desktop, to find them quickly', 'In the browser of my personal computer, which remembers them'], 'Say: an encrypted vault (for example KeePass or the tool chosen by the company), a different password for each account and two-factor authentication wherever it exists.'],
        ['What is a good backup strategy?', ['The 3-2-1 rule: 3 copies, on 2 different media, 1 of them off site, and tested restores', 'One copy on an external drive permanently plugged into the server', 'OneDrive syncing, which is enough as a backup'], 'Say: 3 copies of the data, on 2 different media, 1 of them off site (or offline, against ransomware). A backup is only worth something if the restore has been tested.'],
        ['A user wants you to install forbidden software. What do you do?', ['I politely refuse, explain why and offer the approved tool', 'I install it, but only this once', 'I refuse, without wasting time explaining'], 'Say: the rule protects everyone. I listen to the real need and offer the approved tool (for example Teams screen sharing instead of a forbidden remote-control program).'],
        ['Two teachers call at the same time: projector down at the start of class.', ['I go first to the class that is starting, tell the other when I will arrive and look for a common cause', 'I handle the calls in the order they came in, without telling anyone', 'I ask both teachers to postpone their class'], 'Say: I prioritise by urgency, tell everyone how long it will take, and two identical failures at the same time may share a cause (network, update, power cut).']
      ],
      tbHelp: [['outils', 'toolbox: reply templates, triage, guides, commands'], ['incident', 'scenario: incident or request?'], ['onedrive', 'scenario: OneDrive, SharePoint and Teams'], ['mfa', 'scenario: two-factor authentication'], ['technique', 'scenario: technical interview questions']]
    },
    'zh-Hans': {
      tbBtn: '工具箱', tbTitle: '技术员工具箱',
      tbSub: '回复模板、工单分类、用户说明和常用命令。离线也能使用。',
      tbTabs: ['回复模板', '事件还是请求', '用户说明', '命令'], tbCopy: '复制',
      tbFill: '复制回复后，先替换 [方括号] 里的内容再发送。',
      tbTpl: [
        ['确认收到', '[名字]，您好：\n\n我们已收到您的请求，工单编号为 [编号]。我正在处理，将于 [今天 / 明天上午] 回复您。\n\n此致\n[您的名字]，IT 支持'],
        ['请求补充信息', '[名字]，您好：\n\n为了尽快处理您的请求，请告诉我：\n– 具体哪里不正常，以及错误提示（截图即可）；\n– 从什么时候开始；\n– 在哪台设备上；\n– 同事是否也有同样的问题。\n\n此致\n[您的名字]，IT 支持'],
        ['问题已解决', '[名字]，您好：\n\n问题已解决：[一句话说明处理方法]。\n请您确认一下。如未收到回复，工单将于 [日期] 关闭。如问题再次出现，可重新打开。\n\n此致\n[您的名字]，IT 支持'],
        ['转交其他团队', '[名字]，您好：\n\n您的请求需要 [相关团队] 处理。我已将工单连同已做的检查一并转交，您无需重新说明。他们会直接联系您。\n\n此致\n[您的名字]，IT 支持'],
        ['无回复跟进', '[名字]，您好：\n\n关于您的请求 [编号]，我来跟进一下。如未收到您的消息，我将视为问题已解决，并于 [日期] 关闭工单。回复本邮件即可重新打开。\n\n此致\n[您的名字]，IT 支持'],
        ['正在发生大范围故障', '您好：\n\n[相关服务] 目前出现故障，我们的团队正在全力恢复。无需新建工单：恢复正常后我们会第一时间通知您。\n\n感谢您的耐心\nIT 支持']
      ],
      tbKindDef: '事件：原本正常的服务坏了或变差了。请求：需要新增或修改某样东西。请求也可能很紧急。',
      tbKindQ: [
        ['原本正常的服务坏了或变差了吗？', ['是', '不是，需要新增或修改某样东西']],
        ['影响：有多少人受影响？', ['大：多人或整个部门', '小：一个人，或有替代办法']],
        ['紧急程度：能等多久？', ['紧急：工作受阻，或期限临近', '不紧急：工作可以继续']]
      ],
      tbKindWait: '回答这三个问题，即可得到类型和优先级。',
      tbAdvice: ['立即处理，通知主管并告知受影响的用户。', '当天处理，并告诉用户预计时间。', '安排计划，再告知用户处理时间。'],
      tbLvl: [['大', '小'], ['紧急', '不紧急']],
      tbSum: (ty, im, ur, pr) => `类型：${ty} · 影响：${im} · 紧急程度：${ur} · 优先级：${pr}`, tbAgain: '新工单',
      tbSheets: [
        ['OneDrive：按需文件', 'OneDrive 文件可以只保存在云端，不占用硬盘空间。每个文件旁的图标表示它在哪里。', [
          '☁️ 云朵：文件只在云端，不占空间，但需要联网才能打开。',
          '✅ 白底绿勾：打开时已下载，没有网络也能打开。',
          '🟢 实心绿圈：已选择“始终保留在此设备上”，文件一直保存在电脑上。',
          '离线工作：右键单击文件夹，选择“始终保留在此设备上”。',
          '释放空间：右键单击，选择“释放空间”，文件仍保留在 OneDrive 中。']],
        ['OneDrive、SharePoint 还是 Teams？', '三个工具，三种用途。', [
          'OneDrive：您个人的工作文件，可按需共享。',
          'SharePoint：部门或项目的文件，供整个团队使用。',
          'Teams：用于团队协作。频道里的文件存放在团队的 SharePoint 网站中。',
          '共享时请发送链接而不是附件：大家都在同一个版本上工作。',
          '误删了文件？请查看 OneDrive 或 SharePoint 网站的回收站。']],
        ['双重验证', '即使密码被盗，它也能保护您的账户。', [
          '换手机前请保留旧手机：需要用它来确认新手机。',
          '在账户的安全设置中添加新手机，然后测试一下。',
          '手机丢了？请联系 IT 支持：重置前会先核实您的身份。',
          '收到并非您本人发起的验证请求？请拒绝并通知 IT 支持。',
          '验证码绝不能告诉任何人，包括 IT 支持。']],
        ['密码与工作电脑', '几个简单的习惯就能保护您的账户。', [
          '长密码胜过复杂密码：用几个互不相关的词组成。',
          '每个账户使用不同的密码，交给密码管理器记住。',
          '任何人都不会向您索要密码，IT 支持也不会。',
          '离开座位就锁屏：Windows 键 + L，Mac 上按 Control + Command + Q。',
          '有疑虑（可疑链接、假网站）？请修改密码并通知 IT 支持。']]
      ],
      tbCmdG: ['Windows（命令提示符）', 'PowerShell', 'macOS（终端）'],
      tbCmdD: ['电脑的 IP 地址、网关、DNS 服务器和 MAC 地址', '清除 DNS 缓存', '测试某台机器是否响应', '查看到某台机器的网络路径', '检查名称是否解析到正确的 IP 地址',
        '查看应用到电脑和用户的组策略（GPO）', '立即重新应用组策略', '查看当前账户所属的组', '检查并修复系统文件（需管理员权限）', '测试指定端口（443：HTTPS）',
        '账户被锁定了吗？密码何时修改过？', '列出被锁定的账户', '解锁账户（已核实身份）', '重启打印服务', '电脑名称、系统及版本', 'macOS 版本', 'IP 地址（en0 通常是 Wi-Fi）',
        '清除 DNS 缓存', '列出可用更新', '电池状态'],
      tbCmdNote: '请把 srv01 和 jdupont 换成实际名称。Active Directory 命令需要 RSAT 工具和足够的权限。',
      xgTag: (n, t) => `情境 ${n}/${t}`, xgNext: '下一个情境', xgEnd: '查看结果',
      xgGood: '✓ 回答正确。', xgBad: '✗ 这不是正确答案。', xgRetry: '再试试其他答案。',
      xgDoneTitle: (ok, n) => `一次答对 ${ok}/${n}`, xgDoneMsg: (s, m) => `得分：${s}/${m}。`,
      pickKindT: '事件还是请求？', pickKindD: '分类 8 张工单：是服务坏了，还是需要新增东西？',
      kdAsk: '事件还是请求？', kdOpts: ['事件', '请求'],
      kdItems: [
        ['“从今天早上开始，Outlook 一打开就关闭。”', 0, 'Outlook 原本正常，现在不能用了：现有服务坏了。'],
        ['“能在我的电脑上安装一个修图软件吗？”', 1, '没有东西坏了：只是在现有基础上新增软件。'],
        ['“二楼的打印机显示卡纸，什么都打不出来。”', 0, '打印原本正常，现在不行了：这是事件。'],
        ['“一位实习生周一入职：需要账户和电脑。”', 1, '这是对现有内容的新增。请求也可能紧急：她周一就到。'],
        ['“昨天更新后我就连不上 Wi-Fi 了。”', 0, '更新前连接正常：现有服务坏了。'],
        ['“我想访问财务部的共享文件夹。”', 1, '新增权限是对现有内容的修改，还需要文件夹负责人同意。'],
        ['“从 10 点起，整个部门访问内网都非常慢。”', 0, '服务变差了，即使还能用，也属于事件。'],
        ['“我想要第二台显示器。”', 1, '这是申请额外的设备：没有东西坏了。']
      ],
      pickCloudT: 'OneDrive、SharePoint 和 Teams', pickCloudD: '用户关于文件的 8 个问题：存在哪里、如何保留、如何共享。',
      cdAsk: '您怎么回答？',
      cdItems: [
        ['“我的 OneDrive 文件上有个小云朵，文件去哪了？”', ['文件在云端：联网时双击即可打开', '文件丢了：需要从备份中恢复', '文件即将被删除：赶快复制到别处'], '云朵表示“仅在线”：文件不占空间，打开时才下载。'],
        ['“我要出差，没有网络，但需要我的文件。”', ['右键单击文件夹：“始终保留在此设备上”', '出发前右键单击文件夹：“释放空间”', '把所有文件发到个人邮箱'], '实心绿圈表示文件保留在电脑上。“释放空间”正好相反；工作文件绝不能发到个人邮箱。'],
        ['“OneDrive 把我的硬盘占满了。”', ['对不常用的文件夹选择“释放空间”', '在 OneDrive 中删除文件腾出空间', '停止同步，把所有文件复制到桌面'], '文件仍在云端，不再占用空间。在 OneDrive 文件夹里删除文件，云端也会被删除。'],
        ['“整个团队都要编辑同样的文档，放在哪里？”', ['放在部门的 SharePoint 网站或 Teams 团队中', '放在创建者本人的 OneDrive 中', '放在 U 盘里，在各个办公室之间传递'], 'OneDrive 存放个人文件，SharePoint 存放团队文件。即使有人离职，团队文件也还在。'],
        ['“我在 Teams 频道里上传了文件，它存在哪里？”', ['存在团队的 SharePoint 网站中', '存在每位成员的 OneDrive 中', '只存在频道的消息里'], '每个 Teams 团队都有一个 SharePoint 网站。私聊中发送的文件则存放在发送者的 OneDrive 中。'],
        ['“我昨天把 OneDrive 里的一个重要文件删了。”', ['在网页版 OneDrive 的回收站中恢复', '文件没了：只能重做', '重启电脑，文件就会回来'], '删除的文件会进入 OneDrive（或 SharePoint 网站）的回收站，在一段时间内可以恢复。'],
        ['“同事覆盖了我写的报告版本。”', ['通过版本历史记录恢复之前的版本', '让同事凭记忆全部重打一遍', '删除文件，重新新建一个'], 'OneDrive 和 SharePoint 会保留版本：右键单击，选择“版本历史记录”，再点“还原”。'],
        ['“我要给合作伙伴发一个 200 MB 的文件。”', ['共享 OneDrive 链接（如允许外部共享）', '把文件切成几份，发十封邮件', '上传到网上随便找的传输网站'], '共享链接避免了过大的附件，还能掌控：可以设定权限，也可以收回访问。']
      ],
      pickMfaT: '双重验证', pickMfaD: '8 通用户来电，他们无法登录或感到担心：帮助他们，但绝不降低安全性。',
      mfAsk: '您怎么做？',
      mfItems: [
        ['“我换了新手机，旧手机还能用。”', ['趁旧手机还能用时添加新手机，然后测试', '不做任何核实就重置双重验证', '建议对方关闭双重验证'], '只要旧手机还能用，用户就能自己确认新的验证方式：这样最简单也最安全。'],
        ['“我手机丢了，登录不了。”', ['先核实身份，再按流程重置', '马上重置：对方听起来很真诚', '把验证码发到对方提供的邮箱'], '攻击者可能冒充用户：任何重置之前，都要按内部流程核实身份。'],
        ['“我没在登录，却一直收到验证请求。”', ['全部拒绝，修改密码并通知安全团队', '点一次“批准”，让通知停下来', '关闭验证应用的通知'], '很可能有人知道了密码，想让用户烦了而误点批准。应拒绝、改密码并上报。'],
        ['“应用里的验证码每次都被拒绝。”', ['检查手机时间是否设为自动', '让对方立刻卸载验证应用', '让对方等到明天再试'], '6 位验证码每 30 秒变一次：手机时间不准，验证码就会出错。卸载应用会丢失已保存的账户。'],
        ['“我在国外，没有移动数据。”', ['使用应用里显示的验证码：不联网也能用', '出行期间关闭双重验证', '不核实来电者就告诉对方备用码'], '临时验证码由手机自己计算：没有网络也能使用。'],
        ['“有个自称 IT 支持的人打电话问我要验证码。”', ['告诉对方 IT 从不索要验证码，并上报这通电话', '告诉对方这很正常，是例行核查', '建议对方回拨那位同事确认'], '验证码不能给任何人。这是典型的诈骗：要通知安全团队。'],
        ['“太麻烦了，把双重验证给我关掉。”', ['解释它能保护账户，并帮对方用得更轻松', '就这一次，帮对方关掉', '回答说这不关您的事'], '安全规则不能绕过：解释它的作用，并帮助用户轻松使用。'],
        ['“我第一次用双重验证，完全不懂。”', ['一步步指导，并发送说明文档', '让对方上网自己搜', '拿对方的密码替他设置'], '指导用户，让他下次能自己完成，绝不使用他的密码。一份清晰的说明可以减少来电。']
      ],
      pickIvT: '技术面试问题', pickIvD: 'IT 技术员面试中的真实问题：选出最佳答案，记住表达方式。',
      ivAsk: '哪个回答最好？', ivTag: (n, t) => `问题 ${n}/${t}`, ivNext: '下一题',
      ivItems: [
        ['DNS 和 DHCP 有什么区别？', ['DNS 把名称解析为 IP 地址；DHCP 自动为设备分配 IP 地址', 'DNS 为设备分配 IP 地址；DHCP 把名称解析为 IP 地址', '它们是同一个服务的两个名字，负责管理局域网'], '可以这样说：DNS 是网络的“通讯录”（名称 → IP 地址）。DHCP 分发网络配置：IP 地址、子网掩码、网关和 DNS 服务器，有一定期限（租约）。'],
        ['网络上接入了一台陌生电脑，您怎么做？', ['不关机也不碰它，通知安全团队和主管，按指示隔离，然后记录一切', '先开机看看里面有什么，再自己决定下一步怎么做', '不管它：既然接在网络上，肯定有人批准过'], '可以这样说：这可能是入侵。我会保留痕迹，立即上报，按指示隔离（拔网线或关闭交换机端口），并在 DHCP 租约或交换机上查找它的地址。在敏感场所，未经许可不拍照。'],
        ['什么是 Active Directory？', ['集中的目录：账户、组、电脑和权限，一次登录即可访问一切', '微软的邮件服务，用来管理用户的邮箱地址', '服务器上的共享文件夹，用来存放公共文档'], '可以这样说：它是微软的目录服务，集中管理账户、组、电脑和权限，验证登录（域控制器），还能应用组策略（GPO）。'],
        ['什么是 GPO？请举个例子。', ['自动应用到某个 OU 中电脑或账户的规则，比如映射网络驱动器或自动锁屏', '一组共用同一密码和同一文件夹的用户', '安装在服务器上、保护 Active Directory 的杀毒软件'], '可以这样说：组策略应用于组织单位（OU）：打印机、网络驱动器、桌面背景、密码规则……我用 gpresult /r 检查，用 gpupdate /force 强制更新。'],
        ['什么是 VPN？', ['设备与公司网络之间的加密隧道，用于安全地远程办公', '办公室和会议室专用的更快的 Wi-Fi 网络', '在电脑上拦截危险网站的杀毒软件'], '可以这样说：VPN 在互联网上建立一条加密隧道。远程时，用户可以像在办公室一样访问内部资源（共享文件夹、应用），通信内容无法被窃取。'],
        ['什么是双重验证？', ['用两种不同的东西证明身份：我知道的和我拥有的', '输入两次密码，避免打错字', '拥有两个独立账户：一个私人的，一个工作的'], '可以这样说：密码（我知道的）加上手机、应用或密钥（我拥有的），甚至指纹（我本身的特征）。密码被盗也不够登录。'],
        ['事件和请求有什么区别？', ['事件：现有服务坏了；请求：新增或修改现有内容', '事件总是紧急的；请求从来不紧急', '事件来自 VIP；请求来自其他用户'], '可以这样说：事件是原本正常的服务中断或变差；请求是新增或修改（软件、权限、设备）。请求也可能很紧急。'],
        ['什么是 VLAN？', ['虚拟网络，把接在同一批交换机上的设备逻辑隔离开', '服务器专用的更快的网线', '监控网络带宽的软件'], '可以这样说：VLAN 在同一套硬件上对网络做逻辑隔离（电脑、电话、访客、服务器），更安全也更清晰；不同 VLAN 之间通信需要路由器或三层交换机。'],
        ['您如何给电脑部署系统镜像？', ['通过网络（用 MECM 或 WDS 的 PXE）或 U 盘部署标准镜像，然后检查', '把同事的硬盘复制到新电脑上，再改个名字', '手动安装 Windows，剩下的让用户自己完成'], '可以这样说：通过网络（PXE 启动，MECM/SCCM 或 WDS）或 U 盘部署标准镜像，然后安装应用、加入域并检查。现在也可以用 Windows Autopilot 配合 Intune，无需镜像就能准备新电脑。'],
        ['什么是设备注册（enrollment）？', ['把设备登记到管理工具（Intune、Jamf 等），自动下发设置、应用和安全策略', '为用户创建一个个人应用商店账户', '交付前给设备充电并更新系统'], '可以这样说：注册后，设备会自动获得配置和应用；如果丢失，可以远程锁定或擦除。'],
        ['您把密码保存在哪里？', ['保存在公司认可的密码管理器中，并设置强主密码', '保存在桌面上一个加密的 Excel 文件里，方便查找', '保存在个人电脑的浏览器里，让它自动记住'], '可以这样说：使用加密的密码库（例如 KeePass 或公司选定的工具），每个账户用不同的密码，能开双重验证就开。'],
        ['什么是好的备份策略？', ['3-2-1 原则：3 份副本，2 种不同介质，其中 1 份异地保存，并定期测试恢复', '在一块一直连着服务器的移动硬盘上存一份', '用 OneDrive 同步就足够当备份了'], '可以这样说：数据保留 3 份，存在 2 种不同介质上，其中 1 份异地（或离线，防勒索软件）。只有测试过恢复，备份才有意义。'],
        ['用户要求您安装被禁止的软件，您怎么做？', ['礼貌拒绝，解释原因，并推荐允许使用的工具', '帮他装，但只此一次', '直接拒绝，不浪费时间解释'], '可以这样说：规则保护所有人。我会了解对方的真实需求，并推荐允许使用的工具（比如用 Teams 的屏幕共享代替被禁止的远程控制软件）。'],
        ['两位老师同时来电：上课开始时投影仪坏了。', ['先去马上要上课的教室，告诉另一位我到达的时间，并排查共同原因', '按来电顺序处理，不通知任何人', '请两位老师都推迟上课'], '可以这样说：我按紧急程度排序，告知每个人需要等多久；同时出现两起相同的故障，可能有共同原因（网络、更新、断电）。']
      ],
      tbHelp: [['outils', '工具箱：回复模板、工单分类、说明、命令'], ['incident', '情景演练：事件还是请求？'], ['onedrive', '情景演练：OneDrive、SharePoint 和 Teams'], ['mfa', '情景演练：双重验证'], ['technique', '情景演练：技术面试问题']]
    },
    'zh-Hant': {
      tbBtn: '工具箱', tbTitle: '技術員工具箱',
      tbSub: '回覆範本、工單分類、使用者說明與常用指令。離線也能使用。',
      tbTabs: ['回覆範本', '事件還是請求', '使用者說明', '指令'], tbCopy: '複製',
      tbFill: '複製回覆後，先替換 [方括號] 內的內容再寄出。',
      tbTpl: [
        ['確認收到', '[名字] 您好：\n\n我們已收到您的請求，工單編號為 [編號]。我正在處理，將於 [今天 / 明天上午] 回覆您。\n\n敬祝順心\n[您的名字]，資訊支援'],
        ['請求補充資訊', '[名字] 您好：\n\n為了盡快處理您的請求，請告訴我：\n– 具體哪裡不正常，以及錯誤訊息（截圖即可）；\n– 從什麼時候開始；\n– 在哪台裝置上；\n– 同事是否也有同樣的問題。\n\n敬祝順心\n[您的名字]，資訊支援'],
        ['問題已解決', '[名字] 您好：\n\n問題已解決：[用一句話說明處理方式]。\n請您確認一下。若未收到回覆，工單將於 [日期] 關閉。如問題再次發生，可重新開啟。\n\n敬祝順心\n[您的名字]，資訊支援'],
        ['轉交其他團隊', '[名字] 您好：\n\n您的請求需要 [相關團隊] 處理。我已將工單連同已完成的檢查一併轉交，您不必重新說明。他們會直接與您聯繫。\n\n敬祝順心\n[您的名字]，資訊支援'],
        ['無回覆追蹤', '[名字] 您好：\n\n關於您的請求 [編號]，在此跟進。若未收到您的消息，我將視為問題已解決，並於 [日期] 關閉工單。回覆本信即可重新開啟。\n\n敬祝順心\n[您的名字]，資訊支援'],
        ['大範圍故障處理中', '您好：\n\n[相關服務] 目前發生故障，我們的團隊正全力搶修。不必另開工單：恢復正常後我們會立即通知您。\n\n感謝您的耐心\n資訊支援']
      ],
      tbKindDef: '事件：原本正常的服務壞了或變差。請求：需要新增或修改某樣東西。請求也可能很緊急。',
      tbKindQ: [
        ['原本正常的服務壞了或變差了嗎？', ['是', '不是，需要新增或修改某樣東西']],
        ['影響：有多少人受影響？', ['大：多人或整個部門', '小：一個人，或有替代方法']],
        ['緊急程度：能等多久？', ['緊急：工作受阻，或期限將至', '不緊急：工作可以繼續']]
      ],
      tbKindWait: '回答這三個問題，就能得到類型與優先順序。',
      tbAdvice: ['立即處理，通知主管並告知受影響的使用者。', '當天處理，並告訴使用者預計時間。', '排入計畫，再告知使用者處理時間。'],
      tbLvl: [['大', '小'], ['緊急', '不緊急']],
      tbSum: (ty, im, ur, pr) => `類型：${ty} · 影響：${im} · 緊急程度：${ur} · 優先順序：${pr}`, tbAgain: '新工單',
      tbSheets: [
        ['OneDrive：檔案隨選', 'OneDrive 檔案可以只存在雲端，不佔用硬碟空間。每個檔案旁的圖示代表它在哪裡。', [
          '☁️ 雲朵：檔案只在雲端，不佔空間，但需要連網才能開啟。',
          '✅ 白底綠勾：開啟時已下載，沒有網路也能開啟。',
          '🟢 實心綠圈：已選擇「一律保留在此裝置上」，檔案一直保存在電腦上。',
          '離線工作：在資料夾上按右鍵，選擇「一律保留在此裝置上」。',
          '釋放空間：按右鍵，選擇「釋放空間」，檔案仍保留在 OneDrive 中。']],
        ['OneDrive、SharePoint 還是 Teams？', '三個工具，三種用途。', [
          'OneDrive：您個人的工作檔案，可依需要分享。',
          'SharePoint：部門或專案的檔案，供整個團隊使用。',
          'Teams：用於團隊協作。頻道裡的檔案存放在團隊的 SharePoint 網站中。',
          '分享時請傳送連結而不是附件：大家都在同一個版本上工作。',
          '誤刪了檔案？請查看 OneDrive 或 SharePoint 網站的資源回收筒。']],
        ['雙重驗證', '即使密碼被盜，它也能保護您的帳戶。', [
          '換手機前請保留舊手機：需要用它來確認新手機。',
          '在帳戶的安全性設定中新增新手機，然後測試一下。',
          '手機遺失？請聯絡資訊支援：重設前會先核對您的身分。',
          '收到不是您本人發起的驗證要求？請拒絕並通知資訊支援。',
          '驗證碼絕不能告訴任何人，包括資訊支援。']],
        ['密碼與工作電腦', '幾個簡單的習慣就能保護您的帳戶。', [
          '長密碼勝過複雜密碼：用幾個互不相關的詞組成。',
          '每個帳戶使用不同的密碼，交給密碼管理工具記住。',
          '任何人都不會向您索取密碼，資訊支援也不會。',
          '離開座位就鎖定螢幕：Windows 鍵 + L，Mac 上按 Control + Command + Q。',
          '有疑慮（可疑連結、假網站）？請變更密碼並通知資訊支援。']]
      ],
      tbCmdG: ['Windows（命令提示字元）', 'PowerShell', 'macOS（終端機）'],
      tbCmdD: ['電腦的 IP 位址、閘道、DNS 伺服器與 MAC 位址', '清除 DNS 快取', '測試某台機器是否回應', '查看到某台機器的網路路徑', '檢查名稱是否解析到正確的 IP 位址',
        '查看套用到電腦和使用者的群組原則（GPO）', '立即重新套用群組原則', '查看目前帳戶所屬的群組', '檢查並修復系統檔案（需系統管理員權限）', '測試指定連接埠（443：HTTPS）',
        '帳戶被鎖定了嗎？密碼何時變更過？', '列出被鎖定的帳戶', '解除鎖定帳戶（已核對身分）', '重新啟動列印服務', '電腦名稱、系統與版本', 'macOS 版本', 'IP 位址（en0 通常是 Wi-Fi）',
        '清除 DNS 快取', '列出可用的更新', '電池狀態'],
      tbCmdNote: '請把 srv01 和 jdupont 換成實際名稱。Active Directory 指令需要 RSAT 工具與足夠的權限。',
      xgTag: (n, t) => `情境 ${n}/${t}`, xgNext: '下一個情境', xgEnd: '查看結果',
      xgGood: '✓ 答對了。', xgBad: '✗ 這不是正確答案。', xgRetry: '再試試其他答案。',
      xgDoneTitle: (ok, n) => `一次答對 ${ok}/${n}`, xgDoneMsg: (s, m) => `得分：${s}/${m}。`,
      pickKindT: '事件還是請求？', pickKindD: '分類 8 張工單：是服務壞了，還是需要新增東西？',
      kdAsk: '事件還是請求？', kdOpts: ['事件', '請求'],
      kdItems: [
        ['「從今天早上開始，Outlook 一開啟就關閉。」', 0, 'Outlook 原本正常，現在不能用了：現有服務壞了。'],
        ['「可以在我的電腦上安裝修圖軟體嗎？」', 1, '沒有東西壞掉：只是在現有基礎上新增軟體。'],
        ['「二樓的印表機顯示卡紙，什麼都印不出來。」', 0, '列印原本正常，現在不行了：這是事件。'],
        ['「一位實習生週一報到：需要帳戶和電腦。」', 1, '這是對現有內容的新增。請求也可能很緊急：她週一就到。'],
        ['「昨天更新後我就連不上 Wi-Fi 了。」', 0, '更新前連線正常：現有服務壞了。'],
        ['「我想存取會計部的共用資料夾。」', 1, '新增權限是修改現有內容，還需要資料夾負責人同意。'],
        ['「從 10 點起，整個部門連內部網站都非常慢。」', 0, '服務變差了，即使還能用，也屬於事件。'],
        ['「我想要第二台螢幕。」', 1, '這是申請額外的設備：沒有東西壞掉。']
      ],
      pickCloudT: 'OneDrive、SharePoint 和 Teams', pickCloudD: '使用者關於檔案的 8 個問題：存在哪裡、如何保留、如何分享。',
      cdAsk: '您怎麼回答？',
      cdItems: [
        ['「我的 OneDrive 檔案上有個小雲朵，檔案跑去哪了？」', ['檔案在雲端：連網時按兩下就能開啟', '檔案遺失了：需要從備份還原', '檔案即將被刪除：趕快複製到別處'], '雲朵代表「僅線上」：檔案不佔空間，開啟時才下載。'],
        ['「我要出差，沒有網路，但需要我的檔案。」', ['在資料夾上按右鍵：「一律保留在此裝置上」', '出發前在資料夾上按右鍵：「釋放空間」', '把所有檔案寄到個人信箱'], '實心綠圈代表檔案保留在電腦上。「釋放空間」正好相反；工作檔案絕不能寄到個人信箱。'],
        ['「OneDrive 把我的硬碟塞滿了。」', ['對不常用的資料夾選擇「釋放空間」', '在 OneDrive 中刪除檔案騰出空間', '停止同步，把所有檔案複製到桌面'], '檔案仍在雲端，不再佔用空間。在 OneDrive 資料夾裡刪除檔案，雲端也會被刪除。'],
        ['「整個團隊都要編輯同樣的文件，放在哪裡？」', ['放在部門的 SharePoint 網站或 Teams 團隊中', '放在建立者本人的 OneDrive 中', '放在隨身碟裡，在各辦公室之間傳遞'], 'OneDrive 存放個人檔案，SharePoint 存放團隊檔案。即使有人離職，團隊檔案也還在。'],
        ['「我在 Teams 頻道上傳了檔案，它存在哪裡？」', ['存在團隊的 SharePoint 網站中', '存在每位成員的 OneDrive 中', '只存在頻道的訊息裡'], '每個 Teams 團隊都有一個 SharePoint 網站。私人聊天中傳送的檔案則存放在傳送者的 OneDrive 中。'],
        ['「我昨天把 OneDrive 裡的一個重要檔案刪了。」', ['在網頁版 OneDrive 的資源回收筒中還原', '檔案沒了：只能重做', '重新開機，檔案就會回來'], '刪除的檔案會進入 OneDrive（或 SharePoint 網站）的資源回收筒，在一段時間內可以還原。'],
        ['「同事覆蓋了我寫的報告版本。」', ['透過版本歷程記錄還原先前的版本', '請同事憑記憶全部重打一遍', '刪除檔案，重新建立一個'], 'OneDrive 和 SharePoint 會保留版本：按右鍵，選擇「版本歷程記錄」，再按「還原」。'],
        ['「我要寄一個 200 MB 的檔案給合作夥伴。」', ['分享 OneDrive 連結（若允許外部分享）', '把檔案切成幾份，寄十封信', '上傳到網路上隨便找的傳輸網站'], '分享連結可避免附件過大，還能掌控：可設定權限，也能收回存取。']
      ],
      pickMfaT: '雙重驗證', pickMfaD: '8 通使用者來電，他們無法登入或感到擔心：幫助他們，但絕不降低安全性。',
      mfAsk: '您怎麼做？',
      mfItems: [
        ['「我換了新手機，舊手機還能用。」', ['趁舊手機還能用時新增新手機，然後測試', '不做任何核對就重設雙重驗證', '建議對方關閉雙重驗證'], '只要舊手機還能用，使用者就能自己確認新的驗證方式：這樣最簡單也最安全。'],
        ['「我手機遺失了，無法登入。」', ['先核對身分，再依流程重設', '馬上重設：對方聽起來很誠懇', '把驗證碼寄到對方提供的信箱'], '攻擊者可能冒充使用者：任何重設之前，都要依內部流程核對身分。'],
        ['「我沒有在登入，卻一直收到驗證要求。」', ['全部拒絕，變更密碼並通知資安團隊', '按一次「核准」，讓通知停下來', '關閉驗證應用程式的通知'], '很可能有人知道了密碼，想讓使用者煩了而誤按核准。應拒絕、變更密碼並通報。'],
        ['「應用程式的驗證碼每次都被拒絕。」', ['檢查手機時間是否設為自動', '請對方立刻解除安裝驗證應用程式', '請對方等到明天再試'], '6 位數驗證碼每 30 秒變一次：手機時間不準，驗證碼就會出錯。解除安裝會遺失已儲存的帳戶。'],
        ['「我在國外，沒有行動數據。」', ['使用應用程式顯示的驗證碼：不連網也能用', '出國期間關閉雙重驗證', '不核對來電者就告訴對方備用碼'], '臨時驗證碼由手機自行計算：沒有網路也能使用。'],
        ['「有個自稱資訊支援的人打電話跟我要驗證碼。」', ['告訴對方資訊支援從不索取驗證碼，並通報這通電話', '告訴對方這很正常，是例行核對', '建議對方回撥那位同事確認'], '驗證碼不能給任何人。這是典型的詐騙：要通知資安團隊。'],
        ['「太麻煩了，幫我關掉雙重驗證。」', ['說明它能保護帳戶，並協助對方用得更輕鬆', '就這一次，幫對方關掉', '回答說這不關您的事'], '資安規則不能繞過：說明它的用途，並協助使用者輕鬆使用。'],
        ['「我第一次用雙重驗證，完全看不懂。」', ['一步步指導，並寄送說明文件', '請對方自己上網搜尋', '拿對方的密碼替他設定'], '指導使用者，讓他下次能自己完成，絕不使用他的密碼。一份清楚的說明可以減少來電。']
      ],
      pickIvT: '技術面試問題', pickIvD: 'IT 技術員面試的真實問題：選出最佳答案，記住表達方式。',
      ivAsk: '哪個回答最好？', ivTag: (n, t) => `問題 ${n}/${t}`, ivNext: '下一題',
      ivItems: [
        ['DNS 和 DHCP 有什麼不同？', ['DNS 把名稱解析成 IP 位址；DHCP 自動為裝置指派 IP 位址', 'DNS 為裝置指派 IP 位址；DHCP 把名稱解析成 IP 位址', '它們是同一個服務的兩個名稱，負責管理區域網路'], '可以這樣說：DNS 是網路的「通訊錄」（名稱 → IP 位址）。DHCP 發放網路設定：IP 位址、子網路遮罩、閘道與 DNS 伺服器，並有期限（租約）。'],
        ['網路上接了一台陌生電腦，您怎麼做？', ['不關機也不碰它，通知資安團隊和主管，依指示隔離，然後記錄一切', '先開機看看裡面有什麼，再自己決定下一步怎麼做', '不管它：既然接在網路上，一定有人核准過'], '可以這樣說：這可能是入侵。我會保留跡證，立即通報，依指示隔離（拔網路線或關閉交換器連接埠），並在 DHCP 租約或交換器上查出它的位址。在敏感場所，未經許可不拍照。'],
        ['什麼是 Active Directory？', ['集中的目錄：帳戶、群組、電腦與權限，登入一次即可存取一切', '微軟的郵件服務，用來管理使用者的電子郵件地址', '伺服器上的共用資料夾，用來存放共用文件'], '可以這樣說：它是微軟的目錄服務，集中管理帳戶、群組、電腦與權限，驗證登入（網域控制站），還能套用群組原則（GPO）。'],
        ['什麼是 GPO？請舉個例子。', ['自動套用到某個 OU 中電腦或帳戶的規則，例如對應網路磁碟機或自動鎖定螢幕', '一群共用同一密碼和同一資料夾的使用者', '安裝在伺服器上、保護 Active Directory 的防毒軟體'], '可以這樣說：群組原則套用於組織單位（OU）：印表機、網路磁碟機、桌布、密碼規則……我用 gpresult /r 檢查，用 gpupdate /force 強制更新。'],
        ['什麼是 VPN？', ['裝置與公司網路之間的加密通道，用於安全地遠端工作', '辦公室與會議室專用的更快 Wi-Fi 網路', '在電腦上封鎖危險網站的防毒軟體'], '可以這樣說：VPN 在網際網路上建立一條加密通道。遠端時，使用者可以像在辦公室一樣存取內部資源（共用資料夾、應用程式），通訊內容不會被竊取。'],
        ['什麼是雙重驗證？', ['用兩種不同的東西證明身分：我知道的和我擁有的', '輸入兩次密碼，避免打錯字', '擁有兩個獨立帳戶：一個私人的，一個工作的'], '可以這樣說：密碼（我知道的）加上手機、應用程式或金鑰（我擁有的），甚至指紋（我本身的特徵）。密碼被盜也不足以登入。'],
        ['事件和請求有什麼不同？', ['事件：現有服務壞了；請求：新增或修改現有內容', '事件一定緊急；請求從來不緊急', '事件來自 VIP；請求來自其他使用者'], '可以這樣說：事件是原本正常的服務中斷或變差；請求是新增或修改（軟體、權限、設備）。請求也可能很緊急。'],
        ['什麼是 VLAN？', ['虛擬網路，把接在同一批交換器上的裝置邏輯隔開', '伺服器專用的更快網路線', '監控網路頻寬的軟體'], '可以這樣說：VLAN 在同一套硬體上將網路邏輯隔離（電腦、電話、訪客、伺服器），更安全也更清楚；不同 VLAN 之間通訊需要路由器或第三層交換器。'],
        ['您如何為電腦部署系統映像？', ['透過網路（以 MECM 或 WDS 進行 PXE）或隨身碟部署標準映像，然後檢查', '把同事的硬碟複製到新電腦上，再改個名稱', '手動安裝 Windows，剩下的讓使用者自己完成'], '可以這樣說：透過網路（PXE 開機，MECM/SCCM 或 WDS）或隨身碟部署標準映像，再安裝應用程式、加入網域並檢查。現在也可以用 Windows Autopilot 搭配 Intune，不需映像就能準備新電腦。'],
        ['什麼是裝置註冊（enrollment）？', ['把裝置登記到管理工具（Intune、Jamf 等），自動套用設定、應用程式與安全原則', '為使用者建立個人應用程式商店帳戶', '交付前替裝置充電並更新系統'], '可以這樣說：註冊後，裝置會自動取得設定與應用程式；若遺失，可以遠端鎖定或清除。'],
        ['您把密碼存放在哪裡？', ['存放在公司認可的密碼管理工具中，並設定高強度主密碼', '存在桌面上加密的 Excel 檔案裡，方便查找', '存在個人電腦的瀏覽器裡，讓它自動記住'], '可以這樣說：使用加密的密碼庫（例如 KeePass 或公司選定的工具），每個帳戶用不同密碼，能開雙重驗證就開。'],
        ['什麼是好的備份策略？', ['3-2-1 原則：3 份副本，2 種不同媒體，其中 1 份異地保存，並定期測試還原', '在一顆一直接著伺服器的外接硬碟上存一份', '用 OneDrive 同步就足以當作備份'], '可以這樣說：資料保留 3 份，存在 2 種不同媒體上，其中 1 份異地（或離線，防勒索軟體）。只有測試過還原，備份才有意義。'],
        ['使用者要求您安裝被禁止的軟體，您怎麼做？', ['禮貌拒絕，說明原因，並推薦允許使用的工具', '幫他安裝，但只此一次', '直接拒絕，不浪費時間說明'], '可以這樣說：規則保護所有人。我會了解對方真正的需求，並推薦允許使用的工具（例如用 Teams 的螢幕分享取代被禁止的遠端控制軟體）。'],
        ['兩位老師同時來電：上課一開始投影機就壞了。', ['先去即將上課的教室，告訴另一位我抵達的時間，並排查共同原因', '依來電順序處理，不通知任何人', '請兩位老師都延後上課'], '可以這樣說：我依緊急程度排序，告知每個人需要等多久；同時發生兩起相同故障，可能有共同原因（網路、更新、停電）。']
      ],
      tbHelp: [['outils', '工具箱：回覆範本、工單分類、說明、指令'], ['incident', '情境演練：事件還是請求？'], ['onedrive', '情境演練：OneDrive、SharePoint 和 Teams'], ['mfa', '情境演練：雙重驗證'], ['technique', '情境演練：技術面試問題']]
    },
    yue: {
      tbBtn: '工具箱', tbTitle: '技術員工具箱',
      tbSub: '回覆範本、工單分類、用戶說明同常用指令。冇網都用得。',
      tbTabs: ['回覆範本', '事故定請求', '用戶說明', '指令'], tbCopy: '複製',
      tbFill: '複製回覆之後，記得先換咗 [方括號] 入面嘅內容先好發出。',
      tbTpl: [
        ['確認收到', '[名字] 你好：\n\n我哋已經收到你嘅請求，工單編號係 [編號]。我而家跟進緊，會喺 [今日 / 聽朝] 回覆你。\n\n謝謝\n[你嘅名字]，IT 支援'],
        ['請求補充資料', '[名字] 你好：\n\n為咗盡快處理你嘅請求，請話我知：\n– 具體邊度唔正常，同埋錯誤訊息（截圖就得）；\n– 由幾時開始；\n– 喺邊部裝置；\n– 同事有冇同樣問題。\n\n謝謝\n[你嘅名字]，IT 支援'],
        ['問題已解決', '[名字] 你好：\n\n問題已經解決：[用一句講清楚做咗咩]。\n麻煩你確認一下。如果冇回覆，工單會喺 [日期] 關閉。問題再出現嘅話，可以重新開啟。\n\n謝謝\n[你嘅名字]，IT 支援'],
        ['轉交其他團隊', '[名字] 你好：\n\n你嘅請求需要 [相關團隊] 處理。我已經將工單連同做咗嘅檢查一齊轉交，你唔使再解釋一次。佢哋會直接聯絡你。\n\n謝謝\n[你嘅名字]，IT 支援'],
        ['冇回覆跟進', '[名字] 你好：\n\n想跟進一下你嘅請求 [編號]。如果收唔到你嘅消息，我會當問題已經解決，並喺 [日期] 關閉工單。回覆呢封電郵就可以重新開啟。\n\n謝謝\n[你嘅名字]，IT 支援'],
        ['大範圍故障處理中', '你好：\n\n[相關服務] 而家出現故障，我哋團隊正全力搶修。唔使再開新工單：恢復正常之後我哋會即刻通知你。\n\n多謝你嘅耐心\nIT 支援']
      ],
      tbKindDef: '事故：本來正常嘅服務壞咗或者變差。請求：要新增或者修改啲嘢。請求都可以好急。',
      tbKindQ: [
        ['本來正常嘅服務係咪壞咗或者變差？', ['係', '唔係，要新增或者修改啲嘢']],
        ['影響：有幾多人受影響？', ['大：幾個人或者成個部門', '細：一個人，或者有替代方法']],
        ['緊急程度：可以等幾耐？', ['緊急：做唔到嘢，或者就快到期限', '唔急：工作可以繼續']]
      ],
      tbKindWait: '答晒呢三條問題，就有類型同優先次序。',
      tbAdvice: ['即刻處理，通知主管，同埋話俾受影響嘅用戶知。', '當日處理，同用戶講預計幾時搞掂。', '排好時間，再話俾用戶知幾時處理。'],
      tbLvl: [['大', '細'], ['緊急', '唔急']],
      tbSum: (ty, im, ur, pr) => `類型：${ty} · 影響：${im} · 緊急程度：${ur} · 優先次序：${pr}`, tbAgain: '新工單',
      tbSheets: [
        ['OneDrive：隨選檔案', 'OneDrive 檔案可以只放喺雲端，唔會佔硬碟位。每個檔案旁邊嘅圖示話你知佢喺邊。', [
          '☁️ 雲：檔案只喺雲端，唔佔位，但要上網先開到。',
          '✅ 白底綠剔：打開嗰陣已經下載咗，冇網都開到。',
          '🟢 實心綠圈：揀咗「一律保留在此裝置上」，檔案一直留喺電腦。',
          '冇網都要做嘢：喺資料夾撳右鍵，揀「一律保留在此裝置上」。',
          '騰出空間：撳右鍵，揀「釋放空間」，檔案仍然留喺 OneDrive。']],
        ['OneDrive、SharePoint 定 Teams？', '三個工具，三種用途。', [
          'OneDrive：你自己嘅工作檔案，有需要先逐個分享。',
          'SharePoint：部門或者項目嘅檔案，成個團隊一齊用。',
          'Teams：團隊合作用。頻道入面嘅檔案放喺團隊嘅 SharePoint 網站。',
          '分享嘅時候傳連結，唔好傳附件：大家都用緊同一個版本。',
          '唔小心刪咗檔案？去 OneDrive 或者 SharePoint 網站嘅資源回收筒搵。']],
        ['雙重驗證', '就算密碼被人偷咗，佢都保護到你個帳戶。', [
          '換手機之前留住舊手機：要用佢確認新手機。',
          '喺帳戶嘅安全設定加入新手機，然後試一試。',
          '唔見咗手機？聯絡 IT 支援：重設之前會先核實你嘅身份。',
          '收到唔係你自己發出嘅驗證要求？拒絕佢，同通知 IT 支援。',
          '驗證碼絕對唔可以話俾任何人知，包括 IT 支援。']],
        ['密碼同工作電腦', '幾個簡單習慣就保護到你啲帳戶。', [
          '長密碼好過複雜密碼：用幾個冇關係嘅字組成。',
          '每個帳戶用唔同密碼，交俾密碼管理工具記住。',
          '冇人會問你攞密碼，IT 支援都唔會。',
          '一離開座位就鎖螢幕：Windows 鍵 + L，Mac 就撳 Control + Command + Q。',
          '有懷疑（可疑連結、假網站）？即刻改密碼，同通知 IT 支援。']]
      ],
      tbCmdG: ['Windows（命令提示字元）', 'PowerShell', 'macOS（終端機）'],
      tbCmdD: ['電腦嘅 IP 地址、閘道、DNS 伺服器同 MAC 地址', '清除 DNS 快取', '測試某部機有冇回應', '睇下去某部機嘅網絡路徑', '檢查個名係咪解析到正確嘅 IP 地址',
        '睇下套用咗喺電腦同用戶嘅群組原則（GPO）', '即刻重新套用群組原則', '睇下而家個帳戶屬於邊啲群組', '檢查同修復系統檔案（要管理員權限）', '測試指定連接埠（443：HTTPS）',
        '帳戶係咪被鎖？密碼幾時改過？', '列出被鎖嘅帳戶', '解鎖帳戶（已核實身份）', '重新啟動打印服務', '電腦名稱、系統同版本', 'macOS 版本', 'IP 地址（en0 通常係 Wi-Fi）',
        '清除 DNS 快取', '列出有得更新嘅項目', '電池狀態'],
      tbCmdNote: '記得將 srv01 同 jdupont 換成真正嘅名。Active Directory 指令要有 RSAT 工具同足夠權限。',
      xgTag: (n, t) => `情況 ${n}/${t}`, xgNext: '下一個情況', xgEnd: '睇結果',
      xgGood: '✓ 啱咗。', xgBad: '✗ 呢個唔係正確答案。', xgRetry: '試下其他答案。',
      xgDoneTitle: (ok, n) => `一次答啱 ${ok}/${n}`, xgDoneMsg: (s, m) => `得分：${s}/${m}。`,
      pickKindT: '事故定請求？', pickKindD: '分類 8 張工單：係服務壞咗，定係要新增嘢？',
      kdAsk: '事故定請求？', kdOpts: ['事故', '請求'],
      kdItems: [
        ['「由今朝開始，Outlook 一打開就閂咗。」', 0, 'Outlook 本來用得，而家用唔到：現有服務壞咗。'],
        ['「可唔可以喺我部電腦裝個執相軟件？」', 1, '冇嘢壞：只係喺現有基礎上加軟件。'],
        ['「二樓部打印機顯示卡紙，乜都印唔到。」', 0, '打印本來正常，而家唔得：呢個係事故。'],
        ['「有個實習生星期一返工：要帳戶同電腦。」', 1, '呢個係新增嘢。請求都可以好急：佢星期一就到。'],
        ['「尋日更新完之後我就上唔到 Wi-Fi。」', 0, '更新之前連到：現有服務壞咗。'],
        ['「我想用會計部嘅共用資料夾。」', 1, '新增權限即係修改現有設定，仲要資料夾負責人同意。'],
        ['「由 10 點開始，成個部門上內聯網都好慢。」', 0, '服務變差咗，就算仲用到，都算事故。'],
        ['「我想要多一個顯示器。」', 1, '呢個係申請多一件設備：冇嘢壞。']
      ],
      pickCloudT: 'OneDrive、SharePoint 同 Teams', pickCloudD: '用戶問檔案嘅 8 條問題：放喺邊、點樣保留、點樣分享。',
      cdAsk: '你點答？',
      cdItems: [
        ['「我啲 OneDrive 檔案有個細雲，啲檔案去咗邊？」', ['喺雲端：有網撳兩下就開到', '唔見咗：要由備份還原', '就快被刪除：快啲複製去第二度'], '雲代表「只限線上」：檔案唔佔位，打開先下載。'],
        ['「我要出差，冇網，但要用我啲檔案。」', ['喺資料夾撳右鍵：「一律保留在此裝置上」', '出發前喺資料夾撳右鍵：「釋放空間」', '將所有檔案寄去私人電郵'], '實心綠圈代表檔案留喺電腦。「釋放空間」就啱啱相反；工作檔案絕對唔可以寄去私人電郵。'],
        ['「OneDrive 塞爆咗我個硬碟。」', ['對唔常用嘅資料夾揀「釋放空間」', '喺 OneDrive 刪檔案騰位', '停止同步，將所有嘢複製去桌面'], '檔案仍然喺雲端，唔再佔位。喺 OneDrive 資料夾刪檔案，雲端都會一齊刪。'],
        ['「成個團隊都要改同一啲文件，放喺邊好？」', ['放喺部門嘅 SharePoint 網站或者 Teams 團隊', '放喺開檔案嗰個人嘅 OneDrive', '放喺 USB 手指，喺各個辦公室之間傳'], 'OneDrive 放個人檔案，SharePoint 放團隊檔案。就算有人走咗，團隊檔案都仲喺度。'],
        ['「我喺 Teams 頻道上載咗個檔案，佢放咗喺邊？」', ['喺團隊嘅 SharePoint 網站', '喺每個成員嘅 OneDrive', '淨係喺頻道個訊息度'], '每個 Teams 團隊都有個 SharePoint 網站。私人對話傳嘅檔案就放喺傳送者嘅 OneDrive。'],
        ['「我尋日刪咗 OneDrive 入面一個重要檔案。」', ['喺網頁版 OneDrive 嘅資源回收筒還原', '冇咗：要重新做過', '重新開機，檔案就會返嚟'], '刪咗嘅檔案會入 OneDrive（或者 SharePoint 網站）嘅資源回收筒，一段時間內可以還原。'],
        ['「同事覆蓋咗我份報告嘅版本。」', ['用版本歷程記錄還原之前嘅版本', '叫同事憑記憶全部重新打過', '刪咗個檔案，再開個新嘅'], 'OneDrive 同 SharePoint 會保留版本：撳右鍵，揀「版本歷程記錄」，再撳「還原」。'],
        ['「我要寄個 200 MB 嘅檔案俾合作夥伴。」', ['分享 OneDrive 連結（如果容許外部分享）', '將檔案切開，寄十封電郵', '上載去網上隨便搵嘅傳輸網站'], '分享連結可以避免附件太大，又控制到：可以設定權限，亦可以收返存取權。']
      ],
      pickMfaT: '雙重驗證', pickMfaD: '8 個用戶打嚟，登入唔到或者好擔心：幫佢哋，但絕對唔可以降低安全。',
      mfAsk: '你點做？',
      mfItems: [
        ['「我換咗新手機，舊手機仲用得。」', ['趁舊手機仲用得，加入新手機，然後試下', '乜都唔核實就重設雙重驗證', '建議佢關咗雙重驗證'], '只要舊手機仲用得，用戶可以自己確認新嘅驗證方式：最簡單又最安全。'],
        ['「我唔見咗手機，登入唔到。」', ['先核實身份，再跟程序重設', '即刻重設：佢聽落好真誠', '將驗證碼寄去佢俾嘅電郵'], '黑客可以扮用戶：任何重設之前，都要跟內部程序核實身份。'],
        ['「我冇登入，但成日收到驗證要求。」', ['全部拒絕，改密碼，同通知資安團隊', '撳一次「批准」，等通知停', '關咗驗證程式嘅通知'], '好可能有人知道咗密碼，想等用戶煩到撳錯批准。要拒絕、改密碼同通報。'],
        ['「程式嘅驗證碼次次都被拒絕。」', ['檢查手機時間係咪設定咗自動', '叫佢即刻刪咗個驗證程式', '叫佢等到聽日再試'], '6 位數驗證碼每 30 秒轉一次：手機時間唔準，驗證碼就會錯。刪咗程式會失去已儲存嘅帳戶。'],
        ['「我喺外國，冇流動數據。」', ['用程式顯示嘅驗證碼：冇網都用得', '旅行期間關咗雙重驗證', '唔核實打嚟嘅人就話佢知後備碼'], '臨時驗證碼係手機自己計出嚟：冇網絡都用得。'],
        ['「有個話自己係 IT 支援嘅人打嚟問我攞驗證碼。」', ['話佢知 IT 支援從來唔會問攞驗證碼，同通報呢個電話', '話佢知呢個好正常，係例行檢查', '叫佢打返俾嗰個同事確認'], '驗證碼唔可以俾任何人。呢個係典型騙案：要通知資安團隊。'],
        ['「好麻煩呀，幫我關咗雙重驗證啦。」', ['解釋佢保護到個帳戶，再幫佢用得輕鬆啲', '就呢一次，幫佢關咗', '答佢話唔關你事'], '資安規則唔可以繞過：解釋佢嘅用途，再幫用戶輕鬆咁用。'],
        ['「我第一次用雙重驗證，完全唔明。」', ['一步一步教佢，再寄說明文件俾佢', '叫佢自己上網搵', '攞佢個密碼幫佢設定'], '教識用戶，等佢下次可以自己搞掂，絕對唔用佢嘅密碼。一份清楚嘅說明可以減少來電。']
      ],
      pickIvT: '技術面試問題', pickIvD: 'IT 技術員面試嘅真實問題：揀最好嘅答案，記住點樣講。',
      ivAsk: '邊個答案最好？', ivTag: (n, t) => `問題 ${n}/${t}`, ivNext: '下一題',
      ivItems: [
        ['DNS 同 DHCP 有咩分別？', ['DNS 將名解析做 IP 地址；DHCP 自動俾裝置分配 IP 地址', 'DNS 俾裝置分配 IP 地址；DHCP 將名解析做 IP 地址', '佢哋係同一個服務嘅兩個名，負責管理區域網絡'], '可以咁講：DNS 係網絡嘅「電話簿」（名 → IP 地址）。DHCP 派發網絡設定：IP 地址、子網路遮罩、閘道同 DNS 伺服器，有期限（租約）。'],
        ['網絡上面駁咗部陌生電腦，你點做？', ['唔熄機都唔掂佢，通知資安團隊同主管，跟指示隔離，然後記低所有嘢', '開機睇下入面有咩，再自己決定下一步點做', '唔理佢：既然駁咗上網絡，一定有人批准過'], '可以咁講：呢個可能係入侵。我會保留證據，即刻通報，跟指示隔離（拔網線或者關交換器嘅連接埠），再喺 DHCP 租約或者交換器度搵佢個地址。喺敏感地方，未經批准唔影相。'],
        ['Active Directory 係咩？', ['集中嘅目錄：帳戶、群組、電腦同權限，登入一次就用晒所有嘢', '微軟嘅電郵服務，用嚟管理用戶嘅電郵地址', '伺服器上面嘅共用資料夾，用嚟放共用文件'], '可以咁講：佢係微軟嘅目錄服務，集中管理帳戶、群組、電腦同權限，驗證登入（網域控制站），仲可以套用群組原則（GPO）。'],
        ['GPO 係咩？舉個例子。', ['自動套用喺某個 OU 入面電腦或者帳戶嘅規則，例如對應網絡磁碟機或者自動鎖螢幕', '一班共用同一個密碼同資料夾嘅用戶', '裝喺伺服器、保護 Active Directory 嘅防毒軟件'], '可以咁講：群組原則套用喺組織單位（OU）：打印機、網絡磁碟機、桌布、密碼規則……我用 gpresult /r 檢查，用 gpupdate /force 強制更新。'],
        ['VPN 係咩？', ['裝置同公司網絡之間嘅加密通道，用嚟安全咁遙距工作', '辦公室同會議室專用、快啲嘅 Wi-Fi 網絡', '喺電腦封鎖危險網站嘅防毒軟件'], '可以咁講：VPN 喺互聯網上面起一條加密通道。遙距嘅時候，用戶可以好似喺公司咁用內部資源（共用資料夾、應用程式），傳輸內容唔會被人睇到。'],
        ['雙重驗證係咩？', ['用兩樣唔同嘅嘢證明身份：我知道嘅同我擁有嘅', '輸入兩次密碼，避免打錯字', '有兩個獨立帳戶：一個私人，一個工作'], '可以咁講：密碼（我知道嘅）加手機、程式或者金鑰（我擁有嘅），甚至指紋（我本身嘅特徵）。密碼被偷都唔夠登入。'],
        ['事故同請求有咩分別？', ['事故：現有服務壞咗；請求：新增或者修改現有嘢', '事故一定急；請求永遠唔急', '事故嚟自 VIP；請求嚟自其他用戶'], '可以咁講：事故係本來正常嘅服務中斷或者變差；請求係新增或者修改（軟件、權限、設備）。請求都可以好急。'],
        ['VLAN 係咩？', ['虛擬網絡，將駁喺同一批交換器嘅裝置邏輯上分開', '伺服器專用、快啲嘅網線', '監察網絡頻寬嘅軟件'], '可以咁講：VLAN 喺同一套硬件上面將網絡邏輯分隔（電腦、電話、訪客、伺服器），更安全又清楚；唔同 VLAN 之間通訊要用路由器或者第三層交換器。'],
        ['你點樣幫電腦部署系統映像？', ['經網絡（用 MECM 或者 WDS 做 PXE）或者 USB 手指部署標準映像，然後檢查', '將同事個硬碟複製落新電腦，再改個名', '自己手動裝 Windows，其餘留俾用戶搞'], '可以咁講：經網絡（PXE 開機，MECM/SCCM 或者 WDS）或者 USB 手指部署標準映像，再裝應用程式、加入網域同檢查。而家亦可以用 Windows Autopilot 配合 Intune，唔使映像都準備到新電腦。'],
        ['裝置註冊（enrollment）係咩？', ['將裝置登記入管理工具（Intune、Jamf 等），自動套用設定、程式同安全原則', '幫用戶開個人應用程式商店帳戶', '交機之前幫裝置充電同更新系統'], '可以咁講：註冊之後，裝置會自動攞到設定同程式；唔見咗嘅話，可以遙距鎖機或者清除資料。'],
        ['你將密碼放喺邊？', ['放喺公司認可嘅密碼管理工具，用一個夠強嘅主密碼保護', '放喺桌面一個加咗密嘅 Excel 檔案，方便搵', '放喺私人電腦嘅瀏覽器，等佢自己記住'], '可以咁講：用加密嘅密碼庫（例如 KeePass 或者公司揀嘅工具），每個帳戶用唔同密碼，有雙重驗證就開。'],
        ['好嘅備份策略係點？', ['3-2-1 原則：3 份副本，2 種唔同媒體，其中 1 份放喺外面，仲要定期試還原', '喺一個長期駁住伺服器嘅外置硬碟存一份', '用 OneDrive 同步已經夠做備份'], '可以咁講：資料留 3 份，放喺 2 種唔同媒體，其中 1 份喺外面（或者離線，防勒索軟件）。試過還原，備份先有用。'],
        ['用戶要你裝被禁止嘅軟件，你點做？', ['禮貌咁拒絕，解釋原因，再介紹准用嘅工具', '幫佢裝，但淨係呢一次', '直接拒絕，唔嘥時間解釋'], '可以咁講：規則保護所有人。我會了解佢真正嘅需要，再介紹准用嘅工具（例如用 Teams 嘅螢幕分享代替被禁止嘅遙距控制軟件）。'],
        ['兩位老師同時打嚟：一開始上堂投影機就壞咗。', ['先去就快上堂嗰間課室，話俾另一位知我幾時到，再搵共同原因', '跟來電次序處理，乜都唔通知', '叫兩位老師都押後上堂'], '可以咁講：我按緊急程度排次序，話俾每個人知要等幾耐；同一時間出現兩單一樣嘅故障，可能有共同原因（網絡、更新、停電）。']
      ],
      tbHelp: [['outils', '工具箱：回覆範本、工單分類、說明、指令'], ['incident', '情境演練：事故定請求？'], ['onedrive', '情境演練：OneDrive、SharePoint 同 Teams'], ['mfa', '情境演練：雙重驗證'], ['technique', '情境演練：技術面試問題']]
    },
    ko: {
      tbBtn: '도구 상자', tbTitle: 'IT 기술자의 도구 상자',
      tbSub: '답변 템플릿, 티켓 분류, 사용자 안내서, 자주 쓰는 명령어. 오프라인에서도 작동합니다.',
      tbTabs: ['답변 템플릿', '장애 또는 요청', '사용자 안내', '명령어'], tbCopy: '복사',
      tbFill: '답변을 복사한 뒤, 보내기 전에 [대괄호] 안의 내용을 바꾸세요.',
      tbTpl: [
        ['접수 확인', '[이름]님, 안녕하세요.\n\n요청이 접수되었으며 티켓 번호는 [번호]입니다. 제가 처리 중이며 [오늘 / 내일 오전]까지 다시 연락드리겠습니다.\n\n감사합니다.\n[내 이름], IT 지원팀'],
        ['추가 정보 요청', '[이름]님, 안녕하세요.\n\n요청을 빨리 처리할 수 있도록 다음 내용을 알려 주세요.\n– 무엇이 안 되는지, 오류 메시지 (스크린샷이면 충분합니다)\n– 언제부터인지\n– 어떤 기기에서인지\n– 동료들도 같은 문제가 있는지\n\n감사합니다.\n[내 이름], IT 지원팀'],
        ['문제 해결', '[이름]님, 안녕하세요.\n\n문제가 해결되었습니다: [처리한 내용을 한 문장으로].\n확인 부탁드립니다. 회신이 없으면 [날짜]에 티켓이 종료됩니다. 문제가 다시 생기면 티켓을 다시 열 수 있습니다.\n\n감사합니다.\n[내 이름], IT 지원팀'],
        ['다른 팀으로 이관', '[이름]님, 안녕하세요.\n\n요청하신 건은 [담당 팀]의 처리가 필요합니다. 이미 확인한 내용과 함께 티켓을 넘겼으니 다시 설명하실 필요가 없습니다. 담당 팀에서 직접 연락드릴 것입니다.\n\n감사합니다.\n[내 이름], IT 지원팀'],
        ['무응답 후속 연락', '[이름]님, 안녕하세요.\n\n요청 [번호] 건으로 다시 연락드립니다. 회신이 없으면 문제가 해결된 것으로 보고 [날짜]에 티켓을 종료하겠습니다. 이 메일에 답장하시면 다시 열 수 있습니다.\n\n감사합니다.\n[내 이름], IT 지원팀'],
        ['대규모 장애 발생 중', '안녕하세요.\n\n현재 [해당 서비스]에 장애가 발생했습니다. 담당 팀이 최대한 빨리 복구하고 있습니다. 새 티켓을 만들 필요는 없으며, 정상화되는 대로 바로 알려 드리겠습니다.\n\n양해해 주셔서 감사합니다.\nIT 지원팀']
      ],
      tbKindDef: '장애: 잘 되던 서비스가 고장 나거나 저하됨. 요청: 무언가를 추가하거나 변경함. 요청도 긴급할 수 있습니다.',
      tbKindQ: [
        ['잘 되던 서비스가 고장 나거나 저하되었나요?', ['예', '아니요, 무언가를 추가하거나 변경해야 합니다']],
        ['영향: 몇 명이 영향을 받나요?', ['큼: 여러 명 또는 부서 전체', '작음: 한 명이거나 우회 방법이 있음']],
        ['긴급도: 얼마나 기다릴 수 있나요?', ['긴급: 업무가 막혔거나 마감이 임박함', '긴급하지 않음: 업무를 계속할 수 있음']]
      ],
      tbKindWait: '세 가지 질문에 답하면 유형과 우선순위가 나옵니다.',
      tbAdvice: ['즉시 처리하고, 관리자에게 알리고, 영향을 받는 사용자에게 공지합니다.', '당일 안에 처리하고 사용자에게 예상 시간을 알려 줍니다.', '일정을 잡은 뒤 사용자에게 처리 시점을 알려 줍니다.'],
      tbLvl: [['큼', '작음'], ['긴급', '긴급하지 않음']],
      tbSum: (ty, im, ur, pr) => `유형: ${ty} · 영향: ${im} · 긴급도: ${ur} · 우선순위: ${pr}`, tbAgain: '새 티켓',
      tbSheets: [
        ['OneDrive: 주문형 파일', 'OneDrive 파일은 온라인에만 두어 디스크를 채우지 않을 수 있습니다. 각 파일 옆의 아이콘이 파일의 위치를 알려 줍니다.', [
          '☁️ 구름: 파일이 온라인에만 있습니다. 공간을 차지하지 않지만 열려면 인터넷이 필요합니다.',
          '✅ 흰 바탕의 초록 체크: 열 때 다운로드되었습니다. 인터넷 없이도 열립니다.',
          '🟢 꽉 찬 초록 원: “이 디바이스에 항상 유지”가 선택되어 파일이 컴퓨터에 계속 남아 있습니다.',
          '오프라인으로 작업하려면: 폴더를 마우스 오른쪽 단추로 클릭한 뒤 “이 디바이스에 항상 유지”를 선택합니다.',
          '공간을 확보하려면: 마우스 오른쪽 단추로 클릭한 뒤 “공간 확보”를 선택합니다. 파일은 OneDrive에 그대로 있습니다.']],
        ['OneDrive, SharePoint, Teams 중 어디에?', '세 가지 도구, 세 가지 용도입니다.', [
          'OneDrive: 내 업무 파일로, 필요할 때마다 공유합니다.',
          'SharePoint: 부서나 프로젝트의 파일로, 팀 전체가 사용합니다.',
          'Teams: 팀 협업용입니다. 채널의 파일은 팀의 SharePoint 사이트에 저장됩니다.',
          '공유할 때는 첨부 파일 대신 링크를 보내세요. 모두 같은 버전으로 작업합니다.',
          '실수로 파일을 삭제했나요? OneDrive나 SharePoint 사이트의 휴지통을 확인하세요.']],
        ['2단계 인증', '비밀번호를 도난당해도 계정을 보호해 줍니다.', [
          '휴대폰을 바꾸기 전에 이전 휴대폰을 보관하세요. 새 휴대폰을 승인할 때 필요합니다.',
          '계정의 보안 설정에서 새 휴대폰을 추가한 뒤 테스트하세요.',
          '휴대폰을 잃어버렸나요? IT 지원팀에 연락하세요. 초기화 전에 본인 확인을 합니다.',
          '직접 요청하지 않은 승인 요청이 왔나요? 거부하고 IT 지원팀에 알리세요.',
          '인증 코드는 누구에게도, IT 지원팀에게도 알려 주지 마세요.']],
        ['비밀번호와 업무용 PC', '몇 가지 간단한 습관으로 계정을 보호할 수 있습니다.', [
          '복잡한 비밀번호보다 긴 비밀번호가 낫습니다. 서로 관련 없는 단어 여러 개를 쓰세요.',
          '계정마다 다른 비밀번호를 쓰고, 비밀번호 관리자에 저장하세요.',
          '누구도, IT 지원팀도 비밀번호를 묻지 않습니다.',
          '자리를 비울 때는 화면을 잠그세요. Windows 키 + L, Mac에서는 Control + Command + Q.',
          '의심스러울 때(수상한 링크, 가짜 사이트)는 비밀번호를 바꾸고 IT 지원팀에 알리세요.']]
      ],
      tbCmdG: ['Windows (명령 프롬프트)', 'PowerShell', 'macOS (터미널)'],
      tbCmdD: ['PC의 IP 주소, 게이트웨이, DNS 서버, MAC 주소', 'DNS 캐시 비우기', '장비가 응답하는지 확인', '장비까지의 네트워크 경로 보기', '이름이 올바른 IP 주소로 변환되는지 확인',
        'PC와 사용자에게 적용된 GPO 보기', 'GPO를 즉시 다시 적용', '로그인한 계정의 그룹 보기', '시스템 파일 검사 및 복구 (관리자 권한)', '특정 포트 테스트 (443: HTTPS)',
        '계정이 잠겼나요? 비밀번호는 언제 바뀌었나요?', '잠긴 계정 목록', '계정 잠금 해제 (본인 확인 후)', '인쇄 서비스 다시 시작', 'PC 이름, 운영 체제, 버전', 'macOS 버전', 'IP 주소 (en0: 보통 Wi-Fi)',
        'DNS 캐시 비우기', '사용 가능한 업데이트 목록', '배터리 상태'],
      tbCmdNote: 'srv01과 jdupont을 실제 이름으로 바꾸세요. Active Directory 명령에는 RSAT 도구와 충분한 권한이 필요합니다.',
      xgTag: (n, t) => `상황 ${n}/${t}`, xgNext: '다음 상황', xgEnd: '결과 보기',
      xgGood: '✓ 정답입니다.', xgBad: '✗ 정답이 아닙니다.', xgRetry: '다른 답을 골라 보세요.',
      xgDoneTitle: (ok, n) => `${n}개 중 ${ok}개를 한 번에 맞힘`, xgDoneMsg: (s, m) => `점수: ${s}/${m}.`,
      pickKindT: '장애일까, 요청일까?', pickKindD: '티켓 8개 분류: 서비스가 고장 났나요, 아니면 무언가를 추가해야 하나요?',
      kdAsk: '장애일까요, 요청일까요?', kdOpts: ['장애', '요청'],
      kdItems: [
        ['“오늘 아침부터 Outlook을 열자마자 꺼져요.”', 0, 'Outlook이 잘 되다가 이제 안 됩니다. 기존 서비스가 고장 났습니다.'],
        ['“제 PC에 사진 편집 프로그램을 설치해 주실 수 있나요?”', 1, '고장 난 것은 없습니다. 기존 환경에 소프트웨어를 추가하는 것입니다.'],
        ['“2층 프린터에 용지 걸림이 표시되고 아무것도 안 나와요.”', 0, '인쇄가 되다가 이제 안 됩니다. 장애입니다.'],
        ['“월요일에 인턴이 와요. 계정과 PC가 필요해요.”', 1, '기존 환경에 추가하는 것입니다. 요청도 긴급할 수 있습니다. 월요일에 옵니다.'],
        ['“어제 업데이트 이후로 Wi-Fi가 안 돼요.”', 0, '업데이트 전에는 연결이 됐습니다. 기존 서비스가 고장 났습니다.'],
        ['“회계팀 공유 폴더에 접근하고 싶어요.”', 1, '새 접근 권한은 기존 환경을 변경하는 것입니다. 폴더 담당자의 승인도 필요합니다.'],
        ['“10시부터 부서 전체가 인트라넷이 아주 느려요.”', 0, '서비스가 저하되었다면, 아직 작동하더라도 장애입니다.'],
        ['“모니터를 하나 더 받고 싶어요.”', 1, '장비를 추가로 요청하는 것입니다. 고장 난 것은 없습니다.']
      ],
      pickCloudT: 'OneDrive, SharePoint, Teams', pickCloudD: '파일에 관한 사용자 질문 8개: 어디에 저장하고, 어떻게 유지하고, 어떻게 공유할까요?',
      cdAsk: '어떻게 답하시겠습니까?',
      cdItems: [
        ['“제 OneDrive 파일에 작은 구름이 있어요. 파일이 어디 갔나요?”', ['온라인에 있습니다. 인터넷이 연결되면 두 번 클릭해 열 수 있습니다', '사라졌습니다. 백업에서 복원해야 합니다', '곧 삭제됩니다. 빨리 다른 곳에 복사해야 합니다'], '구름은 “온라인 전용”이라는 뜻입니다. 파일이 공간을 차지하지 않고 열 때 다운로드됩니다.'],
        ['“인터넷 없이 출장을 가는데 파일이 필요해요.”', ['폴더를 마우스 오른쪽 단추로 클릭: “이 디바이스에 항상 유지”', '출발 전에 폴더를 마우스 오른쪽 단추로 클릭: “공간 확보”', '모든 파일을 개인 메일로 보내기'], '꽉 찬 초록 원은 파일이 컴퓨터에 남아 있다는 뜻입니다. “공간 확보”는 그 반대이며, 업무 파일은 절대 개인 메일로 보내지 않습니다.'],
        ['“OneDrive 때문에 디스크가 꽉 찼어요.”', ['자주 쓰지 않는 폴더에서 “공간 확보”', 'OneDrive에서 파일을 삭제해 공간 만들기', '동기화를 멈추고 모든 파일을 바탕 화면에 복사하기'], '파일은 온라인에 남고 더 이상 공간을 차지하지 않습니다. OneDrive 폴더에서 파일을 삭제하면 온라인에서도 삭제됩니다.'],
        ['“팀 전체가 같은 문서로 작업해요. 어디에 저장하죠?”', ['부서의 SharePoint 사이트나 Teams 팀에', '문서를 만든 사람의 OneDrive에', '이 자리 저 자리로 돌리는 USB에'], 'OneDrive는 개인의 파일, SharePoint는 팀의 파일을 위한 곳입니다. 누가 떠나도 팀 파일은 남습니다.'],
        ['“Teams 채널에 파일을 올렸어요. 어디에 저장되나요?”', ['팀의 SharePoint 사이트에', '구성원 각자의 OneDrive에', '채널 메시지 안에만'], 'Teams의 모든 팀에는 SharePoint 사이트가 있습니다. 개인 채팅으로 보낸 파일은 보낸 사람의 OneDrive에 저장됩니다.'],
        ['“어제 OneDrive에서 중요한 파일을 삭제했어요.”', ['웹의 OneDrive 휴지통에서 복원하기', '사라졌으니 작업을 다시 해야 합니다', 'PC를 다시 시작하면 돌아옵니다'], '삭제한 파일은 OneDrive(또는 SharePoint 사이트) 휴지통으로 가며 일정 기간 복원할 수 있습니다.'],
        ['“동료가 제 보고서 버전을 덮어썼어요.”', ['버전 기록에서 이전 버전 복원하기', '동료에게 기억나는 대로 다시 입력하게 하기', '파일을 삭제하고 새로 만들기'], 'OneDrive와 SharePoint는 버전을 보관합니다. 마우스 오른쪽 단추로 클릭하고 “버전 기록”에서 “복원”을 선택합니다.'],
        ['“협력사에 200MB 파일을 보내야 해요.”', ['외부 공유가 허용된다면 OneDrive 링크로 공유하기', '파일을 쪼개서 메일 열 통으로 보내기', '인터넷에서 찾은 전송 사이트에 올리기'], '공유 링크를 쓰면 첨부 파일이 너무 커지지 않고 통제도 유지됩니다. 권한을 정하고 접근을 회수할 수 있습니다.']
      ],
      pickMfaT: '2단계 인증', pickMfaD: '로그인이 막히거나 걱정하는 사용자의 전화 8통: 보안을 약하게 하지 않으면서 도와주세요.',
      mfAsk: '어떻게 하시겠습니까?',
      mfItems: [
        ['“새 휴대폰이 생겼어요. 예전 휴대폰도 아직 돼요.”', ['예전 휴대폰이 될 때 새 휴대폰을 추가하고 테스트하기', '아무것도 확인하지 않고 2단계 인증 초기화하기', '2단계 인증을 끄라고 권하기'], '예전 휴대폰이 되는 동안에는 사용자가 직접 새 방식을 승인할 수 있습니다. 가장 간단하고 안전합니다.'],
        ['“휴대폰을 잃어버려서 로그인을 못 해요.”', ['본인 확인 후 절차에 따라 초기화하기', '진심인 것 같으니 바로 초기화하기', '사용자가 알려 준 메일 주소로 코드 보내기'], '공격자가 사용자인 척할 수 있습니다. 초기화 전에는 내부 절차로 본인 확인을 합니다.'],
        ['“로그인하지 않았는데 승인 요청이 계속 와요.”', ['모두 거부하고, 비밀번호를 바꾸고, 보안팀에 알리기', '알림이 멈추도록 한 번 승인하기', '앱 알림 끄기'], '누군가 비밀번호를 알고 사용자가 지쳐서 승인하기를 노리는 것일 수 있습니다. 거부하고, 비밀번호를 바꾸고, 신고합니다.'],
        ['“앱의 코드가 매번 거부돼요.”', ['휴대폰 시간이 자동으로 설정되어 있는지 확인하기', '앱을 바로 삭제하게 하기', '내일까지 기다렸다가 다시 하라고 하기'], '6자리 코드는 30초마다 바뀝니다. 휴대폰 시간이 틀리면 코드도 틀립니다. 앱을 삭제하면 저장된 계정을 잃습니다.'],
        ['“해외인데 모바일 데이터가 없어요.”', ['앱에 표시된 코드 사용하기: 네트워크 없이도 됩니다', '여행하는 동안 2단계 인증 끄기', '누가 전화했는지 확인하지 않고 백업 코드 불러 주기'], '임시 코드는 휴대폰이 직접 계산합니다. 네트워크가 없어도 작동합니다.'],
        ['“IT 지원팀이라는 사람이 전화로 제 코드를 물었어요.”', ['코드는 절대 묻지 않는다고 말하고 그 전화를 신고하기', '확인 절차라서 정상이라고 답하기', '그 동료에게 다시 전화해 확인하라고 하기'], '인증 코드는 누구에게도 알려 주지 않습니다. 전형적인 사기이므로 보안팀에 알립니다.'],
        ['“너무 번거로워요. 2단계 인증을 없애 주세요.”', ['계정을 보호한다고 설명하고 더 쉽게 쓰도록 돕기', '이번 한 번만 꺼 주기', '내 일이 아니라고 답하기'], '보안 규칙은 우회하지 않습니다. 목적을 설명하고 사용자가 불편 없이 쓰도록 돕습니다.'],
        ['“2단계 인증이 처음이라 하나도 모르겠어요.”', ['단계별로 안내하고 안내서를 보내 주기', '인터넷에서 찾아보라고 하기', '사용자의 비밀번호로 대신 설정해 주기'], '다음에는 사용자가 혼자 할 수 있도록 안내하고, 사용자의 비밀번호는 절대 쓰지 않습니다. 명확한 안내서가 추가 문의를 줄입니다.']
      ],
      pickIvT: '기술 면접 질문', pickIvD: 'IT 기술자 면접에서 실제로 나온 질문: 가장 좋은 답을 고르고 말하는 법을 익히세요.',
      ivAsk: '가장 좋은 답은 무엇일까요?', ivTag: (n, t) => `질문 ${n}/${t}`, ivNext: '다음 질문',
      ivItems: [
        ['DNS와 DHCP의 차이는 무엇인가요?', ['DNS는 이름을 IP 주소로 바꾸고, DHCP는 기기에 IP 주소를 자동으로 줍니다', 'DNS는 기기에 IP 주소를 주고, DHCP는 이름을 IP 주소로 바꿉니다', '둘은 로컬 네트워크를 관리하는 같은 서비스의 다른 이름입니다'], '이렇게 말하세요: DNS는 네트워크의 전화번호부입니다(이름 → IP 주소). DHCP는 IP 주소, 서브넷 마스크, 게이트웨이, DNS 서버 같은 네트워크 설정을 정해진 기간(임대) 동안 나눠 줍니다.'],
        ['네트워크에 모르는 컴퓨터가 연결되어 있습니다. 어떻게 하시겠습니까?', ['끄지도 만지지도 않고, 보안팀과 관리자에게 알리고, 지시에 따라 격리한 뒤 모두 기록합니다', '전원을 켜서 안에 무엇이 있는지 보고, 다음 조치를 혼자 정합니다', '그대로 둡니다. 네트워크에 연결됐다면 누군가 허가했을 것입니다'], '이렇게 말하세요: 침입일 수 있습니다. 흔적을 보존하고, 바로 알리고, 지시에 따라 격리하고(케이블 분리 또는 스위치 포트 차단), DHCP 임대 기록이나 스위치에서 주소를 찾습니다. 보안 시설에서는 허가 없이 사진을 찍지 않습니다.'],
        ['Active Directory란 무엇인가요?', ['중앙 디렉터리입니다. 계정, 그룹, 컴퓨터, 권한을 관리하고 한 번의 로그인으로 모두 씁니다', '사용자의 메일 주소를 관리하는 Microsoft 메일 서비스입니다', '공용 문서를 보관하는 서버의 공유 폴더입니다'], '이렇게 말하세요: Microsoft의 디렉터리 서비스로, 계정, 그룹, 컴퓨터, 권한을 중앙에서 관리하고 로그인을 인증하며(도메인 컨트롤러) GPO를 적용할 수 있게 해 줍니다.'],
        ['GPO란 무엇인가요? 예를 들어 주세요.', ['OU 안의 컴퓨터나 계정에 자동으로 적용되는 규칙입니다. 예: 네트워크 드라이브 연결, 화면 잠금', '같은 비밀번호와 폴더를 함께 쓰는 사용자 그룹입니다', 'Active Directory를 보호하려고 서버에 설치한 백신입니다'], '이렇게 말하세요: 그룹 정책은 조직 단위(OU)에 적용됩니다. 프린터, 네트워크 드라이브, 배경 화면, 비밀번호 규칙 등. gpresult /r로 확인하고 gpupdate /force로 강제 적용합니다.'],
        ['VPN이란 무엇인가요?', ['기기와 회사 네트워크 사이의 암호화된 터널로, 원격에서 안전하게 일할 수 있게 합니다', '사무실과 회의실 전용의 더 빠른 Wi-Fi 네트워크입니다', 'PC에서 위험한 사이트를 차단하는 백신입니다'], '이렇게 말하세요: VPN은 인터넷 위에 암호화된 터널을 만듭니다. 원격에서도 사무실에 있는 것처럼 내부 자원(공유 폴더, 애플리케이션)에 접근할 수 있고, 통신 내용을 남이 볼 수 없습니다.'],
        ['2단계 인증이란 무엇인가요?', ['서로 다른 두 가지로 본인을 증명하는 것입니다: 내가 아는 것과 내가 가진 것', '오타를 막으려고 비밀번호를 두 번 입력하는 것입니다', '개인용과 업무용, 두 개의 계정을 따로 갖는 것입니다'], '이렇게 말하세요: 비밀번호(내가 아는 것)에 휴대폰, 앱, 보안 키(내가 가진 것)나 지문(나 자체)을 더합니다. 비밀번호가 도난당해도 그것만으로는 로그인할 수 없습니다.'],
        ['장애와 요청의 차이는 무엇인가요?', ['장애는 기존 서비스가 고장 난 것이고, 요청은 무언가를 추가하거나 바꾸는 것입니다', '장애는 항상 긴급하고, 요청은 절대 긴급하지 않습니다', '장애는 VIP가, 요청은 다른 사용자가 보냅니다'], '이렇게 말하세요: 장애는 잘 되던 서비스가 중단되거나 저하된 것이고, 요청은 소프트웨어, 권한, 장비 등을 추가하거나 변경하는 것입니다. 요청도 긴급할 수 있습니다.'],
        ['VLAN이란 무엇인가요?', ['같은 스위치에 연결된 기기들을 논리적으로 나누는 가상 네트워크입니다', '서버 전용의 더 빠른 네트워크 케이블입니다', '네트워크 대역폭을 감시하는 소프트웨어입니다'], '이렇게 말하세요: VLAN은 같은 장비 위에서 네트워크를 논리적으로 나눕니다(PC, 전화, 방문자, 서버). 더 안전하고 명확하며, VLAN 사이를 오가려면 라우터나 L3 스위치가 필요합니다.'],
        ['PC 이미지를 어떻게 배포하나요?', ['네트워크(MECM이나 WDS로 PXE)나 USB로 표준 이미지를 배포한 뒤 확인합니다', '동료의 디스크를 새 PC에 복사한 뒤 이름을 바꿉니다', 'Windows를 직접 설치하고 나머지는 사용자에게 맡깁니다'], '이렇게 말하세요: 표준 이미지를 네트워크(PXE 부팅, MECM/SCCM 또는 WDS)나 USB로 배포하고, 애플리케이션 설치, 도메인 가입, 확인을 합니다. 요즘은 Intune과 Windows Autopilot으로 이미지 없이 새 PC를 준비할 수도 있습니다.'],
        ['기기 등록(enrollment)이란 무엇인가요?', ['기기를 관리 도구(Intune, Jamf 등)에 등록해 설정, 앱, 보안을 자동으로 적용하는 것입니다', '사용자를 위해 앱 스토어 개인 계정을 만드는 것입니다', '기기를 전달하기 전에 충전하고 업데이트하는 것입니다'], '이렇게 말하세요: 등록된 기기는 설정과 앱을 자동으로 받고, 분실하면 원격으로 잠그거나 지울 수 있습니다.'],
        ['비밀번호는 어디에 보관하나요?', ['회사가 승인한 비밀번호 관리자에, 강력한 마스터 비밀번호로 보호해 보관합니다', '빨리 찾을 수 있게 바탕 화면의 암호 걸린 Excel 파일에 보관합니다', '개인 PC의 브라우저가 알아서 기억하게 합니다'], '이렇게 말하세요: 암호화된 금고(예: KeePass 또는 회사가 정한 도구)를 쓰고, 계정마다 다른 비밀번호를 쓰고, 가능하면 2단계 인증을 켭니다.'],
        ['좋은 백업 전략은 무엇인가요?', ['3-2-1 규칙: 사본 3개, 서로 다른 매체 2개, 그중 1개는 외부 보관, 그리고 복원 테스트', '서버에 항상 연결된 외장 디스크에 사본 하나', 'OneDrive 동기화만으로 백업은 충분합니다'], '이렇게 말하세요: 데이터 사본 3개를 서로 다른 매체 2개에 두고, 그중 1개는 외부(또는 랜섬웨어 대비 오프라인)에 둡니다. 복원을 테스트해 봐야 의미 있는 백업입니다.'],
        ['사용자가 금지된 프로그램을 설치해 달라고 합니다. 어떻게 하시겠습니까?', ['정중히 거절하고 이유를 설명한 뒤 허용된 도구를 제안합니다', '이번 한 번만 설치해 줍니다', '설명할 시간 없이 거절합니다'], '이렇게 말하세요: 규칙은 모두를 보호합니다. 실제 필요가 무엇인지 듣고 허용된 도구를 제안합니다(예: 금지된 원격 제어 프로그램 대신 Teams 화면 공유).'],
        ['두 교사가 동시에 전화했습니다. 수업 시작과 함께 프로젝터가 고장 났습니다.', ['곧 시작하는 수업에 먼저 가고, 다른 교사에게 도착 시간을 알리고, 공통 원인을 찾습니다', '아무에게도 알리지 않고 전화 온 순서대로 처리합니다', '두 교사 모두에게 수업을 미루라고 합니다'], '이렇게 말하세요: 긴급도에 따라 우선순위를 정하고, 모두에게 얼마나 걸리는지 알립니다. 같은 고장이 동시에 두 건이면 공통 원인(네트워크, 업데이트, 정전)이 있을 수 있습니다.']
      ],
      tbHelp: [['outils', '도구 상자: 답변 템플릿, 티켓 분류, 안내서, 명령어'], ['incident', '실무 시나리오: 장애일까, 요청일까?'], ['onedrive', '실무 시나리오: OneDrive, SharePoint, Teams'], ['mfa', '실무 시나리오: 2단계 인증'], ['technique', '실무 시나리오: 기술 면접 질문']]
    }
  };
  for (const k of Object.keys(D)) {
    const T = L[k], d = D[k]; if (!T) continue;
    Object.assign(T, d);
    const H = T.tHelp;
    if (Array.isArray(H)) { let at = H.findIndex(x => x[0] === 'reflexes'); at = at < 0 ? H.length : at + 1; for (const h of d.tbHelp) if (!H.some(x => x[0] === h[0])) H.splice(at++, 0, h); }
  }
})(window.JG_I18N || {});

/* Logique du lot 92, appelée par app.js avec ses outils internes ($, t, fenêtres, copie, sons, scores…) */
window.JG_LOT92 = function (A) {
  'use strict';
  const { $, t, openPanel, closePanels, closeTerm, copyText, toast, SND, store, shuffle, optBtn, bestOf } = A;
  const mk = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; };
  const copyBtn = (get, label) => {
    const b = mk('button', 'chip-btn tb-copy', t('tbCopy')); b.type = 'button'; if (label) b.setAttribute('aria-label', label);
    b.addEventListener('click', () => copyText(get()).then(ok => { toast(t(ok ? 'copied' : 'copyFail')); if (ok) SND.key(); }));
    return b;
  };

  /* ---------- Boîte à outils : 4 onglets (réponses types, incident ou demande, fiches usager, commandes) ---------- */
  const CMDS = [[0, 'ipconfig /all'], [0, 'ipconfig /flushdns'], [0, 'ping srv01'], [0, 'tracert srv01'], [0, 'nslookup srv01'], [0, 'gpresult /r'], [0, 'gpupdate /force'], [0, 'whoami /groups'], [0, 'sfc /scannow'],
    [1, 'Test-NetConnection srv01 -Port 443'], [1, 'Get-ADUser jdupont -Properties LockedOut, PasswordLastSet'], [1, 'Search-ADAccount -LockedOut'], [1, 'Unlock-ADAccount -Identity jdupont'],
    [1, 'Restart-Service -Name Spooler'], [1, 'Get-ComputerInfo | Select-Object CsName, OsName, OsVersion'],
    [2, 'sw_vers'], [2, 'ipconfig getifaddr en0'], [2, 'sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder'], [2, 'softwareupdate -l'], [2, 'pmset -g batt']];
  let tab = Math.min(3, Math.max(0, parseInt(store.get('jg-tools-tab'), 10) || 0));
  const K = [null, null, null];
  function openTools() { closeTerm(); renderTools(); openPanel('toolPanel', 'tbTab' + tab); }
  function renderTools() {
    const tabs = $('tbTabs'), box = $('tbBody'); tabs.textContent = ''; tabs.setAttribute('aria-label', t('tbTitle'));
    t('tbTabs').forEach((name, i) => {
      const b = mk('button', null, name); b.type = 'button'; b.id = 'tbTab' + i; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'tbBody');
      b.setAttribute('aria-selected', String(i === tab)); b.tabIndex = i === tab ? 0 : -1;
      b.addEventListener('click', () => { if (tab === i) return; tab = i; store.set('jg-tools-tab', String(i)); renderTools(); $('tbTab' + i).focus({ preventScroll: true }); SND.key(); });
      tabs.append(b);
    });
    box.textContent = ''; box.setAttribute('role', 'tabpanel'); box.setAttribute('aria-labelledby', 'tbTab' + tab);
    [viewTpl, viewKind, viewSheets, viewCmds][tab](box);
  }
  $('tbTabs').addEventListener('keydown', e => {
    const n = t('tbTabs').length, k = { ArrowRight: 1, ArrowLeft: -1, Home: -99, End: 99 }[e.key]; if (!k) return;
    e.preventDefault(); $('tbTab' + (k === -99 ? 0 : k === 99 ? n - 1 : (tab + k + n) % n)).click();
  });
  function viewTpl(box) {
    box.append(mk('p', 'tb-note', t('tbFill')));
    const list = mk('div', 'faq-list tb-list');
    for (const [title, txt] of t('tbTpl')) { const d = mk('details'), row = mk('p', 'tb-row'); row.append(copyBtn(() => txt, `${t('tbCopy')} · ${title}`)); d.append(mk('summary', null, title), mk('p', 'tb-text', txt), row); list.append(d); }
    box.append(list);
  }
  function viewKind(box) {
    box.append(mk('p', 'tb-note', t('tbKindDef')));
    const segs = [], res = mk('div', 'tb-res'); res.setAttribute('role', 'status'); res.setAttribute('aria-live', 'polite');
    t('tbKindQ').forEach(([q, opts], i) => {
      const wrap = mk('div', 'tb-q'), lab = mk('p', 'tb-ql', `${i + 1}. ${q}`), seg = mk('div', 'tb-seg');
      lab.id = 'tbQ' + i; seg.setAttribute('role', 'group'); seg.setAttribute('aria-labelledby', lab.id);
      opts.forEach((o, j) => {
        const b = mk('button', 'chip-btn', o); b.type = 'button'; b.setAttribute('aria-pressed', String(K[i] === j));
        b.addEventListener('click', () => { K[i] = j; seg.querySelectorAll('button').forEach((x, m) => x.setAttribute('aria-pressed', String(m === j))); upd(); SND.key(); });
        seg.append(b);
      });
      wrap.append(lab, seg); box.append(wrap); segs.push(seg);
    });
    box.append(res);
    function upd() {
      res.textContent = ''; res.className = 'tb-res';
      if (K.some(v => v === null)) { res.append(mk('p', null, t('tbKindWait'))); return; }
      const ty = t('kdOpts')[K[0]], strong = (K[1] === 0) + (K[2] === 0), p = strong === 2 ? 0 : strong === 1 ? 1 : 2, pr = t('itPrio')[p], lv = t('tbLvl');
      const sum = t('tbSum')(ty, lv[0][K[1]], lv[1][K[2]], pr), head = mk('p', 'tb-verdict'), act = mk('p', 'tb-row'), again = mk('button', 'chip-btn', t('tbAgain'));
      res.classList.add('p' + (p + 1)); head.append(mk('b', null, ty), ' · ' + pr);
      again.type = 'button'; again.addEventListener('click', () => { K.fill(null); segs.forEach(s => s.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', 'false'))); upd(); segs[0].querySelector('button').focus(); });
      act.append(copyBtn(() => sum), again); res.append(head, mk('p', null, t('tbAdvice')[p]), act);
    }
    upd();
  }
  function viewSheets(box) {
    const list = mk('div', 'faq-list tb-list');
    for (const [title, intro, steps] of t('tbSheets')) {
      const d = mk('details'), ul = mk('ul', 'tb-steps'), row = mk('p', 'tb-row');
      for (const x of steps) ul.append(mk('li', null, x));
      row.append(copyBtn(() => `${title}\n\n${intro}\n\n${steps.map(x => '• ' + x).join('\n')}`, `${t('tbCopy')} · ${title}`));
      d.append(mk('summary', null, title), mk('p', null, intro), ul, row); list.append(d);
    }
    box.append(list);
  }
  function viewCmds(box) {
    const D = t('tbCmdD');
    t('tbCmdG').forEach((g, gi) => {
      const ul = mk('ul', 'tb-cmds'); box.append(mk('h3', 'tb-h', g), ul);
      CMDS.forEach(([cg, cmd], k) => {
        if (cg !== gi) return;
        const li = mk('li'), tx = mk('div'); tx.append(mk('code', null, cmd), mk('span', null, D[k]));
        li.append(tx, copyBtn(() => cmd, `${t('tbCopy')} · ${cmd}`)); ul.append(li);
      });
    });
    box.append(mk('p', 'tb-note', t('tbCmdNote')));
  }

  /* ---------- 4 mises en situation à choix : une seule bonne réponse, 10 points du premier coup, 5 après une erreur ---------- */
  const GM = {
    kdPanel: { p: 'kd', data: 'kdItems', key: 'jg-kind-best', n: 8, fixed: 'kdOpts', tag: 'xgTag', nx: 'xgNext' },
    cdPanel: { p: 'cd', data: 'cdItems', key: 'jg-cloud-best', n: 8, tag: 'xgTag', nx: 'xgNext' },
    mfPanel: { p: 'mf', data: 'mfItems', key: 'jg-mfa-best', n: 8, tag: 'xgTag', nx: 'xgNext' },
    ivPanel: { p: 'iv', data: 'ivItems', key: 'jg-iv-best', n: 10, tag: 'ivTag', nx: 'ivNext' }
  };
  const S = {};
  const item = pid => t(GM[pid].data)[S[pid].list[S[pid].i].k];
  function open(pid) {
    const g = GM[pid]; closeTerm();
    S[pid] = { list: shuffle(t(g.data).map((x, k) => k)).slice(0, g.n).map(k => ({ k, order: g.fixed ? [0, 1] : shuffle([0, 1, 2]) })), i: 0, score: 0, ok: 0, wrong: false, done: false };
    show(pid); openPanel(pid, null); SND.level();
  }
  function show(pid) {
    const g = GM[pid], s = S[pid], c = item(pid), p = g.p, opts = g.fixed ? t(g.fixed) : c[1], good = g.fixed ? c[1] : 0, box = $(p + 'Opts'); s.wrong = false;
    $(p + 'Tag').textContent = t(g.tag)(s.i + 1, s.list.length); $(p + 'Score').textContent = t('qzPts')(s.score);
    $(p + 'Title').textContent = c[0]; $(p + 'AskL').hidden = false; box.textContent = ''; box.hidden = false;
    for (const j of s.list[s.i].order) box.append(optBtn(opts[j], b => answer(pid, j === good, b)));
    $(p + 'Expl').hidden = true; $(p + 'Next').hidden = true;
  }
  function answer(pid, good, btn) {
    const g = GM[pid], s = S[pid], p = g.p, ex = $(p + 'Expl'); ex.hidden = false;
    if (!good) { s.wrong = true; btn.classList.add('bad'); btn.disabled = true; SND.wrong(); ex.className = 'tk-expl ko'; ex.textContent = t('xgBad') + ' ' + t('xgRetry'); return; }
    btn.classList.add('good'); SND.block(); s.score += s.wrong ? 5 : 10; if (!s.wrong) s.ok++;
    $(p + 'Opts').querySelectorAll('button').forEach(b => { b.disabled = true; });
    ex.className = 'tk-expl ok'; ex.textContent = t('xgGood') + ' ' + item(pid)[2]; $(p + 'Score').textContent = t('qzPts')(s.score);
    const nx = $(p + 'Next'); nx.hidden = false; nx.textContent = s.i < s.list.length - 1 ? t(g.nx) : t('xgEnd'); nx.focus();
  }
  function next(pid) {
    const g = GM[pid], s = S[pid], p = g.p;
    if (!s || s.done) { open(pid); return; }
    if (s.i < s.list.length - 1) { s.i++; show(pid); return; }
    const n = s.list.length, best = bestOf(g.key, s.score);
    $(p + 'Tag').textContent = t('qzDoneTag'); $(p + 'Title').textContent = t('xgDoneTitle')(s.ok, n); $(p + 'Opts').hidden = true; $(p + 'AskL').hidden = true;
    const ex = $(p + 'Expl'); ex.hidden = false; ex.className = 'tk-expl'; ex.textContent = t('xgDoneMsg')(s.score, n * 10) + ' ' + t('pnBest')(best);
    s.done = true; const nx = $(p + 'Next'); nx.textContent = t('again') || '↻'; nx.focus(); SND.end();
  }
  for (const pid of Object.keys(GM)) { const p = GM[pid].p; $(p + 'Next').addEventListener('click', () => next(pid)); $(p + 'Quit').addEventListener('click', closePanels); }
  for (const [id, pid] of [['pickKind', 'kdPanel'], ['pickCloud', 'cdPanel'], ['pickMfa', 'mfPanel'], ['pickIv', 'ivPanel']]) $(id).addEventListener('click', () => open(pid));
  $('openTools').addEventListener('click', openTools); $('tbClose').addEventListener('click', closePanels);
  return {
    openTools, open,
    ok: pid => { const g = GM[pid], c = item(pid); return g.fixed ? t(g.fixed)[c[1]] : c[1][0]; },
    pen: pid => { if (S[pid]) S[pid].wrong = true; },
    score: pid => S[pid] ? [S[pid].score, S[pid].list.length * 10] : null,
    lang: () => { if ($('toolPanel').classList.contains('open')) renderTools(); }
  };
};
