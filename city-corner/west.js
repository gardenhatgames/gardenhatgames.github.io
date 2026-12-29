// Three doors that used to be painted on (a doughnut shop, a hall, a fish shop), and the street west of the arch:
// a tailor with a flat over it, the garage where the buses sleep, a garden where a house used to be, a court and a station up in the air.
(function(root){
'use strict';
const W=root.WORLD||require('./palms.js'),{F0,F1,F2,BOX,LAMPS,ROOMS,OUT,N,LINK,SPOTS,KIT}=W;
const {B,deco,IN,put,wall,slab,lamp,sign,signW,hang,shelf,pot,table,chair,seat,bench,rail,tower,tree,hedge,post,L,wire,three,ST,RUN,easy,GR,far,FAR,bed,picX,picZ,rug}=KIT;
let sd=97;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,pick=a=>a[rnd()*a.length|0],rr=(a,b)=>a+rnd()*(b-a);
const cream=0xf3e6cd,iron=0x3f4f55,hide={hide:1,nocam:1},stop=(x0,x1,z0,z1,y0,y1)=>B(x0,y0,z0,x1,y1,z1,0,{hide:1,nocam:1});
// letters on a south-side front (they read from the street) and on a north-side one
const over=(t,x,y,s,c)=>sign(t,x+signW(t,s)/2,y,7,s,c,-1),under=(t,x,y,s,c,z=-7)=>sign(t,x-signW(t,s)/2,y,z,s,c,1);

/* ================= the doughnut shop, across from The Palms: x 20..28 ================= */
const dOut={c:0xf2c9c4},dIn={c:0xfbeee0,in:1,dado:0xe98fa0},dY=F0;
B(20,-.5,7,28,F0,17,0x9a7b5c);B(20,-.5,17,28,F1,20,0xb98a94);
wall('x',20,28,7,7.25,F0,F1,[{a:21.05,b:22.5,hi:2.45,door:0xd9546a,name:'the doughnut shop',swing:1,glass:1},{a:23.2,b:27.4,lo:.7,hi:2.7,win:1}],dOut,dIn);
wall('z',7.25,17,20,20.25,F0,F1,[],dOut,dIn);wall('z',7.25,17,27.75,28,F0,F1,[],dIn,dOut);wall('x',20.25,27.75,16.75,17,F0,F1,[],dIn,dOut);
slab([[20.25,27.75,7.25,16.75]],F0-.02,F0+.005,0xf3ead8,IN);for(let i=0;i<8;i++)for(let j=0;j<10;j++)if((i+j)%2)deco(20.25+i*.9375,F0,7.25+j*.95,20.25+(i+1)*.9375,F0+.008,7.25+(j+1)*.95,0xd98a98,{in:1,ns:1});
slab([[20.25,27.75,7.25,16.75]],F1-.27,F1-.13,0xfbf4e6,IN);
deco(19.96,F1-.15,6.88,28.04,F1+.1,7.02,cream,{cell:3});over('DOUGHNUTS',24,F1-.67,.1,0xd9546a);over('OPEN ALL NIGHT',25.3,F0+2.32,.026,0x8c3b57);
for(let i=0;i<16;i++)deco(20.2+i*.48,F1-.78,6.2,20.68+i*.48,F1-.72,7,i%2?0xfbf4e6:0xe98fa0);for(let i=0;i<16;i++)deco(20.2+i*.48,F1-.98,6.17,20.68+i*.48,F1-.72,6.22,i%2?0xfbf4e6:0xe98fa0);
lamp(24,F0+2.7,9.6,0xfff0d0,1.25,7);lamp(23.4,F0+2.7,14.2,0xfff0d0,1.2,7);for(const[x,z]of[[22.4,9.6],[25.6,9.6],[22.6,14.2],[25.8,14.2]])deco(x-.6,F1-.3,z-.08,x+.6,F1-.27,z+.08,0xfff8e6,{in:1,lit:1});LAMPS.push({x:25.3,y:1.6,z:6.1,c:0xffd9a0,p:1.1,r:5.5});
B(22.9,F0,11.9,27.75,F0+.5,12.6,0xe98fa0,IN);deco(22.88,F0+.5,11.88,27.75,F0+.54,12.62,0xfbf4e6,IN);deco(22.88,F0+.86,11.95,27.75,F0+.89,12.6,0xdfe9ea,IN);deco(22.86,F0+1.2,11.86,27.75,F0+1.26,12.64,0xfbf4e6,IN);B(22.9,F0+.5,12.52,27.75,F0+1.2,12.6,0xf6ead6,IN);for(const x of[22.88,24.5,26.1,27.7])deco(x,F0+.54,11.88,x+.03,F0+1.2,11.92,0xc9ccd0,IN);
for(const y of[.54,.89])for(let i=0;i<14;i++)for(let j=0;j<2;j++){if(rnd()<(y>.6?.3:.12))continue;const x=23.1+i*.325,z=12+j*.24,c=pick([0xc98a4a,0x7a4a2c,0xe98fa0,0xf6ead6,0xd9a052]);deco(x,F0+y,z,x+.2,F0+y+.075,z+.18,c,{in:1,ns:1});deco(x+.07,F0+y+.075,z+.06,x+.13,F0+y+.08,z+.12,0x5a3a26,{in:1,ns:1})}
deco(23.05,F0+1.26,12,23.5,F0+1.58,12.45,0x3f4d52,IN);deco(23.1,F0+1.42,11.98,23.45,F0+1.54,12,0x9fc7b8,IN);
for(let k=0;k<9;k++)deco(26.7+(k%2)*.03,F0+1.26+k*.05,12.02,27.35+(k%2)*.03,F0+1.305+k*.05,12.5,k%3?0xf2a9b4:0xf6b9c2,{in:1,ns:1});
B(24,F0,16.05,26.6,F0+.92,16.72,0xb9bec2,IN);for(let i=0;i<2;i++)deco(24.15+i*1.2,F0+.9,16.12,25.15+i*1.2,F0+.93,16.66,0x8a5a2a,IN);deco(23.9,F0+2,15.95,26.7,F0+2.5,16.75,0xa9aeb2,IN);B(20.4,F0,15.7,23.4,F0+.9,16.72,0xd9c6a0,IN);deco(20.6,F0+.9,15.9,22.6,F0+.98,16.5,0xf1e3c4,IN);deco(22.7,F0+.95,16,22.8,F0+1.02,16.6,0xa97b4c,IN);
for(let k=0;k<6;k++){deco(27,F0+.3+k*.28,13.3,27.7,F0+.33+k*.28,14.7,0xb9bec2,IN);if(k%2)for(let i=0;i<5;i++)deco(27.1,F0+.33+k*.28,13.4+i*.25,27.5,F0+.4+k*.28,13.57+i*.25,pick([0xc98a4a,0xd9a052]),{in:1,ns:1})}B(27,F0,13.3,27.72,F0+1.8,14.7,0,hide);
table(24.3,9.2,F0,.8,.8,0xfbf4e6);chair(23.5,9.2,F0,0,0xe98fa0);chair(25.1,9.2,F0,2,0xe98fa0);seat('dnA',23.5,9.2,F0,0);seat('dnB',25.1,9.2,F0,2);table(26.75,10.1,F0,.7,.8,0xfbf4e6);chair(26.75,9.3,F0,1,0x7fb0a8);seat('dnC',26.75,9.3,F0,1);
deco(24.1,F0+.76,9,24.45,F0+.79,9.3,0xf6f0e2,IN);deco(24.12,F0+.79,9.02,24.4,F0+.81,9.26,0x3f6f93,IN);deco(24.55,F0+.76,9.3,24.65,F0+.88,9.4,0xf6f0e2,IN);deco(26.5,F0+.76,9.95,26.95,F0+.775,10.35,0xe9e4d6,IN);deco(27,F0+.76,9.9,27.09,F0+.87,9.99,0xf6f0e2,IN);
picX(20.25,F0+1.5,13.1,13.9,.6,0xe9d7a0,0x4f9fb0);picX(20.25,F0+1.55,9.6,10.1,.45,0xf6f0e2,0xc9503f);picX(27.75,F0+1.45,10.9,11.5,.6,0x9fcad6,0xe8b84a,-1);pot(20.6,7.75,F0,1.1,IN,0xe8b84a);
tower(20,28,7,20,12.4,0xb98a94,['n'],{base:F1-.13,from:4.7});

/* ================= the hall, behind the bus stop: x -28..-12, one tall room that everybody borrows ================= */
const H1=F0+5.2,hOut={c:0x8b9bb0},hIn={c:0xeee2c8,in:1,dado:0x7d9a86};
B(-28,-.5,7,-12,F0,17,0x9a7b5c);B(-28,-.5,17,-12,H1,20,0x8b9bb0);
wall('x',-28,-12,7,7.25,F0,H1,[{a:-27,b:-24.7,lo:1.2,hi:4.2,win:1},{a:-23.6,b:-21.3,lo:1.2,hi:4.2,win:1},{a:-20.2,b:-17.9,lo:1.2,hi:4.2,win:1},{a:-14.7,b:-13.2,hi:2.5,door:0x3f6f5a,name:'the hall across the road',swing:1}],hOut,hIn);
wall('z',7.25,17,-28,-27.75,F0,H1,[],hOut,hIn);wall('z',7.25,17,-12.25,-12,F0,H1,[],hIn,hOut);wall('x',-27.75,-12.25,16.75,17,F0,H1,[],hIn,hOut);
slab([[-27.75,-12.25,7.25,16.75]],F0-.02,F0+.005,0xc2925c,IN);for(let i=1;i<32;i++)deco(-27.75,F0,7.25+i*.3,-12.25,F0+.004,7.265+i*.3,0x9a7044,{in:1,ns:1});slab([[-27.75,-12.25,7.25,16.75]],H1-.27,H1-.13,0xf6efdf,IN);
for(const x of[-24,-20,-16])deco(x-.12,H1-.5,7.25,x+.12,H1-.27,16.75,0x9a7044,IN);
deco(-28.04,H1-.12,6.88,-11.96,H1+.12,7.02,cream,{cell:3});over('HALL',-13.95,F0+2.8,.12,0xf1e6cb);
{const o=(x0,x1,z0,z1,c)=>deco(x0,F0+.004,z0,x1,F0+.012,z1,c,{in:1,ns:1});o(-23.9,-16.4,8.2,8.26,0xf6f0e2);o(-23.9,-16.4,15.2,15.26,0xf6f0e2);o(-23.9,-23.84,8.2,15.26,0xf6f0e2);o(-16.46,-16.4,8.2,15.26,0xf6f0e2);o(-20.2,-20.14,8.2,15.26,0xc9503f);}
for(let i=0;i<30;i++){const a=i/30*Math.PI*2;deco(-22+Math.cos(a)*2-.05,F0+.004,11.7+Math.sin(a)*2-.05,-22+Math.cos(a)*2+.05,F0+.013,11.7+Math.sin(a)*2+.05,0xd8c39a,{in:1,ns:1})} // the floor is paler where people go round
B(-27.75,F0,8.2,-25.2,F0+.4,15.8,0xa9774a,IN);deco(-25.24,F0,8.15,-25.16,F0+.44,15.85,0x7d5233,IN);for(let i=0;i<8;i++){deco(-27.72,F0+.4,8.3+i*.22,-27.6,F0+3.9,8.46+i*.22,i%2?0x8c3b45:0x7a2f3b,IN);deco(-27.72,F0+.4,14.0+i*.22,-27.6,F0+3.9,14.16+i*.22,i%2?0x8c3b45:0x7a2f3b,IN)}deco(-27.72,F0+3.7,8.2,-27.5,F0+4.1,15.8,0x8c3b45,IN);
for(const x of[-23.2,-18.6,-14.4]){lamp(x,F0+4,11.6,0xffe2b0,1.35,8);hang(x,11.6,H1-.5,0xfff0cf,.5)}
for(let i=0;i<13;i++){const x=-27+i*1.12,y=F0+3.7-Math.sin(i/12*Math.PI)*.45;deco(x-.11,y,12.9-.11,x+.11,y+.3,12.9+.11,i%2?0xf6efe0:0xd9503f,{in:1,lit:.75,ns:1});deco(x-.01,y+.3,12.89,x+.01,y+.42,12.91,0x4a4038,{in:1,ns:1});if(i<12)deco(x,y+.4,12.895,x+1.12,y+.42,12.905,0x4a4038,{in:1,ns:1})}
// half a table-tennis table, with the other half folded up in front of it
B(-17.3,F0+.72,13.8,-15.95,F0+.77,15.3,0x2f6f5a,{in:1,nocam:1});deco(-17.3,F0+.77,14.53,-15.95,F0+.774,14.57,0xf6f0e2,IN);B(-15.95,F0+.5,13.8,-15.9,F0+2.05,15.3,0x2f6f5a,IN);deco(-15.96,F0+.77,14.53,-15.95,F0+2.05,14.57,0xf6f0e2,IN);deco(-15.99,F0+.77,13.75,-15.96,F0+.92,15.35,0xf1f1ea,IN);for(const x of[-17.1,-16.05])for(const z of[13.95,15.15])deco(x-.03,F0,z-.03,x+.03,F0+.72,z+.03,0x4a4f55,IN);B(-17.3,F0,13.8,-15.9,F0+.72,15.3,0,hide);
for(let i=0;i<6;i++){chair(-26.2+i*1.02+1.6,16.2,F0,3,[0x9a7048,0x8a6040][i%2]);if(i%2)seat('hall'+i,-24.6+i*1.02,16.2,F0,3)}for(let k=0;k<7;k++)deco(-13.3+k*.09,F0,15.3,-13.26+k*.09,F0+.95,15.8,0x9a7048,{in:1,ns:1});B(-13.35,F0,15.25,-12.6,F0+.95,15.85,0,hide);
B(-18.1,F0,16.3,-17.3,F0+.8,16.72,0x7d5a3c,IN);deco(-17.95,F0+.8,16.35,-17.45,F0+1.08,16.6,0x35373f,IN);for(const x of[-17.88,-17.62])deco(x,F0+.86,16.33,x+.13,F0+1.0,16.36,0x9aa3a6,IN);
deco(-12.29,F0+1.05,9.2,-12.25,F0+2.15,11,0xb98b5e,IN);[[9.3,1.55,0xf6f0e2],[9.75,1.2,0xe8b84a],[9.9,1.65,0xf6f0e2],[10.35,1.3,0xc8dfe0],[10.6,1.7,0xf2a9b4]].forEach(([z,y,c])=>deco(-12.31,F0+y,z,-12.29,F0+y+.34,z+.32,c,IN));
B(-12.9,F0,12.4,-12.28,F0+.9,14,0x6a7f74,IN);deco(-12.92,F0+.9,12.38,-12.28,F0+.95,14.02,0xe9e2d0,IN);deco(-12.7,F0+.95,12.6,-12.45,F0+1.35,12.85,0xb9bec2,IN);for(let i=0;i<5;i++)deco(-12.75,F0+.95,13.1+i*.14,-12.66,F0+1.04,13.19+i*.14,0xf6f0e2,{in:1,ns:1});
tower(-28,-12,7,20,11.2,0x8b9bb0,['n'],{base:H1-.13,from:6.7});

/* ================= the fish shop, beside the barber: x 50..61 ================= */
const fOut={c:0x9a8fae},fIn={c:0x37566a,in:1};
B(50,-.5,7,61,F0,17,0x6a6a72);B(50,-.5,17,61,F1,20,0x9a8fae);
wall('x',50,61,7,7.25,F0,F1,[{a:50.9,b:54.3,lo:.6,hi:2.7,win:1},{a:55.2,b:56.7,hi:2.45,door:0x35607a,name:'the fish shop',swing:1,glass:1},{a:57.6,b:60.3,lo:.6,hi:2.7,win:1}],{c:0x35607a},fIn);
wall('z',7.25,17,50,50.25,F0,F1,[],fOut,fIn);wall('z',7.25,17,60.75,61,F0,F1,[],fIn,fOut);wall('x',50.25,60.75,16.75,17,F0,F1,[],fIn,fOut);
slab([[50.25,60.75,7.25,16.75]],F0-.02,F0+.005,0x59666c,IN);slab([[50.25,60.75,7.25,16.75]],F1-.27,F1-.13,0x4a6272,IN);
deco(49.95,F1-.15,6.88,61.05,F1+.1,7.02,cream,{cell:3});over('FISH',55.95,F1-.66,.1,0x9fe0e6);LAMPS.push({x:52.6,y:1.4,z:6.2,c:0x6fc4d8,p:.9,r:4.5},{x:59,y:1.4,z:6.2,c:0x6fc4d8,p:.9,r:4.5});
W.TANKS=[];// face: which way it looks
const WAT=[0x2f86a0,0x2a7896,0x3a93a4,0x2f7f8c];
const tank=(x0,x1,z0,z1,y,h,face,n)=>{const c=pick(WAT),t=.025,o={in:1,lit:.62},d=0x23303a,along=face%2;deco(x0,y-.05,z0,x1,y,z1,d,IN);deco(x0,y+h,z0,x1,y+h+.06,z1,d,IN);
 if(!along){const b=face?x1-t:x0;deco(b,y,z0,b+t,y+h,z1,c,o);for(const z of[z0,z1-t])deco(x0,y,z,x1,y+h,z+t,c,o)}else{const b=face===1?z0:z1-t;deco(x0,y,b,x1,y+h,b+t,c,o);for(const x of[x0,x1-t])deco(x,y,z0,x+t,y+h,z1,c,o)}
 deco(x0+t,y,z0+t,x1-t,y+.05,z1-t,pick([0xc9b48a,0xd8c9a8,0x8a8f92]),{in:1,lit:.5});deco(x0+.02,y+h-.012,z0+.02,x1-.02,y+h,z1-.02,0xe6fbff,{in:1,lit:1});const N_=Math.max(2,((x1-x0)*(z1-z0)*7)|0);for(let i=0;i<N_;i++){const x=rr(x0+.08,x1-.12),z=rr(z0+.08,z1-.12),q=rr(.12,h*.7);deco(x,y+.05,z,x+.03,y+.05+q,z+.03,pick([0x4f9a5a,0x7fb55a,0x3f8a6a,0xb5563f]),{in:1,lit:.55,ns:1})}
 W.TANKS.push({x0:x0+.07,x1:x1-.07,y0:y+.1,y1:y+h-.07,z0:z0+.07,z1:z1-.07,n})};
for(let i=0;i<4;i++)for(const[y,h]of[[.62,.46],[1.3,.46]]){tank(50.3,50.86,8.4+i*1.8,10.05+i*1.8,F0+y,h,0,5)}B(50.26,F0,8.35,50.9,F0+1.86,15.5,0,hide);deco(50.26,F0,8.38,50.88,F0+.57,15.48,0x23303a,IN);
for(let i=0;i<2;i++)for(const y of[.62,1.3]){tank(53.32,53.72,9.7+i*2.2,11.75+i*2.2,F0+y,.46,2,4);tank(53.76,54.16,9.7+i*2.2,11.75+i*2.2,F0+y,.46,0,4)}B(53.3,F0,9.65,54.18,F0+1.86,14,0,hide);deco(53.32,F0,9.68,54.16,F0+.57,13.98,0x23303a,IN);
for(let i=0;i<2;i++)for(const y of[.62,1.3])tank(60.15,60.7,8.5+i*1.9,10.25+i*1.9,F0+y,.46,2,4);B(60.1,F0,8.45,60.74,F0+1.86,12.2,0,hide);deco(60.13,F0,8.48,60.72,F0+.57,12.18,0x23303a,IN);
tank(54.9,59.2,15.75,16.68,F0+.62,1.35,3,0);W.BIGTANK={x0:55.2,x1:58.9,y:F0+1.25,z:16.12};B(54.86,F0,15.72,59.24,F0+2.03,16.72,0,hide);deco(54.88,F0,15.74,59.22,F0+.57,16.7,0x23303a,IN);
B(57.3,F0,11.4,59.2,F0+.95,12,0x35607a,IN);deco(57.25,F0+.95,11.35,59.25,F0+1,12.05,0xc9d4d6,IN);deco(58.6,F0+1,11.5,58.95,F0+1.12,11.85,0x23252c,IN);deco(57.6,F0+1,11.55,58,F0+1.02,11.85,0xf6f0e2,IN);deco(58.2,F0+1,11.6,58.35,F0+1.22,11.75,0xe8b84a,IN);
lamp(52.2,F0+1.6,12,0x7fd0e6,1.15,5.5);lamp(56.8,F0+1.9,14.6,0x7fd0e6,1.25,6);lamp(58.6,F0+2.3,10.4,0xffd9a0,.8,4.5);lamp(56,F0+2.4,8.6,0x9fdce8,.6,4);hang(58.3,11.7,F1-.27,0xffe0a6,.55);
for(let k=0;k<3;k++)deco(60.2,F0,13.2+k*.62,60.7,F0+.5+k*.12,13.75+k*.62,[0x6a7a80,0xd9c6a0,0x7a8a72][k],IN);picX(50.25,F0+2.1,10.6,11.8,.6,0xe9d7a0,0x4f7f93);
tower(50,61,7,20,14.6,0x9a8fae,['n','e'],{base:F1-.13,from:4.7});

/* ================= under the arch, which you can walk through now ================= */
for(let i=BOX.length-1;i>=0;i--){const b=BOX[i];if(b.c===0x191b21&&b.x1<-44&&!b.in||b.far&&b.cell===30&&(b.x0+b.x1)/2<-40&&(b.x0+b.x1)/2>-140&&Math.abs((b.z0+b.z1)/2)<62)BOX.splice(i,1);else if(b.c===0x2b2d35&&b.x0<-30)b.c=0xa08a76;else if(b.c===0x23252c&&b.x0<-45&&b.y0>4)b.c=0x7f7064}
for(const x of[-34,-40.5]){for(const z of[-5.4,5.4]){deco(x-.12,4.55,z-.12,x+.12,4.9,z+.12,0xf5dfa6,{glow:0xffd27a,gk:2.6});LAMPS.push({x,y:4.4,z,c:0xffb45a,p:1,r:7})}}
for(let i=0;i<16;i++){const x=-44.6+i*.86;deco(x,F0+rr(.8,1.2),-6.96,x+rr(.5,.8),F0+rr(1.7,2.3),-6.94,pick([0xe9dcc3,0xd98b6a,0x7fa3ac,0xe8b84a,0xc9d0c4,0xb58a9a]),{ns:1})}
{const q=-46;for(const z of[-7,7])deco(q-.12,F0,z-.35,q+.2,5.1,z+.35,0xefe3cc,{cell:3});deco(q-.12,4.75,-7,q+.2,5.2,7,0xefe3cc,{cell:3});for(let i=0;i<5;i++)for(let y=6.6;y<14.6;y+=3.1){const z=-10+i*5-.6,lit=rnd()<.6;deco(q-.05,y-.1,z-.1,q,y+1.7,z+1.3,0xefe3cc,{ns:1});deco(q-.07,y,z,q,y+1.6,z+1.2,0x7f9aa6,{glow:lit?0xffc46b:0x20262e,gk:lit?.8:.3,ns:1});deco(q-.09,y,z+.57,q,y+1.6,z+.63,0xefe3cc,{ns:1})}}

/* ================= the street beyond ================= */
B(-125,-1,-4,-44,0,4,0x5b5f68,{cell:2,ground:1});
for(const s of[-1,1]){B(-125,-1,4*s,-44,F0,7.3*s,0xcdc3b3,{cell:1.7,ground:1});deco(-125,F0-.02,4*s,-44,F0+.012,4.22*s,0xe6dece,{cell:3});for(let x=-112;x<-46;x+=1.75)deco(x,F0,4.3*s,x+.03,F0+.006,7*s,0xb9ae9d,{ns:1})}
for(let x=-111;x<-44;x+=3.4)if(!(x>-75.5&&x<-70))deco(x,0,-.07,x+1.7,.012,.07,0xe9e2cf,{ns:1});for(let i=0;i<8;i++)deco(-73.4,0,-3.72+i*.98,-70.6,.013,-3.72+i*.98+.52,0xf1ead9,{ns:1});
for(const x of[-50.4,-62.6,-83.5,-96.5])post(x,-4.35,1);for(const x of[-52.5,-66,-79,-92])post(x,4.35,-1);
for(const x of[-54,-87]){B(x-.4,F0-.05,-4.95,x+.4,F0+.03,-4.4,0x6b5138,{ground:1});tree(x,-4.68,.78,F0,1.5)}for(const x of[-60,-76,-86.5])tree(x,4.7,.78,F0,1.5);
B(-68.2,F0,-4.95,-67.75,F0+.85,-4.5,0x4c7f77,{nocam:1});B(-94.4,F0,4.5,-94.05,F0+.7,4.85,0xc9503f,{nocam:1});deco(-94.5,F0+.4,4.6,-93.95,F0+.52,4.75,0xa83c30);bench(-84.4,6.3,F0,3,0xa9714a,{},'westbench');

/* ================= the tailor, and the flat above: x -58..-46, the same bones as the laundry ================= */
{const X=-98,cl={c:0xb9a27f},shop={c:0x4a5f7a},tin={c:0xf0e6d4,in:1,dado:0xa9b6c4},flat={c:0xdfe3d6,in:1},hall={c:0xefe4cf,in:1,dado:0x8a9a7a},x=a=>X+a;
 B(x(40),-.5,-22,x(52),F0,-7.3,0x9a7b5c);
 slab([[x(40.25),x(48.85),-16.75,-7.25]],F0-.02,F0+.005,0xb08050,IN);slab([[x(49.05),x(51.75),-16.75,-7.25]],F0-.02,F0+.005,0xb9a79b,IN);for(let i=1;i<16;i++)deco(x(40.25),F0,-16.75+i*.6,x(48.85),F0+.004,-16.725+i*.6,0x8a5836,{in:1,ns:1});
 wall('x',x(40),x(49),-7.25,-7,F0,F1,[{a:x(40.8),b:x(43.6),lo:.6,hi:2.7,win:1},{a:x(44.2),b:x(45.7),hi:2.45,door:0xe3c27a,name:'the tailor',swing:-1,glass:1},{a:x(46.3),b:x(48.4),lo:.6,hi:2.7,win:1}],tin,shop);
 wall('x',x(49),x(52),-7.25,-7,F0,F1,[{a:x(50.2),b:x(51.6),hi:2.45,door:0x5a4a3a,name:'the tailor\'s stairs',swing:-1}],hall,cl);
 wall('z',-16.75,-7.25,x(48.85),x(49.05),F0,F1,[],tin,hall);wall('x',x(40),x(49),-17,-16.75,F0,F1,[],cl,tin);wall('x',x(49),x(52),-17,-16.75,F0,F2,[],cl,hall);wall('z',-16.75,-7.25,x(40),x(40.25),F0,F1,[],cl,tin);wall('z',-16.75,-7.25,x(51.75),x(52),F0,F2,[],hall,cl);
 slab([[x(40.25),x(48.95),-16.75,-7.25],[x(49.05),x(51.75),-16.75,-15]],F1-.27,F1-.13,0xf4ecd9,IN);slab([[x(40.25),x(48.95),-16.75,-7.25]],F1-.13,F1,0x8f6a48,IN);slab([[x(49.05),x(51.75),-16.75,-15]],F1-.13,F1,0xb9a79b,IN);
 wall('x',x(40),x(49),-7.25,-7,F1,F2,[{a:x(41),b:x(42.9),lo:.7,hi:2.5,win:1},{a:x(44),b:x(45.9),lo:.7,hi:2.5,win:1},{a:x(46.7),b:x(48.3),lo:.7,hi:2.5,win:1}],flat,cl);wall('x',x(49),x(52),-7.25,-7,F1,F2,[{a:x(49.8),b:x(51.2),lo:.7,hi:2.5,win:1}],hall,cl);
 wall('x',x(40),x(49),-17,-16.75,F1,F2,[],cl,flat);wall('z',-16.75,-7.25,x(40),x(40.25),F1,F2,[],cl,flat);wall('z',-16.75,-7.25,x(48.85),x(49.05),F1,F2-.15,[{a:-16.5,b:-15.2,hi:2.4,door:0x8a6f3a,name:'the flat over the tailor',swing:-1}],flat,hall);
 KIT.stair(x(49.05),x(50.5),-9.4,-1,F0,0xb98b5e,0xe3d6bd);rail('x',x(50.5),x(51.75),-14.96,F1,0x5a4a3a,IN);for(let i=0;i<20;i+=2){const a=-9.4-(i+.5)*RUN,t=F0+ST*(i+1);deco(x(50.44),t,a-.018,x(50.476),t+.9,a+.018,0x5a4a3a,IN);deco(x(50.42),t+.86,a-RUN,x(50.49),t+.95,a+RUN,0x5a4a3a,IN)}
 slab([[x(40.25),x(51.75),-16.75,-7.25]],F2-.27,F2-.13,0xf4ecd9,IN);tower(x(40),x(52),-22,-7,13.4,0xb9a27f,['s'],{base:F2-.13,from:8});B(x(40),F0,-22,x(52),F2,-17,0xb9a27f,{cell:3});
 for(const y of[F1-.12,F2-.15])deco(x(39.95),y,-7.02,x(52.05),y+.22,-6.9,cream,{cell:3});under('ALTERATIONS',x(44.95),F1-.62,.08,0xf1e6cb);
 // below: a long table, two machines, a rail of other people's clothes
 lamp(x(43),F0+2.7,-10,0xfff0d8,1.1,7);lamp(x(46.5),F0+2.7,-14,0xfff0d8,1,7);lamp(x(50.9),F0+2.9,-9,0xffe2b8,.8,6);lamp(x(50.6),F1+2.8,-13,0xffe2b8,.9,7);hang(x(43.4),-11.6,F1-.27,0xfff4dc,.75);hang(x(46.5),-14,F1-.27,0xfff4dc,.25);hang(x(50.9),-9,F1+1.6,0xfff0cf,.2);
 B(x(42.5),F0,-12.6,x(45.9),F0+.9,-11.3,0xb98b5e,IN);deco(x(42.45),F0+.9,-12.65,x(45.95),F0+.95,-11.25,0xd9c09a,IN);deco(x(42.7),F0+.95,-12.4,x(43.9),F0+.97,-11.6,0x35506b,IN);deco(x(43.2),F0+.97,-12.2,x(44.4),F0+.985,-11.5,0xe9dcc3,IN);deco(x(44.9),F0+.95,-12.1,x(45.2),F0+1.02,-12,0x9aa3a6,IN);
 for(const z of[-15.4,-13.6]){B(x(40.4),F0,z-.45,x(41.2),F0+.76,z+.45,0x8d6a47,IN);deco(x(40.6),F0+.76,z-.28,x(40.85),F0+1.08,z+.3,0x23252c,IN);deco(x(40.62),F0+.76,z-.28,x(40.83),F0+.98,z-.12,0x23252c,IN)}chair(x(41.6),-15.4,F0,2,0x7d5a3c);seat('sewA',x(41.6),-15.4,F0,2);
 deco(x(43),F0+1.75,-16.35,x(48.4),F0+1.79,-16.31,0x9aa3a6,IN);for(let i=0;i<19;i++){const u=x(43.2)+i*.27,h=rr(.75,1.25);deco(u,F0+1.72-h,-16.6,u+.09,F0+1.72,-16.08,pick([0x35506b,0x8c3b45,0xe9dcc3,0x4f5f55,0x23252c,0xc9a26a,0x7a5a7a,0xf6f0e2]),{in:1,ns:1})}
 {const mx=x(47.6),mz=-10;deco(mx-.18,F0+.95,mz-.13,mx+.18,F0+1.55,mz+.13,0xd8c39a,IN);deco(mx-.05,F0+1.55,mz-.05,mx+.05,F0+1.62,mz+.05,0x7d5a3c,IN);deco(mx-.2,F0+.75,mz-.15,mx+.2,F0+.98,mz+.15,0xd8c39a,IN);deco(mx-.03,F0,mz-.03,mx+.03,F0+.75,mz+.03,0x4a4038,IN);B(mx-.2,F0,mz-.2,mx+.2,F0+1.5,mz+.2,0,hide);deco(mx-.21,F0+.98,mz-.15,mx-.02,F0+1.5,mz+.15,0x8c3b45,IN)}
 shelf(x(48.4),x(48.82),-15.4,-11,F0,4,.5,0x8d6a47,{cols:[0x35506b,0x8c3b45,0xe8b84a,0x4f8f6b,0xf6f0e2,0xc9a26a]});easy(x(41.2),-8.6,F0,0,0x7a6f9a);seat('tailwait',x(41.2),-8.6,F0,0,.47);deco(x(46.4),F0,-13.2,x(48),F0+.1,-12,0xa9774a,IN);deco(x(48.1),F0+.2,-8.9,x(48.8),F0+2.1,-8.84,0xbfd6da,{in:1,lit:.4});
 // above: maps
 lamp(x(43),F1+2.4,-9.6,0xffd8a0,1.1,6);lamp(x(46),F1+2.6,-13.5,0xffd8a0,1.05,6.5);hang(x(44),-11.6,F2-.27,0xf1dfb4,.9);
 B(x(41.8),F1,-12.8,x(46.6),F1+.78,-10.4,0xa9774a,IN);deco(x(41.75),F1+.78,-12.85,x(46.65),F1+.83,-10.35,0xc79a5e,IN);deco(x(42),F1+.83,-12.6,x(46.4),F1+.84,-10.6,0xf6efdc,IN);
 for(let i=0;i<26;i++){const u=rr(42.2,46),v=rr(-12.45,-10.8),h=rnd()<.5;deco(x(u),F1+.84,v,x(Math.min(46.3,u+(h?rr(.3,1.4):.025))),F1+.845,Math.min(-10.65,v+(h?.025:rr(.2,.9))),pick([0x5a5049,0x5a5049,0x4f8fb0,0xc9503f]),{in:1,ns:1})}for(const[u,c]of[[42.4,0xc9503f],[42.6,0x3f6f93],[42.8,0x4f8f6b]])deco(x(u),F1+.84,-10.7,x(u)+.03,F1+.86,-10.5,c,IN);
 for(let r=0;r<2;r++)for(let i=0;i<5;i++)deco(x(40.8+i*1.62),F1+.75+r*.95,-16.74,x(42.2+i*1.62),F1+1.55+r*.95,-16.71,pick([0xe9dcc3,0xd9e3d6,0xf1e6cb,0xdce4ea]),IN);for(let i=0;i<44;i++){const r=i%2,u=rr(40.9,48.2),v=rr(.8,1.5);deco(x(u),F1+v+r*.95,-16.71,x(Math.min(48.4,u+rr(.1,.6))),F1+v+r*.95+.015,-16.7,pick([0x6a5f55,0x4f8fb0,0xc9503f]),{in:1,ns:1})}
 for(let i=0;i<9;i++)deco(x(40.32),F1+.1+(i%3)*.16,-15.9+(i/3|0)*.17,x(41.4),F1+.2+(i%3)*.16,-15.78+(i/3|0)*.17,pick([0xf1e6cb,0xe3d2ab]),{in:1,ns:1});bed(x(46.9),x(48.8),-13.2,-10.9,F1,0x5f7f8a,'s');easy(x(41.2),-8.3,F1,1,0x6a7f5a);seat('mapeasy',x(41.2),-8.3,F1,1,.47);chair(x(44.2),-13.3,F1,1,0x7d5a3c);seat('mapchair',x(44.2),-13.3,F1,1);pot(x(48.4),-7.8,F1,1.2,IN);
 B(x(47.2),F1,-8.9,x(48.8),F1+.9,-8.3,0xc9b592,IN);deco(x(47.4),F1+.9,-8.8,x(47.7),F1+1.13,-8.5,0x8c3b45,IN)}

/* ================= the garage: x -80..-58 ================= */
{const G=F0+7,o={c:0xa8553f},g={c:0xd9d2c2,in:1,dado:0x4f6f6a};
 B(-80,-.5,-26.3,-58,F0,-7.3,0x8f8a82);slab([[-79.75,-58.25,-26,-7.25]],F0-.02,F0+.005,0xa39f97,IN);
 wall('x',-80,-58,-7.25,-7,F0,G,[{a:-77.5,b:-72.5,hi:4.4,frame:0x4f6f6a},{a:-69,b:-64,hi:4.4,frame:0x4f6f6a},{a:-62.3,b:-59.3,lo:1,hi:2.7,win:1}],g,o);
 wall('x',-80,-58,-26.25,-26,F0,G,[{a:-78,b:-74,lo:3.4,hi:5.8,win:1},{a:-71,b:-67,lo:3.4,hi:5.8,win:1},{a:-64,b:-60,lo:3.4,hi:5.8,win:1}],o,g);wall('z',-26,-7.25,-80,-79.75,F0,G,[],o,g);wall('z',-26,-7.25,-58.25,-58,F0,G,[],g,o);
 for(let i=0;i<4;i++){const z=-26.25+i*4.8;B(-80,G,z,-58,G+.2,z+4.85,0x6d625a,{cell:3});B(-80,G+.2,z+3.4,-58,G+1.5,z+3.6,0x9fb6bb,{cell:3});for(let k=0;k<6;k++)deco(-80,G+.2+k*.21,z+3.4,-58,G+.23+k*.21,z+3.42,0x8f8a82,{ns:1});B(-80,G+1.5,z+1.6,-58,G+1.62,z+3.7,0x6d625a,{cell:3});B(-80,G+.8,z,-58,G+.92,z+1.7,0x6d625a,{cell:3})}
 slab([[-79.75,-58.25,-26,-7.25]],G-.12,G-.02,0xb9b2a4,IN);for(const z of[-22,-17,-12])deco(-79.75,G-.5,z-.1,-58.25,G-.12,z+.1,0x4f6f6a,IN);
 deco(-80.05,G-.1,-7.04,-57.95,G+.2,-6.9,cream,{cell:3});under('BUS GARAGE',-68,F0+5.2,.15,0xf1e6cb);sign('9',-78.9,F0+2,-7,.16,0xf1e6cb);
 for(const[x,z]of[[-75,-12],[-66,-12],[-75,-20],[-66,-20],[-60.5,-15]]){lamp(x,F0+5.2,z,0xffe0b0,1.6,10);hang(x,z,G-.5,0xfff0cf,.9)}lamp(-60.4,F0+2.4,-9.6,0xffd9a0,1.1,5);hang(-60.4,-9.6,F0+3.2,0xffe0a6,.4);LAMPS.push({x:-75,y:3.6,z:-5.6,c:0xffc06a,p:1.1,r:8},{x:-66.5,y:3.6,z:-5.6,c:0xffc06a,p:1.1,r:8});
 deco(-70.75,F0+.004,-25.5,-70.65,F0+.01,-7.3,0xe8b84a,IN);
 // the one that's in for repair: up on blocks, one wheel off
 {const x0=-76.15,x1=-73.85,z0=-21.2,z1=-12.8,c=0xb8423a;B(x0,F0+.32,z0,x1,F0+1.2,z1,c,IN);B(x0+.02,F0+1.2,z0+.02,x1-.02,F0+2.25,z1-.02,0x8fb0ba,IN);B(x0,F0+2.25,z0,x1,F0+2.8,z1,c,IN);deco(x0-.01,F0+1.12,z0-.01,x1+.01,F0+1.2,z1+.01,0xf1e6cb,IN);for(let i=0;i<8;i++)for(const x of[x0-.005,x1-.055])deco(x,F0+1.2,z0+.05+i*1.18,x+.06,F0+2.25,z0+.15+i*1.18,c,IN);deco(x0+.5,F0+2.35,z1,x1-.5,F0+2.65,z1+.02,0x23252c,IN);sign('9',-75.1,F0+2.38,z1+.02,.05,0xffb04a,1,{in:1,glow:0});for(const x of[-75.8,-74.5])deco(x,F0+.6,z1,x+.3,F0+.8,z1+.02,0xfff3cf,IN);B(x0,F0,z0,x1,F0+.4,z1,0,hide);
  for(const[x,z]of[[x0-.02,-14.6],[x0-.02,-19.4],[x1-.22,-19.4]]){for(let k=0;k<8;k++){const a=k/8*Math.PI;deco(x,F0+.36+Math.cos(a)*.36-.12,z-Math.sin(a)*.36,x+.24,F0+.36+Math.cos(a)*.36+.12,z+Math.sin(a)*.36,0x2b2a31,{in:1,ns:1})}}B(x1-.4,F0,-15,x1-.02,F0+.34,-14.3,0x7d5a3c,{in:1,nocam:1});deco(x1-.03,F0+.36,-14.75,x1+.02,F0+.62,-14.5,0xb9bcc0,IN)}
 for(let s=0;s<3;s++)for(let k=0;k<4-s;k++)deco(-79.6+s*.02,F0+k*.24,-12.4-s*.85,-78.9,F0+.22+k*.24,-11.7-s*.85,0x2b2a31,{in:1,ns:1});B(-79.65,F0,-14.2,-78.85,F0+.95,-11.65,0,hide);
 B(-79.7,F0,-24.6,-78.9,F0+.92,-17,0x7d5a3c,IN);deco(-79.72,F0+.92,-24.65,-78.85,F0+.97,-16.95,0x9a7048,IN);for(let i=0;i<16;i++)deco(-79.72,F0+1.2+rr(0,.7),-24.4+i*.45,-79.68,F0+1.45+rr(0,.75),-24.32+i*.45,pick([0xb9bcc0,0x9aa3a6,0xc9503f]),{in:1,ns:1});for(let i=0;i<7;i++)deco(-79.5+rr(0,.3),F0+.97,-24.2+i,-79.25+rr(0,.25),F0+1.05+rr(0,.15),-23.9+i,pick([0x4a4f55,0xc9503f,0x3f6f93,0xe8b84a]),{in:1,ns:1});
 for(const z of[-23.9,-24.8]){B(-70.9,F0,z-.22,-70.45,F0+.45,z+.22,0x2b2a31,{in:1,nocam:1})}seat('tyre',-70.68,-23.9,F0,3,.45);
 // the old number nine. You can get in
 {const x0=-67.25,x1=-64.75,z0=-21.6,z1=-13,y=F0+.4,c=0x2f6f73,n={in:1,nocam:1},t=.08;W.OLDNINE={y};B(x0,F0+.1,z0,x1,y,z1,0x8a7a66,n);
  const side=(x,a,b)=>{B(x,F0+.3,a,x+t,F0+1.25,b,c,n);deco(x-.01,F0+1.17,a,x+t+.01,F0+1.262,b,0xf1e6cb,IN);B(x,F0+2.2,a,x+t,F0+2.85,b,0xf1e6cb,n);B(x,F0+1.25,a,x+t,F0+2.2,b,0,hide);for(let z=a;z<=b-.05;z+=1.17)deco(x,F0+1.25,z,x+t,F0+2.2,z+.08,c,IN)};side(x1-t,z0,z1);side(x0,z0,-14.35);B(x0,F0+.3,-13.12,x0+t,F0+2.85,z1,c,n);deco(x0,F0+2.45,-14.35,x0+t,F0+2.85,-13.1,0xf1e6cb,IN);
  B(x0,F0+.3,z0,x1,F0+1.25,z0+t,c,n);B(x0,F0+1.25,z0,x1,F0+2.2,z0+t,0,hide);B(x0,F0+2.2,z0,x1,F0+2.85,z0+t,0xf1e6cb,n);B(x0,F0+.3,z1-t,x1,F0+1.2,z1,c,n);B(x0,F0+1.2,z1-t,x1,F0+2.2,z1,0,hide);B(x0,F0+2.2,z1-t,x1,F0+2.85,z1,0xf1e6cb,n);B(x0,F0+2.85,z0,x1,F0+2.95,z1,0xf1e6cb,n);
  deco(x0+.6,F0+2.32,z1,x1-.6,F0+2.68,z1+.02,0x23252c,IN);sign('9',-66.1,F0+2.36,z1+.02,.055,0xffb04a,1,{in:1,glow:0});for(const x of[x0+.25,x1-.55])deco(x,F0+.62,z1,x+.3,F0+.84,z1+.03,0xfff3cf,IN);
  for(const x of[x0-.02,x1-.2])for(const z of[-15.4,-19.8])for(let k=0;k<8;k++){const a=k/8*Math.PI;deco(x,F0+.36+Math.cos(a)*.36-.12,z-Math.sin(a)*.36,x+.22,F0+.36+Math.cos(a)*.36+.12,z+Math.sin(a)*.36,0x2b2a31,{in:1,ns:1})}
  for(let r=0;r<6;r++)for(const[a,b]of[[x0+.1,-66.45],[-65.5,x1-.1]]){const z=-20.9+r*.98;if(r===5&&a<-66.5)continue;B(a,y,z-.2,b,y+.42,z+.22,0x8c5a3b,n);deco(a,y+.42,z-.24,b,y+.95,z-.16,0xa86a45,IN);if(r%2===0)seat('nine'+r+(a<-66.5?'a':'b'),(a+b)/2,z,y,1,.44)}
  B(-65.55,y,-14.15,-65,y+.42,-13.75,0x35373f,n);deco(-65.55,y+.42,-14.2,-65,y+1,-14.12,0x35373f,IN);for(let k=0;k<10;k++){const a=k/10*Math.PI*2;deco(-65.28+Math.cos(a)*.2-.03,y+.82+Math.sin(a)*.12,-13.42+Math.sin(a)*.1-.02,-65.28+Math.cos(a)*.2+.03,y+.86+Math.sin(a)*.12,-13.42+Math.sin(a)*.1+.02,0x23252c,{in:1,ns:1})}deco(-65.9,y+.3,-13.3,x1-.1,y+.72,-13.1,0x4a4f55,IN);seat('ninedrive',-65.28,-13.95,y,1,.44);
  deco(-66.0,y+1.75,-21.4,-65.97,y+1.78,-13.2,0xd9b45f,IN);deco(-66.45,y,-20.9,-66.42,y+2.3,-20.87,0xd9b45f,IN);lamp(-66,F0+2.3,-17,0xffdca0,.8,4.5)}
 // the dispatcher's corner
 for(const[a,b,c,d]of[[-62.2,-62.05,-10.2,-7.25],[-62.2,-62.05,-12.3,-11.4],[-62.2,-58.25,-12.45,-12.3]]){B(a,F0,c,b,F0+1.02,d,0x4f6f6a,IN);deco(a-.06,F0+1.02,c-.03,b+.06,F0+1.07,d+.03,0xd9c09a,IN)}
 B(-60.9,F0,-9.3,-59.4,F0+.76,-8.4,0x8d6a47,IN);deco(-60.7,F0+.76,-9.1,-60.2,F0+.79,-8.6,0xf6f0e2,IN);deco(-59.9,F0+.76,-9,-59.7,F0+.98,-8.8,0x8c3b45,IN);chair(-60.2,-9.75,F0,1,0x4a4f55);seat('dispatch',-60.2,-9.75,F0,1);
 deco(-58.29,F0+1,-11.8,-58.25,F0+2.3,-8.2,0x35506b,IN);for(let r=0;r<5;r++)for(let i=0;i<9;i++)if(rnd()<.85)deco(-58.31,F0+1.1+r*.23,-11.6+i*.37,-58.29,F0+1.2+r*.23,-11.35+i*.37,pick([0xf6f0e2,0xf6f0e2,0xe8b84a,0xf2a9b4]),{in:1,ns:1});
 for(let i=0;i<5;i++){deco(-58.75,F0,-16.6-i*.62,-58.28,F0+1.85,-16.04-i*.62,[0x6a7f8a,0x7a8f95][i%2],IN);deco(-58.77,F0+1.1,-16.2-i*.62,-58.75,F0+1.2,-16.14-i*.62,0xd9dcdf,IN)}B(-58.8,F0,-19.1,-58.25,F0+1.85,-16,0,hide);B(-60.4,F0,-18.6,-59.95,F0+.45,-16.2,0x7d5a3c,{in:1,nocam:1});seat('lockers',-60.18,-17.4,F0,0,.45);
 ROOMS.push({id:'garage',say:'in the bus garage, past the arch',x0:-79.88,x1:-58.12,z0:-26.12,z1:-7.12,y0:-.3,y1:G,fl:F0,top:G-.12})}

/* ================= the garden, where a house was: x -98.3..-80 ================= */
B(-98.3,-.6,-24.4,-80,F0-.01,-7.3,0x8f9a63,{cell:1.7,ground:1});B(-98.4,F0,-24.6,-80,F0+2.4,-24.4,0xb5846a,{cell:2.4});deco(-98.4,F0+2.4,-24.65,-80,F0+2.52,-24.35,0xe3d2b4,{cell:3});
deco(-90.7,F0-.01,-23.4,-87.9,F0+.012,-7.3,0xcbb68c,{cell:1.7,ground:1});for(const z of[-13,-16.4,-20])deco(-97.4,F0-.01,z-.55,-81,F0+.012,z+.55,0xcbb68c,{cell:1.7,ground:1});
const fence=(x0,x1,z,h=1.5,c=0x7d8a86)=>{for(const y of[.1,h*.5,h])deco(x0,F0+y,z-.02,x1,F0+y+.04,z+.02,c,{ns:1});const n=Math.round((x1-x0)/.22);for(let i=0;i<=n;i++)deco(x0+(x1-x0)*i/n-.012,F0,z-.012,x0+(x1-x0)*i/n+.012,F0+h,z+.012,c,{ns:1});B(x0,F0,z-.04,x1,F0+h+1,z+.04,0,hide)};
fence(-98.3,-90.2,-7.55);fence(-88.3,-80,-7.55);for(const x of[-90.2,-88.4])B(x,F0,-7.65,x+.1,F0+1.9,-7.45,0x6b5138,{nocam:1});sign('EVERYBODY',-90.0-.15,F0+1.95,-7.5,.047,0xf1e6cb);deco(-90.2,F0+1.88,-7.56,-88.3,F0+2.2,-7.51,0x6b5138);
for(let i=0;i<54;i++){const z=-24+i*.31;deco(-98.36,F0,z,-98.32,F0+rr(1.2,1.5),z+.24,pick([0xb58a5e,0xa97b52,0xc29a6a]),{ns:1})}B(-98.42,F0,-24.4,-98.32,F0+2.4,-7.5,0,hide);
const BEDS=[[-97,-92.4,-12,-10.6],[-97,-92.4,-15.2,-14],[-97,-92.4,-18.8,-17.4],[-86.4,-81.6,-12,-10.6],[-86.4,-81.6,-15.2,-14],[-86.4,-81.6,-18.8,-17.4]];
BEDS.forEach(([a,b,c,d],n)=>{B(a,F0,c,b,F0+.32,d,[0x8d6a47,0x9a7a55][n%2],{nocam:1});deco(a+.06,F0+.32,c+.06,b-.06,F0+.34,d-.06,0x4f3b2c);
 if(n===0||n===1){for(let i=0;i<9;i++){const x=a+.35+i*.48,h=rr(1.3,1.9);deco(x-.015,F0+.3,(c+d)/2,x+.015,F0+.4+h,(c+d)/2+.03,0x8d6a47);for(let k=0;k<6;k++)deco(x-rr(.08,.18),F0+.4+k*h/6,(c+d)/2-.15,x+rr(.08,.18),F0+.52+k*h/6,(c+d)/2+.18,pick([0x5b9a4c,0x4a8443,0x6fae58]),{ns:1});if(i%2)deco(x+.04,F0+rr(.8,1.2),(c+d)/2+.16,x+.07,F0+rr(1.25,1.5),(c+d)/2+.2,0x9cc46a,{ns:1})}}
 else for(let i=0;i<20;i++){const x=rr(a+.2,b-.3),z=rr(c+.2,d-.3),h=rr(.12,.5);deco(x,F0+.34,z,x+rr(.12,.3),F0+.34+h,z+rr(.12,.26),pick(n===3?[0x7fae5a,0x9cc46a,0x5b9a4c]:n===5?[0xe8b84a,0xe0607a,0xf0c04a,0x5b9a4c]:[0x4f8a4a,0x6fae58,0x8c3b57]),{ns:1})}});
// taro, in a bath
B(-84.7,F0+.12,-22.2,-82.6,F0+.72,-21.2,0xe9ece8,{nocam:1});deco(-84.62,F0+.7,-22.12,-82.68,F0+.725,-21.28,0x5a4a3a);for(const x of[-84.5,-82.9])for(const z of[-22.05,-21.45])deco(x,F0,z,x+.1,F0+.12,z+.1,0x6d7478);for(let i=0;i<9;i++){const x=-84.4+i*.2,z=-22+((i*7)%5)*.16,h=rr(.5,1);deco(x,F0+.7,z,x+.03,F0+.72+h,z+.03,0x7a9a5a);deco(x-.16,F0+.7+h,z-.13,x+.2,F0+.75+h,z+.17,pick([0x5f9a5a,0x4f8a52,0x79ad62]))}
B(-97.9,F0,-23.9,-95.6,F0+1.9,-22,0x6a7f74,{nocam:0,cell:2});deco(-98,F0+1.9,-24,-95.5,F0+2.02,-21.8,0x4a4f55);deco(-97.3,F0+.05,-22.01,-96.3,F0+1.75,-21.97,0x8a5a4a);B(-94.9,F0,-23.6,-94.2,F0+.95,-22.9,0x3f6f93,{nocam:1});deco(-94.82,F0+.95,-23.52,-94.28,F0+.96,-22.98,0x5f9aa0);
table(-89.3,-22.4,F0,1.1,.8,0xa9714a,{});chair(-90.3,-22.4,F0,0,0xc9503f,{});chair(-88.3,-22.4,F0,2,0x3f7a8c,{});seat('gardA',-90.3,-22.4,F0,0);seat('gardB',-88.3,-22.4,F0,2);deco(-89.55,F0+.76,-22.6,-89.2,F0+.88,-22.3,0x9aa3a6);tree(-92,-22.6,1.05,F0,.9);
{const X=-80,w=(z0,z1,y0,y1,c,t=.05)=>deco(X-t,F0+y0,z0,X,F0+y1,z1,c); // the house that was here: its rooms are still on the wall next door
 w(-24,-9,0,6.7,0xb98f74,.02);for(const[a,b,c,d,q]of[[-23.6,-19.6,.2,2.9,0xc9d0b4],[-15.2,-9.4,.2,2.9,0xe3c9a4],[-23.6,-19.6,3.3,6.3,0xe0b4ac],[-15.2,-9.4,3.3,6.3,0xa9c0c9]])w(a,b,c,d,q);for(let i=0;i<9;i++)deco(X-.07,F0+3.35,-15+i*.64,X-.04,F0+6.25,-14.92+i*.64,0x93adb8,{ns:1});
 for(let i=0;i<17;i++)deco(X-.09,F0+.1+i*.18,-19.4+i*.24,X-.04,F0+.28+i*.18,-19.16+i*.24,0x6b4a34,{ns:1});for(let i=0;i<16;i++)deco(X-.09,F0+3.2+i*.18,-15.4-i*.24,X-.04,F0+3.38+i*.18,-15.16-i*.24,0x6b4a34,{ns:1});w(-24,-9,2.95,3.2,0x7d5a45,.07);
 deco(X-.1,F0+.2,-12.8,X-.04,F0+1.4,-11.6,0x8c4a3b);deco(X-.11,F0+.2,-12.5,X-.09,F0+1,-11.9,0x2b2622);deco(X-.14,F0+1.4,-13,X-.04,F0+1.5,-11.4,0xe9dcc3);deco(X-.1,F0+4,-10.6,X-.04,F0+5.1,-10.0,0xe9e2d0);deco(X-.13,F0+5,-22.6,X-.04,F0+5.05,-22.52,0x9aa3a6);deco(X-.14,F0+4.35,-22.75,X-.06,F0+5,-22.4,0x35506b)}
OUT.unshift({id:'gardenlot',say:'in the garden past the bus garage',x0:-98.4,x1:-80,z0:-24.6,z1:-7.4,y0:-1,y1:5});

/* ================= the court: x -64..-46 ================= */
B(-64,-.6,7.3,-46,F0-.01,24,0x6f9a86,{cell:2,ground:1});{const c=0xf1ead9,g=(x0,x1,z0,z1,k=c)=>deco(x0,F0-.01,z0,x1,F0+.006,z1,k,{ns:1});g(-63.4,-57.5,13.6,17.6,0xc9705a);g(-63.4,-46.8,9.4,9.48);g(-63.4,-46.8,21.7,21.78);g(-63.4,-63.32,9.4,21.78);g(-57.55,-57.45,13.6,17.6);g(-55.1,-55,9.4,21.7);for(let i=0;i<14;i++){const a=-Math.PI/2+i/13*Math.PI;g(-62+Math.cos(a)*6.4-.12,-62+Math.cos(a)*6.4+.12,15.6+Math.sin(a)*5.9-.12,15.6+Math.sin(a)*5.9+.12)}
 for(let i=0;i<6;i++){const z=8+i*0;deco(-52.6+i*.62,F0,8.1,-52.05+i*.62,F0+.008,8.65,i%2?0xe8b84a:0xf6f0e2,{ns:1})}}
B(-63.6,F0,15.5,-63.4,F0+3.4,15.7,0x4a4f55,{nocam:1});deco(-63.5,F0+3.2,15.55,-62.3,F0+3.32,15.65,0x4a4f55);deco(-62.34,F0+2.8,14.7,-62.26,F0+3.85,16.5,0xf6f0e2);deco(-62.25,F0+3,15.3,-62.24,F0+3.45,15.9,0xc9503f);W.HOOP={x:-61.95,y:F0+2.95,z:15.6};for(let i=0;i<10;i++){const a=i/10*Math.PI*2;deco(-61.95+Math.cos(a)*.23-.06,F0+2.93,15.6+Math.sin(a)*.23-.06,-61.95+Math.cos(a)*.23+.06,F0+2.97,15.6+Math.sin(a)*.23+.06,0xd9503f,{ns:1});if(i%2)deco(-61.95+Math.cos(a)*.19-.012,F0+2.5,15.6+Math.sin(a)*.19-.012,-61.95+Math.cos(a)*.19+.012,F0+2.93,15.6+Math.sin(a)*.19+.012,0xf6f0e2,{ns:1})}
fence(-64,-55.9,7.5,2.6);fence(-54.3,-46,7.5,2.6);bench(-47.2,14,F0,2,0xa9714a,{},'court');B(-46.2,-.5,21.8,-45.9,F0+3.6,24.2,0xb5846a,{cell:2});B(-64.2,-.5,19.8,-63.95,F0+3.6,24.2,0xb5846a,{cell:2});deco(-47.9,F0,15.4,-47.5,F0+.42,15.75,0x3f4a5a);
for(let i=0;i<3;i++)B(-56.8,F0,22.9+i*.36,-53.2,F0+.16*(i+1),24,0xcdc3b3,{cell:2});B(-64,-.5,24,-46,F0+3.6,30,0xc98f6a,{cell:3});tower(-64,-46,24,30,11.4,0xc98f6a,['n'],{base:F0+3.6,from:4.4,cap:0xf1e6cb});deco(-56.4,F0+.48,23.93,-53.6,F0+2.9,24,0x3f5f5a);deco(-55.04,F0+.48,23.9,-54.96,F0+2.9,23.94,0xe9dcc3);deco(-56.6,F0+2.9,23.9,-53.4,F0+3.2,24,0xf1e6cb);sign('SCHOOL',-55+signW('SCHOOL',.09)/2,F0+3.45,24,.09,0xf1e6cb,-1);for(const x of[-62.5,-60,-51.5,-49])for(const k of[0]){deco(x-.8,F0+1,23.94,x+.8,F0+2.7,24,0xe9dcc3,{ns:1});deco(x-.7,F0+1.1,23.92,x+.7,F0+2.6,24,0x7f9aa6,{glow:0x20262e,gk:.3,ns:1})}
OUT.unshift({id:'court',say:'on the school court',x0:-64,x1:-46,z0:7.6,z1:24,y0:-1,y1:5});

// an old painted advertisement, high on the wall over the court
{const say=(t,z0,y,s,c)=>{let at=0;for(const ch of t){const f=KIT.FONT[ch]||KIT.FONT[' '];for(let k=0;k<15;k++)if(f[k]==='1')deco(-64,y+(4-(k/3|0))*s,z0-(at+k%3)*s-s*.96,-63.97,y+(4-(k/3|0))*s+s*.96,z0-(at+k%3)*s,c,{ns:1});at+=4}};deco(-64,F0+5.6,8.6,-63.985,F0+11.4,18.8,0x9a7a6c);say('PELL',17.7,F0+8.4,.52,0xd9c6a8);say('GROCER',17.7,F0+6.9,.2,0xd9c6a8);say('STILL OPEN',17.7,F0+5.9,.17,0xc9a98c)}

/* ================= the rest of the south side: shut, but not blank ================= */
B(-82,-.5,7,-64,4.7,20,0xb08a78,{cell:3});tower(-82,-64,7,20,14.2,0xb08a78,['n'],{base:4.7,from:5.2});B(-100,-.5,7,-82,4.3,20,0x8fa394,{cell:3});tower(-100,-82,7,20,10.8,0x8fa394,['n'],{base:4.3,from:4.9});
const shut=(x0,x1,c,t,tc,glow)=>{deco(x0-.12,F0,6.9,x0,F0+3.1,7,cream);deco(x1,F0,6.9,x1+.12,F0+3.1,7,cream);deco(x0-.12,F0+3,6.86,x1+.12,F0+3.75,7,dk(c));if(t)over2(t,(x0+x1)/2,F0+3.18,tc||0xf1e6cb);if(glow){deco(x0,F0+.6,6.94,x1,F0+2.9,7,0x9fb0a8,{glow:0xffc46b,gk:.7});deco(x0,F0,6.9,x1,F0+.6,7,c);for(let i=1;i<4;i++)deco(x0+(x1-x0)*i/4-.03,F0+.6,6.92,x0+(x1-x0)*i/4+.03,F0+2.9,6.95,cream,{ns:1})}else for(let i=0;i<14;i++)deco(x0,F0+i*.215,6.93-(i%2)*.015,x1,F0+.2+i*.215,7,c,{ns:1})};
const dk=c=>((c>>16&255)*.72<<16)|((c>>8&255)*.72<<8)|((c&255)*.72|0),over2=(t,x,y,c)=>sign(t,x+signW(t,.075)/2,y,6.86,.075,c,-1);
shut(-81,-77.4,0x6a8a93,'KEYS');shut(-76.2,-72.2,0xa9b0a4,'SHOES');shut(-68.6,-65,0xc9a25f,'LAMPS',0x4a3a2a,1);shut(-98.8,-95,0x7a6a8a,'RADIO');shut(-90,-85.6,0x5f7f6a,'PIANOS',0xf1e6cb,1);
for(const[x,c]of[[-70.4,0x35506b],[-92.6,0x8c3b45],[-83.7,0x4f6f4a]]){deco(x-.62,F0,6.9,x+.62,F0+2.5,7,cream);deco(x-.5,F0,6.87,x+.5,F0+2.38,7,c);deco(x+.32,F0+1.05,6.83,x+.38,F0+1.12,6.88,0xe8c56a);deco(x+.68,F0+1.2,6.93,x+.9,F0+1.75,7,0xb9bcc0);for(let i=0;i<5;i++)deco(x+.72,F0+1.27+i*.09,6.91,x+.86,F0+1.32+i*.09,6.94,0xf6f0e2,{ns:1})}

/* ================= the station, up over the end of the street ================= */
const P=F0+ST*32,TX=-108.4;W.ELX=TX;W.PLAT=P;
for(const s of[-1,1]){B(-112,-.5,7*s,-100,4.5,24*s,0x8c6f5e,{cell:3});for(let i=0;i<4;i++){const z=s*(9.5+i*3.6);deco(-100,F0,z-1.2,-99.95,F0+3.1,z+1.2,0x6f584a);deco(-100,F0+3.1,z-1.3,-99.9,F0+3.35,z+1.3,0xcdb99a)}}
B(-112,4.5,-24,-104.9,4.85,24,0x7f6f64,{cell:3});B(-104.9,4.5,-24,-100,P,24,0xa89682,{cell:2.4});deco(-100.02,4.55,-7,-99.9,P-.1,7,0x4f6f6a,{cell:3});deco(-100.06,4.4,-7.3,-99.86,4.62,7.3,0xcdb99a,{cell:3});for(const z of[-7,7])deco(-100.12,F0,z-.4,-99.9,4.5,z+.4,0xcdb99a,{cell:3});
{const t='ARCH STREET',s=.12,w=signW(t,s);let at=0;for(const ch of t){const wide={M:5,N:5}[ch]||3,f=KIT.FONT[ch]||KIT.FONT[' '];for(let k=0;k<15;k++)if(wide===3&&f[k]==='1')deco(-99.92,4.8+(4-(k/3|0))*s,w/2-(at+k%3+1)*s,-99.84,4.8+(4-(k/3|0))*s+s*.96,w/2-(at+k%3)*s-s*.04,0xf1e6cb,{glow:0xffe2a8,gk:.9,ns:1});at+=wide+1}}
B(-125,-1,-24,-124.6,5.2,24,0x191b21,{glow:0x15171c,gk:1});for(const z of[-7,7])B(-124.6,-.5,z,-112,5.2,z+17*Math.sign(z),0x3a3c44);B(-125,4.5,-24,-112,5.1,24,0x3a3c44);for(const x of[-103,-109])for(const z of[-5.4,5.4]){deco(x-.12,4.1,z-.12,x+.12,4.45,z+.12,0xf5dfa6,{glow:0xffd27a,gk:2.4});LAMPS.push({x,y:4,z,c:0xffb45a,p:1,r:7})}
tower(-126,-113.4,-30,-9,15.4,0xa8837a,['e'],{base:4.9,from:6.4});tower(-126,-113.4,-9,12,18.4,0xc2a88a,['e'],{base:4.9,from:6.4});tower(-126,-113.4,12,32,13.4,0x8a95a3,['e'],{base:4.9,from:6.4});
for(const x of[-1.05,-.45,.45,1.05]){const r=Math.abs(x)<.6;deco(TX+x*(r?1.6:1.6)-.05,4.85,-70,TX+x*1.6+.05,4.97,70,0x8a8f95,{cell:6})}for(let z=-69;z<69;z+=1.1)deco(TX-1.5,4.85,z,TX+1.5,4.89,z+.3,0x5a4636,{ns:1});
for(const s of[-1,1]){B(-112,3.9,24*s,-104.9,4.85,72*s,0x4f6f6a,{cell:6,nocam:1});for(let z=30;z<72;z+=9)for(const x of[-111.4,-105.8])deco(x-.25,-1.6,z*s-.25,x+.25,3.9,z*s+.25,0x4f6f6a,{cell:4})}
// the stairs up
B(-100,-.6,-24.4,-98.3,F0-.01,-7.3,0xb9ae9c,{cell:2,ground:1});
for(let i=0;i<32;i++){const z=-7.9-i*RUN,t=F0+ST*(i+1);B(-99.9,i<18?-.5:t-.5,z-RUN,-98.5,t-.04,z,0x9a8f84,{step:0});B(-99.9,t-.04,z-RUN,-98.5,t,z,0xc2b7a4)}B(-99.9,P-.4,-18.7,-98.5,P,-7.9-32*RUN,0xa89682);B(-99.9,-.5,-18.7,-98.5,P-.4,-18.3,0x8c6f5e);
for(let i=0;i<32;i+=2){const z=-7.9-(i+.5)*RUN,t=F0+ST*(i+1);deco(-98.52,t,z-.02,-98.48,t+.9,z+.02,iron);deco(-98.54,t+.84,z-RUN*1.05,-98.46,t+.94,z+RUN*1.05,iron)}for(let i=0;i<32;i+=4)stop(-98.5,-98.44,-7.9-(i+4)*RUN,-7.9-i*RUN,F0+ST*i-.2,F0+ST*(i+4)+1.2);
rail('z',-18.7,-7.9-32*RUN,-98.52,P,iron);rail('x',-99.9,-98.5,-18.66,P,iron);
rail('z',-24,-18.7,-100.1,P,iron);rail('z',-16.86,24,-100.1,P,iron);for(const z of[-23.96,23.96])rail('x',-104.9,-100.1,z,P,iron);for(const z of[-24.1,24])stop(-112,-98.3,z,z+.1,P-1,P+5);stop(-100.1,-100,19.8,24.2,P,P+5);stop(-100,-98.4,-24.2,-18.72,P,P+5);
{const x=-104.72;for(const[a,b]of[[-24,-10.16],[-8.84,-4.16],[-2.84,2.84],[4.16,8.84],[10.16,24]]){rail('z',Math.max(a,-23.9),Math.min(b,23.9),x,P,0xe8b84a);stop(x-.05,x+.05,a,b,P,P+3)}} // the gates between them open with the train's doors: ride.js
for(const z of[-14,-7,0,7,14]){B(-102.6,P,z-.1,-102.4,P+3,z+.1,0x4f6f6a,{nocam:1});deco(-104.6,P+2.85,z-.08,-100.2,P+3,z+.08,0x4f6f6a);deco(-101.6,P+2.6,z-.3,-101.2,P+2.8,z+.3,0xf5dfa6,{glow:0xffd27a,gk:2.6});LAMPS.push({x:-101.8,y:P+2.6,z,c:0xffc06a,p:1.15,r:7})}B(-104.9,P+3,-16.5,-100,P+3.14,16.5,0x6d8a84,{cell:3,nocam:1});for(let i=0;i<33;i++)deco(-99.99,P+2.78,-16.5+i,-99.93,P+3.02,-15.95+i,0xf1e6cb,{ns:1});
for(const z of[-3.5,3.5]){bench(-101.4,z,P,2,0xa9714a,{},'plat'+(z>0?'B':'A'))}B(-102.8,P,17.6,-101.4,P+2.3,19.6,0x4f6f6a,{nocam:1,cell:2});deco(-102.82,P+1,17.9,-102.78,P+1.9,19.3,0xd9e3d6);deco(-102.9,P+2.3,17.5,-101.3,P+2.42,19.7,0xf1e6cb);
for(const z of[-10.4,10.4]){deco(-102.62,P+1.9,z-1,-102.56,P+2.3,z+1,0x2f5f6a);deco(-102.63,P+2.06,z-.8,-102.55,P+2.14,z+.8,0xf6f0e2,{ns:1})}pot(-104.2,20.8,P,1.4);pot(-104.2,21.5,P,1.2);
OUT.unshift({id:'platform',say:'up on the station platform',x0:-105,x1:-98.3,z0:-24.2,z1:24.2,y0:P-1.2,y1:P+6});
/* where the train is: null most of the time. It comes in from the north, waits, and goes on, by the clock */
W.elAt=t=>{const u=t%104;if(u<11){const k=1-u/11;return-98*k*k}if(u<21)return 0;if(u<33){const k=(u-21)/12;return 98*k*k}return null};
/* something for the eye past the ends */
B(-300,-3.2,-262,-120,-1.77,150,0x9c958c,{far:1,ns:1,cell:60,nocam:1});
for(const[x,z,w,h]of[[-52,-34,6,12],[-68,-38,7,16],[-84,-36,6,11],[-98,-40,7,20],[-58,42,7,15],[-76,34,8,13],[-94,33,8,18],[-128,-46,9,15],[-134,46,9,14],[-66,-58,8,22],[-90,-62,9,17],[-72,60,9,20],[-100,58,9,24],[-150,-20,10,21],[-152,18,11,26],[-118,-66,9,20],[-122,64,10,18],[-44,-50,8,18],[-40,54,8,17]])far(x,z,w,h,pick([0xb9b3ae,0xa9aeb5,0xc2b2a2,0xb1a7ad]));

/* ================= rooms, points, places to be ================= */
const top=F1-.13;ROOMS.push({id:'doughnuts',say:'in the doughnut shop',x0:20.12,x1:27.88,z0:7.12,z1:16.88,y0:-.3,y1:3.4,fl:F0,top},{id:'hallroom',say:'in the hall by the bus stop',x0:-27.88,x1:-12.12,z0:7.12,z1:16.88,y0:-.3,y1:5.1,fl:F0,top:H1-.13},{id:'fishshop',say:'in the fish shop',x0:50.12,x1:60.88,z0:7.12,z1:16.88,y0:-.3,y1:3.4,fl:F0,top},
 {id:'tailor',say:'at the tailor\'s, past the arch',x0:-57.88,x1:-49.05,z0:-16.88,z1:-7.12,y0:-.3,y1:3.4,fl:F0,top},{id:'tailstairs',say:'on the tailor\'s stairs',x0:-49.05,x1:-46.12,z0:-16.88,z1:-7.12,y0:-.3,y1:7,fl:F0,top:99},{id:'maproom',say:'upstairs with the maps, past the arch',x0:-57.88,x1:-49.05,z0:-16.88,z1:-7.12,y0:3.4,y1:7,fl:F1,top:F2-.27});
const pt={
 dn0:[21.75,5.6],dn1:[21.75,8.4],dn2:[21.6,11],dn3:[21.6,14.3],dn4:[24.6,14.2],dn5:[25.2,10.95],
 hl0:[-13.95,5.6],hl1:[-13.95,8.5],hl2:[-14.6,10.4],hl3:[-19,10.4],hl4:[-18.9,13],hl5:[-24.6,9.4],hl6:[-26.3,10.8,F0+.4],
 fi0:[55.95,5.6],fi1:[55.95,8.5],fi2:[55.95,12.9],fi3:[55.95,14.9],fi4:[52.1,8.9],fi5:[52.1,14.9],fi6:[59.6,13.3],
 wn1:[-47.1,-5.6],wn2:[-53.05,-5.6],wn3:[-66.6,-5.6],wn4:[-72,-5.6],wn5:[-80,-5.6],wn6:[-89.25,-5.6],wn7:[-99.2,-5.6],wnEnd:[-112,-5.6],
 ws1:[-49,5.6],ws2:[-55.1,5.6],ws3:[-65,5.6],ws4:[-72,5.6],ws5:[-84,5.6],ws6:[-97,5.6],wsEnd:[-112,5.6],wxN:[-72,-4.5],wxS:[-72,4.5],
 ta1:[-53.05,-8.6],ta2:[-53.1,-10.7],ta3:[-56.15,-10.7],ta4:[-56.1,-13.7],ta5:[-51.4,-13.4],ta6:[-51.4,-10.7],
 tb1:[-47.1,-8.4],tb2:[-48.25,-8.5],tb3:[-48.3,-15.85,F1],tb4:[-50.6,-15.85,F1],tb5:[-50.6,-9.6,F1],tb6:[-53.8,-9.6,F1],tb7:[-55.6,-14.3,F1],tb8:[-50.6,-14.2,F1],
 gr1:[-68.1,-8.8],gr2:[-70.6,-11.6],gr3:[-70.6,-17.6],gr4:[-70.6,-22.6],gr5:[-68.6,-13.7],gr6:[-66,-13.7,F0+.4],gr7:[-65.98,-18.2,F0+.4],ge0:[-63.3,-10.6],ge1:[-61.4,-10.8],gr8:[-63.4,-15],gr9:[-61.6,-17.4],
 gd1:[-89.25,-9.2],gd2:[-89.25,-13],gd3:[-89.25,-16.4],gd4:[-89.25,-20.2],gd5:[-94.6,-13],gd6:[-94.6,-16.4],gd7:[-84,-16.4],gd8:[-84,-20.2],gd9:[-84,-13],
 cy1:[-55.1,8.8],cy2:[-55.1,15],cy3:[-49,14],cy4:[-57.9,13],cy5:[-55,21.9],
 st1x:[-99.2,-7.3],st2x:[-99.2,-17.7,P],st3x:[-101.2,-17.7,P],st4x:[-101.3,-8.6,P],st5x:[-103.6,-8.6,P],st6x:[-103.6,3.5,P],st7x:[-101,9,P],st8x:[-103.6,16,P]};
for(let k=0;k<6;k++)pt['hc'+k]=[-22+Math.cos(k*Math.PI/3)*2,11.7+Math.sin(k*Math.PI/3)*2];
for(const k in pt)if(N[k])throw Error('point used twice '+k);Object.assign(N,three(pt));
const K=('s4-dn0 dn0-s5 dn0-dn1 dn1-dn2 dn2-dn3 dn3-dn4 dn2-dn5 s1-hl0 hl0-s2 hl0-hl1 hl1-hl2 hl2-hl3 hl3-hl4 hl3-hc0 hc0-hc1 hc1-hc2 hc2-hc3 hc3-hc4 hc4-hc5 hc5-hc0 hc5-hl3 hc4-hl5 hc3-hl5 hl5-hl6 s6-fi0 fi0-s7 fi0-fi1 fi1-fi2 fi2-fi3 fi3-fi6 fi1-fi4 fi4-fi5 '+
 'nEndW-wn1 wn1-wn2 wn2-wn3 wn3-wn4 wn4-wn5 wn5-wn6 wn6-wn7 wn7-wnEnd sEndW-ws1 ws1-ws2 ws2-ws3 ws3-ws4 ws4-ws5 ws5-ws6 ws6-wsEnd wn4-wxN wxN-wxS wxS-ws4 wn2-ta1 ta1-ta2 ta2-ta3 ta3-ta4 ta2-ta6 ta6-ta5 wn1-tb1 tb1-tb2 tb2-tb3 tb3-tb4 tb4-tb8 tb8-tb5 tb5-tb6 tb4-tb7 '+
 'wn3-gr1 gr1-gr2 gr2-gr3 gr3-gr4 gr2-gr5 gr1-gr5 gr5-gr6 gr6-gr7 gr1-ge0 ge0-ge1 ge0-gr8 gr8-gr9 wn6-gd1 gd1-gd2 gd2-gd3 gd3-gd4 gd2-gd5 gd3-gd6 gd2-gd9 gd3-gd7 gd4-gd8 ws2-cy1 cy1-cy2 cy2-cy3 cy2-cy4 cy2-cy5 wn7-st1x st1x-st2x st2x-st3x st3x-st4x st4x-st5x st5x-st6x st4x-st7x st6x-st7x st7x-st8x').split(' ').map(s=>s.split('-'));
LINK.push(...K);wire(K);W.CROSS.push({x:-72,n:'wxN',s:'wxS'});
const S={
 dnfry:['dn4',25.2,15.35,90,'work'],dncount:['dn4',24,13.25,270,'stand'],dnbox:['dn4',26.4,13.2,270,'work'],dnstep:['dn0',22.9,6.3,270,'stand'],dndough:['dn3',21.8,15,90,'work'],dntable:['dn5',25.1,9.2,180,'draw',.46],raysit:['dn5',26.75,9.3,90,'draw',.46],raydoor:['dn0',20.5,6.3,300,'stand'],dnbuy:['dn5',24.6,11.25,90,'stand'],
 augsip:['dn5',23.5,9.2,0,'sit',.46],clechairs:['hl4',-20.4,15.3,90,'work'],cleboard:['hl2',-13.2,10.1,0,'stand'],clestep:['hl0',-12.7,6.2,270,'stand'],clesweep:['hl3',-17.2,9.6,200,'sweep'],clekitchen:['hl2',-13.6,12.4,0,'work'],levplay:['hl4',-18.05,14.55,0,'pong'],levsit:['hl4',-19.5,16.2,270,'sit',.46],levtown:['s1',-17.9,5.4,280,'stand'],
 fumsit:['hc2',-23.58,16.2,270,'sit',.46],fumtape:['hl4',-18.6,15.75,60,'work'],fumstage:['hl6',-26.3,11.8,0,'stand'],
 artfeed:['fi4',51.4,9.3,180,'work'],artfeed2:['fi5',51.4,14.2,180,'work'],artbig:['fi3',57,15.1,90,'stand'],artcount:['fi6',58.3,12.7,270,'stand'],artlight:['fi1',59.6,8.8,0,'work'],artdoor:['fi0',57.4,6.3,270,'stand'],
 consew:['ta4',-56.4,-15.4,180,'fix',.46],concut:['ta3',-54.4,-10.85,270,'work'],conrail:['ta5',-52,-15.6,270,'work'],conform:['ta6',-50.9,-10.4,30,'work'],condoor:['wn2',-51.4,-6.3,90,'stand'],
 evdraw:['tb5',-53.8,-9.9,270,'draw'],evwall:['tb7',-54.4,-15.9,270,'stand'],evwin:['tb5',-52.4,-7.8,90,'stand'],eveasy:['tb6',-56.8,-8.3,90,'sit',.47],evcorner:['ws4',-70.4,5.2,200,'draw'],evask:['wn4',-73.6,-5.9,60,'draw'],
 lolwheel:['gr2',-73.3,-14.1,180,'work'],lollisten:['gr3',-73.4,-17.4,180,'lean'],lolbench:['gr4',-78.4,-23.2,180,'work'],lolsit:['gr4',-70.68,-23.9,90,'sit',.45],loldoor:['wn3',-69.6,-6.4,90,'stand'],
 emdesk:['ge1',-60.2,-9.75,90,'draw',.46],emboard:['ge1',-59,-10.6,0,'work'],vivsign:['ge0',-62.75,-9.4,0,'work'],halold:['gr7',-65.18,-17.96,90,'sit',.44],
 bapbeans:['gd5',-94.8,-12.95,270,'work'],bapbeans2:['gd6',-94,-16.1,270,'work'],bapsit:['gd4',-90.3,-22.4,0,'sit',.46],bapgate:['gd1',-88.9,-8.3,90,'stand'],bapwater:['gd9',-83.6,-13.2,270,'work'],
 kaltaro:['gd8',-83.7,-20.8,270,'work'],kalgreens:['gd7',-84.6,-16.7,270,'work'],kalsit:['gd4',-88.3,-22.4,180,'sit',.46],kalwall:['gd9',-81.4,-13.2,0,'stand'],kalwater:['gd6',-95,-16.7,90,'work'],
 dezline:['cy4',-57.3,15.6,180,'shoot'],dezsit:['cy3',-47.2,14,180,'sit',.46],nicyard:['cy2',-53.4,15.8,190,'stand'],
 augplay:['st8x',-103.9,15.2,270,'horn'],augsit:['st7x',-101.4,3.5,180,'sit',.46],auglook:['st7x',-100.6,10.4,0,'lean'],holplat:['st5x',-103.9,-6.4,180,'stand'],platwait:['st6x',-103.9,0,180,'stand'],platsit:['st4x',-101.4,-3.5,180,'sit',.46]};
for(let k=0;k<6;k++)S['bon'+k]=['hc'+k,-22+Math.cos(k*Math.PI/3)*2,11.7+Math.sin(k*Math.PI/3)*2,k*60+90,'bon'];
for(const k in S)if(SPOTS[k])throw Error('place used twice '+k);Object.assign(SPOTS,S,{goneNW:['wnEnd',-120.2,-5.6,180,'stand'],goneSW:['wsEnd',-120.2,5.5,180,'stand']});

/* ================= who is there ================= */
const bon=[['bon0',2.6],['bon1',2.6],['bon2',2.6],['bon3',2.6],['bon4',2.6],['bon5',2.6]];
W.MORE=[
 {id:'sovann',name:'Sovann',look:{skin:0xb98055,hair:0x4a4542,top:0xfbf4e6,legs:0x4a4f5a,apron:0xe98fa0,style:'short',cap:0xfbf4e6,h:.96},pace:1.15,
  day:{morning:[['dncount',50],['dnbox',40],['dnstep',24]],noon:[['dnbox',30],['dncount',50]],afternoon:[['dndough',50],['dnstep',30],['dncount',40]],evening:[['dncount',50],['dnfry',40],['dnbox',30]],night:[['dnfry',60],['dndough',50],['dncount',40],['dnstep',24]]}},
 {id:'dara',name:'Dara',look:{skin:0xb98055,hair:0x1f1a1a,top:0x6a8fb0,legs:0x35373f,style:'long',glasses:1,h:.95},pace:1.4,
  day:{morning:[['goneSE',60],['goneSE',40]],noon:[['goneSE',50],['goneSE',50]],afternoon:[['dntable',90],['dncount',20]],evening:[['dntable',120],['dnbox',30]],night:[['dntable',100],['dncount',30]]}},
 {id:'ray',name:'Ray',look:{skin:0xc98f67,hair:0xd9d4cc,top:0x5f6f55,legs:0x3f4a5a,style:'short',cap:0x4a3a2a,h:1.0},pace:.95,
  day:{morning:[['raysit',100],['raydoor',26]],noon:[['parkC',60],['raydoor',30]],afternoon:[['parkA',50],['raydoor',40]],evening:[['raysit',60],['raydoor',30]],night:[['raysit',120],['raydoor',24]]}},
 {id:'clement',name:'Clement',look:{skin:0x5f3d2b,hair:0xb9b2aa,top:0x7a5a4a,legs:0x35373f,style:'short',glasses:1,h:1.07},pace:1.05,
  day:{morning:[['clechairs',50],['cleboard',26],['clestep',36]],noon:[['clesweep',44],['clekitchen',36],['clestep',30]],afternoon:[['cleboard',24],['clechairs',40],['clestep',40]],evening:[['clechairs',36],['clestep',50],['clekitchen',30]],night:[['clesweep',50],['clestep',30]]}},
 {id:'lev',name:'Lev',look:{skin:0xf0cbb0,hair:0xe6e3dc,top:0x3f5f93,legs:0xf1ece0,style:'beard',h:.98},pace:1.1,
  day:{morning:[['stop2',40],['levtown',40]],noon:[['levplay',80],['levsit',30]],afternoon:[['levplay',90],['levsit',36]],evening:[['cH',50],['cineseat',40]],night:[['cineseat',30],['goneSE',60]]}},
 {id:'fumi',name:'Fumi',look:{skin:0xe3b48f,hair:0x9a948c,top:0x35506b,legs:0x35506b,style:'bun',scarf:0xd9503f,h:.9},pace:.85,
  day:{morning:[['fruit2',26],['pondstand2',44]],noon:[['stop',40],['buy',20]],afternoon:[['pondside',50],['postbox',14]],evening:[['fumtape',12],...bon,...bon,['fumsit',30],['fumstage',14]],night:[['fumtape',10],...bon,['fumsit',40]]}},
 {id:'arturo',name:'Arturo',look:{skin:0xb97c56,hair:0x35302e,top:0x2f5f6a,legs:0x4a4038,apron:0x23303a,style:'beard',h:1.02},pace:1.0,
  day:{morning:[['artlight',26],['artfeed',44],['artfeed2',40]],noon:[['artcount',50],['artbig',40],['artdoor',24]],afternoon:[['artfeed',40],['artcount',44],['artdoor',26]],evening:[['artbig',60],['artlight',30],['artcount',40]],night:[['artbig',80],['artfeed2',30]]}},
 {id:'connie',west:1,name:'Connie',look:{skin:0xf0cdb4,hair:0x5a5450,top:0x8c3b45,legs:0x23252c,style:'bun',glasses:1,scarf:0xe8b84a,h:.92},pace:1.1,
  day:{morning:[['concut',50],['condoor',30],['consew',60]],noon:[['conform',44],['condoor',30],['concut',40]],afternoon:[['consew',70],['conrail',30],['conform',40]],evening:[['consew',60],['concut',40]],night:[['consew',80],['conrail',30]]}},
 {id:'everett',west:1,name:'Everett',look:{skin:0x7a5038,hair:0xe6e3dc,top:0xc9b48a,legs:0x5a5f66,style:'short',glasses:1,h:1.04},pace:1.05,
  day:{morning:[['evdraw',70],['evwin',26]],noon:[['evcorner',50],['evask',50]],afternoon:[['evask',44],['evdraw',60],['evcorner',40]],evening:[['eveasy',50],['evdraw',60],['evwall',30]],night:[['evdraw',80],['eveasy',60]]}},
 {id:'lola',west:1,name:'Lola',look:{skin:0xc98f67,hair:0x8b8580,top:0x3f5f86,legs:0x3f5f86,style:'tail',cap:0x8c3b45,h:.97},pace:1.15,
  day:{morning:[['lolwheel',60],['lollisten',40],['loldoor',26]],noon:[['lolsit',50],['lolbench',44]],afternoon:[['lollisten',50],['lolwheel',50],['lolbench',36]],evening:[['lolbench',50],['lolsit',50]],night:[['lollisten',60],['lolwheel',50],['lolsit',40]]}},
 {id:'emmett',west:1,name:'Emmett',look:{skin:0x6b4531,hair:0x2b2622,top:0xf6f0e2,legs:0x35373f,style:'short',glasses:1,h:1.03},pace:1.3,
  day:{morning:[['emdesk',50],['emboard',34]],noon:[['emboard',30],['emdesk',60]],afternoon:[['emdesk',50],['emboard',30]],evening:[['emdesk',60],['emboard',30]],night:[['emdesk',90],['emboard',30]]}},
 {id:'baptiste',west:1,name:'Baptiste',look:{skin:0x4f3426,hair:0xcfcac2,top:0xe8b84a,legs:0x5c5a4a,style:'short',cap:0xd9c7a0,h:1.08},pace:.9,
  day:{morning:[['bapbeans',60],['bapwater',30],['bapbeans2',50]],noon:[['bapsit',60],['bapgate',30],['bapbeans',40]],afternoon:[['bapgate',20],['goneNW',80],['goneNW',60]],evening:[['goneNW',90],['goneNW',60]],night:[['goneNW',90],['goneNW',60]]}},
 {id:'kalei',west:1,name:'Kalei',look:{skin:0xa86f4a,hair:0x221c1c,top:0x4f8f6b,legs:0x4a4038,style:'long',h:1.0},pace:1.25,
  day:{morning:[['goneSW',90],['goneSW',60]],noon:[['goneSW',90],['goneSW',60]],afternoon:[['kaltaro',50],['kalwater',30],['kalgreens',40]],evening:[['kaltaro',50],['kalsit',60],['kalwall',30]],night:[['kalsit',40],['goneSW',90]]}},
 {id:'dez',west:1,name:'Dez',look:{skin:0x5f3d2b,hair:0x191516,top:0xc9503f,legs:0x23252c,style:'afro',h:1.05},pace:1.6,
  day:{morning:[['goneNW',60],['goneNW',50]],noon:[['goneNW',50],['goneNW',40]],afternoon:[['dezline',110],['dezsit',20]],evening:[['dezline',140],['dezsit',24]],night:[['goneNW',60],['goneNW',50]]}},
 {id:'augie',west:1,name:'Augie',look:{skin:0xc98f67,hair:0x35302e,top:0x4a4f58,legs:0x35373f,style:'beard',cap:0x23252c,bag:0x4a3a2a,h:1.0},pace:1.1,
  day:{morning:[['augsip',30],['auglook',40],['augplay',60]],noon:[['augplay',110],['augsit',40]],afternoon:[['augplay',110],['auglook',40]],evening:[['augplay',130],['augsit',50]],night:[['augsit',50],['augplay',60]]}},
 {id:'p5',pass:1,west:1,name:'Someone passing',look:{skin:0x9a6544,hair:0x2b211d,top:0x7f9a72,legs:0x4a4550,style:'tail',coat:1,h:.98},pace:1.5,day:{all:[['platwait',30],['goneSW',14],['dnbuy',14],['goneSE',14],['platsit',40],['westsit',20],['goneNW',14]]}}];
SPOTS.westsit=['ws5',-84.4,6.3,270,'sit',.46];

/* ================= things worth a look ================= */
const Q=(x,z,t,r=1.5,y=F0)=>L(x,y,z,t,r);
Q(25.4,11.8,['Glazed, chocolate, pink. A tray at the end says "for the drivers, no charge", and one that only says "Ray".','The pink boxes are stacked flat. Every so often one\'s been folded the other way about, tighter, by somebody else.','One doughnut, plain, set apart on a saucer. There\'s no price on it.'],1.5);
Q(20.6,13.6,['A photograph of a different doughnut shop, a long low one with a giant sign. Two people in paper hats. A small girl is under the counter, up to her ears in pink boxes.','On the frame, on tape: "Long Beach. They taught me."'],1.4);
Q(24.3,8.5,['A chemistry book, open. The margins are full of very good drawings of doughnuts, labelled as molecules.','A timetable for the college. Mondays say "8:00 (!!)", and Tuesdays say "home".'],1.2);
Q(26.9,10.8,['Yesterday\'s paper, folded to the crossword. It\'s finished except for one clue, "Quiet part of the day (4)".','The day before yesterday\'s paper. He\'s written "told you" next to the weather.'],1.1);
Q(-13,10.6,['The hall\'s week, in one square each. "Mon 6 to 7, Breathing." "Tue, Lost Property." "Wed 1, L." "Every eve., Mrs. Oshiro, circle." Clement\'s handwriting gets smaller toward Sunday.','A note: "Whoever has the hall after us, thank you for leaving the heater on." Under it, in another hand: "That was the people before you."','Another: "Who keeps moving the chairs?" Under it, nine different pens: "Not us."','A list of what\'s been left behind this year. "Umbrella. Umbrella. Teeth. Umbrella. One tap shoe, left."'],1.5);
Q(-16.9,13.2,['Half a table tennis table. The other half\'s folded up to face it, like a very patient opponent.','Pencil marks on the green, down one side, in fives. They go all the way round the edge and start again underneath.'],1.4);
Q(-17.7,15.9,['A cassette player. The tape in it says "SUMMER, side A" and it\'s been mended in the middle with a bit of clear tape.','Six more tapes. "Summer, spare." "Summer, spare, better." "Rain." "Do not use (Harold\'s snoring)."'],1.2);
Q(-22,13.4,'If you stand where the lamps catch it, there\'s a ring on the floor where the varnish has gone. It\'s very round. Hundreds of people must have walked it, or one person has.',1.3);
Q(-24.8,11.8,'A small stage with a red curtain. Behind the curtain there\'s a painted sea on rollers, and a chair with "KING" on the back.',1.4);
Q(-13.4,13.2,'An urn, eleven cups and nine saucers. A card says "Leave it as you\'d like to find it", and somebody has added "warm".',1.3);
Q(51.4,11.6,['Neon tetras, about forty. They all turn at once, and you didn\'t see who said to.','A label: "Loaches. They\'re asleep. No, they\'re not dead. It\'s how they sleep."','A tank with nothing in it but plants and one snail. The label says "The Judge".'],1.6);
Q(54.6,11.4,['Little orange fish, all facing into the bubbles, as if it was a bus coming.','One of them has a name on the glass, in grease pencil. "Sold (not really)."'],1.5);
Q(57,15.3,['One enormous old fish, dark as a boot, going slowly along the glass. It looks at you with one eye, and then it goes round and checks with the other.','The label says "The Landlord. Not for sale. He was here when I came."','There\'s a chair\'s worth of worn floor in front of this tank.'],1.7);
Q(58.3,11,['A pad by the telephone. "Table for two? No. Table for four? No. Do you do chips? No. Is it fresh? Yes."','A book, with every tank down the side and the weeks along the top. It isn\'t money. It\'s who had babies.'],1.4);
Q(-53.9,-12.9,['Paper patterns with names on. "The Colonel, let out again." "Bride, taken in." "Bride, let out." "Bride\'s mother, no comment."','A tin of pins and a tin of buttons. The button tin has a label that says "one of each".'],1.6);
Q(-50.4,-9.6,'A tailor\'s dummy wearing half a red jacket. It\'s been padded at one shoulder, with a note pinned on: "Him. Not the jacket. HIM."',1.3);
Q(-52,-15.5,['Coats, dresses, a school blazer, a bus driver\'s jacket with a nine on the sleeve. Each has a ticket, and each ticket has a day on it.','A small white strip\'s been sewn inside the hem of one, where nobody will look. It says "Stand up straight. C."'],1.5);
Q(-53.8,-10.2,['A map of the city, as big as the table, all in pencil. One part\'s very detailed, with every tree in. Another part only says "somebody\'s cousin lives here".','There are three different rivers on it, and all of them are labelled "the river".','Where the arch is, it says "dark, hold your breath (Nico)". Where the café is, he\'s drawn it four times, on four different corners.'],1.6,F1);
Q(-54.4,-15.7,['Pages out of old street books, framed. One of them has a tiny street ringed in red. It\'s called Everett Court, and it doesn\'t go anywhere.','A letter, framed beside it. "Dear Sirs, I am writing about our address."'],1.6,F1);
Q(-73.6,-15.2,['A number nine, up on blocks, with a wheel off. On the hub, in chalk: "I know. L."','A bucket of old brake shoes, worn as thin as playing cards.'],1.5);
Q(-78.6,-20.6,['Spanners, in order of size, each with its shape painted on the wall behind it. There\'s one shape with no spanner. It\'s been painted in as a heart.','A long screwdriver with the handle polished by somebody\'s ear.','A photograph of a line of people in front of a shiny half-built car, holding a sign with a number on it. The number has six noughts.'],1.5);
Q(-65.9,-14.6,['The old number nine. There are two screw holes by the driver\'s seat, and a clean patch the shape of a bell.','Under the sun visor there\'s a peppermint, a bus ticket from the first day of the route, and a list: "Mrs. A, 2 steps, wait. Boy w/ cello. Pearl (WAVE)."'],1.3,F0+.4);
Q(-66.6,-18.6,'Somebody\'s cut a heart in the back of this seat, with two letters in it, and years later somebody\'s sewn it up again, very neatly, in red.',1.2,F0+.4);
Q(-61.4,-11.1,['The board. Every bus in the city is a small card on a hook. The nine\'s card is worn soft, like cloth.','A telephone with no dial. A mug that says "ASK SOMEBODY ELSE".'],1.5);
Q(-89.3,-21.7,['A tin box with a pencil on a string. Inside, a school exercise book, "GARDEN", with two different handwritings, turn about.','"Your beans are leaning on my fence." "Your fence is leaning on my beans."','"Gone to a wedding, will you water." "I always water." "I know. So do I."','"Who are you, anyway? B." And below it, a drawing of a taro leaf, waving.'],1.4);
Q(-81.2,-12.2,['There was a house here. You can still see it on the wall next door: a green kitchen, a yellow room, the stairs going up to nothing.','There\'s a fireplace with a shelf over it, and a real milk bottle on the shelf with flowers in. They\'re fresh.','Upstairs, too high to reach, a coat\'s still hanging on its hook.'],1.9);
Q(-83.7,-21,'Taro, growing in a bath. The taps are still on it. The hot one has a frog painted on.',1.5);
Q(-94.6,-12.8,'Beans up poles, eight feet high, tied with strips of a flowered shirt. There\'s a sign: "These are NOT string beans. Respect."',1.5);
Q(-60.6,15.6,'The hoop has a new net. Behind it there\'s a tally on the wall in chalk, rubbed out at nine, rubbed out at nine, rubbed out at seven, rubbed out at nine.',2.2);
Q(-51,8.5,'Hopscotch. It goes up to twelve, and then there\'s a square that just says "OK now you can go home".',1.4);
Q(-79.2,6.6,'The shutter\'s down. A card says "Back in ten minutes." The card\'s gone yellow, but somebody dusts it.',1.5);
Q(-74.2,6.6,'A window of the soles of shoes, all the way up. A notice: "If your left one\'s ready before your right one, it doesn\'t mean anything."',1.5);
Q(-66.8,6.6,'The lamp shop. Every lamp in it is on. There\'s a stool by the door with a cushion, and a cup, still steaming, and nobody.',1.5);
Q(-87.8,6.6,'Three pianos with their lids shut, like horses. A card in the window: "Lessons, no. Tuning, no. Company, yes, Thursdays."',1.5);
Q(-96.9,6.6,'RADIO. The shutter hums if you put your hand on it.',1.4);
Q(-40.6,-6.6,['Posters, one on top of the other, as thick as a book. The corner\'s lifting, and you can count the years. A circus, a lost dog, a circus.','In a gap where they\'ve all come away, there\'s bare brick, and a pencil mark about as high as your knee, with a date.'],1.5);
Q(-100.6,0,['The whole street, straight as a ruler, with the arch at the end of it like a keyhole. Through the keyhole there\'s a little bridge with somebody on it.','You can see over to the roof of the bus garage, and into the garden, and a boy throwing a ball. Nobody down there looks up.'],1.6,P);
Q(-101.6,18.6,'The ticket office. The blind\'s down. In the corner of the window there\'s a train timetable with all of the times crossed out, and "when it comes" written in.',1.6,P);
Q(-103.9,14.3,'A dent in the railing about as wide as a trumpet case. It\'s shiny.',1.2,P);
Q(-103.6,10.4,'The station sign. ARCH STREET. Under it, much smaller, "for the arch, the garage, and everybody".',1.4,P);
if(typeof module!=='undefined')module.exports=W;
})(typeof window!=='undefined'?window:globalThis);
