// cjf-apply: takes Civic Joy Fund grant applications from sites/cjf-apply/ (the form with the map) and writes
// them to Airtable. The page can't hold an Airtable token, so this Worker does: it checks Cloudflare Turnstile,
// checks every answer against the form spec (the same form.json, built in by build.mjs), creates the record and
// uploads the files into its attachment fields. The "Fill in location details" automation in Airtable then fills
// Supervisor District, Planning Neighborhood, ZIP and the geo rows from Picked CNNs.
// Secrets: AIRTABLE_TOKEN (a personal access token with data.records:write on the base), TURNSTILE_SECRET.
// Vars: ALLOWED_ORIGINS (comma-separated; the GitHub Pages sites and localhost by default).
import SPEC from './form.json';

const ORIGINS = ['https://civic-joy-fund.github.io', 'https://burritojustice.github.io'];
const MAX_FILE = 5 * 1024 * 1024, MAX_FILES = 5, MAX_TEXT = 100000;
const NOTES = 'fldeh4WT5IBzNuBuW';   // Notes on the 2027 table: where file problems are written down

const json = (body, status = 200, headers = {}) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', ...headers } });

function cors(req, env) {
  const origin = req.headers.get('origin') || '';
  const allowed = [...ORIGINS, ...String(env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean)];
  const ok = allowed.includes(origin) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
  return ok ? { 'access-control-allow-origin': origin, 'access-control-allow-methods': 'POST, GET, OPTIONS', 'access-control-allow-headers': 'content-type', vary: 'origin' } : null;
}

async function turnstileOk(token, req, env) {
  if (!env.TURNSTILE_SECRET) return false;
  const body = new FormData();
  body.append('secret', env.TURNSTILE_SECRET);
  body.append('response', token || '');
  const ip = req.headers.get('cf-connecting-ip'); if (ip) body.append('remoteip', ip);
  const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  const j = await r.json().catch(() => ({}));
  return !!j.success;
}

// the answers, checked and typed for Airtable; problems as [field name, what's wrong]
export function check(raw, fileMap) {
  const fields = {}, problems = [];
  const byId = new Map(SPEC.fields.map(f => [f.id, f]));
  for (const k of Object.keys(raw || {})) if (!byId.has(k) && k !== SPEC.picked) problems.push([k, 'isn’t a question on this form']);
  for (const f of SPEC.fields) {
    if (f.type === 'files') {
      const list = fileMap[f.id] || [];
      if (f.required && !list.length) problems.push([f.name, 'needs a file']);
      if (list.length > MAX_FILES) problems.push([f.name, `takes up to ${MAX_FILES} files`]);
      for (const file of list) if (file.size > MAX_FILE) problems.push([f.name, `${file.name} is over 5 MB`]);
      continue;
    }
    let v = raw?.[f.id];
    if (typeof v === 'string') v = v.trim();
    if (v === undefined || v === null || v === '') { if (f.required) problems.push([f.name, 'needs an answer']); continue; }
    if (f.type === 'currency' || f.type === 'integer') {
      const n = Number(v);
      if (!Number.isFinite(n) || n < 0) { problems.push([f.name, 'needs a number']); continue; }
      fields[f.id] = f.type === 'integer' ? Math.round(n) : Math.round(n * 100) / 100;
    } else if (f.type === 'date') {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(String(v))) { problems.push([f.name, 'needs a date']); continue; }
      fields[f.id] = String(v);
    } else if (f.type === 'email') {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v))) { problems.push([f.name, 'needs an email address']); continue; }
      fields[f.id] = String(v).slice(0, 320);
    } else fields[f.id] = String(v).slice(0, MAX_TEXT);
  }
  const picked = raw?.[SPEC.picked];
  if (picked) {
    const cnns = String(picked).split(/[;,\s]+/).filter(Boolean);
    if (cnns.length > 300 || !cnns.every(c => /^\d{1,10}$/.test(c))) problems.push(['Picked CNNs', 'isn’t a list of CNNs']);
    else fields[SPEC.picked] = [...new Set(cnns)].join(';');
  }
  return { fields, problems };
}

function base64(buf) {
  const bytes = new Uint8Array(buf); let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(s);
}

async function airtable(env, url, body) {
  const r = await fetch(url, { method: 'POST', headers: { authorization: `Bearer ${env.AIRTABLE_TOKEN}`, 'content-type': 'application/json' }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`Airtable ${r.status}: ${j?.error?.message || j?.error?.type || j?.error || 'error'}`);
  return j;
}

async function submit(req, env, headers) {
  if (!env.AIRTABLE_TOKEN) return json({ ok: false, error: 'The application isn’t connected to Airtable yet.' }, 503, headers);
  let form; try { form = await req.formData(); } catch (e) { return json({ ok: false, error: 'The application didn’t arrive in one piece.' }, 400, headers); }
  if (form.get('website')) return json({ ok: true }, 200, headers);   // the hidden box only bots fill in
  if (!(await turnstileOk(form.get('turnstile'), req, env))) return json({ ok: false, error: 'The spam check didn’t pass. Please reload the page and try again.' }, 403, headers);
  let raw; try { raw = JSON.parse(form.get('fields') || '{}'); } catch (e) { return json({ ok: false, error: 'The answers didn’t arrive in one piece.' }, 400, headers); }
  const fileMap = {};
  for (const [k, v] of form.entries()) if (k.startsWith('file:') && typeof v === 'object') (fileMap[k.slice(5)] ||= []).push(v);
  for (const k of Object.keys(fileMap)) if (!SPEC.fields.some(f => f.id === k && f.type === 'files')) return json({ ok: false, error: 'A file came in for a question that doesn’t take files.' }, 400, headers);
  const { fields, problems } = check(raw, fileMap);
  if (problems.length) return json({ ok: false, error: problems.map(([n, m]) => `${n} ${m}.`).join(' ') }, 400, headers);

  const rec = await airtable(env, `https://api.airtable.com/v0/${SPEC.base}/${SPEC.table}`, { fields, typecast: true });
  const failed = [];
  for (const [fid, list] of Object.entries(fileMap)) for (const file of list) {
    try {
      await airtable(env, `https://content.airtable.com/v0/${SPEC.base}/${rec.id}/${fid}/uploadAttachment`,
        { contentType: file.type || 'application/octet-stream', filename: file.name, file: base64(await file.arrayBuffer()) });
    } catch (e) { failed.push(`${file.name} (${e.message})`); }
  }
  if (failed.length) {
    try {
      await fetch(`https://api.airtable.com/v0/${SPEC.base}/${SPEC.table}/${rec.id}`, { method: 'PATCH', headers: { authorization: `Bearer ${env.AIRTABLE_TOKEN}`, 'content-type': 'application/json' },
        body: JSON.stringify({ fields: { [NOTES]: `Files that didn’t upload from the online form: ${failed.join('; ')}` } }) });
    } catch (e) { }
    return json({ ok: true, id: rec.id, warning: `Some files didn’t upload: ${failed.map(f => f.split(' (')[0]).join(', ')}. Please email them to info@civicjoyfund.org with your project title.` }, 200, headers);
  }
  return json({ ok: true, id: rec.id }, 200, headers);
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const headers = cors(req, env);
    if (req.method === 'OPTIONS') return new Response(null, { status: headers ? 204 : 403, headers: headers || {} });
    if (url.pathname === '/' && req.method === 'GET') return json({ ok: true, form: SPEC.title, airtable: !!env.AIRTABLE_TOKEN, turnstile: !!env.TURNSTILE_SECRET }, 200, headers || {});
    if (url.pathname === '/submit' && req.method === 'POST') {
      if (!headers) return json({ ok: false, error: 'Not from the application page.' }, 403);
      try { return await submit(req, env, headers); }
      catch (e) { console.log('submit failed', e.message); return json({ ok: false, error: 'Airtable didn’t take the application. Please try again in a minute.' }, 502, headers); }
    }
    return json({ ok: false, error: 'Not found' }, 404, headers || {});
  },
};
