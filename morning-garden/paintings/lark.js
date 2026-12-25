window.EVENINGS.push({
    id: 'lark', music: 'dew', where: 'field',
    art: { aspect: 0.7689, label: ['The Song of the Lark', 'Jules Breton, 1884'], alt: 'A barefoot young woman stands on a path through a field at sunrise, with a sickle in her hand. She lifts her face to listen. Behind her a red sun comes up over dark trees and two haystacks, and a small bird flies high in the golden sky.' },
    pieces: [
      { name: 'The rising sun', src: 'sun', x: 0.31444, y: 0.30243, w: 0.07667, h: 0.03076 },
      { name: 'The sickle', src: 'sickle', dark: 1, x: 0.23722, y: 0.522, w: 0.13389, h: 0.07176 },
      { name: 'The blue apron', src: 'apron', dark: 1, x: 0.43111, y: 0.40752, w: 0.22944, h: 0.15592 },
      { name: 'The two haystacks', src: 'stacks', dark: 1, x: 0.00722, y: 0.29432, w: 0.15222, h: 0.07176 },
      { name: 'The headscarf', src: 'scarf', dark: 1, x: 0.55833, y: 0.14054, w: 0.14278, h: 0.12687 },
      { name: 'The house among the trees', src: 'house', dark: 1, x: 0.21056, y: 0.30115, w: 0.08833, h: 0.04998 },
      { name: 'The lark', src: 'lark', shelf: 1.7, x: 0.23889, y: 0.05425, w: 0.02278, h: 0.00683 },
    ],
    slots: [1, 4, 0, 2, 5, 3, 6],
    poem: {
      title: 'Hark, Hark! the Lark', by: 'William Shakespeare, from Cymbeline',
      verses: [
        ['Hark, hark! the lark at heaven’s [gate] sings,', 'And Phoebus ’gins arise,', 'His [steeds] to water at those springs', 'On chaliced [flowers] that lies;', 'And winking Mary-buds [begin]', 'To ope their [golden] eyes:', 'With every thing that pretty is,', 'My lady [sweet], arise:', 'Arise, arise.'],
      ],
      tray: ['golden', 'gate', 'sweet', 'steeds', 'begin', 'flowers'], quiet: ['golden', 'gate', 'sweet', 'flowers'], loose: [1, 3, 4, 5, 6, 7],
    },
    joins: [
      { line: 0, name: 'the sky', box: [0, 0, .5, .27], also: [[.5, 0, .5, .14], [.7, .14, .3, .16], [.525, .14, .13, .115]], say: 'A small bird is up there. She has stopped to hear it.' },
      { line: 1, name: 'the red sun', box: [.29, .285, .13, .06], also: [[.2, .22, .3, .13]], say: 'Phoebus is the sun, and there he is.' },
      { line: 4, name: 'the field', box: [0, .42, .42, .58], also: [[.7, .4, .3, .6], [0, .345, .47, .075], [.42, .8, .28, .2]], say: 'Mary-buds are marigolds. Small green things are waking here too.' },
      { line: 7, name: 'the young woman', box: [.43, .27, .29, .53], also: [[.52, .14, .18, .13], [.48, .8, .19, .13]], say: 'She was up before the sun was.' },
    ],
    firstJoin: 1, hard: 2,
  });
