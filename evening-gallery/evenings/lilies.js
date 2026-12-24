window.EVENINGS.push({
    id: 'lilies', music: 'nocturne', where: 'pond',
    art: { aspect: 2342 / 2250, label: ['Water Lilies', 'Claude Monet, 1906'], alt: 'The surface of a pond, seen from close above. Blue and violet water holds the reflection of the sky and of willow leaves. Rafts of green lily leaves float in the distance with pale yellow flowers, and near by there are single leaves and pink and red lilies.' },
    edition: 2,
    pieces: [
      { name: 'The pink lily', src: 'pink', x: 0.58412, y: 0.73778, w: 0.03544, h: 0.05244 },
      { name: 'The raft of yellow flowers', src: 'raft', x: 0.43296, y: 0.20444, w: 0.51452, h: 0.09644 },
      { name: 'The single leaf', src: 'wide', x: 0.42955, y: 0.87822, w: 0.10461, h: 0.05022 },
      { name: 'The trail of three leaves', src: 'trail', shelf: .8, x: 0.655, y: 0.80044, w: 0.24253, h: 0.11156 },
      { name: 'The lily beside two leaves', src: 'pair', x: 0.39496, y: 0.75244, w: 0.11614, h: 0.07289 },
      { name: 'The small red flower', src: 'far', x: 0.0, y: 0.16622, w: 0.06362, h: 0.03644 },
      { name: 'The yellow bud', src: 'bud', dark: 1, x: 0.45303, y: 0.83911, w: 0.02775, h: 0.03689 },
    ],
    slots: [2, 0, 4, 1, 6, 3, 5],
    poem: {
      title: 'Water-lilies', by: 'A. A. Milne, 1924 (shortened)', gap: .5,
      verses: [
        ['Where the water-lilies go', 'To and fro,', 'Rocking in the [ripples] of the water,', 'Lazy on a [leaf] lies the Lake King’s daughter,', 'And the faint winds [shake] her.'],
        ['Then the wind comes [skipping]', 'To the lilies on the water;', 'And the kind winds wake her.'],
        ['With a [laugh] she is slipping', 'Through the lilies on the water.'],
        ['Only the water-lilies go', 'To and fro,', '[Dipping], dipping,', 'To the ripples of the water.'],
      ],
      tray: ['leaf', 'skipping', 'ripples', 'laugh', 'Dipping', 'shake'], quiet: ['leaf', 'ripples', 'laugh', 'shake'], loose: [2, 3, 4, 5, 8, 9, 12],
    },
    joins: [
      { line: 0, name: 'the far lilies', box: [0.431, 0.204, 0.508, 0.091], also: [[0.316, 0.04, 0.512, 0.096], [0.504, 0.342, 0.496, 0.138], [0.0, 0.569, 0.299, 0.231], [0.384, 0.729, 0.406, 0.107], [.78, .54, .22, .11]], say: 'Whole rafts of them, drifting off together.' },
      { line: 2, name: 'the open water', box: [0.111, 0.427, 0.675, 0.258], also: [[0.128, 0.133, 0.367, 0.293]], say: 'The sky is in there too.' },
      { line: 3, name: 'the lily leaves', box: [0.12, 0.827, 0.717, 0.169], also: [[0.205, 0.68, 0.555, 0.156], [0.0, 0.569, 0.299, 0.231], [.78, .54, .22, .11], [0.431, 0.204, 0.508, 0.091], [0.504, 0.342, 0.496, 0.138]], say: 'Any one of these would make a bed.' },
      { line: 9, name: 'the pink lilies', box: [0.384, 0.729, 0.406, 0.107], also: [[0.431, 0.204, 0.508, 0.091], [0.316, 0.04, 0.512, 0.096], [0.504, 0.342, 0.496, 0.138], [0.0, 0.569, 0.299, 0.231], [.78, .54, .22, .11]], say: 'Somebody has just slipped past these.' },
    ],
    hard: 0,
    firstJoin: 2,
  });
