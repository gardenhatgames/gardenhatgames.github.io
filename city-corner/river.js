// The second part of the city: through the arch, a street with a laundry, a cinema and a barber, then the river,
// its bridge and the path beside it, and on the far bank a glasshouse and a boathouse. Built from the same pieces as world.js.
(function(root){
'use strict';
const W=root.WORLD||require('./world.js'),{F0,F1,F2,LAMPS,ROOMS,OUT,N,LINK,SPOTS,GLASS,BOX,KIT}=W;
const {B,deco,IN,put,wall,slab,lamp,sign,signW,hang,shelf,pot,table,chair,seat,bench,rail,stair,tower,tree,hedge,post,L,rnd,pick,rr,three,wire,GOODS,NIGHTW,ST,RUN}=KIT;
const QY=F0-ST*17,WL=-3.42,BED=-4.2;                        // the path by the water, the water, the river bed

/* ================= the ground ================= */
const road=(x0,x1,y)=>{B(x0,y,-4,x1,0,4,0x5b5f68,{cell:2,ground:1});for(const s of[-1,1]){B(x0,y,4*s,x1,F0,7.3*s,0xcdc3b3,{cell:1.7,ground:1});deco(x0,F0-.02,4*s,x1,F0+.012,4.22*s,0xe6dece,{cell:3});for(let x=x0;x<x1;x+=1.75)deco(x,F0,4.3*s,x+.03,F0+.006,7*s,0xb9ae9d,{ns:1})}for(let x=x0+.8;x<x1-1.7;x+=3.4)if(!(x>67.5&&x<73)&&!(x>93.5&&x<99))deco(x,0,-.07,x+1.7,.012,.07,0xe9e2cf,{ns:1})};
road(40,76,-4.6);road(76,92,-.42);road(92,134,-4.6);
for(const X of[71,97])for(let i=0;i<8;i++)deco(X-1.4,0,-3.72+i*.98,X+1.4,.013,-3.72+i*.98+.52,0xf1ead9,{ns:1});
const stone=0xa99d8c,stoneD=0x94887a,grass=0x7da659;
B(40,-4.6,-22,74,F0-.01,-7.3,stone,{cell:2.4});B(40,-4.6,7.3,74,F0-.01,20,stone,{cell:2.4});
B(74,-4.6,-8.5,76,F0,-7.3,stone,{cell:2});B(74,-4.6,7.3,76,F0,8.5,stone,{cell:2});                     // where the steps begin
for(const s of[-1,1])for(let i=0;i<17;i++){const z=s*(8.5+i*RUN),t=F0-ST*(i+1);B(74,-4.6,z,76,t,z+s*RUN,i%2?0xb9ae9c:0xb0a593,{ground:1,cell:2})}
const qz=8.5+17*RUN;                                                                                     // 13.26
B(74,-4.6,-70,80,QY,-qz,0xc9b792,{cell:1.8,ground:1});B(76,-4.6,-qz,80,QY,qz,0xc9b792,{cell:1.8,ground:1});B(74,-4.6,qz,80,QY,40,0xc9b792,{cell:1.8,ground:1});
for(let i=0;i<3;i++)for(const[a,b]of[[-70,-20],[20,40],[-20,20]])B(80+i*.6,-4.6,a,80.6+i*.6,QY-.345*(i+1),b,[0xa79d8c,0x968c7c,0x857c6e][i],{cell:2.4,ground:1});
B(81.8,-5,-70,92,BED,40,0x6d6a58,{cell:4,ground:1});
B(92,-4.6,-22,134,F0-.01,-7.3,stone,{cell:2.4});B(94,-4.6,7.3,134,F0-.01,20,stone,{cell:2.4});B(92,-4.6,7.3,94,F0,8.5,stone,{cell:2});
for(let i=0;i<17;i++){const z=8.5+i*RUN,t=F0-ST*(i+1);B(92,-4.6,z,94,t,z+RUN,i%2?0xb9ae9c:0xb0a593,{ground:1,cell:2})}B(92,-4.6,qz,94,QY,20,0xb0a593,{cell:2,ground:1});
B(92,-4.6,-70,134,-1.4,-22,grass,{cell:4});B(92,-4.6,20,134,-.6,40,grass,{cell:4});
deco(80,WL-.02,-70,92,WL,40,0x5f9aa0,{water:1});
W.RIVER={x0:80,x1:92,z0:-88,z1:40,y:WL,bed:BED,path:QY};W.WATERS=[[80,92,-88,40,WL]];
// the bridge over it: parapets, arches, lamps
const cream=0xe3d6bf;
for(const s of[-1,1]){const z=7*s;B(75.4,F0,z,92.6,F0+.92,z+.3*s,0xc4b69e,{cell:1.6});B(75.3,F0+.92,z-.05*s,92.7,F0+1.02,z+.35*s,cream,{cell:3,nocam:1});
 for(const x of[75.6,81.2,86.8,92.4]){B(x-.28,F0,z-.04*s,x+.28,F0+1.18,z+.36*s,cream,{cell:3,nocam:1})}
 for(let i=0;i<15;i++){const u=(i+.5)/15*2-1,h=2.1*Math.pow(Math.abs(u),3);deco(86+u*6-.42,-.42-h,z,86+u*6+.42,-.36,z+.24*s,0xb7a98f)}
 for(let i=0;i<5;i++){const u=(i+.5)/5*2-1,h=.5*u*u;deco(78+u*2-.42,-.42-h,z,78+u*2+.42,-.36,z+.24*s,0xb7a98f)}
 deco(75.4,-.42,z,92.6,F0+.02,z+.26*s,0xcabda5,{cell:2.4});
 for(const x of[78.4,84,89.6]){deco(x-.05,F0+1,z+.1*s,x+.05,F0+2.7,z+.2*s,0x34423f);deco(x-.15,F0+2.7,z,x+.15,F0+3.02,z+.3*s,0xf5dfa6,{glow:0xffd27a,gk:2.8});LAMPS.push({x,y:F0+2.8,z:z*.9,c:0xffc06a,p:1.15,r:7})}}
deco(76,-.44,-7,92,-.41,7,0x8f8475,{cell:2});LAMPS.push({x:78,y:-.9,z:0,c:0xffb45a,p:.9,r:6});deco(77.85,-.62,-.15,78.15,-.44,.15,0xf5dfa6,{glow:0xffd27a,gk:2.6});
// railings along the drop
const iron=0x3b7567,R=(ax,u0,u1,t,y=F0)=>rail(ax,u0,u1,t,y,iron);
R('z',-21.8,-8.5,74.06);R('z',-8.5,-7.3,75.94);R('z',7.3,8.5,75.94);R('z',8.5,19.8,74.06);R('z',-21.8,-7.3,92.06);R('z',7.3,8.5,92.06);R('z',8.5,19.8,94.06);
for(const s of[-1,1])for(let i=0;i<17;i+=2){const z=s*(8.5+(i+.5)*RUN),t=F0-ST*(i+1);deco(75.9,t,z-.02,75.94,t+.9,z+.02,iron);deco(75.88,t+.86,z-RUN,75.96,t+.95,z+RUN,iron)}
for(const s of[-1,1])put('z',Math.min(s*8.5,s*qz),Math.max(s*8.5,s*qz),75.9,75.96,QY,F0+.6,0,{hide:1,nocam:1}); // you go down the steps, not off the side

/* ================= the laundry, and the flat above it ================= */
const Cout={c:0xa9bfa6},suds={c:0x3f7f93},washIn={c:0xe9efe6,in:1,dado:0x8fb8c4},adIn={c:0xe4c7b4,in:1},stairIn={c:0xefe4cf,in:1,dado:0xb98a94};
slab([[40.25,48.85,-16.75,-7.25]],F0-.02,F0+.005,0xb7c4c2,IN);slab([[49.05,51.75,-16.75,-7.25]],F0-.02,F0+.005,0xb9a79b,IN);
for(let i=0;i<7;i++)for(let j=0;j<8;j++)if((i+j)%2)deco(40.25+i*1.23,F0,-16.75+j*1.187,40.25+(i+1)*1.23,F0+.008,-16.75+(j+1)*1.187,0x93a7a8,{in:1,ns:1});
wall('x',40,49,-7.25,-7,F0,F1,[{a:40.8,b:43.6,lo:.6,hi:2.7,win:1},{a:44.2,b:45.7,hi:2.45,door:0xe6d27a,name:'the laundry',swing:-1,glass:1},{a:46.3,b:48.4,lo:.6,hi:2.7,win:1}],washIn,suds);
wall('x',49,52,-7.25,-7,F0,F1,[{a:50.2,b:51.6,hi:2.45,door:0x7a4a5a,name:'the laundry stairs',swing:-1}],stairIn,Cout);
wall('z',-16.75,-7.25,48.85,49.05,F0,F1,[],washIn,stairIn);
wall('x',40,49,-17,-16.75,F0,F1,[],Cout,washIn);wall('x',49,52,-17,-16.75,F0,F2,[],Cout,stairIn);
wall('z',-16.75,-7.25,40,40.25,F0,F1,[],Cout,washIn);wall('z',-16.75,-7.25,51.75,52,F0,F2,[],stairIn,Cout);
slab([[40.25,48.95,-16.75,-7.25],[49.05,51.75,-16.75,-15]],F1-.27,F1-.13,0xf4ecd9,IN);slab([[40.25,48.95,-16.75,-7.25]],F1-.13,F1,0x9a6a48,IN);slab([[49.05,51.75,-16.75,-15]],F1-.13,F1,0xb9a79b,IN);
wall('x',40,49,-7.25,-7,F1,F2,[{a:41,b:42.9,lo:.7,hi:2.5,win:1},{a:44,b:45.9,lo:.7,hi:2.5,win:1},{a:46.7,b:48.3,lo:.7,hi:2.5,win:1}],adIn,Cout);
wall('x',49,52,-7.25,-7,F1,F2,[{a:49.8,b:51.2,lo:.7,hi:2.5,win:1}],stairIn,Cout);
wall('x',40,49,-17,-16.75,F1,F2,[],Cout,adIn);wall('z',-16.75,-7.25,40,40.25,F1,F2,[],Cout,adIn);
wall('z',-16.75,-7.25,48.85,49.05,F1,F2-.15,[{a:-16.5,b:-15.2,hi:2.4,door:0x4f6f8a,name:'the flat over the laundry',swing:-1}],adIn,stairIn);
stair(49.05,50.5,-9.4,-1,F0,0xb98b5e,0xe3d6bd);rail('x',50.5,51.75,-14.96,F1,0x7a4a5a,IN);
for(let i=0;i<20;i+=2){const a=-9.4-(i+.5)*RUN,t=F0+ST*(i+1);deco(50.44,t,a-.018,50.476,t+.9,a+.018,0x7a4a5a,IN);deco(50.42,t+.86,a-RUN,50.49,t+.95,a+RUN,0x7a4a5a,IN)}
slab([[40.25,51.75,-16.75,-7.25]],F2-.27,F2-.13,0xf4ecd9,IN);B(40,F2-.13,-17,52,F2,-7,0xa8937a,{cell:3});
B(40,F2,-7.25,52,F2+.8,-7,0xa9bfa6,{cell:3});B(40,F2,-17,40.25,F2+.8,-7.25,0xa9bfa6,{cell:3});B(51.75,F2,-17,52,F2+.8,-7.25,0xa9bfa6,{cell:3});
for(const y of[F1-.12,F2-.15])deco(39.95,y,-7.02,52.05,y+.22,-6.9,0xf3e6cd,{cell:3});deco(39.95,F2+.8,-7.3,52.05,F2+.88,-6.95,0xf3e6cd,{cell:3});
sign('LAUNDRY',44.95-signW('LAUNDRY',.095)/2,F1-.63,-7,.095,0xf7f1e0);
for(let i=0;i<8;i++){const x=41+i*.9;deco(x,F2+.95,-11,x+.55+(i%3)*.12,F2+1.9+(i%2)*.15,-10.97,[0xf6f0e2,0x9cc3c9,0xf6f0e2,0xe0a9a0][i%4],{cloth:1})}deco(40.6,F2+2.0,-11,48.6,F2+2.03,-10.97,0x4a4038);for(const x of[40.6,48.5])deco(x,F2,-11.03,x+.08,F2+2.1,-10.95,0x7d5a3c);
// inside: a wall of round windows, a long table, warm lamps
lamp(43,F0+2.7,-10,0xfff0d8,1,7);lamp(46.5,F0+2.7,-14,0xfff0d8,1,7);lamp(50.9,F0+2.9,-9,0xffe2b8,.8,6);lamp(50.6,F1+2.8,-13,0xffe2b8,.9,7);
hang(43,-10,F1-.27,0xfff4dc,.25);hang(46.5,-14,F1-.27,0xfff4dc,.25);hang(50.9,-9,F1+1.6,0xfff0cf,.2);
for(let i=0;i<6;i++){const x=41+i*1.12;B(x,F0,-16.72,x+1,F0+1.15,-15.95,0xf1f1ea,{in:1,nocam:1});for(let k=0;k<12;k++){const a=k/12*Math.PI*2;deco(x+.5+Math.cos(a)*.3-.05,F0+.55+Math.sin(a)*.3-.05,-15.95,x+.5+Math.cos(a)*.3+.05,F0+.55+Math.sin(a)*.3+.05,-15.91,0x8a969a,{in:1,ns:1})}deco(x+.28,F0+.33,-15.95,x+.72,F0+.77,-15.93,[0x9cc3c9,0xd98b6a,0x7f95b0,0xe8d9a8,0xa9b8a0,0xb58a9a][i],{in:1,lit:.5});deco(x+.1,F0+.98,-15.95,x+.9,F0+1.08,-15.92,0x4d6e7c,IN)}
B(43,F0,-13,46.6,F0+.88,-11.9,0xb98b5e,IN);deco(42.95,F0+.88,-13.05,46.65,F0+.94,-11.85,0xe7d6b4,IN);
[[43.3,.5,.34,0xf6f0e2],[44,.45,.2,0x9cc3c9],[44.7,.5,.46,0xf1dfb4],[45.5,.42,.26,0xe0a9a0],[46,.45,.15,0xf6f0e2]].forEach(([x,w,h,c])=>{for(let k=0;k*.07<h;k++)deco(x+k*.004,F0+.94+k*.07,-12.75,x+w,F0+1+k*.07,-12.2,c,{in:1,ns:1})});
B(40.35,F0,-14.8,40.85,F0+.45,-9.2,0x7d5a3c,{in:1,nocam:1});for(let i=0;i<4;i++)seat('wash'+i,40.62,-14.2+i*1.4,F0,0,.45);
shelf(48.4,48.82,-15.4,-10,F0,4,.5,0x8d6a47,{cols:[0xf6f0e2,0x9cc3c9,0xe0a9a0,0xf1dfb4,0xa9b8a0]});
B(41.2,F0,-8.6,42,F0+.5,-7.9,0xc9a06a,{in:1,nocam:1});deco(41.25,F0+.5,-8.55,41.95,F0+.62,-7.95,0xf6f0e2,IN);
deco(40.27,F0+1.5,-13.4,40.3,F0+2.2,-12.5,0x4a4038,IN);deco(40.29,F0+1.55,-13.35,40.32,F0+2.15,-12.55,0xf1e6cb,IN);deco(40.31,F0+1.8,-13.2,40.33,F0+1.84,-12.7,0x3f7f93,IN);
pot(51.3,-14.6,F0,1.1,IN);deco(51.72,F0+1.3,-12.4,51.75,F0+2.1,-11.5,0x4a4038,IN);deco(51.7,F0+1.36,-12.34,51.73,F0+2.04,-11.56,0x9cc3c9,IN);
// upstairs: Adela
lamp(43,F1+1.7,-8.8,0xffc87e,.9,5);lamp(46,F1+2.6,-12.5,0xffd8a0,1,6.5);lamp(41.4,F1+1.4,-14.6,0xffb870,.7,4);
hang(46,-12.5,F2-.27,0xf0c9b0,.5);
B(40.35,F1,-16.7,42.3,F1+.45,-14.8,0x7d5a3c,{in:1,nocam:1});deco(40.4,F1+.45,-16.65,42.25,F1+.62,-14.85,0xb58a9a,IN);deco(40.5,F1+.62,-16.6,41.3,F1+.76,-16.1,0xf6f0e2,IN);
B(40.35,F1,-14.5,40.85,F1+.55,-14,0x7d5a3c,{in:1,nocam:1});deco(40.5,F1+.55,-14.35,40.7,F1+.85,-14.15,0xffcf8f,{in:1,lit:1});
deco(42.6,F1,-13.8,47.4,F1+.012,-9.6,0x4f6f8a,IN);deco(42.8,F1+.012,-13.6,47.2,F1+.018,-9.8,0xc8b48c,IN);deco(43.05,F1+.018,-13.35,46.95,F1+.024,-10.05,0x4f6f8a,IN);
const easy=(x,z,y,f,c)=>{B(x-.42,y,z-.42,x+.42,y+.45,z+.42,c,{in:1,nocam:1});const b=[[-.42,-.42,-.27,.42],[-.42,-.42,.42,-.27],[.27,-.42,.42,.42],[-.42,.27,.42,.42]][f];deco(x+b[0],y+.45,z+b[1],x+b[2],y+1.05,z+b[3],c,IN);for(const s of[-1,1])f%2?deco(x+s*.42-(s>0?.13:0),y+.45,z-.42,x+s*.42+(s>0?0:.13),y+.64,z+.42,c,IN):deco(x-.42,y+.45,z+s*.42-(s>0?.13:0),x+.42,y+.64,z+s*.42+(s>0?0:.13),c,IN)};
easy(41.2,-8.4,F1,0,0xb5633f);seat('adela',41.2,-8.4,F1,0,.47);easy(44,-8.4,F1,2,0x6f8f7a);seat('guest',44,-8.4,F1,2,.47);
table(42.6,-8,F1,.7,.6,0xb98b5e);deco(42.45,F1+.76,-8.1,42.6,F1+.88,-7.95,0xf6f0e2,IN);deco(42.7,F1+.76,-8,42.85,F1+.9,-7.85,0x6f8f7a,IN);
B(47.9,F1,-11.4,48.8,F1+.78,-9.8,0x7d5a3c,IN);deco(48.1,F1+.78,-10.9,48.5,F1+.79,-10.5,0xf6f0e2,IN);deco(48.55,F1+.78,-10.2,48.7,F1+.95,-10,0x3f6f93,IN);chair(47.5,-10.6,F1,0,0x7d5a3c);seat('desk',47.5,-10.6,F1,0);
shelf(43.4,47,-16.72,-16.35,F1,4,.45,0x8d6a47,{cols:[0xd98b3a,0xe0a13a,0xc9703a,0xf1dfb4],full:.85});     // marmalade
// the chair on the wall, with a ribbon on it
{const x=48.83,z=-13.4,y=F1+1.35,c=0x4a2c20;deco(x-.32,y+.45,z-.22,x,y+.5,z+.22,c,IN);deco(x-.05,y+.5,z-.22,x,y+1.05,z+.22,c,IN);for(const i of[-.3,-.05])for(const j of[-.2,.16])deco(x+i,y,z+j,x+i+.04,y+.45,z+j+.04,c,IN);deco(x-.34,y+.3,z-.03,x-.3,y+.62,z+.03,0xc9503f,IN);deco(x-.36,y+.5,z-.1,x-.3,y+.58,z+.1,0xc9503f,IN)}
[[-12.6,1.35,.5,.6,0x7fae5a],[-11.6,1.5,.4,.45,0x9cc3c9],[-10.6,1.35,.6,.5,0xe8b84a],[-9.4,1.45,.4,.55,0xd98b6a]].forEach(([z,y,w,h,c])=>{deco(40.25,F1+y,z,40.28,F1+y+h,z+w,0x4a4038,IN);deco(40.27,F1+y+.05,z+.05,40.3,F1+y+h-.05,z+w-.05,c,IN);deco(40.28,F1+y+.05,z+.05,40.31,F1+y+h*.4,z+w-.05,0xf1e0bd,IN)});
pot(48.4,-7.7,F1,1,IN);pot(40.7,-9.9,F1,.9,IN);

/* ================= the cinema ================= */
const Dout={c:0x7d4660},foy={c:0xe9cf9f,in:1,dado:0x8c3b45},aud={c:0x35505a,in:1,dado:0x5b2a35},DZ=-21,DH=7.6;
slab([[52.25,68.75,-11.45,-7.25]],F0-.02,F0+.005,0x9c4048,IN);slab([[52.25,68.75,DZ+.25,-11.45]],F0-.02,F0+.005,0x6d3038,IN);for(let i=0;i<11;i++)deco(53+i*1.45,F0,-11.3,53.7+i*1.45,F0+.008,-7.4,0x8a3640,{in:1,ns:1});
wall('x',52,69,-7.25,-7,F0,F1,[{a:53.4,b:56.4,lo:.7,hi:2.6,win:1},{a:59.6,b:61.4,hi:2.5,door:0xe8b84a,name:'the cinema',swing:-1,glass:1},{a:64.6,b:67.6,lo:.7,hi:2.6,win:1}],foy,Dout);
wall('x',52,69,-7.25,-7,F1,DH+.6,[],aud,Dout);
wall('z',DZ,-7.25,52,52.25,F0,DH,[],Dout,aud);wall('z',DZ,-7.25,68.75,69,F0,DH,[{a:-10.6,b:-8.4,lo:.8,hi:2.6,win:1}],aud,Dout);wall('x',52,69,DZ,DZ+.25,F0,DH,[],Dout,aud);
wall('x',52.25,68.75,-11.7,-11.45,F0,DH-.4,[{a:55.2,b:56.7,hi:2.4,door:0x5b2a35,name:'the seats',swing:-1},{a:64.3,b:65.8,hi:2.4,door:0x5b2a35,name:'the seats, other side',swing:-1}],aud,foy);
slab([[52.25,68.75,-11.45,-7.25]],3.4,3.55,0xf4e4c4,IN);slab([[52.25,68.75,DZ+.25,-11.7]],DH-.4,DH-.26,0x2c3f48,IN);B(52,DH-.26,DZ,69,DH,-7,0x6b5a62,{cell:4});B(52,DH,-7.25,69,DH+1.3,-7,0x7d4660,{cell:3});B(52,DH,DZ,52.25,DH+.6,-7,0x7d4660,{cell:4});B(68.75,DH,DZ,69,DH+.6,-7,0x7d4660,{cell:4});
deco(51.94,DH+1.3,-7.3,69.06,DH+1.4,-6.94,0xf3e6cd,{cell:3});for(const x of[52.6,57.6,63.4,68.4])deco(x-.22,F1+.2,-7,x+.22,DH+1.3,-6.86,0x93566f,{cell:3});
// the canopy with its bulbs
B(57.6,F1-.55,-7,63.4,F1-.05,-5.2,0xf3e6cd,{nocam:1,cell:2});deco(57.55,F1-.62,-7,63.45,F1-.55,-5.15,0xc9503f);for(let i=0;i<19;i++)deco(57.7+i*.31,F1-.66,-5.26,57.8+i*.31,F1-.56,-5.16,0xf5dfa6,{glow:0xffd27a,gk:3,ns:1});for(let i=0;i<6;i++)for(const x of[57.6,63.3])deco(x,F1-.66,-6.8+i*.3,x+.1,F1-.56,-6.7+i*.3,0xf5dfa6,{glow:0xffd27a,gk:3,ns:1});
sign('THE LANTERN',60.5-signW('THE LANTERN',.115)/2,F1+.47,-7,.115,0xffe9b0);LAMPS.push({x:60.5,y:F1-.8,z:-5.6,c:0xffcf8a,p:1.3,r:6});
[[57.9,0xd98b3a,0x3f6f93],[62.2,0x3f6f93,0xf1dfb4]].forEach(([x,c,d])=>{deco(x,F0+.8,-7,x+.95,F0+2.2,-6.94,0xe8c56a);deco(x+.07,F0+.87,-6.96,x+.88,F0+2.13,-6.92,c,{glow:c,gk:.35});deco(x+.07,F0+.87,-6.93,x+.88,F0+1.35,-6.91,d,{glow:d,gk:.3});deco(x+.35,F0+1.35,-6.93,x+.6,F0+1.75,-6.91,0xf6f0e2,{glow:0xf6f0e2,gk:.3})});
// foyer
lamp(55.5,F0+2.8,-9.4,0xffd48f,1,6);lamp(60.5,F0+2.8,-9.6,0xffd48f,1.1,6);lamp(66,F0+2.8,-9.4,0xffd48f,1,6);for(const x of[55.5,60.5,66])hang(x,-9.4,3.4,0xffe0a6,.2);
B(58.4,F0,-11.3,62.6,F0+1.02,-10.55,0x8c3b45,IN);deco(58.3,F0+1.02,-11.35,62.7,F0+1.08,-10.45,0xe7d6b4,IN);B(59,F0+1.08,-11.3,60.2,F0+1.85,-10.85,0xf1dfb4,{in:1,nocam:1});for(let i=0;i<9;i++)deco(59.06+(i%5)*.21,F0+1.14+(i/5|0)*.16,-10.86,59.24+(i%5)*.21,F0+1.28+(i/5|0)*.16,-10.82,0xfff3cf,{in:1,ns:1});deco(61.4,F0+1.08,-11.1,61.7,F0+1.2,-10.7,0xc9503f,IN);
[[53.2,0x3f6f93,0xe8b84a],[57.2,0x7fae5a,0xf1e0bd],[63.2,0xd98b6a,0x35505a],[66.6,0xa9577a,0xf1dfb4]].forEach(([x,c,d],i)=>{deco(x,F0+1,-11.46,x+.85,F0+2.25,-11.42,0x4a4038,IN);deco(x+.06,F0+1.06,-11.43,x+.79,F0+2.19,-11.4,c,IN);deco(x+.06,F0+1.06,-11.41,x+.79,F0+1.5,-11.39,d,IN);deco(x+.2+.1*i,F0+1.5,-11.41,x+.35+.1*i,F0+1.85,-11.39,0xf6f0e2,IN)});
B(53,F0,-7.95,56.4,F0+.45,-7.35,0x8c3b45,{in:1,nocam:1});seat('foyerA',54,-7.65,F0,3,.45);seat('foyerB',55.4,-7.65,F0,3,.45);pot(68.2,-7.8,F0,1.2,IN);pot(52.7,-10.9,F0,1.1,IN);
// the hall: rows, a stage, the screen
lamp(60.5,F0+4.5,-17.5,0xbcd0e8,.55,9);lamp(54,F0+2.4,-15.5,0xffb870,.55,4.5);lamp(67,F0+2.4,-15.5,0xffb870,.55,4.5);for(const x of[52.3,68.55])for(const z of[-14,-17]){deco(x,F0+2.2,z-.1,x+.15,F0+2.55,z+.1,0xffd08a,{in:1,lit:.9})}
const cols=[0x9c3a40,0x8c3238];[-18,-16.6,-15.2,-13.8].forEach((z,r)=>[[55,58.6],[62.4,66]].forEach(([a,b],k)=>{B(a,F0,z-.24,b,F0+.42,z+.2,cols[r%2],{in:1,nocam:1});const n=6,w=(b-a)/n;for(let i=0;i<n;i++){deco(a+i*w+.03,F0+.42,z-.22,a+(i+1)*w-.03,F0+.48,z+.18,0xb5484c,IN);deco(a+i*w+.02,F0+.42,z+.2,a+(i+1)*w-.02,F0+1.02,z+.28,cols[(r+1)%2],IN)}B(a,F0+.42,z+.2,b,F0+1.02,z+.28,0,{hide:1,nocam:1});for(let i=0;i<=n;i++)deco(a+i*w-.03,F0+.42,z-.2,a+i*w+.03,F0+.66,z+.2,0x4a2c20,{in:1,ns:1});
 for(const i of[1,3,5])seat('film'+(r*6+k*3+(i>>1)),a+(i+.5)*w-(i===5?w:0),z-.02,F0,3,.48)}));
B(54,F0,DZ+.25,67,1,-19.2,0x6b4a34,{in:1,cell:1.2});B(52.94,F0,DZ+.25,53.47,.43,-19.2,0x7d5a3c,IN);B(53.47,F0,DZ+.25,54,.72,-19.2,0x7d5a3c,IN);
deco(56.2,1.55,DZ+.26,64.8,6.55,DZ+.36,0x1f262b,IN);W.SCREEN={x0:56.5,x1:64.5,y0:1.8,y1:6.3,z:DZ+.38};
sign('214',63.95,1.92,DZ+.4,.035,0x6a6f78,1,{in:1,glow:0});for(const x of[55.1,65.2])for(let i=0;i<4;i++)deco(x+i*.17,1,DZ+.28+(i%2)*.06,x+.17+i*.17,6.9,DZ+.4+(i%2)*.06,i%2?0x9c3a40:0x842f36,IN);deco(55,6.5,DZ+.28,66,6.95,DZ+.46,0x9c3a40,IN);

/* ================= the barber ================= */
const Eout={c:0x4f7a62},barIn={c:0xf0e4cd,in:1,dado:0xb5524a};
slab([[40.25,49.75,7.25,15.75]],F0-.02,F0+.005,0xe9e2d0,IN);for(let i=0;i<8;i++)for(let j=0;j<7;j++)if((i+j)%2)deco(40.25+i*1.1875,F0,7.25+j*1.214,40.25+(i+1)*1.1875,F0+.008,7.25+(j+1)*1.214,0x3d4246,{in:1,ns:1});
wall('x',40,50,7,7.25,F0,F1,[{a:40.8,b:43.5,lo:.7,hi:2.7,win:1},{a:44.2,b:45.6,hi:2.45,door:0xc9503f,name:'the barber',swing:1,glass:1},{a:46.3,b:49.2,lo:.7,hi:2.7,win:1}],Eout,barIn);
wall('x',40,50,15.75,16,F0,F1,[],barIn,Eout);wall('z',7.25,15.75,40,40.25,F0,F1,[],Eout,barIn);wall('z',7.25,15.75,49.75,50,F0,F1,[],barIn,Eout);slab([[40.25,49.75,7.25,15.75]],F1-.27,F1-.13,0xf4ecd9,IN);
B(40,F0-.5,16,50,F1,20,0x9c8f84);tower(40,50,7,20,13.6,0xc48f6e,['n'],{base:F1-.13,from:4.5});deco(39.95,F1-.15,6.88,50.05,F1+.1,7.02,0xf3e6cd,{cell:3});
sign('BARBER',44.9+signW('BARBER',.1)/2,F1-.66,7,.1,0xf7e7b9,-1);
for(let i=0;i<9;i++)deco(43.75,F0+1.1+i*.13,6.82,43.93,F0+1.23+i*.13,7,[0xc9503f,0xf6f0e2,0x3f6f93][i%3]);deco(43.72,F0+1,6.8,43.96,F0+1.1,7,0xe8c56a);deco(43.72,F0+2.27,6.8,43.96,F0+2.37,7,0xe8c56a);
lamp(43,F0+2.6,11,0xffe8c4,1.1,6.5);lamp(47.5,F0+2.6,11.5,0xffe8c4,1,6.5);hang(43,11,F1-.27,0xfff4dc,.3);hang(47.5,11.5,F1-.27,0xfff4dc,.3);
B(40.3,F0+.0,9,40.85,F0+.9,14.4,0x7d5a3c,IN);deco(40.28,F0+.9,8.95,40.9,F0+.96,14.45,0xe7d6b4,IN);for(const z of[9.4,12]){deco(40.26,F0+1.15,z,40.32,F0+2.35,z+1.9,0xe8c56a,IN);deco(40.3,F0+1.21,z+.06,40.34,F0+2.29,z+1.84,0xbfd6da,{in:1,lit:.62})}
for(let i=0;i<11;i++)deco(40.42+(i%3)*.12,F0+.96,9.2+i*.46,40.5+(i%3)*.12,F0+1.08+(i%4)*.05,9.28+i*.46,pick([0x9cc3c9,0xe8b84a,0x4f8f6b,0xd98b6a]),{in:1,ns:1});
for(const[z,id]of[[10.3,'cutA'],[12.9,'cutB']]){deco(42.1,F0,z-.2,42.5,F0+.12,z+.2,0x6d7478,IN);deco(42.22,F0+.12,z-.08,42.38,F0+.45,z+.08,0x9aa3a6,IN);B(41.98,F0+.42,z-.3,42.62,F0+.55,z+.3,0x7a2f33,{in:1,nocam:1});deco(42.52,F0+.55,z-.28,42.64,F0+1.2,z+.28,0x7a2f33,IN);for(const s of[-1,1])deco(42,F0+.55,z+s*.3-.04,42.55,F0+.76,z+s*.3+.04,0x9aa3a6,IN);deco(41.6,F0+.12,z-.18,41.72,F0+.2,z+.18,0x9aa3a6,IN);seat(id,42.3,z,F0,2,.55)}
B(49.2,F0,9,49.7,F0+.45,13.4,0x3f5f55,{in:1,nocam:1});deco(49.6,F0+.45,9,49.72,F0+1,13.4,0x3f5f55,IN);for(let i=0;i<3;i++)seat('wait'+i,49.42,9.8+i*1.3,F0,2,.45);
table(47.9,14.6,F0,.8,.7,0xb98b5e);for(let i=0;i<4;i++)deco(47.65+i*.07,F0+.76+i*.02,14.4,47.95+i*.07,F0+.78+i*.02,14.8,[0xc9503f,0xf1dfb4,0x3f6f93,0xe8b84a][i],IN);
B(45.6,F0,15.2,46.8,F0+.95,15.7,0x7d5a3c,IN);deco(45.8,F0+.95,15.3,46.45,F0+1.35,15.6,0x8a5a36,IN);deco(45.86,F0+1.02,15.28,46.12,F0+1.28,15.31,0xf1dfb4,IN);deco(46.2,F0+1.05,15.28,46.38,F0+1.12,15.31,0xe8c56a,IN);   // the radio
[[41.2,.5,.65],[42.4,.6,.5],[43.7,.45,.6],[47.2,.55,.6],[48.4,.5,.5]].forEach(([x,w,h],i)=>{deco(x,F0+1.4,15.71,x+w,F0+1.4+h,15.74,0x4a4038,IN);deco(x+.05,F0+1.45,15.69,x+w-.05,F0+1.35+h,15.72,[0xd9c7a4,0xc9b592,0xe3d3b3][i%3],IN);deco(x+w*.35,F0+1.5,15.68,x+w*.65,F0+1.3+h,15.7,0x5c4a3b,IN)}); // faces, long ago
pot(49.3,8,F0,1,IN);

/* ================= round the street ================= */
{const n=BOX.length;tower(50,61,7,20,14.6,0x9a8fae,['n','e'],{});BOX.length=n} // now the fish shop (west.js)
tower(40,52,-22,-17,11.4,0xb58a72,['s'],{from:8.4});
// a little terrace above the river, and a garden across from it
deco(69,F0-.01,-22,74,F0+.012,-7.3,0xd0c3a8,{cell:1.7,ground:1});B(69,F0,-22.3,74,F0+2.4,-22,0xb5846a,{cell:2.4});tree(70.3,-19.6,1.1,F0,.6);tree(70.1,-11.6,.95,F0,.9);bench(73,-15.4,F0,0,0xa9714a,{},'terrace');pot(69.7,-7.9,F0,1.7);pot(73.3,-20.9,F0,1.5);post(69.8,-8.6,1);
deco(61,F0-.01,7.3,74,F0+.012,20,grass,{cell:1.7,ground:1});deco(64.5,F0,7.3,66.5,F0+.02,15,0xd9c6a0,{cell:1.7});deco(66.5,F0,12.8,73.8,F0+.02,15,0xd9c6a0,{cell:1.7});B(61,F0,20,74,F0+2.4,20.3,0xb5846a,{cell:2.4});
hedge(61.2,64.3,7.5,7.9);hedge(66.7,73.6,7.5,7.9);tree(62.8,16.8,1.4,F0,.5);tree(70.5,18.2,1.2,F0,.6);tree(69.4,10.4,.95,F0,.9);bench(73.1,16.6,F0,0,0xa9714a,{},'garden');
for(let i=0;i<34;i++){const x=rr(61.4,73.4),z=rr(8.4,19.6);if((x>64&&x<67)||(z>12.4&&z<17.6))continue;const h=rr(.1,.24);deco(x,F0,z,x+.05,F0+h,z+.05,0x4f8a4a,{ns:1});deco(x-.03,F0+h,z-.03,x+.08,F0+h+.08,z+.08,pick([0xf6f0e2,0xf0c04a,0xe0607a,0xb58ad0]),{ns:1})}
for(const x of[46,57.2,67.6])post(x,-4.35,1);for(const x of[42.6,53.5,68])post(x,4.35,-1);for(const x of[99.8,110])post(x,-4.35,1);for(const x of[104.4,112.5])post(x,4.35,-1);
for(const x of[48,64]){B(x-.4,F0-.05,4.44,x+.4,F0+.03,4.95,0x6b5138,{ground:1});tree(x,4.7,.78,F0,1.5)}
B(52.6,F0,6.2,53.1,F0+.85,6.65,0x4c7f77,{nocam:1});B(48.2,F0,-6.95,48.8,F0+.6,-6.4,0xc9a06a,{nocam:1});pot(48.5,-6.67,F0+.55,1);pot(40.6,-6.6,F0,1.4,{},0x3f7f93);bench(57,6.3,F0,3,0xa9714a,{},'cinema');

/* ================= the path by the river ================= */
const gr=(x0,x1,z0,z1,y,c=grass)=>B(x0,-4.6,z0,x1,y,z1,c,{cell:2.2,ground:1});
gr(72.4,75,-70,-22.3,QY+.36);gr(70.4,72.4,-70,-22.3,QY+.72,0x74a052);gr(60,70.4,-70,-22.3,QY+1.08,0x6c9a4d);
hedge(68.6,69.3,-70,-22.6,.1);B(68.6,QY+1.08,-70,69.3,QY+2.7,-22.3,0x4f8447,{cell:1.4});for(let i=0;i<68;i++)deco(68.5,QY+2.55,-70+i*.7,69.4,QY+2.7+rr(.02,.3),-69.2+i*.7,pick([0x5b9450,0x4a7c42,0x68a35a]),{ns:1});
B(66,-4.6,20.3,74,F0-.03,40,stone,{cell:2.4});for(let i=0;i<40;i++){const z=rr(20.5,38),y=rr(-2.6,-.6);deco(74,y,z,74.1,y+rr(.2,.5),z+rr(.25,.6),pick([0x4f8447,0x5b9450,0x3f7040]),{ns:1})}
for(let i=0;i<26;i++){const s=i%2?1:-1,z=s*rr(7.6,13),y=rr(-2.6,-.6);deco(73.98,y,z,74.06,y+rr(.2,.5),z+rr(.25,.6),pick([0x4f8447,0x5b9450]),{ns:1})}
tree(73.2,-27.5,1.2,QY+.36,.6);tree(71.6,-35.2,1.5,QY+.72,.4);tree(73.4,-43.6,1.1,QY+.36,.7);tree(71.2,-51,1.4,QY+.72,.5);tree(74,-57,1.2,QY+.36,.6);
bench(75.4,-31,QY,0,0xa9714a,{},'path1');bench(75.4,-45.4,QY,0,0xa9714a,{},'path2');bench(74.7,17.6,QY,0,0xa9714a,{},'path3');
for(const z of[-17.5,-26,-37.5])LAMPS.push({x:76.2,y:QY+2.6,z,c:0xffc06a,p:1.1,r:7}),deco(75.95,QY,z-.05,76.05,QY+2.9,z+.05,0x34423f),deco(75.87,QY+2.7,z-.13,76.13,QY+3,z+.13,0xf5dfa6,{glow:0xffd27a,gk:2.8});
LAMPS.push({x:75.4,y:QY+2.6,z:22,c:0xffc06a,p:1.1,r:7});deco(75.35,QY,21.95,75.45,QY+2.9,22.05,0x34423f);deco(75.27,QY+2.7,21.87,75.53,QY+3,22.13,0xf5dfa6,{glow:0xffd27a,gk:2.8});
const reeds=(x0,x1,z0,z1,n,y)=>{for(let i=0;i<n;i++){const x=rr(x0,x1),z=rr(z0,z1),h=rr(.9,1.7),w=rr(.02,.04);deco(x,y,z,x+w,y+h,z+w,pick([0x7f9a4a,0x6f8c44,0x93a85a]),{ns:1});if(i%4===0)deco(x-.02,y+h-.05,z-.02,x+.06,y+h+.18,z+.06,0x7a5233,{ns:1})}};
reeds(80.1,81.6,-26,-18,60,WL-.3);reeds(80.1,81.7,-46,-35,90,WL-.3);reeds(80.2,81.6,24,34,60,WL-.3);reeds(90.2,91.9,-60,-24,150,WL-.6);reeds(80,81.7,-68,-50,110,WL-.3);
for(let i=0;i<30;i++){const z=rr(-46,-15),x=rr(74.3,75.8);if(Math.abs(z+31)<1.6||Math.abs(z+45.4)<1.6)continue;const h=rr(.1,.24);deco(x,QY,z,x+.05,QY+h,z+.05,0x4f8a4a,{ns:1});deco(x-.03,QY+h,z-.03,x+.08,QY+h+.08,z+.08,pick([0xf6f0e2,0xf0c04a,0xe0607a]),{ns:1})}
for(let i=0;i<14;i++){const x=rr(82.4,91),z=rr(-60,-9)*(i%3?1:-.45),s=rr(.25,.55);deco(x,BED,z,x+s*1.6,WL+rr(.05,.22),z+s*1.3,pick([0x8f8778,0x9b9384,0x7f786b]),{leaf:0})}
// the old gate upstream, standing open; downstream a chain, where the path stops for now
for(const x of[75.2,79.8])deco(x-.07,QY,-48.62,x+.07,QY+1.25,-48.48,0x8d6a47);deco(74.4,QY+.5,-48.58,75.2,QY+.59,-48.52,0xa97b4c);deco(74.4,QY+.95,-48.58,75.2,QY+1.04,-48.52,0xa97b4c);
for(const y of[.35,.7,1.05])deco(75.17,QY+y,-52.2,75.23,QY+y+.09,-48.6,0xa97b4c);for(const z of[-52.2,-50.4,-48.75])deco(75.16,QY+.25,z,75.24,QY+1.2,z+.09,0xa97b4c);
for(const x of[74.4,77,79.7])deco(x-.05,QY,28.5,x+.05,QY+1,28.6,0x34423f);for(let i=0;i<24;i++){const u=i/12%1;deco(74.4+i*.222,QY+.9-.28*Math.sin(Math.PI*u),28.53,74.56+i*.222,QY+.95-.28*Math.sin(Math.PI*u),28.57,0x5a666a,{ns:1})}

/* ================= the far bank: the glasshouse ================= */
const white={c:0xe9efe6},green=0xdfeee2;deco(92.1,F0-.01,-21.8,126,F0+.012,-7.3,grass,{cell:1.8,ground:1});deco(101,F0,-8.6,103.1,F0+.02,-7.3,0xd9c6a0);
const panes=(a,b,n,lo,hi)=>{const o=[],w=(b-a)/n;for(let i=0;i<n;i++)o.push({a:a+i*w+.1,b:a+(i+1)*w-.1,lo,hi,win:1,frame:0xf1f6ee});return o};
wall('x',96,108,-8.7,-8.5,F0,3.3,[...panes(96.1,101.2,3,.5,2.9),{a:101.3,b:102.8,hi:2.4,door:0x4f8f6b,name:'the glasshouse',swing:-1,glass:1,frame:0xf1f6ee},...panes(102.9,107.9,3,.5,2.9)],white,white);
wall('x',96,108,-18.2,-18,F0,3.3,panes(96.1,107.9,7,.5,2.9),white,white);wall('z',-18,-8.7,96,96.2,F0,3.3,panes(-17.9,-8.8,5,.5,2.9),white,white);wall('z',-18,-8.7,107.8,108,F0,3.3,panes(-17.9,-8.8,5,.5,2.9),white,white);
for(let i=0;i<=6;i++){const x=96.1+i*1.967;deco(x-.05,3.25,-18.2,x+.05,3.35,-8.5,0xf1f6ee);deco(x-.05,3.3,-16,x+.05,4.5,-15.9,0xf1f6ee);deco(x-.05,3.3,-10.8,x+.05,4.5,-10.7,0xf1f6ee);deco(x-.05,4.45,-16,x+.05,4.55,-10.7,0xf1f6ee)}for(const z of[-15.95,-13.35,-10.75])deco(96,4.45,z-.05,108,4.55,z+.05,0xf1f6ee);
for(const g of[{x0:96,x1:108,y0:4.49,y1:4.51,z0:-16,z1:-10.7},{x0:96,x1:108,y0:3.29,y1:3.31,z0:-18.2,z1:-16},{x0:96,x1:108,y0:3.29,y1:3.31,z0:-10.7,z1:-8.5}]){GLASS.push(Object.assign({flat:1},g));BOX.push(Object.assign({hide:1,nocam:1},g))}for(const z of[-16,-10.7])GLASS.push({x0:96,x1:108,y0:3.3,y1:4.5,z0:z-.02,z1:z+.02});
deco(96.2,F0,-18,107.8,F0+.02,-8.7,0xb59f7d,{cell:1.5});deco(101,F0+.02,-17.4,103,F0+.03,-8.7,0xd3c4a5);
const frond=(x,z,y,s,n,cs)=>{for(let i=0;i<n;i++){const a=i*2.4,r=s*(.15+.5*((i*7)%5)/5),h=s*rr(.3,1);deco(x+Math.cos(a)*r-.09*s,y+h*.35,z+Math.sin(a)*r-.09*s,x+Math.cos(a)*r+.13*s,y+h,z+Math.sin(a)*r+.13*s,pick(cs),{ns:1})}};const GR=[0x4f8a4a,0x6aa356,0x3f7345,0x86b562,0x5f9a6a];
for(const[x0,x1,z0,z1]of[[96.2,100.2,-18,-15.6],[103.8,107.8,-18,-15.6],[96.2,97.6,-14.6,-9.4],[106.4,107.8,-14.6,-9.4]]){B(x0,F0,z0,x1,F0+.6,z1,0x8d6a47,{nocam:1});deco(x0+.06,F0+.6,z0+.06,x1-.06,F0+.62,z1-.06,0x4f3b2c);const X=x1-x0>z1-z0,n=Math.round((X?x1-x0:z1-z0)/.75);for(let i=0;i<n;i++)frond(X?x0+.4+i*.75:(x0+x1)/2,X?(z0+z1)/2:z0+.4+i*.75,F0+.6,.95,10,GR);}
B(98.9,F0,-12.6,100.2,F0+.82,-10,0xa97b4c,{nocam:1});for(let i=0;i<10;i++)pot(99.2+(i%2)*.65,-12.3+(i>>1)*.5,F0+.82,.55);
B(104.4,F0,-12.9,105.2,F0+.7,-12.1,0xb5633f,{nocam:1});B(104.72,F0+.7,-12.58,104.88,F0+1.6,-12.42,0x7b5a40,{nocam:1});frond(104.8,-12.5,F0+1.35,1.25,22,[0x3f7a45,0x4f8f4a,0x356b3f]);deco(105.12,F0+1.75,-12.05,105.28,F0+1.91,-11.89,0xf08a24,{glow:0xf08a24,gk:.25}); // the orange
bench(104.6,-10.1,F0,3,0x4f8f6b,{},'glass');for(const x of[98,106])LAMPS.push({x,y:3.1,z:-13,c:0xffd9a0,p:1.1,r:7}),deco(x-.12,2.85,-13.12,x+.12,3.1,-12.88,0xf5dfa6,{glow:0xffd27a,gk:2.4});LAMPS.push({x:102,y:3.1,z:-10,c:0xffd9a0,p:.9,r:6});
hedge(93,100.6,-7.85,-7.5,.6);hedge(103.5,113.8,-7.85,-7.5,.6);tree(94.2,-19.6,1.3,F0,.6);tree(110.6,-18.6,1.5,F0,.4);tree(111.8,-11.4,1.1,F0,.8);for(let i=0;i<5;i++){bed(92.9+0,95.2,-10.4-i*1.5,-9.6-i*1.5)}
function bed(x0,x1,z0,z1){B(x0,F0,z0,x1,F0+.22,z1,0x6b4f39,{nocam:1});for(let i=0;i<7;i++)frond(x0+.2+i*.32,(z0+z1)/2,F0+.2,.32,4,GR)}
B(92,F0,-22.3,134,F0+2.2,-22,0xb5846a,{cell:2.4});B(94,F0,19.7,118,F0+2.2,20,0xb5846a,{cell:2.4});B(52,F0,-22.3,69,F0+2.4,-21,0x8a7a6c,{cell:3});

/* ================= the boathouse, and its jetty ================= */
const Gout={c:0x9a4f3c},gIn={c:0xc9a273,in:1},GH=5;deco(94,F0-.01,7.3,126,F0+.012,20,0xb9aa8c,{cell:1.8,ground:1});
slab([[96.25,107.75,8.05,17.75]],F0-.02,F0+.02,0xa58660,IN);for(let i=1;i<20;i++)deco(96.25+i*.58,F0,8.05,96.275+i*.58,F0+.024,17.75,0x86694a,{in:1,ns:1});
wall('x',96,108,7.8,8.05,F0,GH,[{a:97,b:99.8,lo:.8,hi:2.8,win:1},{a:101,b:102.8,hi:2.7,door:0xe9dcc3,name:'the boathouse',swing:1},{a:104,b:106.8,lo:.8,hi:2.8,win:1}],Gout,gIn);
wall('x',96,108,17.75,18,F0,GH,[],gIn,Gout);wall('z',8.05,17.75,96,96.25,F0,GH,[{a:10,b:13,lo:.8,hi:2.8,win:1}],Gout,gIn);wall('z',8.05,17.75,107.75,108,F0,GH,[],gIn,Gout);
slab([[96.25,107.75,8.05,17.75]],GH-.27,GH-.13,0xb58f62,IN);for(let i=0;i<5;i++)deco(96.25,GH-.5,9+i*2,107.75,GH-.27,9.18+i*2,0x86694a,IN);
B(95.7,GH-.13,7.5,108.3,GH+.05,18.3,0x5d4a42,{cell:3});B(96.6,GH+.05,9.4,107.4,GH+.7,16.4,0x6b554b,{cell:3});B(97.4,GH+.7,11.2,106.6,GH+1.25,14.6,0x75604f,{cell:3});
for(let i=0;i<13;i++)deco(96+i*.98,F0,7.74,96.05+i*.98,GH-.13,7.8,0x874434,{ns:1});sign('BOATS',101.9+signW('BOATS',.14)/2,F0+3.4,7.76,.14,0xf7e7b9,-1);
const boat=(x,z,y,l,c,o={},c2=0xe7d6b4)=>{const w=.62;for(let i=0;i<9;i++){const u=(i+.5)/9*2-1,k=w*Math.sqrt(Math.max(.05,1-Math.pow(Math.abs(u),2.6))),r=.14*u*u,a=z+u*l/2-l/18,b=a+l/9+.002;deco(x-k,y+.06+r*.5,a,x+k,y+.12+r*.5,b,0xa97b4c,o);for(const s of[-1,1])deco(x+s*k-.035,y+.04+r*.5,a,x+s*k+.035,y+.46+r,b,c,o);}for(const u of[-.45,.05,.5])deco(x-w*.95,y+.32,z+u*l/2-.1,x+w*.95,y+.37,z+u*l/2+.1,c2,o);deco(x-.04,y+.1,z-l/2-.05,x+.04,y+.66,z-l/2+.12,c,o)};
lamp(99,F0+3.2,12.5,0xffd8a0,1.1,7);lamp(104.8,F0+3.2,12.5,0xffd8a0,1.1,7);for(const x of[99,104.8])hang(x,12.5,GH-.27,0xffe0a6,1.2);
boat(104.8,12.6,F0+.72,4.4,0x3f6f93,IN);for(const z of[11.3,13.9]){B(104.1,F0,z-.08,105.5,F0+.74,z+.08,0x8d6a47,{in:1,nocam:1})}B(104.1,F0+.6,10.4,105.5,F0+1.2,14.8,0,{hide:1,nocam:1});
B(96.4,F0,14.6,99.8,F0+.9,15.5,0x7d5a3c,IN);deco(96.35,F0+.9,14.55,99.85,F0+.96,15.55,0xc79a5e,IN);for(let i=0;i<8;i++)deco(96.6+i*.38,F0+.96,14.8+(i%3)*.15,96.75+i*.38,F0+1.02+(i%4)*.07,15+(i%3)*.15,pick([0xc0c4c4,0xb5633f,0x3f4d52,0xe8b84a]),{in:1,ns:1});
for(let i=0;i<5;i++){deco(100.6+i*.5,F0,17.55,100.66+i*.5,F0+2.6,17.62,0xb98b5e,IN);deco(100.55+i*.5,F0+2.1,17.55,100.72+i*.5,F0+2.75,17.62,0x3f6f93,IN)}
for(let i=0;i<12;i++){const a=i/12*Math.PI*2;deco(97.9+Math.cos(a)*.42-.1,F0+2+Math.sin(a)*.42-.1,17.66,97.9+Math.cos(a)*.42+.1,F0+2+Math.sin(a)*.42+.1,17.75,i%3?0xf6f0e2:0xc9503f,IN)}
chair(98.2,9.6,F0,1,0x7d5a3c);seat('stove',98.2,9.6,F0,1);B(97.7,F0,11.4,98.7,F0+.8,12.1,0x35353a,{in:1,nocam:1});deco(97.9,F0+.25,11.36,98.5,F0+.6,11.4,0xff9a3c,{in:1,lit:1.1});deco(98.1,F0+.8,11.65,98.3,GH-.27,11.85,0x35353a,IN);
B(106.6,F0,15.6,107.6,F0+1.1,17.5,0x8d6a47,{in:1,nocam:1});for(let i=0;i<6;i++)deco(106.7+(i%3)*.28,F0+1.1,15.8+(i>>1)*.5,106.9+(i%3)*.28,F0+1.3,16.1+(i>>1)*.5,pick([0xc9a06a,0xe7d6b4,0x4f7f77]),{in:1,ns:1});
// jetty, Patience, a rowing boat, the bell
B(88,QY-.16,qz,92,QY,20,0xb58d63,{cell:1.4});for(let i=0;i<17;i++)deco(88,QY,qz+.1+i*.4,92,QY+.006,qz+.13+i*.4,0x8d6a47,{ns:1});for(const x of[88.15,91.6])for(const z of[13.6,16.6,19.7])B(x-.09,BED,z-.09,x+.09,QY+.35,z+.09,0x6b5138,{nocam:1});
boat(87.1,16.6,WL-.12,5.2,0x4f8f6b,{ns:1});boat(87.3,22.6,WL-.12,3.8,0xc9503f,{ns:1});boat(82.9,18.5,WL-.12,3.8,0x35507a,{ns:1});
B(92.7,F0-ST*17,19.3,92.86,F0+.2-.5,19.46,0x6b5138,{nocam:1});deco(92.2,-.35,19.33,92.86,-.25,19.43,0x6b5138);deco(92.2,-.68,19.24,92.42,-.42,19.52,0xe8c56a);W.BELL=[92.3,-.5,19.4];
B(90.4,QY,18.8,91.5,QY+.42,19.5,0x8d6a47,{nocam:1});seat('jetty',90.95,19.1,QY,2,.42);
tower(109,116,9,20,8.8,0xc2a27c,['n','w'],{from:1.6});tower(113.4,122,-21,-9,9.6,0x9fb0a0,['s','w'],{from:1.6});tree(110.6,8.4,.9,F0,1);

/* ================= the way to the town, and what you see from here ================= */
B(118,F0-1,-40,124,10.5,-7,0xa8937f,{cell:3});B(118,F0-1,7,124,10.5,40,0xa8937f,{cell:3});B(118,5.4,-7,124,10.5,7,0xa8937f,{cell:3});deco(117.8,10.5,-40,124.2,11.4,40,0xc4b096,{cell:4});
for(const z of[-7,7])deco(117.85,F0,z-.4,118.2,5.4,z+.4,0xd6c4a8,{cell:3});deco(117.85,5,-7,118.2,5.6,7,0xd6c4a8,{cell:3});for(const s of[-1,1])for(let i=0;i<3;i++){const z=s*(12.5+i*9.5);deco(117.94,F0+.6,z-2.6,118,6.6,z+2.6,0x7d6d60,{cell:3});deco(117.94,6.6,z-1.8,118,7.7,z+1.8,0x7d6d60)}
deco(121,0,-7,134,5.4,-6.96,0x2b2d35);deco(121,0,6.96,134,5.4,7,0x2b2d35);deco(121,5.3,-7,134,5.4,7,0x23252c);B(133,-.5,-7,134,5.4,7,0x191b21,{glow:0x15171c,gk:1});LAMPS.push({x:120.5,y:4.8,z:0,c:0xffb45a,p:.7,r:7});
deco(114.86,F0+1.9,-6.7,114.94,F0+2.5,-5.2,0xf6f0e2,{ns:1});deco(114.86,F0,-6,114.94,F0+1.9,-5.9,0x34423f);deco(114.84,F0+2.15,-6.4,114.86,F0+2.22,-5.5,0x35507a,{ns:1});
const FAR={far:1,ns:1,cell:30};
B(-120,-3,-110,60,-1.75,110,0x9c958c,{far:1,ns:1,cell:60,nocam:1});deco(-120,-3,-262,60,-1.76,-110,0x8fa06c,{far:1,ns:1,cell:60});B(134,-3,-262,260,-1.4,150,0x8fa06c,{far:1,ns:1,cell:60,nocam:1});deco(60,-6,40,80,QY-.05,130,0xb8a98d,FAR);deco(92,-6,40,134,-.6,130,0x7da659,FAR);
deco(80,-6,40,92,BED,130,0x6d6a58,FAR);W.WATERFAR=[80,92,-88,130];
const far=(x,z,w,h,c)=>{deco(x-w,-1,z-w,x+w,h,z+w,c,FAR);const cx=x-43,nx=Math.abs(cx)>Math.abs(z);for(let k=0;k<5;k++){const y=rr(4,Math.max(5,h-2)),q=rr(-w,w-1),g={far:1,ns:1,cell:30,glow:0xffc46b,gk:.8};if(nx)deco(x-Math.sign(cx)*(w+.1),y,z+q,x-Math.sign(cx)*w,y+1.5,z+q+1,0x9aa0a8,g);else deco(x+q,y,z-Math.sign(z)*(w+.1),x+q+1,y+1.5,z-Math.sign(z)*w,0x9aa0a8,g)}};
for(let i=0;i<52;i++){const a=i/52*Math.PI*2+rr(-.04,.04),r=rr(64,96),x=43+Math.cos(a)*(r+44),z=Math.sin(a)*r,w=rr(5,10),h=rr(9,26);if(x>56&&x<104&&Math.abs(z)>20||x>112||x>30&&z<-50)continue;far(x,z,w,h,pick([0xb9b3ae,0xa9aeb5,0xc2b2a2,0xb1a7ad]))}
for(const[x,z,w,h]of[[52,-34,5,9],[54,-48,6,12],[50,-62,6,10],[56,33,6,9],[60,48,6,12],[106,34,6,8],[104,50,7,11]])far(x,z,w,h,pick([0xc2a27c,0xb58a72,0xa3a78e,0xb7a6a0]));
// hills upstream, with a thin white line down them; more hills to the east, and a town on one of them
const hill=(x,z,w,h,c)=>{for(let i=0;i<4;i++){const k=1-i*.23;deco(x-w*k,-2,z-w*k*.8,x+w*k,h*(i+1)/4,z+w*k*.8,c[i%c.length],FAR)}},HG=[0x7f9a62,0x8aa56c,0x95ae78,0xa3b888];
hill(22,-150,24,19,HG);hill(176,-128,30,24,HG);hill(64,-238,34,34,HG);hill(128,-244,36,40,HG);hill(-20,-190,34,26,HG);hill(196,-196,36,32,HG);
hill(190,-46,34,19,HG);hill(196,26,30,12,HG);hill(178,78,30,16,HG);
/* ================= names, points, places to be ================= */
const add=(id,say,x0,x1,z0,z1,y0,y1,fl,top)=>ROOMS.push({id,say,x0,x1,z0,z1,y0,y1,fl,top});
add('laundry','in the laundry',40.12,48.95,-16.9,-7.12,-.3,3.4,F0,3.4);add('stairsC','on the laundry stairs',48.95,51.9,-16.9,-7.12,-.3,7,F0,99);add('adela','upstairs over the laundry',40.12,48.95,-16.9,-7.12,3.4,7,F1,6.85);
add('foyer','at the cinema',52.12,68.9,-11.58,-7.12,-.3,3.4,F0,3.4);add('cinema','in the cinema',52.12,68.9,DZ+.1,-11.58,-.3,7.4,F0,7.2);add('barber','at the barber\'s',40.12,49.9,7.12,15.9,-.3,3.4,F0,3.4);add('boathouse','in the boathouse',96.12,107.9,7.92,17.9,-.3,4.8,F0,4.73);
OUT.push({id:'glasshouse',say:'in the glasshouse',x0:96,x1:108,z0:-18.2,z1:-8.5,y0:-.3,y1:4},{id:'riverbridge',say:'on the river bridge',x0:75.4,x1:92.6,z0:-7.2,z1:7.2,y0:-.2,y1:4},{id:'jettyplace',say:'down on the jetty',x0:87.5,x1:94,z0:8.5,z1:20.4,y0:-3.2,y1:.1},{id:'river',say:'down by the river',x0:69,x1:92,z0:-88,z1:40,y0:-5,y1:-.2},{id:'terrace',say:'up on the terrace by the river',x0:69,x1:74,z0:-22,z1:-7.3,y0:-.2,y1:3},{id:'garden',say:'in the garden by the river',x0:61,x1:74,z0:7.3,z1:20,y0:-.2,y1:3});
Object.assign(N,three({
 n6:[42.5,-5.7],n7:[44.95,-5.6],n8:[50.9,-5.6],n9:[60.5,-5.7],n10:[71,-5.7],n11:[75,-5.7],n11b:[84,-5.6],n12:[93.5,-5.7],n12b:[97,-5.7],n13:[102.05,-5.7],nEndE:[128,-5.7],
 s6:[44.9,5.6],s7:[65.5,5.6],s7b:[71,5.6],s8:[75,5.7],s8b:[84,5.6],s9:[93,5.7],s9b:[97,5.6],s10:[101.9,5.6],sEndE:[128,5.6],
 yN:[71,-4.5],yS:[71,4.5],zN:[97,-4.5],zS:[97,4.5],
 l1:[44.95,-8.6],l2:[44.9,-10.8],l3:[42,-11.6],l4:[42,-14.4],l5:[47.6,-14.4],l6:[47.6,-10.8],
 d1:[50.9,-8.3],d2:[49.8,-8.5],d3:[49.8,-15.85,F1],a1:[47.9,-15.6,F1],a2:[45,-14,F1],a3:[43.9,-10.2,F1],a4:[46.6,-9.6,F1],
 k1:[60.5,-8.6],k2:[56,-9.3],k3:[55.95,-12.8],k2b:[65,-9.3],k3b:[65.05,-12.8],k4:[60.5,-12.8],k5:[60.5,-15.9],k7:[60.5,-18.72],t1:[52.55,-18.72],t2:[52.96,-20,.43],t3:[55.2,-20,1],t0:[63,-11,F0],
 e1:[44.9,8.6],e2:[44.9,11.6],e3:[44.7,14.2],e4:[47.6,12],
 q1:[75,-8],q2:[75,-14,QY],q3:[78,-15,QY],q4:[78,-25,QY],q4b:[77.6,-33,QY],q5:[77.6,-40,QY],q6:[77.6,-46.4,QY],q7:[78,0,QY],q8:[78,15,QY],q9:[75,14,QY],q10:[75,8],q11:[77.4,20,QY],q12:[77,26.6,QY],
 g1:[72,-8.8],g1b:[72,-14],g1c:[72,-20],g2:[65.5,9],g3:[65.5,13.9],g4:[72,13.9],
 o1:[102.05,-7.7],o2:[102.05,-9.6],o3:[102,-13.5],o4:[98.3,-13.5],o5:[103.2,-15],o6:[103.4,-11.2],o7:[98.2,-10],
 v1:[101.9,9.2],v2:[101.9,13],v3:[100,13.6],v4:[98.2,13.4],v5:[102.6,16.2],v6:[100,10],
 j1:[93,8],j2:[93,14,QY],j3:[90,15,QY],j4:[89.8,17.6,QY]}));
delete N.t0;
const links='n5-n6 n6-n7 n7-n8 n8-n9 n9-n10 n10-n11 n11-n11b n11b-n12 n12-n12b n12b-n13 n13-nEndE s5-s6 s6-s7 s7-s7b s7b-s8 s8-s8b s8b-s9 s9-s9b s9b-s10 s10-sEndE n10-yN yN-yS yS-s7b n12b-zN zN-zS zS-s9b n7-l1 l1-l2 l2-l3 l3-l4 l4-l5 l5-l6 l6-l2 n8-d1 d1-d2 d2-d3 d3-a1 a1-a2 a2-a3 a3-a4 n9-k1 k1-k2 k1-k2b k2-k3 k2b-k3b k3-k4 k3b-k4 k4-k5 k5-k7 k7-t1 t1-t2 t2-t3 s6-e1 e1-e2 e2-e3 e2-e4 n11-q1 q1-q2 q2-q3 q3-q4 q4-q4b q4b-q5 q5-q6 q3-q7 q7-q8 q8-q9 q9-q10 q10-s8 q8-q11 q11-q12 n10-g1 g1-g1b g1b-g1c s7-g2 g2-g3 g3-g4 n13-o1 o1-o2 o2-o3 o3-o4 o3-o5 o3-o6 o4-o7 s10-v1 v1-v2 v2-v3 v3-v4 v2-v5 v1-v6 v6-v3 s9-j1 j1-j2 j2-j3 j3-j4'.split(' ').map(s=>s.split('-'));
LINK.push(...links);wire(links);
W.CROSS.push({x:71,n:'yN',s:'yS'},{x:97,n:'zN',s:'zS'});
W.ENDS.push({ax:'x',at:114.4,s:1,id:'east',r:[90,150,-25,25]},{ax:'z',at:28,s:1,id:'down',r:[60,100,0,60]});
Object.assign(SPOTS,{goneNE:['nEndE',129,-5.7,0,'stand'],goneSE:['sEndE',129,5.6,0,'stand'],
 fold:['l6',45.2,-11.45,270,'work'],load:['l4',43.4,-15.5,270,'work'],washsit:['l3',40.62,-12.8,0,'sit',.45],dotdoor:['n7',46.9,-6.2,100,'stand'],washstep:['l3',40.62,-11.4,0,'sit',.45],
 adchair:['a3',41.2,-8.4,0,'sit',.47],addesk:['a4',47.5,-10.6,0,'draw',.46],terraceA:['g1b',73,-15,0,'sit',.46],terraceB:['g1b',73,-15.8,0,'sit',.46],adshelf:['a2',45,-15.8,270,'stand'],
 cut:['e2',43.1,10.3,180,'work'],salsit:['e2',42.3,12.9,180,'sit',.55],saldoor:['s6',46.6,6.3,265,'stand'],salsweep:['e3',45.2,13.4,200,'sweep'],salchair:['e2',42.3,10.3,180,'sit',.55],waitA:['e4',49.42,11.1,180,'sit',.45],
 office:['k2b',60.9,-11.42,90,'stand'],poster:['n9',58.3,-6.3,270,'work'],stagework:['t3',60.4,-20.1,270,'work'],idrow:['k4',58.3,-13.8,270,'sit',.48],idout:['n9',63.8,-6.2,90,'stand'],
 filmA:['k5',57.7,-15.2,270,'sit',.48],filmB:['k5',62.7,-15.2,270,'sit',.48],filmC:['k5',57.7,-16.6,270,'sit',.48],filmD:['k5',62.7,-16.6,270,'sit',.48],filmE:['k5',63.9,-16.6,270,'sit',.48],filmF:['k5',56.5,-16.6,270,'sit',.48],filmG:['k7',57.7,-18,270,'sit',.48],filmH:['k7',62.7,-18,270,'sit',.48],
 plank:['v5',103.7,12.8,0,'work'],nbench:['v4',98,14.2,90,'work'],stove:['v6',98.2,9.6,90,'sit',.46],jettysit:['j4',90.95,19.1,180,'sit',.42],jettystand:['j3',88.5,14.6,180,'stand'],ndoor:['s10',103.6,6.6,265,'stand'],
 water1:['o4',97.95,-12.2,180,'work'],water2:['o5',104.6,-15.2,270,'work'],pots:['o7',98.55,-11.2,0,'work'],bramsit:['o6',104.3,-10.1,270,'sit',.46],bramgate:['n13',99.6,-6.4,90,'stand'],bramrail:['n11b',85.4,-6.6,270,'lean'],
 count1:['q4b',75.4,-31.4,0,'draw',.46],count2:['q5',79.4,-40.6,0,'stand'],count3:['q8',79.4,12.2,0,'stand'],ifebridge:['s8b',82.6,6.6,90,'lean'],
 jpath:['q4b',75.4,-30.4,0,'draw',.46],junder:['q7',79.2,1.2,0,'stand'],jbridge:['n11b',88,-6.6,270,'lean'],jstage:['t3',62.6,-20,90,'stand'],jwash:['l3',40.62,-10,0,'draw',.45],jgarden:['g4',73.1,16.2,0,'draw',.46],jup:['q6',77.4,-47.2,270,'stand'],
 adletters:['d1',51.2,-10.2,0,'work'],nletters:['v1',101.2,10.1,180,'stand'],oletters:['o2',101.4,-10.6,230,'stand'],drawriver:['s8b',80.4,6.6,90,'lean'],drawpath:['q9',74.7,17.6,0,'draw',.46],osksound:['k2',57.2,-10,0,'stand'],pathlook:['q4',79.4,-22,0,'stand']});

L(48.4,F0,-12.6,'Shelves of clean washing in paper, each with a name on it. One says "214, still waiting."');
L(41.6,F0,-15.2,'Six round windows, going round. One of them is just somebody\'s scarf, very slowly.');
L(48.4,F1,-13.4,'A chair, hung on the wall like a picture. There\'s a red ribbon tied round it, and nobody has sat on it for a long time.',1.6);
L(45.2,F1,-16,'Jars with a year and one word on each. "Better." "Burnt." "Hers."');
L(47.6,F1,-10,'A letter, half written. "You\'re quite wrong about the bus," it begins.',1.4);
L(53.6,F0,-11,'A poster for a film with a ferry in it. Somebody has added "(in the wrong order)" in pencil.');
L(63.6,F0,-11,'Photographs of the foyer with water up to the ticket window. Everybody in them is laughing.');
L(64.2,1,-20,'A sheet sewn into the corner of the screen, with a small number on it: 214.',1.6);
L(41.2,F0,14.6,'Combs in blue water, and a letter with a railway crest on it, folded very small behind the mirror.');
L(46.2,F0,14.9,'A radio, playing quietly to itself. When nobody\'s looking, someone here sings along.');
L(44.4,F0,15.2,'Old photographs of haircuts. In one of them a bus driver, much younger, is trying not to smile.',1.5);
L(103.6,F0,14.6,'A blue boat, upside right, with one new plank in it. The new plank is the only straight thing here.',1.4);
L(97.9,F0,16.4,'A life ring that says PATIENCE. The rope on it is worn thin in two places, the width of two hands.',1.7);
L(92.4,QY,18.9,'A brass bell. The rope has been replaced many times. The bell never has.',1.5);
L(88.6,QY,16.8,'Patience, tied up. There\'s a cushion on the passenger\'s side, and it isn\'t faded.',1.4);
L(104.8,F0,-11.6,'A small orange tree with exactly one orange.',1.5);
L(102.8,F0,-9.3,'One pane beside the door is greener than all the others, and has a line of river mud baked into its edge.',1.4);
L(79.6,QY,-22,'The river goes by without looking at you. Something under the reeds says plop.',1.6);
L(79.5,QY,3.4,'Under the bridge your own steps come back to you, a little late.',1.8);
L(78.6,QY,-47.3,'An old gate, standing open. Past it the houses stop, and a thin white line runs down the hill ahead. If you hold your breath you can almost hear it.',1.9);
L(100.8,F0,17.2,'A row of little paper boats on the shelf, each with a number inside. Next to them hangs a bit of old painted board that came down the river once. It says "LIE".',1.5);
L(77,QY,27.2,'A chain across the path. The river ducks under it and goes on.',1.7);
L(84,F0,-6.3,'From the middle of the bridge you can see the hills one way, and the whole street, right through the arch, the other.',1.6);
L(114.3,F0,-5.8,'A road sign for a town on a hill. The road goes the long way round. Underneath, somebody has added: "or just follow the river."',2);
Object.assign(KIT,{easy,frond,boat,far,hill,HG,FAR,GR,R,QY,WL,BED});
if(typeof module!=='undefined')module.exports=W;
})(typeof window!=='undefined'?window:globalThis);
