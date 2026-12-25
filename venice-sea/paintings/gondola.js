window.EVENINGS.push({
    id: 'gondola', music: 'dew', where: 'painting',
    art: { aspect: 2.04255, label: ['The Departure of the Gondola', 'Giovanni Domenico Tiepolo, mid 1760s'], alt: 'A lady in a pink skirt, a black cloak and a three-cornered hat comes down stone steps to a black gondola. Gondoliers wait for her, people watch from behind a railing, and blue and white striped poles stand in the water under a pale blue sky.' },
    pieces: [
      { name: 'A striped pole', src: 'pole', dark: 2, x: 0.43458, y: 0.34468, w: 0.05375, h: 0.30128 },
      { name: 'The iron prow', src: 'prow', dark: 1, x: 0.88333, y: 0.62979, w: 0.06708, h: 0.25957 },
      { name: 'The pine trees', src: 'pines', dark: 1, x: 0.72917, y: 0.0, w: 0.24042, h: 0.29106 },
      { name: 'The gentlemen in blue', src: 'gentlemen', x: 0.68833, y: 0.37447, w: 0.09833, h: 0.3617 },
      { name: 'The boy in the red coat', src: 'redcoat', dark: 2, x: 0.61583, y: 0.46298, w: 0.04625, h: 0.10553 },
      { name: 'The long oar', src: 'oar', x: 0.48292, y: 0.24426, w: 0.04167, h: 0.24851 },
      { name: 'The black hat with the mask', src: 'hat', dark: 1, shelf: 1.3, x: 0.57125, y: 0.41532, w: 0.04333, h: 0.05447 },
    ],
    slots: [3, 1, 6, 2, 0, 5, 4],
    poem: {
      title: 'When through the Piazzetta', by: 'Thomas Moore, 1818',
      verses: [
        ['When through the Piazzetta', 'Night breathes her cool [air],', 'Then, dearest Ninetta,', 'I’ll come to thee there.'],
        ['Beneath thy [mask] shrouded,', 'I’ll know thee afar,', 'As Love knows, though clouded,', 'His own Evening [Star].'],
        ['In garb, then, resembling', 'Some gay [gondolier],', 'I’ll whisper thee, trembling,', '“Our [bark], love, is near:'],
        ['Now, now, while there hover', 'Those clouds o’er the [moon],', '’Twill waft thee safe over', 'Yon silent Lagoon.”'],
      ],
      tray: ['moon', 'bark', 'mask', 'gondolier', 'air', 'Star'], quiet: ['moon', 'mask', 'gondolier', 'Star'], loose: [1, 5, 7, 9, 13, 15],
    },
    joins: [
      { line: 4, name: 'the lady in black and pink', box: [.555, .41, .13, .44], also: [[.5, .44, .05, .2]], say: 'She has pushed her white mask up onto her hat.' },
      { line: 9, name: 'the gondolier', box: [.45, .49, .1, .36], also: [[.08, .42, .115, .46]], say: 'In the song he only borrows the clothes, so he can come near her.' },
      { line: 11, name: 'the gondola', box: [.23, .65, .215, .31], also: [[.875, .62, .075, .28], [.46, .86, .42, .1], [0, .78, .23, .18]], say: 'A bark is a boat, and here it is, waiting at the steps.' },
      { line: 13, name: 'the clouds', box: [.76, .14, .19, .15], also: [[0, 0, .5, .3], [.72, 0, .28, .29]], say: 'No moon yet, but the clouds have come early.' },
    ],
    firstJoin: 2, hard: 3,
  });
