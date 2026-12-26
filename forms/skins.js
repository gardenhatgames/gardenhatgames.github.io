/* The two picture levels every template has. Picture form: clear boxes on the things. Picture first: you write on the things.
   Where the words go and how big they are is the same everywhere; a template gives the letters (fonts) and the colours (vars). */
{
const{esc,lines,longest,many}=FL,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const BASE=`h1,h2,p,fieldset,dl,dd,legend{margin:0;padding:0;border:0;font-weight:inherit;min-width:0}button,label{cursor:pointer;touch-action:manipulation}
#scene{position:relative;overflow:hidden;height:var(--h);background:linear-gradient(var(--s0) 0,var(--s1) calc(var(--hz)*.3),var(--s2) calc(var(--hz)*.62),var(--s3) calc(var(--hz)*.84),var(--s4) var(--hz))}
#world,#frame{position:absolute;top:0;left:50%;width:200rem;margin-left:-100rem;display:block;pointer-events:none;overflow:visible}#frame{height:100rem}
.in{position:absolute;left:0;right:0;top:0;width:36rem;height:100%;margin:0 auto}.wide .in{width:100rem}
.zoom{position:absolute;left:0;top:0;width:0;height:0;transform-origin:0 0}
#moon{position:absolute}#moon svg,.o>svg,.c>svg{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;display:block}
h1{position:absolute;left:8%;right:8%;text-align:center;color:var(--title,var(--ink));font:var(--ft);line-height:var(--lh,.95);overflow-wrap:break-word}h1:focus,h2:focus{outline:0}
#how{position:absolute;left:10%;right:10%;text-align:center;color:var(--sub,var(--ink));line-height:1.25}
.o,.c{position:absolute;display:block}.body{position:relative;height:100%}.o{transition:opacity .4s}.asleep{visibility:hidden;opacity:0}fieldset{position:static}
.o>svg{pointer-events:none}.lit{opacity:0;transition:opacity .3s}.done>.lamp,.c:has(:checked)>.lit{opacity:1}
.t{display:block;width:100%;overflow-wrap:break-word;text-wrap:balance;text-align:center}.ask{position:absolute}
.c input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer;z-index:1}.c{-webkit-user-select:none;user-select:none}
.tx{position:absolute;display:flex;align-items:center;justify-content:center;text-align:center;overflow-wrap:break-word}
.ends{position:absolute;display:flex;justify-content:space-between;gap:1rem}.ends span{max-width:46%;text-align:left}.ends span+span{text-align:right}
.w{display:block;width:100%;resize:none}.after{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;opacity:.85}
.look::before{content:"";position:absolute;inset:-2.4rem;border-radius:3rem;background:radial-gradient(closest-side,var(--look,#ffd98add),transparent)}
.typing #scene{margin-bottom:45vh}.mist,.only{display:none}
#end{min-height:calc(100vh - var(--bar));padding:3rem 1.6rem 5rem;background:var(--endbg)}
#end>div{max-width:56rem;margin:0 auto;background:var(--paper,#fffdf6);color:var(--ink);border-radius:1.2rem;padding:2.4rem 2rem 2.6rem}
#end h2{font:var(--ft);font-size:4.4rem;line-height:1.05}#end p{margin-top:.6rem}#end dl{margin:1.2rem 0 2.4rem}
#end dl>div{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:0 1.2rem;padding:1.1rem 0;border-top:.15rem solid var(--line,#0002)}
dt{color:var(--mute)}dd{overflow-wrap:anywhere;white-space:pre-wrap;grid-column:1}dd.no{color:var(--bad,#a3260f)}
#end dl button{grid-column:2;grid-row:1/3;min-height:4.4rem;padding:0 1.4rem;border:.2rem solid var(--ink);border-radius:.8rem;background:none}
.go{display:flex;flex-wrap:wrap;gap:1.4rem}
`,MOVE=`
@media(prefers-reduced-motion:no-preference){
 .move .only{display:inline}.move .gone{display:none}
 .move .tw{animation:twinkle 5s ease-in-out infinite}.move .cloud{animation:cloud 44s ease-in-out infinite alternate}
 .move .halo{animation:breathe 9s ease-in-out infinite}
 .move .fly{animation:glide 15s ease-in-out infinite}.move .fly.l{animation-name:glidel}
 .move .flap{animation:flap 3.4s ease-in-out infinite}
 .move .wing{animation:wing 1.1s ease-in-out infinite}
 .move .sway{animation:sway 6s ease-in-out infinite}.move .bob{animation:bob 6.5s ease-in-out infinite}
 .move .spin{animation:mill 26s linear infinite}
 .move .puff{animation:puff 9s linear infinite}.move .rise{animation:rise 9s linear infinite}
 .move .flick{animation:flick 5.3s linear infinite}.move .flame{animation:flame 2.3s ease-in-out infinite}
 .move .blink{animation:blink 6.5s linear infinite}.move .tilt{animation:tilt 11s ease-in-out infinite}
 .move .drip{animation:drip 3.2s ease-in infinite}
 /* when you answer, or press the picture */
 .move .under .c:has(:checked)>svg,.move .num.c:has(:checked)>svg,.move .under.c:has(:checked)>svg{animation:hop .5s ease-out}
 .move .poke .peek{animation:peek .9s ease-in-out}
 .move .poke .wag{animation:wobble .7s ease-in-out}
 .move .card{transition:transform .4s cubic-bezier(.3,1.4,.5,1)}
}
@keyframes mill{to{transform:rotate(360deg)}}
@keyframes cloud{from{transform:translateX(-46px)}to{transform:translateX(46px)}}
@keyframes twinkle{50%{opacity:.12}}
@keyframes breathe{50%{opacity:.72;transform:scale(1.04)}}
@keyframes glide{25%{transform:translate(26px,-16px) rotate(-6deg)}50%{transform:translate(40px,6px) rotate(5deg)}75%{transform:translate(8px,18px) rotate(2deg)}}
@keyframes glidel{25%{transform:translate(-22px,-14px) rotate(6deg)}50%{transform:translate(-34px,6px) rotate(-5deg)}75%{transform:translate(-8px,16px) rotate(-2deg)}}
@keyframes flap{0%,52%,68%,84%,100%{transform:none}60%,76%,92%{transform:scale(.62,1.12)}}
@keyframes wing{50%{transform:scaleX(.45)}}
@keyframes sway{0%,100%{transform:rotate(-2.2deg)}50%{transform:rotate(2.6deg)}}
@keyframes bob{50%{transform:translateY(-9px)}}
@keyframes puff{0%{opacity:0;transform:translate(0,0) scale(.35)}15%{opacity:.34}100%{opacity:0;transform:translate(-20px,-120px) scale(1.7)}}
@keyframes rise{0%{opacity:0;transform:translateY(0)}12%{opacity:.9}85%{opacity:.9}100%{opacity:0;transform:translate(8px,-240px)}}
@keyframes flick{0%,100%{opacity:1}12%{opacity:.88}20%{opacity:.98}47%{opacity:.84}55%{opacity:1}80%{opacity:.9}}
@keyframes flame{0%,100%{transform:none}30%{transform:scale(.94,1.12) rotate(2deg)}55%{transform:scale(1.04,.93) rotate(-2deg)}80%{transform:scale(.97,1.06)}}
@keyframes blink{0%,96%,100%{transform:none}98%{transform:scaleY(.08)}}
@keyframes tilt{0%,55%,85%,100%{transform:none}62%,78%{transform:rotate(-12deg)}}
@keyframes drip{0%{opacity:0;transform:translateY(0)}15%{opacity:1}80%{opacity:1}100%{opacity:0;transform:translateY(60px)}}
@keyframes peek{35%,65%{transform:scale(1.12)}}
@keyframes wobble{25%{transform:rotate(-5deg)}50%{transform:rotate(4deg)}75%{transform:rotate(-2deg)}}
@keyframes hop{35%{transform:translateY(-.8rem) scale(.97,1.04)}75%{transform:scale(1.05,.95)}}
`,STILL='@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}';
const vars=v=>':host{'+Object.entries(v).map(([k,x])=>`--${k}:${x}`).join(';')+'}';

/* ---------- Picture form ---------- */
FL.formSkin=T=>{const F=T.fonts.form,J=T.fonts.title;
 function cols(it,w,s){let r=null;const n=it.o.length;for(const c of[3,2,1]){if(c>1&&(w<20||n<c*2-1))continue;const lw=(w-(c-1)*.6)/c-5;if(c>1&&it.o.some(o=>longest(o,F)*s>lw))continue;
  const hs=it.o.map(o=>Math.max(4.4,lines(o,F,s,lw)*s*1.2+1.5));if(c>1&&hs.some(h=>h>6))continue;let h=0;for(let i=0;i<n;i+=c)h+=Math.max(...hs.slice(i,i+c))+.55;if(!r||h<r.h)r={c,h}}return r}
 function need(it,w){const S=[2,1.85,1.7];let ok=S.filter(s=>longest(it.t,F)*s<=w);const tight=!ok.length;if(tight)ok=[1.4];const s=ok.find(s=>lines(it.t,F,s,w)<=3)??ok.at(-1),b=Math.min(s,1.65),q=lines(it.t,F,s,w),k=it.k;
  const c=k=='long'?{h:17.6}:k=='scale'?{h:4.4+(it.lo||it.hi?Math.max(lines(it.lo||' ',F,1.4,w*.46),lines(it.hi||' ',F,1.4,w*.46))*1.7+.3:0)}:it.o.length?(k=='yn'&&w>=13.4?{h:4.6,row:1}:cols(it,w,b)):{h:5};
  return{s,b,q,tight,c,w,h:q*s*1.2+.8+c.h+(it.par?1.75:0)}}
 function face(it,A,n){const c=n.c;let h;
  if(it.o.length)h=`<fieldset><legend class="t">${esc(it.t)}</legend><div class="${c.row?'two':'opts'}" style="--c:${c.c||1}">${it.o.map((o,j)=>`<label><input ${FL.attrs(it,j,A)}><i class="m${it.k=='any'?' sq':''}"></i><span>${esc(o)}</span></label>`).join('')}</div></fieldset>`;
  else if(it.k=='scale')h=`<fieldset><legend class="t">${esc(it.t)}</legend><div class="rate">${many(5,j=>`<label><input ${FL.attrs(it,j+1,A)}><b>${j+1}</b></label>`)}</div>${it.lo||it.hi?`<div class="ends"><span>${esc(it.lo)}</span><span>${esc(it.hi)}</span></div>`:''}</fieldset>`;
  else h=(it.par?'<span class="after"></span>':'')+`<label class="t" for="a-${it.id}">${esc(it.t)}</label>`+(it.k=='long'?FL.pen(it,A,6,'class="w ta"'):FL.pen(it,A,0,'class="w"'));
  return`<div class="f" style="--q:${n.s}rem;--b:${n.b}rem">${h}</div>`}
 const end=({x,y,wide,k,n})=>`<div id="post" style="left:${x-(wide?2:0)}rem;top:${y+1}rem"><svg viewBox="0 0 240 145" aria-hidden="true">${T.post(240,145)}</svg>${k?'<button class="btn alt" type="button" data-n="back">Back</button>':''}<button class="btn" type="button" data-n="${k<n-1?'next':'end'}">${k<n-1?'Next':'Submit'}</button></div><div id="left"><span id="n" role="status"></span><button type="button" id="find">Show me</button></div>`;
 const K={form:true,Q:F,B:F,J,S:[2,1.85,1.7],C:[1.75,1.6,1.45],lh:1.2,es:1.5,ns:1.9,how:'Fill it in, in any order.',need,face,end,one:!!T.fluid,start:T.start?.[0]??0,bias:T.bias?.form},page=FL.picture(T,K);
 return{line:!!T.fluid&&!T.rooms,fonts:[F,T.fonts.form2||F,J],css:vars({ff:F.replace('{}','1.6rem/1.3'),...T.vars,...T.varsForm})+BASE+`
:host{color-scheme:light}#root{background:var(--page);color:var(--ink);font:var(--ff);font-weight:500;min-height:100%}
:focus-visible{outline:.35rem solid var(--acc);outline-offset:.2rem;box-shadow:0 0 0 .75rem var(--ink)}h1:focus,h2:focus{box-shadow:none}
#how{font-size:1.55rem;font-weight:700}
.t{font-size:var(--q,1.9rem);font-weight:700;line-height:1.2;color:var(--ink)}.ask.lt{color:var(--light);text-shadow:0 .1rem .3rem var(--lightsh)}.f .t,.card .t{color:var(--ink)}
.card{background:var(--panel);border:.2rem solid var(--ink);border-radius:var(--cr,.8rem);padding:.9rem 1.1rem 1.1rem;box-shadow:0 .3rem 0 #0002}
.after{font-size:1.3rem;line-height:1.75rem;height:1.75rem}
.w{background:var(--box);border:.2rem solid var(--ink);border-radius:var(--r,.7rem);padding:.5rem .9rem;font-size:1.7rem;font-weight:500;line-height:1.4;height:5rem;color:var(--ink);margin-top:.8rem}.w.ta{height:17.6rem;padding-top:.8rem}input[type=date].w{font-size:1.5rem;padding-inline:.5rem}
.m{flex:none;display:block;width:2.1rem;height:2.1rem;background:var(--box);border:.22rem solid var(--ink);border-radius:50%}.m.sq{border-radius:.5rem}
:checked~.m,:checked~.tx .m{background:radial-gradient(circle,var(--ink) .52rem,var(--box) .62rem)}
:checked~.m.sq,:checked~.tx .m.sq{background:var(--ink) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M4 10.5l4 4 8-9' fill='none' stroke='%23fff' stroke-width='3.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/1.6rem no-repeat}
label:has(input:focus-visible){outline:.35rem solid var(--acc);outline-offset:.1rem;border-radius:.8rem}label input:focus-visible{outline:0;box-shadow:none}
.two,.opts{display:grid;grid-template-columns:1fr 1fr;gap:.55rem;margin-top:.8rem}.opts{grid-template-columns:repeat(var(--c),minmax(0,1fr))}
.f label:has(input:not(.w)){position:relative}.f label input:not(.w){position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0}
.two label,.opts label{display:flex;align-items:center;gap:.8rem;min-height:4.4rem;background:var(--box);border:.2rem solid var(--ink);border-radius:var(--r,.7rem);padding:.5rem .8rem;font-weight:700;font-size:var(--b);line-height:1.2;text-align:left;overflow-wrap:anywhere}.two label{justify-content:center;gap:.6rem}
.two label:has(:checked),.opts label:has(:checked){background:var(--on)}
.rate{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:.4rem;margin-top:.8rem}.rate label{display:grid;place-items:center;height:4.4rem;background:var(--box);border:.2rem solid var(--ink);border-radius:var(--r,.7rem);font-weight:700;font-size:1.8rem}.rate label:has(:checked){background:var(--on)}
.ends{font-size:1.5rem;line-height:1.12;font-weight:700;color:var(--ink)}.body>fieldset>.ends span{background:var(--plate,var(--light));border-radius:.5rem;padding:.1rem .6rem;height:max-content}.f .ends{position:static;color:inherit;font-size:1.4rem;line-height:1.7rem;margin-top:.3rem}
.tx{font-weight:700;line-height:1.12;gap:.6rem;color:var(--ink)}
.under .tx,.num .tx,.bx .tx{background:var(--box);border:.2rem solid var(--ink);border-radius:var(--r,.7rem);padding:0 .5rem}.under .tx{width:max-content;max-width:calc(100% - .4rem);margin:0 auto}.num .tx{width:4.4rem;margin:0 auto}
.under.c:has(:checked) .tx,.num.c:has(:checked) .tx,.bx.c:has(:checked) .tx{background:var(--on)}
.row .tx{justify-content:flex-start;text-align:left;gap:.8rem}.col .tx{flex-direction:column;gap:.5rem;line-height:1.05}.col .tx .m{order:2}.col .tx span{max-width:100%}
.tick{position:absolute;z-index:2;right:-.6rem;top:-.8rem;width:3rem;height:3rem;border-radius:50%;background:var(--ok,#1d8a4e) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M4.5 10.5l3.7 3.8 7.3-8.3' fill='none' stroke='%23fff' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/2.2rem no-repeat;border:.25rem solid #fff;visibility:hidden}.done .tick{visibility:visible}
.btn{position:relative;border:.25rem solid var(--ink);border-radius:1.2rem;background:var(--acc);color:var(--accink,var(--ink));font-weight:700;font-size:2.2rem;min-height:5.4rem;padding:.4rem 2.2rem;box-shadow:0 .5rem 0 var(--accd)}.btn:active{transform:translateY(.3rem);box-shadow:0 .2rem 0 var(--accd)}.btn.alt{background:var(--box);color:var(--ink);box-shadow:0 .5rem 0 var(--altd,#0003);padding:.4rem 1.4rem}
#post{position:absolute;width:24rem;height:14.5rem;display:flex;gap:.8rem;justify-content:center;padding-top:var(--pt,1.5rem);align-items:flex-start;z-index:1}#post svg{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible}
#left{position:fixed;z-index:5;left:0;right:0;width:max-content;margin:0 auto;bottom:calc(1rem + env(safe-area-inset-bottom,0px));display:flex;align-items:center;justify-content:center;gap:1rem;padding:.5rem .5rem .5rem 1.8rem;border-radius:3rem;background:var(--box);box-shadow:0 0 0 .2rem var(--ink),0 .6rem 1.4rem #0006;font-weight:700;white-space:nowrap}
#left button{border:0;border-radius:2.4rem;background:var(--ink);color:#fff;font-weight:700;min-height:4.4rem;padding:0 1.6rem}.typing #left{display:none}
dt{font-size:1.5rem}dd{font-weight:700;font-size:1.9rem}dd.no{font-weight:500;font-size:1.7rem}#end dl button{font-weight:700}.go .alt{background:none;box-shadow:none}
`+MOVE+(T.css||'')+(T.cssForm||'')+(T.move||'')+`@media(prefers-reduced-motion:no-preference){.move .tick{transform:scale(.2);transition:transform .35s cubic-bezier(.3,1.5,.5,1)}.move .done .tick{transform:none}}`+STILL,
 open:(root,api)=>{FL.shade('shade-'+T.id,T.defs);return FL.scene(root,api,{page,fluid:T.fluid,one:K.one,count:n=>n?`${n} left to answer`:'All answered'})}}};

/* ---------- Picture first ---------- */
FL.firstSkin=T=>{const J=T.fonts.ask||T.fonts.title,B=T.fonts.hand,qs=T.sizes||[3,2.7,2.4],lh=T.qlh||1.05;
 function cols(it,w,s){let r=null;const n=it.o.length;for(const c of[3,2,1]){if(c>1&&(w<15||n<c*2-1))continue;const lw=(w-(c-1)*1)/c-3.3;if(c>1&&it.o.some(o=>longest(o,B)*s>lw))continue;
  const hs=it.o.map(o=>Math.max(3.6,lines(o,B,s,lw)*s*1.08+.9));if(c>1&&hs.some(h=>h>5.8))continue;let h=0;for(let i=0;i<n;i+=c)h+=Math.max(...hs.slice(i,i+c));if(!r||h<r.h)r={c,h}}return r}
 function need(it,w){let s=qs.filter(s=>longest(it.t,J)*s<=w*.97);const tight=!s.length;if(tight)s=[2];s=s.find(s=>lines(it.t,J,s,w*.97)<=3)??s.at(-1);const b=cl(s*.8,1.9,2.2),q=lines(it.t,J,s,w*.97),k=it.k;
  const c=k=='long'?{h:18.4}:k=='scale'?{h:4+(it.lo||it.hi?Math.max(lines(it.lo||' ',B,1.7,w*.46),lines(it.hi||' ',B,1.7,w*.46))*1.8:0)}:it.o.length?(k=='yn'&&w>=11?{h:3.6,c:2}:cols(it,w,b)):{h:3.6};
  return{s,b,q,tight,c,w,h:q*s*lh+.5+c.h+(it.par?1.7:0)}}
 const box='<svg class="bx_" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4L21 2.500L22 21L4 22L2.500 3.500"/><path class="tk" d="M5 12L11 19L25-3"/></svg>',ring='<svg class="bx_" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2Q3 1 2 12Q2 22 12 22Q22 22 22 12Q22 3 11 2.500"/><path class="tk" d="M6 12L11 17L23-1"/></svg>';
 function face(it,A,n){let h;
  if(it.o.length)h=`<fieldset><legend class="t">${esc(it.t)}</legend><div class="opts" style="--c:${n.c.c}">${it.o.map((o,j)=>`<label class="a"><input ${FL.attrs(it,j,A)}>${it.k=='any'?box:ring}<span>${esc(o)}</span></label>`).join('')}</div></fieldset>`;
  else if(it.k=='scale')h=`<fieldset><legend class="t">${esc(it.t)}</legend><div class="rate">${many(5,j=>`<label class="a"><input ${FL.attrs(it,j+1,A)}>${ring.replace(/<path class="tk".*?>/,'<circle class="fil" cx="12" cy="12" r="8.500"/>')}<b>${j+1}</b></label>`)}</div>${it.lo||it.hi?`<div class="ends"><span>${esc(it.lo)}</span><span>${esc(it.hi)}</span></div>`:''}</fieldset>`;
  else h=(it.par?'<span class="after"></span>':'')+`<label class="t" for="a-${it.id}">${esc(it.t)}</label>`+(it.k=='long'?FL.pen(it,A,6,'class="w ta" placeholder="write here"'):FL.pen(it,A,0,'class="w" placeholder="write here"'));
  return`<div class="f" style="--q:${n.s}rem;--b:${n.b}rem">${h}</div>`}
 const end=({x,y,wide,k,n})=>`<button id="send" type="button" data-n="${k<n-1?'next':'end'}" style="left:${x}rem;top:${y}rem"><svg viewBox="0 0 150 150" aria-hidden="true">${T.sendArt()}</svg><b>${k<n-1?'Next':'Submit'}</b></button><div id="sign" style="left:${x+(wide?17.5:18)}rem;top:${y+.4}rem"><svg viewBox="0 0 130 150" aria-hidden="true">${T.signArt(k?[[2,34,-1],[42,36,1],[84,34,-1]]:[[4,36,-1],[48,40,1]])}</svg><span id="n" role="status"></span><button type="button" id="find">Show me</button>${k?'<button type="button" id="bk" data-n="back">Back</button>':''}</div>`;
 const K={Q:J,B,J:T.fonts.title,S:qs,C:T.choice||[2.2,2,1.8],lh,es:1.7,ns:2.4,how:'Fill in the picture, in any order.',need,face,end,start:T.start?.[1]??1,bias:T.bias?.first},page=FL.picture(T,K);
 return{fonts:[J,B,T.fonts.title],css:vars({fh:B.replace('{}','2rem/1.25'),fq:J.replace('{}',`2.8rem/${lh}`),...T.vars,...T.varsFirst})+BASE+`
:host{color-scheme:light}#root{background:var(--page);color:var(--ink);font:var(--fh);min-height:100%}
:focus-visible{outline:.3rem solid var(--acc);outline-offset:.2rem;border-radius:.6rem}
#how{font-size:1.75rem}.tick{display:none}
.t{font:var(--fq);font-size:var(--q,2.8rem)}.lt .t,.ask.lt,.dark .f,.dark .t{color:var(--light)}.dark .f{--rule:var(--lrule);--tick:var(--ltick)}.ask.lt,.dark .t{text-shadow:0 .1rem .3rem var(--lightsh)}
.after{font-size:1.5rem;line-height:1.7rem;height:1.7rem}
.w{border:0;border-bottom:.2rem solid var(--rule,currentColor);border-radius:0;background:none;padding:0 .2rem;outline-offset:.4rem;font-size:2.2rem;line-height:3rem;height:3.4rem;margin-top:.6rem;color:inherit;appearance:none;-webkit-appearance:none}.w::placeholder{color:inherit;opacity:.6}input[type=date].w{font-size:2rem}
.w.ta{height:18rem;border:0;background:repeating-linear-gradient(transparent 0 2.75rem,var(--rule) 2.75rem 2.95rem,transparent 2.95rem 3rem) local}
.a:has(:focus-visible){outline:.3rem solid var(--acc);outline-offset:.2rem;border-radius:1rem}
.opts{display:grid;grid-template-columns:repeat(var(--c),minmax(0,1fr));gap:0 1rem;margin-top:.5rem}.opts label{position:relative;display:flex;align-items:center;gap:.8rem;min-height:3.6rem;font-size:var(--b);line-height:1.08;overflow-wrap:anywhere}.opts input,.rate input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0}
.bx_{flex:none;width:2.4rem;height:2.4rem;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;overflow:visible}.tk{stroke:var(--tick);stroke-width:4;opacity:0}.fil{fill:var(--tick);stroke:none;opacity:0}:checked~.bx_ .tk,:checked~.bx_ .fil{opacity:1}
.rate{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));margin-top:.5rem}.rate label{position:relative;display:grid;place-items:center;height:4rem}.rate .bx_{position:absolute;left:calc(50% - 1.8rem);top:.2rem;width:3.6rem;height:3.6rem;stroke-width:1.8}.rate b{position:relative;font-weight:400;font-size:2.2rem;line-height:1}
.ends{font-size:1.7rem;line-height:1.12;color:var(--ink)}.body>fieldset>.ends span{background:var(--plate,var(--light));border-radius:.5rem;padding:.1rem .6rem;height:max-content}.f .ends{position:static;color:inherit}
.tx{line-height:1.08;color:var(--ink)}.under .tx,.num .tx{background:var(--plate,var(--light));border-radius:var(--plr,.5rem);box-shadow:0 .1rem .25rem #0004}.under .tx{width:max-content;max-width:calc(100% - .4rem);margin:0 auto;padding:0 .7rem}.num .tx{width:3.6rem;margin:0 auto}
.under.c:has(:checked) .tx,.num.c:has(:checked) .tx{background:var(--plateon,#ffe27a)}
.c.lt .tx{color:var(--light)}.c.lt:has(:checked) .tx{color:var(--hot,var(--ink))}
.row .tx{justify-content:flex-start;text-align:left}
#send,#sign{position:absolute;width:15rem;height:15rem;z-index:1}#send{border:0;background:none;padding:0;color:var(--sendc,var(--light))}#send svg,#sign svg{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible}#send b{position:absolute;left:0;top:var(--sendy,3.6rem);width:var(--sendw,13rem);text-align:center;font:var(--ft);font-size:3.2rem;line-height:1}#send:active{transform:translateY(.2rem)}
#sign{width:13rem;color:var(--ink)}#n{position:absolute;left:0;top:1.1rem;width:100%;text-align:center;font-size:1.9rem;line-height:1}#sign button{position:absolute;left:0;width:100%;border:0;background:none;padding:0;font-size:2rem;line-height:1}#find{top:4.6rem;height:4.4rem}#bk{top:8.4rem;height:3.6rem}
#end p{font-size:1.8rem}dt{font-size:1.7rem}dd{font-size:2.2rem}#end button{min-height:4.6rem;padding:0 1.6rem;border:.2rem solid var(--ink);border-radius:.8rem;background:none;font-size:1.9rem}
`+MOVE+(T.css||'')+(T.cssFirst||'')+(T.move||'')+STILL,
 open:(root,api)=>{FL.shade('shade-'+T.id,T.defs);return FL.scene(root,api,{max:11.8,page,fluid:T.fluid,count:n=>n?`${n} left`:'All done'})}}};

// a template: its pictures become the two levels, next to its own relaxed form
FL.themes??={};
FL.template=T=>{T.fluid??=1; // the picture fills any window; fluid:0 in a template keeps the older layout
 FL.themes[T.id]={name:T.name,fontcss:T.fontcss,sample:T.sample,every:T.every,levels:{relaxed:FL.relaxed(T.relaxed),picture:FL.formSkin(T),first:FL.firstSkin(T)}}};
}
