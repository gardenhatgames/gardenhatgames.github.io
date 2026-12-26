/* Built from designs/kit.js and designs/shapes.js. Change those, not this. */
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

/* Bold shapes: a poster. Circles, quarters and blocks in five strong colours; answer a question and its shape turns. */
const R='#e8452e',B='#2541b2',Y='#f8b91c',P='#f5adbb',K='#17130f',C='#f7f2e8';
// one square of the poster, 100 by 100: g is the ground, a and b the shapes
const TL=[
 (g,a,b)=>`<circle cx="50" cy="50" r="50" fill="${a}"/><circle cx="50" cy="50" r="20" fill="${b}"/>`,
 (g,a,b)=>`<path d="M0 0A100 100 0 0 1 100 100H0Z" fill="${a}"/><path d="M0 45A55 55 0 0 1 55 100H0Z" fill="${b}"/>`,
 (g,a,b)=>`<path d="M0 50A50 50 0 0 1 100 50Z" fill="${a}"/><path d="M0 100A50 50 0 0 1 100 100Z" fill="${b}"/>`,
 (g,a,b)=>`<path d="M0 0H100L0 100Z" fill="${a}"/><circle cx="74" cy="74" r="20" fill="${b}"/>`,
 (g,a,b)=>N(5,i=>`<rect x="0" y="${i*20}" width="100" height="10" fill="${i%2?b:a}"/>`),
 (g,a,b)=>N(4,i=>`<circle cx="${25+(i%2)*50}" cy="${i<2?25:75}" r="25" fill="${i%3?b:a}"/>`),
 (g,a,b)=>`<path d="M50 0A50 50 0 0 0 50 100Z" fill="${a}"/><path d="M50 0A50 50 0 0 1 50 100Z" fill="${b}"/>`,
 (g,a,b)=>`<path d="M100 0A100 100 0 0 0 0 100H100Z" fill="${a}"/><path d="M100 34A66 66 0 0 0 34 100H100Z" fill="${g}"/><path d="M100 68A32 32 0 0 0 68 100H100Z" fill="${b}"/>`];
const CO=[[R,Y,K],[C,B,R],[Y,K,R],[B,P,Y],[P,R,K],[K,Y,C],[C,R,Y],[Y,B,C],[R,P,B],[B,C,R]];
const tile=(k,[g,a,b],x=0,y=0,c='')=>`<svg x="${x}" y="${y}" width="100" height="100" viewBox="0 0 100 100"><rect width="100.500" height="100.500" fill="${g}"/><g class="tn ${c}">${TL[k%TL.length](g,a,b)}</g></svg>`;
const wall=(n,m,s=1)=>N(n*m,i=>tile([0,7,3,6,1,4,2,5][(i*s+Math.floor(i/n)*3)%8],CO[(i*3+Math.floor(i/n)*2)%CO.length],(i%n)*100,Math.floor(i/n)*100,'t'+i%4));
// each question's block: ground, ink, the two colours of its shapes, what a chosen answer looks like
const BL=[[Y,K,R,K,K,Y],[C,K,B,R,R,K],[B,'#ffffff',P,Y,Y,K],[P,K,R,K,K,P],[C,K,Y,K,B,'#ffffff'],[R,K,Y,C,K,'#ffffff']];
design({id:'shapes',name:'Bold shapes',fontcss:'family=Archivo+Black&family=Archivo:wght@500;600;700',fonts:["400 {} 'Archivo Black'","600 {} 'Archivo'"],cycle:6,
sample:{t:'Workshop sign-up',qs:[q('short','What’s your name?'),c('one','Which session?','Morning','Afternoon','Evening'),q('yn','Have you been to one before?',{f:{on:0,t:'What should we do again?'}}),q('scale','How much do you know already?',{lo:'I’m new',hi:'I could teach it'}),c('any','What do you want to work on?','Planning','Speaking to a group','Writing','Working together'),q('num','How many seats do you need?'),q('long','What would make this worth your time?')]},
css:`#form{--ink:${K};--fc:${B};font-family:Archivo,system-ui,sans-serif;font-weight:500}
.head h2{font-family:'Archivo Black',Archivo,sans-serif;font-weight:400;line-height:.98;letter-spacing:-.035em}
.lb{font-weight:700;line-height:1.22;letter-spacing:-.01em}
.w{background:#fff;color:${K};border:3px solid ${K};min-height:58px;font-weight:600}
.op{display:flex;align-items:center;gap:12px;background:#fff;color:${K};border:3px solid ${K};min-height:56px;padding:9px 20px 9px 14px;font-weight:700}
.op .mk svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:3;--mr:0}.op .mk path,.op .mk .dot{opacity:0;stroke-width:4}.op .mk .dot{stroke:none;fill:currentColor}.on .mk path,.on .mk .dot{opacity:1}
.op.on{background:var(--on);color:var(--oi)}
.nu button{background:${K};color:#fff;width:58px;height:58px}.nu .w{text-align:center;border-left:0;border-right:0}.nu{max-width:270px}.date{max-width:270px}
.go{font-family:'Archivo Black',sans-serif;font-weight:400!important}
.fo{border-left:10px solid var(--on);padding-left:16px}.fo .lb{font-size:19px!important;font-family:Archivo,sans-serif!important;font-weight:700!important;letter-spacing:-.01em!important;margin-bottom:9px!important;line-height:1.25!important}
.sub{font-weight:600;font-size:18px;margin-top:14px}.no2{opacity:.8;font-weight:500!important}
.tn{transform-origin:50px 50px}.did .tn{transform:rotate(90deg)}
@media(prefers-reduced-motion:no-preference){.move .tn{transition:transform .8s cubic-bezier(.6,-.3,.3,1.300)}.move .head .tn{animation:turn 16s cubic-bezier(.7,0,.3,1) infinite;animation-delay:var(--t,0s)}.move .head .t1{animation-delay:calc(var(--t,0s) - 4s)}.move .head .t2{animation-delay:calc(var(--t,0s) - 8s)}.move .head .t3{animation-delay:calc(var(--t,0s) - 12s)}
.move .op,.move .r .mk,.move .nos i{transition:background-color .18s,color .18s,transform .3s cubic-bezier(.3,1.900,.5,1)}.move .op.on{animation:pop .35s ease-out}}
@keyframes turn{0%,21%{transform:none}25%,46%{transform:rotate(90deg)}50%,71%{transform:rotate(180deg)}75%,96%{transform:rotate(270deg)}100%{transform:rotate(360deg)}}@keyframes pop{40%{transform:scale(1.045)}}`,
simple:`#form{background:${C}}
.strip svg{width:100%}.head h2,.head .sub,.qs,.foot{max-width:760px;margin-left:auto;margin-right:auto;padding-left:24px;padding-right:24px}
.head h2{padding-top:38px;font-size:clamp(40px,calc(var(--u)*7.500),68px)}.y3 .head h2{font-size:clamp(34px,calc(var(--u)*5.500),50px)}.y4 .head h2{font-size:clamp(27px,calc(var(--u)*4),36px);line-height:1.08}
.qs{padding-top:40px;display:grid;gap:42px}
.c0{--on:${R};--oi:${K}}.c1{--on:${B};--oi:#fff}.c2{--on:${Y};--oi:${K}}.c3{--on:${P};--oi:${K}}.c4{--on:${B};--oi:#fff}.c5{--on:${K};--oi:#fff}
.lb{font-size:22px;margin-bottom:14px}.t4 .lb{font-size:19px;line-height:1.35}.long{min-height:150px}
.opts{gap:10px}.wordy{display:grid}
.rate{max-width:460px;border:3px solid ${K};gap:0}.r{min-height:62px;font-weight:700;font-size:20px;background:#fff}.r+.r{border-left:3px solid ${K}}.r.on,.r.lt{background:var(--on);color:var(--oi)}.r.on{font-family:'Archivo Black'}.ends2{max-width:460px;font-weight:600}
.foot{padding-top:46px;padding-bottom:90px}.go{background:${K};color:#fff;min-height:70px!important;padding:0 34px 0 30px!important;font-size:23px!important}.go::after{content:'';width:26px;height:26px;border-radius:50%;background:${Y};margin-left:18px}.nav .alt{border:3px solid ${K};min-height:70px}
.done{padding-left:0!important;display:grid;gap:0;border-top:3px solid ${K}}.done>div{padding:16px 0;border-bottom:3px solid ${K}}dt{font-weight:600;font-size:16px}dd{font-family:'Archivo Black',sans-serif;font-size:22px;line-height:1.25}`,
full:`#form{background:${K}}
.head{display:grid;background:${C}}.W .head{grid-template-columns:minmax(0,3fr) minmax(0,2fr)}.tt{padding:clamp(34px,calc(var(--u)*5),70px) calc(var(--u)*5) clamp(30px,calc(var(--u)*4.500),62px);display:flex;flex-direction:column;justify-content:flex-end;min-height:clamp(200px,calc(var(--u)*30),420px)}.wl svg{width:100%}.N .wl{order:-1}
.head h2{font-size:clamp(48px,calc(var(--u)*9),112px)}.y1 .head h2{font-size:clamp(56px,calc(var(--u)*11),136px)}.y3 .head h2{font-size:clamp(38px,calc(var(--u)*5.600),68px)}.y4 .head h2{font-size:clamp(29px,calc(var(--u)*3.800),46px);line-height:1.06}
.qs{display:grid;grid-template-columns:repeat(12,minmax(0,1fr))}
.q{grid-column:span var(--w);background:var(--g);color:var(--k);--fc:var(--k)}
.qi{padding:clamp(34px,calc(var(--u)*4.400),58px) calc(var(--u)*5) clamp(38px,calc(var(--u)*4.800),64px)}
.pic{overflow:hidden}.pic svg{width:100%;height:100%}.W .s12 .pic{right:0;top:0;bottom:0;width:25%}.W .s12 .qi{margin-right:25%}.W .s12.odd .pic{right:auto;left:0}.W .s12.odd .qi{margin-right:0;margin-left:25%}
.W .q:not(.s12){display:flex;flex-direction:column}.W .q:not(.s12) .pic{position:relative;flex:1 1 auto;height:calc(var(--u)*11)}.N .pic{position:relative;height:calc(var(--u)*25)}
.lb{font-family:'Archivo Black',Archivo,sans-serif;font-weight:400;font-size:clamp(27px,calc(var(--u)*3.700),44px);line-height:1.04;letter-spacing:-.03em;margin-bottom:22px}.t3 .lb{font-size:clamp(22px,calc(var(--u)*2.500),30px);line-height:1.14;letter-spacing:-.02em}.t4 .lb{font-family:Archivo,sans-serif;font-weight:700;font-size:20px;line-height:1.32;letter-spacing:0}
.w{font-size:22px;min-height:70px;padding:16px 20px}.long{min-height:190px;font-size:19px}.fo .w{min-height:60px;font-size:19px}
.nu{max-width:430px}.nu .w{font-family:'Archivo Black';font-size:72px;letter-spacing:-.04em;line-height:1;min-height:112px;padding:8px 4px}.nu button{width:84px;height:112px}.nu button svg{width:30px;height:30px;stroke-width:3.400}.s4 .nu button{width:64px}.N .nu button{width:72px}
.opts{gap:12px}.op{min-height:64px;font-size:19px;padding:12px 24px 12px 18px}.wordy{display:grid}
.one.tiny .op,.any.tiny .op{flex-direction:column;justify-content:center;gap:9px;padding:10px;width:clamp(118px,calc(var(--u)*13.500),156px);height:clamp(118px,calc(var(--u)*13.500),156px);text-align:center;line-height:1.15}.one.tiny .op{border-radius:50%}.N .one.tiny .op,.N .any.tiny .op{width:calc(var(--u)*42);height:calc(var(--u)*42);max-width:168px;max-height:168px}
.yn.tiny{gap:0}.yn.tiny .op{width:clamp(110px,calc(var(--u)*13),150px);height:clamp(220px,calc(var(--u)*26),300px);border-radius:300px 0 0 300px;font-family:'Archivo Black';font-weight:400;font-size:30px}.yn.tiny .op+.op{border-radius:0 300px 300px 0;margin-left:-3px}.N .yn.tiny .op{width:calc(var(--u)*34);height:calc(var(--u)*68);max-width:none;max-height:none}.s5 .yn.tiny .op,.s4 .yn.tiny .op{width:110px;height:220px}
.rate{max-width:520px}.r{min-height:104px;font-family:'Archivo Black';color:${K};font-size:20px}.r .mk{width:calc(44px + var(--j)*11px);height:calc(44px + var(--j)*11px);border-radius:50%;border:3px solid ${K};background:#fff}.s5 .r .mk,.s4 .r .mk,.s7 .r .mk{width:calc(34px + var(--j)*7px);height:calc(34px + var(--j)*7px)}.N .r .mk{width:calc(36px + var(--j)*6px);height:calc(36px + var(--j)*6px)}.r.on .mk,.r.lt .mk{background:var(--on)}.r.on,.r.lt{color:var(--oi)}.r.on{font-size:28px}.ends2{max-width:520px;font-weight:700;font-size:17px}
.foot{background:${K};color:#fff;--fc:${Y};display:flex;justify-content:center;padding:clamp(60px,calc(var(--u)*7),100px) 20px clamp(80px,calc(var(--u)*9),130px)}.nav{justify-content:center;gap:24px}.go{width:clamp(190px,calc(var(--u)*24),260px);height:clamp(190px,calc(var(--u)*24),260px);border-radius:50%;background:${Y};color:${K};font-size:clamp(29px,calc(var(--u)*3.600),40px)!important;letter-spacing:-.03em;padding:0 14px!important;line-height:1.05}.foot .alt{border:3px solid #fff;min-height:64px}.is-done .go{font-size:26px!important}
.done{grid-column:span 12;background:${Y};color:${K};display:grid}.W .done{grid-template-columns:1fr 1fr}.done>div{padding:28px calc(var(--u)*5)}.done>div:nth-child(6n+1){background:${Y}}.done>div:nth-child(6n+2){background:${C}}.done>div:nth-child(6n+3){background:${P}}.done>div:nth-child(6n+4){background:${B};color:#fff}.done>div:nth-child(6n+5){background:${C}}.done>div:nth-child(6n){background:${R}}dt{font-weight:700}dd{font-family:'Archivo Black';font-size:clamp(23px,calc(var(--u)*2.700),32px);line-height:1.12;letter-spacing:-.02em;margin-top:5px}
${BL.map(([g,k,,,o,i],j)=>`.c${j}{--g:${g};--k:${k};--on:${o};--oi:${i}}`).join('')}.c2 .fo{border-color:${Y}}`,
head:g=>g.full?`<div class="tt">${g.h2}${g.sub}</div><div class="wl" aria-hidden="true">${g.W<680?svg(g.later||g.done?'0 0 500 100':'0 0 400 200',wall(g.done?5:4,g.done?1:2)):svg(g.done||g.page?'0 0 300 200':'0 0 300 300',wall(3,g.done||g.page?2:3,3))}</div>`:`<div class="strip" aria-hidden="true">${svg(`0 0 ${g.W<680?500:1000} 100`,wall(g.W<680?5:10,1))}</div>${g.h2}${g.sub}`,
spot(c){const k=c.i;const col=[R,B,Y,P,B,K][k%6],s=['<circle cx="20" cy="20" r="18"/>','<path d="M2 2H38V38H2Z"/>','<path d="M2 38V2A36 36 0 0 1 38 38Z"/>','<path d="M20 3L38 37H2Z"/>','<path d="M2 29A18 18 0 0 1 38 29Z"/>','<path d="M20 2L38 20L20 38L2 20Z"/>'][k%6];return spot(`<g fill="none" stroke="${K}" stroke-width="3">${s}</g>`,`<g fill="${col}" stroke="${K}" stroke-width="3">${s}</g>`)},
under(c,full){if(!full)return'';const k=c.i;const[g,,a,b]=BL[k%6],t=(k*5+3)%8,wide=c.W>=680;const g2=[C,Y,R,Y,B,P][k%6],one=[g2,...[[R,K],[B,R],[Y,K],[B,C],[C,R],[B,K]][k%6]];
 const n=c.w==12&&wide?0:wide?4:4;return`<div class="a pic" aria-hidden="true">${n?svg(`0 0 ${n*100} 100`,N(n,i=>tile(t+i*3,[one,[g,a,b],[b,g,a],[a,b,g]][(i+k)%4],i*100,0)),'','preserveAspectRatio="xMidYMid slice"'):svg('0 0 100 100',tile(t,one),'','preserveAspectRatio="xMidYMid slice"')}</div>`},
after(f){let r=0;f.querySelectorAll('.q.s12').forEach(e=>e.classList.toggle('odd',!!(r++%2)))}});

}
