/* jeremy-grosjean.fr — Lot 127 : la base de 200 pannes. Chargée seulement à sa première ouverture, puis disponible sans Internet.
   Le texte se corrige directement ici. Une ligne par information :
     = rayon   # identifiant Titre   ~ autres mots, pour la recherche   ? cause la plus fréquente   - un geste   > quand transmettre, et avec quoi
   La recherche comprend les mots de tous les jours (« mon ordi rame ») et une faute de frappe. Rien n'est envoyé. */
'use strict';
window.JG_BASE = function () {
  const TEXTE = `
=win 🪟 Démarrage et Windows
#ecran-noir L’écran reste noir au démarrage
~rien ne s’affiche, pas d’image, écran éteint, ventilateur qui tourne, démarre mais écran noir, allumé sans image, reste noire, rien à l’écran, affichage noir, s’allume mais je ne vois rien, allumé mais l’écran ne montre rien, j’entends l’ordinateur tourner, écran tout noir, s’allume mais tout noir, écran noir démarrage, écran noir allumage, pc écran noir
?L’écran est éteint, débranché ou réglé sur la mauvaise entrée. Plus rarement, c’est l’affichage de Windows qui s’est figé.
-Vérifiez que le voyant de l’écran est allumé et que son câble est enfoncé aux deux bouts.
-Tapez Win + Ctrl + Maj + B : un bip ou un clignotement dit que l’affichage a redémarré.
-Tapez Win + P, puis flèche du bas et Entrée, pour changer d’écran.
-Maintenez le bouton d’alimentation 10 secondes, attendez un instant, puis rallumez.
>Noir aussi avec un autre écran et un autre câble : la carte graphique ou la carte mère est à vérifier.
#pas-allume L’ordinateur ne s’allume pas du tout
~mort, aucun voyant, ne réagit pas, bouton sans effet, pas de courant, refuse de démarrer, j’appuie sur le bouton et rien ne se passe, ne démarre plus, hs, aucune lumière, marche plus du tout, veut plus s’allumer, aucune réaction, plus rien du tout, mort ce matin, bouton power, ne veut plus démarrer, ne démarre pas, pas de voyant
?Le courant n’arrive pas : prise, multiprise, chargeur ou batterie vide.
-Essayez une autre prise, directement au mur, sans multiprise.
-Sur une tour, l’interrupteur à l’arrière, près du câble, doit être sur I.
-Sur un portable, laissez le chargeur branché 15 minutes, puis réessayez.
-Débranchez tout, maintenez le bouton 30 secondes, rebranchez et rallumez.
>Aucun voyant avec un autre chargeur : l’alimentation ou la carte mère est à vérifier.
#redemarre-boucle L’ordinateur redémarre sans arrêt
~boucle, tourne en rond, redémarre tout seul au démarrage, n’arrête pas de redémarrer, reboot en boucle, relance tout seul, revient au logo, recommence sans fin, redémarre toutes les cinq minutes, jamais jusqu’au bureau, redémarre trois fois de suite, redémarre tout seul, redémarrage permanent
?Une mise à jour, un pilote ou un appareil branché empêche Windows de finir son démarrage.
-Débranchez clés USB, disques, imprimante et station d’accueil, puis rallumez.
-Après deux ou trois démarrages ratés, Windows ouvre ses outils de réparation : laissez-le faire.
-Choisissez Dépannage, Options avancées, puis Désinstaller des mises à jour.
-Au même endroit, essayez Restauration du système, si un point existe.
>Une clé BitLocker est demandée, ou rien n’y fait : ne réinstallez pas, vos fichiers sont sans doute encore là.
#ecran-bleu Écran bleu, ou noir, avec un code d’arrêt
~bsod, stop, plantage de windows, erreur bleue, frimousse, smiley triste, code stop, crash, votre pc a rencontré un problème, doit redémarrer, page bleue, texte blanc sur fond bleu, collecte des informations, écran bleu, code d’arrêt
?Un pilote, une mise à jour ou un composant qui lâche. Sur un Windows 11 à jour, cet écran est devenu noir.
-Photographiez le code d’arrêt, en majuscules, et le nom du fichier s’il y en a un.
-Laissez redémarrer. C’est la première fois ? Notez l’heure et continuez.
-Débranchez ou désinstallez ce que vous avez ajouté récemment.
-Ouvrez Paramètres, Windows Update, et installez ce qui attend.
>Deux fois dans la semaine : transmettez les codes et les heures.
#cle-bitlocker Windows demande une clé de récupération
~bitlocker, 48 chiffres, écran bleu clé, disque chiffré, clé bitlocker, récupération bitlocker, code de récupération, entrer la clé de récupération, chiffres demandés au démarrage, identifiant de clé, clé de récupération, demande une clé au démarrage
?Le disque est protégé, et Windows a remarqué un changement : BIOS mis à jour, réglage ou pièce remplacée.
-Notez les 8 premiers caractères de l’identifiant affiché à l’écran.
-PC personnel : depuis un autre appareil, cherchez la clé dans votre compte Microsoft, page « Clés de récupération BitLocker ».
-PC du travail : demandez la clé au support, qui vérifiera votre identité.
-Tapez les 48 chiffres. Les tirets se mettent tout seuls.
>La clé est redemandée à chaque démarrage : le support doit remettre la protection en ordre.
#maj-bloquee Une mise à jour tourne depuis des heures
~windows update, bloqué à 30 %, ne pas éteindre, interminable, coincée, pourcentage, reste à 35 %, configuration des mises à jour, windows se met à jour, trois heures que windows installe, préparation de windows, ne pas éteindre votre ordinateur, mise à jour interminable, mise à jour bloquée, mise à jour pourcentage, mise à jour heures, mise à jour n’avance pas
?Une grosse mise à jour peut durer plus d’une heure, avec un pourcentage longtemps figé.
-Laissez l’ordinateur branché et allumé. Ne coupez rien avant deux heures sans aucun changement.
-Regardez le voyant du disque : s’il clignote, attendez encore.
-Figé depuis plus de deux heures ? Maintenez le bouton d’alimentation 10 secondes, puis rallumez.
-Au redémarrage, Windows termine la mise à jour ou l’annule tout seul.
>Deux échecs de suite : notez le code en 0x8, dans Windows Update, Historique des mises à jour.
#maj-erreur Windows Update affiche une erreur
~0x80070002, 0x800f, échec de la mise à jour, réessayer, mise à jour impossible, échoue, refuse de s’installer, erreur de mise à jour, 0x80070643, mise à jour échouée, windows update bloqué, windows update erreur, mise à jour échoue, mise à jour code
?Un téléchargement abîmé, un disque presque plein ou une connexion qui coupe.
-Vérifiez qu’il reste au moins 20 Go libres sur le disque C.
-Redémarrez, puis ouvrez Paramètres, Windows Update, Rechercher des mises à jour.
-Lancez l’aide : Paramètres, Système, Résolution des problèmes, Autres utilitaires, Windows Update.
-PC du travail : les mises à jour peuvent être réglées par l’organisation, ne forcez pas.
>Même code après un redémarrage : transmettez-le en entier, avec son 0x au début.
#menu-demarrer Le menu Démarrer ou la barre du bas ne répond plus
~barre des tâches figée, clic sans effet, bureau bloqué, explorateur, je clique sur démarrer et rien ne s’ouvre, bouton windows, touche windows, menu bloqué, touche windows sans effet, menu windows, clic en bas à gauche, démarrer bloqué, menu démarrer, barre du bas ne répond plus
?L’Explorateur Windows, qui dessine le bureau, s’est figé.
-Tapez Ctrl + Maj + Échap pour ouvrir le Gestionnaire des tâches.
-Cherchez « Explorateur Windows », faites un clic droit, puis Redémarrer.
-Le Gestionnaire ne s’ouvre pas ? Ctrl + Alt + Suppr, puis le bouton d’arrêt en bas à droite, Redémarrer.
-Installez les mises à jour en attente.
>Cela revient chaque jour : notez depuis quand, et quel logiciel venait d’être installé.
#barre-taches La barre des tâches a disparu
~barre du bas, masquée, icônes au milieu, plein écran, barre en bas partie, plus la barre, barre windows, barre cachée, barre avec l’heure, heure et icônes disparues, barre du bas partie, barre invisible, barre des tâches disparue, barre des tâches cachée
?Le masquage automatique est activé, ou une application est en plein écran.
-Amenez la souris tout en bas : si la barre apparaît, elle est seulement masquée.
-Tapez F11 pour quitter le plein écran d’un navigateur.
-Ouvrez Paramètres, Personnalisation, Barre des tâches, puis Comportements de la barre des tâches.
-Décochez « Masquer automatiquement la barre des tâches ». L’alignement à gauche ou au centre se règle au même endroit.
>Réglages grisés : ils sont fixés par l’organisation.
#icones-bureau Mes icônes ont disparu du bureau
~bureau vide, plus de raccourcis, fichiers du bureau, raccourcis disparus, plus rien sur le bureau, fond d’écran seul, bureau tout vide, mes dossiers du bureau ont disparu, raccourcis effacés, plus aucun raccourci sur mon bureau, icônes disparues
?L’affichage des icônes est coupé, ou le bureau est maintenant rangé dans OneDrive.
-Clic droit sur le bureau, Affichage, puis « Afficher les éléments du Bureau ».
-Cherchez dans OneDrive, dossier Bureau : vos fichiers y sont peut-être.
-Vérifiez votre nom dans le menu Démarrer : êtes-vous dans la bonne session ?
-Redémarrez l’ordinateur.
>Un message parle de « profil temporaire » : n’enregistrez rien et lisez la fiche de ce nom.
#profil-temporaire « Vous êtes connecté avec un profil temporaire »
~bureau vide, réglages perdus, session neuve, profil, plus mes documents, session vide, réglages revenus à zéro, rien de ce que je fais n’est gardé, bureau tout neuf, session temporaire, profil temporaire, bureau remis à zéro
?Windows n’a pas pu ouvrir votre profil et vous en prête un provisoire.
-Ne créez aucun fichier : tout disparaît à la fermeture de la session.
-Choisissez Redémarrer, et non Arrêter, puis reconnectez-vous.
-Au travail, attendez une minute avant d’ouvrir la session : le réseau est parfois en retard.
>Encore provisoire : le support répare le profil. Vos fichiers sont presque toujours intacts.
#langue-clavier Le clavier écrit de mauvaises lettres
~qwerty, azerty, a à la place de q, clavier anglais, eng, je tape a et ça fait q, lettres inversées, touches inversées, chiffres sans majuscule, langue du clavier, accents, le w et le z inversés, clavier passé en anglais, mauvais caractères, lettres échangées, azerty devenu qwerty, clavier qwerty, tape a et obtient q, j’appuie sur a et ça met q
?Le clavier est passé en anglais : Q s’affiche à la place de A, et W à la place de Z.
-Regardez près de l’horloge : il doit être écrit FRA, et non ENG.
-Tapez Win + Espace jusqu’à retrouver « Français ».
-Des chiffres à la place des lettres ? Appuyez sur Verr Num, parfois avec Fn sur un portable.
-Pour retirer l’anglais : Paramètres, Heure et langue, Langue et région.
>Avant l’ouverture de session, la langue se change en bas à droite de l’écran.
#ecran-tourne L’image de l’écran s’est retournée
~à l’envers, pivoté, penché, portrait, écran à l’envers, tête en bas, rotation, tourné, de travers, vertical, affichage tourné sur le côté, image couchée, écran penché, tourner l’écran, image à l’envers, écran tourné
?Un raccourci a été tapé sans le vouloir, ou l’écran est réglé en portrait.
-Clic droit sur le bureau, Paramètres d’affichage, Orientation de l’affichage, Paysage.
-Sur certains PC, Ctrl + Alt + flèche du haut remet l’image droite.
-Sur une tablette PC, vérifiez le verrou de rotation : Win + A.
-Après le changement, cliquez sur « Conserver les modifications ».
#tout-grand Tout est devenu énorme, ou minuscule
~zoom, loupe, trop gros, trop petit, taille du texte, mise à l’échelle, lettres minuscules, écriture trop petite, affichage agrandi, icônes géantes, grossir, agrandir, lire, trop petit pour lire, j’ai du mal à lire, agrandir le texte, tout est gros, icônes énormes, tout est écrit en gros, écriture énorme, tout en gros, écran tout petit, zoom écran, loupe activée, loupe windows, loupe de windows par erreur
?Le zoom de la page, la Loupe ou la taille de l’affichage a changé.
-Dans un navigateur, Ctrl + 0 remet la taille normale.
-Win + Échap ferme la Loupe.
-Paramètres, Système, Écran, Mise à l’échelle : reprenez la valeur « recommandée ».
-Juste en dessous, la résolution doit aussi être « recommandée ».
#heure-fausse La date ou l’heure est fausse
~horloge, décalage, pile, fuseau, certificat, mauvaise année, mauvaise date, mauvaise heure, pas à l’heure, horloge en retard, avance, une heure de retard, jour faux, année fausse, changer l’heure, l’horloge avance, affiche une vieille année, affiche 2019, heure fausse, date fausse, horloge en avance, l’heure avance
?Le réglage automatique est coupé, le fuseau est mauvais, ou la pile de la carte mère est vide.
-Ouvrez Paramètres, Heure et langue, Date et heure, et activez « Régler l’heure automatiquement ».
-Vérifiez le fuseau horaire, puis touchez « Synchroniser maintenant ».
-Des sites refusent de s’ouvrir ? C’est normal avec une heure fausse : corrigez-la d’abord.
>L’heure repart en arrière à chaque démarrage : la pile de la carte mère est à changer.
#arret-bloque L’ordinateur ne s’éteint plus
~arrêter, reste allumé, met longtemps à s’éteindre, impossible d’éteindre, arrêt en cours, refuse de s’éteindre, fermer windows, bloqué sur arrêt en cours, je ferme mais il reste allumé, fermeture interminable, ne s’éteint pas, arrêt bloqué
?Un logiciel ou une mise à jour retient l’arrêt.
-Fermez vos logiciels, puis choisissez Redémarrer : Windows termine ce qui restait.
-Après ce redémarrage, essayez Arrêter.
-Aucun message de mise à jour depuis 15 minutes ? Maintenez le bouton 10 secondes.
>Chaque soir : notez le nom du logiciel cité à l’écran.
#veille L’ordinateur ne sort pas de veille
~ne se réveille pas, écran noir après une pause, capot fermé, reste endormi, écran noir en ouvrant le portable, se réveille pas, mise en veille, hibernation, j’ouvre le capot et rien, ne se rallume pas après une pause, endormi, sortie de veille, bloqué en veille, écran noir après veille
?Un pilote dort encore, ou la station d’accueil ne répond plus.
-Appuyez une seule fois, brièvement, sur le bouton d’alimentation.
-Sur un portable, ouvrez l’écran et branchez le chargeur.
-Débranchez la station d’accueil, attendez 10 secondes, rebranchez-la.
-En dernier, maintenez le bouton 10 secondes. Ce qui n’était pas enregistré peut être perdu.
>Tous les jours : les pilotes et le BIOS sont à mettre à jour par le support.
#installer-logiciel Je n’ai pas le droit d’installer un logiciel
~administrateur, bloqué, smartscreen, installation refusée, uac, droits administrateur, droits admin, mot de passe administrateur, installer un programme, installer une application, télécharger un logiciel, demande un mot de passe administrateur, nom d’utilisateur administrateur, installation bloquée, autorisation pour installer, droit administrateur, installer un logiciel
?Sur un PC du travail, les logiciels passent par le service informatique, pour éviter les virus.
-Ne contournez pas le blocage, même avec une version dite « portable ».
-Cherchez le logiciel dans le portail de votre organisation, s’il existe.
-Demandez-le au support : nom exact, site de l’éditeur, et pour quoi faire.
-Un logiciel équivalent est peut-être déjà autorisé : posez la question.
>PC personnel : téléchargez seulement sur le site de l’éditeur.
=lent 🐢 Lenteur et plantages
#lent L’ordinateur est lent aujourd’hui
~rame, long, sablier, rond qui tourne, ralenti, lenteur, traîne, pédale, met longtemps, patiner, tourne au ralenti, hyper lent, se traîne, une tortue, escargot, tout prend du temps, ça mouline, mouline, hyper long, ordinateur tortue, pc lent, ordinateur lent, ordinateur rame
?Trop de logiciels ouverts, une mise à jour en cours, ou un PC qui n’a pas redémarré depuis longtemps.
-Choisissez Redémarrer, et non Arrêter : avec « Arrêter », Windows garde une partie en mémoire.
-Attendez trois minutes avant d’ouvrir vos logiciels.
-Ctrl + Maj + Échap, Processus : cliquez sur Processeur, Mémoire, puis Disque pour voir ce qui en prend le plus.
-Sur un portable, branchez le chargeur.
>Toujours lent le lendemain : donnez le nom du programme en tête de liste, et l’heure.
#demarrage-lent Le démarrage est très long
~dix minutes, long à s’ouvrir, lancement automatique, met dix minutes à démarrer, lent à s’allumer, temps de démarrage, long le matin, un temps fou à se lancer, je prends un café en attendant, ouverture de session longue, démarrage lent, démarrage long, met du temps à s’allumer
?Trop de logiciels se lancent tout seuls, ou le disque est ancien.
-Ctrl + Maj + Échap, puis « Applications de démarrage ».
-Désactivez ce qui ne sert pas dès le matin : musique, jeux, aides d’imprimante.
-Laissez l’antivirus, OneDrive et les outils du travail.
-Redémarrez deux fois : la première est souvent plus longue.
>Un disque mécanique (HDD) explique souvent cette lenteur : un SSD change tout.
#logiciel-fige Un logiciel ne répond plus
~freeze, bloqué, planté, ne répond pas, figé, word figé, excel figé, programme planté, application bloquée, crash, sablier sans fin, réponse, fermer de force, gestionnaire des tâches, je peux plus cliquer, fenêtre blanche, fenêtre grisée, programme gelé, tout est figé, word s’arrête, excel plante, logiciel figé, programme ne répond pas, fenêtre figée
?Il attend le réseau, un fichier ou une fenêtre cachée.
-Attendez une minute : un gros fichier met parfois longtemps à s’enregistrer.
-Alt + Tab : une fenêtre cachée attend peut-être votre réponse.
-Ctrl + Maj + Échap, choisissez le logiciel, puis Fin de tâche. Ce qui n’est pas enregistré est perdu.
-Rouvrez-le : Word, Excel et PowerPoint proposent souvent une copie récupérée.
>Toujours avec le même fichier : c’est le fichier qui est abîmé, pas l’ordinateur.
#disque-100 Le disque est à 100 %
~disque saturé, gestionnaire des tâches, hdd, lent, disque 100 %, utilisation du disque, travaille sans arrêt, disque toujours occupé, disque qui gratte, tout est bloqué par le disque, le disque tourne à fond tout le temps, disque à 100
?Une mise à jour, l’antivirus ou la synchronisation lit tout le disque.
-Après un démarrage ou une mise à jour, laissez tourner 20 minutes.
-Dans le Gestionnaire, cliquez sur la colonne Disque pour voir le programme responsable.
-Redémarrez si rien ne baisse.
-Vérifiez qu’il reste au moins 15 % de place libre.
>Des claquements, ou des fichiers qui disparaissent : sauvegardez tout de suite, le disque lâche peut-être.
#memoire « Mémoire insuffisante »
~ram, saturée, trop d’onglets, mémoire vive, pas assez de mémoire, plus de mémoire, ram pleine, manque de mémoire, trop de programmes ouverts, mémoire pleine, message de mémoire, mémoire insuffisante, mémoire saturée
?Trop de logiciels et d’onglets sont ouverts en même temps.
-Fermez les onglets inutiles : chacun garde sa part de mémoire.
-Fermez complètement le navigateur et Teams, puis rouvrez-les.
-Enregistrez tout et redémarrez.
-Dans Excel, travaillez sur une copie sans les feuilles ni les images inutiles.
>Chaque jour, même avec peu de logiciels : l’ordinateur manque de mémoire pour ce travail.
#disque-plein « Espace disque insuffisant »
~disque plein, c: rouge, plus de place, nettoyer, plus de place sur c, stockage plein, disque dur plein, faire de la place, libérer de l’espace, saturé, disque c rouge, supprimer des fichiers inutiles, faire le ménage, plus d’espace, espace insuffisant, disque c plein, disque saturé, espace disque
?Téléchargements, corbeille, vidéos et anciennes mises à jour prennent la place.
-Videz la corbeille et le dossier Téléchargements.
-Ouvrez Paramètres, Système, Stockage, Recommandations de nettoyage.
-OneDrive : clic droit sur un dossier, « Libérer de l’espace ». Les fichiers restent en ligne.
-Activez l’Assistant stockage, au même endroit.
>Il reste moins de 5 Go après le ménage : demandez un disque plus grand ou un espace partagé.
#ventilateur Le ventilateur souffle très fort
~bruit, chauffe, chaud, souffle, bruit d’avion, bruyant, brûlant, surchauffe, il chauffe, turbine, soufflerie, brûle les genoux, ventile à fond, souffle sans arrêt, trop chaud, bruit d’aspirateur, ventilateur bruyant, souffle fort, pc chauffe
?Un programme travaille beaucoup, ou l’air ne passe plus.
-Posez le portable sur une surface dure, jamais sur un lit ou un coussin.
-Ctrl + Maj + Échap : regardez ce qui occupe le processeur.
-Vérifiez que les grilles ne sont pas bouchées par la poussière.
-Éteignez et laissez refroidir 15 minutes.
>Il s’éteint tout seul, ou sa coque se déforme : débranchez-le et ne l’utilisez plus.
#eteint-seul Il s’éteint tout seul
~coupe, arrêt brutal, surchauffe, batterie, s’arrête tout seul, s’éteint d’un coup, coupure, s’éteint sans prévenir, se coupe d’un coup, s’éteint quand je joue, s’éteint en plein travail, s’est éteint, chauffe et s’éteint, s’éteint tout seul, s’éteint brusquement
?Surchauffe, batterie usée ou alimentation trop faible.
-Notez si cela arrive sur batterie, sur secteur, ou dans les deux cas.
-Touchez le dessous : s’il est brûlant, laissez refroidir et dégagez les grilles.
-Essayez une autre prise et un autre chargeur de même puissance.
-Une vieille batterie peut tomber d’un coup de 20 % à zéro : restez branché.
>Coupure nette plusieurs fois : sauvegardez vos fichiers, puis faites vérifier l’appareil.
#navigateur-lent Le navigateur rame
~chrome lent, edge lent, firefox lent, onglets, extensions, cache, internet lent sur chrome, pages longues à s’ouvrir, trop d’onglets, firefox rame, google lent, des heures à afficher une page, internet rame, pages lentes, navigateur bloqué, navigateur lent
?Extensions, onglets et fichiers gardés en mémoire se sont accumulés.
-Ouvrez une fenêtre privée : si c’est rapide, une extension est en cause.
-Retirez les extensions dont vous ne vous servez pas.
-Ctrl + Maj + Suppr : effacez « Images et fichiers en cache », pas les mots de passe.
-Mettez le navigateur à jour : menu, Aide, À propos.
>Un seul site est lent, pour tout le monde : le problème vient du site.
#souris-folle La souris saute ou bouge toute seule
~pointeur, curseur fou, saccade, tremble, curseur qui bouge tout seul, pointeur incontrôlable, souris qui part, clique toute seule, tapis, la souris fait n’importe quoi, elle bouge sans moi, pointeur qui saute, clics tout seuls, curseur saute, curseur bouge, souris saute, souris bouge
?Pile faible, surface brillante, poussière, ou pavé tactile touché sans le vouloir.
-Changez la pile, ou rechargez la souris.
-Posez-la sur une feuille de papier et soufflez sur le capteur.
-Branchez le petit récepteur loin d’un disque USB 3, qui peut le brouiller.
-Sur un portable, coupez le pavé tactile un instant pour comparer.
>Elle ouvre des fenêtres et clique toute seule : coupez Internet et appelez le support.
#fenetre-perdue Une fenêtre est sortie de l’écran
~hors écran, disparue, invisible, deuxième écran débranché, introuvable, je vois plus ma fenêtre, fenêtre cachée, fenêtre partie, récupérer une fenêtre, logiciel ouvert mais invisible, ouverte mais je la vois pas, fenêtre en dehors, fenêtre ailleurs, coincée en haut, fenêtre hors écran, fenêtre invisible, fenêtre disparue
?Elle est restée sur un écran qui n’est plus branché.
-Cliquez sur l’application dans la barre des tâches pour la choisir.
-Win + Maj + flèche gauche ou droite la change d’écran.
-Win + flèche du haut l’agrandit sur l’écran actuel.
-Sinon Alt + Espace, Déplacement, puis les flèches du clavier.
#logiciel-ouvre-pas Un logiciel ne s’ouvre plus
~double-clic sans effet, se ferme aussitôt, rien ne se passe, programme ne se lance pas, application ne démarre pas, ne s’ouvre pas, icône sans effet, la fenêtre se referme direct, rien quand je clique dessus, programme mort, ne se lance pas, word ne veut plus se lancer, excel ne se lance plus, ne veut plus se lancer, logiciel ne s’ouvre pas
?Il tourne déjà sans se montrer, ou un de ses fichiers est abîmé.
-Ctrl + Maj + Échap : terminez toutes les lignes à son nom, puis relancez-le.
-Redémarrez l’ordinateur.
-Paramètres, Applications, Applications installées, trois points, Options avancées : Réparer, quand c’est proposé.
-PC personnel : désinstallez-le, puis réinstallez-le depuis le site de l’éditeur.
>Logiciel du travail : ne le désinstallez pas, le support a la bonne version.
#recherche-windows La recherche de Windows ne trouve rien
~indexation, rechercher, loupe, introuvable, chercher dans windows, loupe windows, recherche bloquée, rechercher un fichier, la loupe ne donne rien, recherche vide, retrouver un programme, recherche windows, recherche du menu démarrer
?La liste des fichiers est en cours de préparation, ou le dossier n’en fait pas partie.
-Redémarrez : la recherche se relance avec l’ordinateur.
-Paramètres, Confidentialité et sécurité, Recherche : regardez si l’indexation est finie.
-Cherchez directement dans le bon dossier, avec la case en haut à droite de l’Explorateur.
-Essayez un seul mot du nom du fichier.
=net 🌐 Internet et Wi-Fi
#wifi-absent Le Wi-Fi a disparu
~plus de réseaux, icône avion, bouton wifi, carte réseau, plus l’icône wifi, wifi introuvable, bouton wifi grisé, mode avion, aucun réseau trouvé, aucun réseau sans fil, je ne vois aucun réseau, wifi désactivé, plus de wifi du tout, wifi disparu, pas de wifi, plus de wifi
?Mode avion activé, interrupteur du portable, ou carte Wi-Fi endormie.
-Win + A : le mode avion doit être éteint et le Wi-Fi allumé.
-Cherchez une touche avec une antenne, ou un petit interrupteur sur le côté.
-Redémarrez l’ordinateur.
-Lancez l’aide : Paramètres, Système, Résolution des problèmes, Autres utilitaires, Réseau et Internet.
>Aucun réseau visible alors que le téléphone en voit : le pilote ou la carte est à vérifier.
#wifi-sans-internet Connecté au Wi-Fi, mais pas d’Internet
~globe, point d’exclamation, limité, page de connexion, hôtel, wifi sans internet, connecté sans accès, aucune connexion internet, wifi ok mais rien ne charge, globe barré, pas d’accès internet, internet coupé mais wifi connecté, les pages ne chargent pas, wifi connecté pas internet
?La box, le réseau ou une page de connexion bloque la sortie.
-Un autre appareil a-t-il Internet ? Non : débranchez la box 30 secondes, rebranchez, attendez 3 minutes.
-Hôtel, gare, café : ouvrez le navigateur, la page de connexion doit s’afficher.
-Coupez le VPN, puis réessayez.
-Oubliez le réseau, puis reconnectez-vous.
>Une adresse qui commence par 169.254 (commande ipconfig) : le réseau n’a pas répondu, dites-le au support.
#wifi-cle Le Wi-Fi refuse mon mot de passe
~clé wifi, impossible de se connecter à ce réseau, code box, mot de passe wifi, clé wifi refusée, mauvais code wifi, se connecter au wifi, la box refuse la clé, code sous la box, nouvelle box, mot de passe de la box, wifi mot de passe, wifi refuse
?Une majuscule, un 0 pris pour un O, ou une ancienne clé gardée en mémoire.
-Oubliez le réseau, puis retapez la clé en touchant l’œil pour la voir.
-Vérifiez Verr Maj et la langue du clavier.
-Relisez l’étiquette de la box : 0 et O, 1 et l, B et 8 se ressemblent.
-Un téléphone déjà connecté peut partager la clé avec un QR code.
>Au travail, le Wi-Fi demande souvent votre identifiant, pas une clé.
#wifi-lent Le Wi-Fi est lent dans une pièce
~faible, une barre, chambre, loin de la box, murs, internet lent, wifi faible, mauvais débit, capte mal le wifi, wifi loin, pas de wifi dans une chambre, répéteur, internet rame à l’étage, capte mal, débit faible, wifi lent, wifi coupe, wifi instable
?La distance, des murs épais, ou un appareil qui brouille.
-Comparez à côté de la box : si c’est rapide, la distance est en cause.
-Choisissez le réseau 5 GHz près de la box, 2,4 GHz plus loin.
-Posez la box en hauteur, dégagée, loin du micro-ondes.
-Pour une visio importante, branchez un câble réseau.
>Lent partout, même avec un câble : voyez avec votre opérateur.
#cable-reseau Le câble réseau ne donne rien
~rj45, ethernet, prise murale, filaire, croix rouge, votre domaine n’est pas disponible, domaine indisponible, aucun serveur d’ouverture de session, pas d’internet en filaire, branché en câble sans internet, câble ethernet, pas de réseau par câble, prise réseau, branché sur la box en câble, câble bleu, câble jaune, voyant réseau éteint, câble réseau
?Câble abîmé, prise murale non reliée, ou station d’accueil endormie.
-Regardez les petits voyants près de la prise de l’ordinateur : ils doivent s’allumer.
-Essayez un autre câble, puis une autre prise murale.
-Avec une station d’accueil, débranchez son alimentation 10 secondes.
-Redémarrez, câble branché.
>Donnez le numéro écrit sur la prise murale : le support en a besoin.
#site-refuse Un seul site ne s’ouvre pas
~page introuvable, inaccessible, ce site est inaccessible, un site ne marche pas, page ne charge pas, site en panne, site bloqué, site web introuvable, google oui mais pas ce site, le site ne charge pas, site de la banque, site des impôts, ce site ne répond pas, un seul site, site ne s’ouvre pas, site inaccessible
?Le site est en panne, l’adresse est fausse, ou le navigateur garde une vieille page.
-Ouvrez un autre site : s’il marche, Internet n’est pas en cause.
-Retapez l’adresse à la main, sans passer par un ancien favori.
-Ctrl + F5 recharge la page sans la mémoire du navigateur.
-Essayez une fenêtre privée, puis le téléphone en 4G.
>Bloqué seulement au travail : demandez l’ouverture au support, avec l’adresse et la raison.
#connexion-non-privee « Votre connexion n’est pas privée »
~certificat, non sécurisé, cadenas barré, net::err_cert, certificat invalide, site non sécurisé, alerte de sécurité du navigateur, cadenas, le site est dangereux, site pas sécurisé, avertissement rouge du navigateur, connexion pas privée, certificat expiré
?L’heure de l’ordinateur est fausse, le Wi-Fi public attend une connexion, ou le certificat du site a expiré.
-Vérifiez la date et l’heure de l’ordinateur.
-Relisez l’adresse, lettre par lettre.
-Sur un Wi-Fi public, ouvrez d’abord sa page de connexion.
-Ne forcez pas le passage, et ne tapez ni mot de passe ni carte bancaire.
>Un site du travail affiche ce message chez tout le monde : prévenez le support.
#erreurs-web Erreur 403, 404, 500 ou 503
~code d’erreur, page d’erreur, bad gateway, forbidden, page 404, erreur 502, erreur serveur, not found, interdit, service indisponible, page interdite, erreur du site, erreur 404, 404, erreur 500, erreur 503, erreur 403
?Le site répond, mais il refuse ou ne peut pas.
-404 : la page n’existe plus. Repartez de l’accueil du site.
-403 : accès interdit. Connectez-vous avec le bon compte.
-500, 502, 503 : le site est en panne ou saturé. Réessayez dans dix minutes.
-429 : trop de demandes d’un coup. Attendez avant de recommencer.
>Un site du travail en 500 ou 503 : prévenez, avec l’heure exacte.
#vpn-refuse Le VPN ne se connecte pas
~forticlient, globalprotect, anyconnect, tunnel, télétravail, vpn impossible, vpn coupé, vpn bloqué, erreur vpn, connexion vpn échouée, globalprotect ne se lance pas, accès à distance, se connecter de la maison, vpn ne se connecte pas, vpn refusé, vpn échoue
?Internet est absent, le mot de passe a changé, ou la demande n’est pas validée sur le téléphone.
-Ouvrez un site ordinaire pour vérifier Internet.
-Quittez complètement le VPN, puis relancez-le.
-Retapez le mot de passe, surtout s’il vient de changer.
-Validez la demande sur le téléphone, seulement si elle vient de vous.
>Notez le message et le pourcentage où il s’arrête : cela dit d’où vient le blocage.
#vpn-vide Le VPN est connecté, mais rien ne s’ouvre
~intranet inaccessible, serveur, partage, télétravail, vpn ok mais pas d’accès, vpn sans serveur, intranet ne s’ouvre pas, dossiers du bureau à distance, connecté mais aucun dossier, lecteurs absents à la maison, vpn sans dossiers, vpn ok mais pas de dossiers, vpn connecté rien, vpn sans accès
?Les adresses internes ne sont pas trouvées, ou deux VPN se gênent.
-Coupez tout VPN personnel.
-Déconnectez le VPN, attendez 10 secondes, reconnectez-le.
-Fermez et rouvrez le navigateur.
-Ouvrez l’intranet par son adresse complète, depuis un favori sûr.
>Une seule application refuse : ce sont peut-être vos droits, pas le VPN.
#visio-saccade L’image et la voix saccadent en réunion
~coupures, voix hachée, image figée, débit, visio qui lague, ça coupe en visio, zoom saccade, teams saccade, son haché, image bloquée, robotisée, réunion qui freeze, les gens se figent, je perds les gens, image pixelisée, voix de robot, ça rame en visio, visio saccade, réunion saccade, image figée en réunion
?Le débit est trop faible, ou partagé avec d’autres.
-Coupez votre caméra : la voix passe d’abord.
-Arrêtez les téléchargements et les vidéos en cours.
-Rapprochez-vous de la box, ou branchez un câble.
-En secours, rejoignez la réunion avec le téléphone en 4G ou 5G.
>Toujours aux mêmes heures : c’est la ligne, ou le réseau du bâtiment.
#partage-connexion Utiliser mon téléphone comme Internet de secours
~partage de connexion, point d’accès, hotspot, 4g, 5g, internet avec le téléphone, modem, 4g pour l’ordinateur, connexion de secours, plus d’internet à la maison, utiliser la 5g, utiliser la 4g de mon téléphone, internet du téléphone
?Pratique quand la box ou le réseau tombe.
-iPhone : Réglages, Partage de connexion, puis autorisez les autres à se connecter.
-Android : Paramètres, Réseau et Internet, Point d’accès et partage de connexion.
-Sur l’ordinateur, choisissez le nom du téléphone dans la liste des Wi-Fi.
-Branchez le téléphone : le partage vide vite la batterie.
>Surveillez votre forfait : une heure de visio dépasse souvent 1 Go.
#favoris-perdus Mes favoris ont disparu
~marque-pages, barre de favoris, signets, plus de favoris, marque-pages perdus, favoris chrome, récupérer mes favoris, mes sites enregistrés, étoiles, retrouver mes sites préférés, favoris disparus, favoris perdus, marque-pages disparus
?La barre est masquée, le profil n’est pas le bon, ou la synchronisation est coupée.
-Ctrl + Maj + B affiche ou masque la barre, dans Chrome, Edge et Firefox.
-Regardez la photo ou l’initiale du navigateur : êtes-vous dans le bon profil ?
-Reconnectez-vous au compte du navigateur et activez la synchronisation.
-Regardez aussi dans l’autre navigateur : les favoris ne sont pas communs.
#fenetre-bloquee Le site n’arrive pas à ouvrir une fenêtre
~pop-up, fenêtre surgissante, paiement, impression, popup bloqué, nouvelle fenêtre bloquée, autoriser les fenêtres, fenêtre de paiement, le site veut ouvrir une fenêtre, rien ne s’ouvre quand je clique sur le site, pop-up bloqué, popup, fenêtre bloquée par le navigateur
?Le navigateur bloque les fenêtres qui s’ouvrent seules.
-Regardez au bout de la barre d’adresse : une petite icône signale le blocage.
-Cliquez dessus et autorisez ce site seulement.
-Recommencez l’action depuis le début.
-Sinon, essayez un autre navigateur.
>N’autorisez jamais les fenêtres d’un site que vous ne connaissez pas.
#telechargement Où est passé mon téléchargement ?
~fichier téléchargé, bloqué, dangereux, introuvable, je trouve pas ce que j’ai téléchargé, dossier téléchargements, pdf téléchargé, où vont les fichiers, j’ai téléchargé ma facture, fichier enregistré où, retrouver un téléchargement, fichier téléchargé introuvable
?Il est rangé dans Téléchargements, ou retenu par la protection du navigateur.
-Ctrl + J affiche la liste des téléchargements.
-Cliquez sur l’icône de dossier pour voir où il est rangé.
-« Fichier dangereux » : ne le gardez que s’il vient d’un site connu et attendu.
-Vérifiez qu’il reste de la place sur le disque.
>Document du travail bloqué : transmettez l’adresse de la page, pas le fichier.
#connexion-boucle Le site redemande sans arrêt de me connecter
~cookies, boucle, session expirée, déconnecté, me déconnecte tout le temps, déconnexion, se reconnecter, session qui saute, cookie, me redemande mes identifiants à chaque fois, se souvenir de moi, netflix, reconnecter sans arrêt, redemande la connexion, site déconnecte, sso en boucle, connexion en boucle
?Les cookies sont bloqués ou trop vieux, ou deux comptes se mélangent.
-Fermez tous les onglets du site, puis rouvrez-en un seul.
-Essayez une fenêtre privée : si cela marche, effacez les cookies de ce site.
-Vérifiez la date et l’heure de l’ordinateur.
-Déconnectez l’autre compte, personnel ou professionnel.
>Seulement sur un site du travail : précisez le navigateur et l’heure.
#pub-notifications Des publicités s’affichent dans un coin de l’écran
~notification, virus, pub, arnaque, fenêtre en bas à droite, pubs en bas à droite, publicité, spam de notifications, popups de pub, alertes bizarres, plein de pubs, notifications de pub, annonces, fenêtres de jeux, publicités, pubs, notifications publicitaires, pubs qui s’ouvrent toutes seules, des pubs s’ouvrent
?Un site a obtenu le droit d’envoyer des notifications. En général, ce n’est pas un virus.
-Ne cliquez pas sur la publicité : passez par les réglages.
-Dans les paramètres du navigateur, cherchez « notifications ».
-Retirez tous les sites que vous ne reconnaissez pas.
-Retirez aussi les extensions inconnues.
>Un numéro de téléphone s’affiche : c’est une arnaque, n’appelez pas.
#dns « Le serveur DNS ne répond pas »
~dns, nom introuvable, résolution, adresse introuvable, serveur dns, dns_probe, probleme de dns, dns en panne, adresse du serveur, dns introuvable
?Le service qui traduit les noms de sites en adresses ne répond plus.
-Un autre appareil a le même souci ? Redémarrez la box.
-Coupez le VPN et réessayez.
-Dans l’Invite de commandes, tapez ipconfig /flushdns, puis Entrée.
-Redémarrez l’ordinateur.
>Au travail, ne changez pas les adresses DNS à la main : prévenez le support.
=cpt 🔑 Comptes et mots de passe
#mdp-refuse Mon mot de passe est refusé
~incorrect, oublié, identifiant, connexion impossible, mauvais mot de passe, mot de passe incorrect, mot de passe oublié, je connais plus mon mot de passe, perdu mon mot de passe, réinitialiser mon mot de passe, pourtant le bon, se connecter, je me souviens plus, j’ai tapé dix fois, pas le bon mot de passe, mes identifiants, je ne peux pas me connecter, mot de passe refusé
?Verr Maj, un clavier en anglais, ou un mot de passe changé récemment.
-Vérifiez Verr Maj et la langue du clavier.
-Touchez l’œil, au bout de la case, pour relire ce que vous tapez.
-Arrêtez-vous après trois essais : le compte peut se bloquer.
-Utilisez « Mot de passe oublié » sur la page habituelle.
>Le support ne demande jamais votre mot de passe. Il vérifie votre identité, puis vous aide à en choisir un autre.
#compte-verrouille Mon compte est verrouillé
~bloqué, trop d’essais, verrouillage, compte bloqué, trop de tentatives, débloquer mon compte, compte suspendu, suspendu après plusieurs essais, plusieurs erreurs de mot de passe, compte désactivé, compte verrouillé
?Trop d’essais faux, souvent par un téléphone qui garde l’ancien mot de passe.
-Attendez 15 à 30 minutes : beaucoup de comptes se rouvrent seuls.
-Mettez à jour le mot de passe sur le téléphone et la tablette, messagerie et Wi-Fi.
-Fermez vos sessions ouvertes sur d’autres ordinateurs.
-Réessayez une seule fois.
>Il se rebloque tout seul : dites-le, un appareil oublié essaie encore l’ancien mot de passe.
#mdp-expire « Votre mot de passe a expiré »
~expiration, changer, renouveler, mot de passe périmé, changer mon mot de passe, mot de passe à renouveler, votre mot de passe doit être changé, il faut changer le mot de passe, tous les trois mois, mot de passe expiré
?L’organisation demande un changement à date fixe.
-Changez-le depuis l’ordinateur, jamais depuis un lien reçu par e-mail.
-Au travail : Ctrl + Alt + Suppr, Modifier un mot de passe.
-À distance, connectez d’abord le VPN.
-Mettez ensuite à jour le téléphone et la messagerie.
>Un e-mail annonce l’expiration et donne un lien : c’est souvent un piège.
#mdp-regles Mon nouveau mot de passe n’est pas accepté
~trop simple, règles, complexité, déjà utilisé, nouveau mot de passe refusé, mot de passe trop faible, caractère spécial, critères, une majuscule un chiffre, critères de sécurité, ne correspond pas aux exigences, mot de passe pas assez fort
?Trop court, trop proche de l’ancien, ou contenant votre nom.
-Choisissez une phrase de plusieurs mots : elle est plus solide et plus facile à retenir.
-Ajoutez un chiffre et un signe si la règle l’exige.
-Évitez votre nom, une date et vos anciens mots de passe.
-Déjà changé aujourd’hui ? Certaines règles imposent d’attendre un jour.
>Envoyez au support la règle affichée, jamais le mot de passe essayé.
#code-absent Le code de connexion n’arrive pas
~sms, double authentification, mfa, 2fa, code de sécurité, code sms pas reçu, pas de code, attends le code, code de vérification, code par mail, code par texto, texto pas reçu, attends le code depuis dix minutes, code pas reçu, sms pas reçu, attend le code
?Le téléphone ne capte pas, le numéro a changé, ou le message a du retard.
-Attendez une minute, puis demandez un seul nouveau code : seul le dernier marche.
-Vérifiez que le téléphone capte et que le mode avion est éteint.
-Comparez le numéro : la page en montre les derniers chiffres.
-Choisissez une autre méthode sur la page de connexion.
>Numéro changé : le support vérifiera votre identité avant de le remplacer.
#code-refuse Le code de l’application est toujours refusé
~authenticator, 6 chiffres, code incorrect, décalage, code authenticator faux, code invalide, code expiré, code à six chiffres, google authenticator, mauvais chiffre, le code change tout le temps, code refusé, code de l’application refusé
?L’heure du téléphone est décalée, et les codes en dépendent.
-Réglez la date et l’heure du téléphone sur automatique.
-Attendez le code suivant, puis tapez-le tout de suite.
-Vérifiez la ligne : plusieurs comptes peuvent se ressembler.
-Essayez un code de secours, si vous en avez gardé.
>Ligne supprimée ou téléphone neuf : le compte doit être relié de nouveau.
#demande-inattendue On me demande de valider une connexion que je n’ai pas faite
~notification, approuver, refuser, inconnu, mfa, notification de connexion, c’est pas moi, approuver une connexion, demande microsoft, accepter une connexion, connexion depuis un autre pays, tentative de connexion, alerte de connexion, demande de connexion inattendue, valider une connexion, connexion depuis un autre pays, connexion depuis la russie, connexion depuis l’étranger, alerte de connexion inhabituelle
?Quelqu’un connaît votre mot de passe et essaie d’entrer.
-Refusez, et choisissez « Ce n’est pas moi » si c’est proposé.
-Changez tout de suite votre mot de passe.
-Ne validez jamais « pour que cela s’arrête ».
-Vérifiez les connexions récentes de votre compte.
>Vous avez validé par erreur : appelez le support sans attendre.
#nouveau-telephone J’ai changé de téléphone et je ne peux plus me connecter
~authenticator, authentificator, transfert, application de codes, ancien téléphone, nouveau téléphone plus d’authenticator, perdu l’application de codes, code sur l’ancien téléphone, racheté un iphone, application vide, ancien téléphone cassé, mes codes ont disparu, changé de téléphone, téléphone changé, nouveau téléphone connexion
?L’application de codes ne suit pas toujours toute seule.
-Gardez l’ancien téléphone allumé : il peut encore valider.
-Installez l’application sur le nouveau, puis ajoutez-y votre compte.
-Retirez l’ancien appareil seulement après un essai réussi.
-Sans l’ancien, choisissez une autre méthode : SMS ou code de secours.
>Plus aucune méthode : seul le support peut remettre à zéro, après avoir vérifié votre identité.
#code-pin Windows refuse mon code PIN
~code confidentiel, pin indisponible, windows hello, pin refusé, code pin oublié, pin windows, pin incorrect, ne veut plus de mon pin, pin bloqué, créer un nouveau pin, pin oublié
?Le code PIN ne vaut que sur cet ordinateur. Une mise à jour a pu l’effacer.
-Touchez « Options de connexion », puis la clé : tapez votre mot de passe.
-Une fois entré, ouvrez Paramètres, Comptes, Options de connexion, Code PIN.
-Choisissez « J’ai oublié mon code PIN » et suivez les étapes.
-Trop d’essais ? Redémarrez avant de recommencer.
>PC du travail : il faut parfois être connecté à Internet pour le recréer.
#empreinte L’empreinte ou le visage n’est plus reconnu
~windows hello, touch id, face id, capteur, doigt non reconnu, lecteur d’empreinte, reconnaissance faciale, ne reconnaît plus mon doigt, mon visage, doigt refusé, empreinte
?Capteur sale, doigt humide, lumière trop forte, ou mise à jour.
-Nettoyez le capteur avec un chiffon sec.
-Entrez avec le code ou le mot de passe.
-Supprimez l’empreinte ou le visage, puis enregistrez-le de nouveau.
-Ajoutez un deuxième doigt, en secours.
>L’option a disparu : un pilote ou une règle de l’organisation l’a coupée.
#mots-de-passe-navigateur Le navigateur ne propose plus mes mots de passe
~remplissage automatique, enregistrés, gestionnaire, chrome a oublié mes mots de passe, mots de passe enregistrés, retrouver mes mots de passe, remplissait tout seul, ne se remplit plus, identifiants enregistrés, mots de passe sauvegardés, navigateur ne garde plus les mots de passe
?Un autre profil est ouvert, le réglage est coupé, ou l’adresse du site n’est pas la même.
-Vérifiez le profil utilisé, en haut de la fenêtre.
-Ouvrez les paramètres du navigateur, Mots de passe, et cherchez le nom du site.
-Relisez l’adresse : une lettre différente, et c’est peut-être un faux site.
-Changé d’ordinateur ? Activez la synchronisation.
>Le remplissage refuse une page qui « ressemble » à la vraie : n’insistez pas, c’est un signe d’hameçonnage.
#autre-session Windows affiche le nom de quelqu’un d’autre
~autre utilisateur, changer de compte, poste partagé, session de mon collègue, mauvais nom à l’ouverture, pas mon compte, changer d’utilisateur, nom de l’ancien propriétaire, compte d’un autre, ancien utilisateur, nom d’un autre, affiche le nom d’un autre, session de quelqu’un d’autre
?Le dernier nom utilisé reste affiché.
-Cliquez sur « Autre utilisateur », en bas à gauche.
-Tapez votre identifiant complet, parfois avec le nom du domaine.
-Ne travaillez jamais dans la session d’un collègue.
-En partant, choisissez Se déconnecter : fermer l’écran ne suffit pas.
>Votre compte n’est pas accepté sur ce poste : il faut peut-être une autorisation.
#acces-refuse « Accès refusé »
~droits, autorisation, permission, dossier, application, pas l’autorisation, pas les droits, dossier interdit, permission refusée, accès interdit, vous ne disposez pas des autorisations, droits insuffisants, je n’ai plus accès, refusé, accès refusé
?Votre compte marche, mais il n’a pas encore ce droit.
-Notez le nom exact du dossier ou de l’application.
-Vérifiez que vous utilisez le bon compte.
-Le droit vient d’être donné ? Fermez la session, puis rouvrez-la.
-Demandez l’accord du responsable : le support ne peut pas décider à sa place.
>Envoyez le chemin, le nom du responsable et le type d’accès : lire, ou modifier.
#compte-pirate Je crois qu’on a piraté mon compte
~intrus, piratage, messages envoyés à ma place, connexion inconnue, on a piraté mon compte, compte hacké, hacker, quelqu’un utilise mon compte, instagram piraté, facebook piraté, boîte mail piratée, des amis reçoivent des messages de ma part, mails partis sans moi, quelqu’un est entré, compte volé, compte piraté, boîte piratée, messages envoyés à mon insu
?Un mot de passe volé, ou déjà utilisé ailleurs.
-Changez le mot de passe depuis un appareil sûr.
-Déconnectez toutes les sessions ouvertes, dans les réglages du compte.
-Vérifiez les règles et les redirections de la messagerie : les pirates en ajoutent.
-Activez la double authentification.
>Compte du travail : appelez tout de suite, sans attendre d’être sûr.
#deux-comptes Mes deux comptes Microsoft se mélangent
~personnel, professionnel, scolaire, mauvais compte, compte pro et perso, mélange de comptes, mauvais compte microsoft, se connecter avec l’autre compte, compte étudiant et perso, se confondent, ouvre le mauvais compte, changer de compte microsoft, deux comptes
?La même adresse peut servir à un compte personnel et à un compte professionnel.
-Choisissez « Compte professionnel ou scolaire » quand la question s’affiche.
-Utilisez une fenêtre privée pour le second compte.
-Mieux : créez un profil de navigateur par compte.
-Déconnectez celui qui ne sert pas avant d’ouvrir un lien.
>Un lien partagé refuse toujours : demandez à quelle adresse il a été envoyé.
#depart-collegue Un collègue part : que faire de ses accès ?
~départ, fermeture, boîte aux lettres, transfert, départ d’un salarié, quelqu’un quitte l’équipe, fermer un compte, supprimer un accès, stagiaire qui part, un stagiaire s’en va, fin de contrat, démission, supprimer un utilisateur, départ d’un agent, part à la retraite, quitte le service, accès d’un agent parti
?Un compte oublié reste une porte ouverte.
-Prévenez le support avec la date exacte du départ.
-Décidez qui reprend la boîte et les dossiers, avec l’accord du responsable.
-Faites rendre l’ordinateur, le téléphone et le badge.
-N’utilisez jamais son mot de passe, même avec son accord.
>Départ immédiat : appelez, n’écrivez pas.
=mail ✉️ E-mail et agenda
#mail-attendu J’attends un e-mail qui n’arrive pas
~pas reçu, courrier indésirable, spam, perdu, pas reçu le mail, mail jamais arrivé, mail de confirmation, mail perdu, indésirables, on m’a envoyé un mail mais je l’ai pas, je ne reçois pas un message, message pas arrivé, mail pas reçu, mail pas arrivé, attend un mail
?Il est dans les indésirables, rangé par une règle, ou l’adresse était fausse.
-Regardez dans Courrier indésirable, puis dans l’onglet Autres.
-Cherchez l’adresse de l’expéditeur dans toute la boîte.
-Vérifiez que votre boîte n’est pas pleine.
-Demandez à l’expéditeur s’il a reçu un message d’erreur.
>Donnez l’adresse de l’expéditeur, l’heure d’envoi et l’objet : le support peut suivre le message.
#mail-revient Mon message revient avec une erreur
~non remis, mailer-daemon, undeliverable, 550, rejeté, returned to sender, undelivered, mail non distribué, échec de remise, adresse introuvable, message refusé, mailer daemon, adresse inexistante, delivery failure, retour d’erreur, mon mail est revenu, message revenu, mail revenu, adresse inconnue, message non remis, mail rejeté
?Adresse fausse, boîte pleine ou message refusé.
-Relisez l’adresse, lettre par lettre.
-5.1.1 : l’adresse n’existe pas. 5.2.2 : la boîte est pleine.
-5.7.1 : le message est refusé. Ne le renvoyez pas en boucle.
-Outlook propose une vieille adresse ? Retirez-la avec la croix, puis retapez-la.
>Transmettez le message d’erreur entier, pas une photo.
#outlook-ferme Outlook ne s’ouvre plus
~chargement du profil, bloqué, plante au démarrage, outlook bloqué, outlook plante, outlook ne démarre pas, outlook charge sans fin, outlook tourne en boucle, outlook se lance pas, outlook se ferme, outlook figé, outlook ne s’ouvre pas
?Un complément ou le fichier de données est en cause (Outlook classique).
-Ctrl + Maj + Échap : terminez toutes les lignes Outlook, puis relancez-le.
-Win + R, tapez outlook.exe /safe : s’il s’ouvre, un complément est en cause.
-Fichier, Options, Compléments, Atteindre : décochez-les, puis remettez-les un par un.
-En attendant, lisez vos messages dans le navigateur.
>Même le mode sans échec refuse : le profil Outlook est à refaire.
#outlook-deconnecte Outlook affiche « Déconnecté »
~travailler hors connexion, tentative de connexion, plus de nouveaux messages, outlook hors ligne, outlook ne reçoit plus, outlook hors connexion, outlook pas à jour, je ne reçois plus rien dans outlook, en bas déconnecté, hors connexion outlook, outlook déconnecté
?Le mode hors connexion est activé, ou le mot de passe a changé.
-Onglet Envoyer/Recevoir : « Travailler hors connexion » ne doit pas être enfoncé.
-Vérifiez Internet, puis le VPN si votre travail le demande.
-Alt + Tab : une fenêtre de mot de passe se cache peut-être derrière.
-Fermez Outlook complètement, puis rouvrez-le.
>Le navigateur marche, mais pas Outlook : dites-le, cela raccourcit beaucoup la recherche.
#boite-pleine Ma boîte aux lettres est pleine
~quota, saturée, espace, archive, boîte mail pleine, plus de place dans la boîte, vider ma boîte, mail saturé, quota dépassé, boîte saturée, je ne peux plus envoyer, supprimer des vieux mails, boîte est pleine, boîte pleine, outlook boîte pleine, quota mail
?Pièces jointes lourdes et éléments supprimés prennent la place.
-Videz Éléments supprimés et Courrier indésirable.
-Triez par taille et supprimez les plus gros messages.
-Enregistrez les pièces jointes dans OneDrive, puis supprimez le message.
-Pensez aux Éléments envoyés : ils comptent aussi.
>Un e-mail vous propose de cliquer pour « agrandir la boîte » : c’est un piège.
#piece-jointe-lourde Ma pièce jointe est trop lourde
~20 mo, 25 mo, taille dépassée, gros fichier, fichier trop gros pour un mail, envoyer un gros fichier, wetransfer, pièce jointe refusée, envoyer un fichier de 200 mo, fichier trop lourd, trop volumineux pour un mail, envoyer une vidéo par mail, pièce jointe lourde, pièce jointe trop grosse
?La limite est souvent de 20 à 25 Mo, et un fichier joint pèse un tiers de plus pendant le transport.
-Mettez le fichier dans OneDrive ou SharePoint, et envoyez le lien.
-Vérifiez qui peut l’ouvrir avant d’envoyer.
-Photos : réduisez-les, ou regroupez-les dans un dossier compressé.
-Document : enregistrez-le en PDF, « taille minimale ».
>Fichier confidentiel vers l’extérieur : demandez quel outil votre organisation autorise.
#rappeler-message J’ai envoyé un e-mail trop vite
~rappeler, annuler l’envoi, erreur de destinataire, annuler un mail, rappeler un mail, mail parti trop tôt, mail à la mauvaise personne, récupérer un mail envoyé, envoyé à tout le monde, annuler l’envoi d’un mail, oublié la pièce jointe, mail parti trop vite, mail sans la pièce jointe, oublié la pièce jointe
?Le rappel marche seulement entre collègues de la même organisation. Avec Microsoft 365, il reprend souvent même un message déjà lu.
-Ouvrez Éléments envoyés, puis double-cliquez sur le message.
-Nouvel Outlook et navigateur : « Rappeler le message ».
-Outlook classique : Fichier, Renvoyer ou rappeler, Rappeler ce message.
-Un mot d’excuse simple vaut mieux que trois rappels.
>Des données personnelles sont parties à la mauvaise personne : prévenez votre responsable tout de suite.
#mail-supprime J’ai supprimé un e-mail par erreur
~corbeille, récupérer, restaurer, archive, mail effacé, récupérer un mail, mail disparu, corbeille mail, j’ai effacé un message, retrouver un mail supprimé, vidé la corbeille mail, mail supprimé
?Il reste plusieurs jours dans la corbeille, puis encore un peu sur le serveur.
-Ctrl + Z juste après annule la suppression.
-Ouvrez Éléments supprimés, clic droit, Déplacer, Boîte de réception.
-Corbeille déjà vidée ? Cherchez « Récupérer les éléments supprimés », en haut du dossier.
-Regardez aussi dans Archive : la touche Retour arrière y range les messages.
>Ne tardez pas : après deux à quatre semaines, il est souvent trop tard.
#recherche-mail La recherche ne trouve pas un message
~rechercher, retrouver, ancien, index, introuvable, outlook, retrouver un mail, recherche outlook, vieux mail, chercher un mail, un vieux message, retrouver une pièce jointe, chercher dans outlook
?Elle porte sur un seul dossier, ou sa liste n’est pas à jour.
-Élargissez-la : « Toutes les boîtes aux lettres » au lieu du dossier actuel.
-Cherchez un seul mot rare, ou l’adresse de l’expéditeur.
-Essayez dans le navigateur : la recherche se fait sur le serveur.
-Triez par expéditeur ou par date, puis parcourez la liste.
>Trouvé dans le navigateur, mais pas dans Outlook : sa liste de recherche est à refaire.
#message-absence Mettre un message d’absence
~réponse automatique, vacances, congés, absent, répondeur mail, réponse auto, je pars en vacances, mail d’absence, répondeur pendant mes congés, prévenir que je suis absent, réponse pendant mes vacances, message d’absence
?Chaque personne le reçoit une fois, pas à chaque e-mail.
-Outlook classique : Fichier, Réponses automatiques.
-Nouvel Outlook et navigateur : Paramètres, Comptes, Réponses automatiques.
-Réglez le début et la fin : il s’arrêtera tout seul.
-Écrivez une version courte pour l’extérieur, sans détail personnel.
>Déjà parti ? Tout se règle aussi depuis le navigateur du téléphone.
#signature-absente Ma signature n’apparaît pas
~signature mail, logo, réponses, ajouter ma signature, signature disparue, modifier ma signature, mettre mon nom en bas de mes mails, nom et numéro en bas, bas de mail, coordonnées, changer ma signature, signature outlook, mettre une signature
?Elle existe, mais elle n’est pas choisie pour les nouveaux messages.
-Outlook classique : Fichier, Options, Courrier, Signatures.
-Nouvel Outlook : Paramètres, Comptes, Signatures.
-Choisissez-la pour les nouveaux messages et pour les réponses.
-Le logo manque ? Insérez-le depuis un fichier, sans le copier d’un e-mail.
>Dans certaines organisations, la signature s’ajoute seule après l’envoi.
#agenda-collegue Je ne vois pas l’agenda d’un collègue
~calendrier partagé, disponibilité, occupé, calendrier d’un collègue, partager mon agenda, voir les disponibilités, agenda partagé, savoir si mon chef est libre, libre ou occupé, planning d’un collègue, agenda d’un collègue, calendrier d’une collègue, voir son agenda
?Il n’est pas partagé avec vous, ou seulement en « libre ou occupé ».
-Dans le calendrier, choisissez Ajouter un calendrier, puis son nom.
-Des cases sans titre ? Demandez-lui de partager « tous les détails ».
-Il peut vous donner l’accès : Calendrier, Partager, votre nom.
-Fermez et rouvrez Outlook après l’invitation.
#reunion-decalee Ma réunion est à la mauvaise heure
~fuseau horaire, décalage, invitation, agenda, réunion une heure plus tard, mauvais fuseau, décalage horaire, heure de la réunion, à 9 h au lieu de 10 h, une heure trop tôt, rendez-vous à la mauvaise heure, heure d’été, réunion une heure trop tôt, réunion décalée, mauvaise heure, rendez-vous affiché à une autre heure, 9h au lieu de 10h
?Un fuseau horaire différent, sur l’ordinateur ou chez l’organisateur.
-Vérifiez le fuseau de l’ordinateur : Paramètres, Heure et langue.
-Vérifiez aussi celui du calendrier, dans les options d’Outlook.
-Demandez à l’organisateur de renvoyer l’invitation.
-Invitation introuvable ? Une fois acceptée, elle quitte la boîte de réception : regardez le calendrier.
#images-mail Les images des e-mails ne s’affichent pas
~croix rouge, télécharger les images, bloquées, image absente dans un mail, photos bloquées, carré vide dans un mail, carrés avec une croix, logo absent, images cachées, images mail, images pas affichées, croix rouge dans les mails
?Outlook les bloque exprès : une image peut signaler que vous avez lu le message.
-Expéditeur connu : cliquez sur « Télécharger les images », en haut du message.
-Expéditeur inconnu : laissez-les bloquées.
-Message illisible ? Choisissez « Afficher dans le navigateur », s’il vient d’une source sûre.
#mail-double Je reçois chaque message en double
~doublon, deux fois, copie, doublons, mails en double, reçu deux fois, deux fois le même mail, tout en double, mail en double, messages en double
?Une règle, une redirection, ou un compte ajouté deux fois.
-Regardez si les deux messages sont dans le même dossier.
-Vérifiez Règles et Transfert, dans les paramètres de la messagerie.
-Sur le téléphone, regardez si le compte est présent deux fois.
-Vous êtes peut-être à la fois dans la liste et en copie.
#mail-telephone Les e-mails n’arrivent plus sur mon téléphone
~synchronisation, outlook mobile, compte, iphone, android, plus de mails sur l’iphone, mail sur le téléphone, boîte mail du portable, mails pas à jour sur le téléphone, gmail ne se met plus à jour, mail du téléphone, mail iphone, mail android, mails sur le téléphone, mails iphone, mails n’arrivent plus sur le téléphone
?Le mot de passe a changé, ou l’économie d’énergie bloque l’application.
-Ouvrez l’application : un bandeau demande peut-être de se reconnecter.
-Coupez le mode économie d’énergie.
-Mettez l’application à jour, puis redémarrez le téléphone.
-En dernier, retirez le compte et ajoutez-le de nouveau. Une messagerie du travail garde les messages sur le serveur.
>Téléphone du travail : demandez avant de retirer le compte.
#boite-envoi Un message reste dans la Boîte d’envoi
~ne part pas, en cours d’envoi, bloqué, mail bloqué, mail qui ne part pas, message pas parti, envoi bloqué, mon message est toujours là, pas envoyé, envoyé mais pas parti, boîte d’envoi, mail ne part pas
?Pas de connexion, ou pièce jointe trop lourde.
-Vérifiez Internet et « Travailler hors connexion ».
-Glissez le message dans Brouillons, allégez-le, puis renvoyez-le.
-Il résiste ? Passez hors connexion, redémarrez Outlook, puis supprimez-le.
-Vérifiez qu’aucun envoi différé n’est réglé.
#mauvaise-adresse Outlook propose une ancienne adresse
~saisie automatique, contact, homonyme, ancienne adresse mail, adresse automatique, mauvaise suggestion, adresse périmée, il propose toujours l’ancienne, supprimer une suggestion, ancienne adresse, adresse proposée, vieille adresse
?Il garde en mémoire les adresses déjà tapées.
-Tapez les premières lettres, puis cliquez sur la croix à droite du mauvais nom.
-Choisissez la personne dans le carnet d’adresses.
-Corrigez la fiche du contact si elle est ancienne.
-Avant d’envoyer, cliquez sur le nom : l’adresse complète s’affiche.
>Deux personnes ont le même nom : vérifiez le service, pas seulement le prénom.
=doc 📄 Word, Excel, PowerPoint et PDF
#word-perdu Word s’est fermé sans enregistrer
~récupérer, non enregistré, perdu, document, word a planté, pas sauvegardé, rien sauvegardé, document non enregistré, perdu mon travail, excel fermé sans enregistrer, récupération automatique, coupure de courant, fermé sans sauvegarder, j’ai tout perdu, récupérer un word, travail perdu, word pas enregistré, document pas enregistré
?Une copie de secours existe souvent.
-Rouvrez Word : les documents récupérés s’affichent à gauche.
-Fichier, Informations, Gérer le document, Récupérer des documents non enregistrés.
-Dans OneDrive, clic droit sur le fichier, Historique des versions.
-Activez ensuite l’enregistrement automatique, en haut à gauche.
#lecture-seule Le document est en lecture seule
~mode protégé, activer la modification, verrouillé, impossible de modifier, document bloqué, mode lecture, je peux pas modifier, modification impossible, verrouillé pour modification, fichier word bloqué, lecture seule
?Il vient d’un e-mail, il est déjà ouvert ailleurs, ou vos droits sont limités.
-Bandeau jaune « Mode protégé » : activez la modification, si vous connaissez l’expéditeur.
-Enregistrez-le dans vos dossiers, puis rouvrez-le.
-« Ouvert par… » : demandez à cette personne de le fermer.
-Fichier, Informations : il est peut-être marqué comme final.
#macro-bloquee Excel bloque une macro
~xlsm, activer le contenu, sécurité, macros désactivées, macros bloquées, xlsm bloqué, activer les macros, bandeau rouge, contenu désactivé, bandeau jaune, bouton activer, macro, macros
?Les macros venues d’Internet sont bloquées, parce qu’elles servent souvent aux virus.
-Vous n’attendiez pas ce fichier ? N’activez rien.
-Fichier sûr : fermez-le, clic droit, Propriétés, cochez Débloquer, puis OK.
-Rouvrez-le depuis un dossier du travail.
-Demandez à son auteur s’il existe une version sans macro.
>Toujours bloqué au travail : seul le support peut l’autoriser.
#formule-texte Excel affiche la formule au lieu du résultat
~=somme, calcul, texte, apostrophe, la cellule montre =somme, formule pas calculée, formule affichée, reste écrit tel quel, la formule reste écrite, signe égal, formule au lieu du résultat
?La cellule est au format Texte, ou l’affichage des formules est activé.
-Onglet Formules : « Afficher les formules » ne doit pas être enfoncé.
-Onglet Accueil, liste des formats : choisissez Standard.
-Double-cliquez dans la cellule, puis tapez Entrée.
-Retirez l’espace ou l’apostrophe placée avant le signe =.
#calcul-fige Mes totaux Excel ne changent plus
~calcul manuel, f9, somme fausse, ne se met pas à jour, calculs excel ne se font plus, total faux, recalculer, excel ne calcule plus, ma somme ne bouge plus, le total reste le même, mise à jour du calcul, total ne change pas, calcul automatique, excel ne recalcule pas
?Le calcul est passé en manuel, souvent à cause d’un autre classeur.
-Formules, Options de calcul, Automatique.
-F9 recalcule tout de suite.
-Un nombre collé à gauche de sa case est du texte : il ne compte pas.
-Petit triangle vert : choisissez « Convertir en nombre ».
#erreurs-excel Excel affiche ###### ou #N/A
~dièses, #ref, #div/0, #nom, #valeur, erreur, #ref!, #valeur!, #nom?, erreur excel, diese dans excel, cellule pleine de dièses, des dièses partout, colonne trop étroite, division par zéro, 1,23e+12, e+12, chiffres remplacés par des dièses
?Chaque signe a son sens, et presque toujours une solution simple.
-###### : la colonne est trop étroite. Double-cliquez sur le trait à droite de sa lettre.
-#N/A : la valeur cherchée n’existe pas. #REF! : une cellule a été supprimée.
-#DIV/0! : division par zéro ou par une case vide.
-#NOM? : le nom de la fonction est mal écrit. #VALEUR! : du texte à la place d’un nombre.
#csv-colonne Mon fichier CSV s’ouvre dans une seule colonne
~point-virgule, séparateur, export, accents, csv dans une colonne, tout dans la même colonne, ouvrir un csv, séparer les colonnes, tout collé dans la colonne a, export mal rangé, données collées, convertir, csv une colonne, csv mal ouvert, caractères bizarres dans le csv, accents csv
?Excel en français attend des points-virgules, et le fichier a des virgules.
-Ouvrez Excel, puis Données, À partir d’un fichier texte/CSV.
-Choisissez le séparateur : virgule, point-virgule ou tabulation.
-Accents abîmés : choisissez l’origine « Unicode (UTF-8) ».
-Des codes qui commencent par 0 : choisissez Texte pour cette colonne.
#dates-inversees Excel mélange le jour et le mois
~date américaine, format de date, mm/jj, dates excel fausses, date inversée, mois et jour inversés, format américain, 03/04 devient le 4 mars, le 3 avril devient le 4 mars, dates à l’américaine, excel date, excel change en date, jour et mois
?Le fichier écrit le mois avant le jour, à l’américaine.
-Sélectionnez la colonne, puis Données, Convertir, Suivant deux fois.
-Choisissez Date, puis MJA : l’ordre du fichier d’origine.
-Vérifiez avec un jour plus grand que 12.
-À l’avenir, échangez les dates comme 2027-01-04 : aucun doute possible.
#lignes-disparues Des lignes ont disparu dans Excel
~filtre, masquées, tri, groupe, lignes cachées, lignes masquées, lignes manquantes, données disparues, il me manque des lignes, tableau incomplet, numéros de lignes qui sautent, lignes disparues, filtre excel
?Un filtre est actif, ou des lignes sont masquées.
-Numéros de ligne en bleu : un filtre est actif. Données, Effacer.
-Ctrl + A, clic droit sur un numéro de ligne, Afficher.
-Un + dans la marge : le groupe est replié, cliquez dessus.
-Cherchez la valeur avec Ctrl + F.
#onglet-masque Un onglet Excel a disparu
~feuille masquée, feuille supprimée, onglets, feuille excel disparue, feuille cachée, onglet introuvable, je retrouve plus la feuille, feuille 2, classeur, un onglet a disparu, onglet disparu, onglet masqué, feuille disparue
?La feuille est masquée, ou la barre des onglets l’est.
-Clic droit sur un onglet visible, Afficher : la liste des feuilles masquées s’ouvre.
-Commande grisée ? Le classeur est protégé : demandez à son auteur.
-Plus aucun onglet : Fichier, Options, Options avancées, « Afficher les onglets de classeur ».
-Feuille supprimée : Historique des versions, dans OneDrive.
#mise-en-page La mise en page de Word se casse
~saut de page, espaces, marges, décalage, word se décale, images qui bougent, texte qui saute, tableau qui bouge, mise en forme, mon cv se décale, tout bouge, paragraphe qui saute, page blanche en trop, mise en page, mise en page word
?Des espaces et des Entrée servent à placer le texte.
-Cliquez sur ¶, onglet Accueil : il montre les espaces et les sauts cachés.
-Remplacez les Entrée répétées par un saut de page : Ctrl + Entrée.
-Utilisez les styles Titre 1 et Titre 2 plutôt que la taille et le gras.
-Envoyez un PDF quand rien ne doit plus bouger.
#traits-rouges Mon document est plein de traits de couleur
~suivi des modifications, commentaires, révision, barré, texte en rouge, modifications visibles, accepter les modifications, corrections affichées, enlever les corrections, corrections en rouge, texte souligné en rouge, modifications de quelqu’un, du rouge partout dans mon word, traits rouges, bulles dans la marge, rouge partout
?Le suivi des modifications est activé.
-Onglet Révision : choisissez l’affichage sans marques pour lire tranquillement.
-Accepter, puis Accepter toutes les modifications, pour les valider.
-Cliquez sur Suivi des modifications pour l’arrêter.
-Avant un envoi à l’extérieur : Fichier, Informations, Inspecter le document.
#police-changee Les caractères changent sur un autre ordinateur
~police, carrés, mise en page différente, police manquante, écriture différente, texte en carrés, pas la même écriture, autre pc, lettres différentes, police changée, caractères changés
?La police n’est pas installée là-bas.
-Utilisez une police courante : Aptos, Calibri ou Arial.
-Fichier, Options, Enregistrement : « Incorporer les polices dans le fichier ».
-Ou envoyez un PDF.
-Une présentation ? Essayez-la sur l’ordinateur de la salle avant le jour J.
#mauvais-logiciel Mes PDF s’ouvrent dans le mauvais logiciel
~application par défaut, edge, adobe, ouvrir avec, pdf dans edge, ouvrir avec adobe, changer le logiciel par défaut, fichier s’ouvre mal, s’ouvrent dans chrome, toujours ouvrir avec, choisir le programme, pdf s’ouvre dans, logiciel par défaut, ouvre le mauvais programme, mauvais programme, programme par défaut, double clic ouvre autre chose
?Un autre logiciel est devenu celui par défaut.
-Clic droit sur un PDF, Ouvrir avec, Choisir une autre application.
-Choisissez le logiciel, puis Toujours.
-Sinon : Paramètres, Applications, Applications par défaut, et tapez .pdf.
-La méthode est la même pour les images et les vidéos.
#pdf-ecrire Je ne peux pas écrire dans un PDF
~formulaire, remplir, signer, signature, scan, remplir un pdf, signer un pdf, modifier un pdf, pdf non modifiable, compléter un formulaire, signer un document, document à signer, remplir un document pdf, cocher une case, écrire dans un pdf, pdf refuse d’écrire
?C’est un papier numérisé, ou un formulaire protégé.
-Ouvrez-le dans Edge et cherchez « Ajouter du texte ».
-Ou dans Acrobat Reader : Remplir et signer.
-Enregistrez sous un autre nom.
-Rouvrez-le pour vérifier que votre texte est bien là.
>Une signature qui engage l’organisation : demandez l’outil officiel.
#pdf-lourd Mon PDF est trop lourd
~réduire, compresser, taille, mo, réduire un pdf, compresser un pdf, pdf trop gros, le site refuse mon pdf, pdf de 12 mo, réduire la taille, pdf trop lourd
?Il contient des images en très haute qualité.
-Depuis Word : Enregistrer sous, PDF, « Taille minimale ».
-Numérisation : 200 ou 300 ppp suffisent pour du texte.
-Mac : Aperçu, Fichier, Exporter, filtre Quartz « Réduire la taille du fichier ».
-Document confidentiel : évitez les sites gratuits de compression.
#video-powerpoint La vidéo de ma présentation ne marche pas
~son, média, mp4, diaporama, vidéo powerpoint noire, vidéo dans un diaporama, powerpoint sans son, lire une vidéo, ma présentation ne joue pas la vidéo, film dans une présentation, diaporama sans vidéo, vidéo powerpoint, vidéo présentation, vidéo diaporama, vidéo noire
?Le fichier est resté sur un autre ordinateur, ou son format n’est pas lu.
-Insérez la vidéo depuis l’appareil, au format MP4.
-Vérifiez la sortie du son et le volume.
-Copiez la présentation sur l’ordinateur de la salle avant de commencer.
-Gardez la vidéo à part, sur une clé, en secours.
#notes-visibles Mes notes s’affichent sur le grand écran
~mode présentateur, écran inversé, powerpoint, projecteur, le public voit mes notes, powerpoint sur le mauvais écran, commentaires visibles, inverser les écrans, tout le monde voit mes commentaires, commentaires sous les diapos, mode présentation, powerpoint montre les notes, powerpoint montre mes commentaires, notes visibles
?Les deux écrans sont inversés.
-En mode présentateur, ouvrez les paramètres d’affichage, puis « Permuter ».
-Avant de lancer : Win + P, Étendre, puis F5.
-Pas de notes du tout ? Onglet Diaporama, cochez « Utiliser le mode Présentateur ».
-Pressé ? Win + P, Dupliquer : tout le monde voit la même chose, sans notes.
=fic 📁 Fichiers, OneDrive et partages
#fichier-supprime J’ai supprimé un fichier par erreur
~corbeille, récupérer, restaurer, effacé, fichier effacé, récupérer un fichier, corbeille vidée, photo supprimée, dossier supprimé, vidé la corbeille, supprimé par erreur, effacé par erreur, récupérer des photos, fichier supprimé
?Il est presque toujours dans une corbeille.
-Ctrl + Z dans le même dossier annule la suppression.
-Corbeille du bureau : clic droit sur le fichier, Restaurer.
-Fichier OneDrive ou SharePoint : ouvrez la corbeille du site, dans le navigateur.
-Lecteur réseau : en général, pas de corbeille. Demandez vite une restauration.
>Donnez le chemin du dossier, le nom du fichier et l’heure : plus c’est tôt, mieux c’est.
#fichier-ecrase J’ai enregistré par-dessus le bon fichier
~écrasé, ancienne version, remplacé, écrasé mon fichier, revenir à une version précédente, modifications perdues, enregistrer au lieu d’enregistrer sous, remplacé le bon, retrouver l’ancienne version, fichier écrasé, enregistré par-dessus
?Une ancienne version existe souvent.
-OneDrive ou SharePoint : clic droit, Historique des versions.
-Word ou Excel : Fichier, Informations, Historique des versions.
-Dossier réseau : clic droit, Propriétés, Versions précédentes.
-Cherchez aussi la copie envoyée par e-mail.
>Notez l’heure où le fichier était encore bon : le support s’en sert.
#fichier-introuvable Je ne retrouve plus un fichier
~perdu, retrouver, trouve plus, où est-il enregistré, chercher, document perdu, je retrouve pas mon document, dossier disparu, où est mon fichier, fichier disparu, dossier photos disparu, je sais plus où je l’ai mis, retrouver un document, fichier introuvable, document introuvable, classeur introuvable, ne retrouve plus
?Il est enregistré dans un autre dossier, ou sous un autre nom.
-Ouvrez Word ou Excel, puis Fichier, Ouvrir, Récents.
-Dans l’Explorateur, Accueil montre les fichiers récents.
-Triez le dossier par date de modification.
-Pensez à Téléchargements, à la corbeille et à OneDrive.
#onedrive-arrete OneDrive ne se synchronise plus
~nuage gris, croix rouge, synchronisation en attente, en pause, onedrive bloqué, onedrive en erreur, synchronisation bloquée, onedrive ne marche plus, onedrive affiche une croix, fichiers pas à jour, onedrive en pause, croix rouge onedrive, onedrive croix rouge, nuage barré, onedrive synchronise plus
?Une pause, un espace plein, un nom refusé ou un compte déconnecté.
-Cliquez sur le nuage, près de l’horloge, et lisez le message.
-« En pause » : choisissez Reprendre la synchronisation.
-Renommez les fichiers qui contiennent " * : < > ? / ou |.
-Fermez le fichier s’il est ouvert dans un logiciel.
>Avant toute remise à zéro, copiez ailleurs ce qui n’est pas encore en ligne.
#onedrive-hors-ligne Mon fichier OneDrive refuse de s’ouvrir sans Internet
~nuage bleu, en ligne uniquement, train, avion, fichier dans le nuage, garder sur l’ordinateur, fichier cloud, sans connexion, dans le train mes fichiers ne s’ouvrent pas, fichiers sans réseau, rendre disponible, fichiers onedrive sans internet, onedrive sans internet, onedrive hors ligne
?Le nuage bleu dit qu’il est resté en ligne.
-Avec Internet : clic droit, « Toujours conserver sur cet appareil ».
-Le rond vert plein dit qu’il est bien sur l’ordinateur.
-Faites-le avant le voyage, pas dans le train.
-« Libérer de l’espace » fait exactement l’inverse.
#bureau-onedrive Mes dossiers Bureau et Documents ont changé de place
~sauvegarde onedrive, déplacé, disparu, documents, documents dans onedrive, bureau vide, mes dossiers ont bougé, mes documents sont ailleurs, chemin changé, dossier documents vide, bureau dans onedrive, dossiers partis dans onedrive
?La sauvegarde de OneDrive a été activée.
-Vos fichiers sont dans OneDrive, dossiers Bureau et Documents.
-Pour l’arrêter : nuage, Paramètres, Synchronisation et sauvegarde, Gérer la sauvegarde.
-Après l’arrêt, les fichiers restent dans OneDrive : recopiez-les si besoin.
-Ne supprimez rien avant d’avoir vérifié.
>Au travail, cette sauvegarde est souvent voulue : laissez-la.
#deux-versions J’ai deux versions du même document
~conflit, copie en conflit, nom du pc, fichier en double, conflit de version, document dupliqué, nom de mon pc à la fin du fichier, deux fichiers presque pareils, quelle version garder, deux versions
?Deux appareils ont modifié le fichier sans connexion.
-Ouvrez les deux et comparez la date, puis le contenu.
-Dans Word : Révision, Comparer, montre toutes les différences.
-Gardez la bonne et ajoutez « ancien » au nom de l’autre.
-À plusieurs, travaillez directement dans le fichier en ligne.
#lien-partage Mon lien de partage ne marche pas chez l’autre personne
~sharepoint, demander l’accès, accès refusé, expiré, lien onedrive, partager un dossier, le lien demande une autorisation, lien expiré, accès au dossier partagé, mes collègues n’arrivent pas à ouvrir mon lien, lien refusé, partager avec quelqu’un, lien de partage, lien ne marche pas
?Le lien est réservé à certaines personnes, ou il a expiré.
-Cliquez sur Partager, puis choisissez « Personnes spécifiques » et son adresse exacte.
-Demandez-lui avec quelle adresse elle se connecte.
-Envoyez le lien donné par « Copier le lien », pas l’adresse du navigateur.
-Essayez-le vous-même dans une fenêtre privée.
>Le partage vers l’extérieur est bloqué : c’est une règle de l’organisation.
#lecteur-reseau Mon lecteur réseau a une croix rouge
~lecteur z, partage, mappage, disparu, serveur, lecteur déconnecté, dossier commun, dossier partagé inaccessible, serveur de fichiers, lecteur p, dossier du service, dossier commun disparu, plus accès au serveur, lecteur s, dossier partagé croix rouge, lecteur avec une croix rouge, lecteur réseau, lecteur disparu, dossier partagé
?L’ordinateur n’est pas sur le bon réseau, ou le lecteur s’est connecté trop tôt.
-À distance, connectez d’abord le VPN.
-Double-cliquez dessus : la croix disparaît souvent.
-Fermez la session, puis rouvrez-la.
-Notez le chemin qui commence par deux barres inversées : il sert à le remettre.
>Vos collègues ont la même croix : le serveur est peut-être arrêté, prévenez tout de suite.
#fichier-verrouille « Le fichier est ouvert par un autre utilisateur »
~verrouillé, utilisé, lecture seule, fichier déjà ouvert, utilisé par quelqu’un, collègue dans le fichier, verrouillé par, fichier pris par un collègue, modification impossible car ouvert, fichier ouvert par, fichier utilisé par, verrouillé par un autre
?Quelqu’un l’a ouvert, ou un logiciel l’a mal refermé.
-Demandez à la personne citée de le fermer.
-C’est votre propre nom ? Fermez le logiciel, attendez une minute, rouvrez.
-En attendant, ouvrez une copie.
-Pour écrire à plusieurs, rangez-le dans SharePoint ou Teams.
>Personne ne l’a ouvert : le support peut libérer le fichier sur le serveur.
#chemin-long « Le chemin d’accès est trop long »
~nom de fichier, 260 caractères, copie impossible, nom trop long, copie refusée, nom du fichier trop long, trop de dossiers, dossier dans un dossier, raccourcir un nom, chemin trop long
?Windows limite souvent à 260 caractères le nom complet, dossiers compris.
-Raccourcissez le nom du fichier, puis ceux des dossiers.
-Remontez le dossier plus près du début.
-Évitez les phrases entières dans les noms de dossiers.
-Archive zip : extrayez-la dans un dossier au nom court.
#suppression-refusee Impossible de supprimer un fichier
~utilisé par un autre programme, accès refusé, en cours d’utilisation, fichier impossible à effacer, mettre à la corbeille, fichier qui revient, dossier qui refuse, fichier ouvert dans un autre programme, refuse de se supprimer, effacer un dossier, supprimer un dossier, dossier ouvert ailleurs, impossible de supprimer
?Un logiciel l’utilise encore, ou l’Explorateur en montre l’aperçu.
-Fermez le logiciel et les fenêtres qui montrent le fichier.
-Coupez le volet d’aperçu : Alt + P.
-Redémarrez, puis supprimez-le avant d’ouvrir autre chose.
-Fichier OneDrive : mettez d’abord la synchronisation en pause.
>Dossier partagé : vous n’avez peut-être pas le droit de supprimer.
#archive-zip Je n’arrive pas à ouvrir un fichier zip, rar ou 7z
~archive, compressé, extraire, décompresser, ouvrir un rar, dossier compressé, fichier zippé, dézipper, fichier .7z, fichier .rar, extraire un dossier, zip, ouvrir un zip, fichier zip, fichier rar, .rar, .7z
?Il faut l’extraire d’abord, ou avoir un outil qui connaît ce format.
-Clic droit, « Extraire tout », puis ouvrez le dossier créé.
-Un Windows 11 à jour ouvre aussi les .rar et les .7z.
-Mot de passe demandé : l’expéditeur doit le donner autrement que par e-mail.
-Archive reçue sans l’attendre : ne l’ouvrez pas.
>« Archive endommagée » : téléchargez-la de nouveau.
#cle-usb-absente Ma clé USB n’apparaît pas
~disque externe, non reconnue, formater, clef usb, disque dur externe, clé pas détectée, port usb, clé vide, disque externe pas détecté, rien quand je branche ma clé, carte sd, clé usb pas reconnue, disque externe pas reconnu
?Le port, le câble, ou la lettre du lecteur est en cause.
-Essayez un autre port, directement sur l’ordinateur.
-Essayez la clé sur un autre ordinateur.
-Win + X, Gestion des disques : est-elle dans la liste ?
-« Vous devez formater le disque » : répondez Annuler si vous tenez au contenu.
>Fichiers importants : n’insistez pas, un spécialiste peut parfois les récupérer.
#cle-usb-refus Ma clé USB refuse un fichier
~protégée en écriture, trop volumineux, fat32, pleine, fichier trop gros pour la clé, clé verrouillée, 4 go, copier sur la clé, copier un film sur ma clé, fichier trop grand, pas assez de place sur la clé, clé protégée en écriture, disque protégé en écriture, clé refuse
?Un petit verrou, une clé pleine, ou un format qui refuse les gros fichiers.
-Cherchez un petit interrupteur sur la clé ou la carte.
-« Fichier trop volumineux » : en FAT32, la limite est de 4 Go par fichier.
-Sauvegardez le contenu, puis formatez la clé en exFAT.
-Au travail, l’écriture sur clé USB est parfois interdite exprès.
#format-inconnu Windows ne sait pas ouvrir ce fichier
~extension, heic, pages, numbers, odt, msg, fichier bizarre, avec quoi l’ouvrir, aucun programme, format non pris en charge, fichier .pages, fichier bizarre reçu, pas de logiciel pour l’ouvrir, fichier inconnu, avec quoi ouvrir ce fichier, devoir en .pages, document .pages, format inconnu, extension inconnue
?Le logiciel de ce format n’est pas installé.
-Regardez la fin du nom : .heic, .pages, .odt, .msg…
-.pages ou .numbers : demandez une version PDF, ou ouvrez-le sur icloud.com.
-.heic : photo d’iPhone. Réglages, Appareil photo, Formats, « Le plus compatible » pour les prochaines.
-Renommer la fin du nom ne convertit rien.
>.exe, .js, .vbs, .scr ou .iso reçu par e-mail : ne l’ouvrez jamais.
=imp 🖨️ Impression et numérisation
#imprimante-muette Rien ne sort de l’imprimante
~n’imprime pas, imprimer, impression, copieur, imprimante ne marche pas, imprimante en panne, n’imprime plus, imprimante bloquée, ne veut pas imprimer, je lance l’impression et rien, pas d’impression, imprimante allumée mais rien, ne répond pas, rien ne sort, impression ne sort pas
?Mauvaise imprimante choisie, plus de papier, ou file d’attente bloquée.
-Vérifiez le nom de l’imprimante dans la fenêtre d’impression.
-Regardez l’écran de l’appareil : papier, bac ouvert, bourrage, toner.
-Ouvrez la file d’attente et annulez tout.
-Éteignez l’imprimante 30 secondes, rallumez-la, puis imprimez une seule page.
>Donnez le nom collé sur l’appareil et le message exact.
#file-attente Un document reste coincé dans la file d’attente
~spouleur, annuler, suppression en cours, annuler une impression, impression bloquée, impression en cours, documents en attente, vider la file, impression coincée, documents bloqués, plusieurs impressions, file d’attente
?Le premier document bloque tous les suivants.
-Paramètres, Bluetooth et appareils, Imprimantes et scanners, votre imprimante, file d’attente.
-Annulez tous les documents.
-Éteignez l’imprimante, redémarrez l’ordinateur, puis rallumez l’imprimante.
-Imprimez d’abord un petit document.
>Toujours « suppression en cours » : le support relance le service d’impression.
#hors-connexion L’imprimante est « hors connexion »
~offline, grisée, déconnectée, imprimante hors ligne, imprimante déconnectée, imprimante introuvable, imprimante en gris, imprimante grise, statut hors ligne, imprimante hors connexion, notée hors connexion
?Elle est éteinte, endormie, ou a changé d’adresse.
-Réveillez-la en touchant son écran.
-Dans la file d’attente, « Utiliser l’imprimante hors connexion » ne doit pas être coché.
-À la maison, elle doit être sur le même Wi-Fi que l’ordinateur.
-Supprimez-la, puis ajoutez-la de nouveau.
>Tout l’étage est touché : c’est l’imprimante ou le réseau.
#bourrage Bourrage papier, mais je ne vois rien
~papier coincé, papier bloqué, trappe, feuille coincée, bourage, papier froissé, feuille coincée dans l’imprimante, papier coincé dedans, ouvrir l’imprimante, bourrage, feuilles coincées
?Un petit morceau est resté à l’intérieur.
-Suivez l’ordre affiché sur l’écran de l’appareil.
-Tirez le papier des deux mains, dans le sens du passage, sans forcer.
-Ouvrez toutes les trappes, même à l’arrière, et sortez le bac.
-Aérez le papier et ne dépassez pas le repère du bac.
>Ne touchez pas aux parties chaudes. À chaque page : un rouleau est usé, prévenez le support.
#traces Les pages sortent rayées ou trop claires
~traces, rayures, pâle, toner, encre, taches, lignes, traces noires, lignes noires, feuilles sales, impression pâle, impression floue, bandes, taches d’encre, bandes noires, texte à moitié effacé, impression qui bave, pages rayées
?Toner presque vide, vitre sale, ou têtes bouchées.
-Comparez : copie rayée mais impression propre, c’est la vitre du scanner.
-Nettoyez la vitre et la fine bande de verre à côté, avec un chiffon doux.
-Jet d’encre : lancez un nettoyage des têtes dans le menu Entretien.
-Laser : secouez doucement la cartouche, à l’horizontale.
#recto-verso Tout sort en recto verso, ou l’inverse
~deux faces, recto, duplex, imprimer sur une seule face, une face, des deux côtés, pas des deux côtés, une page par feuille, économiser du papier, recto verso, recto seul
?Le réglage par défaut de l’imprimante décide.
-Pour une fois : choisissez Recto ou Recto verso dans la fenêtre d’impression.
-Pour toujours : Paramètres, Imprimantes et scanners, votre imprimante, Options d’impression.
-Retournez sur le bord long pour un livre, sur le bord court pour un calendrier.
-Réglage grisé : c’est un choix de l’organisation, pour économiser le papier.
#couleur Ça sort en noir et blanc, et je veux de la couleur
~niveaux de gris, couleur, cartouche, imprimer en couleur, sort en gris, pas de couleur, photos grises, imprimer une photo, noir et blanc, sort tout en gris
?Un réglage, un droit, ou une cartouche vide.
-Propriétés de l’imprimante, Papier/Qualité : choisissez Couleur.
-Vérifiez que cet appareil imprime en couleur.
-Regardez le niveau des cartouches sur son écran.
-Au travail, la couleur demande parfois un droit.
#badge-impression Mon document n’apparaît pas quand je badge
~impression sécurisée, libérer, suivez-moi, copieur, badge au copieur, liste vide au copieur, libérer une impression, rien au copieur, badgé au copieur, ma liste est vide, pas de document au copieur, badge imprimante, badge du copieur, badge ne sort plus les copies, badge copieur
?Il est parti vers une autre file, ou il a été effacé après quelques heures.
-Vérifiez que vous avez choisi l’imprimante à badge.
-Badgez de nouveau et attendez dix secondes.
-Renvoyez le document : il est souvent gardé moins d’un jour.
-Essayez un autre copieur.
>Le badge est refusé : il n’est peut-être pas relié à votre compte.
#ajouter-imprimante Ajouter une imprimante
~installer, nouvelle imprimante, pilote, installer une imprimante, connecter l’imprimante, imprimante du bureau, configurer, brancher une imprimante, acheté une imprimante, imprimante wifi, ajouter une imprimante
?Windows la trouve seul si elle est allumée et sur le même réseau.
-Paramètres, Bluetooth et appareils, Imprimantes et scanners, Ajouter un appareil.
-Attendez une minute, puis choisissez son nom.
-Au travail, relevez le nom exact collé sur l’appareil.
-Évitez les pilotes proposés par des sites inconnus.
>Windows demande un administrateur : c’est au support de l’installer.
#page-coupee L’impression est coupée ou trop petite
~marges, échelle, a4, letter, ajuster, bords coupés, impression trop grande, mise à l’échelle, ça dépasse, bas de la page coupé, page mangée, il manque le bas, texte coupé à l’impression, feuille coupée, page coupée, impression coupée, impression trop petite
?L’échelle ou le format du papier n’est pas le bon.
-Choisissez A4 dans la fenêtre d’impression et dans le document.
-Échelle : « Ajuster à la page », ou 100 %.
-Excel : Mise en page, Largeur, 1 page.
-Regardez l’aperçu avant d’imprimer.
#charabia L’imprimante sort des pages de signes bizarres
~caractères, symboles, pages sans fin, symboles bizarres, caractères bizarres à l’impression, pdf illisible à l’impression, n’importe quoi, hiéroglyphes, des pages et des pages, crache des feuilles, du code sur les feuilles, caractères incompréhensibles, signes bizarres imprimés, pages de code
?Mauvais pilote, ou document abîmé envoyé en boucle.
-Annulez tout, puis éteignez l’imprimante 30 secondes.
-Imprimez un autre document.
-PDF : dans Acrobat Reader, Imprimer, Avancé, « Imprimer comme image ».
-Supprimez l’imprimante, puis ajoutez-la de nouveau.
>Pareil depuis tous les ordinateurs : c’est l’appareil.
#etiquettes Imprimer des étiquettes ou une enveloppe
~publipostage, bac manuel, planche, imprimer une enveloppe, imprimer des adresses, courrier, étiquettes d’adresse, imprimer sur une enveloppe, autocollants, étiquettes, enveloppe, enveloppes
?Le format et le bac doivent correspondre.
-Word : Publipostage, Étiquettes ou Enveloppes, puis la référence de la boîte.
-Placez la feuille dans le bac manuel.
-Essayez sur une feuille ordinaire, et comparez par transparence.
-Laser : ne repassez pas une planche entamée, une étiquette peut se décoller dedans.
#scan-mail Le document numérisé n’arrive pas dans ma boîte
~scan to mail, numériser, copieur, pièce jointe, scan pas reçu, scan vers mail, numérisation envoyée, où est mon scan, scanné au copieur mais rien reçu, mon scan n’arrive pas, document scanné perdu, scan par mail, numérisation pas reçue
?Fichier trop lourd, adresse mal tapée, ou courrier indésirable.
-Regardez dans Courrier indésirable.
-Refaites l’essai avec une seule page, en 200 ou 300 ppp.
-Choisissez PDF, en noir et blanc ou en gris.
-Envoyez plusieurs petits fichiers.
>Plus personne n’en reçoit : dites le nom du copieur, il est à régler.
#scanner-pc Mon scanner ne répond plus
~numériser, scanner, twain, usb, scanner en panne, scanner non détecté, numérisation impossible, le scanner ne marche pas, numériser depuis le pc, scanner ne répond plus, scanner pas reconnu, scanner ne s’allume plus
?Il est endormi, ou l’ordinateur a perdu son pilote.
-Éteignez-le, débranchez son câble 10 secondes, puis rallumez-le.
-Paramètres, Imprimantes et scanners : est-il dans la liste ?
-Essayez « Télécopie et numérisation Windows », depuis le menu Démarrer.
-Pressé ? Le téléphone numérise très bien une page.
#scan-telephone Numériser un papier avec le téléphone
~photo, scan, document, pdf, notes, scanner avec l’iphone, scanner un document, photo d’un papier, faire un pdf d’un papier, transformer un papier en pdf, photographier un document, envoyer un papier signé, scanner avec mon téléphone, scanner avec le téléphone, scanne avec son téléphone
?Pas besoin de scanner : le téléphone redresse la page tout seul.
-iPhone : Fichiers ou Notes, puis « Scanner des documents ».
-Android : Google Drive, bouton +, Numériser.
-Posez la feuille sur un fond sombre, bien éclairée.
-Réunissez toutes les pages dans un seul PDF.
>Pièce d’identité ou document médical : supprimez la copie après l’envoi.
#toner Changer un toner ou une cartouche
~encre, niveau bas, cartouche vide, plus d’encre, changer la cartouche, changer l’encre, encre vide, niveau d’encre, commander de l’encre, remplacer, plus d’encre dans l’imprimante, toner, cartouche
?« Niveau bas » est un simple avertissement : on peut souvent imprimer encore un peu.
-Notez la référence écrite sur l’ancienne cartouche.
-Laissez l’imprimante allumée et ouvrez la trappe indiquée.
-Retirez les protections et la languette de la neuve.
-Rangez l’ancienne dans l’emballage : elle se recycle.
>Poudre de toner sur un vêtement : eau froide, jamais chaude.
=visio 🎧 Son, caméra et réunions
#plus-de-son Plus aucun son sur l’ordinateur
~muet, haut-parleur, volume, casque, silencieux, pas de son, j’entends rien, son coupé, haut-parleurs, volume à zéro, haut-parleur muet, pas de son sur les vidéos, son disparu, plus de son
?Le son sort par un autre appareil : écran, casque ou station d’accueil.
-Cliquez sur le haut-parleur, près de l’horloge, et choisissez la bonne sortie.
-Vérifiez la touche muet du clavier et celle du casque.
-Débranchez, puis rebranchez le casque.
-Clic droit sur le haut-parleur, Mélangeur de volume : l’application est peut-être à zéro.
>Aucun appareil dans la liste : le pilote du son est à remettre.
#micro-muet On ne m’entend pas en réunion
~micro, teams, zoom, coupé, on m’entend pas, mon micro ne marche pas, micro coupé, les gens ne m’entendent pas, micro zoom, micro teams, je parle mais personne ne répond, personne ne m’entend, ils ne m’entendent pas, micro désactivé, on ne m’entend pas, micro muet
?Le micro est coupé, ce n’est pas le bon, ou Windows lui refuse l’accès.
-Regardez le bouton du micro dans la réunion, puis celui du casque.
-Dans les paramètres de la réunion, Appareils ou Audio, choisissez votre micro.
-Windows : Paramètres, Confidentialité et sécurité, Microphone, et activez l’accès.
-Faites un appel de test avant la prochaine réunion.
>En attendant, écrivez dans la conversation ou rejoignez avec le téléphone.
#echo J’entends un écho ou un sifflement
~larsen, double, retour, résonne, je m’entends en double, écho pendant la réunion, sifflement, grésille, retour de son, ça siffle, ça résonne quand je parle, voix en double, bruit bizarre dans le son, écho, il y a de l’écho, grésillement, on entend un sifflement, deux ordinateurs dans la salle
?Deux appareils sont dans la même pièce, ou le son revient dans le micro.
-Gardez le son sur un seul appareil, et coupez tous les autres.
-Mettez un casque.
-Demandez à chacun de couper son micro, un par un : quand l’écho s’arrête, vous avez trouvé.
-Dans une salle, baissez le volume.
#camera-noire Ma caméra reste noire
~webcam, cache, image noire, caméra introuvable, la caméra ne s’allume pas, webcam noire, caméra ne marche pas, on ne me voit pas, caméra bloquée, pas d’image de moi, un carré noir à la place de ma tête, on ne voit pas mon visage, caméra éteinte, caméra noire
?Un cache fermé, un autre logiciel qui s’en sert, ou un accès refusé.
-Ouvrez le petit volet devant l’objectif.
-Fermez les autres logiciels de réunion.
-Cherchez une touche avec une caméra barrée et appuyez une fois.
-Paramètres, Confidentialité et sécurité, Caméra : autorisez l’accès.
>Toujours rien après un redémarrage : c’est le pilote, ou une panne.
#partage-ecran Je ne peux pas partager mon écran
~zoom, teams, présenter, mac, bouton grisé, partager l’écran sur teams, partage impossible, montrer mon écran, montrer mon powerpoint, montrer une fenêtre, partager ma présentation, partager l’écran, partage d’écran
?L’organisateur ne l’a pas permis, ou le Mac bloque l’application.
-Demandez à l’organisateur de vous nommer présentateur.
-Mac : Réglages Système, Confidentialité et sécurité, Enregistrement de l’écran : cochez l’application, puis relancez-la.
-Partagez une seule fenêtre plutôt que tout l’écran.
-Dans un navigateur, préférez Chrome ou Edge.
>Réunion importante : envoyez le fichier à quelqu’un qui le partagera pour vous.
#son-video Les autres n’entendent pas ma vidéo
~partager le son, audio, présentation, youtube, son de ma vidéo en visio, partager une vidéo avec le son, vidéo muette en réunion, son de l’ordinateur, ils n’entendent pas la musique, vidéo sans son pour les autres, ils n’entendent pas le son de ma vidéo, son du film, son de la vidéo, n’entendent pas la vidéo
?Le son de l’ordinateur n’est pas partagé d’office.
-Teams : activez « Inclure le son » avant de partager.
-Zoom : cochez « Partager le son », en bas de la fenêtre de partage.
-Navigateur : partagez un onglet et cochez la case du son.
-Coupez votre micro pendant la vidéo.
#rejoindre-reunion Je n’arrive pas à rejoindre une réunion
~lien, code, salle d’attente, invitation, lien zoom ne marche pas, entrer dans la réunion, lien teams, en attente de l’hôte, réunion introuvable, bloqué en salle d’attente, le lien ne marche pas, impossible d’entrer, code de la réunion, lien de la réunion, lien zoom, rejoindre la réunion
?Mauvais compte, lien coupé, ou salle d’attente.
-Ouvrez le lien dans le navigateur au lieu de l’application.
-« Patientez » : l’organisateur doit vous faire entrer.
-Recopiez à la main l’identifiant et le code de la réunion.
-En dernier, appelez le numéro de téléphone de l’invitation.
#teams-blanc Teams reste blanc ou ne s’ouvre pas
~écran blanc, cache, plante, se ferme, teams page blanche, teams ne se lance pas, teams bloqué, teams charge, teams tourne dans le vide, teams ne charge pas, teams figé, se connecter à teams, teams blanc, teams ne s’ouvre pas
?Les fichiers gardés par l’application sont abîmés.
-Clic droit sur l’icône de Teams, près de l’horloge, Quitter, puis relancez.
-En attendant, utilisez teams.microsoft.com dans le navigateur.
-Paramètres, Applications, Applications installées, Microsoft Teams, Options avancées : Réparer, puis Réinitialiser.
-Redémarrez l’ordinateur.
>La même erreur dans le navigateur : c’est le compte, pas l’application.
#teams-notifications Teams ne me prévient plus des messages
~alerte, silencieux, ne pas déranger, notification, pas de notification teams, teams silencieux, alertes teams, je rate des messages, pas prévenu, teams notifications, teams ne prévient plus
?Votre statut est « Ne pas déranger », ou Windows est en mode silencieux.
-Regardez votre statut : un rond rouge avec un trait veut dire « Ne pas déranger ».
-Cliquez sur l’horloge de Windows : la cloche ne doit pas être en sourdine.
-Teams : Paramètres, Notifications.
-Windows : Paramètres, Système, Notifications, et activez Teams.
#teams-absent Teams me montre absent alors que je travaille
~statut, jaune, disponible, inactif, pastille jaune, statut absent, point jaune, toujours absent, teams dit que je suis inactif, rester en vert, teams absent, teams inactif
?Il passe en absent après quelques minutes sans bouger, ou dès que l’écran se verrouille.
-Bougez la souris : le statut revient en une minute.
-Cliquez sur votre photo, puis sur votre statut, et réinitialisez-le.
-Une réunion dans le calendrier affiche « Occupé » toute seule.
-Regardez aussi le téléphone : il compte pour votre statut.
#arriere-plan Flouter ce qu’on voit derrière moi
~fond, flou, arrière-plan, effet, fond flou, arrière-plan flou, changer le fond, cacher ma chambre, décor, cacher mon bazar, cacher la pièce, image derrière moi, flouter, voient sa chambre, voir chez moi, cacher la chambre
?Le réglage se fait avant d’entrer dans la réunion, ou pendant.
-Avant d’entrer, touchez « Effets » ou « Arrière-plan », sous votre image.
-Choisissez Flou et vérifiez l’aperçu.
-Mac : cliquez sur l’icône verte de caméra, en haut de l’écran, puis Portrait.
-Un mur nu et une lampe devant vous font mieux que tous les effets.
#enregistrement Retrouver l’enregistrement d’une réunion
~replay, vidéo, enregistrer, récapitulatif, vidéo de la réunion, réunion enregistrée, revoir la réunion, où est l’enregistrement, réécouter la réunion, réunion d’hier, retrouver la vidéo teams, enregistrement réunion, enregistrer son cours, enregistrer une réunion, enregistrement zoom, réunion filmée, retrouver une réunion filmée, cours filmé
?Il est rangé dans OneDrive ou SharePoint, pas sur l’ordinateur.
-Cherchez dans la conversation de la réunion, puis dans son récapitulatif.
-Téléchargez-le : il s’efface souvent tout seul après quelques mois.
-Pour enregistrer : demandez l’accord de tous avant de commencer.
-Bouton grisé : l’organisateur ou l’organisation ne l’a pas permis.
#projecteur Le vidéoprojecteur n’affiche rien
~salle, hdmi, pas de signal, projection, projecteur pas de signal, rien au projecteur, écran de la salle, vidéoprojecteur noir, brancher au projecteur, le mur reste bleu, le projecteur reste bleu, rien sur le mur, télé de la salle, vidéoprojecteur, projecteur bleu, rétroprojecteur, rien au mur
?Mauvaise source, câble mal enfoncé, ou affichage non partagé.
-Télécommande, touche Source : choisissez le bon numéro HDMI.
-Win + P, Dupliquer.
-Débranchez le câble, attendez 5 secondes, rebranchez-le.
-Mac : rebranchez l’adaptateur, puis ouvrez Réglages Système, Moniteurs.
>La réunion commence : passez par l’ordinateur d’un collègue, et réparez après.
#son-salle Pas de son dans la salle
~enceintes, barre de son, hdmi, amphi, haut-parleurs de la salle, pas de son au projecteur, sono, on entend rien dans l’amphi, son de la salle, micro de la salle, son de l’amphi, enceintes de la salle
?L’ordinateur envoie le son au mauvais appareil.
-Près de l’horloge, cliquez sur le haut-parleur et choisissez la sortie de la salle.
-Montez le volume avec la télécommande de la salle.
-Jouez une vidéo pour essayer, avant l’arrivée des gens.
-Dans Teams ou Zoom, choisissez la même sortie.
#casque-bluetooth Mon casque sans fil a un mauvais son en réunion
~bluetooth, qualité, mains libres, robot, casque bluetooth, son de mauvaise qualité, airpods, écouteurs sans fil, son étouffé, son horrible en réunion, son de téléphone, écouteurs bluetooth en réunion, casque sans fil, casque mauvais son
?En réunion, le Bluetooth passe en mode « mains libres », moins bon.
-Gardez le casque pour écouter, et choisissez le micro de l’ordinateur.
-Utilisez la petite clé USB du casque, s’il en a une.
-Déconnectez le casque du téléphone : il hésite parfois entre les deux.
-Pour une réunion importante, prenez un casque avec un fil.
#un-seul-cote Un seul côté du casque marche
~oreillette, gauche, droite, balance, un écouteur ne marche pas, son d’un seul côté, j’entends d’une oreille, que dans l’oreille gauche, que d’un côté, une seule oreille, un seul côté
?Prise mal enfoncée, ou équilibre déréglé.
-Enfoncez la prise jusqu’au bout, en la tournant un peu.
-Paramètres, Système, Son, votre casque : les deux côtés au même niveau.
-Essayez-le sur un téléphone : même défaut, c’est le casque.
#reunion-urgence La réunion commence et rien ne marche
~urgence, cours dans cinq minutes, présentation, plan b, secours, réunion dans cinq minutes, ça commence, vite, cours qui commence, dans cinq minutes, je commence dans dix minutes, panique, réunion commence rien ne marche
?D’abord rejoindre, ensuite réparer.
-Ouvrez le lien sur votre téléphone, en 4G, avec des écouteurs.
-Ou appelez le numéro de téléphone de l’invitation.
-Envoyez votre présentation à un participant, qui la partagera.
-Prévenez dans la conversation : « J’arrive par téléphone ».
>Notez ce qui a bloqué, pour le faire réparer avant la prochaine fois.
=mat 🖥️ Écran, clavier et matériel
#second-ecran Le second écran n’est pas détecté
~deux écrans, deuxième écran, écran secondaire noir, étendre, hdmi, displayport, 2e écran, écran externe, deuxième moniteur, écran secondaire, écran pas reconnu, brancher un écran, écran supplémentaire éteint, mon autre écran, brancher deux écrans, écran du bureau, second écran, second moniteur, écran noir après déménagement
?Un câble, l’entrée de l’écran, ou la station d’accueil.
-Win + P, Étendre.
-Vérifiez l’entrée choisie avec les boutons de l’écran.
-Débranchez l’écran du courant 10 secondes.
-Paramètres, Système, Écran, Affichages multiples, Détecter.
>Essayez un autre câble, puis donnez le modèle de l’écran.
#ecrans-inverses La souris passe du mauvais côté entre mes deux écrans
~disposition, gauche, droite, écran principal, souris part du mauvais côté, écrans inversés, gauche au lieu de droite, ordre des écrans, aller à gauche pour aller à droite, déplacer les écrans, souris du mauvais côté, présentation sur le mauvais écran
?Windows ne connaît pas la vraie place de vos écrans.
-Paramètres, Système, Écran : touchez « Identifier ».
-Faites glisser les rectangles pour les ranger comme sur votre bureau.
-Cochez « Faire de cet affichage l’affichage principal » pour le bon écran.
-Cliquez sur Appliquer, puis essayez.
#ecran-flou L’écran est flou
~net, résolution, cleartype, texte flou, écriture floue, image floue, pas net, lettres floues, mal aux yeux, pas nette, flou après branchement, écran flou
?La résolution ou la taille du texte n’est pas la bonne.
-Paramètres, Système, Écran, Résolution : prenez « recommandée ».
-Un seul logiciel est flou ? Fermez-le et rouvrez-le.
-Cherchez « ClearType » dans le menu Démarrer et suivez les étapes.
-Vieux câble VGA : appuyez sur la touche Auto de l’écran.
#ecran-scintille L’écran clignote ou scintille
~lignes, scintillement, tremble, l’écran saute, écran qui clignote, écran tremble, flashe, vacille, stroboscope, l’image saute, flash, écran qui s’allume et s’éteint, écran stroboscope, écran clignote, écran scintille, image saute, écran saute
?Un câble, un pilote, ou une application.
-Enfoncez le câble, ou changez-le.
-Ctrl + Maj + Échap : si le Gestionnaire clignote aussi, c’est le pilote ; sinon, une application.
-Paramètres, Écran, Affichage avancé : essayez 60 Hz.
-Essayez un autre écran.
#trait-ecran Un trait ou une tache reste à l’écran
~pixel mort, ligne, dalle, fissure, écran cassé, ligne sur l’écran, tache noire, écran fissuré, bande verticale, trait vertical, ligne rose, ligne verte, point noir, trait sur l’écran, tache sur l’écran
?La dalle est abîmée, ou une image est restée marquée.
-Faites une capture d’écran : si le trait n’y est pas, c’est la dalle.
-Éteignez l’écran une heure : une image « fantôme » s’efface parfois.
-Branchez un autre écran pour continuer à travailler.
-N’appuyez jamais sur la dalle.
>Dites si l’appareil est tombé : cela change la réparation, pas l’aide.
#clavier-muet Le clavier n’écrit plus rien
~touches, sans fil, pile, renversé, clavier mort, clavier ne marche plus, touches sans effet, clavier sans fil, plus aucune touche ne répond, je ne peux plus taper, impossible d’écrire, rien ne s’écrit, clavier ne répond plus
?Une pile, le récepteur, ou un port USB.
-Changez les piles et rebranchez le récepteur.
-Essayez un autre port USB.
-Appuyez sur Verr Num : si son voyant change, le clavier est vivant.
-En secours, le clavier à l’écran : Win + Ctrl + O.
#touche-coincee Une touche se répète ou reste coincée
~touches rémanentes, double lettre, touche bloquée, touche enfoncée, lettre qui se répète, espace coincé, une lettre se répète, touche qui reste enfoncée, aaaaaa, touche, une touche ne marche plus, touche coincée
?Une miette, de la poussière, ou une option activée par cinq appuis sur Maj.
-Éteignez, retournez le clavier et tapotez-le.
-Paramètres, Accessibilité, Clavier : coupez les touches rémanentes.
-Passez un coton à peine humide autour de la touche.
-Essayez un autre clavier pour comparer.
#liquide J’ai renversé un liquide sur l’ordinateur
~café, eau, thé, clavier mouillé, café renversé, eau sur le clavier, verre renversé, mouillé, tombé dans l’eau, renversé du jus, renversé mon verre, renversé du café, ordinateur mouillé, café sur le clavier, renversé son thé, renversé de l’eau, liquide sur le clavier
?Le courant fait plus de dégâts que l’eau.
-Débranchez et éteignez tout de suite : bouton maintenu 10 secondes.
-Retournez-le, ouvert comme une tente, sur une serviette.
-Ne le rallumez pas « pour voir ». Pas de sèche-cheveux.
-Appelez le support : les fichiers sont souvent récupérables.
>Dites ce qui a été renversé : le sucre et le sel abîment davantage.
#batterie-charge La batterie ne charge plus
~chargeur, branché mais pas en charge, usb-c, ne charge pas, branché mais ne charge pas, chargeur mort, reste à 0 %, branché mais la batterie baisse, le chargeur ne marche plus, charge pas, batterie ne charge pas, charge que si on tient le câble, chargeur ne marche plus
?Chargeur trop faible, charge limitée exprès, ou batterie usée.
-Essayez une autre prise et le chargeur d’origine.
-USB-C : un chargeur de téléphone est souvent trop faible pour un portable.
-Charge arrêtée vers 80 % : c’est une protection, pas une panne.
-Éteignez, débranchez, maintenez le bouton 30 secondes, rebranchez.
#batterie-courte La batterie ne tient plus une heure
~autonomie, usée, se vide, batterie se vide, tient pas la charge, batterie morte, faible autonomie, je dois rester branché tout le temps, toujours sur secteur, batterie fatiguée, batterie ne tient pas, batterie faible
?Une batterie s’use : après trois ou quatre ans, elle tient beaucoup moins longtemps.
-Paramètres, Système, Alimentation et batterie : voyez ce qui consomme le plus.
-Baissez la luminosité : c’est le plus efficace.
-Fermez les onglets et les réunions inutiles.
-Dans l’Invite de commandes, powercfg /batteryreport montre l’usure.
#batterie-gonflee Le portable se déforme ou ne ferme plus
~batterie gonflée, bosse, pavé tactile remonté, danger, batterie gonfle, ordinateur bombé, coque ouverte, clavier bombé, portable bombé, clavier qui se soulève, dessous gonflé, clavier se soulève
?La batterie gonfle : elle peut prendre feu.
-Éteignez, débranchez, et n’appuyez pas dessus.
-Posez-le sur une surface qui ne brûle pas, loin du papier.
-Ne le rechargez plus et ne l’emportez pas.
-N’essayez jamais de percer ou de retirer la batterie.
>Appelez le support tout de suite. Fumée ou forte chaleur : éloignez-vous et appelez le 18 ou le 112.
#station-accueil La station d’accueil ne répond plus
~dock, usb-c, écrans, réseau, clavier, dock ne marche plus, dock hs, station usb-c, hub, rien ne marche sur le dock, brancher le portable au bureau, boîtier usb, station d’accueil
?Elle a sa propre électronique, et elle s’est figée.
-Débranchez son alimentation et le câble de l’ordinateur, 30 secondes.
-Rebranchez le courant d’abord, l’ordinateur ensuite.
-Branchez un écran directement sur l’ordinateur pour comparer.
-Essayez un autre port USB-C.
#usb-c-ecran Mon écran ne marche pas en USB-C
~thunderbolt, adaptateur, port, câble, usb-c vers hdmi, adaptateur hdmi, câble usb-c sans image, pas d’image en usb-c, adaptateur sans image, écran usb-c noir, mauvais câble, écran usb-c, hdmi usb-c, adaptateur usb-c
?Certains ports et certains câbles USB-C ne transportent pas l’image.
-Cherchez un petit écran ou un éclair dessiné près du port.
-Changez de câble : celui d’un téléphone sert souvent à charger seulement.
-Essayez l’autre port de l’ordinateur.
-Prenez un adaptateur USB-C vers HDMI.
#souris-bluetooth Ma souris ou mon clavier Bluetooth ne se connecte plus
~appairage, sans fil, association, souris sans fil, clavier bluetooth, jumeler, souris ne se connecte pas, souris pas reconnue, connecter une souris, piles de la souris, souris bluetooth
?La pile est faible, ou l’appareil est resté relié à un autre ordinateur.
-Changez la pile et vérifiez l’interrupteur, souvent dessous.
-Paramètres, Bluetooth et appareils : supprimez l’appareil.
-Gardez son bouton appuyé jusqu’au clignotement, puis Ajouter un appareil.
-Éteignez l’autre ordinateur auquel il est peut-être relié.
#pave-tactile Le pavé tactile ne répond plus
~touchpad, portable, curseur, trackpad, pavé bloqué, souris du portable, souris du portable bloquée, plus de curseur sur le portable, pavé désactivé, pavé tactile
?Il a été coupé par une touche, ou par une souris branchée.
-Cherchez une touche avec un petit pavé barré, à utiliser avec Fn.
-Paramètres, Bluetooth et appareils, Pavé tactile : activez-le.
-Débranchez la souris : certains portables coupent alors le pavé.
-Séchez vos doigts et la surface.
#bips L’ordinateur bipe et ne démarre pas
~bip, voyants, code, mémoire, bips au démarrage, bip bip, trois bips, sonne au démarrage, ça bipe, sons au démarrage, bip long, bips, bip au démarrage
?Il décrit sa panne avec un code : mémoire, carte graphique ou carte mère.
-Comptez les bips, ou filmez les voyants avec le téléphone.
-Débranchez tout, sauf l’écran et le courant.
-Rallumez une seule fois.
-Cherchez la signification sur le site du fabricant, avec le modèle exact.
>Donnez le modèle, le nombre de bips et ce qui a changé récemment.
#chute L’ordinateur est tombé
~choc, casse, chute, fait tomber l’ordinateur, tombé par terre, écran cassé après une chute, je l’ai fait tomber, écran fêlé, coin cassé, fait tomber, écran fendu, écran cassé
?Le disque ou l’écran a pu souffrir, même si tout semble marcher.
-Sauvegardez tout de suite vos fichiers importants.
-Écoutez : un claquement régulier annonce un disque mécanique abîmé.
-Ouvrez et fermez l’écran doucement, sans forcer.
-Signalez la chute : mieux vaut aujourd’hui que le jour de la panne.
#nom-du-poste Où lire le nom et le modèle de mon ordinateur ?
~numéro de série, étiquette, inventaire, hostname, modèle de mon pc, nom de l’ordinateur, référence, quel ordinateur, quel windows j’ai, trouver le modèle, numéro de mon pc, étiquette sous le pc, nom du poste, modèle du pc
?Le support en a besoin pour retrouver la bonne machine.
-Win + Pause affiche le nom de l’appareil et sa version de Windows.
-Numéro de série : étiquette sous le portable, ou à l’arrière de la tour.
-Dans l’Invite de commandes, hostname donne le nom du poste.
-Mac : menu Pomme, À propos de ce Mac.
=app 📱 Mac, iPhone et Android
#mac-fige Un logiciel est bloqué sur Mac
~roue colorée, forcer à quitter, figé, ne répond pas, roue multicolore, ballon de plage, mac bloqué, mac figé, application bloquée mac, roue arc-en-ciel, mac gelé, word ne répond plus sur mon mac, application bloquée sur mac, roue qui tourne
?Il attend un fichier ou le réseau, et ne se débloque pas seul.
-Attendez une minute si la roue colorée tourne.
-Cmd + Option + Échap : choisissez le logiciel, puis Forcer à quitter.
-Menu Pomme, Redémarrer.
-Tout est figé ? Maintenez le bouton d’alimentation 10 secondes.
#mac-ouverture Le Mac refuse d’ouvrir un logiciel
~développeur non vérifié, endommagé, bloqué, gatekeeper, application endommagée, mac bloque une application, développeur non identifié, installer sur mac, apple ne peut pas vérifier, impossible d’ouvrir une application sur mac, réglage de sécurité mac, mac refuse d’ouvrir
?macOS contrôle l’origine des logiciels téléchargés.
-Vérifiez que vous l’avez pris sur le site de l’éditeur.
-Réglages Système, Confidentialité et sécurité : descendez, puis « Ouvrir quand même ».
-Cherchez une version plus récente.
-« Endommagé » : jetez-le et téléchargez-le de nouveau.
>Mac du travail : le support installe les logiciels autorisés.
#mac-plein Le Mac n’a plus de place
~disque plein, stockage, données système, disque mac plein, mac plein, libérer de la place sur mac, disque presque plein, mon mac est plein, mac plus d’espace, vider mon mac, disque du mac plein, photos remplissent tout, photos prennent toute la place
?Photos, vidéos, messages et vieilles sauvegardes prennent la place.
-Réglages Système, Général, Stockage : la liste des plus gros.
-Videz la corbeille et le dossier Téléchargements.
-Supprimez les anciennes sauvegardes d’iPhone : Finder, iPhone, Gérer les sauvegardes.
-Rangez les vidéos sur un disque externe.
#mac-symboles Où sont @, #, € et { sur un clavier Mac ?
~arobase, dièse, accolade, crochet, symboles, arobase mac, arobase sur mac, dièse mac, accolades mac, raccourci clavier mac, faire un arobase, où est l’arobase, symbole sur mac, symboles sur mac, taper @ sur mac
?Les signes ne sont pas à la même place que sur un PC.
-@ : la touche à gauche du 1. # : Maj et cette même touche.
-€ : Option + $. { et } : Option + ( et Option + ).
-[ et ] : Option + Maj + ( et Option + Maj + ). | : Option + Maj + L.
-Copier et coller : Cmd + C et Cmd + V, pas Ctrl.
#mac-capture Faire une capture d’écran sur Mac
~cmd maj 4, image, filmer l’écran, capture mac, screenshot mac, photo de l’écran mac, imprimer l’écran mac, capturer l’écran du mac, filmer mon écran mac, capture d’écran mac
?L’image se range sur le bureau, avec la date dans son nom.
-Cmd + Maj + 4 : une zone. Ajoutez Espace pour une fenêtre entière.
-Cmd + Maj + 3 : tout l’écran.
-Cmd + Maj + 5 : toutes les options, et la vidéo.
-Ajoutez Ctrl pour copier l’image au lieu de l’enregistrer.
#mac-wifi Le Mac ne se connecte plus au Wi-Fi
~réseau, oublier, connexion, wifi mac, mac sans wifi, mac sans internet, mon mac ne trouve pas le wifi, mac pas connecté, mac wifi, mac pas de wifi, mac ne voit pas le réseau
?Il garde une ancienne clé, ou l’heure est fausse.
-Coupez le Wi-Fi 10 secondes, puis rallumez-le.
-Réglages Système, Wi-Fi, les trois points près du réseau, Oublier ce réseau.
-Vérifiez la date et l’heure.
-Option + clic sur l’icône du Wi-Fi montre l’adresse et la force du signal.
#mac-noir Le Mac ne s’allume pas
~écran noir, bouton, charge, mac ne démarre pas, mac éteint, macbook mort, mac écran noir, mon mac est mort, mac refuse de s’allumer, macbook éteint, mac ne s’allume pas
?La batterie est vide, ou un accessoire gêne le démarrage.
-Branchez le chargeur 15 minutes, puis appuyez une fois sur le bouton.
-Débranchez tous les accessoires.
-Maintenez le bouton 10 secondes, relâchez, puis rappuyez.
-Mac récent : gardez le bouton appuyé jusqu’aux options de démarrage.
#mac-trousseau Le Mac redemande sans arrêt le mot de passe du trousseau
~keychain, session, accès, trousseau, trousseau de clés, trousseau mac, mot de passe trousseau, le mac me demande un mot de passe sans arrêt, trousseau d’accès, mot de passe du trousseau
?Le mot de passe de la session a changé, pas celui du trousseau.
-Essayez l’ancien mot de passe de la session.
-Redémarrez le Mac.
-Sinon, ouvrez Trousseaux d’accès, Réglages, et réinitialisez : les mots de passe gardés là seront à retaper.
>Mac du travail : appelez avant de réinitialiser.
#mac-lent Le Mac est lent
~rame, roue, ralenti, mac rame, macbook lent, mac très lent, mon mac est lent, vieux mac, mac lent
?Trop de logiciels ouverts ou lancés au démarrage, ou un disque presque plein.
-Redémarrez.
-Moniteur d’activité : triez par Processeur, puis par Mémoire.
-Réglages Système, Général, Ouverture : retirez ce qui se lance tout seul.
-Gardez au moins 15 % du disque libre.
#iphone-fige L’iPhone est figé
~bloqué, écran noir, redémarrage forcé, iphone bloqué sur la pomme, iphone planté, iphone ne répond plus, redémarrer l’iphone, écran de mon iphone bloqué, pomme, iphone noir, iphone bloqué, iphone figé
?Un redémarrage forcé suffit presque toujours, et il n’efface rien.
-Appuyez sur Volume haut, relâchez. Appuyez sur Volume bas, relâchez.
-Gardez le bouton latéral appuyé jusqu’au logo Apple, même si « Éteindre » s’affiche.
-Aucune réaction ? Branchez-le 30 minutes, puis recommencez.
-Mettez ensuite iOS à jour.
#iphone-plein « Stockage iPhone presque saturé »
~photos, espace, plein, icloud, iphone plein, plus de place sur l’iphone, stockage saturé, icloud plein, plus de place pour les photos, mon téléphone est plein, vider mon iphone, stockage iphone
?Photos, vidéos et messages prennent presque toute la place.
-Réglages, Général, Stockage iPhone : la liste des plus gros.
-Photos : videz l’album « Supprimés récemment ».
-« Décharger les apps inutilisées » garde leurs données.
-Réglages, votre nom, iCloud, Photos : « Optimiser le stockage de l’iPhone ».
#qr-code Un QR code ne s’ouvre pas
~scanner, appareil photo, lien, scanner un qr code, qr code ne marche pas, flasher, lire un qr code, l’appareil photo ne lit pas le code, menu en qr code, qr code, qr code ne donne rien
?L’image est floue, trop sombre, ou le lien n’existe plus.
-Ouvrez l’appareil photo, sans autre application.
-Reculez un peu : trop près, l’image est floue.
-Lisez l’adresse affichée avant de la toucher.
-Un QR code collé par-dessus un autre ? Ne le scannez pas.
#android-fige Le téléphone Android est bloqué
~figé, écran noir, redémarrer, samsung planté, samsung bloqué, android ne répond plus, téléphone figé, mon téléphone ne réagit plus, téléphone bloqué, xiaomi bloqué, android figé
?Une application s’est bloquée, ou la batterie est vide.
-Gardez Marche et Volume bas appuyés 10 à 20 secondes, sur la plupart des modèles.
-Aucune réaction ? Branchez-le 30 minutes.
-Désinstallez la dernière application ajoutée.
-Mettez-le à jour : Paramètres, Système ou Mise à jour.
#android-application Une application Android s’arrête sans cesse
~plante, cache, ne répond pas, appli qui se ferme, application qui plante, appli bug, play store, whatsapp se ferme, une application plante sur mon téléphone, application qui s’arrête, une appli plante sur android, application android, application s’arrête
?Ses fichiers temporaires sont abîmés, ou sa version est trop ancienne.
-Paramètres, Applications, l’application, Forcer l’arrêt.
-Stockage, « Vider le cache ». Ne touchez pas à « Effacer les données » sans sauvegarde.
-Mettez-la à jour dans le Play Store.
-Désinstallez-la, puis réinstallez-la.
#plus-de-reseau Le téléphone ne capte plus
~aucun service, sim, 4g, opérateur, pas de réseau mobile, réseau mobile, pas de 4g, pas de barres, appels impossibles, plus de signal, je ne peux plus appeler, pas de réseau au téléphone, plus de 4g, pas de réseau sur mon portable, téléphone sans réseau, plus de réseau mobile
?La carte SIM, une coupure de l’opérateur, ou un réglage.
-Mettez le mode avion 10 secondes, puis coupez-le.
-Redémarrez le téléphone.
-Retirez la carte SIM, essuyez-la, remettez-la.
-Essayez-la dans un autre téléphone.
>À l’étranger, activez l’itinérance des données. Toujours rien : voyez l’opérateur.
#telephone-charge Le téléphone ne charge plus
~câble, prise, poussière, port, téléphone charge plus, tel charge pas, prise du téléphone, chargeur du téléphone, mon téléphone ne charge pas, prise encrassée, chargeur lent, téléphone ne charge plus, téléphone ne charge pas
?Un câble usé, ou de la poussière tassée dans le port.
-Essayez un autre câble et une autre prise.
-Regardez dans le port : téléphone éteint, retirez la poussière avec un cure-dent en bois, sans forcer.
-Alerte d’humidité : laissez sécher, sans chaleur.
-Redémarrez.
#telephone-perdu J’ai perdu mon téléphone
~volé, localiser, effacer, verrouiller, téléphone volé, portable volé, retrouver mon téléphone, on m’a volé mon téléphone, bloquer mon téléphone, j’ai oublié mon téléphone dans le bus, localiser mon téléphone, téléphone disparu, téléphone resté dans le train, téléphone oublié, téléphone perdu, laissé son téléphone
?Plus vous le verrouillez tôt, mieux vos données sont protégées.
-iPhone : icloud.com/find. Android : android.com/find.
-Faites-le sonner, puis marquez-le comme perdu pour le verrouiller.
-Appelez l’opérateur pour bloquer la ligne.
-Changez le mot de passe de votre messagerie.
>Téléphone du travail : prévenez le support tout de suite, il peut souvent l’effacer à distance.
#changer-telephone Changer de téléphone sans rien perdre
~transfert, sauvegarde, nouveau téléphone, transférer mes photos, passer sur iphone, passer sur android, copier mes contacts, j’ai acheté un nouveau téléphone, récupérer mes données, passer d’un téléphone à l’autre, changer de téléphone, transférer téléphone
?L’assistant du premier démarrage copie presque tout, sauf certaines applications.
-Sauvegardez l’ancien : iCloud ou Google.
-Posez les deux téléphones côte à côte et suivez l’assistant.
-Vérifiez photos, contacts et application de codes.
-Gardez l’ancien une semaine avant de l’effacer.
>La banque et l’application de codes se réactivent souvent à part.
=secu 🛡️ Sécurité
#mail-suspect J’ai reçu un e-mail bizarre
~hameçonnage, phishing, arnaque, lien, pièce jointe, mail louche, mail douteux, faux mail, mail de phishing, c’est un vrai mail, tentative d’arnaque, un mail de ma banque bizarre, est-ce une arnaque, mail qui fait peur, mail du fisc, mail suspect, mail bizarre
?L’urgence, la peur ou l’argent : trois signes d’un piège.
-Ne cliquez sur rien, n’ouvrez pas la pièce jointe, ne répondez pas.
-Regardez l’adresse complète de l’expéditeur, pas seulement son nom.
-Un doute ? Appelez la personne à un numéro que vous connaissez déjà.
-Signalez-le au support ou sur signal-spam.fr, puis supprimez-le.
#lien-clique J’ai cliqué sur un lien suspect
~phishing, mot de passe donné, formulaire, faux site, j’ai donné mon mot de passe, mis mes identifiants, cliqué sur un faux lien, rempli un faux formulaire, j’ai cliqué par erreur, j’ai donné mes codes, j’ai rentré ma carte bancaire, j’ai cliqué sur un lien, cliqué sur un lien, cliqué sur un lien suspect
?En parler vite change tout. Personne ne vous le reprochera.
-Vous avez tapé un mot de passe ? Changez-le tout de suite, depuis un autre appareil.
-Carte bancaire donnée ? Appelez votre banque et faites opposition.
-Fichier ouvert ? Coupez le Wi-Fi et débranchez le câble réseau, sans éteindre.
-Notez l’heure et gardez le message.
>Au travail, appelez le support dans la minute. À la maison : 17cyber.gouv.fr, jour et nuit.
#fausse-alerte « Votre ordinateur est infecté, appelez ce numéro »
~faux support, écran bloqué, alarme, microsoft, sirène, page rouge, message de la police, écran bloqué par la police, gendarmerie, amende à payer écran bloqué, numéro microsoft, alerte virus plein écran, fausse alerte, votre pc est bloqué, un écran me dit d’appeler, pc bloqué par microsoft, page qui crie, page qui dit d’appeler microsoft, sirène dans les haut-parleurs, appeler un numéro, alerte virus numéro, ça sonne, écran bloqué numéro
?C’est une page Web, pas un virus. Le numéro mène à des escrocs.
-N’appelez pas et ne payez rien.
-Tapez F11 ou Échap, puis fermez l’onglet.
-Impossible ? Ctrl + Maj + Échap, et terminez le navigateur.
-En le rouvrant, refusez de restaurer les pages.
>Vous avez appelé, ou laissé quelqu’un entrer dans l’ordinateur : coupez Internet et prévenez le support.
#faux-support Quelqu’un m’appelle et dit être « le support »
~microsoft, téléphone, prise en main, anydesk, conseiller bancaire, faux technicien, technicien microsoft au téléphone, appel du support, appel microsoft, prend la main sur mon pc, arnaque au téléphone, on m’appelle de microsoft, un monsieur veut prendre la main, conseiller au téléphone, faux support, appel de microsoft
?Un vrai support ne vous appelle pas sans demande de votre part pour prendre la main.
-Raccrochez, même si la personne insiste ou connaît votre nom.
-Rappelez au numéro habituel, que vous connaissez.
-N’installez aucun logiciel demandé au téléphone.
-Ne dictez jamais un code reçu par SMS.
>Vous avez suivi ses consignes : coupez Internet, puis appelez le vrai support et votre banque.
#rancon Mes fichiers sont illisibles et on me demande de l’argent
~ransomware, rançongiciel, chiffré, extension bizarre, fichiers cryptés, fichiers chiffrés, demande de rançon, bitcoin, fichiers renommés, tous mes fichiers ont changé de nom, on me demande des bitcoins, fichiers bloqués par un pirate, demande d’argent, rançon
?Un rançongiciel a chiffré vos fichiers. Chaque minute compte pour les autres ordinateurs.
-Débranchez le câble réseau et coupez le Wi-Fi tout de suite.
-N’éteignez pas l’ordinateur : sa mémoire peut aider l’enquête.
-Photographiez le message. Ne payez pas.
-Débranchez disques et clés USB de sauvegarde.
>Appelez le support ou la sécurité immédiatement. À la maison : 17cyber.gouv.fr.
#antivirus L’antivirus a trouvé une menace
~defender, quarantaine, virus, cheval de troie, virus détecté, menace détectée, j’ai un virus, alerte antivirus, malware, infecté, mon antivirus sonne, est-ce que j’ai un virus, antivirus, l’antivirus a trouvé, antivirus bloqué, antivirus alerte
?Dans la plupart des cas, il l’a déjà bloquée.
-Lisez l’action : « mis en quarantaine » ou « supprimé » est une bonne nouvelle.
-Ne restaurez pas le fichier.
-Lancez une analyse complète, et laissez-la finir.
-Demandez-vous d’où venait le fichier : e-mail, clé, téléchargement ?
>Au travail, prévenez le support même si tout semble réglé.
#cle-trouvee J’ai trouvé une clé USB
~clé inconnue, parking, perdue, clé usb par terre, clé oubliée, clé dans le couloir, que faire d’une clé trouvée, trouvé une clé, clé trouvée, trouve une clé, clé dans une salle
?Une clé laissée exprès peut installer un virus dès qu’on la branche.
-Ne la branchez sur aucun ordinateur.
-Ne cherchez pas son propriétaire en l’ouvrant.
-Remettez-la à l’accueil ou au support, et dites où vous l’avez trouvée.
#sms-suspect Un SMS parle d’un colis, d’une amende ou d’un compte bloqué
~livraison, antai, carte vitale, smishing, lien court, sms colis, sms amende, sms banque, sms bizarre, sms ameli, chronopost, faux sms, on me demande de payer pour un colis, sms de la poste, amende à payer par sms, texto bizarre, sms suspect, texto amende, amende à payer
?Le lien mène à une fausse page qui veut votre carte bancaire.
-Ne touchez pas au lien, et ne rappelez pas le numéro.
-Vérifiez sur le vrai site, en tapant vous-même son adresse.
-Transférez le SMS au 33700, c’est gratuit.
-Supprimez-le ensuite.
>Vous avez donné votre carte : appelez la banque et faites opposition.
#mdp-fuite On me dit que mon mot de passe a fuité
~fuite de données, compromis, volé, fuite de mes données, mot de passe piraté, mot de passe compromis, have i been pwned, données volées, mon adresse est dans une fuite, google me dit que mon mot de passe est compromis, mot de passe dans une fuite, mot de passe exposé
?Un site a été piraté, et vos identifiants circulent.
-Changez ce mot de passe en allant vous-même sur le site, pas par un lien.
-Changez-le partout où vous l’aviez aussi utilisé.
-Un mot de passe différent par site : un gestionnaire les retient pour vous.
-Activez la double authentification sur votre messagerie en premier.
#faux-responsable Mon « responsable » me demande un virement ou des cartes cadeaux
~fraude au président, urgence, rib, fournisseur, cartes cadeaux, patron qui demande de l’argent, virement urgent, changement de rib, faux directeur, mon patron me demande d’acheter des cartes, nouveau rib d’un fournisseur, virement en urgence, mail du président, mail du directeur
?Un escroc se fait passer pour lui, et il joue sur l’urgence et le secret.
-Ne payez rien et ne répondez pas au message.
-Appelez votre responsable à son numéro habituel.
-Un nouveau RIB de fournisseur ? Vérifiez-le toujours par téléphone.
-Gardez le message comme preuve.
>Le virement est parti : appelez la banque tout de suite. Dans les premières heures, il peut parfois être bloqué.
#donnees-envoyees J’ai envoyé un fichier à la mauvaise personne
~rgpd, données personnelles, erreur, fuite, mauvais destinataire, envoyé au mauvais contact, fichier envoyé par erreur, données confidentielles, j’ai envoyé la liste à la mauvaise personne, mail confidentiel envoyé, mauvais fichier joint, envoyé à la mauvaise personne, liste envoyée à tous
?Le dire vite permet de limiter les dégâts, et parfois la loi l’impose.
-Retirez l’accès si c’était un lien de partage.
-Demandez à la personne de supprimer le fichier et de vous le confirmer.
-Notez quoi, à qui, et à quelle heure.
-N’essayez pas de cacher l’erreur.
>Données personnelles : prévenez votre responsable tout de suite. L’organisation a 72 heures pour prévenir la CNIL si c’est nécessaire.
#wifi-public Travailler depuis un Wi-Fi public
~café, gare, train, hôtel, vpn, wifi de l’hôtel, wifi de la gare, wifi gratuit, wifi du train, travailler ailleurs, wifi du café, se connecter dans un hôtel, wifi d’aéroport, wifi public
?Le réseau d’un café n’est pas le vôtre : le plus sûr reste votre téléphone.
-Préférez le partage de connexion du téléphone.
-Sinon, demandez au personnel le nom exact du réseau.
-Activez le VPN avant d’ouvrir les outils du travail.
-Refusez toute installation demandée pour « se connecter ».
#verrouiller Quitter mon bureau sans risque
~verrouiller mon ordinateur, verrouillage, win l, écran, session, verrouiller l’écran, je quitte mon poste, mettre en veille en partant, bloquer l’ordinateur, partir en pause, fermer ma session, raccourci pour verrouiller, verrouiller sa session, verrouiller l’ordinateur
?Une minute suffit à quelqu’un pour envoyer un message à votre place.
-Win + L verrouille le PC. Sur Mac : Ctrl + Cmd + Q.
-Rangez badges, clés USB et papiers.
-Ne notez jamais un mot de passe sur un papier collé à l’écran.
-Réglez le verrouillage automatique à 5 minutes.
#sauvegarde Mes fichiers sont-ils à l’abri ?
~sauvegarde, copie, 3-2-1, disque externe, sauvegarder mes fichiers, faire une copie, copier mes photos, disque de sauvegarde, tout perdre, et si mon ordinateur casse, ne pas perdre mes photos, sauvegarder mon ordinateur, sauvegarder ses fichiers
?Un disque finit toujours par lâcher. Une copie, non, si elle est ailleurs.
-Gardez trois copies, sur deux supports différents, dont une ailleurs.
-OneDrive ou iCloud suit vos erreurs : gardez aussi une copie à part.
-Débranchez le disque de sauvegarde après usage.
-Essayez de restaurer un fichier, au moins une fois par an.
>Au travail, rangez vos documents dans l’espace prévu : lui est sauvegardé.
`;
  /* les outils, les dossiers et les exercices, avec les mots de tous les jours : identifiant: mots, mots */
  const OUTILS = `
lien: analyser un lien, vérifier un lien, lien suspect, vérifier une adresse web, est-ce que ce lien est sûr, où mène ce lien, lien raccourci, adresse bizarre, vrai ou faux site
entetes: d’où vient ce mail, qui a envoyé ce mail, origine d’un mail, en-tête d’un mail, source du message, expéditeur réel, code source d’un e-mail
suivi: windows 10 encore à jour, fin de support, mon windows est-il trop vieux, version de windows encore suivie, mon système est-il à jour, mon iphone est-il encore mis à jour, mon mac est-il trop vieux, date de fin
fiche: infos de mon ordinateur, quel navigateur j’ai, ma version, résolution de mon écran, informations pour le support, adresse ip
stable: tester ma connexion, tester internet, connexion instable, ping, test de débit, ma connexion coupe
accents: caractères bizarres, accents cassés, é à la place de é, texte illisible, réparer les accents, encodage
qrwifi: qr code wifi, partager mon wifi, faire un qr code pour le wifi, wifi pour les invités
extension: quel logiciel pour ce fichier, c’est quoi ce fichier, type de fichier, extension de fichier
bios: touche pour le bios, entrer dans le bios, aller dans le bios, démarrer sur une clé usb, menu de démarrage
epeler: épeler un nom, alphabet radio, alphabet téléphone, alpha bravo charlie, a comme anatole
signes: majuscule accentuée, é majuscule, à majuscule, c cédille majuscule, guillemets français, symbole euro, caractères spéciaux, taper un symbole
matrice: priorité d’un ticket, ticket urgent ou pas, calculer la priorité, urgence et impact
sousreseau: calculer un sous-réseau, masque de sous-réseau, adresse de réseau, cidr, combien d’adresses dans un réseau, calcul ip
clair: relire ma réponse, mon message est-il compréhensible, écrire plus simplement, trop de jargon, améliorer un e-mail
bilan: suis-je bien protégé, faire le point, tester ma sécurité, ma note de sécurité, par où commencer, sécuriser mes comptes, protéger mes comptes, me protéger
d-clic: j’ai cliqué sur un lien, j’ai donné ma carte bancaire, j’ai donné mon mot de passe, que faire après un phishing
d-pirate: compte piraté, compte volé, facebook piraté, instagram piraté, gmail piraté, récupérer mon compte
d-pc: changer d’ordinateur, transférer mes fichiers, passer à un nouveau pc, migrer vers un nouvel ordinateur, copier mes données
d-perdu: téléphone volé, téléphone perdu, on m’a volé mon téléphone, bloquer mon téléphone, numéro imei
d-sauve: sauvegarder mes photos, sauvegarder mes fichiers, faire une sauvegarde, règle 3-2-1, disque externe pour sauvegarder, ne pas perdre mes photos
d-mdp: gestionnaire de mots de passe, trier mes mots de passe, ranger mes mots de passe, trop de mots de passe, où noter mes mots de passe, double authentification
d-prep: ordinateur neuf, nouvel ordinateur, installer un nouvel ordinateur, premier démarrage, je viens d’acheter un pc, configurer un pc neuf
d-vite: accélérer mon ordinateur, pc trop vieux, vieux pc lent, rajeunir un ordinateur, ajouter un ssd, ajouter de la mémoire, mon ordinateur a 8 ans, vieil ordinateur, ordinateur ancien
d-donner: vendre mon ordinateur, donner mon ordinateur, donner mon vieux pc, effacer un ordinateur avant de le vendre, recycler un ordinateur, se débarrasser d’un pc
d-wifi: améliorer le wifi, wifi de la maison, répéteur wifi, placer la box, changer le mot de passe du wifi, qui utilise mon wifi
d-mail: trop de mails, ranger mes mails, trier mes mails, vider ma boîte mail, se désabonner, trop de publicités par mail, se désinscrire d’une newsletter, newsletter
d-proche: aider ma mère à distance, aider mes parents, prendre la main sur l’ordinateur d’un proche, dépanner un ami à distance, aider mon grand-père, voir l’écran de quelqu’un
d-enfant: premier téléphone, premier portable, contrôle parental, téléphone pour mon fils, téléphone pour ma fille, limiter le temps d’écran, protéger mon enfant
d-voyage: partir en vacances avec mon ordinateur, partir en vacances avec mon téléphone, partir à l’étranger, voyage à l’étranger, internet à l’étranger, prise à l’étranger, je pars en vacances, je pars en voyage, vacances, voyager
d-tele: télétravail, travailler de chez moi, travailler à la maison, mal au dos devant l’écran, bien s’installer, bureau à la maison
appareils: liste de mes appareils, inventaire, fin de garantie, noter mes appareils
rappels: rappel de sauvegarde, entretien de l’ordinateur, calendrier d’entretien, nettoyer régulièrement
arnaque: mail louche, mail suspect, sms suspect, est-ce une arnaque, c’est une arnaque, message bizarre, vérifier un mail, vérifier un sms, faux message, hameçonnage, ce sms est-il vrai, ce mail est-il vrai, est-ce un vrai message
achat: quel ordinateur acheter, quel pc acheter, choisir un ordinateur, 16 go de ram c’est bien, processeur i5 ou i7, comparer des ordinateurs, lire une annonce, combien de mémoire
affiche: faire une affiche, affiche pour le bureau, affiche sécurité, imprimer une affiche, panneau hors service, afficher une consigne
pcouvert: intérieur d’un pc, composants d’un ordinateur, à quoi sert le processeur, à quoi sert la ram, carte mère, pièces d’un ordinateur
assistant: prendre un appel, guider un appel, questions à poser au téléphone, simuler un appel, répondre au téléphone
arbre: trouver la panne, diagnostic pas à pas, dépannage guidé, questions réponses panne
journee: journée de technicien, apprendre le métier, jouer au technicien, être technicien support
carnet: articles du support, base de connaissances, procédures rédigées
niveaux: niveau 1 ou niveau 2, qui fait quoi, escalade, transmettre un ticket
avantapres: bien rédiger un ticket, exemple de ticket, écrire un ticket
spannes: quiz sur les pannes, s’entraîner au dépannage, exercices de dépannage
sprocedures: remettre dans l’ordre, exercices de procédure
scalculs: exercices de calcul, calculs de technicien
scommandes: s’entraîner aux commandes, exercice powershell, exercice linux, apprendre le terminal
smots: définition, glossaire, vocabulaire informatique, que veut dire, c’est quoi, mots techniques
svf: quiz, vrai ou faux, idées reçues, tester mes connaissances
smessages: s’entraîner à repérer les arnaques, quiz phishing, reconnaître un faux mail
sraccourcis: apprendre les raccourcis, raccourcis excel, raccourcis word, raccourcis mac
ssigles: sigles, acronymes, que veut dire sla, que veut dire vpn, abréviations
sdates: histoire de l’informatique, dates, première souris, premier ordinateur
mail: contacter jérémy, écrire un e-mail, me contacter, recruter, proposer un entretien
savoir: vie privée, cookies, données personnelles, ce que le site enregistre, rgpd
attaque: attaque bloquée, sécurité du site, injection, pirater le site
erreur: signaler un bug, signaler une erreur, le site ne marche pas bien, faute sur le site
scores: exporter mes scores, sauvegarder mes scores, changer d’appareil
windows: code erreur windows, 0x80070005, que veut dire ce code, expliquer une erreur
echeance: délai d’un ticket, quand répondre, heure limite, calculer une échéance, sla
s321: ma sauvegarde est-elle bonne, tester ma sauvegarde, règle 3-2-1
passe: créer un mot de passe, créer un mot de passe solide, générer un mot de passe, mot de passe facile à retenir, mot de passe sûr
solide: mon mot de passe est-il bon, tester un mot de passe, mot de passe solide, mot de passe trop simple, force d’un mot de passe
disque1to: disque de 1 to affiche 931 go, pourquoi mon disque est plus petit, go ou gio, il manque de la place
anglais: phrases en anglais, anglais technique, support en anglais, traduire une phrase
transfert: temps de copie, combien de temps pour copier, durée de téléchargement, débit, durée d’un transfert
diff: comparer deux documents, différences entre deux textes, ce qui a changé
cable: quel câble, rj45, catégorie 6, câble ethernet, longueur de câble
chrono: chronomètre, mesurer le temps, temps passé
raid: raid 0, raid 1, raid 5, raid 6, capacité d’un raid, disques en raid
web: erreur 404, erreur 500, erreur 503, erreur 403, code http, page introuvable
ecran: tester mon écran, pixel mort, pixels, écran abîmé, test d’écran
ports: port 443, port 3389, numéro de port, quel port pour, port rdp
dispo: 99,9 %, disponibilité, temps d’arrêt par an, taux de disponibilité
piece: pièce jointe trop lourde, taille maximale d’un mail, 25 mo, est-ce que ma pièce jointe passe
raccourcis: raccourci clavier, raccourcis clavier, touche windows, capture d’écran, faire une capture d’écran, copier coller
equiv: commande linux, commande mac, équivalent de ipconfig, commande windows, terminal
clavier: tester mon clavier, touche qui ne marche pas, vérifier les touches, clavier qui saute
signature: faire une signature de mail, signature e-mail, créer une signature
ipv6: ipv6, raccourcir une adresse ipv6, adresse ipv6
octet: convertir en binaire, binaire, hexadécimal, conversion, base 2, base 16
nettoyer: enlever la mise en forme, supprimer les espaces, nettoyer un texte, retirer les retours à la ligne, mettre en minuscules
sha: empreinte d’un fichier, vérifier un fichier téléchargé, hacher un fichier, hash, somme de contrôle, sha256
mac: adresse mac, adresse physique, constructeur d’une carte réseau
chmod: chmod 755, chmod, droits linux, droits d’un fichier, rwx
unix: timestamp, date unix, convertir une date, horodatage
monde: quelle heure est-il à tokyo, heure à new york, décalage horaire, heure dans un autre pays, fuseau horaire, heure mondiale
cron: cron, crontab, tâche planifiée, planifier une tâche
json: json, mettre en forme du json, lire un json, valider un json
poste: nommer un ordinateur, nom de machine, convention de nommage
motif: regex, expression régulière, chercher un motif, trouver des adresses dans un texte
base64: base64, encoder, décoder, décoder un texte
nettete: écran net, densité de pixels, ppp, taille d’écran idéale, distance à l’écran
premier: premier réflexe, que faire en premier, mise en situation
procedures: arrivée d’un collègue, départ d’un collègue, ordre des étapes, procédure
piege: piège ou pas, reconnaître un piège, notification suspecte
chiffres: coût d’une panne, combien coûte une panne, statistiques du support
journal: journal d’événements, observateur d’événements, lire les logs
fauxtech: faux technicien, faux support microsoft, faux technicien au téléphone, appel de microsoft
dhcp: dhcp, comment un pc a son adresse, adresse automatique
ntfs: droits ntfs, droits de partage, droits sur un dossier
vague: ticket trop vague, ça marche pas, poser les bonnes questions
wifi: wifi lent, exercice wifi
examen: examen, se tester, mode examen
dns: dns, comment marche un nom de site, résolution de nom
plein: disque plein, exercice disque plein
verrou: compte qui se verrouille, compte verrouillé sans cesse
imprimante: imprimante en panne, exercice imprimante
teams: micro teams, son teams, on ne m’entend pas
osi: modèle osi, 7 couches, couches réseau
bleu: écran bleu, exercice écran bleu
acronymes: cartes mémo, mémoriser les sigles
gpo: gpo, stratégie de groupe, ordre des gpo
usb: clé usb trouvée
appel: appel en anglais, parler anglais au téléphone
bitlocker: bitlocker, clé de récupération
alerte: fausse alerte, écran bloqué, page qui bloque l’écran
oubli: mot de passe oublié, vérifier l’identité
supprime: fichier supprimé, récupérer un fichier
main: quand escalader, passer la main
vpn: vpn refusé, exercice vpn
panneraid: disque en panne, remplacer un disque
vlan: vlan, réseau virtuel, switch
tcp: tcp, syn ack, poignée de main
itil: itil, incident ou problème
demarrage: démarrage d’un pc, étapes du démarrage
prises: types de prises, usb-c ou hdmi, reconnaître une prise, connecteurs
saute: jeu, petit jeu, jouer, je m’ennuie
memoire: jeu de mémoire, memory, jouer
demineur: démineur, jeu
pile: jeu d’adresse, empiler
paquet: snake, serpent, jeu
reflexe: jeu de réflexe
pong: pong, jeu
binaire: jeu binaire
chasse: chasser les bugs, jeu
frappe: vitesse de frappe, taper vite, test de dactylo, mots par minute
coffre: mastermind, deviner un code
paquets: trier, jeu de tri
octets2048: 2048, jeu 2048
casse: casse-briques, jeu
voyants: simon, jeu de mémoire
taquin: taquin, puzzle
morpion: morpion, jeu
cache: pendu, mot caché
meles: mots mêlés, jeu de lettres
laby: labyrinthe, jeu
reflexes31: conseils de sécurité, astuces sécurité, bons réflexes, se protéger sur internet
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
  /* plusieurs mots qui n'en font qu'un */
  const ENSEMBLE = [[/\bmots? de passes?\b|\bmots? passe\b|\bmdp\b|\bpasswords?\b/g, 'motpasse'], [/\bmises? a jour\b|\bmaj\b|\bupdates?\b/g, 'misajour'], [/\b(codes? )?pin\b/g, 'codepin'], [/\bqr[ -]?codes?\b/g, 'qrcode'], [/\b(usb|type)[ -]?c\b/g, 'usbc'], [/\bhors (ligne|connexion)\b|\boff ?line\b/g, 'horsligne'], [/\brecto[ -]verso\b/g, 'rectoverso'], [/\bcle?fs? usb\b|\bcles usb\b/g, 'cleusb'], [/\bcaptures? (d )?ecrans?\b|\bscreen ?shots?\b|\bimpr(im)?(er|ime)? ?ecran\b/g, 'capture'], [/\barriere[ -]plan\b|\bbackground\b/g, 'fond'], [/\bboites? (aux lettres|e-?mail|mail|de messagerie)\b/g, 'boitemail'], [/\be-?mails?\b|\bmels?\b|\bcourriels?\b/g, 'mail'], [/\bwi[ -]?fi\b|\bwify\b/g, 'wifi'], [/\b(second|2e|2eme|deuxieme) (ecran|moniteur)\b|\becran (externe|secondaire|supplementaire)\b/g, 'secondecran'], [/\bcartes? (cadeaux?|itunes|google play|steam)\b/g, 'cartecadeau'], [/(^|[^a-z])(?<!\b(?:(?:pas|plus|peu|probleme|problemes|souci|coupure|niveau|qualite) de|du|le|un|au|sans|aucun|ce|quel|mauvais|bon|meme|petit|gros|pas|plus) )son (?!(?:ne|n|qui|est|et|ou|dans|sur|en|de|du|des|coupe|marche|sort|saute|saccade|gresille|a|au|aux|pendant|bluetooth|trop|tres|pas|plus|mauvais|faible|fort)\b)/g, '$1 '], [/\bse passe\b|\bs il (te|vous) plait\b|\bil y a\b|\by a\b|\best ce que\b/g, ' ']];
  const colle = s => ENSEMBLE.reduce((t, [r, v]) => t.replace(r, v), plat(s)).replace(/-/g, ' ');
  const VIDES = new Set('le la les l un une des de du d au aux a ai as et ou en dans sur sous par pour avec sans ce cet cette ces c ca cela est es suis sont etait ete etre je j tu il elle on nous vous ils me m moi te se s mon ma mes ton ta tes sa ses notre votre vos leur leurs qui que qu quoi quand comment pourquoi ne n pas y impossible mettre mis fait faire marche marchent fonctionne fonctionnent probleme souci quelque chose aucun aucune tout toute tous toutes tres bien peux peut veux veut arrive arrivent toujours encore plus depuis matin hier aujourd hui bonjour merci svp la meme juste truc machin donc alors parce car si mais deja aussi vraiment completement d un coup alors que avait ont ma quel quelle faut besoin aide aider aidez urgent sais sait peut etre voila'.split(' '));
  /* mots de tous les jours ou fautes fréquentes -> mots des fiches */
  const SENS = { caf: 'site', pars: 'part', partir: 'part', texto: 'sms texto', textos: 'sms texto', ordi: 'ordinateur', pc: 'ordinateur', portable: 'ordinateur', laptop: 'ordinateur', tel: 'telephone', smartphone: 'telephone', gsm: 'telephone', imprimente: 'imprimante', impriment: 'imprimante', photocopieuse: 'imprimante copieur', photocopieur: 'imprimante copieur', copieur: 'imprimante copieur', mails: 'mail', messagerie: 'mail', rame: 'lent', ramer: 'lent', rames: 'lent', lag: 'lent', lague: 'lent', lenteur: 'lent', plante: 'plante fige', plantage: 'plante fige', bug: 'plante fige', bugue: 'plante fige', bugger: 'plante fige', freeze: 'fige', gele: 'fige', moniteur: 'ecran', webcam: 'camera', cam: 'camera', micro: 'micro', son: 'son', audio: 'son', entend: 'entend', ecouteurs: 'casque', ecouteur: 'casque', oreillette: 'casque', visio: 'reunion', visioconference: 'reunion', conference: 'reunion', zoom: 'zoom reunion', teams: 'teams', net: 'internet', connexion: 'connexion', connecte: 'connexion', connecter: 'connexion', virus: 'virus', hacker: 'pirate', hack: 'pirate', hacke: 'pirate', pirater: 'pirate', piratage: 'pirate', phishing: 'phishing', hameconnage: 'phishing', arnaque: 'arnaque', spam: 'spam', pdfs: 'pdf', powerpoint: 'powerpoint presentation', ppt: 'powerpoint presentation', diapo: 'powerpoint presentation', excell: 'excel', exel: 'excel', tableur: 'excel', worde: 'word', outlouk: 'outlook', outlok: 'outlook', agenda: 'agenda calendrier', calendrier: 'agenda calendrier', efface: 'supprime', effacer: 'supprime', effaces: 'supprime', jete: 'supprime', supprimer: 'supprime', supprimes: 'supprime', ecraser: 'ecrase', perdu: 'perdu', perdus: 'perdu', perdue: 'perdu', usb: 'usb', cle: 'cle', clef: 'cle', allume: 'allume', allumer: 'allume', demarre: 'demarre', demarrer: 'demarre', demarage: 'demarre', demarrage: 'demarre', eteint: 'eteint', eteindre: 'eteint', clavier: 'clavier', touche: 'touche', touches: 'touche', souri: 'souris', batterie: 'batterie', chargeur: 'charge batterie', bloque: 'bloque verrouille', bloquee: 'bloque verrouille', verrouille: 'verrouille bloque', trouve: 'retrouver introuvable', retrouver: 'retrouver introuvable', somme: 'somme total', totaux: 'total', mfa: 'code double', '2fa': 'code double', authentification: 'double code', sauvegarder: 'sauvegarde', scan: 'numerise scan', scanner: 'scanner scan', numeriser: 'numerise scan', vitesse: 'lent', projo: 'projecteur videoprojecteur', videoproj: 'projecteur videoprojecteur', videoprojecteur: 'projecteur videoprojecteur', retroprojecteur: 'projecteur videoprojecteur', iphone: 'iphone', ipad: 'iphone', macbook: 'mac', imac: 'mac', samsung: 'android', cadenas: 'cadenas certificat', absence: 'absence', vacances: 'absence vacances', conges: 'absence vacances', signature: 'signature', volee: 'vole perdu', vole: 'vole perdu', casse: 'casse chute', tombe: 'tombe chute', cafe: 'cafe liquide', eau: 'eau liquide', renverse: 'renverse liquide', qwerty: 'qwerty clavier', arobase: 'arobase', corbeille: 'corbeille supprime', partage: 'partage', partager: 'partage', enregistrer: 'enregistre', photo: 'photo', photos: 'photo', colis: 'colis', rancon: 'rancon', ransomware: 'rancon', fige: 'fige bloque', figee: 'fige bloque', beug: 'plante fige', bugs: 'plante fige', plantee: 'plante fige', laggue: 'lent saccade', saccade: 'saccade', saccadee: 'saccade', saccadent: 'saccade', coupe: 'coupe', louche: 'bizarre suspect', douteux: 'bizarre suspect', suspecte: 'suspect bizarre', bizarre: 'bizarre suspect', etrange: 'bizarre suspect', moche: 'mauvais', pourri: 'mauvais', nul: 'mauvais', tv: 'ecran', television: 'ecran', dalle: 'ecran', feuille: 'page feuille', feuilles: 'page feuille', trackpad: 'pave tactile', touchpad: 'pave tactile', mousepad: 'pave tactile', doc: 'document', docs: 'document', dossiers: 'dossier', photocopie: 'imprimante copieur', rendez: 'reunion', rdv: 'reunion', call: 'reunion', meet: 'reunion', webinaire: 'reunion', portables: 'ordinateur', ordinateurs: 'ordinateur', machine: 'ordinateur', poste: 'ordinateur poste', tour: 'ordinateur', mobile: 'telephone', telephones: 'telephone', android: 'android', volume: 'son volume', bruit: 'bruit', silencieux: 'muet', lenteurs: 'lent', traine: 'lent', freezer: 'fige', gros: 'gros lourd', grosse: 'gros lourd', lourde: 'lourd', lourds: 'lourd', boss: 'responsable', patron: 'responsable', chef: 'responsable', directeur: 'responsable' };
  const racine = w => w.length > 3 && !/\d/.test(w) ? w.replace(/(ements|ement|ations|ation|aient|ees|ait|ant|ee|es|er|ez|ent|ir|it|is|s|e|x)$/, r => w.length - r.length >= 3 ? '' : r) : w;
  const mots = s => colle(s).split(/\s+/).filter(Boolean);
  const demande = q => { const R = []; for (const w of mots(q)) { if (VIDES.has(w) || /^\d{1,2}h\d{0,2}$/.test(w)) continue; const v = w in SENS ? SENS[w].split(' ').filter(Boolean) : [w]; if (v.length) R.push(v.map(racine)); } return R; };
  /* une lettre de trop, oubliée, changée ou inversée */
  const proche = (a, b) => { const d = a.length - b.length; if (d > 1 || d < -1 || a[0] !== b[0]) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++; if (d === 0) return a.slice(i + 1) === b.slice(i + 1) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2)); return d > 0 ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1); };
  /* un nom précis dans la demande (Outlook, iPhone, imprimante…) écarte les pannes d'un autre sujet */
  const PRECIS = 'outlook teams zoom excel word powerpoint onedrive mac iphone android windows imprimante wifi vpn batterie clavier souris casque camera micro projecteur pdf mail cleusb scanner chrome firefox reunion telephone ecran'.split(' ').map(racine);
  /* le poids de chaque chose, réglé sur six cents demandes écrites comme on parle */
  const K = { t: 7, m: 5, c: .6, e: 1, x: 6 };
  /* un moteur pour une liste : les 200 pannes, ou les pannes et les outils ensemble */
  const moteur = LISTE => {
    let INDEX = null;
    function prepare() {
      const N = {}, champ = s => [...new Set(mots(s).filter(w => !VIDES.has(w)).map(w => racine(w in SENS && !/ /.test(SENS[w]) ? SENS[w] : w)))];
      INDEX = LISTE.map(p => { const sans = L => L.filter(w => w !== 'son'), X = [champ(p.t)].concat(p.m.split(/,\s*/).map(champ)).filter(L => L.length), C = [[X[0], K.t], [[...new Set([].concat(...X.slice(1)))], K.m], [sans(champ(p.c)), K.c], [sans(champ(p.e.join(' ') + ' ' + p.p)), K.e]], vus = new Set([].concat(...C.map(x => x[0]))); vus.forEach(w => { N[w] = (N[w] || 0) + 1; }); return { p, C, X, S: PRECIS.filter(w => C[0][0].includes(w) || C[1][0].includes(w)), A: ['mac', 'iphon', 'android', 'outlook', 'team', 'excel', 'word', 'onedriv'].filter(w => C[0][0].some(m => racine(m) === racine(w))) }; });
      INDEX.sait = w => !!N[w]; INDEX.rare = w => Math.log(1 + LISTE.length / (1 + (N[w] || 0)));
    }
    const note = (w, m) => m === w ? 1 : w.length > 3 && m.startsWith(w) ? .55 + .35 * w.length / m.length : m.length > 4 && w.startsWith(m) && m.length / w.length > .6 ? .5 : w.length > 4 && !INDEX.sait(w) && proche(w, m) ? .6 : 0;
    function classe(D) {
      const poidsD = D.map(V => Math.max(...V.map(INDEX.rare))), totalD = poidsD.reduce((a, b) => a + b, 0), R = [];
      const dit = PRECIS.filter(w => D.some(V => V.includes(w))), connus = D.map((V, i) => V.some(INDEX.sait) ? poidsD[i] : 0), totalC = connus.reduce((a, b) => a + b, 0) || 1;
      for (const { p, C, X, S, A } of INDEX) {
        let s = 0, n = 0; const T = new Set(), vu = D.map(() => 0);
        D.forEach((V, i) => { let b = 0; for (const w of V) for (const [M, poids] of C) for (const m of M) { const k = note(w, m); if (k) { b = Math.max(b, k * poids * INDEX.rare(m)); vu[i] = Math.max(vu[i], k); if (poids === K.t) T.add(m); } } if (b) { s += b; n++; } });
        if (!n) continue;
        /* une expression entière qui ressemble à la demande compte plus que des mots épars */
        let x = 0; for (const E of X) { let c = 0, pris = new Set(); D.forEach((V, i) => { let k = 0, qui = null; for (const w of V) for (const m of E) { const z = note(w, m); if (z > k) { k = z; qui = m; } } if (k >= .5) { c += k * poidsD[i]; pris.add(qui); } }); if (!c) continue; let reste = 0; for (const m of E) if (!pris.has(m)) reste += INDEX.rare(m); x = Math.max(x, c * c / (totalD + reste)); }
        const cv = vu.reduce((a, k, i) => a + (k ? connus[i] : 0), 0) / totalC, f = (dit.length && !dit.some(w => S.includes(w)) ? .65 : 1) * (A.length && !A.some(w => dit.includes(racine(w))) ? .9 : 1);
        R.push([(s * cv * (.75 + .25 * T.size / (C[0][0].length || 1)) + K.x * x) * f, p, n / D.length]);
      }
      return R.sort((a, b) => b[0] - a[0]);
    }
    /* net : au milieu d'autres résultats, seulement les pannes qui répondent vraiment (1 : la moitié des mots, 2 : plus de la moitié, et pas loin de la première) */
    function cherche(q, max = 30, net) {
      if (!INDEX) prepare(); const D = demande(q), R = D.length ? classe(D) : [], haut = R.length ? R[0][0] : 0;
      return R.filter((x, i) => net ? x[0] > haut * .34 && x[2] >= (net > 1 ? .51 : .5) : x[0] > haut * (i < 4 ? .08 : .22)).slice(0, max).map(x => x[1]);
    }
    return { cherche, classe, note, prepare, index: () => { if (!INDEX) prepare(); return INDEX; } };
  };
  const M = moteur(PANNES), { cherche } = M;

  /* ---------- La fenêtre : chercher avec ses mots, parcourir un rayon, suivre les gestes un par un ---------- */
  const parId = id => PANNES.find(p => p.id === id), rayon = p => RAYONS.find(r => r.id === p.r);
  const texte = p => `${p.t}\n\n${p.c}\n\n${p.e.map((x, i) => `${i + 1}. ${x}`).join('\n')}${p.p ? `\n\nSi cela ne suffit pas : ${p.p[0].toLowerCase()}${p.p.slice(1)}` : ''}\n\nhttps://jeremy-grosjean.fr/#base-${p.id}`;
  /* la même panne toute la journée, pour tout le monde ; une année sans répétition rapprochée */
  const duJour = d => PANNES[(Math.floor(Date.UTC(d.year, d.month - 1, d.day) / 864e5) * 83 + 41) % PANNES.length];
  /* pannes voisines : même rayon d'abord, puis mots en commun dans le titre et les mots de tous les jours */
  function voisines(p) {
    const INDEX = M.index();
    const sac = x => { if (!x.sac) { x.sac = new Map(); [[x.C[1][0], 1], [x.C[0][0], 2]].forEach(([L, k]) => L.forEach(w => x.sac.set(w, k * INDEX.rare(w)))); x.norme = Math.sqrt([...x.sac.values()].reduce((s, v) => s + v * v, 0)) || 1; } return x.sac; };
    const a = INDEX.find(x => x.p === p), A = sac(a);
    return INDEX.filter(x => x.p !== p).map(x => { const B = sac(x); let s = 0; A.forEach((v, w) => { if (B.has(w)) s += v * B.get(w); }); return [s / a.norme / x.norme + (x.p.r === p.r ? .12 : 0), x.p]; }).sort((u, v) => v[0] - u[0]).slice(0, 3).map(x => x[1]);
  }
  /* la case unique du site : les pannes et les outils classés ensemble. I : [identifiant, rayon, titre, description, mots] */
  let E = null;
  function tout(x, I) {
    if (!E) { const mot = {}; OUTILS.trim().split('\n').forEach(l => { const i = l.indexOf(': '); mot[l.slice(0, i)] = l.slice(i + 2); }); E = moteur(PANNES.concat(I.filter(d => d[0] !== 'base' && d[1] !== 'f').map(d => ({ o: d[0], t: d[2].split('|')[0], m: [mot[d[0]] || '', (d[5] || '').split(' ').filter(y => !/^(?:dossier|guide|étapes?)$/.test(y)).join(', ')].filter(Boolean).join(', '), c: d[3], e: [], p: '' })))); E.prepare(); }
    const D = demande(x), R = D.length ? E.classe(D) : []; return R.map(([s, p, cv]) => ({ s, cv, p: p.o ? null : p, o: p.o || '' }));
  }
  let q = '', ray = '', voulue = null;
  function vue(K, k, T) {
    const { V, bt, mk, esc, juste, copier, plur, A } = K, e = K.pane(k, ''), toast = A.toast;
    const ligne = p => { const r = mk('div', 'at-l'), b = mk('button', 'at-j'), i = mk('span', 'ba-i', rayon(p).ic); i.setAttribute('aria-hidden', 'true'); const x = mk('span', 'ba-t'); x.append(mk('b', '', p.t), mk('span', '', rayon(p).n)); b.append(i, x); b.addEventListener('click', () => { A.SND.key(); fiche(p); }); r.append(b, A.etoile('b:' + p.id, p.t)); return r; };
    const haut = () => { const c = e.closest('.card'); if (c) c.scrollTop = 0; };
    function liste(foc) {
      k.retour(null); V(e).h = '<label for="baQ">Décrivez la panne, avec vos mots</label><div class="gl-search"><input id="baQ" type="search" placeholder="mon ordi rame, écran noir…" autocomplete="off" autocapitalize="off" spellcheck="false"><span class="gl-n" aria-live="polite"></span></div><div class="ba-zone"></div>';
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
  return { RAYONS, PANNES, cherche, tout, vue, duJour, voisines, parId, ouvre: id => { voulue = id || null; if (!id) { q = ray = ''; } }, demande: x => { q = x; ray = ''; } };
};
