'use strict';
(function (root) {
  const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t) };
  const hash = v => { const q = Math.sin(v * 12.9898) * 43758.5453; return q - Math.floor(q) }, rise = (t, T, a = .25, b = .8) => smooth(t / a) * (1 - smooth((t - T + b) / b));
  const LAST = { lamp: 2.4, window: 4.2, star: 2.2, moon: 2.4, tree: 3.4, puff: 3.4, bell: 2, home: 2.2, fountain: 2.4, ring: 1.9, river: 2.2, cup: 2.2, greet: 1.9, birds: 14 };
  const PUDDLES = [[92, 74, 58, 7], [300, 112, 82, 11], [418, 62, 46, 5]];
  let on = [], now = 0, make = null, glowC = null, count = 0, night = 0;
  const S = () => root.Street, calm = () => S().calm;

  function at(p) {
    const st = S(), P = st.P, k = st.scale, x = st.unit(p.x), y = (p.y - st.ground) / k, pad = Math.max(4, 13 / k), q = st.parts, near = (dx, dy, rx, ry) => Math.abs(dx) < rx + pad * .5 && Math.abs(dy) < ry + pad * .5;
    const folk = st.people.filter(o => o.on && !o.din); for (const o of folk) if (near(x - o.x, y + 43, 15, 60)) return { k: 'greet', o, x: o.x, y: -104 };
    if (near(x - P.x, y + 40, 15, 60)) return { k: 'greet', o: P, x: P.x, y: -104 };
    if (root.Mood && root.Mood.birds && !calm()) for (const b of root.Mood.birds) if (b.t < 0 && near(x - b.x, y - b.y + 6, 9, 9)) return { k: 'birds', x: b.x, y: b.y };
    for (const o of st.items) if (o.t === 'cafe' && x > o.x && x < o.x + o.w) for (const a of o.tables || []) if (near(x - o.x - a, y + 43, 20, 10)) return { k: 'cup', x: o.x + a, y: -44 };
    for (const o of st.guests) if (o.sit && o.up < .1 && near(x - o.x, y + 46, 15, 40)) return { k: 'cup', o, x: o.x + o.d * 37, y: -44, who: o };
    for (const l of st.lamps) if (near(x - l.x, y + 198, 12, 24)) return { k: 'lamp', l, x: l.x, y: -198 };
    for (const o of st.items) if (o.t === 'square' && near(x - o.x - 330, y + 72, 25, 74)) return { k: 'fountain', x: o.x + 330, y: -72 };
    for (const t of q.trees) if (!t.b && leafy(t, x, y)) return { k: 'tree', tr: t, x, y };
    for (const d of q.doors) if (near(x - d.x, y + d.h / 2, d.w / 2 - 3, d.h / 2)) { const o = st.items.find(o => d.x >= o.x && d.x < o.x + o.w); return { k: o && o.t === 'house' ? 'home' : 'bell', d, x: d.x, y: -d.h } }
    for (const o of st.items) if (o.t === 'house' && o.shop && x > o.x + o.w * .44 + 8 && x < o.x + o.w * .94 - 8 && y > -112 && y < -30) return { k: 'bell', shop: 1, x: o.x + o.w * .69, y: -112, w: o.w * .5 - 24 };
    let b = null, bd = 9e9; for (const l of q.lights) if (l.k < 3 && l.w > 12 && near(x - l.x - l.w / 2, y - l.y - l.h / 2, l.w / 2, l.h / 2)) { const d = Math.hypot(x - l.x - l.w / 2, y - l.y - l.h / 2); if (d < bd) { bd = d; b = l } } if (b) return { k: 'window', l: b, x: b.x + b.w / 2, y: b.y + b.h / 2 };
    for (const t of q.trees) if (t.b && y < -238 && leafy(t, x, y)) return { k: 'tree', tr: t, x, y };
    for (const c of q.chims) if (near(x - c.x, y - c.y - 20, 18, 26)) return { k: 'puff', x: c.x, y: c.y };
    if (y > 40) { const u = ((x % 512) + 512) % 512; for (const [a, b, c, d] of PUDDLES) if (Math.hypot((u - a) / c, (y - b) / (d * 1.6)) < 1) return { k: 'ring', x, y: clamp(y, b - d * .5, b + d * .5), px: x - u + a, py: b, rx: c, ry: d, walk: true, plain: true }; return null }
    const end = st.items[st.items.length - 1]; if (end && end.t === 'quay' && x > end.x && y > -108 && y < -62) return { k: 'river', x, y, plain: true };
    const top = roof(st, x); if (y > top) return null; night = st.night; if (night < .42) return null;
    const m = moonAt(st); if (Math.hypot(p.x - m.x, p.y - m.y) < m.r + 10) return { k: 'moon', x: m.x, y: m.y, r: m.r, sky: true };
    return p.y < st.ground * .7 ? { k: 'star', x: p.x, y: p.y, sky: true, plain: true, fall: count % 4 === 3 } : null;
  }
  const leafy = (t, x, y) => Math.hypot((x - t.x) / (80 * t.k), (y - t.y - 8 + 232 * t.k) / (78 * t.k)) < 1;
  const moonAt = st => ({ x: st.width * .63 - st.P.cam * st.scale * .02, y: st.ground * .27 - 30 * st.scale * st.night, r: 13 * st.scale });
  function roof(st, x) {
    const o = st.items.find(o => x >= o.x && x < o.x + o.w); if (!o) return -150; if (o.t === 'house') return -(o.ground || 150) - o.floors * 104 - 110; if (o.t === 'gallery') return -292 - o.floors * 104 - 110; if (o.t === 'cafe') return -300 - o.floors * 104 - 110; return o.t === 'square' ? -335 : o.t === 'garden' ? -290 : o.t === 'lane' ? -330 : -205;
  }

  function press(p) {
    const t = at(p); if (!t) return {}; if (t.walk) { play(t); return {} } return { hold: true, tap: () => play(at(p) || t) };
  }
  const same = (a, b) => a.k === b.k && (a.o || a.l || a.tr || a.d || 0) === (b.o || b.l || b.tr || b.d || 0) && Math.abs(a.x - b.x) < 14;
  function play(t) {
    const old = on.find(o => same(o, t)); if (old && !/ring|river|star/.test(t.k)) { if (old.t < (t.k === 'greet' || t.k === 'birds' ? LAST[t.k] : .5)) return; on.splice(on.indexOf(old), 1); t.from = t.k === 'window' ? old.a || 0 : 0 }
    if (calm() && (t.k === 'ring' || t.k === 'river')) return; if (on.length > 11) on.shift(); on.push({ ...t, t: 0, s: ++count * 7.31 }); if (t.k === 'birds') scatter(t); say(t);
  }
  function scatter(t) { t = on[on.length - 1]; t.flock = root.Mood.birds.filter(b => b.t < 0 && Math.abs(b.x - t.x) < 70); for (const b of t.flock) { b.t = 0; b.d = b.x >= t.x - 4 ? 1 : -1 } }

  function step(dt) {
    for (const o of on) { o.t += dt; if (o.k === 'greet') o.o.greet = calm() ? 0 : clamp(o.t / LAST.greet, 0, 1); if (o.k === 'cup' && o.who) o.who.toast = calm() ? 0 : rise(o.t, 1.9, .5, .6);
      if (o.k === 'birds') { const st = S(), close = o.flock.some(b => [st.P, ...st.people.filter(p => p.on)].some(p => Math.abs(p.x - b.x) < 74)); if (o.t > 7 && !o.back) { if (close) o.t = 6.9; else o.back = 1e-6 } if (o.back) o.back += dt; for (const [i, b] of o.flock.entries()) if (o.back) { const u = 3.9 - (o.back - i * .22) * 1.15; b.t = u > .02 ? Math.min(3.99, u) : -1 } else if (b.t > 4 && b.t < 40) b.t = 4.5; if (o.back && o.flock.every(b => b.t < 0)) o.t = 99 } }
    on = on.filter(o => { if (o.t < (o.k === 'birds' ? 90 : LAST[o.k])) return true; if (o.k === 'greet') o.o.greet = 0; if (o.who) o.who.toast = 0; return false });
  }
  function glow() { if (!glowC) { glowC = make(); glowC.width = glowC.height = 128; const g = glowC.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64); for (const [p, a] of [[0, .9], [.25, .48], [.6, .13], [1, 0]]) r.addColorStop(p, `rgba(255,212,142,${a})`); g.fillStyle = r; g.fillRect(0, 0, 128, 128) } return glowC }
  const halo = (g, x, y, rx, ry, a) => { if (a > .008) { g.globalAlpha = Math.min(1, a); g.drawImage(glow(), x - rx, y - ry, rx * 2, ry * 2); g.globalAlpha = 1 } };
  const oval = (g, c, w, x, y, rx, ry, a) => { if (a <= .01) return; g.globalAlpha = a; g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.stroke(); g.globalAlpha = 1 };

  function look(g, o) {
    const l = o.l, a = o.a = Math.max(o.from * (1 - smooth(o.t / .5)), rise(o.t, LAST.window, .5, 1.1)), big = l.w > 20, s = l.h / 74; g.save(); g.beginPath(); g.rect(l.x, l.y, l.w, l.h); g.clip(); g.globalAlpha = a; const c = g.createLinearGradient(0, l.y, 0, l.y + l.h); c.addColorStop(0, '#ffdc98'); c.addColorStop(1, '#eba35e'); g.fillStyle = c; g.fillRect(l.x, l.y, l.w, l.h);
    if (big && !calm()) { const side = hash(l.x) < .5 ? -1 : 1, come = smooth((o.t - .5) / .8) * (1 - smooth((o.t - 3) / .7)), lean = Math.sin(clamp(o.t - 1.4, 0, 1.4) / 1.4 * TAU) * 1.3, x = l.x + l.w * (.5 + side * (1 - come) * .95) + lean, y = l.y + l.h * .5; g.globalAlpha = a * .86; g.fillStyle = '#5f3438'; g.beginPath(); g.ellipse(x, y, 6.4 * s, 7.4 * s, 0, 0, TAU); g.fill(); if (hash(l.y + l.x) < .55) { g.beginPath(); g.arc(x - side * 1.5 * s, y - 8 * s, 3.4 * s, 0, TAU); g.fill() } g.beginPath(); g.moveTo(x - 14 * s, l.y + l.h + 1); g.quadraticCurveTo(x - 13 * s, y + 10 * s, x - 3.4 * s, y + 8 * s); g.lineTo(x + 3.4 * s, y + 8 * s); g.quadraticCurveTo(x + 13 * s, y + 10 * s, x + 14 * s, l.y + l.h + 1); g.fill() }
    if (big) { g.globalAlpha = a * .5; g.fillStyle = '#fff4da'; for (const q of [0, 1]) { const e = q ? l.x + l.w : l.x, d = q ? -1 : 1; g.beginPath(); g.moveTo(e, l.y); g.lineTo(e + d * l.w * .26, l.y); g.quadraticCurveTo(e + d * l.w * .2, l.y + l.h * .5, e + d * l.w * .1, l.y + l.h); g.lineTo(e, l.y + l.h); g.fill() } }
    g.globalAlpha = a * .8; g.fillStyle = '#7a4c42'; g.fillRect(l.x + l.w / 2 - .9, l.y, 1.8, l.h); for (const q of [1, 2]) g.fillRect(l.x, l.y + l.h * q / 3, l.w, 1.2); g.restore(); g.globalAlpha = 1; halo(g, o.x, o.y, l.w * 2 + 14, l.h * 1.2, a * .3);
  }
  function door(g, o) {
    const a = rise(o.t, LAST[o.k], .3, .8), d = o.d; if (d) { halo(g, o.x, -d.h * .55, d.w * 1.5, d.h * .62, a * (o.k === 'home' ? .4 : .34)); if (o.k === 'home') { halo(g, o.x, -d.h - 10, 48, 34, a * .5); return } } else halo(g, o.x, -72, o.w * .75, 58, a * .38); if (calm()) return;
    const x = d ? o.x + d.w / 2 + 5 : o.x + o.w / 2 + 2, y = d ? -Math.min(150, d.h - 6) : -112, w = Math.sin(o.t * 15) * .5 * Math.exp(-o.t * 1.9); g.save(); g.globalAlpha = a; g.translate(x, y); g.strokeStyle = '#3a2f36'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(-6, -2); g.quadraticCurveTo(0, -6, 1, 0); g.stroke(); g.rotate(w); g.fillStyle = '#e6bd68'; g.beginPath(); g.moveTo(-1.4, 1); g.quadraticCurveTo(-3.6, 3, -4.2, 8.6); g.lineTo(-6, 10.6); g.lineTo(6, 10.6); g.lineTo(4.2, 8.6); g.quadraticCurveTo(3.6, 3, 1.4, 1); g.fill(); g.fillStyle = '#9c7234'; g.beginPath(); g.arc(-w * 5, 11.6, 1.7, 0, TAU); g.fill(); g.restore();
  }
  function rings(g, o, c) { for (let i = 0; i < 3; i++) { const u = (o.t - i * .28) / 1.3; if (u > 0 && u < 1) oval(g, c, 1.5, o.x, o.y, 3 + u * 34, (3 + u * 34) * .2, .62 * (1 - u) * smooth(u * 8)) } }
  const BACK = {
    window: look, bell: door, home: door,
    puff(g, o) { if (calm()) return halo(g, o.x, o.y + 10, 40, 34, rise(o.t, 1.6) * .3); for (let i = 0; i < 5; i++) { const u = (o.t - i * .2) / 2.4; if (u <= 0 || u >= 1) continue; const r = 5 + u * 19; g.globalAlpha = .34 * smooth(u * 7) * (1 - u); g.fillStyle = '#dccad6'; g.beginPath(); g.ellipse(o.x + u * u * 34 + Math.sin(u * 6 + i) * 4 * u, o.y - 4 - u * 74, r, r * .8, 0, 0, TAU); g.fill() } g.globalAlpha = 1 },
    river(g, o) { g.save(); g.beginPath(); g.rect(o.x - 60, -110, 120, 55); g.clip(); rings(g, o, '#ffe6bd'); g.restore() },
  };
  const FRONT = {
    lamp(g, o) { const a = rise(o.t, LAST.lamp, .3, 1.3), y = -198; halo(g, o.x, y, 150, 150, a * .62); halo(g, o.x, y, 34, 34, a * .8); halo(g, o.x, 20, 130, 30, a * .34); if (calm()) return; for (let i = 0; i < 2; i++) { const t = o.t * (3.1 + i * .7) + i * 2.4, m = smooth(o.t / .7) * (1 - smooth((o.t - 1.6) / .8)); g.globalAlpha = .75 * m; g.fillStyle = '#fff1cf'; const f = .6 + .4 * Math.abs(Math.sin(o.t * 26 + i)); g.beginPath(); g.ellipse(o.x + Math.cos(t) * (17 + i * 6), y + Math.sin(t * 1.3 + i) * 13, 1.9, 1.5 * f, t, 0, TAU); g.fill() } g.globalAlpha = 1 },
    tree(g, o) { const T = o.tr, n = 9, floor = T.b ? -240 : 12; if (calm()) return halo(g, o.x, o.y, 60, 50, rise(o.t, 1.6) * .24); for (let i = 0; i < n; i++) { const h = hash(o.s + i), h2 = hash(o.s + i * 3.7), t = o.t - h * .7, x0 = clamp(o.x + (h2 - .5) * 62, T.x - 74 * T.k, T.x + 74 * T.k), y0 = o.y + (h - .4) * 34; if (t <= 0) continue; const y = y0 + t * (52 + 34 * h) + t * t * 9, a = smooth(t * 5) * (1 - smooth((t - 1.9) / .7)) * (1 - smooth((y - floor + 14) / 14)); if (a <= .01) continue; g.save(); g.globalAlpha = a * .92; g.translate(x0 + Math.sin(t * 3 + h * 9) * 13 * Math.min(1, t) - t * 5, y); g.rotate(Math.sin(t * 3.4 + h2 * 7) * 1.2); g.fillStyle = ['#c99a4e', '#a9704a', '#8d9a5c'][i % 3]; g.beginPath(); g.ellipse(0, 0, 4.8, 2.4, 0, 0, TAU); g.fill(); g.restore() } },
    fountain(g, o) { const a = rise(o.t, LAST.fountain, .3, .8); halo(g, o.x, -76, 46, 54, a * .26); if (calm()) return; g.save(); g.lineCap = 'round'; for (let i = 0; i < 14; i++) { const h = hash(o.s + i), u = (o.t * 1.5 + h) % 1; g.globalAlpha = a * .8 * Math.sin(u * Math.PI); g.fillStyle = '#eef3ff'; g.beginPath(); g.arc(o.x + (h - .5) * 7 + (h - .5) * 26 * u * u, -98 + u * u * 47, 1.5, 0, TAU); g.fill() } g.restore(); for (let i = 0; i < 3; i++) { const u = (o.t * .8 + i / 3) % 1; oval(g, '#e6ecff', 1.4, o.x, 5, 20 + u * 40, 2 + u * 6, a * .5 * (1 - u) * smooth(u * 6)) } },
    ring(g, o) { g.save(); g.beginPath(); g.ellipse(o.px, o.py, o.rx, o.ry * 1.25, 0, 0, TAU); g.clip(); rings(g, o, '#ffe9c6'); g.restore() },
    cup(g, o) { const a = rise(o.t, LAST.cup, .3, .9); halo(g, o.x + 6, -48, 58, 54, a * .5); if (calm()) return; g.lineCap = 'round'; g.strokeStyle = '#fff6e6'; g.lineWidth = 2; for (const d of [-3, 3]) { g.globalAlpha = a * .34; g.beginPath(); for (let k = 0; k < 9; k++) { const u = k / 8; g.lineTo(o.x - 8 + d + Math.sin(o.t * 2.2 + u * 5 + d) * 3.4 * u, -44 - u * (16 + 20 * a)) } g.stroke() } g.globalAlpha = 1 },
    greet(g, o) { if (calm()) halo(g, o.o.x, -84, 34, 44, rise(o.t, 1.6) * .3) },
  };
  function draw(g, front, e) {
    if (!front) { make = e.make; const dt = clamp(e.now - now, 0, .1); now = e.now; if (on.length) step(dt) } if (!on.length) return; g.save(); g.globalAlpha = 1; for (const o of on) { const f = (front ? FRONT : BACK)[o.k]; if (f && !o.sky) f(g, o) } g.restore(); g.globalAlpha = 1;
  }
  function sky(g, e) {
    for (const o of on) { if (!o.sky) continue; make = make || e.make; if (o.k === 'moon') { const m = moonAt(S()); halo(g, m.x, m.y, 120 * e.S, 120 * e.S, rise(o.t, LAST.moon, .5, 1.2) * .5); continue }
      const a = rise(o.t, LAST.star, .3, 1), tw = calm() ? .7 : .7 + .3 * Math.sin(o.t * 9), z = 7 * tw * a * Math.max(.8, e.S); halo(g, o.x, o.y, 20 * e.S + 6, 20 * e.S + 6, a * .5); g.globalAlpha = a; g.fillStyle = '#fff6de'; g.beginPath(); for (let i = 0; i < 8; i++) { const r = i % 2 ? z * .2 : z, q = i * Math.PI / 4; g.lineTo(o.x + Math.cos(q) * r, o.y + Math.sin(q) * r) } g.closePath(); g.fill();
      if (o.fall && !calm() && o.t > .5) { const u = (o.t - .5) / .9; if (u < 1) { const x = o.x + 30 + u * 130 * e.S, y = o.y + 14 + u * 44 * e.S, l = g.createLinearGradient(x - 56 * e.S, y - 19 * e.S, x, y); l.addColorStop(0, 'rgba(255,244,214,0)'); l.addColorStop(1, 'rgba(255,248,228,.9)'); g.strokeStyle = l; g.lineWidth = 1.7; g.lineCap = 'round'; g.globalAlpha = Math.sin(u * Math.PI); g.beginPath(); g.moveTo(x - 56 * e.S, y - 19 * e.S); g.lineTo(x, y); g.stroke() } } g.globalAlpha = 1 }
  }

  const SR = 22050, made = new Map(), TONE = { bell: [[[0, 1], [.16, .5]], [[1318, 1, .5], [2637, .5, .28], [3540, .28, .16], [5270, .12, .07]]], cup: [[[0, 1], [.07, .55]], [[2430, 1, .05], [3690, .7, .035], [5730, .4, .022]]], lamp: [[[0, 1]], [[1046, 1, .5], [2093, .22, .3]]], star: [[[0, .8], [.11, 1]], [[2093, 1, .45], [4186, .18, .2]]] };
  const FILL = {
    knock(x, r) { for (const d of [0, .19]) for (let i = 0, a = d * SR | 0; a + i < x.length && i < SR * .12; i++) { const t = i / SR; x[a + i] += (Math.sin(TAU * 172 * t) + .5 * Math.sin(TAU * 296 * t) + (r() * 2 - 1) * .25 * Math.exp(-t * 300)) * Math.exp(-t * 46) * Math.min(1, t * 900) * .5 } },
    wings(x, r) { let l = 0, h = 0; for (let i = 0; i < x.length; i++) { const t = i / SR, u = t / (x.length / SR), beat = Math.max(0, Math.sin(TAU * (19 - 5 * u) * t)) ** 2; l += ((r() * 2 - 1) - l) * .3; h += (l - h) * .04; x[i] = (l - h) * beat * Math.min(1, t * 30) * (1 - u) ** 1.6 * 1.1 } },
    leaves(x, r) { let l = 0, h = 0, e = 0; for (let i = 0; i < x.length; i++) { const u = i / x.length; if (r() < .0016 * (1 - u)) e = .5 + r() * .5; e *= .9988; l += ((r() * 2 - 1) - l) * .5; h += (l - h) * .14; x[i] = (l - h) * (.16 + e) * Math.sin(Math.PI * Math.sqrt(u)) * .7 } },
    drip(x, r) { for (const [d, f, g] of [[0, 620, 1], [.13, 840, .5], [.3, 710, .3]]) for (let i = 0, a = d * SR | 0; a + i < x.length && i < SR * .12; i++) { const t = i / SR; x[a + i] += g * .5 * Math.sin(TAU * f * (t + 3.4 * t * t)) * Math.exp(-t * 34) * Math.min(1, t * 400) } },
    puff(x, r) { let l = 0; for (let i = 0; i < x.length; i++) { const u = i / x.length; l += ((r() * 2 - 1) - l) * .06; x[i] = l * Math.sin(Math.PI * Math.sqrt(u)) ** 2 * 1.3 } },
    latch(x, r) { let l = 0; for (let i = 0; i < x.length; i++) { const t = i / SR; l += ((r() * 2 - 1) - l) * .35; x[i] = l * .5 * (Math.exp(-t * 130) + .6 * (t > .09 ? Math.exp(-(t - .09) * 150) : 0)) + .1 * Math.sin(TAU * 410 * t) * Math.exp(-t * 60) } },
  };
  const OF = { bell: ['bell', .11], home: ['knock', .15], cup: ['cup', .12], lamp: ['lamp', .035], star: ['star', .03], moon: ['star', .025], birds: ['wings', .2], tree: ['leaves', .22], fountain: ['drip', .16], ring: ['drip', .12], river: ['drip', .12], puff: ['puff', .22], window: ['latch', .14] }, LONG = { wings: 1.1, leaves: 1.3, puff: .7, latch: .3, knock: .5, drip: .6 };
  function samples(k) {
    let s = 77; const r = () => ((s = s * 16807 % 2147483647) - 1) / 2147483646, T = TONE[k], x = new Float32Array(SR * (T ? 1.5 : LONG[k]) | 0); if (!T) FILL[k](x, r); else for (const [d, g] of T[0]) for (const [f, a, q] of T[1]) for (let i = d * SR | 0; i < x.length; i++) { const t = i / SR - d; x[i] += g * a * Math.sin(TAU * f * t) * Math.exp(-t / q) * Math.min(1, t * 700) * .5 } const n = 400; for (let i = 0; i < n; i++) x[x.length - 1 - i] *= i / n; return x;
  }
  function say(t) {
    const q = OF[t.k], b = q && root.Music && root.Music.bus && root.Music.bus(); if (!b || !b.running || !b.air) return; const c = b.ctx; let u = made.get(q[0]); if (!u || u.c !== c) { const d = samples(q[0]), f = c.createBuffer(1, d.length, SR); f.copyToChannel(d, 0); made.set(q[0], u = { c, f }) }
    const s = c.createBufferSource(), a = c.createGain(), sx = t.sky ? t.x : S().sx(t.x), pan = clamp(sx / S().width * 2 - 1, -1, 1) * .6; s.buffer = u.f; s.playbackRate.value = .95 + .1 * hash(count * 3.3); a.gain.value = q[1]; s.connect(a); let o = a; if (c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan; a.connect(p); o = p } o.connect(b.air); s.start(c.currentTime + .005);
  }

  root.Touch = { press, points: p => { const t = at(p); return !!t && !t.plain }, draw, sky, get stirring() { return on.some(o => o.k !== 'birds' || o.t < 4 || o.back) }, debug: { at, play, samples, get on() { return on }, OF, clear() { for (const o of on) if (o.k === 'greet') o.o.greet = 0; on = [] } } };
})(typeof self !== 'undefined' ? self : globalThis);
