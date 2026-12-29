// Some of the people who go from door to door carry boxes up to their chin. At their door they have to put a knee under it and look for the handle. If you're standing there you can hold it for them. They nod and go in.
// q.look.load: what they carry; q.hd: how it goes at the door. w.held: the door in your hand
(function(root){
'use strict';
const W=root.WORLD,hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,wrap=a=>{a%=Math.PI*2;return a>Math.PI?a-Math.PI*2:a<-Math.PI?a+Math.PI*2:a};
W.LIVE=W.LIVE||[];W.STEPS=W.STEPS||[];W.FOCUS=W.FOCUS||[];
const BOXES=[0xc79a63,0xb98a56,0xd6b27c,0xc4a68a],TWO=[0xe9dcc3,0x8fb0b8,0xc9695a,0xd9b45f,0xa9b89a],heard=[];
const hash=n=>{let h=Math.imul(n+41,2654435761)>>>0;h^=h>>>15;h=Math.imul(h,2246822519)>>>0;return((h^h>>>13)>>>0)/4294967296};
const doorOf=q=>q.W&&q.W.B&&q.W.B.at?q.W.B:null,hands=q=>{const L=q.look;L.load=BOXES[q.nr%4];L.load2=TWO[q.nr*7%5];delete L.sack;delete L.bag};
function step(w,dt){const p=w.p,T=W.TRAFFIC,D=T&&(T.doorsOpen||(T.doorsOpen=new Map()));let h=w.held;
 for(const q of w.passers||[]){if(q.hd===undefined){q.hd=null;// decided once, as they set out
   if(!q.lead&&!q.mate&&!q.wk&&!q.dogK&&!q.q&&doorOf(q)&&hash(q.nr)<.09&&(q.s<1.5||hyp(q.x-p.x,q.z-p.z)>28)&&q.W.L-q.s>6){hands(q);q.hd={st:0,t:0,p:q.pace*.82};q.pace=q.hd.p}continue}
  const k=q.hd;if(!k)continue;if(q.umb)q.umb=0;const left=q.W.L-q.s;if(k.st===0){if(left<2.15){k.st=1;k.t=5+hash(q.nr+9)*5}}
  else if(k.st===1){// in front of it, with a knee up
   q.pace=.01;k.t-=dt;q.fum=1;const o=doorOf(q);if(h&&h.o===o){k.st=2;k.n=0}else if(k.t<=0){k.st=3;q.pace=k.p*.7;q.fum=0}}
  else if(k.st===2){q.fum=0;q.pace=k.n>.55?k.p*.85:.01;k.n+=dt;const a=Math.atan2(p.z-q.z,p.x-q.x);q.nod=k.n<1.5?Math.max(0,Math.sin((k.n-.35)*5.6))*.34*(k.n>.35&&k.n<.92?1:0):0;if(k.n<.9)q.f+=wrap(a-q.f)*Math.min(1,dt*5)*.6}}
 if(h){h.t+=dt;p.vx*=.6;p.vz*=.6;const o=h.o,q=h.q,gone=!(w.passers||[]).includes(q);if(D)D.set(o,1);p.f+=wrap(h.f-p.f)*Math.min(1,dt*7);if(gone&&!h.end)h.end=h.t+.35;if(h.end&&h.t>h.end||h.t>12||p.want>.35&&h.t>.5||w.talk||p.ride||p.sit||hyp(p.x-o.at[0],p.z-o.at[1])>2.6){w.held=null;heard.push(1);if(!gone&&q.hd&&q.hd.st===2&&q.W.L-q.s>1.2){q.hd.st=1;q.hd.t=2.5}}}}
W.STEPS.push(step);
W.FOCUS.push((w,try_)=>{const p=w.p;if(w.held||w.talk||p.sit||p.ride||w.play||w.fold||w.skim)return;for(const q of w.passers||[]){const k=q.hd;if(!k||k.st>1)continue;const o=doorOf(q),d=hyp(p.x-o.at[0],p.z-o.at[1]);if(d>2.4||q.W.L-q.s>7||Math.abs(p.y-q.y)>1.2)continue;
 try_('small',{label:'Hold the door',go:w=>{w.held={o,q,t:0,f:Math.atan2(o.at[1]-p.z,o.at[0]-p.x)};if(k.st===0){k.st=1;k.t=8}heard.push(0)}},o.at[0],p.y,o.at[1],2.6,-2.6)}});
W.LIVE.push(K=>{const arm=W.ARM;W.ARM=(w,ar,el,B,t,...more)=>{const v=arm&&arm(w,ar,el,B,t,...more),h=w.held;if(h){const u=clamp(h.t/.35,0,1);ar[1]=ar[1]*(1-u)+1.3*u;el[1]=el[1]*(1-u)+.12*u}return v};return null});
W.NOISE=W.NOISE||[];W.NOISE.push((w,dt,n,room,K)=>{while(heard.length){const k=heard.shift(),g=K.amp(.6,K.out);if(k===0){K.thud(g,n,300,.2,.03);K.puff(g,n+.08,.3,.05,480,'bandpass',3)}else{K.thud(g,n,120,.35,.08);K.thud(g,n+.03,700,.12,.02)}}});
root.HOLDDOOR={step,hash,doorOf};
})(typeof window!=='undefined'?window:globalThis);
