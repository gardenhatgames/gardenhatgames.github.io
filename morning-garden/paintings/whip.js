window.EVENINGS.push({
    id: 'whip', music: 'harvest', where: 'meadow',
    art: { aspect: 1.68895, label: ['Snap the Whip', 'Winslow Homer, 1872'], alt: 'A green meadow with wild flowers, and a little red schoolhouse under a wooded hill. A row of barefoot boys run hand in hand, pulling hard on one another, and one boy at the end of the row has tumbled onto the grass.' },
    pieces: [
      { name: 'The red schoolhouse', src: 'house', x: 0.49833, y: 0.18227, w: 0.32708, h: 0.31668 },
      { name: 'The boy who tumbled', src: 'fallen', dark: 1, x: 0.08208, y: 0.47994, w: 0.18625, h: 0.15552 },
      { name: 'The big stone', src: 'rock', x: 0.60292, y: 0.86559, w: 0.12917, h: 0.11612 },
      { name: 'The yellow flowers', src: 'yellow', x: 0.52583, y: 0.80366, w: 0.09458, h: 0.14708 },
      { name: 'The green plant', src: 'plant', dark: 1, x: 0.80667, y: 0.8297, w: 0.11042, h: 0.06826 },
      { name: 'The thin tree on the hill', src: 'tree', dark: 1, x: 0.80375, y: 0.10486, w: 0.08417, h: 0.14778 },
      { name: 'The little pine', src: 'pine', dark: 1, x: 0.66708, y: 0.76918, w: 0.05208, h: 0.11119 },
    ],
    slots: [3, 0, 1, 4, 5, 2, 6],
    poem: {
      title: 'The Echoing Green', by: 'William Blake, 1789 (first verse)',
      verses: [
        ['The sun does arise,', 'And make happy the [skies],', 'The merry bells [ring]', 'To [welcome] the Spring;', 'The skylark and [thrush],', 'The birds of the bush,', 'Sing [louder] around,', 'To the bells’ cheerful sound;', 'While our [sports] shall be seen', 'On the echoing green.'],
      ],
      tray: ['sports', 'thrush', 'skies', 'louder', 'ring', 'welcome'], quiet: ['sports', 'thrush', 'skies', 'ring'], loose: [1, 2, 3, 5, 6, 7, 9],
    },
    joins: [
      { line: 1, name: 'the sky', box: [0, 0, 1, .28], also: [[0, .2, .5, .2]], say: 'Blue and bright, with little clouds sailing over.' },
      { line: 2, name: 'the white steeple', box: [.085, .405, .045, .045], also: [[.04, .4, .12, .075], [.5, .18, .33, .32]], say: 'Far off, a little white steeple. Its bell must be ringing.' },
      { line: 8, name: 'the running boys', box: [.26, .3, .72, .51], also: [[.08, .48, .19, .16]], say: 'Hold tight! The whole row is pulling.' },
      { line: 9, name: 'the green grass', box: [.28, .8, .72, .2], also: [[0, .48, .28, .52], [.26, .48, .74, .52]], say: 'Soft grass, all the way to the trees.' },
    ],
    firstJoin: 2, hard: 1,
  });
