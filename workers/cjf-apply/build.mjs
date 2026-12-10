// Bundles worker.js with ../../sites/cjf-apply/form.json into dist/worker.js (one module, for the Cloudflare API
// or `wrangler deploy --no-bundle`). Run: node workers/cjf-apply/build.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const here = new URL('.', import.meta.url);
// only what the Worker checks: ids, names, types and required (the page has the wording)
const full = JSON.parse(readFileSync(new URL('../../sites/cjf-apply/form.json', here), 'utf8'));
const spec = { title: full.title, base: full.base, table: full.table, picked: full.picked,
  fields: full.fields.map(({ id, name, type, required }) => ({ id, name, type, required })) };
const src = readFileSync(new URL('worker.js', here), 'utf8').replace("import SPEC from './form.json';", `const SPEC = ${JSON.stringify(spec)};`);
mkdirSync(new URL('dist/', here), { recursive: true });
writeFileSync(new URL('dist/worker.js', here), src);
console.log('dist/worker.js', src.length, 'bytes');
