window.EVENINGS.push({
    id: 'turner', music: 'dew', where: 'harbor',
    art: { aspect: 1.34656, label: ['Venice, from the Porch of Madonna della Salute', 'J. M. W. Turner, about 1835'], alt: 'The Grand Canal in Venice on a bright day. Pale houses stand on the left and a white church with columns on the right. Between them lie fishing boats with red masts and flags, and two black gondolas on the shining water.' },
    pieces: [
      { name: 'The tall bell tower', src: 'tower', x: 0.18368, y: 0.3905, w: 0.02842, h: 0.1949 },
      { name: 'The two black gondolas', src: 'gondolas', dark: 1, x: 0.60316, y: 0.70092, w: 0.18842, h: 0.10773 },
      { name: 'The raft with its baskets', src: 'barge', dark: 1, x: 0.13632, y: 0.7236, w: 0.11895, h: 0.073 },
      { name: 'The green flag', src: 'flag', x: 0.42053, y: 0.43303, w: 0.04105, h: 0.09639 },
      { name: 'The little rowing boat', src: 'redboat', dark: 1, x: 0.70053, y: 0.67612, w: 0.08526, h: 0.04961 },
      { name: 'The yellow awning', src: 'parasol', shelf: 1.3, x: 0.96368, y: 0.68249, w: 0.03579, h: 0.08717 },
      { name: 'The small white tower', src: 'turret', x: 0.65895, y: 0.53863, w: 0.03105, h: 0.08079 },
    ],
    slots: [2, 0, 4, 1, 5, 3, 6],
    poem: {
      title: 'Among the Euganean Hills', by: 'Percy Bysshe Shelley, 1819 (from a longer poem)',
      verses: [
        ['Underneath Day’s [azure] eyes', 'Ocean’s nursling, [Venice] lies,', 'A peopled labyrinth of [walls],', 'Amphitrite’s destined halls,', 'Which her hoary sire now paves', 'With his blue and beaming [waves].'],
        ['Lo! the [sun] upsprings behind,', 'Broad, red, radiant, half-reclined', 'On the level quivering line', 'Of the waters crystalline;', 'And before that chasm of light,', 'As within a furnace bright,', 'Column, [tower], and dome, and spire,', 'Shine like obelisks of fire,', 'Pointing with inconstant motion', 'From the altar of dark ocean', 'To the sapphire-tinted skies;'],
      ],
      tray: ['waves', 'azure', 'tower', 'walls', 'sun', 'Venice'], quiet: ['waves', 'tower', 'sun', 'Venice'], loose: [1, 5, 8, 11, 13, 16],
    },
    joins: [
      { line: 0, name: 'the sky', box: [0, 0, .85, .36], also: [[.45, .36, .4, .15], [.2, .36, .2, .15]], say: 'Azure is the blue of a clear sky.' },
      { line: 2, name: 'the houses', box: [0, .43, .18, .26], also: [[.18, .53, .13, .16], [.78, .52, .11, .15]], say: 'So many walls, and people behind every window.' },
      { line: 5, name: 'the water', box: [.2, .78, .78, .21], also: [[.5, .67, .1, .11], [0, .7, .24, .29]], say: 'In Venice the sea does the paving.' },
      { line: 12, name: 'the church with its columns', box: [.87, .33, .13, .35], also: [[.175, .385, .045, .2], [.655, .535, .04, .085]], say: 'Columns here, and the great bell tower across the water.' },
    ],
    firstJoin: 2, hard: 1,
  });
