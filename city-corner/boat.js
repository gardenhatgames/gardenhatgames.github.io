// A paper boat. Down at the very edge of the river, the lake or a pond you can fold one and set it on the water. The current takes it, past the bridges and out to the harbor if it lasts that long; paper doesn't last. Nothing keeps track of it.
// w.fold: the one in your hands. w.papers: what's afloat: {x,z,y,f,t,life,...}
(function(root){
'use strict';
const W=root.WORLD,hyp=Math.hypot,TAU=Math.PI*2,clamp=(v,a,b)=>v<a?a:v>b?b:v,wrap=a=>{a%=TAU;return a>Math.PI?a-TAU:a<-Math.PI?a+TAU:a},rnd=Math.random;
W.LIVE=W.LIVE||[];W.NOISE=W.NOISE||[];W.STEPS=W.STEPS||[];W.FOCUS=W.FOCUS||[];
const heard=[],hear=(k,x,z)=>{if(heard.length<8)heard.push([k,x,z])};
const FOLD=2.9,SET=1.0,MAX=4;
// the way the water goes there, and how fast: down the river, in the middle more than at the sides; on still water whatever the air does
function flow(w,x,z,o){const L=root.LAND,R=W.RIVER;let c=null;if(z>=-88&&z<130&&x>R.x0-.5&&x<R.x1+.5)c=[(R.x0+R.x1)/2,0,1,5.6];else if(L&&L.riverAt&&z<-86&&z>-1836&&L.riverD(x,z)<6.6){const a=L.riverAt(z-2),b=L.riverAt(z+2),m=L.riverAt(z);if(a!==null&&b!==null&&m!==null){const n=hyp(b-a,4);c=[m,(b-a)/n,4/n,5.8]}}
 if(c){const off=clamp((x-c[0])*c[2]/c[3],-1,1),v=.2+.5*(1-off*off);o.x=c[1]*v-c[2]*off*.035;o.z=c[2]*v+c[1]*off*.035;return'river'}
 const b=L&&L.SL&&L.SL.near(x,z);if(b&&b.d<b.l.w+.4&&b.l.P[b.i+1]){const A=b.l.P[b.i],B=b.l.P[b.i+1],s=A[2]>=B[2]?1:-1,n=hyp(B[0]-A[0],B[1]-A[1])||1,v=.35+Math.min(.5,Math.abs(A[2]-B[2])/n*3);o.x=(B[0]-A[0])/n*v*s+(A[0]+(B[0]-A[0])*b.t-x)*.3;o.z=(B[1]-A[1])/n*v*s+(A[1]+(B[1]-A[1])*b.t-z)*.3;return'stream'}
 const a=1.1+Math.sin(w.t*.011)*.7,v=.13+.05*Math.sin(w.t*.17+x*.1);o.x=Math.cos(a)*v;o.z=Math.sin(a)*v;return'still'}
// water, the creeks near the river too (W.wet leaves those out)
const wet=(x,z)=>{const v=W.wet(x,z);if(v!==null)return v;const L=root.LAND,s=L&&L.SL&&x<330&&x>30&&z<-88&&z>-1840&&L.SL.near(x,z);return s&&s.d<s.l.w+.4?s.y:null};
const clear=(x,z,y)=>{const S=root.SIM;for(const[a,b]of[[0,0],[.16,0],[-.16,0],[0,.16],[0,-.16]]){const v=wet(x+a,z+b);if(v===null||Math.abs(v-y)>.14||S.floorAt(x+a,z+b,y+.3,.02).y>y-.03)return false}return!S.near(x,z).some(b=>b.y1>y+.02&&b.y0<y+.2&&x>b.x0-.16&&x<b.x1+.16&&z>b.z0-.16&&z<b.z1+.16)};
// the nearest water you could reach down to from here
function edge(w){const p=w.p;for(const d of[0,.4,-.4,.8,-.8]){const f=p.f+d,c=Math.cos(f),s=Math.sin(f);for(let r=.35;r<1.45;r+=.15){const x=p.x+c*r,z=p.z+s*r,y=wet(x,z);if(y===null||y<p.y-1.05||y>p.y+.1)continue;const X=x+c*.22,Z=z+s*.22;if(clear(X,Z,y)&&clear(X+c*.9,Z+s*.9,y))return{x:X,z:Z,y,f}}}return null}
const free=w=>{const k=w.fold;if(k&&k.put&&!w.fruit)w.fruit=k.put;w.fold=null};
function launch(w,e){const L=w.papers||(w.papers=[]);if(L.length>=MAX)L.shift();const q={x:e.x,z:e.z,y:e.y,f:e.f+.5,vx:Math.cos(e.f)*.45,vz:Math.sin(e.f)*.45,t:0,life:70+Math.pow(rnd(),1.4)*330,ph:rnd()*9,still:0,end:0,c:rnd()};L.push(q);w.boated=w.t;hear('set',q.x,q.z);return q}
const o={x:0,z:0};
function sail(w,q,dt){q.t+=dt;if(w.sky&&w.sky.r>.1)q.life-=dt*2.5*w.sky.r;if(q.end){q.end+=dt;q.x+=q.vx*dt*.4;q.z+=q.vz*dt*.4;return q.end<9}
 if(q.t>q.life){q.end=1e-3;return true}
 flow(w,q.x,q.z,o);o.x+=Math.sin(q.t*.31+q.ph)*.05;o.z+=Math.cos(q.t*.23+q.ph)*.03;const k=1-Math.exp(-dt*(q.held>0?.3:1.1));q.vx+=(o.x-q.vx)*k;q.vz+=(o.z-q.vz)*k;
 if(q.held>0){q.held-=dt;q.vx*=.9;q.vz*=.9}
 const x=q.x+q.vx*dt,z=q.z+q.vz*dt;if(clear(x,z,q.y)){q.x=x;q.z=z;q.y=wet(x,z);q.stuck=0}else{// against the wall or a stone: it turns along it, or stays a while
  q.stuck=(q.stuck||0)+dt;let ok=false;for(const d of[.5,-.5,1,-1,1.5,-1.5,2.2,-2.2,3.1]){const a=Math.atan2(o.z,o.x)+d,v=hyp(o.x,o.z)*.6,X=q.x+Math.cos(a)*(v*dt+.02),Z=q.z+Math.sin(a)*(v*dt+.02);if(clear(X,Z,q.y)){q.x=X;q.z=Z;q.y=wet(X,Z);q.vx=Math.cos(a)*v;q.vz=Math.sin(a)*v;ok=true;break}}if(!ok&&q.stuck>1||!(q.held>0)&&rnd()<dt*.12)q.held=3+rnd()*9}
 const v=hyp(q.vx,q.vz);if(v>.04)q.f+=wrap(Math.atan2(q.vz,q.vx)+Math.sin(q.t*.4+q.ph)*.5-q.f)*Math.min(1,dt*.5);return true}
function step(w,dt){const k=w.fold,p=w.p;if(k){const b=k.t;k.t+=dt;if(p.ride||w.talk||p.sit||w.play||!p.on||p.want>.2||w.skim)free(w);else{p.f+=wrap(k.e.f-p.f)*Math.min(1,dt*7);p.vx*=.8;p.vz*=.8;for(const s of[.2,.75,1.35,1.95,2.45])if(b<s&&k.t>=s)hear('fold',p.x,p.z);if(k.t>FOLD)p.land=Math.max(p.land||0,Math.sin(clamp((k.t-FOLD)/SET,0,1)*Math.PI)*1.1);const T=FOLD+SET*.5;if(b<T&&k.t>=T){launch(w,k.e);k.gone=1}if(k.t>FOLD+SET)free(w)}}
 const L=w.papers;if(L)for(let i=L.length-1;i>=0;i--)if(!sail(w,L[i],dt))L.splice(i,1)}
W.STEPS.push(step);
W.FOCUS.push((w,try_)=>{const p=w.p;if(w.fold||w.skim||p.sit||p.ride||p.car||!p.on||w.talk||w.play||w.shot||p.sp>.2||w.t-(w.boated??-99)<40||root.HOOP&&w.balls&&root.HOOP.mine(w)||w.stray&&w.stray.have||w.sky&&w.sky.r>.25)return;
 const s=w.edge_;if(!s||hyp(s[0]-p.x,s[1]-p.z)>.2||s[4]!==Math.round(p.f*4))w.edge_=[p.x,p.z,w.t,W.room(p.x,p.y+.1,p.z)?null:edge(w),Math.round(p.f*4)];const e=w.edge_[3];if(e&&w.t-w.edge_[2]>.3)try_('small',{label:'Fold a paper boat',go:w=>{w.fold={t:0,e,put:w.fruit||null};w.fruit=null}},e.x,p.y,e.z,1.6,.5)});

/* ---------- the look of it ---------- */
W.LIVE.push(K=>{const{THREE,node,part}=K,m=K.mat(true),pool=[];
 const tri=(G,L,c)=>{const n=new THREE.Color(c);for(const[a,b,d]of L)for(const s of[0,1]){const P=s?[a,d,b]:[a,b,d],u=P[1].map((v,i)=>v-P[0][i]),v=P[2].map((q,i)=>q-P[0][i]),N=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...N)||1,i=G.p.length/3;for(const q of P){G.p.push(...q);G.n.push(N[0]/l,N[1]/l,N[2]/l);G.c.push(n.r,n.g,n.b);G.g.push(0,0,0)}G.q.push(i,i+1,i+2)}};
 // the one everybody knows: two sides that meet at both ends, and the peak in the middle
 const ship=G=>{const A=[.215,.135,0],B=[-.215,.135,0],a=[.105,-.01,0],b=[-.105,-.01,0],l=[0,.095,-.075],r=[0,.095,.075];tri(G,[[A,a,l],[a,b,l],[b,B,l]],0xfffdf6);tri(G,[[A,r,a],[a,r,b],[b,r,B]],0xf3efe4);tri(G,[[[.082,.03,0],[0,.215,0],[-.082,.03,0]]],0xffffff)};
 const made=()=>{const n=node(K.scene),b=part(m,ship,false);n.add(b);n.b=b;return n};
 let H=null;const hands=B=>{H=node(B.T);H.L=[part(B.m,G=>tri(G,[[[0,-.1,-.13],[0,-.1,.13],[0,.1,.13]],[[0,-.1,-.13],[0,.1,.13],[0,.1,-.13]]],0xf6f2e6),false),part(B.m,G=>tri(G,[[[0,-.07,-.13],[0,-.07,.13],[0,.07,.13]],[[0,-.07,-.13],[0,.07,.13],[0,.07,-.13]]],0xefeadc),false),part(B.m,G=>tri(G,[[[0,-.06,-.12],[0,-.06,.12],[0,.09,0]]],0xf4efe2),false),part(B.m,ship,false)];for(const q of H.L)H.add(q);H.L[3].rotation.y=1.57;H.position.set(.4,.28,0)};
 const arm=W.ARM;W.ARM=(w,ar,el,B,t,...more)=>{const v=arm&&arm(w,ar,el,B,t,...more),k=w.fold;if(!k){if(H)H.visible=false;return v}if(!H)hands(B);H.visible=!k.gone;const u=k.t,i=u<.8?0:u<1.4?1:u<2.35?2:3;H.L.forEach((q,j)=>q.visible=j===i);const f=Math.sin(u*5.2)*.09;H.rotation.set(0,Math.sin(u*2.1)*.12,i<3?-.5:-.15);
  if(u<FOLD){ar[0]=.62+f;ar[1]=.62-f;el[0]=1.12-f;el[1]=1.12+f;H.position.set(.4,.26,0)}else{const s=Math.sin(clamp((u-FOLD)/SET,0,1)*Math.PI);ar[1]=.62+s*.35;ar[0]=.62-s*.5;el[1]=1.12-s*.85;el[0]=1.12-s*.8;H.position.set(.4+s*.14,.26-s*.4,0)}return v};
 return w=>{const L=w.papers||[],c=K.cam.position;let n=0,near=null,nd=1e9;for(const q of L){const d=hyp(q.x-c.x,q.z-c.z);if(d>70||K.sealed&&K.sealed())continue;const s=pool[n]||(pool[n]=made());n++;s.visible=true;const wet=clamp(q.t/q.life,0,1),e=clamp(q.end/8,0,1),b=Math.sin(q.t*2.1+q.ph);s.position.set(q.x,q.y+.004+b*.006-wet*wet*.03-e*.1,q.z);s.rotation.y=-q.f;s.rotation.x=b*.05+wet*wet*.12+e*1.1;s.rotation.z=Math.sin(q.t*1.6+q.ph)*.04-e*.25;s.scale.set(1.35,1.35*(1-e*.55),1.35*(1+e*.8));if(d<nd){nd=d;near=q}}
  for(let i=n;i<pool.length;i++)pool[i].visible=false;if(near)K.litBy(m,near.x,near.y,near.z)}});
/* ---------- the sound of it ---------- */
W.NOISE.push((w,dt,n,room,K)=>{while(heard.length){const[k,x,z]=heard.shift(),d=hyp(x-w.p.x,z-w.p.z);if(d>20)continue;const g=K.amp(.6*(1-d/20),K.out);if(k==='fold'){for(let i=0;i<4;i++)K.puff(g,n+i*.045+rnd()*.03,.03+rnd()*.03,.07+rnd()*.06,3200+rnd()*2600,'bandpass',1.4)}else{K.puff(g,n,.1,.1,1300,'bandpass',.9);K.thud(g,n+.05,420,.1,.05)}}});
root.PAPER={edge,flow,launch,sail,clear};
})(typeof window!=='undefined'?window:globalThis);
