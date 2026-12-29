// The bumper cars: nine little cars with a rubber ring round them, on a steel floor under a roof that hums. The man throws the switch, everybody drives, and when he takes it off again they all roll to a stop where they are.
// The cars are heavy and a bit slow to answer. When they hit, they push each other round, and whoever's in them gets thrown about. The others drive for themselves; you're one car among nine.
// Numbers to change first: PULL (how hard it pulls), DRAG (with PULL it makes the top speed), TURN, BOUNCE, RUN (how long the power's on), LOAD (how long it's off).
(function(root){
'use strict';
const W=root.WORLD,G=root.FG,H=root.HANDS;if(!G||!G.want)return;const{hyp,clamp,lerp,wrap,rnd,pick,TAU,RED,CREAM,TEAL,YEL,WOOD,IRON,STEEL,CANV,mixc}=G;
const PULL=2.5,DRAG=.9,TURN=1.95,BOUNCE=.42,RUN=62,LOAD=17,N=9,A=5.5,B=7.4,CR=.56,CO=.3,INE=.34,SH=.4,CEIL=2.95,GW=.95,NC={nocam:1};
G.E.n=Math.max(G.E.n,54);
const q=G.put(19,25,Math.PI/2);{const F=[];for(const p of[-A,0,A])for(const d of[-B,0,B])F.push(G.gw(...q.at(p,d)));q.y=Math.max(...F)+.14}
const s={q,st:'rest',t:4,up:undefined,cov:0,hum:0},late=w=>!G.on(w)||w.hour%24>22.3,near=w=>hyp(w.p.x-q.x,w.p.z-q.z),me=w=>w.p.sit&&w.p.sit.bump?w.p.sit:null;
/* ---------- the cars. p to the right, d away, f counted from p toward d ---------- */
const CAR=[...Array(N)].map((_,i)=>({i,p:0,d:0,vp:0,vd:0,f:0,om:0,jp:0,jd:0,ap:0,ad:0,u:0,w:0,ai:null,hit:0,spark:0}));
const park=()=>CAR.forEach((c,i)=>{c.p=-3.6+(i%3)*3.4+rnd()*.5;c.d=-4.6+Math.floor(i/3)*4.4+rnd()*.6;c.f=rnd()*TAU;c.vp=c.vd=c.om=c.jp=c.jd=c.ap=c.ad=c.u=c.w=0;c.ai=null});park();
const lined=()=>CAR.forEach((c,i)=>{c.p=-4.4+(i%5)*2.2;c.d=5.9-(i>4?2.4:0);c.f=-Math.PI/2+(i*7%5-2)*.05;c.vp=c.vd=c.om=0});
const wf=c=>q.a-c.f;// the way it looks, in the world
const inCar=(c,x,z)=>{const a=Math.cos(c.f),n=Math.sin(c.f);return q.at(c.p+a*x+n*z,c.d+n*x-a*z)};// x ahead, z to its right
const place=k=>{const c=CAR[k>>1],e=inCar(c,-.2,k&1?.25:-.25);return{x:e[0],y:q.y+.06,z:e[1],f:wf(c),sit:SH}};
const P=(p,d,y=0)=>{const e=q.at(p,d);return[e[0],y===null?G.gw(e[0],e[1]):q.y+y,e[1]]};
const ride=G.Ride({id:'bump',seats:N*2,line:6,fill:.62,place,floor:()=>q.y,gate:[P(-.4,-B-1.6,null),P(-.3,-B-.3,0),P(-.2,-B+.9,0)],out:[P(.3,-B+.9,0),P(.4,-B-.3,0),P(.8,-B-1.5,null),P(2.6,-B-3,null)],open:w=>!late(w),
 say:v=>{const T=root.WORDS&&root.WORDS.TALK;if(!T||!v.V)return;const d=v.kid?pick(KIDS):pick(TALKS);v.V.hello=[d[0]];v.V.now.walk=[d[1]];v.V.self=[d[2]];v.V.again=v.V.bye=[d[3]]}});
const TALKS=[['I\'ve driven thirty years without a scratch. Did you see me in there?','I\'m looking for my wife. She got me in the corner, twice.','I teach people to drive. Don\'t tell anyone I was here.','Mirror, signal, bang.'],['My knees were up by my ears.','I\'m waiting for my teeth to settle.','I load trucks. Everything\'s strapped down, in my job.','Strap yourself down!'],['There was a boy of about six and he was coming for me, and only me.','I don\'t know what I did to him.','I\'m a dentist. Oh. Oh, I do know.','If you see him, I\'ve gone home.'],['Mine only went left.','I got used to it. Everything I wanted was on the left in the end.','I went left all the way to the coast once, on a bicycle.','Left it is.']],
KIDS=[['I got him! I got him in the SIDE!','I\'m going to tell Mom I got him in the side.','I\'m a very good driver. I\'ve got a car at home, it\'s this big.','In the SIDE!'],['You\'re not meant to bump. It says so. Everybody bumped.','I\'m having a rest and then I\'m bumping more.','I did a hundred bumps. I counted up to twenty.','A hundred!']];
const inside=w=>{const[p,d]=q.to(w.p.x,w.p.z);return(Math.abs(p)<A+.3&&Math.abs(d)<B+.3||Math.abs(p)<GW+.3&&d<0&&d>-B-1.1)&&w.p.y<q.y+2.5&&!me(w)};
/* ---------- driving ---------- */
const point=(c,want,u,m=1,back,side)=>{let e=wrap(want-c.f);if(side&&Math.abs(e)>1.6&&e*side<0)e=side*1.6;/* the way you push it, not the shorter way */if(back===undefined?Math.abs(e)>2.25:back){const b=wrap(want+Math.PI-c.f);c.u=-.75*u;c.w=clamp(b*2.2,-1,1)*TURN*m}else{c.u=u*(Math.abs(e)>1.2?.75:1);c.w=clamp(e*2.1,-1,1)*TURN*m}};
const drive=(c,kid,dt)=>{const a=c.ai||(c.ai={t:0,m:'go',who:null,side:rnd()<.5?-1:1});a.t-=dt;if(a.t<=0){const r=rnd();a.t=2+rnd()*4;a.m=r<(kid?.75:.5)?'at':'go';if(a.m==='at'){const L=CAR.filter(o=>o!==c&&(ride.seat[o.i*2]||ride.seat[o.i*2+1])).sort((m,n)=>hyp(m.p-c.p,m.d-c.d)-hyp(n.p-c.p,n.d-c.d));a.who=L[Math.min(L.length-1,rnd()*3|0)]||null}else a.to=[(rnd()*2-1)*(A-1),(rnd()*2-1)*(B-1)]}
 if(c.hit>.35){c.hit=0;if(rnd()<.7){a.m='back';a.t=.5+rnd()*.8;a.side=rnd()<.5?-1:1}}
 if(a.m==='back'){c.u=-.8;c.w=a.side*TURN*.7;return}
 const T=a.m==='at'&&a.who?[a.who.p+a.who.vp*.5,a.who.d+a.who.vd*.5]:a.to||[0,0],e=hyp(T[0]-c.p,T[1]-c.d);if(a.m==='go'&&e<1.2)a.t=0;point(c,Math.atan2(T[1]-c.d,T[0]-c.p)+Math.sin(a.t*3+c.i)*.18,a.m==='at'?1:.85,kid?1:.85);
 // stuck against something
 if(hyp(c.vp,c.vd)<.25&&(a.s=(a.s||0)+dt)>1){a.s=0;a.m='back';a.t=.9+rnd()*.7;a.side*=-1}else if(hyp(c.vp,c.vd)>.5)a.s=0};
const kick=(c,jp,jd,rp,rd)=>{c.vp+=jp;c.vd+=jd;c.om+=(rp*jd-rd*jp)/INE;c.ap-=jp*3.4;c.ad-=jd*3.4;c.hit=Math.max(c.hit,hyp(jp,jd))};
const circ=c=>{const a=Math.cos(c.f)*CO,n=Math.sin(c.f)*CO;return[[a,n],[-a,-n]]};
const bang=(p,d,j)=>{if(j>.22)H.hear(j>.9?'bang':'bump',...q.at(p,d),clamp(j*.7,.12,1))};
const atGate=c=>c.d<-B+2.25&&Math.abs(c.p)<2.1;
const stepCars=(h,on)=>{for(const c of CAR){const a=Math.cos(c.f),n=Math.sin(c.f),vf=c.vp*a+c.vd*n,vl=-c.vp*n+c.vd*a,u=on?c.u:0,f2=vf+(u*PULL-vf*(on?DRAG:1.5))*h,l2=vl*Math.max(0,1-h*(on?3:4.5));c.vp=a*f2-n*l2;c.vd=n*f2+a*l2;c.om+=((on?c.w:0)-c.om)*Math.min(1,h*(on?4.2:5));c.p+=c.vp*h;c.d+=c.vd*h;c.f=wrap(c.f+c.om*h);
  // none stays in front of the gate: the floor slopes a little there
  if(!on&&atGate(c)){c.d+=.5*h;c.p+=.12*h*Math.sign(c.p||1)}
  // whoever's in it is thrown, and comes back
  c.ap+=(-c.jp*85-c.ap*9)*h;c.ad+=(-c.jd*85-c.ad*9)*h;c.jp+=c.ap*h;c.jd+=c.ad*h;
  for(const[rp,rd]of circ(c)){for(const[e,lim,np,nd]of[[c.p+rp,A,-1,0],[-c.p-rp,A,1,0],[c.d+rd,B,0,-1],[-c.d-rd,B,0,1]]){const o=e+CR-lim;if(o<=0)continue;c.p+=np*o;c.d+=nd*o;const vp=c.vp-c.om*rd,vd=c.vd+c.om*rp,vn=vp*np+vd*nd;if(vn<0){const cr=rp*nd-rd*np,j=-(1+BOUNCE)*vn/(1+cr*cr/INE);kick(c,np*j,nd*j,rp,rd);bang(c.p+rp,c.d+rd,j*.8)}}}}
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const c=CAR[i],o=CAR[j];if(Math.abs(c.p-o.p)>1.9||Math.abs(c.d-o.d)>1.9)continue;for(const[rp,rd]of circ(c))for(const[sp,sd]of circ(o)){const dp=o.p+sp-c.p-rp,dd=o.d+sd-c.d-rd,l=hyp(dp,dd)||1e-4,ov=2*CR-l;if(ov<=0)continue;const np=dp/l,nd=dd/l;c.p-=np*ov*.5;c.d-=nd*ov*.5;o.p+=np*ov*.5;o.d+=nd*ov*.5;const v=(o.vp-o.om*sd-c.vp+c.om*rd)*np+(o.vd+o.om*sp-c.vd-c.om*rp)*nd;if(v>=0)continue;const c1=rp*nd-rd*np,c2=sp*nd-sd*np,J=-(1+BOUNCE)*v/(2+c1*c1/INE+c2*c2/INE);kick(c,-np*J,-nd*J,rp,rd);kick(o,np*J,nd*J,sp,sd);bang(c.p+rp+dp/2,c.d+rd+dd/2,J*1.3)}}};
let far=true;
W.STEPS.push((w,dt)=>{const dn=near(w);if(dn>300){far=true;return}if(far){far=false;s.st='rest';s.t=rnd()*8;park()}
 const shut=late(w);s.up=!shut;const any=ride.seat.some(v=>v),was=s.cov;s.cov=shut&&!any&&s.st==='rest'?1:0;if(s.cov&&!was)lined();if(!s.cov&&was)park();const rest=s.st==='rest';s.hum+=((rest?0:1)-s.hum)*Math.min(1,dt*3);
 if(rest){s.t+=dt;if(!s.cov){if(!s.offd&&s.t>1.4){s.offd=1;for(let k=0;k<N*2;k++)if(ride.seat[k])ride.off(k)}
   if(!shut&&s.t>4&&(s.bt=(s.bt||0)-dt)<0&&s.t<LOAD){s.bt=.5+rnd()*.6;const v=ride.wait(w);if(v){const E=CAR.filter(c=>!ride.seat[c.i*2]&&!ride.seat[c.i*2+1]),F=CAR.filter(c=>ride.seat[c.i*2]&&ride.seat[c.i*2]!=='me'&&!ride.seat[c.i*2+1]);if(E.length&&(rnd()<.75||!F.length))ride.board(v,pick(E).i*2);else if(F.length)ride.board(v,pick(F).i*2+1)}}
   if(!any&&s.t>LOAD-3)s.t=LOAD-3;const busy=(w.crowd||[]).some(v=>v.aboard&&v.aboard.r===ride&&v.aboard.st!=='in'&&hyp(v.x-q.x,v.z-q.z)<B+.6);
   if(!shut&&s.t>LOAD&&any&&!inside(w)&&!(busy&&s.t<45)&&!(s.meT&&w.t-s.meT<2)){s.st='run';s.t=0;s.offd=0;H.hear('buzz',...q.at(2.6,-B-.6),1);for(const c of CAR)c.ai=null}}}
 else{s.t+=dt;if(s.t>RUN||shut&&s.t>.6){s.st='rest';s.t=0;s.offd=0;H.hear('buzz',...q.at(2.6,-B-.6),.8)}}
 if(dn<150&&(!rest||CAR.some(c=>!s.cov&&s.t<9&&atGate(c)||Math.abs(c.vp)+Math.abs(c.vd)+Math.abs(c.om)+Math.abs(c.jp)+Math.abs(c.jd)>.004))){const z=me(w);for(const c of CAR){const v=ride.seat[c.i*2];c.hit*=1-Math.min(1,dt*2);if(rest||!v){c.u=c.w=0;continue}if(v!=='me')drive(c,v.kid,dt);else{const i=z&&z.inp,m=i?Math.min(1,hyp(i[0],i[1])):0;if(m<.12){c.u=0;c.w=0}else{const a=Math.atan2(i[1],i[0]);/* you back up when you pull back, and only then */const l=wrap(a-(H.cs?H.cs.yaw:z.f));point(c,q.a-a,m,1,Math.abs(l)>2.3&&Math.abs(wrap(a-z.f))>1.7,Math.abs(l)>.5?-Math.sign(l):0)}}if(Math.abs(c.u)>.3&&rnd()<dt*(1.1+hyp(c.vp,c.vd)*.6))c.spark=.12+rnd()*.12}
  const n=Math.max(1,Math.ceil(dt/.0085)),h=dt/n;for(let i=0;i<n;i++)stepCars(h,!rest)}
 for(const c of CAR){c.spark=Math.max(0,c.spark-dt)}
 // thrown about: arms on the wheel, the rest of them goes with the bump
 for(let k=0;k<N*2;k++){const v=ride.seat[k];if(v&&v!=='me'&&v.aboard&&v.aboard.st==='in'){const c=CAR[k>>1],g=c.jp*Math.cos(c.f)+c.jd*Math.sin(c.f);v.arm=k&1?[.7,.7]:[1.15-c.w*.12,1.15+c.w*.12];v.po={le:clamp(-g*2.6,-.45,.45),up:clamp(-g*1.6,-.4,.4)};v.jo=1}else if(v&&v.jo){v.jo=0;v.po=null}}});
{const off=ride.off;ride.off=k=>{const v=ride.seat[k];off(k);if(v&&v!=='me'&&v.aboard&&v.aboard.st==='off'){v.po=null;v.jo=0}}}
/* ---------- you in one ---------- */
const sitMe=w=>{const p=w.p,z=me(w),c=place(z.k);p.x=c.x;p.z=c.z;p.y=p.vis=c.y;z.df=z.f===undefined?0:wrap(c.f-z.f);p.f=c.f;Object.assign(z,{x:c.x,y:c.y,z:c.z,h:SH,f:c.f});p.vx=p.vz=p.vy=p.sp=0;p.on=true};
const getOn=(w,k)=>{const p=w.p,b=q.at(0,-B-1.4);if(ride.seat[k])return;ride.seat[k]='me';p.sit={bump:1,fg:1,k,bx:b[0],bz:b[1]};p.car=null;s.meT=w.t;sitMe(w);H.hear('tick_',p.x,p.z,1)};
const getOff=w=>{const z=me(w);if(!z)return;const p=w.p,c=CAR[z.k>>1];ride.seat[z.k]=null;p.sit=null;let b=null;for(const[x,y]of[[-.1,z.k&1?1.05:-1.05],[-.1,z.k&1?-1.05:1.05],[-1.25,0],[1.3,0]]){const e=inCar(c,x,y),[u,v]=q.to(...e);if(Math.abs(u)<A-.25&&Math.abs(v)<B-.25&&CAR.every(o=>o===c||hyp(o.p-u,o.d-v)>1.05)){b=e;break}}b=b||inCar(c,-.1,-1);p.x=b[0];p.z=b[1];p.y=p.vis=q.y;p.f=Math.atan2(b[1]-q.at(c.p,c.d)[1],b[0]-q.at(c.p,c.d)[0]);p.on=true;p.vx=p.vz=0;s.meT=0};
W.TAKES.push((w,inp)=>{const z=me(w);if(!z)return false;w.p.jh=!!inp.jump;z.inp=[inp.mx||0,inp.mz||0];if(!ride.seat[z.k])ride.seat[z.k]='me';sitMe(w);if(late(w)&&s.st==='rest'&&s.t>2)getOff(w);return true});
W.STEPS.push(w=>{const z=me(w);for(let k=0;k<N*2;k++)if(ride.seat[k]==='me'&&(!z||z.k!==k))ride.seat[k]=null});
W.FOCUS.push((w,try_)=>{const p=w.p,z=me(w);if(z){if(s.st==='rest'&&s.t>1.2)try_('small',{label:'Get out',go:getOff},p.x,p.y,p.z,1,-6);return}
 if(p.sit||!s.up||s.cov||s.st!=='rest'||s.t<1.8||w.toss||near(w)>B+1.5)return;for(const c of CAR){const[x,y]=q.at(c.p,c.d),a=ride.seat[c.i*2],b=ride.seat[c.i*2+1];if(hyp(x-p.x,y-p.z)>1.9)continue;if(!a&&!b)try_('small',{label:'Get in',go:w=>getOn(w,c.i*2)},x,p.y,y,1.75,-.8);else if(a&&a!=='me'&&a.aboard&&a.aboard.st==='in'&&!b)try_('small',{label:'Get in next to them',go:w=>getOn(w,c.i*2+1)},x,p.y,y,1.7,-.5)}});
H.BODY.push(w=>{const z=me(w);if(!z)return null;const c=CAR[z.k>>1],g=c.jp*Math.cos(c.f)+c.jd*Math.sin(c.f),l=-c.jp*Math.sin(c.f)+c.jd*Math.cos(c.f);return{f:0,y:0,tilt:0,ar:z.k&1?[.75,.75]:[1.12-c.w*.13,1.12+c.w*.13],el:z.k&1?[.6,.6]:[.45,.45],ax:[-.12,-.12],lean:clamp(-g*2.4,-.5,.5)-.04,turn:clamp(l*1.6,-.4,.4),head:clamp(g*1.6,-.4,.4),r:22,blob:0}});
W.LIVE.push(()=>{let k=0,t0=0;const was=W.EYE;W.EYE=(cam,cs,b,w,dt)=>{if(was)was(cam,cs,b,w,dt);const z=me(w);k=clamp(k+(z?dt/1.1:-dt/.6),0,1);if(!z){t0=0;return}t0+=dt;cs.idle=0;if(!(cs.man>0)){cs.yaw+=wrap(w.p.f-cs.yaw)*(1-Math.exp(-dt*(t0<2?2.6:1.35)));cs.pitch+=(.25-cs.pitch)*(1-Math.exp(-dt*1.6))}
  const e=k*k*(3-2*k),c=CAR[z.k>>1],m=q.at(c.p,c.d),pi=clamp(cs.pitch,-.1,.52),cp=Math.cos(pi),D=3.0,X=m[0]-Math.cos(cs.yaw)*cp*D,Z=m[1]-Math.sin(cs.yaw)*cp*D,y=q.y+1.12,j=clamp(hyp(c.jp,c.jd)*.25,0,.06);cam.position.set(lerp(cam.position.x,X,e),lerp(cam.position.y,Math.min(q.y+CEIL-.25,y+Math.sin(pi)*D+j),e),lerp(cam.position.z,Z,e));cam.lookAt(m[0],y,m[1])};return null});
/* ---------- what's solid ---------- */
q.sol(-A-.12,A+.12,-B-.12,B+.12,-1.6,0,NC);q.sol(-GW-.2,GW+.2,-B-.75,-B-.12,-1.6,-.14,NC);
for(const[a,b,c,d]of[[-A-.12,-A,-B-.12,B+.12],[A,A+.12,-B-.12,B+.12],[-A,A,B,B+.12],[-A,-GW,-B-.12,-B],[GW,A,-B-.12,-B]])q.sol(a,b,c,d,-1,2.5,NC);
const PO=[];for(const p of[-A-.06,A+.06])for(const d of[-B-.06,-2.5,2.5,B+.06]){PO.push([p,d]);q.rod(p,d,.08,-1,3,NC)}for(const p of[-GW-.1,GW+.1]){PO.push([p,-B-.06])}
const GT=q.sol(-GW,GW,-B-.12,-B,-1,2.5,{nocam:1,dyn:1}),CS=CAR.map(()=>({x:0,z:0,r:.6,y0:0,y1:0,nocam:1})),OUT_=[];
G.DYN.push((x,z)=>{const d=hyp(x-q.x,z-q.z);if(d>B+7)return null;OUT_.length=0;if(s.st!=='rest'||s.cov)OUT_.push(GT);CAR.forEach((c,i)=>{const e=q.at(c.p,c.d);if(hyp(e[0]-x,e[1]-z)<5){Object.assign(CS[i],{x:e[0],z:e[1],y0:q.y,y1:q.y+.75});OUT_.push(CS[i])}});return OUT_.length?OUT_:null});
{const L=[[-1.3,-1.3],[-2.2,-1.5],[-3.1,-1.4],[-4,-1.6],[-4.9,-1.4],[-5.6,-2.1],[-4.6,-2.6]];for(const[p,d]of L)G.spots.push(q.spot(p,-B+d,0,0,{ride}));for(const[p,d]of[[3.6,-B-1.2],[4.6,-B-1.0],[A+1,-4],[A+1.1,-3],[-A-1,1],[-A-1,2.1]])G.spots.push(q.spot(p,d,0,0,{stay:11}))}
q.look(1.9,-B-.5,["ONE WAY ROUND. NO BUMPING. Somebody painted that with a straight face.","KEEP YOUR ARMS IN THE CAR, and then, smaller: AND YOUR BROTHER'S."],1.2);
q.look(-A-.4,-1,["The wall's all black smears at one height, all the way round, like a bath.","There's a shoe under there. It's been there a while. It's somebody's good shoe."],1.2);
q.look(0,-B-.6,["They're lined up against the back with their noses to the wall. Number seven has been given a blanket.","A rope across, with a tin cup on it, so it'd rattle. It rattles."],1.3,undefined,()=>s.up);
G.lamp(q,0,-4,2.8,9,1.1);G.lamp(q,0,4,2.8,9,1.1);G.pool(q,0,-B-2,4.5,.8);
if(root.OUT){const rel=(a,d)=>G.rel(q,a,d);G.OUT(q,[{name:'Desmond Rooke',hours:[13,22.6],look:{style:'afro',hair:0x2a1f1c,top:0xe0a83a,legs:0x35506b,skin:0x7a4c34,h:1.02},at:[[...rel(2.9,-B-.75),rel(1.4,0),{k:'switch',pose:'fgswitch',stay:120}]],
 hello:["Any car you like. They all think they're number one.","Wait till they've stopped, then walk like you're not in a hurry."],again:["You were the one in the corner. We've all been the one in the corner.","Try the green one. She pulls a bit, but she means well."],
 now:{'switch':["I say no bumping, every time, into the microphone. It's the best part of my day.","You see who they really are, out there. The quiet ones. Watch the quiet ones.","That smell's the ceiling. It's meant to smell like that. I asked."]},
 self:["I drove a school bus nine years. Same thing, but you weren't allowed to enjoy it.","I'm saving up for a car. A real one. Everybody laughs, but what do you think I come to work in?"],bye:["No bumping!","Look both ways. For once."]}])}
W.POSE=W.POSE||{};W.POSE.fgswitch=()=>({lean:-.06,ar:[.2,s.st==='run'?1.25:.8],el:[.2,.5]});
/* ---------- the look of it ---------- */
const BU=[0xffd890,0xff9a60,0xfff0d0],CC=[0xb0483a,0x3f6a8a,0x5f7a4a,0xe0a83a,0x7a4a6b,0xd9d0bc,0x3f7a7a,0xc97a4a,0x4a5a8a];
const car=P=>{const c=0xffffff,oct=(k,y0,y1,k2,co,o={})=>{const n=12,p=(i,k,y)=>{const t=i/n*TAU,x=Math.cos(t),z=Math.sin(t),e=Math.pow(Math.abs(x)**3+Math.abs(z)**3,-1/3);return[x*e*.84*k,y,z*e*.56*k]};for(let i=0;i<n;i++)P.f4(p(i+1,k,y0),p(i,k,y0),p(i,k2,y1),p(i+1,k2,y1),co,o)};
 // the rubber ring, the body, a hollow with a bench in it. x is ahead
 oct(1.02,.09,.12,1.06,0x2b2b2e);oct(1.06,.12,.26,1.06,0x343438);oct(1.06,.26,.3,.98,0x2b2b2e);oct(.93,.28,.52,.86,c);{const n=12,p=(i,k,y)=>{const t=i/n*TAU,x=Math.cos(t),z=Math.sin(t),e=Math.pow(Math.abs(x)**3+Math.abs(z)**3,-1/3);return[x*e*.84*k,y,z*e*.56*k]};for(let i=0;i<n;i++){P.f4(p(i+1,.86,.52),p(i,.86,.52),p(i,.76,.53),p(i+1,.76,.53),0xd8d4c8);P.f4(p(i,.76,.2),p(i+1,.76,.2),p(i+1,.76,.53),p(i,.76,.53),0x4a4540)}}
 P.box(-.6,.6,.18,.2,-.4,.4,0x3a3634,{f:'t'});P.box(-.5,-.08,.2,.42,-.4,.4,0x6a3a34,{f:'fblrt',t:0x8a4a40});P.box(-.62,-.48,.3,.86,-.4,.4,c,{f:'fblrt'});P.box(-.485,-.47,.42,.82,-.37,.37,0x8a4a40,{f:'r'});
 P.f4([.62,.5,.36],[.62,.5,-.36],[.28,.64,-.34],[.28,.64,.34],c);P.f4([.28,.3,.34],[.28,.64,.34],[.28,.64,-.34],[.28,.3,-.34],0x3a3634);P.f4([.62,.5,.36],[.28,.64,.34],[.28,.45,.34],[.28,.45,.34],c);P.f4([.28,.64,-.34],[.62,.5,-.36],[.28,.45,-.34],[.28,.45,-.34],c);
 for(const e of[-1,1]){P.box(.68,.76,.36,.46,e*.24-.055,e*.24+.055,0xfff3cf,{f:'fblrt',g:0xffe9b0,gk:1.6})}P.box(-.635,-.62,.5,.66,-.09,.09,0xf6f0e2,{f:'l'});
 {const n=8,o=[.2,.6,.25];for(let i=0;i<n;i++){const u=i/n*TAU,v=(i+1)/n*TAU,p=t=>[o[0]-Math.sin(t)*.05,o[1]+Math.sin(t)*.09,-(o[2])-Math.cos(t)*.1];P.bar([p(u)[0],p(u)[1],-p(u)[2]],[p(v)[0],p(v)[1],-p(v)[2]],.01,.01,0x2a2a2c)}P.bar([.28,.52,.25],[.2,.6,.25],.012,.012,0x8a8a88)}
 P.bar([-.66,.5,0],[-.72,CEIL-.03,0],.009,.009,0x9aa0a2);P.box(-.8,-.64,CEIL-.05,CEIL-.03,-.012,.012,0xb08a4a,{f:'fblrtu'});P.light([[.1,2.3,0,.55,4]])};
G.thing(q,K=>Math.min(900,260*K.far()),K=>{const T=K.THREE,base=G.mesh(K,q,P=>{
  // the floor: steel plates, scuffed, and what holds it off the grass
  const nx=6,nd=8;for(let i=0;i<nx;i++)for(let j=0;j<nd;j++){const a=-A+i*2*A/nx,d=-B+j*2*B/nd;P.box(a+.01,a+2*A/nx-.01,-.01,0,d+.01,d+2*B/nd-.01,mixc(0x5a6266,0x737b7e,((i*5+j*3)%7)/7),{f:'t'})}P.box(-A,A,-.03,-.012,-B,B,0x34393b,{f:'t'});for(let k=0;k<14;k++){const a=-A+1+((k*37)%19)/19*(2*A-2),d=-B+1+((k*53)%23)/23*(2*B-2);P.box(a-.03,a+.03,0,.003,d-.5,d+.5,0x474d50,{f:'t'})}
  P.box(-A-.12,A+.12,-1.3,-.02,-B-.12,B+.12,0x6a5844,{f:'fblr'});P.box(-GW-.2,GW+.2,-1,-.14,-B-.75,-B-.1,WOOD,{f:'flrt',t:0xa88460});
  // the low wall, padded, with a black smear at the height of a bumper
  for(const[a,b,c,d,f]of[[-A-.12,-A,-B-.12,B+.12,'lrt'],[A,A+.12,-B-.12,B+.12,'lrt'],[-A,A,B,B+.12,'fbt'],[-A,-GW,-B-.12,-B,'fbtlr'],[GW,A,-B-.12,-B,'fbtlr']]){P.box(a,b,-.02,.62,c,d,TEAL,{f,t:CREAM});const lx=b-a>d-c;lx?P.box(a,b,.12,.3,c<0?d:c-.012,c<0?d+.012:c,0x2b2b2e,{f:'fbt'}):P.box(a<0?b:a-.012,a<0?b+.012:a,.12,.3,c,d,0x2b2b2e,{f:'lrt'});if(lx)for(let k=0;k<(b-a)/1.1-.3;k++)P.box(a+.2+k*1.1,a+.8+k*1.1,.18,.5,c<0?c-.01:d,c<0?c:d+.01,k%2?YEL:RED,{f:'fb'})}
  for(const[p,d]of PO){P.box(p-.06,p+.06,-1,CEIL+.1,d-.06,d+.06,CREAM);P.box(p-.08,p+.08,.62,.7,d-.08,d+.08,RED);P.box(p-.08,p+.08,1.9,1.98,d-.08,d+.08,RED)}
  // the ceiling, a net of wire over boards, and the roof in long stripes
  P.box(-A,A,CEIL+.02,CEIL+.03,-B,B,0x6f6a60,{f:'u'});for(let i=0;i<=16;i++)P.box(-A,A,CEIL,CEIL+.012,-B+i*2*B/16-.012,-B+i*2*B/16+.012,0x9aa0a2,{f:'u'});for(let i=0;i<=12;i++)P.box(-A+i*2*A/12-.012,-A+i*2*A/12+.012,CEIL,CEIL+.012,-B,B,0x9aa0a2,{f:'u'});
  const n=16,ov=.45;for(let i=0;i<n;i++){const d0=-B-ov+i*(2*B+2*ov)/n,d1=d0+(2*B+2*ov)/n,c=i%2?CREAM:RED;P.f4([-A-ov,CEIL+.45,-d0],[0,CEIL+1.5,-d0],[0,CEIL+1.5,-d1],[-A-ov,CEIL+.45,-d1],c,{two:1});P.f4([0,CEIL+1.5,-d0],[A+ov,CEIL+.45,-d0],[A+ov,CEIL+.45,-d1],[0,CEIL+1.5,-d1],c,{two:1})}
  for(const d of[-B-ov,B+ov]){const f=d<0;for(let i=0;i<8;i++){const a0=-A-ov+i*(A+ov)/4,a1=a0+(A+ov)/4,h=a=>CEIL+.45+(1-Math.abs(a)/(A+ov))*1.05;const v=[[a0,CEIL+.45,-d],[a1,CEIL+.45,-d],[a1,h(a1),-d],[a0,h(a0),-d]];{const co=i%2?0x35606a:TEAL;i===0?P.f4(v[0],v[1],v[2],v[0],co,{two:1}):i===7?P.f4(v[0],v[1],v[3],v[0],co,{two:1}):P.f4(...v,co,{two:1})}}}
  // the board all round the edge, with bulbs
  for(const[a0,a1,d0,d1,f]of[[-A-ov,A+ov,-B-ov-.05,-B-ov,'fbtu'],[-A-ov,A+ov,B+ov,B+ov+.05,'fbtu'],[-A-ov-.05,-A-ov,-B-ov,B+ov,'lrtu'],[A+ov,A+ov+.05,-B-ov,B+ov,'lrtu']]){P.box(a0,a1,CEIL-.02,CEIL+.5,d0,d1,YEL,{f,g:0xffd9a0,gk:.1});const lx=a1-a0>d1-d0,L=lx?a1-a0:d1-d0,m=Math.round(L/.62);for(let k=0;k<=m;k++)for(const y of[CEIL-.02,CEIL+.5]){const t=(lx?a0:d0)+k*L/m,o=lx?(d0<0?d0-.05:d1):(a0<0?a0-.05:a1),b=.04;lx?P.box(t-b,t+b,y-b,y+b,o,o+.05,0xd8c8a0,{f:'fblrtu',g:BU[k%3],gk:2.2}):P.box(o,o+.05,y-b,y+b,t-b,t+b,0xd8c8a0,{f:'fblrtu',g:BU[k%3],gk:2.2})}}
  P.box(-2.6,2.6,CEIL+.52,CEIL+1.42,-B-ov-.1,-B-ov-.03,RED,{f:'fblrtu'});P.text(0,CEIL+.72,-B-ov-.106,.115,'BUMPERS',CREAM,{g:0xffe0a0,gk:.35});
  for(const d of[-4,0,4])for(const p of[-2.6,2.6]){P.box(p-.5,p+.5,CEIL-.09,CEIL-.02,d-.05,d+.05,0xf6f0e0,{f:'fblru',g:0xffe2b0,gk:1.7})}
  // his box with the switch, and the board with the rule on it
  const yg=G.gw(...q.at(2.9,-B-.6))-q.y;P.box(2.35,3.2,yg-.2,.75,-B-.5,-B-.14,RED,{f:'fblrt',t:IRON});P.box(1.4,2.25,.75,1.35,-B-.2,-B-.16,CREAM,{f:'fblrtu'});P.text(1.825,1.14,-B-.205,.0155,'NO BUMPING',RED);P.text(1.825,.92,-B-.205,.0118,'ONE WAY ROUND',0x3a4a5a);P.bar([1.825,yg-.2,-B-.18],[1.825,.75,-B-.18],.03,.03,WOOD);
  P.light([[0,2.6,-4,1.3,8.5],[0,2.6,4,1.3,8.5],[-3.5,2.6,0,.8,6],[3.5,2.6,0,.8,6],[0,3.4,-B-2,.7,5]])}),
 gate=G.mesh(K,null,P=>{P.bar([-GW,.55,0],[GW,.55,0],.03,.03,RED);P.bar([-GW,.25,0],[GW,.25,0],.02,.02,CREAM);P.box(-.06,.06,.2,.62,-.02,.02,CREAM)},{in:base}),lev=G.mesh(K,null,P=>{P.bar([0,0,0],[0,.26,0],.016,.016,STEEL);P.box(-.03,.03,.24,.32,-.03,.03,0x2a2a2c)},{in:base}),
 cars=G.many(K,N,car),sp=G.many(K,N,P=>{for(const a of[0,1,2])P.f4([Math.cos(a)*-.09,0,Math.sin(a)*-.09],[Math.cos(a)*.09,0,Math.sin(a)*.09],[Math.cos(a+.5)*.02,-.16,Math.sin(a+.5)*.02],[Math.cos(a+.5)*.02,-.16,Math.sin(a+.5)*.02],0xe8f4ff,{two:1,g:0xbfe0ff,gk:6})},{cast:false}),rug=G.mesh(K,null,P=>{P.box(-.5,.5,0,.03,-.5,.4,0x7a5a6a,{f:'fblrt'});for(let i=0;i<3;i++)P.box(-.5,.5,.03,.032,-.4+i*.3,-.3+i*.3,CREAM,{f:'t'})}),
 X=new T.Object3D(),cc=new T.Color();for(let i=0;i<N;i++)cars.setColorAt(i,cc.setHex(CC[i]));cars.receiveShadow=true;gate.position.set(0,0,B+.06);lev.position.set(2.75,.75,B+.34);let g=0;
 return(w,t,dt,d)=>{const ok=d<1e8,nr=ok&&d<140;base.visible=ok;cars.visible=nr;sp.visible=nr&&d<60;rug.visible=nr&&!!s.cov;if(!ok)return;base.castShadow=d<80;cars.castShadow=d<50;g+=((s.st==='rest'&&!s.cov?1:0)-g)*Math.min(1,dt*4);gate.position.y=g*-.62;gate.visible=g<.97;lev.rotation.x=s.st==='run'?-.6:.5;if(!nr)return;let n=0;
  CAR.forEach((c,i)=>{const e=q.at(c.p,c.d),a=Math.cos(c.f),b=Math.sin(c.f);X.position.set(e[0],q.y,e[1]);X.rotation.set(clamp((-c.jp*b+c.jd*a)*.5,-.06,.06),-wf(c),clamp(-(c.jp*a+c.jd*b)*.5,-.06,.06),'YXZ');X.scale.setScalar(1);X.updateMatrix();cars.setMatrixAt(i,X.matrix);if(c.spark>0&&s.st==='run'){const m=inCar(c,-.72,0);X.position.set(m[0],q.y+CEIL-.02,m[1]);X.rotation.set(0,t*40,0);X.scale.setScalar(.5+Math.sin(t*90+i)*.5);X.updateMatrix();sp.setMatrixAt(n++,X.matrix)}if(i===6&&s.cov){rug.position.set(e[0],q.y+.66,e[1]);rug.rotation.y=-wf(c)}});cars.count=N;cars.instanceMatrix.needsUpdate=true;sp.count=n;sp.instanceMatrix.needsUpdate=true}});
/* ---------- how it sounds ---------- */
H.SOUND.bump=(g,n,v,K)=>{K.thud(g,n,95,.35*v,.14);K.puff(g,n,.07,.12*v,500,'bandpass',1)};H.SOUND.bang=(g,n,v,K)=>{K.thud(g,n,70,.7*v,.24);K.thud(g,n,210,.25*v,.12);K.puff(g,n,.12,.22*v,420,'bandpass',.8);G.tone(K,g,n+.02,480,.03*v,.25)};H.SOUND.bump.far=H.SOUND.bang.far=46;
H.SOUND.buzz=(g,n,v,K)=>{const o=K.ac.createOscillator(),e=K.amp(0,K.filt('lowpass',900,.7,g));o.type='square';o.frequency.value=118;e.gain.setValueAtTime(0,n);e.gain.linearRampToValueAtTime(.09*v,n+.02);e.gain.setValueAtTime(.09*v,n+.55);e.gain.linearRampToValueAtTime(0,n+.6);o.connect(e);o.start(n);o.stop(n+.65)};H.SOUND.buzz.far=60;
let hm=null,ck=0;W.NOISE.push((w,dt,n,room,K)=>{const d=near(w);if(!hm){if(d>45||s.cov)return;const g=K.amp(0,K.filt('lowpass',520,.7,K.out)),L=[60,60.7,121].map((f,i)=>{const o=K.ac.createOscillator();o.type='sawtooth';o.connect(g);o.start();return[o,f]});hm={g,L}}const v=me(w)?CAR[me(w).k>>1]:null,sp=v?hyp(v.vp,v.vd):1.2;hm.g.gain.setTargetAtTime(s.hum*.05*Math.pow(Math.max(0,1-d/40),1.6),n,.1);hm.L.forEach(([o,f])=>o.frequency.setTargetAtTime(f*(.8+s.hum*.12+sp*.07),n,.12));
 if(s.st==='run'&&d<30&&(ck-=dt)<0){const c=CAR.find(c=>c.spark>0);if(c){ck=.12;K.puff(K.amp(.5*Math.pow(1-d/32,2),K.out),n,.03,.06,4800,'bandpass',1.2)}}});
root.BUMP={s,q,ride,CAR,getOn,getOff,late,inside,stepCars,A,B,N};
})(typeof window!=='undefined'?window:globalThis);
