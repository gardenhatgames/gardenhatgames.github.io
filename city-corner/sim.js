// Everything that moves: you, the people, the cars, the cat, the pigeons, the hour. No drawing here, so node can run it.
(function(root){
'use strict';
const W=root.WORLD||require('./looks.js');const {F0,F1,F2,N,SPOTS}=W;
const hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,wrap=a=>{a%=Math.PI*2;return a>Math.PI?a-Math.PI*2:a<-Math.PI?a+Math.PI*2:a};
const DT=1/60;
// how you move. The numbers to change first are walk and run.
const FEEL={walk:2.35,run:5.7,accel:13,stop:15,turn:11,jump:6.35,gUp:17,gDown:25,gCut:42,air:9,coyote:.1,buffer:.14,step:.42,r:.27,h:1.7};

/* ---------- what is solid ---------- */
const CELL=2,GRID=new Map();
function solid(L){for(const b of L){if(b.soft||b.far)continue;for(let i=Math.floor((b.x0-.4)/CELL);i<=Math.floor((b.x1+.4)/CELL);i++)for(let j=Math.floor((b.z0-.4)/CELL);j<=Math.floor((b.z1+.4)/CELL);j++){const k=i*4096+j;(GRID.get(k)||GRID.set(k,[]).get(k)).push(b)}}}
solid(W.BOX);
const NONE=[],near=(x,z)=>GRID.get(Math.floor(x/CELL)*4096+Math.floor(z/CELL))||NONE;
/* Ground that isn't boxes. W.LANDS holds stretches of it: {has(x,z), h(x,z) the height of the ground, near(x,z) a list of things standing there that are solid}.
   Such a thing is {x,z,hx,hz,c,s,y0,y1}: half sizes, and the cosine and sine of the way it's turned; or {x,z,r,y0,y1}, something round */
const LANDS=W.LANDS=W.LANDS||[];
const inOB=(o,x,z,r)=>{const dx=x-o.x,dz=z-o.z;if(o.r!==undefined)return dx*dx+dz*dz<(o.r+r)*(o.r+r);const u=dx*o.c+dz*o.s,v=dz*o.c-dx*o.s;return u>-o.hx-r&&u<o.hx+r&&v>-o.hz-r&&v<o.hz+r};
// the highest thing under your feet that a step can reach
function floorAt(x,z,y,r=.12,extra){let t=-9,who=null;for(const L of LANDS)if(L.has(x,z)){const h=L.h(x,z,y);if(h!==null&&h>t&&h<=y+.25)t=h;for(const o of L.near(x,z))if(o.y1<=y&&o.y1>t&&inOB(o,x,z,r)){t=o.y1;who=null}}for(const b of near(x,z))if(x>b.x0-r&&x<b.x1+r&&z>b.z0-r&&z<b.z1+r&&b.y1<=y&&b.y1>t){t=b.y1;who=b}
 if(extra)for(const b of extra)for(const q of b.parts)if(q.y1<=y&&q.y1>t&&x>q.x0-r&&x<q.x1+r&&z>q.z0-r&&z<q.z1+r&&(q.hx===undefined||inOB(q,x,z,r))){t=q.y1;who=b}
 // a slit in the ground, narrower than a foot: you don't fall through it
 if(t<-8&&extra!==0&&W.wet(x,z)===null)for(const[a,c]of[[.4,0],[0,.4],[.3,.3],[.3,-.3],[.7,0],[0,.7],[.5,.5],[.5,-.5]]){const p=floorAt(x+a,z+c,y,r,0).y,q=floorAt(x-a,z-c,y,r,0).y;if(p>y-4&&q>y-4){t=Math.min(p,q);break}}
 return{y:t,b:who}}
// how high the open ground lies here; null indoors, on built ground and over water
function groundAt(x,z,y){for(const L of LANDS)if(L.ground&&L.has(x,z)){const h=L.h(x,z,y);if(h!==null)return h}return null}
// ground that rises like a wall is one, and on a slope too steep to stand on you slip back down
function steep(p,ox,oz,dt){if(p.inn)return;const top=p.on?FEEL.step+.06:.5;let g=groundAt(p.x,p.z,p.y);if(g===null)return;
 if(g>p.y+top){const X=p.x,Z=p.z,a=groundAt(X,oz,p.y),b=groundAt(ox,Z,p.y);if(a!==null&&a<=p.y+top){p.z=oz;p.vz=0;g=a}else if(b!==null&&b<=p.y+top){p.x=ox;p.vx=0;g=b}else{p.x=ox;p.z=oz;p.vx*=.3;p.vz*=.3;return}}
 if(!p.on||Math.abs(g-p.y)>.3)return;const q=(x,z)=>{const h=groundAt(x,z,p.y);return h===null?g:h},gx=(q(p.x+1.5,p.z)-q(p.x-1.5,p.z))/3,gz=(q(p.x,p.z+1.5)-q(p.x,p.z-1.5))/3,k=hyp(gx,gz);if(k<1)return;
 const nx=gx/k,nz=gz/k;if(q(p.x+nx*1.2,p.z+nz*1.2)-g<1.05||g-q(p.x-nx*1.2,p.z-nz*1.2)<1.05)return;const u=p.vx*nx+p.vz*nz,v=Math.min(4,1.2+(k-1)*8);if(u>-v){p.vx-=nx*(u+v)*Math.min(1,dt*9);p.vz-=nz*(u+v)*Math.min(1,dt*9)}}
// how far the camera can back away before a wall is in the way
function sight(ox,oy,oz,dx,dy,dz,max,pad=.16){let best=max;const X=ox+dx*max,Z=oz+dz*max,done=new Set();for(let i=Math.floor((Math.min(ox,X)-.3)/CELL);i<=Math.floor((Math.max(ox,X)+.3)/CELL);i++)for(let j=Math.floor((Math.min(oz,Z)-.3)/CELL);j<=Math.floor((Math.max(oz,Z)+.3)/CELL);j++)for(const b of GRID.get(i*4096+j)||NONE){if(b.nocam||done.has(b))continue;done.add(b);let t0=0,t1=best;
  for(const[o,d,a,c]of[[ox,dx,b.x0-pad,b.x1+pad],[oy,dy,b.y0-pad,b.y1+pad],[oz,dz,b.z0-pad,b.z1+pad]]){if(Math.abs(d)<1e-6){if(o<a||o>c){t0=9e9;break}}else{let p=(a-o)/d,q=(c-o)/d;if(p>q)[p,q]=[q,p];if(p>t0)t0=p;if(q<t1)t1=q;if(t0>t1)break}}
  if(t0<=t1&&t0<best&&t0>0)best=t0}
 for(const L of LANDS){if(!L.has(ox,oz)&&!L.has(X,Z))continue;for(let k=.4;k<best;k+=.4){const x=ox+dx*k,y=oy+dy*k,z=oz+dz*k;if(!L.has(x,z))continue;const h=L.h(x,z,y);let hitc=h!==null&&y<h+pad&&y>h-3;if(!hitc)for(const o of L.near(x,z,1))if(!o.nocam&&y>o.y0-pad&&y<o.y1+pad&&inOB(o,x,z,pad)){hitc=true;break}if(hitc){best=Math.max(.2,k-.35);break}}}
 return best}

/* ---------- who lives here, and where the day takes them ---------- */
// each part of the day is a round of [place, seconds there]; 'gone' places are out of sight past the end of the street
const DAY=[['morning',7,11],['noon',11,15],['afternoon',15,18.5],['evening',18.5,23.2],['night',23.2,31]];
const PEOPLE=[
 {id:'ines',name:'Ines',look:{skin:0xb97c56,hair:0x2b211d,top:0x6fa08f,legs:0x4a4550,apron:0xf1e6cb,style:'bun',h:1.0},pace:1.35,
  day:{morning:[['sweep',26],['till',50],['fruit',22],['till',40]],noon:[['till',60],['restock',26],['bar2',16],['till',40],['fruit',18]],afternoon:[['till',55],['fruit',20],['till',50],['bar2',0]].slice(0,3),evening:[['restock',20],['cE',90],['rail3',26],['cE',70]],night:[['till',40],['restock',30]]}},
 {id:'teo',name:'Teo',look:{skin:0xe3b48f,hair:0x8b8078,top:0x7a4a6b,legs:0x3a3f4d,style:'wild',glasses:1,h:1.03},pace:1.2,
  day:{morning:[['piano',50],['kettle',16],['flatwin',18],['piano',60]],noon:[['buy',24],['flattable',30],['piano',45],['flatwin',14]],afternoon:[['piano',55],['roofedge2',24],['piano',50],['kettle',14]],evening:[['cG',80],['rail',30],['piano',60],['cG',60]],night:[['piano',60],['flatwin',30],['flattable',30]]}},
 {id:'mags',name:'Mags',look:{skin:0x6b4531,hair:0x1f1a1a,top:0xd98b3a,legs:0x3f4a5a,apron:0x3f6b66,style:'afro',h:.98},pace:1.4,
  day:{morning:[['bar',50],['wipe',18],['bar',40],['browse',22]],noon:[['bar',50],['order',12],['bar',45],['wipe',16]],afternoon:[['bar',45],['books',22],['bar',40],['wipe',16]],evening:[['bar',45],['wipe',16],['bar2',40],['books',18]],night:[['bar',40],['wipe',30],['books',30]]}},
 {id:'osk',name:'Osk',look:{skin:0xf0cbb0,hair:0xc99a55,top:0x47617a,legs:0x5c4a3b,style:'beard',cap:0x3a4a55,h:1.09},pace:1.15,
  day:{morning:[['bench',60],['bikefix',30],['wsdoor',18]],noon:[['bench',40],['buy',20],['parkC',36],['bikefix',30]],afternoon:[['bikefix',40],['bench',55],['wsdoor',20]],evening:[['bench',30],['filmB',90],['osksound',16],['cF',60],['rail2',20]],night:[['bench',60],['shelfB',30]]}},
 {id:'wren',name:'Wren',look:{skin:0xd9a07a,hair:0xa8502f,top:0xc9503f,legs:0x34506b,style:'tail',bag:0x8d6a47,h:.97},pace:1.75,
  day:{morning:[['postbox',10],['letters',12],['flatdoor',8],['order',12],['wsvisit',14],['adletters',12],['oletters',14],['nletters',16]],noon:[['pathlook',14],['till2',10],['letters',10],['rail3',14],['cC',30],['goneSW',8]],afternoon:[['postbox',10],['pondstand',14],['mural',10],['wsvisit',16],['cC',24],['nletters',14],['goneSE',9]],evening:[['cC',60],['roofedge',26],['cC',50]],night:[['goneNW',40],['cC',40]]},trip:{morning:[['pathlook',18],['nletters',12],['postbox',10]]}},
 {id:'hal',name:'Halloran',look:{skin:0xd8a68c,hair:0xe9e6e0,top:0x54705a,legs:0x5a5f66,style:'short',cap:0x54705a,coat:1,h:.96},pace:.95,
  day:{morning:[['parkA',60],['pondside',30],['stop',26]],noon:[['salchair',44],['tomatoes',36],['loft',24],['roofbench',40]],afternoon:[['parkA',60],['buy',18],['tomatoes',30],['loft',18]],evening:[['roofbench',40],['cH',80],['cH',50]],night:[['cH',60],['roofbench',40]]},trip:{noon:[['halold',90],['salchair',44]]}},
 {id:'priya',name:'Priya',look:{skin:0x9a6544,hair:0x191516,top:0xe8b84a,legs:0x6b4a63,style:'long',scarf:0x3f7a8c,h:.95},pace:1.3,
  day:{morning:[['nook',50],['mural',18],['parkB',50],['laundry',14]],noon:[['parkB',50],['rail2',44],['cA',40],['roofedge',26]],afternoon:[['rail2',60],['drawriver',50],['drawpath',44],['mural',20]],evening:[['cA',60],['nook',50],['rail2',20]],night:[['nook',60],['cA',40]]}},
 {id:'dot',name:'Dot',look:{skin:0xd9a07a,hair:0xb9b2aa,top:0x5f8fa8,legs:0x55505c,apron:0xf6f0e2,style:'bun',h:.95},pace:1.15,
  day:{morning:[['fold',55],['load',24],['dotdoor',22],['fold',40]],noon:[['load',26],['washsit',34],['fold',50]],afternoon:[['fold',50],['dotdoor',26],['load',22],['washsit',30]],evening:[['filmA',110],['fold',30],['dotdoor',20]],night:[['fold',40],['load',30],['washsit',40]]}},
 {id:'sal',name:'Sal',look:{skin:0xc98f67,hair:0x3a3230,top:0xf1e6cb,legs:0x35353f,apron:0x8c3b45,style:'beard',h:1.0},pace:1.2,
  day:{morning:[['cut',46],['salsweep',26],['saldoor',26]],noon:[['cut',50],['salsit',32],['saldoor',20]],afternoon:[['cut',44],['saldoor',28],['salsweep',24],['salsit',26]],evening:[['filmD',100],['salsweep',24],['cB',50]],night:[['salsit',50],['salsweep',24]]}},
 {id:'idris',name:'Idris',look:{skin:0x7a5038,hair:0x191516,top:0x7d3f52,legs:0x2f3340,style:'short',scarf:0xe8b84a,glasses:1,h:1.05},pace:1.25,
  day:{morning:[['stagework',44],['poster',22],['office',40]],noon:[['office',50],['idrow',30],['idout',22]],afternoon:[['office',46],['stagework',30],['idrow',34]],evening:[['office',40],['filmF',70],['office',30]],night:[['idrow',50],['stagework',30]]}},
 {id:'adela',name:'Miss Marsh',look:{skin:0xf0cdb4,hair:0xf1efea,top:0x7a6f9a,legs:0x7a6f9a,style:'bun',coat:1,scarf:0xd98b6a,h:.9},pace:.8,
  day:{morning:[['adchair',80],['addesk',60]],noon:[['adchair',60],['adshelf',24],['cA',44],['addesk',50]],afternoon:[['terraceA',90],['adchair',60]],evening:[['filmH',100],['adchair',60]],night:[['adchair',90],['addesk',40]]}},
 {id:'nell',name:'Nell',look:{skin:0xb97c56,hair:0xcfcac2,top:0x35507a,legs:0x4a5a52,style:'tail',cap:0x35507a,h:1.0},pace:1.15,
  day:{morning:[['jettystand',30],['plank',50],['nbench',26]],noon:[['plank',50],['stove',36],['ndoor',24]],afternoon:[['plank',44],['jettysit',60],['nbench',24]],evening:[['jettysit',80],['stove',50],['jettystand',30]],night:[['stove',70],['jettysit',40]]}},
 {id:'bram',name:'Bram',look:{skin:0xe3b48f,hair:0x7a4a2c,top:0x6a7f4a,legs:0x5c4a3b,apron:0x8d6a47,style:'beard',h:1.13},pace:1.05,
  day:{morning:[['water1',40],['pots',36],['water2',34]],noon:[['bramgate',24],['pots',40],['bramsit',36]],afternoon:[['bramrail',44],['water2',36],['water1',30]],evening:[['bramsit',70],['water1',30],['bramrail',30]],night:[['bramsit',60],['pots',30]]}},
 {id:'ife',name:'Ife',look:{skin:0x5f3d2b,hair:0x191516,top:0x4f7f77,legs:0x6b5f4a,style:'afro',scarf:0xe8b84a,h:.99},pace:1.2,
  day:{morning:[['count1',70],['count2',40]],noon:[['count2',40],['ifebridge',30],['count3',36]],afternoon:[['count1',60],['count2',36],['ifebridge',24]],evening:[['count3',30],['filmE',90],['count1',40]],night:[['ifebridge',40],['count1',50]]}},
 {id:'junie',name:'Junie',look:{skin:0xd9a07a,hair:0x8a4a2c,top:0xe39a3f,legs:0x3f6f93,style:'tail',h:.76},pace:1.7,
  day:{morning:[['jpath',40],['junder',24],['jbridge',26],['jup',24]],noon:[['jwash',36],['jstage',26],['jgarden',40]],afternoon:[['junder',24],['jpath',36],['jup',26],['jbridge',24],['jgarden',34]],evening:[['filmG',80],['jwash',40]],night:[['jwash',60],['jstage',20]]}},
 // up the river
 {id:'maren',up:1,name:'Maren',look:{skin:0xc98f67,hair:0x8a7a66,top:0xf1ece0,legs:0x6a7f4a,style:'bun',scarf:0xe8b84a,h:1.02},pace:1.1,
  day:{morning:[['hive1',44],['hive2',40],['honey',30]],noon:[['meadsit',50],['hive2',36],['hutsit',30]],afternoon:[['hive1',36],['meadsit',56],['marsteps',26],['mbridge',24]],evening:[['marsteps',40],['hutsit',60]],night:[['hutsit',70],['honey',40]]}},
 {id:'otto',up:1,name:'Otto',look:{skin:0xd8a68c,hair:0xcfcac2,top:0x8c3b45,legs:0x4a4f58,style:'short',cap:0x35373f,coat:1,h:1.04},pace:.95,
  day:{morning:[['hens',40],['squaresit',50],['well',20]],noon:[['fallsit',70],['behindsit',60]],afternoon:[['behindsit',50],['fallsit',50],['stepsit',40]],evening:[['belview',70],['innfire',70]],night:[['innfire',80],['inntable',40]]}},
 {id:'tam',up:1,name:'Tam',look:{skin:0x7a5038,hair:0x191516,top:0x4f8fb0,legs:0x5c4a3b,style:'afro',h:.72},pace:1.6,
  day:{morning:[['lipA',40],['millfloor',30],['midsit',30]],noon:[['lipC',50],['lipA',36],['well',20]],afternoon:[['lipA',40],['behindsit2',36],['lipC',40]],evening:[['squaresit2',40],['millfloor',40]],night:[['innfire2',50],['millfloor',40]]}},
 {id:'corin',up:1,name:'Corin',look:{skin:0x6b4531,hair:0x1f1a1a,top:0xd9c7a0,legs:0x3f4a5a,apron:0x5f7f8a,style:'beard',h:1.1},pace:1.1,
  day:{morning:[['vat',50],['hangup',40],['milldesk',30]],noon:[['rag',44],['vat',40],['milldoor',24]],afternoon:[['hangup',40],['milldesk',50],['vat',36]],evening:[['milldoor',30],['inntable2',70]],night:[['milldesk',60],['rag',40]]}},
 {id:'lucan',up:1,name:'Lucan',look:{skin:0xe3b48f,hair:0xa8703f,top:0x4f7f77,legs:0x4a4038,apron:0xf1e6cb,style:'short',glasses:1,h:.98},pace:1.2,
  day:{morning:[['innbed',44],['inndoor',26],['innbar',40]],noon:[['innbar',44],['well',22],['inntable2',30]],afternoon:[['innbed',34],['innbar',40],['viewsit',44]],evening:[['innbar',60],['inntable',40]],night:[['innbar',50],['innbed',40]]}},
 {id:'edda',up:1,name:'Edda',look:{skin:0xf0cbb0,hair:0x5c4a3b,top:0x6a5f8f,legs:0x35506b,style:'tail',coat:1,h:1.03},pace:1.15,
  day:{morning:[['bell',44],['belview',40],['clock',30]],noon:[['towerdesk',60],['midsit2',40]],afternoon:[['belview',50],['towerdesk',40],['towerdoor',30]],evening:[['bell',50],['clock',40]],night:[['towerdesk',70],['clock',30]]}},
 {id:'bea',up:1,name:'Miss Bea',look:{skin:0xf0cdb4,hair:0xe6e3dc,top:0x4c7f77,legs:0x4c7f77,style:'bun',coat:1,scarf:0xe8b84a,h:.92},pace:.8,
  day:{morning:[['beastove',50],['beasit',50]],noon:[['beabench',70],['beagarden',50]],afternoon:[['beasit',50],['beabench',60],['beapath',30]],evening:[['beabench',60],['beaeasy',60]],night:[['beaeasy',80],['beasit',40]]}},
 {id:'p3',pass:1,up:1,name:'Someone out walking',look:{skin:0xd9a07a,hair:0x6b5138,top:0x7fae5a,legs:0x5c5a4a,style:'short',pack:0x8d6a47,h:1.0},pace:1.4,day:{all:[['mbridge',12],['fallstand',22],['stepsit',14],['viewsit2',24],['beadoor',10],['lipB',24],['inndoor',12],['fallsit2',20]]}},
 {id:'p1',pass:1,name:'Someone passing',look:{skin:0xe3b48f,hair:0x4a3a2c,top:0x8fa3b0,legs:0x3a3f4d,style:'short',coat:1,h:1.02},pace:1.5,day:{all:[['goneNW',6],['fruit2',9],['buyticket',10],['goneNE',12],['bridgelook',16],['pondstand2',14],['goneNW',10],['goneSE',14]]}},
 {id:'p2',pass:1,name:'Someone passing',look:{skin:0x8a5a3c,hair:0x221a18,top:0xa9577a,legs:0x51505a,style:'bun',bag:0x34423f,h:.97},pace:1.6,day:{all:[['goneSE',9],['goneSW',12],['stop2',16],['goneNE',10],['cineseat',18],['cB2',26],['goneSW',9]]}},
 // The Palms. A third thing after a place is what they are carrying on the way there
 {id:'wendell',palms:1,name:'Wendell',look:{skin:0x6b4531,hair:0xcfcac2,top:0x4f5f66,legs:0x3a3f4d,style:'short',cap:0x35373f,glasses:1,h:1.03},pace:1.0,
  day:{morning:[['wsweep',50],['wstep',36],['wbooth',50]],noon:[['wbooth',70],['wkeys',26],['wlamp',30]],afternoon:[['wstep',50],['wbooth',60],['wrail',26]],evening:[['wbridge',60],['wroof',80],['wbooth',50]],night:[['wbooth',70],['wkeys',30]]}},
 {id:'pearl',palms:1,name:'Pearl',look:{skin:0x7a5038,hair:0xd9d4cc,top:0xd9a441,legs:0x5a4a63,style:'afro',scarf:0x3f7a8c,h:.94},pace:.9,
  day:{morning:[['peakettle',40],['peastoop',70,'chair'],['peacorner',36]],noon:[['peaeasy',60],['peahall',26],['peastoop',50,'chair']],afternoon:[['peastoop',80,'chair'],['peakettle',30],['peastairs',24]],evening:[['peaeasy',70],['peastoop',50,'chair'],['pearoof',30]],night:[['peaeasy',90],['peakettle',30]]}},
 {id:'abel',palms:1,name:'Abel',look:{skin:0x7a5038,hair:0x191516,top:0x8a93a0,legs:0x2f3a4d,style:'short',h:1.06},pace:1.45,
  day:{morning:[['abplate',9,'plate'],['abdesk',60],['abbox',24]],noon:[['abdesk',70],['abchart',30]],afternoon:[['abbox',30],['abdesk',50],['abchart',26]],evening:[['ablamp',40],['abscope',60],['abstool',60]],night:[['abstool',80],['abscope',60]]}},
 {id:'hollis',palms:1,name:'Hollis',look:{skin:0xe3b48f,hair:0x6b6560,top:0x5f7355,legs:0x4a4038,style:'beard',glasses:1,h:1.0},pace:1.1,
  day:{morning:[['holtable',60],['holbench',70]],noon:[['holbus',50],['holbench',80],['holtable2',50]],afternoon:[['holtable',70],['holbench',60],['holtable2',40]],evening:[['holbench',70],['holtable',50]],night:[['holtable2',60],['holbench',80]]},trip:{afternoon:[['holplat',90],['holtable2',40]]}},
 {id:'chelo',palms:1,name:'Chelo',look:{skin:0xb97c56,hair:0xe6e3dc,top:0x8c3b57,legs:0x4a4550,style:'bun',apron:0xf1dfb4,h:.9},pace:.85,
  day:{morning:[['chstove',50],['chlemon',34],['chroof',50]],noon:[['chsun',70],['chtable',50],['chstove',30]],afternoon:[['chbasket',34,'basket'],['chroof',60],['chfold',16,'basket'],['cheasy',50]],evening:[['chsofa',70],['chtable',50]],night:[['cheasy',90],['chtable',40]]}},
 {id:'rudy',palms:1,name:'Rudy',look:{skin:0xc98f67,hair:0x35302e,top:0xf6f0e2,legs:0x3f5f86,style:'beard',cap:0xb5432f,h:1.05},pace:1.4,
  day:{morning:[['rudbench',60],['rudaway',30,'board']],noon:[['rudaway',40],['rudpalm',26],['rudsign',40,'board']],afternoon:[['rudbench',70],['rudsign',40,'board'],['rudpalm',22]],evening:[['rudmural',40],['rudbench',60],['rudtable',50]],night:[['rudbench',80],['rudtable',40]]}},
 {id:'nico',palms:1,name:'Nico',look:{skin:0xb97c56,hair:0x1f1a1a,top:0x4a6ad0,legs:0x35373f,style:'short',h:.83},pace:1.65,
  day:{morning:[['nicstreet',10],['nicaway',60]],noon:[['nicyard',50],['nicaway',60]],afternoon:[['nicosk',44,'wheel'],['nicroll',26,'wheel'],['nicbike',40,'wheel'],['nicsteps',20]],evening:[['nicbike',50],['nicsofa',50],['nicsteps',16]],night:[['nicsofa',90],['nicbike',20]]}},
 {id:'lorraine',palms:1,name:'Lorraine',look:{skin:0xd9a07a,hair:0x8b8580,top:0xe07a6a,legs:0x3f6f70,style:'bun',apron:0xf6f0e2,h:.92},pace:1.05,
  day:{morning:[['lorstove',60],['lor1b',14,'plate'],['lorpeach',26],['lorcut',40]],noon:[['lorcut',50],['lorstove',40],['lortable',40]],afternoon:[['lorstove',50],['lor3b',12,'plate'],['lorshoes',18],['lorroof',50]],evening:[['lor4a',14,'plate'],['lorroof',70],['lortable',50]],night:[['lortable',70],['lorstove',30]]}},
 {id:'vivian',palms:1,name:'Vivian',look:{skin:0xd9a07a,hair:0x221c1c,top:0x35507a,legs:0x2a3a55,style:'tail',h:.98},pace:1.6,
  day:{morning:[['vivsign',30],['vivaway',90],['vivaway2',60]],noon:[['vivaway',60],['viveasy',50],['vivtable',50]],afternoon:[['viveasy',80],['vivstop',44],['vivdoor',20]],evening:[['vivtable',50],['viveasy',60],['vivrail',18]],night:[['vivdoor',24],['vivout',12,'shoes'],['vivaway',90]]}},
 {id:'harriet',palms:1,name:'Harriet',look:{skin:0xf0cdb4,hair:0xf1efea,top:0x4f5f7a,legs:0x4a4550,style:'short',glasses:1,coat:1,scarf:0x8c3b45,h:.93},pace:.75,
  day:{morning:[['hareasy',90],['harkettle',34]],noon:[['hardesk',70],['harbooks',34]],afternoon:[['harwall',44],['harkettle',30],['hareasy',60]],evening:[['hardesk',70],['harwall',40]],night:[['hardesk',90],['hareasy',50]]},trip:{noon:[['harstop',50],['hardesk',70],['harbooks',34]]}},
 {id:'gil',palms:1,name:'Gil',look:{skin:0xa86f4a,hair:0xb9b2aa,top:0x3f8a8c,legs:0x8a7a5c,style:'short',cap:0xf1dfb4,h:1.04},pace:1.05,
  day:{morning:[['gilstove',36],['gilsiren',40],['gileasy',50]],noon:[['gilroof',50],['giltable',50],['gilpalm',26]],afternoon:[['gilmap',34],['gileasy',60],['gilself',60,'chair']],evening:[['gilroof',80],['giltable',40]],night:[['gileasy',80],['giltable',50]]}},
 {id:'bernie',palms:1,name:'Bernie',look:{skin:0xe3b48f,hair:0x5c3a26,top:0x6b4f7a,legs:0x3a3f4d,style:'tail',h:1.0},pace:1.2,
  day:{morning:[['berbench',60],['berpiano',50]],noon:[['berbench',60],['berplate',30]],afternoon:[['berpiano',60],['berbench',50],['berrail',44]],evening:[['bereasy',70],['berplate',26]],night:[['bereasy',90],['berpiano',30]]}},
 {id:'p4',pass:1,palms:1,name:'Someone on the stairs',look:{skin:0xc98f67,hair:0x2b211d,top:0xc9b04a,legs:0x4a5a6a,style:'long',h:1.02},pace:1.25,day:{all:[['stgone',20],['stB',24,'chair'],['stA',12,'chair'],['stgone',26,'chair'],['stC',12],['stD',14],['stgone',30]]}}];
if(W.MORE)PEOPLE.push(...W.MORE);
Object.assign(SPOTS,{buyticket:['k1',60.5,-9.7,270,'stand'],bridgelook:['s8b',87.4,6.6,90,'lean'],cineseat:['s7',57.4,6.3,270,'sit',.46],cB2:['c2',11.25,9.4,180,'sit',.46],till2:['sh2',6.5,-10.3,0,'stand'],fruit2:['n3',2.2,-5.95,270,'stand'],pondstand2:['p6',-18.6,-10.9,270,'stand'],stop2:['s1',-18.2,6.4,270,'sit',.46]});
const SEATED={sit:1,piano:1,fix:1};

function person(q,i){const a={id:q.id,q,x:0,y:0,z:0,f:0,sp:0,path:[],spot:null,next:null,wait:0,round:-1,part:'',gait:0,talk:false,blocked:0,off:0,ghost:0,met:false,sit:0,cross:0,i,ox:((i*7)%5-2)*.16,oz:((i*3)%5-2)*.15};return a}
const dayOf=h=>{const t=h<7?h+24:h;return DAY.find(d=>t>=d[1]&&t<d[2])[0]};
function send(a,name){const s=SPOTS[name];let from=a.at;if(!s||!N[from]||!N[s[0]]){if(root.LOST)root.LOST.push([a.id,a.pc,from,name]);a.wait=8;return}const r=W.route(from,s[0]);if(!r){a.wait=8;return}a.goal=name;a.path=r.map(k=>{const o=W.WIDE&&W.WIDE.has(k)?1:0;return{k,x:N[k][0]+o*a.ox,y:N[k][1],z:N[k][2]+o*a.oz}});
 a.path.push({x:s[1],y:N[s[0]][1],z:s[2],end:1});a.spot=null}

/* ---------- the start ---------- */
function make(o={}){
 let sd=o.seed||11;const w={t:0,day:0,hour:o.hour??15.3,rate:1/42,hold:null,ev:[],rnd:()=>(sd=(sd*16807)%2147483647)/2147483647,
  p:{x:-6.6,y:F0,z:-6.05,vx:0,vy:0,vz:0,on:true,f:0,jb:0,coy:0,jh:false,sit:null,gait:0,air:0,land:0,car:null,vis:F0},people:[],cars:[],trams:[],cat:null,birds:[],talk:null,doors:W.DOORS.map(d=>({d,o:0})),chat:null,chatT:4,said:{}};
 PEOPLE.forEach((q,i)=>{const a=person(q,i);const L=q.day[dayOf(w.hour)]||q.day.all;let k=(q.pass?i:i*2)%L.length;for(let n=0;n<L.length&&w.people.some(b=>b.goal===L[k][0]);n++)k=(k+1)%L.length;w.people.push(a);const s=SPOTS[L[k][0]];a.round=k;a.part=dayOf(w.hour);a.at=s[0];a.goal=L[k][0];a.spot=L[k][0];a.hold=L[k][2]||null;a.x=s[1];a.z=s[2];a.y=N[s[0]][1];a.f=s[3]*Math.PI/180;a.wait=4+L[k][1]*w.rnd();a.sit=SEATED[s[4]]?1:0});
 [[2,-34,'car',0xc9604a],[2,-12,'van',0xe6dcc6],[-2,30,'car',0x4f7f93],[-2,8,'car',0xe0b04a],[2,-52,'bus',0xb8423a],[-2,48,'car',0x7f9a72],[2,64,'car',0x8a6f9a],[-2,78,'van',0x9fc0b4],[2,96,'car',0xd9cdb4],[-2,112,'car',0xa9543f],[2,-84,'car',0x6a8f8a],[-2,-70,'van',0xd9b45f],[-2,-104,'car',0x8c5a6a]].forEach(([z,x,kind,c],i)=>w.cars.push(car(z,x,kind,c,i)));
 for(const q of W.TRAMS||[])w.trams.push({q,along:1,x:q.x,z:q.a,dir:-1,v:0,wait:6,roll:0,parts:[],k:0,ev:0});w.trams.forEach(tramShape);w.solid=[...w.cars,...w.trams];
 w.moped={x:HOME[0],y:F0,z:HOME[1],f:HOME[2],v:0,dir:1,parts:[],up:false};mopParts(w.moped);w.bike={kind:'bike',x:HOMEB[0],y:F0,z:HOMEB[1],f:HOMEB[2],v:0,dir:1,parts:[],up:false,roll:0};mopParts(w.bike);w.solid=[...w.solid,w.moped,w.bike];
 w.heron={x:HERON[0][0],z:HERON[0][1],k:0,f:.4,up:0,fly:0,wait:60};
 w.cat={x:-7,y:F0,z:-10.2,f:0,sp:0,path:[],wait:5,at:'p3',pose:'sit',gait:0,k:0,pet:0};
 for(let i=0;i<9;i++)w.birds.push({x:-8.6+(i%3)*.7+w.rnd()*.4,z:-11.6+(i/3|0)*.6,y:F0,f:w.rnd()*6,site:0,fly:0,peck:w.rnd()*3,i});
 return w}
const KIND={car:{l:4,h:1.35,w:1.7},van:{l:4.7,h:2.05,w:1.85},bus:{l:8.4,h:2.75,w:2.2}};
function car(z,x,kind,c,i){const k=KIND[kind],a={lane:z,dir:z>0?1:-1,x,kind,c,v:6,l:k.l,h:k.h,w:k.w,i,parts:[],max:kind==='bus'?5.6:6.4+(i%3)*.6,stop:0,done:false,roll:0};shape(a);return a}
function shape(a){const z0=a.lane-a.w/2,z1=a.lane+a.w/2,X=(u0,u1,y0,y1)=>{const p=a.x+a.dir*u0,q=a.x+a.dir*u1;return{x0:Math.min(p,q),x1:Math.max(p,q),y0,y1,z0,z1}},L=a.l/2;
 a.parts=a.kind==='car'?[X(-L,L,.18,.82),X(-L+.35,L-1.15,.82,a.h)]:a.kind==='van'?[X(-L,L-.8,.2,a.h),X(L-.8,L,.2,1.15)]:[X(-L,L,.2,a.h)]}

/* ---------- your moped ----------
 It stands where you left it. Fast on an open street, slow where it's narrow, and it stops for people, not into them. It doesn't do stairs, water or rooms */
const RIDEF=Object.assign({},FEEL,{r:.42,step:.2}),HOME=W.MOPED||[-8.6,-4.72,0],
 MOP={max:22,narrow:14,up:3.6,off:2.5}, // metres a second on an open street, and between close walls. Make both the same and it goes flat out everywhere
 BIKE={max:14,narrow:10,up:2.3,off:2.5},HOMEB=W.BIKEAT||[-10.9,-4.72,.06],what=m=>m.kind==='bike'?BIKE:MOP,under=w=>w.on||w.moped; // the bicycle is yours too: the same way of riding, a slower start, and no engine
function mopParts(m){const c=Math.abs(Math.cos(m.f)),s=Math.abs(Math.sin(m.f)),a=.24+.5*c,b=.24+.5*s;m.parts=m.up?[]:[{x0:m.x-a,x1:m.x+a,z0:m.z-b,z1:m.z+b,y0:m.y,y1:m.y+.9}]}
function getOn(w,m=w.moped){const p=w.p;w.on=m;p.push=null;p.ride=true;p.sit=null;p.car=null;m.up=true;p.x=m.x;p.z=m.z;p.y=m.y;p.f=m.f;p.vx=p.vz=p.vy=0;p.on=true;m.v=0;mopParts(m);w.ev.push({k:'mopon'})}
function getOff(w){const p=w.p,m=under(w);p.ride=false;w.on=null;m.up=false;m.x=p.x;m.z=p.z;m.y=p.y;m.f=p.f;m.v=0;let top=0,done=false;for(const[a,d]of[[-1.57,.85],[1.57,.85],[-2.4,1],[2.4,1],[3.14,1.3],[0,1.3]]){const x=m.x+Math.cos(m.f+a)*d,z=m.z+Math.sin(m.f+a)*d,g=floorAt(x,z,m.y+.45);if(Math.abs(g.y-m.y)>.4)continue;const q={x,z,y:g.y,vx:0,vz:0,on:true};solve(q,w.solid.filter(o=>o!==m),w);if(hyp(q.x-x,q.z-z)<.1){let k=0;for(const e of[-.8,0,.8]){const c=Math.cos(m.f+a+e),s=Math.sin(m.f+a+e);k=Math.max(k,Math.min(2,sight(x,g.y+.5,z,c,0,s,2)))}if(k>top+.4){top=k;done=true;Object.assign(p,{x,z,y:g.y});if(k>1.7)break}}}if(!done)p.z+=.01;mopParts(m);p.vx=p.vz=p.vy=0;p.sp=0;p.on=true;w.ev.push({k:'mopoff'})}
// a room is no place for a moped, unless it's made for wheels
const indoors=(x,y,z)=>{const r=W.room(x,y,z);return r&&!r.wheels};
function ride(w,inp,dt){const m=under(w),n=Math.min(4,Math.ceil(m.v*dt/.3))||1;for(let i=0;i<n&&w.p.ride;i++)rideOn(w,inp,dt/n)}
function rideOn(w,inp,dt){const p=w.p,m=under(w),MX=what(m);if(W.WALKIT&&W.WALKIT(p.x,p.y,p.z,p)){pushIt(w,m);return}let turn=0;let mx=inp.mx||0,mz=inp.mz||0,k=Math.min(1,hyp(mx,mz));if(w.talk)k=0;if(k>.05){const d=wrap(Math.atan2(mz,mx)-p.f),r=(m.v<1?3.4:Math.max(1.35,2.7-m.v*.11))*dt;turn=Math.abs(d);p.f=wrap(p.f+clamp(d,-r,r));m.lean=lerp(m.lean||0,clamp(d,-.5,.5)*Math.min(1,m.v/5),Math.min(1,dt*6));if(Math.abs(d)>1.9)k*=.25}else m.lean=lerp(m.lean||0,0,Math.min(1,dt*6));
 const c=Math.cos(p.f),s=Math.sin(p.f),wide=sight(p.x,p.y+.6,p.z,-s,0,c,5)+sight(p.x,p.y+.6,p.z,s,0,-c,5),see=e=>sight(p.x-s*e,p.y+.6,p.z+c*e,c,0,s,m.v>12?42:20),ahead=Math.min(see(-.3),see(.3)),brake=q=>Math.sqrt(Math.max(0,15*q));let top=lerp(MX.narrow,MX.max,clamp((wide-3)/5,0,1))*k*(1-.6*clamp((turn-.3)/1.1,0,1));top=Math.min(top,Math.max(.5,brake(ahead-1)));
 const mind=(x,y,z,r)=>{if(Math.abs(y-p.y)>1.3)return;const dx=x-p.x,dz=z-p.z,a=dx*c+dz*s,b=Math.abs(dz*c-dx*s);if(a>0&&a<3+m.v*1.5&&b<r+m.v*.012)top=Math.min(top,brake(a-1.3))};for(const a of w.people)mind(a.x,a.y,a.z,.75);mind(w.cat.x,w.cat.y,w.cat.z,.6);for(const o of w.solid)if(o.flow){const dx=p.x-o.x,dz=p.z-o.z,u=clamp(dx*o.hx+dz*o.hz,-o.l/2,o.l/2),v=clamp(dz*o.hx-dx*o.hz,-o.w/2,o.w/2);mind(o.x+u*o.hx-v*o.hz,p.y-o.y>1?o.y+9:p.y,o.z+u*o.hz+v*o.hx,.6)}else if(o!==m)mind(clamp(p.x,Math.min(...o.parts.map(q=>q.x0)),Math.max(...o.parts.map(q=>q.x1))),p.y,clamp(p.z,Math.min(...o.parts.map(q=>q.z0)),Math.max(...o.parts.map(q=>q.z1))),.6);
 m.v+=clamp(top-m.v,-dt*11,dt*(m.v<3?Math.min(3.4,MX.up+.6):MX.up*(1-m.v/(MX.max*1.3))));const ox=p.x,oz=p.z,oy=p.y;p.vx=c*m.v;p.vz=s*m.v;p.x+=p.vx*dt;p.z+=p.vz*dt;solve(p,w.solid.filter(o=>o!==m),w);
 for(const e of W.ENDS){if(e.r&&!(p.x>e.r[0]&&p.x<e.r[1]&&p.z>e.r[2]&&p.z<e.r[3]))continue;if((p[e.ax]-e.at)*e.s>0){p[e.ax]=e.at;m.v=0}}
 const g=floorAt(p.x,p.z,p.y+.2,.1),wt=W.wet(p.x,p.z);if(g.y<p.y-.3||wt!==null&&g.y<wt||indoors(p.x,p.y,p.z)||indoors(p.x+c*.6,p.y,p.z+s*.6)){p.x=ox;p.z=oz;m.v=Math.min(m.v,.0)}else p.y=g.y;
 const went=((p.x-ox)*c+(p.z-oz)*s)/dt;if(went<m.v-.4)m.v=Math.max(0,went);m.x=p.x;m.z=p.z;m.y=p.y;m.f=p.f;m.roll=(m.roll||0)+m.v*dt;p.vx=c*m.v;p.vz=s*m.v;p.sp=m.v;p.on=true;p.vis=lerp(p.vis,p.y,1-Math.exp(-dt*14))}
// left in the way of the cars or the streetcar: somebody rolls it to the side
function mopAside(w,dt,m=w.moped){if(m.up||m.tr||m.y>.1||m.y<-.1)return;let x=m.x,z=m.z;if(Math.abs(z)<3.6&&x>-118&&x<118)z=z<0?-3.6:3.6;for(const a of w.trams)if(Math.abs(m.x-a.q.x)<1.75&&Math.min(...a.q.stops)-5<z&&z<Math.max(...a.q.stops)+5)x=a.q.x+(m.x<a.q.x?-1.75:1.75);if(x===m.x&&z===m.z)return;const d=hyp(x-m.x,z-m.z),s=Math.min(1,dt*1.1/(d||1));if(hyp(w.p.x-lerp(m.x,x,Math.min(1,.6/d)),w.p.z-lerp(m.z,z,Math.min(1,.6/d)))<.55)return;m.x=lerp(m.x,x,s);m.z=lerp(m.z,z,s);mopParts(m)}
// back to where it stood at the very start, when the visitor asks for it in the menu
function mopStart(w){w.p.push=null;w.on=null;for(const[m,h]of[[w.moped,HOME],[w.bike,HOMEB]]){Object.assign(m,{x:h[0],y:F0,z:h[1],f:h[2],v:0,up:false,tr:null});mopParts(m)}}
// where wheels are walked and not ridden (the elevators, the platforms, the train: bike.js says where), you get down and it comes along on your right
function pushIt(w,m){const p=w.p;p.ride=false;w.on=null;m.up=true;m.v=0;m.tr=null;m.lean=0;p.push=m;p.x+=Math.sin(p.f)*.3;p.z-=Math.cos(p.f)*.3;p.vx=p.vz=p.vy=0;p.sp=0;p.on=true;mopParts(m)}
function letGo(w,at){const p=w.p,m=p.push;if(!m)return;p.push=null;m.up=false;m.v=0;if(at)Object.assign(m,at);mopParts(m)}
function along(w,dt){const p=w.p,m=p.push;if(!m)return;if(p.sit||p.ride){letGo(w);return}const c=Math.cos(p.f),s=Math.sin(p.f);if(m.side===undefined)m.side=1;const gap=k=>sight(p.x,p.y+.6,p.z,-s*k,0,c*k,1);if(!p.inn&&gap(m.side)<.75&&gap(-m.side)>.95)m.side*=-1;const k=.5*m.side,x=p.x-s*k+c*.12,z=p.z+c*k+s*.12,q=Math.min(1,dt*9),d=(x-m.x)*c+(z-m.z)*s;m.x=lerp(m.x,x,q);m.z=lerp(m.z,z,q);if(hyp(m.x-x,m.z-z)>1.5){m.x=x;m.z=z}m.y=p.y;m.f=wrap(m.f+wrap(p.f-m.f)*q);m.roll=(m.roll||0)+d*q;m.v=0}
/* ---------- coming back to a place that was kept ----------
 The city changes between visits. A kept spot is still good if there's ground at that height, no water over it, room to stand, and it isn't shut inside a building nobody has opened.
 fits() answers the height to stand at, or null. nearest() answers the spot itself or the closest good one */
function fits(x,y,z,ride){if(![x,y,z].every(isFinite))return null;const g=floorAt(x,z,y+.5);if(g.y<-8||Math.abs(g.y-y)>.5)return null;const wt=W.wet(x,z);if(wt!==null&&g.y<wt-(ride?0:.7))return null;const q={x,z,y:g.y,vx:0,vz:0,on:true,ride};solve(q,NONE,null);if(hyp(q.x-x,q.z-z)>.12)return null;
 const c=W.CITY,b=!W.room(x,g.y+.1,z)&&c&&c.isle(x,z);if(b)for(const l of b.lots)if(c.inside(l.c,x,z)){const P=c.lotPlan(l);if(!(P.h>1)||g.y>l.y+P.h-.6)break;let out=false;for(let a=0;a<12&&!out;a++)out=sight(x,g.y+1.3,z,Math.cos(a*.5236),0,Math.sin(a*.5236),24)>23;if(!out)return null;break}
 return g.y}
function nearest(x,y,z,ride,far=60){if(![x,y,z].every(isFinite))return null;let h=fits(x,y,z,ride);if(h!==null)return{x,y:h,z};for(let r=1;r<=far;r+=r<8?1:2.5)for(let a=0,n=Math.min(28,8+r*2|0);a<n;a++){const u=x+Math.cos(a/n*6.2832)*r,v=z+Math.sin(a/n*6.2832)*r,g=floorAt(u,v,Math.max(y,F0)+.6).y;if(W.room(u,g+.1,v)||W.wet(u,v)!==null)continue;h=fits(u,g,v,ride);if(h!==null)return{x:u,y:h,z:v}}return null}

/* ---------- you ---------- */
function solve(p,extra,w){ // out of anything you are standing in. In a moving train there's only the train
 const LANDS=p.inn?NONE:W.LANDS||NONE; const F=p.ride?RIDEF:FEEL,st=p.on?F.step:.14;let hit=false;
 for(let n=0;n<3;n++){let any=false;const each=(b,o)=>{if(b.y1<=p.y+st||b.y0>=p.y+F.h-.03)return;const cx=clamp(p.x,b.x0,b.x1),cz=clamp(p.z,b.z0,b.z1);let dx=p.x-cx,dz=p.z-cz,d=hyp(dx,dz);if(d>=F.r)return;
   if(d<1e-5){const m=[[p.x-b.x0,-1,0],[b.x1-p.x,1,0],[p.z-b.z0,0,-1],[b.z1-p.z,0,1]].sort((q,r)=>q[0]-r[0])[0];dx=m[1];dz=m[2];p.x+=dx*(m[0]+F.r);p.z+=dz*(m[0]+F.r)}else{dx/=d;dz/=d;p.x+=dx*(F.r-d);p.z+=dz*(F.r-d)}
   const cv=o&&!o.along?o.v*o.dir:0,cz_=o&&o.along?o.v*o.dir:0,vn=(p.vx-cv)*dx+(p.vz-cz_)*dz;if(vn<0){p.vx-=vn*dx;p.vz-=vn*dz}any=hit=true};
  const turned=(o,mv)=>{if(o.y1<=p.y+st||o.y0>=p.y+F.h-.03)return;const dx=p.x-o.x,dz=p.z-o.z;let nx,nz,k;
   if(o.r!==undefined){const d=hyp(dx,dz);if(d>=o.r+F.r)return;nx=dx/(d||1);nz=dz/(d||1);k=o.r+F.r-d}
   else{const u=dx*o.c+dz*o.s,v=dz*o.c-dx*o.s,cu=clamp(u,-o.hx,o.hx),cv=clamp(v,-o.hz,o.hz);let a=u-cu,b=v-cv,d=hyp(a,b);if(d>=F.r)return;if(d<1e-5){const m=[[o.hx-u,1,0],[o.hx+u,-1,0],[o.hz-v,0,1],[o.hz+v,0,-1]].sort((q,r)=>q[0]-r[0])[0];a=m[1];b=m[2];k=m[0]+F.r}else{a/=d;b/=d;k=F.r-d}nx=a*o.c-b*o.s;nz=a*o.s+b*o.c}
   p.x+=nx*k;p.z+=nz*k;const vn=mv?(p.vx-mv.v*mv.hx)*nx+(p.vz-mv.v*mv.hz)*nz:p.vx*nx+p.vz*nz;if(vn<0){p.vx-=vn*nx;p.vz-=vn*nz}any=hit=true};for(const L of LANDS)if(L.has(p.x,p.z))for(const o of L.near(p.x,p.z))turned(o);
  if(!p.inn)for(const b of near(p.x,p.z))each(b);for(const c of extra)for(const q of c.parts)q.hx===undefined?each(q,c):turned(q,c);if(!any)break}
 return hit}
function you(w,inp,dt){for(const f of W.TAKES||[])if(f(w,inp,dt,solve))return;const p=w.p,F=FEEL;const jd=inp.jump&&!p.jh;p.jh=!!inp.jump;p.jb=jd?F.buffer:p.jb-dt;p.coy-=dt;p.land=Math.max(0,p.land-dt*4);
 let mx=inp.mx||0,mz=inp.mz||0,m=hyp(mx,mz);if(m>1){mx/=m;mz/=m;m=1}
 if(w.talk){mx=mz=m=0;p.jb=0}p.want=m;
 if(p.sit&&p.sit.row){p.sit.row(w,mx,mz,jd,!!inp.run,dt);return}if(p.sit){if(m>.3||jd){const s=p.sit;p.sit=null;p.x=s.bx;p.z=s.bz;p.y=s.y;p.on=true;p.jb=0;p.vx=p.vz=0}else return}
 const top=(inp.run?F.run:F.walk)*m*(1-.5*(p.wade||0)),ax=mx*top-p.vx,az=mz*top-p.vz,al=hyp(ax,az);
 const k=(p.on?(m>.05?F.accel*(inp.run?1:.85):F.stop):F.air*(m>.05?1:.15))*dt;if(al>0){const s=Math.min(1,k/al);p.vx+=ax*s;p.vz+=az*s}
 if(m>.05){const want=Math.atan2(mz,mx);p.f+=wrap(want-p.f)*Math.min(1,F.turn*dt*(p.on?1:.4))}
 const ox=p.x,oz=p.z;p.x+=p.vx*dt;p.z+=p.vz*dt;
 if(p.car&&(p.on||p.car.hold)){if(p.car.flow){const c=p.car,rx=p.x-(c.x-c.mx),rz=p.z-(c.z-c.mz),a=Math.cos(c.dth),b=Math.sin(c.dth);p.x=c.x+rx*a-rz*b;p.z=c.z+rx*b+rz*a}else if(p.car.along)p.z+=p.car.v*p.car.dir*dt;else p.x+=p.car.v*p.car.dir*dt}
 solve(p,w.solid,w);
 // people are soft: they give way, and so do you
 for(const a of w.people){if(a.ghost>0||Math.abs(a.y-p.y)>1.2)continue;let dx=p.x-a.x,dz=p.z-a.z,d=hyp(dx,dz);if(d<.52&&d>1e-4){const q=(.52-d)*.5;p.x+=dx/d*q;p.z+=dz/d*q}}
 solve(p,w.solid,w);steep(p,ox,oz,dt);
 let edge=null;for(const e of W.ENDS){if(e.r&&!(p.x>e.r[0]&&p.x<e.r[1]&&p.z>e.r[2]&&p.z<e.r[3]))continue;const over=(p[e.ax]-e.at)*e.s;if(over>0){p[e.ax]=e.at;p['v'+e.ax]=0;edge=e}else if(over<-3&&p.told===e.id)p.told=null}if(edge&&p.told!==edge.id){p.told=edge.id;w.ev.push({k:'edge',id:edge.id})}
 const RV=W.wet(p.x,p.z);p.wade=RV!==null&&p.y<RV-.15&&p.y>RV-1.6?Math.min(1,(RV-p.y)/.8):0;
 if(p.on&&hyp(p.x-ox,p.z-oz)<hyp(p.vx,p.vz)*dt*.3){p.vx*=.8;p.vz*=.8}
 if(p.on){const s=floorAt(p.x,p.z,p.y+F.step,.12,w.solid);if(s.y>=p.y-F.step-.02){p.y=s.y;p.car=s.b&&s.b.parts?s.b:null;p.coy=F.coyote;p.vy=0}else{p.on=false;if(!p.inn)p.car=null;p.peak=p.y}}
 if(p.jb>0&&(p.on||p.coy>0)){p.vy=F.jump;p.on=false;p.coy=0;p.jb=0;p.cut=true;p.peak=p.y;if(p.car&&!p.car.hold){if(p.car.flow){p.vx+=p.car.v*p.car.hx*.8;p.vz+=p.car.v*p.car.hz*.8}else p[p.car.along?'vz':'vx']+=p.car.v*p.car.dir*.8;p.car=null}w.ev.push({k:'jump'})}
 if(!p.on){p.air+=dt;const g=p.vy>0?(inp.jump||!p.cut?F.gUp:F.gCut):F.gDown,o=p.y;p.vy=Math.max(-22,p.vy-g*dt);let y=p.y+p.vy*dt;
  if(p.vy>0){for(const b of near(p.x,p.z))if(b.y0>=o+F.h-.08&&b.y0<y+F.h&&p.x>b.x0-.1&&p.x<b.x1+.1&&p.z>b.z0-.1&&p.z<b.z1+.1){y=b.y0-F.h;p.vy=0}if(p.car&&p.car.hold&&y>p.car.y+2.78-F.h){y=Math.max(o,p.car.y+2.78-F.h);p.vy=0}}
  else{const s=floorAt(p.x,p.z,o+.06,.14,w.solid),g=groundAt(p.x,p.z,o);if(g!==null&&g>s.y&&g>=y&&g<o+1)s.y=g;if(s.y>=y){y=s.y;const v=-p.vy;p.on=true;p.vy=0;p.car=s.b&&s.b.parts?s.b:null;p.land=clamp((v-4)/9,0,1);p.air=0;const wet=RV!==null&&y<RV-.15&&y>RV-1.6;w.ev.push({k:wet?'splash':'land',v,x:p.x,z:p.z});if(v>9){p.vx*=.35;p.vz*=.35}}}
  // wedged in a gap narrower than you are: step up onto whatever is holding you
  p.wedge=Math.abs(y-o)<.03&&Math.abs(p.vy)<3?(p.wedge||0)+dt:Math.max(0,(p.wedge||0)-dt*.5);if(p.wedge>.4){const s=floorAt(p.x,p.z,o+.6,F.r+.05,w.solid);if(s.y>o-1){y=s.y;p.on=true;p.vy=0;p.air=0}p.wedge=0}
  p.y=y;p.peak=Math.max(p.peak??y,y);if(p.y<-9){p.x=-5.6;p.z=-5.7;p.y=F0;p.vy=0;p.on=true}}
 const s=hyp(p.vx,p.vz);p.sp=s;p.gait+=s*dt;
 p.vis=p.on?lerp(p.vis,p.y,1-Math.exp(-dt*16)):p.y}

/* ---------- the people ---------- */
const placeOf=a=>W.place(a.x,a.y,a.z);
function next(w,a){const part=dayOf(w.hour),L=a.q.trip&&w.day%3===1&&a.q.trip[part]||a.q.day[part]||a.q.day.all;if(part!==a.part&&!a.q.pass){a.part=part;a.round=(w.day+a.i)%L.length-1}a.round=(a.round+1)%L.length;let[n,s,hold]=L[a.round];
 if(n===a.spot&&L.length>1){a.wait=s*.5+4;return}
 if(n!==a.goal&&w.people.some(b=>b!==a&&(b.goal===n)))return a.wait=3; // taken: try the next thing on the list
 a.dwell=s;a.hold=hold||null;send(a,n)}
// two who are out together: the second keeps at the first one's side, or a few steps behind
function beside(w,a,dt){const b=w.people.find(q=>q.id===a.q.with),g=a.q.gap,c=Math.cos(b.f),s=Math.sin(b.f),side=b.spot?.72:.62,tx=b.x+(g?-c*g*(b.spot?.45:1):0)-s*(g?.35:side),tz=b.z+(g?-s*g*(b.spot?.45:1):0)+c*(g?.35:side);let dx=tx-a.x,dz=tz-a.z,d=hyp(dx,dz);if(d>9){a.x=tx;a.z=tz;a.y=b.y;a.sp=0;return}
 a.at=b.at;a.goal=a.id+'@';a.spot=null;const v=b.sp<.1&&d<.3?0:Math.min(a.q.pace*1.35,b.sp*.6+d*1.6);a.sp=lerp(a.sp,d>.05?v:0,1-Math.exp(-dt*6));if(d>.02){const k=Math.min(d,a.sp*dt);a.x+=dx/d*k;a.z+=dz/d*k}a.gait+=a.sp*dt;
 const toB=Math.atan2(b.z-a.z,b.x-a.x),f=a.sp>.35?Math.atan2(dz,dx)*.5+b.f*.5:b.spot&&!g?toB+.6:b.f;a.f+=wrap((a.sp>.35?b.f:f)-a.f)*Math.min(1,dt*5);a.look=!g&&b.sp<1.6&&Math.sin(w.t*.31)>-.2?toB:null;const fl=floorAt(a.x,a.z,a.y+.5,.12);if(fl.y>-8)a.y+=clamp(fl.y-a.y,-dt*3,dt*3)}
function people(w,dt){const p=w.p;
 for(const a of w.people){a.ghost=Math.max(0,a.ghost-dt);if(a.own){a.own(w,a,dt);continue}
  if(a.talk){a.sp=lerp(a.sp,0,1-Math.exp(-dt*9));const f=Math.atan2(p.z-a.z,p.x-a.x);if(!a.sit)a.f+=wrap(f-a.f)*Math.min(1,dt*7);a.look=f;continue}
  if(a.q.with){beside(w,a,dt);continue}
  a.look=null;const pd=hyp(p.x-a.x,p.z-a.z),here=Math.abs(p.y-a.y)<1.3;
  if(a.spot){const s=SPOTS[a.spot];a.sp=0;a.f+=wrap(s[3]*Math.PI/180-a.f)*Math.min(1,dt*5);const st=SEATED[s[4]]?1:0;a.sit+=clamp(st-a.sit,-dt*2.4,dt*2.4);if(here&&pd<2.6)a.look=Math.atan2(p.z-a.z,p.x-a.x);
   a.wait-=dt;if(a.wait<=0&&!(w.chat&&w.chat.who.includes(a.id)))next(w,a);continue}
  if(a.sit>0){a.sit=Math.max(0,a.sit-dt*2.4);if(a.sit>.02)continue}
  const g=a.path[0];if(!g){a.spot=a.goal;a.wait=a.dwell||10;continue}
  let dx=g.x-a.x,dz=g.z-a.z,d=hyp(dx,dz);
  // the crossing: look first
  let stop=false;const cr=g.k&&crossing(a.at,g.k);if(cr){if(!a.cross){a.cross=1;a.crossX=cr.x}if(a.cross===1){if(w.cars.every(c=>safe(c,cr.x)))a.cross=2;else stop=true}}else a.cross=0;for(const t of w.trams)if(t.v>.05&&a.y<1&&Math.abs(a.x-t.x)<3.2&&Math.abs(a.x-t.x)>1.3&&(t.x-a.x)*dx>0&&Math.abs(a.z-t.z-t.dir*2.5)<8.5)stop=true;
  let ux=d>1e-4?dx/d:0,uz=d>1e-4?dz/d:0;
  // you in the way: slow down, step round you, and if that fails walk on through
  if(here&&pd<1.15&&(p.x-a.x)*ux+(p.z-a.z)*uz>.1*pd&&a.ghost<=0){a.blocked+=dt;if(a.blocked<.7)stop=true;else{const side=((p.x-a.x)*-uz+(p.z-a.z)*ux)>0?-1:1;ux+=-uz*side*.9;uz+=ux*side*.9;const l=hyp(ux,uz);ux/=l;uz/=l}if(a.blocked>2.2)a.ghost=2.5}else a.blocked=Math.max(0,a.blocked-dt*2);
  for(const m of[w.moped,w.bike]){const mx=m.x-a.x,mz=m.z-a.z,md=hyp(mx,mz);if(!m.up&&md<1.2&&d>.8&&Math.abs(m.y-a.y)<.6&&mx*ux+mz*uz>-.1){const side=mx*-uz+mz*ux>0?-1:1,k=1.3*(1.2-md)+.25;ux+=-uz*side*k;uz+=ux*side*k;const l=hyp(ux,uz);ux/=l;uz/=l}} // round a parked moped
  const want=stop?0:a.q.pace*(d<.5&&g.end?.6:1);a.sp+=clamp(want-a.sp,-dt*5,dt*3);
  a.f+=wrap(Math.atan2(uz,ux)-a.f)*Math.min(1,dt*7);const s=Math.min(a.sp*dt,d);a.x+=ux*s;a.z+=uz*s;a.gait+=s;
  const fl=floorAt(a.x,a.z,a.y+.5,.12);if(fl.y>-8)a.y+=clamp(fl.y-a.y,-dt*3,dt*3);
  dx=g.x-a.x;dz=g.z-a.z;if(hyp(dx,dz)<(g.end?.05:.22)){if(g.k){a.at=g.k}a.path.shift();if(!a.path.length){a.spot=a.goal;a.wait=a.dwell||10;a.x=g.x;a.z=g.z}}
 }
 chat(w,dt)}
// two neighbours who end up near each other have a word
function chat(w,dt){const T=root.WORDS;if(!T)return;
 if(w.ev.some(e=>e.k==='nine')){const n=w.people.find(a=>a.id==='nell'),c=T.CHATS.find(c=>c.bell);if(n&&c&&!n.talk&&/^jetty/.test(n.spot||'')){w.ev.push({k:'bell'});if(!w.chat)w.chat={who:c.who,lines:c.lines,i:0,t:3}}}if(w.chat){const c=w.chat;c.t-=dt;if(w.people.some(a=>a.talk&&c.who.includes(a.id))){w.chat=null;return}if(c.t<=0){c.i++;if(c.i>=c.lines.length){w.chat=null;w.chatT=9+w.rnd()*8}else c.t=1.4+c.lines[c.i][1].length*.055}return}
 w.chatT-=dt;if(w.chatT>0)return;w.chatT=2;const opt=[];for(const c of T.CHATS){if(c.bell)continue;const a=w.people.find(q=>q.id===c.who[0]),b=w.people.find(q=>q.id===c.who[1]);if(!a||!b||!a.spot||!b.spot||a.talk||b.talk||Math.abs(a.y-b.y)>1||hyp(a.x-b.x,a.z-b.z)>4.2||placeOf(a).id!==placeOf(b).id)continue;if(a.wait<7||b.wait<7)continue;opt.push(c)}
 if(!opt.length)return;const far=c=>{const a=w.people.find(q=>q.id===c.who[0]);return hyp(a.x-w.p.x,a.z-w.p.z)<16?0:9};opt.sort((a,b)=>(a.n||0)+far(a)-(b.n||0)-far(b));const c=opt[0];c.n=(c.n||0)+1+w.rnd()*.5;w.chat={who:c.who,lines:c.lines,i:0,t:1.4+c.lines[0][1].length*.055}}

/* ---------- the cars ---------- */
const LINE=2.6; // half the crossing, with room to stop
const onCross=(x,z)=>Math.abs(z)<4.15&&W.CROSS.some(k=>Math.abs(x-k.x)<1.8),crossing=(p,q)=>W.CROSS.find(k=>p===k.n&&q===k.s||p===k.s&&q===k.n);
const ahead=(c,x)=>(x-c.x)*c.dir-c.l/2;
const safe=(c,X)=>{if(c.flow&&!c.arch)return true;const g=ahead(c,X)-LINE;return g<-c.l-LINE*2+1||c.v<.4&&g>-.6||g>c.v*c.v/7+3};
const EAST=134,WEST=-124;
function cars(w,dt){const p=w.p,want=W.CROSS.map(k=>w.people.some(a=>a.cross&&a.crossX===k.x&&(a.at===k.n||a.at===k.s)||a.y<.5&&a.y>-.5&&Math.abs(a.x-k.x)<1.8&&Math.abs(a.z)<4.15)||p.y<1&&p.y>-.5&&!p.sit&&Math.abs(p.x-k.x)<1.7&&Math.abs(p.z)<4.9);
 for(const c of w.cars){let gap=70;W.CROSS.forEach((k,i)=>{if(!want[i])return;const g=ahead(c,k.x)-LINE;if(g>-.7&&(g>c.v*c.v/11-.3))gap=Math.min(gap,g)});
  for(const o of w.cars)if(o!==c&&o.lane===c.lane){const q=ahead(c,o.x)-o.l/2;if((o.x-c.x)*c.dir>0)gap=Math.min(gap,q-1.6)}
  const body=(x,y,z)=>{if(y>.75||y<-.6||Math.abs(z-c.lane)>c.w/2+.55)return;const q=ahead(c,x);if(q>-.5&&q<14)gap=Math.min(gap,q-1.1)};body(p.x+p.vx*.25,p.y,p.z+p.vz*.25);body(p.x,p.y,p.z);for(const a of w.people)body(a.x,a.y,a.z);body(w.cat.x,w.cat.y,w.cat.z);
  if(c.kind==='bus'){const q=(-15.2-c.x)*c.dir-c.l/2;if(!c.done&&q>-.6&&q<30){gap=Math.min(gap,q);if(c.v<.15&&q<.8){c.stop+=dt;if(c.stop>6){c.done=true;c.stop=0}}}if(c.x<-24)c.done=false}
  const v=gap<=0?0:Math.min(c.max,Math.sqrt(2*3.4*gap));c.v=v<c.v?Math.max(v,c.v-dt*(gap<1.5?40:9)):Math.min(v,c.v+dt*2.3);
  c.x+=c.v*c.dir*dt;c.roll+=c.v*dt;c.brake=v<c.v-.05||c.v<.1;
  if(c.kind==='bus'&&c.dir>0&&c.x>84&&c.was<=84)w.ev.push({k:'nine'});c.was=c.x;
  if(c.dir>0?c.x>EAST:c.x<WEST){ // out of sight: round the block, and in again when there is room
   const back=w.cars.filter(o=>o!==c&&o.lane===c.lane).reduce((m,o)=>Math.min(m,o.x*c.dir-o.l/2),99);c.x=c.dir*Math.min((c.dir>0?WEST:-EAST)-w.rnd()*14,back-c.l/2-7)}
  shape(c)}}

/* ---------- the cat and the pigeons ---------- */
const CATS=[['p3',-7.2,-10.4,1],['p4',-1.3,-11,2],['n3b',9.6,-6.1,1],['sh7',1.2,-8.9,1],['h1',12.9,-9.2,3],['b2',13.7,1.2,1],['c11',17.75,8.35,1],['r3',7,-10.8,F2],['r6',2.6,-9.6,F2],['w2',10.6,12.4,1],['p2',-16.9,-10.7,2]];
function cat(w,dt){const c=w.cat,p=w.p;c.pet=Math.max(0,c.pet-dt);if(c.pet>0){c.f+=wrap(Math.atan2(p.z-c.z,p.x-c.x)+(c.side||0)-c.f)*Math.min(1,dt*4);c.sp=0;return}
 if(!c.path.length){c.sp=0;c.wait-=dt;if(c.wait<=0){const k=(c.k+1+(w.rnd()*(CATS.length-1)|0))%CATS.length,s=CATS[k];c.k=k;c.path=W.route(c.at,s[0]).map(n=>({k:n,x:N[n][0],z:N[n][2]}));c.path.push({x:s[1],z:s[2]});c.wait=16+w.rnd()*24;c.pose=['sit','lie'][w.rnd()*2|0]}return}
 const g=c.path[0],dx=g.x-c.x,dz=g.z-c.z,d=hyp(dx,dz);let v=2;if(g.k&&(c.at==='xN'&&g.k==='xS'||c.at==='xS'&&g.k==='xN')&&!c.go){if(w.cars.every(k=>safe(k,-2.5)))c.go=true;else v=0}else if(!(g.k==='xN'||g.k==='xS'))c.go=false;
 if(c.go&&w.cars.some(q=>{const e=(q.lane-c.z)*Math.sign(dz);return e>-.2&&e<q.w/2+.75&&Math.abs(q.x-c.x)<q.l/2+.35+q.v*.45})){v=0;c.sp=Math.min(c.sp,.4)} // one is going by: wait for it in the middle
 c.sp+=clamp(v-c.sp,-dt*8,dt*5);c.f+=wrap(Math.atan2(dz,dx)-c.f)*Math.min(1,dt*9);const s=Math.min(d,c.sp*dt);if(d>1e-4){c.x+=dx/d*s;c.z+=dz/d*s}c.gait+=s;const fl=floorAt(c.x,c.z,c.y+.45,.1);if(fl.y>-8)c.y+=clamp(fl.y-c.y,-dt*4,dt*4);
 if(d-s<.12){if(g.k)c.at=g.k;c.path.shift();c.go=false}}
// the city's flocks: four spots each. Only the flock near you is there to see: SITES are its spots
const FLOCKS=[[[-7.4,F0,-10.9,1.6],[7.2,F2+.0,-13.6,1.4],[-12.4,F0,5.4,.9],[-19.5,F0,-17.2,1.1]],
 [[587.4,0.15,-541.4,1.1],[587.4,0.15,-530.6,1.4],[584.3,0.15,-523,1.1],[598.6,6.8,-518.4,1.4]],
 [[550.2,0.15,-423.9,1.1],[534.7,0.15,-418.6,1.1],[553.8,0.15,-437.7,1.4],[548,0.15,-449.6,1.2]],
 [[461.6,0.15,-11.2,1.4],[476.2,0.15,12.7,1.1],[466.8,0.15,12.7,1.2],[452,6.5,9,1.1]],
 [[366.1,0.47,-448.5,1],[353.3,0.15,-430.3,1.2],[369.1,0.15,-453.8,1.2],[374.8,0.15,-437.7,1.2]],
 [[298.5,0.47,-120.4,1.2],[288.2,0.15,-103.7,1],[292,0.15,-126.9,1.1],[282.7,0.15,-114.5,1.1]],
 [[286.8,0.15,-262.8,1.1],[280.2,0.15,-273,1.4],[262.3,0.15,-242.2,1.5],[277.2,0.15,-252.5,1.5]],
 [[-341.6,0.15,-126,1.1],[-321.9,0.15,-125.7,1.3],[-329.4,0.15,-148.9,1.2],[-317,0.15,-140.3,1.1]],
 [[-182,0.15,-250.7,1.4],[-169.3,0.15,-242.8,1.2],[-165.3,0.15,-265.3,1.2],[-161.5,0.15,-248,1.1]],
 [[-408.1,0.15,297.4,1.3],[-412.2,0.15,305.3,1.3],[-409.7,0.15,284.3,1.4],[-425.8,0.15,278.7,1.1]],
 [[484.6,0.15,-238.9,1.1],[500.8,0.15,-236.3,1],[515.2,0.15,-240.9,1.3],[512,0.15,-256.2,1]],
 [[-335.4,0.15,-310.2,1.3],[-318.2,0.15,-329.5,1.2],[-309.3,0.15,-321.9,1.1],[-325.3,0.15,-305.7,1.4]],
 [[1306.6,6.23,-890,1.1],[1321.1,6.59,-896.1,1.2],[1326,6.59,-893.8,1.1],[1293.7,2.91,-883.5,1]],
 [[380.1,16.66,-1988.7,1.2],[377.4,16.66,-1993.2,1.5],[365.8,16.27,-1987.5,1.1],[360.5,16.27,-1990.7,1]],
 [[130.6,0.15,87.6,1.4],[143.9,0.15,78.3,1],[125.3,0.15,102.4,1.1],[125.7,0.15,94.6,1.1]],
 [[-1300.7,1.25,304.1,1.2],[-1293.5,1.25,306.7,1.3],[-1302.8,1.67,300.3,1.4],[-1276.9,5.55,277.5,1.2]],
 [[174.9,6.47,-410,1.5],[168.4,0.15,-377.7,1.3],[167.8,0.15,-383.5,1.5],[149.9,7.05,-402,1.1]],
 [[-295.3,0.15,188.3,1.1],[-273.1,0.15,197.8,1.2],[-280.9,0.15,206.6,1.2],[-269.9,0.15,180.7,1.2]]];
const SITES=FLOCKS[0].slice();
function flock(w){const p=w.p;w.flT=30;const o=w.flP||[p.x,p.z],far=hyp(p.x-o[0],p.z-o[1])>30;w.flP=[p.x,p.z];if(w.birds.some(b=>hyp(b.x-p.x,b.z-p.z)<78))return;let k=-1,d=74;FLOCKS.forEach((L,i)=>{const e=Math.min(...L.map(s=>hyp(s[0]-p.x,s[2]-p.z)));if(e<d&&(e>36||far)){d=e;k=i}});if(k<0)return;SITES.splice(0,4,...FLOCKS[k]);w.site=w.rnd()*4|0;for(const b of w.birds){const S=SITES[w.site],a=w.rnd()*6.3,r=Math.sqrt(w.rnd())*S[3];Object.assign(b,{x:S[0]+Math.cos(a)*r,y:S[1],z:S[2]+Math.sin(a)*r,site:w.site,fly:0,flit:0,own:null})}}
function birds(w,dt){if(!(--w.flT>0))flock(w);const p=w.p;let scare=!!w.shoo;w.shoo=false;for(const b of w.birds)if(!b.fly&&Math.abs(p.y-b.y)<1.6&&hyp(p.x-b.x,p.z-b.z)<(p.sp>3?3.4:w.tame>0&&!(p.sp>.5)?.5:1.5))scare=true;
 if(scare){for(const b of w.birds)if(b.flit){b.flit=0;b.fly=0}const s=w.birds[0].site;w.site=(s+1+(w.rnd()*3|0))%4;w.ev.push({k:'birds'});for(const b of w.birds)if(!b.fly){const S=SITES[w.site],a=w.rnd()*6.3,r=Math.sqrt(w.rnd())*S[3];b.fly=1e-3;b.d=w.rnd()*.25;b.from=[b.x,b.y,b.z];b.to=[S[0]+Math.cos(a)*r,S[1],S[2]+Math.sin(a)*r];b.site=w.site;b.up=3.5+w.rnd()*2}}
 for(const b of w.birds){if(b.fly){if(b.d>0){b.d-=dt;continue}const L=hyp(b.to[0]-b.from[0],b.to[2]-b.from[2]);b.fly=Math.min(1,b.fly+dt*7/(L+6));const t=b.fly,e=t*t*(3-2*t);b.x=lerp(b.from[0],b.to[0],e);b.z=lerp(b.from[2],b.to[2],e);b.y=lerp(b.from[1],b.to[1],e)+Math.sin(Math.PI*t)*(b.up+Math.max(0,8.6-Math.max(b.from[1],b.to[1])));b.f=Math.atan2(b.to[2]-b.from[2],b.to[0]-b.from[0]);if(t>=1){b.fly=0;b.y=b.to[1]}}
  else if(!b.own){b.peck-=dt;if(b.peck<0){b.peck=.6+w.rnd()*2.4;b.f+=(w.rnd()-.5)*2.4;b.hop=.25}if(b.hop>0){b.hop-=dt;const S=SITES[b.site],x=b.x+Math.cos(b.f)*dt*.7,z=b.z+Math.sin(b.f)*dt*.7;if(hyp(x-S[0],z-S[2])<S[3]){b.x=x;b.z=z}else b.f+=2}}}}

// one heron, three places to stand
const HERON=[[81.6,-38.5],[91,-27],[81.5,-24.5]];
function heron(w,dt){const h=w.heron,p=w.p;if(h.fly){h.fly=Math.min(1,h.fly+dt*3.4/(hyp(h.b[0]-h.a[0],h.b[1]-h.a[1])+4));const t=h.fly,e=t*t*(3-2*t);h.x=lerp(h.a[0],h.b[0],e);h.z=lerp(h.a[1],h.b[1],e);h.up=Math.sin(Math.PI*t)*4.5;h.f=Math.atan2(h.b[1]-h.a[1],h.b[0]-h.a[0]);if(t>=1){h.fly=0;h.up=0}}
 else{h.wait-=dt;if(h.wait<0||hyp(p.x-h.x,p.z-h.z)<(p.sp>3?7:3.6)){h.k=(h.k+1+(w.rnd()*2|0))%3;h.a=[h.x,h.z];h.b=HERON[h.k];h.fly=1e-3;h.wait=70+w.rnd()*80}}}

// up the river: sheep that move over for you, rabbits that don't wait, and one deer
const HX=W.HX||0,HZ=W.HZ||0,FIELD=[83.8+HX,98.4+HX,-97.6+HZ,-89.2+HZ],WARREN=[[79.4,-100.6],[83.6,-108.6],[86.4,-114.6],[95.4,-111.6],[82.2,-119.6],[93.6,-127.6]],GLADE=[[103.6,-124.2],[93.4,-121],[99,-134.4],[85,-128.4]];for(const L of[WARREN,GLADE])for(const q of L){q[0]+=HX;q[1]+=HZ}
function field(w,dt){const p=w.p;if(!w.sheep){w.sheep=[];for(let i=0;i<7;i++)w.sheep.push({x:HX+85+(i*5.3)%12.6,z:HZ-96.6+(i*2.9)%6.8,f:i*1.7,sp:0,wait:w.rnd()*8,gait:0,i});w.rabbits=[0,1,3,4].map((k,i)=>({k,x:WARREN[k][0],z:WARREN[k][1],f:i,run:0,hop:0}));w.deer={k:0,x:GLADE[0][0],z:GLADE[0][1],f:2.4,run:0,gait:0,wait:80}}
 if(p.z>-60+HZ)return;
 for(const a of w.sheep){const dx=a.x-p.x,dz=a.z-p.z,d=hyp(dx,dz),here=Math.abs(p.y-W.BEEY)<1.2;let gx=0,gz=0,v=0;
  if(here&&d<1.9){gx=dx/(d||1);gz=dz/(d||1);v=p.sp>3?2.6:1.3;if(d<.62&&d>1e-3){const q=(.62-d)*.5;p.x-=dx/d*q;p.z-=dz/d*q}}
  else if(a.tx!==undefined){gx=a.tx-a.x;gz=a.tz-a.z;const l=hyp(gx,gz);if(l<.3){a.tx=undefined;a.wait=5+w.rnd()*14}else{gx/=l;gz/=l;v=.55}}
  else if((a.wait-=dt)<0){a.tx=lerp(FIELD[0],FIELD[1],w.rnd());a.tz=lerp(FIELD[2],FIELD[3],w.rnd())}
  for(const b of w.sheep)if(b!==a){const ex=a.x-b.x,ez=a.z-b.z,e=hyp(ex,ez);if(e<1.2&&e>1e-3){a.x+=ex/e*dt*.8;a.z+=ez/e*dt*.8}}
  a.sp+=clamp(v-a.sp,-dt*4,dt*4);if(v>0)a.f+=wrap(Math.atan2(gz,gx)-a.f)*Math.min(1,dt*5);a.x=clamp(a.x+Math.cos(a.f)*a.sp*dt,FIELD[0],FIELD[1]);a.z=clamp(a.z+Math.sin(a.f)*a.sp*dt,FIELD[2],FIELD[3]);a.gait+=a.sp*dt}
 for(const a of w.rabbits){if(!a.run&&hyp(p.x-a.x,p.z-a.z)<(p.sp>3?6.5:4.2)){let k=a.k;for(let n=1;n<WARREN.length;n++){const j=(a.k+n)%WARREN.length;if(!w.rabbits.some(b=>b.k===j)&&hyp(p.x-WARREN[j][0],p.z-WARREN[j][1])>6){k=j;break}}if(k!==a.k){a.k=k;a.run=1}}
  if(a.run){const dx=WARREN[a.k][0]-a.x,dz=WARREN[a.k][1]-a.z,d=hyp(dx,dz);a.f+=wrap(Math.atan2(dz,dx)-a.f)*Math.min(1,dt*14);const s=Math.min(d,6.6*dt);a.x+=dx/(d||1)*s;a.z+=dz/(d||1)*s;a.hop+=s;if(d<.1)a.run=0}}
 const h=w.deer;if(!h.run&&((h.wait-=dt)<0||hyp(p.x-h.x,p.z-h.z)<(p.sp>3?12:7.5))){h.k=GLADE.map((g,k)=>[k===h.k?-1:hyp(p.x-g[0],p.z-g[1])+w.rnd()*3,k]).sort((a,b)=>b[0]-a[0])[0][1];h.run=h.wait<0?1.1:7.4;h.wait=60+w.rnd()*60}
 if(h.run){const g=GLADE[h.k],dx=g[0]-h.x,dz=g[1]-h.z,d=hyp(dx,dz);h.f+=wrap(Math.atan2(dz,dx)-h.f)*Math.min(1,dt*6);const s=Math.min(d,h.run*dt);h.x+=dx/(d||1)*s;h.z+=dz/(d||1)*s;h.gait+=s;if(d<.15)h.run=0}}

/* ---------- a streetcar: one track, there and back, with stops. It waits for anybody who's in its way ---------- */
function tramShape(a){const x=a.x,z=a.z,L=3.9,X=(x0,x1,z0,z1,y0,y1)=>({x0:x+x0,x1:x+x1,z0:z+z0,z1:z+z1,y0,y1});
 a.parts=[X(-1.1,1.1,-L,L,.12,.4),X(-1.1,1.1,-L,L,2.75,2.95)];for(const s of[-1,1]){const e=(u,v)=>[Math.min(s*u,s*v),Math.max(s*u,s*v)];a.parts.push(X(-1.1,1.1,...e(L-.12,L),.4,1.35));for(const q of[-1,1]){const w=q<0?[-1.1,-1.02]:[1.02,1.1];a.parts.push(X(w[0],w[1],...e(.1,1.75),.4,1.2));a.parts.push(X(w[0],w[1],...e(1.7,1.78),1.2,2.75));a.parts.push(X(q<0?-1:.62,q<0?-.62:1,...e(.15,1.7),.4,.82))}}}
function trams(w,dt){const p=w.p;for(const a of w.trams){const q=a.q;let gap=50;const st=q.stops.filter(z=>(z-a.z)*a.dir>.02).sort((m,n)=>(m-n)*a.dir)[0];
  if(a.wait>0){a.wait-=dt;a.v=0;if(a.wait<=0){w.ev.push({k:'tram',x:a.x,z:a.z});if(st===undefined)a.dir*=-1}if(a.wait>0||st===undefined){continue}}
  if(st!==undefined)gap=Math.min(gap,(st-a.z)*a.dir);const body=(x,y,z)=>{if(y>1.5||y<-.6||Math.abs(x-a.x)>1.5)return;const g=(z-a.z)*a.dir-3.9;if(g>-.4&&g<12)gap=Math.min(gap,g-1.4)};if(p.car!==a)body(p.x,p.y,p.z);for(const b of w.people)if(b.x<a.x+3&&b.x>a.x-3)body(b.x,b.y,b.z);
  const v=gap<=0?0:Math.min(q.max||3.4,Math.sqrt(2*.9*gap)+.05);a.v=v<a.v?Math.max(v,a.v-dt*(gap<1?20:2.2)):Math.min(v,a.v+dt*.9);a.z+=a.v*a.dir*dt;a.roll+=a.v*dt;
  if(st!==undefined&&Math.abs(st-a.z)<.03){a.z=st;a.v=0;a.wait=q.dwell||11}else if(st===undefined&&a.v<.01)a.wait=q.dwell||11;tramShape(a)}}

/* ---------- one step of the whole street ---------- */
function step(w,inp,dt=DT){w.t+=dt;mopAside(w,dt);mopAside(w,dt,w.bike);
 if(w.hold===null){w.hour+=dt*w.rate*(dayOf(w.hour)==='night'?4.5:1);if(w.hour>=24){w.hour-=24;w.day++}}else{let d=(w.hold-w.hour+24)%24;if(d>.02&&d<23.98){w.hour=(w.hour+Math.min(d,dt*Math.max(1.2,d*.9)))%24}}
 const Tr=W.TRAFFIC;(Tr?Tr.cars:cars)(w,dt);w.solid=(Tr?Tr.near(w):w.cars).concat(w.trams,w.moped,w.bike);if(W.RIDE)W.RIDE.move(w,dt);trams(w,dt);people(w,dt);cat(w,dt);birds(w,dt);heron(w,dt);w.p.ride?ride(w,inp,dt):(you(w,w.p.push?{mx:inp.mx,mz:inp.mz}:inp,dt),along(w,dt));field(w,dt);
 for(const D of w.doors){const d=D.d,cx=d.ax==='x'?(d.a+d.b)/2:d.t,cz=d.ax==='x'?d.t:(d.a+d.b)/2;if(Math.abs(cx-w.p.x)>62||Math.abs(cz-w.p.z)>62){D.o=0;D.was=0;continue}let want=0;const by=q=>{if(Math.abs(q.y-d.y)<1.2&&hyp(q.x-cx,q.z-cz)<1.75)want=1};by(w.p);for(const a of w.people)if(!a.spot)by(a);if(w.cat.path.length)by(w.cat);if(want&&D.o<.05&&!D.was)w.ev.push({k:'door',x:cx,y:d.y,z:cz});D.was=want;D.o+=clamp(want-D.o,-dt*1.6,dt*4.5)}
 for(const f of W.STEPS||[])f(w,dt)}

/* ---------- what is close enough to talk to, look at or sit on ---------- */
function focus(w){const p=w.p;if(w.talk||!p.on)return null;if(p.ride)return under(w).v<2.5?{kind:'off',o:under(w)}:null;let best=null,bs=9;if(p.push){const z=W.WALKIT&&W.WALKIT(p.x,p.y,p.z);if(z!=='lift'&&z!=='platform'){best={kind:z?'stand':'ride',o:p.push};bs=-.35}}const try_=(kind,o,x,y,z,r,bias)=>{if(Math.abs(y-p.y)>1.1)return;const dx=x-p.x,dz=z-p.z,d=hyp(dx,dz);if(d>r)return;const c=d>.05?(dx*Math.cos(p.f)+dz*Math.sin(p.f))/d:1;if(c<-.35&&d>.9)return;const s=d-c*.7+bias;if(s<bs){bs=s;best={kind,o}}};
 for(const a of w.people)if(!W.gone(a.x,a.z))try_('talk',a,a.x,a.y,a.z,2.5,-1.2);if(W.passFocus)W.passFocus(w,try_);for(const l of W.LOOKS)if(!l.off||!l.off(w))try_('look',l,l.x,l.y,l.z,l.r,.2);for(const f of W.FOCUS||[])f(w,try_);if(p.sit||p.push)return best;for(const m of[w.moped,w.bike])try_(W.WALKIT&&W.WALKIT(m.x,m.y,m.z)?'take':'ride',m,m.x,m.y,m.z,1.5,-.2);try_('cat',w.cat,w.cat.x,w.cat.y,w.cat.z,1.5,-.5);

 for(const s of W.SEATS)if(Math.abs(s.x-p.x)<3&&Math.abs(s.z-p.z)<3&&!w.people.some(a=>hyp(a.x-s.x,a.z-s.z)<.45&&Math.abs(a.y-s.y)<1||a.goal&&SPOTS[a.goal]&&hyp(SPOTS[a.goal][1]-s.x,SPOTS[a.goal][2]-s.z)<.3&&!a.spot))try_('sit',s,s.x,s.y,s.z,1.25,.5);
 return best}
function sitDown(w,s){const p=w.p;p.sit=Object.assign({bx:p.x,bz:p.z},s);p.x=s.x;p.z=s.z;p.f=s.f;p.vx=p.vz=p.sp=0;p.y=s.y;p.vis=s.y}
// a piece of the city that has just been fetched
function attach(w,P){solid(P.BOX);for(const d of P.DOORS)w.doors.push({d,o:0})}
root.SIM={SITES,DT,FEEL,PEOPLE,DAY,CATS,make,step,focus,sitDown,placeOf,dayOf,floorAt,sight,near,attach,getOn,getOff,pushIt,letGo,mopParts,mopStart,fits,nearest,wrap,clamp,lerp,hyp,KIND,onCross,SEATED,send};if(typeof module!=='undefined')module.exports=root.SIM;
})(typeof window!=='undefined'?window:globalThis);
