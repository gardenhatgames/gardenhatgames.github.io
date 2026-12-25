'use strict';
(function (root) {
  const TAU = Math.PI * 2, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), lerp = (a, b, t) => a + (b - a) * t, smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t) }, ease = t => { t = clamp(t, 0, 1); return t * t * t * (t * (t * 6 - 15) + 10) };
  const FEEL = { fade: .9, near: 96, stand: -72, caption: .6 };
  const C = { ink: '#2b4a5c', soft: '#5b7482', cream: '#fffaf0', sun: '#f3bd5a', sunD: '#c98c36', onSun: '#3a2414', mark: '#b5482c', sea: '#2b6b7a', seaL: '#5fa097', terra: '#dd9468', ochre: '#efc58b', rose: '#e2a08c', stone: '#f1e8d6', paper: 'rgba(255,250,238,.88)', line: 'rgba(52,84,102,.42)', chosen: 'rgba(250,208,142,.96)' };
  const SAY = { back: 'Venice', backL: 'Back to Venice', airOff: 'Turn the water sounds off', airOn: 'Turn the water sounds on' };

  const rnd = s => () => ((s = s * 16807 % 2147483647) - 1) / 2147483646;
  const shade = (h, k) => { const n = parseInt(h.slice(1), 16), f = v => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k); return `rgb(${f(n >> 16)},${f(n >> 8 & 255)},${f(n & 255)})` };
  const mix = (a, b, t) => { const p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = s => Math.round(lerp(p >> s & 255, q >> s & 255, t)); return `rgb(${f(16)},${f(8)},${f(0)})` };
  const grad = (g, x0, y0, x1, y1, ...c) => { const l = g.createLinearGradient(x0, y0, x1, y1); c.forEach((k, i) => l.addColorStop(i / (c.length - 1), k)); return l };
  const box = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h) };
  const shape = (g, c, p) => { g.fillStyle = c; g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill() };
  const oval = (g, c, x, y, rx, ry, a = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); g.fill() };
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, Math.max(0, Math.min(r, w / 2, h / 2))) };
  const font = (g, s, w = 400, it = '') => { g.font = `${it ? 'italic ' : ''}${w} ${s}px Alegreya, Georgia, 'Times New Roman', serif` };
  const text = (g, t, x, y, s, c, al = 'center', w = 400, it = '') => { font(g, s, w, it); g.fillStyle = c; g.textAlign = al; g.textBaseline = 'alphabetic'; g.fillText(t, x, y + s * .3) };
  function wrapped(g, t, w, s, wt, it) { font(g, s, wt, it); const out = ['']; for (const q of t.split(' ')) { const l = out[out.length - 1], n = l ? l + ' ' + q : q; if (g.measureText(n).width > w && l) out.push(q); else out[out.length - 1] = n } return out }
  const curve = (g, p, closed) => {
    const n = p.length, at = i => closed ? p[(i + n) % n] : p[clamp(i, 0, n - 1)]; g.moveTo(p[0][0], p[0][1]); for (let i = 0; i < (closed ? n : n - 1); i++) { const a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2); g.bezierCurveTo(b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, c[0], c[1]) }
  };
  const spring = (o, k, to, stiff, damp, dt) => { const v = k + 'v'; o[v] = (o[v] || 0) + ((to - o[k]) * stiff - (o[v] || 0) * damp) * dt; o[k] += o[v] * dt; return Math.abs(to - o[k]) + Math.abs(o[v]) * .1 };
  let glowC = null; const make = () => root.document.createElement('canvas');
  function halo(g, x, y, rx, ry, a) {
    if (a <= .005) return; if (!glowC) { glowC = make(); glowC.width = glowC.height = 128; const q = glowC.getContext('2d'), r = q.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,206,132,.95)'); r.addColorStop(.25, 'rgba(255,190,112,.5)'); r.addColorStop(.6, 'rgba(255,176,100,.14)'); r.addColorStop(1, 'rgba(255,170,96,0)'); q.fillStyle = r; q.fillRect(0, 0, 128, 128) }
    const k = g.globalAlpha; g.globalAlpha = k * a; g.drawImage(glowC, x - rx, y - ry, rx * 2, ry * 2); g.globalAlpha = k;
  }
  function afternoon(g, W, H, b, o = {}) {
    const hz = b * (o.shore ?? .62), k = Math.min(1.6, Math.max(W, H) / 700), r = rnd(o.seed || 5), sx = W * (o.sun ?? .7); box(g, grad(g, 0, 0, 0, hz, ...(o.sky || ['#6fabd3', '#b4d5e0', '#f6e6c4', '#fbdca8'])), 0, 0, W, hz + 1); let q = g.createRadialGradient(sx, hz * .55, 0, sx, hz * .55, Math.max(W, b) * .6); q.addColorStop(0, 'rgba(255,244,206,.95)'); q.addColorStop(1, 'rgba(255,240,200,0)'); g.fillStyle = q; g.fillRect(0, 0, W, hz);
    g.fillStyle = 'rgba(170,150,190,.50)'; for (let x = -20; x < W + 20;) { const w = (16 + r() * 40) * k, h = (8 + r() * 20) * k; g.fillRect(x, hz - h, w + 1, h); if (r() < .16) { oval(g, 'rgba(170,150,190,.50)', x + w / 2, hz - h, w * .42, w * .5); g.fillStyle = 'rgba(170,150,190,.50)' } if (r() < .12) { g.fillRect(x + w * .4, hz - h - 34 * k, 5 * k, 34 * k); shape(g, 'rgba(170,150,190,.50)', [[x + w * .4 - k, hz - h - 34 * k], [x + w * .4 + 2.5 * k, hz - h - 46 * k], [x + w * .4 + 6 * k, hz - h - 34 * k]]); g.fillStyle = 'rgba(170,150,190,.50)' } x += w }
    box(g, grad(g, 0, hz, 0, Math.max(b, hz + 1), ...(o.sea || ['#e8dcbc', '#9fd0c6', '#5aa9ae', '#3c8593'])), 0, hz, W, H - hz); for (let i = 0; i < 150; i++) { const u = r(), y = hz + u * (b - hz), s = r() < .6; g.globalAlpha = .12 + r() * .3; oval(g, s ? '#fff6d6' : '#2f7f8f', s ? sx + (r() + r() - 1) * W * (.12 + u * .3) : r() * W, y, (3 + u * 22 * r()) * k, (.6 + u * 1.8) * k) }
    for (let i = 0; i < (o.spots ?? 14); i++) { g.globalAlpha = .10 + r() * .18; const z = (8 + r() * 24) * k; oval(g, r() < .6 ? '#fff2cc' : r() < .5 ? '#f7cdb4' : '#c9ece4', r() * W, b * (.15 + r() * .8), z, z) } g.globalAlpha = 1;
  }
  const grain = (g, x, y, w, h, n, seed = 3, a = 1) => { const r = rnd(seed); for (let i = 0; i < n; i++) { g.fillStyle = r() < .5 ? `rgba(255,240,214,${(.04 + r() * .06) * a})` : `rgba(50,30,50,${(.03 + r() * .05) * a})`; const q = 10 + r() * w * .13; g.fillRect(x + r() * (w - q), y + r() * (h - 8), q, 2 + r() * 9) } };
  const kit = { TAU, clamp, lerp, smooth, ease, rnd, shade, mix, grad, box, shape, oval, rr, font, text, wrapped, curve, spring, halo, afternoon, grain, C };

  const acts = new Map(); let io = null, places = [], pending = null, clock = 0, saved = {};
  function init(o) { io = o; saved = o.data && typeof o.data === 'object' ? o.data : {}; for (const a of acts.values()) { try { a.restore && a.restore(saved[a.id] && typeof saved[a.id] === 'object' ? saved[a.id] : {}) } catch (e) { } } settle() }
  function settle() { places = []; for (const it of io.street.items) for (const [id, x, o] of it.side || []) if (acts.has(id)) places.push({ a: acts.get(id), y: 0, ...o, x: it.x + x, it, cap: 0 }); for (const a of acts.values()) if (a.place) { const p = a.place(io.street.items); if (p) places.push({ a, y: 0, ...p, cap: 0 }) } }
  const calm = () => !!(io && io.calm), still = p => p.a.shown && !p.a.shown();
  function street(g, a0, a1, n) { if (!io) return; for (const p of places) if (p.x > a0 - 130 && p.x < a1 + 130 && !still(p)) { g.save(); if (p.y) g.translate(0, p.y); p.a.street(g, p.x, n, calm() ? 0 : clock, p); g.restore() } }
  const stop = p => { const [a, b] = io.street.range; return clamp(p.x + (p.stand ?? p.a.stand ?? FEEL.stand), a, b) };
  let stirring = false;
  function step(dt) {
    clock += dt; if (!io) return; const P = io.street.P; stirring = !!pending; for (const p of places) { const on = p.a.caption && !still(p) && Math.abs(P.x - stop(p)) < FEEL.near && Math.abs(P.v) < 30 ? 1 : 0; if (p.cap !== on) { p.cap = clamp(p.cap + Math.sign(on - p.cap) * dt / FEEL.caption, 0, 1); stirring = true } }
    if (pending) { const s = stop(pending); if (P.goal === null && Math.abs(P.v) < 6) { const p = pending; pending = null; if (Math.abs(P.x - s) < 34) open(p) } else if (P.goal !== null && Math.abs(P.goal - s) > 1) pending = null }
    if (cur && !closing && shown < 1) stirring = true;
  }
  function visit(p) { const P = io.street.P, s = stop(p); if (Math.abs(P.x - s) < 34 && Math.abs(P.v) < 30) return open(p); P.goal = s; pending = p }
  function over(g, W, H) { if (typeof g === 'number') { H = W; W = g; g = root.document.getElementById('view').getContext('2d') }
    if (!io || cur && !closing) return []; const T = io.street, S = T.scale, out = [], area = p => { const b = p.box || p.a.box; return b[2] * b[3] }; for (const p of [...places].sort((a, b) => area(a) - area(b))) {
      if (still(p)) continue; const x = T.sx(p.x), b = p.box || p.a.box, w = Math.max(44, b[2] * S), h = Math.max(44, b[3] * S), cx = x + (b[0] + b[2] / 2) * S, cy = T.ground + (p.y + b[1] + b[3] / 2) * S; if (cx < -w || cx > W + w) continue;
      let q = { x: cx - w / 2, y: cy - h / 2, w, h }; if (p.cap > .01 && Side.captions) { const s = clamp(W * .042, 16, 19), t = p.a.caption; font(g, s, 400, 'i'); const tw = g.measureText(t).width + s * 1.7, th = s * 1.9, tx = clamp(cx - tw / 2, 6, W - tw - 6), ty = Math.max(64, T.ground + (p.y + b[1]) * S - th - 9 + (1 - smooth(p.cap)) * 5); g.save(); g.globalAlpha = smooth(p.cap); g.fillStyle = C.paper; rr(g, tx, ty, tw, th, th / 2); g.fill(); text(g, t, tx + tw / 2, ty + th / 2, s, C.ink, 'center', 400, 'i'); g.restore(); if (p.cap > .6) { const y = Math.min(q.y, ty), l = Math.min(q.x, tx); q = { x: l, y, w: Math.max(q.x + q.w, tx + tw) - l, h: q.y + q.h - y } } }
      out.push({ id: 'side-' + p.a.id, label: p.a.label, ...q, fn: () => visit(p) });
    } return out;
  }

  let cv = null, g = null, twins = null, cur = null, act = null, shown = 0, closing = false, raf = 0, last = 0, awake = 0, W = 0, H = 0, D = 1, slow = false, late = 16, seen = 0, fingers = new Map(), down = null, hits = [], sig = '', layers = new Map(), kbd = false, before = null, v = null;
  function build() {
    const d = root.document; cv = make(); Object.assign(cv.style, { position: 'fixed', left: 0, top: 0, width: '100%', height: '100%', display: 'block', touchAction: 'none', userSelect: 'none', webkitUserSelect: 'none', webkitTouchCallout: 'none', webkitTapHighlightColor: 'transparent', opacity: 0, zIndex: 2 }); cv.setAttribute('aria-hidden', 'true'); g = cv.getContext('2d');
    twins = d.createElement('div'); twins.className = 'side-twins'; d.body.append(cv); d.body.append(twins); cv.addEventListener('pointerdown', onDown); cv.addEventListener('pointermove', onMove); cv.addEventListener('pointerup', onUp); cv.addEventListener('pointercancel', e => { const f = fingers.get(e.pointerId); if (f) { fingers.delete(e.pointerId); if (f.act && act && act.up) act.up(f, v, true); if (down === f) down = null } }); cv.addEventListener('contextmenu', e => e.preventDefault());
    root.addEventListener('keydown', onKey, true); root.addEventListener('keyup', onKeyUp, true); root.addEventListener('resize', () => { if (cur) size() }); root.addEventListener('blur', () => { if (act && act.blur) act.blur(v) });
  }
  const view = () => ({
    get W() { return W }, get H() { return H }, get now() { return clock2 }, calm: calm(), land: false, top: 0, kit, place: cur, io, street: io.street,
    hit: (id, label, x, y, w, h, fn, o) => { hits.push({ id, label, x, y, w, h, fn, ...o }) }, button, say, message, layer, wake() { awake = clock2 + .3 }, close, save: () => io.save && io.save(), down: id => !!(down && down.id === id && down.over),
    bus: () => { try { return io.music && io.music.bus ? io.music.bus() : null } catch (e) { return null } }, cursor(c) { if (cv.style.cursor !== c) cv.style.cursor = c }, sound,
  });
  let clock2 = 0, msg = '', oldMsg = '', msgT = 1;
  function open(p) {
    if (cur) return; if (!cv) build(); cur = p; act = p.a; closing = false; shown = 0; clock2 = 0; msg = oldMsg = ''; msgT = 1; sig = ''; slow = false; late = 16; seen = 0; before = root.document.activeElement; cv.style.display = twins.style.display = 'block'; cv.style.pointerEvents = 'auto'; if (io.twins) io.twins.inert = true; v = view(); size(true); act.open(v); relay(); last = 0; awake = 1; cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
  }
  function close() { if (!cur || closing) return; closing = true; if (act.close) act.close(v); fingers.clear(); down = null; if (io.save) io.save(); if (io.twins) io.twins.inert = false; cv.style.pointerEvents = 'none'; awake = clock2 + 9 }
  function gone() { cur = act = null; closing = false; shown = 0; cv.style.opacity = 0; cv.style.display = twins.style.display = 'none'; for (const c of layers.values()) c.width = c.height = 1; layers.clear(); cv.width = cv.height = 1; for (const b of [...twins.children]) b.remove(); sig = ''; hits = []; v = null; if (before && before.focus) before.focus() }
  function size(first) { W = root.innerWidth; H = root.innerHeight; D = clamp(root.devicePixelRatio || 1, 1, 2.5); D = Math.min(D, Math.sqrt((slow ? 1.2e6 : 3.2e6) / (W * H))); cv.width = Math.round(W * D); cv.height = Math.round(H * D); for (const c of layers.values()) c.width = c.height = 1; layers.clear(); if (first !== 'soft') { const f = [...fingers.values()]; fingers.clear(); down = null; if (first !== true && act.up) for (const q of f) if (q.act) act.up(q, v, true) } if (first !== true) relay(); awake = clock2 + .5 }
  function relay() { v.land = W > H * 1.05 && W >= 540; v.cr = { h: H < 430 ? 36 : 44, y: H < 430 ? 6 : 8 }; v.top = v.cr.y + v.cr.h + 6; v.btn = { h: clamp(H * .075, 46, 56), fs: clamp(H * .03, 19, 22) }; v.fs = clamp(Math.min(W * .05, H * .034), 18, 24); v.land && (v.fs = clamp(H * .032, 18, 24)); if (act.layout) act.layout(v) }
  function layer(k, w, h, paint, q = 1) { let c = layers.get(k); if (!c) { c = make(); const d = D * q; c.width = Math.max(1, Math.ceil(w * d)); c.height = Math.max(1, Math.ceil(h * d)); const l = c.getContext('2d'); l.scale(d, d); layers.set(k, c); paint(l, w, h) } return c }
  function frame(t) {
    if (!cur) return; const gap = last ? t - last : 16, dt = clamp(gap / 1000, 0, .05); last = t; clock2 += dt; if (closing) clock += dt; const to = closing ? 0 : 1; if (shown !== to) { shown = clamp(shown + Math.sign(to - shown) * dt / (calm() ? .35 : FEEL.fade), 0, 1); cv.style.opacity = smooth(shown); awake = Math.max(awake, clock2 + .1); if (closing && shown <= 0) return gone() }
    msgT = Math.min(1, msgT + dt / .8); const m = act.step(dt, v) || msgT < 1 || fingers.size; if (m) awake = Math.max(awake, clock2 + .12);
    if (clock2 <= awake) { draw(); if (gap > 4 && gap < 400) { late = lerp(late, gap, .05); if (++seen > 70 && late > 34 && !slow && !Side.steady) { slow = true; size('soft') } } } else { late = 16; seen = Math.min(seen, 40) } raf = requestAnimationFrame(frame);
  }
  function draw() { g.setTransform(D, 0, 0, D, 0, 0); g.globalAlpha = 1; g.imageSmoothingQuality = 'high'; hits = []; act.draw(g, v); corner(); ring(); twin() }

  function say(t) { if (t === msg) return; oldMsg = msg; msg = t; msgT = 0; const s = root.document.getElementById('say'); if (s) s.textContent = t; awake = Math.max(awake, clock2 + 1) }
  function message(x, y, w, h, al = 1, big = 1) {
    const one = (t, k) => { if (!t || k <= .01) return; let s = v.fs * big, l = wrapped(g, t, w - s * 1.4, s, 400); while (l.length * s * 1.22 > h + 2 && s > 15) { s -= .5; l = wrapped(g, t, w - s * 1.4, s, 400) } g.save(); g.globalAlpha = k * al; const lw = Math.max(...l.map(q => g.measureText(q).width)) + s * 1.4, lh = l.length * s * 1.22 + s * .7; g.fillStyle = C.paper; rr(g, x + (w - lw) / 2, y + (h - lh) / 2, lw, lh, Math.min(14, lh / 2)); g.fill(); l.forEach((q, i) => text(g, q, x + w / 2, y + h / 2 + (i - (l.length - 1) / 2) * s * 1.22, s, C.ink)); g.restore() };
    one(oldMsg, 1 - smooth(msgT / .45)); one(msg, smooth((msgT - .4) / .6));
  }
  function button(id, label, x, y, w, h, fn, main, a = 1, o = {}) {
    if (a <= .01) return; const d = o.on || v.down(id) ? 1.5 : 0; g.save(); g.globalAlpha *= a; if (main) { g.fillStyle = C.sunD; rr(g, x, y + 3, w, h, 14); g.fill(); g.fillStyle = C.sun; rr(g, x, y + d, w, h, 14); g.fill() } else { g.fillStyle = o.chosen ? C.chosen : C.paper; rr(g, x, y + d, w, h, 14); g.fill(); g.strokeStyle = o.chosen ? C.sunD : C.line; g.lineWidth = 1.5; g.stroke() }
    let fs = v.btn.fs; font(g, fs, 500); const tw = g.measureText(label).width; if (tw > w - 18) fs *= (w - 18) / tw; text(g, label, x + w / 2, y + h / 2 + d, fs, main ? C.onSun : C.ink, 'center', 500); g.restore(); if (a > .6) v.hit(id, label, x, y, w, h, fn, o);
  }
  function corner() {
    const c = v.cr, u = c.h / 44, y = c.y, x = W - 8 - c.h, x2 = x - c.h - 7, w = c.h * 2.14, x3 = x2 - w - 7, round = (id, a, ww) => { const d = v.down(id) ? 1.5 : 0; g.fillStyle = C.paper; rr(g, a, y + d, ww, c.h, c.h / 2); g.fill(); g.strokeStyle = C.line; g.lineWidth = 1.4; g.stroke(); return y + c.h / 2 + d }, slash = (m, n) => { g.globalAlpha = 1; g.strokeStyle = '#fffaf0'; g.lineWidth = 6 * u; g.beginPath(); g.moveTo(m - 12 * u, n + 12 * u); g.lineTo(m + 12 * u, n - 12 * u); g.stroke(); g.strokeStyle = C.mark; g.lineWidth = 2.6 * u; g.stroke() };
    g.save(); g.lineCap = 'butt'; g.lineJoin = 'miter'; let n = round('s-sound', x, c.h), m = x + c.h / 2; g.globalAlpha = io.sound ? 1 : .62; g.fillStyle = g.strokeStyle = C.ink; g.lineWidth = 2.2 * u; g.beginPath(); g.moveTo(m - 4.6 * u, n + 8 * u); g.lineTo(m - 4.6 * u, n - 9 * u); g.lineTo(m + 8 * u, n - 11.5 * u); g.lineTo(m + 8 * u, n + 5.4 * u); g.stroke(); g.lineWidth = 3.6 * u; g.beginPath(); g.moveTo(m - 4.6 * u, n - 7.6 * u); g.lineTo(m + 8 * u, n - 10.1 * u); g.stroke(); for (const [p, q] of [[-7.6, 8.2], [5, 5.6]]) oval(g, C.ink, m + p * u, n + q * u, 4.2 * u, 3.2 * u, -.35); if (!io.sound) slash(m, n);
    g.globalAlpha = 1; n = round('s-air', x2, c.h); m = x2 + c.h / 2; g.globalAlpha = io.airs ? 1 : .62; g.fillStyle = g.strokeStyle = C.ink; g.lineWidth = 2 * u; g.lineJoin = 'round'; g.beginPath(); g.moveTo(m - 6 * u, n + 5 * u); g.lineTo(m - 9 * u, n + 10 * u); g.lineTo(m - u, n + 6 * u); g.fill(); rr(g, m - 11 * u, n - 9 * u, 22 * u, 15 * u, 6 * u); g.stroke(); for (const q of [-5, 0, 5]) oval(g, C.ink, m + q * u, n - 1.5 * u, 1.5 * u, 1.5 * u); if (!io.airs) slash(m, n);
    g.globalAlpha = 1; n = round('s-street', x3, w); g.strokeStyle = C.ink; g.lineWidth = 2.2; g.beginPath(); g.moveTo(x3 + 19 * u, n - 6 * u); g.lineTo(x3 + 13 * u, n); g.lineTo(x3 + 19 * u, n + 6 * u); g.stroke(); text(g, SAY.back, x3 + w / 2 + 7 * u, n, 18 * u, C.ink, 'center', 500); g.restore(); v.left = x3 - 8;
    v.hit('s-street', SAY.backL, x3, y, w, c.h, close); v.hit('s-air', io.airs ? SAY.airOff : SAY.airOn, x2, y, c.h, c.h, () => { io.toggleAir(); awake = clock2 + .3 }); v.hit('s-sound', io.sound ? 'Turn the music off' : 'Turn the music on', x, y, c.h, c.h, () => { io.toggleSound(); awake = clock2 + .3; if (act.toggled) act.toggled(v) });
  }
  function ring() { const f = root.document.activeElement; if (kbd && f && f.dataset && f.dataset.side) { const h = hits.find(q => q.id === f.dataset.side); if (h) { g.strokeStyle = C.ink; g.lineWidth = 6; rr(g, h.x - 3, h.y - 3, h.w + 6, h.h + 6, 14); g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = 3; g.stroke() } } }
  function twin() {
    const list = closing ? [] : hits.filter(h => h.label), s = list.map(h => h.id + h.label + (h.x >> 2) + '/' + (h.y >> 3)).join('|'); if (s === sig) return; sig = s; const old = new Map([...twins.children].map(b => [b.dataset.side, b]));
    for (const h of list) { let b = old.get(h.id); if (!b) { b = root.document.createElement('button'); b.type = 'button'; b.dataset.side = h.id; Object.assign(b.style, { position: 'fixed', opacity: 0, pointerEvents: 'none', border: 0, padding: 0, margin: 0 }); b.addEventListener('focus', () => { awake = clock2 + .2 }); twins.append(b) } old.delete(h.id); b.onclick = () => { awake = clock2 + .3; h.fn && h.fn(true) }; b.setAttribute('aria-label', h.label); Object.assign(b.style, { left: h.x + 'px', top: h.y + 'px', width: h.w + 'px', height: h.h + 'px' }) } for (const b of old.values()) b.remove();
  }

  const away = (h, p) => Math.hypot(Math.max(h.x - p.x, 0, p.x - h.x - h.w), Math.max(h.y - p.y, 0, p.y - h.y - h.h));
  const under = p => { let b = null, bd = 9; for (const h of hits) { if (h.key) continue; const d = away(h, p) + (h.soft ? .01 : 0); if (d < bd) { bd = d; b = h } } return b };
  function wakeSound() { if (io.music && io.music.start && (io.sound || io.airs)) io.music.start() }
  function onDown(e) { e.preventDefault(); kbd = false; wakeSound(); if (!cur || closing || shown < .35) return; try { cv.setPointerCapture(e.pointerId) } catch (x) { } const f = { pid: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: clock2, touch: e.pointerType !== 'mouse', moved: false, vx: 0, vy: 0 }; awake = clock2 + .3; const h = under(f); if (h && h.fn && !h.drag) { if (down) return; f.id = h.id; f.over = true; down = f; fingers.set(e.pointerId, f); return } f.act = true; f.hit = h; fingers.set(e.pointerId, f); if (act.down) act.down(f, v) }
  function onMove(e) {
    const f = fingers.get(e.pointerId); if (!f) { if (e.pointerType === 'mouse' && cur && !closing) { const p = { x: e.clientX, y: e.clientY }, h = under(p); v.cursor(h && h.fn ? 'pointer' : act.hover && act.hover(p, v) || 'default') } return }
    const list = e.getCoalescedEvents ? e.getCoalescedEvents() : null; for (const q of list && list.length && f.act ? list : [e]) { f.px = f.x; f.py = f.y; f.x = q.clientX; f.y = q.clientY; if (Math.hypot(f.x - f.x0, f.y - f.y0) > 8) f.moved = true; if (f.act && act.move) act.move(f, v) } if (f.id) { const h = hits.find(q => q.id === f.id); f.over = !!h && away(h, f) < 24 } awake = clock2 + .3;
  }
  function onUp(e) { const f = fingers.get(e.pointerId); if (!f) return; fingers.delete(e.pointerId); f.x = e.clientX; f.y = e.clientY; awake = clock2 + .3; if (f.act) { if (act && act.up) act.up(f, v); return } down = null; const h = hits.find(q => q.id === f.id); if (h && away(h, f) < 24) h.fn() }
  function onKey(e) {
    if (!cur || closing) return; const hold = () => { e.preventDefault(); e.stopImmediatePropagation() }; awake = clock2 + .3; if (e.key === 'Escape') { hold(); if (!(act.back && act.back(v))) close(); return } if (e.metaKey || e.ctrlKey || e.altKey) return; wakeSound(); if (e.key === 'Tab') { kbd = true; e.stopImmediatePropagation(); return }
    const f = root.document.activeElement, on = f && f.dataset && f.dataset.side; if (on && (e.key === 'Enter' || e.key === ' ' && !act.ownSpace)) { e.stopImmediatePropagation(); return } if (act.key && act.key(e, v)) hold(); else e.stopImmediatePropagation();
  }
  function onKeyUp(e) { if (!cur) return; awake = clock2 + .3; if (act.keyup) act.keyup(e, v); if (e.stopImmediatePropagation) e.stopImmediatePropagation() }

  const made = new Map();
  function sound(k, fill, o = {}) {
    const b = v && v.bus(); if (!b || !b.running || !b.air) return null; const c = b.ctx; let q = made.get(k); if (!q || q.c !== c) { const sr = o.sr || 22050, d = fill(sr), u = c.createBuffer(1, d.length, sr); u.copyToChannel(d, 0); q = { c, u }; made.set(k, q) }
    const s = c.createBufferSource(), a = c.createGain(), t = c.currentTime; s.buffer = q.u; s.loop = !!o.loop; s.playbackRate.value = o.rate || 1; let end = s; if (o.lp) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.lp; s.connect(f); end = f } a.gain.value = o.loop ? 0 : o.gain ?? .5; end.connect(a); let out = a; if (o.pan != null && c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = o.pan; a.connect(p); out = p } out.connect(b.air); if (o.wet && b.wet) { const w = c.createGain(); w.gain.value = o.wet; out.connect(w).connect(b.wet) } s.start(t + .005);
    return { level(x, k = .3) { a.gain.setTargetAtTime(x, c.currentTime, k) }, stop(k = .3) { a.gain.setTargetAtTime(0, c.currentTime, k); s.stop(c.currentTime + k * 6) } };
  }

  const Side = root.Side = {
    kit, FEEL, steady: false, add(a) { acts.set(a.id, a) }, has: id => acts.has(id), init, settle, street, step, hits: over, captions: true, stops() { return io ? places.filter(p => !still(p)).map(p => ({ id: p.a.id, stop: stop(p), open: () => { pending = null; open(p) } })) : [] },
    thumb(id, g, x, y, w, h) { const p = places.find(p => p.a.id === id); if (!p) return; if (p.a.thumb) { g.save(); p.a.thumb(g, x, y, w, h); g.restore(); return } const b = p.box || p.a.box, k = Math.min(w / b[2], h / b[3]); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.translate(x + w / 2, y + h / 2); g.scale(k, k); g.translate(-b[0] - b[2] / 2, -b[1] - b[3] / 2); p.a.street(g, 0, io.street.P.n, 0, { ...p, x: 0, y: 0 }); g.restore() }, get stirring() { return stirring || !!(cur && closing) }, get busy() { return !!cur && !closing && shown >= 1 }, get open() { return cur ? act.id : null },
    state() { const o = {}; for (const a of acts.values()) if (a.state) o[a.id] = a.state(); return o }, visit: id => { const p = places.find(p => p.a.id === id); if (p) visit(p) }, show: id => { const p = places.find(p => p.a.id === id) || { a: acts.get(id), x: 0, y: 0, it: {} }; open(p) }, close,
    debug: { acts, get hits() { return hits }, get canvas() { return cv }, get v() { return v }, get shown() { return shown }, get places() { return places }, get act() { return act }, get msg() { return msg }, get layers() { return layers } },
  };
})(typeof self !== 'undefined' ? self : globalThis);
