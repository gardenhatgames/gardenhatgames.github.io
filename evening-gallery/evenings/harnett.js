window.EVENINGS.push({
    id: 'harnett', music: 'harvest', where: 'picture',
    art: { aspect: 0.75862, label: ['Still Life, Violin and Music', 'William Michael Harnett, 1888'], alt: 'An old cupboard door with rusty iron hinges, painted to look real. A violin hangs on it in front of a sheet of music, with its bow beside it, a black flute on a string, a horseshoe, an iron bar, a little box of matches, a padlock and a small white card.' },
    pieces: [
      { name: 'The horseshoe', src: 'shoe', x: 0.59602, y: 0.12500, w: 0.18807, h: 0.16466 },
      { name: 'The flute', src: 'flute', dark: 1, x: 0.47386, y: 0.62931, w: 0.34773, h: 0.22457 },
      { name: 'The box of matches', src: 'matches', x: 0.07216, y: 0.59612, w: 0.06364, h: 0.08060 },
      { name: 'The padlock', src: 'lock', dark: 1, x: 0.87443, y: 0.46207, w: 0.09205, h: 0.10431 },
      { name: 'The violin’s bow', src: 'bow', dark: 1, x: 0.19659, y: 0.11293, w: 0.04318, h: 0.73103 },
      { name: 'The white card', src: 'card', x: 0.63580, y: 0.79397, w: 0.10795, h: 0.08190 },
      { name: 'The iron bar', src: 'bar', x: 0.68920, y: 0.46207, w: 0.06591, h: 0.22155 },
    ],
    slots: [3, 0, 2, 4, 1],
    poem: {
      title: 'The Arrow and the Song', by: 'Henry Wadsworth Longfellow',
      verses: [
        ['I shot an [arrow] into the air,', 'It fell to [earth], I knew not where;', 'For, so swiftly it flew, the [sight]', 'Could not follow it in its flight.'],
        ['I breathed a song into the air,', 'It fell to earth, I knew not where;', 'For who has sight so keen and [strong],', 'That it can follow the flight of song?'],
        ['Long, long afterward, in an [oak]', 'I found the arrow, still unbroke;', 'And the song, from beginning to end,', 'I found again in the heart of a [friend].'],
      ],
      tray: ['friend', 'oak', 'arrow', 'strong', 'earth', 'sight'], quiet: ['friend', 'oak', 'arrow', 'earth'], loose: [0, 2, 3, 4, 6, 7, 8, 9, 10, 11],
    },
    joins: [
      { line: 0, name: 'the bow', box: [.185, .105, .066, .75], say: 'A bow of another kind, and it never hurt anyone.' },
      { line: 4, name: 'the flute', box: [.465, .62, .365, .235], say: 'One breath into the flute, and there’s the song.' },
      { line: 8, name: 'the wooden door', box: [.145, .105, .695, .77], say: 'Old wood, and it has kept everything safe.' },
      { line: 10, name: 'the sheet of music', box: [.165, .25, .56, .375], say: 'All of it written down, from the first note to the last.' },
    ],
    firstJoin: 1, hard: 2,
  });
