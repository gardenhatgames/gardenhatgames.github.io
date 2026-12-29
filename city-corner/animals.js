// The ducks and the dogs, when you have a bit of bread. The pigeons and the fruit are in small.js; the bread is the same bread: always in your pocket, no item.
// Ducks: w.ducks, 0 to 10 on the lake in the park, 11 to 17 on the river. Left alone they swim the rounds they always swam (home). Dogs move in view.js and only listen to this while one of them is busy with you (w.dog).
(function(root){
'use strict';
const W=root.WORLD,{F0}=W,hyp=Math.hypot,TAU=Math.PI*2,rnd=Math.random,clamp=(v,a,b)=>v<a?a:v>b?b:v,wrap=a=>{a%=TAU;return a>Math.PI?a-TAU:a<-Math.PI?a+TAU:a};
W.LIVE=W.LIVE||[];W.NOISE=W.NOISE||[];W.STEPS=W.STEPS||[];W.FOCUS=W.FOCUS||[];
const heard=[],hear=(k,x,z,o)=>{if(heard.length<8)heard.push([k,x,z,o||0])};

/* ================= ducks ================= */
const LAKE=11,RIVER=7;
// how far out the lake is water, all the way round: the old rounds went under the bank and the ramp in a few places
let shore=null;const N=180;
function limit(a){if(!shore){const S=root.SIM;shore=[];for(let i=0;i<N;i++){const c=Math.cos(i/N*TAU),s=Math.sin(i/N*TAU);let m=.6;for(;m<1.1;m+=.01){const x=133+21.5*m*c,z=64.013+17.5*m*s,y=W.wet(x,z);if(y===null||S.floorAt(x,z,y+.45,.3).y>y-.05)break}shore.push(m-.02)}shore=shore.map((_,i)=>Math.min(...shore.map((v,j)=>{const d=Math.abs(i-j);return v+.03*Math.max(0,Math.min(d,N-d)-2)})))}a=((a/TAU%1+1)%1)*N;const i=a|0,f=a-i;return shore[i%N]*(1-f)+shore[(i+1)%N]*f}
function home(i,t){if(i<LAKE){const pair=i>>1,a=pair*1.13+t*.013*(pair%2?1:-1)+Math.sin(t*.07+pair)*.2+(i%2)*.035,k=.82+.05*Math.sin(t*.05+i),m=Math.min(limit(a),k*(1+.09*Math.sin(3*a+1)+.05*Math.sin(5*a+.4)));return{x:133+21.5*m*Math.cos(a),z:64+17.5*m*Math.sin(a),y:W.LAKEY,f:a+(pair%2?1.57:-1.57)-Math.sin(t*.3+i)*.4}}
 i-=LAKE;const z0=[-31,-29.6,-32.4,-13,2,15.5,17][i],a=t*(.05+i*.004)+i*1.9;return{x:85.4+Math.sin(a*1.7+i)*2.3+(i%3)*.7,z:z0+Math.sin(a)*5,y:W.RIVER.y,f:Math.atan2(Math.cos(a)*5*.05,Math.cos(a*1.7+i)*2.3*.085)}}
const all=w=>w.ducks||(w.ducks=Array.from({length:LAKE+RIVER},(_,i)=>Object.assign(home(i,w.t),{i,own:null,ox:0,oz:0,of:0,wet:true,bold:((i*37+11)%17)/17,ph:i})));
const settle=(w,k)=>{const h=home(k.i,w.t);k.x=h.x+k.ox;k.z=h.z+k.oz;k.y=h.y;k.f=h.f+k.of;k.wet=true;return k};
// what a duck would be on there: water, or ground it can step up to. null: it can't go there
function on(x,z,y){const S=root.SIM,wy=W.wet(x,z),g=S.floorAt(x,z,y+.45,.06).y;if(wy!==null&&Math.abs(wy-y)<.7&&g<wy-.03)return{y:wy,wet:true};if(g<y-.5||g>y+.42)return null;if(S.near(x,z).some(b=>b.y1>g+.3&&b.y0<g+.35&&x>b.x0-.14&&x<b.x1+.14&&z>b.z0-.14&&z<b.z1+.14))return null;return{y:g,wet:false}}
const TURNS=[0,.5,-.5,1,-1,1.6,-1.6,2.3,-2.3];
function paddle(k,tx,tz,v,dt,dry){const a=Math.atan2(tz-k.z,tx-k.x);for(const q of TURNS){const e=q*(k.i%2?1:-1),d=a+e,r=.16,c=on(k.x+Math.cos(d)*r,k.z+Math.sin(d)*r,k.y);if(!c||!c.wet&&dry===false&&k.wet)continue;const s=v*(k.wet?1:.55)*dt,x=k.x+Math.cos(d)*s,z=k.z+Math.sin(d)*s,h=on(x,z,k.y);if(!h)continue;if(h.wet!==k.wet)hear('plop',x,z);k.wet=h.wet;k.x=x;k.z=z;k.y=h.y;k.f+=wrap(d-k.f)*Math.min(1,dt*(k.wet?6:9));k.sp=v;return true}k.sp=0;return false}
const facing=(p,x,z)=>{const d=hyp(x-p.x,z-p.z);return d<.6||((x-p.x)*Math.cos(p.f)+(z-p.z)*Math.sin(p.f))/d>-.2};
// out over the railing first, and then down: nobody throws bread through a wall
const open=(p,x,y,z,h)=>{const S=root.SIM,d=hyp(x-p.x,z-p.z)||1e-3,c=(x-p.x)/d,s=(z-p.z)/d,e=Math.min(1,d*.6),X=p.x+c*e,Z=p.z+s*e,Y=p.y+h,D=hyp(d-e,y-Y)||1e-3;return S.sight(p.x,Y,p.z,c,0,s,e,.02)>=e-.02&&S.sight(X,Y,Z,(x-X)/D,(y-Y)/D,(z-Z)/D,D,.02)>=D-.35};
function nearest(w){const p=w.p;if(p.x<60||p.x>185||p.z<-60||p.z>110)return null;let b=null,d=9.5;for(const k of all(w)){if(!k.own)settle(w,k);const e=hyp(k.x-p.x,k.z-p.z);if(e<d&&p.y-k.y<4.2&&p.y-k.y>-1.2&&facing(p,k.x,k.z)){d=e;b=k}}if(!b)return null;
 return open(p,b.x,b.y+.25,b.z,1.5)?{k:b,d}:null}
function toss(w){const p=w.p,n=nearest(w);if(!n)return;const C=w.crumbs=w.crumbs||[],a=Math.atan2(n.k.z-p.z,n.k.x-p.x),far=clamp(n.d-1,1.6,5.2);if(!p.sit)p.f=a;w.tossed=w.t;let got=0;
 // on the water first; on the bank only if the water is too far to throw to
 for(const dry of[false,true])for(let i=0;i<34&&got<9;i++){const r=(i<20?far:clamp(far+(rnd()-.3)*3,1.2,5.6))+(rnd()-.5)*1.3,e=a+(rnd()-.5)*.6,x=p.x+Math.cos(e)*r,z=p.z+Math.sin(e)*r,c=on(x,z,n.k.y);if(!c||c.wet===dry)continue;const x0=p.x+Math.cos(a)*.45,z0=p.z+Math.sin(a)*.45,y0=p.y+(p.sit?.8:1.15);if(!open(p,x,c.y+.05,z,1.5))continue;got++;C.push({x,y:c.y+(c.wet?-.004:0),z,x0,z0,y0,s:w.t+.22+rnd()*.12,l:.4+r*.05+Math.max(0,y0-c.y-1.2)*.1,by:null,wet:c.wet})}
 if(!got)return;n.k.push=true;for(const k of all(w))if(hyp(k.x-p.x,k.z-p.z)<23&&Math.abs(k.y-n.k.y)<.6&&(!k.own||k.own==='back'||k.own==='idle')&&rnd()<.93){if(!k.own)settle(w,k);Object.assign(k,{own:'come',ox:0,oz:0,of:0,t:.3+rnd()*1.2,eat:3+(rnd()*4|0),begged:false,keen:rnd()<.55||!!k.push,push:false,stuck:0,pk:0,flee:0,life:55})}hear('crumbs',p.x,p.z)}
function ducks(w,dt){const D=w.ducks;if(!D)return;const p=w.p,C=w.crumbs||[];let any=false;for(const k of D){if(!k.own){const e=Math.exp(-dt*.8);k.ox*=e;k.oz*=e;k.of*=e;continue}any=true;k.ph+=dt*(k.sp||0)*9;k.sp=0;k.life-=dt;
  const pd=hyp(k.x-p.x,k.z-p.z);if(!k.wet&&pd<2.4&&(p.sp>3||p.ride&&(w.on||w.moped).v>1.5)&&Math.abs(k.y-p.y)<1){k.own='back';k.rush=1.6;hear('quack',k.x,k.z,1)}
  if(k.flee>0){k.flee-=dt;paddle(k,k.x+Math.cos(k.fd),k.z+Math.sin(k.fd),1.5,dt,k.wet?false:undefined);continue}
  if(k.pk>0){k.pk-=dt;if(k.pk<=0&&k.c&&!k.c.gone){k.c.gone=1;k.eat--;k.c=null}continue}
  if((k.t-=dt)>0&&k.own==='come')continue;
  if(k.own==='come'){let best=null,bd=1e9;if(k.eat>0&&k.life>0)for(const c of C){if(c.gone||w.t<c.s+c.l||Math.abs(c.y-k.y)>.5||c.no===k.i)continue;const d=hyp(c.x-k.x,c.z-k.z);if(d<Math.min(bd,24)){bd=d;best=c}}
   if(best){if(k.c!==best){k.c=best;k.stuck=0}if(bd<.2){k.pk=.3+rnd()*.35;continue}if(!paddle(k,best.x,best.z,Math.min(1.35,.55+bd*.5)*(.8+.4*k.bold),dt)||(k.stuck+=dt)>9){best.no=k.i;k.stuck=0}continue}
   if(C.some(c=>!c.gone&&w.t<c.s+c.l)){continue}
   // no more: some climb out and stand about in front of you for a while
   if(k.keen&&!k.begged&&!p.ride&&pd<8&&p.y-k.y<.5&&!(p.sp>.6)){const a=Math.atan2(k.z-p.z,k.x-p.x)+(rnd()-.5)*1.2,r=.95+rnd()*.7;k.begged=true;k.own='beg';k.t=24;k.gx=p.x+Math.cos(a)*r;k.gz=p.z+Math.sin(a)*r;k.said=false}else{k.own='idle';k.t=1.5+rnd()*5;k.gx=k.x+rnd()*2-1;k.gz=k.z+rnd()*2-1}continue}
  if(k.own==='beg'){if(k.t<0||pd>(k.said?4.5:10)){k.own='back';continue}if(C.some(c=>!c.gone&&hyp(c.x-k.x,c.z-k.z)<6)&&k.eat>0){k.own='come';continue}if(hyp(k.gx-k.x,k.gz-k.z)>.2){if(!paddle(k,k.gx,k.gz,.95,dt)){k.gx=k.x;k.gz=k.z}}else{k.f+=wrap(Math.atan2(p.z-k.z,p.x-k.x)-k.f)*Math.min(1,dt*5);if(!k.said){k.said=true;k.t=k.wet?3+rnd()*4:8+rnd()*10;hear('quack',k.x,k.z)}}continue}
  if(k.own==='idle'){if(k.t<0)k.own='back';else if(hyp(k.gx-k.x,k.gz-k.z)>.2)paddle(k,k.gx,k.gz,.35,dt,false);continue}
  // and home, to where its round has got to by now
  const h=home(k.i,w.t),d=hyp(h.x-k.x,h.z-k.z);if(k.rush>0)k.rush-=dt;if(d<.45&&k.wet||w.t-(w.tossed||0)>150&&pd>45){k.own=null;k.rush=0;k.ox=k.x-h.x;k.oz=k.z-h.z;k.of=wrap(k.f-h.f);if(d>3)k.ox=k.oz=k.of=0;continue}paddle(k,h.x,h.z,k.rush>0?3:clamp(d*.5,.5,1),dt)}
 if(!any)return;
 // two at the same crumb: the pushier one says so
 for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++){const a=D[i],b=D[j];if(!a.own&&!b.own||Math.abs(a.y-b.y)>.5)continue;const dx=b.x-a.x,dz=b.z-a.z,d=hyp(dx,dz);if(d>.42||d<1e-4)continue;const hot=a.own==='come'&&b.own==='come'&&a.c&&a.c===b.c;if(hot&&!(a.flee>0)&&!(b.flee>0)&&w.t-(w.row||0)>.7){w.row=w.t;const l=a.bold+rnd()*.4>b.bold+rnd()*.4?b:a,s=l===b?1:-1;l.flee=.45+rnd()*.4;l.fd=Math.atan2(dz*s,dx*s);l.pk=0;l.c=null;hear('quack',l.x,l.z,1);hear('plop',l.x,l.z)}
  const u=(.42-d)*.5*Math.min(1,dt*8);for(const[k,s]of[[a,-1],[b,1]])if(k.own){const x=k.x+dx/d*u*s,z=k.z+dz/d*u*s,h=on(x,z,k.y);if(h&&h.wet===k.wet){k.x=x;k.z=z;k.y=h.y}}}}
// view.js asks, for each duck it draws, where it is
W.DUCK=(w,i,o)=>{const k=all(w)[i];if(!k.own)settle(w,k);const t=w.t,b=o.position.y-k.y;o.position.set(k.x,k.y+(k.wet?(Math.abs(b)<.05?b:0):.085),k.z);o.rotation.y=-k.f;if(!k.own){o.rotation.x=0;return}o.rotation.z=k.pk>0?-.75-Math.sin(t*22)*.18:k.own==='beg'?.12:0;o.rotation.x=k.wet?0:Math.sin(k.ph*1.6)*.16};

/* ================= dogs =================
   how: 'now' takes it at once, 'think' has to smell it first, 'ball' has a ball, 'diet' has somebody who says no. The names are on the board by the gate; nobody tells you which is which */
const DOGS={loose0:{how:'now',pet:'He leans on your leg, all of him.'},loose1:{how:'ball',pet:'She lets you, and keeps hold of the ball.'},loose2:{how:'think',pet:'Very short hair, and warm underneath.'},
 delia:{how:'now',pet:'Biscuit sits down on your foot.',give:['He\'s very gentle. He\'s not gentle with me.','He\'ll tell everyone at the gate.','Say thank you, Bis. No. He never does.'],pat:['Behind the ear. The other ear.','That\'s it. He\'s gone.']},
 b2:{how:'think',pet:'One ear folds over and stays there.',give:['Go on, then.','He looks at it like I\'ve warned him.'],pat:['He likes that.']},
 dw:{how:'diet',pet:'The tail goes round and round, not side to side.',give:['No thanks, he\'s on a diet.','Better not. Thank you. He\'s forgotten, but I haven\'t.'],pat:['You can do that all day.']},
 pd1:{how:'now',pet:'He leans in, and looks at the others while he does.'},pd2:{how:'now',pet:'She lets you, with one eye on your pocket.'},pd3:{how:'think',pet:'A big warm head, heavier than you thought.'},pd4:{how:'now',pet:'So small that your hand covers most of it.'},pd5:{how:'think',pet:'Wiry on top and soft behind the ears.'},ps1:{how:'think',pet:'Burrs, and hay, and under that a dog.'},
 hbx6:{how:'now',pet:'He smells of the harbor.',give:['That\'s the best bite anybody\'s had today.','He thinks you\'re a fish.'],pat:['He\'ll want your seat next.']}};
// people outdoors (out_*.js) who talk about the dog they're with: by name, since they have no other id. coat: its color. off: at that spot of theirs it's a few steps away, minding its own business
const WITH={'Prudence Oakes':{coat:0xc9a070,how:'now',pet:'Curls all the way down.',give:['Not in the ring! Oh, go on.'],pat:['Mind his hair.']},'Mr. Gannet':{coat:0x35302c,how:'diet',pet:'He lets you, and looks straight ahead.',give:['Thank you, no. We dine at eight.'],pat:['Very kind.']},'A woman with very straight hair':{coat:0xe6dccb,how:'think',pet:'Like a scarf.',give:['She doesn\'t like crusts. Neither do I.'],pat:['Only one way. Down.']},'Theo Bright':{coat:0x8a4a2a,how:'now',pet:'He sits down on number four.',give:['He already ate the number.'],pat:['He LIKES you.']},
 'Lorelei Watts':{coat:0xe6dccb,how:'think',pet:'Brushed this morning, by somebody who gets paid for it.',give:['He\'s not supposed to. Quick, then.','That\'s page one of the letter. "Nothing from strangers."'],pat:['He never lets me do that.']},
 'Bertrand Sall':{coat:0xb5793f,how:'now',off:'low',pet:'He turns round twice, and it\'s your turn again.',give:['Biscuit, what do we say? He doesn\'t say it.','He\'ll remember you. He won\'t remember me.'],pat:['Left side. He\'s a left side dog.']},
 'Royce Threadgill':{coat:0x5a4636,how:'now',pet:'He sits down on your foot, all of him.',give:['That\'s you and him friends, then.','He had his dinner. He\'ll tell you he didn\'t.'],pat:['Just push, if you want your foot back.']}};
const coats={};let listed=false;
function outdoors(w){if(!w.outs)return;if(!listed&&W.OUT){listed=true;for(const O of W.OUT)O.list.forEach((v,i)=>{const d=WITH[v.name||v.who];if(d){const id='out:'+String(Array.isArray(O.where)?O.where.map(Math.round):O.where)+'/'+(O.n0+i);DOGS[id]=d;coats[id]=d.coat}})}
 for(const a of w.outs)if(coats[a.id]!==undefined&&a.q)a.q.dog=coats[a.id]}
// when they go home, so does the dog
function gone(w){for(const id in coats){const s=seen[id];if(s&&s.D.R&&w.t-s.t>.3)s.D.R.visible=s.D.bl.visible=false}}
const seen={}; // where view.js last drew each of them
const say=(w,id,L,key)=>{const a=w.people.find(q=>q.id===id),p=w.p;if(!a||!L||a.talk||hyp(a.x-p.x,a.z-p.z)>5||W.place(a.x,a.y,a.z).id!==W.place(p.x,p.y,p.z).id)return;const c=w.chat&&w.people.find(q=>q.id===w.chat.who[0]);if(c&&hyp(c.x-p.x,c.z-p.z)<14)return;const d=DOGS[id];d[key]=((d[key]??-1)+1)%L.length;const t=L[d[key]];w.chat={who:[id],lines:[[id,t]],i:0,t:1.8+t.length*.055}};
const last={};let now=null;
function start(w,id,what){const d=DOGS[id],s=seen[id],p=w.p;p.f=Math.atan2(s.D.z-p.z,s.D.x-p.x);w.dog={id,what,how:d.how,t:0,x:p.x,z:p.z,ate:false};if(what==='pet')pet(w,id);
 if(what==='bread'){last[id]=w.t;say(w,id,d.give,'ng');hear('sniff',s.D.x,s.D.z)}else{say(w,id,d.pat,'np');return d.pet}}
// how long it all takes, by kind: [when it decides, when it's over]
const TAKES={now:[.55,2.6],think:[2.9,5.2],ball:[1.7,3.1],diet:[1.6,2.8]};
W.STEPS.push((w,dt)=>{now=w;outdoors(w);if(w.catGo>0){w.catGo-=dt;if(hyp(w.cat.x-w.catAt[0],w.cat.z-w.catAt[1])>.5||w.cat.pet>0)w.catGo=0;else if(!w.cat.path.length)w.cat.wait=0}/* it may pick the place it's sitting in: then it thinks again */ducks(w,dt);const g=w.dog;if(!g)return;const p=w.p,s=seen[g.id];g.t+=dt;if(!s||w.t-s.t>.6||p.ride||w.talk||hyp(p.x-g.x,p.z-g.z)>.9||hyp(s.D.x-p.x,s.D.z-p.z)>3){w.dog=null;return}
 if(g.what==='pet'){if(!w.pet)w.dog=null;return}const[a,b]=TAKES[g.how];if(g.t>a&&!g.done){g.done=true;const far=hyp(s.D.x-p.x,s.D.z-p.z);if((g.how==='now'||g.how==='think')&&far<1.5){g.ate=true;hear('chomp',s.D.x,s.D.z)}else if(g.how==='think'||g.how==='now')g.done=g.t>a+1.5}if(g.t>b&&g.done){w.dog=null;/* it hangs about in case there's more */s.D.wait=g.ate?7+rnd()*3:3.5}});
// a dog that was offered stays offered a moment while it walks on, so a tap doesn't miss it; and then it comes back to you
W.FOCUS.push((w,try_)=>{const p=w.p;
 if(!w.dog&&!(p.sp>3))for(const id in seen){const s=seen[id],d=hyp(s.D.x-p.x,s.D.z-p.z);if(!s.show||w.t-s.t>.4||Math.abs(s.y-p.y)>.6)continue;const held=w.t-(s.offer??-9)<.7&&d<2.9;if(!held&&(d>1.45||s.v>1.6))continue;const c=d<.2?1:((s.D.x-p.x)*Math.cos(p.f)+(s.D.z-p.z)*Math.sin(p.f))/d;if(c<(held?.2:.75))continue;if(d<=1.45&&s.v<=1.6&&c>=.75)s.offer=w.t;const bread=!(w.t-(last[id]??-99)<35);try_('small',{label:bread?'Give the dog some bread':'Pet the dog',go:w=>start(w,id,bread?'bread':'pet')},p.x+(s.D.x-p.x)*Math.min(1,1.4/(d||1)),s.y,p.z+(s.D.z-p.z)*Math.min(1,1.4/(d||1)),1.5,-1.75)}
 // at the water's edge there's also a stone to skip (stones.js): with a duck close in front of you it's the crumbs, then for a while the stone
 if(!w.dog&&!W.room(p.x,p.y+.1,p.z)&&!(w.t-(w.tossed??-9)<4)&&(w.crumbs||[]).filter(c=>!c.gone&&hyp(c.x-p.x,c.z-p.z)<12).length<4){const n=nearest(w);if(n){const e=Math.min(2.5,n.d)/n.d;try_('small',{label:'Throw some crumbs',go:w=>{toss(w)}},p.x+(n.k.x-p.x)*e,p.y,p.z+(n.k.z-p.z)*e,3,n.d<8&&((n.k.x-p.x)*Math.cos(p.f)+(n.k.z-p.z)*Math.sin(p.f))/n.d>.6&&w.t-(w.tossed??-99)>20&&w.t-(w.skimmed??-99)>15?-1:1)}}});
// view.js tells where a dog is, and hears whether it's busy with you: then it goes where this says. D holds x, z, f
W.DOG=(id,D,y,dt,show)=>{const w=now;{const M=D.b?D:seen[id]&&seen[id].M;if(M&&!(w&&w.dog&&w.dog.id===id))M.b.rotation.x*=.9}if(!w||!DOGS[id])return null;const s=seen[id]||(seen[id]={}),own=coats[id]!==undefined?w.people.find(q=>q.id===id):null;
 if(own&&!(w.t-s.t<1)){D.x=own.x+Math.cos(own.f+1.2)*.85;D.z=own.z+Math.sin(own.f+1.2)*.85;D.f=own.f;s.t=undefined}s.v=s.t!==undefined&&dt>0?hyp(D.x-(s.px??D.x),D.z-(s.pz??D.z))/dt:0;s.px=D.x;s.pz=D.z;Object.assign(s,{D,y,show,t:w.t});const p=w.p,g=w.dog;
 if(g&&g.id===id){const a=Math.atan2(D.z-p.z,D.x-p.x),r=g.what==='pet'?.6:g.how==='ball'&&g.done?1.1:.66;return{g,x:p.x+Math.cos(a)*r,z:p.z+Math.sin(a)*r,face:Math.atan2(p.z-D.z,p.x-D.x)+(g.what==='pet'?side(w.pet,D.f,Math.atan2(p.z-D.z,p.x-D.x)):0)}}
 // in their corner a dog may come and see who's standing there. Not the one with the ball
 if(show&&/^loose[02]$/.test(id)&&!p.ride&&!(p.sp>.4)&&!g){const d=hyp(D.x-p.x,D.z-p.z);s.curious=s.curious??(4+rnd()*6);if(d<9&&p.x>95.4&&p.x<118.8&&p.z>88.4&&p.z<109.6){s.curious-=dt;if(s.curious<0){if(s.curious<-(id==='loose0'?9:6)){s.curious=14+rnd()*20;return null}const a=Math.atan2(D.z-p.z,D.x-p.x);return{x:p.x+Math.cos(a)*.95,z:p.z+Math.sin(a)*.95,face:Math.atan2(p.z-D.z,p.x-D.x),just:1}}}}
 if(own&&own.spot===id+'@'+DOGS[id].off){const a=own.f+1.9;return{x:own.x+Math.cos(a)*2.4,z:own.z+Math.sin(a)*2.4,face:a,away:1}}
 return null};
// a loose dog, moved here while it's busy
W.DOGGO=(q,E,dt)=>{const dx=E.x-q.x,dz=E.z-q.z,d=hyp(dx,dz),v=d<.1?0:Math.min(3.2,d*2.6);q.v=(q.v||0)+clamp(v-(q.v||0),-dt*14,dt*8);if(d>.02){const s=Math.min(d,q.v*dt);q.x+=dx/d*s;q.z+=dz/d*s}q.f+=wrap((d>.35?Math.atan2(dz,dx):E.face)-q.f)*Math.min(1,dt*8);q.wait=.8;q.tx=q.x;q.tz=q.z};
// how it holds itself while you're with it: after view.js has put it there. M: its parts
W.DOGPOSE=(E,M,D,t)=>{if(!M)return;if(E.g&&E.g.what==='pet')petM=M;if(hyp(E.x-D.x,E.z-D.z)>.4)return;M.tl.rotation.x=Math.sin(t*(E.just?9:15))*.75;const g=E.g;if(!g){M.h.rotation.z=.12;M.h.rotation.y=0;return}
 let sit=0,z=0,y=0;if(g.what==='pet'){sit=/delia|dw|loose2/.test(g.id)?.42:0;z=.2+Math.sin(t*2.2)*.05;const s=w_side();y=-Math.sign(s)*.35*Math.sin(t*.9)**2;M.b.rotation.x=-Math.sign(s)*(g.id==='loose0'?.2:.08)*Math.min(1,g.t*2)}else{const u=g.t,a=TAKES[g.how][0];if(!g.done){z=.42+(g.how==='now'?0:Math.sin(t*13)*.05);if(g.how==='think'){y=u>1.2&&u<2?.7:0;z=u>1.2&&u<2?.05:z}sit=g.how==='diet'?.42:0}else if(g.ate){z=-.12+Math.sin(t*14)*.09}else{z=g.how==='diet'?.4:-.1;y=g.how==='diet'?.0:.8}}
 M.b.rotation.z=sit||0;M.b.position.y=sit?.3:.36;M.l.forEach((n,i)=>n.rotation.z=sit?(i<2?-.42:1.05):0);M.h.rotation.z=z-(sit?.3:0);M.h.rotation.y=y};

/* ================= petting: the cat, and the dogs =================
   w.pet: who, for how long, how it takes it. You kneel beside it (or stand and reach, if it's up on something), your left hand goes to its back and strokes along it. It stops the moment you move.
   The hand is put exactly on the fur: stroke() works the arm out from where the animal's back is in this very picture */
const STROKE=1.15,HEEL=.315,TWIST=-.45,CATMOOD=['leave','lean','lean','arch']; // goes with the four lines about the cat in words.js
let me=null,K0=0,hand=null,petM=null,lean_=-.5;
const w_side=()=>now&&now.pet?now.pet.side||1:1;
// side on to you, whichever way it has to turn least
const side=(g,f,to)=>{if(!g)return 0;if(!g.side)g.side=wrap(f-to)>=0?1.4:-1.4;return g.side};
function pet(w,k){const p=w.p,S=root.SIM,cat=k==='cat',A=cat?w.cat:seen[k].D,y=cat?w.cat.y:seen[k].y,g=w.pet={k,t:0,n:0,dur:.45+STROKE*4,mood:cat?CATMOOD[((w.said.cat||0)+1)%4]:'',y};petM=null;if(g.mood==='leave')g.dur=.45+STROKE*2.75;g.high=y+(cat?.28:.5)-p.y>.64;
 // where to kneel: just beside it, on the side you came from if there's room
 g.x=p.x;g.z=p.z;if(cat){const a=Math.atan2(p.z-A.z,p.x-A.x),r=g.high?.5:.57;for(const e of[0,.4,-.4,.8,-.8,1.3,-1.3,1.9,-1.9]){const x=A.x+Math.cos(a+e)*r,z=A.z+Math.sin(a+e)*r,h=(S.fits?S.fits(x,p.y,z):S.floorAt(x,z,p.y+.3,.2).y);if(h!==null&&Math.abs(h-p.y)<.12&&S.sight(p.x,p.y+.5,p.z,(x-p.x)/(hyp(x-p.x,z-p.z)||1),0,(z-p.z)/(hyp(x-p.x,z-p.z)||1),hyp(x-p.x,z-p.z),.02)>=hyp(x-p.x,z-p.z)-.05){g.x=x;g.z=z;break}}
  side(g,A.f,Math.atan2(g.z-A.z,g.x-A.x));A.pet=g.dur+.1;A.side=g.side;A.sp=0}
 p.f=Math.atan2(A.z-g.z,A.x-g.x);p.vx=p.vz=0}
W.PET=pet;
W.STEPS.push((w,dt)=>{const g=w.pet;if(!g)return;const p=w.p,cat=g.k==='cat',A=cat?w.cat:seen[g.k]&&seen[g.k].D;g.t+=dt;
 if((p.want===undefined?p.sp>.3:p.want>.08)||!p.on||p.sit||p.ride||w.talk||!A||hyp(A.x-p.x,A.z-p.z)>(cat||g.t>1.2?1.5:3.2)||g.t>g.dur){if(cat){w.cat.pet=0;if(g.mood==='leave'&&g.t>g.dur){w.cat.wait=0;w.catGo=3;w.catAt=[w.cat.x,w.cat.z]}else w.cat.wait=Math.max(w.cat.wait,3)}w.pet=null;return}
 if(cat){const e=Math.min(1,dt*9);p.x+=(g.x-p.x)*e;p.z+=(g.z-p.z)*e}p.f+=wrap(Math.atan2(A.z-p.z,A.x-p.x)-p.f)*Math.min(1,dt*10);
 const n=Math.floor((g.t-.45)/STROKE);if(g.t>.45&&n>=g.n){g.n=n+1;hear('pat',A.x,A.z)}});
// called while your body is being put together: down on your knees, sitting on your heels, or standing and leaning over
function kneel(w,th,kn,y){if(K0<.002||!th)return;const k=K0,L=(a,b)=>a+(b-a)*k,down=!(w.pet||last_).high;if(down){th[0]=L(th[0],1.22);th[1]=L(th[1],1.12);kn[0]=L(kn[0],-2.55);kn[1]=L(kn[1],-2.5)}return{y:L(y,down?HEEL:.86),lean:lean_,ry:TWIST,k}}
let last_={high:false};
function stroke(w,t,dt,THREE){const g=w.pet;if(g)last_=g;K0=clamp(K0+(g?dt/.38:-dt/.22),0,1);if(!me||K0<.002||!THREE)return;if(!petM){if(!g)return;}if(!g||!petM)return;
 const V3=THREE.Vector3,b=petM.b,F=petM.cat?[.12,-.13,.083]:[.17,-.2,.121];b.updateWorldMatrix(true,false);const u=Math.max(0,g.t-.45)/STROKE%1,on=u<.7,q=on?u/.7:(u-.7)/.3,s=q*q*(3-2*q),x=on?F[0]+(F[1]-F[0])*s:F[1]+(F[0]-F[1])*s;
 const P=new V3(x,F[2],0).applyMatrix4(b.matrixWorld);P.y+=.012+(on?0:Math.sin(q*Math.PI)*.07);g.u=on?1-Math.abs(s-.5)*2:0;
 // how far to lean: only as far as it takes to reach both ends of its back
 const cf=Math.cos(w.p.f),sf=Math.sin(w.p.f),hy=(g.high?.86:HEEL),E=[F[0],F[1]].map(x=>{const v=new V3(x,F[2],0).applyMatrix4(b.matrixWorld),X=v.x-w.p.x,Z=v.z-w.p.z;return[X*cf+Z*sf,v.y-w.p.vis-hy,Z*cf-X*sf]});let L=-.12;for(;L>-1.2;L-=.04){const o=Math.sin(-L)*.5,c=Math.cos(TWIST),q=Math.sin(TWIST),sx=o*c-.225*q,sz=-o*q-.225*c,sy=Math.cos(L)*.5;if(E.every(e=>Math.hypot(e[0]-sx,e[1]-sy,e[2]-sz)<.52))break}lean_+=(L-lean_)*Math.min(1,dt*(g.t<.3?20:6));
 // the arm: upper arm and forearm as they are, bent so the palm lies on that spot
 me.R.updateMatrixWorld(true);const Q=me.T.worldToLocal(P.clone()),d=Q.sub(new V3(0,.5,-.225)),l1=.27,l2=.278,D=clamp(d.length(),.12,l1+l2-.004),el=Math.acos(clamp((D*D-l1*l1-l2*l2)/(2*l1*l2),-1,1)),e1=new V3(l2*Math.sin(el),-l1-l2*Math.cos(el),0).normalize(),z=new V3(0,0,1),e2=z.clone().cross(e1),f1=d.clone().normalize(),f3=z.clone().addScaledVector(f1,-z.dot(f1)).normalize(),f2=f3.clone().cross(f1),M=new THREE.Matrix4().makeBasis(f1,f2,f3).multiply(new THREE.Matrix4().makeBasis(e1,e2,z).transpose()),qq=new THREE.Quaternion().setFromRotationMatrix(M),k=K0*K0*(3-2*K0);
 me.al[0].quaternion.slerp(qq,k);me.al[1].rotation.z+=(el-me.al[1].rotation.z)*k;me.K.rotation.z+=(-lean_*.3-me.K.rotation.z)*k;me.K.rotation.y+=(-TWIST-me.K.rotation.y)*k;hand={P,gap:null,on};if(k>.99){me.al[1].updateWorldMatrix(true,false);hand.gap=me.al[1].localToWorld(new V3(0,-.278,0)).distanceTo(P)}}
// the cat's own answer, after view.js has put it there. C: its parts
W.CATPOSE=(w,C,t,dt)=>{const g=w.pet,on=g&&g.k==='cat',k=1-Math.exp(-dt*7),z=on?-Math.sign(g.side):0;if(on)petM={b:C.B,cat:true};
 C.B.rotation.x+=((on&&g.mood!=='arch'?z*.2:0)-C.B.rotation.x)*k;if(!on)return;const u=g.u||0;
 if(g.mood==='arch'){C.B.rotation.z=.08;C.B.position.y=.205+u*.03;C.legs.forEach((l,i)=>l.rotation.z=(i<2?.06:-.06));C.T.rotation.z=-1.35;C.T.rotation.y=Math.sin(t*2)*.12;C.T2.rotation.z=.35+Math.sin(t*2.6)*.2;C.H.rotation.z=.12+u*.15;C.H.rotation.y=-z*.3}
 else{C.H.rotation.z=-.4+u*.22;C.H.rotation.y=-z*(g.mood==='leave'&&g.t>1.4?-.7:.45)}};

/* ---------- the look of it: the ducks' feet, one dog's ball, your left hand ---------- */
W.LIVE.push(K=>{const{node,part,tb}=K,m=K.mat(true),feet=[];let ball=null,piece=null,armed=false;
 // put in with the first picture, after everybody else's (ball, piano, cup), so the hand on the fur has the last word
 const arm=()=>{armed=true;const A=W.ARM;W.ARM=(w,ar,el,B,t,go,th,kn,y)=>{B.al[0].rotation.set(-.035,0,B.al[0].rotation.z);/* straight again after petting; before the others, who turn it for the cup and the keys */const cup=w.cup;if(cup&&(w.pet||w.dog))w.cup=null;/* no coffee in the hand that strokes */if(A)A(w,ar,el,B,t,go,th,kn,y);w.cup=cup;const g=w.dog;me=B;if(!piece){const R=node(B.al[1],.02,-.29,0);piece=part(B.m,G=>{tb(G,-.02,.02,.034,.028,.03,.024,0xe6cf9c);tb(G,-.026,-.018,.036,.03,.036,.03,0xc08a4a)},false);R.add(piece)}piece.visible=false;if(!g||g.what==='pet'||w.p.ride)return kneel(w,th,kn,y);
  const over=TAKES[g.how][1],k=clamp(g.t/.35,0,1)*(g.t>over-.4?clamp((over-g.t)/.4,0,1):1),off=g.done?.45:1;B.lean=Math.min(B.lean,-.62*k*off);ar[0]=ar[0]*(1-k)+k*.8*off;el[0]=el[0]*(1-k)+k*.18;piece.visible=!g.ate&&g.t<over-.35}};
 return(w,t,dt)=>{if(!armed)arm();gone(w);stroke(w,t,dt,K.THREE);let n=0;for(const k of w.ducks||[]){if(!k.own||k.wet)continue;let q=feet[n];if(!q){if(n>7)break;q=feet[n]={R:node(K.scene)};q.l=[-1,1].map(s=>{const o=node(q.R,0,.1,s*.045);o.add(part(m,G=>{tb(G,-.09,0,.008,.008,.008,.008,0xe0903a);tb(G,-.1,-.085,.035,.028,.03,.02,0xe0903a,{x:.02})},false));return o})}n++;q.R.visible=true;q.R.position.set(k.x,k.y,k.z);q.R.rotation.y=-k.f;q.l.forEach((o,i)=>o.rotation.z=(k.own==='beg'&&hyp(k.gx-k.x,k.gz-k.z)<.25?0:Math.sin(k.ph*1.6+i*Math.PI)*.5));K.litBy(m,k.x,k.y,k.z)}for(;n<feet.length;n++)feet[n].R.visible=false;
  // the small black one and its ball: always the same ball, always in its mouth, except to look at your bread
  const s=seen.loose1;if(s&&s.M&&!ball){ball=part(s.M.m,G=>{tb(G,-.045,-.015,.028,.028,.045,.045,0xd0503a);tb(G,-.015,.015,.045,.045,.045,.045,0xd0503a);tb(G,.015,.045,.045,.045,.028,.028,0xd0503a)},false);s.M.h.add(ball)}if(ball)ball.position.set(.25,-.03,0)}});
W.DOGPART=(id,M)=>{if(seen[id])seen[id].M=M};

/* ---------- the sound of it ---------- */
W.NOISE.push((w,dt,n,room,K)=>{while(heard.length){const[k,x,z,o]=heard.shift(),d=hyp(x-w.p.x,z-w.p.z);if(d>22)continue;const g=K.amp((1-d/23)*.9,K.out);
 if(k==='quack'){const c=1+(o?2:0)+(rnd()*2|0),f0=205+rnd()*70;for(let i=0;i<c;i++){const t=n+i*(o?.11:.19),s=K.ac.createOscillator(),e=K.amp(0,K.filt('bandpass',1150,2.6,g));s.type='sawtooth';s.frequency.setValueAtTime(f0-i*9,t);s.frequency.linearRampToValueAtTime(f0*.72,t+.12);e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(.2,t+.018);e.gain.linearRampToValueAtTime(0,t+.14);s.connect(e);s.start(t);s.stop(t+.16)}}
 else if(k==='plop'){K.thud(g,n,330,.08,.09);K.puff(g,n,.12,.07,1500)}else if(k==='crumbs')for(let i=0;i<5;i++)K.puff(g,n+.55+i*.06+rnd()*.03,.014,.07,2400,'bandpass',1.6);else if(k==='sniff')for(let i=0;i<4;i++)K.puff(g,n+.15+i*.13,.06,.07,2300,'bandpass',1.1);else if(k==='chomp')for(let i=0;i<4;i++)K.puff(g,n+i*.17,.05,.15,800,'bandpass',1);else if(k==='pat')K.puff(g,n,.5,.05,1100,'bandpass',.7)}});
root.ANIMALS={DOGS,home,toss,start,seen,on,last,pet,get hand(){return hand}};
})(typeof window!=='undefined'?window:globalThis);
