# Méthode de travail

Comment je fais évoluer ce site sans le casser. Chaque règle est appliquée concrètement dans le dépôt.

## 1. Tout est versionné, avec des messages clairs

- Tout le code est dans Git et sur GitHub : chaque modification peut être retrouvée, comparée ou annulée.
- Messages au format **Conventional Commits** : `type: description`.

  | Type | Usage |
  |---|---|
  | `feat` | nouveauté visible |
  | `fix` | correction |
  | `perf` | performances |
  | `docs` | documentation |
  | `test` | tests |
  | `ci` | intégration continue |
  | `refactor` | réorganisation sans changement visible |
  | `style` | mise en forme |
  | `chore` / `build` | outillage |

- Le hook `.githooks/commit-msg` refuse un message qui ne suit pas ce format.
- Les `feat`, `fix` et `perf` alimentent automatiquement la fenêtre « Nouveautés » du site.

## 2. Vérifier avant d'enregistrer

Le hook `.githooks/pre-commit` lance `outils/verifier.py` avant chaque commit. Il contrôle :

- le HTML, les liens et la syntaxe JavaScript ;
- les traductions dans les 6 langues ;
- la typographie : apostrophes courbes (’) dans tous les textes affichés, réparables avec `python3 outils/apostrophes.py --corriger` ;
- l'absence de mots de passe, de clés et de jetons ;
- le poids du site.

Un commit qui casse le site est refusé.

Activation, une seule fois par ordinateur :

```
git config core.hooksPath .githooks
```

## 3. Tests automatiques et tests de régression

`outils/test_jeux.py` ouvre le site dans un vrai navigateur (Chromium) et joue tous les jeux jusqu'au bout. Il passe :

- sur ordinateur, sur mobile et sur téléphone à l'horizontale ;
- sur 18 tailles d'écran, du 200×200 au 8K ;
- à 30, 60, 144 et 240 Hz.

Il échoue à la moindre erreur JavaScript.

Les contrôles sont rangés par groupes indépendants (`--liste` donne leurs noms, `--seul=atelier` en lance un seul). Un groupe raté est refait une fois, dans des pages neuves : un vrai défaut rate deux fois ; une machine trop lente ou un tirage au sort malheureux, non.

**Chaque bug corrigé reçoit un test**, pour qu'il ne revienne jamais (test de régression). Exemples :

| Bug corrigé | Test qui l'empêche de revenir |
|---|---|
| Un texte de traduction en écrasait un autre (`tickets`, `rsTitle`) | `verifier.py` refuse tout texte redéfini par erreur ; `test_jeux.py` contrôle le titre « Partie en cours » |
| Débordement de la page sur un écran de 200 px de large | 18 tailles d'écran testées |
| Horloge qui chevauchait le nom quand la date passe sur deux lignes | test dans trois fuseaux horaires (Paris, UTC, New York) |
| Indice qui donnait directement la réponse chiffrée | indices testés jeu par jeu |
| App de l'iPhone : bande vide en bas depuis iOS 26, qui annonce un écran trop court | ce défaut rejoué sur 4 tailles d'iPhone |
| Bouton « Pause » du jeu sorti de l'écran sur les appareils tactiles | place du bouton mesurée au doigt sur 4 tailles d'écran |
| App de l'iPhone : haut des grandes fenêtres caché par l'heure et la batterie | 7 fenêtres ouvertes sous la barre d'état de 2 iPhone |
| « undefined » à la place du nom du décor le 1er mai, le 21 juin, le 14 juillet et à la mi-automne | noms lus à ces dates dans les 6 langues |
| Page plus large que l'écran, ou dessin étiré, après avoir tourné la tablette ou le téléphone | écran tourné avec une fenêtre ouverte, puis avec une scène dessinée |
| Bandeau « Nouvelle version du site » qui ne s'affichait jamais | mise en ligne simulée pendant qu'un onglet est ouvert |
| Serveur en panne ou réseau muet : page d'erreur, alors qu'une copie du site est gardée sur l'appareil | coupure, panne et silence du serveur simulés |

`outils/test_serveur.py` fait la même chose pour les règles du serveur : il lance un vrai Apache avec le `.htaccess` du site, relit chaque fichier comme le ferait un navigateur, et contrôle la compression, la durée de cache, les en-têtes de sécurité, les redirections, les méthodes refusées et la page 404.

## 4. Tester ce qui est réellement publié

La version en ligne est minifiée et servie avec une politique de sécurité stricte (CSP, Trusted Types). Une erreur peut donc n'apparaître qu'en ligne.

`outils/test_jeux.py --prod` rejoue tous les tests :

- sur cette version (dossier `dist/`, créé par `outils/preparer.py`) ;
- avec les vrais en-têtes du `.htaccess`.

## 5. Intégration continue (GitHub Actions)

`.github/workflows/verifier.yml` lance toutes les vérifications :

- à chaque envoi sur GitHub ;
- à chaque demande de fusion ;
- chaque lundi, pour détecter un problème venu d'une mise à jour du navigateur ou d'un outil.

Les tests tournent dans trois fuseaux horaires, plus sur la version en ligne, dont les règles du serveur sont essayées sur un vrai Apache. Ceux du navigateur sont coupés en trois parts de même durée qui tournent côte à côte : le résultat arrive en 6 minutes environ, au lieu de 18.

Deux outils relisent aussi le code à chaque envoi :

- **ESLint** (réglages dans `outils/ci/eslint.config.mjs`) refuse un nom inconnu, du code mort ou toute écriture non sûre dans la page ;
- **CodeQL** (`.github/workflows/codeql.yml`), l'analyse de sécurité de GitHub, cherche des failles dans le JavaScript, les scripts Python et les automatisations elles-mêmes.

Les outils utilisés par GitHub Actions sont désignés par leur **empreinte exacte** : les actions par leur commit, les paquets par `outils/ci/package-lock.json` et `outils/ci/requirements.txt`. Un outil remplacé ou modifié par quelqu'un d'autre est donc refusé.

Dependabot signale par une simple alerte les actions GitHub à mettre à jour, sans jamais écrire de commit : chaque commit est signé par Jérémy Grosjean seul, ce que vérifient le crochet commit-msg, outils/verifier.py à chaque envoi et la surveillance de chaque matin (liste des contributeurs sur GitHub).

Aucun mot de passe ni clé n'est confié à GitHub.

## 6. Publier seulement ce qui a été vérifié

`bash outils/publier.sh` applique ces garde-fous avant d'envoyer quoi que ce soit :

1. **Modifications non enregistrées** : avertissement, et publication seulement si je confirme.
2. **Vérifications locales** : si elles échouent, rien n'est envoyé.
3. **Vérification GitHub de ce commit** :
   - rouge : rien n'est envoyé ;
   - en cours : le script attend son résultat. Si le commit ne change que la documentation ou les scripts d'envoi, le résultat du commit précédent compte : le site est exactement le même ;
   - commit pas encore envoyé sur GitHub : confirmation demandée.
4. **Liste des commits depuis la dernière mise en ligne** : pour relire ce qui va changer.

Ensuite, le script envoie par SFTP, dans une seule connexion gardée ouverte jusqu'à la fin, le fichier qu'il vient de préparer (son empreinte est comparée), les pages en dernier pour qu'un visiteur ne reçoive jamais un mélange de deux versions. Puis il contrôle en ligne :

- chaque fichier, relu et comparé octet par octet à celui de l'ordinateur ;
- la compression Brotli, telle que la reçoit un navigateur ;
- les en-têtes de sécurité, les redirections et la page 404.

Si le site ne répond plus, le `.htaccess` est retiré automatiquement. Si l'hébergeur envoie mal les fichiers Brotli, le site revient tout seul à la compression gzip.

Enfin, il fait le ménage : les fichiers des anciennes versions restés dans `assets/` sont effacés du serveur, et un fichier inconnu à la racine est signalé. L'empreinte SHA-256 de chaque fichier en ligne est rangée dans l'étiquette de version.

En cas d'urgence seulement : `bash outils/publier.sh --forcer` ignore les garde-fous.

Pendant l'attente de la vérification GitHub, le script affiche l'avancement test par test et le temps restant (estimé d'après les dernières vérifications), puis envoie une notification sur le Mac. `bash outils/publier.sh --essai` fait tout sauf l'envoi, pour voir ce qui partirait.

Chaque mise en ligne reçoit un numéro de version (`v2026.10.30.1` : date, puis numéro du jour) : une étiquette Git, affichée en bas du site avec un lien vers le code exact.

## 6 bis. Surveiller le site en ligne

Chaque matin, `.github/workflows/surveiller.yml` lance `outils/surveiller.py` : le vrai site est visité comme par un visiteur, sur ordinateur et sur téléphone.

- Il vérifie la page d'accueil, les fichiers principaux et la page 404.
- Il vérifie les en-têtes de sécurité, le certificat HTTPS (au moins 14 jours) et `security.txt` (au moins 30 jours).
- Il compare chaque fichier en ligne à l'empreinte rangée dans l'étiquette de version : un fichier modifié sur le serveur par quelqu'un d'autre se voit.
- Il vérifie que le domaine n'a pas bougé : DNSSEC, serveurs de noms, messagerie, SPF, DMARC, autorité de certification (CAA).
- Il ouvre les fenêtres, joue le jeu « Plus d'Internet » jusqu'au bout et contrôle qu'il n'y a aucune erreur dans le navigateur.

En cas de problème (hébergeur, certificat, fichier abîmé), la vérification échoue et GitHub envoie un e-mail. C'est de la surveillance synthétique : on détecte la panne avant les visiteurs.

## 7. Pouvoir revenir en arrière

Chaque publication réussie est archivée : `~/Downloads/jeremy-grosjean-archives/`. Les 10 dernières versions sont gardées, et chaque archive porte le numéro du commit.

```
bash outils/restaurer.sh
```

Le script affiche les versions archivées, propose la précédente et la remet en ligne avec les mêmes contrôles qu'une publication normale. Je corrige ensuite le problème dans le code, puis je republie normalement.

## 8. Sécurité dès la conception

- Aucun secret dans le dépôt :
  - l'hôte et l'identifiant SFTP sont dans un fichier privé, hors du dépôt ;
  - le mot de passe est demandé à chaque fois et n'est jamais enregistré.
- Moindre privilège :
  - l'intégration continue ne peut que lire le dépôt (`permissions: contents: read`) ; seule l'analyse CodeQL peut en plus déposer ses résultats ;
  - la clé UptimeRobot est en lecture seule.
- Politique de sécurité stricte : pas de script ni de style en ligne, Trusted Types, serveur en lecture seule.
- Les adresses inventées des exercices utilisent des domaines réservés (`.example`), qui ne peuvent appartenir à personne.
- Signaler une faille : voir [SECURITY.md](SECURITY.md).
