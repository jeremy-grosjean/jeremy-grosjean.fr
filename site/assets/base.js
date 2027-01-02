/* jeremy-grosjean.fr — Lot 127 : la base de 200 pannes. Chargée seulement à sa première ouverture, puis disponible sans Internet.
   Le texte se corrige directement ici. Une ligne par information :
     = rayon   # identifiant Titre   ~ autres mots, pour la recherche   ? cause la plus fréquente   - un geste   > quand transmettre, et avec quoi
   La recherche comprend les mots de tous les jours (« mon ordi rame ») et une faute de frappe. Rien n'est envoyé. */
'use strict';
window.JG_BASE = function () {
  const TEXTE = `
=win 🪟 Démarrage et Windows
#ecran-noir L’écran reste noir au démarrage
~rien ne s’affiche, pas d’image, écran éteint, ventilateur qui tourne
?L’écran est éteint, débranché ou réglé sur la mauvaise entrée. Plus rarement, c’est l’affichage de Windows qui s’est figé.
-Vérifiez que le voyant de l’écran est allumé et que son câble est enfoncé aux deux bouts.
-Tapez Win + Ctrl + Maj + B : un bip ou un clignotement dit que l’affichage a redémarré.
-Tapez Win + P, puis flèche du bas et Entrée, pour changer d’écran.
-Maintenez le bouton d’alimentation 10 secondes, attendez un instant, puis rallumez.
>Noir aussi avec un autre écran et un autre câble : la carte graphique ou la carte mère est à vérifier.
#pas-allume L’ordinateur ne s’allume pas du tout
~mort, aucun voyant, ne réagit pas, bouton sans effet, pas de courant
?Le courant n’arrive pas : prise, multiprise, chargeur ou batterie vide.
-Essayez une autre prise, directement au mur, sans multiprise.
-Sur une tour, l’interrupteur à l’arrière, près du câble, doit être sur I.
-Sur un portable, laissez le chargeur branché 15 minutes, puis réessayez.
-Débranchez tout, maintenez le bouton 30 secondes, rebranchez et rallumez.
>Aucun voyant avec un autre chargeur : l’alimentation ou la carte mère est à vérifier.
#redemarre-boucle L’ordinateur redémarre sans arrêt
~boucle, tourne en rond, redémarre tout seul au démarrage
?Une mise à jour, un pilote ou un appareil branché empêche Windows de finir son démarrage.
-Débranchez clés USB, disques, imprimante et station d’accueil, puis rallumez.
-Après deux ou trois démarrages ratés, Windows ouvre ses outils de réparation : laissez-le faire.
-Choisissez Dépannage, Options avancées, puis Désinstaller des mises à jour.
-Au même endroit, essayez Restauration du système, si un point existe.
>Une clé BitLocker est demandée, ou rien n’y fait : ne réinstallez pas, vos fichiers sont sans doute encore là.
#ecran-bleu Écran bleu, ou noir, avec un code d’arrêt
~bsod, stop, plantage de windows, erreur bleue, frimousse
?Un pilote, une mise à jour ou un composant qui lâche. Sur un Windows 11 à jour, cet écran est devenu noir.
-Photographiez le code d’arrêt, en majuscules, et le nom du fichier s’il y en a un.
-Laissez redémarrer. C’est la première fois ? Notez l’heure et continuez.
-Débranchez ou désinstallez ce que vous avez ajouté récemment.
-Ouvrez Paramètres, Windows Update, et installez ce qui attend.
>Deux fois dans la semaine : transmettez les codes et les heures.
#cle-bitlocker Windows demande une clé de récupération
~bitlocker, 48 chiffres, écran bleu clé, disque chiffré
?Le disque est protégé, et Windows a remarqué un changement : BIOS mis à jour, réglage ou pièce remplacée.
-Notez les 8 premiers caractères de l’identifiant affiché à l’écran.
-PC personnel : depuis un autre appareil, cherchez la clé dans votre compte Microsoft, page « Clés de récupération BitLocker ».
-PC du travail : demandez la clé au support, qui vérifiera votre identité.
-Tapez les 48 chiffres. Les tirets se mettent tout seuls.
>La clé est redemandée à chaque démarrage : le support doit remettre la protection en ordre.
#maj-bloquee Une mise à jour tourne depuis des heures
~windows update, bloqué à 30 %, ne pas éteindre, interminable
?Une grosse mise à jour peut durer plus d’une heure, avec un pourcentage longtemps figé.
-Laissez l’ordinateur branché et allumé. Ne coupez rien avant deux heures sans aucun changement.
-Regardez le voyant du disque : s’il clignote, attendez encore.
-Figé depuis plus de deux heures ? Maintenez le bouton d’alimentation 10 secondes, puis rallumez.
-Au redémarrage, Windows termine la mise à jour ou l’annule tout seul.
>Deux échecs de suite : notez le code en 0x8, dans Windows Update, Historique des mises à jour.
#maj-erreur Windows Update affiche une erreur
~0x80070002, 0x800f, échec de la mise à jour, réessayer
?Un téléchargement abîmé, un disque presque plein ou une connexion qui coupe.
-Vérifiez qu’il reste au moins 20 Go libres sur le disque C.
-Redémarrez, puis ouvrez Paramètres, Windows Update, Rechercher des mises à jour.
-Lancez l’aide : Paramètres, Système, Résolution des problèmes, Autres utilitaires, Windows Update.
-PC du travail : les mises à jour peuvent être réglées par l’organisation, ne forcez pas.
>Même code après un redémarrage : transmettez-le en entier, avec son 0x au début.
#menu-demarrer Le menu Démarrer ou la barre du bas ne répond plus
~barre des tâches figée, clic sans effet, bureau bloqué, explorateur
?L’Explorateur Windows, qui dessine le bureau, s’est figé.
-Tapez Ctrl + Maj + Échap pour ouvrir le Gestionnaire des tâches.
-Cherchez « Explorateur Windows », faites un clic droit, puis Redémarrer.
-Le Gestionnaire ne s’ouvre pas ? Ctrl + Alt + Suppr, puis le bouton d’arrêt en bas à droite, Redémarrer.
-Installez les mises à jour en attente.
>Cela revient chaque jour : notez depuis quand, et quel logiciel venait d’être installé.
#barre-taches La barre des tâches a disparu
~barre du bas, masquée, icônes au milieu, plein écran
?Le masquage automatique est activé, ou une application est en plein écran.
-Amenez la souris tout en bas : si la barre apparaît, elle est seulement masquée.
-Tapez F11 pour quitter le plein écran d’un navigateur.
-Ouvrez Paramètres, Personnalisation, Barre des tâches, puis Comportements de la barre des tâches.
-Décochez « Masquer automatiquement la barre des tâches ». L’alignement à gauche ou au centre se règle au même endroit.
>Réglages grisés : ils sont fixés par l’organisation.
#icones-bureau Mes icônes ont disparu du bureau
~bureau vide, plus de raccourcis, fichiers du bureau
?L’affichage des icônes est coupé, ou le bureau est maintenant rangé dans OneDrive.
-Clic droit sur le bureau, Affichage, puis « Afficher les éléments du Bureau ».
-Cherchez dans OneDrive, dossier Bureau : vos fichiers y sont peut-être.
-Vérifiez votre nom dans le menu Démarrer : êtes-vous dans la bonne session ?
-Redémarrez l’ordinateur.
>Un message parle de « profil temporaire » : n’enregistrez rien et lisez la fiche de ce nom.
#profil-temporaire « Vous êtes connecté avec un profil temporaire »
~bureau vide, réglages perdus, session neuve, profil
?Windows n’a pas pu ouvrir votre profil et vous en prête un provisoire.
-Ne créez aucun fichier : tout disparaît à la fermeture de la session.
-Choisissez Redémarrer, et non Arrêter, puis reconnectez-vous.
-Au travail, attendez une minute avant d’ouvrir la session : le réseau est parfois en retard.
>Encore provisoire : le support répare le profil. Vos fichiers sont presque toujours intacts.
#langue-clavier Le clavier écrit de mauvaises lettres
~qwerty, azerty, a à la place de q, clavier anglais, eng
?Le clavier est passé en anglais : Q s’affiche à la place de A, et W à la place de Z.
-Regardez près de l’horloge : il doit être écrit FRA, et non ENG.
-Tapez Win + Espace jusqu’à retrouver « Français ».
-Des chiffres à la place des lettres ? Appuyez sur Verr Num, parfois avec Fn sur un portable.
-Pour retirer l’anglais : Paramètres, Heure et langue, Langue et région.
>Avant l’ouverture de session, la langue se change en bas à droite de l’écran.
#ecran-tourne L’image de l’écran s’est retournée
~à l’envers, pivoté, penché, portrait
?Un raccourci a été tapé sans le vouloir, ou l’écran est réglé en portrait.
-Clic droit sur le bureau, Paramètres d’affichage, Orientation de l’affichage, Paysage.
-Sur certains PC, Ctrl + Alt + flèche du haut remet l’image droite.
-Sur une tablette PC, vérifiez le verrou de rotation : Win + A.
-Après le changement, cliquez sur « Conserver les modifications ».
#tout-grand Tout est devenu énorme, ou minuscule
~zoom, loupe, trop gros, trop petit, taille du texte, mise à l’échelle
?Le zoom de la page, la Loupe ou la taille de l’affichage a changé.
-Dans un navigateur, Ctrl + 0 remet la taille normale.
-Win + Échap ferme la Loupe.
-Paramètres, Système, Écran, Mise à l’échelle : reprenez la valeur « recommandée ».
-Juste en dessous, la résolution doit aussi être « recommandée ».
#heure-fausse La date ou l’heure est fausse
~horloge, décalage, pile, fuseau, certificat
?Le réglage automatique est coupé, le fuseau est mauvais, ou la pile de la carte mère est vide.
-Ouvrez Paramètres, Heure et langue, Date et heure, et activez « Régler l’heure automatiquement ».
-Vérifiez le fuseau horaire, puis touchez « Synchroniser maintenant ».
-Des sites refusent de s’ouvrir ? C’est normal avec une heure fausse : corrigez-la d’abord.
>L’heure repart en arrière à chaque démarrage : la pile de la carte mère est à changer.
#arret-bloque L’ordinateur ne s’éteint plus
~arrêter, reste allumé, met longtemps à s’éteindre
?Un logiciel ou une mise à jour retient l’arrêt.
-Fermez vos logiciels, puis choisissez Redémarrer : Windows termine ce qui restait.
-Après ce redémarrage, essayez Arrêter.
-Aucun message de mise à jour depuis 15 minutes ? Maintenez le bouton 10 secondes.
>Chaque soir : notez le nom du logiciel cité à l’écran.
#veille L’ordinateur ne sort pas de veille
~ne se réveille pas, écran noir après une pause, capot fermé
?Un pilote dort encore, ou la station d’accueil ne répond plus.
-Appuyez une seule fois, brièvement, sur le bouton d’alimentation.
-Sur un portable, ouvrez l’écran et branchez le chargeur.
-Débranchez la station d’accueil, attendez 10 secondes, rebranchez-la.
-En dernier, maintenez le bouton 10 secondes. Ce qui n’était pas enregistré peut être perdu.
>Tous les jours : les pilotes et le BIOS sont à mettre à jour par le support.
#installer-logiciel Je n’ai pas le droit d’installer un logiciel
~administrateur, bloqué, smartscreen, installation refusée, uac
?Sur un PC du travail, les logiciels passent par le service informatique, pour éviter les virus.
-Ne contournez pas le blocage, même avec une version dite « portable ».
-Cherchez le logiciel dans le portail de votre organisation, s’il existe.
-Demandez-le au support : nom exact, site de l’éditeur, et pour quoi faire.
-Un logiciel équivalent est peut-être déjà autorisé : posez la question.
>PC personnel : téléchargez seulement sur le site de l’éditeur.
=lent 🐢 Lenteur et plantages
#lent L’ordinateur est lent aujourd’hui
~rame, long, sablier, rond qui tourne, ralenti
?Trop de logiciels ouverts, une mise à jour en cours, ou un PC qui n’a pas redémarré depuis longtemps.
-Choisissez Redémarrer, et non Arrêter : avec « Arrêter », Windows garde une partie en mémoire.
-Attendez trois minutes avant d’ouvrir vos logiciels.
-Ctrl + Maj + Échap, Processus : cliquez sur Processeur, Mémoire, puis Disque pour voir ce qui en prend le plus.
-Sur un portable, branchez le chargeur.
>Toujours lent le lendemain : donnez le nom du programme en tête de liste, et l’heure.
#demarrage-lent Le démarrage est très long
~dix minutes, long à s’ouvrir, lancement automatique
?Trop de logiciels se lancent tout seuls, ou le disque est ancien.
-Ctrl + Maj + Échap, puis « Applications de démarrage ».
-Désactivez ce qui ne sert pas dès le matin : musique, jeux, aides d’imprimante.
-Laissez l’antivirus, OneDrive et les outils du travail.
-Redémarrez deux fois : la première est souvent plus longue.
>Un disque mécanique (HDD) explique souvent cette lenteur : un SSD change tout.
#logiciel-fige Un logiciel ne répond plus
~freeze, bloqué, planté, ne répond pas, figé
?Il attend le réseau, un fichier ou une fenêtre cachée.
-Attendez une minute : un gros fichier met parfois longtemps à s’enregistrer.
-Alt + Tab : une fenêtre cachée attend peut-être votre réponse.
-Ctrl + Maj + Échap, choisissez le logiciel, puis Fin de tâche. Ce qui n’est pas enregistré est perdu.
-Rouvrez-le : Word, Excel et PowerPoint proposent souvent une copie récupérée.
>Toujours avec le même fichier : c’est le fichier qui est abîmé, pas l’ordinateur.
#disque-100 Le disque est à 100 %
~disque saturé, gestionnaire des tâches, hdd, lent
?Une mise à jour, l’antivirus ou la synchronisation lit tout le disque.
-Après un démarrage ou une mise à jour, laissez tourner 20 minutes.
-Dans le Gestionnaire, cliquez sur la colonne Disque pour voir le programme responsable.
-Redémarrez si rien ne baisse.
-Vérifiez qu’il reste au moins 15 % de place libre.
>Des claquements, ou des fichiers qui disparaissent : sauvegardez tout de suite, le disque lâche peut-être.
#memoire « Mémoire insuffisante »
~ram, saturée, trop d’onglets, mémoire vive
?Trop de logiciels et d’onglets sont ouverts en même temps.
-Fermez les onglets inutiles : chacun garde sa part de mémoire.
-Fermez complètement le navigateur et Teams, puis rouvrez-les.
-Enregistrez tout et redémarrez.
-Dans Excel, travaillez sur une copie sans les feuilles ni les images inutiles.
>Chaque jour, même avec peu de logiciels : l’ordinateur manque de mémoire pour ce travail.
#disque-plein « Espace disque insuffisant »
~disque plein, c: rouge, plus de place, nettoyer
?Téléchargements, corbeille, vidéos et anciennes mises à jour prennent la place.
-Videz la corbeille et le dossier Téléchargements.
-Ouvrez Paramètres, Système, Stockage, Recommandations de nettoyage.
-OneDrive : clic droit sur un dossier, « Libérer de l’espace ». Les fichiers restent en ligne.
-Activez l’Assistant stockage, au même endroit.
>Il reste moins de 5 Go après le ménage : demandez un disque plus grand ou un espace partagé.
#ventilateur Le ventilateur souffle très fort
~bruit, chauffe, chaud, souffle
?Un programme travaille beaucoup, ou l’air ne passe plus.
-Posez le portable sur une surface dure, jamais sur un lit ou un coussin.
-Ctrl + Maj + Échap : regardez ce qui occupe le processeur.
-Vérifiez que les grilles ne sont pas bouchées par la poussière.
-Éteignez et laissez refroidir 15 minutes.
>Il s’éteint tout seul, ou sa coque se déforme : débranchez-le et ne l’utilisez plus.
#eteint-seul Il s’éteint tout seul
~coupe, arrêt brutal, surchauffe, batterie
?Surchauffe, batterie usée ou alimentation trop faible.
-Notez si cela arrive sur batterie, sur secteur, ou dans les deux cas.
-Touchez le dessous : s’il est brûlant, laissez refroidir et dégagez les grilles.
-Essayez une autre prise et un autre chargeur de même puissance.
-Une vieille batterie peut tomber d’un coup de 20 % à zéro : restez branché.
>Coupure nette plusieurs fois : sauvegardez vos fichiers, puis faites vérifier l’appareil.
#navigateur-lent Le navigateur rame
~chrome lent, edge lent, firefox lent, onglets, extensions, cache
?Extensions, onglets et fichiers gardés en mémoire se sont accumulés.
-Ouvrez une fenêtre privée : si c’est rapide, une extension est en cause.
-Retirez les extensions dont vous ne vous servez pas.
-Ctrl + Maj + Suppr : effacez « Images et fichiers en cache », pas les mots de passe.
-Mettez le navigateur à jour : menu, Aide, À propos.
>Un seul site est lent, pour tout le monde : le problème vient du site.
#souris-folle La souris saute ou bouge toute seule
~pointeur, curseur fou, saccade, tremble
?Pile faible, surface brillante, poussière, ou pavé tactile touché sans le vouloir.
-Changez la pile, ou rechargez la souris.
-Posez-la sur une feuille de papier et soufflez sur le capteur.
-Branchez le petit récepteur loin d’un disque USB 3, qui peut le brouiller.
-Sur un portable, coupez le pavé tactile un instant pour comparer.
>Elle ouvre des fenêtres et clique toute seule : coupez Internet et appelez le support.
#fenetre-perdue Une fenêtre est sortie de l’écran
~hors écran, disparue, invisible, deuxième écran débranché, introuvable
?Elle est restée sur un écran qui n’est plus branché.
-Cliquez sur l’application dans la barre des tâches pour la choisir.
-Win + Maj + flèche gauche ou droite la change d’écran.
-Win + flèche du haut l’agrandit sur l’écran actuel.
-Sinon Alt + Espace, Déplacement, puis les flèches du clavier.
#logiciel-ouvre-pas Un logiciel ne s’ouvre plus
~double-clic sans effet, se ferme aussitôt, rien ne se passe
?Il tourne déjà sans se montrer, ou un de ses fichiers est abîmé.
-Ctrl + Maj + Échap : terminez toutes les lignes à son nom, puis relancez-le.
-Redémarrez l’ordinateur.
-Paramètres, Applications, Applications installées, trois points, Options avancées : Réparer, quand c’est proposé.
-PC personnel : désinstallez-le, puis réinstallez-le depuis le site de l’éditeur.
>Logiciel du travail : ne le désinstallez pas, le support a la bonne version.
#recherche-windows La recherche de Windows ne trouve rien
~indexation, rechercher, loupe, introuvable
?La liste des fichiers est en cours de préparation, ou le dossier n’en fait pas partie.
-Redémarrez : la recherche se relance avec l’ordinateur.
-Paramètres, Confidentialité et sécurité, Recherche : regardez si l’indexation est finie.
-Cherchez directement dans le bon dossier, avec la case en haut à droite de l’Explorateur.
-Essayez un seul mot du nom du fichier.
=net 🌐 Internet et Wi-Fi
#wifi-absent Le Wi-Fi a disparu
~plus de réseaux, icône avion, bouton wifi, carte réseau
?Mode avion activé, interrupteur du portable, ou carte Wi-Fi endormie.
-Win + A : le mode avion doit être éteint et le Wi-Fi allumé.
-Cherchez une touche avec une antenne, ou un petit interrupteur sur le côté.
-Redémarrez l’ordinateur.
-Lancez l’aide : Paramètres, Système, Résolution des problèmes, Autres utilitaires, Réseau et Internet.
>Aucun réseau visible alors que le téléphone en voit : le pilote ou la carte est à vérifier.
#wifi-sans-internet Connecté au Wi-Fi, mais pas d’Internet
~globe, point d’exclamation, limité, page de connexion, hôtel
?La box, le réseau ou une page de connexion bloque la sortie.
-Un autre appareil a-t-il Internet ? Non : débranchez la box 30 secondes, rebranchez, attendez 3 minutes.
-Hôtel, gare, café : ouvrez le navigateur, la page de connexion doit s’afficher.
-Coupez le VPN, puis réessayez.
-Oubliez le réseau, puis reconnectez-vous.
>Une adresse qui commence par 169.254 (commande ipconfig) : le réseau n’a pas répondu, dites-le au support.
#wifi-cle Le Wi-Fi refuse mon mot de passe
~clé wifi, impossible de se connecter à ce réseau, code box
?Une majuscule, un 0 pris pour un O, ou une ancienne clé gardée en mémoire.
-Oubliez le réseau, puis retapez la clé en touchant l’œil pour la voir.
-Vérifiez Verr Maj et la langue du clavier.
-Relisez l’étiquette de la box : 0 et O, 1 et l, B et 8 se ressemblent.
-Un téléphone déjà connecté peut partager la clé avec un QR code.
>Au travail, le Wi-Fi demande souvent votre identifiant, pas une clé.
#wifi-lent Le Wi-Fi est lent dans une pièce
~faible, une barre, chambre, loin de la box, murs, internet lent
?La distance, des murs épais, ou un appareil qui brouille.
-Comparez à côté de la box : si c’est rapide, la distance est en cause.
-Choisissez le réseau 5 GHz près de la box, 2,4 GHz plus loin.
-Posez la box en hauteur, dégagée, loin du micro-ondes.
-Pour une visio importante, branchez un câble réseau.
>Lent partout, même avec un câble : voyez avec votre opérateur.
#cable-reseau Le câble réseau ne donne rien
~rj45, ethernet, prise murale, filaire, croix rouge, pas d’internet en filaire
?Câble abîmé, prise murale non reliée, ou station d’accueil endormie.
-Regardez les petits voyants près de la prise de l’ordinateur : ils doivent s’allumer.
-Essayez un autre câble, puis une autre prise murale.
-Avec une station d’accueil, débranchez son alimentation 10 secondes.
-Redémarrez, câble branché.
>Donnez le numéro écrit sur la prise murale : le support en a besoin.
#site-refuse Un seul site ne s’ouvre pas
~page introuvable, inaccessible, ce site est inaccessible
?Le site est en panne, l’adresse est fausse, ou le navigateur garde une vieille page.
-Ouvrez un autre site : s’il marche, Internet n’est pas en cause.
-Retapez l’adresse à la main, sans passer par un ancien favori.
-Ctrl + F5 recharge la page sans la mémoire du navigateur.
-Essayez une fenêtre privée, puis le téléphone en 4G.
>Bloqué seulement au travail : demandez l’ouverture au support, avec l’adresse et la raison.
#connexion-non-privee « Votre connexion n’est pas privée »
~certificat, non sécurisé, cadenas barré, net::err_cert
?L’heure de l’ordinateur est fausse, le Wi-Fi public attend une connexion, ou le certificat du site a expiré.
-Vérifiez la date et l’heure de l’ordinateur.
-Relisez l’adresse, lettre par lettre.
-Sur un Wi-Fi public, ouvrez d’abord sa page de connexion.
-Ne forcez pas le passage, et ne tapez ni mot de passe ni carte bancaire.
>Un site du travail affiche ce message chez tout le monde : prévenez le support.
#erreurs-web Erreur 403, 404, 500 ou 503
~code d’erreur, page d’erreur, bad gateway, forbidden
?Le site répond, mais il refuse ou ne peut pas.
-404 : la page n’existe plus. Repartez de l’accueil du site.
-403 : accès interdit. Connectez-vous avec le bon compte.
-500, 502, 503 : le site est en panne ou saturé. Réessayez dans dix minutes.
-429 : trop d’essais. Attendez avant de recommencer.
>Un site du travail en 500 ou 503 : prévenez, avec l’heure exacte.
#vpn-refuse Le VPN ne se connecte pas
~forticlient, globalprotect, anyconnect, tunnel, télétravail
?Internet est absent, le mot de passe a changé, ou la demande n’est pas validée sur le téléphone.
-Ouvrez un site ordinaire pour vérifier Internet.
-Quittez complètement le VPN, puis relancez-le.
-Retapez le mot de passe, surtout s’il vient de changer.
-Validez la demande sur le téléphone, seulement si elle vient de vous.
>Notez le message et le pourcentage où il s’arrête : cela dit d’où vient le blocage.
#vpn-vide Le VPN est connecté, mais rien ne s’ouvre
~intranet inaccessible, serveur, partage, télétravail
?Les adresses internes ne sont pas trouvées, ou deux VPN se gênent.
-Coupez tout VPN personnel.
-Déconnectez le VPN, attendez 10 secondes, reconnectez-le.
-Fermez et rouvrez le navigateur.
-Ouvrez l’intranet par son adresse complète, depuis un favori sûr.
>Une seule application refuse : ce sont peut-être vos droits, pas le VPN.
#visio-saccade L’image et la voix saccadent en réunion
~coupures, voix hachée, image figée, débit
?Le débit est trop faible, ou partagé avec d’autres.
-Coupez votre caméra : la voix passe d’abord.
-Arrêtez les téléchargements et les vidéos en cours.
-Rapprochez-vous de la box, ou branchez un câble.
-En secours, rejoignez la réunion avec le téléphone en 4G ou 5G.
>Toujours aux mêmes heures : c’est la ligne, ou le réseau du bâtiment.
#partage-connexion Utiliser mon téléphone comme Internet de secours
~partage de connexion, point d’accès, hotspot, 4g, 5g
?Pratique quand la box ou le réseau tombe.
-iPhone : Réglages, Partage de connexion, puis autorisez les autres à se connecter.
-Android : Paramètres, Réseau et Internet, Point d’accès et partage de connexion.
-Sur l’ordinateur, choisissez le nom du téléphone dans la liste des Wi-Fi.
-Branchez le téléphone : le partage vide vite la batterie.
>Surveillez votre forfait : une heure de visio dépasse souvent 1 Go.
#favoris-perdus Mes favoris ont disparu
~marque-pages, barre de favoris, signets
?La barre est masquée, le profil n’est pas le bon, ou la synchronisation est coupée.
-Ctrl + Maj + B affiche ou masque la barre, dans Chrome, Edge et Firefox.
-Regardez la photo ou l’initiale du navigateur : êtes-vous dans le bon profil ?
-Reconnectez-vous au compte du navigateur et activez la synchronisation.
-Regardez aussi dans l’autre navigateur : les favoris ne sont pas communs.
#fenetre-bloquee Le site n’arrive pas à ouvrir une fenêtre
~pop-up, fenêtre surgissante, paiement, impression
?Le navigateur bloque les fenêtres qui s’ouvrent seules.
-Regardez au bout de la barre d’adresse : une petite icône signale le blocage.
-Cliquez dessus et autorisez ce site seulement.
-Recommencez l’action depuis le début.
-Sinon, essayez un autre navigateur.
>N’autorisez jamais les fenêtres d’un site que vous ne connaissez pas.
#telechargement Où est passé mon téléchargement ?
~fichier téléchargé, bloqué, dangereux, introuvable
?Il est rangé dans Téléchargements, ou retenu par la protection du navigateur.
-Ctrl + J affiche la liste des téléchargements.
-Cliquez sur l’icône de dossier pour voir où il est rangé.
-« Fichier dangereux » : ne le gardez que s’il vient d’un site connu et attendu.
-Vérifiez qu’il reste de la place sur le disque.
>Document du travail bloqué : transmettez l’adresse de la page, pas le fichier.
#connexion-boucle Le site redemande sans arrêt de me connecter
~cookies, boucle, session expirée, déconnecté
?Les cookies sont bloqués ou trop vieux, ou deux comptes se mélangent.
-Fermez tous les onglets du site, puis rouvrez-en un seul.
-Essayez une fenêtre privée : si cela marche, effacez les cookies de ce site.
-Vérifiez la date et l’heure de l’ordinateur.
-Déconnectez l’autre compte, personnel ou professionnel.
>Seulement sur un site du travail : précisez le navigateur et l’heure.
#pub-notifications Des publicités s’affichent dans un coin de l’écran
~notification, virus, pub, arnaque, fenêtre en bas à droite
?Un site a obtenu le droit d’envoyer des notifications. En général, ce n’est pas un virus.
-Ne cliquez pas sur la publicité : passez par les réglages.
-Dans les paramètres du navigateur, cherchez « notifications ».
-Retirez tous les sites que vous ne reconnaissez pas.
-Retirez aussi les extensions inconnues.
>Un numéro de téléphone s’affiche : c’est une arnaque, n’appelez pas.
#dns « Le serveur DNS ne répond pas »
~dns, nom introuvable, résolution, adresse introuvable
?Le service qui traduit les noms de sites en adresses ne répond plus.
-Un autre appareil a le même souci ? Redémarrez la box.
-Coupez le VPN et réessayez.
-Dans l’Invite de commandes, tapez ipconfig /flushdns, puis Entrée.
-Redémarrez l’ordinateur.
>Au travail, ne changez pas les adresses DNS à la main : prévenez le support.
=cpt 🔑 Comptes et mots de passe
#mdp-refuse Mon mot de passe est refusé
~incorrect, oublié, identifiant, connexion impossible, mauvais mot de passe
?Verr Maj, un clavier en anglais, ou un mot de passe changé récemment.
-Vérifiez Verr Maj et la langue du clavier.
-Touchez l’œil, au bout de la case, pour relire ce que vous tapez.
-Arrêtez-vous après trois essais : le compte peut se bloquer.
-Utilisez « Mot de passe oublié » sur la page habituelle.
>Le support ne demande jamais votre mot de passe. Il vérifie votre identité, puis vous aide à en choisir un autre.
#compte-verrouille Mon compte est verrouillé
~bloqué, trop d’essais, verrouillage
?Trop d’essais faux, souvent par un téléphone qui garde l’ancien mot de passe.
-Attendez 15 à 30 minutes : beaucoup de comptes se rouvrent seuls.
-Mettez à jour le mot de passe sur le téléphone et la tablette, messagerie et Wi-Fi.
-Fermez vos sessions ouvertes sur d’autres ordinateurs.
-Réessayez une seule fois.
>Il se rebloque tout seul : dites-le, un appareil oublié essaie encore l’ancien mot de passe.
#mdp-expire « Votre mot de passe a expiré »
~expiration, changer, renouveler
?L’organisation demande un changement à date fixe.
-Changez-le depuis l’ordinateur, jamais depuis un lien reçu par e-mail.
-Au travail : Ctrl + Alt + Suppr, Modifier un mot de passe.
-À distance, connectez d’abord le VPN.
-Mettez ensuite à jour le téléphone et la messagerie.
>Un e-mail annonce l’expiration et donne un lien : c’est souvent un piège.
#mdp-regles Mon nouveau mot de passe n’est pas accepté
~trop simple, règles, complexité, déjà utilisé
?Trop court, trop proche de l’ancien, ou contenant votre nom.
-Choisissez une phrase de plusieurs mots : elle est plus solide et plus facile à retenir.
-Ajoutez un chiffre et un signe si la règle l’exige.
-Évitez votre nom, une date et vos anciens mots de passe.
-Déjà changé aujourd’hui ? Certaines règles imposent d’attendre un jour.
>Envoyez au support la règle affichée, jamais le mot de passe essayé.
#code-absent Le code de connexion n’arrive pas
~sms, double authentification, mfa, 2fa, code de sécurité
?Le téléphone ne capte pas, le numéro a changé, ou le message a du retard.
-Attendez une minute, puis demandez un seul nouveau code : seul le dernier marche.
-Vérifiez que le téléphone capte et que le mode avion est éteint.
-Comparez le numéro : la page en montre les derniers chiffres.
-Choisissez une autre méthode sur la page de connexion.
>Numéro changé : le support vérifiera votre identité avant de le remplacer.
#code-refuse Le code de l’application est toujours refusé
~authenticator, 6 chiffres, code incorrect, décalage
?L’heure du téléphone est décalée, et les codes en dépendent.
-Réglez la date et l’heure du téléphone sur automatique.
-Attendez le code suivant, puis tapez-le tout de suite.
-Vérifiez la ligne : plusieurs comptes peuvent se ressembler.
-Essayez un code de secours, si vous en avez gardé.
>Ligne supprimée ou téléphone neuf : le compte doit être relié de nouveau.
#demande-inattendue On me demande de valider une connexion que je n’ai pas faite
~notification, approuver, refuser, inconnu, mfa
?Quelqu’un connaît votre mot de passe et essaie d’entrer.
-Refusez, et choisissez « Ce n’est pas moi » si c’est proposé.
-Changez tout de suite votre mot de passe.
-Ne validez jamais « pour que cela s’arrête ».
-Vérifiez les connexions récentes de votre compte.
>Vous avez validé par erreur : appelez le support sans attendre.
#nouveau-telephone J’ai changé de téléphone et je ne peux plus me connecter
~authenticator, authentificator, transfert, application de codes, ancien téléphone
?L’application de codes ne suit pas toujours toute seule.
-Gardez l’ancien téléphone allumé : il peut encore valider.
-Installez l’application sur le nouveau, puis ajoutez-y votre compte.
-Retirez l’ancien appareil seulement après un essai réussi.
-Sans l’ancien, choisissez une autre méthode : SMS ou code de secours.
>Plus aucune méthode : seul le support peut remettre à zéro, après avoir vérifié votre identité.
#code-pin Windows refuse mon code PIN
~code confidentiel, pin indisponible, windows hello
?Le code PIN ne vaut que sur cet ordinateur. Une mise à jour a pu l’effacer.
-Touchez « Options de connexion », puis la clé : tapez votre mot de passe.
-Une fois entré, ouvrez Paramètres, Comptes, Options de connexion, Code PIN.
-Choisissez « J’ai oublié mon code PIN » et suivez les étapes.
-Trop d’essais ? Redémarrez avant de recommencer.
>PC du travail : il faut parfois être connecté à Internet pour le recréer.
#empreinte L’empreinte ou le visage n’est plus reconnu
~windows hello, touch id, face id, capteur
?Capteur sale, doigt humide, lumière trop forte, ou mise à jour.
-Nettoyez le capteur avec un chiffon sec.
-Entrez avec le code ou le mot de passe.
-Supprimez l’empreinte ou le visage, puis enregistrez-le de nouveau.
-Ajoutez un deuxième doigt, en secours.
>L’option a disparu : un pilote ou une règle de l’organisation l’a coupée.
#mots-de-passe-navigateur Le navigateur ne propose plus mes mots de passe
~remplissage automatique, enregistrés, gestionnaire
?Un autre profil est ouvert, le réglage est coupé, ou l’adresse du site n’est pas la même.
-Vérifiez le profil utilisé, en haut de la fenêtre.
-Ouvrez les paramètres du navigateur, Mots de passe, et cherchez le nom du site.
-Relisez l’adresse : une lettre différente, et c’est peut-être un faux site.
-Changé d’ordinateur ? Activez la synchronisation.
>Le remplissage refuse une page qui « ressemble » à la vraie : n’insistez pas, c’est un signe d’hameçonnage.
#autre-session Windows affiche le nom de quelqu’un d’autre
~autre utilisateur, changer de compte, poste partagé
?Le dernier nom utilisé reste affiché.
-Cliquez sur « Autre utilisateur », en bas à gauche.
-Tapez votre identifiant complet, parfois avec le nom du domaine.
-Ne travaillez jamais dans la session d’un collègue.
-En partant, choisissez Se déconnecter : fermer l’écran ne suffit pas.
>Votre compte n’est pas accepté sur ce poste : il faut peut-être une autorisation.
#acces-refuse « Accès refusé »
~droits, autorisation, permission, dossier, application
?Votre compte marche, mais il n’a pas encore ce droit.
-Notez le nom exact du dossier ou de l’application.
-Vérifiez que vous utilisez le bon compte.
-Le droit vient d’être donné ? Fermez la session, puis rouvrez-la.
-Demandez l’accord du responsable : le support ne peut pas décider à sa place.
>Envoyez le chemin, le nom du responsable et le type d’accès : lire, ou modifier.
#compte-pirate Je crois qu’on a piraté mon compte
~intrus, piratage, messages envoyés à ma place, connexion inconnue
?Un mot de passe volé, ou déjà utilisé ailleurs.
-Changez le mot de passe depuis un appareil sûr.
-Déconnectez toutes les sessions ouvertes, dans les réglages du compte.
-Vérifiez les règles et les redirections de la messagerie : les pirates en ajoutent.
-Activez la double authentification.
>Compte du travail : appelez tout de suite, sans attendre d’être sûr.
#deux-comptes Mes deux comptes Microsoft se mélangent
~personnel, professionnel, scolaire, mauvais compte
?La même adresse peut servir à un compte personnel et à un compte professionnel.
-Choisissez « Compte professionnel ou scolaire » quand la question s’affiche.
-Utilisez une fenêtre privée pour le second compte.
-Mieux : créez un profil de navigateur par compte.
-Déconnectez celui qui ne sert pas avant d’ouvrir un lien.
>Un lien partagé refuse toujours : demandez à quelle adresse il a été envoyé.
#depart-collegue Un collègue part : que faire de ses accès ?
~départ, fermeture, boîte aux lettres, transfert
?Un compte oublié reste une porte ouverte.
-Prévenez le support avec la date exacte du départ.
-Décidez qui reprend la boîte et les dossiers, avec l’accord du responsable.
-Faites rendre l’ordinateur, le téléphone et le badge.
-N’utilisez jamais son mot de passe, même avec son accord.
>Départ immédiat : appelez, n’écrivez pas.
=mail ✉️ E-mail et agenda
#mail-attendu J’attends un e-mail qui n’arrive pas
~pas reçu, courrier indésirable, spam, perdu
?Il est dans les indésirables, rangé par une règle, ou l’adresse était fausse.
-Regardez dans Courrier indésirable, puis dans l’onglet Autres.
-Cherchez l’adresse de l’expéditeur dans toute la boîte.
-Vérifiez que votre boîte n’est pas pleine.
-Demandez à l’expéditeur s’il a reçu un message d’erreur.
>Donnez l’adresse de l’expéditeur, l’heure d’envoi et l’objet : le support peut suivre le message.
#mail-revient Mon message revient avec une erreur
~non remis, mailer-daemon, undeliverable, 550, rejeté
?Adresse fausse, boîte pleine ou message refusé.
-Relisez l’adresse, lettre par lettre.
-5.1.1 : l’adresse n’existe pas. 5.2.2 : la boîte est pleine.
-5.7.1 : le message est refusé. Ne le renvoyez pas en boucle.
-Outlook propose une vieille adresse ? Retirez-la avec la croix, puis retapez-la.
>Transmettez le message d’erreur entier, pas une photo.
#outlook-ferme Outlook ne s’ouvre plus
~chargement du profil, bloqué, plante au démarrage
?Un complément ou le fichier de données est en cause (Outlook classique).
-Ctrl + Maj + Échap : terminez toutes les lignes Outlook, puis relancez-le.
-Win + R, tapez outlook.exe /safe : s’il s’ouvre, un complément est en cause.
-Fichier, Options, Compléments, Atteindre : décochez-les, puis remettez-les un par un.
-En attendant, lisez vos messages dans le navigateur.
>Même le mode sans échec refuse : le profil Outlook est à refaire.
#outlook-deconnecte Outlook affiche « Déconnecté »
~travailler hors connexion, tentative de connexion, plus de nouveaux messages
?Le mode hors connexion est activé, ou le mot de passe a changé.
-Onglet Envoyer/Recevoir : « Travailler hors connexion » ne doit pas être enfoncé.
-Vérifiez Internet, puis le VPN si votre travail le demande.
-Alt + Tab : une fenêtre de mot de passe se cache peut-être derrière.
-Fermez Outlook complètement, puis rouvrez-le.
>Le navigateur marche, mais pas Outlook : dites-le, cela raccourcit beaucoup la recherche.
#boite-pleine Ma boîte aux lettres est pleine
~quota, saturée, espace, archive
?Pièces jointes lourdes et éléments supprimés prennent la place.
-Videz Éléments supprimés et Courrier indésirable.
-Triez par taille et supprimez les plus gros messages.
-Enregistrez les pièces jointes dans OneDrive, puis supprimez le message.
-Pensez aux Éléments envoyés : ils comptent aussi.
>Un e-mail vous propose de cliquer pour « agrandir la boîte » : c’est un piège.
#piece-jointe-lourde Ma pièce jointe est trop lourde
~20 mo, 25 mo, taille dépassée, gros fichier
?La limite est souvent de 20 à 25 Mo, et un fichier joint pèse un tiers de plus pendant le transport.
-Mettez le fichier dans OneDrive ou SharePoint, et envoyez le lien.
-Vérifiez qui peut l’ouvrir avant d’envoyer.
-Photos : réduisez-les, ou regroupez-les dans un dossier compressé.
-Document : enregistrez-le en PDF, « taille minimale ».
>Fichier confidentiel vers l’extérieur : demandez quel outil votre organisation autorise.
#rappeler-message J’ai envoyé un e-mail trop vite
~rappeler, annuler l’envoi, erreur de destinataire
?Le rappel marche seulement entre collègues de la même organisation, et si le message n’est pas encore lu.
-Ouvrez Éléments envoyés, puis double-cliquez sur le message.
-Nouvel Outlook et navigateur : « Rappeler le message ».
-Outlook classique : Fichier, Renvoyer ou rappeler, Rappeler ce message.
-Un mot d’excuse simple vaut mieux que trois rappels.
>Des données personnelles sont parties à la mauvaise personne : prévenez votre responsable tout de suite.
#mail-supprime J’ai supprimé un e-mail par erreur
~corbeille, récupérer, restaurer, archive
?Il reste plusieurs jours dans la corbeille, puis encore un peu sur le serveur.
-Ctrl + Z juste après annule la suppression.
-Ouvrez Éléments supprimés, clic droit, Déplacer, Boîte de réception.
-Corbeille déjà vidée ? Cherchez « Récupérer les éléments supprimés », en haut du dossier.
-Regardez aussi dans Archive : la touche Retour arrière y range les messages.
>Ne tardez pas : après deux à quatre semaines, il est souvent trop tard.
#recherche-mail La recherche ne trouve pas un message
~rechercher, retrouver, ancien, index, introuvable, outlook
?Elle porte sur un seul dossier, ou sa liste n’est pas à jour.
-Élargissez-la : « Toutes les boîtes aux lettres » au lieu du dossier actuel.
-Cherchez un seul mot rare, ou l’adresse de l’expéditeur.
-Essayez dans le navigateur : la recherche se fait sur le serveur.
-Triez par expéditeur ou par date, puis parcourez la liste.
>Trouvé dans le navigateur, mais pas dans Outlook : sa liste de recherche est à refaire.
#message-absence Mettre un message d’absence
~réponse automatique, vacances, congés, absent
?Chaque personne le reçoit une fois, pas à chaque e-mail.
-Outlook classique : Fichier, Réponses automatiques.
-Nouvel Outlook et navigateur : Paramètres, Comptes, Réponses automatiques.
-Réglez le début et la fin : il s’arrêtera tout seul.
-Écrivez une version courte pour l’extérieur, sans détail personnel.
>Déjà parti ? Tout se règle aussi depuis le navigateur du téléphone.
#signature-absente Ma signature n’apparaît pas
~signature mail, logo, réponses
?Elle existe, mais elle n’est pas choisie pour les nouveaux messages.
-Outlook classique : Fichier, Options, Courrier, Signatures.
-Nouvel Outlook : Paramètres, Comptes, Signatures.
-Choisissez-la pour les nouveaux messages et pour les réponses.
-Le logo manque ? Insérez-le depuis un fichier, sans le copier d’un e-mail.
>Dans certaines organisations, la signature s’ajoute seule après l’envoi.
#agenda-collegue Je ne vois pas l’agenda d’un collègue
~calendrier partagé, disponibilité, occupé
?Il n’est pas partagé avec vous, ou seulement en « libre ou occupé ».
-Dans le calendrier, choisissez Ajouter un calendrier, puis son nom.
-Des cases sans titre ? Demandez-lui de partager « tous les détails ».
-Il peut vous donner l’accès : Calendrier, Partager, votre nom.
-Fermez et rouvrez Outlook après l’invitation.
#reunion-decalee Ma réunion est à la mauvaise heure
~fuseau horaire, décalage, invitation, agenda
?Un fuseau horaire différent, sur l’ordinateur ou chez l’organisateur.
-Vérifiez le fuseau de l’ordinateur : Paramètres, Heure et langue.
-Vérifiez aussi celui du calendrier, dans les options d’Outlook.
-Demandez à l’organisateur de renvoyer l’invitation.
-Invitation introuvable ? Une fois acceptée, elle quitte la boîte de réception : regardez le calendrier.
#images-mail Les images des e-mails ne s’affichent pas
~croix rouge, télécharger les images, bloquées
?Outlook les bloque exprès : une image peut signaler que vous avez lu le message.
-Expéditeur connu : cliquez sur « Télécharger les images », en haut du message.
-Expéditeur inconnu : laissez-les bloquées.
-Message illisible ? Choisissez « Afficher dans le navigateur », s’il vient d’une source sûre.
#mail-double Je reçois chaque message en double
~doublon, deux fois, copie
?Une règle, une redirection, ou un compte ajouté deux fois.
-Regardez si les deux messages sont dans le même dossier.
-Vérifiez Règles et Transfert, dans les paramètres de la messagerie.
-Sur le téléphone, regardez si le compte est présent deux fois.
-Vous êtes peut-être à la fois dans la liste et en copie.
#mail-telephone Les e-mails n’arrivent plus sur mon téléphone
~synchronisation, outlook mobile, compte, iphone, android
?Le mot de passe a changé, ou l’économie d’énergie bloque l’application.
-Ouvrez l’application : un bandeau demande peut-être de se reconnecter.
-Coupez le mode économie d’énergie.
-Mettez l’application à jour, puis redémarrez le téléphone.
-En dernier, retirez le compte et ajoutez-le de nouveau. Une messagerie du travail garde les messages sur le serveur.
>Téléphone du travail : demandez avant de retirer le compte.
#boite-envoi Un message reste dans la Boîte d’envoi
~ne part pas, en cours d’envoi, bloqué
?Pas de connexion, ou pièce jointe trop lourde.
-Vérifiez Internet et « Travailler hors connexion ».
-Glissez le message dans Brouillons, allégez-le, puis renvoyez-le.
-Il résiste ? Passez hors connexion, redémarrez Outlook, puis supprimez-le.
-Vérifiez qu’aucun envoi différé n’est réglé.
#mauvaise-adresse Outlook propose une ancienne adresse
~saisie automatique, contact, homonyme
?Il garde en mémoire les adresses déjà tapées.
-Tapez les premières lettres, puis cliquez sur la croix à droite du mauvais nom.
-Choisissez la personne dans le carnet d’adresses.
-Corrigez la fiche du contact si elle est ancienne.
-Avant d’envoyer, cliquez sur le nom : l’adresse complète s’affiche.
>Deux personnes ont le même nom : vérifiez le service, pas seulement le prénom.
=doc 📄 Word, Excel, PowerPoint et PDF
#word-perdu Word s’est fermé sans enregistrer
~récupérer, non enregistré, perdu, document
?Une copie de secours existe souvent.
-Rouvrez Word : les documents récupérés s’affichent à gauche.
-Fichier, Informations, Gérer le document, Récupérer des documents non enregistrés.
-Dans OneDrive, clic droit sur le fichier, Historique des versions.
-Activez ensuite l’enregistrement automatique, en haut à gauche.
#lecture-seule Le document est en lecture seule
~mode protégé, activer la modification, verrouillé
?Il vient d’un e-mail, il est déjà ouvert ailleurs, ou vos droits sont limités.
-Bandeau jaune « Mode protégé » : activez la modification, si vous connaissez l’expéditeur.
-Enregistrez-le dans vos dossiers, puis rouvrez-le.
-« Ouvert par… » : demandez à cette personne de le fermer.
-Fichier, Informations : il est peut-être marqué comme final.
#macro-bloquee Excel bloque une macro
~xlsm, activer le contenu, sécurité, macros désactivées
?Les macros venues d’Internet sont bloquées, parce qu’elles servent souvent aux virus.
-Vous n’attendiez pas ce fichier ? N’activez rien.
-Fichier sûr : fermez-le, clic droit, Propriétés, cochez Débloquer, puis OK.
-Rouvrez-le depuis un dossier du travail.
-Demandez à son auteur s’il existe une version sans macro.
>Toujours bloqué au travail : seul le support peut l’autoriser.
#formule-texte Excel affiche la formule au lieu du résultat
~=somme, calcul, texte, apostrophe
?La cellule est au format Texte, ou l’affichage des formules est activé.
-Onglet Formules : « Afficher les formules » ne doit pas être enfoncé.
-Onglet Accueil, liste des formats : choisissez Standard.
-Double-cliquez dans la cellule, puis tapez Entrée.
-Retirez l’espace ou l’apostrophe placée avant le signe =.
#calcul-fige Mes totaux Excel ne changent plus
~calcul manuel, f9, somme fausse, ne se met pas à jour
?Le calcul est passé en manuel, souvent à cause d’un autre classeur.
-Formules, Options de calcul, Automatique.
-F9 recalcule tout de suite.
-Un nombre collé à gauche de sa case est du texte : il ne compte pas.
-Petit triangle vert : choisissez « Convertir en nombre ».
#erreurs-excel Excel affiche ###### ou #N/A
~dièses, #ref, #div/0, #nom, #valeur, erreur
?Chaque signe a son sens, et presque toujours une solution simple.
-###### : la colonne est trop étroite. Double-cliquez sur le trait à droite de sa lettre.
-#N/A : la valeur cherchée n’existe pas. #REF! : une cellule a été supprimée.
-#DIV/0! : division par zéro ou par une case vide.
-#NOM? : le nom de la fonction est mal écrit. #VALEUR! : du texte à la place d’un nombre.
#csv-colonne Mon fichier CSV s’ouvre dans une seule colonne
~point-virgule, séparateur, export, accents
?Excel en français attend des points-virgules, et le fichier a des virgules.
-Ouvrez Excel, puis Données, À partir d’un fichier texte/CSV.
-Choisissez le séparateur : virgule, point-virgule ou tabulation.
-Accents abîmés : choisissez l’origine « Unicode (UTF-8) ».
-Des codes qui commencent par 0 : choisissez Texte pour cette colonne.
#dates-inversees Excel mélange le jour et le mois
~date américaine, format de date, mm/jj
?Le fichier écrit le mois avant le jour, à l’américaine.
-Sélectionnez la colonne, puis Données, Convertir, Suivant deux fois.
-Choisissez Date, puis MJA : l’ordre du fichier d’origine.
-Vérifiez avec un jour plus grand que 12.
-À l’avenir, échangez les dates comme 2027-01-04 : aucun doute possible.
#lignes-disparues Des lignes ont disparu dans Excel
~filtre, masquées, tri, groupe
?Un filtre est actif, ou des lignes sont masquées.
-Numéros de ligne en bleu : un filtre est actif. Données, Effacer.
-Ctrl + A, clic droit sur un numéro de ligne, Afficher.
-Un + dans la marge : le groupe est replié, cliquez dessus.
-Cherchez la valeur avec Ctrl + F.
#onglet-masque Un onglet Excel a disparu
~feuille masquée, feuille supprimée, onglets
?La feuille est masquée, ou la barre des onglets l’est.
-Clic droit sur un onglet visible, Afficher : la liste des feuilles masquées s’ouvre.
-Commande grisée ? Le classeur est protégé : demandez à son auteur.
-Plus aucun onglet : Fichier, Options, Options avancées, « Afficher les onglets de classeur ».
-Feuille supprimée : Historique des versions, dans OneDrive.
#mise-en-page La mise en page de Word se casse
~saut de page, espaces, marges, décalage
?Des espaces et des Entrée servent à placer le texte.
-Cliquez sur ¶, onglet Accueil : il montre les espaces et les sauts cachés.
-Remplacez les Entrée répétées par un saut de page : Ctrl + Entrée.
-Utilisez les styles Titre 1 et Titre 2 plutôt que la taille et le gras.
-Envoyez un PDF quand rien ne doit plus bouger.
#traits-rouges Mon document est plein de traits de couleur
~suivi des modifications, commentaires, révision, barré
?Le suivi des modifications est activé.
-Onglet Révision : choisissez l’affichage sans marques pour lire tranquillement.
-Accepter, puis Accepter toutes les modifications, pour les valider.
-Cliquez sur Suivi des modifications pour l’arrêter.
-Avant un envoi à l’extérieur : Fichier, Informations, Inspecter le document.
#police-changee Les caractères changent sur un autre ordinateur
~police, carrés, mise en page différente
?La police n’est pas installée là-bas.
-Utilisez une police courante : Aptos, Calibri ou Arial.
-Fichier, Options, Enregistrement : « Incorporer les polices dans le fichier ».
-Ou envoyez un PDF.
-Une présentation ? Essayez-la sur l’ordinateur de la salle avant le jour J.
#mauvais-logiciel Mes PDF s’ouvrent dans le mauvais logiciel
~application par défaut, edge, adobe, ouvrir avec
?Un autre logiciel est devenu celui par défaut.
-Clic droit sur un PDF, Ouvrir avec, Choisir une autre application.
-Choisissez le logiciel, puis Toujours.
-Sinon : Paramètres, Applications, Applications par défaut, et tapez .pdf.
-La méthode est la même pour les images et les vidéos.
#pdf-ecrire Je ne peux pas écrire dans un PDF
~formulaire, remplir, signer, signature, scan
?C’est un papier numérisé, ou un formulaire protégé.
-Ouvrez-le dans Edge et cherchez « Ajouter du texte ».
-Ou dans Acrobat Reader : Remplir et signer.
-Enregistrez sous un autre nom.
-Rouvrez-le pour vérifier que votre texte est bien là.
>Une signature qui engage l’organisation : demandez l’outil officiel.
#pdf-lourd Mon PDF est trop lourd
~réduire, compresser, taille, mo
?Il contient des images en très haute qualité.
-Depuis Word : Enregistrer sous, PDF, « Taille minimale ».
-Numérisation : 200 ou 300 ppp suffisent pour du texte.
-Mac : Aperçu, Fichier, Exporter, filtre Quartz « Réduire la taille du fichier ».
-Document confidentiel : évitez les sites gratuits de compression.
#video-powerpoint La vidéo de ma présentation ne marche pas
~son, média, mp4, diaporama
?Le fichier est resté sur un autre ordinateur, ou son format n’est pas lu.
-Insérez la vidéo depuis l’appareil, au format MP4.
-Vérifiez la sortie du son et le volume.
-Copiez la présentation sur l’ordinateur de la salle avant de commencer.
-Gardez la vidéo à part, sur une clé, en secours.
#notes-visibles Mes notes s’affichent sur le grand écran
~mode présentateur, écran inversé, powerpoint, projecteur
?Les deux écrans sont inversés.
-En mode présentateur, ouvrez les paramètres d’affichage, puis « Permuter ».
-Avant de lancer : Win + P, Étendre, puis F5.
-Pas de notes du tout ? Onglet Diaporama, cochez « Utiliser le mode Présentateur ».
-Pressé ? Win + P, Dupliquer : tout le monde voit la même chose, sans notes.
=fic 📁 Fichiers, OneDrive et partages
#fichier-supprime J’ai supprimé un fichier par erreur
~corbeille, récupérer, restaurer, effacé
?Il est presque toujours dans une corbeille.
-Ctrl + Z dans le même dossier annule la suppression.
-Corbeille du bureau : clic droit sur le fichier, Restaurer.
-Fichier OneDrive ou SharePoint : ouvrez la corbeille du site, dans le navigateur.
-Lecteur réseau : en général, pas de corbeille. Demandez vite une restauration.
>Donnez le chemin du dossier, le nom du fichier et l’heure : plus c’est tôt, mieux c’est.
#fichier-ecrase J’ai enregistré par-dessus le bon fichier
~écrasé, ancienne version, remplacé
?Une ancienne version existe souvent.
-OneDrive ou SharePoint : clic droit, Historique des versions.
-Word ou Excel : Fichier, Informations, Historique des versions.
-Dossier réseau : clic droit, Propriétés, Versions précédentes.
-Cherchez aussi la copie envoyée par e-mail.
>Notez l’heure où le fichier était encore bon : le support s’en sert.
#fichier-introuvable Je ne retrouve plus un fichier
~perdu, retrouver, trouve plus, où est-il enregistré, chercher
?Il est enregistré dans un autre dossier, ou sous un autre nom.
-Ouvrez Word ou Excel, puis Fichier, Ouvrir, Récents.
-Dans l’Explorateur, Accueil montre les fichiers récents.
-Triez le dossier par date de modification.
-Pensez à Téléchargements, à la corbeille et à OneDrive.
#onedrive-arrete OneDrive ne se synchronise plus
~nuage gris, croix rouge, synchronisation en attente, en pause
?Une pause, un espace plein, un nom refusé ou un compte déconnecté.
-Cliquez sur le nuage, près de l’horloge, et lisez le message.
-« En pause » : choisissez Reprendre la synchronisation.
-Renommez les fichiers qui contiennent " * : < > ? / ou |.
-Fermez le fichier s’il est ouvert dans un logiciel.
>Avant toute remise à zéro, copiez ailleurs ce qui n’est pas encore en ligne.
#onedrive-hors-ligne Mon fichier OneDrive refuse de s’ouvrir sans Internet
~nuage bleu, en ligne uniquement, train, avion
?Le nuage bleu dit qu’il est resté en ligne.
-Avec Internet : clic droit, « Toujours conserver sur cet appareil ».
-Le rond vert plein dit qu’il est bien sur l’ordinateur.
-Faites-le avant le voyage, pas dans le train.
-« Libérer de l’espace » fait exactement l’inverse.
#bureau-onedrive Mes dossiers Bureau et Documents ont changé de place
~sauvegarde onedrive, déplacé, disparu, documents
?La sauvegarde de OneDrive a été activée.
-Vos fichiers sont dans OneDrive, dossiers Bureau et Documents.
-Pour l’arrêter : nuage, Paramètres, Synchronisation et sauvegarde, Gérer la sauvegarde.
-Après l’arrêt, les fichiers restent dans OneDrive : recopiez-les si besoin.
-Ne supprimez rien avant d’avoir vérifié.
>Au travail, cette sauvegarde est souvent voulue : laissez-la.
#deux-versions J’ai deux versions du même document
~conflit, copie en conflit, nom du pc
?Deux appareils ont modifié le fichier sans connexion.
-Ouvrez les deux et comparez la date, puis le contenu.
-Dans Word : Révision, Comparer, montre toutes les différences.
-Gardez la bonne et ajoutez « ancien » au nom de l’autre.
-À plusieurs, travaillez directement dans le fichier en ligne.
#lien-partage Mon lien de partage ne marche pas chez l’autre personne
~sharepoint, demander l’accès, accès refusé, expiré
?Le lien est réservé à certaines personnes, ou il a expiré.
-Cliquez sur Partager, puis choisissez « Personnes spécifiques » et son adresse exacte.
-Demandez-lui avec quelle adresse elle se connecte.
-Envoyez le lien donné par « Copier le lien », pas l’adresse du navigateur.
-Essayez-le vous-même dans une fenêtre privée.
>Le partage vers l’extérieur est bloqué : c’est une règle de l’organisation.
#lecteur-reseau Mon lecteur réseau a une croix rouge
~lecteur z, partage, mappage, disparu, serveur
?L’ordinateur n’est pas sur le bon réseau, ou le lecteur s’est connecté trop tôt.
-À distance, connectez d’abord le VPN.
-Double-cliquez dessus : la croix disparaît souvent.
-Fermez la session, puis rouvrez-la.
-Notez le chemin qui commence par deux barres inversées : il sert à le remettre.
>Vos collègues ont la même croix : le serveur est peut-être arrêté, prévenez tout de suite.
#fichier-verrouille « Le fichier est ouvert par un autre utilisateur »
~verrouillé, utilisé, lecture seule
?Quelqu’un l’a ouvert, ou un logiciel l’a mal refermé.
-Demandez à la personne citée de le fermer.
-C’est votre propre nom ? Fermez le logiciel, attendez une minute, rouvrez.
-En attendant, ouvrez une copie.
-Pour écrire à plusieurs, rangez-le dans SharePoint ou Teams.
>Personne ne l’a ouvert : le support peut libérer le fichier sur le serveur.
#chemin-long « Le chemin d’accès est trop long »
~nom de fichier, 260 caractères, copie impossible
?Windows limite souvent à 260 caractères le nom complet, dossiers compris.
-Raccourcissez le nom du fichier, puis ceux des dossiers.
-Remontez le dossier plus près du début.
-Évitez les phrases entières dans les noms de dossiers.
-Archive zip : extrayez-la dans un dossier au nom court.
#suppression-refusee Impossible de supprimer un fichier
~utilisé par un autre programme, accès refusé, en cours d’utilisation
?Un logiciel l’utilise encore, ou l’Explorateur en montre l’aperçu.
-Fermez le logiciel et les fenêtres qui montrent le fichier.
-Coupez le volet d’aperçu : Alt + P.
-Redémarrez, puis supprimez-le avant d’ouvrir autre chose.
-Fichier OneDrive : mettez d’abord la synchronisation en pause.
>Dossier partagé : vous n’avez peut-être pas le droit de supprimer.
#archive-zip Je n’arrive pas à ouvrir un fichier zip, rar ou 7z
~archive, compressé, extraire, décompresser
?Il faut l’extraire d’abord, ou avoir un outil qui connaît ce format.
-Clic droit, « Extraire tout », puis ouvrez le dossier créé.
-Un Windows 11 à jour ouvre aussi les .rar et les .7z.
-Mot de passe demandé : l’expéditeur doit le donner autrement que par e-mail.
-Archive reçue sans l’attendre : ne l’ouvrez pas.
>« Archive endommagée » : téléchargez-la de nouveau.
#cle-usb-absente Ma clé USB n’apparaît pas
~disque externe, non reconnue, formater
?Le port, le câble, ou la lettre du lecteur est en cause.
-Essayez un autre port, directement sur l’ordinateur.
-Essayez la clé sur un autre ordinateur.
-Win + X, Gestion des disques : est-elle dans la liste ?
-« Vous devez formater le disque » : répondez Annuler si vous tenez au contenu.
>Fichiers importants : n’insistez pas, un spécialiste peut parfois les récupérer.
#cle-usb-refus Ma clé USB refuse un fichier
~protégée en écriture, trop volumineux, fat32, pleine
?Un petit verrou, une clé pleine, ou un format qui refuse les gros fichiers.
-Cherchez un petit interrupteur sur la clé ou la carte.
-« Fichier trop volumineux » : en FAT32, la limite est de 4 Go par fichier.
-Sauvegardez le contenu, puis formatez la clé en exFAT.
-Au travail, l’écriture sur clé USB est parfois interdite exprès.
#format-inconnu Windows ne sait pas ouvrir ce fichier
~extension, heic, pages, numbers, odt, msg
?Le logiciel de ce format n’est pas installé.
-Regardez la fin du nom : .heic, .pages, .odt, .msg…
-.pages ou .numbers : demandez une version PDF, ou ouvrez-le sur icloud.com.
-.heic : photo d’iPhone. Réglages, Appareil photo, Formats, « Le plus compatible » pour les prochaines.
-Renommer la fin du nom ne convertit rien.
>.exe, .js, .vbs, .scr ou .iso reçu par e-mail : ne l’ouvrez jamais.
=imp 🖨️ Impression et numérisation
#imprimante-muette Rien ne sort de l’imprimante
~n’imprime pas, imprimer, impression, copieur
?Mauvaise imprimante choisie, plus de papier, ou file d’attente bloquée.
-Vérifiez le nom de l’imprimante dans la fenêtre d’impression.
-Regardez l’écran de l’appareil : papier, bac ouvert, bourrage, toner.
-Ouvrez la file d’attente et annulez tout.
-Éteignez l’imprimante 30 secondes, rallumez-la, puis imprimez une seule page.
>Donnez le nom collé sur l’appareil et le message exact.
#file-attente Un document reste coincé dans la file d’attente
~spouleur, annuler, suppression en cours
?Le premier document bloque tous les suivants.
-Paramètres, Bluetooth et appareils, Imprimantes et scanners, votre imprimante, file d’attente.
-Annulez tous les documents.
-Éteignez l’imprimante, redémarrez l’ordinateur, puis rallumez l’imprimante.
-Imprimez d’abord un petit document.
>Toujours « suppression en cours » : le support relance le service d’impression.
#hors-connexion L’imprimante est « hors connexion »
~offline, grisée, déconnectée
?Elle est éteinte, endormie, ou a changé d’adresse.
-Réveillez-la en touchant son écran.
-Dans la file d’attente, « Utiliser l’imprimante hors connexion » ne doit pas être coché.
-À la maison, elle doit être sur le même Wi-Fi que l’ordinateur.
-Supprimez-la, puis ajoutez-la de nouveau.
>Tout l’étage est touché : c’est l’imprimante ou le réseau.
#bourrage Bourrage papier, mais je ne vois rien
~papier coincé, papier bloqué, trappe
?Un petit morceau est resté à l’intérieur.
-Suivez l’ordre affiché sur l’écran de l’appareil.
-Tirez le papier des deux mains, dans le sens du passage, sans forcer.
-Ouvrez toutes les trappes, même à l’arrière, et sortez le bac.
-Aérez le papier et ne dépassez pas le repère du bac.
>Ne touchez pas aux parties chaudes. À chaque page : un rouleau est usé, prévenez le support.
#traces Les pages sortent rayées ou trop claires
~traces, rayures, pâle, toner, encre, taches, lignes
?Toner presque vide, vitre sale, ou têtes bouchées.
-Comparez : copie rayée mais impression propre, c’est la vitre du scanner.
-Nettoyez la vitre et la fine bande de verre à côté, avec un chiffon doux.
-Jet d’encre : lancez un nettoyage des têtes dans le menu Entretien.
-Laser : secouez doucement la cartouche, à l’horizontale.
#recto-verso Tout sort en recto verso, ou l’inverse
~deux faces, recto, duplex
?Le réglage par défaut de l’imprimante décide.
-Pour une fois : choisissez Recto ou Recto verso dans la fenêtre d’impression.
-Pour toujours : Paramètres, Imprimantes et scanners, votre imprimante, Options d’impression.
-Retournez sur le bord long pour un livre, sur le bord court pour un calendrier.
-Réglage grisé : c’est un choix de l’organisation, pour économiser le papier.
#couleur Ça sort en noir et blanc, et je veux de la couleur
~niveaux de gris, couleur, cartouche
?Un réglage, un droit, ou une cartouche vide.
-Propriétés de l’imprimante, Papier/Qualité : choisissez Couleur.
-Vérifiez que cet appareil imprime en couleur.
-Regardez le niveau des cartouches sur son écran.
-Au travail, la couleur demande parfois un droit.
#badge-impression Mon document n’apparaît pas quand je badge
~impression sécurisée, libérer, suivez-moi, copieur
?Il est parti vers une autre file, ou il a été effacé après quelques heures.
-Vérifiez que vous avez choisi l’imprimante à badge.
-Badgez de nouveau et attendez dix secondes.
-Renvoyez le document : il est souvent gardé moins d’un jour.
-Essayez un autre copieur.
>Le badge est refusé : il n’est peut-être pas relié à votre compte.
#ajouter-imprimante Ajouter une imprimante
~installer, nouvelle imprimante, pilote
?Windows la trouve seul si elle est allumée et sur le même réseau.
-Paramètres, Bluetooth et appareils, Imprimantes et scanners, Ajouter un appareil.
-Attendez une minute, puis choisissez son nom.
-Au travail, relevez le nom exact collé sur l’appareil.
-Évitez les pilotes proposés par des sites inconnus.
>Windows demande un administrateur : c’est au support de l’installer.
#page-coupee L’impression est coupée ou trop petite
~marges, échelle, a4, letter, ajuster
?L’échelle ou le format du papier n’est pas le bon.
-Choisissez A4 dans la fenêtre d’impression et dans le document.
-Échelle : « Ajuster à la page », ou 100 %.
-Excel : Mise en page, Largeur, 1 page.
-Regardez l’aperçu avant d’imprimer.
#charabia L’imprimante sort des pages de signes bizarres
~caractères, symboles, pages sans fin
?Mauvais pilote, ou document abîmé envoyé en boucle.
-Annulez tout, puis éteignez l’imprimante 30 secondes.
-Imprimez un autre document.
-PDF : dans Acrobat Reader, Imprimer, Avancé, « Imprimer comme image ».
-Supprimez l’imprimante, puis ajoutez-la de nouveau.
>Pareil depuis tous les ordinateurs : c’est l’appareil.
#etiquettes Imprimer des étiquettes ou une enveloppe
~publipostage, bac manuel, planche
?Le format et le bac doivent correspondre.
-Word : Publipostage, Étiquettes ou Enveloppes, puis la référence de la boîte.
-Placez la feuille dans le bac manuel.
-Essayez sur une feuille ordinaire, et comparez par transparence.
-Laser : ne repassez pas une planche entamée, une étiquette peut se décoller dedans.
#scan-mail Le document numérisé n’arrive pas dans ma boîte
~scan to mail, numériser, copieur, pièce jointe
?Fichier trop lourd, adresse mal tapée, ou courrier indésirable.
-Regardez dans Courrier indésirable.
-Refaites l’essai avec une seule page, en 200 ou 300 ppp.
-Choisissez PDF, en noir et blanc ou en gris.
-Envoyez plusieurs petits fichiers.
>Plus personne n’en reçoit : dites le nom du copieur, il est à régler.
#scanner-pc Mon scanner ne répond plus
~numériser, scanner, twain, usb
?Il est endormi, ou l’ordinateur a perdu son pilote.
-Éteignez-le, débranchez son câble 10 secondes, puis rallumez-le.
-Paramètres, Imprimantes et scanners : est-il dans la liste ?
-Essayez « Télécopie et numérisation Windows », depuis le menu Démarrer.
-Pressé ? Le téléphone numérise très bien une page.
#scan-telephone Numériser un papier avec le téléphone
~photo, scan, document, pdf, notes
?Pas besoin de scanner : le téléphone redresse la page tout seul.
-iPhone : Fichiers ou Notes, puis « Scanner des documents ».
-Android : Google Drive, bouton +, Numériser.
-Posez la feuille sur un fond sombre, bien éclairée.
-Réunissez toutes les pages dans un seul PDF.
>Pièce d’identité ou document médical : supprimez la copie après l’envoi.
#toner Changer un toner ou une cartouche
~encre, niveau bas, cartouche vide
?« Niveau bas » est un simple avertissement : on peut souvent imprimer encore un peu.
-Notez la référence écrite sur l’ancienne cartouche.
-Laissez l’imprimante allumée et ouvrez la trappe indiquée.
-Retirez les protections et la languette de la neuve.
-Rangez l’ancienne dans l’emballage : elle se recycle.
>Poudre de toner sur un vêtement : eau froide, jamais chaude.
=visio 🎧 Son, caméra et réunions
#plus-de-son Plus aucun son sur l’ordinateur
~muet, haut-parleur, volume, casque, silencieux
?Le son sort par un autre appareil : écran, casque ou station d’accueil.
-Cliquez sur le haut-parleur, près de l’horloge, et choisissez la bonne sortie.
-Vérifiez la touche muet du clavier et celle du casque.
-Débranchez, puis rebranchez le casque.
-Clic droit sur le haut-parleur, Mélangeur de volume : l’application est peut-être à zéro.
>Aucun appareil dans la liste : le pilote du son est à remettre.
#micro-muet On ne m’entend pas en réunion
~micro, teams, zoom, coupé
?Le micro est coupé, ce n’est pas le bon, ou Windows lui refuse l’accès.
-Regardez le bouton du micro dans la réunion, puis celui du casque.
-Dans les paramètres de la réunion, Appareils ou Audio, choisissez votre micro.
-Windows : Paramètres, Confidentialité et sécurité, Microphone, et activez l’accès.
-Faites un appel de test avant la prochaine réunion.
>En attendant, écrivez dans la conversation ou rejoignez avec le téléphone.
#echo J’entends un écho ou un sifflement
~larsen, double, retour, résonne
?Deux appareils sont dans la même pièce, ou le son revient dans le micro.
-Gardez le son sur un seul appareil, et coupez tous les autres.
-Mettez un casque.
-Demandez à chacun de couper son micro, un par un : quand l’écho s’arrête, vous avez trouvé.
-Dans une salle, baissez le volume.
#camera-noire Ma caméra reste noire
~webcam, cache, image noire, caméra introuvable
?Un cache fermé, un autre logiciel qui s’en sert, ou un accès refusé.
-Ouvrez le petit volet devant l’objectif.
-Fermez les autres logiciels de réunion.
-Cherchez une touche avec une caméra barrée et appuyez une fois.
-Paramètres, Confidentialité et sécurité, Caméra : autorisez l’accès.
>Toujours rien après un redémarrage : c’est le pilote, ou une panne.
#partage-ecran Je ne peux pas partager mon écran
~zoom, teams, présenter, mac, bouton grisé
?L’organisateur ne l’a pas permis, ou le Mac bloque l’application.
-Demandez à l’organisateur de vous nommer présentateur.
-Mac : Réglages Système, Confidentialité et sécurité, Enregistrement de l’écran : cochez l’application, puis relancez-la.
-Partagez une seule fenêtre plutôt que tout l’écran.
-Dans un navigateur, préférez Chrome ou Edge.
>Réunion importante : envoyez le fichier à quelqu’un qui le partagera pour vous.
#son-video Les autres n’entendent pas ma vidéo
~partager le son, audio, présentation, youtube
?Le son de l’ordinateur n’est pas partagé d’office.
-Teams : activez « Inclure le son » avant de partager.
-Zoom : cochez « Partager le son », en bas de la fenêtre de partage.
-Navigateur : partagez un onglet et cochez la case du son.
-Coupez votre micro pendant la vidéo.
#rejoindre-reunion Je n’arrive pas à rejoindre une réunion
~lien, code, salle d’attente, invitation
?Mauvais compte, lien coupé, ou salle d’attente.
-Ouvrez le lien dans le navigateur au lieu de l’application.
-« Patientez » : l’organisateur doit vous faire entrer.
-Recopiez à la main l’identifiant et le code de la réunion.
-En dernier, appelez le numéro de téléphone de l’invitation.
#teams-blanc Teams reste blanc ou ne s’ouvre pas
~écran blanc, cache, plante, se ferme
?Les fichiers gardés par l’application sont abîmés.
-Clic droit sur l’icône de Teams, près de l’horloge, Quitter, puis relancez.
-En attendant, utilisez teams.microsoft.com dans le navigateur.
-Paramètres, Applications, Applications installées, Microsoft Teams, Options avancées : Réparer, puis Réinitialiser.
-Redémarrez l’ordinateur.
>La même erreur dans le navigateur : c’est le compte, pas l’application.
#teams-notifications Teams ne me prévient plus des messages
~alerte, silencieux, ne pas déranger, notification
?Votre statut est « Ne pas déranger », ou Windows est en mode silencieux.
-Regardez votre statut : un rond rouge avec un trait veut dire « Ne pas déranger ».
-Cliquez sur l’horloge de Windows : la cloche ne doit pas être en sourdine.
-Teams : Paramètres, Notifications.
-Windows : Paramètres, Système, Notifications, et activez Teams.
#teams-absent Teams me montre absent alors que je travaille
~statut, jaune, disponible, inactif
?Il passe en absent après quelques minutes sans bouger, ou dès que l’écran se verrouille.
-Bougez la souris : le statut revient en une minute.
-Cliquez sur votre photo, puis sur votre statut, et réinitialisez-le.
-Une réunion dans le calendrier affiche « Occupé » toute seule.
-Regardez aussi le téléphone : il compte pour votre statut.
#arriere-plan Flouter ce qu’on voit derrière moi
~fond, flou, arrière-plan, effet
?Le réglage se fait avant d’entrer dans la réunion, ou pendant.
-Avant d’entrer, touchez « Effets » ou « Arrière-plan », sous votre image.
-Choisissez Flou et vérifiez l’aperçu.
-Mac : cliquez sur l’icône verte de caméra, en haut de l’écran, puis Portrait.
-Un mur nu et une lampe devant vous font mieux que tous les effets.
#enregistrement Retrouver l’enregistrement d’une réunion
~replay, vidéo, enregistrer, récapitulatif
?Il est rangé dans OneDrive ou SharePoint, pas sur l’ordinateur.
-Cherchez dans la conversation de la réunion, puis dans son récapitulatif.
-Téléchargez-le : il s’efface souvent tout seul après quelques mois.
-Pour enregistrer : demandez l’accord de tous avant de commencer.
-Bouton grisé : l’organisateur ou l’organisation ne l’a pas permis.
#projecteur Le vidéoprojecteur n’affiche rien
~salle, hdmi, pas de signal, projection
?Mauvaise source, câble mal enfoncé, ou affichage non partagé.
-Télécommande, touche Source : choisissez le bon numéro HDMI.
-Win + P, Dupliquer.
-Débranchez le câble, attendez 5 secondes, rebranchez-le.
-Mac : rebranchez l’adaptateur, puis ouvrez Réglages Système, Moniteurs.
>La réunion commence : passez par l’ordinateur d’un collègue, et réparez après.
#son-salle Pas de son dans la salle
~enceintes, barre de son, hdmi, amphi
?L’ordinateur envoie le son au mauvais appareil.
-Près de l’horloge, cliquez sur le haut-parleur et choisissez la sortie de la salle.
-Montez le volume avec la télécommande de la salle.
-Jouez une vidéo pour essayer, avant l’arrivée des gens.
-Dans Teams ou Zoom, choisissez la même sortie.
#casque-bluetooth Mon casque sans fil a un mauvais son en réunion
~bluetooth, qualité, mains libres, robot
?En réunion, le Bluetooth passe en mode « mains libres », moins bon.
-Gardez le casque pour écouter, et choisissez le micro de l’ordinateur.
-Utilisez la petite clé USB du casque, s’il en a une.
-Déconnectez le casque du téléphone : il hésite parfois entre les deux.
-Pour une réunion importante, prenez un casque avec un fil.
#un-seul-cote Un seul côté du casque marche
~oreillette, gauche, droite, balance
?Prise mal enfoncée, ou équilibre déréglé.
-Enfoncez la prise jusqu’au bout, en la tournant un peu.
-Paramètres, Système, Son, votre casque : les deux côtés au même niveau.
-Essayez-le sur un téléphone : même défaut, c’est le casque.
#reunion-urgence La réunion commence et rien ne marche
~urgence, cours dans cinq minutes, présentation, plan b, secours
?D’abord rejoindre, ensuite réparer.
-Ouvrez le lien sur votre téléphone, en 4G, avec des écouteurs.
-Ou appelez le numéro de téléphone de l’invitation.
-Envoyez votre présentation à un participant, qui la partagera.
-Prévenez dans la conversation : « J’arrive par téléphone ».
>Notez ce qui a bloqué, pour le faire réparer avant la prochaine fois.
=mat 🖥️ Écran, clavier et matériel
#second-ecran Le second écran n’est pas détecté
~deux écrans, deuxième écran, écran secondaire noir, étendre, hdmi, displayport
?Un câble, l’entrée de l’écran, ou la station d’accueil.
-Win + P, Étendre.
-Vérifiez l’entrée choisie avec les boutons de l’écran.
-Débranchez l’écran du courant 10 secondes.
-Paramètres, Système, Écran, Affichages multiples, Détecter.
>Essayez un autre câble, puis donnez le modèle de l’écran.
#ecrans-inverses La souris passe du mauvais côté entre mes deux écrans
~disposition, gauche, droite, écran principal
?Windows ne connaît pas la vraie place de vos écrans.
-Paramètres, Système, Écran : touchez « Identifier ».
-Faites glisser les rectangles pour les ranger comme sur votre bureau.
-Cochez « Faire de cet affichage l’affichage principal » pour le bon écran.
-Cliquez sur Appliquer, puis essayez.
#ecran-flou L’écran est flou
~net, résolution, cleartype, texte flou
?La résolution ou la taille du texte n’est pas la bonne.
-Paramètres, Système, Écran, Résolution : prenez « recommandée ».
-Un seul logiciel est flou ? Fermez-le et rouvrez-le.
-Cherchez « ClearType » dans le menu Démarrer et suivez les étapes.
-Vieux câble VGA : appuyez sur la touche Auto de l’écran.
#ecran-scintille L’écran clignote ou scintille
~lignes, scintillement, tremble
?Un câble, un pilote, ou une application.
-Enfoncez le câble, ou changez-le.
-Ctrl + Maj + Échap : si le Gestionnaire clignote aussi, c’est le pilote ; sinon, une application.
-Paramètres, Écran, Affichage avancé : essayez 60 Hz.
-Essayez un autre écran.
#trait-ecran Un trait ou une tache reste à l’écran
~pixel mort, ligne, dalle, fissure, écran cassé
?La dalle est abîmée, ou une image est restée marquée.
-Faites une capture d’écran : si le trait n’y est pas, c’est la dalle.
-Éteignez l’écran une heure : une image « fantôme » s’efface parfois.
-Branchez un autre écran pour continuer à travailler.
-N’appuyez jamais sur la dalle.
>Dites si l’appareil est tombé : cela change la réparation, pas l’aide.
#clavier-muet Le clavier n’écrit plus rien
~touches, sans fil, pile, renversé
?Une pile, le récepteur, ou un port USB.
-Changez les piles et rebranchez le récepteur.
-Essayez un autre port USB.
-Appuyez sur Verr Num : si son voyant change, le clavier est vivant.
-En secours, le clavier à l’écran : Win + Ctrl + O.
#touche-coincee Une touche se répète ou reste coincée
~touches rémanentes, double lettre, touche bloquée
?Une miette, de la poussière, ou une option activée par cinq appuis sur Maj.
-Éteignez, retournez le clavier et tapotez-le.
-Paramètres, Accessibilité, Clavier : coupez les touches rémanentes.
-Passez un coton à peine humide autour de la touche.
-Essayez un autre clavier pour comparer.
#liquide J’ai renversé un liquide sur l’ordinateur
~café, eau, thé, clavier mouillé
?Le courant fait plus de dégâts que l’eau.
-Débranchez et éteignez tout de suite : bouton maintenu 10 secondes.
-Retournez-le, ouvert comme une tente, sur une serviette.
-Ne le rallumez pas « pour voir ». Pas de sèche-cheveux.
-Appelez le support : les fichiers sont souvent récupérables.
>Dites ce qui a été renversé : le sucre et le sel abîment davantage.
#batterie-charge La batterie ne charge plus
~chargeur, branché mais pas en charge, usb-c
?Chargeur trop faible, charge limitée exprès, ou batterie usée.
-Essayez une autre prise et le chargeur d’origine.
-USB-C : un chargeur de téléphone est souvent trop faible pour un portable.
-Charge arrêtée vers 80 % : c’est une protection, pas une panne.
-Éteignez, débranchez, maintenez le bouton 30 secondes, rebranchez.
#batterie-courte La batterie ne tient plus une heure
~autonomie, usée, se vide
?Une batterie s’use : après trois ou quatre ans, elle tient beaucoup moins longtemps.
-Paramètres, Système, Alimentation et batterie : voyez ce qui consomme le plus.
-Baissez la luminosité : c’est le plus efficace.
-Fermez les onglets et les réunions inutiles.
-Dans l’Invite de commandes, powercfg /batteryreport montre l’usure.
#batterie-gonflee Le portable se déforme ou ne ferme plus
~batterie gonflée, bosse, pavé tactile remonté, danger
?La batterie gonfle : elle peut prendre feu.
-Éteignez, débranchez, et n’appuyez pas dessus.
-Posez-le sur une surface qui ne brûle pas, loin du papier.
-Ne le rechargez plus et ne l’emportez pas.
-N’essayez jamais de percer ou de retirer la batterie.
>Appelez le support tout de suite. Fumée ou forte chaleur : éloignez-vous et appelez le 18 ou le 112.
#station-accueil La station d’accueil ne répond plus
~dock, usb-c, écrans, réseau, clavier
?Elle a sa propre électronique, et elle s’est figée.
-Débranchez son alimentation et le câble de l’ordinateur, 30 secondes.
-Rebranchez le courant d’abord, l’ordinateur ensuite.
-Branchez un écran directement sur l’ordinateur pour comparer.
-Essayez un autre port USB-C.
#usb-c-ecran Mon écran ne marche pas en USB-C
~thunderbolt, adaptateur, port, câble
?Certains ports et certains câbles USB-C ne transportent pas l’image.
-Cherchez un petit écran ou un éclair dessiné près du port.
-Changez de câble : celui d’un téléphone sert souvent à charger seulement.
-Essayez l’autre port de l’ordinateur.
-Prenez un adaptateur USB-C vers HDMI.
#souris-bluetooth Ma souris ou mon clavier Bluetooth ne se connecte plus
~appairage, sans fil, association
?La pile est faible, ou l’appareil est resté relié à un autre ordinateur.
-Changez la pile et vérifiez l’interrupteur, souvent dessous.
-Paramètres, Bluetooth et appareils : supprimez l’appareil.
-Gardez son bouton appuyé jusqu’au clignotement, puis Ajouter un appareil.
-Éteignez l’autre ordinateur auquel il est peut-être relié.
#pave-tactile Le pavé tactile ne répond plus
~touchpad, portable, curseur
?Il a été coupé par une touche, ou par une souris branchée.
-Cherchez une touche avec un petit pavé barré, à utiliser avec Fn.
-Paramètres, Bluetooth et appareils, Pavé tactile : activez-le.
-Débranchez la souris : certains portables coupent alors le pavé.
-Séchez vos doigts et la surface.
#bips L’ordinateur bipe et ne démarre pas
~bip, voyants, code, mémoire
?Il décrit sa panne avec un code : mémoire, carte graphique ou carte mère.
-Comptez les bips, ou filmez les voyants avec le téléphone.
-Débranchez tout, sauf l’écran et le courant.
-Rallumez une seule fois.
-Cherchez la signification sur le site du fabricant, avec le modèle exact.
>Donnez le modèle, le nombre de bips et ce qui a changé récemment.
#chute L’ordinateur est tombé
~choc, casse, chute
?Le disque ou l’écran a pu souffrir, même si tout semble marcher.
-Sauvegardez tout de suite vos fichiers importants.
-Écoutez : un claquement régulier annonce un disque mécanique abîmé.
-Ouvrez et fermez l’écran doucement, sans forcer.
-Signalez la chute : mieux vaut aujourd’hui que le jour de la panne.
#nom-du-poste Où lire le nom et le modèle de mon ordinateur ?
~numéro de série, étiquette, inventaire, hostname
?Le support en a besoin pour retrouver la bonne machine.
-Win + Pause affiche le nom de l’appareil et sa version de Windows.
-Numéro de série : étiquette sous le portable, ou à l’arrière de la tour.
-Dans l’Invite de commandes, hostname donne le nom du poste.
-Mac : menu Pomme, À propos de ce Mac.
=app 📱 Mac, iPhone et Android
#mac-fige Un logiciel est bloqué sur Mac
~roue colorée, forcer à quitter, figé, ne répond pas
?Il attend un fichier ou le réseau, et ne se débloque pas seul.
-Attendez une minute si la roue colorée tourne.
-Cmd + Option + Échap : choisissez le logiciel, puis Forcer à quitter.
-Menu Pomme, Redémarrer.
-Tout est figé ? Maintenez le bouton d’alimentation 10 secondes.
#mac-ouverture Le Mac refuse d’ouvrir un logiciel
~développeur non vérifié, endommagé, bloqué, gatekeeper
?macOS contrôle l’origine des logiciels téléchargés.
-Vérifiez que vous l’avez pris sur le site de l’éditeur.
-Réglages Système, Confidentialité et sécurité : descendez, puis « Ouvrir quand même ».
-Cherchez une version plus récente.
-« Endommagé » : jetez-le et téléchargez-le de nouveau.
>Mac du travail : le support installe les logiciels autorisés.
#mac-plein Le Mac n’a plus de place
~disque plein, stockage, données système
?Photos, vidéos, messages et vieilles sauvegardes prennent la place.
-Réglages Système, Général, Stockage : la liste des plus gros.
-Videz la corbeille et le dossier Téléchargements.
-Supprimez les anciennes sauvegardes d’iPhone : Finder, iPhone, Gérer les sauvegardes.
-Rangez les vidéos sur un disque externe.
#mac-symboles Où sont @, #, € et { sur un clavier Mac ?
~arobase, dièse, accolade, crochet, symboles
?Les signes ne sont pas à la même place que sur un PC.
-@ : la touche à gauche du 1. # : Maj et cette même touche.
-€ : Option + $. { et } : Option + ( et Option + ).
-[ et ] : Option + Maj + ( et Option + Maj + ). | : Option + Maj + L.
-Copier et coller : Cmd + C et Cmd + V, pas Ctrl.
#mac-capture Faire une capture d’écran sur Mac
~cmd maj 4, image, filmer l’écran
?L’image se range sur le bureau, avec la date dans son nom.
-Cmd + Maj + 4 : une zone. Ajoutez Espace pour une fenêtre entière.
-Cmd + Maj + 3 : tout l’écran.
-Cmd + Maj + 5 : toutes les options, et la vidéo.
-Ajoutez Ctrl pour copier l’image au lieu de l’enregistrer.
#mac-wifi Le Mac ne se connecte plus au Wi-Fi
~réseau, oublier, connexion
?Il garde une ancienne clé, ou l’heure est fausse.
-Coupez le Wi-Fi 10 secondes, puis rallumez-le.
-Réglages Système, Wi-Fi, les trois points près du réseau, Oublier ce réseau.
-Vérifiez la date et l’heure.
-Option + clic sur l’icône du Wi-Fi montre l’adresse et la force du signal.
#mac-noir Le Mac ne s’allume pas
~écran noir, bouton, charge
?La batterie est vide, ou un accessoire gêne le démarrage.
-Branchez le chargeur 15 minutes, puis appuyez une fois sur le bouton.
-Débranchez tous les accessoires.
-Maintenez le bouton 10 secondes, relâchez, puis rappuyez.
-Mac récent : gardez le bouton appuyé jusqu’aux options de démarrage.
#mac-trousseau Le Mac redemande sans arrêt le mot de passe du trousseau
~keychain, session, accès, trousseau
?Le mot de passe de la session a changé, pas celui du trousseau.
-Essayez l’ancien mot de passe de la session.
-Redémarrez le Mac.
-Sinon, ouvrez Trousseaux d’accès, Réglages, et réinitialisez : les mots de passe gardés là seront à retaper.
>Mac du travail : appelez avant de réinitialiser.
#mac-lent Le Mac est lent
~rame, roue, ralenti
?Trop de logiciels ouverts ou lancés au démarrage, ou un disque presque plein.
-Redémarrez.
-Moniteur d’activité : triez par Processeur, puis par Mémoire.
-Réglages Système, Général, Ouverture : retirez ce qui se lance tout seul.
-Gardez au moins 15 % du disque libre.
#iphone-fige L’iPhone est figé
~bloqué, écran noir, redémarrage forcé
?Un redémarrage forcé suffit presque toujours, et il n’efface rien.
-Appuyez sur Volume haut, relâchez. Appuyez sur Volume bas, relâchez.
-Gardez le bouton latéral appuyé jusqu’au logo Apple, même si « Éteindre » s’affiche.
-Aucune réaction ? Branchez-le 30 minutes, puis recommencez.
-Mettez ensuite iOS à jour.
#iphone-plein « Stockage iPhone presque saturé »
~photos, espace, plein, icloud
?Photos, vidéos et messages prennent presque toute la place.
-Réglages, Général, Stockage iPhone : la liste des plus gros.
-Photos : videz l’album « Supprimés récemment ».
-« Décharger les apps inutilisées » garde leurs données.
-Réglages, votre nom, iCloud, Photos : « Optimiser le stockage de l’iPhone ».
#qr-code Un QR code ne s’ouvre pas
~scanner, appareil photo, lien
?L’image est floue, trop sombre, ou le lien n’existe plus.
-Ouvrez l’appareil photo, sans autre application.
-Reculez un peu : trop près, l’image est floue.
-Lisez l’adresse affichée avant de la toucher.
-Un QR code collé par-dessus un autre ? Ne le scannez pas.
#android-fige Le téléphone Android est bloqué
~figé, écran noir, redémarrer
?Une application s’est bloquée, ou la batterie est vide.
-Gardez Marche et Volume bas appuyés 10 à 20 secondes, sur la plupart des modèles.
-Aucune réaction ? Branchez-le 30 minutes.
-Désinstallez la dernière application ajoutée.
-Mettez-le à jour : Paramètres, Système ou Mise à jour.
#android-application Une application Android s’arrête sans cesse
~plante, cache, ne répond pas
?Ses fichiers temporaires sont abîmés, ou sa version est trop ancienne.
-Paramètres, Applications, l’application, Forcer l’arrêt.
-Stockage, « Vider le cache ». Ne touchez pas à « Effacer les données » sans sauvegarde.
-Mettez-la à jour dans le Play Store.
-Désinstallez-la, puis réinstallez-la.
#plus-de-reseau Le téléphone ne capte plus
~aucun service, sim, 4g, opérateur
?La carte SIM, une coupure de l’opérateur, ou un réglage.
-Mettez le mode avion 10 secondes, puis coupez-le.
-Redémarrez le téléphone.
-Retirez la carte SIM, essuyez-la, remettez-la.
-Essayez-la dans un autre téléphone.
>À l’étranger, activez l’itinérance des données. Toujours rien : voyez l’opérateur.
#telephone-charge Le téléphone ne charge plus
~câble, prise, poussière, port
?Un câble usé, ou de la poussière tassée dans le port.
-Essayez un autre câble et une autre prise.
-Regardez dans le port : téléphone éteint, retirez la poussière avec un cure-dent en bois, sans forcer.
-Alerte d’humidité : laissez sécher, sans chaleur.
-Redémarrez.
#telephone-perdu J’ai perdu mon téléphone
~volé, localiser, effacer, verrouiller
?Plus vous le verrouillez tôt, mieux vos données sont protégées.
-iPhone : icloud.com/find. Android : android.com/find.
-Faites-le sonner, puis marquez-le comme perdu pour le verrouiller.
-Appelez l’opérateur pour bloquer la ligne.
-Changez le mot de passe de votre messagerie.
>Téléphone du travail : prévenez le support tout de suite, il peut souvent l’effacer à distance.
#changer-telephone Changer de téléphone sans rien perdre
~transfert, sauvegarde, nouveau téléphone
?L’assistant du premier démarrage copie presque tout, sauf certaines applications.
-Sauvegardez l’ancien : iCloud ou Google.
-Posez les deux téléphones côte à côte et suivez l’assistant.
-Vérifiez photos, contacts et application de codes.
-Gardez l’ancien une semaine avant de l’effacer.
>La banque et l’application de codes se réactivent souvent à part.
=secu 🛡️ Sécurité
#mail-suspect J’ai reçu un e-mail bizarre
~hameçonnage, phishing, arnaque, lien, pièce jointe
?L’urgence, la peur ou l’argent : trois signes d’un piège.
-Ne cliquez sur rien, n’ouvrez pas la pièce jointe, ne répondez pas.
-Regardez l’adresse complète de l’expéditeur, pas seulement son nom.
-Un doute ? Appelez la personne à un numéro que vous connaissez déjà.
-Signalez-le au support ou sur signal-spam.fr, puis supprimez-le.
#lien-clique J’ai cliqué sur un lien suspect
~phishing, mot de passe donné, formulaire, faux site
?En parler vite change tout. Personne ne vous le reprochera.
-Vous avez tapé un mot de passe ? Changez-le tout de suite, depuis un autre appareil.
-Carte bancaire donnée ? Appelez votre banque et faites opposition.
-Fichier ouvert ? Coupez le Wi-Fi et débranchez le câble réseau, sans éteindre.
-Notez l’heure et gardez le message.
>Au travail, appelez le support dans la minute. À la maison : 17cyber.gouv.fr, jour et nuit.
#fausse-alerte « Votre ordinateur est infecté, appelez ce numéro »
~faux support, écran bloqué, alarme, microsoft, sirène
?C’est une page Web, pas un virus. Le numéro mène à des escrocs.
-N’appelez pas et ne payez rien.
-Tapez F11 ou Échap, puis fermez l’onglet.
-Impossible ? Ctrl + Maj + Échap, et terminez le navigateur.
-En le rouvrant, refusez de restaurer les pages.
>Vous avez appelé, ou laissé quelqu’un entrer dans l’ordinateur : coupez Internet et prévenez le support.
#faux-support Quelqu’un m’appelle et dit être « le support »
~microsoft, téléphone, prise en main, anydesk, conseiller bancaire
?Un vrai support ne vous appelle pas sans demande de votre part pour prendre la main.
-Raccrochez, même si la personne insiste ou connaît votre nom.
-Rappelez au numéro habituel, que vous connaissez.
-N’installez aucun logiciel demandé au téléphone.
-Ne dictez jamais un code reçu par SMS.
>Vous avez suivi ses consignes : coupez Internet, puis appelez le vrai support et votre banque.
#rancon Mes fichiers sont illisibles et on me demande de l’argent
~ransomware, rançongiciel, chiffré, extension bizarre
?Un rançongiciel a chiffré vos fichiers. Chaque minute compte pour les autres ordinateurs.
-Débranchez le câble réseau et coupez le Wi-Fi tout de suite.
-N’éteignez pas l’ordinateur : sa mémoire peut aider l’enquête.
-Photographiez le message. Ne payez pas.
-Débranchez disques et clés USB de sauvegarde.
>Appelez le support ou la sécurité immédiatement. À la maison : 17cyber.gouv.fr.
#antivirus L’antivirus a trouvé une menace
~defender, quarantaine, virus, cheval de troie
?Dans la plupart des cas, il l’a déjà bloquée.
-Lisez l’action : « mis en quarantaine » ou « supprimé » est une bonne nouvelle.
-Ne restaurez pas le fichier.
-Lancez une analyse complète, et laissez-la finir.
-Demandez-vous d’où venait le fichier : e-mail, clé, téléchargement ?
>Au travail, prévenez le support même si tout semble réglé.
#cle-trouvee J’ai trouvé une clé USB
~clé inconnue, parking, perdue
?Une clé laissée exprès peut installer un virus dès qu’on la branche.
-Ne la branchez sur aucun ordinateur.
-Ne cherchez pas son propriétaire en l’ouvrant.
-Remettez-la à l’accueil ou au support, et dites où vous l’avez trouvée.
#sms-suspect Un SMS parle d’un colis, d’une amende ou d’un compte bloqué
~livraison, antai, carte vitale, smishing, lien court
?Le lien mène à une fausse page qui veut votre carte bancaire.
-Ne touchez pas au lien, et ne rappelez pas le numéro.
-Vérifiez sur le vrai site, en tapant vous-même son adresse.
-Transférez le SMS au 33700, c’est gratuit.
-Supprimez-le ensuite.
>Vous avez donné votre carte : appelez la banque et faites opposition.
#mdp-fuite On me dit que mon mot de passe a fuité
~fuite de données, compromis, volé
?Un site a été piraté, et vos identifiants circulent.
-Changez ce mot de passe en allant vous-même sur le site, pas par un lien.
-Changez-le partout où vous l’aviez aussi utilisé.
-Un mot de passe différent par site : un gestionnaire les retient pour vous.
-Activez la double authentification sur votre messagerie en premier.
#faux-responsable Mon « responsable » me demande un virement ou des cartes cadeaux
~fraude au président, urgence, rib, fournisseur
?Un escroc se fait passer pour lui, et il joue sur l’urgence et le secret.
-Ne payez rien et ne répondez pas au message.
-Appelez votre responsable à son numéro habituel.
-Un nouveau RIB de fournisseur ? Vérifiez-le toujours par téléphone.
-Gardez le message comme preuve.
>Le virement est parti : appelez la banque tout de suite. Dans les premières heures, il peut parfois être bloqué.
#donnees-envoyees J’ai envoyé un fichier à la mauvaise personne
~rgpd, données personnelles, erreur, fuite
?Le dire vite permet de limiter les dégâts, et parfois la loi l’impose.
-Retirez l’accès si c’était un lien de partage.
-Demandez à la personne de supprimer le fichier et de vous le confirmer.
-Notez quoi, à qui, et à quelle heure.
-N’essayez pas de cacher l’erreur.
>Données personnelles : prévenez votre responsable tout de suite. L’organisation a 72 heures pour prévenir la CNIL si c’est nécessaire.
#wifi-public Travailler depuis un Wi-Fi public
~café, gare, train, hôtel, vpn
?Le réseau d’un café n’est pas le vôtre : le plus sûr reste votre téléphone.
-Préférez le partage de connexion du téléphone.
-Sinon, demandez au personnel le nom exact du réseau.
-Activez le VPN avant d’ouvrir les outils du travail.
-Refusez toute installation demandée pour « se connecter ».
#verrouiller Quitter mon bureau sans risque
~verrouiller mon ordinateur, verrouillage, win l, écran, session
?Une minute suffit à quelqu’un pour envoyer un message à votre place.
-Win + L verrouille le PC. Sur Mac : Ctrl + Cmd + Q.
-Rangez badges, clés USB et papiers.
-Ne notez jamais un mot de passe sur un papier collé à l’écran.
-Réglez le verrouillage automatique à 5 minutes.
#sauvegarde Mes fichiers sont-ils à l’abri ?
~sauvegarde, copie, 3-2-1, disque externe
?Un disque finit toujours par lâcher. Une copie, non, si elle est ailleurs.
-Gardez trois copies, sur deux supports différents, dont une ailleurs.
-OneDrive ou iCloud suit vos erreurs : gardez aussi une copie à part.
-Débranchez le disque de sauvegarde après usage.
-Essayez de restaurer un fichier, au moins une fois par an.
>Au travail, rangez vos documents dans l’espace prévu : lui est sauvegardé.
`;

  /* ---------- Lecture du texte : = rayon, # panne, ~ autres mots, ? cause, - gestes, > à transmettre ---------- */
  const RAYONS = [], PANNES = [];
  for (const l of TEXTE.trim().split('\n')) {
    const s = l[0], x = l.slice(1), p = PANNES[PANNES.length - 1];
    if (s === '=') { const [id, ic, ...n] = x.split(' '); RAYONS.push({ id, ic, n: n.join(' ') }); }
    else if (s === '#') { const i = x.indexOf(' '); PANNES.push({ id: x.slice(0, i), r: RAYONS[RAYONS.length - 1].id, t: x.slice(i + 1), m: '', c: '', e: [], p: '' }); }
    else if (s === '-') p.e.push(x); else p[{ '~': 'm', '?': 'c', '>': 'p' }[s]] = x;
  }

  /* ---------- Recherche : les mots de tous les jours, sans accents, au pluriel ou avec une faute ---------- */
  const plat = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/[^a-z0-9€@#%.-]+/g, ' ').replace(/(^|\s)[.-]+|[.-]+(?=\s|$)/g, ' ').trim();
  const VIDES = new Set('le la les l un une des de du d au aux a ai as et ou en dans sur sous par pour avec sans ce cet cette ces c ca cela est es suis sont etait ete etre je j tu il elle on nous vous ils me m moi te se s mon ma mes ton ta tes sa ses notre votre vos leur leurs qui que qu quoi quand comment pourquoi ne n pas y impossible mettre fait faire marche marchent fonctionne fonctionnent probleme souci quelque chose aucun aucune tout toute tous toutes tres trop bien peux peut veux arrive arrivent toujours encore plus depuis matin hier aujourd hui bonjour merci svp'.split(' '));
  /* mots de tous les jours ou fautes fréquentes -> mots des fiches */
  const SENS = { wify: 'wifi', wi: 'wifi', fi: '', ordi: 'ordinateur', pc: 'ordinateur', portable: 'ordinateur', laptop: 'ordinateur', tel: 'telephone', smartphone: 'telephone', gsm: 'telephone', mdp: 'mot passe', password: 'mot passe', passe: 'passe', imprimente: 'imprimante', impriment: 'imprimante', photocopieuse: 'imprimante copieur', photocopieur: 'imprimante copieur', copieur: 'imprimante copieur', mel: 'mail', mels: 'mail', email: 'mail', emails: 'mail', courriel: 'mail', courriels: 'mail', mails: 'mail', messagerie: 'mail', 'e-mail': 'mail', 'e-mails': 'mail', rame: 'lent', ramer: 'lent', rames: 'lent', lag: 'lent', lague: 'lent', lenteur: 'lent', plante: 'plante fige', plantage: 'plante fige', bug: 'plante fige', bugue: 'plante fige', bugger: 'plante fige', freeze: 'fige', gele: 'fige', moniteur: 'ecran', webcam: 'camera', cam: 'camera', micro: 'micro', son: 'son', audio: 'son', entend: 'entend', ecouteurs: 'casque', ecouteur: 'casque', oreillette: 'casque', visio: 'reunion', visioconference: 'reunion', conference: 'reunion', zoom: 'zoom reunion', teams: 'teams', net: 'internet', connexion: 'connexion', connecte: 'connexion', connecter: 'connexion', virus: 'virus', hacker: 'pirate', hack: 'pirate', hacke: 'pirate', pirater: 'pirate', piratage: 'pirate', phishing: 'phishing', hameconnage: 'phishing', arnaque: 'arnaque', spam: 'spam', pdfs: 'pdf', powerpoint: 'powerpoint presentation', ppt: 'powerpoint presentation', diapo: 'powerpoint presentation', excell: 'excel', exel: 'excel', tableur: 'excel', worde: 'word', outlouk: 'outlook', outlok: 'outlook', agenda: 'agenda calendrier', calendrier: 'agenda calendrier', efface: 'supprime', effacer: 'supprime', effaces: 'supprime', jete: 'supprime', supprimer: 'supprime', supprimes: 'supprime', ecraser: 'ecrase', perdu: 'perdu', perdus: 'perdu', perdue: 'perdu', usb: 'usb', cle: 'cle', clef: 'cle', allume: 'allume', allumer: 'allume', demarre: 'demarre', demarrer: 'demarre', demarage: 'demarre', demarrage: 'demarre', eteint: 'eteint', eteindre: 'eteint', clavier: 'clavier', touche: 'touche', touches: 'touche', souri: 'souris', batterie: 'batterie', chargeur: 'charge batterie', bloque: 'bloque verrouille', bloquee: 'bloque verrouille', verrouille: 'verrouille bloque', trouve: 'retrouver introuvable', retrouver: 'retrouver introuvable', somme: 'somme total', totaux: 'total', maj: 'mise jour', update: 'mise jour', mfa: 'code double', '2fa': 'code double', authentification: 'double code', sauvegarder: 'sauvegarde', scan: 'numerise scan', scanner: 'scanner scan', numeriser: 'numerise scan', vitesse: 'lent', projo: 'projecteur videoprojecteur', videoprojecteur: 'projecteur videoprojecteur', retroprojecteur: 'projecteur videoprojecteur', iphone: 'iphone', ipad: 'iphone', macbook: 'mac', imac: 'mac', samsung: 'android', cadenas: 'cadenas certificat', absence: 'absence', vacances: 'absence vacances', conges: 'absence vacances', signature: 'signature', volee: 'vole perdu', vole: 'vole perdu', casse: 'casse chute', tombe: 'tombe chute', cafe: 'cafe liquide', eau: 'eau liquide', renverse: 'renverse liquide', qwerty: 'qwerty clavier', arobase: 'arobase', corbeille: 'corbeille supprime', partage: 'partage', partager: 'partage', enregistrer: 'enregistre', photo: 'photo', photos: 'photo', colis: 'colis', rancon: 'rancon', ransomware: 'rancon' };
  const racine = w => w.length > 4 ? w.replace(/(ements|ement|ations|ation|ees|ee|es|er|ez|ent|s|e|x)$/, r => w.length - r.length >= 4 ? '' : r) : w;
  const mots = s => plat(s).split(/\s+/).filter(Boolean);
  const demande = q => { const R = []; for (const w of mots(q)) { if (VIDES.has(w)) continue; const v = w in SENS ? SENS[w].split(' ').filter(Boolean) : [w]; if (v.length) R.push(v.map(racine)); } return R; };
  /* une lettre de trop, oubliée, changée ou inversée */
  const proche = (a, b) => { const d = a.length - b.length; if (d > 1 || d < -1 || a[0] !== b[0]) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++; if (d === 0) return a.slice(i + 1) === b.slice(i + 1) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2)); return d > 0 ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1); };
  let INDEX = null;
  function prepare() {
    const N = {}, mail = s => plat(s).replace(/\be-mails?\b/g, 'mail').replace(/\bwi-fi\b/g, 'wifi'), champ = s => [...new Set(mail(s).split(/\s+/).filter(w => w && !VIDES.has(w)).map(racine))];
    INDEX = PANNES.map(p => { const sans = L => L.filter(w => w !== 'son'), C = [[champ(p.t), 6], [champ(p.m), 4.5], [sans(champ(p.c)), 1.6], [sans(champ(p.e.join(' ') + ' ' + p.p)), 1]], vus = new Set([].concat(...C.map(x => x[0]))); vus.forEach(w => { N[w] = (N[w] || 0) + 1; }); return { p, C }; });
    INDEX.sait = w => !!N[w]; INDEX.rare = w => Math.log(1 + PANNES.length / (1 + (N[w] || 0)));
  }
  /* net : au milieu d'autres résultats, seulement les pannes qui répondent vraiment (1 : la moitié des mots, 2 : plus de la moitié, et pas loin de la première) */
  function cherche(q, max = 30, net) {
    if (!INDEX) prepare(); const D = demande(q); if (!D.length) return [];
    const note = (w, m) => m === w ? 1 : w.length > 3 && m.startsWith(w) ? .8 : m.length > 3 && w.startsWith(m) ? .5 : w.length > 4 && !INDEX.sait(w) && proche(w, m) ? .6 : 0;
    const R = []; for (const { p, C } of INDEX) { let s = 0, n = 0; const T = new Set(); for (const V of D) { let b = 0; for (const w of V) for (const [M, poids] of C) for (const m of M) { const k = note(w, m); if (k) { b = Math.max(b, k * poids * INDEX.rare(m)); if (poids === 6) T.add(m); } } if (b) { s += b; n++; } } if (n) R.push([s * (n / D.length) ** 1.5 * (.75 + .25 * T.size / (C[0][0].length || 1)), p, n / D.length]); }
    R.sort((a, b) => b[0] - a[0]); const haut = R.length ? R[0][0] : 0; return R.filter((x, i) => net ? x[0] > haut * .34 && x[2] >= (net > 1 ? .51 : .5) : x[0] > haut * (i < 4 ? .08 : .22)).slice(0, max).map(x => x[1]);
  }

  /* ---------- La fenêtre : chercher avec ses mots, parcourir un rayon, suivre les gestes un par un ---------- */
  const parId = id => PANNES.find(p => p.id === id), rayon = p => RAYONS.find(r => r.id === p.r);
  const texte = p => `${p.t}\n\n${p.c}\n\n${p.e.map((x, i) => `${i + 1}. ${x}`).join('\n')}${p.p ? `\n\nSi cela ne suffit pas : ${p.p[0].toLowerCase()}${p.p.slice(1)}` : ''}\n\nhttps://jeremy-grosjean.fr/#base-${p.id}`;
  /* la même panne toute la journée, pour tout le monde ; une année sans répétition rapprochée */
  const duJour = d => PANNES[(Math.floor(Date.UTC(d.year, d.month - 1, d.day) / 864e5) * 83 + 41) % PANNES.length];
  /* pannes voisines : même rayon d'abord, puis mots en commun dans le titre et les mots de tous les jours */
  function voisines(p) { if (!INDEX) prepare(); const M = new Set([].concat(INDEX.find(x => x.p === p).C[0][0], INDEX.find(x => x.p === p).C[1][0])); return INDEX.filter(x => x.p !== p).map(x => [x.C[0][0].concat(x.C[1][0]).reduce((s, w) => s + (M.has(w) ? INDEX.rare(w) : 0), 0) + (x.p.r === p.r ? 1.5 : 0), x.p]).sort((a, b) => b[0] - a[0]).slice(0, 3).map(x => x[1]); }
  let q = '', ray = '', voulue = null;
  function vue(K, k, T) {
    const { V, bt, mk, esc, juste, copier, plur, A } = K, e = K.pane(k, ''), toast = A.toast;
    const ligne = p => { const r = mk('div', 'at-l'), b = mk('button', 'at-j'), i = mk('span', 'ba-i', rayon(p).ic); i.setAttribute('aria-hidden', 'true'); const x = mk('span', 'ba-t'); x.append(mk('b', '', p.t), mk('span', '', rayon(p).n)); b.append(i, x); b.addEventListener('click', () => { A.SND.key(); fiche(p); }); r.append(b, A.etoile('b:' + p.id, p.t)); return r; };
    const haut = () => { const c = e.closest('.card'); if (c) c.scrollTop = 0; };
    function liste(foc) {
      k.retour(null); V(e).h = '<label for="baQ">Décrivez la panne, avec vos mots</label><div class="gl-search"><input id="baQ" type="search" placeholder="mon ordi rame, écran noir, mot de passe…" autocomplete="off" autocapitalize="off" spellcheck="false"><span class="gl-n" aria-live="polite"></span></div><div class="ba-zone"></div>';
      const i = e.querySelector('input'), n = e.querySelector('.gl-n'), z = e.querySelector('.ba-zone'); i.value = q; i.setAttribute('enterkeyhint', 'search');
      const dessine = () => {
        z.textContent = ''; const L = q.trim() ? cherche(q, 12) : ray ? PANNES.filter(p => p.r === ray) : null; n.textContent = L ? plur(L.length, 'panne') : '';
        if (!L) {
          k.retour(null);
          const j = duJour(A.paris()); const c = mk('button', 'ba-jour'); c.append(mk('small', '', 'La panne du jour'), mk('b', '', j.t), mk('span', '', j.c)); c.addEventListener('click', () => { A.SND.key(); fiche(j); });
          const g = mk('div', 'ba-rayons'); RAYONS.forEach(r => { const b = bt(g, '', () => { ray = r.id; q = ''; A.SND.key(); liste(); haut(); }), ic = mk('span', 'ba-i', r.ic); ic.setAttribute('aria-hidden', 'true'); b.append(ic, mk('b', '', r.n), mk('small', '', String(PANNES.filter(p => p.r === r.id).length))); }); z.append(c, mk('h3', '', 'Ou choisissez un rayon'), g, mk('p', 'ba-note', `${PANNES.length} pannes, consultables même sans Internet. Conseils généraux : au travail, les règles de votre organisation passent avant.`)); return;
        }
        /* « Retour » : d'abord l'accueil de la base, ensuite seulement la liste de tous les outils */
        k.retour(() => { q = ray = ''; liste(); haut(); return true; });
        if (!q.trim()) { const r = RAYONS.find(x => x.id === ray); z.append(mk('h3', '', `${r.ic} ${r.n}`)); }
        L.forEach(p => z.append(ligne(p)));
        if (!L.length) z.append(mk('p', 'gl-none', 'Rien trouvé. Essayez un seul mot : imprimante, son, Wi-Fi, écran…'));
        else if (q.trim()) z.append(mk('p', 'ba-note', 'Pas la bonne ? Ajoutez un mot : le nom du logiciel, ou le message affiché.'));
      };
      i.addEventListener('input', () => { q = i.value; if (q.trim()) ray = ''; dessine(); });
      i.addEventListener('keydown', x => { if (x.key === 'Escape' && i.value) { x.preventDefault(); x.stopPropagation(); i.value = q = ''; dessine(); } else if (x.key === 'Enter') { const b = z.querySelector('.at-l .at-j'); if (q.trim() && b) { x.preventDefault(); b.click(); } } });
      dessine(); if (foc && matchMedia('(hover: hover)').matches) i.focus({ preventScroll: true });
    }
    function fiche(p, direct) {
      const r = rayon(p), faits = new Set(); k.retour(() => { liste(); haut(); return true; });
      V(e).h = `<p class="ba-r">${esc(r.ic)} ${esc(r.n)}</p><h3 class="ba-h" tabindex="-1">${esc(p.t)}</h3><p class="ba-c">${esc(p.c)}</p><div class="ba-gestes"></div><div class="ba-fin" role="status"></div>`;
      const g = e.querySelector('.ba-gestes'), f = e.querySelector('.ba-fin');
      p.e.forEach((x, i) => { const l = mk('label', 'ba-g'), c = mk('input'), t = mk('span', '', x); c.type = 'checkbox'; c.addEventListener('change', () => { if (c.checked) faits.add(i); else faits.delete(i); A.SND.key(); }); l.append(c, t); g.append(l); });
      const message = () => `Bonjour,\n\n${p.t.replace(/[.!]$/, '')}.\n${faits.size ? `J’ai déjà essayé :\n${p.e.filter((_, i) => faits.has(i)).map(x => '- ' + x).join('\n')}\n` : ''}\nMessage affiché : \nDepuis quand : \nNom de l’ordinateur : \n\nMerci.`;
      const demande = () => { f.textContent = ''; const x = mk('p', 'ba-q'); x.append(mk('b', '', 'Est-ce réglé ?')); const c = mk('span', 'chips'); bt(c, 'Oui', () => { juste(); f.textContent = ''; f.append(mk('p', 'ba-q', 'Parfait. Gardez l’adresse de cette fiche, ou envoyez-la à un collègue.')); }, 'chip-btn'); bt(c, 'Pas encore', () => { f.textContent = ''; V(f).h = T.avis(1, 'À transmettre', p.p || 'Notez le message affiché et l’heure, puis contactez le support : vous avez déjà fait le plus important.'); bt(f, 'Copier mon message pour le support', () => copier(message()), 'suite'); }, 'chip-btn'); x.append(c); f.append(x); };
      demande();
      const actes = mk('div', 'chips ba-actes'); bt(actes, 'Copier', () => copier(texte(p)), 'chip-btn');
      bt(actes, 'Envoyer', () => { if (navigator.share && matchMedia('(pointer: coarse)').matches) navigator.share({ title: p.t, text: texte(p) }).catch(() => {}); else A.copyText(`https://jeremy-grosjean.fr/#base-${p.id}`).then(o => toast(o ? 'Adresse de la fiche copiée' : A.t('copyFail'))); }, 'chip-btn');
      bt(actes, 'Imprimer', () => { const ol = mk('ol'); p.e.forEach(x => ol.append(mk('li', '', x))); const s = T.qrDessin(`https://jeremy-grosjean.fr/#base-${p.id}`, p.t), x = mk('p'); x.append('Scannez pour rouvrir cette fiche.', mk('br'), mk('b', '', 'jeremy-grosjean.fr/#base-' + p.id)); T.imprime(r.ic, p.t, [ol], [s, x]); }, 'chip-btn'); actes.append(A.etoile('b:' + p.id, p.t)); e.append(actes);
      e.append(mk('h3', '', 'Pannes voisines')); voisines(p).forEach(v => e.append(ligne(v))); haut(); if (!direct) e.querySelector('.ba-h').focus({ preventScroll: true });
    }
    const v = voulue && parId(voulue); voulue = null; if (v) fiche(v, true); else liste(true);
  }
  return { RAYONS, PANNES, cherche, vue, duJour, voisines, parId, ouvre: id => { voulue = id || null; if (!id) { q = ray = ''; } }, demande: x => { q = x; ray = ''; } };
};
