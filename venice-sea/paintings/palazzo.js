'use strict';
window.EVENINGS.push({
  id: 'palazzo', music: 'dew', where: 'palace',
  art: { aspect: 1.31723, label: ['Palazzo da Mula, Venice', 'Claude Monet, 1908'], alt: 'The front of an old palace in Venice rises straight from the water, all in soft blues and greens, with rows of arched windows. Two long gondolas lie in front of its two dark doorways, and the ripples below catch the colors.' },
  pieces: [
    { name: 'The two gondolas', src: 'gondolas', x: 0.46625, y: 0.53787, w: 0.47875, h: 0.07903 },
    { name: 'The two blue poles', src: 'poles', x: 0.31625, y: 0.46432, w: 0.05333, h: 0.19155 },
    { name: 'The blue door', src: 'door', x: 0.91208, y: 0.41658, w: 0.03875, h: 0.13117 },
    { name: 'The arched window on the left', src: 'window', x: 0.31333, y: 0.16136, w: 0.04, h: 0.13831 },
    { name: 'The painter’s name', src: 'name', x: 0.02417, y: 0.93963, w: 0.24125, h: 0.0494 },
    { name: 'The tall window on the right', src: 'tall', x: 0.91, y: 0.16356, w: 0.04167, h: 0.1405 },
    { name: 'The thin blue pole', src: 'pole', x: 0.16667, y: 0.46542, w: 0.01375, h: 0.14654 },
  ],
  slots: [1, 0, 2, 4, 3, 6, 5],
  poem: {
    title: 'Venice', by: 'Henry W. Longfellow, 1878, last six lines',
    verses: [
      ['White [phantom] city,', 'whose untrodden streets', 'Are [rivers], and whose pavements', 'are the shifting', 'Shadows of [palaces]', 'and strips of [sky];'],
      ['I wait to see thee vanish', 'like the [fleets]', 'Seen in mirage,', 'or towers of [cloud] uplifting', 'In air', 'their unsubstantial masonry.'],
    ],
    tray: ['sky', 'palaces', 'cloud', 'rivers', 'fleets', 'phantom'], quiet: ['sky', 'palaces', 'rivers', 'fleets'], loose: [1, 2, 4, 5, 7, 9, 11],
  },
  joins: [
    { line: 2, name: 'the water in front', box: [.02, .68, .42, .24], also: [[0, .62, 1, .38]], say: 'The street is water, and the front door opens onto it.' },
    { line: 4, name: 'the dark arches in the water', box: [.48, .62, .24, .2], also: [[.3, .62, .15, .17], [.1, .63, .2, .2]], say: 'The two dark arches, upside down in the water.' },
    { line: 7, name: 'the two gondolas', box: [.46, .52, .5, .11], say: 'Two gondolas, as quiet as ships in a dream.' },
    { line: 11, name: 'the palace wall', box: [.42, .02, .4, .3], also: [[0, 0, 1, .5], [.32, .4, .15, .15], [.7, .4, .2, .15]], say: 'Stone, painted as light as air.' },
  ],
  firstJoin: 2, hard: 1,
});
