// Every swing you can get to: the three in the big park, the playgrounds', the ones in people's gardens and in the towns' yards. Sit on one, push forward to go higher, back to slow down, or jump off.
// Whoever sets a swing down (places.js, homes.js, towns.js) puts it in W.SWQ, and it's kept here; the seats and ropes near you are drawn here too, because they move. w.p.sit.swing: the one you're on.
(function(root){
'use strict';
const W=root.WORLD,H=root.HANDS,{hear}=H,hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,G=9.8,ALL=new Map();
// x,z: the middle of the bar. a: how far along it each seat hangs. rest: how far each hangs to one side when somebody has left it so. nx,nz: the way it swings. y: the bar. L: from bar to seat
W.SWSET=(x,z,ux,uz,nx,nz,y,L,seats,o={})=>{for(const[a,rest]of seats){const X=x+ux*a,Z=z+uz*a,k=Math.round(X*10)+','+Math.round(Z*10);if(!ALL.has(k))ALL.set(k,Object.assign({k,x:X,z:Z,y,L,nx,nz,rest:rest||0,th:0,om:0,hw:.22,sw:.26,c:0x6a4a35,rope:0x33383a,ph:(X*7+Z*3)%6},o))}};
const Q=W.SWQ=W.SWQ||[];let qn=0;
for(const k in W.SWING||{}){const q=W.SWING[k];W.SWSET(q[0],q[2],0,1,1,0,q[1],q[3],[[0]],{park:k})}
W.SWUNG={};let near=[],tick=0;
const seatY=s=>s.y-s.L,at=(s,th)=>[s.x+s.nx*Math.sin(th)*s.L,s.y-Math.cos(th)*s.L,s.z+s.nz*Math.sin(th)*s.L];
const sitter=(w,s)=>{for(const a of w.people)if(Math.abs(a.x-s.x)<1.2&&Math.abs(a.z-s.z)<1.2&&Math.abs(a.y-(seatY(s)-.5))<.7){const u=(a.x-s.x)*s.nx+(a.z-s.z)*s.nz,v=(a.x-s.x)*-s.nz+(a.z-s.z)*s.nx;if(Math.abs(v)<.38&&Math.abs(u)<.8&&(a.sit>.3||a.spot))return{a,u}}return null};
const on=w=>w.p.sit&&w.p.sit.swing||null;
W.STEPS.push((w,dt)=>{const p=w.p;while(qn<Q.length)W.SWSET(...Q[qn++]);if(tick++%40===0)near=[...ALL.values()].filter(s=>hyp(s.x-p.x,s.z-p.z)<62);
 for(const s of near){if(on(w)===s||s.free>0){if(s.free>0){s.free-=dt;s.om+=(-G/s.L*Math.sin(s.th)-s.om*.5)*dt;s.th+=s.om*dt;if(s.park)W.SWUNG[s.park]=s.th}continue}if(s.park){delete W.SWUNG[s.park];continue}
  const q=sitter(w,s);if(q){s.th+=(Math.asin(clamp(q.u/s.L,-.6,.6))-s.th)*Math.min(1,dt*6);s.om=0}else{const to=Math.sin(w.t*1.7+s.ph)*.02;s.th+=(to-s.th)*Math.min(1,dt*2)}}
 // somebody on their way to the one you're on takes another, or has a look at the sand
 const s=on(w);if(s&&s.park)for(const a of w.people)if(a.goal===s.park&&a.spot!==s.park&&!a.talk){const o=['sw0','sw1','sw2','sand','plsit'].find(k=>k!==s.park&&W.SPOTS[k]&&!w.people.some(b=>b.goal===k));if(o)root.SIM.send(a,o)}});
const SHARE=.45; // how much of the swing the eye goes along with. The rest is only you, moving in front of it
let told=false;
function get(w,s){const p=w.p,side=(p.x-s.x)*s.nx+(p.z-s.z)*s.nz>=0?1:-1,f=Math.atan2(s.nz*side,s.nx*side),sy=seatY(s),g=root.SIM.floorAt(s.x,s.z,sy+.1).y;
 p.sit={swing:s,x:s.x,z:s.z,y:g,h:sy-g,f,bx:p.x,bz:p.z,side,hp:s.y-g,g};p.vx=p.vz=p.vy=p.sp=0;p.f=f;s.free=0;s.th=-.14*side;s.om=0;s.stop=0;s.sc=0;place(w,s);hear('creak',s.x,s.z,0);if(!told){told=true;return'Forward to go higher, back to slow down'}}
function place(w,s){const p=w.p,q=p.sit,d=Math.sin(s.th)*q.hp;p.x=s.x+s.nx*d*SHARE;p.z=s.z+s.nz*d*SHARE;p.y=q.y=q.g+(1-Math.cos(s.th))*q.hp*SHARE;p.vis=p.y;q.x=p.x;q.z=p.z}
const amp=s=>Math.acos(clamp(Math.cos(s.th)-s.om*s.om*s.L/(2*G),-1,1));
function off(w,s,jump){const p=w.p,q=p.sit,v=s.om*s.L,b=at(s,s.th),k=q.side;p.sit=null;p.coy=0;p.jb=0;s.free=9;
 if(jump){p.x=b[0];p.z=b[2];p.y=Math.max(q.g+.02,b[1]-q.h+.1);p.vx=s.nx*v*Math.cos(s.th);p.vz=s.nz*v*Math.cos(s.th);p.vy=Math.max(2.2,v*k*Math.sin(s.th)*k+2.6);p.on=false;p.cut=false;p.peak=p.y;p.air=0;s.om*=-.35;w.ev.push({k:'jump'})}
 else{p.x=s.x+s.nx*k*.42;p.z=s.z+s.nz*k*.42;p.y=q.g;p.on=true;p.vx=p.vz=p.vy=0;s.om-=k*.25}
 p.vis=p.y;p.f=Math.atan2(s.nz*k,s.nx*k)}
W.TAKES.push((w,inp,dt)=>{const p=w.p,s=on(w);if(!s)return false;const q=p.sit,jd=inp.jump&&!p.jh;p.jh=!!inp.jump;let mx=inp.mx||0,mz=inp.mz||0;if(w.talk)mx=mz=0;const m=Math.min(1,hyp(mx,mz)),fw=(mx*s.nx+mz*s.nz)*q.side;
 if(jd&&!w.talk){off(w,s,true);return false}
 const A=amp(s),back=m>.3&&fw<-.6*m;if(m>.3)s.stop=0;let a=-G/s.L*Math.sin(s.th)-s.om*.05;s.push=0;
 if(s.stop||back){a-=s.om*1.5;const low=Math.abs(s.th)<.3&&Math.abs(s.om)>.25;if(low&&!s.sc){hear('scuff',p.x,p.z,Math.min(1,Math.abs(s.om)));s.sc=1}else if(!low)s.sc=0;s.drag=1}else{s.drag=0;if(m>.3){s.push=1;if(A<.09)a+=q.side*.8*Math.sign(Math.sin(w.t*Math.sqrt(G/s.L)));else a+=Math.sign(s.om)*.17*clamp((1.02-A)*3,0,1)*m}}
 const o=s.om;s.om+=a*dt;s.th+=s.om*dt;if(o*s.om<0&&A>.12){hear('creak',s.x,s.z,s.th*q.side>0?1:0);if(A>.35)s.wh=1}if(s.wh&&Math.abs(s.th)<.12){s.wh=0;hear('air',p.x,p.z,clamp(A-.2,0,1))}
 if(s.stop&&A<.1){off(w,s);return true}
 place(w,s);p.sp=0;p.on=true;if(s.park)W.SWUNG[s.park]=s.th;return true});
W.FOCUS.push((w,try_)=>{const p=w.p,s=on(w);if(s){if(!s.stop)try_('small',{label:'Get off',go:()=>{s.stop=1}},p.x,p.y,p.z,1,0);return}if(p.sit||w.play)return;
 for(const s of near){const d=hyp(s.x-p.x,s.z-p.z);if(d>1.5||Math.abs(seatY(s)-.5-p.y)>.5||sitter(w,s)||s.park&&w.people.some(a=>a.spot===s.park))continue;try_('small',{label:'Sit on the swing',go:w=>get(w,s)},s.x,p.y,s.z,1.4,-.7)}});
// how you sit on it: back on the way forward with your legs out, tucked in on the way back
let pump=0;H.BODY.push((w,t,dt)=>{const s=on(w);if(!s)return null;const q=w.p.sit,th=s.th*q.side,v=s.om*q.side;pump+=((s.push?clamp(v*1.2,-1,1):0)-pump)*Math.min(1,dt*5);const d=Math.sin(th)*q.hp,y=(1-Math.cos(th))*q.hp,k=s.drag?1:0,hipOff=.86-(q.h+.085);
 // the whole of you turns about the bar. The hips are held at .86, so the seat is where they are
 const px=Math.sin(th)*(q.hp+hipOff),py=q.hp-Math.cos(th)*(q.hp+hipOff);
 return{f:px-d*SHARE,y:py-y*SHARE,tilt:th,r:40,ar:[1.5+pump*.12,1.5+pump*.12],el:[.75-pump*.35,.75-pump*.35],ax:[.02,.02],lean:pump*.3-.02,th:[1.42+pump*.16-k*.35,1.42+pump*.16-k*.5],kn:[-1.35+pump*(pump>0?1.15:.55)+k*.75,-1.35+pump*(pump>0?1.15:.55)+k*.9],head:-pump*.18,blob:[s.x+s.nx*d*q.side,q.g+.034,s.z+s.nz*d*q.side]}});
W.LIVE.push(K=>{const{node,part,tb,scene}=K,pool=[],mk=()=>{const m=K.mat(true),R=node(scene),q=node(R);q.add(part(m,G=>{for(const e of[-1,1])tb(G,-1,0,.011,.011,.011,.011,0x33383a,{z:e*.22})}));const p=part(m,G=>tb(G,-.02,.02,.115,.26,.115,.26,0x6a4a35));R.add(p);return{R,q,p,m}};
 return w=>{const c=K.cam.position;let i=0;if(!K.sealed())for(const s of near){if(s.park||hyp(s.x-c.x,s.z-c.z)>54)continue;const o=pool[i]||(pool[i]=mk());i++;o.R.visible=true;o.R.position.set(s.x,s.y,s.z);o.R.rotation.order='YZX';o.R.rotation.set(0,-Math.atan2(s.nz,s.nx),s.th);o.q.scale.set(1,s.L,s.hw/.22);o.p.position.y=-s.L;o.p.scale.z=s.sw/.26;K.litBy(o.m,s.x,s.y-s.L,s.z)}for(;i<pool.length;i++)pool[i].R.visible=false}});
root.SWINGS={ALL,get near(){return near},on,get,off,amp,at};
})(typeof window!=='undefined'?window:globalThis);
