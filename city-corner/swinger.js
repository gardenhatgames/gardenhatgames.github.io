// The swing ride: twelve chairs on long chains under a striped top. They sit down, he turns the handle, and it goes round until everybody hangs out over the grass; then it comes down by itself.
// Every chair is a real weight on a real chain: how far out it swings, and how it lags when it starts and runs on when it stops, comes from how fast it turns.
// Numbers to change first: OMX (how fast: 1 is a round in six seconds), UP and DOWN (seconds to get there and back), HOLD (how long at full speed), LOAD (how long it stands).
(function(root){
'use strict';
const W=root.WORLD,G=root.FG,H=root.HANDS;if(!G)return;const{hyp,clamp,lerp,wrap,rnd,pick,TAU,RED,CREAM,TEAL,YEL,WOOD,IRON,STEEL,CANV,mixc}=G;
const OMX=1,UP=14,DOWN=14,HOLD=38,LOAD=15,N=12,STEP=TAU/N,RA=3.75,HA=5.6,L=4.86,SH=.5,RF=8.0,DK=4.95,NC={nocam:1};
G.E.n=Math.max(G.E.n,46);
const q=G.put(-26,30,-Math.PI/2);{const F=[];for(let i=0;i<10;i++)F.push(G.gw(...q.at(Math.cos(i*.628)*DK,Math.sin(i*.628)*DK)));q.y=Math.max(...F)-.02}
const s={q,th:rnd()*TAU,om:0,al:0,st:'rest',t:3,ou:new Float32Array(N),ov:new Float32Array(N),la:new Float32Array(N),lv:new Float32Array(N),up:undefined,cov:0};
/* ---------- where a chair is: the seat, and the three ways it has turned ---------- */
const C_=[...Array(N)].map(()=>({x:0,y:0,z:0,f:0,px:0,py:0,pz:0,t:[1,0,0],u:[0,1,0],n:[0,0,1]})),LL=i=>L*(1+((i*5)%7-3)*.0025);
const chair=i=>{const o=C_[i],a=s.th+i*STEP,ca=Math.cos(a),sa=Math.sin(a),r=[q.c*ca+q.s*sa,q.s*ca-q.c*sa],f=q.f(-sa,ca),t=[Math.cos(f),Math.sin(f)],so=Math.sin(s.ou[i]),co=Math.cos(s.ou[i]),sl=Math.sin(s.la[i]),cl=Math.cos(s.la[i]),l=LL(i);
 // up along the chain
 const u=[-r[0]*so*cl+t[0]*sl,co*cl,-r[1]*so*cl+t[1]*sl],k=t[0]*u[0]+t[1]*u[2],v=[t[0]-k*u[0],-k*u[1],t[1]-k*u[2]],m=hyp(...v);for(let j=0;j<3;j++)v[j]/=m;
 o.px=q.x+r[0]*RA;o.py=q.y+HA;o.pz=q.z+r[1]*RA;o.x=o.px-u[0]*l;o.y=o.py-u[1]*l;o.z=o.pz-u[2]*l;o.f=f;o.u=u;o.t=v;o.n=[v[1]*u[2]-v[2]*u[1],v[2]*u[0]-v[0]*u[2],v[0]*u[1]-v[1]*u[0]];o.r=r;return o};
for(let i=0;i<N;i++)chair(i);
// somebody in it leans with it, all in one piece: every box they're drawn with turns about the seat
const lean=(v,A,a,b)=>{const k=v.aboard&&v.aboard.st==='in'?v.aboard.k:-1;if(k<0){v.fix=null;return}const o=C_[k],cf=Math.cos(v.f),sf=Math.sin(v.f),{t,u,n}=o;if(u[1]>.9999)return;for(let i=a*16;i<b*16;i+=16)for(const j of[0,4,8,12]){const p=j===12;const x=A[i+j]-(p?o.x:0),y=A[i+j+1]-(p?o.y:0),z=A[i+j+2]-(p?o.z:0),e=x*cf+z*sf,g=-x*sf+z*cf;A[i+j]=t[0]*e+u[0]*y+n[0]*g+(p?o.x:0);A[i+j+1]=t[1]*e+u[1]*y+n[1]*g+(p?o.y:0);A[i+j+2]=t[2]*e+u[2]*y+n[2]*g+(p?o.z:0)}};
const place=(k,v)=>{const o=C_[k];if(v){v.fix=lean;v.arm=[1.75,1.75]}return{x:o.x,y:o.y-SH*(v&&v.kid?1:1),z:o.z,f:o.f,sit:SH}};
const P=(p,d,y=0)=>{const e=q.at(p,d);return[e[0],y===null?G.gw(e[0],e[1]):q.y+y,e[1]]};
const ride=G.Ride({id:'swing',line:7,seats:N,fill:.6,place,floor:()=>q.y+.1,gate:[P(-.2,-RF-.6,null),P(0,-RF+.8,null),P(0,-5.4,-.18)],out:[P(.2,-5.4,-.18),P(.3,-RF+.8,null),P(.8,-RF-.8,null),P(3.4,-RF-2.6,null)],open:w=>!late(w),fits:v=>!v.look||v.look.h>.62,
 say:v=>{const T=root.WORDS&&root.WORDS.TALK;if(!T||!v.V)return;const d=v.kid?pick(KIDS):pick(TALKS);v.V.hello=[d[0]];v.V.now.walk=[d[1]];v.V.self=[d[2]];v.V.again=v.V.bye=[d[3]]}});
// what they say once their feet are on the grass again
const TALKS=[['Is it still going? No. That\'s me.','I\'m walking in a straight line. Tell me if I\'m not.','I sit at a desk that doesn\'t move at all.','Don\'t look at my feet.'],['My hat\'s somewhere over that way.','I felt it go, and I thought, well, there it goes.','It was my good one, but it was never that good.','If you see a hat.'],['You can hear everybody laughing behind you, and then you find out it\'s you.','I\'m getting my breath. It\'s round here.','I hadn\'t been on one since I was nine. They\'ve made them higher. No, they haven\'t.','Oh, that was nice.'],['My legs were over the fence! My actual legs!','She says I screamed. I called out.','I drive a hearse. You go slowly, in my job.','I called out.']],KIDS=[['I let go with BOTH hands. Don\'t tell.','I\'m deciding if I feel sick.','I don\'t. I thought about it and I don\'t.','I\'m going again!']];
const late=w=>!G.on(w)||w.hour%24>22.3,near=w=>hyp(w.p.x-q.x,w.p.z-q.z),me=w=>w.p.sit&&w.p.sit.chair?w.p.sit:null;
const inside=w=>{const[p,d]=q.to(w.p.x,w.p.z),r=hyp(p,d);return(r<RF-.1||r<RF+1&&d<0&&Math.abs(p)<1.3)&&w.p.y<q.y+3&&!me(w)};
// round the outside of the chairs to the one that's yours, and back the same way
const round=(k,rev)=>{const a1=wrap(s.th+k*STEP),a0=-Math.PI/2,d=wrap(a1-a0),n=Math.max(1,Math.round(Math.abs(d)/.42)),O=[];for(let i=0;i<=n;i++){const a=a0+d*i/n;O.push(P(Math.cos(a)*4.6,Math.sin(a)*4.6,.1))}return rev?O.reverse():O};
let far=true;
const setDown=k=>{ride.off(k)};{const off=ride.off;ride.off=k=>{const v=ride.seat[k];if(!v||v==='me'||!v.aboard||v.aboard.st!=='in')return;off(k);v.fix=null;v.aboard.P.splice(1,0,...round(k,1))}}
W.STEPS.push((w,dt)=>{const dn=near(w);if(dn>330){far=true;return}if(far){far=false;s.om=s.al=0;s.st='rest';s.t=rnd()*9;for(const a of[s.ou,s.ov,s.la,s.lv])a.fill(0)}
 const shut=late(w);s.up=!shut;const any=ride.seat.some(v=>v),o0=s.om;s.cov=shut&&!any&&s.st==='rest'?1:0;
 if(s.st==='rest'){s.t+=dt;s.om=0;if(!s.cov){
   if(!s.offd&&s.t>1.6){s.offd=1;for(let k=0;k<N;k++)if(ride.seat[k])setDown(k)}
   // then the next ones, one after the other
   if(!shut&&s.t>4&&(s.bt=(s.bt||0)-dt)<0&&s.t<LOAD){s.bt=.7+rnd()*.7;const v=ride.wait(w);if(v){const free=[];for(let k=0;k<N;k++)if(!ride.seat[k])free.push(k);if(free.length){const k=pick(free);ride.board(v,k);v.aboard.P.push(...round(k))}}}
   if(!any&&s.t>LOAD-3)s.t=LOAD-3;
   const busy=ride.seat.some(v=>v&&v!=='me'&&v.aboard&&v.aboard.st==='on')||(w.crowd||[]).some(v=>v.aboard&&v.aboard.r===ride&&v.aboard.st==='off'&&hyp(v.x-q.x,v.z-q.z)<RF-.2);
   if(!shut&&s.t>LOAD&&any&&!inside(w)&&!(busy&&s.t<40)&&!(s.meT&&w.t-s.meT<2.5)){s.st='up';s.t=0;s.offd=0;s.call=w.t}else if(shut&&s.offd&&any&&s.t>4)s.offd=0,s.t=1}}
 else{s.t+=dt;if(s.st==='up'){const u=clamp(s.t/UP,0,1);s.om=OMX*u*u*(3-2*u);if(s.t>=UP+HOLD||shut&&s.t>1||s.wave){s.st='down';s.t=0;s.o1=s.om;s.wave=0}}
  else{const T_=Math.max(3,DOWN*s.o1/OMX),u=clamp(s.t/T_,0,1);s.om=s.o1*(1-u)*(1-u)*(1+.6*u);if(u>=1){s.om=0;s.st='rest';s.t=0;s.offd=0}}}
 s.al=dt?(s.om-o0)/dt:0;s.th=(s.th+s.om*dt)%TAU;
 if(dn<190){const n=Math.max(1,Math.ceil(dt/.02)),h=dt/n;for(let i=0;i<N;i++){const l=LL(i),full=ride.seat[i]?1:0;for(let j=0;j<n;j++){const O=s.ou[i],B=s.la[i],r=RA+l*Math.sin(O),ge=9.8*Math.cos(O)+s.om*s.om*r*Math.sin(O);
    s.ov[i]+=(s.om*s.om*r*Math.cos(O)/l-9.8*Math.sin(O)/l-s.ov[i]*(.16+.1*full)+Math.sin(w.t*.9+i*2.3)*.003*(1+s.om*3))*h;s.lv[i]+=(s.al*r/l*Math.cos(B)+s.om*s.om*.02*Math.sin(w.t*1.7+i)-ge/l*Math.sin(B)-s.lv[i]*.3)*h;s.ou[i]+=s.ov[i]*h;s.la[i]+=s.lv[i]*h}}}
 if(dn<190||me(w))for(let i=0;i<N;i++)chair(i)});
/* ---------- you in a chair ---------- */
const still=w=>s.st==='rest'&&(s.t>1.2||!w);
const sitMe=w=>{const p=w.p,z=me(w),c=place(z.k),f0=z.f;p.x=c.x;p.z=c.z;p.y=c.y;p.vis=c.y;p.f=c.f;z.df=f0===undefined?0:wrap(c.f-f0);Object.assign(z,{x:c.x,y:c.y,z:c.z,h:SH,f:c.f});p.vx=p.vz=p.vy=p.sp=0;p.on=true};
const getOn=(w,k)=>{const p=w.p;if(ride.seat[k])return;ride.seat[k]='me';p.sit={chair:1,k,bx:q.at(0,-RF-1)[0],bz:q.at(0,-RF-1)[1]};p.car=null;s.meT=w.t;s.lv[k]+=.1;sitMe(w);H.hear('chain',p.x,p.z,1)};
const getOff=w=>{const z=me(w);if(!z)return;const p=w.p,o=C_[z.k],x=o.x+o.r[0]*.72,y=o.z+o.r[1]*.72;ride.seat[z.k]=null;s.lv[z.k]-=.08;p.sit=null;p.x=x;p.z=y;p.y=p.vis=q.y+.1;p.f=Math.atan2(o.r[1],o.r[0]);p.on=true;p.vx=p.vz=0;s.meT=0;H.hear('chain',p.x,p.z,.7)};
W.TAKES.push((w,inp)=>{const z=me(w);if(!z)return false;w.p.jh=!!inp.jump;if(!ride.seat[z.k])ride.seat[z.k]='me';sitMe(w);if(late(w)&&s.st==='rest'&&s.t>2)getOff(w);return true});
W.STEPS.push(w=>{const z=me(w);for(let k=0;k<N;k++)if(ride.seat[k]==='me'&&(!z||z.k!==k))ride.seat[k]=null});
W.FOCUS.push((w,try_)=>{const p=w.p,z=me(w);if(z){if(s.st==='rest'){if(s.t>.8)try_('small',{label:'Get off',go:getOff},p.x,p.y,p.z,1,-6)}else if(s.st==='up'&&s.t>4)try_('small',{label:'Wave to be let down',go:()=>{s.wave=1}},p.x,p.y,p.z,1,.4);return}
 if(p.sit||!s.up||s.cov||s.st!=='rest'||s.t<2||w.toss||near(w)>RF)return;for(let k=0;k<N;k++)if(!ride.seat[k]){const o=C_[k];try_('small',{label:'Sit in the chair',go:w=>getOn(w,k)},o.x,p.y,o.z,1.25,-.8)}});
H.BODY.push(w=>{const z=me(w);if(!z)return null;const u=clamp(s.om/OMX,0,1);return{f:0,y:0,tilt:0,ar:[1.55,1.55],el:[.95,.95],ax:[.05,.05],lean:.06+u*.05,th:[1.42+u*.12,1.42+u*.08],kn:[-1.3+u*.45,-1.38+u*.4],r:12,blob:0}});
// all of you turns with the chair; and on every ride your hips are on the seat
W.LIVE.push(K=>{const T=K.THREE,m=new T.Matrix4(),X=new T.Vector3(),Y=new T.Vector3(),Z=new T.Vector3();let was=0;return w=>{const M=H.me,z=w.p.sit;if(!M)return;if(z&&(z.chair||z.wheel||z.fg))M.H.position.y=(z.h+.085)/M.R.scale.y;if(z&&z.chair){const o=C_[z.k];X.set(...o.t);Y.set(...o.u);Z.set(...o.n);m.makeBasis(X,Y,Z);M.R.quaternion.setFromRotationMatrix(m);M.R.position.set(o.x-o.u[0]*SH,o.y-o.u[1]*SH,o.z-o.u[2]*SH);was=1}else if(was){was=0;M.R.rotation.set(0,-w.p.f,0)}}});
// you look where the chair's going, a little from behind, and it carries your eyes round with it
W.LIVE.push(()=>{let k=0,t0=0;const was=W.EYE;W.EYE=(cam,cs,b,w,dt)=>{if(was)was(cam,cs,b,w,dt);const z=me(w);k=clamp(k+(z?dt/1.2:-dt/.6),0,1);if(!z){t0=0;return}t0+=dt;cs.idle=0;cs.yaw+=z.df;z.df=0;if(!(cs.man>0)&&(t0<3||s.om>.05)){cs.yaw+=wrap(w.p.f-cs.yaw)*(1-Math.exp(-dt*(t0<3?2.4:.5)));cs.pitch+=(.16-cs.pitch)*(1-Math.exp(-dt*(t0<3?2:.4)))}
  const o=C_[z.k],e=k*k*(3-2*k),cp=Math.cos(cs.pitch),D=2.3,x=o.x+o.u[0]*.62,y=o.y+o.u[1]*.62,c=o.z+o.u[2]*.62,X=x-Math.cos(cs.yaw)*cp*D,Y=y+.18+Math.sin(cs.pitch)*D,Z=c-Math.sin(cs.yaw)*cp*D;cam.position.set(lerp(cam.position.x,X,e),lerp(cam.position.y,Math.max(Y,G.gw(X,Z)+.3),e),lerp(cam.position.z,Z,e));cam.lookAt(x,y+.14,c)};return null});
/* ---------- what's solid ---------- */
q.rod(0,0,.95,-1,3.2);q.rod(0,0,DK,-1.6,.1,NC);q.rod(0,0,DK+.55,-1.6,-.2,NC);
const M_=20,seg=[];for(let i=0;i<M_;i++){const a=-Math.PI/2+(i+.5)*TAU/M_,R=RF*Math.cos(Math.PI/M_),w2=RF*Math.sin(Math.PI/M_)-(0),c=Math.cos(a),n=Math.sin(a),gate=i===0||i===M_-1,o={a,c,n,R,w2,gate};seg.push(o);const mk=(off,h)=>{const e=q.at(c*R-n*off,n*R+c*off),y=G.gw(...e)-q.y,A=q.f(-n,c);return W.CITY.ob(e[0],e[1],h,.05,Math.cos(A),Math.sin(A),q.y+y-1,q.y+y+2.5,NC)};
 if(gate){const e=i?-1:1;/* the half by the opening is the gate */o.e=e;const g=.95;const off=-e*(w2-(w2*2-g)/2)*-1;G.S.push(mk(e*(w2-(w2*2-g)/2),(w2*2-g)/2));o.g=mk(-e*(w2-g/2),g/2)}else G.S.push(mk(0,w2))}
const GT=seg.filter(o=>o.gate).map(o=>o.g),SEATS=[];
G.DYN.push((x,z)=>{const d=hyp(x-q.x,z-q.z);if(d>RF+5||d<1)return null;SEATS.length=0;if(s.st!=='rest'||s.cov)SEATS.push(...GT);if(s.st==='rest')for(let k=0;k<N;k++){const o=C_[k];if(hyp(o.x-x,o.z-z)<4.5)SEATS.push({x:o.x,z:o.z,r:.2,y0:q.y+.5,y1:q.y+1.1,nocam:1})}return SEATS.length?SEATS:null});
const QL=[[-.9,-.95],[-1.7,-1.15],[-2.6,-1.3],[-3.5,-1.25],[-4.4,-1.0],[-5.2,-.6],[-6,-.1],[-6.8,.5]];for(const[a,d]of QL)G.spots.push(q.spot(a,-RF+d,0,-4,{ride}));for(const[a,d]of[[4.4,-1.6],[5.6,-.7],[-3.2,-3]])G.spots.push(q.spot(a,-RF+d,0,0,{stay:10}));
q.look(-1.25,-RF-.15,["HOLD YOUR HAT. Under it, on nails: two hats, a glove, and one small red boot.","HOLD YOUR HAT. Somebody has added, further down: HOLD YOUR TEETH."],1.1);
q.look(0,-2.2,["All the way round the middle there are little pictures, a mill, a boat, a cow. The same man painted all of them, and he couldn't do cows.","There's a mirror between the cow and the boat. You go past yourself."],1.5,.1,()=>s.st!=='rest'||s.cov);
q.look(0,-RF,["The chairs are tied up in bundles with sacking round them, and they still knock together a bit, like cups.","A chain across the gate, and no lock on it. The chain's enough."],1.4,undefined,()=>s.up);
G.lamp(q,0,-3.5,4.6,11,1.1);G.lamp(q,0,3.5,4.6,11,.9);G.pool(q,0,0,7.5,.9);
if(root.OUT){const rel=(a,d)=>G.rel(q,a,d);G.OUT(q,[{name:'Verbena Stott',hours:[13,22.6],look:{style:'tail',hair:0x4a2f22,top:0x3f6a6a,legs:0x5a4a3a,skin:0xc98f68,h:.98},at:[[...rel(2.35,-RF-.75),rel(2.0,0),{k:'handle',pose:'fghandle',stay:120}]],
 hello:["Pick a chair and pull the chain across. It clicks. If it doesn't click, it isn't across.","The outside's all outside. They're all the same chair."],again:["Hold the chains, not each other.","You've still got both shoes. That's good. Not everybody does."],
 now:{handle:["You don't push it. You let it have a bit, and then it wants a bit more.","They all go quiet at the same place, just when their feet leave. Every time. Then the noise starts.","I look at the chains. If I look at the faces I start grinning, and then they think I'm up to something."]},
 self:["My aunt had it before me. She could stop it so your own chair came round to the gate. I still can't do that.","I get dizzy on a stepladder. I've never sat in one of these in my life."],bye:["Shoes on tight!","Mind the step, it's further down than you think."]}])}
W.POSE=W.POSE||{};W.POSE.fghandle=()=>({lean:-.1,ar:[.15,1.0+(s.st==='up'?Math.min(1,s.t/UP)*.4:0)],el:[.2,.55]});
/* ---------- the look of it ---------- */
const BU=[0xffd890,0xff9a60,0xfff0d0],PC=[0x8fb6c4,0xe6cf9a,0xa9c08a,0xd9a89a];
const top=P=>{const n=24,R0=RA+.75,c=(i,r)=>[Math.cos(i/n*TAU)*r,Math.sin(i/n*TAU)*r];
 for(let i=0;i<n;i++){const[a,b]=c(i,R0),[e,f]=c(i+1,R0),co=i%2?RED:CREAM,cu=mixc(co,0x6a5a48,.4),y=HA+.75;
  // the canvas, the boards that hang round its edge, and the underneath
  P.f4([e,y,f],[a,y,b],[a*.1,y+1.5,b*.1],[e*.1,y+1.5,f*.1],co);const[a2,b2]=c(i,R0+.06),[e2,f2]=c(i+1,R0+.06);P.f4([e2,HA+.02,f2],[a2,HA+.02,b2],[a2,y+.1,b2],[e2,y+.1,f2],i%2?CREAM:TEAL,{g:0xffd9a0,gk:.12});P.f4([a2*.985,HA+.02,b2*.985],[e2*.985,HA+.02,f2*.985],[e2*.985,y+.1,f2*.985],[a2*.985,y+.1,b2*.985],0x8a7a64);
  if(i%2){const m=(k,h)=>{const u=lerp(a2,e2,k)*1.004,v=lerp(b2,f2,k)*1.004;return[u,HA+h,v]},p=PC[(i>>1)%4];P.f4(m(.84,.16),m(.16,.16),m(.16,.74),m(.84,.74),p,{g:p,gk:.15});P.f4(m(.835,.17),m(.165,.17),m(.165,.36),m(.835,.36),mixc(p,0x5a6a4a,.6),{g:0,});const w=.3+.2*((i*7)%3);P.f4(m(w+.14,.36),m(w,.36),m(w+.02,.36+.2),m(w+.12,.36+.2),[0x9a4a3a,0xf1e6cb,0x4a4038][(i>>1)%3])}
  P.f4([a,y-.02,b],[e,y-.02,f],[e*.12,y+.06,f*.12],[a*.12,y+.06,b*.12],cu);
  for(const h of[.02,.86]){const u=(a2+e2)/2*1.012,v=(b2+f2)/2*1.012;P.box(u-.05,u+.05,HA+h-.05,HA+h+.05,-v-.05,-v+.05,0xd8c8a0,{f:'fblrtu',g:BU[i%3],gk:2.6});P.box(a2*1.012-.05,a2*1.012+.05,HA+h-.05,HA+h+.05,-b2*1.012-.05,-b2*1.012+.05,0xd8c8a0,{f:'fblrtu',g:BU[(i+1)%3],gk:2.6})}}
 for(let i=0;i<N;i++){const a=i*STEP,x=Math.cos(a),z=Math.sin(a);P.bar([x*.4,HA+.28,-z*.4],[x*(RA+.5),HA+.06,-z*(RA+.5)],.05,.06,CREAM);for(let k=2;k<6;k++){const r=RA*k/6.2;P.box(x*r-.035,x*r+.035,HA+.03,HA+.1,-z*r-.035,-z*r+.035,0xd8c8a0,{f:'fblru',g:BU[k%3],gk:2.4})}P.box(x*RA-.07,x*RA+.07,HA-.06,HA+.1,-z*RA-.07,-z*RA+.07,IRON,{f:'fblru'})}
 // the drum that turns, with its pictures and its mirrors
 P.cyl(0,0,1.9,HA+.84,.72,.95,12,CREAM,{open:1});for(let i=0;i<12;i++){const a=(i+.5)/12*TAU,x=Math.cos(a),z=Math.sin(a),w2=.15,m=(k,h)=>{const r=lerp(.72,.95,(h-1.9)/(HA-1.6))*.966+.012;return[x*r-z*k*w2,h,z*r+x*k*w2]},p=i%3===2?0xb8c8cc:PC[i%4],g=0xffd9a0;P.f4(m(1,2.4),m(-1,2.4),m(-1,3.5),m(1,3.5),p,{g,gk:i%3===2?.3:.12});if(i%3<2){P.f4(m(1,2.4),m(-1,2.4),m(-1,2.75),m(1,2.75),mixc(p,0x4a5a3a,.6));P.f4(m(.4,2.75),m(-.3,2.75),m(-.1,3.1),m(.25,3.1),[0x9a4a3a,0xf6efe0][i%2])}P.f4(m(1,3.7),m(-1,3.7),m(0,4.2),m(0,4.2),i%2?RED:TEAL)}
 P.cyl(0,0,HA+2.2,HA+2.75,.05,.03,5,IRON);P.f4([0,HA+2.72,0],[.62,HA+2.6,.03],[.62,HA+2.44,.03],[0,HA+2.42,0],RED,{two:1});P.light([[0,HA-.6,-2.4,.7,5],[0,HA-.6,2.4,.7,5],[2.4,HA-.6,0,.7,5],[-2.4,HA-.6,0,.7,5]])};
const seat=P=>{const c=0xffffff,l=L;// hung from the pivot: x the way it goes, y up, d to its left
 for(const e of[-1,1]){const d=e*.25;P.bar([0,0,e*.14],[0,-l+1.15,d],.012,.012,0x9aa0a2);P.bar([0,-l+1.15,d],[.17,-l+.24,d],.011,.011,0x9aa0a2);P.bar([0,-l+1.15,d],[-.2,-l+.42,d],.011,.011,0x9aa0a2);P.bar([-.2,-l+.24,d],[.2,-l+.24,d],.02,.018,0xb8b0a0)}
 P.box(-.2,.2,-l-.035,-l,-.24,.24,c,{f:'fblrtu'});P.box(-.23,-.19,-l-.02,-l+.44,-.24,.24,c,{f:'fblrt'});P.bar([.17,-l+.2,-.25],[.17,-l+.2,.25],.009,.009,0x9aa0a2);P.bar([.19,-l,-.2],[.23,-l-.36,-.2],.012,.012,0x7a7a78);P.bar([.19,-l,.2],[.23,-l-.36,.2],.012,.012,0x7a7a78);P.box(.18,.3,-l-.38,-l-.36,-.2,.2,0x8a7050,{f:'fblrtu'})};
G.thing(q,K=>Math.min(1200,340*K.far()),K=>{const T=K.THREE,base=G.mesh(K,q,P=>{
  // the boards you walk on, in a ring, and the step
  const n=20;for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,x=t=>Math.cos(t),z=t=>Math.sin(t),w=(t,r,y)=>[x(t)*r,y,z(t)*r],co=mixc(WOOD,0xb89468,(i*.37)%1);P.f4(w(b,DK,.1),w(a,DK,.1),w(a,.8,.1),w(b,.8,.1),co);P.f4(w(b,DK,-.9),w(a,DK,-.9),w(a,DK,.1),w(b,DK,.1),i%2?0x7a6650:RED);P.f4(w(b,DK+.55,-.2),w(a,DK+.55,-.2),w(a,DK,-.2),w(b,DK,-.2),0x8a7050);P.f4(w(b,DK+.55,-1.1),w(a,DK+.55,-1.1),w(a,DK+.55,-.2),w(b,DK+.55,-.2),0x6a5844);P.f4(w(b,DK*.62,.104),w(a,DK*.62,.104),w(a,DK*.6,.104),w(b,DK*.6,.104),0x5a4a38)}
  P.cyl(0,0,0,1.92,.95,.9,12,TEAL,{t:IRON});for(let i=0;i<12;i+=2){const a=(i+.5)/12*TAU;P.box(Math.cos(a)*.9-.05,Math.cos(a)*.9+.05,.3,1.6,-Math.sin(a)*.9-.05,-Math.sin(a)*.9+.05,CREAM)}
  // the fence follows the ground
  for(const o of seg){const e=t=>[o.c*o.R-o.n*t,o.n*o.R+o.c*t],y=t=>G.gw(...q.at(...e(t)))-q.y,r=(t0,t1)=>{const A=e(t0),B=e(t1),ya=y(t0),yb=y(t1);for(const h of[.5,1.0])P.bar([A[0],ya+h,A[1]],[B[0],yb+h,B[1]],.022,.028,h>.9?RED:CREAM);P.box(A[0]-.03,A[0]+.03,ya-.3,ya+1.06,A[1]-.03,A[1]+.03,CREAM);P.box(B[0]-.03,B[0]+.03,yb-.3,yb+1.06,B[1]-.03,B[1]+.03,CREAM)};if(o.gate)o.e>0?r(-o.w2+.95,o.w2):r(-o.w2,o.w2-.95);else r(-o.w2,o.w2)}
  // the sign over the gate, the box with the handle, the board with the hats
  const yg=G.gw(...q.at(0,-RF))-q.y;for(const e of[-1.15,1.15])P.bar([e,yg-.3,-RF],[e,yg+3.0,-RF],.045,.045,TEAL);P.box(-1.5,1.5,yg+2.45,yg+3.0,-RF-.05,-RF+.05,TEAL);P.text(0,yg+2.55,-RF-.055,.07,'SWINGS',CREAM,{g:0xffe0a0,gk:.35});for(let i=0;i<10;i++)for(const y of[2.45,3.0])P.box(-1.44+i*.31,-1.38+i*.31,yg+y-.03,yg+y+.03,-RF-.1,-RF-.05,0xd8c8a0,{f:'flrtu',g:BU[i%2],gk:1.6});
  P.box(2.0,2.7,yg-.3,yg+.95,-RF-.32,-RF+.1,0x5f7a4a,{t:IRON});P.box(1.98,2.72,yg+2.0,yg+2.06,-RF-.9,-RF+.3,RED,{f:'fblrtu'});for(const a of[2.02,2.68])P.bar([a,yg-.2,-RF+.2],[a,yg+2.02,-RF+.2],.025,.025,CREAM);
  P.box(-1.85,-.7+-.45,yg+.75,yg+1.75,-RF-.1,-RF-.06,CREAM);P.text(-1.5,yg+1.55,-RF-.105,.021,'HOLD',RED);P.text(-1.5,yg+1.38,-RF-.105,.021,'YOUR HAT',RED);P.box(-1.75,-1.6,yg+1.05,yg+1.16,-RF-.2,-RF-.1,0x4a4038);P.box(-1.8,-1.55,yg+1.03,yg+1.05,-RF-.24,-RF-.1,0x4a4038);P.box(-1.42,-1.27,yg+1.05,yg+1.15,-RF-.2,-RF-.1,0xb89a5a);P.box(-1.46,-1.22,yg+1.03,yg+1.05,-RF-.24,-RF-.1,0xb89a5a);P.box(-1.6,-1.52,yg+.78,yg+.92,-RF-.18,-RF-.1,RED);
  P.light([[0,HA-1,-3,1,7],[0,HA-1,3,1,7],[3,HA-1,0,1,7],[-3,HA-1,0,1,7],[0,yg+2.9,-RF-.5,.9,5]])});
 const cr=G.mesh(K,null,top,{in:base}),ch=G.many(K,N,seat),X=new T.Vector3(),Y=new T.Vector3(),Z=new T.Vector3(),m=new T.Matrix4(),cc=new T.Color(),CC=[RED,YEL,TEAL,0xd9d0bc];for(let i=0;i<N;i++)ch.setColorAt(i,cc.setHex(CC[i%4]));ch.receiveShadow=true;
 const gate=[-1,1].map(e=>{const g=G.mesh(K,null,P=>{for(const h of[.5,1.0])P.bar([0,h,0],[-e*.9,h,0],.02,.025,h>.9?RED:CREAM);P.bar([-e*.88,.45,0],[-e*.88,1.05,0],.02,.02,CREAM);P.bar([-e*.05,.5,0],[-e*.85,1,0],.015,.015,CREAM)},{in:base});g.position.set(e*.95*Math.cos(Math.PI/M_),G.gw(...q.at(e*.95,-RF))-q.y,RF-.14);return g}),
  handle=G.mesh(K,null,P=>{P.bar([0,0,0],[0,.3,0],.018,.018,STEEL);P.box(-.03,.03,.28,.36,-.03,.03,RED)},{in:base});handle.position.set(2.35,G.gw(...q.at(2.3,-RF))-q.y+.95,RF+.1);
 const tied=G.mesh(K,q,P=>{for(let i=0;i<4;i++){const a=i*TAU/4+.4,x=Math.cos(a)*1.5,z=Math.sin(a)*1.5;P.cyl(x,z,1.7,2.9,.34,.3,8,CANV,{t:CANV});P.cyl(x,z,2.9,3.3,.3,.08,8,CANV);P.cyl(x,z,2.55,2.62,.35,.35,8,0x6a5a40,{open:1})}for(const e of[-1,1])P.bar([e*.95,G.gw(...q.at(0,-RF))-q.y+.9,-RF+.1],[0,G.gw(...q.at(0,-RF))-q.y+.7,-RF+.1],.012,.012,0x8a8a88)});let gp=0;
 return(w,t,dt,d,v)=>{const ok=d<1e8;base.visible=ok;if(!ok){ch.visible=tied.visible=false;return}base.castShadow=cr.castShadow=ch.castShadow=d<75;cr.rotation.y=s.th;gp+=((s.st==='rest'&&!s.cov?1:0)-gp)*Math.min(1,dt*3);gate.forEach((g,i)=>g.rotation.y=(i?1:-1)*gp*1.75);handle.rotation.x=(s.st==='up'?-.7:.3);
  tied.visible=!!s.cov;ch.visible=true;for(let i=0;i<N;i++){const o=C_[i];if(s.cov){const a=(i>>2)*0+Math.floor(i/3)*TAU/4+.4;Y.set(o.px-q.x-Math.cos(a)*1.5,0,o.pz-q.z);X.set(...o.t);const g=q.at(Math.cos(a)*1.5+((i%3)-1)*.2,Math.sin(a)*1.5),dx=o.px-g[0],dz=o.pz-g[1],D=hyp(dx,dz),h=Math.sqrt(Math.max(1,L*L-D*D));Y.set(dx/L,h/L,dz/L).normalize();X.addScaledVector(Y,-X.dot(Y)).normalize();Z.crossVectors(X,Y)}else{X.set(...o.t);Y.set(...o.u);Z.set(...o.n)}m.makeBasis(X,Y,Z);m.setPosition(o.px,o.py,o.pz);ch.setMatrixAt(i,m)}ch.count=N;ch.instanceMatrix.needsUpdate=true}});
/* ---------- how it sounds ---------- */
H.SOUND.chain=(g,n,v,K)=>{for(let i=0;i<6;i++)G.tone(K,g,n+i*.05+rnd()*.03,2600+rnd()*1600,.03*v*(1-i*.12),.05);K.thud(g,n+.02,150,.16*v,.12)};
let hum=null,nx=0;W.NOISE.push((w,dt,n,room,K)=>{const d=near(w),on=me(w);if(!hum){if(d>55||s.cov)return;const g=K.amp(0,K.filt('lowpass',240,.8,K.out)),o=K.ac.createOscillator();o.type='sawtooth';o.connect(g);o.start();hum={g,o}}const u=s.om/OMX;hum.g.gain.setTargetAtTime(u>0?(.02+.06*u)*Math.pow(Math.max(0,1-d/46),2):0,n,.15);hum.o.frequency.setTargetAtTime(41+u*34,n,.12);
 // the air past your ears, and the chains
 if(u>.12&&d<40&&(nx-=dt)<0){nx=on?.22:.5+rnd()*.3;H.SOUND.air(K.amp(on?u*.55:u*.35*Math.pow(1-d/42,2),K.out),n,1,K);if(rnd()<.25)G.tone(K,K.amp(.25*(1-d/42),K.out),n,2700+rnd()*900,.03,.05)}});
root.FSWING={s,ride,q,C_,getOn,getOff,late,inside,N,RF,OMX};
})(typeof window!=='undefined'?window:globalThis);
