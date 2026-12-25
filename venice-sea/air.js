(function (root) {
  'use strict';
  const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t) };
  const hash = v => { const q = Math.sin(v * 12.9898) * 43758.5453; return q - Math.floor(q) };
  const kept = {}; let F = 1;
  function paint(e, k, w, h, f) { let c = kept[k]; if (!c) { c = kept[k] = e.make(); c.width = w; c.height = h; f(c.getContext('2d'), w, h) } return c }
  const soft = (e, k, rgb) => paint(e, 'soft' + k, 96, 96, g => { const r = g.createRadialGradient(48, 48, 0, 48, 48, 48); for (const [p, a] of [[0, 1], [.3, .62], [.6, .22], [.82, .05], [1, 0]]) r.addColorStop(p, `rgba(${rgb},${a})`); g.fillStyle = r; g.fillRect(0, 0, 96, 96) });
  const put = (g, c, x, y, rx, ry, a) => { if (a > .004) { g.globalAlpha = Math.min(1, a * F); g.drawImage(c, x - rx, y - ry, rx * 2, ry * 2) } };
  const oval = (g, c, x, y, a, b, r = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, r, 0, TAU); g.fill() };

  function sky(g, e) {
    const { n, W, gy, cam, S, now, still } = e, t = still ? 0 : now, hz = gy + e.HZ * S; F = e.f; const c = soft(e, 'cloud', '255,250,240'), d = soft(e, 'cloudP', '255,226,190');
    for (let i = 0; i < 9; i++) { const w = (130 + hash(i) * 190) * S, span = W + w * 2, x = ((hash(i + 9) * span + t * (1.4 + hash(i + 3)) - cam * S * .03) % span + span) % span - w, y = hz * (.1 + .8 * hash(i + 5)); put(g, d, x, y + 4 * S, w, (5 + 6 * hash(i + 7)) * S, .2 + .2 * n); put(g, c, x, y, w, (4 + 6 * hash(i + 7)) * S, .44) }
    for (let k = 0; k < 4; k++) { const span = W + 760 * S, x = ((hash(k + 31) * span + t * 2.4 - cam * S * .045) % span + span) % span - 360 * S, y = hz * [.26, .47, .62, .36][k], q = [1.15, .8, .56, .7][k] * S; for (let i = 0; i < 9; i++) { const u = i / 8, v = Math.sin(u * Math.PI); put(g, d, x + (u - .5) * 236 * q, y + 5 * q - v * 16 * q * (.6 + .8 * hash(i + k * 9)), (32 + 26 * v) * q, (12 + 15 * v) * q, .34) } for (let i = 0; i < 9; i++) { const u = i / 8, v = Math.sin(u * Math.PI); put(g, c, x + (u - .5) * 230 * q, y - v * 20 * q * (.6 + .8 * hash(i + k * 9)), (30 + 26 * v) * q, (13 + 17 * v) * q, .62) } } g.globalAlpha = 1;
    if (!still) { g.strokeStyle = '#6d6f89'; g.lineCap = 'round'; for (const [i, a, b, k] of [[0, 0, 0, 1], [1, 34, -16, .8], [2, 66, 6, .7], [3, 300, -60, .8], [4, 330, -44, .7]]) { const u = (now * .02 + (i > 2 ? .5 : 0)) % 1.5, X = W * (1.1 - u * .95) + a * S + Math.sin(now * .9 + i * 2) * 14 * S, Y = hz * (i > 2 ? .5 : .62) + b * S + Math.sin(now * .7 + i) * 16 * S, f = Math.sin(now * (5 + k) + i * 2) * 3 * k, z = k * S; g.globalAlpha = .7 * F * (1 - .6 * n); g.lineWidth = 1.7 * z; g.beginPath(); g.moveTo(X - 9 * z, Y - (3 + f) * z); g.quadraticCurveTo(X - 4 * z, Y - 6 * z, X, Y); g.quadraticCurveTo(X + 4 * z, Y - 6 * z, X + 9 * z, Y - (3 + f) * z); g.stroke() } g.globalAlpha = 1 }
  }
  const band = e => paint(e, 'band', 4, 128, q => { const l = q.createLinearGradient(0, 0, 0, 128); for (let i = 0; i <= 8; i++) l.addColorStop(i / 8, `rgba(255,234,196,${Math.sin(i / 8 * Math.PI) ** 2})`); q.fillStyle = l; q.fillRect(0, 0, 4, 128) });
  function haze(g, e) {
    g.globalAlpha = .62; g.drawImage(band(e), 0, e.gy + (e.HZ - 40) * e.S, e.W, 76 * e.S); g.globalAlpha = 1 }

  function water(g, e, near) {
    const t = e.still ? 0 : e.now, a0 = e.cam, w = e.vw; g.lineCap = 'butt'; if (!near) {
      const X = e.cam + e.sunX / e.S, a = smooth((e.cam + e.vw - e.sea) / 700) * F; if (a > .01) for (let i = 0; i < 90; i++) { const v = Math.pow(hash(i + 3), 1.3), y = e.HZ + 3 + v * 250, s = Math.pow(Math.max(0, Math.sin(t * (.7 + .6 * hash(i)) + i * 2.4)), 2); g.globalAlpha = a * s * (.95 - v * .4); g.fillStyle = i % 3 ? '#fff3cc' : '#ffe3a0'; const x = X + (hash(i * 1.7) + hash(i * 2.9) - 1) * (26 + v * 190), l = 5 + v * 30 * hash(i + 9); g.fillRect(x - l / 2, y, l, .9 + v * 1.7) }
      if (a > .01) for (let i = 0; i < 60; i++) { const v = Math.pow(hash(i + 60), 1.2), y = e.HZ + 6 + v * 130, W = w + 120, x = a0 - 60 + (((hash(i * 3.3) * W - e.cam * (.2 + .8 * v)) % W) + W) % W, s = .5 + .5 * Math.sin(t * .8 + i * 1.7); g.globalAlpha = a * s * .4; g.fillStyle = i % 2 ? '#f4f2dc' : '#4d97a0'; g.fillRect(x, y, 6 + 24 * v, .8 + v) } g.globalAlpha = 1; return
    }
    const W = w + 120; for (let i = 0; i < 74; i++) { const v = hash(i + 21), y = e.LIP + 5 + v * 170, x = a0 - 60 + (((hash(i * 3.7) * W * 7 + Math.sin(t * .3 + i) * 5 - e.cam) % W) + W) % W, s = Math.pow(Math.max(0, Math.sin(t * (.6 + .5 * hash(i + 2)) + i * 1.9)), 2); g.globalAlpha = s * .5 * F; g.fillStyle = i % 4 ? '#f3f3dc' : '#2c6f78'; g.fillRect(x, y, 7 + 26 * v * hash(i + 5), .9 + 1.3 * v) }
    for (const [a, b] of e.gaps) { if (b < e.cam - 40 || a > e.cam + w + 40) continue; for (let i = 0; i < 16; i++) { const v = hash(i + a), s = Math.pow(Math.max(0, Math.sin(t * (.7 + .4 * hash(i)) + i * 2.1)), 2); g.globalAlpha = s * .7 * F; g.fillStyle = '#fff4d4'; const l = 4 + 9 * v; g.fillRect(lerp(a + 34, b - 34 - l, hash(i * 2.3 + a)), lerp(-22, 18, v), l, .9 + v * .6) } } g.globalAlpha = 1;
  }
  const birds = [];
  function flock(g, e) {
    if (e.still) return; if (!birds.length || birds.len !== e.len) { birds.length = 0; birds.len = e.len; for (const [i, o] of e.items.entries()) if (i % 2 && o.quay !== 0) for (let k = 0, b = o.x + (o.quay || o.w) * .7; k < 3 + i % 3; k++) birds.push({ x: b + k * 19 - 20, y: -14 + k * 5 % 12, s: hash(b + k) * 20, t: -1 }) }
    for (const b of birds) {
      const away = b.t >= 0; if (away) { b.t += e.dt; if (b.t > 45 && Math.abs(b.x - e.x) > 220) b.t = -1 } else for (const p of e.folk) if (Math.abs(p.x - b.x) < 46) { b.t = 0; b.d = Math.sign(b.x - p.x) || 1; break }
      if (b.x < e.cam - 200 || b.x > e.cam + e.vw + 200 || b.t > 4) continue; const t = e.now + b.s, c = b.s > 10 ? '#8d93a6' : '#a7a3ab'; g.save();
      if (b.t < 0) { const k = Math.floor(t * .4), x = b.x + Math.sin(k * 2.3 + b.s) * 7, peck = Math.max(0, Math.sin(t * 2.1)) > .8 ? .8 : 0; g.translate(x, b.y); g.scale(hash(k) > .5 ? 1.15 : -1.15, 1.15); g.fillStyle = 'rgba(70,50,60,.2)'; g.fillRect(-6, 0, 12, 1.4); g.strokeStyle = '#c0705a'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, -2); g.lineTo(.4, .6); g.stroke(); g.rotate(peck * .5); g.fillStyle = c; g.beginPath(); g.ellipse(0, -5, 6.2, 3.7, -.2, 0, TAU); g.fill(); g.beginPath(); g.moveTo(-4, -5.4); g.lineTo(-11.4, -5); g.lineTo(-4, -2.6); g.fill(); oval(g, '#6f7a92', 4.6, -7.4, 2.4, 3); oval(g, '#5f8f86', 4.4, -6, 2.2, 1.4); oval(g, c, 5.4, -10, 2.5, 2.3); g.fillStyle = '#d9a86a'; g.fillRect(7.4, -10, 2, 1); oval(g, '#6c7389', -1.4, -5.4, 4, 2, -.25) }
      else { const u = b.t, x = b.x + b.d * (u * 46 + u * u * 26), y = b.y - 8 - u * 60 - u * u * 26, f = Math.sin(u * 30 + b.s) * 9; g.translate(x, y); g.scale(b.d, 1); g.globalAlpha = 1 - smooth((u - 3) / 1); g.strokeStyle = c; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(-8, -f * .9); g.quadraticCurveTo(-2, -2, 0, 0); g.quadraticCurveTo(3, -2, 8, -f); g.stroke(); oval(g, c, 1, 1, 6, 2.7, -.3) } g.restore() }
  }
  function gull(g, x, y, k, d, f, a) {
    g.save(); g.translate(x, y); g.scale(k * d, k); g.rotate(a); const w = (s, c, tip) => { g.fillStyle = c; g.beginPath(); g.moveTo(s * 3, 1); g.quadraticCurveTo(s * 10, -10 - f, s * 25, -11 - f * 1.5); g.quadraticCurveTo(s * 34, -10 - f * 1.7, s * 41, -3 - f * 1.9); g.quadraticCurveTo(s * 24, -4 - f, s * 8, 5); g.closePath(); g.fill(); g.fillStyle = tip; g.beginPath(); g.moveTo(s * 41, -3 - f * 1.9); g.quadraticCurveTo(s * 35, -9 - f * 1.7, s * 30, -10.4 - f * 1.6); g.lineTo(s * 33, -5 - f * 1.6); g.fill() }; w(-1, '#e3e8ec', '#5d6270'); g.fillStyle = '#fffdf6'; g.beginPath(); g.moveTo(-15, 3); g.quadraticCurveTo(0, -4, 15, 0); g.quadraticCurveTo(20, 3, 15, 5); g.quadraticCurveTo(0, 9, -15, 3); g.fill(); w(1, '#fffdf6', '#5d6270'); g.fillStyle = '#e6a13c'; g.beginPath(); g.moveTo(18, 1.6); g.lineTo(24, 3.6); g.lineTo(17, 4.4); g.fill(); oval(g, '#2b2230', 14.6, 1.6, 1, 1); g.restore();
  }
  function air(g, e) {
    if (e.still) return; const t = e.now; g.globalAlpha = F; for (let i = 0; i < 9; i++) { const c = lerp(e.sea + 260, e.len + 200, (i + .5) / 9), r = 300 + 160 * hash(i), u = t * (.10 + .05 * hash(i + 4)) + i * 2.1, x = c + Math.sin(u) * r, d = Math.cos(u) >= 0 ? 1 : -1; if (x < e.cam - 80 || x > e.cam + e.vw + 80) continue; const y = -322 - 70 * hash(i + 8) + Math.sin(u * 2.3) * 26, z = Math.abs(Math.cos(u)), k = (.42 + .4 * hash(i + 11)), beat = Math.max(0, Math.sin(t * .4 + i * 1.7)); gull(g, x, y, k, d * Math.max(.62, smooth(z * 4)), 2 + Math.sin(t * 6 + i) * 7 * beat, Math.cos(u * 2.3) * .12) } g.globalAlpha = 1;
  }
  function shine(g, e) {
    const { W, H, S, n } = e, c = soft(e, 'warm', '255,222,156'), x = e.sunX; g.globalAlpha = lerp(.26, .36, n) * F; g.drawImage(c, x - W * .62, -H * .2, W * 1.24, H * 1.15); g.globalAlpha = 1;
  }
  root.Mood = { sky, haze, water, flock, air, shine, birds, gull, get flying() { return birds.some(b => b.t >= 0 && b.t < 4) } };
})(typeof self !== 'undefined' ? self : globalThis);
