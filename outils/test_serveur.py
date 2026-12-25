# Règles du serveur (site/.htaccess) essayées sur un vrai Apache, lancé le temps du test puis arrêté :
# compression, cache, en-têtes de sécurité, redirections, méthodes refusées, fichiers cachés, page 404.
#   python3 outils/preparer.py && python3 outils/test_serveur.py        (lancé aussi par GitHub Actions)
# Apache doit être installé (« apache2 » sur Linux, « httpd » déjà présent sur Mac). Rien n'est modifié sur l'ordinateur.
import base64, gzip, hashlib, http.client, pathlib, re, shutil, socket, subprocess, sys, tempfile, time

DIST = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else pathlib.Path(__file__).resolve().parent.parent / 'dist').resolve()
APACHE = shutil.which('apache2') or shutil.which('httpd') or next((p for p in ('/usr/sbin/apache2', '/usr/sbin/httpd') if pathlib.Path(p).exists()), None)
MODULES = next((d for d in ('/usr/lib/apache2/modules', '/usr/libexec/apache2', '/usr/lib64/httpd/modules') if pathlib.Path(d).is_dir()), None)
if not APACHE or not MODULES:
    sys.exit('✗ Apache introuvable : « sudo apt-get install apache2 » (Linux) ; sur Mac, il est déjà installé')
if not (DIST / 'index.html').exists():
    sys.exit(f'✗ {DIST} absent : lancez d’abord python3 outils/preparer.py')
problemes = []


def verifie(vrai, message):
    if not vrai:
        problemes.append(message); print('  ✗ ' + message)


def bilan(message):
    """Affiche ✓ seulement si aucun problème n'est apparu depuis le bilan précédent."""
    if len(problemes) == bilan.vus: print('  ✓ ' + message)
    bilan.vus = len(problemes)


bilan.vus = 0


def libre():
    with socket.socket() as s:
        s.bind(('127.0.0.1', 0)); return s.getsockname()[1]


with tempfile.TemporaryDirectory(prefix='jg-serveur-') as tmp:
    T = pathlib.Path(tmp); T.chmod(0o755); shutil.copytree(DIST, T / 'www'); HTTPS, HTTP = libre(), libre()
    (T / 'www' / '.cache').write_text('secret'); (T / 'www' / '.well-known' / 'acme-challenge').mkdir(parents=True); (T / 'www' / '.well-known' / 'acme-challenge' / 'essai').write_text('ok')
    noms = 'mpm_event mpm_prefork unixd authn_core authz_core authz_host mime dir rewrite headers deflate filter setenvif negotiation autoindex log_config'.split()
    presents = [n for n in noms if (pathlib.Path(MODULES) / f'mod_{n}.so').exists()]
    if 'mpm_event' in presents and 'mpm_prefork' in presents: presents.remove('mpm_prefork')
    racine = subprocess.run(['id', '-u'], capture_output=True, text=True).stdout.strip() == '0'
    (T / 'httpd.conf').write_text('\n'.join([f'LoadModule {n}_module {MODULES}/mod_{n}.so' for n in presents] + [
        f'ServerRoot "{T}"', f'PidFile {T}/pid', f'ErrorLog {T}/erreurs.txt', 'ServerName jeremy-grosjean.fr', *(['User nobody', 'Group ' + ('nogroup' if pathlib.Path('/etc/debian_version').exists() else 'nobody')] if racine else []),
        f'Listen 127.0.0.1:{HTTPS}', f'Listen 127.0.0.1:{HTTP}',
        'TypesConfig ' + ('/etc/mime.types' if pathlib.Path('/etc/mime.types').exists() else '/etc/apache2/mime.types' if pathlib.Path('/etc/apache2/mime.types').exists() else '/dev/null'),
        'AddLanguage br .br',  # réglage habituel d'Apache : le breton
        f'DocumentRoot "{T}/www"', f'<Directory "{T}/www">', 'Options Indexes FollowSymLinks', 'AllowOverride All', 'Require all granted', '</Directory>',
        # deux adresses : la première joue le rôle du HTTPS, la seconde celui du port 80
        f'<VirtualHost 127.0.0.1:{HTTPS}>', 'UseCanonicalPhysicalPort On', '</VirtualHost>',
        f'<VirtualHost 127.0.0.1:{HTTP}>', 'ServerName jeremy-grosjean.fr:80', 'UseCanonicalName On', '</VirtualHost>', '']))
    essai = subprocess.run([APACHE, '-f', str(T / 'httpd.conf'), '-t'], capture_output=True, text=True)
    if essai.returncode:
        sys.exit('✗ configuration d’essai refusée par Apache :\n' + essai.stderr)
    serveur = subprocess.Popen([APACHE, '-f', str(T / 'httpd.conf'), '-DFOREGROUND'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        for _ in range(50):
            try: socket.create_connection(('127.0.0.1', HTTPS), 1).close(); break
            except OSError: time.sleep(.1)

        def lire(chemin, methode='GET', accepte=None, hote='jeremy-grosjean.fr', port=None, corps=None):
            c = http.client.HTTPConnection('127.0.0.1', port or HTTPS, timeout=10)
            c.putrequest(methode, chemin, skip_host=True, skip_accept_encoding=True); c.putheader('Host', hote)
            if accepte: c.putheader('Accept-Encoding', accepte)
            if corps is not None: c.putheader('Content-Length', str(len(corps)))
            c.endheaders(corps); r = c.getresponse(); b = r.read(); e = {}
            for k, v in r.getheaders(): e[k.lower()] = e[k.lower()] + ', ' + v if k.lower() in e else v
            c.close(); return r.status, e, b

        NAVIGATEUR = 'gzip, deflate, br, zstd'
        fichiers = sorted(p.relative_to(DIST).as_posix() for p in DIST.rglob('*') if p.is_file() and p.name not in ('.htaccess', '.DS_Store') and p.suffix != '.br')
        br = 0
        for f in fichiers:
            original = (DIST / f).read_bytes(); chemins = ['/' + f] + (['/'] if f == 'index.html' else [])
            for u in chemins:
                code, e, b = lire(u); verifie(code == 200 and b == original, f'{u} : contenu différent ou code {code}'); genre = e.get('content-type', '')
                code, e, b = lire(u, accepte='gzip'); verifie(code == 200 and (gzip.decompress(b) if e.get('content-encoding') == 'gzip' else b) == original, f'{u} : contenu gzip différent')
                code, e, b = lire(u, accepte=NAVIGATEUR); jumeau = DIST / (f + '.br')
                if jumeau.exists():
                    br += 1
                    verifie(code == 200 and e.get('content-encoding') == 'br' and b == jumeau.read_bytes(), f'{u} : le fichier Brotli n’est pas envoyé ({code}, {e.get("content-encoding")})')
                    verifie(e.get('content-type') == genre and 'accept-encoding' in e.get('vary', '').lower() and 'content-language' not in e, f'{u} : en-têtes du fichier Brotli incorrects ({e.get("content-type")}, Vary {e.get("vary")}, {e.get("content-language")})')
                else: verifie(e.get('content-encoding') != 'br', f'{u} : Brotli annoncé sans fichier')
                for accepte in (None, NAVIGATEUR):
                    _, e, _ = lire(u + '?v=0123456789', accepte=accepte); an = 'immutable' in e.get('cache-control', '')
                    attendu = bool(re.search(r'\.(css|js|png|svg|ico|webmanifest|woff2?|webp|jpg)$', u)) and f != 'sw.js'
                    verifie(an == attendu, f'{u}?v= : cache « {e.get("cache-control")} » inattendu'); _, e, _ = lire(u, accepte=accepte)
                    verifie(e.get('cache-control') == 'no-cache', f'{u} : cache « {e.get("cache-control")} » (no-cache attendu)')
        bilan(f'{len(fichiers)} fichiers relus sans compression, en gzip et comme un navigateur ({br} en Brotli), avec leur durée de cache')

        PROTECTIONS = {'content-security-policy': "default-src 'none'", 'x-frame-options': 'DENY', 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer', 'permissions-policy': 'camera=()',
                       'cross-origin-opener-policy': 'same-origin', 'cross-origin-resource-policy': 'same-origin', 'cross-origin-embedder-policy': 'require-corp', 'x-permitted-cross-domain-policies': 'none', 'strict-transport-security': 'max-age=63072000'}
        for u, methode in (('/', 'GET'), ('/assets/app.js', 'GET'), ('/page-absente', 'GET'), ('/', 'POST'), ('/.htaccess', 'GET')):
            _, e, _ = lire(u, methode, NAVIGATEUR, corps=b'' if methode == 'POST' else None)
            for k, v in PROTECTIONS.items(): verifie(v in e.get(k, ''), f'{methode} {u} : en-tête {k} absent ou incorrect ({e.get(k)})')
        _, e, _ = lire('/sw.js', accepte=NAVIGATEUR); verifie(e.get('content-security-policy') == "default-src 'none'; connect-src 'self'", f'service worker : politique {e.get("content-security-policy")}')
        page, csp = (DIST / 'index.html').read_text(encoding='utf-8'), lire('/')[1].get('content-security-policy', '')
        for quoi, balise in (('script', r'<script>(.*?)</script>'), ('style', r'<style>(.*?)</style>')):
            for bloc in re.findall(balise, page, re.S): verifie("'sha256-" + base64.b64encode(hashlib.sha256(bloc.encode()).digest()).decode() + "'" in csp, f'{quoi} intégré à la page : absent de la politique de sécurité')
        verifie('unsafe' not in csp and 'data:' not in csp and '*' not in csp, 'politique de sécurité affaiblie')
        bilan('en-têtes de sécurité sur chaque réponse, scripts et styles intégrés autorisés un par un')

        for methode in ('POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'): verifie(lire('/', methode, corps=b'x=1')[0] == 405, f'{methode} accepté (405 attendu)')
        for u in ('/.htaccess', '/.cache', '/.git/config', '/assets/', '/assets/l/'): verifie(lire(u)[0] in (403, 404), f'{u} : code {lire(u)[0]} (refus attendu)')
        verifie(lire('/.well-known/security.txt')[0] == 200, 'security.txt illisible'); code, e, b = lire('/page-absente', accepte=NAVIGATEUR); verifie(code == 404 and b'traceroute' in (gzip.decompress(b) if e.get('content-encoding') == 'gzip' else b), f'page 404 : code {code}')
        _, e, _ = lire('/assets/jg.webp?v=0123456789'); verifie('noimageindex' in e.get('x-robots-tag', ''), 'photo : consigne aux moteurs de recherche absente')
        for u, hote, port in (('/a?b=1', 'jeremy-grosjean.fr', HTTP), ('/a?b=1', 'www.jeremy-grosjean.fr', HTTPS), ('/a?b=1', 'autre.example', HTTPS)):
            code, e, _ = lire(u, hote=hote, port=port); verifie(code == 301 and e.get('location') == 'https://jeremy-grosjean.fr/a?b=1', f'redirection depuis {hote} : {code} {e.get("location")}')
        verifie('strict-transport-security' not in lire('/', port=HTTP)[1], 'HSTS envoyé sans HTTPS')
        verifie(lire('/.well-known/acme-challenge/essai', port=HTTP)[0] == 200, 'renouvellement du certificat bloqué par la redirection')
        bilan('méthodes, fichiers cachés, page 404, redirections et photo')
        journal = [l for l in (T / 'erreurs.txt').read_text(errors='replace').splitlines() if re.search(r':(crit|alert|emerg)\]|htaccess:|Request exceeded', l)]
        for l in journal[:5]: verifie(False, 'journal d’Apache : ' + l[-200:])
    finally:
        serveur.terminate(); serveur.wait(10)
print(f'✗ {len(problemes)} problème(s)' if problemes else '✓ Les règles du serveur fonctionnent sur un vrai Apache')
sys.exit(1 if problemes else 0)
