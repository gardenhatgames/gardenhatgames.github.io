window.EVENINGS.push({
    id: 'breezing', music: 'dew', where: 'painting',
    art: { aspect: 1.6, label: ['Breezing Up (A Fair Wind)', 'Winslow Homer, 1873 to 1876'], alt: 'A man in a red shirt and three boys sail a small boat that leans over in a fresh wind. The water is dark green with white crests, the sky is full of clouds, and another ship sails far away on the right.' },
    pieces: [
      { name: 'The far ship', src: 'ship', dark: 1, x: 0.84292, y: 0.44, w: 0.11792, h: 0.264 },
      { name: 'The boy in the middle', src: 'boy', dark: 1, x: 0.365, y: 0.43067, w: 0.08125, h: 0.294 },
      { name: 'The straw hat', src: 'hat', dark: 1, x: 0.52292, y: 0.392, w: 0.07792, h: 0.064 },
      { name: 'The long green pole', src: 'pole', dark: 1, x: 0.0, y: 0.228, w: 0.24542, h: 0.21533 },
      { name: 'The anchor', src: 'anchor', dark: 1, x: 0.24542, y: 0.51667, w: 0.04, h: 0.06467 },
      { name: 'The rudder', src: 'rudder', dark: 1, x: 0.49875, y: 0.654, w: 0.07042, h: 0.15733 },
      { name: 'The little red hat', src: 'redhat', dark: 2, x: 0.30708, y: 0.49467, w: 0.05, h: 0.044 },
    ],
    slots: [4, 0, 5, 1, 3, 6, 2],
    poem: {
      title: 'A Wet Sheet and a Flowing Sea', by: 'Allan Cunningham, 1825 (the opening)',
      verses: [
        ['A wet sheet and a flowing sea,', 'A [wind] that follows fast,', 'And fills the white and rustling [sail],', 'And bends the gallant mast;', 'And bends the gallant [mast], my boys,', 'While, like the [eagle] free,', 'Away the good [ship] flies, and leaves', 'Old England on the lee.'],
        ['O for a soft and gentle wind!', 'I heard a fair one cry;', 'But give to me the snoring breeze,', 'And white [waves] heaving high;'],
      ],
      tray: ['sail', 'eagle', 'waves', 'mast', 'wind', 'ship'], quiet: ['sail', 'waves', 'mast', 'ship'], loose: [1, 3, 5, 7, 9, 11],
    },
    joins: [
      { line: 2, name: 'the white sail', box: [0, .36, .14, .33], also: [[0, 0, .1, .36], [.1, .3, .12, .3]], say: 'The wind has filled it, and the sun is on it.' },
      { line: 3, name: 'the mast', box: [.11, .08, .13, .4], also: [[.03, 0, .08, .12], [.21, .44, .07, .16]], say: 'It leans with the wind, and so does everyone.' },
      { line: 6, name: 'the far ship', box: [.835, .43, .13, .28], also: [[.2, .56, .46, .3]], say: 'That one is flying along too.' },
      { line: 11, name: 'the waves', box: [.66, .76, .34, .24], also: [[0, .73, .2, .27], [.2, .87, .46, .13], [.68, .69, .15, .07]], say: 'Little white tops all the way out.' },
    ],
    firstJoin: 3, hard: 1,
  });
