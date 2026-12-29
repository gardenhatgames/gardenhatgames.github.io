// Paper pinwheels, in a crate by the carousel while the fair is on. The sign says to take one. It sticks out of your pack, and the first time you ride your moped with it, it goes on the handlebar and stays there. It turns when you move, and when there's a wind.
// w.pin: {c: which colors, on: 'pack'|'moped'}, remembered on this device
(function(root){
'use strict';
const W=root.WORLD,F=W&&W.FAIR&&W.FAIR['b901.0'];if(!F||!W.CITY)return;const hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,rnd=Math.random;
W.LIVE=W.LIVE||[];W.NOISE=W.NOISE||[];W.STEPS=W.STEPS||[];W.FOCUS=W.FOCUS||[];W.LOOKS=W.LOOKS||[];
const C=[[0xd9483f,0xf6efda],[0x2f8a86,0xf0c04a],[0x4f7fb5,0xf6efda],[0xe98fa0,0x7a4a8b],[0xf0a03a,0xd9483f],[0x5f9a4f,0xf0e08a],[0xf0c04a,0x35507b]],AX=1299.8,AZ=-1002.4,heard=[];let AY=null;
const open=w=>!!(W.MK&&W.MK.fair(w)),floor=()=>AY===null?(AY=root.SIM.floorAt(AX,AZ,60,.1).y):AY;
const KEY='city-corner-pinwheel',keep=p=>{try{p?localStorage.setItem(KEY,JSON.stringify([p.c,p.on])):localStorage.removeItem(KEY)}catch(e){}},kept=()=>{try{const a=JSON.parse(localStorage.getItem(KEY)||'null');return a&&C[a[0]]&&/^(pack|moped)$/.test(a[1])?{c:a[0],on:a[1]}:null}catch(e){return null}};
let crate=null;W.LANDS.push({id:'pins',has:(x,z)=>x>AX-3&&x<AX+3&&z>AZ-3&&z<AZ+3,h:()=>null,near:()=>on&&AY!==null?[crate=crate||W.CITY.rod(AX,AZ,.36,floor()-.5,floor()+.62)]:[]});let on=false;
const sign={x:AX,z:AZ,y:0,r:1.4,t:['"TAKE ONE. IF IT STOPS, WALK." Under that, smaller: "I like folding them."','They\'re made out of old wallpaper, two kinds glued back to back, with a pin and a bead.']};
// how fast the air goes by: for one on your back, and for one on the moped
let px=null,pz=0,back=0;
W.STEPS.push((w,dt)=>{if(w.pin===undefined)w.pin=kept();const p=w.p,o=open(w);if(o!==on&&hyp(p.x-AX,p.z-AZ)>9||w.t<1)on=o;{const i=W.LOOKS.indexOf(sign);if(on){sign.y=floor();if(i<0)W.LOOKS.push(sign)}else if(i>=0)W.LOOKS.splice(i,1)}if(px!==null){const v=hyp(p.x-px,p.z-pz)/Math.max(dt,1e-3);back+=((v<30?v:0)-back)*Math.min(1,dt*3)}px=p.x;pz=p.z;w.pinV=back;const q=w.pin;if(q&&q.on==='pack'&&p.ride&&w.moped.v>.5){q.on='moped';keep(q);heard.push('stick')}});
W.FOCUS.push((w,try_)=>{const p=w.p;if(!on||p.sit||p.ride||w.talk||hyp(p.x-AX,p.z-AZ)>2.2||Math.abs(p.y-floor())>.8||w.pinAt&&w.t-w.pinAt<1)return;const q=w.pin&&w.pin.on==='pack'?w.pin:null;
 try_('small',{label:q?'Swap it for another one':'Take a pinwheel',go:w=>{let c;do c=rnd()*C.length|0;while(w.pin&&c===w.pin.c);w.pin={c,on:'pack'};w.pinAt=w.t;keep(w.pin);heard.push('take')}},AX,p.y,AZ,1.7,-.4)});

/* ---------- the look of it ---------- */
W.LIVE.push(K=>{const{THREE,node,part,tb,lerp}=K,m=K.mat(true);
 const tri=(G,L,c)=>{const n=new THREE.Color(c);for(const[a,b,d]of L)for(const s of[0,1]){const P=s?[a,d,b]:[a,b,d],u=P[1].map((v,i)=>v-P[0][i]),v=P[2].map((q,i)=>q-P[0][i]),N=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...N)||1,i=G.p.length/3;for(const q of P){G.p.push(...q);G.n.push(N[0]/l,N[1]/l,N[2]/l);G.c.push(n.r,n.g,n.b);G.g.push(n.r*.14,n.g*.14,n.b*.14)}G.q.push(i,i+1,i+2)}};
 // four corners of a square of paper folded in to the pin; it looks along x
 const wheel=(M,k)=>part(M,G=>{const R=.15;for(let i=0;i<4;i++){const r=(a,l,x)=>[x,Math.sin(a)*l,Math.cos(a)*l],a=i*Math.PI/2;tri(G,[[r(a,0,0),r(a,R*1.3,.004),r(a+.78,R*.95,.05)]],C[k][0]);tri(G,[[r(a,0,.055),r(a+.78,R*.95,.05),r(a+.62,R*.35,.075)]],C[k][1]);tri(G,[[r(a,0,.002),r(a+.78,R*.95,.05),r(a+1.1,R*.5,.012)]],C[k][1])}},false),one=(M,k,h)=>{const n=node(null);n.add(part(M,G=>{tb(G,-h,.02,.008,.008,.008,.008,0xe6d8b8);tb(G,-.013,.013,.02,.013,.02,.013,0xf0c04a,{x:.05})},false));const w=wheel(M,k);w.position.x=.012;n.add(w);n.w=w;return n};
 let mine=null,key='',B0=null,stand=null,sp=[],spin=0,bar=null,bk='';const F_=node(K.scene),bn=node(F_),fn=node(bn,.5,0,0);
 const arm=W.ARM;W.ARM=(w,ar,el,B,t,...more)=>{const v=arm&&arm(w,ar,el,B,t,...more),q=w.pin&&w.pin.on==='pack'?w.pin:null,k=q?''+q.c:'';if(k!==key||B0!==B){key=k;B0=B;if(mine){mine.parent.remove(mine);mine=null}if(q){mine=one(B.m,q.c,.42);mine.position.set(-.2,.86,-.1);mine.rotation.set(-.16,0,.1);B.T.add(mine)}}
  if(w.pinAt&&w.t-w.pinAt<.8){const u=Math.sin((w.t-w.pinAt)/.8*Math.PI);ar[1]=lerp(ar[1],w.t-w.pinAt<.35?1.2:2.6,u);el[1]=lerp(el[1],.5,u)}return v};
 return(w,t,dt)=>{const p=w.p,wind=W.wind?W.wind(w):0,out=!W.room(p.x,p.y+.1,p.z),q=w.pin;if(mine){spin+=dt*Math.min(26,(w.pinV||0)*3.4+(out?wind*7:0));mine.w.rotation.x=spin}
  const o=w.moped,bo=q&&q.on==='moped'&&K.near(w,o.x,o.z,60);F_.visible=!!bo;if(bo){const k=''+q.c;if(k!==bk){bk=k;if(bar)fn.remove(bar);bar=one(m,q.c,.36);bar.position.set(-.05,1.33,.27);fn.add(bar)}F_.position.set(o.x,p.ride?p.vis:o.y,o.z);F_.rotation.y=-o.f;bn.rotation.x=lerp(bn.rotation.x,p.ride?(o.lean||0)*.42:.1,Math.min(1,dt*8));fn.rotation.y=lerp(fn.rotation.y,p.ride?-(o.lean||0)*.7:.35,Math.min(1,dt*7));bar.w.rotation.x+=dt*Math.min(30,(p.ride?Math.abs(o.v||0)*3.2:0)+wind*7);bar.rotation.z=p.ride?Math.min(.25,(o.v||0)*.02):0;K.litBy(m,o.x,o.y+.5,o.z)}
  const near=on&&hyp(p.x-AX,p.z-AZ)<70;if(near&&!stand){stand=node(K.scene);stand.position.set(AX,floor(),AZ);stand.rotation.y=-.6;stand.add(part(m,G=>{for(const s of[-1,1]){tb(G,0,.4,.02,.3,.02,.3,0xb08a56,{x:s*.28});tb(G,0,.4,.3,.02,.3,.02,0xa67f4c,{z:s*.28});tb(G,.16,.2,.302,.022,.302,.022,0x8a673c,{z:s*.28})}tb(G,.02,.36,.26,.26,.26,.26,0xd9bf6a);for(let i=0;i<14;i++){const a=i*2.4;tb(G,.34,.42+i%3*.02,.02,.008,.05,.008,0xe6cf86,{x:Math.cos(a)*.2,z:Math.sin(a)*.2,tx:.03})}tb(G,.1,.34,.012,.24,.012,.24,0xf6efda,{x:.31});for(let i=0;i<3;i++)tb(G,.27-i*.06,.285-i*.06,.013,.16-i*.03,.013,.16-i*.03,0x7a3a34,{x:.312})}));
   C.forEach((_,i)=>{const a=i*.9,n=one(m,i,.62);n.position.set(i?Math.cos(a)*.17:0,1.0+((i*37)%5)*.075,i?Math.sin(a)*.17:0);n.rotation.set(Math.sin(a)*.16,.3-i*.17,-Math.cos(a)*.12);stand.add(n);sp.push(n)})}
  if(stand){stand.visible=near;if(near){sp.forEach((n,i)=>n.w.rotation.x+=dt*(.5+Math.max(0,Math.sin(t*.37+i*1.3))*2.6+wind*(6+i)));if(!bo)K.litBy(m,AX,floor()+.6,AZ)}}}});
/* ---------- the sound of it ---------- a small flutter, faster as you go */
let nt=0;W.NOISE.push((w,dt,n,room,K)=>{while(heard.length){const k=heard.shift(),g=K.amp(.5,K.out);K.puff(g,n,.05,.14,k==='take'?2600:1800,'bandpass',1.2);if(k==='stick')K.thud(g,n+.06,520,.15,.03)}const q=w.pin;if(!q)return;const v=q.on==='moped'?w.p.ride?w.moped.v:0:w.pinV||0;if(v<1.6||(nt-=dt)>0)return;nt=clamp(.32/v,.035,.2);const g=K.amp(clamp(v*.006,.01,.05)*(w.p.ride?.8:.6),K.out);K.puff(g,n,.016,.6,2100+rnd()*500,'bandpass',2)});
root.PIN={C,open,at:[AX,AZ]};
})(typeof window!=='undefined'?window:globalThis);
