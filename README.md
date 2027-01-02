# jeremy-grosjean.fr

[![Vérifier le site](https://github.com/jeremy-grosjean/jeremy-grosjean.fr/actions/workflows/verifier.yml/badge.svg)](https://github.com/jeremy-grosjean/jeremy-grosjean.fr/actions/workflows/verifier.yml) [![Site en ligne surveillé chaque matin](https://github.com/jeremy-grosjean/jeremy-grosjean.fr/actions/workflows/surveiller.yml/badge.svg)](https://github.com/jeremy-grosjean/jeremy-grosjean.fr/actions/workflows/surveiller.yml)

Site personnel de **Jérémy Grosjean**, technicien support informatique N1/N2 (près de 4 ans d'expérience : Bosch, Scopus), **disponible immédiatement en CDI (ou CDD)**, dans le privé ou la fonction publique, à Paris et en Île-de-France, Pontarlier ou Besançon.

**➜ [jeremy-grosjean.fr](https://jeremy-grosjean.fr)**

[![Vérifications](https://github.com/jeremy-grosjean/jeremy-grosjean.fr/actions/workflows/verifier.yml/badge.svg)](https://github.com/jeremy-grosjean/jeremy-grosjean.fr/actions/workflows/verifier.yml)

| Test | Note |
|---|---|
| [SSL Labs](https://www.ssllabs.com/ssltest/analyze.html?d=jeremy-grosjean.fr) | A- (A+ avec TLS 1.3, coupé par OVH depuis le 19/11/2026) |
| [Mozilla Observatory](https://developer.mozilla.org/fr/observatory/analyze?host=jeremy-grosjean.fr) | A+ (150/100) |
| [securityheaders.com](https://securityheaders.com/?q=jeremy-grosjean.fr&followRedirects=on) | A+ |
| [PageSpeed Insights](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fjeremy-grosjean.fr) | 100 · 100 · 100 (mobile et ordinateur) |

*Notes relevées le 28 octobre 2026.*

## Navigateurs et appareils

Le même code sert sur Windows, macOS, Linux (Debian, Ubuntu), Android, iPhone et iPad, du petit téléphone à l'écran 8K. La syntaxe et les styles sont adaptés à partir de Chrome et Edge 87, Firefox 78 et Safari 14 (`outils/preparer.py`). Essayé pour de vrai : Chromium 92 à 159, Firefox 91 à 162, moteur de Safari 15.4 et 26. Les tests automatiques passent dans Chromium, WebKit et Firefox (`.github/workflows/`).

## Ce que contient le site

- Page d'accueil animée (réseau interactif à la souris et au doigt), en **6 langues** : français, anglais, chinois simplifié et traditionnel, cantonais, coréen.
- **Un jeu, « Protéger le serveur »** (malware, DDoS, hameçonnage), et **20 mises en situation de technicien**, dont un **simulateur de support N1/N2** (tickets réalistes : DHCP, DNS, Active Directory, GPO, droits NTFS…), **« Trouve la panne »** (diagnostic réseau avec `ipconfig`, `ping` et `nslookup` simulés), un **quiz Active Directory et GPO**, **« Repère l'hameçonnage »** (e-mails inventés, indices révélés après chaque réponse) et **« Sous-réseaux express »** (calcul de sous-réseaux contre la montre). Les meilleurs scores restent dans le navigateur du visiteur.
- **Boîte à outils du technicien**, utilisable hors connexion : réponses types de tickets à copier, aide « incident ou demande » avec calcul de la priorité (impact × urgence), 16 fiches à envoyer aux usagers (12 pannes courantes : Wi-Fi, imprimante, mot de passe, VPN, caméra, second écran… ; puis OneDrive, double authentification…), un **arbre de dépannage** qui mène à la bonne fiche en deux touches, et chaque panne avec son adresse directe (`/#panne-wifi`) et sa fiche A5 à imprimer, QR code compris, et 265 commandes à copier pour l'invite de commandes (cmd), PowerShell, macOS et Linux, classées par thème, avec une recherche et un repère « Admin ».
- **Une seule case pour tout**, dès l’accueil : on décrit un problème avec ses mots, ou l’on colle un lien, un code d’erreur, un nom de fichier, une adresse réseau, des en-têtes d’e-mail ou l’annonce d’un ordinateur. Le bon outil s’ouvre, déjà rempli. Chaque outil a son adresse (`/#outil-arnaque`, `/#outil-d-perdu`…).
- **Base de 200 pannes** : la cause la plus fréquente, puis les bons gestes dans l’ordre, retrouvés avec les mots de tous les jours et malgré une faute de frappe. Utilisable hors connexion, imprimable avec son QR code.
- **Quinze dossiers pas à pas** (compte piraté, téléphone perdu, ordinateur neuf, sauvegarde…), à cocher ou à imprimer, un **bilan numérique** en douze questions, des **rappels** pour l’agenda et la liste de ses **appareils**. Tout reste dans le navigateur.
- **Outils pratiques** : ce message est-il une arnaque, l’intérieur d’un ordinateur à toucher, la fiche d’un ordinateur expliquée, une affiche à imprimer, un lien décortiqué, les en-têtes d’un e-mail, un calculateur de réseau, des accents réparés…
- **Tout chercher** (touche `/`) : la même case fouille les pages, les commandes, le jargon et l’**atelier** : 148 outils, dossiers, simulations et mini-jeux (codes d’erreur Windows, calculateur RAID, phrase de passe, DHCP et DNS animés, **assistant d’appel** qui rédige le ticket, journée au support en neuf décisions, mode examen, démineur…), avec des favoris et des records gardés sur l’appareil. **Dix séries** pour s’entraîner : 83 pannes, 42 procédures, 37 calculs, 70 commandes, 80 mots, 58 vrai ou faux, 36 messages, 200 raccourcis, 200 sigles et 100 dates ; une question ratée revient plus tard. L’atelier n’est chargé qu’à l’ouverture. Ses titres sont traduits dans les 6 langues, son contenu est en français.
- **Neige interactive** pendant les fêtes : on la chasse au doigt, à la souris ou en inclinant le téléphone ; elle tombe en bas de la page, puis quelqu’un vient la ramasser à la pelle, à la souffleuse, ou au chasse-neige s’il y en a trop. Sons fabriqués en direct, seulement si le visiteur active le son.
- **Décor et jeux des fêtes**, du 1er décembre à la reprise de janvier seulement, chaque année : descente en luge, attrape-cadeaux, bataille de boules de neige, feu d’artifice au doigt…
- **Moments de l’année** : une surprise à sa date, chaque année, sans rien à relancer (galette et sa fève, crêpe à faire sauter, dragon et enveloppes du Nouvel An lunaire, œufs de Pâques, coffre de la journée du mot de passe, éclipse du 2 août 2027, lune et lapin, lampe torche d’Halloween…). Pour les voir n’importe quand : [/#jour-crepe](https://jeremy-grosjean.fr/#jour-crepe), `/#jour-coffre`, `/#jour-eclipse`.
- **Le jargon expliqué** : les mots techniques (DNS, GPO, DKIM…) sont soulignés et donnent leur définition au toucher ; glossaire complet de 44 termes dans les 6 langues.
- **Terminal caché** (`Ctrl/⌘ + K`) : `help`, `outils`, `cv`, `ipcalc`, `dig`, `curl -I`, `whois`, `traceroute`, `define`, `device`, `neofetch`, `htop`, `secrets`…
- **Vue sur une page**, sans animation : [jeremy-grosjean.fr/#recruteur](https://jeremy-grosjean.fr/#recruteur). C'est aussi la fiche A4 imprimée avec `Ctrl/⌘ + P`.
- **Me contacter** : e-mail déjà rempli en un clic dans Gmail, Outlook, Outlook pro (Microsoft 365) ou Yahoo Mail, ou dans la messagerie de l'appareil. Ce sont de simples liens : rien ne passe par le site.
- **Page 404 jouable** : trois questions réseau pour que le paquet retrouve sa route.
- **[Déclaration d'accessibilité](https://jeremy-grosjean.fr/accessibilite.html)** (objectif WCAG 2.2 AA).
- **Supervision** : état du certificat TLS, des e-mails (MX, SPF, DMARC, TLS-RPT), de DNSSEC, du CAA et des méthodes HTTP, relevé automatiquement à chaque mise en ligne, avec la disponibilité sur 30 jours (UptimeRobot, relevée au moment de la mise en ligne) et un lien vers la [page de statut en direct](https://stats.uptimerobot.com/gHB6v8KF6j).
- **Quoi de neuf** : journal des évolutions, généré automatiquement depuis les commits à chaque mise en ligne.
- **Rapport de sécurité imprimable** (ou en PDF) : notes externes, protections, relevés DNS et e-mail, en-têtes HTTP.
- **Audit de sécurité animé**, mesures réelles de poids et de chargement, réglages d'accessibilité (taille du texte, contraste).
- Fonctionne **hors ligne** après une première visite, et s'installe comme une application. La copie prend aussi le relais si le serveur est en panne ou si le réseau ne répond pas en 3 secondes.

## Choix de sécurité et de confidentialité

- **0 cookie, 0 traceur, 0 requête vers un autre site, aucun formulaire** : le site ne collecte aucune donnée.
- En-têtes stricts : **CSP** `default-src 'none'` sans `unsafe-*`, **Trusted Types**, **HSTS**, COOP/COEP/CORP, `X-Frame-Options`, `Referrer-Policy: no-referrer`, `Permissions-Policy`.
- Aucun script en ligne. La feuille de style est intégrée à la page d'accueil au moment de la préparation (affichage plus rapide) et autorisée **uniquement par son empreinte SHA-256** dans la CSP : tout autre style injecté est bloqué.
- Aucune bibliothèque externe : **HTML, CSS et JavaScript écrits à la main**, sans framework ni dépendance.
- Adresse e-mail assemblée par le script (non lisible par les robots qui lisent le HTML).
- **Intégrité** : chaque fichier en ligne est comparé chaque matin à l'empreinte SHA-256 de celui qui a été publié ; la copie hors ligne refuse un fichier dont l'empreinte ne correspond pas.
- Serveur en **lecture seule** : seules les requêtes `GET` et `HEAD` sont acceptées, tout le reste est refusé (`405`).
- Domaine : **DNSSEC**, **SPF**, **DKIM**, **DMARC** (`quarantine`), **TLS-RPT**, **MTA-STS** (e-mails reçus obligatoirement chiffrés), **CAA** (seul Let's Encrypt peut émettre un certificat), fichier [`security.txt`](https://jeremy-grosjean.fr/.well-known/security.txt) dont la date d'expiration est contrôlée à chaque mise en ligne.

## Vérifications automatiques

Ma façon de travailler (tests, contrôles avant publication, retour arrière) est expliquée dans [METHODE.md](METHODE.md).

À chaque envoi sur GitHub, chaque semaine, et avant chaque mise en ligne, [GitHub Actions](.github/workflows/verifier.yml) lance :

- `outils/verifier.py` : HTML (langue, titre, identifiants uniques, textes alternatifs, aucun script ni style en ligne, comme l'exige la CSP), liens internes, syntaxe JavaScript, traductions complètes dans les 6 langues (et aucun texte écrasé par erreur), dates des moments de l’année jusqu’en 2030, séries sans question en double, QR codes des fiches, apostrophes typographiques, recherche de mots de passe, jetons ou clés privées, poids du site ;
- `outils/test_jeux.py` : les pages, les fenêtres et tous les jeux joués jusqu'au bout dans un vrai navigateur (Chromium), sur ordinateur, mobile et téléphone à l'horizontale, 18 tailles d'écran, plusieurs fréquences d'écran, et dans trois fuseaux horaires ;
- `outils/test_jeux.py --prod` : les mêmes tests sur la **version en ligne** (minifiée), avec les vrais en-têtes de sécurité du `.htaccess` (CSP, Trusted Types) ;
- `outils/test_serveur.py` : le `.htaccess` essayé sur un vrai Apache (compression, cache, en-têtes, redirections, méthodes refusées) ;
- **CodeQL** et **ESLint** : analyse de sécurité et relecture automatique du code.

Une faille à signaler ? Voir [SECURITY.md](SECURITY.md).

Les mêmes vérifications tournent aussi sur l'ordinateur avant chaque commit (`.githooks/`), et `publier.sh` refuse d'envoyer une version dont la vérification GitHub a échoué.

Aucun mot de passe ni clé n'est confié à GitHub.

## Organisation du dépôt

```
site/                     le site, tel qu'il est publié (version lisible)
  index.html              page d'accueil
  404.html                page d'erreur personnalisée
  mentions-legales.html   mentions légales et confidentialité
  accessibilite.html      déclaration d'accessibilité
  assets/                 styles, scripts, traductions (i18n.js, labs.js, labs2.js, labs3.js, labs4.js, labs5.js, labs6.js, labs7.js), fonts/ (police Sora, licence SIL OFL)
  sw.js                   service worker (mode hors ligne)
  .htaccess               en-têtes de sécurité et redirections (Apache)
.githooks/                vérifications avant chaque commit et format des messages de commit
docs/                     politique MTA-STS, publiée par GitHub Pages sur mta-sts.jeremy-grosjean.fr
outils/
  preparer.py             minifie, intègre la feuille de style (empreinte CSP), versionne, compresse et crée le zip
  brotli.js               compresse d'avance les textes en Brotli (17 % plus léger que gzip)
  empreintes.py           empreintes ?v=… anti-cache + génération du service worker
  publier.sh              tout en une commande : garde-fous, préparer, envoyer, vérifier, archiver
  restaurer.sh            retour à une version précédente du site (10 versions archivées)
  mettre-a-jour-site.sh   mise en ligne par SFTP, vérifications et annulation automatique
  qr.py                   générateur de QR code (sans dépendance)
  mode-poste.py           mode « en poste » : prêt, mais éteint ; s'allume et s'éteint à la main (on, off, etat)
  verifier.py             vérifications automatiques (HTML, liens, JS, traductions, secrets, poids)
  surveiller.py           surveillance du site en ligne (lancée chaque matin par GitHub Actions)
  apostrophes.py          apostrophes typographiques dans les textes affichés (--corriger pour réparer)
  test_jeux.py            test des pages et des jeux dans un navigateur
  test_serveur.py         test des règles du serveur (.htaccess) sur un vrai Apache
  ci/                     outils des vérifications : versions et empreintes exactes, réglages d'ESLint
  signer-security-txt.sh  signe security.txt avec ma clé PGP (source : outils/security.txt)
  cle-uptime.sh           enregistre la clé UptimeRobot en lecture seule (vérifiée, jamais affichée)
```

## Mise en ligne

Une seule commande :

```
bash outils/publier.sh
```

Avant d'envoyer quoi que ce soit, elle vérifie que tout est enregistré dans Git, relance les vérifications locales, contrôle que la vérification GitHub de ce commit est verte, et affiche ce qui a changé depuis la dernière mise en ligne. Ensuite, elle prépare la version en ligne (minification avec esbuild si présent, empreintes anti-cache, service worker), l'envoie par **SFTP** (le mot de passe est demandé à chaque fois et n'est jamais enregistré), relève la supervision, puis relit chaque fichier en ligne et le compare octet par octet, vérifie les en-têtes, les redirections, la page 404 et le refus des requêtes autres que `GET`/`HEAD`, et efface les restes des anciennes versions. En cas de panne, le `.htaccess` est retiré automatiquement. Pour finir, elle archive la version envoyée et signale si GitHub n'est pas à jour.

Si la vérification GitHub est encore en cours, le script patiente en affichant l'avancement test par test et le temps restant, puis prévient par une **notification sur le Mac**. Chaque mise en ligne reçoit un **numéro de version** (`v2026.10.30.1`, …) : étiquette dans Git, affichée en bas du site avec un lien vers le code correspondant.

Pour voir ce qui partirait en ligne sans rien envoyer :

```
bash outils/publier.sh --essai
```

En cas de problème après une mise en ligne, retour à la version précédente en une commande :

```
bash outils/restaurer.sh
```

Les deux étapes existent aussi séparément : `outils/preparer.py` puis `outils/mettre-a-jour-site.sh`.

L'hôte et l'identifiant SFTP ne sont **pas** dans ce dépôt : le script les lit dans un fichier privé, `~/.config/jeremy-grosjean/site.conf`, qui reste sur l'ordinateur. Le même fichier peut contenir, en option, une clé UptimeRobot **en lecture seule** (`JG_UPTIME_KEY`) pour afficher la disponibilité sur 30 jours.

## Droits

© 2026 Jérémy Grosjean. Tous droits réservés. Le code est visible pour présenter mon travail ; merci de me contacter avant toute réutilisation.

---

## English

Personal website of **Jérémy Grosjean**, level 1/2 IT support technician (almost 4 years of experience: Bosch, Scopus), **available now for a permanent (or fixed-term) job**, in the private or public sector, in Paris and the Île-de-France region, Pontarlier or Besançon.

- Hand-written HTML, CSS and JavaScript: **no framework, no dependency, no external request**.
- **6 languages**, a one-page recruiter view (also the printed A4 sheet), 17 mini-games (including server defense, a **level 1/2 IT support simulator**, a network fault-finding game and an Active Directory quiz), a hidden terminal (`ipcalc`, `dig`, `device`, `htop`…), service monitoring, offline mode.
- **0 cookies, 0 trackers, no forms.** Strict security headers (CSP without `unsafe-*`, Trusted Types, HSTS, COOP/COEP/CORP).
- Grades: **A+** on Mozilla Observatory and securityheaders.com, **A-** on SSL Labs while OVH keeps TLS 1.3 disabled (A+ otherwise); **100/100/100** on PageSpeed Insights.

Contact: use the « Contact me » button on [jeremy-grosjean.fr](https://jeremy-grosjean.fr).
