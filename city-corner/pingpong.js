// Ping pong in the hall of the community center, in the hour between the cards and the dancing (about five to half past six). Whoever's at the table plays; stand at an end and it's your turn, and whoever was there steps aside and watches.
// Move to where the ball comes and hit it. Where you lean is where it goes. A small card by the net keeps the score, to eleven.
// At the table: a is along it (the net is 0), b across, h up from the floor. e: which end, -1 or 1.
(function(root){
'use strict';
const W=root.WORLD,H=root.HANDS,{hear}=H,hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,wrap=a=>{a%=Math.PI*2;return a>Math.PI?a-Math.PI*2:a<-Math.PI?a+Math.PI*2:a},rnd=Math.random;
const X=-90.8,Z=74.9,L=1.4,B=.8,TOP=.785,NET=.93,G=9.8,END=2.02,SPOT={'-1':'tkpp1','1':'tkpp2'},SPOTS_={tkpp1:1,tkpp2:1};
const S={T:null,ax:0,az:0,x:0,z:0,y:0,ball:null,st:'off',t:0,srv:-1,n:0,sc:{'-1':0,'1':0},e:{'-1':{b:0,sw:9,v:0,to:0},'1':{b:0,sw:9,v:0,to:0}},trail:[]};
const table=()=>{if(S.T)return S.T;const q=W.PC&&W.PC.places.find(q=>q.id==='rec'),p=q&&q.parts.find(p=>p.p==='tkc');if(!p)return null;const T=S.T=p.T,o=T.to(X,Z),q1=T.to(X+1,Z);S.x=o[0];S.z=o[1];S.ax=q1[0]-o[0];S.az=q1[1]-o[1];S.y=.15+T.dy;return T};
const out=()=>W.TKHALL&&S.w&&W.TKHALL(S.w.hour)===4,at=(a,b)=>[S.x+S.ax*a-S.az*b,S.z+S.az*a+S.ax*b],to=(x,z)=>{const u=x-S.x,v=z-S.z;return[u*S.ax+v*S.az,-u*S.az+v*S.ax]},yaw=e=>Math.atan2(-S.az*e,-S.ax*e),say=(k,a,b,v)=>{const[x,z]=at(a,b);hear(k,x,z,v)};
const who=(w,e)=>w.pong&&w.pong.e===e?'you':w.people.find(a=>a.spot===SPOT[e])||null;
/* ---------- the ball ---------- */
// from where it is so that it lands at (a, b) after T seconds; if that would be the net, a little higher
function shoot(a,b,T,h=TOP){const k=S.ball;for(let i=0;i<9;i++){k.va=(a-k.a)/T;k.vb=(b-k.b)/T;k.vh=(h-k.h)/T+G*T/2;const u=-k.a/(k.va||1e-6);if(u<=0||u>=T||k.low||k.h+k.vh*u-G*u*u/2>NET+.035)break;T+=.03}k.sp=1}
const fly=(k,h)=>{const pa=k.a;k.vh-=G*h;k.a+=k.va*h;k.b+=k.vb*h;k.h+=k.vh*h;if(pa*k.a<0&&k.h<NET-.01&&k.h>TOP-.03&&Math.abs(k.b)<B+.1){k.a=pa;k.va*=-.12;k.vb*=.3;say('pnet',0,k.b,1);return'net'}
 if(k.vh<0&&k.h<TOP&&k.h>TOP-.09&&Math.abs(k.a)<L&&Math.abs(k.b)<B){k.h=TOP;k.vh*=-.86;k.va*=.86;k.vb*=.9;say('ptop',k.a,k.b,clamp(-0+Math.abs(k.vh)/3,.25,1));return'top'}
 if(k.vh<0&&k.h<.02){k.h=.02;k.vh*=-.72;k.va*=.8;k.vb*=.8;if(k.vh>.25)say('pfloor',k.a,k.b,clamp(k.vh/3,.1,1));else k.vh=0;return'floor'}return null};
const point=e=>{if(S.st!=='play')return;S.st='dead';S.t=0;S.sc[e]++;S.n++;S.dirty=1;const m=Math.max(S.sc[-1],S.sc[1]);S.over=m>=11&&Math.abs(S.sc[-1]-S.sc[1])>1;if(S.sc[-1]+S.sc[1]<20?S.n%2===0:1)S.srv=-S.srv};
function step(w,dt){const k=S.ball,n=Math.ceil(dt/.004),h=dt/n;for(let i=0;i<n;i++){const r=fly(k,h);if(S.st!=='play')continue;const sd=Math.sign(k.a)||1;
  if(r==='top'){if(k.srv===1&&sd===k.by){k.srv=2;const c=k.aim;shoot(-k.by*c[0],c[1],c[2]);k.on=0}else if(sd===k.by)return point(-k.by);else if(++k.on>1)return point(k.by)}
  else if(r==='floor')return point(k.on===1?k.by:-k.by);else if(r==='net')k.netted=1;
  if(Math.abs(k.a)>5||Math.abs(k.b)>4)return point(k.on===1?k.by:-k.by)}}
/* where it will be when it gets to the end where e stands */
const meet=(k,e)=>{if(k.va*e<=0)return null;let a=k.a,b=k.b,h=k.h,va=k.va,vb=k.vb,vh=k.vh,t=0;while(t<1.6){t+=.012;vh-=G*.012;a+=va*.012;b+=vb*.012;h+=vh*.012;if(vh<0&&h<TOP&&Math.abs(a)<L&&Math.abs(b)<B){h=TOP;vh*=-.86;va*=.86;vb*=.9}if(a*e>END-.32)return{b,h,t}}return null};
const serve=(e,aim)=>{const p=S.e[e];p.sw=0;S.ball={a:e*(END-.42),b:p.b+.22*-e,h:1.05,va:0,vb:0,vh:0,by:e,on:0,srv:1,aim};S.st='play';S.t=0;shoot(e*.85,p.b*.6,.26);say('pbat',e*L,p.b,.6)};
const hit=(e,a,b,T,low)=>{const k=S.ball;k.by=e;k.on=0;k.srv=0;k.low=low;S.e[e].sw=Math.min(S.e[e].sw,.09);say('pbat',k.a,k.b,clamp(.75-T,.2,.6)*1.6);shoot(-e*a,b,T)};
/* ---------- whoever isn't you ---------- */
function other(w,e,a,dt){const p=S.e[e],k=S.ball;if(!p.k){p.k=1;p.b=0}p.sw+=dt;let go=0;
 if(S.st==='play'&&k.by!==e){const m=meet(k,e);if(m){if(p.miss===undefined){const hard=clamp((Math.abs(m.b-p.b)-.5)*.35,0,.35)+(k.srv?0:clamp(hyp(k.va)-4.4,0,3)*.07);p.miss=rnd()<.07+hard;p.off=(rnd()-.5)*.22}go=m.b+e*.2+p.off;const pa=END-.32;
   if(k.on===1&&k.a*e>pa-.08){if(!p.did){p.did=1;if(Math.abs(k.b-p.b-(-e*.2))<.62&&!p.miss){const wild=rnd()<.07;hit(e,wild?1.62+rnd()*.3:.55+rnd()*.65,clamp((rnd()+rnd()-1)*.66,-.68,.68),.43+rnd()*.16,rnd()<.05)}else p.sw=0}}
   else if(k.on===1&&m.t<.12&&p.sw>.4)p.sw=0}}else{p.miss=undefined;p.did=0}
 const v=clamp((go-p.b)*5,-2.3,2.3);p.v+=(v-p.v)*Math.min(1,dt*9);p.b=clamp(p.b+p.v*dt,-1.25,1.25);const[x,z]=at(e*END,p.b);a.x=x;a.z=z;a.f=yaw(e)+clamp(p.v*-.0,-.3,.3);a.sp=Math.abs(p.v)>.25?Math.abs(p.v)*.55:0;a.wait=Math.max(a.wait||0,4);ST[a.id]=p;
 if(S.st==='wait'&&S.srv===e&&S.t>S.pause)serve(e,[.6+rnd()*.6,(rnd()-.5)*1.1,.42+rnd()*.12])}
const ST={},HOLD=new Map(); // who's been asked to step aside, and how far they've got
W.POSE.tkbat=(t,a)=>{const p=ST[a.id],h=HOLD.get(a.id);if(h||!p)return{lean:-.02,ar:[.1,.12],el:[.25,.3]};const s=p.sw,u=s<.09?s/.09*.6:s<.42?.6*(1-(s-.09)/.33):0,r=s<.42?1:0;return{lean:-.16-u*.1,ry:.22-u*.8,ar:[.5,.75+u*1.0+r*.1],el:[1.0,1.15-u*.7],kn:[-.2,-.2],th:[.12,.12]}};
{const had=W.INHAND;W.INHAND=(a,Bd,part,tb)=>{if(a.spot==='tkpp1'||a.spot==='tkpp2'){if(!Bd.bat2){Bd.bat2=bat(part,Bd.m,a.spot==='tkpp1'?0xb5432f:0x35506b);Bd.ar[1].add(Bd.bat2)}Bd.bat2.visible=true;return}if(Bd.bat2)Bd.bat2.visible=false;if(had)had(a,Bd,part,tb)}}
const bat=(part,m,c)=>{const q=part(m,G=>{const tb=H.tb;tb(G,-.07,.03,.013,.012,.013,.012,0xa97b4c);tb(G,.03,.06,.03,.009,.066,.009,c);tb(G,.06,.13,.066,.009,.078,.009,c);tb(G,.13,.185,.078,.009,.045,.009,c)},false);q.position.set(.03,-.29,0);q.rotation.z=-1.35;return q};
/* ---------- every moment ---------- */
W.STEPS.push((w,dt)=>{S.w=w;if(!table())return;const p=w.p,near=hyp(p.x-S.x,p.z-S.z)<26&&Math.abs(p.y-S.y)<3,me=w.pong;if(!near||!out()){if(me)leave(w);if(S.st!=='off'){S.st='off';S.ball=null;HOLD.clear();for(const k in ST)delete ST[k]}return}
 const A=who(w,-1),C=who(w,1);for(const e of[-1,1]){const a=w.people.find(a=>a.spot===SPOT[e]);if(!a)continue;const h=HOLD.get(a.id),want=me&&me.e===e?1:0;if(want||h){const q=h||{u:0};HOLD.set(a.id,q);q.u=clamp(q.u+(want?dt:-dt)*.9,0,1);const u=q.u*q.u*(3-2*q.u),[x,z]=at(e*(END-.1*u),S.e[e].b*(1-u)*(want?0:1)+u*1.75*e);const ox=a.x,oz=a.z;a.x=x;a.z=z;a.sp=Math.min(1.4,hyp(x-ox,z-oz)/(dt||1));a.wait=Math.max(a.wait||0,4);a.f=Math.atan2(S.z-z,S.x-x);if(!want&&q.u<=0){HOLD.delete(a.id);S.e[e].b=0}}}
 // nobody stands in the table
 for(const a of w.people)if(a.spot&&!SPOTS_[a.spot]&&Math.abs(a.x-S.x)<2&&Math.abs(a.z-S.z)<2&&Math.abs(a.y-S.y)<1){const[u,v]=to(a.x,a.z);if(Math.abs(u)<L+.3&&Math.abs(v)<B+.3){const[x,z]=at(u,(v<0?-1:1)*(B+1.35));a.x=x;a.z=z}}
 S.t+=dt;const ready=A&&C&&![A,C].some(a=>a!=='you'&&(a.talk||HOLD.get(a.id)&&!(me)));
 if(S.st==='off'){S.st='wait';S.t=0;S.pause=1.2;S.ball=null}
 if(S.st==='play'||S.st==='dead'){step(w,dt);if(S.st==='play'&&S.t>30)point(1)}
 if(S.st==='dead'&&S.t>(S.over?3.4:1.5)){if(S.over){S.sc[-1]=S.sc[1]=0;S.n=0;S.over=0;S.dirty=1}S.st='wait';S.t=0;S.pause=.9+rnd()*.8;S.ball=null}
 if(S.st==='wait'&&!ready)S.t=Math.min(S.t,.2);
 for(const[e,a]of[[-1,A],[1,C]])if(a&&a!=='you'){if(a.talk||HOLD.get(a.id))continue;other(w,e,a,dt)}
 if(S.st==='wait'&&A&&C){const e=S.srv,q=S.e[e];S.ball={a:e*(END-.38),b:q.b+.24*e,h:1.12+Math.abs(Math.sin(S.t*2.2))*.0,va:0,vb:0,vh:0,held:1}}});
/* ---------- you ---------- */
function leave(w){if(!w.pong)return;w.pong=null;w.look=null}
function join(w,e){const p=w.p;w.pong={e,b:clamp(to(p.x,p.z)[1],-.9,.9),v:0,t:0,m:0};S.e[e].b=w.pong.b;S.e[e].sw=9;p.vx=p.vz=0;if(w.fruit)w.fruit=null;S.st='wait';S.t=0;S.pause=1.3;S.ball=null;S.sc[-1]=S.sc[1]=0;S.n=0;S.dirty=1;S.srv=e;const cs=H.cs;if(cs){cs.yaw=yaw(e);cs.pitch=.33;cs.man=.2}
 const sh=H.shoulder(.75);w.look=(cam,c)=>{sh(cam,c);cam.position.y+=.62*Math.min(1,c.near/2.2)}}
W.TAKES.push((w,inp,dt)=>{const k=w.pong;if(!k)return false;const p=w.p,e=k.e,q=S.e[e];if(p.sit||p.ride||w.talk){leave(w);return false}k.t+=dt;q.sw+=dt;const f=yaw(e),mx=inp.mx||0,mz=inp.mz||0,m=Math.min(1,hyp(mx,mz)),fw=mx*Math.cos(f)+mz*Math.sin(f),side=-mx*S.az+mz*S.ax;p.jh=!!inp.jump;
 if(fw<-.72*m&&m>.4){k.go=(k.go||0)+dt;if(k.go>.3){leave(w);return false}}else k.go=0;
 let v=Math.abs(side)>.18?side*2.5:0;const b=S.ball;k.side=side;k.fw=fw;
 // a step toward the ball comes by itself, if you're not going anywhere else
 if(!v&&S.st==='play'&&b.by!==e){const M=meet(b,e);if(M)v=clamp((M.b+e*.2-k.b)*4,-1.15,1.15)}
 k.v+=(v-k.v)*Math.min(1,dt*11);k.b=clamp(k.b+k.v*dt,-1.35,1.35);q.b=k.b;
 // a swing waits a moment for the ball
 if(k.sw!==undefined){k.sw+=dt;if(S.st==='play'&&b.by!==e&&b.on===1&&b.a*e>1.12&&b.a*e<2.3&&b.h>.45&&b.h<1.9&&Math.abs(b.b-(k.b-e*.2))<.68){const late=clamp((b.a*e-1.7)/.55,-1,1),fast=clamp(fw,0,1),ty=clamp(side*.62+(b.b-k.b+e*.2)*.35+late*.12*e+(rnd()-.5)*.16,-1,1);hit(e,.62+rnd()*.3+fast*.42,ty,.55-fast*.17+rnd()*.03,b.h<TOP+.02&&fast>.5);k.sw=undefined}else if(k.sw>.26)k.sw=undefined}
 const[x,z]=at(e*END,k.b),ox=p.x,oz=p.z,g=Math.min(1,dt*(k.t<.5?7:30));p.x+=(x-p.x)*g;p.z+=(z-p.z)*g;p.vx=(p.x-ox)/dt;p.vz=(p.z-oz)/dt;p.sp=Math.abs(k.v)>.3?Math.min(1.4,Math.abs(k.v)*.6):0;p.f+=wrap(f-p.f)*Math.min(1,dt*12);p.on=true;p.y=root.SIM.floorAt(p.x,p.z,p.y+.42,.12,w.solid).y;p.vis+=(p.y-p.vis)*Math.min(1,dt*14);if(H.cs)H.cs.man=Math.max(H.cs.man,.2);return true});
W.FOCUS.push((w,try_)=>{const p=w.p,k=w.pong;if(k){if(S.st==='wait'&&S.srv===k.e&&S.t>.5)try_('small',{label:'Serve',go:()=>serve(k.e,[.75+rnd()*.35,clamp((k.side||0)*.6+(rnd()-.5)*.3,-.7,.7),.46])},p.x,p.y,p.z,1,-3);else if(S.st==='play'&&S.t>.2||S.st==='wait')try_('small',{label:'Hit it',go:()=>{k.sw=0;S.e[k.e].sw=0}},p.x,p.y,p.z,1,-3);return}
 if(!S.T||S.st==='off'||p.sit||w.play||Math.abs(p.y-S.y)>1)return;const[a,b]=to(p.x,p.z);// behind them you talk to them; at the corner of the table you're next
 for(const e of[-1,1])if(who(w,-e)){if(!who(w,e)){if(hyp(a-e*END,b)<1.25){const[x,z]=at(e*END,b*.6);try_('small',{label:'Play',go:w=>join(w,e)},x,p.y,z,1.6,-.5)}}else if(a*e>.5&&a*e<2.3&&Math.abs(b)>.75&&Math.abs(b)<1.75)try_('small',{label:'Take a turn',go:w=>join(w,e)},p.x,p.y,p.z,1,-1)}});
H.BODY.push((w,t,dt)=>{const k=w.pong;if(!k)return null;const s=S.e[k.e].sw,u=s<.08?s/.08:s<.42?1-(s-.08)/.34:0,m=k.m=Math.min(1,(k.m||0)+dt*4);return{f:.18-u*.7*m,y:-.05,tilt:0,r:20,hard:1,ar:[.5*m,(.72+u*.85)*m],el:[1.0,1.15-u*.75],ax:[.1,.1],lean:-.16-u*.08,th:[.14,.14],kn:[-.24,-.24]}});
/* ---------- the look of it ---------- */
const SEG=[0x77,0x24,0x5d,0x6d,0x2e,0x6b,0x7b,0x25,0x7f,0x6f];
W.LIVE.push(K=>{const{part,tb,scene,node}=K;H.tb=tb;let ball=null,m,mine=null,card=null,cardM=null;const digits=(G,n,ox,s,c)=>{const g=SEG[n];/* bits: top, left up, right up, middle, left down, right down, bottom */for(const[i,x,y,w,h]of[[0,0,.05,.045,.012],[1,-.025,.026,.012,.045],[2,.025,.026,.012,.045],[3,0,0,.045,.012],[4,-.025,-.026,.012,.045],[5,.025,-.026,.012,.045],[6,0,-.05,.045,.012]])if(g>>i&1)tb(G,y-h/2,y+h/2,w/2,.002,w/2,.002,c,{x:ox+x*s,z:.013*s})};
 const redo=()=>{if(cardM){card.remove(cardM);cardM.geometry.dispose()}cardM=part(m,G=>{const side=(n,x,s,c)=>{if(n>9)digits(G,1,x-.035*s,s,c);digits(G,n%10,x+(n>9?.035*s:0),s,c)};for(const s of[1,-1]){side(S.sc[-1],-.1,s,0xb5432f);side(S.sc[1],.1,s,0x35506b)}for(const x of[-.1,.1])tb(G,-.085,.085,.085,.01,.085,.01,0xf6f0e2,{x});tb(G,-.75-.0,-.085,.012,.012,.012,.012,0x4a4f55);tb(G,-.77,-.75,.12,.12,.12,.12,0x4a4f55)},false);card.add(cardM);S.dirty=0};
 return(w,t)=>{const on=S.st!=='off'&&S.T&&hyp(w.p.x-S.x,w.p.z-S.z)<24;if(!ball){if(!on)return;m=K.mat(true);ball=part(m,G=>{const r=.027;for(const[y0,y1,a,b]of[[-1,-.4,.5,.95],[-.4,.4,.95,.95],[.4,1,.95,.5]])tb(G,y0*r,y1*r,a*r,a*r,b*r,b*r,0xfaf6ea,{glow:0})},false);scene.add(ball);card=node(scene);S.dirty=1}
  K.litBy(m,S.x,S.y,S.z);const k=S.ball;ball.visible=on&&!!k;card.visible=on;if(on){if(S.dirty)redo();const[cx,cz]=at(0,B+.42);card.position.set(cx,S.y+.78,cz);card.rotation.y=Math.atan2(-S.az,S.ax)+Math.PI/2}
  const me=w.pong;if(me&&!mine&&H.me){mine=bat(part,H.me.m,0x3f7f5a);H.me.ar[1].add(mine)}if(mine)mine.visible=!!me;
  if(ball.visible){if(k.held&&me&&S.srv===me.e&&H.me){const V=ball.V||(ball.V=new K.THREE.Vector3());H.me.R.updateMatrixWorld(true);V.set(.02,-.34,0).applyMatrix4(H.me.ar[0]?H.me.al[1].matrixWorld:H.me.ar[1].matrixWorld);ball.position.copy(V)}else{const[x,z]=at(k.a,k.b);ball.position.set(x,S.y+k.h+.021,z)}}}});
const Q=H.SOUND;Q.pbat=(g,n,v,K)=>{K.thud(g,n,1180+rnd()*90,.4*v,.03);K.puff(g,n,.012,.28*v,2600)};Q.ptop=(g,n,v,K)=>{K.thud(g,n,1520+rnd()*60,.42*v,.035);K.thud(g,n,760,.12*v,.03)};Q.pfloor=(g,n,v,K)=>{K.thud(g,n,1050,.3*v,.03)};Q.pnet=(g,n,v,K)=>{K.puff(g,n,.05,.14*v,900)};
root.PINGPONG={S,table,at,to,join,leave,serve,who,meet,END,SPOT};
})(typeof window!=='undefined'?window:globalThis);
