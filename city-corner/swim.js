// Swimming: where the water comes to your chest, or a drop goes into it, you lie down in it and swim. Breaststroke, or a crawl when you run. Stop and you tread water, and after a while you lie on your back.
// W.deep(x,z): how deep it is to somebody in it. Far out at sea the swell sets toward the land, a little more with every stroke, until it carries you as fast as you swim. w.swim: how you're doing it.
(function(root){
'use strict';
const W=root.WORLD,H=root.HANDS,{hear}=H,A=root.LAND,hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,wrap=a=>{a%=Math.PI*2;return a>Math.PI?a-Math.PI*2:a<-Math.PI?a+Math.PI*2:a},soft=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
const FEEL={slow:1.05,fast:1.95,turn:2.6,at:.72,sit:.75}; // meters a second, breaststroke and crawl. at: how deep it has to be. sit: how far under the water your feet count as being
const sea=(x,z)=>z>A.shoreZ(x)-40||x<A.estW(z)+60;
// how deep: on ground that slopes, as deep as it looks. In the lake, the river and the harbor the bed is drawn near under the water, and it's deeper than it looks
function deep(x,z){const y=W.wet(x,z);if(y===null)return 0;const g=root.SIM.floorAt(x,z,y+.02,.1);if(g.y<-8)return 9;const d=y-g.y;return d>=FEEL.at&&(g.b||!sea(x,z))?Math.max(d,2.2):d}
W.deep=deep;
// the harbor's mouth is open water: nothing holds you there any more
let open=false;const mouth=()=>{open=true;const N=root.SIM.near;for(let x=20;x<47;x+=1)for(const z of[161.9,162.2])for(let L=N(x,z),i=L.length-1;i>=0;i--){const b=L[i];if(b.hide&&b.x0===20&&b.x1===47&&b.z0===162)L.splice(i,1)}};
function drift(x,z){let vx=0,vz=0;const R=W.RIVER;if(x>R.x0-1&&x<R.x1+1&&z>-88&&z<118)vz=.22;else if(z<=-88&&z>-1840&&x>30&&x<330){const u=A.riverAt(z+4)-A.riverAt(z-4),l=hyp(u,8);vx=u/l*.28;vz=8/l*.28}
 const s=z-A.shoreZ(x);if(s>140&&x>A.estW(z)-400)vz-=2.1*soft((s-140)/170);return[vx,vz]}
function begin(w,vy){const p=w.p,wy=W.wet(p.x,p.z);w.swim={k:'swim',ph:0,still:0,back:0,u:0,wy,vy:clamp(vy||0,-6,0),arm:0,bob:0};if(w.fruit)w.fruit=null;if(vy<-1.5){const v=clamp(-vy/9,.3,1);w.ev.push({k:'splash',v:-vy,x:p.x,z:p.z});H.ring(w,p.x,wy,p.z,1.4);H.ring(w,p.x,wy,p.z,2);H.spray(w,p.x,wy,p.z,1+v,12)}else hear('stroke',p.x,p.z,.8);p.on=true;p.car=null;p.wade=0;if(!(vy<-1.5))drop(w)}
function end(w){const p=w.p;w.swim=null;p.low=undefined;p.vy=0}
// something to climb out on, right in front of you
function ledge(w,wy){const p=w.p,S=root.SIM;for(const e of[0,.4,-.4])for(let d=.45;d<1.15;d+=.15){const x=p.x+Math.cos(p.f+e)*(d+.3),z=p.z+Math.sin(p.f+e)*(d+.3),g=S.floorAt(x,z,wy+1.2,.1).y;if(g<wy+.04)continue;const o=W.wet(x,z);if(o!==null&&g<o)continue;if(S.fits(x,g,z)!==null)return{x,y:g,z,f:p.f+e}}return null}
W.TAKES.push((w,inp,dt,solve)=>{const p=w.p;let k=w.swim;if(p.ride||p.sit||p.inn){if(k)end(w);return false}
 if(!k){const wy=W.wet(p.x,p.z);if(wy===null||p.y>wy-.45)return false;const d=deep(p.x,p.z);if(d<FEEL.at||p.y<wy-9)return false;const m=hyp(inp.mx||0,inp.mz||0);if(p.on&&d<1.2&&(m<.3||w.talk))return false;if(p.on&&d<1.2){w.lay=(w.lay||0)+dt;if(w.lay<.3)return false}w.lay=0;begin(w,p.on?0:p.vy);k=w.swim}
 const jd=inp.jump&&!p.jh;p.jh=!!inp.jump;p.jb=0;p.coy=0;p.land=0;p.wade=1;p.on=true;p.car=null;
 if(k.up){const u=k.up;u.t+=dt/.75;const a=soft(u.t*1.5),b=soft((u.t-.35)/.65);p.y=lerp(u.y0,u.y,a);p.x=lerp(u.x0,u.x,b);p.z=lerp(u.z0,u.z,b);p.vis=p.y;p.vx=p.vz=0;p.sp=0;p.f+=wrap(u.f-p.f)*Math.min(1,dt*8);if(u.t>=1){end(w);p.y=p.vis=u.y;p.on=true;w.ev.push({k:'land',v:2,x:p.x,z:p.z})}return true}
 let mx=inp.mx||0,mz=inp.mz||0,m=hyp(mx,mz);if(m>1){mx/=m;mz/=m;m=1}if(w.talk)mx=mz=m=0;const go=m>.12,fast=go&&inp.run&&m>.6;
 k.still=go?0:k.still+dt;k.fast=lerp(k.fast||0,fast?1:0,Math.min(1,dt*2.5));k.go=lerp(k.go||0,go?1:0,Math.min(1,dt*3));k.back+=clamp((k.still>7&&!w.talk?1:0)-k.back,-dt*1.1,dt*.45);
 if(go){const want=Math.atan2(mz,mx),d=wrap(want-p.f);p.f=wrap(p.f+clamp(d,-FEEL.turn*dt,FEEL.turn*dt))}
 // each stroke carries you, and between two you glide
 const T=lerp(1.75,1.25,k.fast),o=k.ph;k.ph=(k.ph+dt/(go?T:2.6))%1;const push=k.fast>.5?.86+.28*Math.abs(Math.sin(k.ph*Math.PI*2)):.55+.95*Math.pow(Math.max(0,Math.sin((k.ph-.3)*Math.PI*2)),1),top=lerp(FEEL.slow,FEEL.fast,k.fast)*m*push,c=Math.cos(p.f),s=Math.sin(p.f),[dx,dz]=drift(p.x,p.z);
 k.v=(k.v||0)+(top-(k.v||0))*Math.min(1,dt*(go?2.2:.9));if(k.v0===undefined){k.v=clamp(p.vx*c+p.vz*s,-.5,1.4);k.v0=1}
 const ox=p.x,oz=p.z;p.vx=c*k.v+dx;p.vz=s*k.v+dz;p.x+=p.vx*dt;p.z+=p.vz*dt;const qx=p.x,qz=p.z;
 const wy=W.wet(p.x,p.z),y0=p.y;if(wy!==null)k.wy=wy;p.y=k.wy-FEEL.sit;p.vy=0;solve(p,w.solid,w);
 for(const b of W.BOATS||[]){if(!W.boatAt||Math.abs(p.x-133)>30)break;const[x,z]=W.boatAt(b,w.t),ex=p.x-x,ez=p.z-z,e=hyp(ex,ez);if(e<1.35&&e>1e-3){p.x+=ex/e*(1.35-e);p.z+=ez/e*(1.35-e)}}
 for(const b of W.ENDS)if(b.r===undefined||p.x>b.r[0]&&p.x<b.r[1]&&p.z>b.r[2]&&p.z<b.r[3])if((p[b.ax]-b.at)*b.s>0)p[b.ax]=b.at;
 // up and down: how you went in, and the swell
 const out=Math.max(0,p.z-A.shoreZ(p.x)),sw=sea(p.x,p.z)?.02+.05*clamp(out/200,0,1):.012;k.dip=(k.dip||0);k.vy+=(-k.dip*22-k.vy*4.2)*dt;k.dip+=k.vy*dt;if(k.y0===undefined){k.dip=clamp(y0-p.y,-.6,.7);k.y0=1}k.bob=Math.sin(w.t*1.15+p.x*.2)*sw+Math.sin(w.t*.71+p.z*.13)*sw*.6;
 p.vis=p.y+k.dip*.35+k.bob*.5;p.low=k.wy+.24;const went=hyp(p.x-ox,p.z-oz)/dt;p.sp=Math.min(went,k.v);if(hyp(p.x-qx,p.z-qz)>.4*k.v*dt)k.v*=.9;
 const cross=q=>o<q&&k.ph>=q||o>k.ph&&(q>o||q<=k.ph);if(go){const hx=p.x+c*.7,hz=p.z+s*.7;if(k.fast>.5){if(cross(.02)||cross(.52)){const e=cross(.02)?.28:-.28;hear('stroke',hx,hz,1);H.ring(w,hx-s*e,k.wy,hz+c*e,.7);H.spray(w,hx-s*e,k.wy,hz+c*e,.45,3)}}else{if(cross(.3)){hear('stroke',hx,hz,.7);H.ring(w,hx,k.wy,hz,1)}if(cross(.72)){hear('kick',p.x,p.z,1);H.ring(w,p.x-c*.7,k.wy,p.z-s*.7,.8)}}}else if(cross(.5)){hear('lap',p.x,p.z,1);H.ring(w,p.x,k.wy,p.z,.9)}
 if(jd&&!w.talk){const q=ledge(w,k.wy);if(q){k.up=Object.assign(q,{t:0,x0:p.x,y0:p.y,z0:p.z});hear('out',p.x,p.z,1);H.spray(w,p.x,k.wy,p.z,.6,6);return true}if(k.dip<.1){k.vy=2.4;hear('kick',p.x,p.z,1.5);H.spray(w,p.x,k.wy,p.z,.7,6)}}
 // ground under you again
 const d=wy===null?0:deep(p.x,p.z);if(wy===null||d<FEEL.at-.06||d<1.2&&k.still>.6){const g=root.SIM.floorAt(p.x,p.z,p.y+.42,.12,w.solid).y;end(w);if(g>p.y-1.1)p.y=g;p.on=true;p.vx=c*k.v;p.vz=s*k.v;w.lay=-.4;hear('stroke',p.x,p.z,.6);return true}
 return true});
/* ---------- how it looks ---------- hips: how far under the water. Everything is worked out for the hips and turned back to where the feet are */
const V={ar:[0,0],el:[0,0],th:[0,0],kn:[0,0],ax:[0,0],lx:[0,0]},mix=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t));
H.BODY.push((w,t)=>{const k=w.swim,p=w.p;if(!k)return null;if(k.up){const u=k.up.t,a=soft(u*1.6);return{f:0,y:-(1-a)*.45,tilt:-.35*(1-soft((u-.5)*2)),r:11,ar:[lerp(1.7,.25,a),lerp(1.7,.25,a)],el:[.5,.5],th:[u>.35&&u<.85?1.25:.1,.05],kn:[u>.35&&u<.85?-1.5:-.1,-.1],head:.1,blob:0}}
 const f=k.ph,g=k.go,b=soft(k.back),TAU=Math.PI*2;
 // breaststroke: arms ahead, round and in; the legs come up and kick as the arms go forward again
 const pull=soft(f/.3)*(1-soft((f-.38)/.24)),leg=soft((f-.3)/.25)*(1-soft((f-.6)/.14)),kick=Math.max(0,Math.sin((f-.6)/.25*Math.PI))*(f>.6&&f<.85?1:0);
 let S={tilt:-1.2+pull*.14,hip:-.2+pull*.03,ar:[2.85-pull*1.25,2.85-pull*1.25],el:[.1+pull*1.1,.1+pull*1.1],ax:[.12+pull*.75,.12+pull*.75],th:[leg*1.15,leg*1.15],kn:[-leg*1.9,-leg*1.9],lx:[leg*.45+kick*.4,leg*.45+kick*.4],head:.95+pull*.1,turn:0};
 if(k.fast>.01){const a0=Math.PI-f*TAU,wr=a=>a<-Math.PI?a+TAU:a,a1=wr(a0-Math.PI),e=a=>a<0?1.15*Math.sin(-a):.25,fl=Math.sin(t*13)*.2;const C={tilt:-1.42,hip:-.13,ar:[a0,a1],el:[e(a0),e(a1)],ax:[.12,.12],th:[fl,-fl],kn:[-.12-Math.max(0,-fl),-.12-Math.max(0,fl)],lx:[0,0],head:.62,turn:Math.sin(f*TAU)*.42};const q=k.fast;S={tilt:lerp(S.tilt,C.tilt,q),hip:lerp(S.hip,C.hip,q),ar:q>.5?C.ar:S.ar,el:mix(S.el,C.el,q),ax:mix(S.ax,C.ax,q),th:mix(S.th,C.th,q),kn:mix(S.kn,C.kn,q),lx:mix(S.lx,C.lx,q),head:lerp(S.head,C.head,q),turn:C.turn*q}}
 if(g<.99){const u=t*2.6,sc=Math.sin(u)*.22,T_={tilt:-.12,hip:-.6,ar:[1.0+sc*.4,1.0-sc*.4],el:[.75,.75],ax:[.75+sc,.75-sc*-1],th:[.55+Math.sin(u)*.35,.55-Math.sin(u)*.35],kn:[-.75+Math.cos(u)*.35,-.75-Math.cos(u)*.35],lx:[.22,.22],head:.06,turn:0},L={tilt:1.5,hip:-.13,ar:[.25,.25],el:[.12,.12],ax:[1.05+Math.sin(t*.8)*.1,1.05+Math.sin(t*.8)*.1],th:[.06+Math.sin(t*1.1)*.05,.06-Math.sin(t*1.1)*.05],kn:[-.12,-.12],lx:[.1,.1],head:-.12,turn:0};
  const M={};for(const n in T_)M[n]=Array.isArray(T_[n])?mix(T_[n],L[n],b):lerp(T_[n],L[n],b);if(b>0&&b<1)M.hip-=Math.sin(b*Math.PI)*.12;for(const n in M)S[n]=Array.isArray(M[n])?(n==='ar'&&k.fast>.5?S[n]:mix(M[n],S[n],g)):lerp(M[n],S[n],g)}
 const hipY=k.wy+S.hip+k.dip+k.bob,a=S.tilt,ahead=.38*Math.max(0,-Math.sin(a));
 return{f:Math.sin(a)*.86-ahead,y:hipY-Math.cos(a)*.86-p.vis,tilt:a,r:g>.6?9:5,hard:k.fast>.5,ar:S.ar,el:S.el,ax:S.ax,th:S.th,kn:S.kn,lx:S.lx,head:S.head,turn:S.turn,lean:0,blob:0}});
/* ---------- the pack ---------- it stays on the shore where you went in, and you put it on again when you come by. Too far off, or in from a height, you've simply got it with you */
let dry=null;W.STEPS.push(w=>{const p=w.p;if(!w.swim&&p.on&&!p.car&&!p.ride&&!p.sit&&W.wet(p.x,p.z)===null)dry=[p.x,p.y,p.z,p.f];const k=w.pack;if(k&&!w.swim){const d=hyp(k.x-p.x,k.z-p.z);if(d<1&&Math.abs(k.y-p.y)<1.2||d>80||p.ride){w.pack=null;if(d<=80)hear('scuff',p.x,p.z,.6)}}});
const drop=w=>{const p=w.p;if(w.pack||!dry||hyp(dry[0]-p.x,dry[2]-p.z)>16)return;w.pack={x:dry[0],y:dry[1],z:dry[2],f:dry[3]}};
W.LIVE.push(K=>{let M=null,m=null;return w=>{const k=w.pack,B=H.me,g=B&&B.T.children.find(o=>o.isMesh),n=g&&g.geometry.index.count;if(g)g.geometry.setDrawRange(0,k?n-144:Infinity);if(!k){if(M)M.visible=false;return}if(!M){m=K.mat(true);M=K.part(m,G=>{const c=0xd8694a;K.tb(G,0,.36,.075,.14,.06,.12,c);K.tb(G,.04,.18,.03,.1,.025,.09,K.dark(c,.82),{x:-.085})});K.scene.add(M)}M.visible=!K.sealed()&&hyp(k.x-K.cam.position.x,k.z-K.cam.position.z)<60;M.position.set(k.x,k.y,k.z);M.rotation.set(0,-k.f+.6,.12);K.litBy(m,k.x,k.y,k.z)}});
W.STEPS.push(w=>{if(!open)mouth();if(w.swim&&w.wrist)w.wrist.up=false});
root.SWIM={FEEL,deep,drift,begin,end,ledge,sea};
})(typeof window!=='undefined'?window:globalThis);
