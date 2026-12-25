/* jeremy-grosjean.fr — Lot 120 : le contenu des dix séries de « Tout chercher » (atelier.js, metier.js).
   Chargé seulement quand on ouvre une série. Une question ratée revient plus tard ; les réussites restent dans l'appareil. */
'use strict';
window.JG_SERIES = function (K) {
  const { pane, bt, V, mel, plur, esc, mk, juste, faux, copier, calc, nb, norme, A } = K;
  const lis = s => s.trim().split('\n').map(l => l.split('|'));
  /* Réussites gardées dans l'appareil : le nombre de questions, puis un bit par question (base 32). Une série qui change de taille repart de zéro. */
  function memoire(cle, n) {
    const v = String(A.store.get('jg-at-' + cle) || '').split('.'), B = new Set();
    if (+v[0] === n) [...(v[1] || '')].forEach((c, i) => { const x = parseInt(c, 32) || 0; for (let j = 0; j < 5; j++) if (x >> j & 1 && i * 5 + j < n) B.add(i * 5 + j); });
    return { B, garde() { let s = ''; for (let i = 0; i < n; i += 5) { let x = 0; for (let j = 0; j < 5; j++) if (B.has(i + j)) x |= 1 << j; s += x.toString(32); } A.store.set('jg-at-' + cle, `${n}.${s}`); } };
  }
  const annonce = (e, x) => { const p = mk('div', 'res', x); p.setAttribute('role', 'status'); e.append(p); return p; };
  /* Une liste avec recherche : lignes [titre, détail] ; « ouvre » : chaque ligne devient un bouton */
  function repertoire(e, L, ligne, marque, ouvre) {
    const i = mk('input'), z = mk('div', 'se-liste'); i.type = 'search'; i.placeholder = 'Chercher'; i.autocomplete = 'off'; i.spellcheck = false; i.setAttribute('autocapitalize', 'off'); i.setAttribute('aria-label', 'Chercher dans la liste'); i.setAttribute('enterkeyhint', 'search'); const c = mk('p', 'se-c'); c.setAttribute('aria-live', 'polite');
    const f = () => { const m = norme(i.value).split(/\s+/).filter(Boolean); let n = 0; z.textContent = ''; for (const x of L) { const [a, b, code] = ligne(x), h = norme(`${a} ${b}`); if (!m.every(y => h.includes(y))) continue; const r = mk(ouvre ? 'button' : 'div', ouvre ? 'at-j' : 'rg'); r.append(mk(code ? 'code' : 'b', '', (marque && marque(x) ? '✓ ' : '') + a), mk('span', '', b)); if (ouvre) r.addEventListener('click', () => ouvre(x)); z.append(r); n++; } c.textContent = !m.length ? '' : n ? plur(n, 'résultat') : 'Rien trouvé.'; };
    i.addEventListener('input', f); e.append(i, c, z); f();
  }
  /* Une série : poser(question, zone, gagne, rate) affiche une question ; « thème » ajoute des filtres */
  const serie = (cle, L, poser, ligne, theme) => k => {
    const M = memoire('s' + cle, L.length), e = pane(k, ''), T = theme ? [...new Set(L.map(theme))] : []; let th = '', pile = [], liste = false;
    const dans = () => L.map((_, i) => i).filter(i => !th || theme(L[i]) === th);
    const compte = () => { const D = dans(), n = D.filter(i => M.B.has(i)).length; e.querySelector('.se-n').textContent = `${n} sur ${D.length}`; e.querySelector('.at-temps i').style.width = `${n / D.length * 100}%`; return n === D.length; };
    function vue(foc) {
      V(e).h = '<div class="ap-tete"><b class="se-n"></b></div><div class="at-temps" aria-hidden="true"><i></i></div>'; const D = dans(), fini = compte();
      bt(e.firstChild, liste ? 'S’entraîner' : 'Voir la liste', () => { liste = !liste; A.SND.key(); vue(1); }, 'chip-btn');
      if (T.length) { const g = mk('div', 'g-tabs'); ['', ...T].forEach(x => bt(g, x || 'Tout', () => { th = x; pile = []; A.SND.key(); vue(1); }).setAttribute('aria-pressed', String(x === th))); e.append(g); const a = g.querySelector('[aria-pressed="true"]'); g.scrollLeft = a.offsetLeft - g.clientWidth / 2 + a.offsetWidth / 2; }
      if (liste) { repertoire(e, D.map(i => [i, L[i]]), x => ligne(x[1]), x => M.B.has(x[0])); return; }
      if (fini) { annonce(e, `Toute la série est réussie : ${D.length} sur ${D.length}.`); bt(e, 'Recommencer', () => { D.forEach(i => M.B.delete(i)); M.garde(); pile = []; vue(1); }, 'suite'); return; }
      pile = pile.filter(i => !M.B.has(i)); if (!pile.length) pile = mel(D.filter(i => !M.B.has(i))); const i = pile.pop(), q = mk('div', 'se-q'); q.tabIndex = -1; e.append(q);
      const suite = x => { const p = annonce(e, x); bt(e, 'Suite', () => vue(1), 'suite').focus({ preventScroll: true }); p.scrollIntoView({ block: 'nearest' }); };
      poser(L[i], { e, q, L, i, gagne(x) { M.B.add(i); M.garde(); juste(); if (compte()) A.confettis(); suite(x); }, rate(x, doux) { pile.unshift(i); if (!doux) faux(); suite(x); }, k });
      if (foc) q.focus({ preventScroll: true });
    }
    vue();
  };
  /* Question à choix : [énoncé balisé, réponses, numéro de la bonne, explication] ; « fixe » garde l'ordre des réponses */
  const choix = (faire, fixe) => (x, z) => {
    const [h, R, bon, ex] = faire(x, z.L, z.i), C = R.map((r, j) => [r, j]), B = []; let vu = 0; V(z.q).h = h;
    (fixe ? C : mel(C)).forEach(([r, j]) => { const b = bt(z.e, esc(r), () => { if (vu) return; vu = 1; const ok = j === bon; B.forEach(y => { if (y[1] === bon) y[0].className = 'bon'; }); if (!ok) b.className = 'non'; if (ok) z.gagne(`Exact. ${ex}`); else z.rate(`Pas encore, elle reviendra. ${ex}`); }); B.push([b, j]); });
  };
  /* Deux ou trois autres réponses, prises tout près dans la liste : elles restent plausibles */
  const voisines = (L, i, n, val, bonne, ecart = 9) => { const r = new Set(); for (const j of mel(L.map((_, j) => j).filter(j => j !== i && Math.abs(j - i) <= ecart))) { const v = val(L[j]); if (v !== bonne) r.add(v); if (r.size === n) break; } return [...r]; };
  const bulle = (x, c) => `${c ? `<small>${esc(c)}</small>` : ''}<p class="se-sms">${esc(x)}</p>`, minus = x => x[0].toLowerCase() + x.slice(1), maj = x => x[0].toUpperCase() + x.slice(1);

  /* ---------- Les listes : une ligne par question, champs séparés par une barre ---------- */
  const PANNES = `
Écran noir au démarrage|Le PC s’allume, le ventilateur tourne, l’écran reste noir.|Vérifier l’écran, son entrée et son câble|Réinstaller Windows|Remplacer la carte graphique|Une mauvaise entrée ou un câble desserré suffit.
Station d’accueil muette|Rien ne marche sur la station : ni écran, ni réseau, ni souris.|Débrancher la station du courant dix secondes, puis la rebrancher|Réinstaller les pilotes de l’écran|Commander une nouvelle station|C’est son seul vrai redémarrage. On met ensuite son micrologiciel à jour.
Clavier qui écrit des chiffres|Sur un portable, des lettres donnent des chiffres.|Désactiver le verrouillage numérique|Changer la langue de Windows|Remplacer le clavier|Il transforme une partie du clavier en pavé numérique.
Clavier passé en anglais|Le A donne un Q depuis ce matin.|Faire Win + Espace pour revenir au français|Brancher un autre clavier|Réinstaller le pilote du clavier|Le raccourci change la disposition. On peut ensuite retirer la langue inutile.
Souris sans fil figée|Le pointeur ne bouge plus.|Changer la pile, puis rebrancher le récepteur|Réinstaller le pilote de la souris|Commander une souris filaire|La pile est la cause la plus fréquente.
Pavé tactile désactivé|Le pavé tactile ne répond plus, la souris USB marche.|Chercher la touche de fonction ou le réglage du pavé|Envoyer le portable en réparation|Débrancher la souris USB et attendre|Une touche Fn le coupe souvent par erreur.
Pas de son|Aucun son sur le poste.|Vérifier la sortie audio choisie|Réinstaller le pilote audio|Changer les haut-parleurs|Windows envoie souvent le son vers l’écran ou vers un casque absent.
Casque Bluetooth introuvable|Le casque n’apparaît pas dans la liste.|Le mettre en mode appairage|Mettre à jour Windows|Rapprocher le casque de la box|Allumé ne suffit pas : il faut lancer l’appairage.
Webcam bloquée|Image noire en visioconférence.|Vérifier le cache, puis l’autorisation dans Windows|Réinstaller l’application de visioconférence|Commander une webcam externe|Un volet fermé ou une autorisation refusée expliquent la plupart des cas.
Batterie qui ne charge plus|Le portable reste à 40 %, branché.|Tester un autre chargeur, assez puissant|Commander une batterie|Vider la batterie jusqu’au bout|Un chargeur USB-C trop faible maintient la charge sans l’augmenter.
PC très chaud|Le portable ralentit et souffle fort.|Dégager les aérations et regarder le Gestionnaire des tâches|Ajouter de la mémoire|Couper le ventilateur dans le BIOS|Le processeur ralentit pour se protéger de la chaleur.
Démarrage très lent|Dix minutes pour arriver au Bureau.|Regarder les programmes au démarrage et l’état du disque|Réinstaller Windows tout de suite|Ajouter de la mémoire|On mesure avant de réinstaller.
Mise à jour bloquée|Windows Update reste à 0 %.|Redémarrer, puis lancer l’utilitaire de résolution|Couper le courant|Désactiver les mises à jour|Un service arrêté ou un manque de place bloquent souvent.
Heure fausse|L’horloge a trois heures de retard.|Synchroniser l’heure et vérifier le fuseau|Avancer l’heure à la main chaque matin|Changer la pile tout de suite|Une heure fausse casse aussi les connexions sécurisées.
Date qui revient en arrière|Après chaque arrêt, la date repart des années en arrière.|Remplacer la pile de la carte mère|Réinstaller Windows|Désactiver la synchronisation de l’heure|La pile garde l’heure quand le PC est éteint.
Fichier impossible à supprimer|« Le fichier est ouvert dans un autre programme. »|Fermer le programme qui l’utilise|Passer en administrateur et forcer|Renommer le dossier|Le Moniteur de ressources aide à trouver lequel.
Raccourci cassé|Une icône du Bureau ne mène plus nulle part.|Vérifier l’emplacement du fichier d’origine|Restaurer le Bureau depuis la sauvegarde|Réinstaller l’application|Le fichier a été déplacé ou renommé.
Fichier Excel en lecture seule|Impossible d’enregistrer un classeur partagé.|Regarder si un collègue l’a déjà ouvert|Donner tous les droits sur le dossier|Copier le fichier sur son Bureau|Le premier qui ouvre verrouille, sauf en coédition.
Formules Excel figées|Les totaux ne bougent plus.|Repasser le calcul en automatique|Retaper les formules|Réparer Office|Onglet Formules, options de calcul.
Dièses dans une cellule|Excel affiche ##### au lieu d’une date.|Élargir la colonne|Retaper la date|Changer le format en texte|La valeur est bonne, la colonne est trop étroite.
Document Word non enregistré|Word s’est fermé avant l’enregistrement.|Fichier, Informations, récupérer les documents non enregistrés|Restaurer la sauvegarde de la veille|Retaper le document|L’enregistrement automatique garde souvent une copie.
Mise en page Word décalée|Le document est différent chez un collègue.|L’envoyer en PDF ou incorporer les polices|Réinstaller Word chez le collègue|Refaire la mise en page|Une police absente décale tout.
Outlook hors connexion|Les e-mails ne partent plus, Internet marche.|Vérifier « Travailler hors connexion »|Recréer le profil Outlook|Réinitialiser le mot de passe|Un bouton de l’onglet Envoyer/Recevoir suffit à tout couper.
Boîte mail pleine|« Quota dépassé », plus rien n’arrive.|Vider les éléments supprimés et archiver|Créer une seconde boîte|Transférer les messages vers une boîte personnelle|Les grosses pièces jointes prennent presque toute la place.
E-mail coincé dans la boîte d’envoi|Un message avec une grosse pièce jointe ne part pas.|Remplacer la pièce jointe par un lien|Le renvoyer plusieurs fois|Couper l’antivirus|Il dépasse sans doute la limite d’envoi.
Recherche Outlook vide|Outlook ne trouve plus les anciens messages.|Vérifier l’étendue, puis reconstruire l’index|Recréer le profil|Restaurer la boîte|La recherche portait peut-être sur un seul dossier.
Calendrier partagé invisible|Une collègue ne voit pas l’agenda.|Vérifier le partage et le niveau d’accès|Lui donner le mot de passe de la boîte|Exporter l’agenda en PDF|Voir la disponibilité n’est pas voir les détails.
Règle qui déplace les e-mails|Des messages disparaissent de la boîte de réception.|Regarder les règles de la boîte|Restaurer la boîte depuis la sauvegarde|Augmenter le quota|Une règle inconnue peut aussi signaler un compte piraté.
Signature absente|La signature n’apparaît pas dans les réponses.|La choisir aussi pour les réponses et les transferts|La recréer|Réparer Office|Outlook a deux réglages séparés.
OneDrive en pause|Les fichiers ne se synchronisent plus.|Cliquer sur le nuage et reprendre la synchronisation|Copier les fichiers sur une clé USB|Désinstaller OneDrive|Il se met en pause en économie d’énergie ou sur un réseau limité.
Croix rouge sur OneDrive|Un seul fichier refuse de se synchroniser.|Vérifier son nom et la longueur du chemin|Dissocier le compte|Libérer de l’espace sur le disque|Certains caractères et les chemins trop longs sont refusés.
Conflit de versions|Deux copies du même fichier, l’une avec le nom du PC.|Comparer, fusionner, garder une seule copie|Supprimer la plus ancienne|Supprimer celle qui porte le nom du PC|Deux modifications hors connexion créent un conflit.
Lien SharePoint refusé|« Vous avez besoin d’une autorisation. »|Demander l’accès au propriétaire du site|Envoyer le document par e-mail|Ajouter la personne soi-même|Le support ne donne pas un accès sans l’accord du propriétaire.
Teams qui tourne en rond|Teams reste sur l’écran de chargement.|Le quitter complètement et vider son cache|Réinstaller Windows|Changer le mot de passe|Fermer la fenêtre ne quitte pas Teams.
Notifications Teams absentes|Aucune alerte pour les messages.|Vérifier le statut Teams, puis « Ne pas déranger » dans Windows|Réinstaller Teams|Monter le volume|Un statut « Ne pas déranger » coupe toutes les alertes.
Réunion sans partage d’écran|Le bouton Partager est grisé.|Vérifier son rôle : présentateur ou participant|Mettre à jour la carte graphique|Redémarrer le PC|L’organisateur choisit qui peut présenter.
Écho en réunion|Tout le monde entend un écho.|Couper le micro du second appareil dans la pièce|Baisser le volume de tout le monde|Changer de réseau Wi-Fi|Deux micros proches se renvoient le son.
Page web pas à jour|Un collègue voit la nouvelle version, pas vous.|Recharger sans le cache avec Ctrl + F5|Attendre le lendemain|Réinitialiser le navigateur|Le navigateur gardait une ancienne copie.
Site interne inaccessible|L’intranet marche au bureau, pas à la maison.|Vérifier la connexion VPN|Vider l’historique du navigateur|Changer de box|Un site interne n’est pas publié sur Internet.
Connexion non privée|Le navigateur affiche une alerte de certificat.|Vérifier l’heure du PC, puis prévenir l’équipe du site|Cliquer sur « Continuer quand même »|Passer en navigation privée|On n’habitue jamais les usagers à ignorer cette alerte.
Fenêtre bloquée|Une application web ne s’ouvre pas après le clic.|Autoriser les fenêtres pour ce site précis|Désactiver tous les blocages|Réinstaller le navigateur|L’icône apparaît dans la barre d’adresse.
Téléchargement introuvable|« J’ai téléchargé, mais où ? »|Faire Ctrl + J dans le navigateur|Le télécharger de nouveau|Fouiller tout le disque C:|La liste montre le dossier exact.
Navigateur détourné|La page d’accueil a changé toute seule.|Retirer les extensions inconnues et analyser le poste|Remettre la page d’accueil|Installer un autre navigateur|Une extension installée avec un logiciel gratuit en est souvent la cause.
Écran à l’envers|L’affichage a pivoté.|Remettre l’orientation en Paysage|Réinstaller le pilote graphique|Retourner l’écran|Le réglage est dans Paramètres, Système, Affichage.
Texte flou|Les applications sont floues sur le grand écran.|Vérifier la définition native et l’échelle|Changer le câble|Changer l’écran|Une définition trop basse ou une échelle mal appliquée floutent le texte.
Écran qui clignote|Tout l’écran clignote.|Ouvrir le Gestionnaire des tâches pour voir s’il clignote aussi|Changer l’écran|Réinstaller Windows|S’il clignote, on soupçonne le pilote ; sinon, une application.
Barre des tâches figée|Le menu Démarrer ne répond plus.|Redémarrer l’Explorateur Windows|Éteindre au bouton|Réinstaller Windows|Gestionnaire des tâches, Explorateur Windows, Redémarrer.
Application qui ne répond pas|« Ne répond pas » depuis cinq minutes.|Prévenir la personne, puis fermer la tâche|Éteindre au bouton|Désinstaller l’application|Elle doit savoir que le travail non enregistré sera perdu.
Logiciel refusé à l’installation|Windows demande un compte administrateur.|Passer par le catalogue ou un ticket|Prêter un compte administrateur|Désactiver le contrôle de compte|L’installation contrôlée protège tout le parc.
Clé USB non reconnue|Elle marche sur un autre poste.|Vérifier la lettre de lecteur et la règle de l’entreprise|La formater|Réinstaller les pilotes USB|Les clés sont parfois bloquées volontairement.
Éjection impossible|« Le périphérique est en cours d’utilisation. »|Fermer les fichiers ouverts, ou éteindre le PC d’abord|Retirer la clé quand même|Formater la clé|La retirer sans l’éjecter peut abîmer les données.
Lecteur réseau absent|Le lecteur S: a disparu ce matin.|Vérifier le réseau, puis reconnecter le lecteur|Restaurer le dossier partagé|Redonner les droits|Il se monte à l’ouverture de session, si le réseau est là.
Accès refusé à un dossier|Un nouveau n’ouvre pas le dossier du service.|Vérifier ses groupes, puis rouvrir la session|Donner « Contrôle total » à tout le monde|Copier le dossier chez lui|Un nouveau groupe ne compte qu’à la session suivante.
Dossier partagé très lent|L’ouvrir prend une minute.|Comparer avec un autre poste et tester le réseau|Vider la corbeille du serveur|Déplacer le dossier|On cherche d’abord si c’est le poste, le réseau ou le serveur.
Câble branché, pas de réseau|Aucun voyant sur la prise réseau.|Tester un autre câble, puis une autre prise|Réinitialiser les réglages réseau|Changer d’adresse IP|Sans voyant, le problème est physique.
Adresse IP en double|« Conflit d’adresse IP » s’affiche.|Repasser le poste en adresse automatique|Choisir une autre adresse au hasard|Redémarrer le serveur DHCP|Une adresse a été saisie à la main sur un des deux postes.
Un seul site ne s’ouvre pas|Tous les autres marchent.|Tester sur un autre appareil et un autre réseau|Réinitialiser la carte réseau|Désactiver le pare-feu|On sait ainsi si la panne vient du site.
Wi-Fi connecté sans Internet|« Connecté, pas d’Internet. »|Regarder l’adresse IP et la passerelle|Changer le mot de passe du Wi-Fi|Rapprocher le poste de la borne|Connecté à la borne ne veut pas dire connecté à Internet.
Portail d’hôtel absent|La page de connexion du Wi-Fi ne vient pas.|Ouvrir une page en http, comme neverssl.com|Installer un VPN|Redemander le mot de passe|Le portail ne peut pas remplacer une page chiffrée.
Partage de connexion invisible|Le PC ne voit pas le téléphone.|Vérifier que le partage est actif et visible|Activer les données à l’étranger|Réinstaller la carte Wi-Fi|Sur iPhone, rester sur l’écran du partage aide.
Téléphone professionnel non conforme|L’accès aux e-mails est coupé.|Mettre à jour le téléphone et vérifier le code de verrouillage|Réinstaller l’application de messagerie|Retirer la gestion du téléphone|Les règles d’accès demandent un appareil à jour.
Code à six chiffres refusé|Le code de l’application est toujours faux.|Mettre l’heure du téléphone en automatique|Couper la double authentification|Réinitialiser le mot de passe|Ces codes dépendent de l’heure.
Mot de passe expiré à distance|Le compte est bloqué en télétravail.|Le changer par le portail en ligne|Attendre le retour au bureau|Désactiver l’expiration|Ensuite, VPN connecté, on verrouille puis on rouvre la session avec le nouveau.
Bon mot de passe refusé|La personne est sûre d’elle.|Vérifier Verr. Maj et la langue du clavier|Réinitialiser le mot de passe|Débloquer le compte|L’œil du champ permet de relire la saisie.
Impression en noir seulement|Le document en couleur sort gris.|Vérifier les réglages du pilote et la règle du service|Changer les cartouches|Réinstaller l’imprimante|Beaucoup de services imposent le noir par défaut.
Bourrage fantôme|Plus de papier coincé, le message reste.|Ouvrir puis refermer toutes les trappes|Changer le toner|Appeler le prestataire|Un capteur attend la fermeture complète.
Pages blanches|L’imprimante sort des feuilles vides.|Imprimer une page de test depuis la machine|Réinstaller le pilote|Changer de papier|Si le test est blanc, la panne vient de l’imprimante.
Traces noires|Une ligne noire sur chaque copie, pas à l’impression.|Nettoyer la fine vitre du scanner|Changer le toner|Changer le tambour|Une poussière sur la vitre du chargeur trace une ligne.
Scan vers e-mail en panne|Le scan n’arrive jamais.|Vérifier l’adresse, les indésirables et le compte d’envoi|Réinstaller le pilote du scanner|Baisser la qualité du scan|Le mot de passe du compte de la machine a parfois expiré.
Badge d’impression refusé|L’imprimante ne reconnaît pas le badge.|Réassocier le badge au compte|Imprimer avec le badge d’un collègue|Changer le lecteur de badge|Un badge remplacé n’est plus lié au compte.
Logiciel en panne après une mise à jour|Il marchait hier.|Noter les versions et chercher ce qui a changé|Réinstaller tous les postes|Changer de logiciel|Une mise à jour récente est la première piste.
Panne qui disparaît|L’usager n’arrive plus à la reproduire.|Noter l’heure, le message et quoi relever la prochaine fois|Fermer le ticket sans rien dire|Changer le poste|Une panne intermittente se suit avec des indices.
Écran cassé|Le portable est tombé.|Brancher un écran externe et sauver les données|Commander un écran identique|Effacer le poste|Le disque est souvent intact.
Liquide renversé|Du café sur le clavier.|Éteindre, débrancher, ne pas rallumer|Sécher au sèche-cheveux, puis rallumer|Essuyer et continuer|Le courant dans un circuit mouillé fait plus de dégâts que le café.
Mac qui ne démarre pas|La barre sous la pomme reste figée.|Essayer le mode sans échec|Réinstaller macOS|Changer le disque|Sur puce Apple, on maintient le bouton d’alimentation.
Mac sans place|« Votre disque est presque plein. »|Ouvrir Réglages Système, Général, Stockage|Supprimer le dossier Système|Installer un nettoyeur gratuit|Les corbeilles et les anciennes sauvegardes prennent de la place.
Disque externe en lecture seule sur Mac|Le Mac lit le disque, mais ne peut pas y écrire.|Vérifier le format : NTFS se lit, sans plus|Changer le câble|Réparer le disque|exFAT convient aux deux systèmes.
Accents bizarres dans un fichier|« Ã© » à la place de « é ».|Le rouvrir en choisissant l’encodage UTF-8|Corriger les accents à la main|Changer de police|Le fichier est bon, il est mal décodé.
Fichier CSV sur une colonne|Excel met tout dans la colonne A.|L’importer en choisissant le séparateur|Recopier à la main|Demander un autre export|En français, Excel attend souvent le point-virgule.
PDF dans la mauvaise application|Il s’ouvre dans le navigateur.|Clic droit, Ouvrir avec, choisir par défaut|Réinstaller le lecteur de PDF|Renommer le fichier|L’association de fichiers a changé.
Archive refusée|« Le fichier zip est endommagé. »|Le télécharger de nouveau et comparer la taille|Le renommer en .rar|Installer un autre logiciel|Le téléchargement a sans doute été coupé.
Bureau à distance refusé|« Impossible de se connecter à l’ordinateur distant. »|Vérifier le nom, le réseau et l’autorisation du compte|Désactiver le pare-feu partout|Réinstaller le client|Le poste doit être allumé, joignable et autorisé.
Veille qui coupe le réseau|Le PC perd le réseau après la veille.|Regarder la gestion d’alimentation de la carte réseau|Désactiver la veille partout|Changer la carte réseau|Windows peut éteindre la carte pour économiser l’énergie.`;
  const PROCEDURES = `
Changement de service|Recevoir l’accord du nouveau responsable;Retirer les anciens accès;Ajouter les nouveaux;Tester avec la personne
Appel d’un usager|Saluer et se présenter;Écouter sans couper;Reformuler;Agir ou transmettre;Vérifier que tout marche
Diagnostic réseau|Vérifier le câble et les voyants;Regarder l’adresse IP;Tester la passerelle;Tester le DNS;Tester le site
Réinstallation d’un poste|Sauvegarder les données;Vérifier la clé BitLocker;Réinstaller l’image;Remettre les logiciels;Rendre et tester
Remplacement d’un disque|Sauvegarder;Éteindre et débrancher;Remplacer le disque;Restaurer;Vérifier les données
Ajout de mémoire|Vérifier le type accepté;Éteindre et débrancher;Se décharger de l’électricité statique;Insérer la barrette;Contrôler la quantité vue
Installation d’une imprimante|La placer et la brancher;Lui donner une adresse fixe;Installer le pilote;Imprimer un test;Informer le service
Changement de toner|Lire le modèle exact;Commander avant la fin;Secouer doucement le neuf;Le remplacer;Recycler l’ancien
E-mail suspect signalé|Remercier la personne;Demander si elle a cliqué;Analyser le message;Bloquer l’expéditeur;Prévenir les autres
Vol d’un portable|Noter l’heure et le lieu;Bloquer le compte;Lancer l’effacement à distance;Faire déposer plainte;Fournir un poste de prêt
Restaurer un fichier|Demander nom, dossier et date;Chercher la bonne version;Restaurer à côté de l’actuel;Faire valider;Nettoyer
Test de sauvegarde|Choisir un fichier au hasard;Le restaurer ailleurs;L’ouvrir;Noter la durée;Corriger si besoin
Mise à jour d’un logiciel|Lire les notes de version;Tester sur un poste;Déployer sur un petit groupe;Déployer à tous;Surveiller les tickets
Retour en arrière|Constater le problème;Décider avec l’équipe;Remettre l’ancienne version;Vérifier;Écrire ce qu’on a appris
Après l’incident|Reconstituer la chronologie;Chercher la cause;Choisir les actions;Nommer un responsable;Suivre jusqu’au bout
Article de base de connaissances|Titrer avec les mots de l’usager;Décrire le symptôme;Donner la cause;Écrire les étapes;Faire relire
Préparer une salle de réunion|Tester l’écran;Tester le micro et la caméra;Lancer un appel d’essai;Laisser un mode d’emploi;Donner un numéro d’aide
Webinaire|Vérifier le lien;Tester le partage d’écran;Couper les micros;Lancer l’enregistrement après accord;Envoyer le replay
Prêt de matériel|Vérifier l’état;Remplir la fiche de prêt;Expliquer le fonctionnement;Relancer à la date;Contrôler au retour
Inventaire|Choisir la zone;Scanner chaque étiquette;Comparer avec la base;Chercher les écarts;Mettre à jour
Recyclage d’un poste|Sortir le poste de l’inventaire actif;Effacer le disque;Garder la preuve d’effacement;Remettre au prestataire;Archiver le bon
Nouveau téléphone professionnel|Sauvegarder l’ancien;Inscrire le nouveau dans la gestion;Installer les applications;Réinscrire la double authentification;Effacer l’ancien
Télétravail, premier jour|Vérifier le poste et le chargeur;Tester le VPN;Tester la visioconférence;Donner le contact du support;Rappeler avant midi
Poste lent|Demander depuis quand;Regarder processeur, mémoire, disque;Contrôler le démarrage;Contrôler les mises à jour;Mesurer après
Écran bleu répété|Noter le code;Demander ce qui a changé;Mettre à jour les pilotes;Tester la mémoire;Remplacer si besoin
Demande de logiciel|Vérifier le besoin;Vérifier la licence;Vérifier la sécurité;Installer;Mettre l’inventaire à jour
Licence manquante|Lire le message exact;Vérifier le compte connecté;Vérifier l’attribution;Se déconnecter et se reconnecter;Confirmer
Accès à un dossier|Identifier le propriétaire;Obtenir son accord;Ajouter la personne au groupe;Faire rouvrir la session;Tester
Création d’une boîte partagée|Recevoir le nom et les membres;Créer la boîte;Donner les droits;L’ajouter dans Outlook;Tester l’envoi
Liste de diffusion|Choisir un nom clair;Nommer un propriétaire;Ajouter les membres;Limiter qui peut écrire;Vérifier chaque année
Passage de consignes|Lister les tickets ouverts;Dire les urgences;Dire ce qui est promis;Donner les accès utiles;Confirmer que c’est compris
Intervention sur site|Prévenir de l’heure;Prendre le bon matériel;Se présenter;Protéger les données visibles;Faire valider le résultat
Fin de journée|Mettre à jour les tickets;Prévenir pour les retards;Ranger le matériel;Verrouiller les postes;Noter les priorités de demain
Premier jour au support|Repérer les outils;Lire les procédures;Écouter des appels;Traiter un ticket simple;Demander un retour
Déménagement d’un bureau|Étiqueter les câbles;Vérifier les prises réseau;Déplacer;Rebrancher et tester;Mettre l’inventaire à jour
Coupure électrique prévue|Prévenir les usagers;Éteindre les serveurs dans l’ordre;Attendre le retour;Rallumer dans l’ordre inverse;Contrôler les services
Onduleur qui sonne|Lire le voyant;Vérifier la charge branchée;Tester la batterie;Planifier son remplacement;Noter la date
Câblage propre|Mesurer la longueur;Séparer courant et réseau;Attacher sans serrer;Étiqueter les deux bouts;Mettre le plan à jour
Certificat à renouveler|Repérer la date;Demander le nouveau;L’installer;Tester sur plusieurs navigateurs;Planifier le suivant
Changement de mot de passe Wi-Fi|Prévenir à l’avance;Changer hors des heures chargées;Mettre à jour les postes gérés;Aider les autres;Vérifier les appareils oubliés
Audit des comptes|Lister les comptes;Repérer les inactifs;Demander aux responsables;Désactiver;Supprimer plus tard
Projet de migration|Faire l’état des lieux;Tester avec un pilote;Former les usagers;Migrer par vagues;Accompagner après`;
  const COMMANDES = String.raw`
hostname|PC-042|Le nom du poste, à demander dès le début d’un appel.
whoami|entreprise\cmartin|Le compte réellement connecté.
whoami /priv|SeShutdownPrivilege   Arrêter le système   Désactivé|Les droits de la session.
ipconfig|Adresse IPv4 : 192.168.1.42~Masque : 255.255.255.0~Passerelle : 192.168.1.1|Trois lignes pour savoir si le réseau est bien donné.
ipconfig /all|DHCP activé : Oui~Serveur DNS : 192.168.1.10~Adresse physique : 00-00-5E-00-53-2A|Montre qui a donné l’adresse et le DNS utilisé.
ping 192.168.1.1|Réponse de 192.168.1.1 : temps<1ms~Perdus = 0 (perte 0%)|La passerelle répond : le réseau local va bien.
ping intranet|La requête Ping n’a pas pu trouver l’hôte intranet.|Le nom n’est pas trouvé : on regarde le DNS.
nslookup intranet|Serveur : dns01~Nom : intranet.entreprise.local~Address : 10.0.0.20|Le DNS connaît le nom : la panne est ailleurs.
tracert 192.0.2.10|1  <1 ms  192.168.1.1~2   8 ms  10.10.0.1~3    *     Délai d’attente dépassé|Montre où le trajet s’arrête.
pathping 192.0.2.10|Perdu/Envoyé = 12/100 = 12 %|Mesure les pertes à chaque étape du trajet.
arp -a|192.168.1.1   00-00-5e-00-53-01   dynamique|Associe les adresses IP aux adresses physiques.
netstat -ano|TCP  0.0.0.0:443  0.0.0.0:0  LISTENING  1284|Quel programme écoute, grâce au numéro de processus.
route print|0.0.0.0   0.0.0.0   192.168.1.1   métrique 25|La route par défaut : par où sortent les données.
getmac|00-00-5E-00-53-2A   \Device\Tcpip|L’adresse physique, utile pour une réservation DHCP.
netsh wlan show interfaces|SSID : Entreprise~Signal : 62 %~Canal : 44|La force du Wi-Fi, sans deviner.
netsh wlan show profiles|Profil Tous les utilisateurs : Entreprise|Les réseaux Wi-Fi enregistrés.
netsh winsock reset|Le catalogue Winsock a été réinitialisé.~Redémarrez l’ordinateur.|Remet à zéro les réglages réseau de Windows. À garder pour les cas tenaces.
ipconfig /flushdns|Cache de résolution DNS vidé.|Après un changement d’adresse d’un serveur.
ipconfig /renew|Adresse IPv4 : 192.168.1.57|Redemande une adresse au serveur DHCP.
Test-NetConnection srv01 -Port 445|TcpTestSucceeded : True|Le port des partages est bien ouvert.
Resolve-DnsName intranet|intranet.entreprise.local   A   10.0.0.20|La version PowerShell de nslookup.
Get-NetIPAddress|IPAddress : 192.168.1.42~PrefixLength : 24|Les adresses, prêtes à filtrer.
systeminfo|Système : Microsoft Windows 11 Entreprise~Heure de démarrage : 21/12/2026, 08:12|La date de démarrage dit depuis quand le PC n’a pas redémarré.
winver|Windows 11, version et numéro de build|Ouvre une petite fenêtre : la version exacte, à noter dans le ticket.
gpresult /r|Objets appliqués : GPO-Imprimantes, GPO-Securite|Les stratégies vraiment reçues par le poste.
gpupdate /force|La mise à jour de la stratégie s’est terminée.|Redemande les réglages au domaine.
net user cmartin /domain|Compte : actif~Expiration du mot de passe : 03/01/2027|État du compte sans ouvrir la console.
net use|OK   S:   \\srv01\commun|Les lecteurs réseau connectés.
net accounts|Seuil de verrouillage : 5|La règle des mots de passe du poste.
net localgroup Administrateurs|Administrateur~ENTREPRISE\Support|Qui est administrateur de ce poste.
klist|Tickets mis en cache : 3|Les tickets Kerberos de la session.
dsregcmd /status|AzureAdJoined : YES~DomainJoined : NO|Le poste est joint à Entra ID, pas au domaine local.
nltest /dsgetdc:entreprise.local|Contrôleur : \\DC01|Quel contrôleur de domaine répond.
quser|cmartin   console   Actif   08:14|Qui est connecté sur la machine.
tasklist|excel.exe   5120   412 000 Ko|Les programmes ouverts et leur mémoire.
taskkill /IM excel.exe /F|Opération réussie : le processus excel.exe a été arrêté.|Ferme de force. Le travail non enregistré est perdu.
sc query spooler|STATE : 1 STOPPED|Le service d’impression est arrêté.
net start spooler|Le service Spouleur d’impression a démarré.|Relance les impressions.
sfc /scannow|Des fichiers endommagés ont été réparés.|Vérifie les fichiers de Windows.
DISM /Online /Cleanup-Image /RestoreHealth|L’opération de restauration a réussi.|Répare l’image utilisée par sfc.
chkdsk C:|Aucun problème détecté.|Contrôle le disque, sans réparer.
cleanmgr|Fichiers temporaires : 6,2 Go|Ouvre le nettoyage de disque : la place se libère proprement.
powercfg /batteryreport|Rapport enregistré : battery-report.html|L’usure réelle de la batterie.
powercfg /requests|DISPLAY : navigateur (lecture vidéo)|Ce qui empêche la mise en veille.
manage-bde -status|Volume C: chiffré à 100 %|Le disque est protégé.
certutil -hashfile outil.exe SHA256|3a7bd3…c2f1|Compare l’empreinte à celle de l’éditeur.
driverquery|e1d   Intel Ethernet   Kernel|Les pilotes installés.
pnputil /enum-drivers|Nom publié : oem12.inf|Les pilotes ajoutés, prêts à retirer.
robocopy C:\Docs D:\Sauvegarde /E|Fichiers : 1284 copiés, 0 échec|Une copie qui reprend et qui rend compte.
icacls C:\Partage|ENTREPRISE\Compta:(M)|Qui a quel droit sur le dossier.
where python|C:\Outils\python.exe|Où se trouve vraiment un programme.
tree C:\Projet|├───docs~└───scripts|Dessine l’arborescence.
findstr /i erreur journal.txt|08:02 Erreur service arrêté|Cherche un mot dans un fichier.
shutdown /r /t 60|Votre session sera fermée dans 1 minute.|Redémarre en laissant le temps d’enregistrer.
schtasks /query|Sauvegarde   25/12/2026 02:30   Prêt|Les tâches planifiées.
Get-Service Spooler|Running   Spooler   Spouleur d’impression|L’état d’un service en PowerShell.
Get-EventLog -LogName System -Newest 5|Erreur   Disk   Bloc défectueux|Les derniers événements du système (Windows PowerShell 5.1 ; ailleurs, Get-WinEvent).
Get-ComputerInfo|OsName : Microsoft Windows 11|Une fiche complète du poste.
Get-Volume|C   NTFS   SizeRemaining : 14 Go|La place restante, disque par disque.
Get-Process|teams   812 Mo~excel   412 Mo|Qui consomme le plus.
Get-ADUser cmartin|Enabled : True~Name : Camille Martin|Un compte Active Directory.
Search-ADAccount -LockedOut|cmartin|La liste des comptes verrouillés.
Unlock-ADAccount cmartin|(aucun message : c’est fait)|Déverrouille un compte.
Get-ADPrincipalGroupMembership cmartin|Compta~Tous-Paris|Les groupes d’une personne.
Get-HotFix|KB5031354   Security Update|Les mises à jour installées.
Get-PrinterDriver|Pilote universel PCL6|Les pilotes d’imprimante.
winget list|7-Zip   Teams   VLC|Les logiciels installés.
winget upgrade|2 mises à jour disponibles|Les logiciels à mettre à jour.
ip addr (Linux)|inet 192.168.1.60/24|L’équivalent d’ipconfig.
df -h (Linux)|/dev/sda1   50G   47G   94 %|Le disque est presque plein.`;
  const MOTS = `
Cache|Une copie gardée pour aller plus vite
Cookie|Un petit fichier qu’un site laisse dans le navigateur
Proxy|Un intermédiaire entre le poste et Internet
Serveur|Une machine qui rend un service aux autres
Client léger|Un poste simple qui utilise la puissance d’un serveur
Machine virtuelle|Un ordinateur simulé dans un autre
Conteneur|Une application emballée avec ce dont elle a besoin
Hyperviseur|Le logiciel qui fait tourner les machines virtuelles
Cloud|Des serveurs et des logiciels loués, accessibles par Internet
SaaS|Un logiciel utilisé en ligne, sans installation
IaaS|Louer seulement des serveurs virtuels, et gérer le reste soi-même
Cloud hybride|Une partie chez soi, une partie chez un hébergeur
Entra ID|L’annuaire de Microsoft dans le cloud
Contrôleur de domaine|Le serveur qui vérifie les comptes
Forêt|Le plus grand ensemble d’un Active Directory
SID|Le numéro unique d’un compte Windows
Profil itinérant|Des réglages qui suivent la personne de poste en poste
Jeton|La preuve temporaire qu’on est bien connecté
OAuth|Autoriser une application sans donner son mot de passe
SAML|Un échange de preuve d’identité entre deux sites
Clé d’accès|Se connecter avec l’appareil, sans mot de passe
Moindre privilège|Donner seulement les droits nécessaires au travail
Zero Trust|Vérifier chaque accès, même depuis l’intérieur
Chiffrement|Rendre un texte illisible sans la clé
Clé publique|La clé que l’on donne : elle chiffre ou vérifie
Clé privée|La clé que l’on garde : elle déchiffre ou signe
Hachage|Une empreinte qu’on ne peut pas inverser
Certificat|La carte d’identité d’un site, avec une date de fin
Autorité de certification|L’organisme qui garantit les certificats
Faille zero-day|Une faille exploitée avant que son correctif existe
Correctif|Une mise à jour qui répare une faille ou un défaut
Rançongiciel|Un logiciel qui chiffre les fichiers et réclame de l’argent
Cheval de Troie|Un programme piégé qui semble utile
Enregistreur de frappe|Un espion qui note tout ce qui est tapé
Botnet|Un réseau de machines piratées commandées à distance
DDoS|Des milliers de machines qui noient un service sous les demandes
Ingénierie sociale|Tromper une personne plutôt qu’une machine
EDR|Une protection qui surveille le comportement du poste
SIEM|L’outil qui rassemble et compare les journaux
SOC|L’équipe qui surveille la sécurité
Bac à sable|Un espace isolé pour tester sans risque
Liste d’autorisation|Seul ce qui est inscrit a le droit de s’exécuter
Commutateur|Le boîtier qui relie les appareils d’un même réseau
Routeur|Le boîtier qui relie des réseaux entre eux
Borne Wi-Fi|Le boîtier qui donne le réseau sans fil
SSID|Le nom d’un réseau Wi-Fi
WPA3|La protection récente du Wi-Fi
Latence|Le temps que met une donnée à arriver
Bande passante|La quantité de données possible par seconde
Gigue|Un délai qui varie, gênant pour la voix
Qualité de service|Donner la priorité à la voix ou à la vidéo
DMZ|Une zone tampon pour les serveurs visibles d’Internet
Port ouvert|Une porte où un service écoute
Protocole|Une langue commune entre deux machines
UDP|Envoyer vite, sans vérifier l’arrivée
SNMP|Le langage de la supervision des équipements
Supervision|Surveiller pour savoir avant les usagers
Faux positif|Une alerte pour rien
Journal|La trace écrite de ce qui s’est passé
Haute disponibilité|Continuer malgré la panne d’un élément
Redondance|Avoir le même élément en double
Répartiteur de charge|L’aiguilleur qui partage le travail entre plusieurs serveurs
Onduleur|La batterie qui donne quelques minutes quand le courant coupe
RPO|La quantité de données qu’on accepte de perdre
RTO|Le temps maximal pour redémarrer
Sauvegarde incrémentielle|Copier seulement ce qui a changé
Sauvegarde différentielle|Copier tout ce qui a changé depuis la complète
Instantané|Une photo d’un système à un moment
SSD|Un disque sans pièce mobile, rapide et silencieux
NVMe|La liaison rapide des SSD récents
RAM|La mémoire de travail, vidée à l’arrêt
Processeur|Le calculateur de l’ordinateur
Micrologiciel|Le logiciel intégré dans un matériel
Pilote|Le traducteur entre Windows et un matériel
Registre|La base où Windows range ses réglages
Service Windows|Un programme qui tourne sans fenêtre
API|Une façon prévue de faire parler deux logiciels
Script|Une suite de commandes enregistrée
Expression régulière|Un motif pour chercher dans du texte
Dette technique|Les raccourcis d’hier qui coûtent demain`;
  const VRAIFAUX = `
Éteindre l’écran éteint l’ordinateur|F|L’ordinateur continue de tourner.
Un mot de passe long vaut mieux qu’un court compliqué|V|La longueur compte le plus.
Le cadenas du navigateur prouve que le site est honnête|F|Il prouve que la connexion est chiffrée, pas plus.
La navigation privée cache mon adresse au site visité|F|Elle efface seulement les traces sur l’appareil.
Redémarrer règle vraiment des pannes|V|Cela remet à zéro la mémoire et les programmes bloqués.
Arrêter puis rallumer Windows équivaut toujours à redémarrer|F|Avec le démarrage rapide, seul Redémarrer repart vraiment de zéro.
Un Mac ne peut pas avoir de virus|F|Il en existe, même s’ils sont moins nombreux.
Vider la corbeille efface pour toujours|F|Des outils peuvent parfois retrouver une partie des données.
Une sauvegarde sur le même disque suffit|F|Si le disque lâche, tout disparaît.
Le Wi-Fi d’un hôtel est aussi sûr que celui du bureau|F|On y utilise le VPN de l’entreprise.
Un technicien peut demander votre mot de passe|F|Jamais. Il n’en a pas besoin.
Un SMS est la méthode de double authentification la plus sûre|F|Une application ou une clé physique résistent mieux.
Mieux vaut une double authentification par SMS que rien|V|Elle bloque déjà beaucoup d’attaques.
Il faut changer de mot de passe tous les mois|F|On le change surtout s’il a fui.
Un gestionnaire de mots de passe est recommandé|V|Il permet un mot de passe différent partout.
Un fichier PDF est toujours sans danger|F|Il peut contenir un lien piégé.
Un collègue peut envoyer un e-mail piégé sans le savoir|V|Son compte a pu être piraté.
Plus de barres Wi-Fi veut dire plus de débit|F|Le réseau peut être fort et saturé.
Le 5 GHz porte plus loin que le 2,4 GHz|F|Il est plus rapide mais traverse moins bien les murs.
Le micro-ondes peut gêner le Wi-Fi|V|Il rayonne autour de 2,4 GHz.
Un câble réseau est plus stable que le Wi-Fi|V|Il n’a pas d’interférences.
Tous les câbles USB-C font la même chose|F|Charge, données et vidéo dépendent du câble.
Débrancher une clé USB sans l’éjecter est sans risque|F|Une écriture en cours peut abîmer les fichiers.
Ajouter de la mémoire accélère toujours un PC|F|Seulement si la mémoire était le point faible.
Un SSD rend un vieux PC bien plus réactif|V|C’est souvent la meilleure amélioration.
Il faut défragmenter un SSD|F|Cela n’apporte rien et l’use.
Fermer toutes les applications du téléphone économise la batterie|F|Les rouvrir coûte souvent plus.
Il est interdit de laisser un portable branché|F|Les portables récents gèrent la charge.
Deux antivirus protègent mieux qu’un|F|Ils se gênent l’un l’autre et ralentissent le poste.
Windows contient déjà un antivirus|V|Microsoft Defender est intégré.
Repousser une mise à jour de sécurité est un vrai risque|V|Beaucoup corrigent des failles déjà exploitées.
Le premier résultat d’une recherche est toujours le site officiel|F|Une publicité piégée peut s’afficher au-dessus du vrai site.
Copier un fichier copie aussi ses droits|F|La copie prend en général ceux du dossier d’arrivée.
Déplacer un fichier sur le même volume garde ses droits propres|V|Ses autorisations explicites le suivent.
Un refus NTFS explicite l’emporte sur une autorisation explicite|V|Le refus est lu en premier.
Un nouveau groupe s’applique immédiatement|F|Il faut rouvrir la session.
L’adresse 127.0.0.1 désigne son propre poste|V|C’est la boucle locale.
Une adresse 192.168 est visible sur Internet|F|Elle est privée.
Un ping sans réponse prouve qu’un serveur est arrêté|F|Un pare-feu peut bloquer le ping.
Le DNS traduit les noms en adresses|V|C’est son rôle principal.
IPv6 remplace déjà IPv4 partout|F|Les deux cohabitent.
Un sous-réseau /24 offre 254 adresses utilisables|V|256 moins le réseau et la diffusion.
HTTPS utilise le port 443|V|Le port 80 sert à HTTP.
Un VPN rend anonyme|F|Le fournisseur du VPN voit la connexion.
Un site sans cookies peut quand même suivre un visiteur|V|D’autres techniques existent.
Le support N1 doit tout résoudre seul|F|Bien transmettre fait partie du métier.
Un ticket fermé sans test est bien traité|F|On valide avec la personne.
Dire « je ne sais pas, je vérifie » est professionnel|V|C’est mieux qu’inventer.
Une demande de matériel est un incident|F|C’est une demande de service.
Un problème ITIL et un incident sont la même chose|F|Le problème est la cause, l’incident l’effet.
L’urgence seule fixe la priorité|F|On regarde aussi l’impact.
Écrire tout en majuscules aide à comprendre|F|C’est plus long à lire, et l’on croit entendre crier.
On peut lire les fichiers d’un usager pendant un dépannage|F|On regarde seulement ce qui est nécessaire.
L’accord de la personne est nécessaire pour prendre la main|V|C’est une règle de respect et souvent d’entreprise.
Une procédure écrite fait gagner du temps à toute l’équipe|V|Surtout la nuit et pendant les congés.
Le PC le plus cher est toujours le plus adapté|F|On part du besoin.
Un écran bien réglé fatigue moins|V|Hauteur, distance et luminosité comptent.
Éteindre les postes le soir économise de l’énergie|V|Sauf si une mise à jour de nuit est prévue.`;
  const MESSAGES = `
SMS|« Votre colis est bloqué à l’entrepôt. Réglez 1,99 € : suivi-colis.example »|P|Un transporteur ne réclame pas de paiement par un lien reçu par SMS.
SMS|« Dernier rappel, amende impayée de 35 €. Réglez sur amende-gouv.example »|P|Le vrai site est amendes.gouv.fr, et on tape son adresse soi-même.
E-mail|« Impôts : vous avez droit à un remboursement de 236,40 €. Indiquez votre carte bancaire. »|P|Les impôts ne demandent jamais un numéro de carte pour rembourser.
SMS|« Votre carte Vitale arrive à expiration. Commandez la nouvelle ici. »|P|Une carte Vitale n’a pas de date d’expiration.
Appel|« Ici votre banque. Une fraude est en cours : virez votre argent sur un compte sécurisé. »|P|Aucune banque ne demande de virer son argent pour le protéger.
Page web|L’écran se fige : « PC infecté ! Appelez vite le support. » Un numéro s’affiche en grand.|P|Un message de Windows ne contient jamais de numéro de téléphone.
E-mail|« Je suis en réunion. Achetez cinq cartes cadeaux tout de suite, je vous explique après. Le directeur »|P|Urgence, secret, cartes cadeaux : on rappelle la personne sur son numéro connu.
E-mail|Un fournisseur écrit : « Nos coordonnées bancaires ont changé, voici notre nouveau RIB. »|P|On vérifie par téléphone, avec le numéro déjà connu.
E-mail|« Un document est partagé avec vous. » L’expéditeur est inconnu, le lien ouvre une page de connexion.|P|On ouvre son espace de partage soi-même, sans passer par le lien.
E-mail|« Votre messagerie sera supprimée ce soir. Confirmez votre mot de passe. »|P|L’urgence et la menace sont là pour empêcher de réfléchir.
Dans la rue|Sur un parcmètre, un QR code est collé par-dessus un autre.|P|On paie sur la machine ou avec l’application officielle.
Messagerie|« 300 € par jour, à domicile, sans expérience. Écrivez-moi ici. »|P|Un vrai recruteur cite son entreprise, le poste et le lieu.
E-mail|« Votre embauche est validée ! Il reste 50 € de frais de dossier à régler. »|P|On ne paie jamais pour être embauché.
Annonce|Un bel appartement, très peu cher : « Envoyez un mandat pour réserver la visite. »|P|Pas de paiement avant d’avoir visité.
SMS|« Je t’ai envoyé un code par erreur, tu peux me le redonner ? »|P|Ce code ouvre votre propre compte : il ne se donne à personne.
Messagerie|« Papa, mon téléphone est cassé, voici mon nouveau numéro. Tu peux payer une facture pour moi ? »|P|On appelle l’ancien numéro : souvent, le vrai enfant décroche.
E-mail|« Merci pour votre achat de 499 €. Pour annuler, appelez ce numéro. »|P|L’achat n’existe pas : le but est de vous faire appeler.
E-mail|Une pièce jointe « Facture.html » ouvre une page de connexion.|P|Une facture n’est pas une page de connexion.
E-mail|Un document Word inattendu : « Activez le contenu pour lire ce document. »|P|Un document normal se lit sans macro.
Page web|« Votre navigateur est périmé. Téléchargez update.exe. »|P|Le navigateur se met à jour tout seul, depuis ses réglages.
Page web|« Félicitations, vous êtes le millionième visiteur ! »|P|On ne gagne pas un concours sans avoir joué.
Navigateur|Une extension de bons de réduction demande à lire toutes vos pages.|P|Elle verrait aussi vos messages et votre banque. On refuse.
Courrier|Une clé USB offerte, sans explication ni expéditeur.|P|On ne la branche pas : on la remet au service informatique.
SMS|« Vos droits à la formation expirent demain, rappelez-nous. »|P|Le démarchage sur le compte formation est interdit par téléphone, SMS et e-mail.
E-mail|« Votre abonnement est suspendu, mettez votre carte à jour. » L’adresse d’envoi est étrange.|P|On ouvre l’application soi-même, jamais le lien.
Appel|La voix d’un proche, en larmes : il faut de l’argent, vite, sans prévenir personne.|P|Une voix s’imite très bien. On raccroche et on rappelle son numéro habituel.
Appel|« Support informatique : donnez-moi votre mot de passe, je règle votre problème. »|P|Le support n’a jamais besoin de votre mot de passe.
Calendrier|Une collègue vous invite à la réunion prévue, dans le calendrier de l’entreprise.|S|L’expéditrice est interne et la réunion est attendue.
Windows|À l’ouverture de session : « Votre mot de passe expire dans 5 jours. »|S|Le message vient du système, sans lien à suivre.
SMS|Un code de connexion arrive, juste après votre propre demande.|S|C’est normal si vous venez de le demander. Il ne se donne à personne.
Windows|Une mise à jour annoncée hier sur l’intranet demande un redémarrage.|S|L’annonce existe sur un canal connu.
E-mail|« Nouvelle connexion à votre compte », une minute après la vôtre, depuis votre ville.|S|L’heure et l’appareil correspondent. En cas de doute, on passe par le site, pas par le lien.
E-mail|La facture d’un fournisseur habituel : bon montant, commande connue, même RIB.|S|Tout correspond à la commande.
E-mail|Votre ticket vient d’être clôturé : « Êtes-vous satisfait ? » Le numéro est le bon.|S|Aucun mot de passe, aucune carte demandée.
E-mail|Un lien de réinitialisation, une minute après l’avoir demandé.|S|C’est normal, si la demande vient de vous.
E-mail|La lettre d’information d’un magasin où vous êtes inscrit, avec un lien pour se désinscrire.|S|C’est de la publicité choisie, sans danger.`;
  const RACCOURCIS = `
Windows|verrouiller le PC|Win + L
Windows|ouvrir l’Explorateur|Win + E
Windows|ouvrir les Paramètres|Win + I
Windows|afficher le bureau|Win + D
Windows|lancer une commande|Win + R
Windows|rechercher|Win + S
Windows|capturer une zone|Win + Maj + S
Windows|historique du presse-papiers|Win + V
Windows|émojis et symboles|Win + ;
Windows|projeter l’écran|Win + P
Windows|centre de notifications|Win + N
Windows|réglages rapides|Win + A
Windows|ouvrir le menu avancé|Win + X
Windows|ancrer la fenêtre à gauche|Win + ←
Windows|agrandir la fenêtre|Win + ↑
Windows|changer d’écran la fenêtre|Win + Maj + →
Windows|vue des tâches|Win + Tab
Windows|nouveau bureau virtuel|Win + Ctrl + D
Windows|fermer le bureau virtuel|Win + Ctrl + F4
Windows|changer de bureau virtuel|Win + Ctrl + →
Windows|dicter du texte|Win + H
Windows|agrandir avec la loupe|Win + +
Windows|quitter la loupe|Win + Échap
Windows|options d’accessibilité|Win + U
Windows|appareils sans fil|Win + K
Windows|propriétés du système|Win + Pause
Windows|première application épinglée|Win + 1
Windows|disposition des fenêtres|Win + Z
Windows|widgets|Win + W
Windows|barre de jeu|Win + G
Windows|redémarrer le pilote graphique|Win + Ctrl + Maj + B
Windows|enregistrer une capture entière|Win + Impr. écran
Windows|gestionnaire des tâches|Ctrl + Maj + Échap
Windows|écran de sécurité (verrouiller, mot de passe…)|Ctrl + Alt + Suppr
Windows|fermer la fenêtre|Alt + F4
Windows|changer de fenêtre|Alt + Tab
Windows|renommer un fichier|F2
Windows|actualiser la fenêtre|F5
Windows|propriétés d’un fichier|Alt + Entrée
Windows|supprimer sans corbeille|Maj + Suppr
Windows|créer un dossier|Ctrl + Maj + N
Windows|remonter au dossier parent|Alt + ↑
Mac|copier|Cmd + C
Mac|coller|Cmd + V
Mac|annuler|Cmd + Z
Mac|rétablir|Cmd + Maj + Z
Mac|chercher avec Spotlight|Cmd + Espace
Mac|changer d’application|Cmd + Tab
Mac|quitter une application|Cmd + Q
Mac|fermer la fenêtre|Cmd + W
Mac|masquer l’application|Cmd + H
Mac|réduire dans le Dock|Cmd + M
Mac|forcer à quitter|Cmd + Option + Échap
Mac|verrouiller l’écran|Ctrl + Cmd + Q
Mac|capturer tout l’écran|Cmd + Maj + 3
Mac|capturer une zone|Cmd + Maj + 4
Mac|outils de capture|Cmd + Maj + 5
Mac|ouvrir les réglages de l’application|Cmd + ,
Mac|aperçu rapide d’un fichier|Espace
Mac|informations sur un fichier|Cmd + I
Mac|dupliquer un fichier|Cmd + D
Mac|mettre à la corbeille|Cmd + Suppr
Mac|vider la corbeille|Cmd + Maj + Suppr
Mac|nouveau dossier|Cmd + Maj + N
Mac|aller à un dossier|Cmd + Maj + G
Mac|afficher les fichiers cachés|Cmd + Maj + .
Mac|dossier Applications|Cmd + Maj + A
Mac|dossier Téléchargements|Cmd + Option + L
Mac|remonter au dossier parent|Cmd + ↑
Mac|se connecter à un serveur|Cmd + K
Mac|Mission Control|Ctrl + ↑
Mac|émojis et symboles|Ctrl + Cmd + Espace
Mac|plein écran|Ctrl + Cmd + F
Mac|coller sans mise en forme|Cmd + Option + Maj + V
Mac|fermer la session|Cmd + Maj + Q
Excel|aller en A1|Ctrl + Début
Excel|dernière cellule utilisée|Ctrl + Fin
Excel|modifier la cellule|F2
Excel|figer une référence|F4
Excel|somme automatique|Alt + =
Excel|insérer la date du jour|Ctrl + ;
Excel|insérer l’heure|Ctrl + :
Excel|ouvrir le format de cellule|Ctrl + 1
Excel|créer un tableau|Ctrl + L
Excel|activer le filtre|Ctrl + Maj + L
Excel|sélectionner la colonne|Ctrl + Espace
Excel|sélectionner la ligne|Maj + Espace
Excel|ajouter une ligne ou une cellule|Ctrl + +
Excel|supprimer une ligne ou une cellule|Ctrl + -
Excel|retour à la ligne dans la cellule|Alt + Entrée
Excel|mettre en pourcentage|Ctrl + Maj + %
Excel|sélectionner jusqu’en bas|Ctrl + Maj + ↓
Excel|remplissage instantané|Ctrl + E
Excel|feuille suivante|Ctrl + Page suiv.
Excel|feuille précédente|Ctrl + Page préc.
Excel|nouvelle feuille|Maj + F11
Excel|recalculer|F9
Excel|assistant de fonction|Maj + F3
Excel|aller à une cellule|F5
Excel|créer un graphique|Alt + F1
Excel|graphique sur une feuille|F11
Excel|masquer la ligne|Ctrl + 9
Excel|masquer la colonne|Ctrl + 0
Excel|collage spécial|Ctrl + Alt + V
Word|mettre en gras|Ctrl + G
Word|mettre en italique|Ctrl + I
Word|souligner|Ctrl + U
Word|centrer|Ctrl + E
Word|justifier|Ctrl + J
Word|saut de page|Ctrl + Entrée
Word|espace insécable|Ctrl + Maj + Espace
Word|rechercher|Ctrl + F
Word|remplacer|Ctrl + H
Word|tout sélectionner|Ctrl + A
Word|aller à une page|F5
Word|changer la casse|Maj + F3
Word|insérer un lien|Ctrl + K
Word|style Titre 1|Ctrl + Alt + 1
Word|style Titre 2|Ctrl + Alt + 2
Word|caractères invisibles|Ctrl + Maj + 8
Word|ajouter un commentaire|Ctrl + Alt + M
Word|insérer le symbole ©|Ctrl + Alt + C
Word|répéter la dernière action|F4
Word|vérifier l’orthographe|F7
Word|enregistrer sous|F12
Word|mettre à jour un champ|F9
Word|retirer la mise en forme|Ctrl + Espace
Word|agrandir la police|Ctrl + Maj + >
Navigateur|nouvel onglet|Ctrl + T
Navigateur|rouvrir l’onglet fermé|Ctrl + Maj + T
Navigateur|fermer l’onglet|Ctrl + W
Navigateur|onglet suivant|Ctrl + Tab
Navigateur|onglet précédent|Ctrl + Maj + Tab
Navigateur|premier onglet|Ctrl + 1
Navigateur|dernier onglet|Ctrl + 9
Navigateur|fenêtre privée de Chrome|Ctrl + Maj + N
Navigateur|fenêtre privée de Firefox|Ctrl + Maj + P
Navigateur|barre d’adresse|Ctrl + L
Navigateur|recharger normalement la page|F5
Navigateur|recharger sans le cache|Ctrl + F5
Navigateur|historique|Ctrl + H
Navigateur|téléchargements|Ctrl + J
Navigateur|ajouter un favori|Ctrl + D
Navigateur|barre de favoris|Ctrl + Maj + B
Navigateur|effacer les données|Ctrl + Maj + Suppr
Navigateur|zoom normal|Ctrl + 0
Navigateur|plein écran|F11
Navigateur|outils de développement|F12
Navigateur|code source|Ctrl + U
Navigateur|imprimer|Ctrl + P
Navigateur|page précédente|Alt + ←
Navigateur|descendre d’un écran|Espace
Navigateur|haut de la page|Début
Outlook|nouveau message|Ctrl + N
Outlook|répondre|Ctrl + R
Outlook|répondre à tous|Ctrl + Maj + R
Outlook|transférer|Ctrl + F
Outlook|envoyer|Ctrl + Entrée
Outlook|aller au courrier|Ctrl + 1
Outlook|aller au calendrier|Ctrl + 2
Outlook|aller aux contacts|Ctrl + 3
Outlook|aller aux tâches|Ctrl + 4
Outlook|nouveau rendez-vous|Ctrl + Maj + A
Outlook|nouveau contact|Ctrl + Maj + C
Outlook|marquer comme lu|Ctrl + Q
Outlook|marquer comme non lu|Ctrl + U
Outlook|ranger dans un dossier|Ctrl + Maj + V
Outlook|envoyer et recevoir|F9
Teams|couper ou activer le micro|Ctrl + Maj + M
Teams|couper ou activer la caméra|Ctrl + Maj + O
Teams|lever la main|Ctrl + Maj + K
Teams|partager l’écran|Ctrl + Maj + E
Teams|quitter la réunion|Ctrl + Maj + H
Teams|rechercher|Ctrl + E
Teams|afficher la liste des raccourcis|Ctrl + .
Teams|parler micro coupé|Maintenir Ctrl + Espace
Linux|interrompre|Ctrl + C
Linux|fin de saisie|Ctrl + D
Linux|mettre en pause un programme|Ctrl + Z
Linux|effacer l’écran|Ctrl + L
Linux|chercher dans l’historique|Ctrl + R
Linux|début de ligne|Ctrl + A
Linux|fin de ligne|Ctrl + E
Linux|effacer jusqu’au début|Ctrl + U
Linux|effacer jusqu’à la fin|Ctrl + K
Linux|effacer le mot précédent|Ctrl + W
PowerPoint|lancer depuis le début|F5
PowerPoint|lancer depuis la diapositive|Maj + F5
PowerPoint|nouvelle diapositive|Ctrl + M
PowerPoint|écran noir pendant la présentation|. (point)
PowerPoint|écran blanc pendant la présentation|, (virgule)
PowerPoint|dupliquer l’objet|Ctrl + D
PowerPoint|pointeur laser|Ctrl + L
PowerPoint|quitter le diaporama|Échap
Texte|tout sélectionner|Ctrl + A
Texte|couper|Ctrl + X
Texte|annuler|Ctrl + Z
Texte|rétablir|Ctrl + Y
Texte|mot suivant|Ctrl + →
Texte|sélectionner le mot suivant|Ctrl + Maj + →`;
  const SIGLES = `
ACL|Access Control List|La liste de qui a droit à quoi
AES|Advanced Encryption Standard|Le chiffrement le plus utilisé au monde
AP|Access Point|La borne qui diffuse le Wi-Fi
APIPA|Automatic Private IP Addressing|L’adresse en 169.254, prise faute de serveur
ARM|Advanced RISC Machine|La famille de processeurs des téléphones
ARP|Address Resolution Protocol|Retrouve l’adresse physique derrière une adresse IP
ASCII|American Standard Code for Information Interchange|Un vieux code de 128 caractères, sans accents
BGP|Border Gateway Protocol|Le routage entre les grands réseaux d’Internet
BIOS|Basic Input/Output System|L’ancien programme de démarrage de la carte mère
BSOD|Blue Screen of Death|L’écran bleu de Windows
CA|Certificate Authority|L’organisme qui signe les certificats
CAPTCHA|Completely Automated Public Turing test to tell Computers and Humans Apart|Le test qui vérifie que vous êtes humain
CDN|Content Delivery Network|Des copies d’un site, au plus près des visiteurs
CERT|Computer Emergency Response Team|L’équipe qui répond aux attaques informatiques
CIDR|Classless Inter-Domain Routing|L’écriture d’un réseau avec une barre, comme /24
CLI|Command Line Interface|Une interface où l’on tape des commandes
CMDB|Configuration Management Database|L’inventaire du parc, avec les liens entre les éléments
CMOS|Complementary Metal-Oxide-Semiconductor|La mémoire des réglages de la carte mère
CMS|Content Management System|Un outil pour gérer un site sans coder
CNAME|Canonical Name|Un nom qui renvoie vers un autre, dans le DNS
CORS|Cross-Origin Resource Sharing|Les règles d’échange entre deux sites web
CPU|Central Processing Unit|Le processeur
CRM|Customer Relationship Management|Le logiciel de suivi des clients
CRUD|Create, Read, Update, Delete|Les quatre actions de base sur des données
CSS|Cascading Style Sheets|Le langage de l’apparence d’une page web
CVE|Common Vulnerabilities and Exposures|Le numéro public d’une faille
CVSS|Common Vulnerability Scoring System|La note de gravité d’une faille, sur 10
DAS|Direct Attached Storage|Un stockage branché directement à la machine
DDR|Double Data Rate|La famille des barrettes de mémoire
DLP|Data Loss Prevention|Empêche les données sensibles de sortir
DN|Distinguished Name|Le chemin complet d’un objet dans l’annuaire
DOM|Document Object Model|La page web vue comme un arbre d’éléments
DPI|Dots Per Inch|La finesse d’une impression
DSL|Digital Subscriber Line|Internet par la ligne téléphonique en cuivre
EFS|Encrypting File System|Le chiffrement fichier par fichier de Windows
EOL|End of Life|Un produit qui n’est plus suivi
ERP|Enterprise Resource Planning|Le logiciel qui gère toute l’entreprise
ESD|Electrostatic Discharge|La petite décharge qui abîme un composant
ESXi|Elastic Sky X integrated|L’hyperviseur de VMware
FAQ|Frequently Asked Questions|Les questions les plus posées
FAT|File Allocation Table|Un ancien format de disque, limité à 4 Go par fichier
FQDN|Fully Qualified Domain Name|Le nom complet d’une machine sur le réseau
FTP|File Transfer Protocol|Un vieux transfert de fichiers, non chiffré
FTTH|Fiber To The Home|La fibre jusqu’au logement
GIF|Graphics Interchange Format|L’image qui s’anime en boucle
GPT|GUID Partition Table|Le découpage moderne d’un disque
GPU|Graphics Processing Unit|Le processeur graphique
GUI|Graphical User Interface|Une interface avec des fenêtres et des boutons
HDD|Hard Disk Drive|Un disque avec des plateaux qui tournent
HDMI|High-Definition Multimedia Interface|Le câble qui porte l’image et le son
HIDS|Host-based Intrusion Detection System|Surveille les intrusions sur une seule machine
HTML|HyperText Markup Language|Le langage de structure d’une page web
HTTP|HyperText Transfer Protocol|Le langage entre le navigateur et le site
I/O|Input/Output|Les entrées et les sorties de données
IAM|Identity and Access Management|La gestion des identités et de leurs droits
ICMP|Internet Control Message Protocol|Le protocole qu’utilise la commande ping
IDE|Integrated Development Environment|Le logiciel pour écrire du code
IDS|Intrusion Detection System|Repère une intrusion et prévient
IEEE|Institute of Electrical and Electronics Engineers|L’organisme des normes Ethernet et Wi-Fi
IETF|Internet Engineering Task Force|Le groupe qui rédige les normes d’Internet
IGMP|Internet Group Management Protocol|Gère les abonnés d’une diffusion de groupe
IIS|Internet Information Services|Le serveur web de Microsoft
IMAP|Internet Message Access Protocol|Lit les e-mails en les laissant sur le serveur
IMEI|International Mobile Equipment Identity|Le numéro unique d’un téléphone
IOPS|Input/Output Operations Per Second|Le nombre d’opérations d’un disque par seconde
IoT|Internet of Things|Les objets connectés
IPS|Intrusion Prevention System|Repère une intrusion et la bloque
IPsec|Internet Protocol Security|Le chiffrement qui relie souvent deux sites
ISO|International Organization for Standardization|L’organisation des normes internationales
ISP|Internet Service Provider|Le fournisseur d’accès à Internet
ITSM|IT Service Management|L’organisation des services informatiques
JPEG|Joint Photographic Experts Group|Le format de photo le plus courant
JSON|JavaScript Object Notation|Un format texte pour échanger des données
JWT|JSON Web Token|Un jeton signé qui prouve une connexion
KB|Knowledge Base|La base de connaissances
KMS|Key Management Service|Active Windows et Office dans un grand réseau
KPI|Key Performance Indicator|Un chiffre clé que l’on suit
KVM|Keyboard, Video, Mouse|Un seul clavier et un seul écran pour plusieurs PC
L2TP|Layer 2 Tunneling Protocol|Un tunnel VPN, à marier avec un chiffrement
LACP|Link Aggregation Control Protocol|Réunit plusieurs câbles en un seul lien
LAPS|Local Administrator Password Solution|Un mot de passe administrateur différent par poste
LCD|Liquid Crystal Display|L’écran à cristaux liquides
LED|Light-Emitting Diode|La petite lumière d’un voyant
LLDP|Link Layer Discovery Protocol|Dit sur quelle prise du commutateur on est branché
LTE|Long Term Evolution|Le nom technique de la 4G
LTS|Long Term Support|Une version suivie pendant plusieurs années
LUN|Logical Unit Number|Un morceau de stockage présenté à un serveur
MAC|Media Access Control|L’adresse physique d’une carte réseau
MAN|Metropolitan Area Network|Un réseau à l’échelle d’une ville
MBR|Master Boot Record|L’ancien découpage d’un disque, limité à 2 To
MIB|Management Information Base|Le dictionnaire de tout ce qui se supervise
MIME|Multipurpose Internet Mail Extensions|Ce qui permet d’envoyer des pièces jointes
MITM|Man In The Middle|L’attaquant placé entre deux personnes
MPLS|Multiprotocol Label Switching|Le réseau d’un opérateur qui relie plusieurs sites
MSI|Microsoft Installer|Le paquet d’installation de Windows
MSP|Managed Service Provider|Le prestataire qui gère l’informatique des autres
MTBF|Mean Time Between Failures|Le temps moyen entre deux pannes
MTTR|Mean Time To Repair|Le temps moyen pour réparer
MTU|Maximum Transmission Unit|La taille maximale d’un paquet
MX|Mail Exchanger|L’entrée DNS qui dit où livrer les e-mails
NAC|Network Access Control|Contrôle un appareil avant de le laisser entrer
NAS|Network Attached Storage|Le boîtier de stockage branché au réseau
NAT|Network Address Translation|Partage une adresse publique entre plusieurs postes
NDA|Non-Disclosure Agreement|L’accord de confidentialité
NFC|Near Field Communication|Le sans-contact, à quelques centimètres
NFS|Network File System|Le partage de fichiers du monde Linux
NIC|Network Interface Card|La carte réseau
NIST|National Institute of Standards and Technology|L’organisme américain des normes
NTFS|New Technology File System|Le format de disque habituel de Windows
NTP|Network Time Protocol|Met toutes les horloges à l’heure
OCR|Optical Character Recognition|Transforme l’image d’un texte en vrai texte
OEM|Original Equipment Manufacturer|Le constructeur : sa licence Windows reste liée au PC
OLED|Organic Light-Emitting Diode|L’écran dont chaque point s’éclaire seul
OS|Operating System|Windows, macOS ou Linux
OSI|Open Systems Interconnection|Le modèle du réseau en sept couches
OSPF|Open Shortest Path First|Le routage par le chemin le plus court
OTP|One-Time Password|Un code qui ne sert qu’une fois
P2P|Peer to Peer|Des machines qui échangent sans serveur central
PaaS|Platform as a Service|Un hébergement prêt à recevoir une application
PAT|Port Address Translation|Distingue les postes par leur numéro de port
PCI|Peripheral Component Interconnect|L’emplacement des cartes dans un PC
PDF|Portable Document Format|Le document qui reste identique partout
PDU|Power Distribution Unit|La multiprise d’une baie de serveurs
PGP|Pretty Good Privacy|Un chiffrement d’e-mails et de fichiers
PID|Process Identifier|Le numéro d’un programme en cours
PIN|Personal Identification Number|Le code court qui déverrouille un appareil
PKI|Public Key Infrastructure|Tout ce qui crée et gère les certificats
PNG|Portable Network Graphics|L’image nette, avec transparence
POC|Proof Of Concept|L’essai qui montre que c’est possible
POP|Post Office Protocol|Télécharge les e-mails sur un seul appareil
POST|Power-On Self-Test|Le contrôle du matériel à l’allumage
PSU|Power Supply Unit|Le bloc d’alimentation
PXE|Preboot Execution Environment|Le démarrage d’un PC depuis le réseau
QR|Quick Response|Le code carré à scanner
RADIUS|Remote Authentication Dial-In User Service|Vérifie les comptes pour le Wi-Fi et le VPN
RAID|Redundant Array of Independent Disks|Plusieurs disques réunis pour tolérer une panne
RBAC|Role-Based Access Control|Des droits donnés selon le rôle
RCA|Root Cause Analysis|La recherche de la vraie cause
RDP|Remote Desktop Protocol|Le Bureau à distance de Windows
REST|Representational State Transfer|Le style le plus courant pour relier deux logiciels web
RFC|Request For Comments|Les textes publics qui définissent Internet
RFID|Radio Frequency Identification|La puce d’un badge, lue sans contact
RIP|Routing Information Protocol|Un très ancien protocole de routage
RJ45|Registered Jack 45|La prise du câble réseau
RMM|Remote Monitoring and Management|Surveiller et gérer un parc à distance
ROM|Read-Only Memory|Une mémoire faite pour être lue, pas modifiée
RSA|Rivest, Shamir, Adleman|Un chiffrement à deux clés, au nom de ses inventeurs
RSAT|Remote Server Administration Tools|Les consoles de serveur, sur son propre poste
RSS|Really Simple Syndication|Le flux qui annonce les nouveaux articles
SAN|Storage Area Network|Un réseau réservé au stockage
SAS|Serial Attached SCSI|La liaison des disques de serveur
SATA|Serial Advanced Technology Attachment|La liaison des disques de PC
SDK|Software Development Kit|La boîte à outils du développeur
SDN|Software-Defined Networking|Un réseau piloté par logiciel
SEO|Search Engine Optimization|L’art d’être bien placé dans les moteurs de recherche
SFTP|SSH File Transfer Protocol|Le transfert de fichiers chiffré
SHA|Secure Hash Algorithm|L’empreinte qui prouve qu’un fichier est intact
SIM|Subscriber Identity Module|La carte de l’abonné mobile
SIP|Session Initiation Protocol|Établit les appels de la téléphonie par Internet
SLA|Service Level Agreement|L’engagement sur les délais
SMB|Server Message Block|Le partage de fichiers de Windows
SMTP|Simple Mail Transfer Protocol|L’envoi des e-mails
SOAP|Simple Object Access Protocol|Un échange entre logiciels, écrit en XML
SoC|System on a Chip|Tout l’ordinateur dans une seule puce
SOP|Standard Operating Procedure|La procédure écrite à suivre
SPOF|Single Point Of Failure|L’élément dont la panne arrête tout
SQL|Structured Query Language|Le langage des bases de données
SSH|Secure Shell|Une ligne de commande à distance, chiffrée
SSL|Secure Sockets Layer|L’ancien chiffrement des sites, abandonné
SSO|Single Sign-On|Une seule connexion pour tous les outils
SSPR|Self-Service Password Reset|Changer seul son mot de passe oublié
STP|Spanning Tree Protocol|Évite les boucles entre commutateurs
SVG|Scalable Vector Graphics|L’image qui s’agrandit sans devenir floue
TCP|Transmission Control Protocol|Le transport qui vérifie que tout arrive
TFTP|Trivial File Transfer Protocol|Un transfert minimal, utile au démarrage par le réseau
TLD|Top-Level Domain|La fin d’une adresse, comme .fr
TLS|Transport Layer Security|Le chiffrement derrière le cadenas du navigateur
TTL|Time To Live|La durée de vie d’une réponse DNS ou d’un paquet
UAC|User Account Control|La fenêtre « Voulez-vous autoriser cette application… »
UEFI|Unified Extensible Firmware Interface|Le programme de démarrage des PC récents
UPS|Uninterruptible Power Supply|L’onduleur
URL|Uniform Resource Locator|L’adresse d’une page web
USB|Universal Serial Bus|La prise des clés, des claviers et des souris
UTF-8|Unicode Transformation Format, 8 bits|L’encodage qui accepte toutes les langues
UTM|Unified Threat Management|Un boîtier de sécurité tout-en-un
UUID|Universally Unique Identifier|Un identifiant unique au monde
VGA|Video Graphics Array|L’ancienne prise bleue des écrans
VoIP|Voice over Internet Protocol|Le téléphone par Internet
VPS|Virtual Private Server|Un serveur virtuel loué
W3C|World Wide Web Consortium|L’organisme des normes du Web
WAF|Web Application Firewall|Le pare-feu d’un site web
WAN|Wide Area Network|Un réseau étendu, entre plusieurs villes
WDS|Windows Deployment Services|Le serveur Windows qui installe les postes à distance
WEP|Wired Equivalent Privacy|L’ancienne protection du Wi-Fi, cassée depuis longtemps
WLAN|Wireless Local Area Network|Un réseau local sans fil
WMI|Windows Management Instrumentation|Ce qui permet d’interroger Windows à distance
WPA|Wi-Fi Protected Access|La protection actuelle du Wi-Fi
WSUS|Windows Server Update Services|Le serveur qui distribue les mises à jour de Windows
WWW|World Wide Web|L’ensemble des pages reliées entre elles
XSS|Cross-Site Scripting|Un script pirate glissé dans une page`;
  const DATES = `
1642|Blaise Pascal invente sa machine à calculer
1804|Jacquard met au point son métier à tisser à cartes perforées
1843|Ada Lovelace publie ses notes sur la machine analytique
1854|George Boole publie son algèbre de la logique
1876|Alexander Graham Bell dépose le brevet du téléphone
1890|Les cartes perforées servent au recensement américain
1936|Alan Turing décrit sa machine universelle
1945|John von Neumann décrit l’ordinateur à programme enregistré
1946|L’ENIAC est présenté au public
1947|Le transistor naît aux laboratoires Bell
1948|Claude Shannon publie sa théorie de l’information
1949|L’EDSAC lance son premier programme à Cambridge
1950|Alan Turing propose son test
1951|Le premier UNIVAC I est livré au recensement américain
1953|IBM inaugure son ordinateur 701
1955|Le mot français « ordinateur » est proposé
1956|IBM livre le premier disque dur, le 350
1957|Le langage Fortran est livré
1958|Jack Kilby montre un circuit intégré
1959|Le langage COBOL est conçu
1960|Digital livre son premier PDP-1
1961|Le MIT montre le partage de temps CTSS
1962|Le jeu Spacewar! naît au MIT
1963|La norme ASCII est publiée
1964|IBM annonce le System/360
1965|Gordon Moore énonce sa loi
1966|Le programme de conversation ELIZA est publié
1967|IBM commence à mettre au point la disquette
1968|Douglas Engelbart montre la souris au public
1969|Premier message envoyé sur ARPANET
1970|Edgar Codd publie le modèle relationnel
1971|Intel sort le microprocesseur 4004
1971|Le premier e-mail entre deux ordinateurs est envoyé
1972|Atari sort le jeu Pong
1972|Le langage C apparaît
1973|Le Micral N français est commercialisé
1973|Ethernet est inventé chez Xerox
1974|Vint Cerf et Bob Kahn publient leur article sur TCP
1975|Bill Gates et Paul Allen créent Microsoft
1976|Steve Jobs, Steve Wozniak et Ronald Wayne créent Apple
1977|L’Apple II est présenté
1978|La loi Informatique et Libertés est votée en France
1979|VisiCalc, premier tableur à succès, sort
1980|Pac-Man arrive dans les salles
1981|IBM lance son PC
1982|Le disque compact est commercialisé au Japon
1983|ARPANET passe à TCP/IP
1984|Apple lance le Macintosh
1985|Windows 1.0 sort
1986|Premier virus connu sur PC, Brain
1987|Le format GIF est créé
1988|Le ver Morris se répand sur Internet
1989|Tim Berners-Lee propose le Web au CERN
1990|Microsoft lance la suite Office pour Windows
1991|Linus Torvalds annonce Linux
1991|Le langage Python est publié
1992|Le premier SMS est envoyé
1993|Le CERN met le Web dans le domaine public
1994|Le navigateur Netscape sort
1995|Le langage JavaScript apparaît
1995|Windows 95 sort
1995|Java est présenté
1996|La norme USB 1.0 est publiée
1997|La première norme Wi-Fi, 802.11, est adoptée
1998|Larry Page et Sergey Brin créent Google
1998|Windows 98 sort
1999|Le premier BlackBerry est lancé
2000|Le monde entier surveille le passage à une année en « 00 »
2001|Wikipédia est lancée
2001|Windows XP sort
2002|Le navigateur Mozilla 1.0 sort
2003|Le ver Blaster touche Windows
2004|Mozilla Firefox 1.0 sort
2004|Facebook est lancé
2005|YouTube est créé
2005|Git est créé
2006|Amazon lance son stockage en ligne S3
2007|Apple lance l’iPhone
2008|Le premier téléphone Android est vendu
2008|GitHub ouvre au public
2008|Google Chrome sort
2009|Windows 7 sort
2009|Le réseau Bitcoin démarre
2010|Apple lance l’iPad
2011|Microsoft lance Office 365
2012|Le premier Raspberry Pi est vendu
2013|Docker est présenté
2013|Azure Active Directory est ouvert à tous
2014|La faille Heartbleed est révélée
2015|Windows 10 sort
2016|Let’s Encrypt sort de sa phase de test
2017|Le rançongiciel WannaCry se répand
2018|Le RGPD entre en application
2019|Windows Terminal est annoncé
2020|Le télétravail et la visioconférence explosent avec le confinement
2021|Windows 11 sort
2022|Microsoft arrête Internet Explorer 11 sur Windows 10
2023|Le support étendu de Windows Server 2012 se termine
2024|Une mise à jour CrowdStrike bloque des millions de PC
2025|Le support gratuit de Windows 10 se termine`;

  /* ---------- 37 calculs : [titre, description, champs, formule] ---------- */
  const N = 'number', G = (a, b = '') => `<b>${a}</b>\n${b}`, dansJours = n => { const d = new Date(Date.now() + n * 864e5); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); };
  const hms = s => { const m = Math.round(s / 60); return s >= 172800 ? `${nb(s / 86400)} jours` : m >= 60 ? `${m / 60 | 0} h${m % 60 ? ` ${m % 60} min` : ''}` : s >= 60 ? `${s / 60 | 0} min ${Math.round(s % 60)} s` : `${nb(s)} s`; };
  const I = ['Une personne', 'Un service', 'Tout le site'], U = ['Peut attendre', 'Gêne le travail', 'Travail arrêté'];
  const CALCULS = [
    ['Priorité d’un ticket', 'L’impact et l’urgence donnent la priorité.', [['Impact', I], ['Urgence', U]], (a, b) => { const i = I.indexOf(a) + U.indexOf(b); return G(['P4', 'P4', 'P3', 'P2', 'P1'][i], ['À planifier.', 'À planifier.', 'Dans la journée.', 'Dans l’heure.', 'Tout de suite.'][i]); }],
    ['Combien de techniciens ?', 'Le nombre de postes et le ratio choisi.', [['Postes', 600, N], ['Postes par technicien', 150, N]], (a, b) => G(plur(Math.ceil(a / b), 'technicien'), 'Un ratio à adapter aux horaires et au nombre de sites.')],
    ['Tickets par jour', 'Le volume du mois, ramené à une personne.', [['Tickets par mois', 420, N], ['Techniciens', 3, N], ['Jours ouvrés', 21, N]], (a, b, c) => G(`${nb(a / b / c)} par personne et par jour`, 'Une moyenne simple, sans compter les congés.')],
    ['Résolution au premier contact', 'La part des tickets réglés tout de suite.', [['Tickets reçus', 200, N], ['Réglés au premier contact', 142, N]], (a, b) => b > a ? 'Pas plus de tickets réglés que de tickets reçus.' : G(`${nb(b / a * 100)} %`, 'À lire avec la satisfaction, jamais seul.')],
    ['Temps moyen de résolution', 'Les heures passées, divisées par les tickets.', [['Heures', 96, N], ['Tickets', 64, N]], (a, b) => G(hms(a / b * 3600), 'Quelques tickets très longs suffisent à fausser une moyenne.')],
    ['Téléchargement', 'La durée selon la connexion.', [['Taille (Mo)', 700, N], ['Débit (Mb/s)', 20, N]], (a, b) => G(hms(a * 8 / b), 'Au mieux : le Wi-Fi et les voisins ralentissent un peu.')],
    ['Mb/s ou Mo/s ?', 'Huit bits font un octet.', [['Débit (Mb/s)', 300, N]], a => G(`${nb(a / 8)} Mo/s`, 'Le fournisseur annonce des mégabits, le téléchargement affiche des mégaoctets.')],
    ['Envoi d’une vidéo', 'C’est le débit montant qui compte.', [['Taille (Go)', 4, N], ['Débit montant (Mb/s)', 10, N]], (a, b) => G(hms(a * 8000 / b), 'En ADSL, le débit montant est souvent dix fois plus faible.')],
    ['Bande passante d’une réunion', 'Les personnes en vidéo sur un même site.', [['Personnes en vidéo', 12, N], ['Mb/s par personne', 2.5, N]], (a, b) => G(`${nb(a * b)} Mb/s`, 'Dans chaque sens, avec une marge à ajouter.')],
    ['Bornes Wi-Fi nécessaires', 'Selon le nombre d’appareils.', [['Appareils', 180, N], ['Appareils par borne', 30, N]], (a, b) => G(plur(Math.ceil(a / b), 'borne'), 'Murs et étages comptent aussi : une étude sur place reste nécessaire.')],
    ['Ports de commutateur', 'Les prises utiles, avec une marge.', [['Appareils', 62, N], ['Marge (%)', 20, N], ['Ports par commutateur', [24, 48]]], (a, b, c) => { const p = Math.ceil(a * (1 + b / 100)); return G(plur(Math.ceil(p / c), 'commutateur'), `${p} ports nécessaires avec la marge.`); }],
    ['Budget PoE', 'La puissance pour les bornes et les téléphones.', [['Bornes', 6, N], ['Watts par borne', 20, N], ['Téléphones', 15, N], ['Watts par téléphone', 6, N]], (a, b, c, d) => G(`${nb(a * b + c * d, 0)} W`, 'À comparer au budget PoE du commutateur.')],
    ['Longueur de câble', 'La distance, les montées et une marge.', [['Distance au sol (m)', 28, N], ['Montées et descentes (m)', 5, N], ['Marge (%)', 10, N]], (a, b, c) => { const m = (a + b) * (1 + c / 100); return G(`${nb(m)} m`, m > 90 ? 'Attention : 90 m au maximum entre la baie et la prise murale.' : 'Sous les 90 m permis entre la baie et la prise murale.'); }],
    ['Appareils dans un réseau', 'Le masque donne la place.', [['Masque /', 26, N]], a => a < 1 || a > 30 || a % 1 ? 'Un nombre entier, entre 1 et 30.' : G(nb(2 ** (32 - a) - 2, 0), 'Adresses utilisables.')],
    ['Quel masque choisir ?', 'À partir du nombre d’appareils.', [['Appareils', 100, N]], a => { if (a < 1 || a > 16e6) return 'Entre 1 et 16 millions d’appareils.'; const b = Math.ceil(Math.log2(a + 2)); return G(`/${32 - b}`, `${nb(2 ** b - 2, 0)} adresses utilisables. Pensez à la croissance.`); }],
    ['Découper un réseau', 'Combien de sous-réseaux obtenir.', [['Masque de départ /', 24, N], ['Nouveau masque /', 27, N]], (a, b) => b < a || a < 1 || b > 30 || a % 1 || b % 1 ? 'Le nouveau masque doit être plus grand, et au plus 30.' : G(plur(2 ** (b - a), 'sous-réseau').replace(/s$/, 'x'), `${plur(2 ** (32 - b) - 2, 'appareil')} dans chacun.`)],
    ['Durée d’un bail DHCP', 'Quand un poste demande à garder son adresse.', [['Bail (heures)', 24, N]], a => G(`Au bout de ${hms(a * 1800)}`, `Premier essai à la moitié du bail. Sans réponse, second essai au bout de ${hms(a * 3150)}.`)],
    ['Taille d’une sauvegarde complète', 'Les données et la compression.', [['Données (To)', 6, N], ['Gain de la compression (%)', 30, N]], (a, b) => b > 99 ? 'Un gain de moins de 100 %.' : G(`${nb(a * (1 - b / 100))} To`, 'Photos et vidéos se compressent très peu.')],
    ['Fenêtre de sauvegarde', 'Finira-t-elle avant le matin ?', [['Données (Go)', 900, N], ['Vitesse (Mo/s)', 60, N], ['Heures disponibles', 8, N]], (a, b, c) => { const h = a * 1000 / b / 3600; return G(h <= c ? 'Oui' : 'Non', `Durée estimée : ${hms(h * 3600)}.`); }],
    ['Croissance du stockage', 'Quand le disque sera plein.', [['Libre (Go)', 400, N], ['Croissance par mois (Go)', 35, N]], (a, b) => G(`${nb(a / b)} mois`, 'On commande avant, pas après.')],
    ['Boîtes aux lettres', 'Le stockage de la messagerie.', [['Personnes', 250, N], ['Go par boîte', 12, N]], (a, b) => G(`${nb(a * b / 1000)} To`, 'À comparer au quota de chaque licence.')],
    ['Autonomie d’un onduleur', 'La batterie, le rendement et la charge.', [['Batterie (Wh)', 432, N], ['Charge (W)', 300, N], ['Rendement (%)', 85, N]], (a, b, c) => G(hms(a * c / 100 / b * 3600), 'Un ordre de grandeur : une batterie âgée tient bien moins.')],
    ['Watts et volts-ampères', 'La taille d’un onduleur.', [['Charge (W)', 600, N], ['Facteur de puissance', .8, N]], (a, b) => b > 1 ? 'Le facteur de puissance va jusqu’à 1.' : G(`${nb(a / b, 0)} VA`, 'On prend le modèle au-dessus.')],
    ['Usure d’une batterie', 'Sa capacité d’origine et celle d’aujourd’hui.', [['Origine (mWh)', 57000, N], ['Aujourd’hui (mWh)', 41000, N]], (a, b) => G(`${nb(b / a * 100, 0)} % de la capacité`, `${b / a < .7 ? 'Remplacement à prévoir.' : 'Encore correcte.'} Les deux valeurs sont dans le rapport de powercfg /batteryreport.`)],
    ['Autonomie d’un portable', 'La capacité et la consommation.', [['Batterie (Wh)', 57, N], ['Consommation (W)', 9, N]], (a, b) => G(hms(a / b * 3600), 'La luminosité et la vidéo changent tout.')],
    ['Coût électrique d’un parc', 'Des postes laissés allumés la nuit.', [['Postes', 200, N], ['Watts', 30, N], ['Heures par jour', 14, N], ['Prix du kWh (€)', .2, N]], (a, b, c, d) => G(`${nb(a * b * c / 1000 * d * 365, 0)} € par an`, 'Le prix du kWh dépend du contrat.')],
    ['Fin de vie d’un poste', 'L’année d’achat et la durée prévue.', [['Année d’achat', new Date().getFullYear() - 4, N], ['Durée (ans)', 5, N]], (a, b) => { const n = a + b - new Date().getFullYear(); return G(String(a + b), n <= 0 ? 'À remplacer ou à prolonger.' : `Encore ${plur(n, 'an')}.`); }],
    ['Postes à renouveler par an', 'Lisser le budget sur la durée de vie.', [['Postes', 480, N], ['Durée de vie (ans)', 5, N], ['Prix (€)', 850, N]], (a, b, c) => G(plur(Math.ceil(a / b), 'poste'), `${nb(Math.ceil(a / b) * c, 0)} € par an.`)],
    ['Licences à commander', 'Les personnes, les licences déjà là et une marge.', [['Personnes', 230, N], ['Déjà achetées', 200, N], ['Marge (%)', 5, N]], (a, b, c) => { const n = Math.max(0, Math.ceil(a * (1 + c / 100) - 1e-9) - b); return G(n ? plur(n, 'licence') : 'Aucune', n ? 'À ajouter à celles déjà achetées.' : 'Vous en avez assez.'); }],
    ['Pages d’un toner', 'Plus la page est chargée, plus il se vide.', [['Pages annoncées à 5 %', 3000, N], ['Couverture réelle (%)', 10, N]], (a, b) => G(`${nb(a * 5 / b, 0)} pages`, 'Un courrier simple couvre environ 5 % de la page.')],
    ['Coût d’une page', 'Le toner et le papier.', [['Prix du toner (€)', 78, N], ['Pages', 3000, N], ['Prix d’une feuille (€)', .01, N]], (a, b, c) => G(`${nb((a / b + c) * 100)} centimes`, 'Sans compter la machine ni son entretien.')],
    ['Durée d’un déploiement', 'Les postes, la durée et ceux faits en parallèle.', [['Postes', 90, N], ['Minutes par poste', 45, N], ['En parallèle', 6, N]], (a, b, c) => G(hms(Math.ceil(a / c) * b * 60), `En ${plur(Math.ceil(a / c), 'vague')}.`)],
    ['Distance de l’écran', 'Pour ne pas fatiguer les yeux.', [['Diagonale (pouces)', 27, N]], a => G(`${nb(a * 2.54, 0)} à ${nb(a * 3.81, 0)} cm`, 'Repère courant : une fois à une fois et demie la diagonale.')],
    ['Largeur d’un écran', 'Tiendra-t-il sur le bureau ?', [['Diagonale (pouces)', 34, N], ['Format', ['21:9', '16:9', '16:10']]], (a, f) => { const [x, y] = f.split(':').map(Number); return G(`${nb(a * 2.54 * x / Math.hypot(x, y), 0)} cm`, 'Sans compter le cadre.'); }],
    ['Impression nette', 'La taille d’une photo à imprimer.', [['Largeur (pixels)', 2400, N], ['Points par pouce', 300, N]], (a, b) => G(`${nb(a / b * 2.54)} cm de large`, 'Au-delà, l’image devient floue.')],
    ['Jours avant expiration', 'Pour un certificat ou un mot de passe.', [['Date', dansJours(45), 'date']], a => { const [y, m, d] = a.split('-').map(Number), j = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(new Date().getFullYear(), new Date().getMonth(), new Date().getDate())) / 864e5); if (!(j > -40000)) throw 0; return j < 0 ? G('Expiré', `Depuis ${plur(-j, 'jour')}.`) : G(plur(j, 'jour'), j < 30 ? 'À renouveler maintenant.' : 'Prévoyez un rappel 30 jours avant.'); }],
    ['Pannes et disponibilité', 'Deux éléments, en double ou l’un après l’autre.', [['Disponibilité de chacun (%)', 99, N], ['Montage', ['en double', 'l’un après l’autre']]], (a, m) => { if (a > 100) throw 0; const p = a / 100, r = m === 'en double' ? 1 - (1 - p) ** 2 : p * p; return G(`${nb(r * 100, 3)} %`, r === 1 ? 'Aucune panne prévue, sur le papier.' : `${hms((1 - r) * 365 * 86400)} de panne possible par an.`); }]
  ];
  const sain = f => (...v) => { if (v.some(x => typeof x === 'number' && !(x >= 0))) throw 0; const r = f(...v); if (/NaN|∞|Infinity/.test(r)) throw 0; return r; };
  function calculs(k) {
    const choisir = () => repertoire(pane(k, ''), CALCULS, x => [x[0], x[1]], null, ouvre), ouvre = ([t, , F, f]) => { A.SND.key(); const e = calc(t, F, sain(f))(k); bt(e, 'Autre calcul', choisir); e.scrollIntoView({ block: 'nearest' }); };
    choisir();
  }

  /* ---------- 70 commandes : la commande s'écrit, la réponse arrive ligne par ligne, puis son sens ---------- */
  function commandes(k) {
    const L = lis(COMMANDES), invite = c => c.includes('(Linux)') ? '$ ' : /^[A-Z][a-zA-Z]+-[A-Z]/.test(c) ? 'PS> ' : 'C:\\> ', nu = c => c.replace(' (Linux)', '');
    const choisir = () => { const e = pane(k, ''); bt(e, 'Au hasard', () => ouvre(mel(L)[0])); repertoire(e, L, x => [nu(x[0]), x[2], 1], null, ouvre); };
    const ouvre = ([c, sortie, sens]) => {
      const e = pane(k, '', '<div class="se-term"></div>'), z = e.querySelector('.se-term'), S = sortie.split('~'); let id = 0;
      const lance = () => {
        const moi = ++id, i = invite(c), x = nu(c); e.querySelectorAll('.res').forEach(r => r.remove()); A.SND.key(); const fin = () => { const p = mk('div', 'res', sens); p.setAttribute('role', 'status'); z.after(p); };
        if (A.calme()) { z.textContent = `${i}${x}\n${S.join('\n')}`; fin(); return; }
        let n = 0; const tape = () => { if (moi !== id) return; z.textContent = i + x.slice(0, ++n) + '▌'; if (n < x.length) { k.later(24, tape); return; } S.forEach((l, j) => k.later(240 * (j + 1), () => { if (moi !== id) return; z.textContent = `${i}${x}\n${S.slice(0, j + 1).join('\n')}`; if (j === S.length - 1) fin(); })); }; tape();
      };
      bt(e, 'Relancer', lance); bt(e, 'Copier la commande', () => copier(nu(c))); bt(e, 'Une autre, au hasard', () => ouvre(mel(L.filter(y => y[0] !== c))[0])); bt(e, 'Toutes les commandes', choisir, 'suite'); lance();
    };
    choisir();
  }

  return {
    pannes: k => serie('pannes', lis(PANNES), choix(x => [`<b>${esc(x[0])}</b>${bulle(x[1])}<p>Premier réflexe ?</p>`, x.slice(2, 5), 0, x[5]]), x => [x[0], `${x[2]}. ${x[5]}`])(k),
    procedures: k => serie('procedures', lis(PROCEDURES).map(([t, s]) => [t, s.split(';')]), ([t, S], z) => {
      let n = 0, rate = 0; V(z.q).h = `<b>${esc(t)}</b><p>Touchez les étapes dans le bon ordre.</p>`;
      mel(S).forEach(x => { const b = bt(z.e, esc(x), () => { if (b.className === 'bon') return; if (x === S[n]) { b.className = 'bon'; b.textContent = `${++n}. ${x}`; A.SND.key(); if (n === S.length) { if (rate) z.rate('Le bon ordre, c’est celui-ci. Elle reviendra, pour la refaire sans erreur.', 1); else z.gagne('Sans une erreur.'); } } else { rate = 1; b.className = 'non'; faux(); z.k.later(450, () => { if (b.className === 'non') b.className = ''; }); } }); });
    }, x => [x[0], x[1].map((s, i) => `${i + 1}. ${s}`).join('. ') + '.'])(k),
    calculs, commandes,
    mots: k => serie('mots', lis(MOTS), choix(([m, d], L, i) => [`<b>${esc(m)}</b><p>Qu’est-ce que c’est ?</p>`, [d, ...voisines(L, i, 2, x => x[1], d)], 0, `${m} : ${minus(d)}.`]), x => x)(k),
    vf: k => serie('vf', lis(VRAIFAUX), choix(([t, r, ex]) => [`<b>${esc(t)}.</b>`, ['Vrai', 'Faux'], r === 'V' ? 0 : 1, ex], 1), ([t, r, ex]) => [t, `${r === 'V' ? 'Vrai' : 'Faux'}. ${ex}`])(k),
    messages: k => serie('messages', lis(MESSAGES), choix(([c, t, r, ex]) => [bulle(t, c), ['C’est un piège', 'C’est normal'], r === 'P' ? 0 : 1, ex], 1), ([c, t, r, ex]) => [`${c} : ${t}`, `${r === 'P' ? 'Piège' : 'Normal'}. ${ex}`])(k),
    raccourcis: k => serie('raccourcis', lis(RACCOURCIS), choix(([p, t, r], L) => { const M = L.filter(x => x[0] === p), i = M.findIndex(x => x[1] === t); return [`<small>${esc(p)}</small><b>${esc(maj(t))}</b>`, [r, ...voisines(M, i, 3, x => x[2], r)], 0, `${p}, ${t} : ${r}.`]; }), ([p, t, r]) => [r, `${p} : ${t}`], x => x[0])(k),
    sigles: k => serie('sigles', lis(SIGLES), choix(([s, x, d], L, i) => [`<b class="se-gros">${esc(s)}</b><p>De quoi parle-t-on ?</p>`, [d, ...voisines(L, i, 2, y => y[2], d, 25)], 0, `${s}, pour « ${x} ».`]), ([s, x, d]) => [`${s} : ${d}`, x])(k),
    dates: k => serie('dates', lis(DATES), choix(([a, f]) => { const p = +a, r = new Set(), e = p < 1930 ? [-31, -22, -13, 12, 19, 27] : p < 1970 ? [-9, -6, -4, 3, 5, 8] : [-6, -4, -3, 2, 4, 5]; for (const d of mel(e)) if (p + d <= new Date().getFullYear()) r.add(p + d); const R = [p, ...[...r].slice(0, 3)].sort((x, y) => x - y); return [`<b>${esc(f)}</b><p>En quelle année ?</p>`, R.map(String), R.indexOf(p), `C’était en ${a}.`]; }, 1), ([a, f]) => [a, f])(k)
  };
};
