// A kite lies on The Hill, and one on each of two beaches. Pick it up, and if there's wind it goes up by itself; if there isn't much, run with it. It pulls after the wind, sinks in a lull, and lies down when you stop caring.
// The wind is the one you hear out there (noise_out.js) and comes from the sea. w.kite: yours: where it is, how it's going, how much line is out.
(function(root){
'use strict';
const W=root.WORLD,H=root.HANDS,{hear}=H,hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,wrap=a=>{a%=Math.PI*2;return a>Math.PI?a-Math.PI*2:a<-Math.PI?a+Math.PI*2:a},sin=Math.sin;
const LINE=24,LIFT=2.1; // meters of line, and the wind it takes to stay up (meters a second)
const HOME=[[-50,-575,40,0xd8483a,0xf0c04a],[300,162,20,0x3f7fa8,0xf1ece0],[-700,628,20,0xe0843a,0x5a4a8a]].map(([x,z,y,c,d],i)=>({x,z,y0:y,c,d,i}));
const ground=(x,z,y)=>{const g=root.SIM.floorAt(x,z,y,.1).y,v=W.wet(x,z);return v!==null&&v>g?v:g};
const wind=w=>{const f=W.VOX&&W.VOX.wind,g=f?f(w):.45+.25*sin(w.t*.23)+.18*sin(w.t*.61+1.7);return 1.2+g*5.2},from=w=>-Math.PI/2+sin(w.t*.021)*.35+sin(w.t*.13)*.12; // it blows toward the north, give or take
const hand=p=>[p.x+Math.cos(p.f)*.3,p.y+1.45,p.z+Math.sin(p.f)*.3];
function take(w,h){const p=w.p;h.out=1;w.kite={h,L:1.6,x:p.x,y:p.y+1.7,z:p.z,vx:0,vy:0,vz:0,in:0,t:0,fl:0,gust:0,lie:0};if(w.fruit)w.fruit=null}
function away(w){const k=w.kite;if(!k)return;k.h.out=0;w.kite=null}
W.STEPS.push((w,dt)=>{for(const h of HOME)if(h.y===undefined&&hyp(h.x-w.p.x,h.z-w.p.z)<90)h.y=ground(h.x,h.z,h.y0);
 const k=w.kite,p=w.p;if(!k)return;k.t+=dt;if(p.ride||p.sit||w.swim||w.talk&&k.L<3||W.room(p.x,p.y,p.z)||p.inn){if(!w.talk){away(w);return}}
 const U=wind(w),A=from(w),c=Math.cos(A),s=Math.sin(A);
 // the wind as the kite has it: the real one, less how you move
 const ax=c*U-p.vx,az=s*U-p.vz,V=hyp(ax,az),dx=ax/(V||1),dz=az/(V||1),h=hand(p);
 if(k.in){k.L=Math.max(1.2,k.L-dt*4.2);if(k.L<=1.6){away(w);return}}else if(V>LIFT*.8&&!k.lie)k.L=Math.min(LINE,k.L+dt*clamp((V-1.4)*.9,0,3.4));
 const lift=clamp((V-LIFT*.62)/(LIFT*1.25),0,1),e=lift*.84,L=k.L,wv=sin(w.t*.9+k.h.i)*.1+sin(w.t*.37)*.12,ca=Math.cos(wv),sa=sin(wv),X=dx*ca-dz*sa,Z=dz*ca+dx*sa,tx=h[0]+X*L*Math.cos(e),tz=h[2]+Z*L*Math.cos(e),ty=h[1]+L*sin(e)+sin(w.t*1.7)*.12*lift;
 const g=ground(k.x,k.z,k.y+1)+.12,stiff=1.1+lift*1.9;k.lie=k.y<g+.05&&lift<.12?1:0;
 if(lift>.02){k.vx+=((tx-k.x)*stiff-k.vx*1.9)*dt;k.vz+=((tz-k.z)*stiff-k.vz*1.9)*dt;k.vy+=((ty-k.y)*stiff*.9-k.vy*1.7-(1-lift)*1.6)*dt}else{k.vy+=(-2.6-k.vy*1.1)*dt;k.vx+=(c*U*.25-k.vx)*dt*.9;k.vz+=(s*U*.25-k.vz)*dt*.9}
 k.x+=k.vx*dt;k.y+=k.vy*dt;k.z+=k.vz*dt;const g2=ground(k.x,k.z,k.y+1)+.12;if(k.y<g2){if(k.vy<-1)hear('kitedown',k.x,k.z,1);k.y=g2;k.vy=Math.max(0,k.vy);k.vx*=1-Math.min(1,dt*5);k.vz*=1-Math.min(1,dt*5)}
 // the line is only so long
 {const ex=k.x-h[0],ey=k.y-h[1],ez=k.z-h[2],d=hyp(ex,ey,ez),M=L*1.02;k.taut=clamp(d/L,0,1);if(d>M){const q=M/d;k.x=h[0]+ex*q;k.y=Math.max(g2,h[1]+ey*q);k.z=h[2]+ez*q;const n=(k.vx*ex+k.vy*ey+k.vz*ez)/(d*d);if(n>0){k.vx-=n*ex;k.vy-=n*ey;k.vz-=n*ez}}}
 k.up=lift;k.V=V;k.fl-=dt;if(k.fl<0&&lift>.2){k.fl=.12+Math.random()*.5/(V*.3);hear('flap',k.x,k.z,clamp(V/7,.2,1))}
 if(p.sp<.35&&!w.talk)p.f+=wrap(Math.atan2(k.z-p.z,k.x-p.x)-p.f)*Math.min(1,dt*2.2);
 // standing there you look up at it, unless you're looking somewhere yourself
 const cs=H.cs;if(cs&&cs.man<=0&&L>6&&p.sp<.5){cs.pitch+=(-.24*lift-cs.pitch+.02)*Math.min(1,dt*.7);cs.yaw+=wrap(Math.atan2(k.z-p.z,k.x-p.x)-cs.yaw)*Math.min(1,dt*.5)}});
W.FOCUS.push((w,try_)=>{const p=w.p,k=w.kite;if(p.sit||w.play||w.swim)return;if(k){if(!k.in)try_('small',{label:'Reel it in',go:()=>{k.in=1;hear('reel',p.x,p.z,1)}},p.x,p.y,p.z,1,.9);else try_('small',{label:'Let it out',go:()=>{k.in=0}},p.x,p.y,p.z,1,.9);return}
 for(const h of HOME)if(!h.out&&h.y!==undefined&&hyp(h.x-p.x,h.z-p.z)<1.7)try_('small',{label:'Fly the kite',go:w=>take(w,h)},h.x,p.y,h.z,1.6,-.4)});
W.LIVE.push(K=>{const{THREE,node,part,tb,scene}=K,Q=[];const mk=h=>{const m=K.mat(true),R=node(scene),k=node(R);
  k.add(part(m,G=>{tb(G,-.72,.36,.012,.03,.012,.46,h.c);tb(G,.36,.74,.012,.46,.012,.03,h.d);tb(G,-.74,.76,.02,.012,.02,.012,0x8a6a48);tb(G,.35,.37,.02,.47,.02,.47,0x8a6a48)}));const T=[];for(let i=0;i<5;i++){const b=part(m,G=>{tb(G,-.07,.07,.012,.1-i*.01,.012,.03,i%2?h.d:h.c);tb(G,-.07,.07,.03,.012,.1-i*.01,.012,i%2?h.d:h.c)},false);R.add(b);T.push(b)}
  const reel=part(m,G=>{tb(G,-.07,.07,.035,.05,.035,.05,0xf1ece0);tb(G,-.1,-.07,.05,.065,.05,.065,0x8a6a48);tb(G,.07,.1,.05,.065,.05,.065,0x8a6a48)});scene.add(reel);
  const l=new THREE.Line(new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(new Float32Array(39),3)),new THREE.LineBasicMaterial({color:0xf6f0e2,transparent:true,opacity:.6}));l.frustumCulled=false;scene.add(l);return{h,m,R,k,T,l,reel,tp:T.map(()=>[0,0,0])}};
 return(w,t,dt)=>{const c=K.cam.position,p=w.p;for(const h of HOME){const o=Q[h.i],mine=w.kite&&w.kite.h===h,on=h.y!==undefined&&!K.sealed()&&(mine||!h.out&&hyp(h.x-c.x,h.z-c.z)<60);if(!on){if(o)o.R.visible=o.l.visible=o.reel.visible=false;continue}const q=o||(Q[h.i]=mk(h));q.R.visible=q.reel.visible=true;q.l.visible=mine;
   if(!mine){q.R.position.set(h.x,h.y+.05,h.z);q.k.rotation.set(0,.7,1.5,'YXZ');q.T.forEach((b,i)=>{b.position.set(.7+i*.22,.05-.04,-.5-i*.16*(i%2?1:.4));b.rotation.set(1.2,i,0)});q.reel.position.set(h.x-.7,h.y+.1,h.z+.3);q.reel.rotation.set(1.5,.4,0);K.litBy(q.m,h.x,h.y,h.z);continue}
   const k=w.kite,H0=hand(p),yaw=Math.atan2(k.z-H0[2],k.x-H0[0]);q.R.position.set(k.x,k.y,k.z);q.k.rotation.order='YXZ';const lie=k.lie?1.35:.5-.28*k.up;q.k.rotation.set(clamp(-(k.vx*-Math.sin(yaw)+k.vz*Math.cos(yaw))*.22,-.8,.8)+sin(t*2.3)*.05,-yaw,-lie);
   // the tail: each bow is drawn after the one before it
   let a=[k.x,k.y-.7,k.z];const wa=from(w);q.tp.forEach((b,i)=>{const to=[a[0]+Math.cos(wa)*.22*k.up+sin(t*3.1+i)*.05,a[1]-.34+(k.up*.12)*sin(t*4.3-i*.9),a[2]+Math.sin(wa)*.22*k.up+Math.cos(t*2.7+i)*.05];const e=1-Math.exp(-dt*(13-i));for(let j=0;j<3;j++)b[j]=Math.abs(b[j]-to[j])>4?to[j]:b[j]+(to[j]-b[j])*e;b[1]=Math.max(b[1],k.lie?k.y:-99);q.T[i].position.set(b[0]-k.x,b[1]-k.y,b[2]-k.z);q.T[i].rotation.set(sin(t*5+i)*.4,t*2+i,.3);a=b});
   const P=q.l.geometry.attributes.position,sag=(1-k.taut)*.35*k.L+.02*k.L;for(let i=0;i<13;i++){const u=i/12;P.setXYZ(i,lerp(H0[0],k.x,u),Math.max(lerp(H0[1],k.y,u)-sin(u*Math.PI)*sag,p.y-.05-(k.y<p.y?9:0)),lerp(H0[2],k.z,u))}P.needsUpdate=true;q.reel.position.set(p.x+Math.cos(p.f)*.3-Math.sin(p.f)*-.12,p.vis+1.08,p.z+Math.sin(p.f)*.3+Math.cos(p.f)*-.12);q.reel.rotation.set(0,-p.f,k.in?t*9:0);K.litBy(q.m,k.x,Math.min(k.y,p.y+2),k.z)}}});
// one hand up with the line, the other on the reel
W.LIVE.push(K=>{const arm=W.ARM;W.ARM=(w,ar,el,b,t,go,th,kn,y)=>{const v=arm?arm(w,ar,el,b,t,go,th,kn,y):undefined;if(w.kite&&!w.swim){const k=w.kite;ar[1]=1.75+sin(w.t*3)*.05*k.up-(w.p.sp>3?.3:0);el[1]=.55;ar[0]=.62;el[0]=1.25+(k.in?sin(w.t*9)*.25:0)}return v};return null});
const S=H.SOUND;S.flap=(g,n,v,K)=>K.puff(g,n,.05,.05*v,900+v*500,'bandpass',.9);S.flap.far=40;S.kitedown=(g,n,v,K)=>{K.puff(g,n,.12,.12,700,'bandpass',.8)};
root.KITE={HOME,take,away,wind,from,LINE};
})(typeof window!=='undefined'?window:globalThis);
