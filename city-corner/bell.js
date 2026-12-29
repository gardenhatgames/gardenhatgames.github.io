// The bells of St Orrin by the Hospital: two ropes, and you can pull them. A bell is heavy: a pull sets it going, a second one in time with it makes it swing, one against it takes it back.
// Canon Threlkeld rings them himself at nine, at noon and at half past three, the blue one first, and then the red one has its say. You hear them all over that side of the city.
(function(root){
'use strict';
const W=root.WORLD,H=root.HANDS,I=W.INS,{hear}=H,hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,wrap=a=>{a%=Math.PI*2;return a>Math.PI?a-Math.PI*2:a<-Math.PI?a+Math.PI*2:a};
const AT=[602,-103.6],BIG=[{n:0,per:2.5,hz:147,x:0},{n:1,per:2.05,hz:196,x:0}].map(b=>Object.assign(b,{th:0,om:0,cl:0,pull:0,rope:0,P:null}));
// where you see it from: over the shoulder, or you'd be standing in your own way.
H.shoulder=side=>(cam,cs)=>{const f=H.yaw(),k=Math.min(1,cs.near/2.2);cam.position.x-=Math.sin(f)*side*.62*k;cam.position.z+=Math.cos(f)*side*.62*k;cam.position.y+=.32*k};
// in the tower it's from a corner: there's no room for it anywhere else. You can still look about from there
function corner(b,p){const o=BIG[1-b.n];if(!o.P)return null;const X=(b.P[0]+o.P[0])/2,Z=(b.P[2]+o.P[2])/2,q=hyp(o.P[0]-b.P[0],o.P[2]-b.P[2]),nx=-(o.P[2]-b.P[2])/q,nz=(o.P[0]-b.P[0])/q,R=W.room(p.x,p.y,p.z);let m=0,c=null;for(const s of[1,-1]){let d=.6;while(d<2.1&&W.room(X+nx*s*(d+.3),p.y,Z+nz*s*(d+.3))===R)d+=.1;if(d>m){m=d;c=[X+nx*s*d,Z+nz*s*d]}}return c}
const from=c=>(cam,cs)=>{const cp=Math.cos(cs.pitch);cam.position.set(c[0],c[2]+1.15,c[1]);cam.lookAt(c[0]+Math.cos(cs.yaw)*cp,c[2]+1.15-Math.sin(cs.pitch),c[1]+Math.sin(cs.yaw)*cp);return 2};
const STRIKE=.36; // how far it has to swing for the clapper to reach
const find=()=>{for(const r of(I&&I.MOVS)||[])for(const q of r.mov||[])if(q.tag){const m=/^(bell|rope)([01])$/.exec(q.tag);if(m){const b=BIG[+m[2]];b[m[1]==='bell'?'qb':'qr']=q;if(m[1]==='rope')b.P=[q.P[0],r.y,q.P[2]]}}};
// a pull: down with it for half a second. In time (the rope going down) it adds to the swing, against it it takes away
function pull(b,k=1){b.pull=.55;b.k=k}
function swing(w,b,dt){const w0=Math.PI*2/b.per,o=b.om;let a=-w0*w0*Math.sin(b.th)-b.om*.16;if(b.pull>0){b.pull-=dt;a+=(b.n?3.4:2.5)*b.k*(b.th>.85&&b.om>0?0:1)}b.om+=a*dt;b.th+=b.om*dt;b.th=clamp(b.th,-1.35,1.35);
 if(o*b.om<0){const A=Math.abs(b.th);if(A>STRIKE)ring(w,b,clamp((A-STRIKE)/.55+.25,.25,1))}if(Math.abs(b.th)<.002&&Math.abs(b.om)<.004)b.th=b.om=0}
function ring(w,b,v){hear('bell'+b.n,b.P?b.P[0]:AT[0],b.P?b.P[2]:AT[1],v);b.rang=w.t}
const TIMES=[9,12,15.5];let hr=null,seq=[];
W.STEPS.push((w,dt)=>{const p=w.p,near=hyp(p.x-AT[0],p.z-AT[1])<60;if(near&&(w.bt=(w.bt||0)-dt)<0){w.bt=1;find()}
 for(const b of BIG)if(b.th||b.om||b.pull>0)swing(w,b,dt);
 const h=w.hour;if(hr!==null&&h>hr&&h-hr<.5)for(const T of TIMES)if(hr<T&&h>=T){const c=BIG[0].P,close=c&&hyp(p.x-c[0],p.z-c[2])<14;if(!close||w.people.some(a=>/Threlkeld/.test(a.q.name||'')&&hyp(a.x-c[0],a.z-c[2])<2.4)){const n=T===12?12:3;for(let i=0;i<n;i++)seq.push([w.t+i*1.9,0]);for(let i=0;i<4;i++)seq.push([w.t+n*1.9+1.6+i*1.5,1])}}hr=h;
 while(seq.length&&w.t>=seq[0][0]){const b=BIG[seq.shift()[1]];ring(w,b,.75);if(near){b.th=.55;b.om=0}}
 const k=w.rope;if(k){const d=hyp(k.P[0]-p.x,k.P[2]-p.z);k.idle+=dt;if(k.pull>0||Math.abs(k.th)>.12)k.idle=0;if(d>1.7||p.sit||p.ride||w.talk||k.idle>2.5||p.sp>.7){w.rope=null;w.look=null}else {const g=Math.min(1,dt*7);p.x+=(k.at[0]-p.x)*g;p.z+=(k.at[1]-p.z)*g;p.f+=wrap(Math.atan2(k.P[2]-p.z,k.P[0]-p.x)-p.f)*Math.min(1,dt*7);if(H.cs)H.cs.man=Math.max(H.cs.man,.3)}}});
W.FOCUS.push((w,try_)=>{const p=w.p;if(p.sit||w.play)return;for(const b of BIG)if(b.P&&Math.abs(b.P[1]-p.y)<.8&&hyp(b.P[0]-p.x,b.P[2]-p.z)<1.15&&!w.people.some(a=>a.spot&&hyp(a.x-b.P[0],a.z-b.P[2])<.55&&b!==w.rope))try_('small',{label:'Pull the rope',go:w=>{const o=BIG[1-b.n],q=o.P?hyp(o.P[0]-b.P[0],o.P[2]-b.P[2]):0;b.at=q?[b.P[0]+(o.P[0]-b.P[0])/q*.58,b.P[2]+(o.P[2]-b.P[2])/q*.58]:[p.x,p.z];p.vx=p.vz=0;if(w.rope!==b){w.rope=b;b.m=0;const c=corner(b,p);if(c){c[2]=p.vis;w.look=from(c);if(H.cs){H.cs.yaw=Math.atan2((b.P[2]+b.at[1])/2-c[1],(b.P[0]+b.at[0])/2-c[0]);H.cs.pitch=-.32}}}b.idle=0;pull(b);hear('tug',p.x,p.z,1)}},b.P[0],p.y,b.P[2],1.5,-1.3)});
// both hands on the rope, up with it and down with it. When the bell's really going it takes your heels off the floor
const low=b=>clamp(b.th*.62+(b.pull>0?.16:0),-.62,.8);
H.BODY.push((w,t,dt)=>{const b=w.rope;if(!b)return null;const m=b.m=Math.min(1,(b.m||0)+dt*4),y=-low(b),g=Math.PI/2+Math.atan2(clamp(1.8+y,.85,2.05)-1.36,.46),up=clamp(.35+y*1.15,-.6,1.05),lift=Math.max(0,-b.th-.62)*.35;return{f:.06,y:lift,tilt:0,r:16,hard:1,ar:[(g+.1)*m,(g-.1)*m],el:[.05,.05],ax:[-.24,-.24],lean:-.1-clamp(-up,0,1)*.32,th:[clamp(-up,0,1)*.6,clamp(-up,0,1)*.5],kn:[-clamp(-up,0,1)*1.0,-clamp(-up,0,1)*.9],head:.18+up*.15}});
W.LIVE.push(K=>w=>{for(const b of BIG){if(b.qb&&b.qb.M&&(b.th!==b.t0)){const M=b.qb.M;M.quaternion.setFromAxisAngle(b.qb.ax,b.th*b.qb.s);M.updateMatrix();M.matrixWorldNeedsUpdate=true}if(b.qr&&b.qr.M){const M=b.qr.M,y=b.qr.P[1]-low(b);if(M.position.y!==y){M.position.y=y;M.updateMatrix();M.matrixWorldNeedsUpdate=true}}b.t0=b.th}});
// bronze: a hum an octave down, the note, a minor third, a fifth, the octave, and what's above, each dying at its own pace. Far off only the low of it comes over the roofs
const bronze=f=>{const s=(g,n,v,K)=>{const p=root.GAME&&root.GAME.w?root.GAME.w.p:null,d=p?hyp(p.x-AT[0],p.z-AT[1]):10,cut=K.filt('lowpass',clamp(5200*Math.exp(-d/150),420,5200),.3,g);for(const[r,a,l]of[[.5,.32,9],[1,.42,6.5],[1.19,.3,4.6],[1.5,.16,3.2],[2,.34,3.6],[2.52,.12,1.9],[3.01,.12,1.4],[4.1,.07,.9]]){const o=K.ac.createOscillator(),e=K.amp(0,cut);o.frequency.value=f*r*(1+(r>1?.0011:0));e.gain.setValueAtTime(0,n);e.gain.linearRampToValueAtTime(a*v*.34,n+.006);e.gain.exponentialRampToValueAtTime(.0004,n+l);o.connect(e);o.start(n);o.stop(n+l+.05)}K.puff(cut,n,.03,.12*v,2600,'bandpass',.8)};s.far=950;return s};
H.SOUND.bell0=bronze(147);H.SOUND.bell1=bronze(196);H.SOUND.tug=(g,n,v,K)=>{K.puff(g,n,.16,.06,900,'bandpass',.9);K.thud(g,n+.1,70,.12,.2)};
root.BELLS={BIG,pull,find,swing,TIMES};
})(typeof window!=='undefined'?window:globalThis);
