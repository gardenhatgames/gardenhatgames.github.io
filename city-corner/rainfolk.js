// What people do about the rain: some open an umbrella, some hurry, some stand under something till it's over, some don't care. And what it sounds like on whatever is over your head.
(function(root){
'use strict';
const W=root.WORLD,{F0}=W,hyp=Math.hypot,TAU=Math.PI*2,clamp=(v,a,b)=>v<a?a:v>b?b:v,wrap=a=>{a%=TAU;return a>Math.PI?a-TAU:a<-Math.PI?a+TAU:a},rnd=Math.random;
const hash=s=>{let h=7;s=String(s);for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619)>>>0;h^=h>>>13;h=Math.imul(h,1540483477)>>>0;return((h^h>>>15)>>>0)/4294967296};
const UMB=[0x2b2f38,0x7a2f3a,0x35506b,0xd9a83a,0x3f6b5a,0x2b2f38,0xc9503f];

/* ---------- what's overhead ---------- from the page's own boxes, looked up once the first clouds come, a little at a time */
const CELL=4,cells=new Map(),key=(x,z)=>Math.floor(x/CELL)*4096+Math.floor(z/CELL);let work=null,done=false;const SH=[];
function*look(){let n=0;const L=[];for(const b of W.BOX){if(++n%600===0)yield;if(b.in||b.hide||b.far||b.water||b.land)continue;const X=b.x1-b.x0,Z=b.z1-b.z0;if(X*Z<.18||Math.min(X,Z)<.3||b.y0<-3||X>160)continue;
  if(b.y0>F0+1.7||b.y0>5)for(let i=Math.floor(b.x0/CELL);i<=Math.floor(b.x1/CELL);i++)for(let j=Math.floor(b.z0/CELL);j<=Math.floor(b.z1/CELL);j++){const k=i*4096+j;(cells.get(k)||cells.set(k,[]).get(k)).push(b)}
  if(b.leaf||b.y1-b.y0>1.2||b.y0<F0+2||b.y0>F0+4.4)continue;L.push(b)}
 // low roofs over ground you can stand on, put together where they touch: awnings, canopies
 const C=[];n=0;for(const b of L){if(++n%12===0)yield;const x=(b.x0+b.x1)/2,z=(b.z0+b.z1)/2,f=root.SIM.floorAt(x,z,b.y0-.4,.1).y,h=b.y0-f;if(f<-1||h<2||h>4.4||W.room(x,f+.2,z))continue;let c=null;for(const q of C)if(Math.abs(q.y-f)<.4&&b.x0<q.x1+.15&&b.x1>q.x0-.15&&b.z0<q.z1+.15&&b.z1>q.z0-.15){c=q;break}if(!c)C.push(c={x0:b.x0,x1:b.x1,z0:b.z0,z1:b.z1,y:f,h});c.x0=Math.min(c.x0,b.x0);c.x1=Math.max(c.x1,b.x1);c.z0=Math.min(c.z0,b.z0);c.z1=Math.max(c.z1,b.z1)}
 for(const c of C){yield;const X=c.x1-c.x0,Z=c.z1-c.z0;if(Math.min(X,Z)<.6||Math.max(X,Z)<1.2)continue;const ax=X>Z,l=ax?X:Z,m=Math.min(6,Math.max(1,Math.floor(l/.85)));const low=[];for(const[a,b]of ax?[[0,-1],[0,1]]:[[-1,0],[1,0]]){const g=root.SIM.floorAt((c.x0+c.x1)/2+a*(X/2+.5),(c.z0+c.z1)/2+b*(Z/2+.5),c.y+.3,.1).y;if(g>-1)low.push(g)}const base=Math.min(c.y,...low),wide=ax?Z:X;
  for(let i=0;i<m;i++){const u=(i+.5)/m;for(const v of wide>1.5?[.5,.5-.42/wide*1.6,.5+.42/wide*1.6,.3/wide,1-.3/wide]:[.5,.3/wide,1-.3/wide]){const x=ax?c.x0+X*u:c.x0+X*v,z=ax?c.z0+Z*v:c.z0+Z*u,g=root.SIM.floorAt(x,z,base+.3,.1).y;if(Math.abs(g-base)>.08||g>F0-.12&&g<F0-.06&&g<.02||!over(x,g,z)||W.DOORS.some(d=>Math.abs(d.y-g)<.6&&(d.ax==='x'?x>d.a-.15&&x<d.b+.15&&Math.abs(z-d.t)<1.4:z>d.a-.15&&z<d.b+.15&&Math.abs(x-d.t)<1.4))||W.room(x,g+.2,z)||W.wet(x,z)!==null&&g<W.wet(x,z))continue;
   // room to stand (nothing in the way, not on top of a crate), and which way is out
   if(root.SIM.near(x,z).some(b=>b.y1>g+.12&&b.y0<g+1.6&&x>b.x0-.2&&x<b.x1+.2&&z>b.z0-.2&&z<b.z1+.2))continue;let ok=g>F0-.06||g<-.6,best=0,f=0;for(let k=0;k<8;k++){const a=k*Math.PI/4,s=root.SIM.sight(x,g+.5,z,Math.cos(a),0,Math.sin(a),14,.05);if(s<.24)ok=false;if((ax?k%4===2:k%4===0)&&s>best){best=s;f=a}}if(ok&&best>3){SH.push({x,z,y:g,f,who:null});break}}}}
 done=true}
const over=(x,y,z)=>{let t=null,h=1e9;for(const b of cells.get(key(x,z))||[])if(x>b.x0-.01&&x<b.x1+.01&&z>b.z0-.01&&z<b.z1+.01&&b.y0>y+1.6&&b.y0<h){h=b.y0;t=b}for(const q of AWN)if(Math.abs(q.y-y-3)<1.8){const X=x-q.x,Z=z-q.z,a=X*q.ux+Z*q.uz,o=X*q.nx+Z*q.nz;if(a>q.a0&&a<q.a1&&o>0&&o<q.d)return'canvas'}
 if(!t)return null;if(t.leaf)return'leaf';if(!t.soft&&!t.metal||t.y1-t.y0>.6||h-y>5)return'stone';return t.metal?'metal':'canvas'};
/* the awnings of the city's own houses tell where they are as they're drawn */
const AWN=[],AK=new Set();W.AWN=(F,a0,a1,y,d)=>{const k=Math.round(F.x+F.ux*a0)+','+Math.round(F.z+F.uz*a0);if(AK.has(k))return;AK.add(k);if(AWN.length>400){const o=AWN.shift();AK.delete(o.k)}AWN.push({k,x:F.x,z:F.z,ux:F.ux,uz:F.uz,nx:F.nx,nz:F.nz,a0,a1,y,d})};

/* ---------- people who have a name for being somewhere ---------- */
const out=a=>!W.room(a.x,a.y,a.z),wild=a=>a.own&&!a.out;
const SAY={wait:['It said nothing about this on the radio.','Two minutes. It\'s always two minutes.','I could run. I\'m not going to run.','You can come in further. There\'s room.','It\'s only water. That\'s what my mother said, from indoors.','Listen to that.','I\'ve got a perfectly good umbrella. It\'s at home.','It\'s stopping. No.','I had washing out.','I like it, if I\'m honest. I like it from here.',
  'I\'m late. Well, I was late already.','That gutter\'s going to go.','Somebody\'s left a window open up there. Look.','Every time I get my shoes done.','I said I\'d be five minutes. They\'ll work it out.','You smell that? That\'s the street.','I only came out for milk.','My knee knew. It knew at breakfast.','I\'m not waiting for it to stop. I\'m just standing here.','There was a man here before you. He made a run for it.','It comes in sideways, if you stand there.','The buses\'ll all come at once now.'],
 on:['Getting out of this.','Home, and fast.','I can\'t stop, it\'s gone down my neck.','Somewhere with a roof.','It\'s these shoes. They drink it.','Not now, love. Look at me.','I\'ve got papers in here.','Around the corner, that\'s all. Around the corner.','My hair took an hour.','You\'re getting wet. So am I. Bye.','I left the window open. Over the bed.'],
 umb:['It\'s borrowed. It\'s been borrowed for four years.','Out in it. Somebody has to be.','I open it, it stops. Watch. It usually stops.','One of the ribs has gone. It\'s fine if the wind stays there.','I don\'t mind it. You get the sidewalk to yourself.','It was my father\'s. It\'s too big for me.','I\'d share it, but I\'m going the other way.','Mind your eyes. I\'m not tall enough for this.','I carry it every day. Today I get to be right.','Same errands. Just wetter.'],
 sit:['It\'s rain. I was here first.','I\'m wet now. There\'s no point in moving.','It doesn\'t bother me.','I\'ll finish this, and then I\'ll go in.','You get used to it. After a bit it\'s just weather.'],bye:['Keep dry.','Mind the puddles.','See you when it\'s over.','Go on, before it gets heavier.','Watch that corner, it floods.']};
// lines that take a dry day for granted aren't said while it rains, or just after
const DRY=/\bin the sun\b|sun's (on|got|in)|sun gets|the sun on|sun on my|so much sun|sunny side|had the sun|catches the sun|aimed today|(nice|lovely|beautiful) (day|evening|morning)|lovely and dry|still dry|it's dry (on|back|there)|dry day|hasn't rained|never rains|says rain|going to rain|like rain to you|\bshade\b|very bright|hot (as a boot|wind)|cloud that looked|two dry sets|best drying|nearly dry|sheets on a|take an umbrella|Is it raining|that's the sun|is that rain or|out of the sun|when it rains, it's even|would the sun be|sun behind you|before the sun goes|dry bits till/i;
const wetNow=w=>w.sky&&(w.sky.r>.08||w.sky.wet>.6);
let told=0;const tell=()=>{told=1;const s0=root.WORDS.say,n={},pick=(k)=>{n[k]=((n[k]??Math.floor(rnd()*9))+1)%SAY[k].length;return SAY[k][n[k]]};root.WORDS.say=(w,S,a,kind,who)=>{let t=s0(w,S,a,kind,who);if(!wetNow(w))return t;const o=out(a);if(o&&w.sky.r>.08&&kind==='now'){const own=rnd();if((a.rain&&a.rain.st||a.wr&&a.wr.st)&&own<.8)return pick('wait');if(own>.45)return dry(t);if(a.umb!==undefined&&a.umb||/^umb/.test(a.hold||''))return pick('umb');if(a.rain&&a.rain.run||a.wetrun)return pick('on')}return dry(t);function dry(t){for(let i=0;i<4&&DRY.test(t);i++)t=s0(w,S,a,kind,who);if(DRY.test(t))t=pick(kind==='bye'?'bye':kind==='now'&&o?a.spot&&!a.umb?'sit':'on':'wait');return t}}}

const KEEP=/^(dez|gil|rwcat)$/;let kt=0;
function calm(w,a){const r=a.rain;if(!r)return;if(r.st){const id='rain:'+a.id;if(a.spot===id){a.spot=null;a.goal=r.goal;a.path=r.path;a.dwell=r.dwell}delete W.SPOTS[id];if(r.at)r.at.who=null}if(r.p0)a.q.pace=r.p0;if(/^umb/.test(a.hold||''))a.hold=null;a.rain=null}
const go=(w,a,x,z,v,dt)=>{const X=x-a.x,Z=z-a.z,d=hyp(X,Z);if(d<.08){a.sp=0;return true}const s=Math.min(d,v*dt);a.sp=v;a.gait+=s;a.x+=X/d*s;a.z+=Z/d*s;a.f+=wrap(Math.atan2(Z,X)-a.f)*Math.min(1,dt*8);const S=W.SPOTS[a.spot];S[1]=a.x;S[2]=a.z;S[3]=a.f*180/Math.PI;const g=root.SIM.floorAt(a.x,a.z,a.y+.5,.12);if(g.y>-8)a.y+=clamp(g.y-a.y,-dt*3,dt*3);return false};
function folk(w,dt){const r=w.sky.r,wetT=r>.1;kt-=dt;const all=kt<0;if(all)kt=.5;
 for(const a of w.people){if(a.own||a.q.with)continue;const R=a.rain;
  if(R&&R.st){// on the way under something, or standing there
   const id='rain:'+a.id;if(a.spot!==id){a.rain=null;R.at.who=null;delete W.SPOTS[id];continue}a.wait=9;if(a.talk)continue;
   if(R.st===1){if(go(w,a,R.at.x,R.at.z,2.3,dt)){R.st=2;R.t=2+rnd()*7}}
   else if(R.st===2){a.sp=0;W.SPOTS[id][3]=(R.at.f+Math.sin(w.t*.23+a.i)*.35)*180/Math.PI;if(r<.07&&(R.t-=dt)<0)R.st=3}
   else if(go(w,a,R.x,R.z,a.q.pace,dt)){calm(w,a)}continue}
  if(!all)continue;if(a.talk||KEEP.test(a.id)||w.stray&&w.stray.Q.some(q=>q.a===a))continue;
  if(!wetT){if(R&&r<.05)calm(w,a);continue}
  const o=out(a)&&!(a.x>96&&a.x<108&&a.z>-18.2&&a.z<-8.5&&a.y<3);if(!o){if(R){if(/^umb/.test(a.hold||''))a.hold=null}continue}
  const h=hash(a.id+'r'+(w.day|0));if(!R){if(w.sky.r<.1+hash(a.id)*.35&&w.sky.r<.3)continue;a.rain={h};continue}
  if(over(a.x,a.y,a.z)&&!a.path.length)continue;
  if(a.spot){// sitting or standing about in it: most get up and go on with their day, once
   const s=W.SPOTS[a.spot],named=!a.q.pass;if((!R.up||a.spot==='kite')&&s&&!/^(ho\d|dez)/.test(a.spot)&&(a.spot==='kite'||h<(named?/^(sit|lie|swing)$/.test(s[4])?.6:.15:.7))&&!(w.chat&&w.chat.who.includes(a.id))){R.up=1;a.wait=Math.min(a.wait,1+h*6)}continue}
  if(!a.path.length)continue;
  if(h<.36){if(!a.hold)a.hold='umb'+Math.floor(hash(a.id+'c')*UMB.length);continue}
  if(h<.66&&done&&!a.hold&&!a.cross){let b=null,bd=7.5;for(const q of SH){if(q.who||Math.abs(q.y-a.y)>.5)continue;const d=hyp(q.x-a.x,q.z-a.z);if(d<bd&&hyp(q.x-w.p.x,q.z-w.p.z)>.6){bd=d;b=q}}
   if(b){const D=hyp(b.x-a.x,b.z-a.z)||1;if(root.SIM.sight(a.x,a.y+.4,a.z,(b.x-a.x)/D,0,(b.z-a.z)/D,D,.1)>=D-.05){const id='rain:'+a.id,g=a.path[a.path.length-1];b.who=a;Object.assign(R,{st:1,at:b,x:a.x,z:a.z,path:a.path,goal:a.goal,dwell:a.dwell});W.SPOTS[id]=[a.at,a.x,a.z,a.f*180/Math.PI,'stand'];a.path=[];a.spot=id;a.wait=9;if(R.p0){a.q.pace=R.p0;R.p0=0;R.run=0}continue}}}
  if(h<.86&&!R.p0){R.p0=a.q.pace;a.q.pace=Math.min(2.5,a.q.pace*1.6);R.run=1}}}

/* ---------- whoever only passes ---------- */
function passers(w,dt){const L=w.passers;if(!L)return;const r=w.sky.r,on=r>.1;if(on&&w.crT>2.45&&!w.crw){w.crw=1;w.cr=Math.round(w.cr*(1-.38*r))}else if(w.crT<2.3)w.crw=0;
 for(const q of L){if(q.lead){q.umb=0;continue}if(q.h===undefined)q.h=hash('p'+q.nr);if(!on){if(r<.06){q.umb=0;if(q.wr){if(q.wr.st){if((q.wr.t-=dt)>0){stand(q,dt);continue}q.side=q.wr.side}q.pace=q.wr.p;q.wr=null;q.wetrun=0}}else if(q.wr&&q.wr.st)stand(q,dt);continue}
  if(r<.1+q.h*.2&&!q.wr)continue;if(!q.wr)q.wr={p:q.pace,side:q.side,st:0,t:2+rnd()*6};const h=q.h;
  if(h<.42){q.umb=UMB[q.nr%UMB.length]||1;continue}
  const R=q.wr;if(R.st){stand(q,dt);continue}
  // from the doorway: a look at it first
  if(q.s<1.05&&q.s>.75&&!R.d){R.d=1;R.w=h<.8?3+h*14:0}if(R.w>0){R.w-=dt;q.pace=0;if(R.w<=0)q.pace=R.p;continue}
  if(h<.68&&!q.road&&!q.mate&&q.s>2.2&&q.W.L-q.s>2.2&&!R.no){for(const c of AWN){const X=q.x-c.x,Z=q.z-c.z;if(X>14||X<-14||Z>14||Z<-14)continue;const a=X*c.ux+Z*c.uz,o=X*c.nx+Z*c.nz;if(a<c.a0+.35||a>c.a1-.35||o<0||o>3.4||Math.abs(c.y-3-q.y)>1.2)continue;if(L.filter(b=>b!==q&&b.wr&&b.wr.c===c).length>2||L.some(b=>b!==q&&b.wr&&b.wr.c===c&&hyp(b.x-q.x,b.z-q.z)<1))continue;
    // sideways, from where the way runs to the middle of the dry strip
    const P=q.W.P,A=P[q.i-1],B=P[q.i],l=(B.s-A.s)||1,ux=(B.x-A.x)/l,uz=(B.z-A.z)/l,want=c.d*.42,dn=-uz*c.nx+ux*c.nz;if(Math.abs(dn)<.7)break;const to=q.off+(want-o)/dn;if(Math.abs(to)>3)break;R.st=1;R.c=c;R.to=to;R.g=0;R.f=Math.atan2(c.nz,c.nx);break}if(R.st){q.pace=.02;continue}}
  if(h<.88){q.pace=Math.min(2.5,R.p*1.65);q.wetrun=1}}}
const stand=(q,dt)=>{const R=q.wr,d=R.to-q.off;R.g+=dt;q.side=R.to;q.pace=.02;if(Math.abs(d)>.12){if(R.g>7){R.st=0;R.no=1;q.side=R.side;q.pace=R.p;return}q.gait+=dt*.8;const f=Math.atan2(-Math.sin(R.f),-Math.cos(R.f));if(!q.talk)q.f+=wrap(f-q.f)*Math.min(1,dt*9)}else if(!q.talk)q.f+=wrap(R.f+Math.sin(q.ph+R.g*.3)*.4-q.f)*Math.min(1,dt*9)};
/* ---------- animals ---------- the cat minds, and goes in somewhere till it's over; the pigeons sit it out where they are, not pecking; the ducks and the dogs haven't noticed */
const DEN=[['sh7',1.2,-8.9],['h1',12.9,-9.2]];
function beasts(w){const c=w.cat;if(w.sky.r<.12)return;if(c&&!(c.pet>0)&&!(w.catGo>0)&&!c.go){if(W.room(c.x,c.y+.1,c.z)){if(!c.path.length)c.wait=Math.max(c.wait,4)}else if(c.den!==w.day*24+Math.floor(w.hour/4)&&hyp(c.x,c.z)<60){c.den=w.day*24+Math.floor(w.hour/4);const d=DEN.reduce((a,b)=>hyp(a[1]-c.x,a[2]-c.z)<hyp(b[1]-c.x,b[2]-c.z)?a:b),P=W.route(c.at,d[0]);if(P&&P.length){c.path=P.map(n=>({k:n,x:W.N[n][0],z:W.N[n][2]}));c.path.push({x:d[1],z:d[2]});c.wait=8;c.pose='sit'}}}
 for(const b of w.birds||[])if(!b.fly&&!b.own&&b.peck<.5)b.peck=1}
let ct=8;function words(w,dt){if((ct-=dt)>0||w.chat||w.talk)return;ct=1.5;const p=w.p;if(w.sky.r<.15)return;const a=w.people.find(a=>a.rain&&a.rain.st===2&&Math.abs(a.y-p.y)<.6&&hyp(a.x-p.x,a.z-p.z)<4);if(!a)return;ct=16+rnd()*22;w.rs=((w.rs??Math.floor(rnd()*10))+1)%SAY.wait.length;const t=SAY.wait[w.rs];w.chat={who:[a.id],lines:[[a.id,t]],i:0,t:2+t.length*.055}}
W.STEPS.push((w,dt)=>{const s=w.sky;if(!told&&root.WORDS)tell();if(!s)return;if(s.c>.01&&!done){work=work||look();const t0=Date.now();while(!done&&Date.now()-t0<2)if(work.next().done)break}
 if(s.r<.005&&!w.wasr)return;w.wasr=s.r>.005||w.people.some(a=>a.rain)||(w.passers||[]).some(q=>q.wr);folk(w,dt);passers(w,dt);beasts(w);words(w,dt);if(w.chat&&s.r>.08&&w.chat!==w.rchat){const L=w.chat.lines;if(L.some(l=>/nice evening/i.test(l[1])||DRY.test(l[1]))){if(L.length===1){const t=SAY.on[Math.floor(rnd()*SAY.on.length)];w.chat.lines=[[L[0][0],t]];w.chat.t=2+t.length*.06}else w.chat=null}w.rchat=w.chat}});
// who's outdoors in the parks and yards: most go in, some stay
W.RAINOUT=q=>{const r=W.raining||0;if(r<.12)return false;if(q.v.rain!==undefined)return!q.v.rain;const h=hash(q.id+'o');return h<(q.P.some(p=>p.sit)?.72:.45)&&!q.P.every(p=>over(p.x,p.y??F0,p.z))};

/* ---------- umbrellas of those who pass ---------- */
W.UMBC=UMB;W.UMBS=(tb,c)=>G=>{tb(G,1.98,2.03,.52,.52,.48,.48,c,{x:.24});tb(G,2.03,2.13,.48,.48,.24,.24,c,{x:.24});tb(G,2.13,2.19,.24,.24,.03,.03,c,{x:.24});tb(G,1.02,2.0,.011,.011,.011,.011,0x35302c,{x:.24});tb(G,.96,1.03,.02,.018,.02,.018,0x6b4528,{x:.24})};
W.LIVE.push(K=>{const{THREE,tb,scene}=K,m=K.mat(true),G=K.geo();tb(G,1.98,2.03,.52,.52,.48,.48,0xffffff,{x:.2,z:.16});tb(G,2.03,2.13,.48,.48,.24,.24,0xffffff,{x:.2,z:.16});tb(G,2.13,2.19,.24,.24,.03,.03,0xffffff,{x:.2,z:.16});tb(G,1.2,2.0,.012,.012,.012,.012,0x4a4440,{x:.2,z:.16});const g=K.toGeo(K.fixWinding(G),1),M=new THREE.InstancedMesh(g,m,56);M.setColorAt(0,new THREE.Color(1,1,1));M.count=0;M.visible=false;M.castShadow=true;M.frustumCulled=false;scene.add(M);const o=new THREE.Object3D(),c=new THREE.Color();
 return w=>{let n=0;if(w.sky&&w.sky.c>.01&&!K.sealed())for(const q of w.passers||[]){if(!q.umb||n>=56||q.s<.9||q.W.L-q.s<.9)continue;if(hyp(q.x-K.cam.position.x,q.z-K.cam.position.z)>90)continue;o.position.set(q.x,q.y+(q.look.h-1)*1.8,q.z);o.rotation.set(0,-q.f,0);o.updateMatrix();M.setMatrixAt(n,o.matrix);M.setColorAt(n,c.set(q.umb));n++}M.count=n;M.visible=n>0;if(n){M.instanceMatrix.needsUpdate=true;M.instanceColor.needsUpdate=true;K.litBy(m,w.p.x,w.p.y,w.p.z)}}});

/* ---------- the sound of it ---------- */
let L=null,ut=0,kind=null,dt_=0,kd=null;
function make(K){const ac=K.ac,sr=ac.sampleRate,n=Math.floor(sr*3.1),b=ac.createBuffer(1,n,sr),d=b.getChannelData(0);
 // one drop after another, big ones and small ones, going round without a seam
 for(let i=0;i<420;i++){const at=Math.floor(rnd()*n),v=Math.pow(rnd(),2.4)*.9+.05,l=Math.floor(sr*(.003+.012*v)),f=(700+2600*rnd())*TAU/sr;for(let k=0;k<l*4;k++)d[(at+k)%n]+=v*Math.exp(-k/l)*(Math.sin(k*f)*.6+(rnd()*2-1)*.5)}
 const loop=(buf,type,f,q)=>{const g=K.amp(0,K.out),low=K.filt('lowpass',9000,.3,g),e=K.filt(type,f,q,low),s=ac.createBufferSource();s.buffer=buf;s.loop=true;s.connect(e);s.start(0,rnd());return{g,low,e}};return{hiss:loop(K.white,'bandpass',3400,.3),body:loop(K.noise,'lowpass',620,.4),pat:loop(b,'bandpass',900,.8)}}
// over your head: what the drops fall on [type of filter, pitch, how sharp, how loud, how much of the open rain is left]
const ON={canvas:['bandpass',560,.8,3.2,.45],metal:['bandpass',1500,3,1.4,.5],glass:['bandpass',2600,1.4,1.6,.35],leaf:['bandpass',1900,.5,.7,.75],stone:['lowpass',300,.5,.05,.55],roof:['lowpass',520,.6,1.3,.13],window:['bandpass',2100,1.1,.55,.16],deep:['lowpass',200,.4,.0,.05],open:['bandpass',2600,.5,.2,1]};
function under(w,room){const p=w.p;if(!room)return p.x>96&&p.x<108&&p.z>-18.2&&p.z<-8.5&&p.y<3?'glass':over(p.x,p.y,p.z)||'open';if(/palm house|dry house|glasshouse|greenhouse/.test(room.say||''))return'glass';const T=room.top,up=T!==undefined&&T<90?W.room(p.x,T+.9,p.z):null;if(p.y<F0-1.2&&up)return'deep';if(T!==undefined&&T<90&&T-p.y<7.5&&!up)return'roof';return'window'}
W.NOISE.push((w,dt,n,room,K)=>{const s=w.sky;if(!s||s.r<.004&&!L)return;if(!room&&W.RIDE&&W.RIDE.car)room={top:W.RIDE.car.y+3};if(!L)L=make(K);if((ut-=dt)<0||kind===null){ut=.3;const k=under(w,room);if(k!==kind){kind=k;const q=ON[k];L.pat.e.type=q[0];L.pat.e.frequency.setTargetAtTime(q[1],n,.05);L.pat.e.Q.setTargetAtTime(q[2],n,.05)}}
 const q=ON[kind],r=s.r,v=(a,g)=>a.gain.setTargetAtTime(g,n,.35),dull=room?kind==='roof'?900:kind==='glass'?6000:1300:9000;v(L.hiss.g,r*.095*q[4]);v(L.body.g,r*.24*q[4]);v(L.pat.g,Math.sqrt(r)*.5*q[3]);L.hiss.low.frequency.setTargetAtTime(dull,n,.3);
 // afterwards it goes on dripping for a while
 if(!room&&s.wet>.25&&r<.2&&(dt_-=dt)<0){dt_=.25+rnd()*1.6/Math.max(.3,s.wet);const g=K.amp(.12+rnd()*.14,K.out);K.thud(g,n,620+rnd()*700,.35,.035);K.puff(g,n,.012,.3,2600,'bandpass',1.5)}});
root.RAINFOLK={SH,AWN,over,look:()=>{const g=look();while(!g.next().done);done=true},SAY,DRY,calm,under,ready:()=>done};
})(typeof window!=='undefined'?window:globalThis);
