'use strict';
window.EVENINGS.push({
  id: 'parasol', music: 'meadow', where: 'meadow',
  art: { aspect: 0.80699, label: ['Woman with a Parasol', 'Claude Monet, 1875'], alt: 'A woman in a white dress stands on a grassy hill, seen from below against a bright, windy sky. She holds a green parasol and her veil blows across her face. A small boy in a straw hat stands behind her, waist deep in the flowers.' },
  pieces: [
    { name: 'The green parasol', src: 'parasol', x: 0.25542, y: 0.00134, w: 0.3975, h: 0.29691 },
    { name: 'The boy in the straw hat', src: 'boy', x: 0.215, y: 0.52824, w: 0.12083, h: 0.1957 },
    { name: 'The little white cloud', src: 'cloud', x: 0.78917, y: 0.14391, w: 0.08875, h: 0.03194 },
    { name: 'The yellow flowers by her skirt', src: 'flowers', x: 0.6, y: 0.62374, w: 0.08583, h: 0.08642 },
    { name: 'The blue bow at her neck', src: 'bow', dark: 1, x: 0.53667, y: 0.24243, w: 0.04167, h: 0.03631 },
    { name: 'The end of her veil', src: 'veil', x: 0.68042, y: 0.1772, w: 0.04458, h: 0.02757 },
    { name: 'The painter’s name', src: 'name', dark: 1, x: 0.80583, y: 0.95662, w: 0.18917, h: 0.02253 },
  ],
  slots: [2, 0, 1, 4, 3, 6, 5],
  poem: {
    title: 'I Wandered Lonely as a Cloud', by: 'William Wordsworth, 1807, first and last verses',
    verses: [
      ['I wandered lonely as a [cloud]', 'That floats on high o’er vales and hills,', 'When all at once I saw a crowd,', 'A host, of [golden] daffodils;', 'Beside the lake, beneath the trees,', 'Fluttering and dancing in the [breeze].'],
      ['For oft, when on my [couch] I lie', 'In vacant or in pensive mood,', 'They flash upon that inward eye', 'Which is the bliss of [solitude];', 'And then my [heart] with pleasure fills,', 'And dances with the daffodils.'],
    ],
    tray: ['breeze', 'heart', 'cloud', 'solitude', 'golden', 'couch'], quiet: ['breeze', 'heart', 'cloud', 'golden'], loose: [1, 2, 4, 5, 7, 8, 10],
  },
  joins: [
    { line: 0, name: 'the little white cloud', box: [.785, .137, .1, .045], also: [[0, 0, .27, .5], [.27, .3, .24, .22], [.65, 0, .35, .47]], say: 'One small white cloud, out on its own.' },
    { line: 3, name: 'the yellow flowers', box: [.595, .62, .1, .1], also: [[.2, .62, .16, .13], [.0, .6, .22, .2], [.72, .6, .14, .1], [.4, .7, .3, .12]], say: 'Yellow flowers, just where her skirt brushes by.' },
    { line: 5, name: 'her blowing veil', box: [.55, .15, .19, .1], also: [[.36, .38, .4, .34]], say: 'Her veil is dancing too, and so is her dress.' },
    { line: 10, name: 'the boy on the hill', box: [.21, .525, .13, .17], also: [[.54, .13, .12, .11]], say: 'Monet’s own son, out on the hill on a bright day.' },
  ],
  firstJoin: 1, hard: 3,
});
