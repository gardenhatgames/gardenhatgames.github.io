// The elevators at the nine stops. Each goes between the pavement and the platform by itself: it comes when you stand at its door, and once you're in and standing still it takes you to the other end.
// They are there for wheels (bike.js), and for anybody who'd rather not take the stairs.
(function(root){
'use strict';
const W=root.WORLD,LN=W.LINE,C=W.CITY,{ob,hyp,clamp}=C,HA=.86,HD=1.25,L=W.LIFTS=[];
const add=(S,x,z,u,n,g,P,c)=>{const a={S,x,z,u,n,g,P,c,y:g,dir:0,o:[0,0],at:0,wait:0,rode:false,v:0,obs:[]},put=(s,d,hs,hd,y0,y1,o)=>{const q=ob(x+u[0]*s+n[0]*d,z+u[1]*s+n[1]*d,hs,hd,u[0],u[1],y0,y1,o);a.obs.push(q);return q};
 for(const e of[-1,1])put(e*(HA+.03),0,.05,HD+.05,g-1,P+2.5,{nocam:1});
 for(const e of[-1,1])for(const d of[HD,-HD])put(e*(HA-.06),d,.09,.05,g-1,P+2.5,{nocam:1});
 a.fl=put(0,0,HA,HD+.03,g-.12,g,{nocam:1});a.d0=put(0,HD,HA,.05,g-.2,g+2.3,{nocam:1});a.d1=put(0,-HD,HA,.05,P-.3,P+2.3,{nocam:1});/* over the way in below, under the way in above */put(0,HD,HA,.05,g+2.35,P+2.5,{nocam:1});put(0,-HD,HA,.05,g-1,P-.3,{nocam:1});
 put(0,-HD-.17,.72,.2,P-.14,P,{nocam:1});L.push(a)};
for(const S of LN.stops){if(S.old)continue;const q=LN.point(S.s+S.lift,S.p*4.95);add(S,q[0],q[1],[q[2],q[3]],[-q[3]*S.p,q[2]*S.p],C.height(q[0],q[1]),S.P,S.c||0x4f6f6a)}
/* the old station by the arch: a way through its railing */
{const S=LN.stops.find(s=>s.old),z0=22.1,z1=23.6,B=W.BOX;if(S){for(let i=B.length-1;i>=0;i--){const b=B[i];if(b.x0>-100.2&&b.x1<-99.99&&b.y0>5.7&&b.y1<11&&b.z1>z0&&b.z0<z1){if(b.z0<z0-.2&&b.z1>z1+.2){const c={...b,z0:z1};b.z1=z0;B.push(c)}else if(b.z1-b.z0<.1)B.splice(i,1)}}
 add(S,-98.56,(z0+z1)/2,[0,-1],[1,0],W.F0,W.PLAT,0x3f4f4d)}}
for(const a of L){a.R=3;for(const o of a.obs)o.lift=1}
W.LANDS.push({id:'lifts',has:(x,z)=>L.some(a=>Math.abs(x-a.x)<3.4&&Math.abs(z-a.z)<3.4),h:()=>null,near(x,z){for(const a of L)if(Math.abs(x-a.x)<3.4&&Math.abs(z-a.z)<3.4)return a.obs;return[]}});
const loc=(a,x,z)=>[(x-a.x)*a.u[0]+(z-a.z)*a.u[1],(x-a.x)*a.n[0]+(z-a.z)*a.n[1]];
// are you in it, or at one of its doors: 'in', 0 below, 1 above
W.liftAt=(x,y,z,r=1.7)=>{for(const a of L){const dx=x-a.x,dz=z-a.z;if(dx*dx+dz*dz>16)continue;const[s,d]=loc(a,x,z);if(Math.abs(s)<HA&&Math.abs(d)<HD&&y>a.g-.5&&y<a.P+.6)return{a,k:'in'};if(Math.abs(s)<1.1&&Math.abs(y-a.g)<.6&&d>=HD-.1&&d<HD+r)return{a,k:0};if(Math.abs(s)<1.1&&Math.abs(y-a.P)<.6&&d<=-HD+.1&&d>-HD-r)return{a,k:1}}return null};
let snd=null;
W.STEPS=W.STEPS||[];W.STEPS.push((w,dt)=>{const p=w.p;for(const a of L){const d=hyp(p.x-a.x,p.z-a.z);if(d>90){if(a.live){a.live=false;if(!a.dir){a.o[0]=a.o[1]=0}}continue}a.live=true;const q=d<4.5?W.liftAt(p.x,p.y,p.z,2.1):null,k=q&&q.a===a?q.k:null,H=[a.g,a.P];
  if(k!=='in')a.rode=false;let want=[0,0];
  if(a.dir){const to=H[a.dir>0?1:0],left=Math.abs(to-a.y);if(a.o[0]<.02&&a.o[1]<.02){a.v=Math.min(a.v+dt*1.1,1.5,.12+left*1.6);a.y+=Math.sign(to-a.y)*Math.min(left,a.v*dt)}if(Math.abs(to-a.y)<.004){a.y=to;a.at=a.dir>0?1:0;a.dir=0;a.v=0;a.wait=0;a.ev='ding';a.rode=k==='in'}}
  else if(k==='in'&&!a.rode){want[a.at]=1;a.wait=p.sp>.25||a.o[a.at]<1?0:a.wait+dt;if(a.wait>1.2){a.dir=a.at?-1:1;a.ev='shut'}}
  else if(k==='in'){want[a.at]=1}
  else if(k!==null&&k!==a.at){a.wait+=dt;if(a.wait>.25){a.dir=k?1:-1;a.ev='shut'}}
  else{want[a.at]=k===a.at||q===null&&d<3.2&&Math.abs(p.y-H[a.at])<1&&a.o[a.at]>0?1:0;a.wait=0}
  if(a.dir)want=[0,0];for(const e of[0,1]){const s=a.o[e];/* a door doesn't close on you */const[,dd]=loc(a,p.x,p.z),in_=Math.abs(p.y-H[e])<1&&Math.abs(Math.abs(dd)-HD)<.5&&(dd>0)===(e===0)&&d<1.9;a.o[e]=clamp(s+(want[e]||in_&&s>.3?1:-1)*dt*1.5,0,1);const D=e?a.d1:a.d0,open=a.o[e]>.55;D.y0=open?-90:H[e]-.3;D.y1=open?-89:H[e]+2.3}
  a.fl.y1=a.y;a.fl.y0=a.y-.14;
  if(a.w0!==undefined&&k==='in'&&w.p.on&&Math.abs(p.y-a.w0)<.12)p.y=a.y;a.w0=a.y}});
W.NOISE=W.NOISE||[];W.NOISE.push((w,dt,n,room,K)=>{let b=null,m=14;for(const a of L){if(!a.live)continue;const d=hyp(w.p.x-a.x,w.p.z-a.z);if(a.ev){if(d<14){const g=K.amp(.12*(1-d/14),K.out);if(a.ev==='ding'){K.thud(g,n,1320,.5,.35);K.thud(g,n+.02,1980,.2,.25)}else{K.puff(g,n,.5,.4,1500,'bandpass',.8);K.thud(g,n+.62,120,.7,.09)}}a.ev=null}if(d<m&&a.dir){m=d;b=a}}
 if(!snd){if(!b)return;const g=K.amp(0,K.out),f=K.filt('lowpass',300,1,g),s=K.ac.createOscillator(),r=K.ac.createBufferSource(),h=K.amp(.4,f);s.type='triangle';s.frequency.value=58;s.connect(f);r.buffer=K.noise;r.loop=true;r.connect(h);s.start();r.start();snd={g,s}}
 snd.g.gain.setTargetAtTime(b&&b.v>.05?.09*(1-m/14):0,n,.15);if(b)snd.s.frequency.setTargetAtTime(52+16*b.v,n,.1)});
W.LIVE=W.LIVE||[];W.LIVE.push(K=>{const{node,part,tb}=K,m=K.mat(true),D=L.map(()=>null);
 const build=a=>{const R=node(K.scene,a.x,0,a.z),c=a.c,dk=K.dark?K.dark(c,.72):0x3a4a46,b=(G,s0,s1,y0,y1,d0,d1,co,g)=>tb(G,y0,y1,(s1-s0)/2,(d1-d0)/2,(s1-s0)/2,(d1-d0)/2,co,{x:(s0+s1)/2,z:(d0+d1)/2,glow:g});
  // its own measure: x along the platform, z out from it. n may lie to the left or the right of u
  const f=a.u[0]*a.n[1]-a.u[1]*a.n[0]>0?1:-1;R.rotation.y=-Math.atan2(a.u[1],a.u[0]);const Z=(d0,d1)=>f>0?[d0,d1]:[-d1,-d0],q=(G,s0,s1,y0,y1,d0,d1,co,g)=>{const[e,h]=Z(d0,d1);b(G,s0,s1,y0,y1,e,h,co,g)};
  R.add(part(m,G=>{const g=a.g,P=a.P,T=P+2.55;for(const s of[-1,1])for(const d of[-1,1])q(G,s*HA-.07,s*HA+.07,g-.2,T,d*HD-.07,d*HD+.07,c);q(G,-HA-.1,HA+.1,T,T+.12,-HD-.12,HD+.12,dk);q(G,-HA+.2,HA-.2,T+.12,T+.42,-.5,.5,c);q(G,-HA-.05,HA+.05,g-.06,g+.012,HD-.1,HD+.35,0x8f959b);
   for(let y=g+2.4;y<T-.3;y+=(T-g-2.5)/3)for(const s of[-1,1])q(G,s*HA-.03,s*HA+.03,y,y+.08,-HD,HD,c);for(const s of[-1,1]){q(G,s*HA-.02,s*HA+.02,g,g+1.0,-HD+.07,HD-.07,c);for(let i=1;i<6;i++)q(G,s*HA-.012,s*HA+.012,g+1,T,-HD+i*2*HD/6-.012,-HD+i*2*HD/6+.012,dk)}
   q(G,-HA,HA,g+2.3,g+2.42,HD-.06,HD+.06,c);q(G,-HA,HA,P+2.3,P+2.42,-HD-.06,-HD+.06,c);q(G,-.3,.3,g+2.44,g+2.66,HD,HD+.05,0xf6ecd0,0xffd9a0);q(G,-HA,HA,g,P-.1,-HD-.02,-HD+.02,c);for(let i=0;i<5;i++)q(G,-HA+.25+i*.3,-HA+.27+i*.3,g+2.4,T,HD-.012,HD+.012,dk);
   q(G,-.72,.72,P-.14,P+.004,-HD-.36,-HD+.05,0x8f959b);for(const s of[-1,1])q(G,s*.76-.03,s*.76+.03,P,P+1.12,-HD-.34,-HD-.02,c);
   /* a wheel on a plate, so you know who it's for */q(G,HA+.08,HA+.1,g+1.2,g+1.6,HD-.55,HD-.15,0x35506b)}));
  const cab=node(R,0,a.y,0);cab.add(part(m,G=>{q(G,-HA+.08,HA-.08,-.12,0,-HD+.06,HD-.06,0x6a5a4c);q(G,-HA+.08,HA-.08,2.3,2.38,-HD+.06,HD-.06,0xe9dfca,0x9a7a4a);for(const s of[-1,1]){q(G,s*(HA-.1)-.015,s*(HA-.1)+.015,0,1.0,-HD+.1,HD-.1,0x8a6a4a);q(G,s*(HA-.14)-.02,s*(HA-.14)+.02,.95,1.0,-HD+.1,HD-.1,0xe8b84a);for(const d of[-1,1])q(G,s*(HA-.1)-.03,s*(HA-.1)+.03,0,2.3,d*(HD-.1)-.03,d*(HD-.1)+.03,0xb9bfc4)}q(G,HA-.14,HA-.11,1.15,1.5,.3,.5,0xb9bfc4);q(G,HA-.155,HA-.135,1.36,1.42,.37,.43,0xf6ecd0,0xffb04a);q(G,HA-.155,HA-.135,1.22,1.28,.37,.43,0x3a4044)}));
  const door=(y,d)=>[-1,1].map(s=>{const n=node(R,0,y,f*d);n.add(part(m,G=>{b(G,s>0?.01:-HA+.08,s>0?HA-.08:-.01,.02,.95,-.02,.02,c);b(G,s>0?.01:-HA+.08,s>0?HA-.08:-.01,2.2,2.28,-.02,.02,c);b(G,s>0?.01:-.06,s>0?.06:-.01,.95,2.2,-.02,.02,c);b(G,s>0?HA-.13:-HA+.08,s>0?HA-.08:-HA+.13,.95,2.2,-.02,.02,c);b(G,s>0?.06:-HA+.13,s>0?HA-.13:-.06,1.5,1.54,-.012,.012,dk)}));n.s=s;return n});
  return{R,cab,d:[door(a.g,HD),door(a.P,-HD)]}};
 return w=>{let c=null,cd=1e9;for(let i=0;i<L.length;i++){const a=L[i],dd=hyp(w.p.x-a.x,w.p.z-a.z),on=K.near(w,a.x,a.z,150)&&!(K.sealed&&K.sealed());if(!on){if(D[i])D[i].R.visible=false;continue}const n=D[i]||(D[i]=build(a));n.R.visible=true;if(dd<cd){cd=dd;c=a}n.cab.position.y=a.y;for(const e of[0,1])for(const q of n.d[e]){const o=a.o[e];q.position.x=q.s*o*o*(3-2*o)*(HA-.12)*.93}}if(c)K.litBy(m,c.x,c.y,c.z)}});
})(typeof window!=='undefined'?window:globalThis);
