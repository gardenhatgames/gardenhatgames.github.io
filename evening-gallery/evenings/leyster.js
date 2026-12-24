window.EVENINGS.push({
    id: 'leyster', music: 'chanson', where: 'room',
    art: { aspect: 2000 / 2335, label: ['Boy Playing the Flute', 'Judith Leyster, early 1630s'], alt: 'A boy in a big red cap and a white fur collar sits sideways on an old chair, playing a long dark flute and looking up into the light. On the grey wall behind him hang a violin with its bow and a wooden recorder.' },
    pieces: [
      { name: 'The wooden recorder', src: 'recorder', x: 0.855, y: 0.11392, w: 0.0905, h: 0.38929 },
      { name: 'The violin’s bow', src: 'bow', dark: 1, x: 0.6295, y: 0.10707, w: 0.227, h: 0.4531 },
      { name: 'The knob of the chair', src: 'knob', x: 0, y: 0.60685, w: 0.07, h: 0.05525 },
      { name: 'The lower rail of the chair', src: 'rail', dark: 1, x: 0.0725, y: 0.80171, w: 0.135, h: 0.14775 },
      { name: 'Two of the violin’s pegs', src: 'pegs', dark: 1, x: 0.683, y: 0.08137, w: 0.033, h: 0.05653 },
      { name: 'The upper rail of the chair', src: 'rail2', dark: 1, x: 0.064, y: 0.66852, w: 0.1005, h: 0.07238 },
      { name: 'The curl cut in the violin', src: 'curl', dark: 1, x: 0.6605, y: 0.38158, w: 0.055, h: 0.09422 },
    ],
    slots: [2, 0, 4, 1, 3],
    poem: {
      title: 'Introduction', by: 'William Blake, 1789',
      verses: [
        ['Piping down the [valleys] wild,', 'Piping songs of pleasant glee,', 'On a [cloud] I saw a child,', 'And he laughing said to me:'],
        ['‘Pipe a song about a [Lamb]!’', 'So I piped with [merry] cheer.', '‘Piper, pipe that song again.’', 'So I piped: he wept to hear.'],
        ['‘Drop thy pipe, thy happy pipe;', 'Sing thy songs of happy cheer!’', 'So I [sung] the same again,', 'While he wept with [joy] to hear.'],
      ],
      tray: ['joy', 'cloud', 'merry', 'Lamb', 'sung', 'valleys'], quiet: ['joy', 'cloud', 'Lamb', 'valleys'], loose: [1, 2, 3, 6, 7, 9, 10],
    },
    joins: [
      { line: 0, name: 'the flute', box: [.226, .4, .524, .195], also: [[.85, .11, .075, .37]], say: 'A pipe, and a song already on its way.' },
      { line: 3, name: 'the boy’s face', box: [.25, .285, .215, .195], say: 'He looks up, as if someone has just spoken.' },
      { line: 6, name: 'the boy’s hands', box: [.49, .47, .205, .19], also: [[.226, .4, .524, .195], [.24, .28, .24, .2]], say: 'His fingers are ready to begin again.' },
      { line: 8, name: 'the recorder on the wall', box: [.85, .11, .075, .37], also: [[.226, .4, .524, .195]], say: 'One pipe is resting on its nail.' },
    ],
    hard: 1,
    firstJoin: 0,
  });
