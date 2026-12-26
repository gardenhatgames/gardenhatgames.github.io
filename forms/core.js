/* What every level shares: the questions as one flat list, what has been answered, how much room words need,
   and where pages start. Nothing in here knows about Halloween. */
{
const KINDS={short:'Short answer',long:'Long answer',one:'Pick one',any:'Pick any',yn:'Yes or no',scale:'1 to 5',num:'Number',date:'Date'};
const opts=q=>q.k=='yn'?['Yes','No']:q.k=='scale'?['1 or 2','4 or 5']:q.k=='one'||q.k=='any'?q.c.map(s=>s.trim()).filter(Boolean):[];
const kind=q=>(q.k=='one'||q.k=='any')&&!opts(q).length?'short':q.k; // no choices yet: let people write
const hit=(q,a)=>{if(!q.f||!q.f.t.trim()||a==null)return false;const o=Math.min(q.f.on,opts(q).length-1);return q.k=='scale'?(o?a>3:a<3):q.k=='any'?a.includes(o):a===o};
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);

/* One item is one place that needs an answer. A follow-up is an item too, with par set to the question it belongs to:
   it waits, asleep, until that question is answered the right way. */
const items=S=>S.qs.filter(q=>q.t.trim()).flatMap(q=>{const k=kind(q),it={id:q.id,q,k,t:q.t.trim(),o:k=='one'||k=='any'||k=='yn'?opts(q):[],lo:q.lo.trim(),hi:q.hi.trim(),pg:q.pg};
 return q.f&&q.f.t.trim()&&opts(q).length?[it,{id:q.id+'f',q,k:'short',t:q.f.t.trim(),o:[],par:it}]:[it]});
const live=(it,A)=>!it.par||hit(it.q,A[it.par.id]);
const text=(it,A)=>{const v=A[it.id];if(v==null||v===''||(it.k=='any'&&!v.length))return'';
 if(it.k=='one'||it.k=='yn')return it.o[v]||'';if(it.k=='any')return v.map(i=>it.o[i]).filter(Boolean).join(', ');if(it.k=='scale')return v+' out of 5';
 if(it.k=='date'){const[y,m,d]=v.split('-');return new Date(y,m-1,d).toLocaleDateString(undefined,{dateStyle:'long'})}return String(v).trim()};
const has=(it,A)=>!!text(it,A);

/* ---------- how much room words need. font is like "700 {} Grandstander" ---------- */
let ink=new Map,cx;
const width=(s,font)=>{const k=font+s;let v=ink.get(k);if(v==null){cx??=document.createElement('canvas').getContext('2d')||0;if(cx){cx.font=font.replace('{}','100px');v=cx.measureText(s).width/97}else v=s.length*.56;ink.set(k,v)}return v}; // /97: a little spare, so a line never breaks sooner than counted
const forget=()=>{ink=new Map};
const longest=(t,font)=>Math.max(...t.split(/\s+/).map(w=>width(w,font)));
function lines(t,font,size,w){let n=1,x=0;const sp=width(' ',font)*size;
 for(const p of String(t).split(/\s+/)){const a=width(p,font)*size;if(a>w){if(x)n++;n+=Math.ceil(a/w)-1;x=a%w}else if(x&&x+sp+a>w){n++;x=a}else x+=(x?sp:0)+a}return n}
// the largest size, from max down to min, at which the words fit w by h without breaking a word; null if none does
function fit(t,font,max,min,w,h,lh=1.2){for(let s=max;s>=min-.001;s-=.1)if(longest(t,font)*s<=w&&lines(t,font,s,w)*s*lh<=h)return Math.round(s*10)/10;return null}

/* ---------- pages: only where the person making the form started a new one ---------- */
const pages=all=>{const r=[[]];for(const it of all){if(it.pg&&!it.par&&r.at(-1).length)r.push([]);r.at(-1).push(it)}return r.map(its=>({its}))};

/* ---------- answering: any level gives its inputs data-i (which item) and data-j (which choice) ---------- */
function answer(el,A,it){const j=+el.dataset.j;return el.type=='checkbox'?(el.checked?[...(A[it.id]||[]).filter(x=>x!=j),j].sort((a,b)=>a-b):(A[it.id]||[]).filter(x=>x!=j)):el.type=='radio'?j:el.value}
const on=(it,j,A)=>it.k=='any'?(A[it.id]||[]).includes(j):A[it.id]===j;
const attrs=(it,j,A)=>`type="${it.k=='any'?'checkbox':'radio'}" id="a-${it.id}-${j}" name="a-${it.id}" data-i="${it.id}" data-j="${j}"${on(it,j,A)?' checked':''}`;
// a box to write in: one line, several lines, a number or a date
const pen=(it,A,rows=0,x='')=>rows?`<textarea id="a-${it.id}" data-i="${it.id}" rows="${rows}" maxlength="2000" ${x}>${esc(A[it.id]||'')}</textarea>`
 :`<input id="a-${it.id}" data-i="${it.id}" autocomplete="off" enterkeyhint="done" type="${it.k=='num'?'number" inputmode="decimal':it.k=='date'?'date':'text'}" value="${esc(A[it.id]??'')}" ${x}>`;
// the line above a follow-up that says what it follows
const after=(it,A)=>it.par?`${it.par.t} ${text(it.par,A)}`.trim():'';

window.FL={levels:{},KINDS,opts,kind,hit,esc,items,live,text,has,width,forget,longest,lines,fit,pages,answer,on,attrs,pen,after,
 calm:()=>matchMedia('(prefers-reduced-motion:reduce)').matches,
 many:(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')};
}
