window.GALLERY = { title: "Morning Garden", line: 'for Mom' };
window.EVENINGS = [];
window.STREET = [
  { t: 'gate', key: 'home', from: 150, seed: 77 },
  { t: 'glass', ev: 'pitcher', plays: 'aubade', name: 'the greenhouse', side: [['seedlings', 284]], seed: 208 },
  { t: 'sun', ev: 'vetheuil', plays: 'meadow', name: 'the sunflowers', seed: 339 },
  { t: 'tea', ev: 'arlesienne', plays: 'aubade', name: 'the tea table', seed: 470 },
  { t: 'pond', ev: 'tissot', plays: 'dew', keep: 1, key: 'pond', name: 'the lily pond', side: [['fish', 840]], seed: 601 },
  { t: 'orchard', ev: 'orchard', plays: 'orchardsong', name: 'the orchard', side: [['chimes', 588]], seed: 732 },
  { t: 'band', ev: 'dancing', plays: 'dance', name: 'the bandstand', seed: 991 },
  { t: 'meadow', music: 'meadow2', ev: 'parasol', plays: 'meadow', name: 'the meadow', seed: 994 },
  { t: 'lawn', ev: 'whip', plays: 'meadow', name: 'the big lawn', side: [['birdbath', 268]], seed: 1311 },
  { t: 'field', ev: 'lark', plays: 'dew', name: 'the hayfield', seed: 1537 },
  { t: 'lake', ev: 'wivenhoe', plays: 'dew', keep: 1, key: 'lake', beyond: 300, name: 'the lake', seed: 1125 },
];
if (typeof module !== 'undefined') module.exports = window;
