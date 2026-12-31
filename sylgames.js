/* three games for "מילים לפי מורכבות הברה" (kind 'sylg' in mygames.js):
   box  = words of two closed syllables (מח-שב): packing a box, then the thief comes for it
   park = words of three syllables with a closed syllable inside (מק-פ-צה): the bear builds a playground and plays in it
   lamp = words that start with two consonants (כ-רוב): looking with a torch for what the thief took
   In the words: "-" between the parts, [ ] = the letter in colour. Every game has a level of words and a level of sentences.
   No recorded example: the child says the word alone. */
(function(){
const BOX=[['a0','מַ[חְ]-שֵׁ[ב]'],['a1','אַ[רְ]-נָ[ב]'],['a2','מַ[זְ]-לֵ[ג]'],['a3','פַּ[רְ]-פַּ[ר]'],['a4','בַּ[קְ]-בּוּ[ק]'],['a5','תַּ[רְ]-מִי[ל]'],['a6','קוּ[מְ]-קוּ[ם]'],['a7','גַּ[לְ]-גַּ[ל]'],['a8','עַ[כְ]-בָּ[ר]'],['a9','מַ[סְ]-רֵ[ק]'],['a10','מִ[כְ]-תָּ[ב]'],['a11','סַ[נְ]-דָּ[ל]'],['a12','כַּ[פְ]-תּוֹ[ר]'],['a13','קַ[רְ]-נַ[ף]']];
const CLU=[['c0','[כְּ]-רוּב'],['c1','[דְּ]-בַשׁ'],['c2','[קְ]-פִיץ'],['c3','[תְּ]-מוּנָה'],['c4','[גְּ]-לִידָה'],['c5','[דְּ]-לִי'],['c6','[שְׁ]-טִיחַ'],['c7','[גְּ]-בִינָה'],['c8','[כְּ]-לוּב'],['c9','[סְ]-פוֹג'],['c10','[דְּ]-לַעַת'],['c11','[קְ]-לָפִים']];
/* id, word, sentence, where it is built: x, y (of its bottom), width */
const PARK=[['slide','מַ[גְ]-לֵ-שָׁה','הַדֻּבִּי מִ[תְ]-גַּ-לֵּשׁ בַּמַּ[גְ]-לֵ-שָׁה',15,80,25],['swing','נַ[דְ]-נֵ-דָה','הַדֻּבִּי מִ[תְ]-נַ[דְ]-נֵד בַּנַּ[דְ]-נֵ-דָה',43,76,22],['tramp','מַ[קְ]-פֵּ-צָה','הַדֻּבִּי קוֹפֵץ עַל הַמַּ[קְ]-פֵּ-צָה',72,80,24],
 ['sprk','מַ[מְ]-טֵ-רָה','הַדֻּבִּי נִ[רְ]-טָב מֵהַמַּ[מְ]-טֵ-רָה',92,84,8],['umb','מִ[טְ]-רִ-יָּה','הַדֻּבִּי מַ[חְ]-זִיק מִ[טְ]-רִ-יָּה',0,0,0],['garl','שַׁ[רְ]-שֶׁ-רֶת','הַדֻּבִּי תּוֹלֶה שַׁ[רְ]-שֶׁ-רֶת',46,30,46],['cam','מַ[צְ]-לֵ-מָה','הַדֻּבִּי מְחַיֵּךְ לַמַּ[צְ]-לֵ-מָה',50,99,9]];
/* the friends play too, after the picture: id, name, width of the picture on the swing (%), and what each thing in the playground is for them */
const PALS=[['a1','הָאַ[רְ]-נָב','הארנב',34],['dog0','כֶּלֶב הַמִּ[שְׁ]-טָ-רָה','כלב המשטרה',38],['a8','הָעַ[כְ]-בָּר','העכבר',26]],DOES={slide:'מִ[תְ]-גַּ-לֵּשׁ',swing:'מִ[תְ]-נַ[דְ]-נֵד',tramp:'קוֹפֵץ עַל הַמַּ[קְ]-פֵּ-צָה',sprk:'נִ[רְ]-טָב'};
const TITLE={box:'📦 אורזים בקופסה',park:'🎠 הדובי בונה גן שעשועים',lamp:'🔦 הפנס של השוטר'};
const LV={box:['מַ[חְ]-שֵׁ[ב]','אֲנִי שָׂם / שָׂמָה מַ[חְ]-שֵׁ[ב] בְּתוֹךְ הַקּוּ[פְ]-סָה'],park:['מַ[קְ]-פֵּ-צָה','הַדֻּבִּי קוֹפֵץ עַל הַמַּ[קְ]-פֵּ-צָה'],lamp:['[כְּ]-רוּב','הַגַּנָּב לָקַח [כְּ]-רוּב']};
const mark=t=>String(t).split(' ').map(w=>w.includes('-')?`<span class="syw">${w.replace(/\[([^\]]*)\]/g,'<b class="syk">$1</b>')}</span>`:w).join(' ');
const $=i=>document.getElementById(i),R=(a,b)=>a+Math.random()*(b-a),sfx=n=>{try{SFX[n]&&SFX[n]()}catch(e){}};
let css=false;function style(){if(css)return;css=true;const s=document.createElement('style');s.textContent=`
.syk{color:#e0451f}.syw{white-space:nowrap}.sylv{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;width:100%;max-width:820px}.sylv button{font-size:22px;padding:22px 14px}.sylv .syx{display:block;font-size:27px;font-weight:800;margin-top:10px;line-height:1.5}
.syg{position:relative;width:min(100%,calc(66vh*16/9));aspect-ratio:16/9;margin:0 auto;border-radius:20px;overflow:hidden;background:#bcd center bottom/cover;touch-action:none;user-select:none;-webkit-user-select:none}
.syg .o{position:absolute;transform:translate(-50%,0);transition:left var(--t,.6s) ease-in-out,bottom var(--t,.6s) ease-in-out,width .4s,opacity .35s;-webkit-user-drag:none;filter:drop-shadow(0 4px 5px rgba(0,0,0,.3))}
.syg .o img{display:block;width:100%;pointer-events:none}.syg .tap{cursor:pointer}.syg .glow{filter:drop-shadow(0 0 7px #fff36b) drop-shadow(0 0 14px #ffd000)}.syg .bob>*{animation:sybob 1s ease-in-out infinite}@keyframes sybob{50%{transform:translateY(-7%)}}
.syg .shake>*{animation:syshk .45s}@keyframes syshk{25%{transform:rotate(-5deg) scale(1.05,.93)}60%{transform:rotate(4deg)}}.syg .walk>*{animation:sywk .34s ease-in-out infinite}@keyframes sywk{50%{transform:translateY(-5%) rotate(2.5deg)}}
.syg .drag{transition:none!important;cursor:grabbing}.syg .slot{filter:brightness(0) drop-shadow(0 0 3px #fff) drop-shadow(0 0 5px #fff);opacity:.34;pointer-events:none}.syg .fl>img{transform:scaleX(-1)}
.syg .p{position:absolute;pointer-events:none;font-size:clamp(16px,2.4vw,30px);z-index:60}
.sydark{position:absolute;inset:0;z-index:40;pointer-events:none;background:radial-gradient(circle at var(--x,50%) var(--y,50%),rgba(255,240,170,.13) 0,rgba(255,240,170,.06) 9%,rgba(4,8,26,.965) 15%);transition:opacity .8s}
.syfl{position:absolute;inset:0;background:#fff;z-index:90;opacity:0;pointer-events:none}.syg.photo{outline:14px solid #fff;outline-offset:-14px}
.syh{font-size:clamp(18px,2.1vw,24px);font-weight:700;text-align:center;margin:8px 0 0;min-height:1.5em}.sydots{display:flex;gap:6px;justify-content:center;margin:4px 0}.sydots i{width:15px;height:15px;border-radius:50%;background:#d8e2ec}.sydots i.on{background:#22a86a}
@media(max-width:640px){.syg{aspect-ratio:4/4.4;width:100%}.syg .o.big{zoom:1}}`;document.head.appendChild(s)}
const SRC={thief:'pol-t0',dog0:'pol-d0',dog1:'pol-d1',dog2:'pol-d2',cop0:'pol-c0',cop1:'pol-c1',cop2:'pol-c2',van:'pol-van'},url=k=>'scn/'+(SRC[k]||'sy-'+k)+'.png';
const NEED={box:['box','boxc','bear0','bear3','thief','dog0','dog1',...BOX.map(x=>x[0])],park:['slide','swing','swingf','seat','tramp','sprk','umb','case','garl','cam','bear0','bear1','bear2','bear3','a1','a8','dog0'],lamp:['thief','dog0','dog1','cop0','cop2','van',...CLU.map(x=>x[0])]},BG={box:'kp-room.jpg',park:'sy-park.jpg',lamp:'pol-night.jpg'};
const AS={},fit=(k,w)=>w*Math.min(1.08,Math.sqrt(AS[url(k)]||1));/* tall things are drawn narrower, so that all look about the same size */
const load=g=>Promise.race([Promise.all([...NEED[g].map(url),'scn/'+BG[g]].map(u=>new Promise(r=>{const i=new Image();i.onload=i.onerror=()=>{if(i.naturalHeight)AS[u]=i.naturalWidth/i.naturalHeight;r()};i.src=u}))),new Promise(r=>setTimeout(r,12000))]);

window.renderSylg=function(d,shell){style();const kind=d.game.sg,q=d.sg||(d.sg={});
  if(!q.lv){shell(`<div class="card stage"><h2>${TITLE[kind]}</h2><div class="sylv"><button class="btn sun" data-lv="w" type="button">מילים<span class="syx">${mark(LV[kind][0])}</span></button><button class="btn leaf" data-lv="s" type="button">משפטים<span class="syx" style="background:#fff;border-radius:14px;color:#1F3A5F;padding:2px 8px">${mark(LV[kind][1])}</span></button></div></div>`);
    app.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{q.lv=b.dataset.lv;render()});load(kind);return}
  const total={box:8,park:8,lamp:9}[kind];
  shell(`<div class="card stage"><div class="row" style="justify-content:space-between;align-items:center;margin:0"><button class="ghost" id="sybk" type="button">→ מילים / משפטים</button><b style="font-size:21px">${TITLE[kind]}</b></div><div class="sydots">${'<i></i>'.repeat(total)}</div><div class="syg" id="syg" style="background-image:url(scn/${BG[kind]})"></div><p class="syh" id="syh">⏳</p><div class="row" id="syend" hidden></div></div>`);
  $('sybk').onclick=()=>{q.lv=null;q.run=null;render()};
  const run=q.run={},G=$('syg'),sent=q.lv==='s',PH=innerWidth<=640,K=PH?1.75:1;
  const ok=()=>S.data===d&&q.run===run&&G.isConnected,wait=ms=>new Promise((r,x)=>setTimeout(()=>ok()&&r(),ms));
  const hint=t=>{const e=$('syh');if(e)e.textContent=t};let n=0;const dot=()=>{n++;app.querySelectorAll('.sydots i').forEach((e,i)=>e.classList.toggle('on',i<n))};
  /* a thing in the scene: x = its middle, y = its bottom, w = width (all in % of the scene) */
  const O=(k,x,y,w,z,c)=>{const e=document.createElement('div');e.className='o '+(c||'');e.innerHTML=`<img src="${url(k)}" alt="" draggable="false">`;e.style.zIndex=z||10;G.appendChild(e);const o={e,k,x,y,w,
    at(X,Y,t){o.x=X;o.y=Y;e.style.setProperty('--t',(t||0)+'s');e.style.left=X+'%';e.style.bottom=(100-Y)+'%';return o},size(W){o.w=W;e.style.width=W*K+'%';return o},pic(k2){o.k=k2;e.firstChild.src=url(k2);return o},cl(a,b){e.classList.toggle(a,b);return o},
    async go(X,Y,t){void e.offsetWidth;o.at(X,Y,t);await wait(t*1000+30);return o},tap(f){e.classList.toggle('tap',!!f);e.onclick=f?()=>{if(!S.overlay)f(o)}:null;return o},del(){e.remove()}};o.size(w).at(x,y);return o};
  const jump=async(o,hs,ms)=>{const y=o.y;for(const h of hs){await o.go(o.x,y-h,ms/2000);await o.go(o.x,y,ms/2000)}};
  const pos=ev=>{const r=G.getBoundingClientRect();return[(ev.clientX-r.left)/r.width*100,(ev.clientY-r.top)/r.height*100]};
  const half=o=>o.e.offsetHeight/G.offsetHeight*50;
  /* real dragging; drop(o) returns true when it was put in the right place */
  const drag=(o,home,drop)=>{let s=null;o.e.style.touchAction='none';o.cl('tap',true);o.e.onpointerdown=ev=>{if(S.overlay)return;const p=pos(ev);s=[o.x-p[0],o.y-p[1]];try{o.e.setPointerCapture(ev.pointerId)}catch(e){}o.cl('drag',true).cl('bob',false);o.e.style.zIndex=70;sfx('blip')};
    o.e.onpointermove=ev=>{if(!s)return;const p=pos(ev);o.at(Math.max(2,Math.min(98,p[0]+s[0])),Math.max(8,Math.min(108,p[1]+s[1])))};
    o.e.onpointerup=o.e.onpointercancel=()=>{if(!s)return;s=null;o.cl('drag',false);if(drop(o)){o.e.onpointerdown=o.e.onpointermove=o.e.onpointerup=o.e.onpointercancel=null;o.cl('tap',false).cl('glow',false)}else{sfx('boing');o.cl('bob',true);o.at(home[0],home[1],.35)}}};
  const say=(k,t,f)=>pzSay({id:'sylg',grp:'sylg',nohear:1,s:''},['@'+(SRC[k]||'sy-'+k),mark(t)],()=>{if(ok())f()});
  const spark=(x,y,l,c)=>{for(let i=0;i<(c||10);i++){const p=document.createElement('span');p.className='p';p.textContent=l[i%l.length];p.style.left=x+'%';p.style.top=y+'%';G.appendChild(p);p.animate([{transform:'translate(-50%,-50%) scale(.4)',opacity:1},{transform:`translate(${R(-150,150)}px,${R(-150,60)}px) rotate(${R(-90,90)}deg) scale(1.2)`,opacity:0}],{duration:R(700,1300),easing:'ease-out'}).onfinish=()=>p.remove()}};
  const finish=t=>{hint(t);sfx('fanfare');pzRain(['🎉','⭐','🎈','💛']);addStar(3);try{logEv('סיום משחק',d.game.name+(sent?' – משפטים':' – מילים'),3);if(S.gkey){const a=prog(),g=a.games[S.gkey]||(a.games[S.gkey]={s:0,d:0});g.d++;saveProg(a)}}catch(e){}
    const e=$('syend');e.hidden=false;e.innerHTML=`<button class="btn sun" id="syag" type="button">🔁 עוד פעם</button><button class="btn leaf" id="syot" type="button">${sent?'למשחק עם מילים':'למשחק עם משפטים'} ←</button>`;$('syag').onclick=()=>render();$('syot').onclick=()=>{q.lv=sent?'w':'s';render()}};
  load(kind).then(()=>{if(ok())({box,park,lamp})[kind]().catch(e=>console.error(e))});

  /* ---------- the box ---------- */
  async function box(){const girl=kidG()==='g',BX=PH?50:52,BY=PH?86:93,L=[...shuffle(BOX.filter(x=>!['a1','a8'].includes(x[0]))).slice(0,6)];L.push(BOX[1],BOX[8]);
    const bear=O('bear0',PH?12:9,PH?60:97,PH?13:14,12),bk=O('box',BX,BY,24,20),fr=O('box',BX,BY,24,30);fr.e.style.clipPath='inset(47% 0 0 0)';fr.e.style.filter='none';fr.e.style.pointerEvents='none';
    const P=PH?[[14,30],[38,28],[62,30],[86,28],[90,52],[88,76],[12,82],[34,50]]:[[24,56],[37,46],[66,44],[79,58],[93,60],[27,94],[76,94],[92,97]],pl=shuffle(P.slice());let inn=0,busy=false,esc2=0,threw=false,rabbit=null,last=null;
    const T=L.map((w,i)=>{const o=O(w[0],pl[i][0],pl[i][1],fit(w[0],PH?9:9),14,'bob');o.word=w[1];o.home=pl[i].slice();o.e.firstChild.style.animationDelay=-i*.3+'s';return o});
    const lines=o=>sent?`אֲנִי ${girl?'שָׂמָה':'שָׂם'} ${o.word} בְּתוֹךְ הַקּוּ[פְ]-סָה`:o.word;
    const idle=()=>{busy=false;hint(inn?'בוחרים עוד דבר לארוז 👆':'הדובי עובר לבית חדש! עוזרים לו לארוז. לוחצים על אחד הדברים 👆')};
    const arm=()=>T.forEach(o=>{if(!o.in)o.tap(()=>{if(busy)return;busy=true;say(o.k,lines(o),()=>{o.tap(null).cl('glow',true);hint('✋ עכשיו גוררים לתוך הקופסה');drag(o,o.home,drop)})})});
    const over=o=>Math.abs(o.x-BX)<(PH?24:14)&&o.y>BY-(PH?34:58)&&o.y-half(o)<BY+4;
    const drop=o=>{if(!over(o)){
        return false}
      if(o.k==='a8'&&esc2<2){esc2++;sfx('whoosh');const h=[[84,40],[20,44]][esc2-1];o.home=h;o.at(BX,BY-26);setTimeout(()=>{if(ok()){hint(esc2===1?'אופס! העכבר ברח! תופסים אותו שוב 🐭':'שוב ברח! עוד פעם אחת…');o.at(h[0],h[1],.7)}},60);return false}
      put(o);return true};
    async function put(o){o.in=true;o.e.style.zIndex=25;o.cl('bob',false);await o.go(BX,BY-20,.25);o.size(fit(o.k,7));await o.go(BX,BY-3,.35);o.e.style.opacity=0;sfx('pop');bk.cl('shake',true);fr.cl('shake',true);inn++;dot();await wait(480);bk.cl('shake',false);fr.cl('shake',false);
      if(o.k==='a1'){rabbit=o}
      else if(rabbit&&!threw&&o.k!=='a8'){threw=true;/* the rabbit in the box throws the last thing out: it is said and packed again */
        rabbit.size(fit("a1",10));rabbit.e.style.opacity=1;rabbit.at(BX,BY-1);await rabbit.go(BX,BY-15,.4);sfx('boing');hint('הארנב לא רוצה לישון! הוא זורק דברים החוצה! 😄');o.e.style.opacity=1;o.size(fit(o.k,9));o.e.style.zIndex=50;o.at(BX,BY-20);await o.go(BX+(o.home[0]>BX?14:-14),14,.45);await o.go(o.home[0],o.home[1],.5);o.e.style.zIndex=14;o.in=false;o.cl('bob',true);inn--;n-=2;dot();await wait(900);await rabbit.go(BX,BY-1,.4);rabbit.e.style.opacity=0;arm()}
      if(inn<L.length)return idle();
      last=o;await end()}
    async function end(){hint('הכול ארוז! סוגרים את הקופסה');fr.del();bk.pic('boxc');sfx('good');spark(BX,BY-20,['✨','⭐'],12);bear.pic('bear3').cl('walk',true);await wait(1500);bear.cl('walk',false).pic('bear0');
      const th=O('thief',112,PH?88:97,PH?13:14,22,'walk');th.e.firstChild.style.transform='';hint('ששש… מי זה בא? 👀');sfx('whoosh');await th.go(BX+(PH?26:16),PH?88:97,1.9);await wait(500);hint('אוי! הגנב לוקח את הקופסה! לוחצים מהר על כלב המשטרה 🐶');
      const dog=O('dog0',PH?16:20,PH?92:97,PH?14:13,26,'glow bob');bk.go(BX+(PH?14:12),BY,2.4).catch(()=>{});th.go(BX+(PH?36:28),PH?88:97,2.4).catch(()=>{});
      await new Promise(r=>dog.tap(()=>{dog.tap(null);r()}));if(!ok())return;
      await new Promise(r=>say('boxc',sent?'הַגַּנָּב לָקַח קוּ[פְ]-סָה!':'קוּ[פְ]-סָה!',r));dog.pic('dog1').cl('bob',false).cl('glow',false).cl('walk',true);dog.size(PH?18:18);hint('הכלב רץ אחרי הגנב!');sfx('whoosh');th.go(135,PH?88:97,1.7).catch(()=>{});await dog.go(PH?60:66,PH?92:97,1.1);th.cl('walk',true);await dog.go(125,PH?92:97,.9);
      hint('הגנב ברח, והקופסה נשארה! אבל… מה זז בפנים?');for(let i=0;i<3;i++){bk.cl('shake',true);sfx('tick');await wait(480);bk.cl('shake',false);await wait(170)}
      sfx('boing');bk.pic('box');T.forEach((o,i)=>{o.size(fit(o.k,9));o.at(bk.x,BY-14);o.e.style.opacity=1;o.e.style.zIndex=50;setTimeout(()=>{if(ok())o.go(7+i*12.3,R(12,34),.6).then(()=>o.go(7+i*12.3,o.k==='a1'?BY-20:R(90,98),.7)).catch(()=>{})},60*i)});
      await wait(1500);bear.pic('bear2').cl('walk',true);finish('הפתעה! הארנב פתח את הקופסה, והכול עף החוצה! 😂');bear.go(PH?20:22,PH?60:74,.8).catch(()=>{});dog.cl('walk',false).pic('dog0').cl('fl',true);dog.size(13);dog.e.style.zIndex=11;dog.go(PH?84:84,PH?68:76,1).catch(()=>{})}
    arm();idle()}

  /* ---------- the playground ---------- */
  async function park(){const s=PH?.78:1,by=id=>PARK.find(x=>x[0]===id),PP=PH?{slide:[26,58,24],swing:[72,56,22],tramp:[72,82,22],sprk:[93,66,7],garl:[50,24,46],cam:[50,99,8]}:{},pl=id=>PP[id]||by(id).slice(3),bw=PH?9.5:10.5,home=PH?[24,84]:[30,97];
    const bear=O('bear0',home[0],home[1],bw,24),cs=O('case',PH?50:58,PH?97:97,PH?13:13,22,'glow bob'),B={};let hold=null,wet=null;
    const talk=(o,k,t)=>new Promise(r=>o.tap(()=>{o.tap(null);say(k,t,r)}));
    const back=async()=>{bear.pic('bear0').size(bw);bear.e.style.transform='';bear.e.style.zIndex=24;await bear.go(home[0],home[1],.5)};
    const YAY={slide:'וויי! איזה כיף!',swing:'גבוה, גבוה!',tramp:'הופ! הופ! הופ!',sprk:'שפריץ! 💦',garl:'איזה גן יפה!',cam:'כל החברים באים לתמונה!'};
    const PLAY={
      async slide(){const [x,y,w]=pl('slide'),h=B.slide.e.offsetHeight/G.offsetHeight*100,W=w*K;bear.cl('walk',true);await bear.go(x-W*.46,y,.7);await bear.go(x-W*.14,y-h*.62,.8);bear.cl('walk',false).pic('bear1').size(bw*.95);sfx('whoosh');await bear.go(x+W*.3,y-h*.1,.6);await bear.go(x+W*.52,y+3,.25);sfx('good');spark(x+W*.5,y-8,['⭐','✨'],8);await wait(500);await back()},
      async swing(o=bear,k='bear1',wd=40,home=back){const [x,y]=pl('swing'),e=B.swing.seat.e;o.cl('walk',true);await o.go(x,y+2,.7);o.cl('walk',false);o.e.style.opacity=0;const im=document.createElement('img');im.src=url(k);im.style.cssText='position:absolute;width:'+wd+'%;left:'+(50-wd/2)+'%;bottom:21%';e.appendChild(im);await e.animate([{transform:'rotate(0)'},{transform:'rotate(20deg)'},{transform:'rotate(-24deg)'},{transform:'rotate(28deg)'},{transform:'rotate(-28deg)'},{transform:'rotate(20deg)'},{transform:'rotate(-10deg)'},{transform:'rotate(0)'}],{duration:4600,easing:'ease-in-out'}).finished;if(!ok())return;im.remove();o.e.style.opacity=1;sfx('good');await home()},
      async tramp(){const [x,y,w]=pl('tramp'),h=B.tramp.e.offsetHeight/G.offsetHeight*100;bear.cl('walk',true);await bear.go(x-w*K*.3,y,.7);bear.cl('walk',false);await bear.go(x,y-h*.72,.35);bear.pic('bear2').size(bw*1.15);for(const j of PH?[12,20,26,32]:[16,28,40,46]){sfx('boing');B.tramp.cl('shake',true);await bear.go(x,y-h*.72-j,.36);B.tramp.cl('shake',false);await bear.go(x,y-h*.72,.33)}await back()},
      async sprk(){const [x,y]=pl('sprk');bear.cl('walk',true);await bear.go(x-(PH?22:15),y+8,.8);bear.cl('walk',false).pic('bear2');rainOn();sfx('whoosh');await jump(bear,[5,7,5],420);bear.pic('bear3')}};
    const rainOn=()=>{clearInterval(wet);const [x,y]=pl('sprk');wet=setInterval(()=>{if(!ok())return clearInterval(wet);for(let i=0;i<3;i++){const p=document.createElement('span');p.className='p';p.textContent='💧';p.style.left=x+'%';p.style.top=y-10+'%';p.style.fontSize='17px';G.appendChild(p);const X=-R(40,G.offsetWidth*.42),Y=-R(60,150);p.animate([{transform:'translate(0,0)'},{transform:`translate(${X*.55}px,${Y}px)`,easing:'ease-in'},{transform:`translate(${X}px,${G.offsetHeight*.12}px)`,opacity:.7}],{duration:1100}).onfinish=()=>p.remove()}},110)};
    hint('הדובי רוצה גן שעשועים! מה יש במזוודה? לוחצים עליה 👆');await talk(cs,'case',sent?'הַדֻּבִּי פּוֹתֵחַ מִ[זְ]-וָ-דָה':'מִ[זְ]-וָ-דָה');dot();cs.cl('glow',false).cl('bob',false).cl('shake',true);sfx('boing');spark(cs.x,cs.y-20,['✨','🌟'],12);await wait(600);
    for(const [id,word,sn] of PARK){const w0=id==='garl'?15:id==='sprk'||id==='cam'?7:11,ic=id==='swing'?'swingf':id,o=O(ic,cs.x,cs.y-6,w0*.5,30),spot=PH?[80,98]:[80,97];cs.cl('shake',false);void o.e.offsetWidth;o.size(w0);sfx('pop');await o.go(cs.x+12,cs.y-32,.3);await o.go(spot[0],spot[1],.35);o.cl('glow',true).cl('bob',true);
      if(id==='umb'){hint('הדובי נרטב! מה יעזור לו? לוחצים 👆');await talk(o,id,sent?sn:word);dot();o.cl('bob',false);hint('✋ גוררים אל הדובי');await new Promise(r=>drag(o,spot,a=>{if(Math.abs(a.x-bear.x)<(PH?22:13)&&Math.abs(a.y-bear.y)<45){r();return true}return false}));sfx('good');o.e.style.zIndex=26;bear.pic('bear3');o.size(PH?12:13);await o.go(bear.x-bw*K*.36,bear.y-(PH?11:17),.3);hold=o;hint('עכשיו הדובי יבש! ☂️');await wait(1600);clearInterval(wet);o.e.style.opacity=0;await back();o.del();continue}
      hint('מה יצא מהמזוודה? לוחצים ואומרים 👆');await talk(o,ic,word);dot();o.cl('bob',false);const [x,y,w]=pl(id),sl=O(ic,x,y,w,15,'slot');hint('✋ גוררים למקום הנכון');
      await new Promise(r=>drag(o,spot,a=>{if(Math.hypot(a.x-x,(a.y-half(a))-(y-half(sl)))<(PH?22:16)){r();return true}return false}));o.e.style.zIndex=id==='cam'?34:16;sl.del();o.size(w);await o.go(x,y,.3);sfx('good');spark(x,y-14,['✨','⭐'],10);B[id]=o;
      if(id==='swing'){const st=O('seat',x,y,w,17);st.e.style.transformOrigin='50% 6%';st.e.style.translate='-50% 0';st.e.style.transform='none';st.e.style.filter='none';o.seat=st;o.pic('swing')}
      await wait(350);
      if(sent){bear.cl('glow',true).cl('bob',true);hint('לוחצים על הדובי, אומרים – והוא עושה! 👆');await talk(bear,id==='swing'||id==='slide'?'bear1':id==='tramp'?'bear2':'bear3',sn);bear.cl('glow',false).cl('bob',false)}
      hint(YAY[id]);
      if(PLAY[id])await PLAY[id]();else if(id==='garl'){bear.pic('bear2');await jump(bear,[8,8],500);await back()}else await photo()}
    async function photo(){cs.del();const fr=[['a1',PH?12:16,10],['a8',PH?78:46,7],['dog0',PH?92:74,10]].map(f=>O(f[0],f[1]<50?-12:112,PH?90:94,f[2],25,'walk'));fr.forEach((f,i)=>f.go([PH?10:17,PH?68:46,PH?88:62][i],PH?90:93,1.3).catch(()=>{}));B.cam.go(PH?50:88,99,.6).catch(()=>{});await wait(1400);fr.forEach(f=>f.cl('walk',false));for(const c of ['3','2','1']){hint('מחייכים! '+c+'…');sfx('tick');await wait(750)}
      bear.pic('bear2');fr.forEach(f=>jump(f,[6],500).catch(()=>{}));flash();G.classList.add('photo');await wait(900);bear.pic('bear3');finish('📸 איזו תמונה יפה! עכשיו גם החברים רוצים לשחק בגן!');
      /* the end: everything that was built can be pressed. The place of the press decides (not the picture under the finger), so that the friends in front never block it;
         a press while the bear is still playing waits for its turn */
      const ACT={slide:PLAY.slide,swing:PLAY.swing,tramp:PLAY.tramp,async sprk(){await PLAY.sprk();await wait(700);clearInterval(wet);await back()},
        async garl(){const [x,y]=pl('garl');B.garl.cl('shake',true);bear.pic('bear2');sfx('good');spark(x,y-6,['🎉','✨','🎈'],14);await jump(bear,[8,11,8],480);B.garl.cl('shake',false);await back()},
        async cam(){B.cam.cl('shake',true);bear.pic('bear2');fr.forEach(f=>jump(f,[6],500).catch(()=>{}));await wait(500);sfx('tick');flash();await wait(900);B.cam.cl('shake',false);await back()}};
      G.querySelectorAll('.o').forEach(e=>e.style.pointerEvents='none');G.style.cursor='pointer';let busy=false,pend=false,dragged=0,say1='על מה לוחצים עכשיו? 👆';
      const lock=async f=>{while(busy)await wait(80);busy=true;try{await f()}catch(e){console.error(e)}busy=false},glow=l=>Object.keys(ACT).forEach(k=>B[k].cl('glow',l.includes(k)));
      const near=(x,y,l)=>(l.map(k=>{const r=B[k].e.getBoundingClientRect(),dx=Math.abs(x-r.left-r.width/2)/(r.width/2+12),dy=Math.abs(y-r.top-r.height/2)/(r.height/2+12);return [k,Math.max(dx,dy)]}).filter(a=>a[1]<=1).sort((a,b)=>a[1]-b[1])[0]||[])[0];
      G.addEventListener('click',ev=>{if(S.overlay||!ok()||pend||performance.now()-dragged<500)return;const k=near(ev.clientX,ev.clientY,Object.keys(ACT));if(!k)return;sfx('blip');pend=true;lock(async()=>{pend=false;hint(k==='cam'?'מחייכים! 📸':YAY[k]);await ACT[k]();hint(say1)})});
      /* each friend has a turn: it blinks, the child drags it to a thing that blinks, says what it does, and it plays there */
      const does=async(f,k,wd)=>{const [x,y,w]=pl(k),W=w*K,h=B[k].e.offsetHeight/G.offsetHeight*100,im=f.e.firstChild,home=async()=>{im.style.transform='';f.e.style.zIndex=25;await f.go(f.home[0],f.home[1],.6)};f.e.style.zIndex=26;
        if(k==='swing')return PLAY.swing(f,f.k,wd,home);
        if(k==='slide'){await f.go(x-W*.46,y,.4);f.cl('walk',true);await f.go(x-W*.14,y-h*.62,.8);f.cl('walk',false);im.style.transform='rotate(-14deg)';sfx('whoosh');await f.go(x+W*.3,y-h*.1,.6);await f.go(x+W*.52,y+3,.25);im.style.transform='';sfx('good');spark(x+W*.5,y-8,['⭐','✨'],8);await wait(500)}
        else if(k==='tramp'){await f.go(x,y-h*.72,.4);for(const j of PH?[12,20,28]:[16,28,40]){sfx('boing');B.tramp.cl('shake',true);await f.go(x,y-h*.72-j,.36);B.tramp.cl('shake',false);await f.go(x,y-h*.72,.33)}}
        else{await f.go(x-(PH?22:15),y+8,.5);rainOn();sfx('whoosh');await jump(f,[5,7,5],420);await wait(600);clearInterval(wet)}
        await home()};
      wait(2600).then(async()=>{for(const [id,nm,plain,wd] of PALS){const f=fr.find(a=>a.k===id),left=Object.keys(DOES);f.home=[f.x,f.y];
          while(left.length){say1='עכשיו תור '+plain+'! גוררים אותו למתקן שמהבהב ✋';if(!busy)hint(say1);glow(left);f.e.style.pointerEvents='auto';f.e.style.zIndex=30;f.cl('glow',true).cl('bob',true);
            const k=await new Promise(r=>drag(f,f.home,a=>{dragged=performance.now();if(Math.hypot(a.x-f.home[0],a.y-f.home[1])<7)return false;const g=G.getBoundingClientRect(),t=near(g.left+a.x/100*g.width,g.top+(a.y-half(a))/100*g.height,left);if(!t)return false;r(t);return true}));
            f.cl('bob',false);f.e.style.pointerEvents='none';glow([k]);left.splice(left.indexOf(k),1);
            await lock(async()=>{await new Promise(r=>say(f.k,nm+' '+DOES[k],r));hint(YAY[k]);await does(f,k,wd)})}}
        say1='על מה עוד לוחצים? 👆';glow(Object.keys(ACT));await lock(async()=>{hint('כל החברים שיחקו בגן! איזה יום כיפי! 🎉');sfx('fanfare');pzRain(['🎉','⭐','🎈','💛']);addStar(2);bear.pic('bear2');flash();await Promise.all([bear,...fr].map(o=>jump(o,[8,8,8],500)));bear.pic('bear3');await wait(1500);hint(say1)})}).catch(e=>console.error(e))}
    function flash(){const f=document.createElement('div');f.className='syfl';G.appendChild(f);f.animate([{opacity:1},{opacity:0}],{duration:900}).onfinish=()=>f.remove()}}

  /* ---------- the torch ---------- */
  async function lamp(){const L=shuffle(CLU.slice()).slice(0,8),D=document.createElement('div');D.className='sydark';G.appendChild(D);G.style.cursor='none';
    const van=O('van',PH?24:15,PH?98:98,PH?22:24,45),cop=O('cop0',PH?92:93,98,PH?9:8.5,45),dog=O('dog0',PH?77:83,98,PH?9:8.5,46);
    const P=shuffle(PH?[[10,30],[32,46],[55,34],[80,28],[90,56],[14,62],[46,68],[70,58],[34,22],[62,74]]:[[8,60],[20,40],[33,64],[45,46],[57,70],[69,44],[82,62],[93,46],[38,86],[63,90],[27,20],[75,24]]);
    const move=e=>{const p=pos(e);D.style.setProperty('--x',p[0]+'%');D.style.setProperty('--y',p[1]+'%');lit=p;peek()};let lit=[50,50],busy=false,th=null,esc3=0,cur=null;G.addEventListener('pointermove',move);G.addEventListener('pointerdown',move);
    const T=L.map((w,i)=>{const o=O(w[0],P[i][0],P[i][1],fit(w[0],6.8),20);o.word=w[1];return o});let free=P.slice(8);
    const near=(o,r)=>{const a=G.offsetWidth/G.offsetHeight;return Math.hypot(o.x-lit[0],(o.y-half(o)-lit[1])/a)<r};
    const peek=()=>{if(th&&!th.got&&!busy&&near(th,PH?15:9)){if(esc3<2){busy=true;esc3++;sfx('whoosh');const s=shuffle(P.slice()).find(q=>Math.hypot(q[0]-th.x,q[1]-th.y)>38)||P[0];hint(esc3===1?'הנה הוא! אוי, ברח! מחפשים שוב 🔦':'שוב ברח! איפה הוא עכשיו?');setTimeout(()=>{if(!ok())return;th.cl('walk',true);th.go(s[0],Math.max(s[1],PH?40:52),.8).then(()=>{th.cl('walk',false);busy=false}).catch(()=>{})},350)}}};
    let left=8;hint('הגנב החביא את כל הדברים בחושך! מזיזים את הפנס ומחפשים 🔦');
    T.forEach(o=>o.tap(()=>{if(busy||!near(o,PH?16:10))return;busy=true;say(o.k,sent?'הַגַּנָּב לָקַח '+o.word:o.word,async()=>{o.tap(null);o.e.style.zIndex=50;sfx('good');o.size(9);await o.go(o.x,Math.max(26,o.y-8),.3);await o.go(van.x,82,.7);o.e.style.opacity=0;van.cl('shake',true);sfx('pop');dot();left--;await wait(420);van.cl('shake',false);o.del();T.splice(T.indexOf(o),1);
        if(left===4){hint('אוי! הגנב רץ בחושך ומחביא במקום אחר! 😮');const r=O('thief',-12,PH?70:80,PH?10:9,42,'walk');sfx('whoosh');shuffle(T.slice()).slice(0,2).forEach((a,i)=>{const s=free[i];if(s)setTimeout(()=>ok()&&a.at(s[0],s[1],.1),900)});await r.go(114,PH?70:80,2.2);r.del()}
        busy=false;if(left)hint(left===1?'נשאר עוד דבר אחד! 🔦':`יופי! נשארו עוד ${left} 🔦`);else hide()})}));
    function hide(){const s=P.find(q=>Math.hypot(q[0]-lit[0],q[1]-lit[1])>40)||P[0];th=O('thief',s[0],Math.max(s[1],PH?40:52),PH?9:8,20);hint('מצאנו הכול! עכשיו מחפשים את הגנב 🔦');th.tap(()=>{if(busy||esc3<2||!near(th,PH?18:12))return;busy=true;th.got=true;say('thief','[תְּ]-פַסְנוּ אֶת הַגַּנָּב!',caught)})}
    async function caught(){dot();D.style.opacity=0;G.style.cursor='';G.style.backgroundImage='url(scn/pol-night.jpg)';hint('הכלב תפס אותו!');dog.pic('dog1').size(PH?13:13).cl('fl',true).cl('walk',true);sfx('whoosh');await dog.go(Math.min(88,th.x+10),Math.max(th.y+6,70),.9);th.e.style.zIndex=44;th.cl('walk',true);await th.go(van.x,94,1.1);th.e.style.opacity=0;van.cl('shake',true);sfx('pop');await wait(500);van.cl('shake',false);await dog.go(van.x+(PH?20:17),98,.8);dog.cl('walk',false).cl('fl',false).pic('dog0').size(PH?9:8.5);
      cop.pic('cop2').size(PH?13:12);hint('הגנב בניידת, והכול חוזר הביתה!');sfx('whoosh');await van.go(132,98,2.2);finish('🚓 כל הכבוד! מצאנו הכול ותפסנו את הגנב!');jump(cop,[6,6,6],480).catch(()=>{})}}
};
})();
