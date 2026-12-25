'use strict';
(function (root) {
  const PARTS = { low: { g: .95, wet: .30, pan: -.10 }, mid: { g: .95, wet: .38, pan: .06 }, tune: { g: 1, wet: .42, pan: .02 }, chime: { g: .85, wet: .6, pan: .12 } };
  const WARM = { felt: 1, lute: .92, bars: .86 }, STEP = 3, SR = 32000, FADE = 2.6;
  const PROGRAMS = {
    barcarole: { piece: 'barcarole' }, serenade: { piece: 'serenade' }, lemon: { piece: 'lemon' }, lagoon: { piece: 'lagoon' },
    steps: { piece: 'barcarole', gain: .85 }, rio: { piece: 'barcarole', gain: .85 }, maschere: { piece: 'barcarole', low: 'lute', mid: 'lute', tune: 'lute', gain: .85 }, case: { piece: 'barcarole', gain: .85 }, vetro: { piece: 'barcarole', low: 'lute', mid: 'lute', tune: 'bars', gain: .8 }, palazzo: { piece: 'barcarole', low: 'lute', mid: 'lute', tune: 'felt', gain: .85 },
    riva: { piece: 'barcarole', low: 'lute', mid: 'felt', tune: 'bars', gain: .97, bpm: 132 }, punta: { piece: 'barcarole', low: 'felt', mid: 'felt', tune: 'felt', gain: .97, bpm: 116 }, pontile: { piece: 'barcarole', low: 'lute', mid: 'lute', tune: 'felt', gain: 1, bpm: 118 }, barca: { piece: 'barcarole', low: 'lute', mid: 'lute', tune: 'lute', gain: 1, bpm: 118 }, casone: { piece: 'barcarole', low: 'lute', mid: 'lute', tune: 'bars', gain: .97, bpm: 114 }, spiaggia: { piece: 'barcarole', low: 'felt', mid: 'felt', tune: 'bars', gain: .97, bpm: 108 },
  };
  const near = m => 36 + Math.round((m - 36) / STEP) * STEP;
  const make = root.Music = { PARTS, WARM, STEP, SR, PROGRAMS, near };
  let ctx = null, master, dry, wet, duckN, worker = null, on = true, airOn = true, air = {}, airN = null, clink = 0, dip = 0, wanted = null, cur = null, timer = 0, hidden = false, waiting = new Map(), notes = new Map(), pace = 1, settle = false;

  function prepare() {
    if (!root.document) return; const take = (id, data) => { const f = waiting.get(id); waiting.delete(id); if (f) f(data) };
    try { worker = new Worker('music-worker.js'); worker.onmessage = e => take(e.data.id, e.data.data); worker.onerror = e => { e.preventDefault && e.preventDefault(); worker = null; for (const [id, f] of waiting) slow(id) } } catch (e) { worker = null }
  }
  const slow = id => setTimeout(() => { const f = waiting.get(id); if (!f) return; if (id.startsWith('air:')) { const [, k, seed] = id.split(':'), g = root.Ambience.begin(k, seed ? { seed: +seed } : {}), go = () => { const s = g.next(); if (s.done) { waiting.delete(id); f(s.value) } else setTimeout(go, 700) }; return go() } waiting.delete(id); f(id === 'room' ? root.Instruments.room(ctx.sampleRate) : root.Instruments.note(...id.split(':').map((x, i) => i ? +x : x), SR)) }, 60 * waiting.size);
  const ask = id => new Promise(ok => { waiting.set(id, ok); worker ? worker.postMessage({ id, sr: id === 'room' ? ctx.sampleRate : SR }) : slow(id) });
  function sample(kind, m) {
    const k = near(m), id = kind + ':' + k; let s = notes.get(id); if (!s) { s = { buf: null, k }; notes.set(id, s); ask(id).then(d => { const b = ctx.createBuffer(1, d.length, SR); b.copyToChannel(d, 0); s.buf = b }) } return s;
  }
  function start() {
    if (ctx) { if ((on || airOn) && !hidden && ctx.state !== 'running') ctx.resume(); return } const A = root.AudioContext || root.webkitAudioContext; if (!A) return;
    try { ctx = new A({ latencyHint: 'interactive' }) } catch (e) { return } master = ctx.createGain(); master.gain.value = 0; duckN = ctx.createGain(); dry = ctx.createGain(); wet = ctx.createGain(); const verb = ctx.createConvolver(), comp = ctx.createDynamicsCompressor(); verb.normalize = false;
    Object.assign(comp.threshold, { value: -14 }); comp.ratio.value = 3; comp.attack.value = .01; comp.release.value = .3; const top = ctx.createBiquadFilter(); top.type = 'highshelf'; top.frequency.value = 5000; top.gain.value = -2;
    dry.connect(duckN); wet.connect(verb).connect(duckN); duckN.connect(top).connect(comp).connect(master).connect(ctx.destination); airN = ctx.createGain(); airN.gain.value = 0; airN.connect(ctx.destination);
    ask('room').then(r => { const b = ctx.createBuffer(2, r[0].length, ctx.sampleRate); r.forEach((d, i) => b.copyToChannel(d, i)); verb.buffer = b; ctx.resume(); level(); if (wanted) change(wanted) }); if (ctx.state !== 'running') ctx.resume();
  }
  function level() { if (!ctx) return; const t = ctx.currentTime, to = on && !hidden ? make.VOLUME : 0; master.gain.cancelScheduledValues(t); master.gain.setTargetAtTime(to, t, to ? .8 : .22); const a = airOn && !hidden ? 1 : 0; airN.gain.cancelScheduledValues(t); airN.gain.setTargetAtTime(a, t, a ? .8 : .22); clearTimeout(level.t); if (!to && !a) level.t = setTimeout(() => { if (ctx && (!on && !airOn || hidden)) ctx.suspend() }, 1400); else ctx.resume() }
  const LOOP = { babble: .2, river: .16, gulls: .10, surf: .11 };
  function loop(k) {
    const l = air[k] = { gain: ctx.createGain(), lp: ctx.createBiquadFilter(), v: 0 }; l.gain.gain.value = 0; l.lp.type = 'lowpass'; l.lp.frequency.value = k === 'babble' ? 1500 : 9000; l.lp.connect(l.gain).connect(airN);
    ask('air:' + k).then(d => { const b = ctx.createBuffer(d.length, d[0].length, root.Ambience.rate(k)); d.forEach((x, i) => b.copyToChannel(x, i)); const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; s.connect(l.lp); s.start(ctx.currentTime + .05, Math.random() * d[0].length / root.Ambience.rate(k)); l.src = s });
  }
  function once(k, g) { const seed = 2 + Math.random() * 3 | 0, id = 'air:' + k + ':' + seed, s = air[id]; if (!s) { air[id] = {}; ask(id).then(d => { const b = ctx.createBuffer(1, d[0].length, root.Ambience.rate(k)); b.copyToChannel(d[0], 0); air[id] = { b } }); return } if (!s.b) return; const n = ctx.createBufferSource(), a = ctx.createGain(), p = ctx.createStereoPanner ? ctx.createStereoPanner() : null; n.buffer = s.b; n.playbackRate.value = .9 + Math.random() * .2; a.gain.value = g; n.connect(a); if (p) { p.pan.value = Math.random() * 1.2 - .6; a.connect(p).connect(airN) } else a.connect(airN); n.start(ctx.currentTime + .02) }
  function street(q) {
    if (!ctx || !airN || !root.Ambience || ctx.state !== 'running') return; const t = ctx.currentTime; for (const k in LOOP) { const v = q[k] || 0; let l = air[k]; if (!l) { if (v < .02 || !airOn) continue; loop(k); l = air[k] } if (Math.abs(v - l.v) > .01 || !v && l.v) { l.v = v; l.gain.gain.setTargetAtTime(v * LOOP[k], t, .5); if (k === 'babble') l.lp.frequency.setTargetAtTime(700 + 1900 * v, t, .5) } }
    if (airOn && q.bell > .05) { if (!clink) clink = t + 14; if (t > clink) { clink = t + 55 + Math.random() * 60; once('bell', .17 * q.bell) } } if (airOn && q.oar > .05 && t > dip) { dip = t + 2.1 + Math.random() * .5; once('oar', (.2 + .11 * Math.random()) * q.oar) }
  }
  make.VOLUME = .5;
  function sound(kind, m, when, vel, len, part, bus, cut) {
    const s = sample(kind, m); if (!s.buf) return false; const p = PARTS[part], src = ctx.createBufferSource(), g = ctx.createGain(), lp = ctx.createBiquadFilter(), pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null, send = ctx.createGain(), v = vel * p.g * WARM[kind];
    src.buffer = s.buf; src.playbackRate.value = 2 ** ((m - s.k) / 12); lp.type = 'lowpass'; lp.frequency.value = 900 + 5200 * vel ** .8; g.gain.setValueAtTime(v, when); const off = when + len; g.gain.setTargetAtTime(0, off, cut || .16); src.connect(lp).connect(g);
    let end = g; if (pan) { pan.pan.value = Math.max(-1, Math.min(1, p.pan + (m - 62) * .012)); g.connect(pan); end = pan } send.gain.value = p.wet; end.connect(bus.dry); end.connect(send).connect(bus.wet); src.start(when); src.stop(off + (cut || .16) * 8); return true;
  }
  function change(name) {
    if (name !== wanted) settle = false; wanted = name; if (!ctx || !wet) return; if (cur && cur.name === name) return; const t = ctx.currentTime; if (cur) { const c = cur; for (const b of [c.dry, c.wet]) { b.gain.cancelScheduledValues(t); b.gain.setTargetAtTime(0, t, FADE / 3) } setTimeout(() => { c.dry.disconnect(); c.wet.disconnect() }, FADE * 3000) }
    if (!name) { cur = null; return } const P = PROGRAMS[name], piece = { ...root.Score.SCORE[P.piece], ...(P.bpm ? { bpm: P.bpm } : {}) }; piece.read = null; const d = ctx.createGain(), w = ctx.createGain(); d.connect(dry); w.connect(wet); for (const b of [d, w]) { b.gain.setValueAtTime(0, t); b.gain.setTargetAtTime(P.gain || 1, t + (cur ? FADE * .4 : 0), FADE / 4) }
    cur = { name, P, piece, dry: d, wet: w, rnd: root.Score.rng(Date.now() & 0xffff), order: root.Score.order(piece, Date.now() & 0xffff), queue: [], harm: [], at: t + (cur ? FADE * .7 : .5), ended: false }; settle = false;
    for (const s of Object.values(root.Score.parse(piece))) for (const b of s) { for (const q of b.mel) if (q.midi) sample(who(P, piece, 'tune'), q.midi); for (const h of b.har) h.v.forEach((m, i) => sample(who(P, piece, i ? 'mid' : 'low'), m)) } tick(); if (!timer) timer = setInterval(tick, 160);
  }
  const who = make.who = (P, piece, part) => P[part] || (part === 'low' ? piece.low : 0) || piece.inst;
  function tick() {
    if (!ctx || !cur || !on || ctx.state !== 'running') return; const now = ctx.currentTime, c = cur; if (c.at < now - 1) { c.at = now + .1 }
    while (c.at < now + 1.6 && !c.ended) {
      let name, turn = 0, pause = 0, thin = false; if (settle) { if (c.last === 'end') { c.at += 14; name = c.thinA = c.thinA === 'a' ? 'end' : 'a'; thin = true; if (name === 'a') c.last = 'a' } else { name = 'end' } } else { const n = c.order.next().value; name = n.name; turn = n.turn; pause = n.pause; thin = false }
      c.last = name; c.at += pause; const sec = root.Score.play(c.piece, name, turn, c.rnd, { thin }); for (const e of sec.ev) c.queue.push({ ...e, t: e.t + c.at }); for (const h of sec.harm) c.harm.push({ ...h, t: h.t + c.at }); c.queue.sort((a, b) => a.t - b.t); c.at += sec.len + sec.breath;
    }
    while (c.queue.length && c.queue[0].t < now + .7) { const e = c.queue.shift(); if (e.t > now - .02) sound(who(c.P, c.piece, e.part), e.midi, Math.max(now + .005, e.t), e.vel, e.len, e.part, c) } while (c.harm.length > 1 && c.harm[1].t < now) c.harm.shift();
  }
  function chime(step = 0) {
    if (!ctx || !cur || !on || ctx.state !== 'running' || !cur.harm.length) return; const now = ctx.currentTime, h = cur.harm[1] && cur.harm[1].t - now < .35 ? cur.harm[1] : cur.harm[0], tones = make.tones(h.v), m = tones[Math.min(tones.length - 1, step % tones.length)], k = who(cur.P, cur.piece, 'tune');
    sound(k, m, now + .02, .42, 2.4, 'chime', cur, .5);
  }
  make.tones = v => { const pc = [...new Set(v.map(m => m % 12))], bass = v[0] % 12, sweet = pc.filter(p => { const i = (p - bass + 12) % 12; return i !== 11 && i !== 1 && i !== 6 && i !== 10 }), out = []; for (let m = 74; m < 92; m++) if (sweet.includes(m % 12)) out.push(m); return out };
  Object.assign(make, {
    prepare, start, change, chime,
    bus() { return ctx && { ctx, dry, wet, air: airN, running: ctx.state === 'running', sample, harmony: () => cur && cur.harm.length ? (cur.harm[1] && cur.harm[1].t - ctx.currentTime < .2 ? cur.harm[1] : cur.harm[0]).v : null } },
    street, airOn(v, now) { airOn = !!v; if (airOn && now) start(); if (airN) level() }, turn(v, now) { on = !!v; if (on && now) start(); level() }, get on() { return on }, get running() { return !!ctx && ctx.state === 'running' },
    rest(v) { if (settle === v) return; settle = v; if (cur && ctx && v) { const now = ctx.currentTime, c = cur; const bar = c.harm.find(h => h.t > now + .8); const cut = bar ? bar.t : c.at; c.queue = c.queue.filter(e => e.t < cut); c.harm = c.harm.filter(h => h.t < cut); c.at = cut + .15; c.last = '' } },
    duck(v) { if (duckN) duckN.gain.setTargetAtTime(v, ctx.currentTime, .7) },
    hide(v) { hidden = v; if (ctx) level() },
  });
})(typeof self !== 'undefined' ? self : globalThis);
