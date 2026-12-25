'use strict';
window.EVENINGS.push({
  id: 'vetheuil', music: 'meadow', where: 'sunflowers',
  art: { aspect: 0.79893, label: ['The Artist’s Garden at Vétheuil', 'Claude Monet, 1881'], alt: 'A garden path climbs between tall banks of sunflowers to a house with red roofs under a blue sky. A small child in blue and white stands on the path beside a toy wagon, with more people on the steps behind. Big blue and white pots of flowers stand along the way.' },
  pieces: [
    { name: 'The child on the path', src: 'child', x: 0.57833, y: 0.5486, w: 0.07375, h: 0.13748 },
    { name: 'The blue and white pot', src: 'pot', x: 0.74458, y: 0.83755, w: 0.12542, h: 0.14814 },
    { name: 'The chimney on the left', src: 'chimney', x: 0.18542, y: 0.07656, w: 0.07, h: 0.05992 },
    { name: 'The little wagon', src: 'wagon', x: 0.5625, y: 0.70306, w: 0.06875, h: 0.05493 },
    { name: 'The sunflower by the wall', src: 'sunflower', x: 0.62083, y: 0.18542, w: 0.03875, h: 0.03429 },
    { name: 'The child on the steps', src: 'steps', x: 0.55917, y: 0.35586, w: 0.03458, h: 0.0779 },
    { name: 'The small cloud', src: 'cloud', x: 0.73333, y: 0.0486, w: 0.04625, h: 0.02896 },
  ],
  slots: [1, 2, 0, 3, 4, 6, 5],
  poem: {
    title: 'Summer Sun', by: 'Robert Louis Stevenson, 1885, three verses of five',
    verses: [
      ['Great is the [sun], and wide he goes', 'Through empty heaven without repose;', 'And in the blue and glowing days', 'More thick than [rain] he showers his rays.'],
      ['Though closer still the [blinds] we pull', 'To keep the shady parlour cool,', 'Yet he will find a chink or two', 'To slip his [golden] fingers through.'],
      ['Above the hills, along the blue,', 'Round the bright air with footing true,', 'To please the [child], to paint the rose,', 'The [gardener] of the World, he goes.'],
    ],
    tray: ['blinds', 'gardener', 'rain', 'sun', 'child', 'golden'], quiet: ['blinds', 'gardener', 'sun', 'child'], loose: [1, 2, 5, 6, 8, 9],
  },
  joins: [
    { line: 3, name: 'the light on the path', box: [.36, .69, .36, .26], also: [[.5, .5, .1, .19]], say: 'The sun has come down all over the path.' },
    { line: 4, name: 'the window with its shutters', box: [.87, .205, .11, .035], also: [[.61, .13, .39, .13], [.54, .24, .06, .06]], say: 'Behind those shutters it must be cool and dim.' },
    { line: 10, name: 'the child on the path', box: [.575, .545, .08, .14], also: [[.55, .35, .05, .09], [.51, .3, .06, .09]], say: 'Out in the garden, wagon and all, on a summer day.' },
    { line: 11, name: 'the sunflowers', box: [.36, .14, .18, .3], also: [[0, .1, .56, .43], [.6, .18, .4, .32]], say: 'Look how tall he has grown them.' },
  ],
  firstJoin: 2, hard: 1,
});
