window.EVENINGS.push({
    id: 'rico', music: 'berceuse', where: 'canal',
    art: { aspect: 2000 / 1468, label: ['A Canal in Venice', 'Martín Rico, 1879'], alt: 'A sunny canal in Venice under a deep blue sky. A tall old palace with pointed windows stands by the water, beside a garden wall overhung with green trees. A gondolier rows past, other boats wait below the palace, and a boy sits on the steps with his feet in the water.' },
    pieces: [
      { name: 'The gondola', src: 'gondola', dark: 1, x: 0.7355, y: 0.68597, w: 0.093, h: 0.09264 },
      { name: 'The boy on the steps', src: 'boy', x: 0.285, y: 0.76294, w: 0.0425, h: 0.10422 },
      { name: 'The boats with the lady in red', src: 'boats', dark: 1, x: 0.5535, y: 0.71662, w: 0.1365, h: 0.06608 },
      { name: 'The little statue', src: 'statue', x: 0.0625, y: 0.3951, w: 0.037, h: 0.09469 },
      { name: 'The white mooring pole', src: 'pole', x: 0.3745, y: 0.69414, w: 0.026, h: 0.12738 },
      { name: 'The brick chimney', src: 'chimney', x: 0.7845, y: 0.41485, w: 0.023, h: 0.12602 },
      { name: 'The carved stone on the wall', src: 'mask', dark: 1, x: 0.152, y: 0.69142, w: 0.0455, h: 0.09469 },
    ],
    slots: [1, 0, 3, 2, 4],
    poem: {
      title: 'Venice', by: 'Samuel Rogers, opening lines',
      verses: [
        ['There is a glorious City in the sea.', 'The sea is in the broad, the narrow [streets],', 'Ebbing and flowing; and the salt sea-weed', 'Clings to the [marble] of her palaces.'],
        ['No track of men, no [footsteps] to and fro,', 'Lead to her gates. The path lies o’er the sea,', 'Invisible; and from the land we went,', 'As to a floating city—steering in,'],
        ['And gliding up her streets as in a [dream],', 'So smoothly, silently—by many a [dome],', 'Mosque-like, and many a stately portico,', 'The [statues] ranged along an azure sky;'],
      ],
      tray: ['dream', 'streets', 'statues', 'marble', 'dome', 'footsteps'], quiet: ['dream', 'streets', 'statues', 'marble'], loose: [2, 3, 5, 6, 7, 9, 10, 11],
    },
    joins: [
      { line: 1, name: 'the canal', box: [.3, .85, .64, .15], say: 'Here the street is water, all the way to the bridge.' },
      { line: 5, name: 'the boats at the palace', box: [.545, .7, .15, .1], say: 'They have come to the door by the only road there is.' },
      { line: 8, name: 'the gondolier', box: [.725, .67, .115, .125], say: 'He leans on his oar, and the boat hardly makes a sound.' },
      { line: 11, name: 'the statues in the garden', box: [.05, .38, .14, .125], say: 'Two small ones stand on the garden wall, among the leaves.' },
    ],
    hard: 1,
    firstJoin: 3,
  });
