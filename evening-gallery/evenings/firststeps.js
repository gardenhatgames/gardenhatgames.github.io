window.EVENINGS.push({
    id: 'firststeps', music: 'berceuse', where: 'garden',
    art: { aspect: 1.26717, label: ['First Steps, after Millet', 'Vincent van Gogh, 1890'], alt: 'A green garden in spring beside a thatched cottage. A mother holds up a small child who is taking first steps, and the father kneels with his arms wide open. Around them are a wheelbarrow, a spade, a blossoming tree, washing on the fence and a wooden gate.' },
    pieces: [
      { name: 'The wheelbarrow', src: 'barrow', x: 0.0, y: 0.41394, w: 0.18417, h: 0.3849 },
      { name: 'The spade', src: 'spade', x: 0.24083, y: 0.86114, w: 0.35833, h: 0.05174 },
      { name: 'The garden gate', src: 'gate', x: 0.85625, y: 0.3548, w: 0.14083, h: 0.32418 },
      { name: 'The white washing', src: 'washing', x: 0.36708, y: 0.3717, w: 0.15208, h: 0.1151 },
      { name: 'The orange flowers', src: 'flowers', x: 0.58083, y: 0.57709, w: 0.08542, h: 0.09398 },
      { name: 'The cabbage', src: 'cabbage', x: 0.48375, y: 0.94826, w: 0.05583, h: 0.0528 },
      { name: 'The little window', src: 'window', x: 0.33875, y: 0.26294, w: 0.05958, h: 0.10348 },
    ],
    slots: [3, 0, 4, 2, 1],
    poem: {
      title: 'Baby', by: 'George MacDonald, seven of the couplets', gap: .3,
      verses: [['Where did you come from, baby dear?', 'Out of the [everywhere] into here.'], ['Where did you get your eyes so [blue]?', 'Out of the sky as I came through.'], ['Whence that three-cornered [smile] of bliss?', 'Three angels gave me at once a [kiss].'], ['Where did you get those arms and hands?', 'Love made itself into hooks and [bands].'], ['Feet, whence did you come, you darling things?', 'From the same box as the cherubs’ [wings].'], ['How did they all just come to be you?', 'God thought about me, and so I grew.'], ['But how did you come to us, you dear?', 'God thought about you, and so I am here.']],
      tray: ['kiss', 'everywhere', 'bands', 'blue', 'smile', 'wings'], quiet: ['kiss', 'everywhere', 'blue', 'wings'], loose: [3, 5, 7, 9, 11, 13],
    },
    joins: [
      { line: 3, name: 'the sky', box: [.81, 0, .19, .11], also: [[0, 0, .25, .24]], say: 'There, the blue above the rooftops.' },
      { line: 6, name: 'the child’s arms', box: [.655, .535, .11, .09], also: [[.29, .525, .21, .17]], say: 'Stretched out as far as they will go.' },
      { line: 8, name: 'the child’s feet', box: [.683, .685, .09, .055], also: [[.18, .755, .18, .11]], say: 'Two small feet, on their very first steps.' },
      { line: 12, name: 'the father', box: [.18, .525, .325, .33], also: [[.675, .385, .145, .355]], say: 'Straight into two open arms.' },
    ],
    firstJoin: 0, hard: 1,
  });
