// The lie of the land over the whole map: LAND(x,z) is how high the ground is. Flat under the city but for one hill, fields that roll, hills, a ridge,
// mountains north and east, the sea south, a river valley that opens as you go up it, and the step the town of Stair stands on. After net.js, before city.js
(function(root){
'use strict';
const W=root.WORLD,NET=root.NET;if(!NET)return;const hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)},sin=Math.sin;
const un=a=>{const o=[];let x=0,z=0;for(let i=0;i<a.length;i+=2){x+=a[i];z+=a[i+1];o.push([x/10,z/10])}return o};
const CITY=un(NET.city),TOWNS=NET.towns.map(un),RIVER=un(NET.river),SHORE=un(NET.shore),ROADS={};for(const k in NET.roads)ROADS[k]=un(NET.roads[k]);
const SEA=-3.42,NECK=-4.72;// where the water lies; the deepest you can stand in it with your head out
/* the roads end where something real ends them: the ferry landing, the broken bridge, the tunnel, the rockslide, the drifts */
{const cut=(k,f)=>{const o=[];const r=ROADS[k];for(let i=0;i+1<r.length;i++){const a=r[i],b=r[i+1],n=Math.max(1,Math.round(hyp(b[0]-a[0],b[1]-a[1])/6));for(let j=0;j<n;j++)o.push([lerp(a[0],b[0],j/n),lerp(a[1],b[1],j/n)])}o.push(r[r.length-1]);ROADS[k]=o.filter(f)};
 cut('shore',p=>p[0]>-1652&&p[0]<1668);cut('north',p=>p[0]>-1652);cut('river',p=>p[1]>-2336)}
// how far outside an outline a point is (less than 0 inside). Far from the line it's read off a grid of 8 m squares that fills in as it's asked; near the line it's worked out
const inside=(r,x,z)=>{let k=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const[a,b]=r[i],[c,d]=r[j];if(b>z!==d>z&&x<(c-a)*(z-b)/(d-b)+a)k=!k}return k};
const segD=(x,z,a,b)=>{const u=b[0]-a[0],v=b[1]-a[1],t=clamp(((x-a[0])*u+(z-a[1])*v)/(u*u+v*v||1),0,1);return hyp(x-a[0]-u*t,z-a[1]-v*t)};
const field=(r,reach)=>{let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const[x,z]of r){x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)}x0-=reach;z0-=reach;x1+=reach;z1+=reach;const k=(i,j)=>i*4096+j,
 sort=(S,R)=>{const m=new Map();for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length];for(let p=Math.floor((Math.min(a[0],b[0])-R)/S);p<=Math.floor((Math.max(a[0],b[0])+R)/S);p++)for(let q=Math.floor((Math.min(a[1],b[1])-R)/S);q<=Math.floor((Math.max(a[1],b[1])+R)/S);q++){const c=k(p,q);(m.get(c)||m.set(c,[]).get(c)).push([a,b])}}return(x,z)=>{let d=R;const L=m.get(k(Math.floor(x/S),Math.floor(z/S)));if(L)for(let i=0;i<L.length;i++){const e=segD(x,z,L[i][0],L[i][1]);if(e<d)d=e}return d}},wide=sort(24,reach),close=sort(10,26),
 // which side of the line: only the pieces that cross this row count
 rows=new Map();for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length];for(let q=Math.floor(Math.min(a[1],b[1])/6);q<=Math.floor(Math.max(a[1],b[1])/6);q++)(rows.get(q)||rows.set(q,[]).get(q)).push([a,b])}
 const inR=(x,z)=>{let k=false;const L=rows.get(Math.floor(z/6));if(L)for(let i=0;i<L.length;i++){const a=L[i][0],b=L[i][1];if(a[1]>z!==b[1]>z&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])k=!k}return k};
 const Q=8,nx=Math.ceil((x1-x0)/Q)+2,nz=Math.ceil((z1-z0)/Q)+2,G=new Float32Array(nx*nz).fill(1e6),at=(i,j)=>{const n=j*nx+i;let v=G[n];if(v>9e5){const x=x0+i*Q,z=z0+j*Q;v=wide(x,z);G[n]=v=inR(x,z)?-v:v}return v};
 return(x,z)=>{if(x<x0||x>x1||z<z0||z>z1)return reach;const u=(x-x0)/Q,v=(z-z0)/Q,i=Math.floor(u),j=Math.floor(v),a=at(i,j),b=at(i+1,j),c=at(i,j+1),d=at(i+1,j+1);if(Math.min(Math.abs(a),Math.abs(b),Math.abs(c),Math.abs(d))<14||a>0!==d>0||b>0!==c>0||a>0!==b>0){const e=close(x,z);return inR(x,z)?-e:e}return lerp(lerp(a,b,u-i),lerp(c,d,u-i),v-j)}};
const cityD=field(CITY,90),townD=TOWNS.map(t=>field(t,60));
// the beach east of the river is wider than the plan had it
const shoreZ=x=>{const i=clamp((x+1750)/10,0,SHORE.length-1.001),k=Math.floor(i);return lerp(SHORE[k][1],SHORE[k+1][1],i-k)+34*smooth((x-182)/50)*smooth((900-x)/160)};
const riverAt=z=>{if(z>=RIVER[0][1])return RIVER[0][0];let lo=0,hi=RIVER.length-1;if(z<=RIVER[hi][1])return null;while(hi-lo>1){const m=(lo+hi)>>1;if(RIVER[m][1]>=z)lo=m;else hi=m}const a=RIVER[lo],b=RIVER[hi];return lerp(a[0],b[0],(a[1]-z)/(a[1]-b[1]||1))};
const riverS=(x,z)=>{const a=riverAt(z);if(a===null){const e=RIVER[RIVER.length-1];return x-e[0]}const p=riverAt(z-2),q=riverAt(z+2),s=((p===null?a:p)-(q===null?a:q))/4;return(x-a)/hyp(1,s)},// less than 0 on the west bank
 riverD=(x,z)=>{if(riverAt(z)===null)return hyp(x-RIVER[RIVER.length-1][0],z-RIVER[RIVER.length-1][1]);return Math.abs(riverS(x,z))};
/* the city's own hill */
const HILL={x:-60,z:-565,a:150,b:118,h:19};
const cityHill=(x,z)=>{const u=(x-HILL.x)/(x>HILL.x?106:HILL.a),v=(z-HILL.z)/HILL.b,q=u*u+v*v;if(q>=1)return 0;const k=1-q;return HILL.h*k*k*(1-.12*sin(x*.045+z*.03))};
/* hills and mountains: [x,z,half width,half depth,height] */
const TOPS=[[700,-1500,330,520,118],[1000,-1950,420,330,122],[-330,-1750,420,260,74],[830,-480,120,240,52],[1100,-480,200,170,44],[-1450,-650,230,330,58],[-90,-2300,520,170,96],[1700,-1500,190,560,130],[1760,-420,150,330,72],[-1980,-1450,190,700,96],[560,-2330,300,150,110],[-820,-2280,480,190,82],[-1990,-300,200,420,54]];
const roll=(x,z)=>1.9*(sin(x/71+z/133)+sin(z/59-x/170+1.3)+.6*sin(x/31+2.2)+.6*sin(z/27+.4));
const PLAT={y:8.72,z:-1901};// the step Stair stands on
/* the ends of the land. West: a wide water with cliffs on its far side. East and north: walls of rock too steep to climb. Nothing stops there, it only gets steeper */
const estW=z=>-1668+20*sin(z/95)+9*sin(z/37),// the near bank
 estX=z=>estW(z)-lerp(48,235,smooth((z+1180)/1050))-10*sin(z/61);// the foot of the far cliffs
const rimE=(x,z)=>x-(1664+20*sin(z/85)+9*sin(z/31)),rimN=(x,z)=>-2262+17*sin(x/90)+8*sin(x/37)-z;
const wild=(x,z)=>{let h=2.4+roll(x,z);const vale=lerp(1,.05+.95*smooth((Math.abs(x-250-40*sin(z/210))-95)/250),smooth((-850-z)/250)*smooth((z+2190)/130));let bump=0;for(const[a,b,r,s,t]of TOPS){const u=(x-a)/r,v=(z-b)/s,q=u*u+v*v;if(q<5)h+=vale*t*Math.exp(-q*1.15)*(1+(bump||(bump=1),.09*sin(x/83+z/117+a)+.06*sin(z/61-x/97+b)+.02*sin(x/29-z/41)))}
 // the step: a steep edge that runs across the valley, higher ground behind it
 const w=smooth((640-Math.abs(x-300))/220);if(w>0&&z<PLAT.z+130&&z>-2250){const k=smooth((PLAT.z-z)/15+.5*sin(x/19)*.35);h=lerp(h,lerp(Math.min(h,3.4),Math.max(PLAT.y,PLAT.y+(h-6)*.55*smooth((PLAT.z-150-z)/160)),k),w*smooth((z+2250)/140)*smooth((PLAT.z+130-z)/110))}
 const e=rimE(x,z);if(e>0)h+=78*smooth(e/86)*(1+.12*sin(z/47)+.05*sin(z/17));const n=rimN(x,z);if(n>0)h+=74*smooth(n/82)*(1+.12*sin(x/53)+.05*sin(x/19));
 return h};
/* ---------- places that need level ground: [name, x, z, how far it is level, how far it takes to join the rest, (height)] ---------- */
const PADS=[
 ['ballpark',726,-725,64,46,1.6], // cut level into the foot of the hills
 // north, near the city and along the north road
 ['dairy',-668,-1012,30,22],['cabbage',-392,-985,20,16],['bees',-238,-935,13,12],['plum',-312,-1128,20,18],['dove',-800,-905,17,15],['windmill',-905,-1002,15,26],
 ['gas',-728,-1141,14,12],['drivein',-868,-1118,46,20],['horses',-1048,-1318,32,20],['cattle',-1158,-1212,34,20],['swallows',-958,-1282,20,16],['fallen',-1262,-1392,17,16],
 // west
 ['grain',-1012,-128,34,22],['wind',-1168,-398,16,16],['vines',-1238,-545,20,20],['sheep',-1012,-806,20,18],['tobacco',-918,-338,24,18],['west',-1478,-128,15,16],['mast',-1452,-648,11,20],
 // south
 ['potato',-962,42,20,16],['keeper',-918,316,9,12],['weed',-1078,262,14,14],['nets',-742,548,14,14],['ferry',-1636,214,9,10],
 // between the river and the river road, and the hills behind
 ['silo',262,-902,24,18],['flowers',318,-812,15,14],['duck',192,-812,11,12],['weir',18,-1206,13,10],['chapel',226,-1092,12,24],['smoke',322,-1262,13,14],['hunter',452,-1392,7,11],
 ['lookout',-338,-1742,8,20],['shepherd',-905,-1722,9,14],['tarnhut',-512,-1898,9,12],
 // east
 ['sawmill',968,-908,30,20],['ridge',1068,-792,14,14],['orange',905,-112,20,16],['dune',1066,-52,11,12],['valley',1172,-262,22,18],['goats',1452,-262,15,16],['terrace',1398,-572,20,20],['last',1398,-1152,22,18],['light',1636,34,12,18],['quarry',1214,-1748,44,16,33],['under',-902,333,5,30,.45]
];
const padG=new Map(),pk=(i,j)=>i*4096+j;
/* the west water, the sea and its beach */
const quay=x=>x<19.2&&x>-396;// here the city comes right down to the sea: a stone quay
const coast=(x,z,h,c)=>{const s=shoreZ(x)-z;if(s<150){if(quay(x)&&c<40){if(s<=-2.5)return -4.6;if(s<=0)return 0}const b=s>0?lerp(-3.3,h,smooth(s/110+.02)):-3.3+s*.07;if(c<90){if(quay(x)&&s>0&&c<40)h=lerp(0,b,smooth((c-22)/18));else{const t=s>0?Math.pow(s/(s+Math.max(c,0)+.01),.85):0,d=s>0?lerp(-3.3,cityHill(x,z),t):b;h=lerp(d,b,smooth((c-30)/60))}}else h=b;
  const e=rimE(x,z);if(e>0&&s>-60&&s<110)h=Math.max(h,lerp(h,2+74*smooth(e/60),smooth((s+34)/30)*(1-smooth((s-60)/50))));if(h<NECK)h=NECK}
 return h};
const west=(x,z,h)=>{const e=estW(z);if(x>e+90)return h;if(x>e)return lerp(-2.7,h,smooth((x-e)/(z<-900?44:88)));const n=smooth((-2285-z)/60)*46;let b=lerp(-2.7,NECK,smooth((e-x)/11));const f=estX(z)-x;if(f>0&&z<560+20*sin(x/23))b=lerp(NECK,(z<-900?52:34)+roll(x,z)*2+Math.max(0,h-12)*.5,smooth(f/34)*smooth((580-z)/60));return Math.max(b,n?lerp(NECK,n,smooth((-2285-z)/60)):-99)};
const raw0=(x,z)=>{const c=cityD(x,z);if(c<=0)return cityHill(x,z);let h=wild(x,z);const s=shoreZ(x)-z;if(s<150)h=coast(x,z,h,c);h=west(x,z,h);
 for(let i=0;i<TOWNS.length;i++){const d=townD[i](x,z);if(d<60){const f=[PLAT.y,1.1,4.2][i],l=i===1?Math.min(f,Math.max(-1,s/28)):f+(i===0?Math.max(0,-z-1985)*.055:roll(x,z)*.35);h=lerp(l,h,smooth((d-4)/54))}}
 return c<90&&s>=150?lerp(cityHill(x,z),h,smooth((c-3)/80)):h};
for(const p of PADS){if(p[5]===undefined)p[5]=raw0(p[1],p[2]);const R=p[3]+p[4];for(let i=Math.floor((p[1]-R)/64);i<=Math.floor((p[1]+R)/64);i++)for(let j=Math.floor((p[2]-R)/64);j<=Math.floor((p[2]+R)/64);j++){const k=pk(i,j);(padG.get(k)||padG.set(k,[]).get(k)).push(p)}}
const pads=(x,z,h)=>{const L=padG.get(pk(Math.floor(x/64),Math.floor(z/64)));if(L)for(const p of L){const d=hyp(x-p[1],z-p[2]);if(d<p[3]+p[4])h=lerp(p[5],h,smooth((d-p[3])/p[4]))}return h};
// inside the city the ground is the city's own: a level place just outside it (the ballpark) only begins at its edge, so the road out goes up with the ground
const raw=(x,z)=>{const h=raw0(x,z),c=cityD(x,z);if(c<=0)return h;const p=pads(x,z,h);return c<14?lerp(h,p,smooth(c/14)):p};
/* ---------- lines on the land: roads, the railway, streams, paths. Each is cut into short pieces that know how high they lie ---------- */
const TR=un(NET.train);
const resample=(r,S)=>{const P=[];for(let i=0;i+1<r.length;i++){const a=r[i],b=r[i+1],n=Math.max(1,Math.round(hyp(b[0]-a[0],b[1]-a[1])/S));for(let j=0;j<n;j++)P.push([lerp(a[0],b[0],j/n),lerp(a[1],b[1],j/n)])}P.push(r[r.length-1].slice());return P};
const curve=(p,S=5)=>{const q=[p[0],...p,p[p.length-1]],r=[];for(let i=1;i<q.length-2;i++){const[a,b,c,d]=[q[i-1],q[i],q[i+1],q[i+2]],n=Math.max(1,Math.round(hyp(c[0]-b[0],c[1]-b[1])/S));for(let k=0;k<n;k++){const t=k/n,f=j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t);r.push([f(0),f(1)])}}r.push(p[p.length-1].slice());return r};
const LG=16;function Lines(reach){const G=new Map(),L={};return{L,G,add(id,P,o){let s=0;P.forEach((p,i)=>{if(i)s+=hyp(p[0]-P[i-1][0],p[1]-P[i-1][1]);p[3]=s});L[id]=Object.assign({id,P,len:s},o);for(let i=0;i+1<P.length;i++){const a=P[i],b=P[i+1],e={a,b,l:L[id],i};for(let p=Math.floor((Math.min(a[0],b[0])-reach)/LG);p<=Math.floor((Math.max(a[0],b[0])+reach)/LG);p++)for(let q=Math.floor((Math.min(a[1],b[1])-reach)/LG);q<=Math.floor((Math.max(a[1],b[1])+reach)/LG);q++){const k=pk(p,q);(G.get(k)||G.set(k,[]).get(k)).push(e)}}return L[id]},
 // the nearest one: how far (d), on which side (v, + is to the right of the way it runs), how high (y), how far along (s)
 near(x,z,not){const Q=G.get(pk(Math.floor(x/LG),Math.floor(z/LG)));if(!Q)return null;let best=null,m=reach*reach;for(const e of Q){if(e.l===not)continue;const a=e.a,b=e.b,u=b[0]-a[0],v=b[1]-a[1],l=u*u+v*v||1e-6,t=clamp(((x-a[0])*u+(z-a[1])*v)/l,0,1),dx=x-a[0]-u*t,dz=z-a[1]-v*t,d=dx*dx+dz*dz;if(d<m){m=d;best=e;NR.t=t;NR.v=(dx*-v+dz*u)/Math.sqrt(l)}}if(!best)return null;const a=best.a,b=best.b;return{d:Math.sqrt(m),v:NR.v,y:lerp(a[2],b[2],NR.t),s:lerp(a[3],b[3],NR.t),l:best.l,i:best.i,t:NR.t}},
 has(x,z){return G.has(pk(Math.floor(x/LG),Math.floor(z/LG)))}}}const NR={t:0,v:0};
const RL=Lines(26),RP={};
// a road is never steeper than about one in ten: where the hill is steeper than that it goes through it
const grade=(H,P,k)=>{for(let t=0;t<2;t++){for(let i=1;i<H.length;i++)H[i]=Math.min(H[i],H[i-1]+k*hyp(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));for(let i=H.length-2;i>=0;i--)H[i]=Math.min(H[i],H[i+1]+k*hyp(P[i][0]-P[i+1][0],P[i][1]-P[i+1][1]))}};
const ends=(p)=>Math.min(cityD(p[0],p[1]),...townD.map(f=>f(p[0],p[1])));
for(const k in ROADS){const P=RP[k]=resample(ROADS[k],6),R=P.map(p=>raw(p[0],p[1])),H=R.map(h=>Math.max(-.6,h));if(k==='shore')P.forEach((p,i)=>{if(p[0]<-1500)H[i]=Math.min(H[i],lerp(-2.9,2.2,smooth((p[0]+1650)/90)));if(p[0]>1600)H[i]=Math.min(H[i],8)});if(k==='north')P.forEach((p,i)=>{if(p[0]<-1535)H[i]=lerp(H[i],7.6,smooth((-1535-p[0])/78))});grade(H,P,k==='farm'?.085:.1);
 for(let t=0;t<2;t++){const G=H.slice();for(let i=0;i<P.length;i++){let s=0,n=0;for(let j=-5;j<=5;j++){const q=G[clamp(i+j,0,P.length-1)];s+=q;n++}H[i]=s/n}}
 P.forEach((p,i)=>{const t=ends(p);p[2]=t<0?R[i]:lerp(R[i],H[i],smooth(t/30))})}
{const A=RP.farm,b=RP.shore.reduce((m,p)=>hyp(p[0]-A[0][0],p[1]-A[0][1])<hyp(m[0]-A[0][0],m[1]-A[0][1])?p:m);for(let i=0;i<A.length&&i<14;i++)A[i][2]=lerp(b[2],A[i][2],smooth((i-2)/11))}
for(const k in RP)RL.add(k,RP[k],{w:k==='river'||k==='shore'||k==='north'||k==='ridge'?3.1:2.6});
/* where a road or the railway goes through a hill the sides are cut back */
const CUTS=Lines(104);for(const k in RP){const P=RP[k];let run=[];const end=()=>{if(run.length>1)CUTS.add(k+CUTS.G.size,run.map(p=>p.slice(0,3)),{});run=[]};for(const p of P){if(ends(p)>8&&raw(p[0],p[1])-p[2]>2.2)run.push(p);else end()}end()}
/* the railway from the city to the cannery town, on a bank of earth */
const RAILP=(()=>{const P=resample(TR.filter(p=>p[0]<-690&&p[0]>-1300),6).filter(p=>cityD(p[0],p[1])>-2&&townD[1](p[0],p[1])>-6);P.forEach(p=>p[2]=3.6);return P})();
const TL=Lines(24);TL.add('rail',RAILP,{});const GAPS=[338];// how far along the bank there's a way through under it
/* streams: they come down and never go up */
const STREAMS={};const SL=Lines(26);
const brook=(id,pts,w,to)=>{const P=curve(pts,5);let y=1e9;for(const p of P){const r=RL.near(p[0],p[1]);let h=raw(p[0],p[1]);if(r&&r.d<14)h=Math.min(h,r.y-.55);y=Math.min(y,h-.35);p[2]=y}for(let t=0;t<2;t++){const G=P.map(p=>p[2]);P.forEach((p,i)=>{let s=0;for(let j=-2;j<=2;j++)s+=G[clamp(i+j,0,P.length-1)];p[2]=s/5})}const n=P.length;P.forEach((p,i)=>p[2]=Math.max(to,lerp(to,p[2],smooth((n-1-i)/16)),-3.36));STREAMS[id]=SL.add(id,P,{w})};
brook('birch',[[-250,-1590],[-205,-1530],[-150,-1490],[-95,-1470],[-40,-1420],[10,-1405],[58,-1378],[110,-1384],[152,-1366]],1.1,-3.4);
brook('cold',[[640,-1330],[560,-1318],[500,-1335],[430,-1300],[370,-1312],[318,-1330],[262,-1322],[205,-1338],[172,-1330]],1.3,-3.4);
brook('long',[[-1290,-820],[-1330,-885],[-1392,-930],[-1440,-985],[-1520,-1000],[-1590,-1040],[-1672,-1046]],1.5,-3.4);
brook('ridge',[[960,-440],[968,-380],[940,-330],[962,-270],[930,-220],[948,-160],[930,-90],[952,-20],[935,40],[950,96]],1.2,-3.4);
brook('mill',[[-690,-1560],[-640,-1500],[-655,-1430],[-610,-1370],[-560,-1330],[-470,-1300],[-380,-1310],[-290,-1270],[-210,-1230],[-130,-1210],[-60,-1180],[10,-1150],[50,-1140]],1.3,-3.4);
/* ponds: [x,z,radius,how high the water lies] */
const PONDS=[['frogs',-742,-845,17],['hot',505,-1190,5.5],['tarn',-560,-1905,30],['cows',-1010,-1130,10],['quarry',1240,-1722,10]];
/* nearest road: how far, and how high it lies there */
const road=(x,z)=>{const r=RL.near(x,z);return r?[Math.min(24,r.d),r.y]:[24,0]};
const HX=W.HX||0,HZ=W.HZ||0,OLD=[40+HX,152+HX,-212+HZ,-70+HZ]; // the falls and the old part of Stair: built by hand, with their own ground
// where that ground really is: it's not a plain box
const inOld=(x,z)=>z>=-1972&&z<=-1830&&(z<-1906?x>=190&&x<=302:z<-1850?x>=194&&x<=300:z<-1838?x>=194&&x<=300:x>=242&&x<=300);
const oldEdge=(x,z)=>{// how high the hand built ground is at its rim, nearest to here
 if(z<-1904)return PLAT.y-.03;if(x<208)return 5.18;if(x<212)return 1.98;if(x<242)return null;if(x>=300)return lerp(6.38,1.28,smooth((z+1858)/16));if(x<268||z>-1849)return 1.28;if(x<276)return 3.38;return 6.38};
/* the river, once it's out of the city: first between its walls, then between banks. A strip along the west side is level enough for a path */
const WALL=-914,shelf=z=>lerp(-2.35,-2.82,smooth((-1780-z)/45));
// where the city's own river strip begins, by the end of the old river path: from the low path up to the street
const START=(x,z)=>{const k=smooth((-78.6-z)/9.2);if(x>92)return .1;if(x>79.8)return -4.4;const g=x<74?-1.74:x<77?lerp(-1.74,-2.82,(x-74)/3):-2.82;return lerp(lerp(g,.12,k),-4.4,smooth((x-78.4)/1.4))};
const steepS=(z,e)=>19+16*sin(z/103+e*1.9)+13*sin(z/47+e);// how far the bank takes to rise, on each side
const bank=(x,z,h)=>{const v=riverS(x,z),r=Math.abs(v),e=v<0?-1:1;if(r>76)return h;const n=smooth((WALL-z)/34);let c=0;
 if(n<1){c=r<(n>0?7.1:6.1)?(n>0?lerp(-4.4,.13,smooth((r-4.7)/2.4)):-4.4):lerp(.13,h,Math.max(smooth((r-17)/40),r<8.6?0:(r-8.6)/(r-8.6+Math.max(0,cityD(x,z))+.01)));if(n<=0)return c}
 const y=shelf(z),q=r<13.6?y:lerp(y,h,smooth((r-13.6)/Math.max(12,steepS(z,e))));let b=Math.min(h,q);if(h<y&&r<30)b=lerp(y,h,smooth((r-13.6)/16));if(r<7.6)b=lerp(-4.4,y,smooth((r-4.7)/2.7));return n<1?lerp(c,b,n):b};
const land=(x,z)=>{if(z<-68&&z>-91&&x>52&&x<93.4&&!(z<-88&&cityD(x,z)<0))return START(x,z);const c=cityD(x,z);const riv=z<-88&&z>-1850&&x>-40&&x<330;if(c<=0)return cityHill(x,z);let h=raw(x,z);
 const cu=CUTS.near(x,z);if(cu&&cu.d>4)h=Math.min(h,cu.y+.2+Math.max(0,cu.d-6.5)*1.25);
 const t=x<-640&&z>240&&z<400?TL.near(x,z):null;if(t&&t.d<24){const k=smooth(Math.min(cityD(x,z)/20,t.s<1||t.s>t.l.len-1?0:1));let g=1;for(const s of GAPS)if(Math.abs(t.s-s)<2.7)g=0;if(g){const y=t.y-.55;if(h<y)h=Math.max(h,y-Math.max(0,t.d-2.7)*.62);else h=Math.min(h,y+Math.max(0,t.d-4.4)*.7)}}
 const r=RL.near(x,z);if(r&&r.d<22)h=lerp(r.y,h,smooth((r.d-4.4)/15));
 if(riv)h=bank(x,z,h);
 const s=SL.near(x,z);if(s&&!(r&&r.d<7.7)){const w=s.l.w;if(s.d<w)h=Math.min(h,s.y-.3);else{const e=s.d-w,q=Math.min(h,s.y-.3+(e<.8?e*.95:.76+(e-.8)*.6));h=lerp(q,h,smooth((s.d-13)/12))}}
 for(const p of PONDS){const d=hyp(x-p[1],z-p[2]);if(d<p[3]+16){const y=p[4],R=p[3]*(1+.13*sin(Math.atan2(z-p[2],x-p[1])*3+p[1]));h=d<R?Math.min(h,y-.15-Math.min(.75,(R-d)*.22)):lerp(y+.12,h,smooth((d-R)/13))}}
 // round the hand built part the ground meets it
 const ox=Math.max(OLD[0]-x,0,x-OLD[1]),oz=Math.max(OLD[2]-z,0,z-OLD[3]),o=hyp(ox,oz);if(o<46&&!(r&&r.d<9)){const t=oldEdge(x,z);if(t!==null){const k=z>-1838&&x<242?hyp(ox,Math.max(0,z+1838)):z<-1838&&x<194?194-x:o;h=lerp(t,h,smooth((k-1)/42))}if(riv&&x>206&&x<246)h=lerp(bank(x,z,Math.min(h,2)),h,smooth(Math.max(0,Math.abs(x-227)-14)/5));if(riv&&x>=205&&x<230&&z<-1816)h=lerp(h,Math.min(h,-2.86),smooth((-1816-z)/18)*smooth((x-205)/11))}
 return h};
for(const p of PONDS)p[4]=p[0]==='quarry'?32:raw(p[1],p[2])-.5;
root.LAND={at:land,wild,raw,cityD,townD,shoreZ,riverAt,riverD,riverS,road,ROADS,RP,RIVER,CITY,TOWNS,SHORE,HILL,PLAT,OLD,inOld,inside,smooth,un,curve,resample,Lines,RL,TL,SL,CUTS,STREAMS,PONDS,PADS,GAPS,SEA,NECK,WALL,shelf,estW,estX,rimE,rimN,quay};
})(typeof window!=='undefined'?window:globalThis);
