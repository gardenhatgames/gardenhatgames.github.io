window.EVENINGS.push({
    id: 'beach', music: 'harvest', where: 'beach',
    art: { aspect: 2000 / 1472, label: ['The Beach at Sainte-Adresse', 'Claude Monet, 1867'], alt: 'A pale pebble beach curves round a green sea under a wide gray sky. Fishing boats are drawn up on the stones, one of them bright blue. Three fishermen stand talking, a couple sit by the water with a telescope, and boats with brown sails go by.' },
    pieces: [
      { name: 'The blue boat', src: 'blueboat', x: 0.5145, y: 0.7269, w: 0.249, h: 0.11141 },
      { name: 'The boat with brown sails', src: 'sails', dark: 1, x: 0.6405, y: 0.57745, w: 0.124, h: 0.12908 },
      { name: 'The fisherman', src: 'man', dark: 1, x: 0.2335, y: 0.67799, w: 0.049, h: 0.14606 },
      { name: 'The couple with the telescope', src: 'couple', x: 0.3795, y: 0.66644, w: 0.0435, h: 0.06386 },
      { name: 'The house on the hill', src: 'house', x: 0.0, y: 0.4341, w: 0.0465, h: 0.07473 },
      { name: 'The basket', src: 'basket', x: 0.2445, y: 0.85054, w: 0.0435, h: 0.06386 },
      { name: 'The church steeple', src: 'spire', dark: 1, x: 0.2405, y: 0.4966, w: 0.0165, h: 0.06386 },
    ],
    slots: [1, 0, 3, 2, 4],
    poem: {
      title: 'Where Go the Boats?', by: 'Robert Louis Stevenson',
      verses: [
        ['Dark brown is the [river],', 'Golden is the sand.', 'It flows along for ever,', 'With [trees] on either hand.'],
        ['Green leaves a-floating,', 'Castles of the [foam],', 'Boats of mine a-boating—', 'Where will all come home?'],
        ['On goes the river', 'And out past the [mill],', 'Away down the valley,', 'Away down the hill.'],
        ['Away down the river,', 'A hundred [miles] or more,', 'Other little [children]', 'Shall bring my boats ashore.'],
      ],
      tray: ['foam', 'children', 'river', 'mill', 'trees', 'miles'], quiet: ['foam', 'children', 'river', 'mill'], loose: [1, 3, 4, 6, 7, 11, 13, 15],
    },
    joins: [
      { line: 1, name: 'the beach', box: [.27, .84, .68, .16], say: 'It is more silver than gold here, but it curves all along the bay.' },
      { line: 6, name: 'the sailing boats', box: [.485, .555, .275, .14], say: 'Three of them out together, with the wind behind them.' },
      { line: 11, name: 'the green hill', box: [0, .43, .42, .19], say: 'It runs down past the houses, all the way to the sea.' },
      { line: 15, name: 'the boats on the stones', box: [.45, .68, .32, .155], say: 'Someone has brought these in and pulled them up to dry.' },
    ],
    hard: 0,
    firstJoin: 3,
  });
