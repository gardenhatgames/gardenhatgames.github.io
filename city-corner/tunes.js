// Music that somebody wrote down: the tunes on the records and under the film (records.js, film.js). A tune is a melody and its chords; the hands under it (waltz, tango, swing…) are worked out from the chords here.
// TUNES.make(name) => {ev:[[seconds, what, midi, seconds long, how loud]…], len}. TUNES.player(K) plays one through its own horn. All of it made here, none of it anybody else's.
(function(root){
'use strict';
const W=root.WORLD;if(!W)return;const T=root.TUNES={},TAU=Math.PI*2,sin=Math.sin;
/* ---------- what plays ---------- [length, how it's made, its own pitch] */
const piano=f=>(o,s)=>{const d=.62*Math.pow(220/f,.45),k=f<200?1:.7;for(const[m,a,q]of[[1,1,1],[1.004,.45,.8],[2.002,.5*k,.62],[3.007,.28*k,.45],[4.015,.16*k,.3],[5.03,.09*k,.2],[6.05,.05,.15]])D.ring(o,s,0,[[f*m,a,d*q]]);D.puff(o,s,0,.016,.06,1,1100,.8)},
 pluck=(f,b,d)=>(o,s)=>{for(let m=1;m<10;m++)D.ring(o,s,0,[[f*m*(1+.00025*m*m),(m%3===0?.4:1)/Math.pow(m,b),d/Math.sqrt(m)/(1+m*.08)]])};
const INS={
 pl:[2.6,piano(110),45],pm:[2.2,piano(261.63),60],ph:[1.6,piano(587.33),74],
 bs:[1.2,(o,s)=>{pluck(82.41,1.25,.36)(o,s);D.puff(o,s,0,.02,.12,0,500,.7)},40],
 gl:[1.6,pluck(130.81,1.1,.5),48],gh:[1.3,pluck(392,1.05,.36),67],
 wh:[1.5,(o,s)=>{D.tone(o,s,0,1.48,522,523.25,1,0,[5.1,.007],.06,.12);D.puff(o,s,0,1.4,.05,1,1700,2.2,.05,.2)},72],
 hn:[1.4,(o,s)=>{D.tone(o,s,0,1.38,347,349.23,1,2,[5.2,.004],.045,.12);D.mouth(o,s,[[850,520,1],[1450,650,.7],[380,170,.8]])},65],
 cl:[1.4,(o,s)=>{D.tone(o,s,0,1.38,440,440,1,1,[4.9,.0035],.045,.12);D.mouth(o,s,[[470,240,1],[1400,500,.45],[2300,700,.2]])},69],
 vn:[1.7,(o,s)=>{D.tone(o,s,0,1.68,438,440,1,2,[5.6,.007],.09,.2);D.mouth(o,s,[[560,260,1],[1150,420,.6],[2700,800,.22]])},69],
 ac:[1.3,(o,s)=>{for(const f of[261.63,263.4])D.tone(o,s,0,1.28,f,f,1,2,null,.04,.09);D.mouth(o,s,[[500,420,1],[1500,900,.6],[2600,900,.3]])},60],
 bx:[1.5,(o,s)=>D.ring(o,s,0,[[1046.5,1,.32],[1048.6,.5,.3],[3130,.16,.08],[5600,.06,.03]]),84],
 br:[.16,(o,s)=>D.puff(o,s,0,.15,1,1,3600,.6,.02,1.4),60],sn:[.1,(o,s)=>D.puff(o,s,0,.09,1,1,2300,.7,.002,2.4),60]};
let D=null;const setup=VX=>{D=VX.dsp;for(const k in INS)VX.rec['T'+k]=[INS[k][0],INS[k][1]]};
const now_=W.VOX;if(now_)setup(now_);else{const o=W.VOXQ;W.VOXQ=v=>{o&&o(v);setup(v)}}
/* ---------- reading it ---------- C#5:1.5 is a note, how many beats; r a rest; a bar line is only for the eye */
const NAME={C:0,D:2,E:4,F:5,G:7,A:9,B:11},pitch=s=>{const m=/^([A-G])([#b]?)(-?\d)$/.exec(s);if(!m)throw new Error('note '+s);return NAME[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+12*(+m[3]+1)};
const line=s=>{const L=[];let t=0;for(const x of s.split(/[\s|]+/)){if(!x)continue;const[n,d]=x.split(':');if(n!=='r')L.push([t,pitch(n),+d]);t+=+d}return{L,t}};
const Q={'':[0,4,7],m:[0,3,7],7:[0,4,7,10],m7:[0,3,7,10],j7:[0,4,7,11],6:[0,4,7,9],m6:[0,3,7,9],h7:[0,3,6,10],o:[0,3,6,9],s:[0,5,7,10],m9:[0,3,7,10,14],j9:[0,4,7,11,14]};
const chord=s=>{const m=/^([A-G][#b]?)(m7|m6|m9|m|j7|j9|h7|7|6|o|s|)(?:\/([A-G][#b]?))?$/.exec(s);if(!m)throw new Error('chord '+s);const pc=n=>(NAME[n[0]]+(n[1]==='#'?1:n[1]==='b'?-1:0)+12)%12;return{r:pc(m[1]),b:m[3]?pc(m[3]):pc(m[1]),q:Q[m[2]]}};
const bars=s=>s.split('|').map(b=>b.trim().split(/\s+/).map(chord));
// the chord in the left hand: the turn of it that's nearest to the one before
const voice=(c,last,mid)=>{const P=c.q.slice(c.q.length>4?1:0,5).map(i=>(c.r+i)%12);let best=null,bd=1e9;for(let k=0;k<P.length;k++){const V=[];let y=mid-8+((P[k]-(mid-8))%12+12)%12;V.push(y);for(let i=1;i<P.length;i++){const p=P[(k+i)%P.length];y+=((p-y)%12+12)%12||12;V.push(y)}for(const o of[-12,0]){const U=V.map(v=>v+o),d=last?U.reduce((a,v)=>a+Math.min(...last.map(l=>Math.abs(l-v))),0)+Math.abs(U[U.length-1]-last[last.length-1])*.3:Math.abs((U[0]+U[U.length-1])/2-mid);const q=d+Math.abs((U[0]+U[U.length-1])/2-mid)*.25;if(q<bd){bd=q;best=U}}}return best};
const low=(pc,at)=>{let y=at-6+((pc-(at-6))%12+12)%12;return y};
// what the hands do in a bar: E(beat, what, note, beats, loud)
const HANDS={
 waltz(E,c,n,V,o){const b=low(c[0].b,o.lo),f=low((c[0].r+c[0].q[2])%12,o.lo);E(0,'b',n%2&&c[0].b===c[0].r&&o.fifth!==0?f:b,1,.8);if(c[1]){E(1,'c',V[0],.55,.42);E(2,'b',low(c[1].b,o.lo),.7,.6);E(2,'c',V[1],.6,.42)}else{E(1,'c',V[0],.55,.42);E(2,'c',V[0],.5,.36)}},
 slow(E,c,n,V,o){E(0,'b',low(c[0].b,o.lo),2.9,.62);E(1,'c',V[0],1.9,.3)},
 still(E,c,n,V,o){E(0,'b',low(c[0].b,o.lo),1.4,.8);E(1.5,'b',low(c[0].b,o.lo),.4,.4);E(2,'c',V[0],.9,.36)},
 tango(E,c,n,V,o){const b=low(c[0].b,o.lo),d=c[1]||c[0],f=c[1]?low(d.b,o.lo):low((c[0].r+c[0].q[2])%12,o.lo);E(0,'b',b,.9,.9);E(1.5,'b',b,.45,.6);E(2,'b',f,.8,.8);E(3,'b',c[1]?f:b,.8,.7);for(const t of[0,1,2,3])E(t,'c',V[t>1&&c[1]?1:0],.28,t%2?.3:.42);if(n%4===3)E(3.5,'c',V[c[1]?1:0],.3,.46)},
 oom(E,c,n,V,o){const b=low(c[0].b,o.lo),d=c[1]||c[0],f=c[1]?low(d.b,o.lo):low((c[0].r+c[0].q[2])%12,o.lo)-(low((c[0].r+c[0].q[2])%12,o.lo)>b+6?12:0);E(0,'b',b,.8,.8);E(1,'c',V[0],.35,.4);E(2,'b',f,.8,.72);E(3,'c',V[c[1]?1:0],.35,.4)},
 swing(E,c,n,V,o,nx){const w=c=>[c.r,c.r+c.q[1],c.r+c.q[2]].map(p=>low(p%12,o.lo)),a=w(c[0]),g=low(nx.b,o.lo),L=c[1]?[a[0],a[2],w(c[1])[0],0]:[a[0],a[1],a[2],0];L[3]=g+(Math.abs(L[2]-g)>1&&L[2]<g?-1:1);L.forEach((p,i)=>E(i,'b',p,.9,i%2?.7:.8));for(const t of[1,3])E(t,'c',V[t>1&&c[1]?1:0],.2,.34);for(const[t,v]of[[0,.3],[1,.5],[1.5,.22],[2,.3],[3,.5],[3.5,.22]])E(t,'d',60,.1,v)},
 slack(E,c,n,V,o){const b=low(c[0].b,o.lo),d=c[1]||c[0],f=c[1]?low(d.b,o.lo):low((c[0].r+c[0].q[2])%12,o.lo),v=V[0],u=V[c[1]?1:0];E(0,'b',b,1.6,.8);E(1,'b',b+12>58?b:b+12,.8,.4);E(2,'b',f,1.4,.68);E(3,'b',c[1]?f:b+12>58?b:b+12,.8,.4);E(.5,'x',v[0],.8,.22);E(1.5,'x',v[1],.8,.26);E(2.5,'x',u[u.length-1],.8,.22);E(3.5,'x',u[1],.6,.2)},
 drone(E,c,n,V,o){const b=low(c[0].b,o.lo);for(const[t,v]of[[0,.8],[1.5,.4],[2,.6],[3,.45],[3.5,.35]])E(t,'b',t===2?b+7:b,.8,v)},
 run(E,c,n,V,o){const b=low(c[0].b,o.lo);for(let t=0;t<4;t+=.5)E(t,'b',t%1?b+12:b,.4,.5);E(0,'c',V[0],.3,.5);E(2.5,'c',V[0],.3,.5)},
 none(){}};
/* ---------- the tunes ---------- s: beats in a minute, m: beats in a bar, form: the parts in order (a small letter after it: said another way) */
const HAT={A:{c:'F|F|Dm|Dm|Gm|Gm|C7|C7|F|F/A|Bb|Bbm|F/C|D7|Gm7 C7|F',
  n:'A4:2 C5:1|A5:2 G5:1|F5:2 D5:1|A4:3|Bb4:2 D5:1|G5:2 F5:1|E5:2 C5:1|G4:3|A4:2 C5:1|A5:2 G5:1|F5:2 D5:1|Db5:3|C5:1 F5:1 A5:1|C6:2 A5:1|G5:1.5 F5:.5 E5:1|F5:3'},
 B:{c:'Bb|Bb|F|F|C7|C7|F|F7|Bb|Bo|F/C|D7|Gm|C7|F|F',
  n:'D5:1 C5:1 D5:1|F5:3|C5:1 Bb4:1 C5:1|F5:3|Bb4:1 A4:1 Bb4:1|E5:2 D5:1|C5:2 A4:1|Eb5:3|D5:1 Eb5:1 F5:1|G#5:2 F5:1|A5:2 F5:1|F#5:1 A5:1 F#5:1|G5:2 Bb5:1|A5:1 G5:1 E5:1|F5:3|r:3'}};
const HATM={A:{c:'Fm|Fm|Db|Db|Bbm|Bbm|C7|C7|Fm|Fm/Ab|Db|Bbm|Fm/C|Db7|Gh7 C7|Fm',
  n:'Ab4:2 C5:1|Ab5:2 G5:1|F5:2 Db5:1|Ab4:3|Bb4:2 Db5:1|G5:2 F5:1|E5:2 C5:1|G4:3|Ab4:2 C5:1|Ab5:2 G5:1|F5:2 Db5:1|Db5:3|C5:1 F5:1 Ab5:1|Cb6:2 Ab5:1|G5:1.5 F5:.5 E5:1|F5:3'}};
const P={
 hat:{s:132,m:3,hands:'waltz',ins:{n:'vn',b:'pl',c:'ac'},v:{n:.5,b:.62,c:.42},lo:41,mid:57,form:'AABA',parts:HAT,thirds:'B'},
 tango:{s:112,m:4,hands:'tango',ins:{n:'ac',b:'bs',c:'pm'},v:{n:.5,b:.8,c:.6},lo:40,mid:58,form:'ABAC',parts:{
  A:{c:'Dm|Dm|Gm|Dm|Eh7|A7|Dm|A7',n:'r:.5 A4:.5 D5:.5 E5:.5 F5:1 E5:.5 D5:.5|A5:1.5 G5:.5 F5:1 D5:1|r:.5 D5:.5 G5:.5 A5:.5 Bb5:1 A5:.5 G5:.5|A5:2 F5:1 r:1|r:.5 E5:.5 G5:.5 Bb5:.5 Bb5:1 A5:.5 G5:.5|C#5:1.5 E5:.5 G5:1 F5:.5 E5:.5|F5:1 D5:1 A4:2|r:2 A4:.5 B4:.5 C#5:.5 E5:.5'},
  B:{c:'F|C7|F|F|Gm|Dm|A7|A7',n:'C5:1.5 A4:.5 C5:1 F5:1|E5:1.5 C5:.5 G4:2|A4:1.5 C5:.5 F5:1 A5:1|G5:1 F5:1 C5:2|D5:1.5 Bb4:.5 D5:1 G5:1|F5:1.5 D5:.5 A4:2|C#5:.5 D5:.5 E5:.5 F5:.5 G5:1 F5:.5 E5:.5|A5:3 r:1'},
  C:{c:'Dm|D7|Gm|Gm|Dm/A|A7|Dm A7|Dm',n:'r:.5 A4:.5 D5:.5 E5:.5 F5:1 A5:1|C6:1.5 A5:.5 F#5:1 D5:1|r:.5 Bb4:.5 D5:.5 G5:.5 Bb5:1 A5:.5 G5:.5|G5:2 r:2|r:.5 A5:.5 G5:.5 F5:.5 F5:1 E5:.5 D5:.5|E5:.5 F5:.5 E5:.5 C#5:.5 Bb4:1 A4:1|D5:1 F5:1 E5:.5 C#5:.5 A4:1|D5:1 D5:.5 r:2.5'}}},
 band:{s:144,m:4,hands:'swing',sw:.17,ins:{n:'hn',b:'bs',c:'gh',d:'br'},v:{n:.5,b:.85,c:.42,d:.09},lo:40,mid:58,form:'AABA',second:'cl',parts:{
  A:{c:'Bb6|G7|Cm7|F7|Dm7 G7|Cm7 F7|Bb6 G7|Cm7 F7',n:'r:.5 D5:.5 D5:.5 F5:1 D5:.5 r:1|r:.5 D5:.5 D5:.5 F5:1 B4:.5 r:1|r:.5 C5:.5 C5:.5 Eb5:1 C5:.5 r:1|A4:1.5 C5:.5 Eb5:1 D5:1|D5:.5 F5:.5 A5:1 G5:.5 F5:.5 D5:1|Eb5:1 C5:.5 A4:.5 r:.5 G4:.5 A4:1|Bb4:1.5 r:2.5|r:4'},
  B:{c:'D7|D7|G7|G7|C7|C7|F7|F7',n:'A4:1.5 C5:.5 D5:2|F#5:1.5 E5:.5 D5:2|B4:1.5 D5:.5 F5:2|E5:1 D5:1 B4:2|G4:1.5 Bb4:.5 C5:2|E5:1.5 D5:.5 C5:2|A4:.5 Bb4:.5 C5:.5 D5:.5 Eb5:1 C5:1|F5:1.5 r:2.5'}}},
 whistle:{s:108,m:4,hands:'oom',ins:{n:'wh',b:'bs',c:'gh'},v:{n:.42,b:.8,c:.4},lo:41,mid:59,form:'ABAB',parts:{
  A:{c:'G|D7|G|C G/B|Am7|G|A7|D7',n:'B4:.75 D5:.25 G5:1 F#5:.75 E5:.25 D5:1|C5:.75 D5:.25 F#5:1 A5:.75 F#5:.25 D5:1|B4:.75 D5:.25 G5:1 B5:.75 A5:.25 G5:1|E5:1 G5:1 D5:2|C5:.75 B4:.25 C5:.75 D5:.25 E5:1 C5:1|B4:.75 D5:.25 G5:1 D5:2|C#5:.75 E5:.25 G5:1 F#5:.75 E5:.25 C#5:1|D5:3 r:1'},
  B:{c:'G|D7|G|C G/B|Am7|G E7|A7 D7|G',n:'B4:.75 D5:.25 G5:1 F#5:.75 E5:.25 D5:1|C5:.75 D5:.25 F#5:1 A5:.75 F#5:.25 D5:1|B4:.75 D5:.25 G5:1 B5:.75 A5:.25 G5:1|E5:1 G5:1 D5:2|C5:.75 D5:.25 E5:.75 F#5:.25 G5:1 E5:1|D5:1 G5:1 G#5:1 B5:1|A5:1 G5:1 F#5:.75 E5:.25 D5:1|G5:2 r:2'}}},
 doreen:{s:66,m:3,hands:'slow',ins:{n:'ph',b:'pl',c:'pm'},v:{n:.62,b:.55,c:.5},lo:41,mid:57,ring:1,form:'AB',parts:{
  A:{c:'Fj7|C|Fj7|C|Dm7|Em7|Fj7|G',n:'r:1 E5:1 D5:1|C5:2 G4:1|r:1 A5:1 G5:1|E5:3|r:1 F5:1 E5:1|D5:1 B4:1 G4:1|A4:2 C5:1|B4:3'},
  B:{c:'Am7|Em7|Fj7|C|Dm7|G7|C|C',n:'r:1 C6:1 B5:1|G5:2 E5:1|r:1 A5:1 F5:1|E5:3|D5:1 F5:1 A5:1|G5:1 F5:1 B4:1|C5:3|r:3'}}},
 porch:{s:92,m:4,hands:'slack',ins:{n:'gh',b:'gl',x:'gl'},v:{n:.62,b:.6,x:.5},lo:44,mid:59,ring:1,form:'ABA',parts:{
  A:{c:'C|C|F|C|G7|G7|C|C G7',n:'E5:.5 G5:.5 E5:.5 C5:.5 D5:.5 E5:.5 C5:1|G4:.5 A4:.5 C5:.5 E5:.5 D5:1 C5:1|A4:.5 C5:.5 F5:.5 A5:.5 G5:.5 F5:.5 C5:1|E5:1.5 D5:.5 C5:2|D5:.5 F5:.5 D5:.5 B4:.5 G4:1 B4:1|D5:.5 E5:.5 F5:.5 G5:.5 F5:.5 D5:.5 B4:1|C5:1.5 E5:.5 G5:1 E5:1|C5:3 r:1'},
  B:{c:'F|F|C|C|D7|D7|G7|G7',n:'A5:1 F5:.5 A5:.5 C6:1 A5:1|G5:.5 F5:.5 C5:.5 D5:.5 F5:2|G5:1 E5:.5 G5:.5 A5:1 G5:1|E5:.5 D5:.5 C5:.5 A4:.5 G4:2|F#5:1 A5:.5 F#5:.5 D5:1 F#5:1|E5:.5 D5:.5 C5:.5 A4:.5 D5:2|G4:.5 A4:.5 B4:.5 D5:.5 F5:1 E5:.5 D5:.5|G5:3 r:1'}}},
 // under the film: the same waltz, every time somebody else
 f_rain:{s:72,m:3,hands:'still',ins:{n:'pm',b:'pl',c:'pm'},v:{n:.6,b:.6,c:.4},lo:38,mid:55,ring:1,form:'A',parts:HATM},
 f_sand:{s:84,m:4,hands:'drone',ins:{n:'pm',b:'pl'},v:{n:.6,b:.5},lo:38,mid:55,form:'AA',parts:{A:{c:'D|D|Eb|D|D|Cm|Eb|D',n:'A4:1.5 Bb4:.5 C#5:1 D5:1|C#5:.5 D5:.25 C#5:.25 Bb4:1 A4:2|Bb4:1 C#5:.5 D5:.5 Eb5:1.5 D5:.5|C#5:1 Bb4:.5 C#5:.5 A4:2|D5:1 Eb5:.5 F#5:.5 G5:1 F#5:.5 Eb5:.5|D5:1 C5:1 Eb5:2|D5:.5 Eb5:.5 D5:.5 C#5:.5 Bb4:1 C#5:1|D5:2.5 r:1.5'}}},
 f_fall:{s:168,m:4,hands:'run',ins:{n:'pm',b:'pl',c:'pm'},v:{n:.6,b:.6,c:.5},lo:40,mid:56,form:'AA',parts:{A:{c:'Am|Bo|E7|Am|Dm|Am|B7|E7|F|Fo|E7|E7',n:'A4:.5 C5:.5 E5:.5 A5:.5 G#5:1 E5:1|F5:.5 D5:.5 B4:.5 D5:.5 F5:1 E5:1|E5:.5 D5:.5 B4:.5 G#4:.5 B4:1 D5:1|C5:.5 B4:.5 A4:1 r:2|D5:.5 F5:.5 A5:.5 D6:.5 C6:1 A5:1|E5:.5 A5:.5 C6:.5 A5:.5 E5:2|D#5:.5 F#5:.5 A5:.5 F#5:.5 D#5:1 B4:1|E5:.5 F5:.5 E5:.5 D#5:.5 E5:2|A5:1 F5:1 C5:2|Ab5:1 F5:1 B4:2|G#5:.5 E5:.5 D5:.5 B4:.5 G#4:1 E5:1|E4:1 r:3'}}},
 f_ball:{s:138,m:3,hands:'waltz',ins:{n:'vn',b:'pl',c:'pm'},v:{n:.5,b:.6,c:.45},lo:41,mid:57,form:'AB',parts:HAT},
 f_moon:{s:60,m:3,hands:'none',ins:{n:'bx'},v:{n:.5},lo:41,mid:57,ring:1,up:12,form:'A',parts:HAT},
 f_brdg:{s:120,m:4,hands:'oom',ins:{n:'pm',b:'pl',c:'pm'},v:{n:.62,b:.55,c:.4},lo:41,mid:57,form:'A',parts:{A:{c:'F|C7|F|Bb F/A|Gm7|C7|F D7|Gm7 C7|F|C7|F|F',n:'A4:.5 C5:.5 F5:1 E5:.5 D5:.5 C5:1|Bb4:.5 C5:.5 E5:1 G5:.5 E5:.5 C5:1|A4:.5 C5:.5 F5:1 A5:.5 G5:.5 F5:1|D5:1 F5:1 C5:2|Bb4:.5 A4:.5 Bb4:.5 C5:.5 D5:1 Bb4:1|E5:1 G5:1 Bb5:1 G5:1|A5:1 C6:1 A5:.5 F#5:.5 D5:1|G5:1 F5:.5 D5:.5 E5:1 C5:1|F5:1 A4:.5 C5:.5 F5:2|E5:.5 G5:.5 Bb5:1 G5:.5 E5:.5 C5:1|F5:1.5 C5:.5 A4:1 C5:1|F5:1 r:3'}}},
 f_ship:{s:112,m:3,hands:'waltz',ins:{n:'vn',b:'pl',c:'ac'},v:{n:.55,b:.62,c:.4},lo:41,mid:57,form:'AA',parts:HAT,thirds:'2'}};
const DONE={};
T.make=k=>{if(DONE[k])return DONE[k];const p=P[k],q=60/p.s,ev=[];let at=0,last=null;const sw=t=>p.sw&&Math.abs(t%1-.5)<.01?p.sw:0,put=(t,ins,m,d,v)=>ev.push([(t+sw(t))*q,ins,m,d*q,v]);
 const pick=(role,m)=>{const i=p.ins[role];return i==='pl'&&m>54?'pm':i==='pm'?(m>67?'ph':m<50?'pl':'pm'):i==='gl'&&m>59?'gh':i};
 [...p.form].forEach((X,si)=>{const S=p.parts[X],B=bars(S.c),N=line(S.n);if(Math.abs(N.t-B.length*p.m)>.001)throw new Error(k+' '+X+' '+N.t+' beats in '+B.length+' bars');
  const Vs=B.map(b=>b.map(c=>last=voice(c,last,p.mid)));
  B.forEach((b,n)=>HANDS[p.hands]((t,r,m,d,v)=>{if(!p.ins[r])return;for(const y of Array.isArray(m)?m:[m])put(at+n*p.m+t+(r==='c'&&Array.isArray(m)?0:0),pick(r,y),y,p.ring&&r!=='n'?d*1.4:d,v*p.v[r]/(Array.isArray(m)?1.7:1))},b,n,Vs[n],p,(B[n+1]||bars(p.parts[p.form[si+1]]?p.parts[p.form[si+1]].c:S.c)[0])[0]));
  // the melody breathes: louder on its way up, softer at the end of a line
  const hi=N.L.reduce((a,l)=>Math.max(a,l[1]),0),lead=p.second&&X==='B'?p.second:null;N.L.forEach(([t,m,d],i)=>{const y=m+(p.up||0),nx=N.L[i+1],leg=nx&&nx[0]-t-d<.01&&d>.45?1.04:.92;put(at+t,lead||pick('n',y),y,(p.ring?Math.max(d,1.6):d*leg),p.v.n*(.78+.22*(m-hi+14)/14)*(t%p.m===0?1.06:1));
   if(p.thirds&&(p.thirds===X||p.thirds==='2'&&si===1)&&d>=1){const b=B[Math.min(B.length-1,t/p.m|0)],c=b[b.length>1&&t%p.m>=p.m/2?1:0];let z=y-3;while(z>y-10&&!c.q.some(i=>(c.r+i-z)%12===0))z--;put(at+t,pick('n',z),z,d*leg,p.v.n*.5)}});
  at+=B.length*p.m});
 ev.sort((a,b)=>a[0]-b[0]);return DONE[k]={k,ev,len:at*q+1.2}};
T.names=Object.keys(P);
/* ---------- a horn of its own ---------- how: {lp,hp: what's left of the top and the bottom, wow: how round the hole in the middle is, dust} */
T.player=(K,how={})=>{const ac=K.ac,g=ac.createGain(),l=ac.createBiquadFilter(),h=ac.createBiquadFilter();g.gain.value=0;l.type='lowpass';l.frequency.value=how.lp||5200;l.Q.value=.5;h.type='highpass';h.frequency.value=how.hp||90;l.connect(h);h.connect(g);g.connect(K.out);const live=new Set();let S=null;
 const VX=W.VOX,me={ac,on:()=>!!S,
  // ask for what it needs beforehand: each sound is made bit by bit
  want(k){let ok=true;for(const i of new Set(T.make(k).ev.map(e=>e[1])))if(!VX.buf('T'+i))ok=false;return ok},
  start(k,at,from=0){me.cut();const M=T.make(k);S={M,t0:at-from,i:0};while(S.i<M.ev.length&&M.ev[S.i][0]<from)S.i++},
  cut(){for(const s of live){try{s.stop()}catch(e){}}live.clear();S=null},
  vol(v,n,tc=.12){if(Math.abs(v-(me.v||0))>.0005){me.v=v;g.gain.setTargetAtTime(v,n,tc)}},
  tone(f,n){if(Math.abs(f-(me.f||0))>40){me.f=f;l.frequency.setTargetAtTime(f,n,.15)}},
  run(n){if(!S)return false;const E=S.M.ev;while(S.i<E.length&&E[S.i][0]+S.t0<n+.32){const[t,i,m,d,v]=E[S.i++],at=S.t0+t;if(at<n-.08)continue;const b=VX.buf('T'+i);if(!b)continue;const s=ac.createBufferSource(),q=ac.createGain(),r=Math.pow(2,(m-INS[i][2])/12)*(1+(how.wow||0)*sin(at*3.4)),a=Math.max(n,at+(Math.random()-.5)*.008),e=Math.min(b.duration/r,d+(i[0]==='p'||i[0]==='g'?.12:.03));s.buffer=b;s.playbackRate.value=r;s.connect(q);q.connect(l);q.gain.setValueAtTime(v,a);q.gain.setValueAtTime(v,a+e*.82);q.gain.linearRampToValueAtTime(0,a+e+.05);s.start(a);s.stop(a+e+.06);live.add(s);s.onended=()=>{live.delete(s);s.disconnect();q.disconnect()}}
   if(n>S.t0+S.M.len){S=null;return false}return true}};return me};
})(typeof window!=='undefined'?window:globalThis);
