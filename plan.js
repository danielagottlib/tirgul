/* A daily training programme (personal game kind 'plan'): the exercises come one after the other, a few minutes each.
   d.game.steps = [{k:'cam',mins:3}, {k:'pz',icon,name,sub,n:games,rot:[[label,[game ids]],...]}, ...]
   rot = what is practised changes by training day: every d.game.block days the next one of the list, and after all of them
   a different one every day. What was finished today is kept on the device ('plan-<game>-<code>'). */
(function(){
/* ר in the middle of a word, in sentences: no other ר at the start or at the end of a word */
PZ.push(
 /* the child has no ל yet and hears recordings of himself: no ל in any ר sentence */
 {grp:'rend',id:'pl-birds',icon:'🐦',name:'מאכילים ציפורים',bg:'linear-gradient(#dff4ff,#bfe3a6)',deco:['🌳','🌿','🌳','🌻'],hl:'r',
  help:'נוגעים בציפור רעבה, אומרים את המשפט – והיא מקבלת אוכל',
  s:'בְּתֵאָבוֹן,',w:[['🐦','צִפּוֹר!']],n:6,mode:'swap',over:'🌾',
  fin:{big:'🎶',big2:'🐦',anim:'grow',rain:['🐦','🎵','🎶'],msg:'הציפורים שרות לך שיר תודה!'}},
 {grp:'rmid',id:'pl-soup',icon:'🍲',name:'מבשלים מרק',bg:'linear-gradient(#fff3d9,#ffd8a8)',deco:['🧂','🍽️','🥣','🧂'],hl:'r',
  help:'נוגעים במצרך, אומרים את המשפט – והוא נכנס לסיר',
  s:['אֲנִי שָׂם בַּמָּרָק','אֲנִי שָׂמָה בַּמָּרָק'],w:[['🌽','תִּירָס'],['🍚','אֹרֶז'],['🍠','בָּטָטָה'],['🌽','תִּירָס'],['🍚','אֹרֶז'],['💧','מַיִם']],n:6,mode:'fly',box:'🍲',
  fin:{big:'😋',big2:'🍲',anim:'grow',rain:['🌽','🧅','😋'],msg:'איזה מרק טעים! כולם מבקשים עוד!'}},
 {grp:'rmid',id:'pl-boat',icon:'⛵',name:'הסירה שטה לאי',bg:'linear-gradient(#bfe9ff 0 34%,#3fa9d8 34%,#1b6fa8)',deco:['☁️','☀️','🐬','🐠'],hl:'r',seq:true,
  help:'נוגעים בגל הבא, אומרים את המשפט – והסירה שטה הלאה',
  s:'',w:[['🌊','הַסִּירָה שָׁטָה בַּיָּם!']],n:6,mode:'move',char:'⛵',over:'✨',
  pos:[[20,62],[34,72],[48,60],[62,72],[76,60],[90,68]],start:[7,66],
  fin:{big:'🏝️',big2:'🐒',anim:'grow',rain:['🥥','🌴','🍌'],msg:'הגעתם לאי! וקוף מצחיק מחכה עם אגוז קוקוס!',sky:'linear-gradient(#bfe9ff,#ffe9a8)'}},
 {grp:'rmid',id:'pl-bunny',icon:'🐇',name:'איפה הארנבים?',bg:'linear-gradient(#dff6d0,#8fcb6b)',deco:['🌷','🌼','🌷','🌼'],hl:'r',
  help:'מציצים מאחורי השיחים, אומרים את המשפט – ומגלים ארנב',
  s:['אֲנִי מוֹצֵא','אֲנִי מוֹצֵאת'],w:[['🐇','אַרְנָב!']],n:6,mode:'reveal',hide:'🌳',over:'✨',
  fin:{big:'🐇',big2:'🥕',anim:'bounce',rain:['🐇','🥕','🌼'],msg:'כל הארנבים יצאו לקפוץ ביחד!'}},
 {grp:'rmid',id:'pl-green',icon:'🟢',name:'צובעים בירוק',bg:'linear-gradient(#fffbe8,#d9f2c4)',deco:['🎨','🖌️','🎨'],hl:'r',gray:true,
  help:'הצבעים ברחו! נוגעים בתמונה, אומרים את המשפט – והירוק חוזר',
  s:['אֲנִי צוֹבֵעַ','אֲנִי צוֹבַעַת'],w:[['🐸','בְּיָרֹק'],['🌳','בְּיָרֹק'],['🐢','בְּיָרֹק'],['🥒','בְּיָרֹק'],['🐊','בְּיָרֹק'],['🍃','בְּיָרֹק']],n:6,mode:'swap',
  fin:{big:'🐊',big2:'🎨',anim:'spin',rain:['🟢','🍃','🐸'],msg:'הכול ירוק – והתנין רוקד משמחה!'}},
/* ל at the start of a word, one word each time */
 {grp:'linit',id:'pl-whale',icon:'🐋',name:'הלווייתן הרעב',bg:'linear-gradient(#8fdcff,#1f7fc0)',deco:['🐚','🐠','🐚','🐟'],hl:'l',
  help:'הלווייתן רעב! נוגעים באוכל, אומרים את המילה – והאוכל עף אליו',
  s:'',w:[['🍋','לִימוֹן'],['🍞','לֶחֶם'],['🥖','לַחְמָנִיָּה'],['🥞','לְבִיבָה'],['🍋','לִימוֹן'],['🍞','לֶחֶם']],n:6,mode:'fly',box:'🐋',
  fin:{big:'🐋',big2:'⛲',anim:'bounce',rain:['💦','🍋','💦'],msg:'הלווייתן שבע – והשפריץ מים עד השמיים!'}},
 {grp:'linit',id:'pl-clown',icon:'🤡',name:'ההפתעות של הליצן',bg:'linear-gradient(#ffe3f1,#ffc4a3)',deco:['🎈','🎪','🎈','🎉'],hl:'l',
  help:'הליצן הביא מתנות! נוגעים במתנה, אומרים את המילה – ורואים מה יצא',
  s:'',w:[['❤️','לֵב'],['🧱','לֶגוֹ'],['🦎','לְטָאָה'],['🐋','לִוְיָתָן'],['🤡','לֵיצָן'],['🍋','לִימוֹן']],n:6,mode:'reveal',hide:'🎁',over:'✨',center:'🤡',
  pos:[[14,24],[34,15],[66,15],[86,24],[17,72],[83,72]],
  fin:{big:'🤡',big2:'🎈',anim:'spin',rain:['🎈','🎉','🎩'],msg:'הליצן הסתובב והסתובב… והכובע שלו עף למעלה! 🎩'}},
 {grp:'linit',id:'pl-lizard',icon:'🦎',name:'הלטאה מטפסת לשמש',bg:'linear-gradient(#ffe9a8,#d9b27a)',deco:['🌵','🪨','🌵'],hl:'l',seq:true,
  help:'נוגעים בדבר הבא בדרך, אומרים את המילה – והלטאה מטפסת',
  s:'',w:[['❤️','לֵב'],['🍞','לֶחֶם'],['🧱','לֶגוֹ'],['🍋','לִימוֹן'],['👅','לָשׁוֹן'],['🤡','לֵיצָן']],n:6,mode:'move',char:'🦎',over:'✅',
  pos:[[16,80],[30,68],[44,56],[58,44],[71,32],[84,20]],start:[7,90],
  fin:{big:'☀️',big2:'🦎',anim:'grow',rain:['☀️','😎','🦎'],msg:'הלטאה הגיעה לשמש – ועכשיו היא מתחממת בכיף!'}},
 {grp:'linit',id:'pl-lego',icon:'🧱',name:'בונים מגדל לגו',bg:'linear-gradient(#e8f1ff,#c9dcff)',deco:['🧸','🚗','🧸'],hl:'l',
  help:'נוגעים בקובייה, אומרים את המילה – והמגדל גדל',
  s:'',w:[['🧱','לֶגוֹ','#ff5d5d'],['🧱','לֶגוֹ','#ffc43d'],['🧱','לֶגוֹ','#35c46a'],['🧱','לֶגוֹ','#3c8dde'],['🧱','לֶגוֹ','#b76cf0'],['🧱','לֶגוֹ','#ff922b']],n:6,mode:'stack',box:'🏗️',
  fin:{big:'🏰',big2:'👑',anim:'grow',rain:['🧱','⭐','🎉'],msg:'המגדל הפך לארמון!'}}
);
/* the same games as for everybody, with sentences without ל */
[['light',{s:'הִנֵּה',w:[['💡','אוֹר!']]}],['donkey',{s:'הַחֲמוֹר אוֹהֵב'}],['climb',{s:['אֲנִי מְטַפֵּס','אֲנִי מְטַפֶּסֶת'],w:[['🚩','בָּהָר']]}],['rocket',{w:[['⭐','רָקֵטָה רָצָה רָחוֹק!']]}]].forEach(([id,o])=>{const g=PZ.find(x=>x.id===id);if(g)PZ.push(Object.assign({},g,{grp:'rend',id:'pl-'+id},o))});
/* complex words (a closed syllable inside the word) are shown with a hyphen in the programme; the recorded example stays whole */
const DASH=[['אַרְנָב','אַרְ-נָב'],['לַחְמָנִיָּה','לַחְ-מָנִיָּה'],['לִוְיָתָן','לִוְ-יָתָן']],dash=x=>Array.isArray(x)?x.map(dash):typeof x==='string'?DASH.reduce((t,w)=>t.split(w[0]).join(w[1]),x):x;
{const o=window.pzSent;window.pzSent=(g,it,html)=>html&&S.data&&S.data.run?o(Object.assign({},g,{s:dash(g.s),t:dash(g.t)}),[it[0],dash(it[1])].concat(it.slice(2)),html):o(g,it,html)}
['tts-plan.js?v=4','tts-plan2.js?v=1','tts-plan3.js?v=1'].forEach(f=>loadScriptOnce(f,()=>{}));
const CSS=`
.plb{width:min(920px,100%);box-sizing:border-box;margin:0 auto;border-radius:26px;padding:22px 16px 18px;background-size:cover;background-position:center;box-shadow:0 8px 24px rgba(0,0,0,.25);position:relative}
.plday{display:inline-block;background:#fffdf3;border:4px solid #ffc933;border-radius:26px;padding:6px 22px;font-weight:800;font-size:clamp(19px,3vw,26px);color:#22305c;margin:0 auto 74px}
.plrow{display:flex;gap:14px;justify-content:center;align-items:stretch}
.plst{flex:1 1 0;max-width:250px;min-width:0;border:5px solid #fff;border-radius:26px;background:#fffffff0;padding:14px 10px;font:inherit;color:#22305c;text-align:center;position:relative;box-shadow:0 6px 16px rgba(0,0,0,.22)}
.plst>b{display:block;font-size:clamp(18px,2.3vw,23px);line-height:1.25;margin:4px 0}.plst small{display:block;font-size:15px;color:#54648c;line-height:1.3}.plst .pli{font-size:46px;line-height:1.15;font-weight:800;color:#e0312b;display:block}
.plst.now{border-color:#ffc933;cursor:pointer;animation:pln 1.2s ease-in-out infinite alternate}@keyframes pln{to{transform:translateY(-5px);box-shadow:0 14px 26px rgba(0,0,0,.3)}}
.plst.wait{opacity:.68}.plst.ok{border-color:#35c46a;background:#ecfff1f2}.plst .plok{position:absolute;left:-8px;top:-12px;font-size:34px}
.plpar{position:absolute;left:50%;top:-84px;height:88px;transform:translateX(-50%);filter:drop-shadow(0 4px 5px rgba(0,0,0,.35));pointer-events:none}
.pldots i{display:inline-block;width:13px;height:13px;border-radius:50%;background:#d5dbe6;margin:5px 3px 0}.pldots i.on{background:#35c46a}
.plpz{display:grid;grid-template-columns:repeat(5,1fr);gap:3px;width:min(640px,100%);aspect-ratio:16/9;margin:10px auto;border-radius:18px;overflow:hidden;background:#dfe6f0;direction:ltr}
.plpz i{background-color:#c9d3e2;display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:800;font-size:26px;color:#fff}.plpz i.on{background-size:500% 200%}.plpz i.new{animation:plf 1.3s ease-out .5s both}@keyframes plf{from{transform:rotateY(180deg) scale(.2);opacity:0}60%{transform:rotateY(0) scale(1.15)}to{transform:none;opacity:1}}
@media(max-width:620px){.plrow{flex-direction:column;align-items:center}.plst{width:100%;max-width:330px;flex:none;display:grid;grid-template-columns:64px 1fr;column-gap:8px;text-align:right;padding:10px 14px}.plst .pli{grid-row:1/4;align-self:center;text-align:center;font-size:40px}.plpar{left:6px;top:-30px;height:56px;transform:none}.plday{margin-bottom:26px}}`;
{const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s)}
const BGS=['scn/k2-yard.jpg','scn/k2-mount.jpg','scn/k2-sea.jpg','scn/k2-jungle.jpg'],PIECES=10;
const key=g=>'plan-'+g.id+'-'+S.code,load=g=>{let p={};try{p=JSON.parse(store.get(key(g))||'{}')||{}}catch(e){}const t=dkey();p.n=p.n||0;if(p.day!==t){p.day=t;p.u=0;p.fin=0}return p},save=(g,p)=>store.set(key(g),JSON.stringify(p));
/* training day number (0 = the first day): n counts the finished days */
const dayNo=p=>p.fin?p.n-1:p.n,rotOf=(g,st,n)=>{const R=st.rot,b=g.block||5;return n<b*R.length?R[Math.floor(n/b)]:R[n%R.length]};
/* the closed-mouth game changes every two training days: parrot, race car, train, fish, rocket */
const CR=['','car','train','fish','space'],CN={'':'התוכי עף',car:'המכונית נוסעת',train:'הארנב קופץ על הרכבת',fish:'הדג שוחה',space:'החללית טסה'},camTh=n=>CR[Math.floor(n/2)%CR.length];
const units=(g,n)=>{const U=[];g.steps.forEach((st,s)=>{if(st.k==='cam')U.push({s,cam:st.mins||3,th:camTh(n)});else{const r=rotOf(g,st,n),q=st.n||2;for(let i=0;i<q;i++)U.push({s,pz:r[1][(n*q+i)%r[1].length]})}});return U};
window.planUnits=units;

window.renderPlan=function(d,shell){const g=d.plan||(d.plan=d.game),p=load(g),n=dayNo(p),U=units(g,n);
  const home=()=>{d.run=null;d.pz=null;d.cm=null;d.game=g;d.onEnd=null;S.gkey='mine|'+g.id;clearTimers();render()};
  /* an exercise is running */
  if(d.run){const u=d.run;
    const next=()=>{const q=load(g);q.u=Math.max(q.u||0,u.i+1);const last=q.u>=U.length&&!q.fin;if(last){q.fin=1;q.n++;d.newp=1;try{logEv('סיום משחק',g.name+' – יום '+q.n+' הושלם')}catch(e){}}save(g,q);if(last){addStar(5);home();return}if(q.u>=U.length){d.again=0;home();return}
      /* the next game of the same exercise follows at once; a new exercise begins from the map */
      const v=U[u.i+1];if(v&&v.s===u.s&&u.i+1===q.u)start(v,u.i+1);else home()};
    if(u.cam){d.onEnd=next;d.game=d.camg||(d.camg={id:'cam-nose',name:'נושמים מהאף',kind:'camnose',mins:u.cam,th:u.th});if(window.renderCam)renderCam(d,shell);else{loadScriptOnce('cam.js?v=5',()=>{if(S.data===d)render()});shell('<div class="card stage"><p class="muted" style="text-align:center">📷 ⏳</p></div>')}return}
    if(u.pz==='gur'){if(window.renderGur)renderGur(d,shell,{next,home});else{loadScriptOnce('gur.js?v=2',()=>{if(S.data===d)render()});shell('<div class="card stage"><p class="muted" style="text-align:center">🐶 ⏳</p></div>')}return}
    pzGame(d,shell);const b=document.getElementById('pzback');if(b){b.textContent='→ לאימון היומי';b.onclick=home}
    const o=document.getElementById('pzother');if(o){o.className='btn leaf';o.textContent='ממשיכים ←';o.onclick=next;o.parentNode.insertBefore(o,o.parentNode.firstChild)}return}
  function start(v,i){clearTimers();d.run=Object.assign({i},v);d.cm=null;d.camg=null;d.pz=null;d.onEnd=null;d.game=g;d.gu=null;if(v.pz&&v.pz!=='gur')pzStart(d,v.pz);render();window.scrollTo(0,0)}
  if(p.fin&&!d.again)return done();
  const cur=U[p.u]||U[0];
  shell(`<div class="card stage" style="text-align:center"><div class="plb" style="background-image:url(scn/k2-jungle.jpg)"><div class="plday">${esc(g.name)} · יום ${n+1}</div><div class="plrow">${g.steps.map((st,s)=>{const mine=U.map((u,i)=>[u,i]).filter(x=>x[0].s===s),dn=mine.filter(x=>x[1]<p.u).length,ok=dn===mine.length,now=s===cur.s,r=st.rot?rotOf(g,st,n):null;
    return `<button class="plst ${ok?'ok':now?'now':'wait'}" type="button" data-s="${s}" ${now?'':'disabled'}>${now?'<img class="plpar" src="scn/k2-p2.png" alt="">':''}${ok?'<span class="plok">✅</span>':''}<span class="pli">${st.icon}</span><b>${esc(st.name)}</b><small>${esc(st.k==='cam'?'הפה סגור – ו'+CN[camTh(n)].replace(/^ה/,'ה'):r&&r[0]?r[0]:st.sub||'')}</small>${mine.length>1?`<span class="pldots">${mine.map((x,k)=>`<i class="${k<dn?'on':''}"></i>`).join('')}</span>`:''}</button>`}).join('')}</div>
    <div class="row" style="margin-top:18px"><button class="btn leaf" id="plgo" type="button" style="font-size:24px">${p.u?'ממשיכים':'מתחילים'} ←</button></div></div>
    <p class="muted" style="margin:10px 0 0">שלושה אימונים קצרים, אחד אחרי השני. בסוף מקבלים חלק חדש בפאזל! 🧩</p>${isTestCode(S.code)?`<div class="row" style="align-items:center"><label class="muted">קוד בדיקה – לראות יום אחר: <select class="txt" id="plt" style="width:auto">${Array.from({length:18},(x,i)=>`<option value="${i}" ${i===n?'selected':''}>יום ${i+1}</option>`).join('')}</select></label>${U.length>1?'<button class="ghost" id="plskip" type="button">דילוג על המשחק הבא</button>':''}</div>`:''}</div>`);
  const go=()=>start(cur,U.indexOf(cur));document.getElementById('plgo').onclick=go;app.querySelectorAll('.plst.now').forEach(b=>b.onclick=go);
  const t=document.getElementById('plt');if(t)t.onchange=()=>{save(g,{day:dkey(),u:0,fin:0,n:+t.value});render()};
  const k=document.getElementById('plskip');if(k)k.onclick=()=>{d.run=Object.assign({i:U.indexOf(cur)},cur);const q=load(g);q.u=Math.max(q.u||0,d.run.i+1);if(q.u>=U.length&&!q.fin){q.fin=1;q.n++;d.newp=1}save(g,q);d.run=null;render()};
  function done(){const got=(p.n-1)%PIECES+1,pic=BGS[Math.floor((p.n-1)/PIECES)%BGS.length],fresh=d.newp;d.newp=0;
    shell(`<div class="card stage" style="text-align:center"><h2 style="margin:0">${got===PIECES?'הפאזל שלם! איזו התמדה! 🏆':'סיימת את האימון של היום! 🎉'}</h2><div class="plpz">${Array.from({length:PIECES},(x,i)=>i<got?`<i class="on${fresh&&i===got-1?' new':''}" style="background-image:url(${pic});background-position:${(i%5)*25}% ${Math.floor(i/5)*100}%"></i>`:'<i>?</i>').join('')}</div>
      <p style="font-weight:800;font-size:20px;margin:6px 0">🧩 ${got} מתוך ${PIECES} חלקים · יום אימון ${p.n}</p><p class="muted">${got===PIECES?'מחר מתחילים פאזל חדש!':'מחר מחכה כאן עוד חלק!'}</p><div class="row"><button class="btn sun" id="plbye" type="button">👋 להתראות מחר</button><button class="ghost" id="plag" type="button">🔁 להתאמן עוד פעם</button></div></div>`);
    document.getElementById('plbye').onclick=()=>go('bye');document.getElementById('plag').onclick=()=>{d.again=1;const q=load(g);q.u=0;save(g,q);render()};
    if(fresh){pzRain(['🎉','🧩','⭐','🎈']);try{SFX.fanfare()}catch(e){}}
    function go(v){window.go(v)}}
};
})();
