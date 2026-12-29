// The bicycle, beside the moped: what it looks like and how it sounds. And where wheels are walked instead of ridden: in the elevators, on the platforms and on the train, where they stand by the door while you ride.
// How they ride is in sim.js (w.moped, w.bike; w.on is the one you're on, w.p.push the one you're walking).
(function(root){
'use strict';
const W=root.WORLD,LN=W.LINE,RD=W.RIDE,ST=LN.stops,hyp=Math.hypot,TAU=Math.PI*2;W.POSE=W.POSE||{};W.LIVE=W.LIVE||[];W.NOISE=W.NOISE||[];
/* ---------- where you get down ---------- */
const onPlatform=(x,y,z)=>{for(const S of ST){if(Math.abs(y-S.P)>.7)continue;const d=hyp(x-S.x,z-S.z);if(S.old?x>-105.2&&x<-99.7&&z>-17.2&&z<24.4:d<15.5)return S}return null};
const inTrain=(x,y,z)=>{for(const c of RD.CARS)if(c.on){const q=RD.local(c,x,z);if(Math.abs(q[0])<6.4&&Math.abs(q[1])<1.4&&y>c.y+.2&&y<c.y+2.4)return c}return null};
W.WALKIT=(x,y,z)=>{if(y>3&&inTrain(x,y,z))return'train';if(W.liftAt&&W.liftAt(x,y,z,1.5))return'lift';return y>3&&onPlatform(x,y,z)?'platform':null};
/* ---------- on the train ---------- */
// it stands lengthwise by the doors on the side that isn't open, and goes where the train goes
W.STANDIT=w=>{const c=RD.car,p=w.p,m=p.push;if(!m||!c)return null;const q=RD.local(c,p.x,p.z),s=c.side||1,o=[w.moped,w.bike].find(a=>a!==m&&a.tr&&a.tr.c===c.id);let u=q[0]<0?-3:3;if(o&&Math.abs(o.tr.u-u)<.5)u=-u;return{tr:{c:c.id,i:c.i,u,v:-s*.93,leg:RD.legOf(c.a||LN.at(w.t)[c.i])}}};
const lay=(m,c)=>{const q=RD.world(c,m.tr.u,m.tr.v);m.x=q[0];m.z=q[1];m.y=c.y+.78+c.p*m.tr.u;m.f=Math.atan2(c.hz,c.hx);m.parts=[]};
// a place against the railing of a platform, where nobody sits and nothing stands
W.KEEPIT=(S,k=0)=>{const F=root.SIM.fits;for(const g of[-9.4,9.4,-7.8,7.6,-2.4,2.4,10.8,-10.8,0])for(const d of[2.75,2.4,1.9]){if(k&&--k>=0)continue;const q=S.at(g,d),y=F?F(q[0],S.P,q[1],true):S.P;if(y!==null&&Math.abs(y-S.P)<.3){const a=S.at(g-1,d),b=S.at(g+1,d);return{x:q[0],y,z:q[1],f:Math.atan2(b[1]-a[1],b[0]-a[0])}}}const q=S.at(0,1.6);return{x:q[0],y:S.P,z:q[1],f:0}};
const nextStop=a=>{if(a.stop>=0)return ST[a.stop];let S=null;for(const q of a.dir>0?ST:ST.slice().reverse())if((q.s-a.s)*a.dir>0){S=q;break}return S||ST[a.dir>0?8:0]};
W.STEPS=W.STEPS||[];W.STEPS.push(w=>{for(const m of[w.moped,w.bike]){if(!m||!m.tr||m.up)continue;const t=m.tr,a=LN.at(w.t)[t.i],c=RD.CARS[t.c],mine=RD.car&&RD.car.i===t.i;
  // you got out without it, or the doors came between you: at the next stop somebody lifts it out, and it waits on the platform
  if(!mine&&a.stop>=0&&a.open>.9&&(RD.legOf(a)!==t.leg||a.stop!==t.stop)){const o=[w.moped,w.bike].find(q=>q!==m);m.tr=null;Object.assign(m,W.KEEPIT(ST[a.stop],o&&!o.tr&&hyp(o.x-ST[a.stop].x,o.z-ST[a.stop].z)<16?3:0));root.SIM.mopParts(m);continue}
  if(mine){t.leg=RD.legOf(a);t.stop=a.stop>=0?a.stop:t.stop}
  if(c.on)lay(m,c);else{const o={};LN.car(a,c.e,o);m.x=o.x;m.z=o.z;m.y=o.y+.78;m.parts=[]}}});
// where to find it again if the page is closed now
W.WHEREIS=(w,m)=>{const t=m.tr||(w.p.push===m&&RD.car?{i:RD.car.i}:null);if(!t)return m;return W.KEEPIT(nextStop(LN.at(w.t)[t.i]),m===w.bike?1:0)};
/* ---------- the look of it ---------- */
const WR=.33,GEAR=2.5;
W.POSE.bike=()=>({lean:-.42,ry:0,ar:[1.12,1.12],el:[.28,.28]});
W.POSE.push=()=>({ar:[.08,.62],el:[.12,.55]});
W.BIKELEGS=w=>{const b=w.bike,r=b.turn||0,s=Math.sin(r),c=Math.cos(r);return[[.98+.36*s,.98-.36*s],[-1.02+.42*c,-1.02-.42*c]]};
W.LIVE.push(K=>{const{node,part,tb,lerp}=K,m=K.mat(true),R=node(K.scene),B=node(R),green=0x3f6f5a,cream=0xeadfc4,dk=0x24262b,met=0xb4bbbd,tan=0x8a5a38;
 const quad=(G,P,n,c)=>{const k=K.col(c),s=G.p.length/3;for(const q of P){G.p.push(...q);G.n.push(...n);G.c.push(...k);G.g.push(0,0,0);if(G.i)G.i.push(0)}G.q.push(s,s+1,s+2,s,s+2,s+3)},both=(G,P,n,c)=>{quad(G,P,n,c);quad(G,P.slice().reverse(),n.map(v=>-v),c)};
 const bar=(G,a,b,r,c)=>{const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=hyp(...d),e=d.map(v=>v/l),u=Math.abs(e[2])>.8?[0,1,0]:[0,0,1],x=[e[1]*u[2]-e[2]*u[1],e[2]*u[0]-e[0]*u[2],e[0]*u[1]-e[1]*u[0]],h=hyp(...x),p=x.map(v=>v/h),q=[e[1]*p[2]-e[2]*p[1],e[2]*p[0]-e[0]*p[2],e[0]*p[1]-e[1]*p[0]],A=(o,s,t)=>[0,1,2].map(i=>o[i]+(p[i]*s+q[i]*t)*r);for(const[s0,t0,s1,t1]of[[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1],[-1,-1,1,-1]]){const n=[0,1,2].map(i=>(p[i]*(s0+s1)+q[i]*(t0+t1))/2);both(G,[A(a,s0,t0),A(b,s0,t0),A(b,s1,t1),A(a,s1,t1)],n,c)}};
 const ring=(G,r0,r1,w,c,n=16)=>{for(let i=0;i<n;i++){const a=i/n*TAU,b=(i+1)/n*TAU,P=(t,r,z)=>[Math.cos(t)*r,Math.sin(t)*r,z];for(const s of[1,-1])both(G,[P(a,r0,s*w),P(b,r0,s*w),P(b,r1,s*w),P(a,r1,s*w)],[0,0,s],c);const h=(a+b)/2;both(G,[P(a,r1,-w),P(b,r1,-w),P(b,r1,w),P(a,r1,w)],[Math.cos(h),Math.sin(h),0],c)}};
 const wheel=(par,x)=>{const w=node(par,x,WR,0);w.add(part(m,G=>{ring(G,WR-.035,WR,.018,dk);ring(G,WR-.05,WR-.034,.012,met);for(let i=0;i<7;i++){const a=i/7*TAU;bar(G,[0,0,.012*(i%2?1:-1)],[Math.cos(a)*(WR-.04),Math.sin(a)*(WR-.04),0],.004,met)}bar(G,[0,0,-.05],[0,0,.05],.022,met)}));return w};
 B.add(part(m,G=>{const bb=[-.06,.3,0],hd=[.36,.8,0],hl=[.39,.66,0],st=[-.2,.76,0],ax=[-.52,WR,0];bar(G,bb,hl,.019,green);bar(G,st,hd,.017,green);bar(G,bb,[-.225,.84,0],.017,green);for(const s of[-.045,.045]){bar(G,bb,[ax[0],ax[1],s],.01,green);bar(G,st,[ax[0],ax[1],s],.009,green)}bar(G,[.355,.86,0],[.4,.62,0],.024,green);bar(G,[-.225,.84,0],[-.235,.92,0],.012,met);tb(G,.91,.955,.13,.075,.12,.06,tan,{x:-.25});tb(G,.905,.94,.06,.02,.06,.02,tan,{x:-.1});
  // mudguard, rack with a strap, bell of a lamp
  for(let i=0;i<7;i++){const a=.5+i*.36,b=a+.36,r=WR+.035;both(G,[[-.52+Math.cos(a)*r,WR+Math.sin(a)*r,-.03],[-.52+Math.cos(b)*r,WR+Math.sin(b)*r,-.03],[-.52+Math.cos(b)*r,WR+Math.sin(b)*r,.03],[-.52+Math.cos(a)*r,WR+Math.sin(a)*r,.03]],[Math.cos(a+.18),Math.sin(a+.18),0],cream)}
  tb(G,.735,.75,.19,.06,.19,.06,met,{x:-.55});for(const s of[-.05,.05])bar(G,[-.68,.735,s],[-.53,WR,s],.006,met);tb(G,.6,.66,.02,.025,.02,.025,0xb03a2c,{x:-.905,glow:0x6a1a10});ring(G,.02,.075,.004,met,10)}));
 const crank=node(B,-.06,.3,0);crank.add(part(m,G=>{ring(G,.05,.085,.006,met,12);for(const s of[1,-1]){bar(G,[0,0,s*.05],[0,s*.165,s*.06],.009,met);tb(G,s*.165-.012,s*.165+.012,.05,.04,.05,.04,dk,{z:s*.1})}bar(G,[0,0,-.06],[0,0,.06],.012,met)}));
 const stand=node(B);stand.add(part(m,G=>bar(G,[-.1,.27,.04],[-.2,.0,.17],.01,met)));
 const F=node(B,.39,0,0),fw=wheel(F,.14),bw=wheel(B,-.52);F.add(part(m,G=>{for(const s of[-.045,.045])bar(G,[.02,.64,s],[.14,WR,s],.01,green);tb(G,.63,.67,.03,.055,.03,.055,green,{x:.015});bar(G,[-.03,.84,0],[-.05,.97,0],.013,met);bar(G,[-.05,.97,-.12],[-.05,.97,.12],.012,met);for(const s of[-1,1]){bar(G,[-.05,.97,s*.12],[-.12,1.0,s*.26],.012,met);bar(G,[-.12,1.0,s*.26],[-.24,.98,s*.27],.017,tan)}
  for(let i=0;i<6;i++){const a=.35+i*.36,b=a+.36,r=WR+.035;both(G,[[.14+Math.cos(a)*r,WR+Math.sin(a)*r,-.03],[.14+Math.cos(b)*r,WR+Math.sin(b)*r,-.03],[.14+Math.cos(b)*r,WR+Math.sin(b)*r,.03],[.14+Math.cos(a)*r,WR+Math.sin(a)*r,.03]],[Math.cos(a+.18),Math.sin(a+.18),0],cream)}
  // a basket, with the string that mended it, and a lamp under it
  const w0=0xb08a5a;for(const z of[-.15,.15])tb(G,.74,.95,.11,.008,.13,.008,w0,{x:.17,z});for(const x of[.05,.29])tb(G,.74,.95,.008,.15,.008,.15,w0,{x});tb(G,.735,.75,.115,.15,.115,.15,w0,{x:.17});tb(G,.94,.96,.135,.16,.135,.16,0x8a6a42,{x:.17});tb(G,.752,.93,.1,.135,.12,.145,0x6a5238,{x:.17});tb(G,.86,.88,.137,.05,.137,.05,0xf1ece0,{x:.17,z:.12});tb(G,.62,.7,.03,.035,.03,.035,met,{x:.14});tb(G,.625,.695,.006,.03,.006,.03,0xfff0c0,{x:.172,glow:0x8a7a4a});tb(G,.99,1.02,.022,.022,.012,.012,met,{x:-.07,z:.1})}));
 const T=K.THREE,beam=new T.Mesh(new T.PlaneGeometry(4.2,2).rotateX(-Math.PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{k:{value:0}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform float k;varying vec2 v;void main(){float w=abs(v.y-.5)*2.;float a=smoothstep(0.,.12,v.x)*pow(1.-v.x,1.6)*smoothstep(.16+v.x*.9,0.,w);gl_FragColor=vec4(1.,.92,.7,a*.38*k);}'}));beam.position.set(2.9,.05,0);R.add(beam);let last=0;
 return(w,t,dt)=>{W.BW=w;const o=w.bike,p=w.p,on=p.ride&&w.on===o,push=p.push===o;R.visible=K.near(w,o.x,o.z,70);if(!R.visible){last=o.roll||0;return}R.position.set(o.x,on?p.vis:push?p.vis:o.y,o.z);R.rotation.y=-o.f;
  const rl=o.roll||0,d=rl-last;last=rl;if(on&&p.want>.05&&o.v>.3)o.turn=(o.turn||0)+Math.max(0,Math.min(d,1))/WR/GEAR*(o.v>7?.62:1);
  B.rotation.x=lerp(B.rotation.x,on?(o.lean||0)*.5+Math.sin((o.turn||0))*.03*(o.v<8?1:.4):push?-.03:.11,Math.min(1,dt*8));stand.visible=!on&&!push;F.rotation.y=lerp(F.rotation.y,on?-(o.lean||0)*.6:push?0:.4,Math.min(1,dt*7));fw.rotation.z=bw.rotation.z=-rl/WR;crank.rotation.z=-(o.turn||0);beam.visible=on&&K.night()>.05;beam.material.uniforms.k.value=K.night()*Math.min(1,.25+o.v/4);K.litBy(m,o.x,o.y+.3,o.z)}});
/* ---------- how it sounds: the freewheel, the chain a little, the tires. Mostly you hear the street ---------- */
let N=null,tk=0;W.NOISE.push((w,dt,n,room,K)=>{const o=w.bike,p=w.p,on=p.ride&&w.on===o,push=p.push===o;if(!N){if(!on&&!push)return;const g=K.amp(0,K.out),f=K.filt('bandpass',900,.5,g),s=K.ac.createBufferSource();s.buffer=K.noise;s.loop=true;s.connect(f);s.start();N={g,f,c:K.amp(1,K.out)}}
 const v=on?o.v:0,k=Math.min(1,v/12);N.g.gain.setTargetAtTime(on?.05*k:0,n,.15);N.f.frequency.setTargetAtTime(500+900*k,n,.2);
 const free=on&&p.want<.05&&v>.5||push&&p.sp>.3,sp=on?v:p.sp;if(free){tk+=dt*sp*3.4;let i=0;while(tk>1&&i<4){tk-=1;K.puff(N.c,n+i*dt/4,.006,on?.05:.028,5200,'bandpass',4);i++}if(tk>1)tk=0}else if(on&&v>.4){tk+=dt*v*.42;if(tk>1){tk-=1;K.puff(N.c,n,.012,.018,2600,'bandpass',3)}}});
})(typeof window!=='undefined'?window:globalThis);
