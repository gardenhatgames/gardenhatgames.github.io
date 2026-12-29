// Now and then a shot that misses rolls right out of the court, where people really are playing: Dez behind the school, and whoever has the ball in the park.
// If you're there you can throw it back, or kick it by walking into it. If you don't, one of them comes and gets it. It happens by their game's own clock, not by where you are.
// w.stray: the ball that's out, till they play on. Uses W.BALL (hoop.js).
(function(root){
'use strict';
const W=root.WORLD,{F0}=W,hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,wrap=a=>{a%=Math.PI*2;return a>Math.PI?a-Math.PI*2:a<-Math.PI?a+Math.PI*2:a},rnd=Math.random,R=.12,G=9.8;
const heard=[],hear=(k,x,z,v)=>{if(heard.length<10)heard.push([k,x,z,v])},chance=(n,s)=>{const q=Math.sin(n*91.7+s)*43758.5453;return q-Math.floor(q)};
const H1=W.HOOP,H2=W.HOOP2,play=W.hoops;let off=0;// off: how far the game in the park has been put back by all its lost balls
const park=(w,t)=>play({people:w.people,t:t+off});
// from: where the ball comes off the ring, ways: [vx,vy,vz] that end up outside (tried one by one), gate: the way out for whoever goes after it, half: how rarely
const GAMES=[
 {id:'dez',cyc:5.2,u:3.05,x:-60,z:15,rare:.08,who:w=>w.people.filter(a=>a.id==='dez'&&a.spot==='dezline'),miss:n=>(n*7+(n>>2))%10>=7,from:n=>[H1.x+.2,H1.y+.24,H1.z+(n%2?.16:-.16)],
  ways:[[2.17,2,-2.88],[2.65,.5,-3.51],[2.74,.5,-3.45],[2.74,2,-3.45],[2.82,.5,-3.38],[2.9,.5,-3.31],[2.65,2,-3.51]],gate:()=>[[-55.1,9.2],[-55.1,6.6]],over:(b,a)=>b.z<7.4?[(7.5-b.z)/Math.max(.2,a.z-b.z)*hyp(a.x-b.x,a.z-b.z),F0+3.85]:0,say:['Thanks.','Yep.','That was ten, by the way.']},
 {id:'park',cyc:3.9,u:2.4,x:158,z:30,rare:.04,who:w=>w.people.filter(a=>/^ho\d$/.test(a.spot||'')),miss:(n,w)=>{const q=park(w,w.t);return!!q&&!q.hit},from:n=>[H2.x+(n%2?.3:-.3),H2.y+.18,H2.z+.12],
  ways:[[-3.43,.5,-1.1],[-3.25,2,-1.55],[-3.01,.5,-1.98],[-3.01,2,-1.98],[-2.72,.5,-2.36],[-2.38,2,-2.71],[-1.99,.5,-3],[-1.57,.5,-3.24]],gate:b=>[[clamp(b.x,150.6,156.4),23]],say:['Thanks!','Got it.','Good arm.','Here!']}];
const mine=w=>w.stray&&w.stray.have,near=(w,g,r)=>hyp(w.p.x-g.x,w.p.z-g.z)<r;
function begin(w,i,n){const g=GAMES[i],Q=g.who(w);if(!Q.length||Q.some(a=>a.talk))return null;const f=g.from(n),v=g.ways[n%g.ways.length|0],b={x:f[0],y:f[1],z:f[2],vx:v[0],vy:v[1],vz:v[2],a:0,ax:0};
 const s=w.stray={i,b,t:0,st:'out',Q:Q.map(a=>({a,spot:a.spot,wait:a.wait,x:a.x,z:a.z,f:a.f})),who:null,by:null,wait:3.4+rnd()*2.6,have:0};
 for(const q of s.Q){const S=W.SPOTS[q.spot];W.SPOTS['stray:'+q.a.id]=[S[0],q.a.x,q.a.z,S[3],'stand'];q.a.spot='stray:'+q.a.id;q.a.wait=5}return s}
function end(w){const s=w.stray;if(!s)return;for(const q of s.Q){if(q.a.spot==='stray:'+q.a.id||q.a.spot===q.spot){q.a.spot=q.spot;q.a.wait=q.wait;q.a.x=q.x;q.a.z=q.z;q.a.sp=0}delete W.SPOTS['stray:'+q.a.id]}if(s.put&&!w.fruit)w.fruit=s.put;w.stray=null}
const turn=(a,f)=>{W.SPOTS[a.spot][3]=f*180/Math.PI};
// somebody of theirs walks or runs somewhere; true when there
function walk(w,a,x,z,v,dt,end=.12){const X=x-a.x,Z=z-a.z,d=hyp(X,Z);if(a.talk)return false;if(d<end){a.sp=0;return true}const s=Math.min(d,v*dt);a.sp=v;a.gait+=s;a.x+=X/d*s;a.z+=Z/d*s;const f=Math.atan2(Z,X);a.f+=wrap(f-a.f)*Math.min(1,dt*8);turn(a,a.f);const S=W.SPOTS[a.spot];S[1]=a.x;S[2]=a.z;const g=root.SIM.floorAt(a.x,a.z,a.y+.5,.12);if(g.y>-8)a.y+=clamp(g.y-a.y,-dt*3,dt*3);return false}
const outside=(g,b)=>g.id==='dez'?b.z<7.6:b.z<23.4;
function caught(w,q){const s=w.stray;s.by=q;s.b.held=q.a;hear('pat',s.b.x,s.b.z,.7);if(s.thrown&&!s.said){s.said=1;const g=GAMES[s.i],L=g.say;if(!w.chat&&!q.a.talk&&rnd()<.75){const t=L[(g.k=(g.k||0)+1)%L.length];w.chat={who:[q.a.id],lines:[[q.a.id,t]],i:0,t:1.6+t.length*.05}}}}
const THROW=.72;
function toss(w){const s=w.stray,p=w.p;if(!s||s.by||s.have)return;s.have=1e-3;s.b.rest=false;s.put=w.fruit||null;w.fruit=null;hear('pat',s.b.x,s.b.z,.3)}
// to whoever's nearest of them, so that it comes down at the chest; too far, and it bounces the rest of the way
function away(w){const s=w.stray,p=w.p,b=s.b;let q=null,bd=1e9;for(const k of s.Q){const d=hyp(k.a.x-p.x,k.a.z-p.z);if(d<bd){bd=d;q=k}}const d=clamp(bd-.3,1.5,15),h=b.y-(q.a.y+1.15),up=(GAMES[s.i].over||(()=>0))(b,q.a);let th=clamp(.42+d*.022,.42,.8);const V=t=>Math.sqrt(G*d*d/(2*Math.cos(t)**2*Math.max(.2,d*Math.tan(t)+h)));for(;up&&th<1.28;th+=.04){const X=up[0]/Math.cos(th)/V(th);if(b.y+Math.sin(th)*V(th)*X-G/2*X*X>up[1])break}const den=d*Math.tan(th)+h,v=Math.sqrt(G*d*d/(2*Math.cos(th)**2*Math.max(.2,den))),f=Math.atan2(q.a.z-b.z,q.a.x-b.x)+(rnd()-.5)*.03;b.vx=Math.cos(f)*Math.cos(th)*v;b.vz=Math.sin(f)*Math.cos(th)*v;b.vy=Math.sin(th)*v;s.thrown=1;s.to=q;s.wait=Math.min(s.wait,1.1);s.have=0;s.free=w.t;if(s.put&&!w.fruit)w.fruit=s.put;s.put=null;hear('pat',b.x,b.z,.4)}
function step(w,dt){const p=w.p;let s=w.stray;
 if(!s){for(let i=0;i<2;i++){const g=GAMES[i],t=w.t+(i?off:0),n=Math.floor(t/g.cyc),u=t-n*g.cyc,o=g.o;g.o=[n,u];if(!o||o[0]!==n||!(o[1]<g.u&&u>=g.u)||W.raining>.05||!near(w,g,60)||w.p.ride&&near(w,g,8))continue;if(chance(n,i*7.3)<g.rare&&g.miss(n,w)){begin(w,i,n);break}}return}
 const g=GAMES[s.i],b=s.b;s.t+=dt;b.a+=hyp(b.vx,b.vz)*dt/R;if(hyp(b.vx,b.vz)>.1)b.ax=Math.atan2(b.vz,b.vx);
 if(!near(w,g,75)||s.t>90||s.Q.some(q=>q.a.spot!=='stray:'+q.a.id||!w.people.includes(q.a)))return end(w);
 for(const q of s.Q)q.a.wait=5; // nobody wanders off meanwhile
 // the ball
 if(s.have){s.have+=dt;const c=Math.cos(p.f),z=Math.sin(p.f);let q=s.Q[0].a;for(const k of s.Q)if(hyp(k.a.x-p.x,k.a.z-p.z)<hyp(q.x-p.x,q.z-p.z))q=k.a;p.f+=wrap(Math.atan2(q.z-p.z,q.x-p.x)-p.f)*Math.min(1,dt*9);p.vx*=.8;p.vz*=.8;const u=s.have/THROW,l=clamp((u-.25)/.4,0,1);if(u<.35)p.land=Math.max(p.land||0,Math.sin(u/.35*Math.PI)*.9);const k=Math.min(1,dt*16);b.x+=(p.x+c*.34-b.x)*k;b.z+=(p.z+z*.34-b.z)*k;b.y+=(p.y+(u<.25?.3:.3+l*1.0)-b.y)*k;b.vx=b.vy=b.vz=0;if(u>=1)away(w)}
 else if(b.held){const a=b.held,c=Math.cos(a.f),z=Math.sin(a.f),run=a.sp>.5,T=.46,h=run?Math.abs(Math.sin(s.t/T*Math.PI)):1;const q=(s.dr||0);s.dr=run?s.t/T:0;if(run&&Math.floor(q)!==Math.floor(s.dr))hear('floor',b.x,b.z,.5);b.x=a.x+c*(run?.42:.34)-z*(run?.22:0);b.z=a.z+z*(run?.42:.34)+c*(run?.22:0);b.y=a.y+(run?R+.84*h:1.12)}
 else if(!b.rest){const o=W.BALL.fly(b,dt,{hoops:[]});if(o.floor)hear('floor',b.x,b.z,clamp(o.floor/5,.1,1));if(o.wall)hear('pat',b.x,b.z,clamp(o.wall/6,.1,.8));if(o.still)b.rest=true;const L=W.wet(b.x,b.z);if(b.y<-6||L!==null&&b.y<L)s.lost=true}
 // walking into it sends it on
 if(!s.have&&!b.held&&p.on&&p.sp>.5&&b.y<p.y+.5&&w.t-(s.free||-9)>.5){const X=b.x-p.x,Z=b.z-p.z,d=hyp(X,Z)||1e-3;if(d<.42&&X*p.vx+Z*p.vz>0){const v=p.sp*1.25+1.3,f=p.f+wrap(Math.atan2(Z,X)-p.f)*.35;b.vx=Math.cos(f)*v;b.vz=Math.sin(f)*v;b.vy=.9+p.sp*.25;b.rest=false;s.free=w.t;s.thrown=1;s.wait=Math.min(s.wait,1.6);hear('pat',b.x,b.z,.6)}}
 // one of them gets it: it comes to them, or they reach it
 if(!b.held&&!s.have&&(s.t>2.5||s.thrown))for(const q of s.Q){const a=q.a,d=hyp(b.x-a.x,b.z-a.z);if(d<(s.thrown?.95:.6)&&b.y<a.y+2.1&&b.y>a.y-.4&&!a.talk&&(s.thrown||q===s.who)){caught(w,q);break}}
 if(s.lost&&!b.held){caught(w,s.who||s.Q[0])}
 // who goes, and when
 if(!s.who&&!b.held&&(outside(g,b)||s.t>5)&&!s.have&&((s.wait-=dt)<0)){let bd=1e9;for(const q of s.Q){const d=hyp(q.a.x-b.x,q.a.z-b.z);if(d<bd){bd=d;s.who=q}}s.way=null}
 let all=true;for(const q of s.Q){const a=q.a;if(q===s.who&&!b.held&&!s.have){all=false;const inn=!outside(g,b),me=outside(g,a);if(s.thrown&&!b.rest&&hyp(b.vx,b.vz)>1.5){a.sp=0;turn(a,Math.atan2(b.z-a.z,b.x-a.x));continue}
   if(!s.way&&!inn&&!me)s.way=g.gate(b).slice();if(inn||me)s.way=[];const t=s.way&&s.way[0];if(t){if(walk(w,a,t[0],t[1],2.6,dt,.3)){s.way.shift();if(!s.way.length)s.way=null}}else walk(w,a,b.x,b.z,b.rest?1.9:2.8,dt,.45);continue}
  const home=hyp(a.x-q.x,a.z-q.z);if(home>.08){if(s.have&&!b.held){a.sp=0;turn(a,Math.atan2(p.z-a.z,p.x-a.x));all=false;continue}all=false;if(outside(g,a)){q.w=q.w||g.gate({x:a.x}).slice().reverse();const t=q.w[0];if(t&&a.z<t[1]-.4){walk(w,a,t[0],t[1],2,dt,.3);continue}if(q.w.length>1&&t){q.w.shift();continue}}
    if(a.z<(g.id==='dez'?9.2:23)-.1&&g.id==='dez'){walk(w,a,-55.1,9.4,2,dt,.3);continue}if(walk(w,a,q.x,q.z,2,dt,.07)){a.x=q.x;a.z=q.z}continue}
  a.sp=0;turn(a,b.held===a?q.f:Math.atan2(b.z-a.z,b.x-a.x))}
 // back to where they were: the next throw begins with whoever has it
 if(b.held&&all){const a=b.held;if(a.talk)return;const S=GAMES[s.i];if(s.i===0){const u=w.t%S.cyc;if(u<.06)end(w);return}
  if((s.last=(s.last||0)+dt)<.7)return;const keep=off,Q=s.Q;for(const q of Q)q.a.spot=q.spot;let ok=false;const n0=Math.ceil((w.t+off)/S.cyc);for(let k=0;k<24&&!ok;k++){off=(n0+k)*S.cyc+.01-w.t;const o=play({people:w.people,t:w.t+off});if(o&&o.who===a)ok=true}if(!ok)off=keep;end(w)}}
W.hoops=w=>w.stray&&w.stray.i===1?null:park(w,w.t);
W.STEPS.push(step);
W.FOCUS.push((w,try_)=>{const s=w.stray,p=w.p;if(!s||s.have||s.b.held||w.talk||p.sit||p.ride||w.play||root.HOOP&&w.balls&&root.HOOP.mine(w))return;const b=s.b;if(b.y<p.y+.7&&b.y>p.y-.5&&hyp(b.vx,b.vz)<4&&s.t>1&&w.t-(s.free||-9)>.6)try_('small',{label:'Throw it back',go:w=>{toss(w)}},b.x,p.y,b.z,1.35,-.6)});

/* ---------- the look and the sound of it ---------- */
W.LIVE.push(K=>{const{node,part,tb}=K,m=K.mat(true);let n=null,q=null;const arm=W.ARM;W.ARM=(w,ar,el,B,t,go)=>{if(arm)arm(w,ar,el,B,t,go);const s=w.stray,h=s&&s.have,k=s&&s.free!==undefined&&s.thrown?w.t-s.free:9;if(h){const u=h/THROW;if(u<.25){ar[0]=ar[1]=.35;el[0]=el[1]=.15}else{const l=clamp((u-.25)/.4,0,1);ar[0]=ar[1]=.6+l*.15;el[0]=el[1]=.5+l*1.05}}else if(k<.3&&s.to){const u=1-k/.3;ar[0]=ar[1]=.4+1.1*u;el[0]=el[1]=.15}};
 return w=>{const s=w.stray;if(!s){if(n)n.visible=false;return}if(!n){n=node(K.scene);q=node(n);q.add(part(m,G=>{const c=0xd98a3a,d=0x5a3420;for(const[y0,y1,a,b]of[[-.12,-.085,.05,.085],[-.085,-.03,.085,.116],[-.03,.03,.116,.116],[.03,.085,.116,.085],[.085,.12,.085,.05]])tb(G,y0,y1,a,a,b,b,c);tb(G,-.005,.005,.119,.119,.119,.119,d)}))}
  const b=s.b;n.visible=true;n.position.set(b.x,b.y,b.z);n.rotation.y=-b.ax;q.rotation.z=-b.a;K.litBy(m,b.x,Math.max(F0,b.y-1.2),b.z)}});
W.NOISE.push((w,dt,n,room,K)=>{while(heard.length){const[k,x,z,v]=heard.shift(),d=hyp(x-w.p.x,z-w.p.z);if(d>36)continue;const g=K.amp(Math.pow(1-d/38,1.6)*clamp(v,.08,1),K.out);if(k==='floor'){K.thud(g,n,145,.95,.12);K.puff(g,n,.03,.22,700)}else K.puff(g,n,.05,.8,900)}});
root.STRAY={GAMES,begin,end,step,toss,mine,off:()=>off};
})(typeof window!=='undefined'?window:globalThis);
