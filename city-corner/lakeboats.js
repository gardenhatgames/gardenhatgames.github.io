// The paddle boats on the park lake: the four that are hired out by the day, and two at the dock you can take out yourself. At night, when they're all in, any of the six.
// w.fleet: the boats, wherever they are. w.boat: the one you're in ({b: the boat, t, how: 'in' | 'on' | 'out'}). They all float by the same rules (float, bump); only who pedals is different.
// Nothing here ends, counts or costs anything, and nobody calls you back. While you're in one you're sitting (p.sit), so talking, looking and feeding the ducks work from there as from a bench.
(function(root){
'use strict';
const W=root.WORLD,{F0,BOX}=W,hyp=Math.hypot,PI=Math.PI,TAU=PI*2,clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,soft=t=>{t=clamp(t,0,1);return t*t*(3-2*t)},wrap=a=>{a%=TAU;return a>PI?a-TAU:a<-PI?a+TAU:a},rnd=Math.random;
W.LIVE=W.LIVE||[];W.NOISE=W.NOISE||[];W.STEPS=W.STEPS||[];W.FOCUS=W.FOCUS||[];W.LANDS=W.LANDS||[];
const WL=W.LAKEY;
/* The numbers to change first. push: how hard two feet push, walking and with Run (about 1.7 and 2.4 meters a second once it's going). turn: radians a second, lying still and under way */
const FEEL={push:.84,run:1.56,turn:[.5,.86],back:.5};
const HL=1.15,HW=.69,SX=-.35,SZ=.3,SIT=.3; // half a boat's length and width; where you sit in it, to the left of the lever, and how high

/* ---------- the lake ---------- the same curves park.js drew it with */
const lake=(x,z)=>{const a=Math.atan2((z-64)/17.5,(x-133)/21.5),k=hyp((x-133)/21.5,(z-64)/17.5);return k/(1+.09*Math.sin(3*a+1)+.05*Math.sin(5*a+.4))},isle=(x,z)=>hyp((x-138.5)/4.6,(z-61.5)/3.9);
const ring=(a,k)=>{const m=k*(1+.09*Math.sin(3*a+1)+.05*Math.sin(5*a+.4));return[133+21.5*m*Math.cos(a),64+17.5*m*Math.sin(a)]};
// the way round: a bit farther in where the dock and the boats at it stick out
const way=(a,r)=>ring(a,r-.17*Math.exp(-Math.pow(wrap(a-2.62)/.5,4)));
const EDGE=.968,ISLE=1.14,DOCK=[111.6,118.4,70.6,72.4];
// how far a point is into something hard, and which way is out: [depth, nx, nz], or null
function hard(x,z){let k=lake(x,z);if(k>EDGE){const e=.05,gx=(lake(x+e,z)-lake(x-e,z))/(2*e),gz=(lake(x,z+e)-lake(x,z-e))/(2*e),g=hyp(gx,gz)||1;return[(k-EDGE)/g,-gx/g,-gz/g]}
 k=isle(x,z);if(k<ISLE){const gx=(x-138.5)/21.16,gz=(z-61.5)/15.21,g=hyp(gx,gz)||1;return[(ISLE-k)*k/g,gx/g,gz/g]}
 const[a,b,c,d]=DOCK;if(x>a&&x<b&&z>c&&z<d){const q=[[b-x,1,0],[z-c,0,-1],[d-z,0,1]].sort((m,n)=>m[0]-n[0])[0];return q}return null}

/* ---------- the boats ---------- slot: where it's tied up, and which way it points there. The two that used to be painted at the dock are taken out here */
const old=BOX.filter(b=>b.x0>113.9&&b.x1<118.5&&(b.z0>68.7&&b.z1<70.1||b.z0>73.1&&b.z1<74.5)&&b.y1>WL+.1&&b.y1<WL+.27);
for(const b of old)BOX.splice(BOX.indexOf(b),1);W.BOATS=[];// view.js drew the four that went round. Now they're drawn below, all six the same way
// Marlon went straight across from the path, through the water, and stood under his own dock up to his chest. Now he comes along the bank and walks out on it
if(W.ADJ&&W.SPOTS.boatrope){const P=W.N,join=(m,n)=>{const d=hyp(P[m][0]-P[n][0],P[m][1]-P[n][1],P[m][2]-P[n][2]);W.LINK.push([m,n]);W.ADJ[m].push([n,d]);W.ADJ[n].push([m,d])};P.p_dk0=[111.1,F0,71.5];P.p_dk1=[113.2,F0+.01,71.5];W.ADJ.p_dk0=[];W.ADJ.p_dk1=[];join('p_rg5','p_dk0');join('p_dk0','p_dk1');W.SPOTS.boatdesk[0]='p_dk0';W.SPOTS.boatdock[0]=W.SPOTS.boatrope[0]='p_dk1'}
const N=x=>[x,70.6-HL-.09,PI/2],KINDS=[
 {c:0xf0c04a,slot:N(115.48),yours:1,pull:-.075},   // the yellow one pulls to the left
 {c:0xd9546a,slot:[DOCK[1]+HL+.09,71.5,PI],yours:1,squeak:1}, // and the red one squeaks
 {c:0x5fb0d0,slot:N(113.95)},{c:0xf1e6cb,slot:N(117.01)},{c:0x7fc08a,slot:[116.95,DOCK[3]+HW+.1,PI]},{c:0xe8823a,slot:N(118.54)}];
const OUTAT=i=>8.1+i*.45,HOME=i=>19.6-i*.4; // when each of the four goes out in the morning, and when it turns for home
const make=()=>KINDS.map((k,i)=>({i,k,c:k.c,x:k.slot[0],z:k.slot[1],f:k.slot[2],vx:0,vz:0,om:0,ph:i*1.3,cad:0,wh:0,roll:0,pit:0,dip:0,mode:'tied',at:k.slot,crew:false,a:0,wait:0,trail:[],hit:0,touch:-9,rev:0}));
const fleet=w=>w.fleet||(w.fleet=make());
const seat=(b,s=-1)=>{const c=Math.cos(b.f),n=Math.sin(b.f);return[b.x+c*SX-n*SZ*s,b.z+n*SX+c*SZ*s]};
const local=(b,x,z)=>{const c=Math.cos(b.f),s=Math.sin(b.f),dx=x-b.x,dz=z-b.z;return[dx*c+dz*s,dz*c-dx*s]};
const bob=(b,t)=>Math.sin(t*1.3+b.i*1.9)*.018-b.dip;

/* ---------- how a boat goes ---------- dir: where whoever is in it wants to go, k: how hard they pedal (0 to 1), run: with a will. back: backwards, on purpose */
function float(w,b,dt,o){const c=Math.cos(b.f),s=Math.sin(b.f);let u=b.vx*c+b.vz*s,v=b.vz*c-b.vx*s,want=0,push=0,cad=0;
 if(o&&o.k>.05){const d=wrap(o.dir-b.f),far=Math.abs(d);
  // the stick pulled straight back: it backs off first, for a moment, and then comes about
  if(!o.auto){if(far>2.35&&(b.rev>0||u<.55)){b.rev=(b.rev||0)+dt}else if(far<1.7)b.rev=0}
  const back=o.back||!o.auto&&b.rev>0&&b.rev<2.4;
  if(back){push=-FEEL.back*o.k;cad=-3.4*o.k;want=o.auto?clamp(wrap(o.dir+PI-b.f)*1.2,-.3,.3):0}
  else{push=(o.run?FEEL.run:FEEL.push)*o.k*Math.max(.3,Math.cos(Math.min(far,1.5)));cad=(o.run?7.4:5.3)*Math.sqrt(o.k);
   // the nose against something and the way you want to go beside or behind you: a few turns backward, and round
   if(b.jam>0){b.jam-=dt;push=-FEEL.back*o.k;cad=-3.4*o.k}else if(u<.12&&far>.6&&w.t-b.touch<.3){if((b.jam=(b.jam||0)-dt)<-.7)b.jam=1.5}else b.jam=0;want=clamp(d*1.7,-1,1)*lerp(FEEL.turn[0],FEEL.turn[1],clamp(Math.abs(u)/1.1,0,1))+(b.k.pull||0)}}
 else b.rev=0;
 const drag=q=>q*.12+q*Math.abs(q)*.22;u+=(push-drag(u))*dt;v-=v*Math.min(1,dt*(1.1+Math.abs(v)*2));
 // left alone it still moves a little: the lake does that
 const free=b.mode!=='tied'?1:0,wa=w.t*.017+b.i;u+=free*.009*Math.cos(wa*3-b.f)*dt;v+=free*.012*Math.sin(wa*3-b.f)*dt;
 b.om+=(want+free*.012*Math.sin(w.t*.23+b.i*2)-b.om)*(1-Math.exp(-dt*(want?2.3:.9)));
 b.vx=c*u-s*v;b.vz=s*u+c*v;b.x+=b.vx*dt;b.z+=b.vz*dt;b.f=wrap(b.f+b.om*dt);b.u=u;
 b.cad+=(cad-b.cad)*Math.min(1,dt*3.4);const p0=b.ph;b.ph+=b.cad*dt;b.wh+=(u*2.6+b.cad*.35)*dt;if(Math.floor(p0/PI)!==Math.floor(b.ph/PI)&&Math.abs(b.cad)>.8)hear('dip',b.x,b.z,Math.min(1,Math.abs(b.cad)/6)*(b.i===(w.boat&&w.boat.b.i)?1:.5),b.k.squeak&&Math.floor(b.ph/PI)%2===0);
 b.pit+=((push?push*.035:0)-b.pit)*Math.min(1,dt*2);b.roll+=(-b.om*u*.05+(b.lean||0)-b.roll)*Math.min(1,dt*2.4);b.dip+=(((w.boat&&w.boat.b===b&&w.boat.how==='on'||b.crew)?.022:0)-b.dip)*Math.min(1,dt*3);b.hit=Math.max(0,b.hit-dt)}
const RIM=[[HL,-.42],[HL,.42],[HL*.45,HW],[-HL*.35,HW],[-HL,.5],[-HL,-.5],[-HL*.35,-HW],[HL*.45,-HW],[HL,0],[-HL,0]],IN=.62;
const rim=b=>{const c=Math.cos(b.f),s=Math.sin(b.f);return RIM.map(([u,v])=>[c*u-s*v,s*u+c*v])};
function knock(b,r,n,d,give){b.x+=n[0]*d*give;b.z+=n[1]*d*give;const vx=b.vx-b.om*r[1],vz=b.vz+b.om*r[0],vn=vx*n[0]+vz*n[1];if(vn>=0)return 0;const q=r[0]*n[1]-r[1]*n[0],j=-1.12*vn/(1+q*q/IN);b.vx+=j*n[0];b.vz+=j*n[1];b.om+=q*j/IN;return-vn}
const thump=(b,v,k)=>{if(v>.16&&b.hit<=0){hear(k,b.x,b.z,Math.min(1,v));b.hit=.5}};
function shores(w,b){for(let n=0;n<2;n++)for(const r of rim(b)){const h=hard(b.x+r[0],b.z+r[1]);if(!h)continue;b.touch=w.t;thump(b,knock(b,r,[h[1],h[2]],h[0],.6),b.x+r[0]<118.6&&b.z+r[1]>70&&b.z+r[1]<73?'wood':'sand')}}
function bump(w,a,b){if(hyp(a.x-b.x,a.z-b.z)>HL*2+.3||w.boat&&w.boat.how==='rope'&&(w.boat.b===a?b:w.boat.b===b?a:0).mode==='tied')return;for(const[p,q]of[[a,b],[b,a]])for(const r of rim(p)){const[u,v]=local(q,p.x+r[0],p.z+r[1]);if(Math.abs(u)>=HL||Math.abs(v)>=HW)continue;a.touch=b.touch=w.t;const c=Math.cos(q.f),s=Math.sin(q.f),e=HL-Math.abs(u),g=HW-Math.abs(v);let n=e<g?[c*Math.sign(u||1),s*Math.sign(u||1)]:[-s*Math.sign(v||1),c*Math.sign(v||1)],d=Math.min(e,g);
 const V=[p.vx-q.vx,p.vz-q.vz],hit=-(V[0]*n[0]+V[1]*n[1]),fp=q.mode==='tied'&&p.mode!=='tied'?.85:p.mode==='tied'&&q.mode!=='tied'?.15:.5;p.x+=n[0]*d*fp;p.z+=n[1]*d*fp;q.x-=n[0]*d*(1-fp);q.z-=n[1]*d*(1-fp);
 if(hit>0){const j=hit*.56,t=(r[0]*n[1]-r[1]*n[0])*.25;p.vx+=n[0]*j*2*fp;p.vz+=n[1]*j*2*fp;q.vx-=n[0]*j*2*(1-fp);q.vz-=n[1]*j*2*(1-fp);p.om+=t*j;q.om-=t*j*.6;thump(p,hit,'boat')}}}
// tied up: the rope lets it move a little and brings it back
function tie(b,dt){const[x,z,f]=b.at,k=1-Math.exp(-dt*1.5);b.vx*=1-Math.min(1,dt*2.2);b.vz*=1-Math.min(1,dt*2.2);b.om*=1-Math.min(1,dt*2.2);b.vx+=(x-b.x)*dt*1.6;b.vz+=(z-b.z)*dt*1.6;b.om+=wrap(f-b.f)*dt*1.8;b.x+=(x-b.x)*k*.25;b.z+=(z-b.z)*k*.25;b.f=wrap(b.f+wrap(f-b.f)*k*.25)}

/* ---------- the four that are hired ---------- out in the morning, round and round with no hurry, in before it's dark. In the rain most of them make for the dock */
let eye=null;// where the camera is and which way it looks, when there is one
const seen=(w,x,z)=>{const p=w.p,d=hyp(x-p.x,z-p.z);if(d>75)return false;if(!eye)return d<45;const a=x-eye.x,b=z-eye.z;return a*eye.dx+b*eye.dz>-1.5||d<5};
const wants=(w,b)=>{const j=b.i-2,h=w.hour;return h>OUTAT(j)&&h<HOME(j)&&!(w.sky&&w.sky.r>.3&&j!==1)};
function put(w){for(const b of fleet(w)){if(w.boat&&w.boat.b===b)continue;const L=fleet(w);b.vx=b.vz=b.om=b.cad=b.rev=0;b.trail.length=0;const[x,z,f]=b.k.slot;Object.assign(b,{x,z,f,at:b.k.slot,mode:'tied',crew:false,wait:0});if(!b.k.yours&&wants(w,b)){const a=(b.i-2)*1.57+.4+w.hour*.6,[X,Z]=way(a,.68),[X2,Z2]=way(a+.1,.68);Object.assign(b,{x:X,z:Z,f:Math.atan2(Z2-Z,X2-X),mode:'out',crew:true,a})}}
 // not on top of you, if you're out there
 if(w.boat)for(const b of fleet(w))if(b.mode==='out'&&hyp(b.x-w.boat.b.x,b.z-w.boat.b.z)<4)Object.assign(b,{x:b.k.slot[0],z:b.k.slot[1],f:b.k.slot[2],mode:'tied',at:b.k.slot,crew:false})}
const THR=v=>v*.12+v*v*.22;// how hard for so many meters a second
function crew(w,b,dt){const me=w.boat&&w.boat.b,go=wants(w,b);let tx,tz,v=.52+.12*Math.sin(w.t*.05+b.i*2);
 if(b.mode==='tied'){if(!b.crew){if(go&&b.at===b.k.slot&&me!==b&&!seen(w,b.x,b.z)){b.crew=true;b.wait=3+rnd()*9}return null}
  // in for the day: they sit and talk a while, and get out when you're not looking
  if(!go){b.wait+=dt;if(b.wait>20&&!seen(w,b.x,b.z))b.crew=false;return null}
  if((b.wait-=dt)>0)return null;b.mode='leave';b.t=0;b.wait=0}
 if(b.mode==='leave'){b.t+=dt;const[X,Z,F]=b.k.slot,d=(b.x-X)*Math.cos(F)+(b.z-Z)*Math.sin(F);if(-d<(b.i===4?4.2:2.6)&&b.t<14)return{auto:1,back:1,dir:wrap(F+PI),k:.7};b.mode='out';b.a=Math.atan2((b.z-64)/17.5,(b.x-133)/21.5)}
 if(b.mode==='out'&&!go){b.mode='home';b.t=0}
 if(b.mode==='home'){if(go&&!b.near){b.mode='out'}const[X,Z,F]=b.k.slot,s4=b.i===4,ax=s4?X+5:X-Math.cos(F)*3.4,az=s4?Z+1.1:Z-Math.sin(F)*3.4,d=hyp(X-b.x,Z-b.z);v=.8;
  if(!b.near&&hyp(ax-b.x,az-b.z)<1.3)b.near=1;
  if(b.near){tx=X;tz=Z;v=clamp(d*.5,.22,.55);if(d<.75&&Math.abs(wrap(F-b.f))<.7){b.mode='tied';b.at=b.k.slot;b.near=0;b.wait=0;hear('wood',b.x,b.z,.3);return null}if((b.nt=(b.nt||0)+dt)>30){b.near=0;b.nt=0}}
  else{b.nt=0;const A=Math.atan2((az-64)/17.5,(ax-133)/21.5),a=Math.atan2((b.z-64)/17.5,(b.x-133)/21.5),q=wrap(A-a);if(Math.abs(q)<.34){tx=ax;tz=az}else[tx,tz]=way(a+Math.sign(q)*.2,.68)}}
 else{// round the lake: always toward a spot a little way ahead
  const a=Math.atan2((b.z-64)/17.5,(b.x-133)/21.5),r=.68+.07*Math.sin(w.t*.021+b.i*2.4);[tx,tz]=way(a+.17,r);const m=(w.t*.9+b.i*37)%64;if(m<9)v=0}// now and then they stop pedaling and look at something
 let dir=Math.atan2(tz-b.z,tx-b.x),k=THR(v)/FEEL.push;
 // somebody in the way: slower, and round them
 const to=dir,mind=(x,z,r)=>{const[u,q]=local(b,x,z);if(Math.abs(wrap(Math.atan2(z-b.z,x-b.x)-to))>1||u<-.4||u>4.8||Math.abs(q)>r)return;const n=1-u/4.8;k*=clamp((u-1.9)/2.2,.12,1);const side=q>0?-1:1,ok=(e=>{const X=b.x+Math.cos(b.f+e)*3,Z=b.z+Math.sin(b.f+e)*3;return!hard(X,Z)})(side*.8);dir=wrap(b.f+(ok?side:-side)*(.35+n*.8));k=Math.max(k,.09)};
 for(const o of fleet(w))if(o!==b&&!(o.mode==='tied'&&b.near))mind(o.x,o.z,1.7);const p=w.p;if(!w.boat&&p.y<WL-.2&&W.wet(p.x,p.z)!==null)mind(p.x,p.z,1.2);
 return{auto:1,dir,k:Math.min(1,k)}}

/* ---------- you ---------- */
const heard=[],hear=(k,x,z,v,o)=>{if(heard.length<14)heard.push([k,x,z,v,o])};
const BACK=[113.3,71.75];// if the page closes while you're out, you find yourself on the dock
// dry ground beside the boat to step out on: the dock first, or the bank, or the island
function land(w,b){const S=root.SIM,[sx,sz]=seat(b);let best=null,bs=9;for(let i=0;i<20;i++)for(const r of[1,1.4,1.8,2.2,2.6]){const a=i/20*TAU,x=sx+Math.cos(a)*r,z=sz+Math.sin(a)*r,g=S.floorAt(x,z,F0+.3,.1).y;if(g<F0-.05||g>F0+.12)continue;const dk=x>DOCK[0]&&x<DOCK[1]&&z>DOCK[2]&&z<DOCK[3];if(dk&&(z<DOCK[2]+.25||z>DOCK[3]-.25||x>DOCK[1]-.25))continue;
  if(w.fleet.some(q=>q!==b&&near(q,x,z)[2]<.25)||S.near(x,z).some(q=>q.y1>g+.3&&q.y0<g+1.5&&x>q.x0-.3&&x<q.x1+.3&&z>q.z0-.3&&z<q.z1+.3))continue;const s=r-(dk?.6:0)+(w.people.some(q=>hyp(q.x-x,q.z-z)<.5)?1.5:0);if(s<bs){bs=s;best=[x,z,g,dk]}}return best}
// its own place at the dock, when you're in front of it: from there the boat is pulled in by its rope, so that you needn't thread it between the others in the dark
const berth=(w,b)=>{const[x,z,f]=b.k.slot,d=hyp(b.x-x,b.z-z);if(d>3.1||Math.abs(wrap(b.f-f))>1.1||w.fleet.some(q=>q!==b&&hyp(q.x-x,q.z-z)<1))return null;return b.i===1?[117.6,71.5,F0+.01,1]:b.i===4?[117.3,71.9,F0+.01,1]:[Math.min(x+.3,118),71.1,F0+.01,1]};
const word=(w,L)=>{const a=w.people.find(q=>q.id==='marlon');if(!a||a.talk||w.chat||!/^boat/.test(a.spot||'')||hyp(a.x-w.p.x,a.z-w.p.z)>8||rnd()<.3)return;w.chat={who:['marlon'],lines:[['marlon',L[rnd()*L.length|0]]],i:0,t:3.6}};
const near=(b,x,z)=>{const[u,v]=local(b,x,z),a=clamp(u,-HL,HL),c=clamp(v,-HW,HW),k=Math.cos(b.f),s=Math.sin(b.f);return[b.x+k*a-s*c,b.z+s*a+k*c,hyp(u-a,v-c)]};
function getIn(w,b){const p=w.p,dock=p.y>F0-.1&&p.x<DOCK[1]+.2&&hyp(b.x-116.5,b.z-71.5)<5;w.boat={b,t:0,how:'in',x:p.x,y:p.y,z:p.z,f:p.f,push:b.mode==='tied'};b.mode='yours';b.rev=0;b.near=0;p.sit={x:p.x,z:p.z,y:p.y,f:b.f,h:SIT,bx:BACK[0],bz:BACK[1],row};p.vx=p.vz=p.vy=p.sp=0;p.on=true;p.car=null;hear('board',b.x,b.z,1);
 if(dock)word(w,b.k.pull?['That one pulls to the left. So do I.','Give it a bit of right. No, more than that.']:b.k.squeak?['That\'s the one that squeaks. You\'ll hear.','I oiled it. It likes the attention.']:['Push off from the post. Not from me.','Mind the ducks. They won\'t mind you.']);
 let old=true;try{old=!!localStorage.getItem('city-corner-boat');localStorage.setItem('city-corner-boat','1')}catch(e){}if(old||w.paddled){w.paddled=1;return}w.paddled=1;return root.document&&document.body.classList.contains('touch')?'Same thumb as walking':'Same keys as walking'}
function getOut(w){const o=w.boat,b=o&&o.b;let L=o&&(o.how==='on'||o.how==='rope')&&land(w,b);if(L&&!L[3]&&o.how==='on'&&berth(w,b))L=null;if(!L){if(o&&o.how==='on'&&berth(w,b)){o.how='rope';o.t=0;b.at=b.k.slot;b.rev=0}return}const p=w.p;Object.assign(o,{how:'out',t:0,x:p.x,y:p.vis,z:p.z,f:p.f,to:L});hear('board',b.x,b.z,.8);b.lean=0}
// off the side, into the water. Whatever is done about water elsewhere takes it from there
function hopOff(w){const o=w.boat,b=o.b,p=w.p,c=Math.cos(b.f),s=Math.sin(b.f),S=root.SIM;let x=0,z=0;for(const side of[-1,1]){x=b.x+c*SX-s*side*(HW+.5);z=b.z+s*SX+c*side*(HW+.5);if(W.wet(x,z)!==null&&!fleet(w).some(q=>q!==b&&near(q,x,z)[2]<.3))break}leave(w);Object.assign(p,{x,z,y:WL+.35,vy:3.4,on:false,sit:null,vx:b.vx,vz:b.vz,cut:true,air:0});b.roll+=.16;b.vx*=.6;b.vz*=.6;hear('board',b.x,b.z,.6)}
function leave(w){const o=w.boat;if(!o)return;const b=o.b;w.boat=null;b.lean=0;b.mode='left';b.wait=0;
 // against the dock it gets tied up: at its own place if that's near, or else where it lies
 const on=hyp(b.x-116,b.z-71.5)<5&&RIM.some(([u,v])=>{const c=Math.cos(b.f),s=Math.sin(b.f),x=b.x+c*u*1.35-s*v*1.5,z=b.z+s*u*1.35+c*v*1.5;return x>DOCK[0]&&x<DOCK[1]&&z>DOCK[2]&&z<DOCK[3]});if(on){const s=b.k.slot;b.mode='tied';b.at=hyp(s[0]-b.x,s[1]-b.z)<1.6&&Math.abs(wrap(s[2]-b.f))<1?s:[b.x,b.z,b.f]}}
// every step while you're in it: sim.js hands over what the thumb or the keys say
function row(w,mx,mz,jump,run,dt){const o=w.boat,p=w.p;if(!o||!p.sit||p.sit.row!==row){p.sit=null;return}const b=o.b,k=Math.min(1,hyp(mx,mz));o.t+=dt;o.in=null;p.vx=p.vz=p.vy=p.sp=0;p.on=true;
 if(o.how==='in'){if(o.t>.75){o.how='on';o.t=0;b.lean=-.03;b.roll-=.05;if(o.push)o.glide=1.5}return}
 if(o.how==='out')return;if(o.how==='rope'){tie(b,dt);const s=b.k.slot,d=hyp(s[0]-b.x,s[1]-b.z);if(d<.3||o.t>4.5){getOut(w);if(o.how==='rope'){o.how='on';o.t=0}}return}
 if(jump){land(w,b)||berth(w,b)?getOut(w):hopOff(w);return}
 // a foot against the dock, and it slides out
 if(o.glide>0){o.glide-=dt;const c=Math.cos(b.f),s=Math.sin(b.f);b.vx-=c*dt*.62;b.vz-=s*dt*.62;if(o.glide>.7)return}
 if(k>.05)o.in={dir:Math.atan2(mz,mx),k,run}}
function seatYou(w,dt){const o=w.boat,p=w.p;if(!o)return;const b=o.b,s=p.sit;if(!s||s.row!==row||p.ride){leave(w);return}const[x,z]=seat(b),y=WL+bob(b,w.t)-(b.roll||0)*-SZ;
 if(o.how==='in'){const u=soft(o.t/.75);p.x=lerp(o.x,x,u);p.z=lerp(o.z,z,u);p.vis=lerp(o.y,y,soft(o.t/.75*1.1-.1))+Math.sin(u*PI)*.12;p.f=wrap(o.f+wrap(b.f-o.f)*u);s.h=lerp(.775,SIT,soft((u-.45)/.55));o.up=1-soft((u-.4)/.6)}
 else if(o.how==='out'){const u=soft(o.t/.7),[X,Z,Y]=o.to,F=Math.atan2(Z-o.z,X-o.x);p.x=lerp(o.x,X,u);p.z=lerp(o.z,Z,u);p.vis=lerp(o.y,Y,u)+Math.sin(u*PI)*.14;p.f=wrap(o.f+wrap(F-o.f)*Math.min(1,u*1.6));s.h=lerp(SIT,.775,soft(u*1.9));o.up=soft(u*1.7);
  if(o.t>=.7){const dock=o.to[3];leave(w);p.sit=null;p.x=X;p.z=Z;p.y=p.vis=Y;p.on=true;b.roll+=.05;if(dock)word(w,['Dry?','Leave it there. I\'ll put it straight.','That was half an hour. Or it wasn\'t.','And? Is it still wet out there?']);return}}
 else{p.x=x;p.z=z;p.vis=y;p.f=b.f;s.h=SIT;o.up=0}
 p.y=o.how==='on'||o.how==='rope'?WL:Math.max(WL,p.vis);s.x=p.x;s.z=p.z;s.y=p.y;s.f=p.f}
/* the ducks get out of the way of a boat, in no great hurry */
const FAKE={position:{x:0,y:WL,z:0,set(){}},rotation:{x:0,y:0,z:0}};let dn=0;const settle=w=>{if(W.DUCK&&w.ducks&&++dn%5===0)for(let i=0;i<11;i++)if(!w.ducks[i].own)W.DUCK(w,i,FAKE)};
function ducks(w,b){const D=w.ducks;if(!D)return;const v=Math.abs(b.u||0);for(let i=0;i<Math.min(11,D.length);i++){const k=D[i];if(!k.wet)continue;const[u,q]=local(b,k.x,k.z),s=b.u<-.1?-1:1,in_=Math.abs(u)<HL+.22&&Math.abs(q)<HW+.2;if(!in_&&(v<.15||u*s<0||u*s>HL+.35+v*.7||Math.abs(q)>HW+.3||k.own==='come'&&v<.5))continue;if(!k.own){k.own='back';k.sp=0;k.life=20;k.t=0;k.eat=0}if(!(k.flee>.2)){k.flee=.45;k.fd=b.f+(q>0?1.2:-1.2)*(in_&&v<.15?1.3:1)*(s<0?-1:1)+(s<0?PI:0)}
  if(in_){const c=Math.cos(b.f),n=Math.sin(b.f),e=Math.sign(q||1)*Math.min(.03,HW+.2-Math.abs(q)),x=k.x-n*e,z=k.z+c*e;if(!hard(x,z)){k.x=x;k.z=z}}}}
let here=false;
W.STEPS.push((w,dt)=>{const L=fleet(w),p=w.p,on=hyp(p.x-133,p.z-64)<135;if(!w.marlon){w.marlon=1;const M=root.WORDS&&root.WORDS.TALK.marlon;if(M)M.hello=['Two in, if you want one. The yellow one pulls to the left. The red one squeaks.',...M.hello.slice(1)]}
 if(!on&&!w.boat){w.lakeOn=false;return}if(!w.lakeOn){w.lakeOn=true;put(w)}
 for(const b of L){const mine=w.boat&&w.boat.b===b;let o=mine?w.boat.in:null;if(!b.k.yours&&!mine&&b.mode!=='left')o=crew(w,b,dt);float(w,b,dt,o);if(b.mode==='tied')tie(b,dt);
  // left somewhere: it stays there as long as you're about, and later on somebody has brought it in
  if((b.mode==='left'||b.mode==='tied'&&b.at!==b.k.slot)&&!mine){b.wait+=dt;if(b.wait>40&&hyp(p.x-b.x,p.z-b.z)>45&&!seen(w,b.x,b.z)&&!seen(w,b.k.slot[0],b.k.slot[1])){const[x,z,f]=b.k.slot;Object.assign(b,{x,z,f,vx:0,vz:0,om:0,mode:'tied',at:b.k.slot,wait:0,crew:false});b.trail.length=0}}}
 for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)bump(w,L[i],L[j]);for(const b of L)shores(w,b);
 settle(w);for(const b of L){if(b.crew||w.boat&&w.boat.b===b)ducks(w,b);
  // where its tail has been, for the wake
  const T=b.trail,c=Math.cos(b.f),s=Math.sin(b.f),x=b.x-c*HL,z=b.z-s*HL,q=T[0];if((!q||hyp(q[0]-x,q[1]-z)>.34)&&b.u>.12)T.unshift([x,z,w.t,b.f,Math.min(1,b.u/1.6)]);while(T.length&&(T.length>26||w.t-T[T.length-1][2]>5.5))T.pop()}
 seatYou(w,dt)});
// what's solid about them for whoever walks or wades. Just higher than a duck will climb
W.LANDS.push({id:'boats',has:(x,z)=>x>110&&x<157&&z>44&&z<84,h:()=>null,near(x,z){const w=now;if(!w||!w.fleet)return EMPTY;const L=[];for(const b of w.fleet){if(w.boat&&w.boat.b===b||Math.abs(b.x-x)>3||Math.abs(b.z-z)>3)continue;L.push({x:b.x,z:b.z,hx:HL-.05,hz:HW-.04,c:Math.cos(b.f),s:Math.sin(b.f),y0:WL-.6,y1:WL+.456,nocam:1})}return L}});
let now=null;const EMPTY=[];W.STEPS.push(w=>{now=w});
W.FOCUS.push((w,try_)=>{const p=w.p,o=w.boat;if(o){if(o.how==='on'&&!(o.glide>0)&&hyp(o.b.vx,o.b.vz)<(o.in?.5:.8)){if(w.t-(o.lt??-9)>.2){o.lt=w.t;o.land=land(w,o.b);if(!o.land||!o.land[3])o.land=berth(w,o.b)||o.land}
  // along the bank the ducks are never far: with one close by it's the bread first, and once you've thrown some it's the way out
  if(o.land)try_('small',{label:'Get out',go:w=>{getOut(w)}},p.x,p.y,p.z,1,!o.land[3]&&w.t-(w.tossed??-99)>9&&(w.ducks||[]).some(k=>hyp(k.x-p.x,k.z-p.z)<6)?3:-1.1)}return}
 if(p.sit||p.ride||w.play||w.fold||w.skim||w.shot||w.pet||w.dog||p.x<108||p.x>158||p.z<44||p.z>84||w.stray&&w.stray.have)return;for(const b of fleet(w)){if(b.crew||b.mode==='yours')continue;const q=near(b,p.x,p.z);if(q[2]<1.15&&(p.y>F0-.4||p.y>WL-1.5))try_('small',{label:'Get in the boat',go:w=>getIn(w,b)},q[0],p.y,q[1],1.2,-.6)}});

/* ================= the look of it ================= */
const AX=.36,AY=.3,CR=.105,UP=.365,LEG=.42;// the pedals: where they turn, how long the cranks are; your hip and the length of half a leg
// two bones from the hip to the pedal: [thigh, knee]
function legs(ph){const dx=AX+Math.cos(ph)*CR-SX,dy=AY+.03+Math.sin(ph)*CR-UP,d=Math.min(LEG*2-.004,hyp(dx,dy)),e=Math.acos(clamp(d/(2*LEG),-1,1)),a=Math.atan2(dx,-dy);return[a+e,-2*e]}
W.LIVE.push(K=>{const{THREE,node,part,tb,dark}=K,SK=[0xe3b48f,0x6b4531,0xb97c56,0xf0cbb0,0x9a6544],TO=[0xc9503f,0xf1ece0,0x35506b,0xe8b84a,0x7a5f9a,0x4f8f6b],HA=[0x2b211d,0xb9b2aa,0x191516,0x8a4a2c],LE=[0x35373f,0x4a5a6a,0x8a7a5c],WOOD=0x8a6a4a,CREAM=0xf1e6cb;
 const who=(i,s)=>{const k=i*2+(s>0?1:0);return{k,sk:SK[(k*3)%5],h:.88+(k%3)*.07,t:TO[k%6],ha:HA[k%4],l:LE[k%3]}};
 function hull(b,m){const c=b.c,d=dark(c,.8);return part(m,G=>{
  for(const s of[-1,1]){tb(G,-.18,.06,HL-.2,.17,HL-.03,.21,d,{z:s*.47});tb(G,.06,.2,HL-.03,.21,HL-.06,.19,c,{z:s*.48});tb(G,.2,.225,HL-.1,.05,HL-.1,.05,CREAM,{z:s*.6})}
  tb(G,.02,.06,.72,.3,.72,.3,0x9a9f9c,{x:.12});tb(G,-.1,.02,.7,.26,.7,.28,d,{x:.12});// the floor your feet are over
  tb(G,.06,.34,.13,.62,.08,.52,c,{x:.95,tx:-.05});tb(G,.34,.37,.1,.55,.1,.55,CREAM,{x:.9});// the nose
  tb(G,.06,.3,.2,.6,.2,.6,d,{x:-.42});tb(G,.3,.345,.24,.62,.23,.61,CREAM,{x:-.4});tb(G,.36,.8,.035,.6,.03,.55,CREAM,{x:-.64,tx:-.08});tb(G,.44,.7,.012,.5,.012,.46,c,{x:-.625,tx:-.05});// the bench
  tb(G,.2,.4,.23,.36,.2,.34,c,{x:-.92});for(const s of[-1,1])tb(G,-.02,.3,.2,.02,.2,.02,d,{x:-.95,z:s*.33});// over the wheel
  for(const s of[-1,1])tb(G,.06,AY,.02,.03,.02,.03,0x7d878a,{x:AX,z:s*.09});
  tb(G,.37,.41,.07,.07,.09,.09,0xd8c39a,{x:.9,z:.3});tb(G,.37,.47,.035,.035,.03,.03,0xf5dfa6,{x:.94,z:-.36,glow:0xffd27a})})}
 const wheel=m=>part(m,G=>{for(let i=0;i<3;i++){const a=i*PI/3,c=Math.cos(a),s=Math.sin(a);// three flat boards through the middle, each made of a few pieces so that they can lie at an angle
   for(let j=-3;j<3;j++){const r=(j+.5)*.085;tb(G,s*r-.045,s*r+.045,.045,.29,.045,.29,j===-3||j===2?CREAM:WOOD,{x:c*r})}}});
 const cranks=m=>part(m,G=>{tb(G,-.018,.018,.018,.56,.018,.56,0x7d878a);for(const s of[-1,1])for(const e of[-1,1]){const z=s*SZ+e*.09;tb(G,-.015,.015,CR/2,.012,CR/2,.012,0x7d878a,{x:-e*CR/2,z:z-e*.045});tb(G,-.018,.018,.05,.045,.05,.045,0x2b2a31,{x:-e*CR,z})}});
 const lever=m=>part(m,G=>{tb(G,0,.44,.013,.013,.013,.013,0x7d878a,{tx:-.05});tb(G,.43,.5,.03,.03,.022,.022,0x2b2a31,{x:-.05})});
 function people(b,m){return part(m,G=>{for(const s of[-1,1]){const q=who(b.i,s),h=q.h,x=SX,z=s*SZ;tb(G,.345,.345+.52*h,.11,.17,.105,.19,q.t,{x,z,tx:-.03});tb(G,.36+.54*h,.36+.8*h,.1,.09,.11,.1,q.sk,{x:x-.01,z});tb(G,.36+.74*h,.36+.89*h,.12,.11,.1,.09,q.ha,{x:x-.02,z});tb(G,.36+.58*h,.36+.8*h,.05,.11,.05,.11,q.ha,{x:x-.11,z});
   if(s<0){tb(G,.345+.3*h,.345+.48*h,.05,.045,.05,.045,dark(q.t,.93),{x:x+.02,z:z+.2,tx:.0});tb(G,.345+.2*h,.345+.32*h,.17,.035,.17,.035,dark(q.t,.93),{x:x+.16,z:z+.2});tb(G,.35+.2*h,.35+.3*h,.04,.035,.04,.035,q.sk,{x:x+.36,z:z+.2})}else for(const e of[-1,1]){tb(G,.345+.16*h,.345+.48*h,.045,.042,.05,.045,dark(q.t,.93),{x:x+.03,z:z+e*.21});tb(G,.345+.06*h,.345+.17*h,.14,.034,.13,.034,q.sk,{x:x+.16,z:z+e*.17})}}})}
 const limb=(b,m,low,e)=>part(m,G=>{for(const s of[-1,1]){const q=who(b.i,s),z=s*SZ+e*.09;if(low){tb(G,-.35,.01,.045,.05,.055,.06,q.l,{z});tb(G,-.42,-.34,.1,.05,.065,.05,0x2f2a2a,{z,x:.035})}else tb(G,-.42,.03,.055,.06,.08,.08,q.l,{z})}},false);
 let B=null;const build=w=>{B=fleet(w).map(b=>{const m=K.mat(true),R=node(K.scene);R.rotation.order='YXZ';R.add(hull(b,m));const wh=node(R,-.95,.05,0);wh.add(wheel(m));const cr=node(R,AX,AY,0);cr.add(cranks(m));const lv=node(R,.02,.06,0);lv.add(lever(m));return{b,m,R,wh,cr,lv}})};
 const man=q=>{q.P=node(q.R);q.P.add(people(q.b,q.m));q.L=[-1,1].map(e=>{const a=node(q.P,SX,UP,0),k=node(a,0,-LEG,0);a.add(limb(q.b,q.m,0,e));k.add(limb(q.b,q.m,1,e));return[a,k]})};
 /* the wake: two lines that open out behind, and what the wheel stirs up between them. One piece for all the boats */
 const MAXP=7*26,wg=new THREE.BufferGeometry(),P=new Float32Array(MAXP*6*3),A=new Float32Array(MAXP*6),I=[];for(let n=0;n<MAXP-1;n++)for(let a=0;a<3;a++){const i=n*6+a*2;I.push(i,i+6,i+1,i+1,i+6,i+7)}wg.setAttribute('position',new THREE.BufferAttribute(P,3));wg.setAttribute('a',new THREE.BufferAttribute(A,1));wg.setIndex(I);
 const wm=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{c:{value:new THREE.Color()}},vertexShader:'attribute float a;varying float v;void main(){v=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying float v;uniform vec3 c;void main(){if(v<.004)discard;gl_FragColor=vec4(c,v);\n#include <colorspace_fragment>\n}'}),wk=new THREE.Mesh(wg,wm);wk.frustumCulled=false;wk.renderOrder=3;wk.visible=false;K.scene.add(wk);
 function wake(w){let n=0;const y=WL+.014;for(const q of B){const b=q.b,T=b.trail;if(!T.length||n+T.length+2>MAXP)continue;const c=Math.cos(b.f),s=Math.sin(b.f),live=b.u>.12,L=live?[[b.x-c*HL*.8,b.z-s*HL*.8,w.t,b.f,Math.min(1,b.u/1.6)],...T]:T;
   L.forEach(([x,z,t,f,v],i)=>{const g=w.t-t,X=-Math.sin(f),Z=Math.cos(f),fade=Math.max(0,1-g/5.5)*v*(i===L.length-1?0:1)*(live||i?1:0),o=.5+g*.2,wd=.03+g*.022,j=n*6;const put=(a,e0,e1,al)=>{const k=(j+a*2)*3;P[k]=x+X*e0;P[k+1]=y;P[k+2]=z+Z*e0;P[k+3]=x+X*e1;P[k+4]=y;P[k+5]=z+Z*e1;A[j+a*2]=A[j+a*2+1]=al};put(0,-o-wd,-o+wd,.42*fade*fade);put(1,o-wd,o+wd,.42*fade*fade);const r=.2+g*.05;put(2,-r,r,.3*fade*Math.max(0,1-g/2.2)*(.75+.25*Math.sin(i*2.4+t*3)));n++});
   for(let a=0;a<6;a++)A[(n-1)*6+a]=0;/* and a gap before the next boat's */if(n<MAXP){for(let a=0;a<6;a++){const k=(n*6+a)*3,l=((n-1)*6+a)*3;P[k]=P[l];P[k+1]=-50;P[k+2]=P[l+2];A[n*6+a]=0}n++}}
  wk.visible=n>1;if(!wk.visible)return;wg.setDrawRange(0,(n-1)*18);wg.attributes.position.needsUpdate=wg.attributes.a.needsUpdate=true;wm.uniforms.c.value.setScalar(1-.74*clamp(K.night(),0,1))}
 /* your own arms and legs. Put in at the first picture: whoever comes later (the watch, a hand for the dog) has the last word */
 let worn=false;const wear=()=>{worn=true;const arm=W.ARM;W.ARM=(w,ar,el,B,t,go,th,kn,y)=>{const r=arm?arm(w,ar,el,B,t,go,th,kn,y):undefined,o=w.boat;if(!o){if(B.bt){B.bt=0;B.ar[0].rotation.y=0}return r}B.bt=1;const u=o.up||0,ph=o.b.ph,lead=o.b.cad*.085;
  if(th)for(const i of[0,1]){const[a,k]=legs(ph+lead+(i?0:PI)),st=Math.sin((o.t/.7)*PI);th[i]=lerp(a,(i?1:-1)*.45*st,u);kn[i]=lerp(k,-.25-.5*st*(i?1:0),u)}
  const free=!w.fruit&&!(w.t-(w.tossed??-9)<.7)&&!(root.HOOP&&w.balls&&root.HOOP.mine(w));if(free){ar[1]=lerp(.72,.25,u);el[1]=lerp(.62,.3,u);B.ar[0].rotation.y=lerp(.42,0,u)}else B.ar[0].rotation.y=0;if(!w.cup){ar[0]=lerp(.42,-.2,u);el[0]=lerp(.8,.3,u)}return r}};
 let turn=0;
 return(w,t,dt)=>{if(!worn)wear();const c=K.cam.position,e=K.cam.matrixWorld.elements,l=hyp(e[8],e[10])||1;eye={x:c.x,z:c.z,dx:-e[8]/l,dz:-e[10]/l};
  const show=(w.p.x>70&&w.p.z>10||K.reach()>.3)&&hyp(w.p.x-133,w.p.z-64)<130&&!K.sealed();if(!show){if(B)for(const q of B)q.R.visible=false;wk.visible=false;return}if(!B)build(w);
  for(const q of B){const b=q.b,d=hyp(b.x-c.x,b.z-c.z,c.y),mine=w.boat&&w.boat.b===b,nr=d<24;q.R.visible=true;q.R.position.set(b.x,WL+bob(b,w.t),b.z);q.R.rotation.set(b.roll+Math.sin(w.t*.9+b.i*3)*.014,-b.f,b.pit+Math.sin(w.t*1.1+b.i)*.01);
   q.wh.visible=d<45;q.wh.rotation.z=-b.wh;q.cr.visible=q.lv.visible=nr;q.cr.rotation.z=b.ph;q.lv.rotation.x=lerp(q.lv.rotation.x,clamp(b.om*.55,-.4,.4),Math.min(1,dt*6));
   if(b.crew&&!q.P)man(q);if(q.P){q.P.visible=b.crew;if(b.crew&&nr||!q.set){q.set=1;q.L.forEach(([a,k],i)=>{const[h,n]=legs(b.ph+(i?0:PI));a.rotation.z=h;k.rotation.z=n})}}
   K.litBy(q.m,b.x,F0,b.z)}
  wake(w);
  // the camera comes round behind the boat, slowly, unless you're looking about
  const cs=K.camera(),o=w.boat;if(o&&o.how!=='out'){cs.idle=0;if(cs.man<=0&&!w.talk&&o.how==='on'&&!(o.glide>0)){const d=wrap(o.b.f-cs.yaw),v=o.b.u,on=o.in&&v>.2&&Math.abs(d)<2.7&&!(o.b.rev>0&&o.b.rev<2.4);turn+=((on?clamp(v/1.5,.25,1):0)-turn)*Math.min(1,dt*1.6);cs.yaw+=d*turn*(1-Math.exp(-dt*.95));cs.pitch+=(.23-cs.pitch)*(1-Math.exp(-dt*.7))}else turn=0}}});

/* ================= the sound of it ================= */
let lap=2;W.NOISE.push((w,dt,n,room,K)=>{const p=w.p;while(heard.length){const[k,x,z,v,o]=heard.shift(),d=hyp(x-p.x,z-p.z);if(d>26||room)continue;const g=K.amp(Math.pow(1-d/27,1.5)*.8,K.out);
 if(k==='dip'){K.puff(g,n,.3,.15*v,520,'lowpass',.6);K.puff(g,n+.05,.2,.07*v,1500+rnd()*500,'bandpass',.8);if(rnd()<.5)K.thud(g,n+.12+rnd()*.1,300+rnd()*160,.07*v,.05);if(o){const q=K.ac.createOscillator(),a=K.amp(0,g),f=1050+rnd()*60;q.type='triangle';q.frequency.setValueAtTime(f,n);q.frequency.linearRampToValueAtTime(f*1.16,n+.09);a.gain.setValueAtTime(0,n);a.gain.linearRampToValueAtTime(.035*v,n+.03);a.gain.exponentialRampToValueAtTime(.0006,n+.12);q.connect(a);q.start(n);q.stop(n+.14)}}
 else if(k==='board'){K.thud(g,n+.3,96,.4*v,.16);K.puff(g,n+.34,.4,.2*v,430,'lowpass',.6);K.thud(g,n+.62,240,.1*v,.06)}
 else if(k==='wood'){K.thud(g,n,118,.55*v,.12);K.thud(g,n,310,.25*v,.05)}else if(k==='boat'){K.thud(g,n,170,.5*v,.09);K.thud(g,n+.02,420,.18*v,.05)}else if(k==='sand')K.puff(g,n,.3,.16*v,900,'bandpass',.5)}
 if(w.boat&&(lap-=dt)<0){lap=1.3+rnd()*2.6;const g=K.amp(.8,K.out);K.puff(g,n,.22,.055,360,'lowpass',.8);if(rnd()<.6)K.thud(g,n+.09,210+rnd()*90,.05,.06)}});
root.LAKEBOATS={FEEL,KINDS,fleet,seat,local,hard,land,getIn,getOut,hopOff,legs,near,put,wants,HL,HW,taken:old.length};
})(typeof window!=='undefined'?window:globalThis);
