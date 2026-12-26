/* The results of one form, drawn from its answers. FL.results(box, {...}) shows them in any element:
   for the owner   {form, rows:[{t:time, a:{q1:'…'}}], sheet:'https://…'}   everything, and a press on anything filters the rest
   for the people  {form, n:30, c:{q1:[4,9]}, mine:{q1:'…'}}                 only the charts of questions with fixed choices
   The colours, the lettering and the picture on top come from the form's own template. Needs core.js; load it after relaxed.js. */
{
const{esc}=FL,rx=FL.relaxed;
if(rx)FL.relaxed=SC=>Object.assign(rx(SC),{look:SC}); // the templates with a place hand their picture and colours over by themselves
// the simple designs: [behind the title, title, charts, written answers, letters, bars, title font, letters' font]
const PLAIN={
 soft:['linear-gradient(110deg,#fbd9c9,#e9cdf0)','#2c2140','#fff7f4','#f6e8f3','#2c2140','#93397c',"600 {} 'Plus Jakarta Sans'","'Plus Jakarta Sans'"],
 paper:['#eee3cb','#23392f','#faf6ec','#f1ead8','#23392f','#4a7862',"500 {} 'Cormorant Garamond'","'EB Garamond'"],
 shapes:['#f8b91c','#17130f','#f7f2e8','#f5cfd4','#17130f','#2541b2',"400 {} 'Archivo Black'",'Archivo'],
 lines:['#d5e8dd','#0f3a33','#eaf3ee','#dbebe2','#0f3a33','#2f8371','300 {} Outfit','Outfit'],
 dark:['#10131c','#f3f5fb','#161a26','#1f2535','#f3f5fb','#ff7a3d','400 {} Sora','Sora'],
 tiles:['#a9c9e6','#13294d','#fbfaf5','#e9ece6','#13294d','#1f4a8c','600 {} Jost','Jost'],
 letters:['#d5152e','#fff','#fff','#f0f0ee','#111110','#d5152e',"700 {} 'Bodoni Moda'","'Archivo Narrow'"],
 ink:['#fdfdfb','#1c1d20','#f7f7f4','#ecece8','#1c1d20','#4b505a',"500 {} 'Shippori Mincho'","'Zen Kaku Gothic New'"],
 frost:['linear-gradient(120deg,#bfcbff,#e8d3fb 60%,#ffd9cf)','#1b2152','#e8ecfb','#d9dff8','#1b2152','#2f49e0','700 {} Urbanist','Urbanist'],
 stripes:['linear-gradient(to top,#97301f 12px,#d2502a 12px,#d2502a 24px,#ea7f27 24px,#ea7f27 36px,#f2b134 36px,#f2b134 48px,#fdf1dc 48px)','#43200f','#fdf6e8','#f9e6c8','#43200f','#c2481f','400 {} Caprasimo',"'DM Sans'",'64px'],
 terrazzo:['#f0d9cf','#2b2a2c','#f4efe5','#d9e3d9','#2b2a2c','#2f5d50','600 {} Fraunces','Lexend'],
 marble:['#17181a','#d9b866','#f8f7f5','#eceae4','#222326','#a07a30','500 {} Cinzel','Mulish']};
const hex=/^#[0-9a-f]{6}$/i,mix=(a,b,t)=>hex.test(a)&&hex.test(b)?'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join(''):a;
// letters and bars have to stand out in every template: the ground moves away from the letters first, then the bars take the title's colour
const lum=h=>[1,3,5].reduce((s,i,k)=>{const v=parseInt(h.substr(i,2),16)/255;return s+[.2126,.7152,.0722][k]*(v<=.03928?v/12.92:((v+.055)/1.055)**2.4)},0),gap=(a,b)=>{a=lum(a);b=lum(b);return(Math.max(a,b)+.05)/(Math.min(a,b)+.05)};
function clear(k){if(![k.a,k.b,k.fi,k.ac].every(x=>hex.test(x)))return k;const away=lum(k.fi)>.4?'#000000':'#ffffff';
 if(gap(k.fi,k.a)<3.4&&gap(k.fi,k.b)>7)k.a=mix(k.b,k.fi,.09);
 for(const g of['a','b'])for(let i=0;i<9&&(gap(k.fi,k[g])<4.6||(g=='a'&&away<'#1'&&gap(k.ac,k.a)<3.1));i++)k[g]=mix(k[g],away,.09);
 if(gap(k.ac,k.a)<3.05)k.ac=hex.test(k.ti)&&gap(k.ti,k.a)>=3.05?k.ti:k.fi;return k}
const lookOf=tp=>{const p=PLAIN[tp],s=FL.themes?.[tp]?.levels?.relaxed?.look;
 if(s)return clear({...s,a:mix(s.a,s.b,.35),font:s.font||"700 {} 'Grenze Gotisch'",body:'Figtree'});
 const[sky,ti,a,b,fi,ac,font,body,pad]=p||PLAIN.soft;return{sky,ti,a,b,fi,ac,font,body,pad}};

/* ---------- counting ---------- */
// "Candy, Drinks" back into the choices it was made of; a choice may have a comma in it. null: it holds something that isn't a choice now
const picks=(s,o)=>{const dead={},L=o.map((t,i)=>[t,i]).sort((a,b)=>b[0].length-a[0].length),go=p=>{if(p==s.length+2)return[];if(dead[p])return null;
 for(const[t,i]of L){const e=p+t.length;if(s.startsWith(t,p)&&(e==s.length||s.startsWith(', ',e))){const r=go(e+2);if(r)return[i,...r]}}dead[p]=1;return null};const r=go(0);return r&&[...new Set(r)]};
const day=(s,o)=>{const[y,m,d]=s.split('-');return new Date(y,m-1,d||1).toLocaleDateString(undefined,o)};
const isDay=s=>/^\d{4}-\d\d-\d\d$/.test(s),val=(r,it)=>{const v=r.a[it.id];return v==null?'':String(v).trim()},dec=x=>String(Math.round(x*10)/10);
// one question as bars: their names, and which of them an answer belongs to
function chart(it,rows){const B=[],at=new Map,add=(k,t,x={})=>{if(!at.has(k)){at.set(k,B.length);B.push({t,...x})}return at.get(k)};let of,avg='';
 const vals=rows.map(r=>val(r,it)).filter(Boolean),odd=v=>B.filter(b=>b.odd).length<5||at.has('?'+v)?add('?'+v,v,{odd:1}):add('?','Something else',{odd:1}); // an answer to an older version of the question
 const mean=()=>{const n=vals.map(Number).filter(isFinite);if(n.length>1)avg=dec(n.reduce((a,b)=>a+b)/n.length)};
 if(it.k=='scale'){for(let i=1;i<6;i++)add(String(i),String(i),{e:i==1?it.lo:i==5?it.hi:''});mean();of=v=>at.has(v)?[at.get(v)]:[odd(v)]}
 else if(it.k=='num'){mean();const n=[...new Set(vals.map(Number).filter(isFinite))].sort((a,b)=>a-b);
  if(n.length<=8){n.forEach(x=>add(String(x),String(x)));of=v=>isFinite(v)?[at.get(String(Number(v)))]:[odd(v)]}
  else{const lo=n[0],hi=n.at(-1),whole=n.every(Number.isInteger),raw=(hi-lo)/6,p=10**Math.floor(Math.log10(raw)),st=Math.max(whole?1:0,[1,2,5,10].map(k=>k*p).find(k=>k>=raw)),a=Math.floor(lo/st);
   for(let i=a;i<=Math.floor(hi/st);i++)add(i,whole?st==1?String(i):`${i*st} to ${(i+1)*st-1}`:`${dec(i*st)} to ${dec((i+1)*st)}`);of=v=>isFinite(v)?[at.get(Math.floor(v/st))]:[odd(v)]}}
 else if(it.k=='date'){const d=[...new Set(vals.filter(isDay))].sort(),cut=d.length<=10?10:new Set(d.map(x=>x.slice(0,7))).size<=12?7:4,yr=new Set(d.map(x=>x.slice(0,4))).size>1;
  d.forEach(x=>{const k=x.slice(0,cut);if(!at.has(k))add(k,cut==10?day(x,{weekday:'short',month:'short',day:'numeric',...(yr?{year:'numeric'}:{})}):cut==7?day(k+'-01',{month:'long',year:'numeric'}):k)});of=v=>isDay(v)?[at.get(v.slice(0,cut))]:[odd(v)]}
 else{it.o.forEach((t,i)=>at.has(t)||add(t,t));of=it.k=='any'?v=>picks(v,B.filter(b=>!b.odd).map(b=>b.t))||[odd(v)]:v=>at.has(v)?[at.get(v)]:[odd(v)]}
 const hits=rows.map(r=>{const v=val(r,it);return v?of(v):[]});return{it,B,hits,avg}}

const CHART={one:1,any:1,yn:1,scale:1,num:1,date:1},OPEN={one:1,any:1,yn:1,scale:1};
// everything the page needs to know, worked out once
function read(d){const items=FL.items(d.form),own=!!d.rows;
 if(!own){const cs=items.filter(it=>OPEN[it.k]&&!it.par&&Array.isArray(d.c?.[it.id])).map(it=>{const c=chart(it,[]),n=d.c[it.id],v=d.mine?.[it.id];return{it,B:c.B,avg:'',sum:c.B.map((_,i)=>n[i]|0),me:v==null||v===''?[]:it.k=='any'?picks(String(v),it.o)||[]:[c.B.findIndex(b=>b.t==String(v))]}});return{own,n:d.n,cs,ws:[]}}
 const rows=d.rows,cs=items.filter(it=>CHART[it.k]&&!it.par).map(it=>chart(it,rows)),ws=items.filter(it=>!CHART[it.k]||it.par).map(it=>{
  const m=new Map;rows.forEach((r,i)=>{const v=val(r,it);if(!v)return;const k=v.toLowerCase().replace(/\s+/g,' ');m.has(k)?m.get(k).r.push(i):m.set(k,{t:v,r:[i]})});
  const L=[...m.values()];return{it,L,tiny:it.k=='short'&&L.every(x=>x.t.length<34)}});
 return{own,n:rows.length,cs,ws,rows}}
// who is left. f: {q3:[0,2], q1:[5]} the pressed bars or answers of each question; any of them within one question, all questions together
const left=(M,f,but)=>{let on=M.rows.map(()=>true);for(const id in f){if(id==but)continue;const c=M.cs.find(c=>c.it.id==id),w=M.ws.find(w=>w.it.id==id);
 on=on.map((x,i)=>x&&(c?c.hits[i].some(j=>f[id].includes(j)):f[id].some(j=>w.L[j]?.r.includes(i))))}return on};

/* ---------- drawing ---------- */
const TICK='<svg class="tk" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.600 5L19 7"/></svg><span class="sr">Your answer: </span>';
function view(d,M,f={},K=lookOf(d.form.tp)){const any=Object.keys(f).length>0,sums=M.cs.map(c=>c.sum||c.B.map((_,j)=>c.hits.filter(h=>h.includes(j)).length)),top=Math.max(1,...sums.flat());
 const pct=(a,b)=>b?Math.round(a/b*100)+'%':'';
 const bars=(c,ci)=>{const it=c.it,id=it.id,on=M.own&&any?left(M,f,id):null,own=f[id],oth=on&&Object.keys(f).some(k=>k!=id),all=c.sum?M.n:c.hits.filter(h=>h.length).length,long=Math.max(...c.B.map(b=>b.t.length+(b.e?b.e.length+2:0)))>19;
  return`<section class="ch${long?' long':''}"><h3>${esc(it.t)}</h3>${c.avg?`<p class="av">${c.avg} on average</p>`:''}<ul>${c.B.map((b,j)=>{const full=sums[ci][j],now=on?c.hits.filter((h,i)=>on[i]&&h.includes(j)).length:full,me=c.me?.includes(j),T=M.own?'button':'div';
   return`<li><${T}${M.own?` type="button" data-q="${id}" data-j="${j}" aria-pressed="${!!own?.includes(j)}"`:''} data-k class="b${own&&!own.includes(j)?' off':''}"><span class="n${me?' me':''}">${me?TICK:''}<span>${esc(b.t)}${b.e?` <i>${esc(b.e)}</i>`:''}</span></span><span class="r"><span class="al" style="width:${(full/top*100).toFixed(2)}%"></span><span class="no" data-k style="width:${(now/top*100).toFixed(2)}%"></span></span><span class="v" data-k="t">${now}${oth?`<i>of ${full}</i>`:full?`<i>${pct(full,all)}</i>`:''}</span></${T}></li>`}).join('')}</ul></section>`};
 const said=w=>{const id=w.it.id,on=any?left(M,f,id):null,own=f[id],k=w.L.reduce((s,x)=>s+x.r.length,0);
  return`<section class="sd">${w.it.par?`<p class="af">${esc(w.it.par.t)}</p>`:''}<h3>${esc(w.it.t)}</h3>${w.L.length?`<ul class="${w.tiny?'tiny':'list'}">${w.L.map((x,j)=>`<li data-k${on&&!x.r.some(i=>on[i])?' hidden':''}><button type="button" data-q="${id}" data-j="${j}" aria-pressed="${!!own?.includes(j)}" data-k class="s${own&&!own.includes(j)?' off':''}">${esc(x.t)}${x.r.length>1?`<b data-k="t">${on&&!own?.includes(j)?x.r.filter(i=>on[i]).length||x.r.length:x.r.length}</b>`:''}</button></li>`).join('')}</ul>`:'<p class="nil">No answers yet</p>'}</section>`};
 const many=n=>n==1?'1 answer':n+' answers',shown=any?left(M,f).filter(Boolean).length:M.n;
 const name=(id,j)=>{const c=M.cs.find(c=>c.it.id==id),t=c?c.B[j].t+(c.B[j].e?', '+c.B[j].e:''):M.ws.find(w=>w.it.id==id).L[j].t;return t.length>34?t.slice(0,32).trim()+'…':t};
 const art=K.pic?`<svg viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><clipPath id="one"><path d="M-1-600H1201V900H-1Z"/></clipPath>${['scale(-1 1)','matrix(-1 0 0 1 2400 0)','scale(1)'].map(t=>`<g transform="${t}"><g clip-path="url(#one)">${K.pic}</g></g>`).join('')}</svg>`:'';
 const hill=(x,s)=>.5+.3*Math.sin(x*5+s*2.3)+.18*Math.sin(x*11+s*4.1),ridge=(s,c)=>!K.pic?'':`<svg class="ridge" viewBox="0 0 100 46" preserveAspectRatio="none" aria-hidden="true"><path d="M0 47${Array.from({length:41},(_,i)=>`L${i*2.5} ${(46-46*hill(i/40,s)).toFixed(1)}`).join('')}L100 47Z" fill="${c}"/></svg>`;
 const head=d.title??(d.form.title.trim()||'Untitled form');
 return`<div class="rz${K.pic?' pic':''}${M.own?' own':''}" style="${esc(`--a:${K.a};--b:${K.b};--fi:${K.fi};--ac:${K.ac};--ti:${K.ti};--sky:${K.sky};--tf:${K.font.replace('{}','40px')},Georgia,serif;--bf:${K.body}${K.pad?';--pb:'+K.pad:''}`)}">
 <header><h2 tabindex="-1">${esc(head)}</h2><p>${d.sub?esc(d.sub)+' ':''}<span data-k="t">${any?`${shown} of ${many(M.n)}`:many(M.n)+(M.own?'':' so far')}</span>${d.sheet?`<a href="${esc(d.sheet)}" target="_blank" rel="noopener">Open the Sheet</a>`:''}</p>${art}</header>
 ${M.cs.length?`<div class="ly one">${ridge(1,K.a)}<div class="in chs">${M.cs.map(bars).join('')}</div></div>`:''}
 ${M.ws.length?`<div class="ly two">${ridge(4,K.b)}<div class="in">${M.ws.map(said).join('')}</div></div>`:''}
 ${M.own?`<div class="pill" data-k${any?'':' hidden'}><span data-k="t">${Object.entries(f).map(([id,js])=>js.map(j=>esc(name(id,j))).join(' or ')).join(' + ')}</span><button type="button" data-x>Show everyone</button></div>`:''}</div>`}

const CSS=`:host{display:block}*{box-sizing:border-box;min-width:0}[hidden]{display:none!important}h2,h3,p,ul{margin:0;padding:0}ul{list-style:none}button{font:inherit;color:inherit;border:0;background:none;margin:0;padding:0;text-align:inherit;cursor:pointer;touch-action:manipulation}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.rz{background:var(--a);color:var(--fi);font:16px/1.4 var(--bf),system-ui,sans-serif;min-height:var(--rh,100vh);display:flex;flex-direction:column;overflow:hidden}
.rz>*{flex:none}
header{position:relative;background:var(--sky);color:var(--ti);text-align:center;padding:26px 20px var(--pb,24px)}
.pic header{padding:20px 0 0;overflow:hidden}header h2{font:var(--tf);font-size:clamp(32px,5vw,52px);line-height:1.08;padding:0 20px;overflow-wrap:break-word;outline:0;position:relative}
header p{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:4px 18px;font-size:18px;font-weight:600;padding:6px 20px 0;position:relative;font-variant-numeric:tabular-nums}
/* over a picture the count gets a ground of its own */.pic header p{background:var(--a);color:var(--fi);width:fit-content;margin:8px auto 4px;padding:3px 20px;border-radius:24px;min-height:36px}
header a{color:inherit;display:inline-flex;align-items:center;min-height:44px;text-underline-offset:4px}
header svg{display:block;width:100%;height:clamp(96px,12vw,250px);overflow:visible}
.ly{position:relative;background:var(--a);padding:30px 20px 60px}.pic .ly{padding-top:14px}.ly:last-of-type{flex:1 0 auto;padding-bottom:110px}.two{background:var(--b)}
.pic .two{margin-top:20px;padding-top:26px}
.ridge{position:absolute;left:0;bottom:calc(100% - 1px);width:100%;height:30px}
.in{position:relative;max-width:1240px;margin:0 auto}.chs{columns:330px 3;column-gap:48px}
.ch{break-inside:avoid;padding-bottom:34px}
h3{font-size:19px;line-height:1.25;font-weight:700;overflow-wrap:break-word;text-wrap:balance}
.av,.af{font-size:15px;opacity:.85}.af{margin-bottom:2px}
.ch ul{margin-top:9px}
.b{display:grid;grid-template-columns:minmax(0,36%) minmax(0,1fr) 74px;align-items:center;gap:0 10px;width:100%;padding:4px 0;border-radius:6px}
button.b{min-height:36px}
.n{overflow-wrap:break-word;line-height:1.2}.n i,.v i{font-style:normal;opacity:.88;font-size:14px}
.r{position:relative;height:22px;display:block}.al,.no{position:absolute;left:0;top:0;bottom:0;border-radius:0 5px 5px 0;background:var(--ac)}.al{opacity:.32}
.v{font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}.v i{font-weight:400;margin-left:6px}
.long .b{display:flex;flex-wrap:wrap;padding:5px 0 7px}.long .n{flex:1 0 100%;padding-bottom:3px}.long .r{flex:1 1 0}.long .v{flex:0 0 74px}
.off .no{opacity:.32}.off .al{opacity:.18}
.me{display:flex;align-items:center;gap:5px;font-weight:700}.tk{width:18px;height:18px;flex:none;fill:none;stroke:var(--ac);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}
.sd{padding-bottom:36px}.sd ul{margin-top:10px}.nil{opacity:.8;margin-top:6px}
.tiny{display:flex;flex-wrap:wrap;gap:8px}.s{position:relative;overflow-wrap:anywhere}
.s::before{content:"";position:absolute;inset:0;border-radius:inherit;background:var(--fi);opacity:.11;pointer-events:none}
.tiny .s{min-height:40px;padding:7px 15px;border-radius:20px}.s b{margin-left:7px}
.list{columns:330px 3;column-gap:20px}.list li{break-inside:avoid;padding-bottom:10px}.list .s{display:block;width:100%;padding:11px 15px;border-radius:12px;min-height:44px}
.s[aria-pressed=true]{color:var(--b)}.s[aria-pressed=true]::before{opacity:1;z-index:-1}.s{z-index:0}.s.off{opacity:.5}
.pill{position:fixed;left:12px;right:12px;bottom:18px;width:fit-content;margin:0 auto;z-index:3;display:flex;align-items:center;gap:8px;padding:5px 5px 5px 20px;border-radius:28px;background:#fff;color:#1b1b1f;box-shadow:0 0 0 1px #0002,0 8px 30px #0006;font-weight:600}
.pill span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pill button{flex:none;white-space:nowrap;min-height:46px;padding:0 18px;border-radius:23px;background:#1b1b1f;color:#fff;font-weight:700}
:focus-visible{outline:3px solid var(--fi);outline-offset:3px}.pill :focus-visible{outline-color:#6c4cd6}
@media(hover:hover){button.b:hover .al{opacity:.5}.s:hover::before{opacity:.2}.s[aria-pressed=true]:hover::before{opacity:1}}
@media(prefers-reduced-motion:no-preference){.no{transition:width .35s cubic-bezier(.3,.8,.3,1)}.b,.s{transition:opacity .2s}}
@media(max-width:480px){.b{grid-template-columns:minmax(0,34%) minmax(0,1fr) 70px}.ly{padding-left:16px;padding-right:16px}h3{font-size:18px}}`;

const toggle=(f,id,j)=>{const g={...f},s=new Set(g[id]||[]);s.has(j)?s.delete(j):s.add(j);if(s.size)g[id]=[...s];else delete g[id];return g};
FL.results=(box,d)=>{const M=read(d),root=box.shadowRoot||box.attachShadow({mode:'open'});let f={};
 root.innerHTML=`<style>${CSS}</style><div>${view(d,M)}</div>`;const el=root.lastChild;
 // the same page drawn again with the new choice; only what differs is taken over, so the bars slide
 const paint=()=>{const t=document.createElement('div');t.innerHTML=view(d,M,f);const a=el.querySelectorAll('[data-k]'),b=t.querySelectorAll('[data-k]');
  a.forEach((e,i)=>{const n=b[i];for(const k of['class','style','aria-pressed'])if(n.getAttribute(k)!=null)e.setAttribute(k,n.getAttribute(k));e.hidden=n.hidden;if(e.dataset.k=='t'&&e.innerHTML!=n.innerHTML)e.innerHTML=n.innerHTML})};
 if(M.own)el.onclick=e=>{const b=e.target.closest('[data-q],[data-x]');if(!b)return;if('x'in b.dataset){f={};paint();el.querySelector('h2').focus({preventScroll:true});return}f=toggle(f,b.dataset.q,+b.dataset.j);paint()};
 return{model:M}};
Object.assign(FL.results,{picks,read,view,left,toggle,lookOf,CSS});
}
