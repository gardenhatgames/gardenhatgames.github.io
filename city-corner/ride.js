// Getting on the train. The trains go by the clock whether you're there or not (traffic.js). Here: the gates and doors you can walk through, the inside of a carriage, the seats,
// the people who take the train too (their words are in riders.js), and how you and the camera are carried along. Nobody tells you where it goes: that's on the strip over the doors.
(function(root){
'use strict';
const W=root.WORLD,T=W&&W.TRAFFIC,LN=W&&W.LINE;if(!T||!LN||!LN.car)return;
const C=W.CITY,{hyp,clamp,lerp,dice}=C,ST=LN.stops,FL=.78,HL=6.4,HW=1.35,wrap=a=>{while(a>Math.PI)a-=Math.PI*2;while(a<-Math.PI)a+=Math.PI*2;return a},hash=s=>{let h=7;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619)>>>0;return h};
/* ---------- the stations, as the people see them ---------- */
// E: where the platform's edge is, seen from the line; at(k,d): beside gate k, d in from the edge
for(const S of ST){if(S.old){S.P=W.PLAT;S.E=3.5;S.gv=3.68;const q=LN.point(S.s,6);S.x=q[0];S.z=q[1]}else{S.E=-.25*S.p;S.gv=-.18*S.p}
 S.at=(g,d)=>{const q=LN.point(S.s+g,S.E+S.p*d);return[q[0],q[1]]};
 // from the platform down to the street
 S.down=()=>{if(S.old)return[[-101,-17.75],[-99.2,-17.75],[-99.2,-7.2],[-97.4,-5.7]];const p=S.p,sg=S.stair,q=LN.point(sg,p*2.3),e=S.ml+(S.n[1]-1)*LN.rn;return[[q[0],q[1]],S.fx(sg,p*4.35),S.fx(S.ml-.72,p*4.45),S.fx(S.ml-.72,p*5.95),S.fx(e+1.0,p*5.95)]}}
const gates=[];for(const S of ST)for(const g of LN.gates){const q=LN.point(S.s+g,S.gv);gates.push({S,g,x:q[0],z:q[1],hx:q[2],hz:q[3],o:0})}
/* ---------- the carriages ---------- */
const CARS=[];for(let i=0;i<5;i++)for(const e of[-6.5,6.5]){const c={hold:1,flow:1,i,e,id:CARS.length,x:0,y:-99,z:0,hx:1,hz:0,p:0,mx:0,mz:0,dth:0,v:0,dir:1,parts:[],on:false,open:0,side:1};
 // part: u along, v across to the right of the way east, half sizes, from, to over the rail
 const add=(u,v,hu,hv,y0,y1,k)=>{const q={u,v,hx:hu,hz:hv,Y0:y0,Y1:y1,k:k||0};c.parts.push(q);return q};
 for(let u=-HL+.8;u<HL;u+=1.6)add(u,0,.81,HW,.1,FL);
 for(const s of[-1,1]){for(const[a,b]of[[-HL,-3.62],[-2.38,2.38],[3.62,HL]]){add((a+b)/2,s*(HW-.04),(b-a)/2,.04,FL,3.05);for(let u=a+.15,n=Math.ceil((b-a-.3)/2.3),w=(b-a-.3)/n,j=0;j<n;j++)add(u+w*(j+.5),s*(HW-.3),w/2,.22,FL,3.05)}/* nobody stands on the seats */for(const d of[-3,3]){c['d'+d+s]=add(d,s*(HW-.03),.62,.03,FL,3.05,2);c['l'+d+s]=add(d,s*(HW+.2),.6,.26,FL-.12,FL-.01,3)}}
 for(const s of[-1,1]){add(s*(HL-.04),0,.04,HW,FL,3.05);/* the gate to where the driver stands */add(s*5.5,0,.04,HW,FL,FL+1.1)}add(0,0,HL,HW,2.86,3.05,4);
 for(const u of[-5.2,-1.6,1.6,5.2])add(u,0,.03,.03,FL,2.85);
 CARS.push(c)}
const world=W.LINE.world=(c,u,v)=>[c.x+c.hx*u-c.hz*v,c.z+c.hz*u+c.hx*v],local=(c,x,z)=>[(x-c.x)*c.hx+(z-c.z)*c.hz,(z-c.z)*c.hx-(x-c.x)*c.hz],floor=(c,u)=>c.y+FL+c.p*u;
const O={};
function place(c,a){LN.car(a,c.e,O);const nu=c.y<-50;c.mx=nu?0:O.x-c.x;c.mz=nu?0:O.z-c.z;c.my=nu?0:O.y-c.y;c.dth=nu?0:wrap(Math.atan2(O.hz,O.hx)-Math.atan2(c.hz,c.hx));if(hyp(c.mx,c.mz)>4)c.mx=c.mz=c.my=c.dth=0;Object.assign(c,O);c.sp=a.v*a.dir}
function shape(c){const c0=c.hx,s=c.hz;for(const q of c.parts){const p=world(c,q.u,q.v);q.x=p[0];q.z=p[1];q.c=c0;q.s=s;const a=Math.abs(c0),b=Math.abs(s),X=q.hx*a+q.hz*b,Z=q.hx*b+q.hz*a;q.x0=q.x-X;q.x1=q.x+X;q.z0=q.z-Z;q.z1=q.z+Z;const y=c.y+c.p*q.u;q.y0=y+q.Y0;q.y1=y+q.Y1;if(q.k===2&&q.off||q.k===3&&!q.out||q.k===4&&me&&me.i===c.i)q.y0=q.y1=-60}}
/* ---------- each step: where they are, and you in them ---------- */
let me=null,trips=[0,0,0,0,0],live=[];const A={};
const inside=(c,p)=>{const[u,v]=local(c,p.x,p.z);return Math.abs(u)<HL&&Math.abs(v)<HW&&p.y>c.y+FL-.5&&p.y<c.y+2.9?[u,v]:null};
const G_={v:0,flow:1,hx:1,hz:0,mx:0,mz:0,dth:0,parts:[]};
function move(w,dt){const p=w.p,L=LN.at(w.t);if(p.ride){me=null;p.inn=false}
 const far=!me&&(p.x<-1500||p.x>1200);let at=null;const was=me;
 // you, by where they stood a moment ago
 if(me){const q=p.sit?p.sit.tr?1:null:inside(me,p);if(!q){me=null}}
 if(!me&&!p.ride&&!far)for(const c of CARS)if(c.on&&(at=inside(c,p))){me=c;break}
 live.length=0;for(const c of CARS){const a=L[c.i];if(far){c.on=false;c.y=-99;continue}const q=LN.point(a.s+c.e,0),d=hyp(q[0]-p.x,q[1]-p.z);if(d>26&&c!==me&&!(me&&me.i===c.i)){c.on=false;c.y=-99;continue}
  place(c,a);c.on=true;c.a=a;const S=a.stop>=0?ST[a.stop]:null;c.open=S?a.open:0;c.side=S?S.p:0;c.v=me&&me.i===c.i?0:c.sp;
  for(const d of[-3,3])for(const s of[-1,1]){const go=c.side===s&&c.open>.45;c['d'+d+s].off=go;c['l'+d+s].out=c.side===s&&c.open>.2}
  shape(c);live.push(c);w.solid.push(c)}
 // the gates of the station you're by
 G_.parts.length=0;let nr=false;for(const g of gates){if(hyp(g.x-p.x,g.z-p.z)>30)continue;nr=true;let o=0;for(const a of L)if(a.stop>=0&&ST[a.stop]===g.S)o=a.open;g.o=o;if(o>.45)continue;const q=g.q||(g.q=(()=>{const X=LN.gw*Math.abs(g.hx)+.05*Math.abs(g.hz),Z=LN.gw*Math.abs(g.hz)+.05*Math.abs(g.hx),y=g.S.P;return{x:g.x,z:g.z,c:g.hx,s:g.hz,hx:LN.gw,hz:.05,x0:g.x-X,x1:g.x+X,z0:g.z-Z,z1:g.z+Z,y0:y-.2,y1:y+1.5}})());G_.parts.push(q)}if(nr)w.solid.push(G_);
 if(me){const c=me,a=c.a;p.car=c;
  if(p.sit&&p.sit.tr){const s=p.sit.tr,q=world(c,s.u,s.v),b=world(c,s.u,s.v*.4);p.x=q[0];p.z=q[1];p.y=p.sit.y=floor(c,s.u);p.vis=p.y;p.sit.bx=b[0];p.sit.bz=b[1];p.f=wrap(p.f+c.dth)}
  else{p.f+=c.dth;const n=local(c,p.x-0,p.z-0);p.vis+=c.my||0;
   // nobody gets caught in a door: whoever stands in it when it closes is let in or out
   if(c.open<.97&&c.open>.02&&a.left<4&&Math.abs(Math.abs(n[0])-3)<.8&&c.side*n[1]>.72){const k=c.side*n[1]<1.12?-1:1;p.x-=c.hz*c.side*k*dt*1.9;p.z+=c.hx*c.side*k*dt*1.9}}
  p.inn=a.v>.02||c.open<.05}
 else{if(p.inn)p.inn=false;if(p.sit&&p.sit.tr)p.sit=null;
  if(nr&&!p.ride)for(const c of live)if(c.open<.97&&c.open>.02&&c.a.left<4){const n=local(c,p.x,p.z);if(Math.abs(p.y-c.y-FL)<.5&&Math.abs(Math.abs(n[0])-3)<.8&&c.side*n[1]>=HW&&c.side*n[1]<HW+1){p.x-=c.hz*c.side*dt*1.9;p.z+=c.hx*c.side*dt*1.9}}}
 if(was!==me&&me)w.rodeTrain=1;people(w,dt,L);drivers(w,L)}
/* ---------- the camera goes along ---------- */
let hold=null;const CAM={turn:1.7};
const carry=(cs,p)=>{if(!me){hold=null;return null}if(hold&&hold.i===me.i&&cs.tx!==null){const c=CARS[hold.id],q=world(c,hold.u,hold.v);cs.tx=q[0];cs.tz=q[1];cs.ty=c.y+hold.y;cs.yaw+=wrap(Math.atan2(c.hz,c.hx)-hold.a);}return CAM};
const keep=cs=>{if(!me)return;const q=local(me,cs.tx,cs.tz);hold={i:me.i,id:me.id,u:q[0],v:q[1],y:cs.ty-me.y,a:Math.atan2(me.hz,me.hx)}};
const free=(x,y,z,dx,dy,dz,D)=>{const c=me;if(!c)return D;const[u,v]=local(c,x,z),du=dx*c.hx+dz*c.hz,dv=dz*c.hx-dx*c.hz,Y=y-c.y;let t=D;const lim=(o,d,a,b)=>{if(d>1e-6)t=Math.min(t,(b-o)/d);else if(d<-1e-6)t=Math.min(t,(a-o)/d)};lim(u,du,-HL+.2,HL-.2);const b=c.side&&c.open>.5&&Math.abs(Math.abs(u)-3)<.5?.6:0;lim(v,dv,-HW+.17-(c.side<0?b:0),HW-.17+(c.side>0?b:0));lim(Y,dy,FL+.15,2.7);return Math.max(.05,t)};
// if the page closes while you're on it, you find yourself where it stops next
const off=w=>{if(!me)return null;const a=me.a||LN.at(w.t)[me.i];let S=a.stop>=0?ST[a.stop]:null;if(!S)for(const q of a.dir>0?ST:ST.slice().reverse())if((q.s-a.s)*a.dir>0){S=q;break}if(!S)return null;const q=S.at(1.5,1.5);return[+q[0].toFixed(2),+S.P.toFixed(2),+q[1].toFixed(2),0]};
/* ---------- the people on it ----------
 Every train has sixteen places taken or not for so many stops, leg after leg, there and back. That's worked out from the train, its trip and the hour, so it's the same whether you look or not */
const SK=[0xf0cbb0,0xe3b48f,0xd9a07a,0xc98f67,0xb97c56,0x9a6544,0x7a5038,0x6b4531],HA=[0x191516,0x2b211d,0x4a3a2c,0x6b5138,0x8a4a2c,0xa8703f,0xb9b2aa,0xe6e3dc],TO=[0x8fa3b0,0xa9577a,0x6fa08f,0xc9503f,0xe8b84a,0x47617a,0x7a4a6b,0xf1ece0,0x54705a,0xd98b3a,0x5f8fa8,0x8c3b45,0x6a7f4a,0x3f5f86],LE=[0x3a3f4d,0x51505a,0x4a4038,0x34506b,0x5c5a4a,0x2f3340],EX=[0x35506b,0x8c3b45,0x3f6b66,0xe8b84a,0x8d6a47,0x35373f];
const PL=[];{const S=[-4.7,-1.95,-1.05,-.1,.85,1.85,4.45];for(const e of[-6.5,6.5])for(const s of[-1,1])for(const u of S)PL.push({e,u,v:s*(HW-.36),sit:1});for(const e of[-6.5,6.5])for(const[u,v]of[[-4.05,.2],[-1.95,-.25],[1.98,.22],[4.0,-.22]])PL.push({e,u,v,sit:0})}
const legOf=a=>{// how many stops since it left the west end: 0..15, and 8 is the far end
 if(a.stop>=0)return a.dir>0?a.stop:16-a.stop;let i=0;while(i<ST.length-1&&ST[i+1].s<=a.s)i++;return a.dir>0?i:16-i-1};
const stopOf=l=>l<=8?l:16-l;
const REG=root.RIDERS=root.RIDERS||[],OFTEN=root.RIDERSBY=root.RIDERSBY||[];
const busy=(h,l)=>{const s=stopOf(l);let k=h<5?.1:h<6.5?.3:h<9.5?.64:h<16?.42:h<19?.66:h<22?.38:h<24?.28:.14;if(s<2)k*=.45;else if(s===8)k*=.75;return k};
const memo=new Map();
function rides(w,i,n){const key=i+'.'+n;let R=memo.get(key);if(R)return R;R=[];const r=dice(i*7919+n*104729+(w.day|0)*31+5);const PLs=PL.slice();for(let k=PLs.length-1;k>0;k--){const j=r()*(k+1)|0;[PLs[k],PLs[j]]=[PLs[j],PLs[k]]}let st=0;const seats=PLs.filter(q=>q.sit||st++<2);
 for(let k=0;k<seats.length;k++){let l=r()*4|0;while(l<16){const end=l<8?8:16,len=1+(r()*Math.min(5,end-l)|0);R.push({k,n:R.length,pl:seats[k],a:l,b:Math.min(end,l+len),r:r(),x:r(),id:'tr'+key+'.'+R.length});l=Math.min(end,l+len)+(r()*3|0)}}
 memo.set(key,R);if(memo.size>12)memo.delete(memo.keys().next().value);return R}
const tripOf=(i,t)=>Math.floor((t+137+i*LN.period/5)/LN.period);
// who it is: somebody who takes this train at this hour, or anybody
function who(w,q){if(q.who!==undefined)return q.who;const h=w.hour%24;if(q.r>=busy(h,q.a))return q.who=null;const R=dice(hash(q.id)+7),u=a=>a[R()*a.length|0];
 if(q.x<.55&&REG.length){const L=[];for(let j=0;j<REG.length;j++){const v=REG[j],H=Array.isArray(v.hours[0])?v.hours:[v.hours];if(!H.some(([a,b])=>h>=a&&h<b||h+24<b))continue;if(v.from&&!v.from.includes(ST[stopOf(q.a)].id))continue;if(v.stand!==undefined&&!!v.stand===!!q.pl.sit)continue;if(folk.some(a=>a.V===v)||[...memo.values()].some(M=>M.some(o=>o.who&&o.who.v===v&&o!==q)))continue;L.push(v)}if(L.length){const v=u(L),k=Object.assign({skin:u(SK),hair:u(HA),top:u(TO),legs:u(LE),style:'short',h:.95+R()*.1},v.look||{});if(k.old){k.h=v.look.h||.94;if(!v.look.hair)k.hair=0xd0cbc2;delete k.old}if(k.kid){k.h=k.kid;delete k.kid}return q.who={v,name:v.name,look:k}}}
 const kid=h>7&&h<9||h>14.5&&h<18?R()<.18:false,k={skin:u(SK),hair:u(HA),top:TO[(q.k*5+q.n*3+(hash(q.id.split('.')[0])%14))%14],legs:u(LE),h:kid?.68+R()*.12:.91+R()*.16,style:u(['short','short','bun','long','tail','afro',kid?'short':'beard'])};if(kid)k.pack=u(EX);else{const t=R();if(t<.2)k.bag=u(EX);else if(t<.32)k.pack=u(EX);else if(t<.42)k.sack=u([0xe9dcc3,0x9cc3c9,0xd9b48a]);if(R()<.18)k.cap=u(EX);if(R()<.3)k.coat=1;if(R()<.13)k.scarf=u(EX);if(R()<.12)k.glasses=1}return q.who={v:null,name:'Somebody',look:k,kid}}
let folk=[],deck=null;const sees={r:0};
const voice=(w,a)=>{const L=x=>Array.isArray(x)?x.slice():x?[x]:null,v=a.V;if(v){const V=W.tied?W.tied('ride',v):v,any=L(V.now)||L(V.hello);return{brief:V.story?undefined:1,ask:'',hello:L(V.hello),again:L(V.again)||L(V.hello),now:new Proxy({},{get:()=>any}),story:V.story,stay:V.stay,self:L(V.self)||any,about:{},bye:L(V.bye)||L(V.hello)}}
 if(!deck){deck=OFTEN.map((_,i)=>i);const R=dice((w.day|0)*7+3+((w.t*1000)|0)%997);for(let i=deck.length-1;i>0;i--){const j=R()*(i+1)|0;[deck[i],deck[j]]=[deck[j],deck[i]]}}
 const h=w.hour%24;let k=deck.findIndex(i=>{const t=OFTEN[i].w||'';return a.kid===t.includes('k')&&(t.includes('n')?h>21||h<5:h<=22.5&&h>=5)&&(!t.includes('m')||h<10)&&(!t.includes('e')||h>16)});if(k<0)k=0;const i=deck.splice(k,1)[0];if(i===undefined)return{brief:1,hello:['Morning.'],again:['Hm.'],now:{walk:['Home.']},self:['Me? Two more stops.'],about:{},bye:['Bye.']};deck.push(i);const e=OFTEN[i];return{brief:1,ask:'',hello:L(e.h),again:L(e.b),now:new Proxy({},{get:()=>L(e.g)}),self:L(e.y||e.g),about:{},bye:L(e.b)}};
const step_=(x,z,y)=>{const t=root.SIM.floorAt(x,z,y+.5,.12);return t&&t.y>-8?t.y:y};
function born(w,q,i,mode){const o=who(w,q);if(!o)return null;const id=o.v?'tr:'+o.v.name:q.id;if(w.people.some(a=>a.id===id))return null;const S0=ST[stopOf(q.a)],R=dice(hash(q.id)),a={id,q:{id,name:o.name,look:o.look,pace:(o.v&&o.v.pace||1.1+R()*.35)*(o.kid?1.1:1),pass:!o.v||!o.v.name,day:{}},x:0,y:0,z:0,f:0,sp:0,path:[],spot:null,wait:0,gait:0,talk:false,blocked:0,ghost:0,met:!!(w.metIn&&w.metIn.has(id)),sit:0,cross:0,i:hash(q.id)%97,ox:0,oz:0,out:1,own,p:{pose:'stand',k:'t'},V:o.v,kid:!!o.kid,R,ride:q,tr:i,trip:q.trip,at:null};
 a.key=id+'@';W.SPOTS[a.key]=[null,0,0,0,'sit',.42];
 if(mode==='in'){a.st='in';a.lu=q.pl.u;a.lv=q.pl.v;a.e=q.pl.e;if(q.pl.sit){a.spot=a.key;a.sit=1;a.p.pose='sit'}else a.spot=null}
 else{// on the platform, by one of the gates; or on the way up if you could see them turn up out of nowhere
  a.st='wait';a.S=S0;a.gate=nearGate(q.pl);let g;for(let k=0;k<9;k++){g=S0.at(a.gate+(R()-.5)*(2.6+k*.5),.75+R()*1.7);if(!folk.some(o=>o.st==='wait'&&o.to&&hyp(o.to[0]-g[0],o.to[1]-g[1])<.62))break}a.to=g;const P=S0.down(),f=P[P.length-1],pd=hyp(g[0]-w.p.x,g[1]-w.p.z);
  if(mode==='up'&&hyp(f[0]-w.p.x,f[1]-w.p.z)>5){const y=step_(f[0],f[1],(S0.old?W.F0:S0.g0)+.6);a.x=f[0];a.z=f[1];a.y=y;a.path=P.slice().reverse().slice(1).concat([g]).map(q=>({x:q[0],z:q[1]}))}else if(mode==='up'&&pd<16)return null;else{a.x=g[0];a.z=g[1];a.y=S0.P}}
 root.WORDS&&(root.WORDS.TALK[id]=voice(w,a));frame(a);folk.push(a);w.people.push(a);return a}
const nearGate=pl=>pl.e+(pl.u<0?-3:3);
const drop=(w,a)=>{if(a.met&&a.V)(w.metIn||(w.metIn=new Set())).add(a.id);a.dead=1;if(W.INS&&W.INS.goneFolk)W.INS.goneFolk.push(a.id);if(root.WORDS)delete root.WORDS.TALK[a.id];delete W.SPOTS[a.key]};
const carOf=a=>CARS[a.tr*2+(a.e>0?1:0)];
const frame=a=>{if(a.st!=='in'&&a.st!=='go')return;const c=carOf(a);if(!c.on)return;const q=world(c,a.lu,a.lv);a.x=q[0];a.z=q[1];a.y=floor(c,a.lu)};
function walk(a,g,dt,v){const dx=g.x-a.x,dz=g.z-a.z,d=hyp(dx,dz);a.sp+=clamp(v-a.sp,-dt*6,dt*3.5);if(d>1e-3){a.f+=wrap(Math.atan2(dz,dx)-a.f)*Math.min(1,dt*7);const s=Math.min(a.sp*dt,d);a.x+=dx/d*s;a.z+=dz/d*s;a.gait+=s}return d<.13}
function own(w,a,dt){const p=w.p,L=LN.at(w.t)[a.tr],q=a.ride,pd=hyp(p.x-a.x,p.z-a.z),here=Math.abs(p.y-a.y)<1.3,c=carOf(a);
 if(a.st==='in'||a.st==='go'){if(!c.on){a.dead=1;return}a.f=wrap(a.f+c.dth)}
 a.look=null;const chat=a.talk;
 if(chat){a.sp=0;const f=Math.atan2(p.z-a.z,p.x-a.x);if(!a.sit)a.f+=wrap(f-a.f)*Math.min(1,dt*7);a.look=f}
 else if(here&&pd<2.2&&Math.sin(w.t*.4+a.i)>.1)a.look=Math.atan2(p.z-a.z,p.x-a.x);
 if(a.st==='in'){const s=q.pl.sit&&!a.up,A_=Math.atan2(c.hz,c.hx);a.sit+=clamp((s?1:0)-a.sit,-dt*2.2,dt*2.2);if(s){a.spot=a.key;W.SPOTS[a.key][3]=(A_+(a.lv>0?-1:1)*Math.PI/2)*180/Math.PI;a.f+=wrap(A_+(a.lv>0?-1:1)*Math.PI/2-a.f)*Math.min(1,dt*6)}else if(!chat&&a.sit<.05){a.spot=null;if(!a.up)a.f+=wrap(A_+(a.lv>0?-1:1)*(1.2+a.i%5*.1)-a.f)*Math.min(1,dt*3)}
  a.sp=0;frame(a);if(chat)return;const leg=legOf(L),due=q.b<=leg+1||a.trip!==tripOf(a.tr,w.t);
  // a little before their stop they get up; when the doors are open they go
  const b=q.b===16?0:stopOf(q.b),left=Math.abs(ST[b].s-L.s);if(!a.up&&due&&(L.stop===b||left<46+a.i%5*9)&&!(L.stop===b&&L.in<.1&&leg===q.a))if(q.b===leg+1||L.stop===b&&leg!==q.a){a.up=1;a.gx=(a.lu<0?-3:3)+((a.i%5)-2)*.12}
  if(a.up&&a.sit<.05){const S=L.stop>=0?ST[L.stop]:null;const side=ST[b].p,gv=side*(.35+(a.i%3)*.18);if(S&&(S===ST[b]||leg>=q.b)&&L.open>.8&&L.left>3){a.st='go';a.S=S;a.t0=0;a.gate=a.e+(a.lu<0?-3:3);return}
   const du=a.gx-a.lu,dv=gv-a.lv,d=hyp(du,dv);let v=Math.min(1,.9);if(folk.some(o=>o!==a&&o.st==='in'&&o.up&&o.tr===a.tr&&o.e===a.e&&hyp(o.lu-a.lu-du/(d||1)*.4,o.lv-a.lv-dv/(d||1)*.4)<.42&&o.i<a.i))v=0;if(d>.08){a.sp=v;const s=Math.min(d,v*dt);a.lu+=du/d*s;a.lv+=dv/d*s;a.gait+=s;if(v)a.f+=wrap(A_+Math.atan2(dv,du)-a.f)*Math.min(1,dt*6)}else a.f+=wrap(A_+side*Math.PI/2-a.f)*Math.min(1,dt*4);frame(a)}
  return}
 if(a.st==='go'){// through the door and over the edge, into the station
  a.sit=0;a.spot=null;const S=a.S,s=S.p,gu=a.e+(a.lu<0?-3:3);if(chat)return;a.t0+=dt;if(a.t0<(a.i%4)*.55){a.sp=0;frame(a);return}if(a.lv*s<HW+.75){const u1=(a.lu<0?-3:3),du=u1-a.lu;a.sp+=clamp(a.q.pace-a.sp,0,dt*3);a.lu+=clamp(du,-dt*1.2,dt*1.2);a.lv+=s*a.sp*dt*(Math.abs(du)>.45?.25:1);a.gait+=a.sp*dt;a.f+=wrap(Math.atan2(c.hz,c.hx)+s*Math.PI/2-a.f)*Math.min(1,dt*7);frame(a);a.y=S.P;return}
  a.st='out';a.tr0=a.tr;const D=S.down();a.path=[S.at(gu,1.3+(a.i%4)*.3),...D].map(q=>({x:q[0],z:q[1]}));return}
 if(a.st==='out'||a.st==='wait'){if(a.st==='out'&&chat)return;
  const g=a.path[0];if(g&&!chat){let v=a.q.pace;if(here&&pd<.8&&(p.x-a.x)*(g.x-a.x)+(p.z-a.z)*(g.z-a.z)>0){a.blocked+=dt;if(a.blocked<1.3)v=0;else a.ghost=2.5}else a.blocked=Math.max(0,a.blocked-dt);if(a.y>1&&a.path.length>1)v=Math.min(v,1.15);const ok=walk(a,g,dt,v);if(ok)a.path.shift();const y=step_(a.x,a.z,a.y);a.y+=clamp(y-a.y,-dt*4,dt*4)}
  else if(a.st==='out'){// down in the street: from here they walk home like everybody
   if(a.S.old){if(!a.far){a.far=1;a.path=[{x:-46,z:-5.7},{x:-20,z:-5.6},{x:20,z:-5.6},{x:112,z:-5.6}]}else a.dead=1}else if(T.enter&&T.enter(w,a.x,a.z,a.q.look,a.q.pace))a.dead=1;else if(pd>7||(a.late=(a.late||0)+dt)>6)a.dead=1;return}
  if(a.st==='wait'&&!a.path.length){a.sp=0;const S=a.S,f=Math.atan2(S.at(a.gate,0)[1]-a.z,S.at(a.gate,0)[0]-a.x);if(!chat)a.f+=wrap(f+Math.sin(w.t*.13+a.i)*.7-a.f)*Math.min(1,dt*3);
   if(!chat&&L.stop>=0&&ST[L.stop]===S&&legOf(L)===q.a&&L.open>.8&&L.in>3.2+(a.i%6)*.8&&L.left>4){a.st='in2';a.path=[S.at(a.gate,.75),S.at(a.gate,.1)].map(q=>({x:q[0],z:q[1]}))}
   else if(L.stop<0&&legOf(L)===q.a&&a.trip===tripOf(a.tr,w.t)||legOf(L)>q.a&&a.trip===tripOf(a.tr,w.t)||tripOf(a.tr,w.t)>a.trip){a.missed=(a.missed||0)+dt;if(a.missed>4&&!chat){a.st='out';a.path=S.down().map(q=>({x:q[0],z:q[1]}))}}}
  return}
 if(a.st==='in2'){// getting on
  const g=a.path[0];if(g){if(walk(a,g,dt,a.q.pace))a.path.shift();a.y=a.S.P;if(L.left<1.4){a.st='wait';a.path=[{x:a.to[0],z:a.to[1]}]}return}if(!c.on){a.dead=1;return}const C_=CARS[a.tr*2+(q.pl.e>0?1:0)];a.e=q.pl.e;if(a.lu===undefined||a.b1===undefined){a.b1=1;[a.lu,a.lv]=local(C_,a.x,a.z)}
  // over the sill, along the middle, to the place
  const s=a.S.p,A_=Math.atan2(C_.hz,C_.hx);let tu,tv;if(a.b1===1){tu=a.lu<0?-3:3;tv=s*.15;if(Math.abs(a.lv-tv)<.12)a.b1=2}if(a.b1===2){tu=q.pl.u;tv=q.pl.sit?q.pl.v*.25:q.pl.v;if(Math.abs(a.lu-tu)<.12)a.b1=3}if(a.b1===3){tu=q.pl.u;tv=q.pl.v;if(Math.abs(a.lv-tv)<.1){a.st='in';a.lu=tu;a.lv=tv;a.spot=q.pl.sit?a.key:null;a.p.pose=q.pl.sit?'sit':'stand';a.up=0;return}}
  const du=tu-a.lu,dv=tv-a.lv,d=hyp(du,dv);a.f=wrap(a.f+C_.dth);if(d>1e-3){a.sp+=clamp(1.05-a.sp,-dt*4,dt*4);const k=Math.min(d,a.sp*dt);a.lu+=du/d*k;a.lv+=dv/d*k;a.gait+=k;a.f+=wrap(A_+Math.atan2(dv,du)-a.f)*Math.min(1,dt*7)}const o=world(C_,a.lu,a.lv);a.x=o[0];a.z=o[1];a.y=Math.abs(a.lv)>HW?a.S.P:floor(C_,a.lu)}}
/* who has to be there: round you on a platform, and in the train you're in or that is standing by you */
let tick=0,peop=-1,want=[];const isPeopled=i=>i===peop;
function people(w,dt,L){const p=w.p;if(w.noFolk){peop=me?me.i:-1;return}
 if(folk.some(a=>a.dead)){for(const a of folk)if(a.dead&&!a.gone_){a.gone_=1;drop(w,a)}w.people=w.people.filter(a=>!a.gone_);folk=folk.filter(a=>!a.gone_)}
 if(tick++%3)return;
 // the station you're up at
 let S=null;for(const q of ST)if(hyp(q.x-p.x,q.z-p.z)<34&&p.y>q.P-3.2){S=q;break}
 // the train whose people are real: yours, or the one coming in or standing where you wait
 let t=me?me.i:-1;if(t<0&&S){let m=1e9;for(let i=0;i<5;i++){const a=L[i],d=Math.abs(a.s-S.s);if(d<56&&(a.stop>=0||(S.s-a.s)*a.dir>0||d<30)&&d<m){m=d;t=i}}}
 if(t>=0){const a=L[t],n=tripOf(t,w.t),leg=legOf(a),R=rides(w,t,n);let made=0,miss=0;if(CARS[t*2].on||CARS[t*2+1].on)for(const q of R){if(!(q.a<leg||q.a===leg&&a.stop<0)||q.b<=leg||q.done)continue;if(!who(w,q))continue;if(folk.some(o=>o.ride===q)){q.done=1;continue}q.trip=n;if(made<(peop===t?1:2)){const o=born(w,q,t,'in');q.done=1;if(o)made++}else miss++}
  if(CARS[t*2].on&&CARS[t*2+1].on&&!miss)peop=t;else if(peop!==t)peop=-1}else peop=-1;
 if(peop<0&&t>=0&&me)peop=t;
 // those who wait: for the next train each way
 const s2=S||(me&&me.a&&me.a.stop<0&&me.a.v>0?null:null);const at=[];if(S)at.push(S);if(me){const a=me.a;for(const q of ST)if((q.s-a.s)*a.dir>0&&Math.abs(q.s-a.s)<130)at.push(q)}
 for(const Q of at){const k=ST.indexOf(Q);for(let i=0;i<5;i++){const a=L[i],n=tripOf(i,w.t),leg=legOf(a);for(const l of k===0?[0]:k===8?[8]:[k,16-k]){let nn=n;const gap=a.stop===k&&leg===l?0:l-leg;let g=gap;if(k===0&&leg>12){g=16-leg;nn=n+1}if(g<0||g>2||g===0&&!(a.stop===k&&a.in<3))continue;const d=Math.abs(a.s-Q.s);if(g>0&&d>620)continue;let made=0;for(const q of rides(w,i,nn)){if(q.a!==l||q.w)continue;if(!who(w,q)){q.w=1;continue}const start=60+q.x*560;if(d>start&&g>0)continue;q.trip=nn;const first=!Q.seen||w.t-Q.seen>2;const o=born(w,q,i,first||me||d<Math.min(start-40,90)?'there':'up');q.w=1;if(o&&++made>1)break}}}Q.seen=w.t}
 for(const a of folk){if(a.talk||w.talk&&w.talk.a===a)continue;const d=hyp(a.x-p.x,a.z-p.z);if(a.st==='in'||a.st==='go'||a.st==='in2'){if(a.tr!==t&&d>40||!carOf(a).on){a.dead=1;a.ride.done=0}}else if(d>70||a.st==='wait'&&d>48&&!at.includes(a.S)){a.dead=1;a.ride.w=0}}}
/* ---------- who drives ----------
   Where they are follows from where the train is: at the front, looking out; and when the line ends, out by one door, along the platform and in by the last one, to the other end */
const DV=[null,null,null,null,null],WAY=[[12.42,0],[9.5,0],[9.5,2.3],[-9.5,2.3],[-9.5,0],[-12.42,0]],WL=[0];for(let i=1;i<WAY.length;i++)WL.push(WL[i-1]+hyp(WAY[i][0]-WAY[i-1][0],WAY[i][1]-WAY[i-1][1]));
const drive=(a,o)=>{const end=a.stop===0||a.stop===8,T_=WL[WL.length-1];o.go=false;let m=a.dir>0?0:T_;if(end){const t0=a.stop===8?16:1.4,v=a.stop===8?1.15:1.62,k=clamp((a.in-t0)*v,0,T_);m=a.stop===8?k:T_-k;o.go=k>0&&k<T_}
 let i=1;while(i<WL.length-1&&m>WL[i])i++;const k=(m-WL[i-1])/(WL[i]-WL[i-1]),s=a.stop>=0?ST[a.stop].p:1;o.U=lerp(WAY[i-1][0],WAY[i][0],k);o.V=lerp(WAY[i-1][1],WAY[i][1],k)*s;const b=a.stop===8?1:-1;o.du=o.go?(WAY[i][0]-WAY[i-1][0])*b:o.U;o.dv=o.go?(WAY[i][1]-WAY[i-1][1])*b*s:0;return o};
(W.POSE=W.POSE||{}).drive=(t,a)=>{const k=Math.max(0,Math.sin(t*.31+(a&&a.i||0)))**6;return{lean:-.06,ry:0,ar:[.62+k*.22,.7],el:[.55,.5+Math.sin(t*.5)*.05]}};const DO={};function dOwn(w,a,dt){const L=LN.at(w.t)[a.tr],o=drive(L,DO),e=o.U>0?6.5:-6.5,c=CARS[a.tr*2+(e>0?1:0)],p=w.p;if(!c.on){a.dead=1;return}const u=o.U-e,q=world(c,u,o.V),x=a.x,z=a.z;a.x=q[0];a.z=q[1];a.y=Math.abs(o.V)>HW+.1&&L.stop>=0?ST[L.stop].P:floor(c,u);a.e=e;const f=Math.atan2(c.hz*o.du+c.hx*o.dv,c.hx*o.du-c.hz*o.dv);if(a.f0===undefined){a.f=f;a.f0=1}a.f=wrap(a.f+c.dth+wrap(f-a.f)*Math.min(1,dt*7));if(o.go){a.spot=null;const d=Math.min(.1,hyp(a.x-x,a.z-z));a.sp=d/Math.max(dt,1e-3);a.gait+=d}else{a.sp=0;a.spot=a.key}
 a.look=a.talk&&!o.go?Math.atan2(p.z-a.z,p.x-a.x):null}
function drivers(w,L){const h=w.hour%24;for(let i=0;i<5;i++){let a=DV[i];if(a&&(a.dead||!w.people.includes(a))){DV[i]=a=null}if(w.noFolk||a)continue;const o=drive(L[i],DO),c=CARS[i*2+(o.U>0?1:0)];if(!c.on||!root.DRIVERS)continue;const v=root.DRIVERS[i][h>=4.5&&h<14?0:1],k=Object.assign({hair:0x4a3a2c},v.look);if(k.old){k.h=k.h||.95;k.hair=0xd0cbc2;delete k.old}const id='tr:'+v.name;if(w.people.some(q=>q.id===id))continue;
 a={id,q:{id,name:v.name,look:k,pace:1.2,day:{}},x:0,y:0,z:0,f:0,sp:0,path:[],spot:null,wait:0,gait:0,talk:false,blocked:0,ghost:0,met:!!(w.metIn&&w.metIn.has(id)),sit:0,cross:0,i:11+i*7,ox:0,oz:0,out:1,own:dOwn,p:{pose:'drive',k:'drive'},V:v,tr:i,at:null,driver:1};a.key=id+'@';W.SPOTS[a.key]=[null,0,0,0,'drive'];root.WORDS&&(root.WORDS.TALK[id]=voice(w,a));dOwn(w,a,0);DV[i]=a;w.people.push(a)}
 for(let i=0;i<5;i++){const a=DV[i];if(a&&a.dead){drop(w,a);const j=w.people.indexOf(a);if(j>=0)w.people.splice(j,1);DV[i]=null}}}
/* ---------- to sit, to look at ---------- */
const LOOKS=root.RIDELOOKS=root.RIDELOOKS||[];
const seats=[];for(const e of[0])for(const s of[-1,1])for(const u of[-4.7,-1.95,-1.05,-.1,.85,1.85,4.45])seats.push({id:'trs'+u+s,tr:{u,v:s*(HW-.36)},x:0,y:0,z:0,h:.42,f:0});
W.FOCUS=W.FOCUS||[];W.FOCUS.push((w,try_)=>{if(!me)return;const c=me,p=w.p,A_=Math.atan2(c.hz,c.hx);for(const l of LOOKS[c.id]||[]){const q=world(c,l.u,l.v);try_('look',l,q[0],p.y,q[1],p.sit?2.2:1.35,.2)}if(p.sit)return;for(const s of seats){const q=world(c,s.tr.u,s.tr.v);if(hyp(q[0]-p.x,q[1]-p.z)>1.4||w.people.some(a=>hyp(a.x-q[0],a.z-q[1])<.6))continue;s.x=q[0];s.z=q[1];s.y=floor(c,s.tr.u);s.f=wrap(A_+(s.tr.v>0?-1:1)*Math.PI/2);try_('sit',s,q[0],s.y,q[1],1.1,-.78)}});
/* ---------- drawing: the gates, the sills, and what's inside the one you're in ---------- */
W.LIVE=W.LIVE||[];W.LIVE.push(K=>{const{THREE,scene}=K,mat=T.many(K,1),G=K.geo(),L=K.geo(),b=(g,x0,x1,y0,y1,z0,z1,c,glow)=>K.tb(g,y0,y1,(x1-x0)/2,(z1-z0)/2,(x1-x0)/2,(z1-z0)/2,c,{x:(x0+x1)/2,z:(z0+z1)/2,glow});
 const y=0xe8b84a;b(G,0,.6,.1,.16,-.025,.025,y);b(G,0,.6,1.22,1.3,-.025,.025,y);for(let i=0;i<5;i++)b(G,.02+i*.135,.05+i*.135,.16,1.22,-.015,.015,y);b(G,.05,.55,.62,.82,-.02,.02,y);
 b(L,-.58,.58,-.05,0,-.23,.23,0x8f959b);b(L,-.58,.58,0,.006,-.23,.23,0x6a6f75);
 const A=T.batch(K,K.fixWinding(G),mat,40,false),B=T.batch(K,K.fixWinding(L),mat,8,false),m=K.mat(false);let ins=null,at=-1;
 const li=(q,k)=>{q.p.array.fill(1,k*4,k*4+4);q.l.array.fill(.1,k*3,k*3+3)};
 return w=>{A.n=B.n=0;const c=K.cam.position;if(!K.sealed())for(const g of gates){const d=hyp(g.x-c.x,g.z-c.z);if(d>K.span(240,470)||A.n>38)continue;let o=0;for(const a of LN.at(w.t))if(a.stop>=0&&ST[a.stop]===g.S)o=a.open;const e=o*o*(3-2*o);for(const s of[-1,1]){const k=A.n++,u=s*(.02+.6*e);T.setM(A.M.instanceMatrix.array,k,g.hx*s,g.hz*s,0,g.x+g.hx*u-g.hz*(e>0?.05*g.S.p:0),g.S.P,g.z+g.hz*u+g.hx*(e>0?.05*g.S.p:0),1,1,1);li(A,k)}}
  for(const q of live){if(!q.side||q.open<=0)continue;for(const d of[-3,3]){if(B.n>7)break;const k=B.n++,v=q.side*(HW-.28+.48*Math.min(1,q.open*2.2)),o=world(q,d,v);T.setM(B.M.instanceMatrix.array,k,q.hx,q.hz,0,o[0],q.y+FL-.012+q.p*d,o[1],1,1,1);li(B,k)}}
  T.finish(A);T.finish(B);
  // the strip with the stops, the cards over the windows: only in the train you're in or could step into
  let n=me?me.id:-1;if(n<0){let m_=9;for(const q of live){const d=hyp(q.x-w.p.x,q.z-w.p.z);if(q.side&&d<m_){m_=d;n=q.id}}}
  if(n!==at){if(ins){scene.remove(ins);ins.geometry.dispose();ins=null}at=n;if(n>=0){const g=C.Pen(THREE,null);inner(g,n);ins=g.done(m,false);ins.name='traffic';ins.frustumCulled=false;ins.matrixAutoUpdate=false;scene.add(ins)}}
  if(ins){const q=CARS[at];ins.visible=q.on;if(q.on){const e=ins.matrix.elements;T.setM(e,0,q.hx,q.hz,q.p,q.x,q.y,q.z,1,1,1);ins.matrixWorldNeedsUpdate=true}}}});
// in the carriage's own measure: u along, v across. dir 1 is east
function inner(g,id){const lo=0xf1e6cb,i=id>>1,col=LN.liv[i],R=dice(id*77+5),wall=(s,a,b)=>s>0?g.frame([b,HW-.062],[a,HW-.062]):g.frame([a,-HW+.062],[b,-HW+.062]);
 for(const s of[-1,1])for(const d of[-3,3]){const F=wall(s,d-1.05,d+1.05),L=F.L;/* the line: nine dots, and their names small */g.rect(F,0,L,2.46,2.7,.03,lo,{g:0x6a5a3a});g.rect(F,.12,L-.12,2.615,2.627,.034,col);for(let k=0;k<ST.length;k++){const t=.14+(L-.28)*k/8,x=s>0?L-t:t;g.rect(F,x-.014,x+.014,2.607,2.635,.037,0x2b2a31);const n=ST[k].name.split(' ');n.forEach((q,j)=>g.text(F,x,2.565-j*.034,.037,.0052,q,0x2b2a31,{g:null}))}}
 const ad=LOOKS[id]||[];for(const l of ad){if(!l.card)continue;const s=l.v>0?1:-1,F=wall(s,l.u-.55,l.u+.55),[bg,fg,...tx]=l.card;g.rect(F,.02,F.L-.02,2.43,2.78,.03,bg,{g:0x4a4030});tx.forEach((t,j)=>{let z=.02;while(g.textW(z,t)>F.L-.14&&z>.004)z*=.93;g.text(F,F.L/2,2.78-.115-j*(.27/tx.length)-(tx.length===1?.06:0),.034,Math.min(z,.19/tx.length/5),t,fg,{g:null})})}
 for(const l of ad)if(l.thing)l.thing(g,l,{lo,col,HW,FL});
 // straps along the middle, each hangs a little its own way
 g.block(0,.0,HL-.5,.014,1,0,2.755,2.782,0xe8b84a,{f:'flrtkb'});for(let u=-5.6;u<5.8;u+=.72){if(Math.min(...[-5.2,-1.6,1.6,5.2].map(q=>Math.abs(q-u)))<.2)continue;const k=(R()-.5)*.05;g.block(u+k*.4,0,.012,.008,1,0,2.34,2.76,0x8d6a47,{f:'flrk'});g.block(u+k,0,.055,.012,1,0,2.3,2.33,0xf1e6cb,{f:'flrtkb'});for(const e of[-.05,.05])g.block(u+k+e*(1-.0),0,.01,.012,1,0,2.33,2.39,0xf1e6cb,{f:'flrk'});g.block(u+k,0,.06,.012,1,0,2.39,2.41,0xf1e6cb,{f:'flrtkb'})}
 for(const s of[-1,1])for(const[a,c]of[[-5.4,-3.77],[-2.23,2.23],[3.77,5.4]]){const F=s>0?g.frame([c,HW-.52],[a,HW-.52]):g.frame([a,-HW+.52],[c,-HW+.52]);g.rect(F,0,F.L,.82,1.12,-.1,0x5f5a55);for(let x=.2;x<F.L-.2;x+=.3)g.rect(F,x,x+.2,.9,1.02,-.09,0x47433f)}}
/* ---------- how it sounds from inside ---------- */
let sn=null,joint=0,lastS=0,o0=0;W.NOISE&&W.NOISE.push((w,dt,n,room,K)=>{const c=me;if(!c&&!sn)return;if(!sn){const loop=(buf,g,type,f,q)=>{const s=K.ac.createBufferSource(),b=K.filt(type,f,q,g);s.buffer=buf;s.loop=true;s.connect(b);s.start(0,Math.random());return b};sn={low:K.amp(0,K.out),mid:K.amp(0,K.out),out:K.amp(1,K.out)};loop(K.noise,sn.low,'lowpass',190,.6);sn.f=loop(K.white,sn.mid,'bandpass',620,.55)}
 const a=c&&c.a,v=a?a.v:0,k=v/12.5;sn.low.gain.setTargetAtTime(c?.05+.42*k:0,n,.2);sn.mid.gain.setTargetAtTime(c?.004+.03*k*k:0,n,.2);sn.f.frequency.setTargetAtTime(420+330*k,n,.3);if(!c)return;
 if(Math.abs(a.s-lastS)<3)joint+=Math.abs(a.s-lastS);lastS=a.s;if(joint>12.6&&v>1){joint=0;const g=K.amp(.1+.14*Math.min(1,k),K.out);for(const[t,x]of[[0,1],[1.9/v,.8]]){K.thud(g,n+t+.01,150,.7*x,.09);K.thud(g,n+t+.01,420,.25*x,.05);K.puff(g,n+t+.01,.03,.35*x,1700,'bandpass',.8)}}
 const o=c.open;if(o>0&&o0===0||o<1&&o0===1){const g=K.amp(.12,K.out);K.puff(g,n,.45,.5,2600,'bandpass',.7);K.thud(g,n+.75,180,.5,.1);K.puff(g,n+.75,.04,.4,1500)}o0=o});
W.RIDE={move,carry,keep,free,off,mine:(i,e,cam)=>{const c=CARS[i*2+(e>0?1:0)];return cam?me&&me.i===i:c.on},peopled:isPeopled,get car(){return me},CARS,get folk(){return folk},drive,driver:i=>DV[i],gates,world,local,rides,who,legOf};
})(typeof window!=='undefined'?window:globalThis);
