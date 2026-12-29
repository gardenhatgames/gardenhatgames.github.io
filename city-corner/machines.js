// What turns in the works, in the laundries and at the mill: lathes, shafts, drums, belts, looms, levers. The pieces themselves say which part of them moves (T.mv in roomdraw.js keeps that part out of the
// room's own shape); here it's hung in the room again and moved, only near you, and only while somebody's at it or the shift is on.
//   on: who  somebody stands at it   day  the works' hours, with a rest for each now and then   open  as long as shops are   always   slow  spun once and left to run down   saw  the mill's own hours
//   k:  spin round its axle   rock to and fro   run  along, and in again at the other end (a belt)   lever  one now and one then   log  the carriage at the sawmill
(function(root){
'use strict';
const W=root.WORLD,I=W&&W.INS;if(!I)return;const hyp=Math.hypot,TAU=Math.PI*2,h1=(x,y)=>{const s=Math.sin(x*12.9898+y*78.233)*43758.5453;return s-Math.floor(s)};
const hour=w=>w.hour%24,shift=h=>h>7.2&&h<12||h>12.9&&h<17.4;
const at=(w,r,q)=>{for(const L of[w.people,w.outs])if(L)for(const a of L)if(a.spot&&a.p&&!a.talk&&Math.abs(a.y-r.y0_)<1.2&&Math.abs(a.x-q.P[0])<2&&Math.abs(a.z-q.P[2])<2&&a.p.pose!=='sit'&&!(a.path&&a.path.length))return a;return null};
const runs=(w,r,q)=>{const h=hour(w);switch(q.on){case'always':return 1;case'open':return h>7&&h<21.6?1:0;case'saw':return root.FLOORS&&root.FLOORS.sawing&&root.FLOORS.sawing(w)?1:0;
 case'who':{const a=at(w,r,q);if(!a)return 0;const V=W.VOX;return !V||!V.runs||V.runs(w,a)?1:0}
 case'slow':return at(w,r,q)?1:Math.exp(-((w.t+q.sd*60)%66)/10);
 default:return shift(h)&&(w.t+q.sd*300)%(74+q.sd*30)>9?1:0}};
I.running=q=>(q.now||0)>.05;
W.LIVE=W.LIVE||[];W.LIVE.push(K=>{const{THREE,cam}=K,V=new THREE.Vector3(),mine=new Map();
 const hang=(r,M)=>{const L=[],by=new Map();r.y0_=r.y;let n=0;for(const q of r.mov){q.sd=h1(q.P[0]+q.P[1]*.37,q.P[2]);q.now=0;q.a=0;q.t=q.sd*20;q.n=n++;/* looms side by side: three to a beat, not each on its own */let key=q.k==='rock'?q.per+'|'+q.v+'|'+q.on+'|'+q.A.map(v=>v.toFixed(2))+'|'+n%3:null,g=key&&by.get(key);if(g){const o=g.G,m=o.p.length/3;for(const k of['p','n','c','g','i'])for(const v of q.G[k])o[k].push(v);for(const v of q.G.q)o.q.push(v+m);q.of=g;continue}if(key)by.set(key,q);L.push(q)}
  for(const q of L){const s=q.G,G={...s,p:s.p.slice()},P=q.P;for(let i=0;i<G.p.length;i+=3){G.p[i]-=P[0];G.p[i+1]-=P[1];G.p[i+2]-=P[2]}const m=new THREE.Mesh(K.toGeo(G,false),M.material);m.matrixAutoUpdate=false;m.position.set(P[0],P[1],P[2]);m.updateMatrix();m.matrixWorldNeedsUpdate=true;M.add(m);q.M=m;q.ax=V.clone().set(q.A[0],q.A[1],q.A[2])}
  mine.set(r,{M,L});return mine.get(r)};
 const put=q=>{q.M.updateMatrix();q.M.matrixWorldNeedsUpdate=true};
 return(w,t,dt)=>{const S=I.MOVS;if(!S)return;for(const r of S){const M=r.M||r.hM;let e=mine.get(r);if(!M){if(e){mine.delete(r);S.delete(r)}continue}if(e&&e.M!==M)e=null;if(!r.mov)continue;if(!e)e=hang(r,M);if(!M.visible||M.parent&&!M.parent.visible)continue;const c=cam.position;
  for(const q of e.L){const d=hyp(q.P[0]-c.x,q.P[2]-c.z);if(d>24&&q.k!=='log'){q.now=0;continue}
   q.due=(q.due||0)-dt;if(q.due<=0){q.due=.3+q.sd*.1;q.want=runs(w,r,q)}q.now+=(q.want-q.now)*Math.min(1,dt*(q.want>q.now?1.3:.7));if(q.k!=='lever'&&q.k!=='log'&&q.now<.004){q.now=0;continue}
   if(q.k==='spin'){q.a=(q.a+q.v*q.s*q.now*dt)%TAU;q.M.quaternion.setFromAxisAngle(q.ax,q.a);put(q)}
   else if(q.k==='rock'){q.t+=dt*q.now;const u=Math.sin(q.t/q.per*TAU)*q.v;q.M.position.set(q.P[0]+q.A[0]*u,q.P[1]+q.A[1]*u,q.P[2]+q.A[2]*u);put(q)}
   else if(q.k==='run'){q.a=(q.a+q.v*q.now*dt)%q.per;q.M.position.set(q.P[0]+q.A[0]*q.a,q.P[1]+q.A[1]*q.a,q.P[2]+q.A[2]*q.a);put(q)}
   else if(q.k==='lever'){/* he takes them one after the other, as the wagons come: over, a while, and back */const T=9,n=Math.floor(q.t0!==undefined?q.t0/T:0),who=q.want;q.t0=(q.t0===undefined?0:q.t0)+(who?dt:0);const on=who&&(n*5+3)%9===q.i&&q.t0%T<6.4?1:0;q.a+=(on-q.a)*Math.min(1,dt*5);if(Math.abs(q.a-(q.b??-1))>.002){q.b=q.a;q.M.quaternion.setFromAxisAngle(q.ax,q.v*q.s*q.a);put(q)}}
   else if(q.k==='log'&&q.go){const u=q.go(w,dt,q);if(u!==q.b){q.b=u;q.M.position.set(q.P[0]+q.A[0]*u,q.P[1],q.P[2]+q.A[2]*u);put(q)}}}}}});
})(typeof window!=='undefined'?window:globalThis);
