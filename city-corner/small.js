// Two small things to do: throw the pigeons some crumbs, take a piece of fruit from a store. Nothing is counted or kept, and nobody asks for it or remarks on it.
// w.crumbs: what lies on the ground. w.fruit: what is in your hand, till it's eaten. w.tame: seconds left in which the pigeons don't mind you standing there.
(function(root){
'use strict';
const W=root.WORLD,{F0,BOX}=W,hyp=Math.hypot,TAU=Math.PI*2,clamp=(v,a,b)=>v<a?a:v>b?b:v,wrap=a=>{a%=TAU;return a>Math.PI?a-TAU:a<-Math.PI?a+TAU:a};
W.LIVE=W.LIVE||[];W.NOISE=W.NOISE||[];W.STEPS=W.STEPS||[];W.FOCUS=W.FOCUS||[];
const rnd=Math.random,heard=[],hear=(k,x,z)=>{if(heard.length<6)heard.push([k,x,z])};

/* ---------- crumbs ----------
   There's always a bit of bread in your pocket. Some birds come, some don't, and after a few pecks they've had enough */
const birdAt=w=>{const p=w.p;let b=null,d=1e9;for(const q of w.birds){if(q.fly||Math.abs(q.y-p.y)>.9)continue;const e=hyp(q.x-p.x,q.z-p.z);if(e<d){d=e;b=q}}return b&&{b,d}};
const clear=(w,x0,y,z0,x1,z1)=>{const d=hyp(x1-x0,z1-z0);if(d<.05)return true;const S=root.SIM;return S.sight(x0,y+.12,z0,(x1-x0)/d,0,(z1-z0)/d,d,.05)>=d-.02};
const level=(x,y,z)=>{const g=root.SIM.floorAt(x,z,y+.25,.05).y;return Math.abs(g-y)<.12?g:null};
function toss(w){const p=w.p,n=birdAt(w);if(!n)return;const C=w.crumbs=w.crumbs||[],a=Math.atan2(n.b.z-p.z,n.b.x-p.x),far=clamp(n.d-.5,1.5,3);if(!p.sit)p.f=a;w.tossed=w.t;w.tame=45;let got=0;
 for(let i=0;i<26&&got<8;i++){const r=(i<18?far:1.1)+(rnd()-.5)*1.1,e=a+(rnd()-.5)*.75,x=p.x+Math.cos(e)*r,z=p.z+Math.sin(e)*r,y=level(x,p.y,z);if(y===null||!clear(w,p.x,p.y+.35,p.z,x,z))continue;got++;C.push({x,y,z,x0:p.x+Math.cos(a)*.45,z0:p.z+Math.sin(a)*.45,y0:p.y+(p.sit?.8:1.15),s:w.t+.22+rnd()*.1,l:.38+rnd()*.12,by:null})}
 for(const b of w.birds)if(!b.fly&&(!b.own||b.own==='idle'||b.own==='back')&&hyp(b.x-p.x,b.z-p.z)<8&&rnd()<.8){free(b);b.stay=0;b.asked=0;b.own='wait';b.t=.5+rnd()*1.8;b.eat=2+(rnd()*4|0)}hear('crumbs',p.x,p.z)}
const free=b=>{if(b.crumb){b.crumb.by=null;b.crumb=null}};
const homeward=(w,b)=>{free(b);const S=root.SIM.SITES[b.site],p=w.p;b.own='back';b.t=9;for(let i=0;i<8;i++){const a=rnd()*TAU,r=Math.sqrt(rnd())*S[3]*.9;b.gx=S[0]+Math.cos(a)*r;b.gz=S[2]+Math.sin(a)*r;if(hyp(b.gx-p.x,b.gz-p.z)>1.9&&clear(w,b.x,b.y,b.z,b.gx,b.gz))return}b.stay=1};
const flit=(b,x,y,z)=>{b.from=[b.x,b.y,b.z];b.to=[x,y,z];b.d=0;b.up=.5-Math.max(0,8.6-Math.max(b.y,y));b.fly=1e-3;b.flit=1;hear('flit',b.x,b.z)};
function pigeons(w,dt){const C=w.crumbs;w.tame=Math.max(0,(w.tame||0)-dt);if(C&&C.length)for(let i=C.length-1;i>=0;i--)if(C[i].gone||w.t-C[i].s>70)C.splice(i,1);
 let any=false;for(const b of w.birds){if(!b.own)continue;any=true;if(b.fly){if(!b.flit){free(b);b.own=null;b.pk=0}continue}b.flit=0;b.hop=0;b.peck=1;
  if(b.own==='wait'){if((b.t-=dt)>0)continue;free(b);let best=null,bd=b.eat>0?5.5:0;for(const c of C){if(c.by||c.gone||w.t<c.s+c.l)continue;const d=hyp(c.x-b.x,c.z-b.z)+rnd()*.5;if(d<bd&&clear(w,b.x,b.y,b.z,c.x,c.z)){bd=d;best=c}}
   if(!best){if(b.eat>0&&C.length&&b.asked!==1){b.asked=1;b.t=.6;continue}b.asked=0;b.eat=0;b.own='idle';b.t=2.5+rnd()*6;b.turn=.6;continue} // nothing within reach: enough
   b.asked=0;b.crumb=best;best.by=b;const d=hyp(best.x-b.x,best.z-b.z);b.t=6;b.own='go';if(d>3.2&&rnd()<.6)flit(b,best.x+(b.x-best.x)/d*.8,best.y,best.z+(b.z-best.z)/d*.8);continue}
  if(b.own==='peck'){b.pk-=dt;if(b.pk<=0){if(b.crumb)b.crumb.gone=1;b.crumb=null;b.eat--;b.own='wait';b.t=.1+rnd()*.5}continue}
  if(b.own==='idle'){if((b.turn-=dt)<0){b.turn=.5+rnd()*1.6;b.f+=(rnd()-.5)*2}if((b.t-=dt)<0)homeward(w,b);continue}
  // walking: to a crumb, or back to where it was before
  const tx=b.own==='go'?b.crumb.x:b.gx,tz=b.own==='go'?b.crumb.z:b.gz,dx=tx-b.x,dz=tz-b.z,d=hyp(dx,dz),stop=b.own==='go'?.13:.06;
  if(d<stop||(b.t-=dt)<0){if(b.own==='go'&&d<stop){b.own='peck';b.pk=.45+rnd()*.5}else if(b.own==='go'){free(b);b.eat--;b.own='wait';b.t=.4}else if(d<.3||hyp(b.x-root.SIM.SITES[b.site][0],b.z-root.SIM.SITES[b.site][2])<root.SIM.SITES[b.site][3])b.own=null;else{const S=root.SIM.SITES[b.site];flit(b,S[0]+(rnd()-.5)*S[3],S[1],S[2]+(rnd()-.5)*S[3])}continue}
  if(b.stay){b.stay=0;const S=root.SIM.SITES[b.site];flit(b,S[0]+(rnd()-.5)*S[3],S[1],S[2]+(rnd()-.5)*S[3]);continue}
  b.f+=wrap(Math.atan2(dz,dx)-b.f)*Math.min(1,dt*12);let vx=dx/d,vz=dz/d;for(const o of w.birds)if(o!==b&&!o.fly){const ex=b.x-o.x,ez=b.z-o.z,e=hyp(ex,ez);if(e<.24&&e>1e-3){vx+=ex/e*.7;vz+=ez/e*.7}}
  const v=(b.own==='go'?1.05:.6)*dt*(.65+.35*Math.sin(w.t*17+b.i*2)),x=b.x+vx*v,z=b.z+vz*v,y=level(x,b.y,z);if(y===null){if(b.own==='go'){free(b);b.eat--;b.own='wait';b.t=.3}else b.stay=1;continue}b.x=x;b.z=z;b.y=y}
 // somebody walks through, or the cat comes by: up they go
 if(any&&!w.shoo){const c=w.cat,near=(q,r,v)=>q.sp>v&&w.birds.some(b=>b.own&&!b.fly&&Math.abs(b.y-q.y)<.8&&hyp(b.x-q.x,b.z-q.z)<r);if(near(c,1.5,.4)||w.people.some(a=>Math.abs(a.x-w.birds[0].x)<20&&near(a,.75,.5)))w.shoo=true}}

/* ---------- fruit ---------- */
const FRUIT={peach:{c:0xe08a55,in:0xf0c070,b:5,t:'A peach, soft on one side.'},apple:{c:0xc93f34,in:0xf6ecd0,b:6,t:'An apple.'},green:{c:0x86b04f,in:0xf6f0dc,b:6,t:'A green apple, a hard one.',n:'apple'},pear:{c:0xb0b04a,in:0xf4eed6,b:5,t:'A pear with the leaf still on.'},plum:{c:0x6f3a5c,in:0xe0a050,b:3,t:'A plum, nearly black.'},tangerine:{c:0xe8923a,in:0xf0a850,b:4,t:'A tangerine. The peel comes off in one piece.'},apricot:{c:0xe0a055,in:0xf0b860,b:2,t:'An apricot, no bigger than an egg.'}},an=k=>{const n=FRUIT[k].n||k;return(/^[aeiou]/.test(n)?'an ':'a ')+n};
// where fruit stands out: x, z where you'd reach from, y, the way you'd face
const N=-Math.PI/2,S_=Math.PI/2,INES={id:'ines',coin:'There\'s a cup for the coins.',nod:'Ines sees it through the window, and nods.',say:['That one\'s ready. Lean forward when you eat it.','From the back, if you can. I just did the front.','I\'ll write it down.','Good. That one wasn\'t going to wait.','Go on, take the one next to it. It\'s better.']},
 GROCER={id:'dbp3',shut:h=>h>=23.2||h<6.3,coin:'You leave the coins on the crate.',nod:'The grocer lifts a hand, inside.',say:['Take the heavy one. Heavy is juice.','Yes, yes. Good.','From the top, please. The bottom is holding up the top.']};
const STANDS=[['apple',.91,-6.36,N,INES],['tangerine',1.66,-6.36,N,INES],['green',2.41,-6.36,N,INES],['plum',3.16,-6.36,N,INES],['peach',7.46,-6.36,N,INES],['pear',8.21,-6.36,N,INES],['apricot',.81,-7.85,S_,INES],['green',1.56,-7.85,S_,INES],['apple',6.81,-7.85,S_,INES],['green',-30.55,-53.46,N,GROCER],['tangerine',-29.93,-53.46,N,GROCER],['pear',-29.31,-53.46,N,GROCER]].map(([k,x,z,f,o])=>({k,x,z,y:F0,f,o}));
// the café's blue cup on a box by Ines's crates
{const q=(x0,x1,y0,y1,z0,z1,c)=>BOX.push({x0,x1,y0:F0+y0,y1:F0+y1,z0,z1,c,soft:1,nocam:1,ns:1});q(3.58,3.86,0,.44,-6.94,-6.66,0x8d6a47);q(3.67,3.77,.44,.55,-6.85,-6.75,0x4f7fa8);q(3.685,3.755,.55,.555,-6.835,-6.765,0xc9a55a);q(3.77,3.8,.47,.53,-6.81,-6.79,0x4f7fa8)}
// the fruit and vegetable shops of the city, by the one who keeps them (in the order they're written in in_s1.js)
const KEEP=['That one, yes. Today.','Snacker. I thought so.','One. All right.','Bag? No.','Oh, that\'s a good one.'];
// what's in the boxes of a stall is thrown with its own dice when it's drawn: thrown once more here, without a pen, to know which box holds what
const COLS=[['tangerine',0xd9803a],['apple',0xb83f34],['green',0x9ab04a],['plum',0x6a3f5a]],still=()=>new Proxy({q:[]},{get:(t,k)=>k in t?t[k]:()=>0});
function boxes(r){if(r.fruit)return r.fruit;const I=W.INS,B=r.B,L=r.fruit=[],o=(r.posts||[]).find(q=>q.k==='stall');let t0=null,bd=.35;if(o)for(const q of r.things){const f=q.pu(q.w*.5,q.d+.36),e=hyp(f[0]-o.u,f[1]-o.v);if(e<bd){bd=e;t0=q.t}}if(!t0)return L;
 for(const q of r.things)if(q.t===t0){const T=I.Tool(still(),q.F,q.a0,q.o.d0||0,0,q);for(const k of['cyl','ball','bar','face','text','turn'])T[k]=()=>{};T.box=(x0,x1,y0,y1,z0,z1,c,e={})=>{if(e.t===undefined||e.f!=='flrt')return;const k=COLS.find(a=>I.mix(a[1],.6)===e.t);if(!k||q.d-z1>.55)return;const m=(x0+x1)/2,[x,z]=B.at(...q.pu(m,q.d+.32)),[X,Z]=B.at(...q.pu(m,0));L.push({k:k[0],x,z,y:r.y,f:Math.atan2(Z-z,X-x)})};q.t.draw(T)}
 return L}
function stall(w){const I=W.INS,p=w.p;if(!I||!I.on.size)return null;for(const B of I.on.values()){if(!B.folk)continue;const b=B.bb;if(p.x<b[0]||p.x>b[1]||p.z<b[2]||p.z>b[3])continue;
  for(const r of B.rooms){const n=r.B_&&r.B_.b&&r.B_.b.noun;if(n!=='fruit and vegetables'||Math.abs(r.y-p.y)>.6||!r.things)continue;const a=B.folk.find(q=>q.c.kind==='s'&&q.c.main);if(!a)continue; // nobody behind the counter: the shop is shut
   let best=null,bd=.6;for(const s of boxes(r)){const d=hyp(s.x-p.x,s.z-p.z);if(d<bd&&Math.cos(p.f-s.f)>.35){bd=d;best=s}}if(best){const L=I.shops[n].folk.indexOf(a.c.v);return Object.assign({o:{who:a,say:KEEP[L]?[KEEP[L]]:[]}},best)}}}return null}
function take(w,s){const p=w.p,o=s.o,a=o.who||w.people.find(q=>q.id===o.id),f=FRUIT[s.k];w.fruit={k:s.k,left:f.b,next:7+rnd()*5,up:0,got:w.t};hear('take',p.x,p.z);let t=f.t;
 // she's here: a word. She's inside: she sees it. Nobody's there: the cup
 const near=a&&Math.abs(a.y-p.y)<1&&!a.talk?hyp(a.x-p.x,a.z-p.z):99,same=near<9&&W.place(a.x,a.y,a.z).id===W.place(p.x,p.y,p.z).id;
 if(same){const L=o.say;const c=w.chat&&w.people.find(q=>q.id===w.chat.who[0]);if(L.length&&!(c&&hyp(c.x-p.x,c.z-p.z)<14)){o.n=((o.n??-1)+1)%L.length;w.chat={who:[a.id],lines:[[a.id,L[o.n]]],i:0,t:1.8+L[o.n].length*.055}}}else if(o.nod&&near<9)t+=' '+o.nod;else if(o.coin)t+=' '+o.coin;return t}
function bite(w){const f=w.fruit;if(!f||f.up>0)return;f.up=1.15;f.bit=false}
function eat(w,dt){const f=w.fruit,p=w.p;if(!f)return;if(f.up>0){f.up-=dt;if(!f.bit&&f.up<.62){f.bit=true;f.left--;if(!FRUIT[f.k].quiet)hear('bite',p.x,p.z)}if(f.up<=0){f.next=9+rnd()*9;if(f.left<=0)w.fruit=null}return}
 if(w.talk||p.ride||!p.on||p.sp>3)return;if((f.next-=dt)<0)bite(w)}

W.STEPS.push((w,dt)=>{if(!w.birds)return;pigeons(w,dt);eat(w,dt)});
W.FOCUS.push((w,try_)=>{const p=w.p;
 if(!w.fruit){const facing=s=>Math.cos(p.f-s.f)>.35,h=w.hour;for(const s of STANDS)if(Math.abs(s.x-p.x)<1&&Math.abs(s.z-p.z)<1&&facing(s)&&!(s.o.shut&&s.o.shut(h)))give(s,.62);const s=stall(w);if(s)give(s,.62);
  function give(s,r){try_('small',{label:'Take '+an(s.k),go:w=>take(w,s)},s.x,s.y,s.z,r,-.3)}}
 if(!w.talk&&!(w.t-(w.tossed??-9)<4)&&!((w.crumbs||[]).filter(c=>!c.gone&&hyp(c.x-p.x,c.z-p.z)<12).length>3)){const n=birdAt(w);if(n&&n.d<5.5)try_('small',{label:'Throw some crumbs',go:w=>{toss(w)}},n.b.x,n.b.y,n.b.z,5.5,1)}
 if(w.fruit&&w.fruit.up<=0&&!(p.sp>.3))try_('small',{label:'Take a bite',go:w=>{bite(w)}},p.x,p.y,p.z,1,7)});

/* ---------- the look of it: the fruit in your right hand, the crumbs, your left arm throwing ---------- */
W.LIVE.push(K=>{const{node,part,tb}=K,m=K.mat(true),pool=[];
 const mesh=(M,k)=>part(M,G=>{const f=FRUIT[k],s=k==='plum'||k==='apricot'?.8:1,y=q=>q*s,r=q=>q*s;tb(G,y(-.045),y(-.015),r(.028),r(.028),r(.044),r(.044),f.c);tb(G,y(-.015),y(.02),r(.044),r(.044),r(.042),r(.042),f.c);tb(G,y(.02),y(k==='pear'?.06:.04),r(.042),r(.042),k==='pear'?.018:r(.024),k==='pear'?.018:r(.024),f.c);if(k!=='tangerine'){tb(G,y(k==='pear'?.06:.038),y(k==='pear'?.085:.06),.005,.005,.004,.004,0x5a4030)}if(k==='pear'||k==='peach')tb(G,.05,.058,.02,.01,.012,.006,0x5f8f4a,{x:-.02})});
 const core=(M,k)=>part(M,G=>{const c=FRUIT[k].in;tb(G,-.03,.03,.022,.034,.022,.034,c,{x:.03});tb(G,-.018,.022,.018,.02,.018,.02,c,{x:.02,z:.03})});
 const hand={};W.ARM=(w,ar,el,B,t,go)=>{const q=(w.t-(w.tossed??-9))/.7;if(q>=0&&q<1&&!w.p.ride){const u=q<.35?q/.35:1-(q-.35)/.65;ar[0]=q<.35?-.2+.3*u:.35+1.15*u;el[0]=q<.35?1.3:.35+.5*(1-u)}
  const f=w.fruit;for(const k in hand)hand[k].R.visible=false;B.ar[0].rotation.y=0;if(!f||w.p.ride)return;let h=hand[f.k];if(!h){const R=node(B.ar[1],.045,-.27,0);const O=FRUIT[f.k].make;h=hand[f.k]=O?Object.assign({R},O(K,B.m)):{R,a:mesh(B.m,f.k),b:core(B.m,f.k)};R.add(h.a,h.b)}h.R.visible=true;const all=FRUIT[f.k].b;h.b.visible=f.left<all;h.a.scale.set(1-.35*(1-f.left/all),1,1-.25*(1-f.left/all));if(h.see)h.see(f.left);
  const lift=f.up>0?Math.sin(Math.min(1,(1.15-f.up)/.35)*Math.PI/2)*(f.up<.3?f.up/.3:1):0;ar[1]=.28+ar[1]*.25*(1-lift)+lift*.72;el[1]=1.15+lift*.7;B.ar[0].rotation.y=lift*.9};
 return(w,t,dt)=>{const C=w.crumbs||[];let near=null;for(let i=0;i<Math.max(C.length,pool.length);i++){const c=C[i];let q=pool[i];if(!c){if(q)q.visible=false;continue}if(!q){if(i>23)break;q=pool[i]=part(m,G=>tb(G,0,.02,.02+(i%3)*.004,.016,.012,.012,i%2?0xe6cf9c:0xc99a5e),false);K.scene.add(q)}
  const u=clamp((w.t-c.s)/c.l,0,1);q.visible=!c.gone&&w.t>=c.s;q.position.set(c.x0+(c.x-c.x0)*u,c.y0+(c.y-c.y0)*u*u+Math.sin(u*Math.PI)*.25,c.z0+(c.z-c.z0)*u);q.rotation.y=i;near=c}if(near)K.litBy(m,near.x,near.y,near.z)}});

/* ---------- the sound of it ---------- */
W.NOISE.push((w,dt,n,room,K)=>{while(heard.length){const[k,x,z]=heard.shift(),d=hyp(x-w.p.x,z-w.p.z);if(d>14)continue;const g=K.amp((1-d/15)*.9,K.out);
 if(k==='bite'){K.puff(g,n,.05,.3,1500,'bandpass',1.1);K.puff(g,n+.035,.07,.16,2700,'bandpass',.9);for(let i=0;i<3;i++)K.puff(g,n+.3+i*.24,.05,.045,900,'bandpass',1.2)}else if(k==='crumbs')for(let i=0;i<4;i++)K.puff(g,n+.5+i*.05+rnd()*.03,.012,.07,3600,'bandpass',1.6);else if(k==='flit')for(let i=0;i<4;i++)K.puff(g,n+i*.07,.05,.11,1500,'bandpass',.8);else if(k==='take')K.thud(g,n+.02,230,.07,.05)}});
root.SMALL={FRUIT,STANDS,toss,take,bite,boxes};
})(typeof window!=='undefined'?window:globalThis);
