/* What every template's picture levels share: the pen, the makers of things that are as big as their question, which
   thing each question becomes, where they all stand, and the page around them. Nothing in here knows about Halloween,
   gardens or any other place: a template (T) brings its drawings, its things and its land.
   Units: a drawing has 10 to 1rem. A computer shows 100rem across, a phone 36. */
{
const{esc,lines,longest,many}=FL;
/* ---------- the pen ---------- */
const sh=d=>d.replace(/\d+\.\d{2,}/g,m=>(+m).toFixed(1));
const P=(d,f,x='')=>`<path d="${sh(d)}" fill="${f}"${x&&' '+x}/>`,L=(d,c,w,x='')=>`<path fill="none" stroke-linecap="round" stroke-linejoin="round" d="${sh(d)}" stroke="${c}" stroke-width="${w}"${x&&' '+x}/>`,E=(x,y,a,b,f,o='')=>`<ellipse cx="${Math.round(x*10)/10}" cy="${Math.round(y*10)/10}" rx="${Math.round(a*10)/10}" ry="${Math.round(b*10)/10}" fill="${f}"${o&&' '+o}/>`,n1=v=>Math.round(v*100)/100,G=(x,y,s,h,r=0)=>`<g transform="translate(${n1(x)} ${n1(y)})${r?` rotate(${n1(r)})`:''}${s==1?'':` scale(${n1(s)})`}">${h}</g>`;
// a part that can move: its class names say how, x and y are the point it turns around
const A=(c,x,y,h,d=0)=>`<g class="${c}" style="transform-origin:${x}px ${y}px${d?`;animation-delay:-${d}s`:''}">${h}</g>`;
const stops=s=>s.map(([o,c,p=1])=>`<stop offset="${o}" stop-color="${c}" stop-opacity="${p}"/>`).join(''),lin=(id,a,...s)=>`<linearGradient id="${id}" ${a}>${stops(s)}</linearGradient>`,rad=(id,...s)=>`<radialGradient id="${id}">${stops(s)}</radialGradient>`,V='x1="0" y1="0" x2="0" y2="1"';
const rnd=n=>{const s=Math.sin(n*127.1+31.7)*43758.5;return s-Math.floor(s)},cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const px=v=>Math.round(v*100)/100,at=(x,y,w,h)=>`left:${px(x)}rem;top:${px(y)}rem;width:${px(w)}rem;height:${px(h)}rem`;
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');
// feet at 0,0; t says how tall it is, so it can be made smaller where there is little room
const tall=(t,h)=>`<g data-t="${Math.round(t)}">${h}</g>`;
// n petals around 0,0 as one path: r how far out, a and b half their width and length
const ring=(n,r,a,b,c,o=0)=>P(many(n,i=>{const t=(i*360/n+o)*Math.PI/180,s=Math.sin(t),k=Math.cos(t),d=i*360/n+o,f=v=>v.toFixed(1);return`M${f(s*(r-b))} ${f(-k*(r-b))}a${a} ${b} ${Math.round(d)} 1 1 ${f(s*2*b)} ${f(-k*2*b)}a${a} ${b} ${Math.round(d)} 1 1 ${f(-s*2*b)} ${f(k*2*b)}Z`}),c);
// many small leaves as one path: pts are [x,y,turn,size]
const leaves=(pts,c)=>P(pts.map(([x,y,r,z=1])=>{const t=r*Math.PI/180,a=Math.cos(t)*z,b=Math.sin(t)*z,f=(p,q)=>`${(p*a-q*b).toFixed(1)} ${(p*b+q*a).toFixed(1)}`;return`M${x.toFixed(1)} ${y.toFixed(1)}q${f(6,-20)} ${f(34,-18)}q${f(-4,22)} ${f(-34,18)}Z`}).join(''),c);
FL.ink={ring,leaves,P,L,E,G,A,lin,rad,V,rnd,cl,px,at,mix,many,tall};

/* ---------- fitting words. K is the skin: K.Q and K.B its fonts, K.S its question sizes, K.form true for white boxes ---------- */
// the largest size at which the words take at most so many lines; if none does, the smallest that breaks no word
const words=(t,w,S,max,font)=>{const ok=S.filter(s=>longest(t,font)*s<=w),s=ok.find(s=>lines(t,font,s,w)<=max)??ok.at(-1)??S.at(-1);return{s,n:lines(t,font,s,w),ok:!!ok.length}};
FL.kit=(K,wide,T)=>{
 const M=wide?46:34,qh=(it,w,max=3)=>{const q=words(it.t,w,K.S,max,K.Q);return{...q,h:q.n*q.s*K.lh}},boardH=q=>q.h+2.1;
 // the question, painted on a board
 const ask=(it,q,x,y,w,c='')=>`<legend class="t ask${c}" style="${at(x,y,w,q.h+.2)};font-size:${q.s}rem">${esc(it.t)}</legend>`;
 // one choice: a drawn thing that lights up, with its word on it or under it
 const pick=(it,j,A,o)=>`<label class="a c ${o.cls||''}" style="${at(o.x,o.y,o.w,o.h)}"><svg viewBox="0 0 ${px(o.w*10)} ${px(o.h*10)}" aria-hidden="true">${o.art}</svg><svg class="lit" viewBox="0 0 ${px(o.w*10)} ${px(o.h*10)}" aria-hidden="true">${o.lit}</svg><input ${FL.attrs(it,j,A)}${o.say?` aria-label="${esc(o.say)}"`:''}><span class="tx" style="top:${px(o.ty)}rem;height:${px(o.th)}rem;left:${px(o.tx||0)}rem;right:${px(o.tr??o.tx??0)}rem;font-size:${o.s}rem">${K.form&&!o.bare?`<i class="m${it.k=='any'?' sq':''}"></i>`:''}<span>${esc(o.t)}</span></span></label>`;
 const set=(it,q,h)=>`<fieldset>${q}${h}</fieldset>`;
 // cells for the choices: how wide, what size, how many lines
 const cells=(it,min,max,S,L,box)=>{for(const s of S){const e=K.form?(box?4.7:2.9):.3;let cw=min;while(cw<=max){if(it.o.every(o=>longest(o,K.B)*s<=cw-e&&lines(o,K.B,s,cw-e)<=L))return{cw,s,n:Math.max(...it.o.map(o=>lines(o,K.B,s,cw-e)))};cw+=.5}}return null};
 const across=(n,most)=>{const c=Math.max(1,Math.min(n,most));return Math.ceil(n/Math.ceil(n/c))};
 // things you write on: as wide as the first width that keeps the question short, and as tall as it takes
 const surface=(id,like,ws,[t,r,b,l],minH,art,o={})=>({id,like,fu:o.fu,any:o.any,pen:o.pen,make(it,v=0){let best=null;const pad=o.dark&&K.form?1.1:0;
  for(let w of wide?ws:[Math.min(o.pw||33,33)]){const iw=w-l-r-2*pad-(o.in||0)*w,n=K.need(it,iw);if(!n)continue;t=o.face?w*o.face:t;best={w,n};if(n.q<=3&&!n.tight&&(!it.o.length||n.h<w*.85))break}
  if(!best)return null;const{w,n}=best,h=Math.max(minH,n.h+t+b+2*pad+(o.in2||0)*w);
  return{w,h,lines:n.q,up:o.up||0,tick:o.tick,html:ans=>({art:art(w*10,h*10,v),lit:o.lit?.(w*10,h*10,v)||'',body:pad?`<div class="card">${K.face(it,ans,n)}</div>`:K.face(it,ans,n),st:`padding:${px(t+(h-t-b-2*pad-n.h)*(o.mid??.4))}rem ${px(r+(o.in||0)*w/2)}rem 0 ${px(l+(o.in||0)*w/2)}rem`,cls:o.cls||''})}}});
 const ends=(it,x,y,w)=>it.lo||it.hi?`<div class="ends" style="left:${px(x)}rem;top:${px(y)}rem;width:${px(w)}rem"><span>${esc(it.lo)}</span><span>${esc(it.hi)}</span></div>`:'';
 const endsH=(it,w)=>it.lo||it.hi?Math.max(lines(it.lo||' ',K.B,K.es,w*.46),lines(it.hi||' ',K.B,K.es,w*.46))*K.es*1.12+.4:0;
 const says=(it,i)=>`${i+1} of 5${i?i==4&&it.hi?', '+it.hi:'':it.lo?', '+it.lo:''}`;
 const isMany=it=>it.k=='one'||it.k=='any'||it.k=='yn';

 /* rows: one choice above the other, each a thing as long as its words (a plank, a book, a fish).
    o.ws widths on a computer, o.pw on a phone; o.side [left,right] room beside the words; o.min lowest row, o.pad room above and below the words
    o.head [inset, room above and below]; o.gap between rows, o.after under the question, o.foot; o.dx how far each row is moved in; o.short: words this short look lost here
    o.art(w,h,i) behind it all (i: top, ys, hs, n, v), o.row(w,h,j,on,v) one row, on: chosen */
 const stack=(id,like,o)=>({id,like,pen:o.pen,make(it,v=0){const n=it.o.length;if(!isMany(it)||n<(o.least||2)||n>(o.most||12))return null;const[sl,sr]=o.side||[1.6,1.6],dx=o.dx||[0],dm=Math.max(...dx),hi=o.head?.[0]??2,hp=o.head?.[1]??2.1,bx=K.form&&/\bbx\b/.test(o.rc)?1.3:0;let b;
  for(const w of wide?o.ws:[Math.min(33,o.pw||33)]){const q=qh(it,w-2*hi,4),tw=w-sl-sr-dm-bx,t=cells(it,tw,tw,K.C,4);if(!t)continue;b={w,q,t};if(t.n<3&&q.n<4)break}
  if(!b||it.k!='yn'&&it.o.every(s=>FL.width(s,K.B)*b.t.s<(o.short??8)))return null;
  const{w,q,t}=b,tw=w-sl-sr-dm-bx-(K.form?2.9:.3),hs=it.o.map(s=>Math.max(o.min||4.4,lines(s,K.B,t.s,tw)*t.s*1.14+(o.pad||1.9))),top=(o.over||0)+q.h+hp+(o.after??.5),gap=o.gap??.6,ys=[];let y=top;for(const h of hs){ys.push(y);y+=h+gap}const h=y-gap+(o.foot??.6);
  return{w,h,lines:q.n,up:o.up||0,tick:o.tick,html:ans=>({art:o.art(w*10,h*10,{top:top*10,over:(o.over||0)*10,ys:ys.map(y=>y*10),hs:hs.map(h=>h*10),n,v})+(o.board===0?'':T.board((o.bx??0)*10,(o.over||0)*10,(w-2*(o.bx??0))*10,(q.h+hp)*10,K.form)),lit:o.on?.(w*10,h*10,v)||'',cls:o.cls||'',body:set(it,ask(it,q,hi,(o.over||0)+hp/2-(o.board===0?0:.12),w-2*hi,o.lt?' lt':''),it.o.map((s,j)=>{const d=dx[(j+v)%dx.length],ww=w-dm;return pick(it,j,ans,{x:d,y:ys[j],w:ww,h:hs[j],cls:'row '+(o.rc||''),art:o.row(ww*10,hs[j]*10,j,0,v),lit:o.row(ww*10,hs[j]*10,j,1,v),ty:.15,th:hs[j]-.3,tx:sl,tr:sr,s:t.s,t:s})}).join(''))})}}});

 /* grid: side by side, each choice a thing with its word under it (o.in absent) or on it (o.in=[left,top,right,bottom] room around the words)
    o.cw widths a cell may have; o.ph height of the drawing; o.most, o.least choices; o.cols [computer, phone]; o.rows [computer, phone]
    o.over room above the question (a roof), o.board===0 when o.art draws where the question is; o.sidew room left and right; o.foot; o.gap between rows, o.lap how far the word reaches into the drawing
    o.art(w,h,i) behind it all (i: over, bh, y0, rh, rows, c, cw, x0, xs, n, v), o.cell(w,h,j,on,v) one thing, feet at the bottom of its box, on: chosen; o.blank(w,h) for an empty place at the end */
 const grid=(id,like,o)=>({id,like,pen:o.pen,make(it,v=0){const n=it.o.length;if(!isMany(it)||n<(o.least||2)||n>(o.most||18))return null;const I=o.in&&(K.form?o.in:o.in1||o.in),side=o.sidew??0,mx=Math.min(M,o.mw||M);let t=null;
  e=(I?2*(o.pad||0)+(K.form&&/\bbx\b/.test(o.rc)?1.2:0):0)+(I?I[0]+I[2]+(K.form&&!o.col?2.9:.8):K.form?4.7:1.9),room=I?o.ph-I[1]-I[3]-(K.form&&o.col?2.7:0):0;
  for(const cw of n==1?[...o.cw,18,21,24]:o.cw)for(const s of K.C)if(!t&&cw*(o.cols1||1)<=mx-2*side&&it.o.every(x=>{const l=lines(x,K.B,s,cw-e);return longest(x,K.B)*s<=cw-e&&(I?l*s*1.12<=room:l<=(o.lines||(n==1?3:2)))}))t={cw,s};if(!t)return null;
  const ln=Math.max(...it.o.map(x=>lines(x,K.B,t.s,t.cw-e))),c=across(n,Math.min(o.cols?.[wide?0:1]||9,Math.floor((mx-2*side)/t.cw))),rows=Math.ceil(n/c);if(rows>(o.rows?.[wide?0:1]||9)||c<2&&n>1)return null;
  const w=Math.min(mx,Math.max(c*t.cw+2*side,o.minw?.[wide?0:1]??(wide?24:30))),hi=o.hx??2,q=qh(it,w-2*hi),bh=boardH(q),lh=I?0:Math.max(K.form?3.6:2.4,ln*t.s*1.12+(K.form?1:.5)),ph=o.ph,ch=I?ph:ph+lh-(o.lap||0),rh=ch+(o.gap??.9),y0=(o.over||0)+bh+(o.after??.3),h=y0+rows*rh-(o.gap??.9)+(o.foot??.6),pos=j=>{const r=Math.floor(j/c),m=o.blank?c:Math.min(n-r*c,c);return[(w-m*t.cw)/2+(j%c)*t.cw+(o.pad||0),y0+r*rh]},cw=t.cw-2*(o.pad||0);
  return{w,h,lines:q.n,up:o.up||0,tick:o.tick,html:ans=>({art:o.art(w*10,h*10,{over:(o.over||0)*10,bh:bh*10,y0:y0*10,ph:ph*10,rh:rh*10,rows,c,cw:cw*10,at:[...Array(n)].map((_,j)=>pos(j).map(x=>x*10)),n,v})+(o.board===0?'':T.board((o.bx??0)*10,(o.over||0)*10,(w-2*(o.bx??0))*10,bh*10,K.form))+(o.blank?many(c*rows-n,i=>{const[x,y]=pos(n+i);return G(px(x*10),px(y*10),1,o.blank(cw*10,ph*10))}):''),lit:o.on?.(w*10,h*10,v)||'',cls:o.cls||'',
   body:set(it,ask(it,q,hi,(o.over||0)+.9,w-2*hi,o.lt?' lt':''),it.o.map((s,j)=>{const[x,y]=pos(j);return pick(it,j,ans,{x,y,w:cw,h:ch,cls:(I?'inn ':'under ')+(o.col?'col ':'')+(o.rc||''),art:o.cell(cw*10,ph*10,j,0,v),lit:o.cell(cw*10,ph*10,j,1,v),ty:I?I[1]:ph-(o.lap||0)+.1,th:I?ph-I[1]-I[3]:lh-.1,tx:I?I[0]:.2,tr:I?I[2]:.2,s:t.s,t:s})}).join(''))})}}});

 /* five things for 1 to 5, one more or bigger than the one before. o.cell(i,on) is drawn in a box 80 wide and 88 high, feet at the bottom; o.S how wide each is, in rem
    o.art(w,h,i) behind and under them (i: bh, y feet, xs middles) */
 const five=(id,like,o)=>({id,like,pen:o.pen,make(it){if(it.k!='scale')return null;const W=wide?38:34,q=qh(it,W-4),bh=boardH(q),S=o.S||[5.7,6.2,6.8,7.4,8.3],g=o.g??.3,tw=S.reduce((a,b)=>a+b)+4*g,e=endsH(it,Math.max(tw,W*.9)),num=K.form?4:2.6,r=o.tall||1.12,y0=(o.over||0)+bh+(o.after??.4),ph=Math.max(...S)*r,h=y0+ph+num+e+.6+(o.foot||0);
  const xs=[];let x=(W-tw)/2;for(const s of S){xs.push(x);x+=s+g}
  return{w:W,h,lines:q.n,up:o.up||0,tick:o.tick,html:ans=>({art:o.art(W*10,h*10,{over:(o.over||0)*10,bh:bh*10,y:(y0+ph)*10,xs:xs.map((x,i)=>(x+S[i]/2)*10)})+(o.board===0?'':T.board(10,(o.over||0)*10,W*10-20,bh*10,K.form)),cls:o.cls||'',body:set(it,ask(it,q,2,(o.over||0)+.9,W-4,o.lt?' lt':''),many(5,i=>{const s=S[i];return pick(it,i+1,ans,{x:xs[i],y:y0+ph-s*r,w:s,h:s*r+num,cls:'num',art:G(0,0,s/8,o.cell(i,0)),lit:G(0,0,s/8,o.cell(i,1)),ty:s*r+.1,th:num-.3,s:K.ns,t:String(i+1),bare:1,say:says(it,i)})})+ends(it,(W-Math.max(tw,W*.9))/2,y0+ph+num,Math.max(tw,W*.9)))})}}});
 return{K,wide,M,qh,boardH,ask,pick,set,cells,across,surface,stack,grid,five,ends,endsH,says,isMany}};

/* ---------- which thing each question becomes: the best one that hasn't just been used ---------- */
function choose(its,cat,seed,bias={}){const used=[];return its.map((it,i)=>{let b=null;for(const o of cat){const l=o.like[it.par?'short':it.k]+(bias[o.id]||0)+(o.pen?.(it)||0);if(!(l>-9)||it.par&&!o.fu)continue;const ago=[...used].reverse().indexOf(o.id),m=l-(ago<0?0:ago<1?9:ago<3?5.5:ago<5?3.4:2)+rnd(i*7+seed)*.01;if(b&&m<=b.m)continue;const r=o.make(it,used.filter(x=>x==o.id).length),mm=r?m-Math.max(0,(r.lines||0)-4)*1.3:0;if(r&&(!b||mm>b.m))b={m:mm,id:o.id,...r}}
  if(!b){const o=cat.find(o=>o.any);b={id:o.id,...o.make(it)}}used.push(b.id);return{it,...b}})}

/* ---------- where they stand: rows of land, left to right and down, in the order the questions were typed. A row is a list of
   columns. With loose on, two small things may stand one behind the other beside a big one ---------- */
const UP=3.4; // room between two things in one column
function rows(ob,wide,side,loose,seed=0){const n=ob.length,W=wide?95:34,best=[...Array(n+1)].map(()=>[1e9]);best[n]=[0];
 const cH=c=>c.length>1?c[0].h+c[0].up+c[1].h+c[1].up+UP:c[0].h+c[0].up,cW=c=>Math.max(...c.map(o=>o.w));
 const ways=m=>!wide?m==1?[[1]]:[]:m==1?[[1]]:m==2?[[1,1]]:m==3?[[1,1,1],...(loose?[[2,1],[1,2]]:[])]:loose?[[2,1,1],[1,2,1],[1,1,2],[2,2]]:[];
 for(let i=n-1;i>=0;i--)for(let m=1;m<=4&&i+m<=n;m++)for(const way of ways(m)){let p=i;const cs=way.map(k=>{const c=ob.slice(p,p+k);p+=k;return c}),hs=cs.map(cH),h=Math.max(...hs),lo=Math.min(...hs),w=cs.reduce((a,c)=>a+cW(c),0)+3.5*(cs.length-1);if(cs.length>1&&w>W)continue;
  const two=cs.filter(c=>c.length>1);if(two.length&&(two.some(c=>Math.max(c[0].h,c[1].h)>27||Math.abs(c[0].w-c[1].w)>16)||h-lo>h*.45))continue;
  const near=!i&&wide&&w<=side&&!two.length,c=(near?Math.max(8,h-24):h)+7+(W-w)*(W-w)*.0035+(h-lo)*.25*(cs.length>1)-(two.length?5:0)-(loose&&wide?rnd(i*13+cs.length*5+seed)*8+(cs.length>2?2:0):0)+best[i+m][0];if(c<best[i][0])best[i]=[c,i+m,near,cs]}
 const r=[];for(let i=0;i<n;i=best[i][1])r.push({cs:best[i][3],near:best[i][2]});return r}

/* ---------- the page. T.title is the thing the form's name stands on, T.heroes what each new page starts with
   (340 wide, feet at 510), T.scene draws everything behind the questions ---------- */
FL.picture=(T,K)=>(pg,{wide,z:Z=1,line,k,n,A:ans,title,nav,empty})=>{
 const W=wide?100:36,O=100-W/2,sx=x=>px((x+O)*10),sy=y=>px(y*10),seed=k*13+(K.start||0)*7+5,R=i=>rnd(i+seed*3.1),cat=T.things(FL.kit(K,wide,T),K,wide);
 const ob=choose(pg.its,cat,seed,K.bias),flip=k%2==1,TT=T.title,I=wide?0:1;
 // the top: the title, and this page's building
 const mw=TT.w[I],mh=TT.h?TT.h[I]:mw,[fw,fh]=TT.room,ts=FL.fit(title,K.J,TT.max[I],3,mw*fw,mh*fh,TT.lh)||3,tl=lines(title,K.J,ts,mw*fw)*ts*TT.lh,mx=TT.x?.[I]??(wide?(flip?93-mw:7):(TT.px??2)),my=TT.y?.[I]??3,hk=(k+(K.start||0))%T.heroes.length,[hw,hero]=T.heroes[hk],hs=wide?1:.62,hx=wide?(flip?6:56):36-hw*.062-1.4,hb=T.hb?.[I]??(wide?60:41);
 const loose=T.loose??0,lay=wide&&T.fluid?FL.place(ob,{z:Z,R,seed,flip,hb,title:my+mh,hero:[hx,hx+hw/10],one:K.one,line,nonear:T.nonear,gaps:T.gaps||[7,5.4],rooms:T.rooms}):0,rs=lay?[]:rows(ob,wide,wide&&!T.nonear?47:0,loose,seed);let y=lay?lay.y:hb;const land=lay?lay.land:[{y:hb-1,ob:[]}],GP=T.gaps||[7,5,4];
 rs.forEach((r,i)=>{const cs=r.cs,m=cs.length,hc=cs.map(c=>c.reduce((a,o)=>a+o.h+o.up,0)+UP*(c.length-1)),wc=cs.map(c=>Math.max(...c.map(o=>o.w))),big=Math.max(...hc);
  // loose: some stand further back, so the feet of a row are never on one line
  const back=cs.map((c,j)=>!loose||m<2||!wide?0:(j+i+k)%2?Math.min(3.5+R(i*9+j)*4.5,Math.max(3.5,big+4-hc[j])):hc[j]<big*.7?Math.min(8,(big-hc[j])*.45):0),lowest=Math.min(...back);back.forEach((_,j)=>back[j]=(back[j]-lowest)*loose);
  const H=Math.max(...hc.map((h,j)=>h+back[j])),tw=wc.reduce((a,x)=>a+x,0);let b=r.near?Math.max(hb+4,my+mh+3+H):y+(i?GP[1]:wide?GP[0]:GP[2])+H;
  // spread along the row, a little unevenly, so nothing lines up like a table
  let L0=2.5,R0=W-2.5;if(!wide){L0=0;R0=W}if(r.near){if(flip)L0=W-49;else R0=49}
  const free=R0-L0-tw,g=[...Array(m+1)].map((_,j)=>(j&&j<m?1:.45)*(.6+R(i*5+j)*.8));if(m==1&&wide&&!r.near){const a=[.16,.8,.42][(i+k)%3];g[0]=a;g[1]=1-a}const s=g.reduce((a,x)=>a+x);let x=L0+free*g[0]/s;const mn=wide?3.5:0,xs=[];
  cs.forEach((c,j)=>{xs.push(x);x+=wc[j]+Math.max(mn,free*g[j+1]/s)});const over=m>1?xs[m-1]+wc[m-1]-R0:0;if(over>0)xs.forEach((_,j)=>xs[j]-=over*(j+1)/m);
  const ro=[];cs.forEach((c,j)=>{let f=b-back[j];[...c].reverse().forEach((o,z)=>{const slack=wc[j]-o.w;o.x=wide?xs[j]+(c.length>1?slack*(z?R(i*3+j):1-R(i*3+j)):0):(36-o.w)/2+(o.w<30&&!(line&&K.one)?[-1,1][(i+k)%2]*(36-o.w)*.22:0);
   o.y=f-o.h+(loose||m<2?0:((R(i*9+j)-.5)*3+(o.h<H*.6?-1.5:0)));f=o.y-o.up-UP});ro.push(...c)});
  land.push({y:b,ob:ro,H,near:r.near,rise:Math.max(...ro.map(o=>b-o.y-o.h))});y=b});
 // snap: a style drawn on one grid (big pixels) keeps every thing on it
 if(T.snap&&!lay)for(const o of ob){o.x=Math.round(o.x/T.snap)*T.snap;o.y=Math.round(o.y/T.snap)*T.snap}
 const ze=FL.ze(wide,Z),last=y+(wide?25+15.5*(ze/Z-1):22);land.push({y:last,ob:[],end:1});const h=last+(wide?5:9),E0=last,sb=wide?48:3;
 // room between the things of one row, at least w wide: from, to
 const free=(l,w)=>{const s=[...l.ob].sort((a,b)=>a.x-b.x),r=[];let a=wide?-6:-30;for(const o of[...s,{x:wide?W+6:66,w:0}]){if(o.x-a>=w)r.push([a,o.x]);a=Math.max(a,o.x+o.w)}return r};
 const c={T,K,wide,k,n,W,O,sx,sy,seed,R,flip,hk,hw,hero,hs,hx,hb,land,h,E0,free,heroArt:()=>G(sx(hx),sy(hb)-510*hs,hs,flip&&wide?`<g transform="translate(${hw} 0) scale(-1 1)">${hero(K)}</g>`:hero(K))},s=T.scene(c);
 const html=ob.map(o=>{const r=o.html(ans),p=FL.spot(o,Z);return`<div class="q o ${o.id} ${r.cls||''}" data-p="${o.it.id}" style="${p.at}"><svg viewBox="${p.box}" aria-hidden="true">${r.art}</svg>${r.lit?`<svg class="lit lamp" viewBox="${p.box}" aria-hidden="true">${r.lit}</svg>`:''}<div class="body" style="${r.st||''}">${r.body}</div><span class="tick"${o.tick?` style="right:${o.tick[0]}rem;top:${o.tick[1]}rem"`:''}></span></div>`}).join('');
 const moon=`<div id="moon" style="left:${mx}rem;top:${my}rem;width:${mw}rem;height:${mh}rem"><svg viewBox="0 0 ${TT.box||'300 300'}" aria-hidden="true">${TT.art(K,k)}</svg><h1 tabindex="-1" style="font-size:${ts}rem;top:${px(mh*TT.mid-tl/2)}rem">${esc(title)}</h1><p id="how" style="top:${px(mh*TT.mid+tl/2+(wide?.7:0))}rem${FL.howsize(Z)}">${empty?'Your questions will show up in the picture as you add them.':n>1?`Page ${k+1} of ${n}`:K.how}</p></div>`;
 return`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${T.defs}</defs></svg><div id="scene" style="--h:${px(h*Z)}rem;--hz:${px(s.hz/10*Z)}rem;${s.sky.map((x,i)=>`--s${i}:${x}`).join(';')}"><svg id="world" viewBox="0 0 2000 ${px(h*10)}" style="${FL.big(Z,h)}" aria-hidden="true"><defs>${s.defs||''}</defs>${s.art}</svg><i class="mist" style="top:calc(var(--hz) - 9rem)"></i><div class="in"${Z==1?'':` style="width:${px(100*Z)}rem"`}>${FL.zoom(Z,moon)}${wide&&s.frame?`<svg id="frame" viewBox="0 0 2000 1000" style="${FL.big(Z,100)}" aria-hidden="true">${s.frame}</svg>`:''}${html}${nav?FL.foot(K.end,{wide,k,n,W},sb,E0-15.5,Z,ze,K.form?12:14):''}</div></div>`};

/* ---------- one kind of land: rolling ground, each stretch overlapping the one before it, with a path coming down.
   o: zones (names, in order); col(z) four colours from the crest down; step(z), far(z,x,i) what stands along the crest; farop;
   crest the colour of its edge; under(l,i,S) anything more on a stretch; path {c,op,stone,sop}; tuft(x,y,s,c); fill[z], small[z] lists of things;
   side(e) what stands at the edges of a phone; asleep(e) what grows where a follow-up waits; lift, wave: how high and how uneven a stretch is; ending(c); floor ---------- */
FL.hills=(c,o)=>{const{wide,k,K,W,O,sx,sy,R,land,free,h,hs,hx,hk,flip}=c,N=o.zones.length,off=k*2+(K.start||0)*2;
 const Z=o.zones.map((_,i)=>o.zones[(i+off)%N]),zone=i=>Z[Math.min(i,99)%N===0&&i?0:(wide?i:Math.ceil(i/1.6))%N],lift=l=>l.end?10:l.ob.length?Math.min(Math.max(cl(l.H*(o.lift??.42),8,17),Math.min(30,(l.rise||0)+4.5)),Math.max(2,l.y-c.hb-(l.near?3:1))):9,[w1,w2]=o.wave||[1.7,.55];
 const ridge=i=>{const l=land[i],a=l.y-lift(l),p=R(i*3)*6,q=R(i*3+1)*6;return x=>a+Math.sin(x/19+p)*w1+Math.sin(x/8.3+q)*w2};
 let g=[],S='';const road=[wide?hx+(o.gate?.[hk]??10)*hs:hx+6.4];
 land.forEach((l,i)=>{const room=i?l.y-land[i-1].y-1.5:99,put=(x,y,h,s=1)=>{const t=+((h.match(/data-t="(\d+)/)||[])[1]||120)/10*s,m=s*Math.min(1,Math.max(.55,(room+(y-l.y))/t));S+=G(sx(x),sy(y),+m.toFixed(3),h)},z=zone(i),C=o.col(z),f=ridge(i),end=i+1<land.length?land[i+1].y+3:h+6,id=`l${k}-${i}`;
  g.push(`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${sy(l.y-lift(l)-2)}" x2="0" y2="${sy(Math.max(end-4,l.y+12))}">${[[0,C[0]],[.05,C[1]],[.42,C[2]],[1,C[3]]].map(([o,x])=>`<stop offset="${o}" stop-color="${x}"/>`).join('')}</linearGradient>`);
  const xs=[...Array(41)].map((_,j)=>j*5),pt=x=>`${x*10} ${sy(f(x-O))}`;
  // far things on the crest
  const step=o.step(z);let far='';for(let x=0,j=0;x<200;j++,x+=step*(o.even?.(z)?1:.8+R(i*50+j)*.5)){const X=x-O;if(!wide&&(X<-14||X>50))continue;far+=G(px(x*10),sy(f(X)+.6),1,o.far(z,x,j+i))}
  S+=i?`<g opacity="${o.farop??.9}">${far}</g>`:far;
  S+=P(`M0 ${sy(end)}V${sy(f(-O))}L${xs.map(pt).join('L')}V${sy(end)}Z`,`url(#${id})`)+(o.crest?L(`M${xs.map(pt).join('L')}`,o.crest,2.500,`opacity="${o.crestop??.32}"`):'');
  S+=o.under?.(l,i,{f,end,z,C,put})||'';
  // the path comes over the crest and down
  const a=road.at(-1),b=i==land.length-2?(wide?58:20):(()=>{const q=land[i+1]?free(land[i+1],8):[];if(!q.length||!wide)return W*(.25+R(i*11)*.5);const s=q[(i+k)%q.length];return cl((s[0]+s[1])/2,6,W-6)})();road.push(b);
  if(!l.end&&o.path){const y0=f(a)+.2,y1=end-1,d=(y1-y0)*.5,w0=i?1.6:3.4,w1=wide?5.5:4;S+=o.path.draw?o.path.draw({a,b,y0,y1,i,e:t=>t*t*(3-2*t)}):P(`M${sx(a-w0)} ${sy(y0)}C${sx(a-w0)} ${sy(y0+d)} ${sx(b-w1)} ${sy(y1-d)} ${sx(b-w1)} ${sy(y1)}H${sx(b+w1)}C${sx(b+w1)} ${sy(y1-d*.9)} ${sx(a+w0)} ${sy(y0+d*1.1)} ${sx(a+w0)} ${sy(y0)}Z`,o.path.c,`opacity="${o.path.op}"`)+many(Math.floor((y1-y0)/5),j=>{const t=(j+.6)/Math.floor((y1-y0)/5),e=t*t*(3-2*t),x=a+(b-a)*e;return E(sx(x+(R(j+i*9)-.5)*2),sy(y0+(y1-y0)*t),14+t*16,4+t*4,o.path.stone,`opacity="${o.path.sop??.22}"`)})}
  S+=many(wide?26:16,j=>o.tuft(sx(-O*.9+(j+R(i*31+j))*((W+O*1.8)/(wide?26:16))),sy(f(0)+3+R(i*17+j*3)*Math.max(3,end-f(0)-6)),.7+R(j)*.4,mix(C[1],C[0],.35),j+i));
  // a follow-up stays out of sight until it is needed; until then something grows there
  for(const p of l.ob)if(p.it.par)put(p.x+p.w/2,p.y+p.h-1,o.asleep(i));
  // bigger things where there is room between the questions, small ones close to them
  if(!i)S+=c.heroArt();
  free(l,9).forEach(([p,q],j)=>{const w=q-p,F=o.fill[z],s=o.small[z],e=i*3+j;if(l.end||!i)return;
   if(!wide&&(p<0||q>36)){const x=p<0?q-3:p+3;if(x>-2&&x<38)put(x,l.y+(e%2?-6:.8),e%2?o.side(e):s[e%2](),.9)}
   else if(w>13){const x=p<0?q-7.5:q>W?p+7.5:p+w*(w>26?.3:.5);put(x,l.y-3-R(e)*2,F[e%F.length]());if(w>26)put(p+w*.72,l.y-1,F[(e+1)%F.length]());if(w>19)put(p<0?q-3.2:p+w*.5,l.y+1.6,s[e%s.length]())}
   else if(w>=9)put((p+q)/2,l.y+.6,s[e%s.length](),.95)});
  if(wide&&i)[-22,122].forEach((x,j)=>{put(x+R(i+j)*9,l.y-2,o.fill[z][(i+j)%o.fill[z].length](),1.1)});
 });
 return{defs:g.join(''),art:S+(o.ending?.(c)||''),hz:sy(ridge(0)(20))}};
/* words for the shadings, once in the page itself: some browsers look for them there */
FL.shade=(id,defs)=>{if(!document.getElementById(id))document.body.insertAdjacentHTML('beforeend',`<svg id="${id}" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${defs}</defs></svg>`)};
}
