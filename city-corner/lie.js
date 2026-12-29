// Lying down on the grass, wherever there's grass and room for it: in the park, on a lawn, out in the fields. You look up. Walk to get up again.
// w.p.sit is {id:'grass',lie:1,...} meanwhile, so everything that knows about sitting knows about this. W.GREEN(x,y,z): is it grass there (view.js's own picture of the ground is asked, so it's what you see that counts).
(function(root){
'use strict';
const W=root.WORLD,hyp=Math.hypot,TAU=Math.PI*2,clamp=(v,a,b)=>v<a?a:v>b?b:v,wrap=a=>{a%=TAU;return a>Math.PI?a-TAU:a<-Math.PI?a+TAU:a},soft=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
W.LIVE=W.LIVE||[];W.NOISE=W.NOISE||[];W.STEPS=W.STEPS||[];W.FOCUS=W.FOCUS||[];
const LONG=1.68,DOWN=1.15,heard=[];
const green=c=>{const r=c>>16&255,g=c>>8&255,b=c&255;return g>=r*.98&&b<g*.8};
W.GREEN=W.GREEN||((x,y,z)=>{const S=root.SIM,q=S.floorAt(x,z,y+.2,.02),b=q.who||q.b;if(b&&b.c!==undefined)return green(b.c);return S.near(x,z).some(b=>b.y1>y-.1&&b.y1<y+.1&&x>b.x0&&x<b.x1&&z>b.z0&&z<b.z1&&green(b.c))});
// which way there's room to lie: your feet stay where they are, and your head goes out behind
function room(p){const S=root.SIM;for(const a of[0,.5,-.5,1,-1,1.57,-1.57,2.3,-2.3,3.14]){const f=p.f+a,c=-Math.cos(f),s=-Math.sin(f);let ok=true,y1=p.y;for(const r of[.55,1.1,LONG]){const x=p.x+c*r,z=p.z+s*r,g=S.floorAt(x,z,p.y+.4,.05).y;if(Math.abs(g-p.y)>.12+r*.22||S.fits(x,g,z)===null||W.wet(x,z)!==null){ok=false;break}y1=g}if(ok&&W.GREEN(p.x+c*LONG,y1,p.z+s*LONG)&&W.GREEN(p.x+c*.8,p.y+(y1-p.y)*.5,p.z+s*.8))return{f,up:Math.atan2(y1-p.y,LONG)}}return null}
function down(w,q){const p=w.p;p.sit={id:'grass',lie:1,x:p.x,z:p.z,y:p.y,h:0,f:q.f,bx:p.x,bz:p.z,up:q.up,t:0};p.f=q.f;p.vx=p.vz=p.sp=0;heard.push('down');const s=!w.lain;w.lain=1;return s?'Move to get up again':undefined}
W.STEPS.push((w,dt)=>{const s=w.p.sit;if(s&&s.lie)s.t+=dt;w.lying=s&&s.lie?s:null});
W.FOCUS.push((w,try_)=>{const p=w.p;if(p.sit||!p.on||p.ride||p.car||w.talk||w.play||w.skim||w.fold||w.shot||p.sp>.15||w.stray&&w.stray.have||w.sky&&w.sky.r>.1)return;
 const k=w.lieAt;if(!k||hyp(k.x-p.x,k.z-p.z)>.25)w.lieAt={x:p.x,z:p.z,t:w.t};else if(w.t-k.t>1.1){if(k.q===undefined)k.q=!W.room(p.x,p.y+.1,p.z)&&W.wet(p.x,p.z)===null&&W.GREEN(p.x,p.y,p.z)?room(p):null;if(k.q)try_('small',{label:'Lie down',go:w=>down(w,k.q)},p.x+Math.cos(p.f)*.5,p.y,p.z+Math.sin(p.f)*.5,1.2,1.5)}});

/* ---------- the look of it ---------- */
W.LIVE.push(K=>{const{THREE}=K,ray=new THREE.Raycaster(),dn=new THREE.Vector3(0,-1,0),o=new THREE.Vector3(),c=new THREE.Vector3(),e=new THREE.Euler(0,0,0,'YXZ'),q=new THREE.Quaternion(),at=new THREE.Vector3();
 const mine=W.GREEN;W.GREEN=(x,y,z)=>{o.set(x,y+.35,z);ray.set(o,dn);ray.far=.7;const L=[];K.scene.traverseVisible(m=>{if(!m.isMesh||m.isInstancedMesh||m.isSkinnedMesh)return;const g=m.geometry,C=g&&g.attributes.color;if(!C)return;if(!g.boundingSphere)g.computeBoundingSphere();c.copy(g.boundingSphere.center).applyMatrix4(m.matrixWorld);if(hyp(c.x-x,c.z-z)<g.boundingSphere.radius*m.matrixWorld.getMaxScaleOnAxis()+.1)L.push(m)});
  const h=ray.intersectObjects(L,false)[0];if(!h||!h.face)return mine(x,y,z);const C=h.object.geometry.attributes.color,i=h.face.a,v=k=>Math.pow(Math.max(0,k),1/2.2);const r=v(C.getX(i)),g=v(C.getY(i)),b=v(C.getZ(i));return g>=r*.97&&b<g*.84};
 const arm=W.ARM;W.ARM=(w,ar,el,B,t,go,th,kn,y)=>{let v=arm&&arm(w,ar,el,B,t,go,th,kn,y);const s=w.p.sit;if(!s||!s.lie){if(B.lieO){B.lieO=0;B.R.rotation.z=0;B.H.position.y=.4}return v}B.lieO=1;if(!th)return v;
  const u=soft(s.t/DOWN),m=Math.sin(Math.min(1,s.t/DOWN)*Math.PI);
  // first the knees, then the back; one leg stays up, and the hands go under the head
  B.R.rotation.z=(Math.PI/2+s.up)*u;B.R.position.y+=.13*u;th[0]=.05+m*1.2;kn[0]=-.05-m*1.5;const g=soft((s.t-1.6)/1.2);th[1]=.05+m*1.2+g*.62;kn[1]=-.05-m*1.5-g*1.25;
  const h=soft((s.t-.7)/.9);ar[1]=.2+h*2.75;el[1]=.3+h*1.75;if(!w.cup){ar[0]=.2+h*2.75;el[0]=.3+h*1.75}else{ar[0]=.1;el[0]=.2}
  return{y:.86-m*.4,lean:0,ry:0,k:1}};
 // the eye goes down with you, and then it's yours to move: across, and from straight up to the tops of the trees
 let k=0,last=null;const el0=1.12;W.EYE=(cam,cs,me,w,dt)=>{const p=w.p,s=p.sit&&p.sit.lie?p.sit:null;if(!s&&k<=0)return;if(s){if(last!==s){last=s;if(!(cs.man>0))cs.pitch=.02;k=0}k=clamp(k+dt/1.7*(s.t>.75?1:0),0,1);cs.idle=0;if(cs.man<=0&&s.t<3)cs.yaw+=wrap(p.f-cs.yaw)*(1-Math.exp(-dt*2.2));at.set(p.x-Math.cos(p.f)*1.5,p.y+.3+Math.sin(s.up)*1.5,p.z-Math.sin(p.f)*1.5)}else{k-=dt/.55;last=null;if(k<=0)return}
  const u=soft(k),b=Math.sin(w.t*1.25)*.004;e.set(clamp(el0+(.02-cs.pitch)*(cs.pitch<.02?1.15:.78)+b,.25,1.52),-cs.yaw-Math.PI/2,0);q.setFromEuler(e);cam.position.lerp(at,u);cam.quaternion.slerp(q,u);if(u>.45)me.R.visible=me.blob.visible=false;cam.near=Math.min(cam.near,.1);cam.updateProjectionMatrix()}});
/* ---------- the sound of it ---------- */
W.NOISE.push((w,dt,n,room,K)=>{while(heard.length){heard.pop();const g=K.amp(.5,K.out);for(const[a,l,v,f]of[[.25,.16,.12,900],[.62,.3,.2,700],[.8,.22,.1,1500],[1.5,.2,.06,1300]])K.puff(g,n+a,l,v,f,'bandpass',.7);K.thud(g,n+.72,95,.16,.09)}});
root.LIE={room,down,green};
})(typeof window!=='undefined'?window:globalThis);
