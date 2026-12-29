// The watch on your left wrist: the time, the map round you, the steps you've walked today. It counts and shows, and that's all it does: no goal, no message, nobody mentions it.
// w.wrist: {n: steps today, m: how far that was in meters, up: you're looking at it, u: how far the arm has come up, 0..1}. The map on it is map.js's own (MAP.wrist).
(function(root){
'use strict';
const W=root.WORLD,hyp=Math.hypot,PI=Math.PI,clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,soft=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
W.LIVE=W.LIVE||[];W.STEPS=W.STEPS||[];
const SLOW=.8,UP=.42,DOWN=.3; // how far the stick counts while you look (the pace goes with its square, so two thirds of an ordinary walk). Seconds for the arm

/* ---------- what it knows ---------- */
const it=w=>w.wrist||(w.wrist={n:0,m:0,up:false,u:0,ph:0});
// an hour of the city is 42 seconds, so single minutes would only flicker: it shows every fifth, and at night, when time runs quicker, every tenth
const clock=h=>{const q=h>=22||h<6?10:5,m=Math.floor(h*60/q+1e-6)*q%1440,H=Math.floor(m/60);return{h:H%12||12,m:String(m%60).padStart(2,'0'),pm:H>=12}};
const say=h=>{const c=clock(h);return c.h+':'+c.m+(c.pm?' PM':' AM')},about=h=>{h=(Math.round(h*2)/2+24)%24;return(Math.floor(h)%12||12)+':'+(h%1?'30':'00')};
// one more thing worth knowing: rain if there's any in the sky (rain.js, where the page has it), and otherwise when the sun goes or comes. The sun's two hours are view.js's own (5:36 and 8:12)
const RISE=5.6,SET=20.2;
function sky(w){const s=w.sky,R=root.RAIN,h=w.hour,T=(w.day|0)*24+h,wet=t=>R.falls(t,s.seed)>.05;if(s&&s.r>.05){if(R&&R.falls&&wet(T))for(let t=.25;t<9;t+=.25)if(!wet(T+t))return['rain','Rain till '+about(h+t)];return['rain','Rain']}
 if(s&&R&&R.falls&&!s.hold)for(let t=.25;t<=3;t+=.25)if(wet(T+t))return['cloud','Rain at '+about(h+t)];
 const day=h>=RISE&&h<SET;return[s&&s.c>.6?'cloud':day?'sun':'moon',day?'Sunset 8:10':'Sunrise 5:35']}
const miles=m=>(m/1609.34).toFixed(m<16093?1:0)+' mi';

/* ---------- the steps ---------- the same stride the legs are drawn with (pose in view.js), and only ground you've really covered on your own feet */
let hr=null,px=0,pz=0;
W.STEPS.push((w,dt)=>{const q=it(w),p=w.p;if(hr!==null&&hr>23&&w.hour<1){q.n=0;q.m=0}hr=w.hour;
 const d=hyp(p.x-px,p.z-pz);px=p.x;pz=p.z;if(p.on&&!p.ride&&!p.sit&&p.sp>.25){const v=p.car?p.sp:Math.min(p.sp,d/dt);if(v>.15){const o=Math.floor(q.ph);q.ph+=v*dt*2/lerp(1.25,2.7,clamp(v/5.7,0,1));q.m+=v*dt;const k=Math.floor(q.ph)-o;if(k>0)q.n+=k;if(q.ph>1e4)q.ph-=1e4}}
 // the arm: down again as soon as the hands are wanted for something else
 if(q.up&&busy(w))q.up=false;q.u=clamp(q.u+(q.up?dt/UP:-dt/DOWN),0,1);if(q.u>0){if(w.cup)w.cup.next=Math.max(w.cup.next,2.5);
  // a ball goes to your hip while you stand and look. Walking, the right hand goes on bouncing it
  const b=root.HOOP&&w.balls&&root.HOOP.mine(w);q.hip=clamp((q.hip||0)+(b&&!w.shot&&(p.sp<.5||p.sit)?dt*4:-dt*6),0,1);if(b&&q.hip>0&&!w.shot){const g=soft(q.hip)*soft(q.u*1.6),c=Math.cos(p.f),s=Math.sin(p.f),f=lerp(.33,.1,g),r=.36*g;b.x=lerp(b.x,p.x+c*f-s*r,g);b.z=lerp(b.z,p.z+s*f+c*r,g);b.y=lerp(b.y,p.y+(p.sit?.86:.99),g)}}else q.hip=0});
const busy=w=>!!(w.talk||w.play||w.shot||w.skim||w.pet||w.dog||w.stray&&w.stray.have||!w.p.on&&!w.p.ride&&!w.p.sit);
function look(w,v){const q=it(w);if(v&&busy(w))return false;if(v&&w.cup&&w.cup.up>0){w.cup.up=0;w.cup.next=3}q.up=!!v;return q.up}

/* ---------- on the arm ---------- */
// letters for a screen as small as a thumbnail: 3 by 5
const F=[[7,5,5,5,7],[2,6,2,2,7],[7,1,7,4,7],[7,1,7,1,7],[5,5,7,1,1],[7,4,7,1,7],[7,4,7,5,7],[7,1,1,2,2],[7,5,7,5,7],[7,5,7,1,7]];
const PW=22,PH=26;
function pixels(A,h){const c=clock(h),t=c.h+':'+c.m,put=(x,y,r,g,b)=>{const i=((PH-1-y)*PW+x)*4;A[i]=r;A[i+1]=g;A[i+2]=b;A[i+3]=255};for(let y=0;y<PH;y++)for(let x=0;x<PW;x++)put(x,y,26,28,34);
 // the map, no more than a few patches of it
 for(let y=10;y<20;y++)for(let x=0;x<PW;x++){const r=y===15||x===7||x===16||x+y===30;put(x,y,...(r?[255,250,240]:x<7&&y>15?[185,207,148]:x>16&&y<15?[156,198,203]:[226,190,160]))}for(const[x,y]of[[11,14],[11,15],[12,15],[10,15],[11,16]])put(x,y,196,58,40);for(let x=3;x<15;x++)put(x,22,150,154,160);
 let x=Math.round((PW-[...t].reduce((s,q)=>s+(q===':'?2:4),-1))/2);for(const q of t){if(q===':'){put(x,4,251,241,222);put(x,6,251,241,222);x+=2;continue}const G=F[+q];for(let j=0;j<5;j++)for(let i=0;i<3;i++)if(G[j]>>(2-i)&1)put(x+i,3+j,251,241,222);x+=4}return t}
let me=null;
W.LIVE.push(K=>{const{THREE,part,tb}=K,data=new Uint8Array(PW*PH*4),tex=new THREE.DataTexture(data,PW,PH);tex.colorSpace=THREE.SRGBColorSpace;tex.magFilter=tex.minFilter=THREE.NearestFilter;let lit=null,shown='',on=0;
 const wear=B=>{me=B;const a=B.al[1];a.rotation.order='XZY'; // so that the forearm can turn about itself
  a.add(part(B.m,G=>{tb(G,-.208,-.166,.043,.042,.043,.042,0xe9b04a);tb(G,-.224,-.15,.042,.0085,.042,.0085,0x23252c,{z:-.0465});tb(G,-.195,-.179,.0045,.005,.0045,.005,0x8a8f96,{x:.0455,z:-.0465})}));
  const g=new THREE.BufferGeometry(),z=-.0556,x=.035,y0=-.219,y1=-.155;g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([x,y1,z,x,y0,z,-x,y0,z,-x,y1,z]),3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array([0,0,1,0,1,1,0,1]),2));g.setIndex([0,1,2,0,2,3]);lit=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:tex,fog:false,side:THREE.DoubleSide}));a.add(lit)};
 // put in at the first picture and not before: animals.js does that too, and the watch has the last word on where the arms are
 let worn=false;const wrap=()=>{worn=true;const arm=W.ARM;W.ARM=(w,ar,el,B,t,go,...more)=>{const back=arm?arm(w,ar,el,B,t,go,...more):undefined;if(!me)wear(B);const q=it(w),g=soft(q.u),L=B.al,R=B.ar,cup=B.cup&&w.cup&&B.cup.visible;
  if(!q.u||w.p.ride){if(on){on=0;L[1].rotation.y=0;if(!cup)L[0].rotation.y=0;R[0].rotation.x=.035;if(!w.fruit)R[0].rotation.y=0;if(B.cup&&B.cup.parent!==L[1])L[1].add(B.cup)}return back}on=1;
  // with a coffee: it goes over into the other hand first, if that one is free. With both hands full the left one comes up as it is, cup and all
  let k=g,turn=1;if(cup){const free=!w.fruit;if(free){k=soft((q.u-.4)/.6);const meet=Math.sin(clamp(q.u/.8,0,1)*PI),over=q.u>.4;R[0].rotation.y=meet*.55;ar[1]=lerp(ar[1],.34,soft(q.u*2.5));el[1]=lerp(el[1],1.12,soft(q.u*2.5));const to=over?R[1]:L[1];if(B.cup.parent!==to)to.add(B.cup);if(over)B.cup.rotation.z=-(R[0].rotation.z+R[1].rotation.z+B.T.rotation.z);else k=0;if(!k){L[1].rotation.y=0;L[0].rotation.y=-meet*.45;return back}}else turn=.12}if((!cup||turn<1)&&B.cup&&B.cup.parent!==L[1])L[1].add(B.cup);
  ar[0]=lerp(ar[0],.72,k);el[0]=lerp(el[0],1.12,k);L[0].rotation.y=-.95*k;L[1].rotation.y=-1.12*k*turn;
  const h=soft(q.hip||0)*g;if(h>0){ar[1]=lerp(ar[1],.02,h);el[1]=lerp(el[1],.95,h);R[0].rotation.x=.035-.42*h}else R[0].rotation.x=.035;
  return back}};
 return(w,t)=>{if(!worn)wrap();if(!me)return;const s=clock(w.hour),k=s.h+s.m;if(k!==shown){shown=k;pixels(data,w.hour);tex.needsUpdate=true}const g=soft(it(w).u);lit.material.color.setScalar(.62+.38*g);if(g>0)me.K.rotation.z-=(w.p.ride?.2:.34)*g}});

/* ---------- on the page: a small button, T on a keyboard, or a tap on the wrist itself. The face comes up large, and the city goes on behind it ---------- */
const CSS=`#wb{position:fixed;z-index:3;display:grid;place-items:center;width:52px;height:52px;padding:0;border-radius:50%;background:#fbf1ded9;box-shadow:0 3px 0 #2b2a3140;right:calc(38px + env(safe-area-inset-right));bottom:calc(140px + env(safe-area-inset-bottom));touch-action:none}#wb svg{width:26px;height:26px}#wb[aria-pressed=true]{background:var(--sun)}body:not(.touch) #wb{width:44px;height:44px;border-radius:12px;background:var(--paper);box-shadow:0 2px 0 #2b2a3140;bottom:auto;top:calc(10px + env(safe-area-inset-top));right:calc(98px + env(safe-area-inset-right))}
.talking #wb,.atpiano #wb,.mapped #wb{display:none}
#wv{position:fixed;z-index:4;left:calc(10px + env(safe-area-inset-left));top:calc(8px + env(safe-area-inset-top));font-size:min(18px,4.1vw,4.4vh);font-size:clamp(11px,min(4.1vw,4.4dvh),18px);width:14.4em;padding:1.1em 0;transform-origin:60% 120%;transition:transform .26s cubic-bezier(.2,.9,.3,1),opacity .18s;transition-delay:.12s}#wv.off{transform:translateY(34%) scale(.35);opacity:0;pointer-events:none;transition-delay:0s}#wv[hidden]{display:none}
#wv:before{content:"";position:absolute;left:2em;right:2em;top:0;bottom:0;background:#e9b04a;border-radius:.7em}#wv:after{content:"";position:absolute;right:-.3em;top:8em;width:.6em;height:2.1em;border-radius:.25em;background:#8a8f96;z-index:-1}
#wc{position:relative;background:#23252c;border-radius:2.6em;padding:.55em;box-shadow:0 .25em .9em #2b2a3166}#ws{position:relative;overflow:hidden;border-radius:2.1em;background:#16171b;color:#fbf1de}
#wt{display:flex;align-items:center;justify-content:space-between;height:3.3em;padding:.2em 1.1em 0 1em;line-height:1}#wh{font-weight:700;font-size:2.15em;white-space:nowrap;font-variant-numeric:tabular-nums;letter-spacing:-.01em}#wh small{font-size:.42em;font-weight:600;margin-left:.25em;letter-spacing:.02em}#wk{font-size:.86em;font-weight:600;color:#f3c04f;text-align:right;line-height:1.2;white-space:pre-line}
#wm{position:relative;display:block;width:100%;height:9.6em;padding:0;background:#efe3cd;border-radius:0}#wm canvas{display:block;width:100%;height:100%}#wm i{position:absolute;right:.5em;top:.45em;font-style:normal;font-weight:700;font-size:.9em;line-height:1;color:#2b2a31;background:#fbf1dee6;border-radius:.5em;padding:.18em .45em .22em}#wm i:before{content:"";display:block;margin:0 auto .1em;width:0;border:.28em solid transparent;border-top:0;border-bottom:.42em solid #b9432f}#wv.dark #wm canvas{filter:brightness(.8)}
#wn{display:flex;align-items:center;justify-content:center;gap:.45em;padding:.5em 0 .75em;line-height:1}#wn svg{width:1.05em;height:1.05em}#wn b{font-weight:700;font-size:1.18em;font-variant-numeric:tabular-nums}#wn span{opacity:.72}`;
const WATCH=root.WATCH={it,look,busy,clock,say,sky,miles,pixels,page:null,tick(){},pace(){},down(){}};
WATCH.page=P=>{const D=root.document,$=i=>D.getElementById(i),el=(t,p={},...k)=>{const e=Object.assign(D.createElement(t),p);e.append(...k);return e};const st=el('style');st.textContent=CSS;D.head.append(st);
 // today's steps stay in this browser
 const KEY='city-corner-watch';{let s={};try{s=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}const q=it(P.w);if(Number.isFinite(s.n)&&s.n>=0)q.n=Math.floor(s.n);if(Number.isFinite(s.m)&&s.m>=0)q.m=s.m}
 let kept='',keepT=3;const keep=()=>{const q=it(P.w),t=JSON.stringify({n:q.n,m:Math.round(q.m)});if(t===kept)return;kept=t;try{localStorage.setItem(KEY,t)}catch(e){}};root.addEventListener('pagehide',keep);D.addEventListener('visibilitychange',()=>{if(D.hidden)keep()});
 const b=el('button',{id:'wb',type:'button',title:'Look at your watch (T)',innerHTML:'<svg viewBox="0 0 26 26" aria-hidden="true"><path d="M9 1.5h8l1 5H8zM8 19.5h10l-1 5H9z" fill="#d49a35"/><rect x="5" y="5.5" width="16" height="15" rx="4.5" fill="#2b2a31"/><path d="M13 9v4.3l3 1.7" stroke="#fbf1de" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>'});b.setAttribute('aria-label','Look at your watch');b.setAttribute('aria-pressed','false');
 const hh=el('div',{id:'wh'}),kk=el('div',{id:'wk'}),cv=el('canvas'),mm=el('button',{id:'wm',type:'button'},cv,el('i',{textContent:'N'})),nn=el('b'),dd=el('span'),row=el('div',{id:'wn',innerHTML:'<svg viewBox="0 0 20 20" aria-hidden="true"><path fill="#b9cf94" d="M6 1c2.2 0 3.4 2 3.4 4.6 0 2-.9 2.9-.9 4.4H4.1C4 8.5 2.7 7.6 2.7 5.4 2.7 2.8 4 1 6 1zM4.2 11.3h4.2c.1 1.700-.6 2.900-2 2.900s-2.200-1.200-2.200-2.900zM14 5c2 0 3.300 1.800 3.300 4.400 0 2.200-1.300 3.100-1.400 4.600h-4.400c0-1.500-.9-2.400-.9-4.400C10.600 7 11.800 5 14 5zM11.600 15.300h4.200c0 1.700-.8 2.900-2.200 2.900s-2.100-1.200-2-2.900z"/></svg>'},nn,dd);mm.setAttribute('aria-label','Open the whole map');
 const v=el('div',{id:'wv',hidden:true},el('div',{id:'wc'},el('div',{id:'ws'},el('div',{id:'wt'},hh,kk),mm,row)));v.className='off';(D.body.querySelector('#menu')||D.body.lastChild).before(b,v);
 let made=false,wake=6,vis=false,gone=0,size='',hs='',ks='',ns='',ds='',T=0,skT=0;const set=on=>{const r=look(P.w,on);if(r)P.menu&&P.menu(false);return r},flip=()=>set(!it(P.w).up);WATCH.down=()=>{if(it(P.w).up)look(P.w,false)};
 P.second(b,flip);P.second(mm,()=>{WATCH.down();P.map(true)});P.second($('wt'),WATCH.down);P.second(row,WATCH.down);b.addEventListener('pointerdown',e=>e.preventDefault());
 const ours=()=>!P.w.talk&&!(root.MAP&&root.MAP.open)&&!D.body.classList.contains('atpiano');
 root.addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey||e.repeat)return;if(e.code==='KeyT'&&ours())flip();else if(e.code==='Escape')WATCH.down()});
 // a short tap on the city puts the arm down. A short tap on his wrist lifts it
 let tap=null;const at=()=>{if(!me)return null;const q=me.al[1].getWorldPosition(P.v3).project(P.V.cam);return q.z<1?[(q.x*.5+.5)*root.innerWidth,(.5-q.y*.5)*root.innerHeight]:null};
 $('stage').addEventListener('pointerdown',e=>{tap={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now()}});root.addEventListener('pointerup',e=>{const a=tap;if(!a||a.id!==e.pointerId)return;tap=null;if(performance.now()-a.t>280||hyp(e.clientX-a.x,e.clientY-a.y)>9||!ours())return;if(it(P.w).up)WATCH.down();else{const q=at();if(q&&hyp(q[0]-a.x,q[1]-a.y)<30)set(true)}});
 // while you look you walk slowly. Run and Jump put the arm down, if they're pressed after it came up
 let r0=false,j0=false;WATCH.pace=(w,inp)=>{const q=it(w);if(q.up&&!w.p.ride){if(inp.run&&!r0||inp.jump&&!j0)q.up=false}r0=inp.run;j0=inp.jump;if(q.up&&!w.p.ride){inp.run=false;inp.mx*=SLOW;inp.mz*=SLOW}};
 WATCH.tick=dt=>{const w=P.w,q=it(w);if((keepT-=dt)<0){keepT=3;keep()}if(q.up&&!$('menu').hidden)q.up=false;
  // the map is got ready in small bits while nobody's looking, so that the first look doesn't stop anything
  if(!made&&(wake-=dt)<0)made=!(root.MAP&&root.MAP.ready)||root.MAP.ready(1.2);
  if(q.up!==vis){vis=q.up;b.setAttribute('aria-pressed',String(vis));if(vis){v.hidden=false;void v.offsetWidth;v.classList.remove('off');gone=0;T=skT=0;size=''}else{v.classList.add('off');gone=.32}}if(!vis&&gone>0&&(gone-=dt)<=0)v.hidden=true;if(!vis)return;
  const c=clock(w.hour),h=c.h+':'+c.m;if(h+c.pm!==hs){hs=h+c.pm;hh.replaceChildren(h,el('small',{textContent:c.pm?'PM':'AM'}))}if((skT-=dt)<0){skT=.5;const s=sky(w);if(s[1]!==ks){ks=s[1];kk.textContent=ks.replace(' ','\n')}v.classList.toggle('dark',w.hour>20.6||w.hour<5.4)}
  const n=q.n.toLocaleString('en-US'),d=(q.n===1?'step':'steps')+(q.m<81?'':', '+miles(q.m));if(n!==ns)nn.textContent=ns=n;if(d!==ds)dd.textContent=ds=d;
  if((T-=dt)<=0&&root.MAP&&root.MAP.wrist){const X=mm.clientWidth,Y=mm.clientHeight,r=Math.min(2,root.devicePixelRatio||1),s=X+'x'+Y+'x'+r;if(!X&&!Y)return;if(s!==size){size=s;cv.width=Math.round(X*r);cv.height=Math.round(Y*r)}if(root.MAP.wrist(w,cv,X,Y,r)===false)T=1e9}};
 WATCH.ui={flip,at}};
})(typeof window!=='undefined'?window:globalThis);
