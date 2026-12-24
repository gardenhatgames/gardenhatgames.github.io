window.EVENINGS.push({
    id: 'gypsy', edition: 2, music: 'nocturne', where: 'night',
    art: { aspect: 1.54688, label: ['The Sleeping Gypsy', 'Henri Rousseau, 1897'], alt: 'A desert under a deep blue sky with a full moon and a few stars. A woman in a striped dress lies asleep on the sand with a mandolin and a jar beside her, and a lion stands over her, quite gently. Behind them are still water and pale hills.' },
    pieces: [
      { name: 'The moon', src: 'moon', x: 0.80724, y: 0.03971, w: 0.06902, h: 0.10156 },
      { name: 'The lion', src: 'lion', dark: 1, x: 0.15446, y: 0.2487, w: 0.55345, h: 0.41471 },
      { name: 'The clay jar', src: 'jar', x: 0.92845, y: 0.68164, w: 0.06902, h: 0.2513 },
      { name: 'The striped blanket', src: 'blanket', x: 0.73485, y: 0.60938, w: 0.19865, h: 0.22656 },
      { name: 'The mandolin', src: 'mandolin', x: 0.67845, y: 0.72852, w: 0.25253, h: 0.2181 },
      { name: 'The walking stick', src: 'stick', dark: 1, x: 0.42466, y: 0.7207, w: 0.26684, h: 0.20312 },
      { name: 'The painter’s name', src: 'name', x: 0.88215, y: 0.93685, w: 0.11869, h: 0.06445 },
    ],
    slots: [2, 0, 4, 1, 3],
    poem: {
      title: 'Silver', by: 'Walter de la Mare',
      verses: [['Slowly, silently, now the [moon]', 'Walks the night in her silver shoon;', 'This way, and that, she peers, and sees', 'Silver fruit upon silver [trees];', 'One by one the casements catch', 'Her beams beneath the silvery thatch;', 'Couched in his kennel, like a [log],', 'With paws of silver sleeps the dog;', 'From their shadowy cote the white breasts peep', 'Of doves in a silver-feathered [sleep];', 'A harvest mouse goes scampering by,', 'With silver claws, and silver [eye];', 'And moveless fish in the water gleam,', 'By silver reeds in a silver [stream].']],
      tray: ['stream', 'moon', 'log', 'sleep', 'trees', 'eye'], quiet: ['stream', 'moon', 'sleep', 'trees'], loose: [1, 3, 5, 7, 9, 11, 13],
    },
    joins: [
      { line: 0, name: 'the moon', box: [.79, .02, .1, .14], say: 'Here she is, looking down on everyone.' },
      { line: 7, name: 'the lion', box: [.15, .24, .56, .43], say: 'Not a dog, and not asleep, but very gentle.' },
      { line: 9, name: 'the sleeping woman', box: [.28, .54, .56, .39], also: [[.83, .6, .1, .14]], say: 'Fast asleep, with the moon to watch over her.' },
      { line: 13, name: 'the water', box: [0, .585, .33, .15], also: [[.35, .6, .23, .05], [.92, .6, .08, .045]], say: 'The water, silver from one side to the other.' },
    ],
    firstJoin: 0, hard: 1,
  });
