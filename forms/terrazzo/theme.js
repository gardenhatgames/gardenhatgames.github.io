/* Built from designs/kit.js and designs/terrazzo.js. Change those, not this. */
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

/* Terrazzo: slabs of a stone floor with thin brass strips between them. The chips are pale until you answer. */
const IK='#2b2a2c',BS='#a8863f',CH=['#2f5d50','#b9553d','#dfa63f','#38383c','#8fae9a','#e0988a','#5b7f9c'],SL=['#f4efe5','#f0d9cf','#d3dfd3','#d9e0e3','#eee1c4'];
// one chip: a broken bit of stone with five to seven corners; a round-cornered line of its own colour wears the corners down
const chip=(x,y,s,r)=>{const n=5+Math.floor(r()*3),a0=r()*6.3,f=.62+r()*.38,t=r()*3.1;let d='',m=s>30?0:1;for(let i=0;i<n;i++){const a=a0+(i+(r()-.5)*.55)/n*6.283,q=s*(.72+r()*.38),u=Math.cos(a)*q,v=Math.sin(a)*q*f;d+=(i?'L':'M')+(+(x+u*Math.cos(t)-v*Math.sin(t)).toFixed(m))+' '+(+(y+u*Math.sin(t)+v*Math.cos(t)).toFixed(m))}return d+'Z'};
const wear='stroke-width="2.6" stroke-linejoin="round"';
// chips over w by h that keep apart, and away from the boxes in no (x,y,w,h); every colour is one path
function chips(w,h,seed,no=[],big=1,dens=1){const r=rnd(seed*131+7),G=CH.map(()=>''),P=[],cell=46*big,want=Math.min(900,w*h/(cell*cell)*2.1*dens);let tries=want*7;
 while(P.length<want&&tries-->0){const s=(r()<.2?15+r()*11:r()<.6?7+r()*6:2.6+r()*3.4)*big,x=r()*(w+20)-10,y=r()*(h+20)-10;if(no.some(([a,b,c,d])=>x>a-s&&x<a+c+s&&y>b-s&&y<b+d+s))continue;let ok=true;for(const q of P)if((q[0]-x)**2+(q[1]-y)**2<(q[2]+s+2.5*big)**2){ok=false;break}if(!ok)continue;P.push([x,y,s]);G[Math.floor(r()*CH.length)]+=chip(x,y,s,r)}return G}
// pale: the colour a chip has before the answer
const pale=(g,i)=>mix(g,CH[i],.17);
const lay3=(G,k,g)=>`<g class="${k}" ${wear}>${G.map((d,i)=>{const c=k=='chp'?pale(g,i):CH[i];return d?`<path class="h${i}" d="${d}" fill="${c}" stroke="${c}" data-c="${CH[i]}"/>`:''}).join('')}</g>`;
const SPK=(a,b,c)=>`radial-gradient(circle at 4% 20%,${a} 3px,#0000 4px),radial-gradient(circle at 95% 84%,${b} 4px,#0000 5px),radial-gradient(circle at 97% 16%,${c} 2.5px,#0000 3.5px),radial-gradient(circle at 38% 97%,${c} 3px,#0000 4px),radial-gradient(circle at 70% 3%,${a} 2px,#0000 3px)`;
let mm={};const kk=(k,f)=>mm[k]??=f();
design({id:'terrazzo',name:'Terrazzo',fontcss:'family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Lexend:wght@400;500;600',fonts:["600 {} Fraunces","500 {} Lexend"],cycle:5,
sample:{t:'Repair request',qs:[q('short','What’s your name?'),c('one','Which room is it in?','Kitchen','Bathroom','Bedroom','Hallway'),c('any','What needs fixing?','A leak','A light','A door','Something else'),q('scale','How urgent is it?',{lo:'It can wait',hi:'Right away',f:{on:1,t:'Is anything unsafe right now?'}}),q('date','What day can we come by?'),q('yn','Can we come in if you’re out?'),q('long','Tell us what happened.')]},
css:`#form{--ink:${IK};--fc:#7c5d1e;background:${SL[0]};font-family:Lexend,system-ui,sans-serif;font-weight:400;font-size:17px}
.head h2{font-family:Fraunces,Georgia,serif;font-weight:600;letter-spacing:-.035em;line-height:1}.lb{font-weight:600;line-height:1.32;letter-spacing:-.01em}
.w{background:#fffdf8;border:1.500px solid #7d7770;border-radius:10px 14px 9px 13px;min-height:56px;font-weight:500}
.op{display:flex;align-items:center;gap:11px;background-color:#fffdf8;border:1.500px solid #7d7770;min-height:54px;padding:10px 21px 10px 15px;font-weight:500;border-radius:13px 20px 12px 22px}.op:nth-child(2n){border-radius:21px 12px 19px 11px}.op:nth-child(3n){border-radius:11px 17px 23px 14px}
.op .mk svg{width:21px;height:21px;fill:none;stroke:#7d7770;stroke-width:1.900;--mr:5}.op .mk path,.op .mk .dot{opacity:0}.op .mk path{stroke-width:3;stroke-linecap:round;stroke-linejoin:round}.on .mk svg{stroke:#fff}.on .mk path{opacity:1}.on .mk .dot{opacity:1;fill:#fff;stroke:none}
.op.on{background-color:#2f5d50;border-color:#2f5d50;color:#fff;background-image:${SPK('#dfa63f','#e0988a','#8fae9a')}}
.r{font-weight:600;min-height:66px}.r .mk svg{width:var(--rs,60px);height:var(--rs,60px)}.r .mk .f1{position:absolute;left:0;top:0;opacity:0}.r.on .f1,.r.lt .f1{opacity:1}.r.on,.r.lt{color:#fff}.r.on .tx{box-shadow:0 0 0 2px #fff;border-radius:14px;min-width:28px;line-height:28px;text-align:center}.sc{max-width:400px}
.nu button{background:${IK};color:#fff;width:56px;height:56px;border-radius:17px 21px 15px 20px}.nu{gap:9px;max-width:270px}.nu .w{text-align:center}.date{max-width:270px}
.go{background:${IK};color:#fff;font-family:Fraunces,serif;font-weight:600!important;min-height:66px!important;padding:0 44px!important;font-size:23px!important;border-radius:18px 26px 17px 24px}.nav .alt{border:1.500px solid #7d7770;background:#fffdf8;border-radius:20px 16px 24px 15px;min-height:66px;font-weight:500}
.fo{border-left:4px solid ${BS};padding-left:18px}.fo .lb{font-family:Lexend,sans-serif!important;font-size:17px!important;font-weight:600!important;letter-spacing:-.01em!important;margin-bottom:9px!important;line-height:1.35!important}.sub{font-size:18px;margin-top:13px}dt{font-size:15px}dd{font-weight:600;font-size:20px}.no2{font-weight:400!important;opacity:.85}
@media(prefers-reduced-motion:no-preference){.move .op{transition:background-color .3s,color .2s,transform .4s cubic-bezier(.3,1.600,.5,1)}.move .op.on{transform:rotate(-1deg) scale(1.025)}.move .r .f1{transition:opacity .25s calc(var(--j)*55ms)}}`,
simple:`.floor{left:0;right:0;top:0;height:clamp(110px,calc(var(--u)*15),170px);border-bottom:4px solid ${BS};background:#ece4d4;overflow:hidden}.floor svg,.edge svg{position:absolute;left:0;top:0;width:100%;height:100%}
.head{padding-top:calc(clamp(110px,calc(var(--u)*15),170px) + 44px);padding-bottom:36px}.head,.qs,.foot{max-width:760px;margin:0 auto;padding-left:24px;padding-right:24px}
.head h2{font-size:clamp(42px,calc(var(--u)*7.200),68px)}.y3 .head h2{font-size:clamp(35px,calc(var(--u)*5.400),50px)}.y4 .head h2{font-size:clamp(28px,calc(var(--u)*4),36px);line-height:1.12}
.qs{display:grid;gap:40px}.lb{font-size:19px;margin-bottom:13px}.t4 .lb{font-size:17px;line-height:1.5;font-weight:500}.long{min-height:150px}.opts{gap:10px}.wordy{display:grid}.foot{padding-top:44px;padding-bottom:96px}.done>div{padding:15px 0;border-bottom:2px solid ${BS}}`,
full:`#form{background:${BS}}.art{left:0;top:0;right:0;bottom:0;overflow:hidden}.art svg{position:absolute;left:0;top:0;width:100%;height:100%}
.head{background:#26463e;color:#fbf5e9;--fc:#fbf5e9;height:clamp(380px,calc(var(--u)*48),580px);margin-bottom:5px;display:flex;flex-direction:column;justify-content:flex-end;padding:0 calc(var(--u)*5) clamp(34px,calc(var(--u)*4.400),56px)}.later .head,.is-done .head{height:clamp(230px,calc(var(--u)*25),310px)}
.head h2{font-size:clamp(50px,calc(var(--u)*10.500),130px);letter-spacing:-.05em;line-height:.94}.y3 .head h2{font-size:clamp(38px,calc(var(--u)*6.400),78px)}.y4 .head h2{font-size:clamp(29px,calc(var(--u)*4),48px);line-height:1.06;letter-spacing:-.03em}.later .head h2,.is-done .head h2{font-size:clamp(38px,calc(var(--u)*6),70px)}
.qs{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:5px}.q{grid-column:span var(--w);background:var(--g);overflow:hidden;display:flex;flex-direction:column;justify-content:center;padding:clamp(48px,calc(var(--u)*6),84px) calc(var(--u)*5)}.W .s12{padding-left:calc(var(--u)*17);padding-right:calc(var(--u)*17)}.W .s12.odd{padding-left:calc(var(--u)*8);padding-right:calc(var(--u)*30)}.W .s12.evn{padding-left:calc(var(--u)*30);padding-right:calc(var(--u)*8)}
${SL.map((g,i)=>`.c${i}{--g:${g}}`).join('')}${CH.map((c,i)=>`.did .chp .h${i}{fill:${c};stroke:${c}}`).join('')}
.lb{font-family:Fraunces,Georgia,serif;font-weight:600;font-size:clamp(27px,calc(var(--u)*3.600),44px);letter-spacing:-.035em;line-height:1.1;margin-bottom:22px}.t3 .lb{font-size:clamp(22px,calc(var(--u)*2.500),30px);line-height:1.24;letter-spacing:-.02em}.t4 .lb{font-family:Lexend,sans-serif;font-weight:500;font-size:18px;line-height:1.52;letter-spacing:0}
.w{font-size:22px;min-height:70px;padding:17px 21px;border-radius:15px 21px 14px 19px}.long{min-height:190px;font-size:18px}.fo .w{font-size:18px;min-height:58px;padding:14px 17px}
.nu{max-width:380px;gap:12px}.nu .w{font-family:Fraunces,serif;font-weight:600;font-size:68px;letter-spacing:-.04em;min-height:112px;line-height:1;padding:4px}.nu button{width:74px;height:84px;border-radius:24px 30px 21px 27px}.nu button svg{width:27px;height:27px}
.opts{gap:13px}.op{font-size:19px;min-height:66px;padding:13px 27px 13px 19px;border-radius:19px 29px 17px 31px}.op:nth-child(2n){border-radius:30px 18px 27px 16px}.op:nth-child(3n){border-radius:17px 26px 32px 20px}.wordy{display:grid}.yn .op{font-family:Fraunces,serif;font-weight:600;font-size:32px;min-height:96px;padding:16px 42px 16px 28px}
.sc{max-width:560px;--rs:clamp(56px,calc(var(--u)*9),90px)}.s5,.s6,.s7{--rs:clamp(50px,calc(var(--u)*6),68px)}.r{min-height:98px;font-size:22px}.ends2{font-size:17px}
.foot::after{content:'';position:absolute;top:100%;left:0;right:0;height:100vh;background:#26463e}.foot{background:#26463e;margin-top:5px;--fc:#fbf5e9;padding:clamp(90px,calc(var(--u)*11),150px) 20px;display:flex;justify-content:center}.nav{justify-content:center}.go{background:#fbf5e9;color:${IK};font-size:clamp(34px,calc(var(--u)*5),58px)!important;letter-spacing:-.04em;min-height:clamp(110px,calc(var(--u)*13),150px)!important;padding:0 clamp(52px,calc(var(--u)*8),96px)!important;border-radius:44px 62px 40px 57px}.is-done .go{font-size:26px!important;min-height:84px!important;border-radius:26px 36px 24px 33px}
.done{grid-column:span 12;background:${SL[0]};padding:14px calc(var(--u)*5) 30px}.done>div{padding:18px 0;border-bottom:2px solid ${BS}}dd{font-family:Fraunces,serif;font-size:clamp(24px,calc(var(--u)*2.900),34px);letter-spacing:-.025em;line-height:1.18}
@media(prefers-reduced-motion:no-preference){.move .chp path{transform-origin:50% 50%;transform:translateY(-7px);transition:fill .5s,stroke .5s,transform .8s cubic-bezier(.2,1.700,.4,1)}.move .did .chp path{transform:none}${CH.map((_,i)=>`.move .chp .h${i}{transition-delay:${i*90}ms}`).join('')}.move .head .hot path,.move .foot .hot path{animation:drft 18s ease-in-out infinite alternate}.move .head .hot path:nth-child(2n){animation-duration:25s;animation-direction:alternate-reverse}}@keyframes drft{from{transform:translate(-7px,-4px)}to{transform:translate(8px,6px)}}`,
rk:j=>kk('r'+j,()=>{const d=chip(30,30,14+j*2.900,rnd(j*17+3));return svg('0 0 60 60',`<path d="${d}" fill="#fffdf8" stroke="#7d7770" stroke-width="1.500" stroke-linejoin="round"/>`,'f0')+svg('0 0 60 60',`<path d="${d}" fill="${['','#4d6f86','#4d6f86','#2f5d50','#b9553d','#97402b'][j]}"/>`,'f1')}),
spot:c=>kk('s'+c.i%7,()=>{const k=c.i%7,d=chip(20,20,17,rnd(k*29+5)),z=chip(33,34,4.500,rnd(k+3))+chip(6,8,3.200,rnd(k+9));return spot(`<path d="${d}" fill="#fffdf8" stroke="#7d7770" stroke-width="1.500" stroke-linejoin="round"/>`,`<path d="${d}" fill="${CH[[1,0,2,6,3,5,4][k]]}"/><path d="${z}" fill="${CH[[2,5,0,1,4,3,6][k]]}"/>`)}),
back:g=>g.full?'':`<div class="a floor" aria-hidden="true">${kk('f'+(g.W<680),()=>{const w=g.W<680?500:1400,h=g.W<680?150:190;return svg(`0 0 ${w} ${h}`,lay3(chips(w,h,4,[],1,1.350),'x','#ece4d4'),'','preserveAspectRatio="xMidYMid slice"')})}</div>`,
head:g=>(g.full?'<div class="a art"></div>':'')+g.h2+g.sub,under:(c,full)=>full?'<div class="a art"></div>':'',foot:(g,nav)=>g.full?'<div class="a art"></div>'+nav:nav,
// the chips keep clear of the words: they are laid after the page has found its size
lay(e,i,g,fb){fitted(e,g,(w,h)=>{const o=e.querySelector(fb||'.qi'),x=o?.offsetLeft,y=o?.offsetTop,z=g.W<680,p=z?14:24;let no;if(o?.offsetWidth)no=fb=='h2'?[[x-p,y-p,Math.min(o.offsetWidth,o.scrollWidth||9999)+2*p,o.offsetHeight+2*p+30]]:[[x-p,y-p,o.offsetWidth+2*p,o.offsetHeight+2*p]];else{const s=fb?0:w,u=g.W/100,l=z?5:e.classList.contains('odd')?8:e.classList.contains('evn')?30:e.classList.contains('s12')&&!z?17:5,r=l==8?30:l==30?8:l;no=fb=='h2'?[[0,h*.52,w*.8,h]]:fb?[[w*.22,h*.24,w*.56,h*.52]]:[[l*u-p,z?34:44,w-(l+r)*u+2*p,h-(z?68:88)]]}
 const G=chips(w,h,i+3,no,z?.8:1.080,1.150),gr=fb?'#26463e':SL[i%5];return`<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">${lay3(fb?G.map((d,k)=>k==0||k==3?'':d):G,fb?'hot':'chp',gr)}</svg>`})},
after(f,g){this.g=g;if(!g.full)return;let r=0;const Q=[...f.querySelectorAll('.q')];Q.forEach(e=>{if(e.classList.contains('s12')){e.classList.toggle('odd',r%2==0);e.classList.toggle('evn',r%2==1);r++}});Q.forEach((e,i)=>this.lay(e,i,g));this.lay(f.querySelector('.head'),77,g,'h2');this.lay(f.querySelector('.foot'),91,g,'.nav')},
relay(f){const g=this.g;if(!g?.full)return;f.querySelectorAll('.q').forEach((e,i)=>this.lay(e,i,g));this.lay(f.querySelector('.head'),77,g,'h2');this.lay(f.querySelector('.foot'),91,g,'.nav')},
upd(f,w){if(this.g?.full)this.lay(w,+w.style.getPropertyValue('--i'),this.g)}});

}
