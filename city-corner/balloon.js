// A lost balloon: twice on a dry day, somewhere along one of six streets, a child comes out of a door with a balloon, and a bit further on it slips. It goes up past the windows and past the roofs and you can see it from streets away.
// One time in three it only gets as far as the tree, and hangs there till the next morning. W.BALLOONS: {AT,plan(day),get cur}
(function(root){
'use strict';
const W=root.WORLD,T=root.TOUCH;if(!W||!T||!T.doors)return;const C=W.CITY,{hyp,clamp}=C,PI=Math.PI,sin=Math.sin,cos=Math.cos;
const one=(name,skin,hair,top,legs,style,h,before,after,tree,again,self,bye,x)=>({name,look:Object.assign({skin,hair,top,legs,style,h},x),pace:h>.85?1.05:1.05,hello:[before],again:[again],now:{before:[before],after:[after],tree:[tree],any:[before]},self:[self],bye:[bye]});
// house, x, z of the curb there, which way the street runs, how wide the pavement is; the tree by the curb (how far along, how far out, how big); who
const AT=[
['b697.4',227.49,34.79,.0907,2.15,[227.49,34.79],0xe0483c,[
 one('Roxy',0xc98f67,0x4a3428,0x6ab0a0,0x5a4a6a,'tail',.66,"It's got a string so it knows where I am.","I only let go to scratch.","It's not lost. It's up there. It's having a look.","It was red. You'd have seen it.","I'm going to be a person who works at the top of things.","If it comes down on your house it's mine."),
 one('Her uncle Hank',0xc98f67,0x2b211d,0xe6d8b8,0x3f4a5a,'short',1.05,"I said I'd tie it round her wrist. She said she'd hold it. We've had that talk now.","Look at it go. Don't tell her I said so.","I'm not climbing that. I've looked at it from both sides.","It cost less than the ice cream that came with it. I'm told that's not the point.","I'm in town till Sunday.","Mind how you go.")]],
['b105.0',-108.46,-264.07,1.3473,2.5,null,0xe8b83a,[
 one('Mahina',0xa56a48,0x191516,0xf1ece0,0x7a4f6a,'long',.71,"We got it for my grandma. It says ninety on it.","It's going to be ninety up there now.","Ninety's stuck. You can see it if you stand here.","We'll tell her it was too light.","She says you only need the one digit anyway.","Bye. It's the building with the ramp."),
 one('Dex',0xa56a48,0x191516,0x4a6fa0,0x33363f,'short',1.0,"Visiting hours start at half past. We're early. We're never early.","I had the cake. I couldn't let go of the cake.","If I had a broom. Two brooms.","Still got the cake.","She'll want to know which way it went. She'll ask that first.","Take care.")]],
['b165.12',-415.46,-158.85,-.0416,2.15,null,0x4f9fd8,[
 one('Tally',0x5f3d2b,0x191516,0xf0a0b8,0x4a5a7a,'afro',.63,"Don't make it touch the wall. It doesn't like the wall.","Come back. Come BACK. Oh.","It's hugging the tree.","It didn't come back yet.","I had two. The other one's flat under my bed. It's still good.","Look up when you're walking. You might see it."),
 one('Mrs. Wynn',0x5f3d2b,0x9a948c,0x8a5a78,0x4a4038,'bun',.94,"We're only going to the corner and back, to show it the corner.","There. That's that. Now we'll hear about it until Tuesday.","Leave it, sweetheart. The tree's got it now. It's the tree's.","She's still looking up. She'll walk into something.","I let go of one in nineteen-something. I couldn't tell you what I had for lunch, but I could tell you that.","Good day to you.",{glasses:1})]],
['b569.2',325.11,-332.58,.4117,2.1,null,0xd86aa8,[
 one('Sprout',0xf0c9a4,0xc9a06a,0x5fa86a,0x5a5a62,'wild',.6,"I'm taking it for a walk.","I wanted to see if it would stay. It didn't stay.","It wanted to sit down.","Do you think it's at the moon?","I did it on purpose. A bit on purpose.","Bye-bye, up there."),
 one('Ms. Lana Ray',0xf0c9a4,0xc9a06a,0x3f6f8a,0x4a4550,'tail',.97,"It's four streets home and the bus won't have us with it.","Was that on purpose? That was on purpose.","I've got a shoe I could throw. I like the shoe.","No, we're not getting another one. Ask me tomorrow.","It was a free one. They always give them the free ones.","We're all right, thank you.")]],
['b707.12',296.26,40.81,-3.0495,2.15,null,0x6abf6a,[
 one('Buttons',0xe3b48f,0x8a4a2c,0x4a5fa0,0x6a5a4a,'short',.74,"I've blown on it so it's got my breath in it.","My breath's in that.","That's my breath in that tree.","That's further than I've ever been.","If you count the windows it passed five before I stopped.","See you."),
 one('Corky',0xe3b48f,0x3a2f28,0xc0563f,0x3a4350,'beard',1.03,"One hand for me, one for the balloon. So no hand for the bag.","I had hold of the other hand. I had the right one.","I'll get the ladder Saturday. I say that about a lot of things.","He's waving at it. Leave him be.","My dad would've run after it. In the road, probably. I just stood there.","So long.")]],
['b559.1',314.13,-402.71,-2.7234,2.15,null,0xf0f0ea,[
 one('Zip',0x7a5038,0x191516,0xe8c84a,0x3f4f6a,'short',.69,"There's a letter tied on it. It says whoever finds this, we have a cat.","It worked! It's gone! It's got the letter!","It's supposed to go to another country.","Nobody's written back yet.","We put our door number, but not the city. I thought of that after.","If it's in another language, we've got a neighbor."),
 one('Miss Ute',0xf0cbb0,0xd8c8a0,0x7a9a8a,0x5a4a58,'long',.96,"I spelled for him. He wanted the cat's weight in it.","Well. It's somebody else's letter now.","It has gone as far as number eleven.","I check the mail myself, you know. I shouldn't, but I do.","It took him all morning to decide what they'd need to know.","Goodbye. Good luck with your day.")]]
].map(([id,x,z,f,k,t,c,who],i)=>({i,id,x,z,f:f+PI/2,k,c,who}));
/* ---------- when ---------- */
const memo=new Map();function plan(d){if(memo.has(d))return memo.get(d);if(memo.size>60)memo.clear();const R=T.dice('balloon',d),a=R()*AT.length|0,b=(a+1+(R()*(AT.length-1)|0))%AT.length,L=[{P:AT[a],h:10.4+R()*2.8},{P:AT[b],h:15+R()*3}].map((s,i)=>Object.assign(s,{d,i,tree:R()<.34,wd:R()*PI*2,ws:.5+R()*.8}));memo.set(d,L);return L}
const trees=P=>{if(P.tr!==undefined)return P.tr;const c=cos(P.f),s=sin(P.f);let b=null;for(const q of C.BLOCKS)if(q.lots.some(l=>l.id===P.id))for(const t of C.street(q).trees){const x=t[0]-P.x,z=t[1]-P.z,u=-x*s+z*c,r=x*c+z*s;if(Math.abs(u)<14&&Math.abs(u)>3.5&&Math.abs(r)<3&&(!b||Math.abs(u)<Math.abs(b.u)))b={u,r,x:t[0],z:t[1],k:t[2]||1}}return P.tr=b};
let cur=null,tick=0;W.BALLOONS={AT,plan,trees,get cur(){return cur}};
W.POSE.blup=(t,a)=>({lean:-.2,ar:[2.5+sin(t*5)*.12,.5],el:[.2,1.2]});W.POSE.blhold=()=>({ar:[1.25,.05],el:[.55,.15]});W.POSE.blsee=()=>({lean:-.16,ar:[-.2,1.9],el:[1.3,1.5]});
/* ---------- the walk ---------- */
function lay(s){const P=s.P,at=T.frame(P.x,P.z,P.f),y0=T.floor(...at(-2,0)),mid=-1.25-Math.max(.95,P.k*.62),g=(r,u)=>{const e=at(r,u);return[e[0],e[1],y0]},D=T.doors(P.id,P.x,P.z,P.f,-1.25-P.k),t=trees(P);
 const from=D[Math.min(1,D.length-1)]||D[0]||{u:14,r:-3},dir=t?Math.sign(t.u-from.u)||1:from.u>0?-1:1,stop=t?t.u-dir*1.5:clamp(from.u+dir*8,-9,9);return{P,g,y0,mid,from,dir,stop,to:D.find(d=>d!==from&&(d.u-stop)*dir>3)||from,t,f:Math.atan2(cos(P.f)*dir,-sin(P.f)*dir)}}
// where it is, so many seconds after it slipped
const top=[];function fly(s,G,t){if(!s.p0){const a=G.g(G.mid+.1,G.stop);s.p0=[a[0],G.y0+1.95,a[2-1]]}const[x,y,z]=s.p0;if(s.tree&&G.t){const q=G.t,tx=q.x-cos(G.P.f)*.75*q.k-sin(G.P.f)*-G.dir*.35,tz=q.z-sin(G.P.f)*.75*q.k+cos(G.P.f)*-G.dir*.35,ty=G.y0+.88+2*q.k,u=clamp(t/3.4,0,1),e=u*u*(3-2*u);return[x+(tx-x)*e,y+(ty-y)*Math.sqrt(e*(2-e)),z+(tz-z)*e,1]}
 const up=t<2?t*t*.27:1.08+(t-2)*1.08,w=s.ws*(t*.12+Math.max(0,up-7)*.42);return[x+cos(s.wd)*w+sin(t*.7)*.14,y+up,z+sin(s.wd)*w+cos(t*.6)*.14,0]}
const since=(w,s)=>s.go!==undefined?w.t-s.go:(w.hour%24-s.h)*42;
function begin(w,s){const G=lay(s),M={s,G,who:[],st:'none'},e=(w.hour%24-s.h)*42;if(s.go===undefined&&e>1)s.gone=1;
 if(e>-22&&e<34&&T.dry(w)&&s.go===undefined){const mk=(k,v)=>{const a=T.put(w,'bl:'+s.P.i+':'+k,v,{own:k?grown:child,M,k,mode:'before'});M.who.push(a);return a},K=mk(0,s.P.who[0]),B=mk(1,s.P.who[1]);
  if(e<0){const H=G.g(G.from.r+.12,G.from.u),L=Math.abs(G.stop-G.from.u)+1.4,seen=T.seen(w,H[0],H[1],2);let q=seen?0:clamp((L-(-e)*1.0)/L,0,.9);const a=q<=0?H:G.g(G.mid,G.from.u+(G.stop-G.from.u)*q);[K,B].forEach((o,k)=>{o.x=a[0]-cos(G.f)*k*.55;o.z=a[1]-sin(G.f)*k*.55;if(q<=0){o.x=H[0];o.z=H[1]}o.y=G.y0;o.f=G.f;o.way=[...(q<=0?[G.g(G.mid-(k?.35:-.1),G.from.u)]:[]),G.g(G.mid-(k?.42:-.12),G.stop-(k?G.dir*.45:0))]});M.st='walk'}
  else{M.st='look';M.lt=e;[K,B].forEach((o,k)=>{const a=G.g(G.mid-(k?.42:-.12),G.stop-(k?G.dir*.45:0));o.x=a[0];o.z=a[1];o.y=G.y0;o.f=G.f;o.mode=s.tree&&G.t?'tree':'after'})}}
 return M.who.length?M:null}
const flat=(w,a,b)=>Math.atan2(b[2]-a.z,b[0]-a.x);
function child(w,a,dt){const M=a.M,G=M.G,s=M.s;if(M.st==='walk'){if((a.n1=(a.n1||0)+1)<4)return;if(T.busy(w,a,dt)){T.as(a,'blhold');return}if(a.way.length&&!(M.who[1]&&M.who[1].talk)){a.spot=null;T.walk(w,a,dt,1.02);return}a.sp=0;T.as(a,'blhold');if(a.way.length)return;M.wt=(M.wt===undefined?1.1:M.wt)-dt;if(M.wt<0){M.st='look';M.lt=0;s.go=w.t;s.p0=[a.x+cos(a.f)*.35,G.y0+1.75*a.q.look.h+.75,a.z+sin(a.f)*.35];T.hear('oh',a.x,a.z,.9);for(const q of M.who)q.mode=s.tree&&G.t?'tree':'after'}return}
 if(M.st==='look'){const b=fly(s,G,since(w,s));if(T.busy(w,a,dt)){a.spot=null;return}a.sp=0;T.turn(a,flat(w,a,b),dt,4);T.as(a,M.lt<9||s.tree&&sin(w.t*.6)>.2?'blup':'blsee');return}
 leave(w,a,dt)}
function grown(w,a,dt){const M=a.M,G=M.G,s=M.s;if(M.st==='walk'){if((a.n1=(a.n1||0)+1)<4)return;if(T.busy(w,a,dt))return;if(a.way.length&&!(M.who[0]&&M.who[0].talk)){a.spot=null;T.walk(w,a,dt,1.02)}else{a.sp=0;T.as(a,'stand')}return}
 if(M.st==='look'){if(T.busy(w,a,dt)){a.spot=null;return}const b=fly(s,G,since(w,s)),k=M.who[0];a.sp=0;const l=sin(w.t*.35+1)>.35&&k;T.turn(a,l?Math.atan2(k.z-a.z,k.x-a.x):flat(w,a,b),dt,3);T.as(a,l?'stand':'blsee');return}leave(w,a,dt)}
function leave(w,a,dt){const M=a.M,G=M.G;if(T.busy(w,a,dt))return;if(!a.off){a.off=1;a.spot=null;a.wt=a.k*.7;a.way=[G.g(G.mid-(a.k?.4:-.1),G.to.u),G.g(G.to.r+.12,G.to.u)]}if((a.wt-=dt)>0){a.sp=0;return}if(T.walk(w,a,dt,.95)){T.gone(w,a);M.who=M.who.filter(q=>q!==a)}}
const OH=[[0,"Oh no."],[1,"Oh, sweetheart."]];
W.STEPS.push((w,dt)=>{const p=w.p;if(w.noFolk)return;const h=w.hour%24,d=T.day(w);
 if(tick++%20===0){if(cur&&(hyp(cur.s.P.x-p.x,cur.s.P.z-p.z)>86||cur.s.d!==d||h<cur.s.h-1)&&!cur.who.some(a=>a.talk)){for(const a of cur.who)T.gone(w,a);if(cur.st==='walk')cur.s.gone=undefined;cur=null}
  if(!cur)for(const s of plan(d)){const e=(h-s.h)*42;if(hyp(s.P.x-p.x,s.P.z-p.z)<72&&e>-21.8&&e<34&&T.dry(w)&&!s.over){cur=begin(w,s);if(cur)break}}}
 const M=cur;if(!M)return;if(M.st==='look'){M.lt+=dt;if(M.lt>1.6&&!M.said&&M.who.length===2){M.said=1;T.chat(w,OH.map(([k,t])=>[M.who[k].id,t]),12)}if(M.lt>38&&!M.who.some(a=>a.talk)&&!(w.chat&&M.who.some(a=>w.chat.who.includes(a.id)))){M.st='off';M.s.over=1}}
 if(M.st==='off'&&!M.who.length)cur=null});
T.KIND.oh=(K,g,n)=>{const o=K.ac.createOscillator(),v=K.amp(0,g);o.type='triangle';o.frequency.setValueAtTime(560,n);o.frequency.linearRampToValueAtTime(640,n+.1);o.frequency.linearRampToValueAtTime(400,n+.5);o.connect(v);v.gain.setValueAtTime(0,n);v.gain.linearRampToValueAtTime(.12,n+.05);v.gain.linearRampToValueAtTime(0,n+.55);o.start(n);o.stop(n+.6)};
// the one in the tree: there until the next morning
const caught=w=>{const d=T.day(w),h=w.hour%24,L=[];for(const s of plan(d))if(s.tree&&trees(s.P)&&(s.go!==undefined?w.t-s.go>4:h>s.h+.1))L.push(s);if(h<9.2)for(const s of plan(d-1))if(s.tree&&trees(s.P))L.push(s);return L};W.BALLOONS.caught=caught;
T.sight({t:["A balloon, tight up against the leaves. It nods.","The string hangs down to about there. Nobody's that tall."],r:1.7},w=>{for(const s of caught(w)){const q=trees(s.P);if(hyp(q.x-w.p.x,q.z-w.p.z)<12)return[q.x-cos(s.P.f)*.5,T.floor(q.x-cos(s.P.f)*.9,q.z-sin(s.P.f)*.9),q.z-sin(s.P.f)*.5]}return null});
/* ---------- what it looks like ---------- */
W.LIVE.push(K=>{const{THREE,node,part,tb,scene}=K,pool=[];const mk=()=>{const R=node(scene),m=new THREE.MeshLambertMaterial({color:0xffffff}),b=new THREE.Mesh(new THREE.SphereGeometry(.17,12,9).scale(1,1.18,1).translate(0,0,0),m),k=new THREE.Mesh(new THREE.ConeGeometry(.03,.05,6).translate(0,-.215,0),m),hi=new THREE.Mesh(new THREE.SphereGeometry(.035,6,5).scale(1,1.5,.5).translate(.06,.09,.135),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5})),sm=K.mat(true),st=part(sm,G=>tb(G,-1,0,.004,.004,.004,.004,0xe8e4da),false);st.position.y=-.23;R.add(b,k,hi,st);return{R,m,st,sm,hi}};
 const show=(i,w,x,y,z,c,len,t,tilt)=>{const o=pool[i]||(pool[i]=mk());o.R.visible=true;o.R.position.set(x,y,z);o.R.rotation.set(sin(t*1.3)*.07,t*.12,cos(t*1.1)*.07+(tilt||0));o.m.color.setHex(c);o.m.emissive.setHex(c).multiplyScalar(.16*(1-K.night()*.8));const d=o.R.position.distanceTo(K.cam.position);o.m.fog=true;o.st.visible=d<30;o.st.scale.y=len;o.hi.visible=d<20;if(o.st.visible)K.litBy(o.sm,x,y,z);/* far off it's a dot, but a dot you can see */const s=Math.max(1,d*.0042);o.R.scale.setScalar(Math.min(4,s))};
 return(w,t,dt)=>{let n=0;const p=w.p,d=T.day(w),h=w.hour%24;if(!K.sealed()){
  const M=cur;if(M&&M.st==='walk'&&M.who[0]&&hyp(M.who[0].x-p.x,M.who[0].z-p.z)<64){const a=M.who[0],H=a.q.look.h,go=a.sp;show(n++,w,a.x+cos(a.f)*(.34-go*.22)+sin(a.f)*.17,M.G.y0+1.75*H+.72+sin(t*2.1)*.02,a.z+sin(a.f)*(.34-go*.22)-cos(a.f)*.17,M.s.P.c,.8*H+.25,t,0)}
  for(const s of plan(d)){if(M&&M.s===s&&M.st==='walk')continue;const e=since(w,s);if(e<0||e>170||s.go===undefined&&!T.dry(w)&&e<5)continue;if(s.tree&&trees(s.P)&&e>3.5)continue;const G=s.G||(s.G=lay(s)),q=fly(s,G,e);if(hyp(q[0]-p.x,q[2]-p.z)<330)show(n++,w,...q.slice(0,3),s.P.c,.95,t)}
  for(const s of caught(w)){const G=s.G||(s.G=lay(s));if(hyp(s.P.x-p.x,s.P.z-p.z)>80)continue;const q=fly(s,G,9);show(n++,w,q[0]+sin(t*.8)*.02,q[1]+sin(t*1.1)*.015,q[2],s.P.c,.95,t*.3)}}
  for(;n<pool.length;n++)pool[n].R.visible=false}});
})(typeof window!=='undefined'?window:globalThis);
