// The building kit for every district: house() makes a building you can walk into, up through, and out onto its roof.
// Everything is written in the building's own directions: u runs along the front from its left end, v goes in from the street, f is a way to face (0 along u, 1 in, 2 back along u, 3 out to the street).
(function(root){
'use strict';
const W=root.WORLD||require('./park.js'),{F0,BOX,LAMPS,ROOMS,OUT,GLASS,N,LINK,ADJ,SPOTS,SEATS,LOOKS,KIT}=W;
const {B,deco,wall,lamp,three}=KIT,ST=.175,RUN=.28,STEPS=18,FH=ST*STEPS,V0=1.5,V1=V0+STEPS*RUN,SW=2.42; // one floor is 3.15 m
W.UNITS={};W.HOUSES={};W.SHUT=W.SHUT||[];W.LIVE=W.LIVE||[];W.NOISE=W.NOISE||[];W.POSE=W.POSE||{};W.FH=FH;
const dk=(c,k=.72)=>((c>>16&255)*k<<16)|((c>>8&255)*k<<8)|((c&255)*k|0),NIGHT=[0xffc46b,0xffd08a,0xffb95c,0xffdca0,0xf0c890];
let sd=9001;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,rr=(a,b)=>a+rnd()*(b-a),pick=a=>a[rnd()*a.length|0];
const addN=(k,p)=>{if(isBaked())return;if(N[k])throw Error('point used twice '+k);N[k]=p;ADJ[k]=ADJ[k]||[]};
const link=(a,b)=>{if(isBaked())return;if(!N[a]||!N[b])throw Error('no such point '+a+' '+b);LINK.push([a,b]);const d=Math.hypot(N[a][0]-N[b][0],N[a][1]-N[b][1],N[a][2]-N[b][2]);ADJ[a].push([b,d]);ADJ[b].push([a,d])};
const spot=(k,n,x,z,deg,pose='stand',h)=>{if(isBaked())return;if(SPOTS[k])throw Error('place used twice '+k);if(!N[n])throw Error('no such point '+n);SPOTS[k]=h?[n,x,z,deg,pose,h]:[n,x,z,deg,pose]};

function house(o){
 const{id,x0,x1,z0,z1}=o,front=o.front||'s',floors=o.floors||1,y=o.y??F0,c=o.c||0xb89678,X=front==='s'||front==='n',WD=X?x1-x0:z1-z0,DP=X?z1-z0:x1-x0,hasSt=o.stair!==undefined,us=o.stair,trim=o.trim||0xf3e6cd,U=o.units||{},base=o.base||0;
 if(W.HOUSES[id])throw Error('house used twice '+id);if(hasSt&&DP<8)throw Error(id+' is too shallow for its stairs: '+DP);
 const P=(u,v)=>front==='s'?[x0+u,z1-v]:front==='n'?[x0+u,z0+v]:front==='e'?[x1-v,z0+u]:[x0+v,z0+u],Q={s:[0,3,2,1],n:[0,1,2,3],e:[1,2,3,0],w:[1,0,3,2]}[front],deg=f=>{const t=f*90;return((front==='s'?-t:front==='n'?t:front==='e'?t+90:90-t)%360+360)%360};
 const bx=(fn,u0,u1,v0,v1,h0,h1,c,q)=>{const a=P(u0,v0),b=P(u1,v1);return fn(a[0],h0,a[1],b[0],h1,b[1],c,q)};
 // a wall that runs along the front (u) or into the building (v). a is the colour of the low side, b of the high side
 const wU=(u0,u1,v0,v1,h0,h1,holes,a,b)=>{const p=P(u0,v0),q=P(u1,v1),H=(holes||[]).map(h=>Object.assign({},h,{a:(X?x0:z0)+h.a,b:(X?x0:z0)+h.b}));const swap=front==='s'||front==='e';X?wall('x',p[0],q[0],Math.min(p[1],q[1]),Math.max(p[1],q[1]),h0,h1,H,swap?b:a,swap?a:b):wall('z',p[1],q[1],Math.min(p[0],q[0]),Math.max(p[0],q[0]),h0,h1,H,swap?b:a,swap?a:b)};
 const wV=(v0,v1,u0,u1,h0,h1,holes,a,b)=>{const p=P(u0,v0),q=P(u1,v1),rev=front==='s'||front==='e',k=t=>front==='s'?z1-t:front==='n'?z0+t:front==='e'?x1-t:x0+t,H=(holes||[]).map(h=>Object.assign({},h,rev?{a:k(h.b),b:k(h.a),swing:-(h.swing||1)}:{a:k(h.a),b:k(h.b)}));const lo=Math.min(k(v0),k(v1)),hi=Math.max(k(v0),k(v1));X?wall('z',lo,hi,p[0],q[0],h0,h1,H,a,b):wall('x',lo,hi,p[1],q[1],h0,h1,H,a,b)};
 const n0=BOX.length,g0=GLASS.length,l0=LAMPS.length,out={c},stairU='~'+id+'.s',H={id,x0:Math.min(x0,x1),x1,z0,z1,y0:y,y1:y+floors*FH,units:[],shades:[],ck:null},hall=o.hall||{c:0xe9dcc3,dado:0x86b5a3},hallC=Object.assign({in:1},hall),yk=k=>y+k*FH;W.HOUSES[id]=H;
 const cols=[];if(!hasSt)cols.push(['a',0,WD]);else{if(us>1.2)cols.push(['a',0,us]);if(WD-us-SW>1.2)cols.push(['b',us+SW,WD])}
 const edge=u=>u<.01||u>WD-.01?.25:.1; // half of an inner wall
 // the ground it stands on
 if(!base)bx(B,0,WD,0,DP,y-.75,y,o.ground||0x9a8f84,{});
 const laneU=k=>k%2?[us+1.27,us+SW]:[us,us+1.15],mid=k=>{const l=laneU(k);return(l[0]+l[1])/2},LV=k=>k%2?7.15:.9;
 const doorV=k=>k%2?[6.7,7.62]:[.42,1.36];
 for(let k=base;k<floors;k++){const Y=yk(k),T=yk(k+1),C=T-.24;
  // floors and ceilings
  for(const[j,a,b]of cols){const cf=U[k+j]||null,u0=a+edge(a),u1=b-edge(b),inn=cf?Object.assign({in:1},typeof cf.in==='object'?cf.in:{c:cf.in||0xefe4cf}):{c:0xd9ccb4,in:1};
   if(k===0)bx(deco,u0,u1,.25,DP-.25,Y-.02,Y+.004,cf&&cf.floor||0xa9835a,{in:1,cell:1.3});else{bx(B,a?a:.12,b<WD?b:WD-.12,.12,DP-.12,Y-.24,Y-.03,0xf1e8d6,{in:1,cell:1.6});bx(B,u0,u1,.25,DP-.25,Y-.03,Y,cf&&cf.floor||0xa9835a,{in:1,cell:1.3})}
   if(cf&&cf.boards!==0){const n=Math.floor((DP-.5)/.62);for(let i=1;i<n;i++)bx(deco,u0,u1,.25+i*.62,.27+i*.62,Y,Y+.007,dk(cf.floor||0xa9835a,.82),{in:1,ns:1})}
   // front and back
   const w=b-a,auto=(n=Math.max(1,Math.floor((w-.6)/2)),lo=.8,hi=2.35,ww=1.15)=>Array.from({length:n},(_,i)=>{const m=a+w*(i+.5)/n;return{a:m-ww/2,b:m+ww/2,lo,hi,win:1,frame:trim}});
   const fix=L=>L.map(h=>Object.assign({frame:trim},h,{a:a+h.a,b:a+h.b},h.door?{name:h.name||id+'.'+k+j+'x',glass:h.glass??1}:{}));
   const fr=cf&&cf.front?fix(cf.front):auto(),bk=cf&&cf.back?fix(cf.back.map(h=>h.door&&!h.name?Object.assign({name:id+'.'+k+j+'y'},h):h)):o.back===0?[]:auto();
   wU(a?a-.1:0,b<WD?b+.1:WD,0,.25,k?Y-.24:Y,k===floors-1?T:C,fr,out,inn);wU(a?a-.1:0,b<WD?b+.1:WD,DP-.25,DP,k?Y-.24:Y,k===floors-1?T:C,bk,inn,out);
   if(a<.01)wV(.25,DP-.25,0,.25,k?Y-.24:Y,k===floors-1?T:C,cf&&cf.left?cf.left.map(h=>Object.assign({frame:trim},h)):[],out,inn);if(b>WD-.01)wV(.25,DP-.25,WD-.25,WD,k?Y-.24:Y,k===floors-1?T:C,cf&&cf.right?cf.right.map(h=>Object.assign({frame:trim},h)):[],inn,out);
   if(k===floors-1&&!o.open)bx(deco,u0,u1,.25,DP-.25,C-.03,C,0xf1e8d6,{in:1,cell:2.4});
   const uid='~'+id+'.'+k+j,A=P(u0-.05,.13),D=P(u1+.05,DP-.13),R={id:uid,u:uid,say:cf?cf.say||'in '+(cf.name||'somebody\'s room'):'',x0:Math.min(A[0],D[0]),x1:Math.max(A[0],D[0]),z0:Math.min(A[1],D[1]),z1:Math.max(A[1],D[1]),y0:Y-.05,y1:C+.12,fl:Y,top:C};
   if(cf){ROOMS.push(R);W.UNITS[uid]={h:id,k,j,d:cf.nodoor?null:id+'.'+k+j,y:Y,box:R};H.units.push(uid)}else W.SHUT.push({h:id,k,j,x:P((a+b)/2,0)[0],z:P((a+b)/2,0)[1],plan:(o.plan||{})[k+j]||''});
   if(cf)cf._=[uid,u0,u1,Y,C,j,k];
   // the wall to the stairs, with a door off the landing
   if(hasSt){const dv=doorV(k),nm=id+'.'+k+j,hole=cf&&!cf.nodoor?[{a:dv[0],b:dv[1],hi:2.2,door:cf.door||pick([0x35506b,0x8c3b45,0x4f6f4a,0x7a4a6b,0xb5633f,0x3f7a8c]),name:nm,swing:j==='a'?1:-1}]:[];const lo=j==='a';wV(.25,DP-.25,lo?us-.1:us+SW,lo?us:us+SW+.1,Y,k===floors-1?C:T,hole,lo?inn:hallC,lo?hallC:inn);if(!lo&&us+SW+.1<b)0;
    if(!cf){const f=lo?us+.0:us+SW,s=lo?1:-1;bx(deco,f,f+s*.05,dv[0]-.06,dv[1]+.06,Y,Y+2.26,trim,{in:1});bx(deco,f,f+s*.07,dv[0],dv[1],Y,Y+2.2,pick([0x35506b,0x8c3b45,0x4f6f4a,0x7a4a6b]),{in:1});bx(deco,f,f+s*.11,dv[0]+.08,dv[0]+.15,Y+1,Y+1.08,0xe8c56a,{in:1})}}}
  if(hasSt){ // the stairs: one flight a floor, first in, then out again on the other side of a wall
   const s0=us<.01?0:us-.1,s1=us+SW>WD-.01?WD:us+SW+.1,atF=k%2===0,fd=[{a:us+1.33,b:us+2.33,hi:2.3,door:o.door||0x35506b,name:id+'.door',swing:1}],win=[{a:us+.7,b:us+1.75,lo:.9,hi:2.2,win:1,frame:trim}];
   wU(s0,s1,0,.25,k?Y-.24:Y,k===floors-1&&o.roof===0?T:C,k===0?fd:win,out,hallC);wU(s0,s1,DP-.25,DP,k?Y-.24:Y,k===floors-1&&o.roof===0?T:C,k===0&&o.backdoor?[{a:us+1.33,b:us+2.33,hi:2.3,door:o.door||0x4f5a62,name:id+'.back',swing:-1}]:o.back===0?[]:win,hallC,out);
   if(us<.01)wV(.25,DP-.25,0,.25,k?Y-.24:Y,k===floors-1&&o.roof===0?T:C,[],out,hallC);if(us+SW>WD-.3)wV(.25,DP-.25,WD-.25,WD,k?Y-.24:Y,k===floors-1&&o.roof===0?T:C,[],hallC,out);
   const L0=us<.01?.25:us,L1=us+SW>WD-.01?WD-.25:us+SW;
   if(k===0)bx(deco,L0,L1,.25,DP-.25,Y-.02,Y+.005,o.hallFloor||0xa9b9b0,{in:1});else{const[a,b]=atF?[.25,V0]:[V1,DP-.25];bx(B,L0,L1,a,b,Y-.24,Y,o.hallFloor||0xa9b9b0,{in:1})}
   if(k<floors-1||o.roof!==0){const l=laneU(k),a=Math.max(L0,l[0]),b=Math.min(L1,l[1]);for(let i=0;i<STEPS;i++){const v=atF?V0+i*RUN:V1-(i+1)*RUN,t=Y+ST*(i+1);bx(B,a,b,v,v+RUN,k===0?Y:t-.32,t-.04,o.riser||0xe3d6bd,k===0?{in:1,step:1}:{in:1});bx(B,a,b,v,v+RUN,t-.04,t,o.tread||0xb98b5e,{in:1,step:1})}
    bx(B,us+1.15,us+1.27,V0+.05,V1-.05,Y,T+1,hall.c,{in:1,cell:1.4})}
   const m=P(us+1.2,atF?.85:7.1);lamp(m[0],C-.35,m[1],0xffdca8,1.1,5.5);const q=P(us+1.2,atF?.85:7.1);deco(q[0]-.12,C-.1,q[1]-.12,q[0]+.12,C,q[1]+.12,0xffe9c4,{in:1,lit:1})}}
 const RT=yk(floors),paraC=o.para||c;let onRoof=null;
 if(o.gable){const n=5,h=o.gable;for(let i=0;i<n;i++){const k=i/n;bx(B,-.35+(WD+.7)*.5*k*.0,WD+.35,-.45+(DP+.9)/2*k,DP+.45-(DP+.9)/2*k,RT+h*k,RT+h*(k+1/n)+.02,i%2?o.roofC||0x7a5a4e:dk(o.roofC||0x7a5a4e,.93),{cell:3})}}
 else{ // a flat roof you can stand on
  const open=hasSt&&o.roof!==0,at=floors%2===0,dv=doorV(floors);for(const[j,a,b]of cols){bx(B,a?a-.1:0,b<WD?b+.1:WD,0,DP,RT-.24,RT,o.roofC||0xb9a58c,{cell:2.4})}
  const pr=(u0,u1,v0,v1)=>{bx(B,u0,u1,v0,v1,RT,RT+.95,paraC,{cell:2.4});bx(deco,u0-.04,u1+.04,v0-.04,v1+.04,RT+.95,RT+1.03,trim,{cell:3})};
  if(open){const s0=us<.01?0:us-.1,s1=us+SW>WD-.01?WD:us+SW+.1,hut=Object.assign({},out,{c:o.hut||c}),HT=RT+2.45;
   if(at)bx(B,s0+.1,s1-.1,.25,V0,RT-.24,RT,0xa9b9b0,{in:1});else bx(B,s0+.1,s1-.1,V1,DP-.25,RT-.24,RT,0xa9b9b0,{in:1});
   wU(s0,s1,0,.25,yk(floors)-.24,HT,[],hut,hallC);wU(s0,s1,DP-.25,DP,yk(floors)-.24,HT,[],hallC,hut);const side=o.roofSide||(cols[0]&&cols[0][0]==='a'?'a':'b'),dr=[{a:dv[0],b:dv[1],hi:2.1,door:0x5a6a6f,name:id+'.roof',swing:side==='a'?1:-1}];
   wV(.25,DP-.25,s0,s0+(us<.01?.25:.1),RT-.24,HT,side==='a'?dr:[],hut,hallC);wV(.25,DP-.25,s1-(us+SW>WD-.01?.25:.1),s1,RT-.24,HT,side==='b'?dr:[],hallC,hut);bx(B,s0-.1,s1+.1,-.1,DP+.1,HT,HT+.18,trim,{cell:3});
   H.roof=side;const e=side==='a'?us-.8:us+SW+.8;onRoof=[e,(dv[0]+dv[1])/2]}
  for(const[j,a,b]of cols){pr(a?a-.1:0,b<WD?b+.1:WD,0,.2);pr(a?a-.1:0,b<WD?b+.1:WD,DP-.2,DP);if(a<.01)pr(0,.2,.2,DP-.2);if(b>WD-.01)pr(WD-.2,WD,.2,DP-.2);
   const st=(u0,u1,v0,v1)=>bx(B,u0,u1,v0,v1,RT+.95,RT+3.2,0,{hide:1,nocam:1});if(!o.hop)st(a,b,0,.2);st(a,b,DP-.2,DP);if(a<.01)st(0,.2,0,DP);if(b>WD-.01)st(WD-.2,WD,0,DP)}}
 if(o.cornice!==0&&!o.gable)for(const[v0,v1]of[[-.12,0],[DP,DP+.12]])bx(deco,-.06,WD+.06,v0,v1,RT-.2,RT+.12,trim,{cell:3});
 // points for people to walk by
 const pt=(k,u,v,Y)=>{const p=P(u,v);addN(id+'_'+k,[p[0],Y,p[1]])};
 if(hasSt){if(!base){pt('d',us+1.83,-1,y);pt('h',us+1.83,.9,y);link(id+'_d',id+'_h');if(o.at)link(id+'_d',o.at);if(o.backdoor){pt('bd',us+1.83,DP+1,y);pt('bh',us+1.83,7.15,y);link(id+'_h',id+'_bh');link(id+'_bh',id+'_bd');if(o.atBack)link(id+'_bd',o.atBack)}}
  const S=stairU,A=P(us-.05,.13),D=P(us+SW+.05,DP-.13);ROOMS.push({id:S,u:S,say:'on the stairs',x0:Math.min(A[0],D[0]),x1:Math.max(A[0],D[0]),z0:Math.min(A[1],D[1]),z1:Math.max(A[1],D[1]),y0:y-.05+base*FH,y1:RT+(o.roof===0?-.1:2.4),fl:y,top:RT+3});W.UNITS[S]={h:id,k:-1,d:null,y,box:ROOMS[ROOMS.length-1]};H.units.push(S);
  for(let k=base;k<floors;k++){if(k<floors-1||o.roof!==0){pt('a'+k,mid(k),LV(k),yk(k));pt('b'+k,mid(k),LV(k+1),yk(k+1));link(id+'_a'+k,id+'_b'+k);if(k===0)link(id+'_h',id+'_a0');if(k>base)link(id+'_b'+(k-1),id+'_a'+k)}}
  if(onRoof){pt('r',onRoof[0],onRoof[1],RT);link(id+'_b'+(floors-1),id+'_r')}}
 // the rooms themselves
 for(const[j]of cols)for(let k=base;k<floors;k++){const cf=U[k+j];if(!cf)continue;const[uid,u0,u1,Y,C]=cf._,dv=doorV(k),dm=(dv[0]+dv[1])/2,nI=id+'_'+k+j;
  if(hasSt&&!cf.nodoor){pt(k+j,j==='a'?u1-.75:u0+.75,dm,Y);const near=k===0?(j==='a'?id+'_a0':id+'_h'):(j==='a')===(k%2===0)?(N[id+'_a'+k]?id+'_a'+k:id+'_b'+(k-1)):id+'_b'+(k-1);link(nI,N[near]?near:id+'_h')}
  const sd=cf.front&&cf.front.find(h=>h.door);if(sd&&k===0){const m=(j==='a'?0:us+SW)+(sd.a+sd.b)/2;pt(k+j+'o',m,-1,Y);pt(k+j+'i',m,1.1,Y);link(id+'_'+k+j+'o',id+'_'+k+j+'i');if(o.at)link(id+'_'+k+j+'o',o.at);if(N[nI])link(nI,id+'_'+k+j+'i')}
  const h={uid,u:u1-u0,v:DP-.5,y:Y,c:C,id,k,j,ns:0};const G=(u,v)=>P(u0+u,.25+v);h.P=G;
  h.b=(a,b,p,q,h0,h1,c,op)=>bx(B,u0+a,u0+b,.25+p,.25+q,Y+h0,Y+h1,c,Object.assign({in:1,nocam:1},op));h.d=(a,b,p,q,h0,h1,c,op)=>bx(deco,u0+a,u0+b,.25+p,.25+q,Y+h0,Y+h1,c,Object.assign({in:1},op));
  h.lamp=(u,v,hh=2.3,p=1.15,r=6,c)=>{const g=G(u,v);lamp(g[0],Y+hh,g[1],c||cf.light||0xffdca8,p,r)};
  h.wallU=(a,b,v,holes,ca,cb)=>wU(u0+a,u0+b,.25+v-.06,.25+v+.06,Y,C,(holes||[]).map(q=>Object.assign({},q,{a:u0+q.a,b:u0+q.b},q.door?{name:q.name||id+'.'+k+j+'p'+h.ns++}:{})),Object.assign({in:1},ca||{c:0xefe4cf}),Object.assign({in:1},cb||ca||{c:0xefe4cf}));
  h.wallV=(a,b,u,holes,ca,cb)=>wV(.25+a,.25+b,u0+u-.06,u0+u+.06,Y,C,(holes||[]).map(q=>Object.assign({},q,{a:.25+q.a,b:.25+q.b},q.door?{name:q.name||id+'.'+k+j+'p'+h.ns++}:{})),Object.assign({in:1},ca||{c:0xefe4cf}),Object.assign({in:1},cb||ca||{c:0xefe4cf}));
  h.node=(nm,u,v,...to)=>{const g=G(u,v);addN(nm,[g[0],Y,g[1]]);for(const t of to)link(nm,t==='in'?(N[nI]?nI:nI+'i'):t);return nm};
  h.spot=(nm,node,u,v,f,pose,sh)=>{const g=G(u,v);spot(nm,node==='in'?(N[nI]?nI:nI+'i'):node,g[0],g[1],deg(f),pose,sh)};
  h.look=(u,v,t,r=1.5)=>{const g=G(u,v);LOOKS.push({x:g[0],y:Y,z:g[1],t,r})};
  h.seat=(u,v,f,sh=.46,nm)=>{const g=G(u,v);SEATS.push({id:nm||uid+'s'+h.ns++,x:g[0],z:g[1],y:Y,h:sh,f:Q[f]*Math.PI/2})};
  // put a piece of furniture down: u,v is the middle of its back edge, f the way it faces
  h.put=(what,u,v,f=3,p={})=>{const F=[[1,0],[0,1],[-1,0],[0,-1]][f],A=[-F[1],F[0]],q=(a0,a1,d0,d1,h0,h1,c,op={})=>{const s=op.s;bx(s?B:deco,u0+u+A[0]*a0+F[0]*d0,u0+u+A[0]*a1+F[0]*d1,.25+v+A[1]*a0+F[1]*d0,.25+v+A[1]*a1+F[1]*d1,Y+h0+(p.up||0),Y+h1+(p.up||0),c,Object.assign({in:1},s?{nocam:s<2?1:0}:{ns:op.big?0:1},op.lit?{lit:op.lit}:{},op.cloth?{cloth:1}:{}))};
   q.seat=(a,d,g=0,sh)=>h.seat(u+A[0]*a+F[0]*d,v+A[1]*a+F[1]*d,(f+g+4)%4,sh,p.id&&(q.n=(q.n||0)+1)===1?p.id:undefined);q.lamp=(a,d,hh,pw=1,r=4.5,c)=>h.lamp(u+A[0]*a+F[0]*d,v+A[1]*a+F[1]*d,hh+(p.up||0),pw,r,c);if(!THING[what])throw Error('no such thing: '+what);THING[what](q,p,h)};
  if(cf.fn)cf.fn(h);if(cf.lamp!==0){const n=Math.max(1,Math.round(h.u/5));for(let i=0;i<n;i++){const u=h.u*(i+.5)/n;h.lamp(u,h.v/2,C-Y-.55,cf.bright||1.05,Math.max(5.5,h.v*.85));if(cf.bulb!==0){h.d(u-.012,u+.012,h.v/2-.012,h.v/2+.012,C-Y-.4,C-Y,0x4a4038);h.d(u-.15,u+.15,h.v/2-.15,h.v/2+.15,C-Y-.55,C-Y-.4,0xffe9c4,{lit:1})}}}}
 // outside: things on the front, in the same directions
 const e={P,deg,b:(a,b,p,q,h0,h1,c,op)=>bx(B,a,b,p,q,y+h0,y+h1,c,op),d:(a,b,p,q,h0,h1,c,op)=>bx(deco,a,b,p,q,y+h0,y+h1,c,op),lamp:(u,v,hh,c=0xffc06a,p=1.1,r=7)=>{const g=P(u,v);LAMPS.push({x:g[0],y:y+hh,z:g[1],c,p,r})},node:(nm,u,v,Y,...to)=>{const g=P(u,v);addN(nm,[g[0],Y,g[1]]);for(const t of to)link(nm,t)},spot:(nm,node,u,v,f,pose,sh)=>{const g=P(u,v);spot(nm,node,g[0],g[1],deg(f),pose,sh)},look:(u,v,Y,t,r=1.5)=>{const g=P(u,v);LOOKS.push({x:g[0],y:Y,z:g[1],t,r})},seat:(u,v,Y,f,sh=.46,nm)=>{const g=P(u,v);SEATS.push({id:nm||id+'e'+SEATS.length,x:g[0],z:g[1],y:Y,h:sh,f:Q[f]*Math.PI/2})},RT,FH,W:WD,D:DP,up:k=>yk(k)-y,
  // words along the front. y is above the ground, s the size of one small square
  sign(t,u,hh,s=.1,col=0xf6efe0,op={}){const{signW,sign}=KIT,w=signW(t,s),g=P(u,op.v??-.02);if(front==='s')sign(t,g[0]-w/2,y+hh,g[1],s,col,1,op);else if(front==='n')sign(t,g[0]+w/2,y+hh,g[1],s,col,-1,op);else{const n=BOX.length;sign(t,0,0,0,s,col,1,op);for(let i=n;i<BOX.length;i++){const b=BOX[i],a0=b.x0,a1=b.x1,d=b.z1-b.z0;if(front==='e'){b.z0=g[1]+w/2-a1;b.z1=g[1]+w/2-a0;b.x0=g[0];b.x1=g[0]+d}else{b.z0=g[1]-w/2+a0;b.z1=g[1]-w/2+a1;b.x0=g[0]-d;b.x1=g[0]}b.y0+=y+hh;b.y1+=y+hh}}}};
 if(o.fn)o.fn(e);
 // who can see what: every inside box belongs to one home or to the stairs
 const us_=H.units.map(u=>W.UNITS[u].box);for(let i=n0;i<BOX.length;i++){const b=BOX[i];if(!b.in||b.u)continue;const x=(b.x0+b.x1)/2,z=(b.z0+b.z1)/2,h=(b.y0+b.y1)/2;const r=us_.find(r=>x>r.x0-.02&&x<r.x1+.02&&z>r.z0-.02&&z<r.z1+.02&&h>r.fl-.3&&h<r.y1+.04);b.u=r?r.u:hasSt?stairU:H.units[0]||'~none'}
 // blinds: what a window looks like from the street until you're near enough to look in
 for(let i=g0;i<GLASS.length;i++){const g=GLASS[i];g.hs=id;const X_=g.x1-g.x0>g.z1-g.z0,lit=rnd()<.6;H.shades.push(Object.assign({},g,X_?{z0:g.z0-.01,z1:g.z1+.01}:{x0:g.x0-.01,x1:g.x1+.01},{c:pick([0x7f9aa6,0x8ba6ae,0x718c99,0x9a9f98]),glow:lit?pick(NIGHT):0x20262e,gk:lit?rr(.6,1.1):.3,soft:1,ns:1,nocam:1,shade:id}))}
 return Object.assign(H,{P,deg,e})}

/* ---------- furniture. q(a0,a1,d0,d1,h0,h1,colour): a is left to right, d comes out from the wall, h is up ---------- */
const wood=0x8a5f3f,S={s:1},books=(q,a0,a1,d0,d1,h,cs,fill=.9)=>{for(let a=a0;a<a1-.05;){const w=rr(.03,.07);if(rnd()<fill)q(a,a+w,d0,d1-rr(0,.05),h,h+rr(.17,.27),pick(cs));a+=w+.005}},BK=[0x8c3b45,0xe3d2ab,0x35506b,0x4f6f4a,0xc9b489,0x6a4a6a,0xb5633f,0xf1e6cb];
const THING={
 bed(q,p){const w=(p.w||1.4)/2,c=p.c||0x6a8fa8;q(-w,w,0,2,0,.38,p.wood||0x7d5a3c,S);q(-w,w,0,.08,.38,.95,p.wood||0x7d5a3c,{big:1});q(-w+.04,w-.04,.08,1.96,.38,.54,0xf6f0e2,{big:1});for(const s of w>.6?[-1,1]:[0])q(s*w*.5-w*.42,s*w*.5+w*.42,.14,.5,.54,.66,0xf1ece0);q(-w,w,.7,2.02,.5,.6,c,{big:1});q(-w,w,.7,.85,.6,.62,dk(c,1.15>1?.86:1))},
 mattress(q,p){const w=(p.w||1.1)/2;q(-w,w,0,1.95,0,.2,0xf1ece0,S);q(-w+.1,w-.1,.08,.42,.2,.3,0xd9d4c8);q(-w,w,.8,1.95,.19,.25,p.c||0x9a7f93,{big:1})},
 bunk(q,p){for(const h of[.2,1.35]){q(-.45,.45,0,1.95,h,h+.16,wood,h<1?S:{big:1});q(-.42,.42,.04,1.9,h+.16,h+.3,0xf6f0e2,{big:1});q(-.45,.45,.6,1.95,h+.22,h+.34,h<1?p.c||0xe8b84a:p.c2||0x5fb0d0,{big:1})}for(const a of[-.45,.38])for(const d of[0,1.9])q(a,a+.07,d,d+.07,0,2,wood);for(let i=0;i<5;i++)q(.45,.5,1.3,1.75,.35+i*.3,.4+i*.3,wood)},
 crib(q,p){q(-.35,.35,0,1.2,.25,.4,0xf6f0e2,S);for(const d of[0,1.17])for(let i=0;i<6;i++)q(-.35+i*.135,-.33+i*.135,d,d+.03,0,.95,p.wood||0xe9dcc3);for(const a of[-.35,.32])q(a,a+.03,0,1.2,.9,.95,p.wood||0xe9dcc3);q(-.05,.12,.3,.5,.4,.55,0xd9b45f)},
 sofa(q,p){const w=(p.w||1.9)/2,c=p.c||0x8c3b45;q(-w,w,0,.85,0,.42,c,S);q(-w,w,0,.22,.42,.88,c,{big:1});for(const s of[-1,1])q(s*w-(s>0?.18:0),s*w+(s>0?0:.18),0,.85,.42,.62,dk(c,.9),{big:1});if(p.worn!==0)q(-w*.55,-w*.05,.24,.8,.42,.46,dk(c,1/.86>1?.86:1));if(p.throw)q(w*.2,w*.75,-.02,.3,.86,.92,p.throw);q.seat(-w*.4,.5,0,.42);q.seat(w*.4,.5,0,.42)},
 armchair(q,p){const c=p.c||0x4f7f77;q(-.42,.42,0,.8,0,.42,c,S);q(-.42,.42,0,.2,.42,.98,c,{big:1});for(const s of[-1,1])q(s>0?.27:-.42,s>0?.42:-.27,0,.8,.42,.64,dk(c,.9));q(-.25,.25,.22,.76,.42,.46,dk(c,.84));q.seat(0,.48,0,.44)},
 chair(q,p){const c=p.c||0x9a7048;q(-.21,.21,.0,.42,.4,.46,c,S);for(const a of[-.19,.15])for(const d of[.02,.36])q(a,a+.04,d,d+.04,0,.4,c);q(-.21,.21,0,.05,.46,.94,c);q.seat(0,.22,0,.46)},
 folding(q,p){const c=p.c||0x9aa3a6;q(-.2,.2,0,.4,.42,.45,c,S);for(const a of[-.2,.17]){q(a,a+.03,0,.03,0,.86,0x6d7478);q(a,a+.03,.36,.39,0,.43,0x6d7478)}q(-.2,.2,-.01,.02,.6,.86,c);q.seat(0,.2,0,.45)},
 stool(q,p){const h=p.h||.62;q(-.16,.16,0,.32,h-.05,h,p.c||0xc9503f,S);q(-.03,.03,.13,.19,0,h-.05,0x6d7478);q(-.13,.13,.03,.29,0,.03,0x6d7478);q.seat(0,.16,p.g||0,h)},
 bench(q,p){const w=(p.w||1.5)/2;q(-w,w,0,.4,.4,.46,p.c||wood,S);for(const a of[-w+.1,w-.16])q(a,a+.06,.05,.35,0,.4,dk(p.c||wood));if(p.back)q(-w,w,-.04,.02,.6,.95,p.c||wood,{big:1});q.seat(-w*.45,.2);q.seat(w*.45,.2)},
 table(q,p){const w=(p.w||1.1)/2,d=p.d||.75,c=p.c||0xb98b5e;q(-w,w,0,d,.7,.76,c,S);for(const a of[-w+.05,w-.1])for(const e of[.05,d-.1])q(a,a+.05,e,e+.05,0,.7,dk(c));if(p.cloth)q(-w-.02,w+.02,-.02,d+.02,.6,.775,p.cloth,{big:1});for(let i=0;i<(p.cups||0);i++)q(-w+.18+i*.34,-w+.26+i*.34,d*(.3+.4*(i%2)),d*(.3+.4*(i%2))+.08,.76,.85,pick([0xf6f0e2,0xc9503f,0x5fb0d0]))},
 low(q,p){const w=(p.w||.95)/2,c=p.c||wood;q(-w,w,0,.5,.32,.38,c,S);for(const a of[-w+.04,w-.09])q(a,a+.05,.05,.45,0,.32,dk(c));q(-w*.6,-w*.1,.12,.36,.38,.4,0xe3d2ab);q(w*.3,w*.3+.09,.2,.29,.38,.47,0xf6f0e2)},
 desk(q,p){const w=(p.w||1.2)/2,c=p.c||wood;q(-w,w,0,.6,.7,.75,c,S);q(-w,-w+.35,0,.56,0,.7,dk(c,.9),{big:1});q(w-.05,w,0,.56,0,.7,dk(c,.9));q(-.2,.12,.18,.42,.75,.762,0xf6f0e2);q(w-.3,w-.18,.1,.22,.75,1.05,0x4a4038);q(w-.36,w-.12,.04,.28,1.05,1.2,0xffe2a8,{lit:.9});q.lamp(w-.24,.4,1.2,.5,2.6)},
 shelf(q,p){const w=(p.w||1)/2,n=p.n||4,h=p.h||n*.42+.1,c=p.c||0x7d5a3c;q(-w,-w+.04,0,.3,0,h,c,S);q(w-.04,w,0,.3,0,h,c,S);q(-w,w,0,.02,0,h,dk(c,.85),{big:1});for(let i=0;i<=n;i++)q(-w,w,0,.3,i*h/n-(i?.03:0),i*h/n+(i?0:.04),c,i===n?{s:1}:{});if(p.fill!==0)for(let i=0;i<n;i++)p.jars?[...Array(Math.floor(w*2/.16))].forEach((_,k)=>{if(rnd()<.85)q(-w+.08+k*.16,-w+.18+k*.16,.08,.2,i*h/n+.02,i*h/n+.02+rr(.12,.24),pick(p.jars))}):books(q,-w+.06,w-.06,.05,.24,i*h/n+.02,p.books||BK,p.full||.85)},
 dresser(q,p){const w=(p.w||1)/2,c=p.c||0x9a7048;q(-w,w,0,.48,0,.85,c,S);for(let i=0;i<3;i++){q(-w+.05,w-.05,.48,.5,.08+i*.26,.3+i*.26,dk(c,.9));for(const s of[-1,1])q(s*w*.45-.03,s*w*.45+.03,.5,.53,.18+i*.26,.21+i*.26,0xe8c56a)}if(p.mirror!==0){q(-w*.6,w*.6,0,.04,1,1.75,dk(c));q(-w*.52,w*.52,.04,.05,1.06,1.69,0xbfd2d6)}q(-w+.1,-w+.22,.15,.27,.85,1.02,pick([0xe0607a,0x5fb0d0,0xe8b84a]))},
 wardrobe(q,p){const c=p.c||0x6b5138;q(-.55,.55,0,.6,0,2,c,{s:2});q(-.02,.02,.6,.61,.08,1.95,dk(c));for(const s of[-1,1])q(s*.08-.015,s*.08+.015,.6,.64,.95,1.1,0xe8c56a);q(-.4,.2,.1,.5,2,2.22,pick([0xb98b5e,0x6d7478,0x8c5a3b]))},
 rail(q,p){for(const a of[-.6,.57])q(a,a+.03,.2,.23,0,1.6,0x6d7478);q(-.6,.6,.2,.23,1.57,1.6,0x6d7478);for(let i=0;i<(p.n||9);i++)if(rnd()<.9)q(-.52+i*.115,-.47+i*.115,.05,.4,.55+rr(0,.35),1.55,pick(p.cs||[0x35506b,0xc9503f,0xf1ece0,0x4f6f4a,0xe8b84a,0x7a5f9a,0x35373f]),{big:1});q(-.62,.6,.0,.42,0,.03,0x6d7478)},
 counter(q,p){const w=(p.w||1.8)/2,c=p.c||0x7fa59c;q(-w,w,0,.6,0,.88,c,{s:1});q(-w-.02,w+.02,-.0,.63,.88,.93,p.top||0xe9e2d0,{big:1});const n=Math.max(1,Math.round(w*2/.6));for(let i=0;i<n;i++)q(-w+.03+i*w*2/n,-w-.03+(i+1)*w*2/n,.6,.615,.1,.8,dk(c,.9))},
 stove(q,p){q(-.3,.3,0,.6,0,.9,p.c||0xe9efec,S);for(const a of[-.14,.14])for(const d of[.18,.42])q(a-.08,a+.08,d-.08,d+.08,.9,.92,0x2f3336);q(-.22,.22,.6,.62,.25,.62,0x35393c);if(p.pot!==0){q(.02,.26,.3,.54,.92,1.1,p.potC||0xc9503f);q(-.24,-.06,.08,.28,.92,1.08,0x9aa3a6)}},
 fridge(q,p){q(-.34,.34,0,.64,0,p.h||1.72,p.c||0xe9efec,{s:2});q(-.33,.33,.64,.65,1.14,1.16,0xb9c2bf);q(.24,.28,.64,.69,.7,1.05,0x9aa3a6);q(.24,.28,.64,.69,1.25,1.5,0x9aa3a6);for(let i=0;i<(p.notes??4);i++)q(-.24+rr(0,.35),-.14+rr(0,.35)*0+rr(0,.35),.645,.655,1.2+rr(0,.3),1.3+rr(0,.3),pick([0xf0c04a,0xe0607a,0x9cc3c9,0xf6f0e2]))},
 sink(q,p){q(-.45,.45,0,.55,0,.86,p.c||0xc9b489,S);q(-.46,.46,0,.57,.86,.91,0xe9e2d0,{big:1});q(-.26,.26,.12,.46,.905,.915,0x9aa3a6);q(-.02,.02,.06,.1,.91,1.14,0xb9c2c8);q(-.02,.02,.06,.24,1.12,1.16,0xb9c2c8);if(p.dishes)for(let i=0;i<4;i++)q(.28+i*.03,.3+i*.03,.12,.38,.91,1.14,0xf6f0e2)},
 basin(q,p){q(-.27,.27,0,.42,.66,.84,p.c||0xf1ece0,S);q(-.07,.07,.05,.18,0,.66,0xf1ece0);q(-.24,.24,0,.03,1.15,1.75,0xbfd2d6);q(-.18,-.12,.06,.12,.84,.98,0x5fb0d0)},
 toilet(q){q(-.2,.2,0,.2,.38,.8,0xf1ece0,{big:1});q(-.19,.19,.18,.62,0,.4,0xf1ece0,S);q(-.18,.18,.2,.6,.4,.44,0xe3ddd0)},
 tub(q,p){q(-.38,.38,0,1.6,0,.52,p.c||0xf1ece0,S);q(-.3,.3,.08,1.52,.5,.525,0x9fc3c9);q(-.05,.05,.0,.06,.6,.8,0xb9c2c8)},
 shower(q){q(-.45,.45,0,.9,0,.08,0xe3ddd0,S);q(-.45,.45,.88,.9,.08,2,0x9cc3c9,{cloth:0,big:1});q(-.03,.03,0,.12,1.95,2.02,0xb9c2c8)},
 tv(q,p){q(-.5,.5,0,.4,0,.45,p.c||0x5a4a3a,S);q(-.42,.42,.08,.32,.48,1.02,0x23262b,{big:1});q(-.37,.37,.32,.33,.53,.97,p.on?0x8fc0e0:0x3a4a55,p.on?{lit:.8}:{});if(p.on)q.lamp(0,.8,.9,.4,2.8,0x9ac8ff);q(-.02,.0,.18,.2,1.02,1.4,0x6d7478);q(.05,.07,.18,.2,1.02,1.3,0x6d7478)},
 radio(q,p){q(-.17,.17,0,.13,0,.2,p.c||0x8c5a3b);q(-.13,.02,.13,.135,.04,.16,0xe3d2ab);q(.06,.13,.13,.14,.05,.12,0x35302c)},
 plant(q,p){const s=p.s||1;q(-.16*s,.16*s,.02,.34*s,0,.3*s,p.c||0xb5633f,S);for(let i=0;i<12;i++){const a=rr(-.3,.3)*s,d=.18*s+rr(-.22,.22)*s,h=rr(.35,1.05)*s;q(a-.07*s,a+.07*s,Math.max(.01,d-.07*s),d+.07*s,h-.12*s,h+.1*s,pick(p.g||[0x4f8a4a,0x6aa356,0x3f7345]))}},
 cactus(q,p){q(-.1,.1,.02,.22,0,.16,0xb5633f);q(-.05,.05,.07,.17,.16,.16+(p.h||.45),0x5f8a5a);q(-.15,-.05,.09,.15,.34,.4,0x5f8a5a);q(-.15,-.1,.09,.15,.4,.52,0x5f8a5a)},
 vase(q,p){q(-.06,.06,0,.12,0,.2,p.c||0x5f8fa8);for(let i=0;i<5;i++){const a=rr(-.1,.1);q(a,a+.015,.05,.065,.2,.4+i*.02,0x4f8a4a);q(a-.035,a+.045,.02,.1,.4+i*.02,.48+i*.02,p.f||pick([0xe0607a,0xf0c04a,0xf6f0e2,0xb58ad0]))}},
 floorlamp(q,p){q(-.12,.12,.02,.26,0,.03,0x4a4038);q(-.012,.012,.13,.155,0,1.45,0x4a4038);q(-.17,.17,-.02,.3,1.45,1.72,p.c||0xffe2b0,{lit:.85});q.lamp(0,.35,1.5,.75,3.8)},
 tablelamp(q,p){q(-.05,.05,.03,.13,0,.24,p.c||0x4f7f8a);q(-.12,.12,-.03,.2,.24,.42,0xffe2b0,{lit:1});q.lamp(0,.15,.4,.45,2.4)},
 candles(q,p){for(let i=0;i<(p.n||3);i++)q(-.12+i*.11,-.08+i*.11,.03,.07,0,.12+(i%2)*.05,0xf6f0e2),q(-.11+i*.11,-.09+i*.11,.04,.06,.12+(i%2)*.05,.16+(i%2)*.05,0xffd27a,{lit:1.2})},
 rug(q,p){const w=(p.w||2)/2,d=p.d||1.4,c=p.c||0x8c3b45;q(-w,w,0,d,0,.014,c,{big:1});q(-w+.14,w-.14,.14,d-.14,.014,.019,p.c2||dk(c,.8));if(p.c3)q(-w*.3,w*.3,d*.35,d*.65,.019,.023,p.c3)},
 picture(q,p){const w=(p.w||.7)/2,h=p.h||.55,y=p.y||1.35,k=p.kind||'hill',A=p.cs||[0x9cc3c9,0x4f7f6a,0xe8b84a];q(-w-.04,w+.04,0,.03,y-.04,y+h+.04,p.frame||0x4a4038);q(-w,w,.03,.035,y,y+h,A[0]);if(k==='hill'){q(-w,w,.035,.04,y,y+h*.4,A[1]);q(w*.2,w*.55,.035,.04,y+h*.6,y+h*.82,A[2])}else if(k==='face'){q(-w*.35,w*.35,.035,.04,y+h*.35,y+h*.8,A[1]);q(-w*.6,w*.6,.035,.04,y,y+h*.3,A[2]);q(-w*.4,w*.4,.04,.045,y+h*.68,y+h*.88,0x35281f)}else if(k==='boat'){q(-w,w,.035,.04,y,y+h*.35,A[1]);q(-w*.4,w*.3,.04,.045,y+h*.3,y+h*.42,0x7d3f2f);q(-.01,.01,.04,.045,y+h*.42,y+h*.85,0x35302c);q(.01,w*.35,.04,.045,y+h*.48,y+h*.78,A[2])}else if(k==='bars'){for(let i=0;i<5;i++)q(-w+i*w*.4+.02,-w+(i+1)*w*.4-.02,.035,.04,y+.03,y+h*(.3+.6*rnd()),A[(i%2)+1])}else if(k==='dot'){q(-w*.4,w*.4,.035,.04,y+h*.25,y+h*.75,A[1]);q(-w*.18,w*.18,.04,.045,y+h*.38,y+h*.62,A[2])}else if(k==='flowers'){for(let i=0;i<7;i++){const a=rr(-w*.7,w*.7),b=y+rr(h*.45,h*.85);q(a-.03,a+.03,.035,.042,b,b+.06,A[i%2+1])}q(-w*.3,w*.3,.035,.04,y+h*.1,y+h*.4,0x5f8fa8)}},
 poster(q,p){const w=(p.w||.5)/2,h=p.h||.75,y=p.y||1.2;q(-w,w,0,.012,y,y+h,p.c||pick([0xe8823a,0x3f7a8c,0xe9d7a0,0xc9503f,0x7f5a8a]));q(-w*.7,w*.7,.012,.016,y+h*.35,y+h*.85,p.c2||0xf1e6cb);q(-w*.7,w*.3,.012,.016,y+h*.14,y+h*.22,0x35302c)},
 photos(q,p){for(let i=0;i<(p.n||6);i++){const a=-.55+(i%3)*.4+rr(-.04,.04),y=1.3+(i/3|0)*.42+rr(-.03,.03);q(a,a+.26,0,.02,y,y+.32,pick([0x4a4038,0xe8c56a,0xf1ece0]));q(a+.03,a+.23,.02,.025,y+.03,y+.29,pick([0xd9c9a8,0xb9c9c9,0xc9b0a0]));q(a+.09,a+.17,.025,.03,y+.12,y+.24,0x6b5138)}},
 clock(q,p){const y=p.y||1.9;q(-.16,.16,0,.05,y,y+.32,p.c||0x4a4038);q(-.13,.13,.05,.055,y+.03,y+.29,0xf6f0e2);q(-.008,.008,.055,.06,y+.15,y+.27,0x23201f);q(0,.08,.055,.06,y+.15,y+.165,0x23201f)},
 calendar(q,p){const y=p.y||1.35;q(-.16,.16,0,.012,y+.2,y+.48,p.c||0x5fb0d0);q(-.16,.16,0,.012,y,y+.2,0xf6f0e2);for(let i=0;i<14;i++)q(-.14+(i%7)*.041,-.115+(i%7)*.041,.012,.015,y+.03+(i/7|0)*.08,y+.07+(i/7|0)*.08,i===(p.day||9)?0xc9304a:0x9a9f98)},
 hooks(q,p){q(-.45,.45,0,.03,1.6,1.7,wood);for(let i=0;i<4;i++)if(rnd()<.8)q(-.4+i*.23,-.2+i*.23,.03,.14,.95+rr(0,.2),1.62,pick(p.cs||[0x35506b,0x6b5138,0xe8b84a,0x7a4a6b,0x4f6f4a]),{big:1})},
 shoes(q,p){for(let i=0;i<(p.n||4);i++){const c=pick([0x35302c,0x8c5a3b,0xc9503f,0xf1ece0,0x35506b]);for(const s of[0,.11])q(-.45+i*.26+s,-.36+i*.26+s,.04,.3,0,.09,c)}},
 boxes(q,p){for(let i=0;i<(p.n||4);i++){const w=rr(.18,.28),a=-.4+(i%2)*.5,h=(i/2|0)*.38;q(a-w,a+w,.04,.04+w*2,h,h+.36,pick([0xc9a06a,0xb98b5e,0xd9b07a]),i<2?S:{big:1});q(a-w,a+w,.04+w-.03,.04+w+.03,h+.36,h+.365,0xe9dcc3)}},
 pile(q,p){for(let i=0;i<(p.n||7);i++){const o=rr(-.04,.04);q(-.14+o,.14+o,.04,.26,i*.05,.05+i*.05,pick(p.cs||BK))}},
 piano(q,p){const c=p.c||0x3a2a22;q(-.72,.72,0,.55,0,1.15,c,{s:2});q(-.7,.7,.55,.75,.66,.72,c,{big:1});q(-.66,.66,.56,.73,.72,.735,0xf6f0e2);for(let i=0;i<14;i++)if(i%7!==2&&i%7!==6)q(-.62+i*.092,-.57+i*.092,.56,.66,.735,.75,0x23201f);q(-.3,.3,.5,.53,.9,1.12,0xf1ece0);q(-.35,.35,1.0,1.3,.42,.48,c,S);for(const a of[-.3,.26])q(a,a+.04,1.1,1.2,0,.42,c);q.seat(0,1.15,2,.48)},
 guitar(q,p){const c=p.c||0xb5743a;q(-.17,.17,.04,.12,.1,.4,c);q(-.13,.13,.04,.12,.4,.62,c);q(-.05,.05,.12,.125,.38,.48,0x35281f);q(-.025,.025,.06,.1,.62,1.1,0x4a3a2c)},
 easel(q,p){for(const a of[-.3,.27])q(a,a+.03,.1,.13,0,1.5,wood);q(-.4,.4,.14,.17,.7,1.35,0xf6f0e2,{big:1});q(-.3,.1,.17,.175,.8,1.05,p.c||0x5f8fa8);q(0,.28,.175,.18,.95,1.25,p.c2||0xe8b84a);q(-.42,.42,.12,.24,.66,.7,wood)},
 bike(q,p){const c=p.c||0xc9503f;for(const a of[-.5,.5]){q(a-.3,a+.3,.1,.13,.28,.34,0x2b2a31);q(a-.03,a+.03,.1,.13,.01,.61,0x2b2a31);q(a-.21,a+.21,.1,.13,.1,.16,0x2b2a31);q(a-.21,a+.21,.1,.13,.46,.52,0x2b2a31)}q(-.5,.35,.1,.13,.55,.6,c);q(-.12,-.07,.1,.13,.3,.9,c);q(-.25,.03,.06,.17,.9,.95,0x35281f);q(.33,.38,.1,.13,.31,1.02,c);q(.28,.42,-.08,.32,1.0,1.04,0x35302c)},
 washer(q,p){q(-.32,.32,0,.6,0,.88,p.c||0xe9efec,S);q(-.2,.2,.6,.62,.2,.6,0x5a6a70);q(-.14,.14,.62,.63,.26,.54,0x9fc3c9);q(.05,.26,.6,.61,.72,.8,0x35393c)},
 ironing(q){q(-.6,.6,.1,.45,.82,.87,0x9cc3c9,S);q(-.4,.4,.26,.29,0,.82,0x9aa3a6);q(.25,.45,.2,.34,.87,.98,0x35506b);q(-.5,-.1,.05,.5,.87,.89,0xf6f0e2)},
 sewing(q){q(-.5,.5,0,.5,.68,.73,wood,S);for(const a of[-.45,.38])q(a,a+.07,.05,.45,0,.68,0x35302c);q(-.16,.2,.18,.32,.73,.82,0x23262b);q(.1,.2,.18,.32,.82,1.05,0x23262b);q(-.16,.2,.2,.3,1.05,1.14,0x23262b);q(-.45,-.18,.1,.42,.73,.76,0xe0607a)},
 fan(q){q(-.14,.14,.02,.3,0,.04,0x9aa3a6);q(-.015,.015,.14,.17,.04,.9,0x9aa3a6);q(-.22,.22,.12,.2,.9,1.34,0x8fb0b8);q(-.05,.05,.2,.24,1.07,1.17,0xe8b84a)},
 heater(q){for(let i=0;i<8;i++)q(-.4+i*.1,-.33+i*.1,.03,.17,.08,.7,0xe3ddd0);q(-.42,.42,.06,.14,.12,.16,0xe3ddd0,S)},
 curtain(q,p){const w=(p.w||1.3)/2,c=p.c||0xe0a9a0;q(-w-.1,w+.1,.02,.05,2.42,2.46,0x4a4038);for(const s of[-1,1])for(let i=0;i<3;i++)q(s*(w-.05-i*.11)-.05,s*(w-.05-i*.11)+.05,.02,.07+(i%2)*.03,p.y||.6,2.42,i%2?c:dk(c,.92),{big:1})},
 blind(q,p){const w=(p.w||1.15)/2;for(let i=0;i<(p.n||6);i++)q(-w,w,.02,.05,2.36-i*.09,2.42-i*.09,p.c||0xf1e6cb)},
 tank(q,p){q(-.45,.45,0,.4,0,.7,p.c||0x4a4038,S);q(-.42,.42,.03,.37,.7,1.15,0x7fc0d0,{lit:.55});for(let i=0;i<4;i++)q(-.3+i*.17,-.22+i*.17,.37,.375,.8+rr(0,.25),.84+rr(0,.25),pick([0xff8a3a,0xffd24a,0xf6f0e2]),{lit:.8})},
 workbench(q,p){const w=(p.w||1.8)/2;q(-w,w,0,.65,.82,.9,0xb98b5e,S);for(const a of[-w+.05,w-.13])for(const d of[.05,.52])q(a,a+.08,d,d+.08,0,.82,wood);for(let i=0;i<9;i++){const a=rr(-w+.1,w-.2);q(a,a+rr(.05,.2),.1+rr(0,.35),.2+rr(0,.35)*.0+rr(.1,.3),.9,.9+rr(.02,.12),pick([0x9aa3a6,0xc9503f,0xe8b84a,0x35506b,0x4a4f55]))}q(-w,w,0,.03,1.1,1.85,0xc9b48c,{big:1});for(let i=0;i<10;i++){const a=-w+.12+i*(w*2-.3)/9;q(a,a+.05,.03,.06,1.2+rr(0,.15),1.6+rr(0,.15),pick([0x9aa3a6,0xc9503f,0x4a4f55,0xe8b84a]))}},
 register(q,p){q(-.18,.18,0,.36,0,.16,p.c||0x35393c);q(-.18,.18,.0,.12,.16,.36,p.c||0x35393c);q(-.13,.13,.12,.13,.2,.32,0x9fe0b0,{lit:.7})},
 case(q,p){const w=(p.w||1.6)/2;q(-w,w,0,.7,0,.5,p.c||0xe9dcc3,S);for(const a of[-w,w-.03])q(a,a+.03,.67,.7,.5,1.13,0x9aa3a6);q(-w,w,0,.04,.5,1.15,0xf1ece0,{big:1});const n=Math.round(w*2/.33);for(const h of[.52,.82])for(let i=0;i<n;i++)q(-w+.05+i*(w*2-.06)/n,-w+(i+1)*(w*2-.06)/n,.12,.6,h,h+rr(.06,.15),(p.goods||[0xc98a4a,0xe0a9a0,0xf1e3c8,0x8c5a3b])[(i*3+(h>.6?1:0))%(p.goods||[1,1,1,1]).length]);q(-w,w,.0,.7,1.13,1.17,0xe9e2d0,S);q(-w,w,.05,.62,.79,.81,0xbfd2d6,{big:1})},
 booth(q,p){const c=p.c||0xc9503f;for(const s of[-1,1]){q(s>0?.45:-.95,s>0?.95:-.45,0,1.15,0,.44,c,S);q(s>0?.88:-1,s>0?1:-.88,0,1.15,.44,1.05,c,{big:1})}q(-.33,.33,.05,1.1,.7,.76,p.top||0xf1e6cb,S);q(-.05,.05,.5,.6,0,.7,0x6d7478);q(-.2,-.12,.12,.2,.76,.9,0xc9304a);q(-.08,0,.12,.2,.76,.88,0xf6f0e2);q.seat(-.65,.6,1,.44);q.seat(.65,.6,3,.44)},
 jukebox(q,p){q(-.4,.4,0,.5,0,1.35,p.c||0x8c3b45,{s:2});q(-.32,.32,.5,.52,.8,1.25,0xffb04a,{lit:1});q(-.32,.32,.5,.52,.25,.7,0xff5a8a,{lit:.8});q.lamp(0,.9,1,.6,3,0xff9a6a)},
 altar(q,p){q(-.4,.4,0,.35,0,.8,p.c||wood,S);q(-.15,.15,.02,.06,1,1.45,0xe8c56a);q(-.12,.12,.06,.065,1.03,1.42,0xd9c9a8);for(const a of[-.28,.24])q(a,a+.05,.15,.2,.8,.96,0xf6f0e2),q(a+.015,a+.035,.165,.185,.96,1,0xffd27a,{lit:1.3});q(-.08,.08,.14,.26,.8,.85,0xe8823a)},
 line(q,p){const w=(p.w||2.4)/2;q(-w,w,.3,.31,1.95,1.96,0x4a4038);for(let i=0;i<Math.floor(w*2/.45);i++)if(rnd()<.85){const h=rr(.4,.85);q(-w+.06+i*.45,-w+.42+i*.45,.295,.315,1.95-h,1.95,pick([0xf6f0e2,0x9cc3c9,0xe0a9a0,0xe8b84a,0x35506b,0x7a5a7a]),{cloth:0})}},
 sacks(q,p){for(let i=0;i<(p.n||4);i++)q(-.45+(i%2)*.46,-.02+(i%2)*.46,.02,.42,(i/2|0)*.28,.28+(i/2|0)*.28,pick(p.cs||[0xd9c9a0,0xe9dcc3,0xc9b489]),i<2?S:{big:1})},
 barrel(q,p){q(-.27,.27,.02,.56,0,.8,p.c||0x7d5a3c,S);for(const h of[.15,.6])q(-.285,.285,.005,.575,h,h+.05,0x4a4f55)},
 toys(q,p){for(let i=0;i<(p.n||9);i++){const a=rr(-.6,.6),d=rr(.05,1),s=rr(.04,.09);q(a-s,a+s,d-s,d+s,0,s*2,pick([0xc9304a,0xf0c04a,0x5fb0d0,0x6aa84a,0xe8823a]))}},
 cat(q,p){const c=p.c||0x35302c;q(-.12,.12,.06,.42,0,.16,c);q(-.09,.09,.36,.56,.1,.27,c);for(const s of[-1,1])q(s*.06-.025,s*.06+.025,.44,.48,.27,.33,c);q(.1,.15,.0,.3,0,.05,c)},
 umbrella(q){q(-.12,.12,.05,.29,0,.45,0x6d7478);q(-.03,.03,.12,.18,.1,.95,0x35506b);q(.04,.08,.2,.24,.1,.9,0xc9304a)},
 bin(q,p){q(-.17,.17,.03,.37,0,.45,p.c||0x6d7478,S)},
 machine(q,p){q(-.45,.45,0,.7,0,1.85,p.c||0xc9302a,{s:2});q(-.38,.2,.7,.71,.6,1.7,0xf6f0e2,{lit:.9});for(let i=0;i<15;i++)q(-.34+(i%5)*.11,-.26+(i%5)*.11,.71,.715,.75+(i/5|0)*.32,.95+(i/5|0)*.32,pick([0xe8823a,0x5fb0d0,0xf0c04a,0x6aa84a,0xc9304a]),{lit:.7});q(.26,.38,.7,.72,1,1.4,0x35393c);q.lamp(0,1.1,1.2,.5,3,0xf0f4ff)},
 trunk(q,p){q(-.42,.42,.02,.5,0,.42,p.c||0x6b4528,S);q(-.43,.43,.01,.51,.3,.34,0xe8c56a);q(-.05,.05,.5,.53,.22,.32,0xe8c56a)},
 mirror(q,p){q(-.25,.25,0,.03,.3,1.8,wood);q(-.21,.21,.03,.035,.34,1.76,0xbfd2d6)},
 globe(q){q(-.1,.1,.02,.22,0,.04,wood);q(-.11,.11,.01,.23,.1,.32,0x5f8fa8);q(-.115,.02,.0,.12,.16,.28,0x6aa356)},
 typewriter(q){q(-.18,.18,.04,.36,0,.1,0x35506b);q(-.16,.16,.04,.16,.1,.2,0x35506b);q(-.1,.1,.06,.08,.2,.36,0xf6f0e2)}};
/* ---------- pieces ----------
 A piece of the city is one file. begin('id') before anything is put down, end() after the last thing.
 begin('id',{dx,dz}) moves everything in between by that much, with its people, lights, doors, sounds and whatever it moves by itself: a file keeps its own numbers and can still stand anywhere.
 A piece that is fetched while somebody walks (see tools/bake.js) finds its points and people there already; end() then hands the new things to whoever draws and to whoever knows what's solid. */
const LISTS=()=>({BOX,LAMPS,GLASS,DOORS:W.DOORS,LOOKS,SEATS,ROOMS,OUT,ENDS:W.ENDS,SHUT:W.SHUT,GO:W.GO=W.GO||[],LIVE:W.LIVE,NOISE:W.NOISE,MORE:W.MORE=W.MORE||[]});
W.PIECES=W.PIECES||{};W.BAKED=W.BAKED||null;let CUR=null;
function begin(id,o={}){if(CUR)throw Error('piece '+CUR.id+' is still open');let h=7;for(const c of id)h=(h*31+c.charCodeAt(0))%2147483646;sd=h+1;const old={},L=LISTS();for(const k in L)old[k]=new Set(L[k]);CUR={id,o,old,N:new Set(Object.keys(N)),S:new Set(Object.keys(SPOTS)),U:new Set(Object.keys(W.UNITS)),H:new Set(Object.keys(W.HOUSES)),K:LINK.length}}
function end(){const P=CUR,L=LISTS(),{dx=0,dz=0}=P.o;CUR=null;const out={id:P.id,dx,dz};for(const k in L)out[k]=L[k].filter(q=>!P.old[k].has(q));out.HOUSES=Object.keys(W.HOUSES).filter(k=>!P.H.has(k)).map(k=>W.HOUSES[k]);out.N=Object.keys(N).filter(k=>!P.N.has(k));out.SPOTS=Object.keys(SPOTS).filter(k=>!P.S.has(k));out.LINK=LINK.slice(P.K);
 for(const b of out.BOX)b.pc=P.id;
 if(dx||dz){const seen=new Set(),mv=q=>{if(!q||seen.has(q))return;seen.add(q);for(const k of['x0','x1','x','ox_'])if(typeof q[k]==='number')q[k]+=dx;for(const k of['z0','z1','z'])if(typeof q[k]==='number')q[k]+=dz};
  for(const k of['BOX','LAMPS','GLASS','LOOKS','SEATS','ROOMS','OUT','SHUT'])out[k].forEach(mv);for(const d of out.DOORS){const u=d.ax==='x'?dx:dz,t=d.ax==='x'?dz:dx;d.a+=u;d.b+=u;d.t+=t}for(const H of out.HOUSES){mv(H);H.shades.forEach(mv)}
  for(const e of out.ENDS){e.at+=e.ax==='x'?dx:dz;if(e.r)e.r=[e.r[0]+dx,e.r[1]+dx,e.r[2]+dz,e.r[3]+dz]}for(const g of out.GO){g[1]+=dx;g[2]+=dz}
  if(!W.BAKED||!W.BAKED[P.id]){for(const k of out.N){N[k]=[N[k][0]+dx,N[k][1],N[k][2]+dz]}for(const k of out.SPOTS){SPOTS[k]=SPOTS[k].slice();SPOTS[k][1]+=dx;SPOTS[k][2]+=dz}}
  // what it moves by itself goes on thinking it's at home: it sees you, and everybody, that much further over
  const wv=new WeakMap(),pv=new WeakMap(),shift=o=>Object.create(o,{x:{get:()=>o.x-dx,set:v=>{o.x=v+dx}},z:{get:()=>o.z-dz,set:v=>{o.z=v+dz}}}),sh=o=>{let q=pv.get(o);if(!q)pv.set(o,q=shift(o));return q},see=w=>{let q=wv.get(w);if(!q){let n=-1,A=null;wv.set(w,q=Object.create(w,{p:{get:()=>sh(w.p)},people:{get:()=>{if(n!==w.people.length){n=w.people.length;A=w.people.map(sh)}return A}}}))}return q};
  const live=out.LIVE.map(f=>K=>{const G=K.node(K.scene,dx,0,dz),cp={get x(){return K.cam.position.x-dx},get y(){return K.cam.position.y},get z(){return K.cam.position.z-dz}},K2=Object.assign({},K,{scene:G,cam:{position:cp},litBy:(m,x,y,z)=>K.litBy(m,x+dx,y,z+dz)}),g=f(K2);return g&&((w,t,dt)=>g(see(w),t,dt))}),noise=out.NOISE.map(f=>(w,...a)=>f(see(w),...a));
  for(const[k,A]of[['LIVE',live],['NOISE',noise]]){out[k].forEach((f,i)=>{W[k][W[k].indexOf(f)]=A[i]});out[k]=A}}
 let r=[1e9,-1e9,1e9,-1e9];for(const b of out.BOX)if(!b.far&&!b.hide&&!b.water)r=[Math.min(r[0],b.x0),Math.max(r[1],b.x1),Math.min(r[2],b.z0),Math.max(r[3],b.z1)];out.r=r;W.PIECES[P.id]=out;if(W.onPiece)W.onPiece(out);return out}
const isBaked=()=>CUR&&W.BAKED&&W.BAKED[CUR.id];
Object.assign(KIT,{house,link,addN,spot,dk,THING,rnd2:rnd,begin,end,seed:n=>{sd=n}});
if(typeof module!=='undefined')module.exports=W;
})(typeof window!=='undefined'?window:globalThis);
