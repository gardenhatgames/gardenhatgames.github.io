window.EVENINGS.push({
    id: 'mezzetin', music: 'chanson', where: 'garden',
    art: { aspect: 2000 / 2553, label: ['Mezzetin', 'Antoine Watteau, about 1718 to 1720'], alt: 'A man in a striped costume, a red cap and a red cape sits on a stone bench in a shady garden. He plays a guitar and looks up, singing. Behind him stands the statue of a woman, turned away.' },
    pieces: [
      { name: 'The guitar', src: 'guitar', x: 0.2745, y: 0.4998, w: 0.473, h: 0.13043 },
      { name: 'The white ruff', src: 'ruff', x: 0.498, y: 0.387, w: 0.1455, h: 0.09127 },
      { name: 'The statue in the garden', src: 'statue', dark: 1, x: 0.2315, y: 0.30552, w: 0.0975, h: 0.16882 },
      { name: 'The cloud', src: 'cloud', x: 0.1325, y: 0.05758, w: 0.139, h: 0.08774 },
      { name: 'The ruffle at his wrist', src: 'cuff', x: 0.5935, y: 0.56874, w: 0.0925, h: 0.05601 },
      { name: 'The red rose on his shoe', src: 'rose', x: 0.457, y: 0.91579, w: 0.045, h: 0.03447 },
      { name: 'The yellow leaves', src: 'leaves', x: 0.1155, y: 0.87701, w: 0.06, h: 0.07246 },
    ],
    slots: [1, 0, 3, 2, 4],
    poem: {
      title: 'O Mistress mine', by: 'William Shakespeare, from Twelfth Night',
      verses: [
        ['O Mistress mine, where are you [roaming]?', 'O, stay and hear! your true-love’s coming', 'That can [sing] both high and low;', 'Trip no further, pretty sweeting,', 'Journeys end in lovers’ [meeting]—', 'Every wise man’s son doth know.'],
        ['What is love? ’tis not hereafter;', 'Present mirth hath present [laughter];', 'What’s to come is still unsure:', 'In delay there lies no [plenty],—', 'Then come kiss me, Sweet-and-twenty,', 'Youth’s a stuff will not [endure].'],
      ],
      tray: ['laughter', 'sing', 'endure', 'roaming', 'meeting', 'plenty'], quiet: ['laughter', 'sing', 'endure', 'meeting'], loose: [1, 2, 4, 5, 7, 8, 9, 11],
    },
    joins: [
      { line: 1, name: 'the guitar', box: [.27, .485, .48, .15], say: 'He has brought his guitar, and only asks her to listen.' },
      { line: 2, name: 'the singer’s face', box: [.5, .31, .2, .13], say: 'He looks up, his lips just open on a note.' },
      { line: 3, name: 'the statue', box: [.22, .295, .12, .22], say: 'She has her back to him, and does not turn round.' },
      { line: 11, name: 'the yellow leaves', box: [0, .565, .19, .4], say: 'Some of the leaves have turned already.' },
    ],
    hard: 3,
    firstJoin: 0,
  });
