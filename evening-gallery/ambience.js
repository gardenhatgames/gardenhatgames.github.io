'use strict';
(function (root) {
  const TAU = Math.PI * 2, rng = s => () => ((s = s * 16807 % 2147483647) - 1) / 2147483646, RATE = 16000;
  const VOWELS = [[660, 1720, 2410], [530, 1840, 2480], [390, 1990, 2550], [570, 840, 2410], [440, 1020, 2240], [490, 1350, 1690], [520, 1190, 2390], [730, 1090, 2440], [300, 870, 2240], [500, 1500, 2500]];
  function* babble({ seconds = 19, voices = 9, seed = 7 } = {}) {
    const N = seconds * RATE, out = [new Float32Array(N), new Float32Array(N)], r = rng(seed);
    for (let v = 0; v < voices; v++) {
      const low = v % 2 === 0, base = low ? 96 + r() * 34 : 168 + r() * 46, k = low ? 1 : 1.14, pan = (v + .5) / voices * 1.5 - .75, far = .45 + .55 * r(), amp = new Float32Array(N), f0 = new Float32Array(N), F = [0, 1, 2].map(() => new Float32Array(N)), hiss = new Float32Array(N);
      let t = r() * 1.4; const end = t + seconds - 1.1; let last = VOWELS[r() * VOWELS.length | 0];
      while (t < end) {
        const n = 4 + (r() * 11 | 0), lift = .92 + r() * .2, ask = r() < .22; for (let s = 0; s < n && t < end; s++) {
          const d = (.13 + r() * .11) * (s === n - 1 ? 1.5 : 1), vow = VOWELS[r() * VOWELS.length | 0], loud = (.55 + r() * .45) * (r() < .3 ? 1.25 : 1) * (s === n - 1 ? .7 : 1), p = lift * (1.1 - .22 * s / n) * (1 + (r() - .5) * .16) * (ask && s === n - 1 ? 1.22 : 1), a = t * RATE | 0, m = d * RATE | 0, cons = r();
          for (let i = 0; i < m; i++) { const j = (a + i) % N, u = i / m, e = u < .28 ? Math.sin(u / .28 * Math.PI / 2) ** 2 : Math.cos((u - .28) / .72 * Math.PI / 2) ** 1.3; amp[j] = Math.max(amp[j], loud * (.12 + .88 * e)); f0[j] = base * p * (1 + .05 * Math.sin(u * Math.PI)); const g = u < .35 ? .5 + u / .7 : 1; for (let q = 0; q < 3; q++) F[q][j] = (last[q] + (vow[q] - last[q]) * g) * k; if (cons < .42 && u < .3) hiss[j] = .5 * Math.sin(u / .3 * Math.PI) * loud } last = vow; t += d * (.94 + r() * .12);
        }
        t += .35 + r() * r() * 2.6;
      }
      const y = new Float32Array(N), st = [0, 1, 2].map(() => [0, 0]); let ph = 0, fA = base, aA = 0, FF = [500, 1500, 2500].map(x => x * k), tilt = 0, ns = 0, dc = 0, prev = 0; const warm = RATE * .3 | 0;
      for (let i = -warm; i < N; i++) {
        const j = (i + N) % N; if (f0[j]) fA += (f0[j] - fA) * .0025; aA += (amp[j] - aA) * (amp[j] > aA ? .006 : .0022); ph += fA * (1 + (r() - .5) * .02) / RATE; if (ph >= 1) ph -= 1;
        const flow = ph < .42 ? .5 * (1 - Math.cos(Math.PI * ph / .42)) : ph < .53 ? Math.cos(Math.PI / 2 * (ph - .42) / .11) : 0; let x = (flow - prev) * 7; prev = flow; ns += ((r() * 2 - 1) - ns) * .6; x = (x + ns * .09) * aA + (r() * 2 - 1) * hiss[j] * .22; let s = 0;
        for (let q = 0; q < 3; q++) { if (F[q][j]) FF[q] += (F[q][j] - FF[q]) * .004; const bw = [90, 120, 190][q], R = Math.exp(-Math.PI * bw / RATE), c = 2 * R * Math.cos(TAU * FF[q] / RATE), w = st[q], o = x * (1 - R) * [1, 1.5, 1.7][q] * 6 + c * w[0] - R * R * w[1]; w[1] = w[0]; w[0] = o; s += q % 2 ? -o : o } s += (r() * 2 - 1) * hiss[j] * .02;
        tilt += (s - tilt) * (.5 + .32 * far); dc += (tilt - dc) * .012; if (i >= 0) y[j] = tilt - dc;
      }
      const L = Math.cos((pan + 1) * Math.PI / 4) * far, R = Math.sin((pan + 1) * Math.PI / 4) * far; for (let i = 0; i < N; i++) { out[0][i] += y[i] * L; out[1][i] += y[i] * R } yield;
    }
    const dry = out.map(x => x.slice()); [[.031, .34], [.053, .3], [.083, .26], [.127, .2], [.181, .15], [.26, .1]].forEach(([d, g], k) => { const n = d * RATE | 0; for (let c = 0; c < 2; c++) { const a = dry[(c + k) % 2], b = out[c]; for (let i = 0; i < N; i++) b[(i + n) % N] += a[i] * g } });
    return even(out, .1);
  }
  const even = (c, rms) => { let e = 0; for (const x of c) for (let i = 0; i < x.length; i++) e += x[i] * x[i]; const g = rms / Math.sqrt(e / c.length / c[0].length || 1); for (const x of c) for (let i = 0; i < x.length; i++) x[i] = Math.tanh(x[i] * g * 1.1) / 1.1; return c };
  function* river({ seconds = 17, seed = 31 } = {}) {
    const N = seconds * RATE, r = rng(seed), out = []; for (let c = 0; c < 2; c++) { const x = new Float32Array(N), env = new Float32Array(N), M = N + RATE; for (let k = 0; k < seconds * 1.1; k++) { const a = r() * N | 0, m = (.7 + r() * 1.5) * RATE | 0, g = .3 + r() * .7; for (let i = 0; i < m; i++) { const u = i / m; env[(a + i) % N] += g * Math.sin(Math.PI * Math.sqrt(u)) ** 2 } } let l = 0, b = 0, h = 0; const raw = new Float32Array(M); for (let i = 0; i < M; i++) { const n = r() * 2 - 1, e = env[i % N]; l += (n - l) * (.05 + .10 * Math.min(1, e)); b += (l - b) * .3; h += (b - h) * .012; raw[i] = (b - h) * (.35 + e) }
      for (let i = 0; i < N; i++) { const f = i / RATE; x[i] = f < 1 ? raw[i] * Math.sin(f * Math.PI / 2) + raw[N + i] * Math.cos(f * Math.PI / 2) : raw[i] } for (let k = 0; k < seconds * 1.6; k++) { const a = r() * N | 0, f = 380 + r() * 520, m = .07 * RATE, g = .012 + r() * .03; for (let i = 0; i < m; i++) { const u = i / m; x[(a + i) % N] += g * Math.sin(TAU * f * (1 + u * .7) * i / RATE) * Math.sin(Math.PI * u) ** 2 } } out.push(x); yield } return even(out, .1);
  }
  function* crickets({ seconds = 13, seed = 5 } = {}) {
    const SR = 24000, N = seconds * SR, r = rng(seed), out = [new Float32Array(N), new Float32Array(N)]; for (const [f, per, p, g] of [[3950, 13 / 21, -.6, 1], [4260, 13 / 17, .5, .7], [3620, 13 / 11, .1, .4]]) { const n = Math.round(seconds / per), L = Math.cos((p + 1) * Math.PI / 4) * g, R = Math.sin((p + 1) * Math.PI / 4) * g; for (let k = 0; k < n; k++) { if (r() < .12) continue; const a = (k * per + r() * .03) * SR, w = .7 + r() * .3; for (let q = 0; q < 4; q++) { const b = a + q * .034 * SR | 0, m = .02 * SR | 0; for (let i = 0; i < m; i++) { const u = i / m, s = Math.sin(TAU * f * i / SR) * Math.sin(Math.PI * u) ** 2 * w * (.6 + .13 * q); out[0][(b + i) % N] += s * L; out[1][(b + i) % N] += s * R } } } yield } return even(out, .05);
  }
  function* cup({ seed = 3 } = {}) {
    const SR = 24000, r = rng(seed), N = SR * .5 | 0, x = new Float32Array(N), f = 2100 + r() * 900; for (const [d, g] of r() < .5 ? [[0, 1]] : [[0, 1], [.06 + r() * .05, .5]]) for (const [m, a, q] of [[1, 1, .05], [1.52, .7, .035], [2.36, .5, .022], [3.1, .25, .014]]) { const s = d * SR | 0; for (let i = s; i < N; i++) { const t = (i - s) / SR; x[i] += g * a * Math.sin(TAU * f * m * t) * Math.exp(-t / q) * Math.min(1, t * 1500) } } for (let i = 0; i < N; i++) x[i] *= .16 * Math.min(1, (N - i) / 600); return [x];
  }
  function* chair({ seed = 3 } = {}) {
    const SR = 16000, r = rng(seed), d = .28 + r() * .22, N = SR * d | 0, x = new Float32Array(N); let a = 0, b = 0, ph = 0, f = 70 + r() * 30; for (let i = 0; i < N; i++) { const u = i / N; ph += f * (1 + .25 * u) / SR; const grip = (ph % 1) < .35 ? 1 : .25, n = r() * 2 - 1; a += (n - a) * .32; b += (a - b) * .06; x[i] = (a - b) * grip * Math.sin(Math.PI * u) ** 1.4 * .3 } return [x];
  }
  const KIND = { babble, river, crickets, cup, chair }, SRS = { babble: RATE, river: RATE, crickets: 24000, cup: 24000, chair: 16000 };
  root.Ambience = { rate: k => SRS[k], begin: (k, o) => KIND[k](o), make(k, o) { const g = KIND[k](o); let s = g.next(); while (!s.done) s = g.next(); return s.value } };
})(typeof self !== 'undefined' ? self : globalThis);
