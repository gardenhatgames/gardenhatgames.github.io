/* Built from designs/kit.js and designs/ink.js. Change those, not this. */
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

/* Ink wash: a few brush strokes on white. Every answer wets the paper, and the ink spreads. */
const IN='#1c1d20',WA='#8d9299',SE='#b8321f';
// a brush stroke: one wet body with an uneven edge, and dry streaks where the paper shows toward the end. pts are x,y,width
function stroke(pts,seed,o={}){const r=rnd(seed),{c=IN,op=.9,dry=1}=o,len=pts.length-1,W=Math.max(...pts.map(p=>p[2])),S=10,E=[],ph=[r()*6,r()*6,r()*6,r()*6];
 for(let k=0;k<=len*S;k++){const t=Math.min(len-.001,k/S),i=Math.floor(t),u=t-i,p=pts[Math.max(0,i-1)],q=pts[i],w=pts[i+1],z=pts[Math.min(len,i+2)],cr=m=>.5*((2*q[m])+(-p[m]+w[m])*u+(2*p[m]-5*q[m]+4*w[m]-z[m])*u*u+(-p[m]+3*q[m]-3*w[m]+z[m])*u*u*u),dv=m=>.5*((-p[m]+w[m])+2*(2*p[m]-5*q[m]+4*w[m]-z[m])*u+3*(-p[m]+3*q[m]-3*w[m]+z[m])*u*u),dx=dv(0),dy=dv(1),l=Math.hypot(dx,dy)||1,e=t/len,cap=Math.min(1,Math.sqrt(k/3+.05));E.push([cr(0),cr(1),Math.max(.5,cr(2))*cap,-dy/l,dx/l,e])}
 const at=(k,v)=>{const[x,y,g,nx,ny]=E[k];return[(x+nx*g*v/2).toFixed(1),(y+ny*g*v/2).toFixed(1)].join(' ')},rough=(k,s)=>1+.05*Math.sin(k*.9+ph[s])+.035*Math.sin(k*2.3+ph[s+2])+(r()-.5)*.05*(1+2*E[k][5]);
 const side=(v,a)=>E.map((_,k)=>at(k,v*rough(k,a))),body='M'+side(1,0).join('L')+'L'+side(-1,1).reverse().join('L')+'Z';
 let h=`<path d="${body}" fill="${c}" opacity="${op}"/>`;const n=Math.round((6+W*.22)*dry);
 for(let i=0;i<n;i++){const v=(r()*1.9-.95),a=Math.floor(E.length*(.25+.6*r())),b=Math.min(E.length-1,a+Math.floor(E.length*(.1+.5*r()))),end=r()<.55?E.length-1:b;let d='';for(let k=a;k<=end;k+=1)d+=(k==a?'M':'L')+at(k,v);h+=`<path d="${d}" fill="none" stroke="#fdfdfb" stroke-width="${(W*(.008+.03*r()*r())+.25).toFixed(2)}" stroke-linecap="round" opacity="${(.45+.5*r()).toFixed(2)}"/>`}
 return h}
// a drop that has run into the paper: pale layers with a darker rim
function blot(cx,cy,R,seed,c=WA,o=.16){const r=rnd(seed*77+5);let s='';for(let k=0;k<5;k++){const f=1-k*.15,p=[],m=26,q=[r()*6,r()*6,r()*6,r()*6],ex=(r()-.5)*R*.1*k,ey=(r()-.5)*R*.1*k;for(let i=0;i<m;i++){const a=i/m*6.2832,z=R*f*(1+.05*Math.sin(a*2+q[0])+.045*Math.sin(a*3+q[1])+.03*Math.sin(a*5+q[2])+.022*Math.sin(a*8+q[3])+.02*(r()-.5));p.push([cx+ex+Math.cos(a)*z,cy+ey+Math.sin(a)*z])}
  let d='';for(let i=0;i<m;i++){const a=p[i],b=p[(i+1)%m],y=p[(i+m-1)%m];d+=(i?'':`M${((y[0]+a[0])/2).toFixed(1)} ${((y[1]+a[1])/2).toFixed(1)}`)+`Q${a[0].toFixed(1)} ${a[1].toFixed(1)} ${((a[0]+b[0])/2).toFixed(1)} ${((a[1]+b[1])/2).toFixed(1)}`}
  s+=`<path d="${d}Z" fill="${c}" opacity="${o}"${k?'':` stroke="${c}" stroke-width="${(R*.03).toFixed(1)}"`}/>`}return s}
const ring=(cx,cy,R,w,a0=-2.2,turn=5.8)=>N?Array.from({length:9},(_,i)=>{const a=a0+turn*i/8;return[cx+Math.cos(a)*R*(1+.02*i),cy+Math.sin(a)*R*(1-.012*i),w*[.75,1,.95,.8,.7,.75,.62,.45,.3][i]]}):0;
// large pieces beside the questions, 400 by 400
const ART=[(s,c,o)=>stroke(ring(200,200,140,54),s,{c,op:o}),
 (s,c,o)=>stroke([[20,120,30],[120,96,70],[250,112,62],[390,70,20]],s,{c,op:o})+stroke([[60,250,18],[180,236,40],[330,250,14]],s+1,{c,op:o*.8}),
 (s,c,o)=>stroke([[90,20,40],[130,140,76],[110,270,60],[170,390,12]],s,{c,op:o})+stroke([[250,90,14],[262,210,30],[240,330,8]],s+4,{c,op:o*.75}),
 (s,c,o)=>stroke([[30,320,16],[130,210,60],[260,170,74],[390,30,18]],s,{c,op:o}),
 (s,c,o)=>stroke([[24,170,30],[110,90,58],[200,160,64],[290,270,56],[376,200,12]],s,{c,op:o})];
// every stroke is in the page once; the places where it stands only point to it
let mem={},DEF={};const keep1=(k,f)=>mem[k]??=(()=>{let n=0;return f().replace(/(<svg[^>]*>)([^]*?)<\/svg>/g,(_,a,b)=>{const id='ik-'+k+'-'+n++;DEF[id]=b;return`${a}<use href="#${id}"/></svg>`})})();
design({id:'ink',name:'Ink wash',fontcss:'family=Shippori+Mincho:wght@400;500;600;700&family=Zen+Kaku+Gothic+New:wght@400;500;700',fonts:["500 {} 'Shippori Mincho'","500 {} 'Zen Kaku Gothic New'"],cycle:5,
sample:{t:'Quiet morning class',qs:[q('short','What’s your name?'),q('scale','How rested did you feel afterward?',{lo:'The same',hi:'Like new'}),c('one','How was the pace?','Too slow','Just right','Too fast'),c('any','What would you like more of?','Silence','Breathing','Stretching','Tea and talk'),q('yn','Will you come again?',{f:{on:1,t:'What would bring you back?'}}),q('long','Is there anything you’d like to tell us?')]},
css:`#form{--ink:${IN};--fc:${SE};background:#fdfdfb;font-family:'Zen Kaku Gothic New',system-ui,sans-serif;font-weight:500}
.head h2{font-family:'Shippori Mincho',Georgia,serif;font-weight:500;letter-spacing:-.02em;line-height:1.12}.lb{font-family:'Shippori Mincho',Georgia,serif;font-weight:600;line-height:1.35}
.w{min-height:54px;padding:10px 8px;font-size:19px;background:linear-gradient(90deg,${IN} 0,${IN} 78%,#1c1d2066) no-repeat 0 100%/100% 2px}.long{background:#f3f4f2;border-left:3px solid ${IN};padding:13px 17px}
.op{display:flex;align-items:center;gap:11px;min-height:52px;padding:9px 22px 9px 15px;font-weight:500;border:1.300px solid #80858c;border-radius:26px;background:#fdfdfb}.op .mk svg{width:20px;height:20px;fill:none;stroke:${IN};stroke-width:1.600;--mr:3}.op .mk path,.op .mk .dot{opacity:0}.op .mk path{stroke-width:2.800;stroke-linecap:round}.on .mk svg{stroke:#fff}.on .mk path{opacity:1}.on .mk .dot{opacity:1;fill:#fff;stroke:none}
.sw{position:absolute;left:-7px;right:-9px;top:-6px;bottom:-6px;pointer-events:none;opacity:0}.sw svg{position:absolute;left:0;top:0;width:100%;height:100%}.op.on{color:#fff;border-color:#1c1d2000;background:none}.op.on .sw{opacity:1}
.r{font-weight:700;min-height:64px}.r .mk svg{width:62px;height:62px}.r .tx{min-width:26px;text-align:center}.r:nth-child(n+3){color:#fff}.r.on .tx{box-shadow:0 0 0 2px #fff,0 0 0 5px ${SE};border-radius:15px;background:#fff;color:${IN};line-height:28px;min-width:28px}
.nu button{width:52px;height:52px;border:1.300px solid #80858c;border-radius:26px}.nu{gap:12px;max-width:260px}.nu .w{text-align:center;font-size:24px}.date{max-width:260px}
.go{background:${IN};color:#fff;font-family:'Shippori Mincho',serif;font-weight:600!important;min-height:62px!important;padding:0 44px!important;border-radius:4px}.nav .alt{border-bottom:2px solid ${IN};padding:0 6px;font-weight:500}
.fo{border-left:3px solid ${SE};padding-left:18px}.fo .lb{font-size:18px!important;margin-bottom:6px!important}.sub{font-size:18px;margin-top:12px}dt{font-size:16px}dd{font-family:'Shippori Mincho',serif;font-weight:600;font-size:22px}.no2{font-weight:400!important;color:#5d6168}
@media(prefers-reduced-motion:no-preference){.move .sw{clip-path:inset(-10% 100% -10% -4%)}.move .op.on .sw{clip-path:inset(-10% -4% -10% -4%);transition:clip-path .5s cubic-bezier(.4,0,.2,1)}.move .r .mk{transition:transform .5s cubic-bezier(.2,1.400,.4,1)}.move .r.on .mk{transform:translate(-50%,-50%) scale(1.150)}}`,
simple:`.head,.qs,.foot{max-width:740px;margin:0 auto;padding-left:26px;padding-right:26px}.head{padding-top:clamp(70px,calc(var(--u)*11),120px);padding-bottom:44px}.head h2{font-size:clamp(38px,calc(var(--u)*6.600),62px)}.y3 .head h2{font-size:clamp(32px,calc(var(--u)*5),46px)}.y4 .head h2{font-size:clamp(27px,calc(var(--u)*3.800),34px);line-height:1.25}
.brush{left:-4%;right:-6%;top:24px;height:clamp(130px,calc(var(--u)*19),220px)}.brush svg{width:100%;height:100%}
.qs{display:grid;gap:42px}.lb{font-size:22px;margin-bottom:13px}.t4 .lb{font-size:19px;line-height:1.5}.long{min-height:150px}.opts{gap:12px}.wordy{display:grid;justify-content:start}.sc{max-width:400px}
.foot{padding-top:44px;padding-bottom:100px}.done>div{padding:15px 0;border-bottom:1px solid #80858c}`,
full:`.head{position:relative;min-height:clamp(500px,calc(var(--u)*64),820px);padding:clamp(60px,calc(var(--u)*8),120px) calc(var(--u)*7);display:flex;flex-direction:column;justify-content:flex-end}.later .head,.is-done .head{min-height:clamp(240px,calc(var(--u)*30),360px)}
.head h2{font-size:clamp(46px,calc(var(--u)*8.500),104px);max-width:8em;line-height:1.06}.y3 .head h2{font-size:clamp(38px,calc(var(--u)*5.600),68px);max-width:11em}.y4 .head h2{font-size:clamp(30px,calc(var(--u)*3.900),46px);max-width:16em;line-height:1.2}.enso{right:calc(var(--u)*6);top:calc(var(--u)*3);width:clamp(280px,calc(var(--u)*39),500px)}.N .enso{right:-34px;top:18px;width:300px}.later .enso,.is-done .enso{width:clamp(240px,calc(var(--u)*30),340px)}
.q{padding:clamp(48px,calc(var(--u)*6.500),88px) calc(var(--u)*7)}.W .qi{width:58%}.W .rt .qi{margin-left:42%}
.pc{top:50%;right:calc(var(--u)*1.500);width:calc(var(--u)*33);height:calc(var(--u)*33);max-width:440px;max-height:440px;margin-top:calc(var(--u)*-16.500)}.W .rt .pc{right:auto;left:calc(var(--u)*1.500)}.N .pc{top:-24px;right:-34px;margin:0;width:200px;height:200px}.pc svg{position:absolute;left:0;top:0;width:100%;height:100%}.pc .f1{opacity:0}.did .pc .f1{opacity:1}.N .hd{padding-right:120px;min-height:104px}.N .t3 .hd,.N .t4 .hd{padding-right:0;padding-top:112px}
.lb{font-size:clamp(27px,calc(var(--u)*3.500),42px);font-weight:500;letter-spacing:-.015em;line-height:1.22;margin-bottom:24px}.t3 .lb{font-size:clamp(23px,calc(var(--u)*2.500),30px);line-height:1.36;letter-spacing:0}.t4 .lb{font-size:20px;line-height:1.55}
.w{font-size:24px;min-height:68px}.long{min-height:190px;font-size:20px;padding:18px 22px}.fo .w{font-size:19px;min-height:56px}.nu{max-width:320px}.nu .w{font-family:'Shippori Mincho',serif;font-size:64px;min-height:98px;padding:0;line-height:1}.nu button{width:60px;height:60px;border-radius:30px}
.opts{display:grid;justify-content:start;gap:15px}.op{font-size:22px;min-height:62px;padding:12px 34px 12px 21px;border-radius:32px;font-family:'Shippori Mincho',serif;font-weight:600}.W .n6,.W .n7,.W .n8,.W .n9,.W .n10,.W .n11,.W .n12{grid-template-columns:auto auto}.yn{display:flex}.yn .op{font-size:28px;min-height:88px;padding:16px 46px 16px 30px;border-radius:44px}
.sc{max-width:540px}.r{min-height:108px;font-size:20px}.r .mk svg{width:calc(56px + var(--j)*9px);height:calc(56px + var(--j)*9px)}.N .r .mk svg{width:calc(46px + var(--j)*5px);height:calc(46px + var(--j)*5px)}.ends2{font-size:17px}
.foot{position:relative;padding:clamp(80px,calc(var(--u)*11),150px) 24px clamp(110px,calc(var(--u)*14),200px)}.nav{justify-content:center}.last{left:50%;top:50%;width:clamp(330px,calc(var(--u)*46),520px);margin-left:calc(clamp(330px,calc(var(--u)*46),520px)/-2);margin-top:calc(clamp(330px,calc(var(--u)*46),520px)/-2 - 20px)}.foot .go{background:none;font-size:38px!important;min-height:120px!important;padding:0 60px!important}.is-done .foot .go,.later .foot .go{background:${IN};font-size:25px!important;min-height:82px!important;padding:0 50px!important;border-radius:5px}.is-done .foot,.later .foot{padding-top:60px;padding-bottom:100px}.N.is-done .enso,.N.later .enso{width:170px;top:6px;right:-26px}.N.is-done .sub{max-width:210px}.foot .alt{background:#fdfdfb}.go:focus-visible{outline-color:#fff!important;outline-offset:-14px!important}
.done{padding:10px calc(var(--u)*7) 0;max-width:900px}.done>div{padding:19px 0;border-bottom:1px solid #80858c}dd{font-size:clamp(24px,calc(var(--u)*2.800),32px);font-weight:500;line-height:1.3}
@media(prefers-reduced-motion:no-preference){.move .pc .f1{transition:opacity 1.300s ease-out,transform 2s cubic-bezier(.1,.7,.2,1);transform:scale(.72)}.move .did .pc .f1{transform:none}.move .enso svg{animation:turnin 60s linear infinite;animation-delay:var(--t,0s)}.move .pc{animation:float 14s ease-in-out infinite alternate;animation-delay:calc(var(--t,0s) - var(--i)*4s)}}@keyframes turnin{to{transform:rotate(360deg)}}@keyframes float{from{transform:translateY(-9px)}to{transform:translateY(11px)}}`,
mk:(it,j)=>it.k=='any'?svg('0 0 24 24',`<rect x="2" y="2" width="20" height="20" rx="3"/><path d="${TICK}"/>`):svg('0 0 24 24','<circle cx="12" cy="12" r="10"/><circle class="dot" cx="12" cy="12" r="5"/>'),
wash:(it,j)=>`<i class="sw">${keep1('sw'+j%3,()=>svg('0 0 200 60',`<path d="${['M4 14Q60 3 196 8Q202 30 193 50Q90 60 8 54Q-2 36 4 14Z','M7 9Q100 0 192 11Q204 34 190 53Q70 62 6 50Q0 30 7 9Z','M3 18Q30 4 198 6Q194 28 199 47Q120 58 12 57Q2 40 3 18Z'][j%3]}" fill="${IN}"/><path d="M150 4Q190 6 203 12M160 55Q188 55 202 46M10 6Q40 1 90 1" fill="none" stroke="${IN}" stroke-width="2.500" opacity=".5"/>`,'','preserveAspectRatio="none"'))}</i>`,
rk:j=>keep1('rk'+j,()=>svg('0 0 62 62',blot(31,31,16+j*2.600,j*31,['','#c9ccce','#a6aaae','#73787e','#45494e','#1c1d20'][j],[0,.5,.5,.5,.5,.55][j]))),
spot:c=>{const k=c.i%5,f=(cl,o)=>[()=>stroke(ring(20,20,13,7),4,{c:cl,op:o}),()=>stroke([[3,25,8],[16,18,12],[37,20,4]],9,{c:cl,op:o}),()=>blot(20,20,15,12,cl,o*.6),()=>stroke([[8,5,6],[15,18,11],[11,29,9],[24,36,3]],5,{c:cl,op:o}),()=>blot(12,25,8.5,3,cl,o*.6)+blot(27,14,10,8,cl,o*.6)+blot(30,31,4.5,5,cl,o*.6)][k]();return keep1('sp'+k,()=>spot(f('#b9bdc2',.8),f(IN,.94)))},
head:g=>(g.full?`<div class="a enso">${keep1('en',()=>svg('0 0 400 400',blot(250,150,120,7,'#9aa0a7',.07)+stroke(ring(200,200,150,62,-2.6,5.9),21,{op:.94})))}</div>`:`<div class="a brush">${keep1('br',()=>svg('0 0 800 200',blot(660,86,74,5,'#9aa0a7',.09)+stroke([[10,130,40],[190,88,96],[430,96,84],[640,70,60],[800,46,14]],3,{c:'#b4b9bf',op:.62}),'','preserveAspectRatio="none"'))}</div>`)+g.h2+g.sub,
under:(c,full)=>{if(!full)return'';const k=(c.i+1)%5;return`<div class="a pc" aria-hidden="true">${keep1('p0'+k,()=>svg('0 0 400 400',ART[k](k*7+2,'#c6cace',.75),'f0'))}${keep1('p1'+k,()=>svg('0 0 400 400',blot(200+(k%2?30:-30),205,150,k*5+3,'#8d9299',.075)+ART[k](k*7+2,IN,.93),'f1'))}</div>`},
foot:(g,nav)=>g.full&&!g.done&&!g.page?`<div class="a last">${keep1('la',()=>svg('0 0 400 400',blot(200,200,160,15,IN,.42)+blot(330,90,22,6,IN,.3)+blot(66,300,14,9,IN,.3)))}</div>`+nav:nav,
after(f,g){const ids=new Set([...f.querySelectorAll('use')].map(u=>u.getAttribute('href').slice(1)));f.insertAdjacentHTML('beforeend',`<svg class="a" width="0" height="0" aria-hidden="true"><defs>${[...ids].map(i=>`<g id="${i}">${DEF[i]}</g>`).join('')}</defs></svg>`);if(g.full)f.querySelectorAll('.q').forEach((e,i)=>e.classList.toggle('rt',i%2==1))}});

}
