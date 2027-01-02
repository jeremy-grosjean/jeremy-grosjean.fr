# Ajoute une empreinte (?v=…) aux fichiers CSS/JS/icônes et régénère le service worker.
# Ainsi, chaque mise à jour est vue immédiatement par les navigateurs, sans vieux cache.
# Utilisation : python3 outils/empreintes.py [dossier]   (par défaut : site/)
import hashlib, json, pathlib, re, sys
ICI = pathlib.Path(__file__).resolve().parent
RACINE = pathlib.Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else ICI.parent / 'site'

def empreinte(f):
    return hashlib.sha256((RACINE / f).read_bytes()).hexdigest()[:10]

def versionner(page, fichiers):
    html = (RACINE / page).read_text()
    for f in fichiers:
        if not (RACINE / f).exists():
            continue  # version en ligne : textes rangés par langue, script de départ intégré à la page
        html = re.sub(r'(/' + re.escape(f) + r')(\?v=[0-9a-f]+)?"', r'\1?v=' + empreinte(f) + '"', html)
    (RACINE / page).write_text(html)

versionner('assets/app.css', ['assets/fonts/sora.woff2'])  # d'abord : l'empreinte de la feuille de style en dépend
versionner('index.html', ['assets/fonts/sora.woff2', 'assets/jg.webp', 'qr.svg', 'qr-contact.svg', 'assets/app.css', 'assets/depart.js', 'assets/outils.js', 'assets/i18n.js', 'assets/labs.js', 'assets/labs2.js', 'assets/labs3.js', 'assets/labs4.js', 'assets/labs5.js', 'assets/labs6.js', 'assets/labs7.js', 'assets/labs8.js', 'assets/labs9.js', 'assets/neige.js', 'assets/plus.js', 'assets/atelier.js', 'assets/metier.js', 'assets/series.js', 'assets/trousse.js', 'assets/base.js', 'assets/dossiers.js', 'assets/pratique.js', 'assets/fiches.js', 'assets/fetes.js', 'assets/moments.js', 'assets/hiver.js', 'assets/bonhomme.js', 'assets/bruits.js', 'assets/voix.js', 'assets/noel.js', 'assets/traineau.js', 'assets/news.js', 'assets/app.js', 'favicon.ico', 'favicon.svg', 'apple-touch-icon.png', 'site.webmanifest'])
versionner('404.html', ['assets/404.css', 'assets/404.js', 'favicon.ico', 'favicon.svg'])
versionner('mentions-legales.html', ['assets/legal.css', 'assets/legal.js', 'favicon.ico', 'favicon.svg'])
versionner('accessibilite.html', ['assets/legal.css', 'assets/a11y.js', 'favicon.ico', 'favicon.svg'])

# Service worker : liste des fichiers gardés hors ligne + version = empreinte de tout le site
urls = ['/', '/mentions-legales.html', '/accessibilite.html', '/404.html']
for page in ['index.html', 'mentions-legales.html', 'accessibilite.html', '404.html']:
    for u in re.findall(r'(?:href|src)="(/[^"#]+)"', (RACINE / page).read_text()):
        if u.endswith('.html') or u == '/' or u.startswith('/.well-known') or u.endswith('.vcf') or re.match(r'/assets/(bruits|voix|moments|series|bonhomme)\.js', u):  # gros et rarement utiles : gardés hors ligne après leur premier usage
            continue
        if u not in urls:
            urls.append(u)
langues = ['/assets/l/' + f.name + '?v=' + empreinte('assets/l/' + f.name) for f in sorted((RACINE / 'assets' / 'l').glob('*.js'))]
urls += [u for u in langues if u.startswith('/assets/l/fr.js')]  # français : toujours là ; les autres langues sont gardées dès qu'on les affiche
for extra in ['/icon-192.png', '/assets/status.js']:  # og.jpg : lu par LinkedIn, Teams…, jamais par le navigateur du visiteur
    if extra not in urls:
        urls.append(extra)
modele = (ICI / 'sw.template.js').read_text()
tout = hashlib.sha256(modele.encode())  # une nouvelle version du service worker a toujours sa propre copie locale
for f in sorted(p for p in RACINE.rglob('*') if p.is_file() and p.name != 'sw.js'):
    tout.update(str(f.relative_to(RACINE)).encode()); tout.update(f.read_bytes())
(RACINE / 'sw.js').write_text(modele.replace('__VERSION__', tout.hexdigest()[:12]).replace('__PRECACHE__', json.dumps(urls)).replace('__LANGUES__', json.dumps(langues)))
print('Empreintes à jour, service worker', tout.hexdigest()[:12], '·', len(urls), 'fichiers hors ligne')
