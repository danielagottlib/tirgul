/* "הבריחה הגדולה": what happens after "השוטר והגנבים" (the vowels A / E). It lives inside the police game: d.pol with mode 'esc', so the
   music, the styles and the cells of police.js are shared. Pictures: scn/pe-* (Gemini; Nimi is drawn after Daniela's own tiger puppet).
   1. esc : night in the jail, the policeman sleeps. 4 turns of A / E: every time two cells open and two thieves run away.
   2. loot: every thief grabs something new. 8 turns, one word with E in each (WORDS).
   3. wood: they hide in the forest, but Nimi the tiger lives there. 8 turns, the same words: Nimi chases and catches.
   After every catch the long police van comes and the thief jumps in.
   drive: all of them in the van; the child says אפ-שר! אפ-שר! (E and A) and every time it drives faster, Nimi runs beside it.
   4. back: 4 turns of A / E: two by two back into the cells, a key locks everything, and a tap on a thief plays the child's recordings. */
(function(){
const WORDS0=[['עֵץ','🌳'],['עֵט','🖊️'],['אֵשׁ','🔥'],['עֵז','🐐'],['אֵד','♨️'],['עֵר','🦉'],['אֵין','📭'],['אֵיךְ?','🔐']];
const WHY0=['העץ בעציץ','העט הענק','הלפיד עם האש','העז הלבנה','הקומקום – יוצא ממנו אד','הינשוף – הוא ער כל הלילה!','הקופסה – אין בה כלום!','הכספת – איך פותחים אותה?'];
/* the same story with words and sentences instead of A / E (d.pol.pk = the name of the pack). rk: ר only at the BEGINNING of a word, ק / ג only at the END
   (no ר at the end or in the middle, no other ק ג כּ). Pictures of a pack: pe-y0..7 = the thieves with these things, pe-z0..7 = the things. */
const PACK={rk:{snd:'r',tts:'tts-rk.js?v=1',
 words:[['רוֹבּוֹט','🤖'],['רִמּוֹן','🍎'],['רַדְיוֹ','📻'],['רִבָּה','🍓'],['תִּיק','🎒'],['דֶּבֶק','🧴'],['דָּג','🐟'],['מַזְלֵג','🍴']],
 why:['הרובוט המצחיק','הרימון האדום','הרדיו הישן','ריבה טעימה','התיק היפה','הדבק – הוא דביק!','הדג באקווריום','המזלג הענק'],
 wood:['רוֹבּוֹט חָזָק','רִמּוֹן מָתוֹק','רַדְיוֹ יָשָׁן','רִבָּה טְעִימָה','הַתִּיק שֶׁל אִמָּא','הַדֶּבֶק נוֹזֵל','הַדָּג בַּמַּיִם','הַמַּזְלֵג שֶׁל אַבָּא'],
 esc:['רַק הוּא יָשֵׁן','אֶחָד שׁוֹתֵק','הוּא רוֹאֶה חֲלוֹם','אֶחָד מִתְחַמֵּק'],
 drive:['עוֹד רָחוֹק!','נָמִי חָזָק!','לִלְחֹץ חָזָק!','נָמִי רָץ!','רוֹאִים אוֹתָם!'],
 back:['נָמִי רוֹאֶה אוֹתָם','אֶחָד דּוֹאֵג','אֶחָד רָעֵב','נוֹעֲלִים חָזָק'],
 ask:['רַק בַּחֲלוֹם!','מַסְפִּיק!','רַעְיוֹן לֹא טוֹב!','אֲנִי לֹא צוֹחֵק!','רוֹצֶה? לֹא!','אַתָּה לֹא מִתְחַמֵּק!','רָחוֹק מֵהַדֶּלֶת!','הַמַּנְעוּל חָזָק!']}};window.ESC_PACK=PACK;
const hlEnd=t=>t.replace(/(^|[^\u0590-\u05EA])(ר[\u05B0-\u05BC]*)/g,'$1<span class="polsh">$2</span>').replace(/[קג][\u05B0-\u05BC]*(?=$|[^\u0590-\u05EA])/g,'<span class="polsh">$&</span>');
const N=8,CELLS=[0,1,2,3,4,5,6,7].map(i=>({x:[15.9,38.7,61.1,83.9][i%4],y:i<4?46:89.5}));
/* a picture that the internet filter turned into a white dot is replaced: a thief by his older picture, Nimi by another pose, a thing by its emoji */
/* a new picture can be held for a moment by an internet filter: it is asked for again before giving up (URLS = the address that worked) */
const URLS={},U=n=>URLS[n]||'scn/pe-'+n;
const grab=(n,tries,gap)=>new Promise(r=>{let k=0;const go=()=>{const i=new Image(),u='scn/pe-'+n+(k?'?r='+Date.now():'');const no=()=>{if(++k>=tries)r(false);else setTimeout(go,gap*k)};i.onload=()=>{if(i.naturalWidth<20)return no();KEEP.push(i);URLS[n]=u;r(true)};i.onerror=no;i.src=u};go()});
const BAD={},KEEP=[],ALL=[...[0,1,2,3,4,5,6,7].flatMap(i=>['t'+i+'.png','w'+i+'.png']),...[0,1,2,3,4,5].map(i=>'n'+i+'.png'),'forest.jpg','cs.png','ds.png'];let READY=false,got=0;
const ready=Promise.race([Promise.all(ALL.map(n=>grab(n,4,1200).then(ok=>{if(!ok)BAD[n]=1;got++;const b=document.getElementById('escload');if(b)b.style.width=got/ALL.length*100+'%'}))),new Promise(r=>setTimeout(r,30000))]).then(()=>{READY=true});
/* the pictures of a pack are asked for only when its game opens */
const PRE={},packUp=k=>PRE[k]||(PRE[k]=Promise.race([Promise.all([0,1,2,3,4,5,6,7].flatMap(i=>['y'+i+'.png','z'+i+'.png']).map(n=>grab(n,4,1200).then(ok=>{if(!ok)BAD[n]=1}))),new Promise(r=>setTimeout(r,30000))]).then(()=>{PRE[k].ok=true}));
const TH0=i=>BAD['t'+i+'.png']?polPic('t'+i+'.png'):U('t'+i+'.png');
const NI=k=>{let n='n'+k+'.png';if(BAD[n])n=[5,4,0,1,2,3].map(x=>'n'+x+'.png').find(x=>!BAD[x])||n;return U(n)};
const OBJ0=(i,c)=>BAD['w'+i+'.png']?`<span class="${c||''} escemo">${WORDS0[i][1]}</span>`:`<img class="${c||''}" src="${U('w'+i+'.png')}" alt="">`;
/* where the things stand in the street and in the park (x = middle, y = feet, h = height, in % of the picture) */
const STREET=[{bg:'night',at:[[13,95,27],[36,97,29],[61,97,28],[86,96,25]]},{bg:'park',at:[[14,96,27],[38,97,27],[62,97,22],[86,97,24]]}];
/* the hiding places of the forest, two rounds of four */
const WOOD=[[{x:9.500,y:50,h:18},{x:38.3,y:58,h:18},{x:61.3,y:50,h:18},{x:90,y:61,h:17}],[{x:20.200,y:50,h:34,side:1},{x:38.3,y:58,h:18},{x:73,y:49,h:34,side:1},{x:90,y:61,h:17}]];
/* every thief has his own funny voice for the question (scn/pe-q0..7.mp3): played through the page's sound engine, so it also works on phones */
const VO={};let voOff=null;
const voice=async i=>{if(voOff)voOff();if(SFX.muted)return;let stop=false,src=null;const off=voOff=()=>{stop=true;try{src&&(src.stop?src.stop():src.pause())}catch(e){}};
  try{const a=SFX.engine&&SFX.engine();if(!a)throw 0;const b=VO[i]||(VO[i]=await a.decodeAudioData(await (await fetch('scn/pe-q'+i+'.mp3')).arrayBuffer()));if(stop)return;const g=a.createGain();g.gain.value=1.5;src=a.createBufferSource();src.buffer=b;src.connect(g).connect(a.destination);src.start()}
  catch(e){if(stop)return;try{src=new Audio('scn/pe-q'+i+'.mp3');src.play().catch(()=>{})}catch(x){}}};
const vow=()=>shuffle(['a','a','e','e']);
{const s=document.createElement('style');s.textContent=`
.escnight{position:absolute;inset:0;background:linear-gradient(rgba(8,16,70,.62),rgba(8,16,70,.3));z-index:1;pointer-events:none;transition:opacity 1.2s}
.escthing{position:absolute;transform:translate(-50%,-100%);border:0;background:none;padding:0;cursor:pointer;z-index:4;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.escthing img{height:100%;display:block;max-width:none;filter:drop-shadow(0 0 1.2cqh rgba(255,235,130,.95)) drop-shadow(0 .8cqh .6cqh rgba(0,0,0,.4));animation:eschop 1.7s ease-in-out infinite}
@keyframes eschop{0%,60%,100%{transform:none}70%{transform:translateY(-7%) rotate(-4deg)}82%{transform:translateY(-3%) rotate(4deg)}}
.pols.escslp img{animation:escslp 2.8s ease-in-out infinite;transform-origin:50% 100%}@keyframes escslp{0%,100%{transform:scale(1,1)}50%{transform:scale(1.012,1.03)}}
.escemo{font-size:20cqh;line-height:1}.escz{position:absolute;font-size:8cqh;z-index:9;animation:escz 2.4s ease-in-out infinite;pointer-events:none}@keyframes escz{0%{transform:translate(0,0) scale(.6);opacity:0}40%{opacity:1}100%{transform:translate(3cqh,-14cqh) scale(1.2);opacity:0}}
.escdoor{position:absolute;transform:translateX(-50%);width:16%;top:6%;height:86%;border:0;background:none;z-index:8;cursor:pointer;border-radius:4cqh;animation:escglow 1.1s ease-in-out infinite alternate;-webkit-tap-highlight-color:transparent}@keyframes escglow{from{box-shadow:0 0 0 .6cqh rgba(255,214,70,.25)}to{box-shadow:0 0 3cqh 1cqh rgba(255,214,70,.95)}}
.escword{display:flex;align-items:center;justify-content:center;gap:clamp(12px,4vw,38px);margin:4px 0 12px;flex-wrap:wrap}.escword .who{height:min(32vh,250px);max-width:34vw;object-fit:contain}.escword .thing{height:min(20vh,150px);max-width:28vw;object-fit:contain;display:block;margin:0 auto}.escword b{display:block;font-size:clamp(52px,12vh,96px);line-height:1.25;color:#22305c;text-align:center}.escword .hand{display:flex;flex-direction:column;align-items:center}.escword .hand img{height:min(17vh,130px)}.escword .hand span{font-size:34px;font-weight:800;color:#22305c}
.escgo{text-align:center;margin:2px 0 12px}.escgo .van{width:min(300px,62vw);display:block;margin:0 auto 6px}.escgo .syls{display:flex;justify-content:center;align-items:flex-end;gap:clamp(6px,2vw,16px)}.escgo .syls img{height:min(15vh,115px);max-width:32vw;object-fit:contain;display:block;margin:0 auto}.escgo b{font-size:clamp(50px,11vh,88px);line-height:1.2;color:#22305c}.escgo i{font-style:normal;color:#e0312b}.escgo p{font-size:clamp(24px,5vw,38px);font-weight:800;color:#22305c;margin:4px 0 0}
.escq{display:flex;align-items:center;justify-content:center;gap:14px;margin:0 0 6px}.escq img{height:min(24vh,180px);object-fit:contain}.escq span{background:#fff;border:3px solid #ffc933;border-radius:20px;padding:8px 16px;font-size:clamp(22px,4.6vw,34px);font-weight:800;color:#22305c}.escq+.syls b{font-size:clamp(34px,min(11vh,10.5vw),88px)}.escask{font-size:6.5cqh!important;white-space:nowrap;direction:rtl;padding:1cqh 1.6cqh!important}
.escbig{font-size:clamp(20px,3.6vw,28px);font-weight:800;color:#22305c;text-align:center;margin:0}
.esctile2{background-color:#1d4a2c!important}.esctile2::before{background:linear-gradient(270deg,rgba(14,52,26,.92) 35%,transparent)!important}`;document.head.appendChild(s)}

window.escTile=()=>`<button class="poltile esctile2" id="esctile" type="button" style="background-image:url(scn/pe-forest.jpg)"><span>🐯 הבריחה הגדולה<small>ההמשך: הגנבים בורחים ליער, ונמי הנמר תופס אותם! עם E ו־A ומילים עם E</small></span><img src="${NI(5)}" alt=""><img src="${TH0(3)}" alt=""></button>`;
window.escStart=(d,pk)=>{if(pk){S.sound=SOUNDS.findIndex(s=>s.id===PACK[pk].snd);loadScriptOnce(PACK[pk].tts,()=>{})}else S.stage='vowel';S.recDl=false;d.pol={mode:'esc',pk:pk||'',ph:'esc',k:0,cols:shuffle([0,1,2,3]),sg:vow(),bs:vow(),words:shuffle([0,1,2,3,4,5,6,7]),hide:shuffle([0,1,2,3,4,5,6,7]),got:[],van:[],vo:[],busy:false}};

window.renderEscape=function(d,shell){
  const K=PACK[d.pol.pk];if(K)packUp(d.pol.pk);
  const WORDS=K?K.words:WORDS0,WHY=K?K.why:WHY0,TH=!K?TH0:i=>BAD['y'+i+'.png']?polPic('t'+i+'.png'):U('y'+i+'.png'),
    OBJ=!K?OBJ0:(i,c)=>BAD['z'+i+'.png']?`<span class="${c||''} escemo">${WORDS[i][1]}</span>`:`<img class="${c||''}" src="${U('z'+i+'.png')}" alt="">`;
  const leave=()=>{d.pol=null;if(K)go(d.from||'mine');else render()};
  if(!READY||K&&!PRE[d.pol.pk].ok){shell(`<div class="card stage" style="text-align:center"><p style="font-size:54px;margin:20px 0 6px">🐯</p><p style="font-size:22px;margin:0 0 14px">נמי הנמר מתעורר… עוד רגע מתחילים!</p><div style="width:min(320px,80%);height:16px;margin:0 auto 24px;border-radius:9px;background:rgba(0,0,0,.12);overflow:hidden"><div id="escload" style="height:100%;width:${got/ALL.length*100}%;background:#2fa75a;transition:width .3s"></div></div></div>`);Promise.all([ready,K&&PRE[d.pol.pk]]).then(()=>{if(S.data===d&&d.pol&&d.pol.mode==='esc')render()});return}
  const p=d.pol,H=window.VOWEL_IMG||{},MUS=window.polMusic;p.quiet=p.sing=false;p.busy=false;
  const hand=v=>H[v]?`<img src="${H[v]}" alt="">`:(v==='a'?'✋':'🫳'),isV=v=>v==='a'||v==='e';
  const mark=v=>K?hlEnd(v):isV(v)?hand(v)+`<span>${v.toUpperCase()}</span>`:`${hand('e')}<span>${v}</span>`;
  const PH={esc:[4,'🗝️'],loot:[N,'💰'],wood:[N,'🚨'],drive:[5,'💨'],back:[4,'🔒'],ask:[N,'🙅']}[p.ph],TOT=PH[0];
  shell(`<div class="card stage"><div class="row" style="justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px"><button class="btn ghost" id="polback" type="button">→ לכל המשחקים</button><h2 style="margin:0">🐯 הבריחה הגדולה</h2><button class="btn ghost polmus" id="polmus" type="button">${MUS.label()}</button><span class="pzprog" id="polnum">${p.k} / ${TOT}</span></div>
    <p class="muted" id="polhelp" style="text-align:center;margin:8px 0 2px;font-size:clamp(16px,2.6vw,21px)"></p>
    <div class="polcount" id="polcount">${Array.from({length:TOT},(x,i)=>`<i class="${i<p.k?'on':''}">${PH[1]}</i>`).join('')}</div>
    <div class="polwrap" id="polwrap"><div class="polw" id="polw"></div></div><div class="polfoot" id="polfoot"></div></div>`);
  const $=id=>document.getElementById(id),W=$('polw'),wrap=$('polwrap');
  const live=()=>S.data===d&&d.pol===p&&W.isConnected;
  const later=(f,ms)=>{TIMERS.push(setTimeout(()=>{if(live())f()},ms))},wait=ms=>new Promise(r=>later(r,ms));
  const help=t=>{$('polhelp').textContent=t};
  const size=()=>{if(!W.isConnected)return;const w=wrap.parentElement.clientWidth-parseFloat(getComputedStyle(wrap.parentElement).paddingLeft)*2,h=Math.round(Math.max(Math.min(w*9/16,innerHeight*.68),Math.min(330,innerHeight*.5)));if(W._h===h)return;W._h=h;W.style.height=h+'px';W.style.width=Math.round(h*16/9)+'px'};
  size();if(window.ResizeObserver)new ResizeObserver(()=>requestAnimationFrame(size)).observe(wrap.parentElement);
  const wide=()=>W.offsetWidth>wrap.clientWidth+4,slide=()=>wide()?' (מחליקים עם האצבע ימינה ושמאלה)':'';
  const look=(x,smooth)=>{if(wide())wrap.scrollTo({left:W.offsetWidth*x/100-wrap.clientWidth/2,behavior:smooth===false?'auto':'smooth'})};
  $('polback').onclick=()=>{if(S.overlay)return;leave()};
  $('polmus').onclick=e=>{MUS.flip();e.currentTarget.textContent=MUS.label()};MUS.start();
  const bg=u=>{W.style.backgroundImage=`url(${u})`};
  const fig=(src,x,y,h,cls)=>{const e=document.createElement('div');e.className='pols '+(cls||'');e.style.cssText=`left:${x}%;top:${y}%;height:${h}%`;e.innerHTML=`<img src="${src}" alt="">`;W.appendChild(e);return e};
  const pic=(e,src)=>{e.firstChild.src=src};
  const mv=(e,o,ms,ease)=>{void e.offsetWidth;e.style.transition=['left','top','height'].map(k=>`${k} ${ms}ms ${ease||'linear'}`).join(',');for(const k in o)e.style[k]=o[k]+'%';return wait(ms+30)};
  const bits=(x,y,list,n)=>{for(let i=0;i<n;i++){const s=document.createElement('span'),a=Math.random()*6.283,r=60+Math.random()*150;s.className='polbit';s.textContent=list[i%list.length];s.style.left=x+'%';s.style.top=y+'%';s.style.setProperty('--x',Math.cos(a)*r+'px');s.style.setProperty('--y',Math.sin(a)*r+'px');W.appendChild(s);setTimeout(()=>s.remove(),1250)}};
  const dust=(x,y)=>{const u=document.createElement('div');u.className='poldust';u.textContent='💨';u.style.cssText=`left:${x}%;top:${y}%`;W.appendChild(u);setTimeout(()=>u.remove(),1350)};
  const tick=k=>{$('polnum').textContent=k+' / '+TOT;const c=$('polcount').children[k-1];if(c)c.className='on'};
  const next=ph=>{p.ph=ph;p.k=0;p.got=[];render()};
  /* the long police van, as in police.js: the windows hold 3 + 3 + 2 heads, the policeman drives */
  const headPos=i=>{const g=Math.floor(i/3),n=g===2?2:3,a=[7.2,29.4,50.6][g],w=[19.6,18.4,18.2][g]/n;return `left:${a+(i%3)*w}%;width:${w}%`},head=(i,q,c)=>`<div class="polhead ${c||''}" style="${headPos(q)}"><img src="${polPic('t'+i+'.png')}" alt=""></div>`;
  const van=(x,y,w,list)=>{const e=document.createElement('div');e.className='polvan';e.style.cssText=`left:${x}%;top:${y}%;width:${w}%`;e.innerHTML=`<img src="${polPic('van.png')}" alt=""><div class="lamp"></div><div class="polhead drv"><img src="${polPic('c0.png')}" alt=""></div>`+list.map((i,q)=>head(i,q)).join('');W.appendChild(e);return e};
  /* v = 'a' / 'e' or the number of a word. The recording stays only in this page */
  const speak=(v,i,title,cb)=>{if(K)return speakS(v,i,title,cb);const w=typeof v==='number'?WORDS[v][0]:null,ov=document.createElement('div');ov.className='overlay';
    ov.innerHTML=`<div class="card stage pop-in pzsay polsay"><p class="muted" style="margin:0 0 4px;font-size:20px">${title}</p>${v==='no'?`<div class="escgo"><div class="escq"><img src="${TH(i)}" alt=""><span class="escsay" role="button">🔊 אֶפְשָׁר לָצֵאת?</span></div><div class="syls" dir="rtl"><b>אִי</b><div>${hand('e')}<b>אֶ<i>פְ</i></b></div><b>-</b><div>${hand('a')}<b>שָׁ<i>ר</i>!</b></div></div></div>`:v==='go'?`<div class="escgo"><img class="van" src="${polPic('van.png')}" alt=""><div class="syls" dir="rtl"><div>${hand('e')}<b>אֶ<i>פְ</i></b></div><b>-</b><div>${hand('a')}<b>שָׁ<i>ר</i>!</b></div></div><p>אֶ<i>פְ</i>-שָׁ<i>ר</i>! אֶ<i>פְ</i>-שָׁ<i>ר</i>!</p></div>`:w?`<div class="escword"><div class="hand">${hand('e')}<span>E</span></div><div>${OBJ(v,'thing')}<b>${w}</b></div>${i==null?'':`<img class="who" src="${TH(i)}" alt="">`}</div>`:`<div class="polrow"><img class="who" src="${p.ph==='esc'?polPic('t'+i+'.png'):TH(i)}" alt=""><div class="hand">${hand(v)}<b>${v.toUpperCase()}</b></div></div>`}<div id="polrec"></div></div>`;
    document.body.appendChild(ov);S.overlay=true;MUS.tick();const host=ov.querySelector('#polrec');if(v==='no'){voice(i);ov.querySelector('.escq').onclick=()=>{if(!ov.querySelector('.meter,.recafter'))voice(i)};host.addEventListener('click',()=>voOff&&voOff(),true)}
    const fin=()=>{ov.remove();S.overlay=false;if(!live())return;addStar();cb()};
    if(REC.state==='no'){host.innerHTML='<button class="btn leaf" type="button">⭐ אמרתי!</button>';host.firstChild.onclick=fin}
    else recStep(host,fin,{onBlob:b=>{if(b&&b.size&&v!=='go')p.vo.push({i:i==null?v:i,v:v==='no'?'אִי אֶפְשָׁר!':w||v,b})}})};
  /* a pack: a picture, the word or the sentence, "שומעים" when wanted, and the recording */
  const speakS=(v,i,title,cb)=>{const k=p.k,word=p.ph==='loot',t=word?WORDS[v][0]:p.ph==='wood'?K.wood[i]:v==='go'?K.drive[k]:v==='no'?K.ask[k]:K[p.ph][k],ov=document.createElement('div');ov.className='overlay';
    const cop=/^(רַק )?הוּא/.test(t),nim=/^נָמִי/.test(t),src=v==='go'&&!nim?polPic('van.png'):nim?NI(v==='go'?1:5):cop?(p.ph==='esc'&&!BAD['cs.png']?U('cs.png'):polPic('c1.png')):p.ph==='esc'?polPic('t'+i+'.png'):TH(i);
    ov.innerHTML=`<div class="card stage pop-in pzsay polsay"><p class="muted" style="margin:0 0 4px;font-size:20px">${title}</p>${v==='no'?`<div class="escq"><img src="${TH(i)}" alt=""><span class="escsay" role="button">🔊 אֶפְשָׁר לָצֵאת?</span></div>`:`<div class="escword">${word?OBJ(v,'who'):`<img class="who" src="${src}" alt="">${p.ph==='wood'?`<div>${OBJ(i,'thing')}</div>`:''}`}</div>`}<div class="polsent" dir="rtl"${word?' style="font-size:clamp(52px,12vh,96px);line-height:1.2"':''}>${hlEnd(t)}</div><button class="btn polhear" type="button">🔊 שומעים</button><div id="polrec"></div></div>`;
    document.body.appendChild(ov);S.overlay=true;MUS.tick();const host=ov.querySelector('#polrec'),hb=ov.querySelector('.polhear');if(v==='no'){voice(i);ov.querySelector('.escq').onclick=()=>{if(!ov.querySelector('.meter,.recafter'))voice(i)};host.addEventListener('click',()=>voOff&&voOff(),true)}
    hb.onclick=()=>{if(voOff)voOff();saySyl(t)};
    /* the site's voice is cut when the recording starts, so it never gets into the child's recording */
    new MutationObserver(()=>{if(host.querySelector('#recMsg,.ears')){hb.style.visibility='hidden';try{if(window._sylA)window._sylA.pause()}catch(e){}}}).observe(host,{childList:true});
    const fin=()=>{ov.remove();S.overlay=false;if(!live())return;addStar();cb()};
    if(REC.state==='no'){host.innerHTML='<button class="btn leaf" type="button">⭐ אמרתי!</button>';host.firstChild.onclick=fin}
    else recStep(host,fin,{onBlob:b=>{if(b&&b.size&&v!=='go')p.vo.push({i:i==null?v:i,v:t,b})}})};
  const cells=shut=>CELLS.map((c,i)=>{const e=document.createElement('div');e.className='polcell'+(shut(i)?' shut':'');e.style.cssText=`left:${c.x}%;top:${c.y}%`;W.appendChild(e);return e});

  /* ---------- 1. the escape ---------- */
  if(p.ph==='esc'){
    bg(polPic('jail.jpg'));W.insertAdjacentHTML('beforeend','<div class="escnight"></div>');
    const out=i=>p.cols.indexOf(i%4)<p.k,bars=cells(i=>!out(i)),men=CELLS.map((c,i)=>{if(out(i))return null;const t=fig(polPic('t'+i+'.png'),c.x,c.y-1.5,27);t.style.zIndex=3;return t});
    const cop=fig(BAD['cs.png']?polPic('c0.png'):U('cs.png'),7,100,36,'escslp'),dog=fig(BAD['ds.png']?polPic('d0.png'):U('ds.png'),92,100,15,'escslp');cop.style.zIndex=dog.style.zIndex=7;
    [['cs.png',cop],['ds.png',dog]].forEach(([n,el])=>{if(BAD[n])grab(n,8,2000).then(ok=>{if(!ok)return;delete BAD[n];if(el.isConnected&&el.classList.contains('escslp'))pic(el,U(n))})});
    [[9,62],[90,82]].forEach(a=>{const z=document.createElement('span');z.className='escz';z.textContent='💤';z.style.left=a[0]+'%';z.style.top=a[1]+'%';W.appendChild(z)});
    look(50,false);
    const step=()=>{if(p.k>=4){later(async()=>{help('אוי לא! כולם ברחו!!! 😱');SFX.siren();pic(cop,polPic('c1.png'));cop.style.height='40%';cop.className='pols scare';pic(dog,polPic('d1.png'));dog.style.height='24%';dog.className='pols jump';all('.escz').forEach(z=>z.remove());await wait(2000);next('loot')},300);return}
      const c=p.cols[p.k],v=p.sg[p.k];p.busy=false;help((p.k?'ששש… מי בורח עכשיו? לוחצים על הדלתות המהבהבות!':'לילה בכלא. השוטר נרדם… ששש… לוחצים על הדלתות המהבהבות!')+slide());look(CELLS[c].x);
      const b=document.createElement('button');b.type='button';b.className='escdoor';b.setAttribute('aria-label','שתי דלתות');b.style.left=CELLS[c].x+'%';W.appendChild(b);[c,c+4].forEach(i=>men[i].classList.add('jump'));
      b.onclick=()=>{if(p.busy||S.overlay)return;p.busy=true;SFX.pop();speak(v,p.k%2?c+4:c,'אומרים – והדלתות נפתחות!',async()=>{b.remove();
        [c,c+4].forEach(i=>bars[i].classList.remove('shut'));SFX.crack();help('הדלתות נפתחו! הגנבים יוצאים על קצות האצבעות…');await wait(500);
        [c,c+4].forEach((i,q)=>{const t=men[i];t.className='pols run';t.style.zIndex=9;men[i]=null;mv(t,{top:99,left:Math.min(80,CELLS[c].x+q*9),height:42},600,'ease-in').then(()=>{SFX.whoosh();look(85);return mv(t,{left:118+q*8},1100-q*150,'ease-in')}).then(()=>t.remove())});
        await wait(1900);bits(90,80,['💨'],5);p.k++;tick(p.k);step()})}};
    const all=q=>[...W.querySelectorAll(q)];step();return}

  /* ---------- 2. something new for every thief ---------- */
  if(p.ph==='loot'){
    const si=p.k<4?0:1,sc=STREET[si],set=p.words.slice(si*4,si*4+4);bg(polPic(sc.bg+'.jpg'));
    const ask=()=>help((p.k===0?'הגנבים בחוץ! כל גנב רוצה לקחת משהו חדש. לוחצים על אחד הדברים!':p.k===4?'עכשיו הם בפארק! מה הם ייקחו שם?':'מה הם ייקחו עכשיו?')+slide());ask();look(si?40:14,false);
    set.forEach((w,q)=>{if(p.got.includes(w))return;const a=sc.at[q],b=document.createElement('button');b.type='button';b.className='escthing';b.setAttribute('aria-label',WORDS[w][0]);b.style.cssText=`left:${a[0]}%;top:${a[1]}%;height:${a[2]}%`;b.innerHTML=OBJ(w);b.firstChild.style.animationDelay=-q*.45+'s';W.appendChild(b);
      b.onclick=()=>{if(p.busy||S.overlay)return;p.busy=true;SFX.boing();look(a[0]);help(WHY[w]+'…');speak(w,null,'אומרים – והגנב בא לקחת!',async()=>{
        /* a cloud of dust, and there he stands with it in his hands */
        dust(a[0],a[1]-12);SFX.whoosh();await wait(330);b.remove();const t=fig(TH(w),a[0],98,48,'scare');t.style.zIndex=8;bits(a[0],a[1]-15,['💨','⭐'],8);SFX.crack();
        t.insertAdjacentHTML('beforeend',`<div class="polbub">${mark(WORDS[w][0])}</div>`);help('הופ! הגנב לקח – ובורח!');await wait(1500);const u=t.querySelector('.polbub');if(u)u.remove();
        t.className='pols run';SFX.whoosh();look(85);await mv(t,{left:120},1300,'ease-in');t.remove();p.got.push(w);p.k++;tick(p.k);
        if(p.k===4){SFX.good();await wait(500);render();return}
        if(p.k===N){help('לאן הם בורחים? ליער! 🌲🌲🌲');SFX.siren();const c=fig(polPic('c1.png'),-12,99,46,'run'),g=fig(polPic('d1.png'),-34,99,25,'dogrun');look(50);mv(g,{left:48},1500);await mv(c,{left:62},1500);c.className=g.className='pols idle';help('השוטר והכלב לא מוצאים אותם… מי יעזור? 🤔');await wait(2300);next('wood');return}
        p.busy=false;ask()})}});
    return}

  /* ---------- 3. the forest ---------- */
  if(p.ph==='wood'){
    bg('scn/pe-forest.jpg');const ri=p.k<4?0:1,sp=WOOD[ri],set=p.hide.slice(ri*4,ri*4+4),nimi=fig(NI(0),8,99,38,'idle');nimi.style.zIndex=9;
    const ask=()=>help((p.k===4?'הם מצאו מחבואים חדשים! נמי מחפש… מי מציץ?':'מי מציץ? לוחצים עליו!')+slide());look(si0(),false);function si0(){return 14}
    const put=()=>sp.forEach((s,q)=>{const i=set[q];if(p.got.includes(i))return;const b=document.createElement('button');b.type='button';b.className='polbtn polhide'+(s.side?' side':'');b.setAttribute('aria-label','גנב מתחבא');b.style.cssText=`left:${s.x}%;top:${s.y}%;width:${s.side?13:14}%;height:${s.h}%`;b.innerHTML=`<img src="${TH(i)}" alt="" style="height:${s.side?100:42/s.h*100}%;animation-delay:-${(((q*2.7+ri)%4)*1.05+.4).toFixed(2)}s">`;W.appendChild(b);b.onclick=()=>{if(!p.busy&&!S.overlay)found(i,s,b)}});
    const found=async(i,s,b)=>{p.busy=true;SFX.boing();b.remove();look(s.x);
      const x=Math.max(30,Math.min(88,s.x)),t=fig(TH(i),s.x,s.y+12,34,'scare');t.style.zIndex=8;await mv(t,{left:x,top:97,height:48},450,'cubic-bezier(.3,-.4,.5,1)');
      help('מצאנו! מה הוא לקח?');t.insertAdjacentHTML('beforeend',`<div class="polbub">${mark(WORDS[i][0])}</div>`);SFX.star();await wait(1300);
      speak(i,i,'אומרים – ונמי הנמר יוצא לתפוס אותו!',async()=>{const u=t.querySelector('.polbub');if(u)u.remove();
        look(20);pic(nimi,NI(3));nimi.className='pols';nimi.style.height='27%';help('נמי מתגנב… ששש…');SFX.tick();await mv(nimi,{left:Math.max(16,x-34)},900,'ease-in-out');
        help('קדימה, נמי! 🐯');pic(nimi,NI(1));nimi.className='pols dogrun';nimi.style.height='32%';t.className='pols run';SFX.whoosh();look(75);
        const far=x>70?94:90;mv(t,{left:far},x>70?450:850);await mv(nimi,{left:far-28},950,'ease-in');
        t.classList.add('flip');nimi.classList.add('flip');SFX.whoosh();look(50);mv(t,{left:42},900);await mv(nimi,{left:60},900);
        /* the big leap */
        pic(nimi,NI(2));nimi.className='pols flip';SFX.launch();mv(nimi,{left:52,top:74},300,'ease-out');await wait(310);await mv(nimi,{left:46,top:98},240,'ease-in');
        dust(44,82);bits(44,76,['⭐','💥','🐾'],14);SFX.crack();t.className='pols scare';await wait(500);
        pic(nimi,NI(4));nimi.className='pols jump';nimi.style.height='42%';mv(nimi,{left:60,top:99},260);SFX.good();p.got.push(i);p.k++;tick(p.k);help(p.k===N?'נמי תפס את כולם!!! 🎉':['נתפס! כל הכבוד, נמי! 🐯','איזו קפיצה! נמי תפס אותו!','יופי! עוד גנב נתפס!'][p.k%3]);await wait(1200);
        /* the police van comes and the thief jumps in through the window */
        help('הניידת מגיעה! 🚓');pic(nimi,NI(5));nimi.className='pols idle flip';nimi.style.height='40%';mv(nimi,{left:86},450);look(50);
        const vn=van(-34,101,54,p.van);vn.classList.add('on','go');SFX.siren();await mv(vn,{left:44},1200,'ease-out');vn.classList.remove('go');SFX.boing();look(30);
        t.style.zIndex=13;t.className='pols flip';await mv(t,{left:40,top:60,height:34},260,'ease-out');await mv(t,{left:30+p.van.length*2,top:86,height:12},260,'ease-in');t.remove();
        vn.insertAdjacentHTML('beforeend',head(i,p.van.length,'new'));p.van.push(i);SFX.pop();help('הופ! הגנב בתוך הניידת! 🚓');pic(nimi,NI(4));nimi.className='pols jump';await wait(900);
        vn.classList.add('go');SFX.siren();look(80);await mv(vn,{left:140},1100,'ease-in');vn.remove();
        if(p.k===4){SFX.fanfare();bits(50,45,['⭐','🎉','🐾'],20);await wait(700);render();return}
        if(p.k===N){SFX.fanfare();pzRain(['🐾','⭐','🎉','🐯']);pic(nimi,NI(4));nimi.className='pols jump';nimi.style.height='60%';look(50);await mv(nimi,{left:50},700);await wait(2200);next('drive');return}
        pic(nimi,NI(1));nimi.className='pols dogrun flip';nimi.style.height='32%';look(20);await mv(nimi,{left:8},800);pic(nimi,NI(0));nimi.className='pols idle';nimi.style.height='38%';p.busy=false;ask()})};
    if(p.k===0&&!p.met){p.met=true;p.busy=true;nimi.style.left='-20%';help('הגנבים התחבאו ביער. אבל רגע… מי גר ביער?');look(50,false);(async()=>{await wait(1700);SFX.launch();pic(nimi,NI(2));nimi.className='pols';nimi.style.height='44%';nimi.style.top='70%';await mv(nimi,{left:50,top:97},700,'ease-in');pic(nimi,NI(5));nimi.className='pols jump';nimi.style.height='66%';bits(50,45,['⭐','🐾','✨'],18);SFX.fanfare();help('נָמִי הַנָּמֵר! הוא יעזור לנו לתפוס אותם! 🐯');await wait(2600);nimi.className='pols idle';await mv(nimi,{left:8,top:99,height:38},700);pic(nimi,NI(0));put();p.busy=false;ask();look(14)})()}
    else{put();ask()}
    return}

  /* ---------- the drive: faster and faster ---------- */
  if(p.ph==='drive'){
    const GAS=5,list=p.van.length===N?p.van:[0,1,2,3,4,5,6,7],SAY=['','ניי־נו־ניי־נו! יצאנו לדרך! אפשר יותר מהר? 🚓','יותר מהר! נמי רץ איתנו! 🐯','עוד יותר מהר! 💨','וואו, איזו מהירות! עוד פעם אחת! ⚡','הכי מהר בעולם!!! 🔥'];
    help('כל הגנבים בניידת! אפשר יותר מהר? לוחצים, אומרים – והניידת מגבירה מהירות!');
    W.innerHTML=`<div class="polstrip" id="polstrip">${'x'.repeat(4).split('').map(()=>`<i style="background-image:url(${polPic('day.jpg')})"></i>`).join('')}</div>`;
    const vn=van(50,101,72,list),nimi=fig(NI(1),-24,100,27,'dogrun');nimi.style.zIndex=13;look(50,false);p.k=0;
    $('polfoot').innerHTML='<div class="polgas"><div class="polspeed"><i id="polbar"></i><b id="polkm">0 קמ״ש</b></div><button class="btn coral polbig" id="polsir" type="button">'+(K?'🚨 '+hlEnd(K.drive[0]):'🚨 אפ-שר! אפ-שר!')+'</button></div>';
    $('polsir').onclick=async()=>{if(p.busy||S.overlay)return;p.busy=true;speak('go',null,'רוצים לנסוע יותר מהר? אומרים:',async()=>{const k=++p.k;tick(k);SFX.siren();SFX.whoosh();W.classList.add('siren');vn.classList.add('on','go');const st=$('polstrip');st.classList.add('go');const an=st.getAnimations?st.getAnimations()[0]:null;if(an)an.updatePlaybackRate(k*1.2);
      st.style.filter=k>2?`blur(${(k-2)*1.1}px)`:'';$('polbar').style.width=k*100/GAS+'%';$('polkm').textContent=k*40+' קמ״ש';help(SAY[k]);
      const im=vn.firstChild;im.style.transition='transform .25s';im.style.transform=`skewX(${-k}deg)`;setTimeout(()=>{im.style.transform=''},300);
      for(let q=0;q<k*3;q++){const s=document.createElement('span');s.className='polwind';s.style.cssText=`top:${8+Math.random()*80}%;width:${10+k*6}%;animation-duration:${(.8-k*.09).toFixed(2)}s;animation-delay:${(q*.09).toFixed(2)}s`;W.appendChild(s);setTimeout(()=>s.remove(),2300)}
      bits(16,88,k>=4?['🔥','💨']:['💨'],5+k*2);if(k===1)mv(nimi,{left:12},1200,'ease-out');
      if(k<GAS){await wait(900);if(K)$('polsir').innerHTML='🚨 '+hlEnd(K.drive[k]);p.busy=false;return}
      $('polsir').disabled=true;await wait(1700);help('מגיעים לבית הסוהר… 🏰');SFX.launch();mv(nimi,{left:125},900,'ease-in');await mv(vn,{left:150},900,'ease-in');next('back')})};
    return}

  /* ---------- 4. back to jail ---------- */
  bg(polPic('jail.jpg'));const inside=i=>p.ph==='ask'||p.cols.indexOf(i%4)<p.k,bars=cells(inside),men=[];
  const put=i=>{const t=fig(TH(i),CELLS[i].x,CELLS[i].y-1.5,27);t.style.zIndex=3;men[i]=t;return t};CELLS.forEach((c,i)=>{if(inside(i))put(i)});
  const nimi=fig(NI(5),7,100,38,'idle'),cop=fig(polPic('c0.png'),95,100,38,'idle');nimi.style.zIndex=cop.style.zIndex=7;look(50,false);
  const step=async()=>{if(p.k>=4){lock();return}
    const c=p.cols[p.k],v=p.bs[p.k],two=[c,c+4];p.busy=true;help(p.k?'מי הבאים בתור? לוחצים עליהם!':'נמי מחזיר את הגנבים לכלא! לוחצים על הגנבים, אומרים – והם נכנסים!');look(50);
    const L=two.map((i,q)=>{const b=document.createElement('button');b.type='button';b.className='polbtn pols run';b.setAttribute('aria-label','שני גנבים');b.style.cssText=`left:${-14-q*14}%;top:100%;height:46%;z-index:8`;b.innerHTML=`<img src="${TH(i)}" alt="">`;W.appendChild(b);return b});
    mv(L[0],{left:59},1000,'ease-out');await mv(L[1],{left:40},1000,'ease-out');L.forEach(b=>{b.className='polbtn pols idle'});L[0].insertAdjacentHTML('beforeend',`<div class="polbub${K?' escask':''}">${mark(K?K.back[p.k]:v)}</div>`);p.busy=false;
    const go=()=>{if(p.busy||S.overlay)return;p.busy=true;SFX.pop();speak(v,two[p.k%2],'אומרים – והם נכנסים לתאים!',async()=>{const u=L[0].querySelector('.polbub');if(u)u.remove();SFX.whoosh();look(CELLS[c].x);
      two.forEach((i,q)=>{L[q].className='polbtn pols scare';mv(L[q],{left:CELLS[i].x,top:CELLS[i].y-1.5,height:27},620,'ease-in-out')});await wait(680);L.forEach(b=>b.remove());two.forEach(i=>{put(i).classList.add('scare');bars[i].classList.add('shut');bits(CELLS[i].x,CELLS[i].y-14,['⭐','✨'],8)});SFX.crack();await wait(300);SFX.good();
      p.k++;tick(p.k);help(['הדלתות נסגרו! 🔒','יופי! עוד שניים בפנים!','נכנסו! 😄'][p.k%3]);await wait(850);step()})};L.forEach(b=>b.onclick=go)};
  const lock=()=>{help('כולם בפנים! הפעם נועלים חזק־חזק!');look(50);p.busy=false;$('polfoot').innerHTML='<button class="btn sun polbig" id="polkey" type="button">🔑 נועלים!</button>';
    $('polkey').onclick=async()=>{if(p.busy)return;p.busy=p.quiet=true;MUS.tick();$('polfoot').innerHTML='';
      for(let i=0;i<N;i++){const s=document.createElement('span');s.className='pollock';s.textContent='🔒';s.style.cssText=`left:${CELLS[i].x}%;top:${CELLS[i].y-15}%`;W.appendChild(s);SFX.pop();bits(CELLS[i].x,CELLS[i].y-15,['✨'],5);await wait(210)}
      await wait(700);next('ask')}};
  /* every thief asks "אפשר לצאת?" and the child answers "אי אפ-שר!" */
  const ask=()=>{if(p.k>=N){finish();return}
    const i=p.hide[p.k],c=CELLS[i],t=men[i];p.busy=false;t.className='pols jump';look(c.x);help((p.k?'עוד גנב שואל… לוחצים עליו ועונים!':'הגנבים רוצים לצאת! לוחצים על הגנב – ועונים לו!')+slide());
    const u=document.createElement('div');u.className='polbub escask';u.style.cssText=`left:${Math.max(15,Math.min(85,c.x))}%;bottom:auto;top:${Math.max(1,c.y-45)}%`;u.textContent='אֶפְשָׁר לָצֵאת?';W.appendChild(u);later(()=>{if(!p.busy&&u.isConnected)voice(i)},p.k?350:900);
    const b=document.createElement('button');b.type='button';b.className='escdoor';b.setAttribute('aria-label','הגנב שואל');b.style.cssText=`left:${c.x}%;top:${c.y-34}%;height:35%;width:14.5%`;W.appendChild(b);
    b.onclick=u.onclick=()=>{if(p.busy||S.overlay)return;p.busy=true;SFX.boing();speak('no',i,'הגנב שואל – ואנחנו עונים:',async()=>{b.remove();u.textContent='אוֹי… 😢';t.className='pols scare';SFX.crack();bits(c.x,c.y-14,['🔒','✨'],8);help(['הוא נשאר בפנים! 🔒','לא יוצאים! 🙅','איזו תשובה חזקה! 💪'][p.k%3]);await wait(1150);u.remove();t.className='pols';p.k++;tick(p.k);SFX.good();ask()})}};
  const finish=async()=>{p.busy=p.quiet=true;MUS.tick();look(50);later(()=>{p.quiet=false},9500);
      await wait(300);SFX.fanfare();pic(cop,polPic('c2.png'));cop.className='pols jump';pic(nimi,NI(4));nimi.className='pols jump';mv(nimi,{left:40,height:66},700,'ease-out');mv(cop,{left:64,height:58},700,'ease-out');
      pzRain(['🏅','🐯','⭐','🎉','🐾']);pzCheer();later(pzTune,1800);for(let q=0;q<7;q++)later(()=>bits(12+Math.random()*76,15+Math.random()*50,['🌟','⭐','🎉','🐾'],14),q*450);help('השוטר נותן לנמי מדליה! 🏅 נמי הנמר – גיבור היער!');
      await wait(1200);const m=document.createElement('div');m.className='polbub';m.innerHTML='🏅';nimi.appendChild(m);await wait(2600);m.remove();
      mv(nimi,{left:7,height:38},600);mv(cop,{left:95,height:38},600);W.querySelectorAll('.pollock').forEach(e=>e.remove());
      men.forEach((t,i)=>{const b=document.createElement('button');b.type='button';b.className='polbtn';b.setAttribute('aria-label','שומעים את הקול');b.style.cssText=`left:${CELLS[i].x-6.6}%;top:${CELLS[i].y-33}%;width:13.2%;height:33%;z-index:6`;W.appendChild(b);b.onclick=async()=>{if(p.sing)return;p.sing=true;p.quiet=false;MUS.tick();t.className='pols jump';SFX.boing();const mine=p.vo.filter(o=>o.i===i);for(const o of mine){if(!live())break;const u=document.createElement('div');u.className='polbub'+(K?' escask':'');u.style.cssText=`left:${CELLS[i].x}%;bottom:auto;top:${Math.max(1,CELLS[i].y-44)}%`;u.innerHTML=mark(o.v);W.appendChild(u);await REC.play(o.b);u.remove()}if(!mine.length)await sleep(900);p.sing=false;t.className='pols'}});
      p.busy=false;$('polfoot').innerHTML=`<div class="pzfmsg polwow">תפסתם את כל הגנבים יחד עם נמי הנמר! אלופים! 🐯🏅</div>${p.vo.length?'<p class="muted" style="margin:0">לוחצים על גנב בתא – ושומעים את הקול שלך 🎤</p>':''}<div class="row"><button class="btn sun" id="polagain" type="button">🔄 עוד פעם</button><button class="btn leaf" id="polmenu" type="button">משחק אחר</button></div>`;
      $('polagain').onclick=()=>{escStart(d,p.pk);render()};$('polmenu').onclick=leave;try{logEv('סיום משחק',titleFor()+' – הבריחה הגדולה','')}catch(e){}};
  if(p.ph==='ask'){CELLS.forEach(c=>{const s=document.createElement('span');s.className='pollock';s.textContent='🔒';s.style.cssText=`left:${c.x}%;top:${c.y-15}%`;W.appendChild(s)});ask()}else step()};
})();
