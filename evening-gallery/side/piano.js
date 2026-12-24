'use strict';
(function (root) {
  const K = root.Side.kit, { clamp, lerp, smooth, shade, mix, grad, box, shape, oval, rr, text, font, wrapped, halo, C, TAU } = K;
  const FEEL = {
    damper: .078,
    change: .30,
    soft: .40, loud: .74,
    keyVel: .56,
    tune: .35,
    wet: .40, pan: .012, voices: 28,
    lamp: .7,
  };
  const LOW = 21, HIGH = 56;
  const WHITE = [0, 2, 4, 5, 7, 9, 11], OFF = { 1: -.10, 3: .10, 6: -.14, 8: 0, 10: .14 };
  const midiOf = i => 12 * Math.floor(i / 7) + WHITE[(i % 7 + 7) % 7], whiteOf = m => 7 * Math.floor(m / 12) + WHITE.filter(w => w <= m % 12).length - 1, isBlack = m => !WHITE.includes(m % 12);
  const hasBlack = i => ![2, 6].includes(i % 7);
  const CODES = ['KeyA', 'KeyW', 'KeyS', 'KeyE', 'KeyD', 'KeyF', 'KeyT', 'KeyG', 'KeyY', 'KeyH', 'KeyU', 'KeyJ', 'KeyK', 'KeyO', 'KeyL', 'KeyP', 'Semicolon'], LETTERS = {}; for (const c of CODES) LETTERS[c] = c === 'Semicolon' ? ';' : c[3];

  let L = {}, pos = 38, want = 38, posv = 0, latch = true, foot = false, alone = false, letters = false, base = 60, keys = [], lit = [], dragX = null, played = 0, tuneMix = 1, allMix = 1, gains = null, backing = 0, chord = '', flame = 0, warned = false;
  const voices = [], holders = new Map(), byCode = new Map();
  const reset = () => { keys = Array.from({ length: 128 }, () => ({ d: 0, dv: 0, on: 0 })); lit = Array(12).fill(0) }; reset();

  const pedal = () => latch || foot;
  function sampleFor(b, m) {
    for (const d of [0, 3, -3, 6, -6, 9, -9]) { const q = m + d; if (q < 30 || q > 99) continue; const s = b.sample('felt', q); if (s && s.buf) return s } return null;
  }
  let body = null;
  function into(b) {
    const c = b.ctx; if (body && body.c === c && body.dry === b.dry) return body.on; const on = c.createGain(), send = c.createGain(); let end = on;
    if (c.createWaveShaper) { const w = c.createWaveShaper(), n = 4097, q = new Float32Array(n); for (let i = 0; i < n; i++) { const x = (i / (n - 1) * 2 - 1) * 5, a = Math.abs(x); q[i] = Math.sign(x) * (a < .9 ? a : .9 + .55 * Math.tanh((a - .9) / .55)) } w.curve = q; on.gain.value = .2; on.connect(w); end = w }
    send.gain.value = FEEL.wet; end.connect(b.dry); end.connect(send); send.connect(b.wet); body = { c, dry: b.dry, on }; return on;
  }
  function strike(m, vel, v) {
    const b = v.bus(); played++; if (!b || !v.io.sound) return; if (v.io.music && v.io.music.start && !b.running) v.io.music.start(); const s = sampleFor(b, m); if (!s) return; const c = b.ctx, t = c.currentTime + .002;
    for (const o of voices) if (o.m === m && !o.over) hush(o, t, .045); while (voices.filter(o => !o.over).length >= FEEL.voices) hush(voices.find(o => !o.over), t, .08);
    const src = c.createBufferSource(), a = c.createGain(), lp = c.createBiquadFilter(), pan = c.createStereoPanner ? c.createStereoPanner() : null; src.buffer = s.buf; src.playbackRate.value = 2 ** ((m - s.k) / 12); lp.type = 'lowpass'; lp.frequency.value = 900 + 5200 * vel ** .8; a.gain.setValueAtTime(vel, t); src.connect(lp).connect(a);
    let end = a; if (pan) { pan.pan.value = clamp(.02 + (m - 62) * FEEL.pan, -1, 1); a.connect(pan); end = pan } end.connect(into(b)); src.start(t); const o = { m, src, a, c, t, over: false }; voices.push(o); src.onended = () => { const i = voices.indexOf(o); if (i >= 0) voices.splice(i, 1); end.disconnect() }; if (voices.length > 70) voices.splice(0, voices.length - 70);
  }
  function hush(o, t, k) { if (o.over) return; o.over = true; o.a.gain.setTargetAtTime(0, Math.max(t, o.t + .01), k); o.src.stop(Math.max(t, o.t) + k * 9) }
  const held = m => holders.has(m) && holders.get(m).size > 0;
  function damp(k = FEEL.damper) { for (const o of voices) if (!o.over && !held(o.m) && o.m < 89) hush(o, o.c.currentTime, k) }
  function press(m, who, vel, v) { if (m < 36 || m > 96) return; if (!holders.has(m)) holders.set(m, new Set()); holders.get(m).add(who); keys[m].on = 1; keys[m].dv = Math.max(keys[m].dv, 9 + vel * 16); strike(m, vel, v); if (played === 14) v.say(''); v.wake() }
  function lift(m, who) { const h = holders.get(m); if (!h || !h.delete(who) || h.size) return; keys[m].on = 0; if (!pedal() && m < 89) for (const o of voices) if (o.m === m && !o.over) hush(o, o.c.currentTime, FEEL.damper) }
  function letGo() { for (const [m, h] of holders) for (const w of [...h]) lift(m, w); byCode.clear() }

  function take(M) { if (backing) { clearTimeout(backing); backing = 0 } if (!gains && M && M.PARTS) { gains = {}; for (const k in M.PARTS) gains[k] = M.PARTS[k].g } }
  function mixIn(M) { if (gains && M && M.PARTS) for (const k in gains) M.PARTS[k].g = gains[k] * allMix * (k === 'tune' ? tuneMix : 1) }
  function giveBack(M) { if (!gains) return; const go = () => { tuneMix = Math.min(1, tuneMix + .06); allMix = Math.min(1, allMix + .08); mixIn(M); if (tuneMix < 1 || allMix < 1) backing = setTimeout(go, 80); else { for (const k in gains) M.PARTS[k].g = gains[k]; gains = null; backing = 0 } }; clearTimeout(backing); go() }

  function layout(v) {
    const { W, H } = v, land = v.land, B = v.btn, n = W < 540 ? 10 : clamp(Math.floor((W - 48) / 44), 10, 22), wide = Math.min(W - (W < 540 ? 0 : 48), n * 54), kw = wide / n, x = (W - wide) / 2, first = !L.n;
    const row = !land || W < 860 ? null : 1, slip = land ? clamp(H * .035, 14, 28) : 10, kb = row ? H - slip : H - 12 - B.h - 14 - slip, kh = clamp(H * (land ? .33 : .30), 104, land ? 236 : 260), ky = kb - kh, sh = row ? B.h : 42, sy = ky - 13 - sh, small = H < 500;
    L = { n, kw, x, w: wide, ky, kb, kh, bw: kw * .58, bh: kh * .635, lip: clamp(kh * .045, 6, 10), slip, row, land };
    const bw = row ? Math.min(210, W * .17) : (Math.min(W - 24, 560) - 10) / 2, by = row ? sy : H - 12 - B.h; L.pedal = { x: row ? x : W / 2 - 5 - bw, y: by, w: bw, h: B.h }; L.alone = { x: row ? x + wide - bw : W / 2 + 5, y: by, w: bw, h: B.h };
    const sw = row ? Math.min(460, wide - 2 * bw - 40) : Math.min(W - 16, 560); L.strip = { x: W / 2 - sw / 2 + sh + 7, y: sy, w: sw - 2 * sh - 14, h: sh, ax: W / 2 - sw / 2, bx: W / 2 + sw / 2 - sh };
    const mh = v.fs * (row || W > 640 ? 1.5 : 2.5); L.msg = { x: W * .05, y: sy - mh - 13, w: W * .9, h: mh };
    const top = v.top + 6, free = L.msg.y - top - 8; L.sheet = pages(v, top, free, W); L.lid = v.top - 1; v.kit = K;
    if (first || pos + n > HIGH + 1 || L.was !== n) { L.start = n >= 22 ? 28 : n >= 15 ? 35 : 38; pos = want = clamp(L.start, LOW, HIGH + 1 - n) } L.was = n; pos = want = clamp(want, LOW, HIGH + 1 - n);
  }
  function pages(v, y, h, W) {
    if (h < 74) return null; const two = v.land && W > 860, pw = two ? Math.min(W * .40, 520) : Math.min(W - 28, 560), room = two || h < 212 ? 2 : 4; let sp = Math.min((h - 40) / (room * 8.1), (pw - 30) / 47, 9.6); const ph = Math.min(h, sp * 8.1 * room + 40); return { two, pw, ph, room, sp, y: y + (h - ph) * .45, x: two ? W / 2 - pw : W / 2 - pw / 2, w: two ? pw * 2 : pw };
  }

  const TUNE = n => { const q = root.Score && root.Score.SCORE && root.Score.SCORE.promenade; return (q ? q.sections[n] : [['E5:2 G5:1'], ['D5:3'], ['C5:2 E5:1'], ['B4:3'], ['A4:1 B4:1 C5:1'], ['E5:2 C5:1'], ['A5:2 D5:1'], ['G5:1 F5:1 D5:1']]).map(b => { let at = 0; return b[0].split(' ').map(s => { const [k, d] = s.split(':'), o = { at, d: +d, p: 7 * (+k[1] - 4) + 'CDEFGAB'.indexOf(k[0]) - 2 }; at += +d; return o }) }) };
  function clef(g, x, y, s, c) {
    const p = [[.02, -.38, .10], [-.44, .02, .16], [-.22, .66, .22], [.42, .86, .32], [1.02, .28, .40], [.84, -.62, .30], [.08, -1.02, .20], [-.86, -.66, .34], [-1.22, .34, .46], [-.80, 1.48, .44], [.06, 2.46, .38], [.70, 3.42, .40], [.72, 4.46, .28], [.40, 5.02, .12], [.02, 4.52, .22], [-.10, 3.60, .28], [.06, 2.2, .20], [.32, .1, .18], [.60, -1.75, .17], [.46, -2.50, .15], [-.08, -2.80, .13], [-.58, -2.48, .12]];
    g.fillStyle = c; const at = (i, k) => p[clamp(i, 0, p.length - 1)][k], cr = (i, t, k) => { const a = at(i - 1, k), b = at(i, k), d = at(i + 1, k), e = at(i + 2, k); return .5 * (2 * b + (d - a) * t + (2 * a - 5 * b + 4 * d - e) * t * t + (3 * b - a - 3 * d + e) * t * t * t) }, l = [], r = []; let px, py;
    for (let i = 0; i < p.length - 1; i++) for (let j = 0; j < 14; j++) { const t = j / 14, X = cr(i, t, 0), Y = cr(i, t, 1), w = Math.max(.05, cr(i, t, 2)) / 2, dx = cr(i, t + .02, 0) - X, dy = cr(i, t + .02, 1) - Y, d = Math.hypot(dx, dy) || 1; l.push([x + (X - dy / d * w) * s, y - (Y + dx / d * w) * s]); r.push([x + (X + dy / d * w) * s, y - (Y - dx / d * w) * s]) }
    for (let i = 1; i < l.length; i++) { g.beginPath(); g.moveTo(...l[i - 1]); g.lineTo(...l[i]); g.lineTo(...r[i]); g.lineTo(...r[i - 1]); g.closePath(); g.fill(); oval(g, c, (l[i][0] + r[i][0]) / 2, (l[i][1] + r[i][1]) / 2, Math.hypot(l[i][0] - r[i][0], l[i][1] - r[i][1]) / 2, Math.hypot(l[i][0] - r[i][0], l[i][1] - r[i][1]) / 2) } oval(g, c, x - .50 * s, y + 2.22 * s, .34 * s, .34 * s);
  }
  function stave(g, x, y, w, s, bars, first, last) {
    const ink = '#3a2a35', thin = Math.max(.7, s * .11); g.fillStyle = 'rgba(58,42,53,.62)'; for (let i = 0; i < 5; i++) g.fillRect(x, y + i * s - thin / 2, w, thin); clef(g, x + 1.75 * s, y + 3 * s, s, ink); const x0 = x + (first ? 5.9 : 3.7) * s, bw = (x + w - x0) / bars.length;
    if (first) for (const [t, q] of [['3', 1], ['4', 3]]) { font(g, s * 2.9, 500); g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; const m = g.measureText(t), a = m.actualBoundingBoxAscent || s * 1.8, k = 1.92 * s / a; g.save(); g.translate(x + 4.35 * s, y + (q + 1) * s - .04 * s); g.scale(k * 1.08, k); g.fillText(t, 0, 0); g.restore() }
    bars.forEach((bar, b) => { const a = x0 + b * bw, end = b === bars.length - 1; g.fillStyle = ink; if (last && end) { g.fillRect(x + w - s * .45, y - thin / 2, s * .45, 4 * s + thin); g.fillRect(x + w - s * 1.0, y - thin / 2, s * .14, 4 * s + thin) } else g.fillRect(a + bw - s * .08, y - thin / 2, s * .16, 4 * s + thin);
      for (const n of bar) { const nx = a + s * .95 + (bw - s * 1.2) * ((n.at + .42) / 3), ny = y + 4 * s - n.p * s / 2, up = n.p < 4, rx = .64 * s, ry = .46 * s; g.fillStyle = ink; for (let q = 10; q <= n.p; q += 2) g.fillRect(nx - 1.05 * s, y + 4 * s - q * s / 2 - thin * .65, 2.1 * s, thin * 1.3); for (let q = -2; q >= n.p; q -= 2) g.fillRect(nx - 1.05 * s, y + 4 * s - q * s / 2 - thin * .65, 2.1 * s, thin * 1.3);
        g.fillRect(up ? nx + rx * .94 - s * .13 : nx - rx * .94, up ? ny - 3.5 * s : ny + s * .1, s * .13, 3.4 * s); if (n.d === 1) oval(g, ink, nx, ny, rx, ry, -.36); else { g.save(); g.translate(nx, ny); g.rotate(-.36); g.beginPath(); g.ellipse(0, 0, rx, ry, 0, 0, TAU); g.ellipse(0, 0, rx * .84, ry * .48, -.12, 0, TAU, true); g.fill('evenodd'); g.restore() }
        if (n.d === 3) oval(g, ink, nx + 1.15 * s, ny - (n.p % 2 ? 0 : s / 2), s * .2, s * .2) } });
  }
  function paper(g, q) {
    const { x, y, w, ph: h, pw, sp, two, room } = q, pad = two ? pw * .055 : Math.max(11, pw * .04); g.save(); g.shadowColor = 'rgba(20,8,20,.5)'; g.shadowBlur = 16; g.shadowOffsetY = 5; g.fillStyle = '#efe2c6'; g.fillRect(x, y, w, h); g.restore(); box(g, grad(g, x, y, x + w * .5, y + h, '#f8eed8', '#efdfc0', '#e6d2ae'), x, y, w, h); K.grain(g, x, y, w, h, 40, 8, .5);
    if (two) { box(g, grad(g, x + pw - 26, 0, x + pw, 0, 'rgba(90,60,50,0)', 'rgba(90,60,50,.24)'), x + pw - 26, y, 26, h); box(g, grad(g, x + pw, 0, x + pw + 20, 0, 'rgba(90,60,50,.17)', 'rgba(90,60,50,0)'), x + pw, y, 20, h) } g.strokeStyle = 'rgba(120,84,60,.25)'; g.lineWidth = 1; g.strokeRect(x + .5, y + .5, w - 1, h - 1);
    text(g, 'Promenade', x + (two ? pw / 2 : w / 2), y + 18, clamp(sp * 2.5, 15, 22), '#3a2a35', 'center', 500); text(g, 'Slow waltz', x + pad + 1, y + 21, clamp(sp * 1.7, 12, 16), 'rgba(58,42,53,.8)', 'left', 400, 'i');
    const line = (h - 40) / room, a = TUNE('a'), b = TUNE('a2'), put = (bars, px, k, f, l) => stave(g, px + pad, y + 34 + k * line + (line - 4 * sp) * .52, pw - 2 * pad, sp, bars, f, l); put(a.slice(0, 4), x, 0, true); put(a.slice(4), x, 1); if (two) { put(b.slice(0, 4), x + pw, 0); put(b.slice(4), x + pw, 1, false, true) } else if (room === 4) { put(b.slice(0, 4), x, 2); put(b.slice(4), x, 3, false, true) }
  }

  const WOOD = '#6b4340', WOODD = '#4e2f33', BRASS = '#d9a950';
  function wood(g, x, y, w, h, c, seed = 4) { box(g, grad(g, 0, y, 0, y + h, shade(c, .10), c, shade(c, -.14)), x, y, w, h); const r = K.rnd(seed); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); for (let i = 0; i < h * w / 2600; i++) { const a = x + r() * w, b = y + r() * h, l = 40 + r() * 190, d = r() * 5 - 2.5; g.strokeStyle = r() < .5 ? `rgba(255,214,170,${.03 + r() * .05})` : `rgba(38,14,28,${.05 + r() * .08})`; g.lineWidth = .8 + r() * 1.5; g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo(a + l / 2, b + d, a + l, b + d * .3); g.stroke() } g.restore() }
  function inset(g, x, y, w, h, c) { g.fillStyle = shade(c, -.32); rr(g, x - 3, y - 3, w + 6, h + 6, 7); g.fill(); g.fillStyle = shade(c, .16); rr(g, x - 1, y, w + 3, h + 3, 6); g.fill(); g.save(); rr(g, x, y, w, h, 5); g.clip(); wood(g, x, y, w, h, shadeH(c, -.10), 9); g.restore() }
  const shadeH = (h, k) => { const m = shade(h, k).match(/\d+/g); return '#' + m.map(q => (+q).toString(16).padStart(2, '0')).join('') };
  function candle(g, x, y, s, f) {
    g.save(); g.translate(x, y); g.scale(s * f, s); g.strokeStyle = shade(BRASS, -.35); g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 46); g.bezierCurveTo(-4, 66, 26, 68, 24, 38); g.stroke(); g.strokeStyle = BRASS; g.lineWidth = 3.4; g.stroke(); oval(g, shade(BRASS, -.25), 0, 46, 10, 13); oval(g, BRASS, -1, 45, 7.5, 10.5); oval(g, shade(BRASS, .35), -3, 41, 2.4, 3.4); shape(g, shade(BRASS, -.2), [[12, 30], [36, 30], [31, 40], [17, 40]]); oval(g, BRASS, 24, 30, 13.5, 3.6); oval(g, shade(BRASS, .3), 21, 29.4, 6, 1.2); box(g, grad(g, 18, 0, 30, 0, '#fff3da', '#f1dcb4', '#d9bd94'), 18.5, -14, 11, 43); oval(g, '#fff6e2', 24, -14, 5.5, 1.8); g.fillStyle = '#f4e3c0'; rr(g, 27, -13, 3.6, 15, 2); g.fill(); box(g, '#4a3036', 23.4, -20, 1.2, 6); g.restore();
  }
  function backdrop(g, v) {
    const { W, H } = v, { ky, lid, x, w, sheet, strip } = L; K.evening(g, W, H, lid + 60, { sky: ['#343a6c', '#6b4f7c', '#a56f7c', '#c08a78'], lamps: 16, seed: 9 }); const y = lid; box(g, 'rgba(20,8,24,.35)', 0, y - 7, W, 7); box(g, grad(g, 0, y, 0, y + 15, shade(WOOD, .30), shade(WOOD, .08)), 0, y, W, 12); box(g, 'rgba(255,220,170,.38)', 0, y, W, 1.5); box(g, shade(WOODD, -.35), 0, y + 12, W, 6); wood(g, 0, y + 18, W, ky - y - 18, WOOD);
    const py = y + 38, pb = L.msg.y - 9; if (L.row) { const pw = (W - 60) / 3; if (pb - py > 90) for (let i = 0; i < 3; i++) inset(g, 30 + i * pw + 10, py, pw - 20, pb - py, WOOD) } else if (!sheet && pb - py > 60) inset(g, 16, py, W - 32, pb - py, WOOD);
    { const r = g.createRadialGradient(W / 2, sheet ? sheet.y + sheet.ph * .4 : y, 20, W / 2, sheet ? sheet.y + sheet.ph * .5 : y, Math.max(W, H) * .62); r.addColorStop(0, 'rgba(255,190,110,.34)'); r.addColorStop(.5, 'rgba(255,170,96,.10)'); r.addColorStop(1, 'rgba(34,10,34,.46)'); g.fillStyle = r; g.fillRect(0, y, W, ky - y) }
    if (sheet) { const q = sheet, by = q.y + q.ph; paper(g, q); box(g, shade(WOODD, .06), q.x - 20, by - 2, q.w + 40, 9); box(g, 'rgba(255,214,160,.35)', q.x - 20, by - 2, q.w + 40, 1.4); box(g, 'rgba(20,6,20,.35)', q.x - 16, by + 7, q.w + 32, 5) }
    if (L.row && sheet) { const s = clamp(sheet.ph / 190, .7, 1.25), q = Math.max(38, sheet.x * .5); L.flames = [[q, 1], [W - q, -1]].map(([a, f]) => { const b = sheet.y + sheet.ph * .46; candle(g, a - 24 * s * f, b, s, f); return [a, b - 20 * s, s] }) } else L.flames = [];
    box(g, 'rgba(24,8,24,.30)', 0, strip.y - 10, W, ky - strip.y + 10); box(g, 'rgba(255,214,160,.20)', 0, strip.y - 10, W, 1.4); box(g, '#1f141f', x - 6, ky - 9, w + 12, 9); box(g, '#8d3240', x - 6, ky - 7, w + 12, 5); box(g, 'rgba(255,170,150,.25)', x - 6, ky - 7, w + 12, 1.2);
    wood(g, 0, L.kb + L.lip * .2, W, H - L.kb, WOOD, 12); box(g, 'rgba(24,8,20,.45)', 0, L.kb, W, 5); box(g, 'rgba(255,214,160,.28)', 0, L.kb + 5, W, 1.3); if (!L.row) box(g, grad(g, 0, L.kb + L.slip + 4, 0, H, 'rgba(34,14,32,.25)', 'rgba(30,14,34,.75)'), 0, L.kb + L.slip + 4, W, H);
    if (x > 6) for (const s of [0, 1]) { const a = s ? x + w : 0, ww = x; wood(g, a, ky - 12, ww, L.kb - ky + 12, WOOD, 21 + s); box(g, 'rgba(255,220,170,.30)', a, ky - 12, ww, 1.5); box(g, grad(g, s ? a : a + ww - 9, 0, s ? a + 9 : a + ww, 0, s ? 'rgba(20,6,20,.5)' : 'rgba(20,6,20,0)', s ? 'rgba(20,6,20,0)' : 'rgba(20,6,20,.5)'), s ? a : a + ww - 9, ky - 12, 9, L.kb - ky + 12) }
  }
  const xOf = i => L.x + (i - pos) * L.kw;
  function whiteKey(g, i) {
    const m = midiOf(i), k = keys[m], d = clamp(k.d, 0, 1.1), x = xOf(i), w = L.kw, y = L.ky, lip = L.lip * (1 - .55 * d), b = L.kb - L.lip + d * L.lip * .55, r = Math.min(4.5, w * .11), old = (Math.sin(i * 12.9) * 43758.5 % 1 + 1) % 1 * .05; if (x > L.x + L.w || x + w < L.x) return;
    g.fillStyle = shade('#c9b493', -.10 * d); g.beginPath(); g.roundRect(x + .7, b - 8, w - 1.4, lip + 8, [0, 0, r, r]); g.fill(); g.fillStyle = grad(g, 0, y, 0, b, shade('#dccbae', -old), shade('#f5ead6', -old), shade('#fbf3e3', -old)); g.beginPath(); g.roundRect(x + .7, y, w - 1.4, b - y, [0, 0, r, r]); g.fill();
    box(g, grad(g, 0, y, 0, y + L.kh * .16, 'rgba(50,24,40,.42)', 'rgba(50,24,40,0)'), x + .7, y, w - 1.4, L.kh * .16); box(g, 'rgba(255,255,255,.55)', x + .9, y + L.kh * .2, 1.1, b - y - L.kh * .2 - r); box(g, 'rgba(96,66,70,.24)', x + w - 1.8, y, 1.2, b - y - r);
    if (d > .01) { box(g, `rgba(92,52,60,${.13 * d})`, x + .7, y, w - 1.4, b - y); for (const [a, q] of [[x + .7, 1], [x + w - .7, -1]]) { const s = Math.min(7, w * .16) * d; box(g, grad(g, a, 0, a + q * s, 0, `rgba(54,24,44,${.42 * d})`, 'rgba(54,24,44,0)'), q > 0 ? a : a - s, y, s, b - y) } }
    const l = lit[m % 12]; if (l > .01) { const cx = x + w / 2, cy = y + L.kh * .80 + d * 2; g.save(); g.globalAlpha = l; const q = g.createRadialGradient(cx, cy, 0, cx, cy, w * .5); q.addColorStop(0, 'rgba(240,164,52,.62)'); q.addColorStop(.35, 'rgba(243,178,82,.30)'); q.addColorStop(1, 'rgba(246,190,110,0)'); g.fillStyle = q; g.fillRect(x + 1, cy - w * .5, w - 2, w); oval(g, '#e59a2c', cx, cy, w * .062, w * .062); g.restore() }
    if (letters) tag(g, m, x + w / 2, y + L.kh * .905 + d * 2, '#6b4a50', Math.min(17, w * .36));
  }
  function tag(g, m, x, y, c, s) { const q = m - base; if (q >= 0 && q < CODES.length) text(g, LETTERS[CODES[q]], x, y, s, c, 'center', 500) }
  const blackX = m => xOf(whiteOf(m)) + L.kw + OFF[m % 12] * L.kw - L.bw / 2;
  const cut = m => L.row && (blackX(m) + L.bw > L.x + L.w + 1 || blackX(m) < L.x - 1);
  function blackKey(g, i) {
    if (!hasBlack(i)) return; const m = midiOf(i) + 1, x = blackX(m), w = L.bw; if (cut(m)) return; const k = keys[m], d = clamp(k.d, 0, 1.1), y = L.ky - 1, h = L.bh + d * 2.5, f = L.kh * .062 * (1 - .5 * d); if (x > L.x + L.w || x + w < L.x) return;
    const sh = (1 - d * .7) * w * .30; g.fillStyle = 'rgba(44,18,40,.30)'; g.beginPath(); g.roundRect(x + 1, y, w + sh, h + sh * .7, [0, 0, 5, 5]); g.fill(); g.fillStyle = '#17111d'; g.beginPath(); g.roundRect(x, y, w, h, [0, 0, 3.5, 3.5]); g.fill(); const e = w * .13; g.fillStyle = grad(g, 0, y, 0, y + h - f, '#241c2c', '#3a3044', '#4b4058'); g.beginPath(); g.roundRect(x + e, y, w - 2 * e, h - f - e * .4, [0, 0, 4, 4]); g.fill(); box(g, 'rgba(255,226,196,.20)', x + e, y + h * .12, Math.max(1, w * .05), h * .74 - f); box(g, `rgba(255,220,180,${.26 - .12 * d})`, x + e + 2, y + h - f - e * .4 - 1.4, w - 2 * e - 4, 1.4); if (d > .01) box(g, `rgba(10,4,14,${.28 * d})`, x, y, w, h);
    const l = lit[m % 12]; if (l > .01) { const cx = x + w / 2, cy = y + h - f - w * .55; halo(g, cx, cy, w * .85, w * .85, .55 * l); g.save(); g.globalAlpha = l; oval(g, '#ffd589', cx, cy, w * .09, w * .09); g.restore() } if (letters) tag(g, m, x + w / 2, y + h - f - w * 1.05, '#e9d6c4', Math.min(15, w * .5));
  }
  function drawStrip(g, v) {
    const s = L.strip, N = HIGH - LOW + 1, q = v.layer('strip' + s.w, s.w, s.h, c => { const pad = 6, h = s.h - 2 * pad - 4, k = (s.w - 2 * pad) / N; c.fillStyle = 'rgba(24,12,26,.72)'; rr(c, 0, 0, s.w, s.h, 10); c.fill(); c.strokeStyle = 'rgba(248,234,208,.28)'; c.lineWidth = 1.2; rr(c, .6, .6, s.w - 1.2, s.h - 1.2, 10); c.stroke(); box(c, '#e6d8bf', pad, pad + 2, k * N, h); for (let i = 1; i < N; i++) box(c, 'rgba(70,44,56,.55)', pad + i * k - .4, pad + 2, .8, h); for (let i = 0; i < N - 1; i++) if (hasBlack(i + LOW)) { const m = midiOf(i + LOW) + 1; box(c, '#2c2333', pad + (i + 1 + OFF[m % 12]) * k - k * .3, pad + 2, k * .6, h * .6) } oval(c, '#b3473f', pad + (35 - LOW + .5) * k, pad + 2 + h * .8, Math.min(2.4, k * .28), Math.min(2.4, k * .28)) }); g.drawImage(q, s.x, s.y, s.w, s.h);
    const k = (s.w - 12) / N, a = s.x + 6 + (pos - LOW) * k, w = L.n * k; g.save(); rr(g, s.x + 2, s.y + 2, s.w - 4, s.h - 4, 9); g.clip(); g.fillStyle = 'rgba(28,14,30,.50)'; g.fillRect(s.x, s.y, a - s.x, s.h); g.fillRect(a + w, s.y, s.w, s.h); g.restore(); g.strokeStyle = C.ochre; g.lineWidth = 2.4; rr(g, a - 1.5, s.y + 3.5, w + 3, s.h - 7, 6); g.stroke(); v.hit('strip', null, s.x, s.y - 3, s.w, s.h + 6, null, { drag: true });
    for (const [id, x, dir, on, label] of [['lower', s.ax, -1, want > LOW + .01, 'Lower notes'], ['higher', s.bx, 1, want < HIGH + 1 - L.n - .01, 'Higher notes']]) { const e = v.down(id) ? 1.5 : 0; g.save(); g.globalAlpha = on ? 1 : .38; g.fillStyle = 'rgba(40,20,32,.72)'; rr(g, x, s.y + e, s.h, s.h, 12); g.fill(); g.strokeStyle = 'rgba(248,234,208,.45)'; g.lineWidth = 1.4; g.stroke(); g.strokeStyle = C.cream; g.lineWidth = 2.6; g.lineCap = g.lineJoin = 'round'; const cx = x + s.h / 2, cy = s.y + s.h / 2 + e; g.beginPath(); g.moveTo(cx - dir * 4, cy - 7.5); g.lineTo(cx + dir * 4, cy); g.lineTo(cx - dir * 4, cy + 7.5); g.stroke(); g.restore(); if (on) v.hit(id, label, x, s.y, s.h, s.h, () => shift(dir)) }
  }
  const shift = d => { want = clamp(Math.round(want) + 7 * d, LOW, HIGH + 1 - L.n) };
  function toggle(g, v, q, id, label, spoken, on, fn, icon) {
    const e = v.down(id) ? 1.5 : 0; g.save(); g.fillStyle = on ? 'rgba(125,74,85,.96)' : 'rgba(40,20,32,.80)'; rr(g, q.x, q.y + e, q.w, q.h, 14); g.fill(); g.strokeStyle = on ? C.ochre : 'rgba(248,234,208,.45)'; g.lineWidth = on ? 2 : 1.5; g.stroke(); let fs = v.btn.fs; font(g, fs, 500); let tw = g.measureText(label).width; const iw = fs * 1.15, room = q.w - iw - 30; if (tw > room) { fs *= room / tw; tw = room } const x = q.x + (q.w - tw - iw - 8) / 2; icon(x + iw / 2, q.y + q.h / 2 + e, fs / 20, on); text(g, label, x + iw + 8, q.y + q.h / 2 + e, fs, C.cream, 'left', 500); g.restore(); v.hit(id, spoken, q.x, q.y, q.w, q.h, fn);
  }

  function keyAt(x, y) {
    if (x < L.x || x > L.x + L.w || y < L.ky - 6 || y > L.kb + 12) return null; const i = clamp(Math.floor((x - L.x) / L.kw + pos), LOW, HIGH); if (y < L.ky + L.bh + 3) { const half = Math.max(L.bw / 2, Math.min(L.kw * .35, 15)); for (const j of [i - 1, i]) if (hasBlack(j) && j >= LOW && j < HIGH) { const m = midiOf(j) + 1; if (!cut(m) && Math.abs(x - blackX(m) - L.bw / 2) <= half) return { m, vel: lerp(FEEL.soft, FEEL.loud, clamp((y - L.ky) / L.bh, 0, 1)) } } } return { m: midiOf(i), vel: lerp(FEEL.soft, FEEL.loud, clamp((y - L.ky - L.kh * .15) / (L.kh * .8), 0, 1)) };
  }
  function centre(p) { const s = L.strip, k = (s.w - 12) / (HIGH - LOW + 1); return LOW + (p.x - s.x - 6) / k }
  function drag(p) { want = pos = clamp(centre(p) + p.grab, LOW, HIGH + 1 - L.n); posv = 0 }

  function speak(v) { if (!v.io.sound) { v.say('The music is turned off, so the piano is silent. Touch the note at the top to hear it.'); warned = true } else if (warned || !played) { warned = false; v.say(alone ? 'The waltz is waiting. Play anything you like.' : 'Play anything you like. The keys with a little light go with the waltz.') } }
  function setAlone(v) { alone = !alone; v.say(!v.io.sound ? 'The music is turned off, so the piano is silent. Touch the note at the top to hear it.' : alone ? 'The waltz is waiting. The street is all yours.' : 'The waltz is back. The keys with a little light go with it.') }

  root.Side.add({
    id: 'piano', label: 'The street piano', caption: 'The street piano', box: [-58, -100, 116, 106], stand: -74, ownSpace: true,
    street(g, x, n, t) {
      const q = c => mix(c, '#2a1f3c', .10 + .40 * n), w = '#7a4c44', d = '#54343a', b = '#d9a950', fl = 1 + .06 * Math.sin(t * 7.3) * Math.sin(t * 3.1); g.translate(x, 5); oval(g, 'rgba(24,14,34,.34)', 0, 0, 60, 4.4);
      box(g, q(d), -52, -98, 104, 95); box(g, q(shadeH(w, -.05)), -52, -98, 104, 47); box(g, q(shadeH(w, .20)), -55, -103, 110, 5); box(g, q(d), -53, -98, 106, 2); for (const a of [-48, 16]) { box(g, q(shadeH(w, -.24)), a, -92, 32, 32); box(g, q(shadeH(w, .05)), a + 2, -90, 29, 29) } box(g, q(shadeH(w, -.18)), -14, -92, 28, 32);
      box(g, q('#f2e6cb'), -13, -89, 12.6, 21); box(g, q('#e8d8b6'), .4, -89, 12.6, 21); g.fillStyle = q('#8a7468'); for (let i = 0; i < 4; i++) { g.fillRect(-11.4, -85 + i * 4.4, 9.4, 1); g.fillRect(2, -85 + i * 4.4, 9.4, 1) } box(g, q(b), -16, -68, 32, 1.8);
      box(g, q(d), -52, -58, 104, 5); box(g, q('#93404a'), -48, -54.4, 96, 1.4); box(g, q('#f3e8d2'), -48, -53, 96, 5.4); g.fillStyle = q('#8d7a78'); for (let i = 1; i < 28; i++) g.fillRect(-48 + i * 96 / 28, -53, .5, 5.4); g.fillStyle = q('#2b2230'); for (let i = 0; i < 27; i++) if (hasBlack(i)) g.fillRect(-48 + (i + 1) * 96 / 28 - 1, -53, 2, 3.3); box(g, q(shadeH(w, .10)), -55, -47.6, 110, 5); box(g, q(shadeH(w, .10)), -55, -56, 6, 9); box(g, q(shadeH(w, .10)), 49, -56, 6, 9); box(g, 'rgba(24,10,30,.30)', -52, -42.6, 104, 4);
      box(g, q(shadeH(w, -.22)), -40, -36, 80, 25); box(g, q(shadeH(w, -.04)), -38, -34, 77, 22); for (const a of [-51, 44]) { shape(g, q(shadeH(w, .08)), [[a, -43], [a + 7, -43], [a + 5.4, -34], [a + 5.4, -9], [a + 7.4, -4], [a - .4, -4], [a + 1.6, -9], [a + 1.6, -34]]); oval(g, q(b), a + 3.5, -2, 2.4, 2.4) } box(g, q(shadeH(w, -.12)), -52, -6, 104, 4); for (const a of [-5, 3]) oval(g, q(b), a + 1, -4.4, 3, 1.1);
      g.strokeStyle = q('#3a2832'); g.lineWidth = 2.2; g.lineCap = 'round'; g.beginPath(); g.moveTo(13, -21); g.lineTo(13, -6); g.moveTo(13, -9); g.lineTo(4, 3.4); g.moveTo(13, -9); g.lineTo(22, 3.4); g.moveTo(13, -9); g.lineTo(13, 4.4); g.stroke(); oval(g, q('#6d2f3c'), 13, -23, 13.5, 3.8); oval(g, q('#94505a'), 13, -24.6, 13.5, 3.4);
      for (const s of [-1, 1]) { const a = s * 45; g.strokeStyle = q(b); g.lineWidth = 1.4; g.beginPath(); g.moveTo(a - s * 6, -75); g.quadraticCurveTo(a, -71, a, -78); g.stroke(); box(g, q('#f3e6cc'), a - 1.5, -86, 3, 8); halo(g, a, -89, 28, 28, (.22 + .42 * n) * fl); oval(g, '#ffe3a0', a, -89, 1.3, 2.7 * fl) }
    },
    layout,
    open(v) { letters = false; played = 0; dragX = null; foot = false; warned = false; alone = false; chord = ''; L = {}; reset(); holders.clear(); byCode.clear(); take(v.io.music); v.say(''); speak(v); this.ready = false },
    close(v) { letGo(); for (const o of voices) hush(o, o.c.currentTime, .5); giveBack(v.io.music) },
    blur() { letGo(); foot = false; if (!pedal()) damp() },
    toggled(v) { speak(v) },
    step(dt, v) {
      let m = false; const M = v.io.music, b = v.bus(); if (!this.ready && b && b.sample) { this.ready = true; const a = midiOf(clamp(Math.floor(want), LOW, HIGH)), z = midiOf(clamp(Math.floor(want) + L.n - 1, LOW, HIGH)), l = []; for (let k = a; k <= z; k += 3) l.push(k); l.push(z); l.sort((p, q) => Math.abs(p - 70) - Math.abs(q - 70)).forEach(k => b.sample('felt', k)); this.from = Math.floor(want) } if (this.ready && Math.abs(this.from - Math.floor(want)) > 2) this.ready = false;
      if (gains && !backing) { const go = (a, z, r) => a + clamp(z - a, -dt / r, dt / r); tuneMix = go(tuneMix, FEEL.tune, 1.6); allMix = go(allMix, alone ? 0 : 1, 1.4); mixIn(M) }
      if (dragX === null && Math.abs(want - pos) + Math.abs(posv) > .002) { posv += ((want - pos) * 120 - posv * 21) * dt; pos += posv * dt; m = true; if (Math.abs(want - pos) < .008 && Math.abs(posv) < .12) { pos = want; posv = 0 } }
      for (const k of keys) if (k.on || k.d > .0005 || Math.abs(k.dv) > .01) { const h = dt / 2; for (let i = 0; i < 2; i++) { k.dv += ((k.on - k.d) * (k.on ? 2600 : 900) - k.dv * (k.on ? 92 : 44)) * h; k.d += k.dv * h } if (k.d < 0) { k.d = 0; k.dv = 0 } if (!k.on && k.d < .002 || k.on && Math.abs(1 - k.d) < .002 && Math.abs(k.dv) < .05) { k.d = k.on; k.dv = 0 } else m = true }
      const h = b && v.io.sound && b.running && !alone && b.harmony ? b.harmony() : null, id = h ? h.join() : ''; if (id !== chord) { if (id && latch && !foot && chord) damp(FEEL.change); chord = id }
      const pc = h ? new Set(h.map(q => q % 12).filter(q => ![1, 6, 10, 11].includes((q - h[0] % 12 + 12) % 12))) : null; for (let i = 0; i < 12; i++) { const to = pc && pc.has(i) ? 1 : 0; if (lit[i] !== to) { lit[i] += clamp(to - lit[i], -dt / FEEL.lamp, dt / FEEL.lamp); m = true } } if (L.flames && L.flames.length && !v.calm) { flame += dt; m = true } return m;
    },
    draw(g, v) {
      g.drawImage(v.layer('piano', v.W, v.H, q => backdrop(q, v)), 0, 0, v.W, v.H); for (const [x, y, s] of L.flames) { const f = v.calm ? 1 : 1 + .05 * Math.sin(flame * 8.1 + x) + .04 * Math.sin(flame * 13.7), k = v.calm ? 0 : Math.sin(flame * 2.3 + x) * 1.2; halo(g, x, y - 6 * s, 130 * s, 130 * s, .62 * f); g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = grad(g, 0, -26, 0, 2, '#ffb84e', '#ffe39a', '#fff6da'); g.beginPath(); g.moveTo(0, 3); g.bezierCurveTo(-7, -2, -5 + k * .4, -14 * f, k, -25 * f); g.bezierCurveTo(5 + k * .4, -14 * f, 7, -2, 0, 3); g.fill(); g.restore() }
      g.save(); g.beginPath(); g.rect(L.x, L.ky - 1, L.w, L.kb - L.ky + 1); g.clip(); box(g, '#3a2630', L.x, L.ky, L.w, L.kh); const a = Math.floor(pos) - 1, z = a + L.n + 3; for (let i = a; i <= z; i++) if (i >= LOW && i <= HIGH) whiteKey(g, i); for (let i = a; i <= z; i++) if (i >= LOW && i < HIGH) blackKey(g, i); box(g, grad(g, 0, L.ky, 0, L.ky + 11, 'rgba(24,8,24,.55)', 'rgba(24,8,24,0)'), L.x, L.ky, L.w, 11); g.restore();
      drawStrip(g, v); v.message(L.msg.x, L.msg.y, L.msg.w, L.msg.h);
      toggle(g, v, L.pedal, 'pedal', 'Pedal', pedal() ? 'Pedal down. Touch to lift it' : 'Pedal up. Touch to press it', pedal(), () => { latch = !pedal(); foot = false; if (!latch) damp(); v.save() }, (x, y, s, on) => { g.fillStyle = on ? C.ochre : 'rgba(248,234,208,.7)'; g.save(); g.translate(x, y + (on ? 2 : 0) * s); g.scale(s, s); g.beginPath(); g.moveTo(-1.9, -11); g.lineTo(1.9, -11); g.bezierCurveTo(2.2, -3, 5.8, -3, 5.8, 3); g.bezierCurveTo(5.8, 10, -5.8, 10, -5.8, 3); g.bezierCurveTo(-5.8, -3, -2.2, -3, -1.9, -11); g.fill(); g.restore() });
      toggle(g, v, L.alone, 'alone', alone ? 'On my own' : 'With the waltz', alone ? 'Playing on my own. Touch to bring the waltz back' : 'Playing with the waltz. Touch to play on my own', !alone, () => setAlone(v), (x, y, s, on) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = on ? C.ochre : 'rgba(248,234,208,.7)'; for (const [a, b] of on ? [[-4.6, 5.4], [6, 3.4]] : [[-1, 5.6]]) { oval(g, g.fillStyle, a, b, 4, 3, -.35); g.fillRect(a + 2.6, b - 14.4, 1.6, 14) } if (on) shape(g, g.fillStyle, [[-2, -9], [10.2, -11], [10.2, -7.4], [-2, -5.4]]); g.restore() });
    },
    down(p, v) { if (p.hit && p.hit.id === 'strip') { const s = L.strip, c = centre(p); p.strip = true; p.grab = c >= pos && c <= pos + L.n ? pos - c : -L.n / 2; dragX = p; drag(p); return } const k = keyAt(p.x, p.y); if (k) { p.m = k.m; p.play = true; press(k.m, p, k.vel, v) } },
    move(p, v) {
      if (p.strip) return drag(p); if (!p.play) return; const n = Math.max(1, Math.ceil(Math.hypot(p.x - p.px, p.y - p.py) / (L.bw * .5)));
      for (let i = 1; i <= n; i++) { const k = keyAt(lerp(p.px, p.x, i / n), lerp(p.py, p.y, i / n)); if (!k) { if (p.m != null) { lift(p.m, p); p.m = null } continue } if (k.m !== p.m) { if (p.m != null) lift(p.m, p); p.m = k.m; press(k.m, p, k.vel * .92, v) } }
    },
    up(p) { if (p.strip) { dragX = null; want = Math.round(clamp(pos, LOW, HIGH + 1 - L.n)) } else if (p.m != null) { lift(p.m, p); p.m = null } },
    hover(p) { return keyAt(p.x, p.y) ? 'pointer' : 'default' },
    key(e, v) {
      if (e.code === 'Space') { if (!e.repeat) { latch = false; foot = true } return true } if (e.code === 'KeyZ' || e.code === 'KeyX') { if (!e.repeat) { base = clamp(base + (e.code === 'KeyZ' ? -12 : 12), 36, 72); letters = true; reveal() } return true }
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { shift(e.key === 'ArrowLeft' ? -1 : 1); return true } const i = CODES.indexOf(e.code); if (i < 0) return false; if (e.key && e.key.length === 1) LETTERS[e.code] = e.key.toUpperCase(); if (e.repeat || byCode.has(e.code)) return true; if (!letters) { letters = true; reveal() } const m = base + i; byCode.set(e.code, m); press(m, e.code, FEEL.keyVel, v); return true;
    },
    keyup(e) { if (e.code === 'Space') { if (foot) { foot = false; if (!latch) damp() } return } if (byCode.has(e.code)) { lift(byCode.get(e.code), e.code); byCode.delete(e.code) } },
    state: () => ({ pedal: latch ? 1 : 0 }), restore(d) { latch = d.pedal !== 0 },
    debug: { get pos() { return pos }, get L() { return L }, get voices() { return voices }, get holders() { return holders }, get lit() { return lit }, keyAt, midiOf, FEEL, get pedal() { return pedal() }, keys: () => keys },
  });
  function reveal() { const a = whiteOf(base), z = a + 9; if (a < want) want = a; else if (z > want + L.n - 1) want = z - L.n + 1; want = clamp(want, LOW, HIGH + 1 - L.n) }
})(typeof self !== 'undefined' ? self : globalThis);
