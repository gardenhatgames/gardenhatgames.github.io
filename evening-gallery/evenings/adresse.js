window.EVENINGS.push({
    id: 'adresse', music: 'jatte', where: 'garden',
    art: { aspect: 2400 / 1799, label: ['Garden at Sainte-Adresse', 'Claude Monet, 1867'], alt: 'A sunny garden beside the sea, full of red and orange flowers. Two people sit in wicker chairs and two stand by the fence. Two flags fly on tall poles, a dark sailing boat passes close by, and many ships lie along the horizon.' },
    pieces: [
      { name: 'The French flag', src: 'flag', x: 0.66125, y: 0.08616, w: 0.12375, h: 0.1323 },
      { name: 'The dark sailing boat', src: 'boat', dark: 1, x: 0.1925, y: 0.37688, w: 0.14542, h: 0.12507 },
      { name: 'The white parasol', src: 'parasol', x: 0.44125, y: 0.69261, w: 0.10958, h: 0.12729 },
      { name: 'The empty chair', src: 'chair', dark: 1, x: 0.28667, y: 0.74597, w: 0.11583, h: 0.12062 },
      { name: 'The red and yellow flag', src: 'pennant', x: 0.135, y: 0.07449, w: 0.155, h: 0.11395 },
      { name: 'The tall red flower', src: 'gladiolus', x: 0.23792, y: 0.60812, w: 0.03458, h: 0.21512 },
      { name: 'The ship far out', src: 'ship', dark: 1, x: 0.7225, y: 0.33797, w: 0.05, h: 0.04725 },
    ],
    slots: [2, 4, 0, 3, 1],
    poem: {
      title: 'Afternoon on a Hill', by: 'Edna St. Vincent Millay',
      verses: [
        ['I will be the gladdest thing', 'Under the [sun]!', 'I will touch a hundred [flowers]', 'And not pick one.'],
        ['I will look at cliffs and clouds', 'With quiet [eyes],', 'Watch the wind bow down the grass,', 'And the grass [rise].'],
        ['And when [lights] begin to show', 'Up from the [town],', 'I will mark which must be mine,', 'And then start down!'],
      ],
      tray: ['town', 'flowers', 'rise', 'sun', 'lights', 'eyes'], quiet: ['town', 'flowers', 'sun', 'eyes'], loose: [1, 2, 3, 4, 5, 7, 9, 10, 11],
    },
    joins: [
      { line: 2, name: 'the round bed of flowers', box: [.385, .605, .27, .16], also: [[.71, .45, .29, .34], [0, .44, .13, .5], [0, .76, .56, .22], [.225, .6, .06, .24]], say: 'A hundred at least, and not one picked.' },
      { line: 4, name: 'the small white clouds', box: [.735, .195, .18, .085], also: [[0, 0, 1, .375]], say: 'Small white clouds, going nowhere in a hurry.' },
      { line: 5, name: 'the man in the straw hat', box: [.69, .69, .075, .1], also: [[.57, .69, .2, .25], [.31, .455, .15, .225], [.39, .69, .17, .25]], say: 'He has all afternoon to look at the sea.' },
      { line: 6, name: 'the flags', box: [.655, .08, .135, .14], also: [[.13, .065, .165, .135], [.7, .66, .3, .3], [.35, .71, .31, .17], [.19, .37, .15, .13]], say: 'The same wind is here, holding out both flags.' },
    ],
    firstJoin: 0, hard: 3,
  });
