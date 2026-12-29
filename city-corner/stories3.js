// The back streets. Short things, said by people in the middle of something else.
(function(root){
'use strict';
const T=root.WORDS||require('./stories2.js'),{TALK,CHATS,NAMES}=T;
Object.assign(NAMES,{hana:'Hana',odette:'Odette',kimo:'Kimo',yolanda:'Yolanda',ruth:'Ruth',moses:'Moses',felix:'Felix',jojo:'Jojo',gus:'Gus'});
const B=(id,hello,again,now,self,bye)=>{TALK[id]={brief:1,hello,again,now,self,about:{},bye}};
B('hana',['Sit. The end one\'s loose, take the other end.','Hot or not hot? There\'s no medium. People ask.'],['Same as before? You didn\'t have anything before.','Sit, sit. Elbows in.'],
 {nooA:['Waiting on the big pot. It\'s fine, it knows.','Wiping that spot. It isn\'t a stain. It\'s the wood. I still wipe it.'],nooB:['Six minutes. Don\'t talk to me. No, you can talk, just don\'t ask me anything.'],nooC:['Spring onions. I\'ve got through eleven bunches, and it isn\'t dark yet.'],walk:['Out of eggs.']},
 ['My mother stood here. I had to put a box down when I took over, and now I\'m used to the box.','It\'s six stools. Somebody said, get a bigger place. And put what in it? Six more people?'],['Leave the bowl there.','Watch the curtain.']);
B('odette',['The seeded\'s gone. I\'m saying it before you ask.','Hello. It\'s still hot, so don\'t squeeze it.'],['Still no seeded.','You again. One or two?'],
 {breA:['Selling the ends to the ones who like the ends. You\'d be surprised who.','Counting out change. He always pays in the little ones. I think he saves them up for me.'],breB:['Turning them. The oven\'s got a hot corner, back left. Everybody gets a turn in it.'],walk:['Salt.']},
 ['I go to bed when the children come out of school. They wave. I\'m in my nightdress.','My brother does the nights now, in a factory, with buttons. I said, does it smell? He said, no. I said, well, then.'],['Hold it by the paper.','Tomorrow. Early.']);
B('kimo',['Eh, howzit. Watch the floor, it\'s wet. It\'s always wet.','Hi. Everything that\'s here is from this morning, except me.'],['Hey, hey.','Back again! It\'s still looking at you, that one.'],
 {mfiA:['Ice on top, ice on the bottom. The rest is just talking.'],mfiB:['Filleting. You don\'t push. You let the knife go for a walk.'],walk:['Home. I\'m going to stand in the shower with my boots on.']},
 ['People phone the other fish place and get mad, and then he sends them over here. I send him the ones with pets.','I\'m from Kahaluʻu. My uncle sold off the back of a truck, by the road, with an umbrella. He had a sign, FRESH. My auntie painted over it, STILL FRESH.'],['Okay, shoots.','Go slow, it\'s wet.']);
B('yolanda',['Try one. No, that side, those are for looking at.','Pásale, come in. What are you making?'],['You didn\'t like it? Try this one.','Mija! No. Sorry. You look like somebody from behind.'],
 {mfrA:['Smelling the melons. The bottom, not the top. People smell the top, and I let them.'],mfrB:['Making the pile again. Somebody always takes the one that\'s holding it up.'],lu2:['My dinner. I sell vegetables all day and I want something brown.'],walk:['Going home with four mangoes that nobody was going to love.']},
 ['My daughter does the accounts on her phone. I do them on the bag. We\'re never out by more than a papaya.','I started with one box, on a corner, off Olympic. I still keep my feet as if somebody\'s going to need to get past.'],['Take one for the road.','Bye, corazón.']);
B('ruth',['You can come in. There isn\'t anything on.','Hello, dear. Sit anywhere. That one creaks.'],['Hello again. Still nothing on.','There you are.'],
 {chf:['These were for a wedding on Saturday. I turn the brown bits to the wall.'],chcan:['Lighting the one that went out. I don\'t know whose it was.'],pw2:['Five minutes. I tell people I\'m checking the pew.'],chdoor:['Seeing who\'s about. He\'s in there, asleep, third row. I closed the door, so that it wouldn\'t bang.'],fl1:['Asking what\'s going cheap. She says, "For the church, or for you?" I say, "Which is cheaper?"'],walk:['Just locking up. I don\'t lock it. I go round and I look at the lock.']},
 ['The organ man died in the spring, and nobody\'s closed the lid. I dust round the lid.','There are eleven of us on a Sunday, and we sit as if there were two hundred. Everybody\'s got their place.'],['Mind the step, dear.','Go well.']);
B('moses',['Pull up a stool. You\'re not playing, you\'re a witness.','Shh. He\'s thinking. It could be a while.'],['You\'re back. He still hasn\'t moved.','Sit, sit. Don\'t touch anything.'],
 {teaW:['Dominoes. He thinks I\'ve got the double six. I\'ve had it since lunch.','It\'s my turn. I\'m letting him worry.'],teaX:['Cooling off. I won.'],tr0:['Early for the game. There\'s no time for the game. I\'m still early for it.'],nood3:['Eating something. You can\'t bluff on an empty stomach.'],walk:['Don\'t tell him I\'ve gone past. He\'ll set up the tiles.']},
 ['Same table since they put the tree in. No, the tree was here. Since they put the table in.','I drove a cement truck. I look round this city, and I think, that\'s my floor.'],['Go on, you\'re in his light.','Come tomorrow. It\'ll be his turn.']);
B('felix',['Good afternoon. He\'s cheating.','Hello. Is it Thursday? Then it\'s his turn to pay.'],['You again. Whose side are you on?','Still my move, I\'m afraid.'],
 {teaE:['I know that he has the double six. He knows that I know. So here we are.','Considering. People think it\'s slow. It\'s the only part I like.'],teaY:['He won. I\'m having a tea at him.'],chA:['Setting up the board. I play white, then I go round, and I play black. White\'s nicer.'],br1:['The loser buys the bread. It\'s good bread, so I don\'t mind losing on a Friday.'],walk:['A turn round the square, to let him stew.']},
 ['He was best man at my wedding, and he lost the ring. It\'s under one of his floors somewhere.','I repair watches. That\'s my shop, with the shutter down. I\'ll open it when somebody needs to know the time.'],['Good day. Don\'t tell him anything.','Mind the tiles.']);
B('jojo',['Hey. That was the end, you got here for the end.','Jojo. I only know the one that goes like that, and the one that goes like the other one.'],['You again. Want the sad one?','Hey. Same song. It\'s a different time, though.'],
 {muA:['Tuning. This one goes flat when the fountain\'s on.','You play to the water, not to the people. The people come round.'],sqd:['Counting. Four dollars, a button, and somebody\'s bus ticket. It\'s a good ticket, there\'s a ride left.'],tr3:['Sitting under the tree till it stops being hot. It drops things on you. You get used to it.'],nood1:['Noodles. She doesn\'t take my money, she takes a song. She says it\'s got to be a short one.'],caA:['Coffee, before I\'m a person.'],walk:['Moving spots.']},
 ['My tūtū played this one. It\'s got four strings, and she only used three. The fourth one\'s like new.','I had a job. It was fine. I kept tapping on it.'],['Thanks for stopping.','Laters.']);
B('gus',['Lift your foot. There you go.','Hello. I start at that end, and by the time I\'m at this end, that end\'s off again.'],['Foot.','You\'re back where I\'ve just been.'],
 {swA:['Petals. From here to there it\'s all petals. I leave a few.'],swB:['Bits of paper out of books. I read them first.'],swC:['Tea leaves, sunflower seeds, one domino. He\'ll come looking for that.'],swD:['Pigeons. I\'m not saying anything against them.'],cs1:['It isn\'t on my list, the court. I just can\'t walk through it.'],tr6:['Lunch. Under a tree that drops things. I know. I know.'],cb2:['Sitting down, with my back to the bit I haven\'t done.'],walk:['Finished. For about a minute.']},
 ['I find one glove a day. They\'re on the railing by the school, all the left ones. It looks like it\'s waving.','You learn people from what they drop. I wouldn\'t know their faces.'],['Mind, it\'s wet there.','That\'s it. Off you go.']);
T.LINES={
 b1:['Shh. No, it\'s okay, she\'s awake. She\'s just looking at you.','She only sleeps if I\'m walking. I\'ve been to the river twice.','I had a coffee somewhere. I put it down, and I can\'t think where.'],
 b2:['He\'s friendly. He\'s not friendly, but he\'s interested.','Every tree. Every single tree.','It was my daughter\'s dog. It was only going to be for the weekend.'],
 b3:['No, because she SAID she was coming. Sorry. Hi.','We\'re just walking. We were going to get food and then we just kept walking.','Is there a way through there? There is? Since when?'],
 b4:['Don\'t mind us. It\'s a long story, and I\'ve heard it.','Mm-hm. ... Mm-hm. ... No, not you.','We\'ve been past this fountain three times.'],
 b5:['Can\'t stop!','It\'s not a race. It is a race.','He can\'t get me if I\'m on the tree. That\'s the rule.'],
 b6:['Which way did she go?','I let her win.','I\'ve got a stitch.'],
 b7:['Hm? No. I\'m not asleep. What time is it?','I do nights. It\'s quiet in there, and nobody asks you to buy anything.','The lady put a coat on me once. It wasn\'t my coat. I gave it back, and she said, "Whose is it, then?"'],
 b8:['Nothing yet.','There was one, last year. He was about like that.','You don\'t want to catch one, really. Then you\'ve got to stop.'],
 b9:['I bought two. I\'ve eaten the end off one already, so now it\'s one.','If you\'re going to the market, go in the side. You miss the smell.','I\'m only over there. I came the long way. It was such nice light.'],
 b10:['Is this 14? None of them have got numbers on.','It says THIS WAY UP on all the sides.','Four flights, and nobody in. There\'s never anybody in on the fourth.'],
 b11:['I can manage, dear. It\'s only potatoes.','They used to have a man here who sharpened scissors, and he had a bell. I still save the scissors up.','That\'s mine, on the line. The blue one. It isn\'t dry, I just like to look at it.'],
 b12:['Long day. You?','I get off a stop early, for the walk. And then I\'m too tired for the walk.','It smells like somebody\'s dinner. It isn\'t mine. I\'ve got an egg.']};
CHATS.push(
 {who:['moses','felix'],lines:[['felix','Are you going to play?'],['moses','I\'m playing.'],['felix','You\'re looking at a pigeon.'],['moses','I\'m playing him, too.']]},
 {who:['moses','felix'],lines:[['moses','What time is it?'],['felix','I don\'t know.'],['moses','You\'re a watchmaker!'],['felix','I\'m at lunch.']]},
 {who:['moses','felix'],lines:[['felix','That\'s a five.'],['moses','That\'s a five with a crumb on it.']]},
 {who:['hana','jojo'],lines:[['hana','That one\'s too long.'],['jojo','It\'s two verses!'],['hana','The soup\'s one verse.']]});
if(typeof module!=='undefined')module.exports=T;
})(typeof window!=='undefined'?window:globalThis);
