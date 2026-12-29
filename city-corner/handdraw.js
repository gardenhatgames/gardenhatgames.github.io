// Drawing with a finger or the mouse, for the easel (easel.js) and the chalk (streetchalk.js).
// DRAW.on: what's being drawn on, or null: {pick(ray) -> [u, v] or null, down(u, v), move(u, v), up()}. While a finger is on it the page's own stick and looking around don't get that finger; anywhere else they do.
// Lines are kept, not pictures: {k: which tool or color, p: [x, y, x, y, ...]} in whole dots. pack and unpack make a short text of them.
(function(root){
'use strict';
const D=root.DRAW={on:null,cam:null,id:null,at:null};let T=null,ray=null,v2=null;
const pick=(x,y)=>{const o=D.on,c=D.cam;if(!o||!c||!T)return null;ray=ray||new T.Raycaster();v2=v2||new T.Vector2();v2.set(x/root.innerWidth*2-1,1-y/root.innerHeight*2);c.updateMatrixWorld();ray.setFromCamera(v2,c);return o.pick(ray.ray)};
D.use=t=>{T=t};D.pick=pick;
const stop=e=>{e.stopImmediatePropagation();if(e.cancelable)e.preventDefault()};
D.down=e=>{if(!D.on||D.id!==null)return;const t=e.target;if(t&&t.closest&&t.closest('button,a,input,#menu'))return;if(e.button)return;const q=pick(e.clientX,e.clientY);if(!q)return;D.id=e.pointerId;D.at=q;D.on.down(q[0],q[1]);stop(e)};
D.move=e=>{if(D.id===null){if(D.on&&e.pointerType==='mouse')D.at=pick(e.clientX,e.clientY);return}if(e.pointerId!==D.id)return;stop(e);if(!D.on)return;const L=e.getCoalescedEvents?e.getCoalescedEvents():null;for(const c of L&&L.length?L:[e]){const q=pick(c.clientX,c.clientY);if(q){D.at=q;D.on.move(q[0],q[1])}}};
D.up=e=>{if(D.id===null||e.pointerId!==D.id)return;D.id=null;stop(e);if(D.on)D.on.up()};
D.set=o=>{if(D.on&&D.id!==null)D.on.up();D.on=o;D.id=null;D.at=null};
if(root.document&&root.addEventListener){root.addEventListener('pointerdown',D.down,true);root.addEventListener('pointermove',D.move,true);root.addEventListener('pointerup',D.up,true);root.addEventListener('pointercancel',D.up,true)}
/* ---------- a drawing as text: per line its tool, where it starts, and then steps of up to 44 dots ---------- */
const A='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!#$%()*+,-./:;=?@[]^_`{|}~',Z=A.length,HALF=Z>>1,INV={};for(let i=0;i<Z;i++)INV[A[i]]=i;
const two=n=>A[n/Z|0]+A[n%Z];
D.pack=L=>L.map(s=>{const p=s.p;let o=A[s.k]+two(p[0])+two(p[1]),x=p[0],y=p[1];for(let i=2;i<p.length;i+=2){let dx=p[i]-x,dy=p[i+1]-y;const n=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/(HALF-1)));for(let j=1;j<=n;j++){const u=Math.round(p[i]-(p[i]-x)*(1-1/(n-j+1))),v=Math.round(p[i+1]-(p[i+1]-y)*(1-1/(n-j+1)));o+=A[u-x+HALF]+A[v-y+HALF];x=u;y=v}}return o}).join(' ');
D.unpack=t=>{const L=[];for(const s of String(t||'').split(' ')){if(s.length<5)continue;const g=i=>INV[s[i]];let x=g(1)*Z+g(2),y=g(3)*Z+g(4);const p=[x,y];for(let i=5;i+1<s.length;i+=2){x+=g(i)-HALF;y+=g(i+1)-HALF;p.push(x,y)}if(p.every(isFinite)&&isFinite(g(0)))L.push({k:g(0),p})}return L};
D.load=k=>{try{return JSON.parse(root.localStorage.getItem(k)||'null')}catch(e){return null}};
// true: kept; false: no room for it. With nowhere to keep anything it's there as long as the page is
D.save=(k,v)=>{let L=null;try{L=root.localStorage}catch(e){}if(!L)return true;try{root.localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
})(typeof window!=='undefined'?window:globalThis);
