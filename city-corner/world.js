// The place itself: every box in it, what is solid, the rooms, the doors, and the paths people walk.
// No drawing here, so the checks can run it in node. Metres. y is up, x runs along the street, north is -z.
(function(root){
'use strict';
const F0=.15,F1=3.65,F2=7.15,ST=.175,RUN=.28;            // street level, first floor, roof; one stair
const BOX=[],DOORS=[],LAMPS=[],LOOKS=[],SEATS=[],GLASS=[];
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647,pick=a=>a[rnd()*a.length|0],rr=(a,b)=>a+rnd()*(b-a);
// o: in = lit as a room, soft = you walk through it, nocam = the camera ignores it, glow = lit colour at night, cell = how finely it is cut up for the light
function B(x0,y0,z0,x1,y1,z1,c,o){const b=Object.assign({x0:Math.min(x0,x1),y0:Math.min(y0,y1),z0:Math.min(z0,z1),x1:Math.max(x0,x1),y1:Math.max(y0,y1),z1:Math.max(z0,z1),c},o);BOX.push(b);return b}
const deco=(x0,y0,z0,x1,y1,z1,c,o)=>B(x0,y0,z0,x1,y1,z1,c,Object.assign({soft:1,nocam:1},o));
const IN={in:1};
const put=(ax,u0,u1,t0,t1,y0,y1,c,o)=>ax==='x'?B(u0,y0,t0,u1,y1,t1,c,o):B(t0,y0,u0,t1,y1,u1,c,o);

/* A wall with holes in it. Half a is the low side, half b the high side; each half has its own colour and is a room or the street.
   A hole: {a,b,lo,hi,door|win}. dado = a second colour up to 1.2 m on the room side. */
function wall(ax,u0,u1,t0,t1,y0,y1,holes,A,Bb){
 const tm=(t0+t1)/2,halves=[[t0,tm,A],[tm,t1,Bb]];
 const piece=(a,b,lo,hi)=>{if(b-a<.01||hi-lo<.01)return;for(const[s,e,h]of halves){const o={in:h.in,cell:h.in?1.1:2.4,wall:1};
   if(h.dado&&lo<y0+1.2&&hi>y0+1.2){put(ax,a,b,s,e,lo,y0+1.2,h.dado,o);put(ax,a,b,s,e,y0+1.2,hi,h.c,o)}else put(ax,a,b,s,e,lo,hi,h.dado&&hi<=y0+1.2?h.dado:h.c,o)}};
 let u=u0;
 for(const h of holes.sort((p,q)=>p.a-q.a)){const lo=y0+(h.lo||0),hi=y0+h.hi;piece(u,h.a,y0,y1);piece(h.a,h.b,y0,lo);piece(h.a,h.b,hi,y1);u=h.b;
  const fr=h.frame||0xf3e6cd,w=.09,p=.05,o={soft:1,nocam:1,in:A.in&&Bb.in?1:0};
  put(ax,h.a-w,h.a+.012,t0-p,t1+p,lo,hi+w,fr,o);put(ax,h.b-.012,h.b+w,t0-p,t1+p,lo,hi+w,fr,o);put(ax,h.a,h.b,t0-p,t1+p,hi-.012,hi+w,fr,o);
  if(h.win){put(ax,h.a-w,h.b+w,t0-p-.06,t1+p+.06,lo-.08,lo,fr,o);const n=Math.max(1,Math.round((h.b-h.a)/1.5));for(let i=1;i<n;i++){const m=h.a+(h.b-h.a)*i/n;put(ax,m-.03,m+.03,tm-.05,tm+.05,lo,hi,fr,o)}
   const g=ax==='x'?{x0:h.a,x1:h.b,y0:lo,y1:hi,z0:tm-.02,z1:tm+.02}:{x0:tm-.02,x1:tm+.02,y0:lo,y1:hi,z0:h.a,z1:h.b};GLASS.push(g);BOX.push(Object.assign({hide:1},g))}
  if(h.door)DOORS.push({ax,a:h.a,b:h.b,t:tm,y:y0,h:h.hi,c:h.door,name:h.name,swing:h.swing||1,open:0,glass:h.glass})}
 piece(u,u1,y0,y1)}
const slab=(rects,y0,y1,c,o)=>{for(const[x0,x1,z0,z1]of rects)B(x0,y0,z0,x1,y1,z1,c,Object.assign({cell:1.1},o))};
const lamp=(x,y,z,c=0xffd9a0,p=1,r=6,o={})=>LAMPS.push(Object.assign({x,y,z,c,p,r,in:1},o));

/* small letters made of blocks, for the signs */
const FONT={A:'010101111101101',B:'110101110101110',C:'011100100100011',D:'110101101101110',E:'111100110100111',F:'111100110100100',G:'011100101101011',H:'101101111101101',I:'111010010010111',L:'100100100100111',M:'101111111101101',N:'110101101101101',O:'010101101101010',P:'110101110100100',R:'110101110101101',S:'011100010001110',T:'111010010010010',V:'101101101101010',W:'101101111111101',U:'101101101101111',Y:'101101010010010',B:'110101110101110',K:'101101110101101','9':'010101011001010','1':'010110010010111','2':'110001010100111','3':'110001010001110','0':'111101101101111','5':'111100110001110','8':'111101111101111','6':'011100111101111','4':'101101111001001',' ':'000000000000000'};
const WIDE={M:'1000111011101011000110001',N:'1000111001101011001110001'},wOf=ch=>WIDE[ch]?5:3; // two letters that need more room to be read
function sign(t,x,y,z,s,c,dir=1,o={}){ // on a wall that faces z; dir 1 reads from the south side, -1 from the north
 let at=0;for(const ch of t){const n=wOf(ch),f=WIDE[ch]||FONT[ch]||FONT[' '];for(let k=0;k<n*5;k++)if(f[k]==='1'){const px=(at+k%n)*s,py=(4-(k/n|0))*s;deco(x+dir*px,y+py,z,x+dir*(px+s*.96),y+py+s*.96,z+dir*.05,c,Object.assign({glow:0xffe2a8,gk:.7,ns:1},o))}at+=n+1}}
const signW=(t,s)=>([...t].reduce((n,ch)=>n+wOf(ch)+1,0)-1)*s;

/* ================= the ground ================= */
B(-44,-1,-4,40,0,4,0x5b5f68,{cell:2,nocam:0,ground:1});
for(const s of[-1,1]){B(-44,-1,4*s,40,F0,7.3*s,0xcdc3b3,{cell:1.7,ground:1});deco(-44,F0-.02,4*s,40,F0+.012,4.22*s,0xe6dece,{cell:3})}
for(let x=-42;x<40;x+=3.4)if(x>-0.4||x<-6)deco(x,0,-.07,x+1.7,.012,.07,0xe9e2cf,{ns:1});
for(let i=0;i<8;i++)deco(-3.9,0,-3.72+i*.98,-1.1,.013,-3.72+i*.98+.52,0xf1ead9,{ns:1});
for(let x=-28;x<28;x+=1.75)for(const s of[-1,1])deco(x,F0,4.3*s,x+.03,F0+.006,7*s,0xb9ae9d,{ns:1});

/* ================= building A: the shop, the hall, the flat, the roof ================= */
const Aout={c:0xd4886a},shopIn={c:0xf1e6cb,in:1,dado:0x6fa08f},hallIn={c:0xefe4cf,in:1,dado:0x86b5a3},flatIn={c:0xe6c99c,in:1},teal=0x2b6764;
const shopFront={c:teal};
B(0,-.5,-17,16,F0,-7.3,0x9a7b5c,{hideTop:0});                                       // under the floors
slab([[.25,9.9,-16.75,-7.25]],F0-.02,F0+.005,0xcbb78f,IN);slab([[10.15,15.75,-16.75,-7.25]],F0-.02,F0+.005,0xa9b9b0,IN);
for(let i=0;i<7;i++)for(let j=0;j<7;j++)if((i+j)%2)deco(.25+i*1.38,F0,-16.75+j*1.357,.25+(i+1)*1.38,F0+.008,-16.75+(j+1)*1.357,0xb39d74,{in:1,ns:1});
wall('x',0,10,-7.25,-7,F0,F1,[{a:.8,b:3.6,lo:.6,hi:2.7,win:1},{a:4.2,b:5.7,hi:2.45,door:0xe8b84a,name:'the shop',swing:-1,glass:1},{a:6.3,b:9.2,lo:.6,hi:2.7,win:1}],shopIn,shopFront);
wall('x',10,16,-7.25,-7,F0,F1,[{a:13.1,b:14.6,hi:2.45,door:0x8c3b35,name:'the hall',swing:-1}],hallIn,Aout);
wall('z',-17,-7.25,0,.25,F0,F1,[{a:-13,b:-10,lo:1,hi:2.7,win:1}],Aout,shopIn);
wall('x',0,10,-17,-16.75,F0,F1,[],Aout,shopIn);wall('x',10,16,-17,-16.75,F0,F1,[],Aout,hallIn);
wall('z',-16.75,-7.25,15.75,16,F0,F1,[],hallIn,Aout);
wall('z',-16.75,-7.25,9.9,10.15,F0,F1,[],shopIn,hallIn);
// first floor
const L1A=[[.25,10.0,-16.75,-7.25],[12.6,15.75,-16.75,-7.25],[10.15,12.6,-16.75,-15]];
slab(L1A,F1-.27,F1-.13,0xf4ecd9,IN);slab([L1A[0]],F1-.13,F1,0xa9714a,IN);slab(L1A.slice(1),F1-.13,F1,0xa9b9b0,IN);
for(let i=1;i<16;i++)deco(.25,F1,-16.75+i*.6,9.9,F1+.004,-16.75+i*.6+.025,0x8a5836,{in:1,ns:1});
wall('x',0,10,-7.25,-7,F1,F2,[{a:1.1,b:3,lo:.75,hi:2.5,win:1},{a:4,b:6,lo:.75,hi:2.5,win:1},{a:7,b:8.9,lo:.75,hi:2.5,win:1}],flatIn,Aout);
wall('x',10,16,-7.25,-7,F1,F2,[{a:12.9,b:14.3,hi:2.4,door:0x3f7a6a,name:'the bridge',swing:-1,glass:1}],hallIn,Aout);
wall('z',-17,-7.25,0,.25,F1,F2,[{a:-14.2,b:-12.4,lo:.75,hi:2.5,win:1},{a:-10.8,b:-9,lo:.75,hi:2.5,win:1}],Aout,flatIn);
wall('x',0,10,-17,-16.75,F1,F2,[],Aout,flatIn);wall('x',10,16,-17,-16.75,F1,F2,[],Aout,hallIn);
wall('z',-16.75,-7.25,15.75,16,F1,F2,[],hallIn,Aout);
wall('z',-16.75,-7.25,9.9,10.15,F1,F2-.15,[{a:-16.5,b:-15.2,hi:2.4,door:0x7a4a6b,name:'the flat',swing:-1}],flatIn,hallIn);
// stairs: hall to first floor along the west wall, first floor to roof along the east wall
const stair=(x0,x1,z,dir,y,c,c2)=>{for(let i=0;i<20;i++){const a=z+dir*i*RUN,b=a+dir*RUN,t=y+ST*(i+1);B(x0,y,a,x1,t-.04,b,c2,{in:1,step:1});B(x0,t-.04,a,x1,t,b+0*dir,c,{in:1,step:1});}};
stair(10.15,12.5,-9.4,-1,F0,0xb98b5e,0xe3d6bd);stair(14.4,15.75,-9.4,-1,F1,0xb98b5e,0xe3d6bd);
const rail=(ax,u0,u1,t,y,c,o)=>{put(ax,u0,u1,t-.04,t+.04,y+.92,y+1,c,Object.assign({nocam:1},o));put(ax,u0,u1,t-.02,t+.02,y,y+.92,c,Object.assign({hide:1,nocam:1},o));const n=Math.max(1,Math.round((u1-u0)/.32));for(let i=0;i<=n;i++){const u=u0+(u1-u0)*i/n;put(ax,u-.018,u+.018,t-.018,t+.018,y,y+.92,c,Object.assign({soft:1,nocam:1},o))}};
rail('z',-15,-7.25,12.56,F1,0x4d6e63,IN);
const slope=(x,z,dir,y,c)=>{for(let i=0;i<20;i+=2){const a=z+dir*(i+.5)*RUN,t=y+ST*(i+1);deco(x-.018,t,a-.018,x+.018,t+.9,a+.018,c,IN);deco(x-.035,t+.86+.0,a+dir*RUN,x+.035,t+.95,a-dir*RUN,c,IN)}};
slope(12.46,-9.4,-1,F0,0x4d6e63);slope(14.44,-9.4,-1,F1,0x4d6e63);
// the roof
const RA=[[.25,14.4,-16.75,-7.25],[14.4,15.75,-16.75,-15],[14.4,15.75,-9.4,-7.25]];
slab(RA,F2-.27,F2-.13,0xf4ecd9,IN);slab([[0,14.4,-17,-7],[14.4,16,-17,-15],[14.4,16,-9.4,-7],[15.75,16,-15,-9.4]],F2-.13,F2,0xb9a58c,{cell:1.6});
const par=(ax,u0,u1,t0,t1)=>{put(ax,u0,u1,t0,t1,F2,F2+.92,0xd4886a,{cell:2.4});put(ax,u0-.0,u1,t0-.05,t1+.05,F2+.92,F2+1,0xf3e6cd,{cell:3})};
par('x',0,16,-7.25,-7);par('x',0,16,-17,-16.75);par('z',-16.75,-7.25,0,.25);par('z',-9.15,-7.25,15.75,16);
const hut={c:0xe7d3b4},hutIn={c:0xefe4cf,in:1};
wall('z',-16.75,-9.4,14.15,14.4,F2,9.5,[{a:-16.5,b:-15.2,hi:2.1,door:0x3f7a6a,name:'the roof',swing:-1}],hut,hutIn);
wall('x',14.15,16,-9.4,-9.15,F2,9.5,[],hutIn,hut);wall('x',14.15,16,-17,-16.75,F2+1,9.5,[],hut,hutIn);wall('z',-16.75,-9.4,15.75,16,F2,9.5,[],hutIn,hut);
B(14,9.5,-17,16,9.65,-9,0x8d6f5a,{cell:3});B(14.4,9.4,-16.75,15.75,9.5,-9.4,0xf4ecd9,IN);
// trims on the front
deco(-.06,F1-.12,-7.02,16.06,F1+.1,-6.9,0xf3e6cd,{cell:3});deco(-.12,F1-.12,-17,.02,F1+.1,-6.9,0xf3e6cd,{cell:3});deco(-.06,F2-.15,-7.02,16.06,F2+.05,-6.88,0xf3e6cd,{cell:3});
for(const x of[2.05,5,7.95])for(const s of[-1,1])deco(x+s*1.28-.2,F1+.75,-7.01,x+s*1.28+.2,F1+2.5,-6.95,0x4c7f77);
// shop awning in stripes, and its sign
for(let i=0;i<20;i++){const x=.4+i*.46;deco(x,F1-.62,-7,x+.46,F1-.52,-6.4,i%2?0xf6ecd6:0xc9503f);deco(x,F1-.76,-6.42,x+.46,F1-.64,-5.85,i%2?0xf6ecd6:0xc9503f);deco(x,F1-.94,-5.88,x+.46,F1-.68,-5.83,i%2?0xf6ecd6:0xc9503f)}
sign('PELL GROCER',4.95-signW('PELL GROCER',.075)/2,F1-.49,-6.98,.075,0xf7e7b9);

/* the shop, inside */
lamp(3,F0+2.7,-10,0xffe0b0,1.1,7);lamp(7,F0+2.7,-13.5,0xffe0b0,1.1,7);lamp(3,F0+2.7,-15,0xffd9a0,.7,6);
const hang=(x,z,y,c,drop=.5)=>{deco(x-.012,y-drop,z-.012,x+.012,y,z+.012,0x4a4038,IN);deco(x-.17,y-drop-.16,z-.17,x+.17,y-drop,z+.17,c,{in:1,lit:1})};
hang(3,-10,F1-.27,0xffe9bf);hang(7,-13.5,F1-.27,0xffe9bf);hang(3,-15,F1-.27,0xffe9bf);
const GOODS=[0xc9503f,0xe8b84a,0x4f8f6b,0x3f6f93,0xf1e6cb,0xa9577a,0xd98b4a,0x7fae5a];
function shelf(x0,x1,z0,z1,y,rows,h,c,o={}){const along=x1-x0>z1-z0?'x':'z';for(let r=0;r<=rows;r++)deco(x0,y+r*h,z0,x1,y+r*h+.04,z1,c,IN);B(x0,y,z0,x1,y+rows*h+.04,z1,c,{hide:1,nocam:1});
 for(const e of[0,1])if(along==='x')deco(e?x1-.05:x0,y,z0,e?x1:x0+.05,y+rows*h+.04,z1,c,IN);else deco(x0,y,e?z1-.05:z0,x1,y+rows*h+.04,e?z1:z0+.05,c,IN);
 for(let r=0;r<rows;r++){let u=(along==='x'?x0:z0)+.08;const U=(along==='x'?x1:z1)-.08;while(u<U-.1){const w=o.books?rr(.035,.085):rr(.12,.26),t=Math.min(h-.08,o.books?rr(.2,h-.1):rr(.12,h-.1)),g=o.books?.04:.05;if(rnd()<(o.full||.9)){const cc=pick(o.cols||GOODS);if(along==='x')deco(u,y+r*h+.04,z0+g,Math.min(U,u+w),y+r*h+.04+t,z1-g,cc,{in:1,ns:1});else deco(x0+g,y+r*h+.04,u,x1-g,y+r*h+.04+t,Math.min(U,u+w),cc,{in:1,ns:1})}u+=w+(o.books?.006:.03)}}}
shelf(.4,6.2,-16.72,-16.25,F0,4,.5,0x8d6a47);shelf(2.1,2.95,-14.6,-10.9,F0,3,.46,0x8d6a47);
B(7.3,F0,-13,8.05,F0+.98,-9.6,0x7d5a3c,IN);B(7.2,F0+.98,-13.1,8.15,F0+1.05,-9.5,0xe7d6b4,IN);
deco(7.4,F0+1.05,-10.05,7.95,F0+1.32,-9.6,0x3f4d52,IN);deco(7.45,F0+1.32,-10,7.9,F0+1.45,-9.8,0x9fc7b8,IN);   // the till
deco(7.35,F0+1.05,-12.7,7.95,F0+1.1,-12,0xc79a5e,IN);for(let i=0;i<4;i++)deco(7.42+i*.13,F0+1.1,-12.6,7.52+i*.13,F0+1.2,-12.1,0xd79c55,IN); // bread
deco(9.55,F0+1.75,-12.9,9.9,F0+1.8,-9.7,0x8d6a47,IN);for(let i=0;i<9;i++)deco(9.6,F0+1.8,-12.8+i*.34,9.86,F0+2.05+(i%3)*.05,-12.6+i*.34,GOODS[i%8],IN);
const crate=(x,z,y,c,o={})=>{B(x,y,z,x+.62,y+.3,z+.46,0xa97b4c,Object.assign({nocam:1},o));for(let i=0;i<5;i++)for(let j=0;j<3;j++)deco(x+.05+i*.11,y+.28,z+.05+j*.13,x+.15+i*.11,y+.36+((i*7+j*3)%3)*.02,z+.17+j*.13,c,Object.assign({ns:1},o))};
[[.6,0xd1493c],[1.35,0xe0a13a],[2.1,0x7fae5a],[2.85,0xa9577a]].forEach(([x,c])=>{B(x,F0,-6.98,x+.62,F0+.42,-6.42,0x8d6a47,{nocam:1});crate(x,-6.96,F0+.42,c)});
[[6.4,0xe8c84a],[7.15,0xc9603f],[7.9,0x7a9a4a]].forEach(([x,c])=>{B(x,F0,-6.98,x+.62,F0+.42,-6.42,0x8d6a47,{nocam:1});crate(x,-6.96,F0+.42,c)});
[[.5,0xd98b4a],[1.25,0x7fae5a],[6.5,0xd1493c],[7.25,0xe8c84a]].forEach(([x,c])=>{B(x,F0,-7.75,x+.62,F0+.35,-7.3,0x8d6a47,{in:1,nocam:1});crate(x,-7.75,F0+.35,c,IN)});
deco(8.7,F0+2,-16.74,9.3,F0+2.6,-16.7,0xf7f1e0,IN);deco(8.98,F0+2.3,-16.7,9.01,F0+2.52,-16.68,0x2a2a2a,IN);deco(8.99,F0+2.29,-16.7,9.15,F0+2.32,-16.68,0x2a2a2a,IN);
B(6.9,F0,-16.7,7.9,F0+1.9,-16.1,0xdfe8e4,IN);deco(6.95,F0+.1,-16.12,7.85,F0+1.8,-16.08,0x9cc3c9,{in:1,lit:.5});              // the cold cupboard

/* the hall */
lamp(13.8,F0+2.9,-11,0xffe2b8,.9,7);lamp(11.4,F1+2.9,-11,0xffe2b8,1,8);lamp(13.4,F1+2.8,-15.7,0xffe2b8,.7,5);lamp(15,9.2,-13,0xffe2b8,.8,6);
hang(13.8,-11,F1-.27,0xfff0cf,.25);hang(11.4,-11,F2-.27,0xfff0cf,.6);hang(13.4,-15.7,F2-.27,0xfff0cf,.3);
for(let i=0;i<4;i++)for(let j=0;j<2;j++)deco(15.55,F0+1+j*.32,-10.2+i*.42,15.75,F0+1.28+j*.32,-9.82+i*.42,[0xc79a5e,0xb98b5e][(i+j)%2],IN); // letterboxes
for(let i=0;i<4;i++)for(let j=0;j<2;j++)deco(15.53,F0+1.17+j*.32,-10.12+i*.42,15.56,F0+1.2+j*.32,-9.9+i*.42,0x3b3029,IN);
deco(15.72,F0+1,-13.4,15.76,F0+2,-11.8,0x8d6a47,IN);[[-13.2,1.55,0xf6ecd6],[-12.7,1.3,0xe8b84a],[-12.65,1.68,0xc8dfe0],[-12.2,1.4,0xf0c4b4]].forEach(([z,y,c])=>deco(15.7,F0+y,z,15.73,F0+y+.26,z+.3,c,IN));
const bike=(x,z,y,c,o)=>{for(const s of[.02,1.07])for(let i=0;i<14;i++){const a=i/14*Math.PI*2,cy=y+.32+Math.sin(a)*.3,cz=z+s+Math.cos(a)*.3;deco(x-.018,cy-.045,cz-.045,x+.018,cy+.045,cz+.045,0x2d2f33,Object.assign({ns:1},o))}
 deco(x-.025,y+.56,z+.1,x+.025,y+.61,z+.95,c,o);deco(x-.025,y+.3,z+.05,x+.025,y+.34,z+.6,c,o);deco(x-.025,y+.3,z+.5,x+.025,y+.8,z+.55,c,o);deco(x-.07,y+.8,z+.38,x+.07,y+.86,z+.66,0x3b3029,o);deco(x-.025,y+.3,z+1.02,x+.025,y+.86,z+1.07,c,o);deco(x-.26,y+.84,z+1.02,x+.26,y+.88,z+1.07,0x3b3029,o)};
bike(15.3,-15.9,F0,0xc9503f,IN);B(15,F0,-16.4,15.6,F0+.8,-14.5,0,{hide:1,nocam:1});
const pot=(x,z,y,s=1,o={},c=0xb5633f)=>{B(x-.17*s,y,z-.17*s,x+.17*s,y+.32*s,z+.17*s,c,Object.assign({nocam:1},o));for(let i=0;i<6;i++){const a=i*1.05,r=.17*s,h=rr(.35,.75)*s;deco(x+Math.cos(a)*r-.06*s,y+.3*s,z+Math.sin(a)*r-.06*s,x+Math.cos(a)*r+.08*s,y+.3*s+h,z+Math.sin(a)*r+.08*s,pick([0x4f8a4a,0x6aa356,0x3f7345]),Object.assign({ns:1},o))}};
pot(10.6,-7.9,F0,1.2,IN);pot(15.2,-15.9,F1,1.3,IN);pot(10.55,-16.4,F1,.9,IN);
deco(10.16,F1+1.3,-13.2,10.19,F1+2.1,-12,0x4d6e63,IN);deco(10.18,F1+1.36,-13.14,10.21,F1+2.04,-12.06,0xbcd3d6,IN);deco(10.2,F1+1.36,-12.9,10.22,F1+1.65,-12.4,0x5f8f6b,IN);

/* the flat: whoever lives here lives with a piano */
lamp(3,F1+2.6,-9.5,0xffcf8f,1,6);lamp(8.6,F1+1.6,-13.1,0xffc87e,1,4.5);lamp(5.5,F1+2.7,-15.2,0xffdca8,.8,5.5);lamp(1.2,F1+1.1,-14,0xffb870,.6,3.5);
hang(5.2,-10.2,F2-.27,0xe59a5a,.8);hang(5.5,-15,F2-.27,0xf6dfae,.35);
B(9.25,F1,-12.6,9.9,F1+1.28,-11,0x4a2c20,IN);B(8.95,F1+.68,-12.55,9.25,F1+.8,-11.05,0x4a2c20,{in:1,nocam:1});deco(8.97,F1+.8,-12.5,9.22,F1+.83,-11.1,0xf6f0e2,IN);
for(let i=0;i<13;i++)if(![2,6,9].includes(i))deco(9.08,F1+.83,-12.45+i*.104,9.22,F1+.86,-12.4+i*.104,0x1d1a1a,{in:1,ns:1});
deco(9.17,F1+.95,-12.05,9.24,F1+1.22,-11.55,0xf8f3e6,IN);deco(9.35,F1+1.28,-12.5,9.6,F1+1.5,-12.3,0x8d5a3a,IN);deco(9.35,F1+1.28,-11.5,9.7,F1+1.36,-11.1,0xe9e0c8,IN);
deco(9.4,F1+1.28,-13.3,9.5,F1+1.6,-13.2,0x4a4038,IN);deco(9.3,F1,-13.4,9.62,F1+1.3,-13.1,0x7d5a3c,IN);deco(9.3,F1+1.5,-13.42,9.62,F1+1.8,-13.1,0xffdf9f,{in:1,lit:1});
B(8.35,F1,-12.05,8.7,F1+.48,-11.55,0x7a3f3f,{in:1,nocam:1});
B(.35,F1,-16.7,2.35,F1+.42,-14.6,0x8d6a47,{in:1,nocam:1});deco(.4,F1+.42,-16.65,2.3,F1+.58,-14.65,0x5f7f95,IN);deco(.5,F1+.58,-16.6,1.25,F1+.7,-16.1,0xf6f0e2,IN);deco(1.4,F1+.58,-16.6,2.2,F1+.7,-16.1,0xf6f0e2,IN);
B(.35,F1,-14.4,.85,F1+.55,-13.9,0x7d5a3c,{in:1,nocam:1});deco(.5,F1+.55,-14.25,.7,F1+.85,-14.05,0xffcf8f,{in:1,lit:1});
B(3.3,F1,-16.72,7.2,F1+.92,-16.1,0xdac9a4,IN);deco(3.3,F1+.92,-16.72,7.2,F1+.97,-16.06,0x6d7d78,IN);deco(3.6,F1+.97,-16.6,3.95,F1+1.2,-16.3,0xc9503f,IN);deco(5,F1+.975,-16.55,5.7,F1+.99,-16.15,0x33383a,IN);deco(5.15,F1+.99,-16.45,5.45,F1+1.15,-16.2,0x3f6f93,IN);
deco(3.4,F1+1.6,-16.73,7,F1+1.64,-16.45,0x8d6a47,IN);for(let i=0;i<12;i++)deco(3.5+i*.29,F1+1.64,-16.65,3.65+i*.29,F1+1.78+(i%4)*.05,-16.5,GOODS[(i*3)%8],IN);
deco(3.2,F1,-11.7,7.2,F1+.012,-8.7,0x9c4b45,IN);deco(3.4,F1+.012,-11.5,7,F1+.018,-8.9,0xd9a75e,IN);deco(3.6,F1+.018,-11.3,6.8,F1+.024,-9.1,0x9c4b45,IN);
const table=(x,z,y,w,d,c,o=IN)=>{deco(x-w/2,y+.7,z-d/2,x+w/2,y+.76,z+d/2,c,o);deco(x-.05,y,z-.05,x+.05,y+.7,z+.05,0x4a4038,o);deco(x-w*.3,y,z-d*.3,x+w*.3,y+.04,z+d*.3,0x4a4038,o);B(x-w/2,y,z-d/2,x+w/2,y+.76,z+d/2,0,{hide:1,nocam:1})};
const chair=(x,z,y,f,c,o=IN)=>{ // f: the way you face when you sit: 0 +x, 1 +z, 2 -x, 3 -z
 B(x-.21,y+.4,z-.21,x+.21,y+.46,z+.21,c,Object.assign({nocam:1},o));for(const i of[-.17,.17])for(const j of[-.17,.17])deco(x+i-.02,y,z+j-.02,x+i+.02,y+.4,z+j+.02,c,o);
 const b=[[-.21,-.21,-.16,.21],[-.21,-.21,.21,-.16],[.16,-.21,.21,.21],[-.21,.16,.21,.21]][f];deco(x+b[0],y+.46,z+b[1],x+b[2],y+.95,z+b[3],c,o)};
const seat=(id,x,z,y,f,h=.46)=>SEATS.push({id,x,z,y,h,f:f*Math.PI/2});
table(5.2,-10.2,F1,1.3,.9,0xb98b5e);chair(4.25,-10.2,F1,0,0x7d5a3c);chair(6.15,-10.2,F1,2,0x7d5a3c);seat('flat1',4.25,-10.2,F1,0);
deco(5,F1+.76,-10.3,5.12,F1+.86,-10.18,0xf6f0e2,IN);deco(5.35,F1+.76,-10.15,5.47,F1+.86,-10.03,0xf6f0e2,IN);
B(1,F1,-8.4,1.9,F1+.45,-7.5,0x4f7f77,{in:1,nocam:1});deco(1,F1+.45,-8.4,1.15,F1+1,-7.5,0x4f7f77,IN);deco(1.15,F1+.45,-8.4,1.9,F1+.65,-8.25,0x4f7f77,IN);deco(1.15,F1+.45,-7.65,1.9,F1+.65,-7.5,0x4f7f77,IN);seat('armchair',1.5,-7.95,F1,0,.47);
shelf(.28,.62,-12.2,-10.95,F1,4,.42,0x7d5a3c,{books:1,cols:[0xf1e6cb,0xe3d2ab,0xc9b489,0xb5633f,0x4f7f77]});
[[8.2,1.4,.5,.6,0x3f6f93],[8.85,1.5,.4,.45,0xd98b4a],[7.6,1.55,.4,.5,0x7fae5a]].forEach(([x,y,w,h,c])=>{deco(x,F1+y,-16.74,x+w,F1+y+h,-16.7,0x4a4038,IN);deco(x+.05,F1+y+.05,-16.71,x+w-.05,F1+y+h-.05,-16.69,c,IN);deco(x+.05,F1+y+.05,-16.7,x+w-.05,F1+y+h*.45,-16.68,0xf1e0bd,IN)});
for(let i=0;i<5;i++)deco(8.9+(i%2)*.05,F1+i*.05,-14.4,9.35+(i%2)*.05,F1+.05+i*.05,-14.1,[0xf1e6cb,0xe3d2ab][i%2],IN);
pot(9.4,-7.7,F1,1.1,IN);pot(3.45,-7.7,F1,.8,IN);

/* the roof garden */
const bed=(x0,x1,z0,z1)=>{B(x0,F2,z0,x1,F2+.38,z1,0x8d6a47,{nocam:1});deco(x0+.06,F2+.38,z0+.06,x1-.06,F2+.4,z1-.06,0x4f3b2c)};
bed(1,5,-16.3,-15.2);bed(1,1.9,-14,-10);
for(let i=0;i<9;i++){const x=1.3+i*.43,h=rr(.6,1);deco(x-.012,F2+.38,-15.8,x+.012,F2+.5+h,-15.77,0x8d6a47);for(let k=0;k<4;k++){const y=F2+.45+k*h*.24;deco(x-.14+rr(-.04,.04),y,-15.92,x+.14,y+.16,-15.62,pick([0x5b9a4c,0x4a8443,0x6fae58]),{ns:1});if(k&&rnd()<.75)deco(x+rr(-.14,.06),y+.02,-15.6,x+rr(.08,.13),y+.11,-15.52,0xd8432f,{ns:1})}}
for(let i=0;i<8;i++){const z=-13.7+i*.47;for(let k=0;k<3;k++)deco(1.2+k*.2,F2+.38,z-.1,1.32+k*.2,F2+.5+rr(.05,.25),z+.1,pick([0x9cc46a,0x6fae58,0xb7d07c]),{ns:1})}
for(const x of[6.2,11.4])deco(x-.04,F2,-12.04,x+.04,F2+2.1,-11.96,0xe7d3b4);deco(6.2,F2+2,-12.01,11.4,F2+2.02,-11.99,0xf6f0e2);
[[6.5,.7,.9,0xf6f0e2],[7.4,.5,.6,0xc9503f],[8.05,.9,1.05,0x9cc3c9],[9.1,.45,.7,0xe8b84a],[9.7,.45,.7,0xe8b84a],[10.3,.8,.95,0xf6f0e2]].forEach(([x,w,h,c])=>deco(x,F2+2-h,-12.02,x+w,F2+2,-11.98,c,{cloth:1}));
B(6.4,F2,-16.6,8,F2+1.3,-15.7,0xe7d3b4,{nocam:1});deco(6.3,F2+1.3,-16.7,8.1,F2+1.4,-15.55,0x3f7a6a);for(let i=0;i<4;i++)deco(6.55+i*.36,F2+.75,-15.7,6.75+i*.36,F2+.97,-15.66,0x3b3029); // pigeon loft
const bench=(x,z,y,f,c=0xa9714a,o={},id)=>{const X=f%2===1;if(X){B(x-.8,y+.4,z-.22,x+.8,y+.46,z+.22,c,Object.assign({nocam:1},o));for(const s of[-.65,.6])deco(x+s,y,z-.18,x+s+.06,y+.4,z+.18,0x3f4d52,o);const s=f===1?-1:1;deco(x-.8,y+.6,z+s*.22,x+.8,y+.9,z+s*.27,c,o);deco(x-.68,y+.46,z+s*.2,x-.62,y+.6,z+s*.26,0x3f4d52,o);deco(x+.62,y+.46,z+s*.2,x+.68,y+.6,z+s*.26,0x3f4d52,o)}
 else{B(x-.22,y+.4,z-.8,x+.22,y+.46,z+.8,c,Object.assign({nocam:1},o));for(const s of[-.65,.6])deco(x-.18,y,z+s,x+.18,y+.4,z+s+.06,0x3f4d52,o);const s=f===0?-1:1;deco(x+s*.22,y+.6,z-.8,x+s*.27,y+.9,z+.8,c,o)}
 const d=X?[[-.4,0],[.4,0]]:[[0,-.4],[0,.4]];d.forEach(([i,j],k)=>seat(id+(k?'b':'a'),x+i,z+j,y,f))};
bench(8,-8.3,F2,1,0x3f7a6a,{},'roof');pot(11.8,-7.8,F2,1.3);pot(12.6,-7.75,F2,1);pot(3.4,-7.8,F2,1.1);pot(13.6,-13.4,F2,1.1);
for(let i=0;i<15;i++){const u=i/14,x=.6+u*13.2,y=F2+2.35-.5*Math.sin(u*Math.PI*1),z=-8.2-u*1.2;deco(x-.045,y,z-.045,x+.045,y+.1,z+.045,0xf5dfa6,{glow:0xffd27a,gk:2.6,ns:1});deco(x-.47,y+.1,z-.006,x+.47,y+.11,z+.006,0x3f4d52,{ns:1})}
deco(.55,F2,-8.25,.65,F2+2.5,-8.15,0x3f4d52);deco(13.75,F2,-9.45,13.85,F2+2.5,-9.35,0x3f4d52);
LAMPS.push({x:7,y:F2+2,z:-8.8,c:0xffc873,p:1,r:7},{x:2,y:F2+2,z:-8.6,c:0xffc873,p:.7,r:5},{x:12,y:F2+2,z:-9.2,c:0xffc873,p:.7,r:5});

/* ================= the bridge ================= */
const iron=0x3b7567;
B(12.4,F1-.3,-7,14.8,F1-.06,7,iron,{cell:2});B(12.4,F1-.06,-7,14.8,F1,7,0xb58d63,{cell:1.4});for(let i=0;i<34;i++)deco(12.5,F1,-6.8+i*.4,14.7,F1+.006,-6.77+i*.4,0x8d6a47,{ns:1});
for(const s of[12.46,14.74]){rail('z',-7,7,s,F1,iron);for(let i=0;i<=4;i++){const z=-6.9+i*3.45;deco(s-.06,F1-.3,z-.06,s+.06,F1+1.15,z+.06,iron)}
 for(let i=0;i<14;i++){const u=(i+.5)/14*2-1,h=.95*u*u;deco(s-.05,F1-.34-h,u*7-.5,s+.05,F1-.24-h,u*7+.5,iron)}
 for(const z of[-4.6,-1.2,2.2]){const o=s<13?-.3:.08;deco(s+o,F1+.62,z,s+o+.22,F1+.82,z+2.2,0x8d6a47);for(let i=0;i<12;i++)deco(s+o+.02+rr(0,.05),F1+.8,z+.05+i*.18,s+o+.2,F1+.9+rr(0,.16),z+.17+i*.18,i%3===0?pick([0xe0607a,0xf0c04a,0xf6f0e2]):pick([0x5b9a4c,0x4a8443]),{ns:1})}}
for(const z of[-6.9,0,6.9])for(const s of[12.46,14.74]){deco(s-.03,F1+1.1,z-.03,s+.03,F1+2.2,z+.03,iron);deco(s-.1,F1+2.2,z-.1,s+.1,F1+2.42,z+.1,0xf5dfa6,{glow:0xffd27a,gk:2.4})}
LAMPS.push({x:13.6,y:F1+2.2,z:-6,c:0xffc873,p:.8,r:5},{x:13.6,y:F1+2.2,z:0,c:0xffc873,p:.9,r:5.5},{x:13.6,y:F1+2.2,z:6,c:0xffc873,p:.8,r:5});

/* ================= building B: the workshop, the café ================= */
const Bout={c:0xe2bd74},wsFront={c:0x35507a},wsIn={c:0xd5dcd6,in:1,dado:0x7d95a3},hallB={c:0xefe4cf,in:1,dado:0xc98a6b},cafeIn={c:0xeed9b0,in:1,dado:0x3f6b66};
B(4,-.5,7.3,20,F0,17,0x9a7b5c);
slab([[4.25,16.75,7.25,16.75]],F0-.02,F0+.005,0x8f8d86,IN);slab([[17,19.75,7.25,16.75]],F0-.02,F0+.005,0xc7a58a,IN);
wall('x',4,16.9,7,7.25,F0,F1,[{a:4.8,b:8.4,lo:.7,hi:2.7,win:1},{a:9.2,b:10.7,hi:2.45,door:0xe39a3f,name:'the workshop',swing:1,glass:1},{a:11.4,b:15.8,lo:.7,hi:2.7,win:1}],wsFront,wsIn);
wall('x',16.9,20,7,7.25,F0,F1,[{a:17.6,b:19.1,hi:2.45,door:0x3f6b66,name:'the café stairs',swing:1}],Bout,hallB);
wall('x',4,16.9,16.75,17,F0,F1,[],wsIn,Bout);wall('x',16.9,20,16.75,17,F0,F1,[],hallB,Bout);
wall('z',7.25,16.75,4,4.25,F0,F1,[],Bout,wsIn);wall('z',7.25,16.75,19.75,20,F0,F1,[],hallB,Bout);wall('z',7.25,16.75,16.75,17,F0,F1,[],wsIn,hallB);
stair(17,19.75,9.6,1,F0,0xb98b5e,0xe3d6bd);
const L1B=[[4.25,16.87,7.25,16.75],[17,19.75,7.25,9.6],[17,19.75,15.2,16.75]];
slab(L1B,F1-.27,F1-.13,0xeee6d6,IN);slab(L1B,F1-.13,F1,0x96613e,IN);for(let i=1;i<21;i++)deco(4.25+i*.6,F1,7.25,4.275+i*.6,F1+.004,16.75,0x7a4b2e,{in:1,ns:1});
wall('x',4,20,7,7.25,F1,F2,[{a:4.9,b:8,lo:.6,hi:2.6,win:1},{a:8.9,b:12,lo:.6,hi:2.6,win:1},{a:12.9,b:14.3,hi:2.4,door:0x3f7a6a,name:'the café',swing:1,glass:1},{a:15.4,b:19.1,lo:.6,hi:2.6,win:1}],Bout,cafeIn);
wall('x',4,20,16.75,17,F1,F2,[],cafeIn,Bout);wall('z',7.25,16.75,4,4.25,F1,F2,[],Bout,cafeIn);wall('z',7.25,16.75,19.75,20,F1,F2,[],cafeIn,Bout);
slab([[4.25,19.75,7.25,16.75]],F2-.27,F2-.13,0xeee6d6,IN);B(4,F2-.13,7,20,F2,17,0xa8937a,{cell:3});
B(4,F2,7,20,F2+.8,7.25,0xe2bd74,{cell:3});B(4,F2,7.25,4.25,F2+.8,17,0xe2bd74,{cell:3});B(19.75,F2,7.25,20,F2+.8,17,0xe2bd74,{cell:3});deco(3.95,F2+.8,6.95,20.05,F2+.88,7.3,0xf3e6cd,{cell:3});
deco(3.94,F1-.12,6.9,20.06,F1+.1,7.02,0xf3e6cd,{cell:3});deco(3.94,F2-.15,6.88,20.06,F2+.05,7.02,0xf3e6cd,{cell:3});
B(6,F2,11,9,F2+1.1,14,0x9fb4b0,{cell:3});for(let i=0;i<14;i++)deco(10+i*.6,F2,9+rr(0,3),10.4+i*.6,F2+rr(.4,1.1),9.6+rr(0,3),pick([0x5b9a4c,0x4a8443,0x6fae58]));
rail('z',9.6,15.2,16.94,F1,0x3f6b66,IN);rail('x',17,19.75,9.56,F1,0x3f6b66,IN);
const slopeB=()=>{for(let i=0;i<20;i+=2){const a=9.6+(i+.5)*RUN,t=F0+ST*(i+1);deco(19.62,t+.86,a-RUN,19.7,t+.95,a+RUN,0x3f6b66,IN)}};slopeB();
sign('MENDING',9.95+signW('MENDING',.09)/2,F1-.62,7,.09,0xf7e7b9,-1);sign('CAFE',18.35+signW('CAFE',.09)/2,F1-.62,7,.09,0x8c3b35,-1);
deco(9,F1+3.05,6.86,18,F1+3.38,6.98,0x3f6b66);sign('OVER THE ROAD',13.5+signW('OVER THE ROAD',.045)/2,F1+3.1,6.86,.045,0xf7e7b9,-1);

/* the workshop */
lamp(6.8,F0+2.4,13,0xffdca0,1.1,6);lamp(10,F0+2.8,10,0xfff0d0,.8,7);lamp(14.5,F0+2.6,12.5,0xffdca0,.9,6);
hang(6.8,13.2,F1-.27,0x5d8f86,.9);hang(14.3,12.5,F1-.27,0x5d8f86,.7);hang(10,10,F1-.27,0xfff0cf,.2);
B(5,F0,12.7,8.6,F0+.9,13.5,0x8d6a47,IN);deco(4.95,F0+.9,12.65,8.65,F0+.96,13.55,0xc79a5e,IN);
[[5.2,.4,.28,.3,0xb5633f],[5.9,.3,.2,.34,0x3f6f93],[7.7,.55,.32,.3,0x4a2c20]].forEach(([x,w,h,d,c])=>{deco(x,F0+.96,12.85,x+w,F0+.96+h,12.85+d,c,IN);deco(x+w*.55,F0+1+h*.2,12.83,x+w*.9,F0+.96+h*.7,12.86,0xf1e6cb,IN)});
for(let i=0;i<7;i++)deco(6.5+i*.13,F0+.96,13+(i%3)*.1,6.56+i*.13,F0+1,13.06+(i%3)*.1,pick([0xd9a441,0xc0c4c4,0x8a5836]),IN);
for(let i=0;i<9;i++){const x=5+(i%5)*.95+((i/5|0)%2)*.4,y=F0+1.55+(i/5|0)*.72,s=rr(.34,.56);deco(x,y,16.66,x+s,y+s,16.75,pick([0x7d5a3c,0xb5633f,0x3f4d52,0xc79a5e]),IN);deco(x+.04,y+.04,16.64,x+s-.04,y+s-.04,16.67,0xf6f0e2,IN);const u=x+s/2,v=y+s/2,a=[[0,1],[1,0],[0,-1],[-1,0]][i%4],b=[[0,1],[1,0],[0,-1],[-1,0]][(i*3+1)%4],L=s*.33;deco(Math.min(u,u+a[0]*L)-.012,Math.min(v,v+a[1]*L)-.012,16.62,Math.max(u,u+a[0]*L)+.012,Math.max(v,v+a[1]*L)+.012,16.645,0x2a2a2a,IN);deco(Math.min(u,u+b[0]*L*.6)-.018,Math.min(v,v+b[1]*L*.6)-.018,16.62,Math.max(u,u+b[0]*L*.6)+.018,Math.max(v,v+b[1]*L*.6)+.018,16.645,0x2a2a2a,IN)}
shelf(11,16.2,16.2,16.72,F0,4,.55,0x6d5138,{cols:[0x7d5a3c,0x3f4d52,0xc0c4c4,0xb5633f,0x3f6f93,0xe8b84a],full:.8});
B(12.6,F0,11.8,15.6,F0+.86,13,0x6d5138,IN);deco(12.55,F0+.86,11.75,15.65,F0+.92,13.05,0xa97b4c,IN);bike(14,11.85,F0+.92,0x4f8f6b,IN);
B(4.35,F0,8,5.1,F0+1.6,9.6,0x6d5138,{in:1,nocam:1});for(let r=0;r<3;r++)for(let i=0;i<5;i++)deco(5.08,F0+.12+r*.5,8.06+i*.3,5.13,F0+.52+r*.5,8.32+i*.3,0x8d6a47,IN);
chair(6.8,14.2,F0,3,0x7d5a3c);chair(9.2,14.4,F0,2,0x4f7f77);seat('mend',9.2,14.4,F0,2);
deco(11.5,F0+.7,7.5,15.7,F0+.74,7.9,0x8d6a47,IN);[[11.8,.35,.4,0xc9503f],[12.6,.5,.35,0xe8b84a],[13.5,.3,.5,0x3f6f93],[14.4,.6,.3,0x7d5a3c]].forEach(([x,w,h,c])=>{deco(x,F0+.74,7.55,x+w,F0+.74+h,7.8,c,IN);deco(x+.05,F0+.8,7.53,x+w*.5,F0+.68+h,7.56,0xf1e6cb,IN)});

deco(9.2,F0,8.9,12.6,F0+.012,11.2,0x6f7f6a,IN);deco(9.4,F0+.012,9.1,12.4,F0+.018,11,0x9aa88c,IN);
for(const[x,z,h,c]of[[4.6,10.4,.5,0xb5633f],[4.6,11.1,.36,0x4f7f77],[4.7,11.8,.62,0x7d5a3c]]){B(x-.3,F0,z-.28,x+.3,F0+h,z+.28,c,{in:1,nocam:1});deco(x+.28,F0+.1,z-.2,x+.32,F0+h-.1,z+.05,0xf1e6cb,IN)}
for(let i=0;i<3;i++)for(let k=0;k<14;k++){const a=k/14*Math.PI*2;deco(16.68,F0+2.2+Math.sin(a)*.3,9+i*.8+Math.cos(a)*.3-.035,16.74,F0+2.27+Math.sin(a)*.3,9+i*.8+Math.cos(a)*.3+.035,0x35353a,{in:1,ns:1})}
for(let i=0;i<4;i++){const z=12.4+i*.45;deco(16.62,F0+1.5,z,16.75,F0+1.56,z+.05,0x8d6a47,IN);deco(16.6,F0+1-.12*(i%2),z,16.64,F0+1.5,z+.04,[0xc9503f,0x3f6f93,0xe8b84a,0x4f8f6b][i],IN)}

/* the café */
lamp(6.4,F1+2.3,9.4,0xffc87e,.95,5);lamp(10.4,F1+2.3,9.4,0xffc87e,.95,5);lamp(7.5,F1+2.5,15.4,0xffd9a0,1.2,6);lamp(14.6,F1+2.4,13,0xffc87e,.9,6);lamp(18,F1+2.4,8.4,0xffc87e,.7,4.5);lamp(18.4,F0+2.7,8.4,0xffe2b8,.8,5);lamp(18.4,F1+2.3,14,0xffe2b8,.6,5);
[[6.4,9.4],[10.4,9.4],[14.6,13],[7.5,14.6]].forEach(([x,z])=>hang(x,z,F2-.27,0xffd78c,.95));
B(5,F1,14.4,10.2,F1+1.02,15,0x3f6b66,IN);deco(4.95,F1+1.02,14.3,10.25,F1+1.09,15.1,0xe7d6b4,IN);
deco(5.3,F1+1.09,14.45,6.2,F1+1.55,14.95,0xb9c4c0,IN);deco(5.45,F1+1.25,14.42,5.6,F1+1.4,14.46,0x2a2a2a,IN);deco(5.85,F1+1.25,14.42,6,F1+1.4,14.46,0x2a2a2a,IN); // coffee machine
deco(8.6,F1+1.09,14.5,9.5,F1+1.13,14.9,0xf6f0e2,IN);for(let i=0;i<5;i++)deco(8.68+i*.16,F1+1.13,14.6,8.79+i*.16,F1+1.23,14.8,[0xc98a4b,0xa9577a][i%2],IN);
for(let i=0;i<5;i++)deco(6.6+i*.14,F1+1.09,14.6,6.69+i*.14,F1+1.19,14.7,0xf6f0e2,IN);
shelf(5,10.2,16.4,16.72,F1+1,3,.42,0x7d5a3c,{cols:[0xf6f0e2,0x9cc3c9,0xe8b84a,0xc9503f]});B(5,F1,16.35,10.2,F1+.95,16.72,0x3f6b66,IN);
shelf(11.8,16.6,16.38,16.72,F1,6,.42,0x7d5a3c,{books:1});shelf(4.27,4.6,11.2,13.6,F1,5,.42,0x7d5a3c,{books:1});
[[6.4,9.4,'c1'],[10.4,9.4,'c2'],[14.6,13,'c3'],[8.4,12,'c4']].forEach(([x,z,n],i)=>{table(x,z,F1,.95,.95,[0xb98b5e,0xa9714a][i%2]);chair(x-.85,z,F1,0,0x7a3f3f);chair(x+.85,z,F1,2,0x7a3f3f);seat(n+'a',x-.85,z,F1,0);seat(n+'b',x+.85,z,F1,2);deco(x-.12,F1+.76,z+.1,x-.02,F1+.85,z+.2,0xf6f0e2,IN);deco(x+.05,F1+.76,z-.12,x+.16,F1+.9,z-.02,pick([0xe0607a,0xf0c04a]),IN)});
B(15.4,F1,7.27,19,F1+.45,7.85,0x7d5a3c,{in:1,nocam:1});deco(15.45,F1+.45,7.3,18.95,F1+.53,7.83,0xc9603f,IN);deco(17.4,F1+.53,7.35,18.1,F1+.6,7.8,0x9cc3c9,IN);seat('win1',16,7.62,F1,1,.53);
pot(12.3,7.8,F1,1.1,IN);pot(19.2,16.3,F1,1.2,IN);pot(4.75,16.3,F1,1.1,IN);
[[11.2,1.5,.55,.7,0x5f8fa3,0xe7cf9a],[12.6,2.75-1,0,0,0,0]].slice(0,1).forEach(([x,y,w,h,c,d])=>{deco(x-.2,F1+y,16.7,x+w-.2,F1+y+h,16.74,0x4a4038,IN);deco(x-.15,F1+y+.05,16.68,x+w-.25,F1+y+h-.05,16.71,c,IN);deco(x-.15,F1+y+.05,16.67,x+w-.25,F1+y+h*.4,16.7,d,IN)});
[[10.4,.7,.55,0xd98b4a],[12,.5,.65,0x5f8f6b],[13.4,.75,.5,0x3f6f93]].forEach(([z,w,h,c])=>{deco(19.71,F1+1.4,z,19.74,F1+1.4+h,z+w,0x4a4038,IN);deco(19.69,F1+1.45,z+.05,19.72,F1+1.35+h,z+w-.05,c,IN);deco(19.68,F1+1.45,z+.05,19.71,F1+1.4+h*.45,z+w-.05,0xf1e0bd,IN)});

/* ================= what stands around it: seen, not entered, so none of it has a door ================= */
const NIGHTW=[0xffc46b,0xffd58c,0xffb45a,0xe8d9a8];
function tower(x0,x1,z0,z1,h,c,sides,o={}){B(x0,o.base??-.5,z0,x1,h,z1,c,{cell:3,tower:1});deco(x0-.08,h,z0-.08,x1+.08,h+.25,z1+.08,o.cap||0xe9dcc3,{cell:4});
 const y0=o.from||4.4,fh=3.1,ww=1.15,wh=1.6;
 for(const s of sides){const along=s==='n'||s==='s'?[x0,x1]:[z0,z1],n=Math.max(1,Math.floor((along[1]-along[0]-1)/2.5)),gap=(along[1]-along[0])/n;
  for(let i=0;i<n;i++)for(let y=y0;y+wh<h-.5;y+=fh){const u=along[0]+gap*(i+.5),lit=rnd()<.55,g={glow:lit?pick(NIGHTW):0x20262e,gk:lit?rr(.55,1.1):.3,ns:1},t=.05,P=(a,b,p,q,c,o2)=>s==='s'?deco(a,p,z1,b,q,z1+o2.t,c,o2):s==='n'?deco(a,p,z0-o2.t,b,q,z0,c,o2):s==='e'?deco(x1,p,a,x1+o2.t,q,b,c,o2):deco(x0-o2.t,p,a,x0,q,b,c,o2);
   P(u-ww/2-.1,u+ww/2+.1,y-.1,y+wh+.1,o.trim||0xe9dcc3,{t:.05,ns:1});P(u-ww/2,u+ww/2,y,y+wh,pick([0x7f9aa6,0x8ba6ae,0x718c99]),Object.assign({},g,{t:.07}));P(u-.03,u+.03,y,y+wh,o.trim||0xe9dcc3,{t:.09,ns:1});P(u-ww/2-.15,u+ww/2+.15,y-.2,y-.1,o.trim||0xe9dcc3,{t:.18,ns:1});
   if(rnd()<.3){P(u-ww/2,u+ww/2,y-.1,y+.08,0xa9603f,{t:.32,ns:1});for(let k=0;k<4;k++)P(u-.5+k*.27,u-.3+k*.27,y+.08,y+.2+rnd()*.15,pick([0x5b9a4c,0x6fae58,0xe0607a]),{t:.3,ns:1})}}}}
{const n=BOX.length;tower(16,28,-22,-7,15.2,0x9db0ad,['s'],{trim:0xf0e6d2});BOX.length=n} // The Palms stands here now (palms.js); drawn and dropped so that everything after it stays where it was
{const n=BOX.length;tower(20,28,7,20,12.4,0xb98a94,['n'],{});BOX.length=n} // now the doughnut shop (west.js), like the hall below
tower(-12,4,7,20,16.4,0xc7a486,['n'],{trim:0xf4ead7});{const n=BOX.length;tower(-28,-12,7,20,11.2,0x8b9bb0,['n'],{});BOX.length=n}
tower(-28,-12,-30,-19,12.8,0xcdb08c,['s'],{});tower(-12,0,-30,-19,9.8,0xb7776a,['s'],{from:4.6});tower(0,16,-30,-17,12.6,0x9aa88c,['s'],{from:10.1});
// the two ends: the street goes on under a building
for(const s of[-1,1]){const a=28*s,b=s<0?-46:40;B(a,5.1,-22,b,s<0?17:14.2,22,s<0?0xd9b99a:0x8fa0b2,{cell:3});B(a,-.5,-22,b,5.1,-7,s<0?0xb3957a:0x74859a,{cell:3});B(a,-.5,7,b,5.1,22,s<0?0xb3957a:0x74859a,{cell:3});
 for(const[q,t]of s<0?[[a,1]]:[[a,-1],[b,1]]){for(const z of[-7,7])deco(q-.2*t,F0,z-.35,q+.12*t,5.1,z+.35,0xefe3cc,{cell:3});deco(q-.2*t,4.75,-7,q+.12*t,5.2,7,0xefe3cc,{cell:3});
  for(let i=0;i<5;i++)for(let y=6.6;y+1.6<(s<0?16.5:13.7);y+=3.1){const z=-10+i*5-.6,lit=rnd()<.6;deco(q,y-.1,z-.1,q+t*.05,y+1.7,z+1.3,0xefe3cc,{ns:1});deco(q,y,z,q+t*.07,y+1.6,z+1.2,0x7f9aa6,{glow:lit?pick(NIGHTW):0x20262e,gk:lit?.8:.3,ns:1});deco(q,y,z+.57,q+t*.09,y+1.6,z+.63,0xefe3cc,{ns:1})}}
 if(s<0){deco(a+3*s,0,-7,46*s,5.1,-6.96,0x2b2d35);deco(a+3*s,0,6.96,46*s,5.1,7,0x2b2d35);deco(a+3*s,5.02,-7,46*s,5.1,7,0x23252c);B(45*s,-.5,-7,46*s,5.1,7,0x191b21,{glow:0x15171c,gk:1});LAMPS.push({x:-31,y:4.6,z:0,c:0xffb45a,p:.7,r:7})}
 else for(const x of[31,37]){for(const z of[-5.4,5.4]){deco(x-.12,4.55,z-.12,x+.12,4.9,z+.12,0xf5dfa6,{glow:0xffd27a,gk:2.6});LAMPS.push({x,y:4.4,z,c:0xffb45a,p:.9,r:6.5})}}}
LAMPS.push({x:5,y:1.6,z:-6.1,c:0xffd08a,p:.8,r:4.6},{x:7.5,y:1.5,z:6.2,c:0xffd9a0,p:.6,r:4},{x:13.5,y:1.5,z:6.2,c:0xffd9a0,p:.6,r:4}); // what the shop windows let out
// a wall painting on the long south side, and roofs far away
const MUR=[0xe39a3f,0xd9654a,0x3f7a8c,0xf1dfb4,0x2f5d63];
deco(-10.5,F0+.35,6.93,2.5,F0+3.1,7.01,MUR[3]);for(let i=0;i<7;i++){const x=-10.3+i*1.8,h=1+Math.sin(i*1.7)*.5+.6;deco(x,F0+.45,6.9,x+1.7,F0+.45+h,6.95,MUR[[2,4,2,4,2,2,4][i]]);if(i%2)deco(x+.4,F0+.6,6.87,x+.75,F0+1,6.92,MUR[3])}
deco(-3.6,F0+1.9,6.9,-2.4,F0+3,6.95,MUR[0]);deco(-3.8,F0+2.1,6.905,-2.2,F0+2.8,6.945,MUR[0]);for(let i=0;i<5;i++)deco(-9.5+i*2.1,F0+2.4+(i%2)*.25,6.88,-9.2+i*2.1,F0+2.46+(i%2)*.25,6.93,MUR[1]);
/* ================= the little park ================= */
B(-28,-.6,-19,0,F0-.01,-7.3,0x7da659,{cell:1.7,ground:1});B(-28,F0,-19.1,0,F0+2.6,-18.85,0xb5846a,{cell:2.4});deco(-28,F0+2.6,-19.15,0,F0+2.72,-18.8,0xe3d2b4,{cell:3});
const path=(x0,x1,z0,z1)=>deco(x0,F0-.01,z0,x1,F0+.012,z1,0xd9c6a0,{cell:1.7,ground:1});path(-15.75,-13.75,-14.2,-7.3);path(-13.75,-2,-13.2,-11.4);path(-4,-2,-11.4,-7.3);path(-25,-15.75,-9.9,-8.3);
const hedge=(x0,x1,z0,z1,h=.75)=>{B(x0,F0,z0,x1,F0+h,z1,0x4f8447,{nocam:1,cell:1});const X=x1-x0>z1-z0,n=(X?x1-x0:z1-z0)/.35|0;for(let i=0;i<n;i++){const u=(X?x0:z0)+i*.35,k=rr(-.03,.1);X?deco(u,F0+h-.12,z0-k*.5,u+.38,F0+h+k,z1+k*.5,pick([0x5b9450,0x4a7c42,0x68a35a]),{ns:1}):deco(x0-k*.5,F0+h-.12,u,x1+k*.5,F0+h+k,u+.38,pick([0x5b9450,0x4a7c42,0x68a35a]),{ns:1})}};
hedge(-27.8,-15.9,-7.75,-7.35);hedge(-13.6,-4.2,-7.75,-7.35);hedge(-1.8,-.2,-7.75,-7.35);
function tree(x,z,s,y=F0-.01,up=0){B(x-.17*s,y,z-.17*s,x+.17*s,y+2.5*s+up,z+.17*s,0x7b5a40);y+=up;const g=pick([[0x6fa04e,0x5c8d45,0x82b05a],[0x7fae55,0x6b9a4b,0x93bd66],[0x588a4a,0x4b7a42,0x6a9b55]]);
 for(let i=0;i<9;i++){const a=i*2.4,r=i?rr(.55,1.15)*s:0,cy=y+(i?rr(2.3,3.7):3.4)*s,w=(i?rr(.55,.9):1.25)*s;deco(x+Math.cos(a)*r-w,cy-w*.75,z+Math.sin(a)*r-w,x+Math.cos(a)*r+w,cy+w*.75,z+Math.sin(a)*r+w,g[i%3],{leaf:1})}}
tree(-23.5,-16.3,1.25,F0,.6);tree(-10.6,-15.8,1.4,F0,.5);tree(-4.4,-16,1,F0,.8);tree(-9.6,-9.4,1.05,F0,1);tree(-26,-11,1,F0,1);
for(const x of[-20,-11.5,18.9]){B(x-.4,F0-.05,-4.95,x+.4,F0+.03,-4.4,0x6b5138,{ground:1});tree(x,-4.68,.78,F0,1.5)}
for(const x of[-23,-10,3,24.6])tree(x,4.7,.78,F0,1.5);
// the pond
B(-22.6,F0-.01,-15.4,-17.4,F0+.28,-15.1,0xd2c5ad,{nocam:1});B(-22.6,F0-.01,-11.6,-17.4,F0+.28,-11.3,0xd2c5ad,{nocam:1});B(-22.6,F0-.01,-15.1,-22.3,F0+.28,-11.6,0xd2c5ad,{nocam:1});B(-17.7,F0-.01,-15.1,-17.4,F0+.28,-11.6,0xd2c5ad,{nocam:1});
deco(-22.3,F0,-15.1,-17.7,F0+.14,-11.6,0x5f9aa0,{water:1,cell:1});[[-21.4,-14.4],[-20.9,-12.3],[-18.6,-14.6],[-19,-14.2]].forEach(([x,z],i)=>{deco(x,F0+.14,z,x+.4,F0+.16,z+.36,0x5f9450,{ns:1});if(i%2)deco(x+.12,F0+.16,z+.1,x+.26,F0+.24,z+.24,0xf3d3da,{ns:1})});
bench(-10.4,-13.8,F0,1,0xa9714a,{},'park1');bench(-6.6,-13.8,F0,1,0xa9714a,{},'park2');bench(-16.4,-13.3,F0,2,0xa9714a,{},'pond');
for(let i=0;i<70;i++){const x=rr(-27,-1),z=rr(-18.6,-8);if((x>-23.4&&x<-13.2&&z<-10&&z>-16)||(z>-14.4&&z<-10.8&&x>-14)||(x>-4.4&&z>-13)||(z>-10.2&&x<-13.2))continue;const h=rr(.1,.24);deco(x,F0-.01,z,x+.05,F0+h,z+.05,0x4f8a4a,{ns:1});deco(x-.03,F0+h,z-.03,x+.08,F0+h+.08,z+.08,pick([0xf6f0e2,0xf0c04a,0xe0607a,0xb58ad0]),{ns:1})}
for(let i=0;i<46;i++){const z=rr(-16.8,-8),y=rr(0,1)*rr(0,1)*5.6;if(z>-13.3&&z<-9.7&&y>.6&&y<3)continue;deco(-.1,F0+y,z,0,F0+y+rr(.2,.5),z+rr(.25,.6),pick([0x4f8447,0x5b9450,0x3f7040]),{ns:1})} // ivy

/* ================= things on the pavement ================= */
function post(x,z,s){deco(x-.05,F0,z-.05,x+.05,F0+3.3,z+.05,0x34423f);B(x-.09,F0,z-.09,x+.09,F0+.6,z+.09,0x34423f,{nocam:1});deco(x-.05,F0+3.2,z,x+.05,F0+3.28,z+s*.6,0x34423f);deco(x-.13,F0+2.98,z+s*.48,x+.13,F0+3.2,z+s*.74,0xf5dfa6,{glow:0xffd27a,gk:2.8});LAMPS.push({x,y:F0+3,z:z+s*.8,c:0xffc06a,p:1.25,r:7.5})}
for(const x of[-24.5,-14.6,-4.9,17.9])post(x,-4.35,1);for(const x of[-17,-5.5,5.2,21.5])post(x,4.35,-1);post(-12.6,-10.6,-1);post(-22.8,-10.3,1);
// bus stop: number nine
deco(-20.6,F0,6.4,-20.52,F0+2.4,6.48,0x34423f);deco(-16.5,F0,6.4,-16.42,F0+2.4,6.48,0x34423f);deco(-20.7,F0+2.4,5.3,-16.3,F0+2.5,6.8,0x4c7f77);B(-20.5,F0+.4,6.2,-17.6,F0+.46,6.6,0xa9714a,{nocam:1});seat('stop',-19,6.4,F0,3);seat('stop2',-18.2,6.4,F0,3);deco(-20.5,F0,6.3,-20.4,F0+.4,6.5,0x34423f);deco(-17.8,F0,6.3,-17.7,F0+.4,6.5,0x34423f);
deco(-15.95,F0,4.5,-15.87,F0+2.6,4.58,0x34423f);deco(-16.2,F0+2.1,4.5,-15.6,F0+2.7,4.54,0xf6f0e2);deco(-16.2,F0+2.1,4.545,-15.6,F0+2.7,4.58,0xf6f0e2);sign('9',-15.81,F0+2.2,4.5,.085,0xc9503f,-1);sign('9',-15.99,F0+2.2,4.58,.085,0xc9503f,1);
B(16.6,F0,-4.9,17.05,F0+1.1,-4.5,0xc9503f,{nocam:1});deco(16.55,F0+1.1,-4.95,17.1,F0+1.2,-4.45,0xa83c30);deco(16.68,F0+.85,-4.95,16.97,F0+.9,-4.89,0x2a2a2a); // letter box
B(-1.2,F0,4.4,-.75,F0+.85,4.85,0x4c7f77,{nocam:1});B(10.3,F0,-6.95,10.85,F0+.55,-6.45,0xb5633f,{nocam:1});pot(10.57,-6.7,F0+.5,1.2);pot(15.3,-6.65,F0,1.6);pot(16.5,6.6,F0,1.7,{},0x35507a);pot(19.6,6.62,F0,1.6,{},0x35507a);
B(11.2,F0,6.2,11.8,F0+.95,6.45,0x35353a,{nocam:1});deco(11.26,F0+.3,6.18,11.74,F0+.88,6.2,0x4a4a50);for(let i=0;i<3;i++)deco(11.33,F0+.45+i*.13,6.17,11.33+[.34,.25,.3][i],F0+.48+i*.13,6.185,0xf1e6cb,{ns:1});
B(-26,F0,6.1,-24.4,F0+.7,6.9,0x8b5a48,{nocam:1});for(let i=0;i<9;i++)deco(-25.95+i*.17,F0+.68,6.2,-25.8+i*.17,F0+.95+rr(0,.3),6.8,pick([0x5b9450,0x68a35a,0xe0607a]),{ns:1});
bench(24,6.3,F0,3,0xa9714a,{},'east');

/* ================= rooms and places, by name ================= */
const ROOMS=[
 {fl:.15,top:3.4,id:'shop',say:'in the shop',x0:.12,x1:10,z0:-16.9,z1:-7.12,y0:-.3,y1:3.4},
 {fl:.15,top:99,id:'hall',say:'on the stairs',x0:10,x1:15.9,z0:-16.9,z1:-7.12,y0:-.3,y1:7},
 {fl:3.65,top:6.85,id:'flat',say:'at home in the flat',x0:.12,x1:10,z0:-16.9,z1:-7.12,y0:3.4,y1:7},
 {fl:7.15,top:99,id:'hall',say:'on the stairs',x0:14.28,x1:15.9,z0:-16.9,z1:-9.28,y0:6.9,y1:9.6},
 {fl:.15,top:3.4,id:'workshop',say:'in the workshop',x0:4.12,x1:16.87,z0:7.12,z1:16.9,y0:-.3,y1:3.4},
 {fl:.15,top:3.4,id:'stairsB',say:'on the café stairs',x0:16.87,x1:19.9,z0:7.12,z1:16.9,y0:-.3,y1:3.4},
 {fl:3.65,top:6.85,id:'cafe',say:'in the café',x0:4.12,x1:19.9,z0:7.12,z1:16.9,y0:3.4,y1:7}];
const OUT=[{id:'roof',say:'up on the roof',x0:-.2,x1:16.2,z0:-17.2,z1:-6.8,y0:6.6,y1:14},{id:'bridge',say:'on the bridge',x0:12.2,x1:15,z0:-7.2,z1:7.2,y0:3.2,y1:6},{id:'park',say:'in the park',x0:-28,x1:0,z0:-19,z1:-7.2,y0:-1,y1:5}];
const inR=(r,x,y,z)=>x>r.x0&&x<r.x1&&z>r.z0&&z<r.z1&&y>r.y0&&y<r.y1;
// rooms are kept by the patch of ground they stand on, so finding one stays quick however many there are
let roomN=-1;const roomG=new Map();const room=(x,y,z)=>{if(roomN!==ROOMS.length){roomN=ROOMS.length;roomG.clear();for(const r of ROOMS)for(let i=Math.floor(r.x0/8);i<=Math.floor(r.x1/8);i++)for(let j=Math.floor(r.z0/8);j<=Math.floor(r.z1/8);j++){const k=i*4096+j;(roomG.get(k)||roomG.set(k,[]).get(k)).push(r)}}const L=roomG.get(Math.floor(x/8)*4096+Math.floor(z/8));if(L)for(const r of L)if(inR(r,x,y+.3,z))return r;return null};
const STREET={id:'street',say:'out on the street'};
const place=(x,y,z)=>room(x,y,z)||OUT.find(r=>inR(r,x,y+.3,z))||STREET;

/* ================= paths: points people walk between ================= */
const N={
 nEndW:[-40,-5.6],nw:[-26,-5.6],n1:[-14.75,-5.8],n2:[-3,-5.7],n3:[4.95,-5.3],n3b:[9.8,-5.6],n4:[13.85,-5.6],n5:[26,-5.7],
 sEndW:[-40,5.5],sw:[-26,5.4],s1:[-15,5.6],s2:[-2.5,5.6],s2b:[4,5.6],s3:[9.95,5.5],s4:[18.35,5.6],s5:[26,5.5],
 xN:[-2.5,-4.5],xS:[-2.5,4.5],
 sh1:[4.95,-8.4],sh2:[4.95,-11],sh3:[6.5,-14.1],sh4:[9,-14.1],sh5:[4.6,-14.9],sh6:[1.2,-15],sh7:[1.1,-9.6],
 h1:[13.85,-8.3],h2:[11.35,-8.4],h3:[11.35,-15.8,F1],h4:[13.45,-15.8,F1],h5:[13.45,-8.4,F1],h6:[15.05,-8.5,F1],h7:[15.05,-15.85,F2],r1:[13.2,-15.85,F2],r2:[12.3,-10,F2],r3:[6.6,-9.9,F2],r4:[5.6,-14.4,F2],r5:[9.2,-14.4,F2],r6:[3,-10,F2],r7:[3,-14.3,F2],
 f1:[8.8,-15.85,F1],f2:[7.6,-14.3,F1],f3:[7.6,-9.6,F1],f4:[2.8,-12.8,F1],f5:[2.8,-8.4,F1],f6:[5,-15.3,F1],
 b1:[13.6,-6.3,F1],b2:[13.6,0,F1],b3:[13.6,6.3,F1],
 c1:[13.6,8.4,F1],c2:[12.5,10.8,F1],c3:[8.4,10.7,F1],c4:[10.9,13.3,F1],c5:[10.95,15.7,F1],c6:[16,10.9,F1],c7:[16.1,15.8,F1],c8:[18.35,15.95,F1],c9:[18.35,8.5],c10:[6.6,13.4,F1],c11:[15.6,8.6,F1],
 w1:[9.95,8.4],w2:[9.95,11.4],w3:[9.6,14.9],w4:[11.6,14.4],w5:[6.5,11.7],
 p1:[-14.75,-9],p2:[-14.75,-12.4],p3:[-8.5,-12.3],p4:[-3,-12.2],p5:[-3,-8.8],p6:[-20,-9.2],p7:[-24.6,-9.2]};
const three=o=>{for(const k in o)o[k]=[o[k][0],o[k][2]??F0,o[k][1]];return o};three(N); // written as x, z, floor above; kept as x, y, z
const LINK='nEndW-nw nw-n1 n1-n2 n2-n3 n3-n3b n3b-n4 n4-n5  sEndW-sw sw-s1 s1-s2 s2-s2b s2b-s3 s3-s4 s4-s5  n2-xN xN-xS xS-s2 n3-sh1 sh1-sh2 sh2-sh3 sh3-sh4 sh3-sh5 sh5-sh6 sh1-sh7 n4-h1 h1-h2 h2-h3 h3-h4 h4-h5 h5-h6 h6-h7 h7-r1 r1-r2 r2-r3 r3-r6 r6-r7 r7-r4 r4-r5 r1-r5 h3-f1 f1-f2 f2-f3 f2-f4 f4-f5 f1-f6 f2-f6 h5-b1 b1-b2 b2-b3 b3-c1 c1-c2 c2-c3 c2-c4 c4-c5 c1-c11 c11-c6 c2-c6 c6-c7 c7-c8 c8-c9 c9-s4 c4-c10 c3-c4 s3-w1 w1-w2 w2-w3 w2-w4 w2-w5 w4-w3 n1-p1 p1-p2 p2-p3 p3-p4 p4-p5 p5-n2 p1-p6 p6-p7'.split(/ +/).map(s=>s.split('-'));
const ADJ={};function wire(L){for(const k in N)ADJ[k]=ADJ[k]||[];for(const[a,b]of L){const d=Math.hypot(N[a][0]-N[b][0],N[a][1]-N[b][1],N[a][2]-N[b][2]);ADJ[a].push([b,d]);ADJ[b].push([a,d])}}
wire(LINK);
function route(a,b){const D={[a]:0},P={},B_=N[b],h=k=>Math.hypot(N[k][0]-B_[0],N[k][1]-B_[1],N[k][2]-B_[2]),Q=[[h(a),a]],put_=e=>{let i=Q.length;Q.push(e);while(i){const j=(i-1)>>1;if(Q[j][0]<=e[0])break;Q[i]=Q[j];i=j}Q[i]=e},take=()=>{const t=Q[0],e=Q.pop();if(Q.length){let i=0;for(;;){let j=i*2+1;if(j>=Q.length)break;if(j+1<Q.length&&Q[j+1][0]<Q[j][0])j++;if(Q[j][0]>=e[0])break;Q[i]=Q[j];i=j}Q[i]=e}return t},done=new Set();while(Q.length){const u=take()[1];if(done.has(u))continue;done.add(u);if(u===b)break;for(const[v,d]of ADJ[u])if(D[u]+d<(D[v]??1e9)){D[v]=D[u]+d;P[v]=u;put_([D[v]+h(v),v])}}
 const out=[b];while(out[0]!==a){const p=P[out[0]];if(!p)return null;out.unshift(p)}return out}

/* where somebody can be: [point it hangs on, x, z, way they face (degrees, 0 = east, 90 = south), pose, seat height] */
const SPOTS={
 till:['sh4',8.75,-11.2,180,'stand'],restock:['sh5',4.4,-15.7,270,'work'],sweep:['n3',3.3,-5.4,120,'sweep'],fruit:['n3',7.2,-5.95,270,'work'],buy:['sh2',6.7,-11.3,0,'stand'],browse:['sh7',1.5,-11.5,0,'stand'],
 piano:['f2',8.45,-11.8,0,'piano',.48],flatwin:['f3',7.9,-7.75,90,'stand'],kettle:['f6',5.3,-15.65,270,'work'],flattable:['f4',4.25,-10.2,0,'sit',.46],
 tomatoes:['r7',3.2,-14.8,270,'work'],loft:['r4',7.2,-15.2,270,'stand'],roofbench:['r3',8.4,-8.3,90,'sit',.46],roofedge:['r2',11,-7.75,90,'lean'],roofedge2:['r3',5.4,-7.75,90,'lean'],laundry:['r5',8.4,-12.4,90,'work'],
 rail:['b2',14.35,.6,0,'lean'],rail2:['b2',12.85,-1.4,180,'draw'],rail3:['b2',12.85,2.4,180,'lean'],
 bar:['c5',7.6,15.65,270,'work'],bar2:['c5',9.2,15.65,270,'stand'],wipe:['c3',7.4,10.55,150,'work'],cA:['c3',5.55,9.4,0,'sit',.46],cB:['c3',7.25,9.4,180,'sit',.46],cC:['c2',9.55,9.4,0,'sit',.46],cD:['c2',11.25,9.4,180,'sit',.46],cE:['c4',13.75,13,0,'sit',.46],cF:['c6',15.45,13,180,'sit',.46],cG:['c4',7.55,12,0,'sit',.46],cH:['c4',9.25,12,180,'sit',.46],order:['c10',7.3,13.75,90,'stand'],books:['c4',13.2,15.75,90,'stand'],nook:['c11',16,7.62,90,'draw',.53],
 bench:['w3',6.8,14.2,270,'fix',.46],bikefix:['w4',13.6,13.6,270,'work'],shelfB:['w4',13,15.7,90,'stand'],wsdoor:['s3',8.6,6.3,250,'stand'],wsvisit:['w5',7.4,12,90,'stand'],
 parkA:['p3',-10,-13.8,90,'sit',.46],parkB:['p3',-10.8,-13.8,90,'draw',.46],parkC:['p4',-7,-13.8,90,'sit',.46],pondside:['p2',-16.4,-12.9,180,'sit',.46],pondstand:['p6',-20,-10.9,270,'stand'],
 stop:['s1',-19,6.4,270,'sit',.46],postbox:['n4',16.8,-5.35,90,'work'],letters:['h1',14.95,-9.4,0,'work'],flatdoor:['h3',11,-15.6,180,'stand'],mural:['s2',-4.4,5.3,90,'stand'],
 goneNW:['nEndW',-41,-5.6,180,'stand'],goneSW:['sEndW',-41,5.5,180,'stand']};

/* things worth a look: [x,y,z, how near, words] */
const L=(x,y,z,t,r=1.7)=>LOOKS.push({x,y,z,t,r});
L(15.2,F0,-9.6,'Eight letterboxes. "T. Varga, music, please ring twice." One says only "Halloran, roof, sometimes."');
L(15.2,F0,-12.6,'A noticeboard. A piano lesson, a lost glove, an umbrella that would like its owner back, and a drawing of the cat with nine different names under it.');
L(8.6,F1,-12.9,'Pencil marks all over the music. One bar has been crossed out and written back in so many times the paper is thin.');
L(4.4,F1,-15.7,'The kettle is still warm. The bread is from downstairs.');
L(1.2,F1,-13.6,'A bed made in a hurry. The clock beside it is wrapped in a scarf, probably so it can\'t be heard.');
L(8.3,F1,-15.9,'Three small paintings of the street. In the oldest one there is no bridge yet.');
L(9,F0,-15.6,'The shop clock. It\'s the only one on the street that Osk hasn\'t been allowed to touch, and it\'s four minutes slow.');
L(1.3,F0,-15.4,'Jars, tins, matches, candles, one jigsaw puzzle. The jigsaw has a note on it: "one piece short, half price."');
L(3.2,F2,-14.9,'Tomatoes tied up with old shoelaces. A little sign says "take the soft ones first."');
L(7.2,F2,-15.1,'A pigeon loft, freshly painted. The door has no latch. They seem to come back anyway.');
L(12,F1,1.8,'Someone has scratched "breakfast" into the railing here, very neatly, a long time ago.',1.3);
L(6.7,F0,12.1,'A radio with its back off, a tray of screws in order of size, and half a sandwich.');
L(6,F0,15.6,'Nine clocks. No two agree.');
L(14.2,F0,13.8,'A green bicycle up on the bench. The tag says "Wren, before Friday, please, please."');
L(14.4,F1,15.6,'The shelf of books people left behind. There are slips of paper in some of them, still holding the page.');
L(5,F1,12.4,'Travel books, mostly. Someone has filed the bus timetable between two of them.',1.4);
L(-4.5,F0,5.7,'A painted river, or maybe hills. It depends where you stand.',1.8);
L(-20,F0,-10.7,'Lily pads, a coin or two, and your own reflection looking back.');
L(-15.8,F0,5.3,'Number 9. The timetable has been corrected by hand, and the corrections have been corrected.',1.5);
L(16.8,F0,-5.5,'A letter box, last emptied by Wren. There\'s a sticker of a snail on it.',1.3);
L(17.2,F1,8.5,'A blue cushion in the window with a great deal of cat hair on it.',1.4);

// where what is built comes to an end: a line you can't walk past, and which way it faces
const ENDS=[{ax:'x',at:-111,s:-1,id:'west'}];
const KIT={B,deco,IN,put,wall,slab,lamp,sign,signW,FONT,hang,shelf,pot,table,chair,seat,bench,rail,stair,tower,tree,hedge,post,bike,L,rnd,pick,rr,three,wire,GOODS,NIGHTW,ST,RUN};
/* open water: the level at a point, or null */
const wet=(x,z)=>{for(const q of W.WATERS||[])if(x>q[0]&&x<q[1]&&z>q[2]&&z<q[3])return q[4];return null};
// out of sight, past where what is built comes to an end
const gone=(x,z)=>x<-112||x>116&&z>-60;
const W={wet,gone,F0,F1,F2,BOX,DOORS,LAMPS,LOOKS,SEATS,GLASS,ROOMS,OUT,N,LINK,ADJ,SPOTS,ENDS,CROSS:[{x:-2.5,n:'xN',s:'xS'}],route,room,place,KIT};
root.WORLD=W;if(typeof module!=='undefined')module.exports=W;
})(typeof window!=='undefined'?window:globalThis);
