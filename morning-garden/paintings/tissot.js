window.EVENINGS.push({
    id: 'tissot', music: 'jatte', where: 'garden',
    art: { aspect: 2000 / 2675, label: ['Spring Morning', 'James Tissot, about 1875'], alt: 'A young woman in a grey striped dress and a white hat stands on a bright lawn, shading her eyes with one hand and holding a yellow parasol. In front of her grow reeds, a plant with huge green leaves and a dark pond. Behind her are red flowers, dark trees and the corner of a brick house.' },
    pieces: [
      { name: 'The yellow parasol', src: 'parasol', x: 0.225, y: 0.05869, w: 0.282, h: 0.18654 },
      { name: 'The blue bow on her hat', src: 'ribbon', x: 0.444, y: 0.08822, w: 0.0265, h: 0.04449 },
      { name: 'The red flowers in the urn', src: 'urn', x: 0.8175, y: 0.19215, w: 0.0715, h: 0.09458 },
      { name: 'The leaf with a silver edge', src: 'leaf', x: 0.697, y: 0.42617, w: 0.1515, h: 0.07402 },
      { name: 'The tall pale flower', src: 'spike', x: 0.5595, y: 0.13981, w: 0.157, h: 0.20374 },
      { name: 'The lily leaves on the pond', src: 'lily', dark: 1, x: 0.5815, y: 0.78766, w: 0.106, h: 0.06542 },
      { name: 'The black ribbon at her neck', src: 'choker', dark: 1, x: 0.3785, y: 0.17682, w: 0.0495, h: 0.01944 },
    ],
    slots: [2, 0, 4, 1, 3],
    poem: {
      title: 'The year’s at the spring', by: 'Robert Browning, 1841',
      verses: [
        ['The year’s at the [spring]', 'And day’s at the [morn]:', 'Morning’s at [seven];', 'The hillside’s dew-pearled;'],
        ['The [lark’s] on the wing;', 'The [snail’s] on the thorn:', 'God’s in His [heaven]—', 'All’s right with the world!'],
      ],
      tray: ['snail’s', 'morn', 'heaven', 'spring', 'lark’s', 'seven'], quiet: ['snail’s', 'morn', 'spring', 'lark’s'], loose: [0, 1, 2, 3, 6, 7],
    },
    joins: [
      { line: 0, name: 'the bed of red flowers', box: [0, .325, .345, .09], also: [[.81, .19, .085, .1], [.17, .285, .115, .045], [.685, .245, .06, .035]], say: 'A whole bank of red. The year is at the spring.' },
      { line: 1, name: 'her hand over her eyes', box: [.375, .115, .13, .06], also: [[.36, .08, .15, .11], [.225, .058, .285, .187]], say: 'She shades her eyes. The morning sun must be low.' },
      { line: 3, name: 'the great leaves by the water', box: [.31, .46, .66, .25], also: [[.54, .33, .31, .17], [0, .4, .3, .3]], say: 'Leaves like these hold the dew the longest.' },
      { line: 7, name: 'her face', box: [.372, .125, .08, .07], also: [[.27, .08, .3, .52]], say: 'By the look on her face, she would agree.' },
    ],
    hard: 1,
    firstJoin: 0,
  });
