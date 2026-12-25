window.EVENINGS.push({
    id: 'arlesienne', music: 'berceuse', where: 'painting',
    art: { aspect: 0.79017, label: ['L’Arlésienne', 'Vincent van Gogh, 1888 to 1889'], alt: 'A woman from Arles in a dark blue dress and a pale green scarf sits at a green table, in front of a bright yellow wall. She rests her head on her hand and looks past us, thinking. A red book and an open book lie in front of her.' },
    pieces: [
      { name: 'The red book', src: 'red', x: 0.31389, y: 0.85558, w: 0.33722, h: 0.13257 },
      { name: 'The open book', src: 'book', x: 0.0, y: 0.69096, w: 0.35611, h: 0.27085 },
      { name: 'The chair', src: 'chair', x: 0.78667, y: 0.46313, w: 0.20778, h: 0.39816 },
      { name: 'The dark blue ribbon', src: 'ribbon', dark: 1, x: 0.68333, y: 0.33538, w: 0.23889, h: 0.13169 },
      { name: 'The flower on her scarf', src: 'flower', x: 0.35889, y: 0.58297, w: 0.08611, h: 0.07507 },
      { name: 'The green cuff', src: 'cuff', x: 0.49056, y: 0.49034, w: 0.115, h: 0.03161 },
      { name: 'The blue edge of her cap', src: 'cap', x: 0.57722, y: 0.1396, w: 0.05389, h: 0.0777 },
    ],
    slots: [1, 4, 0, 2, 5, 3, 6],
    poem: {
      title: 'A Book', by: 'Emily Dickinson',
      verses: [
        ['There is no frigate like a book', 'To take us [lands] away,', 'Nor any coursers like a [page]', 'Of prancing poetry.'],
        ['This traverse may the [poorest] take', 'Without oppress of [toll];', 'How frugal is the [chariot]', 'That bears a human [soul]!'],
      ],
      tray: ['soul', 'page', 'toll', 'lands', 'poorest', 'chariot'], quiet: ['soul', 'page', 'lands', 'chariot'], loose: [1, 3, 4, 5, 7],
    },
    joins: [
      { line: 0, name: 'the red book', box: [.31, .85, .345, .14], also: [[0, .69, .36, .275]], say: 'A frigate is a fast ship. This one is red.' },
      { line: 1, name: 'her eyes', box: [.35, .285, .16, .055], also: [[.35, .22, .25, .22]], say: 'Her eyes are already far away.' },
      { line: 2, name: 'the open book', box: [0, .69, .36, .275], also: [[.31, .85, .345, .14]], say: 'Coursers are swift horses. This page is quicker.' },
      { line: 6, name: 'the plain chair', box: [.787, .463, .208, .4], say: 'A plain wooden chair is all she needs.' },
    ],
    firstJoin: 2, hard: 3,
  });
