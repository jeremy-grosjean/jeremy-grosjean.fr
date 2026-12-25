// Compresse d'avance les textes de la version en ligne : app.js.br à côté de app.js. Le serveur envoie ce fichier tel quel aux
// navigateurs qui connaissent Brotli (tous depuis 2017) : 17 % plus léger que la compression gzip faite à la volée.
//   node outils/brotli.js dist        (lancé par outils/preparer.py, après les empreintes)
// Chaque fichier produit est relu et comparé à l'original. Trois exceptions : le service worker (sa propre politique de sécurité
// dépend de son nom), la page 404 (envoyée par Apache en cas d'erreur) et status.js (réécrit au moment de l'envoi).
'use strict';
const fs = require('fs'), path = require('path'), z = require('zlib');
const DIST = path.resolve(process.argv[2] || 'dist'), C = z.constants, SANS = ['sw.js', '404.html', 'assets/status.js'];
let n = 0, avant = 0, apres = 0, gz = 0;
const liste = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? liste(path.join(d, e.name)) : [path.join(d, e.name)]);
for (const p of liste(DIST).sort()) {
  const nom = path.relative(DIST, p).split(path.sep).join('/');
  if (!/\.(html|css|js|svg|webmanifest)$/.test(nom) || nom.startsWith('.') || SANS.includes(nom)) continue;
  const b = fs.readFileSync(p); if (b.length < 400) continue;
  const r = z.brotliCompressSync(b, { params: { [C.BROTLI_PARAM_MODE]: C.BROTLI_MODE_TEXT, [C.BROTLI_PARAM_QUALITY]: 11, [C.BROTLI_PARAM_LGWIN]: 22, [C.BROTLI_PARAM_SIZE_HINT]: b.length } });
  if (!z.brotliDecompressSync(r).equals(b)) throw new Error(nom + ' : relecture différente');
  fs.writeFileSync(p + '.br', r); n++; avant += b.length; apres += r.length; gz += z.gzipSync(b).length;
}
const ko = x => Math.round(x / 1024) + ' Ko';
console.log(n + ' fichiers compressés d’avance : ' + ko(avant) + ' → ' + ko(apres) + ' (gzip : ' + ko(gz) + ')');
