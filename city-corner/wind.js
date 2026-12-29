// A wind that comes over the roofs now and then and goes again, by its own clock. Gil has been waiting for it on the roof of The Palms. When it comes he goes up, and there's a kite over the street. He may let you hold the string.
// WORLD.wind(w): how much there is, 0 to 1. WORLD.KITE: the look of a kite and its string, for anybody's kite. w.gk: Gil's, while it's up: {s:'go'|'up'|'down', k: how far out, you: you have the string}
(function(root){
'use strict';
const W=root.WORLD,hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,wrap=a=>{a%=Math.PI*2;return a>Math.PI?a-Math.PI*2:a<-Math.PI?a+Math.PI*2:a},rnd=Math.random,soft=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
W.LIVE=W.LIVE||[];W.NOISE=W.NOISE||[];W.STEPS=W.STEPS||[];W.FOCUS=W.FOCUS||[];W.LOOKS=W.LOOKS||[];W.POSE=W.POSE||{};
/* ---------- when ---------- in ten hours of the city there's a wind about one time in four, for three to five of them. Settled by the date */
const h01=n=>{const s=Math.sin(n*91.7+4.3)*43758.5453;return s-Math.floor(s)},SEED=Math.floor(Date.now()/864e5)*5,LEN=10;
const gust=(k,seed=SEED)=>{const q=k+seed*3.77;if(h01(q)>.27)return null;const a=k*LEN+h01(q+.41)*5;return{a,b:a+3.2+h01(q+.73)*1.9,k:.75+.25*h01(q+.9)}};
const blows=(T,seed)=>{let v=0;for(const k of[Math.floor(T/LEN)-1,Math.floor(T/LEN)]){const g=gust(k,seed);if(g&&T>g.a&&T<g.b)v=Math.max(v,g.k*soft((T-g.a)/.35)*soft((g.b-T)/.45))}return v};
W.wind=w=>w.air?w.air.v:0;
W.STEPS.push((w,dt)=>{const a=w.air||(w.air={v:0});a.T=a.T===undefined?(w.day|0)*24+w.hour:a.T+dt/42;const v=a.hold!==undefined?a.hold:blows(a.T,a.seed);a.v+=clamp(v-a.v,-dt*.12,dt*.12)});

/* ---------- Gil ---------- */
const TOP=14.15,EDGE=[22.95,-8.75],SPOT='gil:kite',heard=[];
W.POSE.string=(t,a)=>{const k=Math.sin(t*1.3)*.1+Math.sin(t*3.1)*.04;return{lean:.05,ar:[.95+k*.6,1.35+k],el:[.95,.5-k]}};
let up=false;const look={x:24.75,z:-7.75,y:TOP,r:1.1,t:['A kite, paper on thin split bamboo, propped by the wall. It\'s been folded so often that it\'s gone soft as a shirt along the middle. The string is new.','There\'s a date on the spine, in pencil, and "Sandy Beach". There\'s no other date.'],off:()=>up};W.LOOKS.push(look);
const SAY={come:['Huh.','You feel that? ... No, wait.','That\'s not a bus.'],out:['Here. Hold this. Two hands. It\'s stronger than it looks.','You take it a minute. I want to see it from the chair.','Hold it. Don\'t pull, just hold. It knows what to do.'],back:['Okay. Okay, I got it.','There. Good hands.','I\'ll take her back.'],gone:['There. It\'s going. Let her come down by herself.','That\'s all of it, then.'],end:['Nine years. Give or take a couple of afternoons.','Well. The chair\'s still warm.','It\'ll be back. It\'s wind.'],
 hi:['Sh. It\'s up. Look.','Eh, hello. I can\'t shake hands, I\'ve got my hands full. Look at that.','You came up on the right day.'],now:['Holding on. That\'s the whole job.','Twenty-nine years I listened for one sound. This doesn\'t make any.','It pulls. You forget how it pulls.'],bye:['Go easy on the door. No, leave it. Let it blow through.','Okay. If you see it from the street, that\'s me.'],sit:['Watching. You\'re doing fine.','From here you can\'t even see the string.','My wife made the tail. That\'s her curtains.']};
const n={},one=k=>{n[k]=((n[k]??(rnd()*3|0))+1)%SAY[k].length;return SAY[k][n[k]]},aloud=(w,k)=>{if(w.talk||w.chat&&!w.chat.who.includes('gil'))return;const t=one(k);w.chat={who:['gil'],lines:[['gil',t]],i:0,t:2.2+t.length*.06}};
let told=0;const tell=()=>{told=1;const s0=root.WORDS.say;root.WORDS.say=(w,S,a,kind,who)=>{if(a.id==='gil'&&w.gk&&(kind==='hi'||kind==='now'||kind==='bye'))return one(kind==='now'&&w.gk.you?'sit':kind);const t=s0(w,S,a,kind,who);return a.id==='gil'&&W.wind(w)>.3&&/no wind/i.test(t)?'You feel that? Give me a minute.':t}};
const move=(a,x,z,v,dt)=>{const S=W.SPOTS[SPOT],X=x-a.x,Z=z-a.z,d=hyp(X,Z);if(d<.06){a.sp=0;return true}const s=Math.min(d,v*dt);a.sp=v;a.gait+=s;a.x+=X/d*s;a.z+=Z/d*s;a.y+=clamp(TOP-a.y,-dt*1.5,dt*1.5);S[1]=a.x;S[2]=a.z;S[3]=Math.atan2(Z,X)*180/Math.PI;return false};
const take=(w,a)=>{W.SPOTS[SPOT]=['prf2',a.x,a.z,90,'stand'];a.spot=SPOT;a.goal=SPOT;a.path=[];a.wait=9;a.hold=null};
function gil(w,dt){const a=w.people.find(q=>q.id==='gil');if(!a)return;const p=w.p,v=W.wind(w),wet=w.sky&&w.sky.r>.05,h=w.hour%24;let g=w.gk;
 if(!g){// it's come: up he goes, from wherever in the house he is
  if(v>.45&&!wet&&h>6.8&&h<22.6&&!a.talk&&!(w.chat&&w.chat.who.includes('gil'))&&!(w.stray&&w.stray.Q.some(q=>q.a===a))){
   if(a.spot==='gilroof'&&a.sit>.9){w.gk={s:'go',k:0,t:0,you:false};take(w,a);aloud(w,'come')}
   else if(a.spot&&a.goal!=='gilroof'&&!(w.t-(w.gkAsk??-99)<20)){w.gkAsk=w.t;const L=a.q.day[a.part]||[],i=L.findIndex(q=>q[0]==='gilroof');if(root.SIM.send){a.dwell=60;a.hold=null;root.SIM.send(a,'gilroof')}else if(i>=0){a.round=i-1;a.wait=0}}}
  return}
 g.t+=dt;if(g.you){const far=hyp(p.x-22.5,p.z+10)>6.6||Math.abs(p.y-TOP)>1.4||p.sit||p.ride||w.talk;if(far){g.you=false;g.t1=w.t;if(a.spot==='gilroof'){a.sit=Math.min(a.sit,1);take(w,a)}}}
 if(a.spot!==SPOT&&!(g.you&&a.spot==='gilroof')){// something else took him away
  w.gk=null;up=false;return}
 a.wait=9;if(a.talk&&g.s!=='go'){a.sp=0}
 else if(a.spot===SPOT){const at=g.you&&g.s==='up'?false:move(a,EDGE[0],EDGE[1],.9,dt);if(at){W.SPOTS[SPOT][3]=70;W.SPOTS[SPOT][4]=g.k>.02?'string':'stand';if(g.s==='go'&&g.t>1.5){g.s='up';up=true;heard.push('up')}}
  if(g.you&&W.SPOTS[SPOT])W.SPOTS[SPOT][4]='stand';if(g.you&&g.s==='up'&&w.t-g.t1>1.2){// and back to the chair, to look
   const S=W.SPOTS.gilroof;if(move(a,S[1],S[2],.9,dt)){a.spot='gilroof';a.goal='gilroof'}}}
 if(g.s==='up'){g.k=Math.min(1,g.k+dt/9*(.5+v));if(v<.25||wet||h>23||h<5){g.s='down';aloud(w,'gone');}}
 else if(g.s==='down'){g.k=Math.max(0,g.k-dt/10);if(g.k<=.45&&g.you){g.you=false;g.t1=w.t;if(a.spot==='gilroof')take(w,a)}if(g.k<=0){up=false;w.gk=null;aloud(w,'end');if(a.spot===SPOT){a.spot=null;a.goal='gilroof';a.path=[{x:W.SPOTS.gilroof[1],y:TOP,z:W.SPOTS.gilroof[2],k:'prf2'}];a.at='prf2';a.dwell=25;a.wait=0}else a.wait=20}}}
W.STEPS.push((w,dt)=>{if(!told&&root.WORDS)tell();gil(w,dt)});
W.FOCUS.push((w,try_)=>{const g=w.gk,p=w.p;if(!g||p.sit||p.ride||w.talk||Math.abs(p.y-TOP)>1)return;const a=w.people.find(q=>q.id==='gil');if(!a)return;
 if(g.you){if(w.t-g.t1>5)try_('small',{label:'Give him the string',go:w=>{g.you=false;g.t1=w.t;g.t2=w.t;if(a.spot==='gilroof')take(w,a);aloud(w,'back')}},p.x+Math.cos(p.f)*.4,p.y,p.z+Math.sin(p.f)*.4,1.4,hyp(a.x-p.x,a.z-p.z)<2.4?-1.8:.6);return}
 if(g.s==='up'&&g.k>.55&&!a.talk&&w.t-(g.t2??-99)>25&&hyp(a.x-p.x,a.z-p.z)<2.3)try_('small',{label:'Hold the string for him',go:w=>{g.you=true;g.t1=w.t;w.gkT=w.t;aloud(w,'out')}},a.x,a.y,a.z,2.4,-1.7)});

/* ---------- the look of it ---------- */
W.KITE={// c: top, bottom, tail, tail. Yours to turn and place; its middle is where the string is tied
 make(K,m,c=[0x2f8a86,0xf1ece0,0xd9603f,0xf0c04a]){const n=K.node(null),s=K.part(m,G=>{const t=K.tb;t(G,-.8,.5,.016,.04,.016,.6,c[0]);t(G,.5,1.08,.016,.6,.016,.04,c[1]);t(G,-.8,1.08,.028,.016,.028,.016,0xb98a56);t(G,.49,.52,.028,.6,.028,.6,0xb98a56)});n.add(s);n.tail=[];for(let i=0;i<6;i++){const q=K.part(m,G=>{K.tb(G,-.05,.05,.014,.13,.014,.13,c[2+i%2]);K.tb(G,-.02,.02,.02,.03,.02,.03,0xf6f0e2)});n.add(q);n.tail.push(q)}return n},
 fly(n,t,v=1){n.tail.forEach((q,i)=>{const k=i+1;q.position.set(-.05-k*.03,-.8-k*.36,Math.sin(t*3.1-k*.8)*.075*k*v);q.rotation.set(Math.sin(t*3.1-k*.8+.6)*.5,Math.sin(t*2.3+k)*.5,0)})},
 string(K,N=14){const{THREE}=K,l=new THREE.Line(new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(new Float32Array(N*3),3)),new THREE.LineBasicMaterial({color:0xf6f0e2,transparent:true,opacity:.6}));l.frustumCulled=false;l.N=N;K.scene.add(l);return l},
 // from the hand to the kite, with the belly the wind leaves in it
 tie(l,x,y,z,X,Y,Z,sag=1){const A=l.geometry.attributes.position;for(let i=0;i<l.N;i++){const k=i/(l.N-1);A.setXYZ(i,lerp(x,X,k),lerp(y,Y,k)-Math.sin(k*Math.PI)*sag,lerp(z,Z,k))}A.needsUpdate=true}};
W.LIVE.push(K=>{const m=K.mat(true),V=new K.THREE.Vector3();let kite=null,line=null,x=0,y=0,z=0,hand=null;
 const arm=W.ARM;W.ARM=(w,ar,el,B,t,...more)=>{const v=arm&&arm(w,ar,el,B,t,...more),g=w.gk;hand=B.ar[1];if(g&&g.you){const u=clamp((w.t-g.t1)/.5,0,1),k=Math.sin(t*1.3)*.1+Math.sin(t*3.1)*.05;ar[1]=lerp(ar[1],1.45+k,u);el[1]=lerp(el[1],.45-k,u);if(!w.cup){ar[0]=lerp(ar[0],1.0+k*.6,u);el[0]=lerp(el[0],.9,u)}}return v};
 const eye=W.EYE;W.EYE=(cam,cs,me,w,dt)=>{if(eye)eye(cam,cs,me,w,dt);const g=w.gk,s=w.t-(w.gkT??-9);if(g&&g.you&&s<3&&!(cs.man>0)){const p=w.p;cs.yaw+=wrap(Math.atan2(z-p.z,x-p.x)-cs.yaw)*(1-Math.exp(-dt*2));cs.pitch+=(-.27-cs.pitch)*(1-Math.exp(-dt*2))}};
 return(w,t,dt)=>{const c=K.cam.position,g=w.gk,d=hyp(c.x-23,c.z+8);if(d>190||K.sealed&&K.sealed()){if(kite)kite.visible=line.visible=false;return}if(!kite){kite=W.KITE.make(K,m);kite.scale.setScalar(1.25);K.scene.add(kite);line=W.KITE.string(K)}
  const fly=g&&g.s!=='go';line.visible=!!fly;kite.visible=!!fly||d<40;if(!fly){kite.position.set(24.95,TOP+1.02,-7.55);kite.rotation.set(0,1.57,0);kite.rotation.z=.2;kite.tail.forEach((q,i)=>{q.position.set(-.1+(i%2)*.09,-.79+.012*i,-.2+i*.1);q.rotation.set(1.4,i,0)});K.litBy(m,24.9,TOP,-8);x=24.9;y=TOP+1;z=-7.6;return}
  const a=w.people.find(q=>q.id==='gil'),p=w.p;let hx,hy,hz;if(g.you&&hand){hand.children.length;V.set(0,-.27,0);const e=hand.children.find(q=>q.type==='Group')||hand;e.updateWorldMatrix(true,false);e.localToWorld(V);hx=V.x;hy=V.y;hz=V.z}else if(a){hx=a.x+Math.cos(a.f)*.42;hz=a.z+Math.sin(a.f)*.42;hy=a.y+1.42}else return;
  const k=soft(g.k),v=.6+.4*W.wind(w),q=g.you?1.35:1,X=hx+(4.2+Math.sin(t*.29)*3.2*q)*k-(g.you?p.vx*1.6:0),Y=hy+.3+(9.5+Math.sin(t*.41)*1.5*q+Math.sin(t*1.7)*.25)*k*v,Z=hz+.7+(12.5+Math.sin(t*.23)*2*q)*k-(g.you?p.vz*1.6:0),r=1-Math.exp(-dt*(2.2));if(hyp(X-x,Y-y,Z-z)>30){x=X;y=Y;z=Z}x+=(X-x)*r;y+=(Y-y)*r;z+=(Z-z)*r;kite.position.set(x,y,z);const to=Math.atan2(hz-z,hx-x);kite.rotation.set(0,-to,0);kite.rotateZ(-.5+Math.sin(t*.9)*.06);kite.rotateX(Math.sin(t*.7)*.22+Math.sin(t*2.3)*.07);W.KITE.fly(kite,t,v);W.KITE.tie(line,hx,hy,hz,x,y-.0,z,1.1*k+.05);K.litBy(m,x,y,z)}});
/* ---------- the sound of it ---------- */
let nx=0,fl=0;W.NOISE.push((w,dt,n,room,K)=>{const v=W.wind(w),p=w.p;while(heard.length){heard.pop();const g=K.amp(.5,K.out);for(let i=0;i<5;i++)K.puff(g,n+i*.11,.06,.12,1500+i*200,'bandpass',.8)}if(room||v<.05)return;const up=clamp((p.y-3)/9,.22,1);if((nx-=dt)<0){nx=.55+rnd()*.7;const g=K.amp(.17*v*up,K.out);K.puff(g,n,1.5+rnd(),.5,380+rnd()*420,'bandpass',.6)}
 const g=w.gk;if(g&&g.k>.3&&p.y>10&&hyp(p.x-22,p.z+9)<14&&(fl-=dt)<0){fl=.09+rnd()*.22;const q=K.amp(.05*v,K.out);K.puff(q,n,.03,.6,1300+rnd()*900,'bandpass',1.2)}});
root.WIND={gust,blows,SEED,SAY,take};
})(typeof window!=='undefined'?window:globalThis);
