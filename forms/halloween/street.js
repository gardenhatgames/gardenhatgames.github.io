/* Level 5, the game: a pumpkin-headed kid walks down a street and every stop is one question. The street is as long as
   the form. First Halloween's drawings (on a canvas), then which stop suits which question, then the walk. */
{
const{esc,lines,longest,live,has,text,many}=FL,F='700 {} Grandstander',TAU=Math.PI*2;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t,smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
const hs=n=>{const s=Math.sin(n*127.1+3.7)*43758.5;return s-Math.floor(s)};
const TIME=/^\s*(1[0-2]|0?[1-9])(?::([0-5]\d))?\s*([ap]\.?m\.?)?\s*$/i;
// drawings that go with a word: costumes, and things for the wagon. Any other word gets a box or a parcel
const WEAR=[[/witch|wizard/i,0],[/vampire|dracula/i,1],[/skelet|bones/i,2],[/\bcat\b|kitty/i,3]],LOAD=[[/cand|sweet|treat|choc/i,0],[/game|card|dice|puzzle/i,1],[/music|song|danc|speaker/i,2],[/drink|juice|soda|punch|cocoa|cider|water/i,3]];
const known=(L,t)=>L.find(([r])=>r.test(t))?.[1];
const COST=[[0],[-62,62],[-100,0,100],[-120,-40,40,120],[-146,-73,0,73,146]],LAMP=[-124,-62,0,62,124];
const ARC=[[-168,-150],[-128,-222],[-48,-282],[48,-318],[136,-336]];   // where the moon goes; the first is its place before you answer

/* ---------- which stop suits a question ---------- */
const two=(o,w,s=15.5)=>o.every(t=>longest(t,F)*s<=w&&lines(t,F,s,w)<3);
function stopFor(it,w,had){const long=lines(it.t,F,22,w)>2,n=it.o.length;
 if(it.k=='scale')return long?'list':'haunt';
 if(!n)return'door';if(long)return'list';
 if(it.k=='any')return n<5&&n>1&&two(it.o,n>3?72:90)?'stall':'list';
 if(n>1&&n<5&&!had&&it.o.every(t=>TIME.test(t)&&/:|m/i.test(t)))return'moon';
 if(n>1&&n<6&&two(it.o,n>4?62:n>3?70:88))return'line';
 if(n<6&&it.o.every(t=>FL.width(t,F)*16<=230))return'post';return'list'}
const STAND={door:-62,list:-62,line:0,moon:-30,stall:-10,haunt:-70,post:-92},SPEAK={door:80,list:80,line:0,moon:60,stall:110,haunt:75,post:40};

FL.levels.street={tall:true,fonts:['700 {} Grandstander','600 {} Grandstander'],css:`
:host{color-scheme:light;--ink:#2a1c33;--soft:#5f4a63;--cream:#fff4dc;--sunk:#f6e3bd;--line:#d9bd8c;--pump:#ff8a24;--pumpd:#b9500b;--street:#352a45}
#root{height:100%;background:var(--street);font:600 17px/1.35 Grandstander,'Baloo 2',system-ui,sans-serif;color:var(--ink);overflow:hidden;-webkit-tap-highlight-color:transparent}
button{border:0;background:none;padding:0;cursor:pointer;touch-action:manipulation}
:focus-visible{outline:3px solid #fff;outline-offset:2px;box-shadow:0 0 0 7px var(--ink)}
#app{position:relative;height:100%;overflow:hidden;user-select:none;-webkit-user-select:none}
#pic{position:absolute;inset:0;width:100%;height:100%}

/* the six stops, along the top: a jack-o'-lantern is lit once you've answered there */
#map{position:absolute;top:4px;left:0;right:0;display:flex;justify-content:center;pointer-events:none}
#map button{height:44px;padding:0;pointer-events:auto}h1,h2,p,ul{padding:0}@media(min-width:700px){h1,h2{font-size:26px}}
#sound{position:absolute;top:4px;right:6px;width:44px;height:44px;display:grid;place-items:center}
#sound[aria-pressed=true] .off,#sound[aria-pressed=false] .on{display:none}

#say{position:absolute;top:52px;left:var(--cx,50%);width:min(500px,calc(100% - 24px));transform:translateX(-50%);padding:11px 18px 12px;text-align:center;background:var(--cream);border-radius:22px;transition:opacity .15s}
#say::after{content:'';position:absolute;left:var(--tail,50%);top:calc(100% - 1px);margin-left:-11px;border:11px solid transparent;border-top:15px solid var(--cream);border-bottom:0}
#say.away{opacity:0;visibility:hidden}
#over{margin:0 0 1px;font-size:15px;color:var(--pumpd)}
h1,h2{margin:0;font-weight:700;font-size:22px;line-height:1.1;text-wrap:balance}
#hint{margin:3px 0 0;font-size:16px;color:var(--soft)}
/* the things you tap are drawn in the picture; these are the see-through buttons on top of them */
#hits button{position:absolute;border-radius:16px}
#moon{position:absolute;border-radius:50%;cursor:grab;touch-action:none}

#end{position:absolute;top:52px;left:50%;width:min(520px,calc(100% - 20px));transform:translateX(-50%);max-height:var(--endh,60%);overflow-y:auto;background:var(--cream);border-radius:22px;padding:13px 12px 10px}
#end h2{text-align:center;outline:0!important;box-shadow:none!important}
#list{list-style:none;margin:8px 0 0;padding:0}
#list li{border-top:2px solid var(--sunk)}
#list button{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:0 12px;align-items:center;width:100%;min-height:50px;padding:5px 8px 4px;text-align:left;border-radius:12px}
#list small{grid-column:1;font-size:14px;line-height:1.2;color:var(--soft)}
#list b{grid-column:1;font-weight:700;font-size:18px;line-height:1.2;overflow-wrap:anywhere}
#list i{grid-area:1/2/3/3;font-style:normal;font-size:15px;color:var(--pumpd);text-decoration:underline;text-underline-offset:3px}

footer{position:absolute;left:0;right:0;bottom:0;height:96px;padding:6px 12px 0}
#bar{display:flex;gap:10px;justify-content:center;max-width:500px;margin:auto}
.round{flex:none;width:56px;height:54px;border-radius:20px;background:#57476b;box-shadow:0 4px 0 #20182c;display:grid;place-items:center}
#go{flex:1;height:54px;border-radius:20px;background:var(--pump);box-shadow:0 4px 0 #8d3d07;font-weight:700;font-size:21px;padding-top:3px}
#go.quiet{background:#57476b;box-shadow:0 4px 0 #20182c;color:#fff}
.round:active,#go:active{transform:translateY(3px);box-shadow:0 1px 0 #20182c}
#note{margin:9px 0 0;text-align:center;font-size:14px;line-height:1.2;color:#e3d6ea}
#keys{display:none}
@media(hover:hover) and (pointer:fine) and (min-width:700px){#keys{display:inline}}
.side #say{width:34%;padding:8px 12px}.side h1,.side h2{font-size:21px}.side #hint{font-size:14px}.side footer{height:78px}.side #note{margin-top:7px;font-size:13px}.side .round,.side #go{height:46px}.side #end{width:min(520px,62%)}

#say{max-height:calc(100% - 160px);overflow-y:auto}#say.big::after{display:none}#say h1{overflow-wrap:break-word}
.box{display:block;width:100%;height:48px;margin-top:8px;padding:2px 14px 0;border:3px solid var(--ink);border-radius:14px;background:#fff;font-size:19px;user-select:text;-webkit-user-select:text}textarea.box{height:clamp(92px,24vh,190px);padding:8px 14px;resize:none;line-height:1.3}
.opts{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:10px}.opts label{position:relative;min-height:44px;padding:9px 16px 7px;border-radius:22px;background:#fff;box-shadow:0 0 0 2px var(--ink);line-height:1.2;text-align:left;overflow-wrap:anywhere;cursor:pointer}.opts label:has(:checked){background:var(--pump)}.opts input{position:absolute;opacity:0;inset:0;width:100%;height:100%;cursor:pointer}.opts label:has(:focus-visible){outline:3px solid #fff;outline-offset:3px}
.opts.five label{flex:1 1 40px;max-width:70px;text-align:center;font-size:20px;padding-inline:4px}
#list b{white-space:pre-wrap}`,
open(root,api){
root.innerHTML=`<main id="app">
  <canvas id="pic" aria-hidden="true"></canvas>
  <nav id="map" aria-label="Stops"></nav>
  <section id="say" aria-live="polite">
    <p id="over"></p>
    <h1 id="ask"></h1>
    <p id="hint"></p>
    <div id="field"></div>
  </section>
  <div id="hits" role="group" aria-labelledby="ask"></div>
  <div id="moon" hidden></div>
  <section id="end" hidden><h2 id="title" tabindex="-1"></h2><ul id="list"></ul></section>
  <button id="sound" type="button" aria-pressed="false" aria-label="Sounds"><svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="#fff4dc" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10v6h4l6 5V5L8 10z" fill="#fff4dc"/><path class="on" d="M18 9q3 4 0 8M21 6q5.500 7 0 14"/><path class="off" d="m18 10 6 6m0-6-6 6"/></svg></button>
  <footer>
    <div id="bar">
      <button class="round" id="back" type="button" aria-label="Walk back"><svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="#fff" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 13H5m7-7-7 7 7 7"/></svg></button>
      <button class="round" id="jump" type="button" aria-label="Jump"><svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="#fff" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 18V4M7 9.500 13 4l6 5.500M5 23h16"/></svg></button>
      <button id="go" type="button" class="quiet">Skip this one</button>
    </div>
    <p id="note">${api.live?'':'Just a preview. Nothing is sent.'}<span id="keys"> Arrow keys walk and jump.</span></p>
  </footer>
</main>`;
const $=id=>root.querySelector('#'+id),app=$('app'),cv=$('pic'),ctx=cv.getContext('2d');let calm=true,raf=0,gone=false,lastDraw=0;
let stops=[],X=[],LAST=0,HOUSE=0;            // X: where each stop is; the one after the last question is the party
let stop=null,sent=false,edit=false,sig='';
const hero={x:0,y:0,v:0,vy:0,dir:1,step:0,to:null,fast:false,dress:0},wagon={x:-92,roll:0},cat={hop:0,v:0};
let cam=0,moonT=-1,moonDrag=null,now=0,last=0,keys={},parts=[],hops=[],wake=0;
let W=390,H=740,S=1,GY=640,CX=195,dpr=1,wide=1,typing=false,shown=false;
const val=i=>stops[i]&&text(stops[i].it,api.A),done=i=>!!val(i),alive=i=>i==LAST||live(stops[i].it,api.A),stand=i=>X[i]+(i==LAST?30:STAND[stops[i].type]);
const moonStop=()=>stops.findIndex(s=>s.type=='moon');
const arc=t=>{t=clamp(t,-1,3)+1;const i=Math.min(3,Math.floor(t)),f=t-i,p=k=>ARC[clamp(k,0,4)],c=n=>{const a=p(i-1)[n],b=p(i)[n],d=p(i+1)[n],e=p(i+2)[n];return .5*(2*b+(d-a)*f+(2*a-5*b+4*d-e)*f*f+(3*b-a-3*d+e)*f**3)};return[c(0),c(1)]};
const moonAt=t=>{const[x,y]=arc(t);return[CX+x*S*wide,GY+y*S]};

// the street is laid out again when the questions change; the kid stays at the same question
function draw(){const items=api.items,w=Math.min(500,(api.w||390)-24)-40,at=stop!=null&&stop<LAST?stops[stop]?.it.id:stop===LAST&&stops.length?'party':hero.goal!=null&&stops[hero.goal]?stops[hero.goal].it.id:null;let had=false;
 stops=items.map((it,i)=>{const type=stopFor(it,w,had);had||=type=='moon';const old=stops.find(s=>s.it.id==it.id);return{it,type,i,show:0,lvl:old?.lvl||0,open:old?.open||0,knock:0,look:i%4}});
 LAST=stops.length;X=[...stops.map((s,i)=>i*560),LAST*560+30];const say=[],l=stops.filter(s=>s.type=='list').length;
 if(LAST>12)say.push(`That’s ${LAST} stops down the street.`);if(l)say.push(l==1?'One question has more in it than its stop can show, so its choices are in the speech bubble.':`${l} questions have more in them than a stop can show, so their choices are in the speech bubble.`);api.say(say.join(' '));
 let i=at=='party'?LAST:Math.max(0,stops.findIndex(s=>s.it.id==at));if(!LAST)i=0;else if(!alive(i))i=0;
 hero.x=stand(i);hero.to=null;hero.goal=null;wagon.x=hero.x-92;cam=X[i];const m=moonStop();moonT=m>=0?api.A[stops[m].it.id]??-1:drift(i);for(const s of stops)s.lvl=s.type=='haunt'?api.A[s.it.id]||0:0;measure();arrive(i)}
const drift=i=>clamp(-1+3.4*i/Math.max(1,LAST),-1,3);

/* ---------- the form ---------- */
function pickOne(j){const s=stops[stop],A=api.A,id=s.it.id;if(!s)return;
 if(s.it.k=='any'){const was=A[id]||[],off=was.includes(j),n=s.it.o.length,there=[X[stop]+COST[n-1][j],-172],g=thing(s.it.o[j],j);A[id]=off?was.filter(x=>x!=j):[...was,j].sort((a,b)=>a-b);if(!calm)hops.push(off?{id,j,g,from:'wagon',to:there,t:0}:{id,j,g,from:there,to:'wagon',t:0});sfx.pop(!off)}
 else if(s.it.k=='scale'){A[id]=j+1;s.knock=1;sfx.knock(j+1);if(!calm){if(j==4)wake=1;puff(X[stop]+75,-70,6,['#cbb8e0'])}}
 else{const same=A[id]===j;A[id]=j;if(s.type=='moon')sfx.bell();else if(!same){hero.dress=1;hero.vy=calm?0:430;puff(hero.x,-60,16,['#fff4dc','#ff8a24','#8fd0c0']);sfx.dress()}}
 sent=false;refresh()}
function hint(s){const v=val(s.i),k=s.it.k;
 if(s.type=='door')return k=='num'?'Type a number.':k=='date'?'Pick a day.':'Type your answer.';if(s.type=='list')return k=='any'?'Pick as many as you like.':k=='scale'?ends(s.it):'Pick one.';
 if(s.type=='haunt')return v?`${api.A[s.it.id]} of 5.${api.A[s.it.id]==5?' Tap a lantern to go down.':''} ${ends(s.it)}`:'Knock on the door, or tap a lantern. '+ends(s.it);
 if(s.type=='stall')return v?`In your wagon: ${v}. Tap again to put back.`:'Tap things to load your wagon.';if(v)return s.wear?`You’re going as: ${v}.`:`You picked ${v}.`;
 return s.type=='moon'?'Push the moon up to your time.':s.type=='post'?'Tap a sign.':worn(s)?'Take a costume off the line.':'Tap one to light it.'}
const ends=it=>it.lo||it.hi?`1 is “${it.lo||'low'}”, 5 is “${it.hi||'high'}”.`:'';
const worn=s=>s.type=='line'&&/dress|costume|wear|going as/i.test(s.it.t),suit=s=>s.type=='door'&&s.it.k!='date'&&s.it.k!='num'&&/dress(ing|ed)? up|costume|going as/i.test(s.it.t);
function refresh(){
 if(stop!=null&&stop<LAST){const s=stops[stop];$('hint').textContent=hint(s);[...$('hits').children].forEach((b,j)=>{if(b.dataset.o)b.setAttribute('aria-pressed',s.it.k=='scale'?api.A[s.it.id]===j+1:FL.on(s.it,j,api.A))})}
 const g=$('go'),party=stop===LAST,ok=stop!=null&&stop<LAST&&done(stop),end=nextLive(stop??-1)==LAST;
 g.hidden=!LAST;g.textContent=stop==null?(hero.goal!=null?'Hurry!':'Walk on'):party?(sent?'Play again':'Submit'):edit?'Back to the party':ok?(end?'To the party':'Walk on'):'Skip this one';
 g.classList.toggle('quiet',stop==null||!party&&!ok&&!edit);dots();$('back').style.visibility=stop===0?'hidden':''}
const nextLive=i=>{for(i++;i<LAST;i++)if(alive(i))return i;return LAST},prevLive=i=>{for(i--;i>0;i--)if(alive(i))return i;return 0};
// one light on top for every stop, less far apart when there are many
let seen=[],gap=44;function dots(){seen=[...X.keys()].filter(alive);gap=Math.min(44,(W-104)/seen.length);const m=$('map');if(!LAST){m.replaceChildren();return}
 if(m.children.length!=seen.length)m.innerHTML=seen.map(()=>'<button type="button"></button>').join('');[...m.children].forEach((b,n)=>{const i=seen[n];b.style.width=gap+'px';b.dataset.go=i;b.setAttribute('aria-label',i===LAST?'The party':`${stops[i].it.t}${done(i)?', answered':', not answered yet'}`)})}
function finish(){const A=api.A;$('title').textContent=sent?api.live?'Sent. Thank you!':'See you there!':'Is this right?';$('list').innerHTML=stops.filter(s=>alive(s.i)).map(s=>{const v=val(s.i);return`<li><button type="button" data-ch="${s.i}"><small>${esc(s.it.t)}</small><b>${esc(v)||'Not answered'}</b><i>${v?'Change':'Answer'}</i></button></li>`}).join('')}
function arrive(i){
 stop=i;hero.to=null;hero.goal=null;hero.fast=false;hero.v=0;hero.dir=1;typing=false;$('hits').replaceChildren();$('moon').hidden=true;$('field').innerHTML='';
 if(!LAST){$('over').textContent=api.title;$('ask').textContent='Your questions will be the stops on this street.';$('hint').textContent='';$('say').classList.remove('away');$('end').hidden=true;stop=0;refresh();return}
 const s=stops[i],it=s?.it;
 if(s){const long=lines(it.t,F,22,Math.min(500,W-24)-40),A=api.A;$('over').hidden=i!==0&&!it.par;$('over').textContent=it.par?FL.after(it,A):api.title;$('ask').textContent=it.t;$('ask').style.fontSize=long>7?'16px':long>4?'18px':long>2?'20px':'';$('say').classList.toggle('big',s.type=='list'||long>2);
  if(s.type=='door')$('field').innerHTML=it.k=='long'?FL.pen(it,A,3,'class="box" aria-labelledby="ask"'):FL.pen(it,A,0,'class="box" aria-labelledby="ask"');
  else if(s.type=='list')$('field').innerHTML=`<div class="opts${it.k=='scale'?' five':''}" role="group" aria-labelledby="ask">${it.k=='scale'?many(5,j=>`<label><input ${FL.attrs(it,j+1,A)}>${j+1}</label>`):it.o.map((o,j)=>`<label><input ${FL.attrs(it,j,A)}>${esc(o)}</label>`).join('')}</div>`;
  else{const o=it.k=='scale'?[1,2,3,4,5]:it.o;o.forEach((t,j)=>{const b=document.createElement('button');b.type='button';b.dataset.o=1;b.setAttribute('aria-label',it.k=='scale'?`${t} of 5`:t);b.onclick=()=>pickOne(j);$('hits').append(b)});
   if(s.type=='haunt'){const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Knock on the door, one step up');b.onclick=()=>{const v=api.A[it.id]||0;if(v<5)pickOne(v);else{s.knock=1;sfx.knock(1)}};$('hits').append(b)}}
  $('moon').hidden=s.type!='moon'}
 $('say').classList.toggle('away',i===LAST);$('end').hidden=i!==LAST;if(i===LAST){edit=false;finish();if(shown)$('title').focus({preventScroll:true})}
 refresh();measure();const e=$('field').querySelector('.box');if(e&&shown&&matchMedia('(hover:hover) and (pointer:fine)').matches)e.focus({preventScroll:true});shown=true}
function leave(){if(stop==null)return;stop=null;root.getRootNode().activeElement?.blur?.();typing=false;moonDrag=null;$('hits').replaceChildren();$('moon').hidden=true;$('say').classList.add('away');$('end').hidden=true;refresh();measure()}
function walk(i,fast){if(stop===i||!LAST)return;leave();hero.goal=i;hero.to=stand(i);refresh();hero.fast=!!fast||Math.abs(hero.to-hero.x)>700;if(calm){hero.x=hero.to;wagon.x=hero.x-92;cam=X[i];arrive(i)}}
const ahead=()=>{for(let i=0;i<=LAST;i++)if(alive(i)&&stand(i)>hero.x+8)return i;return LAST};
$('go').onclick=()=>press();function press(ok){
 if(stop==null){if(hero.goal==null)walk(ahead());else hero.fast=true;return}
 if(stop===LAST){if(sent){sent=false;api.fresh?.();for(const s of stops)delete api.A[s.it.id];for(const s of stops)s.lvl=0;walk(0,true)}else{if(api.live&&!ok){api.send().then(y=>y&&press(true));return}sent=true;sfx.win();finish();for(let i=0;i<5;i++)puff(X[LAST]-150+i*75,-180,14,['#ff8a24','#8fd0c0','#fff4dc','#d95a4e']);refresh();$('title').focus({preventScroll:true})}return}
 sfx.pop(true);walk(edit?LAST:nextLive(stop))};
$('back').onclick=()=>{sfx.pop(false);if(stop!=null)walk(prevLive(stop));else{let i=LAST;while(i&&(!alive(i)||stand(i)>hero.x-8))i--;walk(i)}};
const jump=()=>{if(hero.y===0&&!calm){hero.vy=430;sfx.jump()}};$('jump').onclick=jump;
root.addEventListener('click',e=>{const b=e.target.closest('[data-go],[data-ch]');if(!b)return;if(b.dataset.ch){sent=false;edit=true;walk(+b.dataset.ch,true)}else walk(+b.dataset.go)});
$('field').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('input.box')&&!e.isComposing){e.preventDefault();e.target.blur();if(done(stop))$('go').click()}});
$('field').addEventListener('focusin',()=>{typing=true});$('field').addEventListener('focusout',()=>{typing=false;setTimeout(measure,350)});   // the picture keeps its size while the phone's keyboard is up
$('sound').onclick=()=>{sound=!sound;$('sound').setAttribute('aria-pressed',sound);sfx.pop(true)};

// the moon: drag it along its path, or tap a time
const top_=()=>stops[stop].it.o.length-1,nearest=(x,y)=>{let b=-1,d=1e9;for(let t=-1;t<=top_()+.001;t+=.05){const p=moonAt(t),k=(p[0]-x)**2+(p[1]-y)**2;if(k<d){d=k;b=t}}return b};
const local=e=>{const r=app.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
$('moon').onpointerdown=e=>{const p=local(e),m=moonAt(moonT);moonDrag={dx:m[0]-p[0],dy:m[1]-p[1],x:p[0],y:p[1]};try{$('moon').setPointerCapture(e.pointerId)}catch(_){}};
$('moon').onpointermove=e=>{if(!moonDrag)return;const p=local(e);if(Math.hypot(p[0]-moonDrag.x,p[1]-moonDrag.y)>6)moonDrag.moved=true;if(moonDrag.moved)moonT=nearest(p[0]+moonDrag.dx,p[1]+moonDrag.dy)};
$('moon').onpointerup=$('moon').onpointercancel=()=>{const d=moonDrag;moonDrag=null;if(d&&d.moved&&stops[stop]?.type=='moon'){if(moonT>-.6)pickOne(clamp(Math.round(moonT),0,top_()));else{delete api.A[stops[stop].it.id];refresh()}}};

// tap the street to walk there, tap the kid to jump
cv.addEventListener('pointerdown',e=>{const p=local(e),x=(p[0]-CX)/S+cam,y=(p[1]-GY)/S;
 if(Math.abs(x-hero.x)<45&&y>-130&&y<10)return jump();if(catAt.some(c=>Math.abs(x-c)<40)&&y>-120&&y<-40){cat.v=260;sfx.meow();return}
 const near=X.findIndex(v=>Math.abs(x-v)<195);if(y<=-70&&near>=0&&near!==stop&&stop!==LAST&&alive(near))return walk(near);
 if(y>-70&&!typing&&stop!==LAST&&!calm){if(Math.abs(x-hero.x)<60)return;leave();hero.goal=null;hero.to=clamp(x,stand(0),stand(LAST));hero.fast=false}});
const down=e=>{if(root.getRootNode().activeElement?.matches?.('input,textarea')||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey||calm||document.body.dataset.v=='make'&&e.target!=document.body&&!root.getRootNode().activeElement)return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){if($('end').hidden||e.key==='ArrowLeft')keys[e.key]=true;e.preventDefault()}if(e.key==='ArrowUp'||e.key===' '&&root.getRootNode().activeElement?.tagName!=='BUTTON'){e.preventDefault();jump()}},up=e=>{delete keys[e.key]},off=()=>{keys={}};
addEventListener('keydown',down);addEventListener('keyup',up);addEventListener('blur',off);

// ---------- small sounds, off until asked for ----------
let ac=null,sound=false;
function tone(f1,f2,dur,vol,type='sine',wait=0){
  if(!sound)return;
  try{if(!ac)ac=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();
    const t=ac.currentTime+wait,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+dur);
    g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+dur+.02)}catch(e){}
}
const sfx={pop:up=>up?tone(420,660,.09,.07):tone(560,340,.1,.06),jump:()=>tone(260,520,.14,.05,'triangle'),dress:()=>[392,494,587].forEach((f,i)=>tone(f,f,.14,.05,'triangle',i*.06)),
  bell:()=>{tone(523,520,.9,.06,'triangle');tone(1046,1040,.5,.02)},knock:n=>{tone(150,70,.07,.12,'square');tone(150,70,.07,.12,'square',.13);[0,3,6,10,13].slice(0,n).forEach((s,i)=>tone(196*2**(s/12),196*2**(s/12),.25,.035,'triangle',.3+i*.08))},
  meow:()=>{tone(520,820,.12,.04,'triangle');tone(820,430,.25,.04,'triangle',.12)},win:()=>[330,392,494,659,587,659].forEach((f,i)=>tone(f,f,.24,.05,'triangle',i*.13))};


// ---------- drawing tools ----------
const ell=(x,y,rx,ry,c,rot=0)=>{ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),rot,0,TAU);ctx.fill()},circ=(x,y,r,c)=>ell(x,y,r,r,c);
const box=(x,y,w,h,c,r=0)=>{ctx.fillStyle=c;ctx.beginPath();if(r)ctx.roundRect(x,y,w,h,r);else ctx.rect(x,y,w,h);ctx.fill()};
const paths={},path=d=>paths[d]||(paths[d]=new Path2D(d));
const fill=(d,c)=>{ctx.fillStyle=c;ctx.fill(path(d))},line=(d,c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke(path(d))};
const seg=(x0,y0,x1,y1,c,w)=>{ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke()};
const at=(x,y,s,f,rot=0,sx=1)=>{ctx.save();ctx.translate(x,y);if(rot)ctx.rotate(rot);ctx.scale(s*sx,s);f();ctx.restore()};
const font=(s,w=700)=>{ctx.font=`${w} ${s}px Grandstander, 'Baloo 2', system-ui, sans-serif`};
function words(t,x,y,size,max,c){font(size);const w=ctx.measureText(t).width;if(w>max)font(size*max/w);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=c;ctx.fillText(t,x,y+size*.08)}
function glow(x,y,r,c,a=1){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c+Math.round(clamp(a,0,1)*150).toString(16).padStart(2,'0'));g.addColorStop(1,c+'00');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)}
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(lerp(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),t)).toString(16).padStart(2,'0')).join('');
function tag(t,x,y,max,on){   // the word under a thing you can tap; the one you picked is orange and ticked
  const size=Math.max(15.5,13.5/S);font(size);let w=ctx.measureText(t).width,k=Math.min(1,(max-(on?26:14))/w);w=w*k+(on?26:14);const h=size+11;
  box(x-w/2,y-h/2+2.5,w,h,'#2a1c3366',h/2);box(x-w/2,y-h/2,w,h,on?'#ff8a24':'#fff4dc',h/2);
  words(t,x+(on?7:0),y,size*k,999,'#2a1c33');if(on)at(x-w/2+11,y,1,()=>line('M-3.500 .5 L-1 3.500 L4.500 -4','#2a1c33',2.4));
}
const puff=(x,y,n,c)=>{if(!calm)for(let i=0;i<n;i++){const a=hs(now*31+i)*TAU,v=60+hs(now*17+i*3)*150;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-90,l:.6+hs(i)*.5,s:3+hs(i+5)*3.5,c:c[i%c.length],r:a})}};

// ---------- sky and far away ----------
const SKY=[['#377a80','#ffbf78'],['#2b6474','#fb9d63'],['#234f68','#dc7560'],['#1b3b57','#935570'],['#142b47','#4d4a74']];
const skyAt=(t,n)=>{const i=clamp(Math.floor(t+1),0,3);return mix(SKY[i][n],SKY[i+1][n],clamp(t+1-i,0,1))};
function sky(){
  const t=moonT,g=ctx.createLinearGradient(0,0,0,GY);g.addColorStop(0,skyAt(t,0));g.addColorStop(.92,skyAt(t,1));ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  const st=clamp((t+.6)/3.2,.12,1);for(let i=0;i<70;i++){const tw=calm?.8:.6+.4*Math.sin(now*1.3+i*2.1);ctx.globalAlpha=st*tw*(i%3?.6:1);circ(hs(i)*W,hs(i+90)*GY*.62,(.7+hs(i+40)*1.2)*Math.min(1.5,S+.3),'#fff4dc')}ctx.globalAlpha=1;
}
function moon(){
  const mo=stop!=null&&stops[stop]?.type=='moon'?stops[stop]:null;if(mo){   // its path, with a star at each time
    ctx.globalAlpha=smooth(mo.show);for(let t=-1;t<mo.it.o.length-1;t+=.16){const p=moonAt(t+.08);circ(p[0],p[1],1.7*S,'#fff4dcaa')}ctx.globalAlpha=1}
  const[x,y]=moonAt(moonT),r=33*S,b=mo&&api.A[mo.it.id]==null&&!moonDrag&&!calm?Math.sin(now*3)*3*S:0;
  glow(x,y+b,r*2.700,'#ffedb8',.75);circ(x,y+b,r,'#fff0c4');ctx.save();ctx.beginPath();ctx.arc(x,y+b,r,0,TAU);ctx.clip();circ(x-r*.18,y+b-r*.1,r*.98,'#fff9e2');for(const[a,c,d]of[[.35,-.3,.2],[-.3,.35,.26],[.35,.42,.13],[-.5,-.25,.12]])circ(x+a*r,y+b+c*r,d*r,'#f0dba6');ctx.restore();
  if(mo&&api.A[mo.it.id]==null&&!moonDrag){at(x+r*1.500,y+b-r*.9,S*.9,()=>{line('M-9 9 L7 -7 M-4 -8 H8 V4','#fff4dc',4)})}
}
function far(){
  const t=clamp((moonT+1)/4,0,1),wx=x=>x*S,hill=(k,h,f,o,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(0,H);for(let x=0;x<=W+12;x+=12){const w=(x-CX)/S+cam*k+o;ctx.lineTo(x,GY-(h+h*.22*(Math.sin(w*f)+.5*Math.sin(w*f*2.7+1)))*S)}ctx.lineTo(W+12,H);ctx.fill()};
  hill(.12,112,.006,200,mix('#a8645e','#33385c',t));
  const c=mix('#74496a','#272b4c',t),span=132,i0=Math.floor((cam*.3-CX/S)/span)-1,n=Math.ceil(W/S/span)+3;
  for(let i=i0;i<i0+n;i++){   // a row of far houses, some with a light on
    const x=CX+(i*span-cam*.3)*S,h=(56+hs(i)*42)*S,w=(62+hs(i+7)*24)*S,y=GY-58*S;ctx.fillStyle=c;ctx.fillRect(x,y-h*.5,w,h+60*S);
    ctx.beginPath();ctx.moveTo(x-6*S,y-h*.5);ctx.lineTo(x+w/2,y-h*.5-34*S);ctx.lineTo(x+w+6*S,y-h*.5);ctx.fill();if(hs(i+3)>.4)ctx.fillRect(x+w*.7,y-h*.5-34*S,8*S,30*S);
    if(hs(i+11)>.35){ctx.globalAlpha=lerp(.45,1,t);ctx.fillStyle='#ffc863';ctx.fillRect(x+w*.24,y-h*.32,10*S,13*S);if(hs(i+13)>.5)ctx.fillRect(x+w*.56,y-h*.32,10*S,13*S);ctx.globalAlpha=1}
  }
  hill(.5,42,.013,20,mix('#5a3f5c','#22243f',t));
}


let seeX=0;
// ---------- who lives here ----------
const carve='#ffe27a';
function pumpkin(x,y,r,lit=true,mood=0){at(x,y,r/20,()=>{
  ell(0,18,19,4,'#1c142633');ell(-9,0,12,17,'#d9680f');ell(9,0,12,17,'#c95a0a');ell(0,0,13,18,'#ff8a24');ell(-5,-7,4,7,'#ffb15c',.3);line('M0 -16 Q1 -23 6 -24','#5c7a3a',4.5);
  const c=lit?carve:'#7d3606';if(mood===2){circ(-7,-3,4,c);circ(7,-3,4,c);ell(0,8,6,6,c)}else{fill('M-11 0 L-6 -8 L-2 0Z M11 0 L6 -8 L2 0Z',c);fill(mood?'M-12 5 L-7 7 L-4 5 L0 8 L4 5 L7 7 L12 5 Q8 15 0 15 Q-8 15 -12 5Z':'M-10 5 Q0 11 10 5 Q6 13 0 13 Q-6 13 -10 5Z',c)}})}
function monster(x,y,k,mood){at(x,y,k,()=>{   // tall, mossy, three eyes
  const b=calm?0:Math.sin(now*2.400)*1.500;ctx.translate(0,-b*.5);
  fill('M-40 0 Q-46 -70 -32 -104 Q-20 -134 0 -134 Q22 -134 33 -104 Q46 -70 40 0Z','#5f8f6a');fill('M8 -133 Q24 -130 33 -104 Q46 -70 40 0 H22 Q32 -70 8 -133Z','#47735a');
  for(let i=0;i<7;i++)line(`M${-30+i*10} ${-20-(i%3)*16} q3 7 7 1`,'#7db083',3);
  line('M-20 -128 Q-28 -146 -40 -146','#e8c98f',7);line('M20 -128 Q28 -146 40 -146','#e8c98f',7);
  const bl=!calm&&now%4<.13,lk=clamp((hero.x-seeX-80)/90,-1,1)*3;for(const[ex,ey,r]of[[-19,-98,9.500],[0,-108,11],[19,-98,9.500]]){if(bl)line(`M${ex-r+2} ${ey} q${r-2} 5 ${2*r-4} 0`,'#23382b',3);else{circ(ex,ey,r,'#fff8e6');circ(ex+lk,ey+2.500,r*.48,'#2a1c33')}}
  if(mood>.5){fill('M-20 -78 Q0 -72 20 -78 Q16 -54 0 -54 Q-16 -54 -20 -78Z','#5a1f2b');fill('M-12 -76.500 l4 8 4 -7.500Z M12 -76.500 l-4 8 -4 -7.500Z','#fff8e6')}else{line('M-13 -74 Q0 -66 13 -74','#23382b',3.500);fill('M-9 -72 l3 7 4 -5.500Z','#fff8e6')}
  const wv=mood>.5&&!calm?Math.sin(now*9)*9:0;line(`M-36 -62 Q-54 -72 ${-54+wv} -94`,'#5f8f6a',13);line('M37 -58 Q50 -44 44 -30','#47735a',13)})}
function blackCat(x,y,k,look=0){at(x,y,k,()=>{
  const w=calm?0:Math.sin(now*1.800)*7;line(`M16 -6 Q34 -6 ${32+w} -34`,'#241a30',6);ell(4,-16,17,17,'#241a30');ell(-4,-38,14,12.500,'#241a30');fill('M-17 -42 L-15 -60 L-5 -49Z M8 -42 L8 -60 L-3 -49Z','#241a30');
  const s=!calm&&now%5<.14;for(const e of[-9.500,1.500])if(s)seg(e-3,-39,e+3,-39,'#ffd34a',2);else{ell(e,-39,3.700,4.400,'#ffd34a');ell(e+look*1.500,-39,1.300,3.700,'#241a30')}})}
function owl(x,y,k){at(x,y,k,()=>{const t=calm?0:Math.sin(now*.7)*.16;ell(0,-20,17,22,'#8a5a3c');ell(0,-14,10,14,'#d6a878');for(const f of[-6,6])line(`M${f} 1 v4`,'#ffb03a',4);ctx.save();ctx.translate(0,-38);ctx.rotate(t);ell(0,0,19,15,'#8a5a3c');fill('M-18 -7 L-17 -20 L-6 -13Z M18 -7 L17 -20 L6 -13Z','#8a5a3c');for(const e of[-7.500,7.500]){circ(e,-1,7.500,'#fff4dc');circ(e,-1,3.700,'#2a1c33')}fill('M-3 3 L3 3 L0 9Z','#ffb03a');ctx.restore()})}

// each costume hangs on the line and fits the kid; the pumpkin head stays
function hung(i,x,y,own){at(x,y,1,()=>{
  line('M0 -8 V0 M-15 8 L0 0 L15 8','#cbb08a',2.600);
  if(i===0){fill('M-15 8 H15 L26 78 Q0 86 -26 78Z','#58407e');fill('M4 8 H15 L26 78 Q16 82 8 83Z','#46326a');box(-16,36,32,8,'#ff8a24');at(0,14,.62,()=>witchHat())}
  if(i===1){fill('M-13 6 H13 L30 82 Q0 70 -30 82Z','#2b1f38');fill('M-7 8 H7 L12 74 Q0 70 -12 74Z','#b9303c');fill('M-13 8 L-23 -6 L-5 5Z M13 8 L23 -6 L5 5Z','#2b1f38');circ(0,10,3.500,'#ffc863')}
  if(i===2){fill('M-17 8 H17 L16 52 H-16Z M-15 50 H-2 L-4 84 H-14Z M2 50 H15 L14 84 H4Z','#2b2440');bones()}
  if(i===3){fill('M-16 8 H16 L18 60 Q0 68 -18 60Z','#241a30');ell(0,38,9,15,'#5b4a6e');fill('M-16 6 L-15 -10 L-4 3Z M16 6 L15 -10 L4 3Z','#241a30');line('M15 56 Q34 60 28 82','#241a30',6)}
  if(i===4)at(0,46,.98,()=>{carton(own||'?')})})}
const witchHat=()=>{ell(0,0,38,8,'#3d2a5c');fill('M-21 -1 Q-10 -30 2 -50 Q8 -58 24 -52 Q12 -46 14 -34 L22 -1Z','#58407e');fill('M-20 -5 Q0 2 21 -5 L19 -13 Q0 -7 -17 -13Z','#ff8a24')};
const bones=()=>{line('M0 14 V44','#fff4dc',3.400);for(const y of[19,27,35])line(`M-10 ${y} Q0 ${y+4} 10 ${y}`,'#fff4dc',3);line('M-9 56 V78 M9 56 V78','#fff4dc',4)};
function carton(t){box(-31,-27,62,52,'#c8965a',3);fill('M12 -27 H31 V25 H18Z','#b28048');fill('M-31 -27 L-38 -36 L-6 -34 L-2 -27Z M31 -27 L38 -36 L6 -34 L2 -27Z','#dcae74');
  if(!t)return;const w=t.split(/\s+/);let a=t,b='';if(t.length>9&&w.length>1){let i=1;while(i<w.length-1&&w.slice(0,i).join(' ').length<t.length/2-1)i++;a=w.slice(0,i).join(' ');b=w.slice(i).join(' ')}
  if(b){words(a,0,-9,16,54,'#2a1c33');words(b,0,9,16,54,'#2a1c33')}else words(a,0,0,t==='?'?34:18,54,'#2a1c33')}

function kid(x,y,k,o){   // the pumpkin-headed kid. o: dir, step, moving, costume, box words
  const c=o.costume,s=Math.sin(o.step),bob=o.moving?Math.abs(Math.cos(o.step))*3:calm?0:Math.sin(now*2.300)*1;
  at(x,y,k,()=>{
    if(c===1){fill(`M-13 -58 L13 -58 L${24-s*4} -8 Q0 -14 ${-30-s*5} -6Z`,'#2b1f38');fill(`M13 -56 L${24-s*4} -8 L10 -12Z`,'#b9303c')}
    if(c===3)line(`M-12 -24 Q-34 -22 ${-31+s*3} -50`,'#241a30',6);
    const leg=(p,b)=>{const fx=o.air?p*7:p*13*(o.moving?1:0)+(o.moving?0:b?-7:7),fy=o.air?-7:o.moving?-Math.max(0,b?-Math.cos(o.step):Math.cos(o.step))*7:0,hx=b?-5:5;
      seg(hx,-24,fx,fy-4,c===2||c===3?'#2b2440':'#fff4dc',7.500);if(c===2)seg(hx,-20,fx,fy-7,'#fff4dc',2.600);else if(c!==3)for(const t of[.25,.55,.85])seg(lerp(hx,fx,t)-2.500,lerp(-24,fy-4,t),lerp(hx,fx,t)+2.500,lerp(-24,fy-4,t),b?'#b9500b':'#d95a4e',3);ell(fx+3,fy-2,8,4.500,'#2a1c33')};
    leg(-s,true);leg(s,false);ctx.translate(0,-bob);
    seg(-9,-48,-19,-32,c===2?'#2b2440':c===0?'#46326a':c===3?'#241a30':'#2c6b68',7);circ(-20,-31,4.200,'#ff8a24');
    if(c===0){fill('M-13 -58 H13 L23 -18 Q0 -10 -23 -18Z','#58407e');fill('M4 -58 H13 L23 -18 Q14 -14 8 -14Z','#46326a');box(-16,-39,32,7,'#ff8a24')}
    else if(c===2){box(-14,-58,28,38,'#2b2440',7);at(0,-65,.82,()=>{line('M0 14 V44','#fff4dc',3.400);for(const y of[19,27,35])line(`M-10 ${y} Q0 ${y+4} 10 ${y}`,'#fff4dc',3)})}
    else if(c===3){box(-15,-58,30,38,'#241a30',10);ell(1,-37,8,12,'#5b4a6e')}
    else{box(-14,-58,28,38,'#3c8a84',8);box(5,-58,9,38,'#2c6b68',5);if(c===1){fill('M-8 -58 H8 L0 -34Z','#fff4dc');fill('M-7 -55 L0 -51 L7 -55 V-47 L0 -51 L-7 -47Z','#d95a4e')}else if(c!==4)for(const y of[-49,-38])circ(-1,y,2.200,'#ffc863')}
    if(c===4)at(0,-36,.92,()=>{if(o.dir<0)ctx.scale(-1,1);carton(o.words)});
    const arm=o.air?-26:o.moving?-s*9:2,ax=c===4?17:0;seg(10+ax,-50,20+ax,-36+arm*.6,c===2?'#2b2440':c===0?'#58407e':c===3?'#241a30':'#3c8a84',7);circ(21+ax,-35+arm*.6,4.200,'#ff8a24');
    if(c===1){fill('M-14 -54 L-27 -76 L-4 -58Z M14 -54 L27 -76 L4 -58Z','#2b1f38')}
    ctx.translate(1,-80);ctx.rotate(o.moving?s*.05:0);
    ell(-13,0,15,21,'#d9680f');ell(14,0,15,21,'#d9680f');ell(0,0,18,23,'#ff8a24');ell(-7,-10,5,8,'#ffb15c',.3);if(c!==0)line('M0 -21 Q1 -30 8 -31','#5c7a3a',5);
    if(!calm&&now%3.600<.12)line('M-7 -3 h8 M9 -3 h8','#7d3606',3);else fill('M-9 1 L-3 -10 L3 1Z M8 1 L14 -10 L19 1Z',carve);
    fill(o.happy?'M-11 6 Q5 14 21 6 Q17 19 5 19 Q-7 19 -11 6Z':'M-9 7 Q5 14 19 7 Q14 16 5 16 Q-4 16 -9 7Z',carve);if(c===1)fill('M-3 11 l3 7 3 -6Z M9 12 l3 6 3 -7Z','#fff8e6');
    if(c===0)at(1,-15,.9,witchHat);if(c===1)fill('M-20 -10 Q-17 -26 0 -26 Q18 -26 23 -10 Q12 -20 2 -13 Q-9 -20 -20 -10Z','#2b1f38');
    if(c===3){fill('M-23 -8 L-23 -36 L-5 -21Z M23 -8 L25 -36 L7 -21Z','#241a30');fill('M-19 -16 L-19 -28 L-10 -20Z M19 -16 L21 -28 L12 -20Z','#d98a9a');line('M-25 5 L-13 7 M-24 12 L-13 11 M34 5 L23 7 M33 12 L23 11','#241a30',2)}
  },0,o.dir);
}
const THING=[
  ()=>{ell(0,17,19,5,'#1c142633');fill('M-22 -2 H22 Q20 18 0 18 Q-20 18 -22 -2Z','#8a4fa0');fill('M8 -2 H22 Q20 18 4 18 Q12 10 8 -2Z','#703c86');for(const[x,y,c]of[[-13,-5,'#ff8a24'],[-3,-9,'#8fd0c0'],[8,-6,'#ffc863'],[15,-4,'#d95a4e']]){circ(x,y,6.500,c);fill(`M${x-6} ${y} l-6 -4 v8Z M${x+6} ${y} l6 -4 v8Z`,c)}},
  ()=>{at(-5,2,1,()=>{box(-14,-14,27,30,'#fff4dc',5);box(6,-14,7,30,'#e3cfa3',4);for(const[x,y]of[[-8,-7],[2,-7],[-3,1],[-8,9],[2,9]])circ(x,y,2.800,'#2a1c33')},-.14);at(13,6,.7,()=>{box(-13,-13,26,26,'#d95a4e',5);for(const[x,y]of[[-6,-6],[6,6],[0,0]])circ(x,y,3,'#fff4dc')},.25)},
  ()=>{box(-22,-12,44,30,'#3c8a84',6);box(12,-12,10,30,'#2c6b68',5);line('M-13 -12 Q0 -26 13 -12','#2c6b68',4);for(const x of[-10,10]){circ(x,4,8,'#2a1c33');circ(x,4,4,'#8fd0c0')}box(-4,-9,8,4,'#ffc863',2)},
  ()=>{fill('M-14 -14 H12 L9 18 H-11Z','#a9dccf');fill('M-13 -4 H11 L9 18 H-11Z','#8bbf3a');line('M11 -8 Q24 -8 20 4 Q18 10 9 10','#a9dccf',4);circ(-5,2,2,'#cfe98a');circ(3,8,2.500,'#cfe98a');line('M0 -14 L6 -28','#d95a4e',3.500);ell(-1,-14,13,3,'#d8f3ea')}];

/* ---------- what hangs, stands and rides: by its word, or something neutral ---------- */
const GIFT=[['#d95a4e','#ffe27a'],['#3c8a84','#fff4dc'],['#8a4fa0','#ffc863'],['#ff8a24','#2a1c33']];
const parcel=c=>{const[a,b]=GIFT[c%4];ell(0,17,20,5,'#1c142633');box(-18,-12,36,30,a,4);box(-4,-12,8,30,b);box(-21,-16,42,9,a,3);box(-4,-16,8,9,b);line('M0 -16 Q-14 -30 -12 -18 Q-6 -14 0 -16 Q14 -30 12 -18 Q6 -14 0 -16',b,3.5)};
const thing=(t,j)=>{const k=known(LOAD,t);return k!=null?THING[k]:()=>parcel(j)};
// lanterns for a line of choices: grey until one is lit
const LIGHT=[on=>pumpkin(0,34,24,on,1),
 on=>{fill('M0 6 L9 26 L31 28 L14 42 L20 64 L0 52 L-20 64 L-14 42 L-31 28 L-9 26Z',on?'#ffd34a':'#b9a7a0');fill('M0 6 L9 26 L31 28 L14 42 L20 64 L0 52Z',on?'#ffb92e':'#a18f8d');for(const x of[-6,6])ell(x,34,2.4,4,'#2a1c33')},
 on=>{fill('M-22 62 V30 Q-22 6 0 6 Q22 6 22 30 V62 L14 54 L7 62 L0 54 L-7 62 L-14 54Z',on?'#fff9e2':'#aaa0ae');for(const x of[-7,7])ell(x,28,3.2,5,'#2a1c33');ell(0,40,3,4,'#2a1c33')},
 on=>{circ(0,34,27,on?'#fff0b0':'#aba19b');circ(on?-4:-4,31,22,on?'#fff9e2':'#b8aea6');for(const[a,b,r]of[[8,24,4],[-9,40,5],[10,46,3]])circ(a,b,r,on?'#f0dba6':'#988c88')},
 on=>{box(-19,10,38,50,on?'#ff8a24':'#a79894',12);box(-12,6,24,7,'#2a1c33',2);box(-12,57,24,6,'#2a1c33',2);for(const y of[23,35,47])line(`M-18 ${y} H18`,on?'#b9500b':'#8b7d7b',2);if(on)ell(0,35,9,15,'#ffe27a')}];
function hangs(s,j){const t=s.it.o[j],on=FL.on(s.it,j,api.A);if(worn(s)){const k=known(WEAR,t);if(!on)hung(k??4,0,8,k==null?t:null)}else at(0,-2,1,()=>{line('M0 -8 V10','#cbb08a',2.6);if(on)glow(0,32,62,'#ffcf6a',.9);LIGHT[j%5](on)})}
const outfit=()=>{let c=null,w='';for(const s of stops){if(worn(s)&&api.A[s.it.id]!=null){const t=s.it.o[api.A[s.it.id]],k=known(WEAR,t||'');c=k??4;w=t||''}else if(suit(s)&&done(s.i)){const v=val(s.i),k=known(WEAR,v);c=k??4;w=v.length>34?v.slice(0,32)+'…':v}}return{c,w}};
const riders=()=>stops.filter(s=>s.type=='stall').flatMap(s=>(api.A[s.it.id]||[]).filter(j=>!hops.some(h=>h.id==s.it.id&&h.j==j&&h.to==='wagon')).map(j=>thing(s.it.o[j]||'',j))).slice(-6);
function wagonAt(x){at(x,0,1,()=>{riders().forEach((g,j)=>at(-25+j*(riders().length>4?10:17),-36-(j%2)*5,.72,g));
  fill('M-36 -29 H36 L32 -10 H-32Z','#d1493f');fill('M18 -29 H36 L32 -10 H20Z','#ab342f');box(-38,-31,76,5,'#ec6a58',2.500);for(const w of[-21,21]){circ(w,-7,8.500,'#2a1c33');circ(w,-7,4,'#fff4dc');at(w,-7,1,()=>line('M-4 0 H4 M0 -4 V4','#8a7a90',1.500),wagon.roll)}});
 const hx=hero.x-19*hero.dir,sd=Math.sign(hero.x-x)||1;seg(x+36*sd,-20,hx,-32+hero.y,'#2a1c33',3.200)}
// the word under a thing you can tap, on one or two lines; the one you picked is orange and ticked
function tag2(t,x,y,max,on){const size=clamp(13.5/S,15.5,18);if(lines(t,F,size,max-12)<2||!/\s/.test(t.trim()))return tag(t,x,y,max,on);const w=t.split(/\s+/);let i=1;while(i<w.length-1&&w.slice(0,i).join(' ').length<t.length/2-1)i++;const a=w.slice(0,i).join(' '),b=w.slice(i).join(' ');
 font(size);const bw=Math.min(max,Math.max(ctx.measureText(a).width,ctx.measureText(b).width)+16),h=size*2+14;box(x-bw/2,y-11+2.5,bw,h,'#2a1c3366',14);box(x-bw/2,y-11,bw,h,on?'#ff8a24':'#fff4dc',14);words(a,x,y-11+h*.3,size,bw-10,'#2a1c33');words(b,x,y-11+h*.7,size,bw-10,'#2a1c33')}

/* ---------- the stops ---------- */
const WALLS=[['#a94b45','#8c3a3a','#bb5b50','#2f7d78','#25655f','#3f3154','#322645'],['#4b6a8f','#3b567a','#5d7da3','#b9503c','#963d2d','#2f3a57','#252e47'],['#b07a3a','#8f602a','#c4924f','#5a3f74','#46305c','#5b3527','#47281d'],['#5d7f5a','#4a6848','#73966f','#d9742a','#b9500b','#3b3049','#2d2439']];
const win=(x,y,w,h,c='#ffc863')=>{box(x-w/2-4,y-h/2-4,w+8,h+8,'#fff4dc33',4);box(x-w/2,y-h/2,w,h,c,2);seg(x,y-h/2+2,x,y+h/2-2,'#2a1c3388',3);seg(x-w/2+2,y,x+w/2-2,y,'#2a1c3388',3)};
const ghosty=(x,y,k,m)=>at(x,y,k,()=>{const b=calm?0:Math.sin(now*2)*3;ctx.translate(0,b);fill('M-34 0 V-70 Q-34 -118 0 -118 Q34 -118 34 -70 V0 L22 -12 L11 0 L0 -12 L-11 0 L-22 -12Z','#f4eefc');fill('M14 -114 Q34 -104 34 -70 V0 L22 -12 Q26 -70 14 -114Z','#cfc1e6');for(const e of[-11,11])ell(e,-78,5,8,'#2a1c33');if(m)ell(0,-56,8,9,'#2a1c33');else line('M-8 -58 Q0 -50 8 -58','#2a1c33',3);line('M34 -64 Q50 -72 50 -90','#f4eefc',10)});
const HOME=[(s,o)=>monster(84,16+(1-o)*8,1.04,o>.8?1:0),(s,o)=>at(84,-8+(1-o)*20,1.7,()=>blackCat(0,0,1,-1)),(s,o)=>at(84,4+(1-o)*10,2.1,()=>owl(0,0,1)),(s,o)=>ghosty(84,-2+(1-o)*8,1,o>.8)];
const STOPS={
door(s){const w=WALLS[s.look],asleep=!alive(s.i),o=asleep?0:s.open;   // a front door with someone behind it
 fill('M-62 0 V-232 H190 V0Z',w[0]);fill('M150 0 V-232 H190 V0Z',w[1]);for(let y=-218;y<-10;y+=26)for(let i=0;i<5;i++)box(-52+((y/26&1)?18:0)+i*48,y,20,8,w[2],2);
 fill('M-84 -226 L20 -340 H112 L212 -226Z',w[5]);fill('M86 -340 H112 L212 -226 H176Z',w[6]);box(128,-352,24,60,w[1]);box(124,-356,32,9,w[6]);
 win(-14,-150,44,56,asleep?'#3b3050':'#ffc863');win(155,-150,38,56,asleep?'#3b3050':'#ffc863');box(34,-176,92,176,'#fff4dc',4);box(40,-170,80,170,'#2c1c2e');if(!asleep)glow(80,-70,80,'#ffb347',.35+o*.5);
 ctx.save();ctx.beginPath();ctx.rect(40,-170,80,170);ctx.clip();if(!asleep){seeX=X[s.i];HOME[s.look](s,o)}ctx.restore();
 const d=lerp(asleep?1:.62,.14,o);ctx.save();ctx.translate(120,0);fill(`M0 -170 H${-80*d} V0 H0Z`,w[3]);for(const y of[-155,-78])box(-80*d*.84,y,80*d*.68,62,w[4],3);circ(-80*d*.86,-84,4,'#ffc863');ctx.restore();
 box(24,-6,112,8,'#cdb9a2',2);box(14,0,132,7,'#a8937f',2);if(!asleep){box(6,-216,148,33,'#6b4426',7);box(9,-214,142,27,'#8a5a35',6);const v=val(s.i);words(v?v.length>20?v.slice(0,18)+'…':v:'?',80,-200,20,130,'#fff4dc')}pumpkin(166,-20,20,!asleep,s.look%3)},
line(s){for(let i=-6;i<=6;i++){box(i*32-13,-74,25,74,i%2?'#75506a':'#6b4862',3);fill(`M${i*32-13} -73 l12.500 -12 l12.500 12Z`,i%2?'#75506a':'#6b4862')}box(-205,-52,414,8,'#59394f');
 for(const x of[-192,192]){box(x-5,-345,10,345,'#6b4426',4);box(x-20,-342,40,8,'#6b4426',4)}line('M-190 -338 Q0 -308 190 -338','#fff4dc',2.500);
 COST[s.it.o.length-1].forEach((x,j)=>{const y=-316-Math.abs(x)**2/2100+1,sw=calm?0:Math.sin(now*1.500+j)*.035;at(x,y,1,()=>hangs(s,j),sw);box(x-3,y-6,6,13,'#ffc863',2)})},
moon(){fill('M-260 4 Q-60 -70 90 -44 Q200 -26 280 4Z','#3d5a4c');fill('M20 -50 Q180 -44 280 4 H120Z','#334d43');for(const x of[24,70,116,162])box(x-5,-92+(x-24)*.08,10,58,'#6b4426',3);line('M18 -78 L170 -68 M18 -58 L170 -48','#7d5130',7);owl(70,-90,1.05);pumpkin(168,-16,16,true,2)},
stall(s){for(const x of[-170,170])box(x-5,-300,10,300,'#6b4426',3);box(-180,-140,360,140,'#7d5130');for(let i=0;i<9;i++)box(-180+i*40,-140,2.500,140,'#6b4426');box(-186,-152,372,15,'#a8703f',4);
 for(let i=0;i<8;i++){const x=-192+i*48;fill(`M${x*.92} -330 H${(x+48.5)*.92} L${x+48.5} -276 Q${x+24} -258 ${x} -276Z`,i%2?'#fff4dc':WALLS[(s.look+3)%4][3])}box(-182,-336,376,10,'#6b4426',4);
 COST[s.it.o.length-1].forEach((x,j)=>{const g=FL.on(s.it,j,api.A)||hops.some(h=>h.id==s.it.id&&h.j===j);if(g){ctx.globalAlpha=.28;ell(x,-154,20,4,'#2a1c33');ctx.globalAlpha=1}else at(x,-173+(calm?0:Math.abs(Math.sin(now*2+j*1.300))*-2.500),1.12,thing(s.it.o[j],j))})},
post(s){box(33,-330,14,330,'#6b4426',3);box(41,-330,6,330,'#4f301b',2);ell(40,1,30,6,'#1c142655');const n=s.it.o.length;for(let j=0;j<n;j++){const y=-300+j*(n>4?48:54),on=FL.on(s.it,j,api.A),r=j%2;if(on)glow(40,y,120,'#ffcf6a',.6);at(40,y,1,()=>{fill(r?'M-120 -19 H110 L128 0 L110 19 H-120Z':'M120 -19 H-110 L-128 0 L-110 19 H120Z',on?'#ff8a24':'#a8703f');fill(r?'M-120 11 H118 L110 19 H-120Z':'M120 11 H-118 L-110 19 H120Z',on?'#d9680f':'#7d5130');words(s.it.o[j],0,0,17,215,on?'#2a1c33':'#fff4dc')},r?.02:-.02)}
 at(40,-332,1,()=>blackCat(0,0,.8,-1));pumpkin(110,-18,18,true,1)},
haunt(s){haunted(s)}};
STOPS.list=STOPS.door;
function party(){fill('M-190 0 V-210 H190 V0Z','#2c6b68');fill('M150 0 V-210 H190 V0Z','#235855');fill('M-214 -204 L-120 -300 H120 L214 -204Z','#d9742a');fill('M96 -300 H120 L214 -204 H184Z','#b9500b');
 win(-140,-120,46,56);win(140,-120,46,56);box(-52,-150,104,150,'#fff4dc',4);box(-45,-143,90,143,'#ffc863');glow(0,-60,150,'#ffcf6a',.8);
 line('M-190 -214 Q-95 -176 0 -200 Q95 -176 190 -214','#2a1c33',2);['#ff8a24','#8fd0c0','#ffc863','#d95a4e'].forEach((c,i)=>{for(const o of[0,4]){const t=(i+o+.5)/8,x=-190+t*380,y=-203+Math.abs(Math.sin(t*TAU))*19,on=calm||!sent||Math.sin(now*6+i*1.700)>-.2;if(on)glow(x,y+5,20,c,.7);ell(x,y+5,5,7,c)}});
 const d=sent&&!calm?Math.abs(Math.sin(now*6)):0;seeX=X[LAST];monster(-128,-d*10,.72,sent?1:0);at(118,-Math.abs(d-.5)*12,1,()=>blackCat(0,0,1.100,-1));owl(172,-4-d*8,1);pumpkin(78,-18,17,true,1)}
function haunted(s){
  const L=s.lvl,knock=s.knock,w=wake>0?Math.sin(now*40)*3*wake:0,e=smooth(L-4),c=mix('#5b4470','#463159',clamp(L/5,0,1)),cd=mix('#483459','#352347',clamp(L/5,0,1));
  ctx.save();ctx.translate(w,0);
  if(L>3){const k=smooth(L-3);for(const s of[-1,1])line(`M${s*108} -270 Q${s*(150)} ${-300-k*20} ${s*(150+k*14)} ${-300-k*56+(calm?0:Math.sin(now*2+s)*7)} q${s*4} -20 ${s*-14} -22`,'#5f8f6a',13*k)}
  fill('M-150 0 V-250 H150 V0Z',c);fill('M112 0 V-250 H150 V0Z',cd);fill('M-172 -244 L-104 -326 H104 L172 -244Z','#2b2038');fill('M-52 -300 V-372 H52 V-300Z',c);fill('M30 -300 V-372 H52 V-300Z',cd);fill('M-68 -366 L0 -424 L68 -366Z','#2b2038');
  for(const[x,y]of[[-120,-110],[96,-120],[-100,-40],[128,-60]])line(`M${x-8} ${y} h12 m-7 9 h13`,cd,3);
  circ(0,-344,15,'#2b2038');circ(0,-344,12,L>3?'#a6e05a':'#ffc863');
  for(const s of[-1,1]){const x=s*78,y=-214;   // two windows, which turn out to be eyes
    box(x-30,y-27,60,54,'#2b2038',8);if(e<.5){box(x-25,y-22,50,44,L>3?'#a6e05a':'#ffc863',5);if(L>2){const g=smooth(L-2)*(calm?1:.86+.14*Math.sin(now*2+s));at(x+(calm?0:Math.sin(now*1.300+s)*5),y+24-22*g,.9,()=>{fill('M-15 20 V-4 Q-15 -20 0 -20 Q15 -20 15 -4 V20Z','#8fd0c0');circ(-5,-5,2.800,'#2a1c33');circ(5,-5,2.800,'#2a1c33');ell(0,4,3.500,4.500,'#2a1c33')})}box(x-25,y+20,50,6,'#2b2038');seg(x,y-22,x,y+22,'#2b2038',4)}
    else{const lk=calm?0:Math.sin(now*1.100)*5;ell(x,y,27,24,'#fff4dc');circ(x+lk-3,y+3,11,'#d95a4e');circ(x+lk-3,y+3,5,'#2a1c33');fill(s<0?`M${x-34} ${y-34} L${x+34} ${y-24} L${x+34} ${y-8} L${x-34} ${y-28}Z`:`M${x+34} ${y-34} L${x-34} ${y-24} L${x-34} ${y-8} L${x+34} ${y-28}Z`,'#2b2038')}}
  if(L>1)for(const s of[-1,1]){ctx.globalAlpha=smooth(L-1);line(`M${s*148} -240 L${s*108} -200 M${s*148} -240 L${s*148} -192 M${s*148} -240 L${s*98} -240 M${s*122} -240 Q${s*128} -222 ${s*148} -212 M${s*108} -240 Q${s*118} -212 ${s*148} -198`,'#fff4dcbb',1.600);ctx.globalAlpha=1}
  // the porch: five lanterns on a beam, and teeth at the very top
  box(-162,-178,324,13,'#2b2038',4);if(e>0)for(let i=0;i<11;i++){const x=-140+i*28;if(Math.abs(LAMP.reduce((a,l)=>Math.abs(l-x)<Math.abs(a-x)?l:a,999)-x)>13)fill(`M${x-9} -166 h18 L${x} ${-166+20*e}Z`,'#fff4dc')}
  for(const x of[-154,154])box(x-6,-166,12,166,'#2b2038');
  const kn=knock>0&&!calm?Math.sin(knock*22)*3*knock:0;box(38,-108,74,108,'#2b2038',5);box(43+kn,-103,64,103,L>3?'#3c6b45':'#8a3b2f',4);for(const x of[60,76,92])box(x+kn-1,-103,2,103,'#2b203866');circ(75+kn,-64,8,'#ffc863');circ(75+kn,-64,4.500,L>3?'#3c6b45':'#8a3b2f');box(26,-6,98,8,'#6f5a80',2);
  ctx.restore();
  if(L>0)pumpkin(140,-19,19*smooth(L),true,L>2?1:0);if(L>2)pumpkin(-134,-15,15*smooth(L-2),true,1);
  if(L>1)for(let i=0;i<5;i++){const t=calm?i*1.3:now*.9+i*1.300,k=smooth(L-1);at(Math.sin(t)*150,-330-Math.cos(t*1.400+i)*34,k*(.7+i%2*.25),()=>{const f=calm?.5:Math.sin(now*13+i);fill(`M0 4 Q-9 -4 -14 ${-6-f*7} Q-20 ${-8-f*7} -28 ${2-f*3} Q-18 0 -12 7 Q-5 6 0 11 Q5 6 12 7 Q18 0 28 ${2-f*3} Q20 ${-8-f*7} 14 ${-6-f*7} Q9 -4 0 4Z`,'#1f1529')})}
}

function lamps(s){LAMP.forEach((x,i)=>{const on=(api.A[s.it.id]||0)>i,sw=calm?0:Math.sin(now*1.600+i)*.04;at(x,-166,1,()=>{seg(0,0,0,10,'#cbb08a',2.500);if(on)glow(0,28,36,'#ffb347',.8);box(-15,9,30,38,on?'#ff8a24':'#fff4dc',8);box(-10,6,20,6,'#2a1c33',2);box(-10,45,20,5,'#2a1c33',2);words(String(i+1),0,28,22,24,'#2a1c33')},sw)})}
let catAt=[];const leaf={};
function between(){catAt=[];for(let i=0;i<LAST;i++){const x=X[i]+280;
  if(i%4==1){catAt.push(x);if(vis(x,120)){box(x-90,-50,180,50,'#7b6a86',4);for(let a=0;a<4;a++)for(let b=0;b<2;b++)box(x-84+a*44+b*12,-42+b*20,32,14,'#8d7b98',3);box(x-96,-57,192,10,'#a593ae',3);blackCat(x,-56-cat.hop,1.050,clamp((hero.x-x)/80,-1,1))}continue}
  if(vis(x,120)){at(x,0,1,()=>{line('M0 0 Q-6 -90 4 -170 M2 -110 Q-40 -150 -52 -200 M3 -130 Q44 -170 56 -226 M4 -168 Q-14 -210 -8 -250 M-30 -160 Q-60 -166 -76 -186 M34 -172 Q62 -176 80 -196','#33253f',9);line('M0 0 Q-6 -90 4 -170','#33253f',15)},0,i%2?1:-1);if(i%4!=2)pumpkin(x+48,-15,15,true,i%3)}
  if(vis(x-60,60)){const k=leaf[x]||0;for(let a=0;a<9;a++)if(k<1)ell(x-90+a*7,-3-(a%3)*4*(1-k),7*(1-k),4*(1-k),['#e8742c','#ffc863','#b9500b'][a%3],a)}}}
const vis=(x,w)=>Math.abs((x-cam)*S)<Math.max(CX,W-CX)+w*S;
function street(){
  const a=(cam-CX/S)-20,b=a+W/S+40;box(a,-2,b-a,H/S,'#4a3b5c');box(a,-4,b-a,9,'#6b5a7c');for(let i=Math.floor(a/64);i*64<b;i++)box(i*64,5,2.500,16,'#3c2f4c');box(a,20,b-a,6,'#2a2038');box(a,26,b-a,H/S,'#352a45');
}

function places(){if(stop==null||stop===LAST||!LAST)return;const s=stops[stop],x=X[stop],n=s.it.o.length;ctx.globalAlpha=smooth(s.show);
 if(s.type=='line')COST[n-1].forEach((c,j)=>tag2(s.it.o[j],x+c,-203,n>4?74:n>3?80:98,FL.on(s.it,j,api.A)));if(s.type=='stall')COST[n-1].forEach((c,j)=>tag2(s.it.o[j],x+c,lines(s.it.o[j],F,clamp(13.5/S,15.5,18),(n>3?80:98)-12)<2?-222:-240,n>3?80:98,FL.on(s.it,j,api.A)));ctx.globalAlpha=1}
function times(){const s=stops[stop];if(s?.type!='moon')return;ctx.globalAlpha=smooth(s.show);const v=api.A[s.it.id];for(let i=0;i<s.it.o.length;i++){const p=moonAt(i),here=Math.abs(moonT-i)<.3;ctx.save();ctx.translate(p[0],p[1]);ctx.scale(S,S);if(Math.abs(moonT-i)>.75)fill('M0 -11 L3 -3.500 L11 -3 L5 2.500 L7 10.500 L0 6 L-7 10.500 L-5 2.500 L-11 -3 L-3 -3.500Z','#fff4dc');tag(s.it.o[i],0,here?46:26,86,v===i&&here);ctx.restore()}ctx.globalAlpha=1}
function flying(){for(const h of hops){const w=[wagon.x-8,-44],a=h.from==='wagon'?w:h.from,b=h.to==='wagon'?w:h.to,e=smooth(h.t);at(lerp(a[0],b[0],e),lerp(a[1],b[1],e)-Math.sin(e*Math.PI)*62,lerp(h.from==='wagon'?.72:1.12,h.to==='wagon'?.72:1.12,e),h.g,(h.to==='wagon'?-1:1)*e*TAU)}}
function map(){const k=Math.min(1,gap/28);seen.forEach((i,n)=>{const x=W/2+(n-(seen.length-1)/2)*gap,on=stop===i||stop==null&&hero.goal===i;if(on)circ(x,26,19*Math.max(.62,k),'#fff4dc');at(x,27,k,()=>{
  if(i===LAST){fill('M-13 -2 L0 -13 L13 -2Z',sent?'#ff8a24':on?'#b9500b':'#fff4dc');box(-9,-3,18,13,sent?'#ff8a24':on?'#b9500b':'#fff4dc',1);box(-3,2,6,8,'#ffc863')}
  else if(done(i))pumpkin(0,0,12,true);else{ell(0,0,11,10.500,on?'#cdb79a':'#2a1c3366');ctx.strokeStyle=on?'#8a7560':'#fff4dc';ctx.lineWidth=2;ctx.stroke();seg(0,-11,3,-15,on?'#8a7560':'#fff4dc',2.500)}})})}

/* ---------- each moment ---------- */
function paint(){
 ctx.setTransform(dpr,0,0,dpr,0,0);sky();moon();far();ctx.save();ctx.translate(CX-cam*S,GY);ctx.scale(S,S);street();between();
 X.forEach((x,i)=>{if(vis(x,260)&&LAST){ctx.save();ctx.translate(x,0);i==LAST?party():STOPS[stops[i].type](stops[i]);ctx.restore()}});
 const f=outfit();ell(wagon.x,3,40,5,'#1c142655');ell(hero.x,3,24-hero.y*-.05,5,'#1c142655');wagonAt(wagon.x);const mv=Math.abs(hero.v)>12;
 kid(hero.x,hero.y-(sent&&stop===LAST&&!calm?Math.abs(Math.sin(now*6+1))*9:0),1.12*(1+hero.dress*.12),{dir:hero.dir,step:hero.step,moving:mv&&hero.y===0,air:hero.y<0,costume:f.c,words:f.w,happy:sent||hero.y<0||hero.dress>0});
 stops.forEach((s,i)=>{if(s.type=='haunt'&&vis(X[i],260)){ctx.save();ctx.translate(X[i],0);lamps(s);ctx.restore()}});
 flying();for(const p of parts){ctx.globalAlpha=Math.min(1,p.l*3);ell(p.x,p.y,p.s*1.300,p.s*.8,p.c,p.r)}ctx.globalAlpha=1;places();ctx.restore();times();if(LAST)map()}
function step(dt){
 now+=dt;const kx=(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0),run=hero.fast?760+Math.min(1400,Math.abs((hero.to??hero.x)-hero.x)*.5):360;let want=0;
 if(kx){if(stop!=null)leave();hero.to=null;if(hero.goal!=null){hero.goal=null;refresh()}want=kx*340}
 else if(hero.to!=null){const d=hero.to-hero.x;want=Math.sign(d)*Math.min(run,Math.abs(d)*7+30);if(Math.abs(d)<3){const g=hero.goal;hero.x=hero.to;hero.to=null;want=0;hero.v=0;if(g!=null)arrive(g)}}
 hero.v+=(want-hero.v)*(1-Math.exp(-dt*12));if(!want&&Math.abs(hero.v)<6)hero.v=0;const lo=LAST?stand(0):0,hi=LAST?stand(LAST):0;let mvx=hero.v*dt;if(hero.to!=null&&Math.abs(mvx)>Math.abs(hero.to-hero.x))mvx=hero.to-hero.x;hero.x=clamp(hero.x+mvx,lo,hi);
 if(Math.abs(hero.v)>12)hero.dir=Math.sign(hero.v);hero.step+=Math.abs(mvx)*.052;
 if(stop==null&&hero.to==null&&!kx&&hero.v===0){const i=X.findIndex((x,i)=>alive(i)&&Math.abs(hero.x-stand(i))<150);if(i>=0){hero.goal=i;hero.to=stand(i);refresh()}}   // walked up to a stop: step over to it
 hero.vy-=1500*dt;hero.y=Math.min(0,hero.y-hero.vy*dt);if(hero.y===0&&hero.vy<0)hero.vy=0;hero.dress=Math.max(0,hero.dress-dt*2.500);
 {const side=Math.abs(hero.v)>12?hero.dir:stop!=null?1:hero.wside||1;hero.wside=side;const t=hero.x-side*92,o=wagon.x;wagon.x+=clamp((t-wagon.x)*(1-Math.exp(-dt*14)),-2400*dt,2400*dt);wagon.roll+=(wagon.x-o)*.12}
 const ct=stop!=null?X[stop]:hero.x+hero.dir*30;cam+=(ct-cam)*(1-Math.exp(-dt*(stop!=null?6:9)));
 if(!moonDrag){const m=moonStop(),t=m>=0?api.A[stops[m].it.id]??-1:drift(clamp(Math.round(hero.x/560),0,LAST));moonT+=(t-moonT)*(1-Math.exp(-dt*(m>=0?5:1.2)));if(Math.abs(t-moonT)<.004||calm)moonT=t}
 for(const s of stops){if(s.type=='haunt'){const v=api.A[s.it.id]||0;s.lvl+=clamp(v-s.lvl,-dt*2.400,dt*2.400);if(calm)s.lvl=v;s.knock=Math.max(0,s.knock-dt*2.500)}
  const ot=done(s.i)?1:stop===s.i?.35:0;s.open+=(ot-s.open)*(1-Math.exp(-dt*6));if(calm)s.open=ot;s.show=calm?+(stop===s.i):clamp(s.show+(stop===s.i?dt*5:-dt*6),0,1)}
 wake=Math.max(0,wake-dt*1.300);cat.v-=900*dt;cat.hop=Math.max(0,cat.hop+cat.v*dt);if(!cat.hop)cat.v=Math.max(0,cat.v);
 for(let i=0;i<LAST;i++){if(i%4==1)continue;const x=X[i]+280;if(!leaf[x]&&Math.abs(hero.x-(x-62))<22&&Math.abs(hero.v)>30){leaf[x]=.01;puff(x-62,-8,14,['#e8742c','#ffc863','#b9500b'])}if(leaf[x])leaf[x]=Math.min(1,leaf[x]+dt*3);if(leaf[x]===1&&!vis(x,200))leaf[x]=0}
 for(const h of hops)h.t+=dt/.5;hops=hops.filter(h=>h.t<1);for(const p of parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=330*dt;p.vx*=1-dt*1.500;p.r+=dt*5;p.l-=dt}parts=parts.filter(p=>p.l>0)}

/* ---------- fitting it to the screen ---------- */
const put=(b,x,y,w,h)=>{if(!b)return;w=Math.max(44,w);h=Math.max(44,h);const c=`left:${(x-w/2).toFixed(1)}px;top:${(y-h/2).toFixed(1)}px;width:${w.toFixed(1)}px;height:${h.toFixed(1)}px`;if(b.at!==c)b.style.cssText=b.at=c};
function hits(){if(stop==null||stop===LAST||!LAST)return;const s=stops[stop],n=s.it.o.length,b=$('hits').children,x=u=>CX+(X[stop]-cam+u)*S,y=v=>GY+v*S;
 if(s.type=='line')COST[n-1].forEach((c,i)=>put(b[i],x(c),y(-250),(n>4?72:78)*S,148*S));if(s.type=='stall')COST[n-1].forEach((c,i)=>put(b[i],x(c),y(-200),(n>3?78:96)*S,108*S));
 if(s.type=='post')for(let j=0;j<n;j++)put(b[j],x(40),y(-300+j*(n>4?48:54)),256*S,46*S);
 if(s.type=='haunt'){LAMP.forEach((c,i)=>put(b[i],x(c),y(-139),60*S,58*S));put(b[5],x(75),y(-52),92*S,104*S)}
 if(s.type=='moon'){for(let i=0;i<n;i++){const p=moonAt(i);put(b[i],p[0],p[1]+14*S,74*S,74*S)}const m=moonAt(moonT);put($('moon'),m[0],m[1],76*S,76*S)}}
function measure(){const w=api.w,h=api.h,d=Math.min(2,window.devicePixelRatio||1);if(typing&&w===W)return;W=w;H=h;dpr=d;const side=H<=480&&W>=560,foot=side?78:96;root.classList.toggle('side',side);
 if(cv.width!==Math.round(W*d)||cv.height!==Math.round(H*d)){cv.width=Math.round(W*d);cv.height=Math.round(H*d)}cv.style.height=H+'px';GY=H-foot-12;CX=side&&stop!==LAST?W*.67:W/2;S=side?clamp(Math.min((GY-44)/385,W*.62/390),.45,1.9):clamp(Math.min(W/392,(GY-164)/388),.55,1.9);
 wide=side?1:clamp(W/S/400,1,1.7);app.style.setProperty('--cx',side?'18%':'50%');app.style.setProperty('--endh',Math.max(170,GY-52-(side?10:112*S))+'px');
 if(stop!=null&&stop<LAST){const bw=Math.min(500,W-24);$('say').style.setProperty('--tail',clamp(bw/2+SPEAK[stops[stop].type]*S*(side?0:1),30,bw-30)+'px')}dots()}
function frame(t){if(gone)return;const dt=Math.min(.05,Math.max(0,(t-last)/1000));last=t;if(!calm||t-lastDraw>90){step(calm?.09:dt);hits();paint();lastDraw=t}raf=requestAnimationFrame(frame)}
raf=requestAnimationFrame(t=>{last=t;frame(t)});
return{draw,mark(){sent=false;refresh()},size:measure,move(m){calm=!m;$('jump').hidden=calm;$('keys').hidden=calm;if(calm&&hero.goal!=null){const g=hero.goal;hero.x=stand(g);cam=X[g];arrive(g)}},close(){gone=true;cancelAnimationFrame(raf);removeEventListener('keydown',down);removeEventListener('keyup',up);removeEventListener('blur',off);try{ac?.close()}catch{}}}}};
}
