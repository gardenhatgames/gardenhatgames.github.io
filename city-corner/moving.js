// Moving day: five houses a day, somewhere in the city. A van at the curb in the morning, two who carry, somebody who's moving in, boxes along the wall, a couch that won't go through the door.
// It goes by the clock and the date, whether anybody's there or not. Far away nothing is moved or drawn; come near and it's as far along as the hour says.
(function(root){
'use strict';
const W=root.WORLD,T=root.TOUCH,D=root.MOVERS;if(!W||!T||!D||!W.INS)return;const C=W.CITY,I=W.INS,{hyp,clamp}=C,{F0}=W,FH=I.FH,rnd=Math.random;
// house : how wide its pavement is : how far along the van stands from the door : which side of the door the boxes go. Found by tools/find-moving.js: a flat on the first floor up with nobody written for it, room at the curb, nothing in the way
const AT='b56.6:2.15:4.6:-1:u1a b59.2:2.15:-4.6:-1 b61.6:2.1:-4.6:-1 b64.3:2.1:4.6:-1 +b73.2:2.1:-4.6:1 b73.5:2.15:-4.6:1:u1a b80.0:2.15:4.6:1 b112.0:2.1:4.6:-1 b118.2:2.05:-4.6:-1 +b122.6:2.15:4.6:1 b128.3:2.05:-4.6:1 b129.6:2:-4.6:1:u1a b142.15:2.1:-4.6:-1 b145.2:2.1:-4.6:1:u1a +b145.12:2.1:-4.6:-1:u1a +b146.7:2.1:-4.6:1 b148.2:2.1:-4.6:-1 +b148.4:2.15:-4.6:1:u1a +b148.5:2.15:-4.6:1:u1a b150.3:2.1:-4.6:1:u1a b150.4:2.15:-4.6:-1 b151.1:2.15:-4.6:-1:u1a b152.3:2.15:-4.6:-1:u1a b152.17:2.1:4.6:-1:u1a b155.9:2.15:-4.6:-1:u1a b155.12:2.15:-4.6:1:u1a b159.0:2.15:-4.6:1:u1a b162.3:2.15:-4.6:1 b167.5:2.1:-4.6:-1 +b168.10:2.1:4.6:-1 b170.1:2.15:-4.6:-1 +b171.2:2.15:-4.6:-1:u1a b175.8:2.1:-4.6:-1:u1a +b178.0:2.1:4.6:-1 b179.9:2.1:-4.6:-1 b216.0:2.15:-4.6:-1:u1a b218.5:2.1:-4.6:1 b218.6:2.15:4.6:-1 b219.4:2.1:-4.6:1 b222.2:2.1:7.4:1 b431.7:2.05:-4.6:1:u1a b432.4:2.15:-4.6:1 b444.1:2.15:-4.6:-1 b445.7:2.1:-4.6:-1 b456.10:2.15:-4.6:1 b478.4:2.15:-4.6:1 b483.2:2.15:-4.6:-1 b488.1:2.15:-4.6:1 +b515.0:1.95:-4.6:1:u1a +b515.5:1.95:-4.6:1 b516.15:1.95:-4.6:1 b543.9:2.15:4.6:1 b544.9:2.15:-4.6:1 b545.8:2.15:-4.6:-1 b546.0:2.15:-4.6:-1 b564.2:2.15:-4.6:1 b571.6:2.15:-4.6:-1 b571.11:2.2:-4.6:1 b572.0:2.1:-4.6:1:u1a b573.9:2.15:-4.6:-1:u1a b576.8:2.1:-4.6:1 b580.5:2.15:-4.6:-1 b584.5:2.1:-4.6:1 b652.18:2:4.6:-1 +b654.1:2.1:-7.4:-1 +b690.2:1.95:4.6:1 b691.0:1.95:-4.6:1 +b692.1:1.85:-4.6:1:u1a b701.2:2.15:-4.6:1 +b701.3:2.1:-4.6:-1 +b701.6:2.15:-4.6:-1 +b707.6:2.15:-4.6:-1 +b715.3:2.05:-4.6:-1 +b715.11:2.15:-4.6:1:u1a +b733.3:2.15:4.6:-1 b733.6:2.05:-4.6:-1'.split(' ').map(s=>{const[id,k,du,ps,un]=s.split(':');return{id:id.replace('+',''),road:id[0]==='+',k:+k,du:+du,ps:+ps,un:un||'u1'}});
let byId=null;const lots=()=>{if(byId)return;byId=new Map();const S=new Set(AT.map(a=>a.id));for(const b of C.BLOCKS)for(const l of b.lots)if(S.has(l.id))byId.set(l.id,l);for(const a of AT){a.l=byId.get(a.id);if(!a.l)continue;const[p,q]=a.l.c;a.x=(p[0]+q[0])/2;a.z=(p[1]+q[1])/2}for(let i=AT.length;i--;)if(!AT[i].l)AT.splice(i,1)};
const N=11,KIND=['box','box','chair','box','basket','box','box','box','box','box','box'];
// the houses of a day: one of them in the streets around the start, the others wherever
const days=new Map();function on(d){if(days.has(d))return days.get(d);lots();const R=T.dice('move',d),L=[],near=AT.filter(a=>hyp(a.x,a.z)<250),cr=[0,1,2,3,4];for(let i=4;i>0;i--){const j=R()*(i+1)|0;[cr[i],cr[j]]=[cr[j],cr[i]]}
 for(let j=0,n=0;j<5&&n<300;n++){const A=j?AT:near,a=A[R()*A.length|0];if(!a.road&&R()<.55||L.some(m=>hyp(m.a.x-a.x,m.a.z-a.z)<(n<200?230:120)))continue;const q=T.dice('mv',d,a.id);q();L.push({a,d,j,crew:cr[j],ten:((d*5+j)%D.tenants.length+D.tenants.length)%D.tenants.length,sh:q()*.9,up:q()<.85,say:q()*3|0,gone:q()<.5?20+q()*3:31,key:null});j++}
 if(days.size>6)days.clear();days.set(d,L);return L}
// the hours of it
const h_=m=>({come:8.1+m.sh,un:i=>8.5+m.sh+i*.2,ca:i=>i<4?9+m.sh+i*.55:14.9+m.sh+(i-4)*.3,couch:11.4+m.sh,free:13.9+m.sh,lunch:14.75+m.sh,back:14.9+m.sh+.1,end:17.2+m.sh});
/* ---------- the place: the street, the hall, the stairs, the flat ---------- */
function lay(m){const l=m.a.l,B=I.open(l);if(!B)return null;const[a,e]=l.c,L=hyp(e[0]-a[0],e[1]-a[1]),ux=(e[0]-a[0])/L,uz=(e[1]-a[1])/L,ox=-uz,oz=ux,sd=B.doors.find(d=>!d.b&&d.to==='home');if(!sd)return null;
 const hall=sd.a,sh=B.rooms.find(r=>r.shaft),oth=(d,r)=>d.a===r?d.b:d.a;if(!sh)return null;const hs=hall.open.find(d=>oth(d,hall)===sh),fd=sh.open.find(d=>{const o=oth(d,sh);return o&&o.f===1&&!o.shaft&&o.unit});if(!hs||!fd)return null;
 const u=sd.u,at=(q,r)=>[a[0]+ux*q+ox*r,a[1]+uz*q+oz*r],s=Math.sign(m.a.du),k=m.a.k,G={B,sd,ux,uz,ox,oz,at,u,s,ps:m.a.ps,k,f:Math.atan2(oz,ox),fu:Math.atan2(uz,ux)};G.y0=C.isle(...at(u,.6))?T.floor(...at(u,.7)):F0;const yr=T.floor(...at(u+m.a.du*.7,k+1));G.ys=yr<G.y0-.3||yr>G.y0?G.y0-F0:yr;
 const P=(q,r,y)=>[...at(q,r),y],in_=(p,y)=>[...B.at(p[0],p[1]),y];
 // in through the hall and up
 const side=(d,r)=>d.n[0]*((r.bb[0]+r.bb[1])/2-d.u)+d.n[1]*((r.bb[2]+r.bb[3])/2-d.v)>0?1:-1,by=(d,r,q)=>{const z=side(d,r);return[d.u+d.n[0]*z*q,d.v+d.n[1]*z*q]};
 const flat=B.rooms.filter(r=>r.unit===oth(fd,sh).unit);for(const r of[hall,sh,...flat])if(!r.shaft)I.furnish(r);
 const tidy=L=>{const o=[];for(const p of L)if(!o.length||hyp(p[0]-o[o.length-1][0],p[1]-o[o.length-1][1])>.12)o.push(p);return o},thin=L=>{const o=[L[0]];for(let i=1;i<L.length-1;i++){const p=o[o.length-1],a=Math.atan2(L[i][1]-p[1],L[i][0]-p[0]),b=Math.atan2(L[i+1][1]-L[i][1],L[i+1][0]-L[i][0]);if(Math.abs(T.wrap(a-b))>.05||hyp(L[i][0]-p[0],L[i][1]-p[1])>1.2)o.push(L[i])}o.push(L[L.length-1]);return o};
 const h1=I.passes(hall,[[u,.42],by(hs,hall,.42)]);if(!h1)return null;const way=[in_([u,.05],sd.y),...thin([[u,.42],...h1,by(hs,hall,.42)]).map(p=>in_(p,hall.y))];
 const S=B.steps.filter(q=>!q.thin&&q.f===0&&(q.u0+q.u1)/2>sh.bb[0]-.1&&(q.u0+q.u1)/2<sh.bb[1]+.1&&(q.v0+q.v1)/2>sh.bb[2]-.1&&(q.v0+q.v1)/2<sh.bb[3]+.1&&q.y1>B.y0+.02&&q.y1<B.y0+FH+.02).sort((p,q)=>p.y1-q.y1);if(S.length<8)return null;
 const mid=q=>[(q.u0+q.u1)/2,(q.v0+q.v1)/2],w0=way.length;way.push(in_(by(hs,sh,.3),hall.y));
 S.forEach((q,i)=>{const big=Math.max(q.u1-q.u0,q.v1-q.v0)>1.3,p=mid(q);if(big&&i){const a=mid(S[i-1]),b=S[i+1]?mid(S[i+1]):p,al=Math.abs(p[0]-a[0])<Math.abs(p[1]-a[1]);way.push(in_(al?[a[0],p[1]]:[p[0],a[1]],q.y1),in_(al?[b[0],p[1]]:[p[0],b[1]],q.y1))}else way.push(in_(p,q.y1))});
 way.push(in_(by(fd,sh,.35),fd.y));const w1=way.length;
 // through the flat to the room with the most floor
 const first=oth(fd,sh),from=new Map([[first,null]]),Q=[first];while(Q.length){const r=Q.shift();for(const d of r.open){const o=oth(d,r);if(o&&o.unit===first.unit&&!from.has(o)&&!o.shaft&&Math.abs(d.y-r.y)<.3){from.set(o,[r,d]);Q.push(o)}}}
 const order=[...from.keys()].filter(r=>/living|one|bed|kitchen/.test(r.use)).sort((p,q)=>(q.use==='living'||q.use==='one'?50:0)+q.area-((p.use==='living'||p.use==='one'?50:0)+p.area));let ok=false;
 for(const r of order){const H=I.Hand(r,T.dice('pile',l.id));let q=null;const cells=[];for(const w of[1.5,1,.5,.5,.5]){if(cells.length>=3)break;const e=H.put({w,d:.5,h:1.3,solid:false,draw(){}},{});if(!e||!e.pu)continue;const n=Math.round(w/.5);if(!q){q=e;q.cols=n}for(let i=0;i<n;i++)cells.push(B.at(...e.pu(.25+i*.5,.25)))}if(cells.length<2)continue;const ch=[];for(let o=r;from.get(o);o=from.get(o)[0])ch.unshift(from.get(o));const W_=[];let p=by(fd,first,.42),here=first,bad=false;for(const[a,d]of ch){const g=I.passes(a,[p,by(d,a,.42)]);if(!g){bad=true;break}W_.push(...thin([p,...g,by(d,a,.42)]).map(e=>in_(e,a.y)));p=by(d,oth(d,a),.42);here=oth(d,a)}if(bad)continue;const e=q.pu(q.cols*.25,.5+.36),g=I.passes(r,[p,e]);if(!g)continue;W_.push(...thin([p,...g]).map(e=>in_(e,r.y)));way.push(...W_);const c=q.pu(q.cols*.25,.25);G.heap={x:B.at(...c)[0],z:B.at(...c)[1],y:r.y,cols:cells.length,p:i=>cells[i],room:r};if(m.up){const z=H.put({w:.92,d:.86,h:1.9,solid:false,draw(){}},{});if(z&&z.pu){const e=B.at(...z.pu(.46,.43));G.nook={x:e[0],z:e[1],y:r.y,f:Math.atan2(uz,ux)}}else m.up=false}G.heap.f=(p=>Math.atan2(p[1]-G.heap.z,p[0]-G.heap.x))(B.at(...q.pu(q.cols*.25,1)));m.key=l.id+'/'+first.unit;ok=true;break}
 if(!ok)return null;
 G.in=tidy(way);G.st=[way[w0],way[w1-1]];// the stairs, where only one goes at a time
 // outside
 const tail=u+m.a.du-s*3.3;G.van={x:at(u+m.a.du,k+1.32)[0],z:at(u+m.a.du,k+1.32)[1],f:s>0?G.fu:G.fu+Math.PI};G.tail=P(tail-s*.55,k+1.3,G.ys);G.curb=P(tail-s*.6,k-.28,G.y0);G.door=P(u,.62,G.y0);G.pile=P(u+G.ps*1.4,.98,G.y0);G.slot=i=>at(u+G.ps*(.98+i*.5),.33);G.chair=at(u+G.ps*2.5,.36);G.by=[P(u+G.ps*2.9,1.15,G.y0),P(u-G.ps*.95,.5,G.y0),P(tail-s*.2,k-.35,G.y0)];G.sofa=at(u+G.ps*3.62,.5);G.cab=P(u+m.a.du+s*2.4,k-.2,G.y0);G.mid=at(u,1);
 return G}
/* ---------- driving in and off ---------- along the street for as far as a van fits; where it doesn't get out of sight that way, it comes and goes while nobody looks */
const hit=(x,z)=>{if(C.isle(x,z))return true;for(const o of C.near(x,z)){if(o.y1-o.y0<.3||o.deck)continue;const dx=x-o.x,dz=z-o.z;if(o.r!==undefined?hyp(dx,dz)<o.r+.12:Math.abs(dx*o.c+dz*o.s)<o.hx+.12&&Math.abs(dz*o.c-dx*o.s)<o.hz+.12)return true}return false},wide=(x,z,f)=>{const c=Math.cos(f),s=Math.sin(f);for(const v of[-1.25,0,1.25])if(hit(x-s*v,z+c*v))return false;return true};
function lane(x,z,f){const P=[[x,z,f]];let L=0;while(L<88){let b=null,bs=-1e9;for(let a=-.3;a<=.301;a+=.05){const g=f+a;let n=0;for(let r=.8;r<=8;r+=.8){if(!wide(x+Math.cos(g)*r,z+Math.sin(g)*r,g))break;n++}if(n>3&&n-Math.abs(a)*4>bs){bs=n-Math.abs(a)*4;b=a}}if(b===null)break;f+=b*.5;x+=Math.cos(f)*.8;z+=Math.sin(f)*.8;L+=.8;P.push([x,z,f])}return L>45?P:null}
const lanes=G=>{if(G.off===undefined){const f=G.van.f;G.off=lane(G.van.x,G.van.z,f);const b=lane(G.van.x,G.van.z,f+Math.PI);G.inn=b&&b.reverse().map(q=>[q[0],q[1],q[2]+Math.PI])}return G};
function drive(w,M,dt){const D_=M.dr,P=D_.P,p=w.p,at=M.vp,c=Math.cos(at.f),s=Math.sin(at.f);let v=Math.min(5.5,D_.off?9:.5+(P.length*.8-D_.s)*.45);const ahead=(x,z)=>{const dx=x-at.x,dz=z-at.z,f=dx*c+dz*s,l=Math.abs(dz*c-dx*s);return f>0&&f<4.2+D_.v*.9&&l<1.7};if(ahead(p.x,p.z)||(w.passers||[]).some(q=>ahead(q.x,q.z)))v=0;D_.v+=clamp(v-D_.v,-dt*5,dt*1.6);D_.s+=D_.v*dt;const i=Math.min(P.length-2,Math.floor(D_.s/.8)),t=clamp(D_.s/.8-i,0,1),a=P[i],b=P[i+1];at.x=a[0]+(b[0]-a[0])*t;at.z=a[1]+(b[1]-a[1])*t;at.f=a[2]+T.wrap(b[2]-a[2])*t;if((D_.n=(D_.n||0)-dt)<0){D_.n=.16;T.hear('motor',at.x,at.z,.5+D_.v*.06)}return D_.s>=(P.length-1)*.8-.05}
T.KIND.motor=(K,g,n)=>{K.puff(g,n,.3,.55,95,'lowpass',.8);K.puff(g,n+.08,.24,.16,420,'bandpass',1.2)};
/* ---------- one of them, near you ---------- */
let cur=null,lastH=null;W.MOVING={on,lay,get cur(){return cur},N};
const POSE=W.POSE;POSE.mvlift=(t,a)=>({lean:-.12,ar:[.62,.62],el:[.75,.75],y:-.03});POSE.mvhip=()=>({ar:[-.35,-.35],el:[1.35,1.35]});POSE.mvpoint=(t,a)=>({ar:[1.1+Math.sin(t*1.3)*.12,.1],el:[.25,.3]});POSE.mvwall=()=>({lean:.12,ar:[.5,.45],el:[1.5,1.45]});
W.HOLDS.lamp=(tb,G)=>{tb(G,-.35,-.31,.13,.13,.13,.13,0x3a3a40);tb(G,-.31,.35,.015,.015,.015,.015,0x3a3a40);tb(G,.3,.62,.2,.2,.12,.12,0xe8d9b0)};
function begin(w,m,h){const G=lay(m);if(!G)return null;const H=h_(m),M={m,G,H,un:0,ca:0,out:[],flat:[],who:[],couch:'van',cs:0,roll:0,van:false,over:false,t:0,chatT:3,said:0,trouble:0};m.G=G;
 if(h>=H.come&&h<H.end+1.2||h<H.come){M.van=h>=H.come&&h<H.end+.5}
 let u=0;while(u<N&&h>=H.un(u)+.15)u++;let c=0;while(c<N&&h>=H.ca(c)+.55)c++;c=Math.min(c,u);M.un=u;M.ca=c;// what is out on the pavement, bottom first; what came off it went up
 for(let i=0;i<u;i++)M.out.push(i);for(let i=0;i<c;i++)M.flat.push(M.out.splice(pick(M),1)[0]);
 if(h>=H.couch+.35)M.couch=h<H.free?'stuck':m.up?'up':'out';if(M.couch==='stuck')M.cs=0;
 if(M.van){crew(w,M);M.who.forEach((a,i)=>{const p=i===2?G.by[0]:i?G.tail:G.door;set(a,p)});if(M.couch==='stuck')hold(w,M)}M.over=!M.van;return M}
// the topmost, and the light things first
const pick=M=>{const L=M.out;for(let i=0;i<L.length;i++)if(KIND[L[i]]==='basket')return i;for(let i=0;i<L.length;i++)if(KIND[L[i]]==='chair')return i;return L.length-1};
const set=(a,p)=>{a.x=p[0];a.z=p[1];a.y=p[2]};
function crew(w,M){const c=D.crews[M.m.crew];c.two.forEach((v,i)=>M.who.push(T.put(w,'mv:'+M.m.j+':'+i,v,{role:i,own,M,st:'idle',t:rnd()*2})));M.who.push(T.put(w,'mv:'+M.m.j+':t',D.tenants[M.m.ten],{role:2,own,M,st:'idle',t:1}))}
// both have the couch: where it is on its way, and so where they are
const CW=[[0,0]];
function hold(w,M){const G=M.G,[a,b]=M.who;for(const q of[a,b]){q.st='couch';q.way=[];q.hold=null;q.mode='stuck'}}
function couchAt(M){const G=M.G;const V=M.vp||G.van;if(M.couch==='van')return{x:V.x-Math.cos(V.f)*.1,z:V.z-Math.sin(V.f)*.1,y:G.ys+.86,f:V.f,up:0};if(M.couch==='stuck'||M.couch==='go')return M.cp;if(M.couch==='out')return{x:G.sofa[0],z:G.sofa[1],y:G.y0,f:G.fu,up:0,face:G.f};if(M.couch==='up'&&G.nook)return{x:G.nook.x,z:G.nook.z,y:G.nook.y,f:G.nook.f,up:2};return null}
const goes=(a,...p)=>{a.way=p.map(q=>q.slice());a.spot=null};
const inward=G=>[G.door,...G.in],outward=G=>[...G.in.slice().reverse(),G.door];
// only one at a time on the stairs, unless they go the same way
const onStair=(M,a)=>{const s=a.stair;return M.who.some(q=>q!==a&&q.stair&&q.stair!==s)};
function step(w,a,dt,v){const M=a.M,G=M.G,g=a.way[0];if(g&&a.up!==undefined){const[s0,s1]=G.st,A=a.up?s0:s1,B=a.up?s1:s0,is=(p,q)=>Math.abs(p[0]-q[0])<.02&&Math.abs(p[1]-q[1])<.02&&Math.abs(p[2]-q[2])<.02;if(is(g,A)&&!a.stair){const other=M.who.some(q=>q!==a&&q.stair&&q.stair!==(a.up?1:-1));if(other){a.sp=0;return false}a.stair=a.up?1:-1;a.last=B}}
 const done=T.walk(w,a,dt,v);if(a.stair&&(done||!a.way.some(p=>p===a.lastP)&&Math.abs(a.y-a.last[2])<.05&&hyp(a.x-a.last[0],a.z-a.last[1])<.5))a.stair=0;return done}
function own(w,a,dt){const M=a.M,G=M.G,H=M.H,h=w.hour%24;if(a.st!=='couch'&&T.busy(w,a,dt))return;if(a.talk){a.sp=0;return}a.look=null;a.t-=dt;const top=a.role===2?.95:1;
 switch(a.st){
 case'idle':{// what's next for this one
  if(M.over||a.leave)return leave(w,a,dt);a.hold=null;
  if(a.role<2&&M.couch==='van'&&h>=H.couch&&M.un>=N){a.st='fetch';goes(a,G.curb,a.role?[G.tail[0]+G.ux*.35,G.tail[1]+G.uz*.35,G.ys]:[G.tail[0]-G.ux*.35,G.tail[1]-G.uz*.35,G.ys]);return}
  if(a.role<2&&h>=H.lunch&&h<H.back+.35&&M.couch!=='stuck'&&M.couch!=='go'){a.st='lunch';a.mode='lunch';const o=M.couch==='out',q=o?G.at(G.u+G.ps*(3.62+(a.role?.42:-.42)),1.12):null;goes(a,...(o?[[...q,G.y0]]:[G.curb,[G.tail[0]+G.ox*(a.role?.4:-.4)*1,G.tail[1]+G.oz*(a.role?.4:-.4),G.ys]]));return}
  if(a.role===1&&M.un<N&&h>=H.un(M.un)){a.st='get';a.mode='carry';goes(a,G.curb,G.tail);return}
  const lead=M.who.filter(q=>q.load!==undefined&&q.st!=='set').length;if(M.ca+lead<N&&M.out.length&&h>=H.ca(M.ca+lead)&&!(a.role===1&&M.un<N)&&M.couch!=='stuck'&&M.couch!=='go'){const i=pick(M);if(a.role<2||KIND[M.out[i]]!=='chair'){a.st='take';a.mode='carry';goes(a,[G.pile[0]+G.ux*(a.role-1)*.35,G.pile[1]+G.uz*(a.role-1)*.35,G.y0]);return}}
  // nothing just now: out of the way
  a.mode=M.couch==='stuck'?'stuck':'wait';const p=a.role===2?G.by[0]:a.role?G.by[2]:G.by[1];if(hyp(p[0]-a.x,p[1]-a.z)>.25&&Math.abs(a.y-p[2])<.5){if(!a.way.length)goes(a,p);step(w,a,dt)}else{a.way=[];a.sp=0;const to=M.couch==='stuck'?Math.atan2(G.door[1]-a.z,G.door[0]-a.x):a.role===1?G.van.f+Math.PI:G.f;T.turn(a,to+Math.sin(w.t*.21+a.i)*.5,dt,2);T.as(a,a.role===2?M.couch==='stuck'?'mvwall':'mvhip':'mvhip');a.look=hyp(w.p.x-a.x,w.p.z-a.z)<2.6?Math.atan2(w.p.z-a.z,w.p.x-a.x):null}return}
 case'get':if(!step(w,a,dt))return;T.turn(a,G.van.f,dt,8);a.sp=0;if(a.w1===undefined)a.w1=.8+rnd()*.6;T.as(a,'mvlift');if((a.w1-=dt)>0)return;a.w1=undefined;a.load=M.un++;a.hold=KIND[a.load];T.hear('scrape',a.x,a.z,.35);a.st='set';goes(a,G.curb,G.pile);return;
 case'set':if(!step(w,a,dt,a.q.pace*.85))return;T.turn(a,G.f+Math.PI,dt,8);a.w1=(a.w1??.5)-dt;if(a.w1>0)return;a.w1=undefined;M.out.push(a.load);a.load=undefined;a.hold=null;M.trouble=0;T.hear('box',a.x,a.z,.7);a.st='idle';M.dirty=1;return;
 case'take':if(!step(w,a,dt))return;T.turn(a,G.f+Math.PI,dt,8);a.w1=(a.w1??.7)-dt;T.as(a,'mvlift');if(a.w1>0)return;a.w1=undefined;if(!M.out.length||M.couch==='stuck'||M.couch==='go'){a.st='idle';return}a.load=M.out.splice(pick(M),1)[0];a.hold=KIND[a.load];M.dirty=1;a.st='carry';a.up=true;goes(a,...inward(G));return;
 case'carry':if(!step(w,a,dt,a.q.pace*.86*top))return;T.turn(a,G.heap.f+Math.PI,dt,8);a.w1=(a.w1??.6)-dt;if(a.w1>0)return;a.w1=undefined;M.flat.push(a.load);M.ca++;a.load=undefined;a.hold=null;M.dirty=1;T.hear('box',a.x,a.z,Math.abs(w.p.y-a.y)<1.5?.8:.25);a.st='back';a.up=false;goes(a,...outward(G));return;
 case'back':if(!step(w,a,dt,a.q.pace*top))return;a.up=undefined;a.st='idle';return;
 case'fetch':if(!step(w,a,dt))return;T.turn(a,G.van.f,dt,8);T.as(a,'mvlift');{const b=M.who[1-a.role];a.rdy=1;if(!b.rdy||a.role)return;if((a.w1=(a.w1??1.4)-dt)>0)return;a.w1=undefined;a.rdy=b.rdy=0;M.couch='go';M.goal='door';M.cs=0;M.path=coil([[G.van.x-Math.cos(G.van.f)*2.2,G.van.z-Math.sin(G.van.f)*2.2,G.ys],G.tail,[...G.at(G.u+(G.tail[0]===0?0:0)+G.s*.5,G.k-.2),G.y0],[...G.at(G.u,.95),G.y0],[...G.B.at(G.u,.05),G.sd.y],...G.in.slice(1)]);T.hear('scrape',a.x,a.z,.9);hold(w,M)}return;
 case'couch':return;// moved with the couch, both at once
 case'lunch':{const o=M.couch==='out';if(!a.sat){if(!step(w,a,dt))return;a.sat=1;a.f=o?G.f:G.van.f+Math.PI;if(o){const q=G.at(G.u+G.ps*(3.62+(a.role?.42:-.42)),.62);a.x=q[0];a.z=q[1]}else{a.x+=Math.cos(G.van.f)*.32;a.z+=Math.sin(G.van.f)*.32}T.as(a,'sit',o?.44:.78)}a.sp=0;a.sit=clamp(a.sit+dt*2.4,0,1);if(h>H.back+.3||h<H.lunch-1){a.sit=Math.max(0,a.sit-dt*4.8);if(a.sit>0)return;a.sat=0;a.hold=null;a.spot=null;if(o){a.st='idle'}else{a.st='idle';goes(a,G.curb)}}return}
 }}
// at the end of the day: the two into the cab, whoever's new up the stairs
function leave(w,a,dt){const M=a.M,G=M.G;a.hold=null;if(!a.leave){a.leave=1;a.mode='wait';if(a.role===2){a.up=true;goes(a,...inward(G))}else goes(a,...(hyp(a.x-G.tail[0],a.z-G.tail[1])<1?[G.curb]:[]),[G.cab[0]-G.ux*G.s*.5*a.role*2,G.cab[1]-G.uz*G.s*.5*a.role*2,G.y0])}if(step(w,a,dt)){if(a.role<2)T.hear('knock',a.x,a.z,.8);T.gone(w,a);M.who=M.who.filter(q=>q!==a)}}
// a way with lengths, for the couch
function coil(P){const L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+hyp(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return{P,L,end:L[L.length-1]}}
const along=(c,s)=>{s=clamp(s,0,c.end);let i=1;while(i<c.P.length-1&&c.L[i]<s)i++;const a=c.P[i-1],b=c.P[i],t=clamp((s-c.L[i-1])/((c.L[i]-c.L[i-1])||1),0,1);return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]};
function sofa(w,M,dt,h){const G=M.G,H=M.H,[a,b]=M.who;if(!a||!b||a.st!=='couch'||b.st!=='couch')return;const talk=a.talk||b.talk;
 if(M.couch==='stuck'&&!M.path){M.path=coil([[...G.at(G.u,3.2),G.y0],[...G.at(G.u,.95),G.y0],[...G.B.at(G.u,.05),G.sd.y],...G.in.slice(1)]);M.cs=null}
 const c=M.path;if(M.jam===undefined){let s=0;while(s<c.end&&hyp(along(c,s)[0]-G.B.at(G.u,.32)[0],along(c,s)[1]-G.B.at(G.u,.32)[1])>.06)s+=.05;M.jam=s}if(M.cs===null)M.cs=M.jam;
 let v=0,half=1.12;const tall=M.goal==='up';M.t+=dt;
 if(!talk){if(M.goal==='door'&&M.couch==='go'){v=.5;if(M.cs>=M.jam){M.couch='stuck';T.hear('heavy',a.x,a.z,1);M.chatT=1}}
  else if(M.couch==='stuck'){// push, breathe, turn it a little, push
   const u=M.t%6.4;M.push=u<1.1?Math.sin(u/1.1*Math.PI):0;if(u<dt*1.5){M.want=(rnd()-.5)*.5;T.hear(rnd()<.6?'scrape':'heavy',a.x,a.z,.55)}M.roll+=((M.want||0)-M.roll)*Math.min(1,dt*1.6);
   if(h>=H.free&&h<H.end+3){M.couch='go';M.goal=M.m.up?'up':'back';M.chatT=0;if(M.m.up)T.chat(w,D.crews[M.m.crew].off.map(([i,s])=>[M.who[i].id,s]));T.hear('scrape',a.x,a.z,1)}}
  else if(M.goal==='up'){v=.42;if(M.cs>=c.end-.7){M.couch='up';free(M);for(const q of[a,b]){q.st='back';q.up=false;goes(q,...outward(G))}T.hear('heavy',a.x,a.z,.5);return}}
  else if(M.goal==='back'){v=-.4;if(M.cs<=M.jam-1.9){M.couch='go';M.goal='wall';M.p0=[M.cp.x,M.cp.z,M.cp.f];M.k=0}}
  else if(M.goal==='wall'){M.k=Math.min(1,M.k+dt/5);if(M.k>=1){M.couch='out';free(M);a.st=b.st='idle';T.hear('heavy',a.x,a.z,.8);return}}}
 M.cs+=v*dt;const s=M.cs+(M.couch==='stuck'?(M.push||0)*.07:0);
 if(M.goal==='wall'){const e=M.k*M.k*(3-2*M.k),f=M.p0[2]+T.wrap((Math.abs(T.wrap(G.fu-M.p0[2]))<1.6?G.fu:G.fu+Math.PI)-M.p0[2])*e;M.cp={x:M.p0[0]+(G.sofa[0]-M.p0[0])*e,z:M.p0[1]+(G.sofa[1]-M.p0[1])*e+0,y:G.y0+.16*Math.sin(Math.PI*Math.min(1,e+.15)),f,roll:0,up:0};for(const[q,n]of[[a,1],[b,-1]]){q.x=M.cp.x+Math.cos(f)*1.15*n;q.z=M.cp.z+Math.sin(f)*1.15*n;q.y=G.y0;T.turn(q,f+(n>0?Math.PI:0),dt,6);q.sp=.28;q.gait+=.4*dt;T.as(q,'mvlift')}return}
 half=tall?.62:1.12;const A=along(c,s+half*.8),Z=along(c,s-half*.8),X=along(c,s);const f=Math.atan2(A[1]-Z[1],A[0]-Z[0]);M.cp={x:(A[0]+Z[0])/2*.5+X[0]*.5,z:(A[1]+Z[1])/2*.5+X[1]*.5,y:(A[2]+Z[2])/2+(tall?.14:.24),f,roll:M.couch==='stuck'?M.roll:0,up:tall?1:0,pitch:tall?0:Math.atan2(A[2]-Z[2],half*1.6)};
 for(const[q,n]of[[a,1],[b,-1]]){const p=along(c,s+n*(half+.08));q.x=p[0];q.z=p[1];q.y=p[2];T.turn(q,Math.atan2(M.cp.z-q.z,M.cp.x-q.x),dt,6);if(!talk||!q.talk)q.look=null;q.sp=Math.abs(v)*.6;q.gait+=Math.abs(v)*dt;q.bent=1;T.as(q,'mvlift')}
 // what's said over it
 if(M.couch==='stuck'&&(M.chatT-=dt)<0){const L=D.crews[M.m.crew].stuck,q=L[(M.said+M.m.say)%L.length];if(T.chat(w,q.map(([i,s])=>[M.who[i].id,s]))){M.said++;M.chatT=17+rnd()*14}else M.chatT=2}}
const free=M=>{for(const q of M.who){q.bent=0;q.spot=null;q.mode='wait'}M.goal=null};
/* ---------- every moment ---------- */
let tick=0;const homes=new Set();
function names(w){// whoever moved in today or yesterday is at home among the boxes in the evening
 const d=T.day(w),L=[];for(const e of[d,d-1])for(const m of on(e)){if(!m.key&&m.G===undefined){m.key=m.a.l.id+'/'+m.a.un}L.push([m,e===d])}
 const want=new Map(L.map(([m,now])=>[m.key,[m,now]]));for(const k of homes)if(!want.has(k)){delete W.MOREF[k];homes.delete(k)}
 for(const[k,[m,now]]of want){const v=D.tenants[m.ten];if(homes.has(k)){W.MOREF[k][0].hours=now?[18.4+m.sh,23.4]:[[7,9.4],[18,23.4]];continue}if(W.MOREF[k]||W.FOLKPLAN&&W.FOLKPLAN[k]!==undefined)continue;W.MOREF[k]=[{name:v.name,look:v.look,hello:v.hello,again:v.again,now:{stand:v.now.home,cook:v.now.home,sit:v.now.home,any:v.now.home},self:v.self,bye:v.bye,hours:now?[18.4+m.sh,23.4]:[[7,9.4],[18,23.4]]}];homes.add(k)}}
function end(w,M){for(const a of M.who)T.gone(w,a);M.who=[];M.G.B.keep=0;if(M.G.B.live)M.G.sd.was=0;M.G=null;M.m.G=null}
W.STEPS.push((w,dt)=>{const p=w.p,h=w.hour%24;if(w.noFolk){return}
 if(tick++%30===0){if(root.document&&I.want&&I.here<I.want)return;names(w);
  if(cur){const jump=lastH!==null&&Math.abs(h-lastH)>.4&&Math.abs(h-lastH)<23.6,day=T.day(w),off=hyp(cur.m.a.x-p.x,cur.m.a.z-p.z)>104||cur.m.d!==day&&!(cur.m.d===day-1&&h<7.4)||cur.G.B!==cur.m.a.l.I&&cur.G.B.live===0&&cur.m.a.l.I===undefined&&hyp(cur.m.a.x-p.x,cur.m.a.z-p.z)<40&&cur.was;if((jump||off)&&!cur.who.some(a=>a.talk)){end(w,cur);cur=null}}lastH=h;
  if(!cur){const d=T.day(w);for(const m of[...on(d),...(h<7.4?on(d-1):[])]){const e=hyp(m.a.x-p.x,m.a.z-p.z);if(e>92||m.bad)continue;if(m.d===d&&h<h_(m).come-.05&&e<92&&h<6)continue;const M=begin(w,m,m.d===d?h:h+24);if(!M){m.bad=1;continue}cur=M;break}}}
 const M=cur;if(!M)return;const G=M.G,B=G.B,H=M.H,hh=M.m.d===T.day(w)?h:h+24,d=hyp(G.mid[0]-p.x,G.mid[1]-p.z);
 // the van comes and goes while nobody looks
 const start=()=>{crew(w,M);M.who.forEach((a,i)=>set(a,i===2?G.by[1]:[G.cab[0]-G.ux*G.s*i*.8,G.cab[1]-G.uz*G.s*i*.8,G.y0]))};
 if(M.over&&!M.van&&hh>=H.come&&hh<H.end-1&&M.ca<N&&!M.who.length){const L=lanes(G).inn;if(!T.seen(w,G.van.x,G.van.z,4)){M.van=true;M.over=false;start()}else if(L&&(hyp(L[0][0]-p.x,L[0][1]-p.z)>58||!T.seen(w,L[0][0],L[0][1],3))){M.van=true;M.over=false;M.vp={x:L[0][0],z:L[0][1],f:L[0][2]};M.dr={P:L,s:0,v:5}}}
 if(M.dr&&drive(w,M,dt)){if(M.dr.off)M.van=false;else start();T.hear('knock',M.vp.x,M.vp.z,.7);M.dr=null;M.vp=null}
 if(M.van&&!M.over&&!M.dr&&(M.ca>=N&&hh>H.end||hh>20.5)&&M.couch!=='go'&&M.couch!=='stuck'){M.over=true}
 if(M.over&&M.van&&!M.dr&&!M.who.some(a=>a.role<2)){const L=lanes(G).off;if(!T.seen(w,G.van.x,G.van.z,4))M.van=false;else if(L){M.idle=(M.idle||0)+dt;if(M.idle>2.5){M.vp={x:G.van.x,z:G.van.z,f:G.van.f};M.dr={P:L,s:0,v:0,off:1};T.hear('knock',G.van.x,G.van.z,1)}}}
 // the door stands open while they're at it, and the house stays open for as long as somebody could see in
 const work=M.van&&!M.over&&!M.dr&&hh>H.un(0)-.1,near=d<44;B.keep=work&&near?60:0;if(work&&near&&!B.live&&B===M.m.a.l.I)I.enter(B);if(work&&B.live){M.was=1;G.sd.o=Math.min(1,G.sd.o+dt*3);G.sd.was=1}
 sofa(w,M,dt,hh);
 // a word at lunch
 if(M.who.length>1&&M.who[0].sat&&M.who[1].sat&&!M.ate&&T.chat(w,D.crews[M.m.crew].lunch.map(([i,s])=>[M.who[i].id,s])))M.ate=1;
 solid(M,hh)});
/* ---------- what stands there: for whoever walks into it, looks at it, sits on it ---------- */
let OB=[],LK=null,seat=null;const things=M=>{const q=M.out.filter(i=>KIND[i]==='box').length;return{cols:Math.min(3,q),q}};
function solid(M,hh){const G=M.G,o=[];const V=M.vp||G.van,c=Math.cos(V.f),s=Math.sin(V.f);if(M.van){o.push(C.ob(V.x,V.z,3.3,1.08,c,s,G.ys-.1,G.ys+2.95))}const{cols,q}=things(M);const ar=G.ux,as=G.uz;if(cols){const a=G.slot((cols-1)/2);o.push(C.ob(a[0],a[1],cols*.25,.24,ar,as,G.y0-.1,G.y0+.36*Math.ceil(q/cols),{nocam:1}))}if(M.out.some(i=>KIND[i]!=='box'))o.push(C.ob(G.chair[0],G.chair[1],.22,.22,ar,as,G.y0-.1,G.y0+.9,{nocam:1}));
 const K=couchAt(M);if(K&&M.couch==='out'&&hh<M.m.gone)o.push(C.ob(K.x,K.z,.88,.4,ar,as,G.y0-.1,G.y0+.44,{nocam:1}),C.ob(G.at(G.u+G.ps*3.62,.17)[0],G.at(G.u+G.ps*3.62,.17)[1],.88,.1,ar,as,G.y0-.1,G.y0+.84,{nocam:1}));else if(K&&M.couch==='stuck')o.push(C.ob(K.x-G.ux*.16,K.z-G.uz*.16,.8,.3,Math.cos(K.f),Math.sin(K.f),G.y0-.1,G.y0+.95,{nocam:1}));
 const n=M.flat.filter(i=>KIND[i]==='box').length;if(n&&G.heap&&G.B.live)for(let k=0;k<Math.min(G.heap.cols,n);k++){const a=G.heap.p(k);o.push(C.ob(a[0],a[1],.24,.24,Math.cos(G.heap.f),Math.sin(G.heap.f),G.heap.y-.1,G.heap.y+.35*Math.ceil((n-k)/G.heap.cols),{nocam:1}))}OB=o}
W.LANDS.push({id:'moving',has:(x,z)=>!!cur&&hyp(x-cur.G.mid[0],z-cur.G.mid[1])<16,h:()=>null,near:()=>cur?OB:[]});
// the couch on the pavement with its note: anybody may sit down on it
const free_=(M,h)=>M.couch==='out'&&h<M.m.gone;const NOTE=["A piece of cardboard on the couch. FREE. IT WORKS. IT JUST DIDN'T FIT.","It's a good couch. One arm has teeth marks low down.","Somebody has turned the note over and written THANK YOU, NOT TODAY."],BOX=["KITCHEN, it says on this side. On the other side it says KITCHEN crossed out, BATH.","Tape, more tape, and a phone number that isn't in this city.","The top one is open. Coat hangers and one boot.","THIS WAY UP, with an arrow. It isn't."],VAN=["Blankets, a strap, a broom. It smells of other people's cupboards.","A row of pencil marks inside the door. They count something."],CARD=["Flattened boxes against the wall. Somebody has moved in.","KITCHEN, says the one in front."];
const look=(x,y,z,t,r,on)=>({x,y,z,t,r,off:w=>!cur||!on(cur,cur.m.d===T.day(w)?w.hour%24:w.hour%24+24)});
W.STEPS.push(w=>{if(tick%30!==2)return;const M=cur;if(LK&&(!M||LK.M!==M)){for(const q of LK.L){const i=W.LOOKS.indexOf(q);if(i>=0)W.LOOKS.splice(i,1)}LK=null}if(M&&!LK){const G=M.G,g=(u,r,y)=>{const e=G.at(u,r);return[e[0],y||G.y0,e[1]]};LK={M,L:[look(...g(G.u+G.ps*3.62,.55),NOTE,1.7,(M,h)=>free_(M,h)&&h>M.H.back+.5&&!w.p.sit),look(...g(G.u+G.ps*1.45,.4),BOX,1.6,M=>M.out.length>1),look(G.tail[0],G.y0,G.tail[1],VAN,1.5,M=>M.van&&M.un>3),look(...g(G.u+G.ps*1.4,.3),CARD,1.5,(M,h)=>!M.van&&M.ca>=N)]};W.LOOKS.push(...LK.L)}
 const on_=M&&free_(M,M.m.d===T.day(w)?w.hour%24:w.hour%24+24)&&!M.who.some(a=>a.sat);if(seat&&(!on_||seat.M!==M)){if(w.p.sit!==seat){const i=W.SEATS.indexOf(seat);if(i>=0)W.SEATS.splice(i,1);seat=null}}if(on_&&!seat){const e=M.G.at(M.G.u+M.G.ps*3.4,.6);seat={id:'mvsofa',x:e[0],y:M.G.y0,z:e[1],h:.44,f:M.G.f,sq:1,M};W.SEATS.push(seat)}});
/* ---------- drawing ---------- */
W.LIVE.push(K=>{const{THREE,scene,node,part,tb}=K,m={},mt=k=>m[k]||(m[k]=K.mat(true));let van=null,vc=-1,sofa_=null,heaps={};const UP=0;
 const CARDB=[0xc9a06a,0xbd945e,0xd2ac78,0xb98d58];
 const box=(G,x,y,z,a,i,k)=>{const q=T.hash('b'+i),w=.2+(q%5)*.008,d=.225+(q>>4)%4*.009,h=.33+(q>>7)%3*.012,c=CARDB[q%4],n=G.p.length/3;tb(G,0,h,d,w,d,w,c);tb(G,h,h+.004,d,.035,d,.035,0xe6d3ae);if(q&64)tb(G,.1,.22,d+.003,.09,d+.003,.09,0xe9dcc3);turn(G,n,a+((q>>9)%7-3)*.02,x,y,z);return h};
 const turn=(G,n,a,x,y,z)=>{const c=Math.cos(a),s=Math.sin(a);for(let i=n;i<G.p.length/3;i++){for(const[A,t]of[[G.p,1],[G.n,0]]){const X=A[i*3],Z=A[i*3+2];A[i*3]=X*c-Z*s+(t?x:0);A[i*3+2]=X*s+Z*c+(t?z:0);if(t)A[i*3+1]+=y}}};
 const chairG=G=>{const c=0x9a6b48;tb(G,.43,.48,.22,.22,.22,.22,c);for(const x of[-.18,.18])for(const z of[-.18,.18])tb(G,0,.43,.022,.022,.022,.022,0x835b3d,{x,z});for(const z of[-.18,.18])tb(G,.48,.95,.022,.022,.022,.022,0x835b3d,{x:-.2,z});for(const y of[.6,.8])tb(G,y,y+.09,.012,.2,.012,.2,c,{x:-.2})};
 const basketG=(G,y)=>{tb(G,y,y+.26,.2,.27,.24,.32,0xc9a06a);tb(G,y+.26,y+.34,.2,.27,.14,.2,0xf6f0e2);tb(G,y+.28,y+.37,.1,.1,.06,.06,0x9cc3c9,{x:.05,z:.1})};
 const letters=(G,str,s,x,y,z,sg,c)=>{let w=0;const L=[...str].map(ch=>{const q=C.glyph(ch);w+=q.n+1;return q});let X=-(w-1)*s/2;for(const q of L){for(const[k,r,n,h]of q.out){const a=x+sg*(X+(k+n/2)*s);tb(G,y+(5-r-h)*s,y+(5-r)*s-s*.08,n*s/2-s*.04,.004,n*s/2-s*.04,.004,c,{x:a,z})}X+=(q.n+1)*s}};
 function mkVan(q){const mm=mt('van'),R=node(scene),c=q.c,d=0x2b2d33,in_=0xb9ad98;R.add(part(mm,G=>{tb(G,.78,.86,2.25,1.05,2.25,1.05,0x6b5a48,{x:-1.05});for(const s of[-1,1]){tb(G,.7,2.9,2.25,.025,2.25,.025,c,{x:-1.05,z:s*1.045});tb(G,.86,2.84,2.2,.01,2.2,.01,in_,{x:-1.05,z:s*1.01});tb(G,.72,2.86,.5,.03,.5,.03,c,{x:-2.8,z:s*1.11});tb(G,1.2,1.3,.02,.1,.02,.1,0xb02a22,{x:-3.31,z:s*.95,glow:0xd02a1a})}tb(G,2.86,2.94,2.27,1.07,2.27,1.07,c,{x:-1.05});tb(G,.7,2.86,.03,1.03,.03,1.03,in_,{x:1.17});tb(G,.5,.78,3.1,.5,3.1,.5,d);tb(G,.62,.78,.06,1.05,.06,1.05,d,{x:-3.28});
   tb(G,.42,1.25,.98,1.0,.98,1.0,c,{x:2.3});tb(G,1.25,2.15,.78,.98,.52,.92,0x7f9ca6,{x:2.1,tx:-.16});tb(G,2.12,2.22,.6,.94,.56,.9,c,{x:1.95});for(const s of[-1,1]){tb(G,1.25,2.14,.06,.02,.05,.02,c,{x:1.62,z:s*.985,tz:-s*.05});tb(G,.62,.8,.03,.16,.03,.16,0xfff3cf,{x:3.27,z:s*.72,glow:0xffe2a0});tb(G,1.35,1.65,.03,.09,.03,.09,d,{x:2.75,z:s*1.14})}tb(G,.4,.58,.06,1.02,.06,1.02,0x8d9296,{x:3.3});
   for(const s of[-1,1]){letters(G,q.t.replace(/ .*/,''),.085,-1.05,1.95,s*1.074,-s*-1,c===0xe6e0d0?0x5a5248:0xf6f0e2);letters(G,q.t.replace(/^\S+ /,''),.05,-1.05,1.5,s*1.074,-s*-1,c===0xe6e0d0?0x5a5248:0xf6f0e2)}
   for(const x of[-2.1,2.2])for(const s of[-1,1])for(let i=0;i<8;i++){const a=i/8*Math.PI*2+.39;tb(G,.42+Math.sin(a)*.27-.13,.42+Math.sin(a)*.27+.13,.13,.12,.13,.12,0x24252a,{x:x+Math.cos(a)*.27,z:s*.92});if(!i)tb(G,.3,.54,.12,.125,.12,.125,0xa9adb0,{x,z:s*.92})}}));return R}
 function mkSofa(){const mm=mt('sofa'),R=node(scene),q=node(R),c=0x7d6b8a,e=0x6d5c79,l=0x8d7a9a;q.add(part(mm,G=>{tb(G,.12,.3,.86,.38,.86,.38,e);for(const s of[-1,1]){tb(G,.3,.44,.36,.31,.35,.3,l,{x:s*.365,z:.05});tb(G,.14,.62,.09,.4,.085,.39,c,{x:s*.79});for(const z of[-.3,.3])tb(G,0,.12,.025,.025,.03,.03,0x3a2a20,{x:s*.76,z})}tb(G,.3,.84,.72,.09,.7,.07,c,{z:-.3,tz:-.05})}));const n=node(R);n.add(part(mm,G=>{tb(G,.45,.46,.14,.1,.14,.1,0xd2ac78,{x:.36,z:.1});tb(G,.461,.463,.1,.012,.1,.012,0x3a2a20,{x:.36,z:.07});tb(G,.461,.463,.08,.012,.08,.012,0x3a2a20,{x:.36,z:.12})}));return{R,q,n}}
 const heap=(k,sig,fn,x,y,z)=>{let h=heaps[k];if(!h||h.sig!==sig){if(h){scene.remove(h.R);h.R.traverse(o=>{if(o.geometry)o.geometry.dispose()})}h=heaps[k]={sig,R:null};const R=node(scene);R.add(part(mt(k),fn));h.R=R}h.R.visible=true;K.litBy(mt(k),x,y,z)};
 return(w,t,dt)=>{for(const k in heaps)heaps[k].R.visible=false;if(van)van.visible=false;if(sofa_)sofa_.R.visible=false;const M=cur;if(!M||K.sealed())return;const G=M.G,p=w.p,d=hyp(G.mid[0]-p.x,G.mid[1]-p.z);if(d>95)return;const hh=M.m.d===T.day(w)?w.hour%24:w.hour%24+24;
  if(M.van){if(vc!==M.m.crew){if(van){scene.remove(van);van.traverse(o=>{if(o.geometry)o.geometry.dispose()})}van=mkVan(D.crews[M.m.crew]);vc=M.m.crew}van.visible=true;const V=M.vp||G.van;van.position.set(V.x,G.ys,V.z);van.rotation.y=-V.f;K.litBy(mt('van'),V.x,G.ys+.5,V.z)}
  const near=d<52,c=couchAt(M);if(near&&c&&!(c.up===2&&(d>24||Math.abs(p.y-c.y)>2.6))&&!(M.couch==='out'&&hh>=M.m.gone)&&(M.couch!=='van'||M.van)){if(!sofa_)sofa_=mkSofa();const S=sofa_;S.R.visible=true;S.R.rotation.order='YZX';S.R.position.set(c.x,c.y,c.z);S.R.rotation.y=c.face!==undefined?-(c.face-Math.PI/2):-c.f;S.q.position.set(0,0,0);S.q.rotation.set(0,0,0);if(c.up){S.q.rotation.z=Math.PI/2;S.q.position.set(.42,.88,0)}else{S.q.rotation.x=c.roll||0;S.R.rotation.z=c.pitch||0}if(c.up)S.R.rotation.z=0;S.n.visible=M.couch==='out'&&hh>M.H.back+.5;K.litBy(mt('sofa'),c.x,c.y+.3,c.z)}
  if(!near)return;
  // on the pavement
  if(M.out.length)heap('out',M.m.j+'/'+M.m.d+':'+M.out.join(),g=>{const B=M.out.filter(i=>KIND[i]==='box'),y=[0,0,0];const a=G.fu+Math.PI/2;B.forEach((i,n)=>{const k=n%3,e=G.slot(k);y[k]+=box(g,e[0],G.y0+y[k],e[1],a,i)});const ch=M.out.some(i=>KIND[i]==='chair'),n=g.p.length/3;if(ch)chairG(g);if(M.out.some(i=>KIND[i]==='basket'))basketG(g,ch?.48:0);turn(g,n,G.f,G.chair[0],G.y0,G.chair[1])},G.pile[0],G.y0,G.pile[1]);
  // in the van
  if(M.van&&M.un<N)heap('in',M.m.j+'/'+M.m.d+':'+M.un,g=>{let n=0;const c=1,s=0,y={};for(let i=N-1;i>=M.un;i--){const k=n%4,r=(n/8|0),b=-1.55-r*.5,z=-.72+k*.48,q=k+':'+r;if(KIND[i]==='box'){y[q]=(y[q]||0)+box(g,c*b-s*z,.86+(y[q]||0),s*b+c*z,0,i)}n++}},G.van.x,G.ys+.9,G.van.z);if(heaps.in&&heaps.in.R.visible){const V=M.vp||G.van;heaps.in.R.position.set(V.x,G.ys,V.z);heaps.in.R.rotation.y=-V.f}
  // upstairs
  if(M.flat.length&&G.heap&&d<24&&Math.abs(p.y-G.heap.y)<2.6)heap('up',M.m.j+'/'+M.m.d+':'+M.flat.join()+M.couch,g=>{const y=[0,0,0],cl=G.heap.cols;let n=0;for(const i of M.flat){if(KIND[i]!=='box')continue;const k=n++%cl,e=G.heap.p(k);y[k]+=box(g,e[0],G.heap.y+y[k],e[1],G.heap.f+Math.PI/2+Math.PI/2,i)}},G.heap.x,G.heap.y,G.heap.z);
  // and when they've gone: cardboard, flat, against the wall
  if(!M.van&&M.ca>=N)heap('card',M.m.j+'/'+M.m.d,g=>{for(let i=0;i<5;i++){const n=g.p.length/3,q=T.hash('f'+i+M.m.d);tb(g,0,.62+(q%5)*.05,.34+(q>>4)%4*.04,.008,.34+(q>>4)%4*.04,.008,CARDB[q%4],{tz:-.13});const e=G.at(G.u+G.ps*(1.35+((q>>7)%5-2)*.05),.2+i*.024);turn(g,n,G.fu+Math.PI*0,e[0],G.y0,e[1])}},G.pile[0],G.y0,G.pile[1])}});
})(typeof window!=='undefined'?window:globalThis);
