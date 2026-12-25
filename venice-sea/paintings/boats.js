window.EVENINGS.push({
    id: 'boats', music: 'jatte', where: 'beach',
    art: { aspect: 2000 / 1611, label: ['Fishing Boats on the Beach at Saintes-Maries', 'Vincent van Gogh, 1888'], alt: 'Four painted fishing boats, red, green and blue, rest on a sandy beach with their long poles crossed against a pale, windy sky. Out on the blue sea more boats sail by with white sails, and small waves break on the shore.' },
    pieces: [
      { name: 'The boats with white sails', src: 'sails', x: 0.6385, y: 0.29485, w: 0.1475, h: 0.24953 },
      { name: 'The red boat', src: 'redboat', x: 0.047, y: 0.59714, w: 0.437, h: 0.23526 },
      { name: 'The box with Vincent’s name', src: 'box', x: 0.462, y: 0.93544, w: 0.132, h: 0.06456 },
      { name: 'The sea gull', src: 'gull', x: 0.152, y: 0.32154, w: 0.046, h: 0.06704 },
      { name: 'The boxes in the sand', src: 'leftbox', x: 0.0, y: 0.7157, w: 0.0915, h: 0.06207 },
      { name: 'The two far sails', src: 'far', x: 0.8005, y: 0.43389, w: 0.094, h: 0.08442 },
      { name: 'The anchor', src: 'anchor', dark: 1, x: 0.0, y: 0.55493, w: 0.042, h: 0.0329 },
    ],
    slots: [1, 0, 3, 2, 4],
    poem: {
      title: 'The Owl and the Pussy-Cat', by: 'Edward Lear, first verse',
      verses: [
        ['The Owl and the Pussy-Cat went to [sea]', 'In a beautiful pea-green [boat]:', 'They took some [honey], and plenty of money', 'Wrapped up in a five-pound note.'],
        ['The Owl looked up to the [stars] above,', 'And sang to a small [guitar],', '“O lovely Pussy, O Pussy, my [love],', 'What a beautiful Pussy you are,', 'You are,', 'You are!', 'What a beautiful Pussy you are!”'],
      ],
      tray: ['stars', 'boat', 'love', 'honey', 'sea', 'guitar'], quiet: ['stars', 'boat', 'honey', 'guitar'], loose: [1, 2, 3, 5, 6, 7],
    },
    joins: [
      { line: 0, name: 'the open sea', box: [.6, .28, .4, .28], say: 'These have gone to sea already, with every sail full.' },
      { line: 1, name: 'the green boat', box: [.125, .555, .33, .125], say: 'Here it is, green as peas, waiting on the sand.' },
      { line: 2, name: 'the box with Vincent’s name', box: [.45, .92, .16, .08], say: 'There may be honey in it, though the box only says Vincent.' },
      { line: 4, name: 'the wide sky', box: [.1, 0, .85, .2], say: 'It is still day here, and the stars are yet to come.' },
    ],
    hard: 3,
    firstJoin: 1,
  });
