/* What the two picture levels share: turning the questions into pages of a picture, the counter, "Show me",
   and the list of answers at the end. The pictures themselves, and what each place can hold, come from def:
   page(pg,o)              the html of one picture; o={wide,k,n,A,title,nav} */
FL.scene=(root,api,def)=>{
 const{esc,live,has,text}=FL;let pgs=[],wide=true,u=10,last=-1,timer,awake=new Set;
 const q=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)];
 const spot=it=>root.querySelector(`[data-p="${it.id}"]`),calm=()=>FL.calm();
 const page=()=>Math.min(api.page,pgs.length-1),now=()=>pgs[page()]?.its||[];
 const left=()=>now().filter(it=>live(it,api.A)&&!has(it,api.A));
 function sizes(){const w=api.w;wide=w>=880;u=wide?Math.max(8.6,Math.min(def.max||11.6,w/100)):Math.min(w,480)/36;document.documentElement.style.fontSize=u.toFixed(3)+'px';root.classList.toggle('wide',wide)}
 function draw(){sizes();const items=api.items,focus=root.getRootNode().activeElement?.id;
  pgs=FL.pages(items);const n=pgs.length,k=page();api.stay(k);
  api.say('');
  if(api.done){finish(items);return}
  const nav=items.length>0;
  root.innerHTML=def.page(pgs[k],{wide,k,n,A:api.A,title:api.title,nav,empty:!items.length});
  awake=new Set(now().filter(it=>it.par&&live(it,api.A)).map(i=>i.id));state();
  if(focus)root.getRootNode().getElementById(focus)?.focus({preventScroll:true})}
 // a long answer is written smaller, so it stays in its place
 const snug=()=>{for(const e of all('input.w'))if(e.clientWidth&&e.type=='text'){e.style.fontSize='';const f=parseFloat(getComputedStyle(e).fontSize);for(let k=.95;k>.6&&e.scrollWidth>e.clientWidth+1;k-=.05)e.style.fontSize=f*k+'px'}};
 function state(){snug();const A=api.A;for(const it of now()){const e=spot(it);if(!e)continue;const l=live(it,A);e.classList.toggle('asleep',!l);e.classList.toggle('done',l&&has(it,A));const b=e.querySelector('.body');if(b)b.inert=!l;const f=e.querySelector('.after');if(f&&l)f.textContent=FL.after(it,A)}
  const n=left().length;root.classList.toggle('all',!n);const c=q('#n'),s=def.count(n);if(c&&c.textContent!=s)c.textContent=s;
  const f=q('#find');if(f)f.textContent=n?'Show me':page()<pgs.length-1?'Next':'Submit';def.mark?.(root,now(),A)}
 const to=(el,how,at=.14)=>{const r=el.getBoundingClientRect(),top=wide?70:0;scrollTo({top:Math.max(0,scrollY+r.top-top-innerHeight*at),behavior:how||(calm()?'auto':'smooth')})};
 const show=it=>{const e=spot(it);if(!e)return;to(e);all('.look').forEach(x=>x.classList.remove('look'));e.classList.add('look');clearTimeout(timer);timer=setTimeout(()=>e.classList.remove('look'),2600)};
 function finish(items){const A=api.A;root.innerHTML=`<section id="end"><div><h2 tabindex="-1">${api.live?'Thank you!':'Your answers'}</h2><p>${api.live?'Your answers were sent. Here’s what you wrote.':'This is a preview, so nothing was sent.'}</p><dl>${items.filter(it=>live(it,A)).map(it=>{const v=text(it,A);return`<div><dt>${esc(it.t)}</dt><dd${v?'':' class="no"'}>${esc(v)||'Not answered'}</dd>${api.live?'':`<button type="button" data-c="${it.id}" aria-label="${v?'Change':'Answer'}: ${esc(it.t)}">${v?'Change':'Answer'}</button>`}</div>`}).join('')}</dl><div class="go">${api.live?'<button class="btn" type="button" data-n="again">Fill it out again</button>':'<button class="btn" type="button" data-n="pic">Back to the picture</button><button class="btn alt" type="button" data-n="again">Start over</button>'}</div></div></section>`}
 const poke=e=>{if(!e)return;e.classList.remove('poke');void e.getBoundingClientRect();e.classList.add('poke');clearTimeout(e.pt);e.pt=setTimeout(()=>e.classList.remove('poke'),1200)};
 const words=e=>e?.matches?.('input:not([type=radio],[type=checkbox]),textarea');
 root.addEventListener('click',e=>{const b=e.target.closest('button');
  if(!b){if(!e.target.closest('label,input,textarea'))poke(e.target.closest('.q'));return}
  const n=b.dataset.n;if(b.id=='find'){const l=left();if(!l.length)return page()<pgs.length-1?api.turn(page()+1):api.turn(0,true);const ix=l.map(i=>now().indexOf(i)),i=ix.find(x=>x>last)??ix[0];last=i;return show(now()[i])}
  if(b.dataset.c){const k=pgs.findIndex(p=>p.its.some(i=>i.id==b.dataset.c)),it=pgs[k].its.find(i=>i.id==b.dataset.c);api.turn(k);return show(it)}
  if(n)last=-1;if(n=='next')api.turn(page()+1);if(n=='back')api.turn(page()-1);if(n=='end')api.turn(0,true);if(n=='pic')api.turn(0);if(n=='again')api.again()});
 root.addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.matches('input')&&!e.isComposing){e.preventDefault();e.target.blur()}});
 // on a phone, a box you write in moves up, so the keyboard stays below it
 root.addEventListener('focusin',e=>{if(!words(e.target))return;poke(e.target.closest('.q'));if(wide)return;root.classList.add('typing');const p=e.target.closest('.body')||e.target,go=()=>root.getRootNode().activeElement==e.target&&to(p,'auto',.05);setTimeout(go,60);setTimeout(go,420)});
 root.addEventListener('focusout',()=>setTimeout(()=>{if(!words(root.getRootNode().activeElement))root.classList.remove('typing')},150));
 return{draw,mark(it,el){state();if(!words(el))poke(el.closest('.q'));
   for(const f of now())if(f.par&&live(f,api.A)&&!awake.has(f.id)){awake.add(f.id);const e=spot(f);e.classList.add('look');poke(e);clearTimeout(timer);timer=setTimeout(()=>e.classList.remove('look'),2600)}else if(f.par&&!live(f,api.A))awake.delete(f.id)},
  move(m){root.classList.toggle('move',m)},size(){const a=[wide,u].join();sizes();if([wide,u].join()!=a)draw()},close(){document.documentElement.style.fontSize=''}}};
