/* Built from designs/kit.js and designs/letters.js. Change those, not this. */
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

/* Big letters: a magazine. The words are the picture: titles as wide as the page, answers set like cover lines. */
const K='#111110',RD='#d5152e',PL='#f0f0ee';
// the letter that stands beside a question comes from its longest word that means something
const first=t=>{const w=(t.match(/[\p{L}\p{N}]+/gu)||['?']),m=w.filter(x=>x.length>3&&!/^(what|which|when|where|would|could|should|have|with|that|this|your|you|there|these|does|will|from|before|about)$/i.test(x));return[...(m.length?m.reduce((a,b)=>b.length>a.length?b:a):w[0])][0].toUpperCase()};
design({id:'letters',name:'Big letters',fontcss:'family=Archivo+Narrow:wght@500;600;700&family=Bodoni+Moda:ital,opsz,wght@0,6..96,500;0,6..96,700;0,6..96,900;1,6..96,700',fonts:["700 {} 'Bodoni Moda'","600 {} 'Archivo Narrow'"],cycle:4,
sample:{t:'Reader survey',qs:[q('short','What’s your name?'),c('one','How often do you read us?','Every issue','Now and then','First time'),c('any','What do you turn to first?','The cover story','Interviews','Recipes','Letters'),q('scale','How did you like the last issue?',{lo:'Not for me',hi:'Loved it',f:{on:1,t:'Which story stayed with you?'}}),q('yn','Would you like to write for us?'),q('long','What should we cover next?')]},
css:`#form{--ink:${K};--fc:${RD};background:#fff;font-family:'Archivo Narrow',Arial,sans-serif;font-weight:500;font-size:18px}
.head h2{font-family:'Bodoni Moda',Didot,Georgia,serif;font-weight:700;letter-spacing:-.045em;line-height:.88}
.lb{font-weight:700;line-height:1.2}.w{border-bottom:3px solid ${K};font-size:21px;font-weight:500;padding:9px 2px;min-height:54px}.long{border:3px solid ${K};padding:13px 15px}
.op{display:flex;align-items:center;font-family:'Bodoni Moda',Didot,serif;font-weight:700;letter-spacing:-.02em;color:${K}}.op .mk svg{width:20px;height:20px;fill:none;stroke:${K};stroke-width:2.200;--mr:0}.op .mk path,.op .mk .dot{opacity:0}.op .mk path{stroke-width:3.400}.on .mk svg{stroke:${RD}}.on .mk path{opacity:1}.on .mk .dot{opacity:1;fill:${RD};stroke:none}
.op.on{color:${RD}}.op .tx{text-decoration:underline;text-decoration-color:#0000;text-decoration-thickness:.07em;text-underline-offset:.13em}.op.on .tx{text-decoration-color:${RD}}
.r{font-family:'Bodoni Moda',Didot,serif;font-weight:700;line-height:1}.r.on{color:${RD}}.r .mk{left:12%;right:12%;top:auto;bottom:0;width:auto;transform:none;height:5px;background:${K}00}.r.on .mk{background:${RD}}
.nu{gap:6px;max-width:260px}.nu .w{text-align:center;font-family:'Bodoni Moda',serif;font-weight:700;font-size:34px}.date{max-width:260px}
.go{background:${K};color:#fff;font-family:'Bodoni Moda',Didot,serif;font-weight:700!important;letter-spacing:-.02em}.nav .alt{border-bottom:3px solid ${K};padding:0 4px;font-size:20px}
.fo{border-left:5px solid ${RD};padding-left:18px}.fo .lb{font-family:'Archivo Narrow',sans-serif!important;font-size:19px!important;letter-spacing:0!important;margin-bottom:4px!important;line-height:1.25!important;font-weight:700!important}
.sub{font-size:19px;font-weight:600;margin-top:20px}dt{font-size:17px;font-weight:600}dd{font-family:'Bodoni Moda',Didot,serif;font-weight:700;letter-spacing:-.02em;line-height:1.15}.no2{font-weight:500!important;color:#5a5a58}
.ini{font-family:'Bodoni Moda',Didot,serif;font-weight:900;line-height:1;display:block}
@media(prefers-reduced-motion:no-preference){.move .op{transition:color .2s,transform .4s cubic-bezier(.3,1.500,.5,1)}.move .op .tx{transition:text-decoration-color .35s,text-underline-offset .4s}.move .r{transition:color .2s,transform .4s cubic-bezier(.3,1.500,.5,1)}}`,
simple:`.head,.qs,.foot{max-width:760px;margin:0 auto;padding-left:26px;padding-right:26px}.head{padding-top:52px;padding-bottom:32px}
.rule{height:12px;background:${RD};margin-bottom:26px;width:110px}.head h2{font-size:clamp(56px,calc(var(--u)*11),104px)}.y3 .head h2{font-size:clamp(42px,calc(var(--u)*7),68px);line-height:.94}.y4 .head h2{font-size:clamp(31px,calc(var(--u)*4.500),42px);line-height:1.04;letter-spacing:-.03em}
.q{padding-top:22px;padding-bottom:26px;border-top:1px solid ${K}}.W .q.sp{padding-left:84px}.nos{top:12px;width:64px;height:60px}.N .nos{width:auto;height:46px;top:0;margin-bottom:6px}.nos .ini{font-size:62px;line-height:.95;color:#c9c9c5}.N .nos .ini{font-size:46px}.nos .f1{color:${RD}}
.lb{font-size:22px;margin-bottom:11px}.t4 .lb{font-size:19px;line-height:1.35}.long{min-height:150px}.opts{gap:4px 28px}.wordy{display:grid}.op{gap:11px;font-size:25px;min-height:48px}.wordy .op{font-size:22px;line-height:1.2}
.rate{max-width:380px}.r{font-size:34px;min-height:58px}.ends2{max-width:380px}
.foot{padding-top:18px;padding-bottom:90px}.go{min-height:66px!important;padding:0 40px!important;font-size:26px!important}.done>div{padding:15px 0;border-top:1px solid ${K}}dd{font-size:25px}`,
full:`.head{padding:clamp(22px,calc(var(--u)*3),40px) calc(var(--u)*4) clamp(30px,calc(var(--u)*4),56px);overflow:hidden}.rule{height:clamp(14px,calc(var(--u)*2.200),30px);background:${RD};margin-bottom:clamp(20px,calc(var(--u)*3),42px)}.head h2{font-size:var(--big);line-height:.84;letter-spacing:-.055em;margin-left:-.03em;text-wrap:wrap}.y4 .head h2{line-height:.98;letter-spacing:-.035em}.later .head h2,.is-done .head h2{font-size:min(var(--big),clamp(60px,calc(var(--u)*11),150px))}
.qs{display:grid;grid-template-columns:repeat(12,minmax(0,1fr))}.q{grid-column:span var(--w);overflow:hidden;border-top:3px solid ${K};padding:clamp(30px,calc(var(--u)*4),58px) calc(var(--u)*4) clamp(38px,calc(var(--u)*4.600),66px)}.W .s6,.W .s4{border-right:3px solid ${K};margin-right:-3px}
.big{z-index:0;right:calc(var(--u)*-2);top:50%;color:${PL};font-size:calc(var(--u)*46);line-height:.7;height:.7em;margin-top:-.36em}.N .big{top:0;margin-top:0;font-size:calc(var(--u)*62);right:calc(var(--u)*-3);height:auto;line-height:.86}.W .s6 .big,.W .s4 .big{font-size:calc(var(--u)*30);right:calc(var(--u)*-3);top:auto;bottom:-.06em;margin:0}.did .big{color:#fbdde0}
.blk{background:${K};--ink:#fff;color:#fff;--fc:#ff8c9b}.blk .big{color:#2a2a28}.blk.did .big{color:#5b0f1b}.blk .w{border-color:#fff}.blk .op,.blk .r{color:#fff}.blk .op .mk svg{stroke:#fff}.blk .op.on,.blk .r.on{color:#ff6b7d}.blk .on .mk svg{stroke:#ff6b7d}.blk .on .mk .dot{fill:#ff6b7d}.blk .op.on .tx{text-decoration-color:#ff6b7d}.blk .r.on .mk{background:#ff6b7d}.blk .fo{border-color:#ff6b7d}
.qi{z-index:1}.W .s12 .qi{max-width:calc(var(--u)*72)}
.lb{font-size:clamp(22px,calc(var(--u)*2.500),30px);line-height:1.14;margin-bottom:20px}.k-short .lb,.k-long .lb,.k-date .lb,.k-num .lb{font-family:'Bodoni Moda',Didot,serif;font-size:clamp(36px,calc(var(--u)*5.600),74px);line-height:.96;letter-spacing:-.045em}.s6 .lb,.s4 .lb{font-size:clamp(24px,calc(var(--u)*2.500),30px)!important;letter-spacing:-.01em!important}.k-short.s6 .lb,.k-num.s6 .lb,.k-date.s6 .lb{font-size:clamp(32px,calc(var(--u)*4),52px)!important;letter-spacing:-.04em!important}.t3 .lb{font-size:clamp(24px,calc(var(--u)*3),38px)!important;letter-spacing:-.025em!important;line-height:1.06!important}.t4 .lb{font-family:'Archivo Narrow',sans-serif!important;font-size:21px!important;letter-spacing:0!important;line-height:1.35!important}
.w{font-size:26px;min-height:70px}.long{min-height:190px;font-size:21px}.fo .w{font-size:21px;min-height:56px}
.nu{max-width:440px}.nu .w{font-size:130px;font-weight:900;line-height:1;min-height:140px;padding:0;letter-spacing:-.05em;border:0}.nu button{width:64px;height:120px}.nu button svg{width:38px;height:38px;stroke-width:3.200}.N .nu .w{font-size:104px}
.opts{display:grid;gap:0}.op{gap:calc(var(--u)*1.600);line-height:1;padding:8px 0;letter-spacing:-.045em}.op .mk svg{width:clamp(22px,calc(var(--u)*2.400),30px);height:clamp(22px,calc(var(--u)*2.400),30px)}.N .op{gap:14px}
.tiny .op,.mid .op{font-size:clamp(42px,calc(var(--u)*7.600),104px)}.s6 .op,.s4 .op{font-size:clamp(34px,calc(var(--u)*4.300),58px)}.n6 .op,.n7 .op,.n8 .op{font-size:clamp(34px,calc(var(--u)*5),64px)}.n9 .op,.n10 .op,.n11 .op,.n12 .op{font-size:clamp(30px,calc(var(--u)*4),50px)}.wordy .op{font-size:clamp(26px,calc(var(--u)*3.300),42px);line-height:1.04;letter-spacing:-.03em;padding:12px 0}.many .op{font-size:26px;letter-spacing:-.02em}
.W .n6,.W .n7,.W .n8,.W .n9,.W .n10,.W .n11,.W .n12,.many{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:26px}.yn{display:flex;flex-wrap:wrap;gap:0 max(28px,calc(var(--u)*6))}.yn .op{font-size:clamp(76px,calc(var(--u)*13),190px)!important;line-height:.9}.s6.k-yn .op,.s4.k-yn .op{font-size:clamp(60px,calc(var(--u)*7),92px)!important}
.sc{max-width:calc(var(--u)*72)}.s6 .sc,.s4 .sc,.N .sc{max-width:none}.rate{align-items:end}.r{align-items:flex-end;min-height:clamp(110px,calc(var(--u)*17),230px);padding-bottom:12px;font-size:calc(var(--u)*(3 + var(--j)*1.900));letter-spacing:-.06em}.s6 .r,.s4 .r{font-size:calc(var(--u)*(2.200 + var(--j)*.9));min-height:120px}.N .r{font-size:calc(var(--u)*(6 + var(--j)*2.600));min-height:110px}.ends2{font-size:19px;font-weight:600}
.foot::after{content:'';position:absolute;top:100%;left:0;right:0;height:100vh;background:${RD}}.foot{background:${RD};--fc:#fff}.nav{gap:0}.go{background:none;width:100%;font-size:calc(var(--u)*23)!important;font-weight:900!important;line-height:.8;letter-spacing:-.06em;min-height:calc(var(--u)*30)!important;padding:0 calc(var(--u)*3) calc(var(--u)*3)!important}.is-done .go{font-size:calc(var(--u)*9)!important;letter-spacing:-.045em;min-height:calc(var(--u)*17)!important;line-height:1;padding:calc(var(--u)*3) calc(var(--u)*3) calc(var(--u)*4)!important}.foot .alt{color:#fff;border:0;border-top:3px solid #fff;width:100%;min-height:80px;font-size:24px}
.done{grid-column:span 12}.done>div{border-top:3px solid ${K};padding:20px calc(var(--u)*4) 26px}dt{font-size:20px}dd{font-size:clamp(32px,calc(var(--u)*5),66px);letter-spacing:-.04em;line-height:1}
@media(prefers-reduced-motion:no-preference){.move .big{transition:color .8s;animation:slide 17s ease-in-out infinite alternate;animation-delay:calc(var(--t,0s) - var(--i)*5s)}.move .op.on{transform:translateX(12px)}.move .yn .op.on{transform:none}.move .r.on{transform:translateY(-8px)}}@keyframes slide{from{transform:translateX(3%)}to{transform:translateX(-7%)}}`,
spot:c=>`<b class="ini f0">${esc(first(c.it.t))}</b><b class="ini f1">${esc(first(c.it.t))}</b>`,
head:g=>`<div class="rule"></div>${g.h2}${g.sub}`,
under:(c,full)=>full?`<b class="a big ini" aria-hidden="true">${esc(first(c.it.t))}</b>`:'',
// the title is as big as its longest word allows
after(f,g){if(!g.full)return;const F="700 {} 'Bodoni Moda'",t=g.done?'All done':g.raw,w=g.W*.91,long=t.length>59;f.style.setProperty('--big',Math.max(30,Math.min(long?g.W*.052:t.length>29?g.W*.092:g.W*.3,w/Math.max(...t.split(/\s+/).map(x=>FL.width(x,F)-.052*[...x].length))))+'px');
 let r=0;f.querySelectorAll('.q').forEach((e,i)=>{if(e.classList.contains('s12')&&r++%3==1)e.classList.add('blk')});f.querySelectorAll('.opts').forEach(e=>e.classList.toggle('many',e.children.length>12))}});

}
