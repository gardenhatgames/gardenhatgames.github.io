window.EVENINGS.push({
    id: 'rainy', music: 'nocturne', where: 'street',
    art: { aspect: 1.31941, label: ['Paris Street; Rainy Day', 'Gustave Caillebotte, 1877'], alt: 'A wide wet street in Paris on a grey day. A man and a woman walk towards us under one big umbrella. Behind them people cross the shining cobblestones under umbrellas, past a green street lamp and tall pale houses.' },
    pieces: [
      { name: 'The man crossing the street', src: 'man', x: 0.33708, y: 0.38922, w: 0.15625, h: 0.3414 },
      { name: 'The street lamp', src: 'lamp', x: 0.46958, y: 0.0, w: 0.0875, h: 0.31611 },
      { name: 'The two under one umbrella', src: 'pair', x: 0.23417, y: 0.39307, w: 0.06792, h: 0.14953 },
      { name: 'The red wheels', src: 'wheels', x: 0.08167, y: 0.47444, w: 0.0775, h: 0.07477 },
      { name: 'The chimney', src: 'chimney', x: 0.27917, y: 0.04838, w: 0.06208, h: 0.05827 },
      { name: 'The two women far off', src: 'women', x: 0.52083, y: 0.41396, w: 0.0425, h: 0.08356 },
      { name: 'The umbrella’s handle', src: 'stick', dark: 1, x: 0.91375, y: 0.28972, w: 0.06458, h: 0.2166 },
    ],
    slots: [1, 2, 0, 4, 3],
    poem: {
      title: 'An April Rain Song', by: 'Langston Hughes',
      verses: [['Let the rain kiss you.', 'Let the rain beat upon your [head]', 'With silver liquid [drops].', 'Let the rain sing you a [lullaby]', 'With its [pitty-pat].', 'The rain makes still pools on the sidewalk.', 'The rain makes running pools in the [gutter].', 'The rain plays a little sleep tune', 'On our [roof] at night,', 'And I love the rain.']],
      tray: ['gutter', 'lullaby', 'head', 'roof', 'pitty-pat', 'drops'], quiet: ['gutter', 'lullaby', 'roof', 'drops'], loose: [1, 3, 4, 6, 7, 8, 9],
    },
    joins: [
      { line: 1, name: 'the big umbrella', box: [.468, .222, .39, .2], also: [[.733, .172, .267, .19], [.35, .38, .15, .15], [0, .40, .14, .2], [.22, .38, .09, .18]], say: 'Not a drop on their heads, under one as wide as this.' },
      { line: 5, name: 'the wet sidewalk', box: [.41, .73, .3, .27], also: [[.655, .66, .09, .34]], say: 'The stones shine like still water.' },
      { line: 6, name: 'the cobblestones', box: [0, .62, .46, .38], say: 'Rain in every gap between the stones.' },
      { line: 8, name: 'the long roofs', box: [.1, .045, .37, .3], also: [[0, 0, .09, .27], [.515, .18, .08, .12], [.69, 0, .13, .22]], say: 'So many roofs for the rain to play on.' },
    ],
    firstJoin: 3, hard: 1,
  });
