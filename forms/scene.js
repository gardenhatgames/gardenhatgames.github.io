/* What the two picture levels share: turning the questions into pages of a picture, the counter, "Show me",
   and the list of answers at the end. The pictures themselves, and what each place can hold, come from def:
   page(pg,o)              the html of one picture; o={wide,z,line,k,n,A,title,nav} */
FL.scene=(root,api,def)=>{
 const{esc,live,has,text}=FL;let pgs=[],wide=true,u=10,z=1,last=-1,timer,awake=new Set;
 const q=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)];
 const spot=it=>root.querySelector(`[data-p="${it.id}"]`),calm=()=>FL.calm();
 const page=()=>Math.min(api.page,pgs.length-1),now=()=>pgs[page()]?.its||[];
 const left=()=>now().filter(it=>live(it,api.A)&&!has(it,api.A));
 // def.fluid: from 500 px on the picture fills the room there is, with the questions in a size of their own; def.one makes them bigger
 function sizes(){const w=api.w;if(def.fluid){wide=w>=500;const s=Math.min(def.max||11.6,w/100);u=wide?def.one?Math.max(9.6,Math.min(13.4,s*1.34)):Math.max(8.7,s):w/36;z=wide?s/u:1}else{wide=w>=880;u=wide?Math.max(8.6,Math.min(def.max||11.6,w/100)):Math.min(w,480)/36}document.documentElement.style.fontSize=u.toFixed(3)+'px';root.classList.toggle('wide',wide)}
 function draw(){sizes();const items=api.items,focus=root.getRootNode().activeElement?.id;
  pgs=FL.pages(items);const n=pgs.length,k=page();api.stay(k);
  api.say('');
  if(api.done){finish(items);return}
  const nav=items.length>0;
  root.innerHTML=def.page(pgs[k],{wide,z,line:!!api.line,k,n,A:api.A,title:api.title,nav,empty:!items.length});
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
 root.addEventListener('focusin',e=>{if(!words(e.target))return;poke(e.target.closest('.q'));if(api.w>=880)return;root.classList.add('typing');const p=e.target.closest('.body')||e.target,go=()=>root.getRootNode().activeElement==e.target&&to(p,'auto',.05);setTimeout(go,60);setTimeout(go,420)});
 root.addEventListener('focusout',()=>setTimeout(()=>{if(!words(root.getRootNode().activeElement))root.classList.remove('typing')},150));
 return{draw,mark(it,el){state();if(!words(el))poke(el.closest('.q'));
   for(const f of now())if(f.par&&live(f,api.A)&&!awake.has(f.id)){awake.add(f.id);const e=spot(f);e.classList.add('look');poke(e);clearTimeout(timer);timer=setTimeout(()=>e.classList.remove('look'),2600)}else if(f.par&&!live(f,api.A))awake.delete(f.id)},
  move(m){root.classList.toggle('move',m)},size(){const a=[wide,u,z].join();sizes();if([wide,u,z].join()!=a)draw()},close(){document.documentElement.style.fontSize=''}}};

/* ---------- a picture that fits any window (templates with fluid:1). It is always 100 of its own units across; z says how big those
   are beside the questions' rem, so the questions stay easy to read while the picture shrinks around them ---------- */
{
const px=v=>Math.round(v*100)/100,cl=(x,a,b)=>Math.max(a,Math.min(b,x)),rnd=n=>{const s=Math.sin(n*127.1+31.7)*43758.5;return s-Math.floor(s)};
// how far the questions of Picture form step to the left and right. 0 lines them up
FL.step=11;
FL.big=(z,h)=>z==1?`height:${px(h)}rem`:`width:${px(200*z)}rem;margin-left:${px(-100*z)}rem;height:${px(h*z)}rem`;
FL.zoom=(z,s)=>z==1?s:`<div class="zoom" style="transform:scale(${z.toFixed(4)})">${s}</div>`;
FL.howsize=z=>z<.8?`;font-size:${px(1.25/z)}rem!important`:'';
// the last board, big enough to press in a small window too; ze is its size, mid the middle of it
FL.ze=(wide,z)=>wide?Math.max(z,.84):1;
FL.foot=(end,o,x,y,z,ze,mid)=>{if(z==1)return end({...o,x,y});const[a,b='']=end({...o,x:0,y:0}).split('<div id="left">');return`<div class="zoom" style="z-index:1;left:${px((x+mid)*z-mid*ze)}rem;top:${px((y+15.5)*z-15.5*ze)}rem;transform:scale(${ze.toFixed(4)})">${a}</div>${b&&'<div id="left">'+b}`};
// one thing's place and its drawing's size
FL.spot=(o,z)=>{const f=o.f||1,w=o.w*z/f,h=o.h*z/f;return{at:`left:${px(o.x*z)}rem;top:${px(o.y*z)}rem;width:${px(w)}rem;height:${px(h)}rem${f==1?'':`;transform:scale(${f});transform-origin:0 0`}`,box:`0 0 ${px(w*10)} ${px(h*10)}`}};

/* where everything stands. one: a question at a time, straight down the page, stepping a little left and right, or lined up (line).
   Otherwise: all over the picture, bigger and smaller, each where there is room, more or less in the order they were typed */
// w0, h0 and lift are what some templates note beside w and h
const grow=(o,f)=>{for(const k of['w','h','up','w0','h0','lift'])if(o[k])o[k]*=f};
FL.place=(ob,{z,R,seed,flip,hb,title,hero,one,line,nonear,gaps=[7,5.4],rooms})=>{const out=2.5/z,land=[{y:hb-1,ob:[]}],side=nonear?0:47*z;
 if(!one)ob.forEach((o,i)=>{const r=R(i*17+5),f=px(cl(1+(o.it.k=='long'?.12:.42)*cl((z-.62)/.3,0,1)*r*r,1,Math.max(1,46/o.w)));o.f=f;grow(o,f)});
 for(const o of ob)grow(o,1/z);
 const gap=Math.max(gaps[1],4/z),first=Math.max(gaps[0],4/z);let y=hb;
 if(one){const m=x=>flip?100-x:x,mid=line?cl(out+Math.max(...ob.map(o=>o.w))/2,38,50):50;let s=1;
  ob.forEach((o,i)=>{const near=!i&&o.w*z<=side&&(!line||mid+o.w/2<=59.5);let c=line?mid:near?26:50+FL.step*s*[1,.75,.9][i%3];if(!near||line)s=-s;if(!i&&!near&&!line)c=50-FL.step;
   o.x=cl(m(c)-o.w/2,out,100-out-o.w);const H=o.h+o.up,b=near?Math.max(hb+4,title+3+H):y+(i?gap:first)+H;o.y=b-o.h;land.push({y:b,ob:[o],H,near,rise:0});y=b});
  return{land,y}}
 // a place that builds a room around each question: side by side, as many as fit
 if(rooms){for(let i=0;i<ob.length;){const r=[ob[i++]];let w=r[0].w;while(i<ob.length&&r.length<3&&w+ob[i].w+5/z<=100-2*out)w+=ob[i].w+5/z,r.push(ob[i++]);
   const H=Math.max(...r.map(o=>o.h+o.up)),b=y+(land.length>1?gap:first)+H,free=100-2*out-w,s=r.length>1?free*(.2+R(i*3)*.6):free*[.15,.8,.45][i%3];let x=out+s;r.forEach(o=>{o.x=x;x+=o.w+5/z;o.y=b-o.h});land.push({y:b,ob:r,H,rise:0});y=b}
  return{land,y}}
 // each looks for a free place, not far from the top, away from the one before it, and never under its middle like a column
 const put=[nonear?{x:0,w:100,b:hb}:{x:hero[0],w:hero[1]-hero[0],b:hb},{x:flip?55:0,w:45,b:title+4}],side1=3/z;let px0=50,pb=0;
 ob.forEach((o,i)=>{let best=null;const lead=1+R(i*5+2)*6;
  for(let x=out+R(i*3)*1.5;x<=100-out-o.w+.01;x+=1.6){let t=0;for(const p of put)if(p.x<x+o.w+side1&&p.x+p.w+side1>x)t=Math.max(t,p.b);
   const m=x+o.w/2,b=Math.max(t+gap*.8+lead+o.up+o.h,pb-12,hb+3-(t<hb-20?6:0)),c=b+(Math.abs(m-px0)<16?11-Math.abs(m-px0)*.5:0)+R(i*41+Math.round(x))*4+(o.it.par?Math.abs(m-px0)*.25:0);if(!best||c<best.c)best={x,b,c}}
  if(!best){const x=(100-o.w)/2;best={x,b:Math.max(...put.map(p=>p.b))+gap+lead+o.up+o.h}}
  o.x=best.x;o.y=best.b-o.h;put.push({x:o.x,w:o.w,b:best.b});px0=o.x+o.w/2;pb=Math.max(pb,best.b)});
 // the ground under them: things that stand at about the same height share a stretch
 for(const o of[...ob].sort((a,b)=>a.y+a.h-b.y-b.h)){const b=o.y+o.h,l=land.at(-1);if(land.length>1&&b-l.from<11){l.ob.push(o);l.y=b}else land.push({from:b,y:b,ob:[o]})}
 for(const l of land.slice(1)){l.ob.sort((a,b)=>a.x-b.x);l.H=Math.max(...l.ob.map(o=>l.y-o.y+o.up));l.rise=Math.max(...l.ob.map(o=>l.y-o.y-o.h))}
 return{land,y:land.at(-1).y}};
}
