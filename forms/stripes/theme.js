/* Built from designs/kit.js and designs/stripes.js. Change those, not this. */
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

/* Stripes: five warm bands start in the title and run down the page, crossing from side to side. An answer lets the colour run on. */
const CR='#fdf1dc',BR='#43200f',BA=['#f2b134','#ea7f27','#d2502a','#97301f','#2f7a74'],PA=['#f9dfa6','#f6cba2','#edbba8','#dcb3a6','#b9d3c9'];
// one way down: bands on the left (or right), and if go is set they cross to the other side at the bottom
function run(w,h,b,x0,x1,r){const n=5,W=n*b,d=[];if(x0==x1)return Array.from({length:n},(_,k)=>`M${x0+(k+.5)*b} -1V${h+1}`);
 const L=x1>x0,yT=h-(W+2*r);for(let k=0;k<n;k++){const j=L?k:n-1-k,a=x0+(k+.5)*b,z=x1+(k+.5)*b,r1=r+(n-j-.5)*b,r2=r+(j+.5)*b,s=L?1:-1;d.push(`M${a} -1V${yT}A${r1} ${r1} 0 0 ${L?0:1} ${a+s*r1} ${yT+r1}H${z-s*r2}A${r2} ${r2} 0 0 ${L?1:0} ${z} ${yT+r1+r2}V${h+1}`)}return d}
const bands=(d,b,c,k)=>`<g class="${k}" fill="none" stroke-width="${b+.6}">${d.map((p,i)=>`<path d="${p}" stroke="${c[i]}"/>`).join('')}</g>`;
const arches=(n,w,c,cx,cy,r0)=>N(n,i=>`<path d="M${cx-r0-i*w} ${cy}A${r0+i*w} ${r0+i*w} 0 0 1 ${cx+r0+i*w} ${cy}" fill="none" stroke="${c[i%5]}" stroke-width="${w+.3}"/>`);
const BAR=(d,s)=>`linear-gradient(${d},${BA.map((c,i)=>`${c} ${i*s}px,${c} ${(i+1)*s}px`).join(',')},#0000 ${5*s}px)`;
design({id:'stripes',name:'Stripes',fontcss:'family=Caprasimo&family=DM+Sans:opsz,wght@9..40,500;9..40,600;9..40,700',fonts:["400 {} Caprasimo","600 {} 'DM Sans'"],
sample:{t:'Potluck night',qs:[q('short','What’s your name?'),q('num','How many of you are coming?'),c('one','What will you bring?','Main dish','Side dish','Dessert','Drinks'),c('any','Is there anything you don’t eat?','Meat','Dairy','Gluten','Nuts'),q('scale','How spicy can we go?',{lo:'Not at all',hi:'Very hot',f:{on:1,t:'What’s the hottest thing you’ve eaten?'}}),q('yn','Can you stay to clean up?'),q('long','Want to share your recipe?')]},
css:`#form{--ink:${BR};--fc:${BR};background:${CR};font-family:'DM Sans',system-ui,sans-serif;font-weight:500;font-size:18px}
.head h2{font-family:Caprasimo,'Cooper Black',Georgia,serif;font-weight:400;letter-spacing:-.02em;line-height:.98}.lb{font-weight:700;line-height:1.26;letter-spacing:-.01em}
.w{background:#fffaf0;border:2.500px solid ${BR};border-radius:14px;min-height:56px;font-weight:600}
.op{display:flex;align-items:center;gap:12px;background:#fffaf0;border:2.500px solid ${BR};border-radius:28px;min-height:54px;padding:9px 22px 9px 14px;font-weight:700}.op .mk svg{width:22px;height:22px;fill:none;stroke:${BR};stroke-width:2.400;--mr:6}.op .mk path,.op .mk .dot{opacity:0}.op .mk path{stroke-width:3.200;stroke-linecap:round;stroke-linejoin:round}.on .mk svg{stroke:#fff}.on .mk path{opacity:1}.on .mk .dot{opacity:1;fill:#fff;stroke:none}
.op.on{background:#97301f;color:#fff;border-color:#97301f;box-shadow:0 5px 0 #d2502a,0 10px 0 #ea7f27,0 15px 0 #f2b134}
.opts{gap:12px 10px;padding-bottom:6px}.wordy{display:grid;gap:14px}
.r{align-items:flex-end;min-height:62px;font-weight:700}.r .mk{top:0;bottom:auto;transform:translate(-50%,0)}.r .mk svg{width:66px;height:36px}.r .mk .f1{position:absolute;left:0;top:0;opacity:0}.r.lt .f1,.r.on .f1{opacity:1}.r .tx{min-width:30px;line-height:30px;text-align:center;border-radius:15px}.r.on .tx{background:#97301f;color:#fff}.sc{max-width:410px}
.nu button{background:${BR};color:#fff;border-radius:28px;width:56px;height:56px}.nu{gap:9px;max-width:270px}.nu .w{text-align:center}.date{max-width:270px}
.go{font-family:Caprasimo,serif;font-weight:400!important;background:${BR};color:${CR};border-radius:34px;min-height:66px!important;padding:0 44px!important;font-size:24px!important}.nav .alt{border:2.500px solid ${BR};border-radius:34px;min-height:66px}
.fo{padding-left:32px}.fo::before{content:'';position:absolute;left:0;top:0;bottom:0;width:20px;background:${BAR('90deg',4)}}.fo{position:relative}.fo .lb{font-size:18px!important;font-family:'DM Sans',sans-serif!important;font-weight:700!important;letter-spacing:-.01em!important;margin-bottom:9px!important;line-height:1.3!important}
.sub{font-size:19px;font-weight:600;margin-top:14px}dt{font-size:16px;font-weight:600}dd{font-size:21px;font-weight:700}.no2{font-weight:500!important;opacity:.85}
@media(prefers-reduced-motion:no-preference){.move .op{transition:box-shadow .35s cubic-bezier(.3,1.400,.5,1),transform .3s,background-color .2s}.move .op.on{transform:translateY(-3px)}.move .r .f1{transition:opacity .25s calc(var(--j)*60ms)}}`,
simple:`.W#form{padding-left:0}.side{left:0;top:0;bottom:0;width:100%}.side i{position:absolute;display:block;top:0;bottom:0;width:18px}
.head{padding:clamp(48px,calc(var(--u)*6),74px) 24px 34px}.head,.qs,.foot{max-width:740px;margin-left:auto;margin-right:auto}.qs,.foot{padding-left:24px;padding-right:24px}.X .head,.X .qs,.X .foot,.W .head,.W .qs,.W .foot{margin-left:max(calc(50% - 330px),150px);max-width:700px}
.belt{left:0;top:0;bottom:0;width:90px;background:${BAR('90deg',18)}}.N .belt{width:100%;height:50px;bottom:auto;background:${BAR('180deg',10)}}.N .head{padding-top:84px}
.head h2{font-size:clamp(42px,calc(var(--u)*7.500),70px)}.y3 .head h2{font-size:clamp(35px,calc(var(--u)*5.500),52px)}.y4 .head h2{font-size:clamp(28px,calc(var(--u)*4),37px);line-height:1.1}
.qs{display:grid;gap:40px}.lb{font-size:21px;margin-bottom:13px}.t4 .lb{font-size:19px;line-height:1.4;font-weight:600}.long{min-height:150px}.foot{padding-top:44px;padding-bottom:90px}.done>div{padding:14px 0;border-bottom:2.500px solid ${BR}}`,
full:`.art{left:0;top:0;right:0;bottom:0}.art svg{position:absolute;left:0;top:0;width:100%;height:100%}.hot{clip-path:inset(0 0 100% 0)}.did .hot,.head .hot{clip-path:inset(0 0 0 0)}
.head{height:clamp(400px,calc(var(--u)*50),600px);padding:clamp(40px,calc(var(--u)*5),70px) calc(var(--u)*6);display:flex;flex-direction:column;justify-content:flex-end}.N .head{height:430px;padding:40px 24px 34px 84px}.W .head{padding-left:calc(var(--u)*22)}.later .head,.is-done .head{height:auto;justify-content:flex-start;padding-top:clamp(150px,calc(var(--u)*16),196px);padding-bottom:26px}.N.later .head,.N.is-done .head{padding-top:100px;padding-bottom:20px}
.head h2{font-size:clamp(50px,calc(var(--u)*10),124px)}.y3 .head h2{font-size:clamp(38px,calc(var(--u)*6),74px)}.y4 .head h2{font-size:clamp(29px,calc(var(--u)*4),48px);line-height:1.08}.later .head h2,.is-done .head h2{font-size:clamp(40px,calc(var(--u)*6),70px)}
.q{padding:clamp(26px,calc(var(--u)*3.400),46px) calc(var(--u)*6) clamp(30px,calc(var(--u)*4),54px) calc(var(--u)*22)}.W .rt{padding-left:calc(var(--u)*6);padding-right:calc(var(--u)*22)}.N .q{padding:26px 22px 34px 84px}.N .rt{padding-left:22px;padding-right:84px}
.q.cross{padding-bottom:calc(var(--cz) + clamp(16px,calc(var(--u)*2),28px))}
.lb{font-family:Caprasimo,'Cooper Black',serif;font-weight:400;font-size:clamp(28px,calc(var(--u)*4),50px);line-height:1.08;letter-spacing:-.015em;margin-bottom:22px}.t3 .lb{font-size:clamp(22px,calc(var(--u)*2.600),32px);line-height:1.2;letter-spacing:0}.t4 .lb{font-family:'DM Sans',sans-serif;font-weight:600;font-size:20px;line-height:1.42}
.w{font-size:23px;min-height:72px;border-radius:20px;padding:17px 22px}.long{min-height:190px;font-size:20px}.fo .w{font-size:19px;min-height:58px;border-radius:15px;padding:13px 17px}
.nu{max-width:390px;gap:14px}.nu .w{font-family:Caprasimo,serif;font-weight:400;font-size:70px;min-height:116px;line-height:1;padding:4px;border-radius:58px}.nu button{width:78px;height:78px;border-radius:39px}.nu button svg{width:27px;height:27px}.N .nu button{width:56px;height:56px}
.opts{gap:22px 14px}.op{font-size:21px;min-height:68px;border-radius:35px;padding:13px 30px 13px 20px}.wordy{gap:22px}.op.on{box-shadow:0 7px 0 #d2502a,0 14px 0 #ea7f27,0 21px 0 #f2b134}.opts{padding-bottom:14px}.yn .op{font-family:Caprasimo,serif;font-weight:400;font-size:34px;min-height:92px;border-radius:46px;padding:14px 46px 14px 30px}.N .yn .op{padding:12px 26px 12px 18px;font-size:27px;min-height:76px}
.sc{max-width:620px}.r{min-height:clamp(78px,calc(var(--u)*10.500),112px);font-size:21px}.r .mk svg{width:clamp(48px,calc(var(--u)*11.500),114px);height:auto}.ends2{font-size:18px;font-weight:600}
.foot{padding:0;height:clamp(330px,calc(var(--u)*37),470px)}.foot .nav{position:absolute;left:0;right:0;bottom:clamp(50px,calc(var(--u)*6),84px);justify-content:center}.go{min-height:clamp(92px,calc(var(--u)*11),128px)!important;border-radius:70px;padding:0 clamp(54px,calc(var(--u)*8),96px)!important;font-size:clamp(34px,calc(var(--u)*5),58px)!important;box-shadow:0 0 0 8px ${CR}}.is-done .go{font-size:26px!important;min-height:80px!important}.foot .alt{background:${CR}}
.done{padding:10px calc(var(--u)*6) 20px calc(var(--u)*22);background:linear-gradient(90deg,#0000 var(--bl),${BA.map((c,k)=>`${c} calc(var(--bl) + var(--b1)*${k}),${c} calc(var(--bl) + var(--b1)*${k+1})`).join(',')},#0000 calc(var(--bl) + var(--b1)*5))}.N .done{padding:10px 22px 20px 84px}.done>div{padding:18px 0;border-bottom:2.500px solid ${BR}}dd{font-family:Caprasimo,serif;font-weight:400;font-size:clamp(24px,calc(var(--u)*3),36px);line-height:1.14}
@media(prefers-reduced-motion:no-preference){.move .q .hot{transition:clip-path 1.300s cubic-bezier(.4,0,.3,1)}.move .head .hot path{animation:grow 7s ease-in-out infinite alternate}.move .head .hot path:nth-child(2n){animation-direction:alternate-reverse}}@keyframes grow{from{stroke-width:var(--b0)}to{stroke-width:var(--b1)}}`,
rk:j=>svg('0 0 66 36',arches(j,5.2,PA,33,34,6.5),'f0')+svg('0 0 66 36',arches(j,5.2,BA,33,34,6.5),'f1'),
spot:c=>{const n=2+(c.i*2+1)%4;return spot(arches(n,4.4,PA,20,31,Math.max(2.2,15.4-(n-1)*4.4)),arches(n,4.4,BA,20,31,Math.max(2.2,15.4-(n-1)*4.4)))},
back:g=>g.full?'':'<div class="a belt"></div>',
m:g=>{const z=g.W<680,b=z?10:Math.max(14,Math.min(26,g.W*.021));return{b,l:z?14:Math.round(g.W*.05),r:Math.round(z?g.W-14-5*b:g.W*.95-5*b),R:z?14:30}},
head:g=>`${g.full?'<div class="a art"></div>':''}${g.h2}${g.sub}`,
under:(c,full)=>full?'<div class="a art"></div>':'',
foot:(g,nav)=>g.full?'<div class="a art"></div>'+nav:nav,
after(f,g){this.g=g;if(!g.full)return;const{b,l,r,R}=this.m(g),every=g.W<680?3:2,Q=[...f.querySelectorAll('.q')];f.style.setProperty('--cz',5*b+2*R+'px');let sd=0;
 Q.forEach((e,i)=>{e.sd=sd;e.classList.toggle('rt',!!sd);const x=i%every==every-1&&i<Q.length-1;e.classList.toggle('cross',x);e.cx=x;if(x)sd=1-sd});
 // the title: the bands come in from the right, turn once and go down
 const H=f.querySelector('.head'),w=g.W,h=H.offsetHeight||(g.page||g.done?300:g.W<680?430:Math.min(600,Math.max(400,g.W*.5))),y0=g.page||g.done?18:g.W<680?26:Math.round(h*.09),rr=g.page||g.done?R:g.W<680?54:Math.round(w*.075);
 const d=N?Array.from({length:5},(_,k)=>{const q=rr+(5-k-.5)*b;return`M${w+4} ${y0+(k+.5)*b}H${l+5*b+rr}A${q} ${q} 0 0 0 ${l+(k+.5)*b} ${y0+5*b+rr}V${h+1}`}):[];
 H.querySelector('.art').innerHTML=`<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" style="--b0:${b*.72}px;--b1:${b+.6}px">${bands(d,b,BA,'hot')}</svg>`;
 Q.forEach(e=>this.lay(e));
 // the answers at the end keep the bands beside them
 f.style.setProperty('--bl',l+'px');f.style.setProperty('--b1',b+'px');
 // the end: the bands turn in under the button
 const F=f.querySelector('.foot'),fh=F.offsetHeight||Math.min(470,Math.max(330,w*.37)),e=sd?r:l,s=sd?-1:1,yb=fh-(g.W<680?96:Math.min(140,w*.125)),D=Array.from({length:5},(_,k)=>{const j=sd?4-k:k,x=e+(k+.5)*b,q=R*1.6+(5-j-.5)*b;return`M${x} -1V${yb-2.5*b-R*1.6+0}A${q} ${q} 0 0 ${sd?1:0} ${x+s*q} ${yb-2.5*b-R*1.6+q}H${sd?-4:w+4}`});
 F.querySelector('.art').innerHTML=`<svg viewBox="0 0 ${w} ${fh}" preserveAspectRatio="none">${bands(D,b,BA,'')}</svg>`},
lay(e){const{b,l,r,R}=this.m(this.g);fitted(e,this.g,(w,h)=>{const a=e.sd?r:l,z=e.cx?(e.sd?l:r):a,d=run(w,h,b,a,z,R);return`<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${bands(d,b,PA,'cold')}${bands(d,b,BA,'hot')}</svg>`})},
relay(f){if(this.g?.full)f.querySelectorAll('.q').forEach(e=>this.lay(e))},
upd(f,w){if(this.g?.full)this.lay(w)}});

}
