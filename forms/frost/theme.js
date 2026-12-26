/* Built from designs/kit.js and designs/frost.js. Change those, not this. */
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

/* Frosted glass: bright discs drift behind panes of glass. Behind a pane the same discs are soft; outside it they are sharp.
   Both are drawn, so it needs no blur filter and stays quick on a phone. */
const BGF='#e8ecfb',NV='#1b2152',CB='#2f49e0',OC=[['#ff8a5c','#ff4d6d'],['#5b7bff','#2f3fd6'],['#2fd6bd','#0aa2a8'],['#ffd25e','#ff9f2e'],['#c08bff','#7a45e6'],['#ff9ad0','#f0549b']];
// orbs: [x % of the width, y in % of the height, size px, colour]
const orbs=(L,k)=>L.map(([x,y,s,c],i)=>`<i class="o ${k}" data-c="${mix(OC[c%6][0],OC[c%6][1],.45)}" style="left:${x}%;top:${y}%;width:${s}px;height:${s}px;margin:${-s/2}px 0 0 ${-s/2}px;--d:${i*3.1+x*.07}s;background:${k=='sh'?`linear-gradient(150deg,${OC[c%6][0]},${OC[c%6][1]})`:'none'}">${k=='sh'?'':`<b style="background:${glow(mix(OC[c%6][0],OC[c%6][1],.45),1)}"></b>`}</i>`).join('');
const pane=L=>`<div class="fr" aria-hidden="true"><div class="in">${orbs(L,'so')}</div></div>`;
design({id:'frost',name:'Frosted glass',fontcss:'family=Urbanist:wght@500;600;700',fonts:["700 {} Urbanist","600 {} Urbanist"],cycle:6,
sample:{t:'Team check-in',qs:[q('short','What’s your name?'),q('scale','How is your week going?',{lo:'Rough',hi:'Great',f:{on:0,t:'What would help?'}}),c('one','How is your workload?','Too light','About right','Too heavy'),c('any','What did you spend the most time on?','Meetings','Focused work','Email','Helping others'),q('yn','Is anything holding you up?'),q('long','What went well this week?')]},
css:`#form{--ink:${NV};--fc:${CB};background:${BGF};font-family:Urbanist,system-ui,sans-serif;font-weight:500;font-size:18px;z-index:0}
.head h2{font-weight:700;letter-spacing:-.035em;line-height:1}.lb{font-weight:700;line-height:1.26;letter-spacing:-.01em}
.o{position:absolute;display:block;border-radius:50%}.o b{position:absolute;display:block;left:-26%;top:-26%;width:152%;height:152%}
.pane{position:relative;border-radius:var(--ra);overflow:hidden;box-shadow:0 18px 44px -18px #1b215266;background:#f3f5fe}.pane::after{content:'';position:absolute;left:0;right:0;top:0;bottom:0;border-radius:var(--ra);border:1.500px solid #ffffff;opacity:.9;pointer-events:none}
.fr{position:absolute;left:0;top:0;right:0;bottom:0;overflow:hidden;border-radius:var(--ra)}.fr::after{content:'';position:absolute;left:0;top:0;right:0;bottom:0;background:linear-gradient(140deg,#ffffffa8,#ffffff66 45%,#ffffff94)}
.w{background:#ffffffc7;border:1.500px solid #6f78ad;border-radius:16px;min-height:56px;font-weight:600;font-size:19px}
.op{display:flex;align-items:center;gap:11px;background:#ffffffb8;border:1.500px solid #6f78ad;border-radius:18px;min-height:54px;padding:10px 21px 10px 14px;font-weight:700}.op .mk svg{width:23px;height:23px;fill:#ffffffb0;stroke:#6f78ad;stroke-width:1.800;--mr:7}.op .mk path,.op .mk .dot{opacity:0}.op .mk path{fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}.on .mk svg{stroke:#fff;fill:#ffffff24}.on .mk path{opacity:1}.on .mk .dot{opacity:1;fill:#fff;stroke:none}
.op.on{background:linear-gradient(150deg,#4a63f5,#2434b8);border-color:#2434b8;color:#fff}
.r{font-weight:700;font-size:19px;min-height:66px}.r .mk{width:58px;height:58px;border-radius:50%;background:linear-gradient(150deg,#ffffffe0,#ffffff85);border:1.500px solid #6f78ad}.r.lt .mk{background:linear-gradient(150deg,#b9c4ff,#93a3ff)}.r.on .mk{background:linear-gradient(150deg,#4a63f5,#2434b8);border-color:#2434b8}.r.on{color:#fff}.sc{max-width:400px}
.nu button{background:#ffffffb8;border:1.500px solid #6f78ad;border-radius:18px;width:56px;height:56px}.nu{max-width:260px;gap:8px}.nu .w{text-align:center}.date{max-width:260px}
.go{background:linear-gradient(150deg,#4a63f5,#2434b8);color:#fff;border-radius:22px;min-height:64px!important;padding:0 42px!important;font-size:20px!important}.nav .alt{background:#ffffffc4;border:1.500px solid #6f78ad;border-radius:22px;min-height:64px}
.fo{border-left:4px solid ${CB};border-radius:3px;padding-left:18px}.fo .lb{font-size:18px!important;margin-bottom:9px!important;letter-spacing:0!important;line-height:1.3!important}.sub{font-size:19px;font-weight:600;margin-top:12px}dt{font-size:16px}dd{font-size:21px;font-weight:700}.no2{font-weight:500!important;opacity:.85}
@media(prefers-reduced-motion:no-preference){.move .o{animation:wander 21s ease-in-out infinite alternate;animation-delay:calc(var(--t,0s) - var(--d))}.move .op,.move .r .mk{transition:transform .35s cubic-bezier(.3,1.600,.5,1)}.move .op.on{transform:translateY(-2px)}}
@keyframes wander{0%{transform:translate(-34px,-20px)}50%{transform:translate(26px,30px)}100%{transform:translate(38px,-34px)}}`,
simple:`.bk,.fr .in{position:absolute;left:0;top:0;right:0;bottom:0}.bk{z-index:-1;overflow:hidden}
.pane{--ra:34px;max-width:760px;margin:clamp(28px,calc(var(--u)*5),62px) auto;padding:clamp(34px,calc(var(--u)*5),60px) clamp(20px,calc(var(--u)*5.500),62px) clamp(38px,calc(var(--u)*5),64px)}.W .fr .in{left:calc((var(--u)*100 - 760px)/-2);right:calc((var(--u)*100 - 760px)/-2)}.N .pane{margin-left:14px;margin-right:14px;--ra:26px}.N .fr .in{left:-14px;right:-14px}
.head{padding-bottom:40px}.head h2{font-size:clamp(42px,calc(var(--u)*7.500),68px)}.y3 .head h2{font-size:clamp(35px,calc(var(--u)*5.400),50px)}.y4 .head h2{font-size:clamp(28px,calc(var(--u)*4),36px);line-height:1.14}
.qs{display:grid;gap:36px}.lb{font-size:21px;margin-bottom:12px}.t4 .lb{font-size:19px;line-height:1.4;font-weight:600}.long{min-height:150px}.opts{gap:10px}.wordy{display:grid}.foot{padding-top:44px}.done>div{padding:14px 0;border-bottom:1.500px solid #6f78ad66}`,
full:`.o.sh{z-index:-1}.head{padding:clamp(54px,calc(var(--u)*8),110px) calc(var(--u)*5) clamp(30px,calc(var(--u)*4),50px)}.tp{--ra:44px;padding:clamp(40px,calc(var(--u)*7),92px) clamp(26px,calc(var(--u)*6),80px)}.N .tp{--ra:30px}
.head h2{font-size:clamp(48px,calc(var(--u)*10.500),130px);letter-spacing:-.05em;line-height:.94}.y3 .head h2{font-size:clamp(38px,calc(var(--u)*6.500),80px)}.y4 .head h2{font-size:clamp(30px,calc(var(--u)*4.200),50px);line-height:1.06;letter-spacing:-.03em}.later .tp,.is-done .tp{padding-top:34px;padding-bottom:38px}.later .head h2,.is-done .head h2{font-size:clamp(38px,calc(var(--u)*6),70px)}
.qs{display:grid;grid-template-columns:repeat(12,minmax(0,1fr))}.q{grid-column:span var(--w);padding:clamp(20px,calc(var(--u)*2.600),34px) calc(var(--u)*5);display:flex;flex-direction:column}.W .s6{padding-left:calc(var(--u)*2.500);padding-right:calc(var(--u)*2.500)}
.sky{position:absolute;left:0;right:0;top:0;bottom:0;z-index:-1}.qi{--ra:34px;border-radius:34px;overflow:hidden;flex:1 1 auto;box-shadow:0 18px 44px -18px #1b215266;background:#f3f5fe;padding:clamp(32px,calc(var(--u)*4),52px) clamp(22px,calc(var(--u)*4.600),60px) clamp(36px,calc(var(--u)*4.400),58px)}.N .qi{--ra:26px;border-radius:26px}.qi::after{content:'';position:absolute;left:0;right:0;top:0;bottom:0;border-radius:var(--ra);border:1.500px solid #fff;pointer-events:none}
.hd,.an{position:relative}.lb{font-size:clamp(27px,calc(var(--u)*3.500),43px);letter-spacing:-.03em;line-height:1.1;margin-bottom:22px}.t3 .lb{font-size:clamp(22px,calc(var(--u)*2.500),30px);line-height:1.2;letter-spacing:-.015em}.t4 .lb{font-size:20px;line-height:1.4;font-weight:600;letter-spacing:0}
.w{font-size:23px;min-height:74px;border-radius:24px;padding:18px 24px}.long{min-height:190px;font-size:20px}.fo .w{font-size:19px;min-height:58px;border-radius:18px;padding:14px 18px}
.nu{max-width:380px;gap:12px}.nu .w{font-size:66px;letter-spacing:-.04em;min-height:112px;padding:4px;line-height:1;font-weight:700}.nu button{width:76px;height:112px;border-radius:24px}.nu button svg{width:28px;height:28px}
.opts{gap:13px}.op{font-size:20px;min-height:66px;border-radius:24px;padding:13px 27px 13px 18px}.wordy{display:grid}.tiny .op{flex-direction:column;align-items:flex-start;justify-content:space-between;width:clamp(128px,calc(var(--u)*15),172px);height:clamp(108px,calc(var(--u)*12.500),140px);padding:17px 18px 15px;font-size:21px}.N .tiny .op{width:calc(50% - 7px)}.yn .op{font-size:30px!important}
.sc{max-width:560px}.r{min-height:104px;font-size:25px}.r .mk{width:clamp(54px,calc(var(--u)*9),94px);height:clamp(54px,calc(var(--u)*9),94px)}.s6 .r .mk{width:clamp(48px,calc(var(--u)*6),64px);height:clamp(48px,calc(var(--u)*6),64px)}.ends2{font-size:18px}
.foot{padding:clamp(60px,calc(var(--u)*7),100px) 20px clamp(100px,calc(var(--u)*11),160px)}.nav{justify-content:center}.go{font-size:clamp(30px,calc(var(--u)*4.200),50px)!important;letter-spacing:-.03em;min-height:clamp(110px,calc(var(--u)*13),156px)!important;padding:0 clamp(60px,calc(var(--u)*9),120px)!important;border-radius:80px}.is-done .go{font-size:26px!important;min-height:90px!important}
.done{grid-column:span 12;padding:20px calc(var(--u)*5);display:grid;gap:14px}.W .done{grid-template-columns:1fr 1fr}.done>div{background:#ffffffd0;border-radius:26px;border:1.500px solid #fff;padding:20px 26px}dd{font-size:clamp(23px,calc(var(--u)*2.600),32px);letter-spacing:-.02em;line-height:1.2}`,
spot:c=>{const[a,b]=OC[c.i%6],r=[17,14,18,13,16,15][c.i%6],id='fz'+c.i;return spot(`<circle cx="20" cy="20" r="${r}" fill="#ffffff90" stroke="#6f78ad" stroke-width="1.6"/>`,`<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><circle cx="20" cy="20" r="${r}" fill="url(#${id})"/><path d="M${20-r*.62} ${20-r*.2}A${r*.68} ${r*.68} 0 0 1 ${20+r*.05} ${20-r*.68}" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>`)},
L:g=>{const n=Math.max(3,Math.ceil(g.count*.8)+1),W=g.W,z=W<680;return Array.from({length:n},(_,i)=>[i%2?(z?6:Math.max(5,50-49000/W)):(z?96:Math.min(95,50+49000/W)),(i+.35)*100/n,(z?[190,150,220,170]:[300,220,350,250])[i%4],i])},
back(g){if(g.full)return'';this.l=this.L(g);return`<div class="bk" aria-hidden="true">${orbs(this.l,'sh')}</div>`},
open:'<div class="pane">',shut:'</div>',pane(){return pane(this.l)},
head(g){if(!g.full)return g.h2+g.sub;const z=g.W<680,L=z?[[92,12,230,0],[6,88,190,2]]:[[84,18,390,0],[13,86,330,1],[62,96,190,3]];return`<div class="sky" aria-hidden="true">${orbs(L,'sh')}</div><div class="pane tp">${pane(L)}${g.h2}${g.sub}</div>`},
under(c,full){if(!full)return'';const z=c.W<680,k=c.i,s=(z?[180,220,160]:[260,330,230])[k%3],L=c.w<12?[[k%2?90:10,[14,88,20][k%3],s*.75,k+2]]:[[k%2?(z?4:8):(z?97:93),[20,82,34,72][k%4],s,k+2],[k%2?(z?96:88):(z?5:14),[92,10,96,4][k%4],s*.55,k+4]];c.L=L;return`<div class="sky" aria-hidden="true">${orbs(L,'sh')}</div>`},
inner:c=>pane(c.L),
foot:(g,nav)=>g.full?`<div class="sky" aria-hidden="true">${orbs(g.W<680?[[14,30,190,4],[90,78,230,1]]:[[24,40,300,4],[78,72,380,0]],'sh')}</div>`+nav:nav,
// every disc a pane covers gets its soft copy in that pane, at the same place, also a disc that belongs to the next question
after(f,g){const at=e=>{let x=0,y=0;for(;e&&e!=f;e=e.offsetParent){x+=e.offsetLeft;y+=e.offsetTop}return[x,y]};
 this.set=()=>{const O=[...f.querySelectorAll('.o.sh')].map(e=>{const[x,y]=at(e);return{x,y,s:e.offsetWidth,e}});if(!O[0]?.s)return;
  f.querySelectorAll('.pane,.qi').forEach(p=>{const n=p.querySelector(':scope>.fr>.in');if(!n)return;const[x,y]=at(p),w=p.offsetWidth,h=p.offsetHeight,m=60;
   const L=O.filter(o=>o.x<x+w+m&&o.x+o.s>x-m&&o.y<y+h+m&&o.y+o.s>y-m),k=L.map(o=>[o.x-x,o.y-y,o.s].map(Math.round)).join();if(p.fk==k)return;p.fk=k;n.style.cssText='position:absolute;left:0;top:0;right:0;bottom:0';
   n.innerHTML=L.map(o=>`<i class="o so" style="left:${Math.round(o.x-x)}px;top:${Math.round(o.y-y)}px;width:${o.s}px;height:${o.s}px;--d:${o.e.style.getPropertyValue('--d')}"><b style="background:${glow(o.e.dataset.c,1)}"></b></i>`).join('')})};this.set();
 if(!f.querySelector('.o')?.offsetWidth&&g.full)f.querySelectorAll('.in').forEach(e=>e.style.cssText='position:absolute;left:-49px;top:-26px;right:-49px;bottom:-26px')},
relay(){this.set()},upd(){this.set()}});

}
