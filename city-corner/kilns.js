// Round things you can go into: the three beehive kilns of The Brickworks (block 265), the kilns of two small works (b268.1, b270.6), and the two gasholders of the gasworks (block 247):
// the high one has a riveted door at its foot and an iron stair round its cage up to the crown, the low one a few steps up to its lid.
// Seen from farther off they are drawn by places.js and homes.js as before. Near by those ask W.KILN for the outside with its holes; everything you walk on, walk into or read is here.
// Directions are in degrees as on the ground: 0 east, 90 south, 180 west, 270 north. Heights count from the ground at the middle of each.
(function(root){
'use strict';
const W=root.WORLD,C=W&&W.CITY;if(!C)return;
const{ob,land}=C,hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,RAD=Math.PI/180,cos=a=>Math.cos(a*RAD),sin=a=>Math.sin(a*RAD),tan=a=>Math.tan(a*RAD),mod=a=>(a%360+360)%360,NC={nocam:1},NONE=[];
const mul=(c,k)=>{const f=v=>Math.min(255,v*k|0);return f(c>>16)<<16|f(c>>8&255)<<8|f(c&255)};
/* ---------- which there are: x,z the middle, r the outer corners, a which way the door looks, n sides, w half as wide as the door, sp where its arch begins and up how far it goes on ---------- */
const BIG={n:12,r:3.7,g:3.12,wall:2.4,in_:2.15,w:.56,sp:1.42,up:.56,big:1},SMALL={n:9,wall:2.16,in_:2.02,w:.46,sp:1.42,up:.46};
const ALL=[
 {id:'kiln3',kind:'warm',x:-576.641,z:310.891,a:251,no:'3',hole:0,...BIG},
 {id:'kiln2',kind:'set',x:-585.437,z:315.152,a:236,no:'2',hole:0,...BIG},
 {id:'kiln1',kind:'swift',x:-595.006,z:317.140,a:251,no:'1',hole:.8,...BIG},
 {id:'far1',kind:'pots',x:-533.124,z:435.781,a:165,r:2.226,H:7.896,...SMALL},
 {id:'far2',kind:'dry',x:-541.622,z:440.409,a:239.642,r:1.927,H:8.230,...SMALL},
 {id:'cinder',kind:'lunch',x:-483.267,z:475.076,a:58.449,r:2.195,H:7.577,...SMALL},
 {id:'gas1',kind:'gas',x:-298.433,z:293.032,a:211.037,r:7,h:11.6,rise:.9,n:24,w:.5,R:7.55,cols:12,c0:136.037,st:{s0:270,run:1.884,mid:29,midw:5.6,land:12,r0:7.8,r1:8.68},rail:4},
 {id:'gas2',kind:'gas',x:-334.330,z:322.651,r:4.6,h:2.6,rise:.3,n:16,R:5.15,cols:8,c0:136.037,st:{s0:157.5,run:3.1667,mid:-1,midw:0,land:12,r0:5.36,r1:6.2},rail:1}];
const FL=.11,CELL=1.5,ck=(x,z)=>(Math.floor(x/CELL)+4096)*8192+Math.floor(z/CELL)+4096,by=id=>ALL.find(o=>o.id===id);
for(const o of ALL){o.Y=land(o.x,o.z)+W.F0;o.S=[];o.grid=new Map();const X=o.x,Z=o.z;o.at=(a,r)=>[X+cos(a)*r,Z+sin(a)*r];
 const wd=180/o.n;o.side=g=>a=>{const d=mod(a-(o.a||0)+wd)%(2*wd)-wd;return g/cos(d)};
 if(o.kind!=='gas'){if(!o.g)o.g=o.r*cos(wd)-.26;o.go=o.r*cos(wd);// how far in the walls are, inside and outside
  // the roof, from inside and from outside: height over the ground at r from the middle
  if(o.big){o.R1=o.r*.97;o.K=.68;o.topIn=r=>o.in_+2.4*Math.sqrt(Math.max(0,1-(r/(o.g+.02))**2));o.topOut=r=>o.wall+o.R1*o.K*Math.sqrt(Math.max(0,1-(r/o.R1)**2))}
  else{const y1=o.H*.72,ra=o.r*.36,rb=o.r*.94;o.ra=ra;o.y1=y1;o.topOut=r=>r<ra?o.H:o.wall+(y1-o.wall)*clamp((rb-r)/(rb-ra),0,1);o.rh=ra-.16;o.topIn=r=>r<o.rh?o.H:o.in_+(y1-.1-o.in_)*clamp((o.g-r)/(o.g-o.rh),0,1)}}}
/* ---------- the iron stairs of the gasholders ---------- */
for(const o of ALL)if(o.st){const q=o.st,N=Math.round(o.h/.2)-1;let a=q.s0;q.sec=[];for(let k=1;k<=N;k++){const w=q.run+(k===q.mid?q.midw:0);q.sec.push({a0:a,a1:a-w,y:.2*k});a-=w}q.sec.push({a0:a,a1:a-q.land,y:o.h,top:1});q.e0=a;q.e1=a-q.land;q.all=q.s0-q.e1;
 q.at=(a,y)=>{const f=mod(q.s0-a);if(f>q.all)return null;for(const s of q.sec)if(f<=q.s0-s.a1)return s.y<=y+.26?s.y:null;return null};o.crown=r=>o.h+o.rise*(1-Math.min(r,o.r)/o.r)}
const landing=(o,a)=>{const f=mod(o.st.e0-a);return f<=o.st.land};
/* ---------- where you can stand ---------- */
const across=(o,dx,dz)=>Math.abs(dz*cos(o.a)-dx*sin(o.a)),along=(o,dx,dz)=>dx*cos(o.a)+dz*sin(o.a);
const floorOf=(o,dx,dz,y)=>{const r=hyp(dx,dz),h=y-o.Y;if(h>(o.kind==='gas'?o.h+6:9))return null;/* asked from high up, it's the ground that's meant */
 if(o.kind!=='gas')return r<o.side(o.g)(Math.atan2(dz,dx)/RAD)+.05||r<o.r+.1&&across(o,dx,dz)<o.w&&along(o,dx,dz)>0?o.Y+FL:null;
 if(r>o.st.r1+.04)return null;const a=Math.atan2(dz,dx)/RAD;
 if(r<o.r-.03&&h+.3>=o.crown(r))return o.Y+o.crown(r);if(r>=o.r-.03&&r<=o.st.r0&&h+.3>=o.h&&landing(o,a))return o.Y+o.h;
 if(r>=o.st.r0-.04){const s=o.st.at(a,h);return s===null?null:o.Y+s}
 if(o.w&&(r<o.r-.06||r<o.r+.3&&across(o,dx,dz)<o.w&&along(o,dx,dz)>0))return o.Y+FL;return null};
/* ---------- and what you walk into ---------- */
const beam=(o,a,r,hx,hz,y0,y1,q)=>{const[x,z]=o.at(a,r);const b=ob(x,z,hx,hz,-sin(a),cos(a),o.Y+y0,o.Y+y1,q);o.S.push(b);return b};// stands across the way a: hx along it, hz thick
const spoke=(o,a,r0,r1,off,y0,y1,t=.03)=>{const[x,z]=o.at(a,(r0+r1)/2);o.S.push(ob(x-sin(a)*off,z+cos(a)*off,(r1-r0)/2,t,cos(a),sin(a),o.Y+y0,o.Y+y1,NC))};
const thing=(o,rel,r,hx,hz,h,turn=0,y=0)=>{const a=(o.a||0)+rel,[x,z]=o.at(a,r),t=a+90+turn;const b=ob(x,z,hx,hz,cos(t),sin(t),o.Y+y,o.Y+FL+h,NC);o.S.push(b);return b};
for(const o of ALL){const w=180/o.n;
 if(o.kind!=='gas'){const t=(o.go-o.g)/2,r=o.g+t,hx=o.go*tan(w)+.03;for(let i=0;i<o.n;i++){const m=o.a+i*2*w;if(i){beam(o,m,r,hx,t,-1,o.wall);continue}for(const e of[-1,1]){const h=(hx-o.w)/2,[x,z]=o.at(m,r),f=e*(o.w+h);o.S.push(ob(x-sin(m)*f,z+cos(m)*f,h,t,-sin(m),cos(m),o.Y-1,o.Y+o.wall))}beam(o,m,r,o.w,t,o.sp+o.up-.03,o.wall)}continue}
 if(o.w){for(let i=0;i<o.n;i++){const m=o.a+i*2*w,hx=o.r*sin(w)+.06;if(i){beam(o,m,6.84,hx,.14,-1,o.h-.06);beam(o,m,6.98,hx,.24,-1,1.2,NC);continue}for(const e of[-1,1]){const h=(hx-o.w)/2,f=e*(o.w+h);for(const[r,t,y1]of[[6.84,.14,o.h-.06],[6.98,.24,1.2]]){const[x,z]=o.at(m,r);o.S.push(ob(x-sin(m)*f,z+cos(m)*f,h,t,-sin(m),cos(m),o.Y-1,o.Y+y1))}}beam(o,m,6.84,o.w,.14,2.12,o.h-.06)}
  // the rail in front of the water, and either side of the way over it
  for(let i=0;i<o.n;i++){const m=o.a+i*2*w,hx=5.55*tan(w)+.02;if(i){beam(o,m,5.55,hx,.03,-1,4,NC);continue}for(const e of[-1,1]){const h=(hx-.55)/2,[x,z]=o.at(m,5.55);if(h>.02)o.S.push(ob(x-sin(m)*e*(.55+h),z+cos(m)*e*(.55+h),h,.03,-sin(m),cos(m),o.Y-1,o.Y+4,NC));spoke(o,m,5.55,6.84,e*.56,-1,4)}}}
 else for(let i=0;i<o.n;i++)beam(o,i*2*w,o.r-.17,o.r*sin(w)+.04,.17,-1,o.h-.05);
 // the stair: what's under each step, and its rails
 const q=o.st,rc=(q.r0+q.r1)/2;for(const s of q.sec){const m=(s.a0+s.a1)/2,d=(s.a0-s.a1)/2,hx=rc*tan(d)+.03;const low=s.y<2.25&&!s.top,r2=low?o.r:q.r0;beam(o,m,(r2+q.r1)/2,hx,(q.r1-r2)/2,low?-1:s.y-.14,s.y-.03,NC);/* nobody gets in behind the lowest steps */beam(o,m,q.r1+.02,q.r1*tan(d)+.03,.03,s.y-.12,s.y+(o.rail>2?3:1),NC);if(!s.top)beam(o,m,q.r0-.02,q.r0*tan(d)+.03,.03,s.y-.12,s.y+(o.rail>2?3:1),NC)}
 spoke(o,q.e1,o.r-.15,q.r1,0,o.h-.12,o.h+o.rail);spoke(o,q.e0,o.r-.15,q.r0,0,o.h-.12,o.h+o.rail);{const n=o.rail>2?29:21,s=(360-q.land)/n;for(let i=0;i<n;i++){const m=q.e1-(i+.5)*s;beam(o,m,o.r-.15,(o.r-.15)*tan(s/2)+.03,.03,o.h-.1,o.h+o.rail,NC)}}}
W.KILNS=ALL;
/* ---------- the outsides near by, with their holes (asked for by places.js and homes.js) ---------- */
// one side of a wall with an arch in it: a frame G.frame gave, from y0 to y1
const ARCH=6,arc=(o,k)=>{const t=k/ARCH*Math.PI;return[-o.w*Math.cos(t),o.sp+o.up*Math.sin(t)]};
const outArch=(G,o,F,Y,y1,c,rim,T,out=0)=>{const h=F.L/2,k=mul(c,.72),w=o.w;for(const[a,b]of[[0,h-w],[h+w,F.L]])G.rect(F,a,b,Y-.4,Y+y1,0,c,{k0:.9,s:1});
 for(let i=0;i<ARCH;i++){const[p,q]=arc(o,i),[u,v]=arc(o,i+1);G.quad(F,[h+p,Y+q,0],[h+u,Y+v,0],[h+u,Y+y1,0],[h+p,Y+y1,0],c,{s:1});G.quad(F,[h+p,Y+q,-T],[h+u,Y+v,-T],[h+u,Y+v,out],[h+p,Y+q,out],mul(c,.6));
  // the bricks on end round it
  const e=1+.2/w,P=(x,y,s)=>[h+x*s,Y+o.sp+(y-o.sp)*(s===1?1:1+.2/o.up),out];for(let j=0;j<2;j++){const l=(a,b,t)=>a+(b-a)*t,a=[l(p,u,j/2),l(q,v,j/2)],b=[l(p,u,(j+1)/2),l(q,v,(j+1)/2)];G.quad(F,P(...a,1),P(...b,1),P(...b,e),P(...a,e),mul(rim,(i*2+j)%2?.9:1.04))}
  if(out)G.quad(F,[h+p*e,Y+o.sp+(q-o.sp)*(1+.2/o.up),out],[h+u*e,Y+o.sp+(v-o.sp)*(1+.2/o.up),out],[h+u*e,Y+o.sp+(v-o.sp)*(1+.2/o.up),0],[h+p*e,Y+o.sp+(q-o.sp)*(1+.2/o.up),0],rim)}
 G.quad(F,[h-w,Y,out],[h-w,Y,-T],[h-w,Y+o.sp,-T],[h-w,Y+o.sp,out],k);G.quad(F,[h+w,Y,-T],[h+w,Y,out],[h+w,Y+o.sp,out],[h+w,Y+o.sp,-T],k);
 for(const[a,b,f]of[[h-w-.2,h-w,'fl'],[h+w,h+w+.2,'fr']])G.box(F,a,b,Y-.1,Y+o.sp,0,out,rim,{f})};
const near2=(x,z)=>ALL.find(o=>Math.abs(o.x-x)<.6&&Math.abs(o.z-z)<.6);
const frame=(G,o,i,r)=>{const w=180/o.n,m=(o.a||0)+i*2*w;return G.frame(o.at(m+w,r),o.at(m-w,r))};
W.KILN={
 has:(x,z)=>!!near2(x,z),
 // a kiln. True if it's one of ours
 draw(G,x,z,c,c2){const o=near2(x,z);if(!o)return false;const Y=o.Y,n=o.n,T=o.go-o.g,rim=mul(c,1.16),dk=mul(c,.84);
  for(let i=0;i<n;i++){const F=frame(G,o,i,o.r);if(!i){outArch(G,o,F,Y,o.wall,c,rim,T,o.big?.09:.16);continue}G.rect(F,0,F.L,Y-.4,Y+o.wall,0,c,{k0:.88,k1:1,s:1});
   for(const y of o.big?[.62,1.62]:[1.02])G.box(F,-.02,F.L+.02,Y+y,Y+y+.13,0,.04,o.big?c2:0x5a5550,{f:'ft'})}
  const ringAt=(r0,y0,r1,y1,co,s=1)=>{for(let i=0;i<n;i++){const w=180/n,m=o.a+i*2*w,p=(a,r,y)=>{const q=o.at(a,r);return[q[0],Y+y,q[1]]};G.face(p(m+w,r0,y0),p(m-w,r0,y0),p(m-w,r1,y1),p(m+w,r1,y1),mul(co,i%2?1:1.035),s?{s:1}:null)}};
  if(o.big){const R=o.r,t1=o.hole?Math.acos((o.hole+.12)/o.R1)/RAD:86,N=4;ringAt(o.r,o.wall,o.r+.07,o.wall+.02,rim,0);ringAt(o.r+.07,o.wall+.02,o.R1,o.wall+.16,rim,0);for(let j=0;j<N;j++){const a=t1*j/N,b=t1*(j+1)/N;ringAt(o.R1*cos(a),o.wall+o.R1*o.K*sin(a),o.R1*cos(b),o.wall+o.R1*o.K*sin(b),mul(c,1.02+.03*j))}
   if(o.hole){const y=o.wall+o.R1*o.K*sin(t1);ringAt(o.hole+.12,y,o.hole+.1,y+.16,c2,0);ringAt(o.hole+.1,y+.16,o.hole,y+.16,rim,0);o.brim=y+.16}
   else{const q=o.at(0,0);G.round(q[0],q[1],.4,.34,Y+4.6,Y+5.5,c2,6)}
   // where the fires are fed, five round the foot, and the number over the door
   for(const i of[2,4,6,8,10]){const F=frame(G,o,i,o.r),h=F.L/2,lit=o.kind==='warm';G.box(F,h-.5,h+.5,Y-.2,Y+.92,0,.42,c2,{f:'lrt'});G.box(F,h-.5,h-.3,Y-.2,Y+.92,.4,.42,c2,{f:'f'});G.box(F,h+.3,h+.5,Y-.2,Y+.92,.4,.42,c2,{f:'f'});G.rect(F,h-.3,h+.3,Y+.62,Y+.92,.42,c2);G.rect(F,h-.3,h+.3,Y,Y+.62,.36,0x2a201c,lit?{g:0xe8743a,gk:.7}:null);G.box(F,h-.34,h+.34,Y+.3,Y+.35,.42,.45,0x3a3634,{f:'ft'})}
   const F=frame(G,o,0,o.r);G.box(F,F.L/2-.17,F.L/2+.17,Y+1.98+.24,Y+2.36+.2,.02,.12,0xe8dcc0,{f:'flrt'});G.text(F,F.L/2,Y+2.27,.125,.043,o.no,0x5a3a30,{g:0})}
  else{ringAt(o.r*.94+.09,o.wall,o.r*.94,o.wall+.1,rim,0);for(let j=0;j<3;j++){const l=(a,b,t)=>a+(b-a)*t;ringAt(l(o.r*.94,o.ra,j/3),l(o.wall+(j?0:0),o.y1,j/3),l(o.r*.94,o.ra,(j+1)/3),l(o.wall,o.y1,(j+1)/3),mul(c,.93+.03*j))}ringAt(o.r*.985,o.wall-.02,o.r*.94,o.wall,c,0);ringAt(o.ra,o.y1,o.ra*.94,o.H,mul(c,.9),0);ringAt(o.ra*.94+.05,o.H-.2,o.ra*.94+.05,o.H,rim,0);ringAt(o.ra*.94+.05,o.H,o.rh,o.H,dk,0);G.poly(Array.from({length:n},(_,i)=>o.at(i*360/n,o.rh)),Y+o.H-.5,0x241c1a)}
  return true},
 // a gasholder without its cage
 hold(G,x,z){const o=near2(x,z);if(!o||o.kind!=='gas')return false;const Y=o.Y,n=o.n,c=0x6f8a86,P=(a,r,y)=>{const q=o.at(a,r);return[q[0],Y+y,q[1]]},w=180/n,g=[1,.965,1.03,.98,1.015];const rows=o.w?[1.2,3.8,6.38,6.63,9.1,o.h]:[1.2,o.h];
  for(let i=0;i<n;i++){const F=frame(G,o,i,o.r),B=frame(G,o,i,o.r+.25),D=o.w&&!i,h=F.L/2,H=B.L/2;for(let j=0;j+1<rows.length;j++){const co=rows[j+1]-rows[j]<.4?0x5f7a76:mul(c,g[(i*3+j*2)%5]);if(D&&!j){G.rect(F,0,h-o.w,Y+rows[0],Y+rows[1],0,co);G.rect(F,h+o.w,F.L,Y+rows[0],Y+rows[1],0,co);G.rect(F,h-o.w,h+o.w,Y+2.12,Y+rows[1],0,co);continue}G.rect(F,0,F.L,Y+rows[j],Y+rows[j+1],rows[j+1]-rows[j]<.4?.05:0,co,{s:1})}
   if(!D){G.rect(B,0,B.L,Y-.3,Y+1.2,0,0x8d8578);G.face(P((o.a||0)+i*2*w+w,o.r+.25,1.2),P((o.a||0)+i*2*w-w,o.r+.25,1.2),P((o.a||0)+i*2*w-w,o.r-.02,1.2),P((o.a||0)+i*2*w+w,o.r-.02,1.2),0xa39a8a)}
   else{for(const[a,b]of[[0,H-o.w],[H+o.w,B.L]]){G.rect(B,a,b,Y-.3,Y+1.2,0,0x8d8578);G.rect(B,a,b,Y+1.2,Y+1.2,0,0xa39a8a);G.quad(B,[a,Y+1.2,0],[b,Y+1.2,0],[b,Y+1.2,-.27],[a,Y+1.2,-.27],0xa39a8a)}G.quad(B,[H-o.w,Y-.1,0],[H-o.w,Y-.1,-.5],[H-o.w,Y+1.2,-.5],[H-o.w,Y+1.2,0],0x7a7266);G.quad(B,[H+o.w,Y-.1,-.5],[H+o.w,Y-.1,0],[H+o.w,Y+1.2,0],[H+o.w,Y+1.2,-.5],0x7a7266);
    // the door: a frame with rivets, and the leaf that's been open for years
    const I=0x4d5f5e,L=0x9a5a40;for(const[a,b,p,q]of[[h-o.w-.12,h-o.w,.1,2.24],[h+o.w,h+o.w+.12,.1,2.24],[h-o.w,h+o.w,2.12,2.24]])G.box(F,a,b,Y+p,Y+q,-.02,.06,I,{f:'flrtb'});for(let k=0;k<6;k++)for(const a of[h-o.w-.06,h+o.w+.06])G.box(F,a-.02,a+.02,Y+1.28+k*.17,Y+1.32+k*.17,.06,.08,mul(I,1.3),{f:'ft'});G.quad(F,[h-o.w,Y+2.12,-.3],[h+o.w,Y+2.12,-.3],[h+o.w,Y+2.12,0],[h-o.w,Y+2.12,0],mul(c,.6));for(const e of[-1,1])G.quad(F,...(e<0?[[h-o.w,Y+1.2,0],[h-o.w,Y+1.2,-.3],[h-o.w,Y+2.12,-.3],[h-o.w,Y+2.12,0]]:[[h+o.w,Y+1.2,-.3],[h+o.w,Y+1.2,0],[h+o.w,Y+2.12,0],[h+o.w,Y+2.12,-.3]]),mul(c,.7));
    {const e=h+o.w+.06,V=(u,y,d=0)=>[e+u*.5-d*.86,Y+y,.3+u*.86*1.0+d*.5];G.quad(F,V(0,.14),V(1.0,.14),V(1.0,2.1),V(0,2.1),L);G.quad(F,V(1.0,.14,-.05),V(0,.14,-.05),V(0,2.1,-.05),V(1.0,2.1,-.05),mul(L,.85));G.quad(F,V(1,.14),V(1,.14,-.05),V(1,2.1,-.05),V(1,2.1),mul(L,1.1));for(const y of[.5,1.7])G.quad(F,V(0,y,.012),V(.8,y,.012),V(.8,y+.08,.012),V(0,y+.08,.012),mul(L,.75))}
    G.box(F,h-.52,h+.52,Y+2.4,Y+2.62,0,.03,0xe8dcc0,{f:'flrt'});G.text(F,h,Y+2.46,.035,.021,'NO MATCHES',0x8a3a2a,{g:0})}}
  // the crown
  for(let i=0;i<n;i++){const a=(o.a||0)+i*2*w,co=mul(0x7f9a94,g[(i*2)%5]);G.face(P(a+w,o.r,o.h),P(a-w,o.r,o.h),P(a-w,o.r*.5,o.crown(o.r*.5)),P(a+w,o.r*.5,o.crown(o.r*.5)),co);if(i%2===0){const p=P(a+w,o.r*.5,o.crown(o.r*.5)),b=P(a-w,o.r*.5,o.crown(o.r*.5)),d=P(a-3*w,o.r*.5,o.crown(o.r*.5)),e=P(a,0,o.crown(0));G.face(p,b,e,e,mul(co,1.02));G.face(b,d,e,e,mul(co,1.02))}}
  // the sides of the stair
  {const q=o.st,S=q.sec,m=4;for(const[r,e]of[[q.r1,1],[q.r0,-1]])for(let k=0;k<S.length;k+=m){const A=S[k],E=S[Math.min(S.length-1,k+m-1)],y0=A.y,y1=k+m<S.length?S[k+m].y:E.y,p=[P(A.a0,r,y0-.3),P(E.a1,r,y1-.3),P(E.a1,r,y1+.0),P(A.a0,r,y0+.0)];e>0?G.face(p[0],p[1],p[2],p[3],0x4d5f5e):G.face(p[1],p[0],p[3],p[2],0x43524f)}}
  return true}};
/* ---------- what stands about in them (drawn further down) ---------- */
const K3=by('kiln3'),K2=by('kiln2'),K1=by('kiln1'),F1=by('far1'),F2=by('far2'),CI=by('cinder'),G1=by('gas1'),G2=by('gas2');
const FIRES=[60,120,180,240,300],BL=17,bladeAt=i=>42+i*(276/(BL-1)),bladeH=[5,8,11,13,14,14,14,14,14,14,14,13,14,12,9,6,3];// kiln 2: how many bricks high each stack is by now
for(const r of FIRES)thing(K3,r,K3.g-.27,.52,.27,1);thing(K3,0,.35,.62,.42,.62,24);thing(K3,150,2.2,.19,.19,.42);thing(K3,30,2.62,.3,.2,.5);
for(let i=0;i<BL;i++){const h=bladeH[i]*.15;if(h>.5)thing(K2,bladeAt(i),2.42,.36,.68,h);else thing(K2,bladeAt(i),2.42,.36,.68,.5)}thing(K2,20,2.5,.28,.42,.7);
thing(K1,150,1.75,.26,.26,.5);thing(K1,215,2.1,.3,.2,.45);thing(K1,95,2.85,.35,.1,2);C&&K1.S.push(Object.assign(ob(K1.x+.55,K1.z+.35,.1,.1,1,0,K1.Y-1,K1.Y+1.6),NC));
for(const[r,q,h]of[[62,.3,1.3],[92,.3,1.5],[122,.3,1.5],[238,.3,1.5],[268,.3,1.4],[298,.3,1.1]])thing(F1,r,F1.g-.26,.42,.24,h);thing(F1,180,F1.g-.42,.4,.4,1.3);
thing(F2,180,F2.g-.24,.5,.24,1);thing(F2,268,F2.g-.2,.46,.18,.45);
thing(CI,205,1.22,.24,.24,.46);thing(CI,150,1.28,.3,.24,.6);thing(CI,290,CI.g-.2,.24,.2,.5);
thing(G1,150,1.9,.22,.22,.46);thing(G1,215,4.6,.25,.95,.95,8);thing(G1,95,4.9,.3,.3,.4);
{const q=(o,a,r,hx,hz,h,t=0)=>{const[x,z]=o.at(a,r),b=o.Y+o.crown(r);o.S.push(ob(x,z,hx,hz,cos(a+90+t),sin(a+90+t),b-.5,b+h,NC))};G1.top=q;q(G1,90,3.5,.55,.55,.16);q(G1,196,5.7,.2,.2,.3);q(G2,250,3.55,.3,.22,.42);q(G2,286,3.5,.24,.2,.42,20)}
/* ---------- all of it in little squares, so that nobody has to ask everything ---------- */
for(const o of ALL)for(const s of o.S){const e=(s.r||hyp(s.hx,s.hz))+.75;for(let i=Math.floor((s.x-e)/CELL);i<=Math.floor((s.x+e)/CELL);i++)for(let j=Math.floor((s.z-e)/CELL);j<=Math.floor((s.z+e)/CELL);j++){const k=(i+4096)*8192+j+4096;(o.grid.get(k)||o.grid.set(k,[]).get(k)).push(s)}}
for(const o of ALL)o.reach=o.kind==='gas'?o.st.r1+1:o.r+.9;
const boxed=(x,z)=>{if(z<274||z>490||x<-606||x>-282)return null;for(const o of ALL)if(Math.abs(x-o.x)<o.reach&&Math.abs(z-o.z)<o.reach)return o;return null};
W.LANDS.push({id:'kilns',has:(x,z)=>!!boxed(x,z),h:(x,z,y)=>{const o=boxed(x,z);return o?floorOf(o,x-o.x,z-o.z,y):null},
 near:(x,z,eye)=>{const o=boxed(x,z);if(!o)return NONE;const L=o.grid.get(ck(x,z))||NONE;if(!eye||o.kind==='gas')return L;/* the roof, for whoever looks over your shoulder */const r=hyp(x-o.x,z-o.z);return r>o.r||r<(o.hole||o.rh||0)?L:L.concat(ob(x,z,2,2,1,0,o.Y+(r<o.g?o.topIn(r):o.in_),o.Y+o.topOut(r)))}});

/* ---------- the rooms, as the rest of the city knows them, and their light ---------- */
const lamp=(o,rel,r,y,p,R,c=0xffd9a0,k)=>{const[x,z]=o.at((o.a||0)+rel,r);return{x,z,y:o.Y+y,p,r:R,c,k}},win=(o,rel,r,y,a)=>{const[x,z]=o.at((o.a||0)+rel,r);return{x,z,y:o.Y+y,a}};
const COAL=0xff7a30,ROOMY=ALL.filter(o=>o.a!==undefined);
for(const o of ROOMY){const g=o.kind==='gas'?6.8:o.g;o.room={id:'kilns/'+o.id,x0:o.x-g,x1:o.x+g,z0:o.z-g,z1:o.z+g,name:o.kind==='gas'?'The big gasholder':'The kiln',turn:o.kind==='gas'?1.7:3.4,style:{},W:[],lamps:[],wins:[win(o,0,g-.1,1.1,o.big?2.8:2.3)]}}
K3.room.lamps=[...FIRES.map(r=>lamp(K3,r,K3.g-.75,.55,.62,3,COAL,'fire')),lamp(K3,28,2.75,1.95,.75,3.6)];
K2.room.lamps=[lamp(K2,24,2.85,1.95,1,4.6),lamp(K2,200,1.35,2.75,.85,4.2)];K1.room.lamps=[lamp(K1,-32,2.8,1.9,.7,3.6)];K1.room.wins.push(win(K1,0,0,4.5,5.5),win(K1,0,0,2.2,1.1));
F1.room.lamps=[lamp(F1,30,F1.g-.25,1.75,1,3.6)];F2.room.lamps=[lamp(F2,180,F2.g-.7,.55,1,3,COAL,'fire'),lamp(F2,40,F2.g-.2,1.8,.7,3)];CI.room.lamps=[lamp(CI,318,CI.g-.25,1.75,.9,3.4)];
for(const o of[F1,F2,CI])o.room.wins.push(win(o,0,0,4.6,2.2),win(o,0,0,2.5,.5));
G1.room.lamps=[lamp(G1,16,6.55,2.5,1.2,7),lamp(G1,186,6.55,2.5,1,7),lamp(G1,186,1.2,3.2,.5,4)];G1.room.wins=[win(G1,0,6.6,1.2,3),win(G1,0,0,5.5,1.6),win(G1,90-G1.a,3.5,7.6,3)];
{const r0=W.room;W.room=(x,y,z)=>{const o=boxed(x,z);if(o&&o.room){const r=hyp(x-o.x,z-o.z),h=y-o.Y;if(h>-.4&&r<(o.kind==='gas'?6.86:o.side(o.g)(Math.atan2(z-o.z,x-o.x)/RAD)+.04)&&h<(o.kind==='gas'?o.h-.6:o.topIn(r)+.1))return o.room}return r0(x,y,z)}}
const onStair=(o,p)=>{const r=hyp(p.x-o.x,p.z-o.z);return p.y-o.Y>.2&&r>o.st.r0-.3&&r<o.st.r1+.1};
{const t0=W.TURN;W.TURN=p=>{const o=boxed(p.x,p.z);return o&&o.st&&onStair(o,p)?3:t0?t0(p):0}}
// a head stops at the bricks
W.STEPS=W.STEPS||[];W.STEPS.push(w=>{const p=w.p;if(p.on||p.vy<=0)return;const o=boxed(p.x,p.z);if(!o||o.kind==='gas')return;const r=hyp(p.x-o.x,p.z-o.z);if(r>o.g)return;const t=o.topIn(Math.min(o.g-.05,r+.12));if(p.y-o.Y+1.72>t){p.y=o.Y+t-1.72;p.vy=0}});
// where the sun comes from at this hour, as view.js has it
const sunAt=H=>{const d=clamp((H-5.6)/14.6,0,1),az=d*Math.PI,al=Math.max(.16,Math.sin(d*Math.PI)*1.02),v=[Math.cos(az)*Math.cos(al),Math.sin(al),Math.sin(az)*Math.cos(al)*.72],l=hyp(...v);return v.map(q=>q/l)};
// where a ray of it ends that came in at x,y,z (from the middle): on the floor or on the wall, R from the middle
const lands=(x,y,z,s,R,fl)=>{const tf=(y-fl)/s[1],a=s[0]*s[0]+s[2]*s[2],b=-(x*s[0]+z*s[2]),c=x*x+z*z-R*R,D=b*b-a*c,tw=a>1e-6&&D>0?(-b+Math.sqrt(D))/a:1e9,t=Math.min(tf,tw);return[x-s[0]*t,y-s[1]*t,z-s[2]*t]};
K1.sun={x:0,z:0,y:4.62,r:.74,R:3.02,fl:FL+.025};G1.sun={x:0,z:3.5,y:11.95,r:.42,R:6.7,fl:FL+.03};

/* ---------- things to read ---------- */
const L=(o,rel,r,y,t,R=1.25)=>{const[x,z]=o.at((o.a||0)+rel,r);W.LOOKS.push({x,z,y:o.Y+y,t,r:R})};
L(K3,-14,3.95,0,['The number\'s painted on a plate that belonged to a plate rack. 3.','The arch is only as high as somebody who used to work here. You can see where his cap went.'],1.1);
L(K3,120,2.2,FL,['Three loaves, on a board, on top of the fire. A paper under each with a house number on it.','Nineteen\'s is the lopsided one.'],1.1);
L(K3,180,2.2,FL,['A cat, on the warmest brick in the city. She has the shape of the brick by now.','One ear goes round after you. The rest is off duty.'],1.1);
L(K3,240,2.2,FL,['Behind the bars it\'s orange all the way in, with small blue bits that walk about on top.','You can stand here. It\'s like standing next to somebody who\'s just run home.'],1.1);
L(K3,300,2.2,FL,['Gloves, drying, with the fingers up. One pair is much smaller than the others.','A boot full of newspaper.'],1.1);
L(K3,8,.95,FL,['Eleven bricks with chalk numbers and no roof over them, to see what a slow fire does.','Seven has a crack in it already. Somebody has drawn a plaster over the crack.'],1);
L(K2,-15,3.95,0,['2. Below it, small, in pencil: "mind the barrow." Below that: "mind it yourself."']);
L(K2,180,1.55,FL,['Raw bricks, on edge, a finger apart, right up to where the roof starts to lean. The fire has to be able to walk between them.','There\'s one put in the wrong way round, high up, too far in to get at now.'],1.2);
L(K2,318,1.75,FL,['This stack\'s only got as far as three. There\'s half a biscuit on it.'],1);
L(K2,20,2.0,FL,['A barrow, still loaded. Every brick in it has the same thumb on it, bottom left.'],1.1);
L(K2,68,1.7,FL,['A chalk line on the wall at shoulder height, with writing: LILY UP TO HERE. And higher: LILY ON BARROW.'],1);
L(K1,-15,3.95,0,['1. The arch has a broom handle across it at the top, so nobody walls it up by mistake.']);
L(K1,95,2.4,FL,['The nests are mud and feathers and spit, stuck up under the bricks where it starts to curve. Nine of them.','Six of them have faces. One has a leg over the side.'],1.3);
L(K1,150,1.25,FL,['An umbrella tied to a chair, green and white where it was once only green.','The person who sits here has thought about it.'],1);
L(K1,215,1.6,FL,['A notebook with a pencil on a string. "In 8.14. Out 8.14. In 8.15." It goes on like that for pages.','On the last one, instead of a time, it says "rain, thank goodness."'],1.1);
L(K1,0,1.0,FL,['A birch, coming up between the bricks where the light lands. It leans this way in the morning, they say, and that way after tea.','Somebody has given it a stick, and tied it with a shoelace.'],1);
L(F1,180,1.0,FL,['A pot you could bath a child in. It won\'t go out through the arch. It was made in here, on the spot, for a bet.','There\'s a bus ticket at the bottom.'],1.05);
L(F1,92,1.15,FL,['Flowerpots inside flowerpots inside flowerpots, up past your head. If you knock one, the whole row answers.'],1);
L(F1,268,1.15,FL,['The little ones, for seeds. There must be four hundred. A finger mark round each rim, from being taken off the wheel.','SECONDS, says the card. And then: they\'re only shy.'],1);
L(F2,180,1.0,FL,['A low fire, kept in with a brick across the door. A towel on the rail, and a tin with something with cloves in it.'],1);
L(F2,90,1.15,FL,['A line of socks, right round the wall. No two next to each other are the same, but they\'re all here somewhere.','Eleven, and at the end of the row a mitten.'],1.05);
L(F2,268,1.0,FL,['Somebody has scratched the bench: KEEP MY PLACE. The s-shaped burn next to it was there first.'],1);
L(CI,150,.9,FL,['A lunch tin, open. An egg, a slice of something dark, and a note that only says "Tuesday."','It\'s got a second cup in it. It\'s clean.'],1);
L(CI,96,1.2,FL,['A calendar, two years old. It\'s kept for the picture: a lake, and a chair like this one next to it.'],1);
L(CI,290,1.15,FL,['A geranium in a paint tin. It gets the sun for about twenty minutes a day, straight down the chimney, and makes the most of it.'],1);
L(CI,10,.45,FL,['If you stand in the middle and look up, there\'s a round bit of sky, as big as a plate.','A cloud goes over it in four seconds. A gull goes over it in less.'],.8);
L(G1,-9,7.7,0,['The door\'s as thick as a book, and it has been open so long that the paint has grown over the hinges.','NO MATCHES. Under it somebody has struck one.'],1.1);
L(G1,60,5.1,FL,['Hundreds of holes no bigger than a peppercorn, where rivets were. In the day it\'s stars in there.','At night it\'s only the lamp in the yard, through three of them.'],1.2);
L(G1,-28,5.0,FL,['The water that used to keep the gas in. It goes all the way round. It\'s black, and as still as a floor.','There\'s a little boat in it. The draft takes it round one way as far as the door, and then the other way.'],1.2);
L(G1,140,5.0,FL,['Chalk marks on the iron, in fives. SAID ONCE, it says above them. HEARD ELEVEN TIMES.','And lower down, in a child\'s writing: BURP. 14.'],1.2);
L(G1,-90,2.6,FL,['Numbers chalked on the floor: 11, 12, 1, 2, 3, in a bent row. There\'s one hole in the roof big enough for the sun.','It comes to each of them in turn. Somebody has moved the 3, and then moved it back.'],1.3);
L(G1,215,3.9,FL,['A bicycle. It\'s dry in here, and nobody has ever thought of looking.','The bell\'s been taken off. You can see why, if you cough.'],1.1);
{const S=G1.st.sec,m=S[29],r=8.24,a=(m.a0+m.a1)/2,[x,z]=G1.at(a,r),[u,v]=G1.at(G1.st.s0+4,8.3);W.LOOKS.push({x:u,z:v,y:G1.Y,r:1.2,t:['ONE AT A TIME, it says at the bottom of the stair. Fifty eight of them, thin as a baking tray.','The paint\'s gone from the middle of each. Just the middle.']});
 const T=(a,r,t,R=1.2)=>{const[x,z]=G1.at(a,r);W.LOOKS.push({x,z,y:G1.Y+G1.crown(r),t,r:R})};
 T(90,2.55,['A hole with a grating over it. It\'s dark down there, and a long way, and there\'s one bright spot on the floor.','If you say something it comes back up a bit later, and lower.']);
 T(196,5.2,['A tin of gray green with a brush across it. The brush has set.','One plate has been done, very neatly. There are two hundred and six.']);
 T(28,6.2,['This side there\'s a crane on legs, and a roof with FRESH ICE on it, and then it\'s only water. The ships look as if they\'d been put down on it.','Wash day in the street below. You could name them all by their sheets.'],1);
 T(292,6.2,['The other way it\'s a green with a pond, and the railway going past on its long legs, and after that roofs, and roofs, until they go pale.','A train takes as long to cross it as a snail takes to cross a wall.'],1)}
{const T=(a,r,t,R=1.1)=>{const[x,z]=G2.at(a,r);W.LOOKS.push({x,z,y:G2.Y+G2.crown(r),t,r:R})};
 T(60,2.2,['Footprints, in chalk, going round. Left, right, together. One pair is big, and one pair keeps being rubbed out.','The iron\'s a bit dented where the turn comes.']);
 T(286,2.85,['A radio with a coat hanger for an aerial. Down here on the lid it gets three stations, and one of them is a taxi.'],1)}
for(const[id,o,rel,r,h,f]of[['kilnstool',K3,150,2.2,.42,0],['kilncrate',K1,215,2.1,.45,0],['dryseat',F2,268,F2.g-.2,.45,0],['lunchchair',CI,205,1.22,.46,0],['gaschair',G1,150,1.9,.46,0]]){const a=o.a+rel,[x,z]=o.at(a,r);W.SEATS.push({id,x,z,y:o.Y+FL,h,f:(a+180+f)*RAD})}
{const[x,z]=G2.at(250,3.55);W.SEATS.push({id:'lidcrate',x,z,y:G2.Y+G2.crown(3.55),h:.42,f:70*RAD})}

/* ---------- who's there ---------- */
if(root.OUT){const R=(o,rel,r)=>{const a=(o.a||0)+rel;return[cos(a)*r,sin(a)*r]},put=(o,L_)=>root.OUT([o.x,o.z],L_),y=o=>o.Y+FL;
 put(K3,[{name:'Dov Pellerin',hours:[5,13.5],look:{h:1.04,style:'beard',old:1,top:0x8a6a50,legs:0x4a4038,cap:0x5a4a40},own:1,
   at:[[...R(K3,122,2.05),R(K3,120,4),{k:'fire',y:y(K3),stay:34,pose:'fix'}],[...R(K3,236,2.0),R(K3,240,4),{k:'fire',y:y(K3),stay:26,pose:'fix',via:[R(K3,180,1.75)]}]],
   hello:['In or out, but not in the arch. You\'re standing in the draft it breathes with.','Morning. Take your coat off or you\'ll be sorry when you leave.'],again:['Same fire. I only top it up.','You\'ve got a bit of color. It suits you.'],
   now:{fire:['One shovel, and then you go away and think about something else. People put on two. That\'s the whole trouble with people.','This hole burns yellow. The others burn orange. I\'ve had it out and put it back, and it burns yellow.']},
   self:['The bread\'s not mine. Lady at nineteen, her oven has moods. She sends it over in a pram.','I\'m not baking bricks today. I\'m just drying the walls out. You wouldn\'t put a wet pot on, would you.'],bye:['Pull your collar up. It isn\'t cold out, it only feels like it.']},
  {who:'A woman with her sleeves rolled up',hours:[20.5,29],look:{style:'tail',top:0x9a4a3a,legs:0x3a3f4d,apron:0x6a5a4a},own:1,
   at:[[...R(K3,150,2.2),R(K3,240,3),{k:'stool',sit:.42,y:y(K3),stay:80}],[...R(K3,178,2.0),R(K3,180,4),{k:'fire',y:y(K3),stay:18,pose:'fix'}]],
   hello:['Evening. That\'s my supper by your foot.'],again:['It ticks when it cools. That\'s not it. That\'s my watch.'],now:{stool:['I read by number four. Number two spits.','There\'s a man goes round out there with a torch. I hear his keys, he sees my light, and that\'s us. Six years.'],fire:['Shh, a minute. You can hear if it wants any.']},self:['I like nights. You get the whole day, and you get it when it\'s empty.'],bye:['Night, then. Mind the cat, she\'s changed bricks.']}]);
 put(K2,[{name:'Amparo Quist',hours:[7,15.5],look:{style:'short',top:0x4f7f77,legs:0x5a4a40,apron:0x8a6a50},own:1,
   at:[[...R(K2,300,1.35),R(K2,302,3),{k:'stack',y:y(K2),stay:40,pose:'work'}],[...R(K2,196,1.3),R(K2,196,3),{k:'look',y:y(K2),stay:22}]],
   hello:['Don\'t lean. Any of it. Lean on yourself.'],again:['Four hundred since you were here. Three hundred and ninety nine, he dropped one.'],
   now:{stack:['Edge, gap, edge, gap, and then across. If you can get your finger in, so can the fire.','Two, and two, and... no, give me a straight one. That\'s a banana.'],look:['See, from here you can tell it\'s going to be good. From there it\'s only bricks.']},self:['I did wedding cakes before. It\'s the same job. It\'s the same job exactly, only nobody cries.'],bye:['Out backwards, and arms in.']},
  {name:'Teddy Oyelaran',hours:[7,15.5],look:{style:'afro',top:0xe0b050,legs:0x4a5a78,h:1.06},own:1,
   at:[[...R(K2,12,1.75),R(K2,20,2.6),{k:'barrow',y:y(K2),stay:36,pose:'work'}],[...R(K2,350,.75),R(K2,302,2),{k:'pass',y:y(K2),stay:26,via:[R(K2,0,1.2)]}]],
   hello:['She says I throw them. I don\'t throw them, I let go of them early.'],again:['Is it three yet? It feels like it\'s been three for a while.','Banana. She calls them bananas. It\'s a brick with a personality.'],
   now:{barrow:['Thirty to a load. I tried forty and I met the wheel.','I\'ve got a brick at home, from here. My mum uses it for the door.'],pass:['Two to her, one to me, and that one\'s for sitting on.']},self:['I sing in here, once she\'s gone. It makes you sound like you\'ve got brothers.'],bye:['Is it raining? No? You\'d tell me?']}]);
 put(K1,[{name:'Miss Imogen Tarr',hours:[[7.5,11.5],[17,20]],look:{style:'bun',old:1,top:0x5f7a5a,legs:0x5a5048,glasses:1,scarf:0xd9c070},own:1,
   at:[[...R(K1,150,1.75),R(K1,20,1),{k:'chair',sit:.46,y:y(K1),stay:90}]],
   hello:['Shh. No, you\'re all right. They don\'t mind talking. It\'s me that minds.','Stand under the edge of this, unless you\'re fond of that shirt.'],again:['That was the left hand one. Or it was the other one, being her.'],
   now:{chair:['They come straight down the hole like letters. I\'ve never seen one touch the side.','They can\'t stand up, you know. Little bits of legs. So it\'s the air, or it\'s the wall, and nothing in between.','Listen to that lot up there. School\'s out.']},self:['The brick people wanted this kiln back, in the spring. I wrote them a letter. I wrote them a number of letters.','They\'ll be off south one morning and I\'ll come in and it\'ll be a kiln.'],bye:['Go out low, there\'s a good person.']},
  {who:'A boy with one shoelace',hours:[15.2,18.4],look:{kid:.68,style:'short',top:0xb0584a,legs:0x4a5a78},own:1,
   at:[[...R(K1,250,1.5),R(K1,95,3),{k:'nest',y:y(K1),stay:30}],[...R(K1,40,1.35),R(K1,0,0),{k:'tree',y:y(K1),stay:20,via:[R(K1,320,1.6)]}]],
   hello:['The tree\'s mine. I put my lace on it.'],again:['It\'s grown. You wouldn\'t notice. I notice.'],now:{nest:['There\'s one in the third nest who looks like my uncle.','They sleep up in the air. She told me. They go really high and they just leave themselves on.'],tree:['If it gets to the hole it can look out. That\'s a hundred years. I did the sum.']},self:['I had to go home in one shoe. It was worth it.'],bye:['Don\'t kick it by accident.']}]);
 put(F1,[{name:'Ludo Verhaag',hours:[9,16.8],look:{style:'wild',top:0x7a90a0,legs:0x5a4a40,apron:0xa8604a},own:1,
   at:[[...R(F1,95,.85),R(F1,92,3),{k:'rows',y:y(F1),stay:32,pose:'work'}],[...R(F1,262,.8),R(F1,268,3),{k:'small',y:y(F1),stay:30,pose:'fix',via:[R(F1,0,.45)]}]],
   hello:['Wait... that one\'s a B. Sorry. Hello.'],again:['I had a tune for a minute. Then I sold the G.'],
   now:{rows:['You tap it, and if it rings, it\'s sound. If it goes tock, it\'s for herbs.','Eights go in tens, tens go in twelves, and then there\'s this one, that doesn\'t go in anything.'],small:['These I only blow on. You\'d be surprised what\'s in them. A spider and a button, today.']},self:['A lady came and bought two hundred. I said, what are you growing? Nothing, she says, I\'m going to paint them. I still think about that.'],bye:['Elbows, elbows. Thank you.']}]);
 put(F2,[{name:'Nadezhda Ruiz',hours:[9.5,14],look:{style:'bun',top:0xd9d0bc,legs:0x6a5a78,scarf:0xb0584a},own:1,
   at:[[...R(F2,75,.8),R(F2,92,3),{k:'line',y:y(F2),stay:34,pose:'work'}],[...R(F2,268,F2.g-.2),R(F2,120,2),{k:'bench',sit:.45,y:y(F2),stay:50}]],
   hello:['Duck. There\'s a wet one.'],again:['This one\'s done. This one says it\'s done.'],
   now:{line:['Four boys, and every one of them\'s got a hole in the same toe. The same toe! What are they doing?','You put them up in pairs, and you go out for one minute...'],bench:['Ten minutes. If anybody asks, it was the thick ones.']},self:['They fire it Mondays. It stays warm till the Thursday, so I said to them, well, that\'s silly, somebody ought to be in there.'],bye:['Pull the board across after you. No, leave it, I\'m coming out myself.']},
  {who:'A man with bare feet',hours:[17,21],look:{style:'short',top:0x4a5a6a,legs:0x3a3f4d,h:1.05},own:1,
   at:[[...R(F2,268,F2.g-.2),R(F2,178,1.4),{k:'bench',sit:.45,y:y(F2),stay:90}]],
   hello:['Eleven hours in those boots.'],again:['Mm.'],now:{bench:['I say I\'m at the yard till seven. I am at the yard. This is the yard.']},self:['They know. She sends my slippers with the little one.'],bye:['Mm. Night.']}]);
 put(CI,[{name:'Wendeline Achar',hours:[11.6,14.2],look:{style:'long',top:0xb05a40,legs:0x4a4550,cap:0x8a7a60,h:1.02},own:1,
   at:[[...R(CI,205,1.22),R(CI,60,1),{k:'lunch',sit:.46,y:y(CI),stay:90}]],
   hello:['No, no, stay. I\'ve only got the one chair, but there\'s plenty of wall.'],again:['Egg. It\'s always egg on Tuesdays. It might not be Tuesday.'],
   now:{lunch:['The office has got a canteen with a window. You look out of it and there\'s the yard. In here you look up, and there isn\'t one.','There goes the gull. He\'s got a regular route.']},self:['It went cold in the autumn of some year and nobody lit it again, so I brought a chair. Then I brought the hook.','They think I go home for lunch. I\'ve let them think it.'],bye:['Back to the noise, then. You first.']}]);
 put(G1,[{name:'Philippa Strand',hours:[14.8,18.6],look:{style:'long',top:0x4f3f6a,legs:0x2f3540,scarf:0xc98a5a},own:1,
   at:[[...R(G1,178,.9),R(G1,0,3),{k:'note',y:y(G1),stay:80}],[...R(G1,95,4.0),R(G1,95,6),{k:'water',y:y(G1),stay:24}]],
   hello:['Sorry, was I loud? It\'s hard to know. It keeps being me.','Say something. No, go on. Now wait.'],again:['You\'re still going round, you know. From before.'],
   now:{note:['I put one up, and then I put another one up next to it before the first comes down. That\'s a duet. That\'s the only way I\'ll get one.','I sing one in a bathroom, normally. This is a bathroom for a whale.'],water:['It moves when I hit the low one. Not the boat. The skin of it.']},self:['I\'m in the back row at the opera house. Third from the pillar. Here I\'m everybody.'],bye:['Close it quietly. Oh, it doesn\'t close. Then just go quietly.']},
  {name:'Casimir Boone',hours:[8,12.6],look:{style:'short',old:1,top:0x5f7f7a,legs:0x4a4a44,cap:0x3a4a4a},own:1,
   at:[[...((q)=>[cos(q)*6.2,sin(q)*6.2])(196),[cos(196)*4,sin(196)*4],{k:'paint',y:G1.Y+G1.crown(6.2),stay:44,pose:'fix'}],[cos(50)*6.35,sin(50)*6.35,[cos(50)*12,sin(50)*12],{k:'rail',y:G1.Y+G1.crown(6.35),stay:40,pose:'lean',via:[[0,-1]]}]],
   hello:['Walk in the middle. Not for safety, I\'ve just painted the edge.','Did you feel it go up? Half an inch, about ten o\'clock. You don\'t feel it. Your tea does.'],again:['Two hundred and five to go.'],
   now:{paint:['By the time I\'m round, the first one wants doing. I\'ve explained this to them.','Gray green. They call it Admiral. I call it Tuesday.'],rail:['That\'s the seven o\'clock boat, coming in at nine. He\'ll have had a word with somebody on the quay.']},self:['It\'s empty, you know. It\'s been empty since I was thirty. You still wouldn\'t catch me with a pipe.'],bye:['Down\'s the same as up, only you see your feet.']},
  {name:'Ysolde Kern',hours:[18.2,21],look:{style:'wild',top:0xd9a08a,legs:0x4a5a6a},own:1,at:[[cos(150)*4.4,sin(150)*4.4,200,{k:'warm',pose:'lie',y:G1.Y+G1.crown(4.4),stay:120}]],
   hello:['Mind my hair. It\'s spread out.'],again:['Still warm. Put your hand flat. Isn\'t that disgusting? I love it.'],now:{warm:['It takes the sun in all day and then it doesn\'t know who to give it to.','You can feel somebody walking on it. You\'re heavier than the gulls.']},self:['I do hands, at the hospital. Bandages. All day long I\'m saying keep still. So.'],bye:['Tread soft till the stairs.']}]);
 const g2=(a,r)=>[cos(a)*r,sin(a)*r];
 put(G2,[{name:'Marguerite Bright',hours:[16.4,20],look:{style:'bun',top:0x8a3f4a,legs:0x8a3f4a,h:.97},own:1,at:[[...g2(60,.9),[0,3],{k:'turn',pose:'dcwaltz',y:G2.Y+G2.crown(.9),stay:200}]],
   hello:['And two, and three, don\'t stop me, I\'ll lose which foot.'],again:['It booms if you come down on your heel. So you don\'t.'],now:{turn:['He\'s got the big feet, he does the chalk. I just have to get round him by Saturday.','On a proper floor you slide. Here you have to mean it.']},self:['My sister\'s wedding. She said, you\'ll sit with the aunts, won\'t you? Well. No.'],bye:['Two, three. Bye, two, three.']},
  {name:'Florian Asante',hours:[16.4,20],look:{style:'short',top:0xf0ead8,legs:0x3a4a5a,h:1.1},own:1,at:[[...g2(250,3.55),[0,0],{k:'crate',sit:.42,y:G2.Y+G2.crown(3.55),stay:200}]],
   hello:['I\'m resting. I\'m counting for her. It\'s the same thing.'],again:['One. You always know where one is, and then you turn round and it\'s gone.'],now:{crate:['She leads. I haven\'t told her. She thinks it\'s the slope.','The taxi firm comes through on the third station. We\'ve done a whole waltz to a man asking for the airport.']},self:['I lay floors. All my life, floors. You never think of anybody going round on them.'],bye:['Steps are behind you. She\'ll want the space.']},
  {who:'A man under a newspaper',hours:[12.1,13.3],look:{style:'short',top:0x7a8a92,legs:0x4a4a44},own:1,at:[[...g2(20,2.4),110,{k:'nap',pose:'lie',y:G2.Y+G2.crown(2.4),stay:200}]],hello:['Is it one? Then no.'],again:['Is it one now?'],now:{nap:['The lid hums a bit, round about noon. You get it in the back teeth. Very good for sleeping.']},bye:['Mm. Wake me if it rises.']}]);
}

/* ---------- the look of it ---------- */
const BY=(o,rel,g,turn=0)=>{const a=(o.a||0)+rel,b=a+180+turn;return{u:cos(a)*g,v:-sin(a)*g,du:sin(b),dv:cos(b),nu:cos(b),nv:-sin(b)}};// something that way, g from the middle, that looks at the middle: x to the right as you see it from there, z towards you
W.LIVE=W.LIVE||[];W.LIVE.push(K=>{const{THREE,scene,cam}=K,I=W.INS;if(!I||!I.RP)return null;
 const mix=I.mix,mat=K.mat(false),grp=new THREE.Group();scene.add(grp);const BRICK=0xb4694c,PALE=0xc98f6c,RAW=0xb08a6a,IRON=0x3a4244,IRL=0x65706e,OAK=0x8a5f3f,PINE=0xb8926a,CRM=0xe8dcc0,CHALK=0xf3efe2,CLAY=0xb8683f,PLATE=0x5f7470;
 for(const o of ROOMY){for(const l of o.room.lamps)l.col=K.col(l.c);K.roomLamps[o.room.id]=o.room.lamps}
 const pens=o=>{const P=(a,r,y)=>[cos(a)*r,-sin(a)*r,o.Y+y],B={ux:1,uz:0,at:(u,v)=>[o.x+u,o.z-v]};return{P,B}};
 const tool=(pen,o,rel,g,y=FL,turn=0,s=7)=>I.Tool(pen,BY(o,rel,g,turn),0,0,o.Y+y,{s:s+(rel|0),o:{},w:1,d:1,h:1});
 const cage=(T,x,z,y)=>{T.cyl(x,z,y-.1,y+.06,.05,0xfff0cc,{n:6,g:0xffd9a0,under:1});T.cyl(x,z,y+.06,y+.13,.07,IRON,{n:6});for(let i=0;i<4;i++)T.bar([x+cos(i*90)*.07,y-.12,z+sin(i*90)*.07],[x+cos(i*90)*.07,y+.07,z+sin(i*90)*.07],.006,IRON)};
 // numbers lying on the floor, their feet towards the way a
 const lying=(pen,o,x,z,a,s,str,c)=>{let w=0;const q=[...str].map(ch=>{const g=C.glyph(ch);w+=g.n+1;return g});let k0=-(w-1)*s/2;const ux=-sin(a),uz=cos(a),nx=cos(a),nz=sin(a),p=(k,d)=>[x-ux*k+nx*d,-(z-uz*k+nz*d),o.Y+FL+.012];for(const g of q){for(const[k,r,n,h]of g.out)pen.flat([p(k0+k*s,(r-2.5)*s),p(k0+(k+n)*s,(r-2.5)*s),p(k0+(k+n)*s,(r+h-2.5)*s),p(k0+k*s,(r+h-2.5)*s)],[0,0,1],c);k0+=(g.n+1)*s}};
 // the inside of a kiln: floor, walls with the arch, the roof they lean into
 function shell(pen,o,wall,floor,soot=.75){const{P}=pens(o),{flat}=pen,n=o.n,w=180/n,g=o.g,R=r=>r/cos(w),tone=(i,j,k)=>mix(wall,[.95,1.03,.98,1.07,.92,1,1.04][(i*3+j*5+k*2)%7]);
  const fl=o.big?[0,.9,1.8,2.5,g]:[0,.7,1.3,g];for(let i=0;i<n;i++){const m=o.a+i*2*w;for(let j=0;j+1<fl.length;j++)flat([P(m+w,R(fl[j]),FL),P(m-w,R(fl[j]),FL),P(m-w,R(fl[j+1]),FL),P(m+w,R(fl[j+1]),FL)],[0,0,1],mix(floor,[.94,1.02,.98,1.05][(i+j*3)%4]),[1,1,j===fl.length-2?.8:1,j===fl.length-2?.8:1])}
  {const p=(off,r)=>[cos(o.a)*r-sin(o.a)*off,-(sin(o.a)*r+cos(o.a)*off),o.Y+FL];flat([p(-o.w,g-.01),p(o.w,g-.01),p(o.w,o.go+.12),p(-o.w,o.go+.12)],[0,0,1],mix(floor,.95))}
  const H=o.in_,nr=o.big?6:5;for(let i=0;i<n;i++){const F=BY(o,i*2*w,g),h=g*tan(w),pt=(x,y)=>[F.u+F.du*x,F.v+F.dv*x,o.Y+y],N=[F.nu,F.nv,0],put=(L,c,k=1)=>flat(L.map(q=>pt(...q)),N,c,k);
   for(let j=0;j<nr;j++){const y0=FL+(H-FL)*j/nr,y1=FL+(H-FL)*(j+1)/nr,sh=k=>.86+.14*clamp(k/nr*2.2,0,1),ks=[sh(j),sh(j),sh(j+1),sh(j+1)];if(i){const m=((i+j)%2?.18:-.18)*h;put([[-h,y0],[m,y0],[m,y1],[-h,y1]],tone(i,j,0),ks);put([[m,y0],[h,y0],[h,y1],[m,y1]],tone(i,j,1),ks);continue}
    put([[-h,y0],[-o.w,y0],[-o.w,y1],[-h,y1]],tone(i,j,0),ks);put([[o.w,y0],[h,y0],[h,y1],[o.w,y1]],tone(i,j,1),ks)}
   // the joints
   for(let j=0;j<nr*2;j++){const y=FL+(H-FL)*(j+.5)/nr/2,q=(x0,x1)=>flat([[x0,y],[x1,y],[x1,y+.014],[x0,y+.014]].map(e=>[F.u+F.du*e[0]+F.nu*.004,F.v+F.dv*e[0]+F.nv*.004,o.Y+e[1]]),N,mix(wall,.78),.9);if(i)q(-h,h);else if(y<o.sp){q(-h,-o.w);q(o.w,h)}}
   if(!i)for(let k=0;k<ARCH;k++){const[a,b]=arc(o,k),[c,d]=arc(o,k+1);put([[a,b],[c,d],[c,H],[a,H]],tone(k,1,k))}}
  // the roof, row by row
  const rows=[];if(o.big){const t1=o.hole?Math.acos(o.hole/g)/RAD:90,N=7;for(let j=0;j<=N;j++){const r=g*cos(t1*j/N);rows.push([r,j?o.topIn(r):H])}if(o.hole)rows.push([o.hole,o.brim||4.9])}else{for(let j=0;j<=4;j++){const r=g+(o.rh-g)*j/4;rows.push([r,j?o.topIn(r+.0001):H])}rows.push([o.rh,(o.y1+o.H)/2],[o.rh,o.H])}
  for(let j=0;j+1<rows.length;j++){const[r0,y0]=rows[j],[r1,y1]=rows[j+1],l=hyp(r1-r0,y1-y0)||1,k=j/rows.length,c=mix(wall,1-(1-soot)*k);for(let i=0;i<n;i++){const m=o.a+i*2*w,N=[-cos(m)*(y1-y0)/l,sin(m)*(y1-y0)/l,-(r0-r1)/l],f=[.95,1.04,.99,1.06,.93][(i*2+j*3)%5];if(r1<.02){flat([P(m+w,R(r0),y0),P(m-w,R(r0),y0),P(m,0,y1)],N,mix(c,f));continue}const s=j%2?0:w*.0;flat([P(m+w-s,R(r0),y0),P(m-w-s,R(r0),y0),P(m-w-s,R(r1),y1),P(m+w-s,R(r1),y1)],N,mix(c,f))}}
 }
 // coals: a heap of small faces that glow by themselves; and the bars before them
 const heap=(pen,o,rel,g,w,y,z,n,s)=>{const T=tool(pen,o,rel,g,FL,0,s);for(let i=0;i<n;i++){const x=(T.R()-.5)*w,q=.04+T.R()*.05,h=y+T.R()*.1+(1-Math.abs(x)/w*2)*.12,d=z+T.R()*.14,v=T.R(),c=v<.16?[.16,.05,.03]:v<.55?[1,.28,.05]:v<.86?[1,.47,.09]:[1,.72,.28];T.box(x-q,x+q,h-q*1.4,h+q*.6,d-q,d+q,c,{f:'flrt'})}};
 const grate=(T,w,h,n)=>{for(let i=0;i<n;i++){const x=-w/2+w*(i+.5)/n;T.bar([x,.02,.5],[x,h,.5],.012,IRON)}T.box(-w/2-.02,w/2+.02,h*.5,h*.5+.03,.488,.515,IRON,{f:'flrtu'})};
 // one firebox inside against the wall
 const fire=(T,c,w=.34,h=.62,top=.95)=>{for(const e of[-1,1])T.box(e<0?-w-.16:w,e<0?-w:w+.16,0,top,0,.5,c,{f:'flrtb'});T.box(-w,w,h,top,0,.5,mix(c,1.05),{f:'flrtu'});T.face([[-w,0,.02],[w,0,.02],[w,h,.02],[-w,h,.02]],[0,0,1],0x1c1412);for(const e of[-1,1])T.face([[e*w,0,.02],[e*w,0,.5],[e*w,h,.5],[e*w,h,.02]],[-e,0,0],0x5a2c20);T.box(-w-.2,w+.2,top,top+.05,-.0,.54,mix(c,1.2),{f:'flrtu'});for(let i=0;i<4;i++)T.box(-w-.161,w+.161,top*(i+.6)/4.4,top*(i+.6)/4.4+.012,.0,.502,mix(c,.72),{f:'lr'});grate(T,w*2,h,5)};
 const loaf=(T,x,z,y,l)=>{T.box(x-l,x+l,y,y+.09,z-.08,z+.08,0xc08a4a,{f:'flrbt'});T.box(x-l*.85,x+l*.85,y+.09,y+.13,z-.055,z+.055,0xa8702f,{f:'flrbt'});for(const e of[-.4,.1,.6])T.box(x+l*e-.02,x+l*e+.01,y+.129,y+.134,z-.04,z+.04,0xe0c080,{f:'t'})};
 const boot=(T,x,z,y,c)=>{T.box(x-.05,x+.05,y,y+.26,z-.06,z+.06,c,{f:'flrbt'});T.box(x-.05,x+.05,y,y+.09,z+.06,z+.18,c,{f:'flrt'})};
 const barrow=(T,load)=>{T.cyl(0,.62,.02,.05,.01,IRON,{n:3});for(let i=0;i<9;i++){const a=i*40,b=a+40;for(const e of[-.04,.04])T.face([[e,.2,.62],[e,.2+sin(a)*.19,.62+cos(a)*.19],[e,.2+sin(b)*.19,.62+cos(b)*.19]],[e,0,0],0x3a3634);T.face([[-.04,.2+sin(a)*.19,.62+cos(a)*.19],[.04,.2+sin(a)*.19,.62+cos(a)*.19],[.04,.2+sin(b)*.19,.62+cos(b)*.19],[-.04,.2+sin(b)*.19,.62+cos(b)*.19]],[0,sin(a+20),cos(a+20)],0x2c2a2a)}for(const e of[-.2,.2]){T.bar([e*.5,.22,.62],[e*1.2,.52,-.75],.022,OAK);T.box(e-.02,e+.02,0,.42,-.3,-.26,OAK,{f:'flrb'})}T.box(-.27,.27,.36,.41,-.38,.36,PINE,{f:'flrbtu'});T.box(-.27,.27,.41,.7,.36,.4,PINE,{f:'flrbt'});for(let j=0;j<load;j++)for(let i=0;i<4;i++)for(const e of[-1,1])T.box(e<0?-.25:.01,e<0?-.01:.25,.41+j*.1,.5+j*.1,-.34+i*.17,-.2+i*.17,mix(RAW,.92+((i+j*3+e)%4)*.05),{f:'flrbt'})};
 const chair=(T,c)=>{T.box(-.2,.2,.42,.46,-.2,.2,c,{f:'flrbtu'});for(const x of[-.18,.15])for(const z of[-.18,.15])T.box(x,x+.03,0,z<0?.92:.42,z,z+.03,c,{f:'flrb'});for(const y of[.62,.8])T.box(-.18,.18,y,y+.07,-.18,-.155,c,{f:'fbtu'})};
 const crate=(T,w,h,d,c)=>{for(let i=0;i<3;i++)T.box(-w,w,h*i/3+.015,h*(i+1)/3-.015,-d,d,mix(c,.95+i%2*.08),{f:'flrb'});T.box(-w,w,h-.03,h,-d,d,mix(c,1.06),{f:'flrbt'})};
 const IN={
  warm(pen,o,hot){shell(pen,o,BRICK,0x7a5a4c,.45);FIRES.forEach((r,i)=>{const T=tool(pen,o,r,o.g);fire(T,mix(BRICK,[.92,.98,.88,.95,.9][i]));heap(hot,o,r,o.g,.6,.09,.1,30,i*31+5);
    if(i===1){T.box(-.46,.46,1.0,1.03,.04,.44,PINE,{f:'flrtu'});for(const[x,l]of[[-.29,.12],[0,.13],[.3,.1]]){T.box(x-.13,x+.13,1.03,1.034,.1,.42,0xf4eedc,{f:'t'});loaf(T,x,.23,1.034,l)}T.box(.2,.4,1.034,1.06,.06,.14,0x7f9ab0,{f:'flrt'})}
    if(i===2){const c=0x5a5450,d=0x46413e;T.ball(0,1.07,.25,.17,c,{n:8,m:5,sy:.6});T.ball(.15,1.08,.33,.085,c,{n:7,m:5,sy:.85});for(const e of[-.03,.05])T.face([[.15+e-.02,1.13,.33],[.15+e+.02,1.13,.33],[.15+e,1.19,.32]],[0,0,1],d),T.face([[.15+e-.02,1.13,.33],[.15+e+.02,1.13,.33],[.15+e,1.19,.32]],[0,0,-1],d);for(let k=0;k<5;k++){const a=200-k*26,b=a-26;T.bar([cos(a)*.18,1.03,.25+sin(a)*.17],[cos(b)*.18,1.03,.25+sin(b)*.17],.025,k%2?c:d)}}
    if(i===3){T.cyl(-.2,.26,1.0,1.17,.1,0x4f6a70,{n:9,r2:.075});T.cyl(-.2,.26,1.17,1.19,.03,IRON,{n:6});T.bar([-.11,1.08,.26],[-.02,1.16,.26],.014,0x4f6a70);T.bar([-.28,1.16,.26],[-.12,1.16,.26],.008,IRON);T.bar([-.28,1.16,.26],[-.28,1.24,.26],.008,IRON);T.bar([-.12,1.16,.26],[-.12,1.24,.26],.008,IRON);T.bar([-.28,1.24,.26],[-.12,1.24,.26],.01,IRON);for(const x of[.12,.27])T.cyl(x,.28,1.0,1.08,.038,x>.2?0xd9b04a:0xe6dcc8,{n:7})}
    if(i===4){for(const[x,c,s]of[[-.36,0x8a6a48,1],[-.22,0x8a6a48,1],[-.04,0x6a7a4a,.7],[.06,0x6a7a4a,.7]]){T.box(x-.045*s,x+.045*s,1.0,1.12*1,.18,.26,c,{f:'flrbt'});for(let k=0;k<4;k++)T.box(x-.045*s+k*.023*s,x-.027*s+k*.023*s,1.12,1.12+.07*s,.19,.25,c,{f:'flrbt'})}boot(T,.3,.2,1.0,0x4a3a30);T.box(.27,.33,1.25,1.33,.16,.24,0xeae4d4,{f:'flrbt'})}
    if(i===0){T.bar([-.62,0,.42],[-.52,1.35,.05],.012,IRON);T.bar([-.52,1.35,.05],[-.46,1.4,.05],.012,IRON);T.bar([.6,.12,.4],[.54,1.3,.05],.014,PINE);T.box(.5,.7,0,.22,.36,.44,IRL,{f:'flrbt'})}});
   // eleven bricks on trial, each with a number
   {const T=tool(pen,o,0,.35,FL,24);for(let j=0;j<2;j++)for(let i=0;i<3;i++)T.box(-.6+i*.42,-.24+i*.42,j*.13,.12+j*.13,j?-.38:-.3,j?.38:.3,mix(BRICK,.8+((i+j)%3)*.08),{f:'flrbt'});for(let k=0;k<11;k++){const x=-.52+(k%4)*.34,z=-.26+(k/4|0)*.26,y=.26+(k>7?0:0);T.box(x-.12,x+.12,y,y+.1,z-.055,z+.055,mix(RAW,[1,.96,1.05,1.1,.92][k%5]),{f:'flrbt'});T.text(x-T.textW(.012,String(k+1))/2,y+.02,z+.057,.012,String(k+1),CHALK);if(k===6){T.bar([x-.05,y+.1,z-.05],[x+.02,y+.1,z+.05],.004,0x2a1c18);T.box(x-.05,x+.05,y+.101,y+.105,z-.012,z+.012,0xe6b89a,{f:'t'})}}}
   {const T=tool(pen,o,150,2.2);T.cyl(0,0,.38,.42,.19,OAK,{n:8,under:1});for(let i=0;i<3;i++)T.bar([cos(i*120)*.09,.38,sin(i*120)*.09],[cos(i*120)*.17,0,sin(i*120)*.17],.016,OAK);T.box(-.1,.1,.42,.44,-.1,.1,0x7a4a44,{f:'flrbt'})}
   {const T=tool(pen,o,30,2.62);T.cyl(0,0,0,.34,.24,IRL,{n:9,r2:.29,cap:0});T.cyl(0,0,.26,.3,.26,0x2a2422,{n:9,r2:.1});for(let i=0;i<7;i++){const a=i*51;T.box(cos(a)*.13-.05,cos(a)*.13+.05,.28,.38,sin(a)*.13-.05,sin(a)*.13+.05,i%2?0x2c2624:0x3a3230,{f:'flrbt'})}}
   {const T=tool(pen,o,28,o.g*.985);T.bar([0,1.98,.0],[0,1.98,.32],.012,IRON);cage(T,0,.32,1.82)}
   // chalk on the wall by the arch: how it's going
   {const T=tool(pen,o,-30,o.g-.006);T.box(-.42,.42,1.1,1.72,0,.02,0x2f3a38,{f:'flrt'});['5  WARM','8  WARM','11  HOT  SORRY','2  WARM'].forEach((s,i)=>T.text(-.36,1.58-i*.14,.024,.0145,s,i===2?0xe8b04a:CHALK))}},
  set(pen,o){shell(pen,o,mix(BRICK,1.06),0x8f6a56,.6);const T0=[RAW,mix(RAW,1.08),mix(RAW,.94),0xb98f70,0xa9805f];
   for(let i=0;i<BL;i++){const T=tool(pen,o,bladeAt(i),1.78,FL,180),H=bladeH[i],w=.33,d=1.24;/* z runs away from the middle here */for(let j=0;j<H;j++){const y=j*.15,c=T0[(i*2+j)%5],dn=Math.min(d,j>9?d-(j-9)*.13:d);if(j%3===2){for(let k=0;k<3;k++)T.box(-w+k*.235,-w+.2+k*.235,y,y+.125,-.02,dn,mix(c,.95+k*.05),{f:'blr'})}else{for(const e of[-1,1])T.box(e<0?-w:.03,e<0?-.03:w,y,y+.125,0,dn,mix(c,e<0?1:.94),{f:e<0?'bl':'br'})}T.face([[-w,y+.1,.05],[w,y+.1,.05],[w,y+.15,.05],[-w,y+.15,.05]],[0,0,-1],0x4a3628)}
    const y=(H-1)*.15+.125;T.box(-w,w,y-.01,y,0,H>9?d-(H-10)*.13:d,T0[(i+H)%5],{f:'t'});if(i===BL-1){T.box(-.12,.02,y,y+.02,.1,.2,0xd9a860,{f:'flrbt'})}if(i===6)T.box(-.05,.18,y,y+.12,.1,.2,0xc9503f,{f:'flrbt'})}
   {const T=tool(pen,o,20,2.5,FL,205);barrow(T,3)}{const T=tool(pen,o,24,o.g*.985);T.bar([0,2.05,0],[0,2.05,.27],.012,IRON);cage(T,0,.27,1.9)}{const[l]=o.room.lamps.slice(1),M=I.Tool(pen,{u:l.x-o.x,v:-(l.z-o.z),du:1,dv:0,nu:0,nv:-1},0,0,o.Y,{s:4,o:{}}),y=l.y-o.Y;M.box(-.006,.006,y+.12,o.topIn(1.35),-.006,.006,IRON,{f:'flrb'});cage(M,0,0,y)}
   {const T=tool(pen,o,60,o.g-.004);T.box(-.3,.42,1.42,1.435,0,.006,CHALK,{f:'f'});T.text(-.3,1.47,.008,.013,'LILY UP TO HERE',CHALK);T.box(-.3,.42,1.86,1.875,0,.006,CHALK,{f:'f'});T.text(-.3,1.91,.008,.0125,'LILY ON BARROW',CHALK)}
   // brick dust, trodden
   {const{P}=pens(o);for(let i=0;i<14;i++){const a=i*97,r=.3+(i*37%13)/10;pen.flat([P(a,r,FL+.006),P(a+16,r+.05,FL+.006),P(a+20,r+.24,FL+.006),P(a-3,r+.2,FL+.006)],[0,0,1],mix(RAW,i%2?1.05:.95))}}},
  swift(pen,o){shell(pen,o,0xb0705a,0x8a6a58,.8);const{P}=pens(o);
   for(let i=0;i<9;i++){const a=i*40+12,r=2.42,y=o.topIn(r)-.02,T=tool(pen,o,a,r+.1,y);T.ball(0,-.03,.12,.13,0x6a5644,{n:7,m:4,sy:.75});T.ball(0,.02,.15,.085,0x3a2c24,{n:6,m:3,sy:.5});for(const[x,z,yy]of[[-.1,.17,-.03],[.09,.2,-.06],[.02,.23,-.09]])T.bar([x,yy,z],[x+.07,yy-.03,z+.02],.006,0xe8e2d4);if(i%3!==1)for(const x of i%2?[-.03,.035]:[0]){T.ball(x,.055,.21,.032,0x2e2824,{n:6,m:4});T.box(x-.008,x+.008,.045,.057,.235,.255,0xe8b84a,{f:'flrt'})}
    // and below each, what you'd expect
    for(let k=0;k<5;k++){const q=a+o.a+((k*7)%5-2)*3.2,R=2.3+((k*3)%4)*.13;pen.flat([P(q,R,FL+.007),P(q+2.4,R+.03,FL+.007),P(q+2,R+.12,FL+.007),P(q-.6,R+.09,FL+.007)],[0,0,1],0xe6e2d6)}}
   // the birch
   {const T=I.Tool(pen,{u:.55,v:-.35,du:1,dv:0,nu:0,nv:-1},0,0,o.Y+FL,{s:9,o:{}});T.bar([0,0,0],[.04,.8,.02],.022,0xe6e2d8);T.bar([.04,.8,.02],[-.02,1.7,-.03],.016,0xdedacf);T.bar([-.02,1.7,-.03],[.02,2.35,0],.01,0xc9c4b6);for(const y of[.25,.5,.95,1.3])T.box(-.012,.04,y,y+.02,.012,.026,0x3a3634,{f:'f'});T.bar([.13,0,.05],[.1,1.35,.05],.012,PINE);T.bar([.1,1.05,.05],[.02,1.05,.01],.007,0xc9503f);
    for(let i=0;i<34;i++){const a=i*137.5,y=1.0+i*.042,r=.16+.3*Math.sin((i+4)/38*Math.PI),x=cos(a)*r,z=sin(a)*r,c=[0x8fb45a,0x7da24c,0xa3c06a][i%3];for(const s of[1,-1])T.face([[x-.075,y,z],[x,y-.045,z+.05],[x+.075,y+.02,z],[x,y+.06,z-.05]],[0,s,.25*s],c,s>0?1:.8);if(i%5===0)T.bar([0,y-.12,0],[x,y,z],.005,0xb8b0a0)}for(let i=0;i<8;i++){const a=i*45;T.box(cos(a)*.24-.07,cos(a)*.24+.07,0,.06+i%3*.02,sin(a)*.24-.05,sin(a)*.24+.05,mix(BRICK,.85+i%3*.08),{f:'flrbt'})}T.cyl(0,0,0,.03,.2,0x5a4636,{n:8})}
   // the chair with its umbrella
   {const T=tool(pen,o,150,1.75);chair(T,0x6a7a5a);T.bar([.23,.4,-.17],[.19,2.12,-.1],.014,OAK);const y=1.86,h=.3;for(let i=0;i<8;i++){const a=i*45,b=a+45,r=.72,c=i%2?0xe8e2d0:0x4f7f5a,x0=.19,z0=-.08;T.face([[x0+cos(a)*r,y,z0+sin(a)*r],[x0+cos(b)*r,y,z0+sin(b)*r],[x0,y+h,z0]],[cos(a+22)*.4,1,sin(a+22)*.4],c);T.face([[x0+cos(a)*r,y,z0+sin(a)*r],[x0+cos(b)*r,y,z0+sin(b)*r],[x0,y+h,z0]],[-cos(a+22)*.4,-1,-sin(a+22)*.4],mix(c,.8))}for(let i=0;i<6;i++){const a=i*67,r=.2+i*.07;T.box(.19+cos(a)*r-.02,.19+cos(a)*r+.02,y+h*(1-r/.72)+.005,y+h*(1-r/.72)+.02,-.08+sin(a)*r-.02,-.08+sin(a)*r+.02,0xf6f2e6,{f:'t'})}T.box(-.21,.21,.46,.485,-.2,.2,0xb0584a,{f:'flrbt'})}
   {const T=tool(pen,o,215,2.1);crate(T,.29,.45,.19,PINE);T.box(-.15,.09,.45,.465,-.1,.08,0x4a5a6a,{f:'flrt'});T.box(-.14,.08,.465,.47,-.09,.07,0xf4eedc,{f:'t'});for(let i=0;i<5;i++)T.box(-.12,.04,.471,.472,-.07+i*.028,-.063+i*.028,0x55565a,{f:'t'});T.bar([.12,.455,-.06],[.13,.455,.08],.005,0xc9a13a);T.cyl(.2,-.08,.45,.63,.045,0x4f7f77,{n:7});T.cyl(.2,-.08,.63,.67,.035,0xe8dcc0,{n:7})}
   {const T=tool(pen,o,95,o.g-.08);for(const x of[-.25,.25])T.bar([x*.9,0,.42],[x*.8,2.7,.02],.022,PINE);for(let i=1;i<9;i++)T.bar([-.22,i*.3,.42-i*.044],[.22,i*.3,.42-i*.044],.014,PINE)}
   {const T=tool(pen,o,-32,o.g*.985);T.bar([0,2.0,0],[0,2.0,.3],.012,IRON);cage(T,0,.3,1.85)}
   for(let i=0;i<7;i++){const a=i*131,r=.5+i%4*.45;const p=P(a,r,FL+.01),q=P(a+4,r+.11,FL+.012);pen.flat([[p[0]-.012,p[1],p[2]],[p[0]+.012,p[1],p[2]],[q[0]+.004,q[1],q[2]],[q[0]-.004,q[1],q[2]]],[0,0,1],0x4a423c)}},
  pots(pen,o){shell(pen,o,0xa8614a,0x9a7a64,.6);const pot=(T,x,z,y,r,h,c,n=8)=>{T.cyl(x,z,y,y+h*.8,r*.72,c,{n,r2:r*.95,cap:0});T.cyl(x,z,y+h*.78,y+h,r*1.08,mix(c,1.08),{n,cap:0});T.cyl(x,z,y+h*.9,y+h*.905,r*.98,0x4a2c22,{n})};
   [[62,5],[92,6],[122,6]].forEach(([rel,k],q)=>{const T=tool(pen,o,rel,o.g);for(const[x,z,r]of[[-.24,.17,.15],[.1,.18,.17],[.36,.15,.1]]){const m=r<.12?k+3:k-(x>0&&r>.16?1:0);let y=0;for(let i=0;i<m;i++){const h=r*1.7;pot(T,x+(i%3-1)*.006,z,y,r,h,mix(CLAY,[1,.93,1.08,.97][(i+q+(x>0?1:0))%4]),i===m-1?9:7);y+=h*.52+.02}}});
   for(const[rel,n]of[[238,5],[268,5],[298,3]]){const T=tool(pen,o,rel,o.g);for(let j=0;j<n;j++){const y=j*.29;T.box(-.44,.44,y,y+.03,.02,.44,PINE,{f:'flrtu'});for(let i=0;i<6;i++)for(let e=0;e<2;e++){const x=-.36+i*.145,z=.12+e*.19;if((i*3+j+e*2)%11===5)continue;T.cyl(x,z,y+.03,y+.13,.045,mix(0xc97a4a,.9+((i+j+e)%4)*.06),{n:6,r2:.062,t:0x5a3428})}}for(const x of[-.44,.4])T.box(x,x+.04,0,n*.29-.02,.02,.44,OAK,{f:'flr'});if(rel===268){T.box(-.2,.2,.62,.74,.442,.45,CRM,{f:'f'});T.text(-.17,.66,.452,.0135,'SECONDS',0x6a3a2a)}}
   {const T=tool(pen,o,180,o.g-.42);T.cyl(0,0,0,.95,.26,0xb0603c,{n:11,r2:.4,cap:0});T.cyl(0,0,.95,1.05,.4,0xb0603c,{n:11,r2:.34,cap:0});T.cyl(0,0,1.05,1.14,.4,mix(CLAY,1.1),{n:11,cap:0});T.cyl(0,0,1.08,1.085,.36,0x3a2018,{n:11});for(const y of[.55,.8])T.cyl(0,0,y,y+.03,.26+y*.147+.012,mix(CLAY,.8),{n:11,cap:0})}
   {const T=tool(pen,o,30,o.g*.97);T.bar([0,1.86,0],[0,1.86,.24],.012,IRON);cage(T,0,.24,1.7)}{const T=tool(pen,o,330,o.g*.99);T.bar([-.1,1.55,.0],[-.1,1.5,.07],.01,IRON);T.box(-.24,.02,.95,1.48,.02,.06,0xa8604a,{f:'flrt'});T.box(-.2,-.02,.98,1.12,.06,.075,0x8f4f3c,{f:'flrt'})}},
  dry(pen,o,hot){shell(pen,o,0x9a5a44,0x7f6252,.5);{const T=tool(pen,o,180,o.g);fire(T,0xa0583f,.3,.55,.85);heap(hot,o,180,o.g,.5,.08,.1,26,91);T.bar([-.42,1.12,.5],[.42,1.12,.5],.012,IRL);T.box(-.3,.05,.78,1.13,.485,.52,0xe0d6c0,{f:'fblrt'});T.box(-.3,.05,.84,.88,.521,.523,0xb0584a,{f:'f'});T.cyl(.22,.22,.9,1.04,.08,0x7f9fb0,{n:8,t:0x6a3428})}
   // the sock line, from nail to nail round the wall
   const cs=[0xc9503f,0x4f7f93,0xe0b04a,0x5f8a50,0xe8dcc0,0x7a4a6b,0x5a5a6a,0xd98b6a,0x8aa0a0,0x9a7a4a,0x6a4a3a,0xb0c0a0];let n=0;for(const rel of[80,40,120,240,280]){const T=tool(pen,o,rel,o.g*(rel===80||rel===40||rel===120?.93:.95)),h=o.g*tan(20)*.96;T.bar([-h,1.8,.02],[0,1.75,.03],.006,0xd8d0bc);T.bar([0,1.75,.03],[h,1.8,.02],.006,0xd8d0bc);for(let i=0;i<4&&n<12;i++,n++){const x=-h*.72+i*h*.48,y=1.76-.04*(1-Math.abs(x)/h);if(n===6){T.box(x-.05,x+.05,y-.17,y,.015,.045,0xd9a03a,{f:'fblrt'});T.box(x+.05,x+.08,y-.1,y-.05,.015,.045,0xd9a03a,{f:'fblr'});continue}const c=cs[n],l=.2+n%3*.05;T.box(x-.04,x+.04,y-l,y,.015,.05,c,{f:'fblrt'});T.box(x-.04,x+.11,y-l-.07,y-l,.015,.05,mix(c,.92),{f:'fblrt'});if(n%2)T.box(x-.041,x+.041,y-.05,y-.02,.014,.052,0xf0ead8,{f:'fb'});T.box(x-.012,x+.012,y-.02,y+.03,.01,.055,PINE,{f:'fblr'})}}
   {const T=tool(pen,o,268,o.g-.2);T.box(-.44,.44,.41,.45,-.17,.17,OAK,{f:'flrbtu'});for(const x of[-.38,.3])T.box(x,x+.07,0,.41,-.14,.14,OAK,{f:'flrb'});T.text(-.36,.425,.171,.0085,'KEEP MY PLACE',0xe0c8a0);T.box(.18,.4,.45,.5,-.12,.1,0x7a5a6a,{f:'flrbt'})}
   {const T=tool(pen,o,40,o.g*.95);T.bar([0,1.92,0],[0,1.92,.2],.01,IRON);cage(T,0,.2,1.8)}
   {const T=tool(pen,o,318,o.g*.94);boot(T,-.12,.1,0,0x4a3a30);boot(T,.02,.12,0,0x4a3a30);T.box(.14,.34,0,.3,.05,.25,0xb08a4a,{f:'flrbt'});T.box(.16,.32,.3,.34,.07,.23,0xe8e0d0,{f:'flrbt'})}},
  lunch(pen,o){shell(pen,o,0xa86a52,0x93705c,.55);{const T=tool(pen,o,205,1.22,FL,0);chair(T,0x5f7a8a)}
   {const T=tool(pen,o,150,1.28);crate(T,.3,.6,.22,PINE);T.box(-.22,.04,.6,.7,-.1,.1,0x7f9aa0,{f:'flrb'});T.box(-.2,.02,.69,.695,-.08,.08,0x4a5a60,{f:'t'});T.ball(-.14,.71,0,.035,0xf6efe0,{n:7,m:5,sy:1.2});T.box(-.09,.0,.69,.735,-.06,.05,0x5a3a28,{f:'flrbt'});T.box(-.22,.04,.7,.86,-.115,-.1,0x7f9aa0,{f:'fblrt'});T.box(-.02,.12,.6,.604,.08,.18,0xf4eedc,{f:'t'});T.cyl(.16,-.08,.6,.82,.05,0xb0584a,{n:8});T.cyl(.16,-.08,.82,.86,.035,0xe8dcc0,{n:7});T.cyl(.18,.1,.6,.67,.036,0xe6dcc8,{n:7,t:0x5a3a24});T.cyl(.26,.02,.6,.67,.036,0xe6dcc8,{n:7,t:0xd8ceb8})}
   {const T=tool(pen,o,100,o.g);T.box(-.2,.2,1.12,1.7,0,.012,CRM,{f:'flrt'});T.box(-.17,.17,1.4,1.67,.012,.016,0x9fc4d0,{f:'f'});T.box(-.17,.17,1.4,1.49,.016,.018,0x4f7f93,{f:'f'});T.box(-.02,.06,1.46,1.53,.018,.02,0xb0584a,{f:'f'});for(let r=0;r<4;r++)for(let i=0;i<7;i++)T.box(-.16+i*.047,-.13+i*.047,1.33-r*.05,1.355-r*.05,.012,.015,r*7+i===16?0xb0584a:0x8a8478,{f:'f'})}
   {const T=tool(pen,o,290,o.g-.2);T.box(-.22,.22,0,.3,-.16,.16,mix(BRICK,.95),{f:'flrbt'});T.cyl(0,0,.3,.52,.11,0xb8b4aa,{n:9,t:0x4a382c});T.box(-.07,.07,.36,.46,.108,.112,0x4f7f77,{f:'f'});for(let i=0;i<13;i++){const a=i*83,r=.05+i%4*.045,y=.56+i%5*.05;T.box(cos(a)*r-.045,cos(a)*r+.045,y,y+.015,sin(a)*r-.045,sin(a)*r+.045,i%2?0x5f8a50:0x729a5a,{f:'tufb'})}for(let i=0;i<4;i++){const a=i*97+20;T.bar([cos(a)*.03,.6,sin(a)*.03],[cos(a)*.09,.86+i*.02,sin(a)*.09],.005,0x5f8a50);T.ball(cos(a)*.09,.9+i*.02,sin(a)*.09,.045,i%2?0xe0584a:0xe87a6a,{n:6,m:4})}}
   {const T=tool(pen,o,318,o.g*.97);T.bar([0,1.86,0],[0,1.86,.24],.012,IRON);cage(T,0,.24,1.7)}{const T=tool(pen,o,240,o.g);T.bar([0,1.6,0],[0,1.55,.08],.01,IRON);T.box(-.2,.2,.85,1.55,.03,.1,0x5a6a5a,{f:'flrt'});T.box(-.27,-.2,1.0,1.5,.04,.09,0x53624f,{f:'flrt'});T.box(.2,.27,1.0,1.5,.04,.09,0x53624f,{f:'flrt'})}
   {const T=tool(pen,o,20,.62);for(const x of[-.12,.12])T.box(x-.1,x+.1,0,.1,-.05,.05,mix(BRICK,x>0?1.05:.9),{f:'flrbt'})}},
  gas(pen,o){const{P}=pens(o),{flat}=pen,n=o.n,w=180/n,g=6.76,R=r=>r/cos(w);let s=11;const rnd=()=>(s=s*16807%2147483647)/2147483647;
   // the floor: iron plates, dull in the middle, then the kerb and the water
   const fl=[0,1.4,2.8,4.2,5.5];for(let i=0;i<n;i++){const m=o.a+i*2*w;for(let j=0;j<4;j++)flat([P(m+w,R(fl[j]),FL),P(m-w,R(fl[j]),FL),P(m-w,R(fl[j+1]),FL),P(m+w,R(fl[j+1]),FL)],[0,0,1],mix(0x6a625a,[1,.93,1.06,.97][((i/2|0)+j*3)%4]));
    if(i){flat([P(m+w,R(5.5),FL),P(m-w,R(5.5),FL),P(m-w,R(5.5),FL+.12),P(m+w,R(5.5),FL+.12)],[-cos(m),sin(m),0],0x7a7268);flat([P(m+w,R(5.5),FL+.12),P(m-w,R(5.5),FL+.12),P(m-w,R(5.68),FL+.12),P(m+w,R(5.68),FL+.12)],[0,0,1],0x8a8074)}
    flat([P(m+w,R(i?5.68:5.5),FL+.03),P(m-w,R(i?5.68:5.5),FL+.03),P(m-w,R(g),FL+.03),P(m+w,R(g),FL+.03)],[0,0,1],0x16232a)}
   // the way over it
   {const p=(off,r,y)=>[cos(o.a)*r-sin(o.a)*off,-(sin(o.a)*r+cos(o.a)*off),o.Y+y];for(let i=0;i<7;i++){const a=5.46+i*.255;flat([p(-.56,a,FL+.06),p(.56,a,FL+.06),p(.56,a+.23,FL+.06),p(-.56,a+.23,FL+.06)],[0,0,1],mix(0x7a6248,.92+(i%3)*.07))}flat([p(-.5,7.2,FL),p(.5,7.2,FL),p(.5,7.32,FL),p(-.5,7.32,FL)],[0,0,1],0x6a625a);flat([p(-.56,5.46,FL-.05),p(.56,5.46,FL-.05),p(.56,5.46,FL+.06),p(-.56,5.46,FL+.06)],[-cos(o.a),sin(o.a),0],0x5a4838)}
   // the walls: plates, and where the rivets were
   const YS=[0,1.9,3.8,5.7,7.6,9.5,11.6];for(let i=0;i<n;i++){const F=BY(o,i*2*w,g),h=g*tan(w),pt=(x,y,z=0)=>[F.u+F.du*x+F.nu*z,F.v+F.dv*x+F.nv*z,o.Y+y],N=[F.nu,F.nv,0],put=(x0,x1,y0,y1,c,z=0,k=1)=>flat([pt(x0,y0,z),pt(x1,y0,z),pt(x1,y1,z),pt(x0,y1,z)],N,c,k);
    for(let j=0;j<6;j++){const c=mix(PLATE,[.86,.98,.9,1.04,.8][(i*2+j*3)%5]),y0=YS[j]?YS[j]:.0;if(!i&&!j){put(-h,-o.w,0,1.9,c);put(o.w,h,0,1.9,c);continue}if(!i&&j===1){put(-h,-o.w,1.9,3.8,c);put(o.w,h,1.9,3.8,c);put(-o.w,o.w,2.12,3.8,c);continue}put(-h,h,y0,YS[j+1],c)}
    for(let j=1;j<6;j++)if(i||j>1)put(-h,h,YS[j]-.05,YS[j]+.05,mix(PLATE,.7),.03);if(i%2===0&&i)for(const e of[-1,1])flat([pt(e*.07,0,0),pt(e*.07,0,.14),pt(e*.07,11.5,.14),pt(e*.07,11.5,0)],[F.du*e,F.dv*e,0],mix(PLATE,.66));if(i%2===0&&i)put(-.07,.07,0,11.5,mix(PLATE,.8),.14);
    // light through the holes. The brighter, the nearer they are to noon
    const S=.7+.5*Math.max(0,sin(o.a+i*2*w));for(let k=0;k<9;k++){const x=(rnd()*2-1)*h*.94,y=1.6+rnd()*9.6;if(!i&&y<2.6)continue;const q=.016+rnd()*.016;const v=[y>9?1:.9,.96,.82].map(e=>e*(2.2+rnd()*3)*S);pen.flat([pt(x-q,y-q,.034),pt(x+q,y-q,.034),pt(x+q,y+q,.034),pt(x-q,y+q,.034)],N,v,1);
      // and again in the water
      if(k%2===0&&i){const r=5.75+(11.6-y)*.075,a=o.a+i*2*w-x/g/RAD;pen.flat([P(a-.12,r,FL+.034),P(a+.12,r,FL+.034),P(a+.1,r+.2,FL+.034),P(a-.1,r+.2,FL+.034)],[0,0,1],v.map(e=>e*.28))}}}
   // the crown from below: ribs, plates, and the one grating
   for(let i=0;i<n;i++){const m=o.a+i*2*w;for(const[r0,r1,j]of[[g,3.6,0],[3.6,0,1]]){const y0=o.crown(r0)-.12,y1=o.crown(r1)-.12,c=mix(PLATE,[.72,.8,.76,.84][(i+j*2)%4]),N=[-cos(m)*.12,sin(m)*.12,-1];r1?flat([P(m+w,R(r0),y0),P(m-w,R(r0),y0),P(m-w,R(r1),y1),P(m+w,R(r1),y1)],N,c):flat([P(m+w,R(r0),y0),P(m-w,R(r0),y0),P(m,0,y1)],N,c)}}
   const M=I.Tool(pen,{u:0,v:0,du:1,dv:0,nu:0,nv:-1},0,0,o.Y,{s:5,o:{}}),pt=(a,r,y)=>[cos(a)*r,y,sin(a)*r];for(let i=0;i<12;i++){const a=o.a+i*30;M.bar(pt(a,6.7,11.35),pt(a,.3,12.2),.05,0x46534f);M.bar(pt(a,6.7,10.2),pt(a,3.4,11.75),.03,0x46534f)}M.cyl(0,0,11.7,12.35,.32,0x46534f,{n:8,under:1});for(let i=0;i<12;i++){const a=o.a+i*30;M.bar(pt(a,3.4,11.78),pt(a+30,3.4,11.78),.03,0x46534f)}
   {const y=11.93,z=3.5;M.face(Array.from({length:10},(_,i)=>[cos(i*36)*.44,y,z+sin(i*36)*.44]),[0,-1,0],[4.4,5,5.6]);for(let i=-3;i<4;i++)M.box(i*.12-.012,i*.12+.012,y-.03,y-.004,z-.44,z+.44,0x1c2426,{f:'lru'});M.cyl(0,z,y-.12,y,.48,0x3a4644,{n:10,cap:0})}
   // the rail before the water
   for(let i=0;i<n;i++){const a=o.a+i*2*w,b=a+2*w,r=R(5.55);if(i!==0){M.bar(pt(a-w,r,1.12),pt(a+w,r,1.12),.02,0x9a5a40);M.bar(pt(a-w,r,.66),pt(a+w,r,.66),.012,0x9a5a40);if(i>1)M.bar(pt(a-w,r,FL),pt(a-w,r,1.12),.016,0x9a5a40)}}
   {const q=(off,r,y)=>[cos(o.a)*r-sin(o.a)*off,y,sin(o.a)*r+cos(o.a)*off];for(const e of[-1,1]){const x=.56*e;M.bar(q(x,5.52,1.12),q(x,6.7,1.12),.02,0x9a5a40);M.bar(q(x,5.52,.66),q(x,6.7,.66),.012,0x9a5a40);M.bar(q(x,5.53,FL),q(x,5.53,1.12),.02,0x9a5a40);M.bar(q(x,5.53,1.12),q(.74*e,5.5,1.12),.02,0x9a5a40)}}
   // two lamps on the wall, one on a wire over the middle
   for(const l of o.room.lamps){const x=l.x-o.x,z=l.z-o.z,y=l.y-o.Y,r=hyp(x,z);if(r>5)M.bar([x*g/r,y+.12,z*g/r],[x,y+.12,z],.016,IRON);else M.box(x-.006,x+.006,y+.1,12,z-.006,z+.006,IRON,{f:'flrb'});cage(M,x,z,y)}
   // the hours, where the light from the grating comes down
   for(const h of[11,12,13,14,15]){const p=lands(o.sun.x,o.sun.y,o.sun.z,sunAt(h),o.sun.R,FL),d=(h===15?.34:0),x=p[0]+d*.8,z=p[2]-.1,a=90;lying(pen,o,x,z-.62,a,.055,String((h-1)%12+1),CHALK);flat([[x-.02,-(z-.34),o.Y+FL+.012],[x+.02,-(z-.34),o.Y+FL+.012],[x+.02,-(z+.34),o.Y+FL+.012],[x-.02,-(z+.34),o.Y+FL+.012]],[0,0,1],CHALK);if(h===15)flat([[p[0]-.02,-(z-.2),o.Y+FL+.011],[p[0]+.02,-(z-.2),o.Y+FL+.011],[p[0]+.02,-(z+.2),o.Y+FL+.011],[p[0]-.02,-(z+.2),o.Y+FL+.011]],[0,0,1],0x8a8278)}
   {const T=tool(pen,o,150,1.9);chair(T,0xb0584a);T.box(-.16,.1,.46,.5,-.1,.12,0xf0ead8,{f:'flrbt'})}
   {const T=tool(pen,o,157,1.05,FL,0);T.bar([0,.02,0],[0,1.05,0],.012,IRON);for(let i=0;i<3;i++)T.bar([0,.12,0],[cos(i*120)*.22,.01,sin(i*120)*.22],.01,IRON);T.face([[-.22,1.02,-.08],[.22,1.02,-.08],[.22,1.32,.02],[-.22,1.32,.02]],[0,.3,-1],IRON);T.face([[-.22,1.02,-.08],[.22,1.02,-.08],[.22,1.32,.02],[-.22,1.32,.02]],[0,-.3,1],IRON);T.face([[-.18,1.05,-.082],[.0,1.05,-.082],[.0,1.3,.005],[-.18,1.3,.005]],[0,.3,-1],0xf4eedc);T.face([[.01,1.05,-.084],[.19,1.05,-.084],[.19,1.3,.003],[.01,1.3,.003]],[0,.3,-1],0xf4eedc)}
   // the bicycle
   {const T=tool(pen,o,215,5.38,FL,0),wh=(x)=>{for(let i=0;i<12;i++){const a=i*30,b=a+30;T.bar([x+cos(a)*.32,.33+sin(a)*.32,.12],[x+cos(b)*.32,.33+sin(b)*.32,.12],.014,0x22242a)}for(let i=0;i<4;i++)T.bar([x+cos(i*45)*.31,.33+sin(i*45)*.31,.12],[x-cos(i*45)*.31,.33-sin(i*45)*.31,.12],.003,0xb8bcb8)};wh(-.52);wh(.52);const c=0x3f7a6a;for(const[a,b]of[[[-.52,.33],[-.1,.33]],[[-.52,.33],[-.2,.78]],[[-.1,.33],[-.22,.86]],[[-.1,.33],[.36,.72]],[[-.2,.78],[.36,.76]],[[.52,.33],[.33,.92]]])T.bar([...a,.12],[...b,.12],.014,c);T.box(-.34,-.12,.86,.91,.06,.18,0x5a3a28,{f:'flrbtu'});T.bar([.33,.92,-.08],[.33,.92,.32],.012,0xb8bcb8)}
   // fives on the plates
   {const T=tool(pen,o,135,g-.002);T.text(-.6,1.75,.036,.028,'SAID ONCE',CHALK);T.text(-.6,1.5,.036,.028,'HEARD',CHALK);for(let k=0;k<11;k++){const x=-.1+k*.05+(k/5|0)*.07;if(k%5===4)T.bar([x-.22,1.5,.038],[x-.02,1.64,.038],.007,CHALK);else T.box(x-.006,x+.006,1.5,1.64,.034,.04,CHALK,{f:'f'})}T.text(-.35,.72,.036,.02,'BURP  14',0xe8b0a0)}
   {const T=tool(pen,o,95,4.9);T.cyl(0,0,0,.26,.16,IRL,{n:9,r2:.2,cap:0});T.cyl(0,0,.18,.185,.18,0x1c2a30,{n:9});T.bar([.34,0,.1],[.46,1.3,.35],.014,PINE)}
   {const T=tool(pen,o,40,4.4);T.cyl(0,0,.02,.06,.03,CRM,{n:6});T.cyl(0,0,.06,.14,.03,0xf6f2e6,{n:7,r2:.06,cap:0})}}};
 // what's on the gasholders outside: treads, rails, and what somebody has left up there
 function iron(o){const pen=I.RP(pens(o).B,{lamps:[],wins:[]},0),{P}=pens(o),{flat}=pen,q=o.st,M=I.Tool(pen,{u:0,v:0,du:1,dv:0,nu:0,nv:-1},0,0,o.Y,{s:3,o:{}}),pt=(a,r,y)=>[cos(a)*r,y,sin(a)*r],RL=0x9a5a40,big=o.kind==='gas'&&o.w;
  q.sec.forEach((s,k)=>{const y=s.y,c=mix(0x77827e,k%2?1:.93),sl=(a,b,r0,r1,yy,ny,co,f=1)=>flat([P(a,r0,yy),P(b,r0,yy),P(b,r1,yy),P(a,r1,yy)],[0,0,ny],co,f);if(s.top){const m=(s.a0+s.a1)/2;for(const[a,b]of[[s.a0,m],[m,s.a1]]){sl(a,b,o.r-.1,q.r1,y,1,c);sl(a,b,o.r-.1,q.r1,y-.06,-1,0x4d5f5e,.8)}flat([P(s.a0,q.r0,y-.06),P(s.a0,q.r1,y-.06),P(s.a0,q.r1,y),P(s.a0,q.r0,y)],[-sin(s.a0),-cos(s.a0),0].map((v,i)=>i<2?-v:v),0x4d5f5e);flat([P(s.a1,o.r-.1,y-.06),P(s.a1,q.r1,y-.06),P(s.a1,q.r1,y),P(s.a1,o.r-.1,y)],[sin(s.a1),cos(s.a1),0],0x4d5f5e);return}
   const n=s.a0-s.a1>4?2:1;for(let i=0;i<n;i++)sl(s.a0-(s.a0-s.a1)*i/n+.25,s.a0-(s.a0-s.a1)*(i+1)/n,q.r0,q.r1,y,1,c);sl(s.a0+.25,s.a1,q.r0,q.r1,y-.045,-1,0x4d5f5e,.75);flat([P(s.a0+.25,q.r0,y-.045),P(s.a0+.25,q.r1,y-.045),P(s.a0+.25,q.r1,y),P(s.a0+.25,q.r0,y)],[-sin(s.a0),-cos(s.a0),0],mix(c,1.12))});
  // the hand rails, one post every third step
  const S=q.sec,V=S.map(s=>[s.a0,s.y]);for(const[r,in_]of[[q.r1,0],[q.r0,1]]){const L=S.length-1;for(let k=0;k<L;k+=3){const e=Math.min(L,k+3),A=[V[k][0],V[k][1]+.95],E=[V[e][0],V[e][1]+.95];M.bar(pt(A[0],r,A[1]),pt(E[0],r,E[1]),.02,RL);if(!in_)M.bar(pt(A[0],r,A[1]-.45),pt(E[0],r,E[1]-.45),.012,RL);M.bar(pt(A[0],r,V[k][1]-.1),pt(A[0],r,A[1]),.016,RL)}}
  // round the landing and round the top
  const TOP=o.h+1,rail=(a,b,r0,r1,post=1)=>{M.bar(pt(a,r0,TOP),pt(b,r1,TOP),.022,RL);M.bar(pt(a,r0,TOP-.48),pt(b,r1,TOP-.48),.013,RL);if(post)M.bar(pt(a,r0,o.h-.05),pt(a,r0,TOP),.018,RL)},rr=o.r-.15;rail(q.e0,(q.e0+q.e1)/2,q.r1,q.r1);rail((q.e0+q.e1)/2,q.e1,q.r1,q.r1);rail(q.e1,q.e1,q.r1,rr);rail(q.e0,q.e0,q.r0,rr);
  const n=big?20:14,s=(360-q.land)/n;for(let i=0;i<n;i++)rail(q.e1-i*s,q.e1-(i+1)*s,rr,rr);
  // brackets that hold the stair to the drum
  for(let k=6;k<S.length;k+=big?7:4)M.bar(pt(S[k].a0,o.r-.02,S[k].y-.35),pt(S[k].a0,q.r1-.1,S[k].y-.12),.03,0x43524f);
  // wheels that run on the posts
  for(let i=0;i<o.cols;i++){const a=o.c0+i*360/o.cols;M.bar(pt(a,o.r-.25,o.h+.05),pt(a,o.R-.2,o.h+.32),.05,0x43524f);const[x,y,z]=pt(a,o.R-.24,o.h+.32);for(let k=0;k<8;k++){const u=k*45,v=u+45,e=(t,d)=>[x+cos(a)*cos(t)*.15-sin(a)*d,y+sin(t)*.15,z+sin(a)*cos(t)*.15+cos(a)*d];M.face([e(u,-.05),e(v,-.05),e(v,.05),e(u,.05)],[cos(a)*cos(u+22),sin(u+22),sin(a)*cos(u+22)],0x3a4644);for(const d of[-.05,.05])M.face([e(0,d),e(u,d),e(v,d)],[-sin(a)*d,0,cos(a)*d],0x566663)}}
  if(big){{const y=o.crown(3.5),z=3.5;M.cyl(0,z,y-.1,y+.14,.56,0x5f7470,{n:10,t:0x12181a});for(let i=-4;i<5;i++){const h=Math.sqrt(.52*.52-(i*.115)**2);M.box(i*.115-.014,i*.115+.014,y+.14,y+.165,z-h,z+h,0x9aa6a2,{f:'flrt'})}M.box(-.52,.52,y+.14,y+.17,z-.015,z+.015,0x9aa6a2,{f:'fbt'})}
   {const[x,,z]=pt(196,5.7,0),y=o.crown(5.7);M.cyl(x,z,y-.02,y+.24,.12,0xb8b4aa,{n:9,t:0x7a8a82});M.bar([x-.16,y+.26,z-.05],[x+.17,y+.26,z+.06],.014,PINE);M.box(x+.12,x+.26,y+.24,y+.28,z,z+.1,0x7a8a82,{f:'flrbtu'})}
   {const[x,z]=[pt(150,5.4,0)[0],pt(150,5.4,0)[2]];M.box(x-.3,x+.0,o.crown(5.4),o.crown(5.4)+.1,z-.2,z+.2,0xd9c8a0,{f:'flrbt'})}
   // one plate done
   {const a=208,y=r=>o.crown(r)+.012;for(let k=0;k<2;k++)flat([P(a-k*6,4.4,y(4.4)),P(a-6-k*6,4.4,y(4.4)),P(a-6-k*6,6.5,y(6.5)),P(a-k*6,6.5,y(6.5))],[0,0,1],0x6f9a86)}}
  else{const y=o.crown(2.6);for(let i=0;i<16;i++){const a=i*22.5+(i%2?3:0),r=i%2?2.35:1.95,x=cos(a)*r,z=sin(a)*r,yy=o.crown(r)+.012,t=a+90+(i%2?14:-10),l=i%2?.15:.13,h=.045;const f=(u,v)=>[x+cos(t)*u-sin(t)*v,yy,z+sin(t)*u+cos(t)*v];if(i%4!==2)M.face([f(-l,-h),f(-l*.2,-h*1.1),f(l,-h*.8),f(l,h*.8),f(-l*.2,h*1.1),f(-l,h)],[0,1,0],0xf0ecdf)}
   {const T=I.Tool(pen,{...BY(o,250,3.55)},0,0,o.Y+o.crown(3.55),{s:4,o:{}});crate(T,.29,.42,.2,PINE)}{const T=I.Tool(pen,{...BY(o,286,3.5)},0,0,o.Y+o.crown(3.5),{s:6,o:{}});crate(T,.22,.38,.18,0x9a7a50);T.box(-.17,.17,.38,.6,-.08,.08,0xb0584a,{f:'flrbt'});T.box(-.14,.03,.42,.56,.08,.085,0xe8dcc0,{f:'f'});T.cyl(.1,.0,.6,.601,.01,IRON,{n:4});T.bar([-.12,.6,0],[.02,.95,0],.005,0xb8bcb8);T.bar([.02,.95,0],[.16,.6,0],.005,0xb8bcb8)}}
  for(let i=0;i<pen.G.i.length;i++)pen.G.i[i]=0;return pen.G}
 /* light that comes in by a hole, and where it lands */
 const beamM=new THREE.MeshBasicMaterial({color:0xfff0cc,transparent:true,opacity:.07,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}),spotM=new THREE.MeshBasicMaterial({color:0xffe6b0,transparent:true,opacity:.4,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
 function shaft(o){const N=16,H=[];if(o.kind==='gas'){let s=77;const r=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<34;i++)H.push([r()*360,2.6+r()*8.4,.02+r()*.018])}const A=new Float32Array((N*2*3+H.length*12)*3),B=new Float32Array((N*3+H.length*6)*3),mk=(a,m)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(a,3));const M=new THREE.Mesh(g,m);M.frustumCulled=false;M.renderOrder=4;M.position.set(o.x,o.Y,o.z);M.visible=false;scene.add(M);return M},beam_=mk(A,beamM),spot=mk(B,spotM);let last=-1;
  return{beam:beam_,spot,set(hour){if(Math.abs(hour-last)<.004)return;last=hour;const s=sunAt(hour),q=o.sun;let i=0,j=0;const pa=p=>{A[i++]=p[0];A[i++]=p[1];A[i++]=p[2]},pb=p=>{B[j++]=p[0];B[j++]=p[1];B[j++]=p[2]};const top=[],end=[];for(let k=0;k<N;k++){const a=k*360/N,p=[q.x+cos(a)*q.r,q.y,q.z+sin(a)*q.r];top.push(p);end.push(lands(...p,s,q.R,q.fl))}const mid=lands(q.x,q.y,q.z,s,q.R,q.fl);for(let k=0;k<N;k++){const l=(k+1)%N;pa(top[k]);pa(top[l]);pa(end[l]);pa(top[k]);pa(end[l]);pa(end[k]);pb(mid);pb(end[k]);pb(end[l])}
   for(const[a,y,r]of H){const f=cos(a)*s[0]+sin(a)*s[2],p=[cos(a)*6.7,y,sin(a)*6.7],on=f>.12,e=on?lands(p[0]*.995,y,p[2]*.995,s,6.68,q.fl):p,k=on?r:0,sd=[-sin(a)*k,0,cos(a)*k];for(const v of[sd,[0,k,0]]){const c=(o_,t)=>[o_[0]+v[0]*t,o_[1]+v[1]*t,o_[2]+v[2]*t];pa(c(p,1));pa(c(p,-1));pa(c(e,-1));pa(c(p,1));pa(c(e,-1));pa(c(e,1))}
    const fl=e[1]<q.fl+.01,w=k*2.2,u=fl?[w,0,0]:[-e[2]/6.68*w,0,e[0]/6.68*w],v=fl?[0,0,w*1.4]:[0,w,0],c=(a_,b)=>[e[0]+u[0]*a_+v[0]*b,e[1]+u[1]*a_+v[1]*b,e[2]+u[2]*a_+v[2]*b];pb(c(-1,-1));pb(c(1,-1));pb(c(1,1));pb(c(-1,-1));pb(c(1,1));pb(c(-1,1))}
   beam_.geometry.attributes.position.needsUpdate=true;spot.geometry.attributes.position.needsUpdate=true}}}
 /* the family in the first kiln */
 const NB=12,NEST=5;let birds=null;const birdM=new THREE.MeshBasicMaterial({color:0x2a2521,side:THREE.DoubleSide});
 const mkBirds=()=>{const p=[],t=(...v)=>p.push(...v);for(const e of[1,-1]){t(.05,0,0, -.03,0,0, -.02,.0,e*.12);t(.05,0,0, .045,0,e*.1, -.02,0,e*.12);t(.045,0,e*.1, -.02,0,e*.12, -.12,0,e*.27);t(.1,0,0, 0,.018,0, 0,0,e*.022);t(.1,0,0, 0,-.018,0, 0,0,e*.022);t(-.13,0,0, 0,.018,0, 0,0,e*.022);t(-.13,0,0, 0,-.018,0, 0,0,e*.022);t(-.08,0,0, -.12,0,0, -.18,0,e*.045)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(p),3));birds=new THREE.InstancedMesh(g,birdM,NB);birds.frustumCulled=false;birds.visible=false;scene.add(birds)};
 const sm=(a,b,t)=>{t=clamp((t-a)/(b-a),0,1);return t*t*(3-2*t)},lp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
 const round_=(i,t)=>{const s=i%2?1:-1,r=6+i%4*2.1+2.4*Math.sin(t*.31+i),a=s*t*(8.6/(r+1.5))+i*1.7;return[Math.cos(a)*r+Math.sin(t*.17+i)*3,8.6+i%5*1.3+1.8*Math.sin(t*.53+i*2.1),Math.sin(a)*r+Math.cos(t*.13+i)*3]};
 const perch=i=>{const a=K1.a+i*80+12,r=2.28;return[cos(a)*r,K1.topIn(2.42)-.02,sin(a)*r,a]};
 const birdAt=(i,t)=>{if(i>=NEST)return{p:round_(i,t),c:0};const T=21+i*3.7,u=mod2(t+i*8.3,T),A=[0,6.4,0],B=[0,3.9,0],N=perch(i),D=T-11;if(u<D)return{p:u<1.3?lp(A,round_(i,t),sm(0,1.3,u)):round_(i,t),c:0};if(u<D+1.5)return{p:lp(round_(i,t),A,sm(D,D+1.5,u)),c:0};if(u<D+1.9)return{p:lp(A,B,(u-D-1.5)/.4),c:0};if(u<D+2.4)return{p:lp(B,N,sm(D+1.9,D+2.4,u)),c:0};if(u<T-.9)return{p:N,c:1,a:N[3]};if(u<T-.4)return{p:lp(N,B,sm(T-.9,T-.4,u)),c:0};return{p:lp(B,A,(u-T+.4)/.4),c:0}},mod2=(a,b)=>(a%b+b)%b;
 const swifts=(w,t)=>{const h=w.hour%24,day=h>6&&h<20.4&&!(W.raining>.15),D=K.dum;birds.visible=true;const n=K.night();birdM.color.setRGB(.028*(1-n*.7),.022*(1-n*.7),.019*(1-n*.7));for(let i=0;i<NB;i++){if(!day&&i>=NEST){D.scale.setScalar(0);D.position.set(0,-9,0);D.updateMatrix();birds.setMatrixAt(i,D.matrix);continue}const q=day?birdAt(i,t):{p:perch(i),c:1,a:perch(i)[3]};D.position.set(K1.x+q.p[0],K1.Y+q.p[1],K1.z+q.p[2]);D.rotation.order='YZX';if(q.c){D.rotation.set(0,-(q.a||0)*RAD,1.35);D.scale.set(1,1,.32)}else{const e=birdAt(i,t+.05).p,dx=e[0]-q.p[0],dy=e[1]-q.p[1],dz=e[2]-q.p[2],l=hyp(dx,dz)||1e-3,gl=Math.sin(t*.9+i*1.9)>.1;D.rotation.set((i%2?-1:1)*.55,-Math.atan2(dz,dx),clamp(Math.atan2(dy,l),-1.3,1.3));D.scale.set(1.25,1.25,1.25*(gl?1:.72+.28*Math.sin(t*34+i)))}D.updateMatrix();birds.setMatrixAt(i,D.matrix)}D.rotation.order='XYZ';D.rotation.set(0,0,0);D.scale.set(1,1,1);birds.instanceMatrix.needsUpdate=true};
 /* putting it up as you come near */
 const hotM=[0,1].map(()=>new THREE.MeshBasicMaterial({vertexColors:true}));
 const mesh=(G,m=mat)=>{const M=new THREE.Mesh(K.toGeo(G),m);M.matrixAutoUpdate=false;grp.add(M);return M};
 const build=o=>{if(o.room){const pen=I.RP(pens(o).B,o.room),hot=o.kind==='warm'||o.kind==='dry'?I.RP(pens(o).B,{lamps:[],wins:[]},0):null;IN[o.kind](pen,o,hot);o.In=mesh(pen.G);if(hot)o.Hot=mesh(hot.G,hotM[o.kind==='warm'?0:1]);
   // what fills the door while nobody's near enough to see in
   const F={p:[],n:[],c:[],g:[],i:[],q:[]},r=o.kind==='gas'?o.r-.32:o.go-.2,col=K.col(o.Hot?0x4a2a20:0x2c2422),gl=o.Hot?K.col(0xe8743a).map(v=>v*.35):[0,0,0],w=o.w+.02,h=o.kind==='gas'?2.14:o.sp+o.up;for(const[e,y]of[[-w,0],[w,0],[w,h],[-w,h]]){F.p.push(o.x+cos(o.a)*r-sin(o.a)*e,o.Y+y,o.z+sin(o.a)*r+cos(o.a)*e);F.n.push(cos(o.a),0,sin(o.a));F.c.push(...col);F.g.push(...gl);F.i.push(0)}F.q.push(0,2,1,0,3,2);o.Plug=mesh(F)}
  if(o.st)o.Iron=mesh(iron(o));if(o.sun)o.Sh=shaft(o);if(o.kind==='swift')mkBirds();if(o.kind==='gas'&&o.w){const n=K.node(scene,o.x,o.Y,o.z),b=K.part(boatM,G=>{K.tb(G,0,.05,.11,.045,.13,.055,0xc9503f);K.tb(G,.05,.09,.05,.03,.045,.028,0xe8dcc0);K.tb(G,.05,.22,.005,.005,.005,.005,0x8a5f3f,{x:.05})},false);n.add(b);o.Boat={n,b}}o.made=1};
 const boatM=K.mat(true);let turn=0;const see=(o,c,a)=>{const x=c.x-o.x,z=c.z-o.z,al=x*cos(o.a)+z*sin(o.a);return al>o.r-.5&&Math.abs(z*cos(o.a)-x*sin(o.a))<al*1.6};
 return(w,t,dt)=>{const c=cam.position;if(c.x>-150||c.x<-760||c.z<110||c.z>660){if(grp.visible){grp.visible=false;for(const o of ALL){if(o.Sh)o.Sh.beam.visible=o.Sh.spot.visible=false;if(o.Boat)o.Boat.n.visible=false}if(birds)birds.visible=false}return}grp.visible=!K.sealed();
  const fl=(k)=>.86+.1*Math.sin(t*3.1+k)+.07*Math.sin(t*7.7+k*2)+.05*Math.sin(t*17+k),rain=w.sky?clamp(w.sky.c*1.4,0,1):0,hr=w.hour%24,sunny=sm(6.8,9,hr)*(1-sm(17.6,19.6,hr))*(1-.92*rain);
  hotM.forEach((m,k)=>{const f=fl(k*2);m.color.setRGB(1.12*f,1.0*f,.95*f)});for(const o of[K3,F2])o.room.lamps.forEach((l,i)=>{if(l.k==='fire')l.p=(l.p0=l.p0||l.p)*(.9+.12*Math.sin(t*2.3+i*2.1)+.05*Math.sin(t*9+i))});
  for(const o of ALL){const d=hyp(c.x-o.x,c.z-o.z);if(!o.made){if(d>(K.eager()?110:62)||(!K.eager()&&turn++%3))continue;build(o);if(!K.eager())return}
   if(!o.blk)o.blk=C.isle?C.isle(o.x,o.z):null;const M=o.blk&&o.blk.M&&o.blk.M[0],up=!!(M&&M.visible)&&!K.sealed(),me=o.room&&W.room(w.p.x,w.p.y,w.p.z)===o.room,ci=o.room&&W.room(c.x,c.y,c.z)===o.room,inside=me||ci,look=up&&o.room&&(inside||d<(o.kind==='gas'?34:26)&&see(o,c));
   if(o.In)o.In.visible=look;if(o.Hot)o.Hot.visible=look;if(o.Plug)o.Plug.visible=up&&!look;if(o.Iron)o.Iron.visible=up&&!me;
   if(o.Sh){const on=look&&sunny>.02&&(inside||d<16);o.Sh.beam.visible=o.Sh.spot.visible=on;if(on){o.Sh.set(hr);beamM.opacity=sunny*(o.kind==='gas'?.1:.05);spotM.opacity=sunny*(o.kind==='gas'?.6:.36)}}
   if(o.kind==='swift'&&birds){const on=up&&d<95;birds.visible=on;if(on)swifts(w,t)}
   if(o.Boat){const on=!!look;o.Boat.n.visible=on;if(on){const u=mod2(t/760,2),a=o.a+13+334*(u<1?u:2-u);o.Boat.b.position.set(cos(a)*6.2,FL+.05+Math.sin(t*1.3)*.006,sin(a)*6.2);o.Boat.b.rotation.y=-(a+(u<1?90:-90))*RAD;K.litBy(boatM,o.x+cos(a)*6.2,o.Y+FL,o.z+sin(a)*6.2)}}}}});

/* ---------- the sound of it ----------
   Coals that settle, swifts, and a drum as big as a church: every step in it comes back, and now and then somebody's long note does */
let N_=null,crack=1,scream=3,gait=0,drop=2,note=4;const rnd=Math.random;W.NOISE=W.NOISE||[];
W.NOISE.push((w,dt,n,room,K)=>{const p=w.p;if(p.x>-240||p.x<-680||p.z<220||p.z>560){if(N_&&N_.on){N_.on=0;for(const k of['fire','air'])N_[k].gain.setTargetAtTime(0,n,.3)}return}
 if(!N_){const loop=(buf,g,type,f,q)=>{const s=K.ac.createBufferSource();s.buffer=buf;s.loop=true;const b=K.filt(type,f,q,g);s.connect(b);s.start(0,rnd());return b};N_={fire:K.amp(0,K.out),air:K.amp(0,K.out)};loop(K.noise,N_.fire,'lowpass',260,.8);loop(K.white,N_.air,'bandpass',190,5);
  // the drum: what goes in comes out again, later and lower
  const inn=K.amp(1,K.out),wet=K.amp(.5,K.out);N_.drum=K.amp(1,inn);for(const[t,v]of[[.071,.62],[.113,.55]]){const d=K.ac.createDelay(.5),f=K.amp(v+.18,d);d.delayTime.value=t;const lp=K.filt('lowpass',1500,.4,f);N_.drum.connect(d);d.connect(lp);lp.connect(wet)}}
 N_.on=1;const warm=room===K3.room?1:room===F2.room?.7:0,near=o=>Math.max(0,1-hyp(p.x-o.x,p.z-o.z)/8),fire=Math.max(warm,.22*near(K3),.18*near(F2)),drum=room===G1.room;N_.fire.gain.setTargetAtTime(fire*.16*(.8+.2*Math.sin(w.t*.9)),n,.3);N_.air.gain.setTargetAtTime(drum?.05+.025*Math.sin(w.t*.37):0,n,.6);
 if(fire>.05&&(crack-=dt)<0){crack=.25+rnd()*rnd()*3.2;const g=K.amp(fire,K.out);K.puff(g,n,.012+rnd()*.02,.1+rnd()*.12,2400+rnd()*2600,'bandpass',1.2);if(rnd()<.14){K.thud(g,n+.03,150,.12,.12);K.puff(g,n+.03,.12,.05,900)}}
 const h=w.hour%24,d=hyp(p.x-K1.x,p.z-K1.z);if(h>6&&h<20.4&&d<42&&!(W.raining>.15)&&(scream-=dt)<0){scream=1.6+rnd()*6;const v=(1-d/44)*(room&&room!==K1.room?.25:1)*.022,k=2+rnd()*4|0;for(let i=0;i<k;i++){const t0=n+i*.07+rnd()*.05,o=K.ac.createOscillator(),m=K.ac.createOscillator(),mg=K.amp(420,o.frequency),g=K.amp(0,K.filt('bandpass',5200,1.4,K.out)),l=.35+rnd()*.45,f=4700+rnd()*900;o.type='sawtooth';o.frequency.setValueAtTime(f,t0);o.frequency.linearRampToValueAtTime(f*.86,t0+l);m.frequency.value=70+rnd()*25;m.connect(mg);o.connect(g);g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v,t0+l*.3);g.gain.linearRampToValueAtTime(0,t0+l);o.start(t0);m.start(t0);o.stop(t0+l+.02);m.stop(t0+l+.02)}}
 if(room===F1.room&&(note-=dt)<0){note=2.5+rnd()*6;const f=[523,587,659,784,880][rnd()*5|0];if(w.people.some(a=>a.id&&/^out:-533,436/.test(a.id)&&a.spot)){const g=K.amp(.5,K.out);K.thud(g,n,f*1.02,.1,.3);K.thud(g,n,f*2.76,.03,.12)}}
 if(drum){if(p.on&&p.sp>.4){gait+=p.sp*dt;if(gait>(p.sp>3?1.15:.72)){gait=0;K.thud(N_.drum,n,96+rnd()*14,.34,.16);K.puff(N_.drum,n,.03,.12,1500)}}
  if((drop-=dt)<0){drop=3+rnd()*8;K.thud(N_.drum,n,[1180,1320,1560][rnd()*3|0],.05,.09)}
  const s=w.people.find(a=>a.id&&a.spot&&/^out:-298,293\/0@note/.test(a.spot));if(s&&!s.talk&&(note-=dt)<0){note=7+rnd()*5;const f=[196,220,246.9,293.7][rnd()*4|0],q=[[0,1],[2.6,rnd()<.5?1.5:1.25]];for(const[t0,m]of q){const o=K.ac.createOscillator(),v=K.ac.createOscillator(),vg=K.amp(2.6,o.frequency),g=K.amp(0,K.filt('lowpass',1100,.7,N_.drum));o.type='triangle';o.frequency.value=f*m;v.frequency.value=5.1;v.connect(vg);o.connect(g);const a=n+t0;g.gain.setValueAtTime(0,a);g.gain.linearRampToValueAtTime(.055,a+.5);g.gain.setValueAtTime(.055,a+2.2);g.gain.linearRampToValueAtTime(0,a+3.4);o.start(a);v.start(a);o.stop(a+3.5);v.stop(a+3.5)}}}
 else{const o=boxed(p.x,p.z);if(o&&o.st&&p.on&&onStair(o,p)&&p.sp>.4){gait+=p.sp*dt;if(gait>(p.sp>3?1.1:.56)){gait=0;const g=K.amp(.6,K.out),f=340+(Math.round((p.y-o.Y)*5)*7%5)*16;for(const[k,v,l]of[[1,.05,.2],[2.71,.025,.15],[5.1,.012,.08]])K.thud(g,n,f*k,v,l);K.puff(g,n,.03,.06,1700)}}}});
})(typeof window!=='undefined'?window:globalThis);
