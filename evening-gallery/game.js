'use strict';
{
const ES = window.EVENINGS, Street = window.Street, Music = window.Music || null;
const cv = document.getElementById('view'), ctx = cv.getContext('2d');
const twins = document.getElementById('twins'), sayBox = document.getElementById('say');
const TAU = Math.PI * 2;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;

const FEEL = {
  view: 1.7,
  settle: .95,
  drift: 1.5,
  linger: .45,
  dusk: 2.1,
  dark: .7,
  room: .34,
  near: .085,
  help: 3,
  zoomMax: 3.4,
};
const STREETS = { quiet: 'Calm', medium: 'Lively', full: 'Busy' };
const LEVELS = {
  quiet: { name: 'Quiet', pieces: 3, words: 'quiet', joins: 3, say: 'Quiet: three things to put back.' },
  medium: { name: 'Medium', pieces: 5, words: 'tray', joins: 4, say: 'Medium: five things to put back.' },
  full: { name: 'Full', pieces: 7, words: 'none', lines: true, joins: 4, say: 'Full: seven things to put back, and the poem’s lines will change places.' },
};
const C = { wall: [92, 52, 66], night: [24, 13, 23], cream: '#f8ead0', soft: '#dcc3b4', ochre: '#edb74f', ochreD: '#b98427', ink: '#2b1520', frame: [240, 232, 214] };

const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t;
const ease = t => { t = clamp(t, 0, 1); return t * t * t * (t * (t * 6 - 15) + 10) };
const ramp = (t, a, b) => ease((t - a) / (b - a));
const mix = (a, b, t, o = 1) => `rgba(${a.map((v, i) => Math.round(lerp(v, b[i], clamp(t, 0, 1)))).join()},${o})`;
const font = (s, w = 400, it = '') => { ctx.font = `${it ? 'italic ' : ''}${w} ${s}px Alegreya, Georgia, 'Times New Roman', serif` };
const rr = (x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, Math.max(0, Math.min(r, w / 2, h / 2))) };
const text = (t, x, y, s, c, al = 'center', w = 400, it = '') => { font(s, w, it); ctx.fillStyle = c; ctx.textAlign = al; ctx.textBaseline = 'alphabetic'; ctx.fillText(t, x, y + s * .3) };
function wrapped(t, w, s, wt) {
  font(s, wt); const out = [''];
  for (const word of t.split(' ')) { const l = out[out.length - 1], n = l ? l + ' ' + word : word; if (ctx.measureText(n).width > w && l) out.push(word); else out[out.length - 1] = n }
  return out;
}

let cur = 0, E, ART, N, LINES, WORDS, MOVERS, JOINS, FIRST, pieces, staying, slots, images = {};
const plain = i => LINES[i].pre + LINES[i].word + LINES[i].post;
function setup(i, level) {
  cur = i; E = ES[i]; ART = E.art; const lv = LEVELS[level] || LEVELS.medium; S.level = LEVELS[level] ? level : 'medium'; const loose = lv.lines ? [] : E.poem[lv.words] || E.poem.tray;
  LINES = E.poem.verses.flatMap((v, vi) => v.map(raw => { const m = raw.match(/^(.*)\[(.+)\](.*)$/); return m && loose.includes(m[2]) ? { v: vi, pre: m[1], word: m[2], post: m[3] } : { v: vi, pre: raw.replace(/[[\]]/g, ''), word: '', post: '' } }));
  WORDS = loose.map(w => ({ w, line: LINES.findIndex(l => l.word === w), key: 'tray', miss: 0, fill: 0, warm: 0 }));
  MOVERS = lv.lines ? E.poem.loose.map(i => ({ i, pos: i, key: i, miss: 0, glow: 0, isLine: true })) : []; mixUp();
  const all = E.pieces.map((p, k) => ({ ...p, i: k, key: 'wall', miss: 0, glow: 0 })); N = Math.min(lv.pieces, all.length); pieces = all.slice(0, N); staying = all.slice(N); slots = [...new Set([...(E.slots || []), ...all.map(p => p.i)])].filter(k => k < N);
  JOINS = lv.joins < E.joins.length ? E.joins.filter((q, k) => k !== (E.hard ?? 0)) : [...E.joins]; JOINS = JOINS.map(q => ({ ...q })); FIRST = Math.max(0, JOINS.findIndex(q => q.line === E.joins[E.firstJoin || 0].line));
  images = E.im = E.im || {}; fit = {}; sel = FIRST; spot = spark = picked = null; peek = false; dusk = null;
}
function mixUp(order) {
  const l = MOVERS.map(o => o.i); if (!l.length) return; let q = Array.isArray(order) && order.length === l.length && [...order].sort((a, b) => a - b).join() === l.join() ? order : null;
  while (!q) { const t = [...l]; for (let i = t.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [t[i], t[j]] = [t[j], t[i]] } if (t.every((v, i) => v !== l[i])) q = t }
  MOVERS.forEach((o, i) => Object.assign(o, { pos: q[i], key: q[i], m: null, drag: null, miss: 0 }));
}
const settled = o => o.pos === o.i && !o.m, mover = i => MOVERS.find(o => o.i === i), readDone = () => MOVERS.length ? MOVERS.every(o => o.pos === o.i) : S.words.length === WORDS.length;
const GAP = 3.1;

const SAVE = 'evening-gallery/v2', OLD = 'evening-gallery/bedroom-1/v1';
const S = { stage: 'look', placed: [], words: [], joined: [], done: false, level: 'medium' };
const BOOK = {};
let sound = true, airs = true, town = 'medium', level = 'quiet', chosen = false, intro = null, walked = 0, fit = {}, small0 = null;
let W = 390, H = 700, dpr = 1, now = 0, L = {}, ready = false, failed = false, dirty = true;
let light = 1, view = 'street', from = 'street', vt = 1, peek = false, full = 1, dusk = null, picked = null, press = null, kbd = false;
let hits = [], msg = '', oldMsg = '', msgT = 1, spot = null, spark = null, sel = 0, restT = 0;
const Z = { k: 1, x: .5, y: .5, tk: 1, tx: .5, ty: .5, vx: 0, vy: 0 };


function layout() {
  const land = W > H * 1.05 && W >= 540, asp = ART.aspect, M = clamp(W * .045, 14, 40), fr = clamp(Math.min(W, H) * .022, 7, 15);
  const cr = { h: H < 430 ? 36 : 44 }; cr.y = H < 430 ? 6 : 8; let P, panel;
  if (land) {
    const ph = Math.min(H - 2 * fr - 64, 760, (Math.min(W, 1500) * .58 - M) / asp), pw = ph * asp, gap = clamp(W * .03, 22, 48), pan = Math.min(460, W - M * 2 - pw - 2 * fr - gap);
    const x0 = (W - (pw + 2 * fr + gap + pan)) / 2 + fr, tall = Math.min(H - 28, 560);
    P = { x: x0, y: (H - ph) / 2 + 9, w: pw, h: ph };
    panel = { x: x0 + pw + fr + gap, y: Math.max(cr.y + cr.h + 6, (H - tall) / 2), w: pan }; panel.b = Math.min(H - 14, panel.y + tall);
  } else {
    const pw = Math.min(W - 2 * M - 2 * fr, H * .46 * asp, 820), ph = pw / asp, free = H - ph - 2 * fr - 326, y = fr + clamp(free * .5, cr.y + cr.h + 5, 130);
    P = { x: (W - pw) / 2, y, w: pw, h: ph };
    const w = Math.min(W - 2 * M, 560); panel = { x: (W - w) / 2, y: y + ph + fr + 12, w, b: Math.min(H - 14, y + ph + fr + 12 + 440) };
  }
  const small = H < 600 && !land, fsMsg = clamp(Math.min(panel.w * .06, H * .034), 18, 24), msgH = fsMsg * 2.5;
  const btn = { h: clamp(H * .075, 46, 56), fs: clamp(H * .03, 19, 22) }; btn.y = (land || W > 540 ? panel.b : H - 14) - btn.h;
  const body = { y: panel.y + msgH + 4, b: btn.y - 12 };
  L = { land, P, fr, panel, fsMsg, msgH, btn, body, small, M, cr };

  const lh = Math.min(body.b - body.y - 12, land ? 215 : 150);
  L.ledge = { y: body.y + lh + (land ? (body.b - body.y - lh) * .3 : 0), h: lh - 12 }; { const b = L.ledge, r = L.P, all = body.b - body.y, two = N > 5 && all > 158 && panel.w < 480; if (two) { b.h = Math.min(land ? 124 : 98, all / 2 - 14); b.y = body.y + b.h * 2 + 22 + (land ? Math.max(0, all - b.h * 2 - 28) * .4 : 0) }
    b.rows = two ? [b.y - b.h - 18, b.y] : [b.y]; b.at = []; b.rows.forEach((y, k) => {
      const l = two ? slots.filter((_, j) => (j < Math.ceil(N / 2)) === !k) : slots, full = l.map(i => { const p = pieces[i]; return Math.max(34, p.w * r.w * Math.min(3, b.h / (p.h * r.h)) * (p.shelf || 1) + 10) }), room = panel.w; let lo = 0, hi = room; for (let i = 0; i < 24; i++) { const c = (lo + hi) / 2; if (full.reduce((a, w) => a + Math.min(w, c), 0) > room) hi = c; else lo = c }
      const ws = full.map(w => Math.min(w, lo)), left = (room - ws.reduce((a, w) => a + w, 0)) / l.length; let x = panel.x; l.forEach((i, j) => { const w = ws[j] + left; b.at[i] = { x, w, y }; x += w }) }) }

  const wide = Math.max(...LINES.map((l, i) => { font(100); const f = ctx.measureText(plain(i)).width; return l.word ? Math.max(f, ctx.measureText(l.pre + l.post).width + GAP * 100) : f })) / 100;
  font(28, 500); const low = H <= 610 || !land && ctx.measureText(E.poem.title).width > W - M * .7 - 3.3 * cr.h, ry = low ? cr.y + cr.h + 4 : 16;
  L.read = block(land ? { x: M, y: 14, w: P.w + P.x + fr - M, h: H - 28, title: H > 480 } : { x: M * .7, y: ry, w: W - M * 1.4, h: H - ry - ((MOVERS.length ? fsMsg * 2.5 + 8 : fsMsg * 1.6 + 118) + btn.h + 34), title: H > 610 }, wide, 27);
  const rw = land ? panel.w : W - M * 2, units = LINES.length * 1.42 + (E.poem.verses.length - 1) * (E.poem.gap || .62) + 2.75, rfs = Math.min(rw / wide, clamp(W * (H > 760 ? .053 : .046), 14.5, 22), land ? (H - 146) / units : Math.max((H - 130 - btn.h - Math.min(P.h, H * .3)) / units, Math.min(15.5, (H - 130 - btn.h - H * .19) / units)));
  L.rest = block({ x: land ? panel.x : M, y: 0, w: rw, h: 1e4, title: true }, wide, rfs);
  if (land) { const y = Math.max(cr.y + cr.h + 4, (H - L.rest.h - 72) / 2); shift(L.rest, y); L.restP = P; L.restBtn = y + L.rest.h + 16 }
  else {
    const rh = L.rest.h, top = cr.y + cr.h + 4, ph = Math.min(P.h, H - rh - btn.h - 2 * fr - 48 - top), pw = ph * asp, extra = Math.max(0, H - (top + 2 * fr + ph + 20 + rh + 14 + btn.h + 14)), y = top + fr + extra * (W > 540 ? .35 : .45);
    L.restP = { x: (W - pw) / 2, y, w: pw, h: ph }; shift(L.rest, y + ph + fr + 20); L.restBtn = W > 540 ? Math.min(H - btn.h - 12, L.rest.y + rh + 14 + extra * .3) : H - 14 - btn.h;
  }

  if (land) L.readMsg = { y: panel.y, h: msgH }; else L.readMsg = { y: L.read.y + L.read.h + 8, h: fsMsg * (MOVERS.length ? 2.45 : 1.5) };
  const ty = L.readMsg.y + L.readMsg.h + 6, tb = (land ? btn.y : H - 14 - btn.h) - 8;
  L.wfs = clamp(L.read.fs * 1.1, 19, 28); if (!WORDS.length) L.chips = []; else { const mw = land ? panel.w : W - 16, half = Math.ceil(WORDS.length / 2); let chips, rows = [[]], sum = 0;
  for (; ; L.wfs -= .5) {
    font(L.wfs, 500); chips = WORDS.map(o => Math.max(74, ctx.measureText(o.w).width + L.wfs * 1.25)); const long = Math.max(...[chips.slice(0, half), chips.slice(half)].map(c => c.reduce((a, w) => a + w + 8, -8)));
    if (land || long <= mw || L.wfs <= 16) break;
  }
  chips.forEach((w, i) => { if (sum + w > mw || !land && rows.length === 1 && i === half) { rows.push([]); sum = 0 } rows[rows.length - 1].push(i); sum += w + 8 });
  const ch = Math.min(52, (tb - ty) / rows.length - 8), cy0 = ty + Math.max(0, (tb - ty - rows.length * (ch + 8)) / 2);
  L.chips = []; rows.forEach((r, k) => { const tw = r.reduce((a, i) => a + chips[i] + 8, -8); let x = (land ? panel.x + panel.w / 2 : W / 2) - tw / 2; for (const i of r) { L.chips[i] = { x: x + chips[i] / 2, y: cy0 + k * (ch + 8) + ch / 2, w: chips[i], h: ch }; x += chips[i] + 8 } });
  }

  const n = JOINS.length, sh = Math.min(58, (body.b - body.y) / n); L.join = { y: body.y, h: sh, fs: Math.min((panel.w - 26) / wide, clamp(sh * .42, 17, 23)) };
}
function block(b, wide, max) {
  let lhk = 1.42; const title = b.title ? 2.75 : 0, rest = (E.poem.verses.length - 1) * (E.poem.gap || .62) + title, fs = Math.min(max, b.w / wide, b.h / (LINES.length * lhk + rest)); if (b.h < 5e3 && fs < 22) lhk = clamp(Math.min((b.h / fs - rest) / LINES.length, 33 / fs), lhk, 2.1);
  const units = LINES.length * lhk + rest, lh = fs * lhk;
  const h = units * fs, w = wide * fs, x = b.x + (b.w - w) / 2; let y = (b.h > 5e3 ? 0 : b.y + Math.max(0, (b.h - h) * (b.title ? .4 : .5))); const y0 = y, ys = [];
  y += title * fs; LINES.forEach((l, i) => { if (i && l.v !== LINES[i - 1].v) y += fs * (E.poem.gap || .62); ys.push(y + lh / 2); y += lh });
  return { x, y: y0, w, h, fs, lh, ys, title: b.title };
}
const shift = (b, dy) => { b.y += dy; b.ys = b.ys.map(y => y + dy) };

function paintingAt(v) {
  if (v === 'street') { const q = Street.spots.find(q => q.ev === cur); return q ? Street.boxOf(q, ART.aspect) : L.P }
  if (v === 'rest') return L.restP;
  if (v === 'read') return L.land ? { ...L.P, x: -L.P.w - 90 } : { ...L.P, y: -L.P.h - 90 };
  return L.P;
}
const lerpBox = (a, b, t) => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), w: lerp(a.w, b.w, t), h: lerp(a.h, b.h, t) });
function painting() {
  const r = lerpBox(paintingAt(from), paintingAt(view), ease(vt)); if (Z.k < 1.002) return r;
  const w = r.w * Z.k, h = r.h * Z.k, q = ease((Z.k - 1) / .9);
  const hold = (c, p, s, room) => s >= room ? clamp(room / 2 - c * s, room - s, 0) : (room - s) / 2;
  return { x: lerp(r.x - (Z.x) * (w - r.w), hold(Z.x, r.x, w, W), q), y: lerp(r.y - (Z.y) * (h - r.h), hold(Z.y, r.y, h, H), q), w, h };
}
function lineAt(v, i) {
  if (v === 'read') { const o = mover(i); if (o) { const q = pose(o, movePose); return { x: q.x, y: q.y, fs: q.s, a: 1 } } return { x: L.read.x, y: L.read.ys[i], fs: L.read.fs, a: 1 } }
  if (v === 'rest') return { x: L.rest.x, y: L.rest.ys[i], fs: L.rest.fs, a: 1 };
  const j = JOINS.findIndex(q => q.line === i);
  if (v === 'join') return j < 0 ? { x: L.panel.x + 13, y: L.join.y + L.join.h * (i / LINES.length * 4), fs: L.join.fs, a: 0 } : { x: L.panel.x + 13, y: L.join.y + L.join.h * (j + .5), fs: L.join.fs, a: 1 };
  return { x: L.read.x, y: L.read.ys[i] + H * .9, fs: L.read.fs, a: 0 };
}
function lineNow(i) {
  const a = lineAt(from, i), b = lineAt(view, i), t = ease(vt);
  return { x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), fs: lerp(a.fs, b.fs, t), a: a.a && b.a ? 1 : a.a ? 1 - ramp(vt, 0, .45) : b.a ? ramp(vt, .45, 1) : 0 };
}
const shown = v => (view === v ? (from === v ? 1 : ramp(vt, .5, 1)) : from === v ? 1 - ramp(vt, 0, .35) : 0);
const wordFor = i => WORDS.find(o => o.line === i);
function gapBox(i, p) {
  const l = LINES[i], o = wordFor(i); font(p.fs); const x = p.x + ctx.measureText(l.pre).width, ww = ctx.measureText(l.word).width, w = lerp(GAP * p.fs, ww, ease(o.fill));
  return { x, w, y: p.y };
}
function piecePose(p, key) {
  const r = painting(), w = p.w * r.w, h = p.h * r.h;
  if (key === 'wall') return { x: r.x + (p.x + p.w / 2) * r.w, y: r.y + (p.y + p.h / 2) * r.h, s: 1 };
  if (key === 'tray') {
    const b = L.ledge, c = b.at[p.i], w0 = p.w * L.P.w, h0 = p.h * L.P.h, s = Math.min((p.shelf || 1) * Math.min(3, b.h / h0), (c.w - 10) / w0) * (L.P.w / r.w);
    return { x: c.x + c.w / 2, y: c.y - h * s / 2 + 1, s };
  }
  return { x: r.x + key.u * r.w, y: r.y + key.v * r.h, s: key.s };
}
function wordPose(o, key) {
  if (key === 'tray') { const c = L.chips[WORDS.indexOf(o)]; return { x: c.x, y: c.y + (calm ? 0 : Math.sin(now * .9 + c.x) * 2.2), s: L.wfs } }
  if (key === 'gap') { const p = lineNow(o.line), g = gapBox(o.line, p); return { x: g.x + g.w / 2, y: p.y, s: p.fs } }
  return { x: key.x * W, y: key.y * H, s: key.s };
}
const movePose = (o, key) => typeof key === 'number' ? { x: L.read.x, y: L.read.ys[key], s: L.read.fs } : { x: key.x * W, y: key.y * H, s: key.s };
function pose(o, f) {
  if (o.drag) return o.drag;
  const b = f(o, o.key); if (!o.m) return b;
  const a = f(o, o.m.a), t = ease(o.m.t / o.m.T), k = Math.sin(t * Math.PI) * o.m.bow;
  const dx = b.x - a.x, dy = b.y - a.y;
  return { x: lerp(a.x, b.x, t) - dy * k, y: lerp(a.y, b.y, t) + dx * k, s: lerp(a.s, b.s, t) };
}
const pPose = p => pose(p, piecePose), wPose = o => pose(o, wordPose);

function glide(o, to, T, then, bow = .1, wait = 0) {
  let a = o.key; if (o.drag) { a = o.drag.rel ? o.drag.rel() : a; o.drag = null } else if (o.m) a = o.m.hold();
  o.key = to; o.m = { a, t: -wait, T: calm ? T * .5 : T, bow: calm ? 0 : bow, then, hold: () => a };
}
const relPiece = p => { const q = pPose(p), r = painting(); return { u: (q.x - r.x) / r.w, v: (q.y - r.y) / r.h, s: q.s } };
const relMove = o => { const q = pose(o, movePose); return { x: q.x / W, y: q.y / H, s: q.s } };
const relWord = o => { const q = wPose(o); return { x: q.x / W, y: q.y / H, s: q.s } };
function stepOne(o, dt) {
  if (o.m) { o.m.t += dt; if (o.m.t >= o.m.T) { const f = o.m.then; o.m = null; if (f) f() } }
  o.glow = Math.max(0, (o.glow || 0) - dt / 1.6);
}
function go(v) { if (v === view) return; from = view; view = v; vt = 0; if (Z.tk > 1) stepBack(); tune() }

function step(dt) {
  now += dt; if (!ready) return; listen(); if (intro) stepIntro(dt); if (view === 'street' || from === 'street' && vt < 1) stepStreet(dt); if (view === 'street' && vt >= 1) { msgT = Math.min(1, msgT + dt / .7); light = 1; return }
  msgT = Math.min(1, msgT + dt / .7); vt = Math.min(1, vt + dt / (calm ? .6 : FEEL.view)); restT += view === 'rest' ? dt : 0;
  if (dusk) stepDusk(dt);
  const missing = S.stage === 'remember', out = missing ? FEEL.room + (1 - FEEL.room) * (S.placed.length / N) ** 1.15 : 1;
  const want = dusk ? dusk.want : view === 'look' || view === 'rest' || view === 'street' ? 1 : out;
  light += (want - light) * (1 - Math.exp(-dt * (dusk ? 2.6 : 1.7)));
  const fw = !missing || peek || view === 'street' || !E.ready ? 1 : 0; full = dusk ? full : clamp(full + Math.sign(fw - full) * dt / .9, Math.min(full, fw), Math.max(full, fw));
  for (const p of pieces) stepOne(p, dt);
  for (const o of MOVERS) stepOne(o, dt); for (const o of WORDS) { stepOne(o, dt); o.fill = clamp(o.fill + (o.key === 'gap' ? dt / .7 : -dt / .5), 0, 1) }
  if (spot) spot.t += dt; if (spot && spot.t > spot.T) spot = null;
  if (spark) { spark.t += dt; if (spark.t > spark.T) { const f = spark.then; spark = null; if (f) f() } }
  const e = 1 - Math.exp(-dt * (press && press.kind === 'pan' ? 22 : 4.2));
  if (!(press && press.kind === 'pan') && Z.tk > 1) { Z.tx += Z.vx * dt; Z.ty += Z.vy * dt; const f = Math.exp(-dt * 3); Z.vx *= f; Z.vy *= f; keepIn() }
  Z.k += (Z.tk - Z.k) * e; Z.x += (Z.tx - Z.x) * e; Z.y += (Z.ty - Z.y) * e; if (Z.tk === 1 && Z.k < 1.002) Z.k = 1;
}
function keepIn() {
  const r = L.P, hx = Math.min(.5, W / 2 / (r.w * Z.tk)), hy = Math.min(.5, H / 2 / (r.h * Z.tk));
  Z.tx = clamp(Z.tx, hx, 1 - hx); Z.ty = clamp(Z.ty, hy, 1 - hy);
}

function tell(t) { if (t === msg) return; oldMsg = msg; msg = t; msgT = 0; sayBox.textContent = t }
const MSG = {
  look: 'Stay as long as you like. Touch the painting to step closer.',
  street: mouse ? 'Hold an arrow key to walk, or click what you’d like to see.' : 'Hold an arrow to walk, or touch what you’d like to see.',
  get read() { return MOVERS.length ? 'Some lines have changed places. Set them right.' : 'Some words have drifted loose. Set them back.' },
  get join() { return `Where does this line belong in the ${E.where}? Touch the place.` },
};

const LOOKS = { p: 0 }, keys = new Set();
const LITTLE = { piano: ['The street piano', 'Play the piano', 'the piano', 'Piano'], flowers: ['The flower stand', 'Choose some flowers', 'the flowers', 'Flowers'], cat: ['The cat', 'Pet the cat', 'the cat', 'Cat'], books: ['Old books', 'Look at the books', 'the book stalls', 'Books'], boat: ['Paper boats', 'Fold a paper boat', 'the paper boats', 'Boats'] };
const sideStops = () => window.Side && Side.stops ? Side.stops().filter(q => LITTLE[q.id]) : [];
const homeX = () => { const o = Street.items.find(o => o.key === 'home'); return o ? o.x + 86 : Street.range[0] };
const spotOf = i => Street.spots.find(q => q.ev === i), doneCount = () => ES.filter(e => BOOK[e.id] && BOOK[e.id].done).length;
function stepIntro(dt) { const i = intro; i.t += dt; if (i.go) { i.a = Math.max(0, i.a - dt / .9); if (i.a <= 0) { intro = null; if (i.then) i.then() } } else i.a = Math.min(1, i.a + dt / 1.6) }
function begin() { if (!intro || intro.go) return; intro.go = true; if (Music && (sound || airs)) Music.start(); Street.begin(); evening(); stir = now + 1 }
function drawIntro() {
  const a = intro.a, G = window.GALLERY, T = intro.first ? 1 : .4, one = calm ? 1 : ramp(intro.t, .6 * T, 2.6 * T), two = calm ? 1 : ramp(intro.t, 1.8 * T, 3.6 * T), three = calm ? 1 : ramp(intro.t, intro.first ? 2.6 : .4, intro.first ? 4 : 1.2);
  let g = ctx.createLinearGradient(0, 0, 0, H * .5); g.addColorStop(0, `rgba(36,18,44,${.72 * a})`); g.addColorStop(1, 'rgba(36,18,44,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H * .5); g = ctx.createLinearGradient(0, H * .72, 0, H); g.addColorStop(0, 'rgba(32,18,40,0)'); g.addColorStop(1, `rgba(32,18,40,${.85 * a})`); ctx.fillStyle = g; ctx.fillRect(0, H * .72, W, H);
  let s = clamp(Math.min(W * .13, H * .125), 34, 92); font(s, 500); s *= Math.min(1, W * .88 / ctx.measureText(G.title).width); const y = Math.max(s * .9, H * .145), up = (1 - one) * 8; ctx.save(); ctx.globalAlpha = a * one; ctx.shadowColor = 'rgba(30,12,36,.55)'; ctx.shadowBlur = 16; text(G.title, W / 2, y + up, s, C.cream, 'center', 500); ctx.restore();
  ctx.save(); ctx.globalAlpha = a * two; text(G.line, W / 2, y + s * .92, clamp(s * .44, 19, 34), C.cream, 'center', 400, 'i'); ctx.restore();
  const w = Math.min(W * .62, 280), h = L.btn.h; if (three > .01) button('begin', intro.first ? 'Begin' : 'Carry on', (W - w) / 2, H - 22 - h, w, h, begin, true, a * three);
}
function evening() { if (intro && !intro.go) { Street.P.wantN = Math.max(intro.n, .34); for (const q of Street.spots) q.done = !!(BOOK[ES[q.ev].id] || {}).done; return } const [a, b] = Street.range; Street.P.wantN = Math.pow(clamp(.52 * doneCount() / ES.length + .48 * (Street.P.reach - homeX()) / (b - a), 0, 1), .62); for (const q of Street.spots) q.done = !!(BOOK[ES[q.ev].id] || {}).done }
function heading() {
  if (keys.has('ArrowRight') !== keys.has('ArrowLeft')) return keys.has('ArrowRight') ? 1 : -1; if (!press || now - press.t < (press.hold ? .5 : .24)) return 0;
  if (press.kind === 'walk') return press.over ? press.dir : 0; if (press.kind === 'stroll') { const d = press.x - Street.sx(Street.P.x); return Math.abs(d) < 26 ? 0 : Math.sign(d) } return 0;
}
function stepStreet(dt) {
  if (finder) finder.a = Math.min(1, finder.a + dt / .35); if (travel) stepTravel(dt); for (const q of Street.spots) if (!((ES[q.ev].im || {}).small) && !q.asked && Math.abs(q.x - Street.P.x) < 1900) { q.asked = true; loadSmall(q.ev) }
  const h = view === 'street' && vt >= 1 && !intro && !finder && !travel ? heading() : 0; if (h) Street.P.goal = null; Street.step(dt, h); evening(); if (window.Side) Side.step(dt); walked += Math.abs(Street.P.v) * dt; if (walked > 330 && msg === MSG.street || hush && now > hush) { hush = 0; tell('') } const q = Street.near(); if (q && q.ev !== cur && view === 'street') bring(q.ev); tune();
  if (Street.P.v) saveSoon = now + .8; else if (saveSoon && now > saveSoon) { saveSoon = 0; save() }
}
let saveSoon = 0;
function bring(i) { if (vt < 1) return; keep(); openBook(i); layout(); loadAll(i) }
function keep() { BOOK[E.id] = state1() }
function openBook(i) { const b = BOOK[ES[i].id] || {}; setup(i, b.stage && b.stage !== 'look' ? b.level : level); restore(b) }
function walkTo(q) {
  if (Math.abs(q.stop - Street.P.x) > 1700) { travel = { t: 0, q }; Street.P.goal = null; return } if (q.ev !== undefined) bring(q.ev); Street.P.goal = q.stop;
}
let travel = null, finder = null;
function stepTravel(dt) { const v = travel, was = v.t; v.t += dt; if (was < .6 && v.t >= .6) { Street.jump(v.q.stop - 150 * Math.sign(v.q.stop - Street.P.x)); if (v.q.ev !== undefined) bring(v.q.ev); Street.P.goal = v.q.stop } if (v.t > 1.5) travel = null }
const veil = () => travel ? (travel.t < .6 ? ease(travel.t / .6) : 1 - ease((travel.t - .6) / .9)) : 0;
function openFinder() { finder = { a: 0 }; for (let i = 0; i < ES.length; i++) loadSmall(i) }
function drawFinder() {
  const a = ease(finder.a), land = W > H, n = ES.length, top = clamp(H * .11, 46, 84), st = sideStops(), sw = Math.min((W - 20) / 5, 128), sh = st.length ? clamp(H * .125, 62, 104) : 0, foot = L.btn.h + 26 + (sh ? sh + 14 : 0); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(44,24,42,.97)'; ctx.fillRect(0, 0, W, H); hits = [];
  text('Everything on this street', W / 2, top * .55, clamp(W * .055, 19, 28), C.cream, 'center', 500); let best = null; for (let c = 1; c <= n; c++) { const r = Math.ceil(n / c), w = Math.min((Math.min(W, 1200) - 24) / c, (H - top - foot) / r / .78); if (!best || w > best.w) best = { c, r, w } } const { c, r, w } = best, h = w * .78, x0 = (W - c * w) / 2, y0 = top + (H - top - foot - r * h) / 2;
  Street.spots.forEach((q, i) => { const e = ES[q.ev], row = i / c | 0, inRow = row === r - 1 ? n - row * c : c, x = x0 + (i % c) * w + (c - inRow) * w / 2 + 6, y = y0 + row * h + 6, ww = w - 12, hh = h - 12, seen = q.done || Street.P.reach > q.stop - 260, im = seen && e.im && e.im.small; ctx.fillStyle = mix(C.night, C.frame, q.ev === cur ? .95 : .7); ctx.fillRect(x - 3, y - 3, ww + 6, hh + 6); if (im) { const k = Math.max(ww / im.width, hh / im.height), sw = ww / k, sh = hh / k; ctx.drawImage(im, (im.width - sw) / 2, (im.height - sh) / 2, sw, sh, x, y, ww, hh) } else { ctx.fillStyle = '#5a3f52'; ctx.fillRect(x, y, ww, hh); for (let k = 0; k < 9; k++) { ctx.fillStyle = k % 2 ? 'rgba(255,226,200,.07)' : 'rgba(24,8,28,.13)'; ctx.fillRect(x + ww * k / 9, y, ww / 9 + .5, hh) } if (!seen) text('?', x + ww / 2, y + hh / 2, clamp(hh * .3, 16, 34), C.soft, 'center', 400, 'i') }
    if (q.done) { ctx.fillStyle = 'rgba(40,20,32,.8)'; ctx.beginPath(); ctx.arc(x + ww - 11, y + hh - 11, 9, 0, TAU); ctx.fill(); ctx.strokeStyle = C.ochre; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(x + ww - 15, y + hh - 11); ctx.lineTo(x + ww - 12, y + hh - 7.6); ctx.lineTo(x + ww - 6.6, y + hh - 15); ctx.stroke() } if (a > .6) hit('find' + q.ev, seen ? e.art.label.join(', ') + (q.done ? ', visited' : '') : 'A painting you haven’t met yet, at ' + q.item.name, x, y, ww, hh, () => { finder = null; walkTo(q) }) });
  if (sh) { const order = Object.keys(LITTLE), y = H - L.btn.h - 26 - sh, l = st.sort((p, q) => order.indexOf(p.id) - order.indexOf(q.id)), x0 = (W - sw * l.length) / 2, f = clamp(sw * .2, 14, 17), lh = f * 1.5;
    l.forEach((q, i) => { const x = x0 + i * sw + 4, w = sw - 8, here = Math.abs(q.stop - Street.P.x) < 46; ctx.fillStyle = 'rgba(150,118,138,.55)'; rr(x, y, w, sh, 12); ctx.fill(); if (here) { ctx.strokeStyle = C.ochre; ctx.lineWidth = 2; ctx.stroke() } ctx.save(); Side.thumb(q.id, ctx, x + 6, y + 6, w - 12, sh - lh - 8); ctx.restore(); text(LITTLE[q.id][3], x + w / 2, y + sh - lh * .55, f, C.cream, 'center', 500); if (a > .6) hit('see-' + q.id, LITTLE[q.id][0], x, y, w, sh, () => { finder = null; walkTo({ stop: q.stop }) }) }) }
  ctx.restore(); const bw = 200; button('shut', 'Back to the street', (W - bw) / 2, H - L.btn.h - 12, bw, L.btn.h, () => { finder = null }, false, a);
}
function loadSmall(i) { const e = ES[i]; e.im = e.im || {}; return e.im.small ? null : load(e, 'small', 'art/' + e.id + '/small.jpg').catch(() => { }) }
function nextStop(d) { const [a, b] = Street.range, l = [a, ...Street.spots.map(q => q.stop), ...sideStops().map(q => q.stop), b].sort((p, q) => p - q), x = Street.P.x; return d > 0 ? l.find(v => v > x + 14) ?? b : l.reverse().find(v => v < x - 14) ?? a }
function stepUp() { if (view !== 'street' || vt < 1) return; keys.clear(); Street.P.goal = null; loadAll(cur); go(S.stage); vt = 0; full = 1; if (S.stage === 'rest') restT = 0; oldMsg = ''; msg = ''; retell(); save() }
function leave() { if (view === 'street' || dusk || vt < 1) return; peek = false; picked = null; drop(); stepBack(); spot = spark = null; keep(); openBook(cur); layout(); evening(); go('street'); tell(''); save() }
function tune() {
  if (!Music) return; const q = Street.spots.reduce((a, b) => Math.abs(b.x - Street.P.x) < Math.abs(a.x - Street.P.x) ? b : a, Street.spots[0]), name = view === 'street' ? q.music : E.music; if (name !== LOOKS.p) { LOOKS.p = name; Music.change(name) }
}
function toggleAir() { airs = !airs; if (Music) Music.airOn(airs, true); sayBox.textContent = airs ? 'Street sounds on' : 'Street sounds off'; save() }
const TOWN = { quiet: 'A calm evening. The street is nearly empty.', medium: 'A lively evening, with a few people out for a stroll.', full: 'A busy evening, and the café is full.' };
function setTown(l) { town = l; Street.town = Object.keys(LEVELS).indexOf(l) }
let airT = 0;
function listen() {
  if (!Music || now < airT) return; airT = now + .3; const x = Street.P.x, t = Street.town, of = k => Street.spots.reduce((b, q) => q.t === k && Math.abs(q.x - x) < Math.abs(b - x) ? q.x : b, -9e9), by = (d, far) => { const u = clamp(1 - Math.abs(d) / far, 0, 1); return u * u * (3 - 2 * u) }, low = intro ? .5 : view === 'street' ? 1 : S.stage === 'rest' ? .3 : .13;
  Music.street({ babble: low * Math.max(by(x - of('cafe'), 950) * [0, .5, 1][t], [0, 0, .14][t]), crickets: low * by(x - of('garden') - 60, 1000) * [1, .45, .12][t], river: low * by(Street.len - 200 - x, 1150) * [1, .8, .6][t], cups: low * by(x - of('cafe'), 700) * [0, .25, 1][t] });
}
function toggleSound() { sound = !sound; if (Music) Music.turn(sound, true); sayBox.textContent = sound ? 'Music on' : 'Music off'; save() }

function stepCloser(u, v) { Z.tk = clamp(H * .94 / L.P.h, 1.9, 2.6); if (L.land) Z.tk = clamp(Math.max(W / L.P.w, 1.7), 1.7, 2.4); Z.tx = u; Z.ty = v; Z.vx = Z.vy = 0; if (Z.k < 1.01) { Z.x = u; Z.y = v } keepIn() }
function stepBack() { Z.tk = 1; Z.vx = Z.vy = 0 }
function lookAgain() { if (dusk || vt < 1) return; peek = true; picked = null; drop(); if (view !== 'look') go('look'); tell('Touch the painting to step closer.') }
function backToIt() { peek = false; stepBack(); go(S.stage); retell() }
function putBack() { const n = N - S.placed.length, some = S.placed.length > 0; return n === 1 ? `Put the ${some ? 'last ' : ''}thing back where it was in the painting.` : `Put the ${some ? 'last ' : ''}${['', '', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'][n] || n} things back where they were in the painting.` }
function retell() {
  if (S.stage === 'remember') tell(S.placed.length === N ? 'Everything is back.' : putBack());
  else if (S.stage === 'read') tell(readDone() ? 'The poem is whole again.' : MSG.read);
  else if (S.stage === 'join') tell(S.joined.length === JOINS.length ? `The poem and the ${E.where} have met.` : MSG.join);
  else if (S.stage === 'rest') tell('');
  else tell(MSG.look);
}

function dimLights() { if (dusk || !E.ready) return; if (Music) Music.duck(.3); stepBack(); dusk = { t: 0, want: .015, n: 0 }; tell('') }
function stepDusk(dt) {
  const d = dusk, k = calm ? .5 : 1; d.t += dt;
  if (d.n === 0 && d.t > FEEL.dusk * k) {
    d.n = 1; S.stage = 'remember'; from = view = 'remember'; vt = 1; full = 0; pieces.forEach((p, i) => { p.key = i ? 'tray' : 'wall'; p.m = null });
  }
  if (d.n === 1 && d.t > (FEEL.dusk + FEEL.dark) * k) { d.n = 2; d.want = FEEL.room }
  if (d.n === 2 && d.t > (FEEL.dusk + FEEL.dark) * k + 1.7) { d.n = 3; glide(pieces[0], 'tray', 1.9, null, -.08) }
  if (d.n === 3 && d.t > (FEEL.dusk + FEEL.dark) * k + 3.4) { dusk = null; if (Music) Music.duck(1); tell(putBack()); save() }
}
function tryPiece(p, x, y) {
  const r = painting(), t = piecePose(p, 'wall'), d = Math.hypot(x - t.x, y - t.y), ok = d < Math.max(30, r.w * FEEL.near) || Math.abs(x - t.x) < p.w * r.w * .42 && Math.abs(y - t.y) < p.h * r.h * .42;
  picked = null;
  if (ok) return glide(p, 'wall', FEEL.settle, () => {
    p.glow = 1; if (Music) Music.chime(S.placed.length); S.placed.push(p.i); save(); if (S.placed.length === N) tell('Everything is back.'); else tell(putBack());
  }, .05);
  p.miss++; const at = { u: (x - r.x) / r.w, v: (y - r.y) / r.h, s: 1 };
  glide(p, at, p.drag ? .25 : FEEL.settle, () => glide(p, 'tray', FEEL.drift, null, .12, FEEL.linger), .05);
  tell('Not there. Try another place, or look again.');
}

function tryWord(o, i) {
  picked = null;
  if (i === o.line) return glide(o, 'gap', FEEL.settle, () => { o.glow = 1; if (Music) Music.chime(S.words.length); S.words.push(o.w); save(); tell(S.words.length === WORDS.length ? 'The poem is whole again.' : MSG.read) }, .06);
  o.miss++; const g = gapBox(i, lineNow(i)); glide(o, { x: (g.x + g.w / 2) / W, y: g.y / H, s: L.read.fs }, o.drag ? .25 : FEEL.settle, () => glide(o, 'tray', FEEL.drift, null, .1, FEEL.linger), .05);
  tell('Not that one. Listen for the sense and the rhyme.');
}

function swap(a, b) {
  picked = null; if (a === b || a.m || b.m || settled(b)) return a.drag ? glide(a, a.pos, FEEL.drift * .7, null, 0) : null; const pa = a.pos, pb = b.pos;
  if (a.i === pb || b.i === pa) {
    a.pos = pb; b.pos = pa; glide(b, pa, FEEL.settle * 1.15, null, -.05); return glide(a, pb, FEEL.settle, () => { for (const o of [a, b]) if (o.pos === o.i) o.glow = 1; if (Music) Music.chime(MOVERS.filter(settled).length); S.order = MOVERS.map(o => o.pos); save(); tell(readDone() ? 'The poem is whole again.' : MSG.read) }, .05);
  }
  a.miss++; const y = L.read.ys[pb]; glide(a, { x: (L.read.x + 14) / W, y: (y - L.read.fs * .3) / H, s: L.read.fs }, a.drag ? .25 : FEEL.settle, () => glide(a, a.pos, FEEL.drift, null, .04, FEEL.linger), .04); tell('Not there. Listen for the sense and the rhyme.');
}

const boxOn = ([x, y, w, h]) => { const r = painting(); return { x: r.x + x * r.w, y: r.y + y * r.h, w: w * r.w, h: h * r.h } }, boxAt = j => boxOn(JOINS[j].box);
const nextLine = () => { const n = JOINS.length; for (let k = 1; k <= n; k++) { const j = (sel + k) % n; if (!S.joined.includes(j)) return j } return -1 };
function tryJoin(j, x, y) {
  if (j < 0 || spark) return; const r = painting(), inside = k => { const m = W < 600 ? 13 : 9; return [boxAt(k), ...(JOINS[k].also || []).map(boxOn)].some(b => x > b.x - m && x < b.x + b.w + m && y > b.y - m && y < b.y + b.h + m) };
  const u = (x - r.x) / r.w, v = (y - r.y) / r.h, q = lineNow(JOINS[j].line), a = { x: (q.x + 60) / W, y: q.y / H };
  const ok = inside(j);
  spark = { a, u, v, t: 0, T: calm ? .5 : 1, back: false, then: () => {
    if (ok) { if (Music) Music.chime(S.joined.length + 1); S.joined.push(j); spot = { box: JOINS[j].box, t: 0, T: 4.2 }; tell(JOINS[j].say); save(); sel = nextLine(); }
    else { const m = JOINS[j]; m.miss = (m.miss || 0) + 1; spark = { a, u, v, t: 0, T: calm ? .5 : 1.2, back: true }; tell('Not there. Try another place for this line.') }
  } };
}

function rest() { S.stage = 'rest'; S.done = true; peek = false; restT = 0; go('rest'); tell(''); if (Music) Music.rest(true); keep(); evening(); save() }
function again() { const d = S.done; Object.assign(S, { stage: 'look', placed: [], words: [], joined: [], order: null }); setup(cur, S.level); S.done = d; layout(); go('look'); tell(MSG.look); if (Music) Music.rest(false); save() }
function choose(l) { if (S.stage !== 'look' || peek || vt < 1) return; level = l; chosen = true; if (S.level !== l) { const d = S.done; setup(cur, l); S.done = d; layout() } tell(LEVELS[l].say); save() }
function onward() {
  if (S.stage === 'remember') S.stage = 'read'; else if (S.stage === 'read') { S.stage = 'join'; sel = FIRST } else return rest();
  full = 1; go(S.stage); retell(); save();
}

const hit = (id, label, x, y, w, h, fn, o = {}) => hits.push({ id, label, x, y, w, h, fn, ...o });
const isDown = id => press && press.kind === 'button' && press.id === id && press.over;
function button(id, label, x, y, w, h, fn, main, a = 1, o) {
  if (a <= .01) return; const d = isDown(id) ? 1.5 : 0; ctx.save(); ctx.globalAlpha *= a;
  if (main) { ctx.fillStyle = C.ochreD; rr(x, y + 3, w, h, 14); ctx.fill(); ctx.fillStyle = C.ochre; rr(x, y + d, w, h, 14); ctx.fill() }
  else { ctx.fillStyle = 'rgba(40,20,32,.55)'; rr(x, y + d, w, h, 14); ctx.fill(); ctx.strokeStyle = 'rgba(248,234,208,.5)'; ctx.lineWidth = 1.5; ctx.stroke() }
  let fs = L.btn.fs; font(fs, 500); const tw = ctx.measureText(label).width; if (tw > w - 18) fs *= (w - 18) / tw; text(label, x + w / 2, y + h / 2 + d, fs, main ? C.ink : C.cream, 'center', 500); ctx.restore();
  if (a > .6) hit(id, label, x, y, w, h, fn, o);
}
function drawWall() {
  const l = light, g = ctx.createLinearGradient(0, 0, 0, H), dusky = view === 'rest' ? ramp(restT, 1.2, 6) : from === 'rest' ? 1 - ease(vt) : 0, w = l * (1 - dusky * .62);
  g.addColorStop(0, mix(C.night, C.wall, w * .82)); g.addColorStop(.55, mix(C.night, C.wall, w)); g.addColorStop(1, mix(C.night, C.wall, w * .72)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (plasterC) { ctx.save(); ctx.globalAlpha *= .5; const s = 320; for (let y = 0; y < H; y += s) for (let x = 0; x < W; x += s) ctx.drawImage(plasterC, x, y, s, s); ctx.restore() }
  pool(painting(), .30 * l + .12 * dusky);
  if (view === 'rest' || from === 'rest') { const b = L.rest; pool({ x: b.x, y: b.y, w: b.w, h: b.h }, .13 * dusky * shown('rest')) }
  if (view === 'read' || from === 'read') { const b = L.read; pool({ x: b.x, y: b.y, w: b.w, h: b.h }, .13 * shown('read')) }
}
function pool(r, a) {
  if (a <= .004) return; ctx.save(); ctx.translate(r.x + r.w / 2, r.y + r.h * .42); ctx.scale(1, r.h / r.w * 1.12); const R = r.w * .95, g = ctx.createRadialGradient(0, 0, R * .1, 0, 0, R);
  g.addColorStop(0, `rgba(255,196,120,${a})`); g.addColorStop(.55, `rgba(255,186,112,${a * .5})`); g.addColorStop(1, 'rgba(255,180,110,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.fill(); ctx.restore();
}
let shade = null;
function shadowOf(x, y, w, h) {
  if (!shade) { shade = document.createElement('canvas'); shade.width = shade.height = 160; const g = shade.getContext('2d'); for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(10,3,10,${.006 + .0011 * i})`; const d = 2 + i; g.beginPath(); g.roundRect(d, d, 160 - 2 * d, 160 - 2 * d, 34 - i); g.fill() } }
  const e = 30, c = 48, n = v => Math.round(v * dpr) / dpr, X = [x - e, x - e + c, x + w + e - c, x + w + e].map(n), Y = [y - e, y - e + c, y + h + e - c, y + h + e].map(n), U = [0, c, 160 - c, 160]; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (X[i + 1] > X[i] && Y[j + 1] > Y[j]) ctx.drawImage(shade, U[i], U[j], U[i + 1] - U[i], U[j + 1] - U[j], X[i], Y[j], X[i + 1] - X[i], Y[j + 1] - Y[j]);
}
function drawFrame(r, l, lampA = 1, k = 1) {
  const f = L.fr * (r.w / L.P.w), F = s => mix([38, 26, 34], C.frame, (.22 + .78 * l) * s);
  ctx.fillStyle = F(.9); ctx.fillRect(r.x - f, r.y - f, r.w + 2 * f, r.h + 2 * f);
  const side = (c, ...p) => { ctx.fillStyle = c; ctx.beginPath(); p.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.closePath(); ctx.fill() }, x0 = r.x - f, y0 = r.y - f, x1 = r.x + r.w + f, y1 = r.y + r.h + f;
  side(F(1), [x0, y0], [x1, y0], [x1 - f, y0 + f], [x0 + f, y0 + f]); side(F(.9), [x0, y0], [x0 + f, y0 + f], [x0 + f, y1 - f], [x0, y1]); side(F(.86), [x1, y0], [x1, y1], [x1 - f, y1 - f], [x1 - f, y0 + f]); side(F(.78), [x0, y1], [x0 + f, y1 - f], [x1 - f, y1 - f], [x1, y1]);
  ctx.strokeStyle = F(.62); ctx.lineWidth = Math.max(1, f * .14); ctx.strokeRect(r.x - f * .42, r.y - f * .42, r.w + f * .84, r.h + f * .84);
  if (lampA > .01) { const x = r.x + r.w / 2, near = view !== 'street' && L.cr.left && y0 - 19 * k < L.cr.y + L.cr.h + 3, w = Math.min(120, r.w * .32, near ? Math.max(44, 2 * (L.cr.left - 10 - x)) : 999); ctx.save(); ctx.globalAlpha *= lampA; ctx.strokeStyle = mix([50, 34, 30], [196, 150, 78], .25 + .75 * l); ctx.lineWidth = 2.5 * k; ctx.beginPath(); ctx.moveTo(x, y0 + 1); ctx.lineTo(x, y0 - 11 * k); ctx.stroke(); ctx.fillStyle = mix([58, 40, 32], [214, 168, 92], .25 + .75 * l); rr(x - w / 2, y0 - 19 * k, w, 8 * k, 4 * k); ctx.fill(); ctx.fillStyle = `rgba(255,232,176,${.15 + .85 * l})`; rr(x - w / 2 + 5 * k, y0 - 12.5 * k, w - 10 * k, 2.5 * k, 1.2 * k); ctx.fill(); ctx.restore() }
}
const lampK = r => clamp(r.w / L.P.w, .5, 1);
function hang(q, l) {
  if (q.ev === cur && vt < 1) return; const im = ES[q.ev].im, r = Street.boxOf(q, ES[q.ev].art.aspect); drawFrame(r, l, 1, lampK(r)); if (im && im.small) ctx.drawImage(im.small, r.x, r.y, r.w, r.h); if (l < .99) { ctx.fillStyle = `rgba(17,7,24,${(1 - l) * .8})`; ctx.fillRect(r.x, r.y, r.w, r.h) }
}
function drawPainting() {
  const r = painting(); if (r.y + r.h < -60 || r.x + r.w < -60) return r;
  const f = L.fr * (r.w / L.P.w), l = light; { const a = view === 'street' ? 1 - ease(vt) : from === 'street' ? ease(vt) : 1; if (a > .02) { ctx.save(); ctx.globalAlpha = a; shadowOf(r.x - f, r.y - f + 10, r.w + 2 * f, r.h + 2 * f); ctx.restore() } } drawFrame(r, l, 1 - ease((Z.k - 1) / .5), lampK(r));
  const whole = full >= 1 && !pieces.some(p => p.m) || !images.cleared;
  if (whole) picture('full', r);
  else {
    picture('cleared', r);
    for (const p of [...staying, ...pieces]) if (p.key === 'wall' && !p.m) drawPiece(p, piecePose(p, 'wall'));
    if (full > 0) { ctx.save(); ctx.globalAlpha = ease(full); picture('full', r); ctx.restore() }
  }
  const inner = ctx.createLinearGradient(0, r.y, 0, r.y + 7); inner.addColorStop(0, 'rgba(0,0,0,.3)'); inner.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = inner; ctx.fillRect(r.x, r.y, r.w, 7);
  const dark = 1 - light; if (dark > .004) { ctx.fillStyle = `rgba(17,7,24,${dark * .86})`; ctx.fillRect(r.x, r.y, r.w, r.h) }
  return r;
}
function picture(k, r) {
  if (!images[k]) k = 'small'; if (!images[k]) { ctx.fillStyle = '#6b5a62'; return ctx.fillRect(r.x, r.y, r.w, r.h) } if (Math.abs(r.w - L.P.w) > .5) return ctx.drawImage(fit[k] && r.w * dpr <= fit[k].width * 1.02 ? fit[k] : images[k], r.x, r.y, r.w, r.h);
  const w = Math.round(r.w * dpr), h = Math.round(r.h * dpr); let c = fit[k];
  if (!c || c.width !== w || c.height !== h) { c = fit[k] = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(images[k], 0, 0, w, h) }
  ctx.drawImage(c, r.x, r.y, r.w, r.h);
}
function drawPiece(p, q, lift = 0) {
  if (!images['p' + p.i]) return;
  const r = painting(), w = p.w * r.w * q.s, h = p.h * r.h * q.s; ctx.save();
  if (lift) { ctx.shadowColor = `rgba(8,2,10,${.5 * lift})`; ctx.shadowBlur = 14 * lift; ctx.shadowOffsetY = 7 * lift }
  ctx.drawImage(images['p' + p.i], q.x - w / 2, q.y - h / 2, w, h);
  if (p.dark === 1) { p.lit = lerp(p.lit ?? 1, p.key === 'tray' || p.drag ? 1 : 0, .06); if (p.lit > .02) { ctx.shadowColor = 'transparent'; ctx.globalAlpha *= p.lit; ctx.drawImage(lighter(images['p' + p.i]), q.x - w / 2, q.y - h / 2, w, h) } } ctx.restore();
}
const LIGHT = new WeakMap();
function lighter(im) {
  let c = LIGHT.get(im); if (c) return c; c = document.createElement('canvas'); c.width = c.height = 16; let g = c.getContext('2d'), m = 90; g.drawImage(im, 0, 0, 16, 16); try { const d = g.getImageData(0, 0, 16, 16).data; let a = 0, v = 0; for (let i = 0; i < d.length; i += 4) { a += d[i + 3]; v += (d[i] * .3 + d[i + 1] * .6 + d[i + 2] * .1) * d[i + 3] } if (a) m = v / a } catch (e) { }
  const k = clamp(92 / Math.max(8, m), 1, 3), q = Math.round(255 * (1 - 1 / k)); c = document.createElement('canvas'); c.width = im.width; c.height = im.height; g = c.getContext('2d'); g.drawImage(im, 0, 0); if (q > 8) { g.globalCompositeOperation = 'color-dodge'; g.fillStyle = `rgb(${q},${q},${q})`; g.fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = 'destination-in'; g.drawImage(im, 0, 0) } LIGHT.set(im, c); return c
}
const warm = (x, y, rx, ry, a) => { if (a <= .004) return; ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, `rgba(255,214,138,${a})`); g.addColorStop(.6, `rgba(255,205,128,${a * .45})`); g.addColorStop(1, 'rgba(255,200,120,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, TAU); ctx.fill(); ctx.restore() };
const glowing = (x, y, rx, ry) => { ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, 'rgba(236,205,170,.42)'); g.addColorStop(.55, 'rgba(226,184,150,.2)'); g.addColorStop(1, 'rgba(214,160,130,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, TAU); ctx.fill(); ctx.restore() };
const breath = () => calm ? .8 : .5 + .5 * Math.sin(now * 1.9);

function drawRemember(a) {
  const b = L.ledge, x = L.panel.x - 4, w = L.panel.w + 8, show = a * (1 - ease(full)) * (S.placed.length === N ? 0 : 1);
  const p0 = a * clamp((light - .05) / .2, 0, 1);
  if (show > .01) {
    ctx.save(); ctx.globalAlpha = show * p0; for (const y of b.rows) { ctx.fillStyle = 'rgba(12,4,12,.35)'; ctx.fillRect(x + 4, y + 10, w - 8, 7); ctx.fillStyle = mix([70, 52, 50], C.frame, .45 + .4 * light); rr(x, y, w, 6, 2); ctx.fill(); ctx.fillStyle = mix([50, 34, 36], C.frame, .3 + .35 * light); rr(x + 3, y + 6, w - 6, 4.5, 2); ctx.fill(); } ctx.restore();
  }
  const r = painting(); ctx.save(); ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip();
  for (const p of pieces) {
    if (p.key === 'wall' && !p.m && p.glow > 0) { const q = piecePose(p, 'wall'); ctx.save(); ctx.globalAlpha = ease(p.glow); drawPiece(p, q); ctx.restore(); warm(q.x, q.y, p.w * r.w * 1.1 + 16, p.h * r.h * 1.1 + 16, .30 * ease(p.glow)) }
    if (p.miss >= FEEL.help && p.key === 'tray' && !p.m && (picked === p || !picked)) { const q = piecePose(p, 'wall'); warm(q.x, q.y, p.w * r.w * .8 + 10, p.h * r.h * .8 + 10, (picked === p ? .42 : .3) * breath() * a) }
  }
  ctx.restore();
  const loose = pieces.filter(p => p.key !== 'wall' || p.m).sort((p, q) => (p.drag || p.m ? 1 : 0) - (q.drag || q.m ? 1 : 0));
  for (const p of loose) {
    const q = pPose(p), up = picked === p || !!p.drag; p.lift = (p.lift || 0) + ((up || p.m ? 1 : 0) - (p.lift || 0)) * .18; const rise = picked === p && !p.drag ? 7 * p.lift : 0;
    ctx.save(); ctx.globalAlpha = p.key === 'tray' && !p.m && !p.drag ? show * p0 : p.m && p.m.a === 'wall' && dusk ? 1 : 1 - ease(full); if (ctx.globalAlpha > .01) { if (p.dark && !(p.m && p.key === 'wall')) glowing(q.x, q.y - rise, p.w * r.w * q.s * .8 + 12, p.h * r.h * q.s * .8 + 12); if (picked === p) warm(q.x, q.y - rise, p.w * r.w * q.s * .9 + 14, p.h * r.h * q.s * .75 + 14, .38 * p.lift); drawPiece(p, { ...q, y: q.y - rise }, p.lift) } ctx.restore();
    if (p.key === 'tray' && !p.m && show * p0 > .6 && !dusk) { const c = b.at[p.i]; hit('piece' + p.i, p.name + (picked === p ? ', picked up' : ''), c.x, c.y - b.h - 6, c.w, b.h + 22, () => pick(p), { thing: p, kind: 'piece' }) }
  }
}
const touchWord = () => 'Now ' + (nav ? 'choose' : mouse ? 'click' : 'touch');
function pick(o) { picked = picked === o ? null : o; if (picked) tell(S.stage === 'read' ? picked.isLine ? touchWord() + ' the line it should change with.' : touchWord() + ' the gap where it belongs.' : picked.name + '. ' + touchWord() + ' where it was.'); else retell() }

function drawPoem() {
  const rv = shown('read'), sv = shown('rest');
  for (const [a, b, v] of [[rv, L.read, 'read'], [sv, L.rest, 'rest']]) if (a > .01 && b.title) { ctx.save(); ctx.globalAlpha = a; const room = (b.y < L.cr.y + L.cr.h && b.x < W - 3.3 * L.cr.h ? W - 3.3 * L.cr.h : W - 10) - b.x; font(b.fs * 1.32, 500); text(E.poem.title, b.x, b.y + b.fs * .8, b.fs * 1.32 * Math.min(1, room / ctx.measureText(E.poem.title).width), C.cream, 'left', 500); text(E.poem.by, b.x, b.y + b.fs * 1.9, Math.max(b.fs * .82, Math.min(14, b.fs)), C.soft, 'left', 400, 'i'); ctx.restore() }
  const jv = shown('join');
  if (jv > .01) JOINS.forEach((q, j) => {
    const y = L.join.y + j * L.join.h, on = sel === j && !S.joined.includes(j), did = S.joined.includes(j); ctx.save(); ctx.globalAlpha = jv; q.on = (q.on || 0) + ((on ? 1 : 0) - (q.on || 0)) * .12;
    ctx.fillStyle = `rgba(28,12,22,${.30 + .22 * q.on})`; rr(L.panel.x, y + 2.5, L.panel.w, L.join.h - 5, 12); ctx.fill(); if (q.on > .02) { ctx.strokeStyle = `rgba(237,183,79,${.9 * q.on})`; ctx.lineWidth = 2; ctx.stroke() } ctx.restore();
    if (jv > .6 && !did && view === 'join') hit('line' + j, plain(q.line) + (on ? ', chosen' : ''), L.panel.x, y, L.panel.w, L.join.h, () => { sel = j; if (!spot) tell(MSG.join) }, { kind: 'line', j });
  });
  LINES.map((l, i) => i).sort((a, b) => { const f = i => { const o = mover(i); return o && (o.drag || o.m || picked === o) ? 1 : 0 }; return f(a) - f(b) }).forEach(i => {
    const l = LINES[i], p = lineNow(i); if (p.a <= .01) return; const mv = rv > .01 && mover(i); if (mv) lineStrip(mv, p, rv); const o = l.word ? wordFor(i) : null, j = JOINS.findIndex(q => q.line === i), dim = jv > 0 && j >= 0 ? lerp(1, S.joined.includes(j) ? .5 : sel === j ? 1 : .82, jv) : 1;
    ctx.save(); ctx.globalAlpha = p.a * dim; font(p.fs); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; const y = p.y + p.fs * .3;
    if (!o) { ctx.fillStyle = C.cream; ctx.fillText(l.pre, p.x, y) }
    else {
      const g = gapBox(i, p), set = o.key === 'gap' && !o.m; ctx.fillStyle = C.cream; ctx.fillText(l.pre, p.x, y); ctx.fillText(l.post, g.x + g.w, y);
      if (set) { ctx.fillStyle = C.ochre; ctx.fillText(l.word, g.x, y); if (o.glow > 0) warm(g.x + g.w / 2, p.y, g.w * .75 + 14, p.fs * 1.1, .34 * ease(o.glow)) }
      else {
        const e = 1 - ease(o.fill), hot = picked && picked.w || press && press.kind === 'word'; ctx.save(); ctx.globalAlpha *= e; ctx.fillStyle = `rgba(28,12,22,${hot ? .6 : .42})`; rr(g.x + 2, p.y - p.fs * .62, g.w - 4, p.fs * 1.24, 7); ctx.fill(); ctx.strokeStyle = `rgba(248,234,208,${hot ? .75 : .38})`; ctx.lineWidth = 1.4; ctx.stroke(); ctx.restore();
        if (o.miss >= FEEL.help && (picked === o || !picked)) warm(g.x + g.w / 2, p.y, g.w * .8, p.fs * 1.1, .4 * breath());
        if (rv > .6 && view === 'read' && o.key === 'tray') hit('gap' + i, 'Gap: ' + l.pre + '…' + l.post, g.x - 4, p.y - L.read.lh * .5, g.w + 8, L.read.lh, () => { if (picked && picked.w) tryWord(picked, i) }, { kind: 'gap', line: i, soft: true });
      }
    }
    ctx.restore();
  });
}
function lineStrip(o, p, a) {
  const h = L.read.fs * 1.32, x = p.x - 9, w = Math.min(L.read.w + 18, W - x - 5), on = picked === o, up = on || o.drag || o.m; o.loose = (o.loose ?? 1) + ((settled(o) ? 0 : 1) - (o.loose ?? 1)) * .1;
  if (o.glow > 0) warm(p.x + L.read.w * .42, p.y, L.read.w * .6, h * 1.1, .34 * ease(o.glow)); if (o.loose > .02) { ctx.save(); ctx.globalAlpha = a * o.loose; if (up) { ctx.shadowColor = 'rgba(8,2,10,.45)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 5 } ctx.fillStyle = up ? '#7d4a55' : 'rgba(110,64,77,.72)'; rr(x, p.y - h / 2, w, h, 9); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.strokeStyle = on ? C.ochre : 'rgba(248,234,208,.28)'; ctx.lineWidth = on ? 2 : 1.1; ctx.stroke(); ctx.restore() }
  if (o.miss >= FEEL.help && !settled(o) && (picked === o || !picked) && !o.m) warm(L.read.x + L.read.w * .4, L.read.ys[o.i], L.read.w * .5, h * .9, .4 * breath() * a);
  if (a > .6 && view === 'read' && !settled(o) && !o.m) hit('mv' + o.i, plain(o.i) + (on ? ', picked up' : ''), x, p.y - L.read.lh * .5, w, L.read.lh, () => picked && picked.isLine && picked !== o ? swap(picked, o) : pick(o), { thing: o, kind: 'mv' });
}
function drawWords(a) {
  const list = WORDS.filter(o => o.key !== 'gap' || o.m).sort((p, q) => (p.drag || p.m ? 1 : 0) - (q.drag || q.m ? 1 : 0));
  for (const o of list) {
    const q = wPose(o), i = WORDS.indexOf(o), c = L.chips[i], k = q.s / L.wfs, w = c.w * k, h = c.h * lerp(1, k, .6), home = o.key === 'tray' && !o.m && !o.drag, leaving = o.key === 'gap' && o.m ? 1 - ease(o.m.t / o.m.T) : 1;
    ctx.save(); ctx.globalAlpha = a; if (picked === o) warm(q.x, q.y, w * .8, h, .4);
    ctx.save(); ctx.globalAlpha *= leaving; if (!home) { ctx.shadowColor = 'rgba(8,2,10,.45)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 5 } ctx.fillStyle = picked === o || !home ? '#7d4a55' : '#6d404c'; rr(q.x - w / 2, q.y - h / 2, w, h, 12); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.strokeStyle = picked === o ? C.ochre : 'rgba(248,234,208,.32)'; ctx.lineWidth = picked === o ? 2 : 1.2; ctx.stroke(); ctx.restore();
    text(o.w, q.x, q.y, q.s, C.cream, 'center', 500); ctx.restore();
    if (home && a > .6 && view === 'read') hit('word' + i, o.w + (picked === o ? ', picked up' : ''), c.x - c.w / 2, c.y - c.h / 2, c.w, c.h, () => pick(o), { thing: o, kind: 'word' });
  }
}
function drawSpot(r) {
  const show = (box, a) => { const cx = r.x + (box[0] + box[2] / 2) * r.w, cy = r.y + (box[1] + box[3] / 2) * r.h, rx = box[2] * r.w * .78 + 12, ry = box[3] * r.h * .78 + 12; ctx.save(); ctx.beginPath(); ctx.rect(r.x, r.y, r.w, r.h); ctx.clip(); ctx.translate(cx, cy); ctx.scale(1, ry / rx); const g = ctx.createRadialGradient(0, 0, rx * .72, 0, 0, rx * 1.35); g.addColorStop(0, 'rgba(17,7,24,0)'); g.addColorStop(1, `rgba(17,7,24,${a})`); ctx.fillStyle = g; ctx.fillRect(-3 * r.w, -3 * r.w * rx / ry, 6 * r.w, 6 * r.w * rx / ry); ctx.restore() };
  if (spot) show(spot.box, .62 * ramp(spot.t, 0, .7) * (1 - ramp(spot.t, spot.T - 1, spot.T)));
  const q = JOINS[sel]; if (view === 'join' && !peek && q && !spot && !spark && (q.miss || 0) >= FEEL.help && !S.joined.includes(sel)) { const b = boxAt(sel); warm(b.x + b.w / 2, b.y + b.h / 2, b.w * .6, b.h * .6, .4 * breath()) }
  if (spark || press && press.kind === 'line' && press.moved) {
    let x, y, a = 1, sx, sy;
    if (spark) { const k = spark.back ? 1 - ease(spark.t / spark.T) : ease(spark.t / spark.T), bx = r.x + spark.u * r.w, by = r.y + spark.v * r.h; sx = spark.a.x * W; sy = spark.a.y * H; x = lerp(sx, bx, k) + Math.sin(k * Math.PI) * 26; y = lerp(sy, by, k); a = spark.back ? k : 1 } else { x = press.x; y = press.y - 26 }
    warm(x, y, 34, 34, .75 * a); ctx.fillStyle = `rgba(255,240,205,${a})`; ctx.beginPath(); ctx.arc(x, y, 5, 0, TAU); ctx.fill();
  }
}
function drawMsg(x, y, w, h, a) {
  const one = (t, k) => { if (!t || k <= .01) return; let s = L.fsMsg, l = wrapped(t, w, s, 400); while (l.length * s * 1.22 > h + 2 && s > 15) { s -= .5; l = wrapped(t, w, s, 400) } ctx.save(); ctx.globalAlpha = k * a; l.forEach((q, i) => text(q, x + w / 2, y + h / 2 + (i - (l.length - 1) / 2) * s * 1.22, s, C.cream)); ctx.restore() };
  one(oldMsg, 1 - ramp(msgT, 0, .45)); one(msg, ramp(msgT, .4, 1));
}
function corner(a) {
  if (a <= .01) return; const c = L.cr, x = W - 8 - c.h, y = c.y, d = isDown('sound') ? 1.5 : 0; ctx.save(); ctx.globalAlpha = a;
  ctx.fillStyle = 'rgba(40,20,32,.62)'; rr(x, y + d, c.h, c.h, c.h / 2); ctx.fill(); ctx.strokeStyle = 'rgba(248,234,208,.45)'; ctx.lineWidth = 1.4; ctx.stroke();
  const m = x + c.h / 2, n = y + c.h / 2 + d, u = c.h / 44; ctx.globalAlpha = a * (sound ? 1 : .62); ctx.fillStyle = ctx.strokeStyle = C.cream; ctx.lineWidth = 2.2 * u; ctx.beginPath(); ctx.moveTo(m - 4.6 * u, n + 8 * u); ctx.lineTo(m - 4.6 * u, n - 9 * u); ctx.lineTo(m + 8 * u, n - 11.5 * u); ctx.lineTo(m + 8 * u, n + 5.4 * u); ctx.stroke(); ctx.lineWidth = 3.6 * u; ctx.beginPath(); ctx.moveTo(m - 4.6 * u, n - 7.6 * u); ctx.lineTo(m + 8 * u, n - 10.1 * u); ctx.stroke(); for (const [p, q] of [[-7.6, 8.2], [5, 5.6]]) { ctx.beginPath(); ctx.ellipse(m + p * u, n + q * u, 4.2 * u, 3.2 * u, -.35, 0, TAU); ctx.fill() }
  if (!sound) { ctx.globalAlpha = a; ctx.strokeStyle = '#3a1e2f'; ctx.lineWidth = 6 * u; ctx.beginPath(); ctx.moveTo(m - 12 * u, n + 12 * u); ctx.lineTo(m + 12 * u, n - 12 * u); ctx.stroke(); ctx.strokeStyle = C.ochre; ctx.lineWidth = 2.6 * u; ctx.stroke() } ctx.restore(); if (a > .6) hit('sound', sound ? 'Turn the music off' : 'Turn the music on', x, y, c.h, c.h, toggleSound);
  if (view === 'street' && vt >= 1) { const x2 = x - c.h - 7, d2 = isDown('air') ? 1.5 : 0, m2 = x2 + c.h / 2, n2 = y + c.h / 2 + d2; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(40,20,32,.62)'; rr(x2, y + d2, c.h, c.h, c.h / 2); ctx.fill(); ctx.strokeStyle = 'rgba(248,234,208,.45)'; ctx.lineWidth = 1.4; ctx.stroke(); ctx.globalAlpha = a * (airs ? 1 : .62); ctx.fillStyle = ctx.strokeStyle = C.cream; ctx.lineWidth = 2 * u; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(m2 - 6 * u, n2 + 5 * u); ctx.lineTo(m2 - 9 * u, n2 + 10 * u); ctx.lineTo(m2 - 1 * u, n2 + 6 * u); ctx.fill(); ctx.beginPath(); ctx.roundRect(m2 - 11 * u, n2 - 9 * u, 22 * u, 15 * u, 6 * u); ctx.stroke(); for (const q of [-5, 0, 5]) { ctx.beginPath(); ctx.arc(m2 + q * u, n2 - 1.5 * u, 1.5 * u, 0, TAU); ctx.fill() }
    if (!airs) { ctx.globalAlpha = a; ctx.strokeStyle = '#3a1e2f'; ctx.lineWidth = 6 * u; ctx.beginPath(); ctx.moveTo(m2 - 12 * u, n2 + 12 * u); ctx.lineTo(m2 + 12 * u, n2 - 12 * u); ctx.stroke(); ctx.strokeStyle = C.ochre; ctx.lineWidth = 2.6 * u; ctx.stroke() } ctx.restore(); if (a > .6) hit('air', airs ? 'Turn the street sounds off' : 'Turn the street sounds on', x2, y, c.h, c.h, toggleAir) }
  if (view === 'street' && vt >= 1 && ES.length > 3) { const low = W < 372, x3 = low ? x : x - 2 * (c.h + 7), y3 = low ? y + c.h + 7 : y, d3 = isDown('find') ? 1.5 : 0; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(40,20,32,.62)'; rr(x3, y3 + d3, c.h, c.h, c.h / 2); ctx.fill(); ctx.strokeStyle = 'rgba(248,234,208,.45)'; ctx.lineWidth = 1.4; ctx.stroke(); ctx.strokeStyle = C.cream; ctx.lineWidth = 1.9 * u; for (const [p, q] of [[-9.5, -8.5], [1.5, -8.5], [-9.5, 1.5], [1.5, 1.5]]) ctx.strokeRect(x3 + c.h / 2 + p * u, y3 + d3 + c.h / 2 + q * u, 8 * u, 7 * u); ctx.restore(); if (a > .6) hit('find', 'Find a painting', x3, y3, c.h, c.h, openFinder) }
  const sv = view === 'street' ? 1 - ease(vt) : from === 'street' ? ease(vt) : 1, w = c.h * 1.86, bx = x - w - 7; L.cr.left = bx; if (sv > .01 && !(dusk && dusk.t > .3)) { const e = isDown('street') ? 1.5 : 0; ctx.save(); ctx.globalAlpha = a * sv; ctx.fillStyle = 'rgba(40,20,32,.62)'; rr(bx, y + e, w, c.h, c.h / 2); ctx.fill(); ctx.strokeStyle = 'rgba(248,234,208,.45)'; ctx.lineWidth = 1.4; ctx.stroke(); ctx.strokeStyle = C.cream; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(bx + 19 * u, y + e + c.h / 2 - 6 * u); ctx.lineTo(bx + 13 * u, y + e + c.h / 2); ctx.lineTo(bx + 19 * u, y + e + c.h / 2 + 6 * u); ctx.stroke(); text('Street', bx + w / 2 + 7 * u, y + c.h / 2 + e, 18 * u, C.cream, 'center', 500); ctx.restore(); if (a * sv > .6) hit('street', 'Back to the street', bx, y, w, c.h, leave) }
}
const PILL = () => { const h = L.cr.h - 6; return { x: 8, y: L.cr.y + 3, w: Math.min(W - (W < 372 ? 2 : 3) * (L.cr.h + 7) - 16, 252), h } };
function townPills(a) {
  const { x, y, w, h } = PILL(), ks = Object.keys(LEVELS), cw = w / ks.length; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(40,20,32,.62)'; rr(x, y, w, h, h / 2); ctx.fill();
  ks.forEach((k, i) => { const on = town === k; if (on) { ctx.fillStyle = 'rgba(125,74,85,.95)'; rr(x + i * cw + 3, y + 3, cw - 6, h - 6, h / 2); ctx.fill(); ctx.strokeStyle = C.ochre; ctx.lineWidth = 1.5; ctx.stroke() } text(STREETS[k], x + (i + .5) * cw, y + h / 2, Math.min(17, cw * .235), C.cream, 'center', on ? 500 : 400); if (a > .6) hit('town-' + k, STREETS[k] + ' street' + (on ? ', chosen' : ''), x + i * cw, y, cw, h, () => { if (town === k) return; setTown(k); keep(); tell(TOWN[k]); hush = now + 4.5; save() }) }); ctx.restore();
}
let hush = 0;
function chevron(id, label, x, y, w, h, dir, a) {
  const on = press && press.kind === 'walk' && press.dir === dir || keys.has(dir > 0 ? 'ArrowRight' : 'ArrowLeft'), d = on ? 1.5 : 0; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = on ? 'rgba(125,74,85,.92)' : 'rgba(40,20,32,.72)'; rr(x, y + d, w, h, 14); ctx.fill(); ctx.strokeStyle = 'rgba(248,234,208,.5)'; ctx.lineWidth = 1.5; ctx.stroke(); ctx.strokeStyle = C.cream; ctx.lineWidth = 3; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x + w / 2 - dir * 5, y + h / 2 - 9 + d); ctx.lineTo(x + w / 2 + dir * 5, y + h / 2 + d); ctx.lineTo(x + w / 2 - dir * 5, y + h / 2 + 9 + d); ctx.stroke(); ctx.restore();
  if (a > .6) hit(id, label, x, y, w, h, () => { Street.P.goal = nextStop(dir) }, { kind: 'walk', dir });
}
function drawStreet() {
  Street.draw(ctx, hang); ctx.imageSmoothingQuality = 'high'; if (intro) drawIntro(); const a = (intro ? 1 - intro.a : 1) * (intro && !intro.go ? 0 : 1) * (view === 'street' ? ramp(vt, .55, 1) : 1 - ramp(vt, 0, .3)); if (a <= .01) return; townPills(a);
  const B = L.btn, h = B.h, y = H - 12 - h, w = Math.min(W - 24, 560), x = (W - w) / 2, s = h + 6, q = Street.near(), dq = q ? Math.abs(Street.P.x - q.stop) : 1e9, sd = sideStops().filter(z => Math.abs(z.stop - Street.P.x) < 46 && Math.abs(z.stop - Street.P.x) < dq).sort((a, b) => Math.abs(a.stop - Street.P.x) - Math.abs(b.stop - Street.P.x))[0], at = !sd && dq < 60 && q, [r0, r1] = Street.range, u = Street.P;
  const g = ctx.createLinearGradient(0, y - 74, 0, H); g.addColorStop(0, 'rgba(32,18,40,0)'); g.addColorStop(.6, `rgba(32,18,40,${.6 * a})`); g.addColorStop(1, `rgba(32,18,40,${.82 * a})`); ctx.fillStyle = g; ctx.fillRect(0, y - 74, W, H);
  if (u.x > r0 + 14) chevron('left', 'Walk left', x, y, s, h, -1, a); if (u.x < r1 - 14) chevron('right', 'Walk right', x + w - s, y, s, h, 1, a);
  const bx = x + s + 8, bw = w - 2 * s - 16, room = H - Street.ground - 44 * Street.scale > h + 52;
  if (at) { const e = ES[at.ev]; if (room) { ctx.save(); ctx.globalAlpha = a; const f = clamp(W * .05, 17, 21); text(e.art.label[0], W / 2, y - 36, f, C.cream, 'center', 500); text(e.art.label[1], W / 2, y - 14, f * .8, C.soft, 'center', 400, 'i'); ctx.restore() } button('up', S.done && S.stage === 'rest' ? 'See it again' : S.stage === 'look' ? 'Step up to it' : 'Go on with it', bx, y, bw, h, stepUp, true, a) }
  else if (sd) { if (room) { ctx.save(); ctx.globalAlpha = a; text(LITTLE[sd.id][0], W / 2, y - 26, clamp(W * .05, 17, 21), C.cream, 'center', 500); ctx.restore() } button('up', LITTLE[sd.id][1], bx, y, bw, h, sd.open, true, a) }
  else {
    if (room) drawMsg(W * .06, y - 42, W * .88, 36, a); const left = Street.spots.filter(q => !q.done), next = [...left, ...sideStops().map(z => ({ stop: z.stop, item: { name: LITTLE[z.id][2] } }))].sort((p, q) => p.stop - q.stop), to = next.find(q => q.stop > u.x + 10) || left[0]; if (Math.abs(u.v) < 4 && u.goal === null) button('on', to ? 'Walk to ' + to.item.name : u.x < r1 - 200 ? 'Walk to the river' : 'Walk back home', bx, y, bw, h, () => { if (to) walkTo(to); else walkTo({ stop: u.x < r1 - 200 ? r1 : homeX() }) }, true, a);
  }
  if (window.Side) Side.captions = !room;
  if (window.Side && view === 'street' && vt >= 1 && !intro) for (const h of Side.hits(W, H)) hit(h.id, h.label, h.x, h.y, h.w, h.h, h.fn, { back: true });
  if (view === 'street' && !intro) for (const q of Street.spots) { const b = Street.boxOf(q, ES[q.ev].art.aspect); if (b.x + b.w > 10 && b.x < W - 10) hit('paint' + q.ev, ES[q.ev].art.label.join(', ') + (q.done ? ', visited' : ''), b.x, b.y, b.w, b.h, () => q === at ? stepUp() : walkTo(q), { back: true }) }
}
function draw() {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.imageSmoothingQuality = 'high'; hits = [];
  if (!ready) { ctx.fillStyle = '#2a1a2b'; ctx.fillRect(0, 0, W, H); text('Lighting the lamps…', W / 2, H / 2, clamp(W * .05, 16, 22), C.cream); return twin() }
  if (view === 'street' || from === 'street' && vt < 1) {
    drawStreet(); if (view === 'street' && vt >= 1) { if (!intro || intro.go) corner(intro ? 1 - intro.a : 1); if (finder) drawFinder(); const vl = veil(); if (vl > .005) { ctx.fillStyle = `rgba(30,16,32,${vl})`; ctx.fillRect(0, 0, W, H); hits = [] } ring(); return twin() }
    ctx.save(); ctx.globalAlpha = view === 'street' ? 1 - ramp(vt, .1, .85) : ramp(vt, .08, .8); drawWall(); ctx.restore();
  } else drawWall();
  const near = 1 - ease((Z.k - 1) / .35), r = drawPainting(), P = L.panel, B = L.btn, all = S.stage;
  const lk = shown('look') * near * (dusk ? 1 - ramp(dusk.t, 0, .6) : 1), rm = shown('remember'), rd = shown('read'), jn = shown('join'), rs = shown('rest');
  if (rm > .01 || dusk && dusk.n) drawRemember(rm);
  drawPoem(); if (rd > .01) drawWords(rd); if (view === 'join' || spot || spark) drawSpot(r);
  if (lk > .01) {
    const y = P.y, lab = !peek; if (lab) { ctx.save(); ctx.globalAlpha = lk; let fl = L.fsMsg * 1.2; font(fl, 500); fl *= Math.min(1, P.w / ctx.measureText(ART.label[0]).width); text(ART.label[0], P.x + P.w / 2, y + 14, fl, C.cream, 'center', 500); text(ART.label[1], P.x + P.w / 2, y + 14 + L.fsMsg * 1.2, Math.max(15, L.fsMsg * .8), C.soft, 'center', 400, 'i'); ctx.restore() }
    const my = y + (lab ? 24 + L.fsMsg * 1.8 : 6), pick = lab && S.stage === 'look', ph = clamp(H * .06, 34, 44), py = B.y - ph - 12; drawMsg(P.x, my, P.w, Math.min(L.msgH, (pick ? py : B.y) - my - 6), lk);
    if (pick && view === 'look') { const ks = Object.keys(LEVELS), w = Math.min(P.w, 340), x = P.x + (P.w - w) / 2, cw = w / ks.length; ctx.save(); ctx.globalAlpha = lk; ctx.fillStyle = 'rgba(28,12,22,.42)'; rr(x, py, w, ph, ph / 2); ctx.fill(); ks.forEach((k, i) => { const on = S.level === k; if (on) { ctx.fillStyle = 'rgba(125,74,85,.95)'; rr(x + i * cw + 3, py + 3, cw - 6, ph - 6, ph / 2); ctx.fill(); ctx.strokeStyle = C.ochre; ctx.lineWidth = 1.6; ctx.stroke() } text(LEVELS[k].name, x + (i + .5) * cw, py + ph / 2, Math.min(19, ph * .46), C.cream, 'center', on ? 500 : 400); if (lk > .6) hit('level-' + k, LEVELS[k].name + ' evening' + (on ? ', chosen' : ''), x + i * cw, py, cw, ph, () => choose(k)) }); ctx.restore() }
    if (view === 'look') button(peek ? 'back' : 'dim', peek ? 'Back to it' : E.ready ? 'Dim the lights' : E.failed ? 'Try the picture again' : 'One moment…', P.x + (P.w - Math.min(P.w, 340)) / 2, B.y, Math.min(P.w, 340), B.h, peek ? backToIt : E.failed ? () => loadAll(cur) : dimLights, true, lk);
  }
  const puzzle = (a, v, mx, my, mw, mh, n, of, next, bx, by, bw) => {
    if (a <= .01) return; drawMsg(mx, my, mw, mh, a); if (view !== v || dusk) return; const w = Math.min(bw, 340), x = bx + (bw - w) / 2, busy = v === 'join' && (spark || spot && spot.t < 1.6);
    if (n >= of) { if (!busy) button('next', next, x, by, w, B.h, onward, true, a * (v === 'join' ? 1 : 1)) } else button('look', 'Look again', x + w * .14, by, w * .72, B.h, lookAgain, false, a);
  };
  puzzle(rm * (dusk ? 0 : 1), 'remember', P.x, P.y, P.w, L.msgH, S.placed.length, N, 'On to the poem', P.x, B.y, P.w);
  puzzle(rd, 'read', L.land ? P.x : L.M, L.readMsg.y, L.land ? P.w : W - 2 * L.M, L.readMsg.h, readDone() ? 1 : 0, 1, 'Back to the painting', L.land ? P.x : 0, L.land ? B.y : H - 14 - B.h, L.land ? P.w : W);
  puzzle(jn, 'join', P.x, P.y, P.w, L.msgH, S.joined.length, JOINS.length, 'Rest', P.x, B.y, P.w);
  if (rs > .01 && near > .01) { const late = view === 'rest' ? ramp(restT, 1.6, 3.4) : rs, w = L.land ? L.panel.w : Math.min(W - 24, 420), x = L.land ? L.panel.x : (W - w) / 2; button('home', 'Back to the street', x, L.restBtn, w * .56 - 5, B.h, leave, true, rs * late * near); button('again', 'Play it again', x + w * .56 + 5, L.restBtn, w * .44 - 5, B.h, again, false, rs * late * near) }
  corner(near * (view === 'street' ? 1 : 1));
  if (Z.k > 1.15 && Z.tk > 1) { const w = 170; button('out', 'Step back', (W - w) / 2, H - B.h - 18, w, B.h, stepBack, false, ease((Z.k - 1.15) / .4)); hits = hits.filter(h => h.id === 'out') }
  ring(); twin();
}
function ring() {
  if (nav && !press) { const h = view === 'street' && !finder ? !intro && !travel && !keys.size ? ahead() : null : here(); if (h) { const b = .75 + .25 * (calm ? 1 : breath()); ctx.save(); ctx.beginPath(); if (h.round) ctx.arc(h.x + h.w / 2, h.y + h.h / 2, 24, 0, TAU); else ctx.roundRect(h.x - 3, h.y - 3, h.w + 6, h.h + 6, 12); ctx.strokeStyle = 'rgba(43,21,32,.9)'; ctx.lineWidth = 7; ctx.stroke(); ctx.globalAlpha = b; ctx.strokeStyle = '#fff6e0'; ctx.lineWidth = 3.4; ctx.stroke(); ctx.restore() } }
  const f = document.activeElement; if (kbd && !nav && f && f.dataset && f.dataset.id) { const h = hits.find(q => q.id === f.dataset.id); if (h) { ctx.strokeStyle = '#2b1520'; ctx.lineWidth = 6; rr(h.x - 3, h.y - 3, h.w + 6, h.h + 6, 14); ctx.stroke(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke() } } }

let sig = '';
function placesForKeys() {
  if (!picked || typeof picked.w === 'string' || view !== 'remember') return []; const r = painting();
  return pieces.map(p => ({ id: 'place' + p.i, label: `Place: ${p.y + p.h / 2 < .4 ? 'high' : 'low'}, ${p.x + p.w / 2 < .35 ? 'left' : p.x + p.w / 2 > .6 ? 'right' : 'middle'}`, x: r.x + p.x * r.w, y: r.y + p.y * r.h, w: p.w * r.w, h: p.h * r.h, fn: () => { const q = piecePose(p, 'wall'); tryPiece(picked, q.x, q.y) } }));
}
function twin() {
  const extra = placesForKeys(), rooms = view === 'join' && ready && !spark ? JOINS.map((q, j) => { const b = boxAt(j); return { id: 'room' + j, label: 'Place in the painting: ' + q.name, ...b, fn: () => { const c = boxAt(j); tryJoin(sel, c.x + c.w / 2, c.y + c.h / 2) } } }) : [];
  const list = [...hits, ...extra, ...rooms], s = list.map(h => h.id + h.label + (h.x | 0) + '/' + (h.y >> 3)).join('|'); if (s === sig) return; sig = s;
  const old = new Map([...twins.children].map(b => [b.dataset.id, b]));
  for (const h of list) { let b = old.get(h.id); if (!b) { b = document.createElement('button'); b.type = 'button'; b.dataset.id = h.id; twins.append(b) } old.delete(h.id); b.onclick = () => { stir = now + 1; h.fn() }; b.setAttribute('aria-label', h.label); Object.assign(b.style, { left: h.x + 'px', top: h.y + 'px', width: h.w + 'px', height: h.h + 'px' }) }
  for (const b of old.values()) b.remove();
}

const at = e => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top } };
const away = (h, p) => Math.hypot(Math.max(h.x - p.x, 0, p.x - h.x - h.w), Math.max(h.y - p.y, 0, p.y - h.y - h.h));
const over = (r, p) => p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h;
function under(p) { let b = null, bd = 9; for (const h of hits) { if (h.back && b) continue; if (h.soft && !(picked && picked.w)) continue; const d = away(h, p); if (d < bd) { bd = d; b = h } } return b }
let second = null;
function drop() { const o = press && press.thing; if (o && o.drag) glide(o, o.isLine ? o.pos : 'tray', FEEL.drift * .7, null, .06); press = null; second = null }
cv.addEventListener('pointerdown', e => {
  e.preventDefault(); kbd = nav = false; touched = now; if (Music && (sound || airs) && !intro) Music.start(); if (!ready) return; const p = at(e); if (travel) return; if (finder) { const h = under(p); press = h ? { pid: e.pointerId, x: p.x, y: p.y, x0: p.x, y0: p.y, t: now, kind: 'button', id: h.id, over: true } : null; return } if (intro) { press = intro.go ? null : { pid: e.pointerId, x: p.x, y: p.y, x0: p.x, y0: p.y, t: now, kind: 'intro' }; return }
  if (view === 'street' && vt < 1) return; if (press) { if (press.kind === 'pan' || press.kind === 'wall') { if (view === 'look' || view === 'rest') { second = { id: e.pointerId, ...p, d0: Math.hypot(p.x - press.x, p.y - press.y), k0: Z.tk }; press.pinch = true } } return }
  try { cv.setPointerCapture(e.pointerId) } catch (x) { }
  const h = under(p), r = painting(), base = { pid: e.pointerId, x: p.x, y: p.y, x0: p.x, y0: p.y, t: now, moved: false };
  if (h && h.back) press = { ...base, kind: 'stroll', tap: h.fn };
  else if (h) press = { ...base, kind: h.kind && h.kind !== 'gap' ? h.kind : 'button', id: h.id, over: true, thing: h.thing, j: h.j, dir: h.dir, touch: e.pointerType !== 'mouse' };
  else if (view === 'street') press = { ...base, kind: 'stroll', ...(window.Touch ? Touch.press(p) : {}) };
  else if (Z.tk > 1) { press = { ...base, kind: 'pan' }; Z.vx = Z.vy = 0 }
  else if (over(r, p)) press = { ...base, kind: 'wall' };
});
cv.addEventListener('pointermove', e => {
  if (!press) { touched = now; if (e.pointerType === 'mouse') hover(at(e)); return } const p = at(e);
  if (second && (e.pointerId === second.id || e.pointerId === press.pid)) {
    if (e.pointerId === second.id) Object.assign(second, p); else Object.assign(press, p);
    const d = Math.hypot(second.x - press.x, second.y - press.y), mid = { x: (second.x + press.x) / 2, y: (second.y + press.y) / 2 }, r = painting(); if (Z.tk <= 1.001) { Z.x = Z.tx = clamp((mid.x - r.x) / r.w, 0, 1); Z.y = Z.ty = clamp((mid.y - r.y) / r.h, 0, 1) }
    Z.tk = clamp(second.k0 * d / Math.max(30, second.d0), 1, FEEL.zoomMax); keepIn(); return;
  }
  if (e.pointerId !== press.pid) return; const dx = p.x - press.x, dy = p.y - press.y; press.x = p.x; press.y = p.y; if (Math.hypot(p.x - press.x0, p.y - press.y0) > 9) press.moved = true;
  if (press.kind === 'pan') { const r = L.P, k = Z.tk; Z.tx -= dx / (r.w * k); Z.ty -= dy / (r.h * k); const dt = Math.max(.008, now - press.t); press.t = now; Z.vx = lerp(Z.vx, -dx / (r.w * k) / dt, .5); Z.vy = lerp(Z.vy, -dy / (r.h * k) / dt, .5); keepIn() }
  else if (press.thing && press.moved) carry(p); else if (press.kind === 'button' || press.kind === 'walk') { const h = hits.find(q => q.id === press.id); press.over = !!h && away(h, p) < 24 }
});
function carry(p) {
  const o = press.thing, up = press.touch ? (o.w && !o.src ? 34 : 38) : 0; if (o.m) return; picked = null;
  if (o.isLine) { o.drag = { x: L.read.x + (p.x - press.x0) * .35, y: p.y - (press.touch ? 26 : 0), s: L.read.fs, rel: () => relMove(o) }; return }
  if (press.kind === 'piece') { const t = piecePose(o, 'tray'), r = painting(), k = ramp(Math.max(0, p.y - up), t.y, L.land ? t.y - 1 : r.y + r.h), kk = over({ x: r.x - 20, y: r.y - 20, w: r.w + 40, h: r.h + 40 }, { x: p.x, y: p.y - up }) ? 1 : L.land ? 0 : k * .8; const s = o.drag ? o.drag.s : t.s; o.drag = { x: p.x, y: p.y - up, s: lerp(s, lerp(t.s, 1, kk), .3), rel: () => relPiece(o) } }
  else o.drag = { x: p.x, y: p.y - up, s: L.wfs, rel: () => relWord(o) };
}
function hover(p) {
  const h = ready && under(p), r = ready && view !== 'street' ? painting() : null, c = h ? (h.thing ? 'grab' : 'pointer') : r && over(r, p) && !dusk ? (view === 'look' || view === 'rest' ? (Z.tk > 1 ? 'move' : 'zoom-in') : picked || view === 'join' ? 'crosshair' : 'default') : view === 'street' && ready && !intro && !finder && window.Touch && Touch.points(p) ? 'pointer' : 'default'; if (cv.style.cursor !== c) cv.style.cursor = c;
}
cv.addEventListener('pointerup', e => {
  if (second && (e.pointerId === second.id || press && e.pointerId === press.pid)) { if (Z.tk < 1.25) stepBack(); press = null; second = null; return }
  if (!press || e.pointerId !== press.pid) return; const q = press, p = at(e), r = painting(); press = null;
  if (q.thing && q.thing.drag) {
    const o = q.thing, d = o.drag;
    if (q.kind === 'piece') return over({ x: r.x - 8, y: r.y - 8, w: r.w + 16, h: r.h + 16 }, d) ? tryPiece(o, d.x, d.y) : glide(o, 'tray', FEEL.drift * .7, null, .06);
    if (o.isLine) { let b = null, bd = L.read.fs * 1.3; for (const v of MOVERS) if (v !== o && !settled(v)) { const k = Math.abs(d.y - L.read.ys[v.pos]); if (k < bd) { bd = k; b = v } } return b ? swap(o, b) : glide(o, o.pos, FEEL.drift * .7, null, 0) }
    let b = null, bd = 46; for (const g of hits) if (g.kind === 'gap') { const k = away(g, d) + Math.abs(d.y - g.y - g.h / 2) * .4; if (k < bd) { bd = k; b = g } }
    return b ? tryWord(o, b.line) : glide(o, 'tray', FEEL.drift * .7, null, .06);
  }
  if (q.kind === 'intro') { if (intro && (intro.t > (intro.first ? 1.6 : .3) || hits.some(h => h.id === 'begin' && away(h, p) < 12))) begin(); return }
  if (q.kind === 'stroll') { if (now - q.t < (q.hold ? .5 : .3)) { if (q.tap) return q.tap(); const [a, b] = Street.range; Street.P.goal = clamp(Street.unit(p.x), a, b) } return }
  if (q.kind === 'walk' && now - q.t >= .3) return;
  if (q.kind === 'pan') { if (!q.moved) stepBack(); return }
  if (q.kind === 'wall') { if (q.moved && !(S.stage === 'join' && view === 'join') && !picked) return; return touchWall(p, r) }
  if (q.kind === 'line' && q.moved) { if (over(r, { x: p.x, y: p.y - 26 })) { sel = q.j; tryJoin(q.j, p.x, p.y - 26) } return }
  const h = hits.find(z => z.id === q.id); if (h && away(h, p) < 24) h.fn();
});
function touchWall(p, r) {
  if (dusk || vt < 1) return;
  if (view === 'look' || view === 'rest') return stepCloser((p.x - r.x) / r.w, (p.y - r.y) / r.h);
  if (view === 'remember') { if (picked) tryPiece(picked, p.x, p.y); else if (S.placed.length < N) tell('First touch one of the things below.'); return }
  if (view === 'join' && S.joined.length < JOINS.length) tryJoin(sel, p.x, p.y);
}
cv.addEventListener('pointercancel', e => { if (press && e.pointerId === press.pid || second && e.pointerId === second.id) drop() });
cv.addEventListener('contextmenu', e => e.preventDefault());
let nav = false, kc = null, keyT = 0;
const MAIN = ['begin', 'shut', 'out', 'back', 'next', 'dim', 'home', 'up', 'on'], CORNER = /^(street|sound|air|find|town-.*|left|right|paint\d+|side-.*)$/;
const placesNow = () => {
  const r = painting(), spotAt = (id, x, y, fn) => ({ id, label: 'A place in the painting', x: x - 24, y: y - 24, w: 48, h: 48, round: true, fn });
  if (view === 'remember' && picked && typeof picked.w !== 'string') return [...pieces.filter(p => p.key === 'tray'), ...staying].map(p => { const q = piecePose(p, 'wall'); return spotAt('at' + p.i, clamp(q.x, r.x + 26, r.x + r.w - 26), clamp(q.y, r.y + 26, r.y + r.h - 26), () => tryPiece(picked, q.x, q.y)) });
  if (view === 'join' && S.joined.length < JOINS.length && !spark && !(spot && spot.t < 1.6)) return JOINS.map((q, j) => { const b = boxAt(j); return { j, ...spotAt('at' + j, b.x + b.w / 2, b.y + b.h / 2, () => tryJoin(sel, b.x + b.w / 2, b.y + b.h / 2)) } }).filter(q => !S.joined.includes(q.j)); return [];
};
function choices() {
  if (!ready || dusk || vt < 1 && view !== 'street') return []; if (finder) return hits.filter(h => /^(find\d+|see-.+|shut)$/.test(h.id)); if (Z.tk > 1) return hits.filter(h => h.id === 'out'); if (view === 'street') return [];
  const p = placesNow(); if (picked || p.length) return picked && (typeof picked.w === 'string' || picked.isLine) ? hits.filter(h => picked.isLine ? h.id.startsWith('mv') && h.id !== 'mv' + picked.i : h.id.startsWith('gap')) : p; return hits.filter(h => !CORNER.test(h.id) && !(view === 'read' && h.soft) && !(view === 'join' && h.id.startsWith('line')));
}
const mainOne = l => { for (const id of MAIN) { const h = l.find(h => h.id === id); if (h) return h } return null };
function here() { const l = choices(); if (!l.length) return null; let h = l.find(h => h.id === kc); if (!h) { h = mainOne(l) || (finder ? l.find(h => h.id === 'find' + cur) : null) || l.reduce((a, b) => b.y < a.y - 12 || b.y < a.y + 12 && b.x < a.x ? b : a); kc = h.id } return h }
function moveTo(dx, dy) {
  if (!nav) { nav = true; if (here()) return } const l = choices(), t = here(), h = t && l.find(q => q.id === t.id); if (!h) return; const m = q => [q.x + q.w / 2, q.y + q.h / 2], [x, y] = m(h); let b = null, bd = 1e9;
  if (dx) { const o = [...l].sort((p, q) => !p.round && Math.abs(m(p)[1] - m(q)[1]) > 20 ? m(p)[1] - m(q)[1] : m(p)[0] - m(q)[0] || m(p)[1] - m(q)[1]); b = o[(o.indexOf(h) + dx + o.length) % o.length] }
  else for (const q of l) if (q !== h) { const [a, c] = m(q), u = (c - y) * dy, v = Math.abs(a - x); if (u > 6 && u + 2.4 * v < bd) { bd = u + 2.4 * v; b = q } } if (b) kc = b.id;
}
function ahead() { return vt < 1 ? null : hits.find(h => h.id === 'up') || hits.find(h => h.id === 'on') }
function select() {
  if (view === 'street' && !finder) { nav = true; const h = ahead(); if (h) h.fn(); return }
  const l = choices(), m = mainOne(l); if (!nav) { nav = true; if (m && !finder) { kc = m.id; m.fn(); return } here(); return } const h = here(); if (h) h.fn();
}
addEventListener('keydown', e => {
  stir = now + 1; touched = now; const arrow = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key], go = e.key === ' ' || e.key === 'Enter', f = document.activeElement, twinOn = f && f.dataset && f.dataset.id; if (e.metaKey || e.ctrlKey || e.altKey) return; if (go && twinOn) { if (e.repeat) e.preventDefault(); return } if (arrow || go) { e.preventDefault(); if (twinOn) f.blur() }
  if (e.key === 'Tab') { kbd = true; nav = false; return } if (travel || !ready) return; if (intro) { if ((go || arrow || e.key === 'Escape') && !e.repeat) begin(); return } if (Music && (sound || airs)) Music.start();
  if (finder && e.key === 'Escape') { finder = null; return } if (arrow) { if (view === 'street' && !finder) { if (arrow[0]) { if (!keys.has(e.key)) keyT = now; keys.add(e.key); nav = true } return } if (view === 'join' && arrow[1] && S.joined.length < JOINS.length && !picked) { nav = true; for (let k = 1, j = sel; k <= JOINS.length; k++) { j = (j + arrow[1] + JOINS.length) % JOINS.length; if (!S.joined.includes(j)) { sel = j; break } } return } return moveTo(...arrow) }
  if (go) { if (!e.repeat) select(); return } if (e.key === 'Escape') { if (Z.tk > 1) stepBack(); else if (picked) { picked = null; retell() } else if (peek) backToIt(); else if (view !== 'street') leave() }
});
addEventListener('keyup', e => { if (keys.delete(e.key) && view === 'street' && now - keyT < .3 && !Street.P.goal) Street.P.goal = nextStop(e.key === 'ArrowRight' ? 1 : -1); stir = now + 1 });
addEventListener('blur', () => keys.clear());
document.addEventListener('visibilitychange', () => { if (document.hidden) { drop(); keys.clear(); if (ready) save() } if (Music) Music.hide(document.hidden) });

const state1 = () => ({ stage: S.stage, placed: [...S.placed], words: [...S.words], joined: [...S.joined], done: S.done, level: S.level, ...(E.edition ? { ed: E.edition } : {}), ...(MOVERS.length ? { order: MOVERS.map(o => o.pos) } : {}) });
const state = () => { keep(); return { v: 2, at: view === 'street' && !(intro && intro.then) ? 'street' : E.id, last: E.id, p: Street.place(Street.P.x), r: Street.place(Street.P.reach), sound, airs, town, level, chosen, side: window.Side ? Side.state() : undefined, walked: walked > 200, e: { ...BOOK } } };
function save() { try { localStorage.setItem(SAVE, JSON.stringify(state())) } catch (e) { } }
function restore(d) {
  Object.assign(S, { stage: 'look', placed: [], words: [], joined: [], done: false }); if (!d || typeof d !== 'object' || !['look', 'remember', 'read', 'join', 'rest'].includes(d.stage)) return;
  const ints = (a, n) => Array.isArray(a) ? [...new Set(a.filter(i => Number.isInteger(i) && i >= 0 && i < n))] : [], at = ['look', 'remember', 'read', 'join', 'rest'].indexOf(d.stage);
  S.stage = d.stage; S.done = !!d.done; S.placed = at > 1 ? pieces.map(p => p.i) : at === 1 ? ints(d.placed, N) : []; S.words = at > 2 ? WORDS.map(o => o.w) : at === 2 && Array.isArray(d.words) ? WORDS.map(o => o.w).filter(w => d.words.includes(w)) : []; S.joined = at > 3 ? JOINS.map((q, j) => j) : at === 3 ? ints(d.joined, JOINS.length) : [];
  if (MOVERS.length) mixUp(at > 2 ? MOVERS.map(o => o.i) : d.order);
  for (const p of pieces) p.key = S.stage === 'remember' && !S.placed.includes(p.i) ? 'tray' : 'wall'; for (const o of WORDS) if (S.words.includes(o.w)) { o.key = 'gap'; o.fill = 1 }
  sel = FIRST; if (S.joined.includes(sel)) sel = nextLine();
}

let plasterC = null, slowly = false, coarse = 1, coarseOn = false;
function size(soft) { W = cv.clientWidth || innerWidth; H = cv.clientHeight || innerHeight; dpr = Math.max(1, Math.min(3, devicePixelRatio || 1, Math.sqrt((slowly ? 1.3e6 : Street.quality > 2 ? 9e6 : 3.4e6) / (W * H)))); if (slowly && view === 'street' && vt >= 1) dpr = Math.min(dpr, Math.max(.7, Math.sqrt(.62e6 / (W * H)))); coarse = dpr; fit = {}; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); if (soft !== true) drop(); layout(); Street.layout(W, H, dpr); stir = now + 1 }
function plaster() {
  const c = document.createElement('canvas'), n = 160; c.width = c.height = n; const g = c.getContext('2d'); let s = 7; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < 1500; i++) { g.fillStyle = rnd() < .5 ? `rgba(255,226,206,${rnd() * .035})` : `rgba(14,2,10,${rnd() * .07})`; g.fillRect(rnd() * n, rnd() * n, 1 + rnd() * 3, .6 + rnd() * 1.2) } return c;
}
let last = 0;
let drawn = -9, was = 9, stir = 1;
function moving() {
  if (view === 'street' && vt >= 1) return !ready || press || msgT < 1 || intro || travel || finder && finder.a < 1 || Street.moving || Street.lively && !calm && now - touched < 90; const l = was; was = light; return !ready || dusk || press || spark || spot || vt < 1 || msgT < 1 || Math.abs(l - light) > .0004 || Z.k !== 1 || full > 0 && full < 1 || view === 'rest' && restT < 7 || [...pieces, ...WORDS, ...MOVERS].some(o => o.m || o.glow > 0 || o.fill > 0 && o.fill < 1);
}
let touched = 0, late = 0, count = 0, drawnAt = 0;
function frame(t) {
  if (window.Side && Side.busy) { last = t; keys.clear(); return requestAnimationFrame(frame) }
  if (slowly && ready && coarseOn !== (view === 'street' && vt >= 1)) { coarseOn = !coarseOn; size(true) }
  const gap = t - last, dt = clamp(gap / 1000, 0, .05); last = t; if (!(now - touched > 90 && view === 'street' && !intro && !Street.P.v)) step(dt); else listen(); if (press || keys.size) touched = now; const quiet = now - touched > 90 && view === 'street' && !intro && !Street.P.v; if (quiet) { now -= dt; if (t - drawnAt < 30000) return requestAnimationFrame(frame) }
  const idle = view === 'street' && vt >= 1 && !Street.P.v && !press && msgT >= 1 && !intro;
  const slow = view === 'street' ? (calm || Street.quality < 2 ? .5 : .045) : S.stage === 'look' || view === 'rest' || view === 'look' ? .5 : .045;
  const m = moving(); if (m) stir = now + .6; if (now < stir && !(idle && t - drawnAt < 30) || now - drawn > slow || quiet) { drawn = now; drawnAt = t; draw() }
  if (m && gap > 4 && gap < 400) { late = lerp(late, gap, .04); if (++count > 60 && late > 30 && !window.EVENING_DEBUG.steady) easeOff() } requestAnimationFrame(frame);
}
function easeOff() {
  count = 0; late = 16; if (Street.quality > 0) { Street.quality--; if (dpr * dpr * W * H > 3.5e6) size(true) } else if (!slowly) { slowly = true; size(true) }
}
const load = (e, k, src) => new Promise((ok, no) => { if (e.im[k]) return ok(); const i = new Image(); i.onload = () => { e.im[k] = i; stir = now + 1; ok() }; i.onerror = no; i.src = src });
function loadAll(i) {
  const e = ES[i], d = 'art/' + e.id + '/'; e.im = e.im || {}; if (e.ready || e.busy) return; e.busy = true; e.failed = false; const mine = i; for (const o of ES) if (o !== e && o.ready && o !== E) { o.im = { small: o.im.small }; o.ready = false }
  Promise.all([load(e, 'full', d + 'painting.jpg'), load(e, 'cleared', d + 'cleared.jpg'), ...e.pieces.map((p, k) => load(e, 'p' + k, d + p.src + '.png'))]).then(() => { e.ready = true }, () => { e.failed = true }).then(() => { e.busy = false; if (E === e) { images = e.im; fit = {} } stir = now + 1 });
}
function start(data) {
  let d = data && (data.v === 2 || data.stage) ? data : null; if (!d) try { d = JSON.parse(localStorage.getItem(SAVE) || 'null') || JSON.parse(localStorage.getItem(OLD) || 'null') } catch (e) { }
  if (!d || typeof d !== 'object') d = {}; if (d.stage) d = { v: 2, at: d.stage === 'look' || d.stage === 'rest' ? 'street' : 'bedroom', last: 'bedroom', e: { bedroom: { ...d, level: 'medium' } } };
  const e = d.e && typeof d.e === 'object' ? d.e : {}; for (const q of ES) if (e[q.id] && typeof e[q.id] === 'object') BOOK[q.id] = (e[q.id].ed || 0) === (q.edition || 0) ? e[q.id] : { stage: 'look', done: !!e[q.id].done, level: e[q.id].level };
  sound = d.sound !== false; airs = d.airs !== false; town = LEVELS[d.town] ? d.town : LEVELS[(e[d.last] || {}).level] ? e[d.last].level : 'medium'; chosen = !!d.chosen && !!LEVELS[d.level]; { const l = LEVELS[d.level] ? d.level : (e[d.last] || {}).level; level = chosen || l === 'full' ? l : 'quiet' }
  walked = d.walked ? 999 : 0;
  Street.town = Object.keys(LEVELS).indexOf(town); Street.init(() => document.createElement('canvas'), window.STREET, calm); if (window.Side) Side.init({ calm, street: Street, music: Music, save, get sound() { return sound }, get airs() { return airs }, toggleSound, toggleAir, twins, data: d.side }); const [a, b] = Street.range, P = Street.P; let i = Math.max(0, ES.findIndex(q => q.id === (d.at === 'street' ? d.last : d.at))); const was = v => { const l = [['home', 0], ['bedroom', 510], ['harvesters', 1346], ['jatte', 2286], ['quay', 3066]].filter(q => q[1] <= v).pop(); return l && Number.isFinite(v) ? [l[0], v - l[1]] : null }; P.x = Street.find(d.p || was(d.x)) ?? homeX(); if (d.at && d.at !== 'street') P.x = spotOf(i).stop; P.reach = Math.max(P.x, Street.find(d.r || was(d.reach)) ?? P.x); evening(); P.n = P.wantN; for (const l of Street.lamps) l.on = l.was = P.reach > l.x - Street.FEEL.lamp ? 1 : 0; for (const q of Street.spots) q.on = q.done ? 1 : 0;
  openBook(i); keep(); const inside = d.at && d.at !== 'street', live = data && data === d; if (!live) { const seen = !!d.v && (walked || inside); intro = { t: 0, a: calm ? 1 : 0, first: !seen, n: P.wantN, then: inside ? () => stepUp() : null } } if (inside && live) { view = from = S.stage; full = S.stage === 'remember' && E.ready ? 0 : 1; light = S.stage === 'remember' ? FEEL.room : 1; restT = 9 } vt = 1; size(); plasterC = plaster(); if (intro) Street.open(intro.first ? Math.min(1150, Street.len * .33) : 0, 9); if (view === 'street') tell(walked > 200 ? '' : MSG.street); else retell(); oldMsg = ''; msgT = 1; new ResizeObserver(size).observe(cv); if (Music) { Music.turn(sound); Music.airOn(airs); Music.prepare(); tune() }
  const faces = ['400', '500', 'italic 400'].map(w => { try { return document.fonts.load(w + ' 20px Alegreya') } catch (e) { return null } });
  for (const q of ES) q.im = q.im || {}; const near = Street.spots.filter(q => q.ev === cur || Math.abs(q.x - P.x) < 1400 || intro && intro.first && Math.abs(q.x - P.x) < 2200); for (const q of near) q.asked = true; Promise.allSettled([...near.map(q => loadSmall(q.ev)), ...faces]).then(() => { Street.forget(); layout(); ready = true; images = E.im; stir = now + 1; loadAll(cur) });
  requestAnimationFrame(t => { last = t; frame(t) });
}
window.EVENING_DEBUG = { get ring() { if (!nav) return null; const h = view === 'street' && !finder ? ahead() : here(); return h && h.id }, get sel() { return sel }, get intro() { return intro }, get town() { return town }, get level() { return level }, begin(quick) { if (!intro) return; if (quick) { const f = intro.then; intro = null; Street.begin(); evening(); Street.P.n = Street.P.wantN; Street.step(5); if (f) { f(); vt = 1; from = view; if (S.stage === 'remember') { full = 0; light = FEEL.room } restT = 9 } } else begin() }, get ready() { return ready && !!E.ready }, S, Street, BOOK, get E() { return E }, get cur() { return cur }, get pieces() { return pieces }, get WORDS() { return WORDS }, get JOINS() { return JOINS }, get vt() { return vt }, state, get L() { return L }, painting, pPose, wPose, get hits() { return hits }, get view() { return view }, get peek() { return peek }, get picked() { return picked }, get msg() { return msg }, get busy() { return !!(dusk || vt < 1 || spark || pieces.some(p => p.m) || WORDS.some(o => o.m) || MOVERS.some(o => o.m)) }, get MOVERS() { return MOVERS }, get sel() { return sel }, Z, boxAt };
const grab = () => { try { window.focus() } catch (e) { } }; grab(); cv.addEventListener('pointerenter', grab); cv.addEventListener('pointerdown', grab);
window.claude?.hot?.snapshot(state);
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data);
}
