// What the small things of the street have in common (moving.js, chalk.js and those that come later): somebody with something to do who isn't on anybody's round,
// a list of days that's the same for everybody, and a few noises. Nothing in here happens by itself.
(function(root){
'use strict';
const W=root.WORLD;if(!W||!W.CITY)return;const C=W.CITY,{hyp,clamp,dice}=C,TAU=Math.PI*2,F0=W.F0;
const wrap=a=>{a%=TAU;return a>Math.PI?a-TAU:a<-Math.PI?a+TAU:a},hash=s=>{let h=7;s=String(s);for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619)>>>0;h^=h>>>13;h=Math.imul(h,1540483477)>>>0;return(h^h>>>15)>>>0};
W.STEPS=W.STEPS||[];W.LIVE=W.LIVE||[];W.NOISE=W.NOISE||[];W.FOCUS=W.FOCUS||[];W.POSE=W.POSE||{};W.HOLDS=W.HOLDS||{};
const T=root.TOUCH={};
// the days: which one it is is settled by the date, like the rain, and goes on from there
const SEED=Math.floor(Date.now()/864e5)*7;T.day=w=>(T.seed===undefined?SEED:T.seed)+(w.day|0);T.dice=(...k)=>dice(hash(k.join(':')));T.hash=hash;T.wrap=wrap;
T.floor=(x,z,y)=>{const q=root.SIM.floorAt(x,z,(y===undefined?(C.height?C.height(x,z)||0:0)+.9:y),.1).y;return q<-8?(C.isle(x,z)?F0:0):q};
// what they have to say. now goes by what they're doing: a.mode
const L=v=>Array.isArray(v)?v.slice():v?[v]:[];
T.voice=(v,a)=>{const now=v.now||{},any=L(Array.isArray(now)?now:Object.values(now)[0]||v.hello);return{brief:1,ask:'',hello:L(v.hello),again:L(v.again||v.hello),now:new Proxy({},{get:(t,k)=>typeof k!=='string'?undefined:k==='walk'?L(now[a.mode]||now.any||any):undefined}),self:L(v.self||any),about:{},bye:L(v.bye||v.again||v.hello)}};
// somebody new on the street
T.put=(w,id,v,o)=>{const look=Object.assign({skin:0xc98f6a,hair:0x2b211d,top:0x6fa08f,legs:0x4a4550,style:'short',h:1},v.look);if(look.old){look.hair=look.hair===0x2b211d?0xb8b4ac:look.hair;delete look.old}
 const a=Object.assign({id,q:{id,name:v.name||'Somebody',look,pace:v.pace||1.1,pass:!v.name,day:{}},x:0,y:0,z:0,f:0,sp:0,path:[],spot:null,wait:9,gait:0,talk:false,blocked:0,ghost:0,met:!!(w.metIn&&w.metIn.has(id)),sit:0,cross:0,i:hash(id)%97,ox:0,oz:0,out:1,way:[],mode:'any',p:{pose:''},v},o);
 a.own=a.own||T.still;if(root.WORDS)root.WORDS.TALK[id]=T.voice(v,a);if(!a.spot)T.as(a,'stand');w.people.push(a);return a};
T.gone=(w,a)=>{if(!a||a.dead)return;a.dead=1;if(w.talk&&w.talk.a===a)w.talk=null;if(w.chat&&w.chat.who.includes(a.id))w.chat=null;if(a.met)(w.metIn||(w.metIn=new Set())).add(a.id);if(W.INS&&W.INS.goneFolk)W.INS.goneFolk.push(a.id);if(root.WORDS)delete root.WORDS.TALK[a.id];delete W.SPOTS['do:'+a.id];const i=w.people.indexOf(a);if(i>=0)w.people.splice(i,1)};
// how they hold themselves where they are: a pose, and how high they sit if they do. null: nothing special
T.as=(a,pose,h)=>{const s='do:'+a.id;if(!pose){a.spot=null;return}W.SPOTS[s]=[null,a.x,a.z,a.f*180/Math.PI,pose,h||.46];a.spot=s;a.wait=9};
T.turn=(a,f,dt,k)=>{a.f+=wrap(f-a.f)*Math.min(1,dt*(k||5))};
// spoken to: stop, and turn. true while it lasts
T.busy=(w,a,dt)=>{if(!a.talk)return false;a.sp=0;const f=Math.atan2(w.p.z-a.z,w.p.x-a.x);if(a.sit<.5&&!a.bent)T.turn(a,f,dt,7);a.look=f;return true};
T.still=(w,a,dt)=>{if(T.busy(w,a,dt))return;a.sp=0;const d=hyp(w.p.x-a.x,w.p.z-a.z);a.look=d<2.4&&Math.abs(w.p.y-a.y)<1.2&&Math.sin(w.t*.4+a.i)>-.3?Math.atan2(w.p.z-a.z,w.p.x-a.x):null};
// along a way of points [x,z,y]: the height comes with the points, so it works on stairs nobody has walked yet. true when there
T.walk=(w,a,dt,v)=>{const g=a.way[0];if(!g){a.sp=0;return true}if(a.sit>0){a.sit=Math.max(0,a.sit-dt*2.4);if(a.sit>.02)return false}
 const p=w.p,dx=g[0]-a.x,dz=g[1]-a.z,d=hyp(dx,dz),pd=hyp(p.x-a.x,p.z-a.z),here=Math.abs(p.y-a.y)<1.2;let stop=false;
 if(here&&pd<.75&&(p.x-a.x)*dx+(p.z-a.z)*dz>0&&!(a.ghost>0)&&!p.ride){a.blocked+=dt;stop=a.blocked<1.5;if(!stop){a.ghost=2.6;a.blocked=0}}else a.blocked=Math.max(0,a.blocked-dt);
 const want=stop?0:v||a.q.pace;a.sp+=clamp(want-a.sp,-dt*5,dt*3);a.look=null;if(d>1e-3){T.turn(a,a.back?Math.atan2(-dz,-dx):Math.atan2(dz,dx),dt,7);const s=Math.min(a.sp*dt,d);a.x+=dx/d*s;a.z+=dz/d*s;a.gait+=s;a.y+=(g[2]-a.y)*Math.min(1,s/d)}
 if(hyp(g[0]-a.x,g[1]-a.z)<.1){a.y=g[2];a.way.shift();if(!a.way.length){a.sp=0;return true}}return false};
// a few words between people, only when somebody is there to hear and nobody else is speaking
T.chat=(w,lines,r)=>{if(w.chat||w.talk||!w.people.some(a=>lines.some(l=>l[0]===a.id)&&hyp(a.x-w.p.x,a.z-w.p.z)<(r||9)&&Math.abs(a.y-w.p.y)<2)||w.people.some(q=>q.talk&&lines.some(l=>l[0]===q.id)))return false;w.chat={who:[...new Set(lines.map(l=>l[0]))],lines,i:0,t:1.4+lines[0][1].length*.055};return true};
// can somebody see that spot just now: whatever is to come or go there waits until nobody does
let eye=null;T.seen=(w,x,z,r)=>{const p=w.p,d=hyp(x-p.x,z-p.z);if(d>70)return false;if(d<(r||4)+3)return true;if(!eye)return d<46;const dx=x-eye[0],dz=z-eye[1],l=hyp(dx,dz)||1;return(dx*eye[2]+dz*eye[3])/l>.5-Math.min(.6,(r||4)/l)};
const v3={};W.LIVE.push(K=>{v3.a=new K.THREE.Vector3();return()=>{K.cam.getWorldDirection(v3.a);const l=hyp(v3.a.x,v3.a.z)||1;eye=[K.cam.position.x,K.cam.position.z,v3.a.x/l,v3.a.z/l]}});
/* the noises: said where they are, heard by how far that is */
const heard=[],KIND=T.KIND={
 box:(K,g,n)=>{K.thud(g,n,118,.9,.1);K.puff(g,n,.05,.5,900,'lowpass')},
 heavy:(K,g,n)=>{K.thud(g,n,72,1.2,.2);K.thud(g,n+.05,150,.5,.08);K.puff(g,n,.12,.5,500,'lowpass')},
 scrape:(K,g,n)=>{for(let i=0;i<5;i++)K.puff(g,n+i*.07+Math.random()*.03,.09,.5,380+Math.random()*320,'bandpass',2.2)},
 knock:(K,g,n)=>{K.thud(g,n,210,.8,.05);K.thud(g,n+.02,320,.4,.04)}};
T.hear=(k,x,z,v)=>{if(heard.length<24)heard.push([k,x,z,v===undefined?1:v])};
W.NOISE.push((w,dt,n,room,K)=>{while(heard.length){const[k,x,z,v]=heard.shift(),d=hyp(x-w.p.x,z-w.p.z);if(d>34)continue;KIND[k](K,K.amp(Math.pow(1-d/36,1.6)*v,K.out),n)}});
// whoever kneels, lifts or sits at something is drawn as they are from further off too
const busy0=W.BUSY;W.BUSY=a=>a.out&&a.spot==='do:'+a.id||!!busy0&&busy0(a);
W.HOLDS.none=(tb,G)=>tb(G,0,.001,.001,.001,.001,.001,0x808080);
})(typeof window!=='undefined'?window:globalThis);
