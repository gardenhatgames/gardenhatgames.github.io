/* Built from designs/kit.js and designs/lines.js. Change those, not this. */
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

/* Fine lines: a map of hills. In the full design the lines run across the page and part around every question. */
const BG='#eaf3ee',LN='#2f8371',DK='#0f3a33',CR='#cb3c23';
// contour lines of a height field: marching squares, joined up and written as smooth paths
function contours(w,h,st,f,lv){const nx=Math.round(w/st),ny=Math.round(h/st),v=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)v.push(f(i*st/w,j*st/h));const g=(i,j)=>v[j*(nx+1)+i];
 return lv.map(L=>{const at=new Map,put=(a,b)=>{for(const[p,q]of[[a,b],[b,a]]){const k=p.join();at.has(k)?at.get(k).push(q):at.set(k,[q])}};
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=g(i,j),b=g(i+1,j),c=g(i+1,j+1),d=g(i,j+1),r=(p,q)=>(L-p)/(q-p),T=[i+r(a,b),j],R=[i+1,j+r(b,c)],B=[i+r(d,c),j+1],l=[i,j+r(a,d)],n=(a>L)|(b>L)<<1|(c>L)<<2|(d>L)<<3,fx=p=>[+p[0].toFixed(3),+p[1].toFixed(3)];
   for(const[p,q]of({1:[[l,T]],2:[[T,R]],3:[[l,R]],4:[[R,B]],5:[[l,T],[R,B]],6:[[T,B]],7:[[l,B]],8:[[l,B]],9:[[T,B]],10:[[T,R],[l,B]],11:[[R,B]],12:[[l,R]],13:[[T,R]],14:[[l,T]]})[n]||[])put(fx(p),fx(q))}
  let out='';const walk=k=>{const ps=[k.split(',').map(Number)];let c=k;for(;;){const n=at.get(c);if(!n||!n.length)break;const q=n.pop(),qk=q.join(),m=at.get(qk);const x=m.findIndex(z=>z.join()==c);if(x>-1)m.splice(x,1);ps.push(q);c=qk}return ps};
  const draw=ps=>{if(ps.length<5)return;const P=ps.map(p=>[(p[0]*st).toFixed(1),(p[1]*st).toFixed(1)]);out+='M'+P[0].join(' ');for(let i=1;i<P.length-1;i++)out+='Q'+P[i].join(' ')+' '+[((+P[i][0]+ +P[i+1][0])/2).toFixed(1),((+P[i][1]+ +P[i+1][1])/2).toFixed(1)].join(' ');out+='L'+P.at(-1).join(' ')};
  for(const[k,n]of at)if(n.length==1)draw(walk(k));for(const[k,n]of at)while(n.length)draw(walk(k));return out})}
const hills=hs=>(x,y)=>hs.reduce((s,[cx,cy,a,sx,sy,t=0])=>{const c=Math.cos(t),d=Math.sin(t),u=((x-cx)*c+(y-cy)*d)/sx,v=(-(x-cx)*d+(y-cy)*c)/sy;return s+a*Math.exp(-u*u-v*v)},0)+.035*Math.sin(x*9+y*5)+.03*Math.sin(y*13-x*4);
const mapOf=(w,h,hs,n,o='')=>{const cs=contours(w,h,20,hills(hs),N?Array.from({length:n},(_,i)=>.1+i*.92/n):[]);return svg(`0 0 ${w} ${h}`,cs.map((d,i)=>`<path d="${d}" fill="none" stroke="${LN}" stroke-width="${i%4==3?2.3:1.15}" opacity="${i%4==3?.85:.62}"/>`).join(''),'map',`preserveAspectRatio="xMidYMid slice" ${o}`)};
let kept={};const once=(k,f)=>kept[k]??=f();
// the lines of one question: even at both ends, pressed aside where the words are. h is how tall the question is; the drawing is 0 to 100 and stretches
const soft=t=>{t=Math.max(0,Math.min(1,t));return t*t*t*(t*(t*6-15)+10)};
function stream(side,wide,seed,h){const n=Math.max(5,Math.min(40,Math.round(h/(wide?30:34)))),T=Math.min(n*4.6,wide?62:46)/h*100,a=side?3:-60,b=side?160:97,r=rnd(seed+3),am=(6+r()*5)/h*100,ph=r()*6,s=['','','',''];
 for(let i=0;i<n*2;i++){const y0=(i+.5)*50/n,top=i<n,k=(top?i:2*n-1-i)/n,edge=top?1.2+k*T:98.8-k*T;let p='';for(let x=-10;x<=110;x+=4){const u=wide?soft((x-a)/31)*soft((b-x)/31):soft((x+20)/24)*soft((120-x)/24),y=y0+(edge-y0)*u+Math.sin(x*.075+ph+i*.13)*am*(1-u)*(wide?1:.4);p+=(x==-10?'M':'L')+x+' '+y.toFixed(2)}
  const q=i%4==1?1:0;s[q]+=p;if(k>.62)s[2+q]+=p}return s}
const flow=(c,a,b,k)=>`<svg class="${k}" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="${c}"><path d="${a}" stroke-width="1.15" opacity=".75" vector-effect="non-scaling-stroke"/><path d="${b}" stroke-width="2.2" vector-effect="non-scaling-stroke"/></g></svg>`;
function lay(e,i,g){const st=e.querySelector('.st');if(!st)return;const h=e.offsetHeight||{long:400,scale:330,any:360,one:320}[e.className.match(/k-(\w+)/)[1]]||270;if(Math.abs(h-(e.lh||0))<9)return;e.lh=h;const w=g.W>=680,[a,b,c,d]=stream(w&&i%2,w,i,h);st.innerHTML=flow(LN,a,b,'cold')+flow(CR,c,d,'hot')}
design({id:'lines',name:'Fine lines',fontcss:'family=Outfit:wght@300;400;500;600',fonts:["300 {} Outfit","500 {} Outfit"],cycle:4,
sample:{t:'Spring trip',qs:[q('short','What’s your name?'),c('one','Which weekend works for you?','April 10','April 17','April 24'),q('scale','How far do you like to walk?',{lo:'Around the block',hi:'All day long',f:{on:1,t:'What’s the longest walk you’ve done?'}}),c('any','What would you like to do there?','See the lake','Visit the town','Take photos','Do nothing at all'),q('yn','Can you bring a car?'),q('long','Anything else we should plan for?')]},
css:`#form{--ink:${DK};--fc:${CR};background:${BG};font-family:Outfit,system-ui,sans-serif;font-weight:400}
.head h2{font-weight:300;letter-spacing:-.03em;line-height:1.03}
.lb{font-weight:500;line-height:1.28}.w{border:1.5px solid ${LN};border-radius:12px;background:${BG};min-height:56px;padding:13px 17px;font-size:19px}
.op{display:flex;align-items:center;gap:11px;border:1.5px solid ${LN};border-radius:30px;background:${BG};min-height:54px;padding:9px 23px 9px 15px;font-weight:500}
.op .mk svg{width:22px;height:22px;fill:none;stroke:${LN};stroke-width:1.700;--mr:5}.op .mk path,.op .mk .dot{opacity:0}.op .mk path{stroke-width:2.600;stroke-linecap:round;stroke-linejoin:round}.on .mk svg{stroke:#fff}.on .mk path{opacity:1}.on .mk .dot{opacity:1;fill:#fff;stroke:none}
.op.on{background:${DK};color:#fff;border-color:${DK};box-shadow:0 0 0 4px ${BG},0 0 0 5.500px ${CR},0 0 0 10px ${BG},0 0 0 11px ${CR}}
.opts{gap:20px 22px;padding:4px 0}.wordy{display:grid}.wordy .op{border-radius:20px}
.r{font-weight:600;font-size:18px;min-height:78px}.r .mk svg{width:74px;height:74px}.r.on{color:#fff}.r .c{fill:${BG};stroke:${LN};stroke-width:1.400}.r .k{fill:none;stroke:${LN};stroke-width:1.300}.r.on .c{fill:${DK};stroke:${DK}}.r.on .k{stroke:${CR};stroke-width:1.700}.sc{max-width:440px}
.nu button{border:1.5px solid ${LN};border-radius:28px;width:54px;height:54px;background:${BG}}.nu{gap:12px;max-width:270px}.nu .w{text-align:center}.date{max-width:270px}
.go{background:${CR};color:#fff;border-radius:32px;min-height:62px!important;padding:0 42px!important;font-weight:600!important}.nav .alt{border:1.5px solid ${DK};border-radius:32px;min-height:62px;font-weight:500;background:${BG}}
.fo{border-left:1.5px solid ${CR};box-shadow:-5px 0 0 ${BG},-6.500px 0 0 ${CR};padding-left:18px;margin-left:8px}.fo .lb{font-size:18px!important;margin-bottom:9px!important;letter-spacing:0!important;font-weight:500!important}
.sub{font-size:18px;margin-top:12px}dt{font-size:16px}dd{font-size:21px;font-weight:500}.no2{font-weight:400;opacity:.8}.map{width:100%;height:100%}
@media(prefers-reduced-motion:no-preference){.move .map{animation:sweep 40s ease-in-out infinite alternate;animation-delay:var(--t,0s)}.move .op{transition:box-shadow .45s cubic-bezier(.2,1.600,.4,1),background-color .25s,color .25s}}
@keyframes sweep{from{transform:scale(1.02)}to{transform:scale(1.13) translate(1.500%,-1.500%)}}`,
simple:`.bk{left:0;right:0;top:0;height:1300px;overflow:hidden}
.head{max-width:720px;margin:0 auto;padding:clamp(120px,calc(var(--u)*17),190px) 28px 44px}.head h2{font-size:clamp(46px,calc(var(--u)*8),76px)}.y3 .head h2{font-size:clamp(38px,calc(var(--u)*6),54px)}.y4 .head h2{font-size:clamp(30px,calc(var(--u)*4.300),40px);line-height:1.12}
.land{left:0;right:0;top:0;height:clamp(230px,calc(var(--u)*34),400px);overflow:hidden}.land::after{content:'';position:absolute;left:0;right:0;bottom:0;height:62%;background:linear-gradient(180deg,${BG}00,${BG}e0 62%,${BG})}
.qs,.foot{max-width:720px;margin:0 auto;padding:0 28px}.q{padding-top:26px;padding-bottom:30px;border-top:1.5px solid ${LN}}.q::before{content:'';position:absolute;left:0;top:-1.500px;width:0;border-top:4px solid ${CR}}.did::before{width:100%}
.nos{top:22px}.N .nos{top:0}.lb{font-size:21px;margin-bottom:14px}.t4 .lb{font-size:19px;line-height:1.4}.long{min-height:150px}
.foot{padding-bottom:90px;padding-top:16px}.done{border-top:1.5px solid ${LN}}.done>div{padding:16px 0;border-bottom:1.5px solid ${LN}}
@media(prefers-reduced-motion:no-preference){.move .q::before{transition:width .9s cubic-bezier(.5,0,.2,1)}}`,
full:`.head{height:clamp(420px,calc(var(--u)*56),640px);display:flex;flex-direction:column;justify-content:center;align-items:flex-start;padding:50px calc(var(--u)*7)}.later .head,.is-done .head{height:300px}
.land{left:0;right:0;top:0;height:clamp(420px,calc(var(--u)*56),640px);overflow:hidden}.later .land,.is-done .land{height:300px}.lbl{background:${BG};padding:clamp(20px,calc(var(--u)*3),36px) clamp(22px,calc(var(--u)*3.400),44px) clamp(24px,calc(var(--u)*3.400),42px);border:1.5px solid ${LN};outline:1.5px solid ${LN};outline-offset:6px;max-width:100%}
.head h2{font-size:clamp(50px,calc(var(--u)*10),118px);max-width:8.500em}.y3 .head h2{font-size:clamp(40px,calc(var(--u)*6.500),76px)}.y4 .head h2{font-size:clamp(31px,calc(var(--u)*4.200),50px);line-height:1.1}
.q{padding:clamp(70px,calc(var(--u)*8.500),110px) calc(var(--u)*6)}.N .q{padding:62px 24px 66px}.st{left:-4%;width:108%;top:0;bottom:0}.st svg{position:absolute;left:0;top:0;width:100%;height:100%}.st .hot{clip-path:inset(0 100% 0 0)}.did .st .hot{clip-path:inset(0 0 0 0)}
.W .qi{width:58%;max-width:680px}.W .rt .qi{margin-left:auto}
.lb{font-size:clamp(28px,calc(var(--u)*3.700),44px);font-weight:400;letter-spacing:-.025em;line-height:1.14;margin-bottom:24px}.t3 .lb{font-size:clamp(22px,calc(var(--u)*2.500),30px);letter-spacing:-.01em;line-height:1.26}.t4 .lb{font-size:20px;letter-spacing:0;line-height:1.42;font-weight:500}
.w{font-size:23px;min-height:72px;border-radius:36px;padding:18px 30px}.long{border-radius:28px;min-height:180px;font-size:20px}.fo .w{border-radius:22px;min-height:60px;font-size:19px;padding:16px 22px}
.nu{max-width:350px}.nu .w{font-size:58px;font-weight:300;min-height:104px;border-radius:52px;padding:6px;letter-spacing:-.03em}.nu button{width:66px;height:66px;border-radius:33px}
.op{font-size:20px;min-height:62px;border-radius:34px;padding:12px 28px 12px 19px}.r{font-size:20px;min-height:100px}.r .mk svg{width:98px;height:98px}.N .r .mk svg{width:76px;height:76px}.sc{max-width:540px}
.foot{padding:20px calc(var(--u)*6) 0;height:clamp(420px,calc(var(--u)*46),560px);display:flex;align-items:center;justify-content:center}.peak{left:0;right:0;top:0;bottom:0;overflow:hidden}.nav{justify-content:center}.go{width:176px;height:176px;border-radius:88px;font-size:26px!important;padding:0 16px!important;box-shadow:0 0 0 7px ${BG}}.is-done .go{font-size:21px!important}.foot .alt{background:${BG}}
.done{padding:10px calc(var(--u)*7) 30px;max-width:900px}.done>div{padding:18px 0;border-bottom:1.5px solid ${LN}}dd{font-size:clamp(23px,calc(var(--u)*2.800),32px);font-weight:400;letter-spacing:-.015em;line-height:1.25}
@media(prefers-reduced-motion:no-preference){.move .st{animation:run var(--rs,15s) ease-in-out infinite alternate;animation-delay:calc(var(--t,0s) - var(--i)*4s)}.move .st .hot{transition:clip-path 1.700s cubic-bezier(.45,0,.2,1)}}
@keyframes run{from{transform:translateX(-1.600%)}to{transform:translateX(1.600%)}}`,
rk:j=>svg('0 0 80 80',N(j,i=>`<ellipse class="k" cx="${40+i*.5}" cy="${40-i*.4}" rx="${19+i*4.300}" ry="${18.500+i*4}" transform="rotate(${i*23} 40 40)"/>`)+'<circle class="c" cx="40" cy="40" r="15.500"/>'),
back:g=>{const m=g.full?once('f'+(g.W<680),()=>g.W<680?mapOf(520,760,[[.75,.18,.95,.34,.2],[.2,.85,.9,.4,.22,.4],[.9,.7,.4,.2,.2]],15):mapOf(1300,720,[[.76,.36,1,.2,.34,.5],[.93,.86,.55,.18,.25],[.18,.12,.5,.22,.3],[.3,.98,.62,.26,.2]],17)):once('s'+(g.W<680),()=>g.W<680?mapOf(520,380,[[.72,.3,1,.3,.4,.5],[.05,.1,.5,.3,.4]],12):mapOf(1300,440,[[.72,.34,1,.17,.42,.6],[.2,.05,.7,.2,.5],[1,.8,.5,.15,.4]],13));
 return`<div class="a land" aria-hidden="true">${m}</div>`},
head:g=>g.full?`<div class="lbl">${g.h2}${g.sub}</div>`:g.h2+g.sub,
spot(c){const n=2+(c.i*3+1)%4,g=(k,w)=>N(n,i=>`<ellipse cx="${20+i*.5}" cy="${20-i*.4}" rx="${3.6+i*3.9}" ry="${3.1+i*3.5}" transform="rotate(${c.i*37+i*19} 20 20)" fill="${i?'none':k}" stroke="${k}" stroke-width="${w}"/>`);return spot(g(LN,1.2).replace(`fill="${LN}"`,'fill="none"'),g(CR,1.7))},
under:(c,full)=>full?'<div class="a st" aria-hidden="true"></div>':'',
after(f,g){this.g=g;if(g.full)f.querySelectorAll('.q').forEach((e,i)=>{e.classList.toggle('rt',i%2==1);lay(e,i,g)})},
relay(f){if(this.g?.full)f.querySelectorAll('.q').forEach((e,i)=>lay(e,i,this.g))},
upd(f,w){if(this.g?.full)lay(w,+w.style.getPropertyValue('--i'),this.g)},
foot:(g,nav)=>g.full?`<div class="a peak" aria-hidden="true">${once('p'+(g.W<680),()=>g.W<680?mapOf(520,620,[[.5,.5,1.05,.36,.3],[.05,.95,.4,.3,.2]],16):mapOf(1300,640,[[.5,.5,1.05,.2,.42],[.1,.9,.6,.2,.3],[.92,.85,.5,.16,.3]],17))}</div>`+nav:nav});

}
