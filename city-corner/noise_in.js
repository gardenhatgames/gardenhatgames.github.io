// Sounds in the rooms behind the doors: from the things that stand there and from what the people there are doing. The tools and the counting of voices are in noise_out.js (W.VOX).
// A thing: OF[name]. Somebody at a place (H.post in the rooms): DOES, by the word the place is called, and the kind of shop if that matters. Many things and most places make no sound, and that's right.
// What's behind a wall or a floor is dull and faint, through an open door clearer. Two clocks aren't alike, a third of them have stopped, a fridge hums for a while and then doesn't.
(function(root){
'use strict';
const W=root.WORLD,I=W&&W.INS;if(!I)return;
// the two files may come in in either order
const go=VX=>{
const hyp=Math.hypot,rnd=Math.random,sin=Math.sin,TAU=Math.PI*2,rr=(a,b)=>a+rnd()*(b-a),clamp=(v,a,b)=>v<a?a:v>b?b:v,{near,play}=VX,{ring,puff,tone,mouth,each}=VX.dsp;
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);h^=h>>>15;h=Math.imul(h,2246822519);return((h^h>>>13)>>>0)/4294967296};
let now=0,w_=null;
/* ================= what things sound like ================= */
const wood=(o,s,t,k,f=1)=>{ring(o,s,t,[[470*f,1,.012],[910*f,.8,.009],[1650*f,.4,.005]],k);puff(o,s,t,.012,.5*k,1,2600,.8)};
Object.assign(VX.rec,{
 tick:[.06,(o,s)=>{ring(o,s,0,[[2350,1,.004],[4100,.7,.003],[1180,.5,.007]])}],
 bigtick:[.12,(o,s)=>{ring(o,s,0,[[760,1,.012],[1540,.7,.008],[3100,.3,.004]])}],
 drip:[.12,(o,s)=>{tone(o,s,.004,.05,820,1500,1,0,null,.003,.03);ring(o,s,0,[[2900,.25,.004]])}],
 plate:[.3,(o,s)=>{ring(o,s,0,[[2480,1,.03],[4130,.7,.02],[6020,.4,.012],[1460,.3,.02]]);ring(o,s,.06,[[2510,.8,.02],[4200,.5,.012]],.4)}],
 fork:[.34,(o,s)=>{ring(o,s,0,[[3300,.8,.02],[5400,.6,.014],[2100,.4,.02]]);puff(o,s,.07,.12,.25,1,4300,1.6,.03,1);ring(o,s,.23,[[3380,.8,.016],[5500,.5,.01]],.6)}],
 cup:[.16,(o,s)=>{ring(o,s,0,[[1730,1,.014],[3260,.8,.01],[5100,.4,.006]]);ring(o,s,.05,[[1730,.6,.01],[3260,.5,.008]],.35)}],
 glass:[.6,(o,s)=>ring(o,s,0,[[2790,1,.09],[5630,.4,.05],[7300,.2,.03]])],
 spit:[.03,(o,s)=>puff(o,s,0,.026,1,2,4200,.8,.001,3)],
 blub:[.12,(o,s)=>tone(o,s,0,.1,240,430,1,0,null,.012,.06)],
 thump:[.22,(o,s)=>{ring(o,s,0,[[165,1,.03],[330,.7,.016]]);puff(o,s,0,.09,1.2,0,900,.6)}],
 chop:[.12,(o,s)=>{ring(o,s,0,[[610,1,.014],[1190,.8,.01],[2400,.4,.005]]);puff(o,s,0,.02,.7,1,3200,.8)}],
 snip:[.17,(o,s)=>{puff(o,s,0,.05,.6,1,5200,1.2,.02,1);puff(o,s,.075,.03,1,1,6300,1.1);ring(o,s,.078,[[6900,.4,.01],[4700,.3,.01]])}],
 page:[.42,(o,s)=>{puff(o,s,0,.3,.7,1,2700,.7,.1,1.4,4300);puff(o,s,.24,.12,.6,1,3600,.9,.01,2)}],
 pen:[.62,(o,s)=>{let t=0;while(t<.5){const l=.03+rnd()*.06;puff(o,s,t,l,.5+rnd()*.5,1,3900+rnd()*1200,1.6,.01,1);t+=l+rnd()*.03}}],
 key:[.09,(o,s)=>{ring(o,s,0,[[1720,1,.006],[2950,.7,.004],[560,.8,.008]]);puff(o,s,0,.012,.8,1,2600,.7)}],
 ding:[.9,(o,s)=>ring(o,s,0,[[2637,1,.13],[5290,.4,.07],[7900,.15,.04]])],
 zip:[.4,(o,s)=>{for(let i=0;i<18;i++)ring(o,s,i*.019,[[2300,1,.002],[3800,.6,.002]],.6+.4*(i%2));ring(o,s,.36,[[700,1,.008]])}],
 sweep:[.5,(o,s)=>puff(o,s,0,.46,1,1,2100,.6,.12,1.6,3000)],
 stroke:[.42,(o,s)=>{puff(o,s,0,.38,1,1,1700,1.1,.08,.9,2300);each(o,s,(v,t)=>v*(.62+.38*sin(TAU*62*t)))}],// a handsaw, a file, a plane
 nail:[.12,(o,s)=>{ring(o,s,0,[[520,1,.014],[1080,.9,.01],[3050,.5,.012]]);puff(o,s,0,.014,.7,1,2800,.8)}],
 tink:[.35,(o,s)=>ring(o,s,0,[[2130,1,.03],[3480,.7,.022],[5600,.4,.012]])],
 ratch:[.42,(o,s)=>{for(let i=0;i<9;i++)ring(o,s,i*.042,[[1950,1,.003],[3300,.7,.003],[820,.4,.005]],.7+.3*(i%2))}],
 stamp:[.2,(o,s)=>{ring(o,s,0,[[280,1,.012],[640,.5,.01]]);ring(o,s,.09,[[240,1,.022],[520,.8,.014],[1300,.4,.006]],1.3)}],
 press:[.62,(o,s)=>{ring(o,s,0,[[900,.5,.01],[1800,.4,.008]]);ring(o,s,.16,[[130,1,.05],[290,1,.03],[720,.5,.02]],1.4);puff(o,s,.16,.05,.7,1,1300,.7);ring(o,s,.42,[[430,.6,.02],[1150,.5,.012]])}],
 steam:[.85,(o,s)=>puff(o,s,0,.82,1,1,4600,.5,.03,1.6,3300)],
 shuttle:[.6,(o,s)=>{wood(o,s,0,.8,1.2);ring(o,s,.22,[[150,1,.04],[300,1,.024],[610,.6,.014]],1.1);puff(o,s,.22,.04,.5,1,900,.7);wood(o,s,.4,.4,1.5)}],
 breath:[1.25,(o,s)=>puff(o,s,0,1.2,1,1,620,.9,.55,1.1,820)],
 chirp:[.6,(o,s)=>{for(const[t,f,g,k]of[[0,3900,4700,.7],[.09,4300,3700,1],[.2,3900,4700,.8],[.29,4400,3700,1],[.42,3500,3300,.6]])tone(o,s,t,.07,f,g,k,0,null,.01,.03)}],
 bub:[.1,(o,s)=>tone(o,s,0,.07,560,980,1,0,null,.006,.04)],
 roll:[1.5,(o,s)=>{puff(o,s,0,1.45,1,1,430,.7,.2,.4,520);each(o,s,(v,t)=>v*(.75+.25*sin(TAU*9*t)))}],
 pins:[.8,(o,s)=>{for(const[t,f,k]of[[0,1,1],[.018,1.13,.8],[.05,.92,.7],[.09,1.2,.6],[.16,1.05,.4],[.27,.88,.3],[.4,1.1,.18]])wood(o,s,t,k,f*1.35)}],
 balls:[.06,(o,s)=>ring(o,s,0,[[2450,1,.004],[4600,.6,.003]])],
 clank:[.4,(o,s)=>{ring(o,s,0,[[880,1,.05],[1390,.8,.035],[2130,.7,.03],[3370,.4,.02]]);ring(o,s,.05,[[900,.6,.03],[2150,.5,.02]],.5)}],
 cards:[.36,(o,s)=>{for(let i=0;i<13;i++)puff(o,s,i*.022+rnd()*.006,.012,.5+rnd()*.5,2,2600,.8,.001,2)}],
 snap:[.05,(o,s)=>puff(o,s,0,.04,1,1,2300,.8,.001,3)],
 chalk:[.42,(o,s)=>{for(const[t,l]of[[0,.05],[.09,.13],[.28,.1]]){ring(o,s,t,[[2050,1,.004]]);puff(o,s,t,l,.45,1,3300,1.4,.01,.8)}}],
 rub:[.34,(o,s)=>puff(o,s,0,.32,1,1,1500,.7,.1,1.3,1900)],
 chime:[1.8,(o,s)=>ring(o,s,0,[[784,1,.4],[1570,.45,.22],[2350,.3,.14],[3290,.12,.08]])],
 wade:[.6,(o,s)=>{puff(o,s,0,.5,1,1,900,.7,.05,1.6,1700);puff(o,s,.18,.3,.5,1,2100,.9,.05,1.8)}],
 // going round and round: made to join up with themselves
 fridge:[1,(o,s)=>{each(o,s,(v,t)=>{t*=TAU;return sin(120*t)+.55*sin(240*t+1)+.42*sin(360*t)+.3*sin(480*t+2)+.16*sin(600*t)+.1*sin(840*t+1)})}],
 motor:[1,(o,s)=>{each(o,s,(v,t)=>{t*=TAU;return .5*sin(147*t)+.6*sin(294*t)+.5*sin(441*t+1)+.35*sin(735*t)+.25*sin(1176*t+2)+.16*sin(1911*t)});puff(o,s,0,.99,.4,1,2300,.6,.001,0)}],
 stitch:[1,(o,s)=>{for(let k=0;k<13;k++){const t=k/13;ring(o,s,t,[[930,1,.005],[2150,.8,.004]],k%2?1:.86);puff(o,s,t+.03,.016,.5,1,3300,.9)}each(o,s,(v,t)=>{t*=TAU;return v+.12*sin(208*t)+.1*sin(416*t)+.06*sin(832*t)})}],
 belt:[2.4,(o,s)=>{for(let k=0;k<19;k++)ring(o,s,k*.126+(k*k%7)*.004,[[510+(k*5%4)*50,1,.01],[1380,.6,.007]],.35+(k*7%6)/8)}],
 whirr:[1,(o,s)=>{each(o,s,(v,t)=>{t*=TAU;return(sin(212*t)+.6*sin(424*t)+.3*sin(848*t))*(.8+.2*sin(3*t))});puff(o,s,0,.99,.5,1,1100,.7,.001,0)}],
 drillw:[1,(o,s)=>{each(o,s,(v,t)=>{t*=TAU;return sin(1880*t)+.4*sin(3760*t)+.25*sin(940*t)})}],
 // instruments, all at the a over middle c
 iKeys:[1.6,(o,s)=>{for(const[m,a,d]of[[1,1,.42],[2,.4,.28],[3.005,.18,.18],[4.02,.09,.1],[5.05,.04,.07]])ring(o,s,0,[[440*m,a,d]]);puff(o,s,0,.012,.05,1,1600,.8)}],
 iPluck:[1,(o,s)=>{for(let m=1;m<9;m++)ring(o,s,0,[[440*m*(1+.0004*m*m),1/m,.3/Math.sqrt(m)/(1+m*.12)]])}],
 iReed:[1.3,(o,s)=>tone(o,s,0,1.28,438,440,1,1,[4.8,.003],.05,.12)],
 iBow:[1.5,(o,s)=>{tone(o,s,0,1.48,437,440,1,2,[5.4,.006],.12,.2);mouth(o,s,[[620,300,1],[1300,500,.6],[440,120,1]])}],
 iBrass:[1.2,(o,s)=>{tone(o,s,0,1.18,436,440,1,2,[5.2,.003],.06,.12);mouth(o,s,[[900,500,1],[1500,700,.7],[440,150,.8]])}],
 iBox:[1.3,(o,s)=>{tone(o,s,0,1.28,440,440,1,1,null,.05,.1);tone(o,s,0,1.28,443,443,.8,1,null,.05,.1)}],
 // a voice on a small speaker, or in the next room: no words in it
 syl0:[.24,(o,s)=>{tone(o,s,0,.21,142,126,1,2,null,.03,.07);mouth(o,s,[[600,110,1],[1050,160,.7],[2400,300,.25]])}],
 syl1:[.2,(o,s)=>{tone(o,s,0,.17,136,140,1,2,null,.02,.06);mouth(o,s,[[380,90,1],[1900,220,.5],[2500,300,.3]])}],
 syl2:[.3,(o,s)=>{puff(o,s,0,.06,.12,1,3600,.9,.02,1);tone(o,s,.05,.22,150,112,1,2,null,.02,.12);mouth(o,s,[[480,100,1],[880,150,.8],[2500,300,.3]])}]});

/* ================= somebody playing ================= never a whole piece, never the same twice: a phrase, now and then the same one again a little otherwise, and a rest */
const SCALES=[[0,2,4,5,7,9,11],[0,2,3,5,7,8,10],[0,2,4,7,9],[0,2,3,5,7,9,10]],LENS=[1,1,1,2,2,3,1.5,.5];
function tune(q,ins,v,o=q.T){// gives back how long until the next note
 if(!o)o=q.T={sc:SCALES[q.s*4|0],r:53+(q.s*97%1)*12|0,i:0,n:0,at:4,N:new Int8Array(12),L:new Float32Array(12),q:.24+(q.s*31%1)*.17};
 if(o.i>=o.n){if(!o.n||rnd()>.38){o.n=4+rnd()*6|0;let d=o.at;for(let k=0;k<o.n;k++){d+=[-2,-1,-1,0,1,1,2,3][rnd()*8|0]-(d>8?1:d<1?-1:0);o.N[k]=d;o.L[k]=LENS[rnd()*8|0]}o.N[o.n-1]=rnd()<.6?0:o.sc.length;if(rnd()<.4)o.N[o.n-1]=4;o.L[o.n-1]=3}else{const k=o.n-2-(rnd()*2|0);if(k>0)o.N[k]+=rnd()<.5?1:-1}o.i=0;return rr(1.2,q.rest||4.5)}
 const d=o.N[o.i],l=o.sc.length,m=o.r+o.sc[(d%l+l)%l]+12*Math.floor(d/l),t=o.L[o.i]*o.q;play(ins,q.v*v*rr(.7,1),Math.pow(2,(m-69)/12),q.lp,now+.02+rnd()*.012,ins==='iKeys'||ins==='iPluck'?0:t*1.04+.06);o.i++;return t}
const talk=(q,v)=>{q.n=(q.n||0)+1;if(q.n%(5+(q.s*7|0))===0)return rr(.5,2.4);play('syl'+(rnd()*3|0),q.v*v*rr(.5,1),(.86+q.s*.5)*rr(.92,1.1),q.lp);return rr(.11,.24)};

/* ================= what each kind does ================= [how far it's heard, what it does when its time comes: gives back the time until the next, {loop, v, on(q): is it running, f,…}] */
const p_=(q,id,v,r=1,t=0,len=0)=>play(id,q.v*v,r,q.lp,t?now+t:0,len);
// it runs for a while, then not: a clock of its own for each, so that they aren't all on at once
const spell=(q,on,off)=>{const T=on+off,u=(w_.t+q.s*T*3)%T;return u<on};
const N_=null,KIND={
 clock:[4.6,q=>{const big=q.s2<.2;q.n=!q.n;p_(q,big?'bigtick':'tick',big?.022:.016,(.8+q.s*.45)*(q.n?1:.88));return big?.94+q.s*.1:.5}],
 clocks:[6,q=>{q.n=(q.n||0)+1;p_(q,q.n%5===0?'bigtick':'tick',.017*rr(.5,1),.75+(q.n*7%6)*.09);return .13+(q.n*5%7)*.031}],
 fridge:[5.5,N_,{buf:'fridge',v:.013,on:q=>spell(q,38+q.s*30,55+q.s2*60),rate:q=>.94+q.s*.12,stop:q=>p_(q,'thump',.03,1.5)}],
 drip:[5,q=>{p_(q,'drip',.02*rr(.6,1),.8+q.s*.5);return rr(2.6,5)*(.6+q.s)}],
 radiator:[6,q=>{if(rnd()<.25)p_(q,'steam',.006,.8);else{p_(q,'tink',.014*rr(.4,1),(.5+q.s*.3)*rr(.97,1.03));if(rnd()<.4)p_(q,'tink',.008,.52+q.s*.3,rr(.12,.5))}return rr(6,34)}],
 radio:[8,q=>{const r=q.s2;q.rest=6;if(r<.34)return talk(q,.02);return tune(q,['iPluck','iReed','iBox','iKeys','iBow','iBrass'][r*97%1*6|0],.013)},N_,{lp:2700,home:1}],
 tv:[7,q=>talk(q,.026),N_,{lp:3000,home:1,h:[17.5,23.5]}],
 fire:[7,q=>{p_(q,'spit',.05*rr(.3,1),rr(.35,1));if(rnd()<.12)p_(q,'thump',.02,.9);return rnd()*rnd()*3+.12},{buf:'noise',type:'lowpass',f:700,v:.03,rate:()=>.7}],
 tank:[7,q=>{p_(q,'bub',.022*rr(.4,1),rr(.6,1.3));return rr(.1,.42)},{buf:'white',type:'bandpass',f:640,q:1.4,v:.02,rate:()=>.6}],
 washer:[9,q=>{if(!spell(q,80,30))return 3;p_(q,'wade',.02*rr(.6,1),rr(.6,.7));if(rnd()<.35)p_(q,'tink',.012,1.3,rr(.2,.5));return rr(.9,1.15)},{buf:'motor',v:.012,on:q=>spell(q,80,30),rate:q=>.62+q.s*.1}],
 chillr:[7,N_,{buf:'fridge',v:.014,on:q=>spell(q,90,40),rate:q=>.8+q.s*.1}],
 lift:[13,q=>{if(q.up){q.up=0;p_(q,'stamp',.04,.6);p_(q,'ratch',.03,.7,.7);return rr(18,60)}q.up=1;p_(q,'ratch',.03,.62);return 7},{buf:'whirr',v:.02,on:q=>!!q.up,rate:()=>.72}],
 birdc:[9,q=>{p_(q,'chirp',.03*rr(.3,1),.8+q.s*.5+rnd()*.06);return rnd()<.4?rr(.7,1.6):rr(4,17)}],
 // somebody at something
 fry:[8,q=>{p_(q,'spit',.055*rr(.2,1),rr(.6,1.2));if(rnd()<.05)p_(q,'fork',.018,rr(.6,.8));return rnd()*.28+.03},{buf:'white',type:'bandpass',f:4100,q:.6,v:.02,rate:()=>.71}],
 simmer:[7,q=>{p_(q,'blub',.024*rr(.3,1),rr(.8,1.9));if(rnd()<.07)p_(q,'tink',.014,rr(.55,.62));return rnd()*.4+.06},{buf:'noise',type:'bandpass',f:560,q:.7,v:.032,rate:()=>.6}],
 kettle:[7,q=>{q.n=(q.n||0)+1;if(q.n%7===0){p_(q,'cup',.03,rr(.9,1.1));return 1.2}p_(q,'blub',.014,rr(1.4,2.4));return rr(.1,.6)},{buf:'white',type:'bandpass',f:2300,q:.9,v:.014,rate:()=>.55}],
 dishes:[7,q=>{const r=rnd();if(r<.5)p_(q,'plate',.022*rr(.4,1),rr(.8,1.15));else if(r<.8)p_(q,'wade',.02,rr(1,1.3));else p_(q,'fork',.018,rr(.8,1.1));return rr(.6,3.6)},{buf:'white',type:'bandpass',f:2400,q:.5,v:.02,on:q=>spell(q,9,8),rate:()=>.63}],
 tap:[7,q=>{p_(q,'wade',.018*rr(.5,1),rr(1,1.4));return rr(1.4,5)},{buf:'white',type:'bandpass',f:2600,q:.5,v:.02,on:q=>spell(q,8,11),rate:()=>.57}],
 steamer:[8,q=>{if(rnd()<.55)p_(q,'steam',.03,rr(.9,1.1));else p_(q,'cup',.028,rr(.8,1));return rr(3,11)}],
 sew:[9,q=>{if(q.up){q.up=0;q.n=(q.n||0)+1;if(q.n%4===0)p_(q,'snip',.02);return rr(.7,3)}q.up=1;return rnd()<.3?rr(.4,1):rr(1.4,5)},{buf:'stitch',v:.035,on:q=>!!q.up,rate:q=>.86+q.s*.3,tc:.05}],
 lathe:[11,q=>{if(rnd()<.5)p_(q,'stroke',.03,rr(1.3,1.6));return rr(.5,2.4)},{buf:'motor',v:.028,on:q=>spell(q,24,14),rate:q=>.9+q.s*.3}],
 sawm:[15,q=>{if(!spell(q,26,16))return 1;if(q.up){q.up=0;return rr(1.6,5)}q.up=1;return rr(1.2,2.8)},{buf:'motor',v:.045,on:q=>spell(q,26,16),rate:q=>(q.up?1.42:1.72)+q.s*.1,tc:.12}],
 grind:[11,q=>{if(q.up){q.up=0;return rr(1,4)}q.up=1;return rr(.7,2.4)},{buf:'white',type:'bandpass',f:3300,q:2.6,v:.035,on:q=>!!q.up,rate:()=>.83,tc:.08}],
 drill:[8,q=>{if(q.up){q.up=0;return rr(2,9)}q.up=1;return rr(.8,2.6)},{buf:'drillw',v:.008,on:q=>!!q.up,rate:q=>.9+q.s*.2,tc:.07}],
 tumble:[11,q=>{p_(q,'thump',.014*rr(.5,1),rr(.9,1.3));return rr(.7,1.3)},{buf:'belt',v:.02,rate:q=>.56+q.s*.14}],
 belt:[11,q=>{p_(q,'knock',.02*rr(.4,1),rr(.8,1.4));return rr(1.4,6)},{buf:'belt',v:.026,rate:q=>.86+q.s*.2}],
 engine:[11,q=>{p_(q,rnd()<.6?'ratch':'clank',.03*rr(.4,1),rr(.8,1.1));return rr(2,9)}],
 hum:[11,N_,{buf:'whirr',v:.018,rate:q=>.8+q.s*.3}],
 furnace:[11,q=>{p_(q,rnd()<.8?'spit':'clank',.03*rr(.3,1),rr(.3,.8));return rr(.2,2.4)},{buf:'noise',type:'bandpass',f:420,q:.5,v:.06,rate:()=>.8}],
 weld:[11,q=>{if(q.up){q.up=0;return rr(1.4,4)}q.up=1;return rr(1,3.4)},{buf:'white',type:'highpass',f:3800,q:.5,v:.014,on:q=>!!q.up,rate:()=>.37,tc:.03}],
 anvil:[16,q=>{q.n=(q.n||0)+1;p_(q,'anvil',.07*rr(.6,1),rr(.985,1.015));if(rnd()<.35)p_(q,'anvil',.02,1.02,.17);return q.n%(6+(q.s*5|0))===0?rr(4,10):rr(.62,.95)}],
 hammer:[12,q=>{q.n=(q.n||0)+1;p_(q,'nail',.045*rr(.5,1),(.82+q.s*.4)*rr(.97,1.03));return q.n%(3+(q.s*4|0))===0?rr(2.5,9):rr(.28,.4)}],
 tinker:[8,q=>{const r=rnd();p_(q,r<.4?'tink':r<.65?'ratch':r<.85?'nail':'stroke',.02*rr(.4,1),rr(.8,1.2));return rnd()<.4?rr(.3,.8):rr(3,11)}],
 saw:[12,q=>{q.n=(q.n||0)+1;p_(q,'stroke',.04*(q.n%2?1:.7),(q.n%2?.9:1.06)*(.9+q.s*.2));return q.n%(9+(q.s*8|0))===0?rr(3,9):.42+rnd()*.03}],
 file:[8,q=>{q.n=(q.n||0)+1;p_(q,'stroke',.018,rr(1.6,1.75)+q.s*.3);return q.n%6===0?rr(1.6,6):.34+rnd()*.05}],
 plane:[8,q=>{q.n=(q.n||0)+1;p_(q,'rub',.03,rr(.9,1.1));return q.n%7===0?rr(2,6):.62+rnd()*.12}],
 loom:[13,q=>{q.n=(q.n||0)+1;p_(q,'shuttle',.045*rr(.8,1),(.92+q.s*.16)*rr(.99,1.01));return q.n%(14+(q.s*11|0))===0?rr(3,10):.74+q.s*.2+rnd()*.03}],
 wheel:[8,q=>{if(rnd()<.3)p_(q,'creak',.018,1.3);return rr(2,7)},{buf:'whirr',v:.014,on:q=>spell(q,17,7),rate:q=>.66+q.s*.2}],
 press:[12,q=>{q.n=(q.n||0)+1;p_(q,'press',.045,.92+q.s*.18);return q.n%(5+(q.s*6|0))===0?rr(4,11):1.35+q.s*.5+rnd()*.06}],
 ironing:[8,q=>{if(rnd()<.3)p_(q,'steam',.016,rr(1,1.2));else p_(q,'thump',.016,rr(1.2,1.4));return rr(2,6)}],
 stamp:[8,q=>{p_(q,'stamp',.035*rr(.6,1),rr(.95,1.05));return rnd()<.6?rr(.6,1.1):rr(4,14)}],
 type:[9,q=>{if(!q.n||q.n<0){q.n=(q.n||0)+1;if(q.n<1)return .4;q.n=6+rnd()*26|0}q.n--;if(q.n<1){q.n=-2;if(rnd()<.6){p_(q,'ding',.012);p_(q,'zip',.026,1,.32)}return rr(1.2,5)}p_(q,'key',.034*rr(.5,1),(.92+q.s*.2)*rr(.95,1.05));return rnd()<.12?rr(.3,.6):rr(.09,.2)}],
 adding:[7,q=>{q.n=(q.n||0)+1;p_(q,q.n%6===0?'zip':'key',.02,q.n%6===0?1.4:rr(1.1,1.2));return q.n%6===0?rr(1.4,7):rr(.16,.4)}],
 write:[4.5,q=>{p_(q,rnd()<.8?'pen':'page',.016*rr(.5,1),rr(.85,1.2));return rnd()<.5?rr(.7,1.2):rr(3,12)}],
 read:[4.5,q=>{p_(q,'page',.02*rr(.5,1),rr(.85,1.1));return rr(9,38)}],
 sort:[6,q=>{p_(q,rnd()<.7?'page':'snap',.02*rr(.4,1),rr(.9,1.4));return rr(.7,5)}],
 chalk:[8,q=>{p_(q,'chalk',.026*rr(.6,1),rr(.9,1.15));return rnd()<.6?rr(.6,1.3):rr(5,16)}],
 snip:[7,q=>{q.n=(q.n||0)+1;p_(q,'snip',.026*rr(.5,1),(.9+q.s*.2)*rr(.95,1.05));return q.n%8===0?rr(2,7):rr(.24,.6)}],
 dough:[8,q=>{q.n=(q.n||0)+1;p_(q,'thump',.05*rr(.6,1),rr(.9,1.15));return q.n%7===0?rr(2,8):rr(.55,1)}],
 chop:[8,q=>{q.n=(q.n||0)+1;p_(q,'chop',.03*rr(.6,1),(.88+q.s*.25)*rr(.96,1.04));return q.n%(6+(q.s*7|0))===0?rr(1.6,6):rr(.17,.27)}],
 cleaver:[10,q=>{q.n=(q.n||0)+1;p_(q,'chop',.055,.62+rnd()*.04);if(q.n%3===0)p_(q,'thump',.03,1,.02);return q.n%4===0?rr(4,12):rr(.7,1.3)}],
 oven:[8,q=>{const r=rnd();p_(q,r<.4?'clank':r<.75?'rub':'thump',.026,rr(.6,.85));return rr(3,12)},{buf:'noise',type:'bandpass',f:380,q:.6,v:.05,rate:()=>.7}],
 serve:[6,q=>{const r=rnd();p_(q,r<.4?'cup':r<.6?'plate':r<.8?'fork':'rub',.022*rr(.4,1),rr(.85,1.1));return rr(2.5,11)}],
 eat:[5,q=>{p_(q,rnd()<.75?'fork':'cup',.018*rr(.4,1),(.88+q.s*.2)*rr(.97,1.03));return rnd()<.5?rr(1.2,3):rr(4,14)}],
 pour:[6,q=>{p_(q,rnd()<.6?'glass':'cup',.016*rr(.4,1),(.8+q.s*.3)*rr(.96,1.04));return rr(3,13)}],
 till:[7,q=>{const r=rnd();if(r<.3){p_(q,'key',.026);p_(q,'ding',.011,1.05,.12);p_(q,'rub',.022,.9,.2);return rr(14,50)}p_(q,r<.7?'sort1':'snap',.02,rr(.85,1.1));return rr(5,20)}],
 sweep:[8,q=>{q.n=(q.n||0)+1;p_(q,'sweep',.026*rr(.7,1),rr(.92,1.08));return q.n%8===0?rr(2,5):1.06+rnd()*.2}],
 crates:[11,q=>{p_(q,'knock',.04*rr(.4,1),rr(.55,.9));if(rnd()<.4)p_(q,'rub',.03,.7,.25);return rr(2.4,10)}],
 brush:[5,q=>{q.n=(q.n||0)+1;p_(q,q.n%9===0?'cup':'rub',.014*rr(.5,1),q.n%9===0?1.2:rr(1.2,1.5));return q.n%9===0?rr(2,6):rr(.6,1.7)}],
 sand:[7,q=>{q.n=(q.n||0)+1;p_(q,'rub',.026,(q.n%2?1.3:1.45));return q.n%12===0?rr(2,6):.36+rnd()*.05}],
 knit:[3.6,q=>{q.n=(q.n||0)+1;p_(q,'tick',.012*rr(.5,1),rr(1.15,1.3));return q.n%14===0?rr(2,6):q.n%2?.16:rr(.5,.8)}],
 cards:[5.5,q=>{p_(q,rnd()<.15?'cards':'snap',.022*rr(.5,1),rr(.9,1.1));return rr(1.6,7)}],
 pieces:[5,q=>{p_(q,'balls',.026*rr(.6,1),rr(.5,.6));return rr(6,28)}],
 balls:[9,q=>{p_(q,'balls',.045*rr(.5,1),rr(.95,1.05));if(rnd()<.6)p_(q,'balls',.02*rr(.4,1),rr(.96,1.06),rr(.12,.7));if(rnd()<.2)p_(q,'roll',.014,1.5,.6,.7);return rr(5,17)}],
 bowl:[16,q=>{p_(q,'knock',.03,.7);p_(q,'roll',.045,rr(.8,.95),.12);if(rnd()<.85)p_(q,'pins',.06*rr(.3,1),rr(.9,1.1),1.75);return rr(9,24)}],
 dart:[7,q=>{q.n=(q.n||0)+1;p_(q,'nail',.024,rr(.62,.7));return q.n%3===0?rr(5,14):rr(1.2,2.4)}],
 bag:[11,q=>{q.n=(q.n||0)+1;p_(q,'thump',.07*rr(.5,1),rr(.8,1));if(rnd()<.3)p_(q,'chain',.012,.8,.03);return q.n%5===0?rr(1.6,6):rr(.25,.7)}],
 weights:[10,q=>{p_(q,'clank',.035*rr(.4,1),rr(.7,.95));return rnd()<.55?rr(1.4,2.2):rr(6,18)}],
 feet:[9,q=>{q.n=(q.n||0)+1;p_(q,'thump',.022*rr(.5,1),rr(1.5,1.9));return q.n%9===0?rr(1.5,6):rr(.3,.75)}],
 swim:[15,q=>{p_(q,'wade',.03*rr(.5,1),rr(.65,.85));return rr(.9,2.6)}],
 rope:[8,q=>{p_(q,'creak',.024*rr(.5,1),rr(.8,1.2));return rr(2,8)}],
 rock:[6,q=>{q.n=!q.n;p_(q,'creak',.013,q.n?1.32:1.2);return rnd()<.07?rr(4,11):1.15+rnd()*.12}],
 bench:[8,q=>{const r=rnd();p_(q,r<.3?'nail':r<.55?'rub':r<.75?'tink':'knock',.022*rr(.4,1),rr(.9,1.2));return rnd()<.35?rr(.3,.9):rr(3,12)}],
 copier:[8,q=>{p_(q,'rub',.026,.62);p_(q,'snap',.014,.8,.5);return rnd()<.7?1.5+rnd()*.05:rr(5,18)}],
 wires:[7,q=>{p_(q,'key',.02*rr(.4,1),rr(1.2,1.5));return rnd()<.6?rr(.15,.6):rr(2,8)}],
 mumble:[6,q=>talk(q,.022)],
 breath:[3.6,q=>{q.n=!q.n;p_(q,'breath',(q.s2<.16&&q.n?.05:.015),q.n?(q.s2<.16?.5:.92):.74);return q.n?1.75+q.s*.3:2.1+q.s*.5}],
 keys:[16,q=>tune(q,'iKeys',.04)],reed:[15,q=>tune(q,'iReed',.022)],bow:[15,q=>tune(q,'iBow',.027)],brass:[17,q=>tune(q,'iBrass',.026)],box:[15,q=>tune(q,'iBox',.021)],pluck:[12,q=>tune(q,'iPluck',.04)],hum_:[6,q=>{q.rest=9;return tune(q,'iReed',.008)}],
 drums:[16,q=>{q.n=(q.n||0)+1;const u=q.n%16;p_(q,u%4===0?'thump':rnd()<.5?'snap':'balls',.05*rr(.4,1),u%4===0?.8:1);return u===15?rr(1.4,6):[.22,.22,.44,.22][u%4]*(1+q.s*.3)}],
 chimes:[11,q=>{p_(q,'chime',.02*rr(.4,1),Math.pow(2,[0,2,4,7,9,12][rnd()*6|0]/12));return rnd()<.6?rr(.4,1):rr(4,12)}]};
VX.rec.sort1=VX.rec.page;

/* ================= whose sound is whose ================= */
// things by their name: [kind, how many out of a hundred of them, more]
const OF={clock:['clock',64],fridge:['fridge',88],radio:['radio',42],tv:['tv',60],radiator:['radiator',22],sink:['drip',7],tub:['drip',9],basin:['drip',5],toilet:['drip',4],shower:['drip',4],fireplace:['fire',85]};
// what a kind of shop always has
const SHOP=[[/laundromat/,'washer',2],[/tropical fish|aquarium club|^oyster|fishmonger/,'tank'],[/pet shop|bird seed/,'birdc',2],[/clock mender|watch repair/,'clocks'],[/fur storage|ice seller|ice machine|liquor|dairy|flower shop|butcher|cheese|ice cream|deli$/,'chillr'],[/ink maker|printer$/,'hum'],[/coal and wood/,'']];
const set=(k,s)=>{for(const x of s.split(' '))DOES[x]=k},DOES=Object.create(null);
set('fry','fryer griddle grill fry wok pan pans cook cooks cstove burger irons spit rollers');set('simmer','pot pots stir soup vat stock jam copper sauce tomato taste chili ladle range simmer dip tar');set('kettle','kettle urn tea teasink coffee');
set('dishes','sink csink dishes scrub suds');set('tap','basin wash washing rinse taps tap tub hose tubs hands sluice dipper soak developing mist watering water brine wet');set('oven','oven toaster roaster roast nuts');
set('saw','saw slope');set('lathe','lathe truing turning turning2 brass');set('sawm','mill mill2 tail');set('grind','grinder grind sharpen polish wheelg');set('drill','drill');set('belt','belt conveyor sorter bolter hopper pack');
set('engine','engine engines truck car pit under bus tram edna wheel_c ratchet compressor bay gear bleed rads');set('furnace','furnace forge kiln fire boiler glaze lit retort cauldron');set('weld','weld torch flame');set('anvil','anvil');
set('hammer','hammer hammers nail nails nailing lasts last dent bang staves hoops');set('file','locks');set('plane','plane shape shaving ribs');set('tinker','testboard clocks tinker fixit tune fuses switches solder radios trains train layout gauges coils splicer bike bikes stand');
set('sew','sew sews sewing stitch stitching stitcher seamer hem treadle machine1 alter');set('loom','loom loomseat weave weaving warp');set('wheel','wheel spin spin winder reel winding reels bobbins twist wool');
set('press','printer meter print');set('ironing','iron ironing press_i mangle steamer pressing');set('stamp','stamp stampb stampit');
set('type','typing typemin type writer clerkt minutes typist');set('adding','sums tally accounts books');set('write','notebooks desk_w letters write ledger verse code pen labels record register');set('read','reads paper papers reading reader');set('sort','sort sorting proofs index drawers files file tags orders holes parcels mint');
set('chalk','chalk teach verb boardt');set('snip','scissors barber barberchair trim pattern wig');set('dough','dough knead roll pin wedge clay');set('chop','chop peel onions carver slice kitchenboard peeler cutfish');set('cleaver','butcher');
set('serve','hatch serve cups');set('pour','pull wipe pourb');set('till','counter till cashier pay sell');set('sweep','sweep sweeper broom mop swept brooms');set('crates','crate crates sacks load goods stack trolley heap hay boxes_c bales barrels barrow casks shovel feed fork');
set('brush','easel brush mixing brushes lacquer model_p');set('sand','rub rub2 bow stern chamois pumice');set('knit','knit mittens needles crochet');set('cards','cards cards2 deal hand game hold table_c dice fold_c');set('pieces','chess draughts jig board_g');set('balls','table_b pool_b');set('bowl','lane');set('dart','dart');
set('bag','bag ring_b');set('weights','iron_g bench_g weights pbars');set('feet','barre bar_d dance throw');set('swim','swim wade');set('rope','hammock ropes hoist');set('rock','cradle rocker rock rocking baby');
set('copier','copier duplicator');set('wires','wires switchboard plugs');set('birdc','cage parrot canary nests');set('tank','tanks pond aquarium');set('lift','lift');set('mumble','pulpit lectern speaker');
set('keys','piano organ harmonium');set('reed','clarinet flute sax');set('bow','cello quartet violin violins');set('brass','trumpet tubas trombone');set('box','accordion squeeze');set('pluck','guitar harp ukulele');set('hum_','song voice hymn hum');set('drums','kit drumsofa bongo');DOES.stove='@stove';DOES.sofa='@sofa';set('chimes','xylo triangle glockenspiel');set('stamp','');
// some words mean one thing in one shop and another in the next
const CUT=/tailor|dressmaker|alteration|pattern|fabric|curtain|uniform|costume|bridal|hat|wig|sari|zip/,SEW=/tailor|dressmaker|alteration|sail|button hole|uniform|bridal|curtain|glove|bag shop|upholster|shoe|umbrella|flag|needle|tent|canvas|cobbler|costume/;
const BY=[[/barber|hairdresser|wig maker|dog groomer/,{chair:'snip',bench:'snip',dryer:'hum',table:'snip',mirror:'snip',basin:'tap',curl:'snip'}],[/dentist/,{chair:'drill',drill:'drill'}],[SEW,{machine:'sew',bench:'sew',table:'snip',cut:'snip',steam:'steamer'}],[CUT,{table:'snip',cut:'snip'}],
 [/dry cleaner|pleating|laundr|gown/,{press:'steamer',machine:'steamer',steam:'steamer'}],[/laundromat/,{machine:'till',fold:'sort'}],[/cafe|coffee|tea room|breakfast|diner/,{machine:'steamer',counter:'serve',drum:'wheel',stool:'eat',table:'serve'}],[/bar$|bar\b|club|cider|veterans/,{counter:'pour',bar:'pour',stool:'pour',table:'balls',booth:'pour',pool:'balls'}],
 [/restaurant|noodle|ramen|curry|taco|dumpling|chicken|chips|kebab|burger|hot dog|roti|sandwich|deli|lunch|pancake|steak|sushi|injera|empanada|waffle|barbecue|plate lunch|chowder|kitchen|pizza|doughnut|pie shop|soup/,{counter:'serve',bench:'chop',board:'chop',table:'serve',stool:'eat',spit:'fry',knives:'chop',drum:'kettle',steam:'steamer',fold:'dough',line:'serve',window:'serve',rack:'oven',block:'cleaver',wait:''}],
 [/butcher|fishmonger|smokehouse/,{block:'cleaver',slab:'chop',counter:'cleaver',tap:'tap'}],[/bakery|cake|fortune biscuit|cracker/,{table:'dough',bench:'dough',counter:'till'}],[/printer|label|poster/,{press:'press',press2:'press',type:'stamp',cut:'chop'}],[/copy place/,{copier:'copier',cutter:'chop'}],
 [/typing|newspaper|telegram|notary|lawyer|law office|travel|insurance|employment|typewriter/,{desk:'type',key:'wires',try:'type',counter:'sort'}],[/tax|bank|credit|money|check cash|savings/,{desk:'adding',window:'stamp',window2:'stamp',counter:'adding',glass:'sort'}],
 [/billiard|social|game parlor/,{table:'balls',booth:'',machine:'chimes'}],[/bowling/,{lane:'bowl',bench:''}],[/gym|boxing/,{iron:'weights',bench:'weights',bag:'bag',ring:'feet',mirror:'feet',desk:''}],[/dance|yoga/,{bar:'feet',mirror:'feet',mat:'',music:'keys'}],
 [/locksmith|keys/,{bench:'file',counter:'file',safe:'tinker'}],[/shoe repair|cobbler|saddler/,{bench:'hammer',stitcher:'sew',counter:'hammer',horse:'sew'}],[/shoe shine/,{chair:'brush',polish:'brush'}],[/knife grinder|lens|cutler/,{wheel:'grind',bench:'grind',tray:'file'}],[/shave ice|ice seller/,{machine:'grind',saw:'saw'}],
 [/juice/,{press:'grind'}],[/cider|wine press/,{press:'rope'}],[/clock|watch/,{bench:'tinker',wall:'clocks',clocks:'clocks'}],[/glazier|neon|jeweller|optician|instrument repair|radio and|appliance|electric|plumb|motor|bicycle|elevator repair|computer|camera|lamp shop|sewing machines|model shop|toy|doll/,{bench:'tinker',machine:'tinker',counter:'tinker',repair:'tinker',car:'engine',motor:'hum',lift:'engine',stand:'tinker'}],
 [/furniture|boat|carpent|lumber|cooper|basket|frame|picture|upholster|surfboard|door|sign|walking stick|broom|brush|umbrella/,{bench:'plane',saw:'saw',corners:'saw',hull:'sand',shape:'sand',barrel:'hammer',easel:'brush',weaving:'rope',frame:'hammer',counter:'bench'}],[/pottery|kiln/,{wheel:'wheel',kiln:'furnace'}],[/blacksmith|weld|anchor/,{forge:'furnace',anvil:'anvil',bench:'hammer'}],
 [/car repair|motorcycle|tyre|auto|moped/,{bench:'engine',pit:'engine',lift:'engine',round:'engine',bath:'tap',compressor:'hum'}],[/taxi|parcels|sorting/,{hatch:'mumble',counter:'crates'}],[/paint shop|ink|art/,{mixer:'wheel',counter:'till'}],[/department|store|shop|grocer|market|merchant|pharmacy|stationer|supply|wholesale|outlet|goods|newsstand|fruit/,{counter:'till',shelf:'sort',sacks:'crates',bench:'bench',scale:'till',drum:'wheel',window:'',desk:'write',table:''}],
 // the workshops and sheds, and the works
 [/^works$/,{bench:'bench',cut:'sawm',machine:'press',press:'press',saw:'sawm',wheel:'wheel',line:'belt',racks:'crates',window:'',counter:'sort',table:'bench',frame:'hammer',tub:'tap',sew:'sew',spray:'steamer',keys:'tinker',desk:'type',shelf:'crates',hull:'hammer',stones:'hammer',bend:'',steam:'steamer',pump:'hum',work:'bench',small:'tinker',rolls:'crates',panels:'hammer',fit:'hammer',drawings:'write',extra:'',wire:'wheel',plates:'press',store:'crates',oven:'oven',vat:'simmer',grill:'fry',piano:'keys',try:'tinker',cook:'fry',wood:'plane',tins:'belt',chute:'crates',drums:'crates',meal:'crates',coal:'crates',jars:'pour',ropes:'rope',nets:'rope',harp:'tinker',organ:'keys',type:'stamp',mangle:'wheel',knives:'grind',sheet:'press',crank:'wheel',springs:'tinker',cotton:'belt',spoons:'hammer',bells:'chimes',reds:'crates',folder:'press',seat:'',hair:'snip',sofa:''}],
 [/^office/,{desk:'write',copy:'copier',samples:'sort',map:'',machine:'adding',cut:'snip',press:'press',chute:'sort',mic:'mumble',noises:'chimes',booth:'mumble',records:'pluck',board:'wires',wire:'wires',board2:'wires',hush:'',wheel:'tinker',ladder:'',machines:'hum',heap:'sort',row:'type',desk2:'type',orders:'write',store:'crates',clerk:'type',teeth:'drill',chair:'drill',chart:'',drill:'drill',lang:'mumble',phone:'mumble',heads:'',cup:'serve',bench:'bench',model:'plane',window:'',refused:'sort',returns:'sort',dark:'tap',try:'tinker'}],
 [/^home$/,{wires:'tinker',wire:'tinker',table:'@table',sofa:'@sofa',desk:'write',stove:'@stove',machine:'sew',cut:'snip',press:'ironing',birds:'',animals:'',counter:'',board:'',clocks:'clocks',shelf:'',music:'pluck',wheel:'wheel',chair:'@sofa',bench:'tinker',window:'',game:'pieces',lesson:'mumble',spark:'',model:'',fish:'tank',noises:'',paint:'brush',glass:'',stamps:'sort',run:'',baby:'rock',dog:'',knives:'file',half:'',cousins:'',squeeze:'box',lasts:'hammer',hooks:'',drawers:'',tank:'tank',tickets:'sort',board1:'',trains:'tinker',tea:'kettle',wash:'tap',barre:'feet',iron:'ironing',cage:'birdc',stand:'',boxes:'',letters:'write',index:'sort',green:'',oven:'oven',type:'type'}],
 // the big places and the farms
 [/^place$/,{s:'sort',f:'',stove:'@stove',table:'@table',sofa:'@sofa',bed:'',desk:'write',cards:'cards',machine:'hum',press:'press',saw:'saw',bench:'',counter:'serve',serve:'serve',cook:'fry',pour:'pour',milk:'simmer',door:'',board:'chalk',drum:'washer',mangle:'wheel',pump:'hum',boiler:'furnace',radio:'mumble',typing:'type',mix:'brush',pool:'tank',meal:'',eat:'eat',spoon:'eat',spoons:'eat',supper:'eat',lunch:'eat',munch:'eat',soup:'eat',feed:'crates',rope:'rope',bell:'',vat:'simmer',wheel:'wheel',pen:'write',sum:'write',pupil:'write',seat:'read',fish:'tank',shoes:'',nap:'breath',zz:'breath',sleep:'breath',bunk:'breath',cot:'breath',asleep:'breath',doze:'breath',mat:'breath',m:'',bass:'bow',alto:'hum_',gate:'',ladder:'',swim:'swim',crew:'cards',mess:'eat',chili:'simmer',bang:'drums',ropes:'rope',bag:'bag',plank:'plane',boat:'',cart:'crates',kiln:'furnace',cask:'pour',bay:'',paste:'brush',easel:'brush',trumpet:'brass',hammock:'rock',strings:'',polish:'sand',net:'rope',mill:'sawm',mill2:'sawm',tail:'sawm',engine:'engine',work:'bench',iron:'ironing',warm:'',pc:'type',legs:'',flour:'crates',cakes:'serve',sand:'crates',bar:'pour',wall:'',scale:'',window:'',shelf:'',listen:'',ear:'mumble',grind:'grind',flute:'reed',piano:'keys',radios:'mumble',heap:'crates',tub:'tap',serve2:'serve',window2:'',towels:'',slab:'',bake:'dough',row:'',book:'read',map:'',paper:'read'}]];
// what somebody at a place called k does there. where: the shop, 'works', 'office', 'home' or 'place'
const seen=new Map(),kindOf=(k,where)=>{const id=k+'|'+where;let v=seen.get(id);if(v!==undefined)return v;const b=k.replace(/[\d_]+$/,'');v=null;for(const[re,M]of BY)if(re.test(where)){const x=M[k]!==undefined?M[k]:M[b];if(x!==undefined){v=x;break}}if(v===null)v=DOES[k]||DOES[b]||(where!=='home'?DOES[b.replace(/(ing|er|s)$/,'')]:'')||'';if(v&&v[0]!=='@'&&!KIND[v])v='';seen.set(id,v);return v};VX.kindOf=kindOf;
const whereOf=r=>r.B.l.t==='p'?'place':/^(shop|shop2|back|store)$/.test(r.use)&&r.B_?r.B_.b.noun:/^office/.test(r.use)?'office':r.use==='spot'?'works':'home';
// what a stove, a table and a sofa are for, settled by who it is and what day
const some=(v,a)=>{if(v==='@stove')return a<.36?'fry':a<.72?'simmer':a<.9?'kettle':'serve';if(v==='@table')return a<.2?'eat':a<.32?'read':a<.4?'write':a<.44?'cards':a<.5?'chop':'';return a<.13?'read':a<.2?'knit':a<.24?'hum_':''};

/* ================= what's in a room, once ================= */
const ROOM=new WeakMap();function things(r){let L=ROOM.get(r);if(L)return L;if(!r.done)return null;L=[];ROOM.set(r,L);const n={},add=(kind,q,i)=>{const[u,v]=q?q.pu(q.w/2,q.d/2):[(r.bb[0]+r.bb[1])/2,(r.bb[2]+r.bb[3])/2],[x,z]=r.B.at(u,v),id=r.id+kind+i;L.push({kind,r,x,z,y:r.y+1,s:hash(id),s2:hash(id+'b'),due:0,v:0,lp:0,L:null,on:0,seen:-9})};
 if(r.B_&&/^shop2?$/.test(r.use))for(const[re,k,m=1]of SHOP)if(k&&re.test(r.B_.b.noun)){for(let i=0;i<m;i++){const q=r.things[(hash(r.id+k+i)*r.things.length)|0];add(k,q,i)}break}
 for(const q of r.things){const o=typeof q.name==='string'&&OF[q.name];if(!o||n[o[0]]||L.length>3)continue;if(hash(r.id+q.name+'?')*100>=o[1])continue;n[o[0]]=1;add(o[0],q,0)}
 if(r.mov){let m=0;const had={};for(const q of r.mov)if(q.snd&&KIND[q.snd]&&!had[q.snd]&&m<2){had[q.snd]=1;m++;const id=r.id+q.snd+'m';L.push({kind:q.snd,r,x:q.P[0],z:q.P[2],y:q.P[1],s:hash(id),s2:hash(id+'b'),due:0,v:0,lp:0,L:null,on:0,seen:-9,mv:q.of||q})}}
 return L}
// how much of what sounds in room q reaches room r: [how loud, how much of the top]
const RE=[0,0];function through(r,q){if(r===q){RE[0]=1;RE[1]=0;return RE}RE[0]=0;if(!q)return RE;if(!r){/* from the street: by an open door */for(const d of q.open)if(!d.b&&(d.o||0)>.25){RE[0]=.4*d.o;RE[1]=2600;return RE}RE[0]=.1;RE[1]=560;return RE}
 if(r.B!==q.B||Math.abs(r.f-q.f)>1)return RE;for(const d of r.open)if(d.a===q||d.b===q){const o=d.k==='open'?1:Math.min(1,d.o||0);RE[0]=.2+.55*o;RE[1]=620+3600*o;return RE}RE[0]=r.f===q.f?.15:.13;RE[1]=r.f===q.f?600:480;return RE}

/* ================= four times a second ================= */
const ON=[];let on=0,tk=.11,stamp=0;const WHO=new Map(),LOOPS=[];
const up=h=>h>6.4&&h<23;let big=0,step=0;
function hear(q,p,r,room,x,z,y,far){// is it near enough, and how much of it is left
 const K_=KIND[q.kind],R=K_[0],d=hyp(p.x-x,p.z-z,(p.y+1-y)*1.3);if(d>=R)return false;const t=through(r,room);let v=near(d,R,1.4)*t[0];if(!r&&!t[0]||v<.02)return false;if(q.seen!==stamp-1&&q.due<now)q.due=now+rnd()*(K_[2]||q.kind==='clock'?.6:4);q.v=v;q.lp=t[1];const m=K_[3];if(m&&m.lp)q.lp=q.lp?Math.min(q.lp,m.lp):m.lp;q.seen=stamp;ON[on++]=q;return true}
function look(w,r){const p=w.p,h=w.hour%24;stamp++;const old=on;on=0;if(I.on.size&&!(r&&!r.B)){
  for(const B of I.on.values()){const b=B.bb;if(p.x<b[0]-7||p.x>b[1]+7||p.z<b[2]-7||p.z>b[3]+7)continue;if(r&&r.B!==B)continue;const u=B.to(p.x,p.z);
   for(const q of B.rooms){if(q.shaft||Math.abs(q.y-p.y)>4.4||!q.done||hyp(Math.max(q.bb[0]-u[0],0,u[0]-q.bb[1]),Math.max(q.bb[2]-u[1],0,u[1]-q.bb[3]))>8)continue;const L=things(q);if(L)for(const o of L){if(o.mv&&!I.running(o.mv))continue;const m=KIND[o.kind][3];if(m){if(m.h&&!(h>m.h[0]&&h<m.h[1]))continue;if(m.home&&(!up(h)||!(o.who=awake(B,q))))continue}if(o.kind==='radiator'&&!(h<9.5||h>18))continue;hear(o,p,r,q,o.x,o.z,o.y)}}}
  for(const a of w.people){if(!a.p||!a.room||!a.B||!a.spot||a.talk||Math.abs(a.y-p.y)>4.4||Math.abs(a.x-p.x)>16||Math.abs(a.z-p.z)>16)continue;const k=doing(w,a);if(!k||!r&&k==='anvil'&&a.B.l.id==='b787.2')continue;const q=who(a,k);hear(q,p,r,a.room,a.x,a.z,a.y+1)}}
 // people out of doors with something in their hands
 if(w.outs)for(const a of w.outs){if(!a.spot||a.talk||!a.p||Math.abs(a.x-p.x)>16||Math.abs(a.z-p.z)>16)continue;const k=a.sndP===a.p?a.sndK:(a.sndP=a.p,a.sndK=outdoors(a));if(k){const q=who(a,k);if(hear(q,p,null,null,a.x,a.z,a.y+1)&&r){q.v*=.15;q.lp=560}}}
 for(const[a,q]of WHO)if(q.seen<stamp-8){if(q.L)q.L.set(0);WHO.delete(a)}
 // the loudest three of those that go on
 LOOPS.length=0;for(let i=0;i<on;i++){const q=ON[i],m=KIND[q.kind][2];if(!m)continue;const run=!m.on||m.on(q);if(q.on&&!run&&m.stop)m.stop(q);q.on=run;q.g=run?q.v*m.v:0;if(q.g>.0016)LOOPS.push(q)}if(LOOPS.length>3){LOOPS.sort(louder);LOOPS.length=3}
 for(const q of HELD)if(!LOOPS.includes(q)){q.L.set(0,0,.1);q.L=null}HELD.length=0;for(const q of LOOPS){const m=KIND[q.kind][2];if(!q.L)q.L=VX.loop({buf:m.buf,type:m.type,f:m.f,q:m.q,rate:m.rate?m.rate(q):1});const lp=q.lp;q.L.set(q.g*(m.type&&lp?.5:1),lp,m.tc||.25,m.type&&lp?Math.min(m.f,lp*1.3):m.f,m.rate?m.rate(q):1);HELD.push(q)}
 big=r&&r.B&&r.poly&&r.area*r.h>330&&!/librar|read|stacks/.test((r.part||'')+(r.text||'').slice(0,40).toLowerCase())?clamp((r.area*r.h-330)/900,.25,1):0}
const HELD=[],louder=(a,b)=>b.g-a.g;
const awake=(B,r)=>{for(const a of B.folk||[])if(a.c.kind!=='z'&&a.c.kind!=='c'&&(a.c.u.rooms.includes(r)||a.c.kind==='u'&&a.room===r))return a;return null};
const who=(a,k)=>{let q=WHO.get(a);if(!q||q.kind!==k){if(q&&q.L)q.L.set(0);const s=hash(a.id+k);WHO.set(a,q={kind:k,s,s2:hash(a.id),due:0,v:0,lp:0,L:null,on:0,seen:-9})}return q};
VX.runs=(w,a)=>{if(!a.room||!a.B)return true;const k=doing(w,a),m=k&&KIND[k][2];if(!m||!m.on)return true;w_=w;return k==='grind'||k==='drill'||k==='weld'||k==='sew'?true:!!m.on(who(a,k))};
function doing(w,a){if(a.sndP===a.p&&a.sndD===w.day)return a.sndK;a.sndP=a.p;a.sndD=w.day;const p=a.p,r=a.room;let k;if(p.pose==='lie'||a.c&&a.c.kind==='z')k='breath';else if(p.k==='eat')k='eat';else if(p.k==='look'||p.k==='stand')k='';else{const where=whereOf(r);k=kindOf(p.k,where);const m=hash(a.id+p.k+(w.day|0));if(k&&k[0]==='@')k=some(k,m);else if(k==='write'&&r.things.some(q=>q.name==='typewriter')&&m<.75)k='type';else if(k==='till'&&!r.things.some(q=>q.name==='till')&&m<.5)k='sort'}return a.sndK=k&&KIND[k]?k:''}
const POSES={sweep:'sweep',fix:'tinker',draw:'write',pong:'balls'};
const OUTK={tap:'tap',pump:'tap',basin:'tap',saw:'saw',hull:'hammer',barrel:'hammer',barrels:'crates',crates:'crates',chess:'pieces',logs:'crates',smoke:'fire',grill:'fry',hay:'crates',net:'rope',nets:'rope',easel:'brush',sacks:'crates',load:'crates',drums:'drums',cards:'cards',van:'crates',tractor:'engine',bikes:'tinker',car:'engine',cloth:'sort',bread:'',swing:'rock',hose:'tap',wire:'tinker',cable:'tinker'};
const outdoors=a=>{const p=a.p,k=(p.k||'').replace(/\d+$/,''),o=OUTK[k];return o!==undefined&&(p.pose!=='sit'||/chess|cards|drums|nets|easel|swing/.test(k))?o:p.pose==='work'&&/bench|table|board/.test(k)?'bench':POSES[p.pose]||''};

/* ================= every tick ================= */
W.NOISE.push((w,dt,n,room,k)=>{now=n;w_=w;if((tk-=dt)<0){tk=.25;look(w,room&&room.B?room:room?{}:null)}
 for(let i=0;i<on;i++){const q=ON[i];if(q.due<n){const f=KIND[q.kind][1];q.due=n+(f?f(q):9)}}
 // your own steps in a hall come back to you, once and a little later
 const p=w.p;if(big&&p.on&&!p.sit&&p.sp>.4){if(p.gait-step>(p.sp>3.5?1.32:.68)){step=p.gait;play('thump',.02*big*(p.sp>3.5?1.5:1),1.7,1500,n+.075+.05*big);if(big>.6)play('thump',.009*big,1.6,900,n+.21)}}if(p.gait<step||!big)step=p.gait});
VX.setnow=(n,w)=>{now=n;w_=w};// for tools
VX.inside=()=>({on,kinds:ON.slice(0,on).map(q=>q.kind+' '+q.v.toFixed(2)),loops:HELD.length,big});VX.KIND=KIND;
};
if(W.VOX)go(W.VOX);else W.VOXQ=go;
})(typeof window!=='undefined'?window:globalThis);
