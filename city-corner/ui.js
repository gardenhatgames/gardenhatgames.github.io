// The page: keys, touch, the talk box, the menu and the loop.
(function(){
'use strict';
const $=i=>document.getElementById(i),S=SIM,T=WORDS,{clamp}=S,body=document.body;
const store={get(){try{return JSON.parse(localStorage.getItem('city-corner')||'{}')}catch(e){return{}}},set(v){try{localStorage.setItem('city-corner',JSON.stringify(v))}catch(e){}}};
const sv=store.get(),coarse=matchMedia('(pointer:coarse)').matches;if(coarse)body.classList.add('touch');
function go(){
let R;try{R=new THREE.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'})}catch(e){$('lt').textContent='This page needs 3D graphics, and this browser has them switched off. Try it in Chrome.';return}
R.shadowMap.enabled=true;const V=makeView(THREE,{shadow:coarse?1024:2048});/* how far you see, kept by itself and written only when the slider is moved: another copy of the page that's still open somewhere can't put its older number over it */const farKept={get(){try{const v=localStorage.getItem('city-corner-far');return v===null?sv.far:+v}catch(e){return sv.far}},set(v){try{localStorage.setItem('city-corner-far',String(v))}catch(e){}}},far1=farKept.get();let mine=Number.isInteger(far1)&&far1>0&&far1<22?far1:0,w=S.make(),q=Math.min(coarse?1.75:2,devicePixelRatio||1);
// who you've met and how far into their stories you are stays in this browser
if(sv.said){w.said=sv.said;w.people.forEach(a=>a.met=(sv.met||[]).includes(a.id));w.metIn=new Set((sv.met||[]).filter(id=>id.startsWith('in:')));w.seenCat=!!sv.cat;w.seenBridge=!!sv.bridge;w.seenRiver=!!sv.river;w.seenTown=!!sv.town}
w.rode=!!sv.rode;
// you come back to where you were, and the moped to where it stood. If the city has changed there since, to the nearest place that's still open ground. Kept apart from the rest because it's written often
const spot={get(){try{return JSON.parse(localStorage.getItem('city-corner-at')||'{}')}catch(e){return{}}},set(v){try{localStorage.setItem('city-corner-at',JSON.stringify(v))}catch(e){}}},at=spot.get(),num=(q,n)=>Array.isArray(q)&&q.length>=n&&q.every(Number.isFinite);
for(const[o,m]of[[w.moped,at.mop||sv.mop],[w.bike,at.bik]])if(num(m,4)){const q=S.nearest(m[0],m[1],m[2],true);if(q){Object.assign(o,q,{f:m[3]});S.mopParts(o)}}
let placed=false,firm=num(at.out,4)?at.out:null;
if(num(at.me,4)){if(at.ride){S.getOn(w,at.ride===2?w.bike:w.moped);S.getOff(w);placed=true}else{const y=S.fits(...at.me.slice(0,3)),h=y===null&&firm&&S.fits(...firm.slice(0,3)),q=y!==null?{x:at.me[0],y,z:at.me[2]}:h!==null&&h!==false?{x:firm[0],y:h,z:firm[2]}:S.nearest(...at.me.slice(0,3));if(q){Object.assign(w.p,q,{f:at.me[3],vis:q.y});placed=true}}}
const four=(x,y,z,f)=>[x,y,z,f].map(v=>+v.toFixed(2)),wh=m=>{const q=WORLD.WHEREIS?WORLD.WHEREIS(w,m):m;return four(q.x,q.y,q.z,q.f)};let was='';
// firm: the last open ground you stood on, for when the room or the streetcar you were in isn't there yet next time
const here=()=>{const p=w.p,s=p.sit;if(p.on&&!p.car&&!s&&!p.ride&&!WORLD.room(p.x,p.y+.1,p.z)&&S.fits(p.x,p.y,p.z)!==null)firm=four(p.x,p.y,p.z,p.f);if(!p.on)return;const v={me:WORLD.RIDE&&WORLD.RIDE.off(w)||(p.car&&firm)?WORLD.RIDE&&WORLD.RIDE.off(w)||firm:s?four(s.bx,p.y,s.bz,p.f):four(p.x,p.y,p.z,p.f),out:firm,ride:p.ride?w.on===w.bike?2:1:0,mop:wh(w.moped),bik:wh(w.bike),yaw:+V.cs.yaw.toFixed(2)},t=JSON.stringify(v);if(t!==was){was=t;spot.set(v)}};
const keep=()=>store.set({said:w.said,met:[...new Set(w.people.filter(a=>a.met&&!a.q.pass).map(a=>a.id).concat([...(w.metIn||[])]))],cat:w.seenCat,bridge:w.seenBridge,river:w.seenRiver,town:w.seenTown,been:w.been,step:step_,far:mine||undefined,snd:snd?undefined:0,rode:w.rode,mop:wh(w.moped)});
function size(){R.setPixelRatio(q);R.setSize(innerWidth,innerHeight,false);V.cam.aspect=innerWidth/innerHeight}addEventListener('resize',size);size();

/* ---- moving: keys, a thumb on the left half, drag to look ---- */
const K={},inp={mx:0,mz:0,jump:false,run:false},st={id:null,x:0,y:0,ox:0,oy:0};let cam=null,runOn=false,jumpOn=false,moved=0;
const MOVE=['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'];
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const c=e.code;if(e.target===$('far')&&/^(Arrow|Home|End|Page)/.test(c))return;if(MAP.open){if(c==='Escape')map(false);return}if(MOVE.includes(c))e.preventDefault();if(c==='Escape'){if(w.talk)leave();else menu(false);return}
 if(w.talk){if(e.repeat)return;const n=/^(?:Digit|Numpad)([1-5])$/.exec(c),B=[...$('opts').children];if(n){B[n[1]-1]&&B[n[1]-1].click()}else if(['ArrowRight','ArrowDown','KeyD','KeyS'].includes(c))pick(sel+1);else if(['ArrowLeft','ArrowUp','KeyA','KeyW'].includes(c))pick(sel-1);else if(['Enter','KeyF','Space'].includes(c)){e.preventDefault();B[sel]&&B[sel].click()}return}
 if(c==='Enter'&&e.target.closest&&e.target.closest('button')&&e.target!==$('act'))return;if(e.repeat)return;K[c]=true;if(PHONE.open&&(c==='Enter'||c==='KeyF'))return;if(c==='KeyF'||c==='Enter'){e.preventDefault();act()}});
addEventListener('keyup',e=>{K[e.code]=false});
const drop=()=>{for(const k in K)K[k]=false;st.id=null;st.x=st.y=0;cam=null;jumpOn=false;$('jump').classList.remove('on');$('stick').classList.remove('on');$('nub').style.transform=''};addEventListener('blur',drop);
const stage=$('stage');stage.addEventListener('pointerdown',e=>{menu(false);if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();if(e.pointerType!=='mouse')body.classList.add('touch');if(e.pointerType!=='mouse'&&e.clientX<innerWidth*.5&&st.id===null&&!w.talk){st.id=e.pointerId;st.ox=e.clientX;st.oy=e.clientY;const s=$('stick');s.style.left=st.ox+'px';s.style.top=st.oy+'px';s.classList.add('on')}else if(!cam)cam={id:e.pointerId,x:e.clientX,y:e.clientY}});
addEventListener('pointermove',e=>{if(e.pointerId===st.id){let x=(e.clientX-st.ox)/52,y=(e.clientY-st.oy)/52,l=Math.hypot(x,y);if(l>1){st.ox+=(x-x/l)*31;st.oy+=(y-y/l)*31;x/=l;y/=l;const s=$('stick');s.style.left=st.ox+'px';s.style.top=st.oy+'px'}l=Math.min(1,l);const k=l<.14?0:l<.55?.62/l:1/l;st.x=x*k;st.y=-y*k;$('nub').style.transform=`translate(${x*36}px,${y*36}px)`}
 else if(cam&&e.pointerId===cam.id){V.cs.yaw+=(e.clientX-cam.x)*(e.pointerType==='mouse'?.0052:.0066);V.cs.pitch=clamp(V.cs.pitch+(e.clientY-cam.y)*.0042,-.35,1.15);V.cs.man=2.2;cam.x=e.clientX;cam.y=e.clientY}});
const up=e=>{if(e.pointerId===st.id){st.id=null;st.x=st.y=0;$('stick').classList.remove('on');$('nub').style.transform=''}if(cam&&e.pointerId===cam.id)cam=null};addEventListener('pointerup',up);addEventListener('pointercancel',up);
const J=$('jump');J.addEventListener('pointerdown',e=>{e.preventDefault();jumpOn=true;J.classList.add('on')});for(const t of['pointerup','pointercancel','pointerleave'])J.addEventListener(t,()=>{jumpOn=false;J.classList.remove('on')});
// a phone sends no click for a second finger while the first one is walking, so these buttons listen for the finger itself
const run=()=>{runOn=!runOn;$('run').classList.toggle('on',runOn);$('run').setAttribute('aria-pressed',runOn)};let runT=-1e4;$('run').addEventListener('pointerdown',e=>{e.preventDefault();runT=performance.now();run()});$('run').addEventListener('click',()=>{if(performance.now()-runT>900)run();runT=-1e4});
const second=(el,fn)=>{let t=-1e4;el.addEventListener('pointerup',e=>{if(e.isPrimary===false){t=performance.now();fn()}});el.addEventListener('click',()=>{if(performance.now()-t>500)fn()})};addEventListener('contextmenu',e=>e.preventDefault());
function read(dt){const k=(...a)=>a.some(c=>K[c]);let x=st.x,y=st.y;if(k('ArrowRight','KeyD'))x++;if(k('ArrowLeft','KeyA'))x--;if(k('ArrowUp','KeyW'))y++;if(k('ArrowDown','KeyS'))y--;let j=jumpOn||k('Space'),r=runOn||k('ShiftLeft','ShiftRight');if(k('KeyQ')){V.cs.yaw-=2.2*dt;V.cs.man=1.2}if(k('KeyE')){V.cs.yaw+=2.2*dt;V.cs.man=1.2}
 const g=navigator.getGamepads?[...navigator.getGamepads()].find(p=>p&&p.connected):null;if(g){const a=g.axes,b=i=>g.buttons[i]&&g.buttons[i].pressed;if(Math.hypot(a[0],a[1])>.18){x+=a[0];y-=a[1]}j=j||b(0);r=r||b(1)||b(5)||b(7);if(Math.abs(a[2]||0)>.2){V.cs.yaw+=a[2]*2.6*dt;V.cs.man=1.5}if(Math.abs(a[3]||0)>.2){V.cs.pitch=clamp(V.cs.pitch+a[3]*1.5*dt,-.35,1.15);V.cs.man=1.5}if(b(2)&&!g0)act();g0=b(2)}
 const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}const c=Math.cos(V.cs.yaw),s=Math.sin(V.cs.yaw);inp.mx=c*y-s*x;inp.mz=s*y+c*x;inp.jump=j;inp.run=r;WATCH.pace(w,inp);if(l>.1)moved+=dt}let g0=false;

/* ---- talking ---- */
let sel=0,over=0,near=null,noteT=0;
const el=(t,p)=>Object.assign(document.createElement(t),p);
function pick(i){const B=[...$('opts').children];if(!B.length)return;sel=(i+B.length)%B.length;B.forEach((b,k)=>b.classList.toggle('sel',k===sel))}
function line(t,a){$('txt').textContent=t;w.talk.t=.6+t.length*.045;$('txt').scrollTop=0;const o=$('opts');o.replaceChildren();if(!over){for(const[k,who,q]of T.asks(w,S,a))o.append(el('button',{textContent:q,onclick:()=>{w.talk.n=(w.talk.n||0)+1;line(T.say(w,S,a,k,who),a)}}));if(!a.q.pass)o.append(el('button',{textContent:'See you',onclick:()=>{over=1.9;line(T.say(w,S,a,'bye'),a)}}));else o.append(el('button',{textContent:'Goodbye',onclick:leave}))}else o.append(el('button',{textContent:'Goodbye',onclick:leave}));pick(0)}
function talk(a){menu(false);drop();a.talk=true;over=0;w.talk={a,t:1};V.cs.man=0;w.p.vx=w.p.vz=0;const t=T.say(w,S,a,'hi');$('who').textContent=a.q.name;$('talk').hidden=false;body.classList.add('talking');line(t,a)}
function leave(){if(!w.talk)return;keep();w.talk.a.talk=false;w.talk.a.wait=Math.max(w.talk.a.wait,1.5);w.talk=null;over=0;$('talk').hidden=true;body.classList.remove('talking');if(document.activeElement&&document.activeElement.blur)document.activeElement.blur()}
function say(t,s){$('note').textContent=t;$('note').classList.add('on');noteT=s||1.6+t.length*.055}
function act(){WATCH.down();const f=S.focus(w);if(!f)return;if(f.kind==='small'){const t=f.o.go(w);if(t)say(t)}else if(f.kind==='talk')talk(f.o);else if(f.kind==='look'){const t=f.o.t;say(Array.isArray(t)?t[f.o.n=((f.o.n??-1)+1)%t.length]:t)}else if(f.kind==='sit'){S.sitDown(w,f.o);V.cs.man=0;V.cs.idle=0;say(coarse?'Move to stand up again':'Walk to stand up again',2)}else if(f.kind==='take'){S.pushIt(w,f.o)}else if(f.kind==='stand'){S.letGo(w,WORLD.STANDIT&&WORLD.STANDIT(w));here()}else if(f.kind==='ride'){if(w.p.push===f.o)Object.assign(f.o,{x:w.p.x,y:w.p.y,z:w.p.z,f:w.p.f});S.getOn(w,f.o);V.cs.man=0;if(!w.rode){w.rode=true;say(coarse?'Same thumb as walking':'Same keys as walking',2.4)}}else if(f.kind==='off'){S.getOff(w);keep();here()}else{w.cat.pet=4;WORLD.PET&&WORLD.PET(w,'cat');w.cat.path.length&&(w.cat.sp=0);say(T.CATSAY[(w.said.cat=(w.said.cat||0)+1)%T.CATSAY.length]);SOUND.event({k:'purr'},w)}}
second($('act'),act);
const label=f=>f.kind==='small'?f.o.label:f.kind==='talk'?(f.o.met&&!f.o.q.pass?'Talk to '+f.o.q.name:'Say hello'):f.kind==='look'?'Look':f.kind==='sit'?'Sit':f.kind==='ride'?'Get on':f.kind==='off'?'Get off':f.kind==='take'?'Take it along':f.kind==='stand'?'Let it stand':'Pet the cat';

/* ---- the menu ---- */
const TOD=[['Let it pass',null],['Morning',8.6],['Midday',13],['Evening',18.7],['Night',22]];TOD.forEach(([n,h])=>{const b=el('button',{textContent:n,onclick:()=>{w.hold=h;mark()}});b.dataset.h=h;$('tod').append(b)});const mark=()=>[...$('tod').children].forEach((b,i)=>b.setAttribute('aria-pressed',String(TOD[i][1]===w.hold)));mark();
// nobody tells you what's out there: these two show once you've walked there yourself
w.been=sv.been||{};const FAR=[['tofalls','falls',86+WORLD.HX,-131+WORLD.HZ],['totown','stair',112.2+WORLD.HX,-148.6+WORLD.HZ]];
function menu(v){const m=$('menu');if(v===undefined)v=m.hidden;for(const f of FAR)$(f[0]).hidden=!w.been[f[1]];m.hidden=!v;$('mb').setAttribute('aria-expanded',String(v));if(v)$('how').textContent=body.classList.contains('touch')?'Left thumb anywhere on the left side to walk. Drag on the right side to look around. Run stays on until you tap it again. The small button above Jump, or a tap on his wrist, lifts your watch. The one beside it takes out your phone, which has a camera.':'W A S D or arrows to walk, Shift to run, Space to jump. Drag to look around, or Q and E. F to talk, look or sit, T to look at your watch. In a talk, pick with the number keys or a click.'}
second($('mb'),()=>{if(w.talk)leave();menu()});
// sound is on unless somebody switched it off here: only that is kept. It begins with the first touch or key, and stops while the page is out of sight
let snd=sv.snd!==0;const sound=()=>{SOUND.set(snd);$('snd').textContent=snd?'Sound is on':'Sound is off';$('snd').setAttribute('aria-pressed',String(snd))};sound();$('snd').addEventListener('click',()=>{snd=!snd;sound();keep()});
for(const t of['pointerdown','pointerup','touchend','keydown','click'])addEventListener(t,()=>SOUND.wake(),true);document.addEventListener('visibilitychange',()=>document.hidden?SOUND.rest():SOUND.wake());
const jump=(x,z,yaw,y=WORLD.F0)=>{Object.assign(w.p,{x,y,z,vx:0,vy:0,vz:0,sit:null,on:true,car:null,vis:y,f:yaw});if(w.p.ride){const m=w.on||w.moped;w.p.ride=false;w.on=null;m.up=false;S.mopParts(m)}S.letGo(w,WORLD.STANDIT&&WORLD.STANDIT(w));V.cs.yaw=yaw;V.cs.man=0;V.snap();menu(false);here()};$('home').addEventListener('click',()=>jump(-6.6,-6.05,.2));$('topalms').addEventListener('click',()=>jump(22,-3.4,-1.57));$('tohill').addEventListener('click',()=>jump(-60.5,-552,1.57,S.floorAt(-60.5,-552,40).y));
/* a secret: hold The fair down for ten seconds and the fair comes or goes, whatever day it is. If its hours are over, it's afternoon again. Held once more it's as before. After midnight, or when the page is opened again, it keeps to its own days */
{const b=$('tofair'),M=WORLD.MK,KEY='city-corner-fair';b.style.touchAction='none';let t=0,did=0;try{localStorage.removeItem(KEY)}catch(e){}
const flip=()=>{if(!M)return;did=1;const on=M.forced(w)?M.force>0:M.fairDay(w),to=!on;M.force=M.fairDay(w)===to?0:to?1:-1;M.forceD=w.day|0;const h=w.hour%24;if(to&&(h<13.5||h>21.5)){w.hour=15;w.hold=null;mark()}b.textContent=to?'The fair is in town':'The fair is out of town';setTimeout(()=>{b.textContent='The fair'},2200)};
b.addEventListener('pointerdown',()=>{did=0;clearTimeout(t);t=setTimeout(flip,10000)});for(const n of['pointerup','pointerleave','pointercancel'])b.addEventListener(n,()=>clearTimeout(t));b.addEventListener('contextmenu',e=>e.preventDefault());
b.addEventListener('click',()=>{if(did){did=0;return}jump(1297,-999,-2.1,S.floorAt(1297,-999,40).y)})}
$('toriver').addEventListener('click',()=>jump(72.6,-6.05,-.35));$('tofalls').addEventListener('click',()=>jump(86+WORLD.HX,-131+WORLD.HZ,-2.1,WORLD.BEEY));$('totown').addEventListener('click',()=>jump(112.2+WORLD.HX,-148.6+WORLD.HZ,-1.25,WORLD.TOWNY));
$('reset').addEventListener('click',()=>{jump(-6.6,-6.05,.2);S.mopStart(w);keep();here()});
/* ---- the map: over everything, and the city isn't drawn while it covers it ---- */
const map=v=>{if(v){menu(false);drop();$('mapv').hidden=false;if(!MAP.show(w,$('mapc'))){$('mapv').hidden=true;return}$('mapmop').hidden=w.p.ride}else{MAP.hide();$('mapv').hidden=true}body.classList.toggle('mapped',MAP.open)};
$('map').addEventListener('click',()=>map(true));second($('mapx'),()=>map(false));$('mapme').addEventListener('click',()=>MAP.to(w.p));$('mapmop').addEventListener('click',()=>MAP.to(w.moped));$('mapbik').addEventListener('click',()=>MAP.to(w.bike));
for(const[n,x,z,f]of WORLD.GO||[]){const b=document.createElement('button');b.textContent=n;b.addEventListener('click',()=>jump(x,z,f));$('go').append(b)}
$('fresh').addEventListener('click',()=>{w.said={};w.seenCat=w.seenBridge=w.seenRiver=w.seenTown=false;w.been={};w.people.forEach(a=>a.met=false);w.metIn=new Set();keep();menu(false);say('Nobody knows you yet.')});

/* ---- how far you can see: twenty one notches, 7 is what it always was, 1 is half as far, 13 twice, 21 five times. Past 13 only the horizon goes on, what's close by stays as it is at 13. As long as nobody has set it, it starts at 21 and comes down only when the frames come late. Once it's set by hand the page saves on nothing by itself any more, so one setting can be held against another ---- */
const fr=$('far'),auto=()=>step_>6?.58:step_>4?.68:step_>2?.82:1,far0=()=>step_>6?5:step_>4?9:step_>2?15:21,sight=()=>{V.detail=mine?1:auto();const n=mine||far0();V.far=2**((n-7)/6);fr.value=n;fr.setAttribute('aria-valuetext',n+' of 21');$('farn').textContent=n+' of 21';$('fara').setAttribute('aria-pressed',String(!mine));C0.n=C0.t=C1.n=C1.t=C1.s=0};
// frames a second as they really came: C0 standing, C1 on the move, the last few seconds of each at this setting
const C0={n:0,t:0},C1={n:0,t:0,s:0},count=ms=>{if(!(ms>0&&ms<1000))return;const go=!w.talk&&(w.p.ride?Math.abs((w.on||w.moped).v):w.p.sp)>.6,q=go?C1:C0,k=Math.exp(-ms/(go?4000:1500));q.n=q.n*k+1;q.t=q.t*k+ms;if(go)C1.s+=ms},rate=q=>Math.round(1000*q.n/q.t);
let seeT=0,fpsT=0;const tell=()=>{$('fps').textContent=(C0.t>600?rate(C0)+' frames a second standing here. ':'Counting frames. ')+(C1.s>2000?rate(C1)+' on your last walk with this setting.':'Close the Menu, walk a little and open it again for the number on the move.')};
// while a finger is on it the rest of the Menu steps aside, so the city can be seen changing
fr.addEventListener('input',()=>{mine=+fr.value;farKept.set(mine);sight();keep();tell();$('menu').classList.add('see');clearTimeout(seeT);seeT=setTimeout(()=>$('menu').classList.remove('see'),1600)});$('fara').addEventListener('click',()=>{mine=0;farKept.set(0);sight();keep();tell()});

/* ---- what neighbours say to each other, over their heads ---- */
const v3=new THREE.Vector3(),bubs=[$('b0'),$('b1')],bs=['',''];
function bubble(){const c=w.chat,p=w.p;let k=-1;if(c&&!w.talk){const id=c.lines[c.i][0],a=w.people.find(q=>q.id===id)||(w.passers||[]).find(q=>q.id===id);if(!a){w.chat=null;for(const b of bubs)b.style.opacity=0;return}const d=Math.hypot(a.x-p.x,a.z-p.z,(a.y-p.y)*2),ra=S.placeOf(a).id,rp=WORLD.place(p.x,p.y,p.z).id;if(c.lines[0][1][0]==='('?d<24:d<9.5&&ra===rp){v3.set(a.x,a.y+(a.sit>.5?1.45:1.95)*(a.q.look.h||1),a.z).project(V.cam);if(v3.z<1&&Math.abs(v3.x)<1.05){k=c.i%2;const b=bubs[k],t=c.lines[c.i][1];if(bs[k]!==t){b.textContent=t;bs[k]=t}const W=innerWidth,H=innerHeight,x=clamp((v3.x*.5+.5)*W,112,W-112),y=clamp((.5-v3.y*.5)*H,120,H-60);b.style.transform=`translate(${x}px,${y}px) translate(-50%,-100%)`;b.style.opacity=1}}}
 for(let i=0;i<2;i++)if(i!==k)bubs[i].style.opacity=0}

/* ---- the loop ---- */
let last=0,atT=3,cnt=0,slow=0,shown='',step_=0,shEvery=2;
const res=v=>()=>{q=Math.max(.75,Math.min(q,v));size()},STEPS=[()=>{R.shadowMap.autoUpdate=false},res(1.35),()=>{shEvery=3},res(1.05),()=>{},res(.85),()=>{shEvery=9}];while(step_<Math.min(STEPS.length,(sv.step||0)-(mine?0:1)))STEPS[step_++]();sight();/* what the third, fifth and seventh do to V.detail is in auto() */
function frame(t){requestAnimationFrame(frame);let dt=(t-last)/1000||0;last=t;if(document.hidden)return;if(!MAP.open)count(dt*1000);if(!$('menu').hidden&&(fpsT-=dt)<0){fpsT=.5;tell()}dt=Math.min(.08,Math.max(.001,dt));read(dt);const n=Math.ceil(dt*60-.05)||1;for(let i=0;i<n;i++)S.step(w,inp,dt/n);
 if(w.talk){w.talk.t-=dt/* nothing they say goes away by itself: the last line waits for Goodbye too */}
 for(const e of w.ev){SOUND.event(e,w);if(e.k==='edge')continue}w.ev.length=0;
 for(const f of FAR)if(!w.been[f[1]]&&Math.hypot(f[2]-w.p.x,f[3]-w.p.z)<62){w.been[f[1]]=1;keep()}
 if(Math.hypot(w.cat.x-w.p.x,w.cat.z-w.p.z)<5&&Math.abs(w.cat.y-w.p.y)<2)w.seenCat=true;const at=WORLD.place(w.p.x,w.p.y,w.p.z).id;if(at==='bridge')w.seenBridge=true;if(at==='river'||at==='riverbridge'||at==='jettyplace')w.seenRiver=true;if(WORLD.TOWNP.includes(at))w.seenTown=true;
 if((atT-=dt)<0){atT=3;here()}
 if(MAP.open){MAP.tick();SOUND.tick(w,dt);return}
 V.update(w,dt);WATCH.tick(dt);R.render(V.scene,V.cam);PHONE.after();SOUND.tick(w,dt);bubble();
 if(noteT>0&&(noteT-=dt)<=0)$('note').classList.remove('on');if(moved>9)$('help').classList.add('off');
 if(cnt%5===0){const f=S.focus(w),l=f?label(f):'';if(l!==shown){shown=l;const a=$('act');a.hidden=!l;a.replaceChildren(el('kbd',{textContent:'F'}),l)}}
 // when frames come late for a while, take one small step down: shadows less often, then a coarser picture, then details less far. Kept for next time on this device
 cnt++;if(cnt>50){slow=Math.max(0,slow+(dt>.026?1:-.6));if(slow>45&&step_<STEPS.length&&!mine){STEPS[step_++]();sight();slow=0;cnt=20;keep()}}if(!R.shadowMap.autoUpdate)R.shadowMap.needsUpdate=cnt%shEvery===0;
 if(cnt===3)$('load').classList.add('off')}
const hot=window.claude&&window.claude.hot,put=d=>{if(d&&d.p){if(!placed)Object.assign(w.p,d.p,{vis:d.p.y});w.hour=d.hour;w.hold=d.hold??null;V.cs.yaw=d.yaw;V.snap();mark()}else V.cs.yaw=placed&&Number.isFinite(at.yaw)?at.yaw:.2};
for(const[t,f]of[['pagehide',()=>true],['visibilitychange',()=>document.hidden]])(t==='pagehide'?window:document).addEventListener(t,()=>{if(f()){here();keep()}});
if(hot&&hot.snapshot)hot.snapshot(()=>(here(),{p:{x:w.p.sit?w.p.sit.bx:w.p.x,y:w.p.y,z:w.p.sit?w.p.sit.bz:w.p.z,f:w.p.f},hour:w.hour,hold:w.hold,yaw:V.cs.yaw}));
if(hot&&hot.ready)hot.ready(put);else put(hot&&hot.data);V.cs.yaw=V.cs.yaw||.2;V.snap();
PHONE.page({get w(){return w},V,R,canvas:$('c'),say,menu});WATCH.page({get w(){return w},V,v3:new THREE.Vector3(),map,menu,second});window.GAME={get w(){return w},V,R,talk,leave,act,menu,frame,inp,K};requestAnimationFrame(frame)}
if(!window.THREE){$('lt').textContent='Part of the page did not load. Reload it to try again.'}else setTimeout(go,30)})();
