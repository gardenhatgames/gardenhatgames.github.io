/* Built from designs/kit.js and designs/soft.js. Change those, not this. */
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

/* Soft color: a wall that slow light moves over, from morning at the top to evening at the bottom. */
const DAY=['#ffe3cb','#fdd0c4','#f3c3d3','#d9c3ec','#bccdf5','#b9e0ea'],GLOW=['#fff3c9','#ffc58f','#ff9fa0','#e79be0','#a7a4ff','#8fd6ee'];
// window light: panes with a soft edge, made of a few pale layers
const panes=(n,m,w,h,g)=>N(n*m,i=>{const x=(i%n)*(w+g),y=Math.floor(i/n)*(h+g);return N(9,k=>{const e=14-k*3.2;return`<rect x="${x-e}" y="${y-e}" width="${w+2*e}" height="${h+2*e}" rx="${Math.max(2,e+6)}" fill="#fffbe8" opacity=".085"/>`})});
design({id:'soft',name:'Soft color',fontcss:'family=Plus+Jakarta+Sans:wght@500;600;700',fonts:["600 {} 'Plus Jakarta Sans'","500 {} 'Plus Jakarta Sans'"],
sample:{t:'Weekend retreat',qs:[q('short','What’s your name?'),q('yn','Will you stay overnight?',{f:{on:0,t:'Who would you like to share a room with?'}}),c('one','How are you getting here?','Driving','Train','I need a ride'),q('scale','How busy should the days be?',{lo:'Mostly rest',hi:'Full of things to do'}),c('any','What would you enjoy?','A morning walk','Cooking together','Quiet time','Music by the fire'),q('long','Anything else we should know?')]},
css:`#form{--ink:#2c2140;--deep:#6d2f78;font-family:'Plus Jakarta Sans',system-ui,sans-serif;font-weight:500}
.head h2{font-weight:600;letter-spacing:-.035em;line-height:1.04}
.lb{font-weight:600;letter-spacing:-.01em;line-height:1.3}
.w{background:#ffffffb8;border:1.5px solid #83759a;border-radius:20px;padding:13px 18px;min-height:56px;font-weight:500}
.op{display:flex;align-items:center;gap:11px;background:#ffffff9e;border:1.5px solid #83759a;border-radius:28px;min-height:54px;padding:9px 21px 9px 14px;font-weight:600}
.op .mk svg{width:24px;height:24px;fill:#ffffffb0;stroke:#83759a;stroke-width:1.6;--mr:7}.op .mk path,.op .mk .dot{opacity:0;stroke:none}.op .mk path{fill:none;stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round}
.op.on{background:linear-gradient(100deg,#6b2f7d,#a93b6c);border-color:#6b2f7d;color:#fff}.op.on .mk svg{fill:#ffffff2e;stroke:#fff}.op.on .mk path{opacity:1;stroke:#fff}.op.on .mk .dot{opacity:1;fill:#fff}
.nu button,.nav .alt{background:#ffffff9e;border:1.5px solid #83759a;border-radius:27px}.nu{gap:10px;max-width:260px}.nu .w{text-align:center}.date{max-width:260px}
.go{background:var(--ink);color:#fff;border-radius:30px;min-height:60px!important;padding:0 36px!important}.nav .alt{color:var(--ink);padding:0 24px}
.fo{border-left:4px solid #a93b6c;border-radius:4px;padding-left:18px}.fo .lb{font-size:18px;margin-bottom:9px}
.sub{font-size:17px;margin-top:12px}.no2{font-weight:500!important;opacity:.75}
.wl{transform:skewY(-9deg) skewX(-7deg)}
.wash{left:0;top:0;width:100%;height:100%}.wash i{position:absolute;display:block}
@media(prefers-reduced-motion:no-preference){.move .wash i{animation:drift var(--s) ease-in-out infinite alternate;animation-delay:calc(var(--t,0s) - var(--d))}
.move .win{animation:lean 26s ease-in-out infinite alternate;animation-delay:var(--t,0s)}
.move .op,.move .r .mk{transition:background-color .5s,color .3s,transform .5s cubic-bezier(.3,1.5,.5,1)}.move .fo{animation:come .5s ease-out}}
@keyframes drift{from{transform:translate(-9%,-7%) scale(.94)}to{transform:translate(11%,9%) scale(1.12)}}@keyframes lean{from{transform:translate(-14px,4px)}to{transform:translate(46px,-12px)}}
@keyframes come{from{opacity:0;transform:translateY(-8px)}}`,
simple:`#form{background:linear-gradient(170deg,#ffe3cb,#fdd3c6 18%,#f1c6d6 42%,#d9c6ee 66%,#c0d0f5 88%,#bfe0ec)}
.head{max-width:748px;margin:0 auto;padding:56px 24px 40px}.head h2{font-size:clamp(38px,calc(var(--u)*7),60px)}.y3 .head h2{font-size:clamp(34px,calc(var(--u)*5.4),48px)}.y4 .head h2{font-size:clamp(29px,calc(var(--u)*4),36px)}
.win{right:6%;top:26px;width:330px}.N .win{right:-90px;top:10px;width:270px}
.qs{max-width:748px;margin:0 auto;padding:0 24px;display:grid;gap:40px}.lb{font-size:20px;margin-bottom:13px}.t4 .lb{font-size:18px}
.long{min-height:150px}.opts{gap:10px}.wordy{display:grid}.wordy .op{border-radius:22px}
.rate{gap:10px;max-width:400px}.r .mk{width:64px;height:64px;border-radius:50%;background:var(--k);border:1.5px solid #83759a}.r{height:66px}.r .tx{font-weight:700}
.r:nth-child(1){--k:#ffe9c9}.r:nth-child(2){--k:#ffcfae}.r:nth-child(3){--k:#ffb1a6}.r:nth-child(4){--k:#ec9cc4}.r:nth-child(5){--k:#c79bea}
.r.on .mk{border:5px solid #6b2f7d}.N .r .mk{height:56px;width:56px}
.ends2{max-width:400px}.foot{max-width:748px;margin:0 auto;padding:46px 24px 90px}
.done{max-width:700px;margin:0 auto;padding:0;display:grid;gap:12px}.done>div{background:#ffffff96;border-radius:20px;padding:14px 20px}dt{font-size:15px}dd{font-weight:600;font-size:19px}.sub2{margin-left:22px}`,
full:`#form{background:#ffe3cb;z-index:0}.head::before,.q::before,.foot::before,.done::before{content:'';position:absolute;z-index:-2;left:0;right:0;top:0;bottom:-1px;background:linear-gradient(180deg,var(--c0),var(--c1,var(--c0)))}
.head{padding:clamp(60px,calc(var(--u)*9),130px) calc(var(--u)*6) clamp(70px,calc(var(--u)*9),130px);min-height:clamp(330px,calc(var(--u)*42),540px);display:flex;flex-direction:column;justify-content:flex-end}
.head h2{font-size:clamp(50px,calc(var(--u)*11),132px);max-width:9em;position:relative}.y3 .head h2{font-size:clamp(42px,calc(var(--u)*7),84px)}.y4 .head h2{font-size:clamp(33px,calc(var(--u)*4.6),54px);max-width:15em}.later .head,.is-done .head{min-height:0}.later .head h2,.is-done .head h2{font-size:clamp(38px,calc(var(--u)*6),70px)}
.head .sub{position:relative;font-size:19px}
.win{right:7%;top:-30px;width:clamp(300px,calc(var(--u)*46),620px)}.N .win{right:-110px;top:-20px}
.win{z-index:-1}.sun{z-index:-1;width:clamp(460px,calc(var(--u)*84),1100px);height:clamp(460px,calc(var(--u)*84),1100px);left:-16%;top:6%;background:${glow('#ffa968',.95)}}
.qs{display:grid;grid-template-columns:repeat(12,minmax(0,1fr))}
.q{grid-column:span var(--w);padding:clamp(44px,calc(var(--u)*5.4),76px) calc(var(--u)*6)}.head::before{background:linear-gradient(180deg,#fff0dc,var(--c0))}
.W .s12 .qi{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:0 calc(var(--u)*5);align-items:start}
.lb{font-size:clamp(26px,calc(var(--u)*3.3),40px);letter-spacing:-.028em;line-height:1.16;margin-bottom:22px}.t3 .lb{font-size:clamp(22px,calc(var(--u)*2.4),29px);letter-spacing:-.015em;line-height:1.28}.t4 .lb{font-size:clamp(19px,calc(var(--u)*1.9),22px);letter-spacing:0;line-height:1.4}.s4 .lb{font-size:26px}
.W .s12 .hd>.lb{margin-bottom:0;padding-top:14px}.fo .lb{font-size:20px!important;letter-spacing:0;margin-bottom:10px!important}
.lamp{z-index:-1;width:var(--sz);height:var(--sz);left:var(--x);top:var(--y);opacity:.55}.did .lamp{opacity:1}
.hd,.an{position:relative}
.w{font-size:22px;min-height:70px;border-radius:35px;padding:18px 28px}.long{min-height:190px;border-radius:32px;font-size:19px}.fo .w{min-height:60px;border-radius:26px;font-size:19px;padding:16px 22px}
.nu{max-width:360px;gap:14px}.nu .w{font-size:46px;font-weight:600;letter-spacing:-.03em;min-height:104px;border-radius:52px;padding:10px}.nu button{width:60px;height:60px;border-radius:30px}
.date{max-width:330px}
.opts{gap:14px}.op{border-radius:34px;min-height:66px;padding:14px 28px 14px 20px;font-size:19px}
.tiny{gap:16px}.tiny .op{flex-direction:column;justify-content:center;gap:10px;text-align:center;width:clamp(124px,calc(var(--u)*15),168px);height:clamp(124px,calc(var(--u)*15),168px);border-radius:50%;padding:12px;background:var(--k,#fff)}
.N .tiny{gap:12px}.N .tiny .op{width:calc(var(--u)*36);height:calc(var(--u)*36);max-width:150px;max-height:150px}
.tiny .op:nth-child(6n+1){--k:#fff1cf}.tiny .op:nth-child(6n+2){--k:#ffdcc0}.tiny .op:nth-child(6n+3){--k:#ffcaca}.tiny .op:nth-child(6n+4){--k:#f3cbe8}.tiny .op:nth-child(6n+5){--k:#d9d0fb}.tiny .op:nth-child(6n){--k:#cbe6f5}
.tiny .op.on{background:linear-gradient(150deg,#6b2f7d,#b03c69)}.wordy{display:grid}
.rate{gap:0;max-width:520px}.r{min-height:106px}.r .mk{width:calc(46px + var(--j)*11px);height:calc(46px + var(--j)*11px);border-radius:50%;border:1.5px solid #83759a;background:var(--k)}
.s4 .r .mk,.s6 .r .mk{width:calc(34px + var(--j)*7.5px);height:calc(34px + var(--j)*7.5px)}.N .r .mk{width:calc(34px + var(--j)*6.5px);height:calc(34px + var(--j)*6.5px)}.r .tx{font-weight:700;font-size:18px}
.r:nth-child(1){--k:#fff1cf}.r:nth-child(2){--k:#ffd3a8}.r:nth-child(3){--k:#ffb0a0}.r:nth-child(4){--k:#f08fbb}.r:nth-child(5){--k:#b98bf0}
.r.on .mk{border:6px solid #6b2f7d}.ends2{max-width:520px}
.foot{padding:clamp(80px,calc(var(--u)*9),140px) calc(var(--u)*6) clamp(110px,calc(var(--u)*16),230px);}.foot::after{content:'';position:absolute;top:100%;left:0;right:0;height:100vh;background:#6354a6}.foot::before{background:linear-gradient(180deg,var(--c0),#b3bdeb 28%,#9a8fd3 62%,#6354a6)}
.foot .nav{position:relative;justify-content:center}.foot .go{min-height:84px!important;padding:0 64px!important;border-radius:42px;font-size:24px;background:#fff6dc;color:#3a2150}.foot .alt{min-height:60px;border-radius:30px;background:#ffffffd0}
.halo{z-index:-1;background:${glow('#ffd9a0',.95)};width:760px;height:760px;left:50%;margin-left:-380px;top:50%;margin-top:-420px}
.done{padding:10px calc(var(--u)*6) 30px;grid-column:span 12;display:grid;gap:26px}.done dt{font-size:17px}.done dd{font-weight:600;font-size:clamp(24px,calc(var(--u)*2.8),34px);letter-spacing:-.02em;line-height:1.25}.sub2{padding-left:26px}
@media(prefers-reduced-motion:no-preference){.move .lamp{transition:opacity 1.6s;animation:drift 19s ease-in-out infinite alternate;animation-delay:calc(var(--t,0s) - var(--i)*3s)}.move .halo{animation:breathe 9s ease-in-out infinite alternate}}
@keyframes breathe{from{transform:scale(.92)}to{transform:scale(1.1)}}`,
back:g=>g.full?'':`<div class="a wash" aria-hidden="true">${[['#fff2c4',-14,2,86,20,17,3],['#ff9f8f',52,16,80,22,23,9],['#e58ed0',-22,38,88,24,21,14],['#9f9bff',46,58,86,26,25,6],['#86d3ee',-16,80,92,24,19,11]].map(([c,x,y,w,h,s,d])=>`<i style="left:${x}%;top:${y}%;width:${w}%;height:${h}%;background:${glow(c,.72)};--s:${s}s;--d:${d}s"></i>`).join('')}</div>`,
head:g=>`<div class="a win">${svg('-20 -20 360 420',`<g transform="matrix(1 -.16 -.13 1 40 40)">${panes(2,3,118,92,20)}</g>`)}</div>`+(g.full?'<div class="a sun"></div>':'')+g.h2+g.sub,
spot(c){const k=along(GLOW,(c.i%6)/5),r=[15,12,17,13,16,14][c.i%6];return spot(`<circle cx="20" cy="20" r="${r}" fill="#ffffff70" stroke="#83759a" stroke-width="1.4"/>`,`<circle cx="20" cy="20" r="20" fill="${k}" opacity=".4"/><circle cx="20" cy="20" r="${r}" fill="${k}"/><circle cx="${20-r*.25}" cy="${20-r*.3}" r="${r*.5}" fill="#fffbe8" opacity=".75"/>`)},
under:(c,full)=>{if(!full)return'';const t=c.i/Math.max(1,c.n),x=[58,-14,66,20,-8,46][c.i%6],y=[-6,14,30,-18][c.i%4],s=[62,74,56,84][c.i%4];
 return`<div class="a lamp" style="--x:${x}%;--y:${y}%;--sz:calc(var(--u)*${c.W<680?s*1.6:c.w<12?s*.7:s});background:${glow(along(GLOW,(c.i%6)/5*.5+t*.5),.85)}"></div>`},
foot:(g,nav)=>(g.full?'<div class="a halo"></div>':'')+nav,
after(f,g){if(!g.full)return;const qs=[...f.querySelectorAll('.q')],n=qs.length||1;let row=0,x=0;const rows=[];qs.forEach(e=>{const w=+e.style.getPropertyValue('--w');if(x+w>12){row++;x=0}x+=w;rows.push(row)});const m=(rows.at(-1)??0)+1;
 f.querySelector('.head').style.setProperty('--c0',DAY[0]);qs.forEach((e,i)=>{e.style.setProperty('--c0',along(DAY,rows[i]/m));e.style.setProperty('--c1',along(DAY,(rows[i]+1)/m))});f.querySelector('.foot').style.setProperty('--c0',g.done?DAY[0]:along(DAY,1));f.querySelector('.done')?.style.setProperty('--c0',DAY[0])}});

}
