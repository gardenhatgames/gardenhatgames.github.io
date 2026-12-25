'use strict';
window.EVENINGS.push({
  id: 'boating', music: 'dew', where: 'boat',
  art: { aspect: 1.30577, label: ['The Boating Party', 'Mary Cassatt, 1893 to 1894'], alt: 'A woman in a flowered hat sits in the end of a yellow-green boat with a child in pink lying across her lap. A man in dark blue, seen from behind, pulls on a long oar. A pale sail swells at the left, and beyond the blue water lies a green shore with small white houses.' },
  pieces: [
    { name: 'The child’s hat', src: 'hat', x: 0.45667, y: 0.2247, w: 0.12458, h: 0.10881 },
    { name: 'The white part of the oar', src: 'blade', x: 0.0, y: 0.60446, w: 0.15458, h: 0.13711 },
    { name: 'The blue sash', src: 'sash', x: 0.70958, y: 0.61915, w: 0.26708, h: 0.20783 },
    { name: 'The white house on the shore', src: 'house', x: 0.2225, y: 0.03808, w: 0.04583, h: 0.03264 },
    { name: 'The child’s shoe', src: 'shoe', dark: 1, x: 0.46708, y: 0.60283, w: 0.04083, h: 0.06801 },
    { name: 'The wooden peg by the oar', src: 'peg', x: 0.14833, y: 0.52285, w: 0.01625, h: 0.06638 },
    { name: 'The two little cottages', src: 'cottages', x: 0.52167, y: 0.03482, w: 0.04292, h: 0.01741 },
  ],
  slots: [1, 0, 2, 4, 3, 6, 5],
  poem: {
    title: 'Sweet and Low', by: 'Alfred Tennyson, 1850',
    verses: [
      ['Sweet and low, sweet and low,', 'Wind of the western sea,', 'Low, low, breathe and blow,', 'Wind of the western sea!', 'Over the rolling [waters] go,', 'Come from the dying moon, and blow,', 'Blow him again to me;', 'While my little one, while my [pretty] one, sleeps.'],
      ['Sleep and rest, sleep and rest,', 'Father will come to thee soon;', 'Rest, rest, on [mother’s] breast,', 'Father will come to thee soon;', 'Father will come to his babe in the [nest],', 'Silver [sails] all out of the west', 'Under the silver [moon]:', 'Sleep, my little one, sleep, my pretty one, sleep.'],
    ],
    tray: ['nest', 'waters', 'moon', 'pretty', 'sails', 'mother’s'], quiet: ['nest', 'waters', 'sails', 'mother’s'], loose: [2, 4, 5, 6, 10, 12, 13],
  },
  joins: [
    { line: 4, name: 'the blue water', box: [.19, .32, .15, .2], also: [[.16, .07, .16, .22], [.5, .07, .24, .26], [0, .45, .22, .24], [0, .72, .11, .27], [.88, .07, .12, .42]], say: 'Small waves, all the way to the shore.' },
    { line: 7, name: 'the child in pink', box: [.39, .24, .19, .3], say: 'This pretty one is still awake, but only just.' },
    { line: 10, name: 'the mother', box: [.3, .01, .2, .24], also: [[.3, .22, .12, .3], [.32, .5, .28, .34]], say: 'And here she is, holding on tight.' },
    { line: 13, name: 'the sail', box: [0, 0, .28, .52], say: 'The sail is full, so there must be a little wind.' },
  ],
  firstJoin: 1, hard: 0,
});
