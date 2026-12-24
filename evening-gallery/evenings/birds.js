window.EVENINGS.push({
    id: 'birds', edition: 2, music: 'berceuse', where: 'garden of birds',
    art: { aspect: 1729 / 1891, label: ['The Concourse of the Birds', 'Habiballah of Sava, about 1600 (a detail)'], alt: 'A detail of a Persian miniature. Birds of every kind have gathered on lilac ground beside a dark stream: a peacock with its tail spread, a white cockerel, a stork, geese, ducks, a crow, a green parrot, pink doves and a hoopoe. An old plane tree stands behind them against a gold sky.' },
    pieces: [
      { name: 'The peacock', src: 'peacock', x: 0.35743, y: 0.21311, w: 0.20879, h: 0.29085 },
      { name: 'The black crow', src: 'crow', dark: 1, x: 0.83921, y: 0.61396, w: 0.16194, h: 0.1486 },
      { name: 'The bird with open wings', src: 'wings', x: 0.01041, y: 0.56531, w: 0.25622, h: 0.15336 },
      { name: 'The green parrot', src: 'parrot', x: 0.87681, y: 0.51296, w: 0.12435, h: 0.13062 },
      { name: 'The bird with a crest', src: 'hoopoe', x: 0.84615, y: 0.37282, w: 0.12782, h: 0.12692 },
      { name: 'The little red bush', src: 'twig', dark: 1, x: 0.72527, y: 0.51454, w: 0.0694, h: 0.08726 },
      { name: 'The small bird by the tree', src: 'green', x: 0.22556, y: 0.49974, w: 0.04743, h: 0.04918 },
    ],
    slots: [2, 5, 0, 6, 3, 1, 4],
    poem: {
      title: 'Hope', by: 'Emily Dickinson',
      verses: [
        ['Hope is the thing with [feathers]', 'That perches in the [soul],', 'And sings the tune without the [words],', 'And never stops at all,'],
        ['And sweetest in the gale is [heard];', 'And sore must be the storm', 'That could abash the little bird', 'That kept so many [warm].'],
        ['I’ve heard it in the chillest land,', 'And on the strangest [sea];', 'Yet, never, in extremity,', 'It asked a crumb of me.'],
      ],
      tray: ['warm', 'feathers', 'sea', 'words', 'soul', 'heard'], quiet: ['warm', 'feathers', 'sea', 'words'], loose: [1, 2, 3, 5, 6, 7, 9, 10, 11],
    },
    joins: [
      { line: 0, name: 'the peacock', box: [0.359, 0.214, 0.207, 0.289], also: [[0.01, 0.562, 0.257, 0.148], [0.873, 0.511, 0.127, 0.153], [0.839, 0.612, 0.161, 0.151], [0.842, 0.371, 0.139, 0.122], [0.442, 0.049, 0.2, 0.143], [0.668, 0.173, 0.197, 0.193], [.5, .51, .09, .09], [.61, .55, .12, .16], [0.769, 0.6, 0.168, 0.27], [.26, .88, .15, .12], [0.223, 0.494, 0.055, 0.057]], say: 'All those feathers, and every one with an eye.' },
      { line: 2, name: 'the white cockerel', box: [0.442, 0.049, 0.2, 0.143], say: 'He never needed the words.' },
      { line: 6, name: 'the small bird by the tree', box: [0.223, 0.494, 0.055, 0.057], also: [[0.7, 0.326, 0.127, 0.058]], say: 'So small, and it stays right where it is.' },
      { line: 9, name: 'the dark water', box: [0.509, 0.657, 0.393, 0.254], also: [[0.312, 0.477, 0.197, 0.233], [0.769, 0.731, 0.168, 0.27]], say: 'Dark water, and the geese are quite at home.' },
    ],
    hard: 2,
    firstJoin: 0,
  });
