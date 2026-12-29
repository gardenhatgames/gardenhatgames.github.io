// The Corkscrew Garage downtown (block 100), from inside: a booth, four floors of parked cars, a ramp that winds up through one end of it, wide enough for a moped and not quite for a car, and a roof where people have their lunch.
// places.js draws it from farther off, and asks W.CORK for it near by. Everything you walk on, ride on, walk into or read is here.
// In the garage a runs along the street and d out toward it, as in places.js. Round the ramp the way is told in degrees: 0 looks at the parked cars, 90 at the street, 180 out at the far end.
(function(root){
'use strict';
const W=root.WORLD,C=W&&W.CITY;if(!C)return;
const{ob,rod,land}=C,hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,RAD=Math.PI/180,cos=a=>Math.cos(a*RAD),sin=a=>Math.sin(a*RAD),NC={nocam:1};
const ux=.31051865,uz=-.95056729,O=[-114.8,-172.8],F={x:O[0],z:O[1],ux,uz,nx:-uz,nz:ux,L:30},Y=land(O[0],O[1])+W.F0;
const at=(a,d)=>[O[0]+ux*a-uz*d,O[1]+uz*a+ux*d],to=(x,z)=>{x-=O[0];z-=O[1];return[x*ux+z*uz,-x*uz+z*ux]};
/* ---------- its measures ---------- */
const A0=8.87,A1=23.59,D0=-8.52,D1=-1.2,H=2.9,TOP=4*H,T=.18,IN0=A0+3,IN1=A0+9.2;// the house; from floor to floor; how thick a wall is; the way in
const CA=23.29,CD=-4.86,R=3.3,RI=3.12,RC=.5,FLAT=32,TURN=360-2*FLAT,LOW=262;     // the ramp: its middle, its wall outside and in, the post it goes round, how far it's level on either side where you come off it. Past LOW there's room to stand under it
const COL=[0xe0a83a,0x4f8a94,0xc9604a,0x7a9a5a,0x8a6f9a],WALL=0xcac2b2,FLO=0x9a968e;
const CARS=[[1,0,3],[2,0,8],[0,1,7],[2,1,2],[3,1,1],[0,2,4],[1,2,0],[3,2,9],[1,3,6]],bay=i=>10.7+i*2.42;// which bay, which floor, what color
const BO=[A0+T,A0+2.62,D1-2.05,D1-T],BD=[A0+1.7,A0+2.45],BH=2.3;                // the booth, its door at the back
const climb=t=>t<=FLAT?0:t>=360-FLAT?1:(t-FLAT)/TURN,way=(a,d)=>{const t=Math.atan2(d-CD,CA-a)/RAD;return t<0?t+360:t},onto=(t,r)=>[CA-cos(t)*r,CD+sin(t)*r];
const house=(a,d,m=0)=>a>A0-m&&a<A1+m&&d>D0-m&&d<D1+m;
// the floor here that's not above h (from the ground in front), or null
const floor=(a,d,h)=>{if(h>TOP+5)return null;const r=hyp(a-CA,d-CD),q=h+.3;if(r<R-.06){const t=way(a,d);if(t>FLAT&&t<360-FLAT){const f=climb(t)*H;for(let k=3;k>=0;k--)if(k*H+f<=q)return k*H+f;return t>LOW&&q>=0?.02:null}const e=t>180?1:0;for(let k=4;k>=0;k--)if(k*H<=q)return k*H+(k?0:.02)}if(!house(a,d))return null;for(let k=4;k>0;k--)if(k*H<=q)return k*H;return null};
/* ---------- what you walk into ---------- */
const S=[],box=(a0,a1,d0,d1,y0,y1,o)=>{const p=at((a0+a1)/2,(d0+d1)/2);S.push(ob(p[0],p[1],(a1-a0)/2,(d1-d0)/2,ux,uz,Y+y0,Y+y1,o))};
const RAIL=TOP+1.25;
box(A0,IN0,D1-T,D1,-1,H,0);box(IN1,A1,D1-T,D1,-1,H,0);box(A0,A1,D1-T,D1,2.62,RAIL);box(A0,A1,D0,D0+T,-1,RAIL);box(A0,A0+T,D0,D1,-1,RAIL);box(A1-.12,A1,D0,CD-R+.06,-1,RAIL);box(A1-.12,A1,CD+R-.06,D1,-1,RAIL);
const spoke=(t,r0,r1,y0,y1)=>{const[a,d]=onto(t,(r0+r1)/2),p=at(a,d),c=-cos(t),s=sin(t);S.push(ob(p[0],p[1],(r1-r0)/2,.05,ux*c-uz*s,uz*c+ux*s,Y+y0,Y+y1,NC))};
for(let i=0,n=24,w=TURN/n;i<n;i++){const t=FLAT+(i+.5)*w,[a,d]=onto(t,(R+RI)/2),p=at(a,d),c=sin(t),s=cos(t);S.push(ob(p[0],p[1],R*Math.tan(w/2*RAD)+.03,(R-RI)/2,ux*c-uz*s,uz*c+ux*s,Y-1,Y+RAIL,NC))}
{const p=at(CA,CD);S.push(rod(p[0],p[1],RC,Y-1,Y+TOP+4))}spoke(FLAT+1,RC,RI,TOP-.3,RAIL);spoke(LOW,RC,RI,-1,2);
for(const[i,k,c]of CARS){const a=bay(i),d=D0+2.45,y=k*H;box(a-.87,a+.87,d-2.03,d+2.03,k?y:-1,y+.82,NC);box(a-.72,a+.72,d-1.2,d+.95,y+.8,y+1.33,NC)}
{const[a0,a1,d0,d1]=BO,t=.08;box(a1-t,a1,d0,d1,-1,BH);box(a0,BD[0],d0,d0+t,-1,BH);box(BD[1],a1,d0,d0+t,-1,BH);box(BD[0],BD[1],d0,d0+t,2.06,BH);box(a1-.42,a1-t,d0+.75,d1,-1,.98,NC);box(a0,a0+.3,d1-1.1,d1-.2,-1,1.2,NC)}
// the roof: a bench made of a door, two chairs, a crate, a tub with a tomato in it
box(11.1,13,D0+.25,D0+.7,TOP,TOP+.46,NC);box(16.2,16.7,-5.6,-5.1,TOP,TOP+.42,NC);box(9.2,9.75,D1-.8,D1-.25,TOP,TOP+.5,NC);box(14.72,15.18,-5.55,-5.1,TOP,TOP+.44,NC);box(17.72,18.18,-5.6,-5.14,TOP,TOP+.44,NC);
// under the ramp
{const[a,d]=onto(286,2.72);box(a-.35,a+.35,d-.2,d+.2,-1,.5,NC)}
const CELL=1.5,ck=(x,z)=>(Math.floor(x/CELL)+4096)*8192+Math.floor(z/CELL)+4096,GRID=new Map();
for(const s of S){const e=(s.r||hyp(s.hx,s.hz))+.75;for(let i=Math.floor((s.x-e)/CELL);i<=Math.floor((s.x+e)/CELL);i++)for(let j=Math.floor((s.z-e)/CELL);j<=Math.floor((s.z+e)/CELL);j++){const cx=(i+.5)*CELL-s.x,cz=(j+.5)*CELL-s.z,g=1.9;if(s.r===undefined&&(Math.abs(cx*s.c+cz*s.s)>s.hx+g||Math.abs(cz*s.c-cx*s.s)>s.hz+g))continue;const k=(i+4096)*8192+j+4096;(GRID.get(k)||GRID.set(k,[]).get(k)).push(s)}}
const NONE=[],MID=at(17.5,-4.86),here=(x,z)=>Math.abs(x-MID[0])<9.5&&Math.abs(z-MID[1])<11.5;
W.LANDS.push({id:'cork',has:(x,z)=>{if(!here(x,z))return false;const[a,d]=to(x,z);return house(a,d,.9)||hyp(a-CA,d-CD)<R+.9},h:(x,z,y)=>{const[a,d]=to(x,z),h=floor(a,d,y-Y);return h===null?null:Y+h},
 near:(x,z,eye)=>{const L=GRID.get(ck(x,z))||NONE;if(!eye)return L;/* the floors, for whoever looks over your shoulder */const[a,d]=to(x,z),r=hyp(a-CA,d-CD),o=[];if(r<R){const t=way(a,d),f=climb(t)*H;for(let k=0;k<4;k++)o.push(ob(x,z,.5,.5,1,0,Y+k*H+f-.25,Y+k*H+f));if(t<FLAT)o.push(ob(x,z,.5,.5,1,0,Y+TOP-.25,Y+TOP))}else if(house(a,d))for(let k=1;k<5;k++)o.push(ob(x,z,.5,.5,1,0,Y+k*H-.25,Y+k*H));return o.length?L.concat(o):L}});
/* ---------- its floors as rooms, with their light ---------- */
const lamp=(a,d,y,p,r)=>{const q=at(a,d);return{x:q[0],z:q[1],y:Y+y,p,r,c:0xffe2b0}},win=(a,d,y,k)=>{const q=at(a,d);return{x:q[0],z:q[1],y:Y+y,a:k}};
const X0=Math.min(...[[A0,D0],[A0,D1],[CA+R,CD]].map(p=>at(...p)[0])),X1=Math.max(...[[A0,D1],[A0,D0],[CA+R,CD],[A1,D1]].map(p=>at(...p)[0])),Z0=at(CA+R,CD)[1]-1,Z1=at(A0,D1)[1]+1;
const ROOMS=[0,1,2,3].map(k=>({id:'cork/'+k,name:'The Corkscrew Garage',x0:X0,x1:X1,z0:Z0,z1:Z1,turn:2.6,wheels:1,style:{},W:[],lamps:[lamp(12.2,-3.6,k*H+2.3,1.05,6.5),lamp(17,-3.6,k*H+2.3,1.05,6.5),lamp(CA-1.2,CD,k*H+2.3,.8,5)],wins:[...[10.5,14,17.5].flatMap(a=>[win(a,D1-.1,k*H+1.7,4),win(a,D0+.1,k*H+1.7,3)]),win(A0+.1,-4.8,k*H+1.7,3),win(A1+2,CD,k*H+1.8,4),win(A1,CD+2.8,k*H+1.8,3)]}));
{const r0=W.room;W.room=(x,y,z)=>{if(here(x,z)){const h=y-Y;if(h>-.4&&h<TOP-.3){const[a,d]=to(x,z);if(house(a,d)||hyp(a-CA,d-CD)<R)return ROOMS[clamp(Math.floor((h+.35)/H),0,3)]}}return r0(x,y,z)}}
const winding=p=>{if(!here(p.x,p.z)||p.y-Y>TOP-.2)return false;const[a,d]=to(p.x,p.z);return hyp(a-CA,d-CD)<R-.1};
{const t0=W.TURN;W.TURN=p=>winding(p)?3.4:t0?t0(p):0}
// a head stops at the floor above
W.STEPS=W.STEPS||[];W.STEPS.push(w=>{const p=w.p;if(p.on||p.vy<=0||!here(p.x,p.z))return;const[a,d]=to(p.x,p.z),h=p.y-Y,r=hyp(a-CA,d-CD);if(!(house(a,d)||r<R)||h>TOP-.5)return;let t=null;const f=r<R?climb(way(a,d))*H:0;for(let k=0;k<5;k++){const y=k*H+f-.25;if(y>h+1&&(r<R||k)&&(k<4||f===0)){t=y;break}}if(t!==null&&h+1.72>t){p.y=Y+t-1.72;p.vy=0}});

/* ---------- what it looks like near by (asked for by places.js) ---------- */
const mul=(c,k)=>{const f=v=>Math.min(255,v*k|0);return f(c>>16)<<16|f(c>>8&255)<<8|f(c&255)},GL={g:0xffd9a0,gk:.13},CAST={s:1},DK=0x33383a;
W.CORK={draw(G,car){
 const w3=p=>[O[0]+ux*p[0]-uz*p[2],Y+p[1],O[1]+uz*p[0]+ux*p[2]],b=(a0,a1,d0,d1,y0,y1,c,f='flrkt',o)=>G.box(F,a0,a1,Y+y0,Y+y1,d0,d1,c,Object.assign({f},o));
 // a piece by its corners [a,y,d], turned to face the way n points
 const q=(P,n,c,o)=>{const e=P[1].map((v,i)=>v-P[0][i]),f=P[2].map((v,i)=>v-P[0][i]),m=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]];if(m[0]*n[0]+m[1]*n[1]+m[2]*n[2]<0)P=[P[0],P[3],P[2],P[1]];G.face(...P.map(w3),c,o)};
 const p=(t,r,y)=>{const[a,d]=onto(t,r);return[a,y,d]},UP=[0,1,0],DN=[0,-1,0];
 // a parapet along a, facing out by s: outside plain, inside the floor's own color to hip height
 const PH=.95,para=(k,a0,a1)=>{const y=k*H,lo=k?y-.25:-.6,hi=y+(k===4?1.25:PH);for(const[d,s]of[[D1,1],[D0,-1]])for(const[u,v]of s>0&&!k?[[a0,IN0],[IN1,a1]]:[[a0,a1]]){b(u,v,s>0?d-T:d,s>0?d:d+T,lo,hi,WALL,s>0?'ftlr':'ktlr',CAST);const i=s>0?d-T-.004:d+T+.004;q([[u,y,i],[v,y,i],[v,y+.62,i],[u,y+.62,i]],[0,0,-s],COL[k],GL);q([[u,y+.62,i],[v,y+.62,i],[v,hi,i],[u,hi,i]],[0,0,-s],mul(WALL,.95),GL);if(k)b(u-.02,v+.02,s>0?d:d-.02,s>0?d+.02:d,y+.2,y+.5,COL[k],s>0?'f':'k')}
  b(A0,A0+T,D0,D1,lo,hi,WALL,'lt',CAST);q([[A0+T+.004,y,D0],[A0+T+.004,y,D1],[A0+T+.004,y+.62,D1],[A0+T+.004,y+.62,D0]],[1,0,0],COL[k],GL);q([[A0+T+.004,y+.62,D0],[A0+T+.004,y+.62,D1],[A0+T+.004,hi,D1],[A0+T+.004,hi,D0]],[1,0,0],mul(WALL,.95),GL);if(k)b(A0-.02,A0,D0,D1,y+.2,y+.5,COL[k],'l');
  for(const[u,v]of[[D0,CD-R+.03],[CD+R-.03,D1]])b(A1-.12,A1,u,v,lo,hi,WALL,'rlt',CAST)};
 for(let k=0;k<5;k++)para(k,A0,A1);
 // posts, and two wires where there's no wall
 for(let k=0;k<4;k++){const y=k*H;for(let i=0;i<=6;i++){const a=A0+.2+(A1-A0-.4)*i/6;for(const[d0,d1]of[[D1-.3,D1-.02],[D0+.02,D0+.3]]){if(!k&&d1>-2&&a>IN0+.1&&a<IN1-.1)continue;b(a-.18,a+.18,d0,d1,y,y+.62,COL[k],'flrk');b(a-.18,a+.18,d0,d1,y+.62,y+H-.25,WALL,'flrk',{s:1})}}
  for(const h of[1.32,1.72]){for(const d of[D1-.1,D0+.1]){if(!k&&d>-2){b(A0,IN0,d-.012,d+.012,h,h+.025,DK,'fkt');b(IN1,A1,d-.012,d+.012,h,h+.025,DK,'fkt')}else b(A0,A1,d-.012,d+.012,y+h,y+h+.025,DK,'fkt')}b(A0+.09,A0+.115,D0,D1,y+h,y+h+.025,DK,'lrt')}
  for(const a of[A0+.09])b(a-.05,a+.12,CD-.18,CD+.18,y+.95,y+H-.25,WALL,'flrk')}
 // the way in
 for(const a of[IN0,IN1])b(a-(a===IN0?.3:0),a+(a===IN0?0:.3),D1-T-.02,D1+.02,0,H-.25,WALL,'flrk',CAST);b(IN0,IN1,D1,D1+.1,2.56,2.98,COL[0],'flrtb');G.text(F,(IN0+IN1)/2,Y+2.65,D1+.112,.05,'IN     OUT',DK,{g:0});for(let i=0;i<9;i++)b(IN0+i*.69,IN0+i*.69+.34,D1,D1+.012,.0,.0,DK,'');
 b(IN1+.32,A1-2.9,D1,D1+.03,1.02,1.62,0xe9e2cf,'flrtb');G.text(F,(IN1+.32+A1-2.9)/2,Y+1.32,D1+.04,.032,'NO WALKING',DK,{g:0});G.text(F,(IN1+.32+A1-2.9)/2,Y+1.08,D1+.04,.032,'ON RAMP',DK,{g:0});
 // the floors: up to the ramp, and what's left beside it
 const E=CA-R,ARC=[];for(let i=0;i<=6;i++)ARC.push(i/6*94.9);
 for(let k=0;k<5;k++){const y=k*H,fl=k===4?0x8d8a84:mul(FLO,[1,.98,1.02,.97][k]),o=k<4?GL:null;const slab=(P,up,dn)=>{q(P.map(e=>[e[0],y+(k?0:.012),e[1]]),UP,up,o);if(k)q(P.map(e=>[e[0],y-.25,e[1]]),DN,dn,GL)};
  for(let i=0;i<4;i++){const u=A0+(E-A0)*i/4,v=A0+(E-A0)*(i+1)/4;for(const[g,h,m]of[[D0,-4.2,.97],[-4.2,D1,1.03]])slab([[u,g],[v,g],[v,h],[u,h]],mul(fl,m*(i%2?1:1.015)),mul(WALL,.86))}
  for(const s of[-1,1])for(let i=0;i<6;i++){const u=onto(ARC[i]*s,R),v=onto(ARC[i+1]*s,R),e=s>0?D1:D0;slab([u,v,[v[0],e],[u[0],e]],mul(fl,s>0?1.03:.97),mul(WALL,.86))}
  if(k)b(E-.02,E,CD-.02,CD+.02,y,y,WALL,'');
  // the edge round the hole, where the ramp isn't
  if(k&&k<4)for(const s of[-1,1])for(let i=0;i<4;i++){const t0=FLAT+i*15.7,t1=t0+15.7,g=[p(t0*s,R+.02,y),p(t1*s,R+.02,y),p(t1*s,R+.02,y+PH),p(t0*s,R+.02,y+PH)],m=(t0+t1)/2*s;q(g,[-cos(m),0,sin(m)],COL[k],GL);q(g.map(e=>[e[0]+cos(m)*.05,e[1],e[2]-sin(m)*.05]),[cos(m),0,-sin(m)],mul(WALL,.95),GL);q([p(t0*s,R+.02,y+PH),p(t1*s,R+.02,y+PH),p(t1*s,RI,y+PH),p(t0*s,RI,y+PH)],UP,mul(WALL,1.05),GL)}
  // white lines between the bays, a number on the wall, a lamp or two
  if(k<4){for(let i=0;i<5;i++)b(bay(i)-1.25,bay(i)-1.17,D0+.3,D0+4.4,y+.013,y+.018,0xe9e4d6,'t');G.text({x:F.x,z:F.z,ux,uz,nx:F.nx,nz:F.nz},(bay(1)+bay(2))/2,Y+y+.16,D0+T+.012,.13,String(k||'G'),0xf1ebdd,{g:0xffd9a0,gk:.2});for(const a of[12.2,17]){b(a-.6,a+.6,-3.66,-3.54,y+H-.33,y+H-.25,0xe6e2d4,'flrk');b(a-.58,a+.58,-3.64,-3.56,y+H-.34,y+H-.33,0xfff4dc,'b',{g:0xffe2b0,gk:1})}}}
 // the ramp
 const n=20,w=TURN/n,RF=0xa39f96;for(let k=0;k<4;k++){const y=k*H;
  // where it's level, and you come off it
  for(let i=0;i<4;i++){const t0=-FLAT+i*FLAT/2,t1=t0+FLAT/2;q([p(t0,RC,y+(k?0:.012)),p(t1,RC,y+(k?0:.012)),p(t1,R,y+(k?0:.012)),p(t0,R,y+(k?0:.012))],UP,mul(RF,i%2?1:1.03),GL);const z=y+H;q([p(t0,RC,z-.25),p(t1,RC,z-.25),p(t1,R,z-.25),p(t0,R,z-.25)],DN,mul(WALL,.86),GL)}
  for(let i=0;i<n;i++){const t0=FLAT+i*w,t1=t0+w,h0=y+H*i/n,h1=y+H*(i+1)/n,m=(t0+t1)/2,out=[-cos(m),0,sin(m)],inn=[cos(m),0,-sin(m)],under=!k&&t0>=LOW-1;
   q([p(t0,RC,h0),p(t1,RC,h1),p(t1,1.8,h1),p(t0,1.8,h0)],UP,mul(RF,i%2?1:1.03),GL);q([p(t0,1.8,h0),p(t1,1.8,h1),p(t1,RI,h1),p(t0,RI,h0)],UP,mul(RF,i%2?1.03:1),GL);q([p(t0,1.72,h0+.012),p(t1,1.72,h1+.012),p(t1,1.8,h1+.012),p(t0,1.8,h0+.012)],UP,i%2?0xe9e4d6:RF);
   if(k||under)q([p(t0,RC,h0-.25),p(t1,RC,h1-.25),p(t1,R,h1-.25),p(t0,R,h0-.25)],DN,mul(WALL,.84),GL);
   const lo0=k?h0-.25:-.6,lo1=k?h1-.25:-.6;q([p(t0,R,lo0),p(t1,R,lo1),p(t1,R,h1+PH),p(t0,R,h0+PH)],out,mul(WALL,1.05),CAST);q([p(t0,R+.015,h0+.2),p(t1,R+.015,h1+.2),p(t1,R+.015,h1+.5),p(t0,R+.015,h0+.5)],out,COL[i<n/2?k:k+1]);
   q([p(t0,RI,h0),p(t1,RI,h1),p(t1,RI,h1+PH),p(t0,RI,h0+PH)],inn,mul(WALL,.97),GL);q([p(t0,RI,h0+PH),p(t1,RI,h1+PH),p(t1,R,h1+PH),p(t0,R,h0+PH)],UP,mul(WALL,1.08));if(under)q([p(t0,RI,0),p(t1,RI,0),p(t1,RI,h1-.25),p(t0,RI,h0-.25)],inn,mul(WALL,.9),GL);
   const v=1.45;for(const e of[out,inn])q([p(t0,3.2,h0+v),p(t1,3.2,h1+v),p(t1,3.2,h1+v+.03),p(t0,3.2,h0+v+.03)],e,DK);if(i%5===2){const a=onto(t0,3.21),c=w3([a[0],0,a[1]]);G.round(c[0],c[2],.05,.05,Y+h0+PH-.1,Y+h0+H-.2,WALL,6)}}}
 {const g=[p(LOW,RC,0),p(LOW,RI,0),p(LOW,RI,2.1),p(LOW,RC,2.1)],m=[-sin(LOW),0,-cos(LOW)];q(g,m,mul(WALL,.9),GL);q(g,m.map(v=>-v),mul(WALL,.9),GL)}
 // the post, with a stripe to mind; at the top the rim, a rail across where it only goes down
 const c=w3([CA,0,CD]);for(let k=0;k<4;k++){G.round(c[0],c[2],RC,RC,Y+k*H,Y+k*H+H,mul(WALL,k%2?.98:1.02),12);G.round(c[0],c[2],RC+.012,RC+.012,Y+k*H+.35,Y+k*H+.75,COL[k],12,{open:1})}G.round(c[0],c[2],RC,RC,Y+TOP,Y+TOP+1.25,WALL,12);G.round(c[0],c[2],.34,.3,Y+TOP+1.25,Y+16,COL[0],6);
 for(let i=0;i<n;i++){const t0=FLAT+i*w,t1=t0+w,m=(t0+t1)/2,z0=TOP-.05,z1=TOP+1.25,g=r=>[p(t0,r,z0),p(t1,r,z0),p(t1,r,z1),p(t0,r,z1)];q(g(R+.03),[-cos(m),0,sin(m)],mul(WALL,1.05),CAST);q(g(RI-.01),[cos(m),0,-sin(m)],mul(WALL,.97));q([p(t0,RI-.01,z1),p(t1,RI-.01,z1),p(t1,R+.03,z1),p(t0,R+.03,z1)],UP,mul(WALL,1.08));if(i%4===2)q([p(t0,R+.045,TOP+.5),p(t1,R+.045,TOP+.5),p(t1,R+.045,TOP+.8),p(t0,R+.045,TOP+.8)],[-cos(m),0,sin(m)],COL[4])}
 for(let i=0;i<4;i++){const t0=-FLAT+i*FLAT/2,t1=t0+FLAT/2;q([p(t0,RC,TOP),p(t1,RC,TOP),p(t1,R,TOP),p(t0,R,TOP)],UP,mul(RF,i%2?1:1.03))}
 {const e=[sin(FLAT),0,cos(FLAT)];for(const h of[.42,.84,1.2])for(const d of[e,e.map(v=>-v)])q([p(FLAT+1,RC,TOP+h),p(FLAT+1,RI,TOP+h),p(FLAT+1,RI,TOP+h+.05),p(FLAT+1,RC,TOP+h+.05)],d,DK)}
 // the cars, noses to the wall or out, as their owners like it
 if(car)for(const[i,k,v]of CARS)car(bay(i),D0+2.45,(i+k)%3?1.5708:-1.5708,Y+k*H,v);
 // one of them has a hat on the shelf in the back
 {const a=bay(1),k=2,d=D0+2.45;b(a-.16,a+.16,d+.62,d+.9,k*H+1.34,k*H+1.36,0x5a4030,'flrkt');b(a-.1,a+.1,d+.67,d+.85,k*H+1.36,k*H+1.47,0x6a4a38,'flrkt')}
 // the booth
 {const[a0,a1,d0,d1]=BO,t=.08,c=0x6f8f8a,ci=0xe2d8b8,wl=(u,v,g,h,y0,y1)=>b(u,v,g,h,y0,y1,c,'flrkt');
  wl(a0,BD[0],d0,d0+t,0,BH);wl(BD[1],a1,d0,d0+t,0,BH);wl(BD[0],BD[1],d0,d0+t,2.06,BH);b(BD[0],BD[1],d0,d0+t,2.055,2.06,c,'b');
  wl(a1-t,a1,d0,d1,0,1.02);wl(a1-t,a1,d0,d1,1.95,BH);wl(a1-t,a1,d0,d0+.3,1.02,1.95);wl(a1-t,a1,d1-.12,d1,1.02,1.95);b(a1-t,a1,d0+.3,d1-.12,1.94,1.95,c,'b');
  b(a0,a1,d0,d1,BH,BH+.07,0xe6dcc6,'flrktb');b(a0+.0,a0+.012,d0+t,d1,.0,BH,ci,'r',GL);b(a0,a1-t,d1-.012,d1,0,BH,ci,'k',GL);
  b(a0,a1-t,d0+t,d1,.013,.03,0x8a5a48,'t',GL);b(a1-.42,a1-t,d0+.75,d1-.02,.94,.98,0x9a7350,'flkt',GL);b(a1-.4,a1-t,d0+.8,d1-.04,0,.94,0x7a5a40,'lk');
  b(a1-.36,a1-.14,d1-.5,d1-.26,.98,1.16,0x8a4a3a,'flrkt');b(a1-.34,a1-.16,d0+.9,d0+1.1,.98,1.0,0xf1ebdd,'t');b(a1-.3,a1-.22,d0+1.2,d0+1.28,.98,1.08,0xd8d0bc,'flrkt');
  // keys on their hooks, a heater, a calendar
  const bw=a0+.02;b(bw,bw+.03,d1-1.5,d1-.35,1.32,1.95,0x9a7350,'flrktb');for(let i=0;i<6;i++)for(let j=0;j<3;j++)if((i*5+j*3)%7){const d=d1-1.4+i*.18,y=1.82-j*.2;b(bw+.03,bw+.05,d,d+.02,y-.1,y,0xc8a64f,'flrkb');b(bw+.03,bw+.045,d-.03,d+.05,y-.16,y-.09,COL[(i+j)%5],'flrkb')}
  b(a0+.02,a0+.28,d1-1.1,d1-.2,.1,.62,0xb9b2a2,'flrkt');for(let i=0;i<4;i++)b(a0+.28,a0+.29,d1-1.02+i*.2,d1-.9+i*.2,.18,.54,0xd06a3a,'r',{g:0xff8a4a,gk:.7});
  b(a0+.6,a0+.98,d1-.03,d1-.015,1.25,1.8,0xf1ebdd,'k');b(a0+.63,a0+.95,d1-.035,d1-.03,1.5,1.77,0x6d8fa0,'k');
  b(a0+1.2,a0+1.56,d0+1.0,d0+1.36,.42,.47,0x7a3f3a,'flrkt');b(a0+1.35,a0+1.41,d0+1.15,d0+1.21,.03,.42,DK,'flrk');b(a0+1.0,a0+1.3,d1-1.16,d1-.9,BH-.08,BH-.02,0xfff0cc,'flrkb',{g:0xffe2b0,gk:.9})}
 // what turned up, under the ramp
 {const[a,d]=onto(286,2.72);b(a-.35,a+.35,d-.2,d+.2,.0,.5,0x8a6a4a,'flrkt');b(a-.3,a-.05,d-.12,d+.12,.5,.62,0xb0584a,'flrkt');for(let i=0;i<5;i++){const t=270+i*10.5,m=p(t,3.06,1.25+(i%2)*.1),e=[cos(t),-sin(t)],s=[-e[1],e[0]],r=.13+i*.012,P=[];for(let j=0;j<8;j++){const g=j*Math.PI/4;P.push([m[0]+s[0]*Math.cos(g)*r,m[1]+Math.sin(g)*r,m[2]+s[1]*Math.cos(g)*r])}for(let j=0;j<8;j+=2)q([m,P[j],P[(j+1)%8],P[(j+2)%8]],[e[0],0,e[1]],mul(0xb9bcb8,j%4?1:1.1),GL)}}
 // the roof
 {const y=TOP;b(11.1,13,D0+.25,D0+.7,y+.4,y+.46,0x5f8a94,'flrktb');for(const a of[11.2,12.7])b(a,a+.2,D0+.3,D0+.65,y,y+.4,0x9a948a,'flrk');b(16.2,16.7,-5.6,-5.1,y,y+.42,0xb8926a,'flrkt');b(16.3,16.45,-5.45,-5.3,y+.42,y+.5,0xc9604a,'flrkt');
  for(const[a,s,c]of[[14.95,1,0xa9544a],[17.95,-1,0x4f7f93]]){b(a-.22,a+.22,-5.56,-5.12,y+.38,y+.44,c,'flrktb');for(const u of[-.2,.16])for(const v of[-5.54,-5.18])b(a+u,a+u+.04,v,v+.04,y,y+.38,DK,'flrk');b(a-s*.22-.02,a-s*.22+.02,-5.56,-5.12,y+.44,y+.88,c,'flrkt')}
  b(9.2,9.75,D1-.8,D1-.25,y,y+.5,0x6a4a3a,'flrk');b(9.24,9.71,D1-.76,D1-.29,y+.46,y+.47,0x4a382c,'t');b(9.46,9.48,D1-.54,D1-.52,y+.47,y+1.35,0x9a7350,'flrk');for(const[u,v,h,r]of[[0,0,.62,.17],[.05,-.06,.85,.14],[-.06,.05,1.08,.11]])b(9.47+u-r,9.47+u+r,D1-.53+v-r,D1-.53+v+r,y+h,y+h+.2,0x5f8a4a,'flrkt');for(const[u,v,h]of[[.17,.02,.68],[-.04,.19,.8],[.12,-.12,.98]])b(9.47+u-.035,9.47+u+.035,D1-.53+v-.035,D1-.53+v+.035,y+h,y+h+.07,0xd0503a,'flrktb');
  for(let i=0;i<5;i++)b(bay(i)-1.25,bay(i)-1.17,D0+1,D0+4.6,y+.004,y+.01,0xd8d2c2,'t')}
}};

/* ---------- things to read ---------- */
const L=(a,d,y,t,r=1.25)=>{const p=at(a,d);W.LOOKS.push({x:p[0],z:p[1],y:Y+y,t,r})};
L((IN1+A1-2.6)/2,D1+.5,0,['NO WALKING ON RAMP. And smaller, under it: use stairs.','Somebody has written next to that, in pen: what stairs.']);
{const[a,d]=onto(290,2.1);L(a,d,0,['Where the ramp gets too low to stand under, five hubcaps on nails, a little one, then bigger and bigger.','A card says FOUND. The box under them says FOUND, OTHER, and it\'s mostly one glove, over and over.'],1.3)}
L(BO[0]+.7,D1-1.0,0,['Keys, each with a dab of paint on it: yellow, blue, red, green. Six hooks across and three down.','On one of the empty ones there\'s a note folded very small.'],1);
L(bay(0),D0+4.7,H,['A car the color of brick, with a blanket over the back seat and a dog\'s whole nose on the window, many times.','The dog isn\'t in it. The window has the feeling he might be.']);
L(bay(1),D0+4.7,2*H,['A sand colored car. There\'s a brown hat on the shelf at the back, and a parking ticket from last Tuesday tucked in the band.'],1.2);
L(bay(3),D0+4.7,2*H,['Dust on this one, thick as felt. A finger has written HAPPY BIRTHDAY in it, and later, under that, AGAIN.'],1.2);
L(CA-1.35,CD+1.9,H,['Paint on the post, about as high as a bumper. Beige, red, a good deal of green, beige. You could count the years in it.','They made the ramp first, and measured a car after.'],1.15);
L(bay(1),D0+4.7,3*H,['The only car on the green floor. There\'s a folding chair next to it, folded.','The radio aerial has a cork on the end.'],1.2);
L(A0+1,-3,3*H,['Up in the corner, where the beam meets the wall, there\'s a nest with a drinking straw in it.','The straw has stripes. She\'s put it where you\'d see it.'],1.2);
L(9.6,D1-1.1,TOP,['A tomato plant in half a barrel, tied to a curtain rod. Three red ones.','PLEASE DO NOT, says the label, and then it has rained on the rest.'],1.1);
L(12,D0+1.1,TOP,['Somebody\'s front door, on two blocks, for a bench. It still has its number on it. 31.','You can post crumbs through the letter slot. People do.'],1.2);
L(15.5,D1-.6,TOP,['Windows, five floors of them, all with their lamps on, and in each one a person looking at a paper.','One\'s looking over here.'],1.2);
{const f=(da,dd)=>{const p=at(0,0),q=at(da,dd);return Math.atan2(q[1]-p[1],q[0]-p[0])},s=(id,a,d,y,h,da,dd)=>{const p=at(a,d);W.SEATS.push({id,x:p[0],z:p[1],y:Y+y,h,f:f(da,dd)})};s('corkdoor',11.6,D0+.5,TOP,.46,0,1);s('corkchair',17.95,-5.34,TOP,.44,-1,0)}

/* ---------- who's about ---------- */
if(root.OUT){const M=at(16,-4.8),r=(a,d)=>{const p=at(a,d);return[p[0]-M[0],p[1]-M[1]]};root.OUT(M,[
 {name:'Hesketh',hours:[8.5,17.8],look:{h:.97,style:'bun',glasses:1,top:0x7a4a5a,legs:0x3a3f4d,scarf:0xe0a83a},at:[[...r(BO[0]+1.38,BO[2]+1.18),r(A1,-2),{k:'stool',sit:.47,y:Y,stay:400}]],
  hello:['No car? Then it\'s nothing. Go on up, everyone does.','You\'re letting the warm out. No, stay, stay. You\'re keeping it in, if anything.'],again:['Still no car.'],
  now:{stool:['They come to the window and tell me a color. Blue, they say. I say, is that the floor or the car? And then they have to go and think.','It was meant to be wider. They built the ramp first. Then somebody went and measured a car.']},
  self:['I can tell from the engine who\'s had a bad day. It\'s mostly in second gear.','I knit up to one o\'clock and I undo it after lunch. It\'s for the hands. I\'ve got a drawer full of scarves already.'],bye:['Up\'s to the right. So\'s down, coming back.']},
 {name:'Willa Ormond',hours:[11.8,13.7],look:{h:1.0,style:'short',top:0xd9d0bc,legs:0x4a4550},at:[[...r(14.95,-5.34),r(17,-5.34),{k:'chair',sit:.44,y:Y+TOP,stay:300}]],
  hello:['Sit down if you want. That one\'s a good chair, it came from a dentist\'s.','It\'s nobody\'s. It\'s everybody\'s who can stand the ramp.'],again:['Four minutes left. I count the ramp as part of it.'],
  now:{chair:['I work over there. Third floor, fourth window. From here it looks like somebody tidy has it.','Egg. It\'s always egg. I like knowing.']},
  self:['I haven\'t got a car. I\'ve told them I\'m going to check on it. Eight years I\'ve been checking on it.'],bye:['If they ask you down there, it\'s a gray one.']},
 {name:'Pascoe',hours:[14,16.4],look:{h:1.04,style:'wild',old:1,coat:1,top:0x5a5a48,legs:0x4a4038},at:[[...r(18.6,-3.2),r(18,-8),{k:'lost',y:Y+2*H,stay:25}],[...r(13.2,-3.1),r(13.2,-8),{k:'lost2',y:Y+2*H,stay:30}],[...r(10.4,-3.3),r(8,-3.3),{k:'edge',y:Y+2*H,stay:25}]],
  hello:['It\'s on the red one. This is the red one.','Is this the red one? It is, isn\'t it.'],again:['I\'ve been up to the green. I\'ve been down to the blue. It\'s the red.'],
  now:{lost:['It isn\'t gone. Nobody\'d take it. You\'d have to want it.'],lost2:['My wife parked it. She\'s at her sister\'s until Thursday. She said, you\'ll see it straight away.'],edge:['Nice up here, though. You can see the street and none of them can see you\'ve lost a car.']},
  self:['I\'d know it by the feel of the door. I can\'t go feeling doors.'],bye:['Brown, she said. Or was that the one before.']},
 {name:'Tamsin Oduya',hours:[17.4,19.6],look:{h:1.0,style:'afro',skin:0x6b4531,top:0x3f6b66,legs:0x2f3540,bag:0xb0584a},at:[[...r(bay(1)+1.3,-5.2),r(bay(1)+1.3,0),{k:'car',y:Y+3*H,stay:200,pose:'lean'}]],
  hello:['I\'m not leaving yet, if you\'re after the space. I\'m listening to the end of this.','Shh. Trumpet.'],again:['It\'s a long one.'],
  now:{car:['They\'re lovely, all four of them, and the minute I\'m through the door it\'s Mama, Mama, Mama and somebody\'s got a bead up his nose. So. One song.','You\'d think they\'d all go at once, at six. Listen to it. It goes down like a bath.']},
  self:['I started parking at the top because it was the only space. Now it\'s empty all the way down and I still come up.'],bye:['If they play a good one next, I never saw you.']}])}
})(typeof window!=='undefined'?window:globalThis);
