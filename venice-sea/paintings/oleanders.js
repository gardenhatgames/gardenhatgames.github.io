'use strict';
window.EVENINGS.push({
  id: 'oleanders', music: 'dew', where: 'oleanders',
  art: { aspect: 1.22387, label: ['Oleanders', 'Vincent van Gogh, 1888'], alt: 'A blue jug holds a big bunch of oleanders, with pink and white blossoms and long, pointed green leaves, in front of a bright yellow-green wall. Two yellow books lie beside it on the table.' },
  pieces: [
    { name: 'The yellow books', src: 'books', x: 0.0, y: 0.7129, w: 0.40125, h: 0.25956 },
    { name: 'The big pink spray on the right', src: 'spray', x: 0.775, y: 0.33911, w: 0.17875, h: 0.26517 },
    { name: 'The handle of the jug', src: 'handle', x: 0.45, y: 0.51861, w: 0.09542, h: 0.23763 },
    { name: 'The white flower', src: 'rose', x: 0.35458, y: 0.3233, w: 0.08083, h: 0.08771 },
    { name: 'The red flower at the top', src: 'top', x: 0.43125, y: 0.00816, w: 0.08208, h: 0.0821 },
    { name: 'The long leaf on the left', src: 'leaf', x: 0.10917, y: 0.2667, w: 0.10292, h: 0.12392 },
    { name: 'The salmon pink flower', src: 'salmon', x: 0.50917, y: 0.41764, w: 0.08333, h: 0.10148 },
  ],
  slots: [1, 0, 2, 4, 3, 6, 5],
  poem: {
    title: 'Know’st Thou the Land', by: 'Samuel Taylor Coleridge, after Goethe',
    verses: [
      ['Know’st thou the land', 'where the pale [citrons] grow,', 'The [golden] fruits', 'in darker [foliage] glow?', 'Soft blows the [wind]', 'that breathes from that blue sky!'],
      ['Still stands the myrtle', 'and the [laurel] high!', 'Know’st thou it well,', 'that land, beloved [Friend]?', 'Thither with thee,', 'O, thither would I wend!'],
    ],
    tray: ['wind', 'golden', 'laurel', 'citrons', 'Friend', 'foliage'], quiet: ['wind', 'golden', 'laurel', 'Friend'], loose: [1, 3, 4, 5, 6, 7, 9],
  },
  joins: [
    { line: 1, name: 'the pale blossoms', box: [.09, .39, .28, .27], also: [[.2, .12, .29, .26], [.53, .19, .19, .25], [.77, .33, .19, .28], [.35, .31, .1, .11]], say: 'Pale blossoms, as soft as lemon flowers.' },
    { line: 2, name: 'the yellow books', box: [0, .7, .41, .28], say: 'No fruit here, but two books as golden as oranges.' },
    { line: 3, name: 'the dark leaves', box: [.72, .18, .26, .25], also: [[.33, .1, .23, .5], [.1, .13, .24, .27], [.36, .4, .4, .27]], say: 'The leaves are dark, so everything else shines.' },
    { line: 7, name: 'the flowers at the very top', box: [.42, 0, .28, .17], say: 'In French, oleander is called rose laurel. Here it reaches the top.' },
  ],
  firstJoin: 1, hard: 2,
});
