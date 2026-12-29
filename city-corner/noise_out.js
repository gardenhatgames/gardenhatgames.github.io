// Sounds out of doors that sound.js doesn't have: the country, the three towns, the trains, the carousel under its cloth. noise_in.js has the rooms and uses the same few tools (W.VOX).
// The rule: a sound comes from something or somebody that's really there, and most of a place is quiet. Nothing plays because you came. Walk toward it and you find what makes it.
// How it works: short sounds are worked out once, when first needed (REC), and played from then on: one player and one volume each, so a phone hardly notices. Four times a second it's settled
// what's near enough to be heard (look()); in between, a tick only asks whether something near is due. At most VX.max sound at once, loops and all.
(function(root){
'use strict';
const W=root.WORLD,C=W&&W.CITY;if(!W||!C)return;W.NOISE=W.NOISE||[];
const hyp=Math.hypot,rnd=Math.random,sin=Math.sin,TAU=Math.PI*2,clamp=(v,a,b)=>v<a?a:v>b?b:v,rr=(a,b)=>a+rnd()*(b-a);
/* ================= the tools ================= */
const VX=W.VOX={max:10,loops:5,n:0,nl:0,peak:0,baked:0};let ac=null,out=null,K=null,now=0;
const REC=VX.rec={},BUF={},WANT=[],SR=24000;
// what the recipes are made with. o: the samples, t: seconds from the start. Nothing is worked out at once: each of these is a job that's done bit by bit, half a millisecond of it in a tick
const STEP=1200,TAB=[1,2].map(w=>{const a=new Float32Array(4096);for(let i=0;i<4096;i++){const p=TAU*i/4096;let y=sin(p);if(w===1)y=y*.75+sin(3*p)*.3+sin(5*p)*.16+sin(7*p)*.08;else for(let m=2;m<14;m++)y+=sin(m*p)/m;a[i]=y}return a});
const G={
 // something struck: [[pitch, how loud, how long it rings], …]
 *ring(o,sr,t,L,k=1){const i0=t*sr|0;for(const[f,a,d]of L){const w=TAU*f/sr,r=Math.exp(-1/(d*sr)),c=2*Math.cos(w)*r,q=r*r;let y1=0,y2=0,x=a*k*sin(w);const n=Math.min(o.length,i0+(d*7*sr|0));for(let i=i0;i<n;){const e=Math.min(n,i+STEP*2);for(;i<e;i++){const y=c*y1-q*y2+x;x=0;y2=y1;y1=y;o[i]+=y}yield}}},
 // a breath of noise through one filter. type 0 low, 1 band, 2 high. at: how long it takes to come, p: how it goes (bigger: sooner), f2: where the filter ends up
 *puff(o,sr,t,len,k,type,f,q,at=.004,p=2,f2=f){const i0=t*sr|0,n=Math.min(o.length-i0,len*sr|0);let x1=0,x2=0,y1=0,y2=0,A=0,e=0,b0,b1,b2,a1,a2;for(let i=0;i<n;i++){if(i%64===0){const w=TAU*Math.min(.45*sr,f+(f2-f)*i/n)/sr,c=Math.cos(w),al=sin(w)/2/q,g=1/(1+al);if(type===1){b0=al*g;b1=0;b2=-b0}else if(type){b1=-(1+c)*g;b0=b2=(1+c)*g/2}else{b1=(1-c)*g;b0=b2=b1/2}a1=-2*c*g;a2=(1-al)*g;A=e;e=Math.pow(1-Math.min(1,(i+64)/n),p);if(!i)A=1}
   const x=rnd()*2-1,y=b0*x+b1*x1+b2*x2-a1*y1-a2*y2;x2=x1;x1=x;y2=y1;y1=y;o[i0+i]+=y*k*(i<at*sr?i/(at*sr):1)*(A+(e-A)*(i%64)/64);if(i%STEP===STEP-1)yield}},
 // a voice or a pipe: a pitch that goes from f to g, w: 0 round, 1 reedy, 2 rough; vib [how fast, how much]
 *tone(o,sr,t,len,f,g,k,w=0,vib,at=.02,rel=.05){const i0=t*sr|0,n=Math.min(o.length-i0,len*sr|0),T=w?TAB[w-1]:null;let ph=0;for(let i=0;i<n;i++){const s=i/sr;ph+=(f+(g-f)*i/n)*(vib?1+vib[1]*sin(TAU*vib[0]*s):1)/sr;ph-=ph|0;o[i0+i]+=(T?T[ph*4096|0]:sin(TAU*ph))*k*Math.min(1,s/at,(len-s)/rel);if(i%STEP===STEP-1)yield}},
 // what a mouth or a box does to it: only what's near these pitches is left [[pitch, width, how much], …]
 *mouth(o,sr,L){const M=L.map(([f,bw,a])=>{const r=Math.exp(-Math.PI*bw/sr);return[2*r*Math.cos(TAU*f/sr),r*r,(1-r)*a,0,0]});for(let i=0;i<o.length;i++){const x=o[i];let s=0;for(const m of M){const y=x*m[2]+m[0]*m[3]-m[1]*m[4];m[4]=m[3];m[3]=y;s+=y}o[i]=s;if(i%STEP===STEP-1)yield}},
 // each sample from what's there and the time
 *each(o,sr,f){for(let i=0;i<o.length;i++){o[i]=f(o[i],i/sr);if(i%STEP===STEP-1)yield}},
 *full(o,sr,done){let m=1e-9;for(let i=0;i<o.length;i++){const a=o[i]<0?-o[i]:o[i];if(a>m)m=a}yield;m=.98/m;for(let i=0;i<o.length;i++)o[i]*=m;done()}};
const JOB=[],D=VX.dsp={};for(const k in G)D[k]=(...a)=>JOB.push(G[k](...a));
const clock=()=>root.performance?root.performance.now():0;
function bake(id){const[len,f,sr=SR]=REC[id],b=ac.createBuffer(1,Math.ceil(len*sr),sr),o=b.getChannelData(0);f(o,sr);D.full(o,sr,()=>{VX.baked++;BUF[id]=b;DOING=null})}
let DOING=null;function work(){if(!JOB.length){if(!WANT.length)return;DOING=WANT.shift();bake(DOING);return}const t=clock();do if(JOB[0].next().done)JOB.shift();while(JOB.length&&clock()-t<.5)}
VX.buf=id=>ready(id)?BUF[id]:null;
const ready=VX.ready=id=>{if(BUF[id])return true;if(REC[id]&&DOING!==id&&!WANT.includes(id))WANT.push(id);return false};
const SLOT=[];for(let i=0;i<VX.max;i++)SLOT.push({s:null,g:null,f:null,end:0,loop:0});
const slot=()=>{for(const q of SLOT)if(!q.s)return q;return null};
const drop=q=>{q.s.disconnect();if(q.f)q.f.disconnect();q.g.disconnect();q.s=q.g=q.f=null;VX.n--};
const sweep=()=>{for(const q of SLOT)if(q.s&&!q.loop&&q.end<now)drop(q)};
// plays one: v how loud (1 is full), rate its pitch and speed, lp how much of the top is left (0: all), at when, len: cut off softly after so long
VX.play=(id,v,rate=1,lp=0,at=0,len=0)=>{if(v<.0015||!ready(id))return false;const q=slot();if(!q)return false;if(VX.log)VX.log(id,v);const b=BUF[id],s=q.s=ac.createBufferSource(),g=q.g=ac.createGain(),t=Math.max(now,at||0);s.buffer=b;s.playbackRate.value=rate;
 if(lp&&lp<7000){const f=q.f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=lp;f.Q.value=.4;s.connect(f);f.connect(g)}else s.connect(g);g.connect(out);let e=t+b.duration/rate;if(len&&t+len<e){g.gain.setValueAtTime(v,t);g.gain.setValueAtTime(v,t+len*.7);g.gain.linearRampToValueAtTime(0,t+len);e=t+len}else g.gain.setValueAtTime(v,t);s.start(t);s.stop(e+.01);q.end=e+.04;q.loop=0;VX.n++;if(VX.n>VX.peak)VX.peak=VX.n;return true};
// something that goes on: noise through a filter ({buf:'white'}) or a recipe that joins up with itself. set(how loud, top left, how quickly) a few times a second; at nothing it's taken away
VX.loop=o=>({o,q:null,lpk:0,rk:0,set(v,lp=0,tc=.3,f=0,rate=0){const O=this.o;if(this.q){const q=this.q;if(v<.0009){q.g.gain.setTargetAtTime(0,now,.16);q.s.stop(now+.9);q.end=now+.95;q.loop=0;this.q=null;VX.nl--;return}q.g.gain.setTargetAtTime(v,now,tc);if(f&&Math.abs(f-this.fk)>f*.02){this.fk=f;q.f.frequency.setTargetAtTime(f,now,tc)}if(rate&&Math.abs(rate-this.rk)>.01){this.rk=rate;q.s.playbackRate.setTargetAtTime(rate,now,tc)}if(!O.type&&lp!==this.lpk){this.lpk=lp;q.f.frequency.setTargetAtTime(lp&&lp<7000?lp:9000,now,.1)}return}
 if(v<.0016||VX.nl>=VX.loops)return;let b=O.buf==='white'?K.white:O.buf==='noise'?K.noise:null;if(!b){if(!ready(O.buf))return;b=BUF[O.buf]}const q=slot();if(!q)return;const s=q.s=ac.createBufferSource(),g=q.g=ac.createGain(),l=q.f=ac.createBiquadFilter();s.buffer=b;s.loop=true;s.playbackRate.value=this.rk=rate||O.rate||1;l.type=O.type||'lowpass';l.frequency.value=this.fk=f||O.f||(lp&&lp<7000?lp:9000);l.Q.value=O.q||.4;this.lpk=lp;s.connect(l);l.connect(g);g.connect(out);g.gain.setValueAtTime(0,now);g.gain.setTargetAtTime(v,now,tc);s.start(now,rnd()*b.duration);q.loop=1;q.end=1e9;this.q=q;VX.n++;VX.nl++;if(VX.n>VX.peak)VX.peak=VX.n}});
let sw=0;VX.begin=(n,k)=>{now=n;if(ac!==k.ac){ac=k.ac;K=k;out=ac.createGain();out.gain.value=1;out.connect(k.out);for(const i in BUF)delete BUF[i];JOB.length=0;DOING=null;for(const q of SLOT)q.s=null;VX.n=VX.nl=0}if(n>sw||n<sw-1){sw=n+.15;sweep()} work()};
const play=VX.play,ring=D.ring,puff=D.puff,tone=D.tone,mouth=D.mouth,each=D.each;
const near=VX.near=(d,r,p=1.6)=>d<r?Math.pow(1-d/r,p):0;

/* ================= what things sound like ================= */
Object.assign(REC,{
 // animals
 cowbell:[.5,(o,s)=>{ring(o,s,0,[[562,.8,.07],[841,1,.09],[1493,.45,.05],[2240,.35,.035],[3170,.2,.02]]);ring(o,s,.14,[[562,.8,.06],[841,1,.08],[1493,.45,.04],[2240,.3,.03]],.45)}],
 moo:[1.7,(o,s)=>{tone(o,s,0,1.66,128,118,1,2,[.55,.16],.3,.5);mouth(o,s,[[330,90,1],[760,140,.9],[1250,240,.35]])},12000],
 bleat:[.8,(o,s)=>{tone(o,s,0,.76,330,268,1,2,[8.5,.07],.05,.25);mouth(o,s,[[720,150,1],[1420,220,.8],[2500,350,.4]]);each(o,s,(v,t)=>v*(.6+.4*sin(TAU*8.5*t)))}],
 cluck:[.13,(o,s)=>{tone(o,s,0,.1,560,380,1,2,null,.008,.06);mouth(o,s,[[1050,200,1],[2300,380,.5]])}],
 hen:[.95,(o,s)=>{for(const[t,l,f,g,k]of[[0,.09,520,400,.5],[.19,.09,540,400,.55],[.37,.1,520,410,.6],[.55,.34,480,640,1]])tone(o,s,t,l,f,g,k,2,null,.01,l*.5);mouth(o,s,[[1100,190,1],[2350,380,.5]])}],
 quack:[.17,(o,s)=>{tone(o,s,0,.15,232,170,1,2,null,.018,.06);mouth(o,s,[[1150,200,1],[2200,380,.4]])}],
 coo:[1.25,(o,s)=>{for(const[t,l,f,g,k]of[[0,.22,400,440,.6],[.28,.55,452,425,1],[.92,.24,428,395,.5]])tone(o,s,t,l,f,g,k,0,[23,.05],.05,.1);puff(o,s,.28,.5,.05,1,900,2,.1,1)}],
 crow:[.42,(o,s)=>{tone(o,s,0,.36,520,430,1,2,[63,.09],.03,.12);puff(o,s,0,.34,.5,1,1500,1.2,.03,1);mouth(o,s,[[1250,260,1],[1900,380,.7]])}],
 gull:[1.15,(o,s)=>{for(let i=0;i<4;i++){const t=i*.27;tone(o,s,t,.09,700-i*20,1080-i*34,.8,2,null,.02,.02);tone(o,s,t+.085,.15,1080-i*34,740-i*24,1,2,null,.01,.09)}mouth(o,s,[[1500,420,1],[2500,600,.4]])}],
 frogA:[.5,(o,s)=>{for(let i=0;i<15;i++)ring(o,s,i*.028+(i*i%3)*.001,[[690,1,.006],[1420,.7,.004],[2300,.25,.003]],sin((i+1)/16*Math.PI))}],
 frogB:[.13,(o,s)=>tone(o,s,0,.11,1950,2330,1,0,null,.02,.05)],
 cricket:[.13,(o,s)=>{for(let i=0;i<3;i++)tone(o,s,i*.041,.026,4350,4280,.7+.15*i,0,null,.006,.012)}],
 bug:[.7,(o,s)=>{for(let i=0;i<26;i++)tone(o,s,i*.026,.017,3650,3600,.4+.6*sin((i+1)/27*3.14),0,null,.004,.008)}],// a long dry one, in the trees
 hoot:[1.5,(o,s)=>{tone(o,s,0,.24,392,380,.7,0,null,.06,.1);tone(o,s,.46,.9,400,372,1,0,[6,.012],.1,.4)}],
 snort:[.6,(o,s)=>{puff(o,s,0,.55,1,1,900,.8,.03,1.4);each(o,s,(v,t)=>v*(.55+.45*sin(TAU*24*t)))}],
 bees:[1,(o,s)=>{for(const[f,k]of[[226,1],[239,.8],[251,.7]])tone(o,s,0,1,f,f,k,2,null,1e-6,1e-6);each(o,s,(v,t)=>v*(1+.3*sin(TAU*7*t)))}],
 // wood, iron, cloth
 creak:[.62,(o,s)=>{let t=.01,i=0;while(t<.5){ring(o,s,t,[[540,.7,.012],[980,1,.008],[1720,.5,.005]],.35+.65*sin(t/.5*3.14));t+=.034-.018*t+(i++%3)*.0015}}],
 bang:[.4,(o,s)=>{ring(o,s,0,[[205,1,.04],[430,.8,.03],[790,.5,.018]]);puff(o,s,0,.05,.8,1,1500,.8);ring(o,s,.13,[[215,1,.03],[450,.8,.02]],.35);ring(o,s,.21,[[450,.8,.02]],.15)}],
 slap:[.35,(o,s)=>{ring(o,s,0,[[330,1,.02],[710,.7,.014]]);puff(o,s,0,.06,1,1,2100,.7);puff(o,s,.09,.05,.35,1,2100,.7);puff(o,s,.15,.04,.15,1,2100,.7)}],// a screen door
 rope:[.32,(o,s)=>ring(o,s,0,[[1790,1,.045],[4300,.5,.025],[2650,.25,.05]])],
 anvil:[1.2,(o,s)=>{ring(o,s,0,[[1484,1,.14],[2237,.8,.11],[3961,.6,.07],[5210,.35,.05],[742,.3,.05]]);puff(o,s,0,.012,1,2,3500,.7)}],
 chain:[.55,(o,s)=>{for(const[t,f,k]of[[0,3100,1],[.05,3900,.6],[.13,2700,.8],[.2,4300,.5],[.31,3300,.5],[.4,3600,.25]])ring(o,s,t,[[f,1,.02],[f*1.52,.6,.012]],k)}],
 flap:[.75,(o,s)=>{for(const[t,l,k]of[[0,.2,.7],[.16,.24,1],[.37,.2,.5],[.52,.2,.25]])puff(o,s,t,l,k,1,560,.7,.03,2,380)}],
 chirpb:[.1,(o,s)=>ring(o,s,0,[[620,1,.014],[1240,.5,.008]])],
 knock:[.3,(o,s)=>{ring(o,s,0,[[310,1,.035],[655,.7,.03],[1130,.45,.03],[1990,.2,.02]]);puff(o,s,0,.03,.4,1,1400,.8)}],
 bell:[2.6,(o,s)=>ring(o,s,0,[[523,.45,.7],[1046,1,.5],[1254,.6,.45],[1580,.5,.35],[2093,.45,.25],[2800,.25,.15]])],
 whistle:[3.4,(o,s)=>{for(const f of[371,467,556,742])tone(o,s,0,3.36,f*.97,f,.3,1,[5.6,.004],.35,.6);puff(o,s,0,3.36,.35,1,1600,.6,.3,.25)},12000],
 // the railway
 clack:[.24,(o,s)=>{for(const[t,k]of[[0,1],[.105,.8]]){puff(o,s,t,.05,1.1*k,1,900,.9);ring(o,s,t,[[96,1,.03],[410,.5,.016],[1310,.35,.02],[2620,.16,.012]],k)}}],
 sigh:[1.1,(o,s)=>puff(o,s,0,1.05,1,1,2300,.6,.02,2.6,1300)],
 doors:[.95,(o,s)=>{puff(o,s,0,.7,.4,1,1000,.7,.1,.5,1300);ring(o,s,.74,[[180,1,.03],[420,.7,.025],[900,.3,.015]]);puff(o,s,.74,.04,.6,1,1500,.8)}],
 squeal:[1.3,(o,s)=>{tone(o,s,0,1.26,2050,1870,1,0,[31,.004],.4,.5);tone(o,s,0,1.26,3090,2800,.35,0,[31,.004],.5,.6)}],
 pumpl:[1,(o,s)=>{for(let k=0;k<11;k++)for(const w of[0,1])ring(o,s,(k+w*.5)/11.001,[[340,1,.007],[690,.6,.005]],w?.55:1)}],
 cups:[2.3,(o,s)=>{for(let k=0;k<17;k++)ring(o,s,k*.135+(k*k%5)*.004,[[420+(k*7%5)*60,1,.014],[1150+(k*3%4)*90,.6,.01]],.4+(k*5%7)/9)}]});

/* ================= where it all is ================= */
// [what, x, z, seed, y] in lists; what's near is picked out of them now and then
const A=root.LAND,PT=[];let sd=1;const at=(k,x,z,o)=>PT.push(Object.assign({k,x,z,s:(sd=(sd*16807+11)%2147483647)/2147483647,due:0,v:0,lp:0},o));
// the way the herds go in a day, as in country.js (HERDS there): [who, how far apart, points [hour,x,z]]
const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
const HERD=[['cow',11,[[5,-690,-1035],[8,-745,-1050],[13,-790,-1040],[17,-770,-1010],[20,-700,-1030],[24,-692,-1034],[29,-690,-1035]]],['cow',15,[[5,-1215,-1235],[9,-1260,-1230],[14,-1290,-1170],[18,-1250,-1120],[21,-1210,-1165],[29,-1215,-1235]]],['cow',8,[[5,60,-1240],[10,30,-1270],[15,52,-1310],[19,72,-1290],[29,60,-1240]]],
 ['horse',5,[[5,-1072,-1306],[12,-1066,-1300],[18,-1076,-1312],[29,-1072,-1306]]],['horse',7,[[5,-1130,-1360],[9,-1180,-1390],[15,-1160,-1450],[20,-1110,-1400],[29,-1130,-1360]]],['sheep',11,[[5,-890,-1745],[9,-930,-1770],[14,-960,-1730],[18,-920,-1690],[21,-896,-1728],[29,-890,-1745]]],['sheep',8,[[5,-1040,-790],[10,-1062,-770],[16,-1064,-835],[20,-1040,-800],[29,-1040,-790]]],
 ['sheep',7,[[5,1405,-1200],[13,1430,-1230],[19,1390,-1235],[29,1405,-1200]]],['goat',8,[[5,1470,-268],[9,1500,-310],[14,1480,-350],[19,1475,-290],[29,1470,-268]]]];
let ready_=false,PLAN=null;function*plan(){
 const T={};for(const q of C.COUNTRY||[])T[q.id]=q;const put=(k,id,u,v,o)=>{const q=T[id];if(q)at(k,q.x+u*Math.cos(q.a)-v*sin(q.a),q.z+u*sin(q.a)+v*Math.cos(q.a),o)};
 yield;for(const h of HERD)for(let i=0;i<(h[0]==='horse'?1:3);i++)at(h[0],0,0,{h,du:(((i*37+5)%11)/5.5-1)*h[1],dv:(((i*23+2)%11)/5.5-1)*h[1],i});
 if(A)for(const p of A.PONDS)if(p[0]==='frogs'||p[0]==='cows')for(let i=0;i<(p[0]==='frogs'?6:3);i++){const a=i*2.4+.4;at('frog',p[1]+Math.cos(a)*(p[3]+.4),p[2]+sin(a)*(p[3]+.4),{i})}
 yield;// frogs along the brooks, where they run slowly: here and there
 if(A)for(const id in A.STREAMS){const P=A.STREAMS[id].P;for(let i=9;i<P.length-6;i+=23)if(P[i][2]<16&&A.cityD(P[i][0],P[i][1])>20)at('frog',P[i][0]+1.4,P[i][1],{i,one:1})}
 yield;for(const h of W.HENS||[])at('hen',h[0],h[1]);at('hen',-1236,-237);at('hen',-1233,-242);put('ducks','duck',5.4,3);put('doves','dove',0,0,{y:9});put('hen','potato',9,1);put('hen','cabbage',5,3);
 put('sails','windmill',0,0,{y:9});put('wheel','weir',2.5,1);put('dish','mast',0,0);for(const[x,z]of[[-318,-1006],[-452,-1012],[-1006,48]])at('crow',x,z);
 for(const h of W.HIVES||[])if(!PT.some(q=>q.k==='bees'&&hyp(q.x-h[0],q.z-h[1])<9))at('bees',h[0],h[1]);put('bees','bees',-6,3);
 yield;// the owl's woods
 at('owl',-520,-1420);at('owl',120,-1690);at('owl',330,-1395);at('owl',700,-900);
 // gulls along the shore, over the landing sheds and the light; the bell at the ferry; the net loft's ropes
 if(A)for(const x of[-1560,-1340,-1180,-960,-742,-420,-210,-40,300,480,700,940,1180,1420,1630])at('gull',x,A.shoreZ(x)-14,{y:9});put('fbell','ferry',3,-2);put('mast','nets',4,5);
 if(W.WHEEL)at('mill',W.WHEEL.x,W.WHEEL.z,{y:W.WHEEL.y});
 // the towns: what's written for their lots (towns.js)
 for(const b of C.BLOCKS)for(const l of b.lots){if(!(l.hood>=19&&l.hood<=21))continue;at('lot',l.cx,l.cz,{l})}yield;
 const L=(id,k,o)=>{const b=C.BLOCKS.find(b=>b.id==id.split('.')[0]),l=b&&b.lots.find(l=>l.id==='b'+id);if(l)at(k,l.cx,l.cz,Object.assign({l,y:(A?A.at(l.cx,l.cz):0)+2},o))};
 L('787.2','anvil');L('820.0','school');L('916.0','school');L('852.0','ice');L('857.0','whistle',{y:12});L('858.0','works');L('855.1','cans');L('813.0','looms');L('904.0','elevator',{y:6});at('fpole',1296,-812,{y:9});
 for(const k in W.FAIR||{})if(k==='b901.0')at('cloth',W.FAIR[k].X,W.FAIR[k].Z,{y:6.5});
 yield;// the poles of the north road, for the wires (as country.js puts them)
 if(A){const P=A.RL.L.north.P;let last=-99;P.forEach((p,i)=>{if(p[0]<-1180||A.cityD(p[0],p[1])<14||p[3]-last<43)return;last=p[3];const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],l=hyp(b[0]-a[0],b[1]-a[1])||1;POLE.push(p[0]-(b[1]-a[1])/l*10.4,p[1]+(b[0]-a[0])/l*10.4)})}}
const POLE=[];

/* ================= the wind ================= by the day's weather, and it comes and goes */
const wind=VX.wind=w=>{const s=w.sky||NOSKY,t=w.t,g=.5+.28*sin(t*.231)+.22*sin(t*.619+1.7)*sin(t*.083)+.14*sin(t*1.37+.4);return clamp((.34+.3*s.c+.34*s.r)*(.35+.95*g),.03,1.1)},NOSKY={c:0,r:0};
const L_={air:VX.loop({buf:'white',rate:.53,type:'bandpass',f:1200,q:.42}),wire:VX.loop({buf:'white',rate:.61,type:'bandpass',f:520,q:26}),sea:VX.loop({buf:'white',rate:.7,type:'lowpass',f:900,q:.3}),brook:VX.loop({buf:'white',rate:.57,type:'bandpass',f:1300,q:.7}),
 roll:VX.loop({buf:'white',rate:.5,type:'bandpass',f:520,q:.55}),pump:VX.loop({buf:'pumpl'}),bees:VX.loop({buf:'bees'}),hum:VX.loop({buf:'white',rate:.8,type:'bandpass',f:430,q:5}),cups:VX.loop({buf:'cups'})};
// how the wind goes over what covers the ground here: [pitch, how loud]
const OVER={wood:[1900,1.2],orchard:[2300,1.1],vines:[1700,.9],wheat:[2700,1.25],barley:[2900,1.25],rye:[2700,1.3],hay:[2100,1],sunflower:[1800,1.1],flax:[2500,1],tobacco:[1500,1.1],pasture:[1150,.7],meadow:[1500,.9],clover:[1100,.7],heath:[1700,1],reed:[2900,1.2],pond:[1900,.8],sand:[620,.7],quay:[560,.7],rock:[520,1],snow:[420,.9],yard:[820,.6],sea:[640,.8],'':[900,.55]};

/* ================= what each of them does when its time comes ================= gives back how long until the next time */
const H=w=>w.hour%24,day=h=>h>5.6&&h<20,out_=(q,id,k,rate=1,t=0,len=0)=>play(id,q.v*k*1.45,rate,q.lp,t?now+t:0,len);
const DO={
 cow:[70,(q,w)=>{if(rnd()<.045&&q.i===0){out_(q,'moo',.1,.86+q.s*.25);return rr(9,20)}const h=H(w);if(h<5.4||h>21.5)return rr(20,60);out_(q,'cowbell',.075*rr(.35,1),.86+q.s*.4);return rnd()<.45?rr(.5,1.6):rr(3,12)}],
 sheep:[60,(q,w)=>{const h=H(w);if(q.i===2){if(h>5.4&&h<21)out_(q,'cowbell',.04*rr(.4,1),1.9);return rr(2,12)}if(h>5&&h<21.5||rnd()<.2)out_(q,'bleat',.06*rr(.4,1),(q.i?.82:1.12)*rr(.94,1.06));return rr(12,48)}],
 goat:[55,(q,w)=>{const h=H(w);if(q.i<2){if(h>5.4&&h<21)out_(q,'cowbell',.04*rr(.4,1),2.3+q.s*.5);return rr(1.4,9)}if(h>5&&h<21)out_(q,'bleat',.06,1.38*rr(.95,1.1));return rr(16,50)}],
 horse:[34,q=>{out_(q,rnd()<.6?'snort':'flap',.05,rr(.9,1.15));return rr(14,50)}],
 hen:[30,(q,w)=>{const h=H(w);if(h<5.8||h>19.6)return 20;if(rnd()<.12){out_(q,'hen',.05,rr(.9,1.1));return rr(7,20)}out_(q,'cluck',.035*rr(.4,1),rr(.82,1.15));return rnd()<.6?rr(.35,1.3):rr(4,14)}],
 ducks:[34,(q,w)=>{if(!day(H(w)))return 25;out_(q,'quack',.05*rr(.4,1),rr(.88,1.1));return rnd()<.6?rr(.2,.34):rr(6,22)}],
 doves:[36,(q,w)=>{if(!day(H(w)))return 25;out_(q,'coo',.05*rr(.4,1),rr(.84,1.1));return rr(1.5,8)}],
 crow:[90,(q,w)=>{const h=H(w);if(h<6.4||h>19.6)return 25;out_(q,'crow',.06*rr(.4,1),rr(.86,1.05));return rnd()<.5?rr(.55,.9):rr(9,35)}],
 gull:[130,(q,w)=>{const h=H(w);if(h<4.8||h>20.3||W.raining>.4)return 25;out_(q,'gull',.055*rr(.35,1),rr(.84,1.12),0,rnd()<.4?.55:0);return rr(7,32)}],
 frog:[62,(q,w)=>{const h=H(w),n=h>18.2||h<2.6?(h>18.6&&h<23.6?1:.45):0;if(!n)return 15+rnd()*10;const p=w.p;/* one that hears you coming stops */if(hyp(p.x-q.x,p.z-q.z)<6&&p.sp>.3||rnd()>n)return rr(3,8);if(q.i%3===2){out_(q,'frogB',.028,.88+q.s*.3);return rnd()<.72?rr(.5,.95):rr(3,9)}out_(q,'frogA',.04*rr(.6,1),.78+q.s*.5);return rnd()<.66?rr(.7,1.5):rr(4,13)}],
 owl:[150,(q,w)=>{const h=H(w);if(h>4.6&&h<21.5)return 30;out_(q,'hoot',.032,.94+q.s*.12);return rr(16,60)}],
 // four sails that go round the way they're drawn: you hear one come by the door when there's wind, and the shaft
 sails:[48,(q,w)=>{const d=day(H(w))?1:.4,g=wind(w);if(rnd()<.2)out_(q,'creak',.05,rr(.55,.72));else if(g>.3)out_(q,'flap',.06*g*d,rr(.62,.8));return rr(2.2,5.4)}],
 wheel:[22,(q,w)=>{if(wind(w)>.35)out_(q,'creak',.03,rr(.5,.64));return rr(14,40)}],
 mill:[26,q=>{if(rnd()<.55)out_(q,'creak',.028*rr(.5,1),rr(.6,.8));else out_(q,'knock',.02,rr(.7,.95));return rr(1.6,5)}],
 fbell:[70,(q,w)=>{const g=wind(w);if(g>.42&&rnd()<.6)out_(q,'bell',.04*g,.86,0,2.2);else out_(q,'chain',.03*(g+.2),rr(.7,.95));return rr(7,26)}],
 mast:[44,(q,w)=>{const g=wind(w);if(g<.22)return rr(3,9);out_(q,'rope',.05*g*rr(.4,1),(.8+q.s*.3)*rr(.98,1.02));return rnd()<.7?rr(.25,.8):rr(2,7)}],
 fpole:[44,(q,w)=>{const g=wind(w);if(g<.26)return rr(4,9);out_(q,rnd()<.25?'flap':'rope',.045*g,rr(.7,.76));return rnd()<.6?rr(.35,1.1):rr(3,9)}],
 dish:[30,(q,w)=>{if(wind(w)>.3)out_(q,'rope',.02,rr(.42,.5));return rr(5,16)}],
 // the smith's own hours; when you're near enough for him to be there, only when he stands at it
 anvil:[85,(q,w)=>{const h=H(w),B=q.l.I;if(B&&B.live&&B.folk){if(!B.folk.some(a=>a.spot&&/anvil/.test(a.p.k)&&!a.talk))return 2}else if(!(h>8&&h<12||h>13&&h<17.4)||(Math.floor(w.t/47)*7+3)%5<2)return 4;q.n=(q.n||0)+1;out_(q,'anvil',.1*rr(.6,1),rr(.985,1.015));if(rnd()<.35)out_(q,'anvil',.03,1.02,.17);return q.n%rr(5,13)<1?rr(5,16):rr(.62,.95)}],
 school:[150,(q,w)=>{const h=H(w),m=[8.5,12,13,15.2].find(m=>h>=m&&h<m+.12);if(m===undefined){q.n=0;return 1}q.n=(q.n||0)+1;if(q.n>7)return 8;out_(q,'bell',.09*rr(.6,1),q.l.id==='b820.0'?1.12:.94);return rr(.55,.85)}],
 ice:[42,q=>{out_(q,'knock',.05*rr(.4,1),rr(.8,.86));return rnd()<.3?rr(.4,.7):rr(4,17)}],
 whistle:[620,(q,w)=>{const h=H(w),m=[6.92,15,23].find(m=>h>=m&&h<m+.09);if(m===undefined){q.n=0;return 1}if(!q.n&&ready('whistle')){q.n=1;out_(q,'whistle',.1)}return 1}],
 elevator:[60,(q,w)=>{const h=H(w);if(rnd()<.4&&day(h))out_(q,'coo',.03,rr(.9,1.1));else out_(q,'chirpb',.03,rr(.7,1.2));return rr(3,14)}],
 works:[60,(q,w)=>{const h=H(w);if(h>5&&h<23)out_(q,'knock',.035*rr(.3,1),rr(.6,1.2));return rr(1.5,6)}],
 cans:[50,(q,w)=>{const h=H(w);if(h<7||h>18)return 15;out_(q,'chain',.03*rr(.4,1),rr(.62,.8));return rr(.5,3)}],
 looms:[70,(q,w)=>{const h=H(w);if(h<7||h>18||h>12&&h<13)return 12;out_(q,'knock',.03,rr(.56,.6));return rr(.55,.6)}],
 cloth:[26,(q,w)=>{const g=wind(w),r=rnd();if(r<.4)out_(q,'flap',.055*(.3+g),rr(.9,1.25));else if(r<.62)out_(q,'chain',.022,rr(.85,1.05));else if(r<.74)out_(q,'creak',.05,.94+rnd()*.02);/* it's always the same horse */return rr(2.2,9)}],
 // a lot in one of the towns: what stands in its yard, a shutter or a screen door nobody has hooked
 lot:[34,(q,w)=>{const P=q.l.P;if(!P)return 5;if(q.a===undefined){const m=P.must0||[];q.a=m.includes('hens')?'hen':m.includes('goat')?'goats':m.includes('windpump')?'vane':m.includes('gull')?'gull':m.includes('hives')?'':m.includes('dinghy')&&q.s<.5?'boat':m.includes('wash')?'wash':m.includes('pump')?'drip':P.win0==='shut'||P.closed?(q.s<.35||P.closed?'shutter':''):q.l.hood===21&&q.s<.3?'screen':q.l.hood===20&&q.s<.13?'shutter':''}
  const g=wind(w),h=H(w);switch(q.a){case'hen':return DO.hen[1](q,w);case'gull':return DO.gull[1](q,w)*1.4;case'goats':q.i=rnd()<.7?0:2;return DO.goat[1](q,w)*1.8;
   case'vane':if(g>.4)out_(q,'creak',.05*g,rr(1.02,1.16));return rr(5,18);case'boat':if(g>.3)out_(q,'knock',.03,rr(.55,.7));return rr(5,18);case'wash':if(g>.36&&h>8&&h<19&&!(W.raining>.1))out_(q,'flap',.045*g,rr(1.1,1.5));return rr(3,12);case'drip':out_(q,'chirpb',.014,rr(1.7,2));return rr(2,7);
   case'shutter':if(g>.52){out_(q,'bang',.06*g*rr(.4,1),rr(.85,1.1));return rr(4,16)}if(g>.3&&rnd()<.3)out_(q,'creak',.022,rr(1.1,1.3));return rr(4,12);
   case'screen':if(g>.46)out_(q,'slap',.05*g*rr(.4,1),rr(.92,1.08));else if(rnd()<.2)out_(q,'creak',.02,rr(1.3,1.5));return rr(6,22)}return 60}]};

/* ================= four times a second: what's near ================= */
let NEAR=[],nx=1e9,nz=1e9,nt=0;const ON=[];let on=0,tk=0,trk=0,co=0,tw=0,cover=OVER[''],ground='',cv=0,shut=1,flat=0;
const CAR=[-9.7,-3.3,3.3,9.7],J=[0,0,0,0];let TR=null,trv=0,trlp=0,wasOpen=0,wasV=0,due1=0,due2=0,wave=0,wv=0,wave0=0,cr=0,creek=0;
/* crickets and the dry long ones in the trees: each has its own place in the grass, always the same, and its own pitch and hurry. They stop if you walk by them */
const CK=[];for(let i=0;i<6;i++)CK.push({x:0,z:0,s:0,v:0,due:0,n:0,tree:0});let ckn=0,ckx=1e9,ckz=1e9;const cell=(i,j)=>{let a=Math.imul(i,374761393)^Math.imul(j,668265263);a=Math.imul(a^a>>>13,1274126177);return((a^a>>>16)>>>0)/4294967296};
function crickets(p,h,r){if(co<.3||!(h>19.7||h<4.7)||W.raining>.1||/^(rock|snow|sand|quay|sea|yard)/.test(ground)){ckn=0;ckx=1e9;return}if(hyp(p.x-ckx,p.z-ckz)>3){ckx=p.x;ckz=p.z;ckn=0;const I=Math.floor(p.x/9),J=Math.floor(p.z/9),wood=/^(wood|orchard)/.test(ground);for(let i=I-2;i<=I+2;i++)for(let j=J-2;j<=J+2;j++){const s=cell(i,j);if(s>(tw?.16:.3)||ckn>=6)continue;const q=CK[ckn++];q.x=(i+.2+s*2)*9;q.z=(j+.8-s*2)*9;q.s=s*(tw?6.2:3.3);q.tree=wood&&s<.12;q.due=Math.max(q.due,now+rnd()*4)}}
 for(let i=0;i<ckn;i++){const q=CK[i],d=hyp(p.x-q.x,p.z-q.z);q.v=d<2.6&&p.sp>.3?0:near(d,24)*(r?.12:1);q.lp=r?900:0}}
// a room keeps most of it out
function look(w,r){const p=w.p,h=H(w);shut=r?.2:1;const lp=r?620:0;
 // what of the list could ever be heard from about here
 if(hyp(p.x-nx,p.z-nz)>40){nx=p.x;nz=p.z;NEAR.length=0;for(const q of PT)if(q.h||hyp(q.x-nx,q.z-nz)<DO_R(q)+46)NEAR.push(q);else q.v=0}
 on=0;let bees=0;for(const q of NEAR){if(q.h){const W_=q.h[2],hh=w.hour%24<5?w.hour%24+24:w.hour%24;let i=0;while(i<W_.length-2&&hh>W_[i+1][0])i++;const a=W_[i],b=W_[i+1],t=smooth((hh-a[0])/(b[0]-a[0]));q.x=a[1]+(b[1]-a[1])*t+q.du;q.z=a[2]+(b[2]-a[2])*t+q.dv}
  if(q.k==='bees'){bees=Math.max(bees,near(hyp(p.x-q.x,p.z-q.z),13));continue}
  const R=DO[q.k][0],d=hyp(p.x-q.x,p.z-q.z,q.y===undefined?0:(p.y-q.y)*.7);if(d>=R){q.v=0;continue}/* in the building itself only what's a machine is heard from here; who works there is in noise_in.js */const own=r&&r.B&&q.l&&r.B.l===q.l;if(own&&!/ice|whistle|elevator/.test(q.k)){q.v=0;continue}const v=near(d,R)*(own?.8:shut);if(v<.012){q.v=0;continue}if(!q.v&&q.due<now)q.due=now+rnd()*(q.k==='school'||q.k==='whistle'?.4:5);q.v=v;q.lp=own?0:lp||(d>R*.45?2600+2600*(1-d/R):0);ON[on++]=q}
 // the country's wind, and the towns'
 if(A){const c=A.cityD(p.x,p.z);let t=99;for(const f of A.townD)t=Math.min(t,f(p.x,p.z));const old=A.inOld(p.x,p.z);tw=t<0||old?1:0;co=c>0?smooth(c/70)*(tw?.55:1):0;if(co>0&&(cv-=.25)<=0){cv=1.2;const k=tw?'':(C.COUNTRY_COVER(p.x,p.z)[1]||'').replace(/\d$/,'');ground=k;cover=OVER[k]||OVER.meadow}}
 crickets(p,h,r);
 const g=wind(w),hi=1+clamp((p.y-14)/60,0,.6),ride=p.ride?.4:1;L_.air.set(r?co*g*.012:co*g*.075*cover[1]*hi*ride,0,.6,r?420:cover[0]*(.75+.45*g));
 let pd=99;if(co>.3)for(let i=0;i+3<POLE.length;i+=2){const ax=POLE[i],az=POLE[i+1],bx=POLE[i+2]-ax,bz=POLE[i+3]-az,u=clamp(((p.x-ax)*bx+(p.z-az)*bz)/(bx*bx+bz*bz||1),0,1),d=hyp(p.x-ax-bx*u,p.z-az-bz*u);if(d<pd)pd=d}L_.wire.set(near(pd,24)*g*.16*shut,0,.9,500+90*g);
 L_.bees.set(h>7&&h<19.4&&!(W.raining>.1)?bees*.02*shut:0,lp);
 // running water: the brooks, the river out there, the broken weir, the pipe of the mill wheel
 let b=0,bf=1300;if(A&&co>.02){const s=A.SL.near(p.x,p.z);if(s&&s.d<20){b=near(Math.max(0,s.d-s.l.w),18)*.05;bf=1500}if(p.z<-900&&p.z>-1850&&p.x>20&&p.x<330){const d=A.riverD(p.x,p.z),k=near(Math.max(0,d-4),34)*.05;if(k>b){b=k;bf=850}const y=hyp(Math.max(0,d-6),p.z+1178);const e=near(y,75)*.13;if(e>b){b=e;bf=1100}}}if(W.WHEEL){const e=near(hyp(p.x-W.WHEEL.x,p.z-W.WHEEL.z,p.y-W.WHEEL.y),26)*.09;if(e>b){b=e;bf=1500}}creek=b*shut;L_.brook.set(creek,0,.4,r?420:bf);
 // the sea: a beach has waves, a quay has not
 let s=0;if(A){const dz=A.shoreZ(p.x)-p.z,dx=p.x-A.estW(p.z);const q=A.quay(p.x);if(!q&&dz<190&&!(p.x>-1&&p.x<190))s=near(Math.max(0,dz),190,2);if(dx<150&&p.z<shoreMax(p.x))s=Math.max(s,near(Math.max(0,dx),150,2)*.55)}wv=s*shut*(.8+.5*g);if(wv<.004)L_.sea.set(0);
 train(w,r);
 // hums that stay where they are: the ice house, the radio mast's hut, the works while they run
 let hu=0,hf=430,cu=0;for(let i=0;i<on;i++){const q=ON[i];if(q.k==='ice')hu=Math.max(hu,q.v*.09);else if(q.k==='dish')hu=Math.max(hu,q.v*.06);else if(q.k==='works'&&h>5&&h<23)hu=Math.max(hu,q.v*.07);else if(q.k==='looms'&&h>7&&h<18)hu=Math.max(hu,q.v*.07);if(q.k==='elevator'&&h>7&&h<17&&!(h>12&&h<13))cu=q.v*.03}L_.hum.set(hu,0,.5,r?300:hf);L_.cups.set(cu,lp)}
const shoreMax=x=>A.shoreZ(x)+20,DO_R=q=>q.k==='bees'?13:DO[q.k][0];
/* the trains: the wheels over the city, each joint in the rails, and one standing at its platform. What it's like inside belongs to whoever rides it */
function train(w,r){const LN=W.LINE;TR=null;trv=0;if(!LN)return;const p=w.p,arch=smooth((hyp(p.x+108,p.z)-55)/60);let bd=1e9;for(const a of LN.at(w.t)){const q=LN.point(a.s,0),d=hyp(p.x-q[0],p.z-q[1],p.y-LN.deck(a.s)-1);if(d<bd){bd=d;TR=a}}
 if(p.car&&bd<30||bd>260){TR=null;L_.roll.set(0);L_.pump.set(0);return}
 const d=Math.max(0,bd-8),quiet=co>.4?1.25:1,v=TR.v;trv=Math.pow(Math.max(0,1-d/210),2.6)*quiet*(r?.22:1);trlp=r?520:bd>70?1900:0;if(TR.stop>=0){L_.roll.set(0)}else L_.roll.set(trv*arch*(.07+.42*Math.min(1,v/13)),0,.25,r?260:380+22*v,.42+.012*v);
 // standing: now and then the pump under the floor runs
 L_.pump.set(TR.stop>=0&&bd<48&&TR.in>3&&(TR.in%34)<9&&TR.left>3?near(bd,48)*(r?.15:1)*.035:0,r?500:0);
 if(trv>.15){ready('sigh');ready('doors');ready('squeal')}// so that they're there when it stops
 if(TR!==trk){trk=TR;for(let i=0;i<4;i++)J[i]=Math.floor((TR.s+CAR[i])/14.6);wasOpen=TR.open;wasV=v}}
/* ================= every tick ================= */
const joint=n=>(n*7919%13+13)%13/13;// no two rails are laid quite alike
W.NOISE.push((w,dt,n,room,k)=>{VX.begin(n,k);if(!ready_){PLAN=PLAN||plan();ready_=PLAN.next().done;return}if((tk-=dt)<0){tk=.25;look(w,room)}
 for(let i=0;i<on;i++){const q=ON[i];if(q.due<n)q.due=n+DO[q.k][1](q,w)}
 for(let i=0;i<ckn;i++){const q=CK[i];if(q.due<n){q.n++;if(q.v>.02)q.tree?play('bug',q.v*.022,.92+q.s*.2,q.lp):play('cricket',q.v*.038,.9+q.s*.24,q.lp);q.due=n+(q.n%(9+(q.s*22|0))===0?rr(2,9):q.tree?rr(1.1,2.6):(.42+q.s*.42)*rr(.95,1.06))}}
 if(wv>=.004&&n>wave){// one wave: it comes, breaks, and runs back through the stones
  const big=rr(.45,1);if(wave0++%2===0){L_.sea.set(wv*.2*big,0,.8,1500+500*big);wave=n+rr(1.7,2.6)}else{L_.sea.set(wv*.045,0,1.5,620);wave=n+rr(2.6,6.5)}}
 if(creek>.012&&n>cr){cr=n+rr(.12,.7);play('chirpb',creek*rr(.15,.5),rr(.7,1.6))}
 if(TR&&trv>.03){const a=TR;if(a.stop<0){const arch=Math.abs(w.p.z)<90&&Math.abs(w.p.x+108)<95?0:1;if(arch)for(let i=0;i<4;i++){const s=a.s+CAR[i],j=Math.floor((s-joint(J[i])*3)/14.6);if(j!==J[i]){J[i]=j;if(a.v>1.5&&n>due1){due1=n+.07;play('clack',trv*.2*(i%2?.8:1)*Math.min(1,.4+a.v/16),.94+joint(j)*.1,trlp)}}}
   if(a.v<wasV&&a.v<3.2&&a.v>1&&n>due2&&trv>.2){due2=n+9;play('squeal',trv*.02,rr(.9,1.05),trlp)}}
  else if(trv>.25){if(a.open>0&&wasOpen===0){play('sigh',trv*.045,1,trlp);play('doors',trv*.05,1,trlp,n+.35)}else if(a.open<1&&wasOpen===1)play('doors',trv*.055,.93,trlp)}wasOpen=a.open;wasV=a.v}});
if(W.VOXQ){W.VOXQ(VX);W.VOXQ=null}
VX.where=()=>({on,NEAR:NEAR.length,PT:PT.length,co,wv,trv,creek});VX.PT=PT;VX.DO=DO;
})(typeof window!=='undefined'?window:globalThis);
