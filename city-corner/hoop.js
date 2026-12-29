// A ball lying by every hoop in the city that you can really get to. Pick it up, bounce it, throw it: hold and let go. It goes in or it doesn't, and nobody keeps count.
// Whoever plays there goes on playing with their own. W.HOOPS: every hoop there is. w.balls: the balls lying about near you. W.BALL: how a ball moves (also used by others).
(function(root){
'use strict';
const W=root.WORLD,{F0}=W,hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,wrap=a=>{a%=Math.PI*2;return a>Math.PI?a-Math.PI*2:a<-Math.PI?a+Math.PI*2:a},rnd=Math.random;
W.LIVE=W.LIVE||[];W.NOISE=W.NOISE||[];W.STEPS=W.STEPS||[];W.FOCUS=W.FOCUS||[];
const R=.12,RIM=.23,G=9.8,heard=[],hear=(k,x,y,z,v)=>{if(heard.length<10)heard.push([k,x,y,z,v])};

/* ---------- the hoops ---------- {x,y,z: the middle of the ring, dx,dz: the way out from the board, off: how far the board is behind the middle} */
const H=(x,y,z,dx,dz,off,net=1)=>({x,y,z,dx,dz,off,net}),FIX=[];
if(W.HOOP)FIX.push(H(W.HOOP.x,W.HOOP.y,W.HOOP.z,1,0,.33));if(W.HOOP2)FIX.push(H(158,F0+3.07,25.23,0,1,.31),H(158,F0+3.07,41.08,0,-1,.3,0));
let rec=null;// the two at the community center move with their building
const court=()=>{if(rec)return rec;const q=W.PC&&W.PC.places.find(q=>q.id==='rec'),p=q&&q.parts.find(p=>p.p==='tkct');if(!p)return rec=[];const T=p.T;return rec=[[82.77,1],[96.83,-1]].map(([z,s])=>{const a=T.to(-88.6,z),b=T.to(-88.6,z+s);return H(a[0],F0+3.05+T.dy,a[1],b[0]-a[0],b[1]-a[1],.4)})};
const all=()=>[...FIX,...court(),...Object.values(W.HOOPS||{}).map(q=>q.o||(q.o=H(q[0],q[1],q[2],q[3],q[4],.225)))];

/* ---------- how a ball moves ---------- b: {x,y,z,vx,vy,vz}, y is its middle. hoops: rings it can meet */
const push=(b,nx,ny,nz,d,e,fr=.06)=>{b.x+=nx*d;b.y+=ny*d;b.z+=nz*d;const v=b.vx*nx+b.vy*ny+b.vz*nz;if(v>=0)return 0;const k=-(1+(v<-.5?e:0))*v;b.vx+=nx*k;b.vy+=ny*k;b.vz+=nz*k;b.vx*=1-fr;b.vz*=1-fr;return-v};
function solid(b,r,e){let hit=0;for(const o of root.SIM.near(b.x,b.z)){if(o.y1<b.y-r||o.y0>b.y+r)continue;const cx=clamp(b.x,o.x0,o.x1),cy=clamp(b.y,o.y0,o.y1),cz=clamp(b.z,o.z0,o.z1),dx=b.x-cx,dy=b.y-cy,dz=b.z-cz,d=hyp(dx,dy,dz);if(d>=r)continue;if(d<1e-5){const m=[[o.y1-b.y,0,1,0],[b.x-o.x0,-1,0,0],[o.x1-b.x,1,0,0],[b.z-o.z0,0,0,-1],[o.z1-b.z,0,0,1]].sort((p,q)=>p[0]-q[0])[0];hit=Math.max(hit,push(b,m[1],m[2],m[3],m[0]+r,e))}else hit=Math.max(hit,push(b,dx/d,dy/d,dz/d,r-d,e))}
 for(const L of W.LANDS)if(L.has(b.x,b.z))for(const o of L.near(b.x,b.z)){if(o.y1<b.y-r||o.y0>b.y+r)continue;const dx=b.x-o.x,dz=b.z-o.z;let nx,nz,k;if(o.r!==undefined){const d=hyp(dx,dz);if(d>=o.r+r)continue;nx=dx/(d||1);nz=dz/(d||1);k=o.r+r-d}else{const u=dx*o.c+dz*o.s,v=dz*o.c-dx*o.s;let a=u-clamp(u,-o.hx,o.hx),c=v-clamp(v,-o.hz,o.hz),d=hyp(a,c);if(d>=r)continue;if(d<1e-5){const m=[[o.hx-u,1,0],[o.hx+u,-1,0],[o.hz-v,0,1],[o.hz+v,0,-1]].sort((p,q)=>p[0]-q[0])[0];a=m[1];c=m[2];k=m[0]+r}else{a/=d;c/=d;k=r-d}nx=a*o.c-c*o.s;nz=a*o.s+c*o.c}
  const up=o.y1-(b.y-r);if(up<k&&up<r)hit=Math.max(hit,push(b,0,1,0,up,e));else hit=Math.max(hit,push(b,nx,0,nz,k,e))}return hit}
function fly(b,dt,{r=R,e=.74,hoops=[],people=[],roll=.55}={}){const n=Math.max(1,Math.ceil(dt*hyp(b.vx,b.vy,b.vz)/.05)),h=dt/n,out={};
 for(let i=0;i<n;i++){const y0=b.y;b.vy-=G*h;b.x+=b.vx*h;b.y+=b.vy*h;b.z+=b.vz*h;
  for(const q of hoops){const X=b.x-q.x,Z=b.z-q.z,Y=b.y-q.y;if(Math.abs(X)>1.4||Math.abs(Z)>1.4||Y>1.6||Y<-1)continue;const o=X*q.dx+Z*q.dz,s=Z*q.dx-X*q.dz; // out from the board, and along it
   if(o<-q.off+r&&o>-q.off-.3&&Math.abs(s)<.9+r*.5&&Y>-.24&&Y<.88+r*.5){const v=push(b,q.dx,0,q.dz,-q.off+r-o,.62,.02);if(v>.4)out.board=Math.max(out.board||0,v)}
   const d=hyp(X,Z)||1e-6,rx=X/d*RIM,rz=Z/d*RIM,ex=X-rx,ez=Z-rz,g=hyp(ex,Y,ez);if(g<r+.012&&g>1e-6){const v=push(b,ex/g,Y/g,ez/g,r+.012-g,.5,.02);if(v>.35)out.rim=Math.max(out.rim||0,v)}
   if(d<RIM-r*.35&&y0>=q.y-.1&&b.y<q.y-.1&&b.vy<0){out.through=q;if(q.net){b.vx*=.35;b.vz*=.35;b.vy*=.7}}}
  for(const a of people){const X=b.x-a.x,Z=b.z-a.z,d=hyp(X,Z);if(d<.22+r&&d>1e-4&&b.y>a.y&&b.y<a.y+1.72){const v=push(b,X/d,0,Z/d,.22+r-d,.3);if(v>.5)out.body=a}}
  const v=solid(b,r,e*.8);if(v>.5)out.wall=Math.max(out.wall||0,v);
  const f=root.SIM.floorAt(b.x,b.z,b.y-r+.24,.03).y;if(b.y-r<f&&f>-8){const v=-b.vy;b.y=f+r;if(v>0){b.vy=v>.55?v*e:0;if(v>.55)out.floor=Math.max(out.floor||0,v);const k=v>.55?.93:Math.exp(-h*roll);b.vx*=k;b.vz*=k}b.low=true}else b.low=b.y-r<f+.03}
 if(b.low&&hyp(b.vx,b.vz)<.1&&Math.abs(b.vy)<.2){b.vx=b.vz=0;b.vy=0;out.still=true}return out}
W.BALL={fly,R};

/* ---------- the balls that lie about ---------- */
const home=q=>{const x=q.x+q.dx*.35-q.dz*1.75,z=q.z+q.dz*.35+q.dx*1.75,y=root.SIM.floorAt(x,z,q.y-2.4,.05).y;return{x,z,y:(y<-8?q.y-3.05:y)+R,vx:0,vy:0,vz:0}};
const hold_=q=>.46+.05*q; // how long from how far
const by=(p,r)=>{let b=null,bd=r;for(const q of all()){if(Math.abs(q.y-3-p.y)>1.6)continue;const d=hyp(q.x-p.x,q.z-p.z);if(d<bd){bd=d;b=q}}return b};
let hint=false;
const mine=w=>w.balls&&w.balls.find(b=>b.held);
function pick(w,b){for(const k of['fruit'])if(w[k]){b.put=[k,w[k]];w[k]=null}b.held=true;b.lt=0;b.idle=0;b.vx=b.vy=b.vz=0;w.dr=0;hear('pat',b.x,b.y,b.z,.4);if(hint)return;hint=true;return'Hold Shoot, and let go at the top.'}
function leave(w,b){b.held=false;w.shot=null;if(b.put){if(!w[b.put[0]])w[b.put[0]]=b.put[1];b.put=null}}
function step(w,dt){const p=w.p,L=w.balls||(w.balls=[]);
 if((w.bc=(w.bc||0)-dt)<0){w.bc=.7;for(const q of all()){const d=hyp(q.x-p.x,q.z-p.z);if(d<46&&!L.some(b=>b.q===q))L.push(Object.assign(home(q),{q,held:false,idle:0,a:0,ax:0}))}for(let i=L.length-1;i>=0;i--)if(!L[i].held&&hyp(L[i].q.x-p.x,L[i].q.z-p.z)>60)L.splice(i,1)}
 for(const b of L){
  if(b.held){const c=Math.cos(p.f),s=Math.sin(p.f);b.lt+=dt;
   // taken along too far, onto the moped or down on a bench: it's thrown back to where it belongs
   if(p.ride||w.play||hyp(b.q.x-p.x,b.q.z-p.z)>19||Math.abs(b.q.y-3-p.y)>2.2){leave(w,b);const X=b.q.x-p.x,Z=b.q.z-p.z,d=hyp(X,Z)||1,v=Math.min(8,d*.55);Object.assign(b,{x:p.x+X/d*.5,z:p.z+Z/d*.5,y:p.y+1.3,vx:X/d*v,vz:Z/d*v,vy:3,back:14});continue}
   const k=w.shot;if(k){if(k.off===undefined){k.u+=dt;if(k.u>1.75){w.shot=null;continue}const q=k.q,want=Math.atan2(q.z-p.z,q.x-p.x);p.f+=wrap(want-p.f)*Math.min(1,dt*10);p.vx*=.86;p.vz*=.86;const u=k.u/k.i;p.land=Math.max(0,Math.sin(Math.min(1,u/.55)*Math.PI)*.55);const e=clamp((u-.3)/.7,0,1),g=e*e*(3-2*e);b.x=p.x+c*(.34-.06*g);b.z=p.z+s*(.34-.06*g);b.y=p.y+1.05+g*1.02;b.low=false}continue}
   // walking with it: it goes down and comes up again by your right hand
   if(p.sp>.5&&p.on&&!p.sit){const T=p.sp>3?.44:.58,o=w.dr;w.dr=(w.dr+dt/T)%1;const h=Math.abs(Math.sin((w.dr+.5)*Math.PI));b.x=p.x+c*.42-s*.27;b.z=p.z+s*.42+c*.27;b.y=p.y+R+.84*h;if(o<.5&&w.dr>=.5)hear('floor',b.x,b.y,b.z,3);b.a+=dt*5}
   else{w.dr=0;b.x+=(p.x+c*.33-b.x)*Math.min(1,dt*14);b.z+=(p.z+s*.33-b.z)*Math.min(1,dt*14);b.y+=(p.y+(p.sit?.82:1.03)-b.y)*Math.min(1,dt*14)}continue}
  if(b.rest)continue;b.t=(b.t||0)+dt;const people=w.people.filter(a=>Math.abs(a.x-b.x)<1&&Math.abs(a.z-b.z)<1),o=fly(b,dt,{hoops:all().filter(q=>Math.abs(q.x-b.x)<3&&Math.abs(q.z-b.z)<3),people});b.a+=hyp(b.vx,b.vz)*dt/R;if(hyp(b.vx,b.vz)>.1)b.ax=Math.atan2(b.vz,b.vx);
  if(o.rim)hear('rim',b.x,b.y,b.z,o.rim);if(o.board)hear('board',b.x,b.y,b.z,o.board);if(o.through)hear(o.through.net?'net':'air',b.x,b.y,b.z,1);if(o.floor)hear('floor',b.x,b.y,b.z,o.floor);if(o.wall)hear('pat',b.x,b.y,b.z,o.wall*.3);if(o.body)hear('pat',b.x,b.y,b.z,.7);
  if(o.still)b.rest=true;if(b.y<-6||W.wet(b.x,b.z)!==null&&b.y<W.wet(b.x,b.z))b.lost=true;
  // your own throw, coming back to you: you just catch it or scoop it up
  if(b.own&&b.t>.75&&!w.talk&&!p.ride&&!p.sit&&hyp(b.x-p.x,b.z-p.z)<.62&&b.y<p.y+1.9&&!mine(w))pick(w,b)}
 for(const b of L)if(!b.held){const d=hyp(b.x-p.x,b.z-p.z);b.idle+=dt;if(b.back)b.back=Math.max(.001,b.back-dt);if(b.back&&b.back<.01&&d>11||b.lost||b.idle>75&&d>14&&hyp(b.x-b.q.x,b.z-b.q.z)>4){Object.assign(b,home(b.q),{lost:false,rest:false,back:0,own:false,idle:0})}}}
W.STEPS.push(step);
W.FOCUS.push((w,try_)=>{const p=w.p,L=w.balls;if(!L||p.sit||w.talk)return;const b=mine(w);if(b){const q=by(p,11);if(q&&!w.shot)try_('small',{label:'Shoot',shoot:q,go:()=>{}},p.x,p.y,p.z,1,-.05);return}for(const b of L)if(Math.abs(b.y-p.y)<1&&hyp(b.vx,b.vz)<2.5)try_('small',{label:'Pick up the ball',go:w=>pick(w,b)},b.x,p.y,b.z,1.25,-.1)});
const aim=(w,q)=>{const p=w.p,b=mine(w);if(!b||w.shot||!p.on||p.sit||w.talk)return false;const d=hyp(q.x-p.x,q.z-p.z);w.shot={q,u:0,i:hold_(d)};return true};
function loose(w){const k=w.shot,b=mine(w),p=w.p;if(!k||!b||k.off!==undefined)return;if(k.u<.12){w.shot=null;return}const q=k.q,X=q.x-b.x,Z=q.z-b.z,d=hyp(X,Z)||.01,late=k.u-k.i,dist=Math.max(.15,d+.035+late*(late<0?1.05+.08*d:1.7+.16*d)+(rnd()+rnd()-1)*.11),side=(rnd()+rnd()-1)*(.045+.022*d)*(1+Math.abs(late)*7),h=q.y+.04-(b.y+.12),th=clamp(1.2-.055*d,.86,1.16),den=dist*Math.tan(th)-h,v=den>.05?Math.sqrt(G*dist*dist/(2*Math.cos(th)**2*den)):Math.min(9,3+k.u*4);
 leave(w,b);b.y+=.12;const a=Math.atan2(Z,X)+side/d;b.vx=Math.cos(a)*Math.cos(th)*v;b.vz=Math.sin(a)*Math.cos(th)*v;b.vy=Math.sin(th)*v;b.t=0;b.own=true;b.rest=false;b.idle=0;b.back=0;w.threw=w.t;if(p.on&&d>1.2){p.vy=2.3;p.on=false;p.cut=false;p.coy=0;p.peak=p.y}hear('pat',b.x,b.y,b.z,.25);k.late=late}

/* ---------- hold and let go: the button, or F ---------- */
if(root.document&&root.addEventListener){const doc=root.document,g=()=>root.GAME&&root.GAME.w,can=()=>{const w=g();if(!w||doc.body.classList.contains('atpiano'))return null;const f=root.SIM.focus(w);return f&&f.kind==='small'&&f.o.shoot?f.o.shoot:null},on=t=>{const a=doc.getElementById('act');for(let e=t;e;e=e.parentNode)if(e===a)return!a.hidden;return false};let id=null,key=false,t0=-1e4;const now=()=>typeof performance!=='undefined'?performance.now():Date.now(),stop=e=>{if(e.preventDefault)e.preventDefault();if(e.stopPropagation)e.stopPropagation()};
 root.addEventListener('pointerdown',e=>{if(id!==null||!on(e.target))return;const q=can();if(!q)return;if(aim(g(),q)){id=e.pointerId;stop(e)}},true);
 root.addEventListener('pointerup',e=>{if(id===null||e.pointerId!==id)return;id=null;t0=now();loose(g());if(on(e.target)&&e.stopPropagation)e.stopPropagation()},true);root.addEventListener('pointercancel',e=>{if(e.pointerId===id){id=null;g().shot=null}},true);
 root.addEventListener('click',e=>{if(now()-t0<500&&on(e.target))stop(e)},true);
 root.addEventListener('keydown',e=>{if(e.code!=='KeyF'&&e.code!=='Enter'||e.metaKey||e.ctrlKey||e.altKey)return;if(key){stop(e);return}const w=g();if(!w||w.talk)return;const q=can();if(q&&!e.repeat&&aim(w,q)){key=true;stop(e)}},true);
 root.addEventListener('keyup',e=>{if(key&&(e.code==='KeyF'||e.code==='Enter')){key=false;loose(g())}},true);root.addEventListener('blur',()=>{key=false;id=null;const w=g();if(w)w.shot=null})}

/* ---------- the look and the sound of it ---------- */
W.LIVE.push(K=>{const{node,part,tb}=K,m=K.mat(true),pool=[],mk=()=>{const n=node(K.scene),q=node(n);q.add(part(m,G=>{const c=0xa8492c,d=0x2f1d18;for(const[y0,y1,r0,r1]of[[-.12,-.085,.05,.085],[-.085,-.03,.085,.116],[-.03,.03,.116,.116],[.03,.085,.116,.085],[.085,.12,.085,.05]])tb(G,y0,y1,r0,r0,r1,r1,c);tb(G,-.006,.006,.119,.119,.119,.119,d);for(const a of[0,1])tb(G,-.1,.1,a?.119:.006,a?.006:.119,a?.119:.006,a?.006:.119,d)}));return{n,q}};
 const arm=W.ARM;W.ARM=(w,ar,el,B,t,go)=>{if(arm)arm(w,ar,el,B,t,go);const b=w.balls&&mine(w),since=w.t-(w.threw??-9);if(!b){if(since<.45){const k=1-since/.45;ar[0]=ar[1]=.5+2.1*k;el[0]=el[1]=.2}return}const k=w.shot;if(k){const e=clamp((k.u/k.i-.3)/.7,0,1),g=e*e*(3-2*e);ar[0]=ar[1]=.72+g*1.85;el[0]=el[1]=1.0-g*.75;return}if(w.p.sp>.5&&!w.p.sit){const h=Math.abs(Math.sin((w.dr+.5)*Math.PI));ar[1]=.45+.35*h;el[1]=.35+.75*h}else{ar[0]=ar[1]=.68;el[0]=el[1]=.92}};
 return(w,t,dt)=>{const L=w.balls||[],far=w.p.sp;let k=null;for(let i=0;i<Math.max(L.length,pool.length);i++){const b=L[i];if(!b){pool[i].n.visible=false;continue}const q=pool[i]||(pool[i]=mk());q.n.visible=true;q.n.position.set(b.x,b.y,b.z);q.n.rotation.y=-b.ax;q.q.rotation.z=-b.a;if(!k||b.held)k=b}if(k)K.litBy(m,k.x,Math.max(F0,k.y-1.2),k.z)}});
W.NOISE.push((w,dt,n,room,K)=>{while(heard.length){const[k,x,y,z,v]=heard.shift(),d=hyp(x-w.p.x,z-w.p.z);if(d>34)continue;const g=K.amp(Math.pow(1-d/36,1.6)*clamp(v/5,.12,1),K.out);
 if(k==='floor'){K.thud(g,n,150,1.1,.12);K.puff(g,n,.03,.28,720)}else if(k==='pat')K.puff(g,n,.05,.9,900);else if(k==='net'){const a=K.amp(Math.pow(1-d/36,1.6)*.8,K.out);K.puff(a,n+.02,.15,.5,3100,'bandpass',.7);K.puff(a,n+.1,.1,.22,2200,'bandpass',.8)}else if(k==='board'){K.thud(g,n,230,1.2,.1);K.puff(g,n,.05,.5,1300,'bandpass',1)}
 else if(k==='rim'){K.thud(g,n,300,.9,.08);for(const[f,a,l]of[[410,.5,.5],[873,.28,.32],[1490,.14,.2]]){const o=K.ac.createOscillator(),e=K.amp(0,g);o.frequency.value=f;e.gain.setValueAtTime(a,n);e.gain.exponentialRampToValueAtTime(.0008,n+l);o.connect(e);o.start(n);o.stop(n+l+.02)}K.puff(g,n,.03,.4,2000,'bandpass',2)}}});
root.HOOP={step,all,fly,home,pick,aim,loose,mine,hold:hold_,heard};
})(typeof window!=='undefined'?window:globalThis);
