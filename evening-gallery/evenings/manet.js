window.EVENINGS.push({
    id: 'manet', music: 'chanson', where: 'garden',
    art: { aspect: 1.65631, label: ['The Monet Family in Their Garden at Argenteuil', 'Édouard Manet, 1874'], alt: 'A shady garden in summer. A woman in a long pale dress sits on the grass with a boy in blue leaning beside her. Behind them a man in a blue shirt tends red flowers. A rooster, a hen and a chick walk on the grass, near a watering can and a red fan.' },
    pieces: [
      { name: 'The rooster', src: 'rooster', x: 0.06542, y: 0.57902, w: 0.09542, h: 0.3009 },
      { name: 'The watering can', src: 'can', x: 0.2575, y: 0.37474, w: 0.11625, h: 0.15804 },
      { name: 'The red fan', src: 'fan', x: 0.43042, y: 0.4893, w: 0.09292, h: 0.07798 },
      { name: 'The white hen', src: 'hen', x: 0.16792, y: 0.6715, w: 0.09125, h: 0.1539 },
      { name: 'The brown bag', src: 'bag', x: 0.3875, y: 0.65217, w: 0.08083, h: 0.09455 },
      { name: 'The yellow chick', src: 'chick', x: 0.33292, y: 0.80055, w: 0.03292, h: 0.06004 },
      { name: 'The painter’s name', src: 'sign', dark: 2, x: 0.90583, y: 0.93513, w: 0.07208, h: 0.03796 },
    ],
    slots: [2, 0, 4, 1, 3],
    poem: {
      title: 'My Garden', by: 'Thomas Edward Brown',
      verses: [['A [garden] is a lovesome thing, God wot!', 'Rose plot,', 'Fringed [pool],', 'Ferned grot—', 'The veriest school', 'Of [peace]; and yet the fool', 'Contends that God is not—', 'Not God! in gardens! when the eve is [cool]?', 'Nay, but I have a [sign];', '’Tis very sure God [walks] in mine.']],
      tray: ['cool', 'walks', 'garden', 'sign', 'peace', 'pool'], quiet: ['cool', 'garden', 'peace', 'walks'], loose: [0, 4, 5, 6, 7, 8, 9],
    },
    joins: [
      { line: 0, name: 'the man in the blue shirt', box: [.108, .145, .165, .455], also: [[.695, .1, .24, .165], [.395, .115, .2, .13], [.085, .31, .115, .15], [.33, .215, .58, .55]], say: 'Claude Monet himself, busy with his plants.' },
      { line: 1, name: 'the red flowers', box: [.695, .1, .24, .165], also: [[.395, .115, .2, .13], [.085, .31, .115, .15]], say: 'Red flowers, all the way along.' },
      { line: 5, name: 'the mother and her boy', box: [.33, .215, .58, .55], say: 'Nothing to do but sit in the grass together.' },
      { line: 7, name: 'the red fan', box: [.428, .488, .096, .08], also: [[.67, .36, .33, .23], [.255, .37, .12, .165], [.4, .28, .15, .2]], say: 'The fan can rest, now that it’s cool.' },
    ],
    firstJoin: 1,
    hard: 3,
});
