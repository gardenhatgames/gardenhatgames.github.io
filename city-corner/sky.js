// The night sky: stars, and a moon that rises, crosses and sets, and is a little different every night. view.js calls it: NIGHTSKY(o) -> {dir, up}. Nothing here is drawn by day but a pale moon.
(function(root){'use strict';const W=root.WORLD;if(!W)return;
const TAU=Math.PI*2,clamp=(v,a,b)=>v<a?a:v>b?b:v,sm=(a,b,v)=>{v=clamp((v-a)/(b-a),0,1);return v*v*(3-2*v)};
// how old the moon is, 0 to 1: 0 new, .5 full. A night in the city is a night for the moon, and so is a day out here; full on the night of 30 December 2026
const FULL=20817,MONTH=29.5,real=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);let base=null;
const age=day=>{if(base===null)base=real();const a=(.5+(base-FULL+(day||0))/MONTH)%1;return a<0?a+1:a};
// where it stands: the sun's own road across the sky, so much later in the day as it is old. o gets the direction, t the way it's going
function road(h,o,t){const k=clamp((h-5.6)/14.6,-.25,1.25),az=k*Math.PI,al=Math.sin(k*Math.PI)*.72,ca=Math.cos(al);o.set(Math.cos(az)*ca,Math.sin(al),Math.sin(az)*ca*.72);if(t){const e=.01,z=(k+e)*Math.PI,l=Math.sin(z)*.72,c=Math.cos(l);t.set(Math.cos(z)*c-o.x,Math.sin(l)-o.y,Math.sin(z)*c*.72-o.z).normalize()}return o.normalize()}
const own=(H,day)=>{const a=age(day+(H>=24?-1:0)+(H-17)/24);let h=(H-a*24)%24;if(h<0)h+=24;return[h<1.2?h+24:h,a]};
root.NIGHTSKY=({THREE,scene,sky,skyU})=>{
 const m=new THREE.Vector3(),mt=new THREE.Vector3(),q=new THREE.Vector3(),old=new THREE.Vector3(.35,.8,.5).normalize();
 const u=Object.assign(skyU,{m:{value:m},mt:{value:mt},ph:{value:new THREE.Vector2(0,-1)},ma:{value:0},dk:{value:0},cl:{value:0},ct:{value:0},k:{value:new THREE.Vector3(0,1,0)}});
 sky.material=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:u,vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 d;uniform vec3 a,b,s,g,m,mt,k;uniform vec2 ph;uniform float n,ma,dk,cl,ct;
float h2(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*4375.85);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1.,0.)),f.x),mix(h2(i+vec2(0.,1.)),h2(i+vec2(1.,1.)),f.x),f.y);}
void main(){vec3 v=normalize(d);float t=pow(clamp(v.y*1.25+.06,0.,1.),.62);vec3 c=mix(b,a,t);float q=max(0.,dot(v,s));c+=g*(pow(q,6.)*.22+pow(q,220.)*.9);
 if(cl>.01&&v.y>.3){vec2 p=v.xz/(v.y+.16)*2.1+vec2(ct,ct*.35);float f=ns(p)*.5+ns(p*2.3+3.)*.26+ns(p*5.1+9.)*.15+ns(p*11.+4.)*.09;float o=smoothstep(.53,.62,f)*smoothstep(.34,.66,v.y)*cl;vec3 w=mix(mix(b,vec3(1.),.72),mix(a,b,.6),smoothstep(.6,.8,f)*.6);c=mix(c,w,o*.85);}
 if(n*dk>.01){float w=dot(v,k),e=exp(-w*w*26.);if(e>.004){vec3 r=normalize(cross(k,vec3(.3,.2,.93)));vec2 p=vec2(dot(v,cross(k,r))*5.+w*6.,dot(v,r)*5.-w*7.)+20.;float f=ns(p)*.6+ns(p*2.3+7.)*.4;c+=vec3(.066,.072,.1)*(e-.004)*(.35+f)*smoothstep(.02,.3,v.y)*n*dk;}}
 if(ma>.004){float z=dot(v,m);if(z>.9){float R=.042;vec2 p=vec2(dot(v,mt),dot(v,cross(mt,m)))/R;float r=length(p),aa=fwidth(r)*1.2;float lit=ph.y*-.5+.5;vec3 mc=mix(vec3(1.,.72,.46),vec3(1.,.97,.89),smoothstep(.04,.42,m.y));
  c+=mc*(pow(z,900.)*.16+pow(z,60.)*.045)*lit*lit*ma*n;
  float o=1.-smoothstep(1.-aa,1.+aa,r);if(o>0.){float y=sqrt(max(0.,1.-min(r*r,1.)));float l=smoothstep(-.05,.09,p.x*ph.x-y*ph.y);
   float sp=smoothstep(.3,.22,length(p-vec2(-.28,.3)))*.6+smoothstep(.24,.17,length(p-vec2(.2,.42)))*.6+smoothstep(.36,.27,length(p-vec2(-.4,-.18)))*.5+smoothstep(.17,.11,length(p-vec2(.42,-.05)))*.5+smoothstep(.12,.07,length(p-vec2(.12,-.55)))*.4;
   vec3 f=mc*(.93-.13*min(sp,1.));c=mix(c,mix(c+mc*.035*n,mix(c+f*.4,f,n),l),o*ma);}}}
 gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`});
 // the stars: always the same ones, in their places. A few are bright enough for the city; the rest wait for the dark out in the country
 let S=20261229;const R=()=>{S^=S<<13;S^=S>>>17;S^=S<<5;return(S>>>0)/4294967296},N=7000,P=new Float32Array(N*3),A=new Float32Array(N*3),pole=new THREE.Vector3(.62,.34,-.7).normalize(),e1=new THREE.Vector3().crossVectors(pole,new THREE.Vector3(0,1,0)).normalize(),e2=new THREE.Vector3().crossVectors(pole,e1),v=new THREE.Vector3();
 for(let i=0;i<N;i++){const r=i/N;if(r>.2&&R()<.5){const f=R()*TAU,w=(R()+R()+R()-1.5)*.24;v.copy(e1).multiplyScalar(Math.cos(f)).addScaledVector(e2,Math.sin(f)).addScaledVector(pole,w).normalize()}else{const y=R()*2-1,f=R()*TAU,c=Math.sqrt(1-y*y);v.set(Math.cos(f)*c,y,Math.sin(f)*c)}P.set([v.x*240,v.y*240,v.z*240],i*3);A.set([r<.004?5.6:r<.02?4.2:r<.1?3.1:r<.35?2.4:2,r,R()],i*3)}
 const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('a',new THREE.BufferAttribute(A,3));
 const su={n:u.n,dk:u.dk,m:u.m,ma:u.ma,px:{value:1}};const stars=new THREE.Points(G,new THREE.ShaderMaterial({transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending,uniforms:su,
  vertexShader:'attribute vec3 a;uniform float n,dk,ma,px;uniform vec3 m;varying float f;varying vec3 c;void main(){vec4 w=modelMatrix*vec4(position,1.);vec3 v=normalize(w.xyz-cameraPosition);float lim=mix(.13,1.1,dk);f=n*n*clamp((lim-a.y)*9.,0.,1.)*smoothstep(.02,.26,v.y)*mix(1.,.5,smoothstep(.0,.6,a.y));float z=dot(v,m);f*=1.-ma*smoothstep(.9988,.99905,z);c=mix(vec3(.78,.87,1.),vec3(1.,.88,.72),smoothstep(.55,1.,a.z));gl_PointSize=max(1.,a.x*px);gl_Position=f<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*w;}',
  fragmentShader:'varying float f;varying vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;float o=1.-smoothstep(.3,1.,r);gl_FragColor=vec4(c*f*o,1.);\n#include <colorspace_fragment>\n}'}));
 stars.frustumCulled=false;stars.renderOrder=0;stars.visible=false;scene.add(stars);const siz=new THREE.Vector2();stars.onBeforeRender=r=>{if(r.getDrawingBufferSize){r.getDrawingBufferSize(siz);su.px.value=clamp(Math.min(siz.x,siz.y)/520,1,2.6)}};
 const turn=new THREE.Vector3(0,.56,-.83).normalize(),Q=new THREE.Quaternion();
 return{
  // where the light on the ground comes from at night: the moon while it's well up, and otherwise from where it always came
  dir(sd,H,day){road(own(H,day)[0],q);const k=sm(.3,.55,q.y);return sd.copy(old).lerp(q,k).normalize()},
  up(H,p,day,cam){const[h,a]=own(H,day);road(h,m,mt);mt.addScaledVector(m,-mt.dot(m)).normalize();const e=a*TAU;u.ph.value.set(Math.sin(e),Math.cos(e));
   const w=W.now_,c=w&&w.sky?w.sky.c:0,n=u.n.value;u.cl.value=(1-n)*(1-c);u.ct.value=w?w.t*.008%512:0;u.ma.value=sm(-.06,.02,m.y)*(1-c)*(.3+.7*n)*sm(.03,.09,Math.min(a,1-a));
   const L=root.LAND,D=L&&L.cityD?L.cityD(p.x,p.z):-99;u.dk.value=sm(-40,110,D)*(1-.35*u.ma.value*(.5-.5*Math.cos(e)));
   Q.setFromAxisAngle(turn,-H/24*TAU);u.k.value.copy(pole).applyQuaternion(Q);stars.quaternion.copy(Q);stars.position.copy(cam.position);stars.scale.setScalar(sky.scale.x);stars.visible=n>.01}}};
root.NIGHTSKY.age=age;
})(typeof window!=='undefined'?window:globalThis);
