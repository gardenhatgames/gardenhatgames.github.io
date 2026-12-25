window.EVENINGS.push({
    id: 'orchard', music: 'harvest', where: 'garden',
    art: { aspect: 2000 / 2705, label: ['The Flowering Orchard', 'Vincent van Gogh, 1888'], alt: 'Old fruit trees with dark bent branches stand in deep green grass, covered in small pale yellow and green blossoms. A rake and a scythe lean in the nearest tree, and red and white strokes of grass run along the front.' },
    pieces: [
      { name: 'The rake', src: 'rake', x: 0.6975, y: 0.52495, w: 0.2105, h: 0.31608 },
      { name: 'The twig hanging in the sky', src: 'twig', x: 0.8895, y: 0, w: 0.0545, h: 0.12939 },
      { name: 'The small green tree', src: 'tree', x: 0.446, y: 0.47874, w: 0.0795, h: 0.07911 },
      { name: 'The handle of the scythe', src: 'scythe', x: 0.8225, y: 0.56155, w: 0.141, h: 0.07394 },
      { name: 'The white flowers in the grass', src: 'flowers', x: 0.474, y: 0.73124, w: 0.058, h: 0.04288 },
      { name: 'The low broken branch', src: 'branch', dark: 1, x: 0.438, y: 0.42477, w: 0.1925, h: 0.09168 },
      { name: 'The little dark tree', src: 'fork', dark: 1, x: 0.8145, y: 0.48577, w: 0.057, h: 0.06396 },
    ],
    slots: [1, 3, 0, 4, 2],
    poem: {
      title: 'The Green Linnet', by: 'William Wordsworth, first verse',
      verses: [
        ['Beneath these fruit-tree [boughs] that shed', 'Their snow-white [blossoms] on my head,', 'With brightest [sunshine] round me spread', 'Of spring’s unclouded weather,'],
        ['In this sequestered nook how sweet', 'To sit upon my [orchard]-seat!', 'And [birds] and flowers once more to greet,', 'My last year’s [friends] together.'],
      ],
      tray: ['orchard', 'sunshine', 'friends', 'boughs', 'birds', 'blossoms'], quiet: ['orchard', 'sunshine', 'boughs', 'blossoms'], loose: [0, 1, 2, 3, 5, 6, 7],
    },
    joins: [
      { line: 0, name: 'the bent old branches', box: [.17, .22, .82, .38], also: [[0, 0, 1, .6]], say: 'Dark old boughs, and every one of them in flower.' },
      { line: 1, name: 'the pale blossoms', box: [.78, .35, .22, .17], also: [[0, 0, 1, .36], [.3, .36, .2, .14]], say: 'He laid the blossoms on thick, like petals.' },
      { line: 5, name: 'the foot of the big tree', box: [.72, .53, .16, .15], also: [[.17, .55, .1, .09], [.0, .57, .74, .16], [.86, .55, .14, .14]], say: 'Just here, with a trunk to lean on.' },
      { line: 6, name: 'the white flowers in the grass', box: [.47, .725, .07, .06], also: [[.73, .69, .25, .11], [.06, .7, .24, .15], [.26, .6, .44, .14]], say: 'White ones and yellow ones, back again this year.' },
    ],
    hard: 0,
    firstJoin: 3,
  });
