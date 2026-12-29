// What the things you do with your whole body share: one place that sets how you are drawn while you do them, a few rings and drops on water, and their sounds.
// W.TAKES: (w, inp, dt, solve) => true while something else than walking moves you (asked at the top of you() in sim.js). HANDS.BODY: (w,t,dt,B) => how you're held, or null.
(function(root){
'use strict';
const W=root.WORLD,hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v;for(const k of['LIVE','NOISE','STEPS','FOCUS','TAKES'])W[k]=W[k]||[];
const H=root.HANDS={BODY:[],heard:[],cs:null,yaw:()=>H.cs?H.cs.yaw:0};
const hear=H.hear=(k,x,z,v=1)=>{if(H.heard.length<14)H.heard.push([k,x,z,v])};
// rings and drops: [x, y, z, when, how big]
const rings=[],drops=[];H.ring=(w,x,y,z,g=1)=>{if(rings.length>9)rings.shift();rings.push([x,y,z,w.t,g])};H.spray=(w,x,y,z,g=1,n=5)=>{for(let i=0;i<n&&drops.length<26;i++){const a=Math.random()*6.283,v=(.4+Math.random())*g;drops.push([x,y,z,w.t,Math.cos(a)*v,(1.3+Math.random()*1.4)*Math.sqrt(g),Math.sin(a)*v])}};
let B=null;const S={u:0,last:null,o:{f:0,y:0,tilt:0}};
/* how you're held: {f,y: where your feet would be, ahead of where you are and above it. tilt: + leans the whole of you back. ar,el,th,kn: arms, elbows, thighs, knees. ax,lx: arms and legs out to the side. head: how far it's lifted. r: how quickly} */
W.LIVE.push(K=>{const arm=W.ARM;W.ARM=(w,ar,el,b,t,go,th,kn,y)=>{B=H.me=b;return arm?arm(w,ar,el,b,t,go,th,kn,y):undefined};
 const{THREE,scene,part,tb}=K,ringM=[],dropM=[],m=K.mat(true);let geo=null;
 return(w,t,dt)=>{H.cs=K.camera();const p=w.p;let q=null;if(B)for(const f of H.BODY)if(q=f(w,t,dt,B))break;
  if(B&&(q||S.u>0)){const o=S.o;if(q){if(S.u===0){o.f=o.y=o.tilt=0}S.u=1;S.last=q}else S.u=Math.max(0,S.u-dt*3.2);
   const e=1-Math.exp(-dt*(q?q.r||9:9)),to=q||{f:0,y:0,tilt:0};for(const k of['f','y','tilt'])o[k]+=((to[k]||0)-o[k])*e;const c=Math.cos(p.f),s=Math.sin(p.f);
   if(S.u===0){o.f=o.y=o.tilt=0}B.R.position.set(p.x+c*o.f,p.vis+o.y,p.z+s*o.f);B.R.rotation.z=o.tilt;
   const ez=(R,k,v)=>{R[k]+=(v-R[k])*e};for(const[i,sd,L,A]of[[0,-1,B.l,B.al],[1,1,B.r,B.ar]]){ez(A[0].rotation,'x',sd*(.035+(q&&q.ax?q.ax[i]:0)));ez(L[0].rotation,'x',sd*(q&&q.lx?q.lx[i]:0));if(q){if(q.ar)q.hard?A[0].rotation.z=q.ar[i]:ez(A[0].rotation,'z',q.ar[i]);if(q.el)ez(A[1].rotation,'z',q.el[i]);if(q.th)ez(L[0].rotation,'z',q.th[i]);if(q.kn)ez(L[1].rotation,'z',q.kn[i])}}
   if(!q)for(const A of[B.al,B.ar]){const R=A[0].rotation;while(R.z>Math.PI)R.z-=Math.PI*2;while(R.z<-Math.PI)R.z+=Math.PI*2}
   if(q){ez(B.H.position,'y',.86);if(q.head!==undefined)B.K.rotation.z=q.head;if(q.turn!==undefined)ez(B.T.rotation,'y',q.turn);if(q.lean!==undefined){B.lean=q.lean;ez(B.T.rotation,'z',q.lean)}if(q.blob===0)B.blob.visible=false;else if(q.blob)B.blob.position.set(...q.blob)}
   if(S.u===0){B.R.rotation.z=0;for(const L of[B.l,B.r])L[0].rotation.x=0}}
  const dim=1-.72*(K.night?clamp(K.night(),0,1):0);let i=0;for(const r of rings){const u=(w.t-r[3])/(1.1+r[4]*.5);if(u<0||u>=1)continue;geo=geo||new THREE.RingGeometry(.86,1,20).rotateX(-Math.PI/2);const g=ringM[i]||(ringM[i]=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,depthWrite:false})));if(!g.parent)scene.add(g);i++;g.visible=true;const R=.14+u*.75*r[4];g.position.set(r[0],r[1]+.02+i*.0012,r[2]);g.scale.set(R,1,R);g.material.opacity=.45*(1-u)*(1-u);g.material.color.setScalar(dim)}for(;i<ringM.length;i++)ringM[i].visible=false;
  i=0;for(let j=drops.length-1;j>=0;j--){const d=drops[j],u=w.t-d[3],y=d[1]+d[5]*u-4.9*u*u;if(u<0||y<d[1]-.05){drops.splice(j,1);continue}const g=dropM[i]||(dropM[i]=part(m,G=>tb(G,-.02,.02,.02,.02,.012,.012,0xdcebec),false));if(!g.parent)scene.add(g);i++;g.visible=true;g.position.set(d[0]+d[4]*u,y,d[2]+d[6]*u)}if(i)K.litBy(m,p.x,p.y,p.z);for(;i<dropM.length;i++)dropM[i].visible=false}});
W.NOISE.push((w,dt,n,room,K)=>{while(H.heard.length){const[k,x,z,v]=H.heard.shift(),f=H.SOUND[k],d=hyp(x-w.p.x,z-w.p.z);if(!f||d>(f.far||34))continue;f(K.amp(Math.pow(1-d/((f.far||34)+2),1.4),K.out),n,v,K)}});
H.SOUND={creak(g,n,v,K){const o=K.ac.createOscillator(),e=K.amp(0,K.filt('bandpass',1500,3,g));o.type='sawtooth';o.frequency.setValueAtTime(330+v*40,n);o.frequency.linearRampToValueAtTime(410+v*70,n+.16);e.gain.setValueAtTime(0,n);e.gain.linearRampToValueAtTime(.035,n+.03);e.gain.exponentialRampToValueAtTime(.0006,n+.2);o.connect(e);o.start(n);o.stop(n+.22)},
 air(g,n,v,K){K.puff(g,n,.42,.1*v,620,'bandpass',.7)},scuff(g,n,v,K){K.puff(g,n,.14,.16*v,1500,'bandpass',.8)},
 stroke(g,n,v,K){K.puff(g,n,.3,.13*v,900,'bandpass',.7);K.puff(g,n+.05,.12,.08*v,2600,'bandpass',.8)},kick(g,n,v,K){K.puff(g,n,.09,.06*v,1700,'bandpass',.8)},lap(g,n,v,K){K.puff(g,n,.35,.035*v,700,'bandpass',.9)},
 out(g,n,v,K){K.puff(g,n,.4,.22*v,2400,'bandpass',.6);for(let i=0;i<7;i++)K.puff(g,n+.3+i*.11+Math.random()*.06,.03,.1*(1-i/8),1800+Math.random()*900,'bandpass',2)}};
})(typeof window!=='undefined'?window:globalThis);
