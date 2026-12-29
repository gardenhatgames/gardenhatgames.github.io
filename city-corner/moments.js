// Small things that happen between the people who are walking anyway: somebody has forgotten something and turns round, two of them step the same way three times, a child finds an ant.
// They come up by themselves, now one, now another, near and far; nobody waits for you and nothing is said about it. traffic.js asks W.MOMENT(w,q,dt) for whoever is in the middle of one
// (true: they stand, or are moved from here), and draws q.po (how they hold themselves) and W.BITS (what's on the ground or in a hand).
(function(root){
'use strict';
const W=root.WORLD,T=W&&W.TRAFFIC;if(!T||!T.way)return;
const{posOn,seek,footY,free2,stepOne}=T.way,hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,wrap=a=>{while(a>Math.PI)a-=6.28318;while(a<-Math.PI)a+=6.28318;return a},ease=t=>t*t*(3-2*t),rnd=Math.random;
const THINGS=W.BITS=[];// {x,y,z,f,b:[half along,height,half across],c,till}
const kid=q=>q.look.h<.78,busy=q=>q.bit||q.talk||q.gone||q.hd||q.umb||q.road||q.wk||q.rush||q.dogK||q.look.load||q.look.sack,mid=(q,m=4)=>q.s>m&&q.W.L-q.s>m&&!q.W.P[q.i].k&&!(q.W.P[q.i+1]&&q.W.P[q.i+1].k&&q.W.P[q.i].s-q.s<2.5);
const alone=q=>!q.mate&&!q.lead,face=(q,f,dt,k=6)=>{q.f+=wrap(f-q.f)*Math.min(1,dt*k)},to=(q,o)=>Math.atan2(o.z-q.z,o.x-q.x),dist=(q,o)=>hyp(q.x-o.x,q.z-o.z),ahead=(q,d,off=0)=>{const e=posOn(q,clamp(q.s+d,0,q.W.L-.05),off);return[e[0],e[1]]};
// the same way, the other way round
const turn=q=>{const V=q.W,n=V.P.length,P=V.P.map((_,j)=>{const a=V.P[n-1-j],b=V.P[n-j];return Object.assign({},a,{s:V.L-a.s,k:b?b.k:0,Z:b?b.Z:undefined,st:b?b.st:a.st})});q.W=Object.assign({},V,{P,A:V.B,B:V.A});q.s=V.L-q.s;q.off=-q.off;q.i=1;q.zeb=null;seek(q)};
const stand=(q,dt)=>{q.sp=Math.max(0,q.sp-dt*5);q.s=Math.min(q.W.L,q.s+q.sp*dt);q.gait+=q.sp*dt;q.still+=dt;seek(q);const e=posOn(q,q.s,q.off);q.x=e[0];q.z=e[1]};
const slide=(q,off,dt,v=.8)=>{if(!free2(q,off))return false;q.off+=clamp(off-q.off,-dt*v,dt*v);const e=posOn(q,q.s,q.off);q.x=e[0];q.z=e[1];return true};
const go=(q,k,o={})=>{q.bit=Object.assign({k,t:0},o);return q.bit},done=q=>{q.bit=null;q.po=null;return false};
const near=(w,q,r,f)=>{let best=null,bd=r;for(const o of w.passers)if(o!==q&&!busy(o)&&Math.abs(o.y-q.y)<.8){const d=dist(q,o);if(d<bd&&f(o,d)){best=o;bd=d}}return best};
const fwd=(q,o)=>(o.x-q.x)*Math.cos(q.f)+(o.z-q.z)*Math.sin(q.f),same=(q,o)=>Math.cos(q.f-o.f);
/* what can happen: start(w,q) says if it can be this one, step(w,q,b,dt) goes on with it: true while they're held */
const K={
 // halfway down the street it comes to them. Sometimes it's in the other pocket
 forgot:{start:(w,q)=>alone(q)&&mid(q,9)&&!kid(q)&&go(q,'forgot',{found:rnd()<.45}),step(w,q,b,dt){const t=b.t;if(b.back){if(b.found&&t>b.back+2.6){if(t<b.back+4.2){q.po={R:[.5,1.5],L:[.1,.3]};stand(q,dt);return true}turn(q);return done(q)}if(!b.found&&t>b.back+1)return done(q);q.po=null;return false}
  stand(q,dt);if(t<.7)q.po={};else if(t<2.6){const s=Math.sin(t*9)*.18;q.po=t<1.6?{R:[.15+s,.7],L:[-.1,.2]}:{L:[.15+s,.7],R:[-.1,.2]}}else if(t<3.4)q.po={up:-.25};else{b.f0=b.f0??q.f;q.po=null;face(q,b.f0+3.1,dt,5);if(t>4){turn(q);b.back=t}}return true}},
 lace:{start:(w,q)=>alone(q)&&mid(q,3)&&go(q,'lace',{n:4+rnd()*3}),step(w,q,b,dt){stand(q,dt);const t=b.t,c=clamp(Math.min(t-.4,b.n-t)/.5,0,1),s=Math.sin(t*7)*.08;q.po={cr:ease(c),R:[.55*c+s*c,.9*c],L:[.55*c-s*c,.9*c],up:.35*c};return t<b.n||done(q)}},
 // one looks up, so the next one does
 lookup:{start:(w,q)=>alone(q)&&mid(q,4)&&go(q,'lookup',{n:6+rnd()*4,first:1}),step(w,q,b,dt){stand(q,dt);const t=b.t,c=ease(clamp(Math.min(t-.3,b.n-t)/.6,0,1));q.po={up:-.62*c,R:b.shade?[1.9*c,2.3*c]:null};if(b.first&&t>1.5&&t<b.n-1.5&&!b.two){const o=near(w,q,2.6,o=>alone(o)&&mid(o,2)&&rnd()<.5);if(o){b.two=o;go(o,'lookup',{n:3.5+rnd()*5,shade:rnd()<.5})}}if(!b.first)face(q,q.f+.0,dt);return t<b.n||done(q)}},
 // left, right, left. After you. No, after you
 dance:{start(w,q){if(!alone(q)||!mid(q,4))return false;const o=near(w,q,6,(o,d)=>alone(o)&&mid(o,4)&&d>1.8&&fwd(q,o)>1.6&&fwd(o,q)>1.6&&same(q,o)<-.9);if(!o)return false;const b={n:3+(rnd()*2|0),sd:rnd()<.5?1:-1};go(q,'dance',{...b,o,me:0});go(o,'dance',{...b,o:q,me:1});return true},
  step(w,q,b,dt){const o=b.o,d=dist(q,o);if(!b.on){if(!o.bit||o.bit.k!=='dance'||b.t>7)return done(q);if(d>1.15){q.ghost=.2;return false}b.on=b.t}const t=b.t-b.on,i=Math.floor(t/.62);stand(q,dt);if(i<b.n){face(q,to(q,o),dt);const s=(i%2?-1:1)*b.sd*.34;slide(q,b.me?-s:s,dt,1.3);q.po=i===b.n-1?{up:.12}:{};return true}
   if(b.me===0&&t<b.n*.62+1.5){q.po={R:[1.05,1.25],up:.1};slide(q,-b.sd*.45,dt);return true}if(b.me===1)q.off=clamp(q.off,-.85,.85);q.ghost=2.6;return done(q)}},
 // they haven't seen each other since whenever it was, and the pavement will have to manage
 friends:{start(w,q){if(!alone(q)||kid(q)||!mid(q,2.2))return false;const o=near(w,q,7,(o,d)=>alone(o)&&!kid(o)&&mid(o,2.2)&&d>1.6&&fwd(q,o)>1.4&&fwd(o,q)>1.4&&same(q,o)<-.85);if(!o)return false;const n=10+rnd()*14,b={n,p:rnd()*9};go(q,'friends',{...b,o,me:0});go(o,'friends',{...b,o:q,me:1});return true},
  step(w,q,b,dt){const o=b.o,d=dist(q,o);if(!b.on){if(!o.bit||o.bit.k!=='friends'||b.t>8)return done(q);if(d<4)q.po={R:[2.3,2.6+Math.sin(b.t*9)*.3]};if(d>.95){q.ghost=.2;return false}b.on=b.t}const t=b.t-b.on;if(!o.bit&&t<b.n)b.n=Math.min(b.n,t+.8);stand(q,dt);face(q,to(q,o),dt);const talk=Math.sin((t+b.p)*.55)>0===!b.me,g=Math.sin(t*2.3+b.p),h=Math.max(0,Math.sin(t*1.1+b.me*2));q.po=t<.9?{R:[1.15,1.35]}:talk?{R:[.45+g*.3*h,1.3+g*.3],L:[.2+h*.25,.9*h+.2],up:g*.05}:{up:.05+Math.max(0,Math.sin(t*3.1))*.09};
   if(t>b.n){if(t<b.n+1.1){q.po={R:[1.7,2.2+Math.sin(t*10)*.3]};return true}q.ghost=3;return done(q)}return true}},
 // that wasn't for you
 wave:{start(w,q){if(!alone(q)||!mid(q,4))return false;const C=near(w,q,13,(o,d)=>alone(o)&&mid(o,3)&&d>4&&fwd(q,o)>3.5&&fwd(o,q)>3.5&&same(q,o)<-.8);if(!C)return false;const B=near(w,q,30,(o,d)=>o!==C&&mid(o,2)&&fwd(q,o)>dist(q,C)+2.5&&Math.abs(wrap(to(q,o)-to(q,C)))<.35);if(!B)return false;go(q,'wave',{r:0});go(C,'wave',{r:1,o:q});go(B,'wave',{r:2,o:q});return true},
  step(w,q,b,dt){const t=b.t,arm=(a,z)=>ease(clamp(Math.min(t-a,z-t)/.3,0,1)),wv=c=>({R:[2.5*c,2.75*c+Math.sin(t*10)*.32*c],up:-.08*c});if(b.r===0)q.po=wv(arm(.2,2.6));else if(b.r===2)q.po=wv(arm(3,4.8));else if(t<2.7)q.po=wv(arm(1,2.7));else{const c=arm(2.9,5.2);q.po={R:[2.2*c,3.5*c],up:.16*c}}return t<5.4?false:done(q)}},
 // there's something on the ground, and it has legs
 ant:{start(w,q){if(!q.lead||!kid(q)||!mid(q,5)||busy(q.lead))return false;const n=8+rnd()*7;go(q,'ant',{n});go(q.lead,'antwait',{n,o:q,d:1.4+rnd()*1.2});return true},step(w,q,b,dt){if(!q.lead)return done(q);q.sp=0;q.still+=dt;const t=b.t,c=ease(clamp(Math.min(t-.2,b.n-t)/.5,0,1));q.po={cr:c,up:.4*c,R:Math.sin(t*.9)>.55?[.9*c,1.2*c]:[.4*c,.8*c]};return t<b.n||done(q)}},
 antwait:{step(w,q,b,dt){const o=b.o,t=b.t;if(!b.at&&dist(q,o)<b.d&&t<3.5)return false;b.at=b.at||t;stand(q,dt);face(q,to(q,o),dt,4);const s=t-b.at;if(b.sit===undefined)b.sit=rnd()<.35;q.po=b.sit&&t>b.n*.55&&t<b.n-.3?{cr:ease(clamp((t-b.n*.55)/.6,0,1))*.9,up:.3}:s>2.4&&s<4.2?{R:[.8,1.5]}:{up:.18};return t<b.n+1||done(q)}},
 // only the grey stones count
 hop:{start:(w,q)=>q.lead&&kid(q)&&mid(q,4)&&go(q,'hop',{n:5+rnd()*6}),step(w,q,b,dt){const t=b.t,h=Math.abs(Math.sin(t*5.4));q.po={hop:h*.17,R:[.5+h*.5,.7+h*.4],L:[-.4-h*.4,-.2],cr:(1-h)*.16};return t<b.n?false:done(q)}},
 // the wind has it. It stops, he bends down, it goes on
 hat:{start(w,q){const L=q.look;if(!alone(q)||kid(q)||!mid(q,13)||!(L.hat||L.cap)||w.sky&&w.sky.r>.1)return false;const k=L.hat?'hat':'cap',c=L[k];L[k]=0;const b=go(q,'hat',{hk:k,c,hs:q.s+.5,hop:0,to:q.s+2.6,n:2+(rnd()*2|0)});b.h={x:q.x,y:q.y+1.6,z:q.z,f:q.f,b:[.13,.1,.13],c,till:1e9};THINGS.push(b.h);return true},
  step(w,q,b,dt){const h=b.h,put=()=>{q.look[b.hk]=b.c;const i=THINGS.indexOf(h);if(i>=0)THINGS.splice(i,1)};if(q.talk){put();return done(q)}b.hs+=clamp(b.to-b.hs,0,dt*3.6);const e=posOn(q,Math.min(b.hs,q.W.L-.1),q.off+.12),mv=b.to-b.hs>.02;h.x=e[0];h.z=e[1];h.y+=(q.y+.02+(mv?Math.abs(Math.sin(b.t*9))*.12:0)-h.y)*Math.min(1,dt*7);if(mv)h.f+=dt*8;const d=b.hs-q.s;
   if(b.up){stand(q,dt);const s=b.t-b.up;q.po={cr:ease(clamp(Math.min(s,.9-s)/.35,0,1))*.8,R:s<.9?[.9,1]:[2.3,3.2]};if(s>.55&&s<.75)h.y=q.y+.35;if(s>.9)put();return s<1.5||done(q)}
   if(b.t<.8){stand(q,dt);q.po={R:[2.2,3.1],up:-.1};return true}if(d<.62){if(b.n-->0&&b.hs+3.2<q.W.L-3){b.to=b.hs+1.8+rnd()*1.6;b.rch=b.t;return false}b.up=b.t;return true}q.po=b.rch&&b.t-b.rch<.5?{le:.45,R:[.9,.9]}:null;q.run=1.9;return false}},
 // something falls out of a pocket. If anybody's coming along behind, they run after them with it. If not, it lies there
 drop:{start(w,q){if(!alone(q)||!mid(q,12))return false;const o=near(w,q,11,(o,d)=>alone(o)&&!kid(o)&&mid(o,8)&&d>2.4&&fwd(q,o)<-2&&same(q,o)>.9);if(!o&&rnd()<.6)return false;const e=ahead(q,-.1,q.off-.18),h={x:e[0],y:q.y+.02,z:e[1],f:rnd()*6,b:[.07,.025,.05],c:[0xb5483c,0xf0e8d4,0x4f7f93,0x3a3a44][rnd()*4|0],till:w.t+260};THINGS.push(h);if(o){go(o,'pick',{o:q,h});q.bit=null}return true}},
 pick:{step(w,q,b,dt){const o=b.o,h=b.h,t=b.t;if(!b.got){if(t>12||o.gone)return done(q);const d=hyp(h.x-q.x,h.z-q.z);if(d>.5&&fwd(q,h)>0)return false;b.got=t}const s=t-b.got;if(s<1){stand(q,dt);q.po={cr:ease(clamp(Math.min(s,1-s)/.4,0,1))*.85,R:[.9,1]};if(s>.5){const i=THINGS.indexOf(h);if(i>=0)THINGS.splice(i,1)}return true}
   if(!b.met){if(o.gone||o.talk||s>14)return done(q);q.po={R:[1.2,1.6]};if(dist(q,o)>1.05){q.run=1.75;q.ghost=.2;return false}b.met=t;if(!o.bit)go(o,'thank',{o:q})}stand(q,dt);face(q,to(q,o),dt);const m=t-b.met;q.po=m<1.4?{R:[1.2,1.35]}:{up:.14};return m<2.2||done(q)}},
 thank:{step(w,q,b,dt){stand(q,dt);face(q,to(q,b.o),dt);const t=b.t;q.po=t<.7?{}:t<1.8?{R:[1.15,1.35]}:{R:[.9*(2.8-t),2.2*(2.8-t)],up:.18};return t<2.7||done(q)}},
 // the map is right, it's the street that's wrong
 map:{start:(w,q)=>alone(q)&&!kid(q)&&mid(q,8)&&go(q,'map',{n:9+rnd()*6,back:rnd()<.5}),step(w,q,b,dt){stand(q,dt);const t=b.t,c=ease(clamp(Math.min(t-.3,b.n-t)/.5,0,1));b.f0=b.f0??q.f;const lk=Math.sin(t*.8),f=b.f0+(t>2.5?Math.max(0,lk)*.9-Math.max(0,-lk)*.7:0);face(q,f,dt,3);q.po={R:[.75*c,1.35*c],L:[.75*c,1.35*c],up:t%4>2.6?-.1:.3*c};if(!b.h&&c>.5)THINGS.push(b.h={b:[.012,.36,.27],c:0xf0ead6,till:1e9});if(b.h){const S=q.look.h;b.h.x=q.x+Math.cos(q.f)*.42*S;b.h.z=q.z+Math.sin(q.f)*.42*S;b.h.y=q.y+1.0*S;b.h.f=q.f;b.h.b=t%7>3.5?[.012,.27,.36]:[.012,.36,.27]}
   if(t<b.n-.4&&!q.talk)return true;const i=THINGS.indexOf(b.h);if(i>=0)THINGS.splice(i,1);if(b.back&&!q.talk)turn(q);return done(q)}},
 // it goes round
 yawn:{start:(w,q)=>mid(q,2)&&!q.lead&&go(q,'yawn',{left:2}),step(w,q,b,dt){const t=b.t,c=ease(clamp(Math.min(t-.1,2.4-t)/.5,0,1));q.po={R:[1.35*c,2.95*c],up:-.22*c};if(t>1.4&&!b.sent){b.sent=1;if(b.left>0){const o=near(w,q,5,o=>fwd(q,o)>-1&&!o.lead);if(o)go(o,'yawn',{left:b.left-1})}}return t<2.5?false:done(q)}},
 // it drips from somewhere up there. One step to the side is enough
 drip:{start(w,q){if(!alone(q)||!mid(q,4)||w.sky&&w.sky.r>.05)return false;const e=ahead(q,1.5,q.off);go(q,'drip',{at:[e[0],e[1]],s:q.s+1.5,d:[]});return true},step(w,q,b,dt){const t=b.t,T0=b.d;if(t<9&&T0.length<7&&(b.nx||0)<t){b.nx=t+.35+rnd()*.5;const h={x:b.at[0]+(rnd()-.5)*.08,y:q.y+4.4,z:b.at[1]+(rnd()-.5)*.08,f:0,b:[.014,.07,.014],c:0xa8c4cf,till:w.t+2,v:0,w:1};T0.push(h);THINGS.push(h)}
   for(let i=T0.length-1;i>=0;i--){const h=T0[i],u=!b.off&&q.s>b.s-.2?q.y+1.72*q.look.h:q.y;h.v+=9*dt;h.y-=h.v*dt;if(h.y<u){const j=THINGS.indexOf(h);if(j>=0)THINGS.splice(j,1);T0.splice(i,1);if(u>q.y+.5&&!b.hit)b.hit=t}}
   if(!b.hit){if(q.s<b.s-.05)return false;stand(q,dt);if(t>8)b.hit=t;return true}const m=t-b.hit;if(m<3.4){stand(q,dt);q.po=m<.5?{up:.2}:m<1.8?{up:-.6}:{up:-.45,R:[1.15,1.45]};if(m>1.8){b.off=1;const o=q.off>0?q.off-.55:q.off+.55;if(b.o1===undefined)b.o1=free2(q,o)?o:q.off;slide(q,b.o1,dt)}return true}for(const h of T0)h.till=Math.min(h.till,w.t+1);return m<3.5||done(q)}}
};
/* ---------- which, and when: a pack of cards, so the same thing doesn't come twice before the others have been ---------- */
let deck=[],next=6;const NAMES=Object.keys(K).filter(k=>K[k].start);W.MOMENTS={K,NAMES,THINGS,force:null,log:null};
W.MOMENT=(w,q,dt)=>{const b=q.bit;if(!b)return false;b.t+=dt;q.run=0;if(q.talk&&b.k!=='hat'&&b.k!=='map'||b.t>45)return done(q);const r=K[b.k].step(w,q,b,dt);return r};
W.STEPS=W.STEPS||[];W.STEPS.push((w,dt)=>{for(let i=THINGS.length-1;i>=0;i--){const h=THINGS[i];if(h.till<w.t||hyp(h.x-w.p.x,h.z-w.p.z)>130)THINGS.splice(i,1)}
 const L=w.passers;if(!L||!L.length||(next-=dt)>0)return;next=1.2;if(!deck.length){deck=NAMES.slice();for(let i=deck.length-1;i>0;i--){const j=rnd()*(i+1)|0;[deck[i],deck[j]]=[deck[j],deck[i]]}}
 // the first card that somebody out there can do. Who: anybody within a street's length, wherever you're looking
 const C=[];for(const q of L)if(!busy(q)&&hyp(q.x-w.p.x,q.z-w.p.z)<62&&!(q.did>1))C.push(q);if(!C.length)return;for(let i=0;i<Math.min(6,deck.length);i++){const k=deck[i];for(let n=0;n<Math.min(9,C.length);n++){const q=C[rnd()*C.length|0];if(busy(q)||!K[k].start(w,q))continue;q.did=(q.did||0)+1;deck.splice(i,1);next=13+rnd()*rnd()*52;if(W.MOMENTS.log)W.MOMENTS.log.push([k,q.id,+w.t.toFixed(1)]);return}}});
})(typeof window!=='undefined'?window:globalThis);
