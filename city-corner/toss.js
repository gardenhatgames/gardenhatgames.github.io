// Rings and bottles. You pick up five rings, look where you want them to go, and throw (counter.js): the farther back your arm is when you let go, the harder you throw. A ring that drops over a neck wins.
// The rings are real ones: they fly, knock on the glass, hop, and nearly always end up lying across the shoulders of four bottles. Numbers to change first: GAP (between bottles), CLOSE (how near the middle it has to come down).
(function(root){
'use strict';
const W=root.WORLD,G=root.FG,H=root.HANDS,PL=root.PLUSH;if(!G||!PL||!root.COUNTER)return;const{hyp,clamp,lerp,wrap,rnd,pick,TAU,RED,CREAM,TEAL,YEL,WOOD,IRON,CANV,mixc}=G;
const GAP=.152,NU=8,NV=7,TOP=.86,SHO=.755,TAB=.56,D0=1.36,CLOSE=.0135,HITS=.062,ROUND=5,b=G.put(-9,6.7,Math.PI,0);b.y=Math.max(G.gw(...b.at(-1.6,0)),G.gw(...b.at(1.6,0)),G.gw(...b.at(0,3)))+.03;
const A0=-(NU-1)/2*GAP,neck=(i,j)=>[A0+i*GAP,D0+j*GAP],near=w=>hyp(w.p.x-b.x,w.p.z-b.z),shut=w=>!G.on(w)||w.hour%24>22.35;
/* ---------- the rings in the air ---------- */
const rings=[];// {a,y,d, va,vy,vd, st: fly|on|lie, t, tilt, sp, who, x: who threw it}
const throwRing=(who,a,power,side)=>{const v=lerp(3.35,5.5,power)*(1+(rnd()-.5)*.02),up=.61,h=side+(rnd()-.5)*.026;if(rings.length>26)rings.splice(rings.findIndex(r=>r.st!=='fly'),1);const r={a,y:1.04,d:-.08,va:Math.sin(h)*v*Math.cos(up),vd:Math.cos(h)*v*Math.cos(up),vy:v*Math.sin(up),st:'fly',t:0,tilt:.12,spin:rnd()*6,who,n:0};rings.push(r);return r};
const stepRing=(w,r,dt)=>{r.t+=dt;if(r.st!=='fly'){return}const y0=r.y;r.vy-=9.8*dt;r.a+=r.va*dt;r.d+=r.vd*dt;r.y+=r.vy*dt;r.spin+=dt*9;const over=r.a>A0-.09&&r.a<-A0+.09&&r.d>D0-.09&&r.d<D0+(NV-1)*GAP+.09,snd=(k,v)=>H.hear(k,...b.at(r.a,r.d),v);
 if(r.vy<0&&y0>=TOP&&r.y<TOP&&over){const i=clamp(Math.round((r.a-A0)/GAP),0,NU-1),j=clamp(Math.round((r.d-D0)/GAP),0,NV-1),[na,nd]=neck(i,j),e=hyp(r.a-na,r.d-nd);
  if(e<CLOSE&&!rings.some(q=>q!==r&&q.st==='on'&&q.i===i&&q.j===j)){r.st='on';r.i=i;r.j=j;r.a=na;r.d=nd;r.y=SHO+.012;r.tilt=.05;r.t=0;snd('ringon',1);return}
  if(e<HITS&&r.n<4){r.n++;const k=1/(1+r.n*.35),u=(r.a-na)/(e||1),v=(r.d-nd)/(e||1);r.y=TOP+.001;r.vy=(.75+rnd()*.75)*k;r.va=r.va*.25+u*.42*k+(rnd()-.5)*.3;r.vd=r.vd*.3+v*.42*k+(rnd()-.5)*.3;r.tilt=.2+rnd()*.35;snd('clink',.9*k);return}}
 if(r.y<SHO+.02&&y0>=SHO+.02&&over){r.st='lie';r.t=0;r.y=SHO+.018+rnd()*.012;r.tilt=.12+rnd()*.3;snd('clink',.45);return}
 if(!over&&r.y<TAB+.02&&y0>=TAB+.02&&r.d>D0-.3&&r.d<D0+1.15&&Math.abs(r.a)<.85){r.st='lie';r.y=TAB+.012;r.tilt=.02;snd('clink',.3);return}
 if(r.d>2.85&&r.vd>0){r.vd*=-.15;snd('soft',.6)}if(r.d<.5&&r.d>-.1&&r.y<.98&&y0>=.98){r.st='lie';r.y=.985;r.tilt=0;snd('clink',.2);return}
 if(r.y<.02){r.y=.02;if(r.vy<-1){r.vy*=-.3;r.va*=.5;r.vd*=.5;snd('clink',.12)}else{r.st='lie';r.tilt=0}}};
/* ---------- whoever's at the counter ---------- */
G.want('rings',1,b);const CT=root.COUNTER,BAY=[-1.1,0,1.1];BAY.forEach((a,i)=>{if(i!==1)G.spots.push(b.spot(a,-.48,a*.6,2,{stay:24,game:'rings'}))});for(const[a,d]of[[-2.6,-1.3],[.6,-2.1],[2.4,-1.7]])G.spots.push(b.spot(a,d,0,1.5,{stay:6}));
let hand=null,big=true,clean=0;const said=(w,L)=>CT.say(w,'Waverly Pike',L);
const OT={id:'rings',n:ROUND,T:3.1,at:1.62,arm:u=>[.35,u<0?.1:u<1.5?-.75*Math.sin(u/1.5*Math.PI*.5)-.05:u<1.72?lerp(-.8,1.5,(u-1.5)/.22):lerp(1.5,.1,clamp((u-1.72)/.7,0,1))],cast:q=>{const[a]=b.to(q.x,q.z);throwRing(q,a+.2,clamp(.52+(rnd()-.5)*.62,.1,1),clamp(-a*.32+(rnd()-.5)*.3,-.5,.5)).crowd=1}};
W.STEPS.push((w,dt)=>{const d=near(w);if(d>70){if(rings.length)rings.length=0;return}if(shut(w)){if(rings.length&&rings.every(r=>r.st!=='fly'))rings.length=0}else for(const q of w.crowd||[])CT.other(w,q,OT,dt);for(const r of rings)stepRing(w,r,dt);
 for(const r of rings)if(r.st==='on'&&!r.won&&r.t>.5){r.won=1;if(r.crowd){if(!r.who.plush){r.who.plush=PL.some();r.who.wait=Math.min(r.who.wait,2.5);said(w,['There! There he goes. Take that one, it\'s been looking at you.','A winner. I was starting to think I\'d glued them.'])}}else if(r.who.me)r.who.won=(r.who.won||0)+1}
 // now and then she comes along with the stick and takes them all off again
 clean+=dt;if(clean>1&&rings.length>9&&!w.toss&&rings.every(r=>r.st!=='fly')){clean=0;const i=rings.findIndex(r=>r.t>6);if(i>=0)rings.splice(i,1)}
 // what you've won comes over the counter
 if(hand&&(hand.t-=dt)<=0){const v=hand.v;hand=null;if(v.big)big=false;PL.give(w,v)}});
// where the middle of what you see lies on the bottles, and so which way the ring goes
const aim=z=>{const k=CT.ray(z,H.cs),t=(b.y+TOP-k[1])/Math.min(-.05,k[4]),[a,d]=b.to(k[0]+k[3]*t,k[2]+k[5]*t);return clamp(Math.atan2(a-z.a-.2,Math.max(1.2,d+.08)),-.6,.6)};
const game=CT({b,bays:BAY,at:.48,n:ROUND,label:'Pick up five rings',verb:'Throw',T:2.5,let:.13,again:.75,eye:{b:.8,r:.5,u:.52,p:.36,lo:.16,hi:.58,w:.42},hold:()=>!!hand,busy:z=>z.last&&z.last.st==='fly',
 begin:(w,z)=>{for(let i=rings.length-1;i>=0;i--)if(rings[i].who&&rings[i].who.me)rings.splice(i,1);H.hear('clink',z.x,z.z,.5)},cast:(w,z)=>{z.last=throwRing(z,z.a+.2,z.pw,aim(z));H.hear('air',z.x,z.z,.5)},
 body:(z,u)=>{let a=-.12-.82*u;if(z.go!==null)a=z.go<.2?lerp(-.12-.82*z.pw,1.5,z.go/.2):lerp(1.5,-.12,clamp((z.go-.25)/.5,0,1));return{ar:[.45,a],el:[1.25,.12],lean:-.1-(z.go!==null&&z.go<.4?.12:0),turn:-.12+u*.22}},
 done:(w,z)=>{if(z.won){const v=z.won>1&&big?{k:0,c:0xc99a62,big:1}:PL.some();hand={t:1.5,v};said(w,v.big?['Two. TWO. Oh, my word. Wait there, I need the ladder.']:['Well, look at that. No, don\'t pick, they mind. This one.','I heard it go. That\'s a different sound from the others. Here.','You\'ve done that before. Mind its ear, it\'s been sewn.'])}else if(rnd()<.4)said(w,['They hop. Everyone thinks they\'ll stay, and they hop.','That third one was sitting on it. I saw it. It thought about it.','It\'s not the arm. It\'s wanting it too much.'])}});
/* ---------- the booth ---------- */
const NC={nocam:1};b.sol(-1.75,1.75,0,.34,-1,.97,NC);for(const e of[-1,1])b.sol(e*1.72-.05,e*1.72+.05,.3,3.05,-1,2.4);b.sol(-1.75,1.75,3.0,3.1,-1,2.5);b.sol(-.9,.9,1.15,2.6,-1,1.0,NC);b.sol(-2,2,-.75,3.2,2.62,2.9);
b.look(-1.2,-.4,["Fifty six bottles, all the same, in rows. Somebody has dusted the ones at the front.","A ring's as wide as your palm and the neck's as wide as a thumb. It looks like plenty of room. It looks like plenty of room every time."],.9);
b.look(1.9,-.7,["There's a bear up there the size of a boy. It has a dent in its lap from nobody sitting in it.","It's got a paper collar on, with TWO on it in red. That's all it says."],.85,undefined,()=>!big||game.dn);
b.look(0,-.6,["The front's let down and laced. You can feel a row of feet through the canvas. Soft ones.","BACK LATER. Under it, in another pen: how much later."],1.1,undefined,()=>game.up);
G.lamp(b,0,.6,2.3,7,1.25);G.pool(b,0,-1.2,4.4,.9);
if(root.OUT){const rel=(a,d)=>G.rel(b,a,d);G.OUT(b,[{name:'Waverly Pike',hours:[13,22.6],look:{style:'wild',hair:0xb8a090,top:0x7a4a6b,apron:0xe0b04a,skin:0xe3b48f},at:[[...rel(1.32,.75),rel(.4,-2),{k:'rings',stay:70}],[...rel(-1.3,.75),rel(-.4,-2),{k:'rings2',stay:50,via:[rel(0,.75)]}]],
 hello:["Five rings, and any neck you like. They're all the same neck.","Take your time. The bottles aren't going anywhere, I've asked them."],again:["Lower. Everybody throws it like they're waving to somebody.","The rabbit went. Did you see the rabbit go? A lady with a cough."],
 now:{rings:["I can tell by the feet who's going to win. No, I can't. I'd like to.","They hop, you see. Glass doesn't want anything to do with them."],rings2:["I sew them up myself, in the winter. That frog was a curtain.","If it goes on it makes a little sound going down. I'd know it in my sleep. I do."]},
 self:["I did this with my mother, and I couldn't see over the counter, so I handed up the rings. I thought the rings came out of the sky.","I did a year in an office. Nobody won anything."],bye:["Flat, like a plate!","Watch your elbow on the way out."]}])}
/* ---------- the look of it ---------- */
const bottles=P=>{const C_=[0x5f8a5a,0x6f9a68,0x8a6a3a,0x7fa8a0];for(let i=0;i<NU;i++)for(let j=0;j<NV;j++){const[a,d]=neck(i,j),c=C_[(i*5+j*3+(i*j)%2)%4],h=TAB;for(const[y0,y1,r0,r1,o]of[[h,h+.165,.041,.043,1],[h+.165,h+.205,.043,.016,1],[h+.205,TOP-.012,.015,.013,1],[TOP-.02,TOP,.018,.018,0]])P.cyl(a,d,y0,y1,r0,r1,6,y1>=TOP?mixc(c,0xffffff,.25):c,{open:o,g:c,gk:.1})}};
G.thing(b,120,K=>{const PZ=[];let i=0;for(const y of[1.42,1.9])for(let a=-1.42;a<1.5;a+=.355){const o=PL.COL[i%6];PZ.push([i%6,o[(i*3+(y>1.5?1:0))%o.length],a,y]);i++}
 const base=G.mesh(K,b,P=>{P.box(-1.78,1.78,-.4,.03,-.1,3.1,0x7a6650,{f:'fblr',t:0x8a7658});P.box(-1.75,1.75,.028,.03,.3,3.05,0x8a7658,{f:'t'});// the counter: boards, one red and one cream
  for(let k=0;k<10;k++)P.box(-1.75+k*.35,-1.4+k*.35,0,.93,0,.04,k%2?CREAM:RED,{f:'f'});P.box(-1.75,1.75,0,.93,.02,.3,0x6a5a48,{f:'blr'});P.box(-1.8,1.8,.93,.975,-.06,.36,WOOD,{f:'fblrtu',t:0xb08a60});
  for(const e of[-1,1]){for(const d of[.04,3.04])P.bar([e*1.75,-.3,d],[e*1.75,2.72,d],.045,.045,CREAM);for(let k=0;k<5;k++)P.box(e*1.72-.012,e*1.72+.012,.03,2.5,.1+k*.58,.68+k*.58,k%2?0xd9cba8:0xb8604a,{f:'lr'})}
  for(let k=0;k<12;k++)P.box(-1.75+k*3.5/12,-1.75+(k+1)*3.5/12,.03,2.62,3.03,3.06,k%2?0x3f6a6a:0x4a7878,{f:'f'});P.box(-1.75,1.75,.03,2.6,3.06,3.07,CANV,{f:'b'});
  // the roof, striped, with its edge hanging down
  const n=12;for(let k=0;k<n;k++){const a=-1.95+k*3.9/n,z=a+3.9/n,c=k%2?CREAM:RED;P.f4([a,2.68,.8],[z,2.68,.8],[z,2.98,-1.4],[a,2.98,-1.4],c);P.f4([a,2.67,.8],[a,2.97,-1.4],[z,2.97,-1.4],[z,2.67,.8],mixc(c,0x6a5a48,.35));P.f4([a,2.98,-1.4],[z,2.98,-1.4],[z,2.6,-3.25],[a,2.6,-3.25],c);P.f4([a,2.97,-1.4],[a,2.59,-3.25],[z,2.59,-3.25],[z,2.97,-1.4],mixc(c,0x6a5a48,.35));P.f4([a,2.44,.81],[z,2.44,.81],[z,2.68,.81],[a,2.68,.81],k%2?RED:CREAM,{two:1})}
  P.box(-1.2,1.2,2.72,3.2,-.86,-.8,TEAL,{f:'fblrtu'});P.text(0,2.81,-.865,.062,'RINGS',CREAM,{g:0xffe0a0,gk:.4});for(let k=0;k<9;k++)P.box(-1.14+k*.27,-1.08+k*.27,3.2,3.26,-.86,-.8,0xd8c8a0,{g:0xffd890,gk:1.6});
  // the table, and what's on the walls
  P.box(-.82,.82,TAB-.05,TAB,1.2,2.45,0x7a5a3c,{f:'fblrt',t:0x4a5f5a});for(const a of[-.75,.75])for(const d of[1.27,2.38])P.box(a-.035,a+.035,.03,TAB-.05,d-.035,d+.035,0x6a4a34);
  for(const y of[1.38,1.86])P.box(-1.66,1.66,y,y+.03,2.72,3.03,WOOD,{f:'flrtu'});for(const[k,c,a,y]of PZ){if(y>1.6&&a>.7)continue;PL.put(P,k,c,a,y-.0,2.86,.82+((a*7+y*3)%1+1)%1*.2,Math.sin(a*9)*.2,Math.sin(a*13+y)*.07)}
  P.cyl(-1.45,.17,.975,1.07,.13,.16,8,0x8a9aa0,{t:0x3a3a3a});for(let k=0;k<5;k++)P.cyl(-1.45+Math.cos(k*2)*.05,.17+Math.sin(k*2)*.05,1.07,1.082,.05,.05,8,k%2?RED:YEL);P.box(1.35,1.62,.975,1.2,.12,.14,CREAM);P.text(1.485,1.12,.118,.0125,'FIVE',RED);P.text(1.485,1.02,.118,.0125,'RINGS',RED);
  for(const a of[-1,0,1]){P.cyl(a,.7,2.3,2.42,.13,.05,7,0x5a6a5a,{t:0x5a6a5a});P.cyl(a,.7,2.24,2.31,.045,.045,6,0xe8d8b0,{g:0xffd9a0,gk:1.8})}
  P.light([[-1,2.2,.75,1.1,4.5],[0,2.2,.75,1.1,4.5],[1,2.2,.75,1.1,4.5]])}),
 glass=G.mesh(K,b,P=>{bottles(P);P.light([[-1,2.2,.75,1.2,4.5],[1,2.2,.75,1.2,4.5]])},{cast:false}),
 bear=G.mesh(K,b,P=>{PL.put(P,0,0xc99a62,1.1,1.89,2.8,2.1,-.1);P.box(.98,1.22,2.26,2.33,2.6,2.62,0xf6f0e2);P.text(1.1,2.275,2.595,.009,'TWO',RED);P.light([[1,2.2,.75,1.1,4.5]])}),
 down=G.mesh(K,b,P=>{for(let k=0;k<8;k++){const a=-1.76+k*.44;P.f4([a,.12,.1],[a+.44,.12,.1],[a+.44,2.62,.1+Math.sin(k*2.2)*.03],[a,2.62,.1+Math.sin(k*2.2-2.2)*.03],k%2?mixc(CANV,0xffffff,.06):CANV,{two:1})}for(let k=0;k<11;k++)P.bar([-1.7,.3+k*.2,.115],[-1.6,.36+k*.2,.115],.008,.008,0x5a4a38);P.box(-.42,.42,1.35,1.62,-.125,-.115,CREAM,{f:'f'});P.text(0,1.5,-.13,.02,'BACK',0x4a4038);P.text(0,1.38,-.13,.02,'LATER',0x4a4038)}),
 ring=G.many(K,40,P=>{const n=10,r=.046,h=.006;for(let i=0;i<n;i++){const u=i/n*TAU,v=(i+1)/n*TAU,p=(t,e,y)=>[Math.cos(t)*(r+e),y,Math.sin(t)*(r+e)],c=0xffffff;P.f4(p(v,h,-h),p(u,h,-h),p(u,h,h),p(v,h,h),c);P.f4(p(u,-h,-h),p(v,-h,-h),p(v,-h,h),p(u,-h,h),c,{k:.8});P.f4(p(v,h,h),p(u,h,h),p(u,-h,h),p(v,-h,h),c);P.f4(p(u,h,-h),p(v,h,-h),p(v,-h,-h),p(u,-h,-h),c,{k:.7})}},{cast:false}),X=new K.THREE.Object3D(),cc=new K.THREE.Color(),RC=[0xc9503f,0xe0a83a,0x4f8a8a,0xf1e6cb],V3=new K.THREE.Vector3();for(let i=0;i<40;i++)ring.setColorAt(i,cc.setHex(RC[i%4]));
 return(w,t,dt,d,v)=>{const nr=d<120,op=!shut(w);base.visible=nr;base.castShadow=d<55;glass.visible=nr&&d<38&&op;bear.visible=nr&&big&&op&&d<60;down.visible=nr&&!op;let n=0;if(nr&&d<30){const add=(x,y,z,tl,sp,s=1)=>{if(n>=40)return;X.position.set(x,y,z);X.rotation.set(Math.sin(sp)*tl,sp*.2,Math.cos(sp)*tl);X.scale.setScalar(s);X.updateMatrix();ring.setMatrixAt(n++,X.matrix)};for(const r of rings){const e=b.at(r.a,r.d);add(e[0],b.y+r.y,e[1],r.st==='on'&&r.t<.6?.3*(1-r.t/.6):r.tilt,r.spin)}
   // the ones in your hands
   const z=w.toss&&w.toss.g===game?w.toss:null,M=H.me;if(z&&M){M.R.updateMatrixWorld(true);if(z.left>0&&!(z.go!==null&&z.out)){V3.set(.05,-.27,0).applyMatrix4(M.ar[1].matrixWorld);add(V3.x,V3.y,V3.z,.15,1)}V3.set(.03,-.25,0).applyMatrix4(M.al[1].matrixWorld);for(let i=0;i<z.left-1;i++)add(V3.x,V3.y+i*.014,V3.z,.1,i)}}ring.count=n;ring.visible=n>0;ring.instanceMatrix.needsUpdate=true}});
H.SOUND.clink=(g,n,v,K)=>{for(const[f,k,l]of[[2650,.07,.11],[4180,.045,.08],[5900,.02,.05]])G.tone(K,g,n,f*(.94+rnd()*.12),k*v,l)};H.SOUND.ringon=(g,n,v,K)=>{for(let i=0;i<6;i++)G.tone(K,g,n+i*.045*(1+i*.12),3100-i*160,.06*v*(1-i*.13),.07);G.tone(K,g,n+.34,1500,.05*v,.4)};
root.TOSS={b,rings,game,start:(w,a)=>CT.start(game,w,a),cast:CT.cast,back:CT.back,throwRing,stepRing,aim,shut,neck,get big(){return big}};
})(typeof window!=='undefined'?window:globalThis);
