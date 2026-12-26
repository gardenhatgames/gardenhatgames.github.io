/* Level 4, lift the flap: a painted street where seven things open, and somebody sits behind each with a question.
   The questions go from left to right in the order they were typed. With more than seven, each one behind a flap hands you
   a sheet of paper with a few of them, so there is always just the one picture.
   The art is in halloween/art; LAY says where each piece goes, in the drawing's own units (the picture is 1600 by 860). */
{
const{esc,lines,longest,many,live,has,text}=FL,S='400 {} "Londrina Solid"',H='400 {} "Patrick Hand"';
const LAY={"at":{"scene":[-320,-260,2240,1340],"front-moon":[1036,16,288,288],"front-window":[626,208,260,223],"front-tree":[80,316,246,352],"front-door":[641,406,248,376],"front-sheet":[974,377,304,287],"front-pumpkin":[190,458,532,324],"front-crypt":[1331,388,238,330],"front-mail":[1180,624,142,162],"peek-door":[565,330,400,528],"peek-window":[550,132,412,375],"peek-tree":[4,240,398,504],"peek-sheet":[898,301,456,439],"peek-moon":[960,-60,440,440],"peek-pumpkin":[172,440,568,360],"peek-crypt":[1255,312,390,482],"glow-door":[585,350,360,488],"glow-window":[570,152,372,335],"glow-tree":[24,260,358,464],"glow-sheet":[918,321,416,399],"glow-moon":[980,-40,400,400],"glow-pumpkin":[192,460,528,320],"glow-crypt":[1275,332,350,442],"card-door":[845,390,280,408],"card-window":[378,192,292,255],"card-tree":[282,300,278,384],"card-sheet":[958,104,336,319],"card-pumpkin":[232,320,448,240],"card-crypt":[1105,372,270,362],"card-moon":[1280,0,320,320],"peek-mail":[1136,580,230,250],"glow-mail":[1136,580,230,250],"letter":[490,116,550,652],"stamp":[870,140,120,132],"postmark":[740,150,220,120],"flag-up":[1330,600,100,150],"flag-down":[1330,600,100,150]},"flap":{"moon":["r",1050,30,260,260],"window":["l",640,222,232,195],"tree":["r",94,330,218,324],"door":["r",655,420,220,348],"sheet":["t",988,392,276,258],"pumpkin":["t",262,530,388,180],"crypt":["l",1345,402,210,302],"mail":["b",1196,640,110,130]}};
// the flaps, from left to right: what each is called, where its creature hides, the part of its inside you can write on, and which questions it likes
const FLAPS=[
 {k:'tree',n:'The door in the tree',hide:'30% 0',box:[331,376,182,262],like:{any:12,one:8,yn:6,long:4,short:4,num:4}},
 {k:'pumpkin',n:"The pumpkin's lid",hide:'12% -4%',box:[322,384,268,94],like:{scale:13,yn:7,num:6,short:5,date:5}},
 {k:'window',n:'The shutter',hide:'-30% 0',box:[410,232,230,172],like:{one:11,yn:6,short:7,num:7,date:8,scale:9,any:6,long:5}},
 {k:'door',n:'The front door',hide:'40% 0',box:[893,486,164,262],like:{short:12,num:6,date:6,one:5,yn:5,long:4}},
 {k:'sheet',n:'The ghost on the washing line',hide:'0 -20%',box:[1012,168,228,200],like:{short:10,long:7,one:6,yn:6,date:7,num:7,any:5,scale:8}},
 {k:'moon',n:'The moon',hide:'0 -25%',box:[1352,72,176,174],like:{long:11,short:6,num:6,date:6,yn:6,one:3}},
 {k:'crypt',n:'The stone door',hide:'-30% 0',box:[1156,426,168,258],like:{yn:9,one:10,any:9,long:4,short:4,num:5}}];
const src=n=>`halloween/art/${n}.webp`,TINT=['','hue-rotate(-38deg) brightness(.92)','hue-rotate(-75deg) brightness(.92)','hue-rotate(165deg) saturate(.8)'];
// small pictures for choices that have one: things to bring, and a clock for any time
const PIC=[[/cand|sweet|treat|choc/i,'pic-bring-1'],[/cake|cook|pie|dessert|food|snack/i,'pic-bring-2'],[/drink|juice|soda|punch|cocoa|cider/i,'pic-bring-3'],[/game|card/i,'pic-bring-4'],[/music|song/i,0]];
const TIME=/^\s*(1[0-2]|0?[1-9])(?::([0-5]\d))?\s*([ap]\.?m\.?)?\s*$/i;
const NOTE='<svg class="im" viewBox="0 0 60 60" aria-hidden="true"><path d="M22 46V14L50 8V40" fill="none" stroke="#5b2a72" stroke-width="5" stroke-linejoin="round"/><path d="M22 22L50 16V8L22 14Z" fill="#5b2a72"/><ellipse cx="15" cy="47" rx="9" ry="7" fill="#7d3f98" transform="rotate(-18 15 47)"/><ellipse cx="43" cy="41" rx="9" ry="7" fill="#7d3f98" transform="rotate(-18 43 41)"/></svg>';
const clock=t=>{const[,h,m=0]=t.match(TIME),a=+m*6,b=(h%12)*30+m/2,hand=(d,l,w)=>`<path d="M30 32V${32-l}" stroke="#331a3a" stroke-width="${w}" stroke-linecap="round" transform="rotate(${d} 30 32)"/>`;return`<svg class="im" viewBox="0 0 60 60" aria-hidden="true"><path d="M14 54L20 46M46 54L40 46" stroke="#7a3a22" stroke-width="5" stroke-linecap="round"/><circle cx="16" cy="11" r="7" fill="#e0a53c"/><circle cx="44" cy="11" r="7" fill="#e0a53c"/><circle cx="30" cy="32" r="24" fill="#cf5530"/><circle cx="30" cy="32" r="18.500" fill="#fffaf0"/>${hand(a,14,3)}${hand(b,9.500,4)}</svg>`};
const pics=o=>{if(o.length<2||o.length>4)return null;if(o.every(t=>TIME.test(t)&&/:|m/i.test(t)))return o.map(clock);const r=o.map(t=>PIC.find(([x])=>x.test(t))?.[1]);return r.every(x=>x!=null)&&new Set(r).size==r.length?r.map(x=>x?`<img class="im" alt="" src="${src(x)}">`:NOTE):null};

/* ---------- how a question sits in w by h ---------- */
function set(it,w,h,big){const P=it.o.length?pics(it.o):null;
 for(const[s,b]of big?[[32,27]]:[[30,25],[27,23],[25,22],[23,20.5]]){
  if(!big&&longest(it.t,S)*s>w)continue;const q=lines(it.t,S,s,w),qh=q*s*1.04+7+(it.par?24:0);let c=null;
  if(it.k=='long'){if(!big)return null;c={h:300}}else if(it.k=='short'||it.k=='num'||it.k=='date')c={h:46};
  else if(it.k=='scale'){if(w<200)continue;for(const y of big?[64]:[52,46,42]){const z=Math.min(y,(w-12)/5);c={h:z+(it.lo||it.hi?b*.82+2:0),z};if(qh+c.h<=h)break}}
  else{const n=it.o.length,L1=Math.max(...it.o.map(o=>FL.width(o,H)))*b,gr=[];
   if(P){if(L1<=w/n-4&&w/n>=42)gr.push({c:n,rh:50+b*1.05+6,P});if(L1<=w/2-6)gr.push({c:2,rh:52+b*1.05+6,P});if(big)gr.push({c:n,rh:70,P})}
   for(const k of[1,2,3,4])if(k==1||n>k-1&&n>1){const cw=w/k-(k>1?8:0)-12;if(!big&&it.o.some(o=>longest(o,H)*b>cw))continue;const ln=Math.max(...it.o.map(o=>lines(o,H,b,cw)));if(k>1&&ln>2)continue;gr.push({c:k,rh:Math.max(38,ln*b*1.05+12)})}
   const ok=gr.map(g=>({...g,h:g.rh*Math.ceil(n/g.c)})).filter(g=>big||qh+g.h<=h);c=P&&ok.find(g=>g.P)||ok.sort((x,y)=>x.h-y.h)[0];if(!c)continue}
  if(big||qh+c.h<=h)return{s,b,q,qh,...c,all:qh+c.h}}return null}
// a page's questions, in their order, over the flaps: one each when there are enough flaps, or else a few on a sheet of paper
const fits=(its,f)=>its.length==1&&set(its[0],f.box[2],f.box[3]);
function hide(all){const g=[];for(const it of all)it.par?g.at(-1).push(it):g.push([it]);let G=g.flat().length<=7?g.flat().map(i=>[i]):[];
 if(!G.length&&all.length){const n=Math.min(7,g.length),size=all.length/n;let cur=[],done=0;g.forEach((x,i)=>{cur.push(...x);const rest=g.length-i-1,need=n-G.length-1;if(rest&&(done+cur.length>=size*(G.length+1)-.01||rest==need)&&need>0){done+=cur.length;G.push(cur);cur=[]}});G.push(cur)}
 const n=G.length,like=(x,f)=>{const s=fits(x,f);return s?(f.like[x[0].k]??2)+(s.P?2:0)-(30-s.s)*.25:0},memo={},best=(i,j)=>{if(i==n)return[0,[]];if(FLAPS.length-j<n-i)return null;return memo[i+'|'+j]??=(()=>{const a=best(i+1,j+1),t=a&&[a[0]+like(G[i],FLAPS[j]),[FLAPS[j],...a[1]]],b=best(i,j+1);return b&&(!t||b[0]>t[0])?b:t})()};
 return{its:all,G,at:best(0,0)[1]}}
const ring=i=>{const r=n=>Math.sin(i*7.3+n*2.1)*3.5;return`<svg class="ring" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="100" d="M${20+r(1)},${10+r(2)} C${60+r(3)},${-5+r(4)} ${101+r(5)},${12+r(6)} 98,${50+r(7)} C${97+r(8)},${88+r(9)} ${70+r(10)},101 ${46+r(11)},98 C${12+r(12)},98 ${-2+r(13)},${76+r(14)} 2,${46+r(15)} C${4+r(16)},${20+r(17)} ${24+r(18)},${4+r(19)} ${56+r(20)},${6+r(21)}"/></svg>`};
const PENCIL='<svg class="pencil" viewBox="0 0 40 40" aria-hidden="true"><path d="M5 35l4-12L28 4l8 8-19 19z" fill="#efa63a" stroke="#331a3a" stroke-width="2" stroke-linejoin="round"/><path d="M9 23l8 8-12 4z" fill="#fbe6c0" stroke="#331a3a" stroke-width="2" stroke-linejoin="round"/><path d="M5 35l2-5 3 3z" fill="#331a3a"/><path d="M24 8l8 8 4-4-8-8z" fill="#d8605e" stroke="#331a3a" stroke-width="2" stroke-linejoin="round"/></svg>';
function ask(it,A,f,i){const u=n=>`calc(var(--u)*${(n/10).toFixed(2)})`,st=`font-size:${u(f.s)}`,after=it.par?'<span class="after"></span>':'';
 if(it.o.length)return`<fieldset><legend class="q" style="${st}">${esc(it.t)}</legend><div class="picks" style="grid-template-columns:repeat(${f.c},minmax(0,1fr));grid-auto-rows:minmax(${u(f.rh-4)},auto);font-size:${u(f.b)}">${it.o.map((o,j)=>`<label class="pick"><input ${FL.attrs(it,j,A)}>${f.P?f.P[j]:''}<span>${esc(o)}</span>${ring(i+j)}</label>`).join('')}</div></fieldset>`;
 if(it.k=='scale')return`<fieldset><legend class="q" style="${st}">${esc(it.t)}</legend><div class="picks five" style="--z:${u(f.z)}">${many(5,j=>`<label class="pick"><input ${FL.attrs(it,j+1,A)} aria-label="${j+1} of 5"><img class="im" alt="" src="${src('pic-scare-'+(j+1))}">${ring(i+j)}</label>`)}</div>${it.lo||it.hi?`<div class="ends" style="font-size:${u(f.b*.8)}"><span>${esc(it.lo)}</span><span>${esc(it.hi)}</span></div>`:''}</fieldset>`;
 const long=it.k=='long';return`${after}<label class="q" for="a-${it.id}" style="${st}">${esc(it.t)}</label><label class="line${long?' rows':''}">${long?FL.pen(it,A,7):FL.pen(it,A)}${PENCIL}</label>`}

FL.levels.flaps={tall:true,fonts:['400 {} "Londrina Solid"','400 {} "Patrick Hand"'],css:`
:host{color-scheme:light}#root{--ink:#331a3a;--say:"Londrina Solid","Arial Narrow",sans-serif;--pen:"Patrick Hand","Comic Sans MS",cursive;position:relative;height:100%;overflow:hidden;background:linear-gradient(#2a1038,#7d2341 40%,#c5412f 58%,#3d1a40 80%,#1d0c27);color:var(--ink);font:400 calc(var(--u)*2.4)/1.2 var(--pen)}
fieldset,h1,h2,p,legend{margin:0;padding:0;border:0;font-weight:400}button{background:none;border:0;padding:0}
#view{position:relative;height:100%;overflow:hidden}#pic{position:absolute;left:50%;top:50%;width:calc(var(--u)*160);height:calc(var(--u)*86);margin:calc(var(--u)*-43) 0 0 calc(var(--u)*-80)}
.at{position:absolute;left:calc(var(--x)*var(--u)/10);top:calc(var(--y)*var(--u)/10);width:calc(var(--w)*var(--u)/10);height:calc(var(--h)*var(--u)/10)}
img{display:block;max-width:none;user-select:none;-webkit-user-drag:none;pointer-events:none}.art{filter:var(--tint,none)}
/* a flap: a front that turns on its hinge, then its inside coming down on the other side */
.hinge-l{--rx:0;--ry:-1;--in:100% 50%;--out:0 50%}.hinge-r{--rx:0;--ry:1;--in:0 50%;--out:100% 50%}
.hinge-t{--rx:1;--ry:0;--in:50% 100%;--out:50% 0}.hinge-b{--rx:-1;--ry:0;--in:50% 0;--out:50% 100%}
.front{transform-origin:var(--out);transform:perspective(calc(var(--u)*240)) rotate3d(var(--rx),var(--ry),0,0deg);transition:transform .28s ease-out;border-radius:var(--r,0)}
.todo .front{transform:perspective(calc(var(--u)*240)) rotate3d(var(--rx),var(--ry),0,27deg)}
.todo .front:hover,.todo .front:focus-visible{transform:perspective(calc(var(--u)*240)) rotate3d(var(--rx),var(--ry),0,42deg)}
.front:hover,.front:focus-visible{transform:perspective(calc(var(--u)*240)) rotate3d(var(--rx),var(--ry),0,12deg)}
.front:focus-visible{outline:calc(var(--u)*.45) dashed #fff3c4;outline-offset:calc(var(--u)*.6)}
.flap.open .front{transform:perspective(calc(var(--u)*130)) rotate3d(var(--rx),var(--ry),0,90deg);transition:transform .26s ease-in;pointer-events:none;outline:0}
.closing .front{transition:transform .34s cubic-bezier(.3,.7,.4,1.15) .24s}
.inside{transform-origin:var(--in);transform:perspective(calc(var(--u)*130)) rotate3d(var(--rx),var(--ry),0,-90deg);visibility:hidden;transition:transform .24s ease-in,visibility 0s .24s}
.open .inside{transform:none;visibility:visible;transition:transform .34s cubic-bezier(.2,.8,.4,1.1) .25s,visibility 0s .25s}
.flap.open,.flap.closing{position:relative;z-index:5}
.glow,.peek{opacity:0;transition:opacity .35s,translate .35s}
.todo .glow,.todo .peek{opacity:1}
.todo.open .glow,.todo.open .peek{opacity:0;transition-duration:.12s}
.peek{translate:var(--hide)}.todo .peek{translate:0 0}
#f-door .peek,#f-crypt .peek{z-index:1}


.free .peek,.free .glow{display:none}.free.open .front{transform:perspective(calc(var(--u)*130)) rotate3d(var(--rx),var(--ry),0,84deg);pointer-events:auto}
/* what is written on the inside */
.ask{position:absolute;display:flex;flex-direction:column;justify-content:center;text-align:center}.ask>fieldset{width:100%}
.q{display:block;width:100%;font-family:var(--say);line-height:1.04;padding-bottom:calc(var(--u)*.7);text-wrap:balance;overflow-wrap:break-word}.after{display:block;font-size:calc(var(--u)*1.9);height:calc(var(--u)*2.4);overflow:hidden;white-space:nowrap;text-overflow:ellipsis;opacity:.8}
.line{position:relative;display:block;cursor:text;height:calc(var(--u)*4.4)}.line input,.line textarea{display:block;width:100%;height:100%;border:0;border-radius:0;padding:0 .2em;background:none;font-size:calc(var(--u)*2.7);text-align:center;outline:0;resize:none;caret-color:#b3271f;appearance:none}.line input[type=date]{font-size:calc(var(--u)*2.2)}
.line::after{content:"";position:absolute;left:0;right:0;bottom:calc(var(--u)*-.1);height:calc(var(--u)*.9);background:center/100% 100% no-repeat url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 9' preserveAspectRatio='none'%3E%3Cpath d='M2 5C40 2 70 7 108 4S170 6 198 3' fill='none' stroke='%23331a3a' stroke-width='1.8' stroke-linecap='round' vector-effect='non-scaling-stroke'/%3E%3C/svg%3E")}
.rows{height:calc(var(--u)*11.7)}.rows::after{display:none}.rows textarea{line-height:calc(var(--u)*3.9);overflow:auto;background:repeating-linear-gradient(transparent 0 calc(var(--u)*3.72),#331a3a80 calc(var(--u)*3.74) calc(var(--u)*3.9)) local}
.line:focus-within::after{filter:brightness(0) saturate(100%) invert(20%) sepia(90%) saturate(2600%) hue-rotate(350deg)}.pencil{position:absolute;right:0;bottom:12%;width:calc(var(--u)*3.6);pointer-events:none;transition:opacity .2s}.line:focus-within .pencil,.line.has .pencil{opacity:0}
.picks{display:grid;gap:calc(var(--u)*.4) calc(var(--u)*.8)}.pick{position:relative;display:grid;justify-items:center;align-content:center;cursor:pointer;line-height:1.05;touch-action:manipulation;padding:0 calc(var(--u)*.6);overflow-wrap:anywhere}.im{width:calc(var(--u)*4.8);height:calc(var(--u)*4.8);object-fit:contain;transition:transform .15s}
.five{grid-template-columns:repeat(5,1fr);gap:0}.five .im{width:var(--z);height:var(--z)}.five .pick{padding:0}.ends{display:flex;justify-content:space-between;line-height:1.05;gap:1em}.ends span+span{text-align:right}
.pick:hover .im{transform:rotate(-5deg) scale(1.07)}.pick input{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer}
.ring{position:absolute;left:calc(var(--u)*-.35);top:calc(var(--u)*-.35);width:calc(100% + var(--u)*.7);height:calc(100% + var(--u)*.7);overflow:visible;pointer-events:none}.ring path{fill:none;stroke:#c22a20;stroke-width:calc(var(--u)*.42);stroke-linecap:round;vector-effect:non-scaling-stroke;opacity:0}.pick input:checked~.ring path{opacity:.92}.pick input:focus-visible~.ring{outline:calc(var(--u)*.3) dashed #331a3a;outline-offset:calc(var(--u)*.2);border-radius:calc(var(--u)*1)}
/* a question too long for its flap: the creature hands you a sheet of paper */
.paper{position:absolute;z-index:6;left:calc(50% - var(--pw)/2);top:max(calc(var(--u)*1),calc(50% - var(--ph)/2));width:var(--pw);max-height:calc(100% - var(--u)*2);overflow:auto;background:center/100% 100% no-repeat url(halloween/art/letter.webp);padding:calc(var(--u)*7.5) calc(var(--u)*6.500) calc(var(--u)*5);visibility:hidden;opacity:0;transform:scale(.2) rotate(6deg);transition:transform .3s ease-in,opacity .2s .1s,visibility 0s .3s}
.paper .ask{position:static}.paper .ask+.ask{margin-top:calc(var(--u)*2.6)}.paper .rows{height:calc(var(--u)*30)}.paper.on{visibility:visible;opacity:1;transform:none;transition:transform .4s cubic-bezier(.3,.8,.4,1.08) .15s,opacity .15s .15s}.paper .q{text-align:left}.paper .pick{padding-block:calc(var(--u)*.5)}
/* turning the page */
.turn{position:absolute;bottom:0;z-index:4;width:max(158px,calc(var(--u)*21));height:max(88px,calc(var(--u)*12));font:400 max(17px,calc(var(--u)*2.5))/1 var(--say);color:#331a3a}.turn svg{position:absolute;inset:0;width:100%;height:100%;filter:drop-shadow(0 -2px 5px #0006)}.turn span{position:absolute;bottom:calc(16% + 1px)}#nx{right:0}#nx span{right:6%}#pv{left:0}#pv svg{transform:scaleX(-1)}#pv span{left:6%}.turn:focus-visible{outline:3px dashed #fff3c4;outline-offset:-6px}.fin #nx svg path:first-child{fill:#ffc04a}
/* the letter in the mailbox */
#desk{position:absolute;inset:0;z-index:9;overflow:auto;padding:8px;visibility:hidden;background:#1a0828a6;opacity:0;transition:opacity .3s,visibility 0s .3s}#desk.on{visibility:visible;opacity:1;transition:opacity .3s}
#letter{--l:min(var(--u)*1.12,(100vw - 16px)/56);position:relative;margin:max(0px,calc(50vh - var(--bar)/2 - var(--l)*36)) auto 0;width:calc(var(--l)*55);min-height:calc(var(--l)*65.2);padding:calc(var(--l)*10.5) calc(var(--l)*6) calc(var(--l)*5);background:center/100% 100% no-repeat url(halloween/art/letter.webp);font-size:calc(var(--l)*2.75);line-height:1.35;display:flex;flex-direction:column}
#letter h2{font:400 1.7em/1.05 var(--say);padding-right:28%;overflow-wrap:break-word}#letter dl{margin:.7em 0 0}#letter dt{overflow-wrap:anywhere}#letter dd{margin:0 0 .55em}
.gap{border-bottom:calc(var(--l)*.2) solid #331a3a80;padding:0 .3em;line-height:1.15;text-align:left;font-size:1.12em;color:#8b2a1f;overflow-wrap:anywhere;white-space:pre-wrap}.gap.blank{color:#331a3a;opacity:.72;min-width:5em;border-bottom-style:dashed}.gap:hover{background:#ffd96b80}
#stamp{position:absolute;right:calc(var(--l)*4.6);top:calc(var(--l)*3);width:calc(var(--l)*11);rotate:3deg;opacity:0;scale:1.7;transition:scale .22s ease-in,opacity .1s}#mark{position:absolute;right:calc(var(--l)*8);top:calc(var(--l)*4.6);width:calc(var(--l)*20);opacity:0;transition:opacity .15s .3s}.sent #stamp,.sent #mark{opacity:1;scale:1}
#foot{margin-top:auto;padding-top:1em;display:flex;flex-wrap:wrap;gap:.6em 1.4em;align-items:center}#send{font:400 calc(var(--l)*3.4)/1 var(--say);background:#c22a20;color:#fff6e2;padding:.5em 1em .55em;border-radius:1.4em 1.1em 1.5em 1.2em/1.2em 1.5em 1.1em 1.4em;min-height:44px}#send:hover{background:#a51f18}.plain{text-decoration:underline;text-underline-offset:.2em;min-height:44px}#foot small{font-size:calc(var(--l)*2.3);line-height:1.3;flex-basis:100%}#letter :focus-visible{outline:3px dashed #331a3a;outline-offset:4px}#letter:focus{outline:0}
#empty{position:absolute;left:0;right:0;top:calc(var(--u)*3);text-align:center;color:#fff3c4;font:400 calc(var(--u)*3)/1.2 var(--say)}
/* a small window: the picture stays tall and slides sideways, like a long page */
.slide #view{overflow:auto;overscroll-behavior:contain}.slide #pic{position:relative;left:0;top:0;overflow:hidden;margin:var(--gap) 0 0}
.leaf{display:none}
@media(prefers-reduced-motion:no-preference){.move .leaf{display:block;position:absolute;z-index:3;top:-4%;width:calc(var(--u)*1.6);height:calc(var(--u)*1);border-radius:80% 10% 80% 10%;pointer-events:none;animation:fall 15s linear infinite;animation-delay:var(--d)}.move .todo .glow{animation:flick 5.3s linear infinite}}
@keyframes fall{0%{transform:translate(0,0) rotate(0);opacity:0}6%{opacity:1}35%{transform:translate(calc(var(--u)*7),calc(var(--u)*26)) rotate(150deg)}62%{transform:translate(calc(var(--u)*1),calc(var(--u)*50)) rotate(80deg)}94%{opacity:1}100%{transform:translate(calc(var(--u)*8),calc(var(--u)*82)) rotate(260deg);opacity:0}}
@keyframes flick{0%,100%{opacity:1}12%{opacity:.84}20%{opacity:.97}47%{opacity:.78}55%{opacity:1}80%{opacity:.88}}
@media(prefers-reduced-motion:reduce){*{transition-duration:.01s!important;transition-delay:0s!important;animation:none!important}}`,
open(root,api){
 let pgs=[],open=null,sent=false,desk=false,moving=false,turn=0;const $=i=>root.querySelector('#'+i),all=(s,r=root)=>[...r.querySelectorAll(s)],calm=()=>FL.calm();
 root.innerHTML='<div id="view"></div><div id="over"></div><div id="desk"><section id="letter" role="dialog" aria-modal="true" aria-labelledby="hello" tabindex="-1"></section></div>';
 const view=$('view'),over=$('over'),page=()=>Math.min(api.page,pgs.length-1),now=()=>pgs[page()]?.its||[],el=k=>root.querySelector('#f-'+k),of=it=>pgs[page()].at[pgs[page()].G.findIndex(g=>g.includes(it))].k,group=k=>{const i=pgs[page()]?.at.findIndex(p=>p.k==k);return i>=0?pgs[page()].G[i]:[]};
 const put=(x,y,w,h)=>`--x:${x};--y:${y};--w:${w};--h:${h}`,layer=(n,c)=>`<img class="at art ${c}" alt="" src="${src(n)}" style="${put(...LAY.at[n])}">`;
 function sizes(){const w=api.w,h=api.h,slide=w<820;root.classList.toggle('slide',slide);const u=slide?Math.max(6.4,Math.min(h/86,10)):Math.min(w/160,h/86);root.style.setProperty('--u',u.toFixed(3)+'px');root.style.setProperty('--gap',Math.max(0,(h-u*86)/2).toFixed(1)+'px')}
 function flap(f,i){const k=f.k,g=group(k),it=fits(g,f)?g[0]:null,[side,x,y,w,h]=LAY.flap[k],[ix,iy,iw,ih]=LAY.at['front-'+k],rd=k=='moon'?'50%':k=='door'||k=='tree'?'45% 45% 0 0/30% 30% 0 0':'0';
  const btn=`<button type="button" class="front at" aria-expanded="false" style="${put(x,y,w,h)};--r:${rd}"><img class="at art" alt="" src="${src('front-'+k)}" style="${put(ix-x,iy-y,iw,ih)}"></button>`,peek=layer('peek-'+k,'peek');let ins='';
  if(it){const[cx,cy,cw,ch]=side=='l'?[x-w,y,w,h]:side=='r'?[x+w,y,w,h]:[x,y-h,w,h],s=set(it,f.box[2],f.box[3]);
   if(s){const[jx,jy,jw,jh]=LAY.at['card-'+k];ins=`<div class="inside at" inert style="${put(cx,cy,cw,ch)}"><img class="at" alt="" src="${src('card-'+k)}" style="${put(jx-cx,jy-cy,jw,jh)}"><div class="ask at" style="${put(f.box[0]-cx,f.box[1]-cy,f.box[2],f.box[3])}">${ask(it,api.A,s,i*5)}</div></div>`}}
  return`<div class="flap hinge-${side}" id="f-${k}" data-k="${k}" style="--hide:${f.hide}">${layer('glow-'+k,'glow')}${k=='door'||k=='crypt'?btn+peek:peek+btn}${ins}</div>`}
 function draw(){sizes();open=null;const items=api.items;
  pgs=FL.pages(items).map(p=>hide(p.its));const n=pgs.length,k=page();api.stay(k);const m=Math.max(...pgs.map(p=>p.its.length));
  api.say(m>7?'There are more questions than flaps, so some of them hand you a sheet of paper with a few on it.':'');
  root.style.setProperty('--tint',TINT[k%4]||'none');
  view.innerHTML=`<h1 class="sr">${esc(api.title)}</h1><p class="sr" id="left" role="status"></p><div id="pic">${layer('scene','scene')}${FLAPS.map(flap).join('')}<div class="flap hinge-b" id="f-mail" data-k="mail" style="--hide:0 25%">${layer('glow-mail','glow')}${layer('peek-mail','peek')}<button type="button" class="front at" style="${put(...LAY.flap.mail.slice(1))}"><img class="at art" alt="" src="${src('front-mail')}" style="${put(...((a,b)=>[a[0]-b[1],a[1]-b[2],a[2],a[3]])(LAY.at['front-mail'],LAY.flap.mail))}"></button>${layer('flag-up','flag up')}${layer('flag-down','flag down')}</div>${items.length?'':'<p id="empty">Your questions will hide in here as you add them.</p>'}${many(9,i=>`<i class="leaf" style="left:${4+i*11.3}%;--d:${-i*4.3%15}s;background:${['#e8742c','#ffb53f','#b8331f'][i%3]}"></i>`)}</div>`;
  over.innerHTML=pgs[k].at.map((f,i)=>{const g=pgs[k].G[i];if(fits(g,f))return'';const u=parseFloat(root.style.getPropertyValue('--u')),ss=g.map(it=>set(it,Math.min(570,api.w*9.6/u)-130,0,true));return`<div class="paper" id="p-${f.k}" data-k="${f.k}" inert style="--pw:min(calc(var(--u)*57),96vw);--ph:calc(var(--u)*${((ss.reduce((a,s)=>a+s.all+26,0)+119)/10).toFixed(1)})">${g.map((it,j)=>`<div class="ask" data-q="${it.id}">${ask(it,api.A,ss[j],i*5+j*3)}</div>`).join('')}</div>`}).join('')
   +(k<n-1?`<button type="button" class="turn" id="nx"><svg viewBox="0 0 170 105" preserveAspectRatio="none" aria-hidden="true"><path d="M170 0Q118 22 88 58Q58 94 0 105H170Z" fill="#ffe9b8"/><path d="M170 0Q118 22 88 58Q58 94 0 105Q70 98 104 66Q138 32 170 0Z" fill="#d9b06a"/></svg><span>Next page</span></button>`:'')+(k?`<button type="button" class="turn" id="pv"><svg viewBox="0 0 170 105" preserveAspectRatio="none" aria-hidden="true"><path d="M170 0Q118 22 88 58Q58 94 0 105H170Z" fill="#ffe9b8"/><path d="M170 0Q118 22 88 58Q58 94 0 105Q70 98 104 66Q138 32 170 0Z" fill="#d9b06a"/></svg><span>Go back</span></button>`:'');
  state();if(desk)letter();$('desk').classList.toggle('on',desk);
  if(root.classList.contains('slide'))view.scrollLeft=view.firstElementChild?.clientWidth*.3||parseFloat(root.style.getPropertyValue('--u'))*46}
 function state(){const A=api.A,items=api.items;let left=0;
  for(const f of FLAPS){const g=group(f.k),e=el(f.k);if(!e)continue;const l=g.filter(it=>live(it,A)),w=l.filter(it=>!has(it,A)).length;left+=w;e.classList.toggle('free',!l.length);e.classList.toggle('todo',w>0);e.querySelector('.front').setAttribute('aria-label',`${f.n}. ${!l.length?'Nothing to fill in here':w?(l.length>1?`${w} of ${l.length} questions still to answer`:'Open it'):'Answered: '+l.map(it=>text(it,A)).join('. ')}`);
   for(const it of g)if(it.par){const p=root.querySelector(`#p-${f.k} [data-q="${it.id}"]`);if(p)p.hidden=!live(it,A)&&g.length>1;for(const x of all('.after',p||e))x.textContent=FL.after(it,A)}}
  const rest=items.filter(it=>live(it,A)&&!has(it,A)).length,m=el('mail');m.classList.toggle('todo',!rest&&!sent&&!!items.length);m.querySelector('.front').setAttribute('aria-label',rest?`The mailbox. ${rest} still to answer`:'The mailbox. Read your letter and mail it');
  root.querySelector('.flag.up').style.opacity=sent?1:0;root.querySelector('.flag.down').style.opacity=sent?0:1;root.classList.toggle('fin',!left);
  $('left').textContent=sent?'Mailed':rest?`${rest} still to open and answer`:'All answered. Mail it';for(const l of all('.line'))l.classList.toggle('has',!!l.querySelector('input,textarea').value)}
 function letter(){const A=api.A;$('letter').classList.toggle('sent',sent);$('letter').innerHTML=`<img id="stamp" alt="" src="${src('stamp')}"><img id="mark" alt="" src="${src('postmark')}"><h2 id="hello">${esc(api.title)}</h2><dl>${api.items.filter(it=>live(it,A)).map(it=>{const a=text(it,A);return`<dt>${esc(it.t)}</dt><dd><button type="button" class="gap${a?'':' blank'}" data-go="${it.id}" aria-label="${a?esc(a)+'. Change this':'Not answered yet: '+esc(it.t)}">${esc(a)||'not yet'}</button></dd>`}).join('')}</dl><div id="foot">${sent?'':'<button id="send" type="button">Mail it</button>'}<button class="plain" id="back" type="button">Back to the picture</button>${sent?`<button class="plain" id="again" type="button">${api.live?'Fill it out again':'Start again'}</button><small>${api.live?'Mailed! Your answers were sent.':'Mailed! This is a preview, so nothing was really sent.'}</small>`:''}</div>`}
 const paper=k=>root.querySelector('#p-'+k);
 function shut(back){if(!open)return;const f=open,k=f.dataset.k,b=f.querySelector('.front'),ins=f.querySelector('.inside')||paper(k);open=null;const act=root.getRootNode().activeElement;
  if(ins){if(ins.contains(act))back?b.focus({preventScroll:true}):act.blur();ins.inert=true;ins.classList.remove('on')}f.classList.remove('open');f.classList.add('closing');b.setAttribute('aria-expanded','false');setTimeout(()=>f.classList.remove('closing'),620)}
 function lift(k,key,id){if(k=='mail')return read(true);const f=el(k);if(open==f)return shut();shut();open=f;f.classList.remove('closing');f.classList.add('open');f.querySelector('.front').setAttribute('aria-expanded','true');
  const free=f.classList.contains('free'),ins=free?null:f.querySelector('.inside')||paper(k);if(f.querySelector('.inside'))f.querySelector('.inside').style.display=free?'none':'';if(!ins)return;ins.inert=false;ins.classList.add('on');
  const[,x,y,w,h]=LAY.flap[k],p=$('pic'),u=p.clientWidth/1600,bx=FLAPS.find(z=>z.k==k).box,l=Math.min(x,bx[0]-30),r=Math.max(x+w,bx[0]+bx[2]+30);
  if(root.classList.contains('slide'))view.scrollTo({left:(bx[0]+bx[2]/2)*u-view.clientWidth/2,behavior:calm()?'auto':'smooth'});
  const first=(id&&ins.querySelector(`[data-q="${id}"] :is(input,textarea)`))||ins.querySelector('input:checked,textarea')||ins.querySelector('input');if(id)ins.querySelector(`[data-q="${id}"]`)?.scrollIntoView?.({block:'center'});setTimeout(()=>{if(open==f&&(key||(!/radio|checkbox/.test(first.type)&&matchMedia('(pointer:fine)').matches)))first.focus({preventScroll:true})},330)}
 function read(on){shut();desk=on;if(on)letter();$('desk').classList.toggle('on',on);view.inert=over.inert=on;el('mail').classList.toggle('open',on);if(on){$('letter').focus({preventScroll:true});$('desk').scrollTop=0}else el('mail').querySelector('.front').focus({preventScroll:true})}
 const goto=id=>{const k=pgs.findIndex(p=>p.its.some(i=>i.id==id)),it=pgs[k].its.find(i=>i.id==id);read(false);if(k!=page())api.turn(k);lift(of(it),true,id)};
 root.addEventListener('click',e=>{const b=e.target.closest('button');if(e.target==$('desk'))return read(false);
  if(!b){if(!e.target.closest('label,input,textarea,.paper'))shut();return}
  if(b.classList.contains('front'))return lift(b.parentNode.dataset.k,e.detail==0);if(b.id=='nx'){shut();api.turn(page()+1)}if(b.id=='pv'){shut();api.turn(page()-1)}
  if(b.dataset.go)goto(b.dataset.go);if(b.id=='back')read(false);if(b.id=='send'){const go=()=>{sent=true;state();letter();$('again').focus()};if(api.live)api.send().then(ok=>ok&&go());else go()}if(b.id=='again'){sent=false;read(false);api.again()}});
 root.addEventListener('keydown',e=>{if(e.key=='Escape'){if(desk)read(false);else shut(true)}else if(e.key=='Enter'&&open&&e.target.matches('input')&&!e.isComposing){e.preventDefault();shut(true)}});
 // now and then, when animated, one that is still waiting stirs
 const stir=setInterval(()=>{if(!moving||calm()||open||document.hidden||desk)return;const w=all('.flap.todo');if(!w.length)return;const f=w[turn++*3%w.length],s=getComputedStyle(f),u=parseFloat(root.style.getPropertyValue('--u')),r=a=>`perspective(${240*u}px) rotate3d(${s.getPropertyValue('--rx')},${s.getPropertyValue('--ry')},0,${a}deg)`;if(f.matches(':hover'))return;
  f.querySelector('.front').animate({transform:[27,37,25,33,27].map(r)},{duration:1300,easing:'ease-in-out'});f.querySelector('.peek').animate({rotate:['0deg','2.5deg','-1.5deg','0deg']},{duration:1300,easing:'ease-in-out'})},3200);
 return{draw,mark(){sent=false;state()},move(m){moving=m;root.classList.toggle('move',m)},size(){sizes()},close(){clearInterval(stir)}}}};
}
