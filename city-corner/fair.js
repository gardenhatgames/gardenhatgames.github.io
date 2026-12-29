// The places in the three towns that are open to the air or stand under a cloth, from inside: Stair's wool hall (arches below, one long room above) and wash house,
// the crossroads' market roof, the carousel under its cloth, and the fairground's ring, stand and booths.
// towns.js draws their outsides, says where they stand (P.at, P.ring, P.stand, P.booths of the lot) and asks W.CLOTH for the carousel's canvas. Everything you walk on, sit on, read or stand among is here.
// In a lot u runs along the street, v away from it, as in towns.js.
(function(root){
'use strict';
const W=root.WORLD,C=W&&W.CITY;if(!C)return;
const{ob,rod,land}=C,hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,RAD=Math.PI/180,cos=a=>Math.cos(a*RAD),sin=a=>Math.sin(a*RAD),mod=a=>(a%360+360)%360,NC={nocam:1};
W.LOOKS=W.LOOKS||[];W.SEATS=W.SEATS||[];W.STEPS=W.STEPS||[];W.LIVE=W.LIVE||[];W.NOISE=W.NOISE||[];
/* ---------- a place: its frame, what's solid in it, its rooms ---------- */
const ALL={};
function site(id){let b,l;for(const q of C.BLOCKS){l=q.lots.find(l=>l.id===id);if(l){b=q;break}}if(!l)return null;const P=C.lotPlan(l),w=l.W||l,[a,e]=w.c,L=hyp(e[0]-a[0],e[1]-a[1]),ux=(e[0]-a[0])/L,uz=(e[1]-a[1])/L,at=(u,v)=>[a[0]+ux*u+uz*v,a[1]+uz*u-ux*v];
 const s={id,l,b,P,ux,uz,at,S:[],R:[],cells:new Map(),bb:[1e9,-1e9,1e9,-1e9],make:[],to:(x,z)=>{const dx=x-a[0],dz=z-a[1];return[dx*ux+dz*uz,dx*uz-dz*ux]},ang:(du,dv)=>Math.atan2(uz*du-ux*dv,ux*du+uz*dv)/RAD,gnd:(u,v)=>{const p=at(u,v);return land(p[0],p[1])+W.F0}};
 // solid: a box from u0 to u1, v0 to v1
 s.sol=(u0,u1,v0,v1,y0,y1,o)=>{const p=at((u0+u1)/2,(v0+v1)/2);return s.add(ob(p[0],p[1],(u1-u0)/2,(v1-v0)/2,ux,uz,y0,y1,o))};
 s.add=o=>{const r=o.r!==undefined?o.r:hyp(o.hx,o.hz),q=s.bb;q[0]=Math.min(q[0],o.x-r-.8);q[1]=Math.max(q[1],o.x+r+.8);q[2]=Math.min(q[2],o.z-r-.8);q[3]=Math.max(q[3],o.z+r+.8);s.S.push(o);return o};
 s.look=(u,v,y,t,r=1.2)=>{const p=at(u,v);W.LOOKS.push({x:p[0],z:p[1],y,t,r})};
 s.seat=(n,u,v,y,h,du,dv)=>{const p=at(u,v);W.SEATS.push({id:id+n,x:p[0],z:p[1],y,h,f:s.ang(du,dv)*RAD})};
 const m=at(...(P.at&&P.at.length>4?[(P.at[0]+P.at[1])/2,(P.at[2]+P.at[3])/2]:P.at?P.at:P.ring?P.ring:[8,8]));s.X=m[0];s.Z=m[1];s.B={ux,uz,at};s.rel=(u,v)=>{const p=at(u,v);return[p[0]-s.X,p[1]-s.Z]};
 return ALL[id]=s}
const near=(s,x,z)=>{const i=Math.floor(x/3),j=Math.floor(z/3),k=i*8192+j;let L=s.cells.get(k);if(!L){L=[];const cx=i*3+1.5,cz=j*3+1.5,R=3.1;for(const o of s.S){const dx=cx-o.x,dz=cz-o.z;if(o.r!==undefined?hyp(dx,dz)<R+o.r:Math.abs(dx*o.c+dz*o.s)<o.hx+R&&Math.abs(dz*o.c-dx*o.s)<o.hz+R)L.push(o)}s.cells.set(k,L)}return L};
// under a low roof with no walls the eye stays under it too, for as long as you do: over u0..u1, v0..v1, below h
const under_=(s,u0,u1,v0,v1,y,h,m,mf=m)=>{s.eye=[];const n=s.S.length;for(const b of[[u0-m-9,u0-m,v0-9,v1+9],[u1+m,u1+m+9,v0-9,v1+9],[u0-m,u1+m,v0-mf-9,v0-mf],[u0-m,u1+m,v1+m,v1+m+9]])s.eye.push(s.sol(...b,y-1,y+9));s.eye.push(s.sol(u0-m,u1+m,v0-mf,v1+m,y+h,y+9));s.S.length=n;s.bb0&&(s.bb=s.bb0);s.in_=false;s.eyeOn=()=>s.in_;W.STEPS.push(w=>{const p=w.p;if(Math.abs(p.x-s.X)>20||Math.abs(p.z-s.Z)>20){s.in_=false;return}const[u,v]=s.to(p.x,p.z);s.in_=u>u0-m+.35&&u<u1+m-.35&&v>v0-m+.35&&v<v1+m-.35&&p.y<y+1.5})};
// one stretch of ground for all of them: whoever is nowhere near is done after one look at x
let XL=1e9,XH=-1e9;const SITES=[],land_=s=>{SITES.push(s);XL=Math.min(XL,s.bb[0]);XH=Math.max(XH,s.bb[1])},siteAt=(x,z)=>{if(x<XL||x>XH)return null;for(const s of SITES){const b=s.bb;if(x>b[0]&&x<b[1]&&z>b[2]&&z<b[3])return s}return null};
W.LANDS.push({id:'fair',has:(x,z)=>siteAt(x,z)!==null,h:(x,z,y)=>{const s=siteAt(x,z);return s&&s.h?s.h(x,z,y):null},near:(x,z,eye)=>{const s=siteAt(x,z);if(!s)return[];const L=s.on&&s.dyn?s.dyn(near(s,x,z)):near(s,x,z);return eye&&s.eye&&!s.on&&s.eyeOn()?L.concat(s.eye):L}});
const lampAt_=(p,y,pw,r,c=0xffd9a0)=>({x:p[0],z:p[1],y,p:pw,r,c});
const room=(s,id,name,o)=>{const r=Object.assign({id:'fair/'+id,name,style:{},lamps:[],wins:[],W:[],s},o);s.R.push(r);return r};
const inRoom=(x,y,z)=>{const s=siteAt(x,z);if(s)for(const r of s.R)if(r.inn(x,y,z))return r;return null};
{const r0=W.room;W.room=(x,y,z)=>inRoom(x,y,z)||r0(x,y,z)}

/* ---------- drawing ---------- */
const WD=0x8a6240,DW=0x5a4030,OAK=0x8a5f3f,PINE=0xb8926a,IR=0x33383a,IRL=0x666c6e,BR=0xc8a64f,PA=0xf1e8d2,CR=0xb0483a,WO=0xece3cf,WO2=0xd8cbb0,GW=0x9a9488,BW=0x6a5a4e,STN=0xa8a094,RD=0xb0483a,GN=0x6f8a72,BL=0x5f7f9a,YE=0xe0b04a;
let I=null,mix=null;const fairOn=w=>W.MK&&W.MK.fair(w)?1:0;
// what is drawn out of doors: sun and shade from outside, its own lamps only at night
const outside=pen=>{const G=pen.G;for(let i=0;i<G.c.length;i++)G.c[i]/=.34;for(let i=0;i<G.i.length;i++)G.i[i]=0;return G};
const tool=(pen,F,y,s=7)=>I.Tool(pen,F,0,0,y,{s,o:{},w:1,d:1,h:1});
const T0=(pen,y,s)=>{const T=tool(pen,{u:0,v:0,du:1,dv:0,nu:0,nv:-1},y,s);T.b=(u0,u1,v0,v1,y0,y1,c,o)=>T.box(u0,u1,y0,y1,-v1,-v0,c,o);T.r=(u,v,y0,y1,r,c,o)=>T.cyl(u,-v,y0,y1,r,c,o);T.l=(a,b,r,c,o)=>T.bar([a[0],a[2],-a[1]],[b[0],b[2],-b[1]],r,c,o);return T};
// an upright wall from a0 to a1 along its frame, with holes [a0,a1,y0,y1] left in it
const wallH=(pen,F,a0,a1,y0,y1,holes,col,cell=1.1,step=.9)=>{const ed=(a,b,st,ex)=>{const n=Math.max(1,Math.round((b-a)/st)),o=[a];for(let i=1;i<n;i++)o.push(a+(b-a)*i/n);o.push(b,...ex.filter(e=>e>a&&e<b));return o.sort((p,q)=>p-q)},A=ed(a0,a1,cell,holes.flatMap(h=>[h[0],h[1]])),V=ed(y0,y1,step,holes.flatMap(h=>[h[2],h[3]])),pt=(a,y)=>[F.u+F.du*a,F.v+F.dv*a,y],k=a=>.85+.15*clamp(Math.min(a-a0,a1-a)/.5,0,1);
 for(let i=0;i+1<A.length;i++)for(let j=0;j+1<V.length;j++){const a=(A[i]+A[i+1])/2,y=(V[j]+V[j+1])/2;if(A[i+1]-A[i]<.003||V[j+1]-V[j]<.003||holes.some(h=>a>h[0]&&a<h[1]&&y>h[2]&&y<h[3]))continue;pen.flat([pt(A[i],V[j]),pt(A[i+1],V[j]),pt(A[i+1],V[j+1]),pt(A[i],V[j+1])],[F.nu,F.nv,0],col(a,y),[k(A[i]),k(A[i+1]),k(A[i+1]),k(A[i])])}};
// something flat on the ground or overhead, in pieces small enough for the light to change over it; hole: [u0,u1,v0,v1]
const sheet=(pen,u0,u1,v0,v1,y,ny,su,sv,col,hole,k)=>{const ed=(a,b,st,ex)=>{const n=Math.max(1,Math.round((b-a)/st)),o=[a];for(let i=1;i<n;i++)o.push(a+(b-a)*i/n);o.push(b,...ex.filter(e=>e>a&&e<b));return o.sort((p,q)=>p-q)},A=ed(u0,u1,su,hole?[hole[0],hole[1]]:[]),V=ed(v0,v1,sv,hole?[hole[2],hole[3]]:[]);for(let i=0;i+1<A.length;i++)for(let j=0;j+1<V.length;j++){const a=A[i],b=A[i+1],c=V[j],d=V[j+1];if(b-a<.003||d-c<.003||hole&&(a+b)/2>hole[0]&&(a+b)/2<hole[1]&&(c+d)/2>hole[2]&&(c+d)/2<hole[3])continue;pen.flat([[a,c,y],[b,c,y],[b,d,y],[a,d,y]],[0,0,ny],col(i,j),k)}};
// a hipped roof from underneath, over u0..u1, v0..v1, with walls up to y and r high: boards from p0 inside the wall's line (less than nothing: the overhang) to the ridge, n rows, rafters at the places given
const under=(pen,Z,u0,u1,v0,v1,y,r,p0,n,raf,co,dk)=>{const hd=Math.min(v1-v0,u1-u0)/2,wide=v1-v0<u1-u0,rk=r/hd,vm=(v0+v1)/2,nn=1/hyp(1,rk),{flat}=pen,RY=(u,v)=>y+rk*Math.min(u-u0,u1-u,v-v0,v1-v)-.14;
 for(let k=0;k<n;k++){const p=lerp(p0,hd-.02,k/n),q=lerp(p0,hd-.02,(k+1)/n),h=[y+rk*p-.14,y+rk*q-.14],c=j=>mix(co,.9+((k*3+j*5)%5)*.035);
  for(const[al,e]of[[0,1],[0,-1],[1,1],[1,-1]]){const A0=al?v0:u0,A1=al?v1:u1,W0=al?u0:v0,W1=al?u1:v1,w=x=>e>0?W0+x:W1-x,A=A0+p,B=A1-p,A2=A0+q,B2=A1-q,m=Math.max(1,Math.round((B-A)/1.5)),pt=(a,x,hh)=>al?[w(x),a,hh]:[a,w(x),hh];for(let j=0;j<m;j++)flat([pt(lerp(A,B,j/m),p,h[0]),pt(lerp(A,B,(j+1)/m),p,h[0]),pt(lerp(A2,B2,(j+1)/m),q,h[1]),pt(lerp(A2,B2,j/m),q,h[1])],al?[e*rk*nn,0,-nn]:[0,e*rk*nn,-nn],c(j+al*2),.95)}}
 for(const u of raf)for(const e of[1,-1]){const pp=p0<0?p0+.12:p0,va=e>0?v0+pp:v1-pp,t=Math.min(hd,u-u0,u1-u),vb=e>0?v0+t:v1-t;Z.l([u,va,RY(u,va)-.09],[u,vb-e*.12,RY(u,vb-e*.12)-.1],.05,dk)}
 for(const[a,v,e]of[[u0,v0,[1,1]],[u1,v0,[-1,1]],[u1,v1,[-1,-1]],[u0,v1,[1,-1]]]){const pp=p0<0?p0+.14:p0;Z.l([a+e[0]*pp,v+e[1]*pp,y+rk*pp-.25],[a+e[0]*(hd-.12),v+e[1]*(hd-.12),y+rk*(hd-.12)-.27],.06,dk)}if(wide)Z.l([u0+hd,vm,y+r-.3],[u1-hd,vm,y+r-.3],.07,dk)};
const boards=(c)=>(i,j)=>mix(c,.92+((i*7+j*3)*13%7)*.026);
const card=(T,x,y,z,w,h,lines,c=PA,ink=0x4a4038)=>{T.box(x,x+w,y,y+h,z,z+.008,c,{f:'flrt'});const n=lines.length,s=Math.min(h/(n*7.2),...lines.map(t=>(w-.03)/Math.max(1,T.textW(1,t))));lines.forEach((t,i)=>T.text(x+w/2-T.textW(s,t)/2,y+h-(i+1)*h/(n+.35)+s*.6,z+.011,s,t,ink))};
const fleece=(T,x,y,z,r,c)=>{T.ball(x,y,z,r,c,{n:7,m:3,sy:.45});T.ball(x+r*.55,y+.02,z+r*.25,r*.6,mix(c,.95),{n:6,m:3,sy:.5});T.ball(x-r*.5,y+.02,z-r*.3,r*.62,mix(c,1.04),{n:6,m:3,sy:.5})};
const bale=(T,x0,x1,y0,z0,z1,h=.62,n='')=>{const c=mix(WO,.93+((x0*7+y0*5)%1+1)%1*.1);T.box(x0,x1,y0,y0+h,z0,z1,c,{f:'flrbt',t:mix(c,1.03)});for(const e of[.28,.72]){const x=lerp(x0,x1,e);T.box(x-.012,x+.012,y0,y0+h+.004,z0-.004,z1+.004,0x9a7a50,{f:'fbt'})}if(n)T.text((x0+x1)/2-T.textW(.026,n)/2,y0+h*.4,z1+.008,.026,n,0x4a5a78)};

/* ====================================================================== Stair: the wool hall ====================================================================== */
const HALL=site('b780.0');if(HALL){const s=HALL,[u0,u1,v0,v1,g]=s.P.at,H=3.5,y=g+H,um=(u0+u1)/2,vm=(v0+v1)/2,sa=u1-1.72,sb=u1-.68,NS=17,sv=i=>v0+.93+i*.29,sy=i=>g+(i+1)*H/NS,hole=[sa-.03,sb+.03,v0+2.72,sv(16)],I0=.17,TOP=2.98,a0=u0+I0,a1=u1-I0,b0=v0+I0,b1=v1-I0;
 // where the street falls away, a course of stone to step up by
 const CO=[[um-.4,u1+.4,v0-.4,v0],[u1,u1+.4,v0,v1],[um-1.2,u1+.4,v1,v1+.4]];for(const c of CO)s.sol(...c,g-1.4,g-.3,NC);
 for(let i=0;i<NS;i++)s.sol(sa,sb,sv(i),sv(i)+.31,sy(i)-.1,sy(i),NC);
 // the floor upstairs, in four pieces round the stair
 for(const[a,b,c,d]of[[u0,hole[0],v0,v1],[hole[1],u1,v0,v1],[hole[0],hole[1],v0,hole[2]],[hole[0],hole[1],hole[3],v1]])s.sol(a,b,c,d,y-.16,y);
 s.sol(u0,u1,v0,v1,y+TOP+.12,y+TOP+4.5);
 // the rail round the opening
 s.sol(hole[0]-.09,hole[0]-.03,hole[2]-.05,sv(13),y,y+1,NC);s.sol(hole[0]-.09,a1,hole[2]-.09,hole[2]-.03,y,y+1,NC);
 // below: the scale, bales against the piers, a bench
 const nu=3,pu=i=>lerp(u0+.3,u1-.3,i/nu),SC=[um-.35,vm],PAN=1.05;for(const e of[-1,1])s.sol(SC[0]+e*PAN-.42,SC[0]+e*PAN+.42,SC[1]-.4,SC[1]+.4,g,g+(e<0?1.25:.95),NC);
 s.sol(pu(1)+.32,pu(2)-.32,v1-1.0,v1-.12,g,g+1.32,NC);s.sol(u0+.62,u0+1.45,v0+.35,v0+1.6,g,g+.68,NC);s.sol(u0+.62,u0+1.02,vm+.5,vm+1.95,g,g+.46,NC);s.sol(sa-1.2,sa-.45,v1-.75,v1-.12,g,g+.68,NC);
 for(const[i,e]of[[0,.35],[1,1.0]])s.seat('b'+i,u0+.84,vm+.5+e+.12,g,.46,1,0);
 // above
 const tb1=[a0+1.75,a0+4.55,b0+1.05,b0+2.0],tb2=[a0+1.75,a0+4.55,b1-2.25,b1-1.3],bins=[a0+1.0,a0+5.3,b1-.5,b1],led=[a0,a0+.72,vm-.98,vm+.98];
 for(const t of[tb1,tb2])s.sol(...t,y,y+.88,NC);s.sol(...bins,y,y+1.02,NC);s.sol(...led,y,y+2.1,NC);s.sol(a0+5.35,a0+6.05,b0,b0+.62,y,y+1.3,NC);s.sol(a0,a0+.8,b1-.85,b1,y,y+.7,NC);s.sol(a0,a0+.75,b0,b0+.72,y,y+1.15,NC);
 const stool=[a0+5.2,vm-.1];s.add(Object.assign(rod(...s.at(...stool),.17,y,y+.5),NC));s.seat('st',stool[0],stool[1],y,.5,-1,0);
 const LOW=s.low={lamps:[lampAt_(s.at(SC[0],vm-1.2),g+2.62,1.5,6.5),lampAt_(s.at(u0+1.4,vm+1.2),g+2.62,1,5)],wins:[]};
 // the windows upstairs are where the front of the house has them
 const WIN=[[],[],[],[]];try{const no=()=>0,pen=new Proxy({col:()=>[0,0,0],vert:no,q:[],textW:()=>1,marks:undefined},{get:(t,k)=>k in t?t[k]:no}),HR=C.hoods[s.l.hood].r.hear(s.l,pen);for(const[F,o]of HR.W){const p=s.to(F.x+F.ux*(o.a0+o.a1)/2,F.z+F.uz*(o.a0+o.a1)/2),w=(o.a1-o.a0)/2,i=Math.abs(p[1]-v0)<.2?0:Math.abs(p[1]-v1)<.2?2:Math.abs(p[0]-u1)<.2?1:3;WIN[i].push([(i&1?p[1]:p[0])-w,(i&1?p[1]:p[0])+w,o.y0,o.y1])}}catch(e){}
 const wins=WIN.flatMap((L,i)=>L.map(w=>{const m=(w[0]+w[1])/2,p=s.at(...(i===0?[m,v0+.1]:i===2?[m,v1-.1]:i===1?[u1-.1,m]:[u0+.1,m]));return{x:p[0],z:p[1],y:(w[2]+w[3])/2,a:(w[1]-w[0])*(w[3]-w[2])*1.05}}));
 const LL=[[a0+2.4,vm-1.25,y+2.28],[a0+4.4,vm+1.0,y+2.28],[a0+.95,vm,y+2.45]];
 const UPR=room(s,'wool','The wool hall',{x0:s.X-5,x1:s.X+5,z0:s.Z-5,z1:s.Z+5,wins,lamps:LL.map((l,i)=>lampAt_(s.at(l[0],l[1]),l[2]-.1,i<2?1.35:.9,5.6)),inn:(x,yy,z)=>{if(yy<y-.9||yy>y+6)return false;const[u,v]=s.to(x,z);if(u<=u0+.1||u>=u1-.1||v<=v0+.1||v>=v1-.1)return false;return yy>=y-.12||u>hole[0]&&u<hole[1]&&v>hole[2]&&v<hole[3]}});
 const T='The wool hall';
 s.look(SC[0]-.2,SC[1]-.35,g,["The scale hangs from the ceiling on one hook. Bale on the left, iron on the right.","A coin is pushed under one pan. It's been there long enough to be part of the weight."],1.3);
 s.look(pu(2),v0+.62,g,["TODAY. White 31. Gray 26. Black, ask.","The 26 was a 28. Somebody has breathed on it and used a sleeve."],1.1);
 s.look((pu(1)+pu(2))/2,v1-1.15,g,["Bales against the piers, a letter on each one. Three say T and one says T AGAIN.","There's a cat shaped dent in the top one."],1.1);
 s.look(sa-.1,sv(1),g,["The steps are worn on the left, going up. Coming down you've got a bale on your shoulder, and you lean."],.9);
 s.look(led[1]+.1,vm,y,["A ledger as big as a door. It takes two to turn a page.","Every fleece since before the road. In one year there's only a line, and the word SNOW.","In the margin, small: owes me a hat."],1.25);
 s.look(a0+2.1,b1-.75,y,["Four bins. FINE. FAIR. FELT. NO.","NO is the only one with a lid."],1.1);
 s.look(a0+3.1,vm+.08,y,["The bell rope comes down between the tables and somebody's looped it up out of the way of the wool.","There's a knot for Saturdays. For fire, you're to pull above the knot."],.75);
 s.look(a0+5.7,b0+.75,y,["Wool goes in the sack, and then somebody small gets in on top and jumps.","There's a stool to climb in by. Nothing about getting out."],1.05);
 s.look(a0+.45,b0+.85,y,["Fleeces off one hill, tied with their own ends. The brown one's got a bit of hedge in it, and a bit of red string.","'Not for the hotel', says the label."],1);
 const rel=s.rel;if(root.OUT)root.OUT([s.X,s.Z],[
  {name:'Walt',hours:[7.5,16],look:{style:'short',old:1,skin:0xe3b48f,top:0x6a6a4a,legs:0x4a4550,cap:0x5a5a4a},own:1,at:[[...rel(SC[0]-.55,SC[1]-.95),rel(SC[0]-.55,SC[1]+2),{k:'scale',pose:'work',stay:60,y:g}],[...rel(pu(1)+.9,v1-1.45),rel(pu(1)+.9,v1),{k:'bales',stay:30,y:g,via:[rel(SC[0]-1.95,SC[1]-1.0),rel(SC[0]-1.95,SC[1]+.95)]}]],
   hello:["Mind the pan. It swings.","Morning. It's forty one and a half. The bale, not me."],again:["Still forty one and a half."],now:{scale:["I put my hand under it first. Then the scale tells me I'm right.","That's a stone in there. Not a stone the weight. A stone."],bales:["That one's Toll's. You can smell the river on it.","It wants to be on its side. I want to be on my side."]},self:["My sister does the writing down. If I do it, it's a wet thumb and a seven, or it's a one."],bye:["Out the way you came. Any of the ways."]},
  {name:'Henrike Oster',hours:[8,17],look:{style:'bun',apron:0x7a8a78,glasses:1,top:0x8a5a48,legs:0x4a4a58},own:1,at:[[...rel(a0+2.9,b0+.62),rel(a0+2.9,vm),{k:'grade',pose:'work',stay:70,y}],[...rel(led[1]+.55,vm-.3),rel(a0,vm-.3),{k:'ledger',pose:'draw',stay:35,y,via:[rel(led[1]+.55,b0+.62)]}]],
   hello:["You can touch it. That side. Not that side.","Fine, fair, felt, no. That's the whole job."],again:["Hands clean?"],now:{grade:["This one's been in a hedge. All summer, I'd say.","Shut your eyes, it's easier. The good one's a bit like water."],ledger:["I need a second pair of arms for the page. I'll wait till Walt's up.","Who's this? Is that an O, or did he put his cup on it?"]},self:["My hands are so soft it's embarrassing. I can't open a jar."],bye:["Go down slowly, they're worn on the left."]}]);
 s.make.push(K=>{const K0=I;const pen=I.RP(s.B,LOW),T=T0(pen,0,11),{flat}=pen;
  // below: stone flags, the boards of the ceiling with their beams, the stair
  sheet(pen,u0+.02,u1-.02,v0+.02,v1-.02,g+.012,1,1.05,.8,(i,j)=>mix(0xb0a694,.93+((i*5+j*11)%5)*.03),null,1);
  for(const c of CO)T.b(...c,g-1.2,g-.3,0xa79b88,{f:'flrbt',t:0xb4a996});
  sheet(pen,u0+.3,u1-.3,v0+.3,v1-.3,y-.16,-1,.6,3,boards(0x8a6a4c),[hole[0],hole[1],hole[2],hole[3]],.92);
  for(let i=0;i<=3;i++){const v=[v0+.62,vm-1.05,vm+1.05,v1-.62][i];if(v>hole[2]&&v<hole[3])T.b(u0+.3,hole[0],v-.09,v+.09,y-.4,y-.16,DW,{f:'flrbu'});else T.b(u0+.3,u1-.3,v-.09,v+.09,y-.4,y-.16,DW,{f:'flrbu'})}T.b(u0+.3,sa-.03,vm-.13,vm+.13,y-.46,y-.16,OAK,{f:'flrbu'});
  for(const[a,b,c,d,n]of[[hole[0],hole[0],hole[2],hole[3],[1,0,0]],[hole[1],hole[1],hole[2],hole[3],[-1,0,0]],[hole[0],hole[1],hole[2],hole[2],[0,1,0]],[hole[0],hole[1],hole[3],hole[3],[0,-1,0]]])flat([[a,c,y-.16],[b,d,y-.16],[b,d,y],[a,c,y]],n,OAK);
  for(let i=0;i<NS;i++){const v=sv(i),t=sy(i);T.b(sa+.04,sb-.04,v,v+.3,t-.05,t,i%5===3?mix(OAK,1.12):OAK,{f:'flrbtu'})}
  for(const u of[sa,sb-.05])for(let i=-1;i<NS-1;i++)flat([[u+.025,sv(i)+.29,sy(i)-.3],[u+.025,sv(i+1)+.29,sy(i+1)-.3],[u+.025,sv(i+1)+.29,sy(i+1)+.03],[u+.025,sv(i)+.29,sy(i)+.03]].map(p=>[p[0]-.025,Math.min(p[1],v1-.1),Math.max(p[2],g)]),[-1,0,0],DW),flat([[u+.05,sv(i)+.29,sy(i)-.3],[u+.05,sv(i+1)+.29,sy(i+1)-.3],[u+.05,sv(i+1)+.29,sy(i+1)+.03],[u+.05,sv(i)+.29,sy(i)+.03]].map(p=>[p[0],Math.min(p[1],v1-.1),Math.max(p[2],g)]),[1,0,0],DW);
  T.l([sa+.02,sv(0),sy(0)+.88],[sa+.02,sv(9),sy(9)+.88],.03,OAK);for(const i of[0,3,6,9])T.l([sa+.02,sv(i)+.1,sy(i)],[sa+.02,sv(i)+.1,sy(i)+.94],.028,OAK);
  // the scale: a hook, a beam, two pans on chains
  const[cu,cv]=SC,bt=g+2.45;T.r(cu,cv,bt,y-.16,.022,IR,{n:5});T.r(cu,cv,y-.5,y-.42,.06,IR,{n:6});T.l([cu-PAN-.08,cv,bt+.03],[cu+PAN+.08,cv,bt-.03],.035,IR);T.b(cu-.05,cu+.05,cv-.045,cv+.045,bt-.16,bt+.16,BR,{f:'flrbtu'});T.l([cu,cv-.05,bt+.1],[cu+.03,cv-.05,bt+.34],.01,BR);
  for(const e of[-1,1]){const u=cu+e*(PAN),py=g+(e<0?.6:.56),t=bt-e*.03;for(const[a,b]of[[-.36,-.34],[.36,-.34],[-.36,.34],[.36,.34]])T.l([u,cv,t],[u+a,cv+b,py+.05],.009,IRL);T.b(u-.41,u+.41,cv-.39,cv+.39,py,py+.05,PINE,{f:'flrbtu'})}
  const S=T0(pen,g,3);bale(S,cu-PAN-.33,cu-PAN+.33,.65,-cv-.3,-cv+.3,.56,'T');S.r(cu+PAN-.15,cv-.1,.61,.83,.12,IR,{n:8});S.r(cu+PAN-.15,cv-.1,.83,.87,.05,IR,{n:6});S.r(cu+PAN+.16,cv+.08,.61,.77,.1,IR,{n:8});S.r(cu+PAN+.13,cv-.2,.61,.7,.06,IR,{n:7});S.b(cu+PAN+.2,cu+PAN+.24,cv-.41,cv-.37,.575,.585,BR,{f:'flrt'});
  // bales against the back piers and by the left one
  for(let i=0;i<2;i++){const w=(pu(2)-pu(1)-.68)/2,x=pu(1)+.34+i*w;bale(S,x+.02,x+w-.02,0,-v1+.13,-v1+.98,.64,i?'T':'')}bale(S,pu(1)+.75,pu(2)-.62,.645,-v1+.16,-v1+.94,.62,'T AGAIN');bale(S,u0+.63,u0+1.44,0,-v0-1.59,-v0-.36,.66,'M');bale(S,sa-1.19,sa-.46,0,-v1+.13,-v1+.74,.62);
  // a bench
  S.b(u0+.62,u0+1.02,vm+.5,vm+1.95,.4,.46,PINE,{f:'flrbtu'});for(const v of[vm+.65,vm+1.72])S.b(u0+.67,u0+.97,v,v+.08,0,.4,OAK,{f:'flrb'});
  // the day's prices, chalked, on the pier by the way in; a broom; a barrow of sacks
  {const F={u:pu(2)+.0,v:v0+.585,du:-1,dv:0,nu:0,nv:1},B=tool(pen,F,g);B.box(-.25,.25,1.05,1.85,0,.03,DW,{f:'flrtu'});B.box(-.22,.22,1.08,1.82,.03,.034,0x3a4a44,{f:'f'});['TODAY','WHITE 31','GRAY 26','BLACK','ASK'].forEach((t,i)=>B.text(-.18,1.68-i*.135,.038,i?.011:.013,t,i?0xe8e4d2:YE));B.bar([.42,.02,.16],[.36,1.5,.02],.014,PINE);B.box(.27,.55,0,.13,.1,.24,0xb08a4a,{f:'flrbt'})}
  for(const l of LOW.lamps){const[u,v]=s.to(l.x,l.z);T.r(u,v,l.y+.1,y-.16,.008,IR,{n:4,cap:0});T.r(u,v,l.y-.03,l.y+.12,.2,GN,{n:9,r2:.05});T.r(u,v,l.y-.06,l.y,.05,0xfff0cc,{n:6,g:0xffd9a0,under:1})}
  return{G:outside(pen),show:d=>d<75}});
 s.make.push(K=>{const pen=I.RP(s.B,UPR),{flat}=pen,T=T0(pen,y,5),b=boards(0xa8845c);
  sheet(pen,a0,a1,b0,b1,y+.004,1,.22,1.5,(i,j)=>b(i,j),hole,1);
  for(const[a,z,c,d,n]of[[hole[0],hole[0],hole[2],hole[3],[1,0,0]],[hole[1],hole[1],hole[2],hole[3],[-1,0,0]],[hole[0],hole[1],hole[2],hole[2],[0,1,0]],[hole[0],hole[1],hole[3],hole[3],[0,-1,0]]])flat([[a,c,y-.17],[z,d,y-.17],[z,d,y+.004],[a,c,y+.004]],n,OAK);
  // the walls: boards to the sill, plaster above, a post where the frame outside has one
  const wc=(a,h)=>h<y+.78?mix(0x9c8a6c,.96+((a*3|0)%3)*.03):0xe6dcc4,top=y+TOP+.06;
  const F=[{u:0,v:b0,du:1,dv:0,nu:0,nv:1},{u:a1,v:0,du:0,dv:1,nu:-1,nv:0},{u:0,v:b1,du:1,dv:0,nu:0,nv:-1},{u:a0,v:0,du:0,dv:1,nu:1,nv:0}],LH=[[a0,a1],[b0,b1],[a0,a1],[b0,b1]];
  F.forEach((f,i)=>{wallH(pen,f,LH[i][0],LH[i][1],y,top,WIN[i],wc,.9,.8);const Q=tool(pen,f,0);for(const w of WIN[i]){Q.box(w[0]-.07,w[1]+.07,w[2]-.06,w[2],-.0,.1,OAK,{f:'flrtu'});for(const[p,q]of[[w[0]-.06,w[0]],[w[1],w[1]+.06]])Q.box(p,q,w[2],w[3],0,.03,OAK,{f:'flrb'});Q.box(w[0]-.06,w[1]+.06,w[3],w[3]+.07,0,.03,OAK,{f:'flrtu'});const m=(w[0]+w[1])/2;Q.box(m-.02,m+.02,w[2],w[3],-.13,-.09,OAK,{f:'flrb'});Q.box(w[0],w[1],(w[2]+w[3])/2-.018,(w[2]+w[3])/2+.018,-.13,-.09,OAK,{f:'fbtu'});for(const[p,n]of[[w[0],1],[w[1],-1]])Q.face([[p,w[2],0],[p,w[2],-.16],[p,w[3],-.16],[p,w[3],0]],[n,0,0],0xd8ceb4,.9);Q.face([[w[0],w[3],0],[w[1],w[3],0],[w[1],w[3],-.16],[w[0],w[3],-.16]],[0,-1,0],0xd8ceb4,.8);Q.face([[w[0],w[2],0],[w[1],w[2],0],[w[1],w[2],-.16],[w[0],w[2],-.16]],[0,1,0],0xe0d6bc)}});
  // the roof from underneath, beams across, and the bell somewhere up there
  const R=4.4,hd=(v1-v0)/2,rk=R/hd,RY=(u,v)=>y+3+rk*Math.min(u-u0,u1-u,v-v0,v1-v)-.14,Z=T0(pen,0,5);under(pen,Z,u0,u1,v0,v1,y+3,R,I0,5,[u0+1.1,u0+2.2,um-.9,um,um+.9,u1-2.2,u1-1.1],0x9a7a58,DW);
  for(const u of[a0+1.55,a0+4.95,a0+6.45]){Z.b(u-.09,u+.09,b0,b1,y+TOP-.02,y+TOP+.2,OAK,{f:'flrbtu'});Z.l([u,vm,y+TOP+.2],[u,vm,Math.min(y+3+R-.36,RY(u,vm)-.2)],.06,OAK)}
  for(const f of[[a0,a1,b0,b0+.09],[a0,a1,b1-.09,b1],[a0,a0+.09,b0,b1],[a1-.09,a1,b0,b1]])Z.b(...f,y+TOP-.04,y+TOP+.1,OAK,{f:'flrbu'});
  // two long tables of fleeces
  for(const[t,m]of[[tb1,0],[tb2,1]]){T.b(...t,.82,.88,PINE,{f:'flrbtu'});for(let i=0;i<9;i++){const u=lerp(t[0]+.1,t[1]-.1,i/8);T.b(u-.012,u+.012,t[2]+.02,t[3]-.02,.881,.884,mix(PINE,.72),{f:'t'})}for(const u of[t[0]+.25,t[1]-.35])for(const v of[t[2]+.08,t[3]-.16])T.b(u,u+.08,v,v+.08,0,.82,OAK,{f:'flrb'});T.b(t[0]+.25,t[1]-.27,(t[2]+t[3])/2-.03,(t[2]+t[3])/2+.03,.2,.26,OAK,{f:'fbtu'});
   (m?[[.5,GW],[1.45,0x8a7a6a],[2.3,WO2]]:[[.6,WO],[1.7,WO2]]).forEach(([a,c],i)=>fleece(T,t[0]+a,.93,-(t[2]+t[3])/2+(i%2?.06:-.04),.33,c));if(!m){T.b(t[0]+2.45,t[0]+2.72,t[2]+.2,t[2]+.55,.885,.9,PA,{f:'flrt'});T.l([t[0]+2.4,t[2]+.3,.9],[t[0]+2.36,t[2]+.6,.9],.008,CR);T.b(t[0]+2.2,t[0]+2.34,t[3]-.3,t[3]-.12,.885,.92,IR,{f:'flrbt'})}else{T.r(t[1]-.3,t[2]+.25,.88,.97,.045,CR,{n:8});T.r(t[1]-.3,t[2]+.25,.962,.966,.038,0x5a3a28,{n:8})}}
  // bins
  {const n=4,w=(bins[1]-bins[0])/n,f=[WO,WO2,GW,BW];for(let i=0;i<n;i++){const p=bins[0]+i*w,q=p+w;T.b(p,q,bins[2],bins[2]+.04,0,.88,mix(OAK,1.05),{f:'ftb'});T.b(p,p+.04,bins[2],bins[3],0,1.02,OAK,{f:'flrt'});if(i===n-1)T.b(q-.04,q,bins[2],bins[3],0,1.02,OAK,{f:'flrt'});if(i<3)for(let j=0;j<3;j++)T.ball(p+.22+j*.28,.68+(j+i)%2*.08+(i===1?-.12:0),-(bins[2]+.27),.2,mix(f[i],.95+j*.04),{n:7,m:4,sy:.75});else{T.b(p-.01,q+.02,bins[2]-.03,bins[3],1.02,1.06,PINE,{f:'flrt'});T.b(p+.4,p+.62,bins[2]+.1,bins[2]+.3,1.06,1.2,CR,{f:'flrbt'})}const Q=tool(pen,{u:p,v:bins[2],du:1,dv:0,nu:0,nv:-1},y);Q.box(w/2-.24,w/2+.24,.52,.72,0,.012,PA,{f:'flrt'});const t=['FINE','FAIR','FELT','NO'][i];Q.text(w/2-Q.textW(.022,t)/2,.565,.016,.022,t,0x4a4038)}}
  // the ledger on its stand
  {const Q=tool(pen,{u:a0,v:led[2],du:0,dv:1,nu:1,nv:0},y),w=1.96,h=1.5;for(const x of[.15,w-.25]){Q.bar([x,0,.65],[x+.05,.7,.4],.035,DW);Q.bar([x,0,.08],[x+.05,.7,.3],.035,DW)}Q.box(.08,w-.08,.5,.58,.28,.66,OAK,{f:'flrbtu'});for(const e of[0,1]){const a=e?w/2+.01:.02,b=e?w-.02:w/2-.01;Q.face([[a,.6,.6],[b,.6,.6],[b,.6+h,.12],[a,.6+h,.12]],[0,.3,1],PA);Q.face([[a-.02,.58,.585],[b+.02,.58,.585],[b+.02,.64+h,.085],[a-.02,.64+h,.085]],[0,.3,1],0x6a3a30);for(let i=0;i<15;i++){const k=.05+i*.061,yy=.6+h*k,z=.604-.48*k,snow=e===0&&i>8,ww=(b-a)*(snow?(i===12?.3:0):i%4===3?.45:.8);if(!ww)continue;if(snow){Q.turn(0,0,0,()=>Q.text((a+b)/2-.12,yy-.05,z+.012,.02,'SNOW',0x5a5a66));continue}Q.face([[a+.07,yy,z],[a+.07+ww,yy,z],[a+.07+ww,yy+.014,z-.004],[a+.07,yy+.014,z-.004]],[0,.3,1],i%5===0?CR:0x5a5a66)}}Q.bar([w/2,.6,.61],[w/2,.6+h,.13],.014,CR)}
  // the bell rope, a sack in its frame with a stool beside it, bundles off one hill, an iron weight
  {const u=a0+3.1,v=vm+.08;T.r(u,v,1.5,3+R-.4,.014,0xd8c49a,{n:5,cap:0});T.r(u,v,1.42,1.52,.035,0xd8c49a,{n:6});T.l([u,v,1.45],[u+.16,v,1.15],.013,0xd8c49a);T.l([u+.16,v,1.15],[u+.04,v,1.62],.013,0xd8c49a);T.r(u,v,1.9,2.02,.026,CR,{n:6})}
  {const u=a0+5.38,v=b0+.02;for(const a of[u,u+.6])for(const c of[v,v+.52])T.b(a,a+.06,c,c+.06,0,1.3,OAK,{f:'flrb'});for(const c of[v,v+.52])T.b(u,u+.66,c,c+.06,1.24,1.3,OAK,{f:'fbtu'});for(const a of[u,u+.6])T.b(a,a+.06,v,v+.58,1.24,1.3,OAK,{f:'lrtu'});T.b(u+.07,u+.59,v+.07,v+.51,.12,1.24,0xcbb892,{f:'flrb'});T.ball(u+.33,1.2,-v-.29,.25,WO,{n:7,m:4,sy:.6});T.b(u+.12,u+.54,v+.6,v+.86,.32,.36,PINE,{f:'flrbtu'});for(const a of[u+.14,u+.48])T.b(a,a+.04,v+.62,v+.84,0,.32,OAK,{f:'flrb'})}
  for(let i=0;i<4;i++)fleece(T,a0+.36+(i%2)*.06,.2+i*.24,-b0-.36,.3-(i*.02),[WO2,BW,WO,GW][i]);T.b(a0+.5,a0+.72,b0+.62,b0+.63,.62,.74,PA,{f:'fb'});T.l([a0+.3,b0+.68,.42],[a0+.5,b0+.6,.5],.01,CR);
  for(let i=0;i<3;i++)bale(T,a0+.02,a0+.78,i?.0:0,-b1+.02,-b1+.84,.66);
  {const[u,v]=stool;T.r(u,v,.46,.5,.17,OAK,{n:9,under:1});for(let i=0;i<3;i++)T.l([u+cos(i*120)*.09,v+sin(i*120)*.09,.46],[u+cos(i*120)*.17,v+sin(i*120)*.17,0],.016,OAK)}
  // rail round the stair, lamps from the beams
  for(const h of[.96,.5]){T.l([hole[0]-.06,hole[2]-.06,h],[hole[0]-.06,sv(13),h],h>.9?.03:.02,OAK);T.l([hole[0]-.06,hole[2]-.06,h],[a1,hole[2]-.06,h],h>.9?.03:.02,OAK)}for(const[u,v]of[[hole[0]-.06,hole[2]-.06],[hole[0]-.06,(hole[2]+sv(13))/2],[hole[0]-.06,sv(13)],[a1-.4,hole[2]-.06]])T.b(u-.035,u+.035,v-.035,v+.035,0,1.02,DW,{f:'flrbt'});T.l([hole[1],hole[2]+.1,.92],[hole[1],hole[3],.92],.025,OAK);
  for(const l of LL){const h=l[2]-y;T.r(l[0],l[1],h+.1,TOP+.4+(l[1]===vm?.6:0),.007,IR,{n:4,cap:0});T.r(l[0],l[1],h-.02,h+.13,.21,0x5a6a5a,{n:9,r2:.05,g:0x1c2018});T.r(l[0],l[1],h-.05,h,.05,0xfff0cc,{n:6,g:0xffd9a0,under:1})}
  return{G:pen.G,show:(d,x)=>d<16||x.in===UPR}});
 land_(s)}

/* ====================================================================== Stair: the wash house ====================================================================== */
const WASH=site('b786.1');if(WASH&&WASH.P.at){const s=WASH,[u0,u1,v0,v1,y]=s.P.at,c=(u0+u1)/2,A=[u0+.6,c-.15],Bn=[c+.15,u1-.6],f0=v0+1.6,f1=v1-.3,FL=y+.035,TA=.8,TB=.66;
 s.sol(u0-.12,u1+.12,v0-.12,v1,y-.6,FL,NC);s.sol(A[0],A[1],f0,f1,y-.3,y+TA,NC);s.sol(Bn[0],Bn[1],f0,f1,y-.3,y+TB,NC);s.sol(A[1],Bn[0],f0+.25,f1,y-.3,y+TB,NC);
 s.sol(u0+.02,u0+.5,v1-.95,v1-.45,y,y+.42,NC);
 const o=s.low={lamps:[lampAt_(s.at(c,v0+1.2),y+2.05,1.3,5)],wins:[]},pu=(A[0]+A[1])/2;
 s.look(A[0]+.45,f0-.1,y,["The edge of the stone is worn into dips, a shoulder's width apart.","Two basins. The upper one's for sheets and the lower one's for news.","The water comes in cold and goes on to the goats."],1.1);
 s.look(pu+.35,f0+.2,y,["The pipe from the spring. It has never been turned off. There isn't a thing to turn."],1);
 s.look((Bn[0]+Bn[1])/2,f0+.1,y,["A shelf for soap. Five pieces, four of them with a letter scratched in.","The one with no letter's for anybody."],1.1);
 if(root.OUT)root.OUT([s.X,s.Z],[{name:'Carys Pugh',hours:[14,17],look:{style:'long',top:0xe0c070,legs:0x5a5a78,skin:0xd9a57a},own:1,at:[[...s.rel((Bn[0]+Bn[1])/2,f0-.35),s.rel((Bn[0]+Bn[1])/2,f1),{k:'low',pose:'lean',stay:60,y:FL}],[...s.rel(A[0]+.6,f0-.35),s.rel(A[0]+.6,f1),{k:'up',pose:'work',stay:35,y:FL}]],
  hello:["I come when they've gone.","It's a tablecloth. It was a tablecloth."],again:["Oh. It's all right. It's only you."],now:{low:["If you're quiet it says something. It isn't words.","Mind, it's slippy there. I've been down twice and once in front of the bus."],up:["Mine's the soap with nothing on it."]},self:["I've got the baby's things and my brother's things, and I couldn't tell you which are worse."],bye:["Bye."]}]);
 s.bb0=s.bb.slice();under_(s,u0,u1,v0,v1,y,2.0,.35,1.15);const WAT=0x8fb8bf;s.water={jet:[pu,f1-.42,y+1.13,y+TA-.13],spill:[c+.17,f0+.62,y+TA-.12,y+TB-.12]};
 s.make.push(K=>{const pen=I.RP(s.B,o),T=T0(pen,y,4),{flat}=pen;
  sheet(pen,u0-.12,u1+.12,v0-.12,v1-.3,FL,1,.62,.55,(i,j)=>mix(0xa8a292,.9+((i*5+j*7)%6)*.035),null,1);for(const[a,b,n]of[[[u0-.12,v0-.12],[u1+.12,v0-.12],[0,-1,0]],[[u0-.12,v0-.12],[u0-.12,v1],[-1,0,0]],[[u1+.12,v0-.12],[u1+.12,v1],[1,0,0]]])flat([[...a,FL-.35],[...b,FL-.35],[...b,FL],[...a,FL]],n,0x8a8678);
  // the runnel in the floor
  T.b(c+.02,c+.16,v0-.12,f0+.25,.036,.039,0x5a7f88,{f:'t'});
  for(const[a,b,t]of[[A[0],A[1],TA],[Bn[0],Bn[1],TB]]){const w=.15,S=0xb4aea0;for(const[p,q,r,z,f]of[[a,b,f0,f0+w,'fb'],[a,b,f1-w,f1,'f'],[a,a+w,f0,f1,'lr'],[b-w,b,f0,f1,'lr']])T.b(p,q,r,z,0,t-(r===f0&&q===b&&p===a?.03:0),S,{f:f+'t'});
   // dips along the edge, where the arms go
   const n=Math.max(3,Math.round((b-a)/.42));for(let i=0;i<n;i++){const u=lerp(a+.06,b-.06,(i+.5)/n);if(i%2===0||n<4)T.b(u-.13,u+.13,f0,f0+w,t-.03,t,S,{f:'flrbt',t:mix(S,1.07)});else T.b(u-.07,u+.07,f0-.004,f0+w,t-.031,t-.027,mix(S,1.12),{f:'ft'})}
   T.b(a+w,b-w,f0+w,f1-w,t-.13,t-.125,WAT,{f:'t'})}
  // over the lip from one to the other
  T.b(A[1]-.16,Bn[0]+.02,f0+.5,f0+.74,TA-.16,TA-.1,0x9c968a,{f:'flrt'});T.b(A[1]-.17,Bn[0]+.03,f0+.56,f0+.68,TA-.1,TA-.096,WAT,{f:'t'});T.b(A[1],Bn[0],f0+.25,f1,0,TB-.02,0x9c968a,{f:'ft'});
  // the spring
  T.b(pu-.2,pu+.2,f1-.12,f1+.02,.8,1.5,0xa29c8c,{f:'flrtu'});T.r(pu,f1-.11,1.42,1.5,.05,0x7f8a5a,{n:6});T.l([pu,f1-.1,1.17],[pu,f1-.38,1.17],.045,IR);T.l([pu,f1-.36,1.19],[pu,f1-.44,1.12],.04,IR);
  // a wet scrubbing board, a sheet half in, a brush
  T.b(A[0]+.32,A[0]+.66,f0+.02,f0+.06,.62,1.06,PINE,{f:'flrbt'});for(let i=0;i<5;i++)T.b(A[0]+.36,A[0]+.62,f0+.0,f0+.02,.8+i*.045,.82+i*.045,0xc8b088,{f:'flrt'});flat([[A[1]-.55,f0-.02,y+TA+.012],[A[1]-.2,f0-.02,y+TA+.012],[A[1]-.18,f0+.42,y+TA-.11],[A[1]-.6,f0+.42,y+TA-.11]],[0,-.2,1],0xe9ecea);flat([[A[1]-.55,f0-.02,y+TA+.012],[A[1]-.2,f0-.02,y+TA+.012],[A[1]-.22,f0-.025,y+.5],[A[1]-.52,f0-.025,y+.44]],[0,-1,0],0xdfe4e4);
  T.b(Bn[0]+.25,Bn[0]+.42,f0+.02,f0+.1,TB,TB+.04,PINE,{f:'flrbt'});T.b(Bn[0]+.26,Bn[0]+.41,f0+.03,f0+.09,TB+.04,TB+.07,0xd8c8a0,{f:'flrbt'});
  // the shelf, and whose soap it is
  {const F={u:Bn[0]-.02,v:f1,du:1,dv:0,nu:0,nv:-1},Q=tool(pen,F,y),w=Bn[1]-Bn[0]+.04;Q.box(0,w,1.36,1.4,0,.2,OAK,{f:'flrtu'});for(const x of[.12,w-.16])Q.box(x,x+.04,1.22,1.36,0,.16,OAK,{f:'flr'});for(let i=0;i<5;i++){const x=.12+i*(w-.3)/4,h=.07-i%3*.014;Q.box(x-.06,x+.07,1.4,1.4+h,.05,.15,[0xe6dcb0,0xd9c89a,0xc9dcd0,0xe8dcc0,0xd0b090][i],{f:'flrt'});if(i<4)Q.text(x-.016,1.408,.153,.009,'BPNT'[i],0x7a6a50)}
   Q.bar([-1.55,2.0,.22],[w,2.03,.22],.006,0xd8c49a);const cl=(x,ww,h,c)=>{for(const[z,n]of[[.226,1],[.214,-1]])Q.face([[x,2.01-h,z],[x+ww,2.01-h-.02,z],[x+ww,2.01,z],[x,2.01,z]],[0,0,n],c)};cl(.02,.44,.42,0xe6dcc6);cl(.6,.34,.5,0x7f9fb8);cl(1.04,.12,.3,CR);cl(-1.5,.5,.36,0xf0ede2)}
  // a basket, and a lamp for the winter
  T.r(u0+.26,v1-.7,.03,.36,.2,0xb8925a,{n:9,r2:.25,cap:0});T.r(u0+.26,v1-.7,.3,.33,.23,0xd9d8cc,{n:9});T.b(u0+.12,u0+.34,v1-.84,v1-.62,.33,.42,CR,{f:'flrbt'});T.b(u0+.26,u0+.42,v1-.72,v1-.54,.33,.39,BL,{f:'flrbt'});
  under(pen,T0(pen,0,5),u0,u1,v0,v1,y+2.7,2.1,-.5,4,[c-.8,c,c+.8],0x8a6a48,0x5a4636);for(const f of[[u0,u1,v0+.07,v0+.23],[u0+.04,u0+.18,v0,v1],[u1-.18,u1-.04,v0,v1]])T.b(...f,2.58,2.72,0x5a4636,{f:'flrbu'});
  T.r(c,v0+1.2,2.0,2.14,.14,GN,{n:8,r2:.04});T.r(c,v0+1.2,1.97,2.02,.04,0xfff0cc,{n:6,g:0xffd9a0,under:1});T.r(c,v0+1.2,2.14,3.6,.007,IR,{n:4,cap:0});
  return{G:outside(pen),show:d=>d<75}});
 // the water itself
 s.live=(K,grp)=>{const m=K.mat(true),mk=(p,r,c)=>{const q=s.at(p[0],p[1]),n=K.node(grp,q[0],p[3],q[1]);n.add(K.part(m,G=>{K.tb(G,0,p[2]-p[3],r,r,r*.7,r*.7,c)},false));return n},J=mk(s.water.jet,.036,0xc9e4e8),J2=mk(s.water.spill,.05,0xb4d6dc),ring=[0,1,2,3].map(i=>{const w=i<3?s.water.jet:s.water.spill,q=s.at(w[0],w[1]),n=K.node(grp,q[0],w[3]+.012,q[1]);n.add(K.part(m,G=>{for(let j=0;j<8;j++){const a=j/8*6.283,b=(j+.5)/8*6.283;K.tb(G,0,.006,.035,.012,.035,.012,0xd8ecee,{x:Math.cos(b)*.1,z:Math.sin(b)*.1})}},false));return n});
  return(w,t,dt,d)=>{const on=d<45;for(const n of[J,J2,...ring])n.visible=on;if(!on)return;K.litBy(m,s.X,y,s.Z);J.scale.set(1+.16*Math.sin(t*23),1,1+.16*Math.sin(t*19+1));J.rotation.y=t*3;J2.scale.set(1+.2*Math.sin(t*17),1,.5+.1*Math.sin(t*13));ring.forEach((n,i)=>{const k=(t*.9+i/3)%1,r=i<3?.3+k*2.1:.3+k*1.2;n.scale.set(r,1-k*.8,r)})}};
 land_(s)}

/* ====================================================================== the crossroads: the market roof ====================================================================== */
const MKT=site('b890.0');if(MKT&&MKT.P.at){const s=MKT,[u0,u1,v0,v1,y]=s.P.at,lv=(v0+v1)/2,TB=[0,1,2].map(i=>[lerp(u0+2,u1-2,i/2),lv+(i%2?.6:-.4)]),post=i=>lerp(u0+.15,u1-.15,i/4),o=s.low={lamps:[lampAt_(s.at(lerp(u0,u1,.3),lv),y+2.5,1.3,7),lampAt_(s.at(lerp(u0,u1,.72),lv),y+2.5,1.3,7)],wins:[]};
 const CRT=[[TB[0][0]-1.9,v1-1.0],[TB[1][0]+.2,v0+.95]];for(const[u,v]of CRT){s.sol(u-.26,u+.26,v-.2,v+.2,y,y+.4,NC)}s.seat('c0',CRT[0][0],CRT[0][1],y,.4,1,-1);s.seat('c1',CRT[1][0],CRT[1][1],y,.4,0,-1);s.sol(TB[2][0]+1.35,TB[2][0]+1.95,TB[2][1]-.3,TB[2][1]+.3,y,y+.86,NC);
 const CO=[[u0-.7,lerp(u0,u1,.42),v0-.7,v0-.3],[u0-.7,u0-.3,v0-.3,v1+.7],[u0-.3,lerp(u0,u1,.4),v1+.3,v1+.7]];for(const c of CO)s.sol(...c,y-1,y-.26,NC);
 s.bb0=s.bb.slice();under_(s,u0,u1,v0,v1,y,2.7,.45);
 s.look(TB[0][0],TB[0][1]-.55,y,["A dozen eggs, less three, and a tin with a slot in the lid. PUT IT IN THE TIN.","Somebody has put in a button. Somebody else has written: \"Harlan.\""],1.25);
 s.look(TB[1][0]-.4,TB[1][1]-.55,y,["The table's got two good legs, a fair one, and a folded seed packet.","It's been the same packet for years. Carrots."],1.2);
 s.look(TB[2][0],TB[2][1]-.55,y,["A scale under a flour sack, and nine weights where there should be ten.","The empty hole has a pebble in it. It's very nearly right."],1.25);
 s.look(post(1),v0+.35,y,["Every post has a number, and next to the number, in pencil, who's always there.","Seven has two names on it. They've both been rubbed at."],.95);
 s.look(post(3),v1-.4,y,["SECOND SATURDAY. And lower down: no dogs. And lower: \"He's not a dog he's Captain.\""],1);
 s.look(post(2),lv-1.35,y,["There are swallows in the beams. A board's been put up under each nest, and each board has been painted.","One's got a tiny number on it, like the posts."],.7);
 if(root.OUT)root.OUT([s.X,s.Z],[{name:'Dewitt Sayles',hours:[[10.4,13.2],[19.7,20.8]],look:{style:'short',top:0xe0b04a,legs:0x4f6f8f,skin:0x8a5a42,h:1.05,apron:0x6a5a48},own:1,at:[[...s.rel(TB[1][0]+.75,TB[1][1]-.75),s.rel(TB[1][0]+.75,TB[1][1]),{k:'table',pose:'work',stay:60,y}],[...s.rel(TB[2][0]-.4,TB[2][1]-.78),s.rel(TB[2][0]-.4,TB[2][1]),{k:'scale',pose:'lean',stay:35,y,via:[s.rel(TB[2][0]-1.75,TB[2][1]-.8)]}]],
  hello:["Lean on it. Go on. See? It goes, and then it comes back.","It's the only shade between here and the elevator, so I bring my jobs to it."],again:["Lean on that. No, the other end."],now:{table:["I could make it right in ten minutes. Then they'd want the other two done.","That's not the leg. I've been at that leg an hour, and it's the floor."],scale:["You put a pound of nails on it and it says a pound and a bit. So where do I get the bit?"]},self:["I do doors. Everybody's door in this town sticks at the same time of year, and then nobody's does."],bye:["All right. Don't touch the eggs, one of them's a china one."]}]);
 s.make.push(K=>{const pen=I.RP(s.B,o),T=T0(pen,y,9);
  sheet(pen,u0-.28,u1+.28,v0-.28,v1+.28,y+.012,1,.9,.9,(i,j)=>mix(0xb89c78,.93+((i*7+j*5)%6)*.026),null,1);
  for(const c of CO)T.b(...c,-.8,-.26,0xa88a66,{f:'flrbt'});
  under(pen,T0(pen,0,5),u0,u1,v0,v1,y+3,2.2,-.84,4,[1,2,3,4,5,6,7,8,9].map(i=>lerp(u0,u1,i/10)),0xa8845c,0x6a4c34);
  for(const v of[v0+.15,v1-.15])T.b(u0,u1,v-.08,v+.08,2.78,2.96,0x6a4c34,{f:'flrbtu'});for(let i=0;i<=4;i++){const u=post(i);T.b(u-.08,u+.08,v0,v1,2.86,3.02,0x6a4c34,{f:'flrbtu'});for(const[v,e]of[[v0+.15,1],[v1-.15,-1]])T.l([u,v,2.3],[u,v+e*.6,2.88],.045,0x6a4c34)}
  // three tables, on trestles
  TB.forEach(([u,v],i)=>{const c=[PINE,0xa8845c,0xb08a60][i];for(let k=0;k<4;k++)T.b(u-1.1,u+1.1,v-.45+k*.226,v-.45+k*.226+.214,.76,.81,mix(c,.94+k%3*.05),{f:'flrbtu'});for(const e of[-.8,.8]){for(const q of[-1,1])T.l([u+e,v+q*.38,0],[u+e,v+q*.12,.76],.032,DW);T.b(u+e-.03,u+e+.03,v-.3,v+.3,.3,.35,DW,{f:'flrbt'});T.b(u+e-.03,u+e+.03,v-.4,v+.4,.7,.76,DW,{f:'flrb'})}T.b(u-.8,u+.8,v-.03,v+.03,.31,.35,DW,{f:'fbt'})});
  const at=(i,a)=>({u:TB[i][0]+a,v:TB[i][1]+.45,du:1,dv:0,nu:0,nv:-1});// on a table, seen from the street side
  {const Q=tool(pen,at(0,-1.1),y+.812);Q.box(.35,1.05,0,.05,.3,.72,0xc9b48a,{f:'flrbt'});for(let i=0;i<12;i++)if(![2,7,8].includes(i))Q.ball(.42+(i%6)*.112,.075,.42+(i/6|0)*.17,.045,[0xf0e6d4,0xd9a878,0xe8d2b4][i%3],{n:6,m:4,sy:1.25});Q.cyl(1.4,.5,0,.17,.075,BL,{n:9,t:0x9aa8b0});Q.box(1.36,1.44,.171,.174,.49,.51,IR,{f:'t'});Q.turn(1.72,.5,.1,()=>card(Q,1.6,0,.5,.36,.2,['EGGS','PUT IT IN','THE TIN']))}
  {const Q=tool(pen,at(1,-1.1),y+.812);Q.box(1.35,1.85,.0,.05,.2,.44,0x7a4a3a,{f:'flrbt'});Q.box(1.36,1.84,.05,.2,.2,.22,0x7a4a3a,{f:'fbt'});Q.box(1.36,1.84,.05,.2,.42,.44,0x7a4a3a,{f:'fbt'});Q.bar([1.36,.28,.32],[1.84,.28,.32],.014,PINE);for(const x of[1.36,1.84])Q.bar([x,.05,.32],[x,.28,.32],.012,0x7a4a3a);Q.bar([1.0,.02,.5],[1.24,.02,.64],.013,PINE);Q.box(.94,1.04,0,.05,.42,.52,IR,{f:'flrbt'});Q.box(.3,.62,0,.02,.3,.52,0x8a6a4a,{f:'flrbt'});for(let i=0;i<5;i++)Q.box(.4+i*.07,.415+i*.07,.02,.028,.36+i%2*.05,.375+i%2*.05,IRL,{f:'ft'})}
  T.b(TB[1][0]-.86,TB[1][0]-.74,TB[1][1]-.44,TB[1][1]-.32,0,.03,0xd98a4a,{f:'flrbt'});
  {const Q=tool(pen,at(2,-1.1),y+.812);Q.box(.5,.95,0,.09,.2,.55,IR,{f:'flrbt'});Q.cyl(.62,.37,.09,.2,.02,BR,{n:5});Q.cyl(.62,.37,.2,.225,.14,BR,{n:9,under:1});Q.box(.72,1.04,.03,.26,.18,.58,0xe6dcc6,{f:'flrbt'});Q.box(.68,1.08,.0,.03,.14,.62,0xe0d4ba,{f:'flrbt'});Q.box(1.3,1.95,0,.05,.4,.58,OAK,{f:'flrbt'});for(let i=0;i<10;i++){const x=1.34+i*.062;if(i===6)Q.ball(x,.055,.49,.018,0xa8a094,{n:5,m:3});else Q.cyl(x,.49,.05,.07+(10-i)*.006,.012+(10-i)*.0016,BR,{n:6})}}
  // crates, one with last month's melon; a stack nobody has fetched
  const crate=(u,v,h=.4,z=0,c=PINE)=>{for(let i=0;i<3;i++)T.b(u-.26,u+.26,v-.2,v+.2,z+.02+i*h/3,z+i*h/3+h/3-.025,mix(c,.94+i%2*.08),{f:'flrb'});T.b(u-.27,u+.27,v-.21,v+.21,z+h-.03,z+h,c,{f:'flrbt'})};for(const[u,v]of CRT)crate(u,v);const q=[TB[2][0]+1.65,TB[2][1]];crate(q[0],q[1],.43);crate(q[0]+.02,q[1]+.03,.42,.43,0xa5805a);T.ball(q[0],.95,-q[1],.13,0x8a9a5a,{n:8,m:5});T.r(q[0]+.02,q[1],1.06,1.1,.012,0x7a6a3a,{n:4});
  // numbers on the posts, the notice, nests with a board under each, string left from the last time
  for(let i=0;i<=4;i++)for(const[v,n]of[[v0+.04,i+1],[v1-.26,i+6]]){const Q=tool(pen,{u:post(i),v,du:1,dv:0,nu:0,nv:-1},y);const t=String(n);Q.text(-Q.textW(.02,t)/2,1.62,.006,.02,t,PA);Q.box(-.06,.05,1.5,1.51,.002,.005,0xb8a88a,{f:'f'})}
  {const Q=tool(pen,{u:post(3)+.0,v:v1-.27,du:1,dv:0,nu:0,nv:-1},y);card(Q,-.24,1.0,.003,.48,.42,['SECOND','SATURDAY','NO DOGS'])}
  for(const[i,v,c]of[[2,lv-1.3,0x7fa0b0],[1,lv+1.4,0xc98a5a],[3,lv+.6,0x8aa070]]){const u=post(i);T.b(u-.17,u+.17,v-.17,v+.17,2.5,2.525,c,{f:'flrbtu'});for(const e of[-.13,.13])T.l([u+e,v,2.52],[u+e,v,2.86],.008,IR);T.r(u,v,2.7,2.86,.05,0x8a7458,{n:7,r2:.11})}
  for(let i=0;i<11;i++){const a=i/11,b=(i+1)/11,h=x=>2.72-Math.sin(x*3.1416)*.22;T.l([lerp(post(0),post(2),a),v0+.3,h(a)],[lerp(post(0),post(2),b),v0+.3,h(b)],.004,0xd8c49a);if(i%4!==3){const x=lerp(post(0),post(2),(a+b)/2),z=h((a+b)/2),k=[CR,PA,BL,YE][i%4];for(const n of[1,-1])pen.flat([[x-.1,v0+.3+n*-.004,y+z],[x+.1,v0+.3+n*-.004,y+z],[x+.02,v0+.3+n*-.004,y+z-.2]],[0,-n,0],mix(k,.9))}}
  T.l([post(4)-.1,v1-.4,.02],[post(4)-.18,v1-.25,1.35],.014,PINE);T.b(post(4)-.26,post(4)+.02,v1-.52,v1-.4,0,.12,0xb08a4a,{f:'flrbt'});
  for(const l of o.lamps){const[u,v]=s.to(l.x,l.z);T.r(u,v,2.5,2.62,.17,0x5a6a5a,{n:8,r2:.05});T.r(u,v,2.46,2.51,.045,0xfff0cc,{n:6,g:0xffd9a0,under:1});T.r(u,v,2.62,4.4,.007,IR,{n:4,cap:0})}
  return{G:outside(pen),show:d=>d<80}});
 land_(s)}

/* ====================================================================== the crossroads: the carousel under its cloth ====================================================================== */
const CAR=site('b901.0');if(CAR&&CAR.P.at&&CAR.P.at.length===4){const s=CAR,[cu,cv,R,y]=s.P.at,X=s.X,Z=s.Z,FL=y+.4,K12=cos(15),RW=R*.95,front=mod(s.ang(0,-1)),PN=Math.floor(front/30),M0=PN*30+15,DW_=.68,DH=2.1,at=(a,r)=>[X+cos(a)*r,Z+sin(a)*r],rel=(a,r)=>[cos(a)*r,sin(a)*r];
 const side=r=>a=>r/cos(mod(a)%30-15),deck=side(R*K12),wall=side(RW*K12);
 // the canvas from outside, all but the piece that lifts (asked for by towns.js)
 W.CLOTH=()=>{};s.on=0;s.fall=0;s.turn=0;s.vel=0;s.far=250;
 s.make.push(K=>{const pen=I.RP({ux:1,uz:0,at:(a,b)=>[X+a,Z-b]},{lamps:[],wins:[]}),c=0x7f8a72,a0=y+.4,a1=y+2.7,rr=h=>lerp(.97,.93,(h-a0)/(a1-a0))*R,Q=(m,t0,t1,h0,h1,c,o=0)=>{const A=[cos(m-15),sin(m-15)],B=[cos(m+15),sin(m+15)],q=(t,h)=>{const g=rr(h)+o;return[lerp(A[0],B[0],t)*g,-lerp(A[1],B[1],t)*g,h]};pen.flat([q(t0,h0),q(t1,h0),q(t1,h1),q(t0,h1)],[cos(m),-sin(m),0],c)};
  for(let i=0;i<12;i++){const m=i*30+15,k=mix(c,[.94,1.02,.98][i%3]);Q(m,0,1,a1,y+3.04,k);if(i!==PN)for(let j=0;j<3;j++)Q(m,0,1,lerp(a0,a1,j/3),lerp(a0,a1,(j+1)/3),mix(k,.93+j*.035));else{const w=DW_/(2*R*.95*sin(15));Q(m,0,.5-w,a0,a1,k);Q(m,.5+w,1,a0,a1,k);Q(m,.5-w,.5+w,a0+DH,a1,k)}Q(m,-.012,.012,a0,a1,0x5a5a4a,.02);if(i!==PN)for(const h of[.75,1.5])Q(m,0,1,a0+h,a0+h+.02,0x6a745f,.012)}
  return{G:outside(pen),cast:1,show:(d,x,q)=>{const k=1-s.fall,Y=y+3.02;q.matrix.makeScale(1,Math.max(.02,k),1).setPosition(0,Y*(1-Math.max(.02,k)),0);q.matrixWorldNeedsUpdate=true;return s.fall<1&&d<250}}});
 // what you walk into
 const beam=(a,r,hx,hz,y0,y1,o,off=0)=>{const p=at(a,r);return s.add(ob(p[0]-sin(a)*off,p[1]+cos(a)*off,hx,hz,-sin(a),cos(a),y0,y1,o))};
 for(let i=0;i<12;i++){const m=i*30+15,h=RW*sin(15)+.04;if(i!==PN){beam(m,RW*K12+.05,h,.05,y-1,FL+2.32).cloth=1;continue}for(const e of[-1,1])beam(m,RW*K12+.05,(h-DW_)/2,.05,y-1,FL+2.32,undefined,e*(DW_+(h-DW_)/2)).cloth=1;beam(m,RW*K12+.05,DW_,.05,FL+DH,FL+2.32).cloth=1}
 for(let i=0;i<6;i++)beam(i*30+15,0,4.6,1.1,FL+2.45+.0,FL+5,undefined);
 beam(M0,R*K12+.24,.75,.3,y-1,y+.2,NC);s.add(Object.assign(rod(X,Z,1.2,y,FL+4),{}));
 s.h=(x,z,yy)=>{const dx=x-X,dz=z-Z,r=hyp(dx,dz);if(r>R||yy<FL-.02||yy>FL+3.4)return null;return r<deck(Math.atan2(dz,dx)/RAD)-.02?FL:null};
 // the horses: three rings of them, all going the same way. One pole has nobody on it
 const RG=[[2.05,6],[3.12,10],[4.17,14]],HS=[];RG.forEach(([r,n],k)=>{for(let i=0;i<n;i++)HS.push({a:M0+(i+.5)*360/n,r,k,i,n:HS.length,up:.2+.17*(1+Math.sin(HS.length*2.4+k))})});const GONE=HS[6+10+10],WHITE=HS[6+10+2],GOLD=HS[6+10+13];WHITE.up=.24;GOLD.up=.22;
 for(const h of HS){if(h===GONE){const p=at(h.a,h.r);s.add(Object.assign(rod(p[0],p[1],.07,FL-1,FL+3),NC)).cloth=1;continue}h.o=beam(h.a,h.r,.5,.13,FL-1,FL+h.up+1.0,NC);h.o.cloth=1}
 const lamp0=lampAt_(at(M0+22,1.5),FL+1.75,.95,4.6),CARR=room(s,'carousel','Under the cloth',{x0:X-4,x1:X+4,z0:Z-4,z1:Z+4,turn:3,lamps:[lamp0],wins:Array.from({length:12},(_,i)=>{const p=at(i*30+15,RW*K12-.35);return{x:p[0],z:p[1],y:FL+1.7,a:i===PN?1.7:.34}}),inn:(x,yy,z)=>{if(s.on)return false;const dx=x-X,dz=z-Z,r=hyp(dx,dz);return r<R&&yy>FL-.15&&yy<FL+4.2&&r<wall(Math.atan2(dz,dx)/RAD)+.02}});
 const lk=(a,r,t,q=1.1,h=FL)=>{const p=at(a,r);W.LOOKS.push({x:p[0],z:p[1],y:h,t,r:q,off:()=>s.on})};
 lk(M0-11,R+.6,["The cloth's laced down all the way round, except here. Here somebody has only tucked it in.","THIRTY HORSES. The three's been painted over something else."],1.2,land(...at(M0-11,R+.6))+W.F0);
 lk(M0,1.55,["A handle, and a rag hung over it. The wood's gone dark where a hand goes.","Three turns are marked on the floor in chalk, and then there's an arrow that means keep going."],1);
 lk(GONE.a,GONE.r,["A pole, and no horse. There are two clean marks where she goes.","There's a paper tag on the pole. BACK SOON. It's this year's writing."],1);
 lk(WHITE.a,WHITE.r+.1,["A white one, and whoever painted her eye didn't do the lid. She looks at the gap in the cloth.","Somebody has left her half a biscuit."],.85);
 lk(GOLD.a,GOLD.r,["One gold ear. The other one's gold underneath, if you look where it's chipped.","Her saddle's more worn than the rest. On one side."],.85);
 lk(M0+90,1.75,["The panels round the middle are every place the painter had been: a sea, a hill, a sea.","In one of the mirrors you can only see horses."],1);
 lk(M0+180,3.65,["All of them have a number on the girth, and the numbers go round in no order at all.","Eleven's next to four. They must get on."],.8);
 // you can get up on a few of them
 const OLD=new Set([GOLD,HS[16+5],HS[6+7],HS[2]]),HST=HS.filter(h=>h!==GONE);for(const h of HST){const p=at(h.a,h.r);h.seat={id:'horse'+h.n,x:p[0]+sin(h.a)*.06,z:p[1]-cos(h.a)*.06,y:OLD.has(h)?FL:-99,h:h.up+1.02,f:(h.a+90)*RAD};W.SEATS.push(h.seat)}
 // how it goes on a fair day: round for a while, slower, and still, so that people can get off and on. bob: how far a horse is up just now
 const bob=(h,t)=>s.vel>0||s.lift?.13*Math.sin(s.turn*RAD*3.4+h.n%4*1.571)*(s.lift||0):0,ang=h=>h.a+s.turn;s.bob=bob;s.ang2=ang;s.lift=0;s.rid=new Map();
 const dyn=L=>{const o=L.filter(q=>!q.cloth);for(const h of HST)o.push(h.o2);return o};for(const h of HST)h.o2=Object.assign({},h.o);s.dyn=dyn;
 W.STEPS.push((w,dt)=>{const p=w.p,d=hyp(p.x-X,p.z-Z);if(d>330){s.on=s.fall=fairOn(w);if(!s.on)return}else{const want=fairOn(w);if(want!==s.on&&(d>R+1.5||w.t<2)){s.on=want;s.slow=d<90}s.fall=s.slow?clamp(s.fall+(s.on?1:-1)*dt/4.5,0,1):s.on}
  if(s.on!==s.was2){s.was2=s.on;if(!s.on){s.turn=0;s.vel=0;s.lift=0;for(const h of HST){const q=at(h.a,h.r);Object.assign(h.seat,{x:q[0]+sin(h.a)*.06,z:q[1]-cos(h.a)*.06,y:OLD.has(h)?FL:-99,h:h.up+1.02,f:(h.a+90)*RAD})}}}
  if(!s.on)return;const late=(w.hour%24)>22.45||!fairOn(w),u=w.t%112,go=!late&&u<82?1:0;s.go=go;s.vel+=clamp(go*25-s.vel,-dt*4.2,dt*3.2);s.lift+=clamp((s.vel>1?1:0)-s.lift,-dt*.4,dt*.4);const da=s.vel*dt;s.turn=(s.turn+da)%3600;
  for(const[k,a]of s.rid)if(a.dead)s.rid.delete(k);const near_=d<14,r=d;if(near_){for(const h of HST){const a=ang(h),q=at(a,h.r),b=bob(h);Object.assign(h.o2,{x:q[0],z:q[1],c:-sin(a),s:cos(a)});h.o2.y1=FL+h.up+1+b;if(h.seat)Object.assign(h.seat,{x:q[0]+sin(a)*.06,z:q[1]-cos(a)*.06,y:s.rid.has(h.n)?-99:FL,h:h.up+1.02+b,f:(a+90)*RAD})}
   const st=p.sit&&/^horse/.test(p.sit.id||'')?HST.find(h=>'horse'+h.n===p.sit.id):null;
   if(st){const q=st.seat,a=ang(st),o=at(a,st.r+.42);p.x=q.x;p.z=q.z;p.y=p.vis=FL;p.f=wr(p.f+da*RAD);Object.assign(p.sit,{x:q.x,z:q.z,y:FL,h:q.h,f:q.f,bx:o[0],bz:o[1]})}
   else if(r<R&&p.on&&Math.abs(p.y-FL)<.35&&!p.ride){const c=Math.cos(da*RAD),e=Math.sin(da*RAD),dx=p.x-X,dz=p.z-Z;p.x=X+dx*c-dz*e;p.z=Z+dx*e+dz*c;p.f=wr(p.f+da*RAD)}}});
 const wr=a=>{while(a>Math.PI)a-=Math.PI*2;while(a<-Math.PI)a+=Math.PI*2;return a};
 const mid=3.645,walk=(a,b)=>{const o=[],n=Math.ceil(Math.abs(b-a)/14);for(let i=1;i<n;i++)o.push(rel(lerp(a,b,i/n),mid));return o};
 if(root.OUT)root.OUT([X,Z],[{name:'Ansel Ford',hours:[13.4,15.5],look:{style:'short',old:1,glasses:1,top:0x5f7a4a,legs:0x5a4a40,skin:0xb97c56},own:1,at:[[...rel(M0,1.72),rel(M0,0),{k:'handle',pose:'work',stay:35,y:FL}],[...rel(M0+HS[17].a-M0-0,mid),rel(HS[17].a,5),{k:'pole',pose:'work',stay:45,y:FL,via:[rel(M0,2.6),rel(M0,mid),...walk(M0,HS[17].a)]}]],
  hello:["Watch your knees. They've all got one leg out.","I heard the cloth. I thought, that's either a visitor or the wind, and the wind doesn't wipe its feet."],again:["Mind the pole."],
  now:{handle:["It isn't September. I'm only keeping the grease company.","Round she goes, and round she goes, and that's a quarter."],pole:["Oil, rag. Oil, rag. This one drips on me on purpose.","I say good afternoon to all of them, and it takes a while, so I start at the door."]},
  self:["You get used to them all looking past you. I was in the post office for a time, it's the same."],bye:["Tuck it in after you, or we'll have swallows."]}]);
 if(root.OUT){const FD=w=>W.MK&&W.MK.fair(w)&&w.hour%24<22.4,ride=(n,v)=>{const h=HS[n];return Object.assign({on:FD,at:[[cos(h.a)*h.r,sin(h.a)*h.r,h.a+90,{k:'horse',sit:h.up+1.0,y:FL,stay:999}]],move:(w,a,dt)=>{const t=w.p,q=at(ang(h),h.r);s.rid.set(h.n,a);a.x=q[0]+sin(ang(h))*.06;a.z=q[1]-cos(ang(h))*.06;a.y=FL+bob(h)*1;a.sp=0;a.sit=1;a.spot=a.id+'@horse';a.f=wr((ang(h)+90)*RAD);a.look=a.talk?Math.atan2(t.z-a.z,t.x-a.x):null}},v)};
  root.OUT([X,Z],[{name:'Ansel Ford',hours:[13,22.4],on:FD,look:{style:'short',old:1,glasses:1,top:0xb0483a,legs:0x5a4a40,skin:0xb97c56,scarf:0xe0b04a},at:[[...rel(M0-34,R+1.0),rel(M0-34,0),{k:'lever',stay:60,y:land(...at(M0-34,R+1))+W.F0}],[...rel(M0+30,R+1.3),rel(M0+30,0),{k:'watch',stay:30,y:land(...at(M0+30,R+1.3))+W.F0,via:[rel(M0,R+1.7)]}]],
   hello:["Wait for it to stop. It does stop. People don't believe me.","Somebody on the council can't count months. It's September if they say it is."],again:["The white one's free. She's nearly always free, and nobody knows why.","Hold the pole, not the ears."],now:{lever:["You don't stop her. You ask her, and she thinks about it, and it takes one more time round.","I took nine swallows out of the roof this morning, in my hat."],watch:["I count thirty go by. I still count thirty."]},self:["All year I keep them greased for this. And then I hardly look, I'm looking at the people."],bye:["Round she goes."]},
   ride(3,{name:'Wren Applewhite',hours:[13.5,19.6],look:{kid:.62,style:'tail',top:0xe0b04a},hello:["I'm not getting off!"],again:["Still not getting off!"],now:{horse:["I can see our car. Now I can't. Now I can."]},self:["This one's called Eleven, because of the eleven."],bye:["WHEEE. That's what you say."]}),
   ride(9,{who:'A big man on a small horse',hours:[14,20.5],look:{style:'beard',top:0x4f6f8f,h:1.1},hello:["My daughter was on it. She got off."],again:["I paid for the whole go."],now:{horse:["Knees. It's all knees, this."]},self:["I drive the milk truck. This is much smoother."],bye:["See you in a minute. Literally."]}),
   ride(19,{name:'Augusta Rayburn',hours:[16,18.8],look:{old:1,style:'short',top:0x5a5a78,legs:0x4f6f8f,cap:0xb0584a,h:1},hello:["Don't tell the feed mill you saw me."],again:["There's the feed mill. Look away."],now:{horse:["I only came to post a letter."]},self:["I had on a red coat the first time. I remember the coat. I can't remember the horse."],bye:["Post office. That's where I am."]}),
   ride(24,{who:'A girl facing the wrong way',hours:[15,21],look:{style:'afro',top:0xd9607f,skin:0x8a5a42},hello:["You see everyone twice this way."],again:["You're getting smaller. It's nice."],now:{horse:["He's right behind me and he's trying to think of something to say. He's had four times round."]},self:["I like leaving. I like it better than the other thing."],bye:["Bye, bye, bye, bye."]}),
   ride(25,{who:'A boy who is thinking',hours:[15,21],look:{style:'short',top:0x35506b,h:1.02},hello:["What do you say to somebody's face when it's going backward?"],again:["I nearly had it. Then we went past the toffee."],now:{horse:["\"Nice horse.\" No."]},self:["I was going to say my name. But that's how everyone starts."],bye:["Wish me. Never mind."]}),
   ride(28,{name:'Pilar and the baby',hours:[13.2,17.6],look:{style:'long',top:0x8a9a5a},hello:["He's asleep. It's the only thing that does it. We've been on since two."],again:["Shh. Round again."],now:{horse:["The man stopped charging me after the sixth."]},self:["At home I walk him round the table. It isn't the same without the music."],bye:["Shh."]})])}
 const build=(K,OP)=>{const pen=I.RP(OP?{ux:1,uz:0,at:(a,b)=>[a,-b]}:{ux:1,uz:0,at:(a,b)=>[X+a,Z-b]},OP?{lamps:[],wins:[]}:CARR),MK_={h:[]},vn=()=>pen.G.p.length/3,{flat}=pen,P=(a,r,h)=>[cos(a)*r,-sin(a)*r,h],frame=(a,g)=>({u:cos(a)*g,v:-sin(a)*g,du:-sin(a),dv:-cos(a),nu:-cos(a),nv:sin(a)}),M=tool(pen,{u:0,v:0,du:1,dv:0,nu:0,nv:-1},FL,5),pt=(a,r,h)=>[cos(a)*r,h,sin(a)*r];
  const ring=(a,b,r0,r1,h,ny,c,k=1)=>{const f=(r,q)=>typeof r==='function'?r(q):r;flat([P(a,f(r0,a),h),P(b,f(r0,b),h),P(b,f(r1,b),h),P(a,f(r1,a),h)],[0,0,ny],c,k)};
  // boards, laid like slices of a cake
  for(let i=0;i<48;i++){const a=i*7.5,c=j=>mix(0x9a7654,.9+((i*5+j*3)%5)*.035);for(const[r0,r1,j]of[[1.0,2.0,1],[2.0,3.1,2],[3.1,4.1,3],[4.1,wall,4]])ring(a,a+7.5,r0,r1,FL+.004,1,c(j),j===4?.92:1)}
  // three chalk turns at the handle
  for(let j=0;j<3;j++)for(let i=0;i<5;i++)ring(M0-26+j*17+i*2.4,M0-26+j*17+i*2.4+1.7,1.42+i*.02,1.455+i*.02,FL+.008,1,0xf0ece0);
  const g0=pen.G.c.length;MK_.cloth=vn();// from here to g1 it's the cloth
  // the cloth from inside, with the light coming through it, brighter along the seams
  const CL=[0xa3a987,0x9da482,0xa8ad8c],sA=RW*sin(15);for(let i=0;i<12;i++){const m=i*30+15,F=frame(m,RW*K12-.02),H=i===PN?[[-DW_,DW_,FL-1,FL+DH]]:[],w=sA-.004;wallH(pen,F,-w,w,FL,FL+2.34,H,(a,h)=>mix(CL[i%3],1.1+.25*clamp((h-FL)/2,0,1)),.68,.6);
   const Q=tool(pen,F,FL),e=i===(PN+3)%12?.034:i%5===2?.02:.009;Q.face([[-w-.0,.05,.004],[-w+e,.05,.004],[-w+e*.6,2.3,.004],[-w,2.3,.004]],[0,0,1],0xfff8e0,2.6);if(i!==PN)Q.face([[-w,0,.004],[w,0,.004],[w,.016,.004],[-w,.016,.004]],[0,0,1],0xfff4d8,2.2);for(const h of[.74,1.5])for(const[p,q]of i===PN?[[-w,-DW_],[DW_,w]]:[[-w,w]])Q.face([[p,h,.003],[q,h,.003],[q,h+.02,.003],[p,h+.02,.003]],[0,0,1],0x848c6e,1);
   if(i===(PN+4)%12){Q.box(-.4,-.1,.9,1.2,.004,.012,0x8f976f,{f:'ft'})}Q.bar([-w,0,.04],[-w,2.34,.04],.028,0x6a5a48)}
  MK_.roof=vn();
  // the roof over it, in its two colors, and the ribs
  const top=r=>4.6-2.25*r/(R+.4)-.03;for(let i=0;i<12;i++){const a=i*30,b=a+30,c=i%2?0xb87a6a:0xd6ceb6;for(const[r0,r1]of[[1.0,2.3],[2.3,3.6],[3.6,5.05]]){const V=q=>r=>P(q,r,FL+top(r));flat([V(a)(r0),V(b)(r0),V(b)(r1),V(a)(r1)],[-cos(a+15)*.3,sin(a+15)*.3,-1],c,1.45)}M.bar(pt(a,1.0,top(1)-.06),pt(a,5.0,top(5)-.06),.04,0xe2d6b8);for(const r of[1.9,2.6,3.3,4.0,4.6])M.ball(cos(a)*r,top(r)-.13,sin(a)*r,.035,[0xe8dcc0,0xc9503f,0xe0b04a][(i+r*10|0)%3],{n:5,m:3})}
  const g1=pen.G.c.length;MK_.top=vn();
  // the boards round the top: a picture, a glass, a picture
  for(let i=0;i<12;i++){const m=i*30+15,F=frame(m,4.86*K12),Q=tool(pen,F,FL),w=4.86*sin(15),c=[CR,0x3f7a7a,YE][i%3];Q.box(-w,w,2.13,2.62,-.02,.03,c,{f:'fu'});Q.box(-w,w,2.1,2.15,-.03,.05,BR,{f:'fu'});Q.box(-.3,.3,2.24,2.54,.03,.036,i%2?0xc9d8d8:0xf0e6cc,{f:'f'});if(!(i%2)){Q.box(-.28,.28,2.26,2.36,.036,.038,[0x5f8aa0,0x8a9a5a,0x5f8aa0,0xc9a868,0x5f8aa0,0x6f8a72][i/2|0],{f:'f'});Q.ball(.12,2.46,.036,.035,YE,{n:7,m:3})}for(const e of[-1,1])Q.ball(e*(w-.2),2.38,.03,.05,BR,{n:6,m:3});Q.box(-w-.02,-w+.05,2.08,2.66,-.0,.06,BR,{f:'flru'})}
  // the middle: eight sides, a cornice, mirrors and places
  for(let i=0;i<8;i++){const m=M0+i*45,g=1.12*cos(22.5),w=1.12*sin(22.5),Q=tool(pen,frame(m+180,-g),FL,3+i),c=[0xe6d8b8,0xd9c8a4][i%2];Q.box(-w,w,0,.5,0,.02,CR,{f:'f'});Q.box(-w,w,.5,2.75,0,.018,c,{f:'f'});Q.box(-w,w,.48,.54,0,.05,BR,{f:'ftu'});Q.box(-w-.03,w+.03,2.75,2.9,-.0,.12,BR,{f:'ftu'});Q.box(-w,w,2.9,top(1.1)+.02,-.02,.0,0x3f7a7a,{f:'f'});
   if(i===0){Q.box(-.3,.3,.62,1.9,.018,.03,0x5a4636,{f:'flrt'});Q.box(-.27,.27,.65,1.87,.03,.036,0x8a6244,{f:'f'});Q.cyl(0,.1,1.02,1.12,.045,IR,{n:7,under:1});Q.box(-.05,.05,1.02,1.12,.03,.12,IR,{f:'flrtu'});Q.bar([0,1.07,.15],[.24,1.27,.17],.02,IR);Q.bar([.24,1.27,.15],[.24,1.27,.33],.024,0x6a4a30);Q.box(.17,.31,1.0,1.29,.21,.215,0xd8d2c0,{f:'fb'})}
   else if(i%2){Q.box(-.3,.3,.75,2.2,.018,.03,BR,{f:'flrtu'});Q.box(-.26,.26,.79,2.16,.03,.034,0xb9cccf,{f:'f'});Q.face([[-.2,1.0,.036],[-.12,1.0,.036],[.14,2.0,.036],[.06,2.0,.036]],[0,0,1],0xdbe8e8,1)}
   else{Q.box(-.3,.3,.85,1.9,.018,.03,BR,{f:'flrtu'});Q.box(-.26,.26,.89,1.86,.03,.033,[0,0xa9cbd6,0,0,0xe8c9a0,0,0xa9c0d0][i]||0xa9cbd6,{f:'f'});if(i===4){Q.face([[-.26,.89,.036],[.26,.89,.036],[.26,1.2,.036],[.02,1.5,.036],[-.26,1.15,.036]],[0,0,1],0x7f9a62);Q.ball(.12,1.64,.034,.05,0xf0b060,{n:8,m:3})}else{Q.box(-.26,.26,.89,1.28,.033,.036,i===2?0x4f7f93:0x5a8a9a,{f:'f'});for(let j=0;j<4;j++)Q.box(-.22+j*.12,-.14+j*.12,.98+j%2*.12,.99+j%2*.12,.036,.038,0xdfe8e8,{f:'f'});if(i===2)Q.face([[-.06,1.28,.038],[.1,1.28,.038],[-.04,1.62,.038]],[0,0,1],0xf4efe0)}}
   Q.box(-.012,.012,.0,.0,0,0,c,{f:''})}
  // the horses
  const COAT=[0xe9e0cc,0x8a5a3a,0x4a3c36,0xc9a070,0xd9cfc0,0xa87a54,0x6a5a56],SAD=[CR,0x3f7a7a,YE,0x5f5a8a,0x6f8a4a],MN=[0xf4efe0,0x2f2826,0xe0c890,0x5a3a28];
  for(const h of HS){const Q=tool(pen,frame(h.a,h.r),FL,h.n+2);Q.cyl(0,0,0,top(h.r)-.02,.02,BR,{n:5,cap:0});Q.cyl(0,0,0,.03,.06,BR,{n:7});if(h===GONE){for(const x of[-.2,.2])Q.box(x-.05,x+.05,.004,.008,-.05,.05,0xc9a47c,{f:'t'});Q.box(.02,.17,1.25,1.34,-.004,.004,PA,{f:'fb'});Q.text(.035,1.275,.006,.0062,'BACK SOON',0x7a4a3a);continue}
   const v0_=vn(),w=h===WHITE,g=h===GOLD,c=w?0xf4f0e6:g?0xc08a5a:COAT[(h.n*3+h.k)%7],mn=w?0xe6dfd0:MN[(h.n*2+h.k)%4],sd=g?CR:SAD[(h.n*3)%5],u=h.up,d=mix(c,.86);
   Q.box(-.4,.36,u+.5,u+.8,-.125,.125,c,{f:'flrbtu'});Q.box(-.46,-.3,u+.54,u+.84,-.115,.115,c,{f:'flrbtu'});Q.box(.26,.42,u+.52,u+.86,-.11,.11,c,{f:'flrbtu'});Q.bar([.32,u+.76,0],[.52,u+1.14,0],.085,c);Q.bar([.47,u+1.2,0],[.72,u+1.0,0],.066,c);Q.bar([.68,u+1.04,0],[.75,u+.98,0],.05,mix(c,.8));
   for(const e of[-1,1]){Q.bar([.5,u+1.22,e*.05],[.49,u+1.34,e*.06],.02,g&&e<0?0xf0c040:g?0xb0905a:c);Q.box(.575,.605,u+1.12,u+1.15,e*.0665-.004,e*.0665+.004,w?0x2a3a4a:0x2a2422,{f:'fb'})}
   for(let j=0;j<5;j++){const t=j/4,x=.24+t*.22,yy=u+.88+t*.36;Q.box(x-.05,x+.05,yy-.07,yy+.07,-.03,.03,j%2?mn:mix(mn,.9),{f:'flrbt'})}Q.bar([-.45,u+.78,0],[-.6,u+.66,0],.045,mn);Q.bar([-.6,u+.68,0],[-.62,u+.38,0],.04,mn);
   for(const[x,e,kx,ky,fx,fy]of h.n%2?[[.32,-1,.5,.42,.4,.2],[.32,1,.42,.3,.56,.12],[-.36,-1,-.3,.3,-.5,.08],[-.36,1,-.42,.28,-.6,.1]]:[[.32,-1,.54,.46,.52,.24],[.32,1,.5,.44,.42,.26],[-.36,-1,-.44,.28,-.62,.12],[-.36,1,-.36,.28,-.52,.06]]){Q.bar([x,u+.54,e*.08],[kx,u+ky,e*.08],.04,c);Q.bar([kx,u+ky,e*.08],[fx,u+fy,e*.08],.03,d);Q.box(fx-.035,fx+.035,u+fy-.04,u+fy+.01,e*.08-.032,e*.08+.032,0x4a3a30,{f:'flrbtu'})}
   Q.box(-.2,.16,u+.8,u+.83,-.14,.14,mix(sd,1.15),{f:'flrbt'});Q.box(-.2,.16,u+.58,u+.82,-.137,.137,mix(sd,1.15),{f:'fblr'});Q.box(-.15,.11,u+.83,u+.87,-.09,.09,g?0x8a5a44:sd,{f:'flrbt'});Q.box(-.19,-.13,u+.83,u+.95,-.09,.09,sd,{f:'flrbt'});Q.box(.07,.12,u+.83,u+.92,-.03,.03,sd,{f:'flrbt'});Q.box(.24,.28,u+.49,u+.88,-.128,.128,BR,{f:'fbt'});Q.bar([.55,u+1.1,.07],[.14,u+.9,.06],.007,0x3a2a22);Q.bar([.55,u+1.1,-.07],[.14,u+.9,-.06],.007,0x3a2a22);
   {const t=String([7,19,2,30,11,4,23,16,1,28,9,14,21,5,26,12,3,18,24,8,29,13,6,20,25,10,17,22,15,27][h.n]);Q.text(-.02-Q.textW(.016,t)/2,u+.655,.141,.016,t,PA)}
   if(w)Q.box(.66,.7,u+1.065,u+1.08,-.03,.03,0xd9a860,{f:'flrbt'});MK_.h.push([v0_,vn(),h.n%4])}
  MK_.bits=vn();
  // a lamp on a nail, a tin of oil, a rag, steps for small ones, and a broom
  {const p=at(M0+22,1.32);M.r;M.bar(pt(M0+22,1.1,1.95),pt(M0+22,1.5,1.95),.012,IR);const[a,,b]=pt(M0+22,1.5,0);M.cyl(a,b,1.88,1.94,.05,IR,{n:7,r2:.015});M.cyl(a,b,1.7,1.88,.045,0xf6e2b0,{n:7,g:0xc99a50,cap:0});M.cyl(a,b,1.66,1.7,.055,IR,{n:7,under:1})}
  {const[a,,b]=pt(M0-24,1.38,0);M.cyl(a,b,0,.17,.07,0x5f7a4a,{n:8,r2:.06});M.cyl(a,b,.17,.2,.02,IR,{n:5});M.bar([a,.18,b],[a+.09,.26,b+.04],.007,IR)}
  {const Q=tool(pen,frame(M0+38,RW*K12-.08),FL);Q.box(-.25,.25,.16,.2,.02,.26,PINE,{f:'flrbtu'});for(const x of[-.23,.19])Q.box(x,x+.04,0,.16,.04,.24,PINE,{f:'flrb'});Q.bar([.55,.05,.2],[.6,1.45,.03],.014,PINE);Q.box(.42,.68,0,.12,.14,.26,0xb08a4a,{f:'flrbt'})}
  if(OP)return Object.assign(MK_,{G:outside(pen),end:vn()});
  for(let i=0;i<pen.G.c.length;i++)if(i<g0||i>=g1)pen.G.c[i]*=.7;
  return{G:pen.G,show:(d,x)=>!s.on&&(x.in===CARR||s.o>.004||d<9)}};s.make.push(K=>build(K,0));
 // on a fair day: the same thing without its cloth, in pieces that go round and up and down, and bulbs
 const cut=(G,R_)=>{const o={p:[],n:[],c:[],g:[],q:[]},m=new Map();for(const[a,b]of R_)for(let i=a;i<b;i++){m.set(i,o.p.length/3);for(const k of['p','n','c','g'])for(let j=0;j<3;j++)o[k].push(G[k][i*3+j])}for(let i=0;i<G.q.length;i+=3){const a=m.get(G.q[i]);if(a!==undefined)o.q.push(a,m.get(G.q[i+1]),m.get(G.q[i+2]))}return o};
 const openUp=(K,grp)=>{const b=build(K,1),m=K.mat(true),ml=K.mat(true),g=K.node(grp,X,0,Z),spin=K.node(g),mesh=(G,p,mm=m)=>{const q=new K.THREE.Mesh(K.toGeo(G,1),mm);q.castShadow=true;p.add(q);return q},hs=b.h.slice().sort((p,q)=>p[0]-q[0]),R_=[[0,b.cloth]];let at_=b.top;for(const[a,e]of hs){R_.push([at_,a]);at_=e}R_.push([at_,b.bits]);mesh(cut(b.G,R_),spin);mesh(cut(b.G,[[b.roof,b.top]]),g);const H4=[0,1,2,3].map(k=>{const n=K.node(spin);mesh(cut(b.G,hs.filter(q=>q[2]===k)),n);return n});
  // the bulbs: round the edge of the roof, standing still, and round the boards, going round
  const bulbs=(n,r,h,c,p)=>p.add(K.part(ml,G=>{for(let i=0;i<n;i++){const a=i*360/n;K.tb(G,h-.035,h+.035,.035,.035,.03,.03,c,{x:cos(a)*r,z:sin(a)*r,glow:c})}},false));bulbs(36,side(5.55)(15)*.965,FL+2.33,0xffe2a0,g);bulbs(24,4.72,FL+2.1,0xffc070,spin);
  const fr=K.node(g);fr.add(K.part(m,G=>{for(let i=0;i<12;i++){const a=i*30;K.tb(G,FL,FL+2.42,.035,.035,.03,.03,0xf1e8d2,{x:cos(a)*(R*.955),z:sin(a)*(R*.955)})}}));
  return{g,spin,H4,m,ml}};let OPN=null;
 s.make.push(K=>{const pen=I.RP({ux:1,uz:0,at:(a,b)=>[X+a,Z-b]},{lamps:[],wins:[]}),F={u:cos(M0)*R*K12,v:-sin(M0)*R*K12,du:sin(M0),dv:cos(M0),nu:cos(M0),nv:-sin(M0)},Q=tool(pen,F,y);Q.box(-.75,.75,-.4,.2,0,.54,0xa8845c,{f:'flrt'});for(const z of[.18,.36])Q.box(-.75,.75,.2,.203,z-.008,z+.008,0x7a5a3c,{f:'t'});const V=tool(pen,Object.assign({},F,{u:cos(M0)*(R*.957*K12),v:-sin(M0)*(R*.957*K12)}),FL);for(const e of[-1,1])V.box(e*(DW_+.03)-.03,e*(DW_+.03)+.03,0,DH+.05,-.0,.05,0x6a5a48,{f:'flrt'});card(V,-1.2,1.35,.06,.42,.3,['THIRTY','HORSES'],0xe6dcc0,0x8a3a30);return{G:outside(pen),show:d=>d<70}});
 // the flap: it's drawn aside as you come up to it, and falls to behind you
 s.o=0;W.STEPS.push((w,dt)=>{const p=w.p;if(Math.abs(p.x-X)>30||Math.abs(p.z-Z)>30){s.o=0;return}const q=at(M0,R*.95*K12),d=hyp(p.x-q[0],p.z-q[1]),want=d<1.55&&!p.ride&&Math.abs(p.y-y)<1.6?1:0;if(want&&!s.was)w.ev.push({k:'cloth',x:q[0],y,z:q[1]});s.was=want;s.o+=clamp(want-s.o,-dt*1.1,dt*2.6)});
 s.live=(K,grp)=>{const m=[K.mat(true),K.mat(true)],r=R*.96*K12,p=at(M0,r),n=K.node(grp,p[0],FL+DH+.02,p[1]),k=K.node(n);n.rotation.y=(90-M0)*RAD;
  const G2=(z,c)=>K.part(m[z>0?0:1],G=>{K.tb(G,-DH-.0,0,DW_+.05,.008,DW_+.05,.008,c,{z:z*.012});for(const h of[-.6,-1.35])K.tb(G,h,h+.02,DW_+.05,.003,DW_+.05,.003,mix(c,.86),{z:z*.023});K.tb(G,-DH-.02,-DH+.07,DW_+.055,.012,DW_+.055,.012,mix(c,.8),{z:z*.014})});k.add(G2(1,0x7f8a72));k.add(G2(-1,0xa3a987));
  return(w,t,dt,d)=>{if(s.on&&!OPN&&d<140)OPN=openUp(K,grp);if(OPN){OPN.g.visible=!!s.on;if(s.on){OPN.spin.rotation.y=-s.turn*RAD;OPN.H4.forEach((q,i)=>q.position.y=bob({n:i}));K.litBy(OPN.m,X+R*.5,FL+.3,Z);K.litBy(OPN.ml,X,FL+1.4,Z);if(K.night()>.05){const u=OPN.m.userData.u;if(u&&u.uCL){const k=K.night()*.55;u.uCL.value.r+=k;u.uCL.value.g+=k*.78;u.uCL.value.b+=k*.45}}}}n.visible=d<90&&!s.on;if(!n.visible)return;const e=s.o*s.o*(3-2*s.o);const f=lerp(1,.17,e);k.scale.set(f,1,1+e*7);k.position.set((DW_+.05)*(1-f),0,e*.05);k.rotation.x=-(1-e)*.02*(1+Math.sin(t*1.3)*Math.sin(t*.7));K.litBy(m[0],X+cos(M0)*(R+.4),y,Z+sin(M0)*(R+.4));K.litBy(m[1],X+cos(M0)*(R-.7),FL+.2,Z+sin(M0)*(R-.7))}};
 s.eye=[beam(M0,RW*K12+.05,DW_,.06,FL-1,FL+DH)];s.S.pop();s.eyeOn=()=>s.o<.6;s.M0=M0;s.HS=HS;s.FL=FL;s.R_=R;land_(s)}

/* ====================================================================== the crossroads: the fairground ====================================================================== */
const FAIR=site('b902.0');if(FAIR&&FAIR.P.ring){const s=FAIR,[cu,cv,rx,ry]=s.P.ring,ST=s.P.stand,BT=s.P.booths||[],gy=s.gnd,D=.85,out=s.low={lamps:[],wins:[]};
 // the ring: three barrels to go round, a rake somebody means to come back to
 const RB=[[cu-rx*.4,cv+ry*.52],[cu+rx*.4,cv+ry*.52],[cu,cv-ry*.42]];for(const[u,v]of RB){const y=gy(u,v);s.add(Object.assign(rod(...s.at(u,v),.32,y-1,y+.92),NC))}
 s.look(RB[2][0],RB[2][1]-.4,gy(...RB[2]),["Three barrels to go round, and a dent in each one at the height of a knee.","The paint says OLIVES."],1.2);s.look(cu+rx*.1,cv+ry*.45,gy(cu+rx*.1,cv+ry*.45),["The sand's been raked in one long line that goes round and round to the middle.","Then somebody walked straight out across it. Small boots."],1.3);
 const AI=ST?[ST[0]+1.6,ST[1]-2.8]:[];if(ST){const[a,b,v0,n,y]=ST,w=(b-a);for(const u of AI)for(let i=0;i<n;i++)s.sol(u,u+1.1,v0+(i-1)*D+.45,v0+i*D,y+.4*i-.9,y+.4*i+.2,NC);for(let i=0;i<n;i++)for(let k=0;k<4;k++){const u=lerp(a+1,b-1,k/3)+(i%2?.35:-.2);s.seat('s'+i+k,u,v0+i*D+.2,y+.4*i,.4,0,-1)}
  s.look(a+w*.22,v0+2*D+.45,y+1.2,["Names all along the plank, cut with the same knife. Bess. Bess R. Bess and Tom. Tom.","And one long straight line, where somebody was waiting for something to start."],1.1);s.look(a+w*.62,v0+1*D+.45,y+.8,["A program from September, sat on. HEAVY HORSES, 2. LIGHT HORSES, 3. DOGS WHO LOOK LIKE THEIR OWNERS, 3.30.","In pencil next to the dogs: \"robbed\"."],1.1);s.look(a+w*.86,v0+3*D+.45,y+1.6,["From the top row you get the ring, the booths, the road, and the elevator standing over all of it like somebody's uncle.","There's a cushion up here, tied on with string."],1.1);
  for(let i=0;i<3;i++)s.sol(a-.4,b+.4,v0-1+i*1.5,v0+.5+i*1.5,y+4.75+i*.28,y+5.2+i*.28)}
 // four booths. x along the front from its left as you stand before it, z toward you
 const BO=BT.map(([bu,bv,by,i,c])=>{const f=by+.06,open=i%2===1,nm=['HOOPS','TINS','TOFFEE','GUESS'][i],bx=(x0,x1,z0,z1,y0,y1,o)=>s.sol(bu-z1,bu-z0,bv-x1,bv-x0,by+y0,by+y1,o),p=(x,z)=>s.at(bu-z,bv-x);
  bx(-1.2,1.2,-1.1,1.1,-1,.06,NC);for(const e of[-1,1])bx(e>0?1.12:-1.2,e>0?1.2:-1.12,-1.1,1.1,-1,2.35);bx(-1.2,-.98,-1.1,-1.02,-1,2.35);bx(-.1,1.2,-1.1,-1.02,-1,2.35);bx(-.98,-.1,-1.1,-1.02,2.0,2.35);bx(-1.2,1.2,1.0,1.1,-1,1.0,open?NC:undefined);bx(-1.2,1.2,1.0,1.1,open?1.95:1.0,2.35);bx(-1.4,1.4,-1.2,1.2,2.35,2.5);
  const w=[{x:p(-.54,-1.15)[0],z:p(-.54,-1.15)[1],y:f+1.1,a:1.5}];if(open)for(const x of[-.55,.55])w.push({x:p(x,1.15)[0],z:p(x,1.15)[1],y:f+1.4,a:1.3});
  const r=room(s,'booth'+(i+1),'Booth '+(i+1),{x0:0,x1:0,z0:0,z1:0,turn:3,lamps:[],wins:w,inn:(x,y,z)=>{if(y<by-.3||y>by+2.4)return false;const[u,v]=s.to(x,z);return Math.abs(v-bv)<1.13&&u>bu-1.03&&u<bu+1.05}});for(const k of['x','z']){const q=p(0,0)[k==='x'?0:1];r[k+'0']=q-.8;r[k+'1']=q+.8}
  const lk=(x,z,t,q=.95)=>{const e=p(x,z);W.LOOKS.push({x:e[0],z:e[1],y:f,t,r:q})};
  lk(.55,.2,[["Pegs on a board, with numbers. The hundred has a bend in it, downwards.","Three plaster dogs, the same dog, on the shelf. \"DO NOT GIVE THE DOGS\", it says, on the back of the counter."],["Six tins, and they've been put up ready. The bottom middle one weighs about as much as a boot.","The balls are socks. One of them's still got its name in it. R. LUNDY."],["A copper pan with last year's toffee in the seam. A marble slab. A tray of sticks, sharpened, all one length.","There's one apple. It's never coming off that slab."],["A chair hung from a spring, and a dial with the numbers scraped off.","HOW MANY BEANS. The jar's still full. Under it, a list, and one of them wrote \"some\"."]][i]);
  bx(...[[.72,1.12,-.95,.55,.06,.95],[.72,1.12,-.95,.55,.06,1.0],[.62,1.12,-.95,.35,.06,.92],[.3,1.1,-.9,-.15,.06,.55]][i],NC);
  return{bu,bv,by,f,i,c,open,nm,r}});
 for(const UP of[0,1])s.make.push(K=>{const pen=I.RP(s.B,out),{flat}=pen,T=T0(pen,0,21);
  // sand, a hand deep, over whatever the ground does there
  const N=20,RR=[0,.2,.4,.6,.8,.99],pt=(a,k)=>{const u=cu+cos(a)*rx*k,v=cv+sin(a)*ry*k;return[u,v,gy(u,v)+.095-(k>.9?.06:0)]};for(let i=0;i<N;i++)for(let j=0;j+1<RR.length;j++){const a=i*360/N,b=a+360/N,q=[pt(a,RR[j]),pt(b,RR[j]),pt(b,RR[j+1]),pt(a,RR[j+1])];flat(j?q:q.slice(1).concat([]),[0,0,1],mix(0xcba878,.95+((i*3+j*5)%4)*.02))}
  for(let i=0;i<150;i++){const a=i*13.1,k=.95-i*.0058,p=pt(a,k),q=pt(a+13.1,k-.0058),w=.045,n=[(q[1]-p[1]),-(q[0]-p[0])],l=hyp(...n)||1;if(i>=38&&i%27===0)continue;flat([[p[0],p[1],p[2]+.012],[q[0],q[1],q[2]+.012],[q[0]+n[0]/l*w,q[1]+n[1]/l*w,q[2]+.012],[p[0]+n[0]/l*w,p[1]+n[1]/l*w,p[2]+.012]],[0,0,1],0xb08f62)}
  for(let i=0;i<14;i++){const k=i/13,u=cu+rx*.1+Math.sin(i*1.7)*.08+(i%2?.12:-.12),v=lerp(cv+ry*.4,cv-ry*.93,k),y=gy(u,v)+.09;T.b(u-.05,u+.05,v-.11,v+.11,y,y+.003,0x9a7a52,{f:'t'})}
  RB.forEach(([u,v],i)=>{const y=gy(u,v)+.05,c=[0x4f7f93,YE,0xb5483c][i];T.r(u,v,y,y+.3,.29,c,{n:10,r2:.32,cap:0});T.r(u,v,y+.3,y+.6,.32,PA,{n:10,cap:0});T.r(u,v,y+.6,y+.9,.32,c,{n:10,r2:.29,t:mix(c,.8)});for(const h of[.29,.59])T.r(u,v,y+h,y+h+.03,.33,IRL,{n:10,cap:0})});
  if(ST){const[a,b,v0,n,y]=ST;for(let i=0;i<n;i++){const t=y+.4*(i+1),v=v0+i*D;for(const e of[.02,.3])T.b(a,b,v+e,v+e+.24,t,t+.028,mix(i%2?0xc8a880:0xb89870,1+(e>.1?.03:0)),{f:'ft'});T.b(a,b,v-.012,v,t-.4,t-.36,0x7a5a3c,{f:'f'});for(let k=0;k<7;k++){const u=lerp(a+.05,b-.1,k/6);T.b(u,u+.05,v-.01,v,t-.36,t,0x8a6a48,{f:'f'})}for(const u of AI)T.b(u,u+1.1,v-.4,v,t-.4,t-.2,0xa8845c,{f:'flrt'});const Q=tool(pen,{u:a+.3,v:v-.002,du:1,dv:0,nu:0,nv:-1},t-.26);Q.text(0,0,.004,.022,'ABCD'[i],PA)}
   const sl=u=>v=>y+4.6+.8*(v-v0+1)/(n*D+1.3)-.1;for(let i=0;i<=6;i++){const u=lerp(a+.1,b-.1,i/6),h=sl(u);T.l([u,v0-.9,h(v0-.9)],[u,v0+n*D+.2,h(v0+n*D+.2)],.05,0xe2d8c4)}for(const v of[v0+.1,v0+1.7])T.l([a,v,sl(0)(v)-.07],[b,v,sl(0)(v)-.07],.04,0xe2d8c4);
   // what got left: a program, a cushion, a jar, one glove
   const w=b-a;T.b(a+w*.62-.12,a+w*.62+.1,v0+D+.36,v0+D+.66,y+.83,y+.84,PA,{f:'flrt'});T.b(a+w*.62-.08,a+w*.62+.06,v0+D+.42,v0+D+.48,y+.84,y+.842,CR,{f:'t'});T.b(a+w*.86-.2,a+w*.86+.2,v0+3*D+.08,v0+3*D+.46,y+1.63,y+1.72,0x7a5a8a,{f:'flrbt',t:0x8a6a9a});T.b(a+w*.86-.21,a+w*.86+.21,v0+3*D+.25,v0+3*D+.27,y+1.63,y+1.724,PA,{f:'fbt'});T.r(a+w*.36,v0+.6,y+.43,y+.57,.045,0xbfd4d4,{n:7});T.b(a+w*.1,a+w*.1+.12,v0+2*D+.5,v0+2*D+.6,y+1.23,y+1.26,0x4f6f8f,{f:'flrbt'});
   for(let k=0;k<9;k++){const x=a+w*.22-.6+k*.14,Q=tool(pen,{u:x,v:v0+2*D-.002,du:1,dv:0,nu:0,nv:-1},y+1.0);Q.bar([0,0,.003],[.05,.1+k%3*.03,.003],.004,0x6a4a30);Q.bar([.05,.1,.003],[.09,.02,.003],.004,0x6a4a30)}}
  // the booths from outside
  for(const o of BO){const Q=tool(pen,{u:o.bu,v:o.bv,du:0,dv:-1,nu:-1,nv:0},o.by,9+o.i),c=o.c,d=mix(c,.84),B=(x0,x1,y0,y1,z0,z1,f)=>Q.box(x0,x1,y0,y1,z0,z1,c,{f});
   B(-1.2,1.2,0,.98,1.0,1.1,'f');B(-1.2,1.2,1.95,2.3,1.0,1.1,'f');for(const e of[-1,1]){const x=e>0?1.12:-1.2;B(x,x+.08,0,2.3,-1.1,1.1,e>0?'r':'l');B(x,x+.08,.98,1.95,1.0,1.1,(o.open||UP)?'flr':'f')}B(-1.2,-.98,0,2.3,-1.1,-1.02,'b');B(-.1,1.2,0,2.3,-1.1,-1.02,'b');B(-.98,-.1,2.0,2.3,-1.1,-1.02,'bu');for(const[x,n]of[[-.98,1],[-.1,-1]])Q.face([[x,0,-1.1],[x,0,-1.0],[x,2,-1.0],[x,2,-1.1]],[n,0,0],d);
   for(let k=1;k<8;k++){const x=-1.2+k*.3;Q.box(x-.008,x+.008,0,.9,1.1,1.104,d,{f:'f'});for(const s_ of[-1,1])Q.box(s_*1.2-(s_<0?.004:0),s_*1.2+(s_>0?.004:0),0,2.25,-1.1+k*.27-.008,-1.1+k*.27+.008,d,{f:s_>0?'r':'l'});if(x<-1||x>-.05)Q.box(x-.008,x+.008,0,2.25,-1.104,-1.1,d,{f:'b'})}
   Q.box(-1.22,1.22,.95,1.0,1.0,1.42,PA,{f:'flrtu'});for(const x of[-1,.92])Q.bar([x+.04,.62,1.1],[x+.04,.95,1.38],.025,PA);
   if((o.open||UP)){Q.box(-1.1,1.1,.03,.9,1.14,1.17,0x8a7a62,{f:'flrt'});for(const h of[.2,.7])Q.box(-1.1,1.1,h,h+.05,1.17,1.18,0x6f604c,{f:'ft'})}else{Q.box(-1.12,1.12,1.0,1.95,1.03,1.07,0x8a7a62,{f:'f'});for(const h of[1.15,1.75])Q.box(-1.1,1.1,h,h+.05,1.07,1.085,0x6f604c,{f:'ftu'});Q.box(-.07,.07,1.38,1.5,1.07,1.1,IR,{f:'flrtu'})}
   // the name of it on a board, its number on the side
   Q.box(-.85,.85,2.34,2.7,1.44,1.48,PA,{f:'flrtb'});for(const x of[-.6,.56])Q.box(x,x+.04,2.2,2.4,1.4,1.44,0xe2d8c4,{f:'flrb'});Q.text(-Q.textW(.042,o.nm)/2,2.41,1.486,.042,o.nm,mix(c,.75));Q.face([[-1.21,1.3,-.55],[-1.21,1.3,-.35],[-1.21,1.6,-.35],[-1.21,1.6,-.55]],[-1,0,0],PA);
   for(let k=0;k<5;k++){const x=-1.35+k*.54,co=k%2?PA:c;Q.face([[x,2.2,1.5],[x+.54,2.2,1.5],[x+.54,2.75,-1.2],[x,2.75,-1.2]],[0,1,.2],co);Q.face([[x,2.18,1.5],[x+.54,2.18,1.5],[x+.54,2.73,-1.2],[x,2.73,-1.2]],[0,-1,-.2],mix(co,.8));Q.face([[x,2.2,1.5],[x+.54,2.2,1.5],[x+.27,1.98,1.5]],[0,0,1],co);Q.face([[x,2.2,1.495],[x+.54,2.2,1.495],[x+.27,1.98,1.495]],[0,0,-1],mix(co,.8))}for(const e of[-1,1]){Q.face([[e*1.2,2.3,1.1],[e*1.2,2.3,-1.1],[e*1.2,2.73,-1.1],[e*1.2,2.28,1.1]],[e,0,0],c)}Q.face([[-1.2,2.3,-1.1],[1.2,2.3,-1.1],[1.2,2.73,-1.1],[-1.2,2.73,-1.1]],[0,0,-1],c);
   // the door stands back against the wall, the padlock hung open on its hasp; a step
   Q.box(-.08,.78,.08,1.98,-1.16,-1.12,mix(c,.72),{f:'flrbt'});for(const h of[.4,1.6])Q.box(-.06,.76,h,h+.08,-1.18,-1.16,mix(c,.6),{f:'fbtu'});Q.box(.66,.74,1.0,1.1,-1.21,-1.18,BR,{f:'flrbtu'});Q.box(-1.0,-.08,0,.03,-1.4,-1.1,0xa8845c,{f:'flrbt'})}
  return{G:outside(pen),cast:0,show:(d,x)=>d<90&&UP===fairOn(x.w)}});
 for(const UP of[0,1])for(const o of BO)if(!UP||!o.open)s.make.push(K=>{const pen=I.RP(s.B,o.r),Q=tool(pen,{u:o.bu,v:o.bv,du:0,dv:-1,nu:-1,nv:0},o.by,31+o.i),y=o.by,c=mix(o.c,.55+.35),IN=[-1.12,1.12,-1.02,1.0],wc=(k=1)=>(a,h)=>mix(0xb89a74,(.92+((a*3.3|0)%3+3)%3*.04)*k);
  sheet(pen,o.bu-1.0,o.bu+1.02,o.bv-1.12,o.bv+1.12,o.f+.002,1,.5,.18,boards(0x9a7a58));
  wallH(pen,{u:o.bu,v:o.bv+1.12,du:1,dv:0,nu:0,nv:-1},-1.0,1.02,y,y+2.45,[],wc(),.34,.8);wallH(pen,{u:o.bu,v:o.bv-1.12,du:1,dv:0,nu:0,nv:1},-1.0,1.02,y,y+2.45,[],wc(),.34,.8);
  wallH(pen,{u:o.bu+1.02,v:o.bv,du:0,dv:-1,nu:-1,nv:0},-1.12,1.12,y,y+2.6,[[-.98,-.1,y,y+2]],wc(),.34,.8);wallH(pen,{u:o.bu-1.0,v:o.bv,du:0,dv:-1,nu:1,nv:0},-1.12,1.12,y,y+2.35,(o.open||UP)?[[-1.12,1.12,y+1,y+1.95]]:[],wc(.96),.34,.8);
  for(let k=0;k<5;k++)Q.face([[-1.12+k*.448,2.27,1.0],[-.672+k*.448,2.27,1.0],[-.672+k*.448,2.68,-1.02],[-1.12+k*.448,2.68,-1.02]],[0,-1,-.2],k%2?0xe2d8c0:c,.95);Q.box(-1.12,1.12,.96,1.0,.72,1.0,PINE,{f:'btu'});Q.box(-1.12,1.12,.45,.48,.76,1.0,0x9a7a56,{f:'btu'});
  if(!(o.open||UP)){Q.box(-1.12,1.12,1.93,1.945,.99,.995,0xfff4d8,{f:'b'});for(const h of[1.2,1.75])Q.box(-1.1,1.1,h,h+.07,.94,.99,0x8a6a48,{f:'btu'})}
  const S=(x0,x1,z0,z1,h,co=PINE)=>{Q.box(x0,x1,h-.04,h,z0,z1,co,{f:'flrbtu'})},leg=(x0,x1,z0,z1,h)=>{for(const x of[x0,x1-.05])for(const z of[z0,z1-.05])Q.box(x,x+.05,.06,h,z,z+.05,0x7a5a3c,{f:'flrb'})};
  const dog=(x,h,z)=>{Q.box(x-.05,x+.05,h,h+.12,z-.07,z+.05,0xf0e8dc,{f:'flrbt'});Q.box(x-.045,x+.045,h+.12,h+.21,z-.05,z+.06,0xf0e8dc,{f:'flrbt'});for(const e of[-1,1])Q.box(x+e*.05-.012,x+e*.05+.012,h+.1,h+.2,z-.02,z+.03,0x5a3a2a,{f:'flrb'});Q.box(x-.012,x+.012,h+.15,h+.17,z+.06,z+.07,IR,{f:'flrt'})};
  // the right hand wall, as you come in at the back and look out, is where things are kept
  if(o.i===0){S(.74,1.12,-.95,.55,.95);leg(.74,1.12,-.95,.55,.91);S(.8,1.12,-.95,.55,.5);const F=tool(pen,{u:o.bu,v:o.bv-1.115,du:-1,dv:0,nu:0,nv:1},y);F.box(-.42,.78,1.12,2.0,0,.03,0x3f7a7a,{f:'flrtu'});for(let i=0;i<9;i++){const x=-.28+i%3*.46,h=1.26+(i/3|0)*.27;F.bar([x,h,.03],[x,h+(i===7?-.03:.03),.14],.013,PA);F.text(x+.05,h-.02,.033,.014,['10','20','10','30','5','30','50','100','50'][i],PA)}for(let j=0;j<4;j++)for(let i=0;i<8;i++){const a=i*45,b=a+45;Q.bar([.93+cos(a)*.11,.965+j*.024,.3+sin(a)*.11],[.93+cos(b)*.11,.965+j*.024,.3+sin(b)*.11],.011,[CR,YE,CR,BL][j])}for(let i=0;i<3;i++)dog(.94,.5,-.7+i*.32)}
  if(o.i===1){S(.74,1.12,-.95,.55,1.0);leg(.74,1.12,-.95,.55,.96);const tin=(z,h,co)=>{Q.cyl(.92,z,h,h+.15,.062,0xb8bcb8,{n:8});Q.cyl(.92,z,h+.03,h+.12,.064,co,{n:8,cap:0})};for(let i=0;i<3;i++)tin(-.5+i*.14,1.0,[CR,IRL,YE][i]);for(let i=0;i<2;i++)tin(-.43+i*.14,1.15,[BL,CR][i]);tin(-.36,1.3,YE);Q.cyl(.9,.25,1.0,1.14,.13,0xb8925a,{n:8,r2:.16,cap:0});for(let i=0;i<5;i++)Q.ball(.86+i%3*.07,1.13+(i/3|0)*.05,.2+i%2*.09,.055,[PA,BL,CR,GN,PA][i],{n:6,m:4});S(.8,1.12,-.95,.55,.5);for(let i=0;i<4;i++)Q.box(.86,1.06,.5,.62+i%2*.05,-.85+i*.3,-.65+i*.3,[CR,0x8a6a4a,BL,YE][i],{f:'flrbt'});Q.box(-1.12,-1.09,1.3,1.75,-.3,.3,0x3f4a44,{f:'r'})}
  if(o.i===2){S(.64,1.12,-.95,.35,.92,0xd4d0c8);leg(.64,1.12,-.95,.35,.88);Q.cyl(.88,-.62,.92,.95,.2,IR,{n:9});Q.cyl(.88,-.62,.95,1.14,.15,0xb8703a,{n:10,r2:.2,cap:0});Q.cyl(.88,-.62,.99,1.0,.16,0x8a4a20,{n:10});Q.bar([.88,1.13,-.43],[.88,1.2,-.14],.018,0x8a5a3a);Q.ball(.84,.985,.1,.06,0xa83a28,{n:7,m:4});Q.bar([.84,1.03,.1],[.86,1.2,.12],.008,PINE);Q.box(.7,1.04,.92,.95,-.24,-.06,PINE,{f:'flrbt'});for(let i=0;i<7;i++)Q.bar([.72,.96,-.23+i*.026],[1.02,.96,-.23+i*.026],.005,0xd8b88a);S(.72,1.12,-.95,.35,.4);for(let i=0;i<3;i++)Q.cyl(.94,-.75+i*.36,.4,.68,.11,[PA,BL,PA][i],{n:8});Q.cyl(-.85,.1,.06,.42,.2,0xb8b4aa,{n:9,cap:0});Q.box(-1.12,-1.1,1.35,1.75,-.25,.25,PA,{f:'r'})}
  if(o.i===3){Q.box(.55,.85,2.3,2.36,-.7,-.4,OAK,{f:'flrbu'});Q.cyl(.7,-.55,1.85,2.3,.05,IRL,{n:7,cap:0});Q.bar([.7,1.5,-.55],[.7,1.85,-.55],.012,IR);for(const[a,b]of[[-.3,-.28],[.3,-.28],[-.3,.28],[.3,.28]])Q.bar([.7,1.52,-.55],[.7+a*.95,.55,-.55+b],.007,IRL);Q.box(.42,.98,.5,.55,-.84,-.26,0x8a5a3a,{f:'flrbtu'});Q.box(.42,.98,.55,1.0,-.86,-.83,0x8a5a3a,{f:'flrbt'});
   const F=tool(pen,{u:o.bu,v:o.bv-1.115,du:-1,dv:0,nu:0,nv:1},y);for(let i=0;i<14;i++){const a=i*360/14,b=a+360/14;F.face([[.55,1.62,.02],[.55+cos(a)*.24,1.62+sin(a)*.24,.02],[.55+cos(b)*.24,1.62+sin(b)*.24,.02]],[0,0,1],PA);F.bar([.55+cos(a)*.24,1.62+sin(a)*.24,.02],[.55+cos(b)*.24,1.62+sin(b)*.24,.02],.018,BR)}F.bar([.55,1.62,.03],[.44,1.77,.03],.009,CR);F.box(.53,.57,1.6,1.64,.02,.04,IR,{f:'flrt'});
   Q.cyl(.55,.85,1.0,1.24,.085,0xc9b088,{n:9,g:0x0a0804});Q.cyl(.55,.85,1.24,1.27,.06,0x7a8a8a,{n:8});for(let i=0;i<9;i++)Q.box(.55+cos(i*40)*.086-.012,.55+cos(i*40)*.086+.012,1.03+i%4*.05,1.055+i%4*.05,.85+sin(i*40)*.086-.012,.85+sin(i*40)*.086+.012,[0x7a4a34,0xe8dcc0,0x5a4a40][i%3],{f:'flrb'});Q.box(.2,.42,1.0,1.008,.78,.96,PA,{f:'flrbt'})}
  // a stool that somebody sat on all day, three days running
  Q.cyl(-.6,.45,.5,.55,.16,0x8a5f3f,{n:8,under:1});for(let i=0;i<3;i++)Q.bar([-.6+cos(i*120)*.08,.5,.45+sin(i*120)*.08],[-.6+cos(i*120)*.16,.06,.45+sin(i*120)*.16],.015,0x7a5238);
  return{G:pen.G,show:(d,x)=>d<60&&(o.open||UP===fairOn(x.w))}});
 for(const o of BO){const p=s.at(o.bu-.45,o.bv+.6);s.add(Object.assign(rod(p[0],p[1],.15,o.by,o.by+.55),NC));W.SEATS.push({id:'booth'+o.i,x:p[0],z:p[1],y:o.f,h:.5,f:s.ang(-1,0)*RAD})}
 land_(s)}

/* ====================================================================== the crossroads: the water tower's ladder ====================================================================== */
// three flights round the outside of its legs, a landing on two corners, and a walk round the tank
const TWR=site('b906.0');if(TWR&&TWR.P.at&&TWR.P.at.length===5){const s=TWR,[cu,cv,r,y,H]=s.P.at,R3=H/3,E=3.3,NT=13,IN=2.5,OU=3.14,Y=y+H+.2,H1=(H+.2)/3,out=s.low={lamps:[lampAt_(s.at(cu-2.9,cv-2.7),Y+2.05,1.2,4.5)],wins:[]};
 // a flight: which way it goes, where along it begins and ends, from what height. Points as [along, across] turned to its side
 const FL=[{q:(a,b)=>[cu+b,cv+a],a0:-1.2,a1:1.95,y:y},{q:(a,b)=>[cu-a,cv+b],a0:-1.95,a1:1.95,y:y+H1},{q:(a,b)=>[cu-b,cv-a],a0:-1.95,a1:1.95,y:y+2*H1}];
 const box=(f,a,b,c,d,y0,y1,o)=>{const p=f.q(a,c),q=f.q(b,d);return s.sol(Math.min(p[0],q[0]),Math.max(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[1],q[1]),y0,y1,o)};
 for(const f of FL){const st=f.st=(f.a1-f.a0)/NT;for(let i=0;i<NT;i++)box(f,f.a0+i*st,f.a0+(i+1)*st+.02,IN,OU,f.y+(i+1)*H1/NT-.08,f.y+(i+1)*H1/NT,NC);for(const[c,d]of[[IN-.06,IN],[OU,OU+.06]])box(f,f.a0+(f===FL[0]?.1:0),f.a1,c,d,f.y,f.y+H1+2.1,NC)}
 const LD=[[cu,cv,1,1,y+H1],[cu,cv,-1,1,y+2*H1]];for(const[a,b,e,g,h]of LD){const q=(p0,p1,q0,q1,y0,y1,o)=>s.sol(Math.min(a+e*p0,a+e*p1),Math.max(a+e*p0,a+e*p1),Math.min(b+g*q0,b+g*q1),Math.max(b+g*q0,b+g*q1),y0,y1,o);q(1.93,OU+.06,1.93,OU+.06,h-.1,h,NC);q(OU,OU+.06,1.93,OU+.06,h,h+2.3,NC);q(1.93,OU+.06,OU,OU+.06,h,h+2.3,NC);q(1.87,1.93,1.87,IN,h,h+2.3,NC);q(1.87,IN,1.87,1.93,h,h+2.3,NC)}
 // the floor round the tank, open over the last flight
 const hv=[cv-1.95,cv+.85],hu=[cu-OU-.02,cu-IN+.02];for(const[a,b,c,d]of[[cu-E,cu+E,cv-E,hv[0]],[cu-E,cu+E,hv[1],cv+E],[hu[1],cu+E,hv[0],hv[1]],[cu-E,hu[0],hv[0],hv[1]]])s.sol(a,b,c,d,Y-.2,Y);
 s.add(rod(...s.at(cu,cv),r+.04,Y,Y+5));for(const[a,b,c,d]of[[-E,E,-E,-E+.08],[-E,E,E-.08,E],[-E,-E+.08,-E,E],[E-.08,E,-E,E]])s.sol(cu+a,cu+b,cv+c,cv+d,Y,Y+3,NC);s.sol(hu[0],hu[1],hv[1],hv[1]+.06,Y,Y+1.05,NC);
 {const t0=W.TURN;W.TURN=p=>(t0?t0(p):0)||(p.y>Y-.3&&Math.abs(p.x-s.X)<5&&Math.abs(p.z-s.Z)<5?4:0)}
 s.look(cu+2.82,cv-1.75,y,["DO NOT CLIMB. The chain's on the ground, and there's grass coming up through it.","Somebody has scratched \"why\" under the sign, and somebody else has scratched \"goats\"."],1.05);
 s.look(cu+2.9,cv+2.9,y+H1,["A boy's cap, on a nail. Next to it a line in chalk, and GOT TO HERE.","The date's been gone over twice, to make sure."],1);
 s.look(cu-1.2,cv+2.35,Y,["Names on the tank, in every kind of paint. The oldest ones are the lowest.","There's one heart that's been painted out, and then painted back in."],.95);
 const vw=(a,b,t)=>s.look(cu+a,cv+b,Y,t,.85);
 vw(-2.6,-2.85,["The shops from above. All that front, and then a flat roof like everybody else.","You can see who's going to meet whom at the corner, a good minute before they do."]);
 vw(2.85,1.9,["That way it's the elevator, taller than you even up here, and GOLDEN ROW on it as big as a house.","Pigeons go in at the top and nothing comes out."]);
 vw(.6,2.85,["Fields, and then more of them, and a road that gets thin and stops.","It doesn't stop. That's just as far as you can see it."]);
 vw(2.85,-1.6,["Nothing but backs from here. From the street they've all got such tidy fronts.","The hills behind look like furniture with a sheet over it."]);
 if(root.OUT)root.OUT([s.X,s.Z],[{name:'Josie Renfrew',hours:[[17.2,19.6]],look:{style:'tail',top:0xd98b3a,legs:0x4f6f8f,skin:0xc98f6a,hair:0x2b211d,h:.93,cap:0x3f6b66},own:1,at:[[...s.rel(cu+.3,cv+2.95),s.rel(cu+.3,cv+8),{k:'edge',sit:.12,y:Y,stay:200}]],
  hello:["Are you with the town? You don't look like you're with the town.","Keep down a bit. Not because of the wind. Because of my aunt."],again:["Four trucks. One had a piano in it."],now:{edge:["When the lights come on it goes along that street first, and then it jumps the road. I don't know who decides.","It's going round in there. The water. Put your back on it."]},self:["I say I'm at choir. There is a choir. It's Wednesdays."],bye:["If there's a boy down there, I'm not up here."]}]);
 s.make.push(K=>{const pen=I.RP(s.B,out),{flat}=pen,T=T0(pen,0,17),B=0x7a5a40,TR=0x6a6f70;
  for(const f of FL){const st=f.st,P=(a,b,h)=>[...f.q(a,b),h];for(let i=0;i<NT;i++){const h=f.y+(i+1)*H1/NT,p=f.q(f.a0+i*st,IN+.02),q=f.q(f.a0+(i+1)*st-.03,OU-.02);T.b(Math.min(p[0],q[0]),Math.max(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[1],q[1]),h-.035,h,i%4===1?mix(TR,1.12):TR,{f:'flrbtu'})}
   for(const b of[IN,OU]){T.l(P(f.a0,b,f.y+.12),P(f.a1,b,f.y+H1-.02),.045,IR);T.l(P(f.a0,b,f.y+1.1),P(f.a1,b,f.y+H1+.96),.022,IR);T.l(P(f.a0,b,f.y+.62),P(f.a1,b,f.y+H1+.5),.012,IR);for(let k=0;k<=4;k++){const a=lerp(f.a0,f.a1,k/4),h=f.y+H1*k/4;T.l(P(a,b,h),P(a,b,h+1.0),.018,IR)}}}
  for(const[a,b,e,g,h]of LD){const q=(p,o)=>[a+e*p,b+g*o],bx=(p0,p1,q0,q1,y0,y1,c,o)=>T.b(Math.min(a+e*p0,a+e*p1),Math.max(a+e*p0,a+e*p1),Math.min(b+g*q0,b+g*q1),Math.max(b+g*q0,b+g*q1),y0,y1,c,o);for(let k=0;k<5;k++)bx(1.93,OU+.06,1.93+k*.254,1.93+k*.254+.244,h-.07,h,mix(B,1.1+k%2*.08),{f:'flrbtu'});for(const z of[1.0,.52]){T.l([...q(OU+.03,1.93),h+z],[...q(OU+.03,OU+.03),h+z],.02,IR);T.l([...q(1.93,OU+.03),h+z],[...q(OU+.03,OU+.03),h+z],.02,IR)}T.l([...q(OU+.03,OU+.03),h],[...q(OU+.03,OU+.03),h+1.04],.028,IR);for(const w of[[OU,1.98],[1.98,OU]])T.l([...q(...w),h-.08],[...q(1.98,1.98),h-1.15],.04,0x6a5038)}
  // the floor up there: boards, the hole, the rail
  for(let i=0;i<22;i++){const u0=cu-E+i*2*E/22,u1=u0+2*E/22-.012,c=mix(0x9a7654,.9+((i*7)%5)*.045),L=u1>hu[0]&&u0<hu[1]?[[cv-E,hv[0]],[hv[1],cv+E]]:[[cv-E,cv+E]];for(const[a,b]of L){T.b(u0,u1,a,b,Y-.05,Y,c,{f:'fbt'});T.b(u0,u1,a,b,Y-.05,Y,mix(c,.7),{f:'u'})}}
  for(const w of[-E,-1.6,0,1.6,E-.14])T.b(cu-E,cu+E,cv+w,cv+w+.14,Y-.2,Y-.05,0x5a4230,w>-1.9&&w<.3?{f:'x'}:{f:'flrbu'});for(const w of[-1.6,0])T.b(hu[1],cu+E,cv+w,cv+w+.14,Y-.2,Y-.05,0x5a4230,{f:'flrbu'});for(const w of[-E,E-.1])T.b(cu+w,cu+w+.1,cv-E,cv+E,Y-.2,Y-.05,0x5a4230,{f:'flrbu'});T.b(hu[1],hu[1]+.06,hv[0],hv[1],Y-.2,Y,0x5a4230,{f:'flrbtu'});T.b(hu[0],hu[1],hv[1],hv[1]+.06,Y-.2,Y,0x5a4230,{f:'flrbtu'});
  for(const[a,b]of[[[-1,-1],[1,-1]],[[1,-1],[1,1]],[[1,1],[-1,1]],[[-1,1],[-1,-1]]]){const e=E-.05,p=[cu+a[0]*e,cv+a[1]*e],q=[cu+b[0]*e,cv+b[1]*e];for(const h of[1.04,.7,.36])T.l([...p,Y+h],[...q,Y+h],h>1?.028:.014,IR);for(let k=0;k<5;k++){const x=lerp(p[0],q[0],k/5),z=lerp(p[1],q[1],k/5);T.b(x-.025,x+.025,z-.025,z+.025,Y,Y+1.06,IR,{f:'flrbt'})}}
  T.l([hu[0],hv[1]+.03,Y+.98],[hu[1],hv[1]+.03,Y+.98],.022,IR);T.l([hu[1],hv[1]+.03,Y],[hu[1],hv[1]+.03,Y+1],.022,IR);
  // the sign, and the chain that used to go across
  {const Q=tool(pen,{u:cu+2.82,v:cv-1.28,du:1,dv:0,nu:0,nv:-1},y);Q.box(.36,.42,0,1.75,-.03,.03,IR,{f:'flrbt'});Q.box(.1,.68,1.15,1.6,.03,.045,PA,{f:'flrbt'});['DO NOT','CLIMB'].forEach((t,i)=>Q.text(.39-Q.textW(.02,t)/2,1.45-i*.14,.048,.02,t,CR));Q.text(.18,1.19,.048,.0075,'WHY  GOATS',0x6a6058);let p=[-.36,.7,0];for(let i=0;i<14;i++){const q=i<5?[-.36+i*.012,.7-(i+1)*.13,.02*i]:[-.3+(i-4)*.075,.03,.08+Math.sin(i*1.9)*.08];Q.bar(p,q,.011,i%2?IRL:IR);p=q}}
  // a cap on a nail, at the first landing; a line of chalk
  {const h=y+H1,Q=tool(pen,{u:cu+2.55,v:cv+OU+.0,du:1,dv:0,nu:0,nv:-1},h);Q.box(-.55,.5,.62,.98,-.02,.0,0x8a6a4a,{f:'flrbtu'});Q.ball(.3,.94,.06,.1,0xb0584a,{n:7,m:4,sy:.7});Q.box(.2,.4,.87,.89,.06,.2,0xb0584a,{f:'flrbtu'});Q.text(-.5,.72,.004,.012,'GOT TO HERE',0xf0ece0)}
  // names on the tank
  {const nm=[['ED',150,.35,0xc9503f],['MAY 4',128,.62,0x4f6f8f],['RUBY',104,.3,0xf4f0e4],['L + O',90,.06,0x3f6b46],['SLIM WAS HERE',60,.42,0x35373f],['SO WAS I',58,.24,0xc9503f],['OK',30,.9,0xe0b04a]];for(const[t,a,h,c]of nm){let x=a-8;for(const ch of t){const g=r*1.012,F={u:cu+cos(x)*g,v:cv+sin(x)*g,du:-sin(x),dv:cos(x),nu:cos(x),nv:sin(x)},Q=tool(pen,F,Y);if(ch!==' ')Q.text(0,1+h,.02,.024,ch,c);x+=(ch===' '?2:(C.glyph(ch).n+1)*.024/g/RAD)}}}
  // somebody's lunch tin, a lamp over the way down
  T.b(cu+1.0,cu+1.28,cv+2.75,cv+2.93,Y,Y+.17,0x5f7a4a,{f:'flrbt'});T.l([cu+1.02,cv+2.84,Y+.2],[cu+1.26,cv+2.84,Y+.2],.01,IR);{const l=[cu-2.9,cv-2.7];T.l([cu-E+.05,cv-E+.05,Y+1],[cu-E+.05,cv-E+.05,Y+2.3],.025,IR);T.l([cu-E+.05,cv-E+.05,Y+2.3],[l[0],l[1],Y+2.25],.018,IR);T.r(l[0],l[1],Y+2.1,Y+2.22,.13,GN,{n:8,r2:.04});T.r(l[0],l[1],Y+2.06,Y+2.11,.04,0xfff0cc,{n:6,g:0xffd9a0,under:1})}
  return{G:outside(pen),cast:1,show:d=>d<120}});
 land_(s)}

/* ---------- the sound of them ----------
   The pipe in the wash house, day and night; under the cloth the wind on the canvas, a rope, and now and then a horse against its pole; the pan of the scale; the flap */
let N1=null,tick=4,was=0,creak=6;const rnd=Math.random;
W.NOISE.push((w,dt,n,room_,K)=>{const p=w.p,dw=WASH&&WASH.water?hyp(p.x-WASH.X,p.z-WASH.Z,(p.y-WASH.P.at[4])*1.5):99,dc=CAR&&CAR.HS?hyp(p.x-CAR.X,p.z-CAR.Z):99,dh=HALL?hyp(p.x-HALL.X,p.z-HALL.Z):99;if(!N1&&dw>18&&dc>22)return;
 if(!N1){const loop=(buf,g,type,f,q)=>{const s=K.ac.createBufferSource();s.buffer=buf;s.loop=true;const b=K.filt(type,f,q,g);s.connect(b);s.start(0,rnd());return b};N1={hi:K.amp(0,K.out),lo:K.amp(0,K.out),cv:K.amp(0,K.out)};N1.hf=loop(K.white,N1.hi,'bandpass',1900,.7);N1.lf=loop(K.white,N1.lo,'bandpass',560,2.2);N1.cf=loop(K.noise,N1.cv,'lowpass',190,.9)}
 const to=(g,v,k=.3)=>g.gain.setTargetAtTime(v,n,k),k=Math.max(0,1-dw/17)**2,t=w.t,g=Math.max(0,Math.sin(t*.27)*.6+Math.sin(t*.71+1)*.4),inn=room_&&room_.id==='fair/carousel';
 to(N1.hi,.036*k*(.85+.15*Math.sin(t*3.1)));to(N1.lo,.05*k*(.8+.2*Math.sin(t*5.3)*Math.sin(t*2.1)));N1.lf.frequency.setTargetAtTime(540+110*Math.sin(t*4.7)+70*Math.sin(t*7.9),n,.06);to(N1.cv,inn?.05+.2*g:.03*Math.max(0,1-dc/14)*g,.5);
 if(dc<22&&CAR){const o=CAR.o>.5?1:0;if(o!==was){was=o;const a=K.amp(.8,K.out);K.puff(a,n,.14,.22,520);K.puff(a,n+.09,.07,.16,900)}
  tick-=dt;if(tick<0){tick=(inn?5:9)+rnd()*9;const v=inn?.05:.014*Math.max(0,1-dc/22),a=K.amp(1,K.out),f=[1568,1760,2093][rnd()*3|0];K.thud(a,n,f,v,.5);K.thud(a,n,f*2.76,v*.4,.22)}}
 if(inn||dh<9){creak-=dt;if(creak<0){creak=6+rnd()*10;const a=K.amp(inn?.5:.35,K.out),f=inn?300:420;for(let i=0;i<5;i++)K.thud(a,n+i*.05+rnd()*.02,f*(1+i*.05),.03,.05)}}});

/* the carousel's own tune, out of a box of pipes: it goes as fast as the horses go, and in the eleventh bar there's one pipe that does its own thing */
const TUNE='74 2 71 1 67 2 69 1 71 1 72 1 74 1 76 3 74 2 79 1 78 2 76 1 74 1 72 1 69 1 71 3 74 2 71 1 67 2 69 1 71 1 72 1 74 1 76 2 78 1 79 1 78 1 76 1 74 2 69 1 71 1 69 1 66 1 67 3 72 1.5 76 .5 79 1 79 2 76 1 71 1.5 74 .5 79 1 74 3 69 1 71 1 72 1 76 2 72 1 71 1 74 1 73 1 74 3 72 1.5 76 .5 79 1 81 2 79 1 71 1.5 74 .5 79 1 83 3 84 1 83 1 81 1 79 1 78 1 76 1 74 2 78 1 79 3'.split(' ').map(Number),CH='GGGCGDDGGGGCCGDGCCGGAADDCCGGCCDG',CN={G:[43,59,62],C:[48,60,64],D:[50,60,66],A:[45,60,64]};let mel=[],TB=0;for(let i=0;i<TUNE.length;i+=2){mel.push([TB,TUNE[i],TUNE[i+1]]);TB+=TUNE[i+1]}
let mu={t:0,b:0,i:0};W.NOISE.push((w,dt,n,room_,K)=>{const s=CAR;if(!s||!s.on||s.vel<4){mu.t=0;return}const p=w.p,d=hyp(p.x-s.X,p.z-s.Z);if(d>85){mu.t=0;return}if(!mu.t||mu.t<n-.4)mu.t=n+.06;const v=.055*Math.pow(1-d/88,1.7)*(room_?.35:1),bt=.35*25/Math.max(8,s.vel),hz=m=>440*2**((m-69)/12);
 const pipe=(m,t,l,g,ty,cents=0)=>{const e=K.amp(0,K.filt('lowpass',Math.max(700,3000-d*24),.4,K.out));e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v*g,t+.022);e.gain.setValueAtTime(v*g*.85,t+Math.max(.03,l-.05));e.gain.linearRampToValueAtTime(0,t+l);for(const q of[0,7]){const o=K.ac.createOscillator();o.type=ty;o.frequency.value=hz(m);o.detune.value=q+cents;o.connect(e);o.start(t);o.stop(t+l+.02)}};
 while(mu.t<n+.35){const b=mu.b%TB,bar=Math.floor(b/3),c=CN[CH[bar]];for(const[at,m,l]of mel)if(at>=b-1e-6&&at<b+.5-1e-6)pipe(m,mu.t+(at-b)*bt,l*bt*.92,1,'square',bar===10?-42:0);if(b%1<1e-6){const k=b%3;if(k===0){pipe(c[0],mu.t,bt*.8,1.1,'triangle')}else{pipe(c[1],mu.t,bt*.4,.42,'square');pipe(c[2],mu.t,bt*.4,.42,'square')}}mu.b+=.5;mu.t+=bt*.5}});
/* ---------- putting it up as you come near ---------- */
W.LIVE.push(K=>{I=W.INS;if(!I||!I.RP)return null;mix=I.mix;const{THREE,scene,cam}=K,mat=K.mat(false),L=Object.values(ALL).filter(s=>s.make.length||s.live);
 for(const s of L){s.grp=new THREE.Group();s.grp.visible=false;scene.add(s.grp);for(const r of s.R.concat(s.low||[])){for(const l of r.lamps)l.col=K.col(l.c);if(r.id)K.roomLamps[r.id]=r.lamps}}
 return(w,t,dt)=>{const c=cam.position;let hereP,hereC;for(const s of L){const d=hyp(c.x-s.X,c.z-s.Z);if(d>200){if(s.grp.visible){s.grp.visible=false}continue}
  const M=s.b.M&&s.b.M[0],up=!!(M&&M.visible)&&!K.sealed();s.grp.visible=up;if(!up)continue;
  if(!s.M){if(d>(s.far||110))continue;s.M=s.make.map(f=>{const o=f(K),m=new THREE.Mesh(K.toGeo(o.G),mat);m.matrixAutoUpdate=false;m.receiveShadow=!!o.G.i.length&&!o.G.i[0];m.castShadow=!!o.cast;s.grp.add(m);return{m,show:o.show}});if(s.live)s.run=s.live(K,s.grp)}
  if(hereP===undefined){hereP=W.room(w.p.x,w.p.y,w.p.z);hereC=W.room(c.x,c.y,c.z)}
  const x={in:hereP&&hereP.s===s?hereP:hereC,cam:hereC,w};for(const q of s.M)q.m.visible=!!q.show(d,x,q.m);if(s.run)s.run(w,t,dt,d,x)}}});
W.FAIR=ALL;
})(typeof window!=='undefined'?window:globalThis);
