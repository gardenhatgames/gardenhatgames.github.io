/* Level 3, picture first: night, and you write on the things in the picture themselves. The things and the land are in world.js */
{
const{esc,lines,longest,many}=FL,J="400 {} 'Jolly Lodger'",B="400 {} 'Caveat Brush'";
function cols(it,w,s){let r=null;const n=it.o.length;for(const c of[3,2,1]){if(c>1&&(w<15||n<c*2-1))continue;const lw=(w-(c-1)*1)/c-3.3;if(c>1&&it.o.some(o=>longest(o,B)*s>lw))continue;
 const hs=it.o.map(o=>Math.max(3.6,lines(o,B,s,lw)*s*1.08+.9));if(c>1&&hs.some(h=>h>5.8))continue;let h=0;for(let i=0;i<n;i+=c)h+=Math.max(...hs.slice(i,i+c));if(!r||h<r.h)r={c,h}}return r}
function need(it,w){let s=[3.3,3,2.7,2.4,2.1].filter(s=>longest(it.t,J)*s<=w*.97);const tight=!s.length;if(tight)s=[2.1];s=s.find(s=>lines(it.t,J,s,w*.97)<=3)??s.at(-1);const b=cl(s*.8,1.9,2.3),q=lines(it.t,J,s,w*.97),k=it.k;
 const c=k=='long'?{h:18.4}:k=='scale'?{h:4+(it.lo||it.hi?Math.max(lines(it.lo||' ',B,1.7,w*.46),lines(it.hi||' ',B,1.7,w*.46))*1.8:0)}:it.o.length?(k=='yn'&&w>=11?{h:3.6,c:2}:cols(it,w,b)):{h:3.6};
 return{s,b,q,tight,c,w,h:q*s*1.02+.5+c.h+(it.par?1.7:0)}}
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const box='<svg class="bx" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4L21 2.500L22 21L4 22L2.500 3.500"/><path class="tk" d="M5 12L11 19L25-3"/></svg>',ring='<svg class="bx" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2Q3 1 2 12Q2 22 12 22Q22 22 22 12Q22 3 11 2.500"/><path class="tk" d="M6 12L11 17L23-1"/></svg>';
function face(it,A,n){let h;
 if(it.o.length)h=`<fieldset><legend class="t">${esc(it.t)}</legend><div class="opts" style="--c:${n.c.c}">${it.o.map((o,j)=>`<label class="a"><input ${FL.attrs(it,j,A)}>${it.k=='any'?box:ring}<span>${esc(o)}</span></label>`).join('')}</div></fieldset>`;
 else if(it.k=='scale')h=`<fieldset><legend class="t">${esc(it.t)}</legend><div class="rate">${many(5,j=>`<label class="a"><input ${FL.attrs(it,j+1,A)}>${ring.replace(/<path class="tk".*?>/,'<circle class="fil" cx="12" cy="12" r="8.500"/>')}<b>${j+1}</b></label>`)}</div>${it.lo||it.hi?`<div class="ends">${`<span>${esc(it.lo)}</span><span>${esc(it.hi)}</span>`}</div>`:''}</fieldset>`;
 else h=(it.par?'<span class="after"></span>':'')+`<label class="t" for="a-${it.id}">${esc(it.t)}</label>`+(it.k=='long'?FL.pen(it,A,6,'class="w ta" placeholder="write here"'):FL.pen(it,A,0,'class="w" placeholder="write here"'));
 return`<div class="f" style="--q:${n.s}rem;--b:${n.b}rem">${h}</div>`}
const end=({x,y,wide,k,n})=>`<button id="send" type="button" data-n="${k<n-1?'next':'end'}" style="left:${x}rem;top:${y}rem"><svg viewBox="0 0 150 150" aria-hidden="true">${FL.sendArt}</svg><b>${k<n-1?'Next':'Submit'}</b></button><div id="sign" style="left:${x+(wide?17.5:18)}rem;top:${y+.4}rem"><svg viewBox="0 0 130 150" aria-hidden="true">${FL.signArt(k?[[2,34,-1],[42,36,1],[84,34,-1]]:[[4,36,-1],[48,40,1]])}</svg><span id="n" role="status"></span><button type="button" id="find">Show me</button>${k?'<button type="button" id="bk" data-n="back">Back</button>':''}</div>`;
const page=FL.world({Q:J,B,J,S:[3.3,3,2.7,2.4],C:[2.4,2.1,1.9],lh:1.02,es:1.7,ns:2.4,how:'Fill in the picture, in any order.',need,face,end});

FL.levels.first={fonts:[J,B],css:`
:host{color-scheme:dark}#root{background:#061318;color:#fdf0cb;font:400 2rem/1.25 "Caveat Brush","Comic Sans MS",cursive;min-height:100%}
:focus-visible{outline:.3rem solid #ffb347;outline-offset:.2rem;border-radius:.6rem}
`+FL.WCSS+`#how{position:absolute;left:12%;right:12%;text-align:center;color:#234550;font-size:1.75rem;line-height:1.2}.tick{display:none}
.t{font:400 var(--q,3rem)/1.02 "Jolly Lodger",Georgia,serif;letter-spacing:.01em}.ask{color:#2b1708}.ask.lt,.post .ask{color:#fbeccb}.ask.lt{text-shadow:0 .1rem .3rem #06171c}
.f{color:#1d2a2a;--rule:#8b7a5a;--tick:#a3260f}.dark .f,.dark .t{color:#fbeccb;--rule:#c9b48a;--tick:#ffd27a}.ghost .f{color:#1b2f45;--rule:#7fa3ab;text-align:center}.ghost .w{text-align:center}.stone .f,.slab .f{--rule:#6f7f78}.stone .t,.slab .t{text-shadow:.1rem .12rem 0 #dfe6da}.tilt{transform:rotate(-1.6deg)}.sign .f,.cal .f,.paper .f,.barn .f{color:#2b1708}.sheet .f{color:#1b2f45;--rule:#8fb0b8}
.after{display:block;font-size:1.5rem;line-height:1.7rem;height:1.7rem;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;opacity:.85}
.w{border:0;border-bottom:.2rem solid var(--rule,currentColor);border-radius:0;background:none;padding:0 .2rem;outline-offset:.4rem;font-size:2.3rem;line-height:3rem;height:3.4rem;margin-top:.6rem;color:inherit;appearance:none;-webkit-appearance:none}.w::placeholder{color:inherit;opacity:.6}input[type=date].w{font-size:2rem}
.w.ta{height:18rem;border:0;background:repeating-linear-gradient(transparent 0 2.75rem,var(--rule) 2.75rem 2.95rem,transparent 2.95rem 3rem) local}
.a:has(:focus-visible){outline:.3rem solid #ffb347;outline-offset:.2rem;border-radius:1rem}
.opts{display:grid;grid-template-columns:repeat(var(--c),minmax(0,1fr));gap:0 1rem;margin-top:.5rem}.opts label{position:relative;display:flex;align-items:center;gap:.8rem;min-height:3.6rem;font-size:var(--b);line-height:1.08;overflow-wrap:anywhere}.opts input,.rate input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0}
.bx{flex:none;width:2.4rem;height:2.4rem;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;overflow:visible}.tk{stroke:var(--tick);stroke-width:4;opacity:0}.fil{fill:var(--tick);stroke:none;opacity:0}:checked~.bx .tk,:checked~.bx .fil{opacity:1}
.rate{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));margin-top:.5rem}.rate label{position:relative;display:grid;place-items:center;height:4rem}.rate .bx{position:absolute;left:calc(50% - 1.8rem);top:.2rem;width:3.6rem;height:3.6rem;stroke-width:1.8}.rate b{position:relative;font-weight:400;font-size:2.2rem;line-height:1}
.f .ends{position:static}.ends{font-size:1.7rem;line-height:1.12;color:#fbeccb;text-shadow:0 .1rem .3rem #06171c}.f .ends{color:inherit;text-shadow:none}
.tx{font-family:"Caveat Brush",cursive;line-height:1.08}.under .tx,.num .tx{color:#fff3cf;text-shadow:0 .15rem .3rem #06171c,0 0 .8rem #06171c}.under .tx{align-items:flex-start}.c:has(:checked) .tx{color:#ffd98a}
.row .tx{color:#2b1708;line-height:1.08}.row.c:has(:checked) .tx{color:#2b1708}.spine .tx{color:#fff3cf}.spine.c:has(:checked) .tx{color:#3a1206}
.door .tx{font-family:"Jolly Lodger",serif;color:#ffe3a3}.door.c:has(:checked) .tx,.pane.c:has(:checked) .tx{color:#4a1d06}.pane .tx{color:#d5e6e2;line-height:1.02}
.tag .tx{color:#2b1708;background:#fbeccb;border-radius:.3rem;box-shadow:0 .1rem .3rem #0008;line-height:1.05}.tag.c:has(:checked) .tx{color:#2b1708;background:#ffe27a}
#send,#sign{position:absolute;width:15rem;height:15rem;z-index:1}#send{border:0;background:none;padding:0;color:#fff0c8}#send svg,#sign svg{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible}#send b{position:absolute;left:0;top:3.1rem;width:13rem;text-align:center;font:400 4rem/1 "Jolly Lodger",serif;letter-spacing:.04em}#send:active{transform:translateY(.2rem)}
#sign{width:13rem;color:#2b1708}#n{position:absolute;left:0;top:1rem;width:100%;text-align:center;font-size:2rem;line-height:1}#sign button{position:absolute;left:0;width:100%;border:0;background:none;padding:0;font-size:2.1rem;line-height:1}#find{top:4.4rem;height:4.4rem}#bk{top:8.4rem;height:3.6rem}
#end{min-height:100vh;padding:3rem 1.6rem 5rem;background:linear-gradient(#06131c,#1d5358)}
#end>div{max-width:56rem;margin:0 auto;background:#f8ecd0;color:#2a1b2e;border-radius:.4rem;padding:2.4rem 2rem 2.6rem}
#end h2{font:400 5.6rem/1 "Jolly Lodger",Georgia,serif;outline:0}
#end p{margin-top:.6rem;font-size:1.8rem}
#end dl{margin:1.2rem 0 2.4rem}
#end dl>div{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:0 1.2rem;padding:1.1rem 0;border-top:.15rem solid #cdb98f}
dt{font-size:1.7rem;color:#6a5148}dd{font-size:2.3rem;overflow-wrap:anywhere;white-space:pre-wrap;grid-column:1}dd.no{color:#a3260f}
#end button{min-height:4.6rem;padding:0 1.6rem;border:.2rem solid #2a1b2e;border-radius:.8rem;background:none;font-size:1.9rem}
#end dl button{grid-column:2;grid-row:1/3}
.go{display:flex;flex-wrap:wrap;gap:1.2rem}#end #back{background:#e8741e;color:#1d0f05}


#end{min-height:calc(100vh - var(--bar))}.mist,.only{display:none}
`+FL.WMOVE+``,
open:(root,api)=>FL.scene(root,api,{max:11.8,page,fluid:1,count:n=>n?`${n} left`:'All done'})};
}
