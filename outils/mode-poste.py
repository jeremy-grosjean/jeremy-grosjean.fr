#!/usr/bin/env python3
"""Mode « en poste » : prêt, mais éteint. Le site reste « en recherche » tant que « on » n'est pas lancé ; aucune date ne le fait basculer.

    python3 outils/mode-poste.py on      # passe « en poste », sans nommer l'employeur
    python3 outils/mode-poste.py off     # repasse « en recherche »
    python3 outils/mode-poste.py etat    # affiche le mode actuel

Les textes affichés, l'aperçu de partage (LinkedIn, Teams), la fiche contact et la description changent ensemble, à la publication suivante.
Pendant 30 jours, chaque visiteur voit une fois la ligne « Recherche un CDI… » se barrer puis se réécrire (moments.js).
"""
import datetime, re, shutil, sys
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
SITE, DOSSIER = RACINE / 'site', RACINE / 'outils' / 'mode-poste'

# (fichier, texte en mode recherche, texte en mode poste)
REMPLACEMENTS = [
    ('index.html', '<meta name="description" content="Jérémy Grosjean, technicien support informatique. Disponible immédiatement, en CDI (ou CDD) : support N1/N2, postes Windows, Microsoft 365, Active Directory.">',
                   '<meta name="description" content="Jérémy Grosjean, technicien de support et d’assistance informatiques : support N1/N2, postes Windows, Microsoft 365, Active Directory.">'),
    ('index.html', '<meta property="og:description" content="Disponible immédiatement, en CDI (ou CDD) · près de 4 ans en support informatique, dont près de 3 ans chez Bosch.">',
                   '<meta property="og:description" content="Technicien de support et d’assistance informatiques · près de 4 ans en support informatique, dont près de 3 ans chez Bosch.">'),
    ('index.html', '<meta property="og:image:alt" content="Jérémy Grosjean, technicien support informatique, disponible immédiatement en CDI (ou CDD)">',
                   '<meta property="og:image:alt" content="Jérémy Grosjean, technicien support informatique, en poste">'),
    ('index.html', '<span data-i="availLine">Disponible immédiatement · CDI (ou CDD)</span>', '<span data-i="availLine">En poste · support et assistance informatiques</span>'),
    ('index.html', '<li><span class="st wait">[  ..  ]</span> <span><span class="b-l">Recherche un CDI (ou un CDD) de technicien support</span><span class="b-c">CDI (ou CDD) recherché</span></span></li>',
                   '<li><span class="st ok">[  OK  ]</span> <span>En poste : support informatique en université</span></li>'),
    ('index.html', '<span data-i="fmAvail">Disponible immédiatement · CDI (ou CDD)</span>', '<span data-i="fmAvail">En poste · université parisienne</span>'),
    ('index.html', '<p class="brief-sub" id="briefSub">Technicien support informatique · CDI (ou CDD)</p>', '<p class="brief-sub" id="briefSub">Technicien de support et d’assistance informatiques</p>'),
    ('contact.vcf', 'NOTE:Technicien support informatique · disponible immédiatement en CDI (ou CDD).', 'NOTE:Technicien de support et d’assistance informatiques.'),
]


LIGNE = re.compile(r'  const POSTE = (\d+);')  # 0 : en recherche ; sinon la date d'activation (AAAAMMJJ)


def depuis():
    return int(LIGNE.search((SITE / 'assets/labs7.js').read_text(encoding='utf-8'))[1])


def etat():
    return 'poste' if depuis() else 'recherche'


def appliquer(dossier):
    """Textes écrits dans la page, image de partage et fiche contact d'une copie du site (appelé par preparer.py)."""
    erreurs = []
    for fichier, avant, apres in [*REMPLACEMENTS, ('index.html', '<html lang="fr">', f'<html lang="fr" class="mode-poste" data-poste="{depuis()}">')]:
        p = Path(dossier) / fichier
        texte = p.read_text(encoding='utf-8')
        if avant not in texte:
            erreurs.append(f'{fichier} : texte introuvable : {avant[:70]}…')
        p.write_text(texte.replace(avant, apres), encoding='utf-8')
    shutil.copyfile(DOSSIER / 'og-poste.jpg', Path(dossier) / 'og.jpg')
    return erreurs


def regler(jour):
    p = SITE / 'assets/labs7.js'
    p.write_text(LIGNE.sub(f'  const POSTE = {jour};', p.read_text(encoding='utf-8')), encoding='utf-8')
    print('✓ Le site s’affichera en mode', 'en poste' if jour else 'en recherche', 'à la prochaine publication')
    print('  Ensuite : python3 outils/empreintes.py site && python3 outils/verifier.py, puis les tests et la publication habituelle.')


if __name__ == '__main__':
    arg = sys.argv[1] if len(sys.argv) > 1 else 'etat'
    if arg in ('on', 'off'):
        regler(f'{datetime.date.today():%Y%m%d}' if arg == 'on' else 0)
    else:
        print('Mode actuel :', 'en poste' if etat() == 'poste' else 'en recherche')
