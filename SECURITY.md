# Politique de sécurité

Ce dépôt contient le code du site [jeremy-grosjean.fr](https://jeremy-grosjean.fr) et les scripts qui le mettent en ligne. Seule la version en ligne, la plus récente, est suivie : son numéro est affiché en bas du site.

## Signaler une faille

- **En privé sur GitHub**, de préférence : onglet **Security** de ce dépôt, puis **Report a vulnerability**.
- **Par e-mail**, à l'adresse indiquée dans [security.txt](https://jeremy-grosjean.fr/.well-known/security.txt).

Merci de décrire la page concernée, les étapes pour reproduire le problème et ses conséquences possibles, et de ne pas en parler publiquement avant la correction.

Hors périmètre : l'hébergement (OVHcloud) et GitHub eux-mêmes. Merci d'éviter les tests de charge.

## Ce qui protège déjà le site

- Aucun compte, aucun formulaire, aucune base de données, aucun cookie : il n'y a rien à voler ni à détourner.
- Politique de sécurité stricte (CSP sans `unsafe-*`, Trusted Types), serveur en lecture seule, HTTPS obligatoire.
- Code relu à chaque envoi par CodeQL et ESLint ; outils des vérifications désignés par leur empreinte exacte.
- Chaque fichier en ligne est comparé chaque matin à celui qui a été publié (empreintes SHA-256 dans l'étiquette de version).

---

## English

Please report vulnerabilities privately: **Security** tab of this repository, then **Report a vulnerability**, or by e-mail at the address given in [security.txt](https://jeremy-grosjean.fr/.well-known/security.txt). Only the latest online version is supported. Please avoid load testing, and give me time to fix the problem before publishing it.
