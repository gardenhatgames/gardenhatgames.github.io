window.EVENINGS.push({
    id: 'dancing', music: 'chanson', where: 'dancing class',
    art: { aspect: 1.37852, label: ['The Dancing Class', 'Edgar Degas, about 1870'], alt: 'A dancing class in a quiet brown room. An old man plays the violin beside a piano, with young dancers in white leaning on it to listen. One dancer stands ready in the middle of the floor. Behind her are a tall mirror and more dancers.' },
    pieces: [
      { name: 'The watering can', src: 'can', dark: 1, x: 0.05417, y: 0.89661, w: 0.09583, h: 0.0965 },
      { name: 'The violin case', src: 'case', dark: 1, x: 0.34292, y: 0.86904, w: 0.1725, h: 0.10109 },
      { name: 'The top hat full of papers', src: 'hat', x: 0.215, y: 0.8185, w: 0.07208, h: 0.12866 },
      { name: 'The dancer by the wall', src: 'dancer', x: 0.82292, y: 0.3027, w: 0.12792, h: 0.26134 },
      { name: 'The sheets of music', src: 'sheets', x: 0.07708, y: 0.55198, w: 0.10792, h: 0.03676 },
      { name: 'The notice on the wall', src: 'notice', x: 0.0825, y: 0.23435, w: 0.04792, h: 0.12579 },
      { name: 'The painter’s name', src: 'name', dark: 2, x: 0.82167, y: 0.91155, w: 0.07083, h: 0.02872 },
    ],
    slots: [2, 0, 4, 1, 3, 6, 5],
    poem: {
      title: 'The Fiddler of Dooney', by: 'W. B. Yeats, 1899 (shortened)', gap: .45,
      verses: [
        ['When I play on my fiddle in Dooney,', 'Folk dance like a wave of the sea;', 'My cousin is [priest] in Kilvarnet,', 'My brother in Moharabuiee.'],
        ['When we come at the end of [time],', 'To Peter sitting in state,', 'He will [smile] on the three old spirits,', 'But call me first through the [gate];'],
        ['For the good are always the merry,', 'Save by an evil [chance],', 'And the merry love the fiddle', 'And the merry love to dance:'],
        ['And when the folk there [spy] me,', 'They will all come up to me,', 'With ‘Here is the fiddler of Dooney!’', 'And dance like a wave of the sea.'],
      ],
      tray: ['gate', 'priest', 'chance', 'smile', 'spy', 'time'], quiet: ['gate', 'priest', 'smile', 'time'], loose: [2, 5, 6, 7, 9, 11, 13],
    },
    joins: [
      { line: 0, name: 'the violin', box: [.205, .515, .145, .075], also: [[.14, .465, .21, .42]], say: 'There he is, with his fiddle under his chin.' },
      { line: 11, name: 'the dancer in the middle', box: [.485, .315, .245, .47], also: [[.49, .29, .12, .25], [.64, .28, .125, .25], [.35, .3, .115, .275], [.21, .29, .135, .42], [.82, .3, .135, .27]], say: 'She is ready. She only needs the first note.' },
      { line: 6, name: 'the old man’s grey head', box: [.14, .46, .065, .085], also: [[.14, .465, .21, .42]], say: 'An old spirit himself, and still playing.' },
      { line: 12, name: 'the girls by the piano', box: [0, .32, .135, .24], also: [[.12, .325, .06, .14], [.21, .29, .135, .42]], say: 'They have spied him, and come close to listen.' },
    ],
    firstJoin: 0, hard: 2,
  });
