#!/usr/bin/env python3
"""Mode « en poste » : le site bascule tout seul le 4 janvier 2027 à minuit (heure de Paris), sans nommer l'employeur.

    python3 outils/mode-poste.py auto    # réglage normal : bascule à la date (dans le navigateur du visiteur)
    python3 outils/mode-poste.py on      # force « en poste » dès maintenant
    python3 outils/mode-poste.py off     # force « en recherche » (si la date change ou si le poste est annulé)
    python3 outils/mode-poste.py etat    # affiche le réglage et le mode actuel

Les textes affichés changent à la date, même sans nouvelle mise en ligne. L'aperçu de partage (LinkedIn, Teams), la fiche
contact et la description suivent à la première publication faite après cette date (outils/preparer.py).
"""
import shutil, sys, time
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
DEBUT = 1799017200  # 4 janvier 2027, 0 h, heure de Paris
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


LIGNES = {'auto': '  const POSTE = Date.now() >= Date.UTC(2027, 0, 3, 23);', 'on': '  const POSTE = true;', 'off': '  const POSTE = false;'}


def reglage():
    t = (SITE / 'assets/labs7.js').read_text(encoding='utf-8')
    return next((k for k, v in LIGNES.items() if v in t), 'auto')


def etat():
    r = reglage()
    return 'poste' if r == 'on' or (r == 'auto' and time.time() >= DEBUT) else 'recherche'


def appliquer(dossier):
    """Textes écrits dans la page, image de partage et fiche contact d'une copie du site (appelé par preparer.py)."""
    erreurs = []
    for fichier, avant, apres in REMPLACEMENTS:
        p = Path(dossier) / fichier
        texte = p.read_text(encoding='utf-8')
        if avant not in texte:
            erreurs.append(f'{fichier} : texte introuvable : {avant[:70]}…')
        p.write_text(texte.replace(avant, apres), encoding='utf-8')
    shutil.copyfile(DOSSIER / 'og-poste.jpg', Path(dossier) / 'og.jpg')
    return erreurs


def regler(mode):
    p = SITE / 'assets/labs7.js'
    t = p.read_text(encoding='utf-8')
    p.write_text(t.replace(LIGNES[reglage()], LIGNES[mode]), encoding='utf-8')
    print('✓ Réglage', mode, ': le site s’affiche en mode', 'en poste' if etat() == 'poste' else 'en recherche')
    print('  Ensuite : python3 outils/empreintes.py site && python3 outils/verifier.py, puis les tests et la publication habituelle.')


if __name__ == '__main__':
    arg = sys.argv[1] if len(sys.argv) > 1 else 'etat'
    if arg in LIGNES:
        regler(arg)
    else:
        print('Réglage :', reglage(), '· mode actuel :', 'en poste' if etat() == 'poste' else 'en recherche')
