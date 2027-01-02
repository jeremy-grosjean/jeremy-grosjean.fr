/* jeremy-grosjean.fr — Lot 127 : quinze dossiers pas à pas, le bilan numérique et les rappels d'entretien (ouverts depuis « Tout chercher »).
   Chargé au premier dossier ouvert. Ce qui est coché reste dans ce navigateur, rien n'est envoyé. */
'use strict';
window.JG_DOSSIERS = function (K) {
  const { pane, bt, V, mk, esc, plur, juste, copier, A, va, aide } = K, { avis, chips, imprime } = aide, store = A.store, oublie = k => { try { localStorage.removeItem(k); } catch (e) {} };
  /* =id|durée   §étape   -geste|précision   !piège   >liens (pannes de la base, ou outil:nom) */
  const TXT = `=d-pc|deux heures, en deux fois
§Avant de toucher au nouveau
-Faites la liste de vos logiciels|Menu Démarrer sur Windows, dossier Applications sur Mac. Notez ceux qui demandent une licence ou un compte.
-Copiez vos fichiers sur un disque externe, ou dans un nuage|Bureau, Documents, Images, et Téléchargements, qu’on oublie toujours.
-Ouvrez trois fichiers depuis la copie|Une copie jamais ouverte n’est pas une sauvegarde.
-Synchronisez votre navigateur|Avec un compte, les favoris et les mots de passe suivent tout seuls. Sinon, exportez les favoris dans un fichier.
-Retrouvez vos codes de secours de double authentification|Sans eux, un compte peut rester fermé sur le nouvel appareil.
§Sur le nouveau
-Branchez-le au secteur et au Wi-Fi, puis faites toutes les mises à jour|Plusieurs redémarrages de suite : c’est normal.
-Connectez-vous avec le même compte que sur l’ancien
-Installez vos logiciels depuis leur site officiel, ou la boutique
-Recopiez vos fichiers, puis ouvrez-en quelques-uns
-Ajoutez la messagerie et l’imprimante, et faites un essai de chaque
§Avant de quitter l’ancien
-Gardez-le deux semaines, éteint, sans rien effacer|C’est le temps qu’il faut pour s’apercevoir d’un oubli.
-Ensuite, suivez le dossier « Donner ou vendre son ordinateur »
!N’effacez rien avant d’avoir travaillé une vraie semaine sur le nouveau.
>outil:d-sauve|outil:d-prep|outil:d-donner
=d-pirate|trente minutes, tout de suite
§Reprendre la main
-Changez le mot de passe depuis un autre appareil|En tapant vous-même l’adresse du site. Jamais depuis un lien reçu.
-Impossible d’entrer ? Cherchez « compte piraté » dans l’aide du site officiel|Chaque grand service a une page pour cela.
-Déconnectez tous les appareils|L’option s’appelle souvent « Se déconnecter partout » ou « Vos appareils ».
-Vérifiez l’adresse et le téléphone de secours du compte|Le pirate met souvent les siens, pour revenir.
-Activez la double authentification
§Fermer les portes laissées ouvertes
-Messagerie : cherchez une règle ou un transfert que vous n’avez pas créé|Un transfert caché envoie une copie de tout au pirate.
-Retirez les appareils et les applications que vous ne reconnaissez pas
-Changez ce mot de passe partout où il servait aussi
-Relisez les messages envoyés et la corbeille|Vous saurez ce qui est parti en votre nom.
§Prévenir
-Vos contacts : « N’ouvrez pas les messages reçus de moi depuis hier »
-Votre banque, si une carte ou un relevé se trouvait dans ce compte
-L’assistance de votre travail, si c’est un compte professionnel
-Gardez des captures d’écran, puis demandez conseil sur 17cyber.gouv.fr|Un service public gratuit, jour et nuit. Il dit s’il faut porter plainte, et comment.
!Ne payez jamais quelqu’un qui promet de « récupérer » votre compte : c’est souvent une deuxième arnaque.
>outil:d-mdp|outil:arnaque|compte-pirate
=d-clic|quinze minutes
§Dans la minute
-Fermez la page, sans rien remplir de plus
-Un fichier s’est téléchargé ? Ne l’ouvrez pas, supprimez-le, videz la corbeille
-Un fichier a été ouvert ? Coupez le Wi-Fi ou débranchez le câble|Sans éteindre l’ordinateur : les traces aident à comprendre.
§Selon ce que vous avez donné
-Rien : le risque est faible, surveillez vos comptes quelques jours
-Un mot de passe : changez-le tout de suite, depuis un autre appareil|Et partout où il servait aussi.
-Un code reçu par SMS : appelez le service concerné|Ce code a pu valider un paiement ou un changement de numéro.
-Une carte bancaire : faites opposition tout de suite|Dans l’application de votre banque, ou au numéro écrit au dos de la carte.
-Une pièce d’identité : gardez le message et parlez-en sur 17cyber.gouv.fr
§Ensuite
-Lancez une analyse complète de l’antivirus|Windows : Sécurité Windows, Protection contre les virus et menaces, Options d’analyse.
-Mettez à jour le navigateur et le système
-Signalez le message|33700 pour un SMS, signal-spam.fr pour un e-mail.
-Au travail, prévenez l’assistance, même si « rien ne s’est passé »
!Personne ne vous en voudra d’avoir cliqué. Ce qui coûte cher, c’est d’attendre pour le dire.
>outil:d-pirate|outil:arnaque|lien-clique
=d-perdu|trente minutes
§Dans les dix minutes
-Appelez-le depuis un autre téléphone|Quelqu’un l’a peut-être trouvé.
-Localisez-le depuis n’importe quel navigateur|iPhone : icloud.com/find. Android : android.com/find. Avec votre compte habituel.
-Marquez-le comme perdu|Il se verrouille, et peut afficher un numéro où vous joindre.
-Une adresse inconnue s’affiche ? N’y allez pas seul|C’est le travail de la police ou de la gendarmerie.
§Bloquer
-Demandez à votre opérateur de suspendre la ligne
-Changez le mot de passe de votre messagerie|Puis retirez ce téléphone de vos appareils de confiance.
-Prévenez votre banque si le paiement par téléphone était actif
§Déclarer
-Volé : portez plainte, sur place, ou en ligne sur le site « Ma Sécurité » si le voleur est inconnu
-Donnez le numéro IMEI, pour faire bloquer l’appareil lui-même|Il est sur la boîte, sur la facture, ou dans votre compte en ligne.
-Prévenez votre assurance, dans le délai écrit au contrat
-Seulement perdu : pas de plainte, mais pensez aux objets trouvés
§En dernier
-Effacez-le à distance, quand vous n’espérez plus le retrouver|Un Android effacé ne se localise plus.
-Gardez-le dans la liste de votre compte|C’est ce qui empêche le voleur de le réactiver.
!« Votre iPhone est retrouvé, identifiez-vous ici » : ce message vient presque toujours du voleur.
>outil:d-mdp|outil:arnaque
=d-prep|une heure et demie
§Le premier démarrage
-Branchez le secteur avant d’allumer
-Choisissez un nom de compte court et un vrai mot de passe
-Refusez ce qui est facultatif|Publicités, partage de données, offres d’essai. Tout se change plus tard dans les paramètres.
-Faites les mises à jour jusqu’à ce qu’il n’y en ait plus
§Ranger
-Désinstallez les logiciels d’essai|L’antivirus d’essai en premier : Windows a déjà le sien.
-Coupez ce qui se lance tout seul au démarrage|Windows : Paramètres, Applications, Démarrage.
-Installez seulement les logiciels dont vous vous servez
§Protéger
-Activez le code, l’empreinte ou le visage
-Vérifiez que le disque est chiffré, et rangez la clé de récupération ailleurs que dans l’ordinateur
-Branchez un disque externe et lancez une première sauvegarde
-Collez une étiquette dessous, avec un numéro où vous joindre
§Garder les preuves
-Photographiez la facture et le numéro de série
-Notez la fin de la garantie dans votre agenda|La garantie légale de conformité dure deux ans pour un appareil neuf.
!Inutile d’acheter un « nettoyeur » ou un second antivirus le premier jour.
>outil:d-sauve|outil:achat|outil:rappels
=d-donner|une heure
§Récupérer
-Copiez tout ce qui compte ailleurs, et ouvrez quelques fichiers pour vérifier
-Notez vos clés de licence
§Se détacher
-Déconnectez vos comptes : messagerie, nuage, navigateur, abonnements
-Sur Mac, désactivez « Localiser », puis déconnectez le compte Apple|Sinon, la personne suivante ne pourra pas s’en servir.
-Retirez l’ordinateur de la liste de vos appareils de confiance
§Effacer pour de bon
-Windows : Paramètres, Système, Récupération, « Réinitialiser ce PC », « Supprimer tout »|Dans les paramètres supplémentaires, activez aussi le nettoyage du disque.
-Mac récent : Réglages Système, Général, Transférer ou réinitialiser, « Effacer contenu et réglages »
-Il ne démarre plus, ou son contenu est très sensible ? Retirez le disque avant de le donner
§Remettre
-Nettoyez l’écran et le clavier, ajoutez le chargeur
-Dites honnêtement ce qui ne marche pas
-Trop vieux ? Une ressourcerie, ou la reprise par le magasin à l’achat d’un appareil du même genre
!Mettre les fichiers à la corbeille n’efface rien : ils se récupèrent en quelques minutes.
>outil:d-pc|outil:d-sauve
=d-sauve|trois quarts d’heure, puis plus rien
§La règle des trois
-Trois copies, sur deux supports, dont une ailleurs|L’ordinateur, un disque externe et un nuage : c’est fait.
§Mettre en place
-Prenez un disque externe deux fois plus grand que vos données
-Windows : cherchez « Historique des fichiers » dans le menu Démarrer, et choisissez le disque
-Mac : branchez le disque, et acceptez Time Machine
-Téléphone : activez la sauvegarde automatique|iPhone : Réglages, votre nom, iCloud. Android : Paramètres, Google, Sauvegarde.
-Photos : vérifiez qu’elles partent vraiment|L’espace gratuit se remplit vite : 5 Go chez Apple, 15 Go chez Google.
§Vérifier
-Une fois par mois, ouvrez un fichier depuis la sauvegarde
-Débranchez le disque après chaque copie|Un rançongiciel chiffre aussi les disques branchés.
-Rangez-le dans une autre pièce que l’ordinateur
!Un dossier synchronisé n’est pas une sauvegarde : ce que vous effacez d’un côté disparaît aussi de l’autre.
>outil:rappels|outil:s321|fichier-supprime
=d-mail|quarante minutes
§Faire de la place, vite
-Triez par taille, et supprimez les dix plus gros messages|Dans Gmail, cherchez « larger:10M ». Dans Outlook, triez par Taille.
-Triez par expéditeur : une publicité, tout sélectionner, supprimer
-Videz la corbeille et les indésirables|Tant qu’ils y sont, ils prennent encore de la place.
§Arrêter l’arrivée
-Désabonnez-vous des cinq lettres que vous ne lisez jamais
-Créez une règle : les notifications vont dans un dossier à part
§Garder une boîte légère
-Un message lu reçoit une seule décision : répondre, ranger ou supprimer
-Trois dossiers suffisent : À faire, En attente, À garder|La recherche fait le reste.
-Envoyez les gros fichiers par un lien, pas en pièce jointe
!Ne cliquez jamais sur « Se désabonner » dans le message d’un inconnu : vous confirmez que votre adresse existe.
>outil:piece|boite-pleine
=d-proche|une demi-heure
§Préparer
-Appelez au téléphone, à un moment calme
-Demandez « Que vouliez-vous faire ? » avant « Qu’est-ce qui ne marche pas ? »
-Faites lire l’écran mot à mot, de haut en bas
§Voir son écran
-Sur Windows : « Assistance rapide », déjà installée des deux côtés|Vous obtenez un code, vous le dictez, la personne accepte.
-Sur Mac, iPhone ou iPad : le partage d’écran pendant un appel FaceTime
-Autrement, une photo de l’écran suffit souvent
§Faire ensemble
-Laissez-lui la souris|On retient ce que l’on a fait soi-même.
-Un geste à la fois, puis « Que voyez-vous maintenant ? »
-Écrivez les trois étapes dans un message, à garder
§Terminer
-Fermez le partage d’écran, et dites-le
-Rappelez la règle : personne ne lui demandera jamais cela à l’improviste
!Les escrocs se servent des mêmes outils. On ne donne un code qu’à quelqu’un que l’on a soi-même appelé.
>outil:epeler|outil:fiche|faux-support
=d-wifi|trois quarts d’heure
§Placer la box
-En hauteur, au centre du logement, hors d’un meuble, loin du micro-ondes
-Éteignez-la cinq minutes, une seule fois, puis rallumez
§Régler
-Changez le mot de passe d’administration de la box|Ce n’est pas celui du Wi-Fi.
-Un mot de passe Wi-Fi long, et le chiffrement WPA2 ou WPA3
-Un nom de réseau sans votre nom ni votre adresse
-Un réseau invité pour les visiteurs et les objets connectés
§Vérifier, pièce par pièce
-Mesurez le débit à côté de la box, puis là où cela coupe|Si c’est lent à côté de la box, le problème vient de l’abonnement ou de la ligne.
-Près de la box, la bande de 5 GHz va plus vite ; loin, celle de 2,4 GHz traverse mieux les murs
-Un répéteur se place à mi-chemin, pas dans la zone morte
-Ce qui ne bouge pas se branche par câble|Télévision, console, ordinateur fixe.
§Tous les six mois
-Regardez la liste des appareils connectés, et retirez les inconnus
!Un câble réseau à dix euros règle plus de problèmes qu’un abonnement plus cher.
>outil:stable|outil:qrwifi|wifi-lent
=d-voyage|une demi-heure, la veille
§Avant de partir
-Sauvegardez le téléphone et l’ordinateur
-Faites les mises à jour à la maison, pas à l’hôtel
-Téléchargez cartes, billets et films, pour les ouvrir sans réseau
-Vérifiez ce que coûte votre forfait là-bas|Hors d’Europe, coupez les données mobiles, ou prenez une eSIM.
-Notez sur papier : le numéro de votre banque, l’IMEI du téléphone, celui d’un proche
§Sur place
-Préférez le partage de connexion de votre téléphone au Wi-Fi public
-Sur un Wi-Fi public, n’acceptez jamais une alerte de certificat
-Rechargez sur une prise, avec votre chargeur, plutôt que sur une borne USB
-Ne laissez pas l’ordinateur dans une voiture|Le soleil l’abîme autant que les voleurs.
§Au retour
-Faites oublier les Wi-Fi des hôtels à vos appareils
-Changez les mots de passe tapés sur un ordinateur qui n’était pas le vôtre
!Les codes par SMS n’arrivent plus si vous changez de carte SIM : préparez une application, ou des codes de secours.
>outil:d-perdu|outil:monde|outil:rappels
=d-enfant|une heure, ensemble
§Avant de le donner
-Créez un compte à son nom, avec son vrai âge, rattaché au vôtre|Partage familial chez Apple, Family Link chez Google.
-Réglez ensemble les heures, les achats et les applications à demander
-Choisissez un code de verrouillage que vous connaissez tous les deux
-Enregistrez vos numéros, et le 3018|C’est le numéro national contre les violences en ligne. Gratuit, pour les jeunes et les parents.
§Les règles de la maison
-La nuit, le téléphone dort ailleurs que dans la chambre
-On demande avant de publier la photo de quelqu’un
-On ne donne jamais son adresse, son école ni un code
-Un message met mal à l’aise ? On le montre, et personne n’est puni
§Après un mois
-Refaites le point, et desserrez un réglage qui a été respecté
-Regardez ensemble les achats et les abonnements
!Le meilleur contrôle parental reste une question posée à table.
>outil:arnaque|outil:d-mdp
=d-vite|une heure
§Mesurer d’abord
-Redémarrez par « Redémarrer », et non « Arrêter »|Sur Windows, « Arrêter » garde une partie du système en mémoire.
-Ouvrez le Gestionnaire des tâches (Ctrl + Maj + Échap)|Triez par processeur, mémoire, puis disque : le coupable est en haut. Sur Mac : Moniteur d’activité.
-Regardez la place libre du disque|Sous 10 %, tout ralentit.
§Alléger, sans rien payer
-Coupez les programmes qui démarrent tout seuls
-Désinstallez ce qui ne sert plus
-Videz Téléchargements et la corbeille
-Retirez les extensions inutiles du navigateur
-Installez les mises à jour en attente
§Investir peu
-Un SSD à la place d’un disque dur|Le plus grand changement possible sur un vieil ordinateur.
-Plus de mémoire, si elle est toujours pleine|8 Go pour l’essentiel, 16 Go pour être à l’aise.
-Un dépoussiérage, si le ventilateur souffle sans arrêt
§Décider
-Vérifiez que le système est encore suivi
-Une réparation dépasse la moitié du prix du neuf ? Changez
!Les logiciels qui « nettoient le registre » n’accélèrent rien, et abîment parfois Windows.
>outil:suivi|outil:achat|outil:pcouvert|demarrage-lent
=d-mdp|une heure, puis cinq minutes par semaine
§Le coffre
-Choisissez un gestionnaire de mots de passe|Celui de votre téléphone ou de votre navigateur suffit pour commencer.
-Créez une longue phrase de passe, la seule à retenir|Quatre ou cinq mots sans rapport entre eux.
-Écrivez-la sur papier, rangée avec vos papiers importants
§Les cinq comptes à protéger d’abord
-La messagerie|Elle sert à réinitialiser tous les autres : c’est la clé de la maison.
-La banque
-Le compte Apple, Google ou Microsoft
-Les impôts et l’Assurance maladie
-Les réseaux sociaux
§Pour chacun des cinq
-Un mot de passe unique, fabriqué par le gestionnaire
-La double authentification, par une application plutôt que par SMS
-Les codes de secours, gardés hors du téléphone
§Le reste, sans effort
-À chaque connexion ailleurs, laissez le gestionnaire remplacer l’ancien
-Fermez les comptes qui ne servent plus
!Inutile d’en changer tous les trois mois : on change un mot de passe quand il a fuité, ou quand il servait à deux endroits.
>outil:passe|outil:solide|outil:d-pirate
=d-tele|une demi-heure
§Le poste
-Le haut de l’écran à hauteur des yeux, à une longueur de bras|Un portable se pose sur des livres, avec un clavier et une souris à part.
-Les pieds à plat, les coudes à angle droit
-La fenêtre sur le côté, ni derrière l’écran, ni dans votre dos
§La connexion
-Un câble réseau si possible, sinon la même pièce que la box
-Essayez l’accès à distance et la messagerie la veille, pas le matin même
-Un plan B : le partage de connexion du téléphone
§Les réunions
-Un casque : vous entendez mieux, et on vous entend mieux
-La lumière devant vous, la caméra à hauteur des yeux
-Les notifications coupées pendant un partage d’écran
§La sécurité
-L’ordinateur du travail ne se prête pas à la famille
-Verrouillez l’écran à chaque pause|Windows : Win + L. Mac : Ctrl + Cmd + Q.
-Les documents restent dans l’espace du travail, jamais sur une clé personnelle
!Toutes les heures, levez-vous deux minutes. Aucun réglage ne remplace cela.
>outil:stable|outil:raccourcis`;
  const D = {}; let c = null, et = null;
  TXT.split('\n').forEach(l => { const s = l[0], x = l.slice(1); if (s === '=') { const [id, d] = x.split('|'); c = D[id] = { id, d, E: [], p: '', L: [] }; } else if (s === '§') c.E.push(et = { t: x, G: [] }); else if (s === '-') et.G.push(x.split('|')); else if (s === '!') c.p = x; else if (s === '>') c.L = x.split('|'); });
  const total = d => d.E.reduce((n, e) => n + e.G.length, 0), lus = id => { try { return new Set(JSON.parse(store.get('jg-do-' + id) || '[]')); } catch (e) { return new Set(); } };

  /* ================= Un dossier : des étapes, des cases, et où l'on en est ================= */
  function dossier(id, titre) {
    return k => {
      const d = D[id], N = total(d), F = lus(id), e = pane(k, '', `<div class="do-tete"><p>${esc('Compter ' + d.d + '.')}</p><p class="do-n" role="status"></p></div><div class="do-barre" aria-hidden="true"><i></i></div>`), n = e.querySelector('.do-n'), b = e.querySelector('.do-barre i');
      const compte = () => { n.textContent = F.size ? (F.size >= N ? 'Terminé' : `${F.size} sur ${N}`) : plur(N, 'geste'); b.style.width = F.size / N * 100 + '%'; };
      let i = 0; d.E.forEach((s, j) => {
        e.append(mk('h3', '', `${j + 1}. ${s.t}`)); s.G.forEach(g => { const q = i++, l = mk('label', 'ba-g'), c = mk('input'), t = mk('span', '', g[0]); c.type = 'checkbox'; c.checked = F.has(q); if (g[1]) t.append(mk('small', '', g[1])); l.append(c, t); e.append(l);
          c.addEventListener('change', () => { if (c.checked) F.add(q); else F.delete(q); if (F.size) store.set('jg-do-' + id, JSON.stringify([...F])); else oublie('jg-do-' + id); compte(); if (c.checked && F.size === N) { juste(); A.toast('Tout est fait, bravo'); } }); });
      });
      const z = mk('div'); V(z).h = avis(1, 'Le piège à éviter', d.p); e.append(z); compte();
      const texte = () => titre + '\n\n' + d.E.map((s, j) => `${j + 1}. ${s.t}\n` + s.G.map(g => `- ${g[0]}${g[1] ? ` (${g[1].replace(/\.$/, '')})` : ''}`).join('\n')).join('\n\n') + '\n\nÀ éviter : ' + d.p;
      const o = chips(e, [['Imprimer la liste', () => imprime('☑', titre, [].concat(...d.E.map((s, j) => { const u = mk('ul', 'fp-cases'); s.G.forEach(g => { const li = mk('li', '', g[0]); if (g[1]) li.append(mk('small', '', ' ' + g[1])); u.append(li); }); return [mk('h2', '', `${j + 1}. ${s.t}`), u]; })), [mk('p', '', 'À éviter : ' + d.p)], 'do-print')], ['Copier la liste', () => copier(texte())], ['Copier l’adresse', () => copier(`${location.origin}/#outil-${id}`)]]);
      if (F.size) bt(o, 'Recommencer', () => { oublie('jg-do-' + id); dossier(id, titre)(k); }, 'chip-btn');
      suite(e, d.L);
    };
  }
  /* « Pour continuer » : d'autres outils, ou des pannes de la base */
  function suite(e, L) {
    const X = L.map(x => x.startsWith('outil:') ? [K.nom(x.slice(6)), () => va(x.slice(6)), x.slice(6)] : null).filter(x => x && x[0]), P = L.filter(x => !x.startsWith('outil:')); if (!X.length && !P.length) return;
    e.append(mk('h3', '', 'Pour continuer')); const c = chips(e, X.map(x => [x[0], x[1]])); if (P.length) A.base().then(B => P.forEach(id => { const p = B.parId(id); if (p) bt(c, esc(p.t), () => { B.ouvre(id); va('base'); }, 'chip-btn'); })).catch(() => {});
  }

  /* ================= Mon bilan numérique : douze questions, trois priorités ================= */
  const Q = [
    ['Votre ordinateur tombe en panne ce soir. Que perdez-vous ?', ['Rien', 'Le travail de la semaine', 'Tout, ou je ne sais pas'], 3, 'Mettre en place une vraie sauvegarde', 'd-sauve'],
    ['Votre messagerie demande-t-elle un code en plus du mot de passe ?', ['Oui', 'Seulement sur un nouvel appareil', 'Non'], 3, 'Activer la double authentification sur la messagerie', 'd-mdp', [0, 0, 2]],
    ['Le même mot de passe sert-il à plusieurs endroits ?', ['Non, jamais', 'Pour des sites sans importance', 'Oui'], 3, 'Un mot de passe différent pour chaque compte', 'd-mdp'],
    ['Les mises à jour de vos appareils sont…', ['Automatiques', 'Faites quand j’y pense', 'Repoussées'], 2, 'Laisser les mises à jour se faire toutes seules', 'suivi'],
    ['Votre téléphone se verrouille-t-il tout seul ?', ['Oui, en moins d’une minute', 'Oui, après un moment', 'Non'], 2, 'Verrouiller le téléphone après trente secondes', 'd-perdu'],
    ['Pourriez-vous localiser votre téléphone s’il disparaissait ?', ['Oui, je l’ai déjà essayé', 'Je crois', 'Non'], 2, 'Activer la localisation du téléphone, et l’essayer une fois', 'd-perdu'],
    ['Quand avez-vous vérifié une sauvegarde ?', ['Ce mois-ci', 'Cette année', 'Jamais'], 2, 'Ouvrir un fichier depuis la sauvegarde, pour être sûr', 'rappels'],
    ['Un SMS dit que votre colis est bloqué. Vous…', ['Vérifiez sur le site, sans le lien', 'Cliquez pour voir', 'Payez les 1,99 €'], 3, 'Ne jamais passer par le lien d’un message', 'arnaque'],
    ['Où sont vos codes de secours ?', ['Sur papier, ou dans un coffre', 'Dans le téléphone', 'Quels codes ?'], 2, 'Garder les codes de secours hors du téléphone', 'd-mdp'],
    ['Le Wi-Fi de la maison, c’est…', ['Un mot de passe long, et un réseau invité', 'Le mot de passe de la box', 'Ouvert, ou connu de tout l’immeuble'], 1, 'Revoir les réglages du Wi-Fi', 'd-wifi'],
    ['L’adresse de secours de votre messagerie est-elle à jour ?', ['Oui', 'Je ne sais pas', 'Non, je n’y ai plus accès'], 2, 'Mettre à jour l’adresse et le téléphone de secours', 'd-pirate'],
    ['Un proche saurait-il vous aider si tout était bloqué ?', ['Oui, je lui ai expliqué', 'Peut-être', 'Non'], 1, 'Dire à une personne de confiance où est l’essentiel', 'd-proche']
  ];
  function bilan(k) {
    const R = []; let i = 0; const e = pane(k, '');
    const question = () => { const q = Q[i]; V(e).h = `<p class="at-g">Question ${i + 1} sur ${Q.length}</p><div class="do-barre" aria-hidden="true"><i></i></div><h3 class="do-q">${esc(q[0])}</h3>`; e.querySelector('.do-barre i').style.width = i / Q.length * 100 + '%'; q[1].forEach((r, j) => bt(e, esc(r), () => { R[i] = (q[5] || [0, 1, 2])[j]; A.SND.key(); i++; i < Q.length ? question() : fin(); }, 'do-rep')); if (i) bt(e, 'Question précédente', () => { i--; question(); }, 'chip-btn'); const p = e.querySelector('.do-rep'); if (i) p.focus({ preventScroll: true }); };
    const fin = () => {
      const max = Q.reduce((s, q) => s + q[2] * 2, 0), pris = Q.reduce((s, q, j) => s + q[2] * R[j], 0), n = Math.round((max - pris) / max * 100), T = Q.map((q, j) => [q[2] * R[j], q, j]).filter(x => x[0]).sort((a, b) => b[0] - a[0] || a[2] - b[2]), vu = new Set(), P = T.filter(x => !vu.has(x[1][3]) && vu.add(x[1][3])), avant = store.get('jg-bilan');
      store.set('jg-bilan', String(n)); if (n > 84) juste();
      V(e).h = `<div class="do-note" role="status"><b>${n}</b><span>sur 100</span></div><p>${esc(n > 84 ? 'Très bien protégé. Il reste peu à faire.' : n > 59 ? 'De bonnes bases. Trois gestes changeraient beaucoup.' : 'Plusieurs portes sont ouvertes. Commencez par la première ligne, le reste suivra.')}${avant && +avant !== n ? ` La dernière fois : ${avant}.` : ''}</p>` + (P.length ? `<h3>${P.length > 1 ? 'Par où commencer' : 'Le dernier geste'}</h3>` : '');
      P.slice(0, 3).forEach((x, j) => bt(e, `<b>${j + 1}. ${esc(x[1][3])}</b><span>${esc('Ouvrir : ' + (K.nom(x[1][4]) || ''))}</span>`, () => va(x[1][4]), 'do-prio'));
      if (P.length > 3) { e.append(mk('h3', '', 'Ensuite')); const u = mk('ol', 'tr-etapes'); P.slice(3).forEach(x => u.append(mk('li', '', x[1][3]))); e.append(u); }
      chips(e, [['Me le rappeler dans six mois', () => agenda([['Refaire mon bilan numérique', 'Douze questions sur jeremy-grosjean.fr, « Mon bilan numérique ».', 180, '']], 'bilan-numerique')], ['Copier mes priorités', () => copier('Mon bilan numérique : ' + n + ' sur 100\n\n' + P.map((x, j) => `${j + 1}. ${x[1][3]}`).join('\n'))], ['Recommencer', () => bilan(k)]]); const c = e.closest('.card'); if (c) c.scrollTop = 0;
    };
    question();
  }

  /* ================= Rappels d'entretien : un fichier pour l'agenda du téléphone ou de l'ordinateur ================= */
  const RAP = [['Redémarrer vraiment l’ordinateur', 'Menu Démarrer, « Redémarrer ». Il se sent souvent mieux.', 7, 'FREQ=WEEKLY', 'Chaque semaine', 1], ['Sauvegarder et vérifier un fichier', 'Brancher le disque, attendre la fin, ouvrir un fichier depuis la copie, débrancher.', 14, 'FREQ=MONTHLY', 'Chaque mois', 1], ['Faire les mises à jour en attente', 'Ordinateur, téléphone, applications.', 10, 'FREQ=MONTHLY', 'Chaque mois', 1], ['Vider Téléchargements et la corbeille', 'Dix minutes, et de la place retrouvée.', 21, 'FREQ=MONTHLY;INTERVAL=3', 'Tous les trois mois', 0], ['Trier les photos du téléphone', 'Les doublons, les captures d’écran, les vidéos trop longues.', 28, 'FREQ=MONTHLY;INTERVAL=3', 'Tous les trois mois', 0], ['Vérifier mes comptes et mes codes de secours', 'Adresse et téléphone de secours à jour, appareils inconnus retirés.', 35, 'FREQ=MONTHLY;INTERVAL=6', 'Tous les six mois', 1], ['Dépoussiérer l’ordinateur', 'Éteint et débranché : bombe d’air sur les grilles, chiffon doux sur l’écran.', 60, 'FREQ=YEARLY', 'Chaque année', 0], ['Regarder si mes appareils sont encore suivis', 'Windows, téléphone, box : un appareil qui n’est plus mis à jour se remplace.', 90, 'FREQ=YEARLY', 'Chaque année', 0]];
  const plie = l => { const B = [...l], R = []; let s = '', o = 0; const T = new TextEncoder(); B.forEach(x => { const n = T.encode(x).length; if (o + n > 73) { R.push(s); s = ' '; o = 1; } s += x; o += n; }); R.push(s); return R.join('\r\n'); }, sec = s => s.replace(/([\\;,])/g, '\\$1').replace(/\n/g, '\\n');
  function ics(L, heure = '18:30', depuis = new Date()) {
    const p = n => String(n).padStart(2, '0'), jour = d => `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}`, h = heure.replace(':', ''), fait = depuis.toISOString().replace(/[-:]|\.\d+/g, '');
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//jeremy-grosjean.fr//Rappels//FR', 'CALSCALE:GREGORIAN', ...[].concat(...L.map(([t, x, dans, regle], i) => { const d = new Date(depuis.getFullYear(), depuis.getMonth(), depuis.getDate() + dans); if (d.getDate() > 28 && /MONTHLY/.test(regle)) d.setDate(28); return ['BEGIN:VEVENT', `UID:${jour(d)}-${i}-${Math.random().toString(36).slice(2, 10)}@jeremy-grosjean.fr`, `DTSTAMP:${fait}`, `DTSTART:${jour(d)}T${h}00`, 'DURATION:PT15M', ...(regle ? [`RRULE:${regle}`] : []), plie(`SUMMARY:${sec(t)}`), plie(`DESCRIPTION:${sec(x)}`), 'BEGIN:VALARM', 'ACTION:DISPLAY', plie(`DESCRIPTION:${sec(t)}`), 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT']; })), 'END:VCALENDAR', ''].join('\r\n');
  }
  function agenda(L, nom, heure) { const u = URL.createObjectURL(new Blob([ics(L, heure)], { type: 'text/calendar;charset=utf-8' })), a = mk('a'); a.href = u; a.download = nom + '.ics'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); A.toast('Ouvrez le fichier : l’agenda propose d’ajouter les rappels', 5000); }
  function rappels(k) {
    const e = pane(k, '', '<p>Cochez ce qui vous sert. Votre agenda préviendra, même si vous ne revenez jamais ici.</p>'), B = RAP.map(r => { const l = mk('label', 'ba-g do-choix'), c = mk('input'), t = mk('span', '', r[0]); c.type = 'checkbox'; c.checked = !!r[5]; t.append(mk('small', '', r[4])); l.append(c, t); e.append(l); return c; });
    const q = mk('div'); V(q).h = '<label for="doH">À quelle heure ?</label><input id="doH" type="time" value="18:30">'; e.append(...q.childNodes);
    bt(e, 'Ajouter à mon agenda', () => { const L = RAP.filter((r, i) => B[i].checked); if (!L.length) { B[0].focus(); A.toast('Cochez au moins un rappel'); return; } agenda(L, 'rappels-entretien', e.querySelector('#doH').value || '18:30'); }, 'suite');
    e.append(mk('p', '', 'Fonctionne avec l’agenda de l’iPhone, d’Android, du Mac, d’Outlook et de Google Agenda. Un rappel s’enlève comme n’importe quel rendez-vous.'));
  }
  return { dossier, bilan, rappels, essais: { D, Q, ics, total } };
};
