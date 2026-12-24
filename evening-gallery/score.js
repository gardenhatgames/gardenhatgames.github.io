'use strict';
(function (root) {
  const SCORE = {
    berceuse: { inst: 'felt', up: 3, beats: 3, bpm: 63, style: 'cradle', sections: {
      a: [['G4:2 C5:1', 'C3 G3 C4 E4'], ['E5:2 D5:1', 'B2 G3 E4'], ['C5:2 B4:1', 'A2 G3 C4 E4'], ['D5:3', 'G2 G3 B3 E4'], ['A4:1 C5:1 E5:1', 'F2 A3 C4 E4'], ['G5:2 E5:1', 'E2 G3 C4 E4'], ['F5:2 D5:1', 'D2 A3 C4 F4'], ['E5:1 D5:2', 'G2 G3 B3 F4']],
      a2: [['G4:2 C5:1', 'C3 G3 C4 E4'], ['E5:2 D5:1', 'B2 G3 E4'], ['C5:2 E5:1', 'A2 G3 C4 E4'], ['B4:1 D5:1 G5:1', 'G2 G3 B3 E4'], ['A5:2 G5:1', 'F2 A3 C4 E4'], ['G5:1 E5:1 C5:1', 'E2 G3 C4 E4'], ['F5:1 D5:1 B4:1', ['D2 A3 C4 F4', 2, 'G2 G3 B3 F4', 1]], ['C5:3', 'C3 G3 C4 E4']],
      b: [['E5:1.5 D5:.5 C5:1', 'A2 G3 C4 E4'], ['B4:2 G4:1', 'G2 G3 B3 E4'], ['A4:1.5 B4:.5 C5:1', 'F2 A3 C4 E4'], ['G4:3', 'E2 G3 C4 E4'], ['A4:1 D5:1 F5:1', 'D2 A3 C4 F4'], ['E5:1 D5:2', 'F2 G3 B3 D4'], ['C5:2 E5:1', 'E2 G3 C4 E4'], ['D5:3', 'G2 A3 C4 F4']],
      c: [['C5:2 A4:1', 'F2 A3 C4 E4'], ['C5:2 Ab4:1', 'F2 Ab3 C4 D4'], ['G4:1 C5:1 E5:1', 'E2 G3 C4 E4'], ['E5:2 G5:1', 'E2 G3 C#4 E4'], ['F5:2 E5:1', 'D2 F3 D4 F4'], ['D5:2 B4:1', 'G2 F3 B3 D4'], ['C5:3', 'C3 E3 C4 E4'], ['-:3', 'C3 G3 C4 E4']],
      end: [['A4:2 C5:1', 'F2 A3 C4 E4'], ['C5:2 Ab4:1', 'F2 Ab3 C4 D4'], ['G4:3', 'C3 G3 C4 E4'], ['E5:3', 'C3']] },
      order: ['a', 'a2', 'b', 'a2', 'c', 'a2'], more: [['b', 'a2', 'c', 'a2'], ['a', 'b', 'a2'], ['c', 'a', 'a2'], ['a', 'a2', 'b', 'c', 'a2']] },
    harvest: { inst: 'lute', up: 0, beats: 6, bpm: 124, style: 'lilt', sections: {
      a: [['A4:1.5 G4:.5 A4:1 D5:2 C5:1', 'D3 A3 F4'], ['E5:1.5 D5:.5 C5:1 G4:3', 'E3 G3 C4'], ['A4:2 C5:1 A4:3', 'F3 A3 C4'], ['G4:3 G4:1 F4:1 E4:1', 'C3 G3 E4'], ['A4:1.5 G4:.5 A4:1 D5:3', 'D3 F3 D4'], ['D5:1.5 E5:.5 F5:1 G5:3', 'Bb2 G3 D4'], ['E5:2 F5:1 E5:3', ['A2 E3 D4', 3, 'A2 E3 C#4', 3]], ['D5:6', 'D3 F#3 D4']],
      b: [['C5:1.5 D5:.5 C5:1 F5:2 D5:1', 'F3 A3 C4'], ['E5:2 D5:1 C5:3', 'E3 G3 C4'], ['D5:2 C5:1 A4:3', 'D3 F3 D4'], ['C5:2 B4:1 A4:3', 'A2 E3 C4'], ['D5:1.5 C5:.5 B4:1 G4:3', 'B2 D3 G3'], ['C5:2 D5:1 E5:3', 'C3 E3 G3'], ['F5:1 E5:1 D5:1 E5:3', ['A2 E3 D4', 3, 'A2 E3 C#4', 3]], ['D5:6', 'D3 F#3 D4']],
      c: [['F#4:1 G4:1 A4:1 D5:3', 'D3 A3'], ['C5:1 B4:1 A4:1 G4:3', 'D3 A3'], ['A4:1 B4:1 C5:1 B4:2 A4:1', 'D3 A3'], ['A4:6', 'D3 A3'], ['D5:1 C5:1 B4:1 A4:2 G4:1', 'D3 A3'], ['F#4:2 G4:1 A4:3', 'D3 A3'], ['G4:1 F#4:1 E4:1 F#4:2 E4:1', 'D3 A3'], ['D4:6', 'D3 A3']],
      end: [['D5:3 G4:3', 'Bb2 G3 D4'], ['A4:6', ['A2 E3 D4', 3, 'A2 E3 C#4', 3]], ['F#4:3 A4:3', 'D3 F#3 D4'], ['D5:6', 'D3 A3']] },
      order: ['a', 'b', 'c', 'a', 'b'], more: [['c', 'a', 'b'], ['b', 'a', 'c', 'b'], ['a', 'c', 'b']] },
    jatte: { inst: 'bars', low: 'lute', up: -3, beats: 3, bpm: 80, style: 'points', sections: {
      a: [['E5:1 G5:2', 'C3 G3 B3 E4'], ['A5:1 G5:1 E5:1', 'F2 A3 C4 E4'], ['D5:1 E5:2', 'C3 G3 B3 E4'], ['C5:2 A4:1', 'F2 A3 C4 E4'], ['E5:1 G5:2', 'A2 G3 C4 E4'], ['A5:1 B5:1 A5:1', 'D3 F#3 C4 E4'], ['E5:1 F5:1 A5:1', 'G2 F3 C4 E4'], ['D5:3', 'G2 F3 B3 E4']],
      a2: [['G5:2 E5:1', 'C3 E3 B3 D4'], ['C5:1 D5:1 E5:1', 'A2 G3 C4 E4'], ['A5:2 G5:1', 'F2 A3 C4 E4'], ['F5:2 D5:1', 'Bb2 A3 D4 F4'], ['G5:1 B5:1 G5:1', 'E2 G3 B3 E4'], ['E5:2 C#5:1', 'A2 G3 C#4 E4'], ['E5:1 F5:1 D5:1', 'D3 F3 C4 E4'], ['E5:1 D5:2', 'G2 F3 B3 E4']],
      b: [['C5:1 E5:1 A5:1', 'F2 A3 C4 E4'], ['Ab5:2 F5:1', 'F2 Ab3 C4 D4'], ['G5:2 E5:1', 'E2 G3 C4 E4'], ['Bb5:2 G5:1', 'Eb3 G3 Bb3 D4'], ['A5:2 F5:1', 'D3 A3 C4 F4'], ['E5:1 D5:2', 'G2 A3 C4 F4'], ['C5:1 E5:1 G5:1', 'C3 G3 C4 E4'], ['G5:3', 'C3 G3 B3 E4']],
      end: [['A5:2 E5:1', 'F2 A3 C4 E4'], ['Ab5:2 F5:1', 'F2 Ab3 C4 D4'], ['G5:3', 'C3 G3 B3 E4'], ['E5:3', 'C3']] },
      order: ['a', 'a2', 'b', 'a', 'a2', 'b'], more: [['a2', 'b'], ['a', 'a2', 'b', 'b'], ['b', 'a', 'a2', 'b']] },
    nocturne: { inst: 'felt', up: 1, beats: 3, bpm: 60, style: 'cradle', sections: {
      a: [['E5:2 C5:1', 'A2 G3 C4 E4'], ['D5:1 C5:1 A4:1', 'F2 A3 C4 E4'], ['C5:2 F5:1', 'D2 A3 C4 F4'], ['E5:1 B4:2', 'G2 G3 B3 E4'], ['A4:1 C5:1 E5:1', 'F2 A3 C4 E4'], ['G5:2 E5:1', 'C3 G3 C4 E4'], ['F5:1 E5:1 D5:1', 'Bb2 A3 D4 F4'], ['E5:3', 'E2 G#3 D4 E4']],
      a2: [['E5:2 C5:1', 'A2 G3 C4 E4'], ['D5:1 C5:1 A4:1', 'F2 A3 C4 E4'], ['C5:2 F5:1', 'D2 A3 C4 F4'], ['E5:1 G5:2', 'G2 G3 B3 E4'], ['A5:2 G5:1', 'F2 A3 C4 E4'], ['E5:2 C5:1', 'C3 G3 C4 E4'], ['D5:1 F5:1 B4:1', 'E2 G#3 B3 D4'], ['A4:3', 'A2 G3 C4 E4']],
      b: [['G5:2 E5:1', 'C3 G3 C4 E4'], ['A5:1 G5:1 E5:1', 'F2 A3 C4 E4'], ['D5:2 G5:1', 'G2 A3 B3 D4'], ['E5:3', 'C3 G3 C4 E4'], ['A5:2 F5:1', 'D2 A3 C4 F4'], ['E5:1 C5:2', 'F2 A3 C4 E4'], ['F5:1 D5:1 C5:1', 'D2 A3 C4 F4'], ['B4:3', 'E2 G#3 B3 E4']],
      end: [['A4:1 C5:1 E5:1', 'A2 A3 C4 E4'], ['F5:2 D5:1', 'D2 A3 D4 F4'], ['C#5:3', 'A2 G3 C#4 E4'], ['E5:3', 'A2']] },
      order: ['a', 'a2', 'b', 'a2'], more: [['b', 'a2'], ['a', 'b', 'a2'], ['a', 'a2', 'b', 'b', 'a2']] },
    chanson: { inst: 'lute', up: 0, beats: 6, bpm: 126, style: 'lilt', sections: {
      a: [['D5:1.5 C5:.5 B4:1 G4:2 A4:1', 'G2 D3 B3'], ['B4:2 C5:1 D5:3', 'G2 D3 B3'], ['E5:1.5 D5:.5 C5:1 A4:2 C5:1', 'C3 E3 C4'], ['B4:3 A4:3', ['E3 G3 B3', 3, 'D3 A3 C4', 3]], ['G4:1.5 A4:.5 B4:1 D5:2 B4:1', 'G2 G3 D4'], ['C5:1 D5:1 E5:1 G5:3', 'C3 G3 E4'], ['F#5:1 E5:1 D5:1 A4:2 C5:1', 'D3 F#3 D4'], ['B4:3 G4:3', 'G2 G3 D4']],
      b: [['E5:2 G5:1 F#5:2 E5:1', ['C3 G3 E4', 3, 'D3 F#3 D4', 3]], ['D5:3 B4:3', 'B2 G3 D4'], ['C5:1.5 D5:.5 E5:1 A4:3', 'A2 E3 C4'], ['B4:1 C5:1 A4:1 G4:3', ['D3 F#3 C4', 3, 'G2 G3 B3', 3]], ['E5:2 G5:1 A5:2 G5:1', ['C3 G3 E4', 3, 'F#3 A3 D4', 3]], ['F#5:1 E5:1 D5:1 E5:3', ['B2 F#3 D4', 3, 'E3 G3 B3', 3]], ['C5:2 E5:1 D5:2 C5:1', ['A2 E3 C4', 3, 'D3 F#3 C4', 3]], ['B4:6', 'G2 G3 D4']],
      c: [['B4:1 D5:1 G5:1 F#5:2 D5:1', ['E3 G3 B3', 3, 'B2 F#3 D4', 3]], ['E5:1 D5:1 C5:1 B4:3', ['C3 E3 C4', 3, 'G2 D3 B3', 3]], ['A4:1 C5:1 E5:1 D5:2 C5:1', ['C3 E3 C4', 3, 'D3 F#3 A3', 3]], ['B4:6', 'G2 D3 B3'], ['G5:1.5 F#5:.5 E5:1 D5:2 B4:1', ['E3 G3 E4', 3, 'B2 G3 D4', 3]], ['C5:1 E5:1 D5:1 B4:3', ['A2 E3 C4', 3, 'E3 G3 B3', 3]], ['A4:2 B4:1 C5:2 A4:1', ['A2 E3 C4', 3, 'D3 F#3 C4', 3]], ['G4:6', 'G2 G3 B3']],
      end: [['E5:3 G5:3', 'C3 G3 E4'], ['D5:3 A4:3', 'D3 F#3 C4'], ['B4:3 D5:3', 'G2 G3 D4'], ['G5:6', 'G2 D3 B3']] },
      order: ['a', 'b', 'a', 'c'], more: [['b', 'a', 'c'], ['a', 'c', 'b', 'a'], ['c', 'a', 'b', 'a']] },
    promenade: { inst: 'felt', up: 0, beats: 3, bpm: 92, style: 'waltz', sections: {
      a: [['E5:2 G5:1', 'C3 G3 C4 E4'], ['D5:3', 'B2 G3 D4'], ['C5:2 E5:1', 'A2 G3 C4 E4'], ['B4:3', 'G2 G3 B3 E4'], ['A4:1 B4:1 C5:1', 'F2 A3 C4 E4'], ['E5:2 C5:1', 'E2 G3 C4 E4'], ['A5:2 D5:1', 'F#2 A3 C4 D4'], ['G5:1 F5:1 D5:1', 'G2 G3 B3 F4']],
      a2: [['E5:2 G5:1', 'C3 G3 C4 E4'], ['D5:2 G5:1', 'B2 G3 D4'], ['C5:2 E5:1', 'A2 G3 C4 E4'], ['B4:1 D5:1 G5:1', 'G2 G3 B3 E4'], ['A5:2 G5:1', 'F2 A3 C4 E4'], ['E5:3', 'G2 G3 C4 E4'], ['D5:1 B4:1 D5:1', 'G2 F3 B3 D4'], ['C5:3', 'C3 E3 C4 E4']],
      b: [['A4:1 C5:1 E5:1', 'A2 G3 C4 E4'], ['D5:2 B4:1', 'G#2 B3 D4 E4'], ['C5:2 E5:1', 'G2 A3 C4 E4'], ['D5:2 A4:1', 'F#2 A3 C4 E4'], ['A4:1 C5:1 E5:1', 'F2 A3 C4 E4'], ['G5:2 E5:1', 'E2 G3 C4 E4'], ['F5:1 D5:1 C5:1', 'D3 F3 A3 C4'], ['G4:1 B4:1 D5:1', 'G2 F3 B3 D4']],
      end: [['A4:1 C5:1 E5:1', 'F2 A3 C4 E4'], ['C5:2 Ab4:1', 'F2 Ab3 C4 D4'], ['G4:3', 'C3 G3 C4 E4'], ['E5:3', 'C3']] },
      order: ['a', 'a2', 'b', 'a2'], more: [['a', 'b', 'a2'], ['b', 'a2'], ['a', 'a2', 'b', 'a2']] },
  };
  const STEP = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const midi = s => { const m = /^([A-G])([#b]?)(\d)$/.exec(s); return STEP[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12 * (+m[3] + 1) };
  const chordsOf = h => typeof h === 'string' ? null : h, voices = s => s.split(' ').map(midi);
  function parse(piece) {
    const out = {}; for (const [k, list] of Object.entries(piece.sections)) out[k] = list.map(([m, h]) => {
      let t = 0; const mel = m.split(' ').map(q => { const [n, d] = q.split(':'), b = +d, o = { at: t, len: b, midi: n === '-' ? null : midi(n) + piece.up }; t += b; return o }), har = []; t = 0;
      if (typeof h === 'string') har.push({ at: 0, len: piece.beats, v: voices(h).map(x => x + piece.up) }); else for (let i = 0; i < h.length; i += 2) { har.push({ at: t, len: h[i + 1], v: voices(h[i]).map(x => x + piece.up) }); t += h[i + 1] }
      return { mel, har };
    }); return out;
  }
  const rng = s => () => (s = Math.imul(s ^ s >>> 15, 0x2c1b3c6d) + 0x9e3779b9 | 0, ((s ^ s >>> 13) >>> 0) / 4294967296);

  function play(piece, name, turn, r, o = {}) {
    const bars = (piece.read = piece.read || parse(piece))[name], beat = 60 / piece.bpm, ev = [], harm = [], n = bars.length, thin = !!o.thin; let t = 0;
    const form = { open: turn % 3 === 1, high: turn % 4 === 3 && name !== 'c', sparse: thin || turn % 5 === 4 };
    bars.forEach((bar, i) => {
      const half = n >= 8 ? n / 2 : n, p = (i % half) / (half - 1 || 1), last = i === n - 1, slow = name === 'end' ? 1.10 + i * .10 : i % half === half - 1 ? last ? 1.14 : 1.05 : i % half === 0 ? 1.02 : .985, bt = beat * slow, swell = .74 + .26 * Math.sin(Math.PI * (.18 + p * .68)), soft = (name === 'end' ? .72 - i * .07 : 1) * (thin ? .8 : 1), at = b => t + b * bt, barLen = piece.beats * bt;
      const add = (b, m, v, len, part, late = 0) => ev.push({ t: Math.max(0, at(b) + late + (r() - .5) * .012), midi: m, vel: v * soft * swell * (.95 + r() * .1), len, part });
      bar.har.forEach((h, hi) => {
        const [bass, ...up] = h.v, two = bar.har.length > 1, ring = h.len * bt * 1.04 + .12; harm.push({ t: at(h.at), v: h.v });
        if (piece.style === 'cradle') {
          add(h.at, bass, .50, ring, 'low'); if (!up.length) return;
          if (h.len < 3) { up.forEach((m, k) => add(h.at + (h.len > 1 ? 1 : 0), m, .20, h.len > 1 ? ring - bt : ring, 'mid', k * .012)); return }
          if (form.open) [0, 1, 2, 1].forEach((k, j) => { if (up[k] != null && !(form.sparse && j > 1)) add(h.at + .5 + j * .5 + (j ? 0 : 0), up[k], .24 - j * .02, ring - (.5 + j * .5) * bt, 'mid') });
          else { up.forEach((m, k) => add(h.at + 1, m, .21, ring - bt, 'mid', k * .014)); if (!form.sparse && !last) add(h.at + 2, up[1], .13, ring - 2 * bt, 'mid') }
        } else if (piece.style === 'lilt') {
          add(h.at, bass, .50, barLen * 1.3, 'low'); const [a, b] = up; if (name === 'c') { if (!hi) { add(1, a, .22, barLen, 'mid'); add(2, bass + 12, .20, barLen, 'mid'); if (!form.sparse) { add(3, bass, .34, barLen, 'low'); add(4, a, .20, barLen, 'mid') } } return }
          if (two) { add(h.at + (hi ? 0 : 1), hi ? b : a, .27, barLen, 'mid'); if (!hi) add(2, b, .27, barLen, 'mid'); return }
          (form.sparse ? [[2, a], [3, b]] : form.open ? [[1, a], [2, b], [4, a], [5, b]] : [[2, a], [3, b], [5, a]]).forEach(([q, m], j) => { if (!(last && q > 3)) add(h.at + q, m, .25 - j * .012, barLen, 'mid') });
        } else if (piece.style === 'waltz') {
          add(h.at, bass, .48, barLen * .92, 'low'); if (!up.length) return; up.forEach((m, k) => add(1, m, .20, bt * (form.open ? 1.8 : .85), 'mid', k * .008)); if (!form.sparse && !last) up.slice(-2).forEach((m, k) => add(2, m, .16, bt * .8, 'mid', k * .008));
        } else {
          add(h.at, bass, .46, barLen * 1.5, 'low'); if (!up.length) return; const [a, b, c] = up;
          (form.sparse ? [[1, a], [2, c]] : form.open ? [[.5, a], [1, b], [1.5, c], [2, b], [2.5, c]] : [[1, a], [1, c], [2, b]]).forEach(([q, m], j) => add(h.at + q, m, .23 - j * .008, barLen, q === 1 && j < 2 && !form.open ? 'mid' : 'mid', j * .006));
        }
      });
      if (!thin || i % 2 === 0) bar.mel.forEach((q, j) => {
        if (q.midi == null) return; const next = bar.mel[j + 1], top = Math.max(...bar.mel.map(x => x.midi || 0)), v = .56 + (q.midi === top ? .07 : 0) + (q.at === 0 ? .03 : 0) - (q.len < 1 ? .1 : 0), up = form.high && q.midi + 12 <= 91 && piece.style !== 'points' ? 12 : 0;
        add(q.at, q.midi + up, v * (up ? .72 : 1), piece.style === 'cradle' ? q.len * bt * 1.05 + .1 : barLen * 1.2, 'tune', .012 + r() * .012); if (up) add(q.at, q.midi, v * .42, q.len * bt + .1, 'tune', .02);
      });
      t += barLen;
    });
    return { ev, harm, len: t, breath: beat * (name === 'end' ? 3 : piece.beats * .35) };
  }
  function* order(piece, seed = 1) {
    const r = rng(seed); let turn = 0, prev = ''; for (const s of piece.order) { yield { name: s, turn: turn++, pause: 0 }; prev = s } let lastWay = -1;
    for (; ;) { let w; do w = r() * piece.more.length | 0; while (w === lastWay && piece.more.length > 1); lastWay = w; let first = true; for (const s of piece.more[w]) { if (first && s === prev && s !== 'a2') continue; yield { name: s, turn: turn++, pause: first ? 3 + r() * 4 : 0 }; prev = s; first = false } }
  }
  root.Score = { SCORE, parse, play, order, rng, midi };
})(typeof self !== 'undefined' ? self : globalThis);
