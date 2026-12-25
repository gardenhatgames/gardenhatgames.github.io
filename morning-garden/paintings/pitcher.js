window.EVENINGS.push({
    id: 'pitcher', music: 'berceuse', where: 'room',
    art: { aspect: 2000 / 2249, label: ['Young Woman with a Water Pitcher', 'Johannes Vermeer, about 1662'], alt: 'A young woman in a white linen cap and a blue skirt opens a leaded window with one hand and holds the handle of a silver pitcher with the other. The pitcher stands in a silver basin on a red carpet laid over a table. A map hangs on the pale wall behind her.' },
    pieces: [
      { name: 'The chair with a carved knob', src: 'chair', dark: 1, x: 0.7435, y: 0.57359, w: 0.091, h: 0.20231 },
      { name: 'The silver basin', src: 'basin', x: 0.468, y: 0.71988, w: 0.355, h: 0.07737 },
      { name: 'The water pitcher', src: 'pitcher', dark: 1, x: 0.593, y: 0.60205, w: 0.1215, h: 0.15162 },
      { name: 'The map on the wall', src: 'map', dark: 1, x: 0.666, y: 0, w: 0.334, h: 0.35171 },
      { name: 'The blue rod of the map', src: 'rod', dark: 1, x: 0.601, y: 0.33348, w: 0.399, h: 0.03246 },
      { name: 'The jewel box', src: 'box', dark: 1, x: 0.817, y: 0.65229, w: 0.183, h: 0.16007 },
      { name: 'The blue ribbon on the box', src: 'ribbon', x: 0.919, y: 0.71632, w: 0.0545, h: 0.07337 },
    ],
    slots: [1, 0, 3, 2, 4],
    poem: {
      title: 'Will there really be a morning?', by: 'Emily Dickinson',
      verses: [
        ['Will there really be a morning?', 'Is there such a thing as day?', 'Could I see it from the [mountains]', 'If I were as tall as they?'],
        ['Has it feet like water-lilies?', 'Has it [feathers] like a bird?', 'Is it brought from famous [countries]', 'Of which I have never heard?'],
        ['Oh, some scholar! Oh, some [sailor]!', 'Oh, some wise man from the [skies]!', 'Please to tell a little [pilgrim]', 'Where the place called morning lies!'],
      ],
      tray: ['feathers', 'pilgrim', 'mountains', 'skies', 'countries', 'sailor'], quiet: ['feathers', 'pilgrim', 'mountains', 'countries'], loose: [2, 3, 5, 6, 7, 9, 10, 11],
    },
    joins: [
      { line: 0, name: 'the open window', box: [0, .05, .115, .69], say: 'She has only to push the window, and there it is.' },
      { line: 4, name: 'the pitcher and the basin', box: [.465, .6, .36, .2], say: 'No lilies here, but there is water for the morning.' },
      { line: 6, name: 'the map', box: [.6, 0, .4, .37], say: 'All the countries she has heard of are on her wall.' },
      { line: 10, name: 'the young woman', box: [.26, .19, .43, .46], also: [[.1, .33, .2, .3], [.21, .55, .42, .45]], say: 'She has stopped a moment, as if waiting to be told.' },
    ],
    hard: 1,
    firstJoin: 2,
  });
