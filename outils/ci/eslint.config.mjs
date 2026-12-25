// Réglages d'ESLint, l'outil qui relit le JavaScript sans l'exécuter : noms inconnus (une faute de frappe casserait une page),
// code mort, comparaisons douteuses, et tout ce qui écrirait du texte non vérifié dans la page (innerHTML, document.write…).
//   npm ci --prefix outils/ci --ignore-scripts
//   outils/ci/node_modules/.bin/eslint --max-warnings 0 -c outils/ci/eslint.config.mjs site/assets site/sw.js outils
import nonNettoye from 'eslint-plugin-no-unsanitized';

const noms = liste => Object.fromEntries(liste.trim().split(/\s+/).map(n => [n, 'readonly']));
const PAGE = noms(`window document navigator location history localStorage sessionStorage screen performance console crypto caches trustedTypes
  innerWidth innerHeight scrollX scrollY scrollTo devicePixelRatio origin addEventListener removeEventListener matchMedia getComputedStyle
  setTimeout clearTimeout setInterval clearInterval requestAnimationFrame cancelAnimationFrame fetch
  URL URLSearchParams Blob File Image Event CustomEvent EventTarget KeyboardEvent MouseEvent IntersectionObserver ResizeObserver MutationObserver
  CanvasRenderingContext2D HTMLElement Element Node NodeFilter getSelection Path2D DOMException CSS Intl TextEncoder TextDecoder AudioContext OfflineAudioContext atob btoa`);
const REGLES = {
  'no-undef': 'error', 'no-unused-vars': ['error', { args: 'none', caughtErrors: 'none' }], 'no-redeclare': 'error', 'no-global-assign': 'error',
  'no-unreachable': 'error', 'no-dupe-keys': 'error', 'no-dupe-else-if': 'error', 'no-duplicate-case': 'error', 'no-self-assign': 'error',
  'no-self-compare': 'error', 'use-isnan': 'error', 'valid-typeof': 'error', 'no-unsafe-finally': 'error', 'no-unsafe-optional-chaining': 'error',
  'no-async-promise-executor': 'error', 'no-loss-of-precision': 'error', 'no-misleading-character-class': 'error', 'no-empty-character-class': 'error',
  'no-eval': 'error', 'no-implied-eval': 'error', 'no-new-func': 'error', 'no-script-url': 'error'
};

export default [
  { ignores: ['outils/sw.template.js', 'outils/ci/**'] }, // modèle : c'est site/sw.js, fabriqué à partir de lui, qui est relu
  { files: ['site/assets/*.js'], languageOptions: { ecmaVersion: 2022, sourceType: 'script', globals: PAGE }, plugins: { nonNettoye },
    rules: { ...REGLES, 'nonNettoye/method': 'error', 'nonNettoye/property': 'error' } },
  { files: ['site/sw.js'], languageOptions: { ecmaVersion: 2022, sourceType: 'script', globals: { ...PAGE, self: 'readonly' } }, rules: REGLES },
  { files: ['outils/*.js'], languageOptions: { ecmaVersion: 2022, sourceType: 'commonjs', globals: noms('require process console Buffer Intl') }, rules: REGLES }
];
