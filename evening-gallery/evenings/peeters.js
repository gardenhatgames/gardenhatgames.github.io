window.EVENINGS.push({
    id: 'peeters', music: 'chanson', where: 'bouquet',
    art: { aspect: 0.70838, label: ['A Bouquet of Flowers', 'Clara Peeters, about 1612'], alt: 'A tall bunch of flowers in a green glass against a dark wall: pink roses, a white narcissus, orange marigolds, blue and red blossoms and tulips. On the table lie a white rose, a few petals and small flowers, and a butterfly rests on a stem.' },
    pieces: [
      { name: 'The red flower', src: 'anemone', x: 0.28722, y: 0.07674, w: 0.16778, h: 0.10626 },
      { name: 'The striped tulip', src: 'tulip', x: 0.75, y: 0.14089, w: 0.11111, h: 0.06415 },
      { name: 'The white rose', src: 'rose', x: 0.12444, y: 0.85085, w: 0.15833, h: 0.08697 },
      { name: 'The yellow daffodil', src: 'daffodil', x: 0.05778, y: 0.2381, w: 0.12556, h: 0.08068 },
      { name: 'The blue iris', src: 'iris', x: 0.78333, y: 0.3782, w: 0.16111, h: 0.11098 },
      { name: 'The butterfly', src: 'butterfly', dark: 1, x: 0.29833, y: 0.78591, w: 0.08778, h: 0.07517 },
      { name: 'The cornflower', src: 'cornflower', dark: 1, x: 0.18222, y: 0.15033, w: 0.09278, h: 0.05116 },
    ],
    slots: [3, 0, 2, 4, 1],
    poem: {
      title: 'What is pink?', by: 'Christina Rossetti',
      verses: [['What is pink? a rose is pink', 'By the fountain’s [brink].', 'What is red? a poppy’s red', 'In its barley [bed].', 'What is blue? the sky is blue', 'Where the clouds float thro’.', 'What is white? a [swan] is white', 'Sailing in the light.', 'What is yellow? [pears] are yellow,', 'Rich and ripe and mellow.', 'What is green? the [grass] is green,', 'With small flowers between.', 'What is violet? clouds are violet', 'In the summer [twilight].', 'What is orange? why, an orange,', 'Just an orange!']],
      tray: ['pears', 'twilight', 'brink', 'swan', 'bed', 'grass'], quiet: ['pears', 'brink', 'swan', 'grass'], loose: [1, 3, 5, 7, 9, 11, 13],
    },
    joins: [
      { line: 0, name: 'the pink rose', box: [.305, .31, .21, .145], also: [[.285, .478, .195, .13], [.105, .445, .13, .13], [.395, .226, .065, .045]], say: 'There, the biggest rose of all.' },
      { line: 2, name: 'the red flower', box: [.285, .075, .17, .108], also: [[.035, .655, .105, .06], [.745, .355, .12, .063], [.735, .885, .11, .06], [.79, .7, .11, .075], [.75, .14, .112, .066]], say: 'Not quite a poppy, but every bit as red.' },
      { line: 6, name: 'the white narcissus', box: [.46, .352, .17, .11], also: [[.124, .85, .158, .09], [.205, .37, .13, .115]], say: 'White as a swan, right in the middle.' },
      { line: 14, name: 'the orange marigold', box: [.505, .503, .12, .058], also: [[.655, .447, .078, .068], [.677, .38, .04, .03]], say: 'An orange flower, as round as the fruit.' },
    ],
    firstJoin: 1, hard: 2,
  });
