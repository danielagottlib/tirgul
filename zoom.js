/* "שיחת וידאו" (דיבור בצלילים, adults): a video call with a character who asks, listens, gives feedback about the
   syllable-timed speech (STS) and answers. The words are in zoom-data.js, the voices in zoom-v-<topic>.js.
   What was said: the browser's speech recognition. How it was said: the loudness of the microphone - every vowel is a small
   hill, so the hills give the number of syllables, the pace and how equal the distances between them are.
   Nothing is saved or uploaded by the site. */
(function(){
const $=id=>document.getElementById(id),E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
/* on phones the microphone cannot serve the recognition and the rhythm meter together */
const MOB=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||(/Mac/.test(navigator.platform||'')&&navigator.maxTouchPoints>1);
const LIM={slow:2.7,mid:3.4,easy:4.2},WHO={a:{n:'מיכל',w:1},b:{n:'אבנר',w:0}};
const med=a=>{const b=a.slice().sort((x,y)=>x-y);return b.length?b[b.length>>1]:0};

/* ---------- rhythm ---------- */
function meter(){let sm=null,fl=-50,up=false,pk=-99,pt=0,vl=99,last=-999;const N=[];
  return{N,feed(t,db){db=Math.max(-90,db);sm=sm==null?db:sm*.55+db*.45;fl=sm<fl?fl*.8+sm*.2:Math.min(-32,fl+.006);const thr=Math.max(fl+12,-58);
    if(up){if(sm>pk){pk=sm;pt=t}else if(pk-sm>3){up=false;vl=sm;if(pk>thr&&pt-last>110){last=pt;N.push([pt,pk]);return true}}}
    else if(sm<vl)vl=sm;else if(sm-vl>3){up=true;pk=sm;pt=t}
    return false}}}
/* a rough number of syllables in Hebrew without nikud: half the letters (also right when the words were cut into pieces) */
const syls=t=>Math.round((String(t||'').match(/[א-ת]/g)||[]).length/2);
function judge(N,text,lim,span){
  const top=N.length?Math.max(...N.map(x=>x[1])):0,T=N.filter(x=>x[1]>top-24).map(x=>x[0]),te=syls(text),R={v:'unk',rate:0,even:0,T};
  if(T.length<4){if(span&&te>=5){R.rate=te/Math.max(.6,span/1000);R.v=R.rate>lim*1.12?'fast':'good'}return R}
  const iv=T.slice(1).map((t,i)=>t-T[i]),m=med(iv),cut=Math.max(700,m*2.2),run=iv.filter(x=>x<cut);
  if(run.length<3)return R;
  const m2=med(run),rate=a=>1000*a.length/a.reduce((x,y)=>x+y,0);
  /* in quick speech syllables melt together and some hills are missed: the words correct it */
  const fix=te>T.length*1.25?Math.min(1.8,te*.9/T.length):1;
  R.rate=rate(run)*fix;R.even=run.filter(x=>Math.abs(x-m2)<=m2*.35).length/run.length;
  const h=run.length>>1,r1=rate(run.slice(0,h))*fix,r2=rate(run.slice(h))*fix;
  if(run.length>=7&&r1<=lim&&r2>lim&&r2>r1*1.35)R.v='drift';
  else if(R.rate>lim)R.v='fast';
  else if(run.length>=6&&R.even<.5)R.v='uneven';
  else R.v='good';
  return R}

/* ---------- understanding ---------- */
const clean=t=>' '+String(t||'').replace(/[\u0591-\u05C7]/g,'').replace(/[^א-תa-z0-9 ]/gi,' ').replace(/\s+/g,' ').trim()+' ';
const has=(t,ks)=>{const c=clean(t),j=c.replace(/ /g,'');return ks.split('|').some(k=>{const w=k.replace(/_/g,' ');if(c.includes(w))return true;const q=k.replace(/[_ ]/g,'');return q.length>3&&j.includes(q)})};
const words=t=>clean(t).trim().split(' ').filter(Boolean).length;
function react(q,t){for(const r of q.r||[])if(has(t,r[0]))return{t:r[1],ask:!!r[2]};return q.any?{t:q.any}:null}
window.ZOOM_LAB={meter,judge,react,has,syls};

const VERD={good:['✓','הברה אחר הברה','g'],fast:['»','קצת מהיר','o'],uneven:['≈','הברות לא שוות','o'],drift:['»','הקצב מיהר בסוף','o'],unk:['·','תשובה קצרה','n']};
/* the dots of one answer: the distances are the real distances between the syllables */
const track=T=>{if(!T||T.length<2)return'';const a=T[0],L=Math.max(1,T[T.length-1]-a);return`<div class="zmtr">${T.map(t=>`<i style="right:${((t-a)/L*96+2).toFixed(1)}%"></i>`).join('')}</div>`};

let css=false;function style(){if(css)return;css=true;const s=document.createElement('style');s.textContent=`
.zmset{display:grid;gap:14px;width:100%;max-width:760px;margin:0 auto}.zmset h3{margin:4px 0 0;font-size:18px;color:#1F3A5F}
.zmwho{display:flex;gap:12px;justify-content:center}.zmwho button{border:3px solid #C9D6E5;border-radius:18px;background:#fff;padding:6px;cursor:pointer;font:inherit;font-weight:800;color:#1F3A5F;width:min(42%,170px)}
.zmwho img{width:100%;aspect-ratio:1;object-fit:cover;object-position:50% 14%;border-radius:12px;display:block}.zmset .on{border-color:#2F7FC1!important;box-shadow:0 0 0 3px #cfe5f8}
.zmtop{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}
.zmopt{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;justify-content:center;font-size:17px}.zmopt select{font-size:17px}
.zm{background:#15202e;border-radius:20px;padding:10px;width:100%;max-width:1120px;margin:0 auto;display:grid;gap:10px;color:#fff}
.zmg{display:grid;grid-template-columns:1fr 1fr;gap:10px;height:min(60dvh,560px)}
.zmt{position:relative;border-radius:14px;overflow:hidden;background:#26384d;min-height:0;border:3px solid transparent;transition:border-color .2s}.zmt.talk{border-color:#49c08a}
.zmt img.f{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 16%;opacity:0;transition:opacity .07s linear}.zmt img.f.on{opacity:1}.zmt img.f:first-child{opacity:1}
.zmface{position:absolute;inset:0;animation:zmbr 5s ease-in-out infinite;transform-origin:50% 90%}@keyframes zmbr{50%{transform:scale(1.012) translateY(-1px)}}
.zmt video{width:100%;height:100%;object-fit:cover;transform:scaleX(-1);display:block}.zmno{position:absolute;inset:0;display:grid;place-items:center;font-size:80px}
.zmn{position:absolute;right:8px;bottom:8px;background:rgba(0,0,0,.6);border-radius:8px;padding:2px 10px;font-size:15px;font-weight:700}
.zmpace{position:absolute;left:12px;top:12px;width:34px;height:34px;border-radius:50%;background:#5fb4ff;animation:zmp var(--p,.4s) ease-in-out infinite alternate;opacity:0}.zmpace.on{opacity:.95}@keyframes zmp{from{transform:scale(.45)}to{transform:scale(1)}}
.zmdots{position:absolute;right:10px;left:10px;bottom:42px;height:26px;display:flex;align-items:center;overflow:hidden;justify-content:flex-start;direction:rtl;background:rgba(0,0,0,.42);border-radius:99px;padding:0 10px}.zmdots:empty{display:none}
.zmdots i{flex:none;width:14px;height:14px;border-radius:50%;background:#7fe0b0;animation:zmin .15s}@keyframes zmin{from{transform:scale(0)}}
.zmcap{min-height:66px;background:rgba(255,255,255,.08);border-radius:12px;padding:8px 14px;font-size:clamp(18px,2vw,23px);line-height:1.4;text-align:center}.zmcap small{display:block;color:#9fd8ff;font-size:16px;min-height:1.3em}
.zmst{text-align:center;font-weight:700;font-size:17px;min-height:1.4em}.zmst.g{color:#7fe0b0}.zmst.o{color:#ffd27a}
.zmb{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.zmb button{border:0;border-radius:99px;padding:11px 18px;font:inherit;font-weight:700;font-size:16px;background:#33485f;color:#fff;cursor:pointer}.zmb button:disabled{opacity:.4}.zmb .ok{background:#2f9e77}.zmb .end{background:#d6453d}
.zmr{display:grid;gap:10px;width:100%;max-width:760px;margin:0 auto}.zmr>div{background:#fff;border:2px solid #dbe5ef;border-radius:14px;padding:10px 14px;text-align:right}.zmr b{color:#1F3A5F}.zmr em{float:left;font-style:normal;font-weight:800;border-radius:99px;padding:1px 12px;font-size:15px}.zmr em.g{background:#d9f3e6;color:#1c6b4d}.zmr em.o{background:#fdeccb;color:#7a5200}.zmr em.n{background:#eef1f5;color:#55606e}
.zmtr{position:relative;height:18px;margin-top:6px;background:#eef4fa;border-radius:99px}.zmtr i{position:absolute;top:4px;width:10px;height:10px;margin-right:-5px;border-radius:50%;background:#2F7FC1}
@media(max-width:640px){.zmg{height:min(66dvh,600px);grid-template-columns:1fr;grid-template-rows:1.15fr 1fr}.zmb button{padding:9px 13px;font-size:15px}}
@media(prefers-reduced-motion:reduce){.zmface{animation:none}}`;document.head.appendChild(s)}

window.renderZoom=function(d,shell){style();
  if(!window.ZOOM_TOPICS){loadScriptOnce('zoom-data.js?v=1',()=>{if(S.data===d)render()});shell('<div class="card stage"><p class="muted" style="text-align:center">🎥 ⏳</p></div>');return}
  const p=d.zm||(d.zm={ph:'set'}),C=ZOOM_COMMON;
  const o={who:store.get('zm-who')||'a',to:store.get('zm-to')||'m',pace:store.get('zm-pace')||'mid',fb:store.get('zm-fb')||'all'};if(!WHO[o.who])o.who='a';if(!LIM[o.pace])o.pace='mid';
  if(p.ph==='set')return setup();if(p.ph==='end')return summary();return call();

  function setup(){const T=p.t||'day';['a','b'].forEach(w=>[0,1,2].forEach(i=>{const m=new Image();m.src='scn/zm-'+w+i+'.jpg'}));
    const sel=(id,v,L)=>`<select class="txt" id="${id}" style="width:auto">${L.map(x=>`<option value="${x[0]}" ${x[0]===v?'selected':''}>${x[1]}</option>`).join('')}</select>`;
    shell(`<div class="card stage dad"><div class="dadtop"><button class="ghost" id="zmbk" type="button">→ לתפריט</button><h2 class="dadh">שיחת וידאו</h2><span></span></div>
      <p class="muted" style="text-align:center;margin:0">עונים בצלילים: כל ההברות באותו אורך, ברצף ובקצב רגוע</p>
      <div class="zmset"><h3>עם מי מדברים?</h3><div class="zmwho">${Object.keys(WHO).map(w=>`<button type="button" data-w="${w}" class="${w===o.who?'on':''}"><img src="scn/zm-${w}0.jpg" alt="">${WHO[w].n}</button>`).join('')}</div>
      <h3>על מה מדברים?</h3><div class="zmtop">${ZOOM_TOPICS.map(t=>`<button class="dadstep${t.id===T?' on':''}" data-t="${t.id}" type="button"><span class="dn">${t.icon}</span><span class="dt"><b>${t.name}</b><small>${t.sub}</small></span></button>`).join('')}</div>
      <div class="zmopt"><label>הדמות פונה אל ${sel('zmto',o.to,[['m','גבר'],['f','אישה']])}</label><label>קצב ${sel('zmpa',o.pace,[['slow','איטי מאוד'],['mid','רגוע'],['easy','כמעט רגיל']])}</label><label>פידבק ${sel('zmfb',o.fb,[['all','אחרי כל תשובה'],['need','רק כשצריך תיקון'],['none','בלי פידבק']])}</label></div>
      <div class="row"><button class="btn leaf" id="zmgo" type="button" style="font-size:24px">🎥 מתחילים שיחה</button></div><p class="muted" id="zms" style="text-align:center;min-height:1.4em;margin:0"></p>
      <p class="muted" style="font-size:15px;text-align:center;margin:0">האתר לא שומר ולא שולח את הצילום ואת הקול. הבנת המילים נעשית בשירות של הדפדפן (בכרום: גוגל).${SR?'':' <b>בדפדפן הזה אין הבנת מילים, רק מדידת קצב. כדאי לפתוח בכרום.</b>'}${MOB&&SR?' <b>בטלפון נמדדת רק מהירות משוערת. מדידה של כל הברה פועלת במחשב.</b>':''}</p></div></div>`);
    $('zmbk').onclick=()=>{d.zm=null;d.mode=null;render()};
    app.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{store.set('zm-who',b.dataset.w);render()});app.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{p.t=b.dataset.t;render()});
    $('zmto').onchange=e=>store.set('zm-to',e.target.value);$('zmpa').onchange=e=>store.set('zm-pace',e.target.value);$('zmfb').onchange=e=>store.set('zm-fb',e.target.value);
    $('zmgo').onclick=async()=>{$('zmgo').disabled=true;$('zms').textContent='מבקשים רשות למצלמה ולמיקרופון… לוחצים "אפשר"';
      /* the sound element is opened inside the click, so that phones let it speak later */
      const au=new Audio();try{au.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';au.play().catch(()=>{})}catch(e){}
      let ac=null;try{ac=new (window.AudioContext||window.webkitAudioContext)();ac.resume().catch(()=>{})}catch(e){}
      const md=navigator.mediaDevices,get=c=>md&&md.getUserMedia?md.getUserMedia(c).catch(()=>null):Promise.resolve(null);
      const vs=await get({video:{facingMode:'user',width:{ideal:960},height:{ideal:720}}}),as=MOB&&SR?null:await get({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:false}});
      const off=()=>{[vs,as].forEach(s=>s&&s.getTracks().forEach(t=>t.stop()));try{ac&&ac.close()}catch(e){}};
      if(S.data!==d||d.zm!==p||S.view!=='act')return off();
      if(!as&&!(MOB&&SR)){off();$('zmgo').disabled=false;$('zms').textContent='המיקרופון חסום או לא מחובר. לוחצים על המנעול ליד כתובת האתר, בוחרים "אפשר" למיקרופון ומנסים שוב.';return}
      $('zms').textContent='מתחברים…';p.t=p.t||'day';let went=false;const go=()=>{if(went)return;went=true;if(S.data!==d||d.zm!==p||S.view!=='act')return off();Object.assign(p,{ph:'call',vs,as,ac,au,off,i:0,log:[]});render()};
      loadScriptOnce('zoom-v-common.js?v=1',()=>loadScriptOnce('zoom-v-'+p.t+'.js?v=1',go));setTimeout(go,window._ls&&_ls['zoom-v-'+p.t+'.js?v=1']==='ok'?300:12000)}}

  function call(){const TP=ZOOM_TOPICS.find(t=>t.id===p.t)||ZOOM_TOPICS[0],W=WHO[o.who],lim=LIM[o.pace],gen=p.gen=(p.gen||0)+1;
    const alive=()=>S.data===d&&d.zm===p&&p.gen===gen&&p.ph==='call'&&S.view==='act';
    const say1=t=>t.replace(/\{([^|}]*)\|([^}]*)\}/g,(m,a,b)=>o.to==='f'?b:a).replace(/\[([^|\]]*)\|([^\]]*)\]/g,(m,a,b)=>W.w?b:a);
    const plain=t=>t.replace(/[\u0591-\u05C7]/g,''),pick=(L,k)=>L[(p[k]=(p[k]==null?Math.floor(Math.random()*L.length):p[k]+1)%L.length)];
    shell(`<div class="zm"><div class="zmg"><div class="zmt" id="zmc"><div class="zmface">${[0,1,2].map(i=>`<img class="f" src="scn/zm-${o.who}${i}.jpg" alt="">`).join('')}</div><span class="zmn">${W.n}</span></div>
      <div class="zmt" id="zmme"><div class="zmno">👤</div><span class="zmpace" id="zmpc" style="--p:${(.5/(lim*.75)).toFixed(3)}s"></span><div class="zmdots" id="zmd"></div><span class="zmn">אני</span></div></div>
      <div class="zmcap"><span id="zmq"></span><small id="zml"></small></div><div class="zmst" id="zmst"></div>
      <div class="zmb"><button class="ok" id="zmok" type="button" disabled>✓ סיימתי לענות</button><button id="zmag" type="button">🔁 שוב את השאלה</button><button id="zmsk" type="button">דילוג</button><button id="zmpb" type="button">🔵 קצב מנחה</button><button id="zmcm" type="button">📷 מצלמה</button><button class="end" id="zmend" type="button">📞 סיום</button></div></div>`);
    const st=(t,c)=>{const e=$('zmst');if(e){e.textContent=t;e.className='zmst '+(c||'')}};
    let vid=null;if(p.vs){vid=document.createElement('video');vid.muted=true;vid.autoplay=true;vid.setAttribute('playsinline','');vid.srcObject=p.vs;$('zmme').querySelector('.zmno').replaceWith(vid);vid.play().catch(()=>{})}else $('zmcm').hidden=true;
    /* the microphone: only the band of the vowels, so that ש or ס are not counted as syllables */
    let an=null,buf=null;if(p.as&&p.ac)try{const s=p.ac.createMediaStreamSource(p.as),h=p.ac.createBiquadFilter(),l=p.ac.createBiquadFilter();h.type='highpass';h.frequency.value=250;l.type='lowpass';l.frequency.value=2300;an=p.ac.createAnalyser();an.fftSize=1024;s.connect(h).connect(l).connect(an);buf=new Float32Array(1024)}catch(e){an=null}
    const db=()=>{an.getFloatTimeDomainData(buf);let q=0;for(const v of buf)q+=v*v;return 10*Math.log10(q/buf.length+1e-9)};
    let skip=null;/* a button that cuts what is happening now */
    const F=$('zmc').querySelectorAll('.f'),mouth=k=>F.forEach((f,i)=>f.classList.toggle('on',i===k));
    const T=setInterval(()=>{if(!alive()){clearInterval(T);stopAll()}},400);
    const stopAll=()=>{try{p.au.pause()}catch(e){}try{p.rec&&p.rec()}catch(e){}if(p.ph!=='call'||S.data!==d||d.zm!==p||S.view!=='act'){p.off&&p.off();p.off=null}};
    const finish=()=>{p.ph='end';stopAll();render()};
    const wait=ms=>new Promise(r=>setTimeout(r,ms));
    async function speak(raw,keep){if(!alive()||!raw)return;const t=say1(raw);$('zmq').textContent=plain(t);$('zml').textContent='';$('zmc').classList.add('talk');if(!keep)st('');
      const len=Math.max(1400,plain(t).length*95);let end=false;
      const mv=setInterval(()=>{const r=Math.random();mouth(r<.22?0:r<.62?1:2)},115);
      await new Promise(res=>{let ok=false;const fin=()=>{if(!ok){ok=true;res()}};skip=fin;const cap=setTimeout(fin,SFX.muted?len:len*2.2+4000);
        if(!SFX.muted){const a=p.au;a.onended=fin;a.onerror=()=>{femaleSay(t);setTimeout(fin,len)};a.src=ttsUrl(t);
          /* one recorded voice: for the man it is played deeper and slower */
          const rt=W.w?.95:.84;a.preservesPitch=a.webkitPreservesPitch=!!W.w;a.defaultPlaybackRate=rt;a.playbackRate=rt;a.play().then(()=>{a.playbackRate=rt}).catch(e=>{if(e&&e.name==='AbortError')return;setTimeout(fin,len)})}
        });
      clearInterval(mv);try{p.au.pause()}catch(e){}skip=null;if(!alive())return;mouth(0);$('zmc').classList.remove('talk');await wait(180)}

    /* listens to one answer: resolves {t: the words, r: rhythm} or {cmd} */
    function listen(){return new Promise(res=>{if(!alive())return res({cmd:'dead'});
      const M=meter(),t0=performance.now();let acc='',live='',last=0,first=0,over=false,rec=null,cmd=null,nudge=0,dead=!SR,tl=0;
      $('zmd').innerHTML='';$('zmme').classList.add('talk');$('zmok').disabled=false;st('🎙️ עכשיו אפשר לענות');if(p.pace!==false)$('zmpc').classList.add('on');
      const start=()=>{const r=rec=new SR();r.lang='he-IL';r.continuous=true;r.interimResults=true;
        r.onresult=e=>{let s='';for(const x of e.results){const w=x[0].transcript.trim();/* some phones send the whole sentence again in every result */s=s&&w.startsWith(s)?w:(s+' '+w).trim()}live=s;last=performance.now();if(!first)first=last;const l=$('zml');if(l&&!over)l.textContent=(acc+' '+live).trim()};
        r.onerror=e=>{if(/not-allowed|service|language|network/.test(e.error||''))dead=true};
        r.onend=()=>{acc=(acc+' '+live).trim();live='';if(!over&&!dead&&performance.now()-t0<120000)setTimeout(()=>{if(!over)try{start()}catch(e){dead=true}},120)};
        r.start()};
      if(SR)try{start()}catch(e){dead=true}
      const done=c=>{if(over)return;over=true;cmd=c||null;clearInterval(tk);$('zmok')&&($('zmok').disabled=true);skip=null;p.rec=null;
        const me=$('zmme');me&&me.classList.remove('talk');$('zmpc')&&$('zmpc').classList.remove('on');if(!cmd)st('…');try{rec&&rec.stop()}catch(e){}
        setTimeout(()=>{try{rec&&rec.abort()}catch(e){}if(cmd)return res({cmd});const t=(acc+' '+live).replace(/\s+/g,' ').trim();res({t,deaf:dead,r:judge(M.N,t,lim,an?0:Math.max(0,last-first)+350)})},cmd?0:750)};
      p.rec=()=>done('dead');skip=done;let lastN=0;
      const tk=setInterval(()=>{if(!alive())return done('dead');const n=performance.now();
        if(an&&M.feed(n,db())){const D=$('zmd'),x=document.createElement('i'),t=M.N[M.N.length-1][0];if(lastN)x.style.marginRight=Math.round(Math.max(3,Math.min(60,(t-lastN)*.09)))+'px';lastN=t;D.appendChild(x);while(D.scrollWidth>D.clientWidth+2&&D.children.length>3)D.firstChild.remove();if(M.N.length>2)tl=n}
        const act=Math.max(last,tl);
        if(act&&n-act>2700&&(last||M.N.length>3))return done();
        if(!last&&M.N.length<3&&n-t0>13000&&!nudge){nudge=1;done('quiet')}
        if(n-t0>120000)done()},20)})}

    $('zmok').onclick=()=>skip&&skip();$('zmag').onclick=()=>skip&&(p.want='again',skip('again'));$('zmsk').onclick=()=>skip&&(p.want='skip',skip('skip'));$('zmend').onclick=finish;
    $('zmpb').onclick=()=>{p.pace=p.pace===false;$('zmpc').classList.toggle('on',p.pace&&$('zmme').classList.contains('talk'));$('zmpb').style.opacity=p.pace?1:.5};if(p.pace===false)$('zmpb').style.opacity=.5;
    $('zmcm').onclick=()=>{const t=p.vs&&p.vs.getVideoTracks()[0];if(t){t.enabled=!t.enabled;$('zmcm').style.opacity=t.enabled?1:.5}};

    /* one question until its answer is finished; follow = the character's own question inside an answer */
    async function turn(Q,raw,follow){let tried=null,quiet=0,more=false;await speak(raw);
      for(;;){if(!alive())return;let a=p.want?{cmd:p.want}:await listen();if(p.want){a={cmd:p.want};p.want=null}
        if(!alive()||a.cmd==='dead')return;
        if(a.cmd==='again'){await speak(raw);continue}if(a.cmd==='skip'){return}
        if(a.cmd==='quiet'){if(quiet++<1){await speak(C.wait);continue}if(quiet<4){st('כשמוכנים – עונים, או לוחצים "דילוג"');continue}await speak(C.skip);return}
        const t=a.t,r=a.r,n=words(t);
        if(!t&&r.v==='unk'){if(quiet++<2){await speak(C.nohear);continue}await speak(C.skip);return}
        if(n<5&&has(t,'_שוב_|_מה_|לא שמעתי|לא הבנתי|עוד פעם|תחזור|תחזרי')&&!react(Q,t)?.ask&&/^\s*(אפשר |תגיד |תגידי )?(שוב|מה|לא שמעתי|לא הבנתי|עוד פעם|תחזור|תחזרי)\s*$/.test(clean(t))){await speak(C.again);await speak(raw);continue}
        if(n<6&&has(t,'לא רוצה לענות|נדלג|לדלג|שאלה אחרת|שאלה הבאה')){await speak(C.skip);return}
        const bad=/fast|uneven|drift/.test(r.v),V=VERD[r.v];st(r.v==='unk'?'':V[0]+' '+V[1],V[2]);
        p.log.push({q:plain(say1(raw)),t,r,again:!!tried});
        if(o.fb!=='none'){
          if(bad&&!tried){tried=t||' ';await speak(pick(C[r.v],'k'+r.v),1);continue}
          if(tried){if(bad)await speak(C.still,1);else if(r.v==='good')await speak(C.better,1)}
          else if(r.v==='good'&&o.fb==='all')await speak(pick(C.good,'kg'),1)}
        /* the meaning: from the clearer of the two tries */
        const tx=[t,tried||''].find(x=>x.trim()&&!follow&&react(Q,x)&&(Q.r||[]).some(k=>has(x,k[0])))||t||tried||'';
        if(!follow&&!more&&!tried&&n&&n<3&&r.v==='unk'&&p.i%2&&TP.id!=='call'&&!(react(Q,tx)||{}).ask){more=true;await speak(pick(C.more,'km'));continue}
        if(has(tx,'כואב|נפטר|בית חולים|בבית החולים|אשפוז|ניתוח')){await speak(C.pain);return}
        const R=follow?{t:pick(C.ok,'ko')}:react(Q,tx)||{t:pick(C.ok,'ko')};
        if(R.ask){await turn({r:[]},R.t,true);return}
        await speak(R.t);
        if(!follow&&Q.me&&has(tx,'_ואת_|_ואתה_|_ומה איתך_|_ואיתך_|_ואצלך_|_ומה איתכם_|_ומה שלומך_|_ומה את_|_ומה אתה_'))await speak(Q.me);
        return}}
    (async()=>{await wait(500);if(!p.hi){p.hi=true;await speak(C.hello);p.want=null;await speak(C.calm);p.want=null}
      while(alive()&&p.i<TP.qs.length){const Q=TP.qs[p.i];await turn(Q,Q.q,false);if(!alive())return;p.i++}
      if(alive()){await speak(C.bye);if(alive()){await wait(500);finish()}}})()}

  function summary(){const L=p.log||[],g=L.filter(x=>x.r.v==='good').length,m=L.filter(x=>x.r.v!=='unk').length;
    shell(`<div class="card stage dad"><h2 class="dadh">סיכום השיחה</h2><p style="text-align:center;font-size:20px;margin:0">${m?`<b>${g} מתוך ${m}</b> תשובות נאמרו הברה אחר הברה`:'השיחה הסתיימה'}</p>
      ${L.some(x=>x.r.T.length>1)?'<p class="muted" style="text-align:center;margin:0">כל נקודה היא הברה. מרווחים שווים = קצב שווה</p>':''}
      <div class="zmr">${L.map(x=>{const V=VERD[x.r.v];return`<div><em class="${V[2]}">${V[1]}</em><b>${E(x.q)}</b>${x.again?' <small>(ניסיון שני)</small>':''}<br>${x.t?E(x.t):'<span class="muted">המילים לא זוהו</span>'}${x.r.rate?` <small class="muted">· ${x.r.rate.toFixed(1)} הברות בשנייה</small>`:''}${track(x.r.T)}</div>`}).join('')}</div>
      <p class="muted" style="text-align:center;font-size:15px;margin:0">המדידה היא הערכה של המחשב, ולא במקום האוזן של קלינאית התקשורת. הסיכום לא נשמר.</p>
      <div class="row"><button class="btn leaf" id="zmnew" type="button">🎥 שיחה נוספת</button><button class="btn ghost" id="zmmn" type="button">→ לתפריט</button></div></div>`);
    $('zmnew').onclick=()=>{d.zm={ph:'set',t:p.t};render()};$('zmmn').onclick=()=>{d.zm=null;d.mode=null;render()}}
};
})();
