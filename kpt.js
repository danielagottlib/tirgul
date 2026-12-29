/* "חסר כפתור!" - a short story where several words of every sentence end with ר (hole, button, sews, mouse).
   Every step: tap, say the sentence, and then do it yourself (sew the hole with the needle, put the button in place and sew it).
   No other hard sound: no ל in any sentence, no ר at the start or in the middle of a word. */
(function(){
const PIC={coat:'kp-coat.jpg',room:'kp-room.jpg',bear0:'pol-d0.png',bear1:'pol-d1.png',bear2:'kp-bear2.png',m0:'kp-mouse0.png',m1:'kp-mouse1.png',m2:'kp-mouse2.png',btn:'kp-btn.png',ndl:'kp-needle.png',yard:'k2-yard.jpg'};
const ALT={bear0:['bear1','bear2'],bear1:['bear0'],bear2:['bear1'],m0:['m1','m2'],m1:['m0'],m2:['m0'],room:['yard']};
/* [sentence, picture on the card, what happens after it, what to tap, scene] */
const ST=[
 ['בַּבֶּגֶד יֵשׁ חוֹר!','@kp-coat','peek','משהו לא בסדר בבגד… מחפשים ולוחצים על המקום הקרוע','t'],
 ['בַּחוֹר יֵשׁ עַכְבָּר!','@kp-mouse1','run','מי זה שם בפנים? לוחצים עליו','t'],
 ['חָסֵר כַּפְ-תּוֹר!','@kp-btn','bear','העכבר ברח! ומה חסר באמצע הבגד? לוחצים על המקום הריק','t'],
 ['הַתּוֹפֵר סוֹגֵר אֶת הַחוֹר','@pol-d0','sew','הגור הוא התופר שלנו! לוחצים עליו','t'],
 ['אֵין עוֹד חוֹר!','@pol-d1','joy','איזה יופי, הכול תפור! לוחצים על הגור','t'],
 ['הָעַכְבָּר מַחְזִיר כַּפְ-תּוֹר','@kp-mouse0','give','מי חזר? לוחצים על העכבר','t'],
 ['הַגּוּר תּוֹפֵר כַּפְ-תּוֹר','@pol-d0','btn','לוחצים על הגור','t'],
 ['הַתּוֹפֵר סוֹגֵר אֶת הַכַּפְ-תּוֹר','@kp-btn','close','הכפתור תפור, אבל הבגד עוד פתוח! לוחצים על הגור','t'],
 ['הַתּוֹפֵר גָּמַר לִסְגּוֹר!','@pol-d1','fin','הכול סגור! לוחצים על הגור','t'],
 ['הַגּוּר הַתּוֹפֵר גָּמַר!','@pol-d0','gift','הבגד מוכן! למי הוא? לוחצים על הגור','t'],
 ['אֵיזֶה בֶּגֶד נֶהְדָּר!','@kp-bear2','pop','הגור תפר את הבגד בשביל הדובי! לוחצים על הדובי','r'],
 ['שׁוּב חָסֵר כַּפְ-תּוֹר!','@kp-btn','end','אופס! הכפתור עף! לוחצים על הדובי','r']];
const CSS=`.kpo{position:relative;margin:6px auto 0;overflow:hidden;border-radius:26px;box-shadow:0 10px 30px rgba(0,0,0,.3);background:#a9743f;touch-action:none;user-select:none;-webkit-user-select:none}.kpo canvas{display:block;width:100%;height:100%;touch-action:none;cursor:pointer}
.kph{min-height:1.6em;margin:8px 0 0;text-align:center;font-weight:800;font-size:clamp(18px,2.6vw,25px);color:#22305c}.kpdots{display:flex;gap:6px;justify-content:center;margin:6px 0}.kpdots i{width:15px;height:15px;border-radius:50%;background:#d5dbe6}.kpdots i.on{background:#35c46a}`;
{const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s)}
loadScriptOnce('tts-kpt.js?v=3',()=>{});
const $=i=>document.getElementById(i),IMG={};let P0=null;
const pics=()=>P0||(P0=Promise.race([Promise.all(Object.keys(PIC).map(k=>new Promise(r=>{const i=new Image();i.onload=i.onerror=()=>{if(i.naturalWidth>=20)IMG[k]=i;r()};i.src='scn/'+PIC[k]}))),new Promise(r=>setTimeout(r,15000))]).then(()=>{Object.keys(ALT).forEach(k=>{if(!IMG[k]){const a=ALT[k].find(x=>IMG[x]);if(a)IMG[k]=IMG[a]}})}));
const SAY={id:'kpt',grp:'kpt',hl:'r',s:''};

window.renderKpt=function(d,shell){
  const p=d.kp||(d.kp={k:0,mode:'tap'});
  shell(`<div class="card stage"><div class="row" style="justify-content:space-between;align-items:center;margin:0"><button class="ghost" id="pzback" type="button">→ חזרה</button><b style="font-size:22px">🧵 חסר כפתור!</b></div><div class="kpdots">${ST.map((s,i)=>`<i class="${i<p.k?'on':''}"></i>`).join('')}</div><div class="kpo" id="kpo"><canvas id="kpcv"></canvas></div><p class="kph" id="kph">⏳</p><div class="row" id="kpend" style="display:none"></div></div>`);
  $('pzback').onclick=()=>{d.kp=null;document.getElementById('back')?document.getElementById('back').click():go('home')};
  pics().then(()=>{if(S.data===d&&d.kp===p&&$('kpcv'))run()});
  function run(){
    const O=$('kpo'),cv=$('kpcv'),x=cv.getContext('2d'),PH=O.parentElement.clientWidth<600,W=PH?430:960,H=PH?520:540,FL=H-34;
    const fit=()=>{if(!O.isConnected)return;const c=getComputedStyle(O.parentElement),w=O.parentElement.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight),k=Math.min(w/W,Math.max(300,innerHeight*.62)/H);if(Math.abs((O._k||0)-k)<.003)return;O._k=k;O.style.width=W*k+'px';O.style.height=H*k+'px';const r=Math.min(2,window.devicePixelRatio||1)*k;cv.width=Math.round(W*r);cv.height=Math.round(H*r);cv._r=cv.width/W};
    fit();if(window.ResizeObserver)new ResizeObserver(()=>requestAnimationFrame(fit)).observe(O.parentElement);
    /* the coat picture covers the canvas; places on it are given as parts of the picture */
    const c=IMG.coat||{naturalWidth:16,naturalHeight:9},cs=Math.max(W/c.naturalWidth,H/c.naturalHeight),cw=c.naturalWidth*cs,ch=c.naturalHeight*cs,at=(u,v)=>[(W-cw)/2+cw*u,(H-ch)/2+ch*v];
    const HO=at(.628,.56),BU=at(.507,.515),BS=cw*.05,HR=cw*.037;
    const PT=[[-1,-.75],[1,-.6],[-1,-.15],[1,0],[-1,.45],[1,.6]].map(q=>[HO[0]+q[0]*HR*1.05,HO[1]+q[1]*HR*1.15]);
    const BH=[[-1,-1],[1,1],[1,-1],[-1,1]].map(q=>[BU[0]+q[0]*BS*.115,BU[1]+q[1]*BS*.115]);
    const bw=PH?118:172,mw=PH?92:128,BX=PH?58:112;
    /* w = the world: camera (z,cx,cy), mouse, bear, hole sewn so far, button */
    const w=p.w||(p.w={z:1,cx:W/2,cy:H/2,mo:0,bx:-bw,by:H+14,bp:'bear0',mx:W+mw,my:H-8,mp:null,s:0,b:null,bs:0,nx:0,ny:0,rb:0}),fx=p.fx||(p.fx=[]);let T=0,drag=null,anim=null;
    const hint=t=>{const e=$('kph');if(e)e.textContent=t},R=(a,b)=>a+Math.random()*(b-a),alive=()=>S.data===d&&d.kp===p&&cv.isConnected,ease=u=>u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
    const go2=(ms,f,end)=>{const t0=T;anim=()=>{const u=Math.min(1,(T-t0)*1000/ms);f(u);if(u>=1){anim=null;end&&end()}}};
    const cam=(z,X,Y,ms,end)=>{const a=[w.z,w.cx,w.cy];go2(ms,u=>{const e=ease(u);w.z=a[0]+(z-a[0])*e;w.cx=a[1]+(X-a[1])*e;w.cy=a[2]+(Y-a[2])*e},end)};
    const spark=(X,Y,n)=>{for(let i=0;i<n;i++)fx.push({t:'✨',x:X+R(-60,60),y:Y+R(-50,50),vx:R(-20,20),vy:R(-60,-20),l:R(.6,1.2),s:R(18,30)})};
    const next=()=>{p.k++;p.mode='tap';O.parentElement.querySelectorAll('.kpdots i').forEach((e,i)=>e.className=i<p.k?'on':'');SFX.star&&SFX.star();hint('👆 '+ST[p.k][3])};
    const wait=(ms,f)=>setTimeout(()=>alive()&&f(),ms);
    const rest=()=>PT[0]&&[HO[0]+HR*2.1,HO[1]+HR*1.4];
    const act=()=>{const a=ST[p.k][2];p.mode='wait';
      if(a==='peek'){SFX.boing&&SFX.boing();go2(900,u=>{w.mo=ease(u)},()=>{hint('יש! עכבר קטן מציץ מתוך החור!');wait(700,next)})}
      else if(a==='run'){SFX.whoosh&&SFX.whoosh();const x0=HO[0],y0=HO[1];go2(500,u=>{w.mo=1-u},()=>{w.mo=0;w.mp='m0';go2(1500,u=>{w.mx=x0+(W+mw-x0)*u;w.my=y0+(H-20-y0)*Math.min(1,u*1.6)-Math.abs(Math.sin(u*14))*26},()=>{w.mp=null;next()})})}
      else if(a==='bear'){go2(1200,u=>{w.bx=-bw+(BX+bw)*ease(u);w.by=H+14-Math.abs(Math.sin(u*9))*12},()=>{w.by=H+14;next()})}
      else if(a==='sew'){p.st=0;const r=rest();w.nx=r[0];w.ny=r[1];cam(PH?1.75:2,HO[0]+HR*.4,HO[1],800,()=>{p.mode='sew';hint('🪡 גוררים את המחט מנקודה לנקודה וסוגרים את החור')})}
      else if(a==='joy'){w.bp='bear1';SFX.good();spark(HO[0],HO[1],14);go2(1100,u=>{w.by=H+14-Math.abs(Math.sin(u*9))*26},()=>{w.by=H+14;w.mp='m0';const X=W-mw*.75;go2(1500,u=>{w.mx=W+mw-(W+mw-X)*u;w.my=H-8-Math.abs(Math.sin(u*14))*16},()=>{w.my=H-8;next()})})}
      else if(a==='give'){w.bp='bear0';w.b=[w.mx-mw*.25,H-70];w.mp='m1';const b0=w.b.slice(),b1=[W*(PH?.76:.74),H*(PH?.72:.8)];SFX.boing&&SFX.boing();go2(900,u=>{w.b=[b0[0]+(b1[0]-b0[0])*u,b0[1]+(b1[1]-b0[1])*u-Math.sin(u*Math.PI)*90];w.br=u*6.28},()=>{w.br=0;next()})}
      else if(a==='btn'){p.mode='put';hint('✋ גוררים את הכפתור למקום הריק באמצע הבגד')}
      else if(a==='close'){cam(PH?3:3.4,BU[0]+BS*.7,BU[1],800,()=>{w.slit=1;go2(700,u=>{w.b=[BU[0]+BS*1.55*ease(u),BU[1]]},()=>{p.mode='close';hint('✋ גוררים את הכפתור לתוך החור שלו – וסוגרים!')})})}
      else if(a==='fin'){w.bp='bear1';SFX.fanfare&&SFX.fanfare();spark(BU[0],BU[1],12);spark(HO[0],HO[1],8);go2(1500,u=>{w.by=H+14-Math.abs(Math.sin(u*12))*28},()=>{w.by=H+14;w.bp='bear0';next()})}
      else if(a==='gift'){w.bp='bear1';spark(BU[0],BU[1],14);go2(1300,u=>{w.by=H+14-Math.abs(Math.sin(u*10))*34},()=>{w.by=H+14;go2(900,u=>{w.fade=u},()=>{next();p.mode='wait';w.mp=null;go2(700,u=>{w.fade=1-u},()=>{w.fade=0;p.mode='tap'})})})}
      else if(a==='pop'){SFX.fanfare&&SFX.fanfare();go2(1700,u=>{w.jy=-Math.abs(Math.sin(u*9))*26},()=>{w.jy=0;hint('הדובי לוקח נשימה עמוקה מהאף…');go2(1500,u=>{w.puff=ease(u)*.14},()=>{SFX.pop();SFX.boing&&SFX.boing();w.gone=1;const q=btnAt();w.fb=[q[0],q[1]];go2(1500,u=>{w.puff=.14*(1-u);w.fb=[q[0]+(W-(PH?70:150)-q[0])*u,q[1]+(FL-26-q[1])*u-Math.abs(Math.sin(u*Math.PI*2.5))*(1-u*.7)*150];w.fr=u*12},()=>{w.puff=0;next()})})})}
      else if(a==='end'){hint('מי בא לקחת את הכפתור?');go2(1200,u=>{w.mp='m0';w.mx=W+mw+(w.fb[0]-W-mw)*u;w.my=FL-Math.abs(Math.sin(u*14))*14},()=>{w.mp='m2';w.fb=null;SFX.boing&&SFX.boing();w.ride=1;w.rx=w.mx;finish()})}};
    const closed=()=>{const b0=w.b.slice();p.mode='wait';go2(650,u=>{w.b=[b0[0]+(BU[0]-b0[0])*u,b0[1]+(BU[1]-b0[1])*u];w.sq=1-Math.sin(u*Math.PI)*.72},()=>{w.sq=1;w.b=BU.slice();w.slit=0;SFX.pop();SFX.good();spark(BU[0],BU[1],10);wait(800,()=>cam(1,W/2,H/2,700,next))})};
    const finish=()=>{SFX.fanfare&&SFX.fanfare();hint('העכבר מצא כדור חדש! 😄');for(let i=0;i<46;i++)fx.push({t:['🧵','⭐','🔴','🎉'][i%4],x:R(20,W-20),y:-R(20,700),vx:R(-20,20),vy:R(150,240),l:6,s:R(20,32)});p.done=1;p.k=ST.length;O.parentElement.querySelectorAll('.kpdots i').forEach(e=>e.className='on');
      if(!p.paid){p.paid=1;addStar(3);try{logEv('סיום משחק','חסר כפתור – ר בסוף מילה',3);if(S.gkey){const q=prog(),g=q.games[S.gkey]||(q.games[S.gkey]={s:0,d:0});g.d++;saveProg(q)}}catch(e){}}showEnd()};
    const showEnd=()=>{const e=$('kpend');if(!e)return;e.style.display='';e.innerHTML='<button class="btn sun" id="kpag" type="button">🔁 עוד פעם</button>';$('kpag').onclick=()=>{d.kp=null;render()}};
    const room=()=>p.done||ST[p.k][4]==='r';
    const RB=PH?190:270,rbx=W*.42,btnAt=()=>[rbx,FL-RB*1.65*.376];
    const pos=e=>{const r=cv.getBoundingClientRect(),X=(e.clientX-r.left)/r.width*W,Y=(e.clientY-r.top)/r.height*H;return[(X-W/2)/w.z+w.cx,(Y-H/2)/w.z+w.cy]};
    const near=(a,b,r)=>Math.hypot(a[0]-b[0],a[1]-b[1])<r;
    const target=()=>{const a=ST[p.k][2];return a==='peek'?[HO[0],HO[1],HR*1.9]:a==='run'?[HO[0],HO[1]-HR*.6,HR*2.4]:a==='bear'?[BU[0],BU[1],BS*1.1]:a==='give'?[w.mx,H-mw*.6,mw*.95]:a==='pop'||a==='end'?[rbx,FL-RB*.8,RB*.9]:[w.bx,H-bw*.6,bw*.95]};
    const sewn=()=>{p.st++;SFX.tick&&SFX.tick();SFX.blip&&SFX.blip();w.s=p.st/PT.length;if(p.st>=PT.length){drag=null;p.mode='wait';SFX.good();spark(HO[0],HO[1],8);wait(700,()=>cam(1,W/2,H/2,800,next))}};
    cv.onpointerdown=e=>{if(S.overlay||anim)return;try{cv.setPointerCapture(e.pointerId)}catch(_){}const q=pos(e);
      if(p.mode==='tap'&&!p.done){const t=target();if(!near(q,t,t[2])){hint('👆 '+ST[p.k][3]);return}SFX.pop();p.mode='say';pzSay(SAY,[ST[p.k][1],ST[p.k][0]],()=>{if(alive())act()})}
      else if(p.mode==='sew'){if(near(q,[w.nx+HR*.9,w.ny-HR*.9],HR*2)||near(q,[w.nx,w.ny],HR)){drag=[w.nx-q[0],w.ny-q[1]]}}
      else if(p.mode==='put'||p.mode==='close'){if(near(q,w.b,BS*(p.mode==='put'?1.5:.9)))drag=[w.b[0]-q[0],w.b[1]-q[1]]}
      else if(p.mode==='tie'){if(near(q,BH[w.bs],BS*.2)){w.bs++;SFX.tick&&SFX.tick();SFX.blip&&SFX.blip();if(w.bs>=4){p.mode='wait';SFX.good();spark(BU[0],BU[1],10);wait(800,()=>cam(1,W/2,H/2,700,next))}else hint('🪡 יופי! עוד חור בכפתור – לוחצים על הנקודה')}}};
    cv.onpointermove=e=>{if(!drag)return;const q=pos(e);if(p.mode==='sew'){w.nx=q[0]+drag[0];w.ny=q[1]+drag[1];if(near([w.nx,w.ny],PT[p.st],HR*.42))sewn()}
      else if(p.mode==='close'){w.b=[q[0]+drag[0],q[1]+drag[1]];if(near(w.b,BU,BS*.45)){drag=null;closed()}}
      else if(p.mode==='put'){w.b=[q[0]+drag[0],q[1]+drag[1]];if(near(w.b,BU,BS*.55)){drag=null;w.b=BU.slice();SFX.good();p.mode='wait';cam(PH?3.4:4,BU[0],BU[1],800,()=>{p.mode='tie';w.bs=0;hint('🪡 לוחצים על הנקודה בכל אחד מארבעת החורים ותופרים')})}}};
    cv.onpointerup=cv.onpointercancel=()=>{drag=null};
    const img=(k,X,Y,wd,o)=>{const i=IMG[k];if(!i)return 0;o=o||{};const h=wd*i.naturalHeight/i.naturalWidth;x.save();x.translate(X,Y);if(o.r)x.rotate(o.r);x.scale((o.f||1)*(o.sx||1),o.sy||1);if(!o.flat){x.shadowColor='rgba(0,0,0,.3)';x.shadowBlur=8;x.shadowOffsetY=4}if(o.mid)x.drawImage(i,-wd/2,-h/2,wd,h);else if(o.tip)x.drawImage(i,0,-h,wd,h);else x.drawImage(i,-wd/2,-h,wd,h);x.restore();return h};
    const em=(t,X,Y,s)=>{x.save();x.font=s+'px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#000';x.fillText(t,X,Y);x.restore()};
    /* the torn place: an uneven opening with loose threads, it gets narrower with every stitch */
    const EDGE=Array.from({length:18},(_,i)=>.86+((i*37)%11)/38);
    const tear=()=>{const k=1-w.s*.97;x.save();x.translate(HO[0],HO[1]);x.beginPath();EDGE.forEach((r,i)=>{const a=i/18*Math.PI*2,X=Math.cos(a)*HR*r*k*.92,Y=Math.sin(a)*HR*r*(1-.12*w.s);i?x.lineTo(X,Y):x.moveTo(X,Y)});x.closePath();x.lineJoin='round';x.lineWidth=HR*.16*(1-w.s*.6);x.strokeStyle='#2b7a2c';x.stroke();const g=x.createRadialGradient(0,0,2,0,0,HR);g.addColorStop(0,'#1a0f06');g.addColorStop(1,'#3a2410');x.fillStyle=g;x.fill();if(w.s<.9){x.lineWidth=1.6;x.strokeStyle='#58b34d';EDGE.forEach((r,i)=>{if(i%2)return;const a=i/18*Math.PI*2,c0=Math.cos(a),s0=Math.sin(a);x.beginPath();x.moveTo(c0*HR*r*k*.92,s0*HR*r);x.lineTo(c0*HR*(r-.3)*k*.92+3,s0*HR*(r-.3));x.stroke()})}
      if(w.mo>0){x.beginPath();x.moveTo(-HR*4,-HR*6);x.lineTo(HR*4,-HR*6);x.lineTo(HR*4,HR*.25);EDGE.slice(0,10).forEach((r,i)=>{const a=i/18*Math.PI*2;x.lineTo(Math.cos(a)*HR*r*.92,Math.sin(a)*HR*r)});x.lineTo(-HR*4,HR*.25);x.closePath();x.clip();img('m1',Math.sin(T*3)*2,HR*.75+HR*2.2*(1-w.mo),HR*2.15,{flat:1})}x.restore()};
    const thread=()=>{if(!p.st&&!w.s)return;const n=p.st===undefined?0:p.st;x.save();x.lineCap='round';x.strokeStyle='#c81e1e';x.lineWidth=HR*.11;x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=3;x.shadowOffsetY=1;x.beginPath();for(let i=0;i<n;i++)i?x.lineTo(PT[i][0]-(PT[i][0]-HO[0])*.35*w.s,PT[i][1]):x.moveTo(PT[i][0]-(PT[i][0]-HO[0])*.35*w.s,PT[i][1]);if(p.mode==='sew'&&n)x.quadraticCurveTo((PT[n-1][0]+w.nx)/2+6,(PT[n-1][1]+w.ny)/2+HR*.7,w.nx+HR*1.55,w.ny-HR*1.65);x.stroke();x.restore()};
    const dot=(q,r)=>{const s=r*(1+Math.sin(T*6)*.18);x.save();x.fillStyle='rgba(255,226,90,.95)';x.strokeStyle='#fff';x.lineWidth=r*.3;x.beginPath();x.arc(q[0],q[1],s,0,7);x.fill();x.stroke();x.restore()};
    const cover=k=>{const b=IMG[k];if(!b){x.fillStyle='#e9d3ad';x.fillRect(0,0,W,H);return}const s=Math.max(W/b.naturalWidth,H/b.naturalHeight),a=b.naturalWidth*s,h=b.naturalHeight*s;x.drawImage(b,(W-a)/2,(H-h)/2,a,h)};
    const draw=()=>{const r=cv._r;x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,W,H);
      if(!room()){x.save();x.translate(W/2,H/2);x.scale(w.z,w.z);x.translate(-w.cx,-w.cy);cover('coat');if(w.s<1||p.st)tear();thread();
        if(w.slit){x.save();x.lineCap='round';x.strokeStyle='#1f6b26';x.lineWidth=BS*.2;x.beginPath();x.moveTo(BU[0]-BS*.5,BU[1]);x.lineTo(BU[0]+BS*.5,BU[1]);x.stroke();x.strokeStyle='#0f2a10';x.lineWidth=BS*.1;x.stroke();x.restore()}
        if(w.b){img('btn',w.b[0],w.b[1],BS*(p.mode==='put'?1.5:p.k<6?1.5:1.18),{mid:1,r:w.br||0,sx:w.sq||1});if(w.bs>0){x.save();x.translate(w.b[0],w.b[1]);x.scale(w.sq||1,1);x.translate(-BU[0],-BU[1]);x.lineCap='round';x.strokeStyle='#ffe08a';x.lineWidth=BS*.055;x.beginPath();if(w.bs>1){x.moveTo(...BH[0]);x.lineTo(...BH[1])}if(w.bs>3){x.moveTo(...BH[2]);x.lineTo(...BH[3])}x.stroke();x.fillStyle='#ffe08a';BH.slice(0,w.bs).forEach(q=>{x.beginPath();x.arc(q[0],q[1],BS*.045,0,7);x.fill()});x.restore()}}
        if(p.mode==='sew'){dot(PT[p.st],HR*.17);img('ndl',w.nx,w.ny,HR*1.75,{tip:1});if(!drag&&!p.st)em('👆',w.nx+HR*1.1,w.ny-HR*.2+Math.sin(T*5)*5,HR*.8)}
        if(p.mode==='tie')dot(BH[w.bs],BS*.05);
        if(p.mode==='close'&&!drag)em('👈',w.b[0]-BS*.1+Math.sin(T*5)*BS*.12,w.b[1]+BS*.85,BS*.5);
        if(p.mode==='put'){dot(BU,BS*.2);if(!drag)em('👆',w.b[0]+6,w.b[1]+BS*.8+Math.sin(T*5)*6,40)}
        if(w.z<1.05||p.k!==3){if(w.bx>-bw*.9){img(w.bp,w.bx,w.by,bw);if(w.bp==='bear0')img('ndl',w.bx+bw*.28,w.by-bw*.12,bw*.42,{tip:1})}}
        if(w.mp)img(w.mp,w.mx,w.mp==='m1'?H+4:w.my,mw,{f:p.k===1?-1:1});x.restore()}
      else{cover('room');const q=w.puff||0;img('bear2',rbx,FL+(w.jy||0),RB,{sx:1+q,sy:1+q*.35});if(w.gone){const b=btnAt();x.save();x.fillStyle='#43a33a';x.beginPath();x.ellipse(b[0],b[1],RB*.052*(1+q),RB*.05,0,0,7);x.fill();x.restore()}
        if(w.fb)img('btn',w.fb[0],w.fb[1],PH?40:54,{mid:1,r:w.fr||0});
        if(w.mp&&!w.ride)img(w.mp,w.mx,w.my,mw);
        if(w.ride){const X=W/2+Math.cos(T*.9)*W*.36;w.rx+=(X-w.rx)*.06;img('m2',w.rx,FL+8-Math.abs(Math.sin(T*7))*10,mw*1.15,{r:Math.sin(T*5)*.12,f:Math.sin(T*.9)>0?1:-1})}}
      if(w.fade>0){x.fillStyle=`rgba(255,248,230,${w.fade})`;x.fillRect(0,0,W,H)}
      fx.forEach(f=>{x.globalAlpha=Math.min(1,f.l*2);em(f.t,f.x,f.y,f.s);x.globalAlpha=1})};
    let pr=performance.now();const frame=()=>{if(!alive())return;const n=performance.now(),dt=Math.min(.06,(n-pr)/1000);pr=n;T+=dt;if(anim)anim();
      for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.l-=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;if(f.l<=0||f.y>H+60)fx.splice(i,1)}
      draw();document.hidden?setTimeout(frame,60):requestAnimationFrame(frame)};
    p.dbg={w,W,H,HO,BU,PT,BH,HR,BS,target,anim:()=>!!anim,scr:q=>{const r=cv.getBoundingClientRect();return[r.left+((q[0]-w.cx)*w.z+W/2)/W*r.width,r.top+((q[1]-w.cy)*w.z+H/2)/H*r.height]}};
    if(p.done)showEnd();else{if(!['tap','sew','put','tie','close'].includes(p.mode))p.mode='tap';hint('👆 '+ST[p.k][3])}
    frame()}
};
})();
