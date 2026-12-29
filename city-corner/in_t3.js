// The crossroads behind the ridge: the insides of its 108 places and who is in them. notes/towns.md says what the town is.
// First the hand tools, then the things a dry place with animals in it has, then one place after another, block by block.
(function(root){
'use strict';
const W=root.WORLD,I=W&&W.INS;if(!I)return;const{CLOTH,PAINT,WOODS,BOOK,mix}=I,S=I.spots=I.spots||{};
/* ---------- people, written as text: "Name|from to|posts|how they look", then a line for each: hi, again, a post, self, bye. A bar parts two ways of saying it.
   The word `up` among the looks: they belong to the rooms of the home, not to the shop in front of it ---------- */
const folk=t=>t.trim().split(/\n\s*\n/).map(b=>{const[a,...L]=b.trim().split('\n').map(s=>s.trim()),[name,h,at,k]=a.split('|'),look={},o={name,hours:h.split(' ').map(Number),at:at.split(' '),look,now:{}};
 for(const w of k.split(' ')){const[x,y]=w.split('=');if(x==='up')o.up=1;else if(y)look[x]=parseInt(y,16);else if(x==='old'||x==='glasses')look[x]=1;else look.style=x}o.fam=1;
 for(const s of L){const i=s.indexOf(':'),q=s.slice(0,i),v=s.slice(i+1).split('|').map(z=>z.trim());if(q==='hi')o.hello=v;else if(q==='again')o.again=v;else if(q==='self')o.self=v;else if(q==='bye')o.bye=v;else o.now[q]=v}return o});
/* ---------- ways of asking ---------- */
const id=r=>r.id.split('/')[1],LE=(a,b,t)=>a+(b-a)*t,TAU=6.2832,ST=0xb8bcb8,IR=0x2f2f34;
const once=(u,k)=>u['_'+k]?false:(u['_'+k]=1,true);
// nothing more is to come into this room
const fin=H=>{H.put=H.mid=H.by=H.on=()=>null};
const lit=(H,r,o={},st=4.2)=>{const[a,b,c,d]=r.bb,n=Math.max(1,Math.round((b-a)/st)),m=Math.max(1,Math.round((d-c)/st));let k=0;for(let i=0;i<n;i++)for(let j=0;j<m;j++){const u=LE(a,b,(i+.5)/n),v=LE(c,d,(j+.5)/m);if(!I.inP(r.poly,u,v,-.3))continue;k++;H.light({p:n*m>3?.7:.85,...o,at:[u,v]})}if(!k)H.light(o)};
const fit=(H,t,ws,o={},how='put')=>{for(const w of ws){const q=H[how](t,{...o,w});if(q)return q}return null};
const inn=(r,a,b)=>[LE(r.bb[0],r.bb[1],a),LE(r.bb[2],r.bb[3],b)];
// in the open, at a part of the room's width and depth
const at=(H,r,t,a,b,o={})=>H.mid(t,{gap:.05,...o,at:inn(r,a,b)});
const serve=(H,ws,o={},k='counter')=>{let q=fit(H,'shop counter',ws,{wall:'far',d0:.74,front:.6,tries:24,...o})||fit(H,'shop counter',ws,{wall:'any',d0:.68,front:.45,tries:30,...o})||fit(H,'shop counter',[1.2,.9],{...o,wall:'any',d0:0,front:.4,tries:30});if(q)H.post(q,k,q.o.d0?'behind':'front')||H.post(q,k);return q};
const setT=(H,t,o,Q,c={},n='chair')=>{const q=H.mid(t,{gap:.5,...o})||H.put(t,{front:.5,...o});if(!q)return null;q.ch=[];for(const s of Q){const e=H.by(q,n,s[0]??s,s[1]??.5,c);if(e)q.ch.push(e)}return q};
// a bed that lies along the wall, for where there's no depth
const bedS={w:1.9,d:.86,h:.56,c:WOODS,front:0,solid:(w,d)=>[[0,w,0,d,0,.52]],sit:(w,d)=>[[w*.6,d-.2,.5]],draw(T){const{w,d}=T,c=T.o.c,q=T.o.quilt??T.pick(CLOTH),s=0xf0ead8;T.box(0,w,.18,.3,.02,d,c,{f:'flrb'});T.box(0,.05,0,T.o.head??.85,0,d,c,{f:'flrbt'});T.box(w-.05,w,0,.5,0,d,c,{f:'flrbt'});T.box(.05,w-.05,.3,.46,.02,d-.02,s);T.box(.1,.44,.46,.55,.1,d-.1,mix(s,1.03));T.box(.55,w-.045,.24,.49,.005,d+.01,q,{t:mix(q,1.08)});T.box(.5,.68,.488,.496,.004,d+.012,mix(s,.97),{f:'ft'})}};
const beds=(H,n,o={})=>{const L=[];for(let i=0;i<n;i++){const k={quilt:H.pick(CLOTH),w:.86,d:1.92,...(typeof o==='function'?o(i):o)},q=H.put('bed',{corner:1,front:0,tries:30,...k})||H.put('bed',{front:0,tries:40,...k,w:.76,d:1.76})||H.put(bedS,{corner:1,front:0,tries:40,...k,w:1.9,d:.82})||H.put(bedS,{front:0,tries:60,...k,w:1.7,d:.72});if(q)L.push(q)}return L};
/* ---------- drawing ---------- */
const disc=(T,x,y,z,r,c,n=12,g)=>T.face(Array.from({length:n},(_,i)=>[x+Math.cos(i/n*TAU)*r,y+Math.sin(i/n*TAU)*r,z]),[0,0,1],c,1,g);
const flat=(T,x,y,z,rx,rz,c,n=9)=>T.face(Array.from({length:n},(_,i)=>[x+Math.cos(i/n*TAU)*rx,y,z+Math.sin(i/n*TAU)*rz]),[0,1,0],c);
const ring=(T,x,y,z,r,b,c,n=10)=>{for(let i=0;i<n;i++){const a=i/n*TAU,e=(i+1)/n*TAU;T.bar([x+Math.cos(a)*r,y+Math.sin(a)*r,z],[x+Math.cos(e)*r,y+Math.sin(e)*r,z],b,c)}};
const hoop=(T,x,y,z,r,b,c,n=10)=>{for(let i=0;i<n;i++){const a=i/n*TAU,e=(i+1)/n*TAU;T.bar([x+Math.cos(a)*r,y,z+Math.sin(a)*r],[x+Math.cos(e)*r,y,z+Math.sin(e)*r],b,c)}};
const card=(T,x,y,z,str,s=.009,c=0xf6efda,ink=0x3a3438)=>{const w=T.textW(s,str)+.03;T.box(x-w/2,x+w/2,y,y+s*5+.025,z,z+.004,c,{f:'fblrt'});T.text(x-w/2+.015,y+.0125,z+.0055,s,str,ink)};
const drawIt=(w,d,h,draw,o={})=>({w,d,h,solid:false,...o,draw});
/* ---------- fillings for shelves ---------- */
const jars=(G,lid=0xc9a860,k=1)=>(T,x0,x1,y,z0,z1,hm)=>{const s=.1*k;let x=x0+.01;while(x+s<x1){const c=T.pick(G),h=Math.min(hm*.8,.15*k),z=(z0+z1)/2;T.cyl(x+s/2,z,y,y+h,s*.47,c,{n:5,cap:0,ph:.3});T.box(x+s*.14,x+s*.86,y+h,y+h+.026,z-s*.36,z+s*.36,lid,{f:'flrt'});x+=s+.012}};
const tins=G=>(T,x0,x1,y,z0,z1,hm)=>{let x=x0;while(x<x1-.09){const w=T.rr(.09,.2),h=hm*T.rr(.45,.9),c=T.pick(G);if(x+w>x1)break;T.box(x,x+w,y,y+h,z0,z1-.02,c,{f:'flrt'});if(T.R()<.6)T.box(x+.015,x+w-.015,y+h*.35,y+h*.62,z1-.02,z1-.017,mix(c,1.35),{f:'f'});x+=w+.008}};
const cloths=G=>(T,x0,x1,y,z0,z1,hm)=>{let x=x0+.02;while(x<x1-.24){const w=T.rr(.26,.36);let e=y;if(x+w>x1)break;while(e<y+hm-.09){const h=T.rr(.05,.08);T.box(x,x+w-.02,e,e+h-.005,z0,z1-.02,T.pick(G),{f:'flrt'});e+=h}x+=w+.02}};
const few=(f,k=.5)=>(T,x0,x1,y,z0,z1,hm,rm,i)=>{if(T.R()<k)f(T,x0+(x1-x0)*T.R()*.4,x1-(x1-x0)*T.R()*.3,y,z0,z1,hm,rm,i)};
/* ---------- stoves, water, light ---------- */
// the iron one that heats a room, its pipe up to the ceiling (o.top)
const potstove={w:.62,d:.62,h:1.02,corner:1,front:.4,use:1,solid:true,draw(T){const c=T.o.c||0x34363a,X=.31;for(const[x,z]of[[.16,.16],[.46,.16],[.16,.46],[.46,.46]])T.bar([x,0,z],[LE(.31,x,.7),.2,LE(.31,z,.7)],.022,c);T.cyl(X,X,.18,.24,.24,c,{n:9,under:1});T.cyl(X,X,.24,.5,.2,c,{n:9,r2:.26,cap:0});T.cyl(X,X,.5,.76,.26,c,{n:9,r2:.17,cap:0});T.cyl(X,X,.76,.8,.22,mix(c,1.2),{n:9});T.box(.2,.42,.36,.56,.54,.572,mix(c,1.25),{f:'flrtu'});if(T.o.lit!==0)for(let i=0;i<3;i++)T.box(.235+i*.055,.265+i*.055,.4,.51,.573,.575,0xff9a40,{f:'f',g:0xff7a20});T.cyl(X,.2,.8,(T.o.top||2.7),.06,c,{n:6,cap:0});if(T.o.kettle!==0){T.cyl(.36,.36,.8,.92,.09,0x7a90a8,{n:7,r2:.06});T.bar([.43,.84,.36],[.5,.93,.36],.014,0x7a90a8)}}};
// the wide black range somebody cooks on
const range={w:1.05,d:.62,h:.86,front:.7,use:1,wall:'any',c:[0x34363a,0x3f4a4a,0x4a3a34,0xc9ccc0],draw(T){const{w,d}=T,c=T.o.c,k=mix(c,1.3);T.box(0,w,.14,.8,0,d-.02,c);T.box(-.02,w+.02,.8,.86,0,d+.02,mix(c,1.12),{f:'flrt'});for(const x of[.06,w-.12])T.box(x,x+.06,0,.14,.08,d-.08,c,{f:'flr'});T.box(.07,w*.44,.28,.7,d-.02,d,k,{f:'flrt'});T.box(w*.5,w-.07,.28,.7,d-.02,d,k,{f:'flrt'});T.box(w*.56,w-.13,.6,.62,d,d+.03,ST,{f:'flrtu'});for(let i=0;i<3;i++)T.box(.13,w*.38,.36+i*.09,.4+i*.09,d,d+.002,0xe07a30,{f:'f',g:0xa0400c});for(const x of[.2,.52,.84])T.cyl(x*w/1.05,.34,.86,.868,.11,mix(c,.7),{n:8});T.box(0,w,1.28,1.32,0,.24,c,{f:'flrtu'});for(const x of[.02,w-.06])T.box(x,x+.04,.86,1.28,0,.05,c,{f:'flr'});T.cyl(w*.8,.12,1.32,T.o.top||2.7,.065,c,{n:6,cap:0});T.cyl(w*.2,.34,.868,1.04,.12,T.pick([0x4a6a7a,0xb8bcb8,0xa8483f]),{n:9});if(T.R()<.6){T.cyl(w*.52,.36,.868,.9,.13,0x2a2a2e,{n:9});T.bar([w*.52,.89,.48],[w*.52,.9,.72],.014,0x2a2a2e)}T.cyl(w*.3,.12,1.32,1.45,.06,T.pick(PAINT),{n:6})}};
const crock={w:.42,d:.42,h:.92,corner:1,front:.3,draw(T){T.box(.03,.39,.36,.4,.03,.39,0x8a5a3a,{f:'flrbt'});for(const x of[.04,.34])for(const z of[.04,.34])T.box(x,x+.05,0,.36,z,z+.05,0x7a4f35,{f:'flrb'});const c=T.o.c||0xd9cdb4;T.cyl(.21,.21,.4,.78,.14,c,{n:9,r2:.17,cap:0});T.cyl(.21,.21,.5,.53,.158,0x4a6a8a,{n:9,cap:0});T.cyl(.21,.21,.78,.8,.18,0xb08657,{n:9});T.bar([.21,.82,.2],[.44,.88,.26],.012,ST);T.cyl(.2,.2,.8,.85,.05,ST,{n:7})}};
const washstand={w:.74,d:.44,h:.8,front:.4,c:WOODS,draw(T){const{w,d}=T,c=T.o.c;T.box(0,w,.74,.78,0,d,c,{f:'flrtu'});for(const x of[.03,w-.09])for(const z of[.03,d-.09])T.box(x,x+.06,0,.74,z,z+.06,mix(c,.86),{f:'flrb'});T.box(.05,w-.05,.2,.24,.05,d-.05,c,{f:'ft'});T.box(0,w,.78,.98,0,.02,c,{f:'flrt'});T.cyl(w*.36,.25,.78,.9,.1,0xf0f0ea,{n:10,r2:.18,t:0xa8c0c8});T.cyl(w*.78,.2,.78,.95,.075,0xf0f0ea,{n:8,r2:.06});T.cyl(w*.78,.2,.95,1.04,.05,0xf0f0ea,{n:8,r2:.07,cap:0});T.box(w-.02,w+.02,.42,.72,.1,.34,T.o.towel??0xd9c0a0,{f:'flrb'})}};
const LAMP={y:.3,r:4,p:.7,c:0xffc070};
const lantern=drawIt(.24,.24,.4,T=>{T.cyl(.12,.12,0,.08,.09,0x8a3f34,{n:8});T.cyl(.12,.12,.08,.26,.075,0xffe0a0,{n:8,cap:0,g:0xb07028});T.cyl(.12,.12,.26,.32,.08,0x8a3f34,{n:8,r2:.04});for(const s of[-1,1])T.bar([.12+s*.095,.08,.12],[.12+s*.095,.3,.12],.006,IR);T.bar([.03,.3,.12],[.12,.42,.12],.005,IR);T.bar([.21,.3,.12],[.12,.42,.12],.005,IR)},{lamp:LAMP});
const fan=drawIt(.36,.24,.46,T=>{const c=T.o.c||0x4a6a6a;T.cyl(.18,.12,0,.04,.11,c,{n:8});T.bar([.18,.04,.1],[.18,.24,.1],.018,c);T.box(.13,.23,.22,.32,.02,.1,c);ring(T,.18,.29,.16,.16,.006,ST,11);for(let i=0;i<3;i++){const a=i*TAU/3+.3;T.face([[.18,.29,.13],[.18+Math.cos(a)*.14,.29+Math.sin(a)*.14,.12],[.18+Math.cos(a+.7)*.14,.29+Math.sin(a+.7)*.14,.15]],[0,0,1],0xc9b070)}for(let i=0;i<4;i++){const a=i*.785;T.bar([.18+Math.cos(a)*.16,.29+Math.sin(a)*.16,.17],[.18-Math.cos(a)*.16,.29-Math.sin(a)*.16,.17],.003,ST)}},{c:[0x4a6a6a,0x6a7a5a,0x8a3f34,0x3a3a40]});
// turns slowly in your mind: four blades under the ceiling
const cfan=drawIt(1.5,1.5,.3,T=>{T.bar([.75,.12,.75],[.75,.42,.75],.02,0x6a5040);T.cyl(.75,.75,.04,.14,.1,0x6a5040,{n:8,under:1});for(let i=0;i<4;i++)T.turn(.75,.75,i*1.571+(T.o.a||.4),()=>T.box(.85,1.48,.08,.095,.67,.83,0xa57a50,{f:'flrbtu'}))});
/* ---------- of animals and the road ---------- */
const HAY=[0xd0b060,0xc4a454,0xd9bd74];
const bale={w:.95,d:.46,h:.42,c:HAY,draw(T){const{w,d,h}=T,c=T.o.c;T.box(0,w,0,h,0,d,c,{t:mix(c,1.1)});for(const x of[w*.28,w*.7])T.box(x,x+.025,-.0,h+.004,-.003,d+.004,0x7a5a38,{f:'ft'})}};
// a stack: o.nx wide, o.ny high, with a step or two missing
const bales={w:1.95,d:.95,h:1.3,c:HAY,front:.4,draw(T){const nx=T.o.nx||2,ny=T.o.ny||3,nz=T.o.nz||2,{w,d}=T,a=w/nx,b=d/nz,e=T.o.e||.42;for(let k=0;k<nz;k++)for(let i=0;i<nx;i++){const n=Math.max(1,ny-(k===nz-1&&nz>1?(T.R()<.6?1:0)+(i===nx-1?1:0):0));for(let j=0;j<n;j++){const c=T.pick(HAY),x=i*a,y=j*e,z=k*b;T.box(x+.008,x+a-.008,y,y+e-.012,z+.006,z+b-.006,c,{f:'flrt',t:mix(c,1.1)});for(const g of[.28,.7])T.box(x+a*g,x+a*g+.022,y,y+e-.012,z+b-.005,z+b-.002,0x7a5a38,{f:'f'})}}}};
const straw={w:1.6,d:1.1,h:.01,solid:false,draw(T){for(let i=0;i<26;i++){const x=T.rr(.1,T.w-.1),z=T.rr(.1,T.d-.1),a=T.R()*3.1,l=T.rr(.05,.13);T.face([[x-Math.cos(a)*l,.004+i*.0002,z-Math.sin(a)*l],[x+Math.cos(a)*l,.004+i*.0002,z+Math.sin(a)*l],[x+Math.cos(a)*l+.012,.004+i*.0002,z+Math.sin(a)*l+.012],[x-Math.cos(a)*l+.012,.004+i*.0002,z-Math.sin(a)*l+.012]],[0,1,0],T.pick(HAY))}}};
const sacks={w:1.5,d:.8,h:1.5,front:.45,c:[0xc9b48a,0xb89f74,0xd9c9a4],draw(T){const{w,d,h}=T,n=Math.max(1,Math.round(h/.19)),nx=Math.max(1,Math.round(w/.72)),k=w/nx,m=T.o.mark;for(let j=0;j<n;j++)for(let i=0;i<nx;i++){if(j===n-1&&T.R()<.35)continue;const c=mix(T.o.c,T.rr(.92,1.06)),s=(j%2)*.03,y=j*h/n;T.box(i*k+.015+s,(i+1)*k-.02+s-.03,y+.012,y+h/n-.012,.02,d-.04-T.R()*.05,c,{f:'flrtu',t:mix(c,1.06)});if(m&&j%2===0&&T.R()<.7)T.box(i*k+k*.36,i*k+k*.62,y+.05,y+h/n-.05,d-.02,d-.018,m,{f:'f'})}}};
const bucket=drawIt(.32,.32,.32,T=>{const c=T.o.c||0xb8bcb8;T.cyl(.16,.16,0,.28,.1,c,{n:9,r2:.14,t:T.o.fill??0x7aa0b0});T.bar([.02,.28,.16],[.1,.4,.16],.006,IR);T.bar([.1,.4,.16],[.22,.4,.16],.006,IR);T.bar([.22,.4,.16],[.3,.28,.16],.006,IR)},{h:.29});
const trough={w:1.5,d:.5,h:.5,front:.4,c:[0x8a6a4a,0x8f969a],draw(T){const{w,d,h}=T,c=T.o.c;T.box(0,w,.12,h,0,d,c,{f:'flrb'});T.box(.04,w-.04,h-.1,h-.09,.04,d-.04,T.o.fill??0x6f98a4,{f:'t'});for(const[a,b,e,f]of[[0,w,0,.04],[0,w,d-.04,d],[0,.04,.04,d-.04],[w-.04,w,.04,d-.04]])T.box(a,b,h-.1,h,e,f,mix(c,1.1),{f:'flrbt'});for(const x of[.08,w-.18])T.box(x,x+.1,0,.12,.04,d-.04,mix(c,.7),{f:'flrb'})}};
// a dog, lying unless o.up
const DOG=[0xb08657,0x4a3a30,0xd9cdb4,0x8a5a3a,0x7a7468,0xc98f5a];
const dog={w:.86,d:.44,h:.3,c:DOG,solid:false,draw(T){const c=T.o.c,k=mix(c,.84);if(T.o.sit){T.box(.24,.56,.02,.3,.1,.34,c);T.bar([.42,.16,.22],[.56,.52,.22],.105,c);T.box(.5,.72,.5,.68,.13,.31,c);T.box(.7,.84,.5,.59,.17,.27,k);T.box(.82,.85,.55,.59,.2,.24,0x22201e,{f:'flrt'});for(const z of[.11,.27])T.box(.5,.56,.6,.74,z,z+.06,k,{f:'flrtb'});for(const z of[.13,.26])T.box(.58,.64,0,.32,z,z+.06,k,{f:'flrb'});T.bar([.26,.05,.22],[.06,.06,.32],.024,k)}else{T.box(.16,.64,.0,.2,.06,.34,c,{t:mix(c,1.1)});T.box(.6,.8,.02,.17,.1,.29,c);T.box(.78,.88,.02,.1,.14,.25,k);T.box(.87,.885,.06,.1,.17,.22,0x22201e,{f:'flrt'});for(const z of[.08,.26])T.box(.62,.7,.1,.185,z,z+.055,k,{f:'flrtb'});T.box(.56,.78,0,.05,.32,.39,k,{f:'flrt'});T.box(.2,.4,0,.06,.32,.4,k,{f:'flrt'});T.bar([.17,.05,.18],[.0,.03,.3],.022,k)}if(T.o.patch!=null)T.box(.3,.46,.201,.203,.08,.3,T.o.patch,{f:'t'})}};
const FUR=[0x2f2c2c,0xc98a4a,0x8a8480,0xf0e6d4,0x6a5644];
const cat={w:.4,d:.24,h:.24,c:FUR,solid:false,draw(T){const c=T.o.c,k=mix(c,.88);if(T.o.sit){T.cyl(.2,.1,0,.24,.09,c,{n:7,r2:.055});T.box(.13,.27,.22,.33,.06,.18,c);for(const x of[.135,.225])T.box(x,x+.04,.33,.37,.08,.11,k,{f:'flrt'});T.bar([.27,.02,.08],[.36,.03,.16],.016,k);for(const x of[.155,.215])T.box(x,x+.025,.27,.29,.18,.183,0xd9c050,{f:'f'})}else{T.box(.08,.36,0,.12,.04,.2,c,{t:mix(c,1.1)});T.box(.0,.13,.04,.15,.06,.19,c);for(const z of[.065,.145])T.box(.05,.08,.15,.185,z,z+.035,k,{f:'flrtb'});T.box(.12,.38,0,.035,.2,.235,k,{f:'flrt'})}}};
const hen={w:.36,d:.24,h:.38,c:[0xf0ead8,0xa8583a,0x3a3634],solid:false,draw(T){const c=T.o.c;T.ball(.16,.18,.12,.11,c,{n:7,m:4,sy:.85});T.bar([.07,.2,.12],[-.02,.32,.12],.035,mix(c,.86));T.bar([.23,.2,.12],[.27,.32,.12],.035,c);T.ball(.28,.33,.12,.042,c,{n:5,m:3});T.box(.26,.3,.36,.4,.112,.128,0xc83a30);T.box(.315,.345,.32,.335,.11,.13,0xe0b050);for(const z of[.09,.15])T.bar([.16,.0,z],[.16,.1,z],.007,0xd9a040)}};
// a horse or a mule, seen whole: o.ears long for a mule. It faces to the right
const horse={w:1.95,d:.6,h:1.65,c:[0x7a4a30,0x4a3a34,0xb08a60,0x9a9088],solid:(w,d)=>[[.2,1.7,.05,.55,0,1.5]],draw(T){const c=T.o.c,k=mix(c,.72),m=T.o.mane??mix(c,.45),z=.3,D=T.o.low?.34:0;for(const[x,e]of[[.42,.14],[.42,.38],[1.22,.14],[1.22,.38]])T.box(x,x+.11,.06,.86,e,e+.1,k,{f:'flrb'});for(const[x,e]of[[.41,.13],[.41,.37],[1.21,.13],[1.21,.37]])T.box(x,x+.13,0,.07,e,e+.12,0x2f2a28,{f:'flrb'});T.box(.34,1.38,.78,1.28,.08,.52,c,{f:'flrbtu',t:mix(c,1.08)});T.box(.3,.4,.9,1.22,.14,.46,mix(c,.95),{f:'flrb'});T.bar([1.3,1.14,z],[1.58,1.58-D,z],.12,c);T.bar([1.22,1.27,z],[1.5,1.7-D,z],.035,m);T.bar([1.56,1.58-D,z],[1.88,1.36-D,z],.085,c);T.box(1.82,1.95,1.27-D,1.42-D,.22,.38,T.o.nose??mix(c,.7));const L=T.o.ears||.12;for(const e of[.24,.33])T.bar([1.53,1.66-D,e],[1.5,1.68+L-D,e+(e-.285)*.5],.026,k);T.bar([.32,1.2,z],[.2,.6,z],.045,m);if(T.o.halter){T.bar([1.66,1.38-D,.205],[1.72,1.6-D,.205],.012,T.o.halter);T.bar([1.66,1.38-D,.395],[1.72,1.6-D,.395],.012,T.o.halter)}if(T.o.blanket!=null)T.box(.6,1.05,.95,1.295,.065,.535,T.o.blanket,{f:'flrbt'})}};
// one side of a stall: posts and three rails
const rails=(w,h,o={})=>({w,d:.1,h,front:0,c:[0x8a6a4a,0x9a7a56,0x7a6450],draw(T){const c=T.o.c,n=o.n||3;for(const x of[0,...(w>2.6?[w/2-.05]:[]),w-.1])T.box(x,x+.1,0,h,0,.1,mix(c,.86),{f:'flrbt'});for(let i=0;i<n;i++){const y=h*(i+.62)/n;T.box(.02,w-.02,y-.07,y+.07,.03,.07,mix(c,1+i*.04),{f:'fbtu'})}},...o});
// a pen against the wall with a rail in front: o.beast draws who's in it
const stall={w:2.1,d:1.5,h:1.35,front:.5,c:[0x8a6a4a,0x9a7a56,0x7a6450],solid:(w,d)=>[[0,w,0,d,0,1.2]],draw(T){const{w,d,h}=T,c=T.o.c;for(const x of[0,w-.09]){T.box(x,x+.09,0,h+.12,d-.09,d,mix(c,.8),{f:'flrbt'});T.box(x+.02,x+.07,.12,h,.0,d-.09,c,{f:'lrt'})}for(let i=0;i<3;i++)T.box(.09,w-.09,.3+i*.38,.46+i*.38,d-.06,d-.02,mix(c,1.06),{f:'fbtu'});T.box(.1,w-.1,.004,.02,.04,d-.1,0xc4a454,{f:'t'});if(T.o.name)card(T,w/2,1.1,d-.018,T.o.name,.012,0xe6dcc6);if(T.o.beast)T.o.beast(T)}};
// a saddle over a rail; stands on what it's put on
const saddle={w:.62,d:.56,h:.5,c:[0x8a4a28,0x6a3a24,0xa8683a],solid:false,draw(T){const c=T.o.c,k=mix(c,.8);T.box(.06,.56,.1,.17,.12,.44,c,{f:'flrbt',t:mix(c,1.15)});T.box(.02,.12,.12,.32,.1,.46,k,{f:'flrbt'});T.bar([.5,.14,.28],[.57,.34,.28],.05,k);T.cyl(.58,.28,.34,.38,.045,mix(c,1.2),{n:7});for(const z of[.02,.48]){T.box(.14,.5,-.16,.12,z,z+.06,mix(c,.95),{f:'flrb'});T.box(.27,.35,-.42,-.16,z+.01,z+.05,k,{f:'flrb'});T.box(.24,.38,-.5,-.42,z-.02,z+.08,0xc09a68,{f:'flrbt'})}}};
// straps, reins and a collar on pegs
const tack={w:1.1,d:.12,h:1,o:{y:.95},solid:false,wall:'any',c:[0x6a3a24,0x8a4a28],draw(T){const{w}=T;T.box(0,w,.88,.96,0,.03,0x9a7a56,{f:'flrtu'});for(let x=.1,i=0;x<w-.05;x+=.24,i++){const c=T.pick([0x6a3a24,0x8a4a28,0x3a2a24]);T.box(x-.015,x+.015,.88,.92,.03,.1,0xb08657,{f:'flrtu'});if(i%3===2){for(let j=0;j<8;j++){const a=j*.785,b=a+.785;T.bar([x+Math.cos(a)*.11,.62+Math.sin(a)*.2,.07],[x+Math.cos(b)*.11,.62+Math.sin(b)*.2,.07],.03,c)}}else{const l=T.rr(.4,.75);T.bar([x-.035,.88,.06],[x-.05,.88-l,.06],.011,c);T.bar([x+.035,.88,.06],[x+.05,.88-l,.06],.011,c);T.bar([x-.05,.88-l,.06],[x+.05,.88-l,.06],.011,c);T.box(x-.045,x+.045,.88-l*.4,.88-l*.4+.03,.05,.08,ST,{f:'flrt'})}}}};
const HATC=[0xc9b48a,0x6a5040,0x3a3634,0xd9cdb4,0x8a7a68,0x7a4a34,0xa89a80];
const hatD=(T,x,y,z,c,s=1)=>{T.cyl(x,z,y,y+.012,.17*s,c,{n:10,under:1});T.cyl(x,z,y+.012,y+.13*s,.092*s,c,{n:8,r2:.075*s,t:mix(c,.8)});T.cyl(x,z,y+.014,y+.034,.096*s,mix(c,.5),{n:8,cap:0})};
const hat=drawIt(.36,.36,.14,T=>hatD(T,.18,0,.18,T.o.c),{c:HATC});
// hats on pegs, crown to you: o.n how many in a row, o.rows, o.gone how many pegs hold nothing
const hatwall={w:1.6,d:.18,h:.5,o:{y:1.3},solid:false,wall:'any',draw(T){const n=T.o.n||4,m=T.o.rows||1,{w,h}=T;let k=0;for(let j=0;j<m;j++){const y=h*(j+.5)/m;T.box(0,w,y+.08,y+.12,0,.02,0x8a6a4a,{f:'flrtu'});for(let i=0;i<n;i++,k++){const x=w*(i+.5)/n;T.box(x-.012,x+.012,y+.08,y+.11,.02,.1,0xb08657,{f:'flrt'});if((T.o.gone||[]).includes(k))continue;const c=T.o.cs?T.o.cs[k%T.o.cs.length]:T.pick(HATC),q=(T.o.s||.8)*(T.o.grow?LE(.75,1.15,k/(n*m-1)):1);disc(T,x,y+.02,.1+k*.0002,.165*q,mix(c,.92),12);T.turn(x,.1,0,()=>{const P=[0,1,2,3,4,5,6,7].map(e=>[Math.cos(e*.785),Math.sin(e*.785)]);for(let e=0;e<8;e++){const[a,b]=P[e],[f,g]=P[(e+1)%8];T.face([[x+a*.09*q,y+.02+b*.09*q,.1],[x+f*.09*q,y+.02+g*.09*q,.1],[x+f*.075*q,y+.02+g*.075*q,.19],[x+a*.075*q,y+.02+b*.075*q,.19]],[a+f,b+g,.2],c)}disc(T,x,y+.02,.19,.075*q,mix(c,1.08),8)})}}}};
// boots in a row, small to large with o.grow
const boots={w:1.1,d:.32,h:.36,solid:false,c:[0x7a4a30],draw(T){const n=T.o.n||4,s=T.w/n;for(let i=0;i<n;i++){const k=T.o.grow?LE(.55,1.05,i/Math.max(1,n-1)):T.rr(.9,1.05),c=T.o.cs?T.o.cs[i%T.o.cs.length]:T.pick([0x7a4a30,0x4a3428,0x9a6a42,0x2f2a28,0x8a5a3a]);for(const e of[0,.11*k]){const x=i*s+.02+e;T.box(x,x+.085*k,0,.07*k,.04,.04+.27*k,c,{t:mix(c,1.1)});T.box(x,x+.085*k,.07*k,.34*k,.04,.04+.12*k,mix(c,.95),{f:'flrbt',t:0x2a2422})}}}};
const shoesW={w:1.2,d:.05,h:.4,o:{y:1.4},solid:false,wall:'any',draw(T){const n=Math.max(2,Math.round(T.w/.2));for(let i=0;i<n;i++){const x=.1+i*(T.w-.2)/(n-1),y=.2+((i*7)%3-1)*.02;for(let j=0;j<6;j++){const a=-.6+j*.73+(T.o.down?3.14:0),b=a+.73;T.bar([x+Math.cos(a)*.058,y+Math.sin(a)*.07,.022],[x+Math.cos(b)*.058,y+Math.sin(b)*.07,.022],.012,T.o.c||0x5a5a5e)}}}};
/* ---------- of the house ---------- */
const rocker={w:.62,d:.78,h:1.08,c:[0x8a5a3a,0xb08657,0xe6dcc6,0x5a7a78],top:.42,solid:[[0,.62,.06,.72,0,.44]],sit:[[.31,.42,.44]],front:.4,draw(T){const c=T.o.c,k=mix(c,.86);for(const x of[.04,.52]){for(let i=0;i<5;i++){const a=i/5*2-1,b=(i+1)/5*2-1;T.bar([x+.03,.035+a*a*.07,.39+a*.38],[x+.03,.035+b*b*.07,.39+b*.38],.02,k)}for(const z of[.16,.62])T.box(x,x+.06,.06,z>.5?.62:.42,z,z+.05,k,{f:'flrb'});T.box(x-.02,x+.08,.62,.65,.12,.7,c,{f:'flrbtu'})}T.box(.04,.58,.38,.43,.14,.68,T.o.seat??c,{f:'flrbtu',t:mix(T.o.seat??c,1.08)});for(let i=0;i<5;i++)T.bar([.1+i*.105,.43,.15],[.1+i*.105,1.0,.02],.014,c);T.box(.04,.58,.96,1.08,-.02,.03,c,{f:'flrbtu'});if(T.o.throw!=null)T.box(.12,.5,.56,1.1,-.028,.1,T.o.throw,{f:'fbt'})}};
const trunk={w:.92,d:.5,h:.52,c:[0x5a4030,0x3f5a5a,0x7a4a34,0x4a4a50],front:.4,draw(T){const{w,d,h}=T,c=T.o.c;T.box(0,w,.02,h*.68,0,d,c);T.box(-.01,w+.01,h*.68,h,-.01,d+.01,mix(c,1.12),{f:'flrt'});for(const x of[.12,w-.18])T.box(x,x+.06,.02,h+.004,-.0,d+.015,0xb08657,{f:'ft'});T.box(w/2-.05,w/2+.05,h*.56,h*.76,d+.01,d+.03,0xc8a64f,{f:'flrtu'});if(T.o.label)card(T,w/2,h*.2,d+.002,T.o.label,.012)}};
const screen={w:1.5,d:.1,h:1.75,front:0,c:CLOTH,draw(T){const{w,h}=T,n=3;for(let i=0;i<n;i++){const a=w*i/n,b=w*(i+1)/n,z=i%2?.06:.02;T.box(a+.01,b-.01,.08,h,z,z+.025,0x8a6a4a,{f:'flrbt'});for(const[e,m]of[[z+.026,1],[z-.001,-1]])T.face([[a+.05,.14,e],[b-.05,.14,e],[b-.05,h-.06,e],[a+.05,h-.06,e]],[0,0,m],T.o.c)}}};
// a curtain on a wire, from the wall into the room
const curtain=(w,c,h=1.95)=>({w,d:.08,h,front:0,solid:false,draw(T){const n=Math.max(4,Math.round(w/.14));for(let i=0;i<n;i++){const a=w*i/n,b=w*(i+1)/n,z=i%2?.02:.055,e=i%2?.055:.02;for(const m of[1,-1])T.face([[a,.08,z],[b,.08,e],[b,h-.03,e],[a,h-.03,z]],[0,0,m],c,i%2?.9:1)}T.bar([0,h,.04],[w,h,.04],.01,IR)}});
// a thin wall of boards, for a room that has been made two of
const board=(l,h=2.3,c=0xd0c4a8)=>({w:l,d:.07,h,front:0,draw(T){T.box(0,l,0,h,0,.07,c,{f:'flrbt'});for(let x=.24;x<l-.05;x+=.24)for(const[z,m]of[[.0715,1],[-.0015,-1]])T.face([[x,0,z],[x+.014,0,z],[x+.014,h,z],[x,h,z]],[0,0,m],mix(c,.84));T.box(0,l,h,h+.04,-.01,.08,mix(c,.9),{f:'flrbt'})}});
// small photographs, many: o.n
const photos={w:1.6,d:.03,h:1.1,o:{y:1.02},solid:false,wall:'any',draw(T){const{w,h}=T,nx=T.o.nx||Math.floor(w/.19),ny=T.o.ny||Math.floor(h/.23);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=w*(i+.5)/nx,y=h*(j+.5)/ny,a=T.rr(.055,.075),b=T.rr(.07,.095),s=T.pick([0xc98f6a,0x8a5a42,0xe6c0a0,0x5f4032,0xd9a57a]);T.box(x-a,x+a,y-b,y+b,0,.014,T.pick([0x6a4535,0x2f2f34,0xb08d57,0xe6dcc6]),{f:'flrtu'});T.box(x-a+.014,x+a-.014,y-b+.014,y+b-.014,.014,.0155,T.pick([0xd9cdb0,0xb8b0a0,0xc9c0a8]),{f:'f'});T.box(x-.034,x+.034,y-b+.014,y-.014,.0155,.017,T.pick([0x4a4a50,0x7a6a58,0xf0ead8,0x5a5048]),{f:'f'});T.box(x-.019,x+.019,y-.014,y+.034,.0155,.0172,s,{f:'f'});T.box(x-.023,x+.023,y+.024,y+.044,.0155,.0176,T.pick([0x2f2622,0x6a4a34,0x8a8078]),{f:'f'})}}};
const ristra=drawIt(.22,.18,.8,T=>{T.bar([.11,.0,.05],[.11,.8,.05],.006,0xb08657);for(let j=0;j<7;j++)for(let i=0;i<3;i++){const c=T.o.c||T.pick([0xa83028,0x8a2420,0xc04030]);T.bar([.11,.66-j*.09,.07],[.11+(i-1)*.075,.56-j*.09,.11-Math.abs(i-1)*.03],.022,c)}},{o:{y:1.2},wall:'any'});
const santo=drawIt(.4,.2,.5,T=>{T.box(0,.4,0,.03,0,.2,0x8a5a3a,{f:'flrtu'});T.cyl(.2,.1,.03,.32,.055,0x4a6a8a,{n:7,r2:.03});T.ball(.2,.36,.1,.036,0xc98f6a,{n:6,m:4});for(const x of[.06,.33])T.cyl(x,.1,.03,.12,.026,0xf6efda,{n:6,g:0x6a5020})},{lamp:{y:.2,r:2.6,p:.5,c:0xffb860},o:{y:1.3},wall:'any'});
const keysW={w:1.5,d:.05,h:1.1,o:{y:.95},solid:false,wall:'any',draw(T){const{w,h}=T;T.box(0,w,0,h,0,.02,T.o.c||0x7a5a40,{f:'flrtu'});const nx=T.o.nx||9,ny=T.o.ny||4;let k=0;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++,k++){const x=w*(i+.5)/nx,y=h*(j+.75)/ny;T.box(x-.006,x+.006,y,y+.012,.02,.05,0xc8a64f,{f:'flrt'});if((T.o.gone||[]).includes(k))continue;const c=T.pick([0xc8a64f,0x8a8e90,0x5a5a5e,0xb08d57]),l=T.rr(.06,.13);ring(T,x,y-.02,.042,.018,.006,c,4);T.box(x-.006,x+.006,y-.04-l,y-.036,.038,.046,c,{f:'flr'});T.box(x-.006,x+.022,y-.04-l,y-.02-l,.038,.046,c,{f:'flrtu'});if(T.R()<.6)T.box(x+.01,x+.05,y-.11,y-.045,.03,.033,0xe6dcc6,{f:'f'})}}};
const mapW={w:1.5,d:.03,h:1,o:{y:1.05},solid:false,wall:'any',draw(T){const{w,h}=T,c=T.o.c||0xe6dcb8;T.box(0,w,0,h,0,.012,c,{f:'flrtu'});for(let i=0;i<(T.o.n||6);i++){const x=T.rr(.1,w-.3),y=T.rr(.1,h-.25);T.box(x,x+T.rr(.1,.25),y,y+T.rr(.08,.18),.012,.0128+i*.0002,mix(c,T.rr(.86,.95)),{f:'f'})}const L=(a,b,k,q)=>T.bar([a[0]*w,a[1]*h,.0145],[b[0]*w,b[1]*h,.0145],q||.004,k);for(const l of T.o.lines||[[.05,.3,.95,.62],[.42,.04,.55,.96]])L([l[0],l[1]],[l[2],l[3]],l[4]??0x8a4a38,l[5]);for(const p of T.o.pins||[])T.box(p[0]*w-.01,p[0]*w+.01,p[1]*h-.01,p[1]*h+.01,.0145,.03,p[2]??0xb83f34,{f:'flrtu'});for(const y of[-.02,h])T.box(-.02,w+.02,y,y+.02,0,.03,0x5a4030,{f:'flrtu'})}};
const tire=drawIt(.68,.24,.66,T=>{const c=0x2f2f32;for(let i=0;i<10;i++){const a=i/10*TAU,b=(i+1)/10*TAU,P=(t,r,z)=>[.34+Math.cos(t)*r,.33+Math.sin(t)*r,z];T.face([P(a,.33,.04),P(b,.33,.04),P(b,.33,.2),P(a,.33,.2)],[Math.cos((a+b)/2),Math.sin((a+b)/2),0],c);T.face([P(a,.33,.2),P(b,.33,.2),P(b,.2,.2),P(a,.2,.2)],[0,0,1],mix(c,1.25));T.face([P(a,.2,.05),P(b,.2,.05),P(b,.2,.2),P(a,.2,.2)],[-Math.cos((a+b)/2),-Math.sin((a+b)/2),0],mix(c,.7))}},{solid:true,front:.2,wall:'any'});
const tires={w:.7,d:.7,h:.9,front:.3,draw(T){const n=Math.max(1,Math.round(T.h/.18));for(let i=0;i<n;i++){const a=T.rr(-.03,.03);T.cyl(.35+a,.35-a,i*.18+.01,i*.18+.17,.33,i%2?0x35353a:0x2b2b2f,{n:11,t:0x3c3c40})}T.cyl(.35,.35,n*.18-.01,n*.18+.001,.19,0x18181a,{n:9})}};
const pile=(c,n=3)=>drawIt(.34,.3,n*.05,T=>{for(let i=0;i<n;i++)T.box(.01,.33,i*.05,i*.05+.045,.01,.29,Array.isArray(c)?c[i%c.length]:c,{f:'flrt'})});
const parcel=(w,h,c=0xb89868,s=0xe6dcc6)=>drawIt(w,w*.7,h,T=>{T.box(0,w,0,h,0,w*.7,c);T.box(w*.46,w*.54,0,h+.003,-.002,w*.7+.003,s,{f:'ft'});T.box(0,w,h+.001,h+.003,w*.32,w*.38,s,{f:'t'})});
const pie=drawIt(.28,.28,.07,T=>{const c=T.o.c||0xc98f4a;T.cyl(.14,.14,0,.045,.1,ST,{n:10,r2:.135,cap:0});T.cyl(.14,.14,.04,.062,.13,c,{n:10,r2:.1,t:mix(c,1.12)});if(T.o.cut){T.face([[.14,.064,.14],[.27,.064,.13],[.22,.064,.24]],[0,1,0],T.o.in||0x8a2f38)}else for(let i=0;i<3;i++)T.box(.08,.2,.062,.065,.085+i*.045,.098+i*.045,T.o.in||0x8a2f38,{f:'t'})});
const bottle=drawIt(.08,.08,.28,T=>{T.cyl(.04,.04,0,.17,.034,T.o.c,{n:6});T.cyl(.04,.04,.17,.27,.03,T.o.c,{n:6,r2:.012})},{c:[0x4a7a5a,0x8a5a3a,0xb8c8c4,0x3f5a7a]});
// something long hung or leant: rods, poles, irons
const poles={w:1.3,d:.16,h:2.1,wall:'blank',solid:false,front:.1,draw(T){const n=T.o.n||7,{w,h}=T;for(const y of[.45,1.35])T.box(0,w,y,y+.07,0,.05,0x8a6a4a,{f:'flrtu'});for(let i=0;i<n;i++){const x=w*(i+.5)/n,l=h*T.rr(.82,1),c=T.pick(T.o.cs||[0xb08657,0x8a5a3a,0x6a7a4a]);T.bar([x,.02,.09],[x+T.rr(-.02,.02),l,.07],.011,c);if(T.o.reel!==0){T.cyl(x+.02,.12,.5,.56,.035,ST,{n:7});T.box(x-.017,x+.017,.05,.36,.07,.105,0xc09a68,{f:'flrt'})}}}};
/* ---------- a place, and the rooms of a home by their own names ---------- */
const safe=H=>{if(H.safe)return H;H.safe=1;const L=H.look;H.look=(q,t)=>{if(q)L(q,t)};return H};
// the same person looks the same wherever and whenever they're met; people who live together are of one family
const TONES=[0xf0c9a4,0xe3b48f,0xd9a57a,0xc98f6a,0xb97c56,0xa56a48,0x8a5a42,0x6b4531],HAIRS=[0x2b211d,0x1f1a1a,0x4a3428,0x7a5236,0xa87a4a,0x5a2f24],GRAYS=[0xd9d4cc,0xb8b4ac,0x9a948c],TOPS=[0x6fa08f,0x7a4a6b,0xd98b3a,0x4f6f8f,0xb0584a,0x8a9a5a,0xe0c070,0x5a5a78,0xd9d0bc,0x3f6b66,0xa8706a,0x7a90a8],WHO=new Map();
const dress=(n,o,F)=>{for(const f of F){const L=f.look,h=I.hash(f.name+'who')>>>3,b=I.hash(n+'fam')>>>4;let w=WHO.get(f.name);if(!w){const home=o.home&&(!o.main||L.up),t=Math.max(0,Math.min(7,home?b%7+h%2:L.style==='afro'?5+h%3:h%8));WHO.set(f.name,w={skin:TONES[L.style==='afro'?Math.max(4,t):t],hair:L.old?GRAYS[h%3]:t>3?HAIRS[h%3]:HAIRS[h%6],h:L.old?.94:.95+(h%10)*.012})}Object.assign(L,w,{top:TOPS[(h+(f.hours[0]|0)*(o.main?0:1))%12]});delete L.old;delete f.fam}return F};
const place=(n,o)=>{const q=S[n]={plain:false,...o,...(typeof o.folk==='string'?{folk:dress(n,o,folk(o.folk))}:{})};for(const k of['main','side','store','up','entry'])if(o[k])q[k]=(H,r,u)=>o[k](safe(H),r,u);
 // a shop with a home behind it or over it: whoever is marked `up` belongs to the home, the others to the shop
 if(o.main&&o.home&&q.folk){q.house={plain:false,home:o.home,folk:q.folk.filter(f=>f.up)};q.folk=q.folk.filter(f=>!f.up)}};
// the rooms of the home are told so when the house is planned (otherwise everybody would be in both, twice)
{const h=I.kinds.h;if(h){I.kinds.h=(B,R,P,pen)=>{const k=h(B,R,P,pen),q=k!==false&&I.spotOf(B.l);if(q&&q.house)for(const r of B.rooms)if(r.unit==='home')r.spot=q.house;return k};Object.assign(I.kinds.h,h)}}
// R: what's particular in which room (as spots.js names them: r0, front1, w1r ...), '*' any other. It answers 1 if the room is finished with that; otherwise the ordinary furniture is put after it. u.w.beds: how many ordinary beds
const home=(o,R={})=>{const d=(H,r,u)=>{if(r._t)return;r._t=1;safe(H);u.w.beds=o.beds??1;const f=R[id(r)]||R['*'];if(f&&f(H,r,u)===1)fin(H)};return{...o,living:d,kitchen:d,bed0:d,bath:d,pass:d}};
const hst={w:.36,d:.36,h:.72,c:[0x8a3f34,0x3f5a5a,0x9a6a42],sit:[[.18,.18,.72]],front:0,draw(T){const c=T.o.c;T.cyl(.18,.18,.66,.72,.17,c,{n:9,under:1,t:mix(c,1.1)});T.cyl(.18,.18,.03,.66,.035,ST,{n:6,cap:0});T.cyl(.18,.18,0,.03,.16,ST,{n:9});T.cyl(.18,.18,.22,.24,.12,ST,{n:8})}};
const bunk={w:.9,d:1.95,h:1.7,c:WOODS,front:0,corner:1,sit:[[.45,1.6,.44,0]],draw(T){const{w,d}=T,c=T.o.c;for(const x of[0,w-.06])for(const z of[0,d-.06])T.box(x,x+.06,0,1.7,z,z+.06,c,{f:'flrbt'});for(const y of[.28,1.15]){T.box(.02,w-.02,y,y+.08,.02,d-.02,mix(c,.9),{f:'flrbu'});T.box(.04,w-.04,y+.08,y+.2,.04,d-.04,0xf0ead8,{f:'flrt'});T.box(.1,w-.1,y+.2,y+.28,.1,.42,0xf6f0e0,{f:'flrt'});T.box(.02,w-.02,y+.02,y+.23,.6,d-.03,T.pick(CLOTH),{f:'flrt'})}for(let i=0;i<4;i++)T.box(w*.2,w*.8,.5+i*.22,.53+i*.22,d-.02,d+.01,c,{f:'fltu'})}};
const vane=(T,x,y,z,r,n,c,t)=>{for(let i=0;i<n;i++){const a=i/n*TAU,b=a+TAU/n*.62;T.face([[x+Math.cos(a)*r*.3,y+Math.sin(a)*r*.3,z],[x+Math.cos(b)*r*.3,y+Math.sin(b)*r*.3,z+.02*r],[x+Math.cos(b)*r,y+Math.sin(b)*r,z+.08*r],[x+Math.cos(a)*r,y+Math.sin(a)*r,z]],[0,0,1],i%4===3?t??c:mix(c,i%2?1:.92));T.face([[x+Math.cos(a)*r*.3,y+Math.sin(a)*r*.3,z-.002],[x+Math.cos(b)*r*.3,y+Math.sin(b)*r*.3,z+.02*r-.002],[x+Math.cos(b)*r,y+Math.sin(b)*r,z+.08*r-.002],[x+Math.cos(a)*r,y+Math.sin(a)*r,z-.002]],[0,0,-1],mix(c,.8))}T.cyl(x,z,y-.03,y+.03,.04,0x5a5a5e,{n:6})};
// a saddle on a stand of its own
const rackS={w:1,d:.7,h:1.05,front:.4,draw(T){for(const x of[.12,.82])for(const e of[-1,1])T.bar([x+.03,.6,.35],[x+.03,0,.35+e*.27],.026,0x9a7a56);T.box(.05,.95,.56,.66,.29,.41,0x9a7a56,{f:'flrbtu'});T.thing(saddle,.5,.35,.6,{c:T.o.c||0x8a4a28})}};
const fanP=drawIt(.24,.02,.3,T=>{T.box(.11,.13,0,.14,.005,.012,0xb08657,{f:'flrb'});T.face([[.02,.12,.013],[.22,.12,.013],[.24,.22,.013],[.2,.29,.013],[.04,.29,.013],[0,.22,.013]],[0,0,1],0xc9dce0);T.face([[.02,.12,.0135],[.22,.12,.0135],[.236,.2,.0135],[.004,.2,.0135]],[0,0,1],0x4f8a98);T.face([[.02,.12,.004],[.22,.12,.004],[.24,.22,.004],[.2,.29,.004],[.04,.29,.004],[0,.22,.004]],[0,0,-1],0xe6dcc6)},{h:.3});
/* ================= the north road: 879 to 884 ================= */
const MODEL={w:.9,d:.7,h:2.05,draw(T){T.box(0,.9,0,.5,0,.7,0x8a5a3a,{t:0xb08657});T.box(.1,.8,.5,.51,.08,.62,0x9a9a5a,{f:'t'});const y=1.62;for(const[a,b]of[[.25,.17],[.65,.17],[.25,.53],[.65,.53]])T.bar([a,.5,b],[LE(.45,a,.12),y,LE(.35,b,.12)],.012,0xb8bcb8);for(const h of[.8,1.1,1.36]){const k=1-(h-.5)/(y-.5)*.88,X=.2*k,Z=.18*k;for(const[a,b,c,d]of[[-X,-Z,X,-Z],[X,-Z,X,Z],[X,Z,-X,Z],[-X,Z,-X,-Z]])T.bar([.45+a,h,.35+b],[.45+c,h,.35+d],.007,0xa0a4a2)}vane(T,.45,y+.03,.46,.36,12,0xd9dcd4,0xb0483a);T.bar([.45,y+.03,.44],[.45,y+.03,.0],.012,0x8a8e90);T.face([[.45,y-.1,.12],[.45,y-.06,-.08],[.45,y+.16,-.08],[.45,y+.12,.12]],[1,0,0],0xb0483a);T.face([[.449,y-.1,.12],[.449,y-.06,-.08],[.449,y+.16,-.08],[.449,y+.12,.12]],[-1,0,0],0xb0483a);T.cyl(.7,.5,.51,.62,.09,0x9a6a42,{n:9,t:0x7aa0b0})}};
place('The Brubakers, who sell windmills',{style:{wall:0xdcd6c0,dado:0x6f8f8a,dh:.95,floor:0xa9805a,lay:'boards',trim:0xf0e8d4},
 main(H,r){lit(H,r);const m=H.mid(MODEL,{center:1,gap:.7});H.look(m,["The model, one twelfth, in enamel. It turns if you open the window on the yard side.","The bucket under it is thimble size, and there's water in it.","Somebody's put a tin cow by the leg for scale."]);H.post(m,'model');
  const d=H.put('desk',{wall:'any',d0:.7});if(d){H.on(d,'papers',.3,.5);H.on(d,'jar',.85,.3);H.post(d,'mdesk','behind')}H.put(mapW,{w:1.5,h:1.05,n:9,lines:[[.0,.45,1,.55],[.48,0,.52,1]],pins:Array.from({length:19},()=>[H.rr(.08,.92),H.rr(.1,.9),H.pick([0x3f6f7a,0x3f6f7a,0xb83f34])]),say:["A map with nineteen pins. Blue ones are turning, red ones are stuck.","There's only a few miles of paper left on the west side, and a pin in the wall."]});
  H.put({w:1.5,d:.3,h:1.5,wall:'any',under:1,front:0,draw(T){for(let i=0;i<4;i++){const x=.1+i*.34;T.face([[x,0,.24-i*.02],[x+.28,0,.24-i*.02],[x+.38,1.45,.05],[x+.02,1.45,.05]],[0,.15,1],mix(0xc9d0cc,1-i*.05));T.face([[x+.12,.3,.215-i*.02],[x+.18,.3,.215-i*.02],[x+.2,1.1,.105],[x+.14,1.1,.105]],[0,.15,1],0x9aa09c)}}},{say:"Real blades, four of them, taller than a child. One has a clean round dent."});H.put('bench',{w:1.3});H.put(boots,{n:2});H.put('board',{lines:['6 FOOT','8 FOOT','10 FOOT','ASK'],w:.6,h:.75})},
 home:home({style:{wall:0xe6d8b0,floor:0xc9b8a0,curtain:0x6f8f8a}},{r1(H,r,u){const c=H.put('bed',{w:.72,d:1.75,head:.55,quilt:0x8a9a80,corner:1,front:0,say:["A cot in the kitchen. Whoever comes in last gets it, or whoever's been up a tower all day and can't do one more step."]});if(c)H.put(curtain(1.3,0xb8c4a8),{near:c.pu(.4,2),wall:'any'});H.put(crock)}}),
 folk:`Harold|7.5 17.5|mdesk model|short old glasses
hi: You'll want the eight foot. Everybody looks at the ten and everybody wants the eight.|Come in out of the glare. That's her little brother, there, turning.
again: Still thinking eight foot?
mdesk: He writes, "How soon can it be up?" I write back, how soon can you stop the wind for an afternoon?|I put the red pin in when they call. They always call at supper.
model: It took my father a winter. He did the bolts. Two hundred and four, and you can undo them.
self: You're not selling a windmill. You're selling a man not having to carry water to a cow at five in the morning.
bye: Watch the step. It's lower than it looks.

Nell|6.5 11|model|tail cap=3f6f7a
hi: Don't mind me, I'm only oiling the big one's baby.|If you hear squeaking it's either that or him.
again: Hi. Hands are black, I won't shake.
model: From on top of a ten foot you can see four other ones. Three of them I know by the sound.
self: I like it up there. Nobody shouts a question up sixty feet.|He sells them. I go up them. He's never been past the first ladder.
bye: Right. Wind's getting up.

Augusta|6 21|stove sink|bun old apron=e9e2cf up
hi: Is Harold talking to you about gears? You can sit in here till he's done.
again: Coffee's where it was.
stove: I cook for six and I get two, or I cook for two and there's a crew.
self: I do his books on the board I roll dough on. There's flour in March.
sink: Sand. I washed it this morning. There's sand.
bye: Shut the inside door before you open the outside one. That's all I ask of anybody.`});
const washtub={w:.95,d:.7,h:.55,c:[0xa8aca8],front:.35,draw(T){T.cyl(.47,.35,.0,.5,.3,0xa0a4a2,{n:11,r2:.36,cap:0});T.cyl(.47,.35,.38,.385,.33,T.o.fill??0x5f7a80,{n:11});hoop(T,.47,.5,.35,.36,.014,0xb8bcb8,11);T.bar([.1,.46,.35],[.04,.3,.35],.012,0x8a8e90)}};
place('A tire, a hose, a dog',{style:{wall:0xb8ae98,floor:0x8f8474,lay:'plain',trim:0x7a6a54},
 main(H,r){H.light({k:'bulb'});const b=H.put('workbench',{w:1.5});if(b){H.post(b,'work');H.on(b,{w:.3,d:.2,h:.12,draw(T){for(let i=0;i<4;i++)T.box(i*.07,.05+i*.07,0,.02+i*.02,.02,.18,0x2f2f34,{f:'flrt'})}},.3,.5)}
  const t=H.put(washtub,{say:["A tub of gray water. You hold the tube under and look for a string of bubbles.","There's a bar of soap on the rim, and one long dog hair."]});H.post(t,'tub');H.put(tire,{say:"One tire. It's the only one in here, and it's got a price on it that's been changed four times."});
  const d=H.mid(dog,{gap:0,c:0xb08657,say:["The dog. He's lying where you'd have to step over him, so everybody does.","He opened one eye. That was the greeting."]});H.put({w:.5,d:.16,h:.6,o:{y:1.1},solid:false,draw(T){for(let i=0;i<3;i++)ring(T,.25,.3,.05+i*.03,.2-i*.012,.017,0x4a7a5a,12);T.bar([.25,.56,.0],[.25,.56,.14],.02,0x8a6a4a)}},{say:"A garden hose, hung in a coil. It isn't connected to anything in here."});H.put('stool');H.put('calendar')},
 folk:`Dewey|7 18.5|work tub|beard cap=6a5a48
hi: Which corner? Front left? It's always front left, on this road.|Step over him. He won't move for you, he didn't move for the mayor.
again: Same one or another one?
work: I had two tires in Monday. Sold one. Now I've got a tire.
tub: Look. Look there. See him come up? That's your leak, that's all he is.
self: They pull in for air and stay for an hour. The air's free. I should've charged for the hour.|His name's Hose. No. Yes. My sister's kid did it.
bye: Twenty eight pounds. Don't let anybody tell you thirty.`});
place("The Pickerings, he's on one side, she's on the other",{style:{},home:home({style:{wall:0xe6dcc0,floor:0xa9805a,trim:0xf0e8d4,curtain:0xc98a5a}},{
  r0(H,r){r.style=Object.assign({},r.style,{wall:0xead9b4,curtain:0xb0584a});H.post(H.put(range,{c:0x34363a}),'stove');H.post(H.put('sink',{w:.8}),'sink');const t=setT(H,'table',{w:1,d:.72,cloth:0xb0584a},[0,2]);if(t){H.on(t,'plate',.28,.5);H.on(t,'plate',.72,.5);H.on(t,'cup',.5,.3);H.post(t.ch[0],'table','seat');H.look(t,["Two places laid. He comes across for meals, wipes his feet, and says good evening.","They shake hands over the salt on their anniversary."])}
   const b=beds(H,1,{quilt:0xd9a040,patch:1,w:.98})[0];H.put('rack',{w:1,rows:5,fill:jars([0xb0584a,0xc9a040,0x7a8a4a,0x8a3f5a])});H.put(crock);H.put('radio',{y:1.25,solid:false});H.put('clock');H.put('picture');H.mid('rug');return 1},
  w1r0(H,r){r.style=Object.assign({},r.style,{wall:0xc9b894,curtain:0x6a5a40});const s=H.mid(rackS,{center:1,gap:.5,say:["A saddle on a rail, in the middle of the room, where another man would have a sofa.","The leather's dark where a knee goes. The horse was called Senator and he's been gone six years.","The stirrups have been let out for somebody with shorter legs."]});H.post(s,'saddle');beds(H,1,{quilt:0x6a5a48,c:0x6a4535});H.put(tack,{w:1.1});H.put(boots,{n:3});const c=H.put(rocker);H.post(c,'hisseat','seat');H.put(hatwall,{w:.9,n:3,gone:[1]});H.put('shelf',{hold:'books'});H.put('stool');return 1}}),
 folk:`Enid|5.5 21.5|stove sink table|bun old apron=d9a040
hi: He's across, the other side of the breeze. He likes a knock.|This side's mine. Wipe that off before you come in on it.
again: Him or me?
stove: He says he can smell when it's ready. He can't. I bang a pot.
sink: From this window I can see his window. He's got the lamp on. So he's looking for his glasses.
table: Forty four years at this table. He takes the side with the draft, I never asked him to.
self: Best thing we ever did was leave the middle out of the house.|He snores like a gate. I sleep eleven steps away and I miss about half of it.
bye: Go round by the breeze. It's the only cool in the county.

Merle|6 21|saddle hisseat|short old cap=8a7a68
hi: Evening. She send you over?|Mind the saddle, she's just been soaped.
again: If it's supper, I heard it.
saddle: You do it with the flat of your hand. A rag doesn't know anything.
hisseat: I keep it quiet over here. She's got the radio.
self: You ride one horse twenty years, and then you're a fellow with a saddle.
bye: Good night. I'd better go over, before it's cold. Hers goes cold quicker.`});
place('Lonnie, until he finds something',{style:{wall:0xc4b498,floor:0x9a7a58,lay:'across',trim:0x7a5a40},
 main(H,r){H.light({k:'bulb',at:inn(r,.55,.5)});const b=H.put('bed',{w:.82,d:1.88,head:.6,quilt:0x5a7a78,corner:1,front:0,made:false});H.post(b,'bed','seat');const h=H.put(hatwall,{w:1.7,h:.5,n:4,y:1.35,cs:[0x3a3634,0xd9cdb4,0x3f5a4a,0xe0b050],say:["Four hats. A black one, a straw one, a green one that says something about seed, and a paper one, folded.","That's a bank, a field, a feed truck and a lunch counter.","There's room on the board for a fifth."]});
  const c=H.put('crate',{w:.6,d:.45,h:.6,near:b?b.pu(1.6,.6):undefined});if(c){H.on(c,drawIt(.4,.32,.1,T=>{T.box(0,.4,0,.07,0,.32,0xe6e0d0);T.cyl(.2,.16,.07,.085,.11,0x3a3030,{n:9,t:0xc05a28});T.cyl(.2,.16,.09,.21,.09,0x7a90a8,{n:8});T.bar([.28,.18,.16],[.42,.2,.16],.012,0x2a2a2e)}),.5,.5,{say:"A hot plate, one ring, one pot, one spoon. He's written BEANS on the pot in case of guests."});H.post(c,'plate')}
  H.put(trunk,{w:.8,label:'L'});const t=H.put('table',{w:.7,d:.55});if(t){H.by(t,'chair',0,.5);H.on(t,'papers',.4,.5,{n:5,say:["Notices, cut out neatly. Man wanted. Man wanted, must drive. Man wanted, must get up.","One's circled twice and the date's gone by."]});H.on(t,'cup',.85,.4)}H.put(boots,{n:1});H.put('radio',{y:1.3});H.put('mirror');H.put('broom')},
 folk:`Lonnie|6 9.5|bed plate|wild
hi: Don't get up. I mean, I won't.|You're not from the depot, are you? No. They'd have shoes on.
again: Nothing yet. But it's Tuesday. Things come in on a Tuesday.
bed: I'm between a thing and a thing. This is the between.
plate: Beans. If you put them in a bowl it's a meal. If you eat them out of the pot you've given up. This is a bowl.
self: I wasn't fired from the bank. I left the vault door open and it was a warm day and we talked about it.|I'm good for about eight weeks of anything.
bye: Careful, the door's only leaning.

Lonnie|17 23.5|bed plate|wild cap=3f5a4a
hi: Rode out with the feed truck. Look at that. Hat and everything.
again: I might stick with this one. It's got a horn.
bed: My arms are asleep already, they went on ahead.
plate: Beans again, but in a hat.
bye: Night. Six o'clock he's picking me up. Six.`});
const HUB=T=>{const n=T.o.n||12,{w,h}=T,nx=Math.ceil(n/3);for(let i=0;i<n;i++){const x=w*((i%nx)+.5+((i/nx|0)%2)*.3)/(nx+.3),y=h*((i/nx|0)+.5)/3,q=T.rr(.12,.15);disc(T,x,y,.012+i*.0004,q,0xa8aca8,12);disc(T,x,y,.02+i*.0004,q*.72,T.pick([0xd9dcd8,0xc4c8c4,0xb0483a,0x3f5a7a]),10);disc(T,x,y,.028+i*.0004,q*.3,0x8a8e8c,8)}};
place('The Vandermeers, first house after the bend',{home:home({style:{wall:0xd9d4bc,floor:0xb08a5c,trim:0xf0e8d4,curtain:0x7a8a5a},drawings:1},{
  r0(H,r,u){const q=H.put({w:1.35,d:.05,h:1,o:{y:1.2,n:11},solid:false,draw:HUB},{say:["Eleven hubcaps, off the bend. They come over the ditch by themselves, about two a year.","One has a name scratched on the back, and somebody came for it, and had dinner, and forgot it."]});const s=H.put('bench',{w:1.5,wall:'win'});H.post(s,'window','seat');H.put('piano',{w:1.3})},
  r1(H,r){const f=beds(H,3,i=>({w:.76,d:1.75,head:.7,c:0xe6dcc6,quilt:[0xb0584a,0x3f6f7a,0xd9a040][i],made:true}))[0];if(f)H.look(f,["Three beds in a row, red, blue and yellow.","When a truck comes round the bend the light goes over them in that order. They've got a word for each one."]);H.put('dresser',{w:.8,c:0xe6dcc6});H.put(photos,{w:.8,h:.5,y:1.3});H.put('shoes',{n:3});H.put('box');return 1},
  r4(H,r,u){u.w.beds=0;H.put('sewing table');H.put('rack',{w:1.1,rows:4,fill:cloths(CLOTH)});H.put('box');H.put('box')}}),
 folk:`Trudy|6 22|stove sink table|tail apron=c9d4a8
hi: You came round that nice and slow. I can always tell, from in here.|If you've lost a hubcap, they're on the wall.
again: Still here! So are we!
stove: You stir it, and there's a truck, and you listen till he's through. Then you stir it.
sink: I've got the sheriff's number, and the tow man's, and a pan of rolls. In that order.
table: They wanted to put up a sign with an arrow. I said, put up a sign that says HOUSE.
self: We've had four cars in the squash. Nobody hurt. One proposal.
bye: Left is slower. Right's got the dip.

Pieter|16 21|window table|short cap=c9a040
hi: Shh. Two axles. ... No. Three.
again: That's nine since supper.
window: Hay truck. You can hear him shift down at the culvert. If he doesn't shift down I say it out loud, "shift".
table: I keep a list. Red ones, blue ones, ones that wave.
self: Everybody waves back. It's the only time they're going slow enough.
bye: Wave when you go round. I'll put you down.`});
// a horse made of a barrel
const barrelhorse={w:1.6,d:.75,h:1.35,front:.5,solid:[[.1,1.5,.1,.65,0,1.2]],draw(T){const c=0x9a6a42;for(let i=0;i<10;i++){const a=i*TAU/10,b=(i+1)*TAU/10,R=.29,P=(t,x,k)=>[x,.86+Math.sin(t)*R*k,.37+Math.cos(t)*R*k];for(const[x0,x1,k0,k1]of[[.35,.72,.84,1],[.72,1.1,1,.84]])T.face([P(a,x0,k0),P(b,x0,k0),P(b,x1,k1),P(a,x1,k1)],[0,Math.sin((a+b)/2),Math.cos((a+b)/2)],mix(c,i%2?1:.92))}for(const[x,n]of[[.35,-1],[1.1,1]])T.face(Array.from({length:10},(_,i)=>[x,.86+Math.sin(i*.628)*.243,.37+Math.cos(i*.628)*.243]),[n,0,0],mix(c,.75));for(const x of[.42,1.0])for(const e of[-1,1])T.bar([x,.72,.37+e*.14],[x+(x<.7?-.1:.1),0,.37+e*.3],.032,0x7a5a3a);T.bar([1.08,.98,.37],[1.34,1.32,.37],.07,0x8a6a4a);T.box(1.3,1.6,1.2,1.36,.29,.45,0x8a6a4a,{f:'flrbtu'});for(const e of[.3,.41])T.box(1.3,1.35,1.36,1.46,e,e+.04,0x6a4a34,{f:'flrbt'});T.box(1.45,1.47,1.29,1.32,.451,.453,0x22201e,{f:'f'});for(let i=0;i<5;i++)T.bar([.34,.98,.33+i*.02],[.2+i*.012,.55,.31+i*.03],.012,0x3a3230);if(T.o.saddle!==0)T.thing(saddle,.72,.37,1.1,{c:0xb07a48})}};
const hides={w:1.6,d:.5,h:1.75,front:.4,draw(T){const{w}=T;for(const x of[.02,w-.08])T.box(x,x+.06,0,1.7,.2,.27,0x8a6a4a,{f:'flrb'});for(const y of[1.65,1.05]){T.bar([.05,y,.235],[w-.05,y,.235],.025,0x8a6a4a);for(let i=0;i<4;i++){const a=.12+i*(w-.2)/4,c=T.pick([0xa8683a,0xc98f5a,0x7a4a30,0xd9b88a,0x4a3428]),b=a+(w-.3)/4,l=y>1.4?.5:.8;for(const[z,n,m]of[[.275,1,1],[.19,-1,.8]])T.face([[a,y+.02,z],[b,y+.02,z],[b-.03,y-l*.9,z+n*.03],[a+(b-a)*.55,y-l,z+n*.03],[a+.02,y-l*.8,z+n*.03]],[0,0,n],mix(c,m));T.box(a,b,y+.02,y+.03,.19,.275,mix(c,1.12),{f:'t'})}}}};
place('The saddler',{style:{wall:0xd9c8a0,dado:0x8a5a3a,dh:1,floor:0x8a6040,lay:'boards',trim:0x6a4530},
 main(H,r){lit(H,r,{sc:0x6a7a5a,c:0xffd090});const q=H.mid(barrelhorse,{gap:.5,at:inn(r,.32,.55)})||H.put(barrelhorse);H.look(q,["A horse made of a barrel. He's got a proper mane, and he's never once moved while being fitted.","The customers who come in with a child have worn the paint off his nose."]);H.post(q,'barrel');
  const b=H.put('workbench',{w:1.6});if(b){H.on(b,drawIt(.5,.3,.16,T=>{T.box(0,.5,0,.03,0,.3,0xc98f5a,{f:'flrt'});for(let i=0;i<5;i++)T.bar([.06+i*.08,.03,.08],[.06+i*.08,.16,.06],.012,i%2?0x8a5a3a:0xe0b050)}),.3,.5,{say:"Awls and a half moon knife, and a square of leather that's all holes. He tries every new blade on the same square."});H.on(b,drawIt(.24,.24,.1,T=>{T.cyl(.12,.12,0,.07,.11,0xc8a64f,{n:10,t:0xf0e0a8})}),.75,.4,{say:"Wax, in a tin that used to be for toffee. It smells like a church with a horse in it."});H.post(b,'bench1')}
  H.put(hides,{w:1.6})||H.put(hides,{w:1.2});for(let i=0;i<3;i++){const s=H.put(rackS,{c:[0x6a3a24,0xa8683a,0x4a2f24][i]});if(s&&!i)H.look(s,"This one's back for its third set of stirrups. Same saddle, longer grandson.")}H.put(tack,{w:1.4});serve(H,[1.3,1.1],{c:0x7a4f35},'bench1');H.put('sack',{fill:0xe6dcc6});H.put('calendar')},
 home:home({style:{wall:0xdccba6,floor:0x8a6040,trim:0x7a5538}},{
  mid(H,r){H.post(H.put('stove'),'stove');H.post(H.put('sink',{c:0x7a8a7a}),'sink');const w=H.put('workbench',{w:1.7});if(w){H.on(w,drawIt(.66,.42,.42,T=>{T.box(0,.66,0,.42,0,.17,0x8a4a28);for(const x of[.04,.58])T.box(x,x+.04,0,.425,-.0,.174,0xc09a68,{f:'ft'});T.bar([.27,.42,.09],[.3,.48,.09],.014,0x6a3a24);T.bar([.3,.48,.09],[.38,.48,.09],.014,0x6a3a24);T.bar([.38,.48,.09],[.41,.42,.09],.014,0x6a3a24)}),.4,.5,{say:["A suitcase, all but the lock. He makes one a winter, when nobody's riding.","You could sit on it. He does, to check."]})}for(let i=0;i<3;i++)H.put(hides,{w:[1.6,1.3,1.1][i]});setT(H,'table',{w:.9},[0,2]);H.put('barrel');H.put('rack',{w:1,fill:tins([0x8a5a3a,0xc9b48a,0x6a4a34])});H.put('broom');return 1},
  back(H,r){u0(H,r);for(let i=0;i<5;i++)H.put(H.pick(['box','crate',hides,'barrel','sack']));H.put('workbench',{w:1.4});H.put('bicycle');H.put(bales,{w:1.9,nx:2,ny:2,nz:1,d:.5,h:.86});return 1},
  mid1(H,r){const s=H.put('stove');H.look(s,["A pot of beans, the lid held on with a horseshoe.","It's always the same pot. He adds to it."]);H.post(s,'beans');const t=setT(H,'table',{w:.8,d:.65},[0]);if(t)H.on(t,'plate');H.post(H.put('armchair',{c:0x8a5a3a}),'chair1','seat');H.put('bookcase',{full:.4});H.put('radio',{y:1.2});H.mid('rug');H.put('picture',{kind:'field'});return 1},
  front21(H,r,u){u.w.beds=0;for(let i=0;i<3;i++)H.put(trunk);H.put(hatwall,{n:3,w:1,gone:[0]});H.put('rail',{goods:[0x6a4a3a,0x8a7a5a]})},
  back1(H,r,u){u.w.beds=0;H.put('tub',{w:1.3});for(let i=0;i<3;i++)H.put('box')},back21(H,r){H.put('cot',{w:.6});return 1}}),
 folk:`Tobias Lark|7 18|bench1 barrel|beard old apron=8a5a3a
hi: Sit on him, if you want to know anything. He won't throw you.|New, or let out?
again: How's it riding? Squeak? It'll stop. Give it a rain.
bench1: Nine stitches to the inch. My father did eleven, and he went blind and he did twelve.|You wet it, you pull it, you leave it. Mostly I'm waiting on water.
barrel: That's a sixteen inch seat. You can argue with it, but it's been sitting there longer than you.
self: A horse can't tell you where it hurts. He just walks like somebody who's got a letter to write.
bye: Oil it before you hang it up. Not after.

Tobias Lark|18.5 22.5|beans chair1|beard old up
hi: Shop's down there. This up here is only beans.
again: Evening. They're better than yesterday.
beans: Day three. That's when they get good. Day five you give them to the chickens next door.
chair1: I listen to the ball game with my hands shut. It's hard.
bye: Mind the third stair, it's leather.`});
const u0=(H,r)=>{r.style=Object.assign({},r.style,{paper:undefined,curtain:undefined,blind:undefined,wall:0xc4b494,floor:0x9a8260})};
place('Cousin Wade',{style:{wall:0xcfc0a0,floor:0xa07a54,lay:'boards',trim:0xe0d4bc,curtain:0x6f8f8a},
 main(H,r){lit(H,r);const s=H.put('stove');H.post(s,'cook');H.put('sink',{w:.8});const b=beds(H,1,{quilt:0x3f6f7a})[0];H.put('bench',{w:.9,wall:'any',front:.2,say:"The back step, or it will be. He brought it in to fix and he's been sitting on it."});const w=H.put('rack',{w:1.1,rows:4,h:1.6,fill:few(tins([0xb0584a,0xe0b050,0x7a8a4a])),say:["Everybody's cousin. The photographs are of other people's weddings.","He's in all of them, at the edge, holding a plate."]});const c=H.put('sofa',{w:1.4,c:0x9a7a4a,throw:0xd9cdb4});H.post(c,'couch','seat');const t=setT(H,'round table',{w:.75},[0,2]);if(t)H.on(t,drawIt(.4,.3,.06,T=>{for(let i=0;i<9;i++)T.box(.04+(i%5)*.07,.09+(i%5)*.07,.0,.004+i*.0004,.03+(i/5|0)*.12,.12+(i/5|0)*.12,0xf6efda,{f:'t'})}),.5,.5,{say:"A game of patience. The red nine's been sat on by a coffee cup, so he can't move it."});H.put(photos,{w:1.1,h:.6,y:1.25});H.put(boots,{n:2});H.mid(dog,{sit:1,c:0x4a3a30})},
 folk:`Wade|8 23|cook couch|long cap=b0584a
hi: Whose side are you? Ruth's or the other one?|Come on in, cousin.
again: Hey, cousin.
cook: One egg for me, one for the dog, one for whoever. That's how you get rid of three eggs.
couch: I'm on my way out. I've been on my way out since Sunday, it's a good couch.
self: I'm not from here. I came for a wedding. It was a nice wedding. Eleven years.|I couldn't tell you how I'm anybody's cousin. My mother knew.
bye: Hey, it was good to see you, whoever you were.`});
const longT=(w,d=.9,c=0x8a5a3a)=>({w,d,h:.75,draw(T){T.box(0,w,.7,.75,0,d,c,{f:'flrbtu',t:mix(c,1.1)});for(const x of[.12,w/2-.05,w-.22])for(const z of[.08,d-.18])T.box(x,x+.1,0,.7,z,z+.1,mix(c,.82),{f:'flrb'});if(T.o.lay){const n=T.o.lay;for(let i=0;i<n;i++)for(const z of[.17,d-.17]){const x=w*(i+.5)/n;T.cyl(x,z,.752,.766,.1,0xf0ead8,{n:9,r2:.12});T.box(x+.14,x+.155,.752,.757,z-.08,z+.08,ST,{f:'t'})}}}});
place('Nettie Coombs and her boarders',{style:{wall:0xe0cfa0,dado:0x7a5a48,dh:1,floor:0x9a7048,lay:'boards',trim:0x6a4a38,cornice:1},
 main(H,r){lit(H,r,{sc:0xb0584a});const t=H.mid(longT(3.2),{along:'u',lay:5,gap:.55,center:1,say:["Laid for eight, and there are never eight. There's never seven, either.","Third place from the end has a fork that's been bent and bent back. Nobody takes that place, it's Mr. Sims's."]});if(t){let n=0;for(const s of[0,2])for(let i=0;i<4;i++){const c=H.by(t,'chair',s,.14+i*.24,{c:0x7a5238,style:1});if(c&&n++<2)H.post(c,'place','seat')}for(const a of[.2,.5,.8])H.on(t,H.pick(['jar','vase','jar']),a,.5)}
  const s=H.put('dresser',{w:1.3,h:.95,c:0x6a4535});if(s){H.on(s,drawIt(.26,.26,.3,T=>{T.box(0,.26,0,.03,.03,.23,0x5a3a28);T.cyl(.13,.13,.06,.2,.11,0xc8a64f,{n:9,r2:.05});T.cyl(.13,.13,.2,.26,.02,0x5a3a28,{n:6})}),.2,.5,{say:["The bell. Six in the morning, noon, and six. She rings it once.","People have come in from the road for it. They thought it was theirs."]});H.on(s,'bookpile',.7,.5);H.post(s,'bell')}
  H.put('coats',{full:.8,w:1.3});H.mid(cfan,{y:r.h-.45,center:1,gap:0});H.put(crock);H.put('board',{lines:['NO BOOTS','NO SNAKES','GRACE IS','OPTIONAL'],w:.75,h:.7,c:0xf0ead8});H.put('clock');H.put('plant');H.put('sofa',{c:0x6a4a5a});H.put('picture');H.put('picture')},
 home:home({style:{wall:0xe6d8b4,floor:0x9a7048,trim:0x6a4a38,curtain:0xf0ead8}},{
  mid(H,r){H.post(H.put(range,{w:1.2}),'stove');H.post(H.put('sink',{w:1.2,c:0x9ab0a0}),'sink');const t=setT(H,'table',{w:1.8,d:.85},[0,2]);if(t){H.on(t,'plate',.2,.4);H.on(t,'bookpile',.8,.5);H.post(t.ch[0],'table','seat')}for(let i=0;i<3;i++)H.put('rack',{w:1.2,rows:5,fill:H.pick([jars([0xb0584a,0xc9a040,0x7a8a4a]),tins(PAINT)])});H.put('sack');H.put('sack');H.put('counter',{w:1.6});const b=H.put('bed',{w:.95,quilt:0xc98a5a,patch:1,corner:1,front:0});if(b){H.put(screen,{near:b.pu(1.4,1)});H.look(b,["Her own bed's behind the kitchen, by the warm wall. From there she can hear every stair.","There's a ledger under the pillow and a hammer under the bed."])}H.put(rocker);H.put('fridge');H.mid(cat,{gap:0});H.put('clock');H.put('broom');return 1},
  front1(H,r,u){for(let i=0;i<2;i++)beds(H,1,{quilt:[0x3f6f7a,0xa8483f][i],c:0x8a8e90});H.put(washstand);H.put(washstand);H.put(trunk);H.put(hatwall,{n:3,w:1});H.put('chair');H.put('chair');H.put('rug');H.put('wardrobe',{w:.9});const c=H.put('desk');if(c)H.on(c,pile([0x8a3f34,0x3f5a4a]),.3,.5,{say:"Two sample cases of seed packets, sorted by what people say they'll grow and what they grow."});return 1},
  front21(H,r,u){beds(H,1,{quilt:0xd9a040,c:0x8a8e90});H.put(washstand);H.put('wardrobe',{w:.9});H.put('armchair',{c:0x7a8a5a});H.put('dresser');H.put(boots,{n:3});H.mid('rug');H.put('picture');return 1},
  mid1(H,r,u){beds(H,1,{quilt:0x6a7f4a,c:0x8a8e90});const s=H.put('sofa',{c:0x8a5a48});H.post(s,'landing','seat');H.put('bookcase');H.put(washstand);H.put('chair');H.put(screen);H.put('plant');H.put('floor lamp');H.mid('rug');return 1}}),
 folk:`Mr. Sims|6 8|place|short old glasses
hi: That's Tuesday's chair. You can have Wednesday's.
again: Pass the... thank you.
place: Six years here. I came through with brushes. Hair, floor and boot.|She puts the pepper down my end. It's the only thing we've ever said to each other.
bye: Good roads to you.

Wanda|17.5 20.5|place|tail cap=c9a040
hi: Somebody's in my place. No, sit. I've been sitting for four hundred miles.
again: Pull in behind the blue one if you're staying.
place: I drive wheat one way and fence the other. I'm never empty, that's what I tell my mother.
self: Every town's got a table like this. This one's got better gravy.
bye: I'm up at three. I'll be quiet. I'm never quiet.

Nettie|5 21.5|bell|bun old apron=e9e2cf
hi: It's two dollars, and breakfast is at six whether you are or not.|Wipe them. The other one too.
again: You're late or you're early, I can't use either.
bell: I ring it the once. If you didn't hear it you weren't hungry.
self: I had a husband who ate standing up. I bought the longest table I could find.
bye: Key goes on the hook. The hook, not the pocket.

Odell|11 16|stove sink table|short apron=9a8a70 up
hi: Kitchen. Dining room's the other side of the noise.
again: Don't touch the oven, she's got a feeling about it.
stove: Eight potatoes a head. I don't know where they put them.
sink: You can tell who's who by the plate. That one's Wanda. That one's the brush man, look at that, you could put it back on the shelf.
table: I sit down at two. If anybody rings anything at two, I'm not here.
bye: Out the side, the front's been waxed.

Cyrus|8 11|landing|beard glasses up
hi: I'm between buses. Eleven hours between.
again: Ten now.
landing: The lady said it's the quietest room. It's got the stairs in it.
bye: If it comes early I'll hear it. You can hear it from the ridge.`});
place('The McAfees',{home:home({beds:2,style:{wall:0xd4c49c,floor:0xb89468,trim:0xf0e8d4,curtain:0x7a90a8}},{
  r0(H,r){const p=H.put(poles,{w:1.4,n:9,wall:'any',say:["Nine fishing poles in a rack, dusted. The nearest water you could stand in is a day off.","The reels are oiled. One has a fly on it, a green one, tied last winter.","A tin of worms, empty, with holes punched in the lid. The holes are recent."]});H.post(p,'poles');H.put({w:.9,d:.06,h:.45,o:{y:1.45},solid:false,draw(T){T.box(0,.9,0,.45,0,.03,0x7a5238,{f:'flrtu'});T.ball(.42,.22,.05,.15,0x8a9a8a,{n:7,m:4,sy:.6});T.face([[.55,.22,.06],[.75,.36,.06],[.75,.08,.06]],[0,0,1],0x7a8a7a);T.box(.3,.33,.24,.27,.12,.125,0x22201e,{f:'f'})}},{say:"A fish on a board. The label's in pencil: the other one was bigger."});H.put('sofa',{c:0x6a7f4a});H.put(rocker);H.put(fan,{y:1.2,wall:'any'})}}),
 folk:`Hub|7 9.5|poles table|short cap=6a7f4a
hi: Rain, you think? In the hills. Not here. In the hills.
again: You'd tell me if you'd seen water.
poles: You've got to keep them loose. A pole that forgets, it's just a stick.
table: They're biting right now, someplace.
self: We came to this country with those tied on the roof. Then the car quit.
bye: Tight lines. That's what they say.

Hub|18 22|poles sofa|short cap=6a7f4a
hi: Come in, it's only an oven till nine.
again: I tied a new one. Want to see it? It's a green one.
poles: I cast in the yard, evenings. I've got a hat, I put it out by the gate. I'm good.
sofa: You hear it? That's the neighbor's hose. You shut your eyes and that's a creek.
self: Four years I've been going next summer.
bye: Night. Watch the line, it's across the porch.

Bess McAfee|6 22|stove sink table|bun glasses
hi: He's showing you the poles. Did he show you the green one?|Sit where the fan gets you.
again: Hot, isn't it. I don't know why I say it.
stove: Canned salmon. I shape it like a fish. He says thank you every time.
sink: I let the last bit run, so he can hear it.
table: I've got the bus timetable for the lake in this drawer. It's been a good price since May.
bye: Go in the shade side.`});
const stonejar={w:.42,d:.42,h:.95,front:.3,draw(T){T.box(.04,.38,0,.3,.04,.38,0x7a5a3a,{t:0x9a7a56});const L=[0xa89070,0xc9a878,0x8a6a4a,0xd9c8a0,0x7a8078,0xb0785a,0x5a6a72];L.forEach((c,i)=>{T.cyl(.21,.21,.3+i*.075,.3+i*.075+.073,.15,c,{n:9,cap:0})});T.cyl(.21,.21,.825,.88,.15,0xdfe6e2,{n:9,cap:0});T.cyl(.21,.21,.88,.93,.13,0x9a6a42,{n:9});T.face([[.1,.31,.365],[.13,.31,.365],[.13,.8,.365],[.1,.8,.365]],[0,0,1],0xe6f0ec)}};
place('A well digger',{home:home({beds:1,style:{wall:0xcdbb98,floor:0x9a7a5a,trim:0x7a5a40,curtain:0xb0784a}},{
  r0(H,r){const j=H.put(stonejar,{wall:'any',say:["A jar of stones, in the order he met them. Sand on top, then red, then yellow, and gray at the bottom.","There's a date by each layer, down the glass, in grease pencil. The gray one took a month.","Under the gray it says WET."]});H.post(j,'stones');H.put({w:1.1,d:.3,h:1.6,wall:'any',front:.2,draw(T){for(let i=0;i<3;i++)T.bar([.12+i*.2,0,.22],[.16+i*.18,1.55-i*.12,.04],.018,0xb08657);T.box(.05,.22,.0,.3,.2,.235,0x7a8084,{f:'flrtb'});T.bar([.18,1.36,.09],[.52,1.42,.09],.03,0x6a6e72);T.box(.62,1.05,0,.12,.03,.28,0x8a6a4a);ring(T,.84,.36,.12,.2,.03,0xc9b48a,11);ring(T,.84,.36,.17,.16,.03,0xb89f74,11)}},{say:"A short shovel, a short pick, and a great deal of rope."});const h=H.put(bucket,{wall:'any',front:0});H.put(hatwall,{w:.7,n:2,gone:[1]});H.put(mapW,{w:1.1,h:.8,n:4,pins:Array.from({length:14},()=>[H.rr(.1,.9),H.rr(.1,.9),H.pick([0x3f6f7a,0x3a3a40])]),say:"Fourteen wells. Blue is sweet, black is the kind that eats the kettle."});H.put(crock);H.put(rocker)},
  r1(H){H.put(lantern,{y:1.4,wall:'any'});H.put(boots,{n:2})}}),
 folk:`Eustace|5.5 7.5|stove stones|beard cap=9a8a70
hi: Morning. You're standing on forty feet of sand, did you know that?
again: Still sand.
stove: Coffee you could dig in.
stones: That yellow, that's an old lake. It had shells in it like your fingernail.
self: People say a deep well. It's not deep. It's a long way up.
bye: Mind the edge. There isn't one, I say it anyhow.

Eustace|20.3 23|table stones sofa|beard cap=9a8a70
hi: I've been down a hole since seven. Say something, let me hear it with no echo.
again: You sound fine up here.
table: You sit at the bottom, noon, with a sandwich, and there's one star. People don't believe me.
stones: You put your ear on it. The rock. If there's water it's like somebody in the next house.
sofa: My knees go down fine.
self: I never dug a dry one. I dug some that hadn't finished.
bye: Night. Good and dark up here too.`});
const clk=(c,s,n)=>drawIt(s,.16,s*1.3,T=>{const k=T.o.c;T.box(0,s,0,s*1.05,0,.12,k);T.box(-.015,s+.015,s*1.05,s*1.12,0,.14,mix(k,.85),{f:'flrtu'});if(n)T.face([[0,s*1.12,.1],[s,s*1.12,.1],[s/2,s*1.34,.1]],[0,0,1],k);const x=s/2,y=s*.6,r=s*.38;disc(T,x,y,.122,r,0xc8a64f);disc(T,x,y,.124,r*.88,0xf6efda);const m=T.o.at??T.R()*12;T.bar([x,y,.13],[x+Math.sin(m/12*TAU)*r*.5,y+Math.cos(m/12*TAU)*r*.5,.13],.007,0x2a2a2e);T.bar([x,y,.13],[x+Math.sin(m%1*TAU)*r*.78,y+Math.cos(m%1*TAU)*r*.78,.13],.005,0x2a2a2e)},{c});
const tallclock={w:.46,d:.3,h:1.95,wall:'blank',front:.3,c:[0x5a3a28,0x7a4a30,0x8a5a3a],draw(T){const c=T.o.c;T.box(0,.46,0,.4,0,.3,c);T.box(.06,.4,.4,1.35,.03,.25,mix(c,1.1));T.box(.12,.34,.5,1.25,.25,.254,0x3a2a22,{f:'f'});T.cyl(.23,.262,.62,.63,.001,c,{n:3,cap:0});disc(T,.23,.68,.257,.055,0xc8a64f,9);T.bar([.23,.72,.257],[.23,1.22,.257],.005,0xc8a64f);T.box(0,.46,1.35,1.82,0,.29,c);T.face([[0,1.82,.29],[.46,1.82,.29],[.23,1.96,.29]],[0,0,1],c);disc(T,.23,1.58,.292,.17,0xc8a64f);disc(T,.23,1.58,.294,.15,0xf6efda);const m=T.R()*12;T.bar([.23,1.58,.3],[.23+Math.sin(m/12*TAU)*.08,1.58+Math.cos(m/12*TAU)*.08,.3],.007,0x2a2a2e);T.bar([.23,1.58,.3],[.23+Math.sin(m%1*TAU)*.125,1.58+Math.cos(m%1*TAU)*.125,.3],.005,0x2a2a2e)}};
place('The auctioneer, who is quiet at home',{home:home({beds:1,style:{wall:0xc9c0a4,floor:0x8a5f42,trim:0x5a3f30,curtain:0x4a5a58},cloth:0x4a5a58},{
  r0(H,r){const c=H.put('armchair',{c:0x4a5a58,say:["One good chair, by the window, and a glass of water next to it, with a saucer on top to keep the dust out.","There's a pad on the arm. It says: bread, stamps, thank you."]});H.post(c,'chair1','seat');H.put('bookcase');H.put(fan,{y:1.2,wall:'any'})},
  r1(H,r,u){for(let i=0;i<2;i++)H.put(tallclock);const L=[];for(let j=0;j<3;j++){const q=H.put('rack',{w:[1.5,1.2,.9][j],d:.26,h:1.75,rows:3,y0:.3,fill(T,x0,x1,y,z0,z1,hm){let x=x0;while(x<x1-.24){const s=T.rr(.2,.3);if(x+s>x1)break;T.thing(clk([0x5a3a28,0x8a5a3a,0x3a3a40,0xb08d57,0x7a3f34],s,T.R()<.5),x+s/2,.13,y,{});x+=s+.05}}});if(q)L.push(q)}for(let i=0;i<6;i++)H.put('clock',{y:H.rr(1.5,2.1),wall:'any'});
   if(L[0])H.look(L[0],["Clocks. Not one is going, and no two agree.","You notice it after a minute. It's the quietest room in the county.","The keys are all in one cup, each with a paper tag: two dollars, four, one fifty, four again."]);const c=H.put('chair')||H.mid('chair',{center:1});H.post(c,'clocks','seat');return 1},
  r4(H,r,u){u.w.beds=0;for(let i=0;i<4;i++)H.put('box');H.put(trunk)}}),
 folk:`Royal|5.5 8.5|chair1 clocks stove|short glasses
hi: Yes?|Oh. Good morning.
again: Yes.
chair1: Mm.|Rain by Friday, it says.
clocks: That one was four dollars.
stove: An egg.
bye: Goodbye.

Royal|18 22.5|chair1 clocks table|short glasses
hi: Good evening. I'm not talking, it isn't rude.
again: Hello again.
chair1: Two hundred and eighty head today. I said all of them.
clocks: I like that they've all stopped asking.|He brings one now and then. I give him what he says. I couldn't bid against a man in my own kitchen.
table: Soup. You don't have to say anything to soup.
self: People think it's shouting. It's breathing. I do the breathing here.
bye: Thank you. ... Sold.`});
// small bones under glass: a mouse, a bird, a frog, by o.k
const bones=drawIt(.34,.2,.28,T=>{const c=0xf0e8d4,k=T.o.k||0;T.box(0,.34,0,.025,0,.2,0x5a3a28,{f:'flrt'});for(const x of[.005,.325])T.box(x,x+.01,.025,.27,0,.01,0xc8d0cc,{f:'flr'});const n=k===1?4:6;for(let i=0;i<n;i++)T.box(.08+i*.026,.095+i*.026,.08+Math.sin(i*.35)*.03,.13+Math.sin(i*.35)*.03,.08,.12,c,{f:'flrt'});T.ball(k===1?.2:.27,k===1?.2:.12,.1,.03,c,{n:5,m:3});if(k===1){T.bar([.2,.2,.1],[.27,.18,.1],.007,c);for(const e of[.04,.16])T.bar([.12,.14,.1],[.04,.22,e],.007,c)}for(const x of[.09,.21])for(const e of[.07,.13])T.bar([x,.09,.1],[x+.02,.03,e],.006,c);T.bar([.08,.09,.1],[.0+.02,.05,.1],.005,c)});
place('Doctor Amory, people and horses',{style:{wall:0xdfe0d0,dado:0x7f9a94,dh:1,floor:0xb0a088,floor2:0x5a7070,lay:'check',trim:0xf0ece0},
 main(H,r){lit(H,r);const q=H.put(rails(1.7,1.05,{n:2}),{wall:'any',d0:.35,front:.5,say:["A rail to tie to, indoors. It's worn smooth in two places, one at the height of a horse and one at the height of a small boy.","There's a halter on it with a paper tag: ten o'clock."]});const b=H.put('bench',{w:1.7});H.post(b,'wait','seat');H.put('chair',{c:0xe6dcc6});H.put('chair',{c:0xe6dcc6});const d=H.put('desk',{w:1,d:.52})||H.put('table',{w:.7,d:.5});if(d){H.on(d,'papers',.3,.5,{say:"The book for today. 9:00 Mrs. Orne, wrist. 9:30 Captain, cough. 10:00 the Tucker twins. Captain is a mule."});H.on(d,'jar',.8,.4);H.post(d,'desk1')}
  H.put({w:.5,d:.03,h:.85,o:{y:1.2},solid:false,wall:'any',draw(T){T.box(0,.5,0,.85,0,.015,0xf6f0e0,{f:'flrtu'});['H','O R','S E S','A N D T','H E R E S T'].forEach((s,i)=>{const z=[.026,.018,.013,.0095,.007][i];T.text(.25-T.textW(z,s)/2,.68-i*.14,.017,z,s,0x2a2a2e)})}},{say:"An eye chart. If you can read all of it he says you don't need him, and it's still a dollar."});H.put(bucket);H.put('coats',{full:.3});H.put('clock');H.mid(cat,{gap:0,sit:1})},
 home:home({style:{wall:0xe0dcc4,floor:0x9a7a58,trim:0xf0e8d4,curtain:0x7f9a94},paint:0x86a8a0},{
  mid(H,r){const t=H.mid({w:1.9,d:.7,h:.82,draw(T){T.box(0,1.9,.72,.8,0,.7,0x8a8e90,{f:'flrbtu'});T.box(.05,1.85,.8,.84,.05,.65,0xf0ece0,{f:'flrbt'});T.box(.08,.42,.84,.9,.12,.58,0xe6e2d4,{f:'flrbt'});for(const x of[.1,1.7])for(const z of[.06,.56])T.box(x,x+.08,0,.72,z,z+.08,0x7a7e80,{f:'flrb'})}},{gap:.55,center:1,say:["The table. It has been cranked up for a colt and down for a grandmother, and the crank's worn on the grandmother side.","A lollipop jar on the sill, and beside it a jar of sugar lumps. He's never mixed them up but once."]});H.post(t,'exam');H.put('rack',{w:1.2,rows:5,fill:jars([0x8a5a3a,0x4a6a8a,0xd9d4c4,0x6a7f4a,0xb0584a],ST)});H.put({w:.5,d:.05,h:.7,o:{y:1.1},solid:false,draw(T){for(let i=0;i<3;i++){const a=.08+i*.16;ring(T,a+.03,.12,.03,.05,.008,ST,8);T.bar([a+.03,.17,.03],[a+.03,.5+i*.06,.03],.008,ST)}T.box(0,.5,.62,.68,0,.03,0x8a5a3a,{f:'flrtu'})}},{wall:'any'})},
  front21(H,r,u){u.w.beds=0;const L=[];for(let i=0;i<2;i++){const s=H.put('rack',{w:1.3,d:.3,h:1.75,rows:4,fill(T,x0,x1,y,z0,z1){let x=x0;let k=T.R()*3|0;while(x<x1-.36){T.thing(bones,x+.18,.16,y,{k:k++%3});x+=.42}}});if(s)L.push(s)}if(L[0])H.look(L[0],["Skeletons, small ones, all standing up. A mouse, a wren, a toad, a jackrabbit mid step.","Each one has a card with a name on it, and it isn't the Latin.","He found them all just like that. He only gave them something to stand on."]);const d=H.put('desk');if(d){H.on(d,'table lamp',.8,.3);H.on(d,bones,.35,.5,{k:1,say:"This one's half done. Tweezers, a pot of glue, and a wing in eleven pieces, in the right order."});H.post(d,'bones')}H.put('chair');H.put('bookcase');return 1}}),
 folk:`Doctor Amory|8 12|desk1|short old glasses apron=f0ece0
hi: Two legs or four?|Sit down, or stand by the rail. Whichever you're used to.
again: Did it go down? Good. Then it wasn't what I said it was.
desk1: Cough, wrist, cough, hoof. It's a cough sort of a day.
self: They're easier, horses. They only come in when there's something wrong with them.|I trained by the sea. Everybody had chests. Out here it's backs.
bye: Plenty of water. Both of you.

Mrs. Orne|8.5 10|wait|bun old scarf=8a5a78
hi: It's this wrist. I was winding wool, and then I wasn't.
again: He's only getting his other glasses.
wait: The mule goes in before me. He was here first, fair's fair.
bye: You take care on that step.

Lucius|14 17|desk1 wait|afro apron=e6e0d0
hi: He's out at the Pruitts', somebody's stuck in something. I can do you a bandage.
again: Still out. It must be a big something.
desk1: I write up what he says in the car. He says "the bay mare" and "the Delgado boy" and I've got to ask, which one had the colic?
wait: I sweep, and then a horse comes in.
self: I'm learning. Last week I did a stitch. It was a sofa, but he said it was a good stitch.
bye: Keep it dry.

Doctor Amory|18 22.5|bones table exam|short old glasses up
hi: Up already? Ah, you walked in. Mind the toad.|Come in, come in, I've lost a very small rib.
again: Found it. It was on my sleeve.
bones: Breathe the other way, would you? That's a wing.
table: I eat standing if there's a horn in the yard. There's no horn. Look at me, sitting.
exam: I wash it down twice. Once for the mule and once for Mrs. Orne, in case she asks.
bye: Good night. If it's quiet, it's quiet.`});
place('The Tuckers, one behind the other',{home:home({style:{wall:0xe0cda0,floor:0xa07850,trim:0xf0e8d4,curtain:0xd9a040},drawings:1},{
  r0(H,r){const g=beds(H,1,{quilt:0x8a5a78,patch:1,w:.84,head:.9})[0];if(g){H.look(g,["Grandmother's bed is in the front room, so nobody gets past her.","There's a stick by the pillow. It's for the wall. Once is water, twice is quiet."]);H.put(curtain(1.5,0xd9c0a0),{near:g.pu(.5,2),wall:'any'});H.post(g,'granny','seat')}const s=H.put('stove');H.post(s,'stove');H.post(H.put('sink',{w:.75}),'sink');const t=setT(H,'table',{w:.95,d:.62,gap:.35},[0,2,1]);if(t){H.on(t,'plate',.3,.5);H.on(t,'plate',.7,.5);H.post(t.ch[0],'table','seat')}H.put('fridge',{drawings:1,notes:5,w:.55});H.put('shelf');H.put(shoesW,{w:.5});H.put('calendar');return 1},
  r1(H,r){const b=H.put(bunk,{say:["Twins. Top is Wesley, bottom is Warren, and they swap at midnight to see if anybody notices.","Somebody's drawn a line down the middle of the ladder."]});beds(H,1,{quilt:0xb0584a,w:1.2});H.put(curtain(1.6,0x7a90a8),{near:b?b.pu(.5,2.1):undefined,wall:'any'});H.put('dresser',{w:.7});H.put('shoes',{n:4});H.put('box');H.put('picture');return 1}}),
 folk:`Lottie|0 24|granny|bun old scarf=e6dcc6
hi: That's one. How many more are there of you?|Come in by me. Everybody does, there's no other way.
again: That's you going back the other way. I count both.
granny: I know them by the feet. That's his. That's hers. That's the twins, they do it on purpose.|I had the back room when I was a bride. I've worked my way to the front.
self: You put a house one room behind the other and you won't need a newspaper.
bye: Shut it. No, pull it.

June Tucker|6 21.5|stove sink table|afro apron=e0b050
hi: Did she count you? She counts everybody.
again: Go through, go through. Everybody goes through.
stove: Six eggs, and two of them are the same person, near enough.
sink: He goes out the back so she won't hear him, and then she says, "He's gone out the back."
table: I sit where I can see both doors. It's like working at a station.
bye: You'll have to pass her again. Say yes to whatever it is.

Warren|15.5 20|table|short
hi: I'm Wesley.
again: I'm Warren.
table: We did the same sums and he got one wrong. I got the same one wrong, so it doesn't look funny.
bye: Bye. That's from both of us.`});
const beam={w:.8,d:.55,h:1.4,front:.45,c:[0x4a5a58,0x8a3f34],draw(T){const c=T.o.c;T.box(0,.8,0,.14,0,.55,0x5a5a5e,{t:0x8a8e90});T.box(.34,.46,.14,1.2,.02,.12,c,{f:'flrbt'});T.box(.02,.78,1.2,1.26,.03,.09,0xc8a64f,{f:'flrbtu'});T.box(.3,.36,1.12,1.32,.02,.11,0x3a3a40,{f:'flrbtu'});T.cyl(.72,.06,.98,1.2,.05,0x3a3a40,{n:7})}};
place('Dillard and Dillard',{style:{wall:0xc4b088,floor:0x9a7a52,lay:'boards',trim:0x6a4e36,ceil:0x9a8260},
 main(H,r){lit(H,r,{sc:0x4a6a5a,p:.8},4.4);const T1=r.h-.25;let n=0,f=null;for(let i=0;i<6;i++){const q=H.put(sacks,{w:[2.1,1.5,1.5,1.4,.75,1.4][i],d:.85,h:i<3?T1:[1.7,1.2,2.3][i-3],c:[0xc9b48a,0xb89f74,0xd9c9a4][i%3],mark:[0xb0483a,0x3f6a4a,0x3f5a7a,0xd9a040][i%4],tries:40});if(q){n++;f=f||q}}if(f)H.look(f,["Sacks to the roof. Red is for hens, green is for horses, blue is for whatever Mr. Coyle keeps.","There's a dent in the third row that's exactly the shape of a cat."]);
  const c=serve(H,[2,1.6],{c:0x8a6a4a});if(c){H.on(c,'till',.8,.5);H.on(c,'papers',.3,.4);const k=H.on(c,cat,.55,.6,{c:0x8a8480,say:["The cat with the job. His name's on the payroll: Deputy, two sardines, Fridays.","There's a tally on the counter by his foot. Forty one this month."]})}
  const s=H.put(beam)||H.mid(beam,{gap:.4});H.look(s,"A platform scale. It weighs true. People step on it when the shop's empty and step off when it isn't.");H.post(s,'scale');
  H.put('rack',{w:.9,rows:5,h:1.8,fill:tins([0x3f6a4a,0xe0b050,0xb0483a,0xe6dcc6]),say:"Seed in paper packets. The picture on the front is always a bigger tomato."});const h=H.put('desk',{w:1.1,c:0x6a4530,say:"The other Dillard's desk. There's a line of string down the middle of the shop floor, tacked at both ends, and it starts here."});if(h){H.on(h,'papers',.3,.5);H.on(h,'table lamp',.85,.3);H.post(h,'odesk')}for(let i=0;i<2;i++)H.put('barrel',{fill:[0xd9b050,0x8a5a34][i]});const m=H.mid(sacks,{w:1.45,d:.8,h:.75,mark:0xd9a040,gap:.55});H.put('board',{lines:['OATS','CORN','LAYER MASH','TALK FREE'],w:.9,h:.75});H.put(shoesW,{w:.8});H.put('broom');H.put('coats',{full:.3})},
 folk:`Dillard|6 17.5|counter scale|beard old apron=8a7a5a
hi: Hundredweight or half?|You want him or me? He does the paper, I do the sacks.
again: Whatever I said, he'll have written down different.
counter: He says forty. I say I carried forty two. It's his pencil against my back.
scale: Stand on it. Go on. It's only corn that lies.
self: It was Dillard and Son. Then he had two sons.
bye: Lift with your legs.

Dillard|7 16.5|odesk|short old glasses
hi: If he's told you a price, I'll need to hear it.
again: You're in the book as "tall fellow, one sack".
odesk: Forty. It's always forty. He counts himself.|We haven't had a quarrel since the string. It's a very good string.
self: Somebody's got to know what we haven't got.
bye: Take the receipt. Take it, or he'll say you never came.`});
const anvil={w:.72,d:.42,h:.86,front:.6,draw(T){T.cyl(.36,.21,0,.52,.2,0x7a5a3a,{n:9,r2:.19,t:0x9a7a56});const c=0x44484c;T.box(.22,.5,.52,.6,.1,.32,c,{f:'flrbt'});T.box(.27,.45,.6,.7,.14,.28,c,{f:'flrb'});T.box(.16,.58,.7,.82,.11,.31,c,{f:'flrbtu',t:0x8a9094});T.bar([.16,.77,.21],[-.02,.79,.21],.045,c);T.bar([.5,.84,.2],[.72,.87,.3],.014,0xb08657);T.box(.4,.5,.83,.89,.16,.25,0x5a5e62,{f:'flrbt'})}};
const forge={w:1.1,d:.8,h:.9,front:.6,use:1,draw(T){T.box(0,1.1,0,.74,0,.8,0x8a5548,{f:'flrt'});for(let j=0;j<5;j++)T.box(0,1.1,.12+j*.14,.135+j*.14,.8,.803,0x6a4238,{f:'f'});T.box(.1,1,.74,.76,.1,.7,0x2a2624,{f:'t'});for(let i=0;i<8;i++)T.box(.4+(i%4)*.08,.46+(i%4)*.08,.76,.79+T.R()*.03,.3+(i/4|0)*.1,.38+(i/4|0)*.1,0xff8a30,{f:'flrt',g:0xd05010});T.cyl(.55,.4,1.7,2,.5,0x4a4a4e,{n:8,r2:.13,cap:0});T.cyl(.55,.4,2,T.o.top||2.65,.12,0x4a4a4e,{n:7,cap:0})}};
place('The farrier',{style:{wall:0xa89880,floor:0x857a6a,lay:'plain',trim:0x6a5a48},
 main(H,r){H.light({k:'bulb',at:inn(r,.7,.4)});H.light({k:'bulb',p:.6,c:0xff9a50,at:inn(r,.2,.8)});const h=H.mid(horse,{along:'u',at:inn(r,.42,.32),gap:.25,c:0x9a9088,halter:0x7a3f34,low:1,say:["A gray horse, asleep on three legs. The fourth one's waiting its turn.","Three shoes shine and one doesn't."]});if(h){H.post(h,'hoof','front',{a:.22});}const a=H.mid(anvil,{gap:.3,at:inn(r,.55,.72)})||H.put(anvil);H.post(a,'anvil');H.look(a,"The anvil. The top's got a sway in it like an old mare.");const f=H.put(forge,{top:2.6,corner:1})||H.put(potstove);H.post(f,'fire');H.put(bucket,{say:"The bucket. It hisses at everything."});H.put(shoesW,{w:1.5});H.put(shoesW,{w:.9,down:1});H.put(tack,{w:.55});H.put('workbench',{w:.95,d:.5});H.put('stool');H.mid(straw,{at:inn(r,.42,.32)})},
 folk:`Amos Bright|6.5 17|anvil hoof fire|afro apron=6a4a34
hi: Come round the front of him, so he knows.|Hold on. ... There. He leans, this one.
again: Same horse. Other foot.
anvil: Three to shape it, one to say sorry, and one because my hand's up there anyway.
hoof: He's not asleep. He's letting me think he is.
fire: Orange is early. Yellow, and you've got about as long as it takes to say it.
self: I look at people's feet too. I don't say anything.
bye: Walk him a bit before you tell me it's wrong.

Birdie|10 13|fire|tail
hi: I'm on the bellows. I'm not allowed to talk, but he didn't say I can't answer.
again: Are you still here or are you here again?
fire: When it goes white, that's me. I did that.
bye: Bye. Not that way, that's the kicking end.`});
const grill={w:1.5,d:.6,h:.92,front:0,draw(T){const{w}=T;T.box(0,w,0,.84,0,.6,0xb0b4b0);T.box(0,w,.84,.9,0,.6,0x4a4e50,{t:0x3a3c3e});for(let i=0;i<4;i++)T.cyl(.2+i*.24,.32,.9,.915,.07,i%2?0xf0e0b0:0x8a5030,{n:7});T.box(0,w,.9,1.3,0,.03,0xc4c8c4,{f:'flrt'});T.cyl(w-.25,.3,.9,1.1,.12,ST,{n:9})}};
const urn={w:.36,d:.36,h:.6,c:[0xb8bcb8],solid:false,draw(T){T.cyl(.18,.18,0,.05,.13,0x5a5e60,{n:8});T.cyl(.18,.18,.05,.46,.15,0xc4c8c4,{n:10});T.cyl(.18,.18,.46,.55,.15,0xd9dcd8,{n:10,r2:.05});T.ball(.18,.57,.18,.025,0x2a2a2e,{n:5,m:3});T.box(.15,.21,.12,.16,.32,.4,0x2a2a2e,{f:'flrtu'})}};
// a glass bell or box with pies in it: o.n shelves, lit
const piecase=drawIt(.95,.42,.7,T=>{const{w}=T;T.box(0,w,0,.04,0,.42,ST,{f:'flrt'});for(let j=0;j<2;j++){const y=.04+j*.32;if(j)T.box(.01,w-.01,y-.01,y,.02,.4,0xdfe6e4,{f:'ftu'});for(let i=0;i<3;i++)T.thing(pie,.17+i*.305,.21,y,{cut:(i+j)%3===0?1:0,c:T.pick([0xc98f4a,0xd9a85a,0xb87a3a]),in:T.pick([0x8a2f38,0xe0c050,0x5a3a6a,0xc98a3a])})}for(const x of[0,w-.02])for(const z of[0,.4])T.box(x,x+.02,.04,.68,z,z+.02,ST,{f:'flrb'});T.box(0,w,.66,.7,0,.42,ST,{f:'flrbtu'});T.box(.1,w-.1,.645,.66,.16,.26,0xfff0c0,{f:'u',g:0xffd890})},{lamp:{y:.5,r:3,p:.7,c:0xffdc98}});
place("Opal's, open at four",{style:{wall:0xe6dcb8,dado:0x3f7a72,dh:1.05,floor:0xe0d8c4,floor2:0x3f5a58,lay:'check',trim:0xf4ecd8},
 main(H,r){lit(H,r,{k:0,sc:0xb0483a,c:0xffe0a0,p:.95},3.4);let c=null;const wl=H.walls().slice().sort((a,b)=>b.L-a.L);for(const w of[4.75,4.6,4.4])for(const o of wl){if(c)break;c=H.put('shop counter',{w,d:.6,h:1,d0:1.28,only:o,front:.7,tries:40,c:0x3f7a72,top_:0xc9b07a})}
  if(c){let k=0;for(let i=0;i<9;i++){const s=H.by(c,hst,0,(i+.5)/9,{gap:.1,c:0x8a3f34});if(s){k++;if(i===2)H.post(s,'stool3','seat');if(i===6)H.post(s,'stool7','seat')}}H.post(c,'counter','behind',{a:.3});H.post(c,'pie','behind',{a:.72});H.on(c,piecase,.72,.4,{say:["Pie under glass. Two apple, a cherry, one custard with a slice out of it, and two that she calls Tuesday.","The knife's in a jug of hot water. It's been in there since four."]});H.on(c,'till',.95,.45);H.on(c,'cup',.2,.7);H.on(c,'plate',.32,.7);H.on(c,'jar',.44,.4);H.on(c,'jar',.12,.4);H.look(c,["Nine stools. The fourth one turns by itself if a truck goes by.","Under the edge, all along, somebody's been cutting small notches, one for every winter."]);
   const g=H.put(grill,{only:c.F,near:c.pu(1.1,-1.2),under:1,tries:30});H.post(g,'grill');H.put('rack',{only:c.F,near:c.pu(3.6,-1.2),w:1.2,d:.3,h:1,y0:.08,rows:2,front:0,under:1,wall:'any',fill:tins([0xe6dcc6,0xb0483a,0x3f7a72])});H.put('board',{only:c.F,lines:['EGGS','HASH','PIE','PIE'],w:.9,h:.75,y:1.55,wall:'any'})}
  const w=H.put('table',{w:.8,d:.6,wall:'win'});if(w){H.by(w,'chair',1,.5);H.on(w,urn,.5,.5)}H.put('clock',{at:4,say:"The clock over the door. She set it once, and the sun's been coming up by it ever since."});H.put('coats',{w:.7});H.put('calendar')},
 folk:`Opal|3.5 14|counter grill pie|bun apron=e9e2cf scarf=b0483a
hi: Sit anywhere. Not four, four's got a mind of its own.|Morning. It's morning if I say so.
again: You're back before your cup was cold.
counter: Up on the ridge they say it's the first star. I say, stars don't do hash.|He's coming down from the ridge now. Ten minutes. Two eggs, over, and he won't want to talk.
grill: You turn it when it lets go. You don't turn it before it lets go. That goes for most things.
pie: Tuesday? It's what there was on Monday, with a lid on.
self: I just wake up. I tried lying there. You lie there and it's four, and there's nobody up, and somebody ought to be.
bye: Drive with the window down for the first mile.

Ferris|4.3 7|stool3 stool7|beard cap=3f5a7a
hi: Mm. Careful, it's real coffee.
again: Mm hm.
stool3: I see it from the top, the light. Then I know I've got thirty bends left.
stool7: Six hundred miles of peaches. I haven't eaten one since June.
bye: See you Thursday, or the one after.

Darlene|11 20|counter pie grill|tail apron=d9a0a0 glasses
hi: Be right with you, hon. I'm carrying three.|Counter or counter?
again: Same? You look like a same.
counter: Two over, one hash, and he wants the end piece. They all want the end piece. It's a round pie.
pie: She's got her name for all of them. This one's Friday. It's rhubarb, don't let on.
grill: She doesn't like me on the grill. So I'm only standing near it. With this in my hand.
self: I came in off the bus for a glass of water. I'm still wearing the same shoes.
bye: Come back, hon. Everybody does, there's only the one road.

Mr. Tibbets|15 17.5|stool7|short old cap=d9cdb4
hi: You want a paper? I'm finished with the front half.
again: Now I'm finished with the back.
stool7: I have the coffee till four, and then I have the pie, and then it's time to go home for supper.
bye: Take it easy. I do.`});
place('The Rasmussens, the tank was first',{home:home({style:{wall:0xdcd2b0,floor:0x9a7a58,trim:0xf0e8d4}},{
  r0(H,r){H.post(H.put('stove',{w:.52,d:.5,front:.4}),'stove');H.post(H.put('sink',{w:.6,d:.48,front:.35}),'sink');const t=H.put('table',{w:.6,d:.45,front:.4});if(t){H.post(H.by(t,'stool',0,.5)||H.by(t,'stool',1,.5),'table','seat');H.on(t,'cup')}H.put('shelf',{w:.6});H.put('calendar');return 1},
  w1r(H,r){r.style=Object.assign({},r.style,{wall:0xb0bab0,floor:0x8a9a94,lay:'plain',curtain:undefined});const l=H.put({w:.5,d:.4,h:2.7,front:.25,draw(T){for(const x of[.03,.43])T.bar([x+.02,0,.34],[x+.02,2.75,.05],.026,0x9a7a56);for(let i=1;i<9;i++)T.box(.05,.45,i*.29,i*.29+.035,.3-i*.03,.35-i*.03,0x9a7a56,{f:'flrtbu'})}},{wall:'any',say:["The ladder, up to where the tank was. It's a trapdoor now, and a mattress, and the same hoops round the walls.","You can still see the line on the boards where the water came to. They measure the children against it."]});
   beds(H,1,{quilt:0x3f6f7a,w:.8});H.put('barrel',{fill:0x7aa0b0,say:"It drips, from somewhere. They've put a barrel, and a cup on the barrel."});H.put('rack',{w:.9,h:1.6,d:.3,rows:4,fill:jars([0xb0584a,0xc9a040,0x7a8a4a,0xd9cdb0])});H.put('sack');const c=H.put('chair');H.post(c,'cool','seat');H.put(lantern,{y:1.5,wall:'any'});return 1}}),
 folk:`Signe|6 21|stove sink cool|long apron=7a90a8
hi: Come in by one, it's a one person kitchen.|Mind your head. Then mind it again.
again: One of us has to go out now.
stove: I can reach everything from here. That's the good of it. I've cooked a whole Christmas without moving my feet.
sink: The pipe knocks. That's only the sun coming off it.
cool: It's sixty in here when it's a hundred out there. I bring my peas in and shell them slowly.
self: They built the tank, and then somebody had to stay by the tank, and then it was a house.
bye: Back out. There's no room to turn.

Lars|18 22|cool|short old
hi: You hear that? No? That's right. It used to slosh.
again: Sit on the sack, it's the good seat.
cool: My father slept up under four thousand gallons. He said you dream about boats.
bye: Good night. Watch the third rung, it's a broomstick.`});
place('Miss Lavinia Prewitt, who taught everybody',{home:home({style:{wall:0xe6d4b8,floor:0x8a5f42,trim:0xf4ecd8,curtain:0xc98f9a}},{
  r0(H,r){const p=H.put(photos,{w:1.5,h:1.35,nx:8,ny:6,y:.95})||H.put(photos,{w:1,h:1.2,nx:5,ny:6,y:.95});H.look(p,["A wall of small photographs, forty one years of them. Same steps, same door, same teacher in the corner, getting shorter.","The doctor's third from the left, with a frog. The mail carrier's a blur.","There's one with nobody in it. The flu year."]);const c=H.put('armchair',{w:.7,d:.7,c:0xc98f9a});H.post(c,'sofa','seat');H.post(H.put('stove',{w:.5,d:.46,front:.4}),'stove');H.put('sink',{w:.6,d:.46,front:.35});const d=H.put('table',{w:.7,d:.48,front:.4});if(d){H.on(d,'bookpile',.25,.5);H.on(d,drawIt(.16,.16,.16,T=>{T.ball(.08,.08,.08,.07,0xb83f34,{n:8,m:5});T.bar([.08,.14,.08],[.1,.18,.08],.006,0x5a3a28)}),.7,.5,{say:"An apple. It's wood. Somebody turned it for her in 1931 and she's had to explain it to every child since."})}H.put('stool');H.put('clock');return 1},
  r1(H,r){H.put('shelf',{hold:'books',w:.7});H.put('coats',{w:.6});H.put('shoes',{n:2,w:.5});H.put('picture');return 1}}),
 folk:`Miss Prewitt|7 21|sofa stove|bun old glasses
hi: Stand up straight. There. Now, whose are you?|You may come in. "May". It's a nice word, it's hardly ever used.
again: You've combed it. I noticed.
sofa: That one there never could spell "necessary". He's got it over his door now, on the hardware.|I'm marking the newspaper. It's a C.
stove: One cup, one spoon, and I turn the handle to the wall. I've told four hundred people to do that.
self: They come and sit, big men with hats, and they put both feet on the floor. I never ask them to.
bye: Don't slam it. Close it.`});
place('The key is under the other pot',{home:home({style:{wall:0xc4cdbc,floor:0x9a6a50,floor2:0x7a5040,lay:'tile',trim:0x7a5a40,curtain:0x4a6a6a}},{
  r0(H,r){const s=H.put(drawIt(.7,.3,.6,T=>{for(let i=0;i<2;i++){const x=.17+i*.36;T.cyl(x,.15,0,.24,.1,i?0xb8683f:0x7a90a8,{n:8,r2:.14,t:0x4a3a2c});for(let j=0;j<4;j++)T.bar([x,.22,.15],[x+Math.cos(j*1.6)*.1,.5,.15+Math.sin(j*1.6)*.08],.018,0x6a8f6a)}}),{wall:'any',front:0,solid:true,say:["Two pots, one either side of a clean round ring on the floor, where a third one stands when it isn't outside.","A note under the blue one: it's under the other one."]});const j=H.put({w:.5,d:.5,h:.95,corner:1,front:.3,draw(T){T.cyl(.25,.25,0,.3,.14,0xb06a48,{n:10,r2:.24,cap:0});T.cyl(.25,.25,.3,.62,.24,0xb06a48,{n:10,r2:.13,cap:0});T.cyl(.25,.25,.62,.7,.13,0xa86040,{n:10,r2:.15,t:0x4a6a70});T.box(.14,.36,.71,.73,.14,.36,0x9a7a56,{f:'flrt'});T.cyl(.25,.25,.73,.82,.035,0xc9d8d0,{n:7})}},{say:"A water jar that sweats. That's what keeps the room cool, that and the walls."});H.post(j,'jar');H.put('bench',{w:1.3});const b=H.put(rocker,{throw:0x4a6a6a});H.post(b,'rock','seat');H.put(santo)},
  r1(H,r,u){H.put(ristra)}}),
 folk:`Lucinda|12 16|jar rock|bun old scarf=4a6a6a
hi: Don't move that, it's the key.|Sit in it. It's cool, you have to sit in it like a bath.
again: You found your way. People don't, usually.
jar: You give it a drink in the morning and it gives it back all day.
rock: From twelve to four I'm not in. That's what I tell them. I'm in.
self: I changed the pot in 1946 and nobody's got in without knocking since.
bye: Leave it how you found it. The other pot.

Lucinda|18 23|stove sink rock|bun old scarf=4a6a6a
hi: Now you can open the shutter. Now.
again: Feel that? That's from the hills.
stove: Beans, and I put the lamp out, and I eat by the window.
sink: One plate. One very clean plate.
rock: The bats go out over the gate, and then it's evening.
bye: Good night. If I don't answer, I'm on the roof.`});
place('The Harlans, who own the scale',{home:home({style:{wall:0xdcd0b0,floor:0x8a6040,trim:0xe6dcc6,curtain:0x7a4a42,cornice:1}},{
  front(H,r){const s=H.put('sofa',{w:1.8,c:0x7a4a5a});H.look(s,["The parlor. The cushions have never been sat round. There's a rope across it, a small gold one.","The clock's right, the lamp's never been lit, and there's a dish of mints from two mayors ago."]);if(s)H.put(drawIt(1.7,.04,.1,T=>{for(let i=0;i<6;i++){const a=i/6,b=(i+1)/6,y=t=>.09-Math.sin(t*3.14)*.09;T.bar([a*1.7,y(a),.02],[b*1.7,y(b),.02],.014,0xc8a64f)}}),{only:s.F,near:s.pu(.9,1),y:.62,d0:1.0,wall:'any'});H.put('piano',{c:0x2a2426});H.put('armchair',{c:0x7a4a5a});H.put('armchair',{c:0x7a4a5a});H.put('fireplace',{lit:0,c:0xe6dcc6});const t=H.put('dresser',{w:.9});if(t)H.on(t,'vase');H.put('clock');H.mid('rug',{c:0x7a4a42,w:2,d:1.2});H.put('picture',{kind:'face',c:0xc8a64f,w:.6,h:.75});H.put('picture',{kind:'face',c:0xc8a64f,w:.6,h:.75});return 1},
  mid(H,r){H.post(H.put(range,{w:1.15}),'stove');H.post(H.put('sink',{w:1.1}),'sink');const t=setT(H,longT(2),{gap:.5},[[0,.2],[0,.5],[0,.8],[2,.2],[2,.5],[2,.8]]);if(t){H.on(t,'plate',.2,.3);H.on(t,'cup',.4,.7);H.on(t,'papers',.62,.5,{say:["Weigh tickets, a shoe, half a carburetor, somebody's arithmetic. The Harlans live at this table.","A column of figures goes off the paper and on across the wood."]});H.on(t,'jar',.86,.5);H.post(t.ch[0],'table','seat');H.post(t.ch[2],'table2','seat')}H.put('sofa',{c:0x9a7a4a,w:1.5});H.put('fridge',{notes:4});H.put('rack',{w:1.1,fill:tins(PAINT)});H.put('coats',{full:.9,w:1.4});H.put(boots,{n:4});H.put('radio',{y:1.3,wall:'any'});H.mid(dog,{gap:0,c:0xd9cdb4});H.put('clock');return 1},
  mid1(H,r){for(let i=0;i<4;i++)H.put(trunk,{label:['WINTER','MOTHER','WHO KNOWS','HARLAN'][i]});H.put(trunk,{w:.7,h:.4});H.put('mirror',{w:.5,h:1.1,y:.6});H.put('rail',{goods:[0x3a3a44,0x6a4a5a,0xc9b48a]});H.put('box');H.put('box');return 1}}),
 folk:`Clement Harlan|5.5 8|table stove|short old cap=8a8078
hi: Kitchen! Everybody in the kitchen! Oh, it's one.
again: You didn't go in the parlor?
table: Everything that goes down this road's been on my father's scale. Corn, calves, a piano. One bride, for a bet.
stove: I'm only holding the spoon. She's coming back for it.
bye: Go on through. Not that door.

Clement Harlan|18 22|table|short old cap=8a8078
hi: Pull a chair. Any chair. They're all somebody's, but pull one.
again: Sit, sit. There's a bit of everything left.
table: Eleven thousand four hundred, with the driver. I said, get out and we'll do it again. He said, that's rude.
self: My father bought the scale before he bought the house. He said, weigh first.
bye: Night. Mind the shoe.

Ione Harlan|6 21.5|stove sink table2|tail apron=b0584a glasses
hi: If you're from the bank, that's the parlor. If you're hungry, it's here.
again: Move the carburetor and sit.
stove: I cook for whoever comes in the back. Nobody's ever come in the front but a preacher and the wind.
sink: I can see the scale from here. That one's heavy on the left.
table2: I'm looking for the ticket for the nineteenth. I found the shoe.
self: I dust that parlor every Saturday. I go in and I dust it and I come out. I've never so much as leaned.
bye: Out the back, same as you came.`});
place('The Zamoras, porch light on till eleven',{home:home({beds:2,style:{wall:0xe0b890,floor:0xa06a48,trim:0xf0e8d4,curtain:0x3f7a72},drawings:1},{
  r0(H,r){H.put('counter',{w:2,c:0x3f7a72});const d=H.put('dresser',{w:.9});if(d){const tv=H.on(d,'tv',.5,.5,{say:["The television. It gets one station from the ridge, and on clear nights, half of another.","A doily, a spoon and a coat hanger, in that order. Nobody's to touch the spoon."]})}const s=H.put('sofa',{w:1.9,c:0x8a5a78,near:d?d.pu(.5,2.5):undefined});H.post(s,'sofa','seat');H.put(rocker);H.put(ristra);H.put(santo);H.put('board',{lines:['OUT','RAY','LUZ','CHUY'],w:.55,h:.6,say:["Who's still out, in chalk. The last one in wipes the board and does the light.","It's never been left on till morning but once, and that was for a wedding."]})}}),
 folk:`Consuelo|6 13|stove sink table|bun apron=e0b050
hi: ¡Pásale! You're letting the flies vote.|Sit, sit. You eat?
again: You eat yet?
stove: You press it with your fingers, quick. If you stop to think about it, that's a burn.
sink: Four boys and I'm still short a cup.
table: I take the stones out of the beans. Eleven stones. Somebody's getting paid by the stone.
self: My mother's kitchen was long like this. You could hear a person coming the whole way.
bye: Take one for the road. Two.

Ray Zamora|19 23.2|sofa table|short
hi: Come in, you're not blocking it. Little to the left. Now you are.
again: It's the half station tonight. You only get the hats.
sofa: Chuy's still out. I'm not waiting up. I'm watching this.
table: Eleven o'clock's eleven o'clock. The light goes off, and he can find it with his nose.
self: I left it on once till four. I said I forgot.
bye: Leave the light. There's one more coming.`});
const tuba={w:.75,d:.6,h:1.05,front:.3,draw(T){const c=0xc8a64f,k=mix(c,.8);T.cyl(.36,.3,.55,.98,.1,c,{n:9,r2:.3,cap:0});T.cyl(.36,.3,.56,.97,.09,k,{n:9,r2:.285,t:0x5a4020});flat(T,.36,.9,.3,.24,.24,0x6a5024,10);for(let i=0;i<9;i++){const a=2.6+i*.62,b=a+.62;T.bar([.36+Math.cos(a)*.24,.34+Math.sin(a)*.27,.3],[.36+Math.cos(b)*.24,.34+Math.sin(b)*.27,.3],.055,c)}T.bar([.24,.3,.36],[.24,.62,.36],.03,k);T.bar([.46,.28,.24],[.46,.6,.24],.03,k);for(let i=0;i<3;i++)T.cyl(.3+i*.065,.37,.34,.52,.024,0xe0c880,{n:6});T.bar([.14,.62,.34],[.05,.74,.42],.014,c);T.cyl(.05,.43,.73,.77,.03,ST,{n:6})}};
place('A man and his tuba',{home:home({style:{wall:0xd0cfb4,floor:0x9a7450,trim:0xe6dcc6,curtain:0x8a5a3a}},{
  r0(H,r){const c=H.mid('chair',{gap:.5,at:inn(r,.7,.4),c:0x6a4535});H.post(c,'tuba','seat');const t=c&&(H.by(c,tuba,1,.5,{gap:.12})||H.by(c,tuba,3,.5,{gap:.12}))||H.put(tuba,{wall:'any'});H.look(t,["The tuba, and next to it the chair. The chair's been cut down two inches at the back.","There's a dent in the bell the size of a turnip. He says it's in the key of E flat now.","A sock. Hers, by the size. It's for after nine."]);H.put({w:.5,d:.35,h:1.25,front:0,draw(T){for(let i=0;i<3;i++)T.bar([.25,.5,.18],[.25+Math.cos(i*2.1)*.2,0,.18+Math.sin(i*2.1)*.15],.01,IR);T.bar([.25,.5,.18],[.25,.95,.18],.012,IR);T.face([[.02,.92,.24],[.48,.92,.24],[.48,1.25,.12],[.02,1.25,.12]],[0,.3,1],0xf6efda);for(let j=0;j<5;j++)T.box(.06,.44,.97+j*.05,.975+j*.05,.235-j*.018,.237-j*.018,0x5a5048,{f:'f'})}},{wall:'any'})}}),
 folk:`Gus Hatch|7 10|stove sink table|beard
hi: Morning. It's in its case, I'm in my socks, we're neither of us ready.
again: Not till evening. There's a rule.
stove: Oatmeal. It's a low note, oatmeal.
sink: I soak the mouthpiece with the spoons. It's all the same water.
table: I hum it, first. The dog across the road starts in, so I know it's right.
bye: Six o'clock. You'll hear.

Gus Hatch|18 22|tuba|beard
hi: ... Sorry. I had to finish the breath.|Stand over there. No, further. It's got a wind to it.
again: That was a hymn. You could tell?
tuba: Everybody plays the tune. Who's holding the tune up? That's what I want to know.|You feel that in the floor? That's a B flat. The spoons know that one.
self: Eight of us in the band, once. They went one at a time. I was carrying the biggest thing, so I got left.
bye: I'll play you out. You won't have to hurry.`});
/* ================= Main Street: 887 ================= */
const bird=drawIt(.4,.4,.62,T=>{const c=0xc8a64f;T.cyl(.2,.2,0,.05,.18,c,{n:10});for(let i=0;i<10;i++){const a=i*.628;T.bar([.2+Math.cos(a)*.17,.05,.2+Math.sin(a)*.17],[.2+Math.cos(a)*.17,.42,.2+Math.sin(a)*.17],.005,c);T.bar([.2+Math.cos(a)*.17,.42,.2+Math.sin(a)*.17],[.2,.56,.2],.005,c)}T.bar([.04,.2,.2],[.36,.2,.2],.008,0x8a6a4a);const g=T.o.c||0x4a9a5a;T.ball(.2,.28,.2,.055,g,{n:7,m:5,sy:1.3});T.ball(.2,.37,.21,.04,T.o.head||0xe0c050,{n:6,m:4});T.box(.19,.21,.345,.37,.245,.27,0x3a3634,{f:'flrt'});T.bar([.2,.24,.17],[.2,.12,.12],.02,mix(g,.8))});
const ribbons=drawIt(1.3,.16,.7,T=>{for(let j=0;j<4;j++){const y=.1+j*.17;T.bar([0,y,.08],[1.3,y,.08],.008,0x8a6a4a);for(let i=0;i<12;i++){const x=.06+i*.107,c=T.pick([0xb0483a,0x3f6f7a,0xe0b050,0xd9a0b0,0x6a7f4a,0xf0ead8,0x8a5a78]);disc(T,x,y,.14,.05,c,8);T.box(x-.02,x+.02,y-.02,y+.02,.02,.14,mix(c,.8),{f:'lr'});if(T.R()<.4)T.box(x-.012,x+.012,y-.13,y-.03,.142,.144,c,{f:'f'})}}},{o:{y:1.15},wall:'any'});
const bins={w:1.5,d:.85,h:.82,gap:.5,c:[0xb0483a,0x3f6f7a,0xc9a040],draw(T){const{w,d,h}=T,c=T.o.c;T.box(0,w,.0,h-.16,.03,d-.03,c);const nx=5,nz=2,a=w/nx,b=d/nz;for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const k=T.pick(CLOTH),x=i*a,z=j*b;T.box(x+.02,x+a-.02,h-.16,h-.1,z+.02,z+b-.02,mix(k,.8),{f:'t'});for(let e=0;e<4;e++){const px=x+.05+T.R()*(a-.14),pz=z+.05+T.R()*(b-.14),q=T.rr(.05,.08);T.box(px,px+q,h-.1,h-.1+q*.6,pz,pz+q,T.pick(CLOTH),{f:'flrt'})}}for(let i=0;i<=nx;i++)T.box(Math.min(i*a,w-.02),Math.min(i*a,w-.02)+.02,h-.18,h,0,d,0xe6dcc6,{f:'flrbt'});for(let j=0;j<=nz;j++)T.box(0,w,h-.18,h,Math.min(j*b,d-.02),Math.min(j*b,d-.02)+.02,0xe6dcc6,{f:'fbt'})}};
const xmas={w:.5,d:.5,h:1.3,front:0,draw(T){T.cyl(.25,.25,0,.14,.1,0x8a5a3a,{n:7});for(let i=0;i<4;i++)T.cyl(.25,.25,.14+i*.26,.5+i*.26,.27-i*.055,mix(0x4a7a4a,1+i*.05),{n:8,r2:.06,cap:0,ph:i*.4});for(let i=0;i<11;i++){const a=i*2.4,y=.22+i*.085,r=.26-i*.018;T.ball(.25+Math.cos(a)*r,y,.25+Math.sin(a)*r,.028,T.pick([0xc83a30,0xe0b050,0x3f6f9a]),{n:5,m:3})}T.ball(.25,1.29,.25,.04,0xf0d060,{n:5,m:3})}};
place('Five and dime',{style:{wall:0xe6e0c8,dado:0xb0483a,dh:.9,floor:0xb08a5c,lay:'boards',trim:0xf4ecd8},
 main(H,r){lit(H,r,{k:'flat',c:0xffecd0});const c=serve(H,[1.4,1.1],{c:0xb0483a});if(c)H.on(c,'till',.8,.5);const b=H.mid(bins,{center:1,gap:.45,say:["Ten bins. Buttons, whistles, pencil ends, tin frogs, more buttons.","One bin's full of single gloves, five cents, and a sign: YOU NEVER KNOW."]});H.post(b,'bins');H.put(bins,{w:1.2,d:.5,c:0xc9a040});const v=H.put(drawIt(.5,.5,1.55,T=>{T.cyl(.25,.25,0,.04,.17,0x5a4030,{n:9});T.bar([.25,.04,.25],[.25,.93,.25],.018,0x5a4030);T.thing(bird,.25,.25,.92)}),{solid:true,wall:'any',front:.3,say:["The bird says, \"Nickel.\" It waits. It says, \"Dime.\"","It says, \"Shut the door, Raymond.\" Nobody here is called Raymond."]});H.post(v,'bird');H.put(ribbons,{w:1.3,say:"Ribbon by the yard. The yard's two brass nails on the counter, and she stretches it a bit, in your favor."});H.put('rack',{w:1.1,rows:5,fill:tins(CLOTH)});H.put('rack',{w:.9,rows:5,fill:tins(PAINT)});H.put('broom')},
 home:home({beds:1,style:{wall:0xd9c8a8,floor:0xa9805a,trim:0xf0e8d4,curtain:0xb0483a}},{
  front2(H,r){const x=H.put(xmas,{corner:1});H.look(x,["Christmas, in boxes, and one tree that wouldn't fold.","ANGELS. ANGELS, NO WINGS. WINGS."]);for(let i=0;i<9;i++)H.put(parcel(H.pick([.5,.42,.6]),H.pick([.34,.42,.5]),H.pick([0xb0483a,0x3f6a4a,0xb89868,0xc4a678]),H.pick([0xe0b050,0xf0ead8])),{front:0,solid:true,wall:'any'});for(let i=0;i<4;i++)H.put('box');H.put(ribbons,{w:1.3});H.put(xmas,{h:1.3});for(let i=0;i<4;i++)H.mid(parcel(H.pick([.6,.7]),H.pick([.4,.55]),H.pick([0xb0483a,0x3f6a4a,0xc4a678]),0xe0b050),{solid:true,gap:.3});H.put('chair');return 1},
  mid2(H,r){for(let i=0;i<4;i++)H.put(H.pick(['box','crate']));H.put('rack',{w:1,fill:tins([0xb0483a,0x3f6a4a,0xf0ead8])});return 1}}),
 folk:`Mabelle Stroud|8 18|counter bins|bun glasses apron=b0483a
hi: Everything's five or it's ten. If it's got no sticker, hold it up and I'll make a face.|Don't talk to him, he'll never stop.
again: He's been saying your name. He says everybody's.
counter: Two yards of the green. Is it for a hat or a goat? The fair's got people in a state.
bins: I put the whistles on the bottom. I've got to be here all day.
self: I've had the bird longer than the shop. He came with the lease on the other one.|My mother said a woman could make a living out of buttons. She said it like a warning.
bye: Five cents. Well, take it, you've warmed it up now.

Teddy|15 17.5|bins bird|short cap=3f6f7a
hi: I've got nine cents.
again: I've still got nine cents.
bins: The frog clicks. The other frog clicks better. It's a hard thing.
bird: I'm teaching him "eleven". He won't do eleven.
bye: If I come back tomorrow it's got to be still here. I put it under the gloves.

Orrin Stroud|17.5 23|stove table sofa|old short up
hi: Shop's down. This is only us, up here, and the clearance.
again: Is she still counting?
stove: I do supper by the bird. He says "shut the door", that's six o'clock.
table: You eat over a shop, you never quite sit down.
sofa: Upstairs there's Christmas. I can hear the bells when the wind's from the north. In July.
bye: Go easy on the third step. There's a box of angels on it.`});
// a thin wall that stands out from the wall, between two beds
const part=(d,h=2.05,c=0xc9b48a)=>({w:.07,d,h,front:0,draw(T){T.box(0,.07,0,h,0,d,c,{f:'flrt'});for(let z=.22;z<d-.05;z+=.22)for(const[x,m]of[[.0715,1],[-.0015,-1]])T.face([[x,0,z],[x,0,z+.014],[x,h,z+.014],[x,h,z]],[m,0,0],mix(c,.84))}});
// n small rooms along the walls of a big one: a bed, a wall, a bed, a wall
const cubes=(H,r,n,o={})=>{const W_=H.walls().slice().sort((a,b)=>b.L-a.L);let k=0,first=null;for(const w of W_){let f=null;for(let i=0;i<n&&k<n;i++){const q=H.put('bed',{only:w,wall:'any',near:f?f.pu(1.35,1):undefined,corner:f?0:1,w:.78,d:1.8,front:.35,tries:40,quilt:H.pick(o.q||CLOTH),c:o.c||0x8a8e90,head:.8,made:true});if(!q)break;k++;first=first||q;H.put(part(1.75,o.h||2.05,o.wall),{only:w,wall:'any',near:f?q.pu(-.2,1):q.pu(1,1),tries:20});if(o.each)o.each(q,k);f=q}if(k>=n)break}while(k<n){const q=H.put('bed',{w:.76,d:1.76,front:.2,tries:60,c:o.c||0x8a8e90,quilt:H.pick(o.q||CLOTH),made:true})||H.put(bedS,{w:1.76,d:.74,front:.2,tries:60,c:o.c||0x8a8e90});if(!q)break;first=first||q;k++}return first};
place("The Stockman's",{style:{wall:0xc9a878,dado:0x5a3a2c,dh:1.15,floor:0x7a5238,lay:'boards',trim:0x4a3024,cornice:1},
 main(H,r){lit(H,r,{sc:0x3f5a4a,c:0xffd090},3.4);const d=serve(H,[1.6,1.3],{c:0x5a3a2c,wall:'any'},'desk1');if(d){H.on(d,drawIt(.4,.3,.05,T=>{T.box(0,.4,0,.03,0,.3,0x3a2a24);T.box(.02,.38,.03,.034,.02,.28,0xf6efda,{f:'t'});for(let i=0;i<7;i++)T.box(.05,.17+T.R()*.1,.034,.036,.05+i*.03,.058+i*.03,0x5a5a78,{f:'t'})}),.35,.5,{say:["The register. Names, and next to each, what they came with. 40 head. 12 head. Wife. 6 head and a goat.","Somebody signed for room 13. There are twelve."]});H.on(d,drawIt(.12,.12,.1,T=>{T.cyl(.06,.06,0,.06,.055,0xc8a64f,{n:8,r2:.025});T.cyl(.06,.06,.06,.08,.012,0xc8a64f,{n:5})}),.7,.4)}
  const c=H.put({w:.95,d:.24,h:.95,o:{y:1.55},solid:false,wall:'any',draw(T){disc(T,.475,.475,.1,.47,0x3a2f2a,16);disc(T,.475,.475,.112,.41,0xf6efda,16);for(let i=0;i<12;i++){const a=i*.5236;T.bar([.475+Math.sin(a)*.33,.475+Math.cos(a)*.33,.116],[.475+Math.sin(a)*.385,.475+Math.cos(a)*.385,.116],.012,0x2a2a2e)}T.bar([.475,.475,.125],[.475+.2,.475+.08,.125],.018,0x2a2a2e);T.bar([.475,.475,.125],[.475-.13,.475+.29,.125],.013,0x2a2a2e);T.cyl(.475,.1,.0,.02,.02,0x3a2f2a,{n:5})}},{say:["A clock from a station. It's railroad time, and there's no railroad.","It runs eleven minutes ahead of the square. People here miss nothing."]});
  let n=0;for(let i=0;i<4;i++){const t=setT(H,'table',{w:.85,d:.7,gap:.42,cloth:0xe6dcc6,check:0},[0,2],{c:0x5a3a2c});if(t){H.on(t,'plate',.5,.25);H.on(t,'jar',.8,.5);if(n<2)H.post(t.ch[0],['dine1','dine2'][n],'seat');n++}}H.put(keysW,{w:.9,h:.6,nx:6,ny:2,y:1.2,gone:[1,2,7,9],c:0x4a3024});H.put(hatwall,{w:1.4,n:5});H.put('picture',{kind:'field',w:.8,h:.6,c:0xc8a64f});H.put('sofa',{c:0x6a3a2f,w:1.5});H.put('plant')},
 home:home({beds:0,style:{wall:0xd0b88a,floor:0x7a5238,trim:0x4a3024,curtain:0xe6dcc6}},{
  r1(H,r){const f=cubes(H,r,6,{wall:0xc4a878,q:[0x7a3f34,0x3f5a4a],c:0x5a3a2c});H.look(f,["Six rooms on the gallery. A bed, a hook, a window if you're lucky.","The walls don't go all the way up. You can hand a match over to the next man, and people do."]);for(let i=0;i<4;i++)H.put(washstand,{w:.6,d:.36,front:.3});for(let i=0;i<4;i++)H.put(hatwall,{w:.3,n:1});H.put(boots,{n:4});H.put('rug');return 1},
  r2(H,r){const f=cubes(H,r,6,{wall:0xe0d4b8,h:1.6,q:[0x8a8078,0x9a8a60],c:0x8a8e90});H.look(f,["Six more, cheaper. The walls are bed sheets that have been painted.","One basin for all six, and a list. Numbers one to six, and somebody's added a seven."]);H.put(washstand);H.put('bench',{w:1.1});H.put(lantern,{y:1.6,wall:'any'});H.put(boots,{n:5});H.put(bucket);H.put(trunk,{w:.7});return 1}}),
 folk:`Mr. Ledbetter|6 19|desk1|short old glasses scarf=7a3f34
hi: Single, double, or are you only out of the wind?|Sign there. Yes, and what you came with.
again: Your key's where it was. So's everybody's.
desk1: Seven's asleep, nine's asleep, ten says he can't sleep for the other two.
self: Sale nights I put them two to a bed, head to foot. They come down in the morning engaged in business.
bye: We've a very good clock. Don't go by it.

Clyde Moody|18 21.5|dine1 dine2|beard cap=c9b48a
hi: Forty two head and I know every one, and tomorrow I won't.
again: You bidding? Don't scratch your ear tomorrow, then.
dine1: Steak. I've been looking at their faces all day, and I'm having the steak.
dine2: My granddad stayed here. Same bed, by the feel.
bye: See you at the ring.

Hazel|7 21|dine1 desk1|tail apron=e6dcc6
hi: We've no eggs till Thursday. We've got a tablecloth, though.
again: Still no eggs.
dine1: They put their hats on the plates. I've had to say it. Not on the plates.
desk1: I'm minding the bell. He's gone to tell nine to turn over.
self: Twelve pairs of boots outside twelve doors, once. Somebody mixed them. It was a slow sale.
bye: Come Tuesday if you like noise.`});
const blocks={w:1.3,d:.4,h:.9,front:.45,draw(T){T.box(0,1.3,.4,.46,0,.4,0x9a7a56,{f:'flrtu'});for(const x of[.05,1.17])T.box(x,x+.08,0,.4,.05,.35,0x7a5a3a,{f:'flr'});for(let i=0;i<4;i++){const x=.18+i*.31,s=.8+i*.08;T.cyl(x,.2,.46,.52,.1*s,0xb08657,{n:9});T.cyl(x,.2,.52,.7*1,.095*s,0xc09a68,{n:9,r2:.08*s,t:0xd0ac7c});if(i===2)hatD(T,x,.52,.2,0x8a7a68,1.1)}}};
place('Hats and hat blocks',{style:{wall:0xd0c4a0,dado:0x5a4a3a,dh:.95,floor:0x8a6040,lay:'boards',trim:0x5a4030},
 main(H,r){H.light({sc:0x8a7a4a,c:0xffd090});const a=H.put(hatwall,{w:1.9,h:1.5,n:5,rows:3,y:.95,grow:1,gone:[14],say:["Hats on pegs, by size. Top left would fit an apple. Bottom right hasn't been asked for since the smith died.","The last peg's empty. There's a name under it, and a deposit."]})||H.put(hatwall,{w:1.3,h:1.5,n:4,rows:4,y:.95,grow:1,gone:[15],say:"Hats on pegs, by size, smallest at the bottom. The last peg's empty, and there's a name under it, and a deposit."});const c=serve(H,[1.2,1],{c:0x5a4a3a,wall:'any'});if(c){H.on(c,hat,.3,.5,{c:0xc9b48a});H.on(c,drawIt(.3,.2,.12,T=>{hoop(T,.14,.05,.1,.09,.012,0xc8a64f,9);T.box(.0,.3,0,.02,0,.2,0x3a2a24,{f:'flrt'})}),.75,.5,{say:"A brass thing with a screw in it, for heads. The dial goes up to nine, and somebody's scratched \"mayor\" at eight and a half."})}const b=H.put(blocks);H.post(b,'blocks');H.put('mirror',{w:.45,h:1.2,y:.6});H.put(hatwall,{w:.9,n:3,y:1.5,wall:'any'});H.put('stool')},
 home:home({style:{wall:0xc4b890,floor:0x8a6040,trim:0x5a4030}},{
  front1(H,r,u){const s=H.put(potstove,{top:2.8});H.look(s,["A kettle that never gets to be tea. It steams, he holds a brim in it, he bends the brim.","Everything up here curls a little. The calendar, the wallpaper, the cat."]);H.post(s,'steam');H.mid(cat,{gap:0,c:0xc98a4a})},
  front2(H,r){const f=H.put('rack',{w:1.6,h:2.2,d:.42,rows:6,fill(T,x0,x1,y,z0,z1,hm){let x=x0;while(x<x1-.3){const k=T.pick([0x8a6a78,0x6a8a84,0xc9a878,0xe0d0b0,0x4a5a68]);T.cyl(x+.17,.21,y,y+hm*.62,.155,k,{n:9,cap:0});T.cyl(x+.17,.21,y+hm*.6,y+hm*.74,.165,mix(k,1.12),{n:9});x+=.36}},say:["Hat boxes. Up here they're empty, and there are more every year.","People buy the hat and wear it home. They say, keep the box, I'll come for it."]});for(let i=0;i<3;i++)H.put('rack',{w:1.2,h:2.2,d:.42,rows:6,fill(T,x0,x1,y,z0,z1,hm){let x=x0;while(x<x1-.3){if(T.R()<.8){const k=T.pick([0x8a6a78,0x6a8a84,0xc9a878,0xe0d0b0]);T.cyl(x+.17,.21,y,y+hm*.7,.155,k,{n:9})}x+=.36}}});H.put(blocks);H.put('box');return 1}}),
 folk:`Simeon Vail|9 18|counter blocks|short old glasses apron=5a4a3a
hi: Seven and an eighth. Don't tell me, I'm never told.|You've come in without one. That's all right. It takes courage.
again: Seven and an eighth, and thinking about it.
counter: He wants it to look like he's had it for years. That's extra.
blocks: This was Harlan's father. This was Harlan. They're the same block, I only sanded it.
self: A hat's the only thing a man takes off to be polite. Nobody takes off their boots at you.|I had one stolen, in 1938. I see it go by about once a month.
bye: Brim up, crown down, and never on a bed.

Simeon Vail|18.5 22.5|steam|short old up
hi: Shut that, you'll lose my steam.
again: You've got a bit of a curl yourself, now.
steam: Count of nine for felt. Count of four for straw. For a wedding, count of nine and a prayer.
bye: Good night. Watch the boxes, they're lighter than they look.`});
const bchair={w:.66,d:.95,h:1.25,front:.5,sit:[[.33,.5,.56]],draw(T){const c=T.o.c||0x8a3f34,s=ST;T.cyl(.33,.48,0,.06,.27,s,{n:10});T.cyl(.33,.48,.06,.42,.06,s,{n:7,cap:0});T.box(.08,.58,.42,.56,.2,.74,c,{f:'flrbt',t:mix(c,1.12)});T.box(.09,.57,.56,1.1,.12,.24,c,{f:'flrbt'});T.box(.2,.46,1.1,1.25,.12,.2,mix(c,.9),{f:'flrbt'});for(const x of[.02,.57])T.box(x,x+.07,.56,.76,.2,.68,0xf0ead8,{f:'flrbt'});T.box(.16,.5,.16,.2,.78,.95,s,{f:'flrbtu'});for(const x of[.18,.46])T.bar([x,.44,.72],[x,.2,.86],.012,s)}};
place('The barber on the corner',{style:{wall:0xe0dcc8,dado:0x3f5f6a,dh:1.1,floor:0xe6dcc6,floor2:0x8a4a42,lay:'check',trim:0xf4ecd8},
 main(H,r){lit(H,r,{k:0,sc:0xf0ead8});let f=null;for(let i=0;i<2;i++){const c=H.put(bchair,{d0:.55,near:f?f.pu(1.8,.3):undefined,only:f?f.F:undefined,wall:f?'any':'blank',c:i?0x3f5a4a:0x8a3f34,tries:40})||H.mid(bchair,{gap:.5});if(!c)continue;const m=H.put('mirror',{only:c.F,near:c.pu(.33,-.5),w:.8,h:.8,y:1.15,wall:'any'});H.put('shelf',{only:c.F,near:c.pu(.33,-.5),w:.8,y:.95,wall:'any'});if(!f)H.post(c,'cut','front',{a:-.15});else H.look(c,["The second chair. There was to have been a partner.","He turns it a quarter every Monday, so the sun won't fade the one side."]);f=f||c}
  const b=H.put('bench',{w:1.7});H.post(b,'waiting','seat');if(b)H.on(b,'bookpile',.9,.5,{n:3,say:"Two farm magazines and a book about the sea. The sea's been read to pieces."});H.put(hatwall,{w:1,n:4,gone:[2]});H.put('coats',{w:.6,full:.3});const br=H.put('broom');H.post(br,'swept');H.put('clock');H.put('board',{lines:['HAIR 35','FACE 20','EARS NO','CHARGE'],w:.6,h:.7});H.put('plant');H.put('radio',{y:1.4,wall:'any'});H.put('stool')},
 home:home({beds:1,style:{wall:0xd8ccb0,floor:0x9a7450,trim:0xf0e8d4,curtain:0x3f5f6a}},{
  u1r0(H,r,u){H.post(H.put('stove'),'stove');H.post(H.put('sink'),'sink');H.put('counter',{w:1.5});const t=setT(H,'table',{w:1.1,cloth:0x3f5f6a},[0,2,1]);if(t){H.on(t,'plate',.3,.3);H.on(t,'plate',.7,.7);H.post(t.ch[0],'table','seat')}H.put('fridge');beds(H,1,{quilt:0x8a3f34,w:1.2});H.put('wardrobe');H.put('dresser');H.post(H.put('armchair'),'sofa','seat');H.put('shelf');H.mid('rug');H.put('picture');H.put('calendar');return 1},
  u2r0(H,r,u){const b=beds(H,1,{quilt:0xe6dcc6,made:true,c:0x8a8e90,w:.95})[0];H.look(b,["A room to let. The bed's made, there's a towel, and a card on the pillow: BATH SATURDAYS.","There's a tack in the sill with a bit of string on it. Somebody hung something out there, once, for the birds."]);H.put(washstand);H.put('chair',{near:b?b.pu(1.5,1):undefined});H.put('dresser',{w:.75});H.put('coats',{full:0});H.mid('rug',{c:0x3f5f6a});return 1}}),
 folk:`Eldon Fry|8 18|cut swept|short apron=f0ead8 glasses
hi: You're next. There's nobody else, but you're next.|Sit. The other one doesn't go down.
again: Neck's grown. Look at that. Since this morning.
cut: Everybody wants it off for the sale. Then they put a hat on.|Hold your ear a second. No, your own.
swept: Red, that's Zamora. Gray. Gray. That's a horse, I did somebody a favor.
self: I learned on sheep. Nobody minds, I tell them after.
bye: Leave it alone till Sunday.

Pop Crandall|9 12|waiting|short old
hi: I'm not getting cut. I'm just sitting.
again: Been sitting.
waiting: You learn more here than at the paper. And it's free, and it's warm.|He took a man's eyebrow off once. Nineteen and forty. I was here for that.
bye: Go on. I'll tell you how it turns out.

Verna Fry|6.5 22|stove sink table|tail apron=3f5f6a up
hi: Is he done? He's never done. Sit till he's done.
again: I can hear the clippers through the floor. That's how I know when to put the eggs on.
stove: He cuts it all day and then he finds one in the soup.
sink: I had to tell him, you wash before the kitchen. Not in it.
table: That room upstairs, I've got it down to four dollars. The last one stayed eleven years and he never unpacked.
bye: Ten minutes, I said to him. He said twenty. That was at nine.`});
place('Land, water, wills',{style:{wall:0xc9b890,dado:0x4a5a4a,dh:1,floor:0x7a5a40,lay:'boards',trim:0x4a3828},
 main(H,r){H.light({sc:0x3f6a50,c:0xffd090});const d=H.put('desk',{w:.95,d:.46,front:.34,c:0x5a3a28,say:["A desk, and there's nowhere to go round it, so he climbs over.","Three trays. LAND's full. WATER's on the floor. WILLS has an apple core in it."]})||H.put('table',{w:.7,d:.42,front:.3});if(d){H.on(d,'papers',.25,.5,{n:6});H.on(d,fan,.82,.4);H.post(d,'desk1')}H.put('stool',{front:.1});H.put('shelf',{hold:'books',w:.8,y:1.6});H.put('picture',{kind:'face'});H.put('clock')},
 home:home({beds:0,style:{wall:0xc4b48c,floor:0x7a5a40,trim:0x4a3828}},{'*':(H,r,u)=>{if(r.use==='pass')return;const L=[];for(let i=0;i<5;i++){const q=H.put('rack',{w:H.pick([.9,.7,1.1]),d:.3,h:2.2,rows:6,front:.35,fill(T,x0,x1,y,z0,z1,hm){let x=x0;while(x<x1-.1){const w=T.rr(.12,.22);if(x+w>x1)break;let e=y;while(e<y+hm-.05){const h=T.rr(.02,.05);T.box(x,x+w-.012,e,e+h-.003,z0,z1-T.R()*.04,mix(0xe6d8b0,T.rr(.85,1.06)),{f:'flrt'});e+=h}x+=w}}});if(q)L.push(q)}for(let i=0;i<4;i++)H.put('bookpile',{n:9,h:.4,front:0,wall:'any'});H.put('box');
   if(L[0])H.look(L[0],r.f===1?["Papers. The county's all here, cut up in strips and tied with pink tape.","One bundle's marked \"CREEK, whose\". It's the thickest, and the creek's been dry since the twenties."]:["More papers. These are the ones the other papers are about.","A shoebox, separate: \"Letters people asked me to write and then didn't send\"."]);if(once(u,'d')){const d=H.put('desk',{w:.9,d:.45,front:.3});H.post(d,'updesk')}return 1}}),
 folk:`Mr. Abernathy|9 17|desk1|short glasses old scarf=3f5a4a
hi: Come in as far as you can.|Is anybody dead? No? Then it's land.
again: Same matter? It's always the same matter.
desk1: "To my brother, the fence. He'll know why." I can't put that. I've put it.|I'm reading a deed from 1889. It says, "from the big rock to where the dog is buried."
self: They fight over the water, and there isn't any. I've never lost one of those. Nobody has.
bye: Don't sign anything. That's free.

Miss Tuttle|9 16|updesk|bun glasses up
hi: Is he alone down there? He talks when he's alone, it's all right.
again: If you lean on that stack, lean on the left.
updesk: I file by the first word people say when they sit down. "Well" is four shelves.
self: He asks for a thing at nine and I've found it by noon, and it turns out it was in his hat.
bye: Duck, there's a deed on a string.`});
// a big wheel of rope on the wall side, nails in bins
const nailbins={w:1.5,d:.5,h:1.3,front:.5,draw(T){const{w}=T;T.box(0,w,0,1.3,0,.03,0x7a5a3a,{f:'f'});for(let j=0;j<4;j++)for(let i=0;i<5;i++){const x=i*w/5,y=j*.32,z=.5-j*.09;T.box(x+.01,x+w/5-.01,y,y+.24,0,z,0x9a7a52,{f:'flrt',t:mix(0x7a7e80,T.rr(.8,1.1))});T.box(x+.08,x+w/5-.08,y+.07,y+.13,z,z+.002,0xf0e6cc,{f:'f'})}}};
const ropewheel={w:.95,d:.5,h:1.15,front:.35,draw(T){for(const x of[.04,.84]){T.bar([x+.03,.62,.25],[x+.03,0,.04],.03,0x7a5a3a);T.bar([x+.03,.62,.25],[x+.03,0,.46],.03,0x7a5a3a)}for(let i=0;i<4;i++)T.bar([.14+i*.17,.62,.25],[.31+i*.17,.62,.25],[.33,.36,.35,.31][i]*.72,[0xc9b48a,0xb89f74,0xd0bc92,0xb8a078][i]);for(const x of[.1,.82])for(let i=0;i<8;i++){const a=i*.785,b=a+.785;T.bar([x+.02,.62+Math.sin(a)*.48,.25+Math.cos(a)*.24],[x+.02,.62+Math.sin(b)*.48,.25+Math.cos(b)*.24],.02,0x9a7a52)}T.bar([.5,.36,.45],[.62,.02,.48],.018,0xc9b48a)}};
place('Hardware',{style:{wall:0xc9bc98,dado:0x4a5a50,dh:1,floor:0x8a6844,lay:'boards',trim:0x5a4230},
 main(H,r){lit(H,r,{sc:0x4a5a50});const c=serve(H,[1.5,1.2],{c:0x7a5a3a});if(c){H.on(c,'till',.82,.5);H.on(c,drawIt(.3,.3,.35,T=>{T.box(0,.3,0,.04,0,.3,0x4a5a50);T.bar([.15,.04,.15],[.15,.25,.15],.016,0x4a5a50);T.bar([.02,.25,.15],[.28,.25,.15],.01,0xc8a64f);for(const x of[.04,.26])T.cyl(x,.15,.1,.12,.06,0xc8a64f,{n:8})}),.3,.5)}H.put(nailbins,{say:["Nails, by the penny, in twenty bins. Nobody's ever put one back in the right one.","The bottom left bin says NECESARY."]});const w=H.put(ropewheel);H.look(w,"Rope, off a wheel. He measures it with his arms, and he's got long arms.");H.post(w,'rope');H.put('rack',{w:1.1,rows:4,fill(T,x0,x1,y,z0,z1,hm){let x=x0;while(x<x1-.12){T.cyl(x+.06,.18,y,y+.05,.035,0xdfe8e4,{n:6,cap:0});T.cyl(x+.06,.18,y+.05,y+.13,.035,0xdfe8e4,{n:7,r2:.055,cap:0});T.cyl(x+.06,.18,y+.13,y+.27,.055,0xe6efec,{n:7,r2:.026,cap:0});x+=.135}},say:"Lamp glass, in straw. When a truck goes by they all say the same small thing."});H.put({w:1.2,d:.1,h:.8,o:{y:1.1},solid:false,wall:'any',draw(T){T.box(0,1.2,0,.8,0,.015,0x8a6a4a,{f:'flrtu'});for(let i=0;i<6;i++){const x=.1+i*.2,l=.3+(i%3)*.12;T.bar([x,.72,.04],[x,.72-l,.04],.013,0xb08657);if(i%2)T.box(x-.07,x+.07,.68,.74,.02,.07,0x5a5e62,{f:'flrbtu'});else T.box(x-.035,x+.035,.72-l-.14,.72-l,.02,.05,0x7a7e82,{f:'flrbtu'})}}});H.put(lantern,{y:1.6,wall:'any'});H.put('barrel',{fill:0x5a5e62});H.put(bucket);H.put('broom')},
 home:home({beds:1,style:{wall:0xd4c8a4,floor:0x9a7450,trim:0xf0e8d4,curtain:0x4a5a50}},{
  front1(H,r,u){u.w.beds=2},
  front2(H,r){const p=(o)=>H.put({w:.8,d:.6,h:.7,front:.2,draw(T){const c=0x3a3c40;T.box(.05,.75,.0,.06,.05,.55,c);T.box(.08,.72,.06,.42,.1,.5,mix(c,1.1),{f:'flrbt',t:0x1e1e20});T.turn(.4,.3,.3,()=>T.box(.12,.66,.43,.47,.1,.5,mix(c,1.3),{f:'flrbtu'}));T.cyl(.62,.2,.47,.6,.07,c,{n:7,t:0x1a1a1c})}},{wall:'any',...o});const f=p({say:["Stoves in pieces. Doors with doors, legs with legs, and eleven left over that fit nothing.","A tag: \"Goodnough, back burner, promised.\" The string's gone brown."]});p();H.put(range,{top:2.8});for(let i=0;i<3;i++)H.put({w:.9,d:.22,h:1.2,wall:'any',front:.1,draw(T){for(let i=0;i<4;i++)T.cyl(.12+i*.22,.11,0,T.rr(.7,1.2),.085,mix(0x4a4c50,T.rr(.9,1.2)),{n:7,t:0x1a1a1c})}});H.put('workbench',{w:1.5});H.put('crate');H.put('barrel',{fill:0x3a3c40});return 1}}),
 folk:`Walter Mertz|7.5 18|counter rope|short apron=4a5a50
hi: What's it for? Don't tell me what you want, tell me what it's for.|You've brought the broken one. Good. Nobody brings the broken one.
again: It didn't fit. It never fits. Give it here.
counter: That's a quarter inch, and that's a quarter inch, and they're not the same. One's from before.
rope: One. Two. Three. And one for the knot you're going to get wrong.
self: Miss Prewitt comes in and looks at that sign, and she buys one screw.
bye: Righty tighty. I've got to say it, there was a case.

Dot Mertz|8 17.5|counter|tail glasses apron=4a5a50
hi: He's in the back being right about something. What do you need?
again: Lamp glass? I thought so. You've got that way of standing.
counter: Hinge, hinge, hasp. That's a man who's lost a goat.
self: There are three of us and one ladder. That's all the trouble we've ever had.
bye: Bring back the bucket when you're through with it.

Grandpa Mertz|8 22|stove table|beard old up
hi: Store's downstairs. I'm retired. What do you need?
again: Second shelf, behind the wicks. I can hear them not finding it.
stove: This one I put together myself. It's got nine doors off nine stoves. It roars.
table: I'm sorting screws. They've been sorted. I'm sorting them by who bought them.
self: I put my ear down, and I can tell what's sold by how it hits the counter.
bye: Second shelf. Behind the wicks.`});
const board60={w:2.6,d:.7,h:1.75,front:.7,wall:'any',draw(T){const c=0x5a3a28,w=T.w;T.box(0,w,0,.72,0,.62,c);T.box(0,w,.72,.78,0,.7,mix(c,1.2),{f:'flrt'});T.box(0,w,.78,1.75,0,.3,c,{f:'flrt'});T.box(.06,w-.06,.84,1.68,.3,.303,0x2a2624,{f:'f'});for(let j=0;j<4;j++)for(let i=0;i<15;i++){const x=.16+i*(w-.32)/14,y=.92+j*.19;T.box(x-.022,x+.022,y-.022,y+.022,.303,.312,0xc8a64f,{f:'flrtu'});T.box(x-.009,x+.009,y-.009,y+.009,.312,.313,0x0e0e10,{f:'f'});T.box(x-.02,x+.02,y+.05,y+.08,.303,.306,(i*7+j*5)%23===0?0xffb040:0x8a7a60,{f:'f',g:(i*7+j*5)%23===0?0xd07010:0})}for(let i=0;i<9;i++){const x=.3+i*(w-.6)/8;T.cyl(x,.52,.78,.86,.013,0xc8a64f,{n:5});if(i%2){const X=x+T.rr(-.5,.5),y=.92+(T.R()*4|0)*.19,X2=Math.max(.15,Math.min(w-.15,X));T.bar([x,.85,.52],[(x+X2)/2,.9,.5],.009,[0xb0483a,0x4a6a4a,0xd9c9a0][i%3]);T.bar([(x+X2)/2,.9,.5],[X2,y,.32],.009,[0xb0483a,0x4a6a4a,0xd9c9a0][i%3])}}}};
place('The telephone exchange',{style:{wall:0xcfcab0,dado:0x5a6a68,dh:1,floor:0x8a6a4a,lay:'boards',trim:0x5a4636},
 main(H,r){lit(H,r,{sc:0x3f6a50,c:0xffd9a0});const b=H.put(board60,{say:["A board with sixty holes. Fifty eight have a name inked over them. One says FIRE, and one's just a small x.","The Doctor's is worn bright. So's the one that says PIE.","A cushion on the sill for elbows, with two dents."]})||H.put(board60,{w:2});if(b){const c=H.by(b,'chair',0,.5,{c:0x5a3a28,seat:0x8a5a78});H.post(c,'board','seat')}const d=H.put('desk');if(d){H.on(d,'papers',.3,.5,{say:"The ticket book. Who, where, how long. In the last column, in pencil, a different hand has put: laughed. cried. weather. weather."});H.on(d,'typewriter',.7,.5);H.post(d,'tickets')}const s=H.put({w:.75,d:.75,h:2.05,front:.5,corner:1,draw(T){const c=0x6a4a34;T.box(0,.75,0,2.05,0,.04,c,{f:'fbt'});T.box(0,.04,0,2.05,.04,.75,c,{f:'lr'});T.box(.71,.75,0,2.05,.04,.75,c,{f:'lr'});T.box(0,.75,1.98,2.05,0,.75,mix(c,1.1),{f:'flrtu'});T.box(.2,.55,1.1,1.45,.04,.16,0x2a2a2e,{f:'flrtu'});T.cyl(.375,.2,1.22,1.3,.03,0xc8a64f,{n:6});T.box(.08,.67,.5,.54,.04,.32,mix(c,1.2),{f:'ftu'})}},{say:"The box, for people with no telephone. There's a notch in the shelf where they've all held on."});H.put('bench',{w:1.2});H.put('clock');H.put('calendar');H.put('plant');H.put('coats',{full:.2});H.put(fan,{y:1.3,wall:'any'});H.mid('rug')},
 home:home({beds:1,style:{wall:0xd9c4b0,floor:0x8a6a4a,trim:0x5a4636,curtain:0x8a5a78},cloth:0x8a5a78},{
  u1r0(H,r,u){beds(H,1,{quilt:0x8a5a78,w:.98});H.post(H.put('stove'),'stove');H.post(H.put('sink'),'sink');const t=setT(H,'round table',{w:.8,cloth:0xe6dcc6},[0,2]);if(t){H.on(t,'cup');H.post(t.ch[0],'table','seat')}H.post(H.put('sofa',{c:0x8a5a78}),'sofa','seat');H.put('wardrobe');const d=H.put('dresser');if(d)H.on(d,drawIt(.22,.2,.14,T=>{T.box(.02,.2,0,.07,.02,.19,0x22242a);T.box(0,.22,.095,.125,.02,.06,0x22242a);for(const x of[0,.18])T.box(x,x+.04,.07,.1,.01,.07,0x22242a)}),.5,.5,{say:["Her own telephone. It has never rung. Everybody who'd call her is downstairs in the board.","She dusts it on Sundays and says hello, to hear that it works."]});H.put('bookcase');H.put('floor lamp');H.mid('rug');H.put('plant');H.put('picture');H.put('picture');return 1},
  u2r0(H,r){const w=H.put({w:2,d:.3,h:2.1,wall:'any',front:.5,draw(T){for(const x of[0,.97,1.92])T.box(x,x+.08,0,2.1,.1,.18,0x7a5a3a,{f:'flrb'});for(let j=0;j<8;j++){const y=.3+j*.23;T.box(0,2,y,y+.05,.1,.16,0x9a7a52,{f:'fbtu'});for(let i=0;i<8;i++){const c=[0xb0483a,0x3f6a4a,0xd9b050,0x4a6a8a][(i+j)%4];T.bar([.12+i*.24,y+.02,.2],[.12+i*.24+(j%2?.12:-.05),y+.24,.24],.01,c);T.box(.1+i*.24,.15+i*.24,y,y+.05,.16,.21,0xe6dcc6,{f:'flrt'})}}}},{say:["Wires. Every house in town is one of these, about as thick as a bootlace.","One is tied round with red thread. There's no label, only the thread."]});H.put({w:1.4,d:.6,h:.6,wall:'any',front:.4,draw(T){for(let i=0;i<5;i++){T.box(.04+i*.27,.26+i*.27,0,.34,.1,.5,0x4a6a68,{f:'flrt',t:0x3a5250});T.cyl(.15+i*.27,.3,.34,.4,.03,0xb0483a,{n:6})}}},{say:"Batteries, in a row, humming one note between them."});H.put('workbench',{w:1.2});for(let i=0;i<3;i++)H.put({w:.6,d:.4,h:.6,draw(T){for(const x of[.08,.44])T.cyl(.3,.2,x<.2?0:.52,x<.2?.05:.57,.2,0x8a6a4a,{n:9,under:1});T.cyl(.3,.2,.05,.52,.15,T.o.c,{n:9,cap:0})},c:[0x2f2f34,0xb0483a,0x4a6a4a]});H.put('stool');H.put('box');return 1}}),
 folk:`Ruby|7 13|board tickets|afro scarf=8a5a78 glasses
hi: Number? Oh, you're a person. Sit, I've got one ringing.|Exchange. ... No, he's at the Pruitts'. ... No, his other foot. Who's this? You, I mean, there.
again: You're the one with the quiet shoes.
board: That's the Doctor. That's Pie. That's somebody who'll change their mind before it picks up. There.|Every Thursday. Two rings and down it goes. I say good evening to it anyhow.
tickets: Three minutes to say "nothing, how's your mother". I don't charge for the pause.
self: I don't listen. I hear. There's a law about the first one.|If I ever leave, this town'll have to start talking to each other.
bye: I'm pulling the plug on you, dear. That's how we say it.

Ruby|17 19|board|afro scarf=8a5a78 glasses
hi: Five o'clock, they all get in and they all want each other.
again: Hold the line. No, not you. Well, you too.
board: He says he's working late and she says all right, and they both know, and it's a cake. It's her birthday.
bye: Good night. Good night, Clement. Good night, Dot.

Percival|13 17|board tickets|short
hi: I'm the relief. She doesn't think I'm a relief.
again: Is it back yet? The lady for the vet? I might have put her through to the vet.
board: Eleven is the feed store and seventeen's the church. I've only married them up the once.
tickets: She writes what it was about. I just write "yes".
bye: You're through. I mean, goodbye.

Ruby|19.5 23|stove table sofa|afro up
hi: Oh, I don't mind. It's nice to see what a voice comes in.
again: Don't you ring, now. Just come up.
stove: One chop. I sing. All day it's other people.
table: I set it for two and I put my book there.
sofa: Hear that? No. That's my favorite.
bye: Good night, caller.`});
/* ================= round the square: 888 to 893 ================= */
const stage={w:4,d:1.9,h:.5,front:.4,solid:true,draw(T){const{w,d}=T;T.box(0,w,.44,.5,0,d,0x9a7048,{f:'flrt'});for(let i=0;i<Math.round(w/.2);i++)T.box(i*.2+.01,i*.2+.19,.0,.44,d-.02,d,mix(0x7a5238,i%2?1:.94),{f:'f'});for(const x of[0,w-.02])T.box(x,x+.02,0,.44,0,d,0x7a5238,{f:'lr'});const c=T.o.cloth||0x7a2f34;for(const s of[0,1])for(let i=0;i<5;i++){const a=s?w-.12-i*.14:.12+i*.14,b=s?a-.14:a+.14;T.face([[a,.5,.12+(i%2)*.06],[b,.5,.18-(i%2)*.06],[b,2.7,.18-(i%2)*.06],[a,2.7,.12+(i%2)*.06]],[0,0,1],c,i%2?.88:1)}T.box(0,w,2.6,2.95,.16,.2,mix(c,1.1),{f:'fbu'});if(T.o.on)T.o.on(T)}};
const trestle=(w,o={})=>({w,d:.7,h:.75,solid:true,front:.5,draw(T){T.box(0,w,.71,.75,0,.7,T.o.cloth??0xb08657,{f:'flrbtu'});for(const x of[.25,w-.3])for(const e of[-1,1]){T.bar([x,.7,.35],[x-.0,0,.35+e*.28],.022,0x8a6a4a)}if(T.o.top)T.o.top(T)},...o});
place("The grange, where it's all held",{style:{wall:0xdcd4bc,dado:0x6a7a5a,dh:1.1,floor:0xa9805a,lay:'boards',trim:0x5a4a38,ceil:0xc9b48a},
 main(H,r){lit(H,r,{k:0,sc:0x3f5a4a,p:.95},4.2);const s=H.put(stage,{w:3.6,wall:'far',center:1,tries:30,on(T){T.thing('piano',1.05,.5,.5,{a:0});T.thing('chair',2.3,.9,.5,{a:.2});T.thing('chair',2.85,.9,.5,{a:-.2})}})||H.put(stage,{w:2.6,tries:40});H.look(s,["A stage, two feet up. The curtain came from a theater that burned down, and it still smells a bit of the last act.","Chalk marks on the boards: STAND HERE. NOT HERE. Fiddle."]);H.post(s,'stage');
  const pies=T=>{for(let i=0;i<6;i++)for(const z of[.19,.52])if((i+z*10|0)%5)T.thing(pie,.2+i*.36,z,.75,{cut:(i*3+z*10|0)%4===0?1:0,c:T.pick([0xc98f4a,0xd9a85a,0xb87a3a]),in:T.pick([0x8a2f38,0xe0c050,0x5a3a6a,0xc98a3a])})};let f=null;for(let i=0;i<4;i++){const q=H.put(trestle(2.2),{wall:'any',cloth:0xf0ead8,top:i<2?pies:undefined,front:.4});if(q&&!f){f=q;H.post(q,'pies');H.look(q,["Two dozen pies, less the ones that have been judged.","On the wall over them there's a pencil tally. The best night's forty. Under it: forty one, disputed."])}}
  for(let i=0;i<4;i++)H.put({w:1.9,d:.46,h:.88,front:.2,wall:'any',solid:[[0,1.9,0,.44,0,.46]],sit:[[.23,.24,.46],[.95,.24,.46],[1.67,.24,.46]],draw(T){for(let k=0;k<4;k++)T.thing('chair',.23+k*.48,.22,0,{c:0x8a6a4a,style:1})}});H.put('board',{lines:['SAT DANCE','SUN HYMNS','MON WELLS','TUE NOTHING'],w:1.3,h:1});H.put('coats',{w:1.6,full:.4});H.put(potstove,{top:3.6});H.put(crock);H.put({w:2.2,d:.02,h:.5,o:{y:2.6},solid:false,wall:'any',draw(T){for(let i=0;i<11;i++){const x=i*.2;T.face([[x,.5-Math.sin(i/11*3.1)*.2,.01],[x+.18,.5-Math.sin((i+1)/11*3.1)*.2,.01],[x+.09,.22-Math.sin((i+.5)/11*3.1)*.2,.01]],[0,0,1],[0xb0483a,0xe6dcc6,0x3f6f7a][i%3])}}});H.put('clock')},
 side(H,r){H.light({k:'bulb'});H.post(H.put('sink',{w:1.4,c:0x6a7a5a}),'wash');H.put(range,{top:3});H.put('rack',{w:1.2,rows:6,fill(T,x0,x1,y,z0,z1,hm){for(let x=x0;x<x1-.24;x+=.27)for(let i=0;i<4;i++)T.cyl(x+.13,.17,y+i*.035,y+i*.035+.03,.1,ST,{n:9,r2:.125})},say:"Pie tins. Each has a family's name scratched on the bottom, and they still go home to the wrong house."});H.put('counter',{w:1.6});H.put(urn,{y:.92,solid:false})},
 store(H,r){H.light({k:'bulb',p:.7});for(let i=0;i<3;i++)H.put({w:1.6,d:.3,h:1.2,wall:'any',front:.2,draw(T){for(let i=0;i<8;i++)T.box(.04,1.56,.06+i*0,1.1,.03+i*.03,.045+i*.03,mix(0x9a7a56,1-(i%2)*.1),{f:'flrt'})}},{say:i?undefined:"Tables, folded, with who gave each one burned in the edge."});H.put('box');H.put('box');H.put({w:.8,d:.5,h:1.4,wall:'any',front:.2,draw(T){T.bar([.4,0,.25],[.4,1.1,.25],.03,0x7a5a3a);T.bar([.1,.85,.25],[.7,.85,.25],.025,0x7a5a3a);T.box(.2,.6,.45,.95,.12,.38,0x6a4a5a);T.ball(.4,1.22,.25,.12,0xd9c48a,{n:7,m:5});hatD(T,.4,1.3,.25,0x8a7a4a,1.1)}},{say:"A scarecrow, on duty as Saint Joseph every December."});H.put('broom');H.put('barrel')},
 folk:`Geneva Sayles|9 17|pies wash|afro apron=e0b050
hi: Don't lean, that one's wet.|If you're here about Saturday, it's a dollar, and bring a plate.
again: Still in one piece? Good. That one isn't.
pies: Four apple, and every one of them says hers is the plain one.|We can't have the judging in August again. The judge had to be laid down.
wash: I know this tin. It's been to three funerals and a christening.
self: Everything's held here. Votes, weddings. A trial, once, about a gate.
bye: Pull the big door till it clicks. It doesn't click, but pull it.

Lyle Orne|17 21.5|stage|long
hi: I'm only checking the squeaks. There are five. We dance round them.
again: Six.
stage: You stand here and you can hear a fellow whisper by the stove. My uncle proposed like that. By mistake.
self: Fiddle, fiddle, fiddle, and me on the comb. We're short a fourth. We had a bass, and he moved to where the work was.
bye: Saturday. Wear something you can turn in.`});
place('The Sayers',{home:home({style:{wall:0xd6ccb0,floor:0x9a7a58,trim:0xf0e8d4,curtain:0x6a7a8a}},{
  r0(H,r){const s=fit(H,'rack',[1.5,1.2,.9,.7],{wall:'any',front:.4,rows:5,h:1.7,fill(T,x0,x1,y,z0,z1,hm){let x=x0;while(x<x1-.1){const q=T.rr(.045,.09),c=T.pick([0x8a7a6a,0xb06a48,0x5a6a68,0xd9cdb4,0x7a5a4a,0xc9a878,0x4a4a50]);T.ball(x+q,y+q*.6,.15,q,c,{n:5,m:3,sy:.62});x+=q*2.2}},say:["Stones he picked up. Not the pretty ones. He says he just didn't like to leave them.","One's got a hole through it. One's warm. It's the one nearest the stove.","There's a gap on the second shelf, and a clean ring in the dust."]});H.post(s,'stones');H.put(rocker);const d=H.put('table',{w:.8,wall:'win'});if(d){for(let i=0;i<5;i++)H.on(d,drawIt(.12,.1,.08,T=>T.ball(.06,.03,.05,.045,T.pick([0x8a7a6a,0xb06a48,0xd9cdb4]),{n:5,m:3,sy:.65})),.1+i*.2,.5)}}},),
 folk:`Boyd Sayer|7 20|stones table|short old cap=6a7a8a
hi: Mind the step, that's a new one. It hasn't found its place.
again: You're not going to say why, are you. She says why.
stones: This was by the culvert. This was by the other culvert. You see? No? Well, they're different.
table: I turn them over to dry them on both sides.
self: You walk along with your head down for sixty years, you're going to end up with a few.
bye: Take one if one looks at you.

Mavis Sayer|6 22|stove sink sofa|bun apron=6a7a8a
hi: Is it in his pocket or yours?
again: He's found a good one. He's out in the yard, washing it.
stove: I cook with one of them in the pot. It stops the boiling over. I'd never tell him.
sink: I've a stone in the drain now. I don't ask.
sofa: Fifty years I've dusted round them. You get to have your favorites.
bye: Check your shoes. He puts them in people's shoes.`});
place('The Ulibarris',{home:home({beds:2,style:{wall:0xe0c49c,floor:0xa06a4a,lay:'tile',trim:0x7a4f34,curtain:0xb0584a}},{
  r0(H,r){const b=H.put('bench',{w:1.3,wall:'any',front:.45,say:["His bench, between the kitchen and the beds, where the draft goes through.","The plaster behind it is dark and smooth, in the shape of a back and a hat."]});H.post(b,'shade','seat');H.put(ristra);H.put(ristra);H.put(santo);H.put(crock,{c:0xb06a48});H.put('rack',{w:.8,h:1.5,rows:4,fill:jars([0xa83028,0xc9a040,0x7a8a4a])})}}),
 folk:`Don Celso|9 20|shade|beard old cap=d9c48a
hi: Sit. There's room, and there's shade, and that's all I've got to sell.|Hm. You walk like the other side of the hills.
again: The sun's moved a hand since you went.
shade: You sit in the one place, and it all goes by. It takes longer, but you don't miss anything.|That's the mule that was sold in spring. She's looking at the gate.
self: I built it so it'd be cool in the middle. I was forty. I was thinking of now.
bye: Go by the wall. Go slowly.

Amparo Ulibarri|6 22|stove table|long apron=b0584a
hi: He's talking to you? He hasn't said a word to us since breakfast.
again: You want the chile in it, or by it?
stove: I put it on at six and I forget it. That's the recipe.
table: Kitchen's this side, sleep's that side. I've got to go through my father in law to go to bed.
self: One bucket for the dishes, and then that's for the peach tree.|The children all learned to walk along that wall. You can see the handprints. We don't paint low down.
bye: Watch the peach tree, it's got a branch at your height.`});
place('Pie, mostly',{style:{wall:0xf0dcc0,dado:0x8a3f4a,dh:.95,floor:0xe6dcc6,floor2:0xc98f9a,lay:'check',trim:0xfaf2e2},
 main(H,r){lit(H,r,{sc:0xc98f9a,c:0xffe0b0},3.6);const c=serve(H,[1.7,1.3],{c:0x8a3f4a,top_:0xf0ead8,wall:'any',d0:.7});if(c){H.on(c,piecase,.38,.5,{say:["A case with a light in it, and nothing else in the room as bright.","Six kinds. The labels say what it is and who it's for: PEACH, anybody. LEMON, people who've driven all night. VINEGAR, don't knock it."]});H.on(c,'till',.88,.5)}
  let n=0;const P3=['eat1','eat2','eat3'];for(let i=0;i<9&&n<6;i++){const t=(n<4?H.mid('round table',{w:.62,d:.62,h:.74,gap:.36,cloth:n%2?0xf0ead8:0xc98f9a,at:inn(r,[.2,.5,.8][i%3],[.3,.72][i/3&1])}):null)||H.put('table',{w:.62,d:.55,front:.42,cloth:0xf0ead8,check:0,tries:40})||H.mid('round table',{w:.55,d:.55,h:.74,gap:.28});if(!t)continue;let e=H.by(t,'chair',0,.5,{c:0xf0ead8})||H.by(t,'chair',1,.5,{c:0xf0ead8})||H.by(t,'chair',3,.5,{c:0xf0ead8});H.by(t,'chair',2,.5,{c:0xf0ead8});H.on(t,n%3===1?pie:n%3===2?'jar':'plate',.5,.5,{cut:1});if(e&&n<3)H.post(e,P3[n],'seat');n++}H.put('coats',{w:.6,full:.2});H.put('board',{lines:['TODAY','PIE','TOMORROW','PIE'],w:.7,h:.75});H.put('clock');H.put('plant')},
 home:home({style:{wall:0xe6d4b8,floor:0xa9805a,trim:0xfaf2e2,curtain:0xc98f9a}},{r1(H,r){H.post(H.put(range,{c:0xc9ccc0}),'stove');H.post(H.put('sink',{c:0x8a3f4a}),'sink');const t=H.mid({w:1.6,d:.85,h:.84,draw(T){T.box(0,1.6,.76,.84,0,.85,0xd9c49a,{f:'flrbtu',t:0xeee4d0});for(const x of[.06,1.44])for(const z of[.06,.7])T.box(x,x+.1,0,.76,z,z+.1,0xa88a5c,{f:'flrb'});T.cyl(.5,.42,.842,.856,.17,0xf0dcb0,{n:10});T.bar([.85,.88,.2],[1.3,.88,.3],.034,0xb08657);for(let i=0;i<4;i++)T.thing(pie,.25+i*.35,.7,.84,{c:0xe6cf9a,in:0xf0dcb0})}},{center:1,gap:.5,say:"Four of them waiting their turn, with their edges pinched. She pinches with her left hand, so they lean."});H.post(t,'roll');H.put('sack',{fill:0xf0ead8,say:"Flour. The third sack since Sunday, and it isn't fair week."});H.put('rack',{w:1.1,fill:jars([0x8a2f38,0xe0a040,0x5a3a6a,0xd9cd7a])});H.put('crate',{open:1,fill:0xb8d070});beds(H,1,{quilt:0xc98f9a,w:.84});H.put('fridge');H.put('clock');return 1}}),
 folk:`Loretta|6 15|counter|bun apron=f0ead8 scarf=c98f9a
hi: Peach, or have you been driving?|It's pie. There's soup, but nobody's ever come back for the soup.
again: You'll want the other half of that.
counter: I cut in five. Four's greedy and six is sad.
self: I put "mostly" on the sign for the day I felt like making a stew.
bye: Bring the plate back. Everybody says they will.

Nadine|5 14|roll stove sink|short apron=e6dcc6 up
hi: Hands are full. Say it to my back.
again: You again. Still my back.
roll: Cold hands. You're born with them. My sister's got warm ones, she does the talking.
stove: You don't look. You smell it, and then you've got one minute.
sink: Lard comes off with hot water and bad language.
self: I started at five this morning. It was dark, and there was the other light on, across the way. So there's two of us.
bye: Go on. It's setting.

Harmon|11.5 14.5|eat1|short old cap=8a7a4a
hi: Don't get the vinegar. I'm having the vinegar.
again: It's gone.
eat1: I come in for the shade, that's what I tell the doctor.
bye: Mm.

Two Bit|14.5 17|counter eat2|tail
hi: I'm watching the place. They're lying down. They lie down at half past two like a pair of cows.
again: Pay me, or don't. It's in the cup.
counter: I'm allowed the crust ends. That's my wages, and I've put on six pounds.
eat2: Shoo, fly.
bye: If they ask, I was standing up.`});
const cages={w:1.5,d:.55,h:1.55,front:.6,wall:'any',draw(T){const c=0x8a8e90,{w}=T;for(let j=0;j<2;j++)for(let i=0;i<2;i++){const x=i*w/2,y=.08+j*.74;T.box(x+.02,x+w/2-.02,y,y+.04,0,.55,mix(c,.8),{f:'flrt',t:0xd0b060});T.box(x+.02,x+w/2-.02,y+.04,y+.66,0,.01,mix(c,.55),{f:'f'});T.box(x+.02,x+w/2-.02,y+.66,y+.7,0,.55,c,{f:'flrtu'});const k=i+j*2;if(T.o.who&&T.o.who[k])T.thing(T.o.who[k][0],x+w/4,.26,y+.045,T.o.who[k][1]||{});for(let e=0;e<=8;e++)T.box(x+.03+e*(w/2-.07)/8,x+.04+e*(w/2-.07)/8,y+.04,y+.66,.54,.55,c,{f:'flr'})}}};
place("The vet's side door",{style:{wall:0xd4dcd0,dado:0x6a8a86,dh:1.2,floor:0xb8b8ac,floor2:0x8a9a96,lay:'small',trim:0xf0ece0},
 main(H,r){lit(H,r,{k:'tube',c:0xf4f0dc});const t=H.mid({w:1.35,d:.65,h:.9,draw(T){T.box(0,1.35,.84,.9,0,.65,0xc4c8c4,{f:'flrbtu',t:0xd9dcd8});T.box(.6,.75,0,.84,.25,.4,0x8a8e90,{f:'flrb'});T.box(.35,1,0,.05,.12,.53,0x8a8e90,{f:'flrt'})}},{center:1,gap:.55,say:["A steel table, with scratches at one end. They all brace the same way.","A biscuit on the corner. It's from the one before, who was too proud."]});H.post(t,'vtable');H.mid({w:.36,d:.36,h:.01,solid:false,draw(T){flat(T,.18,.008,.18,.17,.17,0x5a5e60,12);for(let i=0;i<4;i++)T.box(.07+i*.06,.09+i*.06,.009,.01,.06,.3,0x2a2a2e,{f:'t'})}},{gap:0,say:"A drain. The floor runs down to it from all four walls, so everything that's rolled away from anybody is here: a button, a blue marble, half a pill."});
  const g=H.put(cages,{who:[[hen,{c:0xa8583a}],[cat,{sit:1,c:0xc98a4a}],[dog,{c:0xd9cdb4,w:.62}],null],say:["Four cages. A hen with a splint, a cat with a grudge, a pup that swallowed a sock.","The fourth one's open, with a blanket in it. The vet's got a bad back and a short cot."]});H.post(g,'cages');H.put('sink',{c:0x6a8a86});H.put('rack',{w:1,rows:5,fill:jars([0x8a5a3a,0xd9d4c4,0x4a6a8a],ST)});const s=H.put('stool');H.put('coats',{w:.5});H.put('clock')},
 folk:`Doctor Inez Salas|7 19|vtable cages|short apron=e6ece6 glasses
hi: Close it quick, there's a hen that thinks she can run.|Is it breathing? Then you've got time to wipe your boots.
again: She's up on it. Look at that. Tuesday I'd have said soup.
vtable: Hold his ear, not his head. He'll think it was his idea.|It's a side door because the front one's got a goose on it.
cages: That's the sock. We've met the sock. We're waiting for the other sock.
self: People cry in here that I've seen lose a barn and not blink.
bye: Keep it dry, keep it quiet, and don't let the children name it yet.

Benito|15 18|cages|wild
hi: I hold them. She says I've got boring hands. It's a good thing.
again: The hen bit me. It was a small one.
cages: I'm sitting with him till he stops shaking. We're both nearly finished.
bye: Careful of the drain. It's where things go.`});
place('The Applewhites, over the culvert',{home:home({style:{wall:0xdcd0c0,floor:0x9a7a5a,trim:0xf4ecd8,curtain:0x8a5a78},cloth:0x8a5a78},{
  r0(H,r){H.look(H.mid('rug',{w:1.3,d:.9,c:0x8a5a78,center:1}),["If you stand on the rug and hold still you can hear the culvert. It's a hollow sound, like somebody about to speak.","When it rains in the hills they hear it here first, two hours before there's a cloud."])},
  r1(H,r,u){beds(H,1,{patch:1,quilt:0x8a5a78,w:.8});for(let i=0;i<2;i++)H.put('rack',{w:[1.1,.8][i],rows:5,h:1.85,front:.4,fill:cloths(CLOTH)});const f=H.put({w:1.5,d:.7,h:.8,front:.45,draw(T){for(const x of[.04,1.4]){T.box(x,x+.06,0,.74,.08,.14,0x9a7a56,{f:'flrb'});T.box(x,x+.06,0,.74,.56,.62,0x9a7a56,{f:'flrb'})}T.box(0,1.5,.72,.78,.04,.1,0x9a7a56,{f:'flrbtu'});T.box(0,1.5,.72,.78,.6,.66,0x9a7a56,{f:'flrbtu'});T.box(.1,1.4,.735,.75,.08,.62,0xe6dcc6,{f:'ftu'});for(let i=0;i<8;i++)for(let j=0;j<3;j++)if((i+j)%2)T.box(.12+i*.16,.27+i*.16,.751,.754,.1+j*.17,.26+j*.17,T.pick(CLOTH),{f:'t'})}},{say:["A quilt in the frame. It's shirts, mostly. You can find a pocket.","One square's upside down, on purpose. She says so before anybody asks."]});H.post(f,'quilt');H.put('chair');return 1}}),
 folk:`Orpha Applewhite|7 21.5|quilt stove table|bun old glasses
hi: Somebody's boots on the bridge. I heard you before you knocked.
again: That's you. You drag the left one.
quilt: This one's his good shirt and this one's the one he painted the barn in. They get along.|Seven to the inch. When it's six I can tell what sort of a day it was.
stove: Hush. ... No. I thought that was water.
table: I sort the blues by who wore them.
self: They all want to buy one. I say, whose is it? They say, "It'd be mine." I say no, I mean whose is it.
bye: Tread light going over, he's napping.

Talmadge|12 14|table|short old
hi: Mm? Is it running?
again: I was resting my eyes.
table: You lay your head just here, on the wood, and it goes right under you.
bye: Pull the shade, would you? No, she'll get it.`});
place('The square, market on the second Saturday',{style:{wall:0xc9b48a,floor:0xb8a070,lay:'plain',trim:0x7a5a3a},
 main(H,r){lit(H,r,{k:'bulb'});const G=[[0xb83f34,0xd9803a],[0x7a9a4a,0xe0c050],[0xe6dcc6,0x8a5a3a]];for(let i=0;i<3;i++){const t=H.mid(trestle(1.8),{gap:.6,cloth:[0x9a7a56,0xd9cdb4,0xb0584a][i],top(T){for(let k=0;k<3;k++)T.thing('crate',.35+k*.55,.35,.75,{w:.5,d:.42,h:.2,open:1,fill:G[i][k%2]})}});if(t){H.post(t,'stall'+(i+1),'behind')||H.post(t,'stall'+(i+1));if(!i)H.look(t,["Three tables. Two of them have been here so long that the legs have grown a skirt of weeds.","Carved in the edge: PRICE IS THE PRICE. And under it, smaller: until four."])}}
  const p=H.put({w:.6,d:.7,h:1.35,wall:'any',front:.4,draw(T){const c=0x3f6a5a;T.cyl(.3,.3,0,.08,.16,0x8a8478,{n:9});T.cyl(.3,.3,.08,1.05,.06,c,{n:8});T.cyl(.3,.3,1.05,1.3,.085,c,{n:8,r2:.03});T.bar([.3,.82,.3],[.3,.76,.6],.03,c);T.bar([.3,1.15,.3],[.3,1.28,.06],.018,c);T.bar([.3,1.28,.06],[.3,.62,-.02+.04],.02,c)}},{say:["The pump. Eleven strokes and it coughs, twelve and it comes.","The handle's been worn thin in the middle by everybody who's ever lived here."]});H.post(p,'pump');H.put(trough,{w:1.6});H.put('crate');H.put(sacks,{h:.8});H.mid(hen,{gap:0});H.put('barrel');H.put('bench')},
 folk:`Early Boggs|7 11.5|stall1 pump|short cap=c9a040
hi: Tomatoes. They're ugly, they're from my wife.|It isn't market day. I'm only here because the table is.
again: Uglier, now. It's the sun.
stall1: Second Saturday there's no place to stand, and I've got the good end. I came Thursday for it. In April.
pump: Wait for it. ... Wait for it.
bye: They keep if you talk to them.

Prudencia|8 12|stall2 stall3|long scarf=b0584a
hi: Squash, and I've no opinion about you.
again: Now I've an opinion.
stall2: I weigh with my hand. I'm never wrong, I'm only sometimes generous.
stall3: He's gone for change. He went in the spring.
bye: Hold it by the neck.

Somebody's uncle|15.5 19|pump|short old
hi: This was the well. Everything else came after, so as to be near it.
again: Still wet.
pump: My father watered forty mules here in a night. You could hear them from the ridge, drinking.
bye: Have a drink. It tastes of nails. It's good for you.`});
const oven={w:1.6,d:.5,h:1.9,front:.7,wall:'any',draw(T){const c=0xd9b88a;T.box(0,1.6,0,.78,0,.42,mix(c,.95),{f:'flrt'});T.box(-.03,1.63,.76,.82,0,.5,0x9a6a50,{f:'flrtu'});for(let i=0;i<9;i++){const a=i/9*3.1416,b=(i+1)/9*3.1416;T.face([[.8-Math.cos(a)*.78,.82+Math.sin(a)*1.02,.3],[.8-Math.cos(b)*.78,.82+Math.sin(b)*1.02,.3],[.8-Math.cos(b)*.3,.86+Math.sin(b)*.42,.3],[.8-Math.cos(a)*.3,.86+Math.sin(a)*.42,.3]],[0,0,1],mix(c,i%2?1:.95));T.face([[.8-Math.cos(a)*.78,.82+Math.sin(a)*1.02,.3],[.8-Math.cos(b)*.78,.82+Math.sin(b)*1.02,.3],[.8-Math.cos(b)*.78,.82+Math.sin(b)*1.02,0],[.8-Math.cos(a)*.78,.82+Math.sin(a)*1.02,0]],[-Math.cos((a+b)/2),Math.sin((a+b)/2),0],c)}T.face(Array.from({length:10},(_,i)=>[.8-Math.cos(i/9*3.1416)*.3,.86+Math.sin(i/9*3.1416)*.42,.06]),[0,0,1],0x3a2018,1,T.o.cold?undefined:0x6a2008);T.box(.55,1.05,.83,.87,.08,.3,0xff8a30,{f:'ft',g:0xb04010})},lamp:{y:1.05,r:3.4,p:.7,c:0xff9a50}};
const loaves=(T,x0,x1,y,z0,z1)=>{let x=x0+.02;const c=T.pick([0xc98a4a,0xb8763a,0xd9a05a]);while(x<x1-.2){if(T.R()<.85)T.cyl(x+.11,(z0+z1)/2,y,y+.1,.115,mix(c,T.rr(.92,1.08)),{n:8,r2:.06,t:mix(c,1.15)});x+=.24}};
place('The land office, now for bread',{style:{wall:0xe6cfa4,floor:0xa8744e,lay:'tile',trim:0x7a4f34,dado:0xc9a070,dh:.9},
 main(H,r){lit(H,r,{sc:0x9a5a3a,c:0xffd090});const o=H.put(oven,{tries:40,say:["The round oven goes through the wall. The mouth's in here and the belly's in the back.","There's a date in the plaster over it, and a thumbprint."]});H.post(o,'oven');const c=serve(H,[1.8,1.4],{c:0x7a4f34,wall:'any',d0:.68});if(c){H.look(c,["The land office counter. There's a brass slot in it for claims. Now it's for coins.","Still painted along the front, if you get down to it: ONE HUNDRED AND SIXTY ACRES. FORM A LINE."]);H.on(c,'till',.9,.5)}H.put('rack',{w:1.4,rows:5,open:1,fill:loaves});H.put('rack',{w:1,rows:5,open:1,fill:loaves});H.put('sack',{fill:0xf0ead8});H.put(mapW,{w:1.1,h:.75,lines:Array.from({length:5},(_,i)=>[(i+1)/6,.02,(i+1)/6,.98,0x9a8a68,.003]).concat(Array.from({length:4},(_,i)=>[.02,(i+1)/5,.98,(i+1)/5,0x9a8a68,.003])),n:0,say:"The old claims map, still up. Somebody has marked one square with a floury finger."})},
 home:home({beds:0,style:{wall:0xe0c8a0,floor:0xa8744e,trim:0x7a4f34,curtain:0x9a5a3a}},{
  mid(H,r){const d=H.put({w:1.8,d:1.5,h:1.7,wall:'any',front:.4,draw(T){const c=0xd9b88a;T.box(0,1.8,0,.78,0,1.5,mix(c,.93),{f:'flrt'});for(let j=0;j<4;j++){const a=j/4*1.57,b=(j+1)/4*1.57;T.cyl(.9,.72,.78+Math.sin(a)*.8,.78+Math.sin(b)*.8,Math.cos(a)*.76,mix(c,1-j*.02),{n:12,r2:Math.max(.02,Math.cos(b)*.76),cap:0})}T.cyl(.9,.3,1.3,2.75,.1,mix(c,.85),{n:7,cap:0})}},{say:"The belly of the oven. It's warm till midnight, and there are two chairs drawn up to it and a shelf for a cup."});H.post(H.put('sink',{c:0x7a4f34}),'sink');const t=H.mid('table',{w:1.8,d:.85,gap:.5,c:0xd9c49a});H.post(t,'knead');if(t){H.on(t,drawIt(.4,.3,.14,T=>T.ball(.2,.05,.15,.14,0xf0e0bc,{n:8,m:4,sy:.6})),.3,.5);H.on(t,drawIt(.4,.3,.14,T=>T.ball(.2,.05,.15,.12,0xf0e0bc,{n:8,m:4,sy:.6})),.7,.5)}for(let i=0;i<4;i++)H.put('sack',{fill:0xf0ead8,c:0xe0d0a8});H.put({w:1.5,d:.2,h:1.9,wall:'any',solid:false,front:0,draw(T){for(let i=0;i<3;i++){T.bar([.2+i*.4,.4,.12],[.24+i*.4,1.9,.03],.016,0xb08657);T.box(.08+i*.4,.34+i*.4,0,.42,.1,.13,0xc09a68,{f:'flrt'})}}},{say:"Three peels, long, longer, and one that's been burnt down to medium."});H.put('chair');H.put('chair');H.put('rack',{w:1.2,fill:loaves});H.put('stove');return 1},
  front1(H,r){const b=H.put('bed',{w:.72,d:1.8,head:.5,quilt:0xe6dcc6,made:false,say:["The baker's cot. It's over the oven, so it's always warm, and he only uses it when it's day.","An alarm clock in a bucket. The bucket makes it louder."]});H.post(b,'cot','seat');H.put('stool');H.put('box');H.put('coats',{w:.6,full:.4});H.put('rug');H.put('radio',{y:1.2,wall:'any'});return 1},
  front21(H,r){for(let i=0;i<3;i++)H.put('rack',{w:1.1,fill:tins([0xe6d8b0,0xc9b48a,0xb89868]),h:2});H.put('desk');H.put('box');H.put('box');return 1},
  mid1(H){for(let i=0;i<5;i++)H.put('sack',{c:0xe0d0a8});H.put('box');H.put('barrel');return 1}}),
 folk:`Tomasa|6 13|counter oven|long apron=e6dcc6
hi: Round's a nickel, long's a dime, burnt's free and it's the best one.|Form a line. It says so.
again: That's gone already? You didn't even get to the corner.
counter: An old fellow came in with a paper for forty acres. I gave him a loaf. He said it was more than the last lot did.
oven: He's put the wood in crooked. It'll come out leaning.
self: It was all shut up when we came, with the forms still in the drawers. We lit the oven with them for a month.
bye: Tear it, don't cut it.

Refugio|2 9.5|knead sink|short old apron=f0ead8 up
hi: You're early. Or that's the lamp from across the way, and you're lost.
again: Flour. Watch your sleeve.
knead: Push, fold, turn. My shoulder does it. I'm only here to say when.
sink: You don't wash the bowl. You scrape it. The bowl remembers.
self: I count loaves to go to sleep. It doesn't work, I get up and make them.
bye: Go home. Go to bed. Somebody should.

Refugio|10 16|cot|short old up
hi: Mm. Is it dark?
again: Then no.
cot: Ten more minutes. Tell the yeast.
bye: Wake me when it's night.`});
place('Mercantile',{style:{wall:0xd4c49c,dado:0x7a4a34,dh:.9,floor:0x8a6844,lay:'boards',trim:0x5a3f30},
 main(H,r){lit(H,r,{sc:0x7a4a34});const c=serve(H,[1.6,1.3],{c:0x7a4a34});if(c){H.on(c,'till',.85,.5);H.on(c,'jar',.2,.5);H.on(c,'jar',.32,.5);H.on(c,'jar',.44,.5)}const a=H.put('rack',{w:1.4,rows:6,h:2.2,fill:(T,x0,x1,y,z0,z1,hm,rm,i)=>[tins(PAINT),jars([0xb0584a,0xc9a040,0x7a8a4a]),cloths(CLOTH)][T.R()*3|0](T,x0,x1,y,z0,z1,hm),say:["Everything, in no order. Peaches, a plow point, baby shoes, peaches.","She knows where it all is. He knows where it was."]});H.post(a,'shelves');for(let i=0;i<3;i++)H.put('rack',{w:[1.2,1,.8][i],rows:5,h:2.1,fill:(T,x0,x1,y,z0,z1,hm)=>[tins(CLOTH),cloths(CLOTH),jars(PAINT)][T.R()*3|0](T,x0,x1,y,z0,z1,hm)});H.put('barrel',{fill:0xb06a40});H.put('barrel',{fill:0x7a9a4a,say:"Pickles. There's a stick on a chain, and a hat floating in it that nobody's owned up to."});const m=H.mid({w:1.2,d:.8,h:.9,draw(T){T.box(0,1.2,0,.6,0,.8,0x9a7048,{t:0xb08657});for(let i=0;i<4;i++)for(let k=0;k<2;k++){const c=T.pick(CLOTH);T.box(.05+i*.28,.3+i*.28,.6,.6+.06*(1+((i+k)%3)),.06+k*.37,.4+k*.37,c,{f:'flrt'})}T.cyl(.9,.55,.6,.85,.07,0x3f6f7a,{n:7})}},{gap:.5});H.put({w:1.6,d:.3,h:.5,o:{y:2.05},solid:false,wall:'any',draw(T){T.bar([0,.48,.15],[1.6,.48,.15],.014,IR);for(let i=0;i<6;i++){const x=.12+i*.27,k=i%3;if(k===0)T.cyl(x,.15,.12,.4,.1,ST,{n:8,under:1});else if(k===1)T.box(x-.08,x+.08,.1,.42,.1,.18,0x7a4a30,{f:'flrbu'});else{T.bar([x,.45,.15],[x,.05,.15],.02,0xb08657)}}}});H.put(boots,{n:3});H.put('sack');H.put('clock')},
 home:home({beds:1,style:{wall:0xd9c8a4,floor:0x8a6844,trim:0xf0e8d4,curtain:0x7a4a34}},{
  '*':(H,r)=>{if(r.f!==2)return;if(r.use==='bath'||r.use==='pass')return;const q=H.put('rack',{w:1.3,rows:5,h:2,fill:(T,x0,x1,y,z0,z1,hm)=>[tins([0x8a5a78,0x6a8a84,0xd9a0a0]),few(jars([0x4a6a8a,0x8a9a5a]))][T.R()*2|0](T,x0,x1,y,z0,z1,hm)});if(id(r)==='front2'){H.look(q,["Things that didn't sell. Ear trumpets. A gross of left gloves. Swimming costumes, eleven.","A sign, face to the wall: SNOW SHOES, FINAL REDUCTION."]);H.put({w:1.6,d:.4,h:1,wall:'any',front:.2,draw(T){for(let i=0;i<4;i++)T.turn(.2+i*.4,.2,.0,()=>{const x=.2+i*.4;ring(T,x,.55,.12+i*.01,.15,.014,0xb08657,10);T.bar([x,.4,.12],[x,.02,.2],.014,0xb08657);for(let k=0;k<3;k++)T.bar([x-.12,.48+k*.07,.12],[x+.12,.48+k*.07,.12],.005,0xe6dcc6)})}});H.put({w:.5,d:.5,h:1.6,wall:'any',front:.2,draw(T){T.cyl(.25,.25,0,.05,.18,0x5a4030,{n:8});T.bar([.25,.05,.25],[.25,.75,.25],.02,0x5a4030);T.cyl(.25,.25,.75,1.0,.15,0xe0c8a8,{n:8,r2:.11,cap:0});T.cyl(.25,.25,1,1.35,.11,0xe0c8a8,{n:8,r2:.17});T.cyl(.25,.25,.72,1.36,.175,0x3f6f7a,{n:8,r2:.18,cap:0})}},{say:"A dummy in a swimming costume. She's faced the window for eight years, and it's all hills."})}for(let i=0;i<4;i++)H.put(H.pick(['box','crate','barrel','box']));H.put('chair');H.put('stool');return 1}}),
 folk:`Adelaide Kessler|8 18|counter shelves|bun glasses apron=7a4a34
hi: Is it food, or is it for hitting something?|Tell me and I'll point. It's quicker than looking.
again: You came in for one thing. Did you get it? Nobody ever does.
counter: Half a yard, a pound, and a loan of the ladder. I'll put it on the page.
shelves: Behind the peaches there's thread. Behind the thread there's a cat. Leave the cat.
self: We tried order. For a week. Nobody bought a thing, they came in and got what they wanted and left.
bye: You'll think of it when you're on the step.

August Kessler|9 17|counter|short old cap=7a4a34
hi: It's by the... no, she moved it.
again: Hah! Here. No. That's another one.
counter: I bought eleven swimming costumes. It was a good price. There was going to be a lake.
bye: She'll have moved it again by Friday.

Minna Kessler|7 21|stove table sofa|tail up
hi: You're upstairs. People do that. It all looks like shop.
again: That's not for sale. That's ours. That one is for sale.
stove: If I'm short of an onion I go down, and I have to pay.
table: I do the accounts. He writes "various".
sofa: Even up here somebody's put a price on the cushion.
self: I went to the city for a year. Every shop had only the one thing in it. I got lonely.
bye: Down, and left at the harness.`});
place('Rooms for the sale days',{style:{wall:0xc9b89a,dado:0x6a3f44,dh:1.05,floor:0x8a5f42,lay:'boards',trim:0x5a3a30,cornice:1},
 main(H,r){H.light({sc:0x6a3f44,c:0xffd090});const k=H.put(keysW,{w:1,h:.7,nx:5,ny:1,y:1.15,c:0x5a3a30,gone:[3],say:["Five hooks, five keys. Each has a cow bell on it, so nobody walks off with one.","Four's out. Four's been out since the spring sale, and somebody's paying."]});H.post(k,'keys');const s=H.put('sofa',{w:1.5,c:0x6a3f44});H.post(s,'parlor','seat');H.put('table',{w:.7,d:.5});H.put('armchair',{c:0x8a7a4a});H.put(potstove,{top:2.8});H.put(hatwall,{w:.9,n:3});H.put('picture',{kind:'hill'});H.put('clock');H.put(photos,{w:.9,h:.5,y:1.35,nx:3,ny:2,say:"Prize bulls, framed. The one in the oval frame has a black ribbon."})},
 home:home({beds:1,style:{wall:0xd0c0a0,floor:0x8a5f42,trim:0x5a3a30,curtain:0x8a7a4a}},{
  mid(H,r){H.post(H.put(range),'stove');H.post(H.put('sink',{w:1.2}),'sink');const t=setT(H,longT(2),{gap:.5},[[0,.25],[0,.75],[2,.25],[2,.75]]);if(t)H.post(t.ch[0],'table','seat');H.put('rack',{w:1.3,rows:5,fill:cloths([0xf0ead8,0xe6dcc6,0xd9cdb4]),say:"Sheets. She has nineteen pairs for five beds. On sale days it isn't enough."});H.put('counter',{w:1.6});H.put('fridge');H.put(washtub);H.put('rack',{w:1,fill:tins(PAINT)});H.put('rail',{w:1.6,goods:[0xf0ead8,0xe6dcc6]});return 1},
  back(H,r,u){u.w.beds=0;H.put('sofa');for(let i=0;i<3;i++)H.put('bed',{w:.8,d:1.8,c:0x8a8e90,quilt:0x8a8078,front:0,made:true});H.put('box')},
  }),
 folk:`Mrs. Quill|7 21|keys parlor|bun scarf=6a3f44
hi: It isn't a sale day, so you can have your pick. They're all the same.|You're not with cattle, are you? No. I'd know.
again: One, two, three, five. Good.
keys: Listen. That's two. He's gone out the back. You can't do anything quietly with a cow bell.
parlor: On Tuesdays there's a man on this sofa and a man on the floor by it, and they've paid.
self: It's four days a month. The other twenty six I hang the sheets out so they'll smell of something.
bye: Leave the key. Ring it, so I know.

Dessie|8 15|sink stove table|tail apron=e6dcc6 up
hi: If you're in three, I haven't done three.
again: I've done three.
sink: Five basins, five jugs, and what they leave in them. Shaving, mostly. A frog, one time.
stove: Starch. Don't taste it, somebody did.
table: I iron flat things and I think about round things.
bye: Mind the wet end.`});
{const B=S['Rooms for the sale days'].home,Q=[0x7a3f34,0x3f5a7a,0x8a7a4a,0x5a6a4a,0x8a5a78];const f=(H,r,u)=>{const n=u.room=(u.room||0)+1;const b=beds(H,1,{quilt:Q[n%5],c:0x8a8e90,w:.9,made:n!==4})[0];const w=H.put(washstand);if(n===1)H.look(w,"The basin. There's one in every room, and a jug, and a crack, and it's a different crack every time.");if(b&&n===4)H.look(b,["This bed's been slept in, and the sheet turned back again. There's a rate card for steers on the pillow.","A bar of good soap, still in its paper."]);H.put('chair');H.put(hatwall,{w:.5,n:2,gone:[0,1]});H.mid('rug',{w:1.1,d:.6});H.put('picture');H.put('mirror');H.put('board',{lines:[String(n)],w:.24,h:.26,y:1.75,wall:'any'});return 1};const d0=B.bed0;B.bed0=B.living=(H,r,u)=>{if(/^(front|mid|back)2?1$|^front21$|^back21$/.test(id(r))&&r.f===1){if(!r._t){r._t=1;f(H,r,u);fin(H)}}else d0(H,r,u)}}
const nestbox={w:1.4,d:.4,h:1,front:.35,draw(T){const K=T.w/1.4,b0=T.box;T.box=(a,b,...z)=>b0(a*K,b*K,...z);for(let j=0;j<2;j++)for(let i=0;i<4;i++){const x=i*.35,y=.1+j*.46;T.box(x,x+.35,y,y+.03,0,.4,0x9a7a56,{f:'ft'});T.box(x,x+.35,y+.03,y+.42,0,.01,0x6a5038,{f:'f'});T.box(x+.02,x+.33,y+.03,y+.12,.36,.4,0xb08657,{f:'ft'});T.box(x+.04,x+.31,y+.03,y+.08,.04,.35,0xd0b060,{f:'t'});if((i+j)%3===0){T.box=b0;T.thing(hen,(x+.18)*K,.2,y+.07,{c:T.pick([0xf0ead8,0xa8583a])});T.box=(a,b,...z)=>b0(a*K,b*K,...z)}else for(let k=0;k<3;k++)T.ball((x+.12+k*.06)*K,y+.11,.18+(k%2)*.05,.028,T.pick([0xf0e6d4,0xd9b08a,0xb8d0c4]),{n:5,m:3})}for(let i=0;i<5;i++)T.box(i*.345,i*.345+.02,0,1,0,.4,0x8a6a4a,{f:'flr'});T.box(0,1.4,.98,1.02,0,.42,0x8a6a4a,{f:'flrt'});T.box=b0}};
place('The Whitcombs, she sells eggs',{style:{wall:0xe6dcb4,floor:0xa9805a,trim:0xf4ecd8,curtain:0xd9a040},
 main(H,r){lit(H,r);const n=fit(H,nestbox,[1.4,1.1,.9],{wall:'any',tries:60,say:["Eight nests, indoors, because of the wind. The hens come in at the cat door and go out when they're finished.","The one in the corner isn't laying. She's only visiting."]});H.post(n,'nests');const b=H.put({w:1.2,d:.65,h:.9,front:.5,wall:'any',draw(T){T.box(0,1.2,.06,.84,0,.65,0xc9d4cc);T.box(-.01,1.21,.84,.9,-.01,.67,0xb0bcb4,{f:'flrt'});for(const x of[.3,.9])T.box(x-.06,x+.06,.74,.78,.65,.69,ST,{f:'flrtu'});card(T,.6,.4,.652,'EGGS',.022,0xf6efda,0x8a5a3a)}},{say:["The cold box, for eggs. A slot in the lid for the money.","The price is on a card. It's gone up a penny in eleven years, and there's a note under it to say sorry."]});H.post(b,'box');const t=setT(H,'table',{w:1},[0,2]);if(t){H.on(t,'crate',.4,.5,{w:.5,d:.36,h:.14,open:1,fill:0xf0e2c8});H.post(t.ch[0],'sorting','seat')}H.mid(hen,{gap:0,c:0xa8583a});H.mid(hen,{gap:0,c:0x3a3634});H.put('sofa',{w:1.4});H.put('picture',{kind:'house'})},
 home:home({beds:1,style:{wall:0xe6dcb4,floor:0xa9805a,trim:0xf4ecd8,curtain:0xd9a040}},{}),
 folk:`Fern Whitcomb|6 19|box nests sorting|long apron=d9a040
hi: Brown or white? It's the same egg. I've been asked to ask.
again: That's a dozen since you were last here. I'm not saying they're related.
box: Leave it in the slot. If you're short, write it on the wall.
nests: You put your hand in under and she lets you, if you're thinking about something else.
sorting: Hold it to the light. That's a good one. That one's got two in it. That's for the doctor.
self: I had three hens and a bad year. Now I've got a hundred and I can't remember the year.
bye: Pointy end down.

Virgil Whitcomb|6 21|stove sink table|short up
hi: Is there a hen behind you?
again: There's a hen behind you.
stove: Do you know how many ways there are? Nineteen. I'm on four.
sink: I never liked eggs. I married eggs.
table: I drive the crate over to Opal's at a quarter to four. We don't talk. I set it down like a baby.
bye: Shut the little door as well as the big one.`});
place('The Burdetts',{style:{wall:0xd0c4a4,floor:0x9a7a58,lay:'across',trim:0xe0d4bc,curtain:0x5a7a78},
 main(H,r){lit(H,r);H.post(H.put('stove'),'cook');H.post(H.put('sink',{w:.8}),'pots');const t=H.put('tub',{w:1.35,corner:1,front:.35});if(t){H.put(curtain(1.7,0x7a9a98),{only:t.F,near:t.pu(.7,1.1),d0:.8,wall:'any'});H.look(t,["The bath, behind a curtain. You can hear who's in it by the song.","There's a cork boat, a real sponge, and a saucer for a cigar."])}const b=beds(H,1,{quilt:0x5a7a78,w:1.05})[0];const k=H.mid(bucket,{gap:0,at:b?b.pu(.6,2.3):inn(r,.5,.5),fill:0x9a9484,say:["A bucket, for when it rains. It's dry. There's dust in it, with a small tidy hole where a drop once fell.","It stands exactly right. They've measured it off the bedpost."]});const q=setT(H,'table',{w:.75,d:.58,gap:.22},[0,2,1,3]);if(q){H.on(q,'plate',.5,.5);H.post(q.ch[0],'meal','seat')}H.put('shelf');H.put('coats',{w:.6});H.put('calendar',{say:"The calendar has one cloud drawn on it, in blue, in March."});H.put('radio',{y:1.3})},
 folk:`Lem Burdett|18 22.5|meal cook|beard
hi: She's in the bath. Talk loud, or she'll think it's me singing.
again: Still in there.
meal: That bucket's cost me a toe. But the day I move it, you know what'll happen.
cook: I can turn a chop and pass a towel. It's all in the elbow.
bye: Go round the bucket.

Tilda Burdett|6 17|cook pots meal|wild apron=5a7a78
hi: You can look. It's the only one behind a curtain in the county. The rest have doors.
again: It's not raining, is it?
cook: I heard the roof tick. It's the sun going off it. Every day I look up.
pots: He leaves the ring. I leave the hair. That's a marriage.
meal: We'll fix the hole. We've been saying it so long the hole's older than the children would've been.
self: I like it, when it comes. Plink. You lie there, the two of you, and count.
bye: If you see a cloud, wave it over.`});
const press={w:1.9,d:1,h:1.65,front:.6,draw(T){const c=0x34383a,k=0x5a6064;T.box(.1,1.8,0,.14,.1,.9,c);for(const x of[.2,1.45])T.box(x,x+.2,.14,1.0,.15,.85,c,{f:'flrbt'});T.box(.05,1.85,.78,.88,.12,.88,k,{f:'flrbtu',t:0xa8aca8});T.box(.6,1.3,.88,.9,.2,.8,0x2a2a2e,{f:'t'});T.box(.62,1.28,.9,.905,.22,.78,0xe6dcc6,{f:'t'});for(let i=0;i<10;i++){const a=i*.628,b=a+.628,P=(t,z)=>[.5+Math.cos(t)*.3,1.22+Math.sin(t)*.3,z];T.face([P(a,.15),P(b,.15),P(b,.85),P(a,.85)],[Math.cos((a+b)/2),Math.sin((a+b)/2),0],mix(k,i%2?1:.92))}disc(T,.5,1.22,.852,.3,mix(c,1.2),12);ring(T,1.6,1.05,.93,.42,.028,c,14);for(let i=0;i<3;i++){const a=i*1.047;T.bar([1.6+Math.cos(a)*.42,1.05+Math.sin(a)*.42,.93],[1.6-Math.cos(a)*.42,1.05-Math.sin(a)*.42,.93],.016,c)}T.bar([1.9,1.2,.96],[1.9,1.2,1.08],.02,0xb08657);T.box(.05,.42,1.5,1.53,.2,.8,0xf6efda,{f:'flrtu'})}};
const typecase={w:1.1,d:.6,h:1.2,front:.6,draw(T){const c=0x7a5238;for(const x of[.04,1])T.box(x,x+.06,0,.95,.06,.54,mix(c,.85),{f:'flrb'});for(let i=0;i<5;i++){T.box(.06,1.04,.1+i*.14,.21+i*.14,.08,.54,mix(c,1+i%2*.06),{f:'fl'});T.box(.5,.6,.15+i*.14,.17+i*.14,.54,.56,0xc8a64f,{f:'f'})}T.face([[0,.9,.6],[1.1,.9,.6],[1.1,1.2,.04],[0,1.2,.04]],[0,.9,.45],mix(c,.6));for(let i=0;i<8;i++)for(let j=0;j<4;j++){const y0=.91+j*.075,z0=.58-j*.14;T.face([[.03+i*.132,y0,z0],[.15+i*.132,y0,z0],[.15+i*.132,y0+.058,z0-.115],[.03+i*.132,y0+.058,z0-.115]],[0,.9,.45],mix(0x8a8e90,.8+((i*3+j*5)%5)*.07))}}};
place('Newspaper, eight pages, once a week',{style:{wall:0xc9c4ac,dado:0x4a4a48,dh:1,floor:0x7a6048,lay:'boards',trim:0x4a3a30},
 main(H,r){lit(H,r,{sc:0x3a4a4a,p:.95},3.6);const p=H.put(press,{tries:30})||H.mid(press,{gap:.5});H.look(p,["The press. It came here on a wagon, and the wagon stayed as well. It's the porch.","There's a page on the bed of it, backwards. Something's happened to a cow."]);H.post(p,'press');const t=H.put(typecase,{say:["Trays of letters. The Qs are like new.","They're short of capital H. Half the town's called Harlan, Hollis or Haskell."]});H.put(typecase);H.post(t,'type');const d=H.put('desk');if(d){H.on(d,'typewriter',.65,.5);H.on(d,'papers',.25,.5,{n:6});H.post(d,'copy')}H.mid(cat,{gap:0,sit:1,c:0xf0e6d4,say:["Ink on the cat. White to begin with, and now he's got a column down one side.","If he sits on the front page there's a paw on the front page. People write in when there isn't."]});H.put({w:1.6,d:.04,h:.7,o:{y:1.75},solid:false,wall:'any',draw(T){T.bar([0,.68,.03],[1.6,.68,.03],.006,IR);for(let i=0;i<5;i++){const x=.06+i*.31;T.box(x,x+.26,.2,.67,.02,.026,0xf6efda,{f:'f'});T.box(x+.03,x+.23,.58,.63,.026,.0275,0x3a3a40,{f:'f'});for(let k=0;k<5;k++)T.box(x+.03,x+.12,.25+k*.055,.27+k*.055,.026,.0275,0x9a9488,{f:'f'}),T.box(x+.14,x+.23,.25+k*.055,.27+k*.055,.026,.0275,0x9a9488,{f:'f'})}}},{say:"Last week's, on a line. HARLAN SCALE STILL TRUE. BIRD SPEAKS. RAIN: NO."});H.put(pile([0xf6efda,0xe6dcc6],14),{solid:true,wall:'any',front:0});H.put(pile([0xf6efda,0xe6dcc6],9),{solid:true,wall:'any',front:0});const im=H.mid({w:1.5,d:.8,h:.86,draw(T){T.box(0,1.5,.78,.86,0,.8,0xb0b4b0,{f:'flrbtu',t:0xc9ccc8});T.box(.08,1.42,0,.78,.08,.72,0x6a4e38,{f:'flrb'});for(let i=0;i<2;i++){T.box(.1+i*.68,.7+i*.68,.86,.875,.1,.7,0x2a2a2e,{f:'flrbt'});for(let k=0;k<8;k++)T.box(.14+i*.68+(k%2)*.27,.37+i*.68+(k%2)*.27,.875,.878,.14+(k>>1)*.14,.25+(k>>1)*.14,0x8a8e90,{f:'t'})}}},{gap:.6,say:"Pages four and five, locked up in iron. You could drop them and lose a whole wedding."});H.put('coats',{w:.6});H.put('stool');H.put('clock')},
 home:home({beds:1,style:{wall:0xd0c8b0,floor:0x7a6048,trim:0x4a3a30}},{r3(H,r,u){const b=H.put('bookcase',{full:1});H.look(b,"Every issue, bound by year. 1931's thin. 1944's got a page cut out of it, very neatly.")}}),
 folk:`Edith Marsh|8 19|press copy type|short glasses apron=4a4a48
hi: Anything? A calf? I'd take a calf.|Eight pages. I've got six and a recipe.
again: Has it happened yet?
press: Stand on that side. This side takes sleeves.
copy: "Mr. Clyde Moody was in town." That's news if you know Clyde.|I'm on the obituary of a man who's in the diner right now. He likes to check it.
type: Upside down and backwards. I read menus like that. I read faces like that.
self: The city papers come on the bus a day old. I read them like you'd read a novel.
bye: If it's a wedding, tell me before the baker.

Ellis|15 18.5|type press|tail cap=4a4a48
hi: Don't sneeze. I've got the whole of the church supper standing up.
again: I sneezed.
type: P's and Q's. And there's d, and b, and they're all out to get you.
press: I pull, she looks. She pulls, I look. It's how we don't fight.
bye: Thursday, on the porch, if the ink's not sulking.`});
const pew={w:1.7,d:.4,h:.82,c:[0xf0ead8,0xe6dcc6],sit:(w)=>[[w*.27,.24,.44],[w*.73,.24,.44]],front:0,draw(T){const{w}=T,c=T.o.c;T.box(0,w,.4,.44,.04,.4,0x9a7a56,{f:'flrtbu'});T.box(.03,w-.03,.5,.8,.02,.05,0x9a7a56,{f:'flrbtu'});for(const x of[0,w-.05])T.box(x,x+.05,0,.84,0,.4,c,{f:'flrbt'})}};
place('The white church',{style:{wall:0xf0ece0,dado:0xd9d4c4,dh:1,floor:0x9a7450,lay:'boards',trim:0xfaf6ea,ceil:0xe6e2d4},
 main(H,r){lit(H,r,{sc:0xf0ead8,p:.9},3);const[u0,u1,v0,v1]=r.bb,al=(v1-v0)>=(u1-u0)*.9,W1=u1-u0,D1=v1-v0;const p=H.put({w:.8,d:.55,h:1.15,wall:'far',center:1,d0:.45,front:.4,draw(T){const c=0xf0ead8;T.box(.05,.75,0,1.02,.05,.5,c);T.face([[0,1.02,.55],[.8,1.02,.55],[.8,1.15,.05],[0,1.15,.05]],[0,1,.25],0x9a7a56);T.box(0,.8,.96,1.02,.0,.55,0x9a7a56,{f:'flrb'});T.box(.24,.56,1.09,1.11,.2,.42,0xf6efda,{f:'t'})}},{tries:20,say:["The pulpit. There's a glass of water, a clock you can only see from behind it, and a carved line: TWENTY MINUTES, ELIAS."]});H.post(p,'pulpit','behind')||H.post(p,'pulpit');
  let n=0;const w=Math.min(1.75,(W1-1.1)/2),a0=u0+.12+w/2,a1=u1-.12-w/2,rows=Math.floor((D1-1.9)/.62)+1;for(let j=0;j<7&&n<12;j++)for(const u of[a0,a1]){const v=v0+.55+j*.62;if(v>v1-1.35)continue;const q=H.mid(pew,{w,along:'u',turn:-1,gap:0,at:[u,v]});if(q){n++;if(n===3)H.post(q,'pewA','seat');if(n===6)H.post(q,'pewB','seat');if(n===1)H.look(q,["On every bench there's a paper fan with a picture of a lake on it. There's a boat on the lake, and a very cool looking dog.","In August they all go at once. From the front it looks like the lake's got weather."]);for(const x of[.25,.7])if(H.chance(.8))H.on(q,fanP,x,.6,{y:.445})}}
  let left=20-n;while(left>0){const k=Math.min(left,5),q=H.put({w:1.7,d:.45,h:.35+k*.3,wall:'any',front:0,draw(T){for(let i=0;i<k;i++)T.thing(pew,.85,.22,i*.3-(i?.1:0)+(i?.1:0),{w:1.66,h:.82,c:0xf0ead8})}},{tries:40});left-=k;if(q&&left+k===20-n)H.look(q,`${n} benches out and ${20-n} stacked. For Easter, and for one funeral a year that surprises everybody.`)}
  H.put('piano',{w:1.2,c:0x9a7a56});H.put({w:.6,d:.04,h:.9,o:{y:1.3},solid:false,wall:'any',draw(T){T.box(0,.6,0,.9,0,.02,0x7a5238,{f:'flrtu'});['HYMNS','14','201','14'].forEach((s,i)=>T.text(.3-T.textW(i?.022:.013,s)/2,.7-i*.2,.022,i?.022:.013,s,0xf0ead8))}},{say:"Hymn 14 again. She only plays three, and that's the one with no black keys."});H.put(potstove,{top:3.6});H.put('coats',{w:.8,full:.1})},
 folk:`Reverend Elias Poole|8 11.5|pulpit pewA|afro glasses
hi: You're very early. It's Sunday I'd be looking at.|Come in, it's cooler. That's how we get most of them.
again: Sit anywhere. The third row's got a nail.
pulpit: I practice on the empty ones. They're a better house than you'd think.
pewA: From down here, I do go on.
self: They asked me to keep it to twenty minutes. They asked with a chisel.
bye: The door's not locked. It hasn't got one.

Idabel Poole|15 18|pewB pewA|bun old apron=d9d4c4
hi: You can take a fan. Everybody takes a fan. They come back by Christmas.
again: Is it cooler out, or only different?
pewB: It's a real lake. My cousin sent the picture. She said it's got mosquitoes.
pewA: I mend them with flour paste. That's why there's a mouse.
bye: Fan yourself going down the steps, it looks friendly.`});
const RADIO=T=>{const k=T.o.k%4,on=T.o.on,c=T.o.c,d=.24;if(k===0){T.box(0,.4,0,.3,0,d,c);T.box(.04,.36,.03,.17,d,d+.004,mix(c,.55),{f:'f'});T.box(.08,.32,.2,.26,d,d+.005,0xf6e6b0,{f:'f',g:on?0xe0a030:0})}else if(k===1){T.box(.04,.34,0,.26,0,d,c);for(let i=0;i<6;i++){const a=i/6*3.1416,b=(i+1)/6*3.1416;T.face([[.19-Math.cos(a)*.15,.26+Math.sin(a)*.15,d],[.19-Math.cos(b)*.15,.26+Math.sin(b)*.15,d],[.19,.26,d]],[0,0,1],c);T.face([[.19-Math.cos(a)*.15,.26+Math.sin(a)*.15,d],[.19-Math.cos(b)*.15,.26+Math.sin(b)*.15,d],[.19-Math.cos(b)*.15,.26+Math.sin(b)*.15,0],[.19-Math.cos(a)*.15,.26+Math.sin(a)*.15,0]],[-Math.cos((a+b)/2),Math.sin((a+b)/2),0],mix(c,1.1))}disc(T,.19,.27,d+.004,.09,mix(c,.5),10);T.box(.12,.26,.08,.13,d,d+.005,0xf6e6b0,{f:'f',g:on?0xe0a030:0})}else if(k===2){T.box(0,.42,0,.22,0,.18,c);disc(T,.12,.11,.183,.075,mix(c,.6),10);T.box(.23,.39,.12,.18,.18,.184,0xf6e6b0,{f:'f',g:on?0xe0a030:0});for(const x of[.27,.35])T.cyl(x,.19,.04,.075,.02,0xe6cfa0,{n:6})}else{T.box(.02,.34,0,.4,0,.26,c);for(let i=0;i<4;i++)T.box(.06+i*.065,.09+i*.065,.05,.24,.26,.265,mix(c,.55),{f:'f'});T.box(.07,.29,.29,.35,.26,.265,0xf6e6b0,{f:'f',g:on?0xe0a030:0})}};
place('Radios and washing machines',{style:{wall:0xd4d8c4,dado:0x3f6a7a,dh:.9,floor:0xd9d0bc,floor2:0x5a7a80,lay:'check',trim:0xf0ece0},
 main(H,r){lit(H,r,{k:'tube',c:0xffecd0});let i=0;const rad=()=>({w:.42,d:.26,h:.4,solid:false,draw:RADIO}),opt=()=>{const o={k:i,on:[2,5,9].includes(i),c:[0x8a5a3a,0xb0584a,0xe6dcc6,0x5a3a28,0x3f6a5a,0x7a4a30][i%6]};if(o.on)o.lamp={y:.25,r:2.2,p:.4,c:0xffc060};i++;return o};let f=null;for(let k=0;k<4&&i<12;k++){const s=H.put({w:[1.9,1.4,1.4,.95][k],d:.42,h:[.85,.85,.6,.6][k],front:.5,under:1,draw(T){const{w,d,h}=T;T.box(0,w,h-.04,h,0,d,0xb08657,{f:'flrtu'});for(const x of[.03,w-.09])T.box(x,x+.06,0,h-.04,.03,d-.03,0x8a6a4a,{f:'flr'});T.box(.05,w-.05,.2,.23,.04,d-.04,0xa07a50,{f:'ft'})}},{wall:'any',tries:30});if(!s)continue;const m=Math.floor(s.w/.46);for(let e=0;e<m&&i<12;e++)H.on(s,rad(),(e+.5)/m,.5,opt());if(!f){f=s;H.post(s,'radios')}}while(i<12){const s=H.put('shelf',{hold:'none',w:.95,d:.28,y:1.35});if(!s)break;for(let e=0;e<2&&i<12;e++)H.on(s,rad(),.25+e*.5,.5,opt())}
  H.look(f,["Twelve radios, three playing. One's got a ball game, one's got a hymn, and one's just finding its feet.","If you stand in the exact middle the hymn's winning, four to two."]);const wm={w:.68,d:.68,h:1.25,front:.4,draw(T){const c=0xf0f0ea;T.cyl(.34,.34,.16,.82,.3,c,{n:12,t:0xd9dcd8});for(const a of[.8,2.4,3.9,5.5])T.bar([.34+Math.cos(a)*.24,.16,.34+Math.sin(a)*.24],[.34+Math.cos(a)*.3,0,.34+Math.sin(a)*.3],.025,c);T.bar([.34,.8,.1],[.34,1.12,.1],.04,c);T.box(.1,.58,1.0,1.18,.04,.18,c,{f:'flrbtu'});T.bar([.1,1.06,.2],[.58,1.06,.2],.03,0xe6d8b0);T.bar([.1,1.13,.2],[.58,1.13,.2],.03,0xe6d8b0);T.cyl(.34,.34,.5,.54,.305,0x3f6a7a,{n:12,cap:0})}};const w1=H.put(wm,{say:["A washing machine, with a wringer. The sign says TRY IT. There's one sock in it, for trying.","It's a good sock. It must be the cleanest sock in the state."]});H.post(w1,'washers');const b=fit(H,'workbench',[1.1,.9,.7],{front:.45,tries:40});H.put(wm);if(b){H.on(b,drawIt(.36,.24,.2,T=>{T.box(0,.36,0,.03,0,.24,0x8a8e90);for(let i=0;i<4;i++)T.cyl(.06+i*.08,.12,.03,.14,.025,0xdfe8e4,{n:6,g:i===1?0x8a4a10:0})}),.4,.5,{say:"One with its back off. The little glass ones are warm."});H.post(b,'fixit')}},
 folk:`Wendell Tripp|9 18|radios fixit washers|short glasses
hi: Shh, bottom of the ninth. Which one? The left.|Come in, come in, it's only the three of them on.
again: Tied up. Don't breathe on the brown one.
radios: That one gets the coast after dark. A dance band. I leave the door open, and the whole street gets it.
fixit: It's never the thing it says it is. It's a mouse, nine times.
washers: I sell her that and I've bought her a Tuesday. That's how I put it.
self: There was one in the general store when I was a boy. We used to go and sit by it when it was off.
bye: Keep it away from the window, it picks up trucks.`});
/* ================= the lanes: 894 to 898 ================= */
place('The Goodnoughs, seven rockers',{home:home({beds:3,style:{wall:0xdcd0ac,floor:0x9a7450,trim:0xf0e8d4,curtain:0x7a8a5a},drawings:1},{
  r0(H,r){const L=[];const T1=[0x8a5a3a,0xe6dcc6,0x5a7a78,0xb0584a,0xb08657,0x6a7f4a,0x4a3a34];let k=0;for(let i=0;i<2;i++){const q=H.put(rocker,{c:T1[k++],throw:i?undefined:0xd9a040});if(q)L.push(q)}if(L[0]){H.look(L[0],["Two of the seven. The other five are out on the porch, and they're never all still.","Each one has a name under the seat. This one says Not Harold."]);H.post(L[0],'rock','seat')}const s=H.put(range);H.post(s,'stove');H.look(s,"The back burner on the left has a saucer on it, upside down. It's been promised.");},
  r1(H,r,u){beds(H,1,{w:1.2,quilt:0x7a8a5a});fit(H,cradle,[.95],{wall:'any',front:.1,tries:50});u.w.beds=0},r2(H,r,u){for(let i=0;i<2;i++)H.put(bunk,{say:i?undefined:["Beds for nine, and nine of them in it. The list of who's where is on the door, and it's been corrected in crayon."]});u.w.beds=0},r4(H,r,u){beds(H,2,{w:.8});H.put(bunk);u.w.beds=0}}),
 folk:`Ruth Goodnough|5.5 21.5|stove sink table|long apron=7a8a5a
hi: Are you one of mine? No. Sit down anyway.|Somebody count. I got eight.
again: I got ten. Now you see.
stove: It's three burners. I've cooked for nine on three burners since the flood.
sink: That's cup eleven. We've got nine people and one of them's a baby.
table: I say grace fast, or there's nothing to say it over.
self: You go out after supper and there's one rocker, and you sit down, and there's somebody in it.
bye: If a small one follows you, send him back.

Old Harold|10 20|rock|beard old
hi: This one isn't mine. Mine's on the porch. There's a dog in it.
again: Still in it.
rock: You get seven going together and the whole porch walks. It's walked four inches since I was wed.
bye: Rock the empty one as you go by. It's lucky.

Junie|15 20|table sink|tail
hi: I'm number six. If you're a visitor you go after number seven.
again: Do you want to see a tooth? It's not mine.
table: Nine is a square number. It's three rows. That's how we sit in the truck.
sink: I dry. I'm the best dryer, I've only broken the blue ones.
bye: Bye! Which way? Can I watch you go?`});
place('Two brothers with one stove',{home:home({beds:1,style:{wall:0xdab98c,floor:0xa06a48,lay:'tile',trim:0x6a4a34,curtain:0x6a7a5a}},{
  r0(H,r){const w=H.mid({w:2.2,d:.28,h:2.2,draw(T){const c=0xcfa878;T.box(0,.75,0,2.2,0,.28,c,{f:'flrbt'});T.box(1.45,2.2,0,2.2,0,.28,c,{f:'flrbt'});T.box(.75,1.45,1.35,2.2,0,.28,c,{f:'fbtu'});for(const z of[.283,-.003])T.box(.0,.7,.9,1.1,z>0?.28:-.004,z>0?.284:0,0x9a5a40,{f:z>0?'f':'b'});T.box(.8,1.4,.14,.74,-.05,.33,0x34363a,{f:'flrbt',t:0x4a4c50});for(const m of[.331,-.052])T.box(.95,1.25,.3,.52,m>0?.33:-.054,m>0?.334:-.05,0xff9a40,{f:m>0?'f':'b',g:0xe06010});T.cyl(1.1,.14,.74,1.35,.055,0x34363a,{n:6,cap:0})}},{center:1,gap:.5,say:["A wall, and in the wall one stove, with a door on each side. They light it by turns.","A chalk mark on the bricks for whose turn. It says W, on both sides, and one brother is called Wes and the other's Will."]});if(w){H.post(w,'myside','front',{a:.5});H.post(w,'hisside','behind',{a:.5})}},
  r1(H,r,u){H.put(boots,{n:2});H.put(hatwall,{n:2,w:.7})}}),
 folk:`Wes Trujillo|6 8.5|myside|beard cap=6a7a5a
hi: Keep it down. He's just through there.
again: He heard you.
myside: I put a log in on this side. He gets the warm. You think he says anything?
bye: Say goodbye loud. So he knows somebody came.

Will Trujillo|6 8.5|hisside|beard
hi: Was he talking about the log?
again: It was my log.
hisside: It's nice in here, isn't it. I don't know why. I haven't lit it.
bye: The coffee's on the ledge. He'll smell it in a minute. ... There he goes.

Wes Trujillo|18 22|myside table|beard cap=6a7a5a
hi: It's his turn. Look. W.
again: Still his turn.
myside: Our mother had the one house and two of us. She said, put a wall in it. She was standing about where you are.
table: I play checkers through the stove door. You've got to be quick with your hand.
self: It's thick, that wall. We never fought once since. You'd have to go outside.
bye: Night. Night, Will!

Will Trujillo|18 22|hisside sofa|beard
hi: Night's early. Sit on my side a bit, he gets all the company.
again: You've been over there again. You've got his dust on you.
hisside: He's cheating. I can hear him not moving.
sofa: I read out loud. He likes the ones with a ship. He bangs on the wall when I stop.
bye: Night. ... Night, Wes!`});
place('Ansel Ford, who keeps the fairground keys',{home:home({beds:1,style:{wall:0xc4c8b0,floor:0x8a6848,trim:0x6a5a44,curtain:0xb0584a}},{
  r0(H,r){const k=H.put(keysW,{w:1.7,h:1.35,nx:12,ny:5,y:.85,gone:[17,40]})||H.put(keysW,{w:1.2,h:1.35,nx:9,ny:6,y:.85,gone:[17]});H.look(k,["A wall of keys. Booths one to four, the ring, the stand, the ticket box, the other ticket box, LIONS.","There are never any lions. He's kept the key in case they ask for it back.","Two hooks are bare. He's got those in his pocket. He pats it when he walks."]);H.post(k,'keys');const h=H.mid({w:1.1,d:.5,h:1.35,front:.3,draw(T){const c=0xf0ead8;T.box(0,1.1,0,.06,.1,.4,0x7a5238,{f:'flrt'});T.bar([.5,.06,.25],[.5,1.35,.25],.02,0xc8a64f);T.box(.22,.78,.55,.8,.13,.37,c,{f:'flrbtu'});T.bar([.74,.72,.25],[.92,1.0,.25],.08,c);T.box(.86,1.08,.94,1.08,.18,.32,c,{f:'flrbtu'});T.bar([.7,.85,.25],[.86,1.08,.25],.035,0xb0483a);T.box(.36,.62,.8,.86,.12,.38,0xb0483a,{f:'flrbt'});for(const[x,e]of[[.28,.15],[.28,.29],[.7,.15],[.7,.29]])T.bar([x,.58,e+.03],[x+(x<.5?-.1:.14),.28,e+.03],.03,c);T.bar([.22,.74,.25],[.06,.5,.25],.035,0xb0483a)}},{gap:.4,say:["One of the horses, home for its paint. Twenty nine others are over there under the cloth.","He does one a year. This one's had her eye done twice, she looked cross."]});H.post(h,'pony');H.put(tack,{w:.7})}}),
 folk:`Ansel Ford|7 12|keys pony stove|short old glasses
hi: It's not till September. I'll say it before you ask.|You jingle. No. That's me.
again: Still not September.
keys: Three days a year they all go out, and three days a year I come home and look at the hooks.|I oil them in spring. A lock's all right. It's a key that gets lonely.
pony: Hold still. ... I say it every time.
stove: Coffee. I don't lock the coffee.
self: I wind them by hand, spring and fall. Thirty horses, in the dark, going round. I hold on to a pole.
bye: That's the front door. It doesn't lock. I never got round to it.

Ansel Ford|18 22|table sofa pony|short old glasses
hi: Evening. I've been round all the padlocks. They're all shut.
again: You can hear them, can't you? If the wind's right. It goes ting.
table: Four booths, one ring, a stand. It takes me an hour to check that nobody's having a good time.
sofa: One summer I forgot which was the ring. We had it in the parking lot. It was the best one yet.
pony: There. Now she's looking at you and not through you.
bye: I'll hear if you go near the gate. It's a bad gate.`});
place('The Delgados',{style:{wall:0x7fae86,floor:0xa9805a,lay:'boards',trim:0xf0e8d4,curtain:0xe0b050},
 main(H,r){lit(H,r);H.post(H.put('stove',{c:0xe6d8b0}),'cook');H.put('sink',{c:0xe0b050,w:.8});let f=null;for(let i=0;i<4;i++){const b=beds(H,1,{quilt:[0xb0584a,0xe0b050,0x3f6f7a,0xd98b3a][i],w:.76,d:1.7,c:0xf0e8d4,made:true})[0];if(b&&!f){f=b;H.put(curtain(2.2,0xe6d090),{near:b.pu(.4,2),wall:'any'})}}H.look(f,["A room of beds, if you count the curtain as a wall, and they do.","Under each pillow there's something: a comb, a slingshot, a roll of film, nothing."]);const t=setT(H,'table',{w:1,d:.7,gap:.3,cloth:0xf0ead8},[0,2,1]);if(t){H.on(t,'plate',.3,.5);H.on(t,'jar',.7,.4);H.post(t.ch[0],'meal','seat')}H.put(santo);H.put(ristra);H.put('radio',{y:1.3});H.put('picture',{kind:'house',say:["The room was painted from what was left of a bus. It took a day, and it's been summer in here since.","There's a green thumbprint on the lamp, on the clock, and on the baby's photograph."]});H.put(photos,{w:.8,h:.5,y:1.3});H.put('shoes',{n:3})},
 folk:`Rosario Delgado|6 21|cook meal|long apron=e0b050
hi: Come in, don't touch the wall. It's dry. Everybody touches the wall.|You're just in time to be too late.
again: Did you touch it?
cook: I've got one on my foot and one in the flour. That's two. Where's two?
meal: I sit down for the length of one tortilla.
self: He came home with eight gallons of green. I said, what for? He said, for eight gallons.
bye: Adiós. Watch out for the slingshot.

Nando|15 20|meal|wild
hi: I'm being questioned.
again: I'm still being questioned.
meal: It was the wind that broke it. The wind threw a rock.
bye: If you see the wind, tell it to come here.`});
place('The Montanos, walls as thick as a door is wide',{home:home({beds:1,style:{wall:0xe6cba0,floor:0xa06a48,lay:'tile',trim:0x7a4f34,curtain:0x8a3f34}},{
  r0(H,r){const n=H.put({w:.62,d:.24,h:.95,o:{y:1.0},solid:false,wall:'any',draw(T){const c=0xf0e0c0;T.box(0,.62,0,.08,0,.2,c,{f:'flrtu'});for(const x of[0,.54])T.box(x,x+.08,.08,.7,0,.1,c,{f:'flr'});for(let i=0;i<6;i++){const a=i/6*3.1416,b=(i+1)/6*3.1416,P=(t,q)=>[.31-Math.cos(t)*q,.62+Math.sin(t)*q,.1];T.face([P(a,.31),P(b,.31),P(b,.23),P(a,.23)],[0,0,1],c)}T.box(.08,.54,.08,.82,.002,.004,0xb08050,{f:'f'});T.cyl(.31,.09,.08,.16,.06,0xb06a48,{n:8});T.cyl(.31,.09,.16,.24,.02,0xffd080,{n:6,g:0xd08020})},lamp:{y:.3,r:3.5,p:.8,c:0xffb860}},{wall:'any',tries:60,say:["A niche in the wall, with a lamp. You can put your arm in to the elbow and still not be outside.","The lamp's lit when somebody's on the road. It's lit."]})||H.put(santo);H.post(n,'niche');H.put(ristra);H.put('bench',{w:1.4,wall:'win',say:"The window sill's deep enough to sleep on. There's a pillow on it, with a dent the size of a cat, or a boy."})}}),
 folk:`Abuela Montano|6 20|niche stove table|bun old scarf=8a3f34
hi: Three steps through the door and you're not through it yet. That's a wall.|Come in out of the oven.
again: It's the same in here. It's always the same in here.
niche: That's for Tomás. He's got the truck. When I hear the gate I blow it out, and he says, "You waited up," and I say, "For what?"
stove: You put it in at noon and it's ready when they stop arguing.
table: My grandfather made these bricks with his feet. You can find a toe if you know where to look.
self: In July they all remember they're my relations.
bye: Go with God, and stay on the left.

Tomás Montano|20.5 23|table sink|short cap=8a3f34
hi: Three hundred miles, and she says I'm late for the beans.
again: Did she tell you she wasn't waiting?
table: I could see it from the last bend. It's this big. It's a match, nearly.
sink: That's the road, that brown. Half the county goes down this drain.
bye: Buenas noches. Don't bump the lamp.`});
const cornstring=drawIt(1.6,.16,.7,T=>{T.bar([0,.68,.05],[1.6,.68,.05],.007,0x9a7a56);for(let i=0;i<9;i++){const x=.09+i*.178,c=[0xe0b040,0xb0483a,0xf0e6c0,0x5a4a6a,0xd98b3a][i%5];T.bar([x,.68,.05],[x,.54,.06],.005,0xc9b48a);T.cyl(x,.075,.3,.5,.034,c,{n:6,r2:.03,under:1});T.cyl(x,.075,.18,.3,.016,c,{n:6,r2:.034,cap:0});for(const s of[-1,1])T.face([[x+s*.01,.5,.08],[x+s*.05,.62,.07],[x+s*.005,.6,.08]],[0,0,1],0xd9c890)}},{o:{y:1.5},wall:'any'});
place('Hollis and Hollis, seed corn',{style:{wall:0xe0d8b8,dado:0x6a7a4a,dh:1,floor:0x9a7450,lay:'boards',trim:0x5a4a34},
 main(H,r){lit(H,r,{sc:0x6a7a4a});const s=H.put(cornstring,{w:1.6,say:["Ears of corn on a string, nine of them, no two the same color. A card under each: '31, sweet, sulks. '38, hard, never failed.","The purple one says: found by itself, by the ditch. Ask nobody."]});H.post(s,'ears');for(const n of[0,1]){const d=H.put('desk',{w:1.15,d:.58,c:n?0x5a4030:0x9a7048});if(d){H.on(d,'papers',.3,.5);H.on(d,n?'typewriter':'jar',.7,.5);H.post(d,'desk'+(n+1),'front')}}H.put('rack',{w:1.1,rows:5,fill:jars([0xe0b040,0xb0483a,0xf0e6c0,0xd98b3a],0x6a7a4a)});H.put('sack',{fill:0xe0b040});H.put('sack',{fill:0xf0e6c0});H.put(fan,{y:1.4,wall:'any'});H.put('coats',{w:.7});H.put('board',{lines:['HOLLIS','AND','HOLLIS'],w:.7,h:.55})},
 home:home({beds:1,style:{wall:0xd9d0b0,floor:0x9a7450,trim:0x5a4a34,curtain:0xe0b040}},{
  mid(H,r){H.put(cornstring,{w:1.6});H.put(trestle(1.7),{wall:'any',top(T){for(let i=0;i<4;i++){T.box(.08+i*.4,.42+i*.4,.75,.8,.1,.6,0x8a6a4a,{f:'flrt',t:0x4a3628});for(let k=0;k<6;k++)T.bar([.13+i*.4+(k%3)*.12,.8,.2+(k/3|0)*.24],[.14+i*.4+(k%3)*.12,.8+T.rr(.03,.14),.2+(k/3|0)*.24],.008,0x7aa050)}}},{say:"Ten seeds to a tray. She writes down how many come up, and she writes down how many he said would."})}}),
 folk:`Hollis|8 17.5|desk1 ears|short old cap=6a7a4a
hi: You'll want Hollis. No, the other Hollis. What's it about?
again: She's across the desk. She's been across the desk since 1929.
desk1: A letter from a man in the hills. "Dear Hollis, it came up." That's all. I've framed worse.
ears: You save the best ear. It's hard. You're hungry, and it's the best ear.
self: I look at a field and I see the one that's different. She says I did that at the dance, too.
bye: Plant it when the oak leaf's as big as a mouse's ear. There's no oaks. It's still the time.

Hollis|8 17.5|desk2|bun glasses
hi: Whatever he's told you, take off a tenth.
again: Have you met Hollis? He's Hollis. I'm Hollis.
desk2: Nine out of ten came up. He says ten. The tenth is thinking.
self: I was a Hollis before I married him. It saved on the sign.
bye: Keep it dry till you want it wet.

Marguerite|7 21|stove sink table|tail apron=e0b040 up
hi: There's nothing to eat in this house. It's all for planting.
again: You didn't eat the red one? Good. That's forty acres.
stove: Rice. I'm not allowed near a cob.
sink: I found a kernel in the drain, and it had come up.
table: They argue in numbers. I just hear seventy one, seventy two.
bye: Shake your cuffs out. You've no idea what they carry off.`});
place('A band, a boat, a loom, depending on the month',{style:{wall:0xb8bcb4,floor:0x8f8a80,lay:'plain',trim:0x6a7070},
 main(H,r){lit(H,r,{k:'tube',p:.9});const b=H.mid({w:3.2,d:1.2,h:1.1,draw(T){for(const x of[.6,2.4]){T.box(x,x+.1,0,.42,.15,1.05,0x8a6a4a,{f:'flrbt'})}const c=0xb8885a;const P=(t,s,k)=>[t*3.1+.05,.95-Math.sin(Math.min(1,t*1.4)*1.57)*.0-(k?0:.5),.6+s*(k?.55:.18)*Math.sin(Math.min(1,.25+t*1.1)*Math.PI*.5+(t>.7?(t-.7)*2:0))];const N=7;for(let i=0;i<N;i++){const a=i/N,e=(i+1)/N;for(const s of[-1,1]){const A=P(a,s,1),B=P(e,s,1),D=P(e,s,0),C_=P(a,s,0);T.face([A,B,D,C_],[0,-.3,s],mix(c,i%2?1:.94));T.face([A,B,D,C_].map(p=>[p[0],p[1]+.005,p[2]-s*.02]),[0,.3,-s],mix(c,.72))}T.face([P(a,-1,0),P(e,-1,0),P(e,1,0),P(a,1,0)].map(p=>[p[0],p[1]+.01,p[2]]),[0,1,0],mix(c,.8))}for(const x of[.9,1.7])T.box(x,x+.18,.78,.81,.16,1.04,0xd9b88a,{f:'fbtu'})}},{along:'u',center:1,gap:.6,say:["This month it's a boat. The nearest water's a day off, and the boat's a foot wider than the door.","On the side, in chalk: THE DOOR. It might be her name, or it might be a note."]});H.post(b,'boat');
  const L=H.put({w:1.5,d:1,h:1.4,wall:'any',front:.4,draw(T){loomD(T,1.5,1,0xc98a5a)}},{say:"Last month it was a loom. There's four feet of something striped on it, and it stops in the middle of a stripe."});H.post(L,'loom');const d=H.put({w:1.4,d:.9,h:1.05,wall:'any',front:.4,draw(T){const c=0xb0483a;T.turn(.5,.4,0,()=>{for(let i=0;i<10;i++){const a=i*.628,b=a+.628,P=(t,z)=>[.5+Math.cos(t)*.32,.34+Math.sin(t)*.32,z];T.face([P(a,.2),P(b,.2),P(b,.7),P(a,.7)],[Math.cos((a+b)/2),Math.sin((a+b)/2),0],c)}disc(T,.5,.34,.703,.3,0xf0ead8,11)});T.cyl(1.1,.5,.4,.68,.2,c,{n:9,t:0xf0ead8});for(let i=0;i<3;i++)T.bar([1.1,.4,.5],[1.1+Math.cos(i*2.1)*.22,0,.5+Math.sin(i*2.1)*.22],.012,ST);T.bar([.08,0,.2],[.08,1.0,.2],.012,ST);T.cyl(.08,.2,1,1.015,.2,0xd9b850,{n:10,under:1})}},{say:"Drums, under a sheet the rest of the year. The sheet's got a set list on it: SLOW ONE. FAST ONE. SLOW ONE AGAIN."});H.post(d,'drums');H.put('workbench',{w:1.6});H.put({w:1.8,d:.3,h:.9,wall:'any',front:.2,draw(T){for(let i=0;i<7;i++)T.box(0,1.8-i*.08,.05+i*.1,.09+i*.1,.03,.26,mix(0xc09a68,1-i*.02),{f:'flrt'})}});H.put('board',{lines:['JAN BAND','FEB BAND','MAR LOOM','APR BOAT','MAY SEE APR'],w:1.1,h:1});H.put('sofa',{c:0x6a7a5a});H.put(potstove,{top:2.5});H.put('crate');H.put('radio',{y:1.3,wall:'any'});H.put('sack')},
 folk:`Cass|9 18|boat loom drums|wild glasses
hi: You're standing in the bow. It's fine. It's only sort of the bow.|What month is it? Then it's a boat.
again: It's come on, hasn't it? No? Look from this end.
boat: We'll take the wall off. It's a round wall, it comes off.
loom: I know where I was going with this. It was going to be a blanket, and then it had opinions.
drums: I only sit here to think. ... That was thinking.
self: People ask what I do. I say, what day are you asking?
bye: Come back in the fall, it'll be cheese.

Dutch|13 20|drums boat|beard cap=6a7a5a
hi: Are you the bass? We've been waiting for a bass for two years.
again: You're sure you're not the bass.
drums: One, two, and then he comes in, and there's nobody there to come in.
boat: I hold the other end. In whatever it is, I'm the other end.
bye: If you meet a bass, we're a loom till June.`});
const loomD=(T,w,d,c)=>{const k=0x8a6a4a;for(const x of[0,w-.09])for(const z of[.05,d-.14])T.box(x,x+.09,0,z<.3?1.4:.85,z,z+.09,k,{f:'flrbt'});for(const x of[0,w-.09]){T.box(x+.01,x+.08,.74,.83,.1,d-.1,mix(k,1.1),{f:'lrtu'});T.box(x+.01,x+.08,1.28,1.36,.05,d*.6,mix(k,1.1),{f:'flrbtu'})}T.bar([.05,.8,d-.08],[w-.05,.8,d-.08],.045,mix(k,1.15));T.bar([.05,.8,.12],[w-.05,.8,.12],.045,mix(k,1.15));T.bar([.05,.3,d-.14],[w-.05,.3,d-.14],.05,c);T.box(.14,w-.14,.835,.84,d*.55,d-.06,c,{f:'t'});for(let i=0;i<5;i++)T.box(.14,w-.14,.8405,.842,d*.57+i*.075,d*.57+i*.075+.03,[0x3f5a7a,0xf0e6c8,0x7a3f34][i%3],{f:'t'});for(let i=0;i<16;i++)T.box(.15+i*(w-.32)/15,.155+i*(w-.32)/15,.82,.826,.12,d*.55,0xf0e6c8,{f:'t'});for(const z of[d*.35,d*.42])T.box(.12,w-.12,.62,1.12,z,z+.02,0xe0d4b4,{f:'fb'});T.box(.1,w-.1,1.12,1.17,d*.33,d*.45,k,{f:'flrbtu'});T.box(.08,w-.08,.72,1.02,d*.52,d*.545,mix(k,.8),{f:'flrbt'});for(let i=0;i<4;i++)T.box(.3+i*.2,.42+i*.2,.06,.09,.15,d-.1,mix(k,.9),{f:'flrt'})};
place('The Abeytas',{home:home({beds:1,style:{wall:0xcdb48c,floor:0x9a7250,trim:0x6a4a34,curtain:0x3f6f7a}},{
  r0(H,r){const s=H.put(range,{c:0x34363a});H.post(s,'stove');const c=s&&(H.by(s,'armchair',1,.6,{gap:.3,c:0x8a5a3a,w:.74,d:.74,throw:0x3f6f7a})||H.by(s,'armchair',3,.6,{gap:.3,c:0x8a5a3a,w:.74,d:.74,throw:0x3f6f7a}))||H.put('armchair',{c:0x8a5a3a,near:s?s.pu(1.6,.4):undefined});H.look(c,["The chair by the stove. It's the only one with arms, and nobody asks who gets it.","A cane, a tin of snuff, and three kinds of glasses, one for each distance."]);H.post(c,'chair1','seat');H.put(ristra)},
  r1(H,r){H.put({w:1.6,d:.02,h:.4,o:{y:2.2},solid:false,wall:'any',draw(T){for(let i=0;i<14;i++)T.box(i*.114,i*.114+.06,0,.4,0,.012,0xa8b0ac,{f:'f'})}},{say:"Tin overhead. When it hails they can't hear each other, and it's agreed that's restful."})}}),
 folk:`Eloy Abeyta|5 21|chair1|short old glasses
hi: Don't get up. I'm talking to myself.|Which glasses are these? You're very small.
again: That's better. You've got a face now.
chair1: I'm minding the fire. It's gone out, but I'm minding it.|I herded sheep forty years. You get used to somebody chewing.
self: My son says, come and live in the city. I said, who'd sit here?
bye: Take the snuff if you like. No. All right.

Flora Abeyta|6 21|stove sink table|long scarf=3f6f7a
hi: He's asleep. He's not asleep. He'll tell you which.
again: Did he tell you about the sheep?
stove: I cook round his feet. They've been there longer than the stove.
sink: Three pairs of glasses in the dishwater. That's Wednesday.
table: I sit here where he can't see me, and I have a biscuit.
bye: Go quietly. He likes to think he let you out.`});
place('The Pruitts, porch full of cousins',{home:home({beds:0,style:{wall:0xd9c49a,floor:0xa07a54,trim:0xf0e8d4,curtain:0xb0584a},drawings:1},{
  r0(H,r){const a=H.put('bench',{w:1.6,wall:'any'}),b=H.put('bench',{w:1.5,wall:'any'});H.look(a,["A bench. They came to eleven for supper once, and somebody built it that night with the light of a truck."]);H.look(b,["Another bench. That was the next supper.","It says LEFT on one end, and on the other end it says ALSO LEFT."]);H.post(a,'benchA','seat');H.post(b,'benchB','seat');H.put(hatwall,{w:1.4,n:5,rows:2,h:.8,gone:[3]});H.put('shoes',{n:4,w:1.1})},
  r1(H,r){const t=setT(H,'table',{w:.9,d:.6,gap:.3},[0,1]);if(t)H.post(t.ch[0],'table','seat')},
  r2(H,r){let f=null;for(let i=0;i<6;i++){const m=H.put({w:1.75,d:.78,h:.2,wall:'any',front:0,solid:false,draw(T){const k=T.pick(CLOTH);T.box(0,1.75,0,.17,0,.78,0xe6dcc6,{t:0xf0ead8});for(let e=0;e<8;e++)T.box(.08+e*.22,.14+e*.22,.171,.173,.0,.78,0xb8c4c8,{f:'t'});T.box(.06,.4,.17,.26,.12,.66,0xf6f0e0,{f:'flrt'});T.box(.55,1.72,.172,.2,.03,.8,k,{f:'flrt'})}},{near:f&&i<3?f.pu(2.2,.4):undefined,tries:40});if(m)f=f||m}H.look(f,["Mattresses, wall to wall. You go to sleep next to one cousin and wake up next to another.","Somebody's pinned up a map. It's of the floor."]);H.put(hatwall,{n:4,w:1.2});H.put('coats',{full:.9});return 1}}),
 folk:`Cousin Delpha|7 22|stove sink table|tail apron=b0584a
hi: Are you Bill's or are you Wayne's? You've got Bill's ears.|Come in, we're only fourteen today.
again: I've put you down as Wayne's.
stove: I don't know who's hungry. I just make it till nobody's looking at me.
sink: There's a plate here I've never seen. It must've come with somebody.
table: I was going to say something. Who took my chair?
self: I came to help with the canning. That's six summers.
bye: See you Sunday. Everybody's here Sunday.

Little Wayne|9 21|benchA benchB|short
hi: That's Big Wayne out there. I'm Little Wayne. He's shorter.
again: I'm on the other bench now. It's got the breeze.
benchA: You start at this end when you're six, and you work your way up. I'm nearly at the door.
benchB: We're waiting on the truck. Then we're all going, or they're all coming, I forget.
bye: Shove up on your way out.

Aunt Pearl|13 21|benchB benchA|bun old scarf=b0584a
hi: You sit by me. You look like somebody who can keep a secret. I can't.
again: So I told them.
benchB: That one's courting, that one's owing, and that one's only here for the pie.
benchA: I've lost my knitting. He's sitting on it. He doesn't know. We'll wait.
bye: Give my love to your mother, whoever she is.`});
place('The Shackelfords, first shade in ten miles',{home:home({beds:0,style:{wall:0xd4ccac,floor:0x9a7a5a,trim:0xf0e8d4,curtain:0x5a7a68}},{
  r0(H,r){const b=H.put('bench',{w:1.5,wall:'any',say:["A bench by the door, for whoever pulled in. There's a dipper, a bucket, and a visitors' book.","The book goes back to wagons. The last line says: \"Radiator. Thank you. Lemonade.\""]});H.post(b,'shadeseat','seat');H.put(crock);const p=H.put(bucket,{wall:'any',say:"Water, with a plate on it to keep the moths out. It's for people. The one outside is for radiators."});H.put(hatwall,{w:.9,n:3})},
  r1(H,r){for(let i=0;i<2;i++)H.put(bunk,{tries:50,say:i?undefined:"Four beds, in twos. The top ones are for whoever's radiator won't be ready till morning."})||beds(H,2,{w:.76});H.put(photos,{w:.8,h:.5,y:1.3})}}),
 folk:`Hester Shackelford|6 21|stove sink table|bun apron=5a7a68
hi: You've gone pink. Sit there and don't say anything for a minute.|Radiator, or just the heat?
again: Now you're the right color.
stove: I keep a pan of biscuits going. I never know who for till they're in the yard.
sink: There's a line of cars at the pump, and nobody's in a hurry, all of a sudden.
table: I write down where they're from. Ohio, today. He'd never seen a lizard.
self: It was one tree. My mother carried the dishwater out to it for eleven years.
bye: Drink that first. The road's not going anywhere.

A man from Ohio|12 15.5|shadeseat|short glasses
hi: It's ninety miles of nothing and then there's a tree. I thought I'd made it up.
again: I'm waiting for it to stop hissing.
shadeseat: She gave me a biscuit. I didn't even say anything. I must look worse than the car.
bye: Good luck. Take water. She told me to say that.`});
const MULE=(T,x,z,o={})=>T.thing(horse,x,z,.02,{ears:.27,...o});
place('Mules, by appointment',{style:{wall:0xa88a66,floor:0x9a8260,lay:'plain',trim:0x6a4e36,ceil:0x8a6e4c,paper:'boards'},
 main(H,r){lit(H,r,{k:'bulb',p:.7,c:0xffd090},4.5);const N=[['BUTTER',0xb08a60],['THE JUDGE',0x4a3a34],['MISS PAYNE',0x9a9088],['OTHER',0x7a4a30]];let f=null;for(let i=0;i<5;i++){const n=N[i],q=H.put(stall,{w:2.2,d:1.35,tries:40,name:n?n[0]:'GOING',beast:n&&(T=>MULE(T,1.1,.62,{c:n[1],low:i%2,h:1.65,w:1.95,d:.6}))});if(q){if(i<2)H.post(q,'stall'+(i+1));f=f||q;if(i===0)H.look(q,["Butter. She's got one white eyelash.","She's looking at your pocket. She's right."]);if(i===3)H.look(q,"Other. He came in with a lot of three, and that's what it said on the paper.")}}H.put(lantern,{y:1.7,wall:'any'});H.put(lantern,{y:1.7,wall:'any'});H.put(tack,{w:1.4});H.put(bucket,{wall:'any'});H.put(trough,{w:1.4});H.mid(straw,{w:2.4,d:1.4});H.mid(straw);H.put(rackS);H.put('barrel',{fill:0xd9b050});H.put('board',{lines:['TODAY','2 PM  MULE','4 PM  MULE'],w:.9,h:.6,say:"The appointment book, in chalk. It's the mules that have got the appointments."});H.mid(hen,{gap:0})},
 side(H,r){H.light({k:'bulb',p:.7,c:0xffc880});const b=H.put('bed',{w:.72,d:1.8,head:.5,quilt:0x7a6a4a,front:0,say:["A cot, and a horse blanket, and a dent.","Hung from the nail over it, a lantern, and under the lantern, a spelling book."]});H.post(b,'cot','seat');H.put(lantern,{y:1.35,wall:'any',near:b?b.pu(.3,.2):undefined});H.put('stool');H.put(hatwall,{n:2,w:.7});H.put('desk',{w:.9,d:.5});H.put(boots,{n:2});H.put('calendar')},
 store(H,r){H.light({k:'bulb',p:.6});for(let i=0;i<4;i++)H.put(bales,{w:i%2?1.9:.95,nx:i%2?2:1,ny:4+i%2,d:.95,h:1.7+(i%2)*.4,tries:30});H.put(poles,{n:3,reel:0,w:.8});H.mid(straw)},
 folk:`Jubal Reece|5.5 11|stall1 stall2|beard cap=8a7a5a
hi: They're not in to everybody. Stand where they can see your hands.|You're the two o'clock? No. Then keep your voice down, they're expecting the two o'clock.
again: She remembers you. That's not good or bad, with her.
stall1: You ask a horse and you tell a dog. With a mule you mention it.|Eleven dollars and a saxophone. That's what I gave for her.
stall2: The Judge doesn't care for hats. He'll let you know.
self: My granddad said a mule will work for you ten years to get the chance to kick you once. She's in her ninth.
bye: Back out. Don't turn round. It's manners.

Jubal Reece|17 28|cot stall1|beard cap=8a7a5a
hi: Shh. They're down.
again: Still down. Whisper.
cot: I sleep here so I'll hear it if one of them has a thought.|"Separate." There's a rat in it. That's how you remember.
stall1: She sleeps standing up, in case.
bye: Night. Latch it. The lower one, too. She's worked out the upper one.`});
const openpiano={w:1.5,d:.7,h:1.3,front:.7,use:1,draw(T){const c=0x5a3428,w=1.5;T.box(0,.08,0,1.25,0,.66,c,{f:'flrbt'});T.box(w-.08,w,0,1.25,0,.66,c,{f:'flrbt'});T.box(.08,w-.08,0,1.2,0,.04,mix(c,.6),{f:'f'});T.box(.08,w-.08,.58,.66,.3,.66,c,{f:'fbtu'});T.box(.08,w-.08,.08,.5,.3,.34,c,{f:'f'});T.box(.1,w-.1,.66,1.18,.05,.06,0xc8a64f,{f:'f'});for(let i=0;i<22;i++){const x=.13+i*(w-.26)/21;T.box(x,x+.006,.66+i*.008,1.16,.07,.075,i<7?0xb0784a:0xd9dcd8,{f:'f'})}for(let i=0;i<18;i++){const x=.12+i*(w-.24)/17;T.box(x-.012,x+.012,.86,.94,.12,.22,0xf0e6d0,{f:'flrt'});T.box(x-.004,x+.004,.66,.86,.16,.17,0x9a7a56,{f:'f'})}T.box(.09,w-.09,.66,.675,.36,.64,0xf6efda,{f:'ft'});for(let i=0;i<36;i++)if([0,1,0,1,1,0,1][i%7])T.box(.1+(w-.2)*i/36,.118+(w-.2)*i/36,.675,.69,.36,.5,0x22222a,{f:'flrt'})}};
place('The piano tuner',{style:{wall:0xc9c4ac,floor:0x8a6040,lay:'boards',trim:0xe6dcc6,curtain:0x5a4a6a},
 main(H,r){lit(H,r,{sc:0x5a4a6a,c:0xffd9a0});const p=H.put(openpiano,{say:["A piano without a lid. You can see all of it thinking.","There's a pencil on the strings, and a spoon, and a note on the note: STICKS."]});H.post(p,'tune');const b=H.put('bench',{w:.8});H.put({w:1.4,d:.12,h:.8,o:{y:1.05},solid:false,wall:'any',draw(T){T.box(0,1.4,0,.8,0,.015,0x8a6a4a,{f:'flrtu'});for(let i=0;i<5;i++){const x=.14+i*.18,l=.22+i*.05;T.bar([x-.03,.7,.04],[x-.03,.7-l,.04],.008,ST);T.bar([x+.03,.7,.04],[x+.03,.7-l,.04],.008,ST);T.bar([x-.03,.7-l,.04],[x+.03,.7-l,.04],.008,ST);T.bar([x,.7-l,.04],[x,.62-l,.04],.01,ST)}for(let i=0;i<3;i++){T.bar([1.05+i*.12,.7,.04],[1.05+i*.12,.3,.04],.011,0x9a5a3a);T.box(1.01+i*.12,1.09+i*.12,.68,.73,.02,.06,0x3a3a40,{f:'flrtu'})}}},{say:"Forks, by size, and three wrenches. The big fork's an A. All the dogs on the street know it."});H.put(mapW,{w:1.4,h:.9,n:5,pins:Array.from({length:12},()=>[H.rr(.1,.9),H.rr(.1,.9),0x5a4a6a]),say:["A map, with a pin for every piano there is in four counties. Eighty eight pins, he'll tell you, and he'll wait for you to laugh.","There are twelve."]});const c=H.put('armchair',{c:0x5a4a6a});H.post(c,'listen','seat');H.put('piano',{w:1.3,c:0x7a4f35});H.put(trunk,{w:.8});H.put('bookcase',{full:.6});H.put('clock');H.put('floor lamp');H.mid('rug')},
 home:home({beds:1,style:{wall:0xd0c8b0,floor:0x8a6040,trim:0xe6dcc6}},{}),
 folk:`Mr. Fenwick|8 11.5|tune listen|short glasses scarf=5a4a6a
hi: Say something. No, higher. Thank you, it's the B that's flat, not me.|Would you mind not standing on that board? It's a C.
again: You've brought your squeaky shoe.
tune: There's no right. There's a place where they stop fighting.
listen: It's a truck. It's a truck in F.
self: They dry out, down here. I bring them up half a tone and by spring they've gone back to what they think.|I go to the sea once a year for one piano. It's the only wet one I've got.
bye: Close it gently. Oh, that was nice. Do you hear that? That was a fourth.

Mr. Fenwick|17 22|listen tune|short glasses scarf=5a4a6a
hi: It's all right, I'm only having a rest. There's a rest in everything.
again: Listen to that. The whole street's cooling off. Tick, tick.
tune: I play it badly, to hear what it does with a mistake.
listen: He's started up, the big one, up the road. An honest B flat. You could hang a coat on it.
bye: Good night. Down is easier than up. Mind the last step, it's sharp.`});
const letters=(L,c,w)=>drawIt(w||1,.12,.5,T=>{let x=.0;const s=.075;for(const ch of L){const W1=T.textW(s,ch);T.box(x-.01,x+W1+.01,0,s*5+.02,.0,.03,mix(c,.6),{f:'flrt'});T.text(x,.01,.034,s,ch,T.pick([c,0xe0b050,0x3f6f7a,0xb0483a]));x+=W1+.09}});
place('The painter of signs',{style:{wall:0xe0dcc8,floor:0x9a8a70,lay:'boards',trim:0x7a5a40},
 main(H,r){lit(H,r,{p:.95});const w=fit(H,'workbench',[1.7,1.3,1],{front:.5});if(w){for(let i=0;i<6;i++)H.on(w,drawIt(.13,.13,.15,T=>{T.cyl(.065,.065,0,.13,.055,0xb0b4b0,{n:8,t:T.o.c});T.box(.03,.05,.02,.13,.115,.121,T.o.c,{f:'flr'})}),.08+i*.15,.4,{c:[0xb0483a,0xe0b050,0x3f6f7a,0xf0ead8,0x3f6a4a,0x22242a][i]});H.look(w,["Tins. The red's nearly gone. It's always the red.","There's a brush for every letter, he says, and then he does all of them with the one."]);H.post(w,'tins')}
  const e=H.put({w:1.5,d:.5,h:1.6,wall:'any',front:.6,draw(T){for(const x of[.2,1.24])T.bar([x+.03,0,.46],[x+.03,1.6,.12],.026,0x8a6a4a);T.box(.1,1.4,.6,.64,.24,.36,0x8a6a4a,{f:'flrtu'});T.box(.02,1.48,.64,1.34,.2,.23,0xf0ead8,{f:'flrbt'});T.text(.12,1.02,.232,.036,'MELONS',0x3f6a4a);T.text(.12,.76,.232,.036,'TIR',0xb0483a)}},{tries:40,say:["A sign, half done. MELONS, and under it, TIR. It's dry as far as the R.","Behind it, faintly, there's another sign, and behind that another. It's always the same board."]});H.post(e,'easel');
  H.put(letters('ABC',0xb0483a,1.4),{wall:'any',y:1.3});H.put(letters('S',0xb0483a,.5),{wall:'any',front:0});H.put(letters('&',0xe0b050,.5),{wall:'any',front:0});H.put(letters('OPEN',0x3f6f7a,1.8),{wall:'any',y:1.75});H.put({w:1.3,d:.3,h:1.1,wall:'any',front:.2,draw(T){const S=['NO','ROOM','EGGS','SOLD'];for(let i=0;i<4;i++){const z=.04+i*.06;T.box(.04+i*.06,1.05+i*.06,0,1-i*.13,z,z+.02,[0xf0ead8,0xe0b050,0x3f6f7a,0xb0483a][i],{f:'flrt'});T.text(.1+i*.06,.84-i*.13,z+.022,.02,S[i],0x3a3438)}}},{say:"A stack of them, against the wall. The ones that were never picked up. NO. ROOM. EGGS. SOLD. You could write a letter."});H.put('stool');H.put('shelf',{hold:'jars'});H.put(bucket);H.put('broom')},
 folk:`Tate Mobley|8 18|easel tins|long cap=f0ead8
hi: How many letters? It's by the letter. The E's I do at cost.|Don't lean. ... Well, it suits you.
again: You're drying nicely.
easel: You put the space in first. Any fool can do the letters.|He wanted TIRES and MELONS on the one board. I said, that's a hungry man with a flat.
tins: That blue's the sky off a dance hall. I've done two mailboxes with it and a dog house.
self: I did a whole wall once, by a canal. Forty feet of lemonade. I got the shadow wrong on the glass, and nobody ever said, and I still wake up.|I did about half of this street. The straight half.
bye: Wet paint. I say it to everybody, it's more or less goodbye.`});
place('The Haskells, wheels still on',{home:home({beds:0,style:{wall:0xc9d4cc,floor:0xb89468,floor2:0x6a8a86,lay:'check',trim:0xe6e6de,curtain:0xd98b3a}},{
  r0(H,r){const[u0,u1,v0,v1]=r.bb,a=beds(H,1,{quilt:0xd98b3a,w:.8,d:1.75,near:[u0+.4,v1-.4]})[0],b=beds(H,1,{quilt:0x3f6f7a,w:.8,d:1.75,near:[u1-.4,v1-.4]})[0];if(a){H.post(a,'hisend','seat');H.look(a,["His end. It faces the way they were going.","There's a road map on the wall where a window would be, and he's got it open at this page."])}if(b){H.post(b,'herend','seat');H.look(b,["Her end. It faces the way they came.","A geranium on the sill, tied down with string."])}H.post(H.put('stove',{w:.5,d:.48,front:.4}),'stove');H.put('sink',{w:.55,d:.46,front:.35});const t=H.put({w:.75,d:.5,h:.72,wall:'win',front:.3,draw(T){T.box(0,.75,.68,.72,0,.5,0xe6e0d0,{f:'flrtu'});T.bar([.38,.68,.45],[.38,0,.1],.02,ST)}},{});if(t)H.on(t,'cup');H.put('shelf',{hold:'jars',w:.7});H.put('calendar');return 1}}),
 folk:`Earl Haskell|7 21|hisend stove|short cap=d98b3a
hi: We're only stopped. We're not stopped here, we're just stopped.
again: Wheels are up. I pumped them this morning.
hisend: I read the next page every night. There's a bridge. There's a town called Early.
stove: Coffee takes longer when you're not moving. I can't account for it.
self: It was a noise. I said, we'll let it cool. That was nine years in June.
bye: If we're gone, we're gone. If we're not, come by.

Vesta Haskell|7 21|herend|tail scarf=3f6f7a
hi: Wipe your feet, and don't bounce.
again: I felt you get on.
herend: He pumps the tires and I water the geranium. One of us is going to win.
self: I planted beans round the back wheel. I didn't mention it. They're up to the window.
bye: Step down easy. The whole house curtsies.`});
place('Beekeeper, last house on the south road',{style:{wall:0xe0c88a,floor:0xa07a4c,lay:'boards',trim:0x7a5a34,curtain:0xf0e0b0},
 main(H,r){lit(H,r,{sc:0xe0a030,c:0xffd080});const J=fit(H,'rack',[1.2,.9],{wall:'any',front:.4,rows:6,h:1.9,fill:jars([0xe0a030,0xd98b20,0xf0c050,0xb06a20],0xf0ead8),say:["Honey. The dark's from the thistle and the pale one's from Miss Prewitt's roses.","One jar's nearly black. The label says: 1934. Don't."]});const f=H.put({w:1.3,d:.5,h:1.5,wall:'any',front:.4,draw(T){for(let j=0;j<4;j++){T.box(.02,.62,j*.3+.02,j*.3+.3,0,.48,[0xf0ead8,0xd9e0d0,0xf0e0b0,0xc9d8dc][j],{f:'flrt'});T.box(.22,.42,j*.3+.18,j*.3+.22,.48,.5,0x8a6a4a,{f:'f'})}for(let i=0;i<6;i++){T.box(.72,1.26,.04+i*.0,.36,.05+i*.07,.08+i*.07,0xc9a060,{f:'flrt'});T.box(.76,1.22,.08,.32,.081+i*.07,.083+i*.07,0xe0a030,{f:'f'})}T.box(.68,1.3,0,.03,0,.5,0x8a6a4a,{f:'flrt'})}},{say:["Frames, and boxes for the frames. He's numbered them, and then the bees have moved.","If you put your hand flat on the top box it's warm, and it hums, and you take your hand off."]});H.post(f,'frames');const x=H.put({w:.66,d:.66,h:1.15,wall:'any',front:.4,draw(T){T.cyl(.33,.33,.25,1.0,.3,0xc4c8c4,{n:12,t:0xe0a030});for(let i=0;i<3;i++){const a=i*2.09;T.bar([.33+Math.cos(a)*.26,.25,.33+Math.sin(a)*.26],[.33+Math.cos(a)*.3,0,.33+Math.sin(a)*.3],.03,0x8a8e90)}T.box(.06,.6,1.02,1.06,.3,.36,0x5a5e60,{f:'flrbtu'});T.bar([.55,1.05,.33],[.55,1.2,.33],.012,0x5a5e60);T.box(.29,.37,.32,.38,.62,.7,0x8a8e90,{f:'flrbtu'})}},{say:"A drum with a crank. You put the frames in and go round and round, and it rains honey against the sides."});H.post(x,'crank');H.post(H.put('stove'),'cook');H.put('sink',{w:.8});beds(H,1,{quilt:0xe0a030,w:.82});H.put({w:.4,d:.2,h:1.3,o:{y:.7},solid:false,wall:'any',draw(T){T.box(.06,.34,.0,.9,.03,.12,0xf0ead8,{f:'flru'});T.box(0,.4,.5,.88,.04,.1,0xe6e0d0,{f:'flrt'});T.cyl(.2,.12,1.0,1.02,.2,0xd9c48a,{n:9,under:1});T.cyl(.2,.12,1.02,1.14,.1,0xd9c48a,{n:8});T.cyl(.2,.12,.86,1.0,.14,0x5a5a58,{n:8,cap:0})}},{say:"The white suit, with nobody in it. From the road at dusk it looks like company."});const t=setT(H,'table',{w:.8,d:.6,gap:.3},[0]);if(t){H.on(t,'jar',.3,.5,{c:0xe0a030});H.on(t,'plate',.7,.5);H.post(t.ch[0],'eat1','seat')}},
 folk:`Lazlo|7 21.5|frames crank cook eat1|beard glasses apron=f0ead8
hi: Walk slowly. No, slower than that. Think of something boring.|You came all the way down the south road? For honey or by mistake?
again: They've stopped looking at you. You see? You're furniture.
frames: They're cross today. It's the wind. I'm cross in the wind, and I've only got two legs.
crank: You stop when your arm says so and then you go ten more.
cook: Toast. It's only something to hold the honey.
eat1: Today's got sage in it. Yesterday's got sage and a bit of somebody's peach tree.
self: They tell me who's got what in flower for six miles. I know about gardens I've never seen.|There's no one after me on this road. If anybody goes by, I put the kettle on for when they come back.
bye: It's straight on, and then it's back again.`});
/* ================= the fair: 899 to 903 ================= */
// ten narrow stalls in a row, numbered from o.n
const pens={w:4.3,d:.95,h:1.1,front:.5,wall:'any',draw(T){const{w,d}=T,k=T.o.k||10,a=w/k,c=0xf0ead8;for(let i=0;i<=k;i++)T.box(Math.min(i*a,w-.03),Math.min(i*a,w-.03)+.03,0,i%k===0?1.1:.95,0,d,c,{f:'flrt'});T.box(0,w,0,1.1,0,.015,mix(c,.9),{f:'f'});for(let i=0;i<k;i++){for(const y of[.2,.5,.78])T.box(i*a+.03,(i+1)*a,y,y+.05,d-.03,d-.01,0xb0483a,{f:'fbt'});const s=String((T.o.n||1)+i);T.box(i*a+a/2-.09,i*a+a/2+.11,.96,1.07,d-.03,d-.015,0x3a3438,{f:'flrbt'});T.text(i*a+a/2+.01-T.textW(.012,s)/2,.985,d-.013,.012,s,0xf0ead8)}}};
place('The show barn',{style:{wall:0xe0dac8,floor:0xb09a78,lay:'plain',trim:0xb0483a,ceil:0x9a8468,paper:'boards'},
 main(H,r){lit(H,r,{k:'bulb',p:.8});let n=1,f=null;const at4=[4.2,3.4,2.6,1.8,1.3];while(n<=40){let q=null,k=Math.min(10,41-n);for(const w of at4){const m=Math.min(k,Math.round(w/.42));q=H.put(pens,{w:m*.42,d:.9,n,k:m,tries:40,front:.35});if(q){k=m;break}}if(!q)for(const w of[4.2,2.52,1.68]){const m=Math.min(41-n,Math.round(w/.42));q=H.mid(pens,{w:m*.42,d:.9,n,k:m,gap:.45});if(q){k=m;break}}if(!q)break;if(!f){f=q;H.post(q,'pens')}n+=k}H.look(f,["Forty stalls, swept. The broom marks go all one way, like a combed boy.","On the rail of number 12, in a small neat hand: \"Gerald, first, 1948. Gerald, second, 1949.\" There isn't a 1950."]);H.put({w:2,d:.02,h:.45,o:{y:2.7},solid:false,wall:'any',draw(T){for(let i=0;i<10;i++)T.face([[i*.2,.45,.01],[i*.2+.19,.45,.01],[i*.2+.095,.05,.01]],[0,0,1],[0xb0483a,0xf0ead8,0x3f6f7a][i%3])}});const b=H.put('broom');H.post(b,'broom');H.put('bench',{w:1.4});H.mid(cat,{gap:0,c:0x2f2c2c})},
 side(H,r){H.light({k:'bulb'});const t=H.put('desk',{w:1.1});if(t){H.on(t,drawIt(.5,.36,.24,T=>{T.box(0,.5,0,.18,0,.36,0xb89868,{f:'flrb',t:0x8a6a4a});for(let i=0;i<14;i++){const c=[0x3f5a9a,0xb0302a,0xf0ead8,0xe0b050][i%4],x=.06+T.R()*.38,z=.05+T.R()*.26;T.cyl(x,z,.17+T.R()*.05,.215+T.R()*.04,.045,c,{n:8});T.box(x-.012,x+.012,.16,.2,z+.04,z+.1,c,{f:'ft'})}}),.4,.5,{say:["Ribbons, in a box. Blue, red, white, and one long yellow one that says KINDEST BULL.","At the bottom there's a bag of spare FIRSTS. You never know."]});H.on(t,'papers',.85,.5);H.post(t,'ribbons')}H.put('chair');H.put(photos,{w:1.1,h:.6,y:1.3});H.put('shelf',{hold:'jars'});H.put('box');H.put('box')},
 store(H,r){H.light({k:'bulb',p:.6});H.put(bales,{ny:4,h:1.7});H.put(bales,{w:.95,nx:1,ny:3});H.put(bucket,{wall:'any'});H.put(bucket,{wall:'any'});H.put('sack',{fill:0xd0b060});H.put('broom')},
 folk:`Winnifred Cobb|9 12|broom pens ribbons|bun old scarf=b0483a
hi: You've put a foot on it. It's all right. It's only since six this morning.
again: That's two feet.
broom: It's three days a year. The other three hundred and sixty two there's me.
pens: Twenty two's always damp. We give it to ducks.
ribbons: I press them with a cool iron, under a cloth. Somebody's going to have that on their wall for sixty years.
self: I had a second, once, for a goose. She'd been robbed.
bye: Walk down the middle.`});
const chairs50={w:1.75,d:.62,h:1.5,front:.4,wall:'any',draw(T){const n=25,{w}=T;for(const x of[0,w-.05])for(const z of[0,.55])T.box(x,x+.05,0,1.5,z,z+.05,0x8a9094,{f:'flrbt'});for(const y of[.04,.78])T.box(.05,w-.05,y-.03,y,.05,.58,0x5a5e60,{f:'ft'});for(let j=0;j<2;j++)for(let i=0;i<n;i++){const x=.07+i*(w-.16)/n;T.box(x,x+.028,.04+j*.74,.7+j*.74+(i%5===2?.03:0),.08,.54,mix(0xb08657,i%2?1:.9),{f:'fbtr'})}}};
place('Tents and trestles',{style:{wall:0xb4b8b0,floor:0x8f8a80,lay:'plain',trim:0x6a7070},
 main(H,r){lit(H,r,{k:'tube',p:.85},4.4);H.put({w:1.8,d:.5,h:1.2,wall:'any',front:.3,draw(T){for(let i=0;i<9;i++){T.box(.02,1.78,.02+i*.12,.06+i*.12,.03,.47,mix(0x9a7a56,i%2?1:.92),{f:'flrt'})}}},{say:"Trestles. The tops are on the other side. They only meet once a year."});const w=H.put({w:.9,d:.6,h:.7,wall:'any',front:.3,draw(T){T.box(0,.9,0,.4,0,.6,0x9a7048,{f:'flrt',t:0x3a3028});for(let i=0;i<14;i++)T.bar([.1+T.R()*.7,.36,.1+T.R()*.4],[.1+T.R()*.7,.5+T.R()*.12,.1+T.R()*.4],.014,0x8a8e90)}},{say:"Pegs, in a box marked PEGS (BENT)."});H.post(w,'pegs');let n=0,f=null;for(let i=0;i<8;i++){const q=H.put(chairs50,{tries:40})||H.mid(chairs50,{gap:.4});if(q){n++;if(!f){f=q;H.post(q,'chairs')}}}H.look(f,[`${n*50===400?'Four hundred':'Three hundred and '+(n===7?'fifty':'some')} folding chairs, fifty to a rack${n<8?', and the rest are at a wedding':''}.`,"They've all been sat in on the same three days. One's got gum on it from before the war.","Somebody has written on the end one: this one's all right."]);
  for(let i=0;i<3;i++){const q=H.mid({w:1.8,d:.6,h:.55,draw(T){const c=[0xe6dcc6,0xd9cdb4,0xb0584a][i];T.bar([.05,.28,.3],[1.75,.28,.3],.26,c);T.box(.055,1.745,.03,.53,.05,.55,mix(c,.9),{f:'lr'});for(const x of[.3,.9,1.5])T.bar([x-.01,.28,.3],[x+.02,.28,.3],.275,0x8a6a4a)}},{gap:.35,center:1,say:i?undefined:"Tents, rolled, and they still smell of September. There's a moth in there somewhere, having the time of its life."})}H.put('stool')},
 folk:`Coy Hodge|9 16|chairs pegs|beard cap=6a7070
hi: Need a chair? That's a joke. I say it every time.|Don't pull the end one. That holds up the others.
again: Take a seat. Hah.
chairs: I count them in and I count them out. Three ninety nine. Every year. And every year in October there's one on the porch.
pegs: You straighten one, and it's shorter. You do that long enough, you've got a nail.
self: I've put up the whole fair two hundred times and I never saw it with people in it. I'm asleep by then.
bye: Mind the rope. There's always a rope.`});
place('The carousel, under its cloth',{style:{wall:0x5a5a64,floor:0x7a6248,lay:'boards',trim:0x8a3f34,ceil:0x4a4a54},
 main(H,r){const[u0,u1,v0,v1]=r.bb,D=Math.max(3.4,Math.min(u1-u0,v1-v0)-1.7);H.light({k:'bulb',p:.32,c:0xffc080,at:inn(r,.12,.12)});H.light({k:'bulb',p:.26,c:0xffc080,at:inn(r,.88,.88)});
  const q=H.mid({w:D,d:D,h:2.7,solid:(w)=>[[w*.08,w*.92,w*.3,w*.7,0,2.2],[w*.3,w*.7,w*.08,w*.92,0,2.2],[w*.17,w*.83,w*.17,w*.83,0,2.2]],draw(T){const c=D/2,R0=D/2;T.cyl(c,c,.0,.24,R0,0x8a5a3a,{n:18,t:0x7a5238});T.cyl(c,c,.24,2.6,R0*.17,0xb0483a,{n:10,cap:0});for(let i=0;i<10;i++){const a=i*.628;T.box(c-.05+Math.cos(a)*R0*.175,c+.05+Math.cos(a)*R0*.175,.9,1.5,c-.05+Math.sin(a)*R0*.175,c+.05+Math.sin(a)*R0*.175,0xc8a64f,{f:'flrb'})}T.cyl(c,c,2.45,2.72,R0*.98,0xd9cdb4,{n:18,r2:R0*.3,cap:0,under:1});const N=[13,10,7],col=[0xf0ead8,0x9a6a4a,0x4a4040,0xb8b0a4,0xd9b88a];let k=0;for(let j=0;j<3;j++)for(let i=0;i<N[j];i++,k++){const a=i/N[j]*TAU+j*.3,rr=R0*[.86,.62,.38][j],x=c+Math.cos(a)*rr,z=c+Math.sin(a)*rr,s=Math.min(1,D/6.4)*[1,.92,.8][j],y=.5+((k*7)%5)*.1,h=col[k%5],S1=[0xb0483a,0x3f6f7a,0xe0b050,0x6a4a7a][k%4];T.bar([x,.24,z],[x,2.5,z],.014,0xc8a64f);T.turn(x,z,a+1.571,()=>{T.box(x-.3*s,x+.26*s,y+.18*s,y+.44*s,z-.1*s,z+.1*s,h,{f:'flrbtu'});T.bar([x+.22*s,y+.36*s,z],[x+.42*s,y+.72*s,z],.07*s,h);T.box(x+.36*s,x+.62*s,y+.62*s,y+.76*s,z-.06*s,z+.06*s,h,{f:'flrbtu'});T.bar([x+.16*s,y+.5*s,z],[x+.36*s,y+.8*s,z],.03*s,mix(h,.5));T.box(x-.14*s,x+.12*s,y+.4*s,y+.49*s,z-.115*s,z+.115*s,S1,{f:'flrbt'});T.bar([x-.28*s,y+.4*s,z],[x-.46*s,y+.1*s,z],.03*s,mix(h,.5));for(const[p,e]of[[-.24,-.12],[.2,.14]])T.bar([x+p*s,y+.2*s,z],[x+(p+e)*s,y-.1*s,z],.032*s,h)})}}},{gap:.35,center:1,at:inn(r,.5,.5),say:["Thirty horses in the dark. Your eyes come up slowly, and there's one more, and one more.","They've all stopped with their feet off the ground.","There's a pale one with her ears back who's got a hair ribbon tied to the pole. It's faded to the color of tea."]});H.post(q,'wind');H.put({w:.6,d:.5,h:1.1,wall:'any',draw(T){T.box(0,.6,0,.7,0,.5,0x4a4a50);T.cyl(.3,.52,.4,.42,.001,0x4a4a50,{n:3,cap:0});ring(T,.3,.45,.54,.18,.02,ST,10);T.bar([.3,.63,.54],[.3,.63,.72],.018,0xb08657)}},{say:"The crank. Two hundred turns, spring and fall. There's a tally on the wall in fives."});H.put('box');H.put('stool')},
 folk:[]});
place('The fairground',{style:{wall:0xc9b48a,floor:0xc4ac7a,lay:'plain',trim:0xb0483a},
 main(H,r){lit(H,r,{k:'bulb',p:.7});const booth=(i)=>H.put({w:1.9,d:.95,h:2.4,wall:'any',front:.4,draw(T){const c=[0xb0483a,0x3f6f7a,0xe0b050,0x6a7f4a][i];T.box(0,1.9,0,.95,.75,.92,0xe6dcc6,{f:'flrbt',t:0x9a7a56});for(const x of[0,1.82])T.box(x,x+.08,0,2.2,.8,.9,0x8a6a4a,{f:'flrb'});for(let k=0;k<7;k++){const a=k*1.9/7;T.face([[a,2.1,.98],[a+1.9/7,2.1,.98],[a+1.9/7,2.4,.1],[a,2.4,.1]],[0,.9,.3],k%2?0xf0ead8:c);T.face([[a,2.1,.98],[a+1.9/7,2.1,.98],[a+.95/7,1.92,.985]],[0,0,1],k%2?0xf0ead8:c)}T.box(.1,1.8,.3,.6,.92,.93,c,{f:'f'});T.text(.95-T.textW(.022,['RINGS','DUCKS','WEIGHT','TOFFEE'][i])/2,.39,.932,.022,['RINGS','DUCKS','WEIGHT','TOFFEE'][i],0xf6efda)}},{tries:40,say:[["RINGS. The hooks are still up. One ring's still on, on the hardest one."],["DUCKS. A dry tin river, and a hole where the ducks go round again."],["GUESS YOUR WEIGHT. There's a chair on a chain. Under the counter, in pencil: always say ten less."],["TOFFEE. It hasn't been open since September, and there's a line of ants."]][i]});for(let i=0;i<4;i++)booth(i);
  const R=Math.min(4,Math.max(2.4,Math.min(r.bb[1]-r.bb[0],r.bb[3]-r.bb[2])*.42));H.mid({w:R,d:R,h:.95,draw(T){const c=R/2;flat(T,c,.01,c,c*.93,c*.93,0xb89a64,14);for(let i=0;i<12;i++){const a=i*TAU/12,b=a+TAU/12,P=(t,y)=>[c+Math.cos(t)*c*.95,y,c+Math.sin(t)*c*.95];T.bar(P(a,0),P(a,.95),.04,0xf0ead8);if(i!==2)for(const y of[.45,.85])T.bar(P(a,y),P(b,y),.025,0xf0ead8)}}},{gap:.4,center:1,say:["The ring. It's a circle with a gap in it, and the grass inside is another color.","Round the edge there's a path worn by horses and, inside that, a path worn by children being horses."]});H.put({w:2.2,d:1.1,h:1,wall:'any',front:.3,draw(T){for(let i=0;i<3;i++)T.box(0,2.2,0,.3+i*.32,.75-i*.36,1.1-i*.36,mix(0xb08657,1-i*.05),{f:'flrt'})}},{say:"The stand. Somebody's left a glove on the third row, and it's been moved to the front, to be found."})},folk:[]});
const gear=(R,c)=>drawIt(R*2.2,.16,R*2.2,T=>{const x=R*1.1;disc(T,x,x,.1,R,c,14);for(let i=0;i<14;i++){const a=i*TAU/14;{T.bar([x+Math.cos(a)*R*.96,x+Math.sin(a)*R*.96,.05],[x+Math.cos(a)*R*1.08,x+Math.sin(a)*R*1.08,.05],.035*R/.3,c)}}disc(T,x,x,.103,R*.62,mix(c,.7),12);disc(T,x,x,.106,R*.24,mix(c,1.3),9)},{solid:true,front:0,wall:'any'});
place('Windmills, second hand',{style:{wall:0xa89c88,floor:0x8a7e6a,lay:'plain',trim:0x6a5a48},
 main(H,r){H.light({k:'bulb'});const t=H.put({w:1.5,d:.6,h:.5,wall:'any',front:.4,draw(T){T.box(0,1.5,.08,.5,0,.6,0x5a5e60,{f:'flrb'});T.box(.04,1.46,.42,.425,.04,.56,0x3a3018,{f:'t'});for(const[a,b,e,f]of[[0,1.5,0,.04],[0,1.5,.56,.6],[0,.04,.04,.56],[1.46,1.5,.04,.56]])T.box(a,b,.42,.5,e,f,0x6a6e70,{f:'flrbt'});for(let i=0;i<4;i++)T.cyl(.25+i*.33,.3,.4,.46+i%2*.04,.12+(i%3)*.02,0x7a7468,{n:10,t:0x8a8478})}},{say:["Gears, in oil. They've been in there since spring, and they come out like new, he says, or they come out.","You can see the ceiling in it, and yourself, and you're brown."]});H.post(t,'oil');const d=H.put('table',{w:.8,d:.55});if(d){H.on(d,drawIt(.4,.3,.05,T=>{T.box(0,.4,0,.04,0,.3,0x3a4a44);T.box(.02,.38,.04,.044,.02,.28,0xf0e8cc,{f:'t'});for(let i=0;i<8;i++)T.box(.05,.3,.044,.0455,.04+i*.028,.047+i*.028,0x6a6a60,{f:'t'})}),.5,.5,{say:["The ledger. Bought: 1 ten foot, dead. Sold: 1 ten foot, alive.","There's a column on the right for how the widow was."]});const s=H.by(d,'stool',0,.5);H.post(s,'ledger','seat')}for(const R of[.36,.28,.2,.3])H.put(gear(R,H.pick([0x7a6a5a,0x8a8e90,0x9a5a3a])));H.put({w:1.4,d:.5,h:1.45,wall:'any',front:.1,draw(T){vane(T,.7,.72,.2,.68,14,0xa8a49a,0x9a5a3a)}},{say:"A wheel, resting on its edge. Three blades are from another one."});H.put({w:1.2,d:.3,h:1.6,wall:'any',front:.1,draw(T){for(let i=0;i<4;i++)T.box(.05+i*.27,.28+i*.27,0,1.3-i*.12,.05+i*.02,.07+i*.02,[0xb8b4a8,0xa8a49a,0xc9c4b4,0x9a5a3a][i],{f:'flrt'})}});H.put('barrel',{fill:0x3a3018});H.put('crate');H.put(dog,{wall:'any',c:0x7a7468})},
 folk:`Rafe Tuttle|8 17|ledger oil|beard cap=6a5a48
hi: You selling a dead one or looking for a live one?|Watch your sleeve. That's thirty years of oil, that is.
again: Still dead? They can surprise you.
ledger: "One windmill, Boggs, stopped." I went out there. It was a nest. I took it down as "one nest".
oil: You put it in and forget it. That's most of the business.
self: They buy a new one up the road and I get the old one. Then it's the new one's turn. I'm patient.
bye: If you see one that's not turning, that's my card on the gate.`});
/* ================= the tall thing and the yards: 904 to 909 ================= */
place('The grain elevator',{style:{wall:0xa8957a,floor:0x9a8a70,lay:'boards',trim:0x7a6450,ceil:0x6a5a48,paper:'boards'},
 main(H,r){const T1=r.h;lit(H,r,{k:'bulb',y:3.2,r:7,p:.9,c:0xffe0b0},3.6);H.light({k:'bulb',y:T1-1.2,p:.5,c:0xffe8c8});
  const b=H.put({w:1.3,d:.95,h:Math.min(8.8,T1-.1),wall:'any',front:.5,solid:[[0,1.3,0,.95,0,2.2]],draw(T){const h=T.h,c=0x8a6a4a;for(const x of[0,1.2])for(const z of[0,.85])T.box(x,x+.1,0,h,z,z+.1,c,{f:'flrb'});for(let y=2.2;y<h;y+=2.2)for(const z of[0,.85])T.box(.1,1.2,y,y+.1,z,z+.08,c,{f:'fbtu'});for(const x of[.38,.86]){T.box(x-.12,x+.12,.35,h-.45,.44,.47,0x3a3430,{f:'fblr'});for(let y=.6+(x>.5?.2:0),i=0;y<h-.7;y+=.42,i++){const s=x>.5?1:-1;T.box(x-.11,x+.11,y,y+.15,s>0?.47:.28,s>0?.63:.44,0xb0b4b0,{f:'flrbu',t:s>0?0xd9b050:0x7a7e80})}}T.cyl(.62,.455,.1,.12,.001,c,{n:3,cap:0});for(const y of[.35,h-.45]){for(let i=0;i<10;i++){const a=i*.628,e=a+.628;T.face([[.62+Math.cos(a)*.36,y+Math.sin(a)*.3,.36],[.62+Math.cos(e)*.36,y+Math.sin(e)*.3,.36],[.62+Math.cos(e)*.36,y+Math.sin(e)*.3,.55],[.62+Math.cos(a)*.36,y+Math.sin(a)*.3,.55]],[Math.cos((a+e)/2),Math.sin((a+e)/2),0],0x5a5450)}}}},{tries:60,say:["A belt with cups on it. It goes all the way up into the dark, full, and all the way down again, empty.","You lean back to see the top, and it leans back too."]});H.post(b,'belt');
  const p=H.mid({w:2.2,d:1.6,h:.06,solid:false,draw(T){T.box(0,2.2,.0,.03,0,1.6,0x6a5a48,{f:'t'});T.box(.12,2.08,.0305,.032,.12,1.48,0x1a1614,{f:'t'});for(let i=0;i<14;i++)T.box(.14+i*.14,.18+i*.14,.034,.055,.1,1.5,0x7a7e80,{f:'flrt'});for(const z of[.1,.78,1.46])T.box(.1,2.1,.034,.06,z,z+.05,0x8a8e90,{f:'fbt'});for(let i=0;i<14;i++)T.box(.2+T.R()*1.8,.24+T.R()*1.8,.056,.062,.2+T.R()*1.2,.23+T.R()*1.2,0xd9b050,{f:'t'})}},{gap:0,at:inn(r,.5,.35),say:["A pit under a grating. The trucks stand on it, and tip, and everything a man did since spring goes down between the bars.","It's a long way before you hear anything."]});if(p)H.post(inn(r,.5,.62),'pit','front',{f:inn(r,.5,.3)});
  const s=H.put('board',{lines:['HARLAN 11400','BOGGS 9820','MOODY 10050','BOGGS 9820','RAIN 0'],w:1.6,h:1.15,left:1,y:1.2,say:["The scale room was up a floor. Now it's a corner with a beam and chalk on the wall. Eleven years, one line to a load.","Boggs is down twice. He went round again to be sure."]});H.post(s,'chalk');const k=H.put(beam)||0;if(k)H.on(k,'papers',.4,.6,{y:.15});H.put({w:.55,d:.4,h:Math.min(8.6,T1-.2),wall:'any',front:.3,solid:[[0,.55,0,.3,0,2.2]],draw(T){const h=T.h;for(const x of[.04,.47])T.box(x,x+.04,0,h,.16,.2,0x8a8e90,{f:'flrb'});for(let y=.3;y<h-.1;y+=.32)T.box(.08,.47,y,y+.03,.165,.195,0x8a8e90,{f:'fbtu'})}},{tries:50,say:["A ladder, and then nothing but pigeons.","You can hear them walking about up there, like people who've lost something."]});H.put(shovels,{});H.put('sack',{fill:0xd9b050});H.put('sack',{fill:0xd9b050});H.put('stool');H.put('coats',{w:.6});H.mid(drift,{w:1.5,d:.9,gap:0});H.mid(drift,{w:1,d:.7,gap:0});H.put(cat,{wall:'any',c:0x8a8480,front:0})},
 folk:`Gerald Orne|6 18|pit belt chalk|short cap=d9b050
hi: Hold your breath a second, it's only dust. ... There. That's bread, that was.|Stand off the bars. Everybody stands on the bars.
again: You've got wheat in your hair. It's not a complaint.
pit: Listen. ... There it goes. That's his whole year.|I dropped my watch down there in the spring. Somebody's had a very punctual loaf.
belt: Two hundred and ten cups. One's got a hole, and it's always coming round.
chalk: I put the loads up, and they come in and stand and look at the other fellow's.
self: From on top you can see where everybody lives. It looks like you could sweep it up.
bye: Beat your hat on the post outside. We've all got a dent in that post.

Nettles|10 15|belt|long
hi: I grease. That's what I do. I go up, and I grease, and I come down.
again: Going up.
belt: Pigeons know me. There's one that brings me string.
bye: Don't shout up. It comes down.`});
const shovels={w:.9,d:.2,h:1.5,wall:'any',solid:false,draw(T){for(let i=0;i<3;i++){const x=.15+i*.3;T.bar([x,.4,.14],[x+.02,1.45,.03],.017,0xb08657);T.box(x-.12,x+.12,0,.38,.1,.15,[0xa8aca8,0xc09a68,0x8a8e90][i],{f:'flrt'})}}};
const drift={w:1.4,d:.9,h:.12,solid:false,draw(T){const c=T.o.c||0xd9b860;T.cyl(T.w/2,T.d/2,.0,.1,Math.min(T.w,T.d)*.48,c,{n:9,r2:.08,t:mix(c,1.08)});T.cyl(T.w*.72,T.d*.4,.0,.06,.24,mix(c,.96),{n:8,r2:.05})}};
const MILLC=0xcfc0a0;
place('The feed mill',{style:{wall:MILLC,floor:0xc4b492,lay:'plain',trim:0xb8a888,ceil:0xc0b090},
 main(H,r){const T1=r.h;lit(H,r,{k:'bulb',y:3.1,r:6.5,p:.9,c:0xffeccc},3.8);const g=k=>mix(MILLC,k);
  const m=H.put({w:1.9,d:1.1,h:1.5,wall:'any',front:.6,draw(T){T.box(0,1.9,0,.3,.05,1.05,g(.78));T.box(.15,1.05,.3,1.1,.1,1,g(.86),{f:'flrbt'});for(let i=0;i<8;i++){const a=i*.785,b=a+.785,P=(t,z)=>[.6+Math.cos(t)*.42,.85+Math.sin(t)*.42,z];T.face([P(a,.08),P(b,.08),P(b,1.03),P(a,1.03)],[Math.cos((a+b)/2),Math.sin((a+b)/2),0],g(.9))}disc(T,.6,.85,1.034,.42,g(.98),12);disc(T,.6,.85,1.037,.14,g(.7),9);T.bar([.6,.85,1.04],[1.5,.6,1.04],.03,g(.6));T.box(1.25,1.8,.3,.85,.2,.9,g(.82),{f:'flrbt'});ring(T,1.5,.6,.94,.2,.025,g(.6),10);T.cyl(.6,.55,1.25,1.5,.12,g(.8),{n:7,r2:.3,cap:0})}},{tries:50,say:["A hammer mill. There are thirty two hammers in it, and he says when it's going you can think of only one thing, and it's whether to stop it.","Everything in here's the same color. The mill, the walls, the moths, him."]});H.post(m,'mill');
  const c=H.put({w:1,d:1,h:Math.min(T1-.1,6.8),wall:'any',front:.5,corner:1,solid:[[.1,.9,0,.9,0,1.5]],draw(T){const h=T.h;T.box(.2,.8,h*.42,h,.0,.55,g(.88),{f:'flrb'});T.cyl(.5,.35,h*.42-1.0,h*.42,.1,g(.8),{n:4,r2:.42,ph:.785,cap:0});T.cyl(.5,.35,1.45,h*.42-1,.1,g(.76),{n:6,cap:0});T.cyl(.5,.45,.0,1.2,.27,g(.96),{n:8,r2:.24});T.box(.36,.64,1.2,1.48,.24,.5,g(1.04),{f:'flrb'})}},{tries:50,say:"The chute, with a sack hung on the end of it like somebody waiting for a bus."});H.post(c,'chute');for(let i=0;i<3;i++)H.put(sacks,{w:[1.45,1.45,.75][i],h:[1.9,1.1,.8][i],c:g(.98),wall:'any',tries:30});H.put(beam,{c:g(.8),wall:'any'});H.put({w:1.3,d:.06,h:.9,o:{y:1.2},solid:false,wall:'any',draw(T){T.box(0,1.3,0,.9,0,.02,g(.9),{f:'flrtu'});['OATS 1','CORN 2','BRAN 1','SHUT UP'].forEach((s,i)=>T.text(.1,.7-i*.2,.022,.018,s,g(.55)))}},{say:"The recipe, written with a finger in the dust. SHUT UP is for the machine."});H.put({...shovels,c:0});for(let i=0;i<3;i++)H.mid(drift,{c:g(1.04),gap:0});H.put({w:.4,d:.24,h:.24,solid:false,wall:'any',front:0,draw(T){T.thing(cat,.2,.12,0,{c:g(1.02)})}},{say:"A cat. Under the dust it's a black one, he thinks."})},
 up(H,r){H.light({k:'bulb',p:.8});for(let i=0;i<3;i++){const q=H.put({w:1.5,d:1,h:.8,wall:'any',front:.4,draw(T){const g=k=>mix(MILLC,k);T.box(0,1.5,0,.8,0,.05,g(.85),{f:'flrtb'});T.box(0,1.5,0,.8,.95,1,g(.92),{f:'flrtb'});for(const x of[0,1.45])T.box(x,x+.05,0,.8,.05,.95,g(.88),{f:'lrt'});T.box(.05,1.45,.5,.55,.05,.95,[0xd9c080,0xe0b860,0xc9b08a][T.o.i],{f:'t'});T.cyl(.75,.5,.55,.7,.4,[0xd9c080,0xe0b860,0xc9b08a][T.o.i],{n:10,r2:.05})}},{i,tries:30,say:i?undefined:["The bins, from above. Oats, corn, bran, each in a heap with a dimple in the middle where it's going down.","There's a rope over each, with a knot in it, for if you're ever the one who's going down."]});if(q&&!i&&!H.post(q,'bins'))H.post(inn(r,.8,.4),'bins','front',{f:inn(r,.2,.4)})||H.post(inn(r,.2,.4),'bins','front',{f:inn(r,.8,.4)})}H.put('stool')},
 side(H,r){H.light({k:'bulb'});const d=H.put('desk',{w:1.1,d:.5,front:.45});if(d){H.on(d,'papers',.3,.5);H.on(d,'cup',.75,.4,{say:"A cup, with a saucer on top of it, and another saucer on top of that."});H.post(d,'milldesk')}H.put('chair');H.put('coats',{w:.6});H.put('calendar')},
 folk:`Obed Strand|7 17|mill chute milldesk|short cap=cfc0a0
hi: WHAT? ... Oh. It's off. I was shouting at it.|You're very blue. You won't be long.
again: There. You've gone our color.
mill: You hear the one with the tick? That's number nineteen. He's thinking of leaving.
chute: Knock it twice and it comes. Knock it three times and it all comes.
milldesk: I blow on the page before I write on it.
self: My wife hangs me on the line with the shirts. She only knows it's me by the eyes.
bye: You'll be finding it in your ears till Sunday.

Pim|7 15|bins mill|wild
hi: I'm up the top. I poke it.
again: Still poking.
bins: Corn bridges. It looks like a floor, and it isn't one. That's why there's a stick.
mill: He says I'll get used to it. Used to what? You see, I didn't hear you.
bye: Go down backwards, like on a boat.`});
place('Seed, cleaned while you wait',{style:{wall:0xc4c0a8,floor:0xa89a80,lay:'plain',trim:0x6a7a5a},
 main(H,r){lit(H,r,{k:'tube',p:.95});const m=H.mid({w:2.3,d:1.2,h:2,draw(T){const g=0x6a7a5a;for(const x of[.1,2.1])for(const z of[.1,1])T.box(x,x+.1,0,1.3,z,z+.1,g,{f:'flrb'});for(let i=0;i<3;i++){const y=1.1-i*.26,c=[0xb8bcb0,0xa8aca0,0x989c90][i];T.face([[.15,y+.14,.08],[2.15,y-.02,.08],[2.15,y-.02,1.12],[.15,y+.14,1.12]],[.08,1,0],c);T.face([[.15,y+.04,1.12],[2.15,y-.12,1.12],[2.15,y+.02,1.12],[.15,y+.18,1.12]],[0,0,1],mix(g,1.15));T.face([[.15,y+.04,.08],[2.15,y-.12,.08],[2.15,y+.02,.08],[.15,y+.18,.08]],[0,0,-1],mix(g,1.15));for(let k=0;k<16;k++){const x=.3+T.R()*1.7,Y=y+.145-(x-.15)*.08;T.box(x,x+.05,Y,Y+.02,.15+T.R()*.85,.2+T.R()*.85,0xd9b050,{f:'t'})}}T.cyl(.55,.6,1.4,2,.2,g,{n:4,r2:.62,ph:.785,t:0xd0a848});ring(T,1.6,.4,1.2,.24,.025,0x3a3a40,11);T.bar([1.6,.4,1.2],[1.75,.85,1.13],.02,0x8a8e90);T.box(2.15,2.3,.28,.32,.2,1,0x9a9e98,{f:'flrtu'})}},{center:1,gap:.65,along:'u',say:["A machine that shakes. Seed goes in at the top with everything else, and comes out in three heaps: seed, not seed, and stones.","A nickel on the bottom tray. There's a jar for what comes out: nickels, a ring, somebody's tooth."]});H.post(m,'shaker');if(m){H.post(m,'trays','front',{a:.85})}H.put('bench',{w:1.5,say:"The bench for while you wait. It's been moved back twice, and the marks show how far it walked."});for(let i=0;i<3;i++)H.put('sack',{fill:[0xd9b050,0x8a5a34,0xd0c8a0][i]});H.put(sacks,{h:1.3,mark:0x6a7a5a});H.put(jarF,{wall:'any'});H.put('board',{lines:['CLEAN 5C','VERY CLEAN 7'],w:1,h:.5});H.mid(drift,{gap:0,c:0xb8a880});H.put('radio',{y:1.3,wall:'any'});H.put(shovels)},
 folk:`Abner Lunt|8 17|shaker trays|short glasses apron=6a7a5a
hi: Hold on to the r r rail. There. It stops in a minute.|Put it down there. The s sack, not the child.
again: You're still sh shaking. No, that's the floor.
shaker: It knows. It's only tin and a crank and it knows what's seed. I went to school nine years.
trays: Look at that. That's a wild oat. He had a third of his field in that, and he was singing to it.
self: Goes home with me. I pick up a spoon and it all goes on the floor. My daughter puts lids on things.
bye: Wait till it stops before you walk. They all go sideways.`});
const jarF={w:.5,d:.4,h:1.1,front:.2,draw(T){T.box(0,.5,0,.8,0,.4,0x8a6a4a,{t:0xa88a5c});T.cyl(.25,.2,.8,1.05,.12,0xd9e0d4,{n:9,t:0x8a8478});T.cyl(.25,.2,1.05,1.08,.1,0xb8bcb8,{n:8})}};
place('The livestock vet',{style:{wall:0xc9cdbc,dado:0x7a9088,dh:1.5,floor:0x9a9688,lay:'plain',trim:0x6a6a5a,ceil:0x9a9080},
 main(H,r){lit(H,r,{k:'tube',c:0xf4f0dc,p:.9},4.6);const s=H.mid({w:2.7,d:1.1,h:1.85,draw(T){const c=0x7a7e80;for(const x of[.0,.85,1.7,2.55])for(const z of[.0,.98])T.box(x,x+.12,0,1.75,z,z+.12,c,{f:'flrbt'});for(const z of[.03,1.01])for(const y of[.5,.9,1.3])T.box(.1,2.6,y,y+.07,z,z+.05,mix(c,1.15),{f:'fbtu'});T.box(.02,.1,.3,1.75,.12,.44,mix(c,1.2),{f:'flrbt'});T.box(.02,.1,.3,1.75,.66,.98,mix(c,1.2),{f:'flrbt'});T.bar([.06,1.5,1.1],[.06,2.1,1.35],.025,0xb0483a);T.box(.12,2.55,.004,.02,.12,.98,0x8a7a5a,{f:'t'})}},{center:1,gap:.7,along:'v',say:["A stock. A cow walks in, and the end closes, and she looks surprised every time.","Up on the top bar somebody's written, small: she's more frightened than you. Under it: are you sure."]});H.post(s,'stock');H.post(s,'headend','front',{a:.08});H.mid({w:1.6,d:.24,h:.01,solid:false,draw(T){T.box(0,1.6,.002,.006,0,.24,0x4a4e50,{f:'t'});for(let i=0;i<12;i++)T.box(.04+i*.13,.12+i*.13,.0065,.007,.03,.21,0x1e2022,{f:'t'})}},{gap:0,say:"A drain, the long kind. It's had everything in it, he says, and one wedding ring, and they got the ring back."});
  const g=H.put({w:1.1,d:.12,h:1.1,o:{y:.9},solid:false,wall:'any',draw(T){T.box(0,1.1,1.0,1.06,0,.03,0x8a6a4a,{f:'flrtu'});for(let i=0;i<4;i++){const x=.14+i*.27,c=[0xc98a5a,0xd9b08a,0xc98a5a,0x9ab0a0][i];T.box(x-.055,x+.055,.24,1.0,.03,.1,c,{f:'flru'});T.box(x-.06,x+.06,.1,.24,.03,.1,mix(c,.94),{f:'flru'});for(let k=0;k<4;k++)T.box(x-.058+k*.03,x-.036+k*.03,.0,.1,.04,.09,mix(c,.94),{f:'flru'})}}},{say:["Gloves, to the shoulder. Four, hung to dry, all waving.","The left ones wear out first."]});H.post(g,'gloves');for(let i=0;i<3;i++){const n=['HARLAN 6','MOODY','GOAT'][i],q=H.put(stall,{w:2.2,d:1.5,name:n,c:0x7a7e80,tries:40,beast:T=>i<2?T.thing(cow,1.1,.66,.02,{c:[0x8a4a34,0xe6dcc6][i]}):T.thing(goat,.9,.7,.02)});if(q&&!i)H.look(q,["Harlan 6. She's got a bandage on one ankle, and she's holding it like a handbag.","She came in lying down. That's hay she's chewing, and she isn't sorry."])}H.put('sink',{w:1.2});H.put(washtub);H.put(trough);H.put('rack',{w:1.2,rows:4,fill:jars([0x6a4a2a,0xd9d4c4,0x4a6a8a],0x3a3a40,1.5)});H.put(bales,{ny:3});H.put(bucket,{wall:'any'});H.put(bucket,{wall:'any'});H.put(poles,{n:4,reel:0,w:.9,cs:[0x8a8e90,0xb08657]});H.mid(straw);H.put('clock')},
 side(H,r){H.light({k:'bulb',p:.7});const b=beds(H,1,{quilt:0x7a9088,w:.74,head:.5})[0];H.post(b,'cot','seat');H.look(b,["The cot. There's a bell on a string over it that goes out through a hole in the wall, and on the other end of the string there's a cow.","A clean shirt on a hanger, for if anybody comes with a dog."]);H.put('desk');H.put('coats',{full:.8,w:.8});H.put(boots,{n:3});H.put('bookcase',{full:.6});H.put(fan,{y:1.2,wall:'any'})},
 folk:`Doctor Ennis Boyle|6 12|stock gloves headend|beard old apron=7a9088
hi: If you're squeamish, look at the front end.|Stand still. She thinks you're a gate.
again: She's taken to you. She's got your sleeve.
stock: Easy, mother. Easy. ... I'm talking to the owner.
gloves: Two hours, up to here. And then he puts his feet under him and stands up, all knees. I've done nine hundred, and I go and tell somebody every time.
headend: You breathe in her nose, slowly. Then she knows what you had for breakfast, and you're friends.
self: Doctor Amory does horses if they can walk to him. Anything that can't get up is mine.
bye: Don't shake my hand.

Doctor Ennis Boyle|13 16|cot|beard old
hi: I'm lying down in case I don't tonight.
again: Did the bell go? No?
cot: It's always three in the morning, and it's always at the end of the worst road.
bye: Pull it to. If the string moves, shout.

Mattie Cho|8 18|headend gloves|bun glasses
hi: You're not allergic, are you? To anything? To all of it?
again: That's not mine. That's from the goat.
headend: I write down what he says, only politer.
gloves: Inside out, rinse, right side out, rinse. I dream of them. They applaud.
bye: There's soap by the door. There's more soap by the other door.`});
const cow={w:1.9,d:.66,h:1.4,solid:true,draw(T){const c=T.o.c||0x8a4a34,k=mix(c,.78);for(const[x,e]of[[.3,.1],[.3,.44],[1.2,.1],[1.2,.44]]){T.box(x,x+.13,.06,.62,e,e+.12,k,{f:'flrb'});T.box(x-.01,x+.14,0,.07,e,e+.13,0x2f2a28,{f:'flrb'})}T.box(.2,1.42,.52,1.2,.04,.62,c,{f:'flrbtu',t:mix(c,1.08)});T.box(.55,.85,.4,.53,.2,.46,0xd9a898,{f:'flrbu'});T.box(1.36,1.62,.82,1.22,.17,.49,c,{f:'flrbtu'});T.box(1.58,1.9,.78,1.12,.2,.46,T.o.face??0xf0e6d4,{f:'flrbtu'});T.box(1.86,1.92,.78,.92,.23,.43,0xd9a898,{f:'flrtu'});for(const s of[-1,1]){T.bar([1.64,1.08,.33+s*.12],[1.6,1.1,.33+s*.29],.035,k);T.bar([1.66,1.12,.33+s*.1],[1.7,1.28,.33+s*.16],.02,0xe6dcc0)}T.bar([.2,1.12,.33],[.12,.5,.33],.025,k)}};
const goat={w:.95,d:.4,h:.85,solid:true,draw(T){const c=0xe6e0d0;for(const[x,e]of[[.14,.08],[.14,.26],[.56,.08],[.56,.26]])T.box(x,x+.06,0,.36,e,e+.06,mix(c,.75),{f:'flrb'});T.box(.1,.68,.32,.62,.06,.34,c,{f:'flrbtu'});T.bar([.64,.55,.2],[.78,.76,.2],.065,c);T.box(.72,.95,.68,.82,.14,.26,c,{f:'flrbtu'});T.bar([.88,.68,.2],[.86,.55,.2],.022,mix(c,.8));for(const e of[.15,.25])T.bar([.76,.8,e],[.68,.96,e],.015,0x8a7a68);T.box(.86,.88,.75,.775,.259,.262,0x22201e,{f:'f'})}};
const gate={w:2.2,d:.6,h:.98,front:.55,draw(T){const c=0x9a9e98;for(const y of[.1,.32,.54,.76])T.box(.04,2.16,y,y+.05,.5,.54,c,{f:'fbtu'});for(const x of[0,1.08,2.14])T.box(x,x+.06,0,.88,.49,.55,mix(c,.85),{f:'flrb'});T.bar([.06,.12,.52],[1.1,.8,.52],.016,c);T.bar([2.14,.12,.52],[1.1,.8,.52],.016,c);T.box(-.04,2.24,.88,.95,-.0,.6,0xb08657,{f:'flrbtu',t:0xc09a68});T.box(.1,.16,0,.88,.05,.11,0x8a6a4a,{f:'flrb'});T.box(2.04,2.1,0,.88,.05,.11,0x8a6a4a,{f:'flrb'})}};
place('Wire, posts, gates',{style:{wall:0xb8b49c,floor:0x8f8474,lay:'plain',trim:0x5a5e58},
 main(H,r){lit(H,r,{k:'bulb'});const c=H.put(gate,{d0:.7,wall:'any',tries:50})||H.put(gate,{wall:'any',tries:50});H.post(c,'gate',c&&c.o.d0?'behind':'front');H.look(c,["A counter made of a gate. The latch still works, and he does it up when he goes to lunch.","There's a tuft of brown hair caught in the second bar. It came with it."]);if(c)H.on(c,'till',.85,.45);const w=(k)=>H.put({w:.62,d:.5,h:.55+k*.28,wall:'any',front:.2,draw(T){for(let i=0;i<=k;i++){T.cyl(.31,.25,.02+i*.28,.27+i*.28,.24,mix(0x8a8e90,i%2?1:.9),{n:10,t:0x5a5e60});T.cyl(.31,.25,.27+i*.28,.275+i*.28,.08,0x3a3a40,{n:7})}}});const f=w(2);H.look(f,["Wire, in rolls. Barbed, plain, chicken, and a soft one for tying up roses.","If you put your ear by the plain one you can hear the street."]);w(1);w(1);w(0);H.put({w:1.5,d:.42,h:1.9,wall:'any',front:.3,draw(T){for(let i=0;i<9;i++){const x=.08+(i%5)*.3+(i>4?.13:0),z=i>4?.3:.12;T.cyl(x,z,0,T.rr(1.5,1.9),.06,T.pick([0x9a7a56,0x8a6a4a,0xa88a66]),{n:6,r2:.05})}}},{say:"Cedar posts, leaning. He says they'll outlast the cow, the fence, the man and the argument."});H.put({w:1.1,d:.2,h:.9,o:{y:1},solid:false,wall:'any',draw(T){for(let i=0;i<5;i++){const x=.1+i*.22;T.bar([x,.85,.02],[x,.75,.1],.01,IR);i%2?ring(T,x,.55,.09,.09,.014,0x8a8e90,8):(T.box(x-.05,x+.05,.45,.72,.05,.07,0x5a5e60,{f:'flrt'}))}}});H.put('barrel',{fill:0x8a8e90});H.put('stool');H.put('board',{lines:['GOOD','FENCES'],w:.8,h:.5});H.put(hatwall,{n:2,w:.7})},
 folk:`Holt Pettit|8 17|gate|short cap=5a5e58
hi: Keeping it in, or keeping it out? It's a different fence.|How far? People always say how far. It's how angry.
again: Did you measure it? With what? With your feet. All right.
gate: Four strands for a cow. Six for a goat. For a neighbor, you want hedge.
self: I sold both of them. Same corner, two sides, a foot and a half between. Nobody owns the foot and a half. There's a rabbit doing very well in it.
bye: Click it behind you.`});
place('The water tower',{style:{wall:0xa8b4b4,floor:0x9a9484,lay:'plain',trim:0x5a7a80},
 main(H,r){H.light({k:'bulb',p:.8});const l=H.put({w:.6,d:.7,h:Math.max(2.3,r.h-.1),wall:'any',front:.4,draw(T){const h=T.h;for(const x of[.06,.5])T.box(x,x+.04,0,h,.16,.2,0x8a8e90,{f:'flrb'});for(let y=.3;y<h-.1;y+=.3)T.box(.1,.5,y,y+.03,.165,.195,0x8a8e90,{f:'fbtu'});for(let y=1.9;y<h;y+=.5)for(let i=0;i<5;i++){const a=-.5+i*.8,b=a+.8;T.bar([.3+Math.cos(a)*.32,y,.2+Math.max(0,Math.sin(a))*.45],[.3+Math.cos(b)*.32,y,.2+Math.max(0,Math.sin(b))*.45],.012,0x8a8e90)}T.box(.02,.62,1.0,1.42,.21,.225,0xf0ead8,{f:'flrbtu'});['NO','CLIMBING'].forEach((s,i)=>T.text(.32-T.textW(i?.013:.03,s)/2,i?1.07:1.2,.228,i?.013:.03,s,0xb0483a))}},{say:["A ladder you're not supposed to climb. The rungs are shiny up to about as high as you can see.","The sign has names on the back. Some of them are on the school board now."]});H.post(l,'ladder');const p=H.put({w:1.3,d:.6,h:Math.max(2.3,r.h-.05),wall:'any',front:.4,draw(T){const h=T.h,c=0x5a7a80;T.cyl(.35,.3,0,h,.2,c,{n:9,cap:0});for(const y of[.4,1.6])T.cyl(.35,.3,y,y+.1,.26,mix(c,1.15),{n:9,under:1});T.bar([.35,.9,.3],[1.1,.9,.3],.09,c);T.bar([1.1,.9,.3],[1.1,0,.3],.09,c);ring(T,.8,1.2,.3,.16,.02,0xb0483a,9);T.bar([.8,.95,.3],[.8,1.2,.3],.02,0x8a8e90);disc(T,1.1,.92,.4,.11,0xf0ead8,12);T.bar([1.1,.92,.405],[1.16,.98,.405],.007,0xb0483a)}},{say:["The pipe. Put your hand on it and that's the coldest thing in town.","The needle's at two thirds. Somebody's scratched a line on the glass lower down, and a year."]});H.post(p,'pipe');H.put('stool');H.put('calendar');H.put(bucket,{wall:'any'});H.put('shelf',{hold:'jars'})},
 folk:`Ike Vann|7 9|pipe ladder|short old cap=5a7a80
hi: Just reading it. Two thirds. It was two thirds yesterday.
again: Two thirds.
pipe: You can hear the whole town turn on at six. It goes, whoosh, that's coffee.
ladder: I painted the W in 1936 and the R in 1941. There was a war in the middle.
self: They all go up once. Then they've got to come down past me.
bye: Turn it off tight. That's all I ask.`});
const tiers={w:4,d:2.2,h:1.6,front:.3,sit:(w)=>[[w*.2,1.95,.42],[w*.55,1.95,.42],[w*.85,1.95,.42]],draw(T){const{w}=T;for(let i=0;i<4;i++){const y=.4*(i+1),z1=2.2-i*.55;T.box(0,w,0,y,z1-.55,z1,mix(0xa07a50,1-i*.04),{f:'flrt',t:mix(0xb89060,1-i*.03)})}for(let i=0;i<5;i++)T.box(.1+T.R()*(w-.6),.4+T.R()*(w-.6),.402,.404,1.75,2.1,0xf6efda,{f:'t'})}};
place('The auction yard',{style:{wall:0xc4b494,dado:0x7a5a44,dh:1.5,floor:0xb09a78,lay:'plain',trim:0x5a4434,ceil:0x9a8468},
 main(H,r){lit(H,r,{k:0,sc:0x3f5a4a,p:.9,r:6.5},4.4);const R=Math.min(4.4,(r.bb[1]-r.bb[0])*.36),c=inn(r,.5,.5);
  const ringT={w:R,d:R,h:1.15,solid:(w)=>[[.1,w-.1,.1,.2,0,1.1],[.1,.2,.1,w-.1,0,1.1],[w-.2,w-.1,.1,w-.1,0,1.1],[.1,w*.35,w-.2,w-.1,0,1.1],[w*.65,w-.1,w-.2,w-.1,0,1.1]],draw(T){const x=R/2;flat(T,x,.008,x,x*.95,x*.95,0xd9b878,16);for(let i=0;i<30;i++){const a=T.R()*TAU,q=Math.sqrt(T.R())*x*.85;T.box(x+Math.cos(a)*q,x+Math.cos(a)*q+.07,.0085,.01,x+Math.sin(a)*q,x+Math.sin(a)*q+.04,0xc4a060,{f:'t'})}const n=16;for(let i=0;i<n;i++){const a=i*TAU/n+Math.PI/2+TAU/n/2,b=a+TAU/n;const P=(t,y)=>[x+Math.cos(t)*x*.95,y,x+Math.sin(t)*x*.95];T.bar(P(a,0),P(a,1.15),.04,0x7a5a44);if(i===n-1)continue;for(const y of[.35,.7,1.05])T.bar(P(a,y),P(b,y),.028,0xf0ead8)}T.thing(cow,x+.1,x-.1,.01,{a:.5,c:0x8a4a34})}};const g=H.mid(ringT,{center:1,at:c,gap:.5,say:["A ring of sawdust. Everything that's walked round it has gone the same way, and it's worn a groove.","There's a red one in there now, going round slowly, as if she'd left something."]});H.post(g,'ringside');
  let n=0;for(let i=0;i<5;i++){const q=fit(H,tiers,[4.2,3.4,2.6],{wall:'any',tries:50,front:.4});if(!q)break;n++;if(n===1){H.post(q,'seatA','seat');H.look(q,["Seats like stairs. They've been sat on so long that every place has a dip, and nobody takes another man's dip.","Under the second step: peanut shells, a pencil, a number 14."])}if(n===2)H.post(q,'seatB','seat',{i:1})}
  const b=H.put({w:1.7,d:1.1,h:2.3,wall:'any',front:.4,draw(T){const c=0x7a4a34;T.box(0,1.7,0,1.9,0,1.1,c,{f:'flrb',t:0x9a7a56});T.box(-.05,1.75,1.9,1.98,-.0,1.15,0xc8a64f,{f:'flrtu'});T.box(.15,1.55,.9,1.4,1.1,1.12,0xf0ead8,{f:'flrt'});T.text(.85-T.textW(.04,'SALE')/2,1.05,1.125,.04,'SALE',0xb0483a);T.box(.6,1.1,1.98,2.1,.55,.95,0x5a3a28,{f:'flrbt'});T.bar([.5,1.98,.8],[.5,2.3,.9],.015,ST);T.ball(.5,2.33,.91,.045,0x3a3a40,{n:6,m:4});for(let i=0;i<4;i++)T.box(1.7,1.9,.3+i*.42,.35+i*.42,.2,.7,0x9a7a56,{f:'flrbtu'})}},{tries:60,say:["A box for the one who talks. There's a glass of water in it and a lozenge tin, and the front rail's worn by one hand, the left.","A card tacked inside, where only he'd see it: BREATHE."]});H.post(b,'box');H.put('board',{lines:['LOT 14','STEER','LB 1120','CENTS 21'],w:1.4,h:1.2,y:1.7});H.put(hatwall,{w:1.8,n:6,y:1.8});H.put('clock');H.put('barrel');H.mid(straw);H.put('broom')},
 side(H,r){lit(H,r,{k:'bulb'});const c=serve(H,[1.8,1.4],{c:0x7a5a44,wall:'any'},'cashier');if(c){H.on(c,'till',.8,.5);H.on(c,'papers',.3,.5,{n:6,say:"Slips. 14, 14, 9, 14. Somebody came for one steer and is going home with a zoo."})}H.put('desk');H.put('chair');H.put('bench',{w:1.6});H.put('rack',{w:1.2,fill:tins([0xe6dcc6,0xd9c9a4,0xc9b48a])});H.put(potstove,{top:3});H.put('calendar')},
 store(H,r){lit(H,r,{k:'bulb',p:.7});for(let i=0;i<2;i++)H.put(stall,{c:0x7a5a44,name:i?'LOT 16':'LOT 15',beast:T=>i?T.thing(goat,1,.7,.02):T.thing(cow,1.05,.7,.02,{c:0x3a3230})});H.put(sacks,{h:.8,w:1.4});H.put(shovels);H.put(bucket,{wall:'any'});H.put('barrel',{fill:0xd9b878})},
 folk:`Royal|9 17|box|short glasses scarf=b0483a
hi: Twenty now one now one now one, will you give me one, I've got one, now two. Good morning.|Hold still. If you wave at a fly in here you're a farmer.
again: And a half, and a half, and I've sold you nothing. Well done.
box: You fill the gaps. That's all it is. It's the money in between that makes them nervous.|There's a fellow in the third row, he bids with his eyebrow. He's asleep half the time. He's got a very nice herd.
self: Two hundred and ninety a minute. My wife times me. No, my neighbor's wife. I've not got one, it slipped out.
bye: Going. Going.

Clyde Moody|9 12|seatA ringside|beard cap=c9b48a
hi: Shh. Don't look at her. If they see you look at her she's up two cents.
again: Did you look? She's up two cents.
seatA: My father sat in this one. It fits.
ringside: Good back. Bad ankles. I've been told the same.
bye: You weren't here and I don't want her.

Jolene Harlan|8 16|cashier|tail
hi: Buying, selling, or lost?
again: Name again? With a number?
cashier: They'll shout all morning, and then they come in here and whisper.|He paid in eggs. I've put "see Fern".
self: I grew up under that scale. I can tell you what you weigh. I won't.
bye: Take the pink one, that's yours. The white one's mine.

Old Cate|10 15|seatB|bun old scarf=5a7a78
hi: I don't buy. I come for the hats.
again: That's a new one. Third from the end.
seatB: He said forty, and his wife's hand came down on his knee like a gate.
bye: Wipe your boots after, not before.`});
place('The scale house',{style:{wall:0xc9c4ac,dado:0x5a7060,dh:1,floor:0x8a6a4a,lay:'boards',trim:0x4a5a50},
 main(H,r){lit(H,r,{sc:0x5a7060});const b=H.put({w:1.9,d:.5,h:1.45,wall:'win',under:1,front:.6,draw(T){const c=0x5a7060;T.box(0,1.9,0,.9,0,.5,mix(c,.9));T.box(-.02,1.92,.9,.95,0,.53,0xb08657,{f:'flrt'});for(const x of[.2,1.6])T.box(x,x+.06,.95,1.3,.2,.28,0x3a3a40,{f:'flrb'});T.box(.1,1.8,1.22,1.27,.21,.27,0xc8a64f,{f:'flrbtu'});for(let i=0;i<16;i++)T.box(.3+i*.09,.305+i*.09,1.225,1.265,.27,.272,0x3a3a40,{f:'f'});T.box(.92,1.02,1.17,1.33,.19,.29,0x3a3a40,{f:'flrbtu'});T.cyl(1.75,.24,.98,1.2,.05,0xc8a64f,{n:7})}},{tries:50,say:["The beam. It's brass, and it's as long as a man, and it'll move for a sheet of paper.","He showed a boy once: a whole truck of hay, and then the same truck and a bee."]})||H.put(beam);H.post(b,'beam');H.put(potstove,{top:2.6,say:"The stove. In the good months it holds up the calendar."});const d=H.put('table',{w:.8,d:.5});if(d){H.on(d,'papers',.4,.5,{n:6});H.on(d,'cup',.85,.4)}const c=H.put(rocker);H.post(c,'sit','seat');H.put('board',{lines:['STOP','ENGINE OFF','WIFE OUT'],w:.85,h:.75,say:"The third line's been a joke since 1928, and a rule since 1929."});H.put('bench');H.put('calendar');H.put('clock');H.put('coats',{w:.5});H.mid(dog,{gap:0,c:0x8a5a3a})},
 folk:`Clement Harlan|8.5 17|beam sit|short old cap=8a8078
hi: Drive on slowly and stop when I hold my hand up. Oh. You're on foot. Then it's nothing, you don't weigh enough to bother it.|Eleven hundred, and he says it's nine. They shrink on the way here, he says.
again: You've lost a pound since you came in. It's the heat.
beam: Wait. Wait for it to settle. People can't. They look at me, and I look at it.
sit: You hear them come off the ridge, and you've got nine minutes to finish your coffee.
self: There's nobody I haven't argued with, and there's nobody who hasn't come back. It's right, that's why.
bye: Off you go. Empty next time, and we'll know.`});
place('Welding',{style:{wall:0x9a9690,floor:0x7f7a72,lay:'plain',trim:0x5a5a5e},
 main(H,r){lit(H,r,{k:'bulb',p:.9});const t=H.mid({w:2.2,d:1.5,h:.95,draw(T){const c=0x5a7a88;T.box(0,2.0,.5,.56,.1,1.4,0x5a5e60,{f:'flrbu'});for(const z of[.1,.72,1.34])T.box(0,2.0,.44,.52,z,z+.07,0x6a6e70,{f:'flrbtu'});T.box(.0,1.1,.56,.6,.1,1.4,0x9a7a56,{f:'flrt'});T.box(0,1.1,.6,.95,.1,.14,c,{f:'fbtlr'});T.box(0,.04,.6,.95,.14,1.4,c,{f:'lrt'});for(const z of[.02,1.36]){T.turn(.8,z,0,()=>{for(let i=0;i<9;i++){const a=i*.698,b=a+.698,P=(t,e)=>[.8+Math.cos(t)*.3,.3+Math.sin(t)*.3,z+e];T.face([P(a,0),P(b,0),P(b,.12),P(a,.12)],[Math.cos((a+b)/2),Math.sin((a+b)/2),0],0x2a2a2e)}disc(T,.8,.3,z+.122,.29,0x35353a,11);disc(T,.8,.3,z+.124,.14,0x9a9e98,9)})}T.bar([1.98,.5,.75],[2.2,.2,.75],.03,0x8a8e90);for(const z of[.2,1.2])T.box(1.94,2.02,.42,.6,z,z+.1,0xe08040,{f:'flrbt',g:0x602000})}},{center:1,gap:.5,say:["Half a trailer. The front half's in Ohio, or it's under the carport. He tells it both ways.","There's a bright new line across it, like a row of dimes lying down."]});H.post(t,'weld');const m=H.put({w:.34,d:.2,h:.45,o:{y:1.4},solid:false,wall:'any',draw(T){T.box(.16,.18,.4,.44,0,.05,IR);T.box(.03,.31,.0,.38,.02,.17,0x3a3a40,{f:'flrbtu'});T.box(.07,.27,.2,.3,.17,.175,0x2a4a3a,{f:'f'});T.box(.05,.29,.05,.1,.17,.172,0x5a5a60,{f:'f'})}},{say:["A mask on a nail. Somebody's painted a small smile on it, and he's never found out who.","He knows who."]});H.post(m,'mask');H.put({w:.8,d:.45,h:1.5,wall:'any',front:.3,draw(T){for(const[x,c]of[[.2,0x3f6a4a],[.56,0x9a3a30]]){T.cyl(x,.22,.06,1.15,.14,c,{n:9,r2:.14});T.cyl(x,.22,1.15,1.28,.14,c,{n:9,r2:.05});T.cyl(x,.22,1.28,1.4,.04,0xc8a64f,{n:6})}T.box(0,.8,0,.06,0,.45,0x5a5e60,{f:'flrt'})}});H.put('workbench',{w:1.3});H.put({w:1.4,d:.3,h:1.4,wall:'any',front:.1,draw(T){for(let i=0;i<8;i++)T.bar([.1+i*.16,0,.24],[.14+i*.16,T.rr(.8,1.4),.04],.02,T.pick([0x7a6a5e,0x8a8e90,0x9a5a3a]))}},{say:"Iron, in lengths. Good, good enough, and gate."});H.put('barrel');H.put(bucket);H.put('stool')},
 folk:`Buck Lundy|7.5 17|weld mask|short apron=5a4636
hi: Don't look at it! ... It's off. You can look.|What broke? No, what broke first?
again: You looked. You'll see green till supper.
weld: You're not sticking it. You're making it forget it was two pieces.
mask: It gets warm in there. It's just you and your breath and a very small sun.
self: Every gate in this county's got my handwriting on it. You've got to get down low to read it.
bye: Don't lean on the end with the orange.`});
/* ================= the road south: 910 to 916 ================= */
const tractor={w:3.1,d:1.6,h:2.1,solid:[[.1,3,.1,1.5,0,1.4]],draw(T){const c=0xb8342a,k=0x26262a;const wheel=(x,y,z,r,w)=>{for(let i=0;i<12;i++){const a=i*TAU/12,b=a+TAU/12,P=(t,e,q)=>[x+Math.cos(t)*q,y+Math.sin(t)*q,z+e];T.face([P(a,0,r),P(b,0,r),P(b,w,r),P(a,w,r)],[Math.cos((a+b)/2),Math.sin((a+b)/2),0],i%2?k:mix(k,1.5))}for(const[e,n]of[[w+.002,1],[-.002,-1]]){T.face(Array.from({length:12},(_,i)=>[x+Math.cos(i*TAU/12)*r*.98,y+Math.sin(i*TAU/12)*r*.98,z+e]),[0,0,n],mix(k,1.2));T.face(Array.from({length:10},(_,i)=>[x+Math.cos(i*.628)*r*.58,y+Math.sin(i*.628)*r*.58,z+e+n*.003]),[0,0,n],0xe0b050)}};wheel(.75,.72,.0,.72,.3);wheel(.75,.72,1.3,.72,.3);wheel(2.6,.38,.28,.38,.18);wheel(2.6,.38,1.14,.38,.18);T.box(.5,1.25,.55,.95,.4,1.2,mix(c,.7),{f:'flrbtu'});T.box(1.2,2.95,.72,1.3,.52,1.08,c,{f:'flrbtu',t:mix(c,1.12)});T.box(2.95,2.98,.78,1.24,.56,1.04,0xd9dcd8,{f:'r'});for(let i=0;i<4;i++)T.box(2.98,2.99,.82+i*.1,.86+i*.1,.58,1.02,k,{f:'r'});for(const z of[.42,1.08])T.cyl(2.8,z+.05,1.18,1.3,.07,0xf0ead8,{n:7});T.box(.3,1.15,1.3,1.38,.0,.36,c,{f:'flrbtu'});T.box(.3,1.15,1.3,1.38,1.24,1.6,c,{f:'flrbtu'});T.cyl(2.2,.8,1.3,2.0,.04,0x4a4a4e,{n:6});T.box(.55,.95,1.12,1.18,.6,1,0x3a3a40,{f:'flrbtu'});T.box(.5,.56,1.18,1.45,.62,.98,0x3a3a40,{f:'flrbt'});T.bar([1.3,1.25,.8],[1.12,1.6,.8],.018,0x4a4a4e);hoop(T,1.1,1.62,.8,.2,.016,k,10)}};
place('The machine dealer',{style:{wall:0xe0dcc8,dado:0xb8342a,dh:.8,floor:0xc9c4b4,floor2:0x8a8a84,lay:'check',trim:0xf4ecd8},
 main(H,r){lit(H,r,{k:0,sc:0xf0ead8,p:1},4.4);const t=H.mid(tractor,{center:1,gap:.7,say:["One red machine, indoors. It's washed on Fridays, and it's never been outside with its clothes off.","The seat's got a dip in it already. Everybody who comes in sits on it, once, and looks at the wall as if it was a field."]});H.post(t,'machine');const s=H.put('sofa',{w:1.9,c:0x5a6a5a,say:["The couch is for the ones who say they'll think about it.","There's a coin's worth of change down the back for every man who did."]});H.post(s,'couch','seat');H.put('calendar',{w:.3,say:["The calendar. A different machine every month, each in front of a different mountain. It's stopped at the one he likes.","Somebody's penciled a small person waving from the cab."]});const d=H.put('desk',{d0:.7})||H.put('desk');if(d){H.on(d,'papers',.3,.5);H.on(d,'typewriter',.7,.5);H.post(d,'ddesk',d.o.d0?'behind':'front')}H.put('board',{lines:['TODAY','COSTS LESS','THAN','TOMORROW'],w:1.5,h:1.2});H.put('plant');H.put('plant');H.put({w:.9,d:.5,h:1.1,wall:'any',front:.4,draw(T){for(const x of[.05,.8])T.box(x,x+.05,0,1,.05,.45,0x8a8e90,{f:'flrb'});for(let i=0;i<3;i++)for(let k=0;k<4;k++)T.box(.12+k*.19,.27+k*.19,.35+i*.24,.55+i*.24,.32-i*.1,.34-i*.1,[0xb8342a,0x3f6a4a,0xe0b050][(i+k)%3],{f:'fb'})}},{say:"Leaflets. A family is standing round a plow, and they're all laughing."});H.put('coats',{w:.6});H.put(tire);H.put(tire);H.put('clock');H.put(crock)},
 folk:`Vernon Teague|8 18|machine ddesk|short scarf=b8342a
hi: Go on. Sit on it. It doesn't cost anything. Sitting.|She starts first time. I'd show you, but there's the ceiling.
again: You've been thinking about it. I can see it on you.
machine: They walk round it the once, like a horse. Then they kick a tire. I don't know what the tire's supposed to say.
ddesk: Dear Mr. Teague, how many did you sell. Dear sirs, one. It's still here. He's thinking.
self: I sold one to a man with no field. He wanted to see over the hedge. That's a customer.
bye: She'll be here. She's always been here.

Boggs senior|11 16|couch|short old cap=8a7a5a
hi: I'm thinking about it.
again: Still.
couch: I've had the same two mules since the year of the hail. I just like the color of this one.|He gives you a mint every hour. I'm up to four mints.
bye: Don't tell him I'm close.`});
place('Parts, new and nearly',{style:{wall:0xa8a498,floor:0x857f74,lay:'plain',trim:0x6a5a4a},
 main(H,r){lit(H,r,{k:'bulb',y:2.8,p:.95},3);const T1=Math.min(5.4,r.h-.2);const c=H.put({w:1.7,d:.6,h:1,front:.6,use:1,draw(T){const k=0x7a6450;T.box(0,1.7,0,.92,.04,.56,k);const t=0x9a7a56;T.box(-.02,1.72,.92,1,0,.6,t,{f:'flrbu'});T.box(-.02,.45,.999,1,0,.6,mix(t,1.1),{f:'t'});T.box(1.1,1.72,.999,1,0,.6,mix(t,1.1),{f:'t'});T.box(.45,1.1,.999,1,.0,.34,mix(t,1.1),{f:'t'});flat(T,.78,.9995,.47,.33,.13,mix(t,.62),12);flat(T,.68,1.0,.48,.1,.09,mix(t,.45),9);flat(T,.9,1.0,.48,.1,.09,mix(t,.45),9)}},{d0:.7,wall:'any',tries:50,say:["A counter with a dent for elbows. It's two dents, when you look, and between them a smaller one, for a chin.","Everybody leans there. It took forty years, and it's the most comfortable place in town."]});H.post(c,'counter',c&&c.o.d0?'behind':'front');const Q=(T,x0,x1,y,z0,z1,hm)=>{let x=x0;while(x<x1-.12){const k=T.R(),c=T.pick([0x7a7e80,0x5a5e60,0x9a5a3a,0x8a7a68]);if(k<.35){T.cyl(x+.07,(z0+z1)/2,y,y+hm*T.rr(.3,.7),.06,c,{n:7,t:mix(c,.7)});x+=.15}else if(k<.7){T.box(x,x+.16,y,y+hm*T.rr(.3,.7),z0,z1-.04,T.pick([0xb89868,0x8a3f34,0x4a5a6a]),{f:'flrt'});x+=.18}else{disc(T,x+.09,y+.1,z1-.06,.09,c,9);disc(T,x+.09,y+.1,z1-.058,.035,mix(c,.5),7);x+=.2}}};for(let i=0;i<4;i++)H.put('rack',{w:[1.7,1.3,1.3,.9][i],h:Math.min(T1,[4.6,4.2,3.4,2.3][i]),d:.36,rows:[11,10,8,6][i],front:.4,fill:Q,say:i===0?["Shelves, up into the dark. New's at the bottom. Nearly is from there on up.","There's a ladder on a rail, and a lamp on the ladder, and a sandwich on the top step."]:undefined});H.put({w:.5,d:.8,h:Math.min(4,T1),wall:'any',front:0,draw(T){const h=T.h;for(const x of[.03,.42])T.bar([x+.02,0,.76],[x+.02,h,.05],.022,0xb08657);for(let i=1;i<h/.3;i++){const k=i*.3/h;T.box(.05,.45,i*.3,i*.3+.03,.76-.71*k-.03,.76-.71*k+.03,0xb08657,{f:'flrtbu'})}}});H.put('barrel',{fill:0x5a5e60});H.put(tires,{h:.72});H.mid({w:.9,d:.6,h:.7,solid:true,draw(T){T.box(0,.9,0,.12,0,.6,0x8a6a4a,{f:'flrt'});T.box(.15,.75,.12,.5,.12,.48,0x5a6468,{f:'flrt'});for(let i=0;i<4;i++)T.cyl(.24+i*.14,.3,.5,.62,.045,0x8a8e90,{n:7});T.bar([.75,.3,.3],[.92,.3,.3],.04,0x3a3a40)}},{gap:.4,say:"An engine. It runs, he says, but not at the moment, and not here."});H.put('stool')},
 side(H,r){lit(H,r,{k:'bulb'});for(let i=0;i<4;i++)H.put(tire);H.put({w:1.5,d:.4,h:1,wall:'any',front:.2,draw(T){for(let i=0;i<4;i++){const c=T.pick([0x3f6a4a,0xb8342a,0x4a6a8a,0xe0b050]);T.face([[.1+i*.32,0,.36-i*.05],[.62+i*.28,0,.36-i*.05],[.58+i*.28,.9,.1],[.14+i*.32,.75,.1]],[0,.2,1],c)}}},{say:"Doors and fenders, five colors. You could make a whole truck, and he has, and you can't tell unless the sun's out."});H.put('crate');H.put('barrel');H.put('box');H.put(dog,{wall:'any',sit:1,c:0x7a7468,front:0})},
 folk:`Sorrel Gates|8 17.5|counter|tail cap=6a5a4a
hi: What year? No, what year is it really?|New or nearly? Nearly's half the money and it's already been round once, so it knows the way.
again: That's not the one off your truck. That's the one off his.
counter: They lean, and they look at the ceiling, and they go, "It's about so big." It's always about so big.
self: I can find it in the dark. I can't find it if somebody's tidied.
bye: If it doesn't fit, turn it over.

Mack|9 12|counter|beard cap=4a5a6a
hi: Hang on. I'm describing a noise.
again: It's more of a tock now.
counter: You put your elbows in and you're in no hurry. That's how I come to have three carburetors.
bye: It's always the little one behind the big one.`});
place('The hay barn',{style:{wall:0xa8885c,floor:0xb89a60,lay:'plain',trim:0x7a5a3a,ceil:0x8a6a44,paper:'boards'},
 main(H,r){lit(H,r,{k:'bulb',p:.75,c:0xffdca0},4.8);const T1=r.h-.4;let f=null;for(let i=0;i<7;i++){const n=[5,6,4,3,5,2,3][i],q=H.put(bales,{w:[2.9,1.95,1.95,1.95,.95,1.95,.95][i],nx:[3,2,2,2,1,2,1][i],ny:Math.min(n,Math.floor(T1/.42)),h:Math.min(n,Math.floor(T1/.42))*.42,d:.95,tries:40,front:.3});if(q&&!f)f=q}H.look(f,["Hay. It goes up in steps, and on the fourth step there's a comic book, and on the fifth there's a saucer.","It's this year's in front. You can smell which."]);const s=H.mid({w:.4,d:.4,h:r.h-.1,solid:false,draw(T){const h=T.h;T.bar([.2,h,.2],[.2,.7,.2],.022,0xc9b48a);T.ball(.2,.78,.2,.1,0xb89f74,{n:7,m:4});T.bar([.2,.7,.2],[.24,.45,.22],.02,0xc9b48a)}},{gap:0,center:1,say:["A rope swing. You go off the stack by the door, over the gap, and you come down in the soft part.","The knot's worn to the shape of two feet. Not a pair."]});H.post(s,'rope');for(let i=0;i<3;i++)H.mid(straw,{w:1.8,d:1.3});const m=H.mid(bales,{w:.95,nx:1,nz:1,d:.46,ny:2,h:.84,gap:.4});H.put(poles,{n:3,reel:0,w:.8});H.mid(cat,{gap:0,c:0xc98a4a})},
 side(H,r){H.light({k:'bulb',p:.6});for(let i=0;i<4;i++)H.put(bales,{w:i%2?.95:1.95,nx:i%2?1:2,ny:5-i,h:(5-i)*.42});H.mid(straw)},store(H,r){H.light({k:'bulb',p:.6});for(let i=0;i<3;i++)H.put(bales,{ny:4+i%2,h:(4+i%2)*.42});H.put({w:1.2,d:.8,h:.35,wall:'any',front:.2,solid:false,draw(T){T.box(0,1.2,0,.1,0,.8,0xb0584a,{t:0xc06a5a});T.box(.1,.5,.1,.18,.15,.65,0xf0ead8,{f:'flrt'});T.box(.75,.95,.1,.3,.2,.4,0x8a3f34,{f:'flrt'})}},{say:"More hay, and behind it a blanket, a pillow and a biscuit tin. Somebody's got a house in here, and it's about four feet high."})},
 folk:`Joaquin|15 18.5|rope|wild
hi: Don't stand there, that's where I land!|Do you dare? It's higher than it looks. It's lower than it feels.
again: You didn't dare. It's all right. My brother didn't either.
rope: You let go when your stomach does.
bye: Pick it out of your hair before you get home, that's how they know.

Hoyt|6 9|rope|beard cap=c9b060
hi: Ninety pounds a bale. I don't lift them. I talk them into it.
again: Have you got it all down your neck yet?
rope: I'm meant to take that down. I go up there and I untie it, and I think, well, one more go.
bye: Shut the big one. Hay likes to be left alone.`});
const last={w:.5,d:.42,h:.95,front:.5,draw(T){T.cyl(.25,.21,0,.06,.19,0x4a4a4e,{n:8});T.bar([.25,.06,.21],[.25,.72,.21],.035,0x4a4a4e);T.box(.16,.34,.72,.76,.08,.36,0x4a4a4e,{f:'flrbtu'});T.box(.19,.31,.76,.8,.06,.4,0xb08657,{f:'flrbt'});T.box(.19,.31,.8,.9,.08,.2,0xb08657,{f:'flrbt'});if(T.o.boot!==0){T.box(.18,.32,.86,.93,.05,.42,0x7a4a30,{f:'flrbt',t:0xc09a68})}}};
place('Boots resoled at the edge of town',{style:{wall:0xc9b48c,dado:0x6a4a36,dh:1,floor:0x8a6444,lay:'boards',trim:0x5a3f2c},
 main(H,r){lit(H,r,{sc:0x6a4a36,c:0xffd090});const l=H.put(last,{wall:'any',tries:40,say:["The last. Iron, one foot, always up. There's a boot on it upside down, like somebody diving.","He's got tacks in his mouth from eight till five. That's why he hums."]});const s=l&&H.by(l,'stool',0,.5,{gap:.12});H.post(s||l,'last',s?'seat':'front');H.put(potstove,{top:2.7});const b=H.put('rack',{w:1.3,rows:4,h:1.7,fill(T,x0,x1,y,z0,z1,hm){let x=x0;while(x<x1-.2){if(T.R()<.85){const c=T.pick([0x7a4a30,0x4a3428,0x9a6a42,0x2f2a28]);for(const e of[0,.09]){T.box(x+e,x+e+.075,y,y+.06,z0,z1,c,{f:'flrt'});T.box(x+e,x+e+.075,y+.06,y+.26,z0,z0+.11,mix(c,.95),{f:'flrt'})}T.box(x+.04,x+.12,y+.12,y+.17,z0+.112,z0+.114,0xf0ead8,{f:'f'})}x+=.24}}},{say:["Boots, with tickets. HOYT, LEFT ONLY. CLYDE, AGAIN. The top pair hasn't got a ticket, they're just looking for somebody.","A small pair, bronzed. He was asked for a sole and got carried away."]});H.post(b,'shelf1');H.put('workbench',{w:1.2});H.put(hides,{w:1.2});H.put({w:.9,d:.2,h:.8,o:{y:1.1},solid:false,wall:'any',draw(T){T.box(0,.9,.74,.8,0,.03,0x8a6a4a,{f:'flrtu'});for(let i=0;i<8;i++){const c=T.pick([0xc09a68,0xa8783f]);T.box(.06+i*.1,.13+i*.1,.45,.72,.03,.06,c,{f:'flru'});T.box(.05+i*.1,.14+i*.1,.38,.5,.03,.06,c,{f:'flru'})}}},{say:"Soles, by size, on a string, like fish."});H.put('bench',{w:1});H.put('board',{lines:['SOLES','HEELS','ADVICE'],w:.7,h:.65});H.put('clock')},
 folk:`Emmett Rudge|8 17|last shelf1|short old glasses apron=6a4a36
hi: Mm mm. ... Sorry. Tacks. Sit, and take off the bad one.|You walk on the outside. You always have. You're looking at something over there.
again: That's worn even. You've been carrying something, or you've put it down.
last: In from the edge, every half inch, and don't swallow.
shelf1: He never came for these. I resole them every other year so they won't feel it.
self: They come in from that way with holes and they go off that way without. I've never been further than the culvert.
bye: They'll squeak a week. Then they'll be yours.`});
place('Melons in season, tires out of it',{style:{wall:0xdcd4b0,floor:0xa08a68,lay:'plain',trim:0x3f6a4a},
 main(H,r){lit(H,r,{k:'bulb'});const MEL=T=>{const K=T.w/2.4,b0=T.box,f0=T.face,l0=T.ball;T.box=(a,b,...z)=>b0(a*K,b*K,...z);T.ball=(a,...z)=>l0(a*K,...z);f0([[0,.35,.74],[T.w,.35,.74],[T.w,.95,.06],[0,.95,.06]],[0,.8,.6],0x9a7a56);(()=>0)([[0,.35,.74],[2.4,.35,.74],[2.4,.95,.06],[0,.95,.06]],[0,.8,.6],0x9a7a56);T.box(0,2.4,.28,.38,.72,.76,0x7a5a3a,{f:'flrbt'});for(const x of[.05,1.15,2.25]){T.box(x,x+.08,0,.92,.06,.14,0x7a5a3a,{f:'flrb'});T.box(x,x+.08,0,.32,.64,.72,0x7a5a3a,{f:'flrb'})}for(let j=0;j<3;j++)for(let i=0;i<6;i++){if((i*3+j)%7===3)continue;const x=.22+i*.39,z=.6-j*.21,y=.62+j*.18;T.ball(x,y,z,.15,(i+j)%3===0?0x6a9a4a:0x3f7a44,{n:8,m:5});if((i+j)%3===0)T.box(x-.012,x+.012,y+.12,y+.17,z-.01,z+.01,0x8a7a4a,{f:'flrt'})}T.box=b0;T.ball=l0};const s=fit(H,{w:2.4,d:.78,h:.96,front:.4,draw:MEL},[2.4,1.8,1.3],{wall:'any',under:1,tries:60,say:["A shelf on a slope, so they roll forward when you take one. It's June to September. After that it's tires, on the same shelf.","Some are thumped soft in the one place. Everybody thumps the front row."]});H.post(s,'melons');H.put(beam,{wall:'any'});const c=H.put('chair',{c:0x3f6a4a,wall:'any'});H.post(c,'chair1','seat');for(let i=0;i<3;i++)H.put(tires,{h:[.9,.72,.54][i],say:i?undefined:"The tires, waiting for the melons to be over."});H.put('board',{lines:['SWEET','OR ROUND'],w:.8,h:.5});H.put(bucket,{wall:'any'});H.put('crate',{open:1,fill:0x6a9a4a});H.put('box')},
 home:home({beds:1,style:{wall:0xe0d8b8,floor:0xa08a68,trim:0x3f6a4a,curtain:0xb0483a}},{}),
 folk:`Otis Sparrow|7 18|chair1 melons|beard cap=3f6a4a
hi: Knock on it. If it says come in, it's ready.|Four cents a pound. The seeds are free, you can hold on to them.
again: That's a good one. You can tell by the way I'm not looking at it.
chair1: Trucks go by, cars stop. A car with a baby in it stops every time.
melons: I turn them at noon, like a lady on a beach.
self: People ask what's the difference. A tire you sell when he's in trouble. A melon you sell when he's not.
bye: Two hands. It's not a dance, carry it.

Bertha Sparrow|7 21|stove table sink|bun up
hi: Is he sitting? He's sitting.
again: I can hear a melon rolling. He won't have heard it.
stove: Rind. I pickle it. You use all of it, or it looks at you.
sink: Pink water, July to September.
table: In the winter he comes in smelling of rubber, and I say, there goes summer.
bye: It's on the table. It isn't yet, but if I say so now he'll be in by the time it is.`});
place('Cold drinks',{style:{wall:0xcfe0d8,dado:0xb8342a,dh:.95,floor:0xe0d8c4,floor2:0x8ab0a8,lay:'check',trim:0xf4f0e4},
 main(H,r){lit(H,r,{k:'flat',c:0xfff0d8});const c=H.put({w:1.6,d:.72,h:.95,front:.6,use:1,draw(T){const c=0xb8342a;T.box(0,1.6,.08,.86,0,.72,c);T.box(-.02,1.62,.86,.9,-.01,.74,0xe6e6de,{f:'flrt'});T.box(0,.79,.9,.95,.02,.7,mix(c,1.12),{f:'flrbt'});T.box(.82,1.58,.901,.902,.05,.66,0x9ac0c4,{f:'t'});for(let i=0;i<4;i++)for(let j=0;j<3;j++)T.cyl(.92+i*.18,.15+j*.2,.9,.96,.028,[0x4a7a5a,0x8a5a3a,0xe08a30][(i+j)%3],{n:6,t:0xd9dcd8});T.text(.8-T.textW(.03,'COLD')/2,.42,.722,.03,'COLD',0xf6efda);T.box(0,1.6,0,.08,.04,.66,0x3a3a40,{f:'flr'})}},{wall:'any',tries:50,say:["A chest with a lid. You lift it and there's a breath of January, and then bottles up to their necks in it.","Orange, root beer, orange, something with no label that he says is orange."]});H.post(c,'chest');H.put({w:.2,d:.1,h:.6,o:{y:.9},solid:false,wall:'any',draw(T){T.bar([.1,.58,.02],[.1,.18,.05],.006,0xc9b48a);T.box(.06,.14,.0,.18,.04,.055,ST,{f:'flrt'});T.box(.08,.12,.03,.07,.055,.057,0x3a3a40,{f:'f'});T.box(.07,.13,.56,.6,0,.03,0x8a6a4a,{f:'flrtu'})}},{near:c?c.pu(1.9,.1):undefined,tries:40,say:["A bottle opener on a string. The string's new. People used to walk off with the opener, and then they'd walk off with the string.","Under it, a tin with nine hundred caps, and the wall's dented in a neat smile."]});const k=serve(H,[1.4,1.1],{c:0xf0ead8,wall:'any'});if(k){H.on(k,'till',.85,.5);H.on(k,'jar',.2,.5);H.on(k,'jar',.35,.5)}let n=0;for(let i=0;i<3;i++){const t=setT(H,'round table',{w:.62,d:.62,gap:.35},[1,3],{c:0xb8342a});if(t){H.on(t,bottle,.35,.5);H.on(t,bottle,.65,.6);if(n++<1&&t.ch[0])H.post(t.ch[0],'sip','seat')}}for(let i=0;i<3;i++)H.put('crate',{w:.5,open:1,fill:[0x4a7a5a,0x8a5a3a,0xe08a30][i]});H.put(fan,{y:1.4,wall:'any'});H.put('bench',{w:1.2});H.put('picture',{kind:'sea',w:.8,h:.6,say:"A picture of ice. Just ice. It came with the chest."})},
 home:home({beds:1,style:{wall:0xd9e0d0,floor:0xa9805a,trim:0xf4f0e4,curtain:0xb8342a}},{}),
 folk:`Sunny Whitlow|9 19|chest counter|afro glasses
hi: Reach right in. Up to the elbow. That's half of what you're paying for.|Hot? I never noticed. I stand next to this.
again: Second one's the one you taste.
chest: There's one down at the bottom I dropped in '46. Everybody has a go for it.
counter: Two at a nickel, and a penny back if I know your face.
self: I put the ice in at six. It comes from the other side of the ridge in a truck, and he drives it like it's a baby.
bye: Leave the bottle. It wants to come back.

Eugene|13 16|sip|short cap=d9cdb4
hi: Don't talk to me till I've got to the label.
again: Half way.
sip: You hold it on your neck first. You only get the one first.
bye: All right. Now I'm a person.

Lorraine Whitlow|7 21|stove sink table|bun up
hi: If you're here for a drink it's that side of the curtain. This side's soup.
again: No, it's hot. Everything this side is hot.
stove: He sells cold all day, and he comes in and he wants it boiling.
sink: Bottles. I do them with a brush and a song. It's always the same length of song.
table: I count caps. A penny a hundred, from a man who makes curtains out of them.
bye: Go and stand by the lid.`});
place('The Lundys, sheets out every Monday',{home:home({beds:1,style:{wall:0xd4dce0,floor:0xa08060,trim:0xf4f0e4,curtain:0xf0ead8}},{
  r0(H,r){beds(H,1,{quilt:0xf0ead8,w:1.25,made:true});const b=H.put('table',{w:1.4,d:.6});if(b){H.on(b,pile([0xf6f2e6,0xeae4d4],7),.25,.5);H.on(b,pile([0xf6f2e6,0xeae4d4],5),.6,.5);H.look(b,["Sheets, folded in four and in four again, with the corners like envelopes. They only own three pairs. They go round and round.","Under the pile there's a clothes peg with a face on it."]);H.post(b,'fold')}},
  r1(H,r){r.style=Object.assign({},r.style,{paper:undefined,wall:0xc9d4d4});const t=H.put(washtub,{say:["The wash room. A tub, a board, a wringer, and a window at just the height to see what the weather's thinking.","Blue in the water, a very little. That's how you get white."]});H.post(t,'tub');H.put('sink',{w:.8,d:.5,front:.4});H.put('toilet',{front:.1});H.put({w:.62,d:.4,h:1.15,wall:'any',front:.3,draw(T){for(const x of[.03,.54])T.box(x,x+.05,0,1.1,.12,.28,0x9a7a56,{f:'flrb'});T.bar([.05,.85,.2],[.57,.85,.2],.06,0xe6d8b0);T.bar([.05,.99,.2],[.57,.99,.2],.06,0xe6d8b0);T.bar([.6,.99,.2],[.72,.8,.2],.014,IR)}});H.put({w:2,d:.05,h:.9,o:{y:1.35},solid:false,wall:'any',draw(T){T.bar([0,.88,.03],[2,.88,.03],.007,0xc9b48a);for(let i=0;i<3;i++)T.box(.08+i*.64,.66+i*.64,.05,.88,.02,.035,mix(0xf6f2e6,1-i*.03),{f:'flrtu'})}});H.put('basin',{w:.4,d:.32,front:.1});return 1}}),
 folk:`Hedda Lundy|6 21|tub fold stove|long apron=f0ead8
hi: Is there dust on the road? Which way's it blowing?|Monday's Monday. If it's raining, it's still Monday.
again: Did anything go by? A herd? Then I've got till noon.
tub: Up, down, turn, and don't think about lunch.
fold: He takes that end and I take this one, and we walk up to each other. It's nearly a dance.
stove: Starch and gravy. I've labeled them.
self: You can see my sheets from the ridge. A driver told me. He said it looked like somebody was home.
bye: Go round the line, not under it.

Buck Lundy|18 22|table fold|short
hi: I've been told to stand here till I'm brushed off.
again: I'm still standing here.
table: I put my hand on one, once. In 1939. She's kept it.
fold: I hold the corners. I've got the best corners in the county, she says.
bye: Not that way, that's clean.`});
place('The motel with the pool',{style:{wall:0xe0c4a0,dado:0x3f8a8a,dh:.9,floor:0xb08a68,lay:'plain',trim:0xf4ecd8,curtain:0x3f8a8a},
 main(H,r){lit(H,r,{sc:0x3f8a8a,p:.85},3.6);const c=serve(H,[1.6,1.3],{c:0x3f8a8a,wall:'any',near:inn(r,.05,.3)},'mdesk');if(c){H.on(c,'till',.85,.5);H.on(c,drawIt(.12,.12,.1,T=>{T.cyl(.06,.06,0,.06,.055,0xc8a64f,{n:8,r2:.025})}),.4,.4);H.look(c,["The desk behind the first door. NO DIVING, says the sign, and NO COWS.","There's a jar of ear plugs. They're free on sale days."]);H.put(keysW,{w:.8,h:.6,nx:5,ny:2,y:1.2,gone:[4],near:c.pu(.8,-.6),c:0x3f8a8a});H.put(rocker,{near:c.pu(2.4,.5)})}const w0=H.walls().slice().sort((a,b)=>b.L-a.L);let f=null,k=0;for(const w of w0){let g=null;for(let i=0;i<6&&k<6;i++){const q=H.put('bed',{only:w,wall:'any',near:g?g.pu(2.2,1):inn(r,.95,.95),w:.95,d:1.85,quilt:0xd98b5a,made:true,c:0xe6dcc6,head:.75,front:.4,tries:50,under:1});if(!q)break;k++;f=f||q;H.put(part(1.9,2.1,0xe6d0b0),{only:w,wall:'any',near:q.pu(-.3,1),tries:20});const s=H.by(q,'stool',1,.12,{gap:.1})||H.by(q,'stool',3,.12,{gap:.1});if(s)H.on(s,'table lamp',.5,.5);H.put('board',{only:w,lines:[String(k+1)],w:.22,h:.24,y:1.75,near:q.pu(.4,0),c:0x3f8a8a});g=q}if(k>=6)break}r.B.t3k=k;if(f){H.post(f,'room2','seat');H.look(f,["Ten rooms in a row, and they're all this one. The same orange spread, the same lamp, the same picture of somewhere else.","Everybody who sleeps here says it's quiet. Then a truck goes by, and they say, except for that."])}H.put('picture',{kind:'sea'});H.put('picture',{kind:'sea'});H.put('picture',{kind:'sea'});H.put('armchair',{c:0x3f8a8a});H.put('plant');H.put({w:.9,d:.4,h:.9,wall:'any',front:.3,draw(T){for(let i=0;i<4;i++)T.box(.04,.86,.05+i*.2,.2+i*.2,.03,.37,[0xf0ead8,0x3f8a8a,0xf0ead8,0xe0b050][i],{f:'flrt'})}},{say:"Towels for the pool. One to a room, and there's a chart of which ones came back."})},
 home:home({beds:0,style:{wall:0xe0c4a0,floor:0xb08a68,trim:0xf4ecd8,curtain:0x3f8a8a}},{r1(H,r){const f=cubes(H,r,4,{wall:0xe6d0b0,q:[0xd98b5a],c:0xe6dcc6});H.look(f,["Seven, eight, nine, ten. The numbers run out where the asphalt does.","In ten there's a map of the stars pasted on the ceiling. The owner says he didn't. He hasn't taken it down."]);for(let i=0;i<4;i++)H.put('board',{lines:[String(7+i)],w:.22,h:.24,y:1.75,c:0x3f8a8a,wall:'any'});H.put('chair');H.put('table lamp',{y:.9,wall:'any'});H.put('picture',{kind:'sea'});return 1}}),
 folk:`Dolph Kettner|7 24|mdesk|short glasses scarf=3f8a8a
hi: Any room you like. Two's got the good shower and nine's got the good moon.|Pool's open. It's always open. It's only a pool.
again: Towel? ... No, that's seven's.
mdesk: They come in at midnight with their eyes like this, and they say, "How far is it?" I say, "This is it."
self: I dug it myself. Everybody said, what for? Then in August there were eleven people standing in it up to the neck, and nobody said a word.
bye: Leave it in the door. Everybody leaves it in the door.

Paulette|9 14|room2|tail apron=3f8a8a
hi: Don't sit, I've just done it. Oh, sit. I'll do it again.
again: Nine more.
room2: You can tell. That one slept on top of the covers with his boots on. That one sang.|They leave me a dime, or a book. I've read some things.
self: I've made four thousand beds and never slept in one with a number on it.
bye: Put the sign out. Either side, I don't look.

A salesman, asleep in his shoes|18.5 22|room2|short scarf=8a5a3a
hi: Is it Wednesday? It doesn't matter. Is it Ohio?
again: I was nearly gone.
room2: I've got a wife who thinks I'm in a nice hotel. It is nice. There's a pool.
bye: Mmm. Leave the light. No. Yes.`});
const dryer={w:.66,d:.9,h:1.6,front:.5,sit:[[.33,.42,.46]],draw(T){const c=T.o.c||0xc98f9a;T.box(.06,.6,.1,.46,.16,.7,c,{f:'flrbt',t:mix(c,1.1)});T.box(.06,.6,.46,.95,.08,.2,c,{f:'flrbt'});for(const x of[0,.58])T.box(x,x+.08,.46,.66,.14,.64,0xf0ead8,{f:'flrbt'});for(const x of[.1,.5])for(const z of[.2,.62])T.box(x,x+.05,0,.1,z,z+.05,ST,{f:'flrb'});T.bar([.33,.9,.06],[.33,1.42,.04],.022,ST);T.bar([.33,1.42,.04],[.33,1.42,.3],.022,ST);T.cyl(.33,.36,1.16,1.36,.21,0xd9dcd8,{n:11,cap:0});T.cyl(.33,.36,1.36,1.5,.21,0xd9dcd8,{n:11,r2:.08});T.box(.24,.42,1.24,1.3,.565,.575,0x3f6f7a,{f:'f'})}};
place('Coral Whitley, permanent waves',{style:{wall:0xe8c8c0,dado:0x6f9a98,dh:.95,floor:0xe6dcc6,floor2:0xc98f9a,lay:'check',trim:0xfaf2e6,curtain:0xf0e0d0},
 main(H,r){lit(H,r,{k:'flat',c:0xfff0e0});const a=H.put(dryer,{wall:'any',tries:40,say:["Two dryers, side by side, bolted to a board. The board goes on past the second one and has been sawn off.","You can't hear a thing under there, so that's where people say what they really think. Loudly."]}),b=H.put(dryer,{wall:'any',near:a?a.pu(1.2,.4):undefined,only:a?a.F:undefined,tries:40})||H.put(dryer,{wall:'any',tries:40});H.post(a,'dry1','seat');const c=H.put({w:.62,d:.7,h:1,front:.6,sit:[[.31,.4,.5]],draw(T){T.cyl(.31,.35,0,.05,.24,ST,{n:9});T.cyl(.31,.35,.05,.4,.05,ST,{n:6,cap:0});T.box(.08,.54,.4,.5,.12,.62,0x6f9a98,{f:'flrbt'});T.box(.09,.53,.5,.94,.06,.16,0x6f9a98,{f:'flrbt'})}},{d0:.5,wall:'any',tries:40});if(c)H.put('mirror',{only:c.F,near:c.pu(.31,-.5),w:.8,h:.85,y:1.05,wall:'any'});H.post(c,'curl');const t=H.put({w:.55,d:.4,h:1.15,wall:'any',front:.3,draw(T){for(const y of[.3,.62,.94])T.box(0,.55,y,y+.03,0,.4,0xf0ead8,{f:'flrt'});for(const x of[.01,.5])for(const z of[.01,.35])T.box(x,x+.04,0,.96,z,z+.04,0xf0ead8,{f:'flrb'});for(let j=0;j<3;j++)for(let i=0;i<6;i++)T.bar([.06+i*.08,.35+j*.32,.08],[.06+i*.08,.35+j*.32,.3],.022,[0xe08a98,0x6fa09a,0xf0c050][(i+j)%3])}},{say:"A trolley of curlers, pink, green and yellow. Pink is for hope, she says, green is for everyday, and yellow's for if it's raining at the wedding."});H.put('sink',{c:0x6f9a98});const s=fit(H,'bench',[1.4,1,.8],{front:.3,tries:40})||H.put('chair',{front:.2});H.on(s,'bookpile',.8,.5);H.post(s,'waitc','seat');H.put(photos,{w:.9,h:.7,nx:3,ny:2,y:1.2,say:"Six heads, from behind. She says anybody can take the front."});H.put('plant');H.put('clock');H.put('board',{lines:['SET','WAVE','LISTEN'],w:.6,h:.6,c:0xf0ead8});H.put('till',{solid:true,wall:'any'})},
 home:home({beds:1,style:{wall:0xe6d8c0,floor:0xa9805a,trim:0xfaf2e6,curtain:0x6f9a98}},{r1(H,r){const b=H.put('bed',{w:.8,d:1.8,quilt:0xe8b0b0,corner:1,front:0})||H.put(bedS,{quilt:0xe8b0b0,corner:1})}}),
 folk:`Coral Whitley|8.5 18|curl dry1|wild apron=6f9a98 scarf=e8b0b0
hi: Sit. Oh, honey. Who's been at you, the wind?|Under or over? It's a wave. It's one or the other.
again: It's holding! Look at that. You could stand a cup on it.
curl: Chin down. Count of forty. Don't think about anything damp.|She said, "Like the lady in the picture." The lady in the picture had a hundred and ten people and a fan.
dry1: Five minutes. It's the only quiet I get, it's so loud.
self: It lasts six weeks if you're calm. It lasts four if you've got boys.
bye: Don't wash it, don't sleep on it, and don't tell her what you paid.

Mrs. Moody|10 12|dry1 waitc|bun
hi: WHAT? I'M UNDER THE THING!
again: I SAID HE NEVER EVEN BID ON HER!
dry1: AND THEN HE SAYS IT'S THE COW'S BIRTHDAY!
waitc: I'm next. I'm just working out what I can say before I go under.
bye: WHAT?

Coral Whitley|19 22|stove sink table|short up
hi: Shop's shut. I've got my own hair on.
again: Don't look at it. Nobody does mine.
stove: One egg, waved.
sink: Blue comes off. Green you have to wait for.
table: I put my feet up, and I say all the things I've been told, out loud, to the salt. Then I've forgotten them.
bye: Night, honey. Wrap it up, there's a wind.`});
place('The bank manager, seven rooms',{home:home({beds:1,style:{wall:0xc9c0a4,floor:0x7a5238,trim:0xe6dcc6,curtain:0x4a5a4a,cornice:1},wood:0x5a3a28},{
  front(H,r){const d=H.put('desk',{w:1.4,d:.7,c:0x5a3a28,say:["The desk at home. It's the same as the desk at the bank, one size down.","A letter that begins \"I regret\", and nineteen that began \"I regret\", in the basket."]});if(d){H.on(d,'papers',.3,.5);H.on(d,'table lamp',.85,.3);H.post(d,'hdesk')}H.put('sofa',{w:1.8,c:0x4a5a4a});const c=H.put('armchair',{c:0x6a3a2f});H.post(c,'chair1','seat');H.put('bookcase',{full:1,c:0x5a3a28,h:1.9});H.put('fireplace',{lit:0});H.put('clock');H.put('picture',{kind:'face',c:0xc8a64f,w:.6,h:.75});H.mid('rug',{c:0x4a5a4a,w:2,d:1.3});H.put('floor lamp');H.put('plant');return 1},
  front1(H,r,u){u.w.beds=0;const t=H.mid({w:.9,d:.9,h:1.6,draw(T){for(let i=0;i<3;i++)T.bar([.45,.95,.45],[.45+Math.cos(i*2.09)*.4,0,.45+Math.sin(i*2.09)*.4],.022,0x7a5238);T.cyl(.45,.45,.93,1.03,.05,0xc8a64f,{n:7});T.bar([.28,.92,.2],[.62,1.5,.78],.055,0xc8a64f);T.bar([.6,1.46,.75],[.68,1.6,.9],.075,0xb08d57);T.bar([.24,.84,.13],[.29,.93,.22],.03,0x3a3a40)}},{gap:.4,center:1,say:["A telescope. Officially it's for Saturn.","It's pointing down, a little. If you put your eye to it there's a porch, and a lamp, and somebody laughing with their hat on the table.","There's a notebook. \"Clear. Ring visible.\" \"Clear.\" \"Clear. Lights on at Opal's 3.58.\""]});H.post(t,'telescope');H.put('chair');H.put(mapW,{w:1.2,h:1,c:0x2f3a4f,n:0,lines:[],pins:Array.from({length:24},()=>[H.rr(.05,.95),H.rr(.05,.95),0xf0e6b0])});H.put('bookcase');H.put('desk');H.put(fan,{y:1.2,wall:'any'});return 1},
  front21(H,r,u){u.w.beds=1},mid1(H,r){H.put('sofa');H.put('piano',{c:0x2a2426});H.put('armchair');H.put('bookcase')}}),
 folk:`Mr. Thaddeus Crane|18 23.8|telescope hdesk chair1|short glasses scarf=4a5a4a
hi: The bank's closed. ... Forgive me. Habit. Do come in.|If it's about the note, it's the first of the month. If it's about Saturn, it's upstairs.
again: You've come back. They don't, as a rule, to the house.
telescope: There's a dance on. You can see the feet, under the grange door. I couldn't say whose.|The rings are quite clear. Nobody's ever asked to look.
hdesk: I wrote yes, tonight. One yes. It took me longer than the others.
chair1: Seven rooms. I've sat in all of them.
self: They cross the street, you know. Very politely. I'd cross it, too.
bye: Good night. Mind the... no, there's nothing there.

Mrs. Peel|8 16|stove sink table|bun apron=e6dcc6
hi: He's at the bank, and I'm at the silver. Wipe your feet for one of us.
again: I've done four rooms. He uses one.
stove: A chop. I leave it under a plate. He writes "thank you" on the pad, every night, with the date.
sink: One cup, one plate, one fork. I wash them and I put them away so there's something in the cupboard.
table: I have my lunch here with the wireless. We've a nice time.
bye: Front door, please. It never gets used.`});
const cradle={w:.95,d:.55,h:.75,front:.3,draw(T){const c=0xb08657;for(const x of[.12,.77]){for(let i=0;i<4;i++){const a=i/4*2-1,b=(i+1)/4*2-1;T.bar([x+.03,.03+a*a*.08,.275+a*.27],[x+.03,.03+b*b*.08,.275+b*.27],.018,c)}}T.box(.03,.92,.12,.46,.06,.49,c,{t:0xf0ead8});T.box(.03,.3,.46,.75,.06,.1,c,{f:'fbtl'});T.box(.03,.07,.46,.75,.06,.49,c,{f:'lrt'});T.box(.03,.3,.72,.76,.04,.51,mix(c,1.1),{f:'flrtu'});T.box(.36,.88,.46,.5,.1,.45,T.o.q||0xe0b050,{f:'flrt'});T.ball(.22,.5,.275,.075,0xc98f6a,{n:7,m:5})}};
place('The Eubankses',{style:{wall:0xd9c8a0,floor:0xa07a52,lay:'boards',trim:0xf0e8d4,curtain:0xe0b050},
 main(H,r){lit(H,r);const b=beds(H,1,{quilt:0x3f6f7a,w:1.2,patch:1})[0];const c=(b&&H.by(b,cradle,1,.75,{gap:.15}))||H.put(cradle,{wall:'any',near:b?b.pu(.6,2.4):undefined});H.look(c,["A cradle. It's been rocked by somebody's foot so long that there's a dull place on the rocker.","He's asleep with his arms up, like a man being robbed."]);H.post(c,'cradle')||H.post(b,'cradle','seat');const s=H.put(potstove,{top:2.7,kettle:1});H.post(s,'cook');H.put('sink',{w:.75});const t=setT(H,'table',{w:.95,d:.66,gap:.3},[0,2]);if(t){H.on(t,'plate',.3,.5);H.on(t,'jar',.7,.4);H.post(t.ch[0],'meal','seat');H.look(t,"A list, held down by the sugar: names. Fourteen of them, and all but two crossed out, and one of those is the dog's.")}H.put({w:1.3,d:.05,h:.6,o:{y:1.6},solid:false,wall:'any',draw(T){T.bar([0,.58,.03],[1.3,.58,.03],.006,0xc9b48a);for(let i=0;i<6;i++)T.box(.05+i*.21,.2+i*.21,.2,.58,.02,.03,i%2?0xf0ead8:0xe6d8c0,{f:'f'})}});H.put('dresser',{w:.75});H.put('radio',{y:1.3,wall:'any'});H.mid('rug')},
 folk:`Tess Eubanks|0 24|cradle cook meal|long
hi: Shh. ... No, it's all right, he sleeps through trucks. It's whispering that wakes him.
again: Still down. That's an hour and ten.
cradle: I can stop my foot now. I can. I'll just give it one more.
cook: I've warmed this three times. I'm going to drink it cold and say I meant to.
meal: He looks like my father, and nobody's going to say so.
self: You think you'll never be on time again, and then it turns out nobody was waiting.
bye: Pull it to with the handle turned.

Dale Eubanks|17.5 24|meal cradle|short cap=c9a040
hi: Have you held one? I hadn't. It's like carrying a full pan.
again: He grabbed my thumb. He's got a grip on him. He'll be a mechanic.
meal: We'd settled on Otis, and then we met Otis.
cradle: I tell him what I did all day. It's a good story when you tell it quiet.
bye: Take it slow over the boards. That one, and that one.`});
place('The surveyor',{style:{wall:0xdcc8a0,floor:0x9a6a4a,lay:'tile',trim:0x6a4a34},
 main(H,r){lit(H,r,{sc:0x4a6a5a},3.4);const t=H.mid({w:2.4,d:.85,h:.92,draw(T){const c=0x8a5a3a;T.box(0,2.4,.86,.92,0,.85,c,{f:'flrbtu',t:0xa87850});for(const x of[.08,1.15,2.22])for(const z of[.08,.67])T.box(x,x+.1,0,.86,z,z+.1,mix(c,.8),{f:'flrb'});T.box(.15,1.7,.922,.926,.08,.76,0xf0e4c4,{f:'t'});const L=(a,b,k)=>T.bar([a[0],.93,a[1]],[b[0],.93,b[1]],.004,k);L([.2,.5],[1.65,.3],0x8a4a38);L([.8,.1],[1.0,.74],0x8a4a38);for(let i=0;i<5;i++)L([.3+i*.25,.15],[.32+i*.25,.45],0x7a9aa0);T.box(1.0,1.03,.927,.95,.42,.45,0xb0302a,{f:'flrt'});for(const[x,z]of[[.15,.08],[1.62,.08],[.15,.7]])T.box(x,x+.09,.926,.97,z,z+.07,0x7a7468,{f:'flrt'});for(let i=0;i<4;i++)T.bar([1.85,.95+(i>2?.06:0),.15+(i%3)*.08],[2.3,.95+(i>2?.06:0),.18+(i%3)*.08],.032,0xf0e4c4)}},{along:'u',center:1,gap:.5,say:["A long table, and the town on it, in ink, held flat with stones. He's drawn every fence. He's drawn the dog.","The old sheet underneath is of a city by the sea. There's a street on it that he's inked in very neatly, with a small house, and no name.","A pencil line goes off the edge and on across the table a little way."]});H.post(t,'draw');H.put(mapW,{w:1.6,h:1.1,n:7,pins:[[.4,.5]]});H.put(mapW,{w:1.1,h:.9,n:4,c:0xd9e0c8,lines:[[.1,.1,.9,.9],[.1,.9,.9,.4]]});const h=H.put('rack',{w:1.1,rows:5,h:1.8,fill(T,x0,x1,y,z0,z1,hm){for(let j=0;j<2;j++)for(let x=x0+.04;x<x1-.04;x+=.09)if(T.R()<.85)T.box(x-.034,x+.034,y+j*.08,y+j*.08+.07,z0,z1-T.R()*.05,mix(0xf0e4c4,T.rr(.85,1.05)),{f:'flrt'})}});H.post(h,'rolls');H.put({w:.8,d:.8,h:1.5,wall:'any',corner:1,front:.2,draw(T){for(let i=0;i<3;i++)T.bar([.4,1.15,.4],[.4+Math.cos(i*2.09+.5)*.34,0,.4+Math.sin(i*2.09+.5)*.34],.02,0xb08657);T.cyl(.4,.4,1.13,1.2,.07,0xc8a64f,{n:8});T.box(.34,.46,1.2,1.34,.34,.46,0x3a4a4a,{f:'flrbt'});T.bar([.22,1.32,.4],[.6,1.32,.4],.03,0xc8a64f)}},{say:"The instrument. It's looked at more nothing than any other eye in the state, he says, and it's never blinked."});const s=beds(H,1,{quilt:0x4a6a5a,w:.78});H.post(H.put('stove',{w:.55,d:.5}),'cook');H.put('sink',{w:.7,d:.48});H.put('stool');H.put('clock')},
 home:home({beds:0,style:{wall:0xdcc8a0,floor:0x9a6a4a,trim:0x6a4a34}},{r1(H,r){H.put('shelf',{hold:'books'});H.put('coats',{w:.7});H.put(boots,{n:3});H.put('shelf',{hold:'jars'});return 1}}),
 folk:`Mr. Hollander|8 21|draw rolls cook|beard glasses
hi: Don't lean on the north. It's still wet.|Where are you, exactly? ... No, exactly.
again: You're about four feet east of where I had you.
draw: The road's not where the road says. It's been creeping over since the wagons. I draw it where it is, and then I get letters.
rolls: That's a lake. It's not there now. I don't throw them out, it might come back.
cook: Beans. Three point one miles of beans, end to end. I worked it out one winter.
self: When I was a boy I drew a street with our house on it. We didn't have a house. I got the gate right.
bye: Bear left. It's two degrees, but you'll feel it.`});
place('The Threadgills, a dog on every step',{home:home({beds:1,style:{wall:0xcdc0a0,floor:0x8a7458,trim:0x6a5a44,curtain:0x8a3f34}},{
  r0(H,r){const L=[];for(let i=0;i<4;i++){const d=H.mid(dog,{gap:0,sit:i===1?1:0,c:DOG[i+1],patch:i===2?0x4a3a30:undefined});if(d)L.push(d)}H.look(L[0],["This is Monday. There's one for every day, and an extra, called Holiday.","They've each got a step, and when it's too hot they've each got a board. He's on his board."]);H.look(L[2],"Thursday. He doesn't like Friday. They've been put at opposite ends of the week.");const f=H.put('fireplace',{c:0x9a8a74,lit:0,wall:'any',front:.4,tries:50,say:"He built it from stones out of the field, one for every time he hit one with the plow. It took a season."});H.put({w:1.3,d:.4,h:.16,wall:'any',front:.2,solid:false,draw(T){for(let i=0;i<4;i++)T.cyl(.18+i*.31,.2,0,.1,.12,[0xb0584a,0x3f6f7a,0xc8a64f,0x6a7f4a][i],{n:9,r2:.14,t:0x7a5a3a})}},{say:"Bowls. They all eat out of the third one."})},
  r1(H,r){H.mid(dog,{gap:0,c:0xd9cdb4,say:"Under the bed there's a tail. That's Sunday. He's resting."})},r2(H,r){H.mid(dog,{gap:0,c:0x8a5a3a})}}),
 folk:`Vester Threadgill|6 21|table stove sofa|beard cap=6a5a44
hi: They won't hurt you. They'll sit on you.|That's Tuesday, Tuesday, get down, that's Wednesday, he's all right.
again: They know you now. That's hair for life.
stove: That's theirs. This is mine. I've had theirs. It was better.
table: I count tails before I shut the door. Eight. There's seven dogs. One's visiting.
sofa: I don't sit on it, I get let on.
self: The first one was here when I bought it. He came with the step.
bye: Walk, don't run. If you run it's a parade.

Lou Threadgill|7 22|sink sofa|tail
hi: Do you want one? I'm not joking. Take the brown one.
again: You didn't take the brown one.
sink: This one's soup and this one's flea powder. I've got to remember that.
sofa: I came with a cat. She lives at the Haskells' now.
bye: Look behind you before you shut the gate.`});
place('Nobody, since the spring',{home:home({beds:0,style:{wall:0xe6cfa8,floor:0xa06c4a,lay:'tile',trim:0x7a5236,curtain:undefined,blind:undefined,paper:undefined}},{'*':(H,r,u)=>{r.style=Object.assign({},r.style,{lay:'tile',floor:0xa06c4a,curtain:undefined,blind:undefined,paper:undefined,wall:0xe6cfa8});if(once(u,'n')){const n=H.put({w:.12,d:.08,h:.12,o:{y:1.55},solid:false,wall:'any',draw(T){T.bar([.06,.05,.0],[.06,.065,.07],.006,0x5a5a5e)}},{say:["A nail. Round it there's a square of wall that's a lighter color, about the size of a small picture.","The floor's been swept, and then somebody's walked backwards out of the door, sweeping."]});H.put({w:.7,d:.02,h:.5,o:{y:.9},solid:false,wall:'win',under:1,draw(){}},{say:"Six dead flies on the sill and one live one. You can hear the clock in the house across the road."})}else H.look(H.mid({w:.7,d:.5,h:.01,solid:false,draw(T){for(const[x,z]of[[.05,.05],[.6,.05],[.05,.42],[.6,.42]])T.box(x,x+.05,.004,.006,z,z+.05,0x7a4e34,{f:'t'})}},{gap:0}),"Four small dents in the floor, where something heavy stood for a long time.");return 1}}),folk:[]});
const sdesk={w:.62,d:.72,h:.72,front:0,c:[0x9a6a42,0xa87848],solid:[[0,.62,0,.72,0,.68]],sit:[[.31,.16,.4]],draw(T){const s=T.o.s||1,c=T.o.c,g=IR;T.box(.12,.5,.36*s,.4*s,.02,.3,c,{f:'flrbtu'});T.box(.12,.5,.42*s,.72*s,.0,.03,c,{f:'flrbt'});for(const x of[.1,.48]){T.box(x,x+.04,0,.4*s,.12,.17,g,{f:'flrb'});T.box(x,x+.04,0,.62*s,.58,.63,g,{f:'flrb'});T.box(x,x+.04,0,.04,.12,.63,g,{f:'lrt'})}T.face([[.04,.6*s,.42],[.58,.6*s,.42],[.58,.66*s,.72],[.04,.66*s,.72]],[0,1,-.2],mix(c,1.1));T.box(.04,.58,.52*s,.6*s,.42,.72,c,{f:'flrb'})}};
place('The school, two rooms and a bell',{style:{wall:0xe6dfc8,dado:0x7a8a6a,dh:1,floor:0x9a7048,lay:'boards',trim:0x5a4a38},
 main(H,r){lit(H,r,{sc:0xf0ead8,p:.9},4.6);const[u0,u1,v0,v1]=r.bb,al=(u1-u0)>(v1-v0),mx=(u0+u1)/2,my=(v0+v1)/2;const s=H.mid({...potstove},{at:[mx,my],gap:.5,top:3.4,kettle:0,say:["The stove, in between. The little ones get the front of it and the big ones get the back, and it's been measured.","Eleven mittens on the rail. It's September."]});H.post(s,'stove1');const LE_=T=>{T.box(0,T.w,0,T.h,0,.03,0x8a5f42,{f:'flrtu'});T.box(.05,T.w-.05,.05,T.h-.05,.03,.032,0x2f4a42,{f:'f'})};const ends=H.walls().filter(w=>al?Math.abs(w.nu)>.9:Math.abs(w.nv)>.9);const lo=ends.find(w=>al?w.u<mx:w.v<my),hi=ends.find(w=>w!==lo);
  const bl=(w,t,say,big)=>w&&H.put({w:2.6,d:.05,h:1.1,o:{y:.95},solid:false,wall:'any',draw(T){LE_(T);t.forEach((q,i)=>T.text(.18,.82-i*.27,.034,big,q,0xf0ead8))}},{only:w,tries:40,center:1,say})||H.mid({w:1.9,d:.5,h:1.95,draw(T){for(const x of[.1,1.74])for(const z of[0,.44])T.bar([x+.03,1.0,.22],[x+.03,0,z+.03],.025,0x8a5f42);T.box(0,1.9,.8,1.9,.2,.26,0x8a5f42,{f:'flrbtu'});T.box(.05,1.85,.85,1.85,.261,.263,0x2f4a42,{f:'f'});t.forEach((q,i)=>T.text(.14,1.62-i*.25,.266,Math.min(big,.03),q,0xf0ead8))}},{along:al?'v':'u',turn:(al?w===lo:w!==lo)?1:-1,gap:.1,at:al?[w.u+w.nu*.5,my]:[mx,w.v+w.nv*.5],say});
  bl(lo,['A B C D','CAT. HAT. RAT','WE SAW A MULE'],["Chalk, big. WE SAW A MULE. Under it there's a drawing of what they saw, and it isn't a mule.","The S's go both ways. She's given a star for each kind."],.032);bl(hi,['7 X 8 = 56','A TRUCK LEAVES AT FOUR','A SECOND TRUCK LEAVES'],["A truck leaves at four and a second truck leaves at half past. Somebody's written the answer: they've both stopped at Opal's.","It's been marked correct."],.022);
  for(const side of[0,1])for(let j=0;j<4;j++){const k=side?1:.8,a=side?1-(.17+j*.075):.17+j*.075,W3=(al?v1-v0:u1-u0)*.66;const q=H.mid({w:W3,d:.72,h:side?.72:.58,c:[0x9a6a42,0xa87848],solid:(w)=>[0,1,2].map(i=>[w*(i+.5)/3-.31,w*(i+.5)/3+.31,0,.72,0,.68*k]),sit:(w)=>[0,1,2].map(i=>[w*(i+.5)/3,.16,.4*k]),draw(T){for(let i=0;i<3;i++)T.thing(sdesk,T.w*(i+.5)/3,.36,0,{s:k,c:T.o.c});for(let i=0;i<3;i++)if(!side&&(i+j)%2)T.box(T.w*(i+.5)/3-.1,T.w*(i+.5)/3+.1,.66*k-.02,.66*k+.005,.5,.64,T.pick(BOOK),{f:'flrt',t:0xf6efda})}},{along:al?'v':'u',turn:side?1:-1,gap:.04,at:al?[LE(u0,u1,a),my]:[mx,LE(v0,v1,a)]});if(q&&j===1){H.post(q,side?'big':'small','seat',{i:1});if(side)H.look(q,"Carved in the lid: WADE. HOYT. TATE M. (that one's got serifs). And a heart with only one name in it.")}}
  for(const[a,k]of[[.06,'teachA'],[.94,'teachB']]){const d=H.put('desk',{w:1.1,near:al?[LE(u0,u1,a),my]:[mx,LE(v0,v1,a)],wall:'any'});if(d){H.on(d,'papers',.3,.5);H.on(d,'jar',.85,.4);H.post(d,k)}}H.put({w:.5,d:.5,h:1.1,wall:'any',draw(T){T.cyl(.25,.25,0,.04,.16,0x5a4030,{n:8});T.bar([.25,.04,.25],[.25,.5,.25],.02,0x5a4030);T.ball(.25,.76,.25,.24,0x5a8aa0,{n:10,m:7});ring(T,.25,.76,.25,.27,.012,0xc8a64f,12)}},{say:"A globe. This town isn't on it. Somebody's put it on, in ink, and a bit too big."});H.put('bookcase');H.put('bookcase');H.put('coats',{w:1.8,full:.5});H.put(crock);H.put('clock');H.put({w:.3,d:.06,h:Math.min(2.2,r.h-1.2),o:{y:1.1},solid:false,wall:'any',draw(T){T.bar([.15,T.h,.03],[.15,.12,.03],.014,0xc9b48a);T.ball(.15,.1,.03,.045,0xb89f74,{n:6,m:4})}},{say:"The bell rope. The knot at the end's been let down for the small ones, so they can all say they've rung it."});H.put(photos,{w:.9,h:.5,y:1.5})},
 side(H,r){H.light({k:'bulb'});H.put('coats',{w:1.6,full:.8});H.put('coats',{w:1.2,full:.6});H.put('shoes',{n:5,w:1.4});H.put('bench',{w:1.2});H.put({w:1.5,d:.25,h:.2,o:{y:1.6},solid:false,wall:'any',draw(T){T.box(0,1.5,0,.03,0,.25,0x8a6a4a,{f:'flrtu'});for(let i=0;i<7;i++){const c=T.pick(PAINT);T.cyl(.12+i*.21,.12,.03,.17,.075,c,{n:8});T.bar([.05+i*.21,.17,.12],[.19+i*.21,.17,.12],.008,IR)}}},{say:"Lunch pails. One's been swapped, and they'll find out at noon."});H.put(bucket,{wall:'any'})},
 store(H,r){H.light({k:'bulb',p:.7});H.put('rack',{w:1.2,rows:5,fill:(T,x0,x1,y,z0,z1,h)=>I.books(T,x0,x1,y,z0,z1,h,.9)});H.put(bales,{w:.95,nx:1,nz:1,ny:1,d:.46,h:.42});H.put({w:1,d:.6,h:.7,wall:'any',front:.3,draw(T){for(let j=0;j<4;j++)for(let i=0;i<3;i++)T.box(.03+i*.32,.33+i*.32,j*.16,j*.16+.14,.03,.55,mix(0x8a6a4a,T.rr(.85,1.1)),{f:'flrt'})}},{say:"Firewood. Whoever's late carries it in. It's stacked very high for a town where nobody's late."});H.put('box');H.put('broom');H.put({w:.5,d:.4,h:1,wall:'any',front:.2,draw(T){T.box(0,.5,0,.5,0,.4,0xb89868,{f:'flrt'});T.bar([.1,.3,.2],[.4,1.0,.1],.03,0xf0ead8);T.ball(.3,.6,.25,.09,0xb0483a,{n:7,m:5});T.bar([.42,.3,.2],[.2,.9,.12],.02,0xb08657)}},{say:"A bat, a ball, a crown of tin foil, and three beards on elastic."})},
 folk:`Miss Alma Reyes|7.5 16|teachA stove1|long scarf=e0b050
hi: We've a visitor. What do we say? ... They say good morning. You say it back.|Shh. We're being mice.
again: Children, it's the same visitor.
teachA: He's written "I love my dog" eleven times. I'd only asked for five.
stove1: They lose a mitten each. By spring they've got one that nearly matches.
self: I came for a term. The bell rope was too high for them, so I let it down. And then you've done something, you see, and you stay.
bye: Wave. No, with one hand, Junie.

Mr. Gideon Strong|7.5 16|teachB stove1|afro glasses
hi: Sit at the back, it's where you'll learn the most. I always did.
again: You've missed fractions. Everybody would like to have missed fractions.
teachB: Two trucks. They tell me it depends on who's driving. They're right. I took it out of the book.
stove1: She had it an inch her way. I had it an inch mine.
self: They go off after a sale day with a ten dollar note, and in October they're back, and they've forgotten what a verb is.
bye: Shut it softly. If it bangs, they think it's three o'clock.

Chuy|8.5 15|big|short
hi: You can have the answer to four. I haven't got the answer to five.
again: Is it three yet?
big: If the first truck's got melons he's not stopping at all.
bye: You can just walk out? Just like that?

Pearl Ann|8.5 15|small|tail
hi: I can write my name. It's Pearl. The Ann's for tomorrow.
again: I did the A.
small: This is a cat. It's only got the front.
bye: Bye. I'm not supposed to talk.`});
place("The teachers' house",{home:home({beds:1,style:{wall:0xdcd4bc,floor:0xa07a54,trim:0xf0e8d4,curtain:0xe0b050}},{
  r0(H,r){const t=H.put('desk',{w:1.3});if(t){H.on(t,'bookpile',.2,.5,{n:7});H.on(t,'papers',.6,.5,{n:6,say:["Forty two essays on What I Did. Thirty eight say \"nothing\", and one's eleven pages.","The red pencil's down to an inch. There's a drawer full of inches."]});H.post(t,'marking')}H.put('bookcase',{full:1});H.put('bookcase',{full:1});H.put('board',{lines:['BATH','ALMA 6','GIDEON 6.20','MISS P  7','COOK  NEVER'],w:.9,h:1,say:"One bath, four rooms. It's in chalk because they can't help it."});H.put(rocker)},
  r3(H,r,u){H.put(trunk)}}),
 folk:`Mr. Gideon Strong|17 22|marking table sofa|afro glasses
hi: Come in. If you've got a sentence with no mistakes in it, say it. I need one.
again: That'll do. That was nearly it.
marking: "My father went to the sale and came back." That's the whole of it. It's rather good.
table: She takes the crusts and I take the middles. We've never discussed it.
sofa: Six thirty. Somebody's in the bath who isn't on the list.
bye: "Good night" is two words. You'd be surprised.

Miss Alma Reyes|17 22|table sofa stove|long scarf=e0b050
hi: I've still got my school voice on. Give it a minute.
again: There, it's gone. Hello.
stove: I count them into the pot. One, two, three potatoes, hands in laps.
table: I cut out thirty paper horses tonight, and I'm good at the front half.
sofa: You sit down and there's chalk. You get up and there's you, in chalk.
self: I teach them "the sea". They ask how big. I say, like this, but it moves. They look out of the window for a long time.
bye: Mind how you go. Hold hands at the road. ... Sorry.`});
place('The Mayhews, turkeys',{home:home({beds:1,style:{wall:0xe0d0a8,floor:0x9a7450,trim:0xf0e8d4,curtain:0x8a4a34}},{
  mid(H,r){const s=H.put('sink',{w:2,d:.7,c:0x8a9a8a,tries:40,say:["A wide sink. Two people and a turkey can stand at it.","There's a line of nicks along the edge, one for each November."]});H.post(s,'sink');H.post(H.put(range,{w:1.2}),'stove');const t=setT(H,longT(2.2),{gap:.5},[[0,.2],[0,.5],[0,.8],[2,.35],[2,.7]]);if(t){H.on(t,'crate',.25,.5,{w:.5,d:.36,h:.14,open:1,fill:0xe6d4b0});H.on(t,'plate',.7,.5);H.post(t.ch[0],'table','seat')}H.put('fridge');H.put('rack',{w:1.2,fill:jars([0xb0302a,0xc9a040,0x8a3f5a])});H.put(boots,{n:5,grow:1});H.put('counter',{w:1.6});H.put('clock');H.put('calendar',{say:"The calendar. It's blank from January to October, and then there isn't room to write."});H.put('coats',{w:1.2});return 1},
  front(H,r){const t=H.mid(turkey,{gap:0,say:["A turkey, indoors. She's called Governor and she's not for anybody.","She's got her own chair. She looks at yours."]});H.put('picture',{kind:'field'});H.put('board',{lines:['WHOLE','HALF','NO NAMES'],w:.8,h:.7,say:"NO NAMES is for the children."});H.put('sofa',{w:1.8});H.put('piano')},
  mid1(H,r){const f=[];for(let i=0;i<5;i++){const q=H.put('sack',{c:0xf0ead8,h:.85,fill:0xe6e0d0,front:0,wall:'any'});if(q)f.push(q)}H.look(f[0],["Feathers, in sacks. You think they'll be light, and one is, and five isn't.","Pillows for half the county. If you sleep badly here, it's a Mayhew you're lying on."]);H.mid({w:1.4,d:1,h:.02,solid:false,draw(T){for(let i=0;i<14;i++){const x=T.rr(.1,1.3),z=T.rr(.1,.9),a=T.R()*3;T.face([[x,.006+i*.0004,z],[x+Math.cos(a)*.06,.006+i*.0004,z+Math.sin(a)*.06-.015],[x+Math.cos(a)*.14,.006+i*.0004,z+Math.sin(a)*.14],[x+Math.cos(a)*.06,.006+i*.0004,z+Math.sin(a)*.06+.02]],[0,1,0],T.pick([0xf0ead8,0x8a6a4a,0x5a4a3a]))}}},{gap:0});H.put('sewing table');H.put('rack',{w:1.2,fill:cloths([0xf0ead8,0xe6dcc6,0xc9d8dc])});H.put('chair');return 1}}),
 folk:`Clara Mayhew|5.5 21.5|sink stove table|tail apron=8a4a34
hi: Watch where you tread, that's Governor. She's got the right of way.|Is it about November? It's always about November.
again: She's letting you stay. That's unusual.
sink: Up to the elbows, and I'm singing, and she sits there and listens. She thinks it's about somebody else.
stove: Macaroni. We don't eat turkey. You wouldn't either.
table: Two hundred and twelve orders, and they all say "about fourteen pounds". I've never met a turkey that was about anything.
self: They follow you. You walk to the mailbox and it's like being the mayor.
bye: Shut it behind you, or you'll have company.

Ward Mayhew|6 9|table sink|beard cap=8a4a34
hi: Thunder. That's what gets them. A truck backfires and they all have to have a think about it.
again: They've had the think. They're fine.
table: You talk low, and you walk like you've forgotten something.
sink: Got one in the hand. She didn't mean it.
bye: If they come at you, gobble. No. Don't. They like that.`});
const turkey={w:.62,d:.44,h:.66,solid:false,draw(T){const c=0x5a4636;for(const z of[.17,.27])T.bar([.3,0,z],[.3,.2,z],.012,0xc98a5a);T.ball(.3,.33,.22,.17,c,{n:8,m:5,sy:.85});for(let i=0;i<7;i++){const a=.5+i*.36;T.face([[.16,.32,.22],[.12+Math.cos(a+1.57)*.02,.36+Math.sin(a)*.3,.22+Math.cos(a)*.24-.03],[.1,.38+Math.sin(a)*.32,.22+Math.cos(a)*.26],[.12,.36+Math.sin(a)*.3,.22+Math.cos(a)*.24+.03]],[1,.1,0],i%2?0x8a6a4a:0x4a3a2c);T.face([[.158,.32,.22],[.118,.36+Math.sin(a)*.3,.22+Math.cos(a)*.24-.03],[.098,.38+Math.sin(a)*.32,.22+Math.cos(a)*.26],[.118,.36+Math.sin(a)*.3,.22+Math.cos(a)*.24+.03]],[-1,.1,0],0x6a5440)}T.bar([.42,.38,.22],[.5,.58,.22],.028,0xb06a60);T.ball(.52,.6,.22,.038,0x8a9ab0,{n:6,m:4});T.box(.545,.59,.585,.605,.21,.23,0xe0b050);T.bar([.53,.57,.24],[.54,.47,.245],.012,0xb0302a)}};
/* ================= the last streets: 917 to 921 ================= */
place('The Crandalls',{home:home({beds:1,style:{wall:0xd4ccb0,floor:0x9a7a54,trim:0xf0e8d4,curtain:0x6a7f9a},drawings:1},{
  r0(H,r,u){lit(H,r);const d=H.put('dresser',{w:1.1,c:0x6a4535});if(d)H.on(d,drawIt(.26,.26,.36,T=>{T.cyl(.13,.13,0,.28,.11,0xc4d8d4,{n:10,cap:0});for(let i=0;i<26;i++){const a=i*2.4,q=.03+(i%3)*.028;T.ball(.13+Math.cos(a)*q,.03+(i/26)*.2,.13+Math.sin(a)*q,.02,T.pick([0xb0302a,0x3f6f9a,0x3f7a4a,0xe0b050,0xf0ead8,0x6a4a7a]),{n:5,m:3})}T.cyl(.13,.13,.28,.33,.09,0xb8bcb8,{n:9})}),.3,.5,{say:["A jar of marbles. It's one marble for each year, since 1883, and nobody's allowed to play with them, and there's a cracked one, so somebody did.","The blue one at the very bottom's clay."]});
   const g=H.mid({w:1.3,d:1.3,h:.03,solid:false,draw(T){for(let i=0;i<20;i++){const a=i*TAU/20;T.box(.65+Math.cos(a)*.55-.03,.65+Math.cos(a)*.55+.03,.002,.004,.65+Math.sin(a)*.55-.03,.65+Math.sin(a)*.55+.03,0xf0ead8,{f:'t'})}for(let i=0;i<9;i++)T.ball(.45+T.R()*.4,.02,.45+T.R()*.4,.02,T.pick([0xb0302a,0x3f6f9a,0x3f7a4a,0xe0b050]),{n:5,m:3})}},{gap:0,at:inn(r,.35,.5),say:["A ring in chalk on the boards. Somebody's shooter's still in there, a red one, and there's a line of toe marks.","The house is very long, and the floor runs a little downhill to the east. They all know where to look."]});H.post(inn(r,.35,.78),'ringc','front',{f:inn(r,.35,.5)});H.put('piano');H.put('sofa',{w:1.8,c:0x6a7f9a});H.put('bench',{w:1.6});H.put(rocker);H.put('sewing table');H.put('bookcase');H.put('workbench',{w:1.4});H.put(potstove,{top:2.6});H.put(boots,{n:4,grow:1});H.put('coats',{w:1.4,full:.7});H.put('picture');H.put(photos,{w:1.4,h:.6,y:1.2});H.mid('rug',{at:inn(r,.75,.5)});setT(H,'round table',{w:.8,at:inn(r,.8,.5)},[1,3])},
  r1(H,r,u){u.w.beds=3;lit(H,r);H.put('wardrobe');H.put(trunk)},top(H,r,u){u.w.beds=1;H.put('box');H.put('box');H.put(trunk)}}),
 folk:`Pop Crandall|14 21|table ringc|short old
hi: Mind the ring! ... No, you're all right, you only killed one.
again: It's all downhill to the end room. If you drop a pea in the kitchen it's there before you are.
ringc: Knuckle down. That's not a saying. Look. Knuckle, down.
table: I sat at the barber's till noon. Clyde Moody's wife is under the dryer. That's all there is.
self: My father put one in every New Year's Eve. He never said why. He'd hold it up to the lamp first.
bye: Walk uphill and you'll find the door.

Netta Crandall|6 22|stove sink sofa|bun apron=6a7f9a
hi: I'll be with you in a minute, I'm at the other end.
again: I'm at this end now.
stove: You need roller skates. I put the coffee on, and I set off, and it's cold when I get there.
sink: There's always one in the plug hole. It's green, usually.
sofa: They kept adding a room when there was a baby. Then there weren't any more babies, and it stopped.
bye: That way. Keep going. A bit more.

Skip|15 19|ringc|wild
hi: Keepsies or friendlies?
again: You owe me a cat's eye. I'm only saying.
ringc: See that red one? That's my grandpa's best, and he's not getting it back.
bye: Bring your own next time.`});
place('The midwife and the undertaker, married',{home:home({beds:0,style:{wall:0xe6d8bc,floor:0x9a6e4c,lay:'tile',trim:0x7a5a40,curtain:0xf0ead8}},{
  r0(H,r){r.style=Object.assign({},r.style,{wall:0xe8dcc0,curtain:0xe0b050});const s=H.put({w:.7,d:.45,h:1.15,wall:'any',front:.4,draw(T){T.box(0,.7,0,.72,0,.45,0xf0ead8,{t:0xe6dcc6});T.box(.25,.45,.72,.98,.12,.3,0x7a90a8,{f:'flrbt'});T.box(.05,.65,.98,1.0,.02,.42,0xd9dcd8,{f:'flrtu'});for(const z of[.02,.4])T.box(.05,.65,1.0,1.08,z,z+.02,0xd9dcd8,{f:'fbt'});disc(T,.35,.85,.302,.07,0xf6efda,10);T.box(.1,.6,1.0,1.03,.06,.38,0xe0b050,{f:'t'})}},{say:["Her room. A small scale with a cushion in it, set to nothing.","On the wall over it, pencil, going up like a ladder: 7.2. 6.9. 8.1. Eleven hundred and four of them. One says 9.9 and has been gone round twice."]});H.post(s,'scale1');const b=H.put('table',{w:.9,d:.5});if(b){H.on(b,drawIt(.4,.26,.3,T=>{T.box(0,.4,0,.24,0,.26,0x3a3430,{f:'flrt'});T.box(.02,.38,.24,.26,.02,.24,0x4a443e,{f:'flrt'});T.bar([.14,.25,.13],[.17,.33,.13],.012,0x3a3430);T.bar([.17,.33,.13],[.24,.33,.13],.012,0x3a3430);T.bar([.24,.33,.13],[.27,.25,.13],.012,0x3a3430)}),.4,.5,{say:"Her bag, packed. It's always packed. There's a bun in it."});}H.put(rocker,{throw:0xe0b050});H.put('rack',{w:1.1,fill:cloths([0xf0ead8,0xe0b050,0xc9d8dc,0xe8c0b8])});H.put(washstand);H.put(cradle);H.put('sofa',{c:0xe0b050});H.put('plant');H.put('clock');H.mid('rug');H.put('floor lamp');H.put('picture',{kind:'hill'});return 1},
  r3(H,r){r.style=Object.assign({},r.style,{wall:0xb8b8ac,curtain:0x4a4a54});const c=H.put({w:.9,d:.24,h:1.2,o:{y:.8},solid:false,wall:'any',draw(T){T.box(0,.9,1.12,1.18,0,.03,0x5a4030,{f:'flrtu'});for(let i=0;i<2;i++){const x=.24+i*.42;T.box(x-.16,x+.16,.2,1.08,.03,.14,0x26262c,{f:'flru'});T.box(x-.02,x+.02,.5,1.0,.141,.143,0xf0ead8,{f:'f'})}}},{say:["His room. Two black coats, brushed, one for summer.","In the pocket of the near one there's a paper bag of mints, and a clean handkerchief, and another, and another."]});const w=H.put('workbench',{w:1.4});if(w){H.on(w,drawIt(1.1,.4,.1,T=>{for(let i=0;i<3;i++)T.box(0,1.1,i*.032,i*.032+.028,.03+i*.03,.36-i*.03,mix(0xc09a68,1-i*.05),{f:'flrt'})}),.45,.5,{say:"Pine, planed so smooth that it looks wet. He does it the night before, by himself, and he doesn't hurry."});H.post(w,'plane')}beds(H,1,{quilt:0x4a5a6a,w:1.3,made:true});H.put(hat,{y:1.6,wall:'any',c:0x26262c});H.put('vase',{y:0,solid:false});H.put('chair');H.put('shelf',{hold:'books'});return 1}}),
 folk:`Sister Almeda|7 21|scale1 stove table|afro apron=f0ead8
hi: Is it time? ... No, you'd be running.|Come in, sit. He's in his side, I'm in mine, the kettle's in the middle.
again: Anybody running? No? Then we'll have the other half of this cake.
scale1: They all look at me the same way. Like, who are you, and who did this?
stove: Whoever's called out first, the other one finishes the soup.
table: We've had both, the one night. The same house. We drove there together, and we drove home together, and he held my hand over the gear stick.
self: People like us at a wedding. It's the only thing we've neither of us got a hand in.
bye: Go gently. That's for either end.

Mr. Lowell Finch|7 21|plane table sink|short glasses
hi: Good afternoon. Please don't measure up to me, people do it, they don't know they're doing it.
again: You're looking well.
plane: With the grain. You go with it, and it comes up like silk, and nobody's ever going to see but me.
table: She hums. I didn't use to, and now I'm told I do. I've had to be careful, at work.
sink: I wash, she dries. Hers is the job with the noise in it.
self: I was the third of hers, in this town. I mean, she was already a nurse, I had my appendix.
bye: No hurry. I always say that.`});
place('Weaver of horse blankets',{style:{wall:0xdcbc90,floor:0x9a6646,lay:'tile',trim:0x7a4e34},
 main(H,r){lit(H,r,{sc:0x7a3f34,c:0xffd9a0});const l=H.mid({w:1.7,d:1.15,h:1.4,draw(T){loomD(T,1.7,1.15,0x7a3f34)}},{center:1,gap:.5,say:["A loom, and on the loom a horse blanket, red, white and a blue that's nearly black. There's a mistake in the corner, on purpose. That's the way out.","She sits where she can see the road and doesn't look at her hands."]})||H.put({w:1.7,d:1.15,h:1.4,draw(T){loomD(T,1.7,1.15,0x7a3f34)}},{wall:'any',tries:50});H.post(l,'loom');const b=H.put('bench',{w:2.2,d:.4,wall:'any',tries:40,c:0xdcbc90,say:"A bench along the wall, made of the wall. There are eleven blankets on it, folded, and a visitor sits on the twelfth."});H.post(b,'wallbench','seat');if(b)for(let i=0;i<3;i++)H.on(b,pile([[0x7a3f34,0xf0e6c8],[0x3f5a7a,0xc9a040],[0x4a4a4a,0xd98b5a]][i],3+i),.1+i*.18,.5);H.put({w:1.4,d:.2,h:.7,o:{y:1.2},solid:false,wall:'any',draw(T){T.bar([0,.68,.06],[1.4,.68,.06],.016,0x8a6a4a);for(let i=0;i<8;i++){const c=[0x7a3f34,0xf0e6c8,0x3f5a7a,0xc9a040,0x2f3a4a,0xb0584a,0x6a7f4a,0xd9c4a0][i],x=.1+i*.17;for(let k=0;k<3;k++)T.bar([x+(k-1)*.03,.68,.09],[x+(k-1)*.035,.12+(i%3)*.06,.09],.017,c);T.box(x-.05,x+.05,.42,.46,.07,.115,mix(c,.8),{f:'f'})}}},{say:"Wool. The gold's onion skins, and the blue she won't talk about."});beds(H,1,{quilt:0x7a3f34,w:.82});H.post(H.put('stove'),'cook');H.put('sink',{w:.7});H.put({w:.75,d:.75,h:1.2,wall:'any',corner:1,front:.2,draw(T){ring(T,.37,.62,.35,.34,.02,0x9a7a56,13);for(let i=0;i<5;i++){const a=i*.628;T.bar([.37+Math.cos(a)*.34,.62+Math.sin(a)*.34,.35],[.37-Math.cos(a)*.34,.62-Math.sin(a)*.34,.35],.01,0x9a7a56)}T.box(.1,.65,.12,.18,.2,.5,0x8a6a4a,{f:'flrbtu'});for(const x of[.12,.58])T.bar([x,.12,.35],[x,0,.35],.025,0x8a6a4a)}});H.put('sack',{c:0xe6dcc6,fill:0xf0ead8});H.put(ristra);H.put(santo)},
 folk:`Ysidra|7 20|loom wallbench cook|long old scarf=7a3f34
hi: Sit on the twelfth. It's for sitting.|What color's your horse? You must know that much.
again: You're warmer now. It's the wool, it does it by looking.
loom: Left foot, and through, and beat. Right foot, and through. I was at it when the war stopped, and I finished the row.
wallbench: I fold them when I can't see. That's how I know it's evening.
cook: If I put the pot on at a red stripe it's ready by the next.
self: A man sleeps in a hotel under one of mine. It was for a mule. He sent a letter, he'd never slept so well.
bye: Out by the corner. There's always a way out by the corner.`});
place('The Stricklands, green lawn, nobody knows how',{home:home({beds:0,style:{wall:0xdce0c4,floor:0xa9805a,trim:0xf4f0e4,curtain:0x5a9a5a}},{
  r0(H,r){const w=H.put({w:1,d:.4,h:.85,wall:'win',under:1,front:.2,draw(T){T.box(0,1,.4,.5,0,.4,0xf0ead8,{f:'flrt'});for(const x of[.03,.93])T.box(x,x+.05,0,.4,.05,.35,0xf0ead8,{f:'flr'});T.box(.06,.94,.5,.505,.05,.35,0x4a9a4a,{f:'t'});for(let i=0;i<22;i++){const x=.09+T.R()*.8,z=.08+T.R()*.25;T.face([[x,.5,z],[x+.02,.5,z],[x+.01,.62,z]],[0,0,1],T.pick([0x4a9a4a,0x5aaa52,0x3f8a44]))}}},{say:["A tray of grass on the sill, indoors, cut to an inch and a half. There's a small pair of scissors next to it.","It's the greenest thing you've seen since the hills."]})},
  r3(H,r){const m=H.put(mapW,{w:1.7,h:1.25,n:3,c:0xd9e0d4,y:.95,lines:[[.05,.5,.95,.5,0x3f6f9a,.012],[.3,.5,.3,.95,0x3f6f9a,.008],[.7,.5,.7,.1,0x3f6f9a,.008],[.7,.3,.9,.3,0x3f6f9a,.006],[.3,.75,.1,.75,0x3f6f9a,.006],[.5,.5,.5,.02,0xb0302a,.006]],pins:[[.5,.03,0xb0302a],[.3,.5,0x3f6f9a],[.7,.5,0x3f6f9a]]})||H.put(mapW,{w:1.1,h:1,n:2,c:0xd9e0d4,y:.95,lines:[[.05,.5,.95,.5,0x3f6f9a,.012],[.5,.5,.5,.02,0xb0302a,.006]],pins:[[.5,.03,0xb0302a]]});H.look(m,["A map of pipes, in blue. It's his house, and the house next door, and it's very thorough.","There's one in red that goes off the bottom of the paper. It hasn't got a label. It's got a question mark, rubbed out."]);H.post(m,'pipes');H.put({w:1.1,d:.3,h:.7,wall:'any',front:.2,draw(T){for(let i=0;i<5;i++)T.bar([.05,.08+i*.1,.1+(i%2)*.08],[1.05,.08+i*.1,.1+(i%2)*.08],.035,mix(0x8a8e90,1-i*.04));T.cyl(.3,.15,.58,.68,.06,0xb0483a,{n:7})}});const b=beds(H,1,{quilt:0x5a9a5a,w:1.25})[0];const d=H.put('desk',{w:1});if(d){H.on(d,'papers',.3,.5);H.on(d,'table lamp',.85,.3)}H.put(boots,{n:2,say:"His boots, by the bed. The soles are damp."});return 1}}),
 folk:`Marvin Strickland|7 9.5|table pipes|short cap=5a9a5a
hi: Lovely morning. Dry, isn't it. Very dry.|If it's about the lawn, it's the shade. It's all shade.
again: There's no shade? Then it's the soil.
table: The water man came, and he looked at the meter, and he looked at the lawn, and he took his hat off to it.
pipes: That? That's an old map. That's all shut off. That's decoration.
bye: Round by the path, if you would. Not on the... thank you.

Marvin Strickland|18 23|pipes sofa|short cap=5a9a5a
hi: I was only looking at it. I look at it of an evening.
again: Did you hear anything? Like a drip? No. Good.
pipes: If you were to put your ear there. No, don't.
sofa: He's got sand up to his step, across the road, and he waves. I wave back. It's awful.
self: I did mean to tell somebody. Then it got to be the best lawn in the county.
bye: Good night. Don't mind the hiss, it's crickets.

Peg Strickland|7 22|stove sink table|bun apron=5a9a5a
hi: Has he told you it's the shade?
again: He's told you it's the soil.
stove: I've been married to that lawn for nineteen years.
sink: The pressure drops at two in the morning. I lie there, and I think, there he goes.
table: The church wants to do a study. I said, he's not ready.
bye: Smell that? Cut grass. There isn't another one for ninety miles.`});
const fiddle=(k)=>drawIt(.26,.1,.68,T=>{const c=[0x8a4a28,0xb0703a,0x6a3420,0xa85a30][k%4];T.bar([.13,.66,.02],[.13,.68,.04],.01,IR);T.cyl(.13,.04,.02,.0201,.001,c,{n:3,cap:0});const P=[[.02,.05],[.05,.0],[.21,0],[.24,.05],[.24,.12],[.2,.18],[.23,.25],[.21,.32],[.05,.32],[.03,.25],[.06,.18],[.02,.12]];T.face(P.map(([x,y])=>[x,y+.02,.07]),[0,0,1],c);for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];T.face([[a[0],a[1]+.02,.03],[b[0],b[1]+.02,.03],[b[0],b[1]+.02,.07],[a[0],a[1]+.02,.07]],[(a[0]+b[0])/2-.13,(a[1]+b[1])/2-.16,0],mix(c,.75))}T.box(.115,.145,.24,.6,.07,.085,0x2a2420,{f:'flr'});T.box(.11,.15,.6,.67,.05,.085,c,{f:'flrt'});T.box(.1,.16,.13,.14,.071,.095,0xe0c890,{f:'ft'});for(const x of[.08,.18])T.box(x,x+.008,.1,.19,.0705,.0715,0x2a2420,{f:'f'})},{o:{y:1.25},wall:'any'});
place('Four fiddles',{home:home({beds:2,style:{wall:0xc9b088,floor:0x8a6040,trim:0x6a4a34,curtain:0x7a3f34}},{
  r0(H,r){let f=null;for(let i=0;i<4;i++){const q=H.put(fiddle(i),{near:f?f.pu(.35*i,0):undefined,only:f?f.F:undefined,tries:30})||H.put(fiddle(i),{tries:30});if(q&&!f)f=q}H.look(f,["Four fiddles on four nails. One's new, one's old, one's borrowed, and one's never to be touched.","The nail for the fourth is a silver one. There's no dust on any of them, but there's less than none on that."]);const c=H.mid('chair',{gap:.4,c:0x6a4535});H.post(c,'play','seat')},
  r1(H,r){H.put(trunk,{say:"A trunk of tunes. They're not written down. It's labels: \"The one with the turn in it.\" \"Hoyt's.\" \"Slow, rain.\""})}}),
 folk:`Lyle Orne|7 16|play stove|long
hi: You don't play bass, do you? People look like they might.
again: Tap your foot. The other one. Thank you.
play: This is the bit where it goes up. ... And it didn't. It'll go up tomorrow.
stove: He cooks like he plays. It's all at the start.
self: We've been to a hundred and six dances and I've never danced at one.
bye: It's stuck in your head now. It'll come out by itself around Friday.

Bart Orne|7 22|table play sink|beard cap=7a3f34
hi: He's told you about the bass. It's all he talks about.
again: He's still on about it.
table: I'm winding a string. You go slow, and you turn your face away.
play: Mine's the borrowed one. It's been borrowed since our grandfather.
sink: Rosin. You can't get it off a spoon.
bye: That one? No. We don't. ... It's hers.

Old Fitch|18 23|play table|short old
hi: Three of us tonight. That's plenty for a waltz.
again: You hum flat. It's all right, so does the wind.
play: My fingers go where they went in 1909. I just sit behind them.
table: We have a biscuit, and then we argue about which key it was.
bye: Leave the door. It wants to go out.`});
const wheelchair={w:.72,d:.95,h:1,front:.3,sit:[[.36,.5,.5]],draw(T){const c=T.o.c||0x3f5a6a,k=0x2a2a2e;for(const x of[.02,.66]){T.turn(0,0,0,()=>{for(let i=0;i<12;i++){const a=i*TAU/12,b=a+TAU/12;T.bar([x+.02,.31+Math.sin(a)*.3,.38+Math.cos(a)*.3],[x+.02,.31+Math.sin(b)*.3,.38+Math.cos(b)*.3],.016,k)}for(let i=0;i<4;i++){const a=i*.785;T.bar([x+.02,.31+Math.sin(a)*.3,.38+Math.cos(a)*.3],[x+.02,.31-Math.sin(a)*.3,.38-Math.cos(a)*.3],.005,ST)}});T.box(x-.0,x+.05,.66,.7,.2,.68,0x8a5a3a,{f:'flrbtu'});T.bar([x+.025,.66,.64],[x+.025,.12,.8],.014,ST)}T.box(.08,.64,.44,.5,.18,.7,c,{f:'flrbtu',t:mix(c,1.12)});T.box(.08,.64,.5,.98,.14,.2,c,{f:'flrbtu'});for(const x of[.1,.44])T.box(x,x+.18,.1,.13,.74,.92,ST,{f:'flrbtu'});if(T.o.throw!=null)T.box(.16,.56,.6,1,.12,.21,T.o.throw,{f:'fbt'})}};
place('The mail carrier, ninety miles a day',{home:home({beds:1,style:{wall:0xd4d0b8,floor:0x9a7850,trim:0xf0e8d4,curtain:0x3f5a6a}},{
  r0(H,r){const c=H.put(wheelchair,{wall:'any',tries:40,throw:0xe0b050,say:["A chair with wheels, by the window that looks down the road. There's a cushion on it with a map embroidered on the front: ninety miles, all the boxes, in green thread.","The wheels are clean. The floor's got no rugs, and none of the doors have sills."]});H.post(c,'wheels','seat');H.put('bookcase');H.put({w:.9,d:.35,h:.9,wall:'any',front:.3,draw(T){T.box(0,.9,0,.02,0,.35,0x8a6a4a,{f:'t'});for(let i=0;i<4;i++)for(let j=0;j<3;j++){T.box(i*.22,i*.22+.02,0,.88,0,.33,0x9a7a56,{f:'flr'});T.box(0,.88,j*.29,j*.29+.02,0,.33,0x9a7a56,{f:'ft'});if((i+j)%3)T.box(.04+i*.22,.2+i*.22,.03+j*.29,.08+j*.29+(i%3)*.04,.03,.3,T.pick([0xf6efda,0xc9d8dc,0xe8d8a8]),{f:'ft'})}}},{say:["Tomorrow's, sorted the night before, in the order of the road. The first hole's Strickland. The last one just says \"end\".","There's one letter that's been in the end hole since the winter. It says: to whoever has the light on."]})},
  r1(H,r){},r3(H,r,u){u.w.beds=1}}),
 folk:`Virginia Lowe|0 24|wheels|bun glasses scarf=e0b050
hi: Come round this side, I'm watching the road. You can watch it with me, it's not much.|You're not him. You've not got the dust.
again: He's at the Montanos' now. He'll have stopped for a tortilla.
wheels: I sew the road on, and he drives it. If somebody moves house I have to unpick them.|There. No, that's a cow.
self: He used to bring mine. I'd write myself a postcard, so he'd have to come.
bye: Wave at the corner. I'll see.

Porter Lowe|18 22|sofa table stove|short cap=3f5a6a
hi: Ninety and a bit. Somebody'd put a goat in a mailbox.
again: I'm not getting up. I've been sitting down all day, I've got to finish.
sofa: I tell her all of it. Who was out, who wasn't, who had the good curtains up.
table: I count them out in the evening and she counts them in.
stove: I heat it up, and she tells me it was better at noon.
self: You bring a fellow a bill three hundred days, and one day it's a letter, and he looks at you like you wrote it.
bye: You're number forty one, by the way. If you stay.`});
place('Two sisters and a citrus tree',{home:home({beds:2,style:{wall:0xe8a8a0,floor:0xa0644a,lay:'tile',trim:0xf4e8d8,curtain:0xf0ead8}},{
  r0(H,r){r.style=Object.assign({},r.style,{wall:0xe8a8a0});const t=H.put({w:.8,d:.8,h:1.9,wall:'any',corner:1,front:.2,draw(T){T.cyl(.4,.4,0,.42,.26,0xb06a48,{n:10,r2:.34,t:0x4a3a2c});T.bar([.4,.42,.4],[.38,1.05,.41],.035,0x7a5a3a);for(let i=0;i<9;i++){const a=i*2.4,q=.1+(i%3)*.09;T.ball(.4+Math.cos(a)*q,1.15+(i%4)*.16,.4+Math.sin(a)*q,.2,mix(0x3f7a44,1+(i%3)*.08),{n:6,m:4})}for(let i=0;i<9;i++){const a=i*2.1+.5;T.ball(.4+Math.cos(a)*.33,1.05+(i%5)*.13,.4+Math.sin(a)*.33,.05,i%3?0xf0c030:0xf0a030,{n:6,m:4})}}},{say:["A citrus tree, indoors for the wind. It's lemons on the window side and oranges on the other, and nobody can tell you how that was done.","Nine, today. Each fruit's got a thread tied to the stem, pink or yellow."]});H.post(t,'tree');H.put('sofa',{c:0xd98b9a,w:1.7})},
  r2(H,r){r.style=Object.assign({},r.style,{wall:0xf0d070})},r1(H,r){const c=H.put('counter',{w:1.4});if(c)for(let i=0;i<5;i++)H.on(c,'jar',.15+i*.17,.5,{c:i%2?0xf0c030:0xf0a030});H.look(c,"Marmalade. Two kinds, two labels, one spoon.")}}),
 folk:`Pilar Sandoval Ruiz|7 21|tree stove sofa|bun scarf=d98b9a
hi: This is the pink room. That one's hers. You'll have noticed.|Lemon? Take a pink thread. Not a yellow thread.
again: Did she offer you an orange?
tree: It came from the coast on a fish truck, no higher than my knee. It smelled of cod till it flowered.
stove: Sugar, rind, and don't let her near it.
sofa: We painted the same day, back to back. I heard her laughing, and I thought, what's she done?
self: Seventy years, and I've never once had her side of the bed.
bye: Smell your hands later. You'll think of us.

Remedios Ruiz|7 21|table sink tree|bun scarf=f0d070
hi: She got you first. Well. Mine's the one with the sun in it.
again: Did she say it's her tree? It's our tree. It's my pot.
table: Yellow makes you hungry. That's why I've got the table.
sink: Peel in the left, pith in the right, and never mind what she tells you.
tree: I turn it a quarter on Sundays. That's how the oranges get the window, for a bit. She thinks it leans.
bye: Yellow thread. She'll say pink. She always says pink.`});
place("The Fentons' old barn, Fentons in it",{style:{wall:0xb8956a,floor:0xa08058,lay:'boards',trim:0x8a3f34,ceil:0x9a7850,paper:'boards'},
 main(H,r){lit(H,r,{sc:0x8a3f34,c:0xffd090},4);const s1=H.put(stall,{w:2.1,d:1.4,name:'BESS',tries:40,beast:T=>T.thing(cow,1.05,.65,.02,{c:0xb08a60}),say:["Bess was here first. The kitchen came in round her.","She's got her chin on the rail, over the bread bin. Nobody's moved the bread bin and nobody's moved Bess."]});const g=H.put(range,{top:3.3,w:1.1});H.post(g,'cook');H.post(H.put('sink',{w:1.2,c:0x8a3f34}),'pots');const s2=H.put(stall,{w:2.1,d:1.4,name:'WINTER',tries:40,say:"This stall's coats, sleds, a piano stool and a bath. The manger's full of gloves."});const t=H.mid(longT(2.1),{center:1,gap:.55});if(t){let n=0;for(const[s,a]of[[0,.2],[0,.5],[0,.8],[2,.35],[2,.7]]){const c=H.by(t,'chair',s,a,{c:0x7a5a3a});if(c&&n++<2)H.post(c,'meal'+n,'seat')}H.on(t,'plate',.3,.3);H.on(t,'jar',.6,.5);H.on(t,'cup',.8,.7);H.look(t,"The table's a door. It's got a latch, and a 7 on it, and if you're sat in the middle you've got the keyhole.")}H.put('sofa',{c:0x8a3f34,w:1.7});H.put('rack',{w:1.2,fill:jars([0xb0584a,0xc9a040,0x7a8a4a])});H.put(tack,{w:1.2});H.put('coats',{w:1.2,full:.8});H.put(boots,{n:5,grow:1});H.put(lantern,{y:1.8,wall:'any'});H.put('fridge');H.mid('rug');H.mid(hen,{gap:0});H.mid(cat,{gap:0,c:0x8a8480});H.put(ropeladder,{wall:'any'})},
 side(H,r){lit(H,r,{k:'bulb',p:.7,c:0xffd090});const b=beds(H,2,i=>({quilt:[0x8a3f34,0x3f6f7a][i],w:.84}));H.look(b[0],["Beds, on a floor of hay bales with boards over. They call it the loft, and it was, till the ladder went.","You can feel it give, a little, all night, like a boat that's thinking."]);H.put('dresser');H.put(hatwall,{n:3,w:1});H.put('rug');H.put(photos,{w:.8,h:.4,y:1.3})},
 store(H,r){lit(H,r,{k:'bulb',p:.7,c:0xffd090});beds(H,2,i=>({quilt:[0xd9a040,0x6a7f4a][i],w:.76,d:1.75}));H.put(bales,{ny:3});H.put('box');H.put(trunk);H.put('shoes',{n:3})},
 folk:`Dora Fenton|6 21.5|cook pots meal1|tail apron=8a3f34
hi: Come in, were you born in a... yes. We all were.|Mind Bess. She'll have your hat.
again: Pull up a stall.
cook: If she moos it's boiling over. She's never wrong.
pots: The house burned in the fall, and we moved in here till spring. It's been nine springs.
meal1: There's a draft at that end and a cow at this end. You choose.
self: It's got the best acoustics. I sneeze and I bless myself.
bye: Slide it, don't push it.

Abel Fenton|17.5 22|meal2 cook|beard cap=6a4a34
hi: Is she in yet? The cow. I can see my wife's in.
again: She's given me your place. Bess has.
meal2: My father kept eleven horses in this room. Now it's five Fentons. He'd say it's come down.
cook: I'm just warming my hands. There's a pie in there. I'm not saying anything.
bye: Night. Bess'll stare at that door for an hour now.`});
const ropeladder={w:.6,d:.3,h:2.6,solid:false,draw(T){for(const x of[.06,.5])T.bar([x+.02,0,.26],[x+.02,2.6,.04],.022,0xb08657);for(let i=1;i<9;i++)if(i!==4)T.box(.07,.53,i*.29,i*.29+.03,.24-i*.026,.28-i*.026,0xb08657,{f:'flrtbu'})}};
place('The Archuletas',{home:home({beds:0,style:{wall:0xe6caa0,floor:0xa4684a,lay:'tile',trim:0x7a4e34,curtain:0x3f7a72}},{
  r0(H,r){H.put(ristra)},
  w1r(H,r,u){lit(H,r,{},3.6);const[u0,u1,v0,v1]=r.bb;for(const k of[.36,.68])H.mid(curtain(Math.min(1.5,(u1-u0)-.75),k<.5?0x3f7a72:0xb0584a),{along:'u',at:[u0+.8,LE(v0,v1,k)],gap:0});const n=beds(H,3,i=>({quilt:[0xb0584a,0x3f7a72,0xe0b050][i],w:.8,near:inn(r,.1,[.12,.5,.88][i])}));H.look(n[0],["Two rooms here, and a bit. There's a curtain where a wall was going to be.","Every bed's got its head to the yard. In the morning you hear who's up by which bird stops."]);H.put(trunk);H.put(santo);H.put('dresser');H.put('chair');H.put('rug');return 1},
  w2r(H,r,u){lit(H,r,{},3.6);const[u0,u1,v0,v1]=r.bb;for(const k of[.36,.68])H.mid(curtain(Math.min(1.5,(u1-u0)-.75),k<.5?0xe0b050:0x3f7a72),{along:'u',at:[u0+.8,LE(v0,v1,k)],gap:0});const w=H.put('bench',{w:1.7,wall:'win',near:inn(r,.1,.2),say:["The room that looks at the tree. There's a bench, and a cushion, and a pair of glasses, and a peach stone.","The tree's a hundred. The yard's a hundred and one. They planted it so there'd be something to sit round."]});H.post(w,'yard','seat');H.put('sofa',{c:0x3f7a72,near:inn(r,.5,.15)});const g=H.put({w:1.2,d:.4,h:.95,wall:'any',front:.4,near:inn(r,.5,.5),draw(T){T.box(0,1.2,0,.8,0,.4,0x8a5a3a,{t:0xa87850});for(let i=0;i<6;i++){const x=.12+i*.19;T.cyl(x,.2,.8,.93,.045,[0xb06a48,0xe0d0a8,0x3f6f7a][i%3],{n:7,r2:.06,cap:0})}}},{say:"Cups from every aunt. When one dies they buy one, and when one's born they buy one, and it's stayed about even."});beds(H,2,i=>({quilt:[0x6a7f4a,0xd98b3a][i],w:.8,near:inn(r,.1,[.55,.9][i])}));H.put(ristra);H.put('chair');return 1}}),
 folk:`Tía Benita|7 20|yard sofa|bun old scarf=3f7a72
hi: From here I can see all five doors. You came in by the wrong one, so you're a guest.|Sit. It's about to be shade.
again: The door on the left opened twice. I'm not saying whose.
yard: That one's sulking, that one's sleeping, that one's on the telephone, and that one's you.
sofa: When I was small it was up to the roof. Now it's up to the roof. I don't know. One of us stopped.
bye: Go under it, not round it. It likes that.

Felipe Archuleta|17.5 22|table stove yard|short apron=b0584a
hi: Whose are you? It doesn't matter, there's plenty.
again: You had some? Have some.
stove: I cook in the middle, and it goes out to all the doors. You shout the name of the dish and count to five.
table: Eleven at this table, in turns. I've been on the second turn since I married in.
yard: We argue in the rooms, and we come out here and there's a tree, and you can't argue at a tree.
bye: Shut one, leave the other four.`});
place('A retired rodeo clown',{home:home({beds:1,style:{wall:0xd9c89a,floor:0x9a7450,trim:0xb0483a,curtain:0x3f6f9a}},{
  r0(H,r){const b=H.put({w:.75,d:.75,h:.98,wall:'any',front:.4,draw(T){const c=0xb0483a;T.cyl(.375,.375,0,.48,.31,c,{n:11,r2:.36,cap:0});T.cyl(.375,.375,.48,.95,.36,mix(c,1.06),{n:11,r2:.31,t:0x2a1a16});for(const y of[.2,.7])T.cyl(.375,.375,y,y+.07,.365,0xf0ead8,{n:11,cap:0});for(let i=0;i<4;i++)T.ball(.375+Math.cos(i*1.6+.8)*.355,.42,.375+Math.sin(i*1.6+.8)*.355,.045,0x3a1a16,{n:5,m:3})}},{tries:40,say:["The barrel. Red and white, padded inside with a quilt, and there are dents all round it at the height of a horn.","He keeps his good shoes in it.","If you look in, there's a small shelf, a mirror, and a list: hat, handkerchief, breathe."]});H.post(b,'barrel');H.put({w:.9,d:.2,h:1.3,o:{y:.7},solid:false,wall:'any',draw(T){T.box(.2,.7,.55,1.2,.02,.16,0xe0b050,{f:'flru'});for(let i=0;i<3;i++)T.ball(.45,.65+i*.18,.165,.03,0xb0483a,{n:6,m:3});T.box(.22,.44,.0,.56,.03,.15,0x3f6f9a,{f:'flru'});T.box(.46,.68,.0,.56,.03,.15,0xb0483a,{f:'flru'});T.box(.1,.8,1.2,1.26,0,.03,0x8a6a4a,{f:'flrtu'})}},{say:"The suit. The trousers would hold three. One time they had to."});H.put(photos,{w:1.1,h:.7,nx:4,ny:2,y:1.15,say:"Eight cowboys, each with an arm in a sling, each grinning at whoever took the picture."});H.put(boots,{n:1,say:"The shoes. Twenty two inches. He says they were for running."});H.put(trunk,{label:'FUNNY'})}}),
 folk:`Bump Hadley|7 22|barrel stove table sofa|wild old
hi: Come in! Not that way! ... No, any way. It's habit.|You laughed. I didn't even do anything. I've still got it.
again: Did I do the one with the hat? I'll do it later. I'm saving my knee.
barrel: You hear him breathing, outside. You're in here with your knees in your ears. And you say something rude through the hole, so he'll stay and the boy can get up.
stove: Pancakes. I can't throw them any more. Well. I can throw them.
table: Eleven ribs. I counted them for the doctor, and he said, "You've only got twenty four." I said, "I know."
sofa: They come by, sometimes, those fellows. They've got grandchildren. They don't say anything. They bring a ham.
self: Everybody looked at the bull. That was the job. If they looked at me it was going well.
bye: Watch your back. Hah! Made you look.`});
const organ={w:1.35,d:.65,h:1.75,wall:'any',front:.7,use:1,c:[0x6a3f2a],draw(T){const c=T.o.c,w=1.35;T.box(0,w,0,.74,0,.5,c);T.box(0,w,.74,.8,0,.65,mix(c,1.15),{f:'flrbtu'});T.box(.12,w-.12,.8,.82,.34,.6,0xf6efda,{f:'ft'});for(let i=0;i<26;i++)if([0,1,0,1,1,0,1][i%7])T.box(.13+i*.042,.15+i*.042,.82,.835,.34,.48,0x22222a,{f:'flrt'});T.box(0,w,.8,1.5,0,.24,c,{f:'flrt'});for(let i=0;i<8;i++)T.cyl(.2+i*.135,.26,.88,.9,.02,0xf0ead8,{n:6});for(let i=0;i<9;i++)T.cyl(.16+i*.13,.12,1.5,1.75+(4-Math.abs(i-4))*.0,.035,0xc8a64f,{n:6});T.box(.35,1,.98,1.3,.24,.27,0xf6efda,{f:'f'});for(const x of[.36,.74])T.face([[x,.06,.5],[x+.24,.06,.5],[x+.24,.02,.64],[x,.02,.64]],[0,1,.2],0x8a3f34)}};
place('The Loomises',{home:home({beds:1,style:{wall:0xd0c0a4,floor:0x8a6444,trim:0xe6dcc6,curtain:0x6a3f4a}},{
  r0(H,r){const o=fit(H,organ,[1.35],{wall:'any',under:1,front:.55,tries:80,say:["An organ, in a kitchen. It wouldn't go through any other door.","Eight stops. VOX HUMANA sticks, and there's a clothes peg on it. When he plays the hymn the plates hum the alto.","A pan of something's keeping warm on top."]});if(o){const s=H.by(o,'stool',0,.5,{gap:.1});H.post(s||o,'organ',s?'seat':'front')}}}),
 folk:`Mr. Loomis|7 21|organ table|short old glasses
hi: Stand by the cupboard. That's where it's loudest.|I'm only warming her up. She's older than the road.
again: Same hymn. Other knees.
organ: You've got to pump and play and not think. If I think, it dies like a sheep.
table: I play it on the table, meals. She can tell which one. She says, "Slower."
self: It was for the church, and the church got a piano. I said we'd mind it. We widened the kitchen.
bye: I'll play you down the path. It's eleven bars.

Edna Loomis|6 21|stove sink table|bun apron=6a3f4a
hi: If the lids are jumping it's either the soup or the doxology.
again: You can talk, he's between verses.
stove: I cook in four four. Gravy wants a waltz, but he won't.
sink: B flat's under the draining board. I give it a kick and it stops.
table: The mice went. They stood it a month.
bye: Go in the amen. ... Now.`});
place('The Pettigrews and their fence',{home:home({beds:1,style:{wall:0xe6e6da,floor:0xb89468,trim:0xffffff,curtain:0xf6f2e6}},{
  r0(H,r){const c=H.put({w:1.1,d:.42,h:1.85,wall:'any',front:.4,draw(T){const k=0xf0ece0;T.box(0,1.1,0,1.85,0,.03,k,{f:'f'});for(const x of[0,1.05])T.box(x,x+.05,0,1.85,0,.4,k,{f:'flrt'});T.box(0,1.1,1.8,1.86,0,.42,k,{f:'flrtu'});T.box(.05,1.05,0,.05,0,.4,k,{f:'ft'});for(let i=0;i<6;i++){const x=.14+i*.165,g=[0xc9a860,0x8a5a3a,0xb0483a,0x3f6f7a,0xd9c48a,0x6a7f4a][i];T.bar([x,.36,.16],[x,1.65,.12],.013,0xb08657);T.box(x-.065,x+.065,.07,.36,.12,.22,g,{f:'flrt'})}}},{tries:50,say:["A cabinet of brooms. Six, each on its hook. Porch, kitchen, walk, stove, company, and one with a ribbon that hasn't been used.","Whoever built it built the fence. It's got the same points."]});H.post(c,'brooms');H.put('sofa',{c:0xe6e6da})}}),
 folk:`Harriet Pettigrew|6 21|brooms stove sink|bun glasses apron=f6f2e6
hi: You've come up the walk! I'd just done the walk.|Stand on the paper, dear. It's there for people.
again: I've put more paper down.
brooms: You couldn't use the porch one indoors. You wouldn't sleep.
stove: White sauce. There's a brown one, I know. I don't have it here.
sink: I hear the dust. It's a very fine sound. It's like somebody saying "s".
self: It's a desert, he says to me. I say, not on this side of the fence.
bye: I'll just follow you out. With this.

Wilbur Pettigrew|8 20|table sofa|short old
hi: Did you touch the fence? It's all right if you did. Which picket?
again: I'll do that one again tonight.
table: Two hundred and six pickets. I start at the gate in March, and I'm back at the gate in March.
sofa: I'm allowed on this half.
self: There was one crooked, once. I knew about it. I never told her. Eleven days.
bye: Lift the latch, don't rattle it.`});
place('The Culpeppers',{home:home({beds:0,style:{wall:0xdccfa6,floor:0x9a7650,trim:0xf0e8d4,curtain:0x9a5a3a}},{
  r0(H,r){const t=H.mid(longT(2.5,.75),{center:1,gap:.38,along:r.bb[1]-r.bb[0]>r.bb[3]-r.bb[2]?'u':'v',say:["A long table. It's the only thing in the house that was bought new, and it was bought before the house.","There are pencil lines on the edge at each place, with an initial. That's how far your elbows go."]})||H.put(longT(1.8,.65),{wall:'any'});if(t){let n=0;for(const[s,a]of[[0,.18],[0,.5],[0,.82],[2,.18],[2,.5],[2,.82]]){const c=H.by(t,'stool',s,a,{c:0x8a6a4a});if(c&&n++<2)H.post(c,'long'+n,'seat')}H.on(t,'plate',.18,.3);H.on(t,'plate',.5,.7);H.on(t,'jar',.65,.5)}H.post(H.put('stove',{w:.55,d:.55,front:.4}),'stove');H.post(H.put('sink',{w:.75,front:.4}),'sink');H.put('shelf');H.put(hatwall,{w:1,n:4});H.put('clock');return 1},
  r1(H,r){H.put(bedS,{w:1.85,d:.7,quilt:0x9a5a3a,front:0,tries:50});H.put('shelf',{hold:'books'});H.put('coats',{w:.6});return 1},r2(H,r){}}),
 folk:`Lorne Culpepper|6 8|long1 stove|beard cap=9a5a3a
hi: Everybody sits, then everybody eats. You're letting it get cold.
again: You've had grace, you can start.
long1: Pass that down. No, all the way down. It'll come back.
stove: Whoever's last does the pan.
bye: Push it in. The stool. Push it in.

Maisie Culpepper|7 20|sink long2 stove|long apron=9a5a3a
hi: Sit where there's no elbow.
again: That's Dell's place, but Dell's in the navy. Go on.
sink: Six plates and he still lays seven.
long2: I do my letters here, nights. "Dear Dell, your place is full of my sewing."
stove: I cook for the length of the table, not for who's at it.
self: It came in through the wall. They had the wall off. Then they put the house back round it.
bye: Take a biscuit. They're under the hat.`});
place('The water witch',{home:home({beds:1,style:{wall:0xc4c8a8,floor:0x8a6a4a,trim:0x6a5a44,curtain:0x4a7a8a}},{
  r0(H,r){const t=H.put('dresser',{w:1,wall:'any'});if(t){H.on(t,drawIt(.4,.4,.75,T=>{T.cyl(.2,.2,0,.26,.13,0xc4d8d8,{n:9,r2:.11,t:0x8ab0b8});for(let i=0;i<5;i++){const a=i*1.25,x=.2+Math.cos(a)*.05,z=.2+Math.sin(a)*.05,X=.2+Math.cos(a)*.14,Z=.2+Math.sin(a)*.14;T.bar([x,.1,z],[X,.45,Z],.01,0x7a5a3a);T.bar([X,.45,Z],[X+Math.cos(a+.7)*.09,.7,Z+Math.sin(a+.7)*.09],.008,0x7a5a3a);T.bar([X,.45,Z],[X+Math.cos(a-.7)*.09,.68,Z+Math.sin(a-.7)*.09],.008,0x7a5a3a)}}),.4,.5,{say:["Forked sticks in a jar. Willow, peach, and one of wire for people who don't believe in willow.","They're all standing up straight but one. It leans at the sink."]});H.post(t,'sticks')}H.put(mapW,{w:1.2,h:.8,n:5,c:0xd9d4b0,pins:Array.from({length:21},()=>[H.rr(.05,.95),H.rr(.08,.92),0x4a7a8a]),lines:[[.02,.2,.98,.45,0x4a7a8a,.01],[.3,.29,.4,.98,0x4a7a8a,.006]],say:"Not roads. It's what's under them. There's one line that goes the whole way across, thick as your thumb, and passes right below the green lawn."});H.put('barrel',{fill:0x7aa0b0});H.put(potstove,{top:2.7});H.put(rocker);H.mid(cat,{gap:0,sit:1,c:0x2f2c2c})},
  r1(H,r){}}),
 folk:`Minerva Slade|6 21|sticks stove sofa table|long old scarf=4a7a8a
hi: Stand still. ... No. You're only thirsty.|They told you it's nonsense. Sit down. It's nonsense that pays.
again: You came in over it. You walk different on that bit.
sticks: You don't hold it. You let it think you're holding it.
stove: The kettle knows where it's from. Listen to it grumble.
sofa: I had a man from the college, with an instrument. We went round the field. He found it in two days and I found it before lunch, and he bought me lunch.
table: I tell them how deep. I say it in people. "Six men and a boy."
self: It's like when somebody's behind you in a room. That's all it is. It's just that it's under.
bye: You've got dry feet. It's nothing bad. It's just rare.

Eustace|18 20|table|beard cap=9a8a70
hi: She points, and I dig. We've never had a contract.
again: Forty two feet, she said. I hit it at forty two. I put forty in the book, so she'd not be unbearable.
table: Pass the salt. No, I'm not telling her where it is.
bye: Good night. Step wide by the gate, I've started one.`});
place('The Beechams, swallows under the tank',{home:home({beds:0,style:{wall:0xd4d8c0,floor:0x9a7a58,trim:0xf0e8d4}},{
  r0(H,r){H.post(H.put('stove',{w:.52,d:.5,front:.35}),'stove');H.post(H.put('sink',{w:.6,d:.46,front:.35}),'sink');const t=H.put('table',{w:.65,d:.45,front:.35});if(t){const c=H.by(t,'stool',0,.5)||H.by(t,'stool',1,.5);H.post(c,'table','seat');H.on(t,'cup',.3,.5);H.on(t,'book',.7,.5,{open:1,say:["The swallow book. ARRIVED: March 14. March 12. March 15. LEFT: the day we painted. LEFT: Sept 30.","Five eggs. Four eggs. Five eggs. The cat's crossed out."]})}H.put('shelf',{w:.6});H.put('calendar');return 1},
  w1r(H,r){r.style=Object.assign({},r.style,{wall:0xb4beb0,floor:0x8a948a,lay:'plain',curtain:undefined});const n=H.put({w:1.4,d:.3,h:.35,o:{y:2.2},solid:false,wall:'any',draw(T){T.box(0,1.4,.27,.35,0,.3,0x8a7a5a,{f:'flru'});for(let i=0;i<4;i++){const x=.2+i*.33;T.cyl(x,.12,.05,.27,.03,0x9a8468,{n:8,r2:.13,cap:0});if(i%2===0)for(let k=0;k<2;k++){T.ball(x-.04+k*.08,.26,.17,.035,0x2f3f5a,{n:5,m:3});T.box(x-.05+k*.08,x-.03+k*.08,.245,.258,.2,.22,0xe0a040,{f:'flrt'})}}}},{tries:40,say:["Mud cups, four of them, up under the boards. There's a newspaper on the floor below, and it's changed every morning.","They come in by the gap where a pane was. It was mended once, and she took it out again."]});const l=H.put({w:.5,d:.45,h:2.6,wall:'any',front:.2,draw(T){for(const x of[.03,.43])T.bar([x+.02,0,.4],[x+.02,2.6,.04],.026,0x9a7a56);for(let i=1;i<8;i++)T.box(.05,.45,i*.32,i*.32+.035,.33-i*.044,.38-i*.044,0x9a7a56,{f:'flrtbu'})}},{say:"The ladder. They don't use it from March to September. You'd have to pass the neighbors."});beds(H,1,{w:.72,d:1.75,quilt:0x7a9a8a});const c=H.put('chair');H.post(c,'watch','seat');H.put(crock);H.put('sack');H.put('shelf',{hold:'jars'});return 1}}),
 folk:`Ida Beecham|6 21|watch stove sink|bun glasses
hi: Duck. ... There. She was going out as you were coming in.|Shh, they've got a late one still in the nest. He's being difficult.
again: He's had one foot out. He's had a look, and he's gone back in.
watch: She's been three hundred times since breakfast. I had it as three hundred and four, and then I sneezed.
stove: I cook quietly. They don't mind onions.
sink: He wanted to put a pane in. I said, and what'll they think?
self: They go all the way down to the bottom of the world, and then it's my window. It's not even a good window.
bye: Go out low.

Cecil Beecham|18 21.5|table sink|short cap=7a9a8a
hi: Is it safe? You're supposed to whistle first.
again: She's told you the number, I expect.
table: I eat with my hat on. You'd see why.
sink: I built her a bird house, painted. It's got a mouse in it. Swallows know when you're trying.
bye: Low! ... Good.`});
place('The last house, or the first',{home:home({beds:2,style:{wall:0xd8c898,floor:0xa07c54,trim:0xf0e8d4,curtain:0xb0483a}},{
  r0(H,r){const b=H.put({w:1.35,d:.68,h:.98,wall:'win',under:1,front:.45,sit:[[.36,.4,.46],[.98,.4,.46]],draw(T){const c=0x7a3a34;for(const x of[.05,1.24])T.box(x,x+.05,0,.28,.1,.6,0x5a5e60,{f:'flrb'});for(const x of[0,.68]){T.box(x+.02,x+.65,.28,.46,.12,.66,c,{f:'flrbt',t:mix(c,1.14)});T.box(x+.02,x+.65,.46,.95,.04,.18,c,{f:'flrbt'})}T.bar([.04,.98,.1],[1.31,.98,.1],.018,ST)}},{tries:50,say:["A bus seat, for two, bolted to the floor by the window. The bus stopped here for good, once, and he bought the front row.","There's a bell cord strung over it. It rings in the kitchen.","Somebody's scratched on the back rail: ARE WE. And under it, in another hand: nearly."]})||H.put('bench',{w:1.3});H.post(b,'busseat','seat');H.put({w:1.3,d:.04,h:.2,o:{y:1.95},solid:false,wall:'any',draw(T){T.box(0,1.3,0,.2,0,.03,0xf0ead8,{f:'flrtu'});T.text(.1,.05,.032,.02,'WATCH YOUR STEP',0xb0483a)}});H.put(mapW,{w:1.1,h:.7,n:3,say:"The county. Their house is on the very edge of it, half on the paper. The other half's been drawn on the wall."})}}),
 folk:`Tom Yancey|6 21|busseat table|short old cap=b0483a
hi: Is it the last one? It's the last one if you're leaving. How are you facing?|Fares, please. ... I drove it for thirty years, I've got to say it to somebody.
again: You've turned round. So now it's the first.
busseat: You sit here, and the road goes by. It's the same as it ever was, only it's quieter, and there's soup.
table: People stop. They say, how far's the next one? I say, how far was the last?
self: She got on at the crossroads in 1919 and she never pulled the cord.
bye: Mind the gap. There's no gap. Mind it.

Nan Yancey|6 21|stove sink busseat|bun apron=b0483a
hi: He'll want your ticket. Give him a button.
again: Did you give him the button? He puts them in a jar.
stove: Soup. It's for if anybody's going to be on that road a while.
sink: I see their lights come over the last hill, and I put the porch on. And if they go straight by I turn it off again. It's only polite.
busseat: I always have the window.
bye: Off you go, then. Which way is it?`});
place('The Sandovals, a light in the kitchen at three',{home:home({beds:0,style:{wall:0xe0bc88,floor:0x9a7250,trim:0xf0e8d4,curtain:0x3f6f7a}},{
  r0(H,r){const b=H.put(boots,{w:2,n:7,grow:1,wall:'any',tries:40,say:["Boots, by size, along the wall. Seven pairs, from a man's to one you could keep an egg in.","They're all pointing at the door. The smallest ones are pointing at the smallest ones' reflection in the stove."]})||H.put(boots,{w:1.4,n:6,grow:1,wall:'any'});H.put(hatwall,{w:1.5,n:6,grow:1});H.put('bench',{w:1.6})},
  r1(H,r){H.put({w:1.3,d:.4,h:.95,wall:'any',front:.4,draw(T){T.box(0,1.3,0,.8,0,.4,0x3f6f7a,{t:0xc9a070});for(let i=0;i<7;i++){T.box(.06+i*.175,.19+i*.175,.8,.9,.08,.3,mix(0xb8bcb8,i%2?1:.92),{f:'flrt'});T.bar([.09+i*.175,.93,.19],[.16+i*.175,.93,.19],.008,IR)}}},{say:"Seven lunches, lined up in the dark. The third one has two biscuits. The third one's birthday's on Friday."})},
  r2(H,r){let f=null;for(let i=0;i<5;i++){const q=beds(H,1,{quilt:[0xb0584a,0x3f6f7a,0xe0b050,0x6a7f4a,0xd98b3a][i],w:.78,d:1.75,made:i%2===0})[0];f=f||q}H.look(f,["A room of beds. You could cross it without touching the floor, and it's been done.","A string goes from the big toe end of the last bed out through the door. It's tied to the coffee pot."]);H.put('dresser');H.put(hatwall,{w:.8,n:3});return 1}}),
 folk:`Marisol Sandoval|2.8 6|stove sink table|long apron=3f6f7a
hi: ¿Ya? No. It's early for you. It's late for me.|Coffee. Don't scrape the chair.
again: Three down, four to go.
stove: Tortillas, in the dark. My hands don't need the light, that's for them.
sink: You splash your face and you're a person. The water's so cold it's got edges.
table: He gets the big one, and he gets the one with no chile, and he'll swap them anyhow.
self: The truck comes at a quarter to four, and there's a minute after it goes when I can hear the clock.
bye: Vaya. Quiet on the step.

Marisol Sandoval|15 21|table stove sofa|long apron=3f6f7a
hi: Boots! ... Oh, you've wiped them. You can stay forever.
again: Sit, before they're back. After that there's nowhere.
stove: Now it's beans for seven, and they'll say it's beans, and they'll eat it.
table: I pair the socks. There's one that's been married to four others.
sofa: Ten minutes. If I shut my eyes it's three o'clock again.
bye: Go now, or you'll be counted.

Beto|3 3.9|table|short cap=e0b050
hi: Mm?
again: I'm up. I'm up.
table: Is this my boot?
bye: Tell the sun to wait.`});
place('The Quarles',{home:home({beds:1,style:{wall:0xd8ccaa,floor:0x9a7850,trim:0xe6dcc6,curtain:0x6a7f6a}},{
  r0(H,r){r.style=Object.assign({},r.style,{wall:0xd8ccaa});H.post(H.put(range),'stove');H.post(H.put('sink',{w:.8}),'sink');const t=setT(H,'table',{w:1.1,d:.72},[0,2,1]);if(t){H.post(t.ch[0],'table','seat');H.on(t,drawIt(.5,.36,.1,T=>{for(let i=0;i<16;i++)T.box(.02+(i%8)*.058,.07+(i%8)*.058,0,.012,.05+(i>>3)*.14,.15+(i>>3)*.14,0xf0ead8,{f:'t'});for(let i=0;i<16;i++)T.box(.04+(i%8)*.058,.05+(i%8)*.058,.0125,.013,.08+(i>>3)*.14,.12+(i>>3)*.14,0x2a2a2e,{f:'t'})}),.5,.5,{say:["Dominoes, a game half done. It's been going between the two rooms since the wedding. Each one plays when the other's out.","The score's on the doorpost. It goes up to the lintel and starts again on the other side."]})}H.put('rack',{w:1,fill:jars([0xb0584a,0xc9a040,0x7a8a4a])});H.put(crock);beds(H,1,{quilt:0x6a7f6a,w:.82});H.put('clock');H.put(ristra);H.mid('rug');return 1},
  w1r0(H,r){r.style=Object.assign({},r.style,{wall:0xc4c4b0,curtain:0x9a6a4a});const w=H.put('workbench',{w:1.4});if(w){H.on(w,drawIt(.7,.4,.3,T=>{for(let i=0;i<4;i++){const x=.09+i*.17;T.box(x-.05,x+.05,0,.05,.12,.28,0xc09a68,{f:'flrt'});T.bar([x,.05,.2],[x,.2+i*.02,.2],.02,0xc09a68);T.ball(x,.24+i*.02,.2,.045,0xc09a68,{n:5,m:3})}}),.4,.5,{say:["Whittling. He's doing the whole town, one at a time. That's Opal, by the arm. That's the auctioneer, with his mouth shut.","There's one with no face yet. It's got a pack on its back."]});H.post(w,'whittle')}const c=H.put(rocker,{throw:0x9a6a4a});H.post(c,'rockq','seat');H.put({w:1.3,d:.24,h:.35,o:{y:1.4},solid:false,wall:'any',draw(T){T.box(0,1.3,0,.03,0,.22,0x8a6a4a,{f:'flrtu'});for(let i=0;i<9;i++){const x=.08+i*.142,h=T.rr(.12,.2);T.box(x-.03,x+.03,.03,.05,.06,.16,0xb08657,{f:'flrt'});T.bar([x,.05,.11],[x,h,.11],.022,T.pick([0xc09a68,0xb08657,0xa87848]));T.ball(x,h+.035,.11,.032,0xc09a68,{n:5,m:3})}}},{say:"Nine more, on the shelf. They're all looking the same way, at whoever's by the door."});beds(H,1,{quilt:0x9a6a4a,w:.86,patch:1});H.put(potstove,{top:2.6});H.put(hatwall,{w:.8,n:2});H.put('bookcase',{full:.5});H.put('stool');H.mid(dog,{gap:0,c:0xc98f5a});return 1}}),
 folk:`Asa Quarles|7 21|whittle rockq|short old
hi: Hold it there. ... No, you've moved. It was the chin I wanted.
again: You've come back in different. I'd just got the shoulders.
whittle: You take off everything that isn't Hoyt.
rockq: It's a good room. It's got the sun till ten and the breeze after. She's got the pie.
self: I've done about sixty. I haven't done me. I leave a gap where I'd be.
bye: Walk across, would you? Slowly. ... Thank you. That's a hard thing, a walk.

Olive Quarles|7 21|stove sink table|bun apron=6a7f6a
hi: Has he put a knife near you? He'll want your chin.
again: Whose go is it? Don't tell me what he's got.
stove: I shout across, "It's ready," and it goes out one end of the breeze and he comes in the other.
sink: Shavings. In the soap, in the bed. I've had one in a cake.
table: Double four. He's been sitting on that since Easter.
self: He did me first. He got the hands right. He said that he'd do the face when he was sure.
bye: Shut it quick, or the breeze plays for me.`});
I.T3={bales,bale,stall,horse,saddle,tack,hatwall,boots,rocker,trunk,screen,photos,mapW,tires,hides,barrelhorse,rackS,washstand,range,potstove,crock,poles,sacks,trough,bunk,dog,cat,hen,cfan,fan,santo,ristra,keysW,lantern};
I.here=(I.here||0)+1;
})(typeof window!=='undefined'?window:globalThis);
