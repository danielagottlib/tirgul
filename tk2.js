/* "מי לקח את הכתר?" - a story game of ט/כ and ד/ג in short sentences, a personal game of its own (kind 'tkstory').
   Daniela's rules: the hard word comes first and the rest of the sentence is easy; never two hard words in one sentence; no sentence is said twice.
   The story: a cheeky parrot takes mother bear's crown. 1. jungle: he hides, four times. 2. train chase in the mountains (the train goes faster and faster,
   father bear lifts a rock off the track). 3. the crown fell into the sea and the fish find it. 4. the palace: the child drags the crown to mother's head,
   and the parrot, who only wanted a crown too, gets a small one of his own.
   State lives in d.k2 ({i: the next sentence, vo: recordings}). Pictures: scn/k2-*.jpg/png (Gemini), voices: tts-k2.js. */
(function(){
/* [front/back letters in the order of saying, what the voice says, the picture, a small hint for the rest of the sentence] */
const IT=[
 ['טכ','תֻּכִּי מִתְחַבֵּא מֵאֲחוֹרֵי עֵץ','p0','🌳'],
 ['טכ','תֻּכִּי מִתְחַבֵּא מֵאֲחוֹרֵי שִׂיחַ','p2','🌿'],
 ['טכ','תֻּכִּי מִתְחַבֵּא בֵּין הַפְּרָחִים','p1','🌺'],
 ['טכ','תֻּכִּי מִתְחַבֵּא מֵאֲחוֹרֵי אֶבֶן','p4','🪨'],
 ['כט','קַטָּר נוֹסֵעַ מַהֵר','loco','💨'],
 ['כט','קַטָּר עוֹלֶה עַל הָהָר','loco','⛰️'],
 ['גד','דֻּבִּי גָּדוֹל מֵרִים אֶבֶן','b0','🪨'],
 ['כט','קַטָּר נוֹסֵעַ לַיָּם','loco','🌊'],
 ['דג','דָּגִים רוֹאִים אוֹר','f0,f1,f2','💡'],
 ['דג','דָּג שָׂמֵחַ מְאוֹד','f1','😄'],
 ['דג','דָּג שׁוֹמֵר עַל הָאוֹצָר','f2','💰'],
 ['כט','דֻּבִּי קָטָן אוֹהֵב חָלָב','j0','🍼'],
 ['כט','כֶּתֶר עַל הָרֹאשׁ','crown','🐻']];
/* the same story with צ (game.snd='ts'): the same characters and scenes, other sentences; here the sentence is also written, with צ coloured */
const ITS=[
 ['','הַתֻּכִּי מֵצִיץ מֵהָעֵץ','p0','🌳'],
 ['','הַתֻּכִּי קָפַץ הַחוּצָה','p2','🌿'],
 ['','מָצָאנוּ תֻּכִּי צִבְעוֹנִי','p1','🌺'],
 ['','הַתֻּכִּי צוֹחֵק וּמְצַיֵּץ','p4','🎵'],
 ['','הָרַכֶּבֶת יוֹצֵאת וְצוֹפֶרֶת','loco','💨'],
 ['','רוֹצִים לְהַגִּיעַ לַקָּצֶה','loco','⛰️'],
 ['','אַבָּא דֹּב רוֹצֶה לְהַצִּיל','b0','🪨'],
 ['','הָרַכֶּבֶת רָצָה כְּמוֹ חֵץ','loco','🌊'],
 ['','הַדָּגִים צְרִיכִים קְצָת אוֹר','f0,f1,f2','💡'],
 ['','הַדָּג רוֹצֶה לִקְפֹּץ','f1','😄'],
 ['','הַדָּג מָצָא אוֹצָר','f2','💰'],
 ['','הַדֻּבִּי צָמֵא וְרוֹצֶה לִמְצֹץ','j0','🍼'],
 ['','הַתֻּכִּי מִצְטַעֵר וְרוֹצֶה חִבּוּק','p5','🤗']];
window.K2_IT=IT;window.K2_ITS=ITS;const N=IT.length,TSG=d=>!!d.game&&d.game.snd==='ts';
const tsHl=t=>t.replace(/[צץ][\u05B0-\u05BC]*/g,'<span style="color:#e0312b">$&</span>');
/* pictures; an internet filter may answer with a 1x1 white picture: then an allowed one of the same family is shown */
const ALT={},FAM=[['p0','p2','p4','p1','p5','p3'],['f1','f0','f2','f3'],['m0','m1'],['j0','j1'],['b1','m1'],['tree0','tree1'],['flo0','flo1','bush1'],['hog','j1']],BG=['jungle','mount','sea','yard'],ALL=[...new Set([...FAM.flat(),'crown','loco','wag','rock'])];
const K3={b1:'d3'};'m0 m1 j0 j1 tree0 tree1 bush1 flo0 flo1 hog'.split(' ').forEach(n=>{K3[n]=n});
const file=n=>'scn/'+(K3[n]?'k3-'+K3[n]:'k2-'+n)+(BG.includes(n)?'.jpg':'.png'),PIC=n=>file(ALT[n]||n);
let READY=false,got=0;const KEEP=[],OK={};
const one=n=>new Promise(r=>{const i=new Image();KEEP.push(i);i.onload=i.onerror=()=>{OK[n]=i.naturalWidth>=20;got++;const b=document.getElementById('k2load');if(b)b.style.width=got/(ALL.length+BG.length)*100+'%';r()};i.src=file(n)});
const ready=Promise.race([Promise.all([...ALL,...BG].map(one)),new Promise(r=>setTimeout(r,30000))]).then(()=>{FAM.forEach(f=>{const good=f.filter(n=>OK[n]);if(good.length)f.filter(n=>OK[n]===false).forEach((n,k)=>{ALT[n]=good[k%good.length]})});READY=true});
/* b0 = father bear with his arms up and the rock above his head: two pictures, one on the other */
const PICH=n=>n==='b0'?`<span class="k2duo"><img src="${PIC('rock')}" alt=""><img src="${PIC('b1')}" alt=""></span>`:`<img src="${PIC(n)}" alt="">`;
const CSS=`
.k2out{margin:8px auto 0;overflow:hidden;border-radius:26px;box-shadow:0 10px 30px rgba(0,0,0,.32);direction:ltr;position:relative;background:#16324a}
.k2v{position:absolute;left:0;top:0;transform-origin:0 0;overflow:hidden;user-select:none;-webkit-user-select:none}
.k2w{position:absolute;left:0;top:0;width:960px;height:540px;transform-origin:50% 60%}.k2c{position:absolute;left:0;top:0;width:960px;height:540px}
.k2v img{-webkit-user-drag:none;pointer-events:none;display:block}
.k2bg{position:absolute;left:0;top:0;width:960px;height:540px;background-size:100% 100%}
.k2a{position:absolute;left:0;top:0;transform-origin:50% 100%;will-change:transform}.k2duo{display:block;position:relative;aspect-ratio:306/600}.k2a>.k2duo{width:100%}.k2duo img{position:absolute!important;height:auto!important;max-width:none!important;animation:none!important;margin:0!important}.k2duo img:first-child{width:88%!important;left:6%;bottom:58%}.k2duo img:last-child{width:100%!important;left:0;bottom:0}.k2a>img{width:100%;height:auto;filter:drop-shadow(0 6px 5px rgba(0,0,0,.28))}
.k2b{position:absolute;border:0;background:none;padding:0;margin:0;cursor:pointer;z-index:30;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.k2b::before{content:'';position:absolute;left:50%;top:50%;width:74%;aspect-ratio:1;border-radius:50%;border:6px solid #fff27a;transform:translate(-50%,-50%);animation:k2ring 1.3s ease-out infinite;box-shadow:0 0 22px #fff27a}@keyframes k2ring{from{scale:.55;opacity:1}to{scale:1.3;opacity:0}}
.k2b::after{content:'👆';position:absolute;left:58%;top:58%;font-size:40px;animation:k2tap .8s ease-in-out infinite alternate;filter:drop-shadow(0 3px 3px rgba(0,0,0,.4))}@keyframes k2tap{to{translate:-9px -9px;scale:.88}}
.k2s{position:absolute;border:0;background:none;padding:0;margin:0;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}.k2s:focus{outline:none}.k2fea{position:absolute;font-size:30px;line-height:1;z-index:66;pointer-events:none;animation:k2fe 1.65s ease-in forwards}@keyframes k2fe{25%{transform:translate(22px,30px) rotate(40deg)}50%{transform:translate(-14px,62px) rotate(-30deg)}75%{transform:translate(16px,96px) rotate(30deg);opacity:1}to{transform:translate(0,130px) rotate(0);opacity:0}}
.k2x{position:absolute;line-height:1;z-index:60;pointer-events:none;animation:k2x 1.25s ease-out forwards}@keyframes k2x{to{transform:translate(var(--x),var(--y)) rotate(280deg);opacity:0}}
.k2up1{position:absolute;line-height:1;z-index:40;pointer-events:none;animation:k2u 2s ease-out forwards}@keyframes k2u{from{opacity:0;transform:scale(.4)}20%{opacity:1}to{transform:translate(var(--x),-150px) scale(1.25);opacity:0}}
.k2puff{position:absolute;width:30px;height:30px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#dfe6ee);z-index:9;pointer-events:none;animation:k2p 1.4s ease-out forwards}@keyframes k2p{from{opacity:.95}to{transform:translate(-120px,-80px) scale(3);opacity:0}}
.k2line{position:absolute;height:4px;border-radius:4px;background:linear-gradient(90deg,#fff0,#fff);opacity:.75;z-index:7;pointer-events:none;animation:k2l .45s linear forwards}@keyframes k2l{from{transform:translateX(1000px)}to{transform:translateX(-500px)}}
.k2help{margin:8px 0 2px;text-align:center;font-size:clamp(17px,2.6vw,22px);font-weight:700;min-height:1.5em}
.k2gems{display:flex;justify-content:center;gap:4px;flex-wrap:wrap;margin:8px 0 0}.k2gems i{font-style:normal;font-size:clamp(15px,3.6vw,22px);filter:grayscale(1);opacity:.3;transition:.4s}.k2gems i.on{filter:none;opacity:1}.k2gems i.new{animation:k2g .7s}@keyframes k2g{50%{transform:scale(2.1) rotate(18deg)}}
.k2dark{position:absolute;inset:0;background:radial-gradient(circle at 50% 40%,#0b4a9040,#06306699);z-index:20;transition:opacity 1.6s;pointer-events:none}
.k2ray{position:absolute;top:-60px;width:120px;height:660px;background:linear-gradient(#fffbd0cc,#fffbd000);transform-origin:50% 0;z-index:3;pointer-events:none;filter:blur(14px);animation:k2ry 4s ease-in-out infinite alternate}@keyframes k2ry{from{rotate:-7deg;opacity:.35}to{rotate:7deg;opacity:.85}}
.k2speed{position:absolute;left:50%;top:14px;transform:translateX(-50%);z-index:50;background:#10203acc;color:#fff;border-radius:20px;padding:5px 18px;font-weight:800;font-size:24px;direction:rtl;white-space:nowrap}
.k2drag{cursor:grab;touch-action:none;z-index:45;animation:none}.k2drag.now{cursor:grabbing}.k2drag>img{filter:drop-shadow(0 0 14px #ffe45c) drop-shadow(0 0 5px #fff)!important}
.k2aim{position:absolute;width:130px;height:86px;border-radius:50%;border:5px dashed #ffe45c;transform:translate(-50%,-50%);z-index:44;animation:k2aim .8s ease-in-out infinite alternate;pointer-events:none}@keyframes k2aim{to{scale:1.14;box-shadow:0 0 30px #ffe45c}}
.k2say .tkpic{height:min(35vh,300px)!important;width:auto!important;gap:0}.k2say .tkpic .k2duo{height:100%;animation:k2pop 1.8s ease-in-out infinite}.k2say .tkpic img{height:100%;width:auto;max-width:86%;object-fit:contain;animation:k2pop 1.8s ease-in-out infinite}.k2say .tkpic.three img{height:56%;max-width:40%;margin:0 -2%}.k2say .tkpic.three img:nth-child(2){margin-top:26%}@keyframes k2pop{50%{transform:translateY(-4%) rotate(1.6deg)}}
.k2txt{font-size:clamp(27px,5.4vw,44px);font-weight:800;line-height:1.5;color:#22305c;text-align:center;text-wrap:balance;margin:0 0 10px}
.k2card{display:flex;align-items:center;justify-content:center;gap:18px;width:100%;border:4px solid #fff;border-radius:28px;margin:0 0 18px;padding:10px 18px;min-height:150px;cursor:pointer;font:inherit;font-weight:800;font-size:clamp(22px,3.4vw,34px);color:#fff;text-shadow:0 2px 6px rgba(0,0,0,.75);background-size:cover;background-position:center 60%;box-shadow:0 10px 24px rgba(0,0,0,.3)}.k2card img{height:140px;width:auto;filter:drop-shadow(0 5px 6px rgba(0,0,0,.4))}.k2card small{display:block;font-size:.58em}
.k2mine{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:0 0 12px}.k2mine button{border:3px solid #ffc933;border-radius:18px;background:#fff;width:76px;height:76px;padding:6px;cursor:pointer;position:relative}.k2mine .k2duo{height:100%;margin:0 auto}.k2mine img{width:100%;height:100%;object-fit:contain}.k2mine span{position:absolute;right:2px;bottom:0;font-size:22px}.k2mine button.on{background:#fff1b8;animation:pzwob .4s infinite}
@media(max-width:620px){.k2top{flex-wrap:nowrap!important;gap:6px!important}.k2top .btn{font-size:15px!important;padding:9px 10px!important;min-height:0!important;flex:1;white-space:nowrap}.k2card{min-height:112px;gap:8px}.k2card img{height:96px}}`;
{const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s)}
/* the big picture button in the games' menu */
window.k2Card=()=>`<button class="k2card" id="k2card" type="button" style="background-image:linear-gradient(#0003,#0005),url(${file('jungle')})"><img src="${file('p3')}" alt=""><span>מי לקח את הכתר?<small>🚂 מרדף, ים, ארמון והפתעה בסוף</small></span></button>`;
window.k2Start=d=>{d.k2={i:0,vo:{},busy:false,end:false}};

/* light adventure music made in the page; silent while the child listens, speaks or records */
const MUS=(()=>{let ac,g,iv=0,step=0,at=0;const off=()=>store.get('k2mus')==='1',hz=m=>440*Math.pow(2,(m-69)/12);
  const BASS=[45,45,48,43,45,45,41,43],TUNE=[[69,0,72,74,76,0,74,72],[69,0,64,0,67,69,0,0],[72,0,76,77,79,0,77,76],[74,0,71,0,67,0,71,0],[69,0,72,74,76,0,81,79],[76,0,74,0,72,69,0,0],[77,0,76,74,72,0,74,76],[74,72,71,74,79,0,83,0]];
  const on=()=>!!document.getElementById('k2v')&&S.data&&S.data.k2&&!off()&&!SFX.muted&&!S.overlay&&!S.data.k2.quiet&&!document.hidden&&!REC.stream&&!REC.stopNow;
  const n=(f,t,d,v,type)=>{const o=ac.createOscillator(),e=ac.createGain();o.type=type;o.frequency.value=f;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v,t+.012);e.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(e).connect(g);o.start(t);o.stop(t+d+.03)};
  const tick=()=>{if(!document.getElementById('k2v')){clearInterval(iv);iv=0;if(g)g.gain.value=0;return}
    try{const w=on();if(!ac){if(!w)return;ac=new (window.AudioContext||window.webkitAudioContext)();g=ac.createGain();g.connect(ac.destination)}g.gain.setTargetAtTime(w?.5:0,ac.currentTime,.05);if(!w)return;if(ac.state!=='running')ac.resume().catch(()=>{});
      if(at<ac.currentTime)at=ac.currentTime+.06;while(at<ac.currentTime+.4){const b=Math.floor(step/8)%8,s=step%8,r=BASS[b];if(s%2===0)n(hz(r+(s%4?7:0)),at,.2,.16,'triangle');if(s%2)[12,b===0||b===1||b===4||b===5?15:16,19].forEach(q=>n(hz(r+q),at,.09,.03,'square'));
        const m=TUNE[b][s];if(m){n(hz(m),at,.26,.085,'triangle');n(hz(m+12),at,.16,.022,'square')}if(s%4===0){const o=ac.createOscillator(),e=ac.createGain();o.frequency.setValueAtTime(140,at);o.frequency.exponentialRampToValueAtTime(45,at+.1);e.gain.setValueAtTime(.3,at);e.gain.exponentialRampToValueAtTime(.001,at+.15);o.connect(e).connect(g);o.start(at);o.stop(at+.17)}
        at+=S.data.k2.fast?.17:.205;step++}}catch(e){}};
  return{start(){if(!iv)iv=setInterval(tick,140)},flip(){store.set('k2mus',off()?'1':'0');tick()},label:()=>off()?'🔇 מוזיקה כבויה':'🎵 מוזיקה פועלת'}})();

window.renderK2=function(d,shell){
  const p=d.k2,ts=TSG(d),IT=ts?ITS:K2_IT;loadScriptOnce(ts?'tts-ts.js?v=1':'tts-k2.js?v=1',()=>{});
  if(!READY){shell(`<div class="card stage" style="text-align:center"><p style="font-size:54px;margin:20px 0 6px">🦜👑</p><p style="font-size:22px;margin:0 0 14px">הסיפור מתחיל עוד רגע…</p><div style="width:min(320px,80%);height:16px;margin:0 auto 24px;border-radius:9px;background:rgba(0,0,0,.12);overflow:hidden"><div id="k2load" style="height:100%;width:${got/(ALL.length+BG.length)*100}%;background:#ffb52e;transition:width .3s"></div></div></div>`);ready.then(()=>{if(S.data===d&&d.k2===p)render()});return}
  shell(`<div class="card stage"><div class="row k2top" style="justify-content:space-between;margin:0"><button class="btn ghost" id="k2back" type="button">→ חזרה להתחלה</button><button class="btn ghost" id="k2mus" type="button">${MUS.label()}</button></div><div class="k2gems" id="k2gems">${IT.map((x,i)=>`<i class="${i<p.i?'on':''}">💎</i>`).join('')}</div><p class="k2help" id="k2help"></p><div class="k2out" id="k2out"><div class="k2v" id="k2v"></div></div><div class="tkfoot" id="k2foot"></div></div>`);
  const $=id=>document.getElementById(id),O=$('k2out'),V=$('k2v'),PH=O.parentElement.clientWidth<600,VW=PH?430:960,VH=540;V.style.width=VW+'px';V.style.height=VH+'px';
  const fit=()=>{if(!O.isConnected)return;const c=getComputedStyle(O.parentElement),w=O.parentElement.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight),k=Math.min(w/VW,Math.max(300,innerHeight*.7)/VH);if(Math.abs((O._k||0)-k)<.002)return;O._k=k;O.style.width=VW*k+'px';O.style.height=VH*k+'px';V.style.transform=`scale(${k})`};
  fit();if(window.ResizeObserver)new ResizeObserver(()=>requestAnimationFrame(fit)).observe(O.parentElement);
  const live=()=>S.data===d&&d.k2===p&&V.isConnected,later=(f,ms)=>TIMERS.push(setTimeout(()=>{if(live())f()},ms)),wait=ms=>new Promise(r=>later(r,ms));
  const anim=(ms,f,e)=>new Promise(r=>{const t0=performance.now(),go=()=>{if(!live())return;const t=Math.min(1,(performance.now()-t0)/ms);f(e?e(t):t);if(t<1)(document.hidden?setTimeout(go,60):requestAnimationFrame(go));else r()};go()});
  const io=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,inq=t=>t*t,outq=t=>1-(1-t)*(1-t),back=t=>1+2.7*Math.pow(t-1,3)+1.7*Math.pow(t-1,2);
  const help=t=>{const e=$('k2help');if(e)e.textContent=t};
  $('k2back').onclick=()=>{if(S.overlay)return;d.k2=null;render()};$('k2mus').onclick=()=>{MUS.flip();$('k2mus').textContent=MUS.label()};MUS.start();
  /* C = the camera (moves sideways on a phone), W = the scene */
  let C,W,cx=0;
  const scene=bg=>{V.innerHTML='<div class="k2c"><div class="k2w"></div></div>';C=V.firstChild;W=C.firstChild;cx=PH?265:0;C.style.transform=`translateX(${-cx}px)`;if(bg){const b=document.createElement('div');b.className='k2bg';b.style.backgroundImage=`url(${file(bg)})`;W.appendChild(b)}};
  const look=(x,ms)=>{if(!PH)return Promise.resolve();const a=cx,z=Math.max(0,Math.min(960-VW,x-VW/2));if(!ms){cx=z;C.style.transform=`translateX(${-cx}px)`;return Promise.resolve()}return anim(ms,t=>{cx=a+(z-a)*t;C.style.transform=`translateX(${-cx}px)`},io)};
  /* an actor: x,y = where the feet are */
  const act=(n,w,x,y,z,o)=>{const e=document.createElement('div');e.className='k2a';e.style.cssText=`width:${w}px;z-index:${z||6}`;e.innerHTML=PICH(n);W.appendChild(e);const a=Object.assign({e,w,x,y,r:0,s:1,q:1,f:1},o||{});a.put=()=>{e.style.transform=`translate(${a.x}px,${a.y}px) translate(-50%,-100%) rotate(${a.r}deg) scale(${a.s*a.f/Math.sqrt(a.q)},${a.s*a.q})`};a.pic=m=>{const x=document.createElement("div");x.innerHTML=PICH(m);e.replaceChild(x.firstChild,e.firstChild)};
    a.to=(q,ms,ez,arc)=>{const b={};for(const k in q)b[k]=a[k];return anim(ms,t=>{for(const k in q)a[k]=b[k]+(q[k]-b[k])*t;const y=a.y;if(arc)a.y=y-arc*Math.sin(Math.PI*t);a.put();a.y=y},ez||io)};
    a.hop=async(n,h,ms)=>{for(let i=0;i<n;i++)await anim(ms||340,t=>{const y=a.y;a.y=y-h*Math.sin(Math.PI*t);a.q=1+.1*Math.sin(Math.PI*2*t);a.put();a.y=y});a.q=1;a.put()};a.off=()=>e.remove();a.put();return a};
  const X=(cls,css,txt)=>{const e=document.createElement('div');e.className=cls;e.style.cssText=css;if(txt)e.textContent=txt;W.appendChild(e);return e};
  const bits=(x,y,list,n,sz)=>{for(let i=0;i<n;i++){const a=Math.random()*6.283,r=60+Math.random()*150,e=X('k2x',`left:${x}px;top:${y}px;font-size:${sz||30}px`,list[i%list.length]);e.style.setProperty('--x',Math.cos(a)*r+'px');e.style.setProperty('--y',Math.sin(a)*r+'px');setTimeout(()=>e.remove(),1300)}};
  const rise=(x,y,list,n,ms)=>{for(let i=0;i<n;i++)later(()=>{const e=X('k2up1',`left:${x+Math.random()*90-45}px;top:${y+Math.random()*30-15}px;font-size:${24+Math.random()*18}px`,list[i%list.length]);e.style.setProperty('--x',Math.random()*80-40+'px');setTimeout(()=>e.remove(),2050)},i*(ms||150))};
  /* the place to tap: a glowing ring with a finger; resolves on the tap */
  const tap=(x,y,w,h)=>new Promise(r=>{const b=document.createElement('button');b.type='button';b.className='k2b';b.setAttribute('aria-label','לוחצים כאן');b.style.cssText=`left:${x-w/2}px;top:${y-h/2}px;width:${w}px;height:${h}px`;W.appendChild(b);b.onclick=()=>{if(S.overlay)return;b.remove();SFX.pop();r()}});
  const LET=c=>`<span class="tklet" dir="rtl">${[...c].map(l=>`<b class="${'טד'.includes(l)?'f':'b'}">${l==="כ"?"כּ":l}</b>`).join('')}</span>`;
  /* the speaking step: the sentence is heard at once (and again with the button), then the child says it */
  const speak=()=>new Promise(res=>{const i=p.i,[c,say,im,hint]=IT[i],L=im.split(','),ov=document.createElement('div');ov.className='overlay';
    ov.innerHTML=`<div class="card stage pop-in tksay k2say"><p class="muted" style="margin:0 0 4px;font-size:19px">שומעים – ואז אומרים</p><div class="tkpic${L.length>1?' three':''}">${L.map(n=>PICH(n)).join('')}</div>${ts?`<div class="k2txt" dir="rtl">${tsHl(say)}</div>`:`<div class="tksen">${LET(c)}<i>＋</i><span>${hint}</span></div>`}<button class="tkear" type="button">🔊 שומעים שוב</button><div id="k2rec"></div></div>`;
    document.body.appendChild(ov);S.overlay=true;const host=ov.querySelector('#k2rec'),ear=ov.querySelector('.tkear'),hear=()=>{if(host.querySelector('#recMsg,.ears'))return;saySyl(say);ear.classList.add('say');setTimeout(()=>ear.classList.remove('say'),2200)};
    ear.onclick=hear;const pic=ov.querySelector('.tkpic');pic.style.cursor='pointer';pic.onclick=hear;setTimeout(()=>{if(ov.isConnected)hear()},180);
    new MutationObserver(()=>{if(host.querySelector('#recMsg,.ears')){ear.style.visibility='hidden';try{if(window._sylA)window._sylA.pause()}catch(e){}}}).observe(host,{childList:true});
    const fin=()=>{ov.remove();S.overlay=false;if(!live())return;addStar();p.i=i+1;const g=$('k2gems').children[i];if(g)g.className='on new';res()};
    if(REC.state==='no'){host.innerHTML='<button class="btn leaf" type="button">⭐ אמרתי!</button>';host.firstChild.onclick=fin}else recStep(host,fin,{onBlob:b=>{if(b&&b.size)p.vo[i]=b}})});
  const cut=async()=>{const f=document.createElement('div');f.style.cssText='position:absolute;inset:0;background:#fff;z-index:99;opacity:0;transition:opacity .35s';V.appendChild(f);await wait(20);f.style.opacity=1;await wait(380)};

  /* ---------- the beginning: the crown is taken ---------- */
  async function intro(){scene('yard');help('אמא דובה מחכה למסיבה בארמון…');const m=act('m1',178,480,452,6),j=act('j1',98,640,474,7);look(520);m.hop(3,10,420);j.hop(5,22,300);await wait(1700);
    const b=act('p2',150,-90,210,9);SFX.whoosh();help('אוי! מי זה בא?');look(400,700);await b.to({x:350,y:250},1300,io,40);await b.hop(2,16,260);
    help('הוא לקח את הכתר!');b.pic('p3');SFX.boing();await b.to({x:470,y:210},420);m.pic('m0');m.w=124;m.e.style.width='124px';m.put();bits(480,180,['😮','💥','⭐'],12,30);SFX.crack();j.r=0;look(620,900);await b.to({x:1080,y:90,s:.9},1500,inq,30);help('חייבים למצוא אותו! 🔍');m.hop(3,12,300);await wait(1300);await cut()}

  /* ---------- 1. the jungle: real hide and seek, four different kinds; nothing points at him ----------
     trees: many trees rustle, only his drops a feather, and he escapes once; bushes: he pops up for a moment, and so do others - quick catching;
     flowers: he runs under them, the eyes follow the moving flowers; rocks: the rocks change places. When it is too hard it becomes a little easier. */
  const rnd=n=>Math.floor(Math.random()*n),other=(n,x)=>{let r;do{r=rnd(n)}while(r===x);return r};
  const LAY={tree:[[[110,430,235],[330,405,195],[620,405,195],[850,430,235],[480,528,235]],[[335,405,140],[480,390,135],[625,405,140],[405,530,185],[560,530,185]]],
    bush:[[[140,425,190],[480,405,170],[820,425,190],[300,525,225],[665,525,225]],[[338,410,135],[480,395,130],[622,410,135],[398,522,172],[566,522,172]]],
    flo:[[[120,425,165],[365,405,150],[600,405,150],[845,425,165],[240,528,210],[485,525,200],[730,528,210]],[[336,405,130],[480,392,128],[624,405,130],[340,525,142],[480,525,142],[620,525,142]]],
    rock:[[[230,455,175],[480,455,175],[730,455,175]],[[333,430,122],[480,430,122],[627,430,122]]]},
    KIND=['tree','bush','flo','rock'],PP=['p0','p2','p0','p4'];
  function spots(kind){const pics={tree:['tree0','tree1'],bush:['bush1'],flo:['flo0','flo1'],rock:['rock']}[kind],R={tree:1,bush:.825,flo:.8,rock:.845}[kind],G={hit:null};
    G.L=LAY[kind][PH?1:0].map(([x,y,w],i)=>{const z=10+2*Math.round(y/20),s={a:act(pics[i%pics.length],w,x,y,z,{f:i%4>1?-1:1}),x,y,w,h:w*R,z,sd:i%2?-1:1};
      const b=s.b=document.createElement('button');b.type='button';b.className='k2s';b.setAttribute('aria-label','מחפשים כאן');s.fix=()=>{b.style.cssText=`left:${s.x-w*.46}px;top:${s.y-s.h*1.22}px;width:${w*.92}px;height:${s.h*1.22}px;z-index:${70+Math.round(s.y/20)}`};s.fix();W.appendChild(b);b.onclick=()=>{if(!S.overlay&&G.hit)G.hit(i)};return s});
    G.shake=(s,ms,big)=>{const n=s.busy=(s.busy||0)+1;return anim(ms||520,t=>{if(s.busy!==n)return;s.a.r=Math.sin(t*19)*(big||3.4)*(1-t);s.a.put()})};
    /* somebody behind the thing: comes out (from the side of a tree, above everything else) and goes back */
    G.who=(s,n)=>act(n,s.w*(kind==='tree'?.36:.47),s.x,s.y-4,s.z-1,{s:.7});
    G.out=(s,c,ms)=>kind==='tree'?c.to({x:s.x+s.sd*s.w*.25,r:s.sd*9,s:1},ms||300,back):c.to({y:s.y-s.h*.66,s:1},ms||300,back);
    G.in=(s,c,ms)=>c.to(kind==='tree'?{x:s.x,r:0,s:.6}:{y:s.y-4,s:.7},ms||240,inq).then(()=>c.off());
    G.wrong=async i=>{const s=G.L[i],n=Math.random()<.65?'hog':'j1';SFX.boing();help(n==='hog'?'זה לא הוא! זה קיפוד! 🦔':'זה לא הוא! זה דובי תינוק! 😂');G.shake(s,500,5);const c=G.who(s,n);await G.out(s,c);bits(s.x,s.y-s.h*.8,['🦋','🍃'],6,26);await wait(750);await G.in(s,c)};
    G.pick=()=>new Promise(r=>{G.hit=i=>{G.hit=null;r(i)}});G.end=()=>{G.hit=null;G.L.forEach(s=>s.b.remove())};
    return G}
  const SEEK={
    async tree(G){const n=G.L.length;let at=rnd(n),found=0,on=true,quiet=0;
      (async()=>{let last=-1;await wait(500);while(on&&live()){if(G.hit){quiet++;const i=Math.random()<.42?at:other(n,last);last=i;const s=G.L[i];G.shake(s);
          if(i===at){const f=X('k2fea',`left:${s.x+rnd(50)-25}px;top:${s.y-s.h*.6}px`,'🪶');setTimeout(()=>f.remove(),1700);
            if(quiet>9){quiet=5;const c=G.who(s,'p0');G.out(s,c,350).then(()=>wait(350)).then(()=>G.in(s,c))}}
          else if(Math.random()<.6)bits(s.x,s.y-s.h*.7,['🍃'],3,22)}await wait(850)}})();
      help('הוא מאחורי אחד העצים… ממי נופלת נוצה? 🪶');
      for(;;){const i=await G.pick(),s=G.L[i];if(i!==at){await G.wrong(i);help('מחפשים נוצה שנופלת… 🪶');continue}
        quiet=0;const c=G.who(s,'p4');SFX.crack();await G.out(s,c);bits(s.x,s.y-s.h*.5,['🪶','🍃','❗'],9,26);if(++found>1){on=false;return [s,c]}
        help('הוא בורח! לאן הוא עף?');c.off();const b=act('p3',s.w*.5,s.x,s.y,90,{f:s.x>480?-1:1});SFX.whoosh();await b.to({x:480,y:-10,s:.6},620,inq);b.off();at=other(n,at);await wait(350);help('הוא התחבא שוב! ממי נופלת נוצה? 🪶')}},
    async bush(G){const n=G.L.length;let hits=0,miss=0,last=-1,cur=null;G.hit=i=>{const s=G.L[i];if(cur&&cur.i===i&&!cur.hit){cur.hit=true;return}SFX.pop();G.shake(s,360)};
      help('הוא מציץ לרגע – תפסו אותו מהר! ⚡');await wait(500);
      for(;;){const i=last=other(n,last),s=G.L[i],par=Math.random()<.6,c=G.who(s,par?(hits%2?'p2':'p0'):Math.random()<.6?'hog':'j1');G.shake(s,400);cur={i,hit:false};await G.out(s,c,240);
        const till=performance.now()+(par?620+Math.min(5,miss)*170:620);while(performance.now()<till&&!cur.hit)await wait(40);
        const hit=cur.hit;cur=null;
        if(hit&&par){hits++;SFX.crack();bits(s.x,s.y-s.h,['🪶','⭐'],9,28);if(hits>2)return [s,c];help(hits===1?'כמעט! הוא החליק! עוד פעמיים!':'איזה זריז! עוד פעם אחת!');c.pic('p4');await wait(420)}
        else if(hit){SFX.boing();help('אופס, זה לא הוא! 😂');await c.hop(1,14,260)}else if(par)miss++;
        await G.in(s,c,200);await wait(120+rnd(380))}},
    async flo(G){const n=G.L.length;let at=rnd(n),found=0,slow=0;const b=act('p3',G.L[0].w*.6,-80,120,90);await wait(300);SFX.whoosh();await b.to({x:G.L[at].x,y:G.L[at].y-G.L[at].h*.3,s:.7},1000,io,50);b.off();
      const run=async k=>{help('הוא רץ מתחת לפרחים! עקבו בעיניים 👀');await wait(350);let was=-1;for(let q=0;q<k;q++){const s=G.L[at];G.shake(s,430,8);SFX.pop();bits(s.x,s.y-s.h*.6,['🌼','🍃'],3,20);await wait(Math.max(230,430-found*110+slow*110));if(q<k-1){let z;do{z=other(n,at)}while(z===was);was=at;at=z}}await wait(250);help('איפה הוא עצר?')};
      await run(5);for(;;){const i=await G.pick(),s=G.L[i];if(i!==at){slow++;await G.wrong(i);await run(3);if(slow>2){const z=G.L[at],h=G.who(z,"p0");await G.out(z,h,260);await wait(200);await G.in(z,h)}continue}
        const c=G.who(s,found?'p1':'p4');await G.out(s,c);SFX.crack();bits(s.x,s.y-s.h,['🌸','🪶','⭐'],10,26);if(++found>1)return [s,c];await wait(450);await G.in(s,c);help('הוא ממשיך לרוץ – עכשיו יותר מהר!');await wait(600);await run(6)}},
    async rock(G){const L=G.L;let at=1,round=0;const mix=async(k,ms)=>{help('האבנים מתחלפות! לא מאבדים אותו! 👀');for(let q=0;q<k;q++){const i=rnd(3),j=other(3,i),a=L[i],b=L[j],t=Math.max(230,ms-q*35);SFX.whoosh();const x=a.x;a.x=b.x;b.x=x;await Promise.all([a.a.to({x:a.x},t,io,46),b.a.to({x:b.x},t,io,-34)])}L.forEach(s=>s.fix());await wait(150);help('מתחת לאיזו אבן הוא נמצא?')};
      const show=async()=>{const s=L[at],c=G.who(s,'p2');help('הנה הוא! מסתכלים טוב…');SFX.pop();await G.out(s,c,380);await wait(900);await G.in(s,c,300)};
      await wait(300);await show();await mix(6,520);for(;;){const i=await G.pick();if(i!==at){round++;await G.wrong(i);await show();await mix(Math.max(3,5-round),560);continue}const s=L[i],c=G.who(s,'p4');await G.out(s,c);SFX.crack();bits(s.x,s.y-s.h,['🪶','⭐','❗'],10,28);return [s,c]}}};
  async function jungle(){for(let k=p.i;k<4;k++){scene('jungle');const G=spots(KIND[k]);if(k===0){help('ששש… התוכי מתחבא בג׳ונגל!');await wait(900)}
      const [s,c]=await SEEK[KIND[k]](G);G.end();help('מצאנו אותו! 🎉');SFX.star();await wait(650);await speak();SFX.boing();c.off();
      /* he jumps out, big and surprised, does something funny and flies away */
      const b=act(PP[k],108,s.x,s.y,90);bits(s.x,s.y-60,['🍃','🌿','⭐'],14,28);await b.to({x:480+(s.x-480)*.3,y:470,s:2.1},650,back,60);
      if(k===0){b.pic('p4');SFX.crack();await b.hop(3,26,260)}else if(k===1){b.pic('p2');rise(b.x,b.y-230,['👋','😄'],5);await b.hop(3,14,320)}
      else if(k===2){b.pic('p1');rise(b.x+40,b.y-210,['💤'],5,260);await b.to({r:4},700);await b.to({r:-4},700);SFX.boing();b.r=0;b.pic('p4');await b.hop(1,40,320)}else{b.pic('p4');for(let q=0;q<3;q++){SFX.pop();bits(b.x,b.y-200,['🎵','🎶','❗'],5,30);await b.hop(1,24,280)}}
      b.pic('p3');SFX.whoosh();b.f=k%2?-1:1;await b.to({x:b.x+(k%2?-1:1)*760,y:120,s:1.2},1100,inq,40);b.off();SFX.good();if(k<3)await cut()}
    help('הוא עף אל ההרים! מהר, לרכבת! 🚂');await wait(900);await cut()}

  /* ---------- 2. the train chase ---------- */
  async function chase(){scene();const b1=X('k2bg',`background-image:url(${file('mount')})`),b2=X('k2bg',`background-image:url(${file('mount')});`);let off=0,v=40,going=true,tilt=0,last=performance.now(),puffT=0;p.fast=false;
    const TY=476,wag=act('wag',206,300,TY,8),mom=act('m0',84,266,TY-52,7),kid=act('j1',72,338,TY-50,7),loco=act('loco',214,512,TY+3,8),BX=PH?-175:0,BY=PH?170:210,bird=act('p3',PH?120:150,800+BX,BY,9);const sp=X('k2speed','');V.appendChild(sp);look(470);
    const show=n=>{sp.textContent=`${Math.round(n)} קמ״ש`};
    const loop=()=>{if(!live()||!b1.isConnected)return;const n=performance.now(),dt=Math.min(.1,(n-last)/1000);last=n;off=(off+v*dt)%1920;b1.style.transform=`translateX(${-off+(off>960?1920:0)}px)`;b2.style.transform=`translateX(${959-off}px) scaleX(-1.003)`;show(v/4);
      const s=n/1000,k=Math.min(4,v/160);wag.r=Math.sin(s*9)*k*.35;loco.r=Math.sin(s*10+1)*k*.4;[wag,loco].forEach(a=>a.put());mom.y=TY-52-Math.abs(Math.sin(s*5))*k*3;kid.y=TY-50-Math.abs(Math.sin(s*7+1))*(4+k*4);mom.put();kid.put();if(bird.free!==false){bird.y=bird.by+Math.sin(s*3)*16;bird.q=1+Math.sin(s*13)*.09;bird.put()}
      puffT+=dt*(1+v/120);if(puffT>.42&&v>12){puffT=0;const q=X('k2puff',`left:${loco.x+38}px;top:${TY-206}px`);setTimeout(()=>q.remove(),1450)}
      if(v>330&&Math.random()<dt*22){const q=X('k2line',`left:0;top:${60+Math.random()*340}px;width:${120+Math.random()*180}px`);setTimeout(()=>q.remove(),470)}
      if(going)(document.hidden?setTimeout(loop,60):requestAnimationFrame(loop))};bird.by=BY;loop();
    const speed=(z,ms)=>{const a=v;return anim(ms,t=>{v=a+(z-a)*t},io)},hill=(z,ms)=>{const a=tilt;return anim(ms,t=>{tilt=a+(z-a)*t;W.style.transform=`rotate(${-tilt}deg) scale(${1+tilt*.026})`},io)};
    if(p.i<=4){help('הנה הוא! לוחצים על הרכבת ורודפים אחריו!');await tap(500,400,230,180);await speak();help('מהר, מהר! 💨');p.fast=true;SFX.launch();rise(512,260,['💨','⭐'],8,120);await speed(620,1500);bird.to({x:735+BX},1500);await wait(2600);SFX.good();bird.to({x:830+BX},900);await speed(130,1000)}
    if(p.i<=5){help('יש הר גבוה! צריך לעלות!');v=Math.max(v,60);await speed(60,500);await tap(500,400,230,180);await speak();help('עולים… עולים… 💪');SFX.whoosh();await hill(13,1300);for(let q=0;q<3;q++){await speed(35,350);SFX.pop();rise(512,260,['💦','💪'],2);await speed(190,650)}await hill(0,1100);help('יש! הגענו למעלה! 🏔️');SFX.good();bits(512,250,['⭐','❄️','✨'],18,30);await wait(900)}
    if(p.i<=6){v=Math.max(v,80);const rock=act('rock',190,820,-60,9);await rock.to({y:TY+8},620,inq);SFX.crack();v=0;bird.to({x:900+BX},500);bits(820,440,['💥','🪨'],10,30);await rock.hop(1,24,260);help('אוי, אבן ענקית על הפסים! מי יעזור?');await look(720,600);await tap(820,390,190,180);await speak();
      const dad=act('b1',190,1090,TY+16,10);help('הנה אבא דוב!');for(let q=0;q<4;q++){SFX.pop();await dad.to({x:1080-65*(q+1)},300,io,16)}rock.off();dad.pic('b0');SFX.boing();await dad.to({q:.86},260);await dad.to({q:1.06,y:TY+8},420,back);bits(820,250,['💪','⭐'],10,34);for(let q=0;q<3;q++){await dad.to({r:3},120);await dad.to({r:-3},120)}dad.r=0;
      const r2=act('rock',167,dad.x,TY-206,11);dad.pic('b1');SFX.launch();r2.to({r:900},1300);await r2.to({x:1000,y:-90,s:.15},1300,outq);r2.off();SFX.star();const st=X('k2x','left:890px;top:40px;font-size:60px','🌟');setTimeout(()=>st.remove(),1300);help('איזה חזק! הדרך פנויה!');await dad.hop(2,18,320);await dad.to({x:1120},800);dad.off();look(470,700)}
    if(p.i<=7){v=Math.max(v,40);bird.to({x:800+BX},700);help('ממשיכים! קדימה, אל המים!');await tap(500,400,230,180);await speak();SFX.launch();p.fast=true;help('הכי מהר בעולם!!! 🔥');await speed(980,1600);bird.to({x:650+BX*.2},1500);look(560,900);await wait(2100);
      /* he is so frightened that the crown falls */
      bird.free=false;bird.pic('p4');SFX.crack();const c=act('crown',62,660,300,12);bits(660,200,['❗','🪶','💥'],12,30);help('אופס! הכתר נופל לים!');bird.to({x:760,y:120,r:16},900);SFX.whoosh();await c.to({x:900,y:620,r:540},1200,inq);SFX.pop();rise(880,470,['💦','🫧'],8,70);speed(120,900);await wait(1100)}
    p.fast=false;going=false;await cut()}

  /* ---------- 3. under the sea ---------- */
  async function sea(){scene('sea');const dark=X('k2dark','opacity:0');look(480);
    const swim=[];let on=true;const F=(n,w,x,y,f)=>{const a=act(n,w,x,y,8,{f:f||1});a.bx=x;a.by=y;a.ph=Math.random()*6;swim.push(a);return a};
    const loop=()=>{if(!live()||!dark.isConnected)return;const s=performance.now()/1000;swim.forEach(a=>{if(a.hold)return;a.x=a.bx+Math.sin(s*.8+a.ph)*16;a.y=a.by+Math.sin(s*1.5+a.ph)*9;a.r=Math.sin(s*2.2+a.ph)*4;a.put()});if(on)(document.hidden?setTimeout(loop,60):requestAnimationFrame(loop))};
    const f0=F('f0',128,250,230),f1=F('f1',140,330,330),f2=F('f2',120,215,410),f3=F('f3',104,760,420,-1);loop();
    const bub=()=>{if(!live()||!dark.isConnected)return;rise(120+Math.random()*720,520,['🫧'],2,200);later(bub,900)};bub();
    if(p.i<=8){help('הכתר נופל לתוך הים! 🌊');const c=act('crown',84,486,-10,21);SFX.whoosh();rise(486,60,['🫧','💦'],12,110);for(let q=1;q<5;q++){rise(486,q*80,['🫧'],3,60);await c.to({x:486+(q%2?46:-46)*(q<4),y:-10+q*91,r:q*90,s:1-q*.07},560,t=>t)}c.off();SFX.pop();await wait(500);help('ענן כיסה את השמש… מי נמצא כאן?');dark.style.opacity=1;await wait(1500);
      await look(320,700);await tap(290,310,240,250);await speak();help('יש אור! ☀️');SFX.star();dark.style.opacity=0;[180,400,620,800].forEach((x,i)=>{const r=X('k2ray',`left:${x}px`);r.style.animationDelay=-i+'s'});SFX.fanfare();[f0,f1,f2].forEach(a=>{a.hold=true;a.hop(4,40,320).then(()=>{a.hold=false})});rise(300,330,['✨','🫧','⭐'],12,90);await wait(1900)}
    if(p.i<=9){help('מי שמח ורוצה לשחק?');await look(330,500);await tap(f1.bx,f1.by-55,170,160);await speak();help('איזה שמח! 🎉');f1.hold=true;const x0=f1.x,y0=f1.y;for(let q=0;q<2;q++){SFX.boing();await anim(1300,t=>{const a=t*6.283;f1.x=x0+150-Math.cos(a)*150;f1.y=y0-Math.sin(a)*150;f1.r=-a*57.3;f1.s=1.25;f1.put();if(Math.random()<.16)bits(f1.x,f1.y-50,['💛','🫧','⭐'],2,24)})}f1.r=0;f1.s=1;f1.hold=false;SFX.good();await wait(500)}
    if(p.i<=10){f2.hold=true;await look(480,700);await f2.to({x:486,y:316,s:1.25,r:0},900);f2.hold=true;help('הוא שומר על משהו… מה יש שם?');for(let q=0;q<2;q++)await f2.hop(1,8,300);await tap(486,310,230,210);await speak();SFX.crack();await f2.to({x:330,y:300,s:1},600);
      const g=X('',`position:absolute;left:336px;top:170px;width:300px;height:300px;border-radius:50%;background:radial-gradient(#fff7b0,#ffe45c88 40%,#ffe45c00 70%);z-index:4;animation:k2aim 1s infinite alternate`);const c=act('crown',90,486,365,9);bits(486,300,['💰','✨','⭐','💎'],24,30);help('הכתר! מצאנו את הכתר! 👑');SFX.fanfare();await c.to({y:230,s:1.6},1300,back);pzCheer();[f0,f1,f3].forEach(a=>{a.hold=true});f0.f=1;f1.f=-1;f3.f=-1;f0.to({x:380,y:310},900);f1.to({x:600,y:320},900);f3.to({x:590,y:220},900);f2.to({x:385,y:215},900);await c.hop(3,18,380);
      /* the fish carry it up */
      help('מעלים אותו למעלה!');SFX.launch();g.remove();await Promise.all([c,f0,f1,f2,f3].map(a=>a.to({y:a.y-560},1700,inq)));await wait(200)}
    on=false;await cut()}

  /* ---------- 4. the palace ---------- */
  async function palace(){scene('yard');const mom=act(p.i>12?'m1':'m0',p.i>12?210:145,480,462,6),dad=act('b1',222,240,480,6),kid=act('j1',112,650,486,7);let bird,cr;look(560);
    if(p.i<=11){help('חזרנו הביתה! אבל מישהו רעב…');const cry=setInterval(()=>{if(live()&&kid.e.isConnected&&!S.overlay)rise(kid.x,kid.y-120,['💧'],1)},700);TIMERS.push(cry);kid.hop(3,14,260);await look(640,500);await tap(650,425,160,160);await speak();clearInterval(cry);kid.pic('j0');SFX.pop();help('יאמי, איזה טעים! 😋');rise(kid.x,kid.y-120,['💛','🥛','😋'],9,170);await kid.to({q:.94},400);await kid.to({q:1},400);await wait(1100);SFX.good();kid.pic('j1');SFX.boing();await kid.hop(3,60,420)}
    if(p.i<=12){/* he comes back, ashamed, with the crown in front of him */
      help('תראו מי בא… הוא מבקש סליחה 😔');bird=act('p5',150,1060,486,8,{f:1});cr=act('crown',86,960,492,9);look(700,900);await Promise.all([bird.to({x:850},1300,io),cr.to({x:762},1300,io)]);await wait(500);await tap(762,455,150,130);await speak();
      help('גוררים את הכתר אל הראש של אמא! 👆');await look(610,500);cr.e.classList.add('k2drag');const hx=480,hy=188,aim=X('k2aim',`left:${hx}px;top:${hy-10}px`);cr.s=1.15;cr.put();
      await new Promise(done=>{let on=false,dx=0,dy=0;const pt=e=>{const r=W.getBoundingClientRect(),k=r.width/960;return [(e.clientX-r.left)/k,(e.clientY-r.top)/k]};cr.e.onpointerdown=e=>{e.preventDefault();on=true;try{cr.e.setPointerCapture(e.pointerId)}catch(q){}const [x,y]=pt(e);dx=cr.x-x;dy=cr.y-y;cr.e.classList.add('now');SFX.pop()};
        cr.e.onpointermove=e=>{if(!on)return;const [x,y]=pt(e);cr.x=x+dx;cr.y=y+dy;cr.put();if(Math.hypot(cr.x-hx,cr.y-30-hy)<62){on=false;cr.e.onpointermove=cr.e.onpointerdown=null;done()}};
        cr.e.onpointerup=cr.e.onpointercancel=()=>{if(!on)return;on=false;cr.e.classList.remove('now');SFX.boing();cr.to({x:762,y:492},420,back)}});
      aim.remove();cr.e.classList.remove('k2drag');SFX.star();await cr.to({x:hx,y:hy+26,s:.95},260);cr.off();happyMom(mom);SFX.fanfare();bits(480,220,['👑','⭐','✨','💎'],30,34);help('הכתר חזר לאמא! 👑');await mom.hop(3,26,380);await wait(300);
      /* the twist: he only wanted a crown too */
      help('ומה זה? לאמא יש הפתעה בשבילו…');bird.s=1;await look(700,700);const sm=act('crown',50,540,300,12);SFX.whoosh();await sm.to({x:842,y:356,r:360},1100,io,130);bits(842,330,['💛','⭐','✨'],16,28);SFX.good();sm.r=0;sm.off();bird.pic('p4');bird.w=210;bird.e.style.width='210px';bird.put();crownBird(bird);SFX.boing();help('גם לו יש כתר! עכשיו כולם שמחים! 🎉');await bird.hop(3,46,360);p.i=N}
    else{bird=act('p4',210,850,486,8);crownBird(bird);happyMom(mom)}
    if(!p.end){await look(480,700);await party(mom,dad,kid,bird)}finish()}
  const happyMom=m=>{m.pic('m1');m.w=210;m.e.style.width='210px';m.put()};
  const crownBird=b=>{if(b.e.children.length>1)return;const i=document.createElement('img');i.src=PIC('crown');i.style.cssText='position:absolute;width:24%;left:42.5%;top:-15%;height:auto;transform:rotate(4deg)';b.e.appendChild(i)};
  async function party(mom,dad,kid,bird){help('מסיבה בארמון! 🎉🎊');p.quiet=true;SFX.fanfare();pzRain(['👑','🎉','⭐','🎈','💛']);pzCheer();pzTune();later(()=>{pzTune();pzCheer()},2600);later(pzTune,5200);later(()=>pzRain(['🦜','🎊','💎','🎈','⭐']),3300);
    for(let q=0;q<13;q++)later(()=>{const x=80+Math.random()*800,y=50+Math.random()*190;SFX.pop();bits(x,y,[['🎆','✨'],['🎇','⭐'],['🎊','💛']][q%3],14,32)},q*600);
    /* the train passes through the garden with the fish in the wagon */
    later(async()=>{const l=act('loco',190,-120,530,14),w=act('wag',180,-300,528,14),a=act('f0',84,-335,470,13),b=act('f1',84,-262,466,13);SFX.launch();await anim(5600,t=>{const s=t*60;[[l,-120],[w,-304],[a,-340],[b,-266]].forEach(([e,x],i)=>{e.x=x+1500*t;if(i>1)e.y=468-Math.abs(Math.sin(s*.5+i))*34;e.r=i<2?Math.sin(s)*1.3:0;e.put()});if(Math.random()<.12){const q=X('k2puff',`left:${l.x+30}px;top:345px`);setTimeout(()=>q.remove(),1450)}});[l,w,a,b].forEach(e=>e.off())},1500);
    const T=[mom,dad,kid,bird],y=T.map(a=>a.y),x=T.map(a=>a.x);dad.f=1;await anim(8600,t=>{T.forEach((a,i)=>{const s=t*42+i*1.1;a.y=y[i]-Math.abs(Math.sin(s))*[16,12,46,40][i];a.r=Math.sin(s)*[4,5,9,8][i];a.x=x[i]+Math.sin(s*.5)*[8,20,24,22][i];a.q=1+Math.sin(s*2)*.04;a.put()})});T.forEach((a,i)=>{a.y=y[i];a.x=x[i];a.r=0;a.q=1;a.put()});p.quiet=false}
  /* the end: every picture plays the child's own sentence, and everybody in the palace can be tapped */
  function finish(){const first=!p.end;p.end=true;p.i=N;help('כל הכבוד! הצלת את הכתר! 🏆');if(first)try{logEv('סיום משחק',titleFor(),'')}catch(e){}const mine=IT.map((x,i)=>i).filter(i=>p.vo[i]);
    $('k2foot').innerHTML=(mine.length?`<p class="muted" style="margin:0 0 6px">לוחצים על תמונה – ושומעים את הקול שלך 🎤</p><div class="k2mine">${mine.map(i=>`<button type="button" data-k="${i}" aria-label="שומעים את הקול">${PICH(IT[i][2].split(',')[0])}<span>${IT[i][3]}</span></button>`).join('')}</div>`:'')+`<div class="row"><button class="btn sun" id="k2again" type="button">🔄 עוד פעם</button></div>`;
    let sing=false;$('k2foot').querySelectorAll('[data-k]').forEach(b=>b.onclick=async()=>{if(sing)return;sing=p.quiet=true;b.classList.add('on');await REC.play(p.vo[b.dataset.k]);b.classList.remove('on');sing=p.quiet=false});
    $('k2again').onclick=()=>{k2Start(d);render()}}
  (async()=>{if(!p.i&&!p.end)await intro();if(p.i<4)await jungle();if(p.i<8)await chase();if(p.i<11)await sea();await palace()})()};
})();
