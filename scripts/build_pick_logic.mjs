// Writes pick/logic.js: Block Party's own street lookup (the LOGIC section of index.html, between // <logic> and
// // </logic>), so the text picker (pick/start.js) finds the same streets, cross streets and blocks as the map.
// Run after changing LOGIC, PUBLIC_LAYERS or ALWAYS_SHOWN_LAYERS:  node scripts/build_pick_logic.mjs
// Check that it's current:  node scripts/build_pick_logic.mjs --check
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const out = new URL('../pick/logic.js', import.meta.url);
const cut = (re, what) => { const m = html.match(re); if (!m) throw new Error(`index.html: ${what} not found`); return m[1]; };
const logic = cut(/\/\/ <logic>\n([\s\S]*?)\/\/ <\/logic>/, 'the LOGIC section');
const pub = cut(/PUBLIC_LAYERS: (new Set\(\[[\s\S]*?\]\))/, 'PUBLIC_LAYERS');
const always = cut(/ALWAYS_SHOWN_LAYERS: (new Set\(\[[\s\S]*?\]\))/, 'ALWAYS_SHOWN_LAYERS');
const js = `// Made by scripts/build_pick_logic.mjs from index.html: don't edit here.
window.BPLogic = (() => {
const CONFIG = { PUBLIC_LAYERS: ${pub}, ALWAYS_SHOWN_LAYERS: ${always} };
const HOOD_SETS = [];
const WORDS = { deadEnd: 'Dead end', deadEndDir: 'Dead end ({dir})', midBlock: 'Mid-block' };
const t = (k, v = {}) => (WORDS[k] || k).replace(/\\{(\\w+)\\}/g, (m, n) => v[n] ?? m);
${logic}
return Logic;
})();
`.replace(/[^\x00-\x7f]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));   // plain ASCII, for pages with no charset
if (process.argv.includes('--check')) {
  if (!existsSync(out) || readFileSync(out, 'utf8') !== js) { console.error('pick/logic.js is out of date: run node scripts/build_pick_logic.mjs'); process.exit(1); }
  console.log('pick/logic.js is current');
} else { writeFileSync(out, js); console.log('pick/logic.js', js.length, 'bytes'); }
