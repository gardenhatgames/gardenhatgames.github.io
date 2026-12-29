// The Ferris wheel at the end of the lane through the fair. Twelve tubs, two or three people to a tub, a man with a lever. It stops tub by tub to let them off and on, goes round twice, and stops tub by tub again.
// Numbers to change first: FAST (how fast it goes round), ACC (how gently it starts and stops), REST (how long it stands at each tub), ROUNDS.
(function(root){
'use strict';
const W=root.WORLD,G=root.FG,H=root.HANDS;if(!G)return;const{hyp,clamp,lerp,wrap,rnd,pick,TAU,RED,CREAM,TEAL,YEL,WOOD,IRON,STEEL,CANV,mixc}=G;
const FAST=.2,ACC=.05,REST=4.4,ROUNDS=2,N=12,R=8.4,HA=10.75,HANG=2.15,L=1.45,STEP=TAU/N;
const q=G.put(0,46,0),F=[];for(const a of[-5,0,5])for(const d of[-2.4,0,2])F.push(G.gw(...q.at(a,d)));q.y=Math.max(...F)+.02;
const s={q,th:-Math.PI/2,om:0,goal:-Math.PI/2,st:'rest',t:2,left:N,sw:new Float32Array(N),sv:new Float32Array(N),bot:0,cov:null,me:-1};
const ang=i=>s.th+i*STEP,piv=i=>[Math.cos(ang(i))*R,HA+Math.sin(ang(i))*R];
// a point of a tub: x along the wheel, y up from the pivot (less than nothing: below), d across
const inTub=(i,x,y,d)=>{const[a,h]=piv(i),e=s.sw[i],c=Math.cos(e),n=Math.sin(e),p=q.at(a+x*c-y*n,d);return[p[0],q.y+h+x*n+y*c,p[1]]};
const SEAT=[[.44,-.27,-1],[.44,.27,-1],[-.44,.27,1],[-.44,-.27,1]];// where, and which way they look
const place=k=>{const i=k>>2,[x,d,e]=SEAT[k&3],p=inTub(i,x,-HANG+.02,d);return{x:p[0],y:p[1],z:p[2],f:q.f(e,0),sit:.48}};
const P=(a,d,y=0)=>{const e=q.at(a,d);return[e[0],y===null?G.gw(e[0],e[1]):q.y+y,e[1]]};
const ride=G.Ride({id:'wheel',seats:N*4,fill:.5,place,floor:k=>q.y+.2,gate:[P(-.3,-2.9,null),P(0,-1.5,.18)],out:[P(.3,-1.5,.18),P(1.1,-3,null),P(3.2,-5.4,null)],open:w=>!late(w),
 say:v=>{const T=root.WORDS&&root.WORDS.TALK;if(!T||!v.V)return;const d=v.kid?pick(KIDS):pick(UP);v.V.hello=[d[0]];v.V.now.walk=[d[1]];v.V.self=[d[2]];v.V.again=v.V.bye=[d[3]]}});
// what somebody says who sits across from you up there
const UP=[['Don\'t rock it. I\'m not saying you were going to.','I\'m looking at my knees till we\'re down. They\'re good knees.','I\'m fine on ladders. A ladder, you\'re holding it. This is holding me.','That\'s us. Oh, thank you. Thank you, ground.'],
 ['There\'s our bus. It looks like something you\'d lose down a sofa.','I count the roofs with washing on. Eleven. No, that\'s a dog.','I drive the twenty six. I never see it from the outside.','Bus at eleven. That one.'],
 ['We\'re going to stop at the top. We always stop at the top.','You can see where the road goes that I thought just went home.','I\'ve lived down there fifty years, and it\'s all in the wrong order from here.','Mind the step, it\'s lower than it looks.'],
 ['Oh! It\'s you again. Well, me again. We\'ve sat opposite each other all the way round.','I came up by myself on purpose. I hope that\'s all right.','I sort letters. It\'s all very close up, that sort of work.','It was nice, not talking. And talking.'],
 ['Is that smoke or is that weather?','He\'s on the ground with the coats. I\'m waving at him and he\'s looking at the coats.','He says he doesn\'t like heights. He\'s on the fourth floor.','Look at him. Still got both coats.'],
 ['You smell the onions, and then you don\'t, and then you do.','I\'m not looking at anything special. I\'m only up.','I dig wells. So it evens out.','Down we get.']],
 KIDS=[['I\'m touching the bar with one finger. One!','Everybody\'s hair. That\'s all you can see. Hair.','I\'m going to spit. No I\'m not. I was told.','Again! AGAIN!'],['If you jumped you\'d go on the tent and bounce.','That\'s my house. That\'s my school. I can cover it with my thumb.','I covered the whole school with my thumb.','Bye, thumb.']];
const late=w=>!G.on(w)||w.hour%24>22.3,near=w=>hyp(w.p.x-q.x,w.p.z-q.z),me=w=>w.p.sit&&w.p.sit.wheel?w.p.sit:null,taken=i=>[0,1,2,3].filter(j=>ride.seat[i*4+j]);
const bottom=()=>((Math.round((-Math.PI/2-s.th)/STEP)%N)+N)%N;
let far=true,said=0;
W.STEPS.push((w,dt)=>{const dn=near(w);if(dn>330){far=true;return}if(far){far=false;s.om=0;s.th=s.goal=-Math.PI/2+Math.round(rnd()*N)*STEP;s.st='rest';s.t=1+rnd()*4;s.left=1+(rnd()*N|0);s.sw.fill(0);s.sv.fill(0)}
 const shut=late(w);
 // it shuts in the middle of a round: no more rounds, straight down with you, or to the next tub
 if(shut&&s.up&&s.st==='go'){const z=me(w),c=Math.ceil((s.th+.48+Math.PI/2)/STEP);let g=c;if(z)while(((-g-(z.k>>2))%N+N*2)%N)g++;const to=-Math.PI/2+g*STEP;if(to<s.goal){s.goal=to;s.left=N}}
 s.up=!shut;const any=ride.seat.some(v=>v);s.cov=shut&&!any?1:0;if(s.cov){s.om=0;s.st='rest';s.t=2;s.left=N}
 else if(s.st==='rest'){const i=s.bot=bottom(),load=s.left>0||shut||s.down;s.t+=dt;
  if(load){// they get off, and then the next ones get on
   if(!s.offd){s.offd=1;for(let j=0;j<4;j++)if(ride.seat[i*4+j]&&ride.seat[i*4+j]!=='me')ride.off(i*4+j)}
   if(s.t>1.5&&!s.ond&&!shut){s.ond=1;const n=rnd()<.12?0:rnd()<.3?1:rnd()<.8?2:3;for(let j=0,c=0;j<4&&c<n;j++){const k=i*4+(j*3+1)%4;if(ride.seat[k])continue;const v=ride.wait(w);if(!v)break;ride.board(v,k);c++}}}
  const busy=taken(i).some(j=>{const v=ride.seat[i*4+j];return v!=='me'&&v.aboard&&v.aboard.st==='on'});
  if(s.t>(load?REST:1.2)&&!(busy&&s.t<12)&&!(s.meT&&w.t-s.meT<2.2)){s.offd=s.ond=0;s.t=0;s.down=0;const z=me(w);if(shut&&z&&z.k>>2!==i){s.left=N;s.goal=s.th+STEP*((i-(z.k>>2)+N)%N)}else if(s.left>0||shut){s.left--;s.goal=s.th+STEP}else{s.left=N;s.goal=s.th+TAU*ROUNDS}s.st='go'}}
 if(s.st==='go'){const rem=s.goal-s.th,want=Math.min(FAST,Math.sqrt(Math.max(0,2*ACC*.92*rem))),o=s.om;s.om+=clamp(want-s.om,-ACC*1.6*dt,ACC*dt);s.al=(s.om-o)/dt;s.th+=s.om*dt;if(rem<.0012||s.om<.0008&&rem<.01){s.th=s.goal;s.om=0;s.al=0;s.st='rest';s.t=0}}
 // the tubs hang free: they lag when it starts, and rock when it stops
 if(dn<190)for(let i=0;i<N;i++){const a=ang(i),c=Math.cos(a),n=Math.sin(a),ax=-R*(n*(s.al||0)+c*s.om*s.om),ay=R*(c*(s.al||0)-n*s.om*s.om),e=s.sw[i];s.sv[i]+=(-(9.8+ay)/L*Math.sin(e)-ax/L*Math.cos(e)-s.sv[i]*.42+Math.sin(w.t*.7+i*2.1)*.004)*dt;s.sw[i]+=s.sv[i]*dt}
 if(s.th>40){s.th-=TAU*4;s.goal-=TAU*4}});
/* ---------- you on it ---------- */
const sitMe=w=>{const p=w.p,z=me(w),c=place(z.k);p.x=c.x;p.z=c.z;p.y=c.y;p.vis=c.y;p.f=c.f;Object.assign(z,{x:c.x,y:c.y,z:c.z,h:c.sit,f:c.f});p.vx=p.vz=p.vy=p.sp=0;p.on=true};
const getOn=w=>{const i=s.bot,j=[1,2,0,3].find(j=>!ride.seat[i*4+j]);if(j===undefined)return;const p=w.p,k=i*4+j,b=P(.6,-3.2,null);ride.seat[k]='me';p.sit={wheel:1,k,bx:b[0],bz:b[2]};s.meT=w.t;s.sv[i]+=.12;w.p.car=null;sitMe(w);H.hear('tub',p.x,p.z,1);if(!said){said=1}};
const getOff=w=>{const z=me(w);if(!z)return;const p=w.p,b=P(.5,-1.6,.18);ride.seat[z.k]=null;s.sv[z.k>>2]-=.1;p.sit=null;p.x=b[0];p.z=b[2];p.y=p.vis=b[1];p.f=q.f(0,-1);p.on=true;p.vx=p.vz=0;s.meT=0;H.hear('tub',p.x,p.z,1)};
W.TAKES.push((w,inp)=>{const z=me(w);if(!z)return false;w.p.jh=!!inp.jump;if(!ride.seat[z.k])ride.seat[z.k]='me';sitMe(w);
 // when they shut, you're let off as it comes to you
 if(late(w)&&s.st==='rest'&&s.t>1.4&&s.bot===z.k>>2)getOff(w);return true});
W.STEPS.push(w=>{const z=me(w);for(let k=0;k<N*4;k++)if(ride.seat[k]==='me'&&(!z||z.k!==k))ride.seat[k]=null});
W.FOCUS.push((w,try_)=>{const p=w.p,z=me(w);if(z){const i=z.k>>2;if(s.st==='rest'&&s.bot===i)try_('small',{label:'Get off',go:getOff},p.x,p.y,p.z,1,-6);
  else{for(const j of taken(i)){const v=ride.seat[i*4+j];if(v!=='me'&&v.aboard&&v.aboard.st==='in')try_('talk',v,v.x,p.y,v.z,2,-2)}if(!s.down&&s.st==='go'&&s.goal-s.th>STEP*1.5)try_('small',{label:'Wave to be let down',go:w=>{let g=-Math.PI/2-i*STEP;while(g<s.th+s.om*s.om/(2*ACC*.8)+.05)g+=TAU;if(g<s.goal){s.goal=g;s.left=N;s.down=1}}},p.x,p.y,p.z,1,.4)}return}
 if(p.sit||!s.up||s.cov||late(w)||s.st!=='rest'||w.toss)return;const b=q.at(0,-1.9),i=s.bot;if(s.t<1.3||taken(i).length>3)return;try_('small',{label:'Get on',go:getOn},b[0],p.y,b[1],1.7,-1.1)});
// your hands on the rim of the tub, and the eye a little closer than when you walk
H.BODY.push((w,t)=>{const z=me(w);if(!z)return null;return{f:0,y:0,tilt:0,ar:[1.02,1.02],el:[.5,.5],ax:[-.2,.2],lean:-.03,r:8,blob:0}});
W.LIVE.push(()=>{let k=0,t0=0;const was=W.EYE;W.EYE=(cam,cs,b,w,dt)=>{if(was)was(cam,cs,b,w,dt);const z=me(w);k=clamp(k+(z?dt/1.2:-dt/.6),0,1);if(!z){t0=0;return}t0+=dt;cs.idle=0;if(!(cs.man>0)&&t0<3&&!w.talk){cs.yaw+=wrap(w.p.f-cs.yaw)*(1-Math.exp(-dt*2.4));cs.pitch+=(.1-cs.pitch)*(1-Math.exp(-dt*2))}if(w.talk)return;
  const e=k*k*(3-2*k),cp=Math.cos(cs.pitch),D=lerp(cs.d,2.5,e),y=cs.ty+.3*e;cam.position.set(cs.tx-Math.cos(cs.yaw)*cp*D,y+Math.sin(cs.pitch)*D,cs.tz-Math.sin(cs.yaw)*cp*D);cam.lookAt(cs.tx,y+.05,cs.tz)};return null});
/* ---------- what stands there ---------- */
const NC={nocam:1};q.sol(-1.6,1.6,-2.75,-1.02,-1.5,.18,NC);q.sol(-1.9,1.9,-3.15,-2.75,-1.5,-.02,NC);
const FE=[[-6.3,-1.6,-2.62,-2.56],[1.6,6.3,-2.62,-2.56],[-6.3,6.3,2.36,2.42],[-6.33,-6.27,-2.6,2.4],[6.27,6.33,-2.6,2.4],[-1.6,-1.5,-2.62,-1.02],[1.5,1.6,-2.62,-1.02],[-1.6,1.6,-1.08,-1.02]];for(const[a,b,c,d]of FE)q.sol(a,b,c,d,-1.5,2.5,NC);
for(const e of[-1,1])for(const d of[-1.42,1.42])q.sol(e*3.6-.2,e*3.6+.2,d-.2,d+.2,-1,2.2,NC);
q.sol(4.3,5.9,-2.3,-1.1,-1,1.25,NC);// the motor under its lid
{const L_=[[-.7,-3.5],[-1.4,-3.9],[-2.1,-4.3],[-2.9,-4.6],[-3.7,-4.9],[-4.5,-5.1]];for(const[a,d]of L_)G.spots.push(q.spot(a,d,0,-2,{ride}));for(const[a,d]of[[2.6,-6.2],[5.2,-4.6],[-6.8,-5.2],[7,-3.8]])G.spots.push(q.spot(a,d,0,0,{stay:9}))}
q.look(-3.4,-3.1,["TWELVE TUBS, FOUR TO A TUB, NO STANDING. Under it, smaller: NO SITTING ON THE BACKS OF THINGS.","Each tub has a number, and there isn't a thirteen, because there are only twelve. Somebody has still written \"no 13\"."],1.2);
q.look(4.9,-3.1,["The motor lives under a tin lid. It's got a belt as wide as a hand, and it's mended with a boot lace.","The bolts all have a line of paint across them. If a line's broken, the bolt has moved. None of the lines are broken."],1.3);
q.look(0,-2.3,["Every tub has its own canvas on, tied under the chin.","The lever has a bucket over it. That's how you know it's shut. There's nothing else to stop you, and nobody ever has."],1.2,.18,()=>s.up);
G.lamp(q,0,-2.4,3.4,10,1.2);G.lamp(q,5,-3,3.2,8,.7);G.pool(q,0,-3.4,7,1);
if(root.OUT){const rel=(a,d)=>G.rel(q,a,d);G.OUT(q,[{name:'Elroy Tull',hours:[13,22.6],look:{style:'short',cap:0x3f4a6a,top:0xd9d0bc,legs:0x4a4550,skin:0x8a5a42,h:1.05},at:[[...rel(2.5,-3.1),rel(2.5,0),{k:'lever',pose:'fglever',stay:120}]],
 hello:["Step in when it's stopped, sit down, and I'll see you in a while.","It isn't fast. If you want fast, there's a road over there."],again:["Go on up. It's clearer than it was.","Somebody left a sandwich in number four. It's been round nine times."],
 now:{lever:["I bring it round soft, so they rock but they don't swing. There's a difference, and it's in your wrist.","I look at their shoes going up and their faces coming down.","She's forty years old and she squeaks in one place. When it stops squeaking I'll worry."]},
 self:["I've been on it twice. I don't see what the fuss is. I'd rather be the one with the lever.","My wife's the one who does the books, and the bolts. She wouldn't let me near the bolts."],bye:["Hands in, elbows in.","Mind the step."]}])}
W.POSE=W.POSE||{};W.POSE.fglever=()=>({lean:-.08,ar:[.1,s.st==='go'?.55:1.05],el:[.2,.45]});
/* ---------- the look of it ---------- */
const TC=[0xb0483a,0xe0a83a,0x3f7a7a,0xd9d0bc,0x5f7f9a,0xc97a4a],BU=[0xffd890,0xff9a60,0xfff0d0];
const rim=(P,det)=>{const D=.97;for(const e of[-1,1]){for(let i=0;i<N;i++){const a=i*STEP,b=a+STEP,p=(t,r)=>[Math.cos(t)*r,Math.sin(t)*r,e*D];P.bar([0,0,e*(D+.12)],p(a,R),det?.045:.07,.045,CREAM);P.bar(p(a,R),p(b,R),.05,.05,i%2?RED:CREAM);P.bar(p(a,R*.64),p(b,R*.64),.03,.03,RED);if(det)P.bar(p(a,R*.64),p(a+STEP/2,R*.966),.022,.022,CREAM),P.bar(p(b,R*.64),p(a+STEP/2,R*.966),.022,.022,CREAM);
   // bulbs: along each spoke and round the edge
   const bb=(r,t,h,c)=>{const x=Math.cos(t)*r,y=Math.sin(t)*r,d0=e*(D+.05),d1=e*(D+.1);P.box(x-h,x+h,y-h,y+h,Math.min(d0,d1),Math.max(d0,d1),mixc(c,0xa09078,.2),{f:det?'fblrtu':e<0?'f':'b',g:c,gk:3.4})};
   if(det){for(let k=2;k<8;k++)bb(R*k/8.2,a,.055,BU[k%3]);for(let k=0;k<4;k++)bb(R*.995,a+STEP*(k+.5)/4*.98,.075,BU[(k+i)%2])}else{for(let k=2;k<5;k++)bb(R*k/5,a,.13,BU[k%3]);bb(R,a+STEP/2,.15,BU[0])}}
 }
 for(let i=0;i<N;i++){const a=i*STEP;P.bar([Math.cos(a)*R,Math.sin(a)*R,-D-.06],[Math.cos(a)*R,Math.sin(a)*R,D+.06],.045,.045,IRON);if(det&&i%2)P.bar([Math.cos(a)*R*.64,Math.sin(a)*R*.64,-D],[Math.cos(a)*R*.64,Math.sin(a)*R*.64,D],.025,.025,STEEL)}
 // the middle: a drum, and a painted star on each side
 for(let i=0;i<8;i++){const a=i/8*TAU,b=(i+1)/8*TAU,r=.55;P.bar([Math.cos((a+b)/2)*r*.9,Math.sin((a+b)/2)*r*.9,-1.1],[Math.cos((a+b)/2)*r*.9,Math.sin((a+b)/2)*r*.9,1.1],.23,.06,i%2?TEAL:YEL,{e:1,up:[Math.cos((a+b)/2),Math.sin((a+b)/2),0]})}
 for(const e of[-1,1])for(let i=0;i<12;i++){const a=i/12*TAU,b=(i+1)/12*TAU,r0=i%2?.42:.95,r1=i%2?.95:.42,z=-e*1.13,A=[0,0,z],B_=[Math.cos(a)*r0,Math.sin(a)*r0,z],C_=[Math.cos(b)*r1,Math.sin(b)*r1,z];e<0?P.f4(A,B_,C_,A,i%4<2?YEL:RED,{g:0xffc060,gk:.5}):P.f4(A,C_,B_,A,i%4<2?YEL:RED,{g:0xffc060,gk:.5})}};
const legs=(P,det)=>{for(const d of[-1.42,1.42]){for(const e of[-1,1]){P.bar([e*3.7,-.4,d*1.02],[e*.12,HA,d],.1,.09,TEAL);P.box(e*3.7-.3,e*3.7+.3,-.6,.08,d-.3,d+.3,0x8a8278)}P.bar([-2.35,4,d],[2.35,4,d],.06,.06,TEAL);P.bar([-1.25,7.2,d],[1.25,7.2,d],.05,.05,TEAL);if(det)for(const e of[-1,1])P.bar([e*2.35,4,d],[-e*1.25,7.2,d],.035,.035,CREAM);P.box(-.28,.28,HA-.28,HA+.28,d-.12,d+.12,IRON)}P.bar([0,HA,-1.6],[0,HA,1.6],.12,.12,IRON,{e:1});
 for(const e of[-1,1])for(const d of[-1,1])P.bar([e*.2,HA,d*1.45],[e*2.2,-.5,d*6.2],.02,.02,STEEL)};
const tub=P=>{const y=-HANG,c=0xffffff;P.cyl(0,0,y+.02,y+.62,.74,.86,8,c,{open:1});for(let i=0;i<8;i++){const a=i/8*TAU,b=(i+1)/8*TAU;P.f4([Math.cos(a)*.72,y+.05,Math.sin(a)*.72],[Math.cos(b)*.72,y+.05,Math.sin(b)*.72],[Math.cos(b)*.83,y+.62,Math.sin(b)*.83],[Math.cos(a)*.83,y+.62,Math.sin(a)*.83],0x9a9488);P.f4([Math.cos(b)*.88,y+.65,Math.sin(b)*.88],[Math.cos(a)*.88,y+.65,Math.sin(a)*.88],[Math.cos(a)*.8,y+.65,Math.sin(a)*.8],[Math.cos(b)*.8,y+.65,Math.sin(b)*.8],0xc8c0b0)}
 P.f4([-.72,y+.06,.5],[.72,y+.06,.5],[.72,y+.06,-.5],[-.72,y+.06,-.5],0x7a6a58);P.f4([-.5,y+.06,.72],[.5,y+.06,.72],[.5,y+.06,-.72],[-.5,y+.06,-.72],0x7a6a58);P.f4([-.74,y,-.5],[.74,y,-.5],[.74,y,.5],[-.74,y,.5],0x6a6258);
 for(const e of[-1,1]){P.box(e>0?.24:-.68,e>0?.68:-.24,y+.06,y+.48,-.5,.5,0xb09a80,{t:0xc8b090});for(const d of[-.66,.66]){P.bar([e*.52,y+.6,d],[0,0,d*.95],.022,.022,0xb8b4ac)}}P.box(-.1,.1,-.08,.07,-.72,.72,0x8a8680);P.box(-.17,.17,y+.2,y+.46,-.87,-.855,0xf6f0e0,{f:'f'})};
const cover=P=>{const y=-HANG+.62,c=CANV;P.cyl(0,0,y-.22,y+.05,.9,.89,8,mixc(c,0x6a6250,.15),{open:1});P.cyl(0,0,y+.05,y+.3,.89,.12,8,c);P.cyl(0,0,y-.2,y-.17,.91,.91,8,0x6a5a40,{open:1})};
G.thing(q,K=>Math.min(1500,430*K.far()),K=>{const base=G.mesh(K,q,P=>{legs(P,1);
  // the deck and its step, the fence, the motor's lid, the lever, a board
  P.box(-1.6,1.6,-.6,.18,-2.75,-1.02,0x7a6650,{f:'flrb',t:WOOD});for(let i=0;i<10;i++)P.box(-1.6+i*.32,-1.29+i*.32,.17,.182,-2.75,-1.02,mixc(WOOD,0xb89468,(i*.37)%1),{f:'t'});P.box(-1.9,1.9,-.7,-.02,-3.15,-2.75,0x7a6650,{t:0x8a7050});
  for(const[a,b,c,d]of FE){const lx=b-a>d-c,n=Math.max(1,Math.round((lx?b-a:d-c)/1.55));for(const y of[.55,1.05])lx?P.bar([a,y,(c+d)/2],[b,y,(c+d)/2],.025,.03,y>1?RED:CREAM):P.bar([(a+b)/2,y,c],[(a+b)/2,y,d],.025,.03,y>1?RED:CREAM);for(let i=0;i<=n;i++){const x=lx?lerp(a,b,i/n):(a+b)/2,z=lx?(c+d)/2:lerp(c,d,i/n);P.box(x-.03,x+.03,-.6,1.1,z-.03,z+.03,CREAM)}}
  P.box(4.3,5.9,-.4,1.1,-2.3,-1.1,0x5f7a4a);P.box(4.2,6.0,1.1,1.16,-2.4,-1.0,0x4a6038);for(let i=0;i<5;i++)P.box(4.6+i*.2,4.7+i*.2,.4,.8,-2.31,-2.3,0x2f3a2a,{f:'f'});P.cyl(3.9,-1.35,.3,.36,.4,.4,10,IRON);
  P.box(1.95,2.45,-.4,.5,-2.55,-2.2,IRON);for(let i=0;i<5;i++)P.box(2.0+i*.09,2.04+i*.09,.5,.56,-2.5,-2.25,STEEL);
  P.bar([-3.4,-.5,-2.7],[-3.4,1.95,-2.7],.04,.04,WOOD);P.box(-4.1,-2.7,1.15,1.95,-2.78,-2.73,CREAM);['TWELVE TUBS','FOUR TO A TUB','NO STANDING'].forEach((t,i)=>P.text(-3.4,1.72-i*.2,-2.785,.024,t,i===2?RED:0x3a4a5a));
  // the sign over the way in, with its own bulbs
  for(const e of[-1.75,1.75])P.bar([e,-.4,-2.7],[e,3.15,-2.7],.045,.045,TEAL);P.box(-1.95,1.95,2.62,3.2,-2.76,-2.66,RED);P.text(0,2.74,-2.765,.07,'THE WHEEL',CREAM,{g:0xffe0a0,gk:.35});for(let i=0;i<13;i++)for(const y of[2.62,3.2])P.box(-1.9+i*.31,-1.84+i*.31,y-.03,y+.03,-2.81,-2.76,0xd8c8a0,{f:'flrtu',g:BU[i%2],gk:1.6});
  P.light([[0,3.1,-3.0,1.3,8],[5,3,-3.4,.7,6]])}),
  lev=G.mesh(K,null,P=>{P.bar([0,0,0],[0,.75,0],.022,.022,STEEL);P.box(-.035,.035,.72,.84,-.035,.035,RED)},{in:base}),bucket=G.mesh(K,null,P=>P.cyl(2.2,-2.37,.75,1.12,.17,.14,8,0x9aa3a6),{in:base});lev.position.set(2.2,.5,2.37);
 const wh=G.mesh(K,null,P=>rim(P,1),{in:base});wh.position.set(0,HA,0);const tubs=G.many(K,N,tub),cov=G.many(K,N,cover),X=new K.THREE.Object3D(),cc=new K.THREE.Color();tubs.receiveShadow=true;for(let i=0;i<N;i++)tubs.setColorAt(i,cc.setHex(TC[i%6]));
 const far=G.mesh(K,q,P=>legs(P,0),{cast:false}),fw=G.mesh(K,null,P=>{rim(P,0);for(let i=0;i<N;i++){const a=i*STEP;P.box(Math.cos(a)*R-.75,Math.cos(a)*R+.75,Math.sin(a)*R-.4,Math.sin(a)*R+.3,-.7,.7,TC[i%6])}},{in:far,cast:false});fw.position.set(0,HA,0);
 return(w,t,dt,d,v,n)=>{const nr=d<150;base.visible=nr;far.visible=!nr&&d<1e8;fw.rotation.z=wh.rotation.z=s.th;tubs.visible=nr;cov.visible=nr&&!!s.cov;bucket.visible=!!s.cov;if(!nr)return;base.castShadow=wh.castShadow=tubs.castShadow=d<75;lev.rotation.z+=((s.st==='go'?-.45:.35)-lev.rotation.z)*Math.min(1,dt*5);
  for(let i=0;i<N;i++){const p=inTub(i,0,0,0);X.position.set(p[0],p[1],p[2]);X.rotation.set(0,-q.a,s.sw[i],'YXZ');X.updateMatrix();tubs.setMatrixAt(i,X.matrix);if(s.cov)cov.setMatrixAt(i,X.matrix)}tubs.count=N;tubs.instanceMatrix.needsUpdate=true;cov.count=s.cov?N:0;cov.instanceMatrix.needsUpdate=true}});
/* ---------- how it sounds ---------- */
H.SOUND.tub=(g,n,v,K)=>{K.thud(g,n,95,.3*v,.22);K.thud(g,n+.05,640,.05*v,.09);K.puff(g,n+.02,.09,.05*v,1900,'bandpass',1.5)};H.SOUND.squeak=(g,n,v,K)=>{const o=K.ac.createOscillator(),e=K.amp(0,K.filt('bandpass',1250,4,g));o.type='sawtooth';o.frequency.setValueAtTime(610,n);o.frequency.linearRampToValueAtTime(760,n+.22);o.frequency.linearRampToValueAtTime(690,n+.4);e.gain.setValueAtTime(0,n);e.gain.linearRampToValueAtTime(.05*v,n+.07);e.gain.exponentialRampToValueAtTime(.0005,n+.42);o.connect(e);o.start(n);o.stop(n+.45)};H.SOUND.clank=(g,n,v,K)=>{K.thud(g,n,180,.25*v,.16);K.thud(g,n,1130,.06*v,.2);K.thud(g,n+.04,1710,.03*v,.14)};
H.SOUND.squeak.far=60;H.SOUND.clank.far=60;
let hum=null,sq=0,st0='rest';W.NOISE.push((w,dt,n,room,K)=>{const d=near(w);if(s.st!==st0){st0=s.st;if(d<60&&!s.cov)H.hear('clank',...q.at(2.2,-2.3),1)}if(!hum){if(d>60||s.cov)return;const g=K.amp(0,K.filt('lowpass',300,.8,K.out)),o=K.ac.createOscillator();o.type='sawtooth';o.connect(g);o.start();hum={g,o}}const k=Math.pow(Math.max(0,1-d/48),2);hum.g.gain.setTargetAtTime(s.om>0?(.035+.06*s.om/FAST)*k:0,n,.12);hum.o.frequency.setTargetAtTime(38+s.om*170,n,.1);
 // it squeaks in one place
 const u=Math.floor((s.th+1.1)/TAU);if(u!==sq){sq=u;if(d<55&&s.om>0)H.hear('squeak',q.x,q.z,1)}});
root.FWHEEL={s,ride,q,getOn,getOff,late,bottom,piv,N,R,HA};
})(typeof window!=='undefined'?window:globalThis);
