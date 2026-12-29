// The Palms: one apartment building in the middle of the first street. Four floors, nine homes, a stairwell you can look up through,
// and a roof. Every door opens. Built from the same pieces as world.js. Everything stands between x 16 and 28, z -27 and -7.
(function(root){
'use strict';
const W=root.WORLD||require('./hills.js'),{F0,BOX,LAMPS,ROOMS,OUT,N,LINK,SPOTS,GLASS,KIT}=W;
const {B,deco,IN,put,wall,slab,lamp,sign,signW,hang,shelf,pot,table,chair,seat,bench,rail,tree,bike,L,wire,three,ST,RUN,easy,GR}=KIT;
let sd=41;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,pick=a=>a[rnd()*a.length|0],rr=(a,b)=>a+rnd()*(b-a);   // its own dice, so nothing else in the city moves
const Y=n=>F0+3.5*n,n0=BOX.length,F4=Y(4),stop=(x0,x1,z0,z1,y0,y1)=>B(x0,y0,z0,x1,y1,z1,0,{hide:1,nocam:1});
const pink={c:0xe3b3a4},cream=0xf6ead6,teal=0x2f6f73,hallC={c:0xeadfc6,in:1,dado:0x7fa59c};
const U={ // what each home is painted
 '1A':{n:0,in:{c:0xe9d9b4,in:1,dado:0x7a8f7a},floor:0x9a7a58,door:0x7a4a3a},'1B':{n:0,in:{c:0xeceae2,in:1},floor:0xb5936b,door:0x7a4a3a},'1C':{n:0,back:1,in:{c:0xd3dadb,in:1},floor:0x8a7a68,door:0x7a4a3a},
 '2A':{n:1,in:{c:0xf0d3a0,in:1},floor:0xa9714a,door:0x3f6f93},'2B':{n:1,back:1,in:{c:0xcfe3d4,in:1,dado:0x8fbfa8},floor:0xc29a68,door:0x4f8f6b},
 '3A':{n:2,in:{c:0xcdbfd0,in:1},floor:0x8f7a66,door:0x8c3b45},'3B':{n:2,back:1,in:{c:0xe6cfae,in:1},floor:0x7d5638,door:0x5a4a6b},
 '4A':{n:3,in:{c:0xd3e6e6,in:1},floor:0xc7a676,door:0xe0a13a},'4B':{n:3,back:1,in:{c:0xe0d6c8,in:1},floor:0x9a7350,door:0x35506b}};
const WINS=()=>[{a:17.2,b:19.3,lo:.8,hi:2.6,win:1},{a:20.9,b:23.1,lo:.8,hi:2.6,win:1},{a:24.8,b:26.9,lo:.8,hi:2.6,win:1}];

/* ================= the shell ================= */
B(16,-1,-27,28,F0,-7,0x9a7b5c);
for(const id in U){const u=U[id],y=Y(u.n),t=y+3.5,I=u.in;if(id==='1A'||id==='1B')continue;
 if(u.back){wall('x',16,28,-27,-26.75,y,t,WINS(),pink,I);wall('x',16.25,27.75,-18.9,-18.7,y,t,[{a:25.2,b:26.6,hi:2.35,door:u.door,name:id,swing:-1}],I,hallC);for(const[a,b,p,q]of[[16,16.25,pink,I],[27.75,28,I,pink]])wall('z',-26.75,-18.8,a,b,y,t,[],p,q)}
 else{wall('x',16,28,-7.25,-7,y,t,WINS(),I,pink);wall('x',16.25,27.75,-14.1,-13.9,y,t,[{a:17.2,b:18.6,hi:2.35,door:u.door,name:id,swing:1}],hallC,I);for(const[a,b,p,q]of[[16,16.25,pink,I],[27.75,28,I,pink]])wall('z',-14,-7.25,a,b,y,t,[],p,q)}
 const z0=u.back?-26.75:-13.9,z1=u.back?-18.9:-7.25;if(u.n)slab([[16.25,27.75,z0,z1]],y-.13,y,u.floor,IN);else slab([[16.25,27.75,z0,z1]],y-.02,y+.005,u.floor,IN);
 for(let i=1;i<20;i++)deco(16.25+i*.575,y,z0,16.275+i*.575,y+.005,z1,0x6b4a34,{in:1,ns:1});slab([[16.25,27.75,z0,z1]],t-.27,t-.13,0xf6efdf,IN)}
// the ground floor front: two small homes, with the way in between them
{const y=F0,t=Y(1),a=U['1A'].in,b=U['1B'].in;
 wall('x',16,20.8,-7.25,-7,y,t,[{a:17.3,b:19.7,lo:.8,hi:2.6,win:1}],a,pink);wall('x',20.8,23.2,-7.25,-7,y,t,[{a:21.25,b:22.75,hi:2.45,door:teal,name:'The Palms',swing:-1,glass:1}],hallC,pink);wall('x',23.2,28,-7.25,-7,y,t,[{a:24.3,b:26.7,lo:.8,hi:2.6,win:1}],b,pink);
 wall('z',-14,-7.25,20.7,20.9,y,t,[{a:-12,b:-10.7,hi:2.3,door:U['1A'].door,name:'1A',swing:-1}],a,hallC);wall('z',-14,-7.25,23.1,23.3,y,t,[{a:-12,b:-10.7,hi:2.3,door:U['1B'].door,name:'1B',swing:1}],hallC,b);
 wall('z',-14,-7.25,16,16.25,y,t,[],pink,a);wall('z',-14,-7.25,27.75,28,y,t,[],b,pink);
 wall('x',16.25,20.7,-14.1,-13.9,y,t,[],hallC,a);wall('x',23.3,27.75,-14.1,-13.9,y,t,[],hallC,b);wall('x',20.7,23.3,-14.1,-13.9,y,t,[{a:20.95,b:23.05,hi:2.75}],hallC,hallC);
 slab([[16.25,20.7,-13.9,-7.25]],y-.02,y+.005,U['1A'].floor,IN);slab([[23.3,27.75,-13.9,-7.25]],y-.02,y+.005,U['1B'].floor,IN);slab([[20.9,23.1,-14.1,-7.25],[16.25,27.75,-18.7,-14.1]],y-.02,y+.005,0xc9c3b0,IN);
 for(let i=0;i<13;i++)for(let j=0;j<5;j++)if((i+j)%2){deco(16.25+i*.885,y,-18.7+j*.92,16.25+(i+1)*.885,y+.008,-18.7+(j+1)*.92,0x6f8f86,{in:1,ns:1})}for(let j=0;j<8;j++)for(let i=0;i<3;i++)if((i+j)%2)deco(20.9+i*.733,y,-14+j*.84,20.9+(i+1)*.733,y+.008,-14+(j+1)*.84,0x6f8f86,{in:1,ns:1});
 slab([[16.25,20.7,-13.9,-7.25],[20.9,23.1,-13.9,-7.25],[23.3,27.75,-13.9,-7.25]],t-.27,t-.13,0xf6efdf,IN)}
// the stairwell: four flights one above another, with an open middle and a skylight
const HR=[[16.25,27.75,-15.85,-14.1],[16.25,19,-18.7,-15.85],[24.6,27.75,-18.7,-15.85]],iron=0x3f4f55;
for(let n=0;n<=4;n++){const y=Y(n);for(const[a,b,p,q]of[[16,16.25,pink,hallC],[27.75,28,hallC,pink]])wall('z',-18.8,-14,a,b,y,n===4?y+2.6:y+3.5,[],p,q);
 if(n){slab(HR,y-.27,y-.12,0xf6efdf,IN);slab(HR,y-.12,y,0xa9b3a6,IN);rail('x',19,24.6,-15.88,y,iron,IN);for(const x of[19.03,24.57])rail('z',-17.35,-15.88,x,y,iron,IN);if(n===4)rail('z',-18.65,-17.35,19.03,y,iron,IN)}
 if(n<4){for(let i=0;i<20;i++){const a=19+i*RUN,t=y+ST*(i+1);B(a,n?t-.36:y,-18.68,a+RUN+.02,t-.04,-17.35,0xe3d6bd,{in:1});B(a,t-.04,-18.68,a+RUN,t,-17.32,0x9a6b48,{in:1})}
  for(let i=0;i<20;i++){const a=19+(i+.5)*RUN,t=y+ST*(i+1);if(i%2)deco(a-.018,t,-17.36,a+.018,t+.88,-17.32,iron,IN);for(const k of[0,1])deco(a-RUN/2+k*RUN/2,t+.8+k*ST/2,-17.375,a+k*RUN/2,t+.92+k*ST/2,-17.305,0x8d5a3a,{in:1,ns:1})}for(let i=0;i<20;i+=4)stop(19+i*RUN,19+(i+4)*RUN,-17.36,-17.3,y+ST*i-.1,y+ST*(i+4)+.75)}
 lamp(21.8,y+2.7,-15,0xffe2b0,1,6.5);if(n<4){hang(20.4,-15,y+3.23,0xfff0cf,.3);lamp(26,y+2.6,-16.6,0xffe2b0,.7,5)}}
lamp(22,F0+2.7,-10.6,0xffe2b0,1,6);hang(22,-10.2,F0+3.23,0xfff0cf,.3);
// numbers by the doors, and what people leave outside them
for(const id in U){const u=U[id],y=Y(u.n);if(id==='1A'||id==='1B')continue;u.back?sign(id,24.4,y+1.55,-18.7,.066,0x4a4038,1,{in:1,glow:0}):sign(id,19.4,y+1.55,-14.1,.066,0x4a4038,-1,{in:1,glow:0})}
const mat=(x,z,y,c,w=.9,d=.5)=>deco(x-w/2,y,z-d/2,x+w/2,y+.02,z+d/2,c,IN),shoes=(x,z,y,c)=>{for(const s of[0,.13])deco(x+s,y,z,x+s+.1,y+.09,z+.25,c,{in:1,ns:1})};
mat(25.9,-18.35,F0,0x6b6b6b);mat(17.9,-14.45,Y(1),0xb5523f);mat(25.9,-18.35,Y(1),0x4f8f6b);mat(17.9,-14.45,Y(2),0x5a5a66);mat(25.9,-18.35,Y(2),0x7a5a8a);mat(17.9,-14.45,Y(3),0xc79a5e);mat(25.9,-18.35,Y(3),0x3f4f5a);
[[26.85,0x3f4a5a],[27.17,0xc9503f],[27.47,0xf1dfb4]].forEach(([x,c])=>shoes(x,-18.6,Y(1),c));shoes(26.9,-18.25,Y(1),0x6b4a34);shoes(27.25,-18.22,Y(1),0x2a2a2a);shoes(18.75,-14.4,Y(3),0x4a6a8a);
deco(24.7,F0,-18.6,25,F0+.02,-18.3,0xf6f0e2,IN);
// letterboxes, a notice, and two palms on the wall that don't agree
for(let i=0;i<5;i++)for(let j=0;j<2;j++)if(i*2+j<9){deco(23.0,F0+.95+j*.34,-10.3+i*.36,23.1,F0+1.25+j*.34,-9.98+i*.36,[0xc9b48a,0xbda67c][(i+j)%2],IN);deco(22.98,F0+1.14+j*.34,-10.22+i*.36,23.01,F0+1.17+j*.34,-10.06+i*.36,0x3b3029,IN)}
deco(20.9,F0+1.15,-9.6,20.94,F0+2,-8.6,0x8d6a47,IN);[[-9.5,1.55,0xf6ecd6],[-9.1,1.25,0xe8b84a],[-8.95,1.6,0xc8dfe0]].forEach(([z,y,c])=>deco(20.92,F0+y,z,20.96,F0+y+.28,z+.3,c,IN));
{const x=16.25,y=F0;for(let i=0;i<9;i++)deco(x,y+.1+i*.24,-15.12+Math.sin(i*.4)*.03,x+.03,y+.36+i*.24,-14.98+Math.sin(i*.4)*.03,0xb08a5e,IN);for(let k=0;k<9;k++){const a=k/8*Math.PI;deco(x,y+2.3+Math.sin(a)*.3,-15.05+Math.cos(a)*.42-.13,x+.04,y+2.48+Math.sin(a)*.42,-15.05+Math.cos(a)*.42+.13,k%2?0x4f8a4a:0x6aa356,IN)}for(let k=0;k<4;k++)deco(x,y+2.0+k*.07,-15.24,x+.035,y+2.06+k*.07,-14.86,0x9a8a5a,IN);  // a fan palm
 for(let i=0;i<9;i++)deco(x,y+.1+i*.24,-17.5+i*i*.012,x+.03,y+.36+i*.24,-17.34+i*i*.012,0x9a7a5a,IN);for(const[s,d]of[[-1,1],[-1,.6],[1,1],[1,.6],[-1,.2],[1,.25]])for(let k=0;k<5;k++)deco(x,y+2.35+d*.32-k*k*.035*(1.2-d*.5),-16.55+s*(.1+k*.15),x+.04,y+2.43+d*.32-k*k*.03*(1.2-d*.5),-16.55+s*(.27+k*.15),k%2?0x3f7f5a:0x5a9a5f,IN);for(const s of[-.1,.04])deco(x,y+2.2,-16.55+s,x+.045,y+2.31,-16.45+s,0x7a5233,IN)}   // a coconut palm

/* ================= the outside ================= */
for(let n=1;n<=4;n++)deco(15.96,Y(n)-.16,-7.02,28.04,Y(n)+.04,-6.88,cream,{cell:3});deco(15.96,F4+.92,-7.3,28.04,F4+1.04,-6.9,cream,{cell:3});B(16,F4,-7.25,28,F4+.92,-7,pink.c,{cell:2.4});
B(20.5,F0+2.62,-7,23.5,F0+2.74,-5.9,teal,{nocam:1});for(const x of[20.6,23.34])deco(x,F0,-6.05,x+.07,F0+2.62,-5.98,teal);sign('THE PALMS',22-signW('THE PALMS',.1)/2,F0+2.8,-7,.1,0x2f6f73,1,{glow:0xffe2a8,gk:.9});LAMPS.push({x:22,y:F0+2.4,z:-6.4,c:0xffd08a,p:1.2,r:6});deco(21.85,F0+2.5,-6.55,22.15,F0+2.62,-6.25,0xf5dfa6,{glow:0xffd27a,gk:2.8});
pot(20.9,-6.6,F0,1.3);pot(23.1,-6.6,F0,1.3);
for(let n=1;n<=3;n++){const y=Y(n);deco(24.2,y-.06,-7,27.6,y,-6.05,0x4a4f55,{cell:3});for(const x of[24.22,27.54])deco(x,y+.86,-7,x+.04,y+.9,-6.05,0x4a4f55);for(const h of[.45,.86])deco(24.2,y+h,-6.09,27.6,y+h+.04,-6.05,0x4a4f55);for(let i=0;i<=8;i++)deco(24.2+i*.42,y,-6.08,24.23+i*.42,y+.88,-6.05,0x4a4f55,{ns:1});
 if(n<3)for(let i=0;i<13;i++)deco(24.6+i*.18,y+.2+i*.26,-6.5,24.86+i*.18,y+.23+i*.26,-6.15,0x4a4f55,{ns:1})}
for(let i=0;i<7;i++)deco(24.3,F0+2.3+i*.17,-6.45,24.6,F0+2.33+i*.17,-6.4,0x4a4f55,{ns:1});for(let k=0;k<3;k++)pot(26.6+k*.36,-6.4,Y(3),.75);pot(24.6,-6.5,Y(1),.8);
for(const n of[1,2,3])for(const x of[18.25,22,25.85]){if(n===2)continue;deco(x-1,Y(n)+.62,-7,x+1,Y(n)+.8,-6.8,n===1?0x3f6f93:0xb5633f);for(let k=0;k<7;k++)deco(x-.95+k*.28,Y(n)+.8,-6.98,x-.75+k*.28,Y(n)+.92+rr(0,.16),-6.82,pick([0x5b9a4c,0x6fae58,0xe0607a,0xe8b84a]),{ns:1})}
// a yard at the back, to look down on
B(16,-1,-36,28,F0-.02,-27,0x9fa67c,{cell:3,ground:1});B(16,F0-.02,-36.2,28,F0+2.2,-36,0xb5846a,{cell:3});B(28,F0-.02,-36.2,28.2,F0+2.2,-27,0xb5846a,{cell:3});B(15.8,F0-.02,-36.2,16,F0+2.2,-30,0xb5846a,{cell:3});tree(19,-32.6,1.5,F0,.8);tree(26.2,-33.6,1.1,F0,.6);for(const x of[21,26.6])deco(x,F0,-29.6,x+.08,F0+2,-29.5,0x7d5a3c);deco(21,F0+1.95,-29.56,26.6,F0+1.97,-29.54,0x4a4038);[[21.4,.9,0xf6f0e2],[22.5,.6,0xe0a9a0],[23.4,1,0x9cc3c9],[24.7,.5,0xe8b84a],[25.4,.8,0xf6f0e2]].forEach(([x,w,c])=>deco(x,F0+1,-29.57,x+w,F0+1.95,-29.53,c,{cloth:1}));

/* ================= the roof ================= */
for(const[a,b]of[[-14,-7],[-27,-18.8]]){B(16,F4-.13,a,28,F4,b,0xb9a994,{cell:2});}
for(const[z,A,Bb]of[[-14.1,hallC,{c:0xe9dcc3}],[-18.9,{c:0xe9dcc3},hallC]])wall('x',16,28,z,z+.2,F4,F4+2.6,[{a:25.2,b:26.6,hi:2.1,door:teal,name:'the roof of The Palms',swing:z<-15?-1:1}],A,Bb);
for(const[a,b,c,d]of[[16,18.6,-18.9,-13.9],[25,28,-18.9,-13.9],[18.6,25,-18.9,-18.2],[18.6,25,-15.2,-13.9]]){B(a,F4+2.6,c,b,F4+2.75,d,0xa8937f,{cell:3});}slab([[16.25,18.6,-18.7,-14.1],[25,27.75,-18.7,-14.1]],F4+2.45,F4+2.58,0xf6efdf,IN);
{const g={x0:18.6,x1:25,y0:F4+2.66,y1:F4+2.68,z0:-18.2,z1:-15.2};GLASS.push(Object.assign({flat:1},g));BOX.push(Object.assign({hide:1,nocam:1},g));for(let i=0;i<=4;i++)deco(18.6+i*1.6-.04,F4+2.6,-18.2,18.64+i*1.6,F4+2.72,-15.2,0xe9efe6);deco(18.6,F4+2.6,-16.74,25,F4+2.72,-16.66,0xe9efe6)}
for(const[a,b]of[[-14,-7.25],[-26.75,-18.8]])for(const x of[16,27.75]){B(x,F4,a,x+.25,F4+.92,b,pink.c,{cell:2.4});deco(x-.04,F4+.92,a,x+.29,F4+1.02,b,cream,{cell:3})}B(16,F4,-27,28,F4+.92,-26.75,pink.c,{cell:2.4});deco(15.96,F4+.92,-27.04,28.04,F4+1.02,-26.7,cream,{cell:3});
stop(15.8,16,-27,-7,F4,F4+6);stop(28,28.3,-27,23,13.9,20.5);stop(16,28,-27.2,-27,F4,F4+6);
// front: three chairs that don't match, a lemon tree in a tub
const seatC=(id,x,z,f,c)=>{chair(x,z,F4,f,c,{});seat(id,x,z,F4,f)};seatC('roofA',21.2,-9.5,1,0xc9503f);seatC('roofB',22.4,-9.7,1,0x3f7a8c);seatC('roofC',23.7,-9.4,1,0xe8b84a);seatC('roofD',25.3,-9.9,1,0x7a4a6b);B(22.55,F4,-8.55,23.05,F4+.42,-8.1,0xa97b4c,{nocam:1});deco(22.7,F4+.42,-8.4,22.82,F4+.52,-8.28,0xf6f0e2);
B(18,F4,-10.9,18.9,F4+.55,-10,0x7a5a45,{nocam:1});deco(18.06,F4+.55,-10.84,18.84,F4+.57,-10.06,0x4f3b2c);B(18.4,F4+.5,-10.5,18.5,F4+1.35,-10.4,0x7b5a40,{nocam:1});KIT.frond(18.45,-10.45,F4+1.1,1.25,22,[0x4f8a4a,0x5f9a4f,0x3f7a45]);for(const[x,y,z]of[[18.05,1.5,-10.1],[18.8,1.75,-10.2],[18.6,1.4,-9.98]])deco(x,F4+y,z,x+.11,F4+y+.13,z+.11,0xf4d23a);
for(const x of[17,24.6])deco(x,F4,-12.9,x+.07,F4+2,-12.83,0x7d5a3c);deco(17,F4+1.93,-12.88,24.6,F4+1.95,-12.86,0x4a4038);[[17.4,.8,0x35507a],[18.5,.8,0x35507a],[19.8,.7,0xf6f0e2],[21,.9,0xc9503f],[22.3,.6,0xf1dfb4],[23.3,.8,0xf6f0e2]].forEach(([x,w,c])=>deco(x,F4+1,-12.89,x+w,F4+1.93,-12.85,c,{cloth:1}));
deco(16.6,F4+2.4,-7.4,27.4,F4+2.42,-7.38,0x4a4038);for(let i=0;i<14;i++)deco(16.8+i*.8,F4+2.3,-7.44,16.9+i*.8,F4+2.4,-7.34,0xf5dfa6,{glow:0xffd27a,gk:2.6,ns:1});for(const x of[16.5,27.4])deco(x,F4,-7.42,x+.08,F4+2.45,-7.34,0x3f4d52);LAMPS.push({x:20,y:F4+2.2,z:-8.4,c:0xffc873,p:1,r:7},{x:25,y:F4+2.2,z:-8.4,c:0xffc873,p:1,r:7});
// back: a water tank on legs, and a telescope
for(const x of[17.4,19.6])for(const z of[-25.8,-23.7])B(x,F4,z,x+.16,F4+2.4,z+.16,0x5a4a3a,{nocam:1});B(17,F4+2.4,-26.2,20.1,F4+2.6,-23.2,0x5a4a3a,{cell:2});for(let i=0;i<10;i++){const a=i/10*Math.PI*2;deco(18.55+Math.cos(a)*1.05-.36,F4+2.6,-24.7+Math.sin(a)*1.05-.36,18.55+Math.cos(a)*1.05+.36,F4+4.7,-24.7+Math.sin(a)*1.05+.36,i%2?0x8a6a4c:0x7d5f44,{cell:2})}for(let k=0;k<4;k++)deco(18.55-1.4+k*.36,F4+4.7+k*.24,-24.7-1.4+k*.36,18.55+1.4-k*.36,F4+4.96+k*.24,-24.7+1.4-k*.36,0x4a4f55,{cell:2});
for(const[x,z]of[[-.26,.18],[.26,.18],[0,-.3]])for(let k=0;k<5;k++)deco(23.4+x*(1-k*.2)-.02,F4+k*.24,-23.6+z*(1-k*.2)-.02,23.4+x*(1-k*.2)+.02,F4+.26+k*.24,-23.6+z*(1-k*.2)+.02,0x3b3029);for(let k=0;k<7;k++)deco(23.32,F4+1.08+k*.11,-23.35-k*.13,23.48,F4+1.24+k*.11,-23.2-k*.13,0xe9efe6);B(23.1,F4,-23.9,23.7,F4+1.3,-23.3,0,{hide:1,nocam:1});B(24.6,F4,-24.3,25.1,F4+.42,-23.8,0xa97b4c,{nocam:1});seat('stool',24.85,-24.05,F4,2,.43);deco(24.4,F4,-23,24.75,F4+.04,-22.7,0xf6f0e2);

/* ================= furniture, by the piece ================= */
const sofa=(x0,x1,z0,z1,y,f,c)=>{B(x0,y,z0,x1,y+.42,z1,c,{in:1,nocam:1});const b=[[x0,z0,x0+.2,z1],[x0,z0,x1,z0+.2],[x1-.2,z0,x1,z1],[x0,z1-.2,x1,z1]][f];deco(b[0],y+.42,b[1],b[2],y+.9,b[3],c,IN);if(f%2)for(const x of[x0,x1-.16])deco(x,y+.42,z0,x+.16,y+.62,z1,c,IN);else for(const z of[z0,z1-.16])deco(x0,y+.42,z,x1,y+.62,z+.16,c,IN)};
const bed=(x0,x1,z0,z1,y,c,head='n',o={})=>{B(x0,y,z0,x1,y+(o.h||.4),z1,o.wood||0x7d5a3c,{in:1,nocam:1});const h=y+(o.h||.4);deco(x0+.04,h,z0+.04,x1-.04,h+.16,z1-.04,0xf6f0e2,IN);const p={n:[x0+.1,z0+.08,x1-.1,z0+.5],s:[x0+.1,z1-.5,x1-.1,z1-.08],w:[x0+.08,z0+.1,x0+.5,z1-.1],e:[x1-.5,z0+.1,x1-.08,z1-.1]}[head],q={n:[x0,z0+.6,x1,z1],s:[x0,z0,x1,z1-.6],w:[x0+.6,z0,x1,z1],e:[x0,z0,x1-.6,z1]}[head];deco(p[0],h+.16,p[1],p[2],h+.28,p[3],0xf1ece0,IN);deco(q[0],h+.12,q[1],q[2],h+.2,q[3],c,IN)};
const kitchen=(x0,x1,z0,z1,y,c,cold=1)=>{const s=z0<-20||z0<-13?1:-1;B(x0,y,z0,x1,y+.9,z1,c,IN);deco(x0-.02,y+.9,z0,x1+.02,y+.95,z1+(s>0?.03:0),0xe9e2d0,IN);deco(x0+.3,y+.95,z0+.1,x0+.95,y+.97,z1-.1,0x2f3336,IN);for(const i of[.42,.76])deco(x0+i-.1,y+.97,z0+.2,x0+i+.1,y+.98,z0+.42,0x55595c,{in:1,ns:1});deco(x1-1,y+.94,z0+.14,x1-.5,y+.955,z1-.12,0x9aa3a6,IN);if(cold)B(x1+.05,y,z0,x1+.72,y+1.75,z0+.66,0xe9efec,IN)};
const picX=(x,y,z0,z1,h,c,c2,d=1)=>{deco(x,y,z0,x+.03*d,y+h,z1,0x4a4038,IN);deco(x+.02*d,y+.05,z0+.05,x+.045*d,y+h-.05,z1-.05,c,IN);if(c2)deco(x+.035*d,y+.05,z0+.05,x+.055*d,y+h*.45,z1-.05,c2,IN)};
const picZ=(z,y,x0,x1,h,c,c2,d=1)=>{deco(x0,y,z,x1,y+h,z+.03*d,0x4a4038,IN);deco(x0+.05,y+.05,z+.02*d,x1-.05,y+h-.05,z+.045*d,c,IN);if(c2)deco(x0+.05,y+.05,z+.035*d,x1-.05,y+h*.45,z+.055*d,c2,IN)};
const rug=(x0,x1,z0,z1,y,c,c2)=>{deco(x0,y,z0,x1,y+.014,z1,c,IN);if(c2)deco(x0+.18,y+.014,z0+.18,x1-.18,y+.02,z1-.18,c2,IN)};
const lights=(n,back)=>{const y=Y(n),z=back?-22.9:-10.8;for(const x of[19.4,24.6]){lamp(x,y+2.6,z,0xffdcae,1.05,6.8);hang(x,z,y+3.23,0xffe9c4,.45)}};
lights(0,1);for(const n of[1,2,3]){lights(n);lights(n,1)}lamp(18.6,F0+2.6,-10.6,0xffd9a0,1.1,6);hang(18.6,-10.6,F0+3.23,0xffe0a6,.4);lamp(25.6,F0+2.6,-10.6,0xf6ecd8,1,6);hang(25.6,-10.6,F0+3.23,0xffffff,.12);

/* ================= 1A: Wendell, who looks after the building ================= */
{const y=F0;bed(16.4,17.55,-13.8,-11.8,y,0x4f6f8a);B(16.3,y,-10,16.95,y+.9,-7.5,0xb9a98c,IN);deco(16.28,y+.9,-10.02,16.98,y+.95,-7.48,0xe7d6b4,IN);deco(16.45,y+.95,-9.6,16.8,y+1.12,-9.3,0x9aa3a6,IN);deco(16.5,y+.95,-8.2,16.7,y+1.05,-8,0xc9503f,IN);
 // the window off the booth
 B(17.9,y,-9.3,20.5,y+1,-8.9,0x4f5f66,IN);deco(17.85,y+1,-9.4,20.55,y+1.05,-8.8,0x9aa3a6,IN);for(const x of[17.9,20.42])deco(x,y+1.05,-9.14,x+.08,y+2.2,-9.06,0x6d7478,IN);deco(17.9,y+2.2,-9.16,20.5,y+2.3,-9.04,0x6d7478,IN);{const g={x0:17.98,x1:20.42,y0:y+1.16,y1:y+2.2,z0:-9.11,z1:-9.09};GLASS.push(g);BOX.push(Object.assign({hide:1,nocam:1},g))}deco(18.98,y+1.055,-9.3,19.42,y+1.06,-8.9,0x3b4448,IN);chair(19.2,-8.3,y,3,0x5a4a3a);seat('booth',19.2,-8.3,y,3);deco(19.8,y+1.05,-9.05,19.98,y+1.27,-8.87,0xd9b45f,{in:1,lit:.5});deco(18.1,y+1.05,-9.05,18.5,y+1.07,-8.84,0xf6f0e2,IN);
 deco(18,y+1.1,-13.9,20.3,y+2.2,-13.86,0x8d6a47,IN);for(let i=0;i<14;i++)for(let j=0;j<2;j++){deco(18.1+i*.155,y+1.9-j*.5,-13.86,18.13+i*.155,y+1.94-j*.5,-13.82,0xe8c56a,{in:1,ns:1});deco(18.09+i*.155,y+1.66-j*.5,-13.85,18.14+i*.155,y+1.9-j*.5,-13.83,i%3?0xb9bcc0:0xd9b45f,{in:1,ns:1})}
 B(18.1,y,-13.8,19.3,y+.5,-13.3,0xb5483a,{in:1,nocam:1});deco(18.55,y+.5,-13.6,18.85,y+.56,-13.5,0x2f3336,IN);B(20,y,-13.7,20.35,y+.55,-13.35,0x4a5a60,{in:1,nocam:1});for(let i=0;i<5;i++)deco(20.06+(i%3)*.1,y+.5,-13.62+(i%2)*.12,20.1+(i%3)*.1,y+1.05,-13.58+(i%2)*.12,pick([0x2f3336,0x35507a,0x7a2f33]),{in:1,ns:1});
 deco(16.27,y+1.78,-9.8,16.62,y+1.83,-7.6,0x7d5a3c,IN);[[-9.7,.3,.26,0xf6f0e2],[-9.3,.22,.2,0xe3d2ab],[-9,.34,.14,0x8c3b45],[-8.55,.2,.3,0xf6f0e2],[-8.25,.42,.12,0x5a4a63]].forEach(([z,w,h,c])=>deco(16.32,y+1.83,z,16.56,y+1.83+h,z+w,c,IN));B(17.05,y,-7.95,17.45,y+.42,-7.55,0x8d6a47,{in:1,nocam:1});
 easy(17.05,-10.9,y,0,0x9a5a6a);seat('pearl',17.05,-10.9,y,0,.47);deco(16.28,y+1.55,-10.3,16.31,y+2.15,-9.9,0xf1e6cb,IN);
 rug(17.9,20,-12.2,-10.2,y,0x7a4a3a,0xb98a5e);picX(16.25,y+1.4,-11.4,-10.7,.55,0xd9c7a4,0x5a6a70)}
/* ================= 1B: Abel, three weeks in ================= */
{const y=F0;const box=(x,z,h,w=.55,yy=y)=>{B(x,yy,z,x+w,yy+h,z+w*.9,0xc9a06a,{in:1,nocam:1});deco(x+w*.42,yy+h,z,x+w*.58,yy+h+.006,z+w*.9,0xe3cfa0,{in:1,ns:1})};
 for(const[x,z,h,w]of[[23.5,-13.7,.5,.6],[24.2,-13.7,.45,.55],[24.85,-13.65,.55,.6],[23.5,-13.05,.4,.5],[25.5,-13.7,.4,.5],[23.4,-8.2,.5,.6],[23.4,-8.85,.45,.55]])box(x,z,h,w);box(24.25,-13.68,.4,.5,y+.45);box(23.55,-13.66,.38,.5,y+.5);box(23.45,-8.15,.42,.5,y+.5);
 deco(26.1,y,-13.75,27.7,y+.22,-11.7,0xf1ece0,IN);deco(26.1,y+.22,-13.1,27.7,y+.27,-11.7,0x5a6a7a,IN);deco(26.3,y+.22,-13.65,27.5,y+.34,-13.25,0xf6f0e2,IN);B(26.1,y,-13.75,27.7,y+.24,-11.7,0,{hide:1,nocam:1});
 B(25.7,y,-8.4,27.6,y+.74,-7.6,0xc9a06a,{in:1,nocam:1});deco(26.1,y+.74,-8.2,26.5,y+.76,-7.85,0xf6f0e2,IN);deco(26.9,y+.74,-8.1,27.1,y+1.1,-7.9,0xffcf8f,{in:1,lit:.9});chair(26.4,-8.8,y,1,0x4a5a60);seat('abeldesk',26.4,-8.8,y,1);
 deco(27.72,y+1.1,-11,27.75,y+2.3,-9.2,0x1f2a44,IN);for(let i=0;i<34;i++){const u=rr(1.18,2.2),v=rr(-10.92,-9.3),s=rr(.012,.035);deco(27.7,y+u,v,27.73,y+u+s,v+s,0xf6f0e2,{in:1,ns:1,lit:.8})}deco(27.69,y+1.6,-10.3,27.72,y+1.66,-10.24,0xe8b84a,{in:1,lit:1});
 picZ(-13.9,y+1.45,24.3,25.5,.75,0x9fb8c9,0x5a5f66);deco(24.5,y+1.72,-13.85,25.25,y+1.9,-13.83,0xf6f6f2,IN);deco(25.05,y+1.88,-13.85,25.2,y+2.04,-13.83,0x2a2a2a,IN);
 B(27,y,-11.2,27.6,y+.35,-10,0x3b3f47,{in:1,nocam:1})}
/* ================= 1C: Hollis, and the railway ================= */
{const y=F0,X=17.2,X2=24,z0=-26.3,z1=-23.6,T=y+.8;B(X,y+.7,z0,X2,T,z1,0x7d5a3c,{in:1,nocam:1});for(const x of[X+.1,X2-.2])for(const z of[z0+.1,z1-.2])deco(x,y,z,x+.1,y+.7,z+.1,0x5a3f2a,IN);B(X,y,z0,X2,y+.7,z1,0,{hide:1,nocam:1});deco(X+.05,T,z0+.05,X2-.05,T+.012,z1-.05,0x8a8478,IN);deco(X+.05,T+.012,-25.18,X2-.05,T+.02,-24.72,0x5b5f68,IN);
 for(let i=0;i<22;i++){const x=X+.2+i*.305;for(const z of[-25.12,-24.84])deco(x,T+.02,z,x+.025,T+.25,z+.025,0x4f6f5a,{in:1,ns:1});deco(x-.02,T+.24,-25.13,x+.05,T+.27,-24.8,0x4f6f5a,{in:1,ns:1})}deco(X+.1,T+.27,-25.1,X2-.1,T+.29,-24.82,0x5a4a3a,IN);for(const z of[-25.03,-24.9])deco(X+.1,T+.29,z,X2-.1,T+.3,z+.012,0xb9bcc0,{in:1,ns:1});
 for(const x of[18.2,20.4,22.5]){deco(x,T+.24,-25.32,x+.85,T+.28,-25.13,0x8d6a47,IN);deco(x,T+.44,-25.34,x+.85,T+.46,-25.1,0x4f6f5a,IN);for(const k of[.02,.8])deco(x+k,T+.28,-25.3,x+k+.02,T+.44,-25.28,0x4f6f5a,{in:1,ns:1})}
 for(const[a,b]of[[-26.1,-25.45],[-24.55,-23.9]]){let x=X+.15;while(x<X2-.4){const w=rr(.18,.42),h=rr(.12,.5),c=pick([0xb5633f,0xc9b592,0x9a8fae,0xd9c7a4,0x8a5a4a,0xa9b8a0]);deco(x,T,a,x+w,T+h,b,c,{in:1,ns:1});deco(x-.01,T+h,a-.01,x+w+.01,T+h+.02,b+.01,0x5a4f48,{in:1,ns:1});for(let k=0;k<2;k++)for(let j=0;j<Math.floor(h/.13);j++)deco(x+.03+k*w*.5,T+.05+j*.13,b,x+.03+k*w*.5+.05,T+.12+j*.13,b+.004,rnd()<.4?0xffd58c:0x3f4a55,{in:1,ns:1,lit:.8});x+=w+rr(.01,.05)}}
 W.TRAIN={x0:X+.75,x1:X2-.75,y:T+.3,z:-24.96};hang(20.6,-24.9,y+3.23,0xfff4dc,1.1);lamp(20.6,y+1.9,-24.9,0xfff0d0,1.1,4);
 B(17,y,-19.8,22.6,y+.86,-19,0x8d6a47,IN);deco(16.98,y+.86,-19.84,22.62,y+.92,-18.95,0xc79a5e,IN);for(let i=0;i<20;i++)deco(17.2+(i*.27)%5.2,y+.92,-19.7+(i%3)*.2,17.33+(i*.27)%5.2,y+.97+(i%4)*.05,-19.6+(i%3)*.2,pick([0xb5633f,0xc9b592,0x4f6f5a,0xe8b84a,0x9aa3a6]),{in:1,ns:1});shelf(17.2,22.4,-19.02,-18.92,y+1.35,3,.32,0x7d5a3c,{cols:[0xc9b592,0xd9c7a4,0xb5633f,0x9a8fae]});chair(19.8,-20.3,y,1,0x5a4a3a);seat('hollis',19.8,-20.3,y,1);
 bed(25.3,27.6,-26.6,-24.9,y,0x6f7f6a,'e');B(27,y,-23.6,27.6,y+.9,-21.4,0xb9a98c,IN);picX(16.25,y+1.2,-23.4,-21,1,0xe3d3b3,0xb5a582)}
/* ================= 2A: the Ybarras, three of them ================= */
{const y=Y(1);sofa(19.5,21.8,-13.8,-12.95,y,1,0xb5633f);for(let i=0;i<8;i++)deco(19.72+i*.24,y+.5,-13.61,19.9+i*.24,y+.92,-13.57,i%2?0xf1dfb4:0x4f8f8a,{in:1,ns:1});seat('ybsofa1',20.1,-13.3,y,1,.44);seat('ybsofa2',21.1,-13.3,y,1,.44);
 table(23.7,-12.7,y,1.3,.9,0xa9714a);chair(22.75,-12.7,y,0,0x3f6f93);chair(24.65,-12.7,y,2,0xc9503f);seat('ybA',22.75,-12.7,y,0);seat('ybB',24.65,-12.7,y,2);deco(23.6,y+.76,-12.85,23.85,y+.9,-12.6,0xe8b84a,IN);deco(23.3,y+.76,-12.5,23.42,y+.86,-12.38,0xf6f0e2,IN);
 for(const h of[.35,1.45]){B(25.7,y+h,-13.8,27.7,y+h+.1,-12.75,0x8d6a47,{in:1,nocam:1});deco(25.74,y+h+.1,-13.76,27.66,y+h+.24,-12.8,h>1?0x9cc3c9:0xe0a9a0,IN)}B(25.7,y,-13.8,27.7,y+.4,-12.75,0,{hide:1,nocam:1});for(const x of[25.7,27.62])for(const z of[-13.8,-12.83])deco(x,y,z,x+.08,y+1.9,z+.08,0x7d5a3c,IN);
 kitchen(23.6,26.2,-7.95,-7.28,y,0x4f8f8a,0);B(27,y,-8,27.7,y+1.75,-7.3,0xe9efec,IN);
 // Rudy's bench, his pots, and an alphabet
 B(19.4,y,-8.1,22.7,y+.84,-7.4,0x8d6a47,IN);deco(19.35,y+.84,-8.15,22.75,y+.9,-7.35,0xd9b98c,IN);for(let i=0;i<9;i++)deco(19.55+i*.2,y+.9,-7.7,19.68+i*.2,y+1.04,-7.56,[0xc9503f,0xe8b84a,0x3f6f93,0x4f8f6b,0xf6f0e2,0x2a2a2a,0xd98b3a,0x7a4a6b,0x9cc3c9][i],{in:1,ns:1});deco(21.6,y+.9,-8.05,22.5,y+.93,-7.6,0xf6f0e2,IN);
 deco(24.1,y+1.35,-13.9,25.5,y+2.45,-13.87,0xf6f0e2,IN);sign('ABC',24.32,y+1.95,-13.87,.075,0xb5432f,1,{in:1,glow:0});sign('SSS',24.32,y+1.47,-13.87,.075,0x35507a,1,{in:1,glow:0});sign('1412',18.95,y+1.8,-13.9,.085,0x2a2a2a,1,{in:1,glow:0});
 // the skates
 {const x=16.25,z=-9.7,yy=y+1.6;deco(x,yy+.34,z-.02,x+.08,yy+.4,z+.04,0x4a4038,IN);for(const s of[-.16,.08]){deco(x+.02,yy-.1,z+s,x+.13,yy+.08,z+s+.12,0xf1ece0,IN);deco(x+.02,yy-.15,z+s-.02,x+.13,yy-.1,z+s+.24,0xf1ece0,IN);for(const k of[0,.16])deco(x+.03,yy-.23,z+s+k,x+.12,yy-.15,z+s+k+.07,0xc9503f,{in:1,ns:1})}}
 B(18.25,y,-7.95,19,y+.5,-7.42,0x7d5a3c,{in:1,nocam:1});deco(18.28,y+.5,-7.9,18.97,y+1.02,-7.5,0x3b3f47,IN);deco(18.34,y+.56,-7.93,18.85,y+.96,-7.89,0x9fc4b0,{in:1,lit:1});deco(18.52,y+.6,-7.95,18.66,y+.86,-7.92,0x4f8f6b,{in:1,lit:.9});
 shelf(16.28,16.6,-13.5,-12.1,y,3,.42,0x7d5a3c,{cols:[0xc9503f,0xe8b84a,0x4f8f6b,0x3f6f93,0xf1e6cb]});picX(16.25,y+1.55,-13.4,-12.8,.5,0xd9c7a4,0x8a7a68);picX(16.25,y+1.6,-12.6,-12.1,.42,0xc9d3d6,0x7a8a6a);
 easy(17.2,-8.3,y,0,0x7a4a6b);seat('chelo',17.2,-8.3,y,0,.47);bike(27.35,-10.9,y,0x4a6ad0,IN);B(27.05,y,-11,27.65,y+.8,-9.6,0,{hide:1,nocam:1});rug(19.6,24.6,-12.1,-9.2,y,0x3f6f93,0xd9b98c);pot(22.9,-7.6,y+.9,.55,IN)}
/* ================= 2B: Lorraine ================= */
{const y=Y(1);kitchen(17.2,23.6,-26.72,-26.05,y,0x5f9f86);
 for(const[x,h,r]of[[17.68,.42,.24],[18.3,.55,.3]]){deco(x-r,y+.97,-26.38-r,x+r,y+.97+h,-26.38+r,0xb9c0c2,IN);deco(x-r-.03,y+.97+h,-26.38-r-.03,x+r+.03,y+1+h,-26.38+r+.03,0x9aa3a6,IN)}deco(19.4,y+.95,-26.55,19.85,y+1.3,-26.15,0xf6f0e2,IN);deco(19.5,y+1.3,-26.45,19.75,y+1.35,-26.25,0xc9503f,IN);for(let k=0;k<9;k++)deco(20.4,y+.95+k*.03,-26.5,20.75,y+.97+k*.03,-26.2,k%3?0xf6f0e2:0x9cc3c9,{in:1,ns:1});
 B(18.2,y+.68,-20.8,23.2,y+.76,-19.75,0xb98b5e,{in:1,nocam:1});for(const x of[18.4,22.9])for(const z of[-20.65,-19.95])deco(x,y,z,x+.08,y+.68,z+.08,0x7d5a3c,IN);B(18.2,y,-20.8,23.2,y+.7,-19.75,0,{hide:1,nocam:1});for(let i=0;i<3;i++){chair(19+i*1.7,-21.15,y,1,[0xe8b84a,0xc9503f,0x3f7a8c][i]);seat('lor'+i,19+i*1.7,-21.15,y,1)}for(let i=0;i<6;i++){deco(18.6+i*.78,y+.76,-20.3,18.86+i*.78,y+.78,-20.04,0xf6f0e2,{in:1,ns:1});if(i%2)deco(18.66+i*.78,y+.78,-20.24,18.8+i*.78,y+.84,-20.1,pick([0xe0a13a,0x7fae5a,0xc9703a]),{in:1,ns:1})}
 B(23.7,y,-19.3,24.8,y+.5,-18.95,0x8d6a47,{in:1,nocam:1});for(let i=0;i<4;i++){shoes(23.76+i*.26,-19.26,y+.5,[0x3f4a5a,0xf1dfb4,0xc9503f,0x6b4a34][i])}
 shelf(16.28,16.72,-25.6,-21.6,y,4,.45,0x8d6a47,{cols:[0xc9d3d6,0xe8b84a,0xd98b6a,0x7fae5a,0xf1dfb4]});bed(25.3,27.6,-26.6,-24.8,y,0xe07a6a,'e');rug(18.6,24,-24.8,-22,y,0xd9b45f,0xe9d7a0);
 picX(27.75,y+1.4,-23.8,-22.9,.7,0x9fcad6,0x4f8f6b,-1);picX(27.75,y+1.5,-22.6,-22,.5,0xf1dfb4,0xd98b6a,-1);deco(17.4,y+1.5,-18.94,18.4,y+2.3,-18.91,0xf6f0e2,IN);for(let i=0;i<5;i++)for(let j=0;j<4;j++)deco(17.47+i*.18,y+1.56+j*.13,-18.95,17.58+i*.18,y+1.63+j*.13,-18.935,(i+j)%4?0xb9bcc0:0xc9503f,{in:1,ns:1});pot(24.4,-26.3,y,1.3,IN);pot(16.7,-19.3,y,1.2,IN)}
/* ================= 3A: Vivian ================= */
{const y=Y(2);bed(25.4,27.6,-13.8,-12,y,0x35506b,'e');B(24.7,y,-13.8,25.2,y+.55,-13.3,0x7d5a3c,{in:1,nocam:1});for(let i=0;i<3;i++)deco(24.74+i*.15,y+.55,-13.65,24.86+i*.15,y+.68,-13.55,[0xc9503f,0xf6f0e2,0x2f3336][i],{in:1,ns:1});
 for(const x of[17.2,20.9,24.8])for(const s of[0,1.62])deco(x+s-.12,y+.55,-7.42,x+s+.55,y+2.75,-7.3,0x3a3f55,IN);kitchen(19.4,22.4,-7.95,-7.42,y,0x8a90a0);
 table(21.4,-12.8,y,.9,.9,0xb98b5e);chair(20.6,-12.8,y,0,0x5a5a66);seat('viv',20.6,-12.8,y,0);deco(21.2,y+.76,-13,21.6,y+.86,-12.6,0xf0a9b8,IN);deco(21.7,y+.76,-12.7,21.8,y+.87,-12.6,0xf6f0e2,IN);for(let k=0;k<14;k++)deco(19.3+(k%3)*.01,y+k*.022,-13.7,19.95+(k%3)*.01,y+.018+k*.022,-13.1,0xf0a9b8,{in:1,ns:1});
 deco(22.7,y+1.95,-13.9,24.1,y+2.02,-13.82,0x7d5a3c,IN);deco(22.95,y+1.05,-13.86,23.45,y+1.92,-13.72,0x35507a,IN);deco(23.1,y+1.7,-13.72,23.3,y+1.78,-13.7,0xe8c56a,IN);deco(23.65,y+1.75,-13.88,24,y+1.92,-13.68,0x2a3a55,IN);
 deco(16.25,y+1.2,-12.4,16.28,y+2.1,-9.2,0xf1e6cb,IN);deco(16.27,y+1.62,-12.2,16.29,y+1.66,-9.4,0xc9503f,IN);for(let i=0;i<9;i++)deco(16.28,y+1.59,-12.15+i*.33,16.3,y+1.69,-12.05+i*.33,0x2a2a2a,{in:1,ns:1});easy(18,-8.4,y,3,0x6f7f8a);seat('viveasy',18,-8.4,y,3,.47);rug(24.4,27.2,-11.7,-9.6,y,0x8c3b45);for(const s of[0,.16])deco(24.9+s,y,-11.5,25.02+s,y+.14,-11.22,0x23252c,{in:1,ns:1})}
/* ================= 3B: Harriet ================= */
{const y=Y(2),bk={books:1,full:.96,cols:[0x8c3b45,0x35506b,0x4f6f5a,0xc9b489,0xe3d2ab,0x7a4a6b,0xb5633f,0x2f3a44]};shelf(16.28,16.62,-26.5,-19.3,y,6,.42,0x6b4a34,bk);shelf(17.2,23.2,-19.26,-18.92,y,6,.42,0x6b4a34,bk);
 easy(24,-19.7,y,1,0x5f7f6a);seat('har',24,-19.7,y,1,.47);deco(24.55,y,-19.3,24.6,y+1.5,-19.25,0x4a4038,IN);deco(24.42,y+1.5,-19.42,24.73,y+1.78,-19.12,0xffdf9f,{in:1,lit:1});lamp(24.4,y+1.5,-19.8,0xffc87e,.8,3.5);
 B(20.6,y,-26.6,22.8,y+.74,-25.75,0x7d5a3c,{in:1,nocam:1});deco(20.55,y+.74,-26.62,22.85,y+.78,-25.72,0x5a3f2a,IN);for(let k=0;k<6;k++)deco(20.8+k*.02,y+.78+k*.012,-26.3,21.2+k*.02,y+.79+k*.012,-25.95,0xf6f0e2,{in:1,ns:1});deco(21.5,y+.78,-26.3,21.95,y+.785,-25.9,0xf6f0e2,IN);deco(21.55,y+.785,-26.1,21.75,y+.79,-26.08,0x3f6fb0,{in:1,ns:1});deco(22.4,y+.78,-26.5,22.6,y+1.2,-26.3,0x4f8f6b,{in:1,lit:.8});chair(21.7,-25.3,y,3,0x7d5a3c);seat('hardesk',21.7,-25.3,y,3);
 B(17.2,y,-26.7,19.4,y+.9,-26.1,0xc9b592,IN);deco(17.18,y+.9,-26.72,19.42,y+.95,-26.08,0xe9e2d0,IN);deco(18.5,y+.95,-26.55,18.85,y+.98,-26.2,0x3f6fb0,IN);deco(17.4,y+.95,-26.5,17.65,y+1.18,-26.25,0xc9503f,IN);
 bed(25.3,27.6,-26.6,-24.8,y,0x7a5a8a,'e');picX(27.75,y+1.45,-22.9,-22.3,.5,0xf6f0e2,0,-1);deco(27.68,y+1.68,-22.78,27.7,y+1.7,-22.42,0x2a2a2a,{in:1,ns:1});deco(27.68,y+1.62,-22.78,27.7,y+1.64,-22.6,0x2a2a2a,{in:1,ns:1});rug(18.2,24.4,-24.6,-21,y,0x7a2f33,0xb5876a);picZ(-26.75,y+1.4,19.7,20.5,.9,0x8a9aa0,0x4a5a50)}
/* ================= 4A: Gil ================= */
{const y=Y(3);for(const x of[17.2,20.9,24.8])for(let k=0;k<13;k++)deco(x+.02,y+.84+k*.135,-7.2+((k%2)*.0),x+2.1,y+.87+k*.135,-7.06,0xe9efe6,{in:1,ns:1});kitchen(19.6,22.4,-7.95,-7.32,y,0xd9b98c);
 // a siren, off a pole
 {const x=20.4,z=-13.2;deco(x-.28,y,z-.28,x+.28,y+.08,z+.28,0x4a4f55,IN);deco(x-.05,y+.08,z-.05,x+.05,y+1,z+.05,0x6d7478,IN);for(let k=0;k<3;k++){const r=[.42,.32,.42][k];deco(x-r,y+1+k*.24,z-r,x+r,y+1.1+k*.24,z+r,0xe8d9a8,IN);deco(x-.16,y+1.1+k*.24,z-.16,x+.16,y+1.24+k*.24,z+.16,0xc9b98a,IN)}deco(x-.2,y+1.72,z-.2,x+.2,y+1.95,z+.2,0xe8d9a8,IN);B(x-.35,y,z-.35,x+.35,y+1.7,z+.35,0,{hide:1,nocam:1})}
 for(const[x,z]of[[23.4,-13.4],[26.9,-8.2]]){deco(x-.2,y,z-.2,x+.2,y+.05,z+.2,0x4a4f55,IN);deco(x-.025,y+.05,z-.025,x+.025,y+1.1,z+.025,0x9aa3a6,IN);for(let k=0;k<10;k++){const a=k/10*Math.PI*2;deco(x+Math.cos(a)*.27-.05,y+1.3+Math.sin(a)*.27-.05,z-.05,x+Math.cos(a)*.27+.05,y+1.3+Math.sin(a)*.27+.05,z+.05,0xe9efe6,{in:1,ns:1})}deco(x-.06,y+1.24,z-.07,x+.06,y+1.36,z+.07,0x3f7a8c,IN);B(x-.18,y,z-.18,x+.18,y+1.5,z+.18,0,{hide:1,nocam:1})}
 bed(25,27.6,-13.75,-12.5,y,0x4f9fb0,'e',{wood:0xb98b5e});deco(21.4,y+1.3,-13.9,23,y+2.3,-13.87,0x9fcad6,IN);[[21.6,1.75,.5,.25],[21.8,1.6,.7,.35],[22.2,1.5,.5,.35],[22.45,1.62,.3,.2]].forEach(([x,h,w,k])=>deco(x,y+h,-13.87,x+w,y+h+k,-13.85,0x8fae6a,IN));for(let i=0;i<26;i++){const x=rr(21.6,22.8),h=rr(1.5,2);deco(x,y+h,-13.85,x+.025,y+h+.025,-13.83,0xc9302a,{in:1,ns:1})}
 table(24.2,-9,y,1,.8,0xb98b5e);chair(23.4,-9,y,0,0x3f7a8c);chair(25,-9,y,2,0xe8b84a);seat('gilA',23.4,-9,y,0);seat('gilB',25,-9,y,2);deco(24,y+.76,-9.2,24.3,y+.9,-8.95,0x9aa3a6,IN);easy(17.6,-8.4,y,3,0x4f9fb0);seat('gileasy',17.6,-8.4,y,3,.47);shelf(16.28,16.6,-13.5,-11.6,y,3,.4,0xb98b5e,{cols:[0x9fcad6,0xe8b84a,0xf6f0e2,0xd98b6a]});pot(27.3,-10.6,y,1.3,IN);pot(19.2,-13.5,y,1.2,IN);rug(21.2,25,-12.2,-10,y,0x3f7a8c,0xe9d7a0)}
/* ================= 4B: Bernie ================= */
{const y=Y(3);B(17.2,y,-26.65,21,y+.88,-25.85,0x8d6a47,IN);deco(17.15,y+.88,-26.7,21.05,y+.94,-25.8,0xc79a5e,IN);for(let i=0;i<6;i++){const x=17.5+i*.55;for(let k=0;k<8;k++){const a=k/8*Math.PI*2;deco(x+Math.cos(a)*.14-.03,y+.94,-26.3+Math.sin(a)*.14-.03,x+Math.cos(a)*.14+.03,y+.97+i*.008,-26.3+Math.sin(a)*.14+.03,i%2?0xc98a4a:0xc0c4c4,{in:1,ns:1})}}deco(20.3,y+.94,-26.2,20.7,y+1,-26,0x5a3f2a,IN);deco(20.7,y+.95,-26.13,20.95,y+.99,-26.07,0xb9bcc0,IN);
 B(16.35,y,-24.9,17,y+1.25,-23.3,0x2a1f1a,IN);B(17,y+.68,-24.85,17.3,y+.8,-23.35,0x2a1f1a,{in:1,nocam:1});deco(17.02,y+.8,-24.8,17.28,y+.83,-23.4,0xf6f0e2,IN);for(let i=0;i<12;i++)if(![2,6,9].includes(i))deco(17.02,y+.83,-24.72+i*.105,17.16,y+.86,-24.67+i*.105,0x1d1a1a,{in:1,ns:1});for(let i=0;i<16;i++)deco(17,y+.92,-24.75+i*.09,17.01,y+1.2,-24.74+i*.09,0xc98a4a,{in:1,ns:1});B(17.7,y,-24.4,18.1,y+.48,-23.8,0x5a3f2a,{in:1,nocam:1});seat('berpiano',17.9,-24.1,y,2,.5);
 // the plate from a grand
 {const z=-18.9,X=18.6;for(let i=0;i<13;i++){const w=i/12,h=1.55-1.05*Math.pow(w,1.6);deco(X+i*.26,y+.72,z-.06,X+.26+i*.26,y+.84,z,0xd9b45f,IN);deco(X+i*.26,y+.84+h,z-.06,X+.26+i*.26,y+.96+h,z,0xd9b45f,IN);if(i%3===1)deco(X+.1+i*.26,y+.84,z-.05,X+.16+i*.26,y+.86+h,z,0xc9a24f,IN);for(let k=0;k<3;k++)deco(X+.03+i*.26+k*.085,y+.84,z-.03,X+.036+i*.26+k*.085,y+.84+h,z-.025,0xc0a070,{in:1,ns:1})}deco(X-.1,y+.72,z-.07,X+.02,y+2.51,z,0xd9b45f,IN);deco(X+3.36,y+.72,z-.07,X+3.48,y+1.46,z,0xd9b45f,IN)}
 bed(25.3,27.6,-26.6,-24.9,y,0x8a5a4a,'e');deco(24.8,y,-24.6,24.92,y+.32,-24.3,0x7a5233,IN);deco(24.8,y,-24.6,24.92,y+.1,-24.2,0x7a5233,IN);deco(24.95,y+.02,-25.2,25.1,y+.14,-24.85,0x7a5233,IN);
 easy(23.2,-20,y,3,0x8c5a3b);seat('bereasy',23.2,-20,y,3,.47);table(22.2,-20,y,.5,.5,0x7d5a3c);deco(22.1,y+.76,-20.1,22.22,y+.88,-19.98,0xf6f0e2,IN);shelf(22.6,24.6,-26.7,-26.35,y,2,.36,0x8d6a47,{cols:[0xb9342f,0x4f8f6b,0xe3d2ab]});rug(19,24,-24.6,-21.6,y,0x4f5f66,0x8a6a50);picX(27.75,y+1.4,-23.4,-22.4,.7,0xd9c7a4,0x6a5a48,-1);B(27.05,y,-21.9,27.65,y+.9,-20.2,0xc9b592,IN);deco(27.03,y+.9,-21.92,27.67,y+.95,-20.18,0xe9e2d0,IN);deco(27.2,y+.95,-21.2,27.45,y+1.18,-20.95,0x35507a,IN)}

Object.assign(KIT,{sofa,bed,kitchen,picX,picZ,rug});
/* ================= names, points, places to be ================= */
const add=(id,say,x0,x1,z0,z1,n,u)=>{ROOMS.push({id,say,x0,x1,z0,z1,y0:Y(n)-.25,y1:Y(n)+3.35,fl:Y(n),top:Y(n)+3.23,u})};
const SAYF=['on the ground floor of The Palms','on the second floor of The Palms','on the third floor of The Palms','on the fourth floor of The Palms'];
for(const id in U){const u=U[id],x=id==='1A'?[16.12,20.8]:id==='1B'?[23.2,27.88]:[16.12,27.88];add('p'+id,'at home, '+SAYF[u.n],x[0],x[1],u.back?-26.88:-14,u.back?-18.8:-7.12,u.n,id)}
ROOMS.push({id:'palms',say:'on the stairs at The Palms',x0:16.12,x1:27.88,z0:-18.8,z1:-14,y0:-.3,y1:F4+2.5,fl:F0,top:99,u:'H'},{id:'palms',say:'on the stairs at The Palms',x0:20.8,x1:23.2,z0:-14,z1:-7.12,y0:-.3,y1:3.4,fl:F0,top:3.38,u:'H'});
OUT.unshift({id:'palmsroof',say:'up on the roof of The Palms',x0:15.8,x1:28.2,z0:-27.2,z1:-6.8,y0:F4-.3,y1:F4+9});
const uAt=b=>{const x=(b.x0+b.x1)/2,y=(b.y0+b.y1)/2,z=(b.z0+b.z1)/2;if(x<16||x>28||z<-27||z>-7)return null;const n=Math.max(0,Math.min(4,Math.floor((y-F0+.13)/3.5)));if(z>-18.8&&z<-14)return'H';if(n===0&&z>=-14&&x>20.8&&x<23.2)return'H';if(z<=-18.8)return(n+1)+(n?'B':'C');return n?(n+1)+'A':x<=20.8?'1A':'1B'};
for(let i=n0;i<BOX.length;i++){const b=BOX[i];if(b.in)b.u=uAt(b)}
const P={pp:[22,-5.7,F0],ph0:[22,-8.8,F0],ph1:[22,-11.35,F0],ph2:[22,-15,F0],p1a:[19.6,-11.35,F0],p1a2:[18.7,-10,F0],p1b:[24.4,-11.35,F0],p1b2:[25.4,-10,F0],prf:[25.9,-12.4,F4],prf2:[22.4,-11,F4],prf3:[19.6,-9,F4],prb:[25.9,-20.4,F4],prb2:[22.4,-22.4,F4]};
const K=[['n4','pp'],['pp','n5'],['pp','ph0'],['ph0','ph1'],['ph1','ph2'],['ph1','p1a'],['p1a','p1a2'],['ph1','p1b'],['p1b','p1b2'],['ph2','pw0'],['ph2','pe0'],['pe4','prf'],['prf','prf2'],['prf2','prf3'],['pt4','prb'],['prb','prb2']];
for(let n=0;n<=4;n++){const y=Y(n);P['pw'+n]=[17.9,-15,y];P['pe'+n]=[25.9,-15,y];P['pt'+n]=[25.9,-18,y];K.push(['pw'+n,'pe'+n],['pe'+n,'pt'+n]);if(n<4){P['ps'+n]=[18.1,-18,y];K.push(['pw'+n,'ps'+n],['ps'+n,'pt'+(n+1)])}
 if(n<4){P[`pb${n}a`]=[25.9,-20,y];P[`pb${n}b`]=[25.9,-22.6,y];P[`pb${n}c`]=[22,-22.6,y];P[`pb${n}d`]=[18.6,-22.6,y];K.push(['pt'+n,`pb${n}a`],[`pb${n}a`,`pb${n}b`],[`pb${n}b`,`pb${n}c`],[`pb${n}c`,`pb${n}d`])}
 if(n&&n<4){P[`pf${n}a`]=[17.9,-12.9,y];P[`pf${n}b`]=[18.4,-10.6,y];P[`pf${n}c`]=[22,-10.6,y];P[`pf${n}d`]=[25.8,-10.6,y];K.push(['pw'+n,`pf${n}a`],[`pf${n}a`,`pf${n}b`],[`pf${n}b`,`pf${n}c`],[`pf${n}c`,`pf${n}d`])}}
for(const k in P)if(N[k])throw Error('point used twice '+k);Object.assign(N,three(P));LINK.push(...K);wire(K);
// where each of them goes. A name used twice would send two people to the wrong place, so palms.js stops if one is
const S={wbooth:['p1a2',19.2,-8.3,270,'sit',.46],wkeys:['p1a',19,-13,270,'work'],wsweep:['pe0',24.4,-15.2,200,'sweep'],wstep:['pp',20.2,-6.3,90,'stand'],wlamp:['pw2',19.8,-14.7,270,'work'],wrail:['pe1',24,-15.3,270,'lean'],wroof:['prf2',21.2,-9.5,90,'sit',.46],
 abdesk:['p1b2',26.4,-8.8,90,'sit',.46],abchart:['p1b2',27,-10.6,0,'stand'],abscope:['prb2',23.4,-22.7,270,'work'],abstool:['prb2',24.85,-24.05,180,'draw',.43],abbox:['p1b',24.6,-12.7,270,'work'],
 holtable:['pb0c',20.6,-23.2,270,'work'],holtable2:['pb0d',18.8,-23.2,270,'work'],holbench:['pb0c',19.8,-20.3,90,'fix',.46],
 cheasy:['pf1b',17.2,-8.3,0,'sit',.47],chtable:['pf1c',22.75,-12.7,0,'sit',.46],chsofa:['pf1b',20.1,-13.3,90,'sit',.44],chstove:['pf1d',24.4,-8.3,90,'work'],chroof:['prf2',22.4,-9.7,90,'sit',.46],chlemon:['prf3',19.3,-10.4,180,'work'],
 rudbench:['pf1c',21.3,-8.5,90,'work'],rudsign:['s4',21.4,5.2,270,'stand'],peaeasy:['p1a2',17.05,-10.9,0,'sit',.47],peakettle:['p1a2',17.35,-9.6,180,'work'],peastoop:['pp',24.5,-6.35,90,'sit',.46],peahall:['ph0',21.4,-8.2,110,'stand'],pearoof:['prf3',19.8,-7.9,90,'stand'],peastairs:['pw0',18.2,-15.3,300,'stand'],rudpalm:['pw0',16.75,-16,180,'work'],rudtable:['pf1c',24.65,-12.7,180,'sit',.46],
 nicbike:['pf1d',26.6,-10.4,0,'work'],nicosk:['w4',12.2,14.1,60,'stand'],nicsteps:['ps1',18.6,-15.3,0,'stand'],nicsofa:['pf1b',21.1,-13.3,90,'sit',.44],nicstreet:['n5',24.9,-6.2,120,'stand'],
 lorstove:['pb1d',18.3,-25.4,270,'work'],lorcut:['pb1c',21.6,-25.4,270,'work'],lortable:['pb1c',20.7,-21.15,90,'sit',.46],lor3b:['pt2',25.4,-17.9,270,'stand'],lor4a:['pw3',17.5,-15.1,90,'stand'],lor1b:['ph1',22.4,-10.4,0,'stand'],lorroof:['prf',25.3,-9.9,90,'sit',.46],lorshoes:['pt1',26.9,-17.4,270,'work'],
 vivtable:['pf2b',20.6,-12.8,0,'sit',.46],viveasy:['pf2b',18,-8.4,270,'sit',.47],vivdoor:['pf2d',24.4,-11.8,0,'stand'],vivrail:['pe2',22.4,-15.35,270,'lean'],vivout:['pp',21,-5.9,0,'stand'],
 hareasy:['pb2b',24,-19.7,90,'sit',.47],hardesk:['pb2c',21.7,-25.3,270,'sit',.46],harbooks:['pb2d',17.2,-21.4,180,'stand'],harkettle:['pb2d',18,-25.6,270,'work'],harwall:['pb2a',25.2,-19.6,90,'stand'],
 gileasy:['pf3b',17.6,-8.4,270,'sit',.47],giltable:['pf3d',25,-9,180,'sit',.46],gilsiren:['pf3b',19.8,-12.4,310,'work'],gilmap:['pf3c',22.3,-13,270,'stand'],gilroof:['prf2',23.7,-9.4,90,'sit',.46],gilpalm:['pw0',17,-17,180,'stand'],gilstove:['pf3c',20.6,-8.4,90,'work'],
 berbench:['pb3d',19.2,-25.3,270,'work'],berpiano:['pb3d',17.9,-24.1,180,'fix',.5],bereasy:['pb3b',23.2,-20,270,'sit',.47],berplate:['pb3c',20.4,-19.6,90,'stand'],berroof:['prb',24.6,-20.6,330,'stand'],
 gilself:['prf3',20.1,-8.7,90,'sit',.46],chbasket:['prf2',21.4,-12.3,270,'work'],chfold:['pf1c',21.6,-11.6,0,'stand'],hol1:['pw0',17.6,-15.4,0,'stand'],lor2:['pb1c',22.6,-23.2,180,'stand'],abplate:['pt1',25.2,-17.9,270,'stand'],
 vivaway:['wnEnd',-120.6,-5.2,180,'stand'],vivaway2:['wnEnd',-120.6,-4.9,180,'stand'],nicaway:['wnEnd',-121,-5.3,180,'stand'],rudaway:['nEndE',130,-5.3,0,'stand'],stgone:['nEndE',130.4,-5.7,0,'stand'],
 // out in the city, each of them for a reason of their own
 wbridge:['b2',13.6,-2.8,90,'stand'],peacorner:['n5',27.2,-5.2,0,'stand'],ablamp:['s4',22.3,5.1,200,'stand'],holbus:['n4',11.6,-5.2,60,'stand'],lorpeach:['n3',3.4,-5.95,270,'work'],vivstop:['s1',-17,5.4,270,'stand'],harstop:['s1',-15.2,5.9,220,'work'],chsun:['s5',23.6,6.3,270,'sit',.46],rudmural:['s2',-5.3,5.3,90,'work'],nicroll:['s5',27.4,5.2,0,'stand'],berrail:['b2',14.3,3.3,0,'work'],
 stA:['pw3',18.6,-15.4,0,'stand'],stB:['pe2',24.9,-15.25,180,'sit',.46],stC:['ph0',22.5,-9,0,'work'],stD:['pp',20.4,-5.9,0,'stand']};
for(const k in S)if(SPOTS[k])throw Error('place used twice '+k);Object.assign(SPOTS,S);

L(16.8,F0,-10.1,'A photograph of the front door with a palm tree beside it, in a tub, looking embarrassed. On the back: "Hired. Back by Monday."',1.5);
L(17.1,F0,-8.6,'Flour, sugar, the photographs and the good shoes, all up on the top shelf, with a stool for getting them down. The cupboards underneath are empty.',1.3);
L(22.7,F0,-9.4,'Nine letterboxes. Eight have names on. The ninth says "3B", and under it, in very small, correct handwriting, "Yes, still."',1.3);
L(21.2,F0,-9,'A noticeboard. "The hot water knows about it. W." And: "To whoever sings on Thursdays, no complaint, it was just nice."',1.2);
L(16.7,F0,-15,'A painted palm tree, tall and thin, with a mop of a top. Under it, in pencil: "This is a palm."',1.4);
L(16.7,F0,-17,'Another palm tree, leaning over, with coconuts. Under it, in a different pencil: "THIS is a palm."',1.4);
L(22,Y(2),-15.5,'If you lean over, you can see all the way down, and all the way up. Somebody has a radio on. Somebody is frying garlic. A door shuts, and it isn\'t about you.',1.6);
L(27,Y(1),-18,'Shoes, in pairs, outside the door. There are more shoes than people.',1.3);
L(19.2,F0,-9.7,'A window from a ticket booth, with a dip in the counter to slide change through. Beside it there\'s a jar of brass tokens with holes in.',1.5);
L(19.2,F0,-13.1,'A board of keys, all labelled. One hook says "No door." There\'s a key on it.',1.3);
L(26.9,F0,-10.2,'A map of the stars, with one ringed in yellow and a column of times beside it. The last three weeks are blank.',1.4);
L(24.7,F0,-12.6,'A photograph of a space shuttle going down an ordinary street, past a tyre shop, with a crowd. A man in it isn\'t looking at the camera. He\'s pointing at the wing.',1.3);
/* things to read and look into, home by home */
L(26.3,F0,-8.3,['A list of times and numbers, in very neat columns. "3.4. 3.2. 2.9. 2.1." Beside the last one it says "there you go".','A postcard of a desert, not sent yet. "Dear Mom, it\'s good. It\'s loud. I can see eleven."','A manual for a telescope, a phone charger, and four forks he bought because he couldn\'t find the box with the forks in.'],1.3);
L(24.3,F0,-13,['Boxes. MISC. MISC 2. KITCHEN? MISC (HEAVY). One says DO NOT BEND, and it\'s bent.','One\'s been opened. On top there\'s a small black tile, light as bread, wrapped in a T-shirt. It has a number on it.'],1.4);
L(20.2,F0,-7.9,['The electric bill, the water bill and a peppermint. Each one has PAID stamped on it, with the stamp from the booth. The peppermint too.','A ledger. "2B tap: fixed. 2B tap: was already fixed. 4A alarm: see toast."'],1.3);
L(16.8,F0,-11.4,'A picture of the river, from before there was a bridge you\'d know. Somebody has drawn a very small arrow over the water, and written "me".',1.3);
L(23.7,Y(1),-12.5,['A hand of cards, face down, and another, face up. There\'s a queen under the sugar bowl.','A cookie tin. It\'s full of thread, buttons and one roller skate key.','A shopping list. "Beans. Soap. Not that soap." And in a child\'s writing: "bearings".'],1.4);
L(18.6,Y(1),-7.8,'The television. A woman in a green dress has just read a letter, and she\'s putting it back in the wrong drawer.',1.3);
L(16.9,Y(1),-12.8,['Photograph albums, by year. On the spines: "1412, before the porch." "1412, the porch." "1412, Rudy falls off the porch."','Two photographs. A man in a doorway holding curtain rods, laughing. And the same doorway, with nobody in it and the light coming through.'],1.4);
L(26.6,Y(1),-12.3,'A bunk bed. The bottom one has a poster of a car so low that it seems to be lying down. The top one has a neat grey blanket, and paint on the pillow.',1.3);
L(27,Y(1),-9.3,'A small bicycle, with a long curved seat and most of a chain. "Do not ride," says a note. "Do not even sit." It\'s signed "Me".',1.3);
L(20.7,Y(1),-20.5,['Six places laid. Rice, pickled plums, fish, shortbread cut in squares, still warm. Two people live on this floor.','A pile of letters with palm trees on the stamps. The top one starts, "It\'s eighty degrees again."','A school photograph, a big one, forty children and a row of women in hairnets. Someone has written every name on the back, first and last.','The place at the end has a plate turned upside down over it, to keep it warm for somebody.'],1.6);
L(17.9,Y(1),-19.4,['A calendar from a grocery in Kalihi. The picture\'s the sea from a parking lot.','Sundays, "sister". Fridays, "Bernie, square". The first weekday of the month just says "Gil, quiet".','On the 14th, "19 years!!" On the 15th, "go home?" It\'s in pencil, and it\'s been moved from month to month. You can see where it was rubbed out.'],1.4);
L(27.2,Y(1),-22.9,'Two pictures. A green hill with a road going up into the cloud, and a baby in a sink, very cross. Under the second one: "drives now".',1.4);
L(24.3,Y(1),-19.4,'A shoe rack for guests. Six pairs of slippers. One pair is much bigger than the others and has "GIL" on it, in marker.',1.2);
L(17.2,Y(1),-25,['Cookbooks with broken spines. "Feeding a Crowd." "Quantity Baking." One is a school exercise book, and on the front it says "SHORTBREAD, DON\'T LEND."','The page is so buttery that you can see the next one through it. "20 lb flour. 10 lb butter. Till it looks right."'],1.3);
L(21.4,Y(2),-12.4,['One pink box, folded, and a cup of coffee with a saucer on top. There\'s a bus transfer in the saucer, for a bookmark, and no book.','A letter from the bus company, about uniforms. She\'s used the back of it to work out how much sleep that makes. It doesn\'t make enough.'],1.3);
L(23.3,Y(2),-13.2,'A blue jacket with a number nine on the sleeve, a cap, and a pair of white gloves pegged to the hanger. The jacket is ironed. Nothing else in the room is.',1.3);
L(25,Y(2),-12.8,'Three alarm clocks, a minute apart. The third one\'s on the other side of a glass of water, so you\'d have to be awake to reach it.',1.3);
L(17.1,Y(2),-22.6,['Books to the ceiling. "The Comma: A History." "Grievances, Volume 9." "Trees of the Hudson." "How to Be Alone," which has never been opened.','Every one of them has pencil in the margins. "No." "No." "Ha!" "See p. 90." On page 90 it says, "No."','A whole shelf of telephone directories for upper Manhattan. In one of them somebody has corrected a number.'],1.5);
L(20.4,Y(2),-19.6,['Contracts, bound in black, by year. They\'re the dullest books in the world, and there isn\'t one mistake in them.','A photograph used as a bookmark. Two people at a desk at night, under a green lamp. He\'s reading aloud. She\'s holding up a hand.'],1.5);
L(21.7,Y(2),-26,['A letter from the telephone company, with three words ringed in blue pencil. In the margin: "Try again."','A dictionary, open at "neighbor". There\'s a crumb of cabbage on it.','A list. "11:00, boot. 4:10, socks. 7:00, piano, no F sharp in it." It goes back for years.'],1.4);
L(24.3,Y(3),-8.7,['A fan, in pieces, on a newspaper. The pieces are laid out in a circle, in the order they came off.','The newspaper\'s from Honolulu, and it\'s three weeks old. The tide table is ringed.'],1.4);
L(17,Y(3),-12.4,['A tide book, a book about knots, and eleven detective stories with the last page folded down. He likes to know.','A tin with a slot in it. "Every time I say it\'s hot." It\'s heavy.'],1.4);
L(21.9,Y(3),-8.5,'Glass slats in place of a window. You can feel the street come in: bread, warm tar, a bit of river. He\'s got the fan pointed so that it smells it first.',1.3);
L(19.2,Y(3),-25.4,['Coils of wire, thick and thin. On each there\'s a tag with a note on it, like a name on a coat. "Low E. Mrs. Ortega. No hurry."','A row of piano pins in an egg box. On one, if you tilt it to the light, there\'s a small scratched B.','A pair of gloves with the fingers cut off, and a jar of something that smells of mint and garages.'],1.5);
L(17.8,Y(3),-23.6,'An upright with its front off. Three keys are missing, and there\'s a tiny nest beside the F, made of red felt. It\'s been left where it was.',1.4);
L(23.5,Y(3),-26,['"Piano Tone Building." "Polkas for All Occasions." A guide to Queens, with a coffee ring round Ridgewood.','A wedding photograph. A hall, folding chairs, everybody dancing, and in the corner a pair of feet sticking out from under a piano.'],1.4);
L(22.8,F4,-8.6,['Two cups and a pack of cards with a stone on it. The score\'s in chalk on the crate. C is winning, and C keeps the score.','Under the cups there\'s a third ring, dried on, from a cup that somebody takes home again.'],1.3);
// a list means there's more to see: look again and you notice the next thing
L(21.4,F0,-23.1,['A street in Queens, as long as a bed is wide, with a railway over it on green legs. The train goes by, on time.','The windows are lit in about half of the houses. In one there\'s a table laid for two, no bigger than a match head.','The shops have names on. LOU\'S SHOES. FINE FABRICS. A bakery, with a tray of rolls that are grains of rice, cut and browned.','The platform has a bench, a clock and a chewing gum machine. The clock says ten to six. So does the shadow under everything.','A washing line behind the third house. One sock. There\'s a pair of tweezers lying next to it, and room for the other one.','There isn\'t anybody. A newspaper has been left on the bench, though, and it\'s open.','At this end the track just stops, in mid-air. There\'s a pencil line on the bare wood where it\'s going next.'],1.7);
L(20.6,F0,-19.9,['Railings, in rows, drying on tape. A magnifying glass, a pepper pot, and a cup of tea that\'s been used for a brush at least once.','A notebook. "Lamp post by the drugstore leaned LEFT. Ask Ed." And under it, "Ed says right." And under that, "It leaned left."','Small boxes, labelled in capitals. DOORS. DOORS, SHUT. PIGEONS. SKY (SPARE).'],1.4);
L(26.4,F0,-22.3,'Two plates, two forks, one pan. The calendar over them is for a year that\'s been over for some time, and every month of it is a train.',1.4);
L(17,F0,-22.2,'A photograph of a railway being taken down. Somebody has pencilled in the date, and pressed hard.',1.4);
L(16.9,Y(1),-9.7,'A pair of roller skates on a nail. The wheels are worn down on one side only, from going round the same corner.',1.4);
L(19.6,Y(1),-12.7,'Four numbers off the front of a house, screwed to the wall, dead level: 1412.',1.2);
L(24.8,Y(1),-11.9,'A sheet of practice letters. A, B, C, once each, and then nothing but S.',1.3);
L(22.4,Y(1),-8.6,'Nine little pots of paint. Each lid has a dab of its colour on, and a shop\'s name.',1.2);
L(18.8,Y(1),-25.5,'Two pots you could bathe a child in, and a rice cooker with a towel round it. The smallest spoon is as long as your arm.',1.4);
L(17.2,Y(1),-23.4,'Tins, with names on tape. "Chelo, no nuts." "Boy on one, more." "3B ???"',1.3);
L(19.7,Y(2),-12.6,'A stack of flat pink boxes. One\'s been folded up, perfectly, and there\'s nothing in it.',1.3);
L(16.9,Y(2),-10.9,'The number nine, as a straight red line with every stop on it. Beside the river somebody has drawn two very small bells.',1.4);
L(27,Y(2),-22.6,'A slip of paper in a good frame. "Thank you for the F sharp."',1.4);
L(18.6,Y(2),-25.5,'A blue plate, washed and dried, and left where it can be seen from the door.',1.2);
L(20.4,Y(3),-12.4,'A siren off a pole. It\'s the size of a person and it weighs as much. There\'s a tea towel drying on it.',1.4);
L(22.3,Y(3),-13,'A map of an island with a red pin for every siren. One pin has a paper heart on it, by a street up behind a school.',1.2);
L(20.4,Y(3),-19.6,'The iron plate out of a grand piano, gold, as wide as a bed. If you hum near it, it hums.',1.5);
L(24.9,Y(3),-23.9,'A pair of boots. One\'s where it fell. The other has been put down as if it were asleep.',1.3);
L(19.2,F4,-9.6,'A lemon tree in a tub, wearing a scarf. Four lemons, and somebody has counted them on the tub in chalk.',1.4);
L(23.4,F4,-22.9,'A telescope, pointed at a bit of sky that looks like all the rest of it. The notebook says "6:52, going. 6:58, going. 7:10, gone. Hello."',1.4);
// where the train is at a given moment: out, three stops, and back. The picture and the sound both ask here
{const TR=W.TRAIN,st=[0,.27,.62,1],P=56;W.trainAt=t=>{const k=t%P,leg=k<P/2?k:P-k,f=Math.max(0,Math.min(1,leg/(P/2)))*3,i=Math.min(2,f|0),e=Math.max(0,Math.min(1,(f-i)*1.45));return TR.x0+(st[i]+(st[i+1]-st[i])*e*e*(3-2*e))*(TR.x1-TR.x0-1)}}
if(typeof module!=='undefined')module.exports=W;
})(typeof window!=='undefined'?window:globalThis);
