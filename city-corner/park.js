// The big park on the far side of the river: a lake with a path all the way round, a ball court, swings, a corner for the dogs.
// Ways in: the gate at the end of the main street, and a footbridge from the old wharf.
(function(root){
'use strict';
const W=root.WORLD||require('./back.js'),{F0,BOX,LAMPS,OUT,N,LINK,SPOTS,KIT}=W;
const {B,deco,wall,sign,signW,pot,seat,bench,rail,tower,tree,hedge,wire,far,three,L}=KIT;
let sd=4177;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,pick=a=>a[rnd()*a.length|0],rr=(a,b)=>a+rnd()*(b-a),NS={ns:1};
const iron=0x34423f,cream=0xf3e6cd,GRASS=0x86b05e,SAND=0xd6c39a,hyp=Math.hypot,cut=f=>{for(let i=BOX.length-1;i>=0;i--)if(f(BOX[i]))BOX.splice(i,1)};
const stop=(x0,x1,z0,z1,y0,y1)=>B(x0,y0,z0,x1,y1,z1,0,{hide:1,nocam:1});
const X0=92,X1=172,Z0=20,Z1=112;

/* ---------- make room ---------- */
cut(b=>b.x0>108.4&&b.x1<116.5&&b.z0>7.3&&b.z1<20.3&&b.x0>=108.9);                       // the blank building beside the boathouse
cut(b=>b.x0===92&&b.x1===134&&b.z0>=19.9&&b.z0<41&&b.y1<0);                                // the empty bank
cut(b=>b.x0===94&&b.x1===118&&b.z0===19.7);
for(const b of BOX){if(b.x0>117.5&&b.x1<124.6&&b.z1>=40&&b.z1<40.5)b.z1=20+(b.z1-40);else if(b.far&&b.z1>0&&b.z0<130&&b.y1>=2&&b.x1>134&&b.x0<182){const k=b.z0>=53?38:20;b.x0+=k;b.x1+=k}}
cut(b=>b.far&&b.z0>=26&&b.z1<=60&&b.x0>=96&&b.x1<=113);
// the gate at the end of the main street
B(108.4,-.6,7.3,118,F0,20.4,0xc4b79f,{cell:1.7,ground:1});for(let i=0;i<5;i++)for(let j=0;j<6;j++)if((i+j)%2)deco(108.6+i*1.88,F0,7.4+j*2.1,108.6+(i+1)*1.88,F0+.006,7.4+(j+1)*2.1,0xb8aa90,{ground:1,cell:3});
B(94,F0,19.7,109,F0+2.35,20.05,0xb5846a,{cell:2.4});B(108.9,-.5,9,109.3,F0+3,19.8,0xb5846a,{cell:2.4});B(117.7,-.5,7.3,118,F0+3,20,0xb5846a,{cell:2.4});hedge(114.7,117.7,7.35,7.8,.95);stop(114.6,117.8,7.3,7.9,F0,F0+2.4);
for(const x of[109.3,115.6]){B(x,F0,19.4,x+1.1,F0+3.6,20.5,0xcdbfa6,{cell:1.4});deco(x-.1,F0+3.6,19.3,x+1.2,F0+3.85,20.6,cream);deco(x+.3,F0+3.85,19.7,x+.8,F0+4.4,20.2,0xf5dfa6,{glow:0xffd27a,gk:2.6});LAMPS.push({x:x+.5,y:F0+4,z:18.6,c:0xffc06a,p:1.3,r:8},{x:x+.5,y:F0+4,z:21.6,c:0xffc06a,p:1.1,r:8})}
B(116.6,F0,19.7,118,F0+2.35,20.05,0xb5846a,{cell:2.4});deco(110.2,F0+3.75,19.85,115.8,F0+3.85,19.95,iron);deco(110.2,F0+4.75,19.85,115.8,F0+4.85,19.95,iron);{const t='LAKE PARK',s=.155;sign(t,113+signW(t,s)/2,F0+3.9,19.86,s,0xe8c56a,-1);sign(t,113-signW(t,s)/2,F0+3.9,19.94,s,0xe8c56a,1)}
for(const s of[-1,1])for(let i=0;i<5;i++)deco(s<0?110.45+i*.12:115.5-i*.12-.04,F0,20.5+i*.32,s<0?110.49+i*.12:115.5-i*.12,F0+2.6,20.55+i*.32,iron,NS); // the gates, pushed back

/* ---------- the shape of the ground ---------- */
const C=.75,lake=(x,z)=>{const a=Math.atan2((z-64)/17.5,(x-133)/21.5),k=hyp((x-133)/21.5,(z-64)/17.5);return k/(1+.09*Math.sin(3*a+1)+.05*Math.sin(5*a+.4))},isle=(x,z)=>hyp((x-138.5)/4.6,(z-61.5)/3.9);
const ring=(a,k)=>{const t=a*Math.PI/180,m=k*(1+.09*Math.sin(3*t+1)+.05*Math.sin(5*t+.4));return[133+21.5*m*Math.cos(t),64+17.5*m*Math.sin(t)]};
const WLK=-.1,TOPS=[F0,-.25,-.64,-1.03],COL=[GRASS,0xc9b98a,0x8f8d6e,0x4f6f6c];
const depth=(x,z)=>{const k=lake(x,z),i=isle(x,z);if(k>1||i<1)return 0;if(k>.95||i<1.2)return 1;if(k>.89||i<1.42)return 2;return 3};
W.LAKE=[];const zA=44.5,zB=83.5,G={cell:3.2,ground:1};B(X0+.2,-4.6,Z0,X1,F0,zA,GRASS,G);B(X0+.2,-4.6,zB,X1,F0,Z1,GRASS,G);
for(let z=zA;z<zB-.01;z+=C){let x=X0+.2,d=depth(X0+C/2,z+C/2),w0=null,w1=null;for(let q=X0+C;;q+=C){const u=Math.min(q,X1),e=u>=X1?-1:depth(u+C/2,z+C/2);if(e!==d){B(x,d?-3:-4.6,z,u,TOPS[d],z+C,COL[d],{cell:d?2:3.2,ground:1});if(d){if(w0===null)w0=x;w1=u}x=u;d=e}if(e<0)break}
 if(w0!==null){W.LAKE.push([w0,w1,z,z+C]);W.WATERS.push([w0,w1,z,z+C,WLK,1])}}
W.LAKEY=WLK;B(X0,-4.6,Z0,X0+.35,F0+.12,51,0xb5a893,{cell:2.4});B(X0,-4.6,53.2,X0+.35,F0+.12,Z1,0xb5a893,{cell:2.4});rail('z',Z0,51,92.2,F0,iron);rail('z',53.2,Z1,92.2,F0,iron);
B(134,-3,112,176,-1.3,150,0x7da659,{far:1,cell:30});

/* ---------- the ways through it ---------- */
const pt={g0:[113,5.6],g1:[113,9.4],g2:[113,17.4],g3:[113,24],g4:[109.4,28.6],g5:[116.6,28.6],g6:[113,33.4],g7:[116.4,39],
 pg1:[106.2,33],pg2:[107.4,42],pg3:[98.4,46.6],br0:[72.6,52.1],br1:[83,52.1],br2:[93.6,52.1],w1:[96.6,56],w2:[96.8,66],w3:[97,78],dg0:[104,86.4],dg1:[104,91],dg2:[109.6,98],dg3:[99.6,101],
 so1:[133,96],so2:[133,104.5],ro1:[154,92],ro2:[164,84],ea1:[167,66],ea2:[166,50],ct0:[155.2,46.4],ct1:[155.2,41.4],ct2:[151.6,34]};
for(let i=0;i<12;i++)pt['rg'+i]=ring(i*30,1.24);
const P='g1-g2 g2-g3 g3-g4 g3-g5 g4-g6 g5-g6 g6-g7 g7-rg8 g4-pg1 pg1-pg2 pg2-pg3 pg3-br2 br2-w1 w1-w2 w2-w3 br2-rg7 w2-rg6 w3-rg5 w3-dg0 dg0-dg1 rg3-so1 so1-so2 so1-ro1 rg2-ro1 ro1-ro2 ro2-ea1 ea1-rg0 ea1-ea2 ea2-ct0 rg11-ct0 rg10-ct0 ct0-ct1 rg4-dg0 '+Array.from({length:12},(_,i)=>`rg${i}-rg${(i+1)%12}`).join(' ');
const PQ={};for(const k in pt){if(N['p_'+k])throw Error('point used twice '+k);PQ['p_'+k]=pt[k]}three(PQ);Object.assign(N,PQ);
const seg=P.split(' ').map(l=>l.split('-').map(k=>pt[k]));const near=(x,z,S=seg)=>{let m=9;for(const[a,b]of S){const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz)));m=Math.min(m,hyp(a[0]+dx*t-x,a[1]+dz*t-z))}return m};
{const c=.25;for(let z=20.5;z<111;z+=c){const S=seg.filter(([a,b])=>Math.min(a[1],b[1])<z+c/2+1.3&&Math.max(a[1],b[1])>z+c/2-1.3);let x=null;for(let u=92.5;u<=X1;u+=c){const on=near(u+c/2,z+c/2,S)<1.15&&depth(u+c/2,z+c/2)===0;if(on&&x===null)x=u;else if(!on&&x!==null){deco(x,F0-.02,z,u,F0+.012,z+c,SAND,{cell:3,ground:1});x=null}}}}
const link=s=>s.split(' ').map(l=>l.split('-').map(k=>pt[k]?'p_'+k:k));const LS=link(P+' s10-g0 g0-g1 br0-br1 br1-br2 dg1-dg2 dg1-dg3 dg2-dg3 ct1-ct2 wh7-br0 wh4-br0 g0-sEndE');LINK.push(...LS);wire(LS);

/* ---------- the footbridge ---------- */
B(73.7,F0-.28,51,92.4,F0,53.2,0xa07c56,{cell:1.8,ground:1});for(let i=0;i<37;i++)deco(74+i*.5,F0,51,74.04+i*.5,F0+.005,53.2,0x7a5f45,NS);for(const z of[51.05,53.15]){rail('x',74,92.2,z,F0,0x9a4f3c);for(let i=0;i<9;i++)deco(75+i*2,F0-.6,z-.04,75.2+i*2,F0-.2,z+.04,0x9a4f3c,NS);deco(74,F0-.75,z-.05,92,F0-.6,z+.05,0x9a4f3c)}
for(const x of[81.2,86.6,91.2])for(const z of[51.2,52.7])B(x,-4.8,z,x+.35,F0-.28,z+.35,0x6d5a44);for(const x of[74.3,92])for(const z of[50.9,53.1]){deco(x,F0,z,x+.12,F0+2.8,z+.12,iron);deco(x-.1,F0+2.8,z-.1,x+.22,F0+3.1,z+.22,0xf5dfa6,{glow:0xffd27a,gk:2.6})}LAMPS.push({x:74.5,y:F0+2.7,z:52,c:0xffc06a,p:1.1,r:7},{x:92.2,y:F0+2.7,z:52,c:0xffc06a,p:1.1,r:7});

/* ---------- round the edge ---------- */
B(118,F0,19.7,X1,F0+2.35,20.05,0xb5846a,{cell:3});[[118,130,11.4,0xb08a7a],[130,141,14.2,0x7f95a0],[141,155,10.2,0xc9a273],[155,164,13,0x9a7f93],[164,174,11.6,0x8fa38a]].forEach(([a,b,h,c])=>tower(a,b,8,19.6,h,c,['s'],{from:F0+4}));
hedge(170.6,171.6,20.4,110.8,1.5);stop(170.9,171.4,20,112,F0,F0+3);[[22,38,13.4,0xb56a5a],[38,52,10.8,0xe0c08a],[52,70,15.6,0x8aa0ad],[70,84,11.8,0xc98a6a],[84,98,14.4,0x9a9f8a],[98,112,10.4,0xb59ac0]].forEach(([a,b,h,c])=>tower(182,194,a,b,h,c,['w'],{from:F0+4}));B(172,-3,20,182,F0-.05,112,0x9a978f,{cell:5,ground:1});
hedge(92.6,170.6,110.4,111.4,1.5);stop(92,172,110.7,111.2,F0,F0+3);
for(let i=0;i<12;i++){const[x,z]=ring(i*30+15,1.36);deco(x-.06,F0,z-.06,x+.06,F0+3,z+.06,iron);B(x-.1,F0,z-.1,x+.1,F0+.6,z+.1,iron,{nocam:1});deco(x-.2,F0+3,z-.2,x+.2,F0+3.4,z+.2,0xf5dfa6,{glow:0xffd27a,gk:2.8});LAMPS.push({x,y:F0+3,z,c:0xffc06a,p:1.35,r:8.5})}
for(const[x,z]of[[110.9,24.2],[109,38],[95.2,49],[95,72],[106.4,87.6],[131.2,99],[152,95],[165,72],[164.4,47.6],[149,47.4]]){deco(x-.06,F0,z-.06,x+.06,F0+3,z+.06,iron);B(x-.1,F0,z-.1,x+.1,F0+.6,z+.1,iron,{nocam:1});deco(x-.2,F0+3,z-.2,x+.2,F0+3.4,z+.2,0xf5dfa6,{glow:0xffd27a,gk:2.8});LAMPS.push({x,y:F0+3,z,c:0xffc06a,p:1.2,r:8})}

/* ---------- a man on a horse, and nobody knows who ---------- */
const BR=0x5f7a6c,BRD=0x4c6358,STONE=0xc9bfae;
{const x=113,z=28.6;B(x-1.5,F0,z-1,x+1.5,F0+.3,z+1,STONE);B(x-1.15,F0+.3,z-.7,x+1.15,F0+1.9,z+.7,STONE,{cell:1.4});deco(x-1.3,F0+1.9,z-.8,x+1.3,F0+2.05,z+.8,0xb9ae9c);const y=F0+2.05,q=(a,b,c,d,e,f,k=BR)=>deco(x+a,y+c,z+e,x+b,y+d,z+f,k,{cell:2});
 q(-.75,.6,1,1.65,-.28,.28);q(.45,.8,1.3,2.15,-.2,.2);q(.65,1.25,1.95,2.3,-.15,.15);q(.5,.62,2.2,2.45,-.12,.12,BRD);q(-1.05,-.72,.7,1.6,-.07,.07,BRD);for(const[a,b,c]of[[-.7,.15,0],[-.7,-.27,0],[.4,.15,0]])q(a,a+.17,c,1.05,b,b+.13);q(.55,1.0,.85,1.0,-.27,-.14);q(.88,1.02,.5,.9,-.27,-.14);
 q(-.3,.1,1.65,2.45,-.2,.2);q(-.22,.04,2.45,2.78,-.13,.13);q(-.34,.16,2.72,2.8,-.24,.24,BRD);q(-.18,.0,2.8,2.95,-.12,.12,BRD);for(const s of[-1,1])q(-.15,.1,1,1.75,s>0?.26:-.36,s>0?.36:-.26);q(-.1,.95,2.15,2.28,.2,.32);q(-.12,.35,1.9,2.02,-.32,-.2);q(-.36,-.24,1.2,2.4,-.24,.24,BRD);
 deco(x-.5,F0+.9,z-.76,x+.5,F0+1.5,z-.7,BRD);L(x,F0,z-1.6,['The name\'s gone. There\'s a "G", or a "C", and then "... WHO, IN THE YEAR OF THE ...", and then it\'s been worn off by the weather or by somebody\'s back.','He\'s pointing at the doughnut shop. It can\'t have been there then.','Somebody has left an orange between the horse\'s feet.'],1.8)}
// a small one, with a nose
{const x=100.6,z=43.2,y=F0;B(x-.4,y,z-.35,x+.4,y+.4,z+.35,STONE,{nocam:1});const q=(a,b,c,d,e,f,k=0x6f5a3c)=>deco(x+a,y+c,z+e,x+b,y+d,z+f,k,NS);q(-.26,.2,.4,.86,-.22,.22);q(.02,.34,.78,1.12,-.17,.17);q(.3,.46,.84,.98,-.08,.08);q(.44,.5,.9,.98,-.045,.045,0xf0c24a);for(const s of[-1,1]){q(.04,.13,1.1,1.2,s*.12-.04,s*.12+.04);q(.12,.42,.4,.5,s*.15-.06,s*.15+.06)}
 L(x+.2,F0,z,['A bear cub, about up to your hip. Its nose is as bright as a new coin, and the rest of it is brown.','You\'d have to be somebody else not to.'],1.3)}

/* ---------- swings, a slide, a hill of sand ---------- */
{deco(94.6,F0-.01,27,107,F0+.006,40.6,0xd9b98a,{cell:2.4,ground:1});W.SWING={};const T=F0+2.6;for(const z of[29.2,34.8]){for(const s of[-1,1])deco(98.4+s*.55-.05,F0,z-.05,98.4+s*.55+.05,T,z+.05,0xc9503f);B(98.3,F0,z-.06,98.5,T,z+.06,0xc9503f,{nocam:1})}deco(98.34,T-.05,29,98.46,T+.07,35,0xc9503f);
 for(let i=0;i<3;i++)W.SWING['sw'+i]=[98.4,T,30.2+i*1.8,2.05];
 B(102.6,F0,35.6,104.2,F0+1.7,37.2,0x3f7a8c,{nocam:1});for(let i=0;i<5;i++)B(101.2+i*.28,F0,36,101.5+i*.28,F0+.34*(i+1),36.8,0xe8b84a,{nocam:1});for(let i=0;i<9;i++)deco(104.2+i*.24,F0+1.55-i*.17,36,104.48+i*.24,F0+1.65-i*.17,36.8,0xe8b84a);for(const z of[35.62,37.12])deco(102.6,F0+1.7,z,104.2,F0+2.5,z+.06,0x3f7a8c);deco(102.4,F0+3.2,35.4,104.4,F0+3.35,37.4,0xc9503f);for(const x of[102.6,104.1])for(const z of[35.6,37.1])deco(x,F0+1.7,z,x+.1,F0+3.2,z+.1,0xf1e6cb);
 for(const[a,b,c,d]of[[95.4,97.4,37,37.2],[95.4,97.4,39.6,39.8],[95.4,95.6,37,39.8],[97.2,97.4,37,39.8]])B(a,F0,c,b,F0+.24,d,0x9a7048,{nocam:1});deco(95.6,F0,37.2,97.2,F0+.12,39.6,0xe6d29a);for(const[x,z,h]of[[96,38,.3],[96.5,38.5,.45],[96.3,39,.22]])deco(x,F0+.1,z,x+.34,F0+h,z+.34,0xdcc488);deco(96.9,F0+.12,37.6,97.06,F0+.3,37.76,0xc9304a);
 bench(101.4,28,F0,1,0xa9714a,{},'play1');bench(105.6,40,F0,3,0xa9714a,{},'play2');L(96.4,F0,37,'A city, about as high as your ankle, with a moat. There\'s a lolly stick for a bridge. Somebody\'s thought about where the bridge should go.',1.4)}

/* ---------- the ball court ---------- */
{const x0=149.6,x1=166.4,z0=23.6,z1=42.6;deco(x0,F0-.01,z0,x1,F0+.008,z1,0x4f7f9a,{cell:2.2,ground:1});const ln=(a,b,c,d)=>deco(a,F0+.008,c,b,F0+.022,d,0xf1ece0,NS);ln(x0+.4,x1-.4,z0+.4,z0+.48);ln(x0+.4,x1-.4,z1-.48,z1-.4);ln(x0+.4,x0+.48,z0+.4,z1-.4);ln(x1-.48,x1-.4,z0+.4,z1-.4);ln(156,160,29.4,29.48);ln(156,156.08,z0+.4,29.4);ln(159.92,160,z0+.4,29.4);for(let i=0;i<22;i++){const a=i/21*Math.PI;ln(158+Math.cos(a)*6-.12,158+Math.cos(a)*6+.12,25.4+Math.sin(a)*6-.05,25.4+Math.sin(a)*6+.05)}
 B(157.9,F0,23.9,158.1,F0+3.4,24.1,0x4a5a60);deco(157.95,F0+3.2,24,158.05,F0+3.3,24.9,0x4a5a60);deco(157,F0+2.85,24.86,159,F0+4.05,24.94,0xf1ece0);deco(157.7,F0+3.1,24.94,158.3,F0+3.55,24.95,0xc9503f,NS);for(const[a,b,c,d]of[[157.76,158.24,24.98,25.02],[157.76,158.24,25.44,25.48],[157.74,157.78,24.98,25.48],[158.22,158.26,24.98,25.48]])deco(a,F0+3.05,c,b,F0+3.09,d,0xe8823a);for(let i=0;i<8;i++){const a=i/8*6.28;deco(158+Math.cos(a)*.2-.01,F0+2.68,25.23+Math.sin(a)*.2-.01,158+Math.cos(a)*.2+.01,F0+3.05,25.23+Math.sin(a)*.2+.01,0xf6f0e2,NS)}W.HOOP2={x:158,y:F0+3.07,z:25.23};
 // the other hoop has lost its net
 B(157.9,F0,42.1,158.1,F0+3.4,42.3,0x4a5a60);deco(157,F0+2.85,41.36,159,F0+4.05,41.44,0xf1ece0);for(const[a,b,c,d]of[[157.76,158.24,40.8,40.84],[157.74,157.78,40.8,41.36],[158.22,158.26,40.8,41.36]])deco(a,F0+3.05,c,b,F0+3.09,d,0xe8823a);
 for(const x of[x0-.6,x1+.5])for(let i=0;i<8;i++)deco(x-.03,F0,z0+i*2.7,x+.03,F0+3.4,z0+.06+i*2.7,0x6d7a80);for(const x of[x0-.6,x1+.5]){for(let k=0;k<11;k++)deco(x-.012,F0+.3+k*.3,z0,x+.012,F0+.32+k*.3,z1,0x8a979c,NS);stop(x-.05,x+.05,z0,z1,F0,F0+3.4)}
 B(150.2,F0,43.4,153,F0+.42,43.9,0xa9714a,{nocam:1});seat('ctbench1',150.9,43.7,F0,3,.42);seat('ctbench2',152.3,43.7,F0,3,.42);deco(151.5,F0+.42,43.5,151.7,F0+.72,43.7,0x5fb0d0,NS);deco(152.8,F0,43,153.3,F0+.24,43.35,0x35302c,NS);deco(149.8,F0,41.6,150.2,F0+.16,42.1,0xc9304a,NS);
 for(const x of[149,167])LAMPS.push({x,y:F0+4.6,z:33,c:0xfff0d0,p:1.7,r:13});for(const x of[148.9,167]){deco(x-.06,F0,32.9,x+.06,F0+5.2,33.1,iron);deco(x-.3,F0+5,32.7,x+.3,F0+5.2,33.3,0xfff4dc,{glow:0xfff0d0,gk:3})}
 L(151,F0,43,['Three bottles, two jackets and one shoe. Nobody\'s playing in one shoe.','Scratched into the bench: a list of scores, going back years. The last one says "we stopped counting".'],1.4)}
// they play for themselves. One has it, throws, and it goes in or it doesn't, and then it's somebody else's
W.hoops=w=>{const Q=w.people.filter(a=>/^ho\d$/.test(a.spot||'')&&!a.talk);if(!Q.length)return null;const cyc=3.9,n=Math.floor(w.t/cyc),u=w.t-n*cyc,h=k=>{const s=Math.sin(k*127.1)*43758.5453;return s-Math.floor(s)},who=k=>Q[(k*2+Math.floor(h(k)*2))%Q.length],a=who(n),b=who(n+1),R=W.HOOP2,hit=h(n+.5)<.55,sg=h(n+.7)<.5?-1:1;
 const hand=(q,up)=>[q.x+Math.cos(q.f)*.34,q.y+1.12+up,q.z+Math.sin(q.f)*.34],mix=(p,q,k)=>p.map((v,i)=>v+(q[i]-v)*k),o={who:a,to:b,up:0,dip:0,n,u,hit};
 if(u<1.15){o.p=hand(a,0);o.p[1]-=Math.max(0,Math.sin(u*Math.PI*2/.575))*.98;o.drib=1}else if(u<1.45){const k=(u-1.15)/.3;o.up=k;o.dip=Math.sin(k*Math.PI);o.p=hand(a,k*1.05)}
 else if(u<2.4){const k=(u-1.45)/.95,A=hand(a,1.05),e=hit?[R.x,R.y+.12,R.z]:[R.x+.2*sg,R.y+.16,R.z+.12];o.up=1-k*.5;o.p=mix(A,e,k);o.p[1]+=Math.sin(k*Math.PI)*(1+hyp(A[0]-R.x,A[2]-R.z)*.11)}
 else{const q=u-2.4,k=q/1.5,E=hand(b,0),m=k*k*(3-2*k),g=q<.72?R.y-4.9*q*q*1.05:F0+.12+Math.abs(Math.sin((q-.72)*Math.PI/.52))*.8,z=mix([R.x+(hit?0:.5*sg*Math.min(1,q*2)),0,R.z+Math.min(.5,q)],[E[0],0,E[2]],Math.max(0,(m-.25)/.75));o.up=Math.max(0,.5-k*2);o.p=[z[0],k>.82?g+(E[1]-g)*(k-.82)/.18:Math.max(F0+.12,g),z[2]];o.get=k>.6}return o};

/* ---------- where the boats go out ---------- */
{B(111.6,-1.6,70.6,118.4,F0+.01,72.4,0x9a7a5c,{cell:1.6});for(let i=0;i<14;i++)deco(111.6+i*.5,F0+.01,70.6,111.63+i*.5,F0+.016,72.4,0x7a5f45,NS);B(109.8,F0,66.6,112.2,F0+2.3,69,0x4f8f9a,{cell:1.4});deco(109.5,F0+2.3,66.3,112.5,F0+2.5,69.3,0xf6efe0);deco(110.2,F0+1,68.98,111.8,F0+2,69.06,0x3a4a50);deco(110.1,F0+.92,69,111.9,F0+1,69.4,0xe7d6b4);sign('BOATS',111-signW('BOATS',.075)/2,F0+2.02,69.0,.075,0xfff0d0,1);
 for(const[x,z,c]of[[115,69.4,0xe8b84a],[117.4,73.8,0xd9546a]]){deco(x-.95,WLK-.12,z-.6,x+.95,WLK+.2,z+.6,c);deco(x-.5,WLK+.2,z-.5,x+.1,WLK+.26,z+.5,0xf1e6cb);B(x-.95,-1.2,z-.6,x+.95,WLK+.24,z+.6,0,{hide:1,nocam:1})}
 L(112.4,F0,70,['"Half an hour. Bring it back dry." It doesn\'t say which: you, or the boat.','Seven life jackets on hooks. Six orange, and a small one with a duck on it.','A list of names, with times. Next to one there\'s "still out", from the summer.'],1.5)}
W.BOATS=Array.from({length:4},(_,i)=>({a:i*1.62+.3,c:[0xf0c04a,0x5fb0d0,0xe0607a,0x7fc08a][i]}));W.boatAt=(b,t)=>{const a=b.a+t*.026,k=.66+.09*Math.sin(t*.031+b.a*5),[x,z]=ring(a*180/Math.PI,k),[x2,z2]=ring(a*180/Math.PI+3,.66+.09*Math.sin((t+2)*.031+b.a*5));return[x,z,Math.atan2(z2-z,x2-x)]};
// the island: a willow, and a woman in bronze who has a pigeon on her head
{const x=138.5,z=61.5,y=F0;B(x-1.6,y,z-.35,x-1.2,y+3,z+.35,0x7b6a50);for(let i=0;i<9;i++){const a=i*2.4,r=i?1.5:0;deco(x-1.4+Math.cos(a)*r-1,y+3-(i%3)*.2,z+Math.sin(a)*r-1,x-1.4+Math.cos(a)*r+1,y+4.2,z+Math.sin(a)*r+1,[0x9ab85a,0x88a84f,0xa8c468][i%3],{leaf:1})}for(let i=0;i<34;i++){const a=i*.77,r=1.7+(i%4)*.3,u=x-1.4+Math.cos(a)*r,v=z+Math.sin(a)*r;deco(u-.05,y+rr(.5,1.6),v-.05,u+.05,y+3.2,v+.05,pick([0x9ab85a,0x88a84f,0xa8c468]),NS)}
 const X=140.6,Z=60.2,q=(a,b,c,d,e,f,k=BR)=>deco(X+a,y+c,Z+e,X+b,y+d,Z+f,k,NS);B(X-.4,y,Z-.4,X+.4,y+.55,Z+.4,STONE);q(-.17,.17,.55,1.35,-.2,.2);q(-.13,.13,1.35,1.95,-.19,.19);q(-.1,.12,1.98,2.24,-.1,.1);q(-.14,.05,2.05,2.32,-.13,.13,BRD);q(.05,.3,1.62,1.72,-.17,-.07);q(.05,.26,1.5,1.6,.07,.17);q(-.1,.12,2.32,2.44,-.06,.06,0x8a8f98);q(.1,.17,2.4,2.5,-.035,.035,0x5a606a);L(X,F0,Z+.9,['She\'s looking for something in the water. She\'s been looking since 1931, it says.','The pigeon isn\'t part of it. It just always is.'],1.6)}

/* ---------- a cart, tables, the dogs' corner, roses ---------- */
B(119.6,F0+.3,38.9,121.2,F0+1.05,39.9,0xf6efe0,{nocam:1});deco(119.6,F0+.5,38.88,121.2,F0+.8,39.92,0xe0607a);for(const x of[119.8,120.8])deco(x,F0,38.85,x+.12,F0+.5,39.35,0x2b2a31);for(let i=0;i<6;i++)deco(119.3+i*.37,F0+2.15,38.4,119.67+i*.37,F0+2.25,40.4,i%2?0xf6efe0:0x5fb0d0);deco(120.36,F0+1.05,39.35,120.44,F0+2.15,39.45,0x9aa3a6);for(let i=0;i<4;i++)deco(121.2,F0+.42+i*.14,39+i*.18,121.22,F0+.52+i*.14,39.14+i*.18,[0xf0c04a,0x7fc08a,0xe8823a,0xd9546a][i],NS);
for(const[x,z]of[[128,99.5],[137.6,101],[142.5,97.4]]){B(x-.9,F0+.68,z-.4,x+.9,F0+.76,z+.4,0xa9714a,{nocam:1});for(const s of[-1,1])B(x-.9,F0+.38,z+s*.72-.14,x+.9,F0+.44,z+s*.72+.14,0xa9714a,{nocam:1});for(const u of[-.6,.5])deco(x+u,F0,z-.6,x+u+.1,F0+.68,z+.6,0x8a5a3a);seat('pic'+x,x-.3,z+.72,F0,3,.44);seat('picb'+x,x+.4,z-.72,F0,1,.44)}
{const f=(ax,a,b,t)=>rail(ax,a,b,t,F0,0x5a666a);f('z',88.6,109.6,95.2);f('z',88.6,109.6,119);f('x',95.2,119,109.6);f('x',95.2,103,88.6);f('x',105,119,88.6);for(const[a,b,c,d]of[[95.1,95.3,88.6,109.6],[118.9,119.1,88.6,109.6],[95.2,119,109.5,109.7],[95.2,103,88.5,88.7],[105,119,88.5,88.7]])stop(a,b,c,d,F0,F0+1.5);deco(96,F0-.005,89.4,118.4,F0+.006,109,0xb9a878,{cell:2.4,ground:1});bench(101,104.6,F0,3,0xa9714a,{},'dog1');bench(113.6,104.6,F0,3,0xa9714a,{},'dog2');for(const[x,z]of[[107,95],[112.6,100.4]])B(x-.5,F0,z-.5,x+.5,F0+.5,z+.5,0x8a6a48,{nocam:1});deco(98.6,F0,92,99.2,F0+.12,92.6,0x5f9aa0);deco(104.9,F0+1,88.52,105.7,F0+1.6,88.58,0xf1e6cb);
 L(105.4,F0,87.6,['"DOGS: please keep your people under control."','A list, in felt pen, of who comes in the mornings. "Biscuit. Duke. Mrs. Whippet. The other Duke. Beans." It\'s only the dogs.'],1.5)}
for(let i=0;i<4;i++)for(let j=0;j<3;j++){const x=157.5+i*2.6,z=95+j*3.6;B(x-.9,F0,z-1.1,x+.9,F0+.12,z+1.1,0x6b5138,{nocam:1,ground:1});for(let k=0;k<9;k++){const u=x+rr(-.75,.75),v=z+rr(-.95,.95),h=rr(.4,.85);deco(u-.12,F0+.1,v-.12,u+.12,F0+h,v+.12,pick([0x4f8a4a,0x3f7345]),NS);deco(u-.08,F0+h,v-.08,u+.08,F0+h+.13,v+.08,[0xc9304a,0xf2c0c0,0xf6f0e2,0xf0c04a][(i+j)%4],NS)}}bench(153.8,99,F0,0,0xa9714a,{},'rose1');L(156.4,F0,96.6,['"Papa Emile." "Second Tuesday." "Mrs. Oduya\'s Mistake." They\'ve all got names, on little tin tags.','One tag has no rose with it. "Give it a year," it says.'],1.6);
for(const[i,a]of[[0,20],[1,65],[2,110],[3,160],[4,200],[5,250],[6,290],[7,340]].map(([i,a])=>[i,a])){const[x,z]=ring(a,1.12),t=(a+360)%360,f=t<45||t>=315?2:t<135?3:t<225?0:1;bench(x,z,F0,f,0xa9714a,{},'lake'+i)}

/* ---------- trees, and a lot of grass with nobody on it ---------- */
{const T=[];const ok=(x,z,m)=>near(x,z)>1.9&&lake(x,z)>1.3&&!(x>93&&x<108.6&&z>25&&z<43)&&!(x>147&&x<169&&z>21&&z<46)&&!(x>94&&x<120&&z>87&&z<111)&&!(x>108&&x<113.5&&z>65&&z<71)&&!(x>155&&x<170&&z>92&&z<106)&&!(x>122&&x<148&&z>21&&z<40&&hyp(x-135,z-30)<9.5)&&!(x>126&&x<145&&z>95&&z<104)&&hyp(x-113,z-28.6)>5&&!(x>106&&x<121&&z<38)&&hyp(x-120.4,z-39.4)>2.4&&T.every(q=>hyp(q[0]-x,q[1]-z)>m);
 for(let i=0;i<900&&T.length<46;i++){const x=rr(94.5,169),z=rr(22,108.5);if(ok(x,z,5.6))T.push([x,z])}
 T.forEach(([x,z],i)=>{const n=BOX.length;tree(x,z,rr(.95,1.55),F0,rr(.3,1));if(i%6===1){const c=[0x9a7fc9,0x8a6fb9,0xb098d9];for(let k=n,j=0;k<BOX.length;k++)if(BOX[k].leaf)BOX[k].c=c[j++%3];for(let k=0;k<26;k++){const u=x+rr(-2,2),v=z+rr(-2,2);if(lake(u,v)>1.03)deco(u,F0,v,u+.1,F0+.014,v+.1,pick(c),NS)}}});W.TREES=T.length;
 for(let i=0;i<260;i++){const x=rr(93,170),z=rr(21,109);if(near(x,z)<1.4||lake(x,z)<1.03||x>94&&x<120&&z>87||x>149&&x<167&&z<43||x>94&&x<107&&z>26&&z<41)continue;const h=rr(.08,.22);deco(x,F0,z,x+.05,F0+h,z+.05,0x5f9a4a,NS);if(i%3===0)deco(x-.03,F0+h,z-.03,x+.08,F0+h+.07,z+.08,pick([0xf6f0e2,0xf0c04a,0xe0a0c0]),NS)}
 for(let i=0;i<120;i++){const a=rr(0,360),[x,z]=ring(a,rr(.96,1.01));if(a>145&&a<175)continue;const h=rr(.5,1.1);deco(x,-.3,z,x+.035,F0+h,z+.035,pick([0x7f9a4a,0x6f8c44,0x93a85a]),NS)}}
// a blanket, put down by somebody who's gone to look for a cup
deco(134,F0,29.4,135.9,F0+.02,31,0xc9503f);for(let i=0;i<3;i++)deco(134.2+i*.6,F0+.02,29.4,134.45+i*.6,F0+.026,31,0xf1e6cb,NS);deco(135.2,F0+.02,29.8,135.7,F0+.3,30.1,0xb98b5e,NS);deco(134.5,F0+.02,30.4,134.62,F0+.14,30.52,0xf6f0e2,NS);L(135,F0,31.4,'A blanket, a basket, one cup. There\'s a dent in the grass beside it where somebody\'s been lying on their back.',1.5);

/* ---------- names, ends and places to stand ---------- */
OUT.unshift({id:'court2',say:'by the ball court',x0:149,x1:167.4,z0:21,z1:44.6,y0:-1,y1:6},{id:'dogs',say:'in the dogs\' corner',x0:95,x1:119.2,z0:88,z1:110,y0:-1,y1:5},{id:'swings',say:'by the swings',x0:94,x1:108,z0:25,z1:42,y0:-1,y1:5},{id:'lake',say:'by the lake',x0:104,x1:166,z0:41,z1:88,y0:-3,y1:6},{id:'footbridge',say:'on the footbridge',x0:74,x1:92.4,z0:50.8,z1:53.4,y0:-1,y1:4},{id:'lakepark',say:'in the park with the lake',x0:92,x1:171,z0:20,z1:111,y0:-3,y1:9});
W.ENDS.forEach(e=>{if(e.id==='down')e.r=[60,92,0,80];else if(e.id==='east')e.r=[90,150,-25,7.2]});
const g0=W.gone;W.gone=(x,z)=>x>116&&z>-60&&(z>7.5?x>171.5||z>111.5:true)||(x<=116||z<=-60)&&g0(x,z);
const S={};const put=(k,n,x,z,f,p='stand',h)=>S[k]=h?['p_'+n,x,z,f,p,h]:['p_'+n,x,z,f,p];
put('ho1','ct2',153.6,30.6,320,'hoops');put('ho2','ct1',158.4,33.6,268,'hoops');put('ho3','ct1',162.4,30.2,220,'hoops');put('ho4','ct2',156,28.2,302,'hoops');put('hosit','ct0',150.9,43.7,270,'sit',.42);put('hosit2','ct0',152.3,43.7,270,'sit',.42);
for(let i=0;i<3;i++)put('sw'+i,'pg1',98.4,30.2+i*1.8,0,'swing',.55);put('swpush','pg1',97,32,0);put('sand','pg2',96.4,40.2,270);put('plsit','pg1',101.4,28,90,'sit',.46);put('bearnose','pg3',101.4,43.3,180);
put('boatdesk','rg6',111,69.7,90);put('boatdock','rg5',114,71.6,0);put('boatrope','rg5',116.6,71.4,0);
put('cartA','g7',120.2,40.5,270,'work');put('cartB','rg3',131,88.4,60);put('cartC','pg2',106,42.6,200);
put('dga','dg2',110.4,97,200);put('dgb','dg2',108.4,99.4,20);put('dgc','dg3',100.6,99,320);put('dgsit','dg2',113.6,104.6,270,'sit',.46);put('dgsit2','dg3',101,104.6,270,'sit',.46);
for(const[i,a]of[[0,20],[1,65],[2,110],[3,160],[4,200],[5,250],[6,290],[7,340]]){const[x,z]=ring(a,1.12),t=a,f=t<45||t>=315?180:t<135?270:t<225?0:90;put('lk'+i,'rg'+Math.round(a/30)%12,x,z,f,'sit',.46)}
for(const i of[0,3,6,9]){const[x,z]=ring(i*30+8,1.07),a=i*30;put('duck'+i,'rg'+i,x,z,(a+180)%360,'lean')}
for(let i=0;i<12;i+=2){const p=pt['rg'+i];S['lap'+i]=['p_rg'+i,p[0]+.05,p[1],(i*30+90)%360,'stand']}
put('kite','g7',133.6,33.4,300,'fish');put('nap','g7',137.2,28.6,90,'sit',.06);put('gateA','g2',110.2,17.8,60);put('horseA','g3',114.6,25.2,130);put('rose','ro1',156.2,97,20,'work');put('picsit','so1',127.7,100.22,270,'sit',.44);put('picsit2','so1',128.4,98.78,90,'sit',.44);put('brlean','br1',84,53,90,'lean');put('eaA','ea1',167.6,64,0);
for(const k in S)if(SPOTS[k])throw Error('place used twice '+k);Object.assign(SPOTS,S);
for(const k in PQ)if(!/br|dg|ct|g[1267]$/.test(k))W.WIDE.add(k);
(W.GO=W.GO||[]).push(['The square',-44,38.4,3.9],['The market',24,42,1.57],['The lake',113,22,1.57]);

/* ================= who is about ================= */
const who=(id,name,look,pace,day,o={})=>W.MORE.push(Object.assign({id,name,park:1,look,pace,day},o)),walk=(id,name,look,pace,day,o={})=>who(id,name,look,pace,day,Object.assign({pass:1},o));
const H=[0x2b211d,0x191516,0x6b5138,0x8a4a2c,0xb9b2aa,0x4a3a2c],K=[0xe3b48f,0xb97c56,0x6b4531,0xf0cbb0,0xc98f67,0x9a6544];
who('marlon','Marlon',{skin:K[2],hair:H[1],top:0x4f8f9a,legs:0xd9c6a0,style:'beard',cap:0xf1ece0,h:1.05},1.05,{morning:[['boatrope',50],['boatdesk',60]],noon:[['boatdesk',90],['boatdock',40]],afternoon:[['boatdock',50],['boatdesk',90]],evening:[['boatrope',60],['boatdock',50]],night:[['goneSE',90],['goneSE',60]]});
who('pilar','Pilar',{skin:K[1],hair:H[1],top:0xf6f0e2,legs:0x4a4550,apron:0xe0607a,style:'tail',cap:0xe8b84a,h:.94},.95,{morning:[['goneSE',90],['cartA',60]],noon:[['cartA',120],['cartA',90]],afternoon:[['cartA',120],['lk5',40]],evening:[['cartA',90],['lk4',40]],night:[['goneSE',90],['goneSE',60]]});
who('delia','Delia',{skin:K[3],hair:H[4],top:0x7a9a6a,legs:0x4a5a6a,style:'short',coat:1,h:.97},1.1,{morning:[['dga',120],['dgsit',60]],noon:[['lk3',50],['goneSE',90]],afternoon:[['dgb',90],['dgsit',60]],evening:[['lap4',30],['lk2',60]],night:[['goneSE',90],['goneSE',60]]},{dog:0xc9a06a});
who('oz','Oz',{skin:K[5],hair:H[4],top:0xb0503f,legs:0x35373f,style:'afro',h:.99},1.35,{morning:[['lap0',4],['lap10',4],['lap8',4],['lap6',4],['lap4',4],['lap2',4]],noon:[['lk6',90],['cartC',30]],afternoon:[['lap0',4],['lap10',4],['lap8',4],['lap6',4],['lap4',4],['lap2',4]],evening:[['lk0',90],['brlean',50]],night:[['goneSE',90],['goneSE',60]]});
walk('h1','Someone who wants the ball',{skin:K[2],hair:H[1],top:0xe8b84a,legs:0x35506b,style:'short',h:1.09},1.5,{morning:[['goneSE',60],['gateA',30]],noon:[['ho1',200],['hosit',30]],afternoon:[['ho1',220],['hosit',26]],evening:[['ho1',240],['hosit',26]],night:[['ho1',120],['goneSE',60]]});
walk('h2','Someone calling the score',{skin:K[0],hair:H[2],top:0xf1ece0,legs:0x8c3b45,style:'tail',h:1.0},1.5,{morning:[['goneSE',60],['lk7',40]],noon:[['ho2',180],['hosit2',30]],afternoon:[['ho2',200],['hosit2',24]],evening:[['ho2',240],['hosit2',24]],night:[['goneSE',60],['goneSE',60]]});
walk('h3','Someone in long shorts',{skin:K[4],hair:H[0],top:0x3f7a8c,legs:0x23252c,style:'short',cap:0x23252c,h:1.05},1.5,{morning:[['ho3',160],['hosit',40]],noon:[['ho3',200],['cartA',20]],afternoon:[['ho3',220],['lap10',20]],evening:[['ho3',240],['hosit',20]],night:[['ho3',120],['goneSE',60]]});
walk('h4','The one who never misses',{skin:K[5],hair:H[4],top:0x8a8f98,legs:0x4a4a50,style:'short',glasses:1,h:.98},1.3,{morning:[['ho4',180],['ho4',90]],noon:[['ho4',160],['hosit2',40]],afternoon:[['ho4',180],['hosit2',40]],evening:[['goneSE',60],['goneSE',60]],night:[['goneSE',60],['goneSE',60]]});
walk('k1','A kid going very high',{skin:K[1],hair:H[1],top:0xf08a4a,legs:0x3f6f93,style:'tail',h:.7},1.8,{morning:[['goneSE',60],['sw0',60]],noon:[['sw0',120],['sand',30]],afternoon:[['sw0',160],['bearnose',8]],evening:[['sw0',80],['cartA',20]],night:[['goneSE',60],['goneSE',60]]});
walk('k2','A kid waiting to be pushed',{skin:K[3],hair:H[3],top:0x7fb0d0,legs:0x6a4a6a,style:'long',h:.66},1.7,{morning:[['goneSE',60],['goneSE',50]],noon:[['sw2',120],['bearnose',10]],afternoon:[['sw2',140],['sand',40]],evening:[['bearnose',12],['goneSE',60]],night:[['goneSE',60],['goneSE',60]]});
walk('k3','Somebody\'s father',{skin:K[3],hair:H[3],top:0x5f6f5a,legs:0x4a4038,style:'beard',h:1.04},1.3,{morning:[['goneSE',60],['goneSE',50]],noon:[['swpush',120],['plsit',40]],afternoon:[['plsit',120],['swpush',60]],evening:[['gateA',20],['goneSE',60]],night:[['goneSE',60],['goneSE',60]]});
walk('kf','Someone with a kite',{skin:K[0],hair:H[1],top:0x6a4f8a,legs:0xc9b489,style:'long',h:1.0},1.3,{morning:[['goneSE',60],['goneSE',60]],noon:[['kite',200],['lk6',30]],afternoon:[['kite',240],['cartA',20]],evening:[['kite',60],['goneSE',60]],night:[['goneSE',60],['goneSE',60]]});
walk('rn','A runner',{skin:K[2],hair:H[1],top:0x7fe0a0,legs:0x23252c,style:'tail',h:1.02},3.3,{morning:[['lap2',2],['lap4',2],['lap6',2],['lap8',2],['lap10',2],['lap0',2]],noon:[['goneSE',60],['goneSE',60]],afternoon:[['brlean',20],['goneSE',60]],evening:[['lap2',2],['lap4',2],['lap6',2],['lap8',2],['lap10',2],['lap0',2]],night:[['goneSE',60],['goneSE',60]]});
walk('dw','Someone with two leads and one dog',{skin:K[4],hair:H[2],top:0xd9b45f,legs:0x35506b,style:'bun',h:.98},1.25,{morning:[['dgc',140],['dgsit2',60]],noon:[['goneSE',60],['goneSE',60]],afternoon:[['dgsit2',90],['dgc',60]],evening:[['lap8',20],['goneSE',60]],night:[['goneSE',60],['goneSE',60]]},{dog:0xf1ece0});
walk('np','Someone lying on the grass',{skin:K[1],hair:H[5],top:0x9cc3c9,legs:0x6a5a4a,style:'short',h:1.0},1.1,{morning:[['goneSE',60],['goneSE',60]],noon:[['nap',240],['cartA',16]],afternoon:[['nap',240],['lk7',40]],evening:[['picsit',60],['goneSE',60]],night:[['goneSE',60],['goneSE',60]]});
if(typeof module!=='undefined')module.exports=W;
})(typeof window!=='undefined'?window:globalThis);
