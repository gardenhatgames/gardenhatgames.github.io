// The big park. Short things again: people with their hands full, or with nothing at all to do.
(function(root){
'use strict';
const T=root.WORDS||require('./stories3.js'),{TALK,CHATS,NAMES}=T;
Object.assign(NAMES,{marlon:'Marlon',pilar:'Pilar',delia:'Delia',oz:'Oz'});
const B=(id,hello,again,now,self,bye)=>{TALK[id]={brief:1,hello,again,now,self,about:{},bye}};
B('marlon',['They\'re all out. You can have the green one when it comes back, if it comes back.','Evening. Morning. I lose track, I look at the water.'],['Still out.','You\'re back before the boats are.'],
 {boatdesk:['Writing down who\'s got what. "Yellow, two sisters, not speaking." That\'s how I remember.','Half an hour is half an hour. Then I ring the bell. Then I ring it again and look the other way.'],boatdock:['Waiting to catch a rope. Nobody throws it. They hand it to me, like a napkin.'],boatrope:['There\'s a knot in this one that I didn\'t tie.'],walk:['Counting life jackets.']},
 ['I can\'t swim. No one\'s ever asked. You didn\'t ask either.','There were eleven boats. The twelfth one\'s still down there. When it\'s clear, in January, you can see that it\'s red.'],['Watch your step, it moves.','Mind how you go. It\'s only wet, though.']);
B('pilar',['¿Qué le doy? Mango, tamarind, coconut, and one blue. Nobody knows what the blue is.','Coconut\'s almost gone, amor.'],['You\'re dripping. Not you. Somebody. I can hear it.','Another one?'],
 {cartA:['I stand on this side for the shade till two, and then I go round the cart.','That bell\'s my mother\'s. The cart\'s the third cart. The bell\'s the same bell.'],lk4:['My feet. Five minutes. I can hear the cart from here.'],lk5:['Eating one of my own. The blue. I still couldn\'t tell you.'],walk:['Home, with the wheel that squeaks.']},
 ['The kids want the blue. The grown-ups want the mango, and they look at the blue.','I push it from Alvar Street. Up\'s all right. Down, it takes me with it.'],['Ándale, before it melts.','Bye, corazón. Napkin!']);
B('delia',['That\'s Biscuit. I\'m Biscuit\'s... I hold the lead.','Mind, he\'ll sit on your foot. It\'s a compliment.'],['Biscuit remembers you. Or your shoes.','Oh, it\'s the one with no dog.'],
 {dga:['That\'s Duke\'s man over there. And that\'s Beans\'s lady. Four years, every morning. I couldn\'t tell you what any of them are called.','They\'re not fighting. That\'s how he says it.'],dgb:['Watching him not come when I call.'],dgsit:['My knees say sit. He says no. We\'re talking about it.'],lk2:['He likes to look at the ducks. I don\'t think he knows they\'re real.'],lk3:['He\'s been in. You can smell that he\'s been in.'],lap4:['One time round, and then home. That\'s the deal. He thinks it\'s twice.'],walk:['Come on, Bis.']},
 ['Duke\'s man wasn\'t here for three weeks in the spring. Nobody said anything. We all just stood a bit nearer the gate.','He was my husband\'s idea. He wanted a big one. We went to the place, and that one put his chin on the wire.'],['Say goodbye, Biscuit. He won\'t.','Off you go. He\'ll look for you, now.']);
B('oz',['Can\'t stop. Well, I can. I can stop.','You\'re going round the wrong way. Everybody is.'],['That\'s twice. We\'ll meet again at the willow.','Hey, it\'s you, from the other side.'],
 {lk0:['Finished. I count the laps on my fingers, and I\'ve got a bad thumb, so it\'s nine.'],lk6:['Sitting out the hot part.'],brlean:['Looking at the river. It only goes one way. It\'s very relaxing.'],cartC:['I don\'t eat ice cream. I walk past and I think about it.'],walk:['I go this way round so that I get everybody\'s faces.','Nobody\'s ever overtaken me. Think about it.']},
 ['Doctor said walk. He didn\'t say which way.','When you go with them, it\'s backs. All those years I was looking at backs.'],['See you round the other side.','Two more.']);
Object.assign(T.LINES,{
 h1:['I\'m open! I\'ve been open since noon.','We\'re not keeping score. It\'s eleven, eight.','That was the wind.'],
 h2:['Eleven, nine. No? Eleven, nine.','You can sit there, that\'s nobody\'s jacket.','He says one more. He said it an hour ago.'],
 h3:['That rim\'s bent. That\'s what I tell people.','Watch your toes.','I\'ve got work at six. What time is it? Don\'t tell me.'],
 h4:['I don\'t run any more. I stand here. It comes to me.','You bend your knees. That\'s all of it.','They only let me play till dinner.'],
 k1:['I can see the river! Now I can\'t! Now I can!','You can go right over the top if you really want to. A boy did.','Watch. Watch. Are you watching?'],
 k2:['I can do it myself. He does it better, though.','When I say stop, it means a bit more.','I\'m flying to my gran\'s.'],
 k3:['Ten more. I said that ten ago.','She\'ll sleep. That\'s what I\'m doing. I\'m buying sleep.','I had a bench. I had a coffee. I had a whole plan.'],
 kf:['Hold on. ... It wants to go to the harbor, and I want to stay here.','You don\'t hold it up. You hold it back.','It was up a tree for a week. It came down by itself, on a Tuesday.'],
 rn:['Can\'t... Hi.','Four more. Sorry. Three.','If I stop, I\'ll stop.'],
 dw:['There were two when I left the house. Oh, he\'s there. No, that\'s not him.','That one belongs to the sister of the lady I walk for. It\'s easier not to ask.','He\'s not lost. He\'s being chased by the one he\'s chasing.'],
 np:['Mm? No, you\'re fine. You\'re in the sun, though.','There was a cloud that looked like a boot. You\'ve just missed it.','I\'ve got a meeting at three. I\'m here at three. It\'s on the phone. I\'m listening to it.']});
CHATS.push({who:['h1','h2'],lines:[['h1','Next one wins.'],['h2','You said that about the last one.'],['h1','That one didn\'t count.']]},
 {who:['h3','h4'],lines:[['h3','How do you do that?'],['h4','I\'m old. There\'s nowhere else for it to go.']]},
 {who:['h2','h3'],lines:[['h2','Ball!'],['h3','It\'s your ball.'],['h2','Then why have you got it?']]},
 {who:['k1','k3'],lines:[['k1','Push HER higher!'],['k3','She doesn\'t want to go higher.'],['k1','She does. She\'s only little. She doesn\'t know she does.']]},
 {who:['delia','dw'],lines:[['delia','Morning, Beans.'],['dw','That\'s not Beans.'],['delia','Isn\'t it?'],['dw','That\'s what I said, when they gave him to me.']]});
if(typeof module!=='undefined')module.exports=T;
})(typeof window!=='undefined'?window:globalThis);
