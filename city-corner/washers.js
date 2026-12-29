// The window washers: two of them on a platform, high up on a tall building downtown, five buildings, one for each day of the working week. They start at the top and come down floor by floor, and at noon they sit on it at the bottom and eat.
// The dust on those windows is real: it comes back day by day, and where they've been this morning the glass is clean. W.WASHERS: {AT,now(w),get cur}
(function(root){
'use strict';
const W=root.WORLD,T=root.TOUCH;if(!W||!T||!T.frame)return;const C=W.CITY,{hyp,clamp}=C,PI=Math.PI,F0=W.F0,FH=3.15,sin=Math.sin,cos=Math.cos;
const IDS=['b99.5','b91.3','b105.2','b84.0','b98.0'];// Monday to Friday
const AT=IDS.map((id,i)=>{for(const b of C.BLOCKS)for(const l of b.lots)if(l.id===id){const P=C.lotPlan(l),[a,e]=l.c,L=hyp(e[0]-a[0],e[1]-a[1]),ux=(e[0]-a[0])/L,uz=(e[1]-a[1])/L,f=Math.atan2(ux,-uz),n=Math.max(1,Math.round(L/4.3)),pl=Math.min(3.3,L/n-.25)/2,strip=P.win==='strip',ds=(P.doors||[]).filter(d=>!d.side).map(d=>d.a+d.w/2);
 // f points out to the street; at(r,u): r out from the wall, u along it
 const at=(r,u)=>[a[0]+ux*u-uz*r,a[1]+uz*u+ux*r];let g=L/2,gb=-9;for(let u=pl+.2;u<=L-pl-.2;u+=.1){const q=Math.min(3,...ds.map(d=>Math.abs(d-u)-pl))-Math.abs(u-L/2)*.02;if(q>gb){gb=q;g=u}}
 return{i,id,l,P,L,f,n,pl,strip,at,g,y:(l.y||0)+F0,N:P.tall,roof:P.h||P.tall*FH,x:at(0,L/2)[0],z:at(0,L/2)[1],w0:strip?.95:.95,w1:strip?2.4:2.75}}return null}).filter(Boolean);
const V=[{name:'Fonzie',look:{skin:0xe3b48f,hair:0xa8502c,top:0xe8742c,legs:0x3a4654,style:'beard',h:1.04,cap:0xe8742c},hello:["You can come under it. You'll get wet, but you can come under it."],again:["Still dry? Give it a minute."],now:{ready:["We do the ropes twice. Then he does them, because he doesn't trust how I do them twice.","Top first. If you start at the bottom you do the bottom again."],lunch:["Cheese. It was cheese at the top as well, but there's more wind in it up there.","On the sixth there's a man who holds up signs. Today it said LEFT CORNER."],done:["That's it. It rains tomorrow, probably.","Look at that. Then look at the one next to it. I'm not saying anything."],any:["Mind the bucket."]},self:["My wife asks what I saw. People with their shoes off, mostly."],bye:["Look up now and then."]},
 {name:'Keala',look:{skin:0xa56a48,hair:0x191516,top:0xe8742c,legs:0x2f3844,style:'bun',h:.98},hello:["Don't lean on the rope, love. It's not decoration."],again:["You again. The rope's still not decoration."],now:{ready:["The first ten minutes your legs don't believe you. Then they do.","If it blows we stay down. I decide that. He'd go up in anything."],lunch:["I get the side with the sun till noon, he gets it after. That's the whole agreement.","There's a woman on the fourth who waters a plastic fern. I'm never going to tell her."],done:["My arms are still doing it. Look.","I dropped a sponge off the eighth once. A gull got it. It was very disappointed."],any:["Watch the hose."]},self:["I'm fine up there. It's ladders I don't like."],bye:["Careful, that bit's slippery."]}];
const TALK=[[[0,"You missed a bit."],[1,"That's on the inside."],[0,"It's always on the inside."]],[[1,"Who's that on the third with the cake?"],[0,"Somebody's leaving."],[1,"Good cake, though."]],[[0,"Would you rather have rain or pigeons?"],[1,"Rain apologizes."]],[[1,"One more and a half."],[0,"You always say a half."]],[[0,"He waved."],[1,"He was opening the blind."]]];
/* ---------- when ---------- */
const UP=8.1,NOON=12,BACK=12.75,OFF=16.3,HOME=17.1,WORK=(NOON-UP)+(OFF-BACK);
const calm=w=>T.dry(w)&&!(w.sky&&w.sky.c>.85&&w.sky.r>.02);
// where in the day's work they are: cells, counted from the top of the first drop, 0..n*(N-1)
const cells=P=>P.n*(P.N-1),done=(P,h)=>{const q=h<UP?0:h<NOON?h-UP:h<BACK?NOON-UP:h<OFF?h-BACK+NOON-UP:WORK;return q/WORK*cells(P)};
const now=w=>{const d=T.wday(w),P=d>0&&d<6?AT[d-1]:null;return P||null};
// how dusty a cell is: 0 clean, 1 a week old
const dust=(w,P,c)=>{const d=T.wday(w),h=w.hour%24;let age=(d-(P.i+1)+7)%7;if(age===0)age=c<done(P,h)?0:7;return clamp((age-.4)/6,0,1)};
let cur=null,tick=0,OB=[];W.WASHERS={AT,now,done,dust,get cur(){return cur}};
W.POSE.wwash=(t,a)=>{const u=t*1.9+a.i;return{ar:[.35,2.0+sin(u)*.42],el:[.75,.28+.18*sin(u*2)],ry:sin(u*.5)*.12,lean:-.03}};W.POSE.wdip=(t,a)=>({lean:.32,ar:[.5,.75+.2*sin(t*5)],el:[.2,.2]});W.POSE.weat=(t,a)=>{const b=sin(t*.7+a.i)>.55;return{ar:[.55,b?1.35:.7],el:[1.0,b?1.75:1.05]}};
function begin(w,P){const h=w.hour%24,M={P,who:[],h0:h,cell:-1,t:0,said:0,ct:6+Math.random()*10};if(!(h>7.6&&h<HOME)||!now(w)||now(w)!==P)return M;const g=goal(w,M);M.u=g.u;M.y=g.y;M.on=1;V.forEach((v,k)=>{const a=T.put(w,'ww:'+k,v,{own:one,M,k,st:'on'});M.who.push(a)});ride(w,M,0);return M}
// where the platform should be just now
function goal(w,M){const P=M.P,h=w.hour%24,low={u:P.g,y:P.y+.02,m:h<UP?'ready':h<BACK&&h>=NOON?'lunch':h>=OFF?'done':'ready'};if(h<UP||h>=NOON&&h<BACK||h>=OFF||!calm(w)||M.stay)return low;const c=Math.min(cells(P)-1,Math.floor(done(P,h))),i=Math.floor(c/(P.N-1)),f=P.N-1-c%(P.N-1);return{u:P.L*(i+.5)/P.n,y:P.y+f*FH+.32,m:'wash',c,k:done(P,h)-c}}
const out=(P,y)=>{const q=clamp((y-P.y-3.6)/1.6,0,1);return 1.62-(1.62-.62)*q*q*(3-2*q)};
function ride(w,M,dt){const P=M.P;M.r=out(P,M.y);const a=P.at(M.r,M.u);M.x=a[0];M.z=a[1];for(const q of M.who){if(q.st!=='on')continue;const lunch=q.sit>.02||q.mode==='lunch',s=q.k?1:-1,e=P.at(M.r+(lunch?.3:-.02),M.u+s*P.pl*.5);q.x=e[0];q.z=e[1];q.y=M.y+(lunch?.0:.09);q.sp=0}}
function one(w,a,dt){const M=a.M,P=M.P;a.sp=0;if(a.st==='go'){if(T.busy(w,a,dt))return;if(T.walk(w,a,dt,1.15)&&!T.seen(w,a.x,a.z,2)||hyp(a.x-w.p.x,a.z-w.p.z)>70){T.gone(w,a);M.who=M.who.filter(q=>q!==a)}return}
 const m=M.m||'ready';a.mode=m==='wash'?'ready':m;const low=M.y<P.y+.6;if(m==='lunch'&&low){a.f=P.f+(a.k?-.2:.2);a.bent=1;a.sit=clamp(a.sit+dt*2,0,1);T.as(a,'sit',.42);if(a.talk)a.look=Math.atan2(w.p.z-a.z,w.p.x-a.x);else a.look=null;return}
 if(a.sit>0){a.sit=Math.max(0,a.sit-dt*2);a.bent=0}if(a.talk&&low){T.busy(w,a,dt);a.spot=null;return}
 if(low){T.turn(a,P.f+(a.k?.9:-.9)+sin(w.t*.2+a.i)*.5,dt,2);T.as(a,sin(w.t*.31+a.k*2)>.5?'wdip':'stand');return}
 T.turn(a,P.f+PI,dt,6);T.as(a,M.still>.6?(sin(w.t*.45+a.k*2.4)>.86?'wdip':'wwash'):'stand')}
W.STEPS.push((w,dt)=>{const p=w.p;if(w.noFolk)return;const h=w.hour%24;
 if(tick++%20===0){if(cur){const d=hyp(cur.P.x-p.x,cur.P.z-p.z);if((d>135||cur.d!==T.day(w)||Math.abs(h-cur.lh)>.5)&&!cur.who.some(a=>a.talk)){for(const a of cur.who)T.gone(w,a);cur=null;OB=[]}}if(!cur){const P=now(w);if(P&&hyp(P.x-p.x,P.z-p.z)<120){cur=begin(w,P);cur.d=T.day(w)}}}
 const M=cur;if(!M)return;M.lh=h;const P=M.P;
 // it's put up and taken away while nobody looks
 if(!M.on&&now(w)===P&&h>7.6&&h<OFF-1&&tick%20===5&&!T.seen(w,...P.at(1.5,P.g),4)){const d=M.d;Object.assign(M,begin(w,P));for(const a of M.who)a.M=M;M.d=d;M.lh=h}
 if(M.on&&h>=HOME&&!M.over){M.over=1;M.who.forEach((a,k)=>{a.st='go';a.spot=null;a.sit=0;a.bent=0;const s=P.i%2?1:-1,g=(r,u)=>{const e=P.at(r,u);return[e[0],e[1],P.y]};a.way=[g(1.0+k*.5,M.u+(k?P.pl:-P.pl)*.3+s*P.pl*1.3),g(1.0+k*.5,P.L/2+s*(P.L/2+7)),g(1.1+k*.5,P.L/2+s*(P.L/2+13))]})}
 if(M.on&&M.over&&!M.who.length&&!T.seen(w,M.x,M.z,4)){M.on=0;OB=[];return}
 if(!M.on)return;if(!M.over){const g=goal(w,M);M.m=g.m;M.c=g.c;M.k=g.k;
  // sideways only when it hangs at the top or stands at the bottom; the rope runs slowly
  const top=P.y+(P.N-1)*FH+.3,du=g.u-M.u;let ty=g.y;if(Math.abs(du)>.05){if(M.y<top-.05&&M.y>P.y+.1&&g.m==='wash')ty=top;else if(M.y>=top-.06||M.y<P.y+.6)M.u+=clamp(du,-dt*.8,dt*.8);if(g.m!=='wash'&&M.y<P.y+4.5)M.u+=clamp(du,-dt*.8,dt*.8)}
  let v=clamp(ty-M.y,-dt*1.5,dt*1.5);
  if(v<0&&M.y<P.y+3.2){const dx=p.x-M.x,dz=p.z-M.z,c=cos(P.f),s=sin(P.f),r=dx*c+dz*s,u=-dx*s+dz*c;if(Math.abs(r)<.8&&Math.abs(u)<P.pl+.4&&p.y<M.y-.1)v=0}
  M.y+=v;M.moving=Math.abs(v)>1e-4||Math.abs(du)>.05;M.still=M.moving?0:(M.still||0)+dt;if(M.moving&&(M.hum=(M.hum||0)-dt)<0){M.hum=.21;T.hear('winch',M.x,M.z,clamp(1-(M.y-P.y)/40,.2,1)*.6)}else if(M.still>.7&&g.m==='wash'&&(M.sq=(M.sq||1)-dt)<0){M.sq=1.6+Math.random()*2;T.hear('squeak',M.x,M.z,clamp(1-(M.y-P.y)/26,.05,1)*.5)}
  // what falls off it
  if(g.m==='wash'){const w1=W.WETS.find(q=>q.ww);const e=P.at(1.3,M.u);if(w1){w1.x=e[0];w1.z=e[1]}else W.WETS.push({ww:1,x:e[0],y:P.y,z:e[1],rx:.7,rz:1.5,f:P.f,k:.5})}}
 ride(w,M,dt);
 if((M.ct-=dt)<0){M.ct=18+Math.random()*16;if(M.y<P.y+.6&&M.who.length===2&&!M.over){const L=TALK[(M.said++ +T.day(w))%TALK.length];T.chat(w,L.map(([k,s])=>[M.who[k].id,s]))}}
 OB=M.y<P.y+2.6?[C.ob(M.x,M.z,P.pl,.4,-sin(P.f),cos(P.f),M.y-.1,M.y+.42,{nocam:1})]:[]});
W.STEPS.push(w=>{if(tick%20===7&&(!cur||!cur.on||cur.m!=='wash')&&W.WETS.some(q=>q.ww))W.WETS=W.WETS.filter(q=>!q.ww)});
W.LANDS.push({id:'washers',has:(x,z)=>!!cur&&!!cur.on&&hyp(x-cur.x,z-cur.z)<4,h:()=>null,near:()=>OB});
T.KIND.winch=(K,g,n)=>{K.puff(g,n,.24,.18,240,'bandpass',4);K.puff(g,n+.1,.05,.12,1900,'bandpass',5)};
T.KIND.squeak=(K,g,n)=>{const o=K.ac.createOscillator(),v=K.amp(0,g),f=1500+Math.random()*500;o.type='sine';o.frequency.setValueAtTime(f,n);o.frequency.linearRampToValueAtTime(f*1.3,n+.22);o.frequency.linearRampToValueAtTime(f*.95,n+.4);o.connect(v);v.gain.setValueAtTime(0,n);v.gain.linearRampToValueAtTime(.05,n+.04);v.gain.linearRampToValueAtTime(0,n+.42);o.start(n);o.stop(n+.45)};
T.sight({t:["Two of them, right up by the roof. One is whistling. It gets here late.","A drop lands next to your shoe. Then one doesn't land next to your shoe.","From down here they're two orange dots and an arm."],r:2.2},w=>{const M=cur;if(!M||!M.on||M.y<M.P.y+4)return null;const e=M.P.at(3.1,M.u);return[e[0],M.P.y-.1,e[1]]});
/* ---------- what it looks like ---------- */
W.LIVE.push(K=>{const{THREE,node,part,tb,scene}=K,m=K.mat(true),R=node(scene),rope=node(scene),dav=node(scene);let L=null,pl=0;
 const build=P=>{for(const g of[R,rope,dav]){g.children.slice().forEach(c=>{g.remove(c);if(c.geometry)c.geometry.dispose()})}pl=P.pl;const al=0xb9bec4,or=0xe07a2c;// x: out from the wall, z: along it
  R.add(part(m,G=>{tb(G,0,.07,.36,P.pl,.36,P.pl,0x8d9298);for(const x of[-.34,.34]){tb(G,x>0?.98:.72,x>0?1.03:.77,.02,P.pl,.02,P.pl,or,{x});if(x>0)tb(G,.5,.54,.015,P.pl,.015,P.pl,or,{x});tb(G,.07,.2,.012,P.pl,.012,P.pl,al,{x});for(const z of[-1,0,1])tb(G,.07,x>0?1:.74,.02,.02,.02,.02,al,{x,z:z*(P.pl-.03)})}for(const s of[-1,1]){tb(G,.07,1.95,.025,.03,.025,.03,al,{z:s*(P.pl-.04)});tb(G,.3,.62,.1,.09,.1,.09,0x4a5058,{z:s*(P.pl-.16),x:.16})}tb(G,.07,.36,.12,.12,.14,.14,0x3f7fb0,{x:.12});tb(G,.34,.37,.12,.12,.12,.12,0xeef4f6,{x:.12});tb(G,.07,.3,.1,.1,.12,.12,0xd8c040,{x:.14,z:P.pl*.72})}));
  for(const s of[-1,1]){const r=part(m,G=>tb(G,0,1,.011,.011,.011,.011,0x33363a),false);r.position.z=s*(P.pl-.04);rope.add(r)}
  dav.add(part(m,G=>{for(const s of[-1,1]){tb(G,-.1,1.05,.05,.05,.05,.05,or,{x:-.75,z:s*(P.pl-.04)});tb(G,.95,1.05,.76,.04,.76,.04,or,{x:-.02,z:s*(P.pl-.04)});tb(G,-.05,.3,.22,.2,.22,.2,0x6b6f74,{x:-1.1,z:s*(P.pl-.04)})}}))};
 // the glass: one quad for each pane, laid over it. Dust, then soap, then nothing
 const mat=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),SH=new Map();
 const sheet=P=>{let s=SH.get(P.i);if(s)return s;const pos=[],col=[],idx=[],cell=[];const q=(a0,a1,y0,y1,r,c)=>{const n=pos.length/3;for(const[a,y]of[[a0,y0],[a1,y0],[a1,y1],[a0,y1]]){const e=P.at(r,a);pos.push(e[0],y,e[1]);col.push(1,1,1,0)}idx.push(n,n+1,n+2,n,n+2,n+3);cell.push([c,y0,y1])};
  for(let f=1;f<P.N;f++){const z=P.y+f*FH,n=P.strip?Math.max(1,Math.round((P.L-.6)/2)):Math.max(1,Math.round((P.L-.3)/2.2)),w=(P.L-(P.strip?.6:.3))/n;for(let k=0;k<n;k++){const a=P.strip?.3+w*k:.15+w*k+.12,b=P.strip?a+w-.05:a+w-.24,i=Math.min(P.n-1,Math.floor((a+b)/2/(P.L/P.n))),c=i*(P.N-1)+(P.N-1-f);q(a,b,z+P.w0,z+P.w1,P.strip&&f<3?-.1:.05,c)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,4));g.setIndex(idx);g.computeBoundingSphere();const M=new THREE.Mesh(g,mat);M.renderOrder=2;M.visible=false;scene.add(M);s={M,g,cell,t:0};SH.set(P.i,s);return s};
 const paint=(w,s,P)=>{const c=s.g.attributes.color,A=c.array,D=cur&&cur.P===P&&cur.on&&cur.m==='wash'&&cur.still>.3?cur:null;s.cell.forEach(([k,y0,y1],i)=>{let r=.70,g=.62,b=.48,al=dust(w,P,k)*.42,lo=al;if(D&&D.c===k){const u=clamp((D.k-.12)/.8,0,1),so=clamp(u*5,0,1);al=lo=.42*(1-so);if(so>0){r=.94;g=.97;b=1;lo=.62*so*clamp((1-u)*2.2,0,1);al=lo*clamp(1.6-u*3,0,1)}}const o=i*16;for(let v=0;v<4;v++){A[o+v*4]=r;A[o+v*4+1]=g;A[o+v*4+2]=b;A[o+v*4+3]=v<2?lo:al}});c.needsUpdate=true};
 return(w,t,dt)=>{const M=cur,sealed=K.sealed(),p=w.p;const day=clamp(1-K.night()*.86,.1,1);mat.color.setScalar(day);for(const P of AT){const near=!sealed&&hyp(P.x-p.x,P.z-p.z)<118;if(!near){const s=SH.get(P.i);if(s)s.M.visible=false;continue}const s=sheet(P);s.M.visible=true;if((s.t-=dt)<0){s.t=M&&M.P===P&&M.m==='wash'?.12:1.5;paint(w,s,P)}}
  R.visible=rope.visible=dav.visible=false;if(!M||!M.on||sealed)return;const P=M.P;if(L!==P){L=P;build(P)}R.visible=rope.visible=dav.visible=true;const sw=M.y>P.y+1?sin(t*.7)*.012:0;R.position.set(M.x,M.y,M.z);R.rotation.y=-P.f;R.rotation.z=sw;const top=P.y+P.roof+.55-(P.y-(P.l.y||0));dav.position.set(...(e=>[e[0],top-.65,e[1]])(P.at(-.02,M.u)));dav.rotation.y=-P.f;
  // the ropes: from the arms on the roof down to the platform, wherever it hangs
  const e=P.at(.72,M.u),h=top+.3-(M.y+1.9),dx=(M.x-e[0])*cos(P.f)+(M.z-e[1])*sin(P.f);rope.position.set(M.x,M.y+1.9,M.z);rope.rotation.set(0,-P.f,0);for(const c of rope.children){c.scale.y=h;c.rotation.z=Math.atan2(dx,h)}K.litBy(m,M.x,M.y,M.z)}});
})(typeof window!=='undefined'?window:globalThis);
