// Weather: now and then it clouds over and rains for a few minutes, by the city's own clock. w.sky: {c: clouds 0..1, r: how hard it rains, wet: how wet the ground still is}
(function(root){
'use strict';
const W=root.WORLD,{F0}=W,hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)},rnd=Math.random;
W.LIVE=W.LIVE||[];W.NOISE=W.NOISE||[];W.STEPS=W.STEPS||[];W.FOCUS=W.FOCUS||[];
const h01=n=>{const s=Math.sin(n*127.1+11.7)*43758.5453;return s-Math.floor(s)};
/* ---------- when ----------
   The day is cut into thirds. In about one of three there's a shower: begins some time in it, lasts two to four and a half hours of the city's (a minute and a half to three of yours).
   Which ones is settled by the date, so it's the same whatever you do */
const SEED=Math.floor(Date.now()/864e5)*3,LEN=8;
function shower(k,seed=SEED){const q=k+seed*7.31;if(h01(q)>.34)return null;const a=k*LEN+h01(q+.37)*4;return{a,b:a+2+h01(q+.71)*2.5,k:.5+.5*h01(q+.93)}}
// how hard it rains at an hour counted from the first midnight
function falls(T,seed){let r=0;for(const k of[Math.floor(T/LEN)-1,Math.floor(T/LEN)]){const s=shower(k,seed);if(!s||T<s.a||T>s.b)continue;const u=T-s.a,v=s.b-T;r=Math.max(r,s.k*smooth(u/.45)*smooth(v/.7)*(.86+.14*Math.sin(T*5.1+k)))}return r}
const comes=(T,seed)=>{let c=0;for(const k of[Math.floor(T/LEN)-1,Math.floor(T/LEN),Math.floor(T/LEN)+1]){const s=shower(k,seed);if(s)c=Math.max(c,smooth((T-s.a+1.1)/1)*smooth((s.b+2.6-T)/1.5))}return c};
function step(w,dt){const s=w.sky||(w.sky={c:0,r:0,wet:0,t:0});s.t+=dt;const T=s.T=s.T===undefined?(w.day|0)*24+w.hour:s.T+dt/42;let c,r;if(s.hold){c=s.hold[0];r=s.hold[1]}else{c=comes(T,s.seed);r=falls(T,s.seed)}
 // it goes by its own time from when you came: stopping or moving the day in the Menu changes nothing about the weather
 s.c+=clamp(c-s.c,-dt*.09,dt*.09);s.r+=clamp((s.c>.7?r:0)-s.r,-dt*.16,dt*.16);s.wet=clamp(s.wet+(s.r>.03?dt*(.012+s.r*.05):-dt*(.008+.012*(1-s.c))),0,1);W.raining=s.r}
W.rained=falls;W.STEPS.push(step);
// for whoever wants to know what it's like out: 'clear', 'cloudy' or 'rain'
W.weather=w=>{const s=w.sky;return!s?'clear':s.r>.05?'rain':s.c>.35?'cloudy':'clear'};

/* ---------- the light ---------- */
let SK=null;const G={};
W.CLOUDS=o=>{SK=o;const w=root.GAME&&root.GAME.w||W.now_,s=w&&w.sky;const{THREE,U,sun,hemi,skyU,fog,night,cx,cy,cz}=o;if(!s||s.c<.002&&s.wet<.002){U.uWet.value=U.uDry.value=0;return}
 const c=s.c;if(!G.a){G.a=new THREE.Color();G.b=new THREE.Color();G.w=new THREE.Color(1,1,1)}const lum=q=>q.r*.3+q.g*.55+q.b*.15,A=skyU.a.value,B=skyU.b.value,L=lerp(lum(B),lum(A),.35);
 G.a.setRGB(.86,.93,1.02).multiplyScalar(L*lerp(.74,.55,s.r));G.b.setRGB(.95,.98,1.02).multiplyScalar(L*lerp(.86,.72,s.r));A.lerp(G.a,c*.94);B.lerp(G.b,c*.9);skyU.g.value.multiplyScalar(1-c);skyU.n.value*=1-c;fog.color.copy(B);
 // the sun fades, and while there's hardly any the light turns to come from straight above: whatever keeps the rain off keeps that off too
 const I=sun.intensity;if(c<.5)sun.intensity=I*lerp(1,.03,c*2);else{sun.intensity=lerp(.03,Math.max(.34,I*.36),(c-.5)*2);sun.position.set(cx,cy+60,cz+.6);sun.color.lerp(G.w,.8);sun.target.updateMatrixWorld()}
 hemi.intensity*=1-.1*c-.1*s.r;hemi.color.lerp(G.w,.3*c);hemi.groundColor.copy(B).multiplyScalar(.7);U.uRoom.value.multiplyScalar(1-.3*c);U.uIn.value+=.14*c;U.uNight.value=Math.max(U.uNight.value,.42*c*(.5+.5*s.r));o.waterMat.color.lerp(B,.45*c);
 U.uWet.value=s.wet;U.uDry.value=clamp((c-.6)*4,0,1)};

/* ---------- the drops ---------- one mesh for what falls, one for what splashes. They ask the light from above how far down they may go */
W.LIVE.push(K=>{const{THREE,scene}=K,N=1000,M=260,quad=(n,k)=>{const g=new THREE.BufferGeometry(),P=new Float32Array(n*12),A=new Float32Array(n*16),I=new Uint16Array(n*6);for(let i=0;i<n;i++){const a=[h01(i+k),h01(i*1.7+k+.3),h01(i*2.3+k+.6),h01(i*3.1+k+.9)];for(let j=0;j<4;j++){const v=i*4+j;P[v*3]=j%2?1:-1;P[v*3+1]=j>1?1:0;A.set(a,v*4)}I.set([0,1,3,0,3,2].map(q=>q+i*4),i*6)}g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('a',new THREE.BufferAttribute(A,4));g.setIndex(new THREE.BufferAttribute(I,1));return g};
 const blank=new THREE.DataTexture(new Uint8Array([255,255,255,255]),1,1);blank.needsUpdate=true;const u={t:{value:0},o:{value:new THREE.Vector3()},e:{value:new THREE.Vector3()},c:{value:new THREE.Color()},k:{value:0},map:{value:blank},sm:{value:new THREE.Matrix4()},sy:{value:0},on:{value:0},bx:{value:new THREE.Vector4(0,0,0,0)},by:{value:-99},wy:{value:-99},px:{value:.0012}};
 const head='#include <packing>\nattribute vec4 a;uniform float t,sy,on,by,wy,px,k;uniform vec3 o,e;uniform vec4 bx;uniform sampler2D map;uniform mat4 sm;varying vec2 q;varying float f;float roof(vec2 p){vec4 s=sm*vec4(p.x,o.y,p.y,1.);s.xyz/=s.w;if(on<.5||s.x<.01||s.x>.99||s.y<.01||s.y>.99)return -99.;float d=unpackRGBAToDepth(texture2D(map,s.xy));return d>.999?-99.:sy-1.-d*129.;}bool in_(vec2 p){return p.x>bx.x&&p.x<bx.y&&p.y>bx.z&&p.y<bx.w||p.x>96.&&p.x<108.&&p.y>-18.2&&p.y<-8.5;}\n';
 const mk=(g,vs,fs)=>{const m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:u,vertexShader:head+vs,fragmentShader:fs,transparent:true,depthWrite:false,fog:false}));m.frustumCulled=false;m.visible=false;m.renderOrder=6;scene.add(m);return m};
 const fall=mk(quad(N,3),`void main(){float S=24.,H=12.,v=8.5+a.w*2.5;vec2 p=mod(a.xy*S-o.xz,S)-S*.5+o.xz;float y=o.y+7.-mod(a.z*H+t*v,H),l=.34+.2*a.w;q=position.xy;vec3 b=vec3(p.x,y,p.y);b.xz+=vec2(.05,.03)*(y-o.y);float d=distance(b,e);vec3 r=normalize(cross(b-e,vec3(0.,1.,0.)));vec3 w=b+r*position.x*max(.005,d*px)+vec3(.05,1.,.03)*l*position.y;f=clamp((d-.6)*1.4,0.,1.)*clamp((14.-d)*.25,0.,1.);if(y<roof(b.xz)+.02||in_(b.xz)||f<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
  'uniform vec3 c;uniform float k;varying vec2 q;varying float f;void main(){float s=1.-abs(q.y*2.-1.);gl_FragColor=vec4(c,(.3+.26*k)*f*s);\n#include <colorspace_fragment>\n}');
 const hit=mk(quad(M,9),`float hh(float n){return fract(sin(n*127.1)*43758.5453);}void main(){float S=17.,P=.34+.3*a.w,n=t/P+a.z,i=floor(n),z=fract(n);vec2 r=vec2(hh(a.x*91.+i),hh(a.y*57.+i*1.31)),p=mod(r*S-o.xz,S)-S*.5+o.xz;float y=roof(p);if(y<wy&&y>-90.)y=wy;q=vec2(position.x,position.y);vec3 b=vec3(p.x,y+.012,p.y);float d=distance(b,e);if(y<-90.||in_(p)||y>e.y-.1||d>13.||d<.7){gl_Position=vec4(2.,2.,2.,1.);return;}f=(1.-z)*clamp((13.-d)*.3,0.,1.);vec3 s=normalize(cross(b-e,vec3(0.,1.,0.)));float g=.35+.65*z;b+=s*position.x*.05*g+vec3(0.,1.,0.)*position.y*.07*g*(1.-z*.4);gl_Position=projectionMatrix*viewMatrix*vec4(b,1.);}`,
  'uniform vec3 c;uniform float k;varying vec2 q;varying float f;void main(){float v=abs(abs(q.x)-q.y*.8);float s=smoothstep(.3,.05,v);if(s<.02)discard;gl_FragColor=vec4(c*1.1,(.28+.3*k)*f*s);\n#include <colorspace_fragment>\n}');
 const dir=new THREE.Vector3();return(w,t,dt)=>{W.now_=w;const s=w.sky,on=!!s&&s.r>.02&&!K.sealed();fall.visible=hit.visible=on;if(!on||!SK)return;const p=w.p,cam=K.cam,sh=SK.sun.shadow;u.t.value=(u.t.value+dt)%1000;cam.getWorldDirection(dir);dir.y=0;dir.normalize();u.o.value.set(cam.position.x+dir.x*8,Math.max(cam.position.y,p.y+1.6),cam.position.z+dir.z*8);u.e.value.copy(cam.position);u.k.value=s.r;u.c.value.copy(SK.skyU.b.value).lerp(G.w,.35);u.px.value=.0011*(cam.fov/56);
  const zen=s.c>.52&&sh.map;u.on.value=zen?1:0;u.map.value=zen?sh.map.texture:blank;u.sm.value.copy(sh.matrix);u.sy.value=SK.sun.position.y;const wl=W.wet(p.x,p.z)??nearWater(p);u.wy.value=wl===null?-99:wl;
  const r=W.room(p.x,p.y,p.z);if(r){const B=home(p);u.bx.value.set((B?B[0]:r.x0)-.3,(B?B[1]:r.x1)+.3,(B?B[2]:r.z0)-.3,(B?B[3]:r.z1)+.3)}else if(W.RIDE&&W.RIDE.car){const c=W.RIDE.car,a=6.4*Math.abs(c.hx)+1.3*Math.abs(c.hz),b=6.4*Math.abs(c.hz)+1.3*Math.abs(c.hx);u.bx.value.set(c.x-a,c.x+a,c.z-b,c.z+b)}/* dry in the train */else u.bx.value.set(0,0,0,0);
  const q=Math.min(1,.45+.55*Math.min(1,K.detail()));fall.geometry.setDrawRange(0,Math.round(N*q*(.25+.75*s.r))*6);hit.geometry.setDrawRange(0,Math.round(M*q*(.3+.7*s.r))*6)}});
let nw=[0,0,null];const nearWater=p=>{if(hyp(p.x-nw[0],p.z-nw[1])<2)return nw[2];let v=null;for(let r=3;r<9&&v===null;r+=3)for(let a=0;a<8&&v===null;a++)v=W.wet(p.x+Math.cos(a*.785)*r,p.z+Math.sin(a*.785)*r);nw=[p.x,p.z,v];return v};
const home=p=>{const I=W.INS;if(!I)return null;for(const B of I.on.values()){const b=B.bb;if(p.x>b[0]&&p.x<b[1]&&p.z>b[2]&&p.z<b[3])return b}return null};
root.RAIN={step,falls,comes,shower,SEED};
})(typeof window!=='undefined'?window:globalThis);
