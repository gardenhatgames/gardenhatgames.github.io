window.EVENINGS.push({
    id: 'wheat', music: 'harvest', where: 'field',
    art: { aspect: 1.26582, label: ['Wheat Field with Cypresses', 'Vincent van Gogh, 1889'], alt: 'A golden wheat field under a wide sky of rolling white, blue and green clouds. Tall dark cypresses stand on the right, a silvery olive tree on the left, blue hills lie behind, and red poppies grow along the front.' },
    pieces: [
      { name: 'The tall cypress', src: 'cypress', dark: 1, x: 0.82125, y: 0.03323, w: 0.12958, h: 0.60865 },
      { name: 'The blue gap in the clouds', src: 'hollow', x: 0.0, y: 0.13819, w: 0.10542, h: 0.09916 },
      { name: 'The pale green mound', src: 'mound', x: 0.34833, y: 0.94146, w: 0.25167, h: 0.0596 },
      { name: 'The curled cloud', src: 'cloud', x: 0.57833, y: 0.32278, w: 0.07625, h: 0.08175 },
      { name: 'The red poppies', src: 'poppies', x: 0.2925, y: 0.94515, w: 0.06042, h: 0.05485 },
      { name: 'The round dark bush', src: 'bush', dark: 1, x: 0.52167, y: 0.59335, w: 0.0575, h: 0.06224 },
      { name: 'The little golden field', src: 'field', x: 0.40083, y: 0.63819, w: 0.05667, h: 0.03481 },
    ],
    slots: [2, 0, 3, 1, 4],
    poem: {
      title: 'Pied Beauty', by: 'Gerard Manley Hopkins',
      verses: [
        ['Glory be to God for [dappled] things—', 'For skies of couple-colour as a brinded [cow];', 'For rose-moles all in stipple upon trout that swim:', 'Fresh-firecoal chestnut-falls; finches’ [wings];', 'Landscape plotted and pieced—fold, fallow, and [plough];', 'And áll trádes, their gear and tackle and trim.'],
        ['All things counter, original, spare, strange;', 'Whatever is fickle, freckled (who knows how?)', 'With swift, slow; sweet, sour; adazzle, [dim];', 'He fathers-forth whose beauty is past [change]:', 'Praise him.'],
      ],
      tray: ['plough', 'wings', 'change', 'dappled', 'dim', 'cow'], quiet: ['plough', 'wings', 'dappled', 'cow'], loose: [1, 2, 3, 4, 5, 7, 8, 9],
    },
    joins: [
      { line: 1, name: 'the sky', box: [0, 0, .8, .47], also: [[.93, 0, .07, .56], [0, .47, .36, .1]], say: 'Blue and white and green, all in one sky.' },
      { line: 3, name: 'the red poppies', box: [.605, .895, .11, .05], also: [[.29, .94, .075, .06], [.59, .95, .055, .05], [.935, .795, .065, .045]], say: 'Poppies, red as embers in the grass.' },
      { line: 4, name: 'the fields', box: [0, .72, 1, .17], also: [[.38, .57, .34, .16], [.88, .58, .12, .15], [0, .72, .28, .28]], say: 'Fields in patches, gold beside green.' },
      { line: 8, name: 'the cypresses', box: [.715, .03, .235, .69], say: 'The darkest thing here, against the brightest.' },
    ],
    firstJoin: 0,
    hard: 1,
});
