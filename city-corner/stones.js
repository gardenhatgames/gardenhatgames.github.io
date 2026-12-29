// A stone picked up by the water and thrown flat: a good one skips, a bad one goes plop. Nobody counts.
// Offered where you stand still on a low shore with open water in front of you: the lake, the river path, a beach. w.skim: the throw you're in the middle of. w.stones: what's out over the water.
(function(root){
'use strict';
const W=root.WORLD,hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,wrap=a=>{a%=Math.PI*2;return a>Math.PI?a-Math.PI*2:a<-Math.PI?a+Math.PI*2:a},rnd=Math.random;
const heard=[],hear=(k,x,z,v)=>{if(heard.length<12)heard.push([k,x,z,v])};
// open water this way: where it begins, how high it lies; null if it's too far, too far down, or only a puddle
function water(x,y,z,f){const c=Math.cos(f),s=Math.sin(f);let r0=0,L=null;for(let r=.4;r<3.4;r+=.3){const v=W.wet(x+c*r,z+s*r);if(v!==null){r0=r;L=v;break}}if(L===null||y-L>1.7||y<L-.1)return null;for(const r of[1.5,3,4.5,6,7])if(W.wet(x+c*(r0+r),z+s*(r0+r))===null)return null;return{r:r0,y:L,f}}
function shore(w){const p=w.p;if(!p.on||p.sit||p.ride||W.wet(p.x,p.z)!==null&&p.y<W.wet(p.x,p.z)-.1)return null;for(const d of[0,.35,-.35,.7,-.7]){const q=water(p.x,p.y,p.z,p.f+d);if(q)return W.room&&W.room(p.x,p.y,p.z)?null:q}return null}
const BEND=.62,BACK=.3,WHIP=.16;
function start(w,q){w.skim={t:0,f:q.f,y:q.y,r:q.r,put:w.fruit||null};w.fruit=null;hear('pick',w.p.x,w.p.z,1)}
const free=w=>{const k=w.skim;if(k&&k.put&&!w.fruit)w.fruit=k.put;w.skim=null};
// every touch of the water, worked out as it leaves the hand: [seconds, x, z, how hard]
function plan(w,k,luck=rnd()){const p=w.p,bad=luck<.24,f=k.f+(rnd()-.5)*.09,c=Math.cos(f),s=Math.sin(f),h=Math.max(.2,p.y+(bad?1.15:.7)-k.y),v=bad?6.5:12.5,x0=p.x+c*.45-s*.35,z0=p.z+s*.45+c*.35;
 let d=Math.max(k.r+.9,bad?3.2+rnd()*2.4:4.2+h*1.3+rnd()*1.6),t=d/v,hop=bad?0:2.7+rnd()*1.9,n=bad?0:1+Math.floor(1+Math.pow(rnd(),1.5)*7),u=v,g=1;const T=[];
 for(let i=0;;i++){const x=x0+c*d,z=z0+s*d;if(W.wet(x,z)===null){if(i)T.push([t,x,z,0]);break}T.push([t,x,z,i===0&&bad?2:Math.max(.25,g)]);if(i>=n)break;d+=hop;t+=hop/u;hop*=.74+rnd()*.08;u*=.86;g*=.78}
 return{x0,z0,h,y:k.y,T,bad,t:0,i:0,on:true,rings:[]}}
function step(w,dt){const k=w.skim,p=w.p;if(k){const o=k.t;k.t+=dt;if(p.ride||w.talk||p.sit||w.play||!p.on||p.sp>.9&&k.t<BEND){free(w)}else{p.f+=wrap(k.f-p.f)*Math.min(1,dt*9);p.vx*=.8;p.vz*=.8;if(k.t<BEND)p.land=Math.max(p.land||0,Math.sin(k.t/BEND*Math.PI)*.95);const T=BEND+BACK+WHIP*.75;if(o<T&&k.t>=T){(w.stones=w.stones||[]).push(plan(w,k));w.skimmed=w.t;hear('throw',p.x,p.z,1)}if(k.t>T+.42)free(w)}}
 const L=w.stones;if(!L)return;for(let i=L.length-1;i>=0;i--){const q=L[i];q.t+=dt;while(q.i<q.T.length&&q.t>=q.T[q.i][0]){const[,x,z,g]=q.T[q.i++];if(g>0){q.rings.push([x,z,q.t,g]);hear(g>1?'plop':'skip',x,z,g)}else hear('tock',x,z,1);if(q.i>=q.T.length){q.on=false;if(g>0&&g<=1)hear('sink',x,z,g)}}if(!q.on&&q.t>q.T[q.T.length-1][0]+2.6)L.splice(i,1)}}
// where a stone is now
const where=q=>{const j=q.i,a=j?q.T[j-1]:[0,q.x0,q.z0,0],b=q.T[j];if(!b)return null;const u=clamp((q.t-a[0])/(b[0]-a[0]),0,1),y=j?Math.sin(u*Math.PI)*.42*Math.pow(.72,j-1)+.03:q.h*(1-u*u);return[a[1]+(b[1]-a[1])*u,q.y+y,a[2]+(b[2]-a[2])*u]};
W.STEPS.push(step);
W.FOCUS.push((w,try_)=>{const p=w.p;if(w.skim||w.talk||p.sp>.25||w.t-(w.skimmed??-9)<1.6||w.play||root.HOOP&&w.balls&&root.HOOP.mine(w)||w.stray&&w.stray.have)return;
 if(!w.still_||hyp(w.still_[0]-p.x,w.still_[1]-p.z)>.3||w.still_[4]!==Math.round(p.f*4))w.still_=[p.x,p.z,w.t,shore(w),Math.round(p.f*4)];const q=w.still_[3];if(q&&w.t-w.still_[2]>.35)try_('small',{label:'Skip a stone',go:w=>{start(w,q)}},p.x+Math.cos(q.f)*.9,p.y,p.z+Math.sin(q.f)*.9,1.2,.9)});

/* ---------- the look of it ---------- */
W.LIVE.push(K=>{const{THREE,node,part,tb}=K,m=K.mat(true),pool=[],rings=[],drops=[];let geo=null;
 const stone=()=>{const n=node(K.scene);n.add(part(m,G=>{tb(G,-.014,.014,.05,.042,.044,.036,0x7c7f80)},false));return n};
 const ring=()=>{geo=geo||new THREE.RingGeometry(.86,1,20).rotateX(-Math.PI/2);const q=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthWrite:false}));K.scene.add(q);return q},drop=()=>{const q=part(m,G=>tb(G,-.02,.02,.02,.02,.014,.014,0xdcebec),false);K.scene.add(q);return q};
 let held=null;const arm=W.ARM;W.ARM=(w,ar,el,B,t,go)=>{if(arm)arm(w,ar,el,B,t,go);const k=w.skim;if(!k){if(B.skO){B.skO=0;B.ar[0].rotation.x=.035;held.visible=false}return}B.skO=1;if(!held){held=part(B.m,G=>tb(G,-.05,.05,.014,.04,.014,.04,0x7c7f80),false);B.ar[1].add(held);held.position.set(.01,-.3,0)}
  const u=k.t;let a,e,o;if(u<BEND){const v=Math.sin(u/BEND*Math.PI);a=.25+v*.65;e=.15;o=-.05}else if(u<BEND+BACK){const v=(u-BEND)/BACK;a=.25-v*.95;e=.3+v*.5;o=-.05-v*.75}else{const v=clamp((u-BEND-BACK)/WHIP,0,1);a=-.7+v*1.75;e=.8-v*.65;o=-.8+v*.35}ar[1]=a;el[1]=e;B.ar[0].rotation.x=o;held.visible=u>BEND*.5&&u<BEND+BACK+WHIP*.75};
 return w=>{const L=w.stones||[];let n=0,r=0,d=0,near=null;const dim=1-.72*(K.night?clamp(K.night(),0,1):0);
  for(const q of L){const at=q.on&&where(q);if(at){const s=pool[n]||(pool[n]=stone());n++;s.visible=true;s.position.set(...at);s.rotation.y=q.t*24;near=at}
   for(const[x,z,t0,g]of q.rings)for(let j=0;j<(g>1?3:2);j++){const u=(q.t-t0-j*.22)/(1.1+g*.35);if(u<=0||u>=1)continue;const s=rings[r]||(rings[r]=ring());r++;s.visible=true;const R=.08+u*(.45+g*.42);s.position.set(x,q.y+.022,z);s.scale.set(R,1,R);s.material.opacity=.55*(1-u)*(1-u)*Math.min(1,.5+g*.5);s.material.color.setScalar(dim)}
   for(const[x,z,t0,g]of q.rings){const u=(q.t-t0)/(g>1?.55:.28);if(u<0||u>1)continue;for(let j=0;j<(g>1?6:3);j++){const s=drops[d]||(drops[d]=drop());d++;s.visible=true;const a=j*2.1+x,k=g>1?.34:.2;s.position.set(x+Math.cos(a)*u*k,q.y+4*u*(1-u)*(g>1?.55:.16)*(1-.12*j)+.02,z+Math.sin(a)*u*k);near=near||[x,q.y,z]}}}
  for(let i=n;i<pool.length;i++)pool[i].visible=false;for(let i=r;i<rings.length;i++)rings[i].visible=false;for(let i=d;i<drops.length;i++)drops[i].visible=false;if(near)K.litBy(m,near[0],near[1],near[2])}});
/* ---------- the sound of it ---------- */
W.NOISE.push((w,dt,n,room,K)=>{while(heard.length){const[k,x,z,v]=heard.shift(),d=hyp(x-w.p.x,z-w.p.z);if(d>40)continue;const g=K.amp(Math.pow(1-d/42,1.3)*.8,K.out);
 if(k==='pick'){for(let i=0;i<3;i++)K.puff(g,n+.22+i*.05,.02,.1,1900+rnd()*1200,'bandpass',2)}else if(k==='throw')K.puff(g,n,.12,.09,900,'bandpass',.8);
 else if(k==='skip'){K.puff(g,n,.035,.2+.25*v,2500+600*v,'bandpass',.9);K.thud(g,n,420+rnd()*90,.18*v,.03)}else if(k==='sink')K.thud(g,n+.12,210,.22,.09);
 else if(k==='plop'){K.thud(g,n,130,.6,.12);K.puff(g,n+.03,.16,.32,620,'bandpass',.9);K.thud(g,n+.13,330,.3,.05)}else if(k==='tock'){K.thud(g,n,820,.3,.03);K.puff(g,n,.02,.25,2200,'bandpass',2)}}});
root.STONES={shore,start,plan,where,step};
})(typeof window!=='undefined'?window:globalThis);
