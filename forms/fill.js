/* One shared form, opened by link: fetches the form, shows it in its own template, and sends the answers. */
{
const LV=['relaxed','picture','first','flaps','street'],PRE='gh-forms:',$=i=>document.getElementById(i),stage=$('stage');
let id=(location.hash.slice(1).match(/^[a-z0-9][a-z0-9-]{4,60}$/)||[''])[0];

/* ---------- the box over the form: opening, sending, and what went wrong ---------- */
let pressed;
function tell(h,p='',buttons=[],wait=false){$('cover').hidden=false;$('box').className=wait?'wait':'';$('bh').textContent=h;$('bp').textContent=p;$('bp').hidden=!p;stage.inert=true;
 $('bb').replaceChildren(...buttons.map(([t,f])=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>{hush();f?.()};return b}));($('bb').firstChild||$('box')).focus({preventScroll:true})}
function hush(){$('cover').hidden=true;stage.inert=false}
const ask=(h,p,yes,no)=>new Promise(r=>tell(h,p,[[yes,()=>r(true)],[no,()=>r(false)]]));

/* ---------- the form, checked before any of it is used ---------- */
const S={title:'',qs:[]};let A={},page=0,done=false,rid='',ver=0,L=null,lev='relaxed',tp='halloween',root=null,box=null,mo=false,sending=false;
const str=(x,n=2000)=>typeof x=='string'?x.slice(0,n):'';
let last=null;function take(f){S.res=f.res===true;S.title=str(f.title,300);
 S.qs=(Array.isArray(f.qs)?f.qs:[]).filter(q=>q&&/^q\d+$/.test(q.id)&&Object.hasOwn(FL.KINDS,q.k)&&str(q.t)).slice(0,300).map(q=>({id:q.id,t:str(q.t),k:q.k,c:(Array.isArray(q.c)?q.c:[]).map(c=>str(c)),lo:str(q.lo,200),hi:str(q.hi,200),pg:!!q.pg,f:q.f&&str(q.f.t)?{on:q.f.on|0,t:str(q.f.t)}:null}));
 tp=/^[a-z][a-z0-9-]{1,24}$/.test(f.tp)?f.tp:'halloween' /* every template is a folder with its own theme.js */;lev=LV.includes(f.lev)?f.lev:'relaxed';if(tp!='halloween'&&LV.indexOf(lev)>2)lev='first';mo=!!f.mo;S.ln=!!f.ln;return S.qs.length>0}
const get=src=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=src;e.async=false;e.onload=ok;e.onerror=()=>{e.remove();no(Error(src))};document.head.append(e)});
const css=href=>{const l=document.createElement('link');l.rel='stylesheet';l.href=href;document.head.append(l);return new Promise(r=>{l.onload=l.onerror=r;setTimeout(r,2500)})};
const G='https://fonts.googleapis.com/css2?',FIG='family=Figtree:wght@400;600;700';
// only what this template and this kind of form need
async function dress(){const h=tp=='halloween',w=h?{relaxed:['relaxed'],picture:['world','picture'],first:['world','first'],flaps:['flaps'],street:['street']}[lev].map(x=>'halloween/'+x+'.js'):[tp+'/theme.js'];
 const shared=h&&(lev=='relaxed'||lev=='street'||lev=='flaps')?[]:h?['scene.js']:['scene.js','pictures.js','skins.js','relaxed.js'];
 if(S.res)shared.push('results.js'),h&&lev!='relaxed'&&w.push('halloween/relaxed.js'); // the charts at the end
 if(h)css(G+'family=Caveat+Brush&'+FIG+'&family=Grandstander:wght@500;600;700&family=Grenze+Gotisch:wght@700&family=Jolly+Lodger&family=Londrina+Solid:wght@400&family=Patrick+Hand&display=swap');else css(G+FIG+'&display=swap');
 await Promise.all([...shared,...w].map(get));
 const t=FL.themes?.[tp];if(!h&&t.fontcss)css(G+t.fontcss+'&display=swap').then(fonts);
 return h?FL.levels[lev]:t.levels[lev]||t.levels.first}

const api={live:true,get S(){return S},get A(){return A},get title(){return S.title.trim()||'Untitled form'},get items(){return FL.items(S)},get page(){return page},get done(){return done},
 get w(){return stage.clientWidth||innerWidth},get h(){return stage.clientHeight||innerHeight},get move(){return mo&&!FL.calm()},get line(){return!!S.ln},
 turn(p,end){if(end){api.send().then(ok=>{if(ok){done=true;page=0;L.draw();top();everyone()}});return}page=p;done=false;L.draw();keep();top()},
 stay(p){page=p},say(){},edit(){},fresh(){rid=number()},
 again(){$('all')?.remove();$('peek')?.remove();A={};rid=number();done=false;page=0;L.draw();top()},send};
const top=()=>{if(!L.tall)scrollTo(0,0);box?.querySelector('[tabindex="-1"]')?.focus({preventScroll:true})};
let def;
const fonts=()=>Promise.all((def?.fonts||[]).map(f=>document.fonts?.load(f.replace('{}','20px')))).then(()=>{FL.forget();if(L&&!busyHands())L.draw()},()=>{});
const busyHands=()=>box?.activeElement&&/INPUT|TEXTAREA/.test(box.activeElement.tagName); // not while somebody is typing
function open(){$('cover').className=''; // from here on the form shows behind the box
 const el=document.createElement('div');stage.replaceChildren(el);stage.classList.toggle('tall',!!def.tall);
 box=el.attachShadow({mode:'open'});box.innerHTML=`<style>:host{display:block;height:100%}*{box-sizing:border-box;min-width:0}[hidden]{display:none!important}button,input,textarea{font:inherit;color:inherit;margin:0}button{cursor:pointer;touch-action:manipulation}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}${def.css}</style><div id="root"></div>`;
 root=box.getElementById('root');
 root.addEventListener('input',e=>{const el=e.target.closest('[data-i]');if(!el)return;const it=api.items.find(i=>i.id==el.dataset.i);if(!it)return;A[it.id]=FL.answer(el,A,it);L.mark?.(it,el);keep()});
 L=def.open(root,api);L.tall=def.tall;L.draw();L.move?.(api.move);fonts();
 let sw=stage.clientWidth,sh=stage.clientHeight;if(window.ResizeObserver)new ResizeObserver(()=>{const w=stage.clientWidth,h=stage.clientHeight;if(!w||(w==sw&&(!L.tall||h==sh)))return;sw=w;sh=h;L.size?L.size():L.draw()}).observe(stage)}

/* ---------- what was typed stays, also after a reload, and on this device until it has been sent ---------- */
const number=()=>Array.from(crypto.getRandomValues(new Uint8Array(24)),b=>(b%36).toString(36)).join('');
const store=(s,f)=>{try{return f(window[s])}catch{}};
let later,clean=true;const keep=()=>{clean=false;clearTimeout(later);later=setTimeout(keepNow,300)};
const keepNow=()=>{clearTimeout(later);store('sessionStorage',s=>s.setItem(PRE+id,JSON.stringify({A,page,rid,ver})))};
const forget=()=>{clean=true;clearTimeout(later);for(const s of['sessionStorage','localStorage'])store(s,x=>x.removeItem(PRE+id))};
function before(){for(const s of['sessionStorage','localStorage']){const d=store(s,x=>JSON.parse(x.getItem(PRE+id)));
 if(d&&d.ver==ver&&d.A&&typeof d.A=='object'&&/^[a-z0-9]{24}$/.test(d.rid)){A=d.A;page=d.page|0;rid=d.rid;return}}rid=number()}

/* ---------- sending ---------- */
const out=it=>{const v=A[it.id];if(!FL.has(it,A))return'';if(it.k=='scale')return+v;if(it.k=='date')return String(v);if(it.k=='num'){const s=String(v).trim(),n=Number(s);return s&&isFinite(n)&&!/^[-+]?0\d/.test(s)&&s.replace(/\D/g,'').length<16?n:s}return FL.text(it,A)};
async function send(){if(sending)return false;sending=true;
 try{const live=api.items.filter(it=>FL.live(it,A)),blank=live.filter(it=>!FL.has(it,A)).length;
  if(blank==live.length){tell('Nothing is filled in yet','',[['OK']]);return false}
  if(blank&&!await ask(blank==1?'One question is still blank':blank+' questions are still blank','You can go back, or send it as it is.','Send it','Go back'))return false;
  const a={};for(const it of live){const v=out(it);if(v!=='')a[it.id]=v}
  for(;;){keepNow();tell('Sending your answers','Keep this page open for a moment.',[],true);
   const r=await window.formsMail({what:'answer',f:id,r:rid,a,trap:$('trap').value},{say:()=>{$('bp').textContent='This is taking a bit longer than usual. Still trying.'}});
   if(r.ok){hush();last={r:rid,a};forget();return true}
   store('localStorage',s=>s.setItem(PRE+id,JSON.stringify({A,page,rid,ver}))); // still here tomorrow, too
   if(r.why=='off'||r.why=='none'){tell('This form is closed','It isn’t taking answers any more, so yours weren’t sent.',[['OK']]);return false}
   if(!await ask('Your answers didn’t go through',r.why=='offline'?'It looks like you’re offline. Everything you wrote is still here.':'Everything you wrote is still here. Please try again in a moment.','Try again','Go back'))return false}
 }finally{sending=false}}

/* ---------- what everyone said: only when the form's switch is on ---------- */
async function everyone(){if(!S.res||!last||!FL.results)return;const{r:me,a}=last,r=await window.formsMail({what:'charts',f:id,r:me},{tries:2});if(!r.ok||!done||last.r!=me||r.n&&!r.c)return;
 $('all')?.remove();$('peek')?.remove();const el=document.createElement('section');el.id='all';
 if(!r.n){el.className='few';el.textContent=`The charts show up here once ${r.from|0} people have answered.`;stage.after(el);return}
 if(tp=='halloween')(FL.themes??={}).halloween??={levels:{relaxed:FL.levels.relaxed}};
 stage.after(el);FL.results(el,{form:{...S,tp},n:r.n,c:r.c,mine:a,title:'What everyone said'});
 const b=document.createElement('button');b.id='peek';b.type='button';b.textContent='See what everyone said';b.onclick=()=>{el.scrollIntoView({behavior:FL.calm()?'auto':'smooth'});b.remove()};stage.after(b);
 if(window.IntersectionObserver)new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){b.remove();o.disconnect()}},{threshold:.2}).observe(el)}

/* ---------- opening it ---------- */
async function start(){
 if(!id){location.hash.length>1?tell('This link isn’t complete','Ask the person who sent it for the whole link.'):tell('Forms open here','To fill one out, use the whole link you were sent.');return}
 const slow=setTimeout(()=>tell('Opening the form','',[],true),350);
 const r=await window.formsMail({get:id},{tries:3,wait:25000});
 let ok=false;if(r.ok&&r.form){ver=r.at||0;ok=take(r.form)}
 if(ok)try{def=await dress()}catch{try{await new Promise(r=>setTimeout(r,1500));def=await dress()}catch{clearTimeout(slow);tell('The form didn’t open','Check your connection, then try again.',[['Try again',()=>location.reload()]]);return}}
 clearTimeout(slow);
 if(!ok){if(r.why=='off')tell('This form is closed','It isn’t taking answers any more.');else if(r.why=='nobox')tell('Not ready yet','Forms aren’t open just yet. Please come back a little later.');else if(r.why=='none'||r.ok)tell('This form isn’t here','Check the link, or ask the person who sent it.');else tell('The form didn’t open','Check your connection, then try again.',[['Try again',start]]);return}
 hush();document.title=api.title;before();open()}
addEventListener('pagehide',()=>{if(!clean)keepNow()});
if(window.FORMS_DEMO)window.FORMS_DEMO(n=>{L?.close?.();L=null;hush();id=n;A={};page=0;done=false;clean=true;start()});
else{addEventListener('hashchange',()=>location.reload());start()}
}
