window.EVENINGS.push({
    id: 'wivenhoe', music: 'dew', where: 'park',
    art: { aspect: 1.85471, label: ['Wivenhoe Park, Essex', 'John Constable, 1816'], alt: 'A wide green park with a still lake under big clouds. Cows graze on the slope, two swans float on the water, and two men lean from a fishing boat. Beyond the trees stands a red house.' },
    pieces: [
      { name: 'The black and white cow', src: 'spotted', dark: 2, x: 0.24417, y: 0.68393, w: 0.05333, h: 0.09428 },
      { name: 'The fishing boat', src: 'boat', dark: 1, x: 0.87542, y: 0.69784, w: 0.07917, h: 0.04791 },
      { name: 'The red house', src: 'house', x: 0.48292, y: 0.45286, w: 0.04125, h: 0.07573 },
      { name: 'The two swans', src: 'swans', x: 0.74583, y: 0.73107, w: 0.04917, h: 0.03091 },
      { name: 'The wooden bridge', src: 'bridge', x: 0.17792, y: 0.58269, w: 0.11333, h: 0.05023 },
      { name: 'The white cow', src: 'white', x: 0.34958, y: 0.70556, w: 0.05208, h: 0.06337 },
      { name: 'The bush in its fence', src: 'bush', dark: 1, x: 0.28917, y: 0.51932, w: 0.04875, h: 0.05873 },
    ],
    slots: [2, 0, 3, 1, 5, 4, 6],
    poem: {
      title: 'The Lake Isle of Innisfree', by: 'W. B. Yeats, 1890 (first two verses)', gap: .5,
      verses: [
        ['I will arise and go now,', 'and go to Innisfree,', 'And a small [cabin] build there,', 'of clay and wattles made:', 'Nine bean rows will I have there,', 'a hive for the [honey] bee,', 'And live alone in the bee-loud [glade].'],
        ['And I shall have some peace there,', 'for peace comes dropping [slow],', 'Dropping from the veils of the [morning]', 'to where the [cricket] sings;', 'There midnight’s all a glimmer,', 'and noon a purple glow,', 'And evening full of the linnet’s wings.'],
      ],
      tray: ['morning', 'honey', 'glade', 'cricket', 'cabin', 'slow'], quiet: ['morning', 'honey', 'cricket', 'cabin'], loose: [2, 3, 5, 6, 8, 11, 13],
    },
    joins: [
      { line: 2, name: 'the red house', box: [.475, .44, .055, .085], say: 'Rather bigger than a cabin, but just as well placed.' },
      { line: 6, name: 'the trees by the lake', box: [.53, .385, .42, .245], also: [[.36, .44, .145, .165], [0, .37, .3, .23], [.93, .45, .07, .18]], say: 'Nobody there but the bees, you would think.' },
      { line: 8, name: 'the soft clouds', box: [0, 0, .56, .37], also: [[.56, 0, .44, .39]], say: 'Soft grey clouds, trailing over the park.' },
      { line: 13, name: 'the birds in the sky', box: [.585, .19, .37, .195], also: [[.19, .02, .27, .15], [0, 0, 1, .19], [.585, .38, .37, .05]], say: 'A whole flock, tiny against the great cloud.' },
    ],
    firstJoin: 0, hard: 1,
  });
