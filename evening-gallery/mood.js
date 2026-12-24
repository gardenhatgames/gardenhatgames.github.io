(function (root) {
  'use strict';
  const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t) };
  const rnd = s => () => ((s = s * 16807 % 2147483647) - 1) / 2147483646, hash = v => { const q = Math.sin(v * 12.9898) * 43758.5453; return q - Math.floor(q) };
  const kept = {}; let F = 1;
  function paint(e, k, w, h, f) { let c = kept[k]; if (!c) { c = kept[k] = e.make(); c.width = w; c.height = h; f(c.getContext('2d'), w, h) } return c }
  const soft = (e, k, rgb) => paint(e, 'soft' + k, 96, 96, g => { const r = g.createRadialGradient(48, 48, 0, 48, 48, 48); for (const [p, a] of [[0, 1], [.3, .62], [.6, .22], [.82, .05], [1, 0]]) r.addColorStop(p, `rgba(${rgb},${a})`); g.fillStyle = r; g.fillRect(0, 0, 96, 96) });
  const put = (g, c, x, y, rx, ry, a) => { if (a > .004) { g.globalAlpha = Math.min(1, a * F); g.drawImage(c, x - rx, y - ry, rx * 2, ry * 2) } };

  function sky(g, e) {
    const { n, W, gy, cam, S, now, still } = e, t = still ? 0 : now; F = e.f;
    { const c = soft(e, 'cloudA', '255,206,180'), d = soft(e, 'cloudB', '150,146,196'); for (let i = 0; i < 9; i++) { const w = (150 + hash(i) * 210) * S, span = W + w * 2, x = ((hash(i + 9) * span + t * (1.1 + hash(i + 3)) - cam * S * .05) % span + span) % span - w, y = gy * (.10 + .42 * hash(i + 5)); put(g, c, x, y, w, (5 + 8 * hash(i + 7)) * S, .34 * (1 - n)); put(g, d, x, y, w, (5 + 8 * hash(i + 7)) * S, .20 * n) } }
    { const a = smooth((n - .3) / .35), x = W * .63 - cam * S * .02, y = gy * .27 - 30 * S * n, r = 13 * S; if (a > 0 && x > -80) { put(g, soft(e, 'moon', '255,240,206'), x, y, 74 * S, 74 * S, .34 * a); const m = paint(e, 'moon', 80, 80, q => { q.fillStyle = '#fff3d2'; q.beginPath(); q.arc(40, 40, 36, 0, TAU); q.fill(); q.fillStyle = 'rgba(214,190,160,.35)'; for (const [a, b, c] of [[30, 30, 8], [50, 44, 10], [36, 54, 6], [54, 24, 4]]) { q.beginPath(); q.arc(a, b, c, 0, TAU); q.fill() } }); g.globalAlpha = a * .92 * F; g.drawImage(m, x - r, y - r, r * 2, r * 2) } } g.globalAlpha = 1;
  }
  function haze(g, e) {
    const { n, W, gy, S } = e, y = gy - 330 * S, h = 330 * S, c = paint(e, 'haze', 4, 128, q => { const l = q.createLinearGradient(0, 0, 0, 128); l.addColorStop(0, 'rgba(255,255,255,0)'); l.addColorStop(.7, 'rgba(255,255,255,1)'); l.addColorStop(1, 'rgba(255,255,255,1)'); q.fillStyle = l; q.fillRect(0, 0, 4, 128); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#c9a3b4'; q.fillRect(0, 0, 4, 128) }); g.globalAlpha = lerp(.42, .24, n) * F; g.drawImage(c, 0, y, W, h); g.globalAlpha = 1;
  }

  function smoke(g, e) {
    if (e.still) return; const c = soft(e, 'smoke', '214,200,214'), a0 = e.cam - 80, a1 = e.cam + e.vw + 80; for (const q of e.chims) { if (q.x < a0 || q.x > a1 || hash(q.x) > .45) continue; for (let i = 0; i < 6; i++) { const u = (e.now * .06 + i / 6 + hash(q.x + 1)) % 1; put(g, c, q.x + u * 26 + Math.sin(u * 7 + q.x) * 5 * u, q.y - u * 92, 6 + u * 20, 6 + u * 15, .26 * smooth(u * 6) * (1 - u)) } } g.globalAlpha = 1;
  }
  function windows(g, e) {
    const { n, now, still } = e, a0 = e.cam - 60, a1 = e.cam + e.vw + 60, big = soft(e, 'warm', '255,190,112');
    for (const l of e.lamps) if (l.x > a0 - 240 && l.x < a1 + 240) put(g, big, l.x, -196, 250, 230, l.on * (.10 + .17 * n)); g.globalAlpha = 1;
    for (const l of e.lights) { if (l.x > a1) break; if (l.x + l.w < a0 || l.k > 2) continue; const q = hash(l.x * .37 + l.y), a = smooth((n * 1.05 + .12 - l.t) / .14); if (a < .3 || q > .32) continue;
      const T = 26 + 30 * hash(l.x), u = ((now + q * 99) / T) % 1, walks = q < .2, p = u / .22; if (walks && (still || p > 1)) continue; const x = walks ? lerp(-.35, 1.35, (l.x | 0) % 2 ? p : 1 - p) * l.w : l.w * (.34 + .3 * hash(l.y + 2)) + (still ? 0 : Math.sin(now * .35 + q * 40) * 1.3), s = l.h / 74, y = l.h * (walks ? .42 : .55) + (walks && !still ? Math.sin(now * 5) * .5 : 0);
      g.save(); g.beginPath(); g.rect(l.x, l.y, l.w, l.h); g.clip(); g.translate(l.x + x, l.y + y); g.scale(s, s); g.fillStyle = `rgba(96,50,52,${.58 * a * F})`; g.beginPath(); g.arc(0, 0, 6, 0, TAU); g.fill(); g.beginPath(); g.moveTo(-12, 60); g.quadraticCurveTo(-13, 10, -4, 7); g.lineTo(4, 7); g.quadraticCurveTo(13, 10, 12, 60); g.fill(); g.restore() }
  }
  const spill = e => paint(e, 'spill', 128, 64, (g, w, h) => { for (let y = 0; y < h; y++) { const u = y / h, half = lerp(.31, .5, u), l = g.createLinearGradient(w * (.5 - half), 0, w * (.5 + half), 0), a = (1 - u) * (1 - u) * Math.min(1, y / 3 + .3), m = lerp(.06, .3, u); l.addColorStop(0, 'rgba(255,196,118,0)'); l.addColorStop(m, `rgba(255,196,118,${a})`); l.addColorStop(1 - m, `rgba(255,196,118,${a})`); l.addColorStop(1, 'rgba(255,196,118,0)'); g.fillStyle = l; g.fillRect(0, y, w, 1.02) } });
  const cast = e => paint(e, 'cast', 96, 32, (g, w, h) => { const d = g.getImageData ? g.createImageData(w, h) : null; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const u = x / w, v = Math.abs(y / h - .5) * 2, wd = lerp(.42, .86, smooth(u * 1.5)), a = (1 - smooth(u)) * (1 - smooth((v - wd + .34) / .34)); d.data.set([20, 10, 34, a * 255], (y * w + x) * 4) } g.putImageData(d, 0, 0) });
  function floor(g, e) {
    const { n } = e, a0 = e.cam - 260, a1 = e.cam + e.vw + 260, k = .25 + .75 * n, sp = spill(e), warm = soft(e, 'warm', '255,190,112'); g.save(); g.globalCompositeOperation = 'screen';
    for (const s of e.spots) if (s.x > a0 && s.x < a1 && s.t !== 'garden') { const w = s.t === 'cafe' ? 560 : 500; g.globalAlpha = (s.t === 'cafe' ? .62 : .46) * k * (.45 + .55 * s.on) * F; g.drawImage(sp, s.x - w / 2, 2, w, 128) }
    for (const l of e.lights) { if (l.x > a1) break; if (l.x + l.w < a0 || l.k !== 8 && l.k !== 6) continue; const a = smooth((n * 1.05 + .12 - l.t) / .14), w = l.w * 1.75; g.globalAlpha = .5 * a * k * F; g.drawImage(sp, l.x + l.w / 2 - w / 2, 2, w, l.k === 8 ? 104 : 70) }
    for (const l of e.lamps) if (l.x > a0 && l.x < a1) put(g, warm, l.x, 34, 190, 58, l.on * (.10 + .26 * n)); g.restore();
    const c = cast(e); for (const p of e.folk) { if (p.x < a0 || p.x > a1) continue; for (const l of e.lamps) { const d = p.x - l.x, far = Math.abs(d); if (far > 230 || l.on < .05) continue; const L = clamp(far * .8, 14, 150), a = l.on * (1 - smooth(far / 230)) * (.16 + .3 * n) * smooth(far / 14 + .2); g.save(); g.globalAlpha = a * F; g.translate(p.x, p.y); g.transform(d < 0 ? -1 : 1, .16, 0, 1, 0, 0); g.drawImage(c, -3, -6, L, 14); g.restore() } } g.globalAlpha = 1;
  }
  const birds = [];
  function flock(g, e) {
    if (e.still) return; if (!birds.length || birds.len !== e.len) { birds.length = 0; birds.len = e.len; for (const [i, o] of e.items.entries()) if (o.t === 'gallery' || o.t === 'garden' || o.t === 'quay' || o.t === 'square') { const b = o.x + (o.t === 'quay' ? 330 : o.t === 'square' ? 410 : o.w * .82); for (let k = 0; k < 3 + i % 2; k++) birds.push({ x: b + k * 17 - 20, y: 4 + k * 5 % 13, s: hash(b + k) * 20, t: -1 }) } }
    const c = '#4a3c42'; for (const b of birds) {
      const away = b.t >= 0; if (away) { b.t += e.dt; if (b.t > 45 && Math.abs(b.x - e.x) > 220) b.t = -1 } else for (const p of e.folk) if (Math.abs(p.x - b.x) < 58) { b.t = -hash(b.s) * .001; b.t = 0; b.d = Math.sign(b.x - p.x) || 1; break }
      if (b.x < e.cam - 200 || b.x > e.cam + e.vw + 200 || b.t > 4) continue; const t = e.now + b.s; g.save();
      if (b.t < 0) { const hop = (t * .6) % 1, k = Math.floor(t * .6), x = b.x + Math.sin(k * 2.3 + b.s) * 7, peck = Math.max(0, Math.sin(t * 2.1)) > .8 ? .7 : 0, up = hop < .16 ? Math.sin(hop / .16 * Math.PI) * 3 : 0; g.translate(x, b.y - up); g.scale(hash(k) > .5 ? 1 : -1, 1); g.fillStyle = 'rgba(20,10,30,.22)'; g.fillRect(-5, up, 10, 1.4); g.rotate(peck); g.fillStyle = c; g.beginPath(); g.ellipse(0, -4.6, 5.2, 3.4, -.25, 0, TAU); g.fill(); g.beginPath(); g.arc(4.4, -7.6, 2.5, 0, TAU); g.fill(); g.beginPath(); g.moveTo(-3.6, -5); g.lineTo(-10, -6.4); g.lineTo(-4, -2.6); g.fill(); g.fillStyle = '#a5745a'; g.beginPath(); g.ellipse(-.6, -5.2, 3.2, 1.9, -.3, 0, TAU); g.fill() }
      else { const u = b.t, x = b.x + b.d * (u * 46 + u * u * 26), y = b.y - 8 - u * 60 - u * u * 26, f = Math.sin(u * 34 + b.s) * 7; g.translate(x, y); g.scale(b.d, 1); g.globalAlpha = 1 - smooth((u - 3) / 1); g.strokeStyle = c; g.lineWidth = 2.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(-6, -f * .9); g.quadraticCurveTo(-1.5, -2, 0, 0); g.quadraticCurveTo(2.5, -2, 6, -f); g.stroke(); g.fillStyle = c; g.beginPath(); g.ellipse(1, 1, 4.6, 2.3, -.3, 0, TAU); g.fill() } g.restore() }
  }
  function glimmer(g, e) {
    if (e.still || e.n < .4) return; const c = soft(e, 'fly', '236,240,150'), k = smooth((e.n - .4) / .25); for (const o of e.items) if (o.t === 'garden' && o.x < e.cam + e.vw + 40 && o.x + o.w > e.cam - 40) for (let i = 0; i < 9; i++) { const s = hash(o.x + i), t = e.now * (.12 + .08 * s) + s * 40, x = o.x + 30 + ((i + .5) / 9) * (o.w - 60) + Math.sin(t * 1.7) * 34, y = -250 - 44 * hash(i + 3) + Math.sin(t * 2.6 + i) * 20 + (i % 3 ? 0 : 250), b = Math.pow(Math.max(0, Math.sin(e.now * (.7 + .3 * s) + i * 2)), 2) * k; put(g, c, x, y, 9, 9, b * .6); put(g, c, x, y, 2.4, 2.4, b) } g.globalAlpha = 1;
  }
  function mist(g, e, front) {
    for (const q of e.items) if (q.t === 'quay' || q.t === 'square') { const o = q.t === 'square' ? { x: q.x - 160, w: 460, i: q.i } : q; if (o.x - 260 > e.cam + e.vw || o.x + o.w + 260 < e.cam) continue; const c = soft(e, 'mist', '206,206,232'), N = front ? 7 : 9, w = o.w + 340; for (let i = 0; i < N; i++) { const s = hash(i * 3.1 + (front ? 50 : 0) + o.i), sp = (front ? 5 : 2.6) * (.6 + s), x = o.x - 200 + ((s * w + (e.still ? 0 : e.now * sp)) % w), ed = smooth((x - o.x + 200) / 190) * smooth((o.x + o.w + 140 - x) / 190), y = front ? 4 + 34 * hash(i + 8) : -92 + 44 * hash(i + 4); put(g, c, x, y, 130 + 80 * s, front ? 15 + 8 * s : 14 + 14 * s, ed * (front ? .15 : .26) * (.5 + .5 * e.n) * (e.still ? 1 : .8 + .2 * Math.sin(e.now * .3 + i))) } } g.globalAlpha = 1;
  }

  const TOP = 14, stones = e => paint(e, 'stones', 512, 206, (g, w, h) => {
    g.fillStyle = 'rgba(0,0,0,.34)'; g.fillRect(0, 0, w, 39); g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(0, 39, w, 9); const r = rnd(9); let y = 48, k = 0; g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(0, y, w, h - y);
    while (y < h) { const rh = 7 + (y - 48) * .09, m = Math.round(w / (15 + (y - 48) * .13)), cw = w / m; for (let i = -1; i < m + 1; i++) { const q = r(), a = i * cw + (k % 2) * cw / 2; g.fillStyle = `rgba(0,0,0,${(a < 0 || a + cw > w ? .6 : .34 + .52 * hash(q * 91)) * (1 - .5 * (y - 48) / (h - 48))})`; g.beginPath(); g.ellipse(a + cw / 2, y + rh / 2 - .6, cw * .44, rh * .40, 0, 0, TAU); g.fill() } y += rh; k++ }
    for (const [x, y, a, b] of [[92, 74, 58, 7], [300, 112, 82, 11], [418, 62, 46, 5]]) { const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, 'rgba(0,0,0,.8)'); q.addColorStop(.78, 'rgba(0,0,0,.7)'); q.addColorStop(1, 'rgba(0,0,0,0)'); g.save(); g.translate(x, y); g.scale(a, b); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); g.restore() }
  });
  let wetA = null, wetB = null;
  function wet(g, e) {
    const src = g.canvas; if (!src) return; const { W, H, gy, S, Q0, n, cam } = e, y0 = gy + TOP * S, dh = H - y0; if (dh < 20) return; const w = Math.ceil(W * .5), h = Math.ceil(dh * .5), hs = Math.min(y0, dh * 1.55);
    wetA = wetA || e.make(); wetB = wetB || e.make(); for (const c of [wetA, wetB]) if (c.width !== w || c.height !== h) { c.width = w; c.height = h } const a = wetA.getContext('2d'), b = wetB.getContext('2d');
    a.setTransform(1, 0, 0, 1, 0, 0); a.globalCompositeOperation = 'copy'; a.globalAlpha = 1; a.setTransform(1, 0, 0, -1, 0, h); a.drawImage(src, 0, (y0 - hs) * Q0, W * Q0, hs * Q0, 0, 0, w, h); a.setTransform(1, 0, 0, 1, 0, 0);
    b.globalCompositeOperation = 'copy'; b.globalAlpha = 1; b.drawImage(wetA, 0, 0); b.globalCompositeOperation = 'source-over'; for (const [d, q] of [[3, .5], [6, .34], [11, .25], [18, .2]]) { b.globalAlpha = q; b.drawImage(wetA, 0, 0, w, h - d, 0, d, w, h - d) }
    b.globalAlpha = 1; b.globalCompositeOperation = 'destination-in'; { const c = stones(e), k = S * .5, off = -((cam % 512) + 512) % 512; for (let x = off; x < e.vw; x += 512) { const p = paint(e, 'wide', 1, 1, () => { }); if (p.width !== w || p.height !== h) { p.width = w; p.height = h } const q = p.getContext('2d'); if (x === off) { q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, w, h) } q.drawImage(c, 0, TOP, 512, 206 - TOP, x * k, 0, 512 * k + .6, (206 - TOP) * k) } b.drawImage(kept.wide, 0, 0) }
    g.save(); g.globalCompositeOperation = 'screen'; g.globalAlpha = lerp(.30, .72, smooth(n * 1.3)) * F; g.drawImage(wetB, 0, y0, W, dh); g.restore();
  }
  root.Mood = { sky, haze, smoke, windows, floor, flock, glimmer, mist, wet, birds, get flying() { return birds.some(b => b.t >= 0 && b.t < 4) } };
})(typeof self !== 'undefined' ? self : globalThis);
