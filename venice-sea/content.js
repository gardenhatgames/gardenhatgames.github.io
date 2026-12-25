window.GALLERY = { title: "Venice and the Sea", line: 'for Mom' };
window.EVENINGS = [];
window.STREET = [
  { t: 'steps', key: 'home', from: 236, seed: 77 },
  { t: 'rio', ev: 'rico', plays: 'barcarole', name: 'the small canal', seed: 208 },
  { t: 'maschere', ev: 'mezzetin', plays: 'serenade', name: 'the mask maker’s', side: [['mask', 432]], seed: 339 },
  { t: 'case', ev: 'gondola', plays: 'barcarole', name: 'the painted houses', seed: 470 },
  { t: 'vetro', ev: 'oleanders', plays: 'lemon', name: 'the lemon garden', side: [['glass', 659]], seed: 601 },
  { t: 'palazzo', ev: 'palazzo', plays: 'lagoon', name: 'the palace', seed: 732 },
  { t: 'riva', ev: 'turner', plays: 'lagoon', keep: 1, key: 'riva', name: 'the wide quay', side: [['mosaic', 780]], seed: 991 },
  { t: 'punta', key: 'point', seed: 994 },
  { t: 'pontile', ev: 'boating', plays: 'lemon', name: 'the landing stage', seed: 1311 },
  { t: 'barca', ev: 'breezing', plays: 'serenade', name: 'the old boat', seed: 1537 },
  { t: 'casone', ev: 'boats', plays: 'lemon', name: 'the fisherman’s hut', seed: 1125 },
  { t: 'spiaggia', ev: 'beach', plays: 'lagoon', keep: 1, key: 'beach', beyond: 330, name: 'the sandbank', side: [['kite', 700]], seed: 1733 },
];
if (typeof module !== 'undefined') module.exports = window;
