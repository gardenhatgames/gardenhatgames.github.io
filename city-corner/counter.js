// Standing at a counter with something in your hand: what every throwing game at the fair shares. You stand still, look over your own shoulder to where it should go, and your arm swings back and forth by itself until you let go.
// COUNTER(g): b its place, bays [across], at how far back you stand, n how many you get, label, verb, T how long one swing takes, eye {b,r,u,p,lo,hi,w}, body(z,u) how you're held, let when in the throw it leaves your hand,
// cast(w,z) it leaves, done(w,z) the last one is down, busy(z) something is still moving. w.toss: what you're at, {g,a,left,sw,go,pw,yaw,...}
(function(root){
'use strict';
const W=root.WORLD,G=root.FG,H=root.HANDS;if(!G)return;const{hyp,clamp,lerp,wrap,TAU}=G,ALL=[];
const near=(g,w)=>hyp(w.p.x-g.b.x,w.p.z-g.b.z),shut=(g,w)=>!G.on(w)||w.hour%24>22.35,back=z=>.5-.5*Math.cos(z.sw*TAU/z.g.T),leave=w=>{const z=w.toss;w.toss=null;if(z&&z.g.left)z.g.left(w,z)};
const start=(g,w,a)=>{const e=g.b.at(a,-g.at),p=w.p;w.toss={g,me:1,a,left:g.n,t:0,sw:0,go:null,out:0,pw:0,x:e[0],z:e[1],f:g.b.f(0,1),won:0,end:0};p.vx=p.vz=p.sp=0;if(g.begin)g.begin(w,w.toss)};
const cast=w=>{const z=w.toss;if(!z||z.go!==null||z.left<=0)return;z.pw=back(z);z.go=0};
// the middle of what you see: from where, and which way
const ray=(z,cs)=>{if(z.eye)return z.eye;const y=cs?cs.yaw:z.f,p=cs?cs.pitch:.2;return[z.x,z.g.b.y+2,z.z,Math.cos(y)*Math.cos(p),-Math.sin(p),Math.sin(y)*Math.cos(p)]};
W.STEPS.push((w,dt)=>{for(const g of ALL)if(near(g,w)<20){g.up=!shut(g,w);g.dn=!g.up}const z=w.toss;if(!z)return;const g=z.g;z.t+=dt;z.sw+=dt;if(z.go!==null){z.go+=dt;if(z.go>=g.let&&!z.out){z.out=1;z.left--;g.cast(w,z)}if(z.go>g.again){z.go=null;z.out=0;z.sw=0}}
 if(z.left<=0&&z.go===null&&!g.busy(z)&&(z.end+=dt)>(g.pause||1.1)){g.done(w,z);leave(w)}});
W.TAKES.push((w,inp,dt)=>{const z=w.toss;if(!z)return false;const p=w.p;p.jh=!!inp.jump;if(shut(z.g,w)||p.ride){leave(w);return false}const mx=inp.mx||0,mz=inp.mz||0,fx=Math.cos(z.f),fz=Math.sin(z.f),fw=mx*fx+mz*fz,sd=-mx*fz+mz*fx;
 if(fw<-.55&&z.t>.5&&!w.talk){leave(w);return false}if(Math.abs(sd)>.25&&H.cs){H.cs.yaw=z.f+clamp(wrap(H.cs.yaw-z.f)+sd*.42*dt,-z.g.eye.w,z.g.eye.w);H.cs.man=1.5}
 const k=Math.min(1,dt*7);p.x+=(z.x-p.x)*k;p.z+=(z.z-p.z)*k;p.f+=wrap(z.f-p.f)*k;p.vx=p.vz=p.vy=p.sp=0;p.on=true;p.vis+=(p.y-p.vis)*k;return true});
W.FOCUS.push((w,try_)=>{const p=w.p,z=w.toss;if(z){if(z.go===null&&z.left>0&&z.t>.45)try_('small',{label:z.g.verb,go:cast},p.x,p.y,p.z,1,-9);return}if(p.sit||w.talk||w.play||p.sp>3)return;
 for(const g of ALL){if(near(g,w)>5||shut(g,w)||g.hold&&g.hold(w))continue;const[a,d]=g.b.to(p.x,p.z);if(d<-g.at-.9||d>0||Math.abs(a)>g.bays[g.bays.length-1]+.7)continue;const L=g.bays.filter(q=>!(w.crowd||[]).some(c=>!c.aboard&&hyp(c.x-g.b.at(q,-g.at)[0],c.z-g.b.at(q,-g.at)[1])<.55)).sort((m,n)=>Math.abs(m-a)-Math.abs(n-a));if(!L.length||Math.abs(L[0]-a)>.95)continue;const e=g.b.at(L[0],-.1);try_('small',{label:g.label,go:w=>start(g,w,L[0])},e[0],p.y,e[1],1.9,-1.0)}});
H.BODY.push(w=>{const z=w.toss;return z?Object.assign({f:0,y:0,tilt:0,r:z.go!==null&&z.go<.3?30:12},z.g.body(z,back(z))):null});
W.LIVE.push(K=>{const T=K.THREE,was=W.EYE;let k=0,s=null;const m4=new T.Matrix4(),up=new T.Vector3(0,1,0),A=new T.Vector3(),B=new T.Vector3(),q1=new T.Quaternion();W.EYE=(cam,cs,me,w,dt)=>{if(was)was(cam,cs,me,w,dt);const z=w.toss;if(z)s=z;k=clamp(k+(z?dt/.7:-dt/.45),0,1);if(!k||!s)return;const E=s.g.eye;if(z){cs.idle=0;if(z.t<.8){cs.yaw+=wrap(z.f-cs.yaw)*(1-Math.exp(-dt*7));cs.pitch+=(E.p-cs.pitch)*(1-Math.exp(-dt*5))}else{cs.yaw=z.f+clamp(wrap(cs.yaw-z.f),-E.w,E.w);cs.pitch=clamp(cs.pitch,E.lo,E.hi)}}
  const e=k*k*(3-2*k),y=cs.yaw,c=Math.cos(y),n=Math.sin(y),h=w.p.vis+1.62;A.set(w.p.x-c*E.b-n*E.r,h+E.u,w.p.z-n*E.b+c*E.r);const p=cs.pitch,L=[c*Math.cos(p),-Math.sin(p),n*Math.cos(p)];s.eye=[A.x,A.y,A.z,...L];B.set(A.x+L[0],A.y+L[1],A.z+L[2]);m4.lookAt(A,B,up);q1.setFromRotationMatrix(m4);cam.position.lerp(A,e);cam.quaternion.slerp(q1,e)};return null});
// somebody else at a counter: their arm goes back, and forward, and it leaves their hand. tick(w,q,s,dt,cast): s the place they stand at
const other=(w,q,o,dt)=>{const s=q.at;if(!s||s.game!==o.id||q.talk||q.aboard){if(q.tossG===o.id&&(!s||s.game!==o.id)){q.arm=null;q.tossG=q.tossT=undefined}return}if(q.tossT===undefined){q.tossG=o.id;q.tossT=-.8-Math.random();q.tossN=o.n}if(q.tossN<=0){q.arm=null;return}const u0=q.tossT,u=q.tossT+=dt;q.arm=o.arm(u);if(u0<o.at&&u>=o.at){o.cast(q);q.tossN--}if(u>o.T)q.tossT=-Math.random()*1.2};
// whoever keeps it says something, if they're there and not talking
const say=(w,who,L)=>{const a=w.people.find(a=>a.Q&&a.Q.name===who);if(a&&!a.talk&&!w.talk){const t=G.pick(L);w.chat={who:[a.id],lines:[[a.id,t]],i:0,t:2.2+t.length*.06}}};
root.COUNTER=Object.assign(g=>{ALL.push(g);g.up=g.dn=false;return g},{start,cast,back,leave,shut,near,ray,other,say,ALL});
})(typeof window!=='undefined'?window:globalThis);
