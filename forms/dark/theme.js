/* Built from designs/kit.js and designs/dark.js. Change those, not this. */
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

/* Clean and dark: a dark page and one light. The light runs along with you: whatever is answered is lit. */
const G0='#10131c',G1='#1a1f2d',G2='#2b3246',MU='#a9b2c9',OR='#ff7a3d';
design({id:'dark',name:'Clean and dark',fontcss:'family=Sora:wght@300;400;600;700',fonts:["400 {} Sora","600 {} Sora"],no:(n,c,full)=>full?String(n).padStart(2,'0'):'',
spot(c){const t=(c.i+1)/c.n,a=Math.min(.9999,t)*2*Math.PI,p=k=>`<path d="M20 4A16 16 0 ${t>.5?1:0} 1 ${(20+16*Math.sin(a)).toFixed(2)} ${(20-16*Math.cos(a)).toFixed(2)}" fill="none" stroke="${k}" stroke-width="5"/>`;return spot(`<circle cx="20" cy="20" r="16" fill="none" stroke="${G2}" stroke-width="5"/>`+p('#7c87a3'),p(OR)+`<circle cx="20" cy="20" r="6" fill="${OR}"/>`)},
sample:{t:'Product feedback',qs:[q('short','What’s your name?'),c('one','How long have you used it?','Under a month','A few months','A year or more'),q('scale','How happy are you with it?',{lo:'Not at all',hi:'Very',f:{on:0,t:'What went wrong?'}}),c('any','Which parts do you use most?','Search','Reports','Messages','Calendar'),q('yn','Would you recommend it to a friend?'),q('long','If you could change one thing, what would it be?')]},
css:`#form{--ink:#f3f5fb;--fc:#fff;background:${G0};font-family:Sora,system-ui,sans-serif;font-weight:400;color-scheme:dark}
.head h2{font-weight:600;letter-spacing:-.045em;line-height:1.02}.lb{font-weight:600;line-height:1.32;letter-spacing:-.015em}
.w{background:${G1};border-bottom:2px solid #7c87a3;color:#fff;min-height:58px;padding:14px 18px;font-size:18px;caret-color:${OR}}.w:focus{border-color:${OR}}.long{border-bottom:2px solid #7c87a3}
.op{display:flex;align-items:center;gap:13px;background:${G1};min-height:58px;padding:11px 24px 11px 18px;font-weight:600;border-bottom:2px solid #7c87a3}
.op .mk svg{width:20px;height:20px;fill:none;stroke:${MU};stroke-width:2.200;--mr:2}.op .mk path,.op .mk .dot{opacity:0}.op .mk path{stroke-width:3.400}.on .mk svg{stroke:${G0}}.on .mk path{opacity:1}.on .mk .dot{opacity:1;fill:${G0};stroke:none}
.op{background-image:linear-gradient(${OR},${OR});background-repeat:no-repeat;background-size:0 100%}.op.on{background-size:100% 100%;color:${G0};border-color:${OR}}
.no{font-weight:600;color:#7c87a3;font-feature-settings:"tnum"}.did .no{color:${OR}}
.rate{align-items:end;gap:5px}.r{align-items:flex-end;padding-bottom:9px;font-weight:700;font-size:17px;color:#fff}.r .mk{left:0;right:0;top:auto;bottom:0;transform:none;height:calc(30px + var(--j)*var(--st));background:${G2};border-bottom:2px solid #7c87a3}.r.lt .mk,.r.on .mk{background:${OR};border-color:${OR}}.r.lt,.r.on{color:${G0}}.r.on .tx{font-weight:700;text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:4px}.ends2{color:${MU}}
.nu button{background:${G2};width:58px;height:58px}.nu{max-width:270px;gap:3px}.nu .w{text-align:center}.date{max-width:270px}
.go{background:${OR};color:${G0};min-height:66px!important;padding:0 44px!important;font-weight:700!important}.nav .alt{min-height:66px;border-bottom:2px solid #7c87a3;background:${G1}}
.fo{border-left:3px solid ${OR};padding-left:18px}.fo .lb{font-size:17px!important;margin-bottom:10px!important;letter-spacing:-.01em!important;font-weight:600!important;line-height:1.35!important}
.sub{color:${MU};margin-top:16px}dt{color:${MU};font-size:15px}dd{font-weight:600;font-size:20px;margin-top:3px}.no2{font-weight:400!important;color:${MU}}
@media(prefers-reduced-motion:no-preference){.move .op{transition:background-size .38s cubic-bezier(.3,0,.1,1),color .2s .08s}.move .r .mk{transition:background-color .2s calc(var(--j)*55ms)}.move .no{transition:color .6s}.move .w{transition:border-color .3s}}`,
simple:`.head,.qs,.foot{max-width:760px;margin:0 auto;padding-left:clamp(20px,calc(var(--u)*4),34px);padding-right:clamp(20px,calc(var(--u)*4),34px)}
.head{padding-top:clamp(54px,calc(var(--u)*8),92px);padding-bottom:36px}.head h2{font-size:clamp(38px,calc(var(--u)*7),64px)}.y3 .head h2{font-size:clamp(32px,calc(var(--u)*5),46px)}.y4 .head h2{font-size:clamp(26px,calc(var(--u)*3.700),34px);line-height:1.14}
.bar{height:6px;background:${G2};margin-top:32px;position:relative}.bar i{position:absolute;left:0;top:0;bottom:0;width:calc(var(--p)*100%);background:${OR}}
.q{padding-top:26px;padding-bottom:26px}.nos{top:22px}.N .nos{top:0}.no{display:none}
.lb{font-size:20px;margin-bottom:15px}.t4 .lb{font-size:17px;font-weight:400;line-height:1.5}.long{min-height:150px}.opts{gap:5px}.wordy{display:grid}.sc{max-width:430px;--st:8px}.r{min-height:74px}
.foot{padding-top:24px;padding-bottom:100px}.W .foot .nav{padding-left:64px}.is-done .foot .nav{padding-left:0!important}.done>div{padding:16px 0;border-bottom:1px solid ${G2}}
@media(prefers-reduced-motion:no-preference){.move .bar i{transition:width .7s cubic-bezier(.3,0,.1,1)}}`,
full:`.head h2,.sub{position:relative;z-index:1}.head{padding:clamp(70px,calc(var(--u)*10),150px) calc(var(--u)*5) clamp(40px,calc(var(--u)*6),84px)}.head h2{font-size:clamp(50px,calc(var(--u)*11),144px);letter-spacing:-.06em}.y3 .head h2{font-size:clamp(38px,calc(var(--u)*6.500),84px)}.y4 .head h2{font-size:clamp(29px,calc(var(--u)*4),50px);line-height:1.1;letter-spacing:-.045em}.later .head,.is-done .head{padding-top:clamp(44px,calc(var(--u)*6),90px)}.later .head h2,.is-done .head h2{font-size:clamp(38px,calc(var(--u)*6),76px)}
.sub{font-size:19px}.beam{left:0;top:0;height:10px;width:calc(var(--p)*100%);background:${OR}}.beam::after{content:'';position:absolute;right:-430px;top:-250px;width:860px;height:510px;background:${glow('#ff7a3d',.34)}}.rail{left:0;right:0;top:0;height:10px;background:${G2}}
.qs{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));border-top:1px solid ${G2}}
.q{grid-column:span var(--w);border-bottom:1px solid ${G2};padding:clamp(34px,calc(var(--u)*4.500),66px) calc(var(--u)*5) clamp(40px,calc(var(--u)*5),72px)}.W .s6,.W .s4{border-right:1px solid ${G2}}
.W .s12 .qi{padding-left:calc(var(--u)*25)}.no{font-weight:300;font-size:clamp(64px,calc(var(--u)*13),176px);line-height:.8;letter-spacing:-.075em;color:#46506b;display:block;margin-bottom:clamp(20px,calc(var(--u)*2.600),34px)}.W .s12 .no{position:absolute;left:0;top:4px;margin:0}.W .s6 .no,.W .s4 .no{font-size:calc(var(--u)*7.500)}
.lb{font-size:clamp(25px,calc(var(--u)*3.200),40px);letter-spacing:-.035em;line-height:1.16;margin-bottom:26px}.t3 .lb{font-size:clamp(20px,calc(var(--u)*2.200),27px);line-height:1.3;letter-spacing:-.02em}.t4 .lb{font-size:18px;font-weight:400;line-height:1.5;letter-spacing:-.005em}
.w{font-size:23px;min-height:78px;padding:20px 24px}.long{min-height:190px;font-size:19px}.fo .w{font-size:18px;min-height:60px;padding:16px 18px}
.nu{max-width:420px}.nu .w{font-size:84px;font-weight:300;letter-spacing:-.06em;line-height:1;min-height:128px;padding:8px}.nu button{width:78px;height:128px}.nu button svg{width:28px;height:28px}
.opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:3px}.W .n3,.W .n5,.W .n6,.W .n9,.W .n12{grid-template-columns:repeat(3,minmax(0,1fr))}.W .n7,.W .n8,.W .n4,.W .n10,.W .n11{grid-template-columns:repeat(4,minmax(0,1fr))}.n1,.wordy{grid-template-columns:minmax(0,1fr)!important}.W .mid.n4,.W .mid.n5,.W .mid.n7,.W .mid.n8,.W .mid.n10,.W .mid.n11{grid-template-columns:repeat(3,minmax(0,1fr))}.W .s6 .opts.opts,.W .s4 .opts.opts{grid-template-columns:repeat(2,minmax(0,1fr))}.N .mid{grid-template-columns:minmax(0,1fr)}
.op{min-height:104px;align-items:flex-end;padding:16px 18px;font-size:19px;letter-spacing:-.02em}.op .mk{position:absolute;right:15px;top:15px}.op .mk svg{width:24px;height:24px}.wordy .op{min-height:74px;align-items:center;padding-right:58px}.wordy .op .mk{top:50%;margin-top:-12px}.n9 .op,.n10 .op,.n11 .op,.n12 .op{min-height:84px}.yn .op{font-size:30px;min-height:128px}
.sc{--st:24px}.r{min-height:154px;font-size:26px;padding-bottom:14px}.ends2{font-size:17px}.rate{gap:3px}
.foot{padding:0}.go{width:100%;min-height:clamp(170px,calc(var(--u)*22),270px)!important;font-size:clamp(46px,calc(var(--u)*10),130px)!important;letter-spacing:-.06em;justify-content:flex-start!important;padding:0 calc(var(--u)*5)!important;line-height:1}.nav{gap:0}.foot .alt{width:100%;justify-content:flex-start;padding:0 calc(var(--u)*5);min-height:78px}.is-done .go{font-size:clamp(32px,calc(var(--u)*6),76px)!important}
.done{grid-column:span 12}.done>div{padding:24px calc(var(--u)*5);border-bottom:1px solid ${G2}}.W .done>div{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.400fr);gap:30px}.done dd{font-size:clamp(23px,calc(var(--u)*2.700),32px);letter-spacing:-.03em;line-height:1.2;color:${OR}}.done .no2{color:${MU}!important}
@media(prefers-reduced-motion:no-preference){.move .beam{transition:width 1s cubic-bezier(.3,0,.1,1)}.move .beam::after{animation:pulse 5s ease-in-out infinite alternate}}@keyframes pulse{from{opacity:.55}to{opacity:1}}`,
head:g=>g.full?`<div class="a rail"></div><div class="a beam"></div>${g.h2}${g.sub}`:`${g.h2}${g.sub}<div class="bar" aria-hidden="true"><i></i></div>`});

}
