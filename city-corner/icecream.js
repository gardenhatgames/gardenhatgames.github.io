// The ice cream truck: on most dry afternoons it goes round the city, five streets a day out of fourteen, an hour in each. You hear it before you see it. Children come out, stand in line, eat, and go in again.
// Where it is at a given hour is settled by the date, and it's there whether you are or not. W.ICECREAM: {AT,plan(day),where(w),get cur}
(function(root){
'use strict';
const W=root.WORLD,T=root.TOUCH;if(!W||!T||!T.lane)return;const C=W.CITY,{hyp,clamp}=C,PI=Math.PI,rnd=Math.random;
const kid=(name,skin,hair,top,legs,style,h,hello,line,eat,again,bye,x)=>({name,look:Object.assign({skin,hair,top,legs,style,h},x),pace:h>.9?1.15:1.9,hello:[hello],again:[again],now:{line:[line],eat:[eat],any:[line]},self:[eat],bye:[bye]});
// house, x, z of the truck, which way the street runs, how wide the pavement is, who comes out for it
const AT=[
['b52.0',47.76,-79.06,-1.3339,1.9,[
 kid('Tink',0xf0c9a4,0x8a4a2c,0xe8b84a,0x4a5a7a,'tail',.68,"I heard it from the bath.","I've got it all in small ones. She's going to count it.","It's running down to my elbow. I let it.","It got to my elbow.","I have to go back in the bath."),
 kid('Mr. Dodge',0x7a5038,0x9a948c,0x6a7f8a,0x3a3a44,'short',1.02,"Third floor. I had my shoes on before it turned the corner.","I tell the children they were first. They weren't.","One a week. My daughter thinks none a week.","Don't mention this upstairs.","Eat it before the bend, that's my advice.")]],
['b692.6',154.67,130.49,.3218,1.85,[
 kid('Spud',0xb97c56,0x2b211d,0x5a8f5a,0x4a4038,'wild',.77,"He gives you more if you don't say please too much.","I'm deciding. Don't talk or I'll have to start again.","I bit the bottom off. Now I have to hurry.","I always bite the bottom off.","It's going. It's going! Bye."),
 kid('Lolly',0x5f3d2b,0x191516,0xf0a0b0,0x5a4a6a,'afro',.7,"Mine's for my sister. I'm only carrying it.","Two. One's for my sister. I'm going to say it twice so I don't forget.","My sister said I could straighten it.","It's straight now. It's quite short.","I have to run or there's none left for her.")]],
['b85.7',-190.61,-111.27,-.2541,2.5,[
 kid('Priscilla from accounts',0xe3b48f,0x4a3428,0xf1ece0,0x34405a,'bun',.98,"There are nineteen of us up there. They sent me with a list.","Nineteen. I'm so sorry. You go first.","I'm eating mine down here. They can't see this side.","I told them the line was long.","Hold the lift if you're going that way."),
 kid('Dom',0x8a5a42,0x191516,0x4a7fa0,0x2f3340,'short',1.0,"I drive a bus. I'm parked. It's allowed. It's nearly allowed.","If a bus honks, it's my bus.","I can do a cone in four stops.","Forty people are watching me eat this.","Right. Fares, please.",{cap:0x2f3f5a})]],
['b703.4',312.25,-66.15,0,2.1,[
 kid('Twyla',0xd9a07a,0x6b5138,0x8fb0d8,0x6a4a4a,'long',.74,"We had lunch late so I'm not allowed. So I'm just standing.","I'm not buying. I'm keeping my brother company.","It isn't mine. I'm holding it. This bit fell in my mouth.","It's still not mine.","You didn't see me."),
 kid('Little Ray',0xd9a07a,0x6b5138,0xd8603a,0x4a5a4a,'short',.64,"I want the blue one. There isn't a blue one. I want it.","Up. I can't see. Up!","Cold. Cold! More.","My tooth's cold. This one.","Bye truck.")]],
['b563.2',239.05,-287.39,1.9974,2.1,[
 kid('Seraphina',0xb97c56,0x191516,0x3f9a9a,0x3a3a4a,'long',.82,"You can hear it from the piano. My teacher just closes the lid.","I've got eleven minutes left of a lesson I've already paid for.","If I play with sticky hands she'll know.","She'll know anyway. She's behind me.","Back to my scales."),
 kid('Miss Pomeroy',0xf0cbb0,0xc9c4bc,0xa87a9a,0x4a4550,'bun',.93,"One cannot compete with that thing. One may as well have a strawberry.","It's a half tone flat. It has been for six years.","It's the left hand I mind. There isn't one.","Flat again. Did you hear?","Mind your sleeves.",{glasses:1})]],
['b141.17',-386.4,19.34,-.089,2.15,[
 kid('Hoover',0x6b4531,0x191516,0xf0d060,0x3f4f6a,'short',.79,"You know the mailman? He gets one free. I'm going to be the mailman.","I ran round the block once already because it was too far away to wait.","Down the middle, then round the edge. That's the way to do it.","I've changed how I do it.","Keep to the shade side, it lasts longer."),
 kid('Greta May',0xf0c9a4,0xc9a06a,0x7ac0a8,0x8a5a5a,'tail',.66,"The dog wants one. The dog's not allowed out because of last time.","Last time the dog went in the truck.","I'm saving him the end.","There's no end left. He'll smell it on me.","I've got to go and be licked.")]],
['b528.0',-415.65,-276.14,2.8903,2.15,[
 kid('Digby',0xe3b48f,0x8a4a2c,0x5f7fc0,0x4a4550,'wild',.8,"I had a dollar in the summer coat. I forgot I'd hidden it from myself.","It's an old dollar. It should still work.","I found another one in the other pocket.","I'm going through all the coats tonight.","Check your coats!"),
 kid('Lana',0x9a6544,0x2b211d,0xe07050,0x3a4a5a,'bun',.96,"My mother used to say it only rings when it's sold out.","I believed that until I was fourteen.","I tell mine the truth. It costs me.","Two of mine are behind that hedge.","Don't let it drip on the step.")]],
['b421.3',72.2,-507.55,-2.0427,1.95,[
 kid('Hux',0xf0cbb0,0xd8b880,0x9a6ab0,0x4f6a5a,'short',.72,"He can't get up the hill. He has to go backwards for a bit first.","We push, if he asks. He's never asked.","You have to lean when you eat it here, or it slides.","See? It slid.","Lean!"),
 kid('Bodhi',0x7a5038,0x191516,0xe0c050,0x51505a,'afro',.83,"I came down all the steps. Two hundred and six.","If I eat it on the way up I'm level at the hundred and tenth.","I'm sitting this one out down here.","I'm still not going up.","Going up. Nearly.")]],
['b457.5',-267.06,-468.96,2.4417,2.1,[
 kid('Pru',0xc98f67,0x4a3a2c,0xf08a6a,0x5f6f8a,'long',.76,"My gran does the window with the bell and I do the running.","She likes the plain ones. I say they're out of plain.","They weren't out of plain.","She's looking. Is she looking?","I'm late with hers. Bye."),
 kid('Big Hank',0xf0c9a4,0x9a948c,0x7a6a5a,0x3a3f4d,'beard',1.07,"I'm the size I am because of that truck.","He starts mine when he turns in. We don't discuss it.","I stand here till it's gone, or they see me coming in with it.","That was the first one.","Go steady.",{apron:0xd8cdb8})]],
['b131.0',47.43,-258.81,-1.4537,2.1,[
 kid('Zuzu',0xa56a48,0x191516,0x6ab0e0,0x7a3f5a,'tail',.69,"My brother's lying in the road so it can't leave. It's all right, it's only his foot.","Get up, Chip. It's our turn. Chip, get up.","He got up.","He wants to do the foot again.","Chip! Foot!"),
 kid('Goldie',0xe3b48f,0xb8b4ac,0x5a8a7a,0x4a4038,'bun',.94,"It used to be a horse. I'm not joking. A horse and a bell.","The horse knew which doors.","You ate faster, with a horse looking at you.","This one doesn't know any of the doors.","Well. Back to my soup.")]],
['b81.2',-216.02,-282.1,-1.8266,2.5,[
 kid('Ronan',0x5f3d2b,0x191516,0xf1ece0,0x2f3340,'short',1.03,"I'm in a meeting. I said I had to close a window.","They can hear it. They can all hear it.","One more minute of closing the window.","It was a very stiff window.","Do I have any on my tie?"),
 kid('Ginevra',0xf0cbb0,0x8a4a2c,0x3a7a6a,0x3a3a44,'long',.97,"I came down for a letter and now I've got a cone and no letter.","What was I sending? It was important on the stairs.","It'll come to me. This is helping.","It was the rent. I remember now.","The mailbox is that way. I'm going that way.")]],
['b709.15',326.75,129.5,.1799,2.1,[
 kid('Kit Two Shoes',0xd9a57a,0x6b5138,0x8a9a4a,0x4a5a7a,'wild',.73,"One of these is my dad's. They were by the door.","Don't step on it, there's a lot of shoe there with nobody in it.","If I walk slow they stay on.","I lost one. It's by your foot.","Clop, clop. That's me."),
 kid('Zelma',0x6b4531,0x2b211d,0xd0a0d0,0x4a4550,'afro',.95,"I've been painting the hall since six. That's my dinner, there.","Not lemon. I've been looking at lemon all day.","I sat down. I don't think I'll be able to do the ceiling.","The hall can stay half.","Don't touch the banister at fourteen.")]],
['b751.2',238.95,-455.25,2.8923,2,[
 kid('Pogo',0xe3b48f,0x4a3428,0xc04a4a,0x3f5a4a,'short',.81,"We put a tin can in the road and he goes round it. Every time.","He could just go over it.","Next week it's going to be two cans.","It's a good can. It's been here since spring.","Mind the can."),
 kid('Mimi',0xb97c56,0x191516,0xf0c878,0x4a3f6a,'tail',.71,"I'm allowed one if I bring in the washing. I brought in some.","A sheet touched the ground. If anybody asks, it was the wind.","I got some on the sheet.","It was the wind.","I've still got socks to do.")]],
['b217.0',-537.12,-47.24,3.0776,2.15,[
 kid('Monty',0x9a6544,0x191516,0x5a9ac0,0x51505a,'short',.78,"You have to stand where he can see you, or he does the corner first and then there's no choc.","He saw me. He nodded.","I got the last choc. Look at that. That's the last one.","Somebody offered me a bike for it.","Come early. That's all it is."),
 kid('Queenie',0xd9a07a,0x9a948c,0xb0584a,0x3a3a44,'bun',.92,"I don't even like it. I like the walk to it.","It's eleven steps. In winter there's no reason to do them.","Vanilla. It tastes of being out.","See, now I'll stand here a bit.","Same time, if it's dry.")]]
].map(([id,x,z,f,k,kids],i)=>({i,id,x,z,f:f+PI/2,k,kids}));
// more of them, from up and down the street: nobody you'd know by name
const some=(skin,hair,top,legs,style,h,a,b)=>({look:{skin,hair,top,legs,style,h},pace:h>.9?1.2:1.9,hello:[a],again:[b],now:{any:[a]},self:[b],bye:[b]});
const MORE=[some(0xe3b48f,0x2b211d,0x4f8fc0,0x4a4550,'short',.74,"Is this the end of the line?","Is it still the end?"),some(0x7a5038,0x191516,0xf0a050,0x35506b,'tail',.7,"I'm with him. He's paying.","He's still paying."),some(0xf0c9a4,0xc9a06a,0x8abf7a,0x5a4a4a,'long',.79,"Sprinkles are for babies. I'm having sprinkles.","They're good sprinkles."),some(0xb97c56,0x2b211d,0xe06a80,0x3a3f4d,'short',.67,"Mom's at the window. Wave.","Wave again."),some(0xc98f67,0x4a3428,0xf1ece0,0x4a5a4a,'short',1.0,"I'm only here for the kid.","The kid's having two."),some(0x5f3d2b,0x191516,0x9ad0c0,0x5a3f6a,'afro',.76,"Go in front, I'm still counting.","I had it, and then you talked.")];
const DRIVER={name:'Skeeter',look:{skin:0xd9a57a,hair:0x3a3230,top:0xf6f2ea,legs:0x3f4a5a,style:'short',h:.99,cap:0xf6f2ea},pace:1,hello:["What'll it be? It'll be vanilla. The other one's playing up."],again:["Back again? I've only been gone from here twice."],now:{serve:["One at a time, hands where I can see them.","That's a drip, that's not a hole. It's meant to do that."],idle:["I don't hear it anymore. People ask how I stand it. I hear it when it stops.","The tune's got a note missing. It's been missing since before me.","If the sky goes gray I might as well drive home. Nobody runs out in the gray."],shut:["That's it here. I'm wanted three streets over."]},self:["Winters I fix radiators. It's the same people, in more clothes."],bye:["Keep it upright."]};
/* ---------- when and where ---------- */
const SPAN=1.02,GAP=.16,memo=new Map();
function plan(d){if(memo.has(d))return memo.get(d);if(memo.size>60)memo.clear();const R=T.dice('icecream',d),L=[];if(R()<.86){const left=AT.slice();let at=left.splice(R()*left.length|0,1)[0],h=13.25+R()*.4;for(let i=0;i<5;i++){L.push({P:at,a:h,b:h+SPAN,d,i});h+=SPAN+GAP;left.sort((p,q)=>hyp(p.x-at.x,p.z-at.z)-hyp(q.x-at.x,q.z-at.z));at=left.splice(Math.min(left.length-1,R()*4|0),1)[0]}}memo.set(d,L);return L}
// the stop it's at now, or on its way to: {P,a,b}. null: not today, not now, or it's raining
const where=w=>{if(!T.dry(w))return null;const h=w.hour%24;for(const s of plan(T.day(w)))if(h>=s.a-GAP*.6&&h<s.b)return s;return null};
let cur=null,tick=0,OB=[];W.ICECREAM={AT,plan,where,get cur(){return cur}};
/* ---------- the four kinds ---------- held and eaten like the fruit (small.js) */
const FRUIT=root.SMALL&&root.SMALL.FRUIT,KINDS=[['vanilla',0xfaf3df,0xf1e6c8,'Vanilla. It leans a bit.'],['strawberry',0xf3b0b8,0xe594a2,'Strawberry, with seeds in it.'],['lime',0xcfe6a0,0xb6d584,'Lime ice. It hurts, in a good way.'],['chocolate',0x7a4a34,0x673c2a,'Chocolate. You got the last of the tub.']],CONE=0xd9a35c;
const swirl=(tb,G,c,e,n,o={})=>{const x=o.x||0,z=o.z||0,k=o.k||1,y=o.y||0;if(n>1)tb(G,y+.05*k,y+.085*k,.04*k,.04*k,.043*k,.043*k,c,{x,z});if(n>2)tb(G,y+.085*k,y+.12*k,.036*k,.036*k,.03*k,.03*k,e,{x:x+.003*k,z});if(n>3)tb(G,y+.12*k,y+.15*k,.027*k,.027*k,.019*k,.019*k,c,{x:x-.003*k,z});if(n>4)tb(G,y+.15*k,y+.182*k,.016*k,.016*k,.003*k,.003*k,e,{x,z:z+.004*k})},wafer=(tb,G,o={})=>{const x=o.x||0,z=o.z||0,k=o.k||1,y=o.y||0;tb(G,y-.09*k,y+.05*k,.008*k,.008*k,.034*k,.034*k,CONE,{x,z});tb(G,y+.03*k,y+.055*k,.036*k,.036*k,.04*k,.04*k,0xc98f4a,{x,z})};
if(FRUIT)for(const[k,c,e,t]of KINDS)FRUIT['cone '+k]={c,in:e,b:5,n:'cone',t,dust:0xe0b478,make:(K,m)=>{const a=K.node(null),b=K.node(null),q=[1,2,3,4,5].map(n=>{const s=K.part(m,G=>{wafer(K.tb,G);swirl(K.tb,G,c,e,n)});a.add(s);return s});return{a,b,see:n=>{a.scale.set(1,1,1);q.forEach((s,i)=>s.visible=i===n-1)}}}};
W.HOLDS.cone0=(tb,G)=>{wafer(tb,G,{x:.02,z:.03,y:.14});swirl(tb,G,KINDS[0][1],KINDS[0][2],5,{x:.02,z:.03,y:.14})};W.HOLDS.cone1=(tb,G)=>{wafer(tb,G,{x:.02,z:.03,y:.14});swirl(tb,G,KINDS[1][1],KINDS[1][2],5,{x:.02,z:.03,y:.14})};W.HOLDS.cone2=(tb,G)=>{wafer(tb,G,{x:.02,z:.03,y:.14});swirl(tb,G,KINDS[2][1],KINDS[2][2],4,{x:.02,z:.03,y:.14})};
/* ---------- one street of it, near you ---------- */
W.POSE.icserve=(t,a)=>({ar:[.7+Math.sin(t*2.1)*.25,1.0+Math.sin(t*1.7+1)*.2],el:[.9,.75],lean:-.05});W.POSE.icup=(t,a)=>({ar:[.05,1.55],el:[.2,.35]});W.POSE.iceat=(t,a)=>{const u=Math.sin(t*.9+a.i);return{ar:[.1,.95+(u>.5?.35:0)],el:[.25,1.35+(u>.5?.35:0)],lean:u>.5?-.05:0}};
const ST={u0:.35,q:.72};
function lay(s){const P=s.P,g2=T.frame(P.x,P.z,P.f),y0=T.floor(...g2(-1.95,ST.u0)),ys=T.floor(...g2(1.6,0)),g=(r,u)=>{const e=g2(r,u);return[e[0],e[1],r>-1.3?ys:y0]};return{s,P,g,y0,ys,D:P.D||(P.D=T.doors(P.id,P.x,P.z,P.f,-1.25-P.k)),F:P.f+PI/2}}
const wall=G=>-1.25-G.P.k+.45,mid=G=>-1.25-Math.max(.95,G.P.k*.62);
const door=(G,k)=>{const D=G.D,d=D[k%Math.min(4,D.length)]||{u:12,r:wall(G)};return d};
const home=(G,k)=>{const d=door(G,k);return[G.g(mid(G),d.u),G.g(d.r+.12,d.u)]};
const eatAt=(G,k)=>{const u=[1.7,-2.6,2.6,-3.4,3.3][k%5];return G.g(k%2?wall(G)+.25:wall(G),u)},lineAt=(G,n)=>G.g(-1.78,ST.u0-n*ST.q);
const put=(a,p,f)=>{a.x=p[0];a.z=p[1];a.y=p[2];if(f!==undefined)a.f=f};
// who comes: two you may get to know and up to two more. k: when, in hours after it stops
function guests(G){const R=T.dice('icg',G.s.d,G.P.i),L=G.P.kids.map((v,k)=>({v,k,id:'ic:'+G.P.i+':'+k}));const a=R()*MORE.length|0;L.push({v:MORE[a],k:2,id:'ic:m'+a});if(R()<.6){const b=(a+1+(R()*(MORE.length-1)|0))%MORE.length;L.push({v:MORE[b],k:3,id:'ic:m'+b})}L.sort(()=>R()-.5);L.forEach((o,i)=>{o.at=.05+i*.11+R()*.03;o.n=i;o.kind=R()*3|0});return L}
function start(w,s,come){const G=lay(s),M={s,G,who:[],van:{x:G.P.x,z:G.P.z,f:G.F},st:'park',line:[],served:0,open:1};M.guests=guests(G);const h=w.hour%24-s.a;
 if(come){const L=T.backlane(G.P.x,G.P.z,G.F);if(L&&!T.seen(w,L[0][0],L[0][1],3)){M.st='come';M.dr={P:L,s:0,v:4.5};M.van={x:L[0][0],z:L[0][1],f:L[0][2]};M.open=0}else if(T.seen(w,G.P.x,G.P.z,4))return null}
 M.t0=s.a;cur=M;if(M.st==='park'){sal(w,M);for(const o of M.guests){const e=h-o.at;if(e<.02)continue;o.in=1;if(e>.86)continue;const a=enter(w,M,o);if(e>.34){a.hold='cone'+o.kind;put(a,eatAt(G,o.n),T.wrap(G.P.f+(o.n%2?.5:-.4)));a.st='eat';a.mode='eat';a.wt=(.86-e)*42;a.way=[]}else{M.line.push(a);put(a,lineAt(G,M.line.length-1),G.P.f);a.st='line';a.way=[]}}}return M}
function sal(w,M){const G=M.G,a=T.put(w,'ic:sal',DRIVER,{own:sell,M,st:'in'});a.x=G.g(-.42,ST.u0)[0];a.z=G.g(-.42,ST.u0)[1];a.y=G.ys+.5;a.f=G.P.f+PI;a.mode='idle';T.as(a,'stand');M.who.push(a);M.sal=a}
function enter(w,M,o){const G=M.G,a=T.put(w,o.id,o.v,{own:guest,M,o,st:'come',mode:'line'}),H=home(G,o.n).reverse();put(a,H[0]);a.way=[H[1]];a.f=G.P.f;M.who.push(a);return a}
function sell(w,a,dt){const M=a.M,G=M.G;a.sp=0;a.y=G.ys+.5;const on=M.sv>0||W.ICECREAM.order;a.mode=M.open===0?'shut':on?'serve':'idle';if(a.talk){a.look=Math.atan2(w.p.z-a.z,w.p.x-a.x);return}T.as(a,on?'icserve':'stand');const f=M.line[0];a.look=f?Math.atan2(f.z-a.z,f.x-a.x):hyp(w.p.x-a.x,w.p.z-a.z)<3.4?Math.atan2(w.p.z-a.z,w.p.x-a.x):null}
function guest(w,a,dt){const M=a.M,G=M.G;
 if(a.st==='go'){if(T.busy(w,a,dt))return;if((a.wt-=dt)>0){a.sp=0;return}if(T.walk(w,a,dt,a.q.pace*.8)){T.gone(w,a);M.who=M.who.filter(q=>q!==a)}return}
 if(!M.open&&a.st!=='eat'||a.st==='eat'&&a.wt<0&&!a.talk&&!(w.chat&&w.chat.who.includes(a.id))){M.line=M.line.filter(q=>q!==a);a.st='go';a.spot=null;a.wt=a.o.n*.5;a.way=[G.g(mid(G),clamp(-(a.x-G.P.x)*Math.sin(G.P.f)+(a.z-G.P.z)*Math.cos(G.P.f),-6,6)),...home(G,a.o.n)];return}
 if(a.st==='come'){if(T.busy(w,a,dt)||(a.n1=(a.n1||0)+1)<4)return;a.spot=null;if(!M.line.includes(a)&&a.way.length<2&&(!a.way.length||a.in2)){M.line.push(a);a.st='line';return}if(T.walk(w,a,dt,a.q.pace))a.in2=1;return}
 if(a.st==='line'){const i=M.line.indexOf(a),p=lineAt(G,i),d=hyp(p[0]-a.x,p[1]-a.z);a.mode='line';if(T.busy(w,a,dt)&&d<3)return;if(d>.12){a.spot=null;a.way=[p];T.walk(w,a,dt,d>2?a.q.pace:.8);return}a.way=[];a.sp=0;T.turn(a,i?G.F:G.P.f,dt,6);
  if(i)T.as(a,'stand');else{T.as(a,'icup');if(M.sv===undefined||M.sv<=0&&M.svf!==a){M.sv=4.2;M.svf=a;T.hear('scoop',a.x,a.z,.6)}M.sv-=dt;if(M.sv<=0){M.sv=0;M.svf=null;M.sv=undefined;a.hold='cone'+a.o.kind;M.line.shift();M.served++;a.spot=null;a.st='take';a.mode='eat';a.way=[G.g(mid(G),ST.u0+(a.o.n%2?-1:1)*.9),eatAt(G,a.o.n)]}}return}
 if(a.st==='take'){if(T.busy(w,a,dt))return;if(T.walk(w,a,dt,1)){a.st='eat';a.wt=18+a.o.n*3+rnd()*5}return}
 a.wt-=dt;if(T.busy(w,a,dt))return;a.sp=0;T.turn(a,G.P.f+(a.o.n%2?.5:-.4)+Math.sin(w.t*.17+a.i)*.4,dt,2);T.as(a,'iceat')}
function finish(w){const M=cur;for(const a of M.who)T.gone(w,a);cur=null;OB=[];order=null}
let order=null;Object.defineProperty(W.ICECREAM,'order',{get:()=>order});
W.STEPS.push((w,dt)=>{const p=w.p;if(w.noFolk)return;const h=w.hour%24;
 if(tick++%15===0){if(cur){const d=hyp(cur.G.P.x-p.x,cur.G.P.z-p.z),far=hyp(cur.van.x-p.x,cur.van.z-p.z);if(Math.min(d,far)>104&&!cur.who.some(a=>a.talk)||cur.s.d!==T.day(w)||h>cur.s.b+1.2||h<cur.s.a-.5)finish(w)}
  if(!cur){const s=where(w);if(s&&s!==start.no&&hyp(s.P.x-p.x,s.P.z-p.z)<92){const fresh=h<s.a+.12&&start.last===s.d&&start.lh!==undefined&&start.lh<s.a&&s.a-start.lh<.4;if(h>=s.a||fresh)start(w,s,fresh||h<s.a+.1&&start.lh<s.a)}}start.last=T.day(w);start.lh=h}
 const M=cur;if(!M)return;const G=M.G,s=M.s,e=h-s.a;
 if(M.st==='come'){if(T.drive(w,M.dr,M.van,dt)){M.st='park';M.open=1;M.dr=null;M.van={x:G.P.x,z:G.P.z,f:G.F};M.lag=Math.max(0,e);sal(w,M);T.hear('hatch',M.van.x,M.van.z,.9);M.op=0}}
 if(M.st==='park'){M.op=Math.min(1,(M.op===undefined?1:M.op)+dt*.8);if(M.open)for(const o of M.guests)if(!o.in&&e>o.at+(M.lag||0)*.6&&e<.72){o.in=1;if(!w.people.some(a=>a.id===o.id))enter(w,M,o)}
  if((h>=s.b||!T.dry(w))&&M.open){M.open=0;M.cl=5;T.chat(w,[['ic:sal',"That's me. Mind the wheels!"]],14);T.hear('hatch',M.van.x,M.van.z,.9)}
  if(!M.open){M.op=Math.max(0,M.op-dt*1.1);M.cl-=dt;if(M.cl<0&&!(M.sal&&M.sal.talk)){if(M.sal){T.gone(w,M.sal);M.who=M.who.filter(q=>q!==M.sal);M.sal=null}const L=M.lane===undefined?M.lane=T.lane(G.P.x,G.P.z,G.F):M.lane;if(L){M.st='off';M.dr={P:L,s:0,v:0,off:1}}else if(!T.seen(w,G.P.x,G.P.z,4))M.st='gone'}}}
 if(M.st==='off'&&T.drive(w,M.dr,M.van,dt)){if(!T.seen(w,M.van.x,M.van.z,3)||hyp(M.van.x-p.x,M.van.z-p.z)>60)M.st='gone';else M.dr.s-=.1}
 if(order){order.t-=dt;if(order.t<=0){const k=order.k;order=null;if(hyp(p.x-G.g(-1.8,ST.u0)[0],p.z-G.g(-1.8,ST.u0)[1])<2.4&&!w.fruit){w.fruit={k:'cone '+KINDS[k][0],left:5,next:6+rnd()*4,up:0,got:w.t}}}}
 const V=M.van,c=Math.cos(V.f),n=Math.sin(V.f);OB=M.st==='gone'?[]:[C.ob(V.x,V.z,2.42,.93,c,n,G.ys-.1,G.ys+2.5,{van:1})]});
W.LANDS.push({id:'icecream',has:(x,z)=>!!cur&&hyp(x-cur.van.x,z-cur.van.z)<5,h:()=>null,near:()=>OB});
let bag=0;W.FOCUS.push((w,try_)=>{const M=cur,p=w.p;if(!M||M.st!=='park'||!M.open||w.talk||order||w.fruit||!M.sal||p.ride||p.sit)return;const a=M.G.g(-1.72,ST.u0),b=M.G.g(-.9,ST.u0);if(hyp(p.x-a[0],p.z-a[1])<1.5)try_('small',{label:'Get a cone',go:w=>{order={t:2.4,k:bag++%4};T.hear('scoop',b[0],b[1],.7)}},b[0],p.y,b[1],1.9,-1.2)});
const looks=["TWO FOR THE PRICE OF TWO, somebody has painted, and then thought about it.","There's a tooth in a jar by the napkins. A small one.","A dent over the wheel, in the shape of a bicycle."];T.sight({t:looks,r:1.3},w=>{const M=cur;if(!M||M.st!=='park')return null;const e=M.G.g(-1.35,-1.5);return[e[0],M.G.y0,e[1]]});
/* ---------- what it looks like ---------- its nose toward +x, the hatch on its right */
W.LIVE.push(K=>{const{node,part,tb,scene}=K,m=K.mat(true),R=node(scene),cream=0xf6efdf,mint=0x9fd4c4,rose=0xe58a92,dk=0x2b2d33,in_=0xd8d2c0;let flap=null,made=0;
 const letters=(G,str,s,x,y,z,sg,c)=>{let w=0;const L=[...str].map(ch=>{const q=C.glyph(ch);w+=q.n+1;return q});let X=-(w-1)*s/2;for(const q of L){for(const[k,r,n,h]of q.out){const a=x+sg*(X+(k+n/2)*s);tb(G,y+(5-r-h)*s,y+(5-r)*s-s*.08,n*s/2-s*.04,.004,n*s/2-s*.04,.004,c,{x:a,z})}X+=(q.n+1)*s}};
 const build=()=>{made=1;R.add(part(m,G=>{const h0=ST.u0-.75,h1=ST.u0+.75;// the box, with an opening in its right side
  tb(G,.42,.5,2.35,.92,2.35,.92,dk);tb(G,.5,.54,1.62,.88,1.62,.88,in_,{x:-.7});tb(G,.5,2.45,1.62,.02,1.62,.02,cream,{x:-.7,z:-.92});tb(G,.55,2.4,1.58,.01,1.58,.01,in_,{x:-.7,z:-.89});for(const x of[-2.3,.9])tb(G,.5,2.45,.02,.93,.02,.93,cream,{x});tb(G,2.42,2.5,1.66,.95,1.6,.9,cream,{x:-.7});
  const seg=(x0,x1,y0,y1)=>tb(G,y0,y1,(x1-x0)/2,.02,(x1-x0)/2,.02,cream,{x:(x0+x1)/2,z:.92});seg(-2.32,h0,.5,2.45);seg(h1,.92,.5,2.45);seg(h0,h1,.5,1.32);seg(h0,h1,2.12,2.45);tb(G,1.3,1.35,.78,.14,.78,.14,0xc9cdd0,{x:ST.u0,z:1.0});
  for(const z of[-.945,.945]){tb(G,.72,.98,1.6,.006,1.6,.006,mint,{x:-.7,z});tb(G,.98,1.02,1.6,.007,1.6,.007,rose,{x:-.7,z})}
  letters(G,'SOFT ICE',.055,-1.25,1.75,.943,1,0xc05a68);letters(G,'SOFT ICE',.075,-.7,1.6,-.943,-1,0xc05a68);
  for(let i=0;i<4;i++){const c=KINDS[i][1];tb(G,1.12,1.42,.09,.004,.09,.004,0xfffaf0,{x:-2.05+i*.32,z:.943});tb(G,1.27,1.37,.04,.004,.025,.004,c,{x:-2.05+i*.32,z:.948});tb(G,1.16,1.27,.006,.004,.035,.004,CONE,{x:-2.05+i*.32,z:.948})}
  // inside: a counter, the machine, tubs
  tb(G,.54,1.25,1.4,.2,1.4,.2,0xb8bcc0,{x:-.8,z:-.66});tb(G,1.25,1.85,.2,.18,.2,.18,0xd0d4d8,{x:-.35,z:-.66});tb(G,1.45,1.5,.03,.08,.03,.08,dk,{x:-.35,z:-.46});for(let i=0;i<3;i++)tb(G,1.25,1.4,.1,.1,.12,.12,KINDS[i+1][1],{x:-1.1-i*.3,z:-.62});tb(G,2.36,2.4,.9,.06,.9,.06,0xfff6e0,{x:-.6,z:.1,glow:0xffe6b0});
  // the nose
  tb(G,.42,1.2,.72,.9,.7,.88,cream,{x:1.62});tb(G,1.2,2.05,.6,.88,.32,.84,0x86a6b0,{x:1.42,tx:-.2});tb(G,2.02,2.14,.46,.88,.44,.86,cream,{x:1.2});for(const s of[-1,1]){tb(G,.62,.82,.02,.12,.02,.12,0xfff3cf,{x:2.33,z:s*.66,glow:0xffe2a0});tb(G,.95,1.05,.02,.09,.02,.09,0xb02a22,{x:-2.33,z:s*.78,glow:0xd02a1a});tb(G,.72,.98,.7,.006,.7,.006,mint,{x:1.6,z:s*.905})}tb(G,.42,.56,.05,.92,.05,.92,0x9aa0a4,{x:2.38});tb(G,.42,.56,.05,.92,.05,.92,0x9aa0a4,{x:-2.36});
  for(const x of[-1.55,1.5])for(const s of[-1,1])for(let i=0;i<6;i++){const a=i/6*PI*2+.5;tb(G,.31+Math.sin(a)*.17-.12,.31+Math.sin(a)*.17+.12,.13,.09,.13,.09,0x24252a,{x:x+Math.cos(a)*.17,z:s*.84});if(!i)tb(G,.22,.4,.09,.095,.09,.095,0xd8dcdf,{x,z:s*.84})}
  // the big one on the roof, and the horn it sings through
  wafer(tb,G,{x:-1.55,y:3.0,k:5.4});swirl(tb,G,0xfaf3df,0xf3b0b8,5,{x:-1.55,y:3.0,k:5.4});tb(G,2.5,2.66,.06,.06,.16,.16,0xb9bdc2,{x:.55,z:.2})}));
  flap=node(R,ST.u0,2.12,.93);flap.add(part(m,G=>{for(let i=0;i<5;i++)tb(G,-.8,0,.15,.012,.15,.012,i%2?cream:rose,{x:-.6+i*.3})}))};
 return(w,t,dt)=>{const M=cur;R.visible=false;if(!M||M.st==='gone'||K.sealed())return;const V=M.van;if(hyp(V.x-w.p.x,V.z-w.p.z)>104)return;if(!made)build();R.visible=true;const run=M.dr?Math.sin(t*23)*.006:0;R.position.set(V.x,M.G.ys+run,V.z);R.rotation.y=-V.f;const o=M.op===undefined?M.st==='park'?1:0:M.op;flap.rotation.x=-(o*o*(3-2*o))*1.75;K.litBy(m,V.x,M.G.ys+1,V.z)}});
/* ---------- the tune ---------- made for it: a music box, a little slow, with one note that doesn't sound anymore */
T.KIND.scoop=(K,g,n)=>{for(let i=0;i<3;i++)K.puff(g,n+i*.5,.35,.22,900+i*120,'bandpass',1.6)};T.KIND.hatch=(K,g,n)=>{K.thud(g,n,180,.7,.09);K.puff(g,n,.12,.4,1800,'bandpass',2);K.thud(g,n+.16,130,.6,.1)};
const TUNE=[[76,1],[79,1],[84,2],[81,1],[79,1],[76,2],[77,1],[81,1],[86,1.5],[84,.5],[83,2],[0,2],[74,1],[77,1],[83,2],[81,1],[79,1],[77,2],[76,1],[72,1],[74,1],[79,1],[72,2],[0,2]],BASS=[60,67,64,67,65,69,67,71,62,67,65,71,60,67,67,60],BEAT=.27;let len=0;const ON=TUNE.map(([k,l])=>{const o=len;len+=l;return[o,k,l]});
let next=0,base=null,flt=null,out=null;
const bell=(K,g,f,n,v,l)=>{for(const[q,a,d]of[[1,1,1],[3.01,.28,.35],[5.4,.1,.12]]){const o=K.ac.createOscillator(),e=K.amp(0,g);o.type='sine';o.frequency.value=f*q;o.connect(e);e.gain.setValueAtTime(0,n);e.gain.linearRampToValueAtTime(v*a,n+.006);e.gain.exponentialRampToValueAtTime(.0008,n+l*d+.08);o.start(n);o.stop(n+l*d+.12)}};
// it plays while it drives up, for a while once it stands, now and then after that, and when it goes
W.ICECREAM.plays=w=>{const s=where(w);if(cur&&cur.st==='off')return cur.van;if(!s)return null;if(cur&&cur.st==='come')return cur.van;const e=w.hour%24-s.a;return e<.17||e>.5&&e<.63||e>SPAN-.09?cur&&cur.s===s?cur.van:s.P:null};
W.NOISE.push((w,dt,n,room,K)=>{const V=W.ICECREAM.plays(w),d=V?hyp(V.x-w.p.x,V.z-w.p.z):999;if(!V||d>150){if(base!==null&&n>next)base=null;return}
 if(!out){out=K.amp(0,K.out);flt=K.filt('lowpass',3000,.4,out)}const v=.34*Math.pow(1-d/152,1.7)*(room?.22:1);out.gain.setTargetAtTime(v,n,.2);flt.frequency.setTargetAtTime(room?700:900+5200*Math.pow(1-d/152,2),n,.3);
 if(base===null||next<n-.5){base=n+.1;next=base;flt.i=0}while(next<n+.3){const i=flt.i%ON.length,[o,k,l]=ON[i],loop=Math.floor(flt.i/ON.length),at=base+(loop*len+o)*BEAT*(1+.012*Math.sin(flt.i*.7));if(k&&at>n-.05)bell(K,flt,440*Math.pow(2,(k-69-.35)/12),Math.max(n,at),.5,.9);if(o%2===0&&k&&at>n-.05)bell(K,flt,440*Math.pow(2,(BASS[(o/2|0)%16]-69-.35)/12),Math.max(n,at),.2,.7);flt.i++;next=base+(Math.floor(flt.i/ON.length)*len+ON[flt.i%ON.length][0])*BEAT}});
})(typeof window!=='undefined'?window:globalThis);
