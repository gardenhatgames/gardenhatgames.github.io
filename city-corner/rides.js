// The fair out in the field behind the crossroads: the ground it stands on, the people who come for it, and what every ride and game there shares.
// Open when the fair is (W.MK.fair, market.js). It goes on whether you're there or not; on the other days it's shut, and under its covers.
// FG: at(u,v) a point in the world, u to the right as you come in from the lane, v into the field; put(u,v,turn) a place of its own; Ride: who is on it; pen: boxes and bars; lamps: lit only while it's open.
(function(root){
'use strict';
const W=root.WORLD,C=W&&W.CITY,MK=W&&W.MK,M=root.MARKET;if(!C||!MK||!M||!root.HANDS)return;
const hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,TAU=Math.PI*2,wrap=a=>{a%=TAU;return a>Math.PI?a-TAU:a<-Math.PI?a+TAU:a},rnd=Math.random,pick=L=>L[rnd()*L.length|0];
for(const k of['LIVE','NOISE','STEPS','FOCUS','TAKES','LOOKS','SEATS','LAMPS'])W[k]=W[k]||[];
const ANG=-.2087,UX=Math.cos(ANG),UZ=Math.sin(ANG),OX=1273.5,OZ=-1037,at=(u,v)=>[OX+UX*u+UZ*v,OZ+UZ*u-UX*v],to=(x,z)=>{const a=x-OX,b=z-OZ;return[a*UX+b*UZ,a*UZ-b*UX]};
const gw=(x,z)=>{for(const L of W.LANDS)if(L.ground&&L.has(x,z)){const h=L.h(x,z,90);if(h!==null&&h>-8)return h}return 0},gnd=(u,v)=>gw(...at(u,v));
const on=w=>!!MK.fair(w),box=[-66,40,-1,68];
/* ---------- what's solid ---------- */
const S=[],cells=new Map(),DYN=[];
W.LANDS.push({id:'field',has:(x,z)=>{if(x<1190||x>1330||z>-1015||z<-1125)return false;const[u,v]=to(x,z);return u>box[0]&&u<box[1]&&v>box[2]&&v<box[3]},h:()=>null,near:(x,z)=>{const i=Math.floor(x/4),j=Math.floor(z/4),k=i*8192+j;let L=cells.get(k);if(!L||L.n!==S.length){L=[];L.n=S.length;const cx=i*4+2,cz=j*4+2,R=3.7;for(const o of S){const dx=cx-o.x,dz=cz-o.z;if(o.r!==undefined?hyp(dx,dz)<R+o.r:Math.abs(dx*o.c+dz*o.s)<o.hx+R&&Math.abs(dz*o.c-dx*o.s)<o.hz+R)L.push(o)}cells.set(k,L)}let q=L;for(const f of DYN){const a=f(x,z);if(a&&a.length)q=q===L?L.concat(a):(q.push(...a),q)}return q}});
// a place of its own: a to the right and d away from you as you stand before it, y from its floor. turn 0: you look into the field (north)
const put=(u,v,turn=0,y)=>{const a=ANG+turn,c=Math.cos(a),s=Math.sin(a),[x,z]=at(u,v),q={u,v,a,x,z,c,s,y:y===undefined?gw(x,z):y};
 q.at=(p,d)=>[x+c*p+s*d,z+s*p-c*d];q.to=(X,Z)=>{const e=X-x,f=Z-z;return[e*c+f*s,e*s-f*c]};q.f=(p,d)=>Math.atan2(s*p-c*d,c*p+s*d);
 q.sol=(p0,p1,d0,d1,y0,y1,o)=>{const e=q.at((p0+p1)/2,(d0+d1)/2),b=C.ob(e[0],e[1],Math.abs(p1-p0)/2,Math.abs(d1-d0)/2,c,s,q.y+y0,q.y+y1,o);if(!o||!o.dyn)S.push(b);return b};q.rod=(p,d,r,y0,y1,o)=>{const e=q.at(p,d),b=Object.assign(C.rod(e[0],e[1],r,q.y+y0,q.y+y1),o);S.push(b);return b};
 q.look=(p,d,t,r=1.2,h,off)=>{const e=q.at(p,d);W.LOOKS.push({x:e[0],z:e[1],y:h===undefined?gw(e[0],e[1]):q.y+h,t,r,off})};q.seat=(id,p,d,h,f,y=0)=>{const e=q.at(p,d);W.SEATS.push({id:'fg'+id,x:e[0],z:e[1],y:q.y+y,h,f})};q.spot=(p,d,p1,d1,o)=>{const e=q.at(p,d);return Object.assign({x:e[0],z:e[1],f:q.f(p1-p,d1-d)},o)};return q};
/* ---------- light that's only there while it's open ---------- */
const lamps=[],lamp=(q,p,d,y,r=9,pw=1.1,c=0xffd9a0)=>{const e=q.at(p,d),l={x:e[0],z:e[1],y:q.y+y,c,p:0,r,P:pw};W.LAMPS.push(l);lamps.push(l);return l};
let lit=null;const T=W.TRAFFIC;if(T&&T.lampsAt){const f=T.lampsAt;T.lampsAt=(K,x,y,z,o)=>{f(K,x,y,z,o);if(x>1190&&x<1330&&z<-1015&&z>-1125)for(const l of lamps)if(l.p>0){const d=hyp(l.x-x,l.y-y-1,l.z-z);if(d<l.r){const k=(1-d*d/l.r/l.r)**2*l.p*.6;o[0]+=k;o[1]+=k*.72;o[2]+=k*.42}}}}
/* ---------- the people who come ---------- */
const spots=[],E={id:'field',on:MK.fair,h0:13,h1:22.6,n:36,town:1,x:at(-8,26)[0],z:at(-8,26)[1],r:34,gates:[at(0,-9),at(1,-7.5),at(26,10.5)],spots,deck:[
 {h:'We came out from the city on the bus. The driver said, you can\'t miss it. We nearly missed it.',g:'We\'re doing it in order. Wheel, rings, something fried.',y:'I look at a wall all week. It\'s a good wall, but still.',b:'Last bus is at eleven!'},
 {h:'Is this the end of the line or the start of it?',g:'I\'m waiting for my husband to stop throwing rings.',y:'He\'s an engineer. He says it\'s only angles.',b:'It isn\'t only angles.'},
 {h:'You can see our roof from the top. It needs doing.',g:'I\'ve been up twice, and I\'m not going to look at it a third time.',y:'I\'m from the row, there. Second roof from the end.',b:'Don\'t look at it.'},
 {h:'Grass! In my good shoes.',g:'I\'m walking where the other people walked.',y:'I grew up on the ninth floor. Grass was for looking down at.',b:'Mind the wet bit.'},
 {h:'He put it all up in a day and a half, with three men and a dog.',g:'I came to look at the bolts, if I\'m honest.',y:'I build bridges. I always go and look at the bolts.',b:'They\'re good bolts.'},
 {h:'Shh, listen. When it goes quiet you can still hear the frogs.',g:'We\'re going round once more and then we\'re going to the frogs.',y:'She likes frogs. I like that she likes them.',b:'There. That one.'},
 {h:'I rode out here on my bicycle, and now I can\'t feel my legs, and they want me to stand in a line.',g:'I\'m standing still for a while.',y:'It\'s nine miles, and eight of them are up.',b:'Down, going home. All down.'},
 {h:'I lost him by the wheel, I lost him by the cars, and I found him by the food.',g:'I\'m not worried. He\'s always by the food.',y:'Thirty one years.',b:'By the food, if you\'re looking for anybody.'},
 {h:'It smells like diesel and sugar.',g:'I just like standing in the middle of it.',y:'My dad drove a truck for one of these. I was born in Ohio by mistake.',b:'Diesel and sugar!'},
 {h:'You\'re facing the wrong way, the sun\'s over there.',g:'I come for the ten minutes when it goes down and the lights haven\'t made up their minds.',y:'I paint signs. You get to care about yellow.',b:'Ten minutes, that\'s all it is.'},
 {h:'That bear\'s been hanging there since I was at school.',g:'Nobody\'s won that bear. That bear\'s got a pension.',y:'I teach there now. The desks got smaller.',b:'Good night, bear.'},
 {h:'We were going to go to the pictures.',g:'And then we saw the lights from the road.',y:'We always do what we see first.',b:'We never did see that picture.'},
 {h:'Two hours! We\'ve been here two HOURS and I want to live here.',g:'I\'m going to look at the wheel until it\'s my go.',y:'I\'m tall enough now. I wasn\'t.',b:'I\'m tall enough!',k:1},
 {h:'My brother went green.',g:'I\'m waiting till he\'s a normal color.',y:'I don\'t go green. I go loud.',b:'He\'s a bit yellow now.',k:1},
 {h:'I dropped my shoe off the wheel.',g:'It\'s round here somewhere. It\'s a left one.',y:'It took AGES to land.',b:'A left one! It\'s blue!',k:1},
 {h:'If you win you can pick any one, even the big ones.',g:'I\'ve picked already. I\'ve only got to win.',y:'I\'ve got a name for it and everything.',b:'It\'s called Desmond.',k:1}]};
// where they stand when they're not doing anything: in twos and threes, by the bales, at the edge with something in their hands, looking at whatever's going round
for(const[u,v,U,V]of[[2.1,8.2,3,9],[2.9,9.1,2,8],[2.0,9.3,3,8.4],[-2.2,18.6,-1.4,19.4],[-1.4,19.5,-2.2,18.6],[3.9,18.2,-20,30],[6.0,21.4,0,46],[-4.4,20.2,-26,30],[-4.8,22.2,-26,30],[-6.3,31.8,0,46],[-4.7,30.2,0,46],[4.4,29.6,0,46],[6.1,31.2,24,26],[-7.2,11.9,-9,7],[-7.0,14.0,0,46],[1.9,24.1,2.7,24.9],[2.7,25,1.9,24.1],[-1.9,33.2,0,46],[-2.7,33.6,0,46],[9.5,34.5,0,46],[10.2,33.7,9.5,34.5],[-12,36.5,0,46],[-12.6,35.8,-26,30],[13,18,24,26],[12.2,18.7,13,18],[-10.5,16.5,-26,30],[-11.2,17.2,-10.4,16.4],[8.3,24.5,24,26],[-12.5,25,-26,30],[-13,25.8,-26,30]]){const[x,z]=at(u,v),[X,Z]=at(U,V);spots.push({x,z,f:Math.atan2(Z-z,X-x)})}
M.EV.push(E);
/* ---------- who's on a ride. o: seats how many, place(k) -> {x,y,z,f,sit}, gate: a way in from where they wait, out: where they walk off to ---------- */
const RIDES=[],ASK=[];// a game asks for people the same way: want('rings',2,b)
const want=(game,line,b)=>ASK.push({game,line,X:b.x,Z:b.z,open:w=>on(w)&&w.hour%24<22.2});
function Ride(o){const r=Object.assign({seat:Array(o.seats).fill(null),fill:.6,secs:1.5},o);RIDES.push(r);ASK.push(r);r.X=r.gate[0][0];r.Z=r.gate[0][2];r.wait=w=>(w.crowd||[]).find(q=>q.at&&q.at.ride===r&&!q.talk&&!q.out&&!q.aboard&&(!r.fits||r.fits(q)));
 r.set=(q,k)=>{const p=r.place(k,q);q.x=p.x;q.y=p.y;q.z=p.z;q.f=p.f;q.seat=p.sit;q.sp=0};
 r.board=(q,k)=>{q.aboard={r,k,t:0,st:'on',P:[[q.x,q.y,q.z],...r.gate.map(g=>g.slice())]};q.to=null;q.at={x:q.x,z:q.z,f:q.f,ab:1};q.wait=1e9;r.seat[k]=q;if(r.say)r.say(q)};
 r.sitNow=(q,k)=>{q.aboard={r,k,t:9,st:'in',P:[]};q.at={x:q.x,z:q.z,f:q.f,ab:1};q.wait=1e9;q.to=null;r.seat[k]=q;if(r.say)r.say(q);r.set(q,k)};
 r.off=k=>{const q=r.seat[k];if(!q||q==='me'||!q.aboard||q.aboard.st!=='in')return;const g=r.out.map(g=>g.slice());g[g.length-1][0]+=(rnd()-.5)*1.4;g[g.length-1][2]+=(rnd()-.5)*1.4;q.aboard={r,k:-1,t:0,st:'off',P:[[q.x,r.floor(k),q.z],...g]};q.seat=0;q.arm=null;r.seat[k]=null};
 r.clear=()=>{for(let k=0;k<r.seat.length;k++)if(r.seat[k]!=='me')r.seat[k]=null};
 r.step=(w,dt)=>{const L=w.crowd||[];for(let k=0;k<r.seat.length;k++){const q=r.seat[k];if(q&&q!=='me'&&!L.includes(q))r.seat[k]=null}
  for(const q of L){const a=q.aboard;if(!a||a.r!==r)continue;if(a.st==='in'){r.set(q,a.k);continue}
   const e=a.st==='on'?r.place(a.k,q):null,P=e?a.P.concat([[e.x,r.floor(a.k),e.z]]):a.P;let d=(a.t+=dt*(q.kid?1.5:1.25)),i=0,l=0;for(;i+1<P.length;i++){l=hyp(P[i+1][0]-P[i][0],P[i+1][2]-P[i][2]);if(d<l)break;d-=l}
   if(i+1>=P.length){q.sp=0;if(e){a.st='in';r.set(q,a.k)}else{q.aboard=null;q.y=gw(q.x,q.z);q.at={x:q.x,z:q.z,f:q.f};q.wait=.1+rnd()}continue}
   const A=P[i],B=P[i+1],u=l?d/l:1;q.x=lerp(A[0],B[0],u);q.y=lerp(A[1],B[1],u);q.z=lerp(A[2],B[2],u);q.sp=1.2;q.gait+=1.25*dt;q.f+=wrap(Math.atan2(B[2]-A[2],B[0]-A[0])-q.f)*Math.min(1,dt*8)}};
 return r}
const KEEP=[[10.7,27.3,18.6,31.4,'bump'],[-34.4,-17.6,21.6,38.4,'swing'],[-6.7,6.7,43,48.8,'wheel'],[-61.6,-34.3,2.8,60,'coast']];
// can you walk there in a straight line
const open_=(x0,z0,y,x1,z1)=>{const d=hyp(x1-x0,z1-z0),c=(x1-x0)/(d||1),s=(z1-z0)/(d||1);for(let r=.5;r<d-.3;r+=.8){const x=x0+c*r,z=z0+s*r,g=gw(x,z);for(const L of W.LANDS)if(L.has(x,z))for(const o of L.near(x,z)){if(o.y1<g+.35||o.y0>g+1.5)continue;const dx=x-o.x,dz=z-o.z;if(o.r!==undefined?hyp(dx,dz)<o.r+.3:Math.abs(dx*o.c+dz*o.s)<o.hx+.3&&Math.abs(dz*o.c-dx*o.s)<o.hz+.3)return false}}return true};
let was=0,ask=1,turn_=0;W.STEPS.push((w,dt)=>{const v=on(w)?1:0;if(v!==lit){lit=v;for(const l of lamps)l.p=v?l.P:0}
 if(hyp(w.p.x-E.x,w.p.z-E.z)>E.r+110){if(was){was=0;for(const r of RIDES)r.clear()}return}
 // whoever stands in a line stands there longer than at a stall
 for(const q of w.crowd||[])if(q.e===E&&q.at&&(q.at.ride||q.at.stay)&&q.lined!==q.at){q.lined=q.at;q.wait+=q.at.stay||45}
 const live=E.live&&(w.crowd||[]).some(q=>q.e===E);if(!was&&live&&v){was=1;const K_=[];for(const r of RIDES)if(r.open(w))for(let k=0;k<r.seat.length;k++)if(!r.seat[k])K_.push([r,k,rnd()*r.seat.length]);K_.sort((a,b)=>a[2]-b[2]);for(const[r,k]of K_){if(r.seat[k]||rnd()>r.fill)continue;const q=w.crowd.find(q=>q.e===E&&!q.aboard&&!q.talk&&q.at&&(!r.fits||r.fits(q)));if(!q||w.crowd.filter(q=>q.e===E&&!q.aboard).length<22)break;r.sitNow(q,k)}}
 // when a line's getting short, somebody who's only standing about makes up their mind
 if((ask-=dt)<0){ask=.35;for(let n=0;n<ASK.length;n++){const r=ASK[turn_++%ASK.length],mine=o=>!!o&&(r.game?o.game===r.game:o.ride===r),L=w.crowd||[],sp=spots.filter(mine);if(live&&r.open(w)&&L.filter(q=>!q.aboard&&(mine(q.at)||!q.at&&mine(q.to))).length<Math.min(r.line||4,sp.length)){const free=sp.filter(o=>!L.some(q=>q.to===o||hyp(q.x-o.x,q.z-o.z)<.5)).sort(()=>rnd()-.5).slice(0,3),C_=L.filter(q=>q.e===E&&q.at&&!q.at.ride&&!q.at.game&&!q.aboard&&!q.talk&&!q.out&&(!r.fits||r.fits(q))&&hyp(q.x-r.X,q.z-r.Z)<46).sort(()=>rnd()-.5).slice(0,6);let o=null,q=null;for(const f of free)if(q=C_.find(q=>open_(q.x,q.z,q.y,f.x,f.z))){o=f;break}if(o&&q){q.to=o;q.at=null;q.k=0;break}}}}
 // nobody walks through a ride: they go along the fence till they're past it. [u0,u1,v0,v1, whose line may go in]
 for(const q of w.crowd||[]){if(q.e!==E||q.aboard||q.at||!q.to)continue;if(q.k>16&&!q.out&&hyp(q.to.x-q.x,q.to.z-q.z)<1.1){q.at=q.to;q.gh=0;q.wait=4+rnd()*9;continue}const[u,v]=to(q.x,q.z);for(const z of KEEP){if(u<=z[0]||u>=z[1]||v<=z[2]||v>=z[3]||q.to.ride&&q.to.ride.id===z[4])continue;const[U,V]=to(q.to.x,q.to.z),L=[u-z[0],z[1]-u,v-z[2],z[3]-v];let i=L.indexOf(Math.min(...L));if(L[i]>1.2&&q.kz!==z)break;q.kz=z;const alongV=i<2,g=alongV?V:U,c=alongV?v:u,lo=z[alongV?2:0],hi=z[alongV?3:1];if(q.kd===undefined||q.ks!==i){q.ks=i;q.kd=g<=lo+.3?-1:g>=hi-.3?1:(c-lo)+(g-lo)<(hi-c)+(hi-g)?-1:1}const m=q.kd*1.05*dt,nu=alongV?z[i]+(i?.02:-.02):u+m,nv=alongV?v+m:z[i]+(i===3?.02:-.02),e=at(nu,nv);q.x=e[0];q.z=e[1];q.f+=wrap(Math.atan2(at(nu+(alongV?0:q.kd),nv+(alongV?q.kd:0))[1]-e[1],at(nu+(alongV?0:q.kd),nv+(alongV?q.kd:0))[0]-e[0])-q.f)*Math.min(1,dt*9);break}}
 for(const r of RIDES)r.step(w,dt)});
/* ---------- drawing ---------- */
// a pen: everything is a box, or a bar between two points; a to the right, y up, d away from you (as in put)
const pen=K=>{const G=K.geo(),col=K.col,P={G};const f4=P.f4=(a,b,c,d,h,o={})=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],e_=d===a?c:d,v=[e_[0]-a[0],e_[1]-a[1],e_[2]-a[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=hyp(...n)||1,q=col(h),g=o.g?col(o.g):null,k=o.k||1,e=o.gk||1;for(const s of o.two?[1,-1]:[1]){const i=G.p.length/3;for(const p of[a,b,c,d]){G.p.push(p[0]-n[0]/l*(s<0?.008:0),p[1]-n[1]/l*(s<0?.008:0),p[2]-n[2]/l*(s<0?.008:0));G.n.push(n[0]/l*s,n[1]/l*s,n[2]/l*s);G.c.push(q[0]*k,q[1]*k,q[2]*k);G.g.push(g?g[0]*e:0,g?g[1]*e:0,g?g[2]*e:0)}s>0?G.q.push(i,i+1,i+2,i,i+2,i+3):G.q.push(i,i+2,i+1,i,i+3,i+2)}};
 // the six sides: f front (toward you) b back l r t u
 P.box=(a0,a1,y0,y1,d0,d1,c,o={})=>{const F=o.f||'fblrt',X=[-d0,-d1];if(F.includes('f'))f4([a0,y0,X[0]],[a1,y0,X[0]],[a1,y1,X[0]],[a0,y1,X[0]],c,o);if(F.includes('b'))f4([a1,y0,X[1]],[a0,y0,X[1]],[a0,y1,X[1]],[a1,y1,X[1]],c,o);if(F.includes('l'))f4([a0,y0,X[1]],[a0,y0,X[0]],[a0,y1,X[0]],[a0,y1,X[1]],c,o);if(F.includes('r'))f4([a1,y0,X[0]],[a1,y0,X[1]],[a1,y1,X[1]],[a1,y1,X[0]],c,o);if(F.includes('t'))f4([a0,y1,X[0]],[a1,y1,X[0]],[a1,y1,X[1]],[a0,y1,X[1]],o.t||c,o);if(F.includes('u'))f4([a0,y0,X[1]],[a1,y0,X[1]],[a1,y0,X[0]],[a0,y0,X[0]],c,o)};
 // from A to B, points [a,y,d]; w half as wide sideways, h half as thick
 P.bar=(A,B,w,h,c,o={})=>{const a=[A[0],A[1],-A[2]],b=[B[0],B[1],-B[2]],D=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=hyp(...D)||1;for(let i=0;i<3;i++)D[i]/=l;const up=Math.abs(D[1])>.98?[0,0,1]:o.up||[0,1,0],s=[D[1]*up[2]-D[2]*up[1],D[2]*up[0]-D[0]*up[2],D[0]*up[1]-D[1]*up[0]],sl=hyp(...s)||1;for(let i=0;i<3;i++)s[i]/=sl;const n=[s[1]*D[2]-s[2]*D[1],s[2]*D[0]-s[0]*D[2],s[0]*D[1]-s[1]*D[0]],p=(q,i,j)=>[q[0]+s[0]*w*i+n[0]*h*j,q[1]+s[1]*w*i+n[1]*h*j,q[2]+s[2]*w*i+n[2]*h*j];
  for(const[[i,j],[k,m]]of[[[-1,1],[1,1]],[[1,1],[1,-1]],[[1,-1],[-1,-1]],[[-1,-1],[-1,1]]])f4(p(a,i,j),p(a,k,m),p(b,k,m),p(b,i,j),c,o);if(o.e){f4(p(a,-1,-1),p(a,1,-1),p(a,1,1),p(a,-1,1),c,o);f4(p(b,-1,1),p(b,1,1),p(b,1,-1),p(b,-1,-1),c,o)}};
 // something round, standing up
 P.cyl=(a,d,y0,y1,r0,r1,n,c,o={})=>{for(let i=0;i<n;i++){const p=i/n*TAU,q=(i+1)/n*TAU,e=(t,r,y)=>[a+Math.cos(t)*r,y,-d+Math.sin(t)*r];f4(e(q,r0,y0),e(p,r0,y0),e(p,r1,y1),e(q,r1,y1),c,Object.assign({},o,{k:(o.k||1)*(.94+.06*(i%2))}));if(!o.open&&r1>0)f4(e(q,r1,y1),e(p,r1,y1),[a,y1,-d],[a,y1,-d],o.t||c,o)}};
 P.textW=(s,t)=>{let w=0;for(const ch of t)w+=C.glyph(ch).n+1;return(w-1)*s};
 // letters on something upright that looks toward you (o.back: away from you). a: the middle
 P.text=(a,y,d,s,t,c,o={})=>{let x=-P.textW(s,t)/2;const m=o.back?-1:1;for(const ch of t){const g=C.glyph(ch);for(const[k,r,n,h]of g.out){const x0=a+m*(x+k*s),x1=a+m*(x+(k+n)*s-s*.06),y0=y+(5-r-h)*s,y1=y+(5-r)*s-s*.06;f4([x0,y0,-d],[x1,y0,-d],[x1,y1,-d],[x0,y1,-d],c,o)}x+=(g.n+1)*s}};
 // what the lamps do to it, baked in. L: [a,y,d,power,reach]
 P.light=(L,q=[1,.72,.42])=>{for(let i=0;i<G.p.length;i+=3){let s=0;for(const l of L){const x=l[0]-G.p[i],y=l[1]-G.p[i+1],z=-l[2]-G.p[i+2],d=hyp(x,y,z);if(d>=l[4])continue;s+=(1-d*d/l[4]/l[4])**2*l[3]*Math.max(0,(x*G.n[i]+y*G.n[i+1]+z*G.n[i+2])/(d||1)*.7+.3)}for(let j=0;j<3;j++)G.g[i+j]+=G.c[i+j]*s*q[j]}};
 return P};
const pens=[];// each mesh here is lit at night only while it's open: its own share of the night
const shown=[];let KT=null;
// make: P => draws. One mesh, moved to its place
const mesh=(K,q,draw,o={})=>{const m=o.m||K.mat(true);if(!o.m){m.userData.u.uNight={value:0};m.userData.u.uCI.value=0;m.userData.u.uCD.value=1;pens.push(m)}const P=pen(K);draw(P);const g=new K.THREE.Mesh(K.toGeo(P.G,1),m);g.castShadow=o.cast!==false;g.receiveShadow=o.recv!==false;if(q){g.position.set(q.x,q.y,q.z);g.rotation.y=-q.a}(o.in||K.scene).add(g);return g};
// a thing that's drawn many times: at(i, x,y,z, matrix)
const many=(K,n,draw,o={})=>{const m=o.m||K.mat(true);if(!o.m){m.userData.u.uNight={value:0};pens.push(m)}const P=pen(K);draw(P);const g=new K.THREE.InstancedMesh(K.toGeo(P.G,1),m,n);g.instanceMatrix.setUsage(K.THREE.DynamicDrawUsage);g.frustumCulled=false;g.castShadow=o.cast!==false;g.count=0;K.scene.add(g);return g};
// things are made as you come near them the first time, one a frame
const things=[],thing=(q,far,make)=>things.push({q,far,make,L:null});
let glowM=null;const pools=[];const pool=(q,p,d,r,k=1)=>pools.push({x:q.at(p,d)[0],z:q.at(p,d)[1],r,k});
W.LIVE.push(K=>{KT=K;let gl=null;return(w,t,dt)=>{const c=K.cam.position,ok=!K.sealed(),v=on(w)?1:0,n=K.night()*v,dc=hyp(c.x-E.x,c.z-E.z);for(const m of pens)m.userData.u.uNight.value=n;let made=0;
 for(const h of things){const d=hyp(c.x-h.q.x,c.z-h.q.z),far=typeof h.far==='function'?h.far(K):h.far;if(!h.L){if(d>far||made++||!ok)continue;h.L=h.make(K)}h.L(w,t,dt,d<far&&ok?d:1e9,v,n)}
 // the warm light on the grass under the lamps
 if(!gl&&dc<150&&n>.02){const P=[],Cc=[],Q=[];for(const o of pools){const N=14,i=P.length/3,y0=gw(o.x,o.z);P.push(o.x,y0+.06,o.z);Cc.push(.34*o.k,.22*o.k,.1*o.k);for(const e of[.45,1])for(let j=0;j<N;j++){const a=j/N*TAU,x=o.x+Math.cos(a)*o.r*e,z=o.z+Math.sin(a)*o.r*e,k=e<1?.42:0;P.push(x,gw(x,z)+.06,z);Cc.push(.34*o.k*k,.22*o.k*k,.1*o.k*k)}for(let j=0;j<N;j++){const e=(j+1)%N;Q.push(i,i+1+e,i+1+j,i+1+j,i+1+e,i+1+N+j,i+1+e,i+1+N+e,i+1+N+j)}}const g=new K.THREE.BufferGeometry();g.setAttribute('position',new K.THREE.BufferAttribute(new Float32Array(P),3));g.setAttribute('color',new K.THREE.BufferAttribute(new Float32Array(Cc),3));g.setIndex(Q);g.computeBoundingSphere();glowM=new K.THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:K.THREE.AdditiveBlending,fog:false});gl=new K.THREE.Mesh(g,glowM);gl.renderOrder=2;K.scene.add(gl)}
 if(gl){gl.visible=n>.02&&dc<190&&ok;glowM.opacity=n*.8}}});
/* ---------- the field itself ---------- */
const RED=0xb0483a,CREAM=0xf1e6cb,TEAL=0x3f7a7a,YEL=0xe0a83a,WOOD=0x9a7654,IRON=0x3a4043,STEEL=0x8a9294,CANV=0xa39a80,HAY=0xd9b85f;
const F0=put(0,0),POLES=[[-3.4,4],[3.4,4],[-3.4,15],[3.4,15],[-3.4,26],[3.4,26],[-3.4,37],[7.6,37]],POLEH=4.1,pq=POLES.map(([u,v])=>{const q=put(u,v);q.rod(0,0,.07,-1,3,{nocam:1});return q});
for(let i=0;i<4;i++){lamp(put(0,4+i*11),0,0,3.6,10,.95);pool(put(0,4+i*11),0,0,6.5,.8)}
const BALES=[[4.6,19,.3],[5.3,20.6,-.2],[-5.2,21,1.2],[-5.6,31,.1],[5.1,30.4,1.7],[-6.2,12.4,.5],[-7.9,12.9,-.1]],BQ=BALES.map(([u,v,t],i)=>{const q=put(u,v,t);q.sol(-.55,.55,-.25,.25,-1,.44,{nocam:1});q.seat('b'+i,0,-.02,.45,q.f(0,-1));return q}),BRL=[[-3.9,9],[4.1,34],[-10,36]].map(([u,v])=>{const q=put(u,v);q.rod(0,0,.29,-1,.86,{nocam:1});return q});
// the truck with the engine that makes the light, out at the edge, and what runs from it
const GEN=put(15,58,1.35);GEN.sol(-1.1,1.1,-3.1,3.1,-1,2.6);GEN.look(-1.5,.6,["It's a truck, but most of it is an engine. The whole fair comes out of that one plug.","THIS SIDE HOT, in chalk. On the other side, in the same chalk: THIS SIDE ALSO."],1.4);
// who drove here
const CARS=[];for(let i=0;i<9;i++)if(i!==5)CARS.push(Object.assign(put(31+(i%2)*.4,9+i*3.1,Math.PI/2+((i*7)%5-2)*.03),{c:[0x6f8a9a,0xb0584a,0xd9d0bc,0x4f6f5a,0xc9a050,0,0x35506b,0x8a4a3a,0xe6dcc0][i],k:i%3}));
const carS=CARS.map(q=>q.sol(-.85,.85,-2.05,2.05,-1,1.35,{dyn:1}));DYN.push((x,z)=>lit&&hyp(x-CARS[4].x,z-CARS[4].z)<19?carS:null);
F0.look(-2.9,2.6,["A board, painted by somebody who ran out of room. RIDES AND GAM.","The ES is round the side."],1.3);
F0.look(3.0,15.0,["The poles come down in a week, and there'll be eight round holes, and the year after they'll go back in the same ones.","Somebody's hung a glove on this one, at the height for finding."],1.1);
thing(F0,130,K=>{const lampsAt=POLES.map(([u,v])=>[u,POLEH,v]);
 const g=mesh(K,F0,P=>{POLES.forEach(([u,v],i)=>{const y=pq[i].y-F0.y;P.bar([u,y-.2,v],[u,y+POLEH,v],.055,.055,WOOD);for(let k=0;k<3;k++)P.box(u-.06,u+.06,y+.5+k*.5,y+.75+k*.5,v-.06,v+.06,[RED,CREAM][k%2],{f:'fblr'});P.bar([u,y+1.7,v],[u+(u<0?-1.1:1.1),y,v+.2],.012,.012,IRON)});
  // strings of bulbs from pole to pole, across and along
  const S_=[[0,1],[2,3],[4,5],[6,7],[0,2],[2,4],[4,6],[1,3],[3,5],[5,7]],BC=[0xffe2a0,0xffb060,0xffe2a0,0xff8a60];for(const[a,b]of S_){const A=[POLES[a][0],pq[a].y-F0.y+POLEH-.06,POLES[a][1]],B=[POLES[b][0],pq[b].y-F0.y+POLEH-.06,POLES[b][1]],L=hyp(B[0]-A[0],B[2]-A[2]),n=Math.round(L/.8),p=k=>{const e=k/n;return[lerp(A[0],B[0],e),lerp(A[1],B[1],e)-Math.sin(e*Math.PI)*L*.05,lerp(A[2],B[2],e)]};for(let k=0;k<n;k++){P.bar(p(k),p(k+1),.007,.007,0x2f2a28);if(k){const[x,y,z]=p(k),c=BC[(k+a)%4];P.box(x-.03,x+.03,y-.11,y-.03,z-.03,z+.03,mixc(c,0x8a7a60,.25),{f:'fblru',g:c,gk:1.5})}}}
  // the board at the way in
  {const u=-3.4,v=2.2,y=F0.y;P.bar([u-1.2,-.2,v],[u-1.2,2.1,v],.04,.04,WOOD);P.bar([u+1.0,-.2,v],[u+1.0,2.1,v],.04,.04,WOOD);P.box(u-1.4,u+1.2,1.15,2.0,v-.03,v+.02,CREAM,{f:'fblrtu'});P.text(u-.1,1.6,v-.034,.056,'RIDES AND',RED);P.text(u+.3,1.24,v-.034,.056,'GAM',RED);P.box(u-1.42,u+1.22,1.98,2.04,v-.05,v+.04,TEAL)}
  BQ.forEach((q,i)=>{const[c,s]=[Math.cos(BALES[i][2]),Math.sin(BALES[i][2])],y=q.y-F0.y,p=(a,h,d)=>[BALES[i][0]+a*c+d*s,y+h,-(BALES[i][1]-a*s+d*c)],b=(x,h0,h1,z,co)=>{const e=[[-x,-z],[x,-z],[x,z],[-x,z]];for(let k=0;k<4;k++){const A=e[k],B=e[(k+1)%4];P.f4(p(A[0],h0,A[1]),p(B[0],h0,B[1]),p(B[0],h1,B[1]),p(A[0],h1,A[1]),co,{k:.9+.08*(k%2)})}P.f4(p(-x,h1,-z),p(x,h1,-z),p(x,h1,z),p(-x,h1,z),co)};b(.55,-.1,.43,.25,mixc(HAY,0xb89a50,(i*.37)%1));for(const x of[-.28,.28]){P.f4(p(x-.012,0,-.254),p(x+.012,0,-.254),p(x+.012,.434,-.254),p(x-.012,.434,-.254),0x8a5a3a);P.f4(p(x-.012,.436,-.254),p(x+.012,.436,-.254),p(x+.012,.436,.254),p(x-.012,.436,.254),0x8a5a3a)}});
  BRL.forEach((q,i)=>{const y=q.y-F0.y,[u,v]=[q.u,q.v];P.cyl(u,v,y-.1,y+.86,.27,.28,9,[TEAL,RED,YEL][i],{open:1});P.cyl(u,v,y+.7,y+.74,.26,.26,9,0x4a4038);for(const h of[.2,.6])P.cyl(u,v,y+h,y+h+.05,.29,.29,9,IRON,{open:1})});
  P.light(POLES.slice(0,8).map(([u,v],i)=>[u*.4,pq[i].y-F0.y+3.8,v,.9,8]))});
 return(w,t,dt,d)=>{g.visible=d<130;g.castShadow=d<60}});
function mixc(a,b,k){const q=e=>Math.round(lerp(a>>e&255,b>>e&255,k));return q(16)<<16|q(8)<<8|q(0)}
thing(CARS[4],150,K=>{const g=mesh(K,F0,P=>{for(const q of CARS){const[c,s]=[Math.cos(q.a-ANG),Math.sin(q.a-ANG)],y=q.y-F0.y,B=(a0,a1,y0,y1,d0,d1,co,o={})=>{const i0=P.G.p.length;P.box(a0,a1,y0,y1,d0,d1,co,o);const tp=o.tp;for(let i=i0;i<P.G.p.length;i+=3){let x=P.G.p[i],z=P.G.p[i+2];if(tp&&P.G.p[i+1]>y1-.01){x=lerp((a0+a1)/2,x,tp);z=lerp(-(d0+d1)/2,z,tp)}P.G.p[i]=q.u+x*c-z*s;P.G.p[i+1]+=y;P.G.p[i+2]=-q.v+x*s+z*c;const nx=P.G.n[i],nz=P.G.n[i+2];P.G.n[i]=nx*c-nz*s;P.G.n[i+2]=nx*s+nz*c}};
  const tr=q.k===1;B(-.8,.8,.3,.78,-2,2,q.c);B(-.82,.82,.24,.34,-2.05,2.05,IRON);tr?B(-.74,.74,.78,1.42,-.5,.75,q.c,{tp:.88}):B(-.74,.74,.78,1.34,-1.25,.95,mixc(q.c,0x8fb0ba,.6),{tp:.8});if(!tr)B(-.58,.58,1.335,1.36,-.95,.68,q.c,{f:'t'});else{B(-.7,.7,.95,1.3,-.52,-.5,0x8fb0ba,{f:'f'});B(-.72,.72,.78,.8,-1.95,-.55,0x6a5a48,{f:'t'})}for(const a of[-.83,.65])for(const d of[-1.3,1.3])B(a,a+.18,0,.6,d-.3,d+.3,0x2b2d33,{f:'fblrt'});for(const a of[-.62,.42])B(a,a+.2,.52,.66,2,2.01,0xfff3cf,{f:'b'})}});return(w,t,dt,d,v)=>{g.visible=d<150&&v>0;g.castShadow=d<50}});
thing(GEN,150,K=>{const g=mesh(K,GEN,P=>{for(const a of[-1.0,.72])for(const d of[-2.2,1.6,2.3])P.box(a,a+.28,0,.8,d-.38,d+.38,0x2b2d33);P.box(-1.05,1.05,.62,.82,-3,3,IRON,{f:'fblrtu'});P.box(-1.02,1.02,.82,2.5,-3,1.1,0x5f7a4a);P.box(-.98,.98,.82,2.1,1.25,2.9,0x5f7a4a);P.box(-.9,.9,1.5,2.0,2.9,2.91,0x8fb0ba,{f:'b'});for(const a of[-1.03,1.02])for(let i=0;i<7;i++)P.box(a,a+.01,1.0,1.7,-2.7+i*.2,-2.6+i*.2,0x2f3a2a,{f:'lr'});P.cyl(.5,-2.2,2.5,3.1,.07,.07,7,0x6a5a50);P.box(-1.03,-1.02,1.1,1.9,-.9,.6,0x4a5f3a,{f:'l'});P.box(-1.06,-1.03,1.3,1.7,-.5,.2,CREAM,{f:'l'})});
 // the cables, over the grass to where the light is
 const c=mesh(K,F0,P=>{const run=(L)=>{for(let i=0;i+1<L.length;i++){const[a,b]=[L[i],L[i+1]],n=Math.ceil(hyp(b[0]-a[0],b[1]-a[1])/1.6);for(let k=0;k<n;k++){const p=e=>{const u=lerp(a[0],b[0],e),v=lerp(a[1],b[1],e)+Math.sin(e*n*.9)*.12;return[u,gnd(u,v)-F0.y+.03,v]};P.bar(p(k/n),p((k+1)/n),.018,.014,0x2a2826)}}};run([[12.6,56],[6.4,45.2]]);run([[12.6,57],[9.4,45],[7.7,37]]);run([[12.4,58],[-7,57],[-9,42],[-6.4,9],[-7,6.5]])},{cast:false});return(w,t,dt,d,v)=>{g.visible=d<150;c.visible=d<70;g.castShadow=d<50}});
/* the engine, and the fair as you hear it from down the lane */
let eng=null;W.NOISE.push((w,dt,n,room,K)=>{const d=hyp(w.p.x-GEN.x,w.p.z-GEN.z);if(!eng){if(d>70||!on(w))return;const g=K.amp(0,K.filt('lowpass',420,.6,K.out)),o=K.ac.createOscillator(),q=K.ac.createOscillator(),l=K.ac.createGain();o.type='sawtooth';o.frequency.value=47;q.type='square';q.frequency.value=11.7;l.gain.value=3;q.connect(l);l.connect(o.frequency);o.connect(g);o.start();q.start();eng=g}eng.gain.setTargetAtTime(on(w)?.05*Math.pow(Math.max(0,1-d/62),2)*(room?.3:1):0,n,.4)});
// glass, tin, a bell: a note that stays where it is and dies away (K.thud drops as it goes, that's for wood and feet)
const tone=(K,g,n,f,v,l)=>{const o=K.ac.createOscillator(),e=K.amp(0,g);o.type='sine';o.frequency.setValueAtTime(f,n);e.gain.setValueAtTime(0,n);e.gain.linearRampToValueAtTime(v,n+.002);e.gain.exponentialRampToValueAtTime(.0004,n+l);o.connect(e);o.start(n);o.stop(n+l+.02)};
root.FG={tone,want,at,to,gnd,gw,put,on,S,DYN,lamp,pool,spots,E,Ride,RIDES,thing,mesh,many,pen,mixc,pens,RED,CREAM,TEAL,YEL,WOOD,IRON,STEEL,CANV,HAY,clamp,lerp,wrap,rnd,pick,hyp,TAU,OUT:(q,L)=>root.OUT&&root.OUT([q.x,q.z],L.map(v=>Object.assign({on},v))),rel:(q,p,d)=>{const e=q.at(p,d);return[e[0]-q.x,e[1]-q.z]},get K(){return KT}};
})(typeof window!=='undefined'?window:globalThis);
