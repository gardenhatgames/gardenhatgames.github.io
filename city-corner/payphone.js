// Pay phones: ten of them, on ten streets. Now and then one rings. It isn't for you, but you can pick it up. Some afternoons somebody's standing at one, talking.
// Which one rings when is settled by the date. W.PAYPHONES: {AT,rings(i,day),ringing(w),CALLS}. w.call: the one in your hand: {P,L: what's said, i: how far, q}
(function(root){
'use strict';
const W=root.WORLD,T=root.TOUCH;if(!W||!T||!T.sight)return;const C=W.CITY,{hyp,clamp}=C,PI=Math.PI,sin=Math.sin,cos=Math.cos;
// house, x, z, which way you look when you stand at it turned round (toward the wall it faces), what's written on it
const AT=[
['b924.2',34.9,-33.8,1.5708,["Numbers scratched into the metal. One has a heart by it. One has a heart crossed out.","The book on the chain only goes to M."]],
['b156.2',-281.65,62.1,-.032,["GONE TO DOTTY'S, on the back of a ticket, tucked behind the dial.","The cord has been mended with red tape."]],
['b87.0',-205.86,-264.53,-1.8523,["Somebody has written the time on the hood, in pen. It was ten past four.","A business card for a man who fixes chairs."]],
['b709.13',323.62,127.2,-1.3961,["A child's height, marked on the post three times. The third is above the coin slot."]],
['b543.2',178.04,-334.51,-1.0825,["OUT OF ORDER, it says on a card. It isn't."]],
['b606.1',470.12,-177.15,-.0899,["Three gray stones in a row on top of it. They've been put back every time they fell."]],
['b213.0',-526.01,-167.09,-1.6283,["There's a spider in the corner of the hood that has it all to itself in the mornings."]],
['b410.1',2.01,-624.03,-1.3416,["IF IT RINGS LET IT, somebody has scratched. Somebody else has scratched WHY."]],
['b200.7',-651.52,138.12,-1.318,["The coin return has a gum wrapper in it, folded into a boat."]],
['b438.1',-367.47,-555.52,1.0075,["A list of three groceries in pencil. Eggs has been underlined."]]
].map(([id,x,z,f,t],i)=>({i,id,x,z,f,t,y:0}));
// what you hear when you pick one up. None of them is for you
const CALLS=[
["Is Ruben there? No? Is that the garage?","It's the corner. Well, which corner? No, never mind. If a man comes by in a green coat, tell him the part came."],
["You're late picking up. I let it ring twenty times. Yesterday was only twelve.","You're not her. Oh. Sorry, love. She walks past about now, that's all. She likes it when it rings."],
["Hello, I'd like a large one with mushrooms.","This isn't the... You sound like him, you know. Are you sure?"],
["Don't hang up. I'm on the eighth floor and I can see you. I'm testing if I got the number right.","I did! Look up. No, the other one. All right, that's all. Thanks."],
["Mama? It's me. I got the room. It's got a sink in it.","Who's this? Where's... I wrote the number down in the rain. I think that's a seven."],
["Good afternoon, this is a reminder about your appointment on Thursday. Please bring the form.","Thank you. Goodbye."],
["Nothing. Just somebody breathing, and a radio with a ball game on.","Then a man says, a long way from the phone: did you call her yet?"],
["You left your umbrella. It's behind the bar.","You're not the umbrella fellow? Well, do you want an umbrella?"],
["Okay, I'm only going to say this once, so don't say anything.","I'm not coming back for the lamp. You can have the lamp.","Hello?"],
["Is it raining where you are?","It is here. I've got washing out. I can't see it from the shop. I thought, if somebody picks up, I'll ask."],
["Happy birthday to you, somebody sings, all the way through, slowly, and stops.","Is that you, Walter? You've gone very quiet."],
["Four twenty-two, says a woman. That's the bus. I promised I'd ring when it left.","It's left."],
["Is this the lost and found? I lost a glove. It's no good to anybody. It's a left one.","If you see it, put it on a railing. That's what people do, isn't it?"],
["A child says: who is it?","You rang me, you say. No I didn't, says the child. I only pressed the ones that were sticky."],
["Yes, hello, I'm next to the big clock and there's no fountain.","There's a fountain at the other one? There's another one? Oh, for heaven's sake."],
["Tell your brother the dog's fine.","He ate it all and he's fine. He's asleep on the stairs. Tell him that, would you? He'll be sitting there worrying."]];
const TONE=["A dial tone. It goes on for as long as you do.","The dial tone. Under it, very small, somebody else's conversation.","A click, and then the tone. It wants a coin for anything more."];
/* who stands at one of them, talking: which phone, from when to when */
const who=(name,skin,hair,top,legs,style,h,talk,hello,again,bye,x)=>({name,look:Object.assign({skin,hair,top,legs,style,h},x),pace:1.1,hello:[hello],again:[again],now:{any:[hello]},self:[again],bye:[bye],talk});
const USE=[[1,14.2,15.6,who('Dashi Alvarado',0xc98f6a,0x2b211d,0x7f8f5a,0x3f4350,'short',1.02,["No. No, I'm at the phone. The phone. On the street.","I said six. You said six. Then who said seven?","So eat without me. No, don't eat without me."],"Two minutes. It's my mother.","It's still my mother.","She says hello.")],
[4,17,18.3,who('Skeeter Bright',0xf0c9a4,0xc9a06a,0xb0586a,0x4a4f62,'tail',.98,["Read me the last line again.","And he signed it that? With the initial?","I'm not crying. It's a windy corner."],"Do you need it? I've got one coin left in it.","It's nearly run out. It keeps being nearly.","Go ahead, I'm only listening now.")],
[5,9.4,10.6,who('Mr. Sully',0x7a5038,0x9a948c,0x5a6f8a,0x3a3a40,'short',.99,["Gate two. I'm telling you what's painted on it, and it's painted two.","I have got eleven crates of lemons here and they aren't getting any younger.","Then who is this?"],"You wouldn't want eleven crates of lemons.","Ten and a half. I had one.","Take a lemon. Take several.",{cap:0x4a5a6a})],
[8,12.2,13.4,who('Toots',0x5f3d2b,0x191516,0xe0a83a,0x5a3f5a,'afro',.95,["It's me. Put the parrot on.","Hello! Hello! Who's a clever boy?","He said it! Did you hear? No, give him back."],"Hush, he's about to talk.","He only does it on the phone.","Shh. Bye. Shh.")]];
/* ---------- when ---------- */
const LONG=.62,memo=new Map();function rings(i,d){const k=i+':'+d;if(memo.has(k))return memo.get(k);if(memo.size>400)memo.clear();const R=T.dice('phone',i,d),n=4+(R()*3|0),L=[];for(let q=0;q<n;q++)L.push({h:7.2+16*(q+.12+R()*.76)/n,c:0,n:q});const perm=T.dice('calls',i)()*CALLS.length|0;L.forEach(r=>r.c=(perm+(d*5+r.n)*7+i*3)%CALLS.length);memo.set(k,L);return L}
const user=(w,P)=>{const h=w.hour%24;return USE.find(u=>u[0]===P.i&&h>=u[1]-.12&&h<u[2]+.12&&T.dry(w)&&T.dice('used',P.i,T.day(w))()<.66)||null};
const near=w=>{let b=null,bd=42;for(const P of AT){const d=hyp(P.x-w.p.x,P.z-w.p.z);if(d<bd){bd=d;b=P}}return b&&[b,bd]};
const ringing=(w,P)=>{const h=w.hour%24,d=T.day(w);if(user(w,P))return null;for(const r of rings(P.i,d))if(h>=r.h&&h<r.h+LONG&&!r.up)return r;return null};
W.PAYPHONES={AT,rings,ringing,CALLS,USE,user};
const stand=P=>[P.x+cos(P.f)*.62,P.z+sin(P.f)*.62];
for(const P of AT){P.y=0;T.sight({t:P.t,r:1.15},w=>hyp(P.x-w.p.x,P.z-w.p.z)<9&&!w.call&&!ringing(w,P)&&(!at(w,P)||P.idle!==undefined&&w.t-P.idle<6)?[P.x-cos(P.f)*.02,P.y,P.z-sin(P.f)*.02]:null)}
/* ---------- picking it up ---------- */
const at=(w,P)=>{const s=stand(P);return hyp(w.p.x-s[0],w.p.z-s[1])<1&&Math.abs(w.p.y-P.y)<1};
const say=(w,c)=>{c.t=w.t;const s=c.L[c.i++];return c.tone||/^(Nothing|Then|A child|You rang|Happy birthday to you,|Four twenty)/.test(s)?s:'"'+s+'"'};
W.FOCUS.push((w,try_)=>{const p=w.p,c=w.call;if(w.talk||p.ride||p.sit)return;if(c){const P=c.P,more=c.i<c.L.length;try_('small',{label:more?'Listen':'Hang up',go:w=>{if(more)return say(w,c);hang(w)}},P.x,p.y,P.z,2.2,-1.2);return}
 const q=near(w);if(!q||q[1]>2)return;const P=q[0];if(!at(w,P)||user(w,P)||w.fruit&&w.fruit.up>0)return;const r=ringing(w,P);if(!r&&!(P.idle===undefined||w.t-P.idle>6))return;try_('small',{label:'Pick up',go:w=>{T.hear('lift',P.x,P.z,.8);w.call={P,i:0,L:r?CALLS[r.c]:[TONE[(P.n=(P.n||0)+1)%TONE.length]],tone:!r,q:w.t};if(r)r.up=1;return say(w,w.call)}},P.x,p.y,P.z,1.35,r?-1:-.1)});
function hang(w){const c=w.call;if(!c)return;w.call=null;c.P.idle=w.t;T.hear('hangup',c.P.x,c.P.z,.9)}
let man=null,tick=0,tt=0;
W.STEPS.push((w,dt)=>{const c=w.call;if(c&&(!at(w,c.P)&&w.t-c.q>.3||w.p.ride))hang(w);if(w.noFolk||tick++%15&&!man)return;const q=near(w);
 if(tick%15===1){const P=q&&q[0],u=P&&user(w,P),h=w.hour%24;if(man&&(hyp(man.P.x-w.p.x,man.P.z-w.p.z)>62)&&!man.a.talk){T.gone(w,man.a);man=null}
  if(u&&!man&&h>=u[1]&&h<u[2]&&!T.seen(w,P.x,P.z,1.5)){const s=stand(P),a=T.put(w,'ph:'+P.i,u[3],{own:talker,P,mode:'any'});a.x=s[0];a.z=s[1];a.y=T.floor(...s);a.f=P.f+PI;man={a,P,u,t:3,n:0};T.as(a,'phtalk')}
  if(man&&!man.off&&(h>=man.u[2]||h<man.u[1]-.2||!T.dry(w))&&!man.a.talk){man.off=1;T.hear('hangup',man.P.x,man.P.z,.9);const a=man.a,s=man.P,x=-sin(s.f),z=cos(s.f);a.spot=null;a.way=[[a.x+cos(s.f)*.35,a.z+sin(s.f)*.35,a.y],[a.x+cos(s.f)*.35+x*9,a.z+sin(s.f)*.35+z*9,a.y],[a.x+cos(s.f)*.35+x*16,a.z+sin(s.f)*.35+z*16,a.y]]}}});
W.POSE.phtalk=(t,a)=>({ar:[-.15+Math.max(0,sin(t*.6+a.i))*.9,1.25],el:[1.1,2.35],lean:-.04+sin(t*.4)*.03});
function talker(w,a,dt){const M=man;if(!M)return;if(M.off){if(T.busy(w,a,dt))return;if(T.walk(w,a,dt,1.15)&&!T.seen(w,a.x,a.z,2)||!a.way.length&&hyp(a.x-w.p.x,a.z-w.p.z)>40){T.gone(w,a);man=null}return}a.sp=0;if(a.talk){a.look=Math.atan2(w.p.z-a.z,w.p.x-a.x);return}a.look=null;T.turn(a,M.P.f+PI+sin(w.t*.19+a.i)*.7,dt,2);T.as(a,'phtalk');if((M.t-=dt)<0){if(T.chat(w,[[a.id,a.v.talk[M.n%a.v.talk.length]]],8)){M.n++;M.t=9+Math.random()*7}else M.t=2}}
/* ---------- the sounds ---------- */
T.KIND.lift=(K,g,n)=>{K.puff(g,n,.05,.7,2300,'bandpass',2);K.thud(g,n+.03,240,.4,.05)};T.KIND.hangup=(K,g,n)=>{K.thud(g,n,190,.8,.07);K.puff(g,n,.04,.6,1700,'bandpass',2);K.puff(g,n+.12,.03,.3,2600,'bandpass',3)};
// an old bell: two of them, struck by turns
T.KIND.ring=(K,g,n)=>{for(let k=0;k<26;k++){const t=n+k*.052,f=k%2?1480:1240;for(const[q,a]of[[1,.09],[2.4,.03]]){const o=K.ac.createOscillator(),v=K.amp(0,g);o.type='sine';o.frequency.value=f*q;o.connect(v);v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(a,t+.004);v.gain.exponentialRampToValueAtTime(.001,t+.16);o.start(t);o.stop(t+.17)}}};
W.STEPS.push((w,dt)=>{if((tt-=dt)>0)return;const q=near(w);if(q&&q[1]<34&&ringing(w,q[0])&&!w.call){tt=3.6;T.hear('ring',q[0].x,q[0].z,.55);q[0].shake=w.t}else tt=.4});
let hum=null;W.NOISE.push((w,dt,n,room,K)=>{const on=w.call&&w.call.tone;if(on&&!hum){const g=K.amp(0,K.out),L=[350,440].map(f=>{const o=K.ac.createOscillator();o.frequency.value=f;o.connect(g);o.start(n);return o});g.gain.linearRampToValueAtTime(.012,n+.25);hum={g,L}}else if(!on&&hum){for(const o of hum.L)o.stop(n+.05);hum=null}});
/* ---------- what they look like ---------- */
W.LANDS.push({id:'phones',has:(x,z)=>AT.some(P=>Math.abs(P.x-x)<1.4&&Math.abs(P.z-z)<1.4),h:()=>null,near:(x,z)=>{for(const P of AT)if(hyp(P.x-x,P.z-z)<2){if(!P.ob){P.y=C.height(P.x,P.z)||0;P.ob=[C.ob(P.x,P.z,.17,.3,cos(P.f),sin(P.f),P.y-.1,P.y+2.05,{nocam:1})]}return P.ob}return[]}});
W.LIVE.push(K=>{const{node,part,tb,scene}=K,m=K.mat(true),R=node(scene),steel=0xb4bac0,blue=0x2f5f9a,dk=0x24262c;let made=0,rec=null,L=null,H=null;
 const handset=(G,o={})=>{const x=o.x||0,y=o.y||0,z=o.z||0;tb(G,y-.085,y+.085,.014,.017,.014,.017,dk,{x,z});for(const s of[-1,1])tb(G,y+s*.095-.022,y+s*.095+.022,.028,.027,.028,.027,dk,{x:x+.014,z})};
 const build=()=>{made=1;R.add(part(m,G=>{// +x is the side you stand on
  tb(G,0,.06,.16,.16,.16,.16,0x7d8288,{x:-.06});tb(G,0,1.05,.045,.045,.045,.045,steel,{x:-.06});tb(G,1.0,1.62,.08,.17,.08,.17,steel,{x:-.02});tb(G,.98,1.0,.17,.29,.17,.29,0x8d9298,{x:.0});for(const s of[-1,1])tb(G,.98,1.98,.17,.014,.15,.014,blue,{z:s*.29});tb(G,.98,1.98,.012,.29,.012,.29,blue,{x:-.16});tb(G,1.98,2.06,.18,.31,.18,.31,blue);tb(G,1.84,1.95,.006,.2,.006,.2,0xf3efe2,{x:.165});
  for(let r=0;r<4;r++)for(let c=0;c<3;c++)tb(G,1.42-r*.045,1.45-r*.045,.004,.013,.004,.013,0xe8eaec,{x:.064,z:.0+(c-1)*.04+.04});tb(G,1.5,1.56,.004,.05,.004,.05,dk,{x:.064,z:.04});tb(G,1.08,1.14,.004,.03,.004,.03,dk,{x:.064,z:.1});tb(G,1.18,1.24,.018,.03,.018,.03,0x8d9298,{x:.07,z:-.1});tb(G,1.46,1.5,.018,.03,.018,.03,0x8d9298,{x:.07,z:-.1});tb(G,1.96,1.975,.1,.2,.1,.2,0xfff6e0,{glow:0xffe6b0});
  tb(G,.66,.98,.006,.006,.006,.006,dk,{x:.05,z:-.16});tb(G,.62,.7,.05,.13,.05,.13,0xd8c98a,{x:.0,z:.02})}));rec=node(R,.105,1.35,-.1);rec.add(part(m,G=>handset(G)))};
 // the one you hold, at your ear
 const arm=W.ARM;W.ARM=(w,ar,el,B,t,go)=>{let r=null;if(arm)r=arm(w,ar,el,B,t,go);const c=w.call;if(!c){if(H)H.visible=false;return r}if(!H||H.B!==B){H=node(B.ar[1],.03,-.27,0);H.B=B;H.add(part(B.m,G=>handset(G)))}H.visible=true;const u=clamp((w.t-c.q)/.4,0,1);ar[1]=ar[1]*(1-u)+.62*u;el[1]=el[1]*(1-u)+2.5*u;B.ar[0].rotation.y=.12*u;H.rotation.z=-3.0;return r};
 return(w,t,dt)=>{const q=near(w);R.visible=false;if(!q||K.sealed()||q[1]>40)return;const P=q[0];if(!made)build();if(L!==P){L=P;P.y=C.height(P.x,P.z)||0}R.visible=true;R.position.set(P.x,P.y,P.z);R.rotation.y=-P.f;const off=w.call&&w.call.P===P||man&&!man.off&&man.P===P;rec.visible=!off;const sh=P.shake!==undefined&&w.t-P.shake<1.35?1:0;rec.rotation.z=sh*sin(t*70)*.05;K.litBy(m,P.x,P.y+1,P.z)}});
})(typeof window!=='undefined'?window:globalThis);
