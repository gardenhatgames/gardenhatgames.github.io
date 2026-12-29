// Trying on hats in a hat shop. Keep one on and walk out in it if you like it; it's still on you tomorrow. Sit down somewhere and you can take it off again.
// w.hat: {k: which kind, c: its color, b: its band}
(function(root){
'use strict';
const W=root.WORLD,clamp=(v,a,b)=>v<a?a:v>b?b:v,rnd=Math.random,wrap=a=>{a%=Math.PI*2;return a>Math.PI?a-Math.PI*2:a<-Math.PI?a+Math.PI*2:a},soft=u=>{u=clamp(u,0,1);return u*u*(3-2*u)};
W.LIVE=W.LIVE||[];W.NOISE=W.NOISE||[];W.STEPS=W.STEPS||[];W.FOCUS=W.FOCUS||[];
const heard=[],C=[0x3a3a40,0x6a4a34,0xc9b48a,0x7a2f34,0x3f5a4a,0x8a8e90,0xe6d8b0,0x3f4a6a,0xb0683f,0xd9a0a8],B=[0x2a2a2e,0xb83f34,0xe0b050,0xf6efda,0x3f5f7a],mul=(c,k)=>(Math.min(255,(c>>16&255)*k)<<16)|(Math.min(255,(c>>8&255)*k)<<8)|Math.min(255,(c&255)*k);
// each on a head that ends at .3: G the shape being made, t puts a box that narrows, c color, b band
const KINDS=[
 {n:'brim',f:(G,t,c,b)=>{t(G,.212,.228,.205,.19,.2,.185,c);t(G,.225,.265,.139,.132,.136,.129,b);t(G,.262,.372,.136,.129,.108,.092,c);t(G,.352,.378,.1,.03,.09,.02,mul(c,.8))}},
 {n:'bowler',f:(G,t,c,b)=>{t(G,.212,.23,.172,.166,.176,.17,c);t(G,.228,.25,.14,.133,.14,.133,b);t(G,.248,.33,.139,.132,.126,.118,c);t(G,.33,.372,.126,.118,.07,.064,c)}},
 {n:'flat cap',f:(G,t,c)=>{t(G,.19,.27,.138,.132,.15,.142,c,{tx:.012});t(G,.27,.312,.15,.142,.115,.11,mul(c,1.08),{x:.012});t(G,.196,.214,.06,.1,.05,.085,mul(c,.8),{x:.165})}},
 {n:'sun hat',f:(G,t,c,b)=>{t(G,.2,.214,.29,.275,.25,.24,c);t(G,.212,.246,.14,.133,.138,.131,b);t(G,.244,.33,.138,.131,.112,.105,c);t(G,.22,.262,.03,.035,.02,.025,b,{x:-.02,z:.15})}},
 {n:'top hat',f:(G,t,c,b)=>{t(G,.212,.228,.18,.17,.18,.17,c);t(G,.226,.262,.137,.13,.137,.13,b);t(G,.26,.5,.134,.127,.142,.135,c)}},
 {n:'boater',f:(G,t,c,b)=>{t(G,.214,.23,.2,.19,.2,.19,0xe0c88a);t(G,.228,.268,.141,.134,.141,.134,b);t(G,.266,.322,.139,.132,.139,.132,0xe8d29a)}},
 {n:'knitted',f:(G,t,c,b)=>{t(G,.17,.222,.142,.136,.144,.138,mul(c,.85));t(G,.22,.32,.14,.134,.108,.1,c);t(G,.318,.352,.1,.094,.05,.046,c);t(G,.345,.405,.036,.036,.03,.03,b)}},
 {n:'beret',f:(G,t,c)=>{t(G,.205,.236,.138,.131,.15,.144,mul(c,.85));t(G,.234,.286,.165,.17,.178,.18,c,{x:-.012,z:.022});t(G,.286,.318,.178,.18,.1,.1,c,{x:-.012,z:.022});t(G,.316,.34,.008,.008,.006,.006,mul(c,.8),{x:-.012,z:.022})}},
 {n:'bucket',f:(G,t,c,b)=>{t(G,.19,.24,.2,.19,.142,.135,c);t(G,.234,.246,.142,.135,.141,.134,mul(c,.8));t(G,.244,.33,.14,.133,.12,.113,c)}},
 {n:'fur',f:(G,t,c,b)=>{t(G,.15,.262,.156,.15,.162,.156,mul(c,1.1));t(G,.26,.352,.15,.144,.118,.112,c);for(const s of[-1,1])t(G,.05,.17,.05,.018,.07,.024,mul(c,1.1),{z:s*.132})}}];
const shopIn=w=>{const p=w.p,r=W.room(p.x,p.y+.1,p.z);if(!r)return null;if(r.id==='~dahat.0b')return r.id;const I=W.INS;if(!I||!I.on)return null;for(const H of I.on.values()){const b=H.bb;if(p.x<b[0]||p.x>b[1]||p.z<b[2]||p.z>b[3])continue;for(const q of H.rooms){const n=q.B_&&q.B_.b&&q.B_.b.noun;if(n!=='hat shop'||Math.abs(q.y-p.y)>.6||q.id&&r.id&&q.id!==r.id)continue;return(H.folk||[]).some(f=>f.c&&f.c.u&&f.c.u.s===q.B_)?n+Math.round(b[0])+','+Math.round(b[2]):null}}return null};
const KEY='city-corner-hat',keep=h=>{try{h?localStorage.setItem(KEY,JSON.stringify([h.k,h.c,h.b])):localStorage.removeItem(KEY)}catch(e){}},kept=()=>{try{const a=JSON.parse(localStorage.getItem(KEY)||'null');return a&&KINDS[a[0]]&&a.every(Number.isFinite)?{k:a[0],c:a[1],b:a[2]}:null}catch(e){return null}};
const pick=w=>{const s=w.hats,a=s.left.pop();return{k:a,c:C[rnd()*C.length|0],b:B[rnd()*B.length|0]}},fill=()=>KINDS.map((_,i)=>i).sort(()=>rnd()-.5).slice(0,6);
// hands go up, and when they come down it's a different one
function change(w,to){w.hatOn={t:0,to};heard.push('hat')}
W.STEPS.push((w,dt)=>{if(w.hat===undefined)w.hat=kept();const h=w.hatOn;if(!h)return;const o=h.t;h.t+=dt;if(o<.42&&h.t>=.42){w.hat=h.to;keep(w.hat)}if(h.t>.95){w.hatOn=null;w.hatT=w.t}});
W.FOCUS.push((w,try_)=>{const p=w.p;if(w.hatOn||w.talk||w.play||p.ride||p.car)return;const X=p.x+Math.cos(p.f)*.5,Z=p.z+Math.sin(p.f)*.5;
 if(!p.sit)w.satT=undefined;if(p.sit){if(w.satT===undefined)w.satT=w.t;if(w.hat&&!p.sit.lie&&!p.sit.tr&&w.t-w.satT<7)try_('small',{label:'Take off the hat',go:w=>change(w,null)},p.x,p.y,p.z,1.5,-.5);return}
 if(p.sp>1.2)return;const s=w.shopT=w.shopT||[];if(!(w.t-s[1]<.4)){s[0]=shopIn(w);s[1]=w.t}if(!s[0])return;if(!w.hats||w.hats.id!==s[0])w.hats={id:s[0],left:fill(),n:0};const H=w.hats,end=!H.left.length;
 // unless you've turned to somebody
 const who=w.people.some(a=>{const x=a.x-p.x,z=a.z-p.z,d=Math.hypot(x,z);return d<2.6&&Math.abs(a.y-p.y)<1&&(x*Math.cos(p.f)+z*Math.sin(p.f))/(d||1)>.55});
 try_('small',{label:end&&w.hat?'Put it back':H.n&&w.hat?'Try another one':'Try on a hat',go:w=>{if(end&&w.hat){change(w,null);H.left=fill();H.n=0}else{if(end)H.left=fill();H.n++;change(w,pick(w))}w.hatT=w.t}},X,p.y,Z,1.4,who?1.1:-1.6)});

/* ---------- the look of it ---------- */
W.LIVE.push(K=>{const{node,part,tb}=K;let on=null,key='',me=null;const show=(B,h)=>{const k=h?h.k+','+h.c+','+h.b:'';if(k===key&&me===B)return;key=k;me=B;if(on){on.parent&&on.parent.remove(on);on.geometry.dispose();on=null}if(h){on=part(B.m,G=>KINDS[h.k].f(G,tb,h.c,h.b));B.K.add(on)}};
 const arm=W.ARM;W.ARM=(w,ar,el,B,t,...more)=>{const v=arm&&arm(w,ar,el,B,t,...more);show(B,w.hat);const h=w.hatOn;if(h){const u=Math.sin(clamp(h.t/.95,0,1)*Math.PI);for(const i of w.cup?[1]:[0,1]){ar[i]=ar[i]*(1-u)+2.35*u;el[i]=el[i]*(1-u)+1.35*u}}return v};
 // in the shop you look at yourself for a moment
 const eye=W.EYE;W.EYE=(cam,cs,me,w,dt)=>{if(eye)eye(cam,cs,me,w,dt);const s=w.t-(w.hatT??-9),p=w.p;if(s>=0&&s<2.6&&!(cs.man>0)&&!p.sit&&p.sp<.3&&!w.talk)cs.yaw+=wrap(p.f+Math.PI-.55-cs.yaw)*(1-Math.exp(-dt*3.4))};return null});
W.NOISE.push((w,dt,n,room,K)=>{while(heard.length){heard.pop();const g=K.amp(.5,K.out);K.puff(g,n+.3,.12,.14,1500,'bandpass',.7);K.puff(g,n+.5,.07,.1,700,'bandpass',.8)}});
root.HATS={KINDS,shopIn,change};
})(typeof window!=='undefined'?window:globalThis);
