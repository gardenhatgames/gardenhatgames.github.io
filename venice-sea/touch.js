'use strict';
(function (root) {
  const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v, smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t) };
  const hash = v => { const q = Math.sin(v * 12.9898) * 43758.5453; return q - Math.floor(q) }, rise = (t, T, a = .25, b = .8) => smooth(t / a) * (1 - smooth((t - T + b) / b));
  const LAST = { water: 2.2, greet: 1.9, birds: 14 };
  let on = [], now = 0, make = null, glowC = null, count = 0;
  const S = () => root.Street, calm = () => S().calm;

  function at(p) {
    const st = S(), P = st.P, k = st.scale, x = st.unit(p.x), y = (p.y - st.ground) / k, pad = Math.max(4, 13 / k), q = st.parts, near = (dx, dy, rx, ry) => Math.abs(dx) < rx + pad * .5 && Math.abs(dy) < ry + pad * .5;
    if (near(x - P.x, y - 34, 30, 30) || near(x - P.x + 74 * (st.short || 1), y - 6, 16, 50)) return { k: 'greet', o: P, x: P.x, y: 10 };
    for (const o of st.people) if (o.on && near(x - o.x, y + 43 + q.rise(o.x), 15, 60)) return { k: 'greet', o, x: o.x, y: -104 - q.rise(o.x) };
    if (root.Mood && root.Mood.birds && !calm()) for (const b of root.Mood.birds) if (b.t < 0 && near(x - b.x, y - b.y + 6, 9, 9)) return { k: 'birds', x: b.x, y: b.y };
    if (y > q.LIP + 4 || y > q.HZ + 14 && x > q.quayEnd + 10 || q.gaps.some(([a, b]) => x > a + 40 && x < b - 40 && y > -20)) return { k: 'water', x, y, walk: true };
    return null;
  }

  function press(p) {
    const t = at(p); if (!t) return {}; if (t.walk) { play(t); return {} } return { hold: true, tap: () => play(at(p) || t) };
  }
  const same = (a, b) => a.k === b.k && a.o === b.o && Math.abs(a.x - b.x) < 14;
  function play(t) {
    const old = on.find(o => same(o, t)); if (old && t.k !== 'water') { if (old.t < (t.k === 'greet' || t.k === 'birds' ? LAST[t.k] : .5)) return; on.splice(on.indexOf(old), 1);  }
    if (calm() && t.k === 'water') return; if (on.length > 11) on.shift(); on.push({ ...t, t: 0, s: ++count * 7.31 }); if (t.k === 'birds') scatter(t); say(t);
  }
  function scatter(t) { t = on[on.length - 1]; t.flock = root.Mood.birds.filter(b => b.t < 0 && Math.abs(b.x - t.x) < 70); for (const b of t.flock) { b.t = 0; b.d = b.x >= t.x - 4 ? 1 : -1 } }

  function step(dt) {
    for (const o of on) { o.t += dt; if (o.k === 'greet') o.o.greet = calm() ? 0 : clamp(o.t / LAST.greet, 0, 1);
      if (o.k === 'birds') { const st = S(), close = o.flock.some(b => [st.P, ...st.people.filter(p => p.on)].some(p => Math.abs(p.x - b.x) < 74)); if (o.t > 7 && !o.back) { if (close) o.t = 6.9; else o.back = 1e-6 } if (o.back) o.back += dt; for (const [i, b] of o.flock.entries()) if (o.back) { const u = 3.9 - (o.back - i * .22) * 1.15; b.t = u > .02 ? Math.min(3.99, u) : -1 } else if (b.t > 4 && b.t < 40) b.t = 4.5; if (o.back && o.flock.every(b => b.t < 0)) o.t = 99 } }
    on = on.filter(o => { if (o.t < (o.k === 'birds' ? 90 : LAST[o.k])) return true; if (o.k === 'greet') o.o.greet = 0; return false });
  }
  function glow() { if (!glowC) { glowC = make(); glowC.width = glowC.height = 128; const g = glowC.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64); for (const [p, a] of [[0, .9], [.25, .48], [.6, .13], [1, 0]]) r.addColorStop(p, `rgba(255,246,206,${a})`); g.fillStyle = r; g.fillRect(0, 0, 128, 128) } return glowC }
  const halo = (g, x, y, rx, ry, a) => { if (a > .008) { g.globalAlpha = Math.min(1, a); g.drawImage(glow(), x - rx, y - ry, rx * 2, ry * 2); g.globalAlpha = 1 } };
  const oval = (g, c, w, x, y, rx, ry, a) => { if (a <= .01) return; g.globalAlpha = a; g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.stroke(); g.globalAlpha = 1 };

  function rings(g, o, c) { for (let i = 0; i < 3; i++) { const u = (o.t - i * .28) / 1.3; if (u > 0 && u < 1) oval(g, c, 1.5, o.x, o.y, 3 + u * 34, (3 + u * 34) * .2, .62 * (1 - u) * smooth(u * 8)) } }
  const BACK = { water(g, o) { rings(g, o, '#ffffff') } };
  const FRONT = {
    greet(g, o) { if (calm()) halo(g, o.x, o.y + 20, 34, 44, rise(o.t, 1.6) * .3) },
  };
  function draw(g, front, e) {
    if (!front) { make = e.make; const dt = clamp(e.now - now, 0, .1); now = e.now; if (on.length) step(dt) } if (!on.length) return; g.save(); g.globalAlpha = 1; for (const o of on) { const f = (front ? FRONT : BACK)[o.k]; if (f) f(g, o) } g.restore(); g.globalAlpha = 1;
  }

  const SR = 22050, made = new Map();
  const FILL = {
    wings(x, r) { let l = 0, h = 0; for (let i = 0; i < x.length; i++) { const t = i / SR, u = t / (x.length / SR), beat = Math.max(0, Math.sin(TAU * (19 - 5 * u) * t)) ** 2; l += ((r() * 2 - 1) - l) * .3; h += (l - h) * .04; x[i] = (l - h) * beat * Math.min(1, t * 30) * (1 - u) ** 1.6 * 1.1 } },
    drip(x, r) { for (const [d, f, g] of [[0, 620, 1], [.13, 840, .5], [.3, 710, .3]]) for (let i = 0, a = d * SR | 0; a + i < x.length && i < SR * .12; i++) { const t = i / SR; x[a + i] += g * .5 * Math.sin(TAU * f * (t + 3.4 * t * t)) * Math.exp(-t * 34) * Math.min(1, t * 400) } },
  };
  const OF = { birds: ['wings', .2], water: ['drip', .13] }, LONG = { wings: 1.1, drip: .6 };
  function samples(k) {
    let s = 77; const r = () => ((s = s * 16807 % 2147483647) - 1) / 2147483646, x = new Float32Array(SR * LONG[k] | 0); FILL[k](x, r); const n = 400; for (let i = 0; i < n; i++) x[x.length - 1 - i] *= i / n; return x;
  }
  function say(t) {
    const q = OF[t.k], b = q && root.Music && root.Music.bus && root.Music.bus(); if (!b || !b.running || !b.air) return; const c = b.ctx; let u = made.get(q[0]); if (!u || u.c !== c) { const d = samples(q[0]), f = c.createBuffer(1, d.length, SR); f.copyToChannel(d, 0); made.set(q[0], u = { c, f }) }
    const s = c.createBufferSource(), a = c.createGain(), sx = S().sx(t.x), pan = clamp(sx / S().width * 2 - 1, -1, 1) * .6; s.buffer = u.f; s.playbackRate.value = .95 + .1 * hash(count * 3.3); a.gain.value = q[1]; s.connect(a); let o = a; if (c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan; a.connect(p); o = p } o.connect(b.air); s.start(c.currentTime + .005);
  }

  root.Touch = { press, points: p => { const t = at(p); return !!t }, draw, get stirring() { return on.some(o => o.k !== 'birds' || o.t < 4 || o.back) }, debug: { at, play, samples, get on() { return on }, OF, clear() { for (const o of on) if (o.k === 'greet') o.o.greet = 0; on = [] } } };
})(typeof self !== 'undefined' ? self : globalThis);
