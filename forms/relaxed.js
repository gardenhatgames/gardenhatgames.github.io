/* The relaxed form every template has: groups of questions are layers of a landscape. A template gives SC:
   pic (the picture on top, 1200 by 420, what matters in the middle 600), props (small drawings in a 100 by 100 box, feet at 102; the first four are used in turn),
   sky, ti and font (the title), a and b (the first and the last layer), fi letters, fb edges, ac and ai what is chosen, ridge(s,c,hill) another edge for the layers, css */
{
const{esc,hit,kind}=FL;
FL.relaxed=SC=>{const PIC=SC.pic,D=SC.props;
// far: on a wide screen the whole picture shows, and its mirror image carries the hills on to both sides
const art=far=>`<svg viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax ${far?'meet':'slice'}" aria-hidden="true">${far?'<clipPath id="one"><path d="M-1-600H1201V900H-1Z"/></clipPath>'+['scale(-1 1)','matrix(-1 0 0 1 2400 0)','scale(1)'].map(t=>`<g transform="${t}"><g clip-path="url(#one)">${PIC}</g></g>`).join(''):PIC}</svg>`;
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');
const mini=q=>['yn','num','date'].includes(kind(q))&&q.t.length<46&&!q.f;
// small questions sit side by side; two rows to a layer, and a long form puts more on each, so there are never more than five layers
function layers(qs){const u=[];for(let i=0;i<qs.length;i++)mini(qs[i])&&qs[i+1]&&mini(qs[i+1])?u.push([qs[i],qs[++i]]):u.push([qs[i]]);
 const per=Math.max(u.length>2?2:1,Math.ceil(u.length/5)),out=[];for(let i=0;i<u.length;i+=per)out.push(u.slice(i,i+per).flat());return out}
const hill=(x,s)=>.5+.3*Math.sin(x*5+s*2.3)+.18*Math.sin(x*11+s*4.1);
const ridge=(s,c)=>SC.ridge?SC.ridge(s,c,hill):`<svg class="ridge" viewBox="0 0 100 46" preserveAspectRatio="none" aria-hidden="true"><path d="M0 47${Array.from({length:41},(_,i)=>`L${i*2.5} ${(46-46*hill(i/40,s)).toFixed(1)}`).join('')}L100 47Z" fill="${c}"/></svg>`;

return{fonts:[SC.font,'700 {} Figtree'],
css:`h2,p,fieldset,dl,dd{margin:0;padding:0;border:0}textarea{resize:none;overflow:hidden;display:block;width:100%}button{border:0;background:none}:focus-visible{outline:3px solid currentColor;outline-offset:2px}.only,.fx{display:none}
/* the form: every group of questions is a layer of the landscape */
#form{position:relative;color:var(--fi);background:var(--last);overflow:hidden;min-height:calc(100vh - var(--bar));display:flex;flex-direction:column}
.head{position:relative;color:var(--ti);background:var(--sky);text-align:center;padding-top:20px}
.head h2{font:var(--tf);font-size:clamp(33px,8.6vw,50px);line-height:1.05;padding:0 20px;max-width:640px;margin:0 auto;overflow-wrap:break-word;text-wrap:balance;outline:0;position:relative}
.head p{font-weight:600;padding:6px 20px 0;position:relative}
.head svg{display:block;width:100%;height:clamp(156px,26vw,280px);overflow:visible}
.flip svg{transform:scaleX(-1)}.small svg{height:130px}
.band{position:relative;background:var(--b);padding:10px 18px 70px}
.band:last-child{flex:1;padding-bottom:120px}
.ridge{position:absolute;left:0;bottom:calc(100% - 1px);width:100%;height:34px}
.prop{position:absolute;width:58px;height:58px;overflow:visible}
.in{position:relative;max-width:760px;margin:0 auto;display:flex;flex-wrap:wrap;align-content:flex-start;gap:26px 24px}
.f{flex:1 1 300px}.f.mini{flex:1 1 140px}.f.full{flex:1 1 100%}
.f legend,.f .lb{display:block;font-size:20px;font-weight:700;line-height:1.3;padding:0;margin-bottom:10px;overflow-wrap:break-word;text-wrap:pretty}
.w{width:100%;border:2px solid var(--fb);border-radius:12px;background:#fff;padding:10px 13px;font-size:17px;line-height:1.4;min-height:50px;color:#1b1b1f;color-scheme:light}
textarea.long{min-height:190px}
input.w[type=number],input.w[type=date]{max-width:220px}
.opts{display:flex;flex-wrap:wrap;gap:9px}
.opts label{position:relative;display:inline-flex;align-items:center;gap:10px;min-height:48px;max-width:100%;padding:8px 16px 8px 12px;background:#fff;color:#1b1b1f;border:2px solid var(--fb);border-radius:14px;line-height:1.25;cursor:pointer;overflow-wrap:anywhere}
.opts svg{flex:none;width:22px;height:22px;fill:none;stroke:#6a6970;stroke-width:2.2}
.opts svg path{stroke:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.opts .on,.rate .on{background:var(--ac);color:var(--ai);border-color:var(--ac);font-weight:700}
.opts .on svg,.opts .on svg path{stroke:currentColor}
.f input[type=radio],.f input[type=checkbox]{position:absolute;opacity:0;inset:0;width:100%;height:100%;margin:0;cursor:pointer}
label:has(:focus-visible){outline:3px solid var(--fi);outline-offset:3px}
.rate{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;max-width:340px}
.rate label{position:relative;display:grid;place-items:center;min-height:50px;background:#fff;color:#1b1b1f;border:2px solid var(--fb);border-radius:14px;font-weight:700;cursor:pointer}
.ends2{display:flex;justify-content:space-between;max-width:340px;font-size:14px;margin-top:5px;gap:20px}
.ends2 span:last-child{text-align:right}
.fo{margin:16px 0 0 14px;padding-left:16px;border-left:4px dotted var(--ac);animation:in .25s}
.fo .lb{font-size:18px}
@keyframes in{from{opacity:0;transform:translateY(-8px)}}
.nav{flex:1 1 100%;display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:6px}
.nav button{min-height:52px;padding:0 28px;border-radius:14px;font-size:18px;font-weight:700;background:var(--ac);color:var(--ai)}
.nav .alt{background:none;color:var(--fi);border:2px solid var(--fi);padding:0 20px}
.nav span{font-size:15px;font-weight:600}
dl{flex:1 1 100%}dt{font-weight:600;margin-top:16px;overflow-wrap:anywhere}dd{font-size:20px;font-weight:700;white-space:pre-wrap;overflow-wrap:anywhere}dd.no{font-weight:400;font-size:17px;font-style:italic}
dl .sub{margin-left:18px}

@media(min-width:900px){ .prop{width:72px;height:72px}.band{padding-bottom:86px}}
/* everything that moves, only in the form's own picture. Questions, boxes and buttons never do.
   --t is the moment the form was last drawn, so a change in the questions doesn't make the picture jump. */
@media(prefers-reduced-motion:no-preference){
 .move #form :is(.fly,.flap,.tail,.blink,.float,.flick,.mist,.sway,.bob){animation:var(--n) var(--s,6s) var(--e,ease-in-out) infinite;animation-delay:calc(var(--t,0s) - var(--d,0s))}
 .move #form .only{display:inline}.move #form .gone{display:none}
 .move .fly{--n:glide;--s:16s}.move .flap{--n:flap;--s:4.6s}
 .move .sway{--n:sway;--s:6s}.move .bob{--n:float;--s:6s}
 .move .tail{--n:tail;--s:5s}.move .blink{--n:blink;--s:6.7s;--e:linear}
 .move .float{--n:float;--s:5s}
 .move .flick{--n:flick;--s:5.3s;--e:linear}
 .move #form .fx{display:block;position:absolute;left:0;right:0;bottom:0;height:clamp(156px,26vw,280px);overflow:hidden;pointer-events:none}
 .move .small .fx{height:130px!important}
 .move .mist{position:absolute;display:block;left:-40%;width:180%;bottom:-14px;height:110px;--n:drift;--s:52s;background:radial-gradient(closest-side,var(--mist,#ffffff4d),transparent) 0 0/50% 100%}
 /* when you answer: the choice settles in, and the little figure by that question gives a hop */
 .move .opts label,.move .rate label{transition:background-color .2s,border-color .2s}
 .move .opts svg{transition:transform .3s cubic-bezier(.3,1.8,.5,1)}.move .opts .on svg{transform:scale(1.14)}
 .move .prop{transform-origin:50% 100%}.move .prop.hop{animation:hop .6s ease-out}
}
@keyframes glide{25%{transform:translate(30px,-12px) rotate(-4deg)}50%{transform:translate(54px,6px) rotate(4deg)}75%{transform:translate(18px,16px) rotate(2deg)}}
@keyframes flap{0%,52%,68%,84%,100%{transform:none}60%,76%,92%{transform:scale(.62,1.1)}}
@keyframes sway{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(3deg)}}
@keyframes tail{0%,100%{transform:rotate(-4deg)}45%{transform:rotate(9deg)}60%{transform:rotate(6deg)}}
@keyframes blink{0%,96%,100%{transform:none}98%{transform:scaleY(.08)}}
@keyframes float{50%{transform:translateY(-7px)}}
@keyframes flick{0%,100%{opacity:1}12%{opacity:.82}20%{opacity:.97}47%{opacity:.7}55%{opacity:1}80%{opacity:.86}}
@keyframes drift{0%,100%{transform:translateX(-8%)}50%{transform:translateX(8%)}}
@keyframes hop{30%{transform:translateY(-12px) scale(.97,1.05)}65%{transform:scale(1.06,.94)}}
`+(SC.css||'')+`@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}`,
open(root,api){
 root.innerHTML='<div id="form"></div>';const f=root.firstChild;
 const fit=t=>{t.style.height='auto';if(t.scrollHeight)t.style.height=t.scrollHeight+t.offsetHeight-t.clientHeight+'px'};
 const pages=()=>api.S.qs.filter(q=>q.t.trim()).reduce((p,q)=>{if(q.pg&&p.at(-1).length)p.push([]);p.at(-1).push(q);return p},[[]]);
 const mark={any:'<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M7 12.5l3.5 4L17 8"/>',one:'<circle cx="12" cy="12" r="10"/><path d="M12 12h.01" stroke-width="10"/>'};
 function field(q,all){const A=api.A,it=all.find(i=>i.id==q.id),fo=all.find(i=>i.par==it),k=it.k,T=esc(it.t);let h;
  if(it.o.length)h=`<fieldset><legend>${T}</legend><div class="opts ${k}">${it.o.map((s,j)=>`<label class="${FL.on(it,j,A)?'on':''}"><input ${FL.attrs(it,j,A)}><svg viewBox="0 0 24 24" aria-hidden="true">${mark[k]||mark.one}</svg>${esc(s)}</label>`).join('')}</div></fieldset>`;
  else if(k=='scale')h=`<fieldset><legend>${T}</legend><div class="rate">${[1,2,3,4,5].map(j=>`<label class="${A[it.id]===j?'on':''}"><input ${FL.attrs(it,j,A)}>${j}</label>`).join('')}</div><div class="ends2"><span>${esc(it.lo)}</span><span>${esc(it.hi)}</span></div></fieldset>`;
  else h=`<label class="lb" for="a-${it.id}">${T}</label>`+(k=='long'?FL.pen(it,A,3,'class="w long"'):FL.pen(it,A,0,'class="w"'));
  if(fo)h+=`<div class="fo"${FL.live(fo,A)?'':' hidden'}><label class="lb" for="a-${fo.id}">${esc(fo.t)}</label>${FL.pen(fo,A,1,'class="w"')}</div>`;
  return`<div class="f${mini(q)?' mini':k=='long'||k=='any'?' full':''}">${h}</div>`}
 function draw(){const ps=pages(),n=ps.length,all=api.items,A=api.A,done=api.done,page=Math.min(api.page,n-1);api.stay(page);
  const bs=done?[0]:ps[page].length?layers(ps[page]):[0],m=bs.length,col=i=>mix(SC.a,SC.b,m>1?i/(m-1):.35);
  f.style.setProperty('--t',-performance.now()/1000+'s');
  for(const[k,v]of Object.entries({fi:SC.fi,fb:SC.fb,ac:SC.ac,ai:SC.ai,ti:SC.ti,tf:SC.font.replace('{}','40px'),sky:SC.sky,last:col(m-1)}))f.style.setProperty('--'+k,v);
  const nav=done?`<div class="nav"><button data-n="again">Fill it out again</button>${api.live?'':'<button class="alt" data-n="edit">Change the questions</button>'}</div>`
   :ps[page].length?`<div class="nav"><button data-n="${page<n-1?'next':'end'}">${page<n-1?'Next':'Submit'}</button>${page?'<button class="alt" data-n="back">Back</button>':''}${n>1?`<span>Page ${page+1} of ${n}</span>`:''}</div>`:'';
  const said=it=>{const a=FL.text(it,A);return`<div${it.par?' class="sub"':''}><dt>${esc(it.t)}</dt><dd${a?'':' class="no"'}>${esc(a)||'Left blank'}</dd></div>`};
  const body=i=>done?`<dl>${all.filter(it=>FL.live(it,A)).map(said).join('')}</dl>`:bs[i]?bs[i].map(q=>field(q,all)).join(''):'<p>Your questions will show up here as you add them.</p>';
  f.innerHTML=`<div class="head${page%2?' flip':''}${page||done?' small':''}"><h2 id="fh" tabindex="-1">${esc(done?api.live?'Thank you!':'All done':api.title)}</h2>${done?`<p>${api.live?'Your answers were sent. Here’s what you wrote.':'Here’s what you wrote. This is a preview, so nothing was sent.'}</p>`:''}${art(f.clientWidth/(page||done?130:Math.min(280,Math.max(156,innerWidth*.26)))>2.86)}<div class="fx " aria-hidden="true"><i class="mist"></i></div></div>`
   +bs.map((_,i)=>{const s=i+page*3+1,x=i%2?.16:.84;return`<section class="band" style="--b:${col(i)}">${ridge(s,col(i))}${i>0?`<svg class="prop" viewBox="0 0 100 100" aria-hidden="true" style="left:calc(${x*100}% - 30px);bottom:calc(100% + ${(34*hill(x,s)-7).toFixed(0)}px)">${D[(i+page)%D.length]}</svg>`:''}<div class="in">${body(i)}${i==m-1?nav:''}</div></section>`}).join('');
  f.querySelectorAll('textarea').forEach(fit)}
 // the figure standing right after a question, or else right before it, gives a hop when you answer
 f.addEventListener('change',e=>{const b=e.target.closest('.band'),p=(b?.nextElementSibling||b)?.querySelector('.prop');if(!p)return;p.classList.remove('hop');void p.getBoundingClientRect();p.classList.add('hop');p.onanimationend=e=>{if(e.target==p)p.classList.remove('hop')}});
 f.addEventListener('click',e=>{const n=e.target.dataset?.n;if(n=='edit')api.edit();if(n=='again')api.again();if(n=='next')api.turn(api.page+1);if(n=='back')api.turn(api.page-1);if(n=='end')api.turn(0,true)});
 return{draw,move(m){f.style.setProperty('--t',-performance.now()/1000+'s');root.classList.toggle('move',m)},
  mark(it,el){const w=el.closest('.f');w.querySelectorAll('.opts label,.rate label').forEach(l=>l.classList.toggle('on',l.firstChild.checked));
   const fo=w.querySelector('.fo');if(fo&&!it.par){fo.hidden=!hit(it.q,api.A[it.id]);if(!fo.hidden)fit(fo.querySelector('textarea'))}
   if(el.tagName=='TEXTAREA')fit(el)}}}};
};
}
