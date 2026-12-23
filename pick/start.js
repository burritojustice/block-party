// The first step of an application, for any web page (made for Squarespace): name, organization, and the location,
// then on to the Airtable form with all of it filled in. The location is picked with three menus (street, cross
// street, then the next cross street or just the corner), an address, or the map; every way fills one list. The menus
// need no map: if the map can't load, everything still works.
//
//   <div data-start="cjf-grants"></div>
//   <script src="https://civic-joy-fund.github.io/pathfinder/pick/start.js" async></script>
//
// data-start   which form (FORMS below): cjf-grants, block-party, or "location" (no name, organization or button)
// data-map     "on" (the default: open on wide screens, behind a button on phones), "button" or "off"
// data-accent  the button's color, e.g. "#1E2340"
// data-target  "_blank" opens the form in a new tab
// The element gets a `cjf-pick` event ({ cnns, places }) each time the location changes; in an iframe the page
// around it gets { type: 'bp-pick', cnns, places } and { type: 'cjf-height', height }.
// Plain ASCII outside comments (\u2026 for "..."), so a page with no charset still shows it right.
// Street data: sf-blocks' streets.json, live, else the copy in this repo. The lookup is Block Party's own (logic.js).
(() => {
  const me = document.currentScript || [...document.scripts].find(s => /\/pick\/start\.js/.test(s.src));
  if (window.CJFStart) { window.CJFStart.scan(); return; }
  const BASE = new URL('.', me ? me.src : 'https://civic-joy-fund.github.io/pathfinder/pick/').href;
  const STREETS = ['https://burritojustice.github.io/sf-blocks/data/streets.json', new URL('../data/streets.json', BASE).href];
  const MAP = new URL('../index.html?site=cjf-apply&embed=1&ui=map', BASE).href;

  // Each form: its address, and which of its fields get what. Airtable fills prefill_<Field name>, by the field's
  // name in the table (not the question's wording on the form), and hides hide_<Field name>.
  const FORMS = {
    'cjf-grants': {
      url: 'https://airtable.com/appflQbdzZCjWpd23/pagS93Z9g4EhfBqRf/form',
      name: 'Name', org: 'Organization/Company', location: 'Proposed location(s)', sep: '\n', cnns: 'Picked CNNs',
      where: 'Where will your event happen?',
      next: 'Next: the full application, with these answers filled in. Have your budget and a site map or sketch ready to upload.',
    },
    'block-party': {
      url: 'https://airtable.com/appzHWTq3Hzmr12vY/pag7Q9gacs8it1NQD/form',
      // Picked CNNs isn't in Block Party Fund 2027 yet; Airtable ignores it until it is
      name: 'Name', org: 'Are you applying on behalf of an organization, business, or other entity?', location: 'Proposed block', sep: '; ', cnns: 'Picked CNNs',
      where: 'Which block do you want to party on?',
      next: 'Next: the full application, with these answers filled in. Have your budget ready to upload.',
    },
    location: { only: true, where: 'Pick a location', sep: '; ' },
  };

  /* ---------- street data, loaded once for the page ---------- */
  let L = null, loading = null;
  const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error(src)); document.head.appendChild(s); });
  function load() {
    return loading ||= (async () => {
      const [, raw] = await Promise.all([window.BPLogic ? null : script(new URL('logic.js', BASE).href), (async () => {
        for (const u of STREETS) try { const r = await fetch(u); if (r.ok) return await r.json(); } catch (e) { }
        throw new Error('streets');
      })()]);
      window.BPLogic.load(raw); L = window.BPLogic;
    })().catch(e => { loading = null; throw e; });
  }
  const P = n => L.prettyName(n);
  const lower = s => /^(Dead end|Mid-block)/.test(s) ? s[0].toLowerCase() + s.slice(1) : s;
  const isEnd = n => /^(END|START|MID)\b/i.test(n || '');
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const uniq = a => [...new Set(a)];

  // a picked place: { cnns, text }. text is what the applicant and the form see
  const blockText = (street, a, b, n) => `${P(street)}: ${lower(P(a))} \u2013 ${lower(P(b))}${n > 1 ? ` (${n} blocks)` : ''}`;
  function placeOf(cnn) {
    const s = L.item(cnn); if (!s) return null;
    return { cnns: [cnn], text: s.kind === 'int' ? s.streets.slice(0, 2).map(P).join(' & ') : s.f || s.t ? blockText(s.street, s.f, s.t, 1) : P(s.street) };
  }
  // blocks in a stretch: both halves of a divided street count once
  const countBlocks = segs => uniq(segs.map(s => [s.f, s.t].sort().join('|'))).length;

  const CSS = `
:host { display: block; font: inherit; color: inherit; text-align: left; }
* { box-sizing: border-box; }
.w { max-width: 760px; margin: 0 auto; font-size: 16px; line-height: 1.45; }
.w.wide { max-width: 1000px; }
fieldset { border: 0; padding: 0; margin: 0 0 26px; min-width: 0; }
legend, .lb { font-weight: 700; padding: 0; margin: 0 0 6px; display: block; }
legend { font-size: 20px; margin-bottom: 10px; }
.f { margin: 0 0 14px; position: relative; }
.hint { font-size: 14px; opacity: .75; margin: 0 0 6px; }
input, select { width: 100%; height: 48px; font: inherit; font-size: 16px; color: #1b1b1b; background: #fff; border: 1.5px solid #8a8f9c; border-radius: 8px; padding: 0 12px; margin: 0; }
select { padding-right: 34px; appearance: none; background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23444' stroke-width='2'/%3E%3C/svg%3E") no-repeat right 13px center; }
select:disabled { opacity: .5; }
input:focus-visible, select:focus-visible, button:focus-visible, a:focus-visible { outline: 3px solid #6D4AF5; outline-offset: 2px; }
.menus { display: grid; gap: 0 14px; grid-template-columns: 1fr 1fr; }
.menus .st { grid-column: 1 / -1; }
.opts { position: absolute; z-index: 20; left: 0; right: 0; top: 100%; margin: 4px 0 0; padding: 4px; list-style: none; background: #fff; color: #1b1b1b; border: 1.5px solid #8a8f9c; border-radius: 8px; max-height: 280px; overflow: auto; box-shadow: 0 8px 24px rgba(0,0,0,.16); }
.opts li { padding: 10px; border-radius: 6px; cursor: pointer; margin: 0; }
.opts li small { opacity: .7; font-size: 14px; }
.opts li[aria-selected=true] { background: #ece9ff; }
.opts .no { cursor: default; opacity: .75; }
.picks { list-style: none; padding: 0; margin: 4px 0 14px; }
.picks li { display: flex; align-items: center; gap: 10px; background: #fff; color: #1b1b1b; border: 2px solid #FF3D7F; border-radius: 8px; padding: 4px 4px 4px 14px; margin: 0 0 8px; font-weight: 600; }
.picks span { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.picks button { width: 44px; height: 44px; border: 0; background: none; font-size: 22px; line-height: 1; cursor: pointer; color: inherit; border-radius: 6px; }
.lk { font: inherit; font-size: 15px; background: none; border: 0; padding: 10px 0; margin: 0 18px 4px 0; color: inherit; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
.map { margin: 4px 0 16px; }
.map iframe { display: block; width: 100%; height: 440px; border: 1.5px solid #8a8f9c; border-radius: 8px; background: #eef1f4; }
.go { font: inherit; font-size: 18px; font-weight: 700; min-height: 54px; padding: 12px 26px; border: 0; border-radius: 8px; background: var(--accent, #1E2340); color: var(--on, #fff); cursor: pointer; }
.err { color: #B3122E; font-size: 15px; font-weight: 600; margin: 6px 0 0; }
[aria-invalid=true] { border-color: #B3122E; }
[hidden] { display: none !important; }
@media (max-width: 560px) { .menus { grid-template-columns: 1fr; } .go { width: 100%; } .map iframe { height: 380px; } }
`;

  let uid = 0;
  function start(host) {
    if (host.shadowRoot) return;
    const key = host.dataset.start || 'location', F = FORMS[key];
    if (!F) { console.warn('[cjf-start] no form called', key); return; }
    const root = host.attachShadow({ mode: 'open' }), id = 'c' + (++uid);
    const mapMode = host.dataset.map || 'on', SAVE = 'cjf-start-' + key;
    root.innerHTML = `<style>${CSS}</style>
<form class="w${F.only ? '' : ' wide'}" novalidate>
  ${F.only ? '' : `<fieldset><legend>About you</legend>
    <div class="f"><label class="lb" for="${id}n">Your name</label><input id="${id}n" autocomplete="name" data-k="name"><p class="err" hidden>Please enter your name.</p></div>
    <div class="f"><label class="lb" for="${id}o">Organization</label><p class="hint" id="${id}oh">Applying as an individual? Write NA.</p><input id="${id}o" autocomplete="organization" aria-describedby="${id}oh" data-k="org"><p class="err" hidden>Please enter your organization, or NA.</p></div></fieldset>`}
  <fieldset class="loc"><legend>${esc(F.where)}</legend>
    <div class="menus">
      <div class="f st"><label class="lb" for="${id}s">Street or address</label>
        <input id="${id}s" role="combobox" aria-expanded="false" aria-autocomplete="list" aria-controls="${id}l" autocomplete="off" spellcheck="false" placeholder="Valencia, 24th St, 550 Valencia\u2026"><ul class="opts" id="${id}l" role="listbox" hidden></ul></div>
      <div class="f"><label class="lb" for="${id}a">From this cross street</label><select id="${id}a" disabled><option value="">Pick a street first</option></select></div>
      <div class="f"><label class="lb" for="${id}b">To (or just the corner)</label><select id="${id}b" disabled><option value="">Pick a cross street first</option></select></div>
    </div>
    <ul class="picks" aria-label="Picked places" hidden></ul>
    <button type="button" class="lk more" hidden>+ Add another block or corner</button><button type="button" class="lk showmap" hidden>Pick on a map instead</button>
    <div class="map" hidden></div>
    ${F.only ? '' : `<div class="f"><label class="lb" for="${id}d">Venue, address or other details (optional)</label><input id="${id}d" data-k="details" placeholder="A park, plaza or venue name"></div>`}
    <p class="err locerr" hidden>Please pick a street and cross streets, or describe the place in the details box.</p>
    <p class="err loaderr" hidden>The street list didn\u2019t load. Please describe the place in the details box.</p>
  </fieldset>
  ${F.only ? '' : `<p class="hint">${esc(F.next)}</p><button class="go" type="submit">Continue to the application</button>`}
  <p class="sr" role="status" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"></p>
</form>`;
    const $ = s => root.querySelector(s), form = $('form');
    const st = $(`#${id}s`), list = $(`#${id}l`), from = $(`#${id}a`), to = $(`#${id}b`), picksEl = $('.picks');
    if (host.dataset.accent && CSS_COLOR(host.dataset.accent)) { form.style.setProperty('--accent', host.dataset.accent); form.style.setProperty('--on', onColor(host.dataset.accent)); }

    /* ---- what's picked: places, one of them (cur) still tied to the menus ---- */
    let picks = [], cur = null, street = null;
    let saved = {}; try { saved = JSON.parse(sessionStorage.getItem(SAVE) || '{}'); } catch (e) { }
    const inputs = [...root.querySelectorAll('[data-k]')];
    inputs.forEach(i => { i.value = saved[i.dataset.k] || ''; });
    const keep = () => { try { sessionStorage.setItem(SAVE, JSON.stringify({ ...Object.fromEntries(inputs.map(i => [i.dataset.k, i.value])), picks })); } catch (e) { } };
    const cnns = () => uniq(picks.flatMap(p => p.cnns));
    if (Array.isArray(saved.picks)) picks = saved.picks.filter(p => p && Array.isArray(p.cnns) && p.text);

    function changed(fromMap) {
      picksEl.hidden = !picks.length;
      picksEl.innerHTML = picks.map((p, i) => `<li><span>${esc(p.text)}</span><button type="button" data-x="${i}" aria-label="Remove ${esc(p.text)}">\u00d7</button></li>`).join('');
      $('.more').hidden = !cur;
      if (picks.length) $('.locerr').hidden = true;
      $('[role=status]').textContent = picks.length ? 'Picked: ' + picks.map(p => p.text).join('; ') : '';
      keep();
      if (!fromMap) map.set();
      const detail = { cnns: cnns(), places: picks.map(p => p.text) };
      host.dispatchEvent(new CustomEvent('cjf-pick', { detail, bubbles: true }));
      if (window.parent !== window) window.parent.postMessage({ type: 'bp-pick', ...detail }, '*');
    }
    // the menus' place: replaces the one they made before, until "Add another"
    function menuPick(p) {
      const i = cur ? picks.indexOf(cur) : -1;
      if (i >= 0) picks.splice(i, 1);
      cur = null;
      if (p) { const had = picks.find(x => x.cnns.join() === p.cnns.join()); if (had) cur = had; else { picks.push(p); cur = p; } }
      changed();
    }
    picksEl.addEventListener('click', e => {
      const b = e.target.closest('[data-x]'); if (!b) return;
      const [p] = picks.splice(+b.dataset.x, 1);
      if (p === cur) resetMenus();
      changed(); st.focus();
    });
    $('.more').addEventListener('click', () => { resetMenus(); $('.more').hidden = true; st.focus(); });

    /* ---- the menus ---- */
    const none = (sel, text) => { sel.innerHTML = `<option value="">${esc(text)}</option>`; sel.disabled = true; };
    function resetMenus() { cur = null; street = null; st.value = ''; none(from, 'Pick a street first'); none(to, 'Pick a cross street first'); }
    const opt = (v, text) => `<option value="${esc(v)}">${esc(text)}</option>`;
    function setStreet(name) {
      menuPick(null);
      street = name; st.value = P(name);
      from.innerHTML = opt('', 'Choose\u2026') + L.crossStreetsInOrder(name).map(n => opt(n, P(n))).join('');
      from.disabled = false; none(to, 'Pick a cross street first');
    }
    // after the first cross street: just the corner, the blocks that start there, then further along (one stretch)
    function fillTo() {
      const a = from.value; if (!a) { none(to, 'Pick a cross street first'); return; }
      const rows = L.crossStreetsFrom(street, a);
      const direct = new Set(L.segsTouching(street, a).map(s => s.f === a ? s.t : s.f));
      const ft = r => `${P(r.name)} (${Math.max(10, Math.round(r.meters * 3.28084 / 10) * 10).toLocaleString('en-US')} ft)`;
      const near = rows.filter(r => direct.has(r.name)), far = rows.filter(r => !direct.has(r.name));
      const corner = !isEnd(a) && L.intersectionOf(street, a).ints.length;
      const group = (label, html) => html ? `<optgroup label="${label}">${html}</optgroup>` : '';
      to.innerHTML = opt('', 'Choose\u2026') + group('Next cross street', near.map(r => opt('b:' + r.name, ft(r))).join(''))
        + group('Just the corner', corner ? opt('corner', `Only ${P(street)} & ${P(a)}`) : '') + group('Farther along', far.map(r => opt('b:' + r.name, ft(r))).join(''));
      to.disabled = false;
    }
    from.addEventListener('change', () => { menuPick(null); fillTo(); });
    to.addEventListener('change', () => {
      const a = from.value, v = to.value;
      if (!v) { menuPick(null); return; }
      if (v === 'corner') { const ints = L.intersectionOf(street, a).ints; menuPick({ cnns: ints.map(i => i.cnn), text: `${P(street)} & ${P(a)}` }); return; }
      const b = v.slice(2), segs = L.segsBetween(street, a, b);
      if (segs.length) menuPick({ cnns: segs.map(s => s.cnn), text: blockText(street, a, b, countBlocks(segs)) });
    });

    /* ---- street box ---- */
    let opts = [], at = -1;
    function options(q) {
      const m = q.match(/^\s*(\d{1,5})\s+(?!(?:st|nd|rd|th)\b)([a-z0-9'\u2019].*)$/i), out = [];
      if (m) for (const e of L.searchStreets(m[2], 4).items) {
        const r = L.segsAtAddress(e.name, +m[1]);
        if (r.exact) for (const s of r.segs.slice(0, 1)) out.push({ seg: s, text: `${+m[1]} ${e.pretty}`, sub: `the block from ${lower(P(s.f))} to ${lower(P(s.t))}` });
      }
      return [...out, ...L.searchStreets(q, 40).items.map(e => ({ street: e.name, text: e.pretty }))];
    }
    const close = () => { list.hidden = true; st.setAttribute('aria-expanded', 'false'); st.removeAttribute('aria-activedescendant'); at = -1; };
    async function open() {
      const q = st.value.trim();
      if (!q || (street && q === P(street))) { close(); return; }
      list.hidden = false; st.setAttribute('aria-expanded', 'true');
      if (!L) { list.innerHTML = '<li class="no">Loading streets\u2026</li>'; try { await load(); } catch (e) { fail(); close(); return; } if (st.value.trim() !== q) return; }
      opts = options(q); at = opts.length ? 0 : -1;
      list.innerHTML = opts.map((o, i) => `<li role="option" id="${id}o${i}" data-i="${i}">${esc(o.text)}${o.sub ? ` <small>${esc(o.sub)}</small>` : ''}</li>`).join('') || '<li class="no">No San Francisco street matches that</li>';
      mark();
    }
    function mark() {
      [...list.children].forEach((li, i) => li.setAttribute('aria-selected', i === at));
      if (at >= 0) { st.setAttribute('aria-activedescendant', id + 'o' + at); const li = list.children[at]; if (li.offsetTop < list.scrollTop || li.offsetTop + li.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = li.offsetTop - 40; }
    }
    function choose(i) {
      const o = opts[i]; if (!o) return;
      close();
      if (o.street) { setStreet(o.street); from.focus(); return; }
      const s = o.seg; setStreet(s.street); from.value = s.f; fillTo(); to.value = 'b:' + s.t;
      menuPick({ cnns: [s.cnn, ...s.partners.filter(c => L.eligible(L.item(c)))], text: blockText(s.street, s.f, s.t, 1) });
    }
    st.addEventListener('focus', () => { load().catch(fail); st.select(); });
    st.addEventListener('input', () => { if (street) { const v = st.value; menuPick(null); resetMenus(); st.value = v; } open(); });
    st.addEventListener('blur', () => setTimeout(() => { if (root.activeElement !== st) close(); }, 150));
    st.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (list.hidden) open(); else if (opts.length) { at = (at + (e.key === 'ArrowDown' ? 1 : -1) + opts.length) % opts.length; mark(); } }
      else if (e.key === 'Enter') { e.preventDefault(); if (!list.hidden) choose(at); }
      else if (e.key === 'Escape') close();
    });
    list.addEventListener('pointerdown', e => e.preventDefault());
    list.addEventListener('click', e => { const li = e.target.closest('[data-i]'); if (li) choose(+li.dataset.i); });
    const fail = () => { $('.loaderr').hidden = false; };

    /* ---- the map: optional, and the same list as the menus ---- */
    const map = (() => {
      const box = $('.map'), btn = $('.showmap'); let fr = null, ready = false, timer = 0;
      const post = () => { if (ready) fr.contentWindow.postMessage({ type: 'bp-set', cnns: cnns() }, new URL(MAP).origin); };
      function show() {
        if (fr) return;
        btn.hidden = true; box.hidden = false;
        box.innerHTML = '<p class="hint">Or click the blocks and corners on the map. Click one again to take it out.</p>';
        fr = document.createElement('iframe'); fr.title = 'Map of San Francisco streets'; fr.src = MAP + (cnns().length ? '#cnn=' + cnns().join(',') : '');
        box.appendChild(fr);
        // no word from the map after 25 s on screen: take it away; the menus are still there. Only time on screen
        // counts: browsers hold back an off-screen frame, so the map can't finish loading until it's scrolled to
        const gone = () => { if (!ready && fr) { box.hidden = true; fr.remove(); fr = null; } };
        new IntersectionObserver(es => { clearTimeout(timer); if (!ready && es.some(x => x.isIntersecting)) timer = setTimeout(gone, 25000); }).observe(fr);
      }
      addEventListener('message', async e => {
        if (!fr || e.source !== fr.contentWindow || !e.data) return;
        if (e.data.type === 'bp-ready') { ready = true; clearTimeout(timer); post(); return; }
        if (e.data.type !== 'bp-pick' || !ready) return;
        const now = new Set((e.data.cnns || []).map(Number)), had = cnns();
        if (now.size === had.length && had.every(c => now.has(c))) return;
        try { await load(); } catch (err) { return; }
        // keep places still whole, split the ones the map took a block out of, add the new ones
        const next = [], seen = new Set();
        for (const p of picks) { const left = p.cnns.filter(c => now.has(c)); left.forEach(c => seen.add(c)); if (left.length === p.cnns.length) next.push(p); else left.forEach(c => { const x = placeOf(c); if (x) next.push(x); }); }
        for (const c of now) if (!seen.has(c)) { const x = placeOf(c); if (x) next.push(x); }
        picks = next;
        if (cur && !picks.includes(cur)) resetMenus();
        changed(true);
      });
      btn.addEventListener('click', () => { show(); box.scrollIntoView({ block: 'start', behavior: 'smooth' }); });
      if (mapMode !== 'off') {
        btn.hidden = false;
        if (mapMode === 'on' && innerWidth > 700) {   // when it scrolls near, so the page itself loads fast
          const io = 'IntersectionObserver' in window && new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { io.disconnect(); show(); } }, { rootMargin: '300px' });
          if (io) io.observe($('.loc')); else show();
        }
      }
      return { set: post };
    })();

    /* ---- on to the form ---- */
    const val = k => { const i = inputs.find(x => x.dataset.k === k); return i ? i.value.trim() : ''; };
    function formUrl() {
      const u = new URL(F.url), put = (field, v) => { if (field && v) u.searchParams.set('prefill_' + field, v); };
      put(F.name, val('name')); put(F.org, val('org'));
      put(F.location, [...picks.map(p => p.text), val('details')].filter(Boolean).join(F.sep));
      put(F.cnns, cnns().join(';'));
      if (F.cnns) u.searchParams.set('hide_' + F.cnns, 'true');
      return u.href;
    }
    inputs.forEach(i => i.addEventListener('input', () => { keep(); const er = i.parentNode.querySelector('.err'); if (er) er.hidden = true; i.removeAttribute('aria-invalid'); if (i.dataset.k === 'details') $('.locerr').hidden = true; }));
    form.addEventListener('submit', e => {
      e.preventDefault(); if (F.only) return;
      let first = null;
      for (const k of ['name', 'org']) { const i = inputs.find(x => x.dataset.k === k), bad = !i.value.trim(); i.parentNode.querySelector('.err').hidden = !bad; if (bad) { i.setAttribute('aria-invalid', 'true'); first ||= i; } }
      const noPlace = !picks.length && !val('details'); $('.locerr').hidden = !noPlace; if (noPlace) first ||= st;
      if (first) { first.focus(); return; }
      keep();
      const url = formUrl();
      // out of any iframe: Airtable's form page can't be shown inside another page
      if (host.dataset.target === '_blank') window.open(url, '_blank', 'noopener'); else (window.top || window).location.href = url;
    });
    host.formUrl = formUrl;
    changed();
    if (window.parent !== window && 'ResizeObserver' in window) { let h0 = 0; new ResizeObserver(() => { const h = Math.ceil(document.documentElement.getBoundingClientRect().height); if (Math.abs(h - h0) > 4) { h0 = h; window.parent.postMessage({ type: 'cjf-height', height: h }, '*'); } }).observe(document.body); }
  }
  function CSS_COLOR(c) { return /^#[0-9a-f]{6}$/i.test(c); }
  function onColor(c) { const [r, g, b] = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); return r * .299 + g * .587 + b * .114 > 150 ? '#111' : '#fff'; }

  const scan = () => document.querySelectorAll('[data-start]').forEach(start);
  window.CJFStart = { scan, FORMS };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan); else scan();
  // Squarespace can swap pages without a reload: start any block that arrives later
  new MutationObserver(() => scan()).observe(document.documentElement, { childList: true, subtree: true });
})();
