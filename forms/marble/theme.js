/* Built from designs/kit.js and designs/marble.js. Change those, not this. */
{
/* The simple designs share this: the questions as plain, readable HTML in the page's normal flow, so a form of any length
   just gets longer. A design brings its lettering, colours, shapes and layout (css), and may add art of its own (hooks).
   build.js puts this file and one design into <id>/theme.js, so a design needs nothing but core.js. */
const{esc,hit}=FL,N=FL.many;
const rnd=s=>()=>(s=(s*16807+11)%2147483647)/2147483647;
const svg=(vb,h,c='',x='')=>`<svg class="${c}" viewBox="${vb}" aria-hidden="true" ${x}>${h}</svg>`;
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');
const along=(cs,t)=>{t=Math.max(0,Math.min(1,t))*(cs.length-1);const i=Math.min(cs.length-2,Math.floor(t));return mix(cs[i],cs[i+1],t-i)}; // a colour from a row of them
const BASE=`h2,p,dl,dd,dt{margin:0;padding:0}textarea{resize:none;overflow:hidden;display:block;width:100%}button{border:0;background:none;padding:0}
#form{position:relative;overflow:hidden;min-height:calc(100vh - var(--bar));color:var(--ink);font-size:17px;line-height:1.45;color-scheme:light}
#form svg{display:block;overflow:visible}.a{position:absolute;pointer-events:none}
.head,.q,.nav,.qs,.done,.qi,.foot,.head h2,.sub{position:relative}.head h2{outline:0;overflow-wrap:break-word;text-wrap:balance;font-weight:inherit}
.lb{display:block;overflow-wrap:break-word;text-wrap:pretty}
.w{width:100%;min-height:52px;border:0;border-radius:0;background:none;font-size:18px;line-height:1.4;padding:11px 14px;outline-offset:3px}
input.w{appearance:none;-webkit-appearance:none;text-align:inherit}
input[type=number]{-moz-appearance:textfield}input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}
input::-webkit-date-and-time-value{text-align:inherit}
.op,.r{position:relative;cursor:pointer;overflow-wrap:anywhere;line-height:1.3}
.op input,.r input{position:absolute;opacity:0;left:0;top:0;width:100%;height:100%;margin:0;cursor:pointer;z-index:2}
.op .tx,.op .mk,.r .tx,.r .mk{position:relative}
.opts{display:flex;flex-wrap:wrap}.mk{flex:none;display:block}
.rate{display:grid;grid-template-columns:repeat(5,minmax(0,1fr))}.r{display:flex;align-items:center;justify-content:center;min-height:48px}.r .mk{position:absolute!important;left:50%;top:50%;transform:translate(-50%,-50%)}.sc{position:relative}
.ends2{display:flex;justify-content:space-between;gap:20px;font-size:15px;line-height:1.3;margin-top:8px}.ends2 span:last-child{text-align:right}
.nu{display:flex;align-items:center}.nu .w{flex:1 1 auto;width:auto}.nu button{flex:none;width:48px;height:48px;display:grid;place-items:center}.nu button svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round}
.fo{margin-top:20px}
.nav{display:flex;flex-wrap:wrap;align-items:center;gap:14px}.nav button{display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:0 30px;font-weight:700;font-size:18px}
.nos{position:absolute;left:0;top:-3px;width:40px;height:40px}.nos svg{width:40px;height:40px}.nos .f1{opacity:0}.did .nos .f1{opacity:1}.nos .f1,.nos .f0{position:absolute;left:0;top:0}
.W .q.sp{padding-left:64px}.N .nos{position:relative;top:0;margin-bottom:12px;width:32px;height:32px}.N .nos svg{width:32px;height:32px}
@media(prefers-reduced-motion:no-preference){.move .nos .f1{transition:opacity .35s,transform .6s cubic-bezier(.3,1.7,.5,1);transform:scale(.4)}.move .did .nos .f1{transform:none}}
dl>div{overflow-wrap:anywhere}dd{white-space:pre-wrap}
#form :focus-visible,#form label:has(:focus-visible){outline:3px solid var(--fc,currentColor);outline-offset:3px}#form label :focus-visible,#form h2:focus-visible{outline:0}
`;
const CALM=`@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}`;
// a round glow that fades like light does, without an edge
const glow=(c,o=1)=>`radial-gradient(closest-side,${[1,.94,.78,.56,.34,.17,.06,.015,0].map((a,i)=>c+Math.round(a*o*255).toString(16).padStart(2,'0')+' '+i*12.5+'%').join(',')})`;
const X=d=>svg('0 0 24 24',`<path d="${d}"/>`);
const TICK='M5 12.5l4.6 5L19 7';
/* neutral wording with every kind of question, in the same 31 places as the other templates */
const q=(k,t,o={})=>({t,k,...o}),c=(k,t,...c)=>({t,k,c});
const EVERY=[
 q('short','What’s your name?'),
 q('short','What’s the best way to reach you?'),
 q('short','If you had to describe the last year in a single sentence to someone you hadn’t seen in a long time, what would you say?'),
 q('long','Tell us a little about yourself.'),
 q('long','What would you like to get out of this, and how will you know it went well?'),
 q('long','Think of the last time something was really well organized. What did they do before it started, what did they do while it was going on, and what did you notice afterward?'),
 q('num','How many people are coming?'),
 q('num','How many hours could you give each month?'),
 q('num','If we order one sandwich for each person, two drinks for each person and a few extra in case somebody brings a friend, how many people should we plan for?'),
 q('date','What day works best?'),
 q('date','When would you be ready to start?'),
 q('date','If the first day doesn’t work out because of the weather, which other day should we hold for you?'),
 q('yn','Have you done this before?',{f:{on:0,t:'What was it like?'}}),
 q('yn','Can we send you a reminder the day before?'),
 q('yn','Some of the rooms are up one flight of stairs, and there is an elevator on the other side of the building. Would you like a room on the ground floor?'),
 q('scale','How was it overall?',{lo:'Not good',hi:'Excellent'}),
 q('scale','How easy was it to find what you needed?',{lo:'Very hard',hi:'Very easy'}),
 q('scale','Looking back at everything we planned and everything that really happened, how close did the day come to what you expected?',{lo:'Not close at all',hi:'Just as I expected'}),
 c('any','What do you need?','Parking','A ride','Lunch'),
 c('any','What are you interested in?','Planning','Setting up','Welcoming people','Taking photos','Cleaning up'),
 c('any','Which of these would make it easier for you to come more often?','A reminder a week before and another one the day before','Someone to drive with from my part of town','A shorter program that ends before dinner','A quiet room where children can play or rest'),
 c('one','Before you go on','I have read the details above'),
 c('one','How will you join?','In person','Online'),
 c('one','How did you hear about us?','From a friend','Online','I was just walking by'),
 c('one','Which time suits you?','Morning','Midday','Afternoon','Evening'),
 c('one','What size shirt?','Small','Medium','Large','Extra large','No shirt'),
 c('one','Which topic should come first?','Budget','Schedule','People','Space','Supplies','Safety'),
 c('one','Which day is best for a regular meeting?','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'),
 c('one','What should we serve?','Pasta','Tacos','Salad','Soup','Sandwiches','Curry','Pizza','Anything'),
 c('one','What brings you here?','Work','Family','Friends','Learning something','Meeting people','Helping out','Curiosity','The food','Something else'),
 c('one','Which month is best for a trip?','January','February','March','April','May','June','September','October','November','December')];

// the small touch: how it looks before (f0) and after (f1) an answer, 40 by 40
const spot=(a,b)=>svg('0 0 40 40',a,'f0')+svg('0 0 40 40',b,'f1');
// how big a question is on the page, for art that is drawn to fit it (a guess where nothing is laid out yet)
const sizeOf=(e,g)=>({w:Math.round(e.offsetWidth||g.W*(+e.style.getPropertyValue('--w')||12)/12),h:Math.round(e.offsetHeight||{long:400,scale:330,any:370,one:330}[e.className.match(/k-(\w+)/)?.[1]]||280)});
// draws it again only when the size really changed
const fitted=(e,g,f)=>{const s=sizeOf(e,g);if(e.fw==s.w&&Math.abs(e.fh-s.h)<7)return;e.fw=s.w;e.fh=s.h;const a=e.querySelector('.art');if(a)a.innerHTML=f(s.w,s.h,+e.style.getPropertyValue('--i'),e)};
function design(D){
 const lvl=full=>({fonts:D.fonts,css:BASE+D.css+(full?D.full:D.simple)+CALM,open(root,api){
  root.innerHTML='<div id="form"></div>';const f=root.firstChild;let W=0;
  const fit=t=>{t.style.height='auto';if(t.scrollHeight)t.style.height=t.scrollHeight+t.offsetHeight-t.clientHeight+'px'};
  const wide=()=>{W=f.clientWidth||api.w;f.style.setProperty('--u',W/100+'px');return W>=680?'W':'N'};
  const did=it=>FL.has(it,api.A);
  function answers(it,no){const A=api.A,k=it.k,v=A[it.id],by=`aria-labelledby="t-${it.id}"`;
   if(it.o.length){const m=Math.max(...it.o.map(s=>s.length)),z=m>30?'wordy':m>13||it.o.length>6?'mid':'tiny';
    return`<div class="opts ${k=='any'?'any':'one'} ${k=='yn'?'yn':''} ${z} n${it.o.length}" role="${k=='any'?'group':'radiogroup'}" ${by} style="--c:${it.o.length}">${it.o.map((s,j)=>`<label class="op${FL.on(it,j,A)?' on':''}" style="--j:${j}"><input ${FL.attrs(it,j,A)}>${D.pip?'<i class="pip"></i>':''}${D.wash?D.wash(it,j):''}<i class="mk">${D.mk?D.mk(it,j,full):svg('0 0 24 24',k=='any'?`<rect x="2" y="2" width="20" height="20" rx="var(--mr,4)"/><path d="${TICK}"/>`:'<circle cx="12" cy="12" r="10"/><circle class="dot" cx="12" cy="12" r="5"/>')}</i><span class="tx">${esc(s)}</span></label>`).join('')}</div>`}
   if(k=='scale')return`<div class="sc"><div class="rate" role="radiogroup" ${by}>${[1,2,3,4,5].map(j=>`<label class="r${v===j?' on':j<v?' lt':''}" style="--j:${j}"><input ${FL.attrs(it,j,A)}><i class="mk">${D.rk?D.rk(j,full):''}</i><span class="tx">${j}</span></label>`).join('')}</div><div class="ends2"><span>${esc(it.lo)}</span><span>${esc(it.hi)}</span></div></div>`;
   if(k=='long')return FL.pen(it,A,full?D.rows||4:4,'class="w long"');
   if(k=='num')return`<div class="nu"><button type="button" data-st="-1" aria-label="One less">${X('M5 12H19')}</button>${FL.pen(it,A,0,'class="w num"')}<button type="button" data-st="1" aria-label="One more">${X('M5 12H19M12 5V19')}</button></div>`;
   return FL.pen(it,A,0,`class="w ${k=='date'?'date':'txt'}"`)}
  // one question to a row, always: it is easier to see what to answer
  const widths=its=>its.map(()=>12);
  function field(c){const{it,fo,no}=c,A=api.A,T=esc(it.t),lab=it.o.length||it.k=='scale'?`<p class="lb" id="t-${it.id}">${T}</p>`:`<label class="lb" for="a-${it.id}">${T}</label>`,l=it.t.length;
   return`<section class="q k-${it.k} t${l<34?1:l<76?2:l<170?3:4} s${c.w}${did(it)?' did':''} c${c.i%(D.cycle||4)}${D.spot&&!full?' sp':''}" data-p="${it.id}" style="--i:${c.i};--w:${c.w}">${D.under?D.under(c,full):''}${D.spot&&!full?`<div class="nos" aria-hidden="true">${D.spot(c)}</div>`:''}<div class="qi">${D.inner&&full?D.inner(c):''}<div class="hd">${D.no?`<span class="no" aria-hidden="true">${D.no(no,c,full)}</span>`:''}${lab}</div><div class="an">${answers(it,no)}${fo?`<div class="fo"${FL.live(fo,A)?'':' hidden'}><label class="lb" for="a-${fo.id}">${esc(fo.t)}</label>${FL.pen(fo,A,1,'class="w"')}</div>`:''}</div></div>${D.over?D.over(c,full):''}</section>`}
  const share=()=>{const its=api.items.filter(it=>!it.par);return its.length?its.filter(did).length/its.length:0};
  function draw(){const all=api.items,ps=FL.pages(all),n=ps.length,done=api.done,page=Math.min(api.page,n-1),A=api.A;api.stay(page);
   const its=done?[]:ps[page].its.filter(it=>!it.par),before=ps.slice(0,page).reduce((s,p)=>s+p.its.filter(i=>!i.par).length,0),z=wide(),ws=widths(its);
   const title=done?api.live?'Thank you!':'All done':api.title,tl=title.length;
   f.className=`${z}${W>=1180?' X':''} ${full?'full':'simple'} ${done?'is-done':''} ${page?'later':''} y${tl<15?1:tl<30?2:tl<60?3:4}`;f.style.setProperty('--t',-performance.now()/1000+'s');f.style.setProperty('--p',done?1:share());f.style.setProperty('--n',its.length||1);
   const g={full,done,page,n,count:its.length,W,title:esc(title),raw:title,h2:`<h2 id="fh" tabindex="-1">${esc(title)}</h2>`,sub:done?`<p class="sub">${api.live?'Your answers were sent. Here’s what you wrote.':'Here’s what you wrote. This is a preview, so nothing was sent.'}</p>`:n>1?`<p class="sub">Page ${page+1} of ${n}</p>`:''};
   const nav=done?`<div class="nav"><button type="button" class="go" data-n="again">Fill it out again</button>${api.live?'':'<button type="button" class="alt" data-n="edit">Change the questions</button>'}</div>`
    :its.length?`<div class="nav"><button type="button" class="go" data-n="${page<n-1?'next':'end'}">${page<n-1?'Next':'Submit'}</button>${page?'<button type="button" class="alt" data-n="back">Back</button>':''}</div>`:'';
   const said=it=>{const a=FL.text(it,A);return`<div${it.par?' class="sub2"':''}><dt>${esc(it.t)}</dt><dd${a?'':' class="no2"'}>${esc(a)||'Left blank'}</dd></div>`};
   const body=done?`<dl class="done">${all.filter(it=>FL.live(it,A)).map(said).join('')}</dl>`:its.length?its.map((it,i)=>field({it,i,no:before+i+1,n:its.length,w:ws[i],fo:all.find(x=>x.par==it),W,g})).join(''):'<p class="none">Your questions will show up here as you add them.</p>';
   f.innerHTML=(D.back?D.back(g):'')+(D.open&&!full?D.open+D.pane(g):'')+`<header class="head">${D.head?D.head(g):g.h2+g.sub}</header><div class="qs">${body}</div><footer class="foot">${D.foot?D.foot(g,nav):nav}</footer>`+(D.open&&!full?D.shut:'');
   f.querySelectorAll('textarea').forEach(fit);hid=!f.offsetWidth;D.after?.(f,g,api)}
  // art that is drawn to fit follows the page: when the form comes into view, when a font arrives, when an answer grows
  let hid=true;if(window.ResizeObserver)new ResizeObserver(()=>{const w=f.clientWidth;if(!w||!f.firstChild)return;if(hid||w!=W)draw();else D.relay?.(f)}).observe(f);
  f.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const n=b.dataset.n;
   if(b.dataset.st){const i=b.parentNode.querySelector('input'),v=(parseFloat(i.value)||0)+ +b.dataset.st;i.value=Math.max(0,Math.round(v*100)/100);i.dispatchEvent(new Event('input',{bubbles:true,composed:true}))}
   if(n=='edit')api.edit();if(n=='again')api.again();if(n=='next')api.turn(api.page+1);if(n=='back')api.turn(api.page-1);if(n=='end')api.turn(0,true)});
  return{draw,size(){const w=f.clientWidth;if(w&&w!=W)draw()},move(m){f.style.setProperty('--t',-performance.now()/1000+'s');root.classList.toggle('move',m)},
   mark(it,el){const w=el.closest('.q');if(!w)return;const v=api.A[it.id];
    if(el.type=='radio'||el.type=='checkbox')w.querySelectorAll('.op,.r').forEach(l=>{const i=l.firstChild;l.classList.toggle('on',i.checked);if(l.classList.contains('r'))l.classList.toggle('lt',+i.dataset.j<v)});
    if(!it.par)w.classList.toggle('did',did(it));f.style.setProperty('--p',share());
    const fo=w.querySelector('.fo');if(fo&&!it.par){fo.hidden=!hit(it.q,v);if(!fo.hidden)fit(fo.querySelector('textarea'))}
    if(el.tagName=='TEXTAREA')fit(el);D.upd?.(f,w,it,api)}}}});
 FL.themes??={};
 FL.themes[D.id]={name:D.name,fontcss:D.fontcss,sample:D.sample,every:EVERY,names:{relaxed:'Simple form',first:'Full design'},levels:{relaxed:lvl(false),first:lvl(true)}}}

/* Marble: pale stone, now and then a black one, with thin gold let into it. An answer is drawn into the stone as a gold vein. */
const WH='#f8f7f5',BK='#17181a',GD='#a07a30',GL='#d9b866',TXG='#7b5a1c';
// veins: lines that wander, fork and thin out. The first one always runs in from the left edge and crosses the stone
function veins(w,h,seed,n,dir=.6){const r=rnd(seed*97+13),V=[];r();const go=(x,y,a,len,wd,dep)=>{const p=[[x,y]];let b=a;for(let i=0;i<len;i++){b+=(r()-.5)*1.05;b+=(a-b)*.22;const s=11+r()*19;x+=Math.cos(b)*s;y+=Math.sin(b)*s;p.push([x,y]);if(dep<2&&r()<.13&&i>2)go(x,y,b+(r()<.5?-1:1)*(.4+r()*.7),Math.round(len*(.22+r()*.34)),wd*.5,dep+1);if(x>w+40||y>h+40)break}V.push([p,wd,dep])};
 go(-12,h*(.04+r()*.3),Math.atan2(h*.75,w)+(r()-.5)*.2,200,3.2,0);
 for(let i=1;i<n;i++){const s=r();go(s<.45?-20:r()*w*.95,s<.45?h*(.2+r()*.7):-20,dir+(r()-.5)*.5,200,.9+r()*1.7,0)}return V}
const path=p=>{let d='M'+p[0].map(v=>v.toFixed(0)).join(' ');for(let i=1;i<p.length-1;i++)d+='Q'+p[i].map(v=>v.toFixed(0)).join(' ')+' '+((p[i][0]+p[i+1][0])/2).toFixed(0)+' '+((p[i][1]+p[i+1][1])/2).toFixed(0);return d+'L'+p.at(-1).map(v=>v.toFixed(0)).join(' ')};
// a vein is widest where it begins; round the big ones the stone is clouded
const stone=(V,dark)=>{const c=dark?'#ffffff':'#5f676f';return`<g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="${c}">${V.filter(v=>v[2]==0).map(([p,w],i)=>{const d=path(p);return N(5,k=>`<path d="${d}" stroke-width="${(w*(34-k*7)*(i%2?1.5:.8)).toFixed(0)}" opacity="${dark?.016:.02}"/>`)}).join('')}${V.map(([p,w,q])=>{const o=dark?[.6,.44,.3][q]:[.4,.3,.22][q],m=p.length;return[[1,.45],[.62,.55],[.3,.9]].map(([t,k])=>m*t<3?'':`<path d="${path(p.slice(0,Math.ceil(m*t)))}" stroke-width="${(w*k).toFixed(1)}" opacity="${o}"/>`).join('')}).join('')}</g>`};
const gold=(d,k,c=GD,w=1.800)=>`<path class="${k}" pathLength="1" d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
let mk2={};const k2=(k,f)=>mk2[k]??=f();
design({id:'marble',name:'Marble',fontcss:'family=Cinzel:wght@400;500;600&family=Marcellus&family=Mulish:wght@400;600;700',fonts:["500 {} Cinzel","400 {} Marcellus"],cycle:3,
sample:{t:'Consultation request',qs:[q('short','What’s your name?'),c('one','What would you like to talk about?','A new project','A review','A second opinion'),q('date','Which day would you prefer?'),q('yn','Have we worked together before?',{f:{on:0,t:'Who did you work with?'}}),q('scale','How far along are your plans?',{lo:'Just an idea',hi:'Ready to begin'}),q('long','Please tell us a little about it.')]},
css:`#form{--ink:#222326;--fc:${TXG};background:${WH};font-family:Mulish,system-ui,sans-serif;font-weight:400;font-size:18px}
.head h2{font-family:Cinzel,Georgia,serif;font-weight:500;letter-spacing:.01em;line-height:1.08}.lb{font-family:Marcellus,Georgia,serif;font-weight:400;line-height:1.28}
.w{background:#ffffffd9;border:1px solid #85806f;border-bottom:2px solid ${GD};min-height:56px;font-size:19px}
.op{display:flex;align-items:center;gap:13px;background:#ffffffd9;border:1px solid ${GD};min-height:54px;padding:10px 24px 10px 17px;font-weight:600}.op .mk svg{width:20px;height:20px;fill:none;stroke:${GD};stroke-width:1.700;--mr:0}.op .mk path,.op .mk .dot{opacity:0}.op .mk path{stroke-width:2.800}.on .mk svg{stroke:${GL}}.on .mk path{opacity:1}.on .mk .dot{opacity:1;fill:${GL};stroke:none}
.op.on{background:${BK};color:#fff;box-shadow:0 0 0 3px ${WH},0 0 0 4.500px ${GD}}
.opts{gap:13px}.wordy{display:grid}
.r{font-family:Marcellus,serif;font-size:22px;min-height:64px}.r .mk{width:52px;height:52px;border-radius:50%;background:#ffffffd9;border:1.500px solid ${GD}}.r.on .mk{background:${BK};box-shadow:0 0 0 3px ${WH},0 0 0 4.500px ${GD}}.r.on{color:#fff}.sc{max-width:420px}.sc::before{content:'';position:absolute;left:9%;right:9%;top:calc(var(--rt,32px) - .5px);border-top:1.500px solid ${GD}}
.nu button{border:1px solid ${GD};background:#ffffffd9;width:56px;height:56px}.nu{gap:9px;max-width:260px}.nu .w{text-align:center}.date{max-width:270px}
.go{background:${BK};color:#fff;font-family:Cinzel,serif;font-weight:500!important;letter-spacing:.05em;min-height:64px!important;padding:0 46px!important;box-shadow:0 0 0 4px ${WH},0 0 0 5.500px ${GD}}.nav{gap:24px}.nav .alt{border-bottom:1.500px solid ${GD};font-weight:600;padding:0 4px}
.fo{border-left:1.500px solid ${GD};box-shadow:-4px 0 0 ${WH},-5.500px 0 0 ${GD};margin-left:6px;padding-left:18px}.fo .lb{font-size:20px!important;margin-bottom:8px!important;line-height:1.3!important}.sub{font-size:18px;margin-top:14px}dt{font-size:16px}dd{font-family:Marcellus,serif;font-size:23px}.no2{opacity:.8}
@media(prefers-reduced-motion:no-preference){.move .vn{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 2.200s cubic-bezier(.5,0,.2,1)}.move .did .vn{stroke-dashoffset:0}.move .op{transition:background-color .35s,color .25s,box-shadow .35s}.move .hv{stroke-dasharray:1;animation:inlay 3.400s ease-in-out both}}@keyframes inlay{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}`,
simple:`.slab{left:0;right:0;top:0;height:900px;overflow:hidden}.slab svg{width:100%;height:100%;opacity:.62}.slab::after{content:'';position:absolute;left:0;right:0;bottom:0;height:560px;background:linear-gradient(180deg,#f8f7f500,${WH})}
.head,.qs,.foot{max-width:760px;margin:0 auto;padding-left:26px;padding-right:26px}.head{padding-top:clamp(64px,calc(var(--u)*9),104px);padding-bottom:34px}.head h2{font-size:clamp(35px,calc(var(--u)*6),56px)}.y3 .head h2{font-size:clamp(29px,calc(var(--u)*4.600),42px);line-height:1.16}.y4 .head h2{font-size:clamp(24px,calc(var(--u)*3.500),32px);line-height:1.26}
.inlay{height:5px;border-top:1.500px solid ${GD};border-bottom:1.500px solid ${GD};margin-top:28px;width:100%}
.qs{display:grid;gap:42px}.lb{font-size:23px;margin-bottom:13px}.t4 .lb{font-family:Mulish,sans-serif;font-size:18px;line-height:1.55}.long{min-height:150px}.foot{padding-top:48px;padding-bottom:100px}.done>div{padding:15px 0;border-bottom:1.500px solid ${GD}}`,
full:`#form{background:${GD}}.art{left:0;top:0;right:0;bottom:0;overflow:hidden}.art svg{position:absolute;left:0;top:0;width:100%;height:100%}.q .hot,.foot .hot{opacity:0}.did .hot{opacity:1}
.head{background:${WH};margin-bottom:3px;min-height:clamp(440px,calc(var(--u)*54),660px);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:60px calc(var(--u)*9)}.later .head,.is-done .head{min-height:clamp(260px,calc(var(--u)*28),350px)}
.head h2{font-size:clamp(38px,calc(var(--u)*7.600),92px)}.y1 .head h2{font-size:clamp(44px,calc(var(--u)*9.500),116px)}.y3 .head h2{font-size:clamp(31px,calc(var(--u)*4.900),60px);line-height:1.14}.y4 .head h2{font-size:clamp(24px,calc(var(--u)*3.300),40px);line-height:1.24}.later .head h2,.is-done .head h2{font-size:clamp(32px,calc(var(--u)*5),58px)}
.fr1{left:clamp(16px,calc(var(--u)*2.600),32px);right:clamp(16px,calc(var(--u)*2.600),32px);top:clamp(16px,calc(var(--u)*2.600),32px);bottom:clamp(16px,calc(var(--u)*2.600),32px);border:1.500px solid ${GD}}.fr1 i{position:absolute;width:26px;height:26px;border:1.500px solid ${GD};background:${WH}}.fr1 i:nth-child(1){left:-1.500px;top:-1.500px}.fr1 i:nth-child(2){right:-1.500px;top:-1.500px}.fr1 i:nth-child(3){left:-1.500px;bottom:-1.500px}.fr1 i:nth-child(4){right:-1.500px;bottom:-1.500px}
.q{background:${WH};margin-bottom:3px;padding:clamp(56px,calc(var(--u)*7.500),104px) calc(var(--u)*8);overflow:hidden}.N .q{padding:56px 28px 60px}.W .qi{max-width:760px;margin:0 auto}.qi::before{content:'';position:absolute;left:-90px;right:-90px;top:-60px;bottom:-60px;background:radial-gradient(closest-side,${WH} 0%,${WH} 46%,${WH}b8 72%,${WH}00 100%)}.c1 .qi::before{background:radial-gradient(closest-side,${BK} 0%,${BK} 46%,${BK}b8 72%,${BK}00 100%)}.hd,.an{position:relative}
.c1{background:${BK};color:#fff;--ink:#fff;--fc:${GL}}.c1 .w{background:#0b0c0dcc;color:#fff;border-color:#8d8a80;border-bottom-color:${GL};color-scheme:dark}.c1 .op,.c1 .nu button,.c1 .r .mk{background:#0b0c0dcc;border-color:${GL}}.c1 .op .mk svg{stroke:${GL}}.c1 .op.on{background:${GL};color:${BK};box-shadow:0 0 0 3px ${BK},0 0 0 4.500px ${GL}}.c1 .on .mk svg{stroke:${BK}!important}.c1 .on .mk .dot{fill:${BK}}.c1 .r.on .mk{background:${GL};box-shadow:0 0 0 3px ${BK},0 0 0 4.500px ${GL}}.c1 .r.on{color:${BK}}.c1 .sc::before{border-color:${GL}}.c1 .fo{border-color:${GL};box-shadow:-4px 0 0 ${BK},-5.500px 0 0 ${GL}}
.lb{font-size:clamp(28px,calc(var(--u)*3.900),48px);line-height:1.12;letter-spacing:-.01em;margin-bottom:28px;text-align:center}.t3 .lb{font-size:clamp(23px,calc(var(--u)*2.700),33px);line-height:1.26}.t4 .lb{font-family:Mulish,sans-serif;font-size:19px;line-height:1.58;letter-spacing:0}.fo .lb{text-align:left}
.w{font-size:22px;min-height:70px;padding:17px 22px}.txt{text-align:center}.long{min-height:190px;font-size:19px}.fo .w{font-size:19px;min-height:58px;padding:14px 17px;text-align:left}.fo{max-width:560px;margin-left:auto;margin-right:auto}
.nu{max-width:380px;margin:0 auto;gap:12px}.nu .w{font-family:Cinzel,serif;font-size:62px;min-height:108px;line-height:1;padding:4px}.nu button{width:66px;height:108px}.date{display:block;max-width:330px;margin:0 auto;text-align:center}
.opts{justify-content:center;gap:16px}.op{font-size:19px;min-height:66px;padding:14px 32px 14px 23px}.yn .op{font-family:Cinzel,serif;font-weight:500;font-size:30px;min-height:104px;min-width:clamp(150px,calc(var(--u)*20),220px);justify-content:center}.N .yn .op{min-width:0;flex:1 1 40%}.wordy{justify-content:stretch}
.sc{max-width:560px;margin:0 auto;--rt:49px}.r{min-height:98px;font-size:28px}.r .mk{width:clamp(52px,calc(var(--u)*8),78px);height:clamp(52px,calc(var(--u)*8),78px)}.ends2{font-size:17px}
.foot::after{content:'';position:absolute;top:100%;left:0;right:0;height:100vh;background:${BK}}.foot{background:${BK};padding:clamp(100px,calc(var(--u)*12),170px) 24px;--fc:${GL}}.nav{justify-content:center;position:relative}.foot .go{background:${GL};color:${BK};font-size:clamp(28px,calc(var(--u)*3.900),46px)!important;min-height:clamp(96px,calc(var(--u)*11.500),134px)!important;padding:0 clamp(48px,calc(var(--u)*8),104px)!important;box-shadow:0 0 0 7px ${BK},0 0 0 9px ${GL}}.is-done .go{font-size:21px!important;min-height:80px!important;padding:0 40px!important}.foot .alt{color:#fff;border-color:${GL}}
.done{background:${WH};padding:24px calc(var(--u)*8) 40px;margin-bottom:3px}.done>div{max-width:760px;margin:0 auto;padding:19px 0;border-bottom:1.500px solid ${GD};text-align:center}dd{font-size:clamp(25px,calc(var(--u)*3),37px);line-height:1.2}`,
spot:c=>k2('sp'+c.i%6,()=>{const k=c.i%6,id='mb'+k,d=['M4 26Q13 21 17 24T27 13T37 12','M9 6Q12 16 20 18T25 28T34 33','M3 17Q12 24 19 19T30 24T38 21','M13 3Q17 12 13 19T21 28T20 38','M4 12Q14 11 18 18T30 19T36 30','M31 5Q24 12 26 19T15 27T9 34'][k],R='<circle cx="20" cy="20" r="17.500"';
 return spot(`${R} fill="#fff" stroke="${GD}" stroke-width="1.300"/><path d="${d}" fill="none" stroke="#8c939a" stroke-width="1.100" opacity=".6"/>`,`<clipPath id="${id}">${R}/></clipPath>${R} fill="${BK}" stroke="${GD}" stroke-width="1.800"/><path d="${d}" fill="none" stroke="${GL}" stroke-width="2.200" stroke-linecap="round" clip-path="url(#${id})"/>`)}),
back:g=>g.full?'':`<div class="a slab" aria-hidden="true">${k2('bk'+(g.W<680),()=>g.W<680?svg('0 0 420 900',stone(veins(420,900,5,2,1))):svg('0 0 1400 900',stone(veins(1400,900,11,3,.55)),'','preserveAspectRatio="xMidYMin slice"'))}</div>`,
head:g=>g.full?`<div class="a art"></div><div class="a fr1"><i></i><i></i><i></i><i></i></div>${g.h2}${g.sub}`:`${g.h2}${g.sub}<div class="inlay"></div>`,
under:(c,full)=>full?'<div class="a art"></div>':'',foot:(g,nav)=>g.full?'<div class="a art"></div>'+nav:nav,
lay(e,i,g,kind){fitted(e,g,(w,h)=>{const dark=kind=='foot'||!kind&&i%3==1,z=g.W<680;
 // two halves cut from one block and opened like a book
 const hw=w/2,V=veins(hw,h,i*5+(kind?60:2),Math.max(2,Math.round((hw+h)/230)),[.55,.95,.35,.75][i%4]),half=stone(V,dark),main=V.filter(v=>v[2]==0&&v[1]==3.2)[0][0],vd=path(main);
 const lines=dark?GL:GD;return`<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><defs><clipPath id="mh${kind||i}"><path d="M0 0H${hw}V${h}H0Z"/></clipPath></defs><g id="ms${kind||i}" clip-path="url(#mh${kind||i})">${half}</g><use href="#ms${kind||i}" transform="matrix(-1 0 0 1 ${w} 0)"/><g class="hot"><g clip-path="url(#mh${kind||i})">${gold(vd,kind=='head'?'hv':'vn',lines,2)}</g><g transform="matrix(-1 0 0 1 ${w} 0)"><g clip-path="url(#mh${kind||i})">${gold(vd,kind=='head'?'hv':'vn',lines,2)}</g></g></g></svg>`})},
after(f,g){this.g=g;if(!g.full)return;f.querySelectorAll('.q').forEach((e,i)=>this.lay(e,i,g));this.lay(f.querySelector('.head'),3,g,'head');this.lay(f.querySelector('.foot'),7,g,'foot')},
relay(f){const g=this.g;if(!g?.full)return;f.querySelectorAll('.q').forEach((e,i)=>this.lay(e,i,g));this.lay(f.querySelector('.head'),3,g,'head');this.lay(f.querySelector('.foot'),7,g,'foot')},
upd(f,w){if(this.g?.full)this.lay(w,+w.style.getPropertyValue('--i'),this.g)}});

}
