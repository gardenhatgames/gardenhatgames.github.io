// A skateboard at the skate park beside the line. It's nobody's in particular; take it and ride. Push off, roll, turn; the bowl and the two ramps carry you by themselves. Jump and the board comes with you, jump again in the air and it goes round once under your feet. Land on the ledge or the rail and you slide along it.
// Leave it anywhere. When you're far enough away somebody has put it back. The three who skate there go on as before.
// w.board: riding it. BD: the board itself. In the park x, z are the park's own numbers (in_tracks.js), and hill() is the bowl and the ramps without their steps.
(function(root){
'use strict';
const W=root.WORLD,H=root.HANDS,{hear}=H,hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,wrap=a=>{a%=Math.PI*2;return a>Math.PI?a-Math.PI*2:a<-Math.PI?a+Math.PI*2:a},rnd=Math.random;
const FEEL={push:1.15,walk:3.7,run:5.4,drag:.11,air:.016,g:9.8,pop:2.75,turn:2.7,pump:.9,max:7.6};
const F0=.15,PARK={x0:-124.3,x1:-104.2,z0:43,z1:67},HOME=[-111.6,57.4,2.9],LINES=[[-107,51.45,54.35,.4,.3],[-106.99,57.45,60.15,.4,.05]]; // ledge and rail: x, from z to z, how high, half as wide
let T=null;const place=()=>{if(T)return T;const q=W.PC&&W.PC.places.find(q=>q.id==='skate'),p=q&&q.parts.find(p=>p.p==='tksk');if(!p)return null;T=p.T;const[x,z]=T.to(HOME[0],HOME[1]),[u,v]=T.to(HOME[0]+Math.cos(HOME[2]),HOME[1]+Math.sin(HOME[2]));home={x,z,a:Math.atan2(v-z,u-x)};Object.assign(BD,{x,z,y:F0+T.dy,a:home.a});return T};
const BD={x:0,z:0,y:0,a:0};let home=null;
/* the bowl and the ramps, as they'd be without steps */
const arc=k=>1-Math.sqrt(Math.max(.04,1-k*k*.96));
function hill(x,z){const u=Math.abs((x+117.25)/4.25),v=Math.abs((z-55)/5.5);let y=0;if(u<1&&v<1){const k=Math.pow(Math.pow(u,3.2)+Math.pow(v,3.2),1/3.2);if(k<1)y=-Math.sin(clamp((1-k)/.42,0,1)*Math.PI/2)}
 if(x>-110.6&&x<-106.6){for(const[z0,s,h]of[[47.1,-1,1.15],[63.4,1,1]]){const k=(z-z0)*s;if(k>0&&k<3.06)y=k<2.16?h*arc(k/2.16):h*.8}}return y}
const inPark=(x,z)=>{if(!T)return null;const q=T.back(x,z);return q[0]>PARK.x0&&q[0]<PARK.x1&&q[1]>PARK.z0&&q[1]<PARK.z1?q:null};
const ground=(w,x,z,y)=>{const q=inPark(x,z);return q?F0+T.dy+hill(q[0],q[1]):root.SIM.floorAt(x,z,y+.42,.1,w.solid).y};
// how steep it is this way
const steep=(w,x,z,y,cx,cz)=>{if(inPark(x,z)){const e=.05;return(ground(w,x+cx*e,z+cz*e,y)-ground(w,x-cx*e,z-cz*e,y))/(2*e)}const a=ground(w,x+cx*.7,z+cz*.7,y),b=ground(w,x-cx*.7,z-cz*.7,y),m=ground(w,x,z,y);return Math.abs(a-m)>.13||Math.abs(m-b)>.13?0:clamp((a-b)/1.4,-.4,.4)};
function take(w){const p=w.p;w.board={d:BD.a,ba:BD.a,s:0,st:1,vy:0,air:0,flip:0,fl:0,spin:0,push:0,cr:0,t:0,roll:0,y:BD.y,rail:null,wob:0,nx:0,nz:0};p.x=BD.x;p.z=BD.z;p.vx=p.vz=p.vy=0;if(Math.abs(wrap(BD.a-H.yaw()))>Math.PI/2)w.board.d=w.board.ba=wrap(BD.a+Math.PI);if(w.fruit)w.fruit=null;hear('bstep',p.x,p.z,1)}
function off(w,keep){const k=w.board;if(!k)return;w.board=null;const p=w.p;Object.assign(BD,{x:p.x,z:p.z,y:k.y,a:k.ba});if(!keep){const c=Math.cos(k.d),s=Math.sin(k.d);for(const q of[1,-1,.7,-.7]){const x=p.x-s*q*.45,z=p.z+c*q*.45;if(!root.SIM.fits||root.SIM.fits(x,p.y,z)){p.x=x;p.z=z;break}}}p.y=root.SIM.floorAt(p.x,p.z,p.y+.45,.12,w.solid).y;p.vx*=.3;p.vz*=.3;p.vy=0;p.on=true;hear('bstep',p.x,p.z,.7)}
/* ---------- riding ---------- */
W.TAKES.push((w,inp,dt,solve)=>{const k=w.board;if(!k)return false;const p=w.p;if(p.sit||p.ride||w.talk||w.swim){off(w,1);return false}k.t+=dt;const mx=inp.mx||0,mz=inp.mz||0,m=Math.min(1,hyp(mx,mz)),hop=!!inp.jump&&!k.jh;k.jh=!!inp.jump;p.jh=k.jh;
 const n=Math.max(1,Math.ceil(dt/.009)),h=dt/n,want=Math.atan2(mz,mx);let df=m>.15?wrap(want-k.d):0;
 if(k.air||k.rail){}else if(Math.abs(df)>2.2){k.s=Math.max(0,k.s-dt*(2.2+k.s*.7)*m);k.brk=1;if(k.s<.25){k.d=wrap(k.d+Math.sign(df||1)*dt*3.4);k.ba=k.d}}else{k.brk=0;if(k.s<.3&&Math.abs(df)>.4&&Math.abs(k.m||0)<.12)k.d+=Math.sign(df)*dt*3.2}
 // a foot on the ground, now and then
 const flat=!k.air&&!k.rail&&Math.abs(k.m||0)<.12,top=(inp.run?FEEL.run:FEEL.walk)*m;k.push=Math.max(0,k.push-dt);if(k.push>.62)k.s+=FEEL.push*dt/.3;else if(flat&&m>.3&&Math.abs(df)<1.1&&k.s<top-.45&&k.push<=0&&k.cr<.1){k.push=.92;hear('foot2',p.x,p.z,.6)}
 if(hop){if(k.rail){k.rail=null;k.air=1;k.vy=FEEL.pop*.8;k.at=0;hear('bpop',p.x,p.z,1)}else if(!k.air){k.air=1;k.at=0;k.vy=(k.m||0)*k.s/hyp(1,k.m||0)+FEEL.pop;k.s=k.s/hyp(1,k.m||0);k.fl=0;hear('bpop',p.x,p.z,1)}else if(k.air&&!k.fl&&k.at>.05)k.fl=.001}
 const y00=k.y;for(let i=0;i<n;i++){let c=Math.cos(k.d),s=Math.sin(k.d);
  if(k.rail){const L=k.rail,q=T.back(p.x,p.z);k.s=Math.max(0,k.s-h*.9);const z=q[1]+k.rd*k.s*h,x=q[0]+(L[0]-q[0])*Math.min(1,h*12),[X,Z]=T.to(x,z);p.x=X;p.z=Z;k.y=F0+T.dy+L[3];if(z<L[1]||z>L[2]||k.s<.3){k.rail=null;k.air=1;k.at=.3;k.vy=k.s<.3?0:.3}continue}
  if(k.air){k.at+=h/1;k.vy-=FEEL.g*h;p.x+=c*k.s*h;p.z+=s*k.s*h;const y0=k.y;k.y+=k.vy*h;if(m>.3)k.ba+=clamp(wrap(want-k.ba),-1,1)*h*(Math.abs(df)>.35?3.4:0);const g=ground(w,p.x,p.z,k.y);
   // onto the ledge, or the rail
   const q=inPark(p.x,p.z);if(q&&k.vy<0)for(const L of LINES)if(Math.abs(q[0]-L[0])<L[4]+.2&&q[1]>L[1]&&q[1]<L[2]&&y0>=F0+T.dy+L[3]-.05&&k.y<=F0+T.dy+L[3]+.05){const[u,v]=T.to(q[0],q[1]+1),r=Math.atan2(v-p.z,u-p.x),e=Math.cos(k.d-r);if(Math.abs(e)>.72){k.rail=L;k.rd=e>0?1:-1;k.d=e>0?r:wrap(r+Math.PI);k.air=0;k.vy=0;k.fl=0;hear('bland',p.x,p.z,.7);break}}
   if(k.rail)continue;
   if(k.y<=g){const mm=steep(w,p.x,p.z,g,c,s),v0=k.vy;k.y=g;k.air=0;k.m=mm;const cs=1/hyp(1,mm);k.s=Math.max(0,k.s*cs+k.vy*mm*cs);let o=wrap(k.ba-k.d);if(Math.abs(o)>Math.PI/2){o=wrap(o+Math.PI);k.st=-k.st}k.ba=k.d+o;const bad=k.fl>0&&k.fl<.92||Math.abs(o)>.75;k.fl=0;hear('bland',p.x,p.z,clamp(-v0/4,.35,1));if(bad){k.s*=.25;k.wob=.7}k.cr=Math.max(k.cr,clamp(-v0/5,.25,.9));k.land=.3}
   continue}
  // rolling: down is faster, up is slower, and a slope across you turns you down it
  const mm=k.m=steep(w,p.x,p.z,k.y,c,s),nx=steep(w,p.x,p.z,k.y,-s,c),cs=1/hyp(1,mm);k.n=nx;k.s+=-FEEL.g*mm*cs*h;
  if(m>.3&&mm<-.1)k.s+=FEEL.pump*m*h;const dr=(FEEL.drag+FEEL.air*k.s*k.s)*h;k.s=k.s>0?Math.max(0,k.s-dr):Math.min(0,k.s+dr);
  if(k.s<0){k.s=-k.s;k.d=wrap(k.d+Math.PI);k.st=-k.st;c=-c;s=-s;k.back=.5}
  k.d+=clamp(-FEEL.g*nx/hyp(1,nx)/Math.max(k.s,.9),-4,4)*h*.8;
  if(!k.brk&&m>.15&&k.s>.1&&!(k.back>0)){const r=FEEL.turn/(1+k.s*.12)*(Math.abs(mm)>.25?.62:1);k.d+=clamp(df*3,-r,r)*h*Math.min(1,.25+k.s);df=wrap(want-k.d)}
  k.back=Math.max(0,(k.back||0)-h);k.d=wrap(k.d);k.ba+=wrap(k.d-k.ba)*Math.min(1,h*14);
  k.s=Math.min(k.s,FEEL.max);p.x+=Math.cos(k.d)*k.s*cs*h;p.z+=Math.sin(k.d)*k.s*cs*h;const g=ground(w,p.x,p.z,k.y),rise=k.s*cs*mm;
  if(g<k.y+rise*h-.035){k.air=1;k.at=.1;k.vy=clamp(rise,-3,4.2);k.s*=cs;k.y+=rise*h}else k.y=g}
 // walls, people and the ledge, seen from the side
 const q=inPark(p.x,p.z);if(q&&!k.rail&&!k.air&&k.y<F0+T.dy+.25){const L=LINES[0];if(Math.abs(q[0]-L[0])<L[4]+.12&&q[1]>L[1]-.12&&q[1]<L[2]+.12){const a=L[0]+(q[0]<L[0]?-1:1)*(L[4]+.13),[X,Z]=T.to(a,q[1]);p.x=X;p.z=Z;k.s*=1-dt*3}}
 const ox=p.x,oz=p.z;p.y=k.y+(q?.3:0);p.on=!k.air;p.vy=0;solve(p,w.solid,w);const bx=p.x-ox,bz=p.z-oz,bd=hyp(bx,bz);if(bd>1e-4){const into=-(bx*Math.cos(k.d)+bz*Math.sin(k.d))/bd;if(into>.25){if(k.s>1.4)hear('bhit',p.x,p.z,clamp(k.s/4,.3,1));k.s*=Math.max(0,1-into*into*1.0);if(into<.85){const t=Math.atan2(bz,bx),a=wrap(k.d-t)>0?t+Math.PI/2:t-Math.PI/2;k.d+=wrap(a-k.d)*Math.min(1,dt*10)}}}
 for(const o of W.TKSK||[])if(o.x!==undefined&&T){const[X,Z]=T.to(o.x,o.z),e=hyp(p.x-X,p.z-Z);if(e<.8&&e>1e-3){p.x=X+(p.x-X)/e*.8;p.z=Z+(p.z-Z)/e*.8;k.s*=1-dt*4}}
 if(W.wet&&W.wet(p.x,p.z)!==null&&k.y<W.wet(p.x,p.z)-.1){off(w,1);return false}
 if(!q&&!k.air)k.y=ground(w,p.x,p.z,k.y);p.y=k.y;p.vis+=(k.y-p.vis)*Math.min(1,dt*(q||k.air?40:16));const cs=1/hyp(1,k.air?0:k.m||0);p.vx=Math.cos(k.d)*k.s*cs;p.vz=Math.sin(k.d)*k.s*cs;p.sp=k.s*cs;p.f=wrap(k.ba+k.st*1.25);p.on=true;
 if(k.fl>0){const f0=k.fl;k.fl=Math.min(1,k.fl+dt/.33);if(f0<.5&&k.fl>=.5)hear('bflip',p.x,p.z,.6)}k.wob=Math.max(0,k.wob-dt);k.land=Math.max(0,(k.land||0)-dt);
 const cr=k.air?.55:hop?.8:clamp(Math.abs(k.n||0)*.35+Math.abs(k.m||0)*.3+(inp.jump?.3:0),0,.75);k.cr+=(cr-k.cr)*Math.min(1,dt*(k.air?9:6));k.lean=lerp(k.lean||0,k.air||k.rail?0:clamp(wrap(k.d-(k.d0===undefined?k.d:k.d0))/dt*k.s*.045,-.42,.42),Math.min(1,dt*7));k.d0=k.d;
 k.rum=(k.rum||0)-dt;if(!k.air&&k.s>.25&&k.rum<0){k.rum=.09;hear(k.rail?'bgrind':'broll',p.x,p.z,clamp(k.s/5,.12,1));k.rol=(k.rol||0)+k.s*.09;if(!k.rail&&k.rol>1.9){k.rol=0;hear('bseam',p.x,p.z,clamp(k.s/5,.15,.8))}}
 return true});
W.STEPS.push((w,dt)=>{if(!place())return;if(!w.board){const d=hyp(BD.x-w.p.x,BD.z-w.p.z);if(d>70&&(BD.x!==home.x||BD.z!==home.z))Object.assign(BD,{x:home.x,z:home.z,a:home.a,y:F0+T.dy});if(d<60&&d>2)BD.seen=1}});
W.FOCUS.push((w,try_)=>{const p=w.p,k=w.board;if(k){if(!k.air&&!k.rail&&k.s<1.7&&k.t>.4)try_('small',{label:'Step off',go:()=>off(w)},p.x,p.y,p.z,1,.35);return}if(!T||p.sit||w.play||w.pong||w.swim)return;if(hyp(BD.x-p.x,BD.z-p.z)<1.15&&Math.abs(BD.y-p.y)<.9)try_('small',{label:'Ride the board',go:take},BD.x,p.y,BD.z,1.2,-.35)});
/* ---------- the look of it ---------- */
W.LIVE.push(K=>{const{THREE,part,tb,scene,node}=K;let R=null,m,wh=[],was=0;const Q=[];const v=()=>new THREE.Vector3(),up=v(),fw=v(),sd=v(),M=null;
 const make=()=>{m=K.mat(true);R=node(scene);const bd=R.bd=node(R);bd.position.y=.055;bd.add(part(m,G=>{const c=0x3f7a6a;tb(G,.035,.055,.29,.1,.29,.1,c);for(const s of[-1,1]){tb(G,.045,.09,.07,.095,.055,.088,c,{x:s*.345,tx:s*.03});tb(G,0,.035,.022,.075,.03,.05,0x9aa3a6,{x:s*.2})}tb(G,.055,.06,.285,.092,.285,.092,0x26282f);tb(G,.03,.035,.12,.05,.12,.05,0xe8b84a)}));for(const s of[-1,1]){const q=node(bd,s*.2,-.025,0);q.add(part(m,G=>{for(const z of[-.085,.085]){tb(G,-.028,.028,.02,.018,.02,.018,0xf1ece0,{z});tb(G,-.02,.02,.028,.018,.028,.018,0xe6e0d0,{z})}}));wh.push(q)}};
 const E=new THREE.Matrix4(),Z1=v(),qa=new THREE.Quaternion(),qb=new THREE.Quaternion();
 return(w,t,dt)=>{const k=w.board,p=w.p,B=H.me;if(was&&!k&&B){B.R.rotation.set(0,-p.f,0);B.l[0].rotation.x=B.r[0].rotation.x=0;B.T.rotation.y=0;B.K.rotation.y=0;was=0}
  if(!T||hyp(BD.x-p.x,BD.z-p.z)>60&&!k){if(R)R.visible=false;return}if(!R)make();R.visible=true;const X=k?p.x:BD.x,Zz=k?p.z:BD.z,Y=k?p.vis:BD.y;K.litBy(m,X,Y,Zz);
  if(!k){R.position.set(X,Y,Zz);R.rotation.set(0,-BD.a,0);R.bd.rotation.set(0,0,0);return}was=1;
  // up is where the slope says, a little late
  const q=inPark(p.x,p.z);let gx=0,gz=0;if(q&&!k.air&&!k.rail){gx=steep(w,p.x,p.z,k.y,1,0);gz=steep(w,p.x,p.z,k.y,0,1)}else if(!q&&!k.air){const g=steep(w,p.x,p.z,k.y,Math.cos(k.d),Math.sin(k.d));gx=g*Math.cos(k.d);gz=g*Math.sin(k.d)}const e=1-Math.exp(-dt*(k.air?4:14));k.nx+=(gx-k.nx)*e;k.nz+=(gz-k.nz)*e;
  up.set(-k.nx,1,-k.nz).normalize();const nose=k.air?clamp(.42-k.at*1.6,-.05,.42):k.brk&&k.s>.3?.16:0;fw.set(Math.cos(k.ba),0,Math.sin(k.ba));fw.addScaledVector(up,-fw.dot(up)).normalize();sd.crossVectors(fw,up);E.makeBasis(fw,up,sd);R.quaternion.setFromRotationMatrix(E);R.position.set(X,Y,Zz);R.bd.rotation.set((k.lean||0)*.5*1+(k.fl>0?k.fl*Math.PI*2:0),0,nose*(1));R.bd.position.y=.055+(k.fl>0?.12*Math.sin(k.fl*Math.PI):0)+nose*.12;for(const q of wh)q.rotation.z=-(k.roll+=k.s*dt/.028*.5);
  if(!B)return;// you, sideways on it
  const c=clamp(k.cr+(k.wob>0?.2:0),0,1),pu=k.push>.3?Math.sin((.92-k.push)/.62*Math.PI):0,wb=k.wob>0?Math.sin(k.wob*22)*k.wob*.5:0,a=p.f;fw.set(Math.cos(a),0,Math.sin(a));const uu=Z1.copy(up);uu.y+=.55;uu.normalize();fw.addScaledVector(uu,-fw.dot(uu)).normalize();sd.crossVectors(fw,uu);E.makeBasis(fw,uu,sd);qa.setFromRotationMatrix(E);// and into the turn
  qb.setFromAxisAngle(sd.set(Math.cos(k.ba),0,Math.sin(k.ba)),(k.lean||0)*.9+wb*.4);qa.premultiply(qb);B.R.quaternion.copy(qa);const hi=.115+(k.air?.03:0);B.R.position.set(X+up.x*hi,Y+up.y*hi,Zz+up.z*hi);
  const g=k.g||(k.g=[0,0,0,0,0,0,0,0,0,.86]),st=k.st,to=[.25+c*.75,-.05+c*.75,-.4-c*1.3,-.35-c*1.3,.5+wb,-.5-wb,.3,.3,-.12-c*.3,.81-c*.24];if(k.air){to[0]+=.25;to[1]+=.2;to[4]=1.1;to[5]=-.9}const L=st>0?1:0;if(pu>0){to[L]=.55-pu*1.15;to[2+L]=-.25-.4*Math.abs(Math.cos(pu*3));to[4]=.5+pu*.3;to[9]-=.05}
  const f=1-Math.exp(-dt*15);for(let i=0;i<10;i++)g[i]+=(to[i]-g[i])*f;B.l[0].rotation.set(.2,0,g[0]);B.r[0].rotation.set(-.2,0,g[1]);B.l[1].rotation.z=g[2];B.r[1].rotation.z=g[3];B.al[0].rotation.set(.42+c*.25,0,g[4]);B.ar[0].rotation.set(-.42-c*.25,0,g[5]);B.al[1].rotation.z=g[6];B.ar[1].rotation.z=g[7];B.T.rotation.set(0,st*.8,g[8]);B.lean=g[8];B.H.position.y=g[9];B.K.rotation.y=st*.35;B.blob.visible=!k.air||true;const gy=ground(w,p.x,p.z,k.y);B.blob.position.set(p.x,gy+.05,p.z);if(q&&(Math.abs(gx)+Math.abs(gz)>.08))B.blob.visible=false}});
const Q=H.SOUND;Q.broll=(g,n,v,K)=>{K.puff(g,n,.13,.13*v,520+v*260,'bandpass',.8);K.puff(g,n,.12,.07*v,180,'lowpass',.7)};Q.bseam=(g,n,v,K)=>{K.thud(g,n,240,.22*v,.03);K.thud(g,n+.055/Math.max(v,.2)*.6,230,.2*v,.03)};Q.bpop=(g,n,v,K)=>{K.thud(g,n,420,.6,.05);K.puff(g,n,.03,.35,1700)};Q.bland=(g,n,v,K)=>{K.thud(g,n,170,.7*v,.09);K.thud(g,n+.02,330,.35*v,.05);K.puff(g,n,.05,.25*v,900)};Q.bgrind=(g,n,v,K)=>{K.puff(g,n,.12,.16*v,1500,'bandpass',2.5);K.puff(g,n,.12,.09*v,3100,'bandpass',4)};Q.bhit=(g,n,v,K)=>{K.thud(g,n,130,.6*v,.12);K.puff(g,n,.06,.3*v,700)};Q.bstep=(g,n,v,K)=>{K.thud(g,n,260,.35*v,.05)};Q.foot2=(g,n,v,K)=>{K.puff(g,n,.07,.16*v,1300)};Q.bflip=(g,n,v,K)=>{K.puff(g,n,.04,.1*v,1900)};
root.SKATE={BD,FEEL,hill,ground,take,off,place,LINES,inPark,get T(){return T}};
})(typeof window!=='undefined'?window:globalThis);
