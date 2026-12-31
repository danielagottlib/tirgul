/* "השוטר והגנבים" (inside the personal game of the vowels A / E, kind 'vowelhand'). Pictures: scn/pol-*.{jpg,png} (Gemini).
   1. city: thieves peek out from hiding places in three scenes; the child taps one, sees the hand sign (A or E) and says it (recorded),
      the policeman sends the dog, the dog chases and catches, and the thief jumps into the police van.
   2. drive: the child works the siren and the van with all the thieves drives to the jail.
   3. jail: before every thief goes into a cell the child says A or E again; at the end a key locks everything,
      and a tap on a thief plays the child's own recordings. State lives in d.pol. */
(function(){
/* an internet filter may answer with a 1x1 white picture instead of some files: such a picture is replaced by an allowed one of the
   same family (another pose of the dog / the policeman, another thief). ALT[n] = the picture shown instead of n */
const ALT={},FAM=[['d2.png','d1.png','d0.png'],['c1.png','c0.png','c2.png'],[6,7,5,4,3,0,1,2].map(i=>'t'+i+'.png')];
const PIC=n=>'scn/pol-'+(ALT[n]||n),TH=i=>PIC('t'+i+'.png');
const probe=n=>new Promise(r=>{const i=new Image();i.onload=()=>r(i.naturalWidth>=20);i.onerror=()=>r(false);i.src='scn/pol-'+n});
const healed=Promise.all(FAM.map(async f=>{const ok=await Promise.all(f.map(probe)),good=f.filter((n,k)=>ok[k]);if(!good.length)return;
  f.filter((n,k)=>!ok[k]).forEach((n,k)=>{ALT[n]=good[k%good.length]})})).then(()=>{document.querySelectorAll('img').forEach(im=>{const n=(im.getAttribute('src')||'').replace('scn/pol-','');if(ALT[n])im.src=PIC(n)})});
/* the game opens only when all its pictures are here (the filter checks every picture, which can take some seconds); KEEP holds them in memory. At most 30 seconds */
let READY=false,got=0;const KEEP=[],ALL=[...FAM.flat(),'van.png','day.jpg','park.jpg','night.jpg','jail.jpg'];
const ready=Promise.race([Promise.all([healed,...ALL.map(n=>new Promise(r=>{const i=new Image();KEEP.push(i);i.onload=i.onerror=()=>{got++;const b=document.getElementById('polload');if(b)b.style.width=got/ALL.length*100+'%';r()};i.src='scn/pol-'+n}))]),new Promise(r=>setTimeout(r,30000))]).then(()=>{READY=true});
/* hiding places in % of the picture: x = middle, y = the line he hides behind, h = how much room there is above it; side = he peeks from the left of a trunk */
const SCENES=[{bg:'day',spots:[{x:11.5,y:64.6,h:15},{x:38.3,y:57,h:15},{x:84,y:65.5,h:15}]},
 {bg:'park',spots:[{x:13.8,y:52,h:15},{x:65,y:77,h:37,side:1},{x:86.6,y:60,h:11.5}]},
 {bg:'night',spots:[{x:34,y:57.2,h:15},{x:71.2,y:69.6,h:11}]}];
const CELLS=[0,1,2,3,4,5,6,7].map(i=>({x:[15.9,38.7,61.1,83.9][i%4],y:i<4?46:89.5}));
const TOTAL=8;
/* half A, half E, never three of the same in a row */
/* the ש version (d.pol.mode='sh'): instead of A / E the child says a sentence about the policeman. [on the screen, for the voice]
   שׁ (with the dot on the right) is coloured; the ש of שָׂם is an S sound and stays plain */
const THING=['שַׂק','עוּגָה','יַהֲלוֹם','מְנוֹרָה','בָּנָנוֹת','גִּיטָרָה','שָׁעוֹן','דֻּבִּי'];
/* the sentence always names what this thief is holding in the picture (also when another thief is shown instead of him) */
const SH={city:THING.map(x=>'הַשּׁוֹטֵר תָּפַס אֶת הַגַּנָּב שֶׁמַּחֲזִיק '+x),drive:'עַכְשָׁו לִנְסֹעַ יוֹתֵר מַהֵר!',jail:THING.map(x=>'הַגַּנָּב שֶׁמַּחֲזִיק '+x+' נִכְנָס לְבֵית סֹהַר')};
const shSay=(ph,i)=>SH[ph][+((ALT['t'+i+'.png']||'t'+i).match(/\d/)[0])];window.POL_SH=SH;
/* the ר version (mode 'r'): the same sentence again and again in every part of the game (Daniela's sentences) */
const RR={city:'כֶּלֶב מִשְׁטָרָה רָץ אַחֲרֵי הַגַּנָּב',drive:'אֲנִי רוֹצֶה יוֹתֵר מַהֵר!',jail:'הַגַּנָּב רוֹצֶה לִבְרוֹחַ!'};window.POL_R=RR;
/* the צ version (mode 'ts'): simple sentences to repeat, a new one every time; they tell what happens in the game right now */
const TS={city:['הַגַּנָּב מֵצִיץ מֵהַצַּד','הַגַּנָּב נִמְצָא בַּחוּץ','הַכֶּלֶב רוֹצֶה לָרוּץ','הַגַּנָּב רָץ הַחוּצָה','צָרִיךְ לָרוּץ אַחֲרָיו','הַכֶּלֶב צָרִיךְ לִקְפֹּץ','הַגַּנָּב צוֹעֵק: הַצִּילוּ!','הַשּׁוֹטֵר צוֹעֵק: לַעֲצֹר!'],
 drive:['צָרִיךְ לָצֵאת!','הַנַּיֶּדֶת צוֹפֶרֶת!','רוֹצִים יוֹתֵר מַהֵר!','צָרִיךְ לִלְחֹץ עוֹד!','רוֹצִים לְנַצֵּחַ!'],
 /* Daniela's sentence, the same one for every thief who stands in front of his cell */
 jail:'הַגַּנָּב לֹא רוֹצֶה לְהִכָּנֵס, אֲבָל הוּא צָרִיךְ!'};window.POL_TS=TS;
const tsHl=t=>t.replace(/[צץ][\u05B0-\u05BC]*/g,'<span class="polsh">$&</span>'),bare=t=>t.replace(/[\u0591-\u05C7]/g,'');
const rHl=t=>t.replace(/ר[\u05B0-\u05BC]*/g,'<span class="polsh">$&</span>');
const shHl=t=>t.replace(/ש[\u05B0-\u05BC]*\u05C1[\u05B0-\u05BC]*/g,'<span class="polsh">$&</span>');
const signs=()=>{let r;do{r=shuffle(['a','a','a','a','e','e','e','e'])}while(r.some((v,i)=>i>1&&v===r[i-1]&&v===r[i-2]));return r};

const CSS=`
.polwrap{width:fit-content;max-width:100%;margin:0 auto;overflow-x:auto;overflow-y:hidden;border-radius:24px;box-shadow:0 10px 30px rgba(0,0,0,.3);background:#1b2a4a;direction:ltr;scrollbar-width:thin}
.polw{position:relative;margin:0 auto;overflow:hidden;background-size:100% 100%;user-select:none;-webkit-user-select:none;container-type:size}
.polw img{pointer-events:none;-webkit-user-drag:none}
.polbtn{position:absolute;border:0;background:none;padding:0;margin:0;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.polhide{overflow:hidden;transform:translate(-50%,-100%);z-index:2}.polhide img{position:absolute;left:50%;top:4%;transform:translate(-50%,0);animation:polpeek 4.2s ease-in-out infinite;max-width:none}
@keyframes polpeek{0%,16%{transform:translate(-50%,42cqh)}30%{transform:translate(-50%,0)}38%{transform:translate(-54%,0) rotate(-4deg)}46%{transform:translate(-46%,0) rotate(4deg)}72%{transform:translate(-50%,0)}86%,100%{transform:translate(-50%,42cqh)}}
.polhide.side{transform:translate(-100%,-100%)}.polhide.side img{left:auto;right:0;top:auto;bottom:0;animation-name:polside}@keyframes polside{0%,16%{transform:translateX(105%)}32%{transform:translateX(42%)}40%{transform:translateX(46%) rotate(-3deg)}48%{transform:translateX(42%) rotate(3deg)}72%{transform:translateX(42%)}86%,100%{transform:translateX(105%)}}
.pols{position:absolute;transform:translate(-50%,-100%);z-index:5}.pols>img{height:100%;display:block;max-width:none;filter:drop-shadow(0 6px 5px rgba(0,0,0,.35))}
.pols.flip>img{scale:-1 1}.pols.run>img{animation:polrun .28s ease-in-out infinite alternate}@keyframes polrun{from{transform:rotate(-7deg)}to{transform:rotate(7deg) translateY(-6%)}}
.pols.dogrun>img{animation:poldog .3s ease-in-out infinite alternate}@keyframes poldog{from{transform:translateY(0) rotate(4deg)}to{transform:translateY(-14%) rotate(-5deg)}}
.pols.idle>img{animation:polidle 1.6s ease-in-out infinite alternate;transform-origin:50% 100%}@keyframes polidle{to{transform:scale(1.03,.975)}}
.pols.jump>img{animation:poljump .5s cubic-bezier(.3,0,.5,1) infinite alternate}@keyframes poljump{to{transform:translateY(-16%)}}
.pols.scare>img{animation:polscare .12s linear 8}@keyframes polscare{25%{transform:translate(-4%,-3%)}75%{transform:translate(4%,0)}}
.polbub{position:absolute;left:50%;bottom:102%;transform:translateX(-50%);background:#fff;border:.5cqh solid #ffc933;border-radius:3cqh;padding:.6cqh 1.4cqh;display:flex;align-items:center;gap:1cqh;font-weight:800;font-size:12cqh;line-height:1;color:#22305c;animation:pzgrow .4s both;z-index:9}.polbub img{height:15cqh;display:block;animation:none!important;filter:none!important}
.polvan{position:absolute;transform:translate(-50%,-100%);z-index:12}.polvan>img{width:100%;display:block;position:relative;z-index:1}.polvan .lamp{position:absolute;left:68%;top:-3%;width:10%;aspect-ratio:1.4;border-radius:50%;z-index:3;opacity:0}.polvan.on .lamp{opacity:1;animation:pollamp .4s steps(1) infinite}@keyframes pollamp{0%{box-shadow:0 0 5cqh 3cqh rgba(255,30,60,.75)}50%{box-shadow:0 0 5cqh 3cqh rgba(40,120,255,.8)}}
.polvan.go{animation:polbump .22s ease-in-out infinite alternate}@keyframes polbump{from{margin-top:0}to{margin-top:-.7cqh}}
.polhead{position:absolute;z-index:2;overflow:hidden;top:20%;height:22%}.polhead img{position:absolute;left:50%;top:2%;height:330%;transform:translateX(-50%);max-width:none;animation:polnod .6s ease-in-out infinite alternate}.polhead.new img{animation:polin .5s cubic-bezier(.3,1.6,.5,1)}@keyframes polnod{from{transform:translateX(-52%) rotate(-3deg)}to{transform:translateX(-48%) rotate(3deg) translateY(3%)}}@keyframes polin{from{transform:translate(-50%,40%)}}
.polhead.drv{left:73.2%;width:7.6%;background:#1b2238;border-radius:12% 4% 4% 8%}.polhead.drv img{height:390%}
.poldust{position:absolute;transform:translate(-50%,-60%);font-size:24cqh;line-height:1;z-index:8;animation:poldust 1.3s ease-out both;pointer-events:none}@keyframes poldust{0%{scale:.2}30%{scale:1.15;rotate:20deg}60%{scale:1;rotate:-20deg}100%{scale:1.5;opacity:0;rotate:40deg}}
.polbit{position:absolute;font-size:7cqh;line-height:1;z-index:14;pointer-events:none;animation:polbit 1.2s ease-out forwards}@keyframes polbit{to{transform:translate(var(--x),var(--y)) rotate(300deg);opacity:0}}
.polstrip{position:absolute;inset:0;width:400%;display:flex;height:100%}.polstrip.go{animation:polstrip 7s linear infinite}.polstrip i{flex:0 0 25%;background-size:100% 100%;height:100%}.polstrip i:nth-child(even){transform:scaleX(-1)}@keyframes polstrip{to{transform:translateX(-50%)}}
.polgas{display:flex;flex-direction:column;align-items:center;gap:10px;width:100%}.polspeed{position:relative;width:min(420px,90%);height:34px;border-radius:20px;background:#2b3447;overflow:hidden;border:3px solid #fff;box-shadow:0 3px 8px rgba(0,0,0,.3)}.polspeed i{position:absolute;inset:0 auto 0 0;width:0;background:linear-gradient(90deg,#3ecf6b,#ffd23f 55%,#ff3b30);background-size:420px 100%;transition:width .3s}.polspeed b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#fff;font-size:18px;text-shadow:0 1px 3px #000}.polwind{position:absolute;right:-40%;height:3px;border-radius:3px;background:rgba(255,255,255,.85);z-index:10;pointer-events:none;animation:polwind .6s linear both}@keyframes polwind{to{right:130%}}.polw.siren::after{content:'';position:absolute;inset:0;z-index:11;pointer-events:none;animation:polsir .5s steps(1) infinite}@keyframes polsir{0%{background:rgba(255,0,50,.2)}50%{background:rgba(0,90,255,.22)}}
.polcell{position:absolute;transform:translate(-50%,-100%);width:13.2%;height:33.5%;border-radius:50% 50% 0 0/36% 36% 0 0;overflow:hidden;z-index:4;pointer-events:none}.polcell::before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 11%,#4a5361 11% 12.5%,#c5cedb 13.5% 15%,#3a424e 16.6% 18%),linear-gradient(transparent 46%,#59636f 46% 50%,transparent 50%);transform:translateY(-104%);transition:transform .35s cubic-bezier(.5,0,.9,.6)}.polcell.shut::before{transform:none}
.pollock{position:absolute;transform:translate(-50%,-50%);font-size:9cqh;line-height:1;z-index:6;animation:pzgrow .5s both;pointer-events:none}
.polcount{display:flex;justify-content:center;gap:4px;flex-wrap:wrap;font-size:clamp(17px,3vw,26px);line-height:1;margin:6px 0}.polcount i{font-style:normal;filter:grayscale(1);opacity:.35}.polcount i.on{filter:none;opacity:1}
.polfoot{display:flex;flex-direction:column;align-items:center;gap:10px;padding:12px 0 2px;min-height:58px}.polbig{font-size:clamp(21px,4vw,30px)!important;animation:pzwob .8s ease-in-out infinite}
.polsay .polrow{display:flex;align-items:flex-end;justify-content:center;gap:clamp(10px,4vw,40px);margin:4px 0 10px}.polsay .polrow .who{height:min(32vh,250px);max-width:36vw;object-fit:contain}.polsay .hand{display:flex;flex-direction:column;align-items:center;gap:4px}.polsay .hand img{height:min(24vh,190px);max-width:40vw;object-fit:contain}.polsay .hand b{font-size:min(15vh,110px);line-height:1;color:#22305c}
.poltile{width:100%;display:flex;align-items:center;gap:16px;border:4px solid #ffc933;border-radius:26px;padding:0 18px;height:clamp(110px,20vw,170px);background:#20407c center 62%/cover;color:#fff;font:inherit;font-weight:800;cursor:pointer;overflow:hidden;position:relative;margin:8px 0 6px;box-shadow:0 6px 0 #c99a1b}.poltile::before{content:'';position:absolute;inset:0;background:linear-gradient(270deg,rgba(15,28,70,.9) 35%,transparent)}.poltile span{position:relative;font-size:clamp(21px,4vw,34px);text-align:right;line-height:1.2}.poltile small{display:block;font-size:clamp(14px,2.2vw,18px);font-weight:600}.poltile img{position:absolute;left:4%;bottom:-6%;height:96%}.poltile img+img{left:auto;left:24%;height:66%}
.polmus{font-size:16px!important;padding:8px 14px!important;min-height:0!important}@media(max-width:560px){.poltile img+img{display:none}}
.polsh{color:#e0312b}.polsent{font-size:clamp(28px,5.6vw,46px);font-weight:800;line-height:1.5;color:#22305c;text-align:center;text-wrap:balance;margin:2px 0 8px}.polsay .polrow .who.cop{height:min(36vh,280px)}.polhear{margin:0 auto 12px!important;display:block}`;
{const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s)}

/* background music: an original action tune, composed here in code (one 16-bar loop rendered once into a buffer), played quietly in its own
   AudioContext. A small timer keeps it honest: it is suspended (completely silent) whenever a recording window is open, the microphone is on,
   a recording is played back, the page is hidden, the sounds of the site are muted, or the child switched the music off. */
const MUS=(()=>{let ac=null,g=null,src=null,buf=null,busy=false,iv=0,onNow=false,cutT=0;const VOL=.2;
  const off=()=>store.get('polmus')==='0';
  async function compose(){const BPM=138,b=60/BPM,BARS=16,len=BARS*4*b,SR=32000;let oc=null,nb=null;const nf=new Float32Array(SR);for(let i=0;i<SR;i++)nf[i]=Math.random()*2-1;
    const hz=m=>440*Math.pow(2,(m-69)/12);
    const env=(t,v,d,at)=>{const e=oc.createGain();e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(v,t+(at||.005));e.gain.exponentialRampToValueAtTime(.0008,t+d);e.connect(oc.destination);return e};
    const note=(m,t,d,v,type,cut,at)=>{const o=oc.createOscillator(),f=oc.createBiquadFilter();o.type=type;o.frequency.value=hz(m);f.type='lowpass';f.frequency.setValueAtTime(cut*1.8,t);f.frequency.exponentialRampToValueAtTime(cut*.7,t+d);o.connect(f).connect(env(t,v,d,at));o.start(t);o.stop(t+d+.05)};
    const hit=(t,d,v,hp,rate)=>{const s=oc.createBufferSource(),f=oc.createBiquadFilter();s.buffer=nb;s.playbackRate.value=rate||1;f.type='highpass';f.frequency.value=hp;s.connect(f).connect(env(t,v,d,.001));s.start(t,Math.random()*.4,d+.05)};
    const kick=(t,v)=>{const o=oc.createOscillator();o.frequency.setValueAtTime(170,t);o.frequency.exponentialRampToValueAtTime(48,t+.12);o.connect(env(t,v,.2,.002));o.start(t);o.stop(t+.25)};
    const snare=(t,v)=>{hit(t,.16,v,1500);const o=oc.createOscillator();o.type='triangle';o.frequency.setValueAtTime(240,t);o.frequency.exponentialRampToValueAtTime(150,t+.08);o.connect(env(t,v*.8,.11,.001));o.start(t);o.stop(t+.15)};
    /* chords: root (bass), is it minor */
    const CH=[[40,1],[40,1],[43,0],[45,0],[40,1],[40,1],[43,0],[47,0],[45,1],[45,1],[40,1],[40,1],[48,0],[50,0],[47,0],[47,0]];
    const WALK=[[0,12,7,12,0,12,10,7],[0,0,12,7,0,12,7,5]],WALKM=[[0,12,7,12,0,12,9,7],[0,0,12,7,4,12,7,5]];
    /* melody: [beat from the start of the bar, note, length in beats] per bar; the first bars stay sneaky and quiet */
    const TUNE={2:[[2.5,79,.4],[3,78,.4],[3.5,76,.4]],3:[[2.5,76,.4],[3,74,.4],[3.5,73,.4]],
      4:[[0,76,.9],[1.5,79,.45],[2,83,.9],[3.5,81,.4]],5:[[0,79,.45],[.5,76,.45],[1.5,79,.45],[2,76,1.4]],6:[[0,74,.9],[1.5,79,.45],[2,83,.9],[3.5,86,.4]],7:[[0,83,.45],[.5,81,.45],[1.5,78,.45],[2,75,1.6]],
      8:[[0,81,.7],[1,84,.45],[1.5,81,.45],[2.5,84,.45],[3,88,.8]],9:[[0,86,.45],[.5,84,.45],[1.5,81,.45],[2,84,1.4]],10:[[0,83,.7],[1,79,.45],[1.5,76,.45],[2.5,79,.45],[3,83,.8]],11:[[0,81,.45],[.5,79,.45],[1.5,78,.45],[2,76,1.6]],
      12:[[0,79,.45],[.5,79,.45],[1.5,84,.9],[2.5,79,.45],[3,84,.8]],13:[[0,81,.45],[.5,81,.45],[1.5,86,.9],[2.5,81,.45],[3,86,.8]],14:[[0,87,.9],[1.5,83,.45],[2,87,.45],[2.5,90,1.2]],15:[[0,83,.3],[.5,83,.3],[1,83,.3],[2,87,.3],[2.5,87,.3],[3,90,.8]]};
    /* every bar is rendered on its own (with room for its ringing) and mixed into the loop: much lighter for a phone than one long piece */
    const n=Math.round(len*SR),out=ac.createBuffer(1,n,SR),o=out.getChannelData(0);
    for(let k=0;k<BARS;k++){oc=new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,Math.ceil((4*b+1.2)*SR),SR);nb=oc.createBuffer(1,SR,SR);nb.getChannelData(0).set(nf);
      const [r,min]=CH[k],T=0,W=(min?WALK:WALKM)[k%2];
      W.forEach((s,i)=>note(r+s-(r>46&&s>9?12:0),T+i*b/2,.24,i%4?.3:.4,'sawtooth',650));
      const c=r+12,tri=[c,c+(min?3:4),c+7];[.5,1.5,2.5,3.5].forEach((q,i)=>{if(k<4&&i%2)return;tri.forEach(m=>note(m+(m<55?12:0),T+q*b,.13,.075,'square',1900))});
      kick(T,.85);kick(T+2*b,.8);if(k%2)kick(T+2.5*b,.6);if(k>3)kick(T+1.5*b,.45);snare(T+b,.32);snare(T+3*b,.34);
      for(let i=0;i<8;i++)hit(T+i*b/2,i%2?.07:.035,i%2?.12:.08,7500);
      if(k%4===3)[3,3.25,3.5,3.75].forEach((q,i)=>snare(T+q*b,.16+i*.06));if(k%4===0)hit(T,.9,.16,5000);
      (TUNE[k]||[]).forEach(([q,m,d])=>{const v=k<4?.1:.17;note(m-12,T+q*b,d*b+.08,v,'sawtooth',2200,.012);note(m,T+q*b,d*b+.05,v*.5,'square',2600,.012)});
      /* tip-toe plucks in the quiet bars */
      if(k<4)[0,.75,1.5].forEach((q,i)=>note([76,79,83][i]-(k>1?2:0),T+q*b,.16,.13,'triangle',3000));
      const x=oc,part=(await new Promise((res,rej)=>{x.oncomplete=e=>res(e.renderedBuffer);const q=x.startRendering();if(q&&q.catch)q.catch(rej)})).getChannelData(0),at=Math.round(k*4*b*SR);for(let i=0;i<part.length;i++)o[(at+i)%n]+=part[i]}
    /* the ringing after the last bar is folded onto the first one, so that the loop has no seam */
    let pk=0;for(let i=0;i<n;i++)pk=Math.max(pk,Math.abs(o[i]));/* soft limiting: the drums stop sticking out and the tune is heard even when it is quiet */for(let i=0;i<n;i++)o[i]=Math.tanh(o[i]/(pk||1)*2.6);return out}
  const pol=()=>S.data&&S.data.pol&&document.getElementById('polw')?S.data.pol:null;
  const want=()=>{const p=pol();return !!p&&!off()&&!SFX.muted&&!S.overlay&&!p.sing&&!p.quiet&&!document.hidden&&!REC.stream&&!REC.stopNow};
  function tick(){if(!pol()&&iv){clearInterval(iv);iv=0}const w=want();if(w)play();else hush()}
  function play(){try{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();g=ac.createGain();g.gain.value=0;g.connect(ac.destination)}
      if(!buf){if(!busy){busy=true;compose().then(b=>{buf=b;tick()}).catch(()=>{})}return}
      if(!src){src=ac.createBufferSource();src.buffer=buf;src.loop=true;src.connect(g);src.start()}
      const p=pol();src.playbackRate.value=p&&p.ph==='drive'?1.12:1;clearTimeout(cutT);cutT=0;
      if(ac.state!=='running'){const r=ac.resume();if(r&&r.catch)r.catch(()=>{})}
      if(!onNow){onNow=true;const t=ac.currentTime;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(VOL,t+.6)}}catch(e){}}
  function hush(){if(!ac||!onNow)return;onNow=false;try{const t=ac.currentTime;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(0,t+.12);cutT=setTimeout(()=>{if(!onNow)ac.suspend()},170)}catch(e){}}
  const label=()=>off()?'🔇 מוזיקה כבויה':'🎵 מוזיקה פועלת';
  document.addEventListener('visibilitychange',()=>{if(iv)tick()});document.addEventListener('pointerdown',()=>{if(iv&&onNow&&ac&&ac.state!=='running')ac.resume()});
  return{tick,label,start(){if(!iv)iv=setInterval(tick,150);tick()},flip(){store.set('polmus',off()?'1':'0');tick()},get info(){return{on:onNow,state:ac&&ac.state,buf,gain:g&&g.gain.value,iv}}}})();
window.polMusic=MUS;window.polPic=PIC;
window.polTile=sh=>`<button class="poltile" id="poltile" type="button" style="background-image:url(${PIC('night.jpg')})"><span>🚓 השוטר והגנבים<small>${sh?'משפטים עם ש: השוטר תפס את הגנב שמחזיק עוגה…':'תופסים גנבים בעיר הגדולה עם E ו־A'}</small></span><img src="${PIC('c1.png')}" alt=""><img src="${PIC('d1.png')}" alt=""></button>`;
window.polStart=(d,mode)=>{const sh=mode==='sh'||mode==='r'||mode==='ts';if(!sh)S.stage='vowel';S.recDl=false;if(sh)loadScriptOnce(mode==='ts'?'tts-ts.js?v=1':'tts-pol.js?v=2',()=>{});d.pol={ph:'city',n:0,j:0,mode:mode||'ae',sg:signs(),js:signs(),vo:[],busy:false};
  };

window.renderPolice=function(d,shell){if(d.pol.mode==='esc'){if(window.renderEscape)renderEscape(d,shell);return}
  if(!READY){shell(`<div class="card stage" style="text-align:center"><p style="font-size:54px;margin:20px 0 6px">🚓</p><p style="font-size:22px;margin:0 0 14px">השוטרים מתכוננים… עוד רגע מתחילים!</p><div style="width:min(320px,80%);height:16px;margin:0 auto 24px;border-radius:9px;background:rgba(0,0,0,.12);overflow:hidden"><div id="polload" style="height:100%;width:${got/ALL.length*100}%;background:#2f9df0;transition:width .3s"></div></div></div>`);ready.then(()=>{if(S.data===d&&d.pol)render()});return}
  const p=d.pol,H=window.VOWEL_IMG||{};p.quiet=p.sing=false;const rr=p.mode==='r',tt=p.mode==='ts',sh=rr||tt||p.mode==='sh',out=()=>{const own=d.game&&['polsh','polr','polts'].includes(d.game.kind);d.pol=null;if(own)go(d.from||'mine');else render()};
  /* the little bubble above a thief / his cell: the hand sign with its letter, or the letter ש */
  const mark=v=>tt?'<span class="polsh">צ</span>':rr?'<span class="polsh">ר</span>':sh?'<span class="polsh">שׁ</span>':hand(v)+`<span>${v.toUpperCase()}</span>`;
  const hand=v=>H[v]?`<img src="${H[v]}" alt="">`:(v==='a'?'✋':'🫳');
  const done=p.ph==='jail'?p.j:p.n;
  shell(`<div class="card stage"><div class="row" style="justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px"><button class="btn ghost" id="polback" type="button">→ לכל המשחקים</button><h2 style="margin:0">🚓 השוטר והגנבים</h2><button class="btn ghost polmus" id="polmus" type="button">${MUS.label()}</button><span class="pzprog" id="polnum">${done} / ${TOTAL}</span></div>
    <p class="muted" id="polhelp" style="text-align:center;margin:8px 0 2px;font-size:clamp(16px,2.6vw,21px)"></p>
    <div class="polcount" id="polcount">${Array.from({length:TOTAL},(x,i)=>`<i class="${i<done?'on':''}">${p.ph==='jail'?'🔒':'🚨'}</i>`).join('')}</div>
    <div class="polwrap" id="polwrap"><div class="polw" id="polw"></div></div><div class="polfoot" id="polfoot"></div></div>`);
  const $=id=>document.getElementById(id),W=$('polw'),wrap=$('polwrap');
  const live=()=>S.data===d&&d.pol===p&&W.isConnected;
  const later=(f,ms)=>{const t=setTimeout(()=>{if(live())f()},ms);TIMERS.push(t)},wait=ms=>new Promise(r=>later(r,ms));
  const help=t=>{$('polhelp').textContent=t};
  const size=()=>{if(!W.isConnected)return;const w=wrap.parentElement.clientWidth-parseFloat(getComputedStyle(wrap.parentElement).paddingLeft)*2,h=Math.round(Math.max(Math.min(w*9/16,innerHeight*.68),Math.min(330,innerHeight*.5)));if(W._h===h)return;W._h=h;W.style.height=h+'px';W.style.width=Math.round(h*16/9)+'px'};
  size();if(window.ResizeObserver)new ResizeObserver(()=>requestAnimationFrame(size)).observe(wrap.parentElement);
  const wide=()=>W.offsetWidth>wrap.clientWidth+4;
  const look=(x,smooth)=>{if(wide())wrap.scrollTo({left:W.offsetWidth*x/100-wrap.clientWidth/2,behavior:smooth===false?'auto':'smooth'})};
  $('polback').onclick=()=>{if(S.overlay)return;out()};
  $('polmus').onclick=e=>{MUS.flip();e.currentTarget.textContent=MUS.label()};MUS.start();
  /* a figure standing on the ground: x,y = its feet, in % of the picture */
  const fig=(src,x,y,h,cls)=>{const e=document.createElement('div');e.className='pols '+(cls||'');e.style.cssText=`left:${x}%;top:${y}%;height:${h}%`;e.innerHTML=`<img src="${PIC(src)}" alt="">`;W.appendChild(e);return e};
  const pic=(e,src)=>{e.firstChild.src=PIC(src)};
  const mv=(e,o,ms,ease)=>{void e.offsetWidth;e.style.transition=['left','top','height','width'].map(k=>`${k} ${ms}ms ${ease||'linear'}`).join(',');for(const k in o)e.style[k]=o[k]+'%';return wait(ms+30)};
  const bits=(x,y,list,n)=>{for(let i=0;i<n;i++){const s=document.createElement('span'),a=Math.random()*6.283,r=60+Math.random()*150;s.className='polbit';s.textContent=list[i%list.length];s.style.left=x+'%';s.style.top=y+'%';s.style.setProperty('--x',Math.cos(a)*r+'px');s.style.setProperty('--y',Math.sin(a)*r+'px');W.appendChild(s);setTimeout(()=>s.remove(),1250)}};
  /* the van; the windows hold 3 + 3 + 2 heads, the policeman drives */
  const headPos=i=>{const g=Math.floor(i/3),n=g===2?2:3,a=[7.2,29.4,50.6][g],w=[19.6,18.4,18.2][g]/n;return `left:${a+(i%3)*w}%;width:${w}%`};
  const van=(x,y,w,heads,drv)=>{const e=document.createElement('div');e.className='polvan';e.style.cssText=`left:${x}%;top:${y}%;width:${w}%`;e.innerHTML=`<img src="${PIC('van.png')}" alt=""><div class="lamp"></div><div class="polhead drv">${drv?`<img src="${PIC('c0.png')}" alt="">`:''}</div>`+Array.from({length:heads},(q,i)=>`<div class="polhead" style="${headPos(i)}"><img src="${TH(i)}" alt=""></div>`).join('');W.appendChild(e);return e};
  /* the child sees the hand sign and says A or E; the recording is kept only in this page */
  const speak=(v,i,title,cb)=>{const ov=document.createElement('div');ov.className='overlay';
    ov.innerHTML=sh?`<div class="card stage pop-in pzsay polsay"><p class="muted" style="margin:0 0 4px;font-size:20px">${title}</p><div class="polrow"><img class="who cop" src="${PIC((tt?bare(v).startsWith('הכלב'):rr)&&p.ph==='city'?'d1.png':'c1.png')}" alt="">${i==null?`<img class="who" src="${PIC('van.png')}" alt="">`:`<img class="who" src="${TH(i)}" alt="">`}</div><div class="polsent" dir="rtl">${tt?tsHl(v):rr?rHl(v):shHl(v)}</div><button class="btn polhear" type="button">🔊 שומעים</button><div id="polrec"></div></div>`
      :`<div class="card stage pop-in pzsay polsay"><p class="muted" style="margin:0 0 4px;font-size:20px">${title}</p><div class="polrow"><img class="who" src="${TH(i)}" alt=""><div class="hand">${hand(v)}<b>${v.toUpperCase()}</b></div></div><div id="polrec"></div></div>`;
    document.body.appendChild(ov);S.overlay=true;MUS.tick();const host=ov.querySelector('#polrec');
    /* the site's voice says the sentence on request; it is cut when the recording starts, so it never gets into the child's recording */
    if(sh){const hb=ov.querySelector('.polhear');hb.onclick=()=>saySyl(v);new MutationObserver(()=>{if(host.querySelector('#recMsg,.ears')){hb.style.visibility='hidden';try{if(window._sylA)window._sylA.pause()}catch(e){}}}).observe(host,{childList:true})}
    const fin=()=>{ov.remove();S.overlay=false;if(!live())return;addStar();cb()};
    if(REC.state==='no'){host.innerHTML='<button class="btn leaf" type="button">⭐ אמרתי!</button>';host.firstChild.onclick=fin}
    else recStep(host,fin,{onBlob:b=>{if(b&&b.size)p.vo.push({i,v,b})}})};
  const tick=k=>{$('polnum').textContent=k+' / '+TOTAL;const c=$('polcount').children[k-1];if(c)c.className='on'};

  /* ---------- 1. the city ---------- */
  if(p.ph==='city'){
    let left=p.n,si=0;while(left>=SCENES[si].spots.length){left-=SCENES[si].spots.length;si++}
    const sc=SCENES[si],base=p.n-left;W.style.backgroundImage=`url(${PIC(sc.bg+'.jpg')})`;p.busy=false;
    if(p.sc!==si){p.sc=si;p.order=shuffle(sc.spots.map((x,i)=>i));p.got=[]}
    const ask=()=>help((si===0&&!p.n?'גנבים מתחבאים בעיר! מי מציץ? לוחצים עליו!':['מחפשים את הגנבים שמתחבאים ברחוב…','הגנבים ברחו לפארק! איפה הם?','כבר לילה… מי מתחבא בחושך?'][si])+(wide()?' (מחליקים עם האצבע ימינה ושמאלה)':''));ask();
    const cop=fig('c0.png',6,99,40,'idle'),dog=fig('d0.png',17,99.5,23,'idle');
    look(si===0?14:40,false);
    /* every hiding place keeps its own thief: spot k hides thief number base+k */
    sc.spots.forEach((s,k)=>{if(p.got.includes(k))return;const b=document.createElement('button'),i=base+k;b.type='button';b.className='polbtn polhide'+(s.side?' side':'');b.setAttribute('aria-label','גנב מתחבא');b.style.cssText=`left:${s.x}%;top:${s.y}%;width:${s.side?13:12}%;height:${s.h}%`;b.innerHTML=`<img src="${TH(i)}" alt="" style="height:${s.side?100:36/s.h*100}%;animation-delay:-${(p.order[k]*1.35+.6).toFixed(2)}s">`;W.appendChild(b);b.onclick=()=>{if(!p.busy&&!S.overlay)found(k,i,s,b)}});
    const found=async(k,i,s,b)=>{p.busy=true;const v=tt?TS.city[p.n]:rr?RR.city:sh?shSay('city',i):p.sg[p.n];SFX.boing();b.remove();look(s.x);
      const x=Math.max(27,Math.min(90,s.x)),t=fig('t'+i+'.png',s.x,s.y+14,34,'scare');t.style.zIndex=6;await mv(t,{left:x,top:97,height:46},450,'cubic-bezier(.3,-.4,.5,1)');
      help(rr||tt?'מצאנו גנב! מי ירוץ אחריו?':sh?'מצאנו גנב! מה הוא מחזיק?':'מצאנו גנב! מה כתוב לו?');t.insertAdjacentHTML('beforeend',`<div class="polbub">${mark(v)}</div>`);SFX.star();await wait(1100);
      speak(v,i,'אומרים – והכלב יוצא לתפוס אותו!',async()=>{t.querySelector('.polbub').remove();
        /* the policeman whistles, the thief runs away and the dog chases him */
        pic(cop,'c1.png');cop.classList.remove('idle');look(20);help('קָדִימָה, לִתְפֹּס! 🐕');SFX.siren();await wait(650);
        pic(dog,'d1.png');dog.className='pols dogrun';t.classList.remove('scare');t.classList.add('run');SFX.whoosh();look(75);
        const far=x>70?93:90;mv(t,{left:far},x>70?500:900);await mv(dog,{left:Math.max(20,far-26)},1000,'ease-in');
        t.classList.add('flip');dog.classList.add('flip');SFX.whoosh();look(50);mv(t,{left:44},950);dog.style.zIndex=4;await mv(dog,{left:58},950);
        const du=document.createElement('div');du.className='poldust';du.textContent='💨';du.style.cssText='left:48%;top:80%';W.appendChild(du);bits(48,78,['⭐','💥','🐾'],14);SFX.crack();
        t.classList.remove('run');t.classList.add('scare');await mv(dog,{left:52},180);await wait(500);pic(dog,'d2.png');dog.className='pols jump';help('נִתְפַּס! כל הכבוד לכלב! 🐶');SFX.good();await wait(700);du.remove();
        /* the van comes, he jumps in through the window */
        const vn=van(-34,101,54,p.n,true);vn.classList.add('on','go');SFX.siren();await mv(vn,{left:44},1200,'ease-out');vn.classList.remove('go');SFX.boing();
        t.style.zIndex=13;t.classList.add('flip');await mv(t,{left:40,top:60,height:34},260,'ease-out');await mv(t,{left:30+p.n*2,top:86,height:12},260,'ease-in');t.remove();
        vn.insertAdjacentHTML('beforeend',`<div class="polhead new" style="${headPos(p.n)}"><img src="${TH(p.n)}" alt=""></div>`);
        /* heads are shown in the order of catching */
        p.van=(p.van||[]);p.van.push(i);[...vn.querySelectorAll('.polhead:not(.drv) img')].forEach((im,q)=>{im.src=TH(p.van[q])});
        SFX.pop();p.got.push(k);p.n++;tick(p.n);help(p.n===TOTAL?'תפסנו את כולם!!! 🎉':'הגנב בניידת! 🚓');await wait(800);
        vn.classList.add('go');SFX.siren();pic(cop,'c2.png');look(80);await mv(vn,{left:140},1100,'ease-in');vn.remove();
        if(p.n===TOTAL){p.ph='drive';render();return}
        if(p.got.length===sc.spots.length){SFX.fanfare();bits(50,45,['⭐','🎉','✨'],24);await wait(900);render();return}
        pic(cop,'c0.png');cop.className='pols idle';pic(dog,'d1.png');dog.className='pols dogrun flip';await mv(dog,{left:17},700);pic(dog,'d0.png');dog.className='pols idle';p.busy=false;ask()})};
    return}

  /* ---------- 2. the drive ---------- */
  if(p.ph==='drive'){
    help('כל הגנבים בניידת! לוחצים על הסירנה – ונוסעים לכלא!');const order=p.van||[0,1,2,3,4,5,6,7];
    W.innerHTML=`<div class="polstrip" id="polstrip">${['day','day','day','day'].map(n=>`<i style="background-image:url(${PIC(n+'.jpg')})"></i>`).join('')}</div>`;
    const vn=van(50,101,72,TOTAL,true);[...vn.querySelectorAll('.polhead:not(.drv) img')].forEach((im,q)=>{im.src=TH(order[q])});
    look(50,false);let k=0;const dog=fig('d1.png',-20,99,24,'dogrun');dog.style.zIndex=13;
    /* the game with sh: the child presses "עכשיו לנסוע יותר מהר!", says it, and every time the van drives faster (GAS times) */
    if(sh){const GAS=5,SAY=['','ניי־נו־ניי־נו! יצאנו לדרך! לוחצים שוב, אומרים – ונוסעים יותר מהר! 🚓','יותר מהר! הכלב רץ איתנו! 🐕','עוד יותר מהר! 💨','וואו, איזו מהירות! עוד פעם אחת! ⚡','הכי מהר בעולם!!! 🔥'];
      help('כל הגנבים בניידת! לוחצים על הכפתור, אומרים – והניידת נוסעת מהר!');
      $('polfoot').innerHTML=`<div class="polgas"><div class="polspeed"><i id="polbar"></i><b id="polkm">0 קמ״ש</b></div><button class="btn coral polbig" id="polsir" type="button">${tt?bare(TS.drive[0]):rr?'אני רוצה יותר מהר!':'עכשיו לנסוע יותר מהר!'}</button></div>`;
      $('polsir').onclick=()=>{if(p.busy||S.overlay)return;p.busy=true;speak(tt?TS.drive[k]:rr?RR.drive:SH.drive,null,'אומרים – והניידת נוסעת יותר מהר!',async()=>{
        k++;SFX.siren();SFX.whoosh();W.classList.add('siren');vn.classList.add('on','go');const st=$('polstrip');st.classList.add('go');const an=st.getAnimations?st.getAnimations()[0]:null;if(an)an.updatePlaybackRate(k*1.2);
        st.style.filter=k>2?`blur(${(k-2)*1.1}px)`:'';$('polbar').style.width=k*100/GAS+'%';$('polkm').textContent=k*40+' קמ״ש';help(SAY[k]);
        const im=vn.firstChild;im.style.transition='transform .25s';im.style.transform=`skewX(${-k}deg)`;setTimeout(()=>{im.style.transform=''},300);
        for(let q=0;q<k*3;q++){const s=document.createElement('span');s.className='polwind';s.style.cssText=`top:${8+Math.random()*80}%;width:${10+k*6}%;animation-duration:${(.8-k*.09).toFixed(2)}s;animation-delay:${(q*.09).toFixed(2)}s`;W.appendChild(s);setTimeout(()=>s.remove(),2300)}
        bits(16,88,k>=4?['🔥','💨']:['💨'],5+k*2);if(k===1)mv(dog,{left:12},1200,'ease-out');
        if(k<GAS){if(tt)$('polsir').textContent=bare(TS.drive[k]);await wait(900);p.busy=false;return}
        $('polsir').disabled=true;await wait(1700);help('מגיעים לבית הסוהר… 🏰');SFX.launch();mv(dog,{left:125},900,'ease-in');await mv(vn,{left:150},900,'ease-in');p.ph='jail';p.j=0;p.busy=false;render()});p.busy=false};
      p.busy=false;return}
    $('polfoot').innerHTML='<button class="btn coral polbig" id="polsir" type="button">🚨 סירנה!</button>';
    $('polsir').onclick=async()=>{if(p.busy||S.overlay)return;k++;SFX.siren();SFX.whoosh();W.classList.add('siren');vn.classList.add('on','go');const st=$('polstrip');st.classList.add('go');const an=st.getAnimations?st.getAnimations()[0]:null;if(an)an.updatePlaybackRate(k);bits(16,88,['💨'],6);
      if(k===1){help('ניי־נו־ניי־נו! עוד סירנה – ונוסעים מהר יותר! 🚓');mv(dog,{left:12},1200,'ease-out')}
      if(k===2)help('הכלב רץ איתנו! עוד! 🐕');if(k===3)help('הכי מהר בעולם!!! עוד פעם אחת! 💨');
      if(k>=4){p.busy=true;$('polsir').disabled=true;help('מגיעים לכלא… 🏰');await wait(1600);SFX.launch();mv(dog,{left:125},1300,'ease-in');await mv(vn,{left:150},1300,'ease-in');p.ph='jail';p.j=0;p.busy=false;render()}};    p.busy=false;return}

  /* ---------- 3. the jail ---------- */
  W.style.backgroundImage=`url(${PIC('jail.jpg')})`;const order=p.van||[0,1,2,3,4,5,6,7];p.busy=false;
  const cells=CELLS.map((c,i)=>{const e=document.createElement('div');e.className='polcell'+(i<p.j?' shut':'');e.style.cssText=`left:${c.x}%;top:${c.y}%`;W.appendChild(e);return e});
  const inmates=[];const put=i=>{const t=fig('t'+order[i]+'.png',CELLS[i].x,CELLS[i].y-1.5,27);t.style.zIndex=3;inmates[i]=t;return t};
  for(let i=0;i<p.j;i++)put(i);
  const cop=fig('c0.png',5.5,100,40,'idle'),dog=fig('d0.png',94,100,24,'idle');dog.style.zIndex=cop.style.zIndex=7;
  const step=async()=>{if(p.j>=TOTAL){lockAll();return}
    const i=p.j,v=tt?TS.jail:rr?RR.jail:sh?shSay('jail',order[i]):p.js[i];p.busy=true;help(i?'מי הבא בתור? לוחצים על הגנב!':'הגענו לכלא! לוחצים על הגנב, אומרים – והוא נכנס לתא!');look(50);
    const b=document.createElement('button');b.type='button';b.className='polbtn pols run';b.setAttribute('aria-label','הגנב הבא');b.style.cssText='left:-12%;top:100%;height:50%;z-index:8';b.innerHTML=`<img src="${TH(order[i])}" alt="">`;W.appendChild(b);
    await mv(b,{left:50},900,'ease-out');b.classList.remove('run');b.classList.add('idle');b.insertAdjacentHTML('beforeend',`<div class="polbub">${mark(v)}</div>`);p.busy=false;
    b.onclick=()=>{if(p.busy||S.overlay)return;p.busy=true;SFX.pop();speak(v,order[i],'אומרים – והוא נכנס לתא!',async()=>{const c=CELLS[i];b.querySelector('.polbub').remove();b.classList.remove('idle');b.classList.add('scare');pic(cop,'c1.png');SFX.whoosh();look(c.x);
      await mv(b,{left:(50+c.x)/2,top:Math.max(48,c.y-14),height:40},330,'ease-out');await mv(b,{left:c.x,top:c.y-1.5,height:27},330,'ease-in');b.remove();put(i).classList.add('scare');
      cells[i].classList.add('shut');SFX.crack();await wait(330);bits(c.x,c.y-14,['⭐','✨'],10);SFX.good();p.j++;tick(p.j);help(['הדלת נסגרה! 🔒','יופי! עוד אחד בתא!','נכנס! 😄'][i%3]);await wait(750);pic(cop,'c0.png');step()})}};
  const lockAll=()=>{help('כולם בפנים! לוחצים על המפתח – ונועלים את כל הדלתות!');look(50);p.busy=false;
    $('polfoot').innerHTML='<button class="btn sun polbig" id="polkey" type="button">🔑 נועלים!</button>';
    $('polkey').onclick=async()=>{if(p.busy)return;p.busy=p.quiet=true;MUS.tick();$('polfoot').innerHTML='';later(()=>{p.quiet=false},9500);
      for(let i=0;i<TOTAL;i++){const s=document.createElement('span');s.className='pollock';s.textContent='🔒';s.style.cssText=`left:${CELLS[i].x}%;top:${CELLS[i].y-15}%`;W.appendChild(s);SFX.pop();bits(CELLS[i].x,CELLS[i].y-15,['✨'],5);await wait(230)}
      await wait(300);SFX.fanfare();pic(cop,'c2.png');cop.className='pols jump';pic(dog,'d2.png');dog.className='pols jump';mv(cop,{left:38,height:58},700,'ease-out');mv(dog,{left:64,height:36},700,'ease-out');
      W.classList.add('siren');later(()=>W.classList.remove('siren'),2500);pzRain(['🏅','🚓','⭐','🎉','🐾']);pzCheer();later(pzTune,1800);for(let q=0;q<7;q++)later(()=>bits(12+Math.random()*76,15+Math.random()*50,['🌟','⭐','🎉','✨'],14),q*450);
      help('העיר הגדולה בטוחה! 🏙️');await wait(3200);
      mv(cop,{left:5.5,height:40},600);mv(dog,{left:94,height:24},600);all('.pollock').forEach(e=>e.remove());
      inmates.forEach((t,i)=>{const b=document.createElement('button');b.type='button';b.className='polbtn';b.setAttribute('aria-label','שומעים את הקול');b.style.cssText=`left:${CELLS[i].x-6.6}%;top:${CELLS[i].y-33}%;width:13.2%;height:33%;z-index:6`;W.appendChild(b);b.onclick=async()=>{if(p.sing)return;p.sing=true;p.quiet=false;MUS.tick();t.className='pols jump';SFX.boing();const mine=p.vo.filter(o=>o.i===order[i]);for(const o of mine){if(!live())break;const u=document.createElement('div');u.className='polbub';u.style.cssText=`left:${CELLS[i].x}%;bottom:auto;top:${CELLS[i].y-44}%`;u.innerHTML=mark(o.v);W.appendChild(u);await REC.play(o.b);u.remove()}if(!mine.length)await sleep(900);p.sing=false;t.className='pols'}});
      p.busy=false;$('polfoot').innerHTML=`<div class="pzfmsg polwow">תפסתם את כל הגנבים והכנסתם אותם לכלא! איזה שוטרים אלופים! 🏅</div>${p.vo.length?'<p class="muted" style="margin:0">לוחצים על גנב בתא – ושומעים את הקול שלך 🎤</p>':''}<div class="row">${!sh&&window.escStart?'<button class="btn coral polbig" id="polnext" type="button">🐯 ההמשך: הגנבים בורחים!</button>':''}<button class="btn sun" id="polagain" type="button">🔄 עוד פעם</button><button class="btn leaf" id="polmenu" type="button">משחק אחר</button></div>`;
      $('polagain').onclick=()=>{polStart(d,p.mode);render()};{const x=$('polnext');if(x)x.onclick=()=>{escStart(d);render()}}$('polmenu').onclick=out;try{logEv('סיום משחק',titleFor()+(d.game&&!['polsh','polr','polts'].includes(d.game.kind)?' – השוטר והגנבים':''),'')}catch(e){}}};
  const all=q=>[...W.querySelectorAll(q)];
  look(50,false);step()};
})();
