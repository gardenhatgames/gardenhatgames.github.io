// Downtown, the first of it: Ferry Avenue going up from under the arch, Tanner Street and Mint Street across it, the square at the top, two lanes that join them at the ends.
// Only the streets are here. The houses along them are in their own files, each on its own lots (see PLAN.md).
(function(root){'use strict';
if(typeof module!=='undefined')require('./kit.js');
const W=root.WORLD,{F0,BOX,LAMPS,OUT,N,KIT}=W,{B,deco,sign,signW,bench,tree,hedge,L,link,addN,spot,dk}=KIT;KIT.begin('dt');
let sd=5531;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,pick=a=>a[rnd()*a.length|0],rr=(a,b)=>a+rnd()*(b-a),NS={ns:1};
const cut=f=>{for(let i=BOX.length-1;i>=0;i--)if(f(BOX[i]))BOX.splice(i,1)},iron=0x34423f,cream=0xf3e6cd,RD=0x565a62,PV=0xc6bdae,KB=0xe0d8c8;
/* ---------- make room: a way out of the arch on its north side, and the flat shapes that stood here ---------- */
cut(b=>b.x0===-46&&b.x1===-28&&b.z0===-22&&b.z1===-7&&b.y1<6);cut(b=>b.x0===-46&&b.x1===-31&&b.z1<-6.9&&b.z0>-7.1&&b.y0<1);cut(b=>b.soft&&b.ns&&b.z0<-6.9&&b.z1>-7&&b.x0>-42&&b.x1<-32&&b.y0<3&&b.y0>.5);
cut(b=>b.far&&b.y1>2&&b.x0>-92&&b.x1<30&&b.z1<-27&&b.z0>-126);
const AX=-37,G={ground:1,cell:2.6},R0=0;
B(-46,-.5,-22,-41.5,5.1,-7,0xb3957a,{cell:3});B(-32.5,-.5,-22,-28,5.1,-7,0xb3957a,{cell:3});for(const[a,b]of[[-46,-41.5],[-32.5,-31]])deco(a,F0,-7,b,5.1,-6.96,0xa08a76);for(const x of[-41.7,-32.5])deco(x,F0,-7.02,x+.2,4.4,-6.9,cream);deco(-41.7,4.2,-7.02,-32.3,4.5,-6.9,cream);for(const x of[-41.7,-32.5])deco(x,F0,-22.1,x+.2,4.4,-21.98,cream);deco(-41.7,4.2,-22.1,-32.3,4.5,-21.98,cream);
/* ---------- the ground ---------- */
const road=(x0,x1,z0,z1)=>B(x0,-1,z0,x1,R0,z1,RD,G),walk=(x0,x1,z0,z1,c=PV)=>B(x0,-1,z0,x1,F0,z1,c,G);
road(-40,-34,-88,-4);walk(-41.5,-40,-22,-7);walk(-34,-32.5,-22,-7);walk(-43,-40,-46,-22);walk(-34,-31,-46,-22);walk(-43,-40,-76,-54);walk(-34,-31,-76,-54);
for(const[z0,z1]of[[-54,-46],[-84,-76]]){road(-75,-40,z0+2,z1-2);road(-34,22,z0+2,z1-2);for(const[a,b]of[[-75,-40],[-34,22]]){walk(a,b,z0,z0+2);walk(a,b,z1-2,z1)}}
for(const[x0,x1]of[[-80,-75],[22,27]])B(x0,-1,-84,x1,F0,-46,0xb0a28e,G); // the lanes at the ends: no kerb, old setts
// the square
walk(-50,-24,-108,-88,0xcdbfa6);walk(-50,-40,-88,-84,0xcdbfa6);walk(-34,-24,-88,-84,0xcdbfa6);road(-40,-34,-96,-88);
// kerbs, seams, tar
const kerbX=(x0,x1,z,s)=>deco(x0,F0-.03,Math.min(z,z+s*.2),x1,F0+.012,Math.max(z,z+s*.2),KB,{cell:4}),kerbZ=(z0,z1,x,s)=>deco(Math.min(x,x+s*.2),F0-.03,z0,Math.max(x,x+s*.2),F0+.012,z1,KB,{cell:4});
for(const[z0,z1]of[[-46,-7],[-76,-54],[-96,-84]]){kerbZ(z0,z1,-40,-1);kerbZ(z0,z1,-34,1)}for(const[z0,z1]of[[-54,-46],[-84,-76]])for(const[a,b]of[[-75,-40],[-34,22]]){kerbX(a,b,z0+2,-1);kerbX(a,b,z1-2,1)}
for(let z=-107;z<-23;z+=1.9)for(const[a,b]of z<-88?[[-49.6,-40.3],[-33.7,-24.4]]:(z>-54.2&&z<-46||z>-84&&z<-76)?[]:[[-43,-40.3],[-33.7,-31]])deco(a,F0,z,b,F0+.006,z+.03,0xb3a999,NS);
for(const zz of[-54,-48,-84,-78])for(const[a,b]of[[-74,-43.5],[-30.5,21]])for(let x=a;x<b;x+=2.1)deco(x,F0,zz+.1,x+.03,F0+.006,zz+1.75,0xb3a999,NS);
for(let i=0;i<26;i++){const v=i%2,x=v?pick([-38.9,-35.1])+rr(-.5,.3):rr(-72,18),z=v?rr(-86,-10):pick([-50,-80])+rr(-1.4,1);if(!v&&x>-41&&x<-33)continue;deco(x,R0,z,x+rr(.5,1.7),R0+.005,z+rr(.3,1.1),pick([0x4b4f57,0x62666e,0x50545c]),NS)}
for(const[z0,z1]of[[-84,-46]])for(const[x0,x1]of[[-80,-75],[22,27]])for(let i=0;i<34;i++){const x=rr(x0+.1,x1-.7),z=rr(z0,z1-.6);deco(x,F0,z,x+rr(.3,.6),F0+.007,z+rr(.2,.4),pick([0x9f917e,0xbdb09c,0xa89a86]),NS)}
// where you go over: stripes on the avenue
const zebra=(z)=>{for(let i=0;i<6;i++)deco(-39.8+i,R0,z-1,-39.3+i,R0+.006,z+1,0xe9e4d6,NS)};zebra(-26);zebra(-47);zebra(-53);zebra(-77);zebra(-83);
for(const zz of[-50,-80])for(const x of[-41.5,-32.5])for(let i=0;i<4;i++)deco(x-1,R0,zz-1.75+i,x+1,R0+.006,zz-1.3+i,0xe9e4d6,NS);
/* ---------- the streetcar's track and wire ---------- */
for(const s of[-.72,.72])deco(AX+s-.04,R0,-95.6,AX+s+.04,R0+.014,-8,0x9aa3a6,{cell:12});deco(AX-1,R0,-95.6,AX+1,R0+.004,-4.4,0x4e5159,{cell:4});deco(AX-.02,5,-95.6,AX+.02,5.03,-22,0x2b2f33,{cell:20});
for(const z of[-24,-44.6,-64.5,-86,-96]){for(const x of[-40.5,-33.5]){B(x-.07,F0,z-.07,x+.07,5.3,z+.07,iron,{nocam:1});B(x-.13,F0,z-.13,x+.13,F0+.5,z+.13,iron,{nocam:1})}deco(-40.5,5.02,z-.015,-33.5,5.05,z+.015,0x2b2f33,NS)}
W.TRAMS=[{x:AX,a:-30,stops:[-92,-68,-30],dwell:12,max:3.6}];
/* ---------- lamps, trees, boxes for letters, things that stand about ---------- */
const lampp=(x,z,dx=0,dz=0)=>{deco(x-.05,F0,z-.05,x+.05,F0+3.5,z+.05,iron);B(x-.1,F0,z-.1,x+.1,F0+.7,z+.1,iron,{nocam:1});for(const s of[-1,1]){deco(x+Math.min(0,s*.42)*(dx?1:0)-.03,F0+3.3,z+Math.min(0,s*.42)*(dz?1:0)-.03,x+Math.max(0,s*.42)*(dx?1:0)+.03,F0+3.36,z+Math.max(0,s*.42)*(dz?1:0)+.03,iron,NS);const lx=x+(dx?s*.42:0),lz=z+(dz?s*.42:0);deco(lx-.13,F0+2.92,lz-.13,lx+.13,F0+3.3,lz+.13,0xf5dfa6,{glow:0xffd27a,gk:2.8})}LAMPS.push({x,y:F0+3,z,c:0xffc06a,p:1.35,r:9})};
for(const z of[-31,-40,-60,-70])for(const x of[-40.6,-33.4])lampp(x,z,0,1);for(const x of[-66,-52,-22,-8,6,19])for(const z of[-52.5,-77.5])lampp(x,z,1,0);for(const x of[-58,-46.5,-15,0,13])for(const z of[-47.5,-82.5])lampp(x,z,1,0);for(const x of[-79.5,26.5])lampp(x,-65,0,1);
for(const[x,z]of[[-46,-100],[-28,-100],[-46,-88.5],[-28,-88.5]])lampp(x,z,1,0);for(const z of[-10.5,-18.5])for(const x of[-41.42,-32.7]){deco(x,2.7,z-.1,x+.12,3,z+.1,0xf5dfa6,{glow:0xffd27a,gk:2.4});LAMPS.push({x:x+(x<-37?.6:-.5),y:2.7,z,c:0xffb45a,p:1,r:6.5})}
const grate=(x,z)=>deco(x-.6,F0,z-.6,x+.6,F0+.012,z+.6,0x6b5a48,NS);for(const[x,z,s]of[[-41,-36,.82],[-33,-36,.86],[-41.2,-62,.8],[-32.8,-67,.84]]){grate(x,z);tree(x,z,s,F0-.01,.5)}
for(const[x,z,s]of[[-46.4,-104,1.15],[-27.6,-104.4,1.1],[-46.8,-94,1],[-27.2,-93.6,1.06]]){B(x-1,F0,z-1,x+1,F0+.42,z+1,0xb9ae9c,{nocam:1});deco(x-.85,F0+.42,z-.85,x+.85,F0+.44,z+.85,0x5f4a36);tree(x,z,s,F0+.4,.3)}
bench(-43.8,-104,F0,2,0xa9714a,{},'dtb1');bench(-43.8,-94,F0,2,0xa9714a,{},'dtb2');bench(-30.2,-104.4,F0,0,0xa9714a,{},'dtb3');bench(-30.2,-93.6,F0,0,0xa9714a,{},'dtb4');
// the end of the line: a shelter, two buffers, a clock on a post that is a little ahead of all the others
for(const x of[-38,-36.4])B(x,R0,-96.2,x+.4,.9,-95.8,0xc9503f,{nocam:1});deco(-38.2,.62,-96.1,-35.8,.8,-95.9,0xe9e4d6);
{const x=-33.2,z=-91.4;for(const[a,b]of[[0,0],[0,2.9],[1.5,0],[1.5,2.9]])B(x+a,F0,z+b,x+a+.09,F0+2.4,z+b+.09,0x3f5a52,{nocam:1});deco(x-.35,F0+2.4,z-.25,x+1.9,F0+2.52,z+3.25,0x3f5a52);deco(x+1.5,F0+.5,z+.09,x+1.55,F0+2.1,z+2.9,0xbfd2d6);bench(x+1.12,z+1.5,F0,2,0x9a7048,{},'dtst');L(x+1,F0,z+1.4,['FERRY AVENUE LINE. "Post office, Mint, Tanner, the Arch." After that there\'s a fifth name, painted out, and you can read it anyway: "Ferry."','Somebody has written the times down the side in biro, and somebody else has written "ha."'],1.6)}
{const x=-37,z=-103;B(x-.9,F0,z-.9,x+.9,F0+.35,z+.9,0xb9ae9c,{nocam:1});B(x-.14,F0+.35,z-.14,x+.14,F0+4.1,z+.14,iron,{nocam:1});deco(x-.5,F0+4.1,z-.5,x+.5,F0+5.1,z+.5,iron,{cell:1.4});for(const[a,b,c,d]of[[-.42,.42,.5,.53],[-.42,.42,-.53,-.5]])deco(x+a,F0+4.18,z+c,x+b,F0+5.02,z+d,0xf6efda,{glow:0xffe2a8,gk:1.6});for(const[a,b,c,d]of[[.5,.53,-.42,.42],[-.53,-.5,-.42,.42]])deco(x+a,F0+4.18,z+c,x+b,F0+5.02,z+d,0xf6efda,{glow:0xffe2a8,gk:1.6});W.DTCLOCK=[x,F0+4.6,z];L(x,F0,z+1.2,['The clock in the square. It\'s three minutes ahead of everybody else\'s, and people set theirs by it.','"PRESENTED TO THE CITY BY ITS TAILORS."'],1.7);for(const s of[[-1.5,0],[1.5,0]])0}
{const box=(x,z,f)=>{const c=0xa33b2e;B(x-.26,F0,z-.24,x+.26,F0+1.15,z+.24,c,{nocam:1});deco(x-.28,F0+1.15,z-.26,x+.28,F0+1.27,z+.26,dk(c,.85));const s=f==='n'?-1:1;deco(x-.17,F0+.95,z+s*.24-.01,x+.17,F0+1,z+s*.24+.01,0x2b2a31,NS)};box(-42.5,-56.6,'s');box(-31.6,-86.5,'s');for(const[x,z]of[[-33.5,-73],[-40.6,-33.4],[-60,-52.4],[8,-82.4]]){B(x-.12,F0,z-.12,x+.12,F0+.6,z+.12,0xe0b04a,{nocam:1});deco(x-.2,F0+.36,z-.06,x+.2,F0+.48,z+.06,0xe0b04a,NS);deco(x-.09,F0+.6,z-.09,x+.09,F0+.72,z+.09,0xc9503f,NS)}for(const[x,z]of[[-33.4,-57.6],[-41,-72.6],[-68,-47.6],[15,-52.4],[-30.6,-100]])B(x-.22,F0,z-.22,x+.22,F0+.85,z+.22,0x4f5a55,{nocam:1})}
// street names, on posts at the corners
{const nm=(x,z,A,C)=>{B(x-.04,F0,z-.04,x+.04,F0+2.7,z+.04,iron,{nocam:1});const s=.05,p=(t,y,ax)=>{const w=signW(t,s)/2+.08;if(ax==='x'){deco(x-w,y,z-.02,x+w,y+.36,z+.02,0x2f5a4a,NS);sign(t,x-w+.08,y+.06,z+.021,s,0xf6efda,1,NS);sign(t,x+w-.08,y+.06,z-.021,s,0xf6efda,-1,NS)}};p(A,F0+2.32,'x');p(C,F0+1.92,'x')};nm(-42.6,-46.4,'TANNER ST','FERRY AV');nm(-31.4,-54.4-.0,'TANNER ST','FERRY AV');nm(-42.6,-76.4,'MINT ST','FERRY AV');nm(-31.4,-84.4,'MINT ST','POST OFFICE SQ')}
// what's parked. Nobody has moved the green one in a while
const car=(x,z,c,kind,along='x',flat)=>{const l=kind==='van'?2.35:2,w=.85,h=kind==='van'?2:1.3,q=(a,b,p,r,y0,y1,col,o={})=>{const s=o.s;delete o.s;(s?B:deco)(...(along==='x'?[x+a,y0,z+p,x+b,y1,z+r]:[x+p,y0,z+a,x+r,y1,z+b]),col,o)};
 q(-l,l,-w,w,.28,.82,c,{s:1,nocam:1,cell:1.4});if(kind==='van'){q(-l,l-1.1,-w,w,.82,h,c,{s:1,nocam:1,cell:1.4});q(l-1.1,l-.75,-w+.06,w-.06,.82,1.5,0x8fb0ba,{s:1,nocam:1})}else{q(-l+.5,l-1.15,-w+.08,w-.08,.82,h,0x8fb0ba,{s:1,nocam:1});q(-l+.62,l-1.35,-w+.05,w-.05,h-.02,h+.05,c)}for(const a of[-l+.75,l-.75])for(const s of[-1,1])q(a-.32,a+.32,s>0?w-.12:-w-.03,s>0?w+.03:-w+.12,flat&&a<0?0:.0,.62,0x24262b,NS);q(l,l+.03,-w+.1,-w+.35,.5,.66,0xf6efda,NS);q(l,l+.03,w-.35,w-.1,.5,.66,0xf6efda,NS);q(-l-.03,-l,-w+.1,w-.1,.5,.62,0x8c2f2f,NS)};
car(-62,-51.1,0x5f7f93,'car');car(-55,-48.95,0xe6dcc6,'van');car(-20,-51.1,0xb5633f,'car');car(-9.6,-51.1,0x7f9a72,'car');car(4,-48.95,0xd9b45f,'car');car(12.6,-51.1,0x9fc0b4,'van');car(-66,-78.95,0x8a6f9a,'car');car(-50.4,-81.1,0xc9604a,'car');car(-18,-78.95,0xe6dcc6,'van');car(-6,-81.1,0x4f6f66,'car','x',1);car(10,-78.95,0x6a8fb0,'car');
L(-6,F0,-83.2,['A green car with a flat tire and leaves along the wipers. There\'s a note under one: "Is this yours? It\'s not mine."','A second note, under the first: "It\'s Teddy\'s. He knows."'],1.6);
/* ---------- the walls the lanes run along, at the two ends ---------- */
B(-80.35,-.5,-84.2,-80,3.4,-45.8,0xa8735a,{cell:2.6});deco(-80.45,3.4,-84.2,-79.9,3.55,-45.8,cream,{cell:4});B(27,-.5,-84.2,27.35,3,-45.8,0xb9a58c,{cell:2.6});deco(26.9,3,-84.2,27.45,3.15,-45.8,cream,{cell:4});
for(const z of[-79,-71,-58,-50])tree(28.9,z,1.1,F0,1);{const z0=-62.4,z1=-58.6;deco(-80.02,F0,z0,-79.94,F0+3,z1,0x4f5a55);for(let i=0;i<9;i++)deco(-79.95,F0+.1,z0+.2+i*.42,-79.92,F0+2.9,z0+.24+i*.42,0x3f4845,NS);L(-79.6,F0,-60.5,['A big iron gate, and through the gap in the middle a yard, a heap of coke, and a dog asleep on a sack. "TANNER YARD. RING FOR ABE."','There isn\'t a bell. There\'s a hole where a bell was.'],1.8)}
L(26.6,F0,-65,['Over the wall there are fig trees, and somebody practising a scale on something with a reed.','They\'ve chalked a goal on it. The crossbar\'s a bit low.'],1.7);
/* ---------- points along the pavements. KIT.nearest(x,z) finds one ---------- */
const P={};const pt=(k,x,z)=>{addN('dt'+k,[x,F0,z]);P[k]=1},ln=s=>s.split(' ').forEach(l=>{const[a,b]=l.split('-');link('dt'+a,'dt'+b)}),row=ks=>{for(let i=1;i<ks.length;i++)link('dt'+ks[i-1],'dt'+ks[i])};
const AZ=[-9.4,-20,-26,-34,-47.1,-52.9,-65,-77.1,-82.9];AZ.forEach((z,i)=>{pt('w'+i,z>-22?-40.75:-41.7,z);pt('e'+i,z>-22?-33.25:-32.3,z)});row(AZ.map((_,i)=>'w'+i));row(AZ.map((_,i)=>'e'+i));ln('w2-e2 w4-e4 w5-e5 w7-e7 w8-e8');link('dtw0','nEndW');link('dte0','nEndW');
for(const[n,z]of[['s',-47.1],['t',-52.9],['m',-77.1],['n',-82.9]]){const A=[-73,-66,-59,-52,-45.4],E=[-28.6,-22,-15,-8,-1,6,13,20];A.forEach((x,i)=>pt(n+'a'+i,x,z));E.forEach((x,i)=>pt(n+'b'+i,x,z));row(A.map((_,i)=>n+'a'+i));row(E.map((_,i)=>n+'b'+i))}
ln('sa4-w4 ta4-w5 sb0-e4 tb0-e5 ma4-w7 na4-w8 mb0-e7 nb0-e8 sa2-ta2 sb4-tb4 ma2-na2 mb4-nb4');
for(const[k,x]of[['lw',-77.5],['le',24.5]]){[-47.1,-52.9,-59,-71,-77.1,-82.9].forEach((z,i)=>pt(k+i,x,z));row([0,1,2,3,4,5].map(i=>k+i))}ln('lw0-sa0 lw1-ta0 lw4-ma0 lw5-na0 le0-sb7 le1-tb7 le4-mb7 le5-nb7');
[[-42,-91],[-42,-99],[-42,-106.4],[-37,-106.4],[-32,-106.4],[-31.6,-98.6],[-31.2,-88.4],[-48.6,-88],[-48.6,-99],[-25.4,-88],[-25.4,-99]].forEach(([x,z],i)=>pt('q'+i,x,z));ln('w8-q0 q0-q1 q1-q2 q2-q3 q3-q4 q4-q5 q5-q6 q6-e8 q0-q7 q7-q8 q8-q1 q6-q9 q9-q10 q10-q5');
W.WIDE=W.WIDE||new Set();for(const k in P)if(!/^[we][01]$/.test(k))W.WIDE.add('dt'+k);
KIT.nearest=(x,z,re=/^dt/)=>{let m=1e9,b=null;for(const k in N)if(re.test(k)&&Math.abs(N[k][1]-F0)<.3){const d=Math.hypot(N[k][0]-x,N[k][2]-z);if(d<m){m=d;b=k}}return b};
OUT.unshift({id:'dtsq',say:'in the square by the post office',x0:-50,x1:-24,z0:-108,z1:-84,y0:-1,y1:6},{id:'dtav',say:'on Ferry Avenue',x0:-43.2,x1:-30.8,z0:-84,z1:-7.2,y0:-1,y1:6},{id:'dttan',say:'on Tanner Street',x0:-80,x1:27,z0:-54.2,z1:-45.8,y0:-1,y1:6},{id:'dtmint',say:'on Mint Street',x0:-80,x1:27,z0:-84.2,z1:-75.8,y0:-1,y1:6},{id:'dtlane',say:'in the lane by the wall',x0:-80,x1:-75,z0:-76,z1:-54,y0:-1,y1:6},{id:'dtlane2',say:'in the lane by the fig trees',x0:22,x1:27,z0:-76,z1:-54,y0:-1,y1:6});
/* ---------- the streetcar itself, and the hands of the clock ---------- */
W.LIVE.push(K=>{const{node,part,tb,lerp}=K,m=K.mat(true),M=[],c=0x2f6f5a,cr=0xf1e6cb,wd=0x9a6a42,dkk=0x2b2f33;
 const mk=()=>{const R=node(K.scene),wh=[];R.add(part(m,G=>{const b=(x0,x1,y0,y1,z0,z1,col,g)=>tb(G,y0,y1,(x1-x0)/2,(z1-z0)/2,(x1-x0)/2,(z1-z0)/2,col,{x:(x0+x1)/2,z:(z0+z1)/2,glow:g});
  b(-1.1,1.1,.22,.4,-3.9,3.9,dkk);b(-1.02,1.02,.4,.42,-3.8,3.8,wd);b(-.8,.8,.08,.24,-2.6,2.6,0x23262a);b(-1.18,1.18,2.75,2.95,-4.05,4.05,cr);b(-.75,.75,2.95,3.15,-3.2,3.2,c);
  for(const s of[-1,1]){const z=s*3.84;b(-1.1,1.1,.4,1.35,z-.06,z+.06,c);b(-1.1,1.1,1.35,1.42,z-.07,z+.07,cr);for(const x of[-1.06,-.36,.36,1.06])b(x-.04,x+.04,1.4,2.75,z-.05,z+.05,cr);b(-.5,.5,2.4,2.72,z+s*.05,z+s*.1,dkk);b(-.42,.42,2.46,2.66,z+s*.1,z+s*.12,0xf6e2a8,0xffd890);b(-.16,.16,.85,1.12,z+s*.06,z+s*.16,0xf6efda,0xffe9b8);
   for(const q of[-1,1]){const x=q*1.06;b(x-.04,x+.04,.4,1.2,Math.min(s*.1,s*1.75),Math.max(s*.1,s*1.75),c);b(x-.05,x+.05,1.2,1.26,Math.min(s*.1,s*1.75),Math.max(s*.1,s*1.75),cr);for(const zz of[.1,1.72,3.74])b(x-.04,x+.04,.4,2.75,s*zz-.04,s*zz+.04,cr);const a=Math.min(s*.15,s*1.7),d=Math.max(s*.15,s*1.7);b(q<0?-1:.62,q<0?-.62:1,.76,.82,a,d,wd);b(q<0?-1.0:.94,q<0?-.94:1.0,.82,1.2,a,d,wd);b(q<0?-.95:.67,q<0?-.67:.95,.42,.76,a+.1,a+.18,dkk);b(q<0?-.95:.67,q<0?-.67:.95,.42,.76,d-.18,d-.1,dkk);b(q*.55-.012,q*.55+.012,2.2,2.75,s*.9-.012,s*.9+.012,dkk);b(q*.55-.02,q*.55+.02,2.1,2.2,s*.9-.07,s*.9+.07,0xe8dcc0)}}
  for(const z of[-2,0,2])b(-.1,.1,2.66,2.75,z-.1,z+.1,0xfff0cc,0xffe0a0);b(-.03,.03,3.15,3.3,-.6,.6,dkk)}));
  const pole=node(R,0,3.25,0);pole.add(part(m,G=>tb(G,0,2.35,.025,.025,.02,.02,dkk)));for(const s of[-1,1])for(const z of[-1.5,1.5]){const w=node(R,s*.74,.27,z);w.add(part(m,G=>{tb(G,-.25,.25,.05,.25,.05,.25,0x1f2124);tb(G,-.05,.05,.07,.05,.07,.05,0x9aa3a6)}));wh.push(w)}return{R,wh,pole,y:0}};
 const hand=node(K.scene,...W.DTCLOCK),mm=K.mat(true),H=[];for(const f of[0,Math.PI]){const F=node(hand);F.rotation.y=f;const h=node(F,0,0,.56),n=node(F,0,0,.57);h.add(part(mm,G=>tb(G,0,.22,.03,.006,.02,.006,0x2b2a31)));n.add(part(mm,G=>tb(G,0,.36,.02,.006,.012,.006,0x2b2a31)));H.push([h,n])}K.litBy(mm,W.DTCLOCK[0],F0,W.DTCLOCK[2]);
 return(w,t,dt)=>{hand.visible=K.near(w,-37,-103,60);if(hand.visible){const u=w.hour+.05;for(const[h,n]of H){h.rotation.z=-u/12*Math.PI*2;n.rotation.z=-u*Math.PI*2}}
  w.trams.forEach((a,i)=>{const T=M[i]||(M[i]=mk());T.R.visible=K.near(w,a.x,a.z,110);if(!T.R.visible)return;T.R.position.set(a.x,a.v>.1?Math.sin(t*9)*.006:0,a.z);T.R.rotation.z=Math.sin(t*2.1)*.004*a.v;for(const q of T.wh)q.rotation.x=a.roll*a.dir*4;T.y=lerp(T.y,a.dir>0?-1:1,Math.min(1,dt*2));T.pole.rotation.x=T.y*.82;K.litBy(m,a.x,.2,a.z)})}});
(W.GO=W.GO||[]).push(['Downtown',-41.8,-31,-1.5]);
KIT.end();
if(typeof module!=='undefined')module.exports=W;})(typeof window!=='undefined'?window:globalThis);
