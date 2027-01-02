# Prépare la version en ligne : copie de site/, minification (esbuild, si disponible), empreintes, zip.
# Utilisation : python3 outils/preparer.py   →   crée ~/Downloads/jeremy-grosjean-site.zip
import pathlib, re, shutil, subprocess, sys, zipfile
ICI = pathlib.Path(__file__).resolve().parent
SOURCES, DIST = ICI.parent / 'site', ICI.parent / 'dist'
ZIP = pathlib.Path.home() / 'Downloads' / 'jeremy-grosjean-site.zip'

subprocess.run([sys.executable, str(ICI / 'empreintes.py'), str(SOURCES)], check=True)
if DIST.exists():
    shutil.rmtree(DIST)
shutil.copytree(SOURCES, DIST, ignore=shutil.ignore_patterns('.DS_Store'))

# Mode « en poste » (seulement après « python3 outils/mode-poste.py on ») : page, image de partage et fiche contact
import importlib.util
_s = importlib.util.spec_from_file_location('mode_poste', ICI / 'mode-poste.py'); mode_poste = importlib.util.module_from_spec(_s); _s.loader.exec_module(mode_poste)
def poste():
    if mode_poste.etat() == 'poste':
        manques = mode_poste.appliquer(DIST)
        print('Mode en poste appliqué' + (' ; à vérifier : ' + ' ; '.join(manques) if manques else ''))
poste()

# Textes rangés par langue (outils/langues.js) : un visiteur télécharge les textes de SA langue, pas des six
def secours(raison):
    print('Textes non rangés par langue (' + raison + ') : le site part avec les 6 langues d’un coup, il fonctionne pareil, un peu plus lourd')
    shutil.rmtree(DIST); shutil.copytree(SOURCES, DIST, ignore=shutil.ignore_patterns('.DS_Store')); poste()
if shutil.which('node'):
    r = subprocess.run(['node', str(ICI / 'langues.js'), str(DIST)], capture_output=True, text=True)
    print(r.stdout.strip()) if r.returncode == 0 else secours((r.stderr.strip().splitlines() or ['erreur'])[-1] if 'Error:' not in r.stderr else re.search(r'Error: (.*)', r.stderr)[1])
else:
    secours('node absent')

# Navigateurs visés : la syntaxe et les styles sont adaptés à ces versions et à toutes les suivantes
CIBLES = 'chrome87,edge88,firefox78,safari14,ios14'
# « destructuring » : ces navigateurs la comprennent, mais esbuild récent (0.28) croit que Safari 14 ne la connaît pas et refuse le fichier
esbuild = shutil.which('esbuild')
if esbuild:
    for f in sorted((DIST / 'assets').rglob('*')):
        if f.suffix in ('.js', '.css') and f.name != 'status.js':
            subprocess.run([esbuild, str(f), '--minify', '--charset=utf8', '--target=' + CIBLES, '--supported:destructuring=true', '--legal-comments=none',
                            '--log-level=warning', '--outfile=' + str(f), '--allow-overwrite'], check=True)
    print('Fichiers minifiés avec esbuild')
else:
    print('esbuild absent : fichiers envoyés non minifiés (le site fonctionne de la même façon)')

# Feuille de style intégrée à la page d'accueil : plus de requête qui bloque l'affichage.
# Sécurité intacte : la CSP n'autorise que CE style précis, grâce à son empreinte SHA-256 (pas de 'unsafe-inline').
import base64, hashlib
page = DIST / 'index.html'
html = page.read_text()
css = (DIST / 'assets' / 'app.css').read_text().strip()
lien = re.compile(r'<link rel="stylesheet" href="/assets/app\.css(\?v=[0-9a-f]+)?">')
if lien.search(html) and '</style' not in css:
    html = lien.sub(lambda m: '<style>' + css + '</style>', html, count=1)
    page.write_text(html)
    empreinte = base64.b64encode(hashlib.sha256(css.encode('utf-8')).digest()).decode()
    ht = DIST / '.htaccess'
    regles = ht.read_text()
    assert regles.count("style-src 'self';") == 1, 'CSP inattendue dans .htaccess'
    ht.write_text(regles.replace("style-src 'self';", "style-src 'self' 'sha256-" + empreinte + "';"))
    print('Feuille de style intégrée à la page, autorisée par son empreinte sha256-' + empreinte[:12] + '…')

# Petit script de départ (thème, langue, nom) : intégré à la page lui aussi, avec l'adresse exacte des textes de chaque langue.
# Même règle : la CSP n'autorise que CE script précis, par son empreinte (toujours pas de 'unsafe-inline').
depart = (DIST / 'assets' / 'depart.js').read_text().strip()
textes = {f.stem: '/assets/l/' + f.name + '?v=' + hashlib.sha256(f.read_bytes()).hexdigest()[:10] for f in sorted((DIST / 'assets' / 'l').glob('*.js'))} if (DIST / 'assets' / 'l').exists() else {}
balise = re.compile(r'<script src="/assets/depart\.js(\?v=[0-9a-f]+)?"></script>')
html = page.read_text()
if balise.search(html) and '</script' not in depart:
    marque = re.compile(r'\btextes:([A-Za-z_$][\w$]*)\b|\btextes: (TEXTES)\b')
    if textes:
        m = marque.search(depart); assert m, 'depart.js : liste des textes introuvable'
        nom = m[1] or m[2]
        depart, n = re.subn(r'(\b' + re.escape(nom) + r'\s*=\s*)\{\}', lambda x: x[1] + __import__('json').dumps(textes), depart, count=1)
        assert n == 1, 'depart.js : liste des textes non remplie'
    page.write_text(balise.sub(lambda m: '<script>' + depart + '</script>', html, count=1))
    empreinte = base64.b64encode(hashlib.sha256(depart.encode('utf-8')).digest()).decode()
    ht = DIST / '.htaccess'
    regles = ht.read_text()
    assert regles.count("script-src 'self';") == 1, 'CSP inattendue dans .htaccess'
    ht.write_text(regles.replace("script-src 'self';", "script-src 'self' 'sha256-" + empreinte + "';"))
    (DIST / 'assets' / 'depart.js').unlink()
    print('Script de départ intégré à la page, autorisé par son empreinte sha256-' + empreinte[:12] + '…')

# Journal « Quoi de neuf » : les derniers commits du dépôt, rangés par type (feat, fix, perf, sec)
import json
TYPES = {'feat': 'new', 'fix': 'fix', 'perf': 'perf', 'sec': 'sec', 'security': 'sec'}
IGNORES = ('docs', 'chore', 'test', 'tests', 'ci', 'refactor', 'style', 'build')
try:
    sortie = subprocess.run(['git', '-C', str(ICI.parent), 'log', '--no-merges', '-n', '40', '--format=%cs%x09%s'],
                            capture_output=True, text=True, check=True).stdout
    news = []
    # Textes écrits pour les recruteurs (outils/nouveautes.json) à la place des messages de commit, plus techniques
    try:
        PUBLIC = json.loads((ICI / 'nouveautes.json').read_text(encoding='utf-8'))
    except (OSError, ValueError):
        PUBLIC = {}
    for ligne in sortie.splitlines():
        date, _, sujet = ligne.partition('\t')
        m = re.match(r'^(\w+)(\([^)]*\))?!?:\s*(.+)$', sujet)
        if m and m.group(1).lower() in IGNORES:
            continue
        if sujet.lower().startswith(('initial commit', 'merge')):
            continue
        genre, texte = (TYPES.get(m.group(1).lower(), 'misc'), m.group(3)) if m else ('misc', sujet)
        # null : rien à dire aux visiteurs. Une liste : plusieurs nouveautés dans le même commit, chacune [texte, adresse à ouvrir dans le site]
        public = PUBLIC.get(texte, texte)
        if public is None:
            continue
        for x in public if isinstance(public, list) else [[public, '']]:
            dit = (x[0][:1].upper() + x[0][1:]).replace("'", '’')
            if not any(n['t'] == dit for n in news):
                news.append({'d': date, 'k': genre, 't': dit, **({'o': x[1]} if x[1] else {})})
        if len(news) >= 12:
            break
    (DIST / 'assets' / 'news.js').write_text('/* Journal des nouveautés, généré le ' + news[0]['d'] + ' */\nwindow.JG_NEWS = '
                                             + json.dumps(news, ensure_ascii=False) + ';\n' if news else (DIST / 'assets' / 'news.js').read_text())
    print('Journal des nouveautés :', len(news), 'entrées')
    # Numéro de version de cette mise en ligne (fourni par publier.sh), affiché en bas du site avec un lien vers le code
    import os
    v, sha = os.environ.get('JG_VERSION', ''), os.environ.get('JG_VERSION_SHA', '')
    if re.fullmatch(r'v\d{4}\.\d{2}\.\d{2}\.\d+', v) and re.fullmatch(r'[0-9a-f]{40}', sha):
        with open(DIST / 'assets' / 'news.js', 'a', encoding='utf-8') as f:
            f.write('window.JG_VERSION = ' + json.dumps({'v': v, 'url': 'https://github.com/jeremy-grosjean/jeremy-grosjean.fr/commit/' + sha}) + ';\n')
        print('Version affichée en bas du site :', v)
    # Gâteau du 28 octobre (moments.js) : les douze derniers mois du site en deux chiffres
    import datetime
    git = lambda *a: subprocess.run(['git', '-C', str(ICI.parent), *a], capture_output=True, text=True).stdout.split()
    il_y_a_un_an = datetime.date.today() - datetime.timedelta(days=365)
    versions = [t for t in git('tag') if re.fullmatch(r'v\d{4}\.\d{2}\.\d{2}\.\d+', t) and datetime.date(*map(int, t[1:].split('.')[:3])) > il_y_a_un_an]
    if versions:
        with open(DIST / 'assets' / 'news.js', 'a', encoding='utf-8') as f:
            f.write('window.JG_AN = ' + json.dumps({'v': len(versions), 'm': int((git('rev-list', '--count', '--since=' + il_y_a_un_an.isoformat(), 'HEAD') or ['0'])[0])}) + ';\n')
except (OSError, subprocess.CalledProcessError, IndexError):
    print('Journal des nouveautés : git indisponible, journal inchangé')

subprocess.run([sys.executable, str(ICI / 'empreintes.py'), str(DIST)], check=True)

# Fichiers compressés d'avance (Brotli), à côté des originaux : le serveur envoie l'un ou l'autre selon le navigateur
br = subprocess.run(['node', str(ICI / 'brotli.js'), str(DIST)], capture_output=True, text=True) if shutil.which('node') else None
if br and br.returncode == 0:
    print(br.stdout.strip())
else:
    for f in DIST.rglob('*.br'):
        f.unlink()
    print('Compression Brotli non préparée (' + ((br.stderr.strip().splitlines() or ['erreur'])[-1] if br else 'node absent') + ') : le serveur compresse en gzip, comme avant')
ZIP.parent.mkdir(parents=True, exist_ok=True)
with zipfile.ZipFile(ZIP, 'w', zipfile.ZIP_DEFLATED) as z:
    for f in sorted(DIST.rglob('*')):
        if f.is_file():
            z.write(f, f.relative_to(DIST))
import os
print('Prêt :', ZIP) if os.environ.get('JG_PUBLIER') else print('Prêt :', ZIP, '→ lancez ensuite outils/mettre-a-jour-site.sh')
