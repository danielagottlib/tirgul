/* "התוכי מחזיר את הכתר" - a reinforcement game that is played with a closed mouth (breathing through the nose).
   The camera looks at the child's lips: while the mouth is closed the parrot flies, when it opens everything stops,
   and when it closes the game goes on. Everything is checked on the device itself: no picture is saved or sent.
   It can see an open mouth, it can NOT feel whether the air really passes through the nose.
   Without a camera a parent can stop / continue the game with a button.
   d.game.mins = minutes of flying (default 3); d.onEnd = what to do after the end (the daily programme). */
(function(){
const LIB='https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14',MODEL='https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task';
const PIC={p3:'k2-p3.png',crown:'k2-crown.png',tree0:'k3-tree0.png',tree1:'k3-tree1.png',bush:'k3-bush1.png',flo0:'k3-flo0.png',flo1:'k3-flo1.png',hog:'k3-hog.png',loco:'k2-loco.png',wag:'k2-wag.png',thief:'pol-t2.png',thief0:'pol-t0.png',m0:'k3-m0.png',m1:'k3-m1.png',j1:'k3-j1.png',p2:'k2-p2.png',p4:'k2-p4.png',jungle:'k2-jungle.jpg',mount:'k2-mount.jpg',park:'pol-park.jpg',night:'pol-night.jpg',yard:'k2-yard.jpg'};
const BASE=Object.keys(PIC);Object.assign(PIC,{car0:'k4-car0.png',car1:'k4-car1.png',car2:'k4-car2.png',track:'k4-track.jpg',tyre:'k4-tyre.png',cup:'k4-cup.png',cap:'k4-cap.png',fire:'k4-fire.png',b0:'k4-b0.png',b1:'k4-b1.png',b2:'k4-b2.png',f0:'k2-f0.png',f1:'k2-f1.png',f2:'k2-f2.png',f3:'k2-f3.png',reef:'k4-reef.jpg',sea:'k2-sea.jpg',chest:'k4-chest.png',rok:'k4-rok.png',rock:'k4-rock.png',plan:'k4-plan.png',space:'k4-space.jpg'});
const ALT={car0:['car1','car2'],car1:['car2','car0'],car2:['car1','car0'],b0:['b1','b2'],b1:['b0','b2'],b2:['b1','b0'],f0:['f1','f2'],f1:['f2','f0'],f2:['f1','f0'],f3:['f2'],cap:['fire'],fire:['cap'],reef:['sea'],thief:['thief0'],p3:['p4','p2'],m0:['m1'],m1:['m0'],flo0:['flo1','bush'],flo1:['flo0','bush'],tree0:['tree1'],tree1:['tree0'],bush:['flo1'],mount:['jungle'],park:['mount','jungle'],night:['park','mount'],yard:['jungle']};
const STAGE=[['jungle','היער'],['mount','ההרים'],['park','הפארק'],['night','העיר בלילה']];
const CSS=`
.cmout{position:relative;margin:8px auto 0;overflow:hidden;border-radius:26px;box-shadow:0 10px 30px rgba(0,0,0,.32);background:#16324a;direction:ltr;touch-action:none;user-select:none;-webkit-user-select:none}
.cmout canvas{display:block;width:100%;height:100%;touch-action:none;cursor:grab;transition:filter .3s}.cmout.off canvas{filter:grayscale(.85) brightness(.72)}
.cmface{position:absolute;left:10px;bottom:10px;width:clamp(74px,14%,120px);aspect-ratio:1;border-radius:50%;overflow:hidden;border:5px solid #35c46a;background:#0b2233;box-shadow:0 4px 14px rgba(0,0,0,.45);transition:border-color .2s;pointer-events:none}.cmface video{width:100%;height:100%;object-fit:cover;transform:scaleX(-1);display:block}
.cmout.off .cmface{border-color:#ff5a4d;animation:cmp .7s ease-in-out infinite alternate}@keyframes cmp{to{transform:scale(1.09)}}
.cmmsg{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);direction:rtl;background:#fffdf3;border:5px solid #ffc933;border-radius:26px;padding:14px 26px;text-align:center;font-weight:800;color:#22305c;font-size:clamp(21px,3.6vw,34px);line-height:1.35;box-shadow:0 12px 34px rgba(0,0,0,.4);display:none;width:max-content;max-width:86%;pointer-events:none}.cmmsg small{display:block;font-size:.66em;font-weight:700;color:#54648c}.cmout.off .cmmsg{display:block}
.cmtop{position:absolute;left:0;right:0;top:0;display:flex;gap:10px;align-items:center;padding:10px 14px;pointer-events:none;direction:rtl}.cmpill{background:#10203acc;color:#fff;border-radius:20px;padding:4px 14px;font-weight:800;font-size:clamp(15px,2.3vw,22px);white-space:nowrap}
.cmway{flex:1;height:16px;border-radius:10px;background:#ffffffb8;position:relative;direction:ltr;box-shadow:0 2px 8px rgba(0,0,0,.25)}.cmway i{position:absolute;left:0;top:0;bottom:0;border-radius:10px;background:linear-gradient(90deg,#35c46a,#b6e04a);width:0}.cmway b{position:absolute;right:-8px;top:-11px;font-size:27px;line-height:1}
.cmcal{width:min(300px,72vw);aspect-ratio:1;border-radius:50%;overflow:hidden;margin:10px auto;border:8px solid #cfd8e3;background:#0b2233;transition:border-color .3s}.cmcal.ok{border-color:#35c46a}.cmcal video{width:100%;height:100%;object-fit:cover;transform:scaleX(-1);display:block}
.cmbar{width:min(320px,80%);height:16px;margin:10px auto;border-radius:9px;background:rgba(0,0,0,.12);overflow:hidden}.cmbar i{display:block;height:100%;width:0;background:#35c46a}
.cmhow{display:grid;gap:8px;max-width:560px;margin:10px auto;text-align:right;font-size:clamp(17px,2.4vw,20px)}.cmhow div{background:#fff;border-radius:16px;padding:9px 14px;box-shadow:0 2px 8px rgba(0,0,0,.09)}
.cmhero{width:min(520px,100%);aspect-ratio:16/7;border-radius:22px;margin:0 auto 10px;background-size:cover;background-position:center 65%;position:relative;overflow:hidden}.cmhero img{position:absolute;left:50%;top:50%;height:74%;transform:translate(-50%,-50%);animation:cmh 2.2s ease-in-out infinite alternate}@keyframes cmh{to{transform:translate(-50%,-62%) rotate(-3deg)}}
.cmstat{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:12px 0}.cmstat span{background:#fff;border-radius:16px;padding:8px 16px;font-weight:800;box-shadow:0 2px 8px rgba(0,0,0,.1)}
.cmman{margin:10px auto 0;display:block}.cmpick{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0}.cmpick .on{background:#ffe9a8;border-color:#ffc933;font-weight:800}
@media(max-width:620px){.cmtop{padding:8px;gap:7px}.cmpill{padding:3px 10px}.cmface{left:8px;bottom:8px}}`;
{const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s)}
const LIPS=window.LIPS_SVG||'🤐';
const $=id=>document.getElementById(id),med=a=>{const b=a.slice().sort((x,y)=>x-y);return b[b.length>>1]};

/* ---- pictures (a blocked picture is replaced by an allowed one) ---- */
const IMG={},pend={};
const load1=k=>pend[k]||(pend[k]=new Promise(r=>{const i=new Image();i.onload=i.onerror=()=>{if(i.naturalWidth>=20)IMG[k]=i;r()};i.src='scn/'+PIC[k]}));
const pics=K=>Promise.race([Promise.all((K||BASE).map(load1)),new Promise(r=>setTimeout(r,20000))]).then(()=>{(K||BASE).forEach(k=>{if(!IMG[k]&&ALT[k]){const a=ALT[k].find(x=>IMG[x]);if(a)IMG[k]=IMG[a]}})});

/* ---- the camera and the lips ---- */
let LM=null,lmP=null,stream=null,vid=null,mkLM=null,way=0,wb=0,camErr='';
/* three ways of looking for the face: [who does the work, 1 = it gets the pixels themselves and not the live video].
   A phone can fail in one of them and never find a face (or throw an error), so the game goes on to the next one by itself
   and the phone remembers only a way that has really seen the mouth (cam-way) */
const WAYS=[['GPU',0],['CPU',1],['GPU',1]];
const engine=()=>lmP||(lmP=(async()=>{const m=await import(LIB+'/vision_bundle.mjs'),fs=await m.FilesetResolver.forVisionTasks(LIB+'/wasm');
  const mk=mkLM=g=>m.FaceLandmarker.createFromOptions(fs,{baseOptions:{modelAssetPath:MODEL,delegate:g},runningMode:'VIDEO',numFaces:1,minFaceDetectionConfidence:.4,minFacePresenceConfidence:.35,minTrackingConfidence:.35});
  way=+store.get('cam-way')||0;if(!WAYS[way])way=0;try{LM=await mk(WAYS[way][0])}catch(e){way=1;LM=await mk('CPU')}return LM})().catch(e=>{lmP=null;throw e}));
const stopCam=()=>{try{stream&&stream.getTracks().forEach(t=>t.stop())}catch(e){}stream=null;if(vid){vid.srcObject=null;vid=null}};
const startCam=async()=>{stopCam();stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:960},height:{ideal:720}},audio:false});
  vid=document.createElement('video');vid.muted=true;vid.playsInline=true;vid.setAttribute('playsinline','');vid.autoplay=true;vid.srcObject=stream;await vid.play()};
const useWay=async i=>{if(wb)return;wb=1;try{const old=LM,n=await mkLM(WAYS[i][0]);LM=n;way=i;try{old&&old.close()}catch(e){}}finally{wb=0;fresh()}},keepWay=()=>store.set('cam-way',String(way));
let pc=null;const pixels=()=>{const k=Math.min(1,720/Math.max(vid.videoWidth,vid.videoHeight)),w=Math.round(vid.videoWidth*k),h=Math.round(vid.videoHeight*k);if(!pc)pc=document.createElement('canvas').getContext('2d',{willReadFrequently:true});if(pc.canvas.width!==w||pc.canvas.height!==h){pc.canvas.width=w;pc.canvas.height=h}pc.drawImage(vid,0,0,w,h);return pc.getImageData(0,0,w,h)};
/* a phone can freeze the camera (a call, a message, the screen going dark): a frozen picture must never count as a closed mouth.
   fresh() = a new picture came; stuck() = how long there was none, and it also wakes the camera up */
const LIVE={t:0,try:0,busy:0,n:0};const fresh=()=>{LIVE.t=LIVE.try=performance.now();LIVE.k=0},
stuck=(host,ok)=>{const now=performance.now(),d=now-LIVE.t;if(d>1200&&!document.hidden&&!LIVE.busy&&now-LIVE.try>1300){LIVE.try=now;LIVE.k=(LIVE.k||0)+1;if(LIVE.k===1){LIVE.n++;try{vid&&vid.play().catch(()=>{})}catch(e){}}
  else{LIVE.busy=1;startCam().then(()=>{if(!ok())return stopCam();const h=host();if(h)h.replaceChildren(vid);vid.play().catch(()=>{})}).catch(()=>{}).then(()=>{LIVE.busy=0;LIVE.try=performance.now()+2500})}}return d};
/* how open the mouth is, relative to the distance between the eyes: null = no face, -1 = too far away.
   Measured between the inner edges of the lips at three places; the eyes do not move when the jaw drops */
let lastT=-1,lastH=0,hx=null;
/* the clock of a frozen camera can go on, so the picture itself is checked: a living camera never gives exactly the same picture twice */
const mark=()=>{try{if(!hx){const c=document.createElement('canvas');c.width=64;c.height=48;hx=c.getContext('2d',{willReadFrequently:true});hx.imageSmoothingEnabled=false}hx.drawImage(vid,0,0,64,48);const a=hx.getImageData(0,0,64,48).data;let h=7;for(let i=0;i<a.length;i++)h=(h*31+a[i])|0;return h}catch(e){return Math.random()}};
const gap=()=>{if(!LM||!vid||vid.readyState<2)return undefined;if(vid.currentTime===lastT)return undefined;lastT=vid.currentTime;const hh=mark();if(hh===lastH)return undefined;lastH=hh;
  let r;try{r=LM.detectForVideo(WAYS[way][1]?pixels():vid,performance.now())}catch(e){camErr=String(e&&e.message||e).slice(0,50);return null}const f=r.faceLandmarks&&r.faceLandmarks[0];if(!f)return null;const w=vid.videoWidth,h=vid.videoHeight;
  /* the lips are measured flat (no depth), otherwise a small opening is swallowed */const D=(a,b,z)=>Math.hypot((f[a].x-f[b].x)*w,(f[a].y-f[b].y)*h,z?(f[a].z-f[b].z)*w:0),eye=D(33,263,1);if(eye<w*.07)return -1;
  return (D(13,14)+D(82,87)+D(312,317))/3/eye};
window.camGap=gap;
const SENS={easy:[.085,.06],mid:[.045,.03],high:[.011,.007]},sensOf=()=>{const v=store.get('cam-sens3');return SENS[v]?v:'high'};

/* ---- music that plays only while the mouth is closed ---- */
const MUS=(()=>{let ac,g,iv=0,st=0,at=0;const hz=m=>440*Math.pow(2,(m-69)/12),B=[48,55,57,52,53,48,53,55],T=[[72,0,76,79,0,76,74,0],[74,0,79,0,83,79,0,0],[76,0,81,0,84,0,83,81],[79,0,76,0,71,0,0,0],[77,0,81,84,0,81,79,0],[76,0,79,0,84,0,0,0],[77,79,81,0,79,77,76,0],[74,0,79,0,74,71,0,0]];
  const n=(f,t,d,v,ty)=>{const o=ac.createOscillator(),e=ac.createGain();o.type=ty;o.frequency.value=f;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v,t+.012);e.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(e).connect(g);o.start(t);o.stop(t+d+.03)};
  return{start(on){clearInterval(iv);iv=setInterval(()=>{if(!$('cmcv')){clearInterval(iv);if(g)g.gain.value=0;return}try{const w=on()&&!SFX.muted&&!document.hidden;if(!ac){if(!w)return;ac=new (window.AudioContext||window.webkitAudioContext)();g=ac.createGain();g.connect(ac.destination)}g.gain.setTargetAtTime(w?.42:0,ac.currentTime,.06);if(!w)return;if(ac.state!=='running')ac.resume().catch(()=>{});
    if(at<ac.currentTime)at=ac.currentTime+.06;while(at<ac.currentTime+.4){const b=(st>>3)%8,s=st%8,r=B[b];if(s%2===0)n(hz(r-(s%4?5:12)),at,.24,.15,'triangle');if(s%2)[12,16,19].forEach(q=>n(hz(r+q),at,.1,.022,'triangle'));const m=T[b][s];if(m){n(hz(m),at,.3,.09,'triangle');n(hz(m+12),at,.18,.018,'sine')}at+=.21;st++}}catch(e){}},140)}}})();

window.renderCam=function(d,shell){
  /* the other games (race car, train, fish, rocket) come from cam2.js */
  if(!window.CAM_TH){loadScriptOnce('cam2.js?v=1',()=>{if(S.data===d)render()});shell('<div class="card stage"><p class="muted" style="text-align:center">📷 ⏳</p></div>');return}
  const free=!d.game.mins,th=free?store.get('cam-th')||'':d.game.th||'',TH=CAM_TH[th]||null,need=TH?TH.need:null,STG=TH?TH.stages:STAGE,GEM=TH?TH.gem:'💎';
  const mins=+store.get('cam-min')||0,M=d.game.mins||mins||3,p=d.cm||(d.cm={ph:'intro'}),back=()=>{stopCam();d.cm=null;render()};
  const alive=()=>S.data===d&&d.cm===p&&S.view==='act';
  if(!d.cmW){d.cmW=setInterval(()=>{if(S.data!==d||S.view!=='act'){clearInterval(d.cmW);stopCam()}},700)}
  if(p.ph==='intro')return intro();if(p.ph==='cal')return calib();if(p.ph==='end')return ending();return play();

  function intro(){const sens=sensOf();pics(need);engine().catch(()=>{});
    shell(`<div class="card stage"><div class="cmhero" style="background-image:url(scn/${TH?TH.hero[0]:"k2-yard.jpg"})"><img src="scn/${TH?TH.hero[1]:"k2-p3.png"}" alt=""></div><h2 style="margin:4px 0">${TH?TH.name:"התוכי מחזיר את הכתר"}</h2>${free?`<div class="cmpick">${CAM_ROT.map(k=>`<button type="button" class="ghost${k===th?" on":""}" data-th="${k}">${k?CAM_TH[k].icon+" "+CAM_TH[k].name:"🦜 התוכי והכתר"}</button>`).join("")}</div>`:""}
      <div class="cmhow"><div>${LIPS} <b>הפה סגור ונושמים מהאף</b> – ${TH?TH.go1:"התוכי עף"}!</div><div>😮 <b>הפה נפתח</b> – הכול נעצר ומחכה.</div><div>${TH?TH.how:"👆 מזיזים את האצבע או את העכבר למעלה ולמטה, אוספים יהלומים ובורחים מענני הסערה."}</div></div>
      <div class="row"><button class="btn leaf" id="cmgo" type="button" style="font-size:24px">📷 מתחילים</button></div><p class="muted" id="cmst" style="text-align:center;min-height:1.4em;margin:6px 0"></p>
      <details style="max-width:560px;margin:0 auto;text-align:right"><summary style="cursor:pointer;font-weight:700">להורים</summary><p class="muted" style="font-size:16px">המצלמה בודקת רק אם השפתיים סגורות. שום תמונה לא נשמרת ולא נשלחת. כשהאף סתום או כשקשה לנשום ממנו – לא משחקים היום. כדאי לשבת מול האור, כשרואים את כל הפנים.</p>
      <div class="row" style="align-items:center">${d.game.mins?'':`<label>כמה דקות? <select class="txt" id="cmmin" style="width:auto">${[1,2,3,4,5].map(x=>`<option ${x===M?'selected':''}>${x}</option>`).join('')}</select></label>`}<label>רגישות <select class="txt" id="cmsens" style="width:auto"><option value="high" ${sens==='high'?'selected':''}>גבוהה (גם פתח קטן)</option><option value="mid" ${sens==='mid'?'selected':''}>רגילה</option><option value="easy" ${sens==='easy'?'selected':''}>סלחנית (רק פה פתוח ממש)</option></select></label></div>
      <div class="row"><button class="ghost" id="cmman" type="button">בלי מצלמה: ההורה עוצר בכפתור</button></div></details></div>`);
    app.querySelectorAll('[data-th]').forEach(b=>b.onclick=()=>{store.set('cam-th',b.dataset.th);SFX.pop();render()});if($('cmmin'))$('cmmin').onchange=e=>store.set('cam-min',e.target.value);$('cmsens').onchange=e=>store.set('cam-sens3',e.target.value);
    $('cmman').onclick=()=>{p.man=true;p.ph='play';pics(need).then(()=>{if(alive())render()})};
    $('cmgo').onclick=async()=>{const st=$('cmst'),b=$('cmgo');b.disabled=true;p.man=false;SFX.pop();
      try{st.textContent='מבקשים רשות למצלמה… לוחצים "אפשר"';if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw{name:'NotFoundError'};await startCam()}catch(e){if(!alive())return stopCam();b.disabled=false;const n=e&&e.name;st.textContent=n==='NotAllowedError'?'המצלמה חסומה. לוחצים על סמל המצלמה או המנעול ליד כתובת האתר, בוחרים "אפשר" ומנסים שוב.':n==='NotReadableError'?'תוכנה אחרת משתמשת במצלמה. סוגרים אותה ומנסים שוב.':'לא מצאתי מצלמה במכשיר הזה. אפשר לשחק עם כפתור להורה (למטה, ב"להורים").';return}
      if(!alive())return stopCam();st.textContent='מכינים את המשחק… בפעם הראשונה זה לוקח קצת זמן';
      try{await Promise.race([Promise.all([engine(),pics(need)]),new Promise((r,j)=>setTimeout(()=>j(new Error('slow')),90000))])}catch(e){stopCam();if(!alive())return;b.disabled=false;st.textContent='החלק שמזהה את הפה לא נטען (אולי האינטרנט איטי או שהסינון חוסם). אפשר לנסות שוב, או לשחק עם כפתור להורה (למטה, ב"להורים").';return}
      if(!alive())return stopCam();p.ph='cal';render()}}

  /* learn how this child's closed mouth looks, so that the check fits every face */
  function calib(){shell(`<div class="card stage" style="text-align:center"><h2 id="cmh">סוגרים את הפה בנעימות ונושמים מהאף ${LIPS}</h2><div class="cmcal" id="cmcal"></div><div class="cmbar"><i id="cmb"></i></div><p class="muted" id="cmst" style="min-height:1.5em">מסתכלים למצלמה ומחכים רגע</p><div class="row"><button class="ghost" id="cmbk" type="button">→ חזרה להתחלה</button></div></div>`);
    $('cmbk').onclick=back;$('cmcal').appendChild(vid);vid.play().catch(()=>{});fresh();let s=[],t0=performance.now(),step=1,O3=[],o0=0,sw=0,n0=0,tr=0,w1=0,sawF=0,f0=0,ft=0;const NEED=Math.min(.06,Math.max(.02,SENS[sensOf()][0]));
    /* never stuck: when the camera does not manage, a parent can go on without it */
    const help=()=>{if($('cmpar')||!$('cmbk'))return;const b=document.createElement('button');b.id='cmpar';b.type='button';b.className='btn leaf';b.textContent='ממשיכים בלי מצלמה: ההורה עוצר בכפתור';b.onclick=()=>{stopCam();p.man=true;p.ph='play';render()};$('cmbk').after(b)};
    /* some phones lose the whole face when the mouth is wide open. That is an opening too: first the other way of looking is tried, and if the face still disappears the game starts and a lost face stops it like an open mouth.
       step 2: the camera has to see one small opening (lips about 2 mm apart) before the game starts, because this is what the game looks for; if it does not, the phone changes to the other way of looking */
    const opened=g=>{const st=$('cmst'),pass=()=>{keepWay();p.ph='play';SFX.good();render()},go=(i,f)=>{sw=1;st.textContent='רגע, בודקים שוב…';useWay(i).catch(()=>{}).then(()=>{if(!alive()||p.ph!=='cal')return;if(f)return f();sw=2;tr++;sawF=0;O3=[];n0=0;o0=performance.now()})},now=performance.now();if(sw===1)return;if(g!==null)sawF=1;if(g===null){n0=n0||now;const was=O3.length&&O3[O3.length-1]>NEED*.6;if(now-n0>(was?500:2500)){if(!was&&!tr)return go((way+1)%3);p.lost=1;/* this way sees nothing at all: back to the one that saw the closed mouth */if(!was&&!sawF&&way!==w1)return go(w1,pass);return pass()}if(sw!==3)st.textContent=was?'פותחים קצת את הפה ומחכים רגע':'לא רואה את הפנים. מסתכלים למצלמה';return}n0=0;if(g===-1){if(now-o0<9000){st.textContent='קצת רחוק – מתקרבים';return}}else O3.push(g-p.base);if(O3.length>3)O3.shift();const v=O3.length?med(O3):0;$('cmb').style.width=Math.max(4,Math.min(100,v/NEED*100))+'%';
      if(O3.length===3&&Math.min(...O3)>NEED)return pass();
      if(now-o0>9000){if(!tr)go((way+1)%3);
        else{st.innerHTML='המצלמה עוד לא רואה את הפה נפתח. מחזיקים את הטלפון מול הפנים, מול האור, ופותחים את הפה קצת יותר.<br>';help();o0=now;sw=3}}
      else if(sw!==3)st.textContent='פותחים קצת את הפה ומחכים רגע'};
    const tick=()=>{if(!alive()||p.ph!=='cal')return;if(step===1&&performance.now()-t0>22000)help();let g;try{g=gap()}catch(e){g=null}
      if(g===undefined){if(stuck(()=>$('cmcal'),()=>alive()&&(p.ph==='cal'||p.ph==='play'))>1500)$('cmst').textContent='המצלמה נתקעה. מפעילים אותה שוב…'}
      else fresh();
      if(g!==undefined&&step===2){opened(g);if(p.ph!=='cal')return}
      else if(g!==undefined){const st=$('cmst');if(g!==null)f0=0;if(g===null||g===-1){s=[];const now=performance.now();if(g===null){f0=f0||now;if(!wb&&now-f0>(ft<3?3000:9000)){ft++;f0=0;useWay((way+1)%3).catch(()=>{})}}
          st.textContent=g!==null?'קצת רחוק – מתקרבים':wb?'רגע, בודקים שוב…':'לא רואה את הפנים. מסתכלים למצלמה, וכל הפנים בתוך העיגול'+(ft>2?' (קוד תקלה: '+(way+1)+(camErr?' '+camErr:'')+')':'');$('cmcal').className='cmcal'}
        else if(g>(performance.now()-t0>15000?.035:.02)){/* measured: closed lips .002, lips 2 mm apart .028 - so parted lips are never learned as 'closed' */s=[];st.textContent='הפה עוד קצת פתוח. סוגרים בנעימות 😊';$('cmcal').className='cmcal'}
        else{s.push(g);if(s.length>1&&Math.max(...s)-Math.min(...s)>.02)s=s.slice(-3);st.textContent='מצוין! ממשיכים ככה…';$('cmcal').className='cmcal ok'}
        $('cmb').style.width=Math.min(100,s.length/18*100)+'%';if(s.length>=18){const o=[...s].sort((a,b)=>a-b);p.base=Math.min(.03,med(s));p.noise=o[14]-o[3];SFX.good();step=2;w1=way;if($('cmpar'))$('cmpar').remove();o0=performance.now();$('cmh').textContent='ועכשיו פותחים קצת את הפה 😮';$('cmcal').className='cmcal';$('cmb').style.width='0';st.textContent='פותחים קצת את הפה ומחכים רגע'}}
      setTimeout(tick,90)};tick()}

  function play(){
    shell(`<div class="card stage"><div class="cmout" id="cmout"><canvas id="cmcv"></canvas><div class="cmtop"><span class="cmpill" id="cmg">${GEM} 0</span><div class="cmway"><i id="cmw"></i><b>${TH?TH.goal:"🏰"}</b></div><span class="cmpill">${LIPS} <span id="cms">0</span></span></div><div class="cmface" id="cmf"${p.man?' style="display:none"':''}></div><div class="cmmsg" id="cmm"></div></div>${p.man?'<button class="btn coral cmman" id="cmtog" type="button">😮 הפה נפתח – לעצור</button>':''}<div class="row" style="margin-top:8px"><button class="ghost" id="cmbk" type="button">→ חזרה להתחלה</button></div></div>`);
    $('cmbk').onclick=back;if(!p.man&&vid){$('cmf').appendChild(vid);vid.play().catch(()=>{})}
    const O=$('cmout'),cv=$('cmcv'),x=cv.getContext('2d'),PH=O.parentElement.clientWidth<600,W=PH?430:960,H=PH?600:540;
    const fit=()=>{if(!O.isConnected)return;const c=getComputedStyle(O.parentElement),w=O.parentElement.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight),k=Math.min(w/W,Math.max(300,innerHeight*(PH?.66:.7))/H);if(Math.abs((O._k||0)-k)<.003)return;O._k=k;O.style.width=W*k+'px';O.style.height=H*k+'px';const r=Math.min(2,window.devicePixelRatio||1)*k;cv.width=Math.round(W*r);cv.height=Math.round(H*r);x.setTransform(cv.width/W,0,0,cv.height/H,0,0)};
    fit();if(window.ResizeObserver)new ResizeObserver(()=>requestAnimationFrame(fit)).observe(O.parentElement);
    const G=p.G||(p.G={t:0,open:!p.man,why:'',gems:0,streak:0,best:0,opens:0,y:H*.45,ty:H*.45,X:0,ob:[],fx:[],next:{gem:1.2,cloud:5,big:8},hurt:0,mag:0,wings:0,st:0,seen:!!p.man}),TOT=M*60,SEG=TOT/STG.length;
    const px=PH?105:230;
    /* the lips: open for a moment (.2 s, .35 s when less strict) = stop, closed for .25 s = go on */
    const HI=sensOf()==='high';let [op,cl]=SENS[sensOf()];if(HI){op=Math.max(op,Math.min(.016,(p.noise||0)*2.5));cl=op*.65}let B=p.base||0,since=0,L3=[],want=null,noF=0,noW=false,wn=0,wc=0;
    const set=(open,why)=>{if(G.open===open&&G.why===why)return;if(open&&!G.open&&G.seen&&why==='mouth')G.opens++;const ch=G.open!==open;G.open=open;G.why=why;O.classList.toggle('off',open);$('cmm').innerHTML=why==='face'?'👀 לא רואים את הפנים<small>מסתכלים אל המצלמה</small>':why==='cam'?'📷 המצלמה נתקעה<small>רגע, מפעילים אותה שוב</small>':why==='far'?'👀 קצת רחוק<small>מתקרבים אל המצלמה</small>':'סוגרים את הפה<small>נושמים מהאף – '+(TH?TH.go:'וממשיכים לעוף!')+'</small>'+LIPS;
      if(open){G.streak=0;if(ch)SFX.boing&&SFX.boing()}else{G.seen=true;if(ch)SFX.whoosh&&SFX.whoosh()}};
    O.classList.toggle('off',G.open);if(G.open)$('cmm').innerHTML=LIPS+'<small>הפה סגור – ויוצאים לדרך!</small>';
    if(p.man){const b=$('cmtog');b.onclick=()=>{set(!G.open,'mouth');b.innerHTML=G.open?LIPS+' הפה סגור – ממשיכים':'😮 הפה נפתח – לעצור';b.className='btn cmman '+(G.open?'leaf':'coral')}}
    else{fresh();LIVE.n=0;const look=()=>{if(!alive()||p.ph!=='play'||!cv.isConnected)return;let g;try{g=gap()}catch(e){g=null}const now=performance.now();if(g===undefined){if(stuck(()=>$('cmf'),()=>alive()&&p.ph==='play')>1200){set(true,'cam');want=null;L3=[]}setTimeout(look,50);return}fresh();
        p.last=g;let w;if(g===null||g===-1){if(!noF){noF=now;noW=g===null&&(p.lost||want===true)}if(now-noF>(noW&&g===null?450:900)){set(true,g===-1?'far':noW&&now-noF<5000?'mouth':'face');want=null}/* no face for a long time in the middle of the game: another way of looking is tried */if(g===null&&wc<3&&now-noF>6000&&now>wn&&!wb){wn=now+6000;wc++;useWay((way+1)%3).catch(()=>{})}}else{noF=0;wc=0;/* a single picture without a face does not cancel what was seen before it *//* the middle one of the last three pictures: a single wrong measure does not stop the game */L3.push(g);if(L3.length>3)L3.shift();const v=med(L3);if(v<B)B=Math.max(Math.min(B,.003),B+(v-B)*.15);p.base=B;p.v=v-B;const o=G.open?v>B+cl:v>B+op;if(o!==want){want=o;since=now}if(now-since>(o?(HI?120:350):250))set(o,o?'mouth':'');/* a small gauge, only with the test code of the clinic */if(isTestCode(S.code)){let q=$('cmq');if(!q){q=document.createElement('div');q.id='cmq';q.style.cssText='text-align:center;font-weight:700;margin-top:6px';O.after(q)}q.textContent='מד בדיקה: פתיחה '+Math.max(0,Math.round((v-B)*1000))+' · נעצר מ־'+Math.round(op*1000)}}
        setTimeout(look,80)};look()}
    MUS.start(()=>!G.open&&p.ph==='play');
    const LM2=TH&&TH.lim?TH.lim(W,H):[70,H-70],CL=v=>Math.max(LM2[0],Math.min(LM2[1],v)),aim=e=>{const r=cv.getBoundingClientRect();G.ty=CL((e.clientY-r.top)/r.height*H+(TH&&TH.off||0))};cv.onpointerdown=e=>{if(TH&&TH.tap)TH.tap(E);try{cv.setPointerCapture(e.pointerId)}catch(_){}aim(e)};cv.onpointermove=aim;
    const key=e=>{if(!cv.isConnected){removeEventListener('keydown',key);return}if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();G.ty=CL(G.ty+(e.key==='ArrowUp'?-60:60))}if(TH&&TH.key&&(e.key===' '||e.key==='ArrowUp')){e.preventDefault();TH.key(E)}};addEventListener('keydown',key);
    const R=(a,b)=>a+Math.random()*(b-a),pop=(X,Y,t,s)=>{for(let i=0;i<(s||5);i++)G.fx.push({x:X,y:Y,vx:R(-130,130),vy:R(-170,40),t,l:.8,s:R(16,28)})};
    const img=(k,X,Y,w,o)=>{const i=IMG[k];if(!i)return;o=o||{};const h=w*i.naturalHeight/i.naturalWidth;x.save();x.translate(X,Y);if(o.r)x.rotate(o.r);x.scale(o.f||1,o.q||1);if(o.sh){x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=10;x.shadowOffsetY=6}if(o.gl){x.shadowColor=o.gl;x.shadowBlur=26}x.drawImage(i,-w/2,-h*(o.a==null?.5:o.a),w,h);x.restore()};
    const em=(t,X,Y,s,r)=>{x.save();x.translate(X,Y);if(r)x.rotate(r);x.font=s+'px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#000';x.fillText(t,0,0);x.restore()};
    /* the far picture: tiles that mirror each other, so it scrolls without a seam */
    const bg=(k,off,al)=>{const i=IMG[k];if(!i)return;const w=H*i.naturalWidth/i.naturalHeight;x.globalAlpha=al;for(let n=Math.floor(off/w);n*w-off<W;n++){x.save();x.translate(n*w-off,0);if(((n%2)+2)%2){x.translate(w,0);x.scale(-1,1)}x.drawImage(i,0,0,w+1,H);x.restore()}x.globalAlpha=1};
    const cloud=(X,Y,s,t)=>{x.save();x.translate(X,Y);x.scale(s,s);x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=12;x.shadowOffsetY=8;const g=x.createLinearGradient(0,-50,0,40);g.addColorStop(0,'#8f9bb0');g.addColorStop(1,'#4b5568');x.fillStyle=g;x.beginPath();[[-48,8,28],[-18,-16,36],[22,-12,32],[50,10,26],[0,14,34]].forEach(c=>{x.moveTo(c[0]+c[2],c[1]);x.arc(c[0],c[1],c[2],0,7)});x.fill();x.restore();if(Math.sin(t*5)>.1)em('⚡',X,Y+48*s,40*s)};
    /* what a theme of cam2.js can use */
    const lose=n=>{const l=Math.min(n,G.gems);G.gems-=l;for(let i=0;i<l;i++)G.fx.push({x:px,y:G.y-40,vx:R(-160,60),vy:R(-260,-90),g:520,t:GEM,l:1.3,s:30})},win=n=>{G.gems+=n;SFX.tick&&SFX.tick()},say=t=>G.fx.push({x:W/2,y:H*.36,vx:0,vy:-14,t,l:2.2,s:PH?28:44,txt:1}),tint=c=>{x.fillStyle=c;x.fillRect(0,0,W,H)};
    const E={G,x,W,H,PH,px,IMG,TOT,img,em,bg,pop,R,say,win,lose,tint};if(TH&&!G.init){G.init=1;TH.init(G,W,H)}
    let prev=performance.now();
    const spawn=()=>{const n=G.next,X=W+90;
      if(G.t>n.gem){n.gem=G.t+R(1.5,2.3);const y=R(95,H-130),k=Math.floor(R(3,6)),a=R(-60,60),e=Math.random()<.12?'🎁':'💎';if(e==='🎁')G.ob.push({k:'gift',x:X,y,s:54});else for(let i=0;i<k;i++)G.ob.push({k:'gem',x:X+i*58,y:Math.max(80,Math.min(H-90,y+Math.sin(i/(k-1)*Math.PI)*a)),s:38})}
      if(G.t>n.cloud&&G.t<TOT-6){const pr=G.t/TOT;n.cloud=G.t+R(3.6,5.4)-pr*1.5;G.ob.push({k:'cloud',x:X,y:R(100,H-150),s:R(.85,1.15),v:R(20,60),w:R(0,6)})}
      if(G.t>n.big&&G.t<TOT-6){n.big=G.t+R(9,13);const s=G.st;if(s===0)G.ob.push({k:'pic',p:Math.random()<.5?'tree0':'tree1',x:X+160,y:H+30,w:PH?250:330,v:40},{k:'pic',p:'hog',x:X+330,y:H-6,w:90,v:40});
        else if(s===1){G.ob.push({k:'pic',p:'loco',x:X+140,y:H-8,w:230,v:-60,f:-1});for(let i=1;i<4;i++){G.ob.push({k:'pic',p:'wag',x:X+140+i*225,y:H-8,w:220,v:-60});G.ob.push({k:'gem',x:X+140+i*225,y:H-175,s:44,v:-60})}}
        else if(s===2)G.ob.push({k:'pic',p:'flo0',x:X+80,y:H+16,w:190,v:40},{k:'pic',p:'flo1',x:X+290,y:H+16,w:190,v:40});
        else G.ob.push({k:'thief',p:'thief',x:X+80,y:H+4,w:PH?110:135,v:10})}};
    const frame=()=>{if(!alive()||p.ph!=='play'||!cv.isConnected)return;const now=performance.now(),dt=Math.min(.1,(now-prev)/1000);prev=now;
      if(!G.open&&!document.hidden&&!S.overlay){G.t+=dt;G.streak+=dt;if(G.streak>G.best)G.best=G.streak;G.wings+=dt;const sp=(PH?165:215)+G.t/TOT*50;G.X+=sp*dt*.35;G.y+=(G.ty-G.y)*Math.min(1,dt*6);if(G.hurt>0)G.hurt-=dt;if(G.mag>0)G.mag-=dt;
        const s=Math.min(STG.length-1,Math.floor(G.t/SEG));if(s!==G.st){G.st=s;G.sw=1;G.fx.push({x:W/2,y:H*.3,vx:0,vy:-14,t:STG[s][1]+'!',l:2.4,s:PH?40:56,txt:1});SFX.star&&SFX.star()}if(G.sw>0)G.sw-=dt/1.4;
        if(G.streak>=30&&!G.r30){G.r30=1;G.mag=Math.max(G.mag,6);G.fx.push({x:W/2,y:H*.4,vx:0,vy:-14,t:TH?TH.bonus:'30 שניות מהאף! כנפי קסם!',l:2.6,s:PH?27:42,txt:1});SFX.good()}if(G.streak<1)G.r30=0;
        if(TH)TH.step(E,dt,sp);else{spawn();
        G.ob=G.ob.filter(o=>{o.x-=(sp+(o.v||0))*dt;if(o.k==='cloud')o.yy=o.y+Math.sin(G.t*1.6+o.w)*34;const oy=o.yy||o.y,dx=o.x-px,dy=oy-G.y,ds=Math.hypot(dx,dy);
          if((o.k==='gem'||o.k==='gift')&&G.mag>0&&ds<260){o.x-=dx*dt*7;o.y-=dy*dt*7}
          if(o.k==='gem'&&ds<62){G.gems++;pop(o.x,oy,'✨',3);SFX.tick&&SFX.tick();return false}
          if(o.k==='gift'&&ds<72){G.mag=8;pop(o.x,oy,'🌟',9);G.fx.push({x:W/2,y:H*.4,vx:0,vy:-14,t:'כנפי קסם! 🌈',l:2,s:PH?34:46,txt:1});SFX.good();return false}
          if(o.k==='cloud'&&!(G.hurt>0)&&G.mag<=0&&Math.hypot(dx,dy*1.2)<72){G.hurt=1.6;const l=Math.min(3,G.gems);G.gems-=l;for(let i=0;i<l;i++)G.fx.push({x:px,y:G.y,vx:R(-160,60),vy:R(-220,-60),g:500,t:'💎',l:1.3,s:30});pop(px,G.y,'⚡',4);SFX.crack?SFX.crack():SFX.boing()}
          if(o.k==='thief'&&!o.hit&&Math.abs(dx)<75&&G.y>H-290){o.hit=1;o.v=-330;G.gems+=8;for(let i=0;i<8;i++)G.fx.push({x:o.x,y:H-150,vx:R(-120,120),vy:R(-320,-120),g:380,t:'💎',l:1.2,s:30});G.fx.push({x:W/2,y:H*.4,vx:0,vy:-14,t:'החזרת את היהלום! 8+',l:2,s:PH?30:44,txt:1});SFX.good()}
          return o.x>-420&&o.x<W+1500})}
        G.fx=G.fx.filter(f=>{f.l-=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;if(f.g)f.vy+=f.g*dt;return f.l>0});
        $('cmg').textContent=GEM+' '+G.gems;$('cms').textContent=Math.floor(G.streak);$('cmw').style.width=Math.min(100,G.t/TOT*100)+'%';
        if(G.t>=TOT){p.ph='end';p.stat={gems:G.gems,best:Math.round(G.best),opens:G.opens,frz:p.man?0:LIVE.n};stopCam();render();return}}
      draw();(document.hidden?setTimeout(frame,200):requestAnimationFrame(frame))};
    const draw=()=>{x.clearRect(0,0,W,H);if(TH){TH.draw(E);return fxs()}const s=STAGE[G.st][0];if(G.sw>0&&G.st>0){bg(STAGE[G.st-1][0],G.X,1);bg(s,G.X,1-Math.max(0,G.sw))}else bg(s,G.X,1);
      G.ob.filter(o=>o.k==='pic').forEach(o=>img(o.p,o.x,o.y,o.w,{a:1,sh:1,f:o.f}));
      G.ob.forEach(o=>{if(o.k==='gem')em('💎',o.x,o.y,o.s,Math.sin(G.t*3+o.x*.01)*.2);else if(o.k==='gift')em('🎁',o.x,o.y+Math.sin(G.t*4)*8,o.s);else if(o.k==='thief')img('thief',o.x,o.y-Math.abs(Math.sin(G.t*(o.hit?14:5)))*(o.hit?26:8),o.w,{a:1,sh:1});else if(o.k==='cloud')cloud(o.x,o.yy||o.y,o.s,G.t+o.w)});
      if(G.mag>0){for(let i=0;i<7;i++){x.strokeStyle=['#ff5d5d','#ffa53d','#ffe14d','#5ed66b','#4db8ff','#6d7bff','#c06bff'][i];x.lineWidth=6;x.globalAlpha=.7;x.beginPath();for(let q=0;q<=20;q++){const X=px-30-q*(PH?6:12),Y=G.y-18+i*6+Math.sin(G.wings*7-q*.4)*7*(q/20);q?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke()}x.globalAlpha=1}
      const fl=Math.sin(G.wings*9),til=Math.max(-.35,Math.min(.35,(G.ty-G.y)/260));if(!(G.hurt>0&&Math.floor(G.hurt*10)%2))img('p3',px,G.y+fl*5,PH?150:185,{r:til+(G.hurt>0?Math.sin(G.hurt*22)*.25:0),q:1+fl*.06,sh:1,gl:G.mag>0?'#ffe45c':0});
      fxs()};
    const fxs=()=>{G.fx.forEach(f=>{x.globalAlpha=Math.min(1,f.l*2);if(f.txt){x.save();x.direction='rtl';x.font='800 '+f.s+'px Heebo,Rubik,Arial,sans-serif';x.textAlign='center';x.lineWidth=8;x.strokeStyle='#22305c';x.lineJoin='round';x.strokeText(f.t,f.x,f.y);x.fillStyle='#ffe45c';x.fillText(f.t,f.x,f.y);x.restore()}else em(f.t,f.x,f.y,f.s);x.globalAlpha=1})};
    p.dbg=G;frame()}

  /* the castle: the crown falls on the baby's head, he walks around blind, and at last it reaches mother bear */
  function ending(){const s=p.stat,key='cam-best-'+S.code,old=+store.get(key)||0,rec=s.best>old;if(!p.paid){p.paid=1;if(rec)store.set(key,String(s.best));SFX.fanfare();addStar(5);try{logEv('סיום משחק',(TH?'פה סגור: '+TH.name:d.game.name)+' · '+M+' דק׳ · רצף ארוך '+s.best+' שנ׳ · הפה נפתח '+s.opens+' פעמים'+(p.man?' · בלי מצלמה':s.frz?' · המצלמה נתקעה '+s.frz+' פעמים':''),5)}catch(e){}if(S.gkey){const q=prog(),g=q.games[S.gkey]||(q.games[S.gkey]={s:0,d:0});g.d++;saveProg(q)}}
    shell(`<div class="card stage" style="text-align:center"><div class="cmout" id="cmout"><canvas id="cmcv"></canvas></div><h2 id="cmh" style="min-height:1.4em;margin:10px 0 0">${TH?"הגענו!":"הגענו לארמון!"}</h2><div class="cmstat"><span>${GEM} ${s.gems} ${TH?TH.gems:"יהלומים"}</span><span>${LIPS} ${s.best===1?"שנייה אחת":s.best+" שניות"} ברצף${rec?' – שיא חדש! 🏆':''}</span></div><div class="row">${d.onEnd?'<button class="btn leaf" id="cmnx" type="button" style="font-size:22px">ממשיכים ←</button>':'<button class="btn sun" id="cmag" type="button">🔁 עוד פעם</button>'}</div></div>`);
    if($('cmnx'))$('cmnx').onclick=()=>d.onEnd();if($('cmag'))$('cmag').onclick=()=>{d.cm=null;render()};
    const O=$('cmout'),cv=$('cmcv'),x=cv.getContext('2d'),PH=O.parentElement.clientWidth<600,W=PH?430:960,H=PH?480:540,c=getComputedStyle(O.parentElement),k=Math.min((O.parentElement.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight))/W,Math.max(260,innerHeight*.56)/H),r=Math.min(2,window.devicePixelRatio||1)*k;O.style.width=W*k+'px';O.style.height=H*k+'px';cv.width=Math.round(W*r);cv.height=Math.round(H*r);x.setTransform(cv.width/W,0,0,cv.height/H,0,0);
    const img=(n,X,Y,w,o)=>{const i=IMG[n];if(!i)return;o=o||{};const h=w*i.naturalHeight/i.naturalWidth;x.save();x.translate(X,Y);if(o.r)x.rotate(o.r);x.scale(o.f||1,o.q||1);x.shadowColor='rgba(0,0,0,.3)';x.shadowBlur=9;x.shadowOffsetY=5;x.drawImage(i,-w/2,-h,w,h);x.restore()};
    const mx=PH?115:300,jx=PH?300:600,F=H-40,L=(a,b,t)=>a+(b-a)*Math.max(0,Math.min(1,t)),N=Math.min(70,s.gems),D=Array.from({length:N},(q,i)=>({x:Math.random()*W,t:9.4+i*.06,y:F+18-Math.random()*26,r:Math.random()*2-1}));let t0=performance.now(),say='';const h=t=>{if(t!==say){say=t;const e=$('cmh');if(e)e.textContent=t}},snd={};const once=(n,f)=>{if(!snd[n]){snd[n]=1;try{f()}catch(e){}}};
    if(TH){const em=(e,X,Y,z,r)=>{x.save();x.translate(X,Y);if(r)x.rotate(r);x.font=z+'px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#000';x.fillText(e,0,0);x.restore()},cover=n=>{const b=IMG[n];if(b){const w=H*b.naturalWidth/b.naturalHeight;x.drawImage(b,(W-w)/2,0,w,H)}},Q={x,W,H,PH,F,IMG,N,img,em,cover,h,once,L};p.endQ=Q;
      const run=()=>{if(!alive()||!cv.isConnected)return;const t=(performance.now()-t0)/1000;x.clearRect(0,0,W,H);TH.end(Q,t);if(t<60)(document.hidden?setTimeout(run,200):requestAnimationFrame(run))};return run()}
    const go=()=>{if(!alive()||!cv.isConnected)return;const t=(performance.now()-t0)/1000,b=IMG.yard;x.clearRect(0,0,W,H);if(b){const w=H*b.naturalWidth/b.naturalHeight;x.drawImage(b,(W-w)/2,0,w,H)}
      const got=t>8.4,mw=PH?125:165,jw=PH?105:135,wob=t>3.4&&t<7.2,jX=wob?jx+Math.sin((t-3.4)*2.6)*70:jx,hop=got?Math.abs(Math.sin(t*6))*16:0;
      img(got?'m1':'m0',mx,F-hop,got?mw*1.42:mw);img('j1',jX,F-(got?Math.abs(Math.sin(t*7+1))*22:wob?Math.abs(Math.sin(t*9))*7:0),jw,{r:wob?Math.sin(t*8)*.12:0});
      const jh=IMG.j1?jw*IMG.j1.naturalHeight/IMG.j1.naturalWidth:160,mh=IMG.m0?mw*IMG.m0.naturalHeight/IMG.m0.naturalWidth:230;
      if(t<3){h('התוכי מביא את הכתר!');img('p3',L(-120,jx,t/2.4),L(120,190,t/2.4)+Math.sin(t*9)*6,PH?130:170)}
      else img('p2',PH?215:460,F-(got?Math.abs(Math.sin(t*5))*14:0),PH?90:125);
      if(t>=2.4&&t<8.4){let X=jX,Y=F-jh*.5,ro=wob?Math.sin(t*8)*.12:0;if(t<3.4){Y=L(210,F-jh*.5,(t-2.4)/.9);X=jx;once('w',()=>SFX.whoosh())}else once('b',()=>SFX.boing());if(t>7.2){const q=(t-7.2)/1.1;X=L(jX,mx,q);Y=L(F-jh*.5,F-mh*.86,q)-Math.sin(Math.PI*Math.min(1,q))*130;ro=q*6.28}
        img('crown',X,Y,t>7.2?L(jw*.95,mw*.6,(t-7.2)/1.1):jw*.95,{r:ro});if(t>3.4)h(t>7.2?'הופה!':'אוי! הכתר נפל על הדובי. הוא לא רואה כלום! 🙈')}
      if(got){once('f',()=>{SFX.good();setTimeout(()=>SFX.star&&SFX.star(),500)});h(t<9.6||!N?'הכתר חזר לאמא דובה! תודה! 👑':'וכל היהלומים שאספת – גשם של יהלומים! 💎')}
      D.forEach(q=>{const u=t-q.t;if(u<0)return;const y=Math.min(q.y,-30+u*u*420);x.save();x.translate(q.x,y);x.rotate(q.r);x.font='30px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('💎',0,0);x.restore()});
      if(t<60)(document.hidden?setTimeout(go,200):requestAnimationFrame(go))};go()}
};
})();
