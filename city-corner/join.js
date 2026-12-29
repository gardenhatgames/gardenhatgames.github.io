// Where the first streets meet the rest of the city: takes away what used to stand at their ends and mends the edges, so that a street simply goes on.
// joinplan.js (tools/joinplan.py) holds the other half: the outline, a few blocks of houses, the roadway. After city.js and the buildings, before looks.js.
(function(root){
'use strict';
const W=root.WORLD,{BOX,LAMPS,LOOKS,SEATS,N,LINK,F0,KIT}=W,C=W.CITY,J=root.NET&&root.NET.join;if(!C||!J)return;
// what files between the plan and this one put up (traffic.js, places.js) stays as it is
const THEIRS=new Set();if(J.old)for(const M of[BOX,LAMPS,LOOKS,SEATS])for(const q of M)if(!J.old.has(q))THEIRS.add(q);
const mine=q=>!THEIRS.has(q),cut=(L,f)=>{let n=0;for(let i=0;i<L.length;i++){const q=L[i];if(!f(q)||!mine(q)){if(n!==i)L[n]=q;n++}}L.length=n};
KIT.begin('jn');const {B,deco,wall,rail,tree,hedge,bench,L,dk}=KIT,NS={ns:1},hyp=Math.hypot;
let sd=9176;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,pick=a=>a[rnd()*a.length|0],rr=(a,b)=>a+rnd()*(b-a);
const iron=0x34423f,RD=0x5b5f68,PV=0xcdc3b3,KB=0xe0d8c8,BRICK=0xb5846a,STONE=0xa99d8c,CAP=0xe3d2b4,QY=W.RIVER.path,WL=W.RIVER.y;

/* ================= what goes ================= */
// painted distance: the real one is there now
cut(BOX,b=>b.far&&b.z0<165&&!(b.y1<-6)||b.land&&b.z0>-1000);
// everything of the old streets that lies outside their new outline. Ground is trimmed to it, things that stand there go
const R=J.rects,inR=(x,z)=>{for(const r of R)if(x>=r[0]&&x<=r[1]&&z>=r[2]&&z<=r[3])return true;return false};
const xs=[...new Set(R.flatMap(r=>[r[0],r[1]]))].sort((a,b)=>a-b),tiles=[]; // the outline as rectangles that don't overlap: strips between two x, each with its stretches of z
for(let i=0;i+1<xs.length;i++){const m=(xs[i]+xs[i+1])/2,S=R.filter(r=>m>r[0]&&m<r[1]).map(r=>[r[2],r[3]]).sort((a,b)=>a[0]-b[0]),o=[];for(const s of S)if(o.length&&s[0]<=o[o.length-1][1]+.001)o[o.length-1][1]=Math.max(o[o.length-1][1],s[1]);else o.push(s.slice());for(const s of o){const q=tiles.find(t=>t[1]===xs[i]&&t[2]===s[0]&&t[3]===s[1]);if(q)q[1]=xs[i+1];else tiles.push([xs[i],xs[i+1],s[0],s[1]])}}
const line=b=>b.x0>-112.6&&b.x1<-104&&b.y1>3.4||b.x0>-112.6&&b.x1<-104&&b.y0<-1.5&&b.y1>3; // the track goes on
const old=BOX.filter(b=>b.z1<=-400||b.y1<-6),add=[];
const clip=(b,Q,more)=>{for(const t of Q){const x0=Math.max(b.x0,t[0]),x1=Math.min(b.x1,t[1]),z0=Math.max(b.z0,t[2]),z1=Math.min(b.z1,t[3]);if(x1-x0>.02&&z1-z0>.02)more.push(Object.assign({},b,{x0,x1,z0,z1}))}};
for(const b of BOX){if(b.z1<=-400||b.y1<-6)continue;if(!mine(b)){old.push(b);continue}const x=(b.x0+b.x1)/2,z=(b.z0+b.z1)/2,big=(b.x1-b.x0)*(b.z1-b.z0)>5&&b.y1<F0+.06;
 if(b.water){old.push(b);continue}
 if(!big){if(inR(x,z)||line(b))old.push(b);continue}
 if(inR(b.x0+.01,b.z0+.01)&&inR(b.x1-.01,b.z1-.01)&&inR(b.x0+.01,b.z1-.01)&&inR(b.x1-.01,b.z0+.01)&&(b.x1-b.x0<30||b.z1-b.z0<30)){old.push(b);continue}
 clip(b,tiles,old)}
BOX.length=0;for(const b of old)BOX.push(b);
for(const M of[LAMPS,LOOKS,SEATS])cut(M,l=>l.z>-400&&l.z<166&&!inR(l.x,l.z)&&(M===LAMPS||!(l.x<-100&&l.y>3)));
// cut a hole in the ground: what lay there is put back round it
const carve=(x0,x1,z0,z1)=>{const o=[];cut(BOX,b=>{if(b.y1>F0+.06||b.y1<-.9||b.x1<=x0||b.x0>=x1||b.z1<=z0||b.z0>=z1||b.hide)return false;clip(b,[[b.x0,x0,b.z0,b.z1],[x1,b.x1,b.z0,b.z1],[Math.max(b.x0,x0),Math.min(b.x1,x1),b.z0,z0],[Math.max(b.x0,x0),Math.min(b.x1,x1),z1,b.z1]],o);return true});for(const b of o)BOX.push(b)};
const gone=(x0,x1,z0,z1,y0=.3,y1=99)=>cut(BOX,b=>b.x0>=x0&&b.x1<=x1&&b.z0>=z0&&b.z1<=z1&&b.y1>y0&&b.y0<y1);
const stop=(x0,x1,z0,z1,y0,y1)=>B(x0,y0,z0,x1,y1,z1,0,{hide:1,nocam:1});
/* ================= the pieces to mend with ================= */
const G={ground:1,cell:2.6},kerbX=(x0,x1,z,s)=>deco(x0,F0-.03,Math.min(z,z+s*.2),x1,F0+.012,Math.max(z,z+s*.2),KB,{cell:4}),kerbZ=(z0,z1,x,s)=>deco(Math.min(x,x+s*.2),F0-.03,z0,Math.max(x,x+s*.2),F0+.012,z1,KB,{cell:4});
const pave=(x0,x1,z0,z1,c=PV)=>B(x0,-1,z0,x1,F0,z1,c,G),road=(x0,x1,z0,z1)=>B(x0,-1,z0,x1,0,z1,RD,G);
const lampp=(x,z,dx=0,dz=1)=>{deco(x-.05,F0,z-.05,x+.05,F0+3.5,z+.05,iron);B(x-.1,F0,z-.1,x+.1,F0+.7,z+.1,iron,{nocam:1});for(const s of[-1,1]){const lx=x+dx*s*.42,lz=z+dz*s*.42;deco(Math.min(x,lx)-.03,F0+3.3,Math.min(z,lz)-.03,Math.max(x,lx)+.03,F0+3.36,Math.max(z,lz)+.03,iron,NS);deco(lx-.13,F0+2.92,lz-.13,lx+.13,F0+3.3,lz+.13,0xf5dfa6,{glow:0xffd27a,gk:2.8})}LAMPS.push({x,y:F0+3,z,c:0xffc06a,p:1.35,r:9})};
const stree=(x,z,s)=>{deco(x-.55,F0,z-.55,x+.55,F0+.012,z+.55,0x6b5a48,NS);tree(x,z,s,F0-.01,.8)};
// windows on a wall that had none, because nobody used to see it. side: which way the wall looks
const face=(side,t,u0,u1,y0,y1,o)=>{const s=side==='w'||side==='n'?-1:1,P=(a,b,p,q,d0,d1,c,k)=>{const m=t+s*d0,n=t+s*d1,lo=Math.min(m,n),hi=Math.max(m,n);return side==='e'||side==='w'?deco(lo,p,a,hi,q,b,c,k):deco(a,p,lo,b,q,hi,c,k)};
 const w=o.w||1,h=o.h||1.5,fr=o.fr||0xe9dcc3,n=o.n||Math.max(1,Math.floor((u1-u0)/2.7)),g=(u1-u0)/n;for(let i=0;i<n;i++)for(let y=y0,k=0;y+h<y1-.5;y+=3.1,k++){if(rnd()<(o.miss??.18))continue;const u=u0+g*(i+.5)+rr(-.15,.15),lit=rnd()<.5;P(u-w/2-.1,u+w/2+.1,y-.1,y+h+.1,0,.05,fr,NS);P(u-w/2,u+w/2,y,y+h,0,.07,pick([0x7f9aa6,0x8ba6ae,0x718c99]),{glow:lit?pick([0xffc46b,0xffd58c,0xffb45a]):0x20262e,gk:lit?rr(.55,1):.3,ns:1});if(o.bar!==0)P(u-w/2,u+w/2,y+h*.52,y+h*.52+.06,0,.09,fr,NS);P(u-w/2-.14,u+w/2+.14,y-.19,y-.1,0,.16,fr,NS);
  const r=rnd();if(r<.14){P(u-w/2,u+w/2,y-.1,y+.1,.04,.3,0xa9603f,NS);for(let q=0;q<4;q++)P(u-.45+q*.24,u-.28+q*.24,y+.1,y+rr(.22,.36),.08,.26,pick([0x5b9a4c,0x6fae58,0xe0607a]),NS)}else if(r<.26)P(u-w/2,u+w/2,y+h*rr(.35,.7),y+h,.07,.085,pick([0xe9dcc3,0xd9b98a,0x9cb4b0]),NS);else if(r<.33)P(u-w/2+.05,u+w/2-.05,y,y+.42,.05,.42,0xb9bcb6,NS)}
 for(const u of o.pipe||[]){P(u-.05,u+.05,F0,y1-.1,.02,.12,dk(o.c||0x8a6a5c,.7),NS);for(let y=2;y<y1;y+=2.6)P(u-.09,u+.09,y,y+.08,.01,.14,dk(o.c||0x8a6a5c,.55),NS)}if(o.band)P(u0,u1,o.band,o.band+.18,0,.06,fr,{cell:3})};

/* ================= Tanner Street and Mint Street go on, at both ends ================= */
gone(-80.5,-79.85,-84.4,-45.7);gone(26.8,27.5,-84.4,-45.7);cut(BOX,b=>b.hide&&b.z0>-85&&b.z1<-83.5&&(b.x0>21.5&&b.x1<28||b.x0>-81&&b.x1<-74.5));cut(LOOKS,l=>hyp(l.x+79.6,l.z+60.5)<.5||hyp(l.x-26.6,l.z+65)<.5);
for(const[x0,x1,x]of[[-80.5,-75,-80.5],[22,28.4,28.4]]){const s=x<0?1:-1;if(x<0)pave(-80.5,-80,-84.3,-46,0xb0a28e);else pave(27,28.4,-84.3,-46,0xb0a28e);
 let z=-84.3;for(const m of[-80,-50]){carve(x0,x1,m-2,m+2);road(x0,x1,m-2,m+2);kerbZ(z,m-2.2,x,s);kerbX(x0,x1,m-2,-1);kerbX(x0,x1,m+2,1);z=m+2.2}kerbZ(z,-46,x,s)}
stree(27.6,-67.4,.95);stree(27.6,-61.8,1.05);lampp(-79.7,-60.5,0,1);lampp(27.6,-59.4,0,1);lampp(27.6,-70.8,0,1);stree(-79.6,-68,.9);

/* ================= the main street, west: under the bridge and on ================= */
gone(-100.02,-64.001,6.6,20.2);cut(BOX,b=>b.x0<-64.001&&b.x1>-64.2&&b.z0>6.6&&b.z1<20.2&&b.y1>.3&&b.x1<-63.9&&b.x1-b.x0>.05);gone(113.2,122.3,-21.3,-8.6);
for(const s of[-1,1]){face('w',-112,s*8.4,s*23.4,1,4.4,{n:4,miss:1});for(let i=0;i<4;i++){const z=s*(9.7+i*3.9);deco(-112.05,F0,z-1.3,-112,F0+3.2,z+1.3,0x6f584a);deco(-112.1,F0+3.2,z-1.4,-112,F0+3.42,z+1.4,0xcdb99a)}deco(-112.14,F0,s*7-.4,-112,4.5,s*7+.4,0xcdb99a,{cell:3})}
deco(-112.1,4.4,-7.3,-111.95,4.62,7.3,0xcdb99a,{cell:3});
/* ================= the way up beside The Palms: the house over the street was as deep as the block, now it only spans the street ================= */
gone(28.02,39.98,-22.3,-6.6,.3,5.05);cut(BOX,b=>b.x0===28&&b.x1===40&&b.z0===-22&&b.y0===5.1);B(28,5.1,-7.06,40,14.2,22,0x8fa0b2,{cell:3});cut(BOX,b=>b.soft&&b.x0>=27.9&&b.x1<=40.1&&b.z1<-7&&b.z0>-22.4&&b.y0>5);
B(28.02,-.5,-7.6,28.5,5.1,-6.98,0x74859a,{cell:3});B(33.7,-.5,-7.6,34.16,5.1,-6.98,0x74859a,{cell:3});B(28.02,4.6,-7.5,34.16,5.3,-7.0,0x74859a,{cell:3});deco(28.02,5.3,-7.56,34.16,5.46,-7.0,0xefe3cc,{cell:3});face('n',-7.06,28.3,34,6.7,14.1,{n:2,miss:.1,fr:0xefe3cc});
{const X=28.02;for(const z of[-20.6,-11.2])face('e',X,z-1,z+1,1,15,{n:1,miss:1,pipe:[z],c:0xc98f86});deco(X,F0,-26.9,X+.03,F0+1.1,-7.7,0xb87f78,{cell:3});
 // a painted wall, from when there was a lot here to see it from
 const f=KIT.FONT,say=(t,z0,y,q,c)=>{let at=0;for(const ch of t){const g=f[ch]||f[' '],w=g.length/5;for(let k=0;k<g.length;k++)if(g[k]==='1')deco(X+.03,y+(4-(k/w|0))*q,z0-(at+k%w)*q-q*.96,X+.045,y+(4-(k/w|0))*q+q*.96,z0-(at+k%w)*q,c,NS);at+=w+1}};deco(X,F0+6.4,-20,X+.03,F0+12.2,-9.4,0xe2c08e);say('SODA',-10.6,F0+8.9,.56,0xa9503f);say('ICE COLD',-10.8,F0+7.2,.21,0x4f7f77);deco(X+.03,F0+7,-19.4,X+.05,F0+11.4,-18.2,0x4f7f77);deco(X+.03,F0+11.4,-19.1,X+.05,F0+12,-18.5,0x4f7f77)}
/* ================= east: the frame that was left of the house over the street, and the wall that shut the river's far side ================= */
cut(LAMPS,l=>l.x===120.5&&l.z===0);gone(117.7,118.3,-7.6,7.6);gone(117.6,124.4,-8,8,5.1);cut(BOX,b=>b.x0>117&&b.x1<124.5&&b.y0>5&&b.z1<41&&b.z0>-41);cut(BOX,b=>b.x0===92&&b.x1===134&&b.z0===-22.3);B(92.1,F0,-22.3,113.3,F0+2.35,-22,0xb5846a,{cell:3});deco(92.05,F0+2.35,-22.36,113.3,F0+2.47,-21.94,CAP,{cell:3});cut(BOX,b=>b.soft&&b.x0>90&&b.x1>113.4&&b.z0>-22.5&&b.z1<-21.9);
/* ================= the houses behind the little park ================= */
cut(BOX,b=>b.tower&&b.z0===-30&&b.x0>=-28&&b.x1<=16);cut(BOX,b=>b.soft&&b.x0>-28.3&&b.x1<16.3&&b.z0>=-30.4&&b.z1<-16.6&&b.y0>3.2&&(b.z1<-18.55||b.x0>0&&b.z0>=-17.01&&b.z1<=-16.6));
for(const b of C.BLOCKS)if(b.id===C.BLOCKS.length-J.blocks.length+J.inside)for(const l of b.lots){const P=C.lotPlan(l),x=l.c.map(p=>p[0]),z=l.c.map(p=>p[1]);B(Math.min(...x),-.5,Math.min(...z),Math.max(...x),l.y+P.h,Math.max(...z),0,{hide:1})}
// the back of the cinema, at the end of a short street
for(const[x,c]of[[51.2,0x4f6f5a],[52.15,0x4f6f5a],[53.4,0x35506b]]){B(x-.4,0,-23.1,x+.4,1.1,-22.42,c,{nocam:1});deco(x-.44,1.1,-23.14,x+.44,1.2,-22.4,0x35373f)}B(54.4,0,-23.2,55.6,.7,-22.5,0x9a7048,{nocam:1});B(54.6,.7,-23.1,55.3,1.25,-22.55,0x8a6040,{nocam:1});face('n',-22.32,50.6,55.6,1.2,7,{n:1,miss:1,pipe:[50.5]});deco(52.9,3.1,-22.62,53.3,3.3,-22.3,0xf5dfa6,{glow:0xffd27a,gk:2.4});LAMPS.push({x:53.1,y:3,z:-23.4,c:0xffb45a,p:1,r:6});L(53.4,0,-23.6,['Reels, empty ones, in a crate for the bin men. Somebody has written "THE END" on the crate.'],1.4);
/* ================= the river, below the old bridge ================= */
// west side: a wall behind the hedge, a rail on top, and steps down through a gap in the houses
const railz=(x,z0,z1,c=0x3c4a4c)=>rail('z',z0,z1,x,F0,c),railx=(z,x0,x1,c=0x3c4a4c)=>rail('x',x0,x1,z,F0,c);
cut(BOX,b=>b.x0===68.6&&b.x1===69.3&&b.y0<0&&b.z1===-22.3);cut(BOX,b=>b.hide&&b.x0===68.4&&b.z0===-78&&b.z1===-70);cut(BOX,b=>b.soft&&b.x0>68.2&&b.x1<69.7&&b.y1<.6&&b.y0>-.5&&b.z0>-79&&b.z1<-22&&b.z0<-51.9&&b.z1>-54.7);
for(const[a,b]of[[-78,-54.6],[-52,-22.3]])B(68.62,-1.74,a,69.3,-.12,b,0x4f8447,{cell:1.4});
cut(BOX,b=>b.x0===69.3&&b.x1===81.2&&b.z0===-78.6);
B(68.2,-4.6,-88,68.6,F0+.02,-54.45,0x9c9184,{cell:2.4});B(68.2,-4.6,-52.15,68.6,F0+.02,-22.3,0x9c9184,{cell:2.4});for(const[a,b]of[[-88,-54.45],[-52.15,-22.35]]){B(68.12,F0,a,68.62,F0+.16,b,0xb8a68e,{cell:3,nocam:1});rail('z',a+.1,b-.1,68.4,F0+.14,0x3c4a4c)}
B(68.2,-4.6,-54.45,68.6,F0,-52.15,0xb9ae9c,{ground:1,cell:2});for(let i=0;i<17;i++){const x=68.6+i*.28,t=F0-.175*(i+1);B(x,-4.6,-54.45,x+.28,t,-52.15,i%2?0xb9ae9c:0xb0a593,{ground:1,cell:2})}
for(const z of[-54.55,-52.05]){for(let i=0;i<17;i+=2){const x=68.6+(i+.5)*.28,t=F0-.175*(i+1);deco(x-.02,t,z-.02,x+.02,t+.9,z+.02,0x3c4a4c,NS);deco(x-.28,t+.86,z-.025,x+.28,t+.95,z+.025,0x3c4a4c,NS)}for(let i=0;i<17;i+=4)stop(68.6+i*.28,Math.min(73.4,68.6+(i+4)*.28),z-.03,z+.03,-4,F0-.175*(i+1)+1)}
{const x=68.4;for(const z of[-54.6,-52]){B(x-.22,F0,z-.22,x+.22,F0+1.25,z+.22,0xb8a68e,{cell:1.4});deco(x-.28,F0+1.25,z-.28,x+.28,F0+1.36,z+.28,CAP)}LAMPS.push({x:69.4,y:F0+1.6,z:-53.3,c:0xffc06a,p:.9,r:6})}
// the path's north end: it comes up beside the water's wall and goes on along the top
cut(BOX,b=>b.x0===62&&b.x1===70.4&&b.z0===-78);for(const[a,b,y,c]of[[68.2,70.4,QY+1.08,0x6c9a4d],[70.4,72.4,QY+.72,0x74a052],[72.4,74,QY+.36,0x7da659]])B(a,-4.6,-87.6,b,y,-70,c,{ground:1,cell:3});cut(BOX,b=>b.x0>73.9&&b.x1<81&&b.z0>-79.5&&b.z1<-77.6&&b.x1-b.x0<4&&b.y0>QY-.05);
B(80,-6,-88.4,92.2,-4.2,-69.95,0x6d6a58,{ground:1,cell:4});B(74,-4.6,-87.6,80,QY,-78,0xc9b792,{ground:1,cell:1.8});for(let i=0;i<3;i++)B(80+i*.6,-4.6,-87.35,80.6+i*.6,QY-.345*(i+1),-78,[0xa79d8c,0x968c7c,0x857c6e][i],{cell:2.4,ground:1});
B(68.2,-4.6,-88.2,74,F0+.02,-87.6,0x9c9184,{cell:2.4});B(76.6,-4.6,-88.2,79.4,F0+.02,-87.6,0x9c9184,{cell:2.4});B(74,-4.6,-88.2,76.6,F0,-87.55,0xb9ae9c,{ground:1,cell:2});
for(let i=0;i<17;i++){const z=-87.55+i*.28,t=F0-.175*(i+1);B(74,-4.6,z,76.6,t,z+.28,i%2?0xb9ae9c:0xb0a593,{ground:1,cell:2})}
for(const x of[73.95,76.65]){for(let i=0;i<17;i+=2){const z=-87.55+(i+.5)*.28,t=F0-.175*(i+1);deco(x-.02,t,z-.02,x+.02,t+.9,z+.02,0x3c4a4c,NS);deco(x-.025,t+.86,z-.28,x+.025,t+.95,z+.28,0x3c4a4c,NS)}for(let i=0;i<17;i+=4)stop(x-.03,x+.03,-87.55+i*.28,-87.55+Math.min(17,i+4)*.28,-4,F0-.175*(i+1)+1)}
railx(-87.9,68.3,74);railx(-87.9,76.6,79.3);
B(78.9,-6,-88.7,80.5,F0+.3,-87.3,0xa99d8c,{cell:2});deco(78.8,F0+.3,-88.8,80.6,F0+.46,-87.2,CAP);B(91,-6,-88.7,92.82,F0+.3,-87.3,0xa99d8c,{cell:2});deco(90.9,F0+.3,-88.8,92.9,F0+.46,-87.2,CAP);
bench(78.6,-83.4,QY,2,0xa9714a,{},'jnpath');{const x=77.4,z=-86.9;B(x-.1,QY,z-.1,x+.1,QY+.7,z+.1,iron,{nocam:1});deco(x-.05,QY,z-.05,x+.05,QY+3,z+.05,iron);deco(x-.2,QY+3,z-.2,x+.2,QY+3.4,z+.2,0xf5dfa6,{glow:0xffd27a,gk:2.8});LAMPS.push({x,y:QY+3,z:z+.4,c:0xffc06a,p:1.2,r:8})}
L(77.6,QY,-84.6,['Two marks on the wall, a hand apart, with a year scratched beside each. The water came up to here, and then to here.','Under the lower one somebody has written "my shoes".'],1.5);
// east side: the same wall as further up, with a strip of grass left at its foot
cut(BOX,b=>b.x1>92&&b.x0<93.1&&b.z1===-22&&b.z0<=-22.3&&b.y1<0);cut(BOX,b=>b.x0===93&&b.z0===-22.3&&b.y1<0);B(92,-4.6,-87.4,92.45,-1.5,-22,0x7da659,{cell:4,ground:1});B(92.45,-4.6,-87.4,92.85,F0+.02,-22,0x9c9184,{cell:2.4});railz(92.62,-87.3,-22.4);
/* ================= the park has streets on four sides now ================= */
const GRASS=0x86b05e,SAND=0xd6c39a,trunks=BOX.filter(b=>b.c===0x7b5a40&&b.x0>92);
gone(117.65,175,6.9,20.3);gone(116.55,118.05,19.6,20.2);gone(92.3,173,110.2,111.6,.16);gone(170.3,171.9,20,112,.16);cut(BOX,b=>b.hide&&b.x0>=170&&b.x1<173&&b.z0<=21);cut(BOX,b=>b.hide&&b.x0===92&&b.z0===110.7);cut(BOX,b=>b.hide&&b.x0>114&&b.x1<118&&b.z0<8.1&&b.z0>7);
carve(171.99,175,4,113.7);carve(118,175,4,20);B(118,-1,7.8,172,F0,20,GRASS,{ground:1,cell:3.2});pave(118,174.3,4,7.8);kerbX(118,174.3,4,1);pave(172,174.3,7.8,113.7);kerbZ(4,113.7,174.3,-1);carve(92.8,172,111.99,113.7);pave(92.8,172,112,113.7);kerbX(92.8,174.3,113.7,-1);
for(let x=127;x<172;x+=1.75)deco(x,F0,4.3,x+.03,F0+.006,7.6,0xb9ae9d,NS);for(let z=9;z<112;z+=1.75)deco(172.1,F0,z,174,F0+.006,z+.03,0xb9ae9d,NS);
const way=(...p)=>{for(let i=0;i+1<p.length;i++){const[a,b]=p[i],[c,d]=p[i+1];if(a===c){deco(a-1.1,F0-.02,Math.min(b,d),a+1.1,F0+.013,Math.max(b,d),SAND,{cell:3,ground:1});continue}if(b===d){deco(Math.min(a,c),F0-.02,b-1.1,Math.max(a,c),F0+.013,b+1.1,SAND,{cell:3,ground:1});continue}const n=Math.ceil(hyp(c-a,d-b)/.4);for(let k=0;k<n;k++){const t=(k+.5)/n,x=a+(c-a)*t,z=b+(d-b)*t,X=Math.abs(c-a)>Math.abs(d-b),q=hyp(c-a,d-b)/n/2*(X?Math.abs(c-a):Math.abs(d-b))/hyp(c-a,d-b)+.01;X?deco(x-q,F0-.02,z-1.15,x+q,F0+.0115,z+1.15,SAND,{cell:3,ground:1}):deco(x-1.15,F0-.02,z-q,x+1.15,F0+.0115,z+q,SAND,{cell:3,ground:1})}}};
way([137,7.8],[137,43.4]);way([168,7.8],[168,44.6],[166.2,49.6]);way([172,48],[166.4,49.9]);way([172,66],[167,66]);way([133,104.5],[136.5,112]);way([154.2,92.4],[155.4,104],[154.2,112]);
const pier=(x,z)=>{B(x-.3,F0,z-.3,x+.3,F0+1.9,z+.3,0xcdbfa6,{cell:1.4});deco(x-.38,F0+1.9,z-.38,x+.38,F0+2.05,z+.38,CAP);deco(x-.16,F0+2.05,z-.16,x+.16,F0+2.4,z+.16,0xf5dfa6,{glow:0xffd27a,gk:2.6})};
// round it: a low rail on a stone edge, a hedge inside, and an opening wherever a path comes out
const edge=(ax,t,s,a,b,gates)=>{let u=a;const seg=(p,q)=>{if(q-p<.3)return;const S=(x,w,y0,y1,c,o)=>ax==='x'?B(p,y0,x-w,q,y1,x+w,c,o):B(x-w,y0,p,x+w,y1,q,c,o);S(t,.16,F0,F0+.2,0xb8a68e,{cell:3,nocam:1});rail(ax,p,q,t,F0+.18,iron);ax==='x'?hedge(p+.1,q-.1,Math.min(t+s*.35,t+s*1.05),Math.max(t+s*.35,t+s*1.05),1.05):hedge(Math.min(t+s*.35,t+s*1.05),Math.max(t+s*.35,t+s*1.05),p+.1,q-.1,1.05)};
 for(const g of gates){seg(u,g-1.75);for(const e of[-1.75,1.75])ax==='x'?pier(g+e,t+s*.1):pier(t+s*.1,g+e);LAMPS.push(ax==='x'?{x:g,y:F0+2.4,z:t-s*.6,c:0xffc06a,p:1.1,r:8}:{x:t-s*.6,y:F0+2.4,z:g,c:0xffc06a,p:1.1,r:8});u=g+1.75}seg(u,b)};
edge('x',8.05,1,118.1,171.7,[137,168]);edge('z',171.75,-1,8.1,111.6,[48,66]);edge('x',111.75,-1,92.5,171.7,[136.5,154.2]);
for(const[x,z,s]of[[121.4,14.4,1.3],[127,11.6,1.1],[131.4,16.2,1.25],[143.2,12.4,1.35],[149.6,15.8,1.05],[155.4,11.4,1.2],[161.6,15.6,1.3]])tree(x,z,s,F0-.01,.6);for(const x of[122,130.6,144.4,152,160.6])stree(x,4.85,.82);for(const x of[136.4,151.4,167])lampp(x,4.6,1,0);for(const z of[14,30,56,74,92,108])lampp(173.75,z,0,1);for(const z of[22,38.6,60,83,100])stree(173.55,z,.85);for(const x of[100,122,146,166])lampp(x,113.2,1,0);
bench(125.4,18.2,F0,1,0xa9714a,{},'jnp1');bench(141.2,20.4,F0,1,0xa9714a,{},'jnp2');bench(163.6,9.9,F0,1,0xa9714a,{},'jnp3');
L(135,F0,7.6,['"LAKE PARK. No bicycles on the grass. No fishing after dark. No." The rest of that line has been worn away.','Somebody has added a small "yes" under it, in pencil.'],1.5);L(171.6,F0,68.2,['A glove on the gatepost, stuck on like a hat, palm out. It\'s been there long enough to fade.'],1.3);
// the mouth of the river, far side
cut(BOX,b=>b.hide&&(b.x0===92&&b.x1===92.3&&b.z0===112||b.x0===82.1&&b.x1===92&&b.z0===132));B(82.5,-6.4,131.9,92.1,W.RIVER.bed,163.4,0x66776a,{ground:1,cell:5});stop(82.1,92.4,163.1,163.4,-6,8);cut(BOX,b=>b.x0===92&&b.x1===92.35&&b.z0===112);B(92,-6,112,93.1,F0+.02,158,0xa59a8a,{cell:3});B(92.05,F0,112,92.5,F0+.16,158,0xb8a68e,{cell:3,nocam:1});rail('z',112.1,157.9,92.28,F0+.14,iron);rail('x',92.3,93.3,157.85,F0,iron);for(const[a,b,c,d,y]of[[91.7,94.2,158,159.6,-1.1],[91.9,94,159.5,161.4,-1.8],[91.8,93.6,161.3,163.6,-2.6]])B(a,-6.4,c,b,y,d,pick([0x8f897c,0x9c9587,0x827c70]),{cell:3});
/* ================= the harbor, the lane, the market, the square: ways into the old town ================= */
pave(-112,-80.5,-24.95,-24,0xb0a28e);cut(BOX,b=>b.hbgate);pave(20,55.7,103.3,104,0xb3a591);kerbZ(87,93,55.9,1);
// the railway's old fence along the quay: its gate stands open, and at the water there's no fence any more
cut(BOX,b=>b.hide&&b.x0===20&&b.x1===20.12&&b.z0===104);cut(BOX,b=>b.x0>=20&&b.x1<=20.13&&b.z0>=109.5&&b.z1<=114.45&&b.y0>.16);cut(BOX,b=>b.x0>=19.99&&b.x1<=20.13&&b.z0>=124.9&&b.z1<=130&&b.y0>.14&&b.y1<3);
for(const b of BOX)if(b.x0===20.02&&b.x1===20.08&&b.z0===114.7&&b.z1===129.9)b.z1=125.6;stop(20,20.12,104,109.4,F0,F0+3.2);stop(20,20.12,114.7,125.6,F0,F0+3.2);
for(const z of[107.1,114.8]){for(const y of[.3,1.35,2.65])deco(20.2,y,z,20.28,y+.09,z+2.3,0x35506b,NS);for(let i=0;i<8;i++)deco(20.22,.3,z+i*.32,20.26,2.65,z+.04+i*.32,0x35506b,NS)}stop(20.1,20.3,107.1,109.4,F0,F0+2.6);stop(20.1,20.3,114.8,117.1,F0,F0+2.6);cut(LOOKS,l=>l.x>19.5&&l.x<21.6&&l.z>108&&l.z<116);
B(19,-6,130,20,F0,158,0xa59a8a,{cell:3});B(19.45,F0,130.1,19.85,F0+.16,158,0xb8a68e,{cell:3,nocam:1});rail('z',130.2,157.9,19.66,F0+.14,iron);rail('x',18.6,19.6,157.85,F0,iron);cut(BOX,b=>b.hide&&b.x0===19.7&&b.z0===130);stop(19.7,20,158,162.3,-6,12);
// the alley beside the market goes through
cut(BOX,b=>b.x0===6&&b.x1===12&&b.z0===60&&b.z1===60.3);B(6,F0+3.1,60,12,F0+4,60.3,0x8a7f74,{cell:3});deco(6,F0+3,59.95,12,F0+3.12,60.35,CAP);cut(LOOKS,l=>hyp(l.x-9,l.z-58.8)<.3);L(8.2,F0,57.6,['The back step of the market. There\'s a milk crate, and forty bottle tops pressed into the tar, in a circle.','It\'s nearly a circle. They\'re still going.'],1.6);
pave(-.1,36.3,66,67.6,0xb8a68e);kerbX(-.1,36.3,67.6,-1);lampp(10.9,66.9,1,0);lampp(31,66.9,1,0);
// from the square, between two houses. And from the wharf, behind the ferry's shed
cut(BOX,b=>b.x0===-34.2&&b.x1===-33.9&&b.z0===52);kerbZ(52.3,58,-33.95,1);
gone(55.6,56.6,56.2,57.06,.3);cut(BOX,b=>b.x0<56.1&&b.x1>55.7&&b.z0>50&&b.z1<57.2&&b.y1>1&&b.x1-b.x0<.5);B(55.7,-1,52.3,56,F0,57,0xb39b86,{ground:1,cell:3});
// the backs of the houses by the square, now that a street runs behind them
cut(BOX,b=>b.x0<-72&&b.x1>-65&&b.z0>=29.5&&b.z1<=31.1);B(-72,-.6,29.7,-63.9,F0+3.2,31.02,0xb5846a,{cell:3});
pave(-74.3,-72,29.6,72,0xb8a68e);kerbZ(29.6,72,-74.3,1);for(const[a,b,h,c]of[[31,39.6,12.6,0x9a5f4f],[39.6,48.4,11.2,0xb5806a],[48.4,58,13.4,0x8a6a5c]])face('w',-72,a+.3,b-.3,1.3,h,{pipe:[a+.35],c,fr:c===0xb5806a?0xf1e6cb:0xe9dcc3,w:c===0x8a6a5c?.8:1.05,h:c===0x9a5f4f?1.7:1.4,band:c===0xb5806a?F0+3.4:0});
face('w',-72,58.4,71.7,1.4,10.6,{pipe:[58.5],c:0x9a8a7a,w:.95});face('s',72,-71.6,-57.8,1.4,10.6,{pipe:[-57.9],c:0x9a8a7a,w:1.1,h:1.6});face('s',70,-44.2,-34.4,1.4,12,{pipe:[-44.1],c:0xb59a7a});face('e',-34,58.4,69.7,1.4,12,{pipe:[69.6],c:0xb59a7a,w:.9});face('s',66,.4,5.7,1.4,9,{pipe:[5.6],c:0xa88a7a});
lampp(-73.9,36.5,0,1);lampp(-73.9,53,0,1);lampp(-73.9,69,0,1);stree(-73.5,45,.8);stree(-73.5,61.5,.85);
for(const[a,b]of[[-73,40.5],[-73,56.6]]){B(a+.45,F0,b-.4,a+.98,F0+.95,b+.4,0x4f6f5a,{nocam:1});deco(a+.42,F0+.95,b-.43,a+1,F0+1.04,b+.43,0x3f5a4a)}

// slivers between the old ground and the new outline
for(const[a,b,c,d]of[[27.9,28.4,-46,-26],[-80.5,-79.9,-46,-26],[55.7,56.25,56.9,104],[-24.2,-23.8,-122.3,-108.2],[-50.4,-23.8,-122.3,-121.8],[-58.4,-50,-108.35,-107.9],[-75.35,-58,-99.75,-99],[-16.4,-15.8,-108.3,-93.5],[40,113.3,-22.32,-21.9],[4,20.2,16.8,20.4],[13.55,14.25,-66,-62.4]])B(a,-1,c,b,F0-.013,d,0xb0a28e,{ground:1,cell:3});
KIT.end();
/* ================= lamps and trees that the plan puts along a pavement: none against an old wall ================= */
for(const b of C.BLOCKS.slice(-J.blocks.length)){const S=C.street(b);if(b.id===C.BLOCKS.length-J.blocks.length+J.inside){S.lamps=[];S.trees=[];S.cars=[];S.solids=[];continue}const near=(x,z)=>{for(let a=0;a<8;a++)if(C.kept(x+Math.cos(a*.785)*1.25,z+Math.sin(a*.785)*1.25))return true;return false};S.lamps=S.lamps.filter(l=>!near(l[4],l[5]));S.trees=S.trees.filter(t=>!near(t[0],t[1]));S.solids=[...S.lamps.map(l=>C.rod(l[4],l[5],.1,-1,5)),...S.trees.map(t=>C.rod(t[0],t[1],.16,-1,3)),...S.solids.filter(o=>o.r===undefined)]}

W.ENDS.length=0;const wet0=W.wet;W.wet=(x,z)=>{const k=wet0(x,z);return k!==null?k:z<-88&&z>-446&&C.riverD(x,z)<6.35?WL:null};
// the river path used to go straight on to the falls. Now it's a long way
cut(LINK,([a,b])=>Math.abs(N[a][2]-N[b][2])>200);if(W.ADJ)for(const k in W.ADJ)if(Array.isArray(W.ADJ[k]))cut(W.ADJ[k],q=>{const m=Array.isArray(q)?q[0]:q;return N[m]&&Math.abs(N[k][2]-N[m][2])>200});
// people who leave the first streets go in at a real door a little way on: along the pavement, past the corner, and up to it
const ends=[],dist=(a,b)=>hyp(N[a][0]-N[b][0],N[a][1]-N[b][1],N[a][2]-N[b][2]),join=(a,b)=>{const d=dist(a,b);LINK.push([a,b]);W.ADJ[a].push([b,d]);W.ADJ[b].push([a,d])};
for(const[k,from,via,near]of[['wnEnd','wn7',[[-110.8,-5.6],[-117.2,-6.2]],[-127,-8]],['wsEnd','ws6',[[-110.8,5.6],[-113.6,6.2]],[-123,9]],['nEndE','n13',[[111.6,-5.7]],[116,-7]],['sEndE','s10',[[113.4,5.6],[126,5.8],[150,6],[172.9,6],[173,22],[173.1,35.4]],[182,36]]]){if(!N[k]||!N[from])continue;let m=1e9,best=null;
 for(const b of C.BLOCKS){if(b.bb[0]-near[0]>20||near[0]-b.bb[1]>20||b.bb[2]-near[1]>20||near[1]-b.bb[3]>20)continue;for(const l of b.lots){if(l.t==='y')continue;const P=C.lotPlan(l);if(!P.door||!(P.h>0))continue;const F=P.foot&&P.foot.length===l.c.length?P.foot:l.c,q=P.door.side||0,A=F[q],B_=F[(q+1)%F.length],a=(P.door.a||1)+(P.door.w||1)/2,L_=hyp(B_[0]-A[0],B_[1]-A[1]),ux=(B_[0]-A[0])/L_,uz=(B_[1]-A[1])/L_,at=d=>[A[0]+ux*a-uz*d,A[1]+uz*a+ux*d],d=hyp(at(.7)[0]-near[0],at(.7)[1]-near[1]);if(d<m){m=d;best=[at(.7),at(1.5)]}}}
 if(!best)continue;for(const o in W.ADJ)if(o!==k)cut(W.ADJ[o],q=>q[0]===k);W.ADJ[k]=[];cut(LINK,l=>l[0]===k||l[1]===k);N[k][0]=best[0][0];N[k][1]=C.kept(...best[0])?F0:C.height(...best[0]);N[k][2]=best[0][1];let last=from;[...via,best[1]].forEach((p,i)=>{const n='jn'+k+i;N[n]=[p[0],C.kept(p[0],p[1])?F0:C.height(p[0],p[1]),p[1]];W.ADJ[n]=[];join(last,n);last=n});join(last,k);ends.push(best[0]);for(const s in W.SPOTS)if(W.SPOTS[s][0]===k){W.SPOTS[s][1]=best[0][0];W.SPOTS[s][2]=best[0][1]}}
W.JOINS=ends;const g0=W.gone;W.gone=(x,z)=>{for(const e of ends)if(Math.hypot(x-e[0],z-e[1])<.9)return true;return x<-112||x>116&&z>-60?false:g0(x,z)};
})(typeof window!=='undefined'?window:globalThis);
