/* Level 2, the picture form: early evening, with clear white boxes on the things in the picture. The things and the land are in world.js */
{
const{esc,lines,longest,many}=FL,F='700 {} Grandstander',J="400 {} 'Jolly Lodger'";
function cols(it,w,s){let r=null;const n=it.o.length;for(const c of[3,2,1]){if(c>1&&(w<20||n<c*2-1))continue;const lw=(w-(c-1)*.6)/c-5;if(c>1&&it.o.some(o=>longest(o,F)*s>lw))continue;
 const hs=it.o.map(o=>Math.max(4.4,lines(o,F,s,lw)*s*1.2+1.5));if(c>1&&hs.some(h=>h>6))continue;let h=0;for(let i=0;i<n;i+=c)h+=Math.max(...hs.slice(i,i+c))+.55;if(!r||h<r.h)r={c,h}}return r}
function need(it,w){const S=[2,1.85,1.7,1.55,1.4];let ok=S.filter(s=>longest(it.t,F)*s<=w);const tight=!ok.length;if(tight)ok=[1.4];const s=ok.find(s=>lines(it.t,F,s,w)<=3)??ok.at(-1),b=Math.min(s,1.65),q=lines(it.t,F,s,w),k=it.k;
 const c=k=='long'?{h:17.6}:k=='scale'?{h:4.4+(it.lo||it.hi?Math.max(lines(it.lo||' ',F,1.4,w*.46),lines(it.hi||' ',F,1.4,w*.46))*1.7+.3:0)}:it.o.length?(k=='yn'&&w>=13.4?{h:4.6,row:1}:cols(it,w,b)):{h:5};
 return{s,b,q,tight,c,w,h:q*s*1.2+.8+c.h+(it.par?1.75:0)}}
function face(it,A,n){const c=n.c;let h;
 if(it.o.length)h=`<fieldset><legend class="t">${esc(it.t)}</legend><div class="${c.row?'two':'opts'}" style="--c:${c.c||1}">${it.o.map((o,j)=>`<label><input ${FL.attrs(it,j,A)}><i class="m${it.k=='any'?' sq':''}"></i><span>${esc(o)}</span></label>`).join('')}</div></fieldset>`;
 else if(it.k=='scale')h=`<fieldset><legend class="t">${esc(it.t)}</legend><div class="rate">${many(5,j=>`<label><input ${FL.attrs(it,j+1,A)}><b>${j+1}</b></label>`)}</div>${it.lo||it.hi?`<div class="ends"><span>${esc(it.lo)}</span><span>${esc(it.hi)}</span></div>`:''}</fieldset>`;
 else h=(it.par?'<span class="after"></span>':'')+`<label class="t" for="a-${it.id}">${esc(it.t)}</label>`+(it.k=='long'?FL.pen(it,A,6,'class="w ta"'):FL.pen(it,A,0,'class="w"'));
 return`<div class="f" style="--q:${n.s}rem;--b:${n.b}rem">${h}</div>`}
const end=({x,y,wide,k,n})=>`<div id="post" style="left:${x-(wide?2:0)}rem;top:${y+1}rem"><svg viewBox="0 0 240 145" aria-hidden="true">${FL.postArt(240,145)}</svg>${k?'<button class="btn alt" type="button" data-n="back">Back</button>':''}<button class="btn" type="button" data-n="${k<n-1?'next':'end'}">${k<n-1?'Next':'Submit'}</button></div><div id="left"><span id="n" role="status"></span><button type="button" id="find">Show me</button></div>`;
const page=FL.world({form:true,Q:F,B:F,J,S:[2,1.85,1.7,1.55],C:[1.75,1.6,1.45],lh:1.2,es:1.5,ns:1.9,how:'Fill it in, in any order.',need,face,end,start:2,bias:{sign:2.2,slab:1.2,ghost:.6,mail:-2,sheet:1.2,barn:-1.4,post:.4,shelf:1,boos:.8,books:.5}});

FL.levels.picture={fonts:[F,'500 {} Grandstander',J],css:`
:host{color-scheme:light}#root{background:#1d4a4c;color:#241433;font:500 1.6rem/1.3 Grandstander,"Trebuchet MS",system-ui,sans-serif;min-height:100%}
:focus-visible{outline:.35rem solid #ff9d2e;outline-offset:.2rem;box-shadow:0 0 0 .75rem #241433}h1:focus,h2:focus{box-shadow:none}
`+FL.WCSS+`#how{position:absolute;left:10%;right:10%;text-align:center;color:#234550;font-size:1.55rem;line-height:1.25;font-weight:700}
.t{font-size:var(--q,1.9rem);font-weight:700;line-height:1.2;color:#241433}.ask.lt{color:#fff3cf;text-shadow:0 .1rem .3rem #0b2a2c}.dark .ask:not(.lt){color:#fff3cf}.f .t,.card .t{color:#241433}
.card{background:linear-gradient(#fbeccb,#ecd6a6);border:.2rem solid #241433;border-radius:.6rem;padding:.9rem 1.1rem 0;height:100%;box-shadow:0 .3rem 0 #0003}
.barn .card,.wall .card,.mail .card,.pot .card{height:auto;padding-bottom:1.1rem}
.after{display:block;font-size:1.3rem;line-height:1.75rem;height:1.75rem;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;opacity:.85}
.w{background:#fff;border:.2rem solid #241433;border-radius:.7rem;padding:.5rem .9rem;font-size:1.7rem;font-weight:500;line-height:1.4;height:5rem;color:#241433;margin-top:.8rem}.w.ta{height:17.6rem;padding-top:.8rem}input[type=date].w{font-size:1.5rem;padding-inline:.5rem}
.m{flex:none;display:block;width:2.1rem;height:2.1rem;background:#fff;border:.22rem solid #241433;border-radius:50%}.m.sq{border-radius:.5rem}
:checked~.m,:checked~.tx .m{background:radial-gradient(circle,#241433 .52rem,#fff .62rem)}
:checked~.m.sq,:checked~.tx .m.sq{background:#241433 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M4 10.5l4 4 8-9' fill='none' stroke='%23fff' stroke-width='3.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/1.6rem no-repeat}
label:has(input:focus-visible){outline:.35rem solid #ff9d2e;outline-offset:.1rem;border-radius:.8rem}label input:focus-visible{outline:0;box-shadow:none}
.two,.opts{display:grid;grid-template-columns:1fr 1fr;gap:.55rem;margin-top:.8rem}.opts{grid-template-columns:repeat(var(--c),minmax(0,1fr))}
.f label:has(input:not(.w)){position:relative}.f label input:not(.w){position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0}
.two label,.opts label{display:flex;align-items:center;gap:.8rem;min-height:4.4rem;background:#fff;border:.2rem solid #241433;border-radius:.7rem;padding:.5rem .8rem;font-weight:700;font-size:var(--b);line-height:1.2;text-align:left;overflow-wrap:anywhere}.two label{justify-content:center;gap:.6rem}
.two label:has(:checked),.opts label:has(:checked){background:#ffe9a0}
.rate{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:.4rem;margin-top:.8rem}.rate label{display:grid;place-items:center;height:4.4rem;background:#fff;border:.2rem solid #241433;border-radius:.7rem;font-weight:700;font-size:1.8rem}.rate label:has(:checked){background:#ff9d2e}
.ends{font-size:1.5rem;line-height:1.12;font-weight:700;color:#fff3cf;text-shadow:0 .1rem .3rem #0b2a2c}.f .ends{position:static;color:inherit;text-shadow:none;font-size:1.4rem;line-height:1.7rem;margin-top:.3rem}
.tx{font-weight:700;line-height:1.12;gap:.6rem;color:#241433}
.under .tx,.num .tx,.tag .tx,.spine .tx{background:#fff;border:.2rem solid #241433;border-radius:.7rem;padding:0 .5rem}.under .tx,.tag .tx{width:max-content;max-width:calc(100% - .4rem);margin:0 auto}.num .tx{width:4.4rem;margin:0 auto}
.under.c:has(:checked) .tx,.num.c:has(:checked) .tx,.tag.c:has(:checked) .tx,.spine.c:has(:checked) .tx{background:#ffe27a}
.row .tx{justify-content:flex-start;text-align:left;gap:.8rem}.pane .tx,.door .tx{flex-direction:column;gap:.5rem}.pane .tx{line-height:1.05}.pane .tx .m{order:2}
.door .tx{flex-direction:row;background:#fff;border:.2rem solid #241433;border-radius:.7rem}.door.c:has(:checked) .tx{background:#ffe27a}
.tick{position:absolute;z-index:2;right:-.6rem;top:-.8rem;width:3rem;height:3rem;border-radius:50%;background:#1d8a4e url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M4.5 10.5l3.7 3.8 7.3-8.3' fill='none' stroke='%23fff' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/2.2rem no-repeat;border:.25rem solid #fff;visibility:hidden}.done .tick{visibility:visible}
.ghost .tick{right:1rem;top:1rem}.town .tick,.shed .tick{top:12.6rem}.barn .tick{top:10.6rem}.wall .tick{top:-.6rem}.things .tick,.wicks .tick{top:10rem}.cal .tick{top:.4rem}
.btn{position:relative;border:.25rem solid #241433;border-radius:1.2rem;background:#ff9d2e;color:#241433;font-weight:700;font-size:2.2rem;min-height:5.4rem;padding:.4rem 2.2rem;box-shadow:0 .5rem 0 #a34d0c}.btn:active{transform:translateY(.3rem);box-shadow:0 .2rem 0 #a34d0c}.btn.alt{background:#fff3cf;box-shadow:0 .5rem 0 #b9a27a;padding:.4rem 1.4rem}
#post{position:absolute;width:24rem;height:14.5rem;display:flex;gap:.8rem;justify-content:center;padding-top:1.5rem;align-items:flex-start;z-index:1}#post svg{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible}
#left{position:fixed;z-index:5;left:0;right:0;width:max-content;margin:0 auto;bottom:calc(1rem + env(safe-area-inset-bottom,0px));display:flex;align-items:center;justify-content:center;gap:1rem;padding:.5rem .5rem .5rem 1.8rem;border-radius:3rem;background:#fff3cf;box-shadow:0 0 0 .2rem #241433,0 .6rem 1.4rem #0008;font-weight:700;white-space:nowrap}
#left button{border:0;border-radius:2.4rem;background:#241433;color:#fff;font-weight:700;min-height:4.4rem;padding:0 1.6rem}.typing #left{display:none}
#end{min-height:100vh;padding:3rem 1.6rem 5rem;background:linear-gradient(#0a3440,#12525a 60%,#0d3a34)}
#end>div{max-width:56rem;margin:0 auto;background:#fffaf0;border-radius:1.2rem;padding:2.4rem 2rem 2.6rem}
#end h2{font:400 5.2rem/1 "Jolly Lodger",Georgia,serif;outline:0}
#end p{margin-top:.6rem}
#end dl{margin:1.2rem 0 2.4rem}
#end dl>div{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:0 1.2rem;padding:1.1rem 0;border-top:.15rem solid #d8cbb4}
dt{font-size:1.5rem;color:#5b4d68}dd{font-weight:700;font-size:1.9rem;overflow-wrap:anywhere;white-space:pre-wrap;grid-column:1}dd.no{font-weight:500;font-size:1.7rem;color:#a3260f}
#end dl button{grid-column:2;grid-row:1/3;min-height:4.4rem;padding:0 1.4rem;border:.2rem solid #241433;border-radius:.8rem;background:#fff;font-weight:700}
.go{display:flex;flex-wrap:wrap;gap:1.4rem}
.go .alt{background:none;box-shadow:none}

#end{min-height:calc(100vh - var(--bar))}.mist{display:none}
/* everything that moves. Words, boxes and buttons never do. Pivots are written beside each drawing. */

.mist,.only{display:none}#end{min-height:calc(100vh - var(--bar))}
`+FL.WMOVE+`
@media(prefers-reduced-motion:no-preference){.move .tick{transform:scale(.2);transition:transform .35s cubic-bezier(.3,1.5,.5,1)}.move .done .tick{transform:none}}`,
line:true,open:(root,api)=>FL.scene(root,api,{page,fluid:1,one:1,count:n=>n?`${n} left to answer`:'All answered'})};
}
