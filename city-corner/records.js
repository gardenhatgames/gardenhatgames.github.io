// Records. Wherever a record player stands in a room (a thing with `disc` on it: [x, z, how high, how big]) you can put one on and it plays, from where it stands, until it's over or you lift the needle.
// Each has its own few records beside it. Whoever's there goes on with what they're doing. The music is in tunes.js. w.disc: {q: the player, r: its room, x,y,z, k: the tune, t: when the needle came down}
(function(root){
'use strict';
const W=root.WORLD,I=W&&W.INS,TU=root.TUNES;if(!I||!TU)return;const hyp=Math.hypot,rnd=Math.random,TAU=Math.PI*2,hash=s=>{let h=7;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619)>>>0;h^=h>>>13;h=Math.imul(h,1540483477)>>>0;return(h^h>>>15)>>>0};
for(const k of['STEPS','LIVE','NOISE','FOCUS'])W[k]=W[k]||[];
const R=root.RECORDS={},LAB={
 hat:['"Waltz from A Man With a Hat." Somebody\'s written a name on the label, and somebody else has crossed it out.',0xb0483a],
 tango:['"The Third Minute", a tango. It\'s gray about where you\'d think.',0xe0b050],
 band:['"Last Tram but One." Nine men, one microphone, and a room that\'s too small for them.',0x3f6a8a],
 whistle:['"Men Whistling", side two. Side one\'s scratched from end to end, so that must be the good one.',0x6f9a5a],
 doreen:['It says "Slow", and it doesn\'t say anything else.',0xe6dcc6],
 porch:['"My Aunt\'s Porch." One guitar. You can hear the chair.',0xd98a4a]},ALL=Object.keys(LAB);
const LEAD=1.3,TAIL=26,len=k=>TU.make(k).len;
// what stands in the room you're in
let S=[],tick=0;const find=(w,r)=>{const L=[],B=r&&r.B;if(!B||!r.things)return L;for(const q of r.things){const d=q.t&&q.t.disc;if(!d)continue;const[u,v]=q.pu(d[0],d[1]),[x,z]=B.at(u,v),id=r.id+':'+q.s,h=hash(id);const own=q.t===undefined?[]:r.use==='shop'?ALL.map((k,i)=>ALL[(i+h)%6]):[0,1,2].map(i=>ALL[(h+i*(1+h%2*4)+i)%6]).filter((k,i,A)=>A.indexOf(k)===i);if(q.t.tune){const i=own.indexOf(q.t.tune);if(i>=0)own.splice(i,1);own.unshift(q.t.tune)}
  L.push({id,q,r,x,z,y:r.y+(q.o.y||0)+d[2],R:d[3],dull:q.t.dull,own})}return L};
R.near=()=>S;const NX={};R.put=(w,s)=>{const i=NX[s.id]||0,k=s.own[i%s.own.length];NX[s.id]=i+1;w.disc={...s,k,t:w.t,read:1};return i<s.own.length?LAB[k][0]:undefined};R.lift=w=>{if(w.disc){w.disc=null;R.up=1}};
W.STEPS.push(w=>{const p=w.p,d=w.disc;if(d&&(w.t>d.t+LEAD+len(d.k)+TAIL||hyp(p.x-d.x,p.z-d.z)>48))R.lift(w);if(++tick%20)return;const r=p.y>-50?W.room(p.x,p.y+.3,p.z):null;S=r&&r.things?find(w,r):[]});
W.FOCUS.push((w,try_)=>{if(w.talk||w.fruit||w.order)return;for(const s of S)if(Math.abs(s.y-w.p.y-.8)<1){const on=w.disc&&w.disc.id===s.id;try_('small',{label:on?'Lift the needle':'Put a record on',go:w=>on?R.lift(w):R.put(w,s)},s.x,w.p.y,s.z,w.p.sit?1.05:1.5,.25)}});
/* ---------- seen: the shine and the label go round ---------- */
W.LIVE.push(K=>{const{THREE,scene,tb}=K,N={};let a=0,m=null;const make=k=>{const G={p:[],n:[],c:[],i:[]};const g=new THREE.Group();m=m||new THREE.MeshLambertMaterial();const add=(w,d,x,z,c,y=0)=>{const q=new THREE.Mesh(new THREE.PlaneGeometry(w,d).rotateX(-Math.PI/2),new THREE.MeshLambertMaterial({color:c}));q.position.set(x,y,z);g.add(q)};
  add(.62,.05,-.62,0,0x5c5c66);add(.4,.035,.6,.09,0x4c4c56);const l=new THREE.Mesh(new THREE.CircleGeometry(.34,9).rotateX(-Math.PI/2),new THREE.MeshLambertMaterial({color:LAB[k][1]}));l.position.y=.01;g.add(l);add(.2,.07,.12,.12,0x2a2a2e,.02);g.visible=false;scene.add(g);return g};
 let cur=null;return(w,t,dt)=>{const d=w.disc;if(cur&&(!d||cur.k!==d.k)){cur.g.visible=false;cur=null}if(!d)return;if(!cur)cur={k:d.k,g:N[d.k]||(N[d.k]=make(d.k))};const g=cur.g;g.visible=hyp(w.p.x-d.x,w.p.z-d.z)<14;if(!g.visible)return;a-=dt*3.5;g.position.set(d.x,d.y+.003,d.z);g.scale.setScalar(d.R);g.rotation.y=a}});
/* ---------- heard ---------- */
let H=null,last=null,dust=0,round=0;W.NOISE.push((w,dt,n,room,K)=>{const VX=W.VOX,d=w.disc;if(!VX)return;if(!d&&!H)return;if(!H||H.ac!==K.ac)H=TU.player(K,{lp:3600,hp:170,wow:.0016});
 if(!d){if(last){H.vol(0,n,.03);H.cut();last=null;if(R.up){R.up=0;VX.play('tick',.05,.6);VX.play('thump',.03,1.6)}}return}
 const p=w.p,D=hyp(p.x-d.x,p.z-d.z,(p.y+1-d.y)*1.4),same=room===d.r,own=room&&room.B===d.r.B,k=Math.pow(Math.max(0,1-D/(same?17:own?13:9)),1.5)*(same?1:own?.42:.2);H.vol(k*.21,n);H.tone((d.dull?760:3600)*(same?1:own?.28:.2),n);
 const u=w.t-d.t,ready=H.want(d.k);if(last!==d){H.cut();if(last)VX.play('tick',.04*k,.7);last=d;d.go=0;VX.play('thump',.035*k,1.9);dust=0}
 if(ready&&u>=LEAD&&!d.go&&u<LEAD+len(d.k)-.5){d.go=1;H.start(d.k,n+.06,Math.max(0,u-LEAD-.4>0?u-LEAD:0))}H.run(n);
 if((dust-=dt)<0){dust=.03+rnd()*rnd()*.9;VX.play('tick',.007*k*(.3+rnd()),1.4+rnd()*1.2,d.dull||!same?900:0)}if(u>LEAD+len(d.k)&&(round-=dt)<0){round=1.8;VX.play('bigtick',.02*k,.8,1400)}});
})(typeof window!=='undefined'?window:globalThis);
