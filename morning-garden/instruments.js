'use strict';
(function (root) {
  const TAU = Math.PI * 2, hz = m => 440 * 2 ** ((m - 69) / 12);
  const rng = s => () => (s = Math.imul(s ^ s >>> 15, 0x2c1b3c6d) + 0x9e3779b9 | 0, ((s ^ s >>> 13) >>> 0) / 4294967296);
  function partial(out, sr, f, amp, t60, phase, rise) {
    if (f > sr * .45 || amp < 1e-5) return; const w = TAU * f / sr, c = Math.cos(w), s = Math.sin(w), d = 10 ** (-3 / (t60 * sr)), n = Math.min(out.length, Math.ceil(t60 * sr * 1.35)), a = Math.max(1, rise * sr);
    let x = Math.cos(phase) * amp, y = Math.sin(phase) * amp;
    for (let i = 0; i < n; i++) { const e = i < a ? .5 - .5 * Math.cos(Math.PI * i / a) : 1; out[i] += y * e; const nx = (x * c - y * s) * d; y = (x * s + y * c) * d; x = nx }
  }
  function felt(m, sr) {
    const f = hz(m), len = Math.min(7, 7.5 - (m - 36) * .07), o = new Float32Array(len * sr | 0), r = rng(m * 7 + 1), B = 9e-5 * 2 ** ((m - 48) / 9), base = 15 * 2 ** (-(m - 40) / 17);
    for (let n = 1; n < 22; n++) {
      const fn = n * f * Math.sqrt(1 + B * n * n), roll = Math.exp(-fn / (900 + f * 1.1)) * Math.abs(Math.sin(Math.PI * n / 7.7)) / n ** .55, t = base / (1 + .32 * (n - 1) + fn / 2600);
      partial(o, sr, fn * 1.00016, roll * .62, t * .38, r() * .6, .006 + .002 * n); partial(o, sr, fn * .99988, roll * .40, t, r() * .6 + .4, .009);
    }
    let lp = 0, lp2 = 0; const k = 1 - Math.exp(-TAU * 260 / sr); for (let i = 0; i < sr * .09; i++) { const e = Math.exp(-i / (sr * .016)) * Math.min(1, i / (sr * .003)); lp += ((r() * 2 - 1) - lp) * k; lp2 += (lp - lp2) * k; o[i] += lp2 * e * .55 }
    return finish(o, sr, .19);
  }
  function lute(m, sr) {
    const over = 2, S = sr * over, f = hz(m), len = Math.min(5, 5.4 - (m - 40) * .055), N = len * S | 0, r = rng(m * 13 + 5), mix = clamp(.30 + (m - 40) * .004, .28, .5), P = S / f - mix, P0 = Math.floor(P - .5), fr = P - P0, ap = (1 - fr) / (1 + fr);
    const line = new Float32Array(P0); let l1 = 0, l2 = 0; const soft = Math.exp(-TAU * 2300 / S);
    for (let i = 0; i < P0; i++) { l1 = (r() * 2 - 1) * (1 - soft) + l1 * soft; l2 = l1 * (1 - soft) + l2 * soft; line[i] = l2 } const pick = Math.round(P0 * .22), ex = line.slice(); let mean = 0; for (let i = 0; i < P0; i++) { line[i] = ex[i] - ex[(i + pick) % P0]; mean += line[i] } mean /= P0; for (let i = 0; i < P0; i++) line[i] -= mean;
    const t60 = 5.6 * 2 ** (-(m - 45) / 20), g = 10 ** (-3 / (t60 * f)), raw = new Float32Array(N); let p = 0, z = 0, ax = 0, ay = 0;
    for (let i = 0; i < N; i++) { const v = line[p]; raw[i] = v; const q = g * ((1 - mix) * v + mix * z); z = v; const y = ap * q + ax - ap * ay; ax = q; ay = y; line[p] = y; if (++p === P0) p = 0 }
    const o = new Float32Array(N / over | 0); for (let i = 1; i < o.length - 1; i++) o[i] = .25 * raw[i * 2 - 1] + .5 * raw[i * 2] + .25 * raw[i * 2 + 1];
    const body = new Float32Array(o.length); for (const [bf, q, a] of [[118, 5, .5], [212, 6, .42], [395, 7, .3], [690, 6, .16]]) reson(o, body, sr, bf, q, a); for (let i = 0; i < o.length; i++) o[i] = o[i] * .8 + body[i];
    const rise = sr * .0025; for (let i = 0; i < rise; i++) o[i] *= .5 - .5 * Math.cos(Math.PI * i / rise); return finish(o, sr, .17);
  }
  function reson(a, out, sr, f, Q, g) { const w = TAU * f / sr, al = Math.sin(w) / (2 * Q), a0 = 1 + al, b0 = al / a0, a1 = -2 * Math.cos(w) / a0, a2 = (1 - al) / a0; let x1 = 0, x2 = 0, y1 = 0, y2 = 0; for (let i = 0; i < a.length; i++) { const y = b0 * (a[i] - x2) - a1 * y1 - a2 * y2; x2 = x1; x1 = a[i]; y2 = y1; y1 = y; out[i] += y * g } }
  function bars(m, sr) {
    const f = hz(m), len = 6.5, o = new Float32Array(len * sr | 0), r = rng(m * 3 + 2), t = 9 * 2 ** (-(m - 60) / 22);
    partial(o, sr, f, .9, t, .1, .010); partial(o, sr, f * 1.0007, .16, t * .8, .9, .012); partial(o, sr, f * 2.0, .035, t * .5, .3, .012); partial(o, sr, f * 3.985, .11 * Math.exp(-f / 900), t * .16, .5, .006); partial(o, sr, f * 9.7, .025 * Math.exp(-f / 500), t * .04, 1, .003);
    let lp = 0; const k = 1 - Math.exp(-TAU * 500 / sr); for (let i = 0; i < sr * .05; i++) { lp += ((r() * 2 - 1) - lp) * k; o[i] += lp * Math.exp(-i / (sr * .008)) * Math.min(1, i / (sr * .002)) * .10 }
    for (let i = 0; i < o.length; i++) { const s = i / sr; o[i] *= 1 - .13 * Math.min(1, s / .7) * (.5 + .5 * Math.sin(TAU * 3.1 * s + 1)) } return finish(o, sr, .15);
  }
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  function finish(o, sr, want) {
    let mean = 0; for (const v of o) mean += v; mean /= o.length; let e = 0; const n = Math.min(o.length, sr * .6 | 0); for (let i = 0; i < n; i++) e += (o[i] - mean) ** 2; const g = want / Math.sqrt(e / n + 1e-12), tail = sr * .5 | 0;
    for (let i = 0; i < o.length; i++) { const left = o.length - 1 - i; o[i] = (o[i] - mean * (left < tail ? left / tail : 1)) * g * (left < tail ? .5 - .5 * Math.cos(Math.PI * left / tail) : 1) } const st = sr * .002 | 0; for (let i = 0; i < st; i++) o[i] *= i / st; return o;
  }
  function room(sr, secs = 2.9) {
    return [3, 17].map(seed => { const r = rng(seed), n = secs * sr | 0, o = new Float32Array(n); let a = 0, b = 0; for (let i = 0; i < n; i++) { const t = i / sr, cut = 5200 * Math.exp(-t * 1.5) + 420, k = 1 - Math.exp(-TAU * cut / sr); a += ((r() * 2 - 1) - a) * k; b += (a - b) * k; o[i] = b * 10 ** (-3 * t / secs) * Math.min(1, Math.max(0, (t - .012) / .05)) / Math.sqrt(k) }
      for (let j = 0; j < 9; j++) { const at = (.011 + r() * .062) * sr | 0; o[at] += (r() < .5 ? -1 : 1) * .5 * (1 - j / 12) } let e = 0; for (const v of o) e += v * v; const g = 1 / Math.sqrt(e), tail = sr * .3 | 0; for (let i = 0; i < n; i++) o[i] *= g * Math.min(1, (n - 1 - i) / tail); return o });
  }
  root.Instruments = { felt, lute, bars, room, note: (k, m, sr) => root.Instruments[k](m, sr) };
})(typeof self !== 'undefined' ? self : globalThis);
