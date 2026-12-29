// Coffee and donuts to carry about, from counters where somebody is really standing. Nothing is counted, nobody asks how it was.
// w.cup: the paper cup in your left hand, till it's empty and folded away. A donut is held like the fruit (w.fruit, see small.js), so there's one at a time of those.
// w.sugar: what it left on your shirt. w.order: what somebody behind a counter is getting for you just now.
(function(root){
'use strict';
const W=root.WORLD,{F0,F1,BOX}=W,hyp=Math.hypot,TAU=Math.PI*2,clamp=(v,a,b)=>v<a?a:v>b?b:v,rnd=Math.random;
const heard=[],hear=(k,x,z)=>{if(heard.length<8)heard.push([k,x,z])},FRUIT=root.SMALL.FRUIT;

/* ---------- the donuts ---------- held and bitten by small.js; only the shape and what falls off is said here */
const KINDS=[['glazed',0xd9a052,0xe8bd78,0xf3dfb4,'Glazed, and still a bit warm.'],['sugar',0xc98a4a,0xf4eee2,0xffffff,'A sugared one. It gets everywhere.'],['pink',0xd9a052,0xe98fa0,0xf2a9b4,'A pink one.'],['choc',0xc98a4a,0x5a3626,0x6a4430,'Chocolate on top, plain underneath.'],['plain',0xb9783c,0xc68a4e,0xe0b478,'An old-fashioned one, with cracks all round the edge.'],['cinnamon',0xb8763e,0xa8683a,0xc08a58,'Cinnamon. You can smell it before you see it.']];
for(const[k,c,ice,dust,t]of KINDS)FRUIT['donut '+k]={c,in:0xf3dfb0,b:4,n:'donut',t,dust,make:(K,m)=>{const a=K.node(null),b=K.node(null),q=[];
  for(let i=0;i<4;i++){const s=K.part(m,G=>{for(let j=0;j<4;j++){const e=(i*4+j+.5)/16*TAU,y=-.05+Math.cos(e)*.043,z=Math.sin(e)*.043;K.tb(G,y-.016,y+.016,.017,.016,.017,.016,c,{z});K.tb(G,y-.0135,y+.0135,.006,.0135,.006,.0135,ice,{x:.0185,z});if(k==='pink'&&j%2)K.tb(G,y-.004,y+.004,.002,.008,.002,.008,[0x4f9fb0,0xf0c84a,0xfff6e0,0xc9503f][i],{x:.026,z:z+.002})}});a.add(s);q.push(s)}
  return{a,b,see:n=>{a.scale.set(1,1,1);q.forEach((s,i)=>s.visible=i<n)}}}};
const DONUTS=KINDS.map(k=>'donut '+k[0]);let bag=[];const which=()=>{if(!bag.length)bag=DONUTS.slice().sort(()=>rnd()-.5);return bag.pop()};

/* ---------- the counters ---------- a line you can stand along: a, b its ends on your side, (ox,oz) towards you, r how far you can reach over (there may be stools) */
const along=(p,c)=>{const X=c.b[0]-c.a[0],Z=c.b[1]-c.a[1],L=hyp(X,Z)||1,x=p.x-c.a[0],z=p.z-c.a[1],t=(x*X+z*Z)/L,o=x*c.ox+z*c.oz;if(Math.abs(p.y-c.y)>.6||t<-.25||t>L+.25||o<-.05||o>(c.r||1.05))return null;const k=clamp(t/L,0,1),f=Math.atan2(-c.oz,-c.ox);return Math.cos(p.f-f)>.4?{x:c.a[0]+X*k,z:c.a[1]+Z*k,y:c.y,k,o,f}:null};
const at=(w,id,b)=>w.people.find(q=>id.includes(q.id)&&q.x>b[0]&&q.x<b[1]&&q.z>b[2]&&q.z<b[3]);
const SAY={mags:{coffee:['Paper cup? All right. It tastes the same, it just doesn\'t stay as long.','Hold it by the sleeve. The sleeve\'s what you\'re paying for.','Off out? It\'ll be right by the bridge.']},ines:{coffee:['Mags pours it better. I never touched this machine.']},
 sovann:{donut:['That one\'s two minutes old. Eat it standing up.','From the back. The back ones are hotter.','Good one! I nearly ate that one.'],coffee:['It\'s hot, it\'s brown, it\'s open all night.','I put the lid on. You think you don\'t need the lid.']},dara:{donut:['Here. It\'s a torus.','Take it off the paper before the paper wins.'],coffee:['Give it four minutes. I actually worked it out.']},
 rwnad:{coffee:['To go. Go where, at this hour?','Lid. Sleeve. Mind the door, it swings back.']},rwp7:{coffee:['Black, unless you say something in the next second. Black.','I press the lid down twice. You only need the once.']},dcp7:{coffee:['I\'m only minding it. It\'s the lever on the left, I think. Yes.','There. That\'s about how they do it.']}};
const HAND=[
 {id:'mags',y:F1,a:[6.45,14.42],b:[10.1,14.42],ox:0,oz:-1,has:['coffee'],who:w=>{const a=at(w,['mags','ines'],[5,17,14.5,16.6]);return a&&Math.abs(a.y-F1)<.6?a:null}},
 {id:'doughnuts',y:F0,a:[22.95,11.88],b:[27.7,11.88],ox:0,oz:-1,has:['donut','coffee'],who:w=>at(w,['sovann','dara'],[20.2,27.8,7.2,16.8])},
 {id:'standing',y:F0,a:[0,0],b:[0,0],ox:-1,oz:0,has:['coffee'],who:w=>at(w,['dcp7'],[-10.6,-7.2,-75.8,-68.8])},
 {id:'diner',y:F0,a:null,b:null,ox:0,oz:0,r:1.45,has:['coffee'],who:w=>{const c=w.people.find(a=>(a.id==='rwnad'||a.id==='rwp7')&&/^rw(pour|coffee|grill|booth1)$/.test(a.spot||''));return c}}];
{const c=HAND[2];c.a=[-7.93,-73.9];c.b=[-7.93,-69.6]}
// the diner is wherever its building was put: measured from its own stools
const diner=()=>{const c=HAND[3],s=W.SPOTS.rwst1,e=W.SPOTS.rwst6,o=W.SPOTS.rwpour;if(!s||!e||!o)return false;const X=e[1]-s[1],Z=e[2]-s[2],L=hyp(X,Z),dx=X/L,dz=Z/L;let nx=-dz,nz=dx;if((o[1]-s[1])*nx+(o[2]-s[2])*nz>0){nx=-nx;nz=-nz}c.a=[s[1]-dx*.6-nx*.91,s[2]-dz*.6-nz*.91];c.b=[e[1]+dx*1.5-nx*.91,e[2]+dz*1.5-nz*.91];c.ox=nx;c.oz=nz;return true};
// an urn and some cups on the doughnut counter, so you can see that there's coffee
{const q=(x0,x1,y0,y1,z0,z1,c)=>BOX.push({x0,x1,y0:F0+1.26+y0,y1:F0+1.26+y1,z0,z1,c,soft:1,nocam:1,ns:1,in:1});q(26.05,26.31,0,.03,12.1,12.38,0x4a4c50);q(26.07,26.29,.03,.36,12.12,12.36,0xc3c9cc);q(26.1,26.26,.36,.4,12.15,12.33,0x9aa0a4);q(26.16,26.2,.1,.15,12.06,12.12,0x35393c);q(25.72,25.81,0,.24,12.12,12.21,0xf6f0e2);q(25.86,25.95,0,.16,12.14,12.23,0xf6f0e2)}
// the shops of the city: which counter, what's to be had, and a word from each of those who keep them (in the order they're written in in_s1.js)
const SHOPS={cafe:{post:'counter',has:['coffee'],coffee:['To go. A walker, I knew it.','This is the second one. I drank the first.','There, my darling. Two hands, it\'s hot.','Lid\'s there.','I did say I was sorry about it.','Thank you. That was nearly a whole minute of not writing.','All yours. Don\'t let it meet the toast.','Oh, I\'d already made it. Was that wrong?']},
 'doughnut shop':{post:'counter',has:['donut','coffee'],donut:['Eat it now. In ten minutes it\'s only food.','That one\'s a mistake, hon. Best one on the tray.','Second last one. I tell everybody that.'],coffee:['The cab drivers say it\'s terrible. They\'ve been saying it for years, every morning.','Two hands, hon.','Fresh pot. Fresher pot.']},
 diner:{post:'counter',r:1.45,has:['coffee'],coffee:['To go? The stool\'ll get over it, honey.','Cup. Lid. Door\'s there.','One coffee! It was coffee, wasn\'t it?']},'coffee roaster':{post:'bar',r:1.3,has:['coffee'],coffee:['What? Coffee! Yes! Here!','He roasted that on Tuesday. He\'ll want to see your face.']}};
const ANY={coffee:['There you go.','Careful, that\'s hot.','Lid\'s on.'],donut:['Here you are.','Napkins are by the door.','Good choice, those go first.']}; // somebody you don't know
function counter(r){if(r.treat!==undefined)return r.treat;const n=r.B_.b.noun,D=SHOPS[n],B=r.B,o=(r.posts||[]).find(q=>q.k===D.post);r.treat=null;if(!o)return null;let q=null,bd=.55;
 for(const t of r.things){if(t.name!=='shop counter')continue;for(const e of[-.36,t.d+.36]){const p=t.pu(t.w/2,e),d=hyp(p[0]-o.u,p[1]-o.v);if(d<bd){bd=d;q=t}}}if(!q)return null;
 const a=B.at(...q.pu(0,q.d)),b=B.at(...q.pu(q.w,q.d)),c=B.at(...q.pu(0,q.d+1));return r.treat={a,b,ox:c[0]-a[0],oz:c[1]-a[1],y:r.y,r:D.r,has:D.has,n}}
function serving(w){const p=w.p;for(const c of HAND){if(c.id==='diner'&&!diner())continue;const s=along(p,c);if(!s)continue;const a=c.who(w);if(a)return{c,s,a,say:SAY[a.id]||{}}}
 const I=W.INS;if(!I||!I.on.size)return null;for(const B of I.on.values()){if(!B.folk)continue;const b=B.bb;if(p.x<b[0]||p.x>b[1]||p.z<b[2]||p.z>b[3])continue;
  for(const r of B.rooms){const n=r.B_&&r.B_.b&&r.B_.b.noun,D=n&&SHOPS[n];if(!D||Math.abs(r.y-p.y)>.6||!r.things||!r.posts)continue;const c=counter(r),s=c&&along(p,c);if(!s)continue;
   const a=B.folk.find(q=>q.c.kind==='s'&&q.c.main&&q.c.u.s===r.B_);if(!a)continue; // nobody behind the counter: the shop is shut
   const i=I.shops[n].folk.indexOf(a.c.v),say=r.words=r.words||{};for(const k of D.has)say[k]=D[k][i]?[D[k][i]]:ANY[k];return{c,s,a,say}}}return null}
// what you'd get where you stand: donuts by the trays, coffee by the urn at the far end; and what you've already got isn't offered
const offer=(w,q)=>{const L=q.c.has.filter(k=>k==='donut'?!w.fruit:!w.cup);return L.length>1?(q.s.k>.68?'coffee':'donut'):L[0]};
function order(w,q,k){const p=w.p,a=q.a,L=q.say[k]||[],o={k,t:k==='donut'?.9:2.3,x:p.x,z:p.z,kind:k==='donut'?which():null};w.order=o;hear(k==='donut'?'paper':'pour',q.s.x,q.s.z);
 const c=w.chat&&w.people.find(z=>z.id===w.chat.who[0]);if(L.length&&!a.talk&&!(c&&c!==a&&hyp(c.x-p.x,c.z-p.z)<14)){const n=q.say.n=q.say.n||{};n[k]=((n[k]??-1)+1)%L.length;const s=L[n[k]];w.chat={who:[a.id],lines:[[a.id,s]],i:0,t:2+s.length*.055}}
 return k==='donut'?FRUIT[o.kind].t:undefined}

/* ---------- in your hands ---------- */
const mine=w=>root.HOOP&&w.balls&&root.HOOP.mine(w),away=w=>w.p.ride||w.play||mine(w); // both hands busy: it's put down for a moment
const SIP=1.5;
function sip(w){const c=w.cup;if(!c||c.up>0||c.left<=0)return;c.up=SIP;c.did=false}
function drink(w,dt){const c=w.cup,p=w.p;if(!c||away(w))return;if(c.up>0){c.up-=dt;if(!c.did&&c.up<SIP*.55){c.did=true;c.left--;hear('sip',p.x,p.z)}if(c.up<=0){c.up=0;c.next=c.left>0?14+rnd()*16:12+rnd()*8}return}
 if(c.fold){if((c.fold-=dt)<=0)w.cup=null;return}
 if(w.talk||!p.on||p.sp>3||w.fruit&&w.fruit.up>0)return;if((c.next-=dt)<0){if(c.left>0)sip(w);else{c.fold=.8;hear('fold',p.x,p.z)}}}
const level=(x,y,z)=>{const g=root.SIM.floorAt(x,z,y+.25,.05).y;return Math.abs(g-y)<.12?g:null};
// a bite of a donut: some of it on your shirt, some on the ground, and a pigeon or two that saw it fall
function bitten(w,f){const p=w.p,s=w.sugar=w.sugar||{n:0,t:0};s.c=FRUIT[f.k].dust;s.n=Math.min(9,s.n+(f.k==='donut sugar'||f.k==='donut cinnamon'?3:1));s.t=0;s.v=(s.v||0)+1;
 const C=w.crumbs=w.crumbs||[];for(let i=0;i<2;i++){const e=p.f+(rnd()-.5)*1.6,r=.4+rnd()*.35,x=p.x+Math.cos(e)*r,z=p.z+Math.sin(e)*r,y=level(x,p.y,z);if(y!==null)C.push({x,y,z,x0:p.x+Math.cos(p.f)*.28,z0:p.z+Math.sin(p.f)*.28,y0:p.y+(p.sit?1:1.3),s:w.t,l:.42,by:null})}
 let n=0;for(const b of w.birds)if(n<3&&!b.fly&&(!b.own||b.own==='idle'||b.own==='back')&&Math.abs(b.y-p.y)<.9&&hyp(b.x-p.x,b.z-p.z)<6.5&&rnd()<.6){n++;if(b.crumb){b.crumb.by=null;b.crumb=null}b.stay=0;b.asked=0;b.own='wait';b.t=.7+rnd()*2;b.eat=1+(rnd()*3|0)}if(n)w.tame=Math.max(w.tame||0,20)}
W.STEPS.push((w,dt)=>{const p=w.p,o=w.order,f=w.fruit;
 if(o&&(o.t-=dt)<=0){w.order=null;if(hyp(p.x-o.x,p.z-o.z)<2.6&&!away(w)){if(o.k==='donut'){if(!w.fruit)w.fruit={k:o.kind,left:FRUIT[o.kind].b,next:4+rnd()*4,up:0,got:w.t}}else if(!w.cup){w.cup={left:7,next:15+rnd()*9,up:0,got:w.t,c:(w.cups=(w.cups||0)+1)};hear('lid',p.x,p.z)}}}
 if(f&&f.up>0&&f.bit&&f.k.startsWith('donut')&&f.fell!==f.left){f.fell=f.left;bitten(w,f)}drink(w,dt);
 const s=w.sugar;if(s&&s.n&&!(w.fruit&&w.fruit.k.startsWith('donut'))&&(s.t+=dt)>38){s.t=22;s.n--;s.v++}});
W.FOCUS.push((w,try_)=>{const p=w.p;if(w.talk||p.ride)return;
 if(!w.order&&!away(w)&&(!w.cup||!w.fruit)){const q=serving(w),k=q&&offer(w,q);if(k)try_('small',{label:'Get a '+k,go:w=>order(w,q,k)},q.s.x,q.s.y,q.s.z,1.6,-.9)}
 const c=w.cup;if(c&&!away(w)&&!(c.up>0)&&c.left>0&&w.t-c.got>9&&!(p.sp>.3)&&!(w.fruit&&w.fruit.up>0))try_('small',{label:'Take a sip',go:w=>{sip(w)}},p.x,p.y,p.z,1,w.fruit&&w.fruit.left>c.left/2?7.1:6.9)});

/* ---------- the look of it ---------- */
W.LIVE.push(K=>{const{node,part,tb}=K,SL=[0x9a6a4a,0x3f6a6a,0xb0584a,0x4a4c50],puffs=[];let U=null,cup=null,sleeves=null,specks=null,shown=-1,sm=null;
 const make=B=>{U=node(B.al[1],.035,-.262,0);cup=node(U);B.cup=U;cup.add(part(B.m,G=>{tb(G,-.065,.062,.026,.026,.036,.036,0xf6f0e2);tb(G,.062,.074,.039,.039,.037,.037,0x3a3432);tb(G,.074,.08,.028,.028,.026,.026,0x3a3432)}));sleeves=SL.map(c=>{const s=part(B.m,G=>tb(G,-.036,.03,.0305,.0305,.0355,.0355,c));cup.add(s);return s});
  sm=K.mat(true);for(let i=0;i<3;i++){const s=part(sm,G=>tb(G,-.015,.015,.015,.015,.012,.012,0xf6f3ec),false);U.add(s);puffs.push(s)}
  specks=[];for(let i=0;i<9;i++){const g=node(B.T),y=.24+((i*37)%23)/23*.24,z=-.1+((i*53)%19)/19*.2;g.position.set(.121-(y-.1)*.008,y,z);specks.push(g)}};
 const dust={},sprinkle=(B,s)=>{specks.forEach((g,i)=>{while(g.children.length)g.remove(g.children[0]);g.visible=i<s.n;if(i<s.n){const k=s.c+'.'+i%3;g.add((dust[k]=dust[k]||[])[i]||(dust[k][i]=part(B.m,G=>tb(G,-.006-(i%3)*.002,.006,.004,.007+(i%2)*.004,.004,.006,s.c),false)))}})};
 const arm=W.ARM;W.ARM=(w,ar,el,B,t,go)=>{const a0=ar[0],e0=el[0];if(arm)arm(w,ar,el,B,t,go);const c=w.cup,on=c&&!away(w);if(!U){if(!c&&!w.sugar)return;make(B)}
  const s=w.sugar;if(s&&s.v!==shown){shown=s.v;sprinkle(B,s)}U.visible=!!on;if(!on){if(U.was){U.was=0;B.al[0].rotation.y=0}return}U.was=1;
  // throwing crumbs with a cup in that hand: the other one does it
  if(w.t-(w.tossed??-9)<.7){ar[1]=ar[0];el[1]=el[0];ar[0]=a0;el[0]=e0}
  const u=c.up>0?1-c.up/SIP:0,lift=c.up>0?clamp(u/.28,0,1)*clamp((1-u)/.25,0,1):0,g=lift*lift*(3-2*lift),fo=c.fold?1-c.fold/.8:0;ar[0]=.3+ar[0]*.14*(1-g)+g*.78-fo*.3;el[0]=1.12+g*.72-fo*.7;B.al[0].rotation.y=-g*.85;
  U.rotation.z=-(B.al[0].rotation.z+B.al[1].rotation.z+B.T.rotation.z)+g*(.35+.5*(1-c.left/7));cup.scale.set(1,1-fo*.75,1);sleeves.forEach((q,i)=>q.visible=i===c.c%4);
  const hot=clamp(1-(w.t-c.got)/110,0,1)*(1-g);puffs.forEach((q,i)=>{const v=(t*.45+i/3)%1;q.visible=hot>0&&go<.35;q.position.set(Math.sin(v*5+i*2)*.014,.09+v*.17,Math.cos(v*4+i)*.012);q.scale.setScalar(Math.max(.01,Math.sin(v*Math.PI)*(.4+.6*hot)))});if(hot>0)K.litBy(sm,w.p.x,w.p.y,w.p.z)};
 return null});

/* ---------- the sound of it ---------- */
W.NOISE.push((w,dt,n,room,K)=>{while(heard.length){const[k,x,z]=heard.shift(),d=hyp(x-w.p.x,z-w.p.z);if(d>10)continue;const g=K.amp((1-d/11)*.8,K.out);
 if(k==='pour'){K.thud(g,n+.02,190,.08,.05);K.puff(g,n+.25,.75,.09,5200,'bandpass',.7);for(let i=0;i<9;i++)K.puff(g,n+1.05+i*.09,.11,.07+i*.004,420+i*55,'bandpass',2.4)}
 else if(k==='lid'){K.puff(g,n,.018,.16,2900,'bandpass',1.4);K.puff(g,n+.09,.014,.1,3700,'bandpass',1.6)}
 else if(k==='paper')for(let i=0;i<6;i++)K.puff(g,n+.15+i*.1+rnd()*.05,.045,.06+rnd()*.05,3100+rnd()*1800,'bandpass',.9);
 else if(k==='sip'){K.puff(g,n,.16,.07,2300,'bandpass',2.2);K.thud(g,n+.36,150,.05,.05)}
 else if(k==='fold')for(let i=0;i<5;i++)K.puff(g,n+i*.085,.035,.13,1500+rnd()*1500,'bandpass',.9)}});
root.TREATS={HAND,SHOPS,SAY,DONUTS,serving,offer,order,sip,counter,along,diner};
})(typeof window!=='undefined'?window:globalThis);
