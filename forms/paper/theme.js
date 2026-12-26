/* Built from designs/kit.js and designs/paper.js. Change those, not this. */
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

/* Paper: an invitation. Simple is one framed sheet with everything centered, and you circle your answer in ink.
   Full design is a whole set of stationery on a table: each question is a card of its own kind. */
const INK='#23392f',GOLD='#a07c3a';
const orn=(w,c='')=>svg(`${-w} -12 ${2*w} 24`,`<path class="dr" pathLength="1" d="M${-w} 0H-22M22 0H${w}"/><path d="M0-7L7 0L0 7L-7 0Z" class="fil"/><path d="M-15-3L-12 0L-15 3L-18 0ZM15-3L18 0L15 3L12 0Z" class="fil"/>`,'orn '+c,'fill="none" stroke="'+GOLD+'" stroke-width="1.3"').replaceAll('class="fil"',`class="fil" fill="${GOLD}" stroke="none"`);
// an ellipse drawn once around with a pen, not quite closed
const loop=svg('0 0 100 100','<path class="lp" pathLength="1" d="M71 6C44-4 6 8 2.500 45C0 84 34 97 58 95.500C88 94 99 70 97 46C95 18 66 3 33 9" vector-effect="non-scaling-stroke" fill="none" stroke="#23392f" stroke-width="2"/>','loop','preserveAspectRatio="none"');
// a small engraved spray of leaves
const leaf=(x,y,a,s)=>`<path transform="translate(${x} ${y}) rotate(${a}) scale(${s})" d="M0 0C7-10 7-24 0-36C-7-24-7-10 0 0M0-2V-28"/>`;
const spray=(c,k=1)=>`<g fill="none" stroke="${c}" stroke-width="1.5" stroke-linecap="round"><path d="M0 0C28-10 70-14 118 6"/>${N(7,i=>leaf(14+i*15,-4-Math.sin(i/7*3)*6+(i>4?(i-4)*4:0),i%2?150-i*3:28+i*4,.62-i*.035))}${leaf(118,6,100,.5)}</g>`;
design({id:'paper',pip:1,name:'Paper',fontcss:'family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=EB+Garamond:wght@400;500;600',fonts:["500 {} 'Cormorant Garamond'","500 {} 'EB Garamond'"],cycle:5,
sample:{t:'Anniversary dinner',qs:[q('short','What’s your name?'),c('one','Will you join us?','Yes, with pleasure','Sadly, no'),q('num','How many are in your party?'),c('one','What would you like for dinner?','Roast chicken','Salmon','Mushroom risotto'),c('any','Will you need any of these?','A high chair','Parking','A seat near the door'),q('long','Would you like to share a memory with us?')]},
css:`#form{--ink:${INK};--fc:#8a3b2e;font-family:'EB Garamond',Georgia,serif;font-size:19px;font-weight:500}
.head h2{font-family:'Cormorant Garamond',Georgia,serif;font-weight:500;line-height:1.02;letter-spacing:-.01em}
.lb{font-size:23px;line-height:1.28}.t4 .lb{font-size:20px}
.w{font-size:21px;border-bottom:1.5px solid ${INK};padding:10px 6px}
.long{line-height:38px;padding:0 6px;min-height:152px;border-bottom:0;background:repeating-linear-gradient(180deg,#23392f00 0,#23392f00 36.500px,#23392f8c 36.500px,#23392f8c 38px)}
.op{padding:10px 24px;min-height:48px;display:inline-flex;align-items:center;font-size:20px}.op .mk{position:absolute;left:0;top:0;width:100%;height:100%}
.box{position:absolute;left:0;right:0;top:50%;height:34px;margin-top:-17px;border-radius:17px;border:1px solid #23392f00}.op .loop{position:absolute;left:0;top:0;width:100%;height:100%;opacity:0}.op.on .loop{opacity:1}.op.on{font-weight:600}
.pip{flex:none;width:13px;height:13px;border:1.4px solid ${INK};margin-right:11px;border-radius:7px;position:relative}.any .pip{border-radius:2px}.on .pip{background:${INK}}
.r{font-size:21px}.r .mk{width:44px;height:44px;border-radius:22px;border:1.3px solid ${INK};background:var(--pp)}.r.on .mk{background:${INK}}.r.on{color:#fffaf0}.sc{max-width:430px;margin:0 auto}.sc::before{content:'';position:absolute;left:10%;right:10%;top:24px;border-top:1px solid ${GOLD}}
.ends2{font-size:17px}
.nu button{border:1.3px solid ${INK};border-radius:24px;background:var(--pp)}.nu .w{text-align:center;font-size:28px}
.go{background:${INK};color:#fffaf0;font-weight:600!important;font-size:21px!important;border-radius:2px;min-height:58px!important;padding:0 44px!important;position:relative}.go::after{content:'';position:absolute;left:4px;right:4px;top:4px;bottom:4px;border:1px solid #cfb27a}
.nav .alt{border-bottom:1.500px solid ${INK};padding:0 4px;min-height:44px;font-weight:500;font-size:19px}
.fo .lb{font-size:20px}.sub{font-size:19px}dt{font-size:18px}dd{font-size:23px;font-weight:600}.no2{font-weight:500;font-style:italic}
@media(prefers-reduced-motion:no-preference){.move .loop{clip-path:inset(-9% 104% -9% -4%)}.move .on .loop{clip-path:inset(-9% -4% -9% -4%);transition:clip-path .7s cubic-bezier(.5,.1,.3,1)}.move .dr{stroke-dasharray:1;animation:pen 2.600s ease-in-out both}
.move .q .dr{animation:none;stroke-dashoffset:.86;transition:stroke-dashoffset 1.400s ease-in-out}.move .did .dr{stroke-dashoffset:0}.move .pip,.move .r .mk{transition:background-color .4s .3s}}
@keyframes pen{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}`,
simple:`#form{--pp:#fbf6ea;background:#dfe3d8;padding:44px 20px 70px;text-align:center}.N#form{padding:12px 10px 26px}
.sheet{position:absolute;pointer-events:none;top:44px;bottom:70px;left:50%;width:720px;margin-left:-360px;background:#fbf6ea;box-shadow:0 1px 0 #fff,0 18px 40px -18px #23392f66}.N .sheet{left:10px;right:10px;width:auto;margin:0;top:12px;bottom:26px}
.sheet::before{content:'';position:absolute;left:16px;right:16px;top:16px;bottom:16px;border:1.5px solid ${GOLD}}.sheet::after{content:'';position:absolute;left:22px;right:22px;top:22px;bottom:22px;border:1px solid ${GOLD}}
.N .sheet::before{left:9px;right:9px;top:9px;bottom:9px}.N .sheet::after{left:14px;right:14px;top:14px;bottom:14px}
.head,.qs,.foot{max-width:560px;margin:0 auto;position:relative}.N .head,.N .qs,.N .foot{padding:0 20px}
.head{padding-top:84px!important}.N .head{padding-top:56px!important}.top{width:236px;margin:0 auto 22px}.head h2{font-size:clamp(46px,calc(var(--u)*8),70px)}.y3 .head h2{font-size:clamp(38px,calc(var(--u)*6),52px)}.y4 .head h2{font-size:clamp(30px,calc(var(--u)*4.500),38px)}
.head .orn{width:300px;margin:26px auto 0;max-width:100%}.sub{margin-top:14px}
.q{padding:36px 0 4px}.q .orn{width:120px;margin:34px auto 0;opacity:.9}.q:last-child .orn{display:none}
.lb{margin-bottom:12px}.w{text-align:center}.long{text-align:left}.txt{max-width:420px;margin:0 auto;display:block}.date,.nu{max-width:250px;margin:0 auto}
.opts{justify-content:center;gap:2px 6px}.wordy{display:grid;justify-content:center;text-align:left}.wordy .op{display:flex}
.sc{max-width:390px}.foot{padding:34px 0 88px!important}.N .foot{padding-bottom:70px!important}.nav{justify-content:center}
.done{text-align:center}.done>div{padding:20px 0;border-bottom:1px solid ${GOLD}}.done>div:last-child{border:0}`,
full:`#form{background:#51685c;--pp:#fbf6ea}
.cloth{left:0;top:0;width:100%;height:100%;background:repeating-linear-gradient(90deg,#ffffff0a 0,#ffffff0a 1px,#ffffff00 1px,#ffffff00 5px),repeating-linear-gradient(0deg,#0000000d 0,#0000000d 1px,#00000000 1px,#00000000 5px)}
.head{max-width:1040px;margin:0 auto;padding:clamp(34px,calc(var(--u)*5),64px) 20px 0;text-align:center}
.env{position:relative;max-width:820px;margin:0 auto;padding:0 clamp(14px,calc(var(--u)*5),56px) 0}.flap{left:0;right:0;top:0}.flap svg{width:100%}
.card0{position:relative;background:#fbf6ea;padding:clamp(48px,calc(var(--u)*6.500),78px) 26px clamp(56px,calc(var(--u)*7),84px);box-shadow:0 14px 30px -12px #10201a99}.card0::before{content:'';position:absolute;left:14px;right:14px;top:14px;bottom:14px;border:1.5px solid ${GOLD}}.card0::after{content:'';position:absolute;left:20px;right:20px;top:20px;bottom:20px;border:1px solid ${GOLD}}
.head h2{font-size:clamp(48px,calc(var(--u)*9.500),104px)}.y3 .head h2{font-size:clamp(38px,calc(var(--u)*6),66px)}.y4 .head h2{font-size:clamp(29px,calc(var(--u)*4),42px)}.later .head h2,.is-done .head h2{font-size:clamp(40px,calc(var(--u)*6),62px)}
.top{width:236px;margin:0 auto 20px}.head .orn{width:300px;margin:24px auto 0;max-width:100%}.sub{margin-top:12px}
.pocket{position:relative;margin-left:calc(-1*clamp(14px,calc(var(--u)*5),56px));margin-right:calc(-1*clamp(14px,calc(var(--u)*5),56px));height:clamp(70px,calc(var(--u)*11),120px);margin-top:clamp(-50px,calc(var(--u)*-5),-30px)}.pocket svg{position:absolute;left:0;top:0;width:100%;height:100%}
.qs{max-width:1040px;margin:0 auto;padding:clamp(34px,calc(var(--u)*4),52px) clamp(14px,calc(var(--u)*3),34px) 0;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:clamp(26px,calc(var(--u)*3),38px) clamp(18px,calc(var(--u)*2.600),30px);align-items:center}
.q{grid-column:span var(--w);--pp:#fbf6ea}.c1{--pp:#f6e3da}.c2{--pp:#e3e9da}.c3{--pp:#dde8ee}.c4{--pp:#f7ecd0}
.und{left:0;top:0;width:100%;height:100%;background:var(--ed);transform:rotate(var(--rt));box-shadow:0 10px 22px -10px #10201a80}
.c0{--ed:#d9c79c;--rt:-1.300deg}.c1{--ed:#c9887a;--rt:1.100deg}.c2{--ed:#a9b996;--rt:-.900deg}.c3{--ed:#8fadbd;--rt:1.300deg}.c4{--ed:#d3a95a;--rt:-1.100deg}
.qi{background:var(--pp);padding:38px clamp(24px,calc(var(--u)*4.500),52px) 42px;box-shadow:0 12px 26px -12px #10201a99}
.W .s12{max-width:820px;width:100%;margin:0 auto}.W .s12.c1{margin-left:auto;margin-right:0}.W .s12.c2{margin-left:0}.W .s12.c4{margin-right:0}
.lb{font-family:'Cormorant Garamond',Georgia,serif;font-weight:600;font-size:clamp(28px,calc(var(--u)*3.300),36px);line-height:1.12;margin-bottom:18px}.t3 .lb{font-size:26px;line-height:1.2}.t4 .lb{font-family:'EB Garamond',serif;font-weight:500;font-size:20px;line-height:1.35}
.fo .lb{font-family:inherit;font-weight:500;font-size:20px;margin-bottom:6px}.w{font-size:24px}.long{font-size:21px}
.k-short .qi{border-top:10px solid var(--ed)}
.k-long .qi{padding-left:clamp(44px,calc(var(--u)*9),96px)}.k-long .qi::before{content:'';position:absolute;top:0;bottom:0;left:clamp(26px,calc(var(--u)*6),62px);border-left:1.500px solid #b5604f}
.k-num,.k-date,.k-scale{text-align:center}.k-num .qi::before,.k-num .qi::after{content:'';position:absolute;top:50%;width:34px;height:34px;margin-top:-17px;border-radius:17px;background:#51685c;left:-17px}.k-num .qi::after{left:auto;right:-17px}.k-num .und{display:none}.k-num .qi{border-top:1px dashed ${INK};border-bottom:1px dashed ${INK}}
.nu{max-width:260px;margin:0 auto;gap:10px}.nu .w{font-family:'Cormorant Garamond',serif;font-size:56px;font-weight:600;min-height:78px;padding:0;border:0}
.k-date .qi{padding-top:70px}.k-date .qi::before{content:'';position:absolute;left:0;right:0;top:0;height:40px;background:var(--ed)}.k-date .qi::after{content:'';position:absolute;top:11px;left:50%;width:128px;margin-left:-64px;height:18px;background:radial-gradient(circle,#51685c 8px,#51685c00 9px) 0 0/32px 18px}.date{max-width:260px;margin:0 auto;text-align:center}
.k-one .qi,.k-any .qi{border:0}.k-one .qi::before,.k-any .qi::before{content:'';position:absolute;left:11px;right:11px;top:11px;bottom:11px;border:1px solid ${INK};opacity:.45}
.opts{display:grid;justify-content:start;gap:0}.op{display:flex;font-size:23px;min-height:52px}.n7,.n8,.n9,.n10,.n11,.n12{grid-template-columns:repeat(2,auto);gap:0 26px}.N .n7,.N .n8,.N .n9,.N .n10,.N .n11,.N .n12{grid-template-columns:auto}
.op::after{content:'';position:absolute;left:12px;right:0;bottom:0;border-bottom:1px solid #23392f40}
.k-yn{text-align:center}.k-yn .qi{padding-bottom:0}.k-yn .opts{grid-template-columns:repeat(2,minmax(0,1fr));justify-content:stretch;margin:0 clamp(-52px,calc(var(--u)*-4.500),-24px);border-top:2px dashed ${INK}}.k-yn .op{justify-content:center;min-height:96px;font-family:'Cormorant Garamond',serif;font-weight:600;font-size:34px}.k-yn .op+.op{border-left:2px dashed ${INK}}.k-yn .op::after{display:none}.k-yn .loop{left:16%;width:68%;top:14%;height:72%}.k-yn .fo{padding-bottom:30px;text-align:left}
.r .mk{width:52px;height:52px;border-radius:0;transform:translate(-50%,-50%) rotate(45deg) scale(.8)}.r{min-height:62px}.sc::before{top:31px}.ends2{font-size:19px}
.foot{padding:clamp(48px,calc(var(--u)*6),80px) 20px clamp(80px,calc(var(--u)*9),120px)}.nav{justify-content:center}.nav .alt{color:#fffaf0;border-color:#fffaf0}.foot .go{background:#fbf6ea;color:${INK};min-height:84px!important;padding:0 74px!important;font-family:'Cormorant Garamond',serif;font-size:32px!important;box-shadow:0 14px 28px -12px #10201acc}.go::after{border-color:${GOLD};left:7px;right:7px;top:7px;bottom:7px}
.done{grid-column:span 12;background:#fbf6ea;padding:26px clamp(24px,calc(var(--u)*6),70px);max-width:820px;width:100%;margin:0 auto;box-shadow:0 12px 26px -12px #10201a99}.done>div{padding:18px 0;border-bottom:1px solid ${GOLD}}.done>div:last-child{border:0}.done dd{font-family:'Cormorant Garamond',serif;font-size:29px;line-height:1.2}.sub2{padding-left:26px!important}
@media(prefers-reduced-motion:no-preference){.move .und{transition:transform 1s cubic-bezier(.3,1.300,.5,1)}.move .did .und{transform:rotate(calc(var(--rt)*-1))}.move .card0{animation:rise 1.600s cubic-bezier(.2,.8,.3,1) both}}
@keyframes rise{from{transform:translateY(60px)}to{transform:none}}`,
mk:(it,j)=>`<i class="box"></i>${loop}`,
back:g=>g.full?'<div class="a cloth"></div>':'<div class="sheet"></div>',
head:g=>{const top=`<div class="top">${svg('-122 -26 244 44',spray(INK)+`<g transform="scale(-1 1)">${spray(INK)}</g>`)}</div>`,b=top+g.h2+orn(150)+g.sub;
 return g.full?`<div class="env"><div class="a flap">${svg('0 0 820 470',`<path d="M0 250L820 250V470H0Z" fill="#c9b27e"/><path d="M0 252L392 14Q410 4 428 14L820 252Z" fill="#c9b27e"/><path d="M22 250L396 24Q410 16 424 24L798 250Z" fill="#7d3b33"/>${N(17,i=>N(7,j=>{const x=60+i*44+(j%2)*22,y=56+j*32;return Math.abs(x-410)<(y-34)*1.6?`<path d="M${x}-0" /><circle cx="${x}" cy="${y}" r="3.200" fill="#d9b36a"/>`:''}))}`)}</div><div class="card0">${b}</div><div class="pocket">${svg('0 0 820 120','<path d="M0 0L380 84Q410 96 440 84L820 0V120H0Z" fill="#d8c493"/><path d="M0 0L380 84Q410 96 440 84L820 0" fill="none" stroke="#a78d55" stroke-width="1.500"/>','','preserveAspectRatio="none"')}</div></div>`:b},
under:(c,full)=>full?'<div class="a und"></div>':'',over:(c,full)=>full?'':orn(60),foot:(g,nav)=>nav});

}
