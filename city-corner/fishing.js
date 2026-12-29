// Fishing: six places with a rod leaning by the bench and a bucket: two on the pier, the low dock, Nell's jetty, two by the lake. Sit down, cast, and look around. Mostly nothing bites.
// The rod, the line, the float and the fish are the ones the others out there fish with (RODS in props.js draws them). w.rod: yours. A fish is looked at and let go.
(function(root){
'use strict';
const W=root.WORLD,H=root.HANDS,{hear}=H,R=root.PROPS_.RODS,hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,wrap=a=>{a%=Math.PI*2;return a>Math.PI?a-Math.PI*2:a<-Math.PI?a+Math.PI*2:a},soft=t=>{t=clamp(t,0,1);return t*t*(3-2*t)},mix=(p,q,k)=>[lerp(p[0],q[0],k),lerp(p[1],q[1],k),lerp(p[2],q[2],k)],rnd=Math.random;
const BITE=230; // seconds between two bites, on average. About one in two of those gets away
const plop=(x,z,g)=>{const q=root.PRHEAR;if(q&&q.length<8)q.push([g,x,z])};
// a bench seat, and which end the rod stands at
const SPOTS=[['hbpierAb',1],['hbpierBa',-1],['hbfer0b',1],['jetty',1],['lake1a',-1],['lake4b',1]].map(([id,e])=>{const s=W.SEATS.find(s=>s.id===id);if(!s)return null;const c=Math.cos(s.f),q=Math.sin(s.f),x=s.x-q*.62*e-c*.05,z=s.z+c*.62*e-q*.05;return{s,x,z,y:s.y,e,f:s.f,taken:0}}).filter(Boolean);
const at=w=>w.rod&&w.rod.q,free=(w,q)=>!w.people.some(a=>hyp(a.x-q.s.x,a.z-q.s.z)<.5&&Math.abs(a.y-q.s.y)<1||a.goal&&W.SPOTS[a.goal]&&hyp(W.SPOTS[a.goal][1]-q.s.x,W.SPOTS[a.goal][2]-q.s.z)<.3);
const BY=(q)=>({x:q.s.x,y:q.s.y-.2,z:q.s.z,p:{x:q.s.x+Math.cos(q.f)*.12,z:q.s.z+Math.sin(q.f)*.12,f:q.f},q:{look:{h:1}}});
function take(w,q){const p=w.p;if(!p.sit||p.sit.id!==q.s.id)root.SIM.sitDown(w,q.s);p.sit.rod=1;q.taken=1;w.rod={q,st:'up',t:0,f:q.f,k:.9,arm:0};R.you={a:BY(q),f:q.f,tilt:.9,fl:null,hook:0,has:false};hear('scuff',q.x,q.z,.5)}
function put(w){const r=w.rod;if(!r)return;r.q.taken=0;w.rod=null;delete R.you}
const base=r=>{const a=R.you.a;return[a.p.x+Math.cos(r.f)*.35,a.y+1.05,a.p.z+Math.sin(r.f)*.35]},tip=(r,k)=>{const b=base(r),c=Math.cos(k)*2.7;return[b[0]+Math.cos(r.f)*c,b[1]+Math.sin(k)*2.7,b[2]+Math.sin(r.f)*c]};
// where it lands: the way you look, as far as the arm turns
function cast(w){const r=w.rod,q=r.q;r.to=wrap(q.f+clamp(wrap(H.yaw()-q.f),-.55,.55));r.st='cast';r.t=0;let d=5+rnd()*3.2,c=Math.cos(r.to),s=Math.sin(r.to),y=null;for(;d>2;d-=.4){y=W.wet(q.s.x+c*d,q.s.z+s*d);if(y!==null&&root.SIM.floorAt(q.s.x+c*d,q.s.z+s*d,y+.6).y<y)break}if(y===null)return put(w);r.x=q.s.x+c*d;r.z=q.s.z+s*d;r.wy=y;r.n=-Math.log(1-rnd()*.98)*BITE+9;r.nib=8+rnd()*25;r.b=0}
function reel(w){const r=w.rod;r.st='reel';r.t=0;r.from=R.you.fl;R.you.has=r.b>0&&rnd()<.62;r.b=0;plop(r.x,r.z,R.you.has?1:.5);R.you.ring=[w.t,r.x,r.z,r.wy];hear('reel',w.p.x,w.p.z,1)}
W.STEPS.push((w,dt)=>{const p=w.p,r=w.rod,y=R.you;if(!r)return;if(!p.sit||!p.sit.rod||p.ride){put(w);return}r.t+=dt;p.f=r.f;const hang=(k,sway)=>{const t=tip(r,k),o=Math.sin(w.t*2.6)*.1*sway;return[t[0]-Math.cos(r.f)*(.3-o),t[1]-1.55,t[2]-Math.sin(r.f)*(.3-o)]};let k=r.k;
 if(r.to!==undefined){const d=clamp(wrap(r.to-r.f),-dt*1.6,dt*1.6);r.f=wrap(r.f+d)}y.f=r.f;y.hook=0;
 if(r.st==='up'){k=.92;y.fl=hang(r.k,.5+Math.exp(-r.t)*1.5)}
 else if(r.st==='cast'){const v=r.t;if(v<.6){k=.92+soft(v/.6)*1.05;const t=tip(r,k);y.fl=[t[0]+Math.cos(r.f)*.05,t[1]-1.1,t[2]+Math.sin(r.f)*.05]}else if(v<.8){k=1.97-(v-.6)/.2*1.6;const t=tip(r,k);y.fl=[t[0],t[1]-.5,t[2]];r.p0=y.fl;if(!r.sw){r.sw=1;hear('air',p.x,p.z,.9)}}else{k=.37;const u=clamp((v-.8)/.95,0,1),q=mix(r.p0,[r.x,r.wy+.03,r.z],u);q[1]+=u*(1-u)*4;y.fl=q;if(u>=1){r.st='out';r.t=0;r.sw=0;plop(r.x,r.z,.6);y.ring=[w.t,r.x,r.z,r.wy]}}r.k=k}
 else if(r.st==='out'){const b=[r.x,r.wy+.03+Math.sin(w.t*1.7)*.012,r.z];k=.3+Math.sin(w.t*.7)*.012;r.n-=dt;r.nib-=dt;
  if(r.nib<0){b[1]-=.045*Math.abs(Math.sin(w.t*11));k-=.02;if(r.nib<-.5){r.nib=12+rnd()*40;y.ring=[w.t,r.x,r.z,r.wy]}}
  if(r.n<0){if(!r.b)r.b=2.6;const o=r.b;r.b-=dt;const tug=Math.max(0,Math.sin(w.t*7.5));b[1]-=.07+.15*tug;b[0]+=Math.sin(w.t*5)*.06;b[2]+=Math.cos(w.t*4)*.06;k-=.05+.09*tug;if(Math.floor(o*1.6)!==Math.floor(r.b*1.6)){plop(b[0],b[2],.7);y.ring=[w.t,b[0],b[2],r.wy]}if(r.b<=0){r.b=0;r.n=-Math.log(1-rnd()*.98)*BITE+15}}
  y.fl=b}
 else if(r.st==='reel'){const u=clamp(r.t/1.35,0,1);k=.3+soft(u)*.85;y.fl=mix(r.from,hang(k,0),soft(u));y.hook=u>.25?1:0;if(u>=1){r.st=y.has?'look':'up';r.t=0;r.k=k}}
 else if(r.st==='look'){k=1.15;y.fl=hang(k,1.4*Math.exp(-r.t*.5));y.hook=1;if(r.t>4.2){const c=Math.cos(r.f),s=Math.sin(r.f);y.has=false;let x=y.fl[0],z=y.fl[2],d=0;while(W.wet(x,z)===null&&d<4){d+=.3;x+=c*.3;z+=s*.3}y.drop=[w.t,x,z,y.fl[1],W.wet(x,z)??r.wy];r.st='up';r.t=0}}
 r.k+=(k-r.k)*Math.min(1,dt*(r.st==='cast'?40:9));y.tilt=r.k});
W.FOCUS.push((w,try_)=>{const p=w.p,r=w.rod;if(r){if(r.st==='up')try_('small',{label:'Cast',go:cast},p.x,p.y,p.z,1,-.4);else if(r.st==='out')try_('small',{label:'Reel in',go:reel},p.x,p.y,p.z,1,-.4);return}if(w.play)return;
 for(const q of SPOTS){if(Math.abs(q.x-p.x)>2.4||Math.abs(q.z-p.z)>2.4)continue;const mine=p.sit&&p.sit.id===q.s.id;if(p.sit&&!mine||!mine&&!free(w,q))continue;if(mine)try_('small',{label:'Fish',go:w=>take(w,q)},p.x,p.y,p.z,1,-.3);else try_('small',{label:'Fish',go:w=>take(w,q)},q.x,q.y,q.z,1.35,-.15)}});
H.BODY.push(w=>{const r=w.rod;if(!r)return null;const k=clamp((r.k-.3)/.85,-.3,1.9);return{f:0,y:0,tilt:0,r:14,ar:[.8+k*.45,.62+k*.6],el:[.62,.85],ax:[-.18,-.05],lean:.02+k*.09,th:[1.42,1.42],kn:[-1.42,-1.42]}});
W.LIVE.push(K=>{const{node,part,tb,scene}=K;let L=null;return w=>{if(!L)L=SPOTS.map(q=>{const m=K.mat(true),A=node(scene,q.x,q.y,q.z),rod=part(m,G=>{tb(G,0,.62,.013,.013,.012,.012,0x3a2a20);tb(G,.62,3.0,.009,.009,.005,.005,0x8a6238);tb(G,.5,.56,.03,.02,.03,.02,0x4a4f55,{x:.03})}),b=part(m,G=>{tb(G,0,.26,.105,.105,.135,.135,[0x5fa0b8,0xe8b84a,0xc9d4d4][SPOTS.indexOf(q)%3]);tb(G,.2,.205,.115,.115,.115,.115,0x35585e)}),c=Math.cos(q.f),s=Math.sin(q.f);A.add(rod);A.add(b);b.position.set(c*.3-s*.12*q.e,0,s*.3+c*.12*q.e);rod.position.set(-c*.08,0,-s*.08);rod.rotation.order='YXZ';rod.rotation.y=-q.f;rod.rotation.x=-.13*q.e;return{q,A,rod,m}});
 const c=K.cam.position,hid=K.sealed();for(const o of L){const on=!hid&&hyp(o.q.x-c.x,o.q.z-c.z)<48;o.A.visible=on;if(!on)continue;o.rod.visible=!o.q.taken;K.litBy(o.m,o.q.x,o.q.y,o.q.z)}}});
H.SOUND.reel=(g,n,v,K)=>{for(let i=0;i<13;i++)K.puff(g,n+i*.085+.02*Math.random(),.014,.09,3100,'bandpass',4)};
root.FISHING={SPOTS,take,put,cast,reel,BITE};
})(typeof window!=='undefined'?window:globalThis);
