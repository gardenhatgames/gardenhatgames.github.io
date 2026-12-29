// The third part: up the river, out of the city. A footbridge, a meadow with bees and sheep, the waterfall and the place behind it,
// the long steps, and the small town of Stair on top. Built from the same pieces as world.js. North is -z, so upstream is -z.
(function(root){
'use strict';
const W=root.WORLD||require('./river.js'),{F0,LAMPS,ROOMS,OUT,N,LINK,SPOTS,KIT}=W;
const HX=150,HZ=-1760;W.HX=HX;W.HZ=HZ; // the falls and Stair stand far up the river: everything in this file north of the first bend is built at its old numbers and then moved there
const was={};for(const k in W)if(Array.isArray(W[k]))was[k]=W[k].length;const wasN=new Set(Object.keys(N)),wasS=new Set(Object.keys(SPOTS));
const {B,deco,IN,put,wall,slab,lamp,sign,signW,hang,shelf,pot,table,chair,seat,bench,rail,stair,tower,tree,L,pick,rr,three,wire,ST,RUN,easy,frond,GR,QY:P,WL,BED}=KIT;
const T0=P+ST*66,T1=T0+ST*14,T2=T1+ST*14;                    // the town's three levels: the square, the middle, the top
const rock=0x9a9184,rockD=0x867d72,rockL=0xaaa193,turf=0x7da659,turfD=0x6c9a4d,turfL=0x8ab264,dirt=0xd3bf98,LAND={land:1,ground:1,cell:9};
const land=(x0,x1,z0,z1,y,c=turf,y0=-6)=>B(x0,y0,z0,x1,y,z1,c,LAND);
const stop=(x0,x1,z0,z1,y0,y1)=>B(x0,y0,z0,x1,y1,z1,0,{hide:1,nocam:1});           // where thick wood or a drop would stop you anyway

/* ================= the lie of the land ================= */
// the west bank goes on as far as the first bend
B(74,-4.6,-78,80,P,-70,0xc9b792,{cell:1.8,ground:1});land(72.4,74,-78,-70,P+.36);land(70.4,72.4,-78,-70,P+.72,0x74a052);land(62,70.4,-78,-70,P+1.08,turfD);
B(68.6,P+1.08,-78,69.3,P+2.7,-70,0x4f8447,{cell:1.4});stop(68.4,69.4,-78,-70,P,P+7);
for(let i=0;i<3;i++)B(80+i*.6,-4.6,-78,80.6+i*.6,P-.345*(i+1),-70,[0xa79d8c,0x968c7c,0x857c6e][i],{cell:2.4,ground:1});
// river bed: across at the first bend, up past the meadow, and the pool under the falls
land(62,92,-146,-70,BED,0x6d6a58,-6);
land(74,112,-128,-88,P);land(80,112,-146,-128,P);land(74,80,-146,-144.2,P,rock);
const edge=(x0,x1,z0,z1,dx,dz)=>{for(let i=0;i<3;i++)B(x0+dx*i*.6,-4.6,z0+dz*i*.6,x1+dx*i*.6,P-.345*(i+1),z1+dz*i*.6,[0xa79d8c,0x968c7c,0x857c6e][i],{cell:3,ground:1})};
edge(74,92,-88,-87.4,0,1);edge(69.3,81.2,-78.6,-78,0,-1);edge(73.4,74,-128,-88,-1,0);edge(74,80,-128.6,-128,0,-1);edge(79.4,80,-144.2,-128,-1,0);edge(74,80,-144.2,-143.6,0,1);
W.WATERS.push([62,80,-88,-78,WL],[62,74,-128,-88,WL],[62,80,-146,-128,WL]);
// the foot of the hills, either side
land(44,62,-146,-78,P+4.8,turfD);land(44,58,-146,-78,P+8,0x74a052);land(92,150,-90,-70,1.3,turfD);land(100,150,-87,-70,4,0x74a052);
land(112,150,-146,-90,1.3,turf);land(118,150,-146,-90,3.4,turfD);land(126,150,-146,-90,6.4,0x74a052);
stop(116,117,-92,-22,-3,24);stop(138,139,-146,-88,-3,24);stop(116,139,-90,-89,1.3,24);stop(61,62,-146,-78,-6,26);
// the plateau, with a hollow under its edge and a stream let into its top
const body=T0-.4,rk=(x0,x1,z0,z1,y0,y1,c)=>B(x0,y0,z0,x1,y1,z1,c,{land:1,ground:1,cell:5});
rk(40,64,-212,-146,-6,body,rock);rk(80,152,-212,-146,-6,body,rock);rk(64,80,-212,-153,-6,body,rockD);B(64,1,-153,80,body,-146,rock,{land:1,cell:3});B(64,-6,-153,80,P+.17,-146,rockD,{land:1,ground:1,cell:1.6});
for(const[a,b,c,d]of[[40,68,-212,-146],[73,152,-157.6,-146],[68,93.6,-212,-160],[96,152,-212,-157.6],[93.6,96,-212,-186]])land(a,b,c,d,T0,turf,body);
W.WATERS.push([93.6,96,-186,-157.6,T0-.1],[68,93.6,-160,-157.6,T0-.1],[68,73,-157.6,-145.8,T0-.1]);
// the town's upper levels
const st1=0xc3b59f,st2=0xb7a993;B(96.4,T0,-212,152,T1,-177,st1,{land:1,cell:4});B(107.6,T0,-177,111.4,T1,-165-14*RUN,st1,{cell:3,ground:1});
for(const[a,b,c]of[[96.4,99,-188],[99,105,-193],[105,152,-188]])B(a,T1,-212,b,T2,c,st2,{land:1,cell:4});
for(let i=0;i<14;i++)for(const[z,y]of[[-165,T0],[-184,T1]]){const a=z-i*RUN;B(107.6,y,a-RUN,111.4,y+ST*(i+1),a,i%2?0xd9cdb6:0xcfc2aa,{ground:1,cell:2})}
// rough faces on the cliff
for(let i=0;i<150;i++){const x=i<34?rr(46,62):rr(80,150),w=rr(.7,2.4),h=rr(.5,2.2),t=rr(.12,.5),y=rr(P+1,T0-2.4);if(x>64&&x<82||x+w>87&&x<112&&y<T0-3.4&&(y-P)/(T0-P)<(x-86)/24+.16)continue;deco(x,y,-146,x+w,y+h,-146+t,pick([rockL,rockD,0x90877a,0xa39a8c]),{cell:3})}
for(const[x,w,y,h,t]of[[64.2,1.6,-3,11.2,.9],[73.3,1.5,1.1,7.2,.7],[62.6,1.8,-3,8,1.4],[74.6,2.4,2.6,5,.45],[66.1,1.7,1,6.4,.5],[78.2,2,.9,6,.6]])deco(x,y,-146.02,x+w,y+h,-146+t,pick([rockL,rockD,0x90877a]),{cell:2});
for(let i=0;i<60;i++){const x=rr(63,118),y=rr(P+.6,T0-.3);if(x>67.4&&x<73.4||x>87&&(y-P)/(T0-P)<(x-86)/24+.2)continue;deco(x,y,-146,x+rr(.3,.9),y+rr(.2,.5),-145.75+rr(0,.35),pick([0x4f8447,0x5b9450,0x6f9f55]),{ns:1})}
for(let i=0;i<46;i++){const x=rr(40,150);if(x>67&&x<74||x>96)continue;deco(x,T0-.5,-146.1,x+rr(.4,1.2),T0+rr(.02,.12),-145.7,pick([turf,turfL,0x6f9f55]),{ns:1})}

/* ================= along the water, over the footbridge and through the meadow ================= */
const trail=(pts,w,y,c=dirt)=>{let k=0;for(let i=1;i<pts.length;i++){const[a,b]=pts[i-1],[p,q]=pts[i],d=Math.hypot(p-a,q-b),n=Math.max(1,Math.round(d/(w*.2)));for(let j=0;j<n;j++){const u=j/n,x=a+(p-a)*u,z=b+(q-b)*u,s=w*rr(.46,.52);deco(x-s,y-.01,z-s,x+s,y+.012+(k++%13)*.0014,z+s,c,{cell:2.4,ground:1})}}};
const G=(x,z)=>x<72.4?P+.72:x<74?P+.36:P;
tree(71.4,-62,1.3,P+.72,.6);tree(73.3,-72.4,1.1,P+.36,.7);tree(71.2,-75.6,1.4,P+.72,.5);bench(74.9,-65,P,0,0xa9714a,{},'path4');
B(76.2,P-.16,-88.3,78,P,-77.7,0xb58d63,{cell:1.4,ground:1});for(let i=0;i<28;i++)deco(76.2,P,-88+i*.37,78,P+.008,-87.97+i*.37,0x8d6a47,{ns:1});for(const x of[76.24,77.96]){rail('z',-88.2,-77.8,x,P,0x8d6a47);for(const z of[-86.4,-83,-79.6])B(x-.09,BED,z-.09,x+.09,P+1.1,z+.09,0x6b5138,{nocam:1})}
trail([[77.1,-88.6],[79,-93.4],[83,-98.6],[88.4,-104.4],[91,-113],[88.6,-123],[86.4,-133],[84.6,-140.6],[82.6,-144]],2.1,P);trail([[88.4,-104.4],[95,-102.6],[106.6,-102.4]],1.5,P);trail([[84.8,-141.4],[86.4,-144.6]],1.7,P);
const flower=(x,z,y=P)=>{const h=rr(.12,.34);deco(x,y,z,x+.045,y+h,z+.045,0x4f8a4a,{ns:1});deco(x-.04,y+h,z-.04,x+.085,y+h+.09,z+.085,pick([0xf6f0e2,0xf0c04a,0xe0607a,0xb58ad0,0xf6f0e2,0x7f9fd8]),{ns:1})},tuft=(x,z,y=P)=>{for(let k=0;k<3;k++){const h=rr(.16,.42);deco(x+k*.09,y,z+(k%2)*.1,x+k*.09+.035,y+h,z+(k%2)*.1+.035,pick([0x5f8f4a,0x8fae5a,0xb8b56a]),{ns:1})}};
const onTrail=(x,z)=>{const T=[[77.1,-88.6],[79,-93.4],[83,-98.6],[88.4,-104.4],[91,-113],[88.6,-123],[86.4,-133],[84.6,-140.6],[82.6,-144]];for(let i=1;i<T.length;i++){const[a,b]=T[i-1],[p,q]=T[i],l=(p-a)**2+(q-b)**2,u=Math.max(0,Math.min(1,((x-a)*(p-a)+(z-b)*(q-b))/l));if(Math.hypot(x-a-(p-a)*u,z-b-(q-b)*u)<1.35)return true}return x>87&&x<107&&Math.abs(z+103)<1.6||x>85.6&&z<-142.8};
const TREES=[[79.6,-108,1.35],[77.4,-117,1.2],[96.5,-116.5,1.5],[101.5,-120,1.3],[95,-124.5,1.25],[106,-116,1.45],[109.4,-122.6,1.2],[100.6,-128.8,1.5],[92.8,-131,1.2],[106.4,-131.6,1.35],[82.4,-126.4,1.15],[96.4,-137.4,1.3],[109.6,-138.6,1.4],[103.4,-139.6,1.1],[109.8,-94,1.3],[99,-92.6,1.1],[76.2,-103.6,1]];for(const[x,z,s]of TREES)tree(x,z,s,P,.5+s*.3);
const clear=(x,z)=>!onTrail(x,z)&&!TREES.some(t=>Math.hypot(t[0]-x,t[1]-z)<.5)&&!(x>102.6&&x<111&&z>-111&&z<-102.6);
for(let i=0;i<150;i++){const x=rr(74.6,111.4),z=rr(-112,-88.8);if(clear(x,z))flower(x,z)}for(let i=0;i<110;i++){const x=rr(74.6,111.4),z=rr(-142.6,-88.8);if(z<-128&&x<80.5||!clear(x,z))continue;tuft(x,z)}
for(let i=0;i<30;i++){const x=rr(80.8,111),z=rr(-141,-113);if(!clear(x,z))continue;i%5?frond(x,z,P,rr(.5,.8),7,GR):(deco(x,P,z,x+.05,P+.12,z+.05,0xf1e6cb,{ns:1}),deco(x-.07,P+.12,z-.07,x+.12,P+.19,z+.12,0xc9503f,{ns:1}))}
for(const[x,z,a,h]of[[93.8,-109,1.3,.62],[82.2,-112.6,.9,.42],[104.4,-126,1.6,.8],[90.8,-138.6,1.2,.55],[81.7,-132.4,1.1,.5]]){B(x,P-.1,z,x+a,P+h,z+a*.8,rockL,{cell:2,nocam:1});deco(x+.1,P+h,z+.1,x+a*.7,P+h+.03,z+a*.6,0x7fa35c)}
// wood on the slopes: seen, not entered
for(const[x,z,s,y]of[[60,-84,1.5,P+4.8],[56,-92,1.8,P+8],[60.4,-99,1.3,P+4.8],[55,-107,1.7,P+8],[60,-114,1.5,P+4.8],[56,-123,1.8,P+8],[60,-130,1.4,P+4.8],[54,-138,1.7,P+8],[114.8,-99,1.3,1.3],[121,-104,1.6,3.4],[115,-112,1.4,1.3],[122,-119,1.7,3.4],[114.6,-126,1.3,1.3],[121.4,-133,1.5,3.4],[130,-110,1.8,6.4],[131,-126,1.7,6.4],[96,-82,1.5,1.3],[104,-80,1.7,4],[112,-84,1.5,4],[124,-96,1.6,3.4],[130,-98,1.6,6.4],[96,-74,1.3,1.3]])tree(x,z,s,y,.6);
KIT.reeds=(x0,x1,z0,z1,n,y)=>{for(let i=0;i<n;i++){const x=rr(x0,x1),z=rr(z0,z1),h=rr(.9,1.7),w=rr(.02,.04);deco(x,y,z,x+w,y+h,z+w,pick([0x7f9a4a,0x6f8c44,0x93a85a]),{ns:1});if(i%4===0)deco(x-.02,y+h-.05,z-.02,x+.06,y+h+.18,z+.06,0x7a5233,{ns:1})}};
KIT.reeds(72.6,73.9,-126,-112,46,WL-.3);KIT.reeds(80,91,-79.6,-78.4,40,WL-.6);KIT.reeds(62.2,63.6,-110,-90,46,WL-.6);
for(let i=0;i<16;i++){const x=rr(63,72),z=rr(-126,-90),s=rr(.25,.6);deco(x,BED,z,x+s*1.6,WL+rr(.05,.24),z+s*1.3,pick([0x8f8778,0x9b9384,0x7f786b]))}
// the bees: four hives and the hut
[[96.6,0xe8b84a],[98.2,0x9cc3c9],[99.8,0xf1e6cb],[101.4,0xd98b6a]].forEach(([x,c],i)=>{const h=i===3?3:2;for(const s of[.06,.5])deco(x+s,P,-99.8,x+s+.08,P+.3,-99.2,0x6b5138);B(x,P+.3,-99.85,x+.62,P+.32+h*.27,-99.2,c,{nocam:1});for(let k=1;k<h;k++)deco(x-.02,P+.3+k*.27,-99.87,x+.64,P+.33+k*.27,-99.18,0x8d6a47,{ns:1});deco(x-.05,P+.32+h*.27,-99.9,x+.67,P+.38+h*.27,-99.15,0xb9c0c2);deco(x+.2,P+.33,-99.2,x+.42,P+.37,-99.17,0x2a2420,{ns:1})});W.HIVES=[[96.9,-99],[98.5,-99],[100.1,-99],[101.7,-99]];W.BEEY=P;
const hutO={c:0x8d6a47},hutI={c:0xd9b98c,in:1};slab([[104.2,109.8,-109.8,-104.2]],P,P+.05,0xa58660,IN);
wall('x',104,110,-104.2,-104,P,P+3,[{a:105.9,b:107.3,hi:2.3,door:0xe8b84a,name:'the honey hut',swing:-1},{a:108,b:109.4,lo:.9,hi:2.1,win:1}],hutI,hutO);wall('x',104,110,-110,-109.8,P,P+3,[],hutO,hutI);wall('z',-109.8,-104.2,104,104.2,P,P+3,[{a:-108,b:-106.2,lo:.9,hi:2.1,win:1}],hutO,hutI);wall('z',-109.8,-104.2,109.8,110,P,P+3,[],hutI,hutO);
slab([[104.2,109.8,-109.8,-104.2]],P+2.75,P+2.88,0xb58f62,IN);const roof=(x0,x1,z0,z1,y,c,k=3,d=.45)=>{const w=(z1-z0)/2;for(let i=0;i<k;i++){const s=i?i*w/k:-.35;B(x0-.3+(i?.15*i:0),y+i*d,z0+s,x1+.3-(i?.15*i:0),y+(i+1)*d,z1-s,c,{cell:3})}};roof(104,110,-110,-104,P+2.87,0x7a5a45);
lamp(107,P+2.4,-107,0xffcf8a,1.1,6.5);hang(107,-107,P+2.75,0xffe0a6,.2);shelf(104.6,109.4,-109.78,-109.4,P,4,.5,0x7d5a3c,{cols:[0xe8a23a,0xd98b2a,0xf0b84a,0xc9742a,0xf3cf7a],full:.95});
B(104.3,P,-108.6,104.95,P+.9,-105.4,0x7d5a3c,IN);deco(104.25,P+.9,-108.65,105,P+.96,-105.35,0xc79a5e,IN);for(let i=0;i<6;i++)deco(104.4+(i%2)*.24,P+.96,-108.4+i*.42,104.56+(i%2)*.24,P+1.18,-108.2+i*.42,pick([0xe8a23a,0xf0b84a]),{in:1,lit:.75});table(108.6,-106.9,P,.8,.8,0xb98b5e);chair(108.6,-107.7,P,1,0x7d5a3c);chair(107.8,-106.9,P,0,0x7d5a3c);seat('hut',107.8,-106.9,P,0);deco(108.5,P+.76,-107,108.65,P+.86,-106.85,0xf6f0e2,IN);
deco(109.77,P+1.2,-107.9,109.8,P+2,-106.7,0x4a4038,IN);deco(109.75,P+1.25,-107.85,109.78,P+1.95,-106.75,0xf1e6cb,IN);for(let i=0;i<11;i++)deco(109.73,P+1.35+(i*.37)%.5,-107.7+(i*.23)%.85,109.76,P+1.4+(i*.37)%.5,-107.64+(i*.23)%.85,0xe8b84a,{in:1,ns:1});
bench(94.6,-106.2,P,1,0xa9714a,{},'meadow');pot(105,-103.6,P,1.2);pot(109.4,-103.6,P,1.1);LAMPS.push({x:106.6,y:P+2.2,z:-103.4,c:0xffc06a,p:.9,r:5});deco(106.5,P+2.35,-104,106.7,P+2.62,-103.8,0xf5dfa6,{glow:0xffd27a,gk:2.6});

/* ================= the falls ================= */
W.FALLS={x0:68.3,x1:72.7,z:-145.62,y0:WL,y1:T0-.1};
for(const[x,z,h,w]of[[66.4,-141.6,.5,1.1],[75.2,-140.8,.3,1.3],[77,-137.6,.26,1.2],[75.4,-134.8,.3,1.3],[77.6,-132.2,.24,1.2],[67.4,-137,.32,1],[64.2,-133.4,.6,1.5],[72.8,-142.6,.2,.9]])B(x,BED,z,x+w,WL+h,z+w,pick([rockL,0x8f8778,rockD]),{cell:2,nocam:1,ground:1});
for(const[x,z]of[[82.6,-129.6],[81.2,-137.4],[62.6,-140]])frond(x,z,x<63?P+4.8:P,1,10,GR);
bench(83.4,-136.4,P,2,0xa9714a,{},'falls');
// behind it: a dry floor, a bench cut in the rock, a lantern, and names
B(66.4,P+.17,-153,75.6,P+.6,-152.3,rockL,{cell:1.6,ground:1});for(const[k,x]of[[0,70],[1,72.4],[2,68]])seat('behind'+k,x,-152.25,P+.17,1,.43);
for(let i=0;i<22;i++){const x=rr(64.2,79),w=rr(.5,1.7),t=rr(.12,.5);deco(x,rr(P+.7,-.4),-153,x+w,rr(-.2,1),-153+t,pick([rockL,rockD,0x90877a]),{cell:2})}for(const x of[64,79.4])for(let i=0;i<5;i++)deco(x,P+i*.75,-152.6+i*.9,x+.6,P+.9+i*.75,-151.2+i*.9,pick([rockL,rockD]),{cell:2});
deco(76.9,-.2,-150.1,76.94,1,-150.06,0x34423f);deco(76.78,-.62,-150.2,77.06,-.2,-149.96,0xf5dfa6,{glow:0xffd27a,gk:3});LAMPS.push({x:76.9,y:-.5,z:-150,c:0xffb45a,p:1.5,r:9},{x:70,y:-.6,z:-150.4,c:0xffb45a,p:.7,r:6});
for(let i=0;i<14;i++)deco(68.4+(i*.53)%5.4,P+1.05+(i%4)*.23,-152.98,68.4+(i*.53)%5.4+rr(.16,.4),P+1.09+(i%4)*.23,-152.42,0x6e665c,{ns:1});

/* ================= the long steps ================= */
const FX=[88,88+22*RUN+2,88+44*RUN+4],XE=88+66*RUN+4,iron=0x3b6a7a;FX.forEach((x,k)=>{for(let i=0;i<22;i++){const t=P+ST*(k*22+i+1);B(x+i*RUN,P,-146,x+(i+1)*RUN,t,-143.8,i%2?0xbdb19c:0xb2a691,{ground:1,cell:2.4})}
 const yb=P+ST*k*22,yt=P+ST*(k+1)*22;if(k<2)B(x+22*RUN,P,-146,x+22*RUN+2,yt,-143.8,0xb8ac97,{ground:1,cell:2.4});
 for(let i=0;i<22;i+=2){const a=x+(i+.5)*RUN,t=yb+ST*(i+1);deco(a-.02,t,-143.9,a+.02,t+.9,-143.86,iron);deco(a-RUN,t+.86,-143.92,a+RUN,t+.95,-143.84,iron)}for(let i=0;i<22;i+=4)stop(x+i*RUN,x+(i+4)*RUN>x+22*RUN?x+22*RUN:x+(i+4)*RUN,-143.9,-143.84,yb,yb+ST*(i+4)+.75);if(k<2)rail('x',x+22*RUN,x+22*RUN+2,-143.88,yt,iron)});
B(XE,P,-146,113.6,T0,-143.8,0xc3b59f,{ground:1,cell:2.4});rail('x',XE,113.6,-143.88,T0,iron);rail('z',-146,-143.8,113.52,T0,iron);
bench(FX[1]-1,-145.55,P+ST*22,1,0xa9714a,{},'steps');
for(const[k,x]of[[1,FX[1]-1.8],[2,FX[2]-.4]])LAMPS.push({x,y:P+ST*22*k+2.6,z:-144.6,c:0xffc06a,p:1.1,r:7}),deco(x-.13,P+ST*22*k+2.5,-145.98,x+.13,P+ST*22*k+2.85,-145.72,0xf5dfa6,{glow:0xffd27a,gk:2.8});

/* ================= the town: ground, walls and lamps ================= */
const PALE=[0xe9dcc3,0xe0c4a4,0xe3cdb0,0xd9b99a,0xeee3cf],TILE=0xb5633f,TILE2=0xa4553a;
const pave=(x0,x1,z0,z1,y,c=0xcfc2aa)=>deco(x0,y-.02,z0,x1,y+.012,z1,c,{cell:1.9,ground:1});
pave(97,130,-165,-146,T0);pave(130,150,-158,-151,T0,0xc6b795);pave(96.6,134,-184,-177,T1);pave(105,111.4,-188,-177,T1+.004);pave(107,123,-195.5,-188,T2);
for(let i=0;i<120;i++){const y=i%3?T0:T1,x=rr(98,y===T0?129:125),z=y===T0?rr(-164.4,-146.6):rr(-183.6,-177.6);deco(x,y+.012,z,x+rr(.3,.8),y+.017,z+rr(.25,.6),pick([0xc3b59f,0xdacdb5,0xbfb098]),{ns:1})}
const lampPost=(x,z,y,dx=0,dz=0)=>{deco(x-.05,y,z-.05,x+.05,y+2.7,z+.05,0x34423f);B(x-.08,y,z-.08,x+.08,y+.5,z+.08,0x34423f,{nocam:1});deco(x-.14,y+2.7,z-.14,x+.14,y+3.05,z+.14,0xf5dfa6,{glow:0xffd27a,gk:2.8});LAMPS.push({x:x+dx,y:y+2.7,z:z+dz,c:0xffc06a,p:1.3,r:7.5})};
lampPost(99,-147,T0,.4,-.4);lampPost(121.6,-147,T0,0,-.4);lampPost(106.2,-161.4,T0);lampPost(106.8,-178.4,T1);lampPost(124,-183.4,T1);lampPost(112.2,-190.2,T2);
rail('x',86.4,XE-.1,-146.05,T0,iron);rail('x',113.6,129.4,-146.05,T0,iron);rail('x',111.4,126,-177.1,T1,iron);rail('x',96.5,107.6,-177.1,T1,iron);rail('x',111.4,126,-188.1,T2,iron);rail('x',105,107.6,-188.1,T2,iron);rail('z',-184,-177,96.5,T1,iron);
for(const[z,y]of[[-165,T0],[-184,T1]])for(const x of[107.62,111.38])if(y===T1)for(let i=0;i<14;i+=2){const a=z-(i+.5)*RUN,t=y+ST*(i+1);deco(x-.02,t,a-.02,x+.02,t+.9,a+.02,iron);deco(x-.04,t+.86,a-RUN,x+.04,t+.95,a+RUN,iron)}
// the edge of the hill by the falls: a low fence, and nothing at all where the water goes over
for(const x of[73.6,77.8,82,86.2]){deco(x-.05,T0,-146.35,x+.05,T0+.9,-146.25,0x8d6a47);if(x<86)for(const y of[.4,.78])deco(x,T0+y,-146.33,x+4.2,T0+y+.08,-146.27,0xa97b4c)}
stop(61.6,62.6,-170,-146,T0,T0+9);B(62.6,T0,-168,63.2,T0+1.4,-146.4,0x4f8447,{cell:1.4});B(62.6,T0,-168.6,93.4,T0+1.5,-168,0x4f8447,{cell:1.4});stop(62.6,96.4,-169,-168.4,T0,T0+12);stop(93.4,96.4,-178,-177.4,T0-1,T0+12);
for(const[x,z,s]of[[65,-164,1.4],[66.4,-153,1.1],[76.6,-165.6,1.2],[89.8,-153.8,1.15],[80.8,-153.6,1]])tree(x,z,s,T0,.7);for(let i=0;i<70;i++){const x=rr(63.6,95),z=rr(-167.4,-146.6);if(z>-160.4&&z<-157.2||x>67.4&&x<73.6&&z>-160||Math.abs(z+150.6)<1||x>78.8&&z<-160.2&&x<91)continue;i%3?flower(x,z,T0):tuft(x,z,T0)}
trail([[97.6,-150.6],[88,-150.8],[76.4,-150.4]],1.7,T0);bench(75.2,-152.4,T0,1,0xa9714a,{},'lip');
B(81.6,T0,-167.9,89,T0+3.4,-162.4,PALE[1],{cell:3,tower:1});roof(81.6,89,-167.9,-162.4,T0+3.4,TILE2);for(const x of[83,86.6]){deco(x,T0+1,-162.4,x+1,T0+2.2,-162.33,0x7f9aa6,{glow:0xffc46b,gk:.9,ns:1});deco(x-.08,T0+.9,-162.4,x+1.08,T0+1,-162.28,0xf3e6cd,{ns:1})}   // a cottage across the stream, with its washing out
for(const x of[74.6,79.6])deco(x-.04,T0,-163.1,x+.04,T0+2,-163.02,0x7d5a3c);deco(74.6,T0+1.9,-163.07,79.6,T0+1.92,-163.05,0x4a4038);[[75,.8,0xf6f0e2],[76.1,.5,0x7f95b0],[76.9,.9,0xe8b84a],[78.2,.7,0xf6f0e2]].forEach(([x,w,c])=>deco(x,T0+.95,-163.08,x+w,T0+1.9,-163.04,c,{cloth:1}));
// the stream: a mossy spring at the top, stones along it, planks across
B(93.2,T0-.5,-188,96.4,T0+1.5,-186,rockD,{cell:2});deco(94.2,T0-.1,-186.02,95.4,T0+1.35,-185.9,0xdff0f0,{ns:1});
B(96,T0-.75,-164,96.2,T0+.4,-157.6,0xb8ac97,{nocam:1,cell:2});B(96,T0-.75,-157.6,96.2,T0,-157.4,rock);
// the well, the sign, and what stands round the square
for(const[a,b,c,d]of[[118.2,120.2,-156.2,-155.9],[118.2,120.2,-154.5,-154.2],[118.2,118.5,-155.9,-154.5],[119.9,120.2,-155.9,-154.5]])B(a,T0,c,b,T0+.75,d,0xb8ac97,{nocam:1,cell:2});deco(118.5,T0,-155.9,119.9,T0+.42,-154.5,0x3f5f68);for(const x of[118.3,120])deco(x,T0+.75,-155.28,x+.1,T0+2.1,-155.18,0x7d5a3c);roof(118.1,120.3,-156,-154.4,T0+2.1,TILE,2,.25);deco(119.17,T0+1.1,-155.25,119.22,T0+2,-155.2,0xc9b489);deco(119.05,T0+.85,-155.38,119.35,T0+1.15,-155.08,0x8d6a47);
B(113.9,T0,-150.3,114.06,T0+2.6,-150.14,0x7d5a3c,{nocam:1});B(118.1,T0,-150.3,118.26,T0+2.6,-150.14,0x7d5a3c,{nocam:1});deco(113.7,T0+1.7,-150.28,117.3,T0+2.5,-150.16,0xf1e6cb);sign('ST AIR',113.95,T0+1.86,-150.16,.1,0x35507a,1,{glow:0});deco(117.3,T0+2.36,-150.28,117.75,T0+2.5,-150.16,0xf1e6cb,{ns:1});deco(117.3,T0+1.7,-150.28,117.5,T0+1.95,-150.16,0xf1e6cb,{ns:1});
tree(124,-158.4,1.35,T0,.7);bench(122.2,-155,T0,0,0xa9714a,{},'square');bench(103,-147,T0,3,0xa9714a,{},'view');bench(117.4,-147,T0,3,0xa9714a,{},'view2');pot(100.6,-164.4,T0,1.5);pot(113.6,-164.4,T0,1.4,{},0x35507a);pot(119.4,-164.4,T0,1.3);pot(98.2,-155,T0,1.4,{},0x35507a);
// Otto's bus, where it stopped
{const x0=122.4,x1=129.8,z0=-163.6,z1=-161.4,y=T0,c=0xb8423a;B(x0,y+.25,z0,x1,y+1.15,z1,c,{cell:2});B(x0,y+1.15,z0,x1,y+2.2,z1,0x6f8890,{cell:2});B(x0,y+2.2,z0,x1,y+2.72,z1,c,{cell:2});deco(x0-.02,y+1.06,z0-.02,x1+.02,y+1.18,z1+.02,0xf1e6cb);for(let i=0;i<8;i++)for(const z of[z0-.02,z1])deco(x0+i*(x1-x0-.1)/7,y+1.15,z,x0+.1+i*(x1-x0-.1)/7,y+2.2,z+.02,c);for(const x of[x0+1.2,x1-1.8])for(const z of[z0-.04,z1-.1])deco(x,y,z,x+.62,y+.6,z+.14,0x2b2d33);
 for(let i=0;i<16;i++)frond(x0+.4+i*.45,(z0+z1)/2+rr(-.7,.7),y+2.7,rr(.4,.8),5,GR);sign('9',x0+.5,y+2.27,z1,.075,0xffd27a,1);deco(x0-.03,y+.3,z0+.5,x0,y+2.1,z0+1.5,0x2a2420);B(x0-.9,y,z0+.6,x0-.05,y+.12,z0+1.4,0xa97b4c,{nocam:1})}
W.HENS=[[121,-160.6],[123.6,-160.4],[125.6,-159.8]];W.TOWNY=T0;

/* ================= the paper mill ================= */
const millO={c:0xd9c7a8},millI={c:0xefe4cf,in:1,dado:0x9c8f7a},MH=3.7;slab([[97.25,107.35,-176.75,-165.25]],T0,T0+.03,0xa58660,IN);for(let i=1;i<17;i++)deco(97.25+i*.6,T0+.03,-176.75,97.275+i*.6,T0+.036,-165.25,0x86694a,{in:1,ns:1});
wall('x',97,107.6,-165.25,-165,T0,T0+MH,[{a:97.8,b:100.4,lo:.8,hi:2.7,win:1},{a:101.4,b:102.9,hi:2.4,door:0x35507a,name:'the paper mill',swing:-1},{a:104,b:106.6,lo:.8,hi:2.7,win:1}],millI,millO);wall('z',-176.75,-165.25,97,97.25,T0,T0+MH,[{a:-173.6,b:-171,lo:.9,hi:2.7,win:1}],millO,millI);wall('x',97,107.6,-177,-176.75,T0,T0+MH,[],millO,millI);wall('z',-176.75,-165.25,107.35,107.6,T0,T0+MH,[],millI,millO);
slab([[97.25,107.35,-176.75,-165.25]],T0+MH-.25,T0+MH-.12,0xb58f62,IN);for(let i=0;i<5;i++)deco(97.25,T0+MH-.5,-175.6+i*2.2,107.35,T0+MH-.25,-175.4+i*2.2,0x86694a,IN);roof(97,107.6,-177,-165,T0+MH-.12,TILE,4,.55);sign('PAPER',102.15-signW('PAPER',.12)/2,T0+2.85,-165,.12,0x35507a,1,{glow:0});
lamp(100.4,T0+2.9,-168.6,0xffe0b0,1.1,7);lamp(104.6,T0+2.9,-172.6,0xffe0b0,1.1,7);hang(100.4,-168.6,T0+MH-.25,0xfff0cf,.35);hang(104.6,-172.6,T0+MH-.25,0xfff0cf,.35);
B(97.6,T0,-174.6,99.6,T0+.85,-170.4,0x7d5a3c,{in:1,nocam:1});deco(97.75,T0+.85,-174.45,99.45,T0+.87,-170.55,0xe6ebe4,{in:1,lit:.35});deco(98.2,T0+.88,-172.8,98.95,T0+.93,-172.2,0xa97b4c,IN);
for(let r=0;r<4;r++){deco(102.2,T0+2.2,-175.7+r*1.05,107.1,T0+2.22,-175.68+r*1.05,0x4a4038,IN);for(let i=0;i<8;i++)deco(102.4+i*.58,T0+1.62,-175.7+r*1.05,102.86+i*.58,T0+2.2,-175.68+r*1.05,pick([0xf6f0e2,0xf1e6cb,0xece6d6,0xe8dfd0]),{in:1,ns:1})}
B(105.4,T0,-170.6,106.7,T0+.9,-168.4,0x7d5a3c,IN);deco(105.35,T0+.9,-170.65,106.75,T0+.96,-168.35,0xe7d6b4,IN);for(let i=0;i<5;i++)deco(105.5+i*.1,T0+.96+i*.02,-170.3,105.95+i*.1,T0+.98+i*.02,-169.95,0xf6f0e2,{in:1,ns:1});deco(106,T0+.96,-169.4,106.24,T0+1.06,-169.2,0xe8b84a,IN);deco(105.7,T0+.96,-169,105.95,T0+1.04,-168.8,0xf6f0e2,IN);
for(const[x,z,c]of[[97.6,-167.2,0x9cc3c9],[98.4,-166.6,0xe0a9a0],[97.7,-166.2,0xf1dfb4]])B(x,T0,z,x+.62,T0+.55,z+.5,c,{in:1,nocam:1});for(let k=0;k<5;k++)deco(98.42,T0+.55+k*.05,-166.55,98.95,T0+.59+k*.05,-166.15,pick([0xf6f0e2,0x9cc3c9,0xe8b84a]),IN);chair(104.8,-169.5,T0,0,0x7d5a3c);seat('mill',104.8,-169.5,T0,0);shelf(103.2,106.8,-166,-165.6,T0,1,.7,0x8d6a47,{cols:[0xf6f0e2,0xf1e6cb]});
W.WHEEL={x:94.9,y:T0+.95,z:-171,r:1.7,w:.9};B(94.3,T0-.7,-171.2,97,T0+.1+.95,-170.8,0x6b5138,{soft:1,nocam:1,cell:3,y1:T0+1.05});

/* ================= The Spare Room ================= */
const innO={c:0xe6cfae},innI={c:0xf0dcb8,in:1,dado:0xb5735a},bedI={c:0xd9e0dc,in:1};slab([[111.65,123.75,-176.75,-165.25]],T0,T0+.03,0xb58a5e,IN);for(let i=1;i<20;i++)deco(111.65+i*.6,T0+.03,-176.75,111.675+i*.6,T0+.036,-165.25,0x94693f,{in:1,ns:1});
wall('x',111.4,119,-165.25,-165,T0,T0+MH,[{a:112.1,b:113.7,lo:.8,hi:2.7,win:1},{a:114.3,b:115.7,hi:2.4,door:0xc9503f,name:'The Spare Room',swing:-1,glass:1},{a:116.3,b:118.6,lo:.8,hi:2.7,win:1}],innI,innO);wall('x',119,124,-165.25,-165,T0,T0+MH,[{a:120.2,b:122.6,lo:.8,hi:2.6,win:1}],bedI,innO);
wall('z',-176.75,-165.25,111.4,111.65,T0,T0+MH,[],innO,innI);wall('x',111.4,119,-177,-176.75,T0,T0+MH,[],innO,innI);wall('x',119,124,-177,-176.75,T0,T0+MH,[],innO,bedI);wall('z',-176.75,-165.25,123.75,124,T0,T0+MH,[],bedI,innO);wall('z',-176.75,-165.25,118.9,119.1,T0,T0+MH,[{a:-171.3,b:-170,hi:2.3,door:0x4f7f77,name:'the room itself',swing:1}],innI,bedI);
slab([[111.65,118.9,-176.75,-165.25],[119.1,123.75,-176.75,-165.25]],T0+MH-.25,T0+MH-.12,0xf4ecd9,IN);roof(111.4,124,-177,-165,T0+MH-.12,TILE,4,.4);B(119.4,T0+MH,-174.6,120.3,T0+MH+2.1,-173.8,0xc9a98c,{cell:2});sign('THE SPARE ROOM',115.2-signW('THE SPARE ROOM',.08)/2,T0+2.98,-165,.08,0xb5432f,1,{glow:0xffe2a8});
lamp(114.4,T0+2.8,-168.4,0xffd49a,1.1,7);lamp(115.6,T0+2.8,-173.6,0xffd49a,1,6.5);lamp(121.4,T0+2.6,-170.4,0xffdcae,.9,7);hang(114.4,-168.4,T0+MH-.25,0xffe0a6,.5);hang(115.6,-173.6,T0+MH-.25,0xffe0a6,.5);hang(121.4,-170.4,T0+MH-.25,0xffe9bf,.5);
B(113.4,T0,-175.3,117.4,T0+1.05,-174.6,0x8c4a38,IN);deco(113.3,T0+1.05,-175.35,117.5,T0+1.12,-174.5,0xe7d6b4,IN);deco(114,T0+1.12,-175.1,114.45,T0+1.17,-174.75,0xc9503f,IN);deco(116.6,T0+1.12,-175.05,116.85,T0+1.4,-174.85,0xe8b84a,IN);
deco(113.6,T0+1.5,-176.74,117.2,T0+2.4,-176.7,0x7d5a3c,IN);for(let i=0;i<4;i++){deco(113.95+i*.85,T0+1.95,-176.7,113.99+i*.85,T0+1.99,-176.62,0xe8c56a,IN);if(i!==2)deco(113.93+i*.85,T0+1.68,-176.68,114.01+i*.85,T0+1.95,-176.65,0xe8c56a,IN)}deco(117.45,T0+1.6,-176.73,117.9,T0+1.95,-176.7,0xf6ecd6,IN);for(let i=0;i<3;i++)deco(117.53+i*.1,T0+1.72,-176.7,117.58+i*.1,T0+1.84,-176.69,0xb5432f,{in:1,ns:1});
B(111.66,T0,-171.6,112.2,T0+1.5,-169.6,0xb8ac97,IN);deco(112.2,T0+.1,-171.1,112.22,T0+.85,-170.1,0x2a1c16,IN);deco(112.21,T0+.12,-170.9,112.24,T0+.42,-170.3,0xff9a3c,{in:1,lit:1.1});lamp(113,T0+.7,-170.6,0xff9a50,1,4.5);easy(113.6,-172.3,T0,3,0x4f7f77);seat('inn1',113.6,-172.3,T0,3,.47);easy(113.7,-168.7,T0,1,0xa9577a);
table(117.3,-168,T0,1,1,0xb98b5e);chair(116.45,-168,T0,0,0x7d5a3c);chair(118.15,-168,T0,2,0x7d5a3c);seat('inn2',116.45,-168,T0,0);seat('inn3',118.15,-168,T0,2);seat('inn4',113.7,-168.7,T0,1,.47);deco(117.1,T0+.76,-168.1,117.24,T0+.87,-167.96,0xf6f0e2,IN);
for(const[z,two]of[[-175.4,1],[-168,0]]){B(121.5,T0,z-.75,123.7,T0+.45,z+.75,0x8d6a47,{in:1,nocam:1});deco(121.55,T0+.45,z-.7,123.65,T0+.6,z+.7,0xf6f0e2,IN);if(two)deco(121.5,T0+.6,z-.74,122.9,T0+.66,z+.74,0x7f95b0,IN);else deco(121.5,T0+.58,z-.74,122.7,T0+.64,z+.74,0xd9a0a0,IN);deco(123,T0+.6,z-.5,123.6,T0+.74,z+.5,0xf1ece0,IN);seat(two?'bedA':'bedB',121.85,z,T0,2,.5)}
deco(119.6,T0,-174,121.2,T0+.012,-166.6,0x4f7f77,IN);pot(119.5,-166,T0,1,IN);B(119.2,T0,-173.6,119.65,T0+1.9,-172.2,0x7d5a3c,IN);deco(123.7,T0+1.3,-172.6,123.74,T0+2.05,-171.2,0x4a4038,IN);deco(123.68,T0+1.36,-172.5,123.71,T0+1.99,-171.3,0xbcd3d6,IN);deco(123.67,T0+1.36,-172.5,123.7,T0+1.55,-171.3,0x5f8f6b,IN);
tower(124,134,-177,-164.4,T0+6.4,PALE[3],['s'],{base:T0-.1,from:T0+1.2});roof(124,134,-177,-164.4,T0+6.6,TILE2,4,.5);

/* ================= the bell tower ================= */
const twO={c:0xeadfca},twI={c:0xe8dcc4,in:1},TM=T1+3.5,TT=T1+7;slab([[99.25,104.75,-192.75,-184.25]],T1,T1+.03,0xb8ac97,IN);
wall('x',99,105,-184.25,-184,T1,TM,[{a:101.3,b:102.7,hi:2.4,door:0x7a4a5a,name:'the bell tower',swing:-1}],twI,twO);wall('x',99,105,-184.25,-184,TM,TT,[{a:101.3,b:102.7,lo:.8,hi:2.6,win:1}],twI,twO);wall('x',99,105,-193,-192.75,T1,TT,[],twO,twI);wall('z',-192.75,-184.25,99,99.25,T1,TT,[],twO,twI);wall('z',-192.75,-184.25,104.75,105,T1,TT,[{a:-189.6,b:-188.2,lo:4.2,hi:6,win:1}],twI,twO);
stair(99.25,100.65,-185.6,-1,T1,0xb98b5e,0xe3d6bd);slab([[99.25,104.75,-192.75,-191.2]],TM-.14,TM,0xb98b5e,IN);stair(103.35,104.75,-191.2,1,TM,0xb98b5e,0xe3d6bd);
rail('x',100.65,103.35,-191.16,TM,0x7a4a5a,IN);for(let i=0;i<20;i+=2){const a=-185.6-(i+.5)*RUN,t=T1+ST*(i+1);deco(100.63,t,a-.018,100.67,t+.9,a+.018,0x7a4a5a,IN);deco(100.61,t+.86,a-RUN,100.68,t+.95,a+RUN,0x7a4a5a,IN);const b=-191.2+(i+.5)*RUN,u=TM+ST*(i+1);deco(103.33,u,b-.018,103.37,u+.9,b+.018,0x7a4a5a,IN);deco(103.31,u+.86,b-RUN,103.38,u+.95,b+RUN,0x7a4a5a,IN)}
slab([[99.25,103.35,-192.75,-184.25],[103.35,104.75,-192.75,-191.2],[103.35,104.75,-185.6,-184.25]],TT-.14,TT-.05,0xb58f62,IN);for(const[a,b,c,d]of[[99,103.35,-193,-184],[103.35,105,-193,-191.2],[103.35,105,-185.6,-184],[104.75,105,-191.2,-185.6]])B(a,TT-.05,c,b,TT,d,0xc3b59f,{cell:1.6});
rail('z',-191.2,-185.6,103.31,TT,0x7a4a5a);rail('x',103.35,104.75,-191.16,TT,0x7a4a5a);
for(const[a,b,c,d]of[[99,105,-184.25,-184],[99,105,-193,-192.75],[99,99.25,-192.75,-184.25],[104.75,105,-192.75,-184.25]]){B(a,TT,c,b,TT+.85,d,twO.c,{cell:2.4});deco(a-.05,TT+.85,c-.05,b+.05,TT+.95,d+.05,0xf3e6cd,{cell:3})}for(const x of[99,104.5])for(const z of[-193,-188.75,-184.5])B(x,TT+.85,z,x+.5,TT+3.2,z+.5,twO.c,{cell:2.4});
B(98.7,TT+3.2,-193.3,105.3,TT+3.5,-183.7,0xf3e6cd,{cell:3});roof(99,105,-193,-184,TT+3.5,0x5f7f8a,5,.7);deco(101.8,TT+6.9,-188.7,102.2,TT+8.6,-188.3,0x5f7f8a);
deco(101.2,TT+2.2,-190.2,101.4,TT+3.2,-190,0x4a4038);for(const[a,y,h]of[[.22,2.05,.2],[.34,1.7,.36],[.46,1.45,.27]])deco(101.3-a,TT+y,-190.1-a,101.3+a,TT+y+h,-190.1+a,0xd9a84a,{cell:1});deco(101.24,TT+1.28,-190.16,101.36,TT+1.46,-190.04,0x6b5138);LAMPS.push({x:101.6,y:TT+2.4,z:-187,c:0xffc06a,p:1.1,r:7});deco(101.9,TT+2.8,-187.1,102.1,TT+3.1,-186.9,0xf5dfa6,{glow:0xffd27a,gk:2.8});
lamp(102.2,T1+2.6,-187.6,0xffd9a0,1.1,7);lamp(102,TM+2.6,-189,0xffd9a0,.9,7);hang(102.2,-187.6,TM-.0,0xffe9bf,.5);
// the clock that came from somewhere else, and its keeper's table
{const x=104.72,y=T1+1.95,z=-187.4;for(let k=0;k<16;k++){const a=k/16*Math.PI*2;deco(x-.09,y+Math.sin(a)*.42-.09,z+Math.cos(a)*.42-.09,x+.03,y+Math.sin(a)*.42+.09,z+Math.cos(a)*.42+.09,0x5c3a26,{in:1,ns:1})}deco(x-.04,y-.36,z-.36,x+.02,y+.36,z+.36,0xf7f1e0,{in:1,lit:.6});deco(x-.06,y-.02,z-.02,x-.03,y+.26,z+.02,0x2a2a2a,IN);deco(x-.06,y-.02,z-.02,x-.03,y+.02,z+.2,0x2a2a2a,IN)}
table(103.6,-187.4,T1,.7,.9,0xb98b5e);chair(102.9,-187.4,T1,0,0x7d5a3c);seat('towerdesk',102.9,-187.4,T1,0);deco(103.5,T1+.76,-187.6,103.75,T1+.8,-187.2,0xf6f0e2,IN);pot(104.3,-184.8,T1,.9,IN);
deco(101.35,TM+2.75,-184,102.65,TM+2.8,-183.9,0xf3e6cd,{ns:1});

/* ================= Bea's house, at the very top ================= */
const beaO={c:0xf0e4cf},beaI={c:0xeed3b0,in:1,dado:0x7f9f8a},H=3.5;slab([[113.25,122.75,-203.75,-195.75]],T2,T2+.03,0x9a6a48,IN);
wall('x',113,123,-195.75,-195.5,T2,T2+H,[{a:115,b:116.4,hi:2.4,door:0xe8b84a,name:'Miss Bea\'s',swing:-1},{a:117.1,b:119.3,lo:.7,hi:2.6,win:1},{a:120,b:122.2,lo:.7,hi:2.6,win:1}],beaI,beaO);wall('x',113,123,-204,-203.75,T2,T2+H,[],beaO,beaI);wall('z',-203.75,-195.75,113,113.25,T2,T2+H,[{a:-201,b:-199.2,lo:.9,hi:2.5,win:1}],beaO,beaI);wall('z',-203.75,-195.75,122.75,123,T2,T2+H,[],beaI,beaO);
slab([[113.25,122.75,-203.75,-195.75]],T2+H-.25,T2+H-.12,0xf4ecd9,IN);roof(113,123,-204,-195.5,T2+H-.12,TILE,4,.5);B(120.6,T2+H,-202.4,121.4,T2+H+2.6,-201.6,0xc9a98c,{cell:2});
lamp(116,T2+2.6,-198.2,0xffcf8f,1.1,6.5);lamp(120.6,T2+2.6,-200.6,0xffcf8f,1,6.5);hang(116.2,-199.4,T2+H-.25,0xe59a5a,.7);hang(120.6,-200.6,T2+H-.25,0xf6dfae,.4);
B(113.5,T2,-203.7,116.3,T2+.92,-203.05,0xdac9a4,IN);deco(113.5,T2+.92,-203.72,116.3,T2+.97,-203,0x6d7d78,IN);deco(115.2,T2+.97,-203.6,115.9,T2+1.32,-203.15,0xc98a3a,IN);deco(115.28,T2+1.32,-203.52,115.82,T2+1.34,-203.23,0xe8902a,{in:1,lit:.6});shelf(116.7,120.2,-203.72,-203.36,T2,4,.45,0x8d6a47,{cols:[0xd98b3a,0xe0a13a,0xc9703a,0xf1dfb4],full:.8});
table(116.2,-199.4,T2,1.2,.9,0xb98b5e);chair(115.3,-199.4,T2,0,0x7d5a3c);chair(117.1,-199.4,T2,2,0x7d5a3c);seat('bea2',117.1,-199.4,T2,2);seat('bea1',115.3,-199.4,T2,0);for(let i=0;i<7;i++)deco(116.05+(i%2)*.02,T2+.76+i*.012,-199.55,116.4+(i%2)*.02,T2+.772+i*.012,-199.3,i%2?0xf1e6cb:0xe3d2ab,{in:1,ns:1});
easy(120.9,-197,T2,1,0x7a6f9a);seat('beaeasy',120.9,-197,T2,1,.47);B(120.6,T2,-203.6,122.6,T2+.45,-202,0x7d5a3c,{in:1,nocam:1});deco(120.65,T2+.45,-203.55,122.55,T2+.62,-202.05,0x9cc3c9,IN);deco(121.9,T2+.62,-203.4,122.5,T2+.76,-202.2,0xf6f0e2,IN);
deco(118.2,T2,-198.4,121.8,T2+.012,-196.2,0xb5735a,IN);deco(113.26,T2+1.7,-197.6,113.36,T2+1.76,-197.54,0x4a4038,IN);deco(113.28,T2+1.42,-197.75,113.5,T2+1.62,-197.4,0x35507a,IN);deco(113.5,T2+1.42,-197.7,113.6,T2+1.45,-197.45,0x2a3a55,IN);   // a postman's cap
deco(122.72,T2+1.2,-200.4,122.75,T2+1.9,-199.3,0x4a4038,IN);deco(122.7,T2+1.26,-200.34,122.73,T2+1.84,-199.36,0xe8dcc0,IN);deco(122.68,T2+1.5,-200.2,122.71,T2+1.55,-199.5,0x4c7f77,IN);pot(114,-196.4,T2,1,IN);pot(119.7,-196.1,T2,.8,IN);
// her garden, over everybody's roofs
bench(115.6,-190,T2,1,0x7a6f9a,{},'bea');for(const[x,z]of[[118.6,-190],[121,-190],[118.6,-193],[121,-193]]){B(x,T2,z-.5,x+1.7,T2+.22,z+.5,0x8d6a47,{nocam:1});deco(x+.06,T2+.22,z-.44,x+1.64,T2+.24,z+.44,0x4f3b2c);for(let i=0;i<8;i++){const u=x+.2+(i%4)*.42,v=z-.2+(i>>2)*.4,h=rr(.2,.42);deco(u,T2+.22,v,u+.05,T2+.22+h,v+.05,0x6f8f5a,{ns:1});deco(u-.05,T2+.2+h,v-.05,u+.1,T2+.36+h,v+.1,pick([0x9a7fc0,0x8a6fb5,0xb58ad0]),{ns:1})}}
tree(103,-200.4,1.4,T2,.6);tree(107,-203,1.1,T2,.6);tree(126.4,-201,1.3,T2,.6);B(97,T2,-206.6,134,T2+1.5,-206,0x4f8447,{cell:1.4});stop(96.4,134,-207,-206.4,T2,T2+12);B(125.4,T2,-206,126,T2+1.4,-188.4,0x4f8447,{cell:1.4});stop(125.8,126.6,-206,-188,T2,T2+12);stop(96.4,97,-206,-188,T2,T2+9);rail('z',-206,-193,97.2,T2,iron);rail('x',97.2,99,-188.1,T2,iron);stop(96,96.5,-188,-177,T1-.1,T1+14);
tower(126,134.4,-188,-177.2,T1+6,PALE[0],['w','s'],{base:T1-.1,from:T1+1.2});roof(126,134.4,-188,-177.2,T1+6.2,TILE,4,.5);tower(127.4,134,-203,-192,T2+4.4,PALE[2],['s','w'],{base:T2-.1,from:T2+1.1});roof(127.4,134,-203,-192,T2+4.6,TILE2,4,.5);
for(const x of[113,115.6,118.2,120.8,123.4]){pot(x,-187.5,T1,1.1);}B(113.6,T1,-187.9,122.6,T1+.3,-187.3,0x8d6a47,{nocam:1});bench(119,-184.9,T1,1,0xa9714a,{},'middle');
for(let i=0;i<16;i++){const u=i/15,x=99.4+u*8.2,y=T1+3.3-.45*Math.sin(u*Math.PI),z=-183.6;}
for(let i=0;i<30;i++){const x=rr(112,126),y=rr(T1,T2-.3);deco(x,y,-188,x+rr(.3,.7),y+rr(.2,.5),-187.92,pick([0x4f8447,0x5b9450,0x3f7040]),{ns:1})}
// the long road comes in here
stop(130,131,-151,-146,T0,T0+9);stop(130,131,-164.4,-158,T0,T0+9);B(130,T0,-151,150,T0+1.2,-150.4,0x4f8447,{cell:1.4});B(130,T0,-158.6,150,T0+1.2,-158,0x4f8447,{cell:1.4});for(const[x,z,s]of[[134,-148.4,1.3],[141,-161,1.5],[146,-148,1.4],[137.4,-161.4,1.2]])tree(x,z,s,T0,.7);tower(136,148,-176,-164,T0+5.4,PALE[2],['w','s'],{base:T0-.1,from:T0+1.2});roof(136,148,-176,-164,T0+5.6,TILE,4,.5);
// down in the city: what the river has brought Nell
deco(99.6,F0+1.3,17.45,102.2,F0+1.35,17.74,0x7d5a3c,IN);for(let i=0;i<9;i++){const x=99.72+i*.27;deco(x,F0+1.35,17.55,x+.17,F0+1.4,17.66,0xf6f0e2,{in:1,ns:1});deco(x+.05,F0+1.4,17.58,x+.12,F0+1.48,17.63,0xf6f0e2,{in:1,ns:1})}deco(99.9,F0+1.75,17.68,101.9,F0+2.3,17.72,0xf1e6cb,IN);sign('LIE',101.35,F0+1.83,17.66,.08,0x35507a,-1,{in:1,glow:0});

/* ================= names, points, places to be ================= */
const add=(id,say,x0,x1,z0,z1,y0,y1,fl,top)=>ROOMS.push({id,say,x0,x1,z0,z1,y0,y1,fl,top});
add('hut','in the honey hut',104.1,109.9,-109.9,-104.1,P-.3,P+2.9,P,P+2.75);add('mill','at the paper mill',97.12,107.48,-176.88,-165.12,T0-.3,T0+3.6,T0,T0+3.45);add('inn','at The Spare Room',111.52,119,-176.88,-165.12,T0-.3,T0+3.6,T0,T0+3.45);add('innroom','in the spare room',119,123.88,-176.88,-165.12,T0-.3,T0+3.6,T0,T0+3.45);
add('tower','in the bell tower',99.12,104.88,-192.88,-184.12,T1-.3,TT-.06,T1,99);add('bea','at home, at the top of the town',113.12,122.88,-203.88,-195.62,T2-.3,T2+3.4,T2,T2+3.25);
OUT.unshift({id:'behind',say:'behind the falls',x0:64,x1:80,z0:-153,z1:-146,y0:-6,y1:1.2},{id:'steps',say:'on the long steps',x0:88,x1:113.6,z0:-146,z1:-143.8,y0:P+.3,y1:30},{id:'belfry',say:'up in the belfry',x0:98.6,x1:105.4,z0:-193.4,z1:-183.6,y0:TT-.1,y1:TT+4},{id:'lip',say:'up where the river goes over',x0:62,x1:96.4,z0:-169,z1:-146,y0:T0-1,y1:30},
 {id:'square',say:'in the square, up in the town',x0:96,x1:150,z0:-165,z1:-146,y0:T0-.5,y1:30},{id:'middle',say:'on the middle terrace, up in the town',x0:96,x1:134,z0:-188,z1:-165,y0:T0+.1,y1:30},{id:'top',say:'at the top of the town',x0:96,x1:134,z0:-207,z1:-188,y0:T1+.2,y1:40},
 {id:'falls',say:'by the falls',x0:62,x1:112,z0:-146,z1:-128,y0:-6,y1:T0-1},{id:'meadow',say:'in the meadow, up the river',x0:62,x1:112,z0:-128,z1:-88,y0:-6,y1:T0});
W.TOWNP=['square','middle','top','belfry','mill','inn','innroom','tower','bea','lip'];
Object.assign(N,three({up1:[77.6,-50.6,P],up2:[77.2,-63,P],up3:[77.1,-76.4,P],up4:[77.1,-89.6,P],m1:[81.2,-96.4,P],m2:[88.4,-104,P],m2b:[95.4,-102.4,P],m2c:[106.6,-102.5,P],hu:[106.6,-106.4,P],m3:[91,-113,P],m4:[88.6,-123,P],fa1:[86.4,-133,P],fa2:[85.4,-140.8,P],fa3:[82,-145.1,P],cv0:[77.6,-145,P],cv1:[77.4,-148.2,P+.17],cv2:[73,-150.8,P+.17],
 st0:[86.8,-144.9,P],st1:[FX[1]-1,-144.6,P+ST*22],st2:[FX[2]-1,-144.6,P+ST*44],st3:[112.2,-144.9,T0],s0:[112.2,-148.6,T0],sqW:[101,-150.6,T0],sqM:[109.5,-157,T0],sqE:[121,-152.4,T0],sqB:[120.4,-159.6,T0],x1:[88,-150.8,T0],x2:[76.6,-150.6,T0],
 md:[102.15,-163,T0],mi:[102.15,-167.4,T0],mi2:[101.4,-172.4,T0],mi3:[103.8,-168,T0],id:[115,-163,T0],ii:[115,-167.2,T0],i2:[115.4,-171,T0],i3:[115.4,-173.7,T0],i4:[120.5,-170.65,T0],i5:[120.5,-174,T0],
 ta:[109.5,-163.6,T0],tb:[109.5,-170.4,T1],tc:[109.5,-180.4,T1],tw:[102,-181.6,T1],tw1:[102,-185,T1],tw1b:[99.95,-184.95,T1],tw2:[99.95,-192,TM],tw3:[104.05,-192,TM],tw4:[104.05,-184.95,TT],tw5:[102,-185.6,TT],tw6:[100.1,-189,TT],te:[119,-180.6,T1],td:[109.5,-183,T1],tf:[109.5,-189.4,T2],y0:[115.7,-193.6,T2],y1:[115.7,-197.4,T2],y2:[118.6,-200.6,T2],y3:[114.6,-201.8,T2],y4:[114.3,-198.4,T2],y5:[110,-198,T2],y6:[113.8,-191.6,T2]}));
const links='q6-up1 up1-up2 up2-up3 up3-up4 up4-m1 m1-m2 m2-m2b m2b-m2c m2c-hu m2-m3 m3-m4 m4-fa1 fa1-fa2 fa2-fa3 fa3-cv0 cv0-cv1 cv1-cv2 fa2-st0 st0-st1 st1-st2 st2-st3 st3-s0 s0-sqW s0-sqM s0-sqE sqM-sqW sqE-sqB sqM-ta sqB-id ta-id ta-md md-mi mi-mi2 mi-mi3 id-ii ii-i2 i2-i3 i2-i4 i4-i5 ta-tb tb-tc tc-tw tw-tw1 tw1-tw1b tw1b-tw2 tw2-tw3 tw3-tw4 tw4-tw5 tw5-tw6 tc-te tc-td td-tf tf-y0 y0-y1 y1-y2 y1-y4 y4-y3 tf-y5 tf-y6 y6-y0 sqW-x1 x1-x2 sqW-md'.split(' ').map(s=>s.split('-'));
LINK.push(...links);wire(links);
W.ENDS.push({ax:'x',at:129.4,s:1,id:'town',r:[120,160,-170,-140]});
Object.assign(SPOTS,{
 hive1:['m2b',97.4,-100.6,90,'work'],hive2:['m2b',100.6,-100.6,90,'work'],honey:['hu',105.5,-107,180,'work'],hutsit:['hu',107.8,-106.9,0,'sit',.46],meadsit:['m2',94.2,-106.2,90,'sit',.46],marsteps:['m2c',104.6,-102.9,90,'stand'],mbridge:['up4',78.6,-90.2,90,'stand'],
 fallsit:['fa1',83.4,-136,180,'sit',.46],fallsit2:['fa1',83.4,-136.8,180,'sit',.46],behindsit:['cv2',70,-152.25,90,'sit',.43],behindsit2:['cv2',72.4,-152.25,90,'sit',.43],fallstand:['fa3',80.8,-143.6,150,'stand'],stepsit:['st1',FX[1]-1.4,-145.55,90,'sit',.46],
 lipA:['x2',74.4,-151.2,120,'work'],lipB:['x2',75.6,-152.4,90,'sit',.46],lipC:['x2',74.8,-152.4,90,'draw',.46],viewsit:['sqW',103.4,-147,270,'sit',.46],viewsit2:['sqW',102.6,-147,270,'sit',.46],squaresit:['sqE',122.2,-155.4,0,'sit',.46],squaresit2:['sqE',122.2,-154.6,0,'sit',.46],well:['sqE',119.2,-153.6,270,'work'],hens:['sqB',122,-160.9,0,'work'],rag:['mi',98.9,-168,120,'work'],vat:['mi2',100.2,-172.5,180,'work'],hangup:['mi2',101.8,-174.6,0,'work'],milldesk:['mi3',104.8,-169.5,0,'draw',.46],milldoor:['md',100.9,-162.8,110,'stand'],millfloor:['mi',99.6,-166.4,180,'stand'],
 innbar:['i3',116.6,-173.9,90,'stand'],innfire:['i2',113.6,-172.3,270,'sit',.47],inntable:['ii',116.45,-168,0,'sit',.46],inntable2:['ii',118.15,-168,180,'sit',.46],innbed:['i4',120.9,-168.4,0,'work'],inndoor:['id',116.6,-163.8,90,'stand'],innfire2:['ii',113.7,-168.7,90,'sit',.47],
 towerdesk:['tw1',102.9,-187.4,0,'sit',.46],clock:['tw1',103,-185.4,300,'stand'],bell:['tw6',100.3,-190.6,20,'work'],belview:['tw5',101.4,-184.7,90,'lean'],towerdoor:['tw',103.4,-183.1,90,'stand'],midsit:['te',119.4,-184.9,90,'sit',.46],midsit2:['te',118.6,-184.9,90,'sit',.46],
 beastove:['y3',115.5,-202.6,270,'work'],beasit:['y2',117.1,-199.4,180,'draw',.46],beaeasy:['y1',120.9,-197,90,'sit',.47],beagarden:['y0',118,-191.5,0,'work'],beabench:['y6',115.2,-190,90,'sit',.46],beabench2:['y6',116,-190,90,'sit',.46],beapath:['y5',107.6,-196,200,'stand'],beadoor:['y0',114.8,-194.6,300,'stand'],pathbench:['up2',74.9,-64.6,0,'sit',.46]});
SPOTS.beasit2=['y4',115.3,-199.4,0,'sit',.46];

L(77.1,P,-83,'The river turns a corner here. On the handrail someone has written "first bend", and someone else, "says who?"');
L(99,P,-98.8,'Four hives, with their names painted on: Tuesday, Thursday, Aunt, and The Other One.',2);
L(108,P,-109,'Shelves of honey. The labels only say where the bees had been. "Clover." "Lime tree." "Somewhere with oranges."');
L(109.3,P,-107.3,'Dots on a sheet of paper, one for every bee that came home on the first of May. Underneath: "and one late."',1.5);
L(83.8,P,-133.6,'The falls. You can feel them in the ground before you hear them, and hear them before you look.',2);
L(74.4,P+.17,-151.6,'Names in the rock, hundreds of them, worn soft. The lowest are about as high as a child can reach. Two of them say "Bea" and "Adela", and one of those is spelled wrong.',1.8);
L(70.4,P+.17,-148.4,'From in here the whole valley is made of water. Shapes go by on the other side, green ones mostly.',1.8);
L(FX[1]-.2,P+ST*22,-144.9,'A line in the stone says "a third". Below it, scratched in, "Liar."',1.3);
L(74.2,T0,-149,'The river goes over the edge here without slowing down at all. Far off, under the smoke, is the city, no bigger than a hand.',2);
L(116,T0,-149.6,'The town\'s name. It says STAIR, more or less. There are two holes in the right-hand end, where there used to be some more sign.',2);
L(119.2,T0,-153.8,'A well. If you say something into it, it keeps it.',1.6);
L(122.2,T0,-160.6,'A number nine bus, with ferns on the roof. Something inside it clucks.',1.7);
L(100.2,T0,-171.4,'A vat of something like porridge. In an hour it will be a letter.',1.6);
L(105,T0,-171.4,'A stack of envelopes, all alike. Hold one to the light, and it\'s a little thinner along the fold.',1.4);
L(103.6,T0,-174.2,'Sheets of paper hung up to dry like very quiet washing.',1.6);
L(115.4,T0,-174,'Hooks for four keys. Beside them, framed, is a laundry ticket: 214.',1.6);
L(121,T0,-168,'A bed with one sheet, very neatly folded back, so you\'d hardly notice.',1.4);
L(104,T1,-186.2,'A big wall clock, made for some other wall. It\'s exactly right. A label on the side says "to be called for."',1.5);
L(101.3,TT,-189,'The bell. There\'s dust on the rope, and the dust has been left there with some care.',1.7);
L(102,TT,-184.8,'All of it at once: the roofs, the river coming out of the hill, the meadow, the bends, and at the end of everything the city, with its two bridges like two small stitches.',1.5);
L(116.2,T2,-198.6,'A pile of envelopes, worn as thin as petals. Eighteen of them.',1.4);
L(118.4,T2,-202.8,'Marmalade, a year and a word on each. "Smug." "Better than hers." "Sorry."',1.5);
L(113.9,T2,-197.4,'A postman\'s cap on a hook, brushed. There isn\'t a coat to go with it.',1.4);
L(94.9,T0,-162.6,'The stream is hardly a step across. It doesn\'t look like something that would one day need a bridge.',1.9);
/* ================= and all of it goes to its real place ================= */
{const q=(o,a,b)=>{for(const k of a)if(o[k]!==undefined)o[k]+=HX;for(const k of b)if(o[k]!==undefined)o[k]+=HZ},far=z=>z<-78.7;
 const each=(k,f)=>{for(let i=was[k]||0;i<(W[k]||[]).length;i++)f(W[k][i])};
 each('BOX',b=>{if(far((b.z0+b.z1)/2)&&!b.far)q(b,['x0','x1'],['z0','z1'])});each('LAMPS',b=>far(b.z)&&q(b,['x'],['z']));each('LOOKS',b=>far(b.z)&&q(b,['x'],['z']));each('SEATS',b=>far(b.z)&&q(b,['x','bx'],['z','bz']));
 each('GLASS',b=>far((b.z0+b.z1)/2)&&q(b,['x0','x1'],['z0','z1']));for(const k of['ROOMS','OUT'])for(const b of W[k].filter(b=>far((b.z0+b.z1)/2)))if(!b.moved){b.moved=1;q(b,['x0','x1'],['z0','z1'])}
 each('DOORS',d=>{if(far(d.ax==='x'?d.t:(d.a+d.b)/2)){if(d.ax==='x'){d.a+=HX;d.b+=HX;d.t+=HZ}else{d.a+=HZ;d.b+=HZ;d.t+=HX}}});
 each('ENDS',e=>{if(e.r&&far(e.r[3])){e.at+=e.ax==='x'?HX:HZ;e.r=[e.r[0]+HX,e.r[1]+HX,e.r[2]+HZ,e.r[3]+HZ]}});
 each('WATERS',w=>{if(far((w[2]+w[3])/2)){w[0]+=HX;w[1]+=HX;w[2]+=HZ;w[3]+=HZ}});for(const k of['HIVES','HENS'])for(const h of W[k]){h[0]+=HX;h[1]+=HZ}
 for(const k in N)if(!wasN.has(k)&&far(N[k][2])){N[k][0]+=HX;N[k][2]+=HZ}for(const k in SPOTS)if(!wasS.has(k)&&far(SPOTS[k][2])){SPOTS[k][1]+=HX;SPOTS[k][2]+=HZ}
 q(W.FALLS,['x0','x1'],['z']);q(W.WHEEL,['x'],['z'])}
if(typeof module!=='undefined')module.exports=W;
})(typeof window!=='undefined'?window:globalThis);
