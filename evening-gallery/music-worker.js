'use strict';
importScripts('instruments.js', 'ambience.js');
onmessage = e => { const { id, sr } = e.data, [k, a, b] = id.split(':'), d = k === 'room' ? Instruments.room(sr) : k === 'air' ? Ambience.make(a, b ? { seed: +b } : {}) : Instruments.note(k, +a, sr); postMessage({ id, data: d }) };
