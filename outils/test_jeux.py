# Test dans un vrai navigateur (Chromium) : les pages et les jeux s'ouvrent et se jouent sans aucune erreur JavaScript.
#   python3 outils/test_jeux.py           teste les sources (site/)
#   python3 outils/test_jeux.py --prod    teste la version en ligne (dist/, après outils/preparer.py),
#                                         avec les en-têtes de sécurité du .htaccess (CSP, Trusted Types…)
#   python3 outils/test_jeux.py --moteur=webkit     le moteur de Safari (iPhone, iPad, Mac)
#   python3 outils/test_jeux.py --moteur=firefox    le moteur de Firefox (Windows, Mac, Linux, Android)
#   python3 outils/test_jeux.py --partie=2/3        une part sur trois : GitHub lance les trois côte à côte, l'attente est divisée par trois
#   python3 outils/test_jeux.py --seul=atelier,fetes    seulement ces groupes (--liste : leurs noms et leurs durées)
#   (nécessite : pip install playwright && python -m playwright install chromium webkit firefox)
import faulthandler, json, os, pathlib, re, shutil, subprocess, sys, tempfile, threading, time, functools, http.server
_L7 = (pathlib.Path(__file__).resolve().parent.parent / 'site/assets/labs7.js').read_text(encoding='utf-8')
POSTE = not re.search(r'const POSTE = 0;', _L7)  # mode « en poste » (outils/mode-poste.py)
from playwright.sync_api import sync_playwright

PROD = '--prod' in sys.argv
def option(nom, sinon=''): return next((a.split('=', 1)[1] for a in sys.argv if a.startswith(nom + '=')), sinon)


MOTEUR = option('--moteur', 'chromium')
SITE = pathlib.Path(__file__).resolve().parent.parent / ('dist' if PROD else 'site')
if PROD and not (SITE / 'index.html').exists():
    sys.exit('✗ dist/ introuvable : lancez d’abord python3 outils/preparer.py')


def entetes_htaccess():
    # Les en-têtes « Header always set » du serveur (OVH), pour que le navigateur de test applique la même politique.
    # HSTS et upgrade-insecure-requests sont retirés : le serveur de test est en http local.
    regles = (SITE / '.htaccess').read_text()
    general, sw = {}, {}
    bloc_sw = re.search(r'<Files "sw\.js">(.*?)</Files>', regles, re.S)
    for nom, val in re.findall(r'^\s*Header always set ([\w-]+) "([^"]*)"', regles.replace(bloc_sw.group(0), '') if bloc_sw else regles, re.M):
        if nom.lower() != 'strict-transport-security':
            general[nom] = val.replace('; upgrade-insecure-requests', '')
    if bloc_sw:
        sw = dict(re.findall(r'Header always set ([\w-]+) "([^"]*)"', bloc_sw.group(1)))
    return general, sw


ENTETES, ENTETES_SW = entetes_htaccess() if PROD else ({}, {})
if PROD:
    assert 'Content-Security-Policy' in ENTETES, 'CSP absente du .htaccess de dist/'
    print('  › version en ligne (dist/) avec', len(ENTETES), 'en-têtes de sécurité du .htaccess')


class Serveur(http.server.SimpleHTTPRequestHandler):
    def send_head(self):
        if not os.path.exists(self.translate_path(self.path)):
            self.send_response(404); self.send_header('Content-Type', 'text/html; charset=utf-8'); self.end_headers()
            return open(SITE / '404.html', 'rb')
        return super().send_head()

    def end_headers(self):
        chemin = self.path.split('?')[0]
        for nom, val in (ENTETES_SW if chemin.endswith('/sw.js') else {}).items():
            self.send_header(nom, val)
        for nom, val in ENTETES.items():
            if not (chemin.endswith('/sw.js') and nom in ENTETES_SW):
                self.send_header(nom, val)
        super().end_headers()

    def log_message(self, *a):
        pass


srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Serveur, directory=str(SITE)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
BASE = f'http://127.0.0.1:{srv.server_address[1]}'
erreurs = []


def suivre(page, nom):
    page.on('pageerror', lambda e: erreurs.append(f'{nom} : {e}'))
    page.on('console', lambda m: m.type == 'error' and 'status of 404' not in m.text and erreurs.append(f'{nom} : {m.text}'))


CHOISIT = "(f=>{for(const t of document.querySelectorAll('#atPanel .at > .g-tabs button')){t.click();const b=[...document.querySelectorAll('.at-l .at-j')].find(f);if(b){b.click();return true}}return false})"


def ok(msg):
    print('  ✓ ' + msg, flush=True)
    faulthandler.dump_traceback_later(900, exit=True)  # rien de nouveau pendant 15 minutes : le navigateur est bloqué, on s'arrête au lieu d'attendre la fin du temps


DECEMBRE = "{const D=Date,k=D.parse('2026-12-24T17:00:00Z')-D.now();window.Date=class extends D{constructor(...a){a.length?super(...a):super(D.now()+k)}static now(){return D.now()+k}}}"


class Capricieux(http.server.BaseHTTPRequestHandler):
    """Serveur qui sait tomber en panne : coupure, silence, erreur 503, fichier abîmé, relevés de supervision qui traînent."""
    protocol_version, mode, abime, vus, racine = 'HTTP/1.1', 'ok', None, [], None

    def log_message(self, *a):
        pass

    def do_GET(self):
        C = Capricieux; u = self.path.split('?')[0]; f = C.racine / ('index.html' if u == '/' else u.lstrip('/')); self.close_connection = True
        if C.mode == 'coupe': return
        while C.mode == 'muet': time.sleep(.05)
        if C.mode == 'lent' and u.endswith('status.js'): time.sleep(2.5)
        b, code = (b'panne', 503) if C.mode == 'panne' else (f.read_bytes(), 200) if f.is_file() else (b'absent', 404); C.vus.append(self.path)
        if C.abime and C.abime in self.path: b = b[:len(b) // 2]
        self.send_response(code); self.send_header('Content-Length', str(len(b))); self.send_header('Connection', 'close')
        self.send_header('Content-Type', {'.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.webmanifest': 'application/manifest+json'}.get(f.suffix, 'application/octet-stream') + ('; charset=utf-8' if f.suffix in ('.js', '.css', '.html') else ''))
        self.send_header('Cache-Control', 'public, max-age=31536000, immutable' if 'v=' in self.path else 'no-cache')
        for nom, val in (ENTETES_SW if u == '/sw.js' else {}).items(): self.send_header(nom, val)
        for nom, val in ENTETES.items():
            if not (u == '/sw.js' and nom in ENTETES_SW): self.send_header(nom, val)
        self.end_headers()
        try: self.wfile.write(b)
        except OSError: pass


def hors_ligne(nav):
    """Lot 119 : la copie gardée par le navigateur prend le relais sans connexion, serveur en panne ou réseau muet ; un fichier abîmé en route
    n'est jamais gardé ; un onglet resté ouvert pendant une mise en ligne le dit (la barre « Nouvelle version » ne s'affichait jamais)."""
    C, avant = Capricieux, len(erreurs)
    with tempfile.TemporaryDirectory() as tmp:
        C.racine = pathlib.Path(tmp) / 'site'; shutil.copytree(SITE, C.racine); s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), C); s.daemon_threads = True; s.handle_error = lambda *a: None
        threading.Thread(target=s.serve_forever, daemon=True).start(); base = f'http://127.0.0.1:{s.server_address[1]}/'
        cx = nav.new_context(viewport={'width': 1280, 'height': 800}, locale='fr-FR'); g = cx.new_page(); g.add_init_script("try { localStorage.setItem('jg-tour', '1') } catch (e) {}"); g.on('pageerror', lambda e: 'insecure' not in str(e) and erreurs.append(f'hors ligne : {e}'))
        def va(quoi, mode):
            C.mode = mode; t = time.time(); g.goto(base, wait_until='domcontentloaded')
            for _ in range(60):
                if g.evaluate("document.documentElement.dataset.ready === '1'"): break
                g.wait_for_timeout(100)
            t = time.time() - t; r = g.evaluate("(() => { const b = document.getElementById('contactBtn'); if (!b) return false; b.click(); return document.getElementById('contactPanel').classList.contains('open') && document.fonts.check('700 20px \"JG Sora\"'); })()")
            if not r: erreurs.append(f'hors ligne : {quoi}, la page ne marche pas')
            return t
        def copies(attendu=None):
            for _ in range(80):
                k = g.evaluate('caches.keys()')
                if k and (attendu is None or attendu(k)): return k
                g.wait_for_timeout(100)
            return k
        # les relevés de supervision traînent : l'accueil ne les attend pas
        if va('première visite', 'lent') > 2.3: erreurs.append('hors ligne : l’accueil attend les relevés de supervision (status.js)')
        for _ in range(100):
            if g.evaluate("!!navigator.serviceWorker.controller"): break
            g.wait_for_timeout(100)
        else: erreurs.append('hors ligne : la copie du site ne s’installe pas')
        g.wait_for_timeout(500); un = copies(); C.vus.clear(); va('deuxième visite', 'ok'); g.wait_for_timeout(800); relus = [u for u in C.vus if 'v=' in u]
        if relus: erreurs.append(f'hors ligne : fichiers déjà gardés, pourtant retéléchargés {relus[:4]}')
        va('sans connexion', 'coupe'); va('serveur en panne', 'panne'); t = va('réseau muet', 'muet'); C.mode = 'ok'
        if not 2 < t < 8: erreurs.append(f'hors ligne : réseau muet, copie affichée en {t:.1f} s (3 s attendues)')
        def publie(n):
            f = C.racine / 'assets/news.js'; f.write_text(f.read_text(encoding='utf-8') + f'/* {n} */\n', encoding='utf-8')
            subprocess.run([sys.executable, str(pathlib.Path(__file__).resolve().parent / 'empreintes.py'), str(C.racine)], check=True, capture_output=True)
        va('visite', 'ok'); g.wait_for_timeout(600); publie(1); C.vus.clear(); g.evaluate("document.dispatchEvent(new Event('visibilitychange'))"); deux = copies(lambda k: len(k) == 1 and k != un)
        for _ in range(30):
            if g.evaluate("!!document.getElementById('updBar')"): break
            g.wait_for_timeout(100)
        else: erreurs.append('hors ligne : onglet ouvert pendant une mise en ligne, la barre « Nouvelle version » manque')
        neufs = [u for u in C.vus if 'v=' in u]
        if len(neufs) != 1 or 'news.js' not in neufs[0]: erreurs.append(f'hors ligne : un seul fichier a changé, téléchargés : {neufs[:5]}')
        publie(2); va('après une mise en ligne', 'ok'); trois = copies(lambda k: len(k) == 1 and k != deux); g.wait_for_timeout(500)
        if g.evaluate("!!document.getElementById('updBar')"): erreurs.append('hors ligne : barre « Nouvelle version » sur une page déjà à jour')
        C.abime = '/assets/news.js'; publie(3); C.vus.clear(); g.evaluate("navigator.serviceWorker.getRegistration().then(r => r.update()).catch(() => {})"); g.wait_for_timeout(2500)
        if copies() != trois or not any('news.js' in u for u in C.vus): erreurs.append('hors ligne : un fichier abîmé en route a été gardé')
        C.abime = None; cx.close(); s.shutdown()
    if len(erreurs) == avant: ok('mode hors ligne : sans connexion, serveur en panne ou réseau muet (3 s), la copie s’affiche ; mise à jour annoncée, un seul fichier retéléchargé, fichier abîmé refusé')


# ----------------------------------------------------------------------------------------------------------------------------
#  Les contrôles, rangés par groupes indépendants : chacun ouvre ses propres pages, et se rejoue seul avec --seul=nom.
# ----------------------------------------------------------------------------------------------------------------------------
GROUPES = []


def groupe(secondes, cle='', **reglages):
    """Ajoute un contrôle à la liste. « secondes » : sa durée habituelle, pour couper le travail en parts égales ; « cle » : son nom s’il sert plusieurs fois."""
    def ajoute(f):
        GROUPES.append((cle or f.__name__, secondes, functools.partial(f, **reglages)))
        return f
    return ajoute


@groupe(69, 'jeux_telephone_couche', nom='téléphone à l’horizontale', taille=(740, 280))
@groupe(70, 'jeux_mobile', nom='mobile', taille=(390, 844))
@groupe(70, 'jeux_ordinateur', nom='ordinateur', taille=(1280, 800))
def jeux(nav, nom, taille):
    ctx = nav.new_context(viewport={'width': taille[0], 'height': taille[1]}, locale='fr-FR')
    pg = ctx.new_page(); suivre(pg, nom)
    pg.goto(BASE + '/'); pg.wait_for_timeout(1500)
    largeur = pg.evaluate('document.documentElement.scrollWidth')
    if largeur > taille[0]:
        erreurs.append(f'{nom} : la page déborde ({largeur} px)')
    # Rien ne doit se chevaucher : les boutons de l'accueil et la barre du bas
    chev = pg.evaluate("(() => { const a = document.querySelector('.cta').getBoundingClientRect(), d = [...document.querySelectorAll('.dock-left, .dock-mid, #sound')].map(e => e.getBoundingClientRect()); return d.some(b => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom); })()")
    if chev:
        erreurs.append(f'{nom} : les boutons de l’accueil chevauchent la barre du bas')
    for bouton, panneau in (('pickServer', 'intro'), ('pickRefl', 'rfPanel'), ('pickSupport', 'supportPanel'), ('pickPanne', 'panPanel'), ('pickQuiz', 'quizPanel'), ('pickPhish', 'phPanel'), ('pickSubnet', 'snPanel'), ('pickItil', 'itPanel'), ('pickPs', 'psPanel'), ('pickRj', 'rjPanel'), ('pickCall', 'clPanel'), ('pickDaily', 'dyPanel'), ('pickPrep', 'prPanel'), ('pickRansom', 'rwPanel'), ('pickReply', 'rpPanel'), ('pickNoNet', 'niPanel'), ('pickKind', 'kdPanel'), ('pickCloud', 'cdPanel'), ('pickMfa', 'mfPanel'), ('pickIv', 'ivPanel')):
        pg.evaluate("document.getElementById('openGame').click()"); pg.wait_for_timeout(150)
        pg.evaluate(f"document.getElementById('{bouton}').click()"); pg.wait_for_timeout(300)
        if not pg.evaluate(f"document.getElementById('{panneau}').classList.contains('open')"):
            erreurs.append(f'{nom} : le jeu {bouton} ne s’ouvre pas')
        pg.keyboard.press('Escape'); pg.evaluate("document.querySelectorAll('.panel.open').forEach(p => p.classList.remove('open'))")
    ok(f'{nom} : le jeu, les 20 mises en situation et le défi du jour s’ouvrent')
    # Pendant « Protéger le serveur », un clic là où se trouvait « Me contacter » ne doit rien ouvrir
    r = pg.evaluate("(() => { const b = document.getElementById('contactBtn').getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; })()")
    pg.evaluate("document.getElementById('openGame').click(); document.getElementById('pickServer').click(); document.getElementById('start').click()"); pg.wait_for_timeout(150)
    pg.evaluate("document.getElementById('lvGo').click()"); pg.wait_for_timeout(150)
    pg.mouse.click(r[0], r[1]); pg.wait_for_timeout(150)
    if pg.evaluate("document.querySelector('.panel.open') !== null || !document.body.classList.contains('playing')"):
        erreurs.append(f'{nom} : un clic pendant le jeu ouvre une fenêtre de l’accueil')
    # Pause : le temps s'arrête, « Reprendre » relance la partie là où elle était, « Quitter la partie » la termine
    pg.evaluate("document.getElementById('pauseBtn').click()"); pg.wait_for_timeout(150)
    t1 = pg.evaluate("document.getElementById('hTime').textContent"); pg.wait_for_timeout(1300)
    if not pg.evaluate("document.getElementById('pausePanel').classList.contains('open')") or pg.evaluate("document.getElementById('hTime').textContent") != t1:
        erreurs.append(f'{nom} : la pause n’arrête pas le jeu')
    pg.mouse.click(3, r[1]); pg.wait_for_timeout(150)
    if pg.evaluate("document.getElementById('pausePanel').classList.contains('open') || !document.body.classList.contains('playing')"):
        erreurs.append(f'{nom} : un clic à côté de la pause ne fait pas reprendre la partie')
    pg.evaluate("document.getElementById('pauseBtn').click()"); pg.wait_for_timeout(100)
    pg.evaluate("document.getElementById('pzQuit').click()"); pg.wait_for_timeout(100)
    if pg.evaluate("document.body.classList.contains('playing')"):
        erreurs.append(f'{nom} : « Quitter la partie » ne termine pas le jeu')
    ok(f'{nom} : pendant le jeu, seul le bouton Pause est cliquable ; pause, reprise et abandon fonctionnent')
    # Sauvegarde : « Sauvegarder et quitter », puis rouvrir le jeu propose de reprendre là où on en était
    pg.evaluate("document.getElementById('openGame').click(); document.getElementById('pickServer').click()"); pg.wait_for_timeout(150)
    if pg.evaluate("document.getElementById('resumePanel').classList.contains('open')"):
        pg.evaluate("document.getElementById('rsNew').click()")
    else:
        pg.evaluate("document.getElementById('start').click()")
    pg.wait_for_timeout(150)
    if not pg.evaluate("!!document.getElementById('lvQuit') && document.getElementById('levelPanel').classList.contains('open')"):
        erreurs.append(f'{nom} : pas de bouton Quitter sur l’annonce du niveau')
    pg.evaluate("document.getElementById('lvGo').click()"); pg.wait_for_timeout(1600)
    pg.evaluate("document.getElementById('pauseBtn').click()"); pg.wait_for_timeout(100)
    avant = pg.evaluate("[document.getElementById('hLevel').textContent, document.getElementById('hScore').textContent, document.getElementById('hTime').textContent]")
    pg.evaluate("document.getElementById('pzSave').click()"); pg.wait_for_timeout(150)
    pg.evaluate("document.getElementById('openGame').click(); document.getElementById('pickServer').click()"); pg.wait_for_timeout(150)
    if not pg.evaluate("document.getElementById('resumePanel').classList.contains('open')"):
        erreurs.append(f'{nom} : la partie sauvegardée n’est pas proposée à la reprise')
    # Régression : ce titre avait été écrasé par un autre texte (« rsTitle » défini deux fois)
    titre = pg.evaluate("document.getElementById('rsTitle').textContent.trim()")
    if titre not in ('Partie en cours', 'Game in progress'):
        erreurs.append(f'{nom} : titre de la fenêtre de reprise inattendu : « {titre} »')
    pg.evaluate("document.getElementById('rsResume').click()"); pg.wait_for_timeout(150)
    apres = pg.evaluate("[document.getElementById('hLevel').textContent, document.getElementById('hScore').textContent, document.getElementById('hTime').textContent]")
    if apres != avant or not pg.evaluate("document.getElementById('pausePanel').classList.contains('open')"):
        erreurs.append(f'{nom} : la reprise ne revient pas au même endroit ({avant} → {apres})')
    pg.evaluate("document.getElementById('pzResume').click()"); pg.wait_for_timeout(1300)
    if pg.evaluate("document.getElementById('hTime').textContent") == apres[2] and pg.evaluate("document.body.classList.contains('playing')"):
        erreurs.append(f'{nom} : après la reprise, le temps ne repart pas')
    pg.evaluate("document.getElementById('pauseBtn').click(); document.getElementById('pzQuit').click()"); pg.wait_for_timeout(100)
    pg.evaluate("document.getElementById('openGame').click(); document.getElementById('pickServer').click()"); pg.wait_for_timeout(150)
    if not pg.evaluate("document.getElementById('intro').classList.contains('open')"):
        erreurs.append(f'{nom} : « Quitter sans sauvegarder » a gardé la partie')
    pg.evaluate("document.querySelectorAll('.panel.open').forEach(p => p.classList.remove('open'))")
    ok(f'{nom} : sauvegarde, reprise au même endroit, nouvelle partie et abandon sans sauvegarde')
    # Fenêtres : un clic sur le fond flou ou sur ✕ les ferme, un clic dedans non
    for panneau, bouton in (('contactPanel', 'contactBtn'), ('gamesPanel', 'openGame'), ('secPanel', 'secBtn')):
        pg.evaluate(f"document.getElementById('{bouton}').click()"); pg.wait_for_timeout(200)
        c = pg.evaluate(f"(() => {{ const r = document.querySelector('#{panneau} .card').getBoundingClientRect(); return [r.left + r.width / 2, r.top + 30, r.left, r.top]; }})()")
        pg.mouse.click(c[0], c[1]); pg.wait_for_timeout(100)
        if not pg.evaluate(f"document.getElementById('{panneau}').classList.contains('open')"):
            erreurs.append(f'{nom} : un clic dans la fenêtre {panneau} la ferme')
        if c[2] > 4:
            pg.mouse.click(2, c[1]); pg.wait_for_timeout(100)
        else:
            pg.evaluate(f"document.querySelector('#{panneau} .panel-x').click()"); pg.wait_for_timeout(100)
        if pg.evaluate(f"document.getElementById('{panneau}').classList.contains('open')"):
            erreurs.append(f'{nom} : la fenêtre {panneau} ne se ferme pas en cliquant à côté')
        pg.evaluate(f"document.getElementById('{bouton}').click()"); pg.wait_for_timeout(150)
        pg.evaluate(f"document.querySelector('#{panneau} .panel-x').click()"); pg.wait_for_timeout(100)
        if pg.evaluate(f"document.getElementById('{panneau}').classList.contains('open')"):
            erreurs.append(f'{nom} : le ✕ ne ferme pas {panneau}')
    ok(f'{nom} : fenêtres fermées par le fond flou et par ✕, pas par un clic à l’intérieur')
    pg.evaluate("document.getElementById('pickPhish').click()"); pg.wait_for_timeout(150)
    for i in range(6):
        pg.evaluate("document.getElementById('phPhishBtn').click()"); pg.evaluate("document.getElementById('phNext').click()")
    if 'bien classés' not in pg.evaluate("document.getElementById('phTitle').textContent"):
        erreurs.append(f'{nom} : le jeu hameçonnage ne va pas jusqu’au résultat')
    pg.evaluate("document.getElementById('pickSubnet').click()"); pg.wait_for_timeout(150)
    for i in range(10):
        if pg.evaluate("document.querySelectorAll('#snOpts button').length") != 4:
            erreurs.append(f'{nom} : sous-réseaux, question {i + 1} sans 4 réponses')
        pg.evaluate("document.querySelector('#snOpts button[data-j=\"0\"]').click()"); pg.evaluate("document.getElementById('snNext').click()")
    if '10/10' not in pg.evaluate("document.getElementById('snQ').textContent"):
        erreurs.append(f'{nom} : sous-réseaux, les bonnes réponses ne sont pas comptées')
    pg.evaluate("document.querySelectorAll('.panel.open').forEach(p => p.classList.remove('open'))")
    ok(f'{nom} : hameçonnage et sous-réseaux jouables jusqu’au bout')
    for cmd in ('help', 'whoami --long', 'secrets', 'retro', 'retro', 'curl -I jeremy-grosjean.fr', 'whois', 'traceroute', 'define DNS', 'define inconnu'):
        pg.evaluate(f"(() => {{ const i = document.getElementById('termInput'); i.value = {cmd!r}; document.getElementById('termForm').requestSubmit(); }})()")
        pg.wait_for_timeout(120)
    ok(f'{nom} : commandes du terminal')
    for panneau, bouton in (('contactPanel', 'contactBtn'), ('newsPanel', 'newsBtn'), ('supPanel', 'supBtn'), ('secPanel', 'secBtn'), ('glossPanel', 'glossBtn'), ('scPanel', 'scoresBtn')):
        pg.evaluate("document.querySelectorAll('.panel.open').forEach(p => p.classList.remove('open')); document.body.classList.remove('term-open')")
        pg.evaluate(f"document.getElementById('{bouton}').click()"); pg.wait_for_timeout(250)
        if not pg.evaluate(f"document.getElementById('{panneau}').classList.contains('open')"):
            erreurs.append(f'{nom} : la fenêtre {panneau} ne s’ouvre pas')
    ok(f'{nom} : fenêtres Contact, Nouveautés, Supervision, Sécurité, Glossaire, Scores')
    pg.evaluate("document.querySelectorAll('.panel.open').forEach(p => p.classList.remove('open')); document.getElementById('availBtn').click()"); pg.wait_for_timeout(200)
    if not pg.evaluate("document.querySelectorAll('#briefPanel .gl-t').length"):
        erreurs.append(f'{nom} : aucun mot du glossaire souligné dans la fiche')
    else:
        pg.click('#briefPanel .gl-t'); pg.wait_for_timeout(150)
        if pg.evaluate("document.getElementById('glTip').hidden"):
            erreurs.append(f'{nom} : la bulle de définition ne s’affiche pas')
    pg.evaluate("window.print = () => {}; document.querySelectorAll('.panel.open').forEach(p => p.classList.remove('open')); document.getElementById('secReport').click()"); pg.wait_for_timeout(200)
    if not pg.evaluate("document.querySelectorAll('#repBody table').length"):
        erreurs.append(f'{nom} : le rapport de sécurité est vide')
    ok(f'{nom} : glossaire et rapport de sécurité')
    pg.goto(BASE + '/#recruteur'); pg.wait_for_timeout(800)
    if not pg.evaluate("document.body.classList.contains('rec-on')"):
        erreurs.append(f'{nom} : la vue recruteur ne s’ouvre pas')
    for page in ('/mentions-legales.html', '/accessibilite.html', '/une-page-qui-n-existe-pas'):
        pg.goto(BASE + page); pg.wait_for_timeout(400)
    ok(f'{nom} : vue recruteur, mentions légales, accessibilité, page 404')
    pg.goto(BASE + '/'); pg.wait_for_timeout(1200)
    # Lot 14 : jeux « Priorise les tickets », PowerShell, RJ45, appel, défi du jour, joués jusqu'au bout
    res = pg.evaluate("""async () => {
      const $ = id => document.getElementById(id), w = ms => new Promise(r => setTimeout(r, ms)), out = {};
      const T = window.JG_I18N.fr;
      // Priorise les tickets : on répond juste à chaque fois
      $('openGame').click(); await w(80); $('pickItil').click(); await w(120);
      for (let i = 0; i < 8; i++) {
        const txt = $('itTitle').textContent.slice(2, -2), tk = T.itTickets.find(x => x[0] === txt);
        $('itImp').querySelector(`[data-v="${tk[2]}"]`).click(); $('itUrgBox').querySelector(`[data-v="${tk[3]}"]`).click();
        $('itCheck').click(); await w(20); $('itNext').click(); await w(20);
      }
      out.itil = localStorage.getItem('jg-itil-best');
      $('itQuit').click(); await w(50);
      // PowerShell : d'abord une erreur, puis la bonne commande
      $('openGame').click(); await w(80); $('pickPs').click(); await w(120);
      for (let i = 0; i < 8; i++) {
        const m = T.ps.findIndex(x => x[0] === $('psTitle').textContent);
        const bs = [...$('psOpts').querySelectorAll('button')];
        const good = bs.find(b => !/-Disabled$|^ping|Get-Process|Get-Service$|-Unlock$|Reset-ADPassword|-ResetPassword|-Stopped|Stop-Service|Start-Process|Restart-Computer|gpresult|Get-GPO|System.log|Clear-EventLog|-Inactive 90|Remove-ADComputer|Get-NetTCPConnection|Enable-ADAccount|Get-LocalUser|Get-ADUser -Disabled/.test(b.textContent));
        if (i === 0) bs.find(b => b !== good).click();
        good.click(); await w(20); if ($('psTerm').hidden) out.psTerm = 'vide'; $('psNext').click(); await w(20);
      }
      out.ps = localStorage.getItem('jg-ps-best');
      $('psQuit').click(); await w(50);
      // RJ45 : T568B puis T568A dans l'ordre, puis la question
      $('openGame').click(); await w(80); $('pickRj').click(); await w(120);
      for (const order of [[0,1,2,3,4,5,6,7], [2,5,0,3,4,1,6,7]]) {
        if (order[0] === 0) { const bad = $('rjWires').querySelector('[data-c="7"]'); bad.click(); }
        for (const c of order) $('rjWires').querySelector(`[data-c="${c}"]`).click();
        out['rj' + order[0]] = $('rjSlots').querySelectorAll('.full').length;
        $('rjNext').click(); await w(20);
      }
      [...$('rjOpts').querySelectorAll('button')].find(b => b.textContent === T.rjOpts[0]).click(); $('rjNext').click(); await w(20);
      out.rj = localStorage.getItem('jg-rj45-best');
      $('rjQuit').click(); await w(50);
      // Appel : la meilleure réponse à chaque étape
      $('openGame').click(); await w(80); $('pickCall').click(); await w(120);
      for (let i = 0; i < T.call.length; i++) {
        [...$('clOpts').querySelectorAll('button')].find(b => b.textContent === T.call[i][1][0][0]).click(); await w(20); $('clNext').click(); await w(20);
      }
      out.call = localStorage.getItem('jg-call-best'); out.bulles = $('clChat').children.length;
      $('clQuit').click(); await w(50);
      // Défi du jour : une seule réponse par jour
      $('openGame').click(); await w(80); $('pickDaily').click(); await w(120);
      $('dyOpts').querySelector('button').click(); await w(20);
      out.daily = !!JSON.parse(localStorage.getItem('jg-daily')).d && [...$('dyOpts').querySelectorAll('button')].every(b => b.disabled);
      $('dyClose').click(); await w(50); $('pickDaily').click(); await w(80);
      out.daily2 = !$('dyExpl').hidden; $('dyClose').click();
      return out;
    }""")
    if res.get('itil') != '160' or res.get('ps') != '75' or res.get('rj') != '190' or res.get('call') != '16' or res.get('rj0') != 8 or res.get('rj2') != 8 or res.get('bulles') != 8 or not res.get('daily') or not res.get('daily2') or res.get('psTerm'):
        erreurs.append(f'{nom} : nouveaux jeux {res}')
    ok(f'{nom} : priorisation, PowerShell, RJ45, appel et défi du jour jouables jusqu’au bout, scores enregistrés')
    # Lot 15 : préparer un poste, rançongiciel, réponse au ticket, badges
    res = pg.evaluate("""async () => {
      const $ = id => document.getElementById(id), w = ms => new Promise(r => setTimeout(r, ms)), out = {}, T = window.JG_I18N.fr;
      const before = JSON.parse(localStorage.getItem('jg-badges') || '[]').length;
      $('openGame').click(); await w(80); $('pickPrep').click(); await w(150);
      const wrong = [...$('prOpts').querySelectorAll('button')].find(b => b.textContent !== T.prSteps[0][0]); wrong.click(); await w(20);
      for (const st of T.prSteps) { [...$('prOpts').querySelectorAll('button')].find(b => b.textContent === st[0]).click(); await w(20); }
      out.prList = $('prDone').children.length; $('prNext').click(); await w(30); out.prep = localStorage.getItem('jg-prep-best'); $('prQuit').click(); await w(60);
      $('openGame').click(); await w(80); $('pickRansom').click(); await w(150);
      for (let i = 0; i < T.ransom.length; i++) { [...$('rwOpts').querySelectorAll('button')].find(b => b.textContent === T.ransom[i][1][0]).click(); await w(20); $('rwNext').click(); await w(20); }
      out.ransom = localStorage.getItem('jg-ransom-best'); out.r321 = $('rwExpl').textContent.includes('3-2-1'); $('rwQuit').click(); await w(60);
      $('openGame').click(); await w(80); $('pickReply').click(); await w(150);
      for (let i = 0; i < T.replies.length; i++) { for (let s = 0; s < 4; s++) { [...$('rpOpts').querySelectorAll('button')].find(b => b.textContent === T.replies[i][2][s][0][0]).click(); await w(20); }
        out['mail' + i] = $('rpMail').children.length; $('rpNext').click(); await w(30); }
      out.reply = localStorage.getItem('jg-reply-best'); $('rpQuit').click(); await w(700);
      $('openGame').click(); await w(80); $('badgesBtn').click(); await w(150);
      out.bdOpen = $('bdPanel').classList.contains('open'); out.badges = $('bdGrid').children.length; out.on = $('bdGrid').querySelectorAll('.bd.on').length;
      out.count = $('bdCount').textContent; out.seen = JSON.parse(localStorage.getItem('jg-badges') || '[]').length; out.before = before;
      out.toast = document.getElementById('toast').textContent;
      $('bdClose').click(); return out;
    }""")
    if res.get('prep') != '70' or res.get('prList') != 8 or res.get('ransom') != '100' or not res.get('r321') or res.get('reply') != '80' or res.get('mail0') != 5 or not res.get('bdOpen') or res.get('badges') != 20 or res.get('on') < 4 or res.get('seen') != res.get('on'):
        erreurs.append(f'{nom} : lot 15 {res}')
    ok(f'{nom} : préparer un poste, rançongiciel et réponse au ticket jouables jusqu’au bout ; {res.get("count")}')
    # Lot 19 : « Plus d'Internet », la méthode de diagnostic (câble → IP → passerelle → Internet → DNS → navigateur)
    res = pg.evaluate("""async () => {
      const $ = id => document.getElementById(id), w = ms => new Promise(r => setTimeout(r, ms)), out = { ordre: true }, T = window.JG_I18N.fr;
      const fixes = T.niScen.map(s => s.fix[0][0]), live = () => [...$('niOpts').querySelectorAll('button')].filter(b => !b.disabled);
      $('openGame').click(); await w(80); $('pickNoNet').click(); await w(150);
      out.open = $('niPanel').classList.contains('open'); out.steps = $('niSteps').children.length;
      out.cur0 = [...$('niSteps').children].findIndex(li => li.classList.contains('now'));
      const faux = live().find(b => b.textContent !== T.niChecks[0]); faux.click(); await w(20);
      out.fauxKo = $('niExpl').classList.contains('ko') && faux.disabled;
      for (let cas = 0; cas < 3; cas++) {
        if (cas === 1) { document.querySelector('#niPanel .hint-btn').click(); await w(30); out.hint = document.querySelectorAll('#niOpts .hint-off').length; }
        for (let n = 0; n < 8 && !$('niOpts').hidden; n++) {
          const c = [...$('niSteps').children].findIndex(li => li.classList.contains('now'));
          if (c >= 0 && c !== n) out.ordre = false;
          const bon = c >= 0 ? T.niChecks[c] : fixes.find(f => live().some(b => b.textContent === f));
          live().find(b => b.textContent === bon).click(); await w(20);
        }
        out['log' + cas] = $('niLog').children.length; $('niNext').click(); await w(40);
      }
      await w(80);
      out.best = localStorage.getItem('jg-noint-best'); out.ring = !!document.querySelector('#niPanel .end-ring');
      out.methode = $('niExpl').textContent.includes('câble → adresse IP → passerelle'); $('niQuit').click(); await w(60);
      return out;
    }""")
    if not (res.get('open') and res.get('steps') == 5 and res.get('cur0') == 0 and res.get('fauxKo') and res.get('ordre') and res.get('hint', 0) >= 1
            and res.get('best') == '130' and res.get('ring') and res.get('methode') and all(res.get(f'log{c}', 0) >= 2 for c in range(3))):
        erreurs.append(f'{nom} : jeu Plus d’Internet {res}')
    ok(f'{nom} : « Plus d’Internet » jouable jusqu’au bout, étapes dans l’ordre, mauvais choix et indice comptés (130/150)')
    # Lot 16 : catégories, écran de fin, progression, raccourcis clavier, taille du texte, contraste, scènes
    pg.goto(BASE + '/'); pg.wait_for_timeout(1200)
    res = pg.evaluate("""async () => {
      const $ = id => document.getElementById(id), w = ms => new Promise(r => setTimeout(r, ms)), out = {}, T = window.JG_I18N.fr;
      const vis = () => [...document.querySelectorAll('#gamesPanel .pick')].filter(p => !p.hidden).length;
      ['jg-prep-best', 'jg-ransom-best', 'jg-noint-best'].forEach(k => localStorage.removeItem(k));
      $('openGame').click(); await w(150);
      out.tabs = $('gTabs').children.length; out.all = vis(); out.icons = document.querySelectorAll('#gamesPanel .g-ic svg').length;
      out.newTag = Date.now() - Date.UTC(2026, 11, 20) < 30 * 86400000 ? ['pickKind', 'pickCloud', 'pickMfa', 'pickIv'].every(id => !!$(id).querySelector('.g-state.new')) && !$('pickPrep').querySelector('.g-state.new') : !document.querySelector('#gamesPanel .g-state.new');  /* « Nouveau » s'efface 30 jours après la sortie (lot 92 : 20 décembre 2026) */
      [...$('gTabs').children].find(b => b.dataset.cat === 'sec').click(); await w(50); out.sec = vis();
      [...$('gTabs').children].find(b => b.dataset.cat === 'all').click(); await w(50);
      $('pickRansom').click(); await w(200);
      out.prog = document.querySelectorAll('#rwPanel .prog-bar i').length; out.files = document.querySelectorAll('#rwPanel .rw-files span').length;
      for (let i = 0; i < T.ransom.length; i++) { [...$('rwOpts').querySelectorAll('button')].find(b => b.textContent === T.ransom[i][1][0]).click(); await w(20); $('rwNext').click(); await w(30); }
      await w(80);
      out.ring = !!document.querySelector('#rwPanel .end-ring'); out.stars = document.querySelectorAll('#rwPanel .end-stars .on').length;
      out.record = !!document.querySelector('#rwPanel .end-record'); out.confetti = !!document.querySelector('.confetti');
      out.next = !!document.querySelector('#rwPanel .end-next .chip-btn'); const ob = document.querySelector('#rwPanel .end-other'); out.other = !!ob && !ob.hidden;
      ob.click(); await w(150); out.backToGames = $('gamesPanel').classList.contains('open'); out.done = !!$('pickRansom').querySelector('.g-state.done');
      $('pickPs').click(); await w(200); out.psWin = !document.querySelector('#psPanel .ps-win').hidden && !!document.querySelector('#psTerm .cur');
      $('psQuit').click(); await w(80);
      return out;
    }""")
    pg.evaluate("document.getElementById('openGame').click()"); pg.wait_for_timeout(120)
    pg.evaluate("document.getElementById('pickRansom').click()"); pg.wait_for_timeout(250)
    pg.keyboard.press('1'); pg.wait_for_timeout(80)
    k1 = pg.evaluate("!!document.querySelector('#rwOpts .good, #rwOpts .bad')")
    pg.evaluate("[...document.querySelectorAll('#rwOpts button')].find(b => b.textContent === window.JG_I18N.fr.ransom[0][1][0]).click()"); pg.wait_for_timeout(50)
    pg.evaluate("document.activeElement.blur()"); pg.keyboard.press('Enter'); pg.wait_for_timeout(120)
    k2 = pg.evaluate("document.getElementById('rwTag').textContent")
    pg.keyboard.press('Escape'); pg.wait_for_timeout(100)
    sz = []
    for _ in range(3):
        pg.evaluate("document.getElementById('sizeBtn').click()"); pg.wait_for_timeout(60)
        sz.append(pg.evaluate("document.documentElement.dataset.size || 'm'"))
    pg.evaluate("document.getElementById('a11yContrast').click()"); pg.wait_for_timeout(900)
    hc = pg.evaluate("getComputedStyle(document.body).backgroundColor")
    for _ in range(20):  # fondu de 0,4 s, plus long sur une machine lente
        if hc == 'rgb(0, 0, 0)': break
        pg.wait_for_timeout(200); hc = pg.evaluate("getComputedStyle(document.body).backgroundColor")
    pg.evaluate("document.getElementById('a11yContrast').click()"); pg.wait_for_timeout(60)
    if not (res['tabs'] == 5 and res['all'] == 20 and res['icons'] == 21 and res['newTag'] and res['sec'] == 3 and res['prog'] == 5 and res['files'] == 3 and res['ring'] and res['stars'] == 3 and res['record'] and res['confetti'] and res['next'] and res['other'] and res['backToGames'] and res['done'] and res['psWin']) or not k1 or '2/5' not in k2 or sz != ['l', 'xl', 'm'] or hc != 'rgb(0, 0, 0)':
        erreurs.append(f'{nom} : lot 16 {res} clavier={k1},{k2} taille={sz} contraste={hc}')
    ok(f'{nom} : catégories, icônes, écran de fin, « Autre jeu », progression, raccourcis 1-9 et Entrée, taille A++, contraste élevé, scènes')
    # Lot 18 : indices progressifs, taille par défaut, effets visuels désactivés par défaut
    pg.goto(BASE + '/'); pg.wait_for_timeout(1200)
    res = pg.evaluate("""async () => {
      const $ = id => document.getElementById(id), w = ms => new Promise(r => setTimeout(r, ms)), out = {}, T = window.JG_I18N.fr;
      out.skyOff = !document.documentElement.dataset.sky; out.seasonOff = !!$('seasonFx') === $('fxSeason').checked; /* lot 90 : décor d'hiver affiché par défaut en hiver */ out.morphOff = !document.body.classList.contains('morph');
      $('openGame').click(); await w(100); $('pickQuiz').click(); await w(200);
      const row = document.querySelector('#quizPanel .hint-row'); out.rowShown = !row.hidden;
      const hb = row.querySelector('.hint-btn'); hb.click(); await w(30);
      out.h1 = document.querySelectorAll('#qzOpts .hint-off').length; out.t1 = row.querySelector('.hint-txt').textContent;
      hb.click(); await w(30); out.t2 = row.querySelector('.hint-txt').textContent;
      hb.click(); await w(30); out.h3 = !!document.querySelector('#qzOpts .hint-good'); out.good = out.h3 ? document.querySelector('#qzOpts .hint-good').textContent.trim() : ''; out.btnGone = hb.hidden;
      document.querySelector('#qzOpts .hint-good').click(); await w(40); out.rowHidden = row.hidden;
      $('qzNext').click(); await w(60); out.reset = !row.hidden && row.querySelector('.hint-txt').textContent === '' && !hb.hidden;
      $('qzQuit').click(); await w(80);
      $('openGame').click(); await w(100); $('pickPrep').click(); await w(200);
      document.querySelector('#prPanel .hint-btn').click(); await w(30); out.prOff = document.querySelectorAll('#prOpts .hint-off').length;
      $('prQuit').click(); await w(80);
      $('openGame').click(); await w(100); $('pickPhish').click(); await w(200);
      document.querySelector('#phPanel .hint-btn').click(); await w(30); out.ph = document.querySelector('#phPanel .hint-txt').textContent.length > 5;
      $('phQuit').click(); await w(80);
      $('sizeBtn').click(); await w(40); out.dockReset = !$('sizeResetDock').hidden; $('sizeResetDock').click(); await w(40);
      out.sizeBack = !document.documentElement.dataset.size && $('sizeResetDock').hidden;
      $('keysBtn').click(); await w(150);
      $('fxSky').click(); await w(30); out.skyOn = !!document.documentElement.dataset.sky;
      $('fxSeason').click(); await w(30); out.seasonMatch = !!$('seasonFx') === ($('fxSeason').checked && !/rien/.test($('fxSeasonNow').textContent));
      $('fxJg').click(); await w(600); out.morphOn = document.body.classList.contains('morph');
      await w(4600); $('keysBtn').click(); await w(150);
      $('a11yResetAll').click(); await w(60);
      out.resetAll = !document.documentElement.dataset.sky && (!!$('seasonFx') === $('fxSeason').checked) && !$('fxJg').checked && !$('fxSky').checked && !document.documentElement.dataset.size;
      return out;
    }""")
    # Régression : l'indice 2 ne doit jamais donner la réponse entière (déjà arrivé avec une réponse chiffrée)
    if res.get('good') and len(res['good']) > 1 and res['good'] in res['t2']:
        erreurs.append(f"{nom} : l’indice 2 révèle la réponse entière ({res['t2']})")
    if not (res['skyOff'] and res['seasonOff'] and res['morphOff'] and res['rowShown'] and res['h1'] == 1 and 'retirée' in res['t1'] and res['t2'].startswith(('Indice 2', 'Indice 3')) and res['h3'] and res['btnGone'] and res['rowHidden'] and res['reset'] and res['prOff'] >= 3 and res['ph'] and res['dockReset'] and res['sizeBack'] and res['skyOn'] and res['seasonMatch'] and res['morphOn'] and res['resetAll']):
        erreurs.append(f'{nom} : lot 18 {res}')
    ok(f'{nom} : indices 1-2-3, taille par défaut, ciel / « JG » / saison désactivés par défaut puis activables, tout remettre par défaut')
    # Lot 14 : créneaux, compétences, partage, FAQ, lien personnalisé
    res = pg.evaluate("""async () => {
      const $ = id => document.getElementById(id), w = ms => new Promise(r => setTimeout(r, ms)), out = {};
      $('briefSlot').click(); await w(80);
      out.slotOpen = $('slotPanel').classList.contains('open'); out.days = $('slotDays').querySelectorAll('.slot-tab').length; out.slots = $('slotDays').querySelectorAll('.slot').length;
      out.wkend = [...$('slotDays').querySelectorAll('.slot, .slot-tab')].some(b => /samedi|dimanche/i.test(b.getAttribute('aria-label')));
      $('slotMail').click(); out.needPick = !$('slotMsg').hidden;
      $('slotMode').querySelectorAll('button')[0].click(); $('slotDays').querySelector('.slot').click();
      out.mail = decodeURIComponent($('slotMail').href); out.gmail = $('slGmail').href.startsWith('https://mail.google.com/');
      $('slotPanel').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); $('slotPanel').click(); await w(60); out.slotClosed = !$('slotPanel').classList.contains('open');
      $('briefSkills').click(); await w(80);
      out.skills = $('skList').querySelectorAll('.sk-block').length; out.chips = $('skList').querySelectorAll('.sk-block .chip-btn').length;
      $('skList').querySelector('.sk-block .chip-btn').click(); await w(150); out.chipGame = $('supportPanel').classList.contains('open');
      document.querySelectorAll('.panel.open').forEach(p => p.classList.remove('open'));
      $('briefShare').click(); await w(80);
      out.share = $('sharePanel').classList.contains('open') && $('shLinkedin').href.includes('linkedin.com/sharing') && $('shTeams').href.includes('teams.microsoft.com');
      $('shClose').click(); await w(40);
      $('briefFaq').click(); await w(80); out.faq = $('faqList').querySelectorAll('details').length; out.faqTxt = $('faqList').querySelectorAll('details p')[0].textContent.length > 3;
      $('faqClose').click();
      return out;
    }""")
    if not (res['slotOpen'] and res['days'] == 8 and res['slots'] == 18 and not res['wkend'] and res['needPick'] and 'par téléphone' in res['mail'] and res['gmail'] and res['slotClosed'] and res['skills'] in (4, 5) and res['chips'] == 19 and res['chipGame'] and res['share'] and res['faq'] == 12 and res['faqTxt']):
        erreurs.append(f'{nom} : créneaux / compétences / partage / FAQ {res}')
    ok(f'{nom} : créneaux (8 jours ouvrés, de 8 h à 18 h hors pause de midi, durée au choix, e-mail prérempli), compétences reliées aux jeux et outils, partage, FAQ de 12 questions')
    pg.wait_for_timeout(300)  # la fermeture de la FAQ revient d'un cran dans l'historique (geste retour) : on la laisse finir
    pg.goto(BASE + '/?pour=Société%20Générale%20<b>'); pg.wait_for_timeout(1200)
    res = pg.evaluate("""() => ({ hello: document.getElementById('helloLine').hidden ? '' : document.getElementById('helloTxt').textContent,
      mail: decodeURIComponent(document.getElementById('openMail').href), html: document.getElementById('helloTxt').innerHTML })""")
    if 'Société Générale b' not in res['hello'] or '<' in res['html'] or 'Entreprise : Société Générale b' not in res['mail'] or '· Société Générale b' not in res['mail']:
        erreurs.append(f'{nom} : lien personnalisé {res}')
    pg.evaluate("document.getElementById('termBtn') && document.getElementById('termBtn').click()"); pg.wait_for_timeout(200)
    pg.evaluate("(() => { const i = document.querySelector('#termForm input'); i.value = 'lien Mairie de Lyon'; document.getElementById('termForm').requestSubmit(); })()"); pg.wait_for_timeout(150)
    lien = pg.evaluate("[...document.querySelectorAll('#term a')].map(a => a.href).pop() || ''")
    if lien != 'https://jeremy-grosjean.fr/?pour=Mairie+de+Lyon':
        erreurs.append(f'{nom} : commande lien → {lien}')
    pg.evaluate("(() => { const i = document.querySelector('#termForm input'); i.value = 'competences'; document.getElementById('termForm').requestSubmit(); })()"); pg.wait_for_timeout(400)
    if not pg.evaluate("document.getElementById('skillsPanel').classList.contains('open')"):
        erreurs.append(f'{nom} : commande competences')
    pg.evaluate("document.querySelectorAll('.panel.open').forEach(p => p.classList.remove('open'))")
    ok(f'{nom} : lien personnalisé ?pour=… (texte nettoyé), commandes lien et competences')
    # Mode forum : écran d'accueil, un toucher le masque, Quitter le mode
    pg.goto(BASE + '/?mode=forum'); pg.wait_for_timeout(1200)
    f1 = pg.evaluate("!document.getElementById('forum').hidden && document.getElementById('fmFact').textContent.length > 3")
    pg.mouse.click(5, 5); pg.wait_for_timeout(150)
    f0 = pg.evaluate("!document.getElementById('forum').hidden")  # un toucher à côté ne fait plus disparaître la carte
    pg.evaluate("document.getElementById('fmOpen').click()"); pg.wait_for_timeout(150)
    f2 = f0 and pg.evaluate("document.getElementById('forum').hidden")
    if not (f1 and f2):
        erreurs.append(f'{nom} : mode forum {f1} {f2}')
    ok(f'{nom} : mode forum (écran d’accueil, un toucher à côté ne la ferme pas, bouton « Découvrir mon profil »)')
    # Carte de visite à montrer : photo et « Disponible » à l'écran, bouton dans Affichage, commande « carte » du terminal
    pg.goto(BASE + '/?mode=carte'); pg.wait_for_timeout(1200)
    s1 = pg.evaluate("(() => { const f = document.getElementById('forum'), ph = f.querySelector('.forum-photo'), av = f.querySelector('.forum-avail'); return !f.hidden && ph.complete && ph.naturalWidth > 0 && ph.getBoundingClientRect().width > 40 && (POSTE ? /En poste/.test(av.textContent) : /Disponible/.test(av.textContent) && /CDI/.test(av.textContent)); })()".replace('POSTE', 'true' if POSTE else 'false'))
    pg.goto(BASE + '/'); pg.wait_for_timeout(900)
    pg.evaluate("document.getElementById('salonBtn').click()"); pg.wait_for_url('**/?mode=carte', timeout=5000); pg.wait_for_timeout(800)
    s2 = pg.evaluate("!document.getElementById('forum').hidden")
    pg.goto(BASE + '/'); pg.wait_for_timeout(900)
    pg.evaluate("document.getElementById('termBtn').click()"); pg.wait_for_timeout(200)
    pg.evaluate("(() => { const i = document.querySelector('#termForm input'); i.value = 'carte'; document.getElementById('termForm').requestSubmit(); })()")
    pg.wait_for_url('**/?mode=carte', timeout=5000); pg.wait_for_timeout(800)
    s3 = pg.evaluate("!document.getElementById('forum').hidden")
    s4 = pg.evaluate("""(() => { const q = document.getElementById('fmQr'); document.getElementById('fmQrVcf').click(); const vcf = /qr-contact\\.svg(\\?v=[0-9a-f]{10})?$/.test(q.src) && /contact/.test(document.getElementById('fmScan').textContent);
      document.getElementById('fmQrSite').click(); const site = /\\/qr\\.svg(\\?v=[0-9a-f]{10})?$/.test(q.src);
      document.getElementById('fmQrBtn').click(); const big = !document.getElementById('fmBig').hidden && document.activeElement === document.getElementById('fmBig'); document.getElementById('fmBig').click(); const ferme = document.getElementById('fmBig').hidden && document.activeElement === document.getElementById('fmQrBtn');
      document.getElementById('fmMore').click(); document.getElementById('fmFlip').click(); const flip = document.getElementById('forum').classList.contains('flip') && localStorage.getItem('jg-card-flip') === '1';
      document.getElementById('fmFlip').click(); const back = !document.getElementById('forum').classList.contains('flip');
      return vcf && site && big && ferme && flip && back; })()""")
    # lieux de travail, langue, contraste fort, fiche contact envoyée avec la photo
    s5 = pg.evaluate("""async () => { const $ = id => document.getElementById(id);
      const where = /Pontarlier/.test(document.querySelector('.forum-where').textContent);
      const sel = $('fmLangSel'); sel.value = 'en'; sel.dispatchEvent(new Event('change')); /* en ligne, la langue est un fichier à part */ for (let i = 0; i < 60 && document.documentElement.lang !== 'en'; i++) await new Promise(r => setTimeout(r, 50)); const en = /workplaces/.test(document.querySelector('.forum-where').textContent) && document.documentElement.lang === 'en';
      sel.value = 'fr'; sel.dispatchEvent(new Event('change'));
      $('fmHc').click(); const hc = $('forum').classList.contains('hc') && getComputedStyle($('forum')).backgroundColor === 'rgb(255, 255, 255)'; $('fmHc').click();
      let txt = ''; navigator.canShare = () => true; navigator.share = async d => { txt = await d.files[0].text(); };
      $('fmVcard').click(); await new Promise(r => setTimeout(r, 300));
      const vcf = txt.startsWith('BEGIN:VCARD') && /PHOTO;ENCODING=b;TYPE=JPEG:/.test(txt) && txt.includes('FN:Jérémy Grosjean') && txt.includes('URL:https://www.linkedin.com/in/jeremy-grosjean') && !/^(TEL|ADR)/m.test(txt);
      const li = document.querySelector('.forum-li a') && document.querySelector('.forum-li a').href === 'https://www.linkedin.com/in/jeremy-grosjean' && document.getElementById('liLink').href === 'https://www.linkedin.com/in/jeremy-grosjean' && document.getElementById('liLink').rel.includes('noopener');
      return { where, en, hc, vcf, li, fr: document.documentElement.lang === 'fr' }; }""")
    # rotation automatique (tour de cou) : tête en bas → carte retournée, reprise à l'endroit → remise à l'endroit, à plat → inchangée
    s5['auto'] = pg.evaluate("""async () => { const $ = id => document.getElementById(id), f = $('forum'), w = ms => new Promise(r => setTimeout(r, ms));
      const tilt = (beta, gamma) => { const e = new Event('deviceorientation'); Object.defineProperties(e, { beta: { value: beta }, gamma: { value: gamma } }); window.dispatchEvent(e); };
      if (window.DeviceOrientationEvent) DeviceOrientationEvent.requestPermission = async () => 'granted';  /* l'autorisation que l'iPhone demande, acceptée */
      $('fmAuto').click(); await w(50); const on = $('fmAuto').getAttribute('aria-pressed') === 'true';
      tilt(-85, 2); await w(700); const bas = f.classList.contains('flip');
      tilt(5, 0); await w(700); const plat = f.classList.contains('flip');
      tilt(80, -3); await w(700); const haut = !f.classList.contains('flip');
      tilt(-85, 80); await w(700); const paysage = !f.classList.contains('flip');
      $('fmAuto').click(); return on && bas && plat && haut && paysage && $('fmAuto').getAttribute('aria-pressed') === 'false'; }""")
    s4 = s4 and all(s5.values())
    if not (s1 and s2 and s3 and s4):
        erreurs.append(f'{nom} : carte de visite {s1} {s2} {s3} {s4} {s5}')
    ok(f'{nom} : carte de visite à montrer (photo et « Disponible », QR site ou contact, QR agrandi (focus clavier), retournement manuel et automatique, lieux de travail, langue, contraste fort, fiche contact avec photo et LinkedIn, bouton dans Affichage, commande carte)')
    # Photo de l'accueil, écran par écran : à gauche des lignes « $ whoami » (ordinateur, tablettes), à gauche du nom (téléphone droit ou à l'horizontale)
    pg.goto(BASE + '/'); pg.wait_for_timeout(900)
    place = {}
    for (w, h) in [(1440, 900), (1180, 820), (820, 1180), (390, 844), (844, 390)]:
        pg.set_viewport_size({'width': w, 'height': h}); pg.wait_for_timeout(250)
        place[f'{w}x{h}'] = pg.evaluate("(() => { const p = document.getElementById('heroPhoto'), r = p.getBoundingClientRect(); return (p.parentElement.classList.contains('who-line') ? 'who' : 'nom') + (r.width > 30 && r.left >= 0 ? '' : '!'); })()")
    if place != {'1440x900': 'who', '1180x820': 'who', '820x1180': 'who', '390x844': 'nom', '844x390': 'nom'}:
        erreurs.append(f'{nom} : place de la photo {place}')
    ok(f'{nom} : photo à gauche des lignes « $ whoami » sur ordinateur et tablette, à gauche du nom sur téléphone (droit ou à l’horizontale)')
    ctx.close()


@groupe(63)
def formes_d_ecran(nav):
    # Toutes les formes d'écran : montre, carré, écran partagé, téléphone, tablette, 4K, téléviseur 8K, bandes très fines
    ECRANS = [(200, 200), (240, 320), (280, 653), (320, 480), (360, 320), (412, 430), (600, 600), (667, 300), (768, 1024),
              (1024, 768), (1280, 480), (1440, 900), (1600, 200), (200, 1600), (2560, 1440), (3840, 2160), (5120, 1440), (7680, 4320)]
    CLES = ['.clock', '.topbar', '#nameFx', '.who-line', '.rot-line', '.avail', '.bootlog', '.cta', '.scores', '.keys', '.dock-left', '.dock-mid', '#sound']
    MESURE = """(cles) => { const vis = e => { if (!e) return false; const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity > 0; };
      const R = cles.map(c => { const e = document.querySelector(c); if (!vis(e)) return null; const r = e.getBoundingClientRect(); return [c, r.left, r.top + scrollY, r.right, r.bottom + scrollY]; }).filter(Boolean), pb = [];
      for (let i = 0; i < R.length; i++) for (let j = i + 1; j < R.length; j++) { const a = R[i], b = R[j]; if (a[1] < b[3] - 1 && b[1] < a[3] - 1 && a[2] < b[4] - 1 && b[2] < a[4] - 1) pb.push(a[0] + ' chevauche ' + b[0]); }
      const dm = document.querySelector('.dock-mid').getBoundingClientRect();
      if ([...document.querySelectorAll('.dock-mid *')].some(e => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.right > dm.right + 1 || r.left < dm.left - 1); })) pb.push('le texte du pied de page déborde');
      return pb; }"""
    for w, h in ECRANS:
        ctx = nav.new_context(viewport={'width': w, 'height': h}, has_touch=w < 1100, is_mobile=w < 1100, locale='fr-FR', timezone_id='Europe/Paris')
        pg = ctx.new_page(); suivre(pg, f'{w}×{h}')
        pg.add_init_script("localStorage.setItem('jg-tour', '1')")
        pg.goto(BASE + '/'); pg.wait_for_timeout(900)
        large = pg.evaluate('Math.max(document.documentElement.scrollWidth, innerWidth)')
        if large > w + 1:
            erreurs.append(f'{w}×{h} : la page déborde sur le côté ({large} px)')
        touchables = pg.evaluate("""(() => ['contactBtn', 'briefBtn', 'openGame', 'availBtn'].filter(id => { const b = document.getElementById(id); if (!b || !b.getClientRects().length) return false;
          const r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; if (y < 0 || y > innerHeight) return false;
          const e = document.elementFromPoint(x, y); return !(e && (e === b || b.contains(e))); }))()""")
        for id_ in touchables:
            erreurs.append(f'{w}×{h} : le bouton {id_} ne reçoit pas le toucher (élément masqué ou non cliquable)')
        # Régressions : le texte d'aide ne passe jamais derrière les boutons ou le contenu ; le nombre de jeux du bouton est exact
        pg.wait_for_timeout(400)
        aide = pg.evaluate("""(() => { const h = document.querySelector('.hint'), n = document.querySelectorAll('#gamesPanel .pick:not(#pickServer)').length, out = [];
          if (!document.getElementById('openGame').textContent.includes(String(n))) out.push('le bouton des mises en situation annonce un mauvais nombre : ' + document.getElementById('openGame').textContent + ' (' + n + ')');
          if (getComputedStyle(h).display !== 'none' && !h.classList.contains('hint-cache')) {
            const s = [...h.querySelectorAll('span')].map(x => x.getBoundingClientRect()).find(x => x.width > 0);
            if (s) [...document.querySelectorAll('.dock .pill, .dock button, .dock-mid, .cta, .keys, .scores, .avail')].forEach(e => { const q = e.getBoundingClientRect(); if (q.width > 0 && s.left < q.right - 1 && q.left < s.right - 1 && s.top < q.bottom - 1 && q.top < s.bottom - 1) out.push('le texte d’aide chevauche ' + (e.id || e.className)); });
          }
          return out; })()""")
        for pb in aide:
            erreurs.append(f'{w}×{h} : {pb}')
        for pb in pg.evaluate(MESURE, CLES):
            erreurs.append(f'{w}×{h} : {pb}')
        for panneau, bouton in (('contactPanel', 'contactBtn'), ('secPanel', 'secBtn'), ('supPanel', 'supBtn'), ('gamesPanel', 'openGame'), ('niPanel', 'pickNoNet'), ('rwPanel', 'pickRansom')):
            pg.evaluate(f"document.getElementById('{bouton}').click()"); pg.wait_for_timeout(200)
            if pg.evaluate(f"(() => {{ const c = document.querySelector('#{panneau} .card'), r = c.getBoundingClientRect(); return r.left < -1 || r.right > innerWidth + 1 || r.top < -1 || r.bottom > innerHeight + 1 || c.scrollWidth > c.clientWidth + 2; }})()"):
                erreurs.append(f'{w}×{h} : la fenêtre {panneau} sort de l’écran')
            # Régression : la croix ✕ ne doit jamais recouvrir le bandeau de la fenêtre ; le domaine n'est jamais coupé au tiret
            pb = pg.evaluate(f"""(() => {{ const c = document.querySelector('#{panneau} .card'), x = c.querySelector('.panel-x'), b = c.querySelector(':scope > .g-band'), out = [];
              if (x && b) {{ const r = x.getBoundingClientRect(), q = b.getBoundingClientRect(); if (r.left < q.right - 1 && q.left < r.right - 1 && r.top < q.bottom - 1 && q.top < r.bottom - 1) out.push('la croix recouvre le bandeau de ' + Math.round(q.right - r.left) + ' px'); }}
              if (innerWidth > 300) c.querySelectorAll('.nobr').forEach(n => {{ if (n.getClientRects().length > 1) out.push('le domaine est coupé en deux'); }});
              return out; }})()""")
            for p_ in pb:
                erreurs.append(f'{w}×{h} : fenêtre {panneau} : {p_}')
            if panneau == 'contactPanel':
                # Fenêtre contact : messageries de même hauteur, plus de bouton « Fermer » (la croix suffit), QR code = fiche contact
                ct = pg.evaluate("""(() => { const c = document.querySelector('#contactPanel .card'), h = [...c.querySelectorAll('.webmail .wm:not(.wm-wide)')].map(b => Math.round(b.getBoundingClientRect().height));
                  return { ecart: Math.max(...h) - Math.min(...h), fermer: !!document.getElementById('contactClose'), qr: document.getElementById('qrImg').getAttribute('src') || document.getElementById('qrImg').dataset.src, app: !!c.querySelector('.webmail #openMail') }; })()""")
                if ct['ecart'] > 1 or ct['fermer'] or 'qr-contact.svg' not in ct['qr'] or not ct['app']:
                    erreurs.append(f'{w}×{h} : fenêtre contact {ct}')
            pg.evaluate("document.querySelectorAll('.panel.open').forEach(p => p.classList.remove('open'))")
        ctx.close()
    ok(f'{len(ECRANS)} formes d’écran, du 200×200 au 8K : rien ne déborde ni ne se chevauche, la croix ne touche aucun bandeau')


@groupe(14)
def pied_de_page(nav):
    # Régressions, pied de page tel qu'en ligne (relevés de supervision + numéro de version) :
    # « Activer le son » ne passe jamais sur deux lignes ; le numéro de version reste visible, même sur téléphone ; pas de « · » collé ni doublé
    STATUT = "window.JG_STATUS = {checked: '2026-10-30T11:04:00Z', https: 200, mx: [], dnssec: true};"
    for w, h in [(1440, 900), (1000, 700), (920, 700), (874, 402), (874, 330), (402, 874), (375, 667), (320, 568)]:
        ctx = nav.new_context(viewport={'width': w, 'height': h}, has_touch=w < 1100, is_mobile=w < 1100, locale='fr-FR', timezone_id='Europe/Paris')
        pg = ctx.new_page(); suivre(pg, f'pied {w}×{h}')
        pg.route('**/assets/status.js', lambda r: r.fulfill(status=200, content_type='application/javascript', body=STATUT))
        pg.add_init_script("localStorage.setItem('jg-tour', '1'); window.JG_VERSION = {v: 'v2026.10.30.9', url: 'https://github.com/jeremy-grosjean/jeremy-grosjean.fr/commit/0000000'}")
        pg.goto(BASE + '/'); pg.wait_for_timeout(1200)
        pied = pg.evaluate("""(() => { const out = [], v = document.querySelector('#updLine .ver-link'), dm = document.querySelector('.dock-mid');
          document.querySelectorAll('.dock .pill').forEach(b => { const l = b.querySelector('.lbl'); if (b.getBoundingClientRect().width > 0 && (b.scrollWidth > b.clientWidth + 1 || (l && l.getBoundingClientRect().width > 2 && l.getClientRects().length > 1) || (l && l.getBoundingClientRect().height > 22)))
            out.push('le bouton ' + (b.id || b.className) + ' passe sur deux lignes ou déborde'); });
          if (!v || v.getBoundingClientRect().width === 0 || getComputedStyle(document.getElementById('updLine')).display === 'none') out.push('numéro de version invisible');
          const txt = dm.innerText.replace(/\\s+/g, ' ');
          if (/[^\\s]·/.test(txt) || /·\\s*·/.test(txt)) out.push('« · » collé ou doublé : ' + txt);
          return out; })()""")
        for pb in pied:
            erreurs.append(f'{w}×{h} : {pb}')
        ctx.close()
    ok('pied de page en ligne : « Activer le son » sur une ligne, numéro de version visible de l’ordinateur au téléphone')


@groupe(9)
def telephone_tourne(nav):
    # Régression : téléphone tourné à l'horizontale puis remis droit, le journal de démarrage ([ OK ] …) s'affiche tout de suite
    ctx = nav.new_context(viewport={'width': 402, 'height': 874}, has_touch=True, is_mobile=True, locale='fr-FR', timezone_id='Europe/Paris')
    pg = ctx.new_page(); suivre(pg, 'rotation')
    pg.add_init_script("localStorage.setItem('jg-tour', '1')")
    pg.goto(BASE + '/'); pg.wait_for_timeout(6500)
    pg.set_viewport_size({'width': 874, 'height': 402}); pg.wait_for_timeout(1500)
    pg.set_viewport_size({'width': 402, 'height': 874}); pg.wait_for_timeout(400)
    vis = pg.evaluate("[...document.querySelectorAll('#bootlog li')].map(li => +getComputedStyle(li).opacity)")
    if len(vis) < 4 or min(vis) < 0.99:
        erreurs.append(f'rotation du téléphone : le journal de démarrage reste vide après retour à la verticale {vis}')
    ctx.close()
    ok('téléphone tourné puis remis droit : le journal de démarrage reste affiché')


@groupe(3)
def accueil_sans_defilement(nav):
    # Téléphone tenu droit : la page d'accueil tient dans l'écran et ne défile pas (même si l'écran du téléphone
    # est plus grand que la zone visible, à cause des barres du navigateur) ; sur ordinateur non plus
    for nom, opts in (('téléphone', {'viewport': {'width': 402, 'height': 744}, 'screen': {'width': 402, 'height': 874}, 'has_touch': True, 'is_mobile': True}),
                      ('ordinateur', {'viewport': {'width': 1280, 'height': 800}, 'screen': {'width': 1440, 'height': 900}})):
        ctx = nav.new_context(locale='fr-FR', timezone_id='Europe/Paris', **opts)
        pg = ctx.new_page(); suivre(pg, f'sans défilement {nom}'); pg.add_init_script("localStorage.setItem('jg-tour', '1')")
        pg.goto(BASE + '/'); pg.wait_for_timeout(900)
        if pg.evaluate("document.documentElement.scrollHeight > innerHeight + 1"):
            erreurs.append(f'{nom} : la page d’accueil défile alors qu’elle tient dans l’écran')
        ctx.close()
    ok('page d’accueil sans défilement inutile, sur téléphone tenu droit comme sur ordinateur')


@groupe(32)
def affichage_agrandi(nav):
    # Réglages d'affichage (taille, espacement, contraste) sur téléphone : rien ne sort de l'écran, l'heure ne touche pas le nom (remarque du 25/12/2026, iPhone 15)
    ctx = nav.new_context(viewport={'width': 393, 'height': 740}, has_touch=True, is_mobile=True, locale='en-US', timezone_id='Asia/Manila', reduced_motion='reduce')
    pg = ctx.new_page(); suivre(pg, 'réglages'); pg.goto(BASE + '/')
    for lg_ in ('en', 'fr', 'ko'):
        for taille_ in ('m', 'l', 'xl'):
            pg.evaluate("a => { localStorage.setItem('jg-tour', '1'); localStorage.setItem('jg-lang', a[0]); localStorage.setItem('jg-a11y', JSON.stringify({ size: a[1], contrast: true, font: true })); }", [lg_, taille_]); pg.reload(); pg.wait_for_timeout(2200)
            for w in (320, 360, 393, 430):
                pg.set_viewport_size({'width': w, 'height': 740}); pg.wait_for_timeout(220)
                pb = pg.evaluate("""() => { const L = document.documentElement.clientWidth, R = q => document.querySelector(q).getBoundingClientRect(), o = [];
                  for (const e of document.querySelectorAll('#contactBtn,#briefBtn,.cta-note,.play-link,#scoresM,.avail,.bootlog,.bootlog li > span,#nameFx,#heroPhoto,.typeline,.topbar > *,.clock,.dock .pill,.legal-link')) { const r = e.getBoundingClientRect(); if (r.width > 1 && (r.left < -.5 || r.right > L + .5)) o.push((e.id || e.className) + ' ' + Math.round(r.left) + '-' + Math.round(r.right)); }
                  if (R('.clock').bottom > R('#domain').top + 1) o.push('heure sur le nom'); return o.slice(0, 4); }""")
                if pb: erreurs.append(f'réglages {lg_} {taille_} {w} : {pb}')
    ctx.close()
    ok('texte agrandi, espacé et contrasté sur téléphone (320 à 430 px) : rien ne sort de l’écran, l’heure ne touche pas le nom')


@groupe(3)
def application_installable(nav):
    # Application installable (Android, iPhone, ordinateur) : manifeste complet, portrait et paysage,
    # icônes présentes, raccourcis de l'icône (/#contact, /#jeux, /#recruteur) qui ouvrent bien la bonne fenêtre
    ctx = nav.new_context(viewport={'width': 402, 'height': 874}, has_touch=True, is_mobile=True, locale='fr-FR', timezone_id='Europe/Paris')
    pg = ctx.new_page(); suivre(pg, 'application'); pg.add_init_script("localStorage.setItem('jg-tour', '1')")
    pg.goto(BASE + '/'); pg.wait_for_timeout(600)
    # lu par le test lui-même (la CSP de la version en ligne interdit à la page de télécharger quoi que ce soit, c'est voulu)
    lien = pg.evaluate("document.querySelector('link[rel=manifest]').href")
    m_ = pg.request.get(lien).json()
    man = {'m': m_, 'ic': [pg.request.get(BASE + i['src']).ok and 'png' in pg.request.get(BASE + i['src']).headers.get('content-type', '') for i in m_['icons']],
           'ios': pg.evaluate("!!document.querySelector('meta[name=apple-mobile-web-app-title]') && !!document.querySelector('link[rel=apple-touch-icon]')")}
    m = man['m']
    if not (m.get('display') == 'standalone' and m.get('orientation') == 'any' and m.get('start_url') == '/' and m.get('lang') == 'fr'
            and any(i.get('purpose') == 'maskable' for i in m['icons']) and all(man['ic']) and man['ios'] and 0 < len(m.get('short_name', '')) <= 12
            and [x['url'] for x in m.get('shortcuts', [])] == ['/#contact', '/#jeux', '/#recruteur', '/#fiche', '/?mode=carte']):
        erreurs.append(f'application installable : manifeste incomplet {man}')
    for ancre, panneau in (('#contact', 'contactPanel'), ('#jeux', 'gamesPanel'), ('#fiche', 'briefPanel')):
        pg.goto(BASE + '/' + ancre); pg.wait_for_timeout(700)
        if not pg.evaluate(f"document.getElementById('{panneau}').classList.contains('open')"):
            erreurs.append(f'raccourci {ancre} : la fenêtre {panneau} ne s’ouvre pas')
    ctx.close()
    ok('application installable : manifeste complet (portrait et paysage), icônes, 5 raccourcis (#contact, #jeux, #recruteur, #fiche, carte de visite)')


@groupe(135)
def iphone_et_doigt(nav):
    # Lot 121 : app de l'écran d'accueil sur iPhone. Depuis iOS 26, l'écran annoncé est trop court, de la hauteur de la barre d'état, tant que la page
    # est plus courte que le vrai écran : il restait une bande vide en bas. Le test rejoue ce défaut : la page doit être aussi haute que l'écran, iOS rend
    # alors la place, et tout doit tomber juste. Si la place n'est jamais rendue, la page revient d'elle-même à la hauteur annoncée.
    if MOTEUR == 'chromium':
        def app_iphone(larg, haut, barre, bas, ancre='', avant=''):
            c = nav.new_context(viewport={'width': larg, 'height': haut - barre}, screen={'width': larg, 'height': haut}, has_touch=True, is_mobile=True, locale='fr-FR', timezone_id='Europe/Paris',
                                user_agent='Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148')
            c.add_init_script("localStorage.setItem('jg-tour', '1'); Object.defineProperty(navigator, 'standalone', { get: () => true });" + avant); p = c.new_page(); suivre(p, f'app iPhone {larg}x{haut}')
            c.new_cdp_session(p).send('Emulation.setSafeAreaInsetsOverride', {'insets': {'top': barre, 'topMax': barre, 'bottom': bas, 'bottomMax': bas, 'left': 0, 'leftMax': 0, 'right': 0, 'rightMax': 0}})
            p.goto(BASE + '/' + ancre); return c, p
        MESURE = """() => { const r = s => document.querySelector(s).getBoundingClientRect(), t = document.createRange(); t.selectNodeContents(document.querySelector('.clock'));
          return { page: document.documentElement.scrollHeight, vue: innerHeight, boutons: r('.topbar').top, saut: r('.skip').bottom, ecart: Math.min(r('h1').top, r('#heroPhoto').top) - t.getBoundingClientRect().bottom,
            fixes: [...document.querySelectorAll('canvas, .season-fx')].filter(e => getComputedStyle(e).position === 'fixed' && e.getBoundingClientRect().height > 5).map(e => Math.round(e.getBoundingClientRect().bottom)) }; }"""
        for larg, haut, barre, bas in ((375, 667, 20, 0), (390, 844, 47, 34), (402, 874, 62, 34), (440, 956, 62, 34)):
            ctx, pg = app_iphone(larg, haut, barre, bas); pg.wait_for_timeout(900)
            if pg.evaluate('document.documentElement.scrollHeight') < haut: erreurs.append(f'app iPhone {larg}x{haut} : page plus courte que l’écran, une bande vide reste en bas')
            pg.set_viewport_size({'width': larg, 'height': haut}); pg.wait_for_timeout(1600); v = pg.evaluate(MESURE)
            if v['page'] != haut or any(f != haut for f in v['fixes']): erreurs.append(f'app iPhone {larg}x{haut} : décor ou page qui ne vont pas jusqu’en bas {v}')
            if v['boutons'] < barre + 8 or v['ecart'] < 7 or v['saut'] > 0: erreurs.append(f'app iPhone {larg}x{haut} : haut de page collé à la barre d’état, date trop près du nom ou lien d’évitement visible {v}')
            ctx.close()
        ctx, pg = app_iphone(402, 874, 62, 34); pg.wait_for_timeout(4300); v = pg.evaluate(MESURE)
        if v['page'] > 812 + 12: erreurs.append(f'app iPhone, place jamais rendue par iOS : la page devrait revenir à la hauteur annoncée {v}')
        ctx.close()
        # une bulle du traîneau ne cache ni l'heure, ni la date, ni le nom (le renne en retard : « Attendez-moi ! »)
        ctx, pg = app_iphone(402, 874, 62, 34, '#traineau-19', """window.__bulles = []; { const f = CanvasRenderingContext2D.prototype.fillText; CanvasRenderingContext2D.prototype.fillText = function (s, x, y, ...z) {
          if (this.canvas.className === 'traineau' && x === 0 && y === 1) { const m = this.getTransform(), d = this.canvas.width / this.canvas.getBoundingClientRect().width, w = this.measureText(s).width / 2 + 13; window.__bulles.push([m.e / d - w, m.f / d - 16, m.e / d + w, m.f / d + 16]); }
          return f.call(this, s, x, y, ...z); }; }"""); pg.wait_for_timeout(700); pg.set_viewport_size({'width': 402, 'height': 874}); fin = time.time() + 20
        while time.time() < fin and pg.evaluate('window.__bulles.length') < 5: pg.wait_for_timeout(200)
        v = pg.evaluate("""() => { const t = e => { const r = document.createRange(); r.selectNodeContents(document.querySelector(e)); return r.getBoundingClientRect(); };
          return [window.__bulles.length, window.__bulles.some(b => [t('.clock'), t('h1'), document.querySelector('#heroPhoto').getBoundingClientRect()].some(r => b[0] < r.right - 1 && r.left < b[2] - 1 && b[1] < r.bottom - 2 && r.top < b[3] - 2))]; }""")
        if v[0] < 5 or v[1]: erreurs.append(f'bulle du renne : absente, ou posée sur la date ou le nom {v}')
        ctx.close()
        ok('app de l’écran d’accueil sur 4 iPhone, écran annoncé trop court comme sous iOS 26 : page et neige jusqu’en bas, haut de page dégagé, retour prévu si iOS ne rend pas la place, bulle à côté du nom')
    # Lot 122 : tout reste atteignable au doigt. « Pause » est dans l'écran ; dans l'app, aucune fenêtre ne passe sous l'heure ; l'alerte de Noël ne se pose
    # plus sur « Fermer » ; la pastille ↓ dit vrai ; « Tout immobile » se garde en toute saison ; le très grand texte et les petits écrans ne coupent rien.
    nb = len(erreurs); DATE = "{const D=Date,k=new D('%s').getTime()-D.now();window.Date=class extends D{constructor(...a){a.length?super(...a):super(D.now()+k)}static now(){return D.now()+k}}}"
    def doigt(w, h, avant='', ancre=''):
        c = nav.new_context(viewport={'width': w, 'height': h}, has_touch=True, is_mobile=True, locale='fr-FR', timezone_id='Europe/Paris'); p = c.new_page(); suivre(p, f'lot 122, {w}x{h}')
        p.add_init_script("localStorage.setItem('jg-tour', '1');" + avant); p.goto(BASE + '/' + ancre); p.wait_for_timeout(900); return c, p
    clic = lambda p, i, ms=450: (p.evaluate("i => document.getElementById(i).click()", i), p.wait_for_timeout(ms))
    for w, h in ((402, 682), (360, 640), (820, 1180), (874, 402)):
        ctx, pg = doigt(w, h)
        for i in ('openGame', 'pickServer', 'start', 'lvGo'): clic(pg, i, 350)
        r = pg.evaluate("(() => { const b = document.getElementById('pauseBtn'), r = b.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom), r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom < innerHeight / 2 && b.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2))]; })()")
        if not r[4]: erreurs.append(f'jeu « Protéger le serveur » {w}x{h} : bouton Pause hors de l’écran ou recouvert {r}')
        ctx.close()
    if MOTEUR == 'chromium':
        for larg, haut, barre, bas in ((402, 874, 62, 34), (375, 667, 20, 0)):
            ctx, pg = app_iphone(larg, haut, barre, bas); pg.wait_for_timeout(900); pg.set_viewport_size({'width': larg, 'height': haut}); pg.wait_for_timeout(500)
            for i in ('availBtn', 'contactBtn', 'secBtn', 'supBtn', 'glossBtn', 'openGame', 'findBtn'):
                clic(pg, i, 900 if i == 'findBtn' else 450); r = pg.evaluate("(() => { const p = [...document.querySelectorAll('.panel.open')].pop(); if (!p) return null; const c = p.querySelector('.card').getBoundingClientRect(), x = p.querySelector('.panel-x'); return [p.id, Math.round(c.top), Math.round(c.bottom), x ? Math.round(x.getBoundingClientRect().top) : 999]; })()")
                if not r or r[1] < barre or r[3] < barre or r[2] > haut: erreurs.append(f'app iPhone {larg}x{haut}, fenêtre de {i} : sous l’heure ou hors de l’écran {r}')
                pg.keyboard.press('Escape'); pg.wait_for_timeout(150)
            ctx.close()
        # le panneau du GPS (« Dans 200 mètres, tournez à droite ») laisse voir l'heure, la date et le nom
        ctx, pg = app_iphone(402, 874, 62, 34, '#traineau-32', """window.__gps = []; { const f = CanvasRenderingContext2D.prototype.fillText; CanvasRenderingContext2D.prototype.fillText = function (s, x, y, ...z) {
          if (this.canvas.className === 'traineau' && /tournez|demi-tour/.test(s)) window.__gps.push(y); return f.call(this, s, x, y, ...z); }; }"""); pg.wait_for_timeout(400); pg.set_viewport_size({'width': 402, 'height': 874}); fin = time.time() + 15
        while time.time() < fin and pg.evaluate('window.__gps.length') < 5: pg.wait_for_timeout(200)
        v = pg.evaluate("[window.__gps.length, Math.min(...window.__gps), document.querySelector('h1').getBoundingClientRect().bottom]")
        if v[0] < 5 or v[1] < v[2]: erreurs.append(f'panneau du GPS : absent, ou posé sur l’heure ou le nom {v}')
        ctx.close()
    ctx, pg = doigt(402, 760, DATE % '2026-12-24T18:00:00', '#cheminee'); fin = time.time() + 12
    while time.time() < fin and not pg.evaluate("!!document.querySelector('.noel-alerte.vu')"): pg.wait_for_timeout(200)
    v1 = pg.evaluate("(e => !!e && getComputedStyle(e).display !== 'none')(document.querySelector('.noel-alerte'))"); clic(pg, 'contactBtn'); v2 = pg.evaluate("(e => !!e && getComputedStyle(e).display !== 'none')(document.querySelector('.noel-alerte'))")
    if not v1 or v2: erreurs.append(f'alerte de Noël : absente, ou posée sur une fenêtre ouverte {v1} {v2}')
    ctx.close()
    ctx, pg = doigt(402, 760); clic(pg, 'findBtn', 1500); pg.locator('#atPanel input[type=search]').first.click(); pg.keyboard.type('droits linux chmod'); pg.wait_for_timeout(700)
    r = pg.evaluate("(c => [c.classList.contains('more'), c.scrollHeight - c.scrollTop - c.clientHeight])(document.querySelector('#atPanel .card'))")
    if r[0] or r[1] > 12: erreurs.append(f'pastille ↓ : encore là alors que toute la fenêtre est visible {r}')
    ctx.close()
    for jour in ('2027-02-06', '2027-03-27', '2027-10-31'):
        ctx, pg = doigt(402, 760, DATE % (jour + 'T11:00:00')); pg.wait_for_timeout(500); clic(pg, 'dispBtn'); clic(pg, 'a11yStill')
        if not pg.evaluate("JSON.parse(localStorage.getItem('jg-a11y') || '{}').still"): erreurs.append(f'réglage « Tout immobile » non gardé le {jour}')
        ctx.close()
    ctx, pg = doigt(360, 760, """localStorage.setItem('jg-a11y', '{"size":"xl"}');"""); LARGE = "(() => { const c = [...document.querySelectorAll('.panel.open')].pop().querySelector('.card'); return c.scrollWidth - c.clientWidth; })()"
    for i in ('scoresBtn', 'newsBtn', 'supBtn', 'secBtn'):
        clic(pg, i); r = pg.evaluate(LARGE); pg.keyboard.press('Escape'); pg.wait_for_timeout(150)
        if r > 0: erreurs.append(f'très grand texte, fenêtre de {i} : dépasse de {r} px')
    ctx.close()
    ctx, pg = doigt(360, 640); clic(pg, 'findBtn', 1500)
    pg.evaluate(CHOISIT + "(b => /obtient son adresse/.test(b.textContent))"); pg.wait_for_timeout(700)
    r = pg.evaluate("(() => { const s = document.querySelector('.at-scene').getBoundingClientRect(); return [...document.querySelectorAll('.at-ov b')].map(b => { const t = document.createRange(); t.selectNodeContents(b); const r = t.getBoundingClientRect(); return [b.textContent, r.left >= s.left && r.right <= s.right]; }).filter(x => !x[1]); })()")
    if r: erreurs.append(f'atelier, noms coupés au bord du cadre : {r}')
    ctx.close()
    # Écran tourné : la glace de Noël suit même derrière une fenêtre (la page devenait plus large que l'écran), et une scène dessinée repart à la bonne taille
    ctx, pg = doigt(1180, 820, DATE % '2026-12-26T15:00:00'); pg.wait_for_timeout(1800); clic(pg, 'contactBtn'); pg.set_viewport_size({'width': 820, 'height': 1180}); pg.wait_for_timeout(900)
    r = pg.evaluate("document.documentElement.scrollWidth - innerWidth")
    if r > 0: erreurs.append(f'tablette tournée pendant les fêtes, fenêtre ouverte : la page dépasse de {r} px')
    ctx.close()
    ctx, pg = doigt(402, 760); clic(pg, 'findBtn', 1500); pg.evaluate(CHOISIT + "(b => /obtient son adresse/.test(b.textContent))"); pg.wait_for_timeout(500)
    pg.set_viewport_size({'width': 760, 'height': 402}); pg.wait_for_timeout(900); r = pg.evaluate("(() => { const s = document.querySelector('.at-scene'), c = s.querySelector('canvas'); return [s.clientWidth, c.width / c.height - s.clientWidth / s.clientHeight, s.innerText.includes('Discover')]; })()")
    if abs(r[1]) > .03 or not r[2]: erreurs.append(f'scène de l’atelier étirée après avoir tourné le téléphone {r}')
    ctx.close()
    # Dates : le nom du décor du jour dans « Affichage » (il manquait le 1er mai, le 21 juin au soir, le 14 juillet et à la mi-automne), « C’est ce soir » le
    # 31 décembre, et la Supervision d'un site pas remis en ligne depuis deux mois (le nombre de jours du certificat n'aurait plus de sens)
    for lg in ('fr', 'en', 'zh-Hans', 'zh-Hant', 'yue', 'ko'):
        v = []
        for jour in ('2027-05-01T11:00:00', '2027-06-21T21:30:00', '2027-07-14T11:00:00', '2027-09-15T11:00:00'):
            ctx, pg = doigt(402, 760, f"localStorage.setItem('jg-lang', '{lg}');" + DATE % jour); clic(pg, 'dispBtn', 250); v.append(pg.evaluate("document.getElementById('fxSeasonNow').textContent")); ctx.close()
        if any('undefined' in x or len(x) < 3 for x in v): erreurs.append(f'décor du jour sans nom ({lg}) : {v}')
    ctx, pg = doigt(402, 760, DATE % '2026-12-31T20:00:00'); fin = time.time() + 9; v = ''
    while time.time() < fin and not v: v = pg.evaluate("(document.querySelector('.mo-compteur b') || {}).textContent || ''"); pg.wait_for_timeout(150)
    if v != 'C’est ce soir': erreurs.append(f'compteur du Nouvel An, le soir du 31 décembre : « {v} »')
    ctx.close()
    ctx = nav.new_context(viewport={'width': 402, 'height': 760}, locale='fr-FR', timezone_id='Europe/Paris'); pg = ctx.new_page(); suivre(pg, 'vieux relevé'); pg.add_init_script("localStorage.setItem('jg-tour', '1');" + DATE % '2027-03-02T12:00:00')
    pg.route('**/assets/status.js*', lambda r: r.fulfill(status=200, content_type='application/javascript', body="window.JG_STATUS = {checked: '2026-12-26T18:16:00Z', https: 200, tlsDays: 25, mx: ['mx0'], dnssec: true, uptime30: 100, uptimeDays: [100, 100]};"))
    pg.goto(BASE + '/'); pg.wait_for_timeout(1200); clic(pg, 'supBtn'); v = pg.evaluate("document.getElementById('supPanel').innerText")
    if 'encore 25' in v or 'renouvelé automatiquement' not in v or 'aujourd’hui' in v: erreurs.append('Supervision : un vieux relevé compte encore les jours du certificat, ou se dit « aujourd’hui »')
    ctx.close()
    if len(erreurs) == nb: ok('au doigt : bouton Pause dans l’écran, fenêtres jamais sous l’heure dans l’app, alerte de Noël cachée derrière une fenêtre, pastille ↓ juste, réglage gardé en toute saison, très grand texte sans débordement, décor du jour nommé dans les 6 langues, vieux relevé juste')


@groupe(24)
def trente_secondes(nav):
    # Fenêtre « En 30 secondes » en tuiles : 8 tuiles, 6 domaines en pastilles, 2 boutons principaux, plus de « Fermer »
    # (la croix suffit) ; rien ne déborde, dans les 6 langues, du téléphone (320 px) à l'ordinateur
    for w, h in [(320, 568), (402, 874), (874, 402), (1280, 800)]:
        ctx = nav.new_context(viewport={'width': w, 'height': h}, has_touch=w < 1100, is_mobile=w < 1100, locale='fr-FR', timezone_id='Europe/Paris')
        pg = ctx.new_page(); suivre(pg, f'tuiles {w}×{h}'); pg.add_init_script("localStorage.setItem('jg-tour', '1')")
        pg.goto(BASE + '/'); pg.wait_for_timeout(700)
        for lg in pg.evaluate("Object.keys(window.JG_I18N)"):
            pg.evaluate(f"localStorage.setItem('jg-lang', '{lg}')")
            pg.reload(); pg.wait_for_timeout(500)
            r = pg.evaluate("""(() => { document.getElementById('availBtn').click(); const c = document.querySelector('#briefPanel .card'), out = [];
              const tu = c.querySelectorAll('#briefList > div'), pa = c.querySelectorAll('#briefDoms li');
              if (tu.length !== 8) out.push(tu.length + ' tuiles');
              if (pa.length !== 6) out.push(pa.length + ' pastilles');
              if (c.querySelector('#briefClose')) out.push('bouton Fermer encore là');
              if (c.querySelectorAll('.actions button').length !== 2) out.push('pas 2 boutons principaux');
              const cr = c.getBoundingClientRect();
              c.querySelectorAll('#briefList > div, #briefDoms li, .actions button, .brief-links button').forEach(e => { const q = e.getBoundingClientRect(); if (!q.width) return; if (q.right > cr.right + 1 || q.left < cr.left - 1 || e.scrollWidth > e.clientWidth + 2) out.push('déborde : ' + e.textContent.slice(0, 30)); });
              if (cr.right > innerWidth + 1 || cr.left < -1) out.push('fenêtre hors écran');
              if (!document.getElementById('briefDomLbl').textContent.trim()) out.push('titre des domaines vide');
              return out; })()""")
            for p_ in r: erreurs.append(f'{w}×{h} {lg} : fiche « En 30 secondes » : {p_}')
        ctx.close()
    ok('fiche « En 30 secondes » en tuiles : 8 tuiles, 6 domaines, 2 boutons, dans les 6 langues, du 320 px à l’ordinateur')


@groupe(6)
def textes_et_dates(nav):
    # Lot 79 : textes à jour dans les 6 langues (FAQ sans question en double, partage et « about » sans ancien texte de recherche ni « en construction »),
    # focus sur le titre dès la 1re ouverture des fenêtres à bandeau, jours fériés mobiles exclus des créneaux
    ctx = nav.new_context(viewport={'width': 1280, 'height': 800}, locale='fr-FR', timezone_id='Europe/Paris')
    pg = ctx.new_page(); suivre(pg, 'lot 79'); pg.add_init_script("localStorage.setItem('jg-tour', '1'); localStorage.setItem('jg-lang', 'fr')")
    pg.goto(BASE + '/'); pg.wait_for_timeout(700)
    r = pg.evaluate("""(() => { const out = [], perime = /altern|work-study|工学交替|建教合作|工讀|일·학습|construction|建设中|建置中|建設緊|준비 중/i;
      for (const [lg, T] of Object.entries(window.JG_I18N)) {
        if (new Set(T.faqQ).size !== T.faqQ.length) out.push(lg + ' : question en double dans la FAQ');
        for (const [k, v] of [['shMailBody', T.shMailBody('U')], ['bdShareText', T.bdShareText(1, 2, 'x', 'U')], ['tAbout', T.tAbout], ['shMailSubject', T.shMailSubject]])
          if (perime.test(v)) out.push(lg + ' : ' + k + ' périmé « ' + v.slice(0, 60) + ' »');
      }
      return out; })()""")
    for p_ in r: erreurs.append('textes : ' + p_)
    for btn, titre in (('secBtn', 'secTitle'), ('supBtn', 'supTitle'), ('contactBtn', 'contactTitle')):
        pg.focus('#' + btn); pg.keyboard.press('Enter'); pg.wait_for_timeout(300)
        f_ = pg.evaluate("document.activeElement.id || document.activeElement.className")
        if f_ != titre: erreurs.append(f'1re ouverture de {btn} : focus sur « {f_} » au lieu du titre')
        pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
    ctx.close()
    ctx = nav.new_context(viewport={'width': 1280, 'height': 800}, locale='fr-FR', timezone_id='Europe/Paris')
    pg = ctx.new_page(); suivre(pg, 'jours fériés'); pg.add_init_script("localStorage.setItem('jg-tour', '1'); localStorage.setItem('jg-lang', 'fr')")
    pg.clock.install(time='2027-03-25T09:00:00+01:00')  # jeudi avant Pâques 2027 : le lundi 29 mars est férié
    pg.goto(BASE + '/#fiche'); pg.wait_for_timeout(700)
    jours = pg.evaluate("(() => { document.getElementById('briefSlot').click(); return [...document.querySelectorAll('#slotDays .slot-tab')].map(b => b.getAttribute('aria-label') || b.textContent); })()")
    if len(jours) != 8 or any('29 mars' in j for j in jours):
        erreurs.append(f'créneaux : lundi de Pâques proposé ou pas 8 jours {jours}')
    ctx.close()
    # Lot 80 : en français, le 1er du mois s'écrit « 1er » (horloge, créneaux)
    ctx = nav.new_context(viewport={'width': 1280, 'height': 800}, locale='fr-FR', timezone_id='Europe/Paris')
    pg = ctx.new_page(); suivre(pg, '1er du mois'); pg.add_init_script("localStorage.setItem('jg-tour', '1'); localStorage.setItem('jg-lang', 'fr')")
    pg.clock.install(time='2027-03-29T09:00:00+02:00')  # lundi de Pâques : créneaux à partir du mardi 30 mars, dont le jeudi 1er avril
    pg.goto(BASE + '/#fiche'); pg.wait_for_timeout(700)
    r = pg.evaluate("(() => { document.getElementById('briefSlot').click(); return [document.getElementById('cDate').textContent, ...[...document.querySelectorAll('#slotDays .slot-tab')].map(b => b.getAttribute('aria-label'))]; })()")
    if not any('jeudi 1er avril' in x for x in r) or any(' 1 avril' in x for x in r):
        erreurs.append(f'dates : « 1er » attendu {r}')
    ctx.close()
    ok('textes à jour dans les 6 langues, focus sur le titre dès la 1re ouverture, lundi de Pâques exclu des créneaux, « 1er » du mois')


@groupe(12)
def page_404_et_focus(nav):
    # Lot 81 : page 404 sur petit téléphone et à l'horizontale, avec une adresse longue : rien ne déborde sur le côté, le haut (logo, « 404 ») reste visible
    for w, h in [(320, 568), (844, 390), (667, 375)]:
        ctx = nav.new_context(viewport={'width': w, 'height': h}, locale='fr-FR')
        pg = ctx.new_page(); suivre(pg, f'404 {w}×{h}')
        pg.goto(BASE + '/xyz/une-adresse-tres-longue-qui-nexiste-pas-du-tout-vraiment'); pg.wait_for_timeout(400)
        r = pg.evaluate("({ cote: document.documentElement.scrollWidth > innerWidth + 1, haut: [...document.querySelectorAll('body *')].some(e => e.getBoundingClientRect().top < -1) })")
        if r['cote'] or r['haut']: erreurs.append(f'page 404 {w}×{h} : {r}')
        ctx.close()
    # Lot 82 : les mots écrits sur les boutons Thème et Langue font partie de leur nom (commande vocale) ;
    # une fenêtre ouverte par un lien direct (#faq) ou la vue recruteur, une fois fermée, rend le focus au titre de l'accueil
    for lg in ['fr', 'en', 'ko', 'zh-Hans']:
        ctx = nav.new_context(viewport={'width': 1280, 'height': 800}); ctx.add_init_script(f"try {{ localStorage.setItem('jg-lang', '{lg}') }} catch (e) {{}}")
        pg = ctx.new_page(); suivre(pg, f'noms des boutons {lg}'); pg.goto(BASE + '/'); pg.wait_for_timeout(700)
        r = pg.evaluate("(() => { const n = s => s.replace(/[\\s:：]+/g, ''); const b = document.getElementById('themeBtn'); return n(b.getAttribute('aria-label')).includes(n(b.innerText)); })()")
        if not r: erreurs.append(f'bouton Thème ({lg}) : le texte visible n’est pas dans son nom')
        ctx.close()
    ctx = nav.new_context(viewport={'width': 390, 'height': 844}); pg = ctx.new_page(); suivre(pg, 'nom du bouton Langue'); pg.goto(BASE + '/'); pg.wait_for_timeout(700)
    if 'langShort' not in (pg.get_attribute('#langBtn', 'aria-labelledby') or ''): erreurs.append('bouton Langue : le code court (FR) n’est pas dans son nom')
    ctx.close()
    for h in ['#faq', '#recruteur']:
        ctx = nav.new_context(viewport={'width': 1280, 'height': 800}); pg = ctx.new_page(); suivre(pg, f'focus après {h}')
        pg.goto(BASE + '/'); pg.wait_for_timeout(700); pg.evaluate(f"location.hash = '{h}'"); pg.wait_for_timeout(600)
        pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
        if pg.evaluate('document.activeElement.id') != 'domain': erreurs.append(f'{h} fermé : focus perdu ({pg.evaluate("document.activeElement.tagName")})')
        ctx.close()
    ok('page 404 sans débordement, noms des boutons Thème et Langue, focus rendu après une fenêtre ouverte par lien')


@groupe(13)
def methode(nav):
    # Lot 84 : fenêtre « Ma méthode de support » (lien direct, bouton des compétences et de la FAQ, commande du terminal) et mots du support dans le glossaire
    for lg in ['fr', 'en', 'zh-Hans', 'zh-Hant', 'yue', 'ko']:
        ctx = nav.new_context(viewport={'width': 390, 'height': 844}); ctx.add_init_script(f"try {{ localStorage.setItem('jg-lang', '{lg}') }} catch (e) {{}}")
        pg = ctx.new_page(); suivre(pg, f'méthode {lg}'); pg.goto(BASE + '/#methode'); pg.wait_for_timeout(800)
        r = pg.evaluate("[document.getElementById('mtPanel').classList.contains('open'), document.querySelectorAll('#mtPanel .mt-steps li').length, document.querySelectorAll('#mtPanel details').length, document.querySelectorAll('#mtPanel summary .gl-t, #mtPanel summary button').length, document.documentElement.scrollWidth > innerWidth]")
        if r != [True, 6, 12, 0, False]: erreurs.append(f'méthode ({lg}) : {r} au lieu de [ouverte, 6 étapes, 12 situations, aucun bouton dans les titres, pas de débordement]')
        ctx.close()
    ctx = nav.new_context(viewport={'width': 1280, 'height': 800}); pg = ctx.new_page(); suivre(pg, 'méthode, accès'); pg.goto(BASE + '/'); pg.wait_for_timeout(700)
    pg.evaluate("location.hash = '#competences'"); pg.wait_for_timeout(500); pg.click('#skMethode'); pg.wait_for_timeout(300)
    if not pg.evaluate("document.getElementById('mtPanel').classList.contains('open')"): erreurs.append('méthode : le bouton des compétences ne l’ouvre pas')
    pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
    pg.evaluate("location.hash = '#faq'"); pg.wait_for_timeout(500); pg.click('#faqMethode'); pg.wait_for_timeout(300)
    if not pg.evaluate("document.getElementById('mtPanel').classList.contains('open')"): erreurs.append('méthode : le bouton de la FAQ ne l’ouvre pas')
    pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
    pg.evaluate("document.getElementById('glossBtn').click()"); pg.wait_for_timeout(300)
    if pg.evaluate("[...document.querySelectorAll('#glossList dt')].map(d => d.textContent).filter(x => ['MFA', 'GLPI', 'ITIL', 'BitLocker', 'Intune', 'LDAP'].includes(x)).length") != 6: erreurs.append('glossaire : mots du support manquants')
    ctx.close()
    ok('méthode de support dans les 6 langues, mots du support dans le glossaire')


@groupe(5)
def bons_reflexes(nav):
    # Lot 85 : jeu « Les bons réflexes » jouable jusqu'au bout (bonnes réponses : 80/80), une mauvaise réponse ne compte pas plein, lancement depuis « Ma méthode »
    for lg, taille in (('fr', (390, 844)), ('ko', (1280, 800))):
        ctx = nav.new_context(viewport={'width': taille[0], 'height': taille[1]}); ctx.add_init_script(f"try {{ localStorage.setItem('jg-lang', '{lg}') }} catch (e) {{}}")
        pg = ctx.new_page(); suivre(pg, f'bons réflexes {lg}'); pg.goto(BASE + '/#methode'); pg.wait_for_timeout(800)
        pg.click('#mtPlay'); pg.wait_for_timeout(300)
        if not pg.evaluate("document.getElementById('rfPanel').classList.contains('open')"): erreurs.append(f'bons réflexes ({lg}) : « Tester mes réflexes » n’ouvre pas le jeu')
        for i in range(8):
            pg.evaluate(f"(() => {{ const goods = window.JG_I18N['{lg}'].rf.map(r => r[0]), bs = [...document.querySelectorAll('#rfOpts button')]; if ({i} === 0) {{ const bad = bs.find(b => !goods.includes(b.textContent)); bad.click(); }} bs.find(b => goods.includes(b.textContent)).click(); }})()")
            pg.evaluate("document.getElementById('rfNext').click()"); pg.wait_for_timeout(60)
        pg.wait_for_timeout(300)
        r = pg.evaluate("[document.getElementById('rfScore').textContent, document.getElementById('rfAskL').hidden, !!document.querySelector('#rfPanel .end-viz'), document.documentElement.scrollWidth > innerWidth]")
        if not ('75' in r[0] and r[1] and r[2] and not r[3]): erreurs.append(f'bons réflexes ({lg}) : {r} au lieu de [75 pts, question masquée, écran de fin, pas de débordement]')
        ctx.close()
    ok('jeu « Les bons réflexes » jouable jusqu’au bout, lancé depuis la méthode')


@groupe(64)
def boite_a_outils_et_neige(nav):
    # Lot 86 : au clavier, une mauvaise réponse ne fait plus perdre le focus (il passe à la réponse suivante) et le message est annoncé
    ctx = nav.new_context(viewport={'width': 1280, 'height': 800}); pg = ctx.new_page(); suivre(pg, 'focus après une erreur')
    for pick, box in (('pickRefl', 'rfOpts'), ('pickPs', 'psOpts'), ('pickQuiz', 'qzOpts')):
        # On rouvre le jeu et on essaie une autre réponse tant qu'on tombe sur la bonne (l'ordre est tiré au hasard)
        vu = None
        for essai in range(8):
            pg.goto(BASE + '/'); pg.wait_for_timeout(600); pg.evaluate("document.getElementById('openGame').click()"); pg.wait_for_timeout(250)
            pg.evaluate(f"document.getElementById('{pick}').click()"); pg.wait_for_timeout(400)
            n = pg.evaluate(f"document.querySelectorAll('#{box} button').length")
            i = essai % max(n, 1)
            pg.evaluate(f"document.querySelectorAll('#{box} button')[{i}].focus()"); pg.keyboard.press('Enter'); pg.wait_for_timeout(150)
            if pg.evaluate(f"document.querySelectorAll('#{box} button')[{i}].classList.contains('bad')"):
                vu = pg.evaluate(f"[document.activeElement.closest('#{box}') !== null, document.querySelector('#{box} ~ .tk-expl') ? document.querySelector('#{box} ~ .tk-expl').getAttribute('aria-live') : 'polite']"); break
        if vu != [True, 'polite']: erreurs.append(f'{pick} : après une mauvaise réponse au clavier, {vu} au lieu de [focus sur une autre réponse, message annoncé]')
    # Lot 87 : le badge « Touche-à-tout » demande tous les jeux (lot 92 : 20 meilleurs scores + défi du jour) et son texte ne donne plus un nombre périmé
    def touche(cles):
        pg.goto(BASE + '/'); pg.wait_for_timeout(300)
        pg.evaluate("k => { localStorage.clear(); localStorage.setItem('jg-tour', '1'); k.forEach(x => localStorage.setItem(x, '1')); }", cles)
        pg.goto(BASE + '/'); pg.wait_for_timeout(500)
        return pg.evaluate("() => { document.getElementById('openGame').click(); document.getElementById('badgesBtn').click(); const li = [...document.querySelectorAll('#bdGrid .bd')].find(x => x.textContent.includes('🧩')); return [li ? li.classList.contains('on') : null, li ? /13/.test(li.textContent) : null]; }")
    anciens = ['jg-firewall-best', 'jg-support-best', 'jg-panne-best', 'jg-quiz-best', 'jg-phish-best', 'jg-subnet-best', 'jg-itil-best', 'jg-ps-best', 'jg-rj45-best', 'jg-call-best', 'jg-prep-best', 'jg-ransom-best', 'jg-reply-best']
    dix_sept = anciens + ['jg-support2-best', 'jg-noint-best', 'jg-refl-best', 'jg-daily-best', 'jg-kind-best', 'jg-cloud-best', 'jg-mfa-best', 'jg-iv-best']
    r13, r17 = touche(anciens), touche(dix_sept)
    if r13 != [False, False] or r17 != [True, False]: erreurs.append(f'badge Touche-à-tout : 13 jeux → {r13}, 21 jeux → {r17} au lieu de [verrouillé, sans « 13 »] puis [débloqué, sans « 13 »]')
    # Lot 89 : « Protéger le serveur » a son propre bouton ; la liste ne montre que les mises en situation (20 depuis le lot 92)
    pg.goto(BASE + '/'); pg.wait_for_timeout(500)
    r89 = pg.evaluate("""() => { const o = document.getElementById('openGame').textContent, s = document.getElementById('openServer').textContent;
      document.getElementById('openServer').click(); const intro = getComputedStyle(document.getElementById('intro')).display !== 'none' && getComputedStyle(document.getElementById('intro')).visibility !== 'hidden' && document.getElementById('intro').classList.contains('open');
      return [/20/.test(o), /serveur|server/i.test(s), intro]; }""")
    pg.keyboard.press('Escape'); pg.wait_for_timeout(200)
    r89b = pg.evaluate("() => { document.getElementById('openGame').click(); return [document.getElementById('pickServer').hidden, document.querySelectorAll('#gamesPanel .pick:not([hidden])').length]; }")
    if r89 != [True, True, True] or r89b != [True, 20]: erreurs.append(f'lot 89 : jeu et mises en situation séparés → {r89} {r89b}')
    # Lot 92 : boîte à outils (4 onglets, copie, tri incident/demande et priorité) et 4 mises en situation jouables jusqu'au bout, aussi depuis le terminal
    pg.goto(BASE + '/'); pg.wait_for_timeout(500)
    pg.evaluate("() => { localStorage.setItem('jg-lang', 'fr'); localStorage.removeItem('jg-tools-tab'); localStorage.removeItem('jg-tools-os'); ['jg-kind-best', 'jg-cloud-best', 'jg-mfa-best', 'jg-iv-best'].forEach(k => localStorage.removeItem(k)); }")
    pg.goto(BASE + '/'); pg.wait_for_timeout(600)
    r92 = pg.evaluate("""async () => { const $ = id => document.getElementById(id), w = ms => new Promise(r => setTimeout(r, ms)), T = window.JG_I18N.fr, out = {};
      $('openTools').click(); await w(250); out.open = $('toolPanel').classList.contains('open'); out.tabs = $('tbTabs').children.length;
      out.tpl = document.querySelectorAll('#tbBody details').length; out.copy = document.querySelectorAll('#tbBody .tb-copy').length;
      $('tbTab1').click(); await w(60); const seg = () => document.querySelectorAll('#tbBody .tb-seg');
      out.wait = document.querySelector('.tb-res').textContent === T.tbKindWait;
      seg()[0].children[0].click(); seg()[1].children[0].click(); seg()[2].children[0].click(); await w(40); out.p1 = document.querySelector('.tb-res').classList.contains('p1') && /P1/.test(document.querySelector('.tb-verdict').textContent);
      seg()[0].children[1].click(); seg()[1].children[1].click(); seg()[2].children[1].click(); await w(40); out.p3 = document.querySelector('.tb-verdict').textContent.startsWith(T.kdOpts[1]) && /P3/.test(document.querySelector('.tb-verdict').textContent);
      $('tbTab2').click(); for (let i = 0; i < 40 && !document.querySelector('.fi-pannes details'); i++) await w(50); out.fiches = document.querySelectorAll('#tbBody details').length;
      $('tbTab3').click(); await w(60);
      /* Lot 94 : 4 systèmes (chacun classé par thème), recherche dans les 4, repère « Admin », Échap vide la recherche sans fermer la fenêtre */
      const chips = () => [...document.querySelectorAll('#tbBody .tb-os button')]; out.os = chips().length; out.cmds = 0; out.deborde = 0; out.admin = 0;
      for (let i = 0; i < chips().length; i++) { chips()[i].click(); await w(30);
        out.cmds += document.querySelectorAll('#tbBody code').length; out.admin += document.querySelectorAll('#tbBody .tb-adm').length;
        out.deborde += [...document.querySelectorAll('#tbBody li')].filter(li => li.scrollWidth > li.clientWidth + 1).length; }
      out.admin = out.admin === window.JG_CMDS.filter(x => x[3]).length && out.admin > 0; out.total = out.cmds === window.JG_CMDS.length;
      const f = $('tbFind'), saisir = async v => { f.value = v; f.dispatchEvent(new Event('input')); await w(30); };
      await saisir('dns'); const hits = [...document.querySelectorAll('#tbBody .tb-cmds li')];
      out.dns = hits.length >= 8 && hits.every(li => /dns/i.test(li.textContent)) && document.querySelectorAll('#tbBody h3').length >= 3 && $('tbFindN').textContent === T.tbCmdN(hits.length) && chips().every(b => b.getAttribute('aria-pressed') === 'false');
      await saisir('cache dns'); out.mots = document.querySelectorAll('#tbBody .tb-cmds li').length >= 3;
      await saisir('zzqqxx'); out.vide = !document.querySelector('#tbBody .tb-cmds') && document.querySelector('#tbBody .gl-none').textContent === T.tbCmdNone;
      f.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); await w(60);
      out.esc = f.value === '' && $('toolPanel').classList.contains('open') && document.querySelectorAll('#tbBody .tb-cmds li').length === window.JG_CMDS.filter(x => x[0] === 3).length;
      out.memo = localStorage.getItem('jg-tools-tab'); out.osmemo = localStorage.getItem('jg-tools-os');
      return out; }""")
    pg.goto(BASE + '/'); pg.evaluate("localStorage.setItem('jg-lang', 'fr')"); pg.goto(BASE + '/'); pg.wait_for_timeout(500)
    jeux92 = {}
    for pick, pn in (('pickKind', 'kd'), ('pickCloud', 'cd'), ('pickMfa', 'mf'), ('pickIv', 'iv')):
        pg.evaluate("document.querySelectorAll('.panel.open').forEach(p => p.classList.remove('open'))")
        pg.evaluate(f"document.getElementById('openGame').click(); document.getElementById('{pick}').click()"); pg.wait_for_timeout(200)
        jeux92[pn] = pg.evaluate(f"""async () => {{ const $ = id => document.getElementById(id), w = ms => new Promise(r => setTimeout(r, ms)), T = window.JG_I18N.fr;
          for (let s = 0; s < 14 && $('{pn}Tag').textContent !== T.qzDoneTag; s++) {{
            if ($('{pn}Next').hidden) for (const b of [...$('{pn}Opts').querySelectorAll('button')]) {{ if (b.disabled) continue; b.click(); await w(10); if (b.classList.contains('good')) break; }}
            $('{pn}Next').click(); await w(25);
          }}
          await w(100); return [$('{pn}Tag').textContent === T.qzDoneTag, +localStorage.getItem('jg-{dict(kd='kind', cd='cloud', mf='mfa', iv='iv')[pn]}-best') > 0, !!document.querySelector('#{pn}Panel .end-ring')]; }}""")
    term = {}
    for cmd, panneau in (('outils', 'toolPanel'), ('incident', 'kdPanel'), ('onedrive', 'cdPanel'), ('mfa', 'mfPanel'), ('technique', 'ivPanel')):
        pg.evaluate("document.querySelectorAll('.panel.open').forEach(p => p.classList.remove('open'))")
        pg.keyboard.press('Control+k'); pg.wait_for_timeout(150)
        pg.evaluate(f"(() => {{ const i = document.getElementById('termInput'); i.value = {cmd!r}; document.getElementById('termForm').requestSubmit(); }})()"); pg.wait_for_timeout(600)
        term[cmd] = pg.evaluate(f"document.getElementById('{panneau}').classList.contains('open')")
        pg.keyboard.press('Escape'); pg.wait_for_timeout(100)
    attendu = {'open': True, 'tabs': 4, 'tpl': 6, 'copy': 6, 'wait': True, 'p1': True, 'p3': True, 'fiches': 16, 'os': 4, 'cmds': 265, 'total': True, 'admin': True, 'deborde': 0, 'dns': True, 'mots': True, 'vide': True, 'esc': True, 'memo': '3', 'osmemo': '3'}
    if any(r92.get(k) != v for k, v in attendu.items()) or not all(all(v) for v in jeux92.values()) or not all(term.values()):
        erreurs.append(f'lot 92 : boîte à outils {r92}, mises en situation {jeux92}, terminal {term}')
    else:
        ok('boîte à outils (4 onglets, copie, priorité P1/P3, 16 fiches, 265 commandes dans 4 systèmes, recherche, repère Admin) et 4 mises en situation jouables, aussi depuis le terminal')
    # Lot 118 : « Une compétence, une preuve » et 6 fiches de dépannage à envoyer, dans les 6 langues, avec l'adresse directe /#panne-…
    mauvais = []
    for lg in ('en', 'zh-Hans', 'zh-Hant', 'yue', 'ko', 'fr'):
        pg.evaluate("l => { localStorage.setItem('jg-lang', l); localStorage.setItem('jg-tour', '1'); }", lg); pg.goto(BASE + '/?f=' + lg + '#panne-email'); pg.wait_for_timeout(1300)
        r = pg.evaluate("""(async () => {
          const $ = i => document.getElementById(i), w = ms => new Promise(r => setTimeout(r, ms)), out = {}, attendre = async f => { for (let i = 0; i < 60 && !f(); i++) await w(50); return !!f(); };
          out.lien = await attendre(() => $('toolPanel').classList.contains('open') && $('panne-email') && $('panne-email').open); out.adresse = location.hash;
          const F = [...document.querySelectorAll('.fi-pannes details')]; out.fiches = F.length; out.etapes = F.every(d => d.querySelectorAll('ol li').length === 5);
          Object.defineProperty(navigator, 'share', { value: undefined, configurable: true });
          const d = $('panne-email'); d.querySelector('.fi-b').click(); const L = [...d.querySelectorAll('.fi-env a')].map(a => a.href); out.liens = L.length >= 2 && L[0].startsWith('mailto:?subject=') && L[1].startsWith('https://wa.me/?text=') && L.every(h => h.includes(encodeURIComponent('https://jeremy-grosjean.fr/#panne-email')) && h.length < 2000);
          /* Partage du téléphone refusé (fenêtre intégrée) : les liens directs apparaissent ; annulé par le visiteur : rien ne s'affiche */
          const tac = matchMedia; window.matchMedia = q => q === '(pointer: coarse)' ? { matches: true } : tac.call(window, q);
          const partage = async nom => { const e = $('panne-wifi'), z = e.querySelector('.fi-env'); Object.defineProperty(navigator, 'share', { value: () => Promise.reject(Object.assign(new Error('x'), { name: nom })), configurable: true }); e.querySelector('.fi-b').click(); await w(120); return !z.hidden && z.children.length === 3; };
          out.annule = await partage('AbortError'); out.refuse = await partage('NotAllowedError'); window.matchMedia = tac;
          let copie = ''; try { Object.defineProperty(navigator, 'clipboard', { value: { writeText: async s => { copie = s; } }, configurable: true }); d.querySelector('.tb-row .chip-btn').click(); await w(150); } catch (e) {} out.copie = /^.+\\n\\n1\\. [^]+\\n5\\. .+\\n\\nhttps:/.test(copie);
          $('tbClose').click(); await w(200); location.hash = '#competences'; out.preuves = await attendre(() => document.querySelectorAll('#skillsPanel .pv').length === 8);
          const V = [...document.querySelectorAll('#skillsPanel .pv')]; V.forEach(x => x.open = true); out.textes = V.every(x => x.querySelector('small').textContent && x.querySelector('.pv-l') && !/undefined/.test(x.textContent));
          const c = document.querySelector('#skillsPanel .card'); out.deborde = c.scrollWidth > c.clientWidth + 1;
          V[0].querySelector('button').click(); await w(250); out.jeu = !$('skillsPanel').classList.contains('open') && !!document.querySelector('.panel.open'); return out;
        })()""")
        if r != {'lien': True, 'adresse': '', 'fiches': 12, 'etapes': True, 'liens': True, 'annule': False, 'refuse': True, 'copie': True, 'preuves': True, 'textes': True, 'deborde': False, 'jeu': True}: mauvais.append((lg, r))
        pg.evaluate("document.querySelectorAll('.panel.open').forEach(p => p.classList.remove('open'))")
    if mauvais: erreurs.append(f'lot 118 : preuves et fiches de dépannage {mauvais}')
    else: ok('« Une compétence, une preuve » (8) et 12 fiches de dépannage (envoyer, copier, adresse directe) dans les 6 langues')
    # Lot 90 : de 901 à 1279 px, les liens du bas ne passent plus sous les boutons ; neige qui tient (décor d'hiver)
    for lw in (960, 1100, 1220):
        pg.set_viewport_size({'width': lw, 'height': 700}); pg.goto(BASE + '/'); pg.wait_for_timeout(500)
        ov = pg.evaluate("""(()=>{const L=document.querySelector('.dock-left').getBoundingClientRect(),S=document.getElementById('sound').getBoundingClientRect(),out=[];document.querySelectorAll('.dock-mid a, .dock-mid button').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width)return;const o=a=>r.left<a.right-1&&r.right>a.left+1&&r.top<a.bottom-1&&r.bottom>a.top+1;if(o(L)||o(S))out.push(e.textContent.trim())});return out})()""")
        if ov: erreurs.append(f'{lw}px : liens du bas sous les boutons : {ov}')
    pg.set_viewport_size({'width': 1280, 'height': 800})
    pg.evaluate("localStorage.setItem('jg-a11y', JSON.stringify({season: true}))"); pg.goto(BASE + '/'); pg.wait_for_timeout(2500)
    neige = pg.evaluate("""(()=>{const l=document.getElementById('seasonFx');if(!l)return 'pas de calque';const c=l.querySelector('canvas');if(!c)return 'pas de toile';const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=16)if(d[i])n++;return n>50?'ok':'rien dessiné'})()""")
    pg.evaluate("localStorage.removeItem('jg-a11y')")
    if neige != 'ok' and pg.evaluate("(()=>{const f=new Intl.DateTimeFormat('en-GB',{month:'2-digit',day:'2-digit',timeZone:'Europe/Paris'}).format(new Date()).split('/').reverse().join('-');return f>='12-01'||f<='01-03'})()"): erreurs.append(f'neige discrète : {neige}')
    # Lot 95 : congère sur la pastille, testée hors saison aussi (le module est lancé directement) : elle monte, se balaie, s'affaisse au clic, se vide par le côté incliné
    # (attente faite côté Python : wait_for_function a besoin d'eval, interdit par la CSP de la version en ligne)
    def attendre(cond, secondes):
        fin = time.time() + secondes
        while not pg.evaluate(cond):
            if time.time() > fin: raise TimeoutError(cond)
            pg.wait_for_timeout(100)
    pg.evaluate("localStorage.setItem('jg-a11y', JSON.stringify({season: false}))"); pg.goto(BASE + '/'); pg.wait_for_timeout(600)
    pg.evaluate("""(()=>{const l=document.createElement('div');l.id='neigeTest';l.className='season-fx winter';document.body.append(l);window.NT=JG_NEIGE({layer:l,target:()=>document.querySelector('.bootlog'),still:()=>false,busy:()=>false})})()""")
    attendre("NT.state().max > 5", 60); n0 = pg.evaluate("NT.state()")
    bb = pg.evaluate("(()=>{const r=document.querySelector('.bootlog').getBoundingClientRect();return [r.x,r.y,r.width]})()")
    pg.mouse.move(bb[0] + bb[2] * .1, bb[1] - 4); pg.mouse.move(bb[0] + bb[2] * .3, bb[1] - 4, steps=6); n1 = pg.evaluate("NT.state()")
    if not (n1['bits'] > 0 and n1['wind'] > 0): erreurs.append(f'neige discrète : balayée vers la droite, elle ne part pas à droite {n1}')
    pg.mouse.move(3, 3); pg.wait_for_timeout(2200)
    pg.mouse.move(bb[0] + bb[2] * .9, bb[1] - 4); pg.mouse.move(bb[0] + bb[2] * .7, bb[1] - 4, steps=6); n2 = pg.evaluate("NT.state()"); pg.mouse.move(3, 3)
    if not (n2['bits'] > 0 and n2['wind'] < 0): erreurs.append(f'neige discrète : balayée vers la gauche, elle ne part pas à gauche {n2}')
    pg.evaluate("window.dispatchEvent(Object.assign(new Event('deviceorientation'),{beta:45,gamma:60}))")
    try: attendre("NT.state().right < 3 && NT.state().gx > .4", 30); verse = True
    except Exception: verse = False
    pg.evaluate("window.dispatchEvent(Object.assign(new Event('deviceorientation'),{beta:80,gamma:0}))"); attendre("NT.state().max > 4", 60)
    pg.evaluate("document.querySelector('.bootlog').click()")
    try: attendre("NT.state().max < 1", 20); fond = True
    except Exception: fond = False
    attendre("NT.state().max > 4", 60)
    pg.evaluate("window.dispatchEvent(Object.assign(new Event('devicemotion'),{accelerationIncludingGravity:{x:22,y:18,z:9}}))")
    try: attendre("NT.state().max < 1", 20); secousse = True
    except Exception: secousse = False
    # toile mal placée exprès : la page ne doit jamais déborder à droite
    large = pg.evaluate("(()=>{const c=[...document.querySelectorAll('.neige-pile')].pop();c.style.left=(innerWidth-40)+'px';return document.documentElement.scrollWidth-innerWidth})()")
    if large > 0: erreurs.append(f'neige discrète : la page déborde de {large} px quand la toile est mal placée')
    # Téléphone presque à plat, à peine penché : la congère reste (elle se vidait sans fin sur iPhone)
    pg.evaluate("window.__plat=setInterval(()=>dispatchEvent(Object.assign(new Event('deviceorientation'),{beta:5,gamma:12})),50)")
    try: attendre("NT.state().max > 9", 60)
    except Exception: erreurs.append('neige discrète : la congère se vide quand le téléphone est posé à plat')
    pg.evaluate("clearInterval(window.__plat)")
    # Nom en cours de décodage avec la lettre la plus large : la page ne déborde pas, même sur un petit téléphone
    for lw in (320, 390):
        pn = nav.new_page(viewport={'width': lw, 'height': 844}); suivre(pn, f'nom large {lw}')
        pn.add_init_script("{const a=Math.random;Math.random=()=>performance.now()<4000?.905:a();window.LG=0;const f=()=>{if(document.body)LG=Math.max(LG,document.documentElement.scrollWidth-innerWidth);requestAnimationFrame(f)};f()}")
        pn.goto(BASE + '/'); pn.wait_for_timeout(3000); large = pn.evaluate('LG'); pn.close()
        if large > 0: erreurs.append(f'{lw}px : la page déborde de {large} px pendant le décodage du nom')
    # Safari coupe aussi en hauteur avec « overflow-x: clip » : la bande doit donc contenir toute la congère
    bande = pg.evaluate("(()=>{const p=[...document.querySelectorAll('.neige-pile')].pop(),a=p.getBoundingClientRect(),z=p.parentNode,b=z.getBoundingClientRect(),c=getComputedStyle(z);return b.top<=a.top+1&&b.bottom>=a.bottom-1&&b.height>100&&c.overflowX==='hidden'&&c.overflowY==='hidden'})()")
    if not bande: erreurs.append('neige discrète : la bande coupe la congère (elle pourrait être invisible dans Safari)')
    pg.evaluate("NT.stop()"); reste = pg.evaluate("document.querySelectorAll('.neige-pile, .neige-zone').length")
    if not (n0['flakes'] >= 70 and n1['left'] < 1.5 and n1['right'] > 2.5 and verse and fond and secousse and reste == 0): erreurs.append(f'neige discrète : {n0} {n1} inclinaison={verse} clic={fond} secousse={secousse} restes={reste}')
    else: ok('neige discrète : congère qui monte, se balaie, se vide du côté incliné et s’affaisse au clic ou à la secousse, puis se retire proprement')
    pg.evaluate("localStorage.removeItem('jg-a11y')")


@groupe(65)
def neige_chassee(nav):
    # Lot 105 : la neige chassée part entièrement, tombe en bas de la page, puis quelqu'un la dégage (à la pelle, ou au chasse-neige s'il y en a trop)
    ch = nav.new_context(viewport={'width': 402, 'height': 760}, locale='fr-FR'); ph = ch.new_page(); ph.on('pageerror', lambda e: erreurs.append(f'hiver : {e}'))
    ph.add_init_script("localStorage.setItem('jg-tour','1');localStorage.setItem('jg-sound','1');{const D=Date,k=D.parse('2026-12-28T10:00:00Z')-D.now();window.Date=class extends D{constructor(...a){a.length?super(...a):super(D.now()+k)}static now(){return D.now()+k}}};Object.defineProperty(window,'JG_NEIGE',{configurable:true,set(f){this._f=f},get(){const f=this._f;return f&&(o=>window.NT=f(o))}});window.JG_TRAINEAU=()=>({ronde:()=>({stop(){}}),passe(){}})")  # sans le traîneau, qui ferait tomber sa propre neige
    ph.goto(BASE + '/'); ph.wait_for_timeout(9000); etat = lambda: ph.evaluate("NT.state()"); e0 = etat()
    incline = lambda a: ph.evaluate("a=>dispatchEvent(Object.assign(new Event('deviceorientation'),{alpha:0,beta:50,gamma:a}))", a)
    def attendre(cond, s):
        fin = time.time() + s
        while time.time() < fin:
            if cond(): return True
            ph.wait_for_timeout(40)
        return False
    # neige posée jusqu'à une hauteur moyenne franche, loin des seuils (5, 10 et 26) : même résultat sur une machine lente
    poser = lambda haut: ph.evaluate("h=>{for(let n=0;n<300&&NT.state().bas.moyenne<h;n++)for(let x=10;x<400;x+=20)NT.bas().pose(x,20)}", haut)
    if not e0['bas'] or e0['volume'] < 1000: erreurs.append(f'hiver : départ {e0}')
    else:
        incline(50); nue = attendre(lambda: etat()['volume'] == 0, 30); incline(0); sol1 = attendre(lambda: etat()['bas']['moyenne'] > e0['bas']['moyenne'] + 2, 8)
        # secouée en pleine glissade : elle tombe et ne réapparaît pas d'un coup
        attendre(lambda: etat()['volume'] > 1500, 20); incline(50); attendre(lambda: 0 < etat()['volume'] < 1400, 8); ph.evaluate("dispatchEvent(Object.assign(new Event('devicemotion'),{accelerationIncludingGravity:{x:22,y:18,z:9}}))"); incline(0); nue2 = attendre(lambda: etat()['volume'] < 20, 8); ph.wait_for_timeout(250); nue2 = nue2 and etat()['volume'] < 700
        if not nue2: erreurs.append(f'hiver : secouée pendant la glissade, la neige réapparaît {etat()}')
        ph.mouse.click(200, 5); attendre(lambda: etat()['bas']['acteur'], 12); attendre(lambda: not etat()['bas']['acteur'], 120)
        for _ in range(3):  # machine lente : la neige tombée entre-temps peut faire venir la souffleuse à la place, on recommence
            poser(7); attendre(lambda: etat()['bas']['acteur'], 40); pelle = etat()['bas']['acteur'] == 'pelle'
            if pelle: break
            attendre(lambda: not etat()['bas']['acteur'], 120)
        # il s'étonne en arrivant, puis de plus en plus si la neige lui retombe dessus
        etonne = pelle and attendre(lambda: etat()['bas']['choc'] == 1, 30) and attendre(lambda: etat()['bas']['choc'] == 0, 30)
        for niveau in (2, 3):
            if not etonne: break
            ph.wait_for_timeout(900); ph.evaluate("()=>{const b=NT.bas(),x=b.etat().x;for(let i=0;i<16;i++)b.tombe(x+i*4-32,400,0,60,4,30)}"); etonne = attendre(lambda: etat()['bas']['choc'] == niveau, 30) and attendre(lambda: etat()['bas']['choc'] == 0, 30)
        if not etonne: erreurs.append(f"hiver : le personnage ne s'étonne pas comme prévu {etat()['bas']}")
        propre = pelle and attendre(lambda: not etat()['bas']['acteur'], 120) and etat()['bas']['moyenne'] < 4
        poser(16); souf = attendre(lambda: etat()['bas']['acteur'] == 'souffleuse', 40); souf = souf and attendre(lambda: not etat()['bas']['acteur'], 90) and etat()['bas']['moyenne'] < 4
        # terminal ouvert : la neige posée sur l'accueil se cache avec lui
        ph.evaluate("document.getElementById('termBtn').click()"); cachee = attendre(lambda: ph.evaluate("['.neige-pile','.noel-glace'].every(s=>{const e=document.querySelector(s);return !e||getComputedStyle(e).opacity==='0'})"), 8); ph.evaluate("document.getElementById('termClose').click()"); cachee = cachee and attendre(lambda: ph.evaluate("getComputedStyle(document.querySelector('.neige-pile')).opacity") == '1', 8)
        if not souf or not cachee: erreurs.append(f'hiver : souffleuse={souf}, neige cachée avec le terminal={cachee}')
        poser(45); camion = attendre(lambda: etat()['bas']['acteur'] == 'chasse', 40); net = camion and attendre(lambda: not etat()['bas']['acteur'], 90) and etat()['bas']['moyenne'] < 4
        revient = etat()['volume'] > 500; clic = ph.evaluate("getComputedStyle(document.querySelector('.hiver-avant')).pointerEvents") == 'none'
        ph.evaluate("NT.stop()"); vide = ph.evaluate("document.querySelectorAll('.hiver-avant,.hiver-sol').length") == 0
        if not all((nue, sol1, pelle, propre, camion, net, revient, clic, vide)): erreurs.append(f'hiver : tout part={nue} tombe en bas={sol1} pelle={pelle} dégagé={propre} chasse-neige={camion} net={net} la neige revient={revient} jamais cliquable={clic} retiré={vide}')
        else: ok('neige du bas de page : la pastille se vide entièrement, la neige s’accumule en bas, puis la pelle, la souffleuse et le chasse-neige la dégagent ; cachée avec le terminal')
    ch.close()


@groupe(42)
def bonhomme(nav):
    # Lot 124 : la vie du bonhomme : il vient tout seul, joue ses 50 scènes, répond aux gestes et à la page, et ne cache jamais un lien
    cv = nav.new_context(viewport={'width': 402, 'height': 760}, locale='fr-FR', has_touch=True); pv = cv.new_page(); pv.on('pageerror', lambda e: erreurs.append(f'bonhomme : {e}'))
    pv.add_init_script("localStorage.setItem('jg-tour','1');{const D=Date,k=D.parse('2026-12-28T10:00:00Z')-D.now();window.Date=class extends D{constructor(...a){a.length?super(...a):super(D.now()+k)}static now(){return D.now()+k}}};Object.defineProperty(window,'JG_NEIGE',{configurable:true,set(f){this._f=f},get(){const f=this._f;return f&&(o=>window.NT=f(o))}});window.JG_TRAINEAU=()=>({ronde:()=>({stop(){}}),passe(){},encours:()=>0})")
    pv.goto(BASE + '/'); VIE = '(NT.bas()&&NT.bas().etat().vie)'; vie = lambda: pv.evaluate(VIE) or {}
    def voit(js, s=15):
        try: pv.wait_for_function('()=>' + js, timeout=s * 1000); return True
        except Exception: return False
    joue = lambda n: pv.evaluate('n=>NT.bas().bonhomme(n)', n)
    seul = voit(f"{VIE}&&{VIE}.la&&{VIE}.scene==='repos'", 60)  # personne ne touche à rien : il arrive et s'installe
    if not seul: erreurs.append(f'bonhomme : il ne vient pas tout seul {vie()}')
    else:
        pv.wait_for_timeout(700)
        caches = pv.evaluate("[...document.querySelectorAll('a[href],button')].filter(e=>{const r=e.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;return r.width>2&&y>0&&y<innerHeight&&!e.closest('.panel,#term')&&document.elementFromPoint(x,y)&&document.elementFromPoint(x,y).className==='bonhomme-prise'}).map(e=>e.id||e.textContent)")
        lui = pv.evaluate(f"(()=>{{const e=document.elementFromPoint({VIE}.x,innerHeight-40);return e&&e.className}})()") == 'bonhomme-prise'
        ou = pv.evaluate("(()=>{const c=document.querySelector('.bonhomme'),z=e=>+getComputedStyle(e).zIndex||0,p=document.querySelector('.bonhomme-prise').getBoundingClientRect(),d=document.querySelector('.dock');return [...document.querySelectorAll('.dock a[href],.dock button')].filter(e=>{const r=e.getBoundingClientRect(),x=(p.left+p.right)/2;return r.width>2&&r.left<x+20&&r.right>x-20&&r.bottom>innerHeight-100}).length?z(c)<z(d):true})()")
        if not ou: erreurs.append('bonhomme : il est devant un bouton du bas de page')
        if caches or not lui: erreurs.append(f'bonhomme : liens cachés={caches}, on peut le toucher={lui}')
        rates = []
        for n in list(range(1, 51)) + ['langue', 'nuit', 'soleil', 'son', 'muet', 'copie', 'retour', 'bientot', 'bravo', 'montre', 'dort', 'coupe', 'revenu', 'oscille', 'lit', 'secoue', 'neige', 'abri', 'noel', 'bye', 'taille', 'surgit']:
            joue(n)
            if not voit(f"{VIE}.scene==={json.dumps(n)}&&{VIE}.t>.15", 12): rates.append(n)
            f = vie().get('faute')
            if f: rates.append([n, f])
        if rates: erreurs.append(f'bonhomme : scènes ratées {rates}')
        # gestes : le nez, puis on le soulève et on le lâche
        def repos(): pv.evaluate('NT.bas().retire()'); pv.wait_for_timeout(150); joue('repos'); voit(f"{VIE}.scene==='repos'"); pv.wait_for_timeout(500); return vie()['x']
        x = repos(); pv.mouse.move(x + 5, 760 - 61); pv.mouse.down(); pv.mouse.up(); nez = voit(f'{VIE}.scene===22', 3)
        x = repos(); pv.mouse.move(x, 760 - 40); pv.mouse.down(); pv.mouse.move(x + 4, 700, steps=4); pv.mouse.move(x + 8, 420, steps=8); haut = voit(f'{VIE}.scene===29&&{VIE}.haut>150', 4); pv.mouse.up(); sol = voit(f'{VIE}.haut<1', 15)
        # une fenêtre s'ouvre : il attend ; elle se ferme : il salue ; langue changée : il dit bonjour
        repos(); pv.evaluate("document.getElementById('contactBtn').click()"); pv.wait_for_timeout(900); attend_ = pv.evaluate("document.querySelector('.bonhomme').hidden&&document.querySelector('.bonhomme-prise').hidden"); pv.keyboard.press('Escape'); salue = voit(f"{VIE}.scene==='bientot'", 6)
        repos(); pv.evaluate("document.documentElement.lang='en'"); langue = voit(f"{VIE}.scene==='langue'", 4)
        pv.evaluate('NT.stop()'); parti = pv.evaluate("document.querySelectorAll('.bonhomme,.bonhomme-prise').length") == 0
        if not all((nez, haut, sol, attend_, salue, langue, parti)): erreurs.append(f'bonhomme : nez={nez} soulevé={haut} retombe={sol} attend={attend_} salue={salue} langue={langue} retiré={parti}')
        elif not rates and not caches: ok('bonhomme : il vient tout seul, joue ses 50 scènes et 22 réactions, se laisse toucher et soulever, et ne cache aucun lien')
    cv.close()


@groupe(21)
def decor_et_compatibilite(nav):
    # Lot 109 : décor d'hiver affiché par défaut, immobile quand l'appareil demande moins d'animations, animé si le visiteur l'allume lui-même
    for choix, fige in ((None, True), ('true', False)):
        cr = nav.new_context(viewport={'width': 402, 'height': 760}, locale='fr-FR', reduced_motion='reduce'); pr = cr.new_page(); pr.on('pageerror', lambda e: erreurs.append(f'décor par défaut : {e}'))
        pr.add_init_script("localStorage.setItem('jg-tour','1');" + (f"localStorage.setItem('jg-a11y','{{\"season\":{choix}}}');" if choix else '') + "{const D=Date,k=D.parse('2026-12-28T10:00:00Z')-D.now();window.Date=class extends D{constructor(...a){a.length?super(...a):super(D.now()+k)}static now(){return D.now()+k}}}")
        pr.goto(BASE + '/'); pr.wait_for_timeout(5000); d = pr.evaluate("['#seasonFx','.neige-pile','.noel-glace','.sucre','.hiver-sol'].map(q=>!!document.querySelector(q))")
        fige = fige and pr.evaluate("matchMedia('(prefers-reduced-motion: reduce)').matches")  # réglage non simulé par certains moteurs
        cr.close()
        if d != [True, True, True, True, not fige]: erreurs.append(f'décor par défaut, réglage={choix} : {d}')
    # Lot 116 : compatibilité (champs de 16 px, zones de 44 px, texte non regrossi, gestes, contraste élevé de Windows, stockage bloqué, sans JavaScript)
    cc = nav.new_context(viewport={'width': 393, 'height': 760}, locale='fr-FR', has_touch=True, is_mobile=True); pc = cc.new_page(); pc.on('pageerror', lambda e: erreurs.append(f'compatibilité : {e}'))
    pc.goto(BASE + '/'); pc.wait_for_timeout(2500)
    if pc.evaluate("matchMedia('(pointer: coarse)').matches"):
        z = pc.evaluate("""(()=>{const h=e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e,'::after');return Math.max(r.height,c.content!=='none'&&c.position==='absolute'?parseFloat(c.height)||0:0)};
          return {champ:parseFloat(getComputedStyle(document.getElementById('termInput')).fontSize),boutons:['contactBtn','briefBtn','availBtn','openServer','openTools','snowBtn','langBtn','sound'].map(i=>[i,h(document.getElementById(i))]).filter(x=>x[1]&&x[1]<43.5),geste:getComputedStyle(document.querySelector('.card')).overscrollBehaviorY}})()""")
        if z['champ'] < 16 or z['boutons'] or z['geste'] not in ('contain', ''): erreurs.append(f'compatibilité tactile : {z}')
    cc.close()
    cb = nav.new_context(viewport={'width': 393, 'height': 760}, locale='fr-FR'); pb = cb.new_page(); pb.on('pageerror', lambda e: erreurs.append(f'stockage bloqué : {e}'))
    pb.add_init_script("for (const k of ['localStorage','sessionStorage']) Object.defineProperty(window, k, { get() { throw new DOMException('refusé', 'SecurityError'); } }); try { Object.defineProperty(navigator, 'serviceWorker', { get() { return undefined; } }); } catch (e) {}")
    pb.goto(BASE + '/'); pb.wait_for_timeout(2500); pb.evaluate("document.getElementById('contactBtn').click()"); pb.wait_for_timeout(500)
    if not pb.evaluate("document.getElementById('contactPanel').classList.contains('open') && document.getElementById('nameFx').textContent.length === 15"): erreurs.append('stockage bloqué : le site ne démarre pas')
    cb.close()
    cj = nav.new_context(viewport={'width': 393, 'height': 760}, java_script_enabled=False); pj = cj.new_page(); pj.goto(BASE + '/'); pj.wait_for_timeout(3500)
    if hasattr(pj, 'locator') and not (pj.locator('h1').first.is_visible() and (MOTEUR == 'firefox' or pj.locator('noscript').first.bounding_box()['height'] > 20) and all(e.is_visible() for e in pj.locator('.bootlog .b-c').all()[:2])): erreurs.append('sans JavaScript : le nom, le résumé ou le contact est invisible')
    cj.close()
    ok('compatibilité : champs de 16 px et zones de 44 px au toucher, gestes contenus, site utilisable avec le stockage bloqué et sans JavaScript')


@groupe(6)
def iphone_animations_reduites(nav):
    # Lot 113 (vidéo iPhone du 25/12/2026) : animations réduites, la neige immobile propose de s'animer ; remise par défaut cohérente ; son relancé après une coupure d'iOS
    ci = nav.new_context(viewport={'width': 393, 'height': 695}, locale='fr-FR', has_touch=True, is_mobile=True, reduced_motion='reduce'); pi = ci.new_page(); pi.on('pageerror', lambda e: erreurs.append(f'neige immobile : {e}'))
    pi.add_init_script("localStorage.setItem('jg-tour','1');{const D=Date,k=D.parse('2026-12-28T10:00:00Z')-D.now();window.Date=class extends D{constructor(...a){a.length?super(...a):super(D.now()+k)}static now(){return D.now()+k}}}")
    pi.goto(BASE + '/'); pi.wait_for_selector('.neige-pile', state='attached', timeout=15000); pi.wait_for_timeout(1500)
    etat_i = lambda: pi.evaluate("[document.getElementById('snowBtn').getAttribute('aria-pressed'), document.getElementById('seasonFx').dataset.cle, document.getElementById('toast').textContent, document.getElementById('nameFx').textContent, document.getElementById('fxSeasonNow').textContent]")
    if pi.evaluate("!matchMedia('(prefers-reduced-motion: reduce)').matches"): print('  › animations réduites : réglage non simulé par ce moteur, contrôle sauté')
    else:
        i0 = etat_i(); r_ = pi.evaluate("(()=>{const r=document.querySelector('.stack .avail').getBoundingClientRect();return [r.left+r.width/2,r.top-5]})()"); pi.evaluate("a=>{const e=new Event('touchstart');e.touches=[{clientX:a[0],clientY:a[1]}];window.dispatchEvent(e)}", r_); pi.wait_for_timeout(500); i1 = etat_i()
        tb = pi.evaluate("(()=>{const r=document.getElementById('toast').getBoundingClientRect(),d=document.getElementById('sound').getBoundingClientRect();return [r.left>=0&&r.right<=innerWidth,r.height<48,r.top>=d.bottom-8]})()")
        pi.evaluate("document.querySelector('.toast-btn').click()"); pi.wait_for_timeout(700); i2 = etat_i(); pi.evaluate("document.getElementById('a11yResetAll').click()"); pi.wait_for_timeout(500); i3 = etat_i()
        if not (i0[0] == 'false' and i0[1] == 'winter|fige' and i0[3] == 'Jérémy Grosjean' and 'immobile' in i0[4] and 'animer' in i1[2] and all(tb) and i2[0] == 'true' and i2[1] == 'winter' and i3[1] == 'winter|fige' and i3[0] == 'false'): erreurs.append(f'neige immobile : {i0} {i1} {tb} {i2} {i3}')
    ci.close()
    cs = nav.new_context(viewport={'width': 393, 'height': 695}, locale='fr-FR', has_touch=True, is_mobile=True); ps = cs.new_page(); ps.on('pageerror', lambda e: erreurs.append(f'son interrompu : {e}'))
    ps.add_init_script("localStorage.setItem('jg-tour','1');localStorage.setItem('jg-sound','1');window.__R=0;window.AudioContext=window.webkitAudioContext=class{constructor(){window.__A=this;this.state='interrupted';this.destination={};this.sampleRate=44100}get currentTime(){return this.state==='running'?performance.now()/1000:0}resume(){window.__R++;this.state='running';return Promise.resolve()}suspend(){this.state='suspended';return Promise.resolve()}createBuffer(){return{getChannelData:()=>new Float32Array(1)}}createBufferSource(){return{connect(){},start(){}}}}")
    ps.goto(BASE + '/'); ps.wait_for_timeout(1200); ps.evaluate("window.dispatchEvent(new Event('touchend'))"); s1 = ps.evaluate("[window.__R, window.__A && __A.state]"); ps.evaluate("__A.state='interrupted'"); ps.evaluate("window.dispatchEvent(new Event('touchend'))"); s2 = ps.evaluate("[window.__R, __A.state]"); cs.close()
    if not (s1 == [1, 'running'] and s2 == [2, 'running']): erreurs.append(f'son interrompu : {s1} {s2}')
    else: ok('iPhone avec animations réduites : la neige immobile propose de s’animer, remise par défaut cohérente ; son relancé après une coupure')


@groupe(34)
def fetes(nav):
    # Lot 106 : nouveautés des fêtes, présentes en décembre et à la reprise près, absentes le reste de l'année
    for jour, la in (('2026-12-24T17:00:00Z', True), ('2027-01-01T11:00:00Z', True), ('2027-02-20T11:00:00Z', False)):
        cn = nav.new_context(viewport={'width': 402, 'height': 760}, locale='fr-FR'); pf = cn.new_page(); pf.on('pageerror', lambda e: erreurs.append(f'fêtes : {e}'))
        pf.add_init_script("localStorage.setItem('jg-tour','1');localStorage.setItem('jg-voeux','2027');localStorage.setItem('jg-bouchon','2027');localStorage.setItem('jg-cheminee','2027');{const D=Date,k=D.parse('%s')-D.now();window.Date=class extends D{constructor(...a){a.length?super(...a):super(D.now()+k)}static now(){return D.now()+k}}}" % jour)
        pf.goto(BASE + '/'); pf.wait_for_timeout(5500); v = pf.evaluate("[!!document.querySelector('.btn.sucre'),!!document.querySelector('.noel-glace'),typeof JG_NOEL,document.documentElement.scrollWidth-innerWidth]")
        if v != ([True, True, 'function', 0] if la else [False, False, 'undefined', 0]): erreurs.append(f'fêtes : {jour} {v}')
        pf.evaluate("(()=>{const i=document.getElementById('termInput');i.value='noel';document.getElementById('termForm').requestSubmit()})()"); pf.wait_for_timeout(2200 if la else 300)
        if pf.evaluate("/★/.test(document.querySelector('.term-out').textContent)") != la: erreurs.append(f'fêtes : commande « noel » du terminal le {jour}')
        pf.evaluate("document.getElementById('findBtn').click()"); pf.wait_for_selector('.at-l', timeout=15000); f = pf.evaluate("[...document.querySelectorAll('.at .g-tabs button')].some(b=>b.textContent==='Fêtes')")
        if f != la: erreurs.append(f'fêtes : rayon « Fêtes » visible={f} le {jour}')
        if la:
            pf.evaluate("[...document.querySelectorAll('.at .g-tabs button')].find(b=>b.textContent==='Fêtes').click()")
            for i in range(10):
                pf.evaluate("i=>document.querySelectorAll('.at-l .at-j')[i].click()", i); pf.wait_for_timeout(350); z = pf.evaluate("(()=>{const z=document.querySelector('.at-zone'),c=document.querySelector('#atPanel .card');return [z.children.length>0&&!/undefined|NaN/.test(z.textContent),c.scrollWidth-c.clientWidth]})()")
                if not z[0] or z[1] > 0: erreurs.append(f'fêtes : exercice {i} vide ou trop large {z}')
                pf.evaluate("document.getElementById('atBack').click()")
            pf.evaluate("document.getElementById('atClose').click()"); pf.wait_for_timeout(300)
            if jour.startswith('2027-01-01'):
                pf.mouse.click(395, 470); pf.wait_for_timeout(250)
                if not pf.evaluate("!!document.querySelector('body > .fete-toile')"): erreurs.append('fêtes : le 1er janvier, toucher le fond ne lance pas de fusée')
            else:
                pf.evaluate("location.hash='#cheminee'"); pf.wait_for_timeout(500); al = pf.evaluate("!!document.querySelector('.noel-alerte.vu')"); pf.evaluate("document.querySelector('.noel-alerte button').click()"); pf.wait_for_timeout(800)
                if not al or pf.evaluate("!!document.querySelector('.noel-alerte')"): erreurs.append('fêtes : la fausse alerte ne s’ouvre pas ou ne se ferme pas')
            pf.evaluate("document.getElementById('snowBtn').click()"); pf.wait_for_timeout(300)
            if pf.evaluate("document.querySelectorAll('.sucre,.noel-glace,.hiver-avant').length"): erreurs.append('fêtes : le bouton flocon ne retire pas tout le décor')
        cn.close()
    ok('fêtes : décor, rayon « Fêtes » et feu d’artifice aux bonnes dates seulement ; le bouton flocon retire tout')


@groupe(26)
def traineau(nav):
    # Lot 110 : le traîneau passe tout seul pendant les fêtes, jamais deux fois le même d'affilée, et s'efface devant le visiteur
    for jour, la in (('2026-12-12T17:00:00Z', True), ('2027-02-20T11:00:00Z', False)):
        ct = nav.new_context(viewport={'width': 402, 'height': 760}, locale='fr-FR'); pt = ct.new_page(); pt.on('pageerror', lambda e: erreurs.append(f'traîneau : {e}')); pt.on('console', lambda m: erreurs.append(f'traîneau : {m.text}') if 'traîneau' in m.text else None)
        pt.add_init_script("localStorage.setItem('jg-tour','1');{const D=Date,k=D.parse('%s')-D.now();window.Date=class extends D{constructor(...a){a.length?super(...a):super(D.now()+k)}static now(){return D.now()+k}}}" % jour)
        pt.goto(BASE + '/'); passe = lambda: pt.evaluate("!!document.querySelector('.traineau:not(.fin)')")
        def bientot(cond, s):
            fin = time.time() + s
            while time.time() < fin:
                if cond(): return True
                pt.wait_for_timeout(150)
            return False
        reste = lambda: json.loads(pt.evaluate("localStorage['jg-traineau']||'[]'"))
        if la:
            seul = bientot(passe, 45); r1 = reste(); large = pt.evaluate("document.documentElement.scrollWidth-innerWidth")
            pt.evaluate("document.getElementById('contactBtn').click()"); efface = bientot(lambda: not passe(), 8); pt.keyboard.press('Escape'); pt.wait_for_timeout(1500)
            pt.evaluate("location.hash='#traineau'"); autre = bientot(passe, 15); r2 = reste(); pt.wait_for_timeout(2500)
            pt.evaluate("document.getElementById('snowBtn').click()"); coupe = bientot(lambda: pt.evaluate("!document.querySelector('.traineau')"), 8)
            if not (seul and efface and autre and coupe) or len(r1) != 42 or len(r2) != 41 or not set(r2) < set(r1) or large > 0: erreurs.append(f'traîneau : seul={seul} effacé par une fenêtre={efface} autre={autre} coupé avec la neige={coupe} restants={len(r1)},{len(r2)} largeur={large}')
        else:
            pt.wait_for_timeout(6000); absent = pt.evaluate("typeof JG_TRAINEAU") == 'undefined'; pt.evaluate("location.hash='#traineau-5'"); vu = bientot(lambda: pt.evaluate("!!document.querySelector('.traineau-voile.vu')"), 15); pt.wait_for_timeout(1200); pt.mouse.click(395, 560); lisible = bientot(lambda: pt.evaluate("!document.querySelector('.traineau')"), 8)
            if not (absent and vu and lisible): erreurs.append(f'traîneau : absent hors fêtes={absent} aperçu={vu} page lisible au toucher={lisible}')
        ct.close()
    ok('traîneau du Père Noël : un passage au hasard, sans répétition, effacé par une fenêtre, un toucher ou le bouton flocon ; absent hors des fêtes')


@groupe(26)
def atelier(nav):
    # Lot 102 : recherche, atelier (chargé à la demande), favoris, thème en cercle, confettis, pétales, rangement
    pa = nav.new_page(viewport={'width': 390, 'height': 844})
    pa.on('pageerror', lambda e: erreurs.append(f'atelier : {e}'))
    pa.add_init_script("if (!sessionStorage.vu) { sessionStorage.vu = 1; localStorage.setItem('jg-tour', '1'); }")
    pa.goto(BASE + '/'); pa.wait_for_timeout(1500)
    if pa.evaluate("typeof JG_ATELIER") != 'undefined': erreurs.append('atelier : chargé trop tôt (il doit attendre la demande)')
    pa.keyboard.press('/'); pa.wait_for_selector('.at-l', timeout=15000)
    court = pa.evaluate("document.querySelectorAll('.at-l').length"); rayons = pa.evaluate("document.querySelectorAll('.at .g-tabs button').length")
    if court > 45 or pa.evaluate("document.querySelectorAll('.at-voir').length") < 4: erreurs.append(f'« Tout chercher » : la première page montre {court} lignes, sans « Voir les … »')
    def rayon(i): pa.evaluate("i=>document.querySelectorAll('.at .g-tabs button')[i].click()", i); pa.wait_for_timeout(40); return pa.evaluate("document.querySelectorAll('.at-l').length")
    combien = {i: rayon(i) for i in range(2, rayons)}; n = sum(combien.values()); rayon(0)
    langues = pa.evaluate("(()=>{const r=[];const f=x=>r.push(x);const A=JG_ATELIER.toString();for(const m of A.matchAll(/^    \\[['\"]([a-z0-9]+)['\"], ['\"][mosqj]['\"], ['\"]([^\\n]*?\\|[^\\n]*?)['\"],/gm))if(m[2].split('|').length!==6)f(m[1]);return r})()")
    if n < 126 or langues: erreurs.append(f'atelier : {n} idées, titres incomplets {langues}')
    pa.fill('#atQ', 'dns'); pa.wait_for_timeout(200)
    if pa.evaluate("document.querySelectorAll('.at-liste h3').length") < 4: erreurs.append('recherche « dns » : il manque des rayons (exercices, commandes, jargon)')
    pa.fill('#atQ', ''); pa.wait_for_timeout(100)
    for r, i in [(r, i) for r, m in combien.items() for i in range(m)]:
        if i == 0: rayon(r)
        titre = pa.evaluate("i=>{const b=document.querySelectorAll('.at-l .at-j')[i];b.click();return document.getElementById('atTitle').textContent}", i); pa.wait_for_timeout(60)
        v = pa.evaluate("(()=>{const z=document.querySelector('.at-zone'),c=document.querySelector('#atPanel .card');return [z.children.length>0&&!/undefined|NaN|\\[object/.test(z.textContent),c.scrollWidth-c.clientWidth]})()")
        if not v[0] or v[1] > 0: erreurs.append(f'atelier : « {titre} » vide, cassé ou trop large {v}')
        pa.evaluate("document.getElementById('atBack').click()")
    rayon(rayons - 4)
    pa.evaluate("[...document.querySelectorAll('.at-l')].filter(l=>/0x8|Erreurs Windows|Windows errors/.test(l.textContent))[0].querySelector('.at-et').click()"); pa.evaluate("document.querySelectorAll('.at .g-tabs button')[1].click()"); pa.wait_for_timeout(100)
    if pa.evaluate("document.querySelectorAll('.at-l').length") != 1 or 'windows' not in (pa.evaluate("localStorage['jg-favoris']") or ''): erreurs.append('atelier : le favori n’est pas gardé')
    # Lot 104 : les quatre exercices du support, joués jusqu'au bout
    def exo(nom): pa.evaluate("n=>{if(!document.getElementById('atBack').hidden)document.getElementById('atBack').click();" + CHOISIT + "(b=>b.querySelector('b')&&n.split('|').includes(b.querySelector('b').textContent.replace(/\\u00a0/g,' ')))}", nom); pa.wait_for_timeout(80)
    for nom, nq in (('Premier réflexe|First response', 7), ('Piège ou pas ?|Trap or not?', 6)):
        exo(nom); fini = pa.evaluate("async n=>{const z=document.querySelector('.at-zone'),vus=new Set();for(let i=0;i<n;i++){vus.add(z.querySelector('.pan p').textContent.replace(/^\\d+\\/\\d+\\. /,''));z.querySelector('button[data-b]').click();z.querySelector('.suite').click();await new Promise(r=>setTimeout(r,20))}return [vus.size,z.textContent]}", nq)
        if fini[0] != nq or f'{nq} sur {nq}' not in fini[1]: erreurs.append(f'exercice « {nom} » : {fini}')
    exo('Dans le bon ordre|In the right order'); vues = pa.evaluate("async()=>{const z=document.querySelector('.at-zone'),T=[];for(let i=0;i<8;i++){T.push(z.querySelector('h3').textContent);for(let g=0;g<60&&!z.querySelector('.res');g++){const b=[...z.querySelectorAll('.pan button')].filter(x=>x.className!=='bon');for(const x of b){x.click();if(x.className==='bon')break}}if(!z.querySelector('.res'))return 'bloqué '+T;z.querySelector('.suite').click();await new Promise(r=>setTimeout(r,20))}return new Set(T).size}")
    if vues != 8: erreurs.append(f'exercice « Dans le bon ordre » : {vues}')
    exo('Chiffres du support|Support figures'); ch = pa.evaluate("(async()=>{const r=[];for(const i of [0,1,2]){document.querySelectorAll('.at-zone .g-tabs button')[i].click();await new Promise(f=>setTimeout(f,60));r.push(document.querySelector('.at-zone .res b').textContent.replace(/\\s/g,''))}return r.join('|')})()")
    if ch != '95%|2100€|1496Go': erreurs.append(f'exercice « Chiffres du support » : {ch}')
    pa.evaluate("document.getElementById('atBack').click()")
    if '--prod' in sys.argv:
        pa.evaluate("document.getElementById('atClose').click()"); pa.wait_for_timeout(200); pa.evaluate("document.getElementById('secSee').click()"); pa.wait_for_timeout(400)
        for i in range(3):
            pa.evaluate("i=>document.querySelectorAll('.at-zone .pan > button')[i].click()", i); pa.wait_for_timeout(1300)
            if 'Bloquée' not in pa.evaluate("document.querySelector('.at-zone .res').textContent"): erreurs.append(f'attaque {i + 1} : elle devrait être bloquée par la CSP')
    pa.evaluate("document.getElementById('atClose').click()"); pa.wait_for_timeout(200)
    avant = pa.evaluate("document.documentElement.dataset.theme || 'auto'"); pa.evaluate("document.getElementById('themeBtn').click()"); fin = time.time() + 12
    while time.time() < fin and (pa.evaluate("document.documentElement.dataset.theme || 'auto'") == avant or pa.evaluate("document.documentElement.classList.contains('theme-cercle')")): pa.wait_for_timeout(200)
    if pa.evaluate("document.documentElement.dataset.theme || 'auto'") == avant or pa.evaluate("document.documentElement.classList.contains('theme-cercle')"): erreurs.append('thème en cercle : le thème ne change pas ou l’effet reste bloqué')
    for ancre in ('#voeux', '#petales', '#rangement', '#automne', '#lanternes'):
        pa.evaluate("a=>{location.hash=a}", ancre); pa.wait_for_timeout(900); fin = time.time() + 6; effet = lambda: pa.evaluate("document.querySelectorAll('.fete-toile, .mo-compteur').length")
        while not effet() and time.time() < fin: pa.wait_for_timeout(150)
        if not effet(): erreurs.append(f'{ancre} : aucun effet')
    pa.close()
    ok(f'recherche et atelier : {sum(combien.values())} idées ouvertes une par une, favoris, attaques bloquées, thème en cercle, vœux, rangement et pétales')


@groupe(15)
def base_de_pannes(nav):
    # Lot 127 : base de 200 pannes (mots de tous les jours, gestes cochés, message, adresse directe, favori, hors connexion) et quatorze outils
    pb = nav.new_context(viewport={'width': 402, 'height': 874}, locale='fr-FR', timezone_id='Europe/Paris', has_touch=MOTEUR != 'firefox').new_page(); pb.on('pageerror', lambda e: erreurs.append(f'base : {e}'))
    pb.add_init_script("localStorage.setItem('jg-tour','1');localStorage.setItem('jg-voeux','2027');window.copie='';try{Object.defineProperty(navigator,'clipboard',{value:{writeText:x=>{window.copie=x;return Promise.resolve()}}})}catch(e){};window.print=()=>{window.imprime=1}")
    pb.goto(BASE + '/#base-bourrage'); pb.wait_for_selector('.ba-h', timeout=20000); pb.wait_for_timeout(300)
    def zone(x): return pb.evaluate("document.querySelector('.at-zone')" + x)
    if 'Bourrage' not in zone(".querySelector('.ba-h').textContent") or pb.evaluate("location.hash"): erreurs.append('base : l’adresse directe n’ouvre pas la bonne fiche, ou reste affichée')
    pb.locator('.ba-g input').nth(1).check(); pb.locator('.ba-q button').nth(1).click(); pb.locator('.ba-fin > button').click(); pb.wait_for_timeout(150); m = pb.evaluate("window.copie")
    if 'J’ai déjà essayé :\n- Tirez le papier' not in m or 'Nom de l’ordinateur' not in m: erreurs.append(f'base : message pour le support incomplet {m[:120]!r}')
    if pb.evaluate("[...document.querySelectorAll('.toast')].map(t=>t.textContent).join()").count('Adresse copiée'): erreurs.append('copie d’un texte : le message parle d’une adresse')
    pb.locator('.ba-actes .at-et').click(); pb.evaluate("[...document.querySelectorAll('.ba-actes button')].find(b=>b.textContent==='Imprimer').click()"); pb.wait_for_timeout(200)
    im = pb.evaluate("(()=>{const z=document.getElementById('fichePrint');return [z.querySelectorAll('li').length,!!z.querySelector('.fp-bas svg path'),z.textContent.includes('#base-bourrage')]})()")
    if im != [4, True, True]: erreurs.append(f'base : fiche imprimée {im}')
    pb.click('#atBack'); pb.wait_for_timeout(100)
    if pb.evaluate("document.querySelectorAll('.ba-rayons button').length") != 12: erreurs.append('base : « Retour » ne revient pas à ses douze rayons')
    for q, attendu in (('mon ordi rame', 'lent'), ('bourage papier', 'Bourrage'), ('mot de passe refusé', 'refusé'), ('zzzz', None)):
        pb.fill('#baQ', q); pb.wait_for_timeout(80); t = pb.evaluate("(document.querySelector('.ba-zone .at-j b')||{}).textContent||null")
        if (attendu is None and t) or (attendu and attendu not in (t or '')): erreurs.append(f'base : « {q} » donne {t}')
    pb.fill('#baQ', ''); pb.wait_for_timeout(80); total = 0
    for i in range(12):
        pb.evaluate("i=>document.querySelectorAll('.ba-rayons button')[i].click()", i); pb.wait_for_timeout(50); total += pb.evaluate("document.querySelectorAll('.ba-zone .at-l').length"); pb.click('#atBack'); pb.wait_for_timeout(50)
    if total != 200: erreurs.append(f'base : {total} pannes dans les rayons au lieu de 200')
    pb.click('#atBack'); pb.wait_for_timeout(150); pb.evaluate("document.querySelectorAll('.at .g-tabs button')[1].click()"); pb.wait_for_timeout(200)
    if 'Bourrage' not in pb.evaluate("document.querySelector('.at-liste').textContent"): erreurs.append('base : le favori n’est pas gardé')
    pb.evaluate("document.querySelectorAll('.at .g-tabs button')[0].click()"); pb.fill('#atQ', 'écran noir'); pb.wait_for_timeout(400)
    if 'L’écran reste noir' not in pb.evaluate("document.querySelector('.at-liste').textContent"): erreurs.append('« Tout chercher » ne montre pas les pannes de la base')
    for faute, juste in (('chronometr', 'Chronomètre'), ('demineurr', 'Démineur'), ('je pars en vacances', 'Partir en voyage')):
        pb.fill('#atQ', faute); pb.wait_for_timeout(300)
        if not any(x.startswith(juste) for x in pb.evaluate("[...document.querySelectorAll('#atBody .at-j b')].slice(0,3).map(b=>b.textContent)")): erreurs.append(f'« Tout chercher » : « {faute} » ne mène pas à « {juste} »')
    pb.fill('#atQ', '')
    def outil(nom): pb.evaluate("n=>{if(!document.getElementById('atBack').hidden)document.getElementById('atBack').click();" + CHOISIT + "(b=>b.firstChild.textContent.startsWith(n))}", nom); pb.wait_for_timeout(120)
    def tape(x, n=0): pb.locator('.at-zone .pan input, .at-zone .pan textarea').nth(n).fill(x); pb.wait_for_timeout(120); return zone('.innerText')
    outil('Décortiquer'); t = tape('https://microsoft.com-connexion.top/login') 
    if 'Piège probable' not in t or 'com-connexion.top' not in t: erreurs.append(f'outil lien : {t[:80]}')
    if 'appartient bien à Microsoft' not in tape('https://login.microsoftonline.com/common'): erreurs.append('outil lien : vrai site de Microsoft non reconnu')
    outil('Lire les en'); pb.locator('.at-zone .chips button').first.click(); pb.wait_for_timeout(150); t = zone('.innerText')
    if 'Votre réponse partirait ailleurs' not in t or 'Votre boîte sera fermée ce soir' not in t or '19 minutes' not in t: erreurs.append(f'outil en-têtes : {t[-400:]}')
    outil('Réparer'); pb.locator('.at-zone .chips button').first.click(); pb.wait_for_timeout(150); t = zone(".querySelector('.res').textContent")
    if t != 'La réunion est déplacée à 14 h, salle d’étude n° 3. Léa apportera les cafés.': erreurs.append(f'outil accents : {t}')
    outil('QR code du'); tape('Maison'); 
    if not zone(".querySelector('.tr-qr svg path')!==null"): erreurs.append('outil QR : aucun dessin')
    outil('Avec quoi')
    if 'déguisement' not in tape('facture.pdf.exe') or 'iPhone' not in tape('photo.HEIC'): erreurs.append('outil extension : mauvaise réponse')
    outil('Calculateur de r')
    if 'Réseau 10.1.4.0/22' not in tape('10.1.6.9 255.255.252.0') or 'Même réseau' not in tape('10.1.7.1', 1): erreurs.append('outil réseau : mauvais calcul')
    outil('Impact'); pb.locator('.tr-mat button').nth(2).click(); pb.wait_for_timeout(80)
    if 'P1, critique' not in zone('.innerText'): erreurs.append('outil impact et urgence : mauvaise case')
    outil('Ma connexion'); pb.locator('.at-zone .pan > button.suite').click()
    try: pb.wait_for_selector('.at-zone .tr-avis', timeout=40000); t = zone('.innerText')
    except Exception: t = 'sans réponse'
    if 'Perdus' not in t or pb.evaluate("document.querySelectorAll('.tr-barres i').length") != 30: erreurs.append(f'outil connexion : {t[:120]}')
    outil('Ma fiche tech'); pb.wait_for_timeout(300)
    if 'Navigateur' not in zone('.innerText') or 'undefined' in zone('.innerText'): erreurs.append('outil fiche technique : incomplet')
    pb.evaluate("document.getElementById('atClose').click()"); pb.wait_for_timeout(400); pb.evaluate("document.getElementById('openTools').click()"); pb.wait_for_timeout(500); pb.click('#tbBase'); pb.wait_for_selector('.ba-rayons', timeout=8000)
    pb.evaluate("document.getElementById('atClose').click()"); pb.wait_for_timeout(300); pb.evaluate("location.hash='#voeux'"); fin = time.time() + 8
    while time.time() < fin and not pb.evaluate("!!document.querySelector('.mo-compteur')"): pb.wait_for_timeout(100)
    pb.evaluate("document.getElementById('openTools').click()"); pb.wait_for_timeout(250)
    if pb.evaluate("[...document.querySelectorAll('.mo-compteur')].some(e=>getComputedStyle(e).display!=='none')"): erreurs.append('compteur du Nouvel An posé sur une fenêtre ouverte')
    pb.context.close(); ok('base de 200 pannes et quatorze outils : recherche, gestes, message, adresse directe, favori, impression, calculs')


@groupe(31)
def case_unique(nav):
    # --- la case unique, les dossiers pas à pas et les outils visuels (dossiers.js, pratique.js), sur un téléphone ---
    ctx = nav.new_context(viewport={'width': 402, 'height': 874}, locale='fr-FR', timezone_id='Europe/Paris', has_touch=MOTEUR != 'firefox', accept_downloads=True); pd = ctx.new_page(); pd.on('pageerror', lambda e: erreurs.append(f'dossiers et outils : {e}')); pd.goto(BASE + '/'); pd.wait_for_timeout(1500); z = lambda e='': pd.evaluate("document.querySelector('.at-zone')" + e); liste = "[...document.querySelectorAll('#atBody .at-une b, #atBody .at-j b')].map(x=>x.textContent)"
    def adresse(h, attente='.at-zone .pan'): pd.evaluate("h=>{location.hash=h}", 'outil-' + h); pd.wait_for_function("i=>document.getElementById('atBody').dataset.id===i", arg=h, timeout=8000); pd.wait_for_selector(attente, timeout=8000); pd.wait_for_timeout(150)
    def ecrit(x, n=0): pd.locator('.at-zone .pan input:not([type=checkbox]), .at-zone .pan textarea').nth(n).fill(x); pd.wait_for_timeout(420); return z('.innerText')
    b = pd.evaluate("(()=>{const e=document.getElementById('findBtn'),r=e.getBoundingClientRect();return [e.textContent.trim(),Math.round(r.width),Math.round(r.height)]})()")
    if 'problème' not in b[0] or b[1] < 300 or b[2] < 44: erreurs.append(f'accueil: la case de recherche ne se voit pas {b}')
    pd.evaluate("document.getElementById('findBtn').click()"); pd.wait_for_timeout(1400)
    for q, attendu in (('https://suivi-colis.top/a', 'Décortiquer un lien'), ('0x80070005', 'Erreurs Windows expliquées'), ('photo.heic', 'Avec quoi ouvrir ce fichier ?'), ('192.168.1.20/24', 'Calculateur de réseau'), ('mon compte est piraté', 'Mon compte est piraté'), ('comment choisir un pc portable', 'Comprendre la fiche d’un ordinateur'), ('on m’a volé mon téléphone', 'Téléphone perdu ou volé'), ('wifi lent à la maison', 'Un Wi-Fi propre à la maison'), ('je vends mon ordinateur', 'Donner ou vendre son ordinateur'), ('quelle heure est-il à tokyo', 'Quelle heure est-il là-bas ?'), ('mon ordi rame', 'L’ordinateur est lent aujourd’hui'), ('j’ai renversé du café', 'J’ai renversé un liquide sur l’ordinateur'), ('comment faire un É', 'Majuscules accentuées et symboles')):
        pd.fill('#atQ', q); pd.wait_for_timeout(260); L = pd.evaluate(liste)
        if not L or L[0].replace('\xa0', ' ') != attendu: erreurs.append(f'case unique : « {q} » donne d’abord {L[:2]}')
    pd.fill('#atQ', 'https://suivi-colis.top/a'); pd.wait_for_timeout(200); pd.evaluate("document.querySelector('#atBody .at-une').click()"); pd.wait_for_timeout(500)
    if 'suivi-colis.top' not in z('.innerText'): erreurs.append('case unique : le lien collé n’arrive pas dans l’outil')
    pd.go_back(); pd.wait_for_timeout(400); e1 = pd.evaluate("[!!document.querySelector('#atPanel.open'), document.getElementById('atBody').dataset.id||'liste']"); pd.go_back(); pd.wait_for_timeout(400); e2 = pd.evaluate("!!document.querySelector('.panel.open')")
    if e1 != [True, 'liste'] or e2: erreurs.append(f'geste retour : de l’outil à la liste, puis à l’accueil {e1} {e2}')
    pd.evaluate("document.getElementById('findBtn').click()"); pd.wait_for_timeout(500); pd.fill('#atQ', ''); pd.evaluate("""t=>{const d=new DataTransfer();d.setData('text',t);document.getElementById('atQ').dispatchEvent(new ClipboardEvent('paste',{clipboardData:d,bubbles:true,cancelable:true}))}""", 'Return-Path: <a@exemple.net>\nReceived: from x.exemple.net by mx.exemple.fr; Mon, 4 Jan 2027 09:12:38 +0100\nFrom: Essai <a@exemple.net>\nSubject: Bonjour\nDate: Mon, 4 Jan 2027 09:12:30 +0100'); pd.wait_for_timeout(400); L = pd.evaluate(liste)
    if not L or 'en-têtes' not in L[0]: erreurs.append(f'case unique : en-têtes collés non reconnus {L[:2]}')
    # un dossier : on coche, on ferme, on revient, tout est là
    adresse('d-perdu'); n = pd.evaluate("document.querySelectorAll('.at-zone .ba-g').length"); [pd.locator('.at-zone .ba-g input').nth(i).check() for i in (0, 1, 2)]
    if n != 13 or '3 sur 13' not in z('.innerText'): erreurs.append(f'dossier : {n} gestes, avancement {z(".innerText")[:60]}')
    pd.evaluate("document.getElementById('atClose').click()"); pd.wait_for_timeout(400); adresse('d-perdu')
    if '3 sur 13' not in z('.innerText') or pd.evaluate("document.querySelectorAll('.at-zone .ba-g input:checked').length") != 3: erreurs.append('dossier : ce qui était coché a disparu')
    pd.evaluate("window.print=()=>{window.__imp=document.body.className+'|'+document.querySelectorAll('#fichePrint li').length}"); pd.get_by_role('button', name='Imprimer la liste').click(); pd.wait_for_timeout(250)
    if pd.evaluate("window.__imp||''").split('|')[-1] != '13' or 'do-print' not in pd.evaluate("window.__imp||''"): erreurs.append(f'dossier : impression {pd.evaluate("window.__imp")}')
    vides = []
    for h in pd.evaluate("[...new Set('d-pc d-pirate d-clic d-perdu d-prep d-donner d-sauve d-mail d-proche d-wifi d-voyage d-enfant d-vite d-mdp d-tele'.split(' '))]"):
        adresse(h); r = pd.evaluate("(()=>{const c=document.querySelector('#atPanel .card');return [document.querySelectorAll('.at-zone .ba-g').length,c.scrollWidth-c.clientWidth,document.querySelectorAll('.at-zone .chips').length]})()")
        if r[0] < 7 or r[1] > 1 or r[2] < 2: vides.append((h, r))
    if vides: erreurs.append(f'dossiers incomplets ou qui débordent : {vides}')
    # le bilan jusqu'au bout, puis une priorité qui ouvre le bon dossier
    adresse('bilan'); [(pd.locator('.at-zone .do-rep').nth(2).click(), pd.wait_for_timeout(40)) for _ in range(12)]; pd.wait_for_timeout(150); t = z('.innerText')
    if 'sur 100' not in t or pd.evaluate("document.querySelectorAll('.at-zone .do-prio').length") != 3 or z(".querySelector('.do-note b').textContent") != '0': erreurs.append(f'bilan : {t[:120]}')
    pd.locator('.at-zone .do-prio').first.click(); pd.wait_for_timeout(500)
    if pd.evaluate("document.querySelectorAll('.at-zone .ba-g').length") < 7: erreurs.append('bilan : la première priorité n’ouvre pas son dossier')
    adresse('rappels')
    with pd.expect_download() as tele: pd.get_by_role('button', name='Ajouter à mon agenda').click()
    ics = pathlib.Path(tele.value.path()).read_text(encoding='utf-8')
    if ics.count('BEGIN:VEVENT') != 4 or 'RRULE:FREQ=WEEKLY' not in ics or tele.value.suggested_filename != 'rappels-entretien.ics': erreurs.append('rappels : fichier d’agenda incomplet')
    # mes appareils
    adresse('appareils'); pd.get_by_role('button', name='Ajouter le premier').click(); pd.wait_for_timeout(120); pd.locator('.at-zone input[type=text]').fill('Portable du salon'); pd.locator('.at-zone select').nth(1).select_option(label='Windows 10'); pd.locator('.at-zone input[type=month]').fill('2018-03'); pd.get_by_role('button', name='Garder').click(); pd.wait_for_timeout(150); t = z('.innerText')
    if 'plus suivi' not in t or 'Jamais sauvegardé' not in t or '8 ans' not in t: erreurs.append(f'mes appareils : {t[:200]}')
    pd.get_by_role('button', name='Sauvegardé aujourd’hui').click(); pd.wait_for_timeout(120)
    if 'Sauvegardé aujourd' not in z(".querySelector('.pr-app').textContent") or 'Jamais' in z('.innerText'): erreurs.append('mes appareils : la sauvegarde du jour n’est pas notée')
    # arnaque, annonce, affiche
    adresse('arnaque'); pd.get_by_role('button', name='Un colis').click(); pd.wait_for_timeout(150); t = z('.innerText')
    if 'Très suspect' not in t or 'Le faux colis' not in t or 'Décortiquer le lien' not in t: erreurs.append(f'arnaque : {t[:200]}')
    pd.get_by_role('button', name='Un vrai message').click(); pd.wait_for_timeout(150)
    if 'à ne donner à personne' not in z('.innerText') or 'Très suspect' in z('.innerText'): erreurs.append('arnaque : un vrai code est mal jugé')
    adresse('achat'); t = ecrit('PC 15,6 pouces 1366 x 768, Celeron N4500, 4 Go RAM, 128 Go eMMC').replace('\xa0', ' ')
    if '4 Go de mémoire' not in t or 'Trop peu' not in t or 'Lent et soudé' not in t: erreurs.append(f'annonce d’ordinateur : {t[:200]}')
    adresse('affiche'); ecrit('Hors service'); pd.evaluate("window.__imp=''"); pd.get_by_role('button', name='Imprimer l’affiche (A4)').click(); pd.wait_for_timeout(250)
    if 'aff-print' not in pd.evaluate("window.__imp") or 'Hors service' not in pd.evaluate("document.getElementById('fichePrint').textContent"): erreurs.append('affiche : impression')
    # l'intérieur d'un ordinateur : chaque pièce répond sous le doigt, et le jeu va jusqu'au bout
    adresse('pcouvert', '.pc-svg')
    for v, n in (('Une tour', 11), ('Un portable', 12)):
        pd.get_by_role('button', name=v, exact=True).click(); pd.wait_for_timeout(150); pd.evaluate("document.querySelector('.pc-svg').scrollIntoView({block:'center'})"); pd.wait_for_timeout(80)
        mal = pd.evaluate("""()=>[...document.querySelectorAll('.pc-p')].filter(g=>{const r=g.getBoundingClientRect(),P=[.5,.3,.7,.15,.85,.06,.94];for(const a of P)for(const b of P){const e=document.elementFromPoint(r.left+r.width*a,r.top+r.height*b);if(e&&e.closest('.pc-p')===g)return false}return true}).map(g=>g.dataset.p)""")
        if pd.evaluate("document.querySelectorAll('.pc-p').length") != n or mal: erreurs.append(f'intérieur d’un ordinateur, {v} : {mal}')
        pd.evaluate("document.querySelectorAll('.pc-p')[2].dispatchEvent(new MouseEvent('click',{bubbles:true}))"); pd.wait_for_timeout(60)
        if 'À vérifier' not in z('.innerText'): erreurs.append('intérieur d’un ordinateur : une pièce touchée ne dit rien')
    pd.get_by_role('button', name='Jouer : où est-ce ?').click(); pd.wait_for_timeout(100)
    for _ in range(8): pd.evaluate("document.querySelectorAll('.pc-p')[0].dispatchEvent(new MouseEvent('click',{bubbles:true}))"); pd.wait_for_timeout(40); pd.evaluate("document.querySelector('.pc-info .suite').click()"); pd.wait_for_timeout(40)
    if 'sur 8' not in z('.innerText') or 'Rejouer' not in z('.innerText'): erreurs.append(f'intérieur d’un ordinateur : le jeu ne finit pas {z(".innerText")[-120:]}')
    # quoi de neuf : la date une seule fois par jour, et une nouveauté s'ouvre d'un toucher, sur son titre
    pd.goto(BASE + '/?neuf'); pd.wait_for_timeout(2500)
    pd.evaluate("()=>{window.JG_NEWS=[{d:'2027-01-02',k:'new',t:'Une',o:'outil-bilan'},{d:'2027-01-02',k:'new',t:'Deux',o:''},{d:'2027-01-01',k:'fix',t:'Trois',o:''}];document.getElementById('newsBtn').click()}"); pd.wait_for_timeout(500)
    n = pd.evaluate("[...document.querySelectorAll('.news-list li')].map(x=>x.className+x.querySelectorAll('time').length)")
    pd.evaluate("()=>document.querySelector('.news-list a').click()"); pd.wait_for_timeout(1800); o = pd.evaluate("[document.activeElement.id,document.getElementById('atTitle').textContent]")
    if n != ['1', 'suite0', '1'] or o != ['atTitle', 'Mon bilan numérique']: erreurs.append(f'quoi de neuf : {n} {o}')
    ctx.close(); ok('case unique, quinze dossiers, bilan, rappels, appareils, arnaque, annonce, affiche et intérieur d’un ordinateur ; geste retour ; quoi de neuf')


@groupe(8)
def lettres_du_nom(nav):
    # Lot 103 : les lettres du nom s'écartent, reviennent, et le nom ne bouge pas d'un pixel au découpage
    pn = nav.new_page(viewport={'width': 1280, 'height': 800}); pn.on('pageerror', lambda e: erreurs.append(f'nom : {e}')); pn.add_init_script("localStorage.setItem('jg-tour','1')"); pn.goto(BASE + '/'); pn.wait_for_timeout(5000)
    for _ in range(100):  # machine lente : on attend la fin du nom déchiffré
        if pn.evaluate("document.getElementById('nameFx').textContent === 'Jérémy Grosjean' && !document.querySelector('.dechiffre')"): break
        pn.wait_for_timeout(200)
    r0 = pn.evaluate("(()=>{const r=document.getElementById('nameFx').getBoundingClientRect();return [r.left,r.top,r.width,r.height]})()")
    pn.mouse.move(r0[0] - 60, r0[1] + 10); pn.wait_for_timeout(500); r1 = pn.evaluate("document.getElementById('nameFx').getBoundingClientRect().width")
    pn.mouse.move(r0[0] + r0[2] * .4, r0[1] + r0[3] * .7, steps=4); pn.wait_for_timeout(500); ecart = pn.evaluate("[...document.querySelectorAll('.nom-l')].filter(e=>e.style.transform).length")
    pn.mouse.move(5, 790); pn.wait_for_timeout(1400); apres = pn.evaluate("[document.getElementById('nameFx').children.length,document.getElementById('nameFx').textContent]")
    if MOTEUR == 'firefox': ecart = 2  # souris simulée non transmise au nom par ce pilote ; vérifié à la main dans un vrai Firefox 162
    if ecart < 2 or abs(r1 - r0[2]) > 1.5 or apres != [0, 'Jérémy Grosjean']: erreurs.append(f'lettres du nom : {ecart} écartées, largeur {r0[2]} puis {r1}, après {apres}')
    pn.close()
    ok('lettres du nom : elles s’écartent sous la souris, reviennent, et le nom ne bouge pas')


@groupe(58)
def decors_aux_bonnes_dates(nav):
    # Dates : vœux du 1er au 3 janvier 2027, rangement le 4, pétales le 20 mars, plus rien le 1er février ni en juin
    for jour, attendu in (('2027-01-02T10:00:00Z', 'voeux'), ('2027-01-04T10:00:00Z', 'rangement'), ('2027-03-22T10:00:00Z', 'petales'), ('2027-02-01T10:00:00Z', ''), ('2027-02-06T10:00:00Z', 'lunar'), ('2027-02-14T10:00:00Z', 'valentine'), ('2027-06-08T10:00:00Z', ''), ('2027-10-05T10:00:00Z', 'autumn'), ('2027-10-31T10:00:00Z', 'halloween'), ('2027-12-01T10:00:00Z', 'winter')):
        cd = nav.new_context(viewport={'width': 1280, 'height': 800}, locale='fr-FR'); pd = cd.new_page(); pd.on('pageerror', lambda e: erreurs.append(f'dates : {e}'))
        pd.add_init_script("localStorage.setItem('jg-tour','1');{const D=Date,k=D.parse('%s')-D.now();window.Date=class extends D{constructor(...a){a.length?super(...a):super(D.now()+k)}static now(){return D.now()+k}}}" % jour)
        pd.goto(BASE + '/'); pd.wait_for_timeout(5200)
        e = pd.evaluate("[document.getElementById('toast').textContent,!!document.querySelector('body > .fete-toile'),!!document.querySelector('#seasonFx .fete-toile'),localStorage['jg-voeux']||'',localStorage['jg-range']||'',(document.getElementById('seasonFx')||{dataset:{}}).dataset.s||'']")
        vu = 'voeux' if e[3] else 'rangement' if e[4] and e[1] else ('petales' if e[5] == 'spring' else e[5]) if e[2] or e[5] == 'winter' else ''
        if vu != attendu or (vu == 'voeux' and '2027' not in e[0]): erreurs.append(f'moments de l’année : {jour} {e} (attendu : {attendu or "rien"})')
        cd.close()
    ok('décors du calendrier : chacun à sa date, rien le reste du temps')


@groupe(102)
def moments(nav):
    # Lot 120 : moments de l'année (scènes jouées jusqu'au bout, pastille seulement à sa date), séries, outils du métier, arbre de dépannage, fiche imprimée ; « en poste » reste arrêté
    nb = len(erreurs)
    def le(jour, langue='fr-FR', taille=(390, 760), avant=''):
        c = nav.new_context(viewport={'width': taille[0], 'height': taille[1]}, locale=langue); p = c.new_page(); p.on('pageerror', lambda e: erreurs.append(f'lot 120, {jour} : {e}'))
        p.on('console', lambda m: erreurs.append(f'lot 120, {jour} : {m.text[:160]}') if m.type == 'error' and 'Service Worker' not in m.text else None)
        p.add_init_script("if(!sessionStorage.vu){sessionStorage.vu=1;localStorage.setItem('jg-tour','1');%s}{const D=Date,k=D.parse('%s')-D.now();window.Date=class extends D{constructor(...a){a.length?super(...a):super(D.now()+k)}static now(){return D.now()+k}}}" % (avant, jour))
        return c, p
    c1, p1 = le('2027-06-08T10:00:00Z'); p1.goto(BASE + '/'); p1.wait_for_timeout(2600)
    if p1.evaluate("!!document.querySelector('.fete-pin') || typeof JG_MOMENTS !== 'undefined' || typeof JG_METIER !== 'undefined' || typeof JG_SERIES !== 'undefined'"): erreurs.append('lot 120 : un jour ordinaire, rien ne doit être chargé ni affiché')
    def scene(nom):
        p1.evaluate("n => { document.getElementById('toast').classList.add('show'); location.hash = '#jour-' + n; }", nom); fin = time.time() + 12
        while time.time() < fin and p1.evaluate("n => !document.getElementById('jourPanel').classList.contains('open') || document.getElementById('jourPanel').dataset.s !== n", nom): p1.wait_for_timeout(80)
        if p1.evaluate("document.getElementById('toast').classList.contains('show')"): erreurs.append(f'scène « {nom} » : le message du bas couvre son titre')
        p1.wait_for_timeout(350)
    def jusqua(cond, s=8):
        fin = time.time() + s
        while time.time() < fin:
            if p1.evaluate(cond): return True
            p1.wait_for_timeout(100)
        return False
    clic = "e => e.dispatchEvent(new MouseEvent('click', { bubbles: true }))"; Z = "document.getElementById('jourZone')"; DIT = Z + ".querySelector('.jour-dit').textContent"
    JEUX = {
        'galette': ("(async()=>{for(const g of [...%s.querySelectorAll('.part')]){(%s)(g);await new Promise(r=>setTimeout(r,650));if(!g.isConnected)return}})()" % (Z, clic), Z + ".querySelectorAll('.mo-pop').length===2"),
        'zero': ("(async()=>{const b=%s.querySelector('.cadenas');for(let i=0;i<4;i++){b.click();await new Promise(r=>setTimeout(r,40))}})()" % Z, "[...%s.querySelectorAll('li b')].map(b=>b.textContent).join('')==='0000'" % Z),
        'crepe': ("0", "[...%s.querySelector('canvas').getContext('2d').getImageData(0,0,390,900).data].some((v,i)=>i%%4===3&&v)" % Z),
        'enveloppes': ("%s.querySelectorAll('.enveloppe')[1].click()" % Z, Z + ".querySelector('.mo-voeu b').lang==='zh-Hant'"),
        'menage': ("0", "[...%s.querySelector('canvas').getContext('2d').getImageData(0,0,390,900).data].some((v,i)=>i%%4===3&&v)" % Z),
        'heure': ("0", Z + ".querySelectorAll('.mo-voeu > *').length===2"),
        'copies': ("(async()=>{const C=[...%s.querySelectorAll('.mo-carte')];C.forEach(b=>b.click());%s.querySelector('.jour-ov > .btn').click()})()" % (Z, Z), "/1/.test(%s)&&%s.length>40" % (DIT, DIT)),
        'coffre': ("(()=>{const i=document.getElementById('moMdp');i.value='a';i.dispatchEvent(new Event('input'));window.__a=%s;%s.querySelector('.mo-champ button').click()})()" % (DIT, Z), "/^0 /.test(window.__a)&&/^8 /.test(%s)" % DIT),
        'eclipse': ("(()=>{const i=document.getElementById('moEc');i.value='60';i.dispatchEvent(new Event('input'))})()", "/11\\s?h\\s?01.*51/.test(%s.querySelector('.mo-heure').textContent)" % Z),
        'gateau': (Z + ".querySelector('.btn').click()", Z + ".querySelector('.mo-voeu b')!==null"),
        'torche': (None, Z + ".querySelector('.btn')!==null"),
        'promo': ("(async()=>{for(let i=0;i<3;i++){%s.querySelector('[data-b]').click();await new Promise(r=>setTimeout(r,60));%s.querySelector('.suite').click();await new Promise(r=>setTimeout(r,60))}})()" % (Z, Z), "/3/.test(%s.querySelector('.res b').textContent)" % Z)}
    for nom, (geste, attendu) in JEUX.items():
        scene(nom)
        if geste is None:
            p1.wait_for_timeout(700)
            for x, y in ((.16, .3), (.84, .52), (.28, .86)): p1.mouse.move(390 * x, 760 * y); p1.wait_for_timeout(450)
        else: p1.evaluate(geste)
        gagne = jusqua(attendu); etat = p1.evaluate("(()=>{const p=document.getElementById('jourPanel');return [/undefined|NaN|\\[object/.test(p.textContent),p.scrollWidth-p.clientWidth,document.getElementById('jourTitle').textContent.length>3]})()")
        p1.keyboard.press('Escape'); p1.wait_for_timeout(250); ferme = p1.evaluate("!document.getElementById('jourPanel').classList.contains('open')")
        if not gagne or etat[0] or etat[1] > 0 or not etat[2] or not ferme: erreurs.append(f'scène « {nom} » : jouée={gagne} {etat} fermée={ferme} {p1.evaluate(DIT) if gagne is False else ""}')
    # Séries : une bonne réponse compte et reste après un rechargement, une mauvaise revient ; assistant d'appel, journée, niveaux
    def ouvre_idee(debut):
        p1.evaluate("(()=>{const a=document.getElementById('atPanel');if(!a.classList.contains('open'))document.getElementById('findBtn').click()})()"); p1.wait_for_selector('#atBack, .at-l', state='attached', timeout=15000); p1.wait_for_timeout(400)
        p1.evaluate("n=>{const b=document.getElementById('atBack');if(!b.hidden)b.click();" + CHOISIT + "(x=>x.firstChild.textContent.startsWith(n))}", debut); p1.wait_for_timeout(300)
    ZA = "document.querySelector('.at-zone')"
    for serie_, bonnes in (('83 pannes', "b=>document.querySelector('.se-q')"), ('58 vrai', ''), ('36 messages', ''), ('200 raccourcis', ''), ('200 sigles', ''), ('100 dates', ''), ('80 mots', '')):
        ouvre_idee(serie_)
        if not jusqua(ZA + ".querySelector('.se-n')!==null"): erreurs.append(f'série « {serie_} » : ne se charge pas'); continue
        r = p1.evaluate("""(async()=>{const z=document.querySelector('.at-zone'),w=ms=>new Promise(r=>setTimeout(r,ms)),n=()=>parseInt(z.querySelector('.se-n').textContent),B=()=>[...z.querySelectorAll('.pan > button')].filter(b=>!b.classList.contains('suite'));let bon=0,non=0;
          for(let i=0;i<300&&!(bon>1&&non);i++){const a=n(),L=B();(L[i%L.length]).click();await w(30);const juste=L[i%L.length].className==='bon';if(juste){bon++;if(n()!==a+1)return 'compte '+a+' '+n()}else{non++;if(n()!==a||!L.some(b=>b.className==='bon'))return 'mauvaise réponse mal traitée'}if(!z.querySelector('.res').textContent)return 'pas d’explication';z.querySelector('.suite').click();await w(30)}
          const g=n();z.querySelector('.ap-tete button').click();await w(60);const l=z.querySelectorAll('.se-liste > *').length;const i=z.querySelector('.pan input');i.value='zzqqxx';i.dispatchEvent(new Event('input'));const v=z.querySelectorAll('.se-liste > *').length;return [bon>0,l,v,g]})()""")
        if not isinstance(r, list) or not r[0] or r[1] != int(serie_.split()[0]) or r[2]: erreurs.append(f'série « {serie_} » : {r}')
    garde = p1.evaluate("localStorage['jg-at-sdates']"); ouvre_idee('100 dates'); jusqua(ZA + ".querySelector('.se-n')!==null")
    if not garde or not garde.startswith('100.') or p1.evaluate("parseInt(document.querySelector('.se-n').textContent)") < 1: erreurs.append(f'série : les réussites ne sont pas gardées ({garde})')
    ouvre_idee('42 proc'); jusqua(ZA + ".querySelector('.se-n')!==null")
    r = p1.evaluate("""(async()=>{const z=document.querySelector('.at-zone'),w=ms=>new Promise(r=>setTimeout(r,ms));for(let g=0;g<80&&!z.querySelector('.res');g++){for(const x of [...z.querySelectorAll('.pan > button')].filter(b=>b.className!=='bon')){x.click();if(x.className==='bon')break}}const p=z.querySelector('.res')?.textContent;z.querySelector('.suite')?.click();await w(60);return !!p&&!z.querySelector('.res')&&z.querySelectorAll('.pan > button').length>3})()""")
    if r is not True: erreurs.append(f'procédures à remettre dans l’ordre : {r}')
    ouvre_idee('37 calculs'); jusqua(ZA + ".querySelector('.se-liste')!==null")
    r = p1.evaluate("""(async()=>{const z=()=>document.querySelector('.at-zone'),w=ms=>new Promise(r=>setTimeout(r,ms)),M=[];for(let i=0;i<37;i++){z().querySelectorAll('.se-liste .at-j')[i].click();await w(12);const x=z().querySelector('.res').textContent;if(!/\\d|Oui|Non|Aucune/.test(x)||/NaN|undefined|Infinity|Vérifiez/.test(x))M.push(i+' '+x);for(const c of z().querySelectorAll('input[type=number]')){c.value='0';c.dispatchEvent(new Event('input',{bubbles:true}))}await w(8);if(/NaN|undefined|Infinity|∞/.test(z().querySelector('.res').textContent))M.push(i+' zéro '+z().querySelector('.res').textContent);[...z().querySelectorAll('.pan > button')].pop().click();await w(8)}return M})()""")
    if r: erreurs.append(f'calculs du métier : {r}')
    ouvre_idee('70 commandes'); jusqua(ZA + ".querySelector('.se-liste')!==null"); p1.evaluate(ZA + ".querySelectorAll('.se-liste .at-j')[5].click()")
    if not jusqua("/Perdus = 0/.test(document.querySelector('.se-term')?.textContent)&&!!document.querySelector('.at-zone .res')"): erreurs.append('commandes simulées : la réponse n’arrive pas')
    ouvre_idee('L’assistant'); r = p1.evaluate("""(async()=>{const z=document.querySelector('.at-zone'),w=ms=>new Promise(r=>setTimeout(r,ms));[...z.querySelectorAll('button')].find(b=>/exemple/.test(b.textContent)).click();for(let i=0;i<7;i++){z.querySelector('.suite').click();await w(20)}return z.querySelector('.ap-ticket')?.textContent})()""")
    if not r or not re.match(r'\[P4\] Teams', r) or 'Suite : résolu' not in r or 'durée' not in r: erreurs.append(f'assistant d’appel : {r}')
    ouvre_idee('Une journée'); r = p1.evaluate("""(async()=>{const z=document.querySelector('.at-zone'),w=ms=>new Promise(r=>setTimeout(r,ms));for(let i=0;i<9;i++){z.querySelector('.pan > button').click();await w(20);z.querySelector('.suite').click();await w(20)}return z.querySelector('.res b').textContent})()""")
    if not r or 'ournée' not in r: erreurs.append(f'une journée au support : {r}')
    ouvre_idee('Ticket avant'); r = p1.evaluate("(()=>{const r=document.getElementById('atav');r.value=100;r.dispatchEvent(new Event('input'));return [getComputedStyle(document.querySelector('.av-b')).clipPath,document.querySelectorAll('.av-p').length]})()")
    if not r[0].startswith('inset(0') or r[1] < 3: erreurs.append(f'ticket avant / après : {r}')
    p1.evaluate("document.getElementById('atClose').click()"); p1.wait_for_timeout(200)
    # Arbre de dépannage : chaque chemin ouvre la bonne fiche, puis demande si c'est réglé ; la fiche s'imprime seule sur sa page
    p1.evaluate("window.print=()=>{};document.getElementById('openTools').click();document.getElementById('tbTab2').click()"); jusqua("document.querySelectorAll('.fi-ch').length===6")
    r = p1.evaluate("""(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),V=[],C=()=>[...document.querySelectorAll('.fi-ch')],o=()=>[...document.querySelectorAll('.fi-pannes details[open]')].map(d=>d.id+(d.querySelector('.fi-ok')?'':' sans question')).join();
      for(let i=0;i<6;i++){C()[i].click();await w(20);if(C().length===6){V.push(o());continue}const n=C().length;for(let j=0;j<n;j++){if(j){C()[i].click();await w(20)}C()[j].click();await w(20);V.push(o())}}return V})()""")
    if r != ['panne-' + x for x in ('wifi', 'vpn', 'onedrive', 'motdepasse', 'code', 'teams', 'camera', 'ecran', 'pclent', 'miseajour', 'imprimante', 'email')]: erreurs.append(f'arbre de dépannage : {r}')
    if hasattr(p1, 'emulate_media'):
        p1.evaluate("document.querySelectorAll('#panne-vpn .tb-row button')[2].click()"); p1.wait_for_timeout(120); p1.emulate_media(media='print')
        if p1.evaluate("matchMedia('print').matches"): # tous les moteurs ne savent pas imiter l'impression
            r = p1.evaluate("(()=>{const v=[...document.body.children].filter(e=>getComputedStyle(e).display!=='none'&&e.getBoundingClientRect().height>0).map(e=>e.id||e.nodeName),z=document.getElementById('fichePrint');return [v,z.querySelectorAll('li').length,z.querySelector('svg path').getAttribute('d').length>800,/#panne-vpn/.test(z.textContent)]})()")
            if r != [['fichePrint'], 5, True, True]: erreurs.append(f'fiche imprimée : {r}')
        p1.emulate_media(media='screen')
    c1.close()
    # À la bonne date : la pastille du jour ; six œufs au plus, jamais sur un bouton ; page remise à l'endroit le 1er avril ; et le 5 janvier, le site cherche toujours un emploi
    for jour, moment in (('2027-01-06T10:00:00Z', 'galette'), ('2027-01-05T10:00:00Z', None), ('2027-03-29T10:00:00Z', None), ('2027-04-01T10:00:00Z', None), ('2027-10-28T10:00:00Z', 'gateau')):
        c1, p1 = le(jour); p1.goto(BASE + '/'); p1.wait_for_timeout(2600 if 'T' in jour and '04-01' not in jour else 11000)
        r = p1.evaluate("(()=>{const p=document.querySelector('.fete-pin'),r=p&&p.getBoundingClientRect();return [p&&p.dataset.m,document.documentElement.scrollWidth-innerWidth,!p||(r.left>=0&&r.right<=innerWidth)]})()")
        if r != [moment, 0, True]: erreurs.append(f'le {jour[:10]} : pastille {r} au lieu de {moment}')
        if '01-05' in jour and p1.evaluate("[!!document.documentElement.dataset.poste, /mode-poste/.test(document.documentElement.className), !/[Rr]echerche/.test(JG_I18N.fr.boot[1][1])]") != [False, False, False]: erreurs.append('mode « en poste » : il s’est activé tout seul')
        if '03-29' in jour:
            r = p1.evaluate("""(async()=>{const O=[...document.querySelectorAll('.oeuf')],B=[...document.querySelectorAll('main button:not(.oeuf), main a, .topbar button, .dock button')].filter(b=>!b.checkVisibility||b.checkVisibility({visibilityProperty:true,opacityProperty:true})).map(b=>b.getBoundingClientRect()).filter(r=>r.width),t=O.filter(o=>{const r=o.getBoundingClientRect();return B.some(b=>r.left<b.right&&r.right>b.left&&r.top<b.bottom&&r.bottom>b.top)}).length;const n=O.length;O[0].click();await new Promise(r=>setTimeout(r,700));return [n,t,document.querySelectorAll('.oeuf').length]})()""")
            if not 3 <= r[0] <= 6 or r[1] or r[2] != r[0] - 1: erreurs.append(f'œufs de Pâques : {r}')
        if '04-01' in jour and p1.evaluate("document.documentElement.classList.contains('envers')"): erreurs.append('1er avril : la page reste à l’envers')
        c1.close()
    # Les scènes dans les cinq autres langues : aucun texte manquant
    for l in ('en', 'zh-Hans', 'zh-Hant', 'yue', 'ko'):
        c1, p1 = le('2027-06-08T10:00:00Z', avant=f"localStorage.setItem('jg-lang','{l}');"); p1.goto(BASE + '/'); p1.wait_for_timeout(1500)
        for nom in JEUX:
            scene(nom); r = p1.evaluate("(()=>{const p=document.getElementById('jourPanel');return [/undefined|NaN|\\[object/.test(p.textContent),p.scrollWidth-p.clientWidth,document.getElementById('jourTitle').textContent]})()")
            if r[0] or r[1] > 0 or not r[2] or re.search('[éèà]', r[2]): erreurs.append(f'scène « {nom} » en {l} : {r}')
            p1.keyboard.press('Escape'); p1.wait_for_timeout(120)
        c1.close()
    if len(erreurs) == nb: ok('moments de l’année : 12 scènes jouées et fermées au clavier, dans 6 langues, seulement à leur date ; 10 séries, assistant, journée, arbre de dépannage et fiche imprimée ; mode « en poste » arrêté')


@groupe(16)
def decors_au_repos(nav):
    # Lot 119 : derrière une fenêtre, la neige tombe au ralenti (fond flou) et le réseau de points attend ; vue recruteur ouverte, plus rien n'est dessiné (batterie)
    cx = nav.new_context(viewport={'width': 402, 'height': 760}, locale='fr-FR'); g = cx.new_page(); suivre(g, 'décors au repos'); nb = len(erreurs)
    g.add_init_script("localStorage.setItem('jg-tour', '1'); localStorage.setItem('jg-cheminee', '2026'); " + DECEMBRE + """ window.N = {}; { const P = CanvasRenderingContext2D.prototype, o = P.clearRect;
      P.clearRect = function (...a) { const c = this.canvas, k = c.id || (c.parentElement && c.parentElement.id) || c.className || 'autre'; N[k] = (N[k] || 0) + 1; return o.apply(this, a); }; }""")
    g.goto(BASE + '/'); g.wait_for_timeout(4500)
    def compte():
        g.wait_for_timeout(400); g.evaluate("window.N = {}"); t = time.time(); g.wait_for_timeout(2000); n = g.evaluate("N"); s = time.time() - t
        return {k: round(v / s, 1) for k, v in n.items()}
    accueil = compte(); g.evaluate("document.getElementById('contactBtn').click()"); fenetre = compte(); g.evaluate("document.querySelector('#contactPanel .panel-x').click()"); rendu = compte()
    g.evaluate("location.hash = '#recruteur'"); g.wait_for_timeout(800); vue = compte(); cx.close()
    if not (accueil.get('net', 0) > 4 and accueil.get('seasonFx', 0) > 4): erreurs.append(f'décors : rien ne bouge sur l’accueil {accueil}')
    if fenetre.get('net', 0) or not 2 < fenetre.get('seasonFx', 0) < 24: erreurs.append(f'décors derrière une fenêtre : {fenetre} (réseau 0, neige moins de 24 par seconde)')
    if not (rendu.get('net', 0) > 4 and rendu.get('seasonFx', 0) > 4): erreurs.append(f'décors : ils ne reprennent pas quand la fenêtre se ferme {rendu}')
    if any(vue.values()): erreurs.append(f'décors : dessinés sous la vue recruteur {vue}')
    print(f'    images par seconde (réseau, neige) : accueil {accueil.get("net", 0)} et {accueil.get("seasonFx", 0)} · derrière une fenêtre {fenetre.get("net", 0)} et {fenetre.get("seasonFx", 0)} · vue recruteur {sum(vue.values())}')
    if len(erreurs) == nb: ok('décors au ralenti derrière une fenêtre, arrêtés sous la vue recruteur, et repris ensuite')


@groupe(26)
def fluidite(nav):
    # Fluidité : le jeu va à la même vitesse sur un écran 30 Hz, 60 Hz, 144 Hz ou 240 Hz (hasard figé pour comparer)
    # Une machine surchargée (GitHub lance plusieurs vérifications à la fois) peut ralentir une seule mesure :
    # en cas d'écart, on refait la mesure (2 fois au plus) et on garde le meilleur temps de chaque fréquence.
    # Un vrai défaut (vitesse liée à l'écran) donne toujours le même écart et fait toujours échouer le test.
    def mesurer(hz):
        pg = nav.new_page(viewport={'width': 1280, 'height': 800}); suivre(pg, f'{hz} Hz')
        pg.add_init_script("Math.random = () => 0.5; window.requestAnimationFrame = cb => setTimeout(() => cb(performance.now()), 1000 / %d); localStorage.setItem('jg-tour', '1');" % hz)
        pg.goto(BASE + '/'); pg.wait_for_timeout(1200)
        pg.evaluate("document.getElementById('openGame').click(); document.getElementById('pickServer').click(); document.getElementById('start').click()"); pg.wait_for_timeout(150)
        t = pg.evaluate("""new Promise(res => { const t0 = performance.now(); document.getElementById('lvGo').click();
          const iv = setInterval(() => { if (document.getElementById('hBreach').textContent !== '0/3' || performance.now() - t0 > 15000) { clearInterval(iv); res(performance.now() - t0); } }, 20); })""")
        pg.close()
        return t

    FREQUENCES = (30, 60, 144, 240)
    temps = {hz: mesurer(hz) for hz in FREQUENCES}
    essais = 1
    while max(temps.values()) > min(temps.values()) * 1.12 and essais < 3:
        essais += 1
        temps = {hz: min(temps[hz], mesurer(hz)) for hz in FREQUENCES}
    detail = ' · '.join(f'{v / 1000:.1f} s' for v in temps.values()) + (f', {essais} mesures' if essais > 1 else '')
    if max(temps.values()) > min(temps.values()) * 1.12:
        erreurs.append('fluidité : la vitesse du jeu dépend de l’écran (' + ', '.join(f'{k} Hz : {v / 1000:.1f} s' for k, v in temps.items()) + f', après {essais} mesures)')
    else:
        ok(f'même vitesse de jeu à 30, 60, 144 et 240 Hz ({detail})')


if MOTEUR != 'webkit': groupe(21)(hors_ligne)


def part(numero, sur):
    """La part « numero » sur « sur » : les groupes les plus longs d'abord, chacun dans la part la moins chargée."""
    parts = [[0, set()] for _ in range(sur)]
    for nom, secondes, _ in sorted(GROUPES, key=lambda g: -g[1]):
        legere = min(parts, key=lambda p: p[0]); legere[0] += secondes; legere[1].add(nom)
    return parts[numero - 1][1]


def vrais(liste):
    """Firefox : les réglages posés par le test sur la page vide d'avant le chargement y sont refusés (« insecure ») ; les blocages CSP
    de l'outil « Requête » de l'atelier sont voulus. Ni l'un ni l'autre ne vient du site."""
    return [e for e in liste if MOTEUR != 'firefox' or not (e.endswith('The operation is insecure.') or e.startswith('atelier :') and 'page’s settings blocked' in e)]


def ouvrir(p):
    # Trois moteurs : chromium (Chrome, Edge, Opera, Brave, Samsung Internet), webkit (Safari, et tous les navigateurs de l'iPhone), firefox.
    # JG_FIREFOX=/chemin/firefox : utilise un Firefox déjà installé au lieu de celui de Playwright.
    if MOTEUR == 'firefox' and os.environ.get('JG_FIREFOX'): return p.firefox.launch(channel='moz-firefox', executable_path=os.environ['JG_FIREFOX'])
    return getattr(p, MOTEUR).launch()


if '--liste' in sys.argv:
    for nom, secondes, _ in GROUPES: print(f'{secondes:4d} s  {nom}')
    sys.exit()
voulus = {nom for nom, _, _ in GROUPES}
if option('--seul'): voulus = set(option('--seul').split(','))
if option('--partie'): voulus = part(*map(int, option('--partie').split('/')))
inconnus = voulus - {nom for nom, _, _ in GROUPES}
if inconnus or not voulus: sys.exit(f'✗ groupe inconnu : {", ".join(sorted(inconnus))} (--liste donne les noms)')

with sync_playwright() as p:
    nav = ouvrir(p); print(f'Moteur : {MOTEUR} {nav.version}' + (f' · partie {option("--partie")}, {len(voulus)} groupes sur {len(GROUPES)}' if option('--partie') else ''), flush=True)
    for nom, _, controle in GROUPES:
        if nom not in voulus: continue
        # Un groupe raté est refait une fois, dans des pages neuves : un vrai défaut rate deux fois ; une machine trop lente ou un tirage malheureux, non.
        for essai in (1, 2):
            avant, debut = len(erreurs), time.time()
            try: controle(nav)
            except Exception as e: erreurs.append(f'{nom} : {type(e).__name__}, {str(e).strip().splitlines()[0][:300]}')
            if not nav.is_connected(): nav = ouvrir(p)
            for c in nav.contexts: c.close()
            erreurs[avant:] = vrais(erreurs[avant:])
            if '--durees' in sys.argv: print(f'    {nom} : {time.time() - debut:.0f} s', flush=True)
            if len(erreurs) == avant or essai == 2: break
            print(f'  ↻ {nom} : refait une fois ({erreurs[avant][:300]})', flush=True); del erreurs[avant:]
    nav.close()
srv.shutdown()

print()
if erreurs:
    for e in erreurs:
        print('  ✗ ' + e)
    print(f'✗ {len(erreurs)} problème(s)')
    sys.exit(1)
print('✓ Aucune erreur dans le navigateur')
