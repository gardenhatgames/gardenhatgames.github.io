/* Level 1, the relaxed form: groups of questions are layers of a landscape. Halloween's art first, then the form. */
{
const{esc,opts,kind,hit}=FL;
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,C=(x,y,r,f,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`,E=(x,y,a,b,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`,R=(x,y,w,h,f,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`,L=(d,c,w,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`,G=(x,y,s,h)=>`<g transform="translate(${x} ${y}) scale(${s})">${h}</g>`;
// a part that can move: its class says how, x and y are the point it turns around, d starts it that many seconds in
const M=(c,x,y,h,d=0)=>`<g class="${c}" style="transform-origin:${x}px ${y}px${d?`;--d:${d}s`:''}">${h}</g>`;
const bat=(x,y,s)=>G(x,y,s,M('fly',0,0,M('flap',0,0,P('M0 0Q-6-8-10-4Q-22-16-40-6Q-30-4-28 6Q-18 0-12 8Q-6 4 0 12Q6 4 12 8Q18 0 28 6Q30-4 40-6Q22-16 10-4Q6-8 0 0Z','#1b1030'),y%4),x%13));
const D={
pumpkin:E(50,72,44,30,'#e8741e')+E(50,72,27,30,'#f58d2e')+E(50,72,11,30,'#ffa648')+P('M72 47Q96 54 94 74Q90 96 64 101Q84 78 72 47Z','#b9500f')+P('M46 46Q44 30 34 26L42 20Q54 28 55 46Z','#4f7a35'),
grave:P('M22 102V42Q24 12 52 12Q80 14 80 44V102Z','#8f87a8')+P('M64 15Q80 22 80 44V102H68V44Q70 26 64 15Z','#665d82')+L('M50 32V62M39 43H61','#4b4266',6)+P('M10 102Q16 90 24 100Q34 88 42 102Z','#6f8f4d'),
cat:M('tail',36,98,L('M36 98Q8 96 14 70Q18 56 8 50','#c9a8ef',12))+P('M34 102Q24 66 44 48L40 24L52 34H62L74 24L70 50Q84 74 78 102Z','#120b20','stroke="#c9a8ef" stroke-width="4" stroke-linejoin="round"')+M('tail',36,98,L('M36 98Q8 96 14 70Q18 56 8 50','#120b20',8))+M('blink',56,43,E(50,43,4,5,'#ffcf4a')+E(63,43,4,5,'#ffcf4a')+E(50,43,1.4,4.5,'#120b20')+E(63,43,1.4,4.5,'#120b20')),
ghost:M('float',50,100,P('M20 94Q16 20 52 16Q88 20 82 92Q74 102 67 90Q59 104 51 91Q43 104 36 91Q28 102 20 94Z','#f7f0ff')+P('M66 20Q88 32 82 92Q74 102 67 90Q76 50 66 20Z','#cfc1e6')+E(42,46,5,8,'#2a1747')+E(62,46,5,8,'#2a1747')+E(52,64,5,6,'#2a1747')),
};
// the big picture on top of the form: 1200 by 420, the part that matters is in the middle 600
const PIC=C(740,150,120,'#ffe9b0')+C(700,120,16,'#f4d58c')+C(770,190,22,'#f4d58c')+C(790,110,10,'#f4d58c')
 +P('M0 420V300Q180 220 380 290T800 280T1200 270V420Z','#5b2652')
 +P('M240 420Q420 340 600 338T980 420Z','#2a1640')
 // house
 +P('M470 360V210L530 170L590 210V360Z','#3a2158')+P('M448 218L530 146L612 218Z','#1b1030')
 +P('M590 360V150H680V360Z','#33194d')+P('M650 150H680V360H650Z','#241239')+P('M572 158L636 42L698 158Z','#1b1030')+P('M636 42L698 158H664Z','#120a22')+L('M636 42V18','#120a22',5)
 +P('M680 360V238H780V360Z','#3a2158')+P('M746 238H780V360H746Z','#28143f')+P('M664 246L700 200H766L800 246Z','#1b1030')+R(730,168,20,44,'#120a22')
 +[[500,238],[546,238],[500,300],[614,186],[614,250],[700,266],[742,266]].map(([x,y],i)=>P(`M${x-3} ${y+38}V${y+6}Q${x+11} ${y-10} ${x+25} ${y+6}V${y+38}Z`,i==2||i==5?'#ff9a2e':'#ffcf57')+L(`M${x+11} ${y-1}V${y+37}M${x-2} ${y+18}H${x+24}`,'#2a1640',3)).map((h,i)=>i==1||i==4||i==6?M('flick',0,0,h,i*.8):h).join('')
 +P('M612 362V318Q632 292 652 318V362Z','#120a22')+C(645,340,3,'#ffcf57')+P('M598 362H668L680 384H586Z','#1b1030')
 // tree
 +L('M350 392Q362 320 340 270Q330 230 350 180M346 292Q300 262 296 214M300 240Q276 236 266 214M342 250Q380 220 384 180M372 218Q398 210 408 190M350 180Q344 160 354 142','#1b1030',11)
 +Array.from({length:13},(_,i)=>i>4&&i<8?'':P(`M${806+i*32} 400V${346+(i%3)*4}l6-12l6 12V400Z`,'#1b1030')).join('')+L('M806 362H1200','#1b1030',5)
 +bat(470,96,1)+bat(560,60,.6)+bat(880,90,.8)+G(400,322,.62,D.pumpkin)+G(822,316,.72,D.grave);
const SC={sky:'linear-gradient(to top,#f5973f 34px,#a8405c 95px,#4a2266 150px,#2a1747 200px)',ti:'#fff1d6',tf:"700 40px 'Grenze Gotisch',Georgia,serif",a:'#4b3270',b:'#1d1332',fi:'#fff4e4',fb:'#ffd9a0',ac:'#ffb53f',ai:'#2a1400',pr:['pumpkin','cat','grave','ghost']};
// far: on a wide screen the whole picture shows, and its mirror image carries the hills on to both sides
const art=far=>`<svg viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax ${far?'meet':'slice'}" aria-hidden="true">${far?'<clipPath id="one"><path d="M-1-600H1201V900H-1Z"/></clipPath>'+['scale(-1 1)','matrix(-1 0 0 1 2400 0)','scale(1)'].map(t=>`<g transform="${t}"><g clip-path="url(#one)">${PIC}</g></g>`).join(''):PIC}</svg>`;
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');
const mini=q=>['yn','num','date'].includes(kind(q))&&q.t.length<46&&!q.f;
// small questions sit side by side; two rows to a layer, and a long form puts more on each, so there are never more than five layers
function layers(qs){const u=[];for(let i=0;i<qs.length;i++)mini(qs[i])&&qs[i+1]&&mini(qs[i+1])?u.push([qs[i],qs[++i]]):u.push([qs[i]]);
 const per=Math.max(u.length>2?2:1,Math.ceil(u.length/5)),out=[];for(let i=0;i<u.length;i+=per)out.push(u.slice(i,i+per).flat());return out}
const hill=(x,s)=>.5+.3*Math.sin(x*5+s*2.3)+.18*Math.sin(x*11+s*4.1);
const ridge=(s,c)=>`<svg class="ridge" viewBox="0 0 100 46" preserveAspectRatio="none" aria-hidden="true"><path d="M0 47${Array.from({length:41},(_,i)=>`L${i*2.5} ${(46-46*hill(i/40,s)).toFixed(1)}`).join('')}L100 47Z" fill="${c}"/></svg>`;

FL.levels.relaxed={look:{...SC,pic:PIC},fonts:["700 {} 'Grenze Gotisch'",'700 {} Figtree'],
css:`h2,p,fieldset,dl,dd{margin:0;padding:0;border:0}textarea{resize:none;overflow:hidden;display:block;width:100%}button{border:0;background:none}:focus-visible{outline:3px solid currentColor;outline-offset:2px}.only,.fx{display:none}
/* the form: every group of questions is a layer of the landscape */
#form{position:relative;color:var(--fi);background:var(--last);overflow:hidden;min-height:calc(100vh - var(--bar));display:flex;flex-direction:column}
.head{position:relative;color:var(--ti);background:var(--sky);text-align:center;padding-top:20px}
.head h2{font:var(--tf);font-size:clamp(33px,8.6vw,50px);line-height:1.05;padding:0 20px;max-width:640px;margin:0 auto;overflow-wrap:break-word;text-wrap:balance;outline:0;position:relative}
.head p{font-weight:600;padding:6px 20px 0;position:relative}
.head svg{display:block;width:100%;height:clamp(156px,26vw,280px);overflow:visible}
.flip svg{transform:scaleX(-1)}.small svg{height:130px}
.band{position:relative;background:var(--b);padding:10px 18px 70px}
.band:last-child{flex:1;padding-bottom:120px}
.ridge{position:absolute;left:0;bottom:calc(100% - 1px);width:100%;height:34px}
.prop{position:absolute;width:58px;height:58px;overflow:visible}
.in{position:relative;max-width:760px;margin:0 auto;display:flex;flex-wrap:wrap;align-content:flex-start;gap:26px 24px}
.f{flex:1 1 300px}.f.mini{flex:1 1 140px}.f.full{flex:1 1 100%}
.f legend,.f .lb{display:block;font-size:20px;font-weight:700;line-height:1.3;padding:0;margin-bottom:10px;overflow-wrap:break-word;text-wrap:pretty}
.w{width:100%;border:2px solid var(--fb);border-radius:12px;background:#fff;padding:10px 13px;font-size:17px;line-height:1.4;min-height:50px;color:#1b1b1f;color-scheme:light}
textarea.long{min-height:190px}
input.w[type=number],input.w[type=date]{max-width:220px}
.opts{display:flex;flex-wrap:wrap;gap:9px}
.opts label{position:relative;display:inline-flex;align-items:center;gap:10px;min-height:48px;max-width:100%;padding:8px 16px 8px 12px;background:#fff;color:#1b1b1f;border:2px solid var(--fb);border-radius:14px;line-height:1.25;cursor:pointer;overflow-wrap:anywhere}
.opts svg{flex:none;width:22px;height:22px;fill:none;stroke:#6a6970;stroke-width:2.2}
.opts svg path{stroke:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.opts .on,.rate .on{background:var(--ac);color:var(--ai);border-color:var(--ac);font-weight:700}
.opts .on svg,.opts .on svg path{stroke:currentColor}
.f input[type=radio],.f input[type=checkbox]{position:absolute;opacity:0;inset:0;width:100%;height:100%;margin:0;cursor:pointer}
label:has(:focus-visible){outline:3px solid var(--fi);outline-offset:3px}
.rate{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;max-width:340px}
.rate label{position:relative;display:grid;place-items:center;min-height:50px;background:#fff;color:#1b1b1f;border:2px solid var(--fb);border-radius:14px;font-weight:700;cursor:pointer}
.ends2{display:flex;justify-content:space-between;max-width:340px;font-size:14px;margin-top:5px;gap:20px}
.ends2 span:last-child{text-align:right}
.fo{margin:16px 0 0 14px;padding-left:16px;border-left:4px dotted var(--ac);animation:in .25s}
.fo .lb{font-size:18px}
@keyframes in{from{opacity:0;transform:translateY(-8px)}}
.nav{flex:1 1 100%;display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:6px}
.nav button{min-height:52px;padding:0 28px;border-radius:14px;font-size:18px;font-weight:700;background:var(--ac);color:var(--ai)}
.nav .alt{background:none;color:var(--fi);border:2px solid var(--fi);padding:0 20px}
.nav span{font-size:15px;font-weight:600}
dl{flex:1 1 100%}dt{font-weight:600;margin-top:16px;overflow-wrap:anywhere}dd{font-size:20px;font-weight:700;white-space:pre-wrap;overflow-wrap:anywhere}dd.no{font-weight:400;font-size:17px;font-style:italic}
dl .sub{margin-left:18px}

@media(min-width:900px){ .prop{width:72px;height:72px}.band{padding-bottom:86px}}
/* everything that moves, only in the form's own picture. Questions, boxes and buttons never do.
   --t is the moment the form was last drawn, so a change in the questions doesn't make the picture jump. */
@media(prefers-reduced-motion:no-preference){
 .move #form :is(.fly,.flap,.tail,.blink,.float,.flick,.mist){animation:var(--n) var(--s,6s) var(--e,ease-in-out) infinite;animation-delay:calc(var(--t,0s) - var(--d,0s))}
 .move #form .only{display:inline}.move #form .gone{display:none}
 .move .fly{--n:glide;--s:16s}.move .flap{--n:flap;--s:4.6s}
 .move .tail{--n:tail;--s:5s}.move .blink{--n:blink;--s:6.7s;--e:linear}
 .move .float{--n:float;--s:5s}
 .move .flick{--n:flick;--s:5.3s;--e:linear}
 .move #form .fx{display:block;position:absolute;left:0;right:0;bottom:0;height:clamp(156px,26vw,280px);overflow:hidden;pointer-events:none}
 .move .small .fx{height:130px!important}
 .move .mist{position:absolute;display:block;left:-40%;width:180%;bottom:-14px;height:110px;--n:drift;--s:52s;background:radial-gradient(closest-side,#f6c9b04d,#f6c9b000) 0 0/50% 100%}
 /* when you answer: the choice settles in, and the little figure by that question gives a hop */
 .move .opts label,.move .rate label{transition:background-color .2s,border-color .2s}
 .move .opts svg{transition:transform .3s cubic-bezier(.3,1.8,.5,1)}.move .opts .on svg{transform:scale(1.14)}
 .move .prop{transform-origin:50% 100%}.move .prop.hop{animation:hop .6s ease-out}
}
@keyframes glide{25%{transform:translate(30px,-12px) rotate(-4deg)}50%{transform:translate(54px,6px) rotate(4deg)}75%{transform:translate(18px,16px) rotate(2deg)}}
@keyframes flap{0%,52%,68%,84%,100%{transform:none}60%,76%,92%{transform:scale(.62,1.1)}}
@keyframes tail{0%,100%{transform:rotate(-4deg)}45%{transform:rotate(9deg)}60%{transform:rotate(6deg)}}
@keyframes blink{0%,96%,100%{transform:none}98%{transform:scaleY(.08)}}
@keyframes float{50%{transform:translateY(-7px)}}
@keyframes flick{0%,100%{opacity:1}12%{opacity:.82}20%{opacity:.97}47%{opacity:.7}55%{opacity:1}80%{opacity:.86}}
@keyframes drift{0%,100%{transform:translateX(-8%)}50%{transform:translateX(8%)}}
@keyframes hop{30%{transform:translateY(-12px) scale(.97,1.05)}65%{transform:scale(1.06,.94)}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}`,
open(root,api){
 root.innerHTML='<div id="form"></div>';const f=root.firstChild;
 const fit=t=>{t.style.height='auto';if(t.scrollHeight)t.style.height=t.scrollHeight+t.offsetHeight-t.clientHeight+'px'};
 const pages=()=>api.S.qs.filter(q=>q.t.trim()).reduce((p,q)=>{if(q.pg&&p.at(-1).length)p.push([]);p.at(-1).push(q);return p},[[]]);
 const mark={any:'<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M7 12.5l3.5 4L17 8"/>',one:'<circle cx="12" cy="12" r="10"/><path d="M12 12h.01" stroke-width="10"/>'};
 function field(q,all){const A=api.A,it=all.find(i=>i.id==q.id),fo=all.find(i=>i.par==it),k=it.k,T=esc(it.t);let h;
  if(it.o.length)h=`<fieldset><legend>${T}</legend><div class="opts ${k}">${it.o.map((s,j)=>`<label class="${FL.on(it,j,A)?'on':''}"><input ${FL.attrs(it,j,A)}><svg viewBox="0 0 24 24" aria-hidden="true">${mark[k]||mark.one}</svg>${esc(s)}</label>`).join('')}</div></fieldset>`;
  else if(k=='scale')h=`<fieldset><legend>${T}</legend><div class="rate">${[1,2,3,4,5].map(j=>`<label class="${A[it.id]===j?'on':''}"><input ${FL.attrs(it,j,A)}>${j}</label>`).join('')}</div><div class="ends2"><span>${esc(it.lo)}</span><span>${esc(it.hi)}</span></div></fieldset>`;
  else h=`<label class="lb" for="a-${it.id}">${T}</label>`+(k=='long'?FL.pen(it,A,3,'class="w long"'):FL.pen(it,A,0,'class="w"'));
  if(fo)h+=`<div class="fo"${FL.live(fo,A)?'':' hidden'}><label class="lb" for="a-${fo.id}">${esc(fo.t)}</label>${FL.pen(fo,A,1,'class="w"')}</div>`;
  return`<div class="f${mini(q)?' mini':k=='long'||k=='any'?' full':''}">${h}</div>`}
 function draw(){const ps=pages(),n=ps.length,all=api.items,A=api.A,done=api.done,page=Math.min(api.page,n-1);api.stay(page);
  const bs=done?[0]:ps[page].length?layers(ps[page]):[0],m=bs.length,col=i=>mix(SC.a,SC.b,m>1?i/(m-1):.35);
  f.style.setProperty('--t',-performance.now()/1000+'s');
  for(const[k,v]of Object.entries({fi:SC.fi,fb:SC.fb,ac:SC.ac,ai:SC.ai,ti:SC.ti,tf:SC.tf,sky:SC.sky,last:col(m-1)}))f.style.setProperty('--'+k,v);
  const nav=done?`<div class="nav"><button data-n="again">Fill it out again</button>${api.live?'':'<button class="alt" data-n="edit">Change the questions</button>'}</div>`
   :ps[page].length?`<div class="nav"><button data-n="${page<n-1?'next':'end'}">${page<n-1?'Next':'Submit'}</button>${page?'<button class="alt" data-n="back">Back</button>':''}${n>1?`<span>Page ${page+1} of ${n}</span>`:''}</div>`:'';
  const said=it=>{const a=FL.text(it,A);return`<div${it.par?' class="sub"':''}><dt>${esc(it.t)}</dt><dd${a?'':' class="no"'}>${esc(a)||'Left blank'}</dd></div>`};
  const body=i=>done?`<dl>${all.filter(it=>FL.live(it,A)).map(said).join('')}</dl>`:bs[i]?bs[i].map(q=>field(q,all)).join(''):'<p>Your questions will show up here as you add them.</p>';
  f.innerHTML=`<div class="head${page%2?' flip':''}${page||done?' small':''}"><h2 id="fh" tabindex="-1">${esc(done?api.live?'Thank you!':'All done':api.title)}</h2>${done?`<p>${api.live?'Your answers were sent. Here’s what you wrote.':'Here’s what you wrote. This is a preview, so nothing was sent.'}</p>`:''}${art(f.clientWidth/(page||done?130:Math.min(280,Math.max(156,innerWidth*.26)))>2.86)}<div class="fx haunted" aria-hidden="true"><i class="mist"></i></div></div>`
   +bs.map((_,i)=>{const s=i+page*3+1,x=i%2?.16:.84;return`<section class="band" style="--b:${col(i)}">${ridge(s,col(i))}${i>0?`<svg class="prop" viewBox="0 0 100 100" aria-hidden="true" style="left:calc(${x*100}% - 30px);bottom:calc(100% + ${(34*hill(x,s)-7).toFixed(0)}px)">${D[SC.pr[(i+page)%4]]}</svg>`:''}<div class="in">${body(i)}${i==m-1?nav:''}</div></section>`}).join('');
  f.querySelectorAll('textarea').forEach(fit)}
 // the figure standing right after a question, or else right before it, gives a hop when you answer
 f.addEventListener('change',e=>{const b=e.target.closest('.band'),p=(b?.nextElementSibling||b)?.querySelector('.prop');if(!p)return;p.classList.remove('hop');void p.getBoundingClientRect();p.classList.add('hop');p.onanimationend=e=>{if(e.target==p)p.classList.remove('hop')}});
 f.addEventListener('click',e=>{const n=e.target.dataset?.n;if(n=='edit')api.edit();if(n=='again')api.again();if(n=='next')api.turn(api.page+1);if(n=='back')api.turn(api.page-1);if(n=='end')api.turn(0,true)});
 return{draw,move(m){f.style.setProperty('--t',-performance.now()/1000+'s');root.classList.toggle('move',m)},
  mark(it,el){const w=el.closest('.f');w.querySelectorAll('.opts label,.rate label').forEach(l=>l.classList.toggle('on',l.firstChild.checked));
   const fo=w.querySelector('.fo');if(fo&&!it.par){fo.hidden=!hit(it.q,api.A[it.id]);if(!fo.hidden)fit(fo.querySelector('textarea'))}
   if(el.tagName=='TEXTAREA')fit(el)}}}};
}
