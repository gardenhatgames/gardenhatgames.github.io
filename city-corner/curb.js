// More of what the small things of the street share (icecream.js, washers.js, balloon.js, phone.js): the front doors along a street, and a van driving up to a curb and away from it.
(function(root){
'use strict';
const W=root.WORLD,T=root.TOUCH;if(!W||!T)return;const C=W.CITY,{hyp,clamp}=C;
// a frame at the curb: r toward the middle of the street, u along it
T.frame=(x,z,f)=>{const c=Math.cos(f),s=Math.sin(f);return(r,u)=>[x+c*r-s*u,z+s*r+c*u]};
// the front doors on this side of the street, in that frame, the nearest first: whoever lives here comes out of one of them
T.doors=(id,x,z,f,k0)=>{const c=Math.cos(f),s=Math.sin(f),L=[];for(const b of C.BLOCKS){if(!b.lots.some(l=>l.id===id))continue;for(const l of b.lots)for(const d of C.lotPlan(l).doors||[]){if(d.to==='back')continue;const k=d.side||0,a=l.c[k],e=l.c[(k+1)%l.c.length],m=hyp(e[0]-a[0],e[1]-a[1]),t=(d.a+d.w/2)/m,X=a[0]+(e[0]-a[0])*t-x,Z=a[1]+(e[1]-a[1])*t-z,n=(-(e[1]-a[1])*c+(e[0]-a[0])*s)/m,u=-X*s+Z*c,r=X*c+Z*s;if(n>.93&&Math.abs(u)<34&&Math.abs(r-k0)<1.5)L.push({u,r})}}return L.sort((a,b)=>Math.abs(a.u)-Math.abs(b.u))};
/* ---------- driving in and off ---------- along the street for as far as a van fits. null: it doesn't get out of sight that way */
const hit=(x,z)=>{if(C.isle(x,z))return true;for(const o of C.near(x,z)){if(o.y1-o.y0<.3||o.deck||o.van)continue;const dx=x-o.x,dz=z-o.z;if(o.r!==undefined?hyp(dx,dz)<o.r+.12:Math.abs(dx*o.c+dz*o.s)<o.hx+.12&&Math.abs(dz*o.c-dx*o.s)<o.hz+.12)return true}return false},wide=(x,z,f)=>{const c=Math.cos(f),s=Math.sin(f);for(const v of[-1.15,0,1.15])if(hit(x-s*v,z+c*v))return false;return true};
T.lane=(x,z,f)=>{const P=[[x,z,f]];let L=0;while(L<92){let b=null,bs=-1e9;for(let a=-.3;a<=.301;a+=.05){const g=f+a;let n=0;for(let r=.8;r<=8;r+=.8){if(!wide(x+Math.cos(g)*r,z+Math.sin(g)*r,g))break;n++}if(n>3&&n-Math.abs(a)*4>bs){bs=n-Math.abs(a)*4;b=a}}if(b===null)break;f+=b*.5;x+=Math.cos(f)*.8;z+=Math.sin(f)*.8;L+=.8;P.push([x,z,f])}return L>45?P:null};
T.backlane=(x,z,f)=>{const b=T.lane(x,z,f+Math.PI);return b&&b.reverse().map(q=>[q[0],q[1],q[2]+Math.PI])};
// one moment of it. D: {P: the lane, s, v, off}, at: {x,z,f}, moved along. It waits for whoever is in front of it. true when it's there
T.drive=(w,D,at,dt)=>{const P=D.P,p=w.p,c=Math.cos(at.f),s=Math.sin(at.f);let v=D.off?6:Math.min(4.8,.5+(P.length*.8-D.s)*.45);const ahead=(x,z)=>{const dx=x-at.x,dz=z-at.z,f=dx*c+dz*s,l=Math.abs(dz*c-dx*s);return f>0&&f<4+D.v*.9&&l<1.7};const you=ahead(p.x,p.z),some=!you&&(w.passers||[]).some(q=>ahead(q.x,q.z));D.held=some?(D.held||0)+dt:Math.max(0,(D.held||0)-dt*.5);if(you)v=0;else if(some)v=D.held<3?0:.7;/* they've seen it by then, and step round */D.v+=clamp(v-D.v,-dt*5,dt*1.4);D.s+=D.v*dt;const i=Math.min(P.length-2,Math.floor(D.s/.8)),t=clamp(D.s/.8-i,0,1),a=P[i],b=P[i+1];at.x=a[0]+(b[0]-a[0])*t;at.z=a[1]+(b[1]-a[1])*t;at.f=a[2]+T.wrap(b[2]-a[2])*t;if((D.n=(D.n||0)-dt)<0){D.n=.16;T.hear('putt',at.x,at.z,.45+D.v*.05)}return D.s>=(P.length-1)*.8-.05};
T.KIND.putt=(K,g,n)=>{K.puff(g,n,.3,.5,105,'lowpass',.8);K.puff(g,n+.07,.2,.14,460,'bandpass',1.2)};
// is it dry enough to stand about
T.dry=w=>!(w.sky&&w.sky.r>.12);
// something to look at that's only there at times. at(w): where it is now, [x,y,z], or null
let tk=0;const SEE=[];T.sight=(o,at)=>{SEE.push([Object.assign({x:0,y:0,z:0,r:1.4},o),at])};W.STEPS.push(w=>{if(tk++%20)return;for(const[o,at]of SEE){const q=at(w),i=W.LOOKS.indexOf(o);if(q){o.x=q[0];o.y=q[1];o.z=q[2];if(i<0)W.LOOKS.push(o)}else if(i>=0)W.LOOKS.splice(i,1)}});
T.wday=w=>((W.WDAY0||0)+(w.day|0))%7;
})(typeof window!=='undefined'?window:globalThis);
