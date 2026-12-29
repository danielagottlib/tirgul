/* "ספרון הכללה" - a personal booklet that grows by two words every week (words the child says correctly from now on).
   d.game.know = words he already has, d.game.words = the words in order (two on a page). A parent adds the next words in
   the booklet itself: they are kept on the device and sent to the therapist's sheet with the code only.
   Every page has a surprise: the child's photo head on a cartoon body does something nice. It opens after each word was said 3 times.
   PICS: the drawing of a word. A new word gets an emoji if there is one below, until its own drawing is added here. */
(function(){
const NEED=3;
const PICS={'ברוך':'sfr-w0.png','שירה':'sfr-w1.png','אפרת':'sfr-w2.png','אריאל':'sfr-w3.png'};
/* how a word is written: with vowels, and with a hyphen when a syllable is closed inside the word */
const SHOW={'ברוך':'בָּרוּךְ','שירה':'שִׁירָה','אפרת':'אֶפְ-רָת','אריאל':'אֲרִיאֵל'};
const EMO={'ברוך':'🍎','שירה':'🎵','אפרת':'💐','אריאל':'🦁','רכבת':'🚂','ראש':'🙂','רגל':'🦶','רופא':'🩺','רימון':'🍎','רקטה':'🚀','רובוט':'🤖','רמזור':'🚦','רוח':'🌬️','רעש':'📢','ירוק':'🟢','ירח':'🌙','ירושלים':'🕍','גזר':'🥕','ספר':'📖','נר':'🕯️','נרות':'🕯️','אור':'💡','הר':'⛰️','חמור':'🫏','ציפור':'🐦','כדור':'⚽','כיסא':'🪑','מרק':'🍲','ארנב':'🐰','פרח':'🌸','פרחים':'💐','פרה':'🐄','פיל':'🐘','תירס':'🌽','אורז':'🍚','קר':'🥶','קרח':'🧊','בוקר':'🌅','ערב':'🌆','מחר':'📅','אבא':'👨','אמא':'👩','סבא':'👴','סבתא':'👵','תורה':'📜','מזוזה':'🚪','חברים':'🧸','חבר':'🧸','מסטיק':'🍬','ריבה':'🍓','אריה':'🦁','דבורה':'🐝','צפרדע':'🐸','עכבר':'🐭','ברווז':'🦆','מברשת':'🪥','מכונית':'🚗','משטרה':'🚓','שוטר':'👮','רחוב':'🏘️','גשר':'🌉','גשם':'🌧️','דרך':'🛣️','מים':'💧','רוצה':'🙋','עזרה':'🤝','תפוח':'🍎','לחם':'🍞','חלה':'🍞','מטריה':'☂️','שעון':'⏰','מתנה':'🎁','בית':'🏠'};
/* the surprises. at: where the collar is in the picture of the body (parts of its width and height), hw: the width of the head */
const SC=[
 {b:'sfr-y0.png',r:427/520,at:[.52,.25],hw:.36,bg:'k2-yard.jpg',fr:'k4-b2.png',t:'יש! קופץ משמחה!',m:'jump',h:62,x:['🎉','⭐','🎈']},
 {b:'sfr-y1.png',r:363/432,at:[.575,.035],hw:.42,bg:'pol-park.jpg',fr:'k4-fire.png',t:'ווווווש… על הקורקינט!',m:'ride',h:52,x:['💨','🍃','💨']},
 {b:'sfr-y2.png',r:378/520,at:[.395,.462],hw:.34,bg:'k2-mount.jpg',fr:'k4-cap.png',t:'הבלונים מרימים אותי למעלה!',m:'float',h:70,x:['🎈','☁️','🎈']},
 {b:'sfr-y3.png',r:352/461,at:[.425,.06],hw:.46,bg:'k2-jungle.jpg',fr:'sfr-w3.png',t:'בום בום! מתופף והאריה רוקד!',m:'drum',h:56,x:['🎵','🥁','🎶']},
 {b:'sfr-y4.png',r:520/489,at:[.48,.215],hw:.31,bg:'k4-space.jpg',fr:'k4-rok.png',t:'שלום מהענן שלי!',m:'cloud',h:46,x:['⭐','🌙','⭐']},
 {b:'sfr-y5.png',r:258/440,at:[.54,.02],hw:.64,bg:'k4-track.jpg',fr:'k4-car0.png',t:'גביע האלופים… שלי!',m:'proud',h:56,x:['🏆','🎉','⭐']}];
const CSS=`
.sfw{max-width:980px;margin:0 auto;perspective:1900px;position:relative}
.sfb{display:grid;grid-template-columns:1fr 1fr;border-radius:20px;background:#b9662f;padding:12px;box-shadow:0 16px 38px rgba(0,0,0,.35);min-height:min(560px,64vh);position:relative;touch-action:pan-y}
.sfp{background:linear-gradient(90deg,#fffaf0,#fffdf8);padding:16px 14px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;position:relative;overflow:hidden;min-width:0}
.sfp.r{border-radius:4px 14px 14px 4px;box-shadow:inset 26px 0 26px -22px rgba(90,50,10,.35)}.sfp.l{border-radius:14px 4px 4px 14px;box-shadow:inset -26px 0 26px -22px rgba(90,50,10,.35)}
.sfp h3{margin:0 0 8px;font-size:clamp(20px,2.6vw,27px);color:#8a4312}.sfp small.n{position:absolute;bottom:6px;left:0;right:0;color:#a98b6d;font-size:15px}
.sfleaf{position:absolute;top:12px;bottom:12px;left:12px;width:calc(50% - 12px);background:linear-gradient(270deg,#e9dcc4,#fffdf8 30%);border-radius:14px 4px 4px 14px;transform-origin:100% 50%;z-index:5;animation:sffl .75s ease-in-out both;pointer-events:none;box-shadow:0 0 26px rgba(0,0,0,.3)}.sfleaf.back{animation-direction:reverse}
@keyframes sffl{from{transform:rotateY(0)}to{transform:rotateY(180deg)}}
.sfcov{grid-column:1/3;border-radius:14px;background:radial-gradient(circle at 50% 42%,#fff4c4,#ffd45e 45%,#ff9d3b);padding:18px 14px 22px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;position:relative;overflow:hidden}
.sfcov:before{content:"";position:absolute;inset:-60%;background:repeating-conic-gradient(rgba(255,255,255,.34) 0 10deg,transparent 10deg 20deg);animation:sfsp 40s linear infinite}@keyframes sfsp{to{transform:rotate(360deg)}}.sfcov>*{position:relative}
.sfcov h2{margin:0;font-size:clamp(30px,5vw,50px);color:#7a2f0b;text-shadow:0 3px 0 #fff8}.sfsign{background:#fff;color:#c2410c;border:5px dashed #ff8a3d;border-radius:22px;padding:8px 22px;font-weight:800;font-size:clamp(21px,3.2vw,32px);transform:rotate(-2deg);margin:8px 0 0;box-shadow:0 6px 14px rgba(0,0,0,.18);animation:sfwg 2.4s ease-in-out infinite alternate}@keyframes sfwg{to{transform:rotate(2deg) scale(1.03)}}
.sfcov .sfboy{height:clamp(150px,27vh,230px);margin:calc(clamp(150px,27vh,230px)*.56) 0 4px}
.sfws{display:flex;gap:12px;justify-content:center;width:100%;flex:1;align-items:center}
.sfc{flex:1 1 0;max-width:230px;min-width:0;border:4px solid #ffd58a;border-radius:22px;background:#fff;padding:10px 8px;font:inherit;color:#22305c;cursor:pointer;box-shadow:0 6px 14px rgba(120,70,10,.18);transition:transform .15s}.sfc:active{transform:scale(.96)}.sfc.full{border-color:#35c46a}
.sfc .pic{height:clamp(120px,22vh,190px);display:flex;align-items:center;justify-content:center;font-size:clamp(70px,11vw,110px);line-height:1}.sfc .pic img{max-height:100%;max-width:100%}.sfc .pic span{font-size:19px;color:#7c879f;line-height:1.4}
.sfc b{display:block;font-size:clamp(26px,3.8vw,40px);line-height:1.35;white-space:nowrap}.sfc i{font-style:normal;font-size:24px;letter-spacing:2px}.sfc i u{text-decoration:none;filter:grayscale(1);opacity:.32}
.sfc.pop .pic{animation:sfpp .5s}@keyframes sfpp{40%{transform:scale(1.18) rotate(-5deg)}}
.sfc.add{border-style:dashed;color:#8a4312;font-weight:800;font-size:20px;min-height:210px}
.sfs{position:relative;width:100%;max-width:440px;aspect-ratio:1/1.02;border-radius:20px;overflow:hidden;background-size:cover;background-position:center bottom;box-shadow:0 8px 20px rgba(0,0,0,.28);border:5px solid #fff}
.sfboy{position:relative;display:inline-block}.sfboy .bd{height:100%;width:100%;display:block}.sfboy .hd{position:absolute;transform-origin:52% 96%;animation:sfhd 1.5s ease-in-out infinite alternate}@keyframes sfhd{from{transform:rotate(-5deg)}to{transform:rotate(6deg)}}
.sfs .sfboy{position:absolute;bottom:4%;left:50%;transform:translateX(-50%)}.sfs .fr{position:absolute;bottom:3%;right:3%;height:36%;animation:sffr 1s ease-in-out infinite alternate}@keyframes sffr{to{transform:translateY(-9%) rotate(4deg)}}
.sfs .cap{position:absolute;left:0;right:0;top:0;padding:7px;background:rgba(20,30,70,.72);color:#fff;font-weight:800;font-size:clamp(17px,2.3vw,23px);z-index:3}
.sfs em{position:absolute;font-style:normal;font-size:30px;animation:sfem 3s linear infinite;z-index:2}@keyframes sfem{from{transform:translateY(0);opacity:1}to{transform:translateY(-130px) rotate(40deg);opacity:0}}
.sfm{position:absolute;inset:0}.sfm.jump{animation:sfj .8s cubic-bezier(.3,0,.5,1) infinite alternate}@keyframes sfj{from{transform:translateY(2%)}to{transform:translateY(-15%)}}
.sfm.ride{animation:sfr 5s linear infinite}@keyframes sfr{from{transform:translateX(105%)}to{transform:translateX(-105%)}}
.sfm.float{animation:sff 5s ease-in-out infinite alternate}@keyframes sff{from{transform:translate(4%,3%) rotate(2deg)}to{transform:translate(-8%,-15%) rotate(-3deg)}}
.sfm.drum{animation:sfd .36s ease-in-out infinite alternate}@keyframes sfd{to{transform:translateY(-2.5%) rotate(1.2deg)}}
.sfm.cloud{animation:sfcl 4s ease-in-out infinite alternate}@keyframes sfcl{from{transform:translate(-9%,-16%)}to{transform:translate(9%,-25%)}}
.sfm.proud{animation:sfpr 1.1s ease-in-out infinite alternate}@keyframes sfpr{to{transform:scale(1.05) translateY(-2%)}}
.sfs.shut .sfm,.sfs.shut em,.sfs.shut .hd,.sfs.shut .fr{animation:none}.sfs.shut .sfboy{filter:brightness(0) opacity(.62)}.sfs.shut .fr,.sfs.shut em{display:none}.sfs.shut .sfm.ride,.sfs.shut .sfm.cloud{transform:none}
.sfs .lock{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;background:rgba(255,246,220,.5);z-index:4;font-weight:800;font-size:clamp(18px,2.4vw,24px);color:#7a2f0b;border:0}.sfs .lock span{font-size:74px;line-height:1.1}
.sfs.open{animation:sfop .7s ease-out}@keyframes sfop{from{transform:scale(.5) rotate(-8deg)}60%{transform:scale(1.06)}}
.sfnav{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:12px}.sfnav button{font-size:21px}.sfdots{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}.sfdots i{width:13px;height:13px;border-radius:50%;background:#d9cbb6;cursor:pointer}.sfdots i.on{background:#ff8a3d}
.sfform{display:grid;gap:10px;width:min(300px,100%)}.sfform input{font:inherit;font-size:24px;text-align:center;border:3px solid #ffc27a;border-radius:16px;padding:8px;width:100%;box-sizing:border-box}
@media(max-width:720px){.sfb{grid-template-columns:1fr;min-height:0}.sfp{padding:14px 8px 26px}.sfp.r{border-radius:14px 14px 0 0;box-shadow:none;border-bottom:2px dashed #e8d6b8}.sfp.l{border-radius:0 0 14px 14px;box-shadow:none}.sfcov{grid-column:1}.sfleaf{width:calc(100% - 24px)}.sfc .pic{height:120px}.sfc b{font-size:clamp(23px,7.4vw,34px)}}
@media(prefers-reduced-motion:reduce){.sfcov:before,.sfm,.sfs em{animation:none!important}.sfm.cloud{transform:translateY(-20%)}}`;
{const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s)}
/* the pictures are looked at first: a picture that the internet filter blocks is not shown (never a body without its head) */
const OK={},see=(f,cb)=>{if(f in OK)return;OK[f]=0;const i=new Image();i.onload=i.onerror=()=>{OK[f]=i.naturalWidth>=20?1:-1;cb&&cb()};i.src='scn/'+f};
const norm=w=>w.replace(/[\u0591-\u05c7]/g,'').replace(/[^\u05d0-\u05ea "'\-]/g,'').replace(/\s+/g,' ').trim();
window.renderSfr=function(d,shell){
  const g=d.game,key='sfr-'+g.id+'-'+S.code;let st={};try{st=JSON.parse(store.get(key)||'{}')||{}}catch(e){}st.add=st.add||[];st.c=st.c||{};st.op=st.op||{};
  const save=()=>store.set(key,JSON.stringify(st)),W=(g.words||[]).concat(st.add),P=[g.know||[]];for(let i=0;i<W.length;i+=2)P.push(W.slice(i,i+2));
  const last=P[P.length-1],half=P.length>1&&last.length===1,total=P.length+2;/* cover, the pages, the page of the next words */
  if(d.sp==null)d.sp=0;d.sp=Math.max(0,Math.min(total-1,d.sp));
  const again=()=>{if(S.data===d&&S.view==='act')render()};['sfr-boy.png'].concat(SC.map(s=>s.b),SC.map(s=>s.fr)).forEach(f=>see(f,()=>{clearTimeout(d.sfT);d.sfT=setTimeout(again,60)}));
  const boy=(s,css)=>OK['sfr-boy.png']===1&&OK[s.b]===1?`<div class="sfboy" style="aspect-ratio:${s.r.toFixed(4)};${css||''}"><img class="bd" src="scn/${s.b}" alt=""><img class="hd" src="scn/sfr-boy.png" alt="" style="width:${s.hw*100}%;left:${(s.at[0]-s.hw*.53)*100}%;top:${(s.at[1]-s.hw*s.r*1.5*.94)*100}%"></div>`:OK['sfr-boy.png']===-1||OK[s.b]===-1?'<div class="sfboy" style="aspect-ratio:.62;'+(css||'')+'"><img class="bd" src="scn/k4-cap.png" alt=""></div>':'';
  const scene=(n,shut,say,cls)=>{const s=SC[n%SC.length];return `<div class="sfs ${shut?'shut':''} ${cls||''}" style="background-image:url(scn/${s.bg})">${shut?'':`<div class="cap">${s.t}</div>`}<div class="sfm ${s.m}">${boy(s,'height:'+s.h+'%')}</div>${OK[s.fr]===1?`<img class="fr" src="scn/${s.fr}" alt="">`:''}${shut?'':s.x.map((e,i)=>`<em style="left:${[6,24,44][i]}%;bottom:${[24,42,8][i]}%;animation-delay:${-i}s">${e}</em>`).join('')}${shut?`<div class="lock"><span>🎁</span>${say}</div>`:''}</div>`};
  const word=w=>{const n=Math.min(NEED,st.c[w]||0),f=PICS[w];return `<button type="button" class="sfc ${n>=NEED?'full':''}" data-w="${esc(w)}"><div class="pic">${f?`<img src="scn/${f}" alt="" onload="if(this.naturalWidth<20)this.outerHTML='${EMO[w]||'💬'}'" onerror="this.outerHTML='${EMO[w]||'💬'}'">`:EMO[w]?EMO[w]:'<span>🎨<br>האיור בדרך…</span>'}</div><b>${esc(SHOW[w]||w)}</b><i>${Array.from({length:NEED},(x,i)=>i<n?'⭐':'<u>⭐</u>').join('')}</i></button>`};
  let body;
  if(d.sp===0){const n=W.length+(g.know||[]).length;body=`<div class="sfcov"><h2>ספרון ההכללה שלי</h2>${boy(SC[5])}<div class="sfsign">נוסיף בכל שבוע 2 מילים קבוע!</div><p style="font-weight:800;font-size:20px;margin:10px 0 0;color:#7a2f0b">כבר ${n} מילים בספרון! 🌟</p></div>`}
  else if(d.sp<=P.length){const i=d.sp-1,ws=P[i],left=ws.reduce((a,w)=>a+Math.max(0,NEED-(st.c[w]||0)),0),open=!!st.op[i]||(left===0&&ws.length>0&&!(half&&i===P.length-1));
    if(open&&!st.op[i]){st.op[i]=1;save()}
    body=`<div class="sfp r"><h3>${i?'שבוע '+i+': 2 מילים חדשות':'מילה שכבר יש לי!'}</h3><div class="sfws">${ws.map(word).join('')}${half&&i===P.length-1?'<button type="button" class="sfc add" id="sfadd1">➕<br>עוד מילה אחת לשבוע הזה</button>':''}</div><p class="muted" style="margin:8px 0 18px">אמרתי את המילה יפה? נוגעים בתמונה ומקבלים כוכב!</p><small class="n">${d.sp*2-1}</small></div>
     <div class="sfp l"><h3>${open?'ההפתעה שלי!':'ומה מסתתר כאן?'}</h3>${scene(i,!open,left?`עוד ${left===1?'כוכב אחד':left+' כוכבים'}<br>וההפתעה נפתחת!`:'עוד מילה אחת<br>וההפתעה נפתחת!',d.sfo===i?'open':'')}<small class="n">${d.sp*2}</small></div>`}
  else{const nw=half?1:2;body=`<div class="sfp r"><h3>${half?'עוד מילה אחת לשבוע הזה':'המילים של השבוע הבא'}</h3><p style="margin:0 0 10px;font-size:18px">להורים: כותבים כאן ${nw===1?'מילה אחת':'2 מילים'} שמעכשיו אומרים יפה תמיד.</p><div class="sfform">${Array.from({length:nw},(x,i)=>`<input class="sfi" maxlength="16" placeholder="מילה ${half?2:i+1}" aria-label="מילה חדשה">`).join('')}<button class="btn leaf" id="sfok" type="button">➕ להוסיף לספרון</button></div><p class="muted" id="sfst" style="min-height:1.4em;margin:8px 0 0"></p>${st.add.length?'<button class="ghost" id="sfdel" type="button" style="font-size:16px">↩️ טעות? מוחקים את המילה האחרונה</button>':''}</div>
     <div class="sfp l"><h3>ההפתעה הבאה…</h3>${scene(half?P.length-1:P.length,true,'מה אני עושה כאן? 🤫')}</div>`}
  shell(`<div class="card stage" style="background:transparent;box-shadow:none;padding:6px 0"><div class="sfw"><div class="sfb" id="sfb">${body}${d.sff?`<div class="sfleaf ${d.sff<0?'back':''}" id="sfleaf"></div>`:''}</div><div class="sfnav"><button class="btn sun" id="sfpv" type="button" ${d.sp?'':'style="visibility:hidden"'}>→ אחורה</button><div class="sfdots">${Array.from({length:total},(x,i)=>`<i class="${i===d.sp?'on':''}" data-p="${i}"></i>`).join('')}</div><button class="btn sun" id="sfnx" type="button" ${d.sp<total-1?'':'style="visibility:hidden"'}>${d.sp?'לדף הבא':'פותחים'} ←</button></div></div></div>`);
  d.sfo=null;if(d.sff){d.sff=0;const l=document.getElementById('sfleaf');setTimeout(()=>l&&l.remove(),760)}
  const $=id=>document.getElementById(id),go=n=>{if(n===d.sp||n<0||n>=total)return;d.sff=n>d.sp?1:-1;d.sp=n;try{SFX.whoosh&&SFX.whoosh()}catch(e){}render()};
  $('sfpv').onclick=()=>go(d.sp-1);$('sfnx').onclick=()=>go(d.sp+1);app.querySelectorAll('.sfdots i').forEach(b=>b.onclick=()=>go(+b.dataset.p));
  /* turning a page with the finger: a Hebrew book opens to the right */
  {const b=$('sfb');let x0=null,y0=0;b.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY});b.addEventListener('pointerup',e=>{if(x0==null)return;const dx=e.clientX-x0,dy=e.clientY-y0;x0=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5){d.sw=Date.now();go(d.sp+(dx>0?1:-1))}});b.addEventListener('pointercancel',()=>x0=null)}
  app.querySelectorAll('.sfc[data-w]').forEach(b=>b.onclick=()=>{if(Date.now()-(d.sw||0)<350)return;const w=b.dataset.w,i=d.sp-1,was=st.c[w]||0;st.c[w]=was+1;save();SFX.pop();
    const full=P[i].every(q=>(st.c[q]||0)>=NEED)&&!(half&&i===P.length-1);if(full&&!st.op[i]){st.op[i]=1;save();d.sfo=i;render();SFX.fanfare();addStar(3);if(typeof pzRain==='function')pzRain(['🎉','⭐','🎈']);try{logEv('סיום משחק','ספרון הכללה – דף '+(i?i:'ראשון')+' הושלם',3)}catch(e){}return}
    if(was<NEED){SFX.star&&SFX.star();render();const q=[...app.querySelectorAll('.sfc[data-w]')].find(c=>c.dataset.w===w);q&&q.classList.add('pop')}else{b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}});
  if($('sfadd1'))$('sfadd1').onclick=()=>go(total-1);
  if($('sfok')){const F=[...app.querySelectorAll('.sfi')];$('sfok').onclick=()=>{const v=F.map(i=>norm(i.value)),all=W.concat(g.know||[]);if(v.some(x=>x.length<2)){$('sfst').textContent=F.length>1?'כותבים 2 מילים בעברית 😊':'כותבים מילה בעברית 😊';return}if(new Set(v).size<v.length||v.some(x=>all.includes(x))){$('sfst').textContent='המילה הזאת כבר בספרון. בוחרים מילה אחרת';return}
     st.add.push(...v);save();try{logEv('מילים חדשות','ספרון הכללה: '+v.join(', '))}catch(e){}SFX.good();d.sff=-1;d.sp=1+Math.ceil((W.length+v.length)/2);render()};F.forEach((i,k)=>i.onkeydown=e=>{if(e.key==='Enter'){F[k+1]?F[k+1].focus():$('sfok').click()}})}
  if($('sfdel')){let sure=0;$('sfdel').onclick=()=>{const w=st.add[st.add.length-1];if(!sure){sure=1;$('sfdel').textContent='למחוק את "'+w+'"? נוגעים שוב';return}st.add.pop();delete st.c[w];const n=1+Math.ceil(((g.words||[]).length+st.add.length)/2);Object.keys(st.op).forEach(k=>{if(+k>=n-((g.words||[]).length+st.add.length)%2)delete st.op[k]});save();render()}}
};
})();
