(function(root){'use strict';const O=root.OUT;if(!O)return;
// ---------- the farms along the north road ----------
O('x.dairy',[
 {name:'Gert Ollivant',hours:[5.3,7.8],look:{style:'short',top:0x4f6f8f,legs:0x3a3f4d,cap:0xd9d0bc,h:1.04},
  at:[[4.4,2,[4.4,0],{k:'cans',pose:'work',stay:40}],[16.8,6,[19,6],{k:'van',pose:'work',via:[[9,4.4]]}]],
  hello:["Morning. Don't lean on the cans, they roll.","I had to pull over last night for the end of the play on the radio. It was the cousin. I'd said the cousin, at supper on Tuesday."],
  again:["Nearly loaded. Well. Half.","And you'd think the cousin would've got rid of the gloves, wouldn't you?"],
  now:{cans:["Full ones go on the left of the van and I drive home leaning to the right. My wife thinks it's how I sit.","You get your knee behind it. Never your back. I say that, and then I use my back."],van:["There's a yard at the creamery with room for four, and there's always a fifth."]},
  self:["We've a bedroom window that won't shut, and I'm up at three, so it's her that gets the good of it.","I know the gates on this road by the noise. That one, down there, that's a goose."],
  bye:["Right. Cabbages next.","Go careful, there's one coming with no lights on, it's my brother."]}]);
O('x.cabbage',[
 {who:'A woman bent over the rows',hours:[[7,11.5],[13.5,17]],look:{style:'tail',top:0xb0584a,legs:0x5a4a40,cap:0xe0c070},
  at:[[25.4,5,[27,5],{k:'row',pose:'lean',stay:35}],[25.6,9,[27,9],{k:'row2',pose:'pluck',stay:35}],[25.8,13,[27.4,13],{k:'row',pose:'lean',stay:35}]],
  hello:["Walk on the brown.","Mm? He's in there, weighing."],
  again:["Brown bit.","Mm."],
  now:{row:["Slug. Look at the size of him. He's been eating better than I have."],row2:["These are for Saturday. Those are for the Saturday after."]},
  self:["Mornings here, and then beans for my brother in law. He pays me in beans."],
  bye:["Shut it if it was shut."]}]);
O('x.bees',[
 {name:'Wilfred Asprey',hours:[15,17],look:{style:'bald',top:0xd9d0bc,legs:0x6a6458,scarf:0x7a90a8},
  at:[[-3,13.4,[-1,5],{k:'back',stay:60}]],
  hello:["I'm all right back here, thanks.","I shouted. An arm came out of the window. So it's either two jars or he was waving one off."],
  again:["No sign. I might shout again. I don't like to, they turn round."],
  now:{back:["My sister has it for her chest. On toast, mind you, with butter, so I don't see how much of it the chest gets.","I went up like a bolster when I was nine. My own mother went straight past me on the stairs."]},
  self:["Is there one on my collar? Don't touch it. Is there, though?"],
  bye:["Go round by the hedge, I would. Slow. Slower than that."]}]);
O('x.plum',[
 {name:'Toller Reeve',hours:[[9,12],[14,17]],look:{style:'wild',top:0x6fa08f,legs:0x4a4550,h:.97},
  at:[[12.6,.5,[12.6,-1],{k:'barrels',pose:'work',stay:40}],[9.4,4.4,[12,4],{k:'cart',pose:'lean'}],[-11.6,7,[-14,5.9],{k:'far',via:[[2,5.6]]}]],
  hello:["Which one sent you?","They're all in. They're always all in."],
  again:["Yeah. Still here.","I was sitting down a minute ago. You just missed it."],
  now:{barrels:["On Monday these went over there. Then Aunt Maudie saw them over there.","This one's leaking. It's been leaking since I was twelve and everyone just puts it at the end."],cart:["The wheel's on wrong. I put it on. So."],far:["You can't see me here from any of the windows. I tried them all."]},
  self:["My cousin got the uncle with the boats. I got plums.","It's three weeks. It's only three weeks."],
  bye:["Yeah. Bye."]}]);
O('x.windmill',[
 {name:'Ulla Vennings',hours:[8,10.5],look:{style:'bun',top:0x7a4a6b,legs:0x4a4550,coat:1,bag:0x8a6f55},
  at:[[-3.1,3.45,[-3.4,8],{k:'sacks',sit:.4,stay:60}]],
  hello:["I can't look up at it. If I look up I'm on a ship.","That's my barley going round in there. So he says. It all sounds the same to me."],
  again:["I've looked at that thatch so long I could draw it.","Did it get louder or did I get used to it and then stop being used to it?"],
  now:{sacks:["I brought my knitting and I left the needles in the truck, and my daughter's got the truck. So I've got a ball of wool, if you'd like to look at that.","I bake Wednesdays. Four big and four small, and the small ones have gone by the time the big ones are cool."]},
  self:["She said back by eleven. She's a good driver, she's just got a lot of friends on the way."],
  bye:["Cheerio. If you go in there's a cat, and he'll be where you're about to step."]}]);
O('@-727,-1131',[
 {name:'Ingram Pellow',hours:[15,18.7],look:{old:1,style:'wild',top:0x5a5a78,legs:0x6a6458,scarf:0xd98b3a,glasses:1},
  at:[[0,0,[9,14],{k:'wires',pose:'draw',stay:90}],[-1.6,-3.4,[9,14],{k:'back',stay:14}]],
  hello:["You're in front of the third one. There. Thank you.","Everybody tells me the gas station's behind me."],
  again:["It was blue when you left. It's gone a sort of plum now, and I've used up my plum."],
  now:{wires:["The middle one's been mended. It's got more belly than the others. It keeps coming out straight when I do it, I don't know why.","There was a crow on it yesterday. I put him in and he left, so now he's wrong."],back:["You go back six steps and it's a different picture. Worse, today."]},
  self:["I sold one to a dentist. He's got it the other way up. He wrote to say his patients find it restful.","My father strung wire. Not here. Up north. He'd have said what do you want to paint that for, it's only the telephone."],
  bye:["Careful of the wet one.","Yes. Good. Mind the light."]}]);
O('x.drivein',[
 {who:'A man asleep on the grass',hours:[11,15],some:.35,look:{style:'beard',top:0xb0584a,legs:0x2f3540},
  at:[[-7,-3.6,[-3,-3.6],{k:'grass',pose:'lie',stay:200}]],
  hello:["Hm? Is it on?","What row is this."],again:["Hm.","Who won."],now:{grass:["I work nights. There's a baby at ours. There's no baby here."]},self:["It's very big, the sky, when it's meant to be a film."],bye:["Mm. Turn the sun down."]},
 {name:'Bertie Quade',hours:[15.7,18],look:{kid:.68,style:'short',top:0xe0c070,legs:0x4a5a4a},
  at:[[.7,.4,[0,0],{k:'post',stay:12}],[3.8,6.5,[3,7],{k:'post2',stay:12}],[-5.4,13.5,[-6,14],{k:'post',stay:12,via:[[3.4,8.6]]}],[6.8,13.4,[6,14],{k:'post2',stay:16}]],
  hello:["Shh. This one still talks.","You have to put your ear right on it. Not like that. You've got to want to."],
  again:["That one's dead. That one's dead. That one said fff."],
  now:{post:["He said, 'you'll never take the harbor.' Then it was just bees."],post2:["I'm checking them for nobody."]},
  self:["My mum does the bottles after. I get a penny for the brown ones.","I've seen the end of loads of films."],
  bye:["Don't stand on row four. It's got wires in."]}]);
O('x.horses',[
 {name:'Philippa Dray',hours:[[15.6,18.2]],look:{kid:.8,style:'tail',top:0x8a9a5a,legs:0x4a3a30,h:.84},
  at:[[-2.2,6,[3,6],{k:'fence',stay:50}],[-2.1,12.4,[6,12],{k:'corner',stay:30,via:[[-4.1,9.4]]}]],
  hello:["The third one along is Pilot. No, now he's second.","You mustn't hold out grass if you haven't got grass. They remember."],
  again:["He did a roll. All four legs. You weren't here.","I've got till my dad finishes at the mailbox end."],
  now:{fence:["I'm allowed on this side. I was allowed on that side, and then there was a thing with a bucket.","Mrs. Thrale says next spring. She said that in spring, though, so I think she means the other one."],corner:["You see them better from here. You see how they stand. That one rests one foot and then the other foot, all day."]},
  self:["I'm going to have a gray and a brown and I'm going to call them the same thing."],
  bye:["Don't run past them. I mean, you can, but don't."]}]);
O('x.cattle',[
 {name:'Dewey Strand',hours:[[7,11.5],[14,17]],look:{style:'short',top:0x8a9a5a,legs:0x3a3f4d,cap:0x6d523d,skin:0x8a5a42},
  at:[[3,1.5,[4,1.5],{k:'rail',pose:'fix',stay:40}],[3,8,[4,8],{k:'rail2',pose:'fix',stay:40}],[3,14.6,[4,14.6],{k:'rail',pose:'lean',stay:40}]],
  hello:["Hold that end up a second? No, all right, I've got it.","Four more posts and then I'm in the shade."],
  again:["Three posts.","That's level. Is that level? You're not level."],
  now:{rail:["She rubs on it. All of them do, but she puts her back into it, and over it goes. I've watched her do it and I swear she looked at me.","Cedar goes gray and stays. Pine goes yellow and falls down."],rail2:["Dropped the nail. I had it in my teeth and then I said something."]},
  self:["I'm just here through the month. After that there's a man wants a roof.","I sleep in the truck with my feet out. Nine beds in there and somebody snores in every one of them, I don't care if they're empty."],
  bye:["All right then.","Watch the wire by the trough."]}]);
O('x.swallows',[
 {name:'Orrin Teale',hours:[10,11.7],some:.6,look:{old:1,style:'beard',top:0x4f6f8f,legs:0x5a4a40,cap:0x4a4550},
  at:[[12,.6,[12,-1.5],{k:'smithy',stay:50}],[6.2,3.6,[0,0],{k:'yard',stay:20}]],
  hello:["I've a hinge wants doing. Just the one hinge.","It says closed. It doesn't say anything, I mean, but look at it."],
  again:["I gave a knock. Not a loud one."],
  now:{smithy:["You can see where the soot goes up. That's thirty years of other people's gates.","I'll leave it on the step with a bit of string round it. He'll know whose it is, it's bent the way my gate's bent."],yard:["Is that a train? In the house? I thought I heard a train in the house."]},
  self:["We've been climbing over since Easter. My wife goes over it like a girl."],
  bye:["Well, I'll try tomorrow."]}]);
O('x.fallen',[
 {name:'Constance Leary',hours:[13,15.5],some:.5,look:{old:1,style:'short',top:0x7a90a8,legs:0x5a4a40,coat:1,bag:0x5a4a40},
  at:[[-4.4,2.6,[-4.5,-3],{k:'door',stay:50}],[5,3.8,[3,3],{k:'bush',stay:30,pose:'pluck'}]],
  hello:["Oh! You gave me a start. I was just picking.","They had a blue stove. You can see a bit of the blue still, if you know it's blue."],
  again:["I ought to go. There's a pan soaking.","Listen how quiet it is indoors."],
  now:{door:["I had my tea in there every Thursday when I was a girl. Six of them round one lamp and everybody talking at once.","The tree was in a pot, I'm nearly sure of it. By the window. Vera used to turn it."],bush:["Gooseberries. They were always sour. You had to put a cup of sugar to every cup."]},
  self:["We were over the rise, where the poplars are. My father bought their plow. He never could bring himself to use it, he said it pulled to their side."],
  bye:["Mind the glass by the step."]}]);
O('x.grain',[
 {name:'Kester Boone',hours:[[6,9.5],[13,17]],look:{style:'short',top:0xb0584a,legs:0x4a5a4a,cap:0x4f6f8f},
  at:[[7,-.2,[7,-2],{k:'tractor',pose:'fix',stay:60}],[13.5,-1.6,[12,-1.8],{k:'front',pose:'lean',stay:30,via:[[10,.6],[13.6,.2]]}]],
  hello:["Stand there and tell me if anything drips.","She'll go. She went yesterday. She went all the way to the far gate and I walked back."],
  again:["Did it drip?","It's the pump. I said it was the pump, and then I changed everything else."],
  now:{tractor:["Quarter turn. Then you listen. Then you wish you'd stopped at an eighth.","Lorne says buy a new one. I say with what, Lorne? He goes and looks at the wheat."],front:["Smell that? That's not diesel. That's a mouse that got in where it's warm."]},
  self:["I do engines all day here and then I go home and there's my brother's engine on the kitchen table."],
  bye:["If you hear a bang, that's good."]},
 {who:'A driver with his boots off',hours:[10,12.3],look:{style:'afro',top:0xd98b3a,legs:0x2f3540},
  at:[[-3.2,9.3,[4,14],{k:'bale',stay:80}]],
  hello:["Hour and a half to fill. So.","Twenty tons. It comes out of that pipe like it's never going to stop, and then it stops."],
  again:["Still filling."],
  now:{bale:["I've had both my boots off since the bridge. Ground's lovely. You should see what I've got on my heel."]},
  self:["I sing in a thing on Sundays. Low part. We mostly wait for the others."],
  bye:["Yep. Take care."]}]);
O('x.vines',[
 {name:'Marisol Quint',hours:[[8,12],[14,17.3]],look:{style:'tail',top:0xd98b3a,legs:0x4a4550,scarf:0xe0c070,skin:0xb97c56},
  at:[[7,25.4,[7,27],{k:'row',pose:'pluck',stay:40}],[12,25,[12,27],{k:'row',pose:'pluck',stay:40}]],
  hello:["Don't tell her how it ends! She's only on chapter six.","No, I'm on seven. Since last night. I'm on seven."],
  again:["He comes back, of course he comes back. He left his hat. Who leaves a hat?"],
  now:{row:["Hold the bunch from under. From under! She's squeezing them. Look at her hands.","She reads one page and she falls asleep, and then in the morning she wants me to say what was on it."]},
  self:["There's a man at the bus who looks like him. The doctor in the book. I've stopped going by that bus."],
  bye:["Go on, go on, or we'll never get to the wall."]},
 {name:'Teodora Blum',hours:[[8,12],[14,17.3]],look:{style:'short',top:0x7a90a8,legs:0x5a4a40,cap:0xd9d0bc,h:.94},
  at:[[8.8,25.4,[8.8,27],{k:'row',pose:'pluck',stay:40}],[13.8,25,[13.8,27],{k:'row',pose:'pluck',stay:40}]],
  hello:["She's going to tell me. She can't help it. Look at her face.","Does he come back? No. Don't."],
  again:["I put cotton in my ears this morning and she wrote it on a leaf."],
  now:{row:["I like the bit where nothing happens. They're in the boat. It's four pages of being in the boat.","I don't squeeze. I hold. There's a difference and the grapes know it."]},
  self:["My knees are at home. I left them at home today. These are somebody else's."],
  bye:["Goodbye! She's telling me now. She's telling me."]}]);
O('x.sheep',[
 {name:'Halloran Fitch',hours:[7.5,11],look:{style:'short',top:0x3f6b66,legs:0x5a4a40,cap:0x6d6458},
  at:[[7,9.8,[7,4],{k:'wall',pose:'lean',stay:60}],[-1.5,6,[1,4],{k:'side',stay:25,via:[[-1.5,9.6]]}]],
  hello:["Twenty two. Twenty two and a dog that isn't mine.","I've come about the ram."],
  again:["He's gone in. The ram."],
  now:{wall:["He's got shoulders on him like a door. Then you walk round to the other end and it's as if they ran out.","She wants forty for him. I said thirty five. We've been saying that since Monday. We stopped for a cup of tea and then we both said it again."],side:["You don't want him to see you wanting him. Well, you don't want her to."]},
  self:["Sixty at home, and I know them all from the back. My own cousin I had to look at twice."],
  bye:["If she asks, I was just leaving."]}]);
O('x.tobacco',[
 {name:'Amos Tillery',hours:[[6.7,9],[16,17.7]],look:{style:'short',top:0xe0c070,legs:0x4a4550,h:.9},
  at:[[-1,4.4,[2,4.4],{k:'yard',pose:'sweep',stay:30}],[7,3.6,[10,3.6],{k:'yard',pose:'sweep',stay:30}],[12.4,4,[14,4],{k:'shed',pose:'sweep',stay:30}]],
  hello:["Step over, not in.","It's only leaf. It isn't dirt. It's worth money, some of it."],
  again:["You came back on the clean bit."],
  now:{yard:["I get it all up to the corner there and then the breeze has a look at it.","Mr. Tackett finds one leaf. One. He brings it to me like a letter."],shed:["I'm not allowed to do inside. Inside's got a different broom."]},
  self:["I start at the cannery in the new year. My cousin says you can't smell it after a week. He smells of it, though."],
  bye:["That way. Yes. Over the hump."]}]);
O('x.mast',[
 {name:'Severin Loft',hours:[11.5,13.5],some:.6,look:{style:'beard',top:0xb0584a,legs:0x5a5a4a,cap:0xe0c070,pack:0x4a4550},
  at:[[-4,2.4,[-12,6],{sit:.12,k:'grass',stay:120}]],
  hello:["I've done the bottom third. It's forty six meters, so, you know. There's more of it up there.","You get four colors of red in a tin if you don't stir."],
  again:["Lunch again. I had half of it before.","It's stopped swinging. The ground, I mean."],
  now:{grass:["Up there you can see a house with a blue roof and a woman who comes out and looks at her line of wash and goes in again. All morning. I got quite caught up in it.","I don't mind the up. It's when you've come down and the ground's a bit soft."]},
  self:["I do bridges, masts and a steeple. The steeple was in June. They gave me a cake shaped like it and it had fallen over."],
  bye:["Don't touch that side till Thursday."]}]);
O('x.potato',[
 {name:'Ruta Pask',hours:[8,12.5],look:{style:'bun',top:0xa8706a,legs:0x4a4550,apron:0xd9d0bc,h:.93},
  at:[[13.4,4.8,[13,3],{k:'cart',pose:'work',stay:60}],[8,.6,[8,-1],{k:'crates',pose:'work',stay:30,via:[[10.6,4.6]]}]],
  hello:["Big, small, big. That one goes home with me.","He puts the music on in there so he can't hear me. I can hear him fine."],
  again:["You could be holding a sack open."],
  now:{cart:["There's mud under my nails from last winter, I think. I went to a wedding with it.","This is a nice one. You'd bake that. You wouldn't even cut it, you'd just put it down in front of somebody."],crates:["These are the ones for the hotel. They want them all the same. I said, they grow in the ground, love."]},
  self:["There's a girl of six at home and a boy of nine, and they've been told not to use the stove, so they'll have used the stove."],
  bye:["Off you go, you're standing on one."]}]);
O('x.keeper',[
 {name:'Osric Lamb',hours:[15.3,18.3],look:{kid:.7,style:'short',top:0x4f6f8f,legs:0x4a4550,glasses:1,pack:0xb0584a},
  at:[[-2,7.6,[0,16],{k:'fence',pose:'draw',stay:80}],[7,3.4,[7,14],{k:'side',stay:20,via:[[6.6,7.6]]}]],
  hello:["Forty four twelve. That's the old one with the dent.","Don't talk in the next bit, please, I have to hear if it's two engines."],
  again:["You missed one. It was only a short one."],
  now:{fence:["I've got all of them except thirty nine oh six. Peter Dunne says he's got it, but he says it was in the dark.","I write the number and the time and if anybody waved."],side:["You can feel it in the post before you see it. Put your hand on it. Not now, now there's nothing."]},
  self:["My sister collects erasers. She doesn't even write down which."],
  bye:["Bye. I'm putting you down as nothing, because you're not a train."]}]);
O('x.weed',[
 {name:'Jonna Mortlake',hours:[[8.5,12],[15,17.4]],look:{style:'tail',top:0x3f6b66,legs:0x2f3540,scarf:0xd9d0bc},
  at:[[7,-4.5,[7,-6],{k:'rack',pose:'work',stay:40}],[5.2,1.6,[5.2,3],{k:'rack2',pose:'work',stay:40,via:[[2.6,-4.4],[2.6,1.5]]}]],
  hello:["It has to be turned or it goes to leather on one side.","Hi. Hi. Sorry, my hands are horrible."],
  again:["Still flipping.","Oh good, I was singing, did you hear? Good."],
  now:{rack:["The green kind goes to a soup place and the brown kind goes to a woman who puts it on faces. I tried it. I looked exactly the same but slippery."],rack2:["That's not a bug, that's a sort of shrimp. He'll be fine, he can walk from here. It's downhill."]},
  self:["I only came to visit my friend for a weekend and she had a cold.","I've got salt in my ears. In them."],
  bye:["See you! Duck for the end pole."]}]);
O('x.nets',[
 {name:'Dimitri Sands',hours:[8.6,13],look:{old:1,style:'bald',top:0xe0c070,legs:0x4a5a4a},
  at:[[8.2,1.2,[9.6,1],{k:'hull',pose:'fix',stay:60}],[6,.2,[7,-3],{k:'hull2',pose:'lean',stay:25}]],
  hello:["Don't lean on yellow. Yellow's wet.","This was my wife's idea, the yellow."],
  again:["Second coat. Same as the first but you're tired."],
  now:{hull:["I wanted white. White's fast. She says, fast? You go out for an hour and you come back with two fish.","There's a hair in it. My brush. I've been chasing it from one end to the other."],hull2:["The blue belongs to Bastian's nephew and he hasn't had her wet in two summers. You can put a finger in there. Look."]},
  self:["I drove a bus for a living. I like this better, nobody asks if it stops."],
  bye:["Not the yellow!"]}]);
O('x.ferry',[
 {name:'Lucan Marsh',hours:[[5.8,8],[17,19.6]],look:{style:'short',top:0x5a5a78,legs:0x4a4550,cap:0x3f6b66,coat:1},
  at:[[-3.6,4.6,[-9,8],{k:'edge',stay:90}],[2.8,1.2,[-6,6],{k:'post',pose:'lean',stay:30,via:[[1,3]]}]],
  hello:["Shh a sec.","Nothing. There's a big one under the end of that ramp, and I mean this big, and I've seen him twice."],
  again:["He was here. Just there. You can ask the birds."],
  now:{edge:["I don't bring the rod any more. I got fed up with the rod. I just come and look for him.","There! No. Weed."],post:["Sun gets in under the water about now and you can see the stones go down one after the other till you can't."]},
  self:["I sell shoes. Weekdays. You'd be surprised how many people don't know they've got one bigger than the other. You do, by the way."],
  bye:["Walk soft on the concrete, would you?"]}]);
O('x.silo',[
 {name:'Cass Underhay',hours:[8,11.4],look:{style:'afro',top:0x8a9a5a,legs:0x3a3f4d,h:.98},
  at:[[7,4.4,[8,3],{k:'van',pose:'work',stay:40}],[1.6,.4,[2,-2],{k:'barn',pose:'work',stay:25,via:[[5,.6]]}]],
  hello:["He shouted for a hammer and I brought a hammer and he said, HAMMER. I think he was only telling me.","Morning. Could you not stand on the string."],
  again:["Don't ask him the time. You'll hear it at your house."],
  now:{van:["Eleven sacks and a bath. I don't know about the bath. It was on the list.","The back door's tied with a tie. It's a good tie. It's silk."],barn:["The other one never says where to put things. He just stands next to the place."]},
  self:["I had a week in an office. There was a plant, and I watered it, and it turned out it was cloth."],
  bye:["See you. BYE, he'd say."]}]);
O('x.flowers',[
 {name:'Leander Foss',hours:[4.5,5.9],look:{style:'short',top:0x7a4a6b,legs:0x3a3f4d,coat:1},
  at:[[1.8,3,[4,3],{k:'van',pose:'work',stay:60}],[-3.4,1.8,[-7.8,0],{k:'door',stay:20}]],
  hello:["I can do lilies or I can do talking, at this hour.","Is that the time? It can't be. It was twenty to."],
  again:["Still dark, isn't it. Rude."],
  now:{van:["The tall ones ride up front with me. I put the belt round them. If you've ever braked with forty iris behind you.","I've sneezed since the second of March."],door:["He's putting one more in. He always wants one more in."]},
  self:["I had a girl who thought it was romantic, me and the flowers. Then she came along for a run. She was sick at the crossroads."],
  bye:["Off. I'm off. Where did I put the, I'm holding them."]}]);
O('x.duck',[
 {name:'Mina Overbeck',hours:[8,9.2],look:{kid:.62,style:'tail',top:0xd98b3a,legs:0x4a5a4a},
  at:[[3.2,2.6,[5.6,3.2],{k:'pond',stay:30}],[1.6,1.6,[-.8,0],{k:'door',stay:14}]],
  hello:["I've come for six but I'm only looking.","That one went under and he came up a different one."],
  again:["I'm still not getting the eggs."],
  now:{pond:["If I was a duck I'd have a hat.","They don't blink at the same time as you. I've been trying."],door:["You shout over the top. But I don't like to shout, so I say it and then I go back to the pond."]},
  self:["Last time I had six and I got home with five and a wet pocket."],
  bye:["You're allowed to go."]}]);
O('x.weir',[
 {who:'A man with a clock in his coat',hours:[11.4,13.6],look:{style:'short',top:0x6a6458,legs:0x3a3f4d,coat:1,scarf:0x7a4a6b,skin:0xc98f6a},
  at:[[-6,2.9,[-6,8],{k:'bench',sit:.46,stay:120}]],
  hello:["Can you hear that? Is it me or is it the river?","I'll go up when I've finished my sandwich."],
  again:["It did a tick then. It hasn't done one since the funeral tea. It would do it now."],
  now:{bench:["It's my aunt's. It was the one thing she left with a label on, and the label's for a cousin, so I'm only having it mended.","There's a noise in it like a pea. My boy says it is a pea. He's gone very quiet about it."]},
  self:["I sell insurance on barns. That one'd be a lot. Look at the wheel."],
  bye:["Yes. Good day. It's twenty past something."]}]);
O('x.chapel',[
 {name:'Fenton Oakes',hours:[8,10.6],some:.7,look:{style:'beard',top:0x8a9a5a,legs:0x5a4a40,cap:0xd9d0bc,old:1},
  at:[[5.8,-1.7,[5.2,-3],{k:'stones',pose:'pluck',stay:40}],[8.6,-4,[7,-6],{k:'stones2',pose:'pluck',stay:40,via:[[8.8,-1.4]]}]],
  hello:["I do round the edges by hand. The rest the sheep did, when there were sheep.","Go in, go in, it's open. I'm just weeds."],
  again:["Dandelion. I had this one on Tuesday."],
  now:{stones:["There's an Agnes here and there's an Agnes there, and they were next door, and they couldn't stand the sight of each other. That's from my grandmother.","This one you can't read. You can get your nail into an E."],stones2:["There's something sweet growing at the back here, I don't know the name. I go round it."]},
  self:["I drive over from past the ridge. It's an hour. I get the good radio station as far as the bridge."],
  bye:["Leave the door, it's meant to be like that."]}]);
O('x.sawmill',[
 {name:'Big Tomas Rell',hours:[[7.6,12],[13,16.6]],look:{style:'beard',top:0xb0584a,legs:0x4a5a4a,h:1.1},
  at:[[-3.2,4.4,[-7,4],{k:'logs',pose:'work',stay:40}],[-.6,7.8,[3,7],{k:'logs2',pose:'work',stay:30}]],
  hello:["Hup. Your side. HUP.","I say hup, he says now. We've been into it with the boss."],
  again:["We got one on. You should have seen it. It went on like butter."],
  now:{logs:["If you say hup, it goes on the p. If you say now, when's now? Is it the n? It's all n."],logs2:["That's ash, that is. That'll be somebody's stairs."]},
  self:["They call me Big Tomas and there isn't a small one. I've asked."],
  bye:["Hup! Not you."]},
 {name:'Fitz Carmody',hours:[[7.6,12],[13,16.6]],look:{style:'short',top:0x4f6f8f,legs:0x3a3f4d,cap:0xd98b3a,h:.96},
  at:[[-3,2.2,[-7,3],{k:'logs',pose:'work',stay:40}],[.8,8.2,[3,7],{k:'logs2',pose:'work',stay:30}]],
  hello:["Now. See? Clean. Everybody lifts on now.","Don't mind the noise. That's the saw. And him."],
  again:["He's sulking. He's gone and lifted one by himself."],
  now:{logs:["I had it from my dad and he had it from the piano movers. Now. You can't lift a piano on hup."],logs2:["The bark comes off in one long bit if you start it right. I've got one at home the length of the hall. The kids walk on it with their arms out."]},
  self:["We share a truck. He has the seat all the way back, so I drive with my legs out like a kid in a big bath."],
  bye:["Go on the outside of the pile."]}]);
O('x.orange',[
 {name:'Yolanda Prue',hours:[[7,12],[15,17.6]],look:{style:'bun',top:0xd9d0bc,legs:0x5a4a40,cap:0x8a9a5a,skin:0x8a5a42},
  at:[[10.6,-.4,[10.6,-3],{k:'crates',pose:'work',stay:35}],[2,1.4,[5,-1.6],{k:'crates',pose:'work',stay:35}],[-3.6,4.4,[-6,4.4],{k:'well',stay:20}]],
  hello:["Twist, don't pull. If you pull you get the little hat off and then it won't keep.","You want to see my fingers. I scratched my eye on Tuesday and cried till dinner."],
  again:["We're on the last row, he says. He said that at the last row."],
  now:{crates:["Paper, orange, paper. My little one's got every bird that's printed on them up on her wall. There's one parrot she hasn't got.","These ones with the green shoulder are the sweet ones, and nobody will buy them, so guess what we have in our house."],well:["Oh, that's cold. Oh, that's lovely."]},
  self:["I had an uncle who peeled them all in one go with his thumbs, in his pocket. He'd just bring it out, bare."],
  bye:["Bye now. Watch your head, they drop."]}]);
O('x.valley',[
 {name:'Edie Marchbank',hours:[15.4,18.4],look:{kid:.66,style:'tail',top:0xb0584a,legs:0x4a5a4a},
  at:[[2,4,[8,-1],{k:'ramp',stay:22}],[9.4,3.4,[9.4,0],{k:'ramp',stay:22}],[-1,9,[4,9],{k:'yard',stay:22}]],loop:1,
  hello:["You're it. No, you're not playing. Sorry.","Goats are home. The wall is home. Pip isn't home, Pip's just Pip."],
  again:["He counted to twenty in fours!"],
  now:{ramp:["If you go up there they all look at you, and then one of them does it on the step."],yard:["I live over that hill and I have to be back when I can see their light but not when I can see ours."]},
  self:["I can hold my breath from the gate to the pump."],
  bye:["Run, run, he's seen you!"]}]);
O('x.goats',[
 {name:'Lavinia Stroud',hours:[11,14],some:.7,look:{style:'bun',top:0xd9d0bc,legs:0x5a5a78,pack:0x3f6b66,scarf:0xb0584a},
  at:[[3.6,3,[5,3],{k:'wall',stay:50}],[-3,3.4,[-3,-3],{k:'roof',stay:30}]],
  hello:["One of them's eaten my map.","Is there a way to the sea from here that doesn't go through that yard?"],
  again:["She's given me cheese. For the map."],
  now:{wall:["That one. With the ear. She took it out of my hand and looked at me the whole time, like somebody reading at breakfast.","It was only the bottom half. It was the half I'm on."],roof:["There are two on the roof. Everybody's just going about as if there weren't two on the roof."]},
  self:["I do a walk every autumn, by myself, ten days. My husband drives to the far end and has nine days of sitting in the truck being worried."],
  bye:["I'll try left. Left's got shade."]}]);
O('x.terrace',[
 {name:'Moritz Hanley',hours:[[8,12],[13.3,16.4]],look:{style:'short',top:0x6a6458,legs:0x4a5a4a,skin:0x6b4531,h:1.02},
  at:[[3,6,[4.4,7.4],{k:'gap',pose:'work',stay:60}],[2.6,-11.2,[2.8,-12.6],{k:'upper',pose:'work',stay:60,via:[[2.4,1],[2.4,-9]]}]],
  hello:["Two on one, one on two.","Not that stone. That one's spoken for."],
  again:["Two courses. That's a good morning."],
  now:{gap:["You pick it up, you look at the hole, you turn it once. If you turn it twice, put it down again.","The judge came out and told me it was leaning. I said, it's leaning in. He went away and he came back and said he'd considered it."],upper:["Lizard. In there. I'll go round him and come back when he's moved."]},
  self:["Nobody's asked me to do a straight one since my apprenticeship. I'm not sure I'd remember."],
  bye:["All right. Don't sit on it yet."]}]);
O('x.light',[
 {name:'Dorrit Keane',hours:[9,10.4],look:{kid:.78,style:'short',top:0xe0c070,legs:0x4a4550,bag:0xd9d0bc,h:.82},
  at:[[7.6,3.4,[8,2],{k:'door',stay:40}],[2.6,5.6,[0,0],{k:'tower',stay:20}]],
  hello:["You have to leave it on the hook. If you knock, she's asleep, and if you don't, the gulls are there.","Two brown and a small white."],
  again:["I can see our van from here. My mother's got her feet on the dashboard."],
  now:{door:["Once she'd left a note for me and it said 'thank you for the bread' and I'd forgotten the bread."],tower:["I went up. I went up to the red bit and then I remembered I don't like up."]},
  self:["We do twenty six houses. I do the ones with a dog. My mother does the ones with a talker."],
  bye:["Bye. If there's a gull, look at him first."]}]);
O('x.quarry',[
 {name:'Ambrose Tull',hours:[[8,12]],look:{old:1,style:'short',top:0x7a90a8,legs:0x4a4550,cap:0x5a5a78},
  at:[[-4,8.6,[2,-8],{k:'load',stay:70}]],
  hello:["I'm to stand here till she drops it on. Then I'm to stand further off.","Is it always this slow? I'm from the city, I usually do kitchens."],
  again:["It went up, and it came down again. Same block. I'd have taken it."],
  now:{load:["It's a doorstep. Four men and a crane and a doorstep. For a bank.","See how white it is where it's just come out? It'll be as gray as that by Christmas."]},
  self:["Long legs, short cab. I've asked for the other truck. Denny's got the other truck, and Denny's five foot one."],
  bye:["I'll be here."]},
 {name:'Ludmila Varr',hours:[13,17],look:{style:'short',top:0xd9d0bc,legs:0x5a4a40,scarf:0x4f6f8f,glasses:1},
  at:[[-7.8,7.4,[-7.8,5],{k:'block',pose:'work',stay:60}],[-14.9,2.2,[-13.4,2.2],{k:'block2',pose:'fix',stay:40,via:[[-14.9,7.2]]}]],
  hello:["One moment, I'm in the middle of an S.","Dust. Stand upwind of me."],
  again:["That was a nice curve. I'm just looking at it."],
  now:{block:["They've sent the wording three times and it's one letter different each time. I'm going very slowly in case there's a fourth."],block2:["Here's where a frost got in. You run your thumb along and you feel it before you see it. So that's two small stones now."]},
  self:["I tried wood for a year. Splinters."],
  bye:["Good. You've got white shoes now."]}]);
// ---------- out in the land ----------
O('@73.5,-330.6',[
 {name:'Ezekiel Monk',hours:[[6,10],[16,19]],look:{old:1,style:'short',top:0x6a6458,legs:0x4a4550,cap:0x3f6b66,skin:0x6b4531},
  at:[[2,.5,[10,.5],{k:'wall',stay:120}]],
  hello:["Morning, evening.","Water's up about a hand from yesterday."],
  again:["You missed a duck go by backwards.","Nothing much."],
  now:{wall:["There's a stone sticks out down there and when the water covers it they open something at the works, and when it shows again they shut it. I used to be the one who rang them.","A door went by on Friday. Whole door, with the handle."]},
  self:["I'm at my daughter's just now, on the third floor. They've put me in with the sewing machine."],
  bye:["Right you are."]}]);
O('@98,-450',[
 {name:'Saskia Dunmore',hours:[11,14.5],some:.6,look:{style:'tail',top:0xd9d0bc,legs:0x4f6f8f,glasses:1,scarf:0x8a9a5a},
  at:[[2.2,-1,[8,-1],{sit:.12,pose:'draw',k:'grass',stay:200}]],
  hello:["I'm trying to finish a letter and I can't get off the first page.","How would you tell somebody you've sold their boat?"],
  again:["I've crossed out boat."],
  now:{grass:["Dear Papa. The weather has been good. And then I just looked at the water for twenty minutes.","It was in the yard for six years with a tree growing in it. He asks after it every time. He thinks it's in the shed."]},
  self:["I teach. It's my long break. If I sit here my students don't come and ask about the test."],
  bye:["Bye. Say boat out loud once for me. No, it's no better."]}]);
O('@105.4,-761',[
 {name:'Rowan Achebe',hours:[[6.3,8]],look:{style:'short',top:0xd98b3a,legs:0x2f3540,skin:0x8a5a42},
  at:[[-4.4,9.7,[0,0]],[-.2,.6,[4,-9]],[4.5,-10,[8,-18]],[3.3,-10.4,[0,0]],[-1.3,0,[-5,9]],[-5.5,9.1,[-7,14]]],walk:1,pace:1.7,
  hello:["Can't stop. Well, I've stopped.","Is this three or four? I think this is four."],
  again:["Me again. Same bit."],
  now:{s0:["I go up to the ducks and back most days, but my knee's been funny, so I'm just doing this piece over and over."]},
  self:["My brother and I have a bet on for the harbor race. I can't tell you what I've put up. It's his, technically."],
  bye:["Off again. Hoo."]}]);
O('@57.5,-1039',[
 {name:'Barnaby Ruddock',hours:[[14.6,16.8]],look:{old:1,style:'bald',top:0x8a9a5a,legs:0x5a4a40,coat:1},
  at:[[1.7,.4,[8,.4],{k:'bank',stay:120}]],
  hello:["She wants to know which is the father. I said the one going the other way.","Not in your shoes, Nell. Out. Out you come."],
  again:["We're down to crusts."],
  now:{bank:["Five. They were seven on Sunday. I'm telling her two have gone on holiday.","I used to have a coat with a proper pocket for bread. This one, you put it in and it's gone down into the lining."]},
  self:["Her mother gets an hour to herself and I get wet socks."],
  bye:["Say goodbye to the, she's not listening. Goodbye."]},
 {name:'Nell Ruddock',hours:[[14.6,16.8]],look:{kid:.56,style:'tail',top:0xb0584a,legs:0x4a4550},
  at:[[2,2,[8,2],{k:'mud',stay:60}],[1.7,-2.4,[8,-3],{k:'mud',stay:40}]],
  hello:["That one bit that one.","I'm not cold."],
  again:["I'm not cold!"],
  now:{mud:["If you throw it far, the little one gets it. If you throw it near, the horrible one gets it.","Grandpa ate some. I saw him."]},
  self:["I've got a loose one. Look. You can see it go."],
  bye:["Quack. That's bye."]}]);
O('@68,-1163',[
 {name:'Winifred Aske',hours:[6.4,9.2],look:{old:1,style:'bun',top:0x4f6f8f,legs:0x5a4a40,coat:1,cap:0x7a4a6b},
  at:[[.3,2.6,[7,-10],{k:'weir',stay:100}],[1.4,-9,[7,-16],{k:'upstream',stay:60}]],
  hello:["Two, and one on the far side that I think is a post.","Good morning. Not so loud. No, you weren't. It's what I say."],
  again:["Three. It wasn't a post."],
  now:{weir:["Seven was the best. That was the morning of my sister's wedding and I was late for it, and I couldn't tell them why, with my shoes like that.","He'll stand on that one leg till I've got pins and needles in mine."],upstream:["There's usually one behind the reeds who thinks I don't know."]},
  self:["Write it down? What for? I'd only have to look for the book.","I have an egg when I get in. It's a good egg, after this."],
  bye:["Off you go, then. Round, not through."]}]);
O('@142.5,-1400',[
 {who:'A woman with leaves in her hair',hours:[7.4,10],some:.6,look:{style:'wild',top:0x5a4a40,legs:0x4a5a4a,bag:0x8a6f55,skin:0xd9a57a},
  at:[[-1.6,3,[-6,4],{k:'trees',pose:'pluck',stay:40}],[-1.8,-6,[-6,-6],{k:'trees',pose:'lean',stay:40}]],
  hello:["There aren't any.","I'm not looking for anything."],
  again:["I said there aren't any."],
  now:{trees:["Just resting my back."]},
  self:["I live a long way from here."],
  bye:["That's right. That way."]}]);
O('@505,-1183',[
 {name:'Greta Lindholm',hours:[16.4,19.4],look:{old:1,style:'short',top:0xe0c070,legs:0x5a5a78,scarf:0xd9d0bc,h:.9},
  at:[[-.5,-.2,[-.5,-6],{sit:.46,k:'bench',stay:200}]],
  hello:["Oh, I've been in. I'm cooking down.","It's no good for the hair but it's very good for the hip."],
  again:["Look at my fingers. Like raisins."],
  now:{bench:["You put one foot in and you say no. Then you put the other foot in, and then you're in up to here and you can't think what you were fussing about.","My husband says it smells of eggs. So does he, I tell him, he keeps hens.","There's one tree back there that all the noise comes out of, and I've never once seen a bird in it."]},
  self:["I did the school kitchen, four hundred plates a day, and I still can't cook for two."],
  bye:["Bye, dear. If you go in, go in quick."]}]);
O('@394.8,-886.2',[
 {who:'A walker at the bus stop',hours:[10,14],look:{style:'beard',top:0x3f6b66,legs:0x5a4a40,pack:0xb0584a,cap:0xd9d0bc},
  at:[[.2,.72,[-10,3.5],{sit:.46,k:'seat',stay:200}]],
  hello:["It's a good bench. There's not another till the mill.","No, no, I'm not waiting for it. Did it come?"],
  again:["Two cars and a lady on a horse.","Been up and back, have you? Was there a dog at the farm?"],
  now:{seat:["There's a frame there for the times and nothing in it. I used to do those. I did them for all the lines, winter and summer, and nobody's ever once told me they'd read one.","I had a tomato and I had the other tomato."]},
  self:["I started at the harbor on Sunday. I'm not going anywhere, I'm just going up till I've had enough and then down."],
  bye:["If the bus comes I'll tell him you said hello."]}]);
O('@-742,-864.5',[
 {name:'Jasper Ingleby',hours:[17.6,20.3],look:{kid:.72,style:'wild',top:0x6fa08f,legs:0x4a4550},
  at:[[0,2,[0,12],{k:'reeds',stay:60,pose:'lean'}],[5,3.2,[4,12],{k:'reeds2',stay:40}]],
  hello:["Stand still. They stop if you walk.","Six. You can tell by the voices. The low one's the boss or else he's just got a cold."],
  again:["You made them stop again."],
  now:{reeds:["You go down really slowly, and you think you're looking at a leaf, and the leaf's got eyes.","I had one in my hand and it did a wee. That's how they say let go."],reeds2:["My torch is dead, so now I'm just doing it with ears."]},
  self:["We've got sheep. You can't catch a sheep. I mean you can, but then you've just got a sheep."],
  bye:["Go backwards. They don't mind backwards."]}]);
O('@-1040,-1243',[
 {name:'Hiram Colby',hours:[9.6,11.4],look:{old:1,style:'short',top:0x4f6f8f,legs:0x6a6458,cap:0x8a6f55,h:.97},
  at:[[1.5,2.6,[-.4,3.9],{k:'box',pose:'lean',stay:60}],[4.2,1,[14,2],{k:'road',stay:40}]],
  hello:["He's late, or he's been and there's nothing.","It opens hard. You've got to lift and then pull."],
  again:["Nope."],
  now:{box:["Seed catalogue. And one for Mrs. Thrale, and that's somebody's bill, and that's the end of it."],road:["A truck makes it come up brown, and you see it from the bend. The van hardly makes any.","My boy's in the city, he writes about twice a year. He draws the building he's in and puts a cross where the window is."]},
  self:["I do the gate and the box. I used to do the horses. Now I do the gate and the box."],
  bye:["Yup."]}]);
O('@-1636,-1398',[
 {name:'Matthias Rowe',hours:[16,18.8],some:.7,look:{old:1,style:'beard',top:0x5a5a78,legs:0x4a4550,coat:1,cap:0x4a4550},
  at:[[2,3.4,[-8,3],{k:'end',stay:100}]],
  hello:["It used to take four minutes. I timed it once with a loaf on the seat, still warm.","There's a dog over there. You can't see him. If it's still, you hear him about suppertime."],
  again:["He's not started yet."],
  now:{end:["I had a girl on the other side. This was before. I'd drive over with the lights off for the last part so her father wouldn't wake.","They came and measured. Three men, a whole day, and a lunch. That's the last anybody saw of a man with a tape."]},
  self:["I live back by the horses. It's flat there. I like to come and look at something that goes down."],
  bye:["I'd keep this side of the gravel."]}]);
O('@1631,-982.5',[
 {name:'Dunya Marek',hours:[8.4,15.6],some:.7,look:{style:'bun',top:0xd98b3a,legs:0x3a3f4d,cap:0xe0c070,skin:0xc98f6a},
  at:[[-1.5,1,[8,0],{k:'heap',stay:60}],[-3.4,-1.6,[8,-2],{k:'heap2',pose:'draw',stay:60}]],
  hello:["Road's shut.","Road's shut. You can stand there, but the road's shut."],
  again:["Shut."],
  now:{heap:["They've asked how long. I said how long's a hill? They wrote down six weeks."],heap2:["I draw where the big ones are, and on Monday I draw it again, and if it's the same drawing we can bring the machine up.","That one with the stripe has gone a foot to the left since Thursday."]},
  self:["Flask, chair in the van, book about whales. I don't mind."],
  bye:["Back the way you came. It's the only way there is."]}]);
O('@1655,-143',[
 {name:'Odette Farr',hours:[16.2,19],look:{kid:.9,style:'long',top:0x7a4a6b,legs:0x3a3f4d,h:.93},
  at:[[3.4,2.4,[10,.4],{k:'gate',stay:80}]],
  hello:["HELLO. Wait. Wait for it. There.","He says there's a car in there. There isn't a car in there."],
  again:["We tried it with singing. It comes back flat."],
  now:{gate:["If you do it low it goes for ages. If you do it high it just comes back and hits you.","I dared him to put his arm in up to here. He did it with his eyes shut."]},
  self:["I'm meant to be at my piano lesson. She'll have sat down by now and eaten the biscuits herself."],
  bye:["BYE. Now listen to it."]},
 {name:'Ravi Sandoval',hours:[16.2,19],look:{kid:.9,style:'short',top:0x6fa08f,legs:0x4a4550,skin:0xb97c56,h:.96},
  at:[[3.6,-1.8,[10,-.4],{k:'gate',stay:80}],[-1.4,-2.6,[4,-1],{k:'road',stay:30}]],
  hello:["It's a green one. You can see the back of it when the sun gets down to there.","She's going to do it again. Cover your ears."],
  again:["I still say it's a car."],
  now:{gate:["Cold comes out of it. Put your hand there. It smells like under our stairs."],road:["My uncle drove through it when it was open. He held his breath all the way because that's what you did."]},
  self:["I've got to get my bike back before my sister knows it was me."],
  bye:["See you. Don't tell her it might be a boat."]}]);
O('@-709,523',[
 {name:'Alma Prentiss',hours:[18,20.2],look:{old:1,style:'bun',top:0xa8706a,legs:0x4a4550,coat:1,h:.9},
  at:[[-.45,.05,[-4,10],{sit:.46,k:'bench',stay:300}]],
  hello:["He's not asleep, he's listening.","We're not talking about the boat today."],
  again:["He said a word while you were gone. He said 'gull'."],
  now:{bench:["It'll be dark in a minute and then we'll go home and I'll say it got dark, and he'll say yes.","I brought the good sandwiches and he's sitting on them."]},
  self:["We had the shed at the end. Forty two years. I don't look at it, I look at that light over there."],
  bye:["Good night. Edgar, say good night."]},
 {name:'Edgar Prentiss',hours:[18,20.2],look:{old:1,style:'short',top:0x4f6f8f,legs:0x3a3f4d,cap:0x2f3540},
  at:[[.5,-.25,[-3,10],{sit:.46,k:'bench',stay:300}]],
  hello:["Evening.","Wind's going round."],
  again:["Told you. It's gone round."],
  now:{bench:["Rudder. That's what I said. It was the rudder. She says it was the paint.","I'm sitting on something."]},
  self:["Hm. No."],
  bye:["Night, then."]}]);
O('@1000,72',[
 {who:'A man with his trousers rolled up',hours:[7,10.4],some:.8,look:{style:'bald',top:0xd9d0bc,legs:0x6a6458,bag:0x4a4550,skin:0xa56a48},
  at:[[-6,2,[-7,3],{k:'line',pose:'pluck',stay:16}],[2,4,[1,5],{k:'line',pose:'lean',stay:16}],[10,3.4,[9,5],{k:'line',pose:'pluck',stay:16}],[18,5,[17,7],{k:'line',stay:16}]],
  hello:["Do you know shells? Is this one or is it a bit of plate?","Blue ones only. I've a jar for every other color."],
  again:["That was plate."],
  now:{line:["Everything gets left along this line here, in order of how light it is. Corks at the top. Then feathers. Then me, usually.","A shoe. Always the left. I know what you're going to say, but I've been keeping a list and it's nineteen to four."]},
  self:["I do shop windows in the week. Everybody's got white sand from a bag. I bring them this, with a bit of leg in it."],
  bye:["Mind that. It's a jelly."]}]);
O('@-905,500',[
 {name:'Kit Barrowman',hours:[14.8,17.6],look:{kid:.74,style:'short',top:0xb0584a,legs:0x4a5a4a,cap:0x4f6f8f},
  at:[[1,-4.4,[0,2],{k:'bow',stay:40}],[-7,-1,[-2,2],{k:'side',stay:30}]],
  hello:["You need a password, and you don't get to pick it.","We're sinking. We've been sinking since dinner."],
  again:["The password's changed. It was only good for the once."],
  now:{bow:["I'm captain till the tide gets to that stick, and then he's captain, and he always makes it tip.","She was carrying sugar. My nan says the crabs were fat for a year."],side:["You can get in at the back. It's green in there. There's a chair."]},
  self:["I'm not scared of the inside. I just like the outside."],
  bye:["Abandon ship! Not you, you can walk."]},
 {name:'Solly Finch',hours:[14.8,17.6],look:{kid:.6,style:'afro',top:0xe0c070,legs:0x5a4a40,skin:0x8a5a42},
  at:[[-1.5,-4.8,[-1,2],{k:'bow',stay:50}],[4.4,-4,[1,2],{k:'side',stay:20}]],
  hello:["I'm the cook.","We've got four fish and one's a stone."],
  again:["Somebody ate the stone."],
  now:{bow:["I can't be captain until the stick. I've moved the stick."],side:["This is the galley. You can't come in, I've just mopped."]},
  self:["I've never been on a real one. This is a real one, but it's stopped."],
  bye:["Mind the sharks. They're over there, they're asleep."]}]);
O('@-1235,-236',[
 {name:'Nettie Osgood',hours:[[7,8.8],[17,18.4]],look:{style:'wild',top:0x8a9a5a,legs:0x4a4550,apron:0xd9d0bc},
  at:[[-1,-.8,[0,-3],{k:'bus',pose:'work',stay:50}],[4,-1.4,[2,-3],{k:'bus2',pose:'pluck',stay:30}]],
  hello:["All aboard. That's what I say to them. They like it.","The driver's seat's hers. If you sit in it she'll have your buttons."],
  again:["Two more. Under the emergency exit."],
  now:{bus:["It used to do the number six. My husband proposed to me on it. Not this seat, further up, where they've got the nest boxes.","Shoo, shoo, out of the aisle, let people through."],bus2:["You get your arm in through the window and you feel about, and either it's an egg or it isn't."]},
  self:["I bring them in at dusk and I count heads, and I come back at seven and count feet. I know. It keeps me sharp."],
  bye:["Ding ding."]}]);
O('@-300,-1013',[
 {name:'Everett Sloane',hours:[[10,12]],some:.6,look:{style:'short',top:0xd9d0bc,legs:0x5a4a40,skin:0xf0c9a4},
  at:[[1.2,-1.8,[0,-3],{k:'coat',stay:60}]],
  hello:["That's my coat.","My wife said it had gone to the church sale."],
  again:["He looks better in it than I did."],
  now:{coat:["I was married in that. I've been looking for it since April. And I walk by here every day, and I've been saying good morning to it.","There's still a handkerchief in the pocket. I've left it. He's got it folded nicely."]},
  self:["I do the drains, for the farms. You see a lot of the bottoms of fields."],
  bye:["I suppose I'll need to say something at supper. Or I won't."]}]);
O('@397,-2232',[
 {name:'Birk Halvard',hours:[11,14.8],look:{kid:.7,style:'short',top:0xb0584a,legs:0x3a3f4d,cap:0xe0c070,scarf:0x4f6f8f,coat:1},
  at:[[-3,-1,[2,-12],{k:'snow',stay:40}],[3.4,-3,[2,-12],{k:'snow',stay:40}]],
  hello:["It's always here! Even in summer! There's a bit at the bottom that's older than me.","Put your ear on it. It's going drip but very slow."],
  again:["We've got a hole going. It's about up to my elbow."],
  now:{snow:["I threw one at the plow and it went bong.","I took some home in a pan for my mum's bad foot, and it was a pan of water, and there was a beetle in it."]},
  self:["We came up on the wool truck. He goes back at three and he doesn't wait, he just hoots."],
  bye:["You've got some down your neck. No you haven't. Now you have."]}]);
O('@-903,353',[
 {who:'A woman with a heavy bag',hours:[[11.6,13],[17,18.4]],look:{style:'tail',top:0x7a90a8,legs:0x4a4550,bag:0xb0584a,coat:1},
  at:[[2.6,2,[1,-14],{k:'way',stay:80}]],
  hello:["I don't go under when there's one coming.","Is it clear? Can you hear anything? You've got younger ears."],
  again:["I'll go when I've heard one go."],
  now:{way:["It's only that you're right underneath and it's all happening on top of you. I know it holds. My brother in law laid some of it, which doesn't help.","I hum. If you hum you get through quicker."]},
  self:["Potatoes and a cake tin. It was light when I started."],
  bye:["You go on. I'll just give it a minute."]}]);
O('@-399,-858',[
 {name:'Cornelius Batt',hours:[[7.4,12],[13,16]],look:{style:'short',top:0xd98b3a,legs:0x4a4550,cap:0xd98b3a,skin:0xe3b48f},
  at:[[-8.1,1,[-5,-1.6],{k:'edge',pose:'sweep',stay:60}],[-12.1,-3.9,[-9,-6.5],{k:'edge2',pose:'sweep',stay:60}]],
  hello:["They gave me seven miles and a broom.","Car. No, go on, you've time."],
  again:["You find anything? I found a glove."],
  now:{edge:["Gravel wants to be in the ditch. Every night it goes there. Every morning I bring it up, and we've sort of got used to each other.","There was a lady's shoe here in the spring. I stood it on the post, and next day somebody'd put the other one with it."],edge2:["This is the bit that floods. I put in a word about a pipe. They sent me another broom."]},
  self:["I do from the last lamp to the dairy. After that it's a man called Pruett and I'd rather not say."],
  bye:["Keep in on the bend."]}]);
O('@-560,-1870.5',[
 {name:'Ingeborg Salt',hours:[12.6,15.4],some:.5,look:{style:'short',top:0x4f6f8f,legs:0x2f3540,scarf:0xd9d0bc,hair:0x8b8078},
  at:[[-10,1.5,[0,-10],{k:'shore',sit:.12,stay:150}]],
  hello:["Eleven strokes. I'd meant to do twenty.","Give me a moment, my jaw's not working yet."],
  again:["I've got my toes back. Most of them."],
  now:{shore:["It's black when you're in it. It isn't dirty, you can see your feet, they're just a long way off and quite green.","There's a line about there, where it goes from cold to something else. I don't think it's got a word."]},
  self:["I do one every month. Somebody at work asked me why and I heard myself say the sandwiches."],
  bye:["Go and stand in the sun for me."]}]);
O('@-905,-1712',[
 {name:'Colm Tierney',hours:[[6.4,9],[17,19.6]],some:.7,look:{style:'beard',top:0xd9d0bc,legs:0x5a4a40,cap:0x6d6458,coat:1,scarf:0x3f6b66},
  at:[[0,1.4,[6,12],{k:'slope',stay:90}],[5,-1,[12,6],{k:'slope2',stay:50}]],
  hello:["Hoy. That's not for you, that's for the dog. He's gone down after them.","You came up the steep way."],
  again:["Hoy!"],
  now:{slope:["There's one stands off by herself every evening and looks at that hill over there. I went and looked at it with her. It's a hill.","When it goes quiet you count. When it's noisy you needn't."],slope2:["See there, how the grass is lying two ways? They were all here an hour ago."]},
  self:["I'm up five nights and down two. By the second night down I can't sleep, for the fridge."],
  bye:["Away with you. That was to you, that one."]}]);
O('@-1176,-462',[
 {name:'Oriel Tansy',hours:[[8,11.6],[15.4,17.8]],look:{style:'bun',top:0x8a6f9a,legs:0x5a4a40,cap:0xd9d0bc,skin:0xd9a57a},
  at:[[0,0,[2,0],{k:'row',pose:'lean',stay:50}],[5,3,[7,3],{k:'row',pose:'pluck',stay:50}]],
  hello:["The bees go round me now. I think they've put me down as a bush.","I can't smell it. Everyone says how lovely, and I say, is it? Since about the second week."],
  again:["You smell of it. I expect. People say."],
  now:{row:["You cut above the gray part. If you cut into the gray it sulks for a year.","It's for pillows, mostly. A lady buys the lot and sews it up, and I've slept on one, and I dreamed I was at work."]},
  self:["I wanted roses. The ground said no."],
  bye:["Shake your sleeve, you've got a passenger."]}]);
O('@1238,-560',[
 {name:'Barrett Nolan',hours:[7,9.4],some:.6,look:{style:'short',top:0xb0584a,legs:0x4f6f8f,pack:0x6a6458},
  at:[[-4.3,1,[-1,16],{k:'side',stay:80}]],
  hello:["Going down? No. You're walking. Sorry, I put my thumb out at anything.","Three so far. All going up."],
  again:["Four, and a tractor. He offered, but it was him and a pig."],
  now:{side:["I've had a job at the harbor since yesterday, and it starts today, and I'm here.","If you smile they think you want something. I do want something."]},
  self:["I was picking oranges, but it makes me itch. All up here. I thought it was love for a while."],
  bye:["If you see a car, talk me up."]}]);
O('@-1000,-166',[
 {who:'A tall girl with a pack',hours:[[8,9],[16,17.4]],look:{style:'long',top:0x3f6b66,legs:0x4a4550,pack:0xe0c070,h:.98},
  at:[[-13.2,10.1,[0,7.6]],[0,7.6,[13,4.4]],[13.4,4.3,[14,4]],[13.6,5.3,[0,8]],[0,8.6,[-13,11]],[-13,11.1,[-13,10]]],walk:1,pace:1.25,
  hello:["Yes?","I'm doing the bones."],
  again:["Ulna, radius. You're walking the wrong way for me."],
  now:{s0:["I do the arm going and the leg coming back. The foot's got twenty six. Nobody needs that many in a foot."]},
  self:["I'm leaving after the exams. I haven't said."],
  bye:["Patella. That's your knee."]}]);
// ---------- on the platforms ----------
// a station by its middle [x,z], the way the track runs, and how high the platform is: spots are [along, across, looking toward [along, across]]. Those with g:1 are down in the street by the stairs
const P=(x,z,ux,uz,y,L)=>{const t=(s,a)=>[+(s*ux-a*uz).toFixed(2),+(s*uz+a*ux).toFixed(2)];O('@'+x+','+z,L.map(v=>(v.at=v.at.map(([s,a,f,o])=>[...t(s,a),t(...f),v.g?Object.assign({},o):Object.assign({y},o)]),v)))};
P(-1286.1,294,.991,.136,6.72,[// Packers Slip
 {name:'Rolf Okonjo',hours:[7,8.8],look:{style:'short',top:0x7a90a8,legs:0x2f3540,cap:0x3a3f4d,skin:0x6b4531},
  at:[[-4.2,-1.24,[-4.2,3],{sit:.46,k:'bench',stay:300}]],
  hello:["Mm. Is it in?","I'm just shutting them. You can stand there, I don't mind."],
  again:["Mm?"],
  now:{bench:["Eleven till seven. I get the seat at the back, over the heater, and I'm gone by the bridge. The guard wakes me. He knows where."]},
  self:["Smell's worse to you than to me."],
  bye:["Mm. Yeah."]},
 {name:'Ottoline Strand',hours:[9.2,11],look:{old:1,style:'bun',top:0x7a4a6b,legs:0x4a4550,coat:1,bag:0xd9d0bc},
  at:[[5,.6,[5,5],{k:'edge',stay:60}],[5.8,-1.27,[5.8,3],{sit:.46,k:'seat',stay:80}]],
  hello:["Is that a smile or is it the wind?","It's herring. I know. It'll be a private carriage by the second stop."],
  again:["I've got it wrapped in three lots of paper and I can still hear it."],
  now:{edge:["I'm going to my sister's and I'm going to say nothing about the curtains.","If I stand just here the door opens just here."],seat:["Last time she met me at the station in a hat. She's got a hat for stations."]},
  self:["We're twins. She says she's older. She is, by a quarter of an hour, and she's never let it go."],
  bye:["Ta ta. Breathe out, dear, I'm downwind."]},
 {name:'Jacinta Salgado',hours:[17.6,20],look:{style:'long',top:0xb0584a,legs:0x3a3f4d,scarf:0xe0c070,skin:0xc98f6a},
  at:[[-1.6,.5,[-1.6,6],{k:'edge',stay:50}],[8.6,.4,[8.6,6],{k:'far',stay:30}]],
  hello:["Do I look all right from the back? I can't see the back.","If you're going in, sit in the front one, the light works."],
  again:["I should've worn the flat ones."],
  now:{edge:["There's five of us going, and four of them are late, and it's me that's got the money.","We go every Friday. Whatever day it is."],far:["You can see right into the cannery from here. My dad does the floors on the top. He danced with the mop once, when he knew I was stood here."]},
  self:["I pack from six. Forty tins a tray. If I shut my eyes I see tins, so I go dancing till I don't."],
  bye:["Wish me luck! With my feet."]}]);
P(-681,328.4,.98,-.2,5.69,[// Haywain Halt
 {name:'Desmond Purcell',hours:[6.6,7.8],look:{style:'short',top:0x5a5a78,legs:0x3a3f4d,coat:1,glasses:1,bag:0x6d523d},
  at:[[-1,-.5,[-1,-6],{k:'edge',stay:120}]],
  hello:["Good morning. Good morning. Yes.","It says forty. It's generally forty two."],
  again:["Good morning again."],
  now:{edge:["Third door. Left side. I like to have the river on my side in the mornings and I sleep on the way back.","There used to be a chap stood just there. Brown shoes. I suppose he's moved."]},
  self:["Claims. I read what people say happened. 'The tree had been there for some time.'"],
  bye:["Have a good day."]},
 {who:'An old woman with a bag on her knees',hours:[10,12.4],some:.7,look:{old:1,style:'bun',top:0x8a9a5a,legs:0x5a4a40,coat:1,bag:0xa8706a,h:.88},
  at:[[5.8,1.28,[5.8,-3],{sit:.46,k:'seat',stay:200}]],
  hello:["There's nothing in the bag.","Shh, shh, shh. Not you."],
  again:["It's my stomach. I've got a loud stomach."],
  now:{seat:["They charge full fare for a hen. Did you know that? The same as a person. And she doesn't even look out.","She's going to my grandson's. They've a balcony."]},
  self:["Don't lean over it like that, she'll think it's morning."],
  bye:["You didn't see me, and you didn't see Margaret."]},
 {name:'Cosmo Bright',hours:[14.8,16.4],look:{kid:.8,style:'afro',top:0xe0c070,legs:0x4a4550,pack:0x4f6f8f,skin:0x8a5a42},
  at:[[-8,-.4,[-8,-6],{k:'end',stay:40}],[8,-.4,[8,-6],{k:'end2',stay:40}]],
  hello:["I live there. That one, with the ladder. I could shout and they'd hear.","I've got a key. I've had it since Monday."],
  again:["Still got the key."],
  now:{end:["You can go one stop and come back on the same ticket if you don't get off. I've not done it. I'm just saying you could."],end2:["This plank bounces. All the others are just planks."]},
  self:["It's a real key. It does the back door. The front door's got another key and that's not till I'm twelve."],
  bye:["Later."]}]);
P(-491.9,263.8,.934,-.357,5.75,[// Halfmoon Yard
 {name:'Phineas Grew',hours:[[5.8,7.4]],look:{old:1,style:'beard',top:0x4f6f8f,legs:0x2f3540,coat:1,cap:0x2f3540},
  at:[[-4.2,-1.26,[-4.2,3],{sit:.46,k:'bench',stay:120}],[1,.4,[1,6],{k:'edge',stay:30}]],
  hello:["Nothing happened. You're going to ask. Nothing.","That's me finished. Good night."],
  again:["Good night. I said it, didn't I."],
  now:{bench:["I walk round eighteen sheds and I shine a light at each one. Four times. There was a fox at two and I shone it at him as well.","My feet are still going round."],edge:["They're all coming in and I'm going out. We nod. I don't know a single name."]},
  self:["I have my dinner at breakfast. My wife has her breakfast. She has the paper and I have a chop."],
  bye:["Sleep well. No, you won't, will you."]},
 {name:'Anselm Doyle',hours:[7.8,9],some:.6,look:{style:'short',top:0xd9d0bc,legs:0x3a3f4d,scarf:0x7a4a6b,h:1.03},
  at:[[7,.2,[7,6],{k:'edge',stay:30}],[2.6,.2,[2.6,6],{k:'edge2',stay:30}]],
  hello:["Is this tie straight? It goes left. It goes left by itself.","Nine sharp. They said nine sharp. Is there another kind?"],
  again:["I've read the letter again. It does say Tuesday."],
  now:{edge:["It's my brother's jacket, and he's got it with the pockets sewn shut, so I don't know what to do with my hands."],edge2:["Good morning, I'm Anselm. Good morning, Anselm Doyle. Morning! No."]},
  self:["Four years I've been carrying wardrobes down stairs, and now they want me to sit and answer a telephone."],
  bye:["Thanks. And now? Thanks."]},
 {who:'A man leaning by the stairs',g:1,hours:[12,14],look:{style:'short',top:0x8a9a5a,legs:0x5a4a40,cap:0xb0584a,skin:0xb97c56},
  at:[[-2.6,-7.4,[-2,-14],{k:'foot',stay:100}]],
  hello:["Nah.","Not today, mate."],
  again:["You again. Still nah."],
  now:{foot:["I'm on my lunch."]},
  self:["What do you want to know that for?"],
  bye:["Yep."]}]);
P(-282.4,187.6,.923,-.384,5.75,[// Ropewalk
 {name:'Hester Quennell',hours:[8,10],look:{style:'bun',top:0x3f6b66,legs:0x4a4550,bag:0x5a4a40,glasses:1},
  at:[[5.8,-1.28,[5.8,3],{sit:.46,k:'seat',stay:150}]],
  hello:["Sorry, was I humming? I had it in four and it's in three.","You don't happen to have a pencil. No. Nobody does, and I teach."],
  again:["It is in three. I'm so annoyed."],
  now:{seat:["All of them have got the same piece this morning, one after the other, and not one of them's got a thumb.","There's one boy who plays it wrong in such a nice way that I've stopped telling him."]},
  self:["I rent the room over the rope shop. They like it. They say it helps with the plaiting, except Thursdays."],
  bye:["Mind how you go. One, two, three. See?"]},
 {name:'Big Lorna Teague',hours:[16,18.4],look:{style:'short',top:0xd98b3a,legs:0x4a5a4a,h:1.07,skin:0xd9a57a},
  at:[[-2.4,.4,[-2.4,6],{k:'edge',stay:60}],[-4.2,-1.26,[-4.2,3],{sit:.46,k:'bench',stay:60}]],
  hello:["You're letting everybody on first, are you? They'll walk right over you.","My arms are coming off. Look, they're about a foot longer than this morning."],
  again:["That one was full. I'd have gone in with a shoehorn."],
  now:{edge:["My boy's cooking tonight. He rang me at work to ask what an onion looks like when it's done."],bench:["If I sit I won't get up. There, I've sat."]},
  self:["Sacks. Sugar in the morning, salt after dinner. You don't want to lick your lips till you know what time it is."],
  bye:["In you get, love, elbows out."]}]);
P(-106.2,-179.9,.318,-.948,5.75,[// Tariff Street, downtown
 {name:'Cyril Ambrister',hours:[17,19],look:{style:'short',top:0x4a4550,legs:0x3a3f4d,coat:1,cap:0x4a4550,bag:0x6d523d,skin:0x8a5a42},
  at:[[1.4,-.5,[1.4,-6],{k:'edge',stay:40}],[8,-.4,[8,-6],{k:'end',stay:40}]],
  hello:["Forty people in that office and one kettle.","If I get this one I'm home for the bath. If I get the next one she's asleep."],
  again:["They're holding it. Why are they holding it?"],
  now:{edge:["She's eight months. She's got a way of putting her whole hand on your nose.","I left my umbrella upstairs. I leave it there every day, actually, I've got six of them up there."],end:["There's a man works in that building over there who's on the telephone all day long, and I know for a fact there's nobody on the other end. I was at school with him."]},
  self:["I add up what other people have added up."],
  bye:["Excuse me. Excuse me, this one's me."]},
 {name:'Verity Shaw',hours:[12,13.8],look:{style:'long',top:0xe0c070,legs:0x5a5a78,hair:0x7a5236},
  at:[[5.8,1.26,[5.8,-3],{sit:.46,k:'seat',stay:200}]],
  hello:["I'm not going anywhere, I just have my lunch up here.","Cheese. Do you want half? I never finish it."],
  again:["That's two I haven't got on."],
  now:{seat:["Downstairs it's all elbows. Nobody looks at you on a platform. They think you're waiting.","There's a lady in green who gets on about now, and ten minutes later she's back with a cake."]},
  self:["I'm at the glove counter. People put one on, and then they hold the hand out, and look at it like it's somebody else's."],
  bye:["Is that clock right? Oh, blast. See you."]},
 {name:'Milo Strickland',g:1,hours:[7,9.4],look:{style:'short',top:0xb0584a,legs:0x4a4550,cap:0x8a6f55,apron:0x6d523d,h:.9},
  at:[[2.6,7.6,[4,14],{k:'foot',stay:80}]],
  hello:["Shine? You've got nice ones under there somewhere.","Mind the bottom step, it's higher than it wants to be."],
  again:["They've gone dull again. That's the walking does that."],
  now:{foot:["Everyone trips on that one. That one there. Then they look round at it, like it did it.","Bankers have terrible heels. It's from leaning back."]},
  self:["I kneel. My cousin does the hotel, and they gave him a stool, and he's gone soft."],
  bye:["Up you go. Pick your feet up."]}]);
P(168.7,-396.1,.993,-.12,5.75,[// Lantern Street
 {name:'Delphine Roy',hours:[22,24.6],look:{style:'afro',top:0x7a4a6b,legs:0x2f3540,scarf:0xd9d0bc,skin:0x6b4531,h:1.02},
  at:[[-4.15,1.34,[-4.15,-3],{sit:.46,k:'bench',stay:200}]],
  hello:["Did you see it or are you just out?","Don't make me laugh, I've got one note left and I need it for tomorrow."],
  again:["Gus fell off the back of the stage and carried on. You could hear him under there, keeping time."],
  now:{bench:["There were eleven people. Usually it's six.","I've got my shoes in my bag and my other shoes on, and I've still got feet."]},
  self:["My mother thinks I'm in a choir. I am, in a way. It's me."],
  bye:["Night, baby. Get home."]},
 {name:'Gus Halloway',hours:[22,24.6],look:{style:'bald',top:0xd9d0bc,legs:0x3a3f4d,coat:1,skin:0xf0c9a4,glasses:1},
  at:[[-3,.5,[-4.1,1.3],{k:'by',stay:200}]],
  hello:["Is there blood? She says there isn't. She's being kind.","I never stopped. I'd like that known. Two bars, on my back, and I never stopped."],
  again:["I think it's the elbow. It only hurts on the off beat."],
  now:{by:["She held that one note and I looked up at her and I thought, where's the floor.","The man on the door clapped. He's not supposed to clap."]},
  self:["Days I'm in a bank. I don't fall off anything there."],
  bye:["Good night. Do I look pale?"]},
 {name:'Teddy Marchetti',hours:[16.4,18],look:{style:'short',top:0x2f3540,legs:0x2f3540,scarf:0xb0584a,h:1.1},
  at:[[6,-.3,[6,-6],{k:'edge',stay:60}]],
  hello:["Watch your back, please. Sorry. Habit.","I open doors. I've got one shoulder bigger than the other, if you look."],
  again:["You can go through. Joke."],
  now:{edge:["Rich ones don't look at you, poor ones say thank you, and the drunk ones tell you about their brother.","Eight hours on the one mat. They changed the mat in March."]},
  self:["I grow sweet peas. Nobody down there knows that. I've got a photo of them if you want."],
  bye:["Evening, sir. Madam. Whichever."]}]);
P(375,-360.4,1,.02,5.75,[// Bushel Street
 {name:'Philomena Garrick',hours:[7.2,8.6],look:{style:'short',top:0x8a9a5a,legs:0x4a4550,bag:0x7a4a6b,glasses:1,coat:1},
  at:[[-4.1,-1.48,[-4.1,3],{sit:.46,pose:'draw',k:'bench',stay:200}]],
  hello:["'The river is wet because it is a river.' I mean, he's not wrong.","Twenty nine of these, and I've done four. I'll do the rest on the bridge and they'll all get wobbly ticks."],
  again:["Seventeen. This one's written it in a circle."],
  now:{bench:["I asked them what they'd take to an island. Nearly all of them put a mother. One put his mother's knife.","I used a green pen because red upset them. Now green upsets them."]},
  self:["I've got the same class my aunt had, in the same room. She left her initials in the desk. I've added mine. I shouldn't have."],
  bye:["Off to it. Tuck your shirt in. Sorry."]},
 {name:'Arlo Wick',hours:[9,10.6],some:.7,look:{kid:.72,style:'short',top:0x4f6f8f,legs:0x5a4a40,scarf:0xe0c070,pack:0x8a9a5a},
  at:[[5.7,-1.18,[5.7,3],{sit:.46,k:'seat',stay:120}],[5,.7,[5,6],{k:'edge',stay:30}]],
  hello:["I'm going on my own. She's down there pretending to look at apples.","It's five stops and then it's Grandad."],
  again:["She's still there. She's bought the apples."],
  now:{seat:["I've got it on my hand. Look. And on the other hand, in case.","I've got a sandwich for if it goes wrong."],edge:["You stand behind the line. I'm behind it. I'm really behind it."]},
  self:["I've done it before but there was a grown up attached."],
  bye:["Okay. Bye. Is that it? That's it. No."]},
 {name:'Sybil Oduya',g:1,hours:[[9,12],[15,17]],look:{old:1,style:'short',top:0xb0584a,legs:0x4a4550,apron:0xd9d0bc,scarf:0x8a9a5a,skin:0x6b4531},
  at:[[4.4,-7.6,[4,-14],{k:'foot',stay:90}]],
  hello:["Everybody comes down those with a face on. I look at shoes instead.","My daughter's on the next one. Or the one she says is the next one."],
  again:["That wasn't it. That was a man with a lamp."],
  now:{foot:["She said green coat. I've seen four green coats and I've waved at every one of them.","There's a pie in at home. It'll be black by now, and she'll say it's how she likes it."]},
  self:["I only live round there. I could wait at home. But then I'd be at home, listening."],
  bye:["All right, my dear."]}]);
P(627.6,-649,.302,-.953,5.75,[// Ridge Road, the end of the line
 {who:'A man who has slept past his stop',hours:[18.6,21.4],some:.7,look:{style:'short',top:0x7a90a8,legs:0x4a4550,coat:1,skin:0xe3b48f,hair:0x7a5236},
  at:[[-4.2,-1.27,[-4.2,3],{sit:.46,k:'bench',stay:200}]],
  hello:["Where's this?","I was going to Ropewalk. I shut my eyes at Ropewalk."],
  again:["I've had a look over the edge. It's all grass."],
  now:{bench:["This is the second time this week. The driver said hello to me by name.","My soup's on a table somewhere over there with a plate on top of it."]},
  self:["It's quite nice. I'm not saying I meant to."],
  bye:["Wake me if it comes. I'm joking. Do, though."]},
 {name:'Orla Beckwith',hours:[15.2,17.6],look:{kid:.84,style:'tail',top:0xd9d0bc,legs:0x4a4550,cap:0xb0584a,h:.86},
  at:[[5.6,.6,[5.6,6],{k:'edge',stay:40}],[5.8,-1.22,[5.8,3],{sit:.46,k:'seat',stay:50}]],
  hello:["Nine four. Nine FOUR.","I caught it. With this hand. It's gone purple, do you want to see?"],
  again:["You should've seen it. It was going over. It was going to be gone."],
  now:{edge:["I'm going to walk in and say nothing. And they'll say how was it, and I'll say fine."],seat:["Bridie dropped two and she cried in the dugout, and I gave her my orange. So then I didn't have an orange."]},
  self:["Left field. Nothing happens in left field for about a month and then it all happens."],
  bye:["Nine four!"]},
 {name:'Wendell Ashcombe',hours:[9.4,11.6],look:{old:1,style:'short',top:0x8a9a5a,legs:0x5a4a40,cap:0xd9d0bc},
  at:[[8,.4,[8,6],{k:'end',stay:90}]],
  hello:["First one down's always got a bee in it. I don't know where he gets on.","Are you for the ball ground? There's nobody there. It's lovely."],
  again:["I've let one go. I wasn't ready."],
  now:{end:["That's where it stops. You can see the two bits of rail and then a bush.","I'm off to see about seed. Nine bags for the outfield. The goalposts chaps come in winter and dance on it."]},
  self:["I cut it in stripes. They don't need stripes. They play just as badly on it plain."],
  bye:["Go steady on the steps."]}]);
// ---------- Stair ----------
O('b780.0',[
 {name:'Barnabas Quill',hours:[9,12.4],look:{old:1,style:'short',top:0x6a6458,legs:0x4a4550,cap:0x3f6b66,coat:1},
  at:[[-4.6,2.4,[-8,3],{k:'arch',stay:60}],[-4.8,-1.4,[-8,-1],{k:'arch2',stay:40}]],
  hello:["Feel that. You can't, I've got nothing in my hand, but you know what I mean. Greasy. Good greasy.","If a man tells you it's nine pounds, it's eight and a wet morning."],
  again:["He's come up to eleven. I've gone and looked at the sky for a while."],
  now:{arch:["There's a fellow stopping at the inn wants my gray. He comes by every ten minutes and looks at the clock, and there isn't a clock on this side."],arch2:["You keep out of the draft here. It comes round that corner off the top and it'll take your sale sheet to the bottom road."]},
  self:["I've bought off that family since the father. You could hear him laugh from the mill, the father. The son does it all on paper."],
  bye:["Good day to you. Eleven! He'll have to do better than eleven."]},
 {name:'Una Skerritt',hours:[7,8.4],look:{style:'bun',top:0x7a90a8,legs:0x4a4550,apron:0xd9d0bc},
  at:[[-1.09,-7.43,[-2.2,-6.5],{k:'floor',pose:'sweep',stay:40,y:9.77}],[1.9,-6.62,[4.5,-6],{k:'floor',pose:'sweep',stay:40,y:9.77}]],
  hello:["Lift. Other one. Thank you.","You'd think with that much of it lying about I'd have made myself a pillow."],
  again:["Lift."],
  now:{floor:["Every bit of fluff in this town ends up against that post, and so do I at half past seven."]},
  self:["School after this, and then the savings room. They've got carpet."],
  bye:["Go on, it's dry. It's dry there."]}]);
O('@338.6,-1993.6',[
 {name:'Prosper Lindqvist',hours:[13,15.6],look:{old:1,style:'beard',top:0x4f6f8f,legs:0x5a4a40,cap:0x5a4a40},
  at:[[.35,-.25,[-1.7,-3.6],{sit:.46,k:'bench',stay:200}]],
  hello:["I'm here because there's nine of them in there and two chairs with backs.","Do you play the flute? No? Good."],
  again:["Four of them have come out looking for me and I kept still."],
  now:{bench:["The well's never been dry, but the bucket's been down it twice, and so has my hat, and so has my brother's boy, by the ankles.","You get the smith from here, when he's going. One, one, two. If it's one, one, one he's cross."]},
  self:["I wove till my eyes went. Now I hold the baby. There's generally a baby."],
  bye:["If anyone asks you, I went uphill."]}]);
O('b786.1',[
 {name:'Concetta Dunnock',hours:[8,11],look:{style:'bun',top:0xb0584a,legs:0x5a5a78,apron:0xd9d0bc,skin:0xc98f6a},
  at:[[-2.25,1,[-1,1],{k:'basin',pose:'lean',stay:60,y:8.87}]],
  hello:["No, you put the blue in LAST, Peg. Look at them. Look at his collars.","Morning. Watch the wet."],
  again:["She's put it in first again. I'm not saying a word."],
  now:{basin:["It comes out of the hill that cold it bites. You get used to it, about Wednesday.","We had a machine. It walked across the kitchen and it got as far as the door, and I thought, no."]},
  self:["Six shirts, and he can only wear the one."],
  bye:["Bye, love. Peg! PEG. Rinse."]},
 {name:'Peg Mossman',hours:[8,11],look:{old:1,style:'short',top:0x8a9a5a,legs:0x4a4550,apron:0x7a90a8,h:.88},
  at:[[-2.25,-.75,[-1,-.75],{k:'basin',pose:'lean',stay:60,y:8.87}]],
  hello:["I'm deaf on that side. She thinks I'm deaf on both.","I like them a bit blue."],
  again:["Has she stopped?"],
  now:{basin:["This one's not even mine. I found it on the line and I thought, well, it's here.","Sheets on a Monday, and Monday's always the best drying, and don't ask me how it knows."]},
  self:["I do my own, and I do the chapel's, and there's a gentleman at the boarding house who leaves me a bun."],
  bye:["Yes, yes. What did you say?"]}]);
O('b790.0',[
 {name:'Jorund Eklund',hours:[[9.4,12],[14,16.4]],look:{style:'short',top:0xe0c070,legs:0x4a5a4a,h:1.05,skin:0xf0c9a4,hair:0xa87a4a},
  at:[[2.6,3.8,[1,2],{k:'frame',pose:'work',stay:50}],[4.4,4.6,[2,0],{k:'frame2',stay:40}]],
  hello:["It has to be tight like a drum, or you get a skirt with a belly in it already.","Don't put your hand there. There's a hook. There's a hook there too."],
  again:["Forty hooks up, forty hooks down. That's one."],
  now:{frame:["They shrink it so it's thick, then they give it to me so it's wide. I said to them, couldn't you all agree?"],frame2:["Wind helps, if it's a small wind. A big wind and I'm running down the bottom road after nine yards of brown."]},
  self:["That's a hook, that's a hook, that's a hook, and that one's a dog."],
  bye:["Out by the gap, please. Sideways."]}]);
O('@375.6,-2017.6',[
 {name:'Mirren Harrow',hours:[[10.4,11],[12.6,13.6],[15.2,16.2]],look:{kid:.64,style:'long',top:0xd98b3a,legs:0x4a4550,hair:0xa87a4a},
  at:[[-.1,.4,[3,2.6],{sit:.46,k:'bench',stay:40}],[2.4,3.4,[-3,2.6],{k:'tree',stay:20}]],
  hello:["We're doing horses. I'm the front.","You can be a fence."],
  again:["Agnes has gone in. She's got a nosebleed, but only one side."],
  now:{bench:["You've got to touch the tree, the bench and the trough and not breathe.","Miss said I can't bring the lamb again. He sat on the map."],tree:["If you look up in there and go round and round, the whole school falls over."]},
  self:["I've got a tooth in a matchbox. It isn't mine, I swapped."],
  bye:["You have to say 'over' or it doesn't count."]},
 {name:'Dougal Penhale',hours:[[10.4,11],[12.6,13.6],[15.2,16.2]],look:{kid:.7,style:'short',top:0x4f6f8f,legs:0x5a4a40,scarf:0xb0584a},
  at:[[-5.4,5.8,[-3,2.6],{k:'tree',stay:18}],[3.4,-1.4,[8,-3],{k:'out',stay:18,via:[[-1,6.4],[2.6,3]]}],[-7,-1.4,[-3,2.6],{k:'tree',stay:18}]],loop:1,
  hello:["Can't talk, I'm being chased.","Is she behind me?"],
  again:["Am I winning?"],
  now:{tree:["She's a horse, so she can't do stairs. That's the rule."],out:["Ours is up there, and my cousin's is stuck on the side of it, and we've only got one chimney so when they have fish we have fish."]},
  self:["I'm fastest in the school, except for Nan Yarrow and Nan Yarrow's sister."],
  bye:["Gangway!"]}]);
O('@344.6,-2009.5',[
 {name:'Lucasta Wray',hours:[10,12],look:{style:'long',top:0x5a5a78,legs:0x3a3f4d,coat:1,bag:0xb0584a,scarf:0xe0c070,skin:0x8a5a42},
  at:[[.05,.36,[-4,-.2],{sit:.46,k:'bench',stay:150}]],
  hello:["Buttons, needles, elastic. I'm not selling, I'm sitting. I sell from two.","There isn't a flat yard in this whole town, is there? My calves are like stone."],
  again:["I've eaten both my buns. The second one was for the afternoon."],
  now:{bench:["I've got a case that weighs what I weigh. A man helped me with it once. He got as far as the chemist, and he's still there, he married her.","They'll all come out at two. They'll say they don't need anything, and then they'll go through every single drawer."]},
  self:["Twelve towns, one after the other, then the first one again. My plants at home are dead, I should think."],
  bye:["Goodbye. You've a button going. Second one down."]}]);
O('@328.7,-1998',[
 {who:'A boy waiting for the bread',hours:[5.8,7],look:{kid:.76,style:'wild',top:0x8a8070,legs:0x4a4550,coat:1},
  at:[[.6,1,[-2,-4],{k:'door',stay:100}]],
  hello:["It's not open. It's never open. It just comes out.","Have you got a penny? I've got one. I just wondered."],
  again:["Nearly. You can smell it's nearly."],
  now:{door:["You knock twice and a hand comes out with it. I've never seen the rest of him.","I get the end of one for carrying it. I eat it on the steps, or my sister counts."]},
  self:["I do this, and the coal, and then it's school."],
  bye:["Mm. Bye."]}]);
O('@380.7,-1957.3',[
 {name:'Honor Tolliver',hours:[10,11.6],some:.5,look:{style:'bun',top:0x3f6b66,legs:0x4a4550,scarf:0xd9d0bc,bag:0x4a4550,glasses:1},
  at:[[.4,.8,[1,-3],{k:'door',stay:60}],[-3.4,.6,[-3,-3],{k:'window',stay:30}]],
  hello:["I have the key, it's quite all right.","Do you smell damp, or is that me?"],
  again:["One of the clocks was going. I don't like that. I didn't wind it."],
  now:{door:["I open the front and I open the back and I stand in the middle, and it all goes past me. Then I shut it up again till next month."],window:["They left the table laid. Four places. I dust round the forks."]},
  self:["They send me a card at New Year and an envelope. The envelope's got smaller."],
  bye:["I'll just turn the taps on a minute, and then I'm done."]}]);
O('@334.1,-2031.4',[
 {name:'Greer Mayhew',hours:[[11,11.9],[16.4,17.2]],look:{style:'short',top:0x2f3f5a,legs:0x2f3540,cap:0x2f3f5a,h:1},
  at:[[.6,1.2,[6,4],{k:'step',stay:60}]],
  hello:["Eleven minutes, and then it's down the hill again with the brakes singing.","I'm not on duty. If you've a question about the bus, I'm not on duty."],
  again:["Nine minutes."],
  now:{step:["There's a sheep who gets on at the third bend. She doesn't pay. I put her off at the bridge and she's there again next day.","I leave the engine a bit to think about things."]},
  self:["My ears go every time. I've been swallowing up and down that road since I was twenty."],
  bye:["Four minutes. Right. Hat."]}]);
O('@346.5,-2047.6',[
 {who:'A man doing his shoelace',hours:[16.6,18],some:.6,look:{style:'short',top:0x7a4a6b,legs:0x3a3f4d,coat:1,skin:0xb97c56},
  at:[[0,.4,[4,-2],{k:'slope',pose:'lean',stay:60}]],
  hello:["Go round, I'll be a minute.","It's not the lace. I'm having a rest and I don't want them to see me having a rest."],
  again:["Still the lace."],
  now:{slope:["A hundred and nine steps from my door to hers. I've come to supper every Sunday and I've never once arrived able to speak."]},
  self:["There's a potato pie up there. It's what gets me past the chapel."],
  bye:["You go ahead. Don't look back."]}]);
O('@367.9,-2105.7',[
 {name:'Ewan Birdsall',hours:[6.8,8.4],look:{style:'beard',top:0xb0584a,legs:0x4a5a4a,cap:0x4a4550,scarf:0xd9d0bc},
  at:[[1,1.4,[6,-10],{k:'gate',stay:60}],[1.6,-4,[6,-14],{k:'gate',stay:30}]],
  hello:["Can you see white, up there on the left? Is that sheep or is that last winter?","You're out early, or you're out late."],
  again:["It moved. So it's sheep."],
  now:{gate:["They come down by themselves if you leave them, only they come down into the Westons' beans.","After here it's just the road, and then the poles, and then it's nothing that needs shutting."]},
  self:["My brother's in the city. He rings on Sundays to ask what it's doing up here, and I tell him, and he says it isn't doing that there."],
  bye:["Aye. Mind the ice in the shade. There's always a bit."]}]);
// ---------- the cannery town ----------
O('b838.2',[
 {name:'Cornelia Boyle',hours:[7,8.4],look:{style:'tail',top:0x6fa08f,legs:0x4a4550,bag:0x5a4a40,skin:0xe3b48f},
  at:[[-3.4,1.4,[-6,8],{k:'turn',stay:80}]],
  hello:["If it's Raymond driving, he'll go without you if you're looking for your change.","Have you got the right money? They sigh if you haven't got the right money."],
  again:["It isn't Raymond. I can tell by how long it's not here."],
  now:{turn:["I do the hospital, floors four and five. Four's babies and five's knees. You can hear four from five.","The seagull's always here. He takes the number three."]},
  self:["I got off a stop early once and walked through a street I'd never seen, and it had a shop that only did zips."],
  bye:["That's him. That IS Raymond. Raymond!"]}]);
O('@-1389,228.2',[
 {name:'Abner Pike',hours:[[9,12],[15,17]],look:{old:1,style:'short',top:0x4a4550,legs:0x5a5a4a,cap:0x4f6f8f,skin:0xf0c9a4},
  at:[[.42,.09,[0,4],{sit:.46,k:'bench',stay:250}]],
  hello:["That's fourteen lorries, and every one of them wants a wash.","Were you on the late boat? You've got the look of someone who was on the late boat."],
  again:["Fifteen."],
  now:{bench:["That gull there's had my sandwich, my other sandwich and a glove.","You could tell the time by this road when there were two lines running. Now you'd want a watch."]},
  self:["I had a finger off in the seamer in the first year, and they gave me a week and a tin of the fish."],
  bye:["Off you go. If you see one with a dog in the front, that's my nephew."]}]);
O('@-1383,262.4',[
 {name:'Hollis Reed',hours:[14.6,16.2],look:{style:'short',top:0x4f6f8f,legs:0x2f3540,cap:0xd9d0bc,h:1.03},
  at:[[.07,.4,[-4,1],{sit:.46,k:'bench',stay:120}]],
  hello:["Don't sit there, that's Eddie's. He's just gone to look at a coat.","Two minutes past. She's still two minutes past."],
  again:["He's bought the coat. It doesn't close."],
  now:{bench:["Everybody crosses here at three. If you owe someone, you go round by the ice house.","My ears take an hour to come back. If you're saying something, say it at four."]},
  self:["I'm on the lids. The lid comes, the lid goes. I've got a boy who asks me what I made today and I say lids."],
  bye:["See you. What? See you."]}]);
O('@-1393,246',[
 {name:'Minerva Falk',hours:[[17,19.6]],look:{style:'wild',top:0x8a9a5a,legs:0x4a4550,scarf:0xb0584a,coat:1,hair:0x8b8078},
  at:[[-.4,.1,[1,4],{sit:.46,pose:'draw',k:'bench',stay:200}]],
  hello:["Keep walking, keep walking, I'm getting your legs.","No, you can't see. It's mostly hats."],
  again:["Oh, you came back the other way. That's no good to me, you've got a different front."],
  now:{bench:["I do them as they come off. Forty seconds each. By the time they know I'm looking, they've got a face on and it's over.","There's one carries his tin on his head. I've got him eleven times, and his hands are different in every one."]},
  self:["I did boots for a paper once. Drawings of boots. It paid the gas."],
  bye:["Go on. Slowly, if you can."]}]);
O('b860.0',[
 {name:'Tavish Ness',hours:[4,8.6],look:{style:'beard',top:0xe0c070,legs:0x2f3540,cap:0x3f6b66,h:1.05},
  at:[[-9.6,2.4,[-6,1],{k:'crates',pose:'work',stay:50,y:.63}],[-12,3.4,[-14,1],{k:'net',pose:'fix',stay:30,y:.6}]],
  hello:["Slippy there. And there. All of it, it's slippy.","Two ton and a boot."],
  again:["You're stood in the ice."],
  now:{crates:["Ice, fish, ice, fish. I've forgotten what warm fingers are for.","That's not a big one. That one's only got a big face."],net:["My brother'll say he did this. He holds the light and he calls it doing it."]},
  self:["I sleep one till eight. The kids have a rope on my door handle with a bell, and it's so they know, not so I know."],
  bye:["Hold that rail. Other hand. It's wet."]},
 {name:'Alby Vasquez',hours:[15.4,18.4],look:{kid:.7,style:'short',top:0xd9d0bc,legs:0x4f6f8f,skin:0xb97c56},
  at:[[2,10,[2,22],{k:'sand',stay:40}],[10,9.4,[14,22],{k:'sand2',stay:30}]],
  hello:["I've got a hole there and a hole there and I'm going to join them up.","My mum's in the tins. She can wave from the third window but only quick."],
  again:["The first hole's gone. I'm saying it's there, though."],
  now:{sand:["If you dig till it's wet you get sea, and if you dig after that you get more sea."],sand2:["You're standing on it. That was the road."]},
  self:["I'm allowed to here but not to the anchor.","Do you know how to stop a fish smell? Lemons. Then you smell of fish and lemons."],
  bye:["Go that way. Not over the town."]}]);
O('b861.0',[
 {name:'Rosalind Bankole',hours:[15.6,18.4],look:{kid:.86,style:'afro',top:0xd98b3a,legs:0x4a4550,h:.9,skin:0x6b4531},
  at:[[0,3,[-1,9]],[2.4,-2,[2,-8]],[-1.4,-6.6,[1,-8]],[-2.4,2,[-2,8]]],walk:1,pace:1.8,
  hello:["You're on the court. This is the court.","Three all. He says four, three."],
  again:["Five, three. It is. Ask the wall."],
  now:{s0:["You can only score from past that crack. The crack used to be shorter.","He never passes. I could be on fire, and he'd never pass."]},
  self:["I've grown since the summer. My arms went first."],
  bye:["Heads!"]},
 {name:'Emil Zielinski',hours:[15.6,18.4],look:{kid:.84,style:'short',top:0x7a90a8,legs:0x3a3f4d,h:.86,hair:0xa87a4a},
  at:[[-1,7,[0,0]],[1.6,1,[2,-6]],[1,-7,[-1,0]],[-2.8,-2,[-3,4]]],walk:1,pace:1.9,
  hello:["FOUR, three.","Was that in? You saw it. You did see it."],
  again:["She's cheating with her elbows."],
  now:{s0:["Did you see that? From there! Nobody saw it."]},
  self:["My dad says he'll fix the hoop when he's got a ladder, and when he had a ladder he said when he's got a day."],
  bye:["Got to go, got to go, she's got it!"]}]);
O('b862.0',[
 {name:'Henrike Lindgren',hours:[[7.4,9.6],[17,19]],look:{old:1,style:'bun',top:0xa8706a,legs:0x5a4a40,apron:0x8a9a5a},
  at:[[3,3.6,[5,5.4],{k:'beans',pose:'pluck',stay:50}],[-5,3,[-4,6.4],{k:'bed',pose:'lean',stay:40}]],
  hello:["He puts his out too early and then he comes and looks at mine.","Fish heads. You dig them in deep, or you've got every cat in the street."],
  again:["Another handful. We had beans last night as well."],
  now:{beans:["The trains shake them. You'd think it'd do harm. Look at the size of that."],bed:["It's all cinders under here. My father brought the earth in on Sundays, in his cap, more or less."]},
  self:["I don't like beans, as a matter of fact. I like growing them."],
  bye:["Take that. It's only a bean."]},
 {name:'Walter Orr',hours:[[17,19]],look:{old:1,style:'bald',top:0x5a5a78,legs:0x4a4550,glasses:1},
  at:[[-7,-1.6,[-8,-4],{k:'shed',stay:60}],[-2,1,[3,4],{k:'over',stay:40}]],
  hello:["I'm just seeing how she's doing hers. I'm not copying.","Evening. Mine are resting this year."],
  again:["She's got them on string. String! I used wire."],
  now:{shed:["I come down here to water, and I sit in the shed, and it's a very good shed."],over:["She'll give me some. She always does. I say oh, no, no, and I've got the bag in my pocket."]},
  self:["Everything I put in comes up as marrow."],
  bye:["Yes. Well. Wire next year. No, string."]}]);
O('@-1294.5,280.4',[
 {name:'Philbert Costa',hours:[11,13.4],look:{style:'short',top:0x2f3f5a,legs:0x2f3540,cap:0xb0584a,skin:0xc98f6a,old:1},
  at:[[.4,-.15,[-.7,-4],{sit:.46,k:'bench',stay:150}]],
  hello:["Nothing till the ten past, and then it's the mail and a crate of pigeons.","I carry. I'm sat down, but I carry."],
  again:["The pigeons came. They weren't happy."],
  now:{bench:["A lady came with eleven hatboxes once, and she tipped me out of the smallest one. Green. I wear it Sundays.","You see how they get off. The ones who look left first are from here."]},
  self:["Strong back, bad teeth. My father had it the other way about, he was a singer."],
  bye:["No bags? All right. Go easy."]}]);
O('@-1303.6,284.6',[
 {who:'A man outside the Last Boat',hours:[21.5,24.8],look:{style:'beard',top:0x7a4a6b,legs:0x3a3f4d,coat:1,h:1.04},
  at:[[1.8,.5,[4,8],{k:'door',stay:80}]],
  hello:["Just getting some air. There's none in there, they've been using it.","Which way's Shift Street? No, don't tell me. I live on it."],
  again:["Still air."],
  now:{door:["They're singing the one about the harbor girl, and there's eighteen verses, and I know them all but not in the order.","It's a lovely night. Is it? I can't feel my face."]},
  self:["I said one. I did have one. It was the first one."],
  bye:["Night, night, night."]}]);
O('@-1397.1,291',[
 {name:'Beulah Garrido',hours:[[6,11]],look:{style:'short',top:0x5a4a40,legs:0x4a4550,apron:0x8a6f55,scarf:0xd9d0bc,skin:0xa56a48},
  at:[[0,.4,[0,-4],{k:'smoke',pose:'work',stay:60}],[6,-.4,[7,-4],{k:'smoke2',stay:40}]],
  hello:["Oak. Not pine. If it's pine you're eating a cupboard.","My eyes always look like this. I haven't been crying since June."],
  again:["Go on, stand that side, it's following you."],
  now:{smoke:["You want it slow. If it's pouring out you've lost it. It ought to look like someone thinking of having a cigarette.","Four hundred in this one, by the tails."],smoke2:["Dogs come from the far end of town and stand there with their eyes shut."]},
  self:["I got on the train to the city, and the whole carriage got hungry. I heard them."],
  bye:["You'll smell of it now till Sunday. Say you've been to a wedding."]}]);
O('@-1325,331.4',[
 {name:'Isidore Hale',hours:[8,10.5],some:.7,look:{style:'short',top:0xb0584a,legs:0x4a5a4a,cap:0xe0c070,bag:0x5a4a40},
  at:[[.8,0,[-3,1],{k:'door',stay:40}],[2,6.8,[-2,9],{k:'door2',stay:40}]],
  hello:["I'm doing meters. You haven't seen a meter?","They all say 'mind the dog', and I've never met a dog in this street."],
  again:["That one said come back at ten. It's what he said last month."],
  now:{door:["They built them all the same, so the meter's in the same place in every one, except this one, where it's behind the bath."],door2:["She gives me soup and she's got the lowest bill in the row. I've written a question mark."]},
  self:["I do four hundred doors a week. My own's got a bell that doesn't work."],
  bye:["Next. Next. Right."]}]);
O('@-1284.2,271.8',[
 {name:'Fausta Marquand',hours:[4,6.4],look:{style:'bun',top:0x4f6f8f,legs:0x3a3f4d,apron:0xe0c070,h:.96,skin:0xd9a57a},
  at:[[0,0,[4,.2],{k:'market',pose:'work',stay:60}]],
  hello:["Six cod, SIX, not sixteen. Did you hear sixteen? He heard sixteen.","Eyes clear, gills red, and don't let him tell you about the ice."],
  again:["He's got a truck of it now and nobody to cook it."],
  now:{market:["You hold up fingers, you don't shout. If you shout, you've bought it.","They switch the big lamps off about six, and then you see what you've bought."]},
  self:["I cook at the Anchorage. Fourteen men, and thirteen of them don't like fish."],
  bye:["Out of the way, love, that's a barrow."]}]);
// ---------- the crossroads ----------
O('b890.0',[
 {name:'Tabitha Goodnough',hours:[7.4,10],look:{style:'bun',top:0xd9d0bc,legs:0x5a4a40,cap:0x8a9a5a,apron:0xb0584a},
  at:[[-8,7.6,[-10,6],{k:'pump',pose:'work',stay:40}],[3.4,6.2,[1,0],{k:'side',pose:'sweep',stay:40,via:[[-3,7]]}]],
  hello:["It coughs, and then it spits, and then it's water.","Is it Saturday? It isn't, is it? Then who's put a table out?"],
  again:["Nearly had it. It was at the spitting."],
  now:{pump:["Forty two pulls to a bucket. My arm on this side is my market arm.","There's a tap at home. It's brown."],side:["I sell pies from that post to that post. She sells pies from that post to the end. We've not tasted each other's."]},
  self:["Dust in the butter, dust in the bed. I moved here from a wet place, so I'm not complaining. I am, but not about that."],
  bye:["Go round, it's muddy. It's the only mud we've got."]},
 {name:'Clyde Burdett',hours:[[16.6,19.6]],look:{old:1,style:'short',top:0x7a90a8,legs:0x6a6458,cap:0xd9d0bc},
  at:[[-6,-6.2,[-10,-14],{k:'corner',stay:120}]],
  hello:["Be a wind by dark.","That's Harlan's truck. That's not Harlan."],
  again:["Told you. Wind."],
  now:{corner:["You stand here long enough and everybody you know comes by. And then you know where everybody is and you can go home."]},
  self:["I'm fine."],
  bye:["Yep."]}]);
O('b901.0',[
 {name:'June Applewhite',hours:[15.8,18],look:{kid:.62,style:'tail',top:0xe0c070,legs:0x4a4550},
  at:[[-5.35,1.67,[-2.47,-3.31],{k:'cloth',pose:'lean',stay:50,y:4.6}],[-7.32,-.51,[-2.47,-3.31],{k:'cloth2',pose:'lean',stay:40,y:4.57,via:[[-6.4,.9]]}]],
  hello:["There's a white one looking at me.","You've got to put your eye right in the gap and then wait till it gets less dark."],
  again:["He's still looking. He doesn't get tired."],
  now:{cloth:["I'm going on the one with the gold ear. I've been going on it since last September in my head."],cloth2:["You can see feet from here. Horse feet. They don't touch the floor, that's how you know."]},
  self:["I was four when I went on it and I was sick, but it was the good kind."],
  bye:["Bye. Say it quiet, they're all asleep except him."]}]);
O('b902.0',[
 {name:'Loomis Tucker',hours:[[8,11],[16.4,18.6]],look:{style:'short',top:0xb0584a,legs:0x4f6f8f,cap:0x6d523d,skin:0x8a5a42},
  at:[[-7,1,[-16,2],{k:'ring',stay:60}],[-12,4,[-6,-2],{k:'ring2',stay:40}]],
  hello:["Eighteen, eighteen, who'll give me nineteen, no, that's not it. My mouth goes faster than the money.","You want to buy a fence post? I'm practicing on fence posts."],
  again:["Sold! To the post on the left."],
  now:{ring:["He can do it without breathing. I've watched his neck. I do four and I have to sit down.","You've got to see everybody at once. A fellow scratched his nose at me once and I sold him a pony."],ring2:["From here you'd have the sun behind you. They can't see your face, that's the trick of it. Or is it the other way?"]},
  self:["I start on Tuesday. Just chickens. He says if you can sell a chicken to people who've got chickens."],
  bye:["Going, going. Ha."]},
 {who:'Somebody eating a peach in the stand',hours:[12,14.4],some:.6,look:{style:'long',top:0x8a9a5a,legs:0x5a5a78,cap:0xd9d0bc,skin:0xb97c56},
  at:[[-8.95,-4.7,[-7.8,0],{sit:.42,k:'shade',y:4.47,stay:120}]],
  hello:["It's the only shade that isn't somebody's.","Mm. Sorry. It's all down my arm."],
  again:["Second one."],
  now:{shade:["There's a pigeon up in the roof saying the same thing again and again, and I've started answering."]},
  self:["I'm between trucks. The one I came on's gone and the one I'm going on isn't here."],
  bye:["Bye. Mm. Bye."]}]);
O('b906.0',[
 {name:'Travis Delgado',hours:[15.8,18.4],look:{kid:.84,style:'short',top:0x7a4a6b,legs:0x4a4550,cap:0xb0584a,h:.85,skin:0xc98f6a},
  at:[[-5,-2.4,[0,0],{k:'foot',stay:40}],[-2.6,-1,[1,1],{k:'foot2',stay:30}]],
  hello:["My brother got to the first ring and then he had to be fetched.","I'm not going up. I'm just looking at where you'd start."],
  again:["I touched it. The ladder. With my foot."],
  now:{foot:["You can see the city from the top, he says. Then he said it might have been a cloud."],foot2:["It hums. There's all that water up there just standing about."]},
  self:["If you spit from up there it takes four seconds, only I've never."],
  bye:["Don't look at me while I'm doing it. I'm not doing it."]},
 {name:'Verna Pruitt',hours:[7,8.4],look:{style:'short',top:0xd98b3a,legs:0x4a5a4a,cap:0x3f6b66,glasses:1},
  at:[[4.6,4.4,[0,0],{k:'side',pose:'draw',stay:60}]],
  hello:["Morning. Two feet down. That's laundry.","There's a drip. Hear it? There. I've been round four times."],
  again:["I heard it again when you walked off. It might be you."],
  now:{side:["They all fill the bath at six on a Saturday. You can hear her go down like a big animal lying down.","I write it on the leg in chalk as well, in case I lose the book. I've lost the book."]},
  self:["I've a certificate. It's for boilers, but nobody's asked."],
  bye:["Boil it if it looks like tea."]}]);
O('b908.0',[
 {name:'Rutger Crandall',hours:[[7,11.4]],look:{style:'short',top:0x8a9a5a,legs:0x5a4a40,h:1.06,cap:0xe0c070},
  at:[[-1,8,[-1.6,10.6],{k:'hay',pose:'work',stay:50}],[3.4,1.6,[6,-1],{k:'hay2',pose:'lean',stay:30}]],
  hello:["Don't come by with a cigarette, don't come by with a match, and otherwise good morning.","It's got into my shirt, it's got into my boots, and it's got into places I'll find it in at Christmas."],
  again:["String's gone again. Look at that. That's meant to be string."],
  now:{hay:["You smell it before you lift it. That's sweet. If it smells like a cellar, leave it.","I'm supposed to have help. He's over there somewhere, having a look at the other side of the bale."],hay2:["Something lives in here. It goes quiet when I go quiet."]},
  self:["I had a year at sea. Sick as a dog, and what I missed was dust."],
  bye:["Shut the, there isn't one. Go on through."]},
 {name:'Pete Lundy',hours:[[7,11.4]],look:{style:'wild',top:0x7a90a8,legs:0x4a4550,h:.96,hair:0xa87a4a},
  at:[[1.4,-6.4,[1.8,-9],{k:'behind',stay:120,pose:'lean'}]],
  hello:["Shh. Is he looking?","I'm on my way. I'm on my way round. It's a big bale."],
  again:["Tell him you haven't... no, don't. Just whistle or something."],
  now:{behind:["I've had a splinter since Monday and he's had none, so who's working harder?","He counts out loud. He got to six and then he said a word."]},
  self:["There's a girl at the place with the pie. I don't even like pie. I've had nine."],
  bye:["Yes! Coming! What? No, that wasn't you."]}]);
O('b900.0',[
 {name:'Augusta Rayburn',hours:[[11,14.6]],look:{style:'short',top:0x5a5a78,legs:0x4f6f8f,cap:0xb0584a,old:1,h:1},
  at:[[-3,3.4,[-3,-4],{k:'wait',stay:90}],[4.8,-1.8,[8,-6],{k:'wait2',stay:40,via:[[2,-1]]}]],
  hello:["Been here since six. They've lost the paper. It's a yellow one.","Pigs. You can't smell them any more? Lucky you. I'm told I can't."],
  again:["Now they've found it and it's pink."],
  now:{wait:["I had a load of mirrors once. Every car that came up behind me got frightened of itself.","I've got two cushions, a photograph and a tin opener in there, and I could go anywhere."],wait2:["I came back from the pump and there was a fellow lying under my truck. I thought he was mending it. He was asleep."]},
  self:["I taught four boys to drive. Three of them now tell me how to drive."],
  bye:["They'll come out with a green one next, you watch."]}]);
O('@1320.6,-879.8',[
 {name:'Lavender Coombs',hours:[[9,11.4],[17.4,20]],look:{old:1,style:'bun',top:0x8a6f9a,legs:0x4a4550,cap:0xd9d0bc,h:.9},
  at:[[.14,-.43,[-4,-1.2],{sit:.46,k:'bench',stay:200}]],
  hello:["I've got a good view of who goes in the bank and how long they're in there.","Sit, sit. No? You're young, you've got somewhere to be."],
  again:["She came out without her gloves. Eleven minutes and no gloves."],
  now:{bench:["That's the second time the vet's been up that street today, and there's nothing up there with four legs but a sofa.","I was christened Doris. I changed it on the way here. It was that or stay a Doris."]},
  self:["I had a hat shop, and then I had half a hat shop, and then I had a very nice time."],
  bye:["Off you go. I shan't tell anyone I saw you."]}]);
O('@1298.6,-809',[
 {name:'Royce Threadgill',hours:[[17,19.3]],look:{style:'short',top:0xd9d0bc,legs:0x5a4a40,skin:0xe3b48f,h:1.02},
  at:[[-.42,-.4,[-4,0],{sit:.46,k:'bench',stay:200}]],
  hello:["If a dog comes and sits on your foot, that's Captain. Just push.","Sun's got about a hand to go. You hold your hand out, like this. That's an hour."],
  again:["Half a hand."],
  now:{bench:["When I was a boy I thought that was the end of it, over there, where the road goes thin. Then I drove there. It's a man selling onions."]},
  self:["I lay floors. I couldn't tell you what color anybody's walls are."],
  bye:["Evening, then. Watch where you put your feet, it's all dog."]}]);
O('@1298,-836.5',[
 {who:'A woman reading a seed packet',hours:[13,15],some:.6,look:{style:'tail',top:0xb0584a,legs:0x4a4550,bag:0x8a9a5a,glasses:1,skin:0x6b4531},
  at:[[.35,-.23,[-1.6,-3.5],{sit:.46,k:'bench',stay:150}]],
  hello:["'Do not sow before the last frost.' How would I know it was the last?","Is this an r or an n?"],
  again:["It says 'thin out'. It always says thin out. I can never do it."],
  now:{bench:["I got foxgloves for the shape. I'm told you can't have them with goats, so now it's the foxgloves or the goats."]},
  self:["My garden's four yards by six. I've bought enough for a county."],
  bye:["Good luck. Is that what you say?"]}]);
O('b916.0',[
 {name:'Birdie Mayhew',hours:[[10.3,11],[12.6,13.4],[15,16]],look:{kid:.58,style:'tail',top:0xd98b3a,legs:0x4a4550},
  at:[[5.6,1,[6,8],{k:'yard',stay:20,y:4.36}],[5.6,5.6,[4,0],{k:'yard2',stay:20,y:4.36}],[6.4,3.2,[6,-4],{k:'yard',stay:20,y:4.36}]],
  hello:["We've got two rooms and I'm in the big one.","I can spell turkey. Do you want me to?"],
  again:["T, U, R. That's most of it."],
  now:{yard:["Hector ate chalk. He did it because we said.","You can have a go, but there's a line, and I'm the line."],yard2:["The bell's got a rope and only Miss can pull it, and once me."]},
  self:["We've got a hundred and six turkeys and they all think I'm their mum."],
  bye:["K, E, Y. Bye."]},
 {name:'Hector Zamora',hours:[[10.3,11],[12.6,13.4],[15,16]],look:{kid:.66,style:'short',top:0x4f6f8f,legs:0x5a4a40,skin:0xc98f6a},
  at:[[10,-8.6,[6,-8],{k:'side',stay:30,y:4.27}],[11,-6.4,[7,-6],{k:'side2',stay:20,y:4.28}]],
  hello:["It doesn't taste of anything. It just squeaks.","Don't tell Miss. She knows, but don't tell her again."],
  again:["I'm not doing the blue one."],
  now:{side:["I've got a snake skin at home. No snake. He left it on our step like a sock."],side2:["If you stay very still by the wall there's lizards, and if you don't there's still lizards but they've gone."]},
  self:["I'm going to drive the mail. You get to have the door open."],
  bye:["Okay. My tongue's white. Look."]}]);
O('@1292.8,-948.4',[
 {name:'Dwight Haskell',hours:[4.4,6.4],look:{style:'beard',top:0x5a4a40,legs:0x2f3540,cap:0x4f6f8f,coat:1,h:1.04},
  at:[[.6,2,[3,8],{k:'step',stay:80}]],
  hello:["Eggs are good. Don't have the coffee, have the eggs.","I've three hundred miles to do and I've done two of them."],
  again:["I had the coffee."],
  now:{step:["There's a stretch out there where the radio goes, and then it's you and the white line. I recite. My mother made us learn things.","I like it when it's only this one light on. Everybody in there's got the same hair, from the hat."]},
  self:["I saw an owl on the road sit and look at me like I was late."],
  bye:["Right. Up we go. Oof."]}]);
O('@1329.2,-904.4',[
 {name:'Imogen Sayer',hours:[[10,12],[14,16.6]],look:{style:'tail',top:0xd9d0bc,legs:0x4a4550,apron:0x6fa08f,skin:0xf0c9a4,hair:0x5a2f24},
  at:[[.4,-.3,[-2,-8],{k:'door',stay:50}],[4,-1.4,[8,-8],{k:'out',stay:20}]],
  hello:["Peach has gone. There's gooseberry, and there's one that's a surprise, because the label came off.","If a tall lad with straw on him asks, I'm on my break."],
  again:["He came in the back way. He's on the gooseberry."],
  now:{door:["It's hot as a boot in there. I come out and stand in the sun to cool down.","You crimp it with your thumb. That's my thumb, all the way round, on every table in this town."],out:["You can see weather from here two days before you get it."]},
  self:["I was going to go to the city for a week. That was the plan, a week. I bought a case. It's got the flour in it now."],
  bye:["All right, thanks, bye, mind the step."]}]);
})(typeof window!=='undefined'?window:globalThis);