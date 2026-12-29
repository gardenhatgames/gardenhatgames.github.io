// Bowling: the two lanes at Pacheco's on Mulberry Street. Step up to one, look where you want it to go, and roll. The pins are really there: they're hit, they fall, they take others with them.
// Ten small lamps over each lane show which pins still stand, and that's all the counting there is. Whoever bowls on the first lane does it with the same ball and pins. LANES: what's going on on each.
// On a lane: s is how far from the back wall (the head pin at .95, the bowler past L), v how far to the side of the middle.
(function(root){
'use strict';
const W=root.WORLD,H=root.HANDS,I=W.INS,{hear}=H,hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,wrap=a=>{a%=Math.PI*2;return a>Math.PI?a-Math.PI*2:a<-Math.PI?a+Math.PI*2:a},soft=t=>{t=clamp(t,0,1);return t*t*(3-2*t)},rnd=Math.random;
const BR=.108,PR=.05,PH=.36,HALF=.5,TOP=.052,SPOT=[];for(let a=0;a<4;a++)for(let b=0;b<=a;b++)SPOT.push([.95-a*.17,(b-a/2)*.21]);
const LANES=[],pinsOf=()=>SPOT.map(([s,v])=>({s,v,vs:0,vv:0,th:0,om:0,d:0,down:false,gone:false,y:0}));
function find(){for(const r of(I&&I.MOVS)||[])for(const q of r.mov||[])if(q.tag==='pins'){let l=LANES.find(l=>hyp(l.x-q.P[0],l.z-q.P[2])<.1&&Math.abs(l.y-q.P[1])<.2);if(!l){l={x:q.P[0],y:q.P[1],z:q.P[2],ax:q.A[0],az:q.A[2],L:q.L,pins:pinsOf(),ball:null,st:'ready',t:0,n:0,who:null,bar:0,lift:0,wait:4+rnd()*9};LANES.push(l)}l.q=q;l.qb=(r.mov.find(o=>o.tag==='lball'&&hyp(o.P[0]-l.x-l.ax*(l.L-.5),o.P[2]-l.z-l.az*(l.L-.5))<.9))||l.qb}}
const at=(l,s,v)=>[l.x+l.ax*s-l.az*v,l.z+l.az*s+l.ax*v],to=(l,x,z)=>{const X=x-l.x,Z=z-l.z;return[X*l.ax+Z*l.az,-X*l.az+Z*l.ax]},facing=l=>Math.atan2(-l.az,-l.ax);
const say=(l,k,s,v,g)=>{const[x,z]=at(l,s,v);hear(k,x,z,g)};
/* ---------- the ball and the pins ---------- */
function roll(l,v,ang,speed,hook){l.ball={s:l.L-.05,v,vs:-Math.cos(ang)*speed,vv:Math.sin(ang)*speed,hook,a:0,y:0,g:0,rum:0,free:true};l.st='roll';l.t=0;l.hit=0;say(l,'laid',l.L-.1,v,1)}
const knock=(l,p,vs,vv,g)=>{p.vs+=vs;p.vv+=vv;const k=hyp(vs,vv);if(!p.down&&k>.3){p.down=true;p.d=Math.atan2(vv,vs);p.om=1.5+k*2.2}if(k>.3&&(l.clk||0)<9){l.clk=(l.clk||0)+1;say(l,'pin',p.s,p.v,clamp(k/3,.15,1))}if(g)l.hit++};
function play(l,dt){const n=Math.ceil(dt/.004),h=dt/n;l.clk=Math.max(0,(l.clk||0)-dt*40);for(let i=0;i<n;i++){const b=l.ball;
  if(b&&b.free){b.vv+=b.hook*h*(b.s<l.L*.6?1:.25);b.s+=b.vs*h;b.v+=b.vv*h;b.a+=hyp(b.vs,b.vv)*h/BR;b.vs*=1-h*.04;
   if(!b.g&&Math.abs(b.v)>HALF+.02){b.g=Math.sign(b.v);say(l,'gutter',b.s,b.v,1)}if(b.g){b.v+=(b.g*.635-b.v)*Math.min(1,h*14);b.vv=0;b.y+=(-.075-b.y)*Math.min(1,h*18);b.vs*=1-h*.12}
   if(b.s<.24){b.free=false;b.t=0;say(l,'back',.1,b.v,b.g?.6:1)}
   if(!b.g)for(const p of l.pins){if(p.gone||p.y>.05)continue;const ds=p.s-b.s,dv=p.v-b.v,d=hyp(ds,dv),R=BR*.92+(p.down?.03:PR);if(d>R||d<1e-4||p.th>1.2)continue;const ns=ds/d,nv=dv/d,u=(b.vs-p.vs)*ns+(b.vv-p.vv)*nv;p.s=b.s+ns*R;p.v=b.v+nv*R;if(u>0){const j=1.62*u*(.62+rnd()*.12);knock(l,p,ns*j,nv*j,1);b.vs-=ns*j*.21;b.vv-=nv*j*.21}}}
  for(const p of l.pins){if(p.gone)continue;const v=hyp(p.vs,p.vv);if(v>.001||p.down&&p.th<1.5){p.s+=p.vs*h;p.v+=p.vv*h;const f=Math.max(0,1-h*(p.th>1.2?2.6:1.1));p.vs*=f;p.vv*=f;if(p.down&&p.th<1.52){p.om+=(9+p.om*.6)*Math.sin(p.th+.12)*h*2.2;p.th=Math.min(1.52,p.th+p.om*h);if(p.th>=1.52&&p.om>2){say(l,'pin',p.s,p.v,.25);p.om=0}}
    if(p.s<.2){p.s=.2;p.vs*=-.25}if(Math.abs(p.v)>.7){p.v=Math.sign(p.v)*.7;p.vv*=-.3}
    // it falls across its neighbors
    const reach=p.down?PH*Math.sin(p.th)*.8:0,cs=Math.cos(p.d),sn=Math.sin(p.d);for(const q of l.pins){if(q===p||q.gone||q.th>1.1)continue;const ds=q.s-p.s,dv=q.v-p.v,a=clamp(ds*cs+dv*sn,0,reach),es=ds-cs*a,ev=dv-sn*a,d=hyp(es,ev),R=PR+(p.th>.2?.034:PR);if(d>R||d<1e-4)continue;const ns=es/d,nv=ev/d,ts=p.vs-Math.sin(p.d)*0+cs*p.om*a*.55,tv=p.vv+sn*p.om*a*.55,u=(ts-q.vs)*ns+(tv-q.vv)*nv;if(u>0){const j=u*(.38+rnd()*.3);knock(l,q,ns*j,nv*j,1);p.vs-=ns*j*.6;p.vv-=nv*j*.6;p.om*=.8}else{q.s+=ns*(R-d)*.2;q.v+=nv*(R-d)*.2}}}}}}
/* ---------- the machine: lifts the ones that stand, sweeps the rest, sets them down again ---------- */
function lane(w,l,dt){l.t+=dt;if(l.ball){const b=l.ball;b.rum-=dt;if(b.free&&b.rum<0){b.rum=.085;say(l,'rumble',b.s,b.v,clamp(hyp(b.vs,b.vv)/6,.2,1)*(b.g?.8:1))}}
 if(l.st==='roll'){play(l,dt);const b=l.ball;if(b&&!b.free&&(b.t+=dt)>.05)b.hid=true;if(b&&!b.free&&b.t>1.7||l.t>9){l.st='lift';l.t=0;l.n++;l.all=l.n>1||l.pins.every(p=>p.down);say(l,'machine',.6,0,1)}}
 else if(l.st==='lift'){const u=l.t;l.lift=soft(u/.7);for(const p of l.pins)if(!p.down&&!p.gone)p.y=l.lift*.62;if(u>.5)l.bar=Math.min(1,l.bar+dt*3);if(u>1.1){l.st='sweep';l.t=0}}
 else if(l.st==='sweep'){const s=l.sw=lerp(1.2,.2,soft(l.t/.9));for(const p of l.pins)if(p.down&&!p.gone&&p.s>s-.05){p.s=s-.05;p.th=1.52;if(p.s<.24)p.gone=true}if(l.t>.95){for(const p of l.pins)if(p.down)p.gone=true}if(l.t>1.1){l.st='set';l.t=0;if(l.all){l.pins=pinsOf();for(const p of l.pins)p.y=.62;l.n=0}l.sw=1.2}}
 else if(l.st==='set'){l.bar=Math.max(0,l.bar-dt*2.4);const y=.62*(1-soft((l.t-.2)/.9));for(const p of l.pins)if(!p.gone)p.y=y;l.lift=y/.62;if(l.t>1.2){l.st='back';l.t=0;l.lift=0;say(l,'pinset',.7,0,.6)}}
 else if(l.st==='back'){const b=l.ball||(l.ball={});b.free=false;b.hid=false;b.g=0;b.y=-.075;b.v=.635;b.s=lerp(.9,l.L-.42,1-(1-clamp(l.t/2.4,0,1))**1.7);b.a=-b.s/BR;if(l.t>2.5){l.st='ready';l.t=0;l.live=l.n?1:0}}}
/* ---------- you ---------- */
const AIM=.62,on=w=>w.bowl||null;
function step_up(w,l){const p=w.p;w.bowl={l,st:'aim',t:0,v:0,u:0};p.vx=p.vz=0;l.who='you';{const other=LANES.find(o=>o!==l&&hyp(o.x-l.x,o.z-l.z)<3),v=other?to(l,other.x,other.z)[1]:1;const f=facing(l),sh=H.shoulder(v>0?-1:1);let g=0;w.look=(cam,cs)=>{sh(cam,cs);const k=w.bowl;/* and after the ball a few steps, to see what it does */g+=((k&&k.out&&k.st!=='aim'&&l.st!=='back'?1:0)-g)*.06;const n=g*(cs.near+1.2);cam.position.x+=Math.cos(f)*n;cam.position.z+=Math.sin(f)*n}}if(w.fruit)w.fruit=null;const cs=H.cs;if(cs){cs.yaw=facing(l);cs.pitch=.16;cs.man=.2}l.live=1}
function leave(w){const k=w.bowl;if(!k)return;w.bowl=null;w.look=null;k.l.who=null}
W.TAKES.push((w,inp,dt,solve)=>{const p=w.p,k=on(w);if(!k)return false;const l=k.l;if(p.sit||p.ride||w.talk){leave(w);return false}k.t+=dt;const f=facing(l);let mx=inp.mx||0,mz=inp.mz||0;const m=Math.min(1,hyp(mx,mz)),out=mx*l.ax+mz*l.az,side=-mx*l.az+mz*l.ax;p.jh=!!inp.jump;
 if(k.st!=='swing'&&m>.3&&out>.75*m){k.go=(k.go||0)+dt;if(k.go>.12){leave(w);return false}}else k.go=0;
 let s=l.L+AIM,v=k.v;if(k.st==='aim'){if(m>.15)k.v=clamp(k.v+side*dt*.9,-.42,.42);const y=wrap(H.yaw()-f),lim=.13;k.ang=clamp(Math.abs(y)<1?y:0,-lim,lim);v=k.v}
 else if(k.st==='swing'){s=l.L+AIM-soft(k.t/.95)*.42;if(!k.out&&k.t>.95){k.out=1;const e=k.ang===undefined?0:k.ang;// a little of it is always luck
   const luck=(rnd()+rnd()-1)*.012;roll(l,clamp(k.v+k.hand,-.47,.47),-(e+luck),5.0+rnd()*.7,(rnd()-.35)*.12)}if(k.t>1.75){k.st='wait';k.t=0}}
 else if(k.st==='wait'){s=l.L+AIM-.42*(1-soft(k.t/1.1));if(l.st==='ready'&&l.t>.1){k.st='aim';k.t=0}}
 const[x,z]=at(l,s,v),d=hyp(x-p.x,z-p.z),q=Math.min(1,2.4*dt/(d||1));const ox=p.x,oz=p.z;p.x+=(x-p.x)*q;p.z+=(z-p.z)*q;p.vx=(p.x-ox)/dt;p.vz=(p.z-oz)/dt;p.sp=k.st==='aim'&&k.t<.8&&d>.1?Math.min(1.6,d*3):0;p.f+=wrap(f+(k.ang||0)*.9-p.f)*Math.min(1,dt*9);p.on=true;p.y=root.SIM.floorAt(p.x,p.z,p.y+.42,.12,w.solid).y;p.vis+=(p.y-p.vis)*Math.min(1,dt*14);return true});
W.FOCUS.push((w,try_)=>{const p=w.p,k=on(w);if(k){if(k.st==='aim'&&k.l.st==='ready'&&k.t>.4)try_('small',{label:'Roll it',go:()=>{k.st='swing';k.t=0;k.out=0;k.hand=.0}},p.x,p.y,p.z,1,-2);return}if(p.sit||w.play)return;
 for(const l of LANES){if(l.who||l.st!=='ready')continue;const[s,v]=to(l,p.x,p.z);if(Math.abs(p.y-l.y)>.7||s<l.L-.6||s>l.L+1.5||Math.abs(v)>.75||bowler(w,l))continue;const[x,z]=at(l,l.L+.2,0);try_('small',{label:'Bowl',go:w=>step_up(w,l)},x,p.y,z,2.2,-.7)}});
/* ---------- whoever has the first lane ---------- */
const bowler=(w,l)=>{for(const a of w.people)if(a.spot&&!a.talk&&Math.abs(a.y-l.y)<.7){const[s,v]=to(l,a.x,a.z);if(s>l.L-.3&&s<l.L+1.1&&Math.abs(v)<.7&&!a.sit)return a}return null};
const NPC={};
W.POSE=W.POSE||{};W.POSE.handbowl=(t,a)=>{const k=NPC[a.id];return k===undefined?{lean:-.02,ar:[.75,.7],el:[1.5,1.45]}:arms(k)};
const arms=u=>{// the ball back, down and through
 const b=u<.42?soft(u/.42):1-soft((u-.5)/.42),f=soft((u-.86)/.42)*(1-soft((u-1.4)/.5));return{lean:-.06-soft(u/.5)*.38+soft((u-1.1)/.6)*.36,ar:[.5+b*.5,.55*(1-soft(u/.4))-b*1.2+f*1.9],el:[.4,.05+(1-soft(u/.3))*1.3+f*.3],th:[soft(u/.7)*.55*(1-soft((u-1.2)/.5)),-soft(u/.7)*.45*(1-soft((u-1.2)/.5))],kn:[-soft(u/.7)*.7*(1-soft((u-1.2)/.5)),-soft(u/.7)*.6*(1-soft((u-1.2)/.5))]}};
W.STEPS.push((w,dt)=>{const p=w.p;if((w.lt=(w.lt||0)-dt)<0){w.lt=1;find()}for(const l of LANES){const d=hyp(l.x-p.x,l.z-p.z);if(d>30){if(l.who==='you')leave(w);if(l.st!=='ready'||l.live){l.st='ready';l.pins=pinsOf();l.ball=null;l.live=0;l.n=0;l.bar=0;l.lift=0}continue}
  if(l.st!=='ready')lane(w,l,dt);else{l.t+=dt;if(l.live&&!l.who&&l.t>25&&!bowler(w,l)){l.live=0;l.pins=pinsOf();l.ball=null;l.n=0}}
  if(l.who&&l.who!=='you'||!l.who){const a=l.who&&l.who!=='you'?l.who:bowler(w,l);if(!a||a.talk||!a.spot){if(l.who&&l.who!=='you'){delete NPC[l.who.id];l.who=null}continue}
   if(NPC[a.id]!==undefined){NPC[a.id]+=dt;if(NPC[a.id]>.95&&l.st==='ready'&&!l.th){l.th=1;const[,v]=to(l,a.x,a.z);roll(l,clamp(v,-.3,.3),-Math.atan2(clamp(v,-.3,.3),l.L)+(rnd()+rnd()-1)*.05,4.6+rnd(),(rnd()-.5)*.2)}if(NPC[a.id]>1.9){delete NPC[a.id];l.th=0}}
   else if(l.st==='ready'&&(l.wait-=dt)<0){l.wait=5+rnd()*12;NPC[a.id]=0;l.live=1;l.who=a}else if(l.st==='ready'&&l.who&&l.who!=='you')l.who=null}}});
H.BODY.push((w,t,dt)=>{const k=on(w);if(!k||w.p.sp>.3)return null;const m=k.m=Math.min(1,(k.m||0)+dt*3);const u=k.st==='swing'?k.t:k.st==='wait'?1.8+k.t:-1,g=u<0?{lean:-.02,ar:[.75,.7],el:[1.5,1.45]}:arms(u);return{f:0,y:-(g.th?Math.abs(g.th[0])*.16:0),tilt:0,r:k.st==='swing'?16:8,hard:1,ar:[g.ar[0]*m,g.ar[1]*m],el:g.el,ax:u<0?[-.22,-.2]:[.25,0],lean:g.lean,th:g.th||[0,0],kn:g.kn||[-.04,-.04]}});
/* ---------- the look of it ---------- */
W.LIVE.push(K=>{const{THREE,node,part,tb,scene}=K;let P=null,m,B=[],BAR=[],HELD=null,LAMP=[];const make=()=>{m=K.mat(true);const G=K.geo();for(const[y0,y1,r0,r1,c]of[[0,.13,.034,.052,0xf4efe2],[.13,.24,.052,.026,0xf4efe2],[.24,.258,.027,.025,0xb83f34],[.258,.285,.024,.024,0xf4efe2],[.285,.3,.024,.026,0xb83f34],[.3,.36,.028,.016,0xf4efe2]])tb(G,y0,y1,r0,r0,r1,r1,c);const g=K.toGeo(K.fixWinding(G),1);P=Array.from({length:20},()=>{const q=new THREE.Mesh(g,m);q.castShadow=false;q.visible=false;q.rotation.order='YXZ';scene.add(q);return q})};
 const ballOf=c=>part(m,G=>{const r=BR;for(const[y0,y1,a,b]of[[-1,-.7,.42,.71],[-.7,-.25,.71,.97],[-.25,.25,.97,.97],[.25,.7,.97,.71],[.7,1,.71,.42]])tb(G,y0*r,y1*r,a*r,a*r,b*r,b*r,c);tb(G,r*.93,r*1.01,.012,.012,.012,.012,0x15161a,{x:.02});tb(G,r*.93,r*1.01,.012,.012,.012,.012,0x15161a,{x:-.02,z:.02})});
 return(w,t,dt)=>{let near=LANES.filter(l=>hyp(l.x-w.p.x,l.z-w.p.z)<16&&Math.abs(l.y-w.p.y)<2);if(!near.length&&!P)return;if(!P)make();let i=0,j=0;
  for(const l of near){const live=l.live||l.st!=='ready';for(const q of[l.q,l.qb])if(q&&q.M)q.M.visible=!live;const L=LANES.indexOf(l);K.litBy(m,...(p=>[p[0],l.y,p[1]])(at(l,l.L*.5,0)));
   if(live)for(const p of l.pins){if(p.gone||i>=20)continue;const q=P[i++],[x,z]=at(l,p.s,p.v);q.visible=true;const a=Math.atan2(l.az*Math.cos(p.d)+l.ax*Math.sin(p.d),l.ax*Math.cos(p.d)-l.az*Math.sin(p.d));q.position.set(x,l.y+TOP+p.y+Math.sin(p.th)*.045,z);q.rotation.set(0,-a,-p.th)}
   // the bar that sweeps, and the lamps
   const bar=BAR[L]||(BAR[L]=(()=>{const R=node(scene);R.add(part(m,G=>tb(G,0,.16,.02,.68,.02,.68,0x2f3034)));return R})());bar.visible=l.bar>.02;if(bar.visible){const[x,z]=at(l,l.sw||1.2,0);bar.position.set(x,l.y+TOP+.02+(1-l.bar)*.7,z);bar.rotation.y=-Math.atan2(l.az,l.ax)}
   const lm=LAMP[L]||(LAMP[L]=(()=>{const R=node(scene),on=[],mk=(c,g)=>part(m,G=>tb(G,-.014,.014,.012,.016,.012,.016,c,{glow:g}),false);for(const[s,v]of SPOT){const n=node(R,0,(.95-s)*.24,v*.62);const a=mk(0xffe2a0,0xffd070),b=mk(0x4a4438,0);n.add(a);n.add(b);on.push([a,b])}return{R,on}})());lm.R.visible=true;const[x,z]=at(l,1.215,0);lm.R.position.set(x,l.y+1.09,z);lm.R.rotation.y=-Math.atan2(l.az,l.ax);l.pins.forEach((p,n)=>{const o=!p.down&&!p.gone;lm.on[n][0].visible=o;lm.on[n][1].visible=!o});
   const b=l.ball,o=B[L]||(B[L]=(()=>{const R=node(scene),q=node(R);q.add(ballOf([0x8a2f3f,0x2f4f8f,0x3f6a5a][L%3]));return{R,q}})());const held=l.who==='you'&&w.bowl&&w.bowl.st!=='wait'&&!w.bowl.out||l.who==='you'&&w.bowl&&w.bowl.st==='aim'||l.who&&l.who!=='you'&&NPC[l.who.id]!==undefined&&!l.th;o.R.visible=live&&!(b&&b.hid)&&(!!b||held)&&l.st!=='lift'&&l.st!=='sweep'&&l.st!=='set'||held;
   if(held){const me=l.who==='you',A=me?H.me:null,u=me?(w.bowl.st==='swing'?w.bowl.t:-1):NPC[l.who.id],a=me?w.p:l.who,c=Math.cos(a.f),s=Math.sin(a.f);if(A){const V=o.v||(o.v=new THREE.Vector3());A.R.updateMatrixWorld(true);V.set(.03,-.33,0).applyMatrix4(A.ar[1].matrixWorld);if(u<0){V.x=w.p.x+c*.3;V.z=w.p.z+s*.3}o.R.position.copy(V)}else{const q=arms(Math.max(0,u)),g=q.ar[1]+q.lean*.9,h=(a.q.look.h||1);o.R.position.set(a.x+c*Math.sin(g)*.55-s*.24,a.y+(1.3-Math.cos(g)*.62)*h,a.z+s*Math.sin(g)*.55+c*.24)}o.q.rotation.z=0}
   else if(b&&b.s!==undefined){const[bx,bz]=at(l,b.s,b.v);o.R.position.set(bx,l.y+TOP+BR+b.y,bz);o.R.rotation.y=-Math.atan2(l.az,l.ax);o.q.rotation.z=b.a}
   else if(live&&l.st==='ready'){const[bx,bz]=at(l,l.L-.42,.635);o.R.visible=true;o.R.position.set(bx,l.y+TOP+BR-.075,bz)}}
  for(;i<20;i++)P[i].visible=false;LANES.forEach((l,L)=>{if(!near.includes(l))for(const o of[BAR[L],LAMP[L]&&LAMP[L].R,B[L]&&B[L].R])if(o)o.visible=false})}});
const S=H.SOUND;S.laid=(g,n,v,K)=>{K.thud(g,n,120,.6,.12);K.puff(g,n,.05,.2,700)};S.rumble=(g,n,v,K)=>{K.puff(g,n,.13,.17*v,240,'lowpass',.6);K.puff(g,n,.1,.05*v,620,'bandpass',1.2)};S.gutter=(g,n,v,K)=>{K.thud(g,n,95,.5,.14);K.puff(g,n,.07,.2,420)};S.back=(g,n,v,K)=>{K.thud(g,n,70,.7*v,.2);K.puff(g,n,.12,.3*v,360)};
S.pin=(g,n,v,K)=>{const f=760+rnd()*420;K.thud(g,n+rnd()*.012,f,.55*v,.045);K.thud(g,n,f*1.9,.22*v,.03);K.puff(g,n,.025,.4*v,2300+rnd()*900,'bandpass',1.4)};S.pinset=(g,n,v,K)=>{for(let i=0;i<4;i++)S.pin(g,n+i*.02,.2*v,K)};S.machine=(g,n,v,K)=>{for(let i=0;i<18;i++)K.puff(g,n+i*.16,.17,.035,260+(i%3)*30,'bandpass',1.6)};
root.BOWL={LANES,find,roll,lane,play,pinsOf,at,to,step_up,leave,bowler,SPOT};
})(typeof window!=='undefined'?window:globalThis);
