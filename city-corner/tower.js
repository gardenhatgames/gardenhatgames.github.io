// The water tower on The Hill, from inside: a door at its foot that sticks, an iron stair winding up round the big pipe, a round room with the bottom of the tank for a ceiling, and a door out to the walkway all the way round.
// It stands in the middle of block 777. Its legs, roof and what's far off are drawn by places.js, which asks W.HILLTOP for the walls with their holes. Everything you walk on, walk into or read is here.
// Directions are in degrees as on the ground: 0 east, 90 south, 180 west, 270 north. Heights count from the ground at its middle.
(function(root){
'use strict';
const W=root.WORLD,C=W&&W.CITY;if(!C)return;
const{ob,rod,land}=C,hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,RAD=Math.PI/180,cos=a=>Math.cos(a*RAD),sin=a=>Math.sin(a*RAD),mod=a=>(a%360+360)%360;
const X=-60.4,Z=-566.5,Y=land(X,Z)+W.F0;
/* ---------- its measures ---------- */
const FL=.13,UP=13.25,                       // the floor at the foot, the floor of the room and the walkway
 PIPE=.2,SH=1.945,SHO=2.3,                    // the pipe in the middle; the shaft, eight sides: how far in its walls are, and its outer corners
 RM=3.74,RMO=4.1,                             // the room, twelve sides: the same
 DECK=5.7,RAIL=5.55,                          // the walkway's outer corners, and its rail's
 CEIL=2.75,LOW=2.32,                          // the tank's belly over the room: at the wall, in the middle
 N=69,A0=55,DA=22.5,RISE=(UP-FL)/(N+1),SHUT=11; // steps, where the first one begins, how far round each goes, how high it is, and how many at the foot are closed underneath
const turnOf=a=>mod(A0-a),OPEN0=225,OPEN1=112.5; // how far round from the first step. The room's floor is open over the last turn of the stair: from 225 on, through 0, to 112.5
const hole=a=>{const f=turnOf(a);return f>=OPEN0||f<OPEN1};
// how far a wall with n sides is from the middle, this way. The sides look straight at 0, 90, 180 and 270
const side=(n,r)=>{const w=360/n;return a=>{const d=mod(a+w/2)%w-w/2;return r/cos(d)}},shaftR=side(8,SH),roomR=side(12,RM),drumR=side(12,RMO*cos(15)),deckR=side(12,DECK*cos(15));
const stepY=k=>FL+RISE*k;
// openings: [which way, half as wide, from, to]. The windows of the stair look south and north, those of the room every 60 degrees
const DOOR=[90,.5,FL,2.28],SLITS=[[90,.2,3.9,4.85],[90,.2,6.9,7.85],[90,.2,9.9,10.85],[270,.2,2.4,3.35],[270,.2,5.4,6.35],[270,.2,8.4,9.35]],DOOR2=[90,.5,UP,UP+2.1],PANES=[30,150,210,270,330].map(a=>[a,.46,UP+1,UP+2]);

/* ---------- the walls from outside (asked for by places.js) ---------- */
W.HILLTOP=(G,LOD)=>{const BR=0xb5694e,ST=0xc9b48c,DR=0xe0d2ac,DK=0x33383a,GREY=0x8d8578,P=(a,r)=>[X+cos(a)*r,Z+sin(a)*r];
 const mul=(c,k)=>{const f=v=>Math.min(255,v*k|0);return f(c>>16)<<16|f(c>>8&255)<<8|f(c&255)};
 // a wall with n sides and openings in it, T thick
 const wall=(n,r,y0,y1,c,holes,T,rim)=>{for(let i=0;i<n;i++){const m=i*360/n,w=180/n,F=G.frame(P(m+w,r),P(m-w,r)),H=holes.filter(h=>h[0]===m).sort((p,q)=>p[2]-q[2]),h=F.L/2,o=LOD?null:{s:1},sh=y=>.9+.1*clamp((y-y0)/(y1-y0),0,1),rect=(a,b,p,q,d=0,co=c)=>G.rect(F,a,b,Y+p,Y+q,d,co,Object.assign({k0:sh(p),k1:sh(q)},o));let y=y0;
  for(const q of H){const a=h-q[1],b=h+q[1];if(q[2]>y)rect(0,F.L,y,q[2]);rect(0,a,q[2],q[3]);rect(b,F.L,q[2],q[3]);y=q[3];
   if(LOD){G.rect(F,a,b,Y+q[2],Y+q[3],.02,q[2]<FL+.1||q===DOOR2?0x3f5a5a:0x6d8794,q[2]<FL+.1||q===DOOR2?null:{g:0xffd9a0,gk:.6});continue}
   const p=Y+q[2],t=Y+q[3],k=mul(rim,.8);G.quad(F,[a,p,0],[a,p,-T],[a,t,-T],[a,t,0],k);G.quad(F,[b,p,-T],[b,p,0],[b,t,0],[b,t,-T],k);G.quad(F,[a,t,-T],[b,t,-T],[b,t,0],[a,t,0],mul(rim,.66));G.quad(F,[a,p,0],[b,p,0],[b,p,-T],[a,p,-T],rim);
   const e=.09;G.box(F,a-e,b+e,t,t+e,0,.035,rim,{f:'flrtb'});for(const[u,v]of[[a-e,a],[b,b+e]])G.box(F,u,v,p,t,0,.035,rim,{f:'flr'});if(q[2]>FL+.1&&q!==DOOR2)G.box(F,a-e,b+e,p-.07,p,0,.06,rim,{f:'flrtb'})}
  rect(0,F.L,y,y1)}};
 // a flat ring looking up or down, or a band round it
 const flat=(n,r0,r1,y,up,c)=>{for(let i=0;i<n;i++){const m=i*360/n,w=180/n,a=P(m+w,r0),b=P(m-w,r0),d=P(m-w,r1),e=P(m+w,r1),q=p=>[p[0],Y+y,p[1]];up?G.face(q(e),q(d),q(b),q(a),c):G.face(q(a),q(b),q(d),q(e),c,{k0:.7,k1:.7})}},band=(n,r,y0,y1,c)=>{for(let i=0;i<n;i++){const m=i*360/n,w=180/n,F=G.frame(P(m+w,r),P(m-w,r));G.rect(F,0,F.L,Y+y0,Y+y1,0,c,LOD?null:{s:1})}};
 if(LOD===2){G.round(X,Z,SHO,SHO,Y-.4,Y+12.6,BR,6,{open:1});G.round(X,Z,RMO,RMO,Y+12.4,Y+17.8,DR,6,{open:1});G.round(X,Z,DECK-.3,DECK-.3,Y+13,Y+13.25,GREY,6);return}
 wall(8,SHO,-.5,12.5,BR,[DOOR,...SLITS],SHO*cos(22.5)-SH,0xd8c49c);
 band(12,RMO,12.4,13,ST);flat(12,1.9,RMO,12.4,false,ST);flat(12,RMO*.98,DECK,13,false,GREY);band(12,DECK,13,UP,GREY);flat(12,RM/cos(15),DECK,UP,true,0x9a9285);
 wall(12,RMO,UP,17.8,DR,[DOOR2,...PANES],RMO*cos(15)-RM,ST);band(12,RMO+.05,16.6,17.1,0x5f8a94);
 // the rail
 for(let i=0;i<12;i++){const m=i*30,F=G.frame(P(m+15,RAIL),P(m-15,RAIL)),L=F.L;for(const[y,h]of LOD?[[1.04,.07]]:[[1.04,.06],[.72,.035],[.4,.035],[.02,.1]])G.box(F,-.02,L+.02,Y+UP+y,Y+UP+y+h,-.03,.03,DK,{f:'fktb'});if(!LOD)for(let j=0;j<3;j++)G.box(F,L*j/3-.025,L*j/3+.025,Y+UP,Y+UP+1.06,-.025,.025,DK,{f:'flrk'})}};

/* ---------- where you can stand, and what you walk into ---------- */
const at=(a,r)=>[X+cos(a)*r,Z+sin(a)*r],rel=(a,r)=>[cos(a)*r,sin(a)*r];
// the height of the stair here, the highest that's not above y (measured from the ground at the middle); null if there's none
const stairAt=(a,y)=>{const i=Math.floor(turnOf(a)/DA)%16;let t=null;for(let k=i+1;k<=N;k+=16)if(stepY(k)<=y)t=stepY(k);return t};
const under=(a,y)=>{const i=Math.floor(turnOf(a)/DA)%16;for(let k=i+1;k<=N;k+=16)if(stepY(k)-.06>y)return stepY(k)-.06;return hole(a)?null:UP-.2};
const beam=(a,r,hx,hz,y0,y1,o)=>{const[x,z]=at(a,r);return ob(x,z,hx,hz,-sin(a),cos(a),Y+y0,Y+y1,o)}; // stands across the way a: hx along it, hz thick
const NC={nocam:1},LOWER=[],UPPER=[],OUTER=[];
{const w=SH*Math.tan(22.5*RAD)+.09,t=(SHO*cos(22.5)-SH)/2,D=DOOR[1];for(let i=0;i<8;i++){const m=i*45;if(m!==90){LOWER.push(beam(m,SH+t,w,t,-1,UP-.02));continue}for(const e of[-1,1]){const[x,z]=at(m,SH+t),h=(w-D)/2;LOWER.push(ob(x+e*(D+h),z,h,t,1,0,Y-1,Y+UP-.02))}LOWER.push(beam(m,SH+t,D,t,DOOR[3],UP-.02))}
 LOWER.push(Object.assign(rod(X,Z,PIPE+.02,Y-1,Y+UP),NC));UPPER.push(rod(X,Z,PIPE+.02,Y+UP,Y+UP+4));
 // the end of the closed steps
 {const a=A0-SHUT*DA,[x,z]=at(a,(PIPE+SH)/2+.05);LOWER.push(ob(x,z,(SH-PIPE)/2,.03,cos(a),sin(a),Y-1,Y+stepY(SHUT)-.09,NC))}
 const w2=RM*Math.tan(15*RAD)+.06,t2=(RMO*cos(15)-RM)/2;for(let i=0;i<12;i++){const m=i*30;if(m!==90){UPPER.push(beam(m,RM+t2,w2,t2,UP-.3,17.8));continue}for(const e of[-1,1]){const[x,z]=at(m,RM+t2),h=(w2-D)/2;UPPER.push(ob(x+e*(D+h),z,h,t2,1,0,Y+UP-.3,Y+17.8))}UPPER.push(beam(m,RM+t2,D,t2,DOOR2[3],17.8))}
 // the rail round the opening in the floor: eight sides like the shaft, and across its far end
 for(let f=OPEN0+DA/2;f<360+OPEN1;f+=DA){const a=A0-f;UPPER.push(beam(a,1.99,.41,.03,UP,UP+1.05,NC))}{const a=A0-OPEN0,[x,z]=at(a,(PIPE+2)/2);UPPER.push(ob(x,z,(2-PIPE)/2,.03,cos(a),sin(a),Y+UP,Y+UP+1.05,NC))}
 // the walkway's rail is a wall to anybody's feet, higher than you can jump
 const w3=RAIL*sin(15)+.05;for(let i=0;i<12;i++)OUTER.push(beam(i*30,RAIL*cos(15),w3,.05,UP-.1,UP+4,NC))}
// what stands in the room (filled in below): along the wall a, w wide, d deep, h high, o off its middle
const stands=(a,w,d,h,o=0,y=0)=>{const[x,z]=at(a,RM-d/2);UPPER.push(ob(x-sin(a)*o,z+cos(a)*o,w/2,d/2,-sin(a),cos(a),Y+UP+y,Y+UP+y+h,h<1.5?NC:undefined))};
const belly=r=>LOW+(CEIL-LOW)*clamp((r-.3)/(RM-.3),0,1)**2;
let eyeK=null,eyeL=null;
W.LANDS.push({id:'tower',has:(x,z)=>Math.abs(x-X)<6.4&&Math.abs(z-Z)<6.4,
 h:(x,z,y)=>{const dx=x-X,dz=z-Z,r=hyp(dx,dz),h=y-Y;if(!(h<UP+5)||r>DECK)return null;/* asked from high up, it's the ground that's meant */const a=Math.atan2(dz,dx)/RAD;
  if(h>=UP&&(r<shaftR(a)?!hole(a):r<deckR(a)-.02))return Y+UP;
  if(r<shaftR(a)+.1){const s=stairAt(a,h);if(s!==null)return Y+s;if(h>=FL)return Y+FL}else if(r<SHO+.1&&h>=FL&&h<3&&Math.abs(dx)<DOOR[1]&&dz>0)return Y+FL;return null},
 near:(x,z,eye)=>{const r=hyp(x-X,z-Z);if(r>6.3)return[];let L=r<3.4?LOWER.concat(UPPER):UPPER.concat(OUTER);if(eye){/* floors and ceilings, for whoever looks over your shoulder */const a=Math.atan2(z-Z,x-X)/RAD,k=(a*2|0)*64+(r*8|0);if(k!==eyeK){eyeK=k;eyeL=[];const slab=(y0,y1)=>eyeL.push(ob(x,z,9,9,1,0,Y+y0,Y+y1));if(r<SH+.2){const i=Math.floor(turnOf(a)/DA)%16;for(let q=i+1;q<=N;q+=16)slab(q<=SHUT?0:stepY(q)-.06,stepY(q))}if(r<drumR(a)&&(r>SH||!hole(a)))slab(12.4,UP);else if(r<deckR(a)&&r>SH)slab(12.9,UP);if(r<RM+.2)slab(UP+belly(r),18)}L=L.concat(eyeL)}return L}});
// two rooms, as the rest of the city knows them
const lamp=(a,r,y,p,R,c=0xffd9a0,k)=>{const[x,z]=at(a,r);return{x,z,y:Y+y,p,r:R,c,k}},light=(H,g)=>H.map(h=>{const[x,z]=at(h[0],g-.1);return{x,z,y:Y+(h[2]+h[3])/2,a:Math.min(8,h[1]*2*(h[3]-h[2])*2.6)}});
const box=r=>({x0:X-r,x1:X+r,z0:Z-r,z1:Z+r}),STAIR={id:'tower/stair',...box(SH+.1),name:'The water tower',turn:5,style:{},lamps:[lamp(140,1.72,2.5,1.1,4.6),...[6,9,12].map((y,i)=>lamp([5,185,350][i],1.72,y+.1,1,4.6))],wins:light([DOOR,...SLITS],SH),W:[]},
 ROOM={id:'tower/room',...box(RM-.2),name:'The water tower',style:{},lamps:[lamp(300,1.6,UP+2.05,1.35,6,0xffd9a0,'hang'),lamp(120,2.7,UP+2.1,1.15,5.5,0xffd9a0,'hang')],wins:light([DOOR2,...PANES],RM),W:[]};
STAIR.wins[0].a=2.4;ROOM.wins[0].a=3;
{const r0=W.room;W.room=(x,y,z)=>{const dx=x-X,dz=z-Z;if(dx>-4.2&&dx<4.2&&dz>-4.2&&dz<4.2){const h=y-Y,r=hyp(dx,dz);if(h>-.4&&h<17){const a=Math.atan2(dz,dx)/RAD;if(h<UP-.16&&r<shaftR(a)+.02)return STAIR;if(h>=UP-.16&&r<roomR(a)+.02)return ROOM}}return r0(x,y,z)}}

// how quickly the view comes round behind you out on the walkway, where you're always turning (view.js asks)
W.TURN=p=>p.y-Y>UP-.3&&Math.abs(p.x-X)<6&&Math.abs(p.z-Z)<6?4:0;

/* ---------- the doors, and heads kept out of iron ---------- */
const DOORS=[{y:FL,h:DOOR[3]-FL-.02,r:SH+.06,o:0},{y:UP,h:2.08,r:RM+.08,o:0}];W.TOWER={DOORS,LOWER,UPPER,OUTER,STAIR,ROOM,X,Y,Z,UP,at,stairAt,N,stepY,A0,DA};
W.STEPS=W.STEPS||[];W.STEPS.push((w,dt)=>{const p=w.p,dx=p.x-X,dz=p.z-Z;if(Math.abs(dx)>40||Math.abs(dz)>40){DOORS[0].o=DOORS[1].o=0;return}
 for(const d of DOORS){const z=Z+d.r,by=q=>Math.abs(q.y-Y-d.y)<1.2&&hyp(q.x-X,q.z-z)<1.5;let want=!p.ride&&by(p)?1:0;if(!want&&w.outs)for(const a of w.outs)if(!a.spot&&by(a)){want=1;break}if(want&&d.o<.05&&!d.was)w.ev.push({k:'door',x:X,y:Y+d.y,z});d.was=want;d.o+=clamp(want-d.o,-dt*1.5,dt*4.5)}
 if(!p.on&&p.vy>0&&hyp(dx,dz)<RM){const a=Math.atan2(dz,dx)/RAD,r=hyp(dx,dz),h=p.y-Y,top=h>=UP-.2?UP+belly(r):under(a,h+1);if(top!==null&&h+1.72>top){p.y=Y+top-1.72;p.vy=0}}});

/* ---------- things to read ---------- */
// what there is to see, from each side of the walkway (angles: 90 is south, 180 west, 270 north)
const L=(a,r,y,t,R=1.3)=>{const[x,z]=at(a,r);W.LOOKS.push({x,z,y:Y+y,t,r:R})};
L(65,5.2,UP,['South. The hill drops off, and it\'s roofs all the way down, flat ones, with their own small tanks on them. The tall ones are downtown.','On a clear day there\'s a blue line behind the last of it. That\'s the sea.'],.85);
L(-8,5.2,UP,['East. The river comes round the foot of the hill with the railway next to it, and a second town\'s worth of houses on the far side.','You can follow one car the whole way to the bridge, and lose it.'],.85);
L(262,5.2,UP,['North. Pointed roofs, yards, a street of trees, and then the houses stop and it\'s fields.','After the fields, hills. There\'s one road going that way.'],.85);
L(172,5.2,UP,['West. Painted houses, row after row. From down there you\'d never know how many are purple.','The last streets have grass on one side.'],.85);
L(101,2.75,0,['The door\'s got a number on it and no name. One patch is worn down to the metal, about as high as a shoulder.','It sticks at the bottom. It isn\'t locked.'],1);
L(150,1.6,FL,['A small iron cupboard, VALVES, with a padlock on it.','The scratches round the keyhole are new. So is the hook next to it, and there\'s nothing on the hook yet.'],1);
L(118,.45,FL,['The pipe goes up through the middle of everything, and the stairs go round it. It\'s cold, and a bit wet.','Put your ear to it and there\'s a whole street in there. Somebody\'s running a bath.'],.95);
L(A0-DA*30.5,1.7,stepY(31),['Somebody has painted the number of steps on the wall, every ten.','After thirty comes fifty. Whoever it was must have stopped for a rest.'],1.1);
L(270,1.75,stepY(23),['A window as wide as a loaf of bread. There\'s a nest on the sill, from some other year.','One feather, and a bus ticket, folded in with the twigs.'],1);
L(60,RM-.4,UP,['The gauge. Feet of water in the tank. The needle\'s at nineteen, and it trembles.','There\'s a card stuck in the frame. "Works says 21." Under it, in different ink: "Works would."']);
L(74,RM-.35,UP,['A telephone with no dial. It only goes to one place.','There\'s a glove over the bell, and a rubber band round the glove.'],1.1);
L(270,RM-.5,UP,['The book\'s open. A date and a number, a date and a number, all the way back. 19. 19. 18. 19.','And then one line that says: "Jul 19. 11. Everybody home."']);
L(0,RM-.3,UP,['An oilskin, a lamp, and a rope with a loop in it, for going round your middle when you\'re out there.','The rope\'s still got the shop\'s string on it.']);
L(300,RM-.4,UP,['Tins of gray green paint. Every lid has a year on it.','No two are the same green. You can see it on the tank, if you look up: this patch, that patch.']);
L(180,RM-.5,UP,['Half a valve, taken to pieces and laid out in the order it came.','There\'s a chalk line round the place where the last piece goes.']);
L(120,RM-.3,UP,['Every pipe in the city, painted straight onto the wall, thick ones and thin ones. The tower\'s the dot at the top.','One goes out under the harbor and stops there. Nobody has written where to.']);
L(150,RM-.4,UP,['A kettle, and a tap to fill it from. It must be the shortest pipe in the city.','Two cups. One\'s on its hook, upside down, with dust on it.'],1.1);
L(240,2.6,UP,['The ceiling is the bottom of the tank. Rivets, ring after ring, and four hundred thousand gallons sitting on them.','There\'s a chalk circle round one of them, with a date in it. It\'s dry.'],1);
W.SEATS.push({id:'towerdesk',x:at(270,2.62)[0],z:at(270,2.62)[1],y:Y+UP,h:.46,f:-Math.PI/2},{id:'towercrate',x:at(120,4.2)[0],z:at(120,4.2)[1],y:Y+UP,h:.42,f:120*RAD});
stands(270,1.35,.55,.76);stands(180,1.5,.55,.88);stands(300,1.1,.34,1.5);stands(150,.7,.4,.72);stands(60,.5,.12,1.9,.0,.5);
{const[x,z]=at(270,2.62);UPPER.push(ob(x,z,.19,.19,1,0,Y+UP,Y+UP+.44,NC));const[u,v]=at(120,4.2);const q=ob(u,v,.26,.2,-sin(120),cos(120),Y+UP,Y+UP+.42,NC);UPPER.push(q)}

/* ---------- somebody up there ---------- */
if(root.OUT)root.OUT([X,Z],[
 {name:'Thirza Mott',hours:[10,15.4],look:{h:.95,style:'bun',top:0x5f7a80,legs:0x3a3f4d,apron:0xb8b0a0,glasses:1},own:1,
  at:[[...rel(270,2.62),270,{k:'desk',sit:.46,y:Y+UP,stay:45}],[...rel(178,2.82),rel(180,3.7),{k:'bench',y:Y+UP,stay:40,pose:'work',via:[rel(248,2.62),rel(215,2.7)]}],[...rel(101,2.95),rel(90,5),{k:'mat',y:Y+UP,stay:20,via:[rel(150,2.75),rel(125,2.8)]}],[...rel(62,2.95),rel(60,3.7),{k:'gauge',y:Y+UP,stay:25,via:[]}]],
  hello:['Oh, you got it open. Lift, and then push. Nobody lifts.','Mind the last step. It\'s the same as the others and people don\'t believe it.'],again:['Nineteen.','Still nineteen, if you were going to ask.'],
  now:{desk:['Nineteen at ten, nineteen at eleven. I put it down anyway.','Half past seven, evenings, it drops two inches. That\'s everybody washing up. I\'m home by then. I\'m one of them.'],bench:['This came out of the pump in March. The pump hasn\'t noticed.','I had it in my hand. It was in my hand, and I put it down to answer the telephone.'],mat:['This is as far as I go. This mat. Eleven years.','My cousin does the painting out there. I pass him things, and I look at the tin.'],gauge:['You\'re supposed to tap it. There.','Hamish says his says twenty one. Well, his is in a cellar.']},
  self:['I did roofs before this. Then I didn\'t.','I bring soup. I could heat it on the lamp, but you\'d be all day.'],bye:['Pull it hard at the bottom. Hamish thinks it\'s locked, and it saves us both a conversation.','Down\'s worse for the knees. Go slow.']},
 {name:'Lazlo Tench',hours:[18.2,20.7],look:{h:1.02,style:'short',cap:0x8a5a3a,top:0xc9a15a,legs:0x4a5a4a},own:1,
  at:[[...rel(182,4.66),rel(180,9),{k:'west',y:Y+UP,pose:'lean',stay:70}],[...rel(110,4.66),rel(110,9),{k:'south',y:Y+UP,pose:'lean',stay:45,via:[rel(165,4.68),rel(150,4.68),rel(133,4.72),rel(121,4.78)]}]],
  hello:['Go round me, there\'s room. Other way, sorry, I\'m wide with the bag on.','You came up the stairs? Course you did. Sorry. It\'s been a day.'],again:['It\'s doing the orange now.'],
  now:{west:['See the long street with the lamps coming on? That\'s mine. Both sides, every door. Takes me till two. From here I can cover it with my thumb.','Forty one\'s got a dog, sixty\'s got a dog, sixty two says he hasn\'t got a dog.'],south:['Somebody\'s left their sheets out. They\'ll be damp by now.','Count the roofs that have a chair on them. I got to thirty and lost my place.']},
  self:['I do the mail. Not the parcels, the parcels is a different man.','I had a letter for up here once. For "The Tower." So I carried it up.'],bye:['I go when I can\'t read my watch.']}]);
W.TOWER.look=L;

/* ---------- the look of it ---------- */
W.LIVE=W.LIVE||[];W.LIVE.push(K=>{const{THREE,scene,cam}=K,I=W.INS;if(!I||!I.RP)return null;
 const mix=I.mix,B={ux:1,uz:0,at:(u,v)=>[X+u,Z-v]},GR=0x6f857d,IR=0x3d4647,IRL=0x65706e,BRICK=0xc08a70,STONE=0xb9b0a0,CRM=0xe6dcc2,GRN=0x7f9a8c,OAK=0x8a5f3f,PINE=0xb8926a,BRASS=0xc8a64f,DKK=0x2f3436;
 const P=(a,r,y)=>[cos(a)*r,-sin(a)*r,Y+y],mat=K.mat(false),grp=new THREE.Group();scene.add(grp);
 for(const r of[STAIR,ROOM]){for(const l of r.lamps)l.col=K.col(l.c);K.roomLamps[r.id]=r.lamps}
 const frame=(a,g)=>({u:cos(a)*g,v:-sin(a)*g,du:-sin(a),dv:-cos(a),nu:-cos(a),nv:sin(a)});// a wall that way, g from the middle: x to the right as you look at it, z out into the room
 const edges=(a,b,st,ex=[])=>{const o=[a];const n=Math.max(1,Math.round((b-a)/st));for(let i=1;i<n;i++)o.push(a+(b-a)*i/n);o.push(b,...ex.filter(e=>e>a&&e<b));return o.sort((p,q)=>p-q)};
 // the inside of a wall with n sides, with its openings
 const walls=(pen,n,g,y0,y1,col,holes,cell,step)=>{for(let i=0;i<n;i++){const m=i*360/n,F=frame(m,g),h=g*Math.tan(180/n*RAD),H=holes.filter(q=>q[0]===m),A=edges(-h,h,cell,H.flatMap(q=>[-q[1],q[1]])),V=edges(y0,y1,step,H.flatMap(q=>[q[2],q[3]]));for(let j=0;j+1<A.length;j++)for(let k=0;k+1<V.length;k++){const a=(A[j]+A[j+1])/2,y=(V[k]+V[k+1])/2;if(A[j+1]-A[j]<.004||V[k+1]-V[k]<.004||H.some(q=>Math.abs(a)<q[1]&&y>q[2]&&y<q[3]))continue;const pt=(x,yy)=>[F.u+F.du*x,F.v+F.dv*x,Y+yy],s=x=>.86+.14*clamp((h-Math.abs(x))/.3,0,1);pen.flat([pt(A[j],V[k]),pt(A[j+1],V[k]),pt(A[j+1],V[k+1]),pt(A[j],V[k+1])],[F.nu,F.nv,0],typeof col==='function'?col(i,j,k,y-y0):col,[s(A[j]),s(A[j+1]),s(A[j+1]),s(A[j])])}}};
 const tool=(pen,a,g,y,s=7)=>I.Tool(pen,frame(a,g),0,0,Y+y,{s,o:{},w:1,d:1,h:1});
 // a piece of a ring, flat: from a to b, r0 to r1 (either may be a function of the way)
 const sec=(pen,a,b,r0,r1,y,ny,c,k=1)=>{const f=(r,q)=>typeof r==='function'?r(q):r;pen.flat([P(a,f(r0,a),y),P(b,f(r0,b),y),P(b,f(r1,b),y),P(a,f(r1,a),y)],[0,0,ny],c,k)};
 function stair(){const pen=I.RP(B,STAIR),{flat}=pen;
  // stone floor, the walls whitewashed to where a hand reaches and brick above
  for(let a=0;a<360;a+=22.5){const f=turnOf(a+11);if(f<SHUT*DA)continue;for(const[r0,r1]of[[0,.7],[.7,1.3],[1.3,shaftR]])sec(pen,a,a+22.5,r0,r1,FL,1,mix(STONE,.94+((a/22.5+(r0*2|0))%3)*.04),r1===shaftR?.86:1)}
  walls(pen,8,SH,FL,UP-.02,(i,j,k)=>mix(BRICK,[.97,1.02,.94,1.05,.99][(i*3+j*5+k*7)%5]),[DOOR,...SLITS],.8,.72);
  // the steps: iron, one after the other, and a rail along the wall
  const e=.028;for(let k=1;k<=N;k++){const a=A0-DA*(k-1),b=a-DA,y=stepY(k),c=mix(IRL,k%2?1:.95),R0=.17,R1=q=>shaftR(q)-.015,m=1.05;for(const[r0,r1]of[[R0,m],[m,R1]])sec(pen,b-1.2,a,r0,r1,y,1,c,k%10===0?1.15:1);if(k>SHUT)sec(pen,b-1.2,a,R0,R1,y-.05,-1,IR,.8);
   const q=[-cos(a+90)*-1,0];const n=[cos(a+90),-sin(a+90),0],lo=k<=SHUT?y-RISE:y-.05;flat([P(a,R0,lo),P(a,R1(a),lo),P(a,R1(a),y),P(a,R0,y)],n,IR,1);
   if(k>SHUT)flat([P(b-1.2,R0,y-.05),P(b-1.2,R1(b),y-.05),P(b-1.2,R1(b),y),P(b-1.2,R0,y)],[-n[0],-n[1],0],IR,.8);
   if(k===SHUT){const g=b;flat([P(g,.15,FL),P(g,R1(g)+.02,FL),P(g,R1(g)+.02,y),P(g,.15,y)],[cos(g-90),-sin(g-90),0],GRN,.95)}
  }
  {const T=I.Tool(pen,{u:0,v:0,du:1,dv:0,nu:0,nv:-1},0,0,Y,{s:3,o:{}}),pt=(a,r,y)=>[cos(a)*r,y,sin(a)*r];
   for(let k=1;k<N;k++){const a=A0-DA*(k-.5),b=a-DA,ra=shaftR(a)-.09,rb=shaftR(b)-.09;if(Math.abs(mod(a)-90)<20&&stepY(k)<2)continue;T.bar(pt(a,ra,stepY(k)+.92),pt(b,rb,stepY(k+1)+.92),.018,DKK);if(k%2)T.bar(pt(a,ra,stepY(k)+.92),pt(a,ra+.09,stepY(k)+.86),.01,DKK)}
   // the pipe, with its joints; it goes on up into the tank
   T.cyl(0,0,FL,UP,PIPE,GR,{n:12,cap:0});for(let y=.25;y<UP-1;y+=2.6){T.cyl(0,0,y,y+.07,PIPE+.075,mix(GR,.86),{n:10,under:1});for(let i=0;i<6;i++)T.box(cos(i*60)*(PIPE+.045)-.018,cos(i*60)*(PIPE+.045)+.018,y+.07,y+.1,sin(i*60)*(PIPE+.045)-.018,sin(i*60)*(PIPE+.045)+.018,IRL,{f:'flrbt'})}
   // lamps in cages
   for(const l of STAIR.lamps){const x=l.x-X,z=l.z-Z,y=l.y-Y,r=hyp(x,z),q=1.94/r;T.bar([x*q,y+.12,z*q],[x,y+.12,z],.018,DKK);T.cyl(x,z,y-.12,y+.06,.055,0xfff0cc,{n:6,g:0xffd9a0,under:1});T.cyl(x,z,y+.06,y+.13,.075,DKK,{n:6});for(let i=0;i<4;i++)T.bar([x+cos(i*90)*.075,y-.13,z+sin(i*90)*.075],[x+cos(i*90)*.075,y+.07,z+sin(i*90)*.075],.006,DKK)}
   // what's at the foot: the cupboard, a broom, a bucket
  }
  {const T=tool(pen,150,SH*1/cos(15)-.015,FL);T.box(-.27,.27,.75,1.45,0,.2,GRN,{f:'flrtu'});T.box(-.25,.25,.77,1.43,.2,.212,mix(GRN,1.1),{f:'flrt'});T.text(-.17,1.25,.216,.017,'VALVES',CRM);T.box(.12,.2,.98,1.07,.21,.25,BRASS,{f:'flrtu'});T.bar([.13,1.06,.23],[.13,1.13,.23],.008,IRL);T.bar([.19,1.06,.23],[.19,1.13,.23],.008,IRL);T.bar([.13,1.13,.23],[.19,1.13,.23],.008,IRL);T.bar([.38,1.3,0],[.38,1.27,.06],.01,BRASS)}
  {const T=tool(pen,120,SH*1/cos(15)-.03,FL);T.bar([.2,.1,.26],[.26,1.4,.03],.014,PINE);T.box(.05,.35,0,.12,.2,.32,0xb08a4a,{f:'flrbt'});T.cyl(-.12,.2,0,.26,.11,IRL,{n:8,r2:.14,cap:0});T.cyl(-.12,.2,.2,.205,.13,0x4f6a70,{n:8})}
  // the steps are numbered, every ten; somebody lost count
  for(const[k,s]of[[10,'10'],[20,'20'],[30,'30'],[40,'50'],[50,'60'],[60,'70']]){const a=A0-DA*(k-.5),m=Math.round(a/45)*45,T=tool(pen,mod(m),SH-.006,stepY(k)),off=Math.tan((a-m)*RAD)*SH,w=T.textW(.035,s);T.text(clamp(off,-.45,.45)-w/2,1.28,0,.035,s,CRM)}
  // a nest on a sill
  {const T=tool(pen,270,SH+.09,5.4);T.cyl(0,0,.0,.07,.1,0x8a7352,{n:8,r2:.13,cap:0});T.cyl(0,0,.03,.035,.11,0x6a5638,{n:8});T.bar([-.13,.05,.02],[.1,.09,.08],.006,0x9a8460);T.bar([.12,.04,-.05],[-.06,.1,.07],.005,0xa8926a);T.bar([-.02,.05,.0],[.05,.14,.05],.006,0xe8e4da)}
  return pen.G}
 function room(){const pen=I.RP(B,ROOM),{flat}=pen;
  const cut=[...Array.from({length:49},(_,i)=>i*7.5),mod(A0-OPEN0),mod(A0-OPEN1)].sort((a,b)=>a-b);for(let i=0;i<50;i++){const a=cut[i],b=cut[i+1],m=(a+b)/2,op=hole(m),c=j=>mix(0xa79d8c,.95+(((m/7.5|0)*5+j*3)%4)*.025);if(!op)for(const[r0,r1]of[[.2,1.0],[1.0,shaftR]])sec(pen,a,b,r0,r1===shaftR?q=>shaftR(q)+.03:r1,UP,1,c(1));for(const[r0,r1,k]of[[q=>shaftR(q)-.006,2.5,1],[2.5,3.1,1],[3.1,roomR,.86]])sec(pen,a,b,r0,r1,UP,1,c(r0===2.5?2:3),k);
   // the edge of the opening, as you see it coming up
   if(op)flat([P(a,shaftR(a)-.006,12.95),P(b,shaftR(b)-.006,12.95),P(b,shaftR(b)-.006,UP),P(a,shaftR(a)-.006,UP)],[-cos(m),sin(m),0],0x8d8578,1);else sec(pen,a,b,.2,shaftR,UP-.2,-1,0x9a9184,.9);
   // the bottom of the tank: iron plates, never quite the same green twice
   const Q=[[.2,1.2],[1.2,2.1],[2.1,2.95],[2.95,roomR]],pl=[0x7f9a8c,0x78958a,0x86a092,0x7f9a8c,0x728f86,0x8aa392];Q.forEach(([r0,r1],j)=>{const f=(r,q)=>typeof r==='function'?r(q):r,y=(r,q)=>{const x=f(r,q);return UP+belly(x)};const n=j<1?12:j<2?6:4,c=pl[((m/7.5/n|0)*(j+2)+j*5)%6];flat([P(a,f(r0,a),y(r0,a)),P(b,f(r0,b),y(r0,b)),P(b,f(r1,b),y(r1,b)),P(a,f(r1,a),y(r1,a))],[cos(m)*.25,-sin(m)*.25,-1],c,1)})}
  if(!hole(A0-OPEN0+3)){}{const g=A0-OPEN0,h=A0-OPEN1;for(const[q,s]of[[g,1],[h,-1]])flat([P(q,.15,UP-.2),P(q,shaftR(q)+.03,UP-.2),P(q,shaftR(q)+.03,UP),P(q,.15,UP)],[cos(q-90*s),-sin(q-90*s),0],0x8d8578)}
  walls(pen,12,RM,UP,UP+CEIL,(i,j,k,y)=>y<.98?GRN:CRM,[DOOR2,...PANES],.7,.5);
  const M=I.Tool(pen,{u:0,v:0,du:1,dv:0,nu:0,nv:-1},0,0,Y+UP,{s:5,o:{}}),pt=(a,r,y)=>[cos(a)*r,y,sin(a)*r];
  // seams and rivets
  for(const r of[1.2,2.1,2.95])for(let i=0;i<(r<2?24:r<2.5?36:48);i++){const n=r<2?24:r<2.5?36:48,a=i*360/n,y=belly(r)-.012;M.box(cos(a)*r-.013,cos(a)*r+.013,y-.01,y+.012,sin(a)*r-.013,sin(a)*r+.013,0x5f7a70,{f:'flrbu'})}
  {const[x,,z]=pt(236,2.1,0);for(let i=0;i<10;i++)M.bar([x+cos(i*36)*.09,belly(2.1)-.022,z+sin(i*36)*.09],[x+cos(i*36+36)*.09,belly(2.1)-.022,z+sin(i*36+36)*.09],.004,0xf3efe2)}
  // rail round the opening
  const seg=[];for(let f=OPEN0;f<=360+OPEN1+.01;f+=DA/2)seg.push(A0-f);for(let i=0;i<seg.length;i++){const a=seg[i],r=shaftR(a)+.045;if(i+1<seg.length)for(const y of[1.02,.55])M.bar(pt(a,r,y),pt(seg[i+1],shaftR(seg[i+1])+.045,y),y>1?.02:.012,DKK);if(i%2===0||i===seg.length-1)M.bar(pt(a,r,0),pt(a,r,1.02),.016,DKK)}{const a=A0-OPEN0;for(const y of[1.02,.55])M.bar(pt(a,.24,y),pt(a,shaftR(a)+.045,y),y>1?.02:.012,DKK);M.bar(pt(a,1.1,0),pt(a,1.1,1.02),.016,DKK)}
  // the pipe
  M.cyl(0,0,0,LOW+.05,PIPE,GR,{n:12,cap:0});for(const y of[.0,LOW-.12]){M.cyl(0,0,y,y+.08,PIPE+.1,mix(GR,.86),{n:12,under:1})}
  // two lamps that hang from the tank
  for(const l of ROOM.lamps){const x=l.x-X,z=l.z-Z,y=l.y-Y-UP,t=belly(hyp(x,z));M.box(x-.006,x+.006,y+.1,t,z-.006,z+.006,DKK,{f:'flrb'});M.cyl(x,z,y-.02,y+.12,.19,GRN,{n:9,r2:.05,g:0x20281c});M.cyl(x,z,y-.05,y+.0,.05,0xfff0cc,{n:6,g:0xffd9a0,under:1})}
  // window frames, and a sill
  for(const q of PANES){const T=tool(pen,q[0],RM,UP);const w=q[1];T.box(-w-.07,w+.07,.93,1,0,.09,OAK,{f:'flrtu'});for(const[a,b,c,d]of[[-w-.07,-w,1,2.07],[w,w+.07,1,2.07],[-w,w,2,2.07]])T.box(a,b,c,d,0,.025,OAK,{f:'flrtu'});T.box(-.02,.02,1,2,-.12,-.08,OAK,{f:'flrb'});T.box(-w,w,1.62,1.655,-.12,-.08,OAK,{f:'fbtu'})}
  {const T=tool(pen,90,RM,UP);for(const s of[-1,1])T.box(s<0?-.58:.5,s<0?-.5:.58,0,2.18,0,.03,OAK,{f:'flr'});T.box(-.58,.58,2.1,2.18,0,.03,OAK,{f:'flrtu'});T.box(-.42,.42,.0,.018,.12,.62,0x6a4a3a,{f:'flrbt'});for(let i=0;i<5;i++)T.box(-.38+i*.16,-.3+i*.16,.018,.022,.14,.6,0x8a6448,{f:'t'})}
  // the gauge and the telephone
  {const T=tool(pen,60,RM,UP);T.box(-.27,.27,1.12,1.92,0,.05,OAK,{f:'flrtu'});const c=[0,1.56],R=.235,n=20;const disc=(r,z,co)=>T.face(Array.from({length:n},(_,i)=>[c[0]+cos(i*18)*r,c[1]+sin(i*18)*r,z]),[0,0,1],co);for(let i=0;i<n;i++){const a=i*18,b=a+18;T.face([[c[0]+cos(a)*R,c[1]+sin(a)*R,.05],[c[0]+cos(b)*R,c[1]+sin(b)*R,.05],[c[0]+cos(b)*R,c[1]+sin(b)*R,.11],[c[0]+cos(a)*R,c[1]+sin(a)*R,.11]],[cos(a+9),sin(a+9),0],BRASS)}disc(R,.108,BRASS);disc(R-.03,.112,0xf4f0e4);for(let i=0;i<=24;i++){const a=225-i*11.25,l=i%4?.018:.035;T.bar([c[0]+cos(a)*(R-.045),c[1]+sin(a)*(R-.045),.115],[c[0]+cos(a)*(R-.045-l),c[1]+sin(a)*(R-.045-l),.115],i%4?.002:.004,DKK)}for(const[v,a]of[['0',225],['12',90],['24',-45]])T.text(c[0]+cos(a)*.12-T.textW(.0075,v)/2,c[1]+sin(a)*.12-.018,.116,.0075,v,DKK);T.bar([c[0]-cos(11)*.04,c[1]-sin(11)*.04,.12],[c[0]+cos(11)*.165,c[1]+sin(11)*.165,.12],.005,0xa8402f);T.box(c[0]-.014,c[0]+.014,c[1]-.014,c[1]+.014,.112,.126,BRASS,{f:'flrt'});T.text(-T.textW(.006,'FEET')/2,c[1]-.09,.116,.006,'FEET',0x8a3a2a);T.box(.07,.25,1.16,1.27,.05,.056,0xf3ead2,{f:'flrt'});T.box(.09,.22,1.235,1.243,.056,.058,DKK,{f:'f'});T.box(.09,.18,1.195,1.203,.056,.058,0x44688a,{f:'f'});
   T.cyl(0,.06,.98,1.12,.02,BRASS,{n:6});T.box(-.02,.02,0,1,.03,.07,BRASS,{f:'flr'});
   // round the corner of the wall: no dial, a glove over the bell
   T.box(.45,.68,1.22,1.55,0,.13,OAK,{f:'flrtu'});for(const s of[.52,.61])T.ball(s,1.49,.16,.035,BRASS,{n:7,m:5});T.box(.485,.645,1.43,1.55,.12,.215,0xb59a5a,{f:'flrtu'});T.box(.5,.535,1.36,1.44,.14,.2,0xb59a5a,{f:'flru'});T.box(.56,.595,1.35,1.44,.14,.2,0xb59a5a,{f:'flru'});T.box(.48,.65,1.47,1.485,.115,.22,0xa8402f,{f:'flr'});T.cyl(.565,.17,1.27,1.33,.03,DKK,{n:7,r2:.045});T.box(.395,.43,1.25,1.5,.05,.1,DKK,{f:'flrtub'});T.bar([.41,1.25,.07],[.5,1.12,.06],.005,DKK);T.bar([.5,1.12,.06],[.55,1.22,.06],.005,DKK)}
  // the desk by the north window
  {const T=tool(pen,270,RM,UP);T.box(-.66,.66,.7,.745,.02,.55,PINE,{f:'flrtu'});for(const x of[-.62,.57])for(const z of[.06,.47])T.box(x,x+.05,0,.7,z,z+.05,PINE,{f:'flrb'});T.box(-.6,.6,.6,.7,.45,.47,PINE,{f:'fb'});
   T.box(-.3,.0,.745,.775,.17,.42,0x5a3a34,{f:'flrt'});T.box(-.29,-.155,.775,.785,.18,.41,0xf4eedc,{f:'flrt'});T.box(-.145,-.01,.775,.785,.18,.41,0xf4eedc,{f:'flrt'});for(let i=0;i<8;i++)for(const x of[-.275,-.13])T.box(x,x+(x>-.2&&i===5?.1:.075),.786,.787,.2+i*.025,.206+i*.025,x>-.2&&i===5?0xa8402f:0x55565a,{f:'t'});T.bar([.05,.755,.24],[.09,.755,.4],.006,0xc9a13a);
   T.cyl(.42,.22,.745,.76,.075,IR,{n:8});T.bar([.42,.76,.22],[.42,1.0,.2],.009,IR);T.cyl(.42,.24,.97,1.08,.1,GRN,{n:8,r2:.04});T.cyl(-.5,.3,.745,.83,.04,0xd9d0bc,{n:8});T.cyl(-.5,.3,.82,.825,.034,0x6a4a34,{n:8});T.box(-.6,-.38,.745,.86,.06,.13,0x8a9a5a,{f:'flrt'})}
  {const c=at(270,2.62),x=c[0]-X,z=c[1]-Z;M.cyl(x,z,.42,.46,.19,OAK,{n:9,under:1});for(let i=0;i<3;i++)M.bar([x+cos(i*120)*.1,.42,z+sin(i*120)*.1],[x+cos(i*120)*.19,0,z+sin(i*120)*.19],.016,OAK);M.cyl(x,z,.46,.485,.17,0x8a4a44,{n:9})}
  // a coat, a lamp, a rope
  {const T=tool(pen,0,RM,UP);T.box(-.5,.5,1.72,1.8,0,.03,OAK,{f:'flrtu'});for(const x of[-.38,-.06,.3])T.bar([x,1.76,.02],[x,1.73,.1],.01,BRASS);const y=0xd9b03a;T.box(-.58,-.18,.62,1.55,.03,.14,y,{f:'flrtu'});T.box(-.5,-.26,1.55,1.7,.03,.12,y,{f:'flrtu'});for(const x of[-.66,-.18])T.box(x,x+.08,.95,1.5,.04,.13,mix(y,.92),{f:'flrtu'});T.box(-.385,-.375,.62,1.55,.14,.144,mix(y,.7),{f:'f'});
   T.cyl(-.06,.11,1.36,1.4,.07,IR,{n:8});T.cyl(-.06,.11,1.4,1.56,.055,0xe8dcae,{n:8,g:0x3a3018});T.cyl(-.06,.11,1.56,1.62,.07,IR,{n:8,r2:.02});T.bar([-.06,1.62,.11],[-.06,1.73,.1],.005,IR);
   for(let j=0;j<3;j++)for(let i=0;i<12;i++){const a=i*30,b=a+30,r=.15+j*.015;T.bar([.3+cos(a)*r,1.52+sin(a)*r*1.35,.07+j*.02],[.3+cos(b)*r,1.52+sin(b)*r*1.35,.07+j*.02],.011,0xd8c49a)}T.bar([.2,1.42,.13],[.4,1.6,.13],.004,0xf4f0e4);for(const x of[-.47,-.33]){T.box(x-.055,x+.055,0,.3,.06,.18,0x35373f,{f:'flrt'});T.box(x-.055,x+.055,0,.09,.18,.3,0x35373f,{f:'flrt'})}}
  // paint
  {const T=tool(pen,300,RM,UP);for(const x of[-.55,.51])T.box(x,x+.04,0,1.5,.02,.32,PINE,{f:'flrt'});for(const y of[.08,.52,.96,1.42])T.box(-.51,.51,y,y+.03,.02,.32,PINE,{f:'ftu'});const g=[0x7f9a8c,0x78958a,0x86a092,0x728f86,0x8aa392,0x7a9488,0x82a08e,0x6f8a80,0x8ca798];g.forEach((c,i)=>{const y=[.11,.55,.99][i/3|0],x=-.34+(i%3)*.33+(i%2)*.03;T.cyl(x,.17,y,y+.24,.1,0xb8b4aa,{n:9});T.box(x-.075,x+.075,y+.06,y+.17,.255,.262,CRM,{f:'f'});T.cyl(x,.17,y+.24,y+.255,.095,c,{n:9});if(i%4===1)T.box(x+.03,x+.06,y+.12,y+.245,.262,.268,c,{f:'f'})});T.cyl(-.3,.17,1.45,1.6,.05,0xb0584a,{n:7,cap:0});for(let i=0;i<3;i++)T.bar([-.3+(i-1)*.02,1.5,.17],[-.32+i*.05,1.76,.15+i*.02],.008,PINE);T.box(.1,.42,1.45,1.49,.06,.28,0xc9c2b0,{f:'flrt'})}
  // the workbench, with half a valve on it
  {const T=tool(pen,180,RM,UP);T.box(-.75,.75,.82,.88,.01,.55,OAK,{f:'flrtu'});for(const x of[-.72,.64])for(const z of[.04,.45])T.box(x,x+.08,0,.82,z,z+.08,OAK,{f:'flrb'});T.box(-.66,.66,.22,.25,.06,.5,PINE,{f:'flrtu'});T.cyl(-.4,.28,.25,.47,.13,IRL,{n:8});T.box(.1,.5,.25,.42,.12,.42,0x7a4a3a,{f:'flrt'});
   T.box(-.68,-.5,.88,1.04,.3,.5,IR,{f:'flrbt'});T.box(-.64,-.54,.93,1.07,.5,.55,IR,{f:'flrbtu'});T.bar([-.72,.96,.57],[-.46,.96,.57],.009,IRL);
   T.cyl(-.27,.3,.88,.98,.075,BRASS,{n:8});T.cyl(-.27,.3,.98,1.05,.04,BRASS,{n:6});T.cyl(-.08,.3,.88,.9,.07,BRASS,{n:10});T.cyl(.08,.3,.88,.92,.045,IRL,{n:6});T.bar([.2,.895,.2],[.2,.895,.4],.014,IRL);T.cyl(.32,.3,.88,.895,.05,0x35373f,{n:9});for(let i=0;i<10;i++)T.bar([.52+cos(i*36)*.08,.883,.3+sin(i*36)*.08],[.52+cos(i*36+36)*.08,.883,.3+sin(i*36+36)*.08],.003,0xf3efe2);
   T.box(-.6,.6,1.2,1.24,0,.03,PINE,{f:'flrtu'});for(let i=0;i<6;i++){const x=-.5+i*.2,l=[.34,.28,.38,.22,.3,.26][i];T.bar([x,1.62,.035],[x,1.62-l,.035],.012,i%2?IRL:PINE);T.box(x-.035,x+.035,1.6,1.66,.02,.05,IRL,{f:'flrtu'})}T.box(-.6,.6,1.64,1.68,0,.02,PINE,{f:'flrtu'})}
  // a kettle under the west window's neighbor, and the tap
  {const T=tool(pen,150,RM,UP);T.box(-.35,.35,0,.68,.02,.4,GRN,{f:'flrbt'});T.box(-.36,.36,.68,.72,.0,.41,PINE,{f:'flrtu'});T.box(-.02,-.01,.06,.64,.4,.404,mix(GRN,.7),{f:'f'});T.box(-.3,-.02,.72,.75,.1,.35,IR,{f:'flrt'});T.cyl(-.16,.22,.75,.88,.095,0xc9503f,{n:9,r2:.07});T.cyl(-.16,.22,.88,.9,.03,DKK,{n:6});T.bar([-.08,.8,.22],[.0,.87,.22],.012,0xc9503f);T.bar([-.24,.88,.22],[-.16,.99,.22],.008,DKK);T.bar([-.08,.88,.22],[-.16,.99,.22],.008,DKK);T.cyl(.2,.2,.72,.8,.04,0x7f9fb0,{n:8});T.bar([.55,0,.06],[.55,.98,.06],.02,GR);T.bar([.55,.98,.06],[.42,.98,.12],.014,BRASS);T.bar([.42,.98,.12],[.42,.92,.12],.012,BRASS);T.bar([.52,1.03,.07],[.58,1.03,.07],.008,0xa8402f);T.bar([.6,1.42,.0],[.6,1.4,.07],.008,BRASS);T.cyl(.6,.08,1.3,1.38,.03,0xd9b58a,{n:8,r2:.04})}
  // every pipe there is
  {const T=tool(pen,120,RM,UP);T.box(-.82,.82,1.0,2.35,0,.006,0xf0e8d2,{f:'f'});const ln=(x0,y0,x1,y1,w,c=0x4f7f93)=>T.bar([x0,y0,.008],[x1,y1,.008],w,c);const tree=(x,y,d,l,w,n)=>{const X2=x+Math.sin(d*RAD)*l,Y2=y-Math.cos(d*RAD)*l;ln(x,y,X2,Y2,w);if(n)for(const e of n>2?[-34,3,31]:[-28,24])tree(X2,Y2,d+e+(X2*31%1)*12,l*.72,w*.62,n-1)};T.ball(0,2.2,.012,.035,0xa8402f,{n:8,m:4});tree(0,2.2,-8,.3,.013,3);tree(0,2.2,38,.34,.011,2);tree(0,2.2,-48,.34,.011,2);ln(-.8,1.12,.8,1.12,.004,0x7fb0b8);ln(-.8,1.09,.8,1.09,.004,0x7fb0b8);ln(.26,1.5,.34,1.04,.007)}
  return pen.G}
 // out on the walkway: a crate to sit on, and a tin of the green with a brush across it
 function deck(){const o={id:'x',lamps:[],wins:[]},pen=I.RP(B,o,0);const T=I.Tool(pen,frame(120,RMO*cos(15)),0,0,Y+UP,{s:3,o:{}});for(let i=0;i<4;i++)T.box(-.26,.26,.02+i*.1,.1+i*.1,.03,.42,mix(PINE,.95+i%2*.08),{f:'flr'});T.box(-.27,.27,.39,.42,.02,.43,PINE,{f:'flrt'});T.cyl(.4,.2,0,.2,.09,0xb8b4aa,{n:8});T.cyl(.4,.2,.2,.21,.085,0x86a092,{n:8});T.bar([.28,.22,.15],[.52,.22,.24],.012,PINE);for(let i=0;i<pen.G.i.length;i++)pen.G.i[i]=0;return pen.G}
 const mesh=G=>{const M=new THREE.Mesh(K.toGeo(G),mat);M.matrixAutoUpdate=false;grp.add(M);return M};
 // the leaves, hung on the west side, opening inwards; and what fills the openings while nobody's near enough to see in
 const dm=[K.mat(true),K.mat(true)],leaf=(d,i)=>{const n=K.node(scene,X-DOOR[1],Y+d.y+.01,Z+d.r-.03),c=i?0x5f7a80:0x3f5a5a;n.add(K.part(dm[i],G=>{const b=(x0,x1,y0,y1,z,co)=>K.tb(G,y0,y1,(x1-x0)/2,z,(x1-x0)/2,z,co,{x:(x0+x1)/2});b(.01,.99,.01,d.h-.01,.028,c);for(const[u,v]of[[.22,.95],[1.12,1.9]])b(.16,.84,u,v,.04,K.dark(c,.88));for(const y of[.3,1.75])b(.01,.3,y-.03,y+.03,.05,0x2f3436);b(.87,.91,1,1.12,.065,0xc8a64f);if(!i){b(.6,.8,1.32,1.48,.034,0x8d9490)}}));return n};
 let S=null,R_=null,D_=null,leaves=null,plug=null,blk=null,job=0;
 const build=()=>{S=mesh(stair());R_=mesh(room());D_=mesh(deck());leaves=DOORS.map(leaf);
  const G={p:[],n:[],c:[],g:[],i:[],q:[]};const put=(q,c,gl)=>{const F=frame(q[0],(q[2]>=UP?RMO*cos(15):SHO*cos(22.5))-.1),k=K.col(c),e=gl?K.col(gl):[0,0,0],s=G.p.length/3;for(const[a,y]of[[-q[1],q[2]],[q[1],q[2]],[q[1],q[3]],[-q[1],q[3]]]){G.p.push(X+F.u+F.du*a,Y+y,Z-F.v-F.dv*a);G.n.push(-F.nu,0,F.nv);G.c.push(...k);G.g.push(...e.map(v=>v*.75));G.i.push(0)}G.q.push(s,s+2,s+1,s,s+3,s+2)};for(const q of SLITS)put(q,0x6d8794,0xffd9a0);for(const q of PANES)put(q,0x6d8794,0xffd9a0);plug=mesh(G);plug.frustumCulled=true;W.TOWER.meshes={S,R_,D_,leaves,plug}};
 // up there with the slider past its middle, the haze stands a little farther off: the sea is just behind it
 let clear=0;const haze=(w,dt)=>{const p=w.p,far=K.far(),out=far>2&&!w.raining&&p.y-Y>UP-.3&&hyp(p.x-X,p.z-Z)<6?1:0;if(!clear&&!out)return;clear=clamp(clear+(out?dt:-dt)*.7,0,1);if(far>2)scene.fog.far=215*far*(1+.25*clear*clear*(3-2*clear));else clear=0};
 return(w,t,dt)=>{haze(w,dt);const c=cam.position,d=hyp(c.x-X,c.z-Z);if(d>330){if(grp.visible){grp.visible=false;if(leaves)leaves.forEach(n=>n.visible=false)}return}
  if(!S){if(d>75&&!K.eager()){return}if(d>110)return;build()}
  if(!blk)blk=C.BLOCKS.concat(C.SQUARES||[],C.BANKS||[]).find(b=>b.id===777);
  const M=blk&&blk.M&&blk.M[0],up=!!(M&&M.visible)&&!K.sealed(),near=up&&d<58,rm=W.room(w.p.x,w.p.y,w.p.z),cr=W.room(c.x,c.y,c.z),inS=rm===STAIR||cr===STAIR,inR=rm===ROOM||cr===ROOM;grp.visible=up;
  S.visible=near&&(inS||inR||d<34);R_.visible=near;D_.visible=up&&d<90;plug.visible=up&&!near;
  // from outside, the room is only drawn if you could look in; the stair the same
  leaves.forEach((n,i)=>{n.visible=up;const o=DOORS[i].o,e=o*o*(3-2*o);n.rotation.y=e*1.62;if(up&&d<90)K.litBy(dm[i],X,Y+DOORS[i].y,Z+DOORS[i].r+(e>.5||(i?inR:inS)?-.4:.4))})}});

/* ---------- the sound of it ----------
   Water going up a pipe and standing overhead, drops in the shaft, a pump somewhere below that cuts in and out, iron under your feet,
   and the wind once you're outside. */
let N_=null,drip=2,gait=null,gust=0,pumpOn=null;const rnd=Math.random;
W.NOISE.push((w,dt,n,room,K)=>{const p=w.p,h=p.y-Y,r=hyp(p.x-X,p.z-Z),st=room===STAIR,rm=room===ROOM,out=!st&&!rm&&h>UP-.3&&r<6;if(!N_&&!(st||rm||r<9))return;
 if(!N_){const loop=(buf,g,type,f,q)=>{const s=K.ac.createBufferSource();s.buffer=buf;s.loop=true;const b=K.filt(type,f,q,g);s.connect(b);s.start(0,rnd());return b};N_={low:K.amp(0,K.out),mid:K.amp(0,K.out),air:K.amp(0,K.out),pump:K.amp(0,K.out)};loop(K.noise,N_.low,'lowpass',210,1.1);N_.mf=loop(K.white,N_.mid,'bandpass',620,3.2);N_.af=loop(K.white,N_.air,'bandpass',480,.8);for(const[f,v]of[[98,.5],[147.5,.22],[295,.12]]){const o=K.ac.createOscillator();o.type='triangle';o.frequency.value=f;o.connect(K.amp(v,N_.pump));o.start()}}
 const to=(g,v,k=.35)=>g.gain.setTargetAtTime(v,n,k),foot=!st&&!rm&&h<3?Math.max(0,1-r/9):0,up=clamp(h/UP,0,1),t=w.t,wob=.8+.2*Math.sin(t*.7)*Math.sin(t*.31+1);
 to(N_.low,(rm?.34:st?.12+.16*up:out?.05:.05*foot)*wob);to(N_.mid,(rm?.05:st?.022+.02*up:out?.006:.006*foot)*(1.2-.5*wob));N_.mf.frequency.setTargetAtTime(600+90*Math.sin(t*.43)+50*Math.sin(t*1.9),n,.3);
 gust=Math.max(0,Math.sin(t*.23)*.5+Math.sin(t*.61+2)*.35+.35);to(N_.air,out?.035+.075*gust:st&&h>9?.006+.01*gust:0,.6);N_.af.frequency.setTargetAtTime(400+330*gust,n,.5);
 const pu=mod(t,97)<26;to(N_.pump,pu?(st?.05-.03*up:rm?.012:.012*foot):0,.12);if(pumpOn!==null&&pu!==pumpOn&&(st||rm)){const g=K.amp(st?.8:.4,K.out);K.thud(g,n,pu?120:90,.3,.16);K.thud(g,n,pu?540:430,.06,.3)}pumpOn=pu;
 if(st||rm){drip-=dt;if(drip<0){drip=2.5+rnd()*7;const f=[880,1180,1320,1560][rnd()*4|0],g=K.amp(st?.5:.25,K.filt('lowpass',2600,.6,K.out)),v=.03+rnd()*.05;for(const[d,k]of[[0,1],[.17,.38],[.34,.15]]){K.thud(g,n+d,f*1.5,v*k,.035);K.thud(g,n+d+.012,f,v*k*.8,.16)}}}
 // iron: every tread rings a little, and not two the same
 const iron=(st&&h>.6)||out;if(!iron||!p.on)gait=null;else if(gait===null)gait=0;else{gait+=(p.sp||0)*dt;const L=p.sp>3?1.15:.72;if(gait>L){gait=0;const g=K.amp(out?.55:.8,K.out),f=st?395+(Math.round(h/RISE)*7%5)*17:300+rnd()*24;for(const[k,v,l]of[[1,.05,.22],[2.71,.026,.16],[5.1,.013,.09]])K.thud(g,n,f*k,v,l);K.puff(g,n,.03,.07,1700);K.thud(g,n,130,.12,.08)}}});
})(typeof window!=='undefined'?window:globalThis);
