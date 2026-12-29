// Leaves somebody has raked into heaps under the trees of the park. Walk by and nothing happens. Run into one and it goes everywhere. By the time you come back another day it has been raked again.
(function(root){
'use strict';
const W=root.WORLD,{F0}=W,hyp=Math.hypot,TAU=Math.PI*2,clamp=(v,a,b)=>v<a?a:v>b?b:v,rnd=Math.random;
W.LIVE=W.LIVE||[];W.NOISE=W.NOISE||[];W.STEPS=W.STEPS||[];W.LOOKS=W.LOOKS||[];
// x, z, how wide, how high
const HEAPS=[[125.8,23.1,1.05,.52],[114.8,44.3,.9,.44],[149.8,95.7,1.15,.56],[160.7,91.5,.8,.4],[124.5,88.8,1,.5]].map(([x,z,r,h],i)=>({x,z,r,h,i,left:1,t:-1e9,L:null}));
const N=280,COL=[0xc8862e,0xb5602a,0xd9a53c,0x9c4a26,0xa8803a,0xc99a4a,0x8c6a34,0xd27a2e],heard=[];
W.LEAVES=HEAPS;W.LOOKS.push({id:'rake',x:148.7,y:F0,z:96.9,r:1.2,t:['A rake, lying in the grass by itself. Whoever it belongs to has gone for a coffee.','The teeth are bent, all of them the same way.']});
const rest=(H,l)=>{// in the heap: more of them low down and in the middle
 const a=rnd()*TAU,q=Math.sqrt(rnd()),r=H.r*q*1.06;l.x=H.x+Math.cos(a)*r;l.z=H.z+Math.sin(a)*r;l.y=F0+H.h*Math.max(0,1-q*q)*(.93+rnd()*.12)+.012;l.vx=l.vy=l.vz=0;l.a=rnd()*TAU;l.b=(rnd()-.5)*1.1;l.g=(rnd()-.5)*1.1;l.on=0;return l};
const make=H=>{H.L=[];for(let i=0;i<N;i++){const l=rest(H,{s:.055+rnd()*.05,c:COL[rnd()*COL.length|0],ph:rnd()*9});H.L.push(l)}H.left=1;H.live=0};
function kick(H,l,p,v,k){const dx=l.x-p.x,dz=l.z-p.z,d=hyp(dx,dz)||.1,f=.35+rnd()*.75,c=p.vx/(v||1),s=p.vz/(v||1);l.vx=(c*v*.55+dx/d*1.5)*f*k+(rnd()-.5)*1.3;l.vz=(s*v*.55+dz/d*1.5)*f*k+(rnd()-.5)*1.3;l.vy=(1.3+rnd()*2.7)*k;l.on=1;l.w=(rnd()-.5)*9;H.live=1}
function step(w,dt){const p=w.p,ride=p.ride,v=ride?w.moped.v:hyp(p.vx,p.vz);for(const H of HEAPS){const d=hyp(p.x-H.x,p.z-H.z);if(d>70){if(H.L&&(H.left===1||w.t-H.t>420)){H.L=null;H.left=1}continue}if(!H.L){if(d>52)continue;make(H)}
  if(d<H.r+7&&Math.abs(p.y-F0)<.7&&!p.sit){let hit=0;const fast=v>2.6,rr=ride?.85:.55;if(v>.5)for(const l of H.L){if(l.on)continue;const e=hyp(l.x-p.x,l.z-p.z);if(e>rr)continue;if(fast){kick(H,l,ride?{x:p.x,z:p.z,vx:Math.cos(p.f)*v,vz:Math.sin(p.f)*v}:p,Math.min(v,7),1);hit++}else if(l.y<F0+.25&&rnd()<dt*1.6){kick(H,l,p,v,.35);hit+=.3}}
   if(hit){if(fast&&d<H.r)H.left=Math.max(0,H.left-dt*(ride?5:3.4));H.t=w.t;if(!(w.t-(H.s||-9)<(fast?.1:.32))){H.s=w.t;heard.push([H.x,H.z,Math.min(1,hit/9),fast])}}
   // the middle of it falls in once a side is gone
   if(H.left<1&&fast&&d<H.r)for(let i=0;i<5;i++){const l=H.L[rnd()*N|0];if(!l.on&&l.y>F0+.06)kick(H,l,p,Math.min(v,5),.6)}}
  if(!H.live)continue;let live=0;const wind=.25+.2*Math.sin(w.t*.4);for(const l of H.L){if(!l.on)continue;live=1;l.vy-=3.4*dt;const k=Math.exp(-dt*1.5);l.vx=l.vx*k+wind*dt;l.vz*=k;if(l.vy<-.75)l.vy=-.75;const u=Math.sin(w.t*5.2+l.ph);l.x+=(l.vx+u*.35*(l.vy<0?1:0))*dt;l.z+=(l.vz+Math.cos(w.t*4.3+l.ph)*.3*(l.vy<0?1:0))*dt;l.y+=l.vy*dt;l.a+=l.w*dt;l.b+=l.w*.6*dt;const low=F0+.012+(hyp(l.x-H.x,l.z-H.z)<H.r?H.h*.5*H.left*Math.max(0,1-(hyp(l.x-H.x,l.z-H.z)/H.r)**2):0);if(l.y<=low&&l.vy<0){l.y=low+rnd()*.012;l.on=0;l.b=(rnd()-.5)*.5;l.g=(rnd()-.5)*.5}}H.live=live}}
W.STEPS.push(step);

/* ---------- the look of it ---------- */
W.LIVE.push(K=>{const{THREE,tb,scene}=K,m=K.mat(true);let M=null,on=[],rake=null;const o=new THREE.Object3D(),c=new THREE.Color();
 const build=()=>{const G=K.geo();tb(G,-.008,.008,.5,.3,.36,.42,0xffffff);tb(G,-.006,.01,.62,.05,.58,.02,0xffffff,{x:.06});const g=K.toGeo(K.fixWinding(G),1);M=new THREE.InstancedMesh(g,m,N*2);M.setColorAt(0,c.set(0xffffff));M.castShadow=false;M.receiveShadow=true;M.frustumCulled=false;scene.add(M);
  for(const H of HEAPS){const q=K.part(m,G=>{for(let k=0;k<3;k++)for(let i=0;i<4;i++){const a=i/4,b=(i+1)/4,R=u=>H.r*Math.sqrt(Math.max(0,1-u))*.8,e=k*TAU/6;const G0=G.p.length;tb(G,H.h*a*.84,H.h*b*.84,R(a),R(a)*.58,R(b*.9),R(b*.9)*.58,[0x9a6a30,0xa8702e,0xb57a34,0xbd863a][i]);for(let j=G0;j<G.p.length;j+=3){const x=G.p[j],z=G.p[j+2];G.p[j]=x*Math.cos(e)-z*Math.sin(e);G.p[j+2]=x*Math.sin(e)+z*Math.cos(e)}}});q.position.set(H.x,F0,H.z);q.rotation.y=H.i*1.3;scene.add(q);on.push(q)}
  rake=K.part(m,G=>{tb(G,.05,1.62,.014,.014,.012,.012,0xa9794a);tb(G,1.6,1.66,.02,.2,.02,.16,0x5a5f5e);for(let i=-3;i<4;i++)tb(G,1.65,1.8,.006,.006,.006,.006,0x5a5f5e,{z:i*.052,tz:i*.016,tx:.05})});rake.position.set(148.1,F0+.05,97.4);rake.rotation.set(0,.7,-1.5);scene.add(rake)};
 return w=>{const cam=K.cam.position,far=hyp(cam.x-133,cam.z-60)>120||K.sealed&&K.sealed();if(far){if(M){M.visible=false;for(const q of on)q.visible=false;rake.visible=false}return}if(!M)build();rake.visible=true;let n=0;const S=HEAPS.filter(H=>H.L&&hyp(cam.x-H.x,cam.z-H.z)<48).sort((a,b)=>hyp(cam.x-a.x,cam.z-a.z)-hyp(cam.x-b.x,cam.z-b.z)).slice(0,2);HEAPS.forEach((H,i)=>{on[i].visible=hyp(cam.x-H.x,cam.z-H.z)<110;const k=.12+.88*H.left;on[i].scale.set(1+.12*(1-k),k,1+.12*(1-k))});
  for(const H of S)for(const l of H.L){o.position.set(l.x,l.y,l.z);o.rotation.set(l.g,l.a,l.b);o.scale.setScalar(l.s*2);o.updateMatrix();M.setMatrixAt(n,o.matrix);M.setColorAt(n,c.set(l.c));n++}M.count=n;M.visible=n>0;if(n){M.instanceMatrix.needsUpdate=true;M.instanceColor.needsUpdate=true}K.litBy(m,w.p.x,w.p.y,w.p.z)}});
W.NOISE.push((w,dt,n,room,K)=>{while(heard.length){const[x,z,v,fast]=heard.shift(),d=hyp(x-w.p.x,z-w.p.z);if(d>20)continue;const g=K.amp((fast?.75:.3)*(.45+.55*v),K.out);for(let i=0;i<(fast?6:2);i++)K.puff(g,n+i*.028+rnd()*.03,.05+rnd()*.07,.12+rnd()*.12,1700+rnd()*3200,'bandpass',.9)}});
root.LEAVES={HEAPS,step,make};
})(typeof window!=='undefined'?window:globalThis);
