/* Built from designs/kit.js and designs/tiles.js. Change those, not this. */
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

/* Tiles: a pattern in blue and white. Each answer glazes its own part of the wall. */
const WH='#fbfaf5',GR='#dfe3dc',BL='#1f4a8c',LB='#a9c9e6',SF='#e8a531',IK='#13294d';
// four-way tiles, 80 by 80; l is drawn as thin lines (not answered yet), else filled with colour
const MOT=[
 c=>`<path d="M0 0H28A28 28 0 0 1 0 28ZM80 0V28A28 28 0 0 1 52 0ZM80 80H52A28 28 0 0 1 80 52ZM0 80V52A28 28 0 0 1 28 80Z" ${c(0)}/><path d="M40 12Q46 34 68 40Q46 46 40 68Q34 46 12 40Q34 34 40 12Z" ${c(1)}/><circle cx="40" cy="40" r="7" ${c(2)}/>`,
 c=>`<path d="M0 0Q40 4 40 40Q4 40 0 0ZM80 0Q76 40 40 40Q40 4 80 0ZM80 80Q40 76 40 40Q76 40 80 80ZM0 80Q4 40 40 40Q40 76 0 80Z" ${c(0)}/><path d="M40 0L50 14L40 28L30 14ZM40 52L50 66L40 80L30 66ZM0 40L14 30L28 40L14 50ZM52 40L66 30L80 40L66 50Z" ${c(1)}/>`,
 c=>`<path d="M40 0L80 40L40 80L0 40Z" ${c(0)}/><path d="M40 18L62 40L40 62L18 40Z" ${c(1)}/><path d="M40 29L51 40L40 51L29 40Z" ${c(2)}/><path d="M0 0H16L0 16ZM80 0V16L64 0ZM80 80H64L80 64ZM0 80V64L16 80Z" ${c(2)}/>`,
 c=>`<path d="M40 0A40 40 0 0 1 0 40V26A26 26 0 0 0 26 0ZM40 80A40 40 0 0 1 80 40V54A26 26 0 0 0 54 80Z" ${c(0)}/><path d="M40 0A40 40 0 0 0 80 40V26A26 26 0 0 1 54 0ZM40 80A40 40 0 0 0 0 40V54A26 26 0 0 1 26 80Z" ${c(1)}/><circle cx="40" cy="40" r="9" ${c(2)}/>`,
 c=>`<path d="M40 4L49 31L76 40L49 49L40 76L31 49L4 40L31 31Z" ${c(0)}/><path d="M0 0H20L12 12L0 20ZM80 0V20L68 12L60 0ZM80 80H60L68 68L80 60ZM0 80V60L12 68L20 80Z" ${c(1)}/><circle cx="40" cy="40" r="8" ${c(2)}/>`];
const LINE=()=>`fill="none" stroke="#93add0" stroke-width="1.6"`,PAL=[[BL,LB,SF],[LB,BL,BL],[BL,SF,LB],[LB,BL,SF],[BL,LB,BL]];
const mot=(m,line)=>MOT[m%5](line?LINE:i=>`fill="${PAL[m%5][i]}"`);
let uid=0,D_M=80;
// a wall of one tile, any size: s is the side of a tile in px
const wallOf=(m,s,line,k)=>{const id='tl'+(++uid);return`<svg class="${k}" width="100%" height="100%" aria-hidden="true"><defs><pattern id="${id}" width="${s}" height="${s}" patternUnits="userSpaceOnUse"><g transform="scale(${s/80})"><rect width="80" height="80" fill="${WH}"/>${mot(m,line)}<path d="M0 0H80M0 0V80" stroke="${line?'#c3cdd6':'#e6e9e2'}" stroke-width="2.4"/></g></pattern></defs><rect width="100%" height="100%" fill="url(#${id})"/></svg>`};
const one=(m,line)=>svg('0 0 80 80',`<rect width="80" height="80" fill="${WH}"/>${mot(m,line)}`);
const CORN=(c,r)=>['0 0','100% 0','100% 100%','0 100%'].map(p=>`radial-gradient(circle at ${p},${c} ${r}px,${c}00 ${r+1}px)`).join(',');
design({id:'tiles',name:'Tiles',fontcss:'family=Jost:wght@400;500;600;700',fonts:["600 {} Jost","500 {} Jost"],cycle:5,
sample:{t:'Volunteer sign-up',qs:[q('short','What’s your name?'),c('any','What would you like to help with?','Setting up','Food','Welcome desk','Cleaning up'),c('one','When are you free?','Morning','Afternoon','All day'),q('yn','Have you volunteered with us before?',{f:{on:0,t:'What did you do last time?'}}),q('scale','How comfortable are you talking to new people?',{lo:'I’d rather not',hi:'I love it'}),q('long','Is there anything we should know?')]},
css:`#form{--ink:${IK};--fc:#b3541e;background:${WH};font-family:Jost,Futura,system-ui,sans-serif;font-size:18px;font-weight:500}
.head h2{font-weight:600;letter-spacing:-.025em;line-height:1}.lb{font-weight:600;line-height:1.25}
.w{background:#fff;border:2px solid ${BL};min-height:58px;padding:12px 16px;font-size:20px;font-weight:500}
.op{display:flex;align-items:center;gap:12px;background:#fff;border:2px solid ${BL};min-height:58px;padding:10px 24px 10px 16px;font-weight:600;font-size:19px}
.op .mk svg{width:22px;height:22px;fill:none;stroke:${BL};stroke-width:2.200;--mr:0}.op .mk path,.op .mk .dot{opacity:0}.op .mk path{stroke-width:3.200}.on .mk svg{stroke:#fff}.on .mk path{opacity:1}.on .mk .dot{opacity:1;fill:#fff;stroke:none}
.op.on{background-color:${BL};color:#fff;background-image:${CORN(SF,13)}}
.r{font-weight:700;font-size:21px}.r .mk{width:100%;height:100%}.r .mk svg{width:100%;height:100%}
.nu button{background:${BL};color:#fff;width:58px;height:58px}.nu{max-width:270px}.nu .w{text-align:center}.date{max-width:270px}
.go{background:${BL};color:#fff;min-height:68px!important;padding:0 46px!important;font-size:22px!important;background-image:${CORN(SF,15)}}.nav .alt{border:2px solid ${BL};min-height:68px;background:#fff;font-weight:600}
.fo{border-left:8px solid ${SF};padding-left:16px}.fo .lb{font-size:19px!important;margin-bottom:9px!important;letter-spacing:0!important}
.sub{font-size:19px;margin-top:12px}dt{font-size:17px}dd{font-size:23px;font-weight:600}.no2{font-weight:500!important;opacity:.8}
@media(prefers-reduced-motion:no-preference){.move .op,.move .r .fl{transition:background-color .25s,color .2s}.move .op.on{animation:set .4s cubic-bezier(.3,1.600,.5,1)}}@keyframes set{from{transform:scale(.9)}to{transform:none}}`,
simple:`.W#form{padding:0 120px}.edge{top:0;bottom:0;width:80px;overflow:hidden}.edge.l{left:0}.edge.rr{right:0}.edge svg{position:absolute;left:0;top:0;width:100%;height:100%}.edge .fl{clip-path:inset(0 0 calc(100% - var(--p)*100%) 0)}.N .edge{width:auto;left:0;right:0;height:52px;bottom:auto}.N .edge.rr{display:none}.N .edge .fl{clip-path:inset(0 calc(100% - var(--p)*100%) 0 0)}.N#form{padding-top:52px}
.nos{box-shadow:0 0 0 1.5px ${BL}}.head,.qs,.foot{max-width:720px;margin:0 auto}.N .head,.N .qs,.N .foot{padding-left:22px;padding-right:22px}.head{padding-top:60px;padding-bottom:36px}.N .head{padding-top:36px}
.head h2{font-size:clamp(42px,calc(var(--u)*7.500),70px)}.y3 .head h2{font-size:clamp(36px,calc(var(--u)*5.500),52px)}.y4 .head h2{font-size:clamp(28px,calc(var(--u)*4),38px);line-height:1.1}
.qs{display:grid;gap:40px}.lb{font-size:23px;margin-bottom:13px}.t4 .lb{font-size:20px;line-height:1.35;font-weight:500}.long{min-height:150px}.opts{gap:8px}.wordy{display:grid}
.rate{max-width:360px;gap:0}.r{height:72px;border:2px solid ${BL};background:#fff}.r+.r{border-left:0}.r .mk{opacity:0}.r.lt .mk,.r.on .mk{opacity:1}.r .tx{background:#fff;min-width:34px;text-align:center;line-height:34px;border-radius:17px}.r.on .tx{background:${BL};color:#fff}.ends2{max-width:360px}
.foot{padding-top:44px;padding-bottom:96px}.done>div{padding:15px 0;border-bottom:2px solid ${LB}}
@media(prefers-reduced-motion:no-preference){.move .edge .fl{transition:clip-path 1.100s steps(9)}.move .r .mk{transition:opacity .25s calc(var(--j)*50ms)}}`,
full:`#form{background:${WH}}.wl{left:0;right:0;top:0;bottom:0;overflow:hidden}.wl svg{position:absolute;left:0;top:0;width:100%;height:100%}
.head{padding:var(--m) var(--m) calc(var(--m)*1)}.plate{background:${WH};padding:clamp(22px,calc(var(--u)*3),40px) clamp(20px,calc(var(--u)*3.400),44px) clamp(26px,calc(var(--u)*3.400),46px);display:flex;flex-direction:column;justify-content:center;min-height:calc(var(--m)*3);position:relative;box-shadow:0 0 0 2px ${BL}}.W .plate{margin-right:calc(var(--m)*2)}.N .plate{min-height:calc(var(--m)*2)}
.head h2{font-size:clamp(46px,calc(var(--u)*9),112px)}.y3 .head h2{font-size:clamp(38px,calc(var(--u)*6),74px)}.y4 .head h2{font-size:clamp(29px,calc(var(--u)*4),46px);line-height:1.08}
.q{overflow:hidden;border-top:2px solid ${BL}}.q .wl .fl{clip-path:inset(0 0 100% 0)}.did .wl .fl{clip-path:inset(0 0 0 0)}
.qi{background:${WH};padding:clamp(34px,calc(var(--u)*4.200),56px) calc(var(--u)*5) clamp(38px,calc(var(--u)*4.600),62px);min-height:calc(var(--m)*2)}.W .qi{width:calc(var(--m)*9);border-right:2px solid ${BL}}.W .rt .qi{margin-left:auto;border-right:0;border-left:2px solid ${BL}}.N .q{padding-top:calc(var(--m)*1)}.N .qi{border-top:2px solid ${BL}}
.lb{font-size:clamp(28px,calc(var(--u)*3.800),46px);letter-spacing:-.02em;line-height:1.08;margin-bottom:22px}.t3 .lb{font-size:clamp(23px,calc(var(--u)*2.600),32px);line-height:1.2;letter-spacing:-.01em}.t4 .lb{font-size:21px;font-weight:500;line-height:1.36;letter-spacing:0}
.w{font-size:24px;min-height:74px;padding:18px 20px}.long{min-height:190px;font-size:21px}.fo .w{font-size:20px;min-height:60px;padding:14px 16px}
.opts{gap:0;padding:2px 0 0 2px}.op{margin:-2px 0 0 -2px}.wordy{display:grid}.tiny .op,.n1 .op{min-width:0}.tiny .op{flex-direction:column;justify-content:center;gap:8px;width:clamp(116px,calc(var(--u)*13.500),150px);height:clamp(116px,calc(var(--u)*13.500),150px);padding:8px;text-align:center;line-height:1.1;font-size:21px;background-image:${CORN(LB,24)}}.tiny .op.on{background-image:${CORN(SF,30)}}.N .tiny .op{width:calc(var(--u)*30);height:calc(var(--u)*30);max-width:140px;max-height:140px;font-size:18px}.mid .op{min-height:70px;font-size:20px}
.rate{gap:0;max-width:560px}.r{height:clamp(66px,calc(var(--u)*11),112px);border:2px solid ${BL};background:#fff;font-size:24px}.r+.r{border-left:0}.r .mk svg{position:absolute;left:0;top:0}.r .fl{opacity:0}.r.lt .fl,.r.on .fl{opacity:1}.r .tx{background:#fff;min-width:42px;text-align:center;line-height:42px;border-radius:21px}.r.on .tx{background:${BL};color:#fff}.ends2{max-width:560px;font-size:18px}
.nu{max-width:360px}.nu .w{font-size:62px;font-weight:600;min-height:110px;padding:4px;line-height:1;border-left:0;border-right:0}.nu button{width:84px;height:110px}.nu button svg{width:28px;height:28px}
.foot{border-top:2px solid ${BL};padding:calc(var(--m)*1);display:flex;justify-content:center}.foot .wl .fl{clip-path:inset(0 calc(100% - var(--p)*100%) 0 0)}.nav{position:relative;gap:0}.foot .go{min-height:calc(var(--m)*2)!important;min-width:calc(var(--m)*4);font-size:clamp(32px,calc(var(--u)*4.600),56px)!important;font-weight:600!important;background-image:${CORN(SF,34)};box-shadow:0 0 0 8px ${WH}}.foot .alt{box-shadow:0 0 0 8px ${WH};margin-left:8px;min-height:calc(var(--m)*1)}.N .foot .alt{margin:8px 0 0}.N .nav{justify-content:center}.is-done .go{font-size:clamp(24px,calc(var(--u)*3),36px)!important}
.done{border-top:2px solid ${BL}}.done>div{padding:18px calc(var(--u)*5);border-bottom:2px solid ${LB}}.done dd{font-size:clamp(25px,calc(var(--u)*2.900),36px);line-height:1.15}
@media(prefers-reduced-motion:no-preference){.move .wl .fl{transition:clip-path 1s steps(5)}.move .foot .wl .fl{transition:clip-path 1s steps(12)}.move .r .fl{transition:opacity .2s calc(var(--j)*60ms)}.move .head .wl .shine{animation:shine 9s ease-in-out infinite}}
.shine{position:absolute;top:-20%;bottom:-20%;width:26%;left:0;background:linear-gradient(90deg,#ffffff00,#ffffff73,#ffffff00);transform:translateX(-160%) skewX(-18deg)}@keyframes shine{0%,35%{transform:translateX(-160%) skewX(-18deg)}80%,100%{transform:translateX(520%) skewX(-18deg)}}`,
spot:c=>one(c.i+1,true).replace('class=""','class="f0"')+one(c.i+1,false).replace('class=""','class="f1"'),
rk:(j,full)=>full?one(4,true)+one(4,false).replace('class=""','class="fl"'):one(1,false),
back:g=>{D_M=g.W>=680?g.W/12:g.W/5;return g.full?'':`<div class="a edge l">${wallOf(0,g.W<680?52:80,true,'')}${wallOf(0,g.W<680?52:80,false,'fl')}</div><div class="a edge rr">${wallOf(0,80,true,'')}${wallOf(0,80,false,'fl')}</div>`},
head:g=>g.full?`<div class="a wl" aria-hidden="true">${wallOf(0,D_M,false,'')}<i class="shine"></i></div><div class="plate">${g.h2}${g.sub}</div>`:g.h2+g.sub,
under:(c,full)=>full?`<div class="a wl" aria-hidden="true">${wallOf(c.i+1,D_M,true,'')}${wallOf(c.i+1,D_M,false,'fl')}</div>`:'',
foot:(g,nav)=>g.full?`<div class="a wl" aria-hidden="true">${wallOf(2,D_M,true,'')}${wallOf(2,D_M,false,'fl')}</div>`+nav:nav,
// a question takes up a whole number of tiles, so none is cut in two
snap(f){const m=D_M,L=[...f.querySelectorAll('.q .qi')],old=L.map(q=>q.style.minHeight);L.forEach(q=>q.style.minHeight='');const H=L.map(q=>q.offsetHeight);L.forEach((q,i)=>q.style.minHeight=H[i]?Math.max(2,Math.ceil((H[i]-4)/m))*m+'px':old[i])},
after(f,g){f.style.setProperty('--m',D_M+'px');this.full=g.full;if(!g.full)return;f.querySelectorAll('.q').forEach((e,i)=>e.classList.toggle('rt',i%2==1));if(g.W>=680)this.snap(f)},
relay(f){if(this.full&&D_M*12>760)this.snap(f)},
upd(f){if(this.full&&D_M*12>760)this.snap(f)}});

}
