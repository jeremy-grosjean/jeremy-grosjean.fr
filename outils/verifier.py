# Vérifications automatiques du site (lancées par GitHub Actions à chaque envoi, ou à la main) :
#   python3 outils/verifier.py
# 1. HTML : langue, titre, identifiants uniques, textes alternatifs, aucun script ni style en ligne (CSP)
# 2. Liens internes : chaque fichier appelé existe
# 3. JavaScript : syntaxe valide (node --check)
# 4. Traductions : les 6 langues ont les mêmes textes
# 5. Secrets : aucun mot de passe, jeton ou clé privée dans le dépôt
# 6. Auteurs : chaque commit est écrit par Jérémy Grosjean seul (aucun autre auteur, aucune ligne de co-auteur)
# 7. Poids : le site reste léger
import html.parser, json, pathlib, re, subprocess, sys

RACINE = pathlib.Path(__file__).resolve().parent.parent
SITE = RACINE / 'site'
LANGUES = ['fr', 'en', 'zh-Hans', 'zh-Hant', 'yue', 'ko']
erreurs, notes = [], []


def erreur(msg):
    erreurs.append(msg)
    print('  ✗ ' + msg)


def etape(titre):
    print('\n› ' + titre)


class Page(html.parser.HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids, self.liens, self.pb, self.lang, self.titre, self.dans_script, self.doctype = [], [], [], None, False, False, False

    def handle_decl(self, decl):
        self.doctype = self.doctype or decl.lower().startswith('doctype html')

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'html':
            self.lang = a.get('lang')
        if tag == 'title':
            self.titre = True
        if 'id' in a:
            self.ids.append(a['id'])
        if 'style' in a:
            self.pb.append(f'attribut style en ligne sur <{tag}> (bloqué par la CSP)')
        for k in a:
            if k.startswith('on'):
                self.pb.append(f'gestionnaire {k}= en ligne sur <{tag}> (bloqué par la CSP)')
        if tag == 'img' and 'alt' not in a:
            self.pb.append(f'image sans texte alternatif : {a.get("src")}')
        if tag == 'script':
            self.dans_script = 'src' not in a
            if a.get('src'):
                self.liens.append(a['src'])
        if tag in ('link', 'a') and a.get('href'):
            self.liens.append(a['href'])
        if tag == 'img' and a.get('src'):
            self.liens.append(a['src'])

    def handle_endtag(self, tag):
        if tag == 'script':
            self.dans_script = False

    def handle_data(self, data):
        if self.dans_script and data.strip():
            self.pb.append('script en ligne (bloqué par la CSP)')


etape('HTML et liens internes')
pages = sorted(SITE.glob('*.html'))
for f in pages:
    p = Page()
    p.feed(f.read_text(encoding='utf-8'))
    nom = f.name
    if not p.doctype:
        erreur(f'{nom} : <!doctype html> manquant')
    if not p.lang:
        erreur(f'{nom} : attribut lang manquant sur <html>')
    if not p.titre:
        erreur(f'{nom} : <title> manquant')
    doublons = sorted({i for i in p.ids if p.ids.count(i) > 1})
    if doublons:
        erreur(f'{nom} : identifiants en double {doublons}')
    for x in p.pb:
        erreur(f'{nom} : {x}')
    for lien in p.liens:
        if not lien.startswith('/') or lien.startswith('//'):
            continue
        chemin = lien.split('#')[0].split('?')[0]
        if chemin in ('', '/'):
            continue
        if not (SITE / chemin.lstrip('/')).exists():
            erreur(f'{nom} : lien interne cassé {lien}')
print(f'  {len(pages)} pages vérifiées')

etape('Syntaxe JavaScript')
for f in sorted((SITE / 'assets').glob('*.js')) + [SITE / 'sw.js']:
    r = subprocess.run(['node', '--check', str(f)], capture_output=True, text=True)
    if r.returncode:
        erreur(f'{f.name} : {r.stderr.strip().splitlines()[-1] if r.stderr.strip() else "erreur de syntaxe"}')
print('  fichiers JavaScript analysés')

etape('Traductions (6 langues)')
CODE = r"""
const fs = require('fs'), vm = require('vm'), base = process.argv[1];
const w = {}; const ctx = { window: w }; vm.createContext(ctx);
for (const f of ['i18n.js', 'labs.js', 'labs2.js', 'labs3.js', 'labs4.js', 'labs5.js', 'labs6.js', 'labs7.js', 'labs8.js', 'labs9.js', 'neige.js', 'plus.js']) vm.runInContext(fs.readFileSync(base + '/assets/' + f, 'utf8'), ctx);
const L = w.JG_I18N, out = {};
const forme = v => Array.isArray(v) ? 'tableau:' + v.length : typeof v === 'object' && v ? 'objet:' + Object.keys(v).sort().join(',') : typeof v;
for (const k of Object.keys(L)) { out[k] = {}; for (const c of Object.keys(L[k])) out[k][c] = forme(L[k][c]); }
console.log(JSON.stringify(out));
"""
r = subprocess.run(['node', '-e', CODE, str(SITE)], capture_output=True, text=True)
if r.returncode:
    erreur('i18n.js / labs.js / labs2.js / labs3.js / labs4.js / labs5.js / labs6.js / labs7.js / labs8.js / labs9.js : chargement impossible ' + r.stderr.strip()[:200])
else:
    T = json.loads(r.stdout)
    manquantes = [l for l in LANGUES if l not in T]
    if manquantes:
        erreur(f'langues absentes : {manquantes}')
    ref = T.get('fr', {})
    for l in LANGUES[1:]:
        if l not in T:
            continue
        absents = sorted(set(ref) - set(T[l]))
        if absents:
            erreur(f'{l} : textes manquants {absents[:12]}')
        for c in ref:
            if c in T[l] and T[l][c] != ref[c] and not c.startswith(('htmlLang', 'locale')):
                if ref[c].startswith('tableau') or ref[c].startswith('objet'):
                    erreur(f'{l} : « {c} » n’a pas la même forme qu’en français ({T[l][c]} au lieu de {ref[c]})')
    print(f'  {len(ref)} textes comparés dans {len(T)} langues')
# Un fichier de textes chargé plus tard ne doit pas écraser par erreur un texte existant
# (déjà arrivé : « tickets » et « rsTitle »). Seules les clés de VOULUS sont redéfinies exprès.
VOULUS = {'play', 'tourPlay', 'supLabels',
          # lot 72 : recherche d'un CDI ou d'un CDD, textes redéfinis exprès dans labs7.js
          'title', 'tWhoami', 'availLine', 'contactIntro', 'fmRole', 'mailBody', 'mailSubject', 'neo', 'shMailSubject', 'shText', 'slotIcsTitle', 'tourBrief', 'whoRole',
          # lot 89 : un jeu (« Protéger le serveur ») et 16 mises en situation, textes redéfinis exprès dans labs7.js
          'catLbl', 'endOther', 'gamesTitle',
          # lot 91 : mode « en poste » (actif seulement si POSTE n'est pas à 0 dans labs7.js)
          'availTip', 'tWhoami', 'tPingReply', 'shText', 'shMailSubject', 'shMailBody', 'faqContact', 'fmRole', 'fmAvail', 'briefAvail', 'briefSub', 'ctDelay', 'ctDelayShort', 'recReply', 'tourBrief'}
CODE2 = r"""
const fs = require('fs'), vm = require('vm'), base = process.argv[1];
const w = {}; const ctx = { window: w }; vm.createContext(ctx);
const ser = v => typeof v === 'function' ? v.toString() : JSON.stringify(v);
let avant = {}; const out = [];
for (const f of ['i18n.js', 'labs.js', 'labs2.js', 'labs3.js', 'labs4.js', 'labs5.js', 'labs6.js', 'labs7.js', 'labs8.js', 'labs9.js', 'neige.js', 'plus.js']) {
  vm.runInContext(fs.readFileSync(base + '/assets/' + f, 'utf8'), ctx);
  const L = w.JG_I18N;
  for (const k in avant) for (const c in avant[k]) if (L[k] && c in L[k] && !Array.isArray(L[k][c]) && ser(L[k][c]) !== avant[k][c]) out.push([f, k, c]);
  avant = {}; for (const k in L) { avant[k] = {}; for (const c in L[k]) if (!Array.isArray(L[k][c])) avant[k][c] = ser(L[k][c]); }
}
console.log(JSON.stringify(out));
"""
r = subprocess.run(['node', '-e', CODE2, str(SITE)], capture_output=True, text=True)
if not r.returncode:
    ecrases = sorted({(f, c) for f, k, c in json.loads(r.stdout) if c not in VOULUS})
    for f, c in ecrases[:12]:
        erreur(f'{f} : le texte « {c} » écrase un texte déjà défini (choisissez un autre nom de clé)')
    if not ecrases:
        print('  aucun texte écrasé par erreur entre les fichiers de traduction')
for f in ['legal.js', 'a11y.js', '404.js']:
    texte = (SITE / 'assets' / f).read_text(encoding='utf-8')
    absentes = [l for l in LANGUES if not re.search(r'["\']?' + re.escape(l) + r'["\']?\s*:', texte)]
    if absentes:
        erreur(f'{f} : langues absentes {absentes}')

etape('Moments de l’année (dates)')
# Chaque surprise tombe à la bonne date, chaque année, à l'heure de Paris ; en dehors, rien. Heure lue : 11 h en temps universel, sauf mention contraire (les lucioles attendent la nuit)
ATTENDUS = [  # (jour, décor de saison ou None, moments du jour)
    ('2027-01-01', 'winter', 'compteur'), ('2027-01-03', 'winter', 'compteur'), ('2027-01-05', None, ''), ('2027-01-06', None, 'galette'), ('2027-01-20', None, ''), ('2027-01-28', None, 'zero'), ('2027-02-02', None, 'crepe'),
    ('2027-02-06', 'lunar', 'enveloppes'), ('2027-02-09', 'lunar', 'masque enveloppes'), ('2027-03-20', 'spring', 'menage'), ('2027-03-27', 'spring', 'heure oeufs'), ('2027-03-28', 'spring', 'heure oeufs'), ('2027-03-29', 'spring', 'oeufs'), ('2027-03-31', 'spring', 'copies'),
    ('2027-04-01', 'spring', 'envers'), ('2027-05-01', 'muguet', ''), ('2027-05-06', None, 'coffre'), ('2027-06-21', None, ''), ('2027-06-21T20:30', 'ete', ''), ('2027-07-14', 'juillet', ''), ('2027-08-02', None, 'eclipse'), ('2027-08-12', 'perseides', ''), ('2027-09-15', 'lune', ''), ('2027-09-26', None, 'bonjour'),
    ('2027-10-12', 'autumn', 'reflexe'), ('2027-10-28', 'halloween', 'gateau torche reflexe'), ('2027-10-31', 'halloween', 'heure torche reflexe'), ('2027-11-26', 'autumn', 'promo'), ('2027-12-10', 'winter', ''), ('2027-12-31', 'winter', 'compteur'),
    ('2028-02-29', None, 'masque'), ('2028-04-16', None, 'oeufs'), ('2028-05-04', None, 'coffre'), ('2029-04-01', 'spring', 'envers oeufs'), ('2030-10-27', 'halloween', 'heure torche reflexe'),
]
CODE3 = r"""
const fs = require('fs'), vm = require('vm'), src = fs.readFileSync(process.argv[1] + '/assets/plus.js', 'utf8'), out = [];
for (const j of JSON.parse(process.argv[2])) {
  const w = { JG_I18N: { fr: {}, en: {}, 'zh-Hans': {}, 'zh-Hant': {}, yue: {}, ko: {} } }, ctx = vm.createContext({ window: w, Intl });
  vm.runInContext(`{ const D = Date, t = D.parse('${j}${j.includes('T') ? '' : 'T11:00'}:00Z'); globalThis.Date = class extends D { constructor(...a) { a.length ? super(...a) : super(t); } static now() { return t; } }; }`, ctx);
  vm.runInContext(src, ctx); out.push([j, w.JG_CAL.decor(false) || null, w.JG_CAL.moments().join(' ')]);
}
console.log(JSON.stringify(out));
"""
r = subprocess.run(['node', '-e', CODE3, str(SITE), json.dumps([a[0] for a in ATTENDUS])], capture_output=True, text=True)
if r.returncode:
    erreur('calendrier de plus.js illisible : ' + r.stderr.strip()[-200:])
else:
    for (j, decor, moments), obtenu in zip(ATTENDUS, json.loads(r.stdout)):
        if [j, decor, moments] != obtenu:
            erreur(f'moments du {j} : {obtenu[1:]} au lieu de {[decor, moments]}')
    print(f'  {len(ATTENDUS)} dates vérifiées de 2027 à 2030')

# Mots du bonhomme (bonhomme.js) : toujours six langues
mots = re.findall(r"(?:^|[ {])(\w+): '((?:[^'\\]|\\.)*\|(?:[^'\\]|\\.)*)'", re.search(r'const MOTS = \{(.*?)\n  \}, LG', (SITE / 'assets' / 'bonhomme.js').read_text(encoding='utf-8'), re.S)[1])
if len(mots) < 40:
    erreur(f'bonhomme.js : liste des mots illisible ({len(mots)} trouvés)')
for ident, m in mots:
    if len(m.split('|')) != 6 or not all(x.strip() for x in m.split('|')):
        erreur(f'bonhomme.js : « {ident} » incomplet ({len(m.split("|"))} langues)')
print(f'  {len(mots)} répliques du bonhomme vérifiées en 6 langues')

etape('Séries, fiches et QR codes')
# Séries : autant de questions que le titre l'annonce, toutes complètes, sans doublon
src = (SITE / 'assets' / 'series.js').read_text(encoding='utf-8')
metier = (SITE / 'assets' / 'metier.js').read_text(encoding='utf-8')
CHAMPS = {'PANNES': (6, 'spannes'), 'PROCEDURES': (2, 'sprocedures'), 'COMMANDES': (3, 'scommandes'), 'MOTS': (2, 'smots'), 'VRAIFAUX': (3, 'svf'), 'MESSAGES': (4, 'smessages'), 'RACCOURCIS': (3, 'sraccourcis'), 'SIGLES': (3, 'ssigles'), 'DATES': (2, 'sdates')}
for nom, (champs, vue) in CHAMPS.items():
    lignes = re.search(r'const ' + nom + r' = (?:String\.raw)?`\n(.*?)`;', src, re.S)[1].split('\n')
    annonce = int(re.search(r"\['" + vue + r"', 'q', '(\d+)", metier)[1])
    if len(lignes) != annonce:
        erreur(f'série {vue} : {len(lignes)} questions, {annonce} annoncées dans le titre')
    for x in lignes:
        if len(x.split('|')) != champs or not all(y.strip() for y in x.split('|')):
            erreur(f'série {vue} : ligne incomplète « {x[:60]} »')
    if len(set(lignes)) != len(lignes):
        erreur(f'série {vue} : question en double')
# Titres des outils et des séries : six langues
for ident, titres in re.findall(r"^    \['(\w+)', '[mosq]', '([^\n]*?)', '", metier, re.M):
    if len(titres.split('|')) != 6:
        erreur(f'metier.js : titre de « {ident} » incomplet ({len(titres.split("|"))} langues)')
# Fiches : même forme dans les six langues, et chaque QR code imprimé mène bien à sa fiche
CODE4 = r"""
const fs = require('fs'), vm = require('vm'), w = {}, ctx = vm.createContext({ window: w });
vm.runInContext(fs.readFileSync(process.argv[1] + '/assets/fiches.js', 'utf8').replace('const tx = ()', 'window.F = { TX, IDS, IC, ARBRE, QR }; const tx = ()'), ctx);
w.JG_FICHES({ lang: () => 'fr' }); const forme = v => Array.isArray(v) ? '[' + v.map(forme).join() + ']' : typeof v;
console.log(JSON.stringify({ ...w.F, TX: Object.fromEntries(Object.entries(w.F.TX).map(([l, t]) => [l, Object.fromEntries(Object.entries(t).map(([k, v]) => [k, forme(v)]))])) }));
"""
r = subprocess.run(['node', '-e', CODE4, str(SITE)], capture_output=True, text=True)
if r.returncode:
    erreur('fiches.js : lecture impossible ' + r.stderr.strip()[-200:])
else:
    F = json.loads(r.stdout)
    for l in LANGUES[1:]:
        for k in F['TX']['fr']:
            if F['TX'].get(l, {}).get(k) != F['TX']['fr'][k]:
                erreur(f'fiches.js : « {k} » n’a pas la même forme en {l}')
    ids = [i for branche in F['ARBRE'] for i in branche[1:]]
    if sorted(ids) != sorted(F['IDS']) or len(F['IC']) != len(F['IDS']):
        erreur('fiches.js : l’arbre de dépannage ne mène pas à chaque fiche une seule fois')
    import base64
    import qr
    for i in F['IDS']:
        m = qr.encode('https://jeremy-grosjean.fr/#panne-' + i)[0]
        bits = ''.join('1' if x else '0' for ligne in m for x in ligne)
        bits += '0' * (-len(bits) % 8)
        if base64.b64encode(bytes([len(m)] + [int(bits[k:k + 8], 2) for k in range(0, len(bits), 8)])).decode().rstrip('=') != F['QR'].get(i):
            erreur(f'fiches.js : le QR code de « {i} » ne correspond pas à son adresse')
    print(f"  {len(CHAMPS)} séries, {len(F['IDS'])} fiches et leurs QR codes vérifiés")
print('  mode « en poste » : ' + ('ACTIVÉ' if re.search(r'const POSTE = [1-9]', (SITE / 'assets' / 'labs7.js').read_text(encoding='utf-8')) else 'arrêté'))

etape('Typographie')
# Apostrophes typographiques (’) dans tous les textes affichés : voir outils/apostrophes.py (--corriger pour réparer)
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import apostrophes
for f, k in apostrophes.restantes(SITE):
    erreur(f'{f} : {k} apostrophe(s) droite(s) dans un texte affiché (python3 outils/apostrophes.py --corriger)')
print('  apostrophes vérifiées dans les textes affichés')

etape('Secrets')
MOTIFS = [
    (r'-----BEGIN (RSA |EC |OPENSSH |DSA |PGP )?PRIVATE KEY', 'clé privée'),
    (r'-----BEGIN PGP PRIVATE KEY BLOCK', 'clé PGP privée'),
    (r'\bgh[pousr]_[A-Za-z0-9]{30,}', 'jeton GitHub'),
    (r'\bAKIA[0-9A-Z]{16}\b', 'clé AWS'),
    (r'\bu\d{6,}-[0-9a-f]{20,}\b|\bur\d{6,}-[0-9a-f]{20,}\b|\bm\d{6,}-[0-9a-f]{20,}\b', 'clé UptimeRobot'),
    (r'(?i)\b(password|passwd|mot_de_passe|api_key|apikey|access_token|client_secret)\s*[:=]\s*["\'](?=[^"\'\s$]*\d)[^"\'\s$]{10,}["\']', 'mot de passe ou clé en clair'),
]
suivis = subprocess.run(['git', '-C', str(RACINE), 'ls-files'], capture_output=True, text=True).stdout.split()
interdits = [f for f in suivis if re.search(r'(\.conf|\.env|\.key|\.pem|\.rev|secret.*\.asc|private.*\.asc)$', f)]
for f in interdits:
    erreur(f'fichier sensible suivi par git : {f}')
for f in suivis:
    chemin = RACINE / f
    if f == 'outils/verifier.py':
        continue
    if chemin.suffix in ('.png', '.jpg', '.ico', '.zip') or not chemin.is_file():
        continue
    texte = chemin.read_text(encoding='utf-8', errors='ignore')
    for motif, quoi in MOTIFS:
        if re.search(motif, texte):
            erreur(f'{f} : {quoi} détecté')
print(f'  {len(suivis)} fichiers du dépôt analysés')

etape('Auteurs')
# Chaque commit doit être écrit par Jérémy Grosjean seul : aucun autre auteur ni robot, aucune ligne « co-auteur »
AUTEUR = ('Jérémy Grosjean', '200603264+jeremy-grosjean@users.noreply.github.com')
if (RACINE / '.git' / 'shallow').exists():  # GitHub Actions ne récupère que le dernier commit : on lit tout l'historique
    subprocess.run(['git', '-C', str(RACINE), 'fetch', '--quiet', '--unshallow'], capture_output=True)
journal = subprocess.run(['git', '-C', str(RACINE), 'log', '--format=%H%x1f%an%x1f%ae%x1f%B%x1e'], capture_output=True, text=True).stdout
nb = 0
for bloc in journal.split('\x1e'):
    if not bloc.strip():
        continue
    h, nom, mail, corps = bloc.strip('\n').split('\x1f', 3)
    nb += 1
    if (nom, mail) != AUTEUR:
        erreur(f'commit {h[:7]} : auteur « {nom} <{mail}> » (seul {AUTEUR[0]} est autorisé)')
    if re.search(r'(?im)^\s*(co-authored-by|generated[ -]with)\b', corps):
        erreur(f'commit {h[:7]} : ligne de co-auteur dans le message')
print(f'  {nb} commits vérifiés : un seul auteur autorisé, {AUTEUR[0]}')

etape('Poids')
total = sum(f.stat().st_size for f in SITE.rglob('*') if f.is_file())
print(f'  site complet : {total // 1024} Ko')
if total > 2900 * 1024:  # 2 900 Ko depuis le lot 124 : tout ce qui s'est ajouté (moments de l'année, séries, outils, bonhomme) ne se télécharge qu'à la demande ; la page d'accueil, elle, garde le même poids
    erreur(f'le site dépasse 2 900 Ko ({total // 1024} Ko)')
# Fichiers source (commentés) : 300 Ko au plus chacun ; la version en ligne est minifiée par esbuild (environ 2,5 fois plus légère)
for f in (SITE / 'assets').glob('*'):
    if f.is_file() and f.stat().st_size > 300 * 1024:
        erreur(f'{f.name} dépasse 300 Ko ({f.stat().st_size // 1024} Ko)')

print()
if erreurs:
    print(f'✗ {len(erreurs)} problème(s) trouvé(s)')
    sys.exit(1)
print('✓ Toutes les vérifications sont réussies')
