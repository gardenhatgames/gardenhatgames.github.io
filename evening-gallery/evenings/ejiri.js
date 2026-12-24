window.EVENINGS.push({
    id: 'ejiri', music: 'harvest', where: 'field',
    art: { aspect: 1.4733, label: ['Ejiri in Suruga Province', 'Katsushika Hokusai, about 1830'], alt: 'A Japanese print of a windy day. Travellers on a winding path between green rice fields hold on to their hats. One hat and many sheets of paper fly away across a pale sky, two thin trees bend, and Mount Fuji is one fine line behind them.' },
    pieces: [
      { name: 'The flying hat', src: 'hat', x: 0.86458, y: 0.28238, w: 0.0525, h: 0.06507 },
      { name: 'The man holding his hat', src: 'man', x: 0.71375, y: 0.58011, w: 0.10542, h: 0.20074 },
      { name: 'The blue hill', src: 'hill', dark: 1, x: 0.53208, y: 0.40823, w: 0.16417, h: 0.06323 },
      { name: 'The little red shrine', src: 'shrine', x: 0.54292, y: 0.5709, w: 0.04917, h: 0.08778 },
      { name: 'The writing in the frame', src: 'frame', x: 0.04, y: 0.0399, w: 0.04625, h: 0.2302 },
      { name: 'The walker far away', src: 'walker', dark: 1, x: 0.13042, y: 0.56845, w: 0.03708, h: 0.07551 },
      { name: 'The highest sheet of paper', src: 'sheet', x: 0.78958, y: 0.20196, w: 0.05, h: 0.03683 },
    ],
    slots: [1, 3, 0, 4, 2],
    poem: {
      title: 'Who Has Seen the Wind?', by: 'Christina Rossetti',
      verses: [
        ['Who has seen the wind?', 'Neither I nor [you]:', 'But when the leaves hang [trembling]', 'The wind is passing [thro’].'],
        ['Who has [seen] the wind?', 'Neither you nor I:', 'But when the trees bow down their [heads]', 'The wind is passing [by].'],
      ],
      tray: ['heads', 'seen', 'thro’', 'trembling', 'by', 'you'], quiet: ['heads', 'seen', 'trembling', 'by'], loose: [1, 3, 5, 6, 7],
    },
    joins: [
      { line: 1, name: 'the woman with the scarf', box: [.105, .708, .15, .262], also: [[.71, .56, .13, .24], [.33, .68, .28, .3]], say: 'She can’t see it either, with a scarf across her face.' },
      { line: 2, name: 'the leaves', box: [.29, 0, .325, .25], also: [[.57, .02, .33, .34]], say: 'The leaves, holding on for now.' },
      { line: 6, name: 'the two bent trees', box: [.19, .25, .23, .71], also: [[.29, 0, .325, .25]], say: 'Two thin trees, bowing the same way.' },
      { line: 7, name: 'the flying hat', box: [.86, .28, .06, .068], also: [[.59, .2, .28, .26], [.44, .45, .2, .2], [.17, .53, .22, .25]], say: 'And there goes somebody’s hat.' },
    ],
    firstJoin: 2,
    hard: 0,
});
