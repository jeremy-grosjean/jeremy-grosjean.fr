// Range les textes par langue dans la version en ligne : un visiteur ne télécharge que SA langue.
//   node outils/langues.js dist        (lancé par outils/preparer.py)
// Les sources gardent les 6 langues côte à côte (i18n.js, labs.js … labs9.js), plus simples à relire et à traduire.
// Ici, elles sont chargées une fois, puis réécrites en un fichier par langue (dist/assets/l/fr.js, en.js…) et un fichier
// commun (dist/assets/outils.js : boîte à outils). Chaque fichier produit est relu et comparé à l'original, valeur par valeur
// et fonction par fonction : au moindre écart, tout s'arrête et le site part avec les fichiers d'origine.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const DIST = path.resolve(process.argv[2] || 'dist'), A = path.join(DIST, 'assets');
const FICHIERS = ['i18n', 'labs', 'labs2', 'labs3', 'labs4', 'labs5', 'labs6', 'labs7', 'labs8', 'labs9'];
const COMMUNS = ['JG_CMDS', 'JG_LOT92'];
// Ces deux fichiers restent, mais leurs textes rejoignent le fichier de chaque langue
const A_VIDER = ['neige', 'plus'], TEXTES_ICI = /^\((?:function \(L\)|L =>) \{\n  const D = \{[\s\S]*?\n\}\)\(window\.JG_I18N \|\| \{\}\);\n?/m;
const DEBUT = Date.UTC(2027, 0, 3, 23); // mode « en poste » (labs7.js) : les deux versions des textes partent en ligne, la date choisit
const monde = quand => { const w = {}; class D extends Date { constructor(...a) { a.length ? super(...a) : super(quand); } static now() { return quand; } } return { w, c: vm.createContext({ window: w, Intl, Date: D, Math }) }; };

const o = monde(DEBUT - 1), apres = monde(DEBUT);
for (const z of [o, apres]) for (const f of [...FICHIERS, ...A_VIDER]) vm.runInContext(fs.readFileSync(path.join(A, f + '.js'), 'utf8'), z.c, { filename: f + '.js' });
const T = o.w.JG_I18N, U = apres.w.JG_I18N, LANGUES = Object.keys(T);

const ecrit = v => typeof v === 'function' ? '(' + v.toString() + ')'
  : Array.isArray(v) ? '[' + v.map(ecrit).join(',') + ']'
  : v && typeof v === 'object' ? '{' + Object.keys(v).map(k => JSON.stringify(k) + ':' + ecrit(v[k])).join(',') + '}'
  : v === undefined ? 'undefined' : JSON.stringify(v);

/* Relecture : mêmes valeurs, et mêmes réponses des fonctions sur plusieurs essais (une fonction qui dépendrait d'une variable extérieure se verrait ici) */
const ESSAIS = [[], [1, 2, 3], [5, 'x', 'y'], ['a', 'b', 'c'], [0, 0], ['2', 7, 'z']];
let valeurs = 0, fonctions = 0;
const reponse = (f, a) => { try { return JSON.stringify(f(...a)); } catch (e) { return 'erreur ' + e.name; } };
function pareil(a, b, ou) {
  if (typeof a === 'function') { fonctions++; if (typeof b !== 'function') throw new Error(ou + ' : fonction perdue'); for (const e of ESSAIS) if (reponse(a, e) !== reponse(b, e)) throw new Error(ou + ' : réponse différente'); return; }
  if (a && typeof a === 'object') { const k = Object.keys(a), l = Object.keys(b || {}); if (k.join() !== l.join()) throw new Error(ou + ' : clés différentes'); for (const x of k) pareil(a[x], b[x], ou + '.' + x); return; }
  valeurs++; if (a !== b) throw new Error(ou + ' : valeur différente');
}

fs.mkdirSync(path.join(A, 'l'), { recursive: true });
const sortie = {};
for (const l of LANGUES) sortie['l/' + l + '.js'] = '(window.JG_I18N=window.JG_I18N||{})[' + JSON.stringify(l) + ']=' + ecrit(T[l]) + ';\n'
  + (k => k.length ? 'if(Date.now()>=' + DEBUT + ')Object.assign(window.JG_I18N[' + JSON.stringify(l) + '],{' + k.map(x => JSON.stringify(x) + ':' + ecrit(U[l][x])).join(',') + '});\n' : '')(Object.keys(U[l]).filter(x => ecrit(U[l][x]) !== ecrit(T[l][x])));
sortie['outils.js'] = COMMUNS.map(n => 'window.' + n + '=' + ecrit(o.w[n]) + ';\n').join('');
for (const f of A_VIDER) {
  const s = fs.readFileSync(path.join(A, f + '.js'), 'utf8'), v = s.replace(TEXTES_ICI, '');
  if (v.length === s.length || TEXTES_ICI.test(v)) throw new Error(f + '.js : textes introuvables');
  sortie[f + '.js'] = v;
}
const r = monde(DEBUT - 1), r2 = monde(DEBUT);
for (const z of [r, r2]) for (const f in sortie) vm.runInContext(sortie[f], z.c, { filename: f });
pareil(T, r.w.JG_I18N, 'textes'); pareil(U, r2.w.JG_I18N, 'textes en poste');
pareil(o.w.JG_CMDS, r.w.JG_CMDS, 'commandes');
if (Object.keys(o.w).sort().join() !== Object.keys(r.w).sort().join()) throw new Error('fichiers communs : ' + Object.keys(o.w) + ' ≠ ' + Object.keys(r.w));

const page = path.join(DIST, 'index.html');
let html = fs.readFileSync(page, 'utf8'), n = 0;
html = html.replace(/<script src="\/assets\/(i18n|labs\d?)\.js(\?v=[0-9a-f]+)?" defer><\/script>\n/g, () => n++ ? '' : '<script src="/assets/outils.js" defer></script>\n');
if (n !== FICHIERS.length) throw new Error('index.html : ' + n + ' fichiers de textes trouvés, ' + FICHIERS.length + ' attendus');
for (const f in sortie) fs.writeFileSync(path.join(A, f), sortie[f]);
fs.writeFileSync(page, html);
for (const f of FICHIERS) fs.unlinkSync(path.join(A, f + '.js'));
console.log('Textes rangés par langue : ' + LANGUES.length + ' fichiers, ' + valeurs + ' valeurs et ' + fonctions + ' fonctions relues à l’identique');
