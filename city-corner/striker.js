// The high striker: a board as tall as a house with a bell on top, a pad at the bottom and one wooden hammer. You take the hammer, it goes up over your head and sinks again by itself, and when you swing it comes down.
// How far the puck climbs depends on how high the hammer was. Whoever's about takes a turn at it too. Numbers to change first: BELL (how good it has to be to ring), T in the game (how slowly the hammer goes up and down).
(function(root){
'use strict';
const W=root.WORLD,G=root.FG,H=root.HANDS,PL=root.PLUSH;if(!G||!PL||!root.COUNTER)return;const{hyp,clamp,lerp,wrap,rnd,pick,TAU,RED,CREAM,TEAL,YEL,WOOD,IRON,STEEL,mixc}=G;
const BELL=.955,TOP=5.3,Y0=.62,TD=.78,AT=1.12,PADH=.3,HL=.92,HIT=.24;
const b=G.put(7.4,10,Math.PI/2);b.y=Math.max(G.gw(...b.at(0,0)),G.gw(...b.at(0,1)))+.01;const near=w=>hyp(w.p.x-b.x,w.p.z-b.z),shut=w=>!G.on(w)||w.hour%24>22.35;
// the puck: y over the pad, how fast; pad: how far it's down; who has the hammer; bell: how hard it's still ringing
const s={y:0,v:0,pad:0,who:null,bell:0,best:0,sw:0};
const strike=(w,k,who)=>{const h=clamp(k,.03,1.12)*(TOP-Y0);s.v=Math.sqrt(2*11.4*h);s.pad=1;s.k=k;s.rung=0;s.by=who;H.hear('thump',b.x,b.z,.4+k*.6)};
const power=pw=>clamp(.06+.94*Math.pow(pw,2.2)+(rnd()-.5)*.03,0,1.02);
/* ---------- somebody else's turn ---------- */
G.want('hammer',1,b);const CT=root.COUNTER,SP=Object.assign(b.spot(0,-AT,0,2,{stay:14,game:'hammer'}));G.spots.push(SP);for(const[a,d]of[[-1.8,-2.2],[-1.1,-3.7],[-2.8,-1.5],[3.4,-2.4]])G.spots.push(b.spot(a,d,0,.6,{stay:7}));
const said=(w,L)=>CT.say(w,'Linus Cribb',L);let hand=null;
const lift=u=>u<0?0:u<1.7?Math.sin(u/1.7*Math.PI*.5):0;
const OT={id:'hammer',n:2,T:4.2,at:1.7+HIT,arm:u=>{const a=u<1.7?lerp(1.1,2.85,lift(u)):u<1.7+HIT?lerp(2.85,.72,(u-1.7)/HIT):lerp(.72,1.1,clamp((u-2.4)/1.2,0,1));return[a,a]},cast:q=>{const k=q.kid?.12+rnd()*.3:rnd()<.05?1:.3+rnd()*.6;strike(null,k,q);if(k>BELL){q.wait=Math.min(q.wait,3)}}};
W.STEPS.push((w,dt)=>{const d=near(w);if(d>80){s.y=s.v=s.pad=0;s.who=null;return}const op=!shut(w),z=w.toss&&w.toss.g===game?w.toss:null;s.who=z?'me':null;if(op)for(const q of w.crowd||[]){if(!z)CT.other(w,q,OT,dt);if(q.tossG==='hammer'&&!z&&q.tossN>0)s.who=q}
 // your eyes go up after it, unless you're looking about
 if(z&&H.cs&&!(H.cs.man>0)&&(z.go!==null&&z.go>HIT)){const e=clamp(Math.atan2(b.y+.4-(w.p.y+2.1)+s.y*.8,4.6),-.3,.6);H.cs.pitch+=(-e-H.cs.pitch)*(1-Math.exp(-dt*5))}
 s.pad=Math.max(0,s.pad-dt*5);s.bell=Math.max(0,s.bell-dt*.5);
 if(s.v||s.y>0){const n=Math.ceil(dt/.008),h=dt/n;for(let i=0;i<n;i++){s.v-=(s.v>0?11.4:8.2)*h;s.y+=s.v*h;const top=TOP-Y0-.12;if(s.y>=top&&s.v>0){s.y=top;if(!s.rung){s.rung=1;s.bell=1;H.hear('striker',b.x,b.z,clamp(.55+s.v*.12,0,1));rang(w)}s.v*=-.25}if(s.y<=0){s.y=0;if(s.v<-1.2){s.v*=-.22;H.hear('tock',b.x,b.z,.5)}else{s.v=0;break}}}}
 if(hand&&(hand.t-=dt)<=0){const v=hand.v;hand=null;PL.give(w,v)}});
const rang=w=>{if(s.by==='me'){if(!w.plush){hand={t:2.2,v:PL.some()};said(w,['That\'s the bell! Oh, that\'s gone right through my hat. Here, something for the other arm.'])}else said(w,['That\'s the bell! They\'ll have heard that at the station.','Clean. Did you feel it? You don\'t feel it, when it\'s clean.','The bell! Put that hammer down gently, she\'s earned it.'])}else if(rnd()<.6)said(w,['The bell! Give the lady room. Give the gentleman room. Give them room!','There it goes! Every dog in the valley knows about it.'])};
let op_;const NAMES=['MOTH','GOOSE','POSTMAN','BARBER','AUNT','MULE'],nameAt=k=>NAMES[clamp(Math.floor(k*6.2),0,5)];
/* ---------- your turn ---------- */
const game=CT({b,bays:[0],at:AT,n:1,label:'Take the hammer',verb:'Swing',T:2.7,let:HIT,again:1.5,pause:.8,eye:{b:2.9,r:1.35,u:.5,p:.02,lo:-.75,hi:.4,w:.7},hold:w=>!!hand||s.v!==0||s.who&&s.who!=='me',busy:()=>s.v!==0,
 begin:(w,z)=>{H.hear('tock',b.x,b.z,.4);s.by=null},cast:(w,z)=>{z.k=power(z.pw);strike(w,z.k,'me');z.last=1},
 body:(z,u)=>{const e=pose(z,u);return{ar:[e.a,e.a],el:[e.e,e.e],ax:[-.3,-.3],lean:e.l,f:0,y:0,th:[.12,-.16],kn:[-.1-e.c,-.06-e.c],r:z.go!==null&&z.go<.4?40:14}},
 done:(w,z)=>{if(s.rung)return;const n=nameAt(z.k||0);if(rnd()<.75)said(w,{MOTH:['A moth! Never mind. Have you had your supper?','That\'s a moth. I\'ve known some strong moths.'],GOOSE:['A goose. Nobody argues with a goose.'],POSTMAN:['Postman. That\'s respectable. That\'s hills, and dogs.'],BARBER:['Barber! It\'s the scissors, they\'ve got wrists like rope.'],AUNT:['Aunt. You don\'t want to meet her, she had a dairy.','That\'s my aunt up there. She did it left handed.'],MULE:['Mule! Oh, so near the bell it could smell it.','That\'s a mule. You let go of it before it landed, that\'s all.']}[n])}});
// how the arms and the hammer are: a arms, e elbows, l lean, c knees, h the hammer (0 straight ahead, a quarter turn up)
function pose(z,u){const up={a:lerp(1.35,2.7,u),e:lerp(1.0,.65,u),l:lerp(-.02,.16,u),c:lerp(.12,.02,u),h:lerp(.95,2.5,u)};if(z.go===null)return up;const p=z.pw,U={a:lerp(1.35,2.7,p),e:lerp(1.0,.65,p),l:lerp(-.02,.16,p),c:lerp(.12,.02,p),h:lerp(.95,2.5,p)},D={a:.95,e:.12,l:-.5,c:.5,h:-.62},k=z.go<HIT?Math.pow(z.go/HIT,1.6):z.go<.7?1:1-clamp((z.go-.7)/.7,0,1),R={};for(const q in U)R[q]=lerp(z.go<.7?U[q]:{a:1.35,e:1,l:-.02,c:.12,h:.95}[q],D[q],k);return R}
/* ---------- what stands there ---------- */
const NC={nocam:1};b.sol(-.4,.4,-.3,.3,-1,PADH,NC);b.sol(-.52,.52,TD-.12,TD+.5,-1,5,NC);b.sol(-1.35,-.95,.2,.6,-1,1.05,NC);
b.look(.75,-.2,["Up the side, in paint: MOTH, GOOSE, POSTMAN, BARBER, AUNT, MULE. And then the bell.","AUNT has a small face painted next to it, with a lot of care, and no smile."],.9);
b.look(-1.15,-.1,["The hammer has a head like a cheese, and tape round the handle where everybody's hands go.","The pad's an old tire with a board on it. It has been hit in every part except the middle."],.9);
b.look(0,-.5,["The bell's got a sock over it.","They've taken the hammer in for the night. There's only the nail, and the shape of it."],1.2,undefined,()=>op_);
W.STEPS.push(w=>{if(near(w)<12)op_=!shut(w)});
G.lamp(b,0,-1.2,3.2,8,1);G.pool(b,0,-1.2,3.8,.8);
if(root.OUT){const rel=(a,d)=>G.rel(b,a,d);G.OUT(b,[{name:'Linus Cribb',hours:[13,22.6],look:{style:'short',old:1,cap:0x5a4a3a,top:0xb0483a,legs:0x3a3a44,skin:0xd9a888,h:.86},at:[[...rel(1.75,.1),rel(0,-1.4),{k:'striker',stay:90}],[...rel(-1.9,-.4),rel(0,-1.4),{k:'striker2',stay:50,via:[rel(-1.9,-1.9),rel(1.9,-1.9)]}]],
 hello:["It isn't strength. I'll say that now, so you can't say I didn't. It's where, and it's when.","One hammer, one bell. I keep it simple."],again:["Let the hammer do it. She's done it more than you have.","A lad came by with arms like hams. Goose. I had to look away."],
 now:{striker:["When it's right at the top there's a moment it weighs nothing. That's the moment.","My arms are like two pieces of string, and I ring it every morning to see if it's awake."],striker2:["They all look at their hands afterwards. Every one of them. As if it was the hands.","A lady of eighty rang it on Tuesday. She said, is that it, and gave me the hammer back."]},
 self:["I tuned pianos for thirty years. This is the same job, only there's one note.","I'm sixty one kilos with my boots on. People like to see me stand next to it."],bye:["Feet apart!","Mind who's behind you."]}])}
/* ---------- the look of it ---------- */
const BU=[0xffd890,0xff9a60,0xfff0d0];
G.thing(b,K=>Math.min(700,190*K.far()),K=>{const T=K.THREE,bw=y=>lerp(.52,.3,clamp((y-.5)/(TOP-.5),0,1)),base=G.mesh(K,b,P=>{const F=TD-.02;
  // the board, wider at the bottom, in bands of paint; the slot the puck runs in
  const n=7;for(let i=0;i<n;i++){const y0=.5+i*(TOP-.5)/n,y1=y0+(TOP-.5)/n,a=bw(y0),c=bw(y1),co=i===6?RED:i%2?0xe8dcbc:CREAM;P.f4([-a,y0,-F],[a,y0,-F],[c,y1,-F],[-c,y1,-F],co);P.f4([a,y0,-F-.05],[-a,y0,-F-.05],[-c,y1,-F-.05],[c,y1,-F-.05],WOOD);for(const e of[-1,1]){const A=[e*a,y0,-F],B=[e*a,y0,-F-.05],C=[e*c,y1,-F-.05],D=[e*c,y1,-F];e>0?P.f4(A,B,C,D,TEAL):P.f4(B,A,D,C,TEAL)}if(i<6){P.box(-a,a,y0-.012,y0+.012,F-.008,F,TEAL,{f:'f'});const t=NAMES[i],w=(a-.07)*1.0;for(const e of[1])P.text(e*(.05+w/2+.0),y0+.34-.05,F-.006,Math.min(.034,w/P.textW(1,t)),t,i===4?RED:0x3a4a5a);if(i===4){P.box(-.25,-.17,y0+.28,y0+.38,F-.006,F,0xe3b48f,{f:'f'});P.box(-.26,-.16,y0+.36,y0+.41,F-.008,F,0x6a5a4a,{f:'f'});P.box(-.235,-.22,y0+.335,y0+.35,F-.009,F,0x2a2a2a,{f:'f'});P.box(-.2,-.185,y0+.335,y0+.35,F-.009,F,0x2a2a2a,{f:'f'});P.box(-.225,-.195,y0+.3,y0+.308,F-.009,F,0x7a3a34,{f:'f'})}
    for(let k=1;k<4;k++)P.box(-.045,.045,y0+k*.17,y0+k*.17+.01,F-.006,F,0x8a7a64,{f:'f'})}}
  P.box(-.022,.022,.45,TOP-.02,F-.012,F,0x2a2826,{f:'f'});
  for(const e of[-1,1]){P.bar([e*.5,.0,TD+.03],[e*.3,TOP,TD+.03],.03,.03,WOOD);P.bar([e*.3,-.1,TD+1.0],[e*.1,3.7,TD+.06],.03,.03,WOOD);for(let k=0;k<11;k++){const y=.75+k*.42,a=bw(y)+.02;P.box(e*a-.03,e*a+.03,y-.03,y+.03,F-.06,F,0xd8c8a0,{f:'fblrtu',g:BU[(k+(e>0?1:0))%3],gk:2.4})}}
  P.box(-.5,.5,-.15,.1,TD-.1,TD+1.1,0x6a5844,{t:0x7a6650});
  // the pad on its tire, and the arm under the board that throws the puck
  P.cyl(0,0,-.05,.2,.33,.33,12,0x2f2f31,{open:1});P.cyl(0,0,.2,.205,.33,.33,12,0x2f2f31);P.box(-.09,.09,.02,.12,.2,TD+.1,IRON);
  // the hoop the bell hangs in, a board across the top
  P.box(-.55,.55,TOP+.42,TOP+.78,F-.03,F+.02,TEAL,{f:'fblrtu'});P.text(0,TOP+.52,F-.036,.036,'THE BELL',CREAM,{g:0xffe0a0,gk:.35});for(const e of[-1,1])P.bar([e*.3,TOP-.1,TD],[e*.33,TOP+.45,TD],.022,.022,TEAL);
  // where the hammer leans, with a bucket and a line of prizes
  P.cyl(-1.15,.4,-.1,.62,.2,.22,9,0x8a5f3c,{t:0x6a4a30});P.cyl(-1.15,.4,.1,.15,.225,.225,9,IRON,{open:1});P.cyl(-1.15,.4,.45,.5,.232,.232,9,IRON,{open:1});
  for(const e of[1.1,2.5])P.bar([e,-.2,TD+.5],[e,1.75,TD+.5],.025,.025,WOOD);P.bar([1.1,1.7,TD+.5],[2.5,1.7,TD+.5],.008,.008,0x4a4038);[[1,1.3],[4,1.64],[2,1.98],[5,2.3]].forEach(([k,a],i)=>PL.put(P,k,PL.COL[k][i%PL.COL[k].length],a,1.36,TD+.48,.75,Math.sin(i*3)*.3,.05));
  P.light([[0,2.6,-1.2,1.1,5],[0,4.8,-.4,.8,3.5]])}),
 pad=G.mesh(K,null,P=>{P.box(-.24,.24,0,.075,-.24,.24,0x9a6a44,{t:0xb07a50});P.cyl(0,0,.075,.082,.13,.13,10,RED)},{in:base}),
 puck=G.mesh(K,null,P=>{P.box(-.075,.075,0,.13,-.04,.0,RED,{f:'fblrtu'});P.box(-.055,.055,.04,.09,-.046,-.04,CREAM,{f:'f'})},{in:base}),
 bell=G.mesh(K,null,P=>{P.cyl(0,0,-.3,-.24,.17,.15,10,0xd0a24a,{open:1,g:0xffd070,gk:.2});P.cyl(0,0,-.24,-.05,.15,.08,10,0xd8ac54,{open:1,g:0xffd070,gk:.2});P.cyl(0,0,-.05,0,.08,.02,10,0xd8ac54)},{in:base}),
 sock=G.mesh(K,null,P=>{P.cyl(0,0,-.34,-.02,.18,.1,8,0x8a8a96,{t:0x8a8a96});P.cyl(0,0,-.12,-.06,.15,.12,8,RED,{open:1})},{in:base}),
 ham=G.mesh(K,null,P=>{P.bar([0,0,0],[HL,0,0],.017,.017,0xb08a5c,{e:1});P.bar([-.02,0,0],[.26,0,0],.021,.021,0x3a3a3e,{e:1});const n=8,r=.095;for(let i=0;i<n;i++){const u=i/n*TAU,v=(i+1)/n*TAU,p=(t,y)=>[HL+Math.cos(t)*r,y,Math.sin(t)*r];P.f4(p(v,-.15),p(u,-.15),p(u,.15),p(v,.15),i%2?0x9a6e48:0xa67a52);P.f4(p(v,.15),p(u,.15),[HL,.15,0],[HL,.15,0],0x8a6040);P.f4(p(u,-.15),p(v,-.15),[HL,-.15,0],[HL,-.15,0],0x8a6040)}for(const y of[-.12,.09])for(let i=0;i<n;i++){const u=i/n*TAU,v=(i+1)/n*TAU,p=(t,y)=>[HL+Math.cos(t)*(r+.004),y,Math.sin(t)*(r+.004)];P.f4(p(v,y),p(u,y),p(u,y+.03),p(v,y+.03),IRON)}});
 bell.position.set(0,TOP+.4,-TD+.09);sock.position.copy(bell.position);ham.rotation.order='YZX';const A=new T.Vector3(),B=new T.Vector3();let th=1.2;
 return(w,t,dt,d,v)=>{const ok=d<1e8;base.visible=ok;const op=!shut(w);ham.visible=ok&&op&&d<90;if(!ok)return;base.castShadow=d<60;pad.position.y=.2-.06*s.pad*s.pad;puck.position.set(0,Y0+s.y-.1,-TD+.035);bell.rotation.z=s.bell?Math.sin(t*26)*.13*s.bell*s.bell:0;bell.visible=op;sock.visible=!op;if(!ham.visible)return;
  const z=w.toss&&w.toss.g===game?w.toss:null,M=H.me;let f=b.f(0,1),h=0;
  if(z&&M){M.R.updateMatrixWorld(true);A.set(.03,-.27,0).applyMatrix4(M.ar[1].matrixWorld);B.set(.03,-.27,0).applyMatrix4(M.al[1].matrixWorld);ham.position.copy(A).add(B).multiplyScalar(.5);h=pose(z,CT.back(z)).h;f=w.p.f;if(z.go!==null&&z.go>=HIT*.92&&z.go<.7){const y=b.y+.2+.075+.15-ham.position.y;h=-Math.asin(clamp(-y/HL,-.95,.95))}}
  else if(s.who&&s.who!=='me'){const q=s.who,a=q.arm?q.arm[0]:1.1,S=q.look.h,c=Math.cos(q.f),n=Math.sin(q.f),R=.5*S;ham.position.set(q.x+c*Math.sin(a)*R,q.y+(1.34*S-Math.cos(a)*R),q.z+n*Math.sin(a)*R);f=q.f;const u=q.tossT;h=u<1.7?lerp(.9,2.5,lift(u)):u<1.7+HIT?lerp(2.5,-.66,(u-1.7)/HIT):lerp(-.66,.9,clamp((u-2.4)/1.2,0,1));if(u>=1.7+HIT*.9&&u<2.4)h=-Math.asin(clamp((ham.position.y-b.y-.425)/HL,-.95,.95))}
  else{const e=b.at(-1.02,.12);ham.position.set(e[0],b.y+.92,e[1]);f=b.f(-.35,.9);h=-1.12;const g=b.at(-1.15,-.12);ham.position.set(g[0],b.y+1.0,g[1]);f=b.f(0,1);h=-1.2}
  ham.rotation.set(0,-f,h)}});
/* ---------- how it sounds ---------- */
H.SOUND.thump=(g,n,v,K)=>{K.thud(g,n,62,.7*v,.3);K.thud(g,n,150,.3*v,.14);K.puff(g,n,.12,.18*v,700,'bandpass',.8)};H.SOUND.tock=(g,n,v,K)=>{K.thud(g,n,420,.14*v,.07);K.thud(g,n,980,.06*v,.05)};
H.SOUND.striker=(g,n,v,K)=>{for(const[f,k,l]of[[1046,.22,1.9],[2093*1.19,.12,1.4],[1046*2.74,.1,.9],[1046*5.4,.05,.35],[523,.08,1.6]])G.tone(K,g,n,f,k*v,l);K.thud(g,n,700,.1*v,.05)};H.SOUND.striker.far=130;H.SOUND.thump.far=50;
root.STRIKER={b,s,game,strike,power,shut,TOP,Y0,BELL,nameAt};
})(typeof window!=='undefined'?window:globalThis);
