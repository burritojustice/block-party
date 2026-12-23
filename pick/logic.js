// Made by scripts/build_pick_logic.mjs from index.html: don't edit here.
window.BPLogic = (() => {
const CONFIG = { PUBLIC_LAYERS: new Set([
    'STREETS', 'STREETS_TI', 'STREETS_HUNTERSP', 'STREETS_YBI', 'STREETS_PEDESTRI',
    'UPROW', 'PRIVATE', 'PARKS', 'PARKS_NPS_PRESIDIO', 'PARKS_NPS_FTMASON'
  ]), ALWAYS_SHOWN_LAYERS: new Set(['PARKS_NPS_PRESIDIO', 'PARKS_NPS_FTMASON']) };
const HOOD_SETS = [];
const WORDS = { deadEnd: 'Dead end', deadEndDir: 'Dead end ({dir})', midBlock: 'Mid-block' };
const t = (k, v = {}) => (WORDS[k] || k).replace(/\{(\w+)\}/g, (m, n) => v[n] ?? m);
const Logic = (() => {
  const SCALE = 1e5;
  const M_PER_DEG = 111320;
  const COS_LAT = Math.cos(37.76 * Math.PI / 180);

  /* ---- names ---- */
  const DIRS = { NORTH: 'north', SOUTH: 'south', EAST: 'east', WEST: 'west' };
  function prettyName(raw) {
    if (!raw) return '';
    const s = raw.trim();
    if (/^MID ?BLOCK$/i.test(s)) return t('midBlock');
    const end = s.match(/^END\b:?\s*(.*)$/i);
    if (end) {
      const rest = end[1].trim().toUpperCase();
      if (!rest) return t('deadEnd');
      if (DIRS[rest]) return t('deadEndDir', { dir: t(DIRS[rest]) });
      return t('deadEndDir', { dir: rest.toLowerCase().replace(/-/g, '\u2013') });
    }
    return s.split(/\s+/).map(prettyToken).join(' ');
  }
  const IRISH_O = { OFARRELL: "O'Farrell", OSHAUGHNESSY: "O'Shaughnessy", OREILLY: "O'Reilly", OLORAN: "O'Loran" };
  function prettyToken(tok) {
    if (IRISH_O[tok.toUpperCase()]) return IRISH_O[tok.toUpperCase()];
    const ord = tok.match(/^0*(\d+)(ST|ND|RD|TH)$/i);
    if (ord) return ord[1] + ord[2].toLowerCase();
    if (/\d/.test(tok)) return tok.toUpperCase();
    return tok.toLowerCase().split(/([-'])/).map(p => {
      if (p === '-' || p === "'") return p;
      if (/^mc./.test(p)) return 'Mc' + p[2].toUpperCase() + p.slice(3);
      return p.charAt(0).toUpperCase() + p.slice(1);
    }).join('').replace(/'S\b/g, "'s");
  }

  /* ---- search normalization ---- */
  const ONES = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth'];
  const TEENS = ['tenth', 'eleventh', 'twelfth', 'thirteenth', 'fourteenth', 'fifteenth', 'sixteenth', 'seventeenth', 'eighteenth', 'nineteenth'];
  const TENS_ORD = { 2: 'twentieth', 3: 'thirtieth', 4: 'fortieth' };
  const TENS = { 2: 'twenty', 3: 'thirty', 4: 'forty' };
  const ORD_WORDS = {};
  function suffix(n) { const m = n % 100; if (m >= 11 && m <= 13) return 'th'; return ({ 1: 'st', 2: 'nd', 3: 'rd' })[n % 10] || 'th'; }
  for (let n = 1; n <= 49; n++) {
    let w;
    if (n < 10) w = ONES[n];
    else if (n < 20) w = TEENS[n - 10];
    else if (n % 10 === 0) w = TENS_ORD[n / 10];
    else w = TENS[Math.floor(n / 10)] + ONES[n % 10];
    ORD_WORDS[w] = n + suffix(n);
  }
  function normTokens(s) {
    return (s || '').toLowerCase()
      .replace(/['\u2019.]/g, '')
      .replace(/(twenty|thirty|forty)[\s-]+/g, '$1')
      .split(/[^a-z0-9]+/).filter(Boolean)
      .map(tok => ORD_WORDS[tok] || tok.replace(/^0+(?=\d)/, ''));
  }
  const ALIASES = { st: ['saint'], mt: ['mount'], ft: ['fort'], av: ['ave'], pt: ['point'] };
  function tokenMatches(q, nt) {
    if (nt.startsWith(q)) return true;
    return (ALIASES[q] || []).some(a => nt === a);
  }
  // every query token must prefix-match a different name token
  function matchScore(query, entry) {
    const qt = normTokens(query);
    if (!qt.length) return -1;
    const used = new Set();
    for (const q of qt) {
      let hit = -1;
      for (let i = 0; i < entry.tokens.length; i++) {
        if (!used.has(i) && tokenMatches(q, entry.tokens[i])) { hit = i; break; }
      }
      if (hit < 0) return -1;
      used.add(hit);
    }
    const joined = qt.join(' ');
    if (entry.tokens.join(' ').startsWith(joined)) return 0;
    if (used.has(0)) return 1;
    return 2;
  }

  /* ---- geometry ---- */
  function decodeGeom(arr) {
    const out = [];
    let x = 0, y = 0;
    for (let i = 0; i < arr.length; i += 2) {
      if (i === 0) { x = arr[0]; y = arr[1]; } else { x += arr[i]; y += arr[i + 1]; }
      out.push([x / SCALE, y / SCALE]);
    }
    return out;
  }
  function meters(a, b) {
    const dx = (b[0] - a[0]) * M_PER_DEG * COS_LAT, dy = (b[1] - a[1]) * M_PER_DEG;
    return Math.hypot(dx, dy);
  }
  function lineLength(c) { let d = 0; for (let i = 1; i < c.length; i++) d += meters(c[i - 1], c[i]); return d; }
  function centroid(c) {
    let x = 0, y = 0; for (const p of c) { x += p[0]; y += p[1]; }
    return [x / c.length, y / c.length];
  }
  function compass(dx, dy) { // dx already scaled to meters
    if (Math.abs(dx) > Math.abs(dy)) return dx > 0 ? 'east' : 'west';
    return dy > 0 ? 'north' : 'south';
  }
  // which compass side is the "left" side of the segment (direction = first -> last point)
  function leftSide(c) {
    const a = c[0], b = c[c.length - 1];
    const dx = (b[0] - a[0]) * COS_LAT, dy = b[1] - a[1];
    return compass(-dy, dx);
  }
  const OPPOSITE = { north: 'south', south: 'north', east: 'west', west: 'east' };

  const NOT_DRIVABLE = new Set(['STREETS_PEDESTRI', 'PAPER', 'PAPER_FWYS', 'PAPER_WATER', 'PSEUDO']);
  /* ---- data model ---- */
  let DB = null;
  function load(raw) {
    if (raw.v !== 1) throw new Error('Unsupported data version ' + raw.v);
    const S = raw.strings;
    const F = Object.fromEntries(raw.seg_fields.map((f, i) => [f, i]));
    const segs = raw.segs.map(r => {
      const coords = decodeGeom(r[F.geom]);
      const layer = S[r[F.layer]];
      const flags = r[F.flags];
      return {
        cnn: r[F.cnn], street: S[r[F.streetname]],
        f: S[r[F.f_st]], t: S[r[F.t_st]],
        lf: [r[F.lf_fadd], r[F.lf_toadd]], rt: [r[F.rt_fadd], r[F.rt_toadd]],
        fn: r[F.f_node_cnn], tn: r[F.t_node_cnn],
        layer, active: !!(flags & 1), accepted: !!(flags & 2),
        nhood: S[r[F.nhood]], anhood: S[r[F.analysis_neighborhood]],
        // neighborhoods from each boundary set (build_data.py --areas); '' when the data doesn't have them
        hoods: Object.fromEntries(HOOD_SETS.map(([k]) => [k, F['hood_' + k] != null ? S[r[F['hood_' + k]]] : ''])),
        sup: r[F.supervisor_district] || '', zip: S[r[F.zip_code]],
        oneway: S[r[F.oneway]], classcode: r[F.classcode], dropped: S[r[F.date_dropped]],
        // precomputed by build_data.py --slopes (percent x10); null when the data doesn't have it
        slopeAvg: F.slope_avg != null && r[F.slope_avg] >= 0 ? r[F.slope_avg] / 10 : null,
        slopeMax: F.slope_max != null && r[F.slope_max] >= 0 ? r[F.slope_max] / 10 : null,
        coords, len: lineLength(coords),
        isPublic: !!(flags & 1) && CONFIG.PUBLIC_LAYERS.has(layer),
        // pedestrian paths and streets the city doesn't maintain (Presidio / Fort Mason roads excepted)
        isMinor: !CONFIG.ALWAYS_SHOWN_LAYERS.has(layer) && (layer === 'STREETS_PEDESTRI' || layer === 'PRIVATE' || !(flags & 2)),
        partners: [], dividedSide: '',
      };
    });
    const byCnn = new Map(segs.map(s => [s.cnn, s]));
    const byStreet = new Map();
    for (const s of segs) {
      if (!byStreet.has(s.street)) byStreet.set(s.street, []);
      byStreet.get(s.street).push(s);
    }
    // divided streets: two segments on the same street sharing the same pair of cross streets
    const pairKey = new Map();
    for (const s of segs) {
      const k = s.street + '|' + [s.f, s.t].sort().join('|');
      if (!pairKey.has(k)) pairKey.set(k, []);
      pairKey.get(k).push(s);
    }
    for (const group of pairKey.values()) {
      if (group.length < 2) continue;
      const cs = group.map(s => centroid(s.coords));
      const all = centroid(cs);
      group.forEach((s, i) => {
        s.partners = group.filter(o => o !== s).map(o => o.cnn);
        s.dividedSide = compass((cs[i][0] - all[0]) * COS_LAT, cs[i][1] - all[1]);
      });
    }
    const NF = Object.fromEntries(raw.node_fields.map((f, i) => [f, i]));
    const nodes = new Map(raw.nodes.map(n => [n[NF.cnn], {
      cnn: n[NF.cnn], x: n[NF.x] / SCALE, y: n[NF.y] / SCALE, streets: n[NF.streets].map(i => S[i])
    }]));
    // Some streets come with no corner ids (0 at both ends: new Presidio and Treasure Island streets, a few
    // others). 0 isn't a corner: left alone it joins all of them at one point. Each such end takes the real
    // corner within 15 m, else one made here at that point, shared by ends within 2 m of it (v100).
    nodes.delete(0);
    {
      const KXn = 111320 * COS_LAT, KYn = 110540, cell = 0.0005, real = new Map(), made = new Map();
      const key = (x, y) => Math.floor(x / cell) + ',' + Math.floor(y / cell);
      const put = (g, n) => { const k = key(n.x, n.y); if (!g.has(k)) g.set(k, []); g.get(k).push(n); };
      for (const n of nodes.values()) put(real, n);
      let next = 900000000;
      const near = (g, [x, y], m, not) => { let best = null, bd = m; const gx = Math.floor(x / cell), gy = Math.floor(y / cell);
        for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const n of g.get((gx + i) + ',' + (gy + j)) || []) {
          if (n.cnn === not) continue;
          const d = Math.hypot((n.x - x) * KXn, (n.y - y) * KYn); if (d < bd) { bd = d; best = n; } }
        return best; };
      for (const s of segs) for (const [end, i, other] of [['fn', 0, 'tn'], ['tn', s.coords.length - 1, 'fn']]) {
        if (s[end]) continue;
        const p = s.coords[i]; let n = near(real, p, 15, s[other]) || near(made, p, 2, s[other]);
        if (!n) { n = { cnn: next++, x: p[0], y: p[1], streets: [] }; nodes.set(n.cnn, n); put(made, n); }
        s[end] = n.cnn; if (!n.streets.includes(s.street)) n.streets.push(s.street);
      }
    }
    const segsAtNode = new Map();
    for (const s of segs) for (const n of [s.fn, s.tn]) {
      if (!segsAtNode.has(n)) segsAtNode.set(n, []);
      segsAtNode.get(n).push(s);
    }
    // Dead ends: an end where no other drivable street meets this one. Paper streets (unbuilt or stair
    // sections, like 20th St past Noe) and pedestrian paths don't count as a way through.
    const drivable = s => s.active && !NOT_DRIVABLE.has(s.layer);
    for (const s of segs) {
      s.deadAt = '';
      if (!drivable(s)) continue;
      const open = n => (segsAtNode.get(n) || []).some(o => o !== s && drivable(o));
      const f = !open(s.fn), tEnd = !open(s.tn);
      s.deadAt = f && tEnd ? 'both' : f ? 'from' : tEnd ? 'to' : '';
    }
    // Some blocks touch another street with no intersection between them in the city data, like
    // Comerford St, which runs from Church to Sanchez but shares no corner with either. An end within
    // TOUCH_M of another drivable street's line counts as open. Freeways and ramps don't count, since
    // they pass over or under streets.
    {
      const TOUCH_M = 1.5, CELL = 50, KX = 111320 * Math.cos(37.76 * Math.PI / 180), KY = 110540;
      const grid = new Map(), k = (i, j) => i * 100000 + j;
      const fwy = s => s.layer === 'FREEWAYS' || s.classcode === 1 || s.classcode === 6;
      for (const s of segs) {
        if (!drivable(s) || fwy(s)) continue;
        for (let n = 1; n < s.coords.length; n++) {
          const a = s.coords[n - 1], b = s.coords[n];
          const ax = a[0] * KX, ay = a[1] * KY, bx = b[0] * KX, by = b[1] * KY;
          for (let i = Math.floor(Math.min(ax, bx) / CELL); i <= Math.floor(Math.max(ax, bx) / CELL); i++)
            for (let j = Math.floor(Math.min(ay, by) / CELL); j <= Math.floor(Math.max(ay, by) / CELL); j++) {
              if (!grid.has(k(i, j))) grid.set(k(i, j), []);
              grid.get(k(i, j)).push([ax, ay, bx, by, s]);
            }
        }
      }
      const touches = (c, self) => {
        const x = c[0] * KX, y = c[1] * KY, ci = Math.floor(x / CELL), cj = Math.floor(y / CELL);
        for (let i = ci - 1; i <= ci + 1; i++) for (let j = cj - 1; j <= cj + 1; j++)
          for (const [ax, ay, bx, by, o] of grid.get(k(i, j)) || []) {
            if (o === self) continue;
            const vx = bx - ax, vy = by - ay, L2 = vx * vx + vy * vy || 1;
            const u = Math.max(0, Math.min(1, ((x - ax) * vx + (y - ay) * vy) / L2));
            if (Math.hypot(ax + u * vx - x, ay + u * vy - y) <= TOUCH_M) return o;
          }
        return null;
      };
      // the city names these ends "START: 1-99 BLOCK" / "END: ..."; use the street they touch instead
      const placeholder = name => /^(START|END)\b/i.test(name);
      for (const s of segs) {
        if (!s.deadAt) continue;
        const a = s.coords[0], b = s.coords[s.coords.length - 1];
        // which drawn end is the "from" end: the one nearer the from-intersection
        const fn = nodes.get(s.fn);
        const fromPt = !fn || Math.hypot(a[0] - fn.x, a[1] - fn.y) <= Math.hypot(b[0] - fn.x, b[1] - fn.y) ? a : b;
        const toPt = fromPt === a ? b : a;
        let f = s.deadAt === 'from' || s.deadAt === 'both', tEnd = s.deadAt === 'to' || s.deadAt === 'both';
        const fo = f && touches(fromPt, s), to = tEnd && touches(toPt, s);
        if (fo) { f = false; if (placeholder(s.f) && fo.street !== s.street) s.f = fo.street; }
        if (to) { tEnd = false; if (placeholder(s.t) && to.street !== s.street) s.t = to.street; }
        s.deadAt = f && tEnd ? 'both' : f ? 'from' : tEnd ? 'to' : '';
      }
    }
    // One-way: F = traffic runs from the "from" street to the "to" street, T = the reverse.
    // owAlong: 1 if traffic runs the way the line is drawn, -1 if against it.
    for (const s of segs) {
      s.owAlong = 0; s.owDir = '';
      if (s.oneway !== 'F' && s.oneway !== 'T') continue;
      const fn = nodes.get(s.fn), a = s.coords[0], b = s.coords[s.coords.length - 1];
      const drawnFromF = !fn || Math.hypot(a[0] - fn.x, a[1] - fn.y) <= Math.hypot(b[0] - fn.x, b[1] - fn.y);
      s.owAlong = (s.oneway === 'F') === drawnFromF ? 1 : -1;
      const [p, q] = s.owAlong === 1 ? [a, b] : [b, a];
      s.owDir = compass((q[0] - p[0]) * COS_LAT, q[1] - p[1]);
    }
    DB = { segs, byCnn, byStreet, nodes, segsAtNode, dataAsOf: raw.data_as_of, searchAll: false, includeMinor: true, index: [],
           hasSlopes: segs.some(s => s.slopeAvg != null) };
    rebuildIndex();
    return DB;
  }
  const eligible = s => DB.searchAll || (s.isPublic && (DB.includeMinor || !s.isMinor));
  /* ---- quiet streets ---- */
  // show any of these\u2026
  const QUIET_SHOW = {
    dead: s => !!s.deadAt,
    ped: s => s.layer === 'STREETS_PEDESTRI',
    unmaint: s => !s.accepted,
    alley: s => /\b(ALY|ALLEY)$/i.test(s.street || ''),   // named as an alley (SF's suffix is ALY)
  };
  // \u2026then narrow them down (all that are on must pass)
  const QUIET_NARROW = {
    res: s => s.classcode === 5 || s.classcode === 0,     // leaves out collectors, arterials, major streets, freeways, ramps
    flat: s => s.slopeAvg != null && Math.max(s.slopeAvg, 0.8 * s.slopeMax) < 10,
  };
  function quietMatch(s, on) {
    if (!s.isPublic) return false;
    const show = on.filter(k => QUIET_SHOW[k]), narrow = on.filter(k => QUIET_NARROW[k]);
    if (!show.length) return false;
    return show.some(k => QUIET_SHOW[k](s)) && narrow.every(k => QUIET_NARROW[k](s));
  }
  /* ---- intersection shapes: how many streets meet, and how far off square they cross ---- */
  // the legs that count: built, drivable, public streets (not freeways or ramps)
  const legOk = s => s.active && s.isPublic && !NOT_DRIVABLE.has(s.layer) && s.layer !== 'FREEWAYS' && s.classcode !== 1 && s.classcode !== 6;
  // a leg's direction: from the corner to the block's other end, so the curve where a street splits around an
  // island (the "sausage" ends of divided streets) doesn't set the angle
  function legBearing(s, n) {
    const a = s.coords[0], b = s.coords[s.coords.length - 1];
    const [p, q] = Math.hypot(a[0] - n.x, a[1] - n.y) <= Math.hypot(b[0] - n.x, b[1] - n.y) ? [a, b] : [b, a];
    return (Math.atan2((q[0] - p[0]) * COS_LAT, q[1] - p[1]) * 180 / Math.PI + 360) % 360;
  }
  let shapes = null;
  function nodeShapes() {
    if (shapes) return shapes;
    shapes = new Map();
    for (const [cnn, list] of DB.segsAtNode) {
      const n = cnn && DB.nodes.get(cnn); if (!n) continue;
      const legs = list.filter(legOk).map(s => ({ s, b: legBearing(s, n) }));
      if (legs.length < 3) continue;
      const names = new Set(legs.map(l => l.s.street));
      if (names.size < 2) continue;
      // the sharpest corner: the smallest angle between legs of two different streets (as you'd see it standing there)
      let corner = 180, pair = null;
      for (let i = 0; i < legs.length; i++) for (let j = i + 1; j < legs.length; j++) {
        if (legs[i].s.street === legs[j].s.street) continue;
        const d = Math.abs(legs[i].b - legs[j].b) % 360, a = Math.min(d, 360 - d);
        if (a < corner) { corner = a; pair = [i, j]; }
      }
      shapes.set(cnn, { legs: legs.length, streets: names.size, corner: Math.round(corner), off: Math.max(0, Math.round(90 - Math.min(corner, 180 - corner))),
        res: legs.every(l => l.s.classcode === 5 || l.s.classcode === 0), bs: legs.map(l => l.b), names: legs.map(l => l.s.street), pair });
    }
    return shapes;
  }
  // intersections that match the corner filters that are on (tee: three streets meet; skew: a corner sharper than `angle`\u00b0)
  function cornerMatches(on, angle) {
    const tee = on.includes('tee'), skew = on.includes('skew'), res = on.includes('res');
    if (!tee && !skew) return [];
    const out = [];
    for (const [cnn, sh] of nodeShapes()) {
      if (res && !sh.res) continue;
      if ((tee && sh.legs === 3) || (skew && sh.corner < angle)) out.push(cnn);
    }
    return out;
  }
  function setSearchAll(v) { DB.searchAll = v; rebuildIndex(); }
  function setIncludeMinor(v) { DB.includeMinor = v; rebuildIndex(); }
  function rebuildIndex() {
    DB.index = [];
    for (const [name, list] of DB.byStreet) {
      const n = list.filter(eligible).length;
      if (!n) continue;
      const pretty = prettyName(name);
      // O'Farrell also matches "o far"
      const extra = /'/.test(pretty) ? normTokens(pretty.replace(/'/g, ' ')) : [];
      DB.index.push({ name, pretty, tokens: [...normTokens(pretty), ...extra], count: n });
    }
    DB.index.sort((a, b) => a.pretty.localeCompare(b.pretty, 'en', { numeric: true }));
  }
  function searchStreets(q, limit = 60) {
    const hits = [];
    const q2 = q.replace(/\bo\s+(?=\w)/gi, 'o'); // "o far" -> "ofar"
    for (const e of DB.index) {
      const sc = Math.max(matchScore(q, e), q2 !== q ? matchScore(q2, e) : -1);
      if (sc >= 0) hits.push([sc, e]);
    }
    hits.sort((a, b) => a[0] - b[0] || a[1].tokens.length - b[1].tokens.length || a[1].pretty.localeCompare(b[1].pretty, 'en', { numeric: true }));
    return { total: hits.length, items: hits.slice(0, limit).map(h => h[1]) };
  }
  function resolveStreet(q) { const r = searchStreets(q, 1); return r.items[0] ? r.items[0].name : null; }
  function streetSegs(name) { return (DB.byStreet.get(name) || []).filter(eligible); }

  /* ---- graph along one street ---- */
  function dijkstra(segs, sources) {
    const adj = new Map();
    const add = (a, b, w) => { if (!adj.has(a)) adj.set(a, []); adj.get(a).push([b, w]); };
    for (const s of segs) { add(s.fn, s.tn, s.len); add(s.tn, s.fn, s.len); }
    const dist = new Map();
    const queue = [];
    for (const n of sources) { dist.set(n, 0); queue.push([0, n]); }
    while (queue.length) {
      let bi = 0;
      for (let i = 1; i < queue.length; i++) if (queue[i][0] < queue[bi][0]) bi = i;
      const [d, n] = queue.splice(bi, 1)[0];
      if (d > dist.get(n)) continue;
      for (const [m, w] of adj.get(n) || []) {
        const nd = d + w;
        if (nd < (dist.has(m) ? dist.get(m) : Infinity)) { dist.set(m, nd); queue.push([nd, m]); }
      }
    }
    return dist;
  }
  // Every street that meets these segments, with the intersection nodes where it does. A segment's
  // f_st/t_st names only one street per end, so we also look at the other streets' segments at each node
  // (e.g. Mullen Ave meets Montcalm St at the Brewster St node).
  function crossNamesWithNodes(segs) {
    const m = new Map();
    const add = (name, node) => { if (!name) return; if (!m.has(name)) m.set(name, new Set()); m.get(name).add(node); };
    const own = new Set(segs.map(s => s.street));
    for (const s of segs) {
      add(s.f, s.fn); add(s.t, s.tn);
      for (const n of [s.fn, s.tn]) for (const o of DB.segsAtNode.get(n) || [])
        if (!own.has(o.street) && eligible(o)) add(o.street, n);
    }
    return m;
  }
  function crossNodes(segs, name) { return crossNamesWithNodes(segs).get(name) || new Set(); }
  const minAddr = s => Math.min(...[...s.lf, ...s.rt].filter(n => n > 0), Infinity);
  // cross streets in order along the street
  function crossStreetsInOrder(street) {
    const segs = streetSegs(street);
    if (!segs.length) return [];
    const start = [...segs].sort((a, b) => minAddr(a) - minAddr(b) || a.cnn - b.cnn)[0];
    // start from whichever end of the first segment has the lower address
    const startNode = start.lf[0] <= start.lf[1] ? start.fn : start.tn;
    const dist = dijkstra(segs, [startNode]);
    const names = crossNamesWithNodes(segs);
    const rows = [];
    let fallback = 1e9;
    for (const [name, nodes] of names) {
      let d = Infinity;
      for (const n of nodes) if (dist.has(n)) d = Math.min(d, dist.get(n));
      rows.push({ name, d: isFinite(d) ? d : fallback++ });
    }
    rows.sort((a, b) => a.d - b.d);
    return rows.map(r => r.name);
  }
  // other cross streets reachable from `from`, nearest first, with distance in meters
  function crossStreetsFrom(street, from) {
    const segs = streetSegs(street);
    const dist = dijkstra(segs, crossNodes(segs, from));
    const rows = [];
    for (const [name, nodes] of crossNamesWithNodes(segs)) {
      if (name === from) continue;
      let d = Infinity;
      for (const n of nodes) if (dist.has(n)) d = Math.min(d, dist.get(n));
      if (isFinite(d) && d > 0) rows.push({ name, meters: d });
    }
    rows.sort((a, b) => a.meters - b.meters);
    return rows;
  }
  function segsTouching(street, cross) {
    return streetSegs(street).filter(s => s.f === cross || s.t === cross);
  }
  // every segment on a near-shortest route between two cross streets
  // (catches both halves of divided streets and alley-split blocks)
  function segsBetween(street, a, b) {
    const segs = streetSegs(street);
    const A = crossNodes(segs, a), B = crossNodes(segs, b);
    const dA = dijkstra(segs, A), dB = dijkstra(segs, B);
    let D = Infinity;
    for (const n of B) if (dA.has(n)) D = Math.min(D, dA.get(n));
    if (!isFinite(D)) return [];
    // slack for the other half of a divided street or a block split by an alley; a fixed
    // amount, not a share of D, or long ranges pick up blocks past both ends (v99)
    const tol = D + Math.min(D * 0.1, 40) + 25;
    const END_M = 20;   // no corner of a counted block is further than this past either end
    const g = (m, n) => (m.has(n) ? m.get(n) : Infinity);
    return segs.filter(s => {
      const via = Math.min(g(dA, s.fn) + s.len + g(dB, s.tn), g(dA, s.tn) + s.len + g(dB, s.fn));
      if (via > tol) return false;
      return Math.max(g(dA, s.fn), g(dA, s.tn)) <= D + END_M && Math.max(g(dB, s.fn), g(dB, s.tn)) <= D + END_M;
    });
  }

  /* ---- addresses ---- */
  const inRange = (n, [a, b]) => a > 0 && b > 0 && n >= Math.min(a, b) && n <= Math.max(a, b) && (a % 2 === n % 2 || b % 2 === n % 2);
  function segsAtAddress(street, num) {
    const segs = streetSegs(street);
    const exact = segs.filter(s => inRange(num, s.lf) || inRange(num, s.rt));
    if (exact.length) return { exact: true, segs: exact };
    const gap = s => Math.min(...[s.lf, s.rt].filter(r => r[0] > 0 || r[1] > 0)
      .map(([a, b]) => num < Math.min(a, b) ? Math.min(a, b) - num : num > Math.max(a, b) ? num - Math.max(a, b) : 0), Infinity);
    const near = segs.filter(s => isFinite(gap(s))).sort((x, y) => gap(x) - gap(y)).slice(0, 2);
    return { exact: false, segs: near };
  }
  // describe the two sides: [{parity, from, to, side}]
  function addressSides(s) {
    const left = leftSide(s.coords);
    const out = [];
    for (const [range, side] of [[s.lf, left], [s.rt, OPPOSITE[left]]]) {
      const [a, b] = range;
      if (!a && !b) continue;
      const lo = Math.min(a, b), hi = Math.max(a, b);
      out.push({ parity: (lo || hi) % 2 ? 'odd' : 'even', from: lo, to: hi, side });
    }
    return out;
  }

  /* ---- intersections (for #street=a,b) ---- */
  function intersectionNodes(a, b) {
    const nodes = crossNodes(streetSegs(a), b);
    return [...nodes].map(n => DB.nodes.get(n)).filter(Boolean);
  }
  /* ---- intersections as selectable items (their CNN is the node CNN) ---- */
  function intItem(cnn, primary) {
    const n = DB.nodes.get(cnn);
    if (!n) return null;
    const segs = (DB.segsAtNode.get(cnn) || []);
    const streets = [...new Set([...segs.map(s => s.street), ...n.streets])].filter(Boolean);
    if (primary && streets.includes(primary)) streets.sort((a, b) => (b === primary) - (a === primary));
    const uniq = k => [...new Set(segs.map(s => s[k]).filter(Boolean))];
    return {
      kind: 'int', cnn, x: n.x, y: n.y, coords: [[n.x, n.y]], len: 0,
      street: streets[0] || '', streets,
      sup: uniq('sup').join(', '), zip: uniq('zip').join(', '), nhood: uniq('nhood').join(', '), anhood: uniq('anhood').join(', '),
      hoods: Object.fromEntries(HOOD_SETS.map(([k]) => [k, [...new Set(segs.flatMap(s => (s.hoods[k] || '').split('; ')).filter(Boolean))].join('; ')])),
      active: true, accepted: true, layer: 'INTERSECTION', partners: [], dividedSide: '', isPublic: true,
    };
  }
  // the intersection(s) where street meets cross, plus the blocks leading into them
  function intersectionOf(street, cross) {
    const nodes = [...crossNodes(streetSegs(street), cross)];
    const ints = nodes.map(n => intItem(n, street)).filter(Boolean);
    if (ints.length > 1) {   // meets more than once: tag each by its side
      const cx = ints.reduce((a, i) => a + i.x, 0) / ints.length, cy = ints.reduce((a, i) => a + i.y, 0) / ints.length;
      ints.forEach(i => { i.side = compass((i.x - cx) * COS_LAT, i.y - cy); });
    }
    const legs = new Map();
    for (const n of nodes) for (const s of DB.segsAtNode.get(n) || []) if (eligible(s)) legs.set(s.cnn, s);
    return { ints, legs: [...legs.values()] };
  }
  // direction of a block from an intersection
  function legDirection(s, int) {
    const far = s.fn === int.cnn ? s.coords[s.coords.length - 1] : s.coords[0];
    return compass((far[0] - int.x) * COS_LAT, far[1] - int.y);
  }
  function item(cnn) {
    return DB.byCnn.get(cnn) || (DB.nodes.has(cnn) ? intItem(cnn) : null);
  }
  function segsAroundNodes(nodes, streets) {
    const set = new Map();
    for (const n of nodes) for (const s of DB.segsAtNode.get(n.cnn) || [])
      if (streets.includes(s.street) && eligible(s)) set.set(s.cnn, s);
    return [...set.values()];
  }
  // cross streets drawn for context: the block of each other street that meets the result's endpoints
  function contextSegs(resultSegs) {
    const inResult = new Set(resultSegs.map(s => s.cnn));
    const streetsInResult = new Set(resultSegs.map(s => s.street));
    const nodes = new Set(resultSegs.flatMap(s => [s.fn, s.tn]));
    const out = new Map();
    for (const n of nodes) for (const s of DB.segsAtNode.get(n) || []) {
      if (inResult.has(s.cnn) || streetsInResult.has(s.street) || !eligible(s)) continue;
      out.set(s.cnn, s);
    }
    return [...out.values()];
  }

  return {
    quietMatch, QUIET_SHOW, QUIET_NARROW, nodeShapes, cornerMatches,
    load, prettyName, normTokens, searchStreets, resolveStreet, setSearchAll, setIncludeMinor, streetSegs,
    crossStreetsInOrder, crossStreetsFrom, segsTouching, segsBetween, segsAtAddress, addressSides,
    intersectionNodes, segsAroundNodes, contextSegs, eligible: s => eligible(s),
    intItem, intersectionOf, legDirection, item, crossNamesWithNodes: segs => crossNamesWithNodes(segs),
    get db() { return DB; },
  };
})();

return Logic;
})();
