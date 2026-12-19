#!/usr/bin/env python3
"""Bascule le site entre « en recherche » et « en poste » en une seule fois.

    python3 outils/mode-poste.py on      # passe en mode « en poste » (version discrète : « une université parisienne »)
    python3 outils/mode-poste.py off     # revient au mode « en recherche »
    python3 outils/mode-poste.py etat    # affiche le mode actuel

Ce qui change : la ligne POSTE de site/assets/labs7.js (tous les textes des 6 langues), la description du site
(Google et partage), l'image de partage site/og.jpg, la note de la fiche contact site/contact.vcf, et les textes
écrits directement dans site/index.html (lus avant le chargement du code).
Ensuite : python3 outils/empreintes.py site ; python3 outils/verifier.py ; tests ; publication habituelle.
Préparé le 19/12/2026 (lot 91), non activé.
"""
import shutil, sys
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
SITE, DOSSIER = RACINE / 'site', RACINE / 'outils' / 'mode-poste'

# (fichier, texte en mode recherche, texte en mode poste)
REMPLACEMENTS = [
    ('assets/labs7.js', '  const POSTE = false;', '  const POSTE = true;'),
    ('index.html', '<meta name="description" content="Jérémy Grosjean, technicien support informatique. Disponible immédiatement, en CDI (ou CDD) : support N1/N2, postes Windows, Microsoft 365, Active Directory.">',
                   '<meta name="description" content="Jérémy Grosjean, technicien de support et d’assistance informatiques : support N1/N2, postes Windows, Microsoft 365, Active Directory.">'),
    ('index.html', '<meta property="og:description" content="Disponible immédiatement, en CDI (ou CDD) · près de 4 ans en support informatique, dont près de 3 ans chez Bosch.">',
                   '<meta property="og:description" content="Technicien de support et d’assistance informatiques · près de 4 ans en support informatique, dont près de 3 ans chez Bosch.">'),
    ('index.html', '<meta property="og:image:alt" content="Jérémy Grosjean, technicien support informatique, disponible immédiatement en CDI (ou CDD)">',
                   '<meta property="og:image:alt" content="Jérémy Grosjean, technicien support informatique, en poste">'),
    ('index.html', '<span data-i="availLine">Disponible immédiatement · CDI (ou CDD)</span>', '<span data-i="availLine">En poste · support et assistance informatiques</span>'),
    ('index.html', '<li><span class="st wait">[  ..  ]</span> <span>Recherche un CDI (ou un CDD) de technicien support</span></li>',
                   '<li><span class="st ok">[  OK  ]</span> <span>En poste : support informatique en université</span></li>'),
    ('index.html', '<span data-i="fmAvail">Disponible immédiatement · CDI (ou CDD)</span>', '<span data-i="fmAvail">En poste · université parisienne</span>'),
    ('index.html', '<p class="brief-sub" id="briefSub">Technicien support informatique · CDI (ou CDD)</p>', '<p class="brief-sub" id="briefSub">Technicien de support et d’assistance informatiques</p>'),
    ('contact.vcf', 'NOTE:Technicien support informatique · disponible immédiatement en CDI (ou CDD).', 'NOTE:Technicien de support et d’assistance informatiques.'),
]


def etat():
    return 'poste' if '  const POSTE = true;' in (SITE / 'assets/labs7.js').read_text(encoding='utf-8') else 'recherche'


def basculer(vers_poste):
    erreurs = []
    for fichier, recherche, poste in REMPLACEMENTS:
        p = SITE / fichier
        texte = p.read_text(encoding='utf-8')
        avant, apres = (recherche, poste) if vers_poste else (poste, recherche)
        if apres in texte:
            continue  # déjà dans le bon mode
        n = texte.count(avant)
        if n == 0:
            erreurs.append(f'{fichier} : texte introuvable : {avant[:70]}…')
            continue
        p.write_text(texte.replace(avant, apres), encoding='utf-8')
    if erreurs:
        print('✗ Bascule incomplète, à vérifier :'); [print('  ' + e) for e in erreurs]; sys.exit(1)
    shutil.copyfile(DOSSIER / ('og-poste.jpg' if vers_poste else 'og-recherche.jpg'), SITE / 'og.jpg')
    print('✓ Mode', 'en poste' if vers_poste else 'en recherche', 'appliqué.')
    print('  Ensuite : python3 outils/empreintes.py site && python3 outils/verifier.py, puis les tests et la publication habituelle.')


if __name__ == '__main__':
    arg = sys.argv[1] if len(sys.argv) > 1 else 'etat'
    if arg == 'on':
        basculer(True)
    elif arg == 'off':
        basculer(False)
    else:
        print('Mode actuel :', 'en poste' if etat() == 'poste' else 'en recherche')
