window.EVENINGS.push({
    id: 'peacocks', music: 'jatte', where: 'garden',
    art: { aspect: 2660 / 3767, label: ['Peacocks', 'Melchior d’Hondecoeter, 1683'], alt: 'A garden at sunset, full of animals. A peacock sits on a stone wall with its long tail hanging to the ground, and a peahen bends down beside it. Around them are a white crane, a swallow, a turkey, a red squirrel and a little monkey, with a sunflower, grapes, peaches and a cut melon.' },
    pieces: [
      { name: 'The swallow', src: 'swallow', dark: 1, x: 0.16778, y: 0.17536, w: 0.12833, h: 0.06944 },
      { name: 'The big sunflower', src: 'sunflower', x: 0.77556, y: 0.08003, w: 0.15778, h: 0.07885 },
      { name: 'The red squirrel', src: 'squirrel', x: 0.24556, y: 0.86701, w: 0.22944, h: 0.11063 },
      { name: 'The little monkey', src: 'monkey', x: 0.48444, y: 0.73087, w: 0.24889, h: 0.24637 },
      { name: 'The dark turkey', src: 'turkey', dark: 1, x: 0.09556, y: 0.64888, w: 0.12167, h: 0.07415 },
      { name: 'The peach', src: 'peach', x: 0.46111, y: 0.82424, w: 0.075, h: 0.04708 },
      { name: 'The pink vine leaf', src: 'leaf', x: 0.73444, y: 0.65006, w: 0.11167, h: 0.07297 },
    ],
    slots: [2, 0, 4, 1, 3],
    poem: {
      title: 'All Things Bright and Beautiful', by: 'C. F. Alexander, three verses',
      verses: [
        ['All things bright and [beautiful],', 'All creatures great and [small],', 'All things wise and wonderful,', 'The Lord God made them all.'],
        ['Each little flower that opens,', 'Each little bird that [sings],', 'He made their glowing [colours],', 'He made their tiny wings.'],
        ['The cold [wind] in the winter,', 'The pleasant summer sun,', 'The ripe fruits in the [garden],', 'He made them every one.'],
      ],
      tray: ['garden', 'sings', 'small', 'wind', 'colours', 'beautiful'], quiet: ['garden', 'sings', 'small', 'wind'], loose: [1, 3, 4, 5, 7, 8, 9, 10, 11],
    },
    joins: [
      { line: 4, name: 'the big sunflower', box: [.775, .08, .16, .08], also: [[.905, .055, .095, .045]], say: 'Wide open, and as big as a dinner plate.' },
      { line: 6, name: 'the peacock’s tail', box: [.2, .33, .45, .56], also: [[.56, .11, .3, .37]], say: 'Green, gold and blue, all the way to the ground.' },
      { line: 7, name: 'the swallow', box: [.165, .175, .135, .072], also: [[.05, .01, .27, .07], [.19, .285, .09, .04]], say: 'Small wings, and the whole sky to use them in.' },
      { line: 10, name: 'the fruit', box: [.7, .725, .3, .21], also: [[.46, .82, .078, .05]], say: 'Grapes, peaches and a melon, ripe enough to share.' },
    ],
    firstJoin: 3, hard: 2,
  });
