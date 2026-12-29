// The map in the menu: a paper map of the whole land, drawn from what the city itself is made of (net.js, land.js, city.js and the boxes of the first streets), so it's right again whenever they change.
// It shows where you are, which way you face and where your moped stands. Nothing is worked out before it is opened for the first time.
(function(root){
'use strict';
const W=root.WORLD,hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,TAU=Math.PI*2;
const INK='#2b2a31',PAPER='#fbf1de',BRICK='#b9432f',SEA='#9cc6cb',ROADC='#fffaf0',EDGE='#c9b795',GREEN='#b9cf94',BLUE='#6f9aa5';
const X0=-1750,X1=1750,Z0=-2350,Z1=900,KMAX=6;
// what each kind of ground and lot looks like on paper
const LOT={o:'#e2a98c',r:'#e6c7a0',t:'#c99c88',s:'#c3bfbd',h:'#d3dba9',y:'#dcd2bb'},FOOT='#dfb294',PAVE='#efe3cd';
const USE={'u:parking':'#dcd5c8','u:gas':'#d8cdbd','u:yard':'#c9c4bf','u:depot':'#c9c4bf','u:gasworks':'#c3bfbd','u:brick':'#c3bfbd','u:timber':'#c3bfbd','u:mill':'#cfa391','u:market':'#ecd3a4','n:swap':'#ecd3a4','n:skate':'#dcd5c8','u:court2':'#c6cfa6',sq:'#f1e4c6'},LEAFY=/^g:|grass|garden|play|bank|chapel|amphi/;
// neighborhoods by their number in the plan. The names stand in the middle of what the plan gives them
const HOODS=['Netmakers','The Arches','Eastbank','Downtown','Thimble','The Flats','Upper Flats','Haywain','The Yards','Far Yards','The Mills','The Hill','Saltbox','Gourd','Lantern','Infirmary Rise','Orchard','Sandside','Glasshouse','Stair','The cannery town','The crossroads'];
const QUIET=/^u:(grass|parking|play|garden|court2|gas|yard|depot)$/; // you find these by walking past them
const col=(h,k=.32)=>{const p=[251,241,222],f=(s,i)=>Math.round(((h>>s)&255)*(1-k)+p[i]*k);return`rgb(${f(16,0)},${f(8,1)},${f(0,2)})`};
let C,L,N,cv,g,H=0,Wd=0,dpr=1,cx=0,cz=0,k=1.1,open=false,D=null,land=null,old=[],dirty=true,w=null;

/* ---------- worked out once, on the first opening ---------- */
const un=a=>{const o=[];let x=0,z=0;for(let i=0;i<a.length;i+=2){x+=a[i];z+=a[i+1];o.push([x/10,z/10])}return o};
let making=null;const plan=()=>{ready(1e9,true)};
function ready(ms,only){if(D&&!making){if(!only&&ask.length)names(ms);return only||!ask.length}C=W.CITY;L=root.LAND;N=root.NET;if(!C||!L||!N)return true;making=making||planned();const t0=performance.now();while(performance.now()-t0<ms)if(making.next().done){making=null;return !!only||!ask.length}return false}
function*planned(){
 ask=[];let nr=0;const d=D={isles:[],names:[],streets:[],hoods:[]},sum={};
 for(const b of C.ISLES){const o={bb:b.bb,c:b.c,p:b.p,spot:b.spot,lots:b.lots,b,fill:USE[b.use]||(LEAFY.test(b.use)?GREEN:PAVE),mass:null};
  if(b.lots.length){const n={};for(const l of b.lots)n[l.t]=(n[l.t]||0)+1;o.mass=LOT[Object.keys(n).sort((p,q)=>n[q]-n[p])[0]]||PAVE}
  if(b.use.length>1&&!b.lots.length&&o.fill===PAVE)o.fill='#d9b19c';
  d.isles.push(o);const x=(b.bb[0]+b.bb[1])/2,z=(b.bb[2]+b.bb[3])/2;if(b.hood>=0&&b.lots.length){const s=sum[b.hood]=sum[b.hood]||[0,0,0];s[0]+=x;s[1]+=z;s[2]++}
  if(/^[nug]:/.test(b.use)&&!QUIET.test(b.use))ask.push(b)}
 for(const h in sum)if(HOODS[h])d.hoods.push({t:HOODS[h],x:sum[h][0]/sum[h][2],z:sum[h][1]/sum[h][2],town:h>18});
 // a street's name lies in the middle of the street: out from a front until the pavement ends, and on to the next one
 for(const b of C.BLOCKS)for(const l of b.lots){if(!l.street)continue;if(!(++nr%40))yield;const[p,q]=l.c,e=hyp(q[0]-p[0],q[1]-p[1])||1,ux=(q[0]-p[0])/e,uz=(q[1]-p[1])/e,mx=(p[0]+q[0])/2,mz=(p[1]+q[1])/2;let nx=uz,nz=-ux;if((l.cx-mx)*nx+(l.cz-mz)*nz>0){nx=-nx;nz=-nz}
  let a=0,z=0;for(let t=.5;t<26;t+=.5){const i=C.isle(mx+nx*t,mz+nz*t);if(!a){if(!i)a=t}else if(i){z=t;break}}if(!a)continue;const t=z?(a+z)/2:a+3;let r=Math.atan2(uz,ux);if(r>Math.PI/2)r-=Math.PI;if(r<-Math.PI/2)r+=Math.PI;d.streets.push({t:l.street,x:mx+nx*t,z:mz+nz*t,r,w:z?z-a:7})}
 for(const[key,t]of[['shore','Shore Road'],['north','Ferry Avenue'],['river','River Road']])for(const near of[60,170]){const R=L.ROADS[key];if(!R)continue;let s=0;for(let i=1;i<R.length;i++){const a=R[i-1],b=R[i],u=hyp(b[0]-a[0],b[1]-a[1]);s+=u;if(C.kept(b[0],b[1])&&s>near){s=0;let r=Math.atan2(b[1]-a[1],b[0]-a[0]);if(r>Math.PI/2)r-=Math.PI;if(r<-Math.PI/2)r+=Math.PI;d.streets.push({t,x:b[0],z:b[1],r,w:8})}}}
 d.sea=[];for(let x=X0-40;x<=X1+40;x+=10)d.sea.push([x,L.shoreZ(x)]);d.sea.push([X1+40,Z1+900],[X0-40,Z1+900]);
 d.train=un(N.train);d.stops=(W.TRAFFIC&&W.TRAFFIC.ST||[]).map(s=>({t:s.name.toLowerCase().replace(/(^|\s)\S/g,c=>c.toUpperCase()),x:s.x,z:s.z})).filter(s=>s.x!==undefined&&s.x===s.x);
 if(W.FALLS&&W.HX!==undefined){const F=W.FALLS;d.names.push({t:'The falls',x:(F.x0+F.x1)/2,z:F.z,g:true})}
 // the first streets and the old end of Stair are made of boxes: seen from above, lowest first
 for(const[ring,bb]of[...C.KEEP.map(r=>[r,C.bbox(r)]),...(L.OLD?[[null,L.OLD]]:[])]){const m=3,c=document.createElement('canvas'),q=(c.width=Math.ceil((bb[1]-bb[0])*m),c.height=Math.ceil((bb[3]-bb[2])*m),c.getContext('2d'));if(!q)continue;q.scale(m,m);q.translate(-bb[0],-bb[2]);if(ring){q.beginPath();ring.forEach((p,i)=>i?q.lineTo(p[0],p[1]):q.moveTo(p[0],p[1]));q.clip()}
  const B=[];for(const b of W.BOX)if(++nr%4e3===0)yield;else if(b.x1>bb[0]&&b.x0<bb[1]&&b.z1>bb[2]&&b.z0<bb[3]&&(b.x1-b.x0)*(b.z1-b.z0)>.5)B.push(b);for(const v of W.WATERS||[])if(v[1]>bb[0]&&v[0]<bb[1]&&v[3]>bb[2]&&v[2]<bb[3])B.push({x0:v[0],x1:v[1],z0:v[2],z1:v[3],y1:v[4],water:1});B.sort((a,b)=>a.y1-b.y1);
  for(const b of B){if(!(++nr%400))yield;const u=b.c>>16&255,v=b.c>>8&255,e=b.c&255,road=b.ground&&b.y1<.2&&u<112&&e>=u&&e-u<24;q.fillStyle=b.water?SEA:road?ROADC:col(b.c,b.y1>2.5?.38:.45);q.fillRect(b.x0,b.z0,b.x1-b.x0,b.z1-b.z0)}old.push({bb,c})}
}
// a place says what it's called when its plan is made, and that takes a moment each
let ask=[];function names(ms){const t0=performance.now();while(ask.length&&performance.now()-t0<ms){const b=ask.pop();let t='';try{t=C.usePlan(b).name}catch(e){} // not built yet: no name on the map until it is
  if(t){const s=b.spot?C.bbox(b.spot):b.bb;D.names.push({t,x:(s[0]+s[1])/2,z:(s[2]+s[3])/2,g:/^[ng]:/.test(b.use)})}}if(!ask.length){D.names.sort((a,b)=>b.g-a.g);fresh=true}}
/* the country: what grows there and how it slopes, a square at a time so the page never stops */
const Q=20;let rows=null,fresh=false,drawn=0;
function soil(ms){if(!rows){const c=document.createElement('canvas');c.width=Math.ceil((X1-X0)/Q);c.height=Math.ceil((Z1-Z0)/Q);const q=c.getContext('2d');if(!q){rows=[];return}land={c,q};rows=[...Array(c.height).keys()].sort((a,b)=>Math.abs(b*Q+Z0-cz)-Math.abs(a*Q+Z0-cz))}
 const t0=performance.now(),n=land.c.width;while(rows.length&&performance.now()-t0<ms){const j=rows.pop(),z=Z0+(j+.5)*Q,I=land.q.createImageData(n,1),A=I.data;for(let i=0;i<n;i++){const x=X0+(i+.5)*Q,y=L.at(x,z);let c;if(y<-3){c=[156,198,203]}else{let v=C.COUNTRY_COVER&&L.cityD(x,z)>4?C.COUNTRY_COVER(x,z)[0]:0;if((v>>16&255)+(v>>8&255)+(v&255)<190)v=0xb5c48a;const s=clamp(1+(y-L.at(x+6,z+6))*.05,.8,1.14),m=.5;c=[16,8,0].map((h,e)=>(((v>>h)&255)*(1-m)+[251,241,222][e]*m)*s)}A[i*4]=c[0];A[i*4+1]=c[1];A[i*4+2]=c[2];A[i*4+3]=255}land.q.putImageData(I,0,j);fresh=true}}

/* ---------- drawing ---------- */
const px=x=>(x-cx)*k+Wd/2,pz=z=>(z-cz)*k+H/2,seen=(b,m=0)=>px(b[1])>-m&&px(b[0])<Wd+m&&pz(b[3])>-m&&pz(b[2])<H+m;
const ring=c=>{for(let i=0;i<c.length;i++)i?g.lineTo(px(c[i][0]),pz(c[i][1])):g.moveTo(px(c[i][0]),pz(c[i][1]));g.closePath()};
const line=(P,wd,c,dash)=>{g.beginPath();let on=false,any=false;const M=wd+30;for(let i=0;i<P.length;i++){const x=px(P[i][0]),y=pz(P[i][1]);if(i){const u=px(P[i-1][0]),v=pz(P[i-1][1]);if(Math.max(x,u)<-M||Math.min(x,u)>Wd+M||Math.max(y,v)<-M||Math.min(y,v)>H+M){on=false;continue}if(!on)g.moveTo(u,v);g.lineTo(x,y);on=any=true}}if(!any)return;g.lineWidth=wd;g.strokeStyle=c;if(dash)g.setLineDash(dash);g.stroke();if(dash)g.setLineDash([])};
const batch=new Map(),put=(c,r)=>{(batch.get(c)||batch.set(c,[]).get(c)).push(r)},flush=()=>{for(const[c,R]of batch){g.fillStyle=c;for(let i=0;i<R.length;i+=12){g.beginPath();for(let j=i;j<Math.min(R.length,i+12);j++)ring(R[j]);g.fill()}}batch.clear()};
let taken=[],bare=false;
function word(t,x,y,size,o={}){g.font=`${o.b||600} ${size}px Gabarito,"Trebuchet MS",system-ui,sans-serif`;const wd=g.measureText(t).width;if(o.stay){const e=wd/2+5,a=px(X0)+e,b=px(X1)-e;x=clamp(x,a,b)}const c=Math.abs(Math.cos(o.r||0)),s=Math.abs(Math.sin(o.r||0)),a=(wd*c+size*s)/2+3,b=(wd*s+size*c)/2+2,m=o.edge?4:-1e3;if(x-a<m||x+a>Wd-m||y-b<m||y+b>H-m||x+a<0||x-a>Wd||y+b<0||y-b>H)return false;
 // a slanted name takes only the room along its own line
 const n=o.r?Math.max(1,Math.ceil(wd/(size*1.6))):1,R=[];if(n>1)for(let i=0;i<n;i++){const u=(i+.5)/n*wd-wd/2,e=size*.95;R.push([x+u*Math.cos(o.r)-e,x+u*Math.cos(o.r)+e,y+u*Math.sin(o.r)-e,y+u*Math.sin(o.r)+e])}else R.push([x-a,x+a,y-b,y+b]);
 if(!o.force)for(const r of R)for(const q of taken)if(r[0]<q[1]&&r[1]>q[0]&&r[2]<q[3]&&r[3]>q[2])return false;taken.push(...R);
 g.save();g.translate(x,y);if(o.r)g.rotate(o.r);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=o.halo||4;g.strokeStyle=o.on||'#fbf1dee0';g.strokeText(t,0,0);g.fillStyle=o.c||INK;g.fillText(t,0,0);g.restore();return true}
// the paper itself is drawn on a sheet a bit larger than the screen and only slid about while a finger moves it: the city is a lot of lines for a phone
let sheet=null,M=1.36;
function paper(){const a=g,b=Wd,c=H;fresh=false;drawn=performance.now();if(!sheet)sheet={c:document.createElement('canvas')};const s=sheet;s.w=Math.round(Wd*M);s.h=Math.round(H*M);s.cx=cx;s.cz=cz;s.k=k;s.d=dpr;if(s.c.width!==s.w*dpr||s.c.height!==s.h*dpr){s.c.width=s.w*dpr;s.c.height=s.h*dpr}g=s.c.getContext('2d');Wd=s.w;H=s.h;try{land_()}finally{g=a;Wd=b;H=c}}
const good=()=>sheet&&sheet.k===k&&sheet.d===dpr&&Math.abs(sheet.cx-cx)*k<=(sheet.w-Wd)/2+1&&Math.abs(sheet.cz-cz)*k<=(sheet.h-H)/2+1&&sheet.w===Math.round(Wd*M)&&sheet.h===Math.round(H*M);
function land_(){taken=[];g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle=PAPER;g.fillRect(0,0,Wd,H);g.save();g.beginPath();g.rect(px(X0),pz(Z0),(X1-X0)*k,(Z1-Z0)*k);g.clip();g.fillStyle='#d9d9ae';g.fillRect(0,0,Wd,H);g.lineJoin='round';g.lineCap='round';
 if(land){g.imageSmoothingEnabled=true;const i0=clamp(Math.floor((cx-Wd/2/k-X0)/Q)-1,0,land.c.width-1),i1=clamp(Math.ceil((cx+Wd/2/k-X0)/Q)+1,1,land.c.width),j0=clamp(Math.floor((cz-H/2/k-Z0)/Q)-1,0,land.c.height-1),j1=clamp(Math.ceil((cz+H/2/k-Z0)/Q)+1,1,land.c.height);g.drawImage(land.c,i0,j0,i1-i0,j1-j0,px(X0+i0*Q),pz(Z0+j0*Q),(i1-i0)*Q*k,(j1-j0)*Q*k)}
 g.beginPath();ring(D.sea);g.fillStyle=SEA;g.fill();
 for(const p of L.PONDS||[]){if(p[0]==='quarry')continue;g.beginPath();g.arc(px(p[1]),pz(p[2]),Math.max(1.5,p[3]*k),0,TAU);g.fill()}
 if(k>.25)for(const q of Object.values(L.STREAMS||{}))line(q.P,Math.max(1,2.4*k),SEA);
 if(k>.3)for(const t of C.TRACKS||[])if(t.kind!=='river'||k>.6)line(t.P,Math.max(1,(t.w||1.4)*1.6*k),t.kind==='cart'?'#e9dcb8':'#d8c396',t.kind==='cart'?null:[5,4]);
 g.beginPath();ring(C.CITY);for(const t of C.TOWNS)ring(t);g.fillStyle=ROADC;g.fill();
 line(C.RIVER,Math.max(2.2,12.4*k),SEA);
 for(const o of D.isles)if(seen(o.bb,4)){const lots=k>=.8&&o.lots.length;put(lots||!o.mass?o.fill:o.mass,o.c);if(lots)for(const l of o.lots)put(LOT[l.t]||PAVE,l.c)}
 flush();
 if(k>=.8){for(const o of D.isles)if(seen(o.bb,4)){if(o.spot&&!o.lots.length)continue;if(o.spot)put(o.fill===PAVE?'#d9b19c':o.fill,o.spot);if(k>=1.5)for(const l of o.lots)if(l.t==='h'){const f=C.lotPlan(l).foot;if(f&&f.length>2)put(FOOT,f)}}flush();
  g.strokeStyle='#8a6a5440';g.lineWidth=.7;for(const o of D.isles)if(o.lots.length&&seen(o.bb,4)){g.beginPath();for(const l of o.lots)ring(l.c);g.stroke()}}
 for(const t in L.ROADS){const P=L.ROADS[t];line(P,Math.max(1.6,8.4*k)+(k<.5?1.6:0),EDGE)}for(const t in L.ROADS)line(L.ROADS[t],Math.max(1.6,8.4*k),ROADC);
 for(const b of C.BRIDGES){const P=[[b.x-b.c*b.L,b.z-b.s*b.L],[b.x+b.c*b.L,b.z+b.s*b.L]];g.lineCap='butt';line(P,Math.max(1.6,b.w*k)+2,EDGE);line(P,Math.max(1.6,b.w*k),ROADC);g.lineCap='round'}
 for(const o of old)if(seen(o.bb)){g.drawImage(o.c,px(o.bb[0]),pz(o.bb[2]),(o.bb[1]-o.bb[0])*k,(o.bb[3]-o.bb[2])*k)}
 line(D.train,Math.max(1.6,2.6*Math.min(k,1.6)),'#8b4a44');if(k>.35)line(D.train,Math.max(.7,1.1*Math.min(k,1.6)),PAPER,[5,5]);
 for(const s of D.stops)if(k>.2){g.beginPath();g.arc(px(s.x),pz(s.z),k>.8?4.5:3,0,TAU);g.fillStyle=PAPER;g.fill();g.strokeStyle='#8b4a44';g.lineWidth=2;g.stroke()}
 g.restore();g.strokeStyle='#8a6a54';g.lineWidth=1.5;g.strokeRect(px(X0),pz(Z0),(X1-X0)*k,(Z1-Z0)*k);
 // you and the moped keep their room first, then the names, the big ones before the small
 const p=w.p,m=w.moped,x=px(p.x),y=pz(p.z),mx=px(m.x),my=pz(m.z);taken.push([x-15,x+15,y-15,y+15]);const B=w.bike,bx=px(B.x),by=pz(B.z),om=!(p.ride&&w.on!==B),ob_=!(p.ride&&w.on===B);if(om)taken.push([mx-9,mx+9,my-9,my+9]);if(ob_)taken.push([bx-9,bx+9,by-9,by+9]);
 const near=hyp(mx-x,my-y);if(!bare)word('You',x,y+(my>y&&near<60?-26:27),16,{b:700,c:BRICK,force:1});if(!bare&&ob_&&hyp(bx-x,by-y)>14)word(om&&hyp(bx-mx,by-my)<30?'Your bicycle and moped':'Your bicycle',bx,by+(by>y?21:-21),15,{b:700,c:'#3f6f4a',force:1});if(!bare&&om&&near>14&&!(ob_&&hyp(bx-mx,by-my)<30))word('Your moped',mx,my+(my>y||near>60?21:-21),15,{b:700,c:'#2f5f6a',force:1});
 for(const h of D.hoods)if(h.town&&k<2)word(h.t,px(h.x),pz(h.z),17,{b:700,stay:1});if(k<.75){if(k>.16)for(const h of D.hoods)if(!h.town)word(h.t,px(h.x),pz(h.z),k>.3?15:12.5)}
 for(const n of D.names)if(n.g?k>.42:k>.9)word(n.t,px(n.x),pz(n.z),n.g?14:13,{c:'#6b3a2c'});
 if(k>.55)for(const s of D.stops)word(s.t+' stop',px(s.x),pz(s.z)-14,12.5,{c:'#8b4a44'});
 if(k>.75){const last=new Map(),size=clamp(9.5+k*1.6,11,15);for(const s of D.streets){const a=px(s.x),b=pz(s.z);if(a<-60||b<-60||a>Wd+60||b>H+60)continue;const q=last.get(s.t)||[];if(q.some(e=>hyp(e[0]-a,e[1]-b)<230))continue;if(word(s.t,a,b,size,{r:s.r,b:600,c:'#5d5548',halo:3})){q.push([a,b]);last.set(s.t,q)}}}
 if(k<.5)word('The sea',px(420),pz(Math.max(560,L.shoreZ(420)+260)),16,{c:'#3f6d76',on:'#9cc6cb'});
}
function draw(){dirty=false;if(!good()&&!(moving()&&sheet))paper();else if(!good())again=true;const s=sheet;g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle=PAPER;g.fillRect(0,0,Wd,H);const e=k/s.k,u=(s.cx-cx)*k+Wd/2-s.w*e/2,v=(s.cz-cz)*k+H/2-s.h*e/2;g.imageSmoothingEnabled=true;g.drawImage(s.c,e===1?Math.round(u*dpr)/dpr:u,e===1?Math.round(v*dpr)/dpr:v,s.w*e,s.h*e);
 const p=w.p,m=w.moped,x=px(p.x),y=pz(p.z),mx=px(m.x),my=pz(m.z);g.lineJoin='round';
 for(const[q,c]of[[w.bike,'#4f8a5c'],[m,BLUE]])if(!(p.ride&&(w.on||m)===q)){g.beginPath();g.arc(px(q.x),pz(q.z),7,0,TAU);g.fillStyle=c;g.fill();g.strokeStyle='#fff';g.lineWidth=2.2;g.stroke()}
 g.save();g.translate(x,y);g.rotate(p.f);g.beginPath();g.moveTo(23,0);g.lineTo(4,-10);g.lineTo(4,10);g.closePath();g.fillStyle=BRICK;g.strokeStyle='#fff';g.lineWidth=2.2;g.stroke();g.fill();g.beginPath();g.arc(0,0,9,0,TAU);g.stroke();g.fill();g.restore();
 // how far is that: a line of a round number of meters
 const R=[10,20,50,100,200,500,1000].find(v=>v*k>=54)||1000,sy=H-26;g.fillStyle='#fbf1ded9';g.fillRect(12,sy-22,Math.max(R*k,72)+20,36);g.strokeStyle=INK;g.lineWidth=2;g.lineCap='butt';g.beginPath();g.moveTo(22,sy);g.lineTo(22,sy+5);g.lineTo(22+R*k,sy+5);g.lineTo(22+R*k,sy);g.stroke();g.fillStyle=INK;g.font='600 13px Gabarito,"Trebuchet MS",system-ui,sans-serif';g.textAlign='left';g.textBaseline='alphabetic';g.fillText(R+' meters',22,sy-5)}

/* ---------- opening it, dragging, pinching ---------- */
const own={s:null,t:0,v:'',old:false};let again=false,moved=-1e4;const moving=()=>performance.now()-moved<140;
const least=()=>Math.min(Wd/(X1-X0),H/(Z1-Z0))*.96;
const keepIn=()=>{moved=performance.now();k=clamp(k,least(),KMAX);cx=clamp(cx,X0,X1);cz=clamp(cz,Z0,Z1);dirty=true};
function size(){if(!open)return;Wd=root.innerWidth;H=root.innerHeight;dpr=Math.min(2,root.devicePixelRatio||1);cv.width=Math.round(Wd*dpr);cv.height=Math.round(H*dpr);dirty=true}
const zoom=(f,x,y)=>{const a=(x-Wd/2)/k+cx,b=(y-H/2)/k+cz;k=clamp(k*f,least(),KMAX);cx=a-(x-Wd/2)/k;cz=b-(y-H/2)/k;keepIn()};
function hook(){const F=new Map();cv.addEventListener('pointerdown',e=>{e.preventDefault();if(cv.setPointerCapture)try{cv.setPointerCapture(e.pointerId)}catch(q){}F.set(e.pointerId,[e.clientX,e.clientY])});
 cv.addEventListener('pointermove',e=>{const o=F.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY];if(F.size===1){cx-=(n[0]-o[0])/k;cz-=(n[1]-o[1])/k;keepIn()}else{const other=[...F].find(q=>q[0]!==e.pointerId)[1],a=hyp(o[0]-other[0],o[1]-other[1]),b=hyp(n[0]-other[0],n[1]-other[1]);const mx=(o[0]+other[0])/2,my=(o[1]+other[1])/2,nx=(n[0]+other[0])/2,ny=(n[1]+other[1])/2;if(a>8&&b>8)zoom(b/a,mx,my);cx-=(nx-mx)/k;cz-=(ny-my)/k;keepIn()}F.set(e.pointerId,n)});
 for(const t of['pointerup','pointercancel'])cv.addEventListener(t,e=>F.delete(e.pointerId));cv.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0015),e.clientX,e.clientY)},{passive:false});root.addEventListener('resize',size)}
root.MAP={HOODS,get open(){return open},
 show(world,canvas){w=world;C=W.CITY;L=root.LAND;N=root.NET;if(!C||!L||!N)return false;if(!cv){cv=canvas;g=cv.getContext('2d');if(!g){cv=null;return false}hook()}open=true;cx=w.p.x;cz=w.p.z;k=1.1;sheet=null;plan();size();soil(6);return true},
 hide(){open=false},
 to(q){cx=q.x;cz=q.z;if(k<.8)k=1.1;keepIn()},
 // the same map on your watch, round you, once a frame while you look at it: canvas, its size on the page, dots to a pixel. Its sheet is its own; what the land and the names cost is shared with the big one, a little at a time
 ready,
 wrist(world,c,wd,h,r){if(open)return true;C=W.CITY;L=root.LAND;N=root.NET;const q=c.getContext&&c.getContext('2d');if(!C||!L||!N||!q)return false;const was=[g,Wd,H,dpr,cx,cz,k,sheet,w,bare,fresh,M],p=world.p,m=world.moped;w=world;g=q;Wd=wd;H=h;dpr=r;cx=p.x;cz=p.z;k=1.25;bare=true;M=2;sheet=own.s;
  try{if(!D||making)plan();const n=ask.length+(rows?rows.length:1);if(ask.length)names(1);else soil(2);const left=ask.length+(rows?rows.length:0),now=performance.now();if(n&&(!left||now-own.t>2500))own.old=true;
   const need=!good()||own.old;if(need){own.old=false;own.t=now;paper();own.s=sheet}const v=[cx,cz,p.f,m.x,m.z,p.ride,wd,h,r].map(a=>+(+a).toFixed(2)).join();if(need||v!==own.v){own.v=v;const s=sheet;g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle=PAPER;g.fillRect(0,0,Wd,H);g.drawImage(s.c,(s.cx-cx)*k+Wd/2-s.w/2,(s.cz-cz)*k+H/2-s.h/2,s.w,s.h);g.lineJoin='round';
    if(!p.ride){g.beginPath();g.arc(px(m.x),pz(m.z),5,0,TAU);g.fillStyle=BLUE;g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.stroke()}g.save();g.translate(Wd/2,H/2);g.rotate(p.f);g.beginPath();g.moveTo(17,0);g.lineTo(3,-7.5);g.lineTo(3,7.5);g.closePath();g.fillStyle=BRICK;g.strokeStyle='#fff';g.lineWidth=2;g.stroke();g.fill();g.beginPath();g.arc(0,0,6.5,0,TAU);g.stroke();g.fill();g.restore()}}
  finally{const f=fresh;[g,Wd,H,dpr,cx,cz,k,sheet,w,bare,fresh,M]=was;fresh=fresh||f}return true},
 // once a frame while it's open; draws only when something changed
 tick(){if(!open)return;if(ask.length&&!moving())names(8);else if(rows&&rows.length&&!moving())soil(9);if(fresh&&!moving()&&(!ask.length&&!rows.length||performance.now()-drawn>700)){sheet=null;dirty=true}if(again&&!moving()){again=false;dirty=true}if(dirty)draw()},
 view:{still(){moved=-1e4},get(){return{cx,cz,k,left:rows?rows.length+ask.length:-1}},set(a,b,s){cx=a;cz=b;k=s;keepIn()}}};
})(typeof window!=='undefined'?window:globalThis);
