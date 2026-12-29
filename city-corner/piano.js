// Pianos you can sit down at and play, wherever one stands and nobody is on it: in bars, shops, halls and people's front rooms. Teo's and Bernie's are theirs.
// Every note is worked out here, string by string, no recordings. Nobody asks for it and nobody stops what they're doing.
// w.play: the piano you're at. A new piano needs nothing done: whatever is put down as 'piano' (things.js, kit.js) is found by itself.
(function(root){
'use strict';
const W=root.WORLD,hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,wrap=a=>{a%=Math.PI*2;return a>Math.PI?a-Math.PI*2:a<-Math.PI?a+Math.PI*2:a};
W.LIVE=W.LIVE||[];W.NOISE=W.NOISE||[];W.STEPS=W.STEPS||[];W.FOCUS=W.FOCUS||[];
const doc=root.document,now=()=>typeof performance!=='undefined'?performance.now():Date.now(),dice=s=>()=>(s=s*16807%2147483647)/2147483647,hz=m=>440*Math.pow(2,(m-69)/12);

/* ---------- where they stand ----------
   {x,z: where you sit, y, f: the way you face, h: the seat, seed, reed: a harmonium, stool: false if there's nothing to sit on, text: what's written about it} */
const seedAt=(x,z)=>(Math.abs(Math.round(x*7.3)*73856093^Math.round(z*7.3)*19349663)%2147483600)+1;
const spot=(x,z,y,f,o)=>Object.assign({x,z,y,f,h:.48,seed:seedAt(x,z)},o);
// handmade rooms: the row of white keys is the one box of that color and size, and the body of the piano is the big box behind it
function inBoxes(L){const o=[];for(const b of L){if(b.c!==0xf6f0e2||Math.abs(b.y1-b.y0-.015)>.002)continue;const X=b.x1-b.x0,Z=b.z1-b.z0,al=X>Z;if(Math.abs((al?X:Z)-1.32)>.01||Math.abs((al?Z:X)-.17)>.01)continue;const cx=(b.x0+b.x1)/2,cz=(b.z0+b.z1)/2,y=b.y0-.72,q=L.find(a=>!a.soft&&Math.abs(a.y0-y)<.02&&Math.abs(a.y1-a.y0-1.15)<.02&&hyp((a.x0+a.x1)/2-cx,(a.z0+a.z1)/2-cz)<.45);if(!q)continue;const dx=(q.x0+q.x1)/2-cx,dz=(q.z0+q.z1)/2-cz,f=al?(dz>0?Math.PI/2:-Math.PI/2):dx>0?0:Math.PI;o.push(spot(cx-Math.cos(f)*.46,cz-Math.sin(f)*.46,y,f,{stool:true}))}return o}
let hand=null;const byHand=()=>{if(hand)return hand;hand=inBoxes(W.BOX);
 // the harmonium in the church in the shop, with its stool in front of it
 const s=W.SPOTS.dbhorgan;if(s)hand.push(spot(s[1],s[2],W.N[s[0]][1],s[3]*Math.PI/180,{h:.46,reed:1,stool:true}));return hand};
const TH=/thing\('piano',\.7,/,isP=q=>q.name==='piano'||typeof q.name==='object'&&q.t.draw&&(q.t.isP??(q.t.isP=TH.test(String(q.t.draw))));
function inRoom(r){if(r.pianos&&r.pianos.n===r.things.length)return r.pianos;const L=[],B=r.B;for(const q of r.things)if(isP(q)){const[x,z]=B.at(...q.pu(q.w/2,q.d+.36)),[X,Z]=B.at(...q.pu(q.w/2,0));L.push(spot(x,z,r.y,Math.atan2(Z-z,X-x),{r,stool:B.seats.some(s=>s.of===r.f&&hyp(s.x-x,s.z-z)<.55)||r.things.some(t=>/stool|bench|chair/.test(t.name)&&(p=>hyp(p[0]-x,p[1]-z)<.5)(B.at(...t.pu(t.w/2,t.d/2))))}))}L.n=r.things.length;return r.pianos=L}
function* near(p){for(const q of byHand())if(Math.abs(q.x-p.x)<3&&Math.abs(q.z-p.z)<3)yield q;
 const I=W.INS;if(I)for(const B of I.on.values()){const b=B.bb;if(p.x<b[0]||p.x>b[1]||p.z<b[2]||p.z>b[3])continue;for(const r of B.rooms)if(r.done&&Math.abs(r.y-p.y)<.6)yield*inRoom(r)}
 if(W.PC)for(const q of W.PC.places){if(!q.live||p.x<q.bb[0]||p.x>q.bb[1]||p.z<q.bb[2]||p.z>q.bb[3])continue;for(const P of q.P){if(!P.pianos)P.pianos=inBoxes(P.BOX).map(o=>{const[x,z]=P.T.to(o.x,o.z);return Object.assign(o,{x,z,y:o.y+P.T.dy,f:o.f+P.T.a,seed:seedAt(x,z)})});yield*P.pianos}}}
const taken=(w,q)=>w.people.some(a=>Math.abs(a.y-q.y)<1&&hyp(a.x-q.x,a.z-q.z)<.75);

/* ---------- sitting down, getting up ---------- */
let want=null,wantT=-9;
W.FOCUS.push((w,try_)=>{const p=w.p;if(w.play||p.sit)return;let b=null,bd=1.05;for(const q of near(p)){const d=hyp(q.x-p.x,q.z-p.z);if(d<bd&&Math.abs(q.y-p.y)<.6&&Math.cos(p.f-q.f)>.2){bd=d;b=q}}if(!b)return;want=b;wantT=w.t;if(!taken(w,b))try_('small',{label:b.reed?'Play the harmonium':'Play the piano',go:w=>{sit(w,b)}},b.x,b.y,b.z,1.05,-.45)});
function sit(w,q){root.SIM.sitDown(w,{x:q.x,z:q.z,y:q.y,h:q.h,f:q.f,piano:1});w.play={q,seat:w.p.sit,t:w.t,fruit:w.fruit,l:0,r:0,lm:52,rm:76,moved:[]};w.fruit=null;if(ui)ui.open(w)}
function rise(w){const k=w.play;if(!k)return;w.play=null;if(k.fruit&&!w.fruit)w.fruit=k.fruit;for(const[a,P]of k.moved)a.P=P;if(w.p.sit===k.seat){const p=w.p,s=p.sit;p.sit=null;p.x=s.bx;p.z=s.bz;p.y=s.y;p.vx=p.vz=0;p.on=true}E_.quiet();if(ui)ui.close()}
W.STEPS.push((w,dt)=>{const k=w.play;if(!k)return;if(w.p.sit!==k.seat){rise(w);return}if((k.c=(k.c||0)-dt)>0)return;k.c=.4;
 // whoever was on the way to this very seat finds something else to do, or stands and waits a bit
 for(const a of w.people){if(a.P&&a.B&&Math.abs(a.y-k.q.y)<1){const own=a.P.filter(p=>p.r===k.q.r&&(([x,z])=>hyp(x-k.q.x,z-k.q.z)<.8)(a.B.at(p.u,p.v)));if(own.length&&own.length<a.P.length&&!k.moved.some(m=>m[0]===a)){k.moved.push([a,a.P]);a.P=a.P.filter(p=>!own.includes(p));if(own.includes(a.goalP)){a.goalP=a.P[0];a.path=[];a.goalP=Object.assign({},a.p,(([u,v])=>({u,v}))(a.B.to(a.x,a.z)),{sit:0})}}}
  else if(!a.own&&!a.spot&&a.goal&&W.SPOTS[a.goal]&&hyp(W.SPOTS[a.goal][1]-k.q.x,W.SPOTS[a.goal][2]-k.q.z)<.7&&hyp(a.x-k.q.x,a.z-k.q.z)<2.4&&Math.abs(a.y-k.q.y)<1){const n=a.id+'~';W.SPOTS[n]=[a.at,a.x,a.z,Math.atan2(k.q.z-a.z,k.q.x-a.x)*180/Math.PI,'stand'];a.goal=n;a.path=[]}}});

/* ---------- a string and its hammer ----------
   Each upper part of the tone is its own small swing (y = a*y1 - b*y2), a little sharp the way stiff wire is,
   once dying fast and once slowly and a hair out of tune with itself. That's what makes a piano sing after the knock. Every third key is worked out, its neighbors are the same string a semitone off */
const SR=32000,T60=m=>Math.min(13,4.6*Math.pow(2,(60-m)/19));
function* tone(m,C){const R=dice(m*977+C.k*31+7),f0=hz(m),T=T60(m),N=Math.round(SR*Math.min(8,T*1.35+.3)),D=new Float32Array(N),B=Math.exp(.0926*m-13.64)+Math.exp(-.0847*m-5.82),fc=(700+2.6*f0)*C.bright,ph=[0,1,2,3,4].map(()=>R()*6.28),st=C.beat*Math.min(1,Math.pow(2,(72-m)/18));let ops=0;
 for(let n=1;n<64;n++){const f=n*f0*Math.sqrt(1+B*n*n)/Math.sqrt(1+B);if(f>11000)break;const lf=Math.log2(f),body=1+.34*(Math.sin(lf*2.1+ph[0])+Math.sin(lf*4.7+ph[1])*.7+Math.sin(lf*9.3+ph[2])*.6)*.45,a=(.12+.88*Math.abs(Math.sin(n*Math.PI*.121)))/Math.sin(Math.PI*.121)/(1+Math.pow(f/fc,2))/Math.pow(n,.5+Math.max(0,m-24)*.019)*f*f/(f*f+75*75)*body*(.85+R()*.3);if(a<4e-4&&n>4)break;
  const p=R()*6.28,t1=T/(1+Math.pow(f/3800,1.15)+.035*(n-1))*(.85+R()*.3);for(const[g,t,c]of[[.8,t1,0],[C.beat>4?.4:.22,t1*3.1,st*(R()<.5?-1:1)*(.7+R()*.6)]]){const s=6.91/t/SR,r=Math.exp(-s),w=2*Math.PI*f*Math.pow(2,c/1200)/SR,A=2*r*Math.cos(w),B2=r*r,k=Math.min(N,Math.ceil(9/s));let y1=g*a*Math.sin(p),y2=g*a*Math.sin(p-w)/r;for(let i=0;i<k;i++){const y=A*y1-B2*y2;D[i]+=y;y2=y1;y1=y}ops+=k;if(ops>2e5){ops=0;yield}}}
 // the hammer and the wood: a short knock, more of it to hear up where the strings are short
 const at=Math.round(SR*(.0011+.0042*Math.pow(2,(21-m)/22)));for(let i=0;i<at;i++)D[i]*=Math.pow(Math.sin(i/at*Math.PI/2),2);let pk=0;for(let i=0;i<N&&i<SR*.4;i++)pk=Math.max(pk,Math.abs(D[i]));const kn=C.knock*(.05+.13*Math.pow(clamp((m-36)/60,0,1),1.5))*pk;let l1=0,l2=0;const cl=clamp(.06+(m-21)*.0022,.05,.3);for(let i=0;i<SR*.09;i++){const x=(R()*2-1);l1+=(x-l1)*cl;l2+=(l1-l2)*cl;const e=Math.exp(-i/SR/.014),b=Math.exp(-i/SR/.03);D[i]+=kn*(l2*5*e+(Math.sin(i/SR*6.283*(118+C.k*7))+.6*Math.sin(i/SR*6.283*(197+C.k*9)))*.5*b)*Math.min(1,i/20)}
 const g=(m<40?.95:m<76?.9:.9-.3*(m-76)/32)/pk,F=Math.round(N*.22);for(let i=0;i<N;i++)D[i]*=g*(i>N-F?Math.pow((N-i)/F,1.6):1);return D}
// a harmonium: two rows of reeds an octave apart, blown, so it stays as long as the key is down
function* reed(m,C){const f0=hz(m),per=Math.round(f0*1.5),N=Math.round(per/f0*SR),D=new Float32Array(N),R=dice(m*31+5);let pk=0;for(const[q,g,o]of[[1,1,0],[1,.55,1],[2,.4,-1]])for(let n=1;n*f0*q<9000&&n<40;n++){const cyc=per*q*n+o,f=cyc/N*SR,a=g*Math.pow(n,-.82)*(1+1.1*Math.exp(-Math.pow((f-900)/420,2))+.7*Math.exp(-Math.pow((f-2300)/600,2)))/(1+Math.pow(f/4200,2)),w=2*Math.PI*cyc/N,A=2*Math.cos(w),p=R()*6.28;let y1=a*Math.sin(p),y2=a*Math.sin(p-w);for(let i=0;i<N;i++){const y=A*y1-y2;D[i]+=y;y2=y1;y1=y}yield}for(let i=0;i<N;i++)pk=Math.max(pk,Math.abs(D[i]));for(let i=0;i<N;i++)D[i]*=.55/pk;return D}
// what this one is like. By what's written about it where there's something, by the room it's in, and by its own dice
function nature(q){if(q.C)return q.C;const R=dice(q.seed),I=W.INS,L=(q.r?q.r.B.looks:W.LOOKS).filter(l=>Math.abs(l.y-q.y)<1&&hyp(l.x-q.x,l.z-q.z)<1.7);let tx=L.map(l=>[].concat(l.t).join(' ')).join(' ');if(W.PC&&!q.r)for(const a of W.PC.places)if(a.live)for(const P of a.P){const[u,v]=P.T.back(q.x,q.z);for(const l of P.LOOKS)if(Math.abs(l.y+P.T.dy-q.y)<1&&hyp(l.x-u,l.z-v)<1.7)tx+=' '+[].concat(l.t).join(' ')}
 const r=q.r||W.room(q.x,q.y+.3,q.z)||{},kind=[r.B_&&r.B_.b&&r.B_.b.noun,r.use,r.text,r.name,r.say,r.id,r.B&&r.B.P&&r.B.P.name].filter(Boolean).join(' '),size=r.area?r.area*(r.h||2.85):r.x1!==undefined?(r.x1-r.x0)*(r.z1-r.z0)*Math.min(6,(r.y1||3)-(r.y0||0)):60;
 const church=size>90&&/church|chapel|mission|cathedral|tabernacle/i.test(kind),bar=/\bbar\b|club|saloon|tavern|cider|inn\b/i.test(kind),shop=/piano|music/i.test(kind),bad=/out of tune/i.test(tx),mid=/middle's in tune/i.test(tx);
 const C={k:q.seed%5,reed:q.reed?1:0,bright:church?.8:bar?1.45:shop?1.1:.75+R()*.55,beat:bad?7:mid?1.2:bar?3:shop?.5:.5+R()*1.1,knock:bar?1.2:.7+R()*.6,off:bad?17:bar?5:shop?.6:1.5+R()*4,mid,len:church?2.6:clamp(.28+size/210,.35,2.2),wet:church?.34:clamp(.1+size/1500,.1,.26),church};
 // how far each key has slipped, in hundredths of a semitone; the bass is always tuned a little low and the top a little high, or it sounds wrong
 C.cents=[];for(let m=0;m<128;m++){const o=mid?(m>52&&m<77?1:15):C.off;C.cents.push(Math.pow((m-62)/46,3)*11+(R()+R()-1)*o)}return q.C=C}

/* ---------- playing it ---------- */
const E_=(()=>{let K=null,C=null,bus=null,ped=false;const sets=[],held=new Map(),ring=new Set(),ORDER=[];for(let k=0;k<30;k++)for(const s of k?[1,-1]:[1]){const m=61+s*k*3;if(m>21&&m<109)ORDER.push(m)}
 const setOf=C=>{const id=[C.reed,C.k,C.bright.toFixed(1),C.beat.toFixed(0),C.knock.toFixed(1)].join();let s=sets.find(q=>q.id===id);if(!s){s={id,C,buf:new Map(),job:null};sets.unshift(s);if(sets.length>2)sets.length=2}return s};
 const put=(s,m,D)=>{const b=K.ac.createBuffer(1,D.length,SR);b.getChannelData(0).set(D);s.buf.set(m,b)};
 // a few notes at a time while you're near one, those in the middle first
 function bake(C,ms){if(!K)return;const s=setOf(C),t0=now();while(now()-t0<ms){if(!s.job){const m=ORDER.find(m=>!s.buf.has(m));if(m===undefined)return;s.job={m,g:(C.reed?reed:tone)(m,C)}}const r=s.job.g.next();if(r.done){put(s,s.job.m,r.value);s.job=null}}}
 const pick=(s,m)=>{let b=null,bd=99;for(const k of s.buf.keys())if(Math.abs(k-m)<bd){bd=Math.abs(k-m);b=k}if(bd>7){const k=ORDER.reduce((a,c)=>Math.abs(c-m)<Math.abs(a-m)?c:a),g=(C.reed?reed:tone)(k,C);let r;while(!(r=g.next()).done);put(s,k,r.value);b=k}return b};
 function room(){if(bus&&bus.C===C)return bus;if(bus){const o=bus;o.in.gain.setTargetAtTime(0,K.ac.currentTime,.1);root.setTimeout&&setTimeout(()=>{o.last.disconnect()},900)}
  const ac=K.ac,i=ac.createGain(),c=ac.createDynamicsCompressor(),n=Math.round(ac.sampleRate*C.len),ir=ac.createBuffer(2,n,ac.sampleRate),R=dice(C.k*99+13);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);let l=0;for(let j=0;j<n;j++){const u=j/n;l+=((R()*2-1)-l)*(.75-.6*u);d[j]=j<ac.sampleRate*.004?0:l*Math.exp(-6.2*u)*(1-u)}}
  const cv=ac.createConvolver(),wg=ac.createGain();cv.buffer=ir;wg.gain.value=C.wet;c.threshold.value=-15;c.knee.value=14;c.ratio.value=3.2;c.attack.value=.004;c.release.value=.18;const last=ac.createGain();last.gain.value=.95;i.connect(c);i.connect(cv);cv.connect(wg);wg.connect(c);c.connect(last);last.connect(K.out);return bus={C,in:i,wet:wg,last}}
 const damp=(v,t)=>{if(v.off)return;v.off=true;const n=K.ac.currentTime;v.g.gain.cancelScheduledValues(n);v.g.gain.setTargetAtTime(0,n,t);try{v.s.stop(n+t*9)}catch(e){}ring.delete(v)};
 const rel=m=>C.reed?.05:m<45?.13:m<72?.085:.06;
 function on(m,v){if(!K||!C||m<21||m>108)return false;const s=setOf(C),b=room(),ac=K.ac,n=ac.currentTime,k=pick(s,m);const old=held.get(m);if(old)damp(old,.03);for(const o of ring)if(o.m===m&&o!==old)damp(o,.04);
  const src=ac.createBufferSource(),lp=ac.createBiquadFilter(),g=ac.createGain();src.buffer=s.buf.get(k);src.playbackRate.value=Math.pow(2,(m-k)/12+C.cents[m]/1200);lp.type='lowpass';lp.Q.value=0;lp.frequency.value=C.reed?5000:Math.min(15000,350+hz(m)*(1.4+7*v*v)+6500*v*v);let to=b.in;if(ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=clamp((m-64)/44,-1,1)*.38;p.connect(b.in);to=p}src.connect(lp);lp.connect(g);g.connect(to);
  const lv=C.reed?.3:.05+.62*Math.pow(v,1.7);if(C.reed){src.loop=true;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(lv,n+.07)}else g.gain.setValueAtTime(lv,n);src.start(n);const o={m,g,s:src,t:n,v:lv};src.onended=()=>{ring.delete(o);if(held.get(m)===o)held.delete(m);g.disconnect()};held.set(m,o);ring.add(o);
  if(ring.size>30){let q=null;for(const a of ring)if(held.get(a.m)!==a&&(!q||a.t<q.t))q=a;if(q)damp(q,.05)}return true}
 function off(m){const o=held.get(m);if(!o)return;held.delete(m);if(C.reed||!ped&&m<90)damp(o,rel(m))}
 return{on,off,bake,ORDER,ready:C=>{const s=sets.find(q=>q.C===C||q.id===setOf(C).id);return s?s.buf.size:0},set K(v){K=v},get K(){return K},use(c){C=c},
  pedal(v){if(ped===v)return;ped=v;if(bus&&C&&!C.reed)bus.wet.gain.setTargetAtTime(C.wet*(v?1.35:1),K.ac.currentTime,.05);if(!v)for(const o of[...ring])if(held.get(o.m)!==o&&o.m<90)damp(o,rel(o.m))},get ped(){return ped},
  quiet(){for(const o of[...ring])damp(o,.12);held.clear();ped=false},
  // feet on the bellows
  swell(t){if(bus&&C&&C.reed)bus.in.gain.setTargetAtTime(.86+.14*Math.sin(t*3.6),K.ac.currentTime,.1)},ring,held}})();
W.NOISE.push((w,dt,n,room,K)=>{E_.K=K;const q=w.play?w.play.q:want&&w.t-wantT<1.5?want:null;if(!q)return;const C=nature(q);if(w.play){E_.use(C);E_.swell(w.t)}E_.bake(C,w.play?6:4)});
function key(w,m,v){const k=w.play;if(!k)return;E_.use(nature(k.q));E_.on(m,v);const L=m<(k.lm+k.rm)/2;if(L){k.l=1;k.lm=m}else{k.r=1;k.rm=m}}

/* ---------- the keys on the page ----------
   Upright phone: two rows of ten white keys, the lower row lower, each can be moved along the small keyboard over them. Wide: one row. Further down on a key is louder. Sliding plays what's under the finger */
const WHITE=[];for(let m=21;m<109;m++)if([0,2,4,5,7,9,11].includes(m%12))WHITE.push(m);const black=m=>[1,3,6,8,10].includes(m%12);
const LOW=['KeyZ','KeyS','KeyX','KeyD','KeyC','KeyV','KeyG','KeyB','KeyH','KeyN','KeyJ','KeyM','Comma','KeyL','Period','Semicolon','Slash'],HIGH=['KeyQ','Digit2','KeyW','Digit3','KeyE','KeyR','Digit5','KeyT','Digit6','KeyY','Digit7','KeyU','KeyI','Digit9','KeyO','Digit0','KeyP','BracketLeft','Equal','BracketRight'],SIGN={Comma:',',Period:'.',Semicolon:';',Slash:'/',BracketLeft:'[',BracketRight:']',Equal:'='},sign=c=>SIGN[c]||c.slice(-1);
let ui=null;if(doc&&doc.createElement&&doc.head){
 const css=doc.createElement('style');css.textContent=`#pn{position:fixed;inset:0;z-index:3;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}#pn[hidden]{display:none}
.atpiano #act,.atpiano #help,.atpiano .pad,.atpiano #stick{display:none!important}.atpiano #note{bottom:auto;top:calc(66px + env(safe-area-inset-top))}
#pnk{position:absolute;left:0;right:0;bottom:0;background:#2b2a31;padding:8px calc(6px + env(safe-area-inset-right)) calc(8px + env(safe-area-inset-bottom)) calc(6px + env(safe-area-inset-left));border-radius:14px 14px 0 0;touch-action:none}
#pnb{display:flex;gap:8px;align-items:center;margin:0 2px 8px}#pnb button{background:var(--paper);border-radius:11px;min-height:44px;padding:0 14px;font-weight:600;white-space:nowrap;touch-action:none}#pnb button.on{background:var(--sun)}
#pns{flex:1;min-width:0;height:44px;display:block;touch-action:none;cursor:ew-resize}
.pnr{position:relative;overflow:hidden;border-radius:4px;touch-action:none}.pnr+.pnr{margin-top:7px}.pnr i{position:absolute;top:0;display:flex;align-items:flex-end;justify-content:center;font:600 13px Gabarito,system-ui,sans-serif;pointer-events:none;border-radius:0 0 6px 6px}
.pnr .w{bottom:0;background:#fbf6ea;color:#8a8072;padding-bottom:7px;border-right:1px solid #b9ae9a;box-shadow:inset 0 -5px 0 #ddd2bd}.pnr .w.dn{background:#f3dba2;box-shadow:inset 0 -2px 0 #ddd2bd}.pnr .b{height:61%;background:#23222a;color:#a59c8c;padding-bottom:6px;box-shadow:inset 0 -6px 0 #3d3b46;z-index:1}.pnr .b.dn{background:#8a6a2c;box-shadow:inset 0 -2px 0 #3d3b46}`;doc.head.append(css);
 const mk=(t,p,o)=>{const e=doc.createElement(t);Object.assign(e,o||{});if(p)p.append(e);return e},pn=mk('div',null,{id:'pn',hidden:true}),panel=mk('div',pn,{id:'pnk'}),bar=mk('div',panel,{id:'pnb'}),up=mk('button',bar,{textContent:'Get up'}),strip=mk('canvas',bar,{id:'pns'}),ped=mk('button',bar,{textContent:'Pedal'}),rows=[];
 let w=null,at=[7+2,14+2],base=48,hold=new Map(),latch=false,foot=false,space=false,cs=null,cam=null,els=new Map(),soft=false,pressed=new Map(),sent='';
 const coarse=()=>doc.body.classList.contains('touch');
 const wi=m=>{let i=0;while(i<WHITE.length-1&&WHITE[i]<m)i++;return i};
 function layout(){if(!w)return;const W_=root.innerWidth,H=root.innerHeight,two=W_<620&&H>W_,n=two?10:clamp(Math.floor((W_-12)/(coarse()?40:44)),10,29),h=two?clamp(H*.155,92,150):clamp(H*(coarse()?.42:.24),110,190);
  while(rows.length<(two?2:1)){const e=mk('div',panel,{className:'pnr'});rows.push({e})}while(rows.length>(two?2:1))rows.pop().e.remove();
  // upright: the upper row is the higher one
  rows.forEach((r,i)=>{r.n=n;r.h=h;r.k=two?1-i:0;r.e.style.height=h+'px'});at=at.map(a=>clamp(a,0,52-n));keys();off_()}
 function keys(){els=new Map();const pc=!coarse();const lab=m=>{const a=m-base;if(pc){const s=[];if(LOW[a])s.push(sign(LOW[a]));if(HIGH[a-12])s.push(sign(HIGH[a-12]));return s[s.length-1]||''}return m%12===0?'C'+(m/12-1):''};
  for(const r of rows){const a=at[r.k],n=r.n,L=[];for(let i=0;i<n;i++){const m=WHITE[a+i],e=mk('i',null,{className:'w'+(pressed.get(m)?' dn':''),textContent:lab(m)});e.style.left=i/n*100+'%';e.style.width=100/n+'%';L.push([m,e]);if(i<n-1&&black(m+1)||i===n-1&&0){const b=mk('i',null,{className:'b'+(pressed.get(m+1)?' dn':''),textContent:pc?lab(m+1):''});b.style.left=(i+1-.31)/n*100+'%';b.style.width=62/n+'%';L.push([m+1,b])}}r.e.replaceChildren(...L.map(q=>q[1]));for(const[m,e]of L)(els.get(m)||els.set(m,[]).get(m)).push(e)}draw()}
 function draw(){const c=strip.getContext&&strip.getContext('2d');if(!c)return;const d=Math.min(2,root.devicePixelRatio||1),W_=strip.clientWidth||200,H=44;if(strip.width!==Math.round(W_*d)){strip.width=Math.round(W_*d);strip.height=H*d}c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,W_,H);const u=W_/52;c.fillStyle='#8d8577';c.fillRect(0,12,W_,20);for(const r of rows){c.fillStyle='#fbf1de';c.fillRect(at[r.k]*u,7,r.n*u,30)}c.fillStyle='#2b2a31';for(let i=0;i<52;i++){if(black(WHITE[i]+1)&&i<51)c.fillRect((i+.7)*u,12,u*.6,11)}for(const r of rows){c.strokeStyle='#f3c04f';c.lineWidth=2.5;c.strokeRect(at[r.k]*u+1.2,7,r.n*u-2.4,30)}}
 // the city goes on over the keys: the middle of the picture moves up to where it can be seen
 function off_(){const C=root.GAME&&root.GAME.V&&root.GAME.V.cam;if(!C||!C.setViewOffset)return;const W_=root.innerWidth,H=root.innerHeight,h=panel.offsetHeight||300;C.setViewOffset(W_,H,0,Math.round(h*.46),W_,H)}
 const lit=(m,v)=>{for(const e of els.get(m)||[])e.classList.toggle('dn',v)};
 function down(m,v){const c=pressed.get(m)||0;pressed.set(m,c+1);key(w,m,v);lit(m,true)}
 function let_(m){const c=(pressed.get(m)||1)-1;if(c>0){pressed.set(m,c);return}pressed.delete(m);E_.off(m);lit(m,false)}
 const pd=()=>{const v=latch||foot||space;E_.pedal(v);ped.classList.toggle('on',v)};
 // which key is under a finger, and how far down on it
 function hit(x,y){for(const r of rows){const b=r.e.getBoundingClientRect();if(y<b.top-3||y>b.bottom+14||x<b.left||x>=b.right)continue;const u=(x-b.left)/b.width*r.n,t=clamp((y-b.top)/b.height,0,1),i=Math.floor(u),m=WHITE[at[r.k]+i];if(t<.61){const j=Math.round(u);if(Math.abs(u-j)<.33&&j>0&&j<r.n&&black(WHITE[at[r.k]+j-1]+1))return{m:WHITE[at[r.k]+j-1]+1,v:.36+.6*t/.61}}return{m,v:.3+.66*t}}return null}
 const shift=(k,a)=>{const n=rows.length?rows[0].n:10,q=clamp(Math.round(a),0,52-n);if(q!==at[k]){at[k]=q;keys()}};
 panel.addEventListener('pointerdown',e=>{if(!w)return;if(e.preventDefault)e.preventDefault();const T=e.target;if(T===up||T===ped)return;if(T===strip){const b=strip.getBoundingClientRect(),i=(e.clientX-b.left)/b.width*52,n=rows[0].n;const r=rows.slice().sort((p,q)=>Math.abs(at[p.k]+n/2-i)-Math.abs(at[q.k]+n/2-i))[0],in_=i>at[r.k]&&i<at[r.k]+n;hold.set(e.pointerId,{strip:r.k,d:in_?i-at[r.k]:n/2});if(!in_)shift(r.k,i-n/2);return}
  const q=hit(e.clientX,e.clientY);if(q){hold.set(e.pointerId,{m:q.m});down(q.m,q.v)}});
 const move=e=>{const q=hold.get(e.pointerId);if(!q||!w)return;if(q.strip!==undefined){const b=strip.getBoundingClientRect();shift(q.strip,(e.clientX-b.left)/b.width*52-q.d);return}if(q.cam){if(cs){cs.yaw+=(e.clientX-q.x)*.006;cs.pitch=clamp(cs.pitch+(e.clientY-q.y)*.004,-.2,1.1)}q.x=e.clientX;q.y=e.clientY;return}if(q.foot)return;const k=hit(e.clientX,e.clientY),m=k?k.m:null;if(m!==q.m){if(q.m!==null)let_(q.m);q.m=m;if(m!==null)down(m,k.v)}};
 const end=e=>{const q=hold.get(e.pointerId);if(!q)return;hold.delete(e.pointerId);if(q.m!==undefined&&q.m!==null)let_(q.m);if(q.foot){foot=false;if(now()-q.t<260&&!q.was)latch=true;pd()}};
 root.addEventListener('pointermove',move);root.addEventListener('pointerup',end);root.addEventListener('pointercancel',end);
 // the pedal: hold it down, or tap it and it stays down till the next tap
 ped.addEventListener('pointerdown',e=>{if(e.preventDefault)e.preventDefault();const was=latch;latch=false;foot=!was;hold.set(e.pointerId,{foot:1,t:now(),was});pd()});
 let upT=-1e4;up.addEventListener('pointerup',()=>{upT=now();if(w)rise(w)});up.addEventListener('click',()=>{if(now()-upT>600&&w)rise(w)});
 pn.addEventListener('contextmenu',e=>{if(e.preventDefault)e.preventDefault()});
 pn.addEventListener('pointerdown',e=>{if(e.target===pn&&w)hold.set(e.pointerId,{cam:1,x:e.clientX,y:e.clientY})});
 // computer keys: two rows of letters, like the two rows on a phone. They don't reach the rest of the page while you play
 const kd=new Map(),note=c=>{let i=HIGH.indexOf(c);if(i>=0)return base+12+i;i=LOW.indexOf(c);return i>=0?base+i:null};
 root.addEventListener('keydown',e=>{if(!w||e.metaKey||e.ctrlKey||e.altKey)return;const c=e.code,mv=doc.getElementById('menu');if(mv&&!mv.hidden&&c==='Escape')return;if(/^Shift/.test(c)){soft=true;return}if(e.preventDefault&&c!=='Tab')e.preventDefault();if(e.stopPropagation)e.stopPropagation();if(e.repeat)return;if(c==='Escape'||c==='Enter'){rise(w);return}if(c==='Space'){space=true;pd();return}
  if(c==='ArrowLeft'||c==='ArrowRight'){const b=clamp(base+(c==='ArrowLeft'?-12:12),24,84);if(b!==base){base=b;at[0]=clamp(wi(base)-(rows[0].n>17?Math.floor((rows[0].n-19)/2):0),0,52-rows[0].n);keys()}return}
  const m=note(c);if(m!==null&&m<109&&!kd.has(c)){kd.set(c,m);down(m,soft||e.shiftKey?.36:.68)}},true);
 root.addEventListener('keyup',e=>{const c=e.code;if(/^Shift/.test(c))soft=false;if(c==='Space'&&space){space=false;pd()}if(kd.has(c)){const m=kd.get(c);kd.delete(c);let_(m)}},true);
 const drop=()=>{for(const q of hold.values())if(q.m)let_(q.m);hold.clear();for(const m of kd.values())let_(m);kd.clear();foot=space=soft=false;for(const m of[...pressed.keys()]){pressed.delete(m);E_.off(m);lit(m,false)}};root.addEventListener('blur',()=>{if(w){drop();pd()}});root.addEventListener('resize',()=>layout());
 ui={open(w_){w=w_;if(!pn.parentNode)doc.body.append(pn);const C=nature(w.play.q);E_.use(C);ped.hidden=!!C.reed;latch=false;base=48;pn.hidden=false;doc.body.classList.add('atpiano');const two=root.innerWidth<620&&root.innerHeight>root.innerWidth;at=two?[wi(45),wi(60)]:[0,0];layout();if(!two){const n=rows[0].n;at[0]=clamp(Math.round(wi(62)-n/2),0,52-n);if(!coarse())at[0]=clamp(wi(48)-Math.max(0,Math.floor((n-19)/2)),0,52-n);keys()}pd();
   // from the side, so there's a room to look at and not a wall
   cs=root.GAME&&root.GAME.V?root.GAME.V.cs:null;if(cs){const p=w.p;let b=-1e9;for(const d of[1.15,-1.15,.75,-.75,1.7,-1.7]){const y=p.f+d,free=root.SIM.sight(p.x,p.y+1.05,p.z,-Math.cos(y)*.97,.24,-Math.sin(y)*.97,3.1),see=w.people.filter(a=>Math.abs(a.y-p.y)<1&&hyp(a.x-p.x,a.z-p.z)<9&&Math.cos(Math.atan2(a.z-p.z,a.x-p.x)-y)>.75).length,s=free-Math.abs(Math.abs(d)-1.1)*.5+Math.min(2,see)*.35;if(s>b){b=s;cam=y}}}},
  close(){drop();latch=false;w=null;pn.hidden=true;doc.body.classList.remove('atpiano');const C=root.GAME&&root.GAME.V&&root.GAME.V.cam;if(C&&C.clearViewOffset)C.clearViewOffset()},
  look(dt){if(!cs)return;cs.man=1;if(cam!==null){const d=wrap(cam-cs.yaw);cs.yaw+=d*Math.min(1,dt*3.2);cs.pitch+=(.26-cs.pitch)*Math.min(1,dt*3.2);if(Math.abs(d)<.02||[...hold.values()].some(q=>q.cam))cam=null}},get at(){return at},get rows(){return rows},panel,strip,ped,up,pn}}

/* ---------- the look of it: your hands go where the notes are, and a stool where there was none ---------- */
W.LIVE.push(K=>{const{node,part,tb}=K,m=K.mat(true),stool=node(K.scene);stool.add(part(m,G=>{tb(G,.43,.48,.18,.18,.18,.18,0x5a2f28);tb(G,.37,.43,.17,.17,.17,.17,0x3f2a22);for(const a of[-.13,.13])for(const b of[-.13,.13])tb(G,0,.37,.02,.02,.02,.02,0x3f2a22,{x:a,z:b})}));stool.visible=false;
 const arm=W.ARM,H=[[52,0],[76,0]];W.ARM=(w,ar,el,B,t,go)=>{if(arm)arm(w,ar,el,B,t,go);const k=w.play;if(!k){if(B.pnO){B.pnO=0;B.al[0].rotation.y=0}return}B.pnO=1;for(const i of[0,1]){const h=H[i],hit=i?k.r:k.l,to=i?k.rm:k.lm,lat=((h[0]-64.5)/88)*1.3,sh=i?.21:-.21;h[0]+=(to-h[0])*.22;const y=clamp(Math.atan2(lat-sh,.5),-.75,.75);ar[i]=.8+Math.abs(y)*.12+hit*.05;el[i]=.72-hit*.2;(i?B.ar:B.al)[0].rotation.y=-y;if(i)k.r=Math.max(0,hit-.09);else k.l=Math.max(0,hit-.09)}};
 return(w,t,dt)=>{const k=w.play;stool.visible=!!k&&!k.q.stool;if(!k)return;if(ui)ui.look(dt);if(stool.visible){stool.position.set(k.q.x,k.q.y,k.q.z);stool.rotation.y=-k.q.f;K.litBy(m,k.q.x,k.q.y,k.q.z)}}});
root.PIANO={near,byHand,inRoom,sit,rise,key,tone,reed,nature,E:E_,SR,WHITE,get ui(){return ui}};
})(typeof window!=='undefined'?window:globalThis);
