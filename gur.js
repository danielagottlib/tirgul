/* "הגור חופר בור" - a short story where several words of every sentence end with ר.
   Every step: tap the puppy, say the sentence, and then do it yourself (dig with the finger, pull the puppy out).
   No other hard sound: no ל in any sentence, no ר at the start or in the middle of a word.
   renderGur(d,shell,opt): opt.next / opt.home are used by the daily programme. */
(function(){
const PIC={d0:'pol-d0.png',d1:'pol-d1.png',d2:'pol-d2.png',bear:'tk-bear.png',b2:'k3-d4.png',b3:'k3-d5.png',crown:'k2-crown.png',bg:'pol-park.jpg',bg2:'k2-yard.jpg'};
const ALT={d0:['d2','d1'],d1:['d0','d2'],d2:['d0','d1'],b2:['bear','b3'],b3:['b2','bear'],bg:['bg2']};
/* [sentence, picture on the card, what happens after it, what to do] */
const ST=[
 ['הַגּוּר חוֹפֵר בּוֹר','@pol-d2','dig','עוזרים לגור לחפור! מזיזים את האצבע על האדמה, הלוך וחזור'],
 ['הַגּוּר חוֹפֵר מַהֵר','@pol-d1','dig2','מהר מהר! חופרים עוד'],
 ['הַגּוּר בְּתוֹךְ הַבּוֹר!','@pol-d0','jump',''],
 ['הַגּוּר אוֹמֵר: קַר!','@pol-d0','cold',''],
 ['חָבֵר עוֹזֵר!','@k3-d4','friend',''],
 ['הַגּוּר יוֹצֵא מֵהַבּוֹר!','@pol-d2','pull','תופסים את הגור ומושכים אותו למעלה, החוצה'],
 ['הַגּוּר חוֹפֵר עוֹד בּוֹר','@pol-d1','dig3','משהו נוצץ באדמה! חופרים בור חדש'],
 ['בַּבּוֹר יֵשׁ אוֹצָר!','@k2-crown','gold',''],
 ['הִנֵּה עוֹד גּוּר!','@pol-d0','end',''],
 ['הַגּוּר סוֹגֵר אֶת הַבּוֹר','@pol-d1','fill','מחזירים את האדמה לבור! מזיזים את האצבע על האדמה, הלוך וחזור'],
 ['הַגּוּר סוֹגֵר עוֹד בּוֹר','@pol-d2','fill2','עכשיו הבור השני! מחזירים את כל האדמה'],
 ['הַגּוּר גָּמַר!','@pol-d0','gmar',''],
 ['אֵין עוֹד בּוֹר!','@pol-d0','close','']];
window.GUR_TXT=ST.map(s=>s[0]);
const TAP=['לוחצים על הגור','הבור עוד קטן! לוחצים על הגור','אופס! הגור נפל פנימה. לוחצים עליו','יורד ערב וקריר בפנים… לוחצים על הגור','מי יבוא? לוחצים על הגור','הדובי כאן! לוחצים על הגור','איזה מזל! לוחצים על הגור','מה מציץ מהאדמה? לוחצים על הבור','רגע… משהו זז בפנים! לוחצים על הבור','איזה בלגן בגינה! צריך לסגור. לוחצים על הגור','נשאר עוד בור פתוח! לוחצים על הגור','שני הבורות סגורים! לוחצים על הגור','הכול סגור ויפה! לוחצים על הגור'];
const CSS=`.guo{position:relative;margin:6px auto 0;overflow:hidden;border-radius:26px;box-shadow:0 10px 30px rgba(0,0,0,.3);background:#7fae5a;touch-action:none;user-select:none;-webkit-user-select:none}.guo canvas{display:block;width:100%;height:100%;touch-action:none;cursor:pointer}
.guh{min-height:1.6em;margin:8px 0 0;text-align:center;font-weight:800;font-size:clamp(18px,2.6vw,25px);color:#22305c}.gudots{display:flex;gap:6px;justify-content:center;margin:6px 0}.gudots i{width:15px;height:15px;border-radius:50%;background:#d5dbe6}.gudots i.on{background:#35c46a}`;
{const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s)}
['tts-plan.js?v=4','tts-plan2.js?v=1','tts-plan3.js?v=1','tts-kpt.js?v=3'].forEach(f=>loadScriptOnce(f,()=>{}));
const $=i=>document.getElementById(i),IMG={};let P0=null;
const pics=()=>P0||(P0=Promise.race([Promise.all(Object.keys(PIC).map(k=>new Promise(r=>{const i=new Image();i.onload=i.onerror=()=>{if(i.naturalWidth>=20)IMG[k]=i;r()};i.src='scn/'+PIC[k]}))),new Promise(r=>setTimeout(r,15000))]).then(()=>{Object.keys(ALT).forEach(k=>{if(!IMG[k]){const a=ALT[k].find(x=>IMG[x]);if(a)IMG[k]=IMG[a]}})}));
const SAY={id:'gur',grp:'gur',hl:'r',s:''};

window.renderGur=function(d,shell,opt){opt=opt||{};
  const p=d.gu||(d.gu={k:0,mode:'tap'});
  shell(`<div class="card stage"><div class="row" style="justify-content:space-between;align-items:center;margin:0"><button class="ghost" id="pzback" type="button">→ ${opt.home?'לאימון היומי':'חזרה'}</button><b style="font-size:22px">🐶 הגור חופר בור</b></div><div class="gudots">${ST.map((s,i)=>`<i class="${i<p.k?'on':''}"></i>`).join('')}</div><div class="guo" id="guo"><canvas id="gucv"></canvas></div><p class="guh" id="guh">⏳</p><div class="row" id="guend" style="display:none"></div></div>`);
  $('pzback').onclick=()=>{d.gu=null;opt.home?opt.home():document.getElementById('back')?document.getElementById('back').click():go('home')};
  pics().then(()=>{if(S.data===d&&d.gu===p&&$('gucv'))run()});
  function run(){
    const O=$('guo'),cv=$('gucv'),x=cv.getContext('2d'),PH=O.parentElement.clientWidth<600,W=PH?430:960,H=PH?520:520,GR=H-105;
    const fit=()=>{if(!O.isConnected)return;const c=getComputedStyle(O.parentElement),w=O.parentElement.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight),k=Math.min(w/W,Math.max(300,innerHeight*.62)/H);if(Math.abs((O._k||0)-k)<.003)return;O._k=k;O.style.width=W*k+'px';O.style.height=H*k+'px';const r=Math.min(2,window.devicePixelRatio||1)*k;cv.width=Math.round(W*r);cv.height=Math.round(H*r);x.setTransform(cv.width/W,0,0,cv.height/H,0,0)};
    fit();if(window.ResizeObserver)new ResizeObserver(()=>requestAnimationFrame(fit)).observe(O.parentElement);
    const DW=PH?150:190,h1=PH?285:600,h2=PH?125:300;
    /* w = the world: two holes (0..1 deep), the puppy, the friend, evening light */
    const w=p.w||(p.w={a:0,b:0,x:h1-(PH?130:190),y:0,pic:'d0',f:1,fr:W+160,dark:0,gold:0,pup:0,shake:0,mom:0}),fx=p.fx||(p.fx=[]);let T=0,drag=null,anim=null;
    const hint=t=>{const e=$('guh');if(e)e.textContent=t};
    const R=(a,b)=>a+Math.random()*(b-a);
    const depthY=()=>DW*.62;
    const dirt=(X,n)=>{for(let i=0;i<n;i++)fx.push({c:['#6b4423','#8a5a30','#54351b'][i%3],x:X+R(-40,40),y:GR,vx:R(-190,190),vy:R(-380,-160),g:760,l:R(.6,1),s:R(5,12)})};
    const go2=(ms,f,end)=>{let t0=T;anim=()=>{const u=Math.min(1,(T-t0)*1000/ms);f(u);if(u>=1){anim=null;end&&end()}}};
    const next=()=>{p.k++;p.mode='tap';const D=O.parentElement.querySelectorAll('.gudots i');D.forEach((e,i)=>e.className=i<p.k?'on':'');SFX.star&&SFX.star();hint('👆 '+TAP[p.k])};
    const act=()=>{const a=ST[p.k][2];
      if(a==='dig'||a==='dig2'||a==='dig3'){p.mode='dig';p.g=0;hint('⛏️ '+ST[p.k][3]);if(a==='dig3'){w.pic='d1';w.f=-1;p.mode='wait';const x0=w.x;go2(900,u=>{w.x=x0+(h2+(PH?105:170)-x0)*u;w.y=-Math.abs(Math.sin(u*9))*22},()=>{w.y=0;w.pic='d2';p.mode='dig'})}else{w.pic='d2';w.f=1}}
      else if(a==='jump'){p.mode='wait';let n=0;const j=()=>go2(650,u=>{w.y=depthY()-Math.sin(u*Math.PI)*62},()=>{SFX.boing&&SFX.boing();if(++n<3)j();else{hint('הגור קופץ וקופץ… וזה גבוה מדי!');setTimeout(()=>alive()&&next(),1300)}});j();go2}
      else if(a==='cold'){p.mode='wait';go2(1900,u=>{w.dark=u*.42;w.shake=1;if(Math.random()<.12)fx.push({t:'❄️',x:w.x+R(-70,70),y:GR-R(120,170),vx:R(-12,12),vy:50,l:1.3,s:22})},()=>next())}
      else if(a==='friend'){p.mode='wait';go2(1900,u=>{w.fr=W+160+(h1+(PH?88:215)-W-160)*u;w.fy=-Math.abs(Math.sin(u*16))*12},()=>{w.fy=0;w.frHi=1;SFX.good();next()})}
      else if(a==='pull'){p.mode='pull';hint('✋ '+ST[p.k][3])}
      else if(a==='gold'){p.mode='wait';SFX.fanfare&&SFX.fanfare();go2(1500,u=>{w.gold=u;if(Math.random()<.3)fx.push({t:'✨',x:h2+R(-80,80),y:GR-R(20,150),vx:0,vy:-40,l:.8,s:24})},()=>{w.trem=1;next()})}
      else if(a==='fill'||a==='fill2'){p.mode='dig';p.g=0;w.pic='d2';w.f=a==='fill'?-1:1;hint('🐾 '+ST[p.k][3])}
      else if(a==='gmar'){p.mode='wait';w.pic='d1';SFX.fanfare&&SFX.fanfare();go2(1700,u=>{w.y=-Math.abs(Math.sin(u*Math.PI*3))*48;if(Math.random()<.25)fx.push({t:'⭐',x:w.x+R(-90,90),y:GR-R(40,190),vx:0,vy:-40,l:.8,s:24})},()=>{w.y=0;w.pic='d0';next()})}
      else if(a==='close'){p.mode='wait';w.pic='d0';w.flo=.01;SFX.fanfare&&SFX.fanfare();go2(1500,u=>{w.flo=u},()=>{hint('רגע… מה הגור הקטן עושה שם?');setTimeout(()=>{if(!alive())return;w.dig2=1;let n=0;go2(2300,u=>{w.b=u*.55;w.flo2=1-u;if(++n%7===0){dirt(h2,4);SFX.tick&&SFX.tick()}},()=>{w.dig2=0;w.dance=1;finish()})},1300)})}
      else if(a==='end'){p.mode='wait';w.trem=0;dirt(h2,26);SFX.boing&&SFX.boing();go2(1100,u=>{w.pup=u;if(u>.3)w.dark=.42*(1-u)},()=>{hint('הפתעה! בתוך האוצר התחבא גור קטן עם כתר! 👑');SFX.fanfare&&SFX.fanfare();setTimeout(()=>{if(!alive())return;go2(1000,u=>{w.out=u;w.gold=1-u},()=>{w.gold=0;next()})},1500)})}};
    const fall=()=>{p.mode='wait';hint('אוי… האדמה זזה!');const x0=w.x;SFX.whoosh&&SFX.whoosh();go2(1100,u=>{w.x=x0+(h1-x0)*Math.min(1,u*1.6);w.y=u<.62?-Math.sin(u/.62*Math.PI)*70:depthY()*((u-.62)/.38);w.rot=u<.95?Math.sin(u*14)*.2:0},()=>{w.rot=0;w.in=1;w.pic='d0';SFX.boing&&SFX.boing();dirt(h1,16);setTimeout(()=>alive()&&next(),700)})};
    const finish=()=>{SFX.fanfare&&SFX.fanfare();hint('אוי לא… הגור הקטן חופר עוד בור! 😄');for(let i=0;i<46;i++)fx.push({t:['💎','⭐','🦴','🎉'][i%4],x:R(20,W-20),y:-R(20,700),vx:R(-20,20),vy:R(150,240),l:6,s:R(22,34)});
      p.done=1;p.k=ST.length;O.parentElement.querySelectorAll('.gudots i').forEach(e=>e.className='on');if(!p.paid){p.paid=1;addStar(3);if(!opt.next)try{logEv('סיום משחק','הגור חופר בור – ר בסוף מילה',3);if(S.gkey){const q=prog(),g=q.games[S.gkey]||(q.games[S.gkey]={s:0,d:0});g.d++;saveProg(q)}}catch(e){}}
      showEnd()};
    const showEnd=()=>{const e=$('guend');if(!e)return;e.style.display='';e.innerHTML=opt.next?'<button class="btn leaf" id="pzother" type="button">ממשיכים ←</button><button class="ghost" id="guag" type="button">🔁 עוד פעם</button>':'<button class="btn sun" id="guag" type="button">🔁 עוד פעם</button>';if($('pzother'))$('pzother').onclick=()=>{d.gu=null;opt.next()};$('guag').onclick=()=>{d.gu=null;render()}};
    const alive=()=>S.data===d&&d.gu===p&&cv.isConnected;
    const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
    const hx=a=>a==='dig3'||a==='fill'?h2:h1;
    const digAt=n=>{const a=ST[p.k][2],X=hx(a);p.g+=n;const u=Math.min(1,p.g/2100);if(a==='dig')w.a=u*.5;else if(a==='dig2')w.a=.5+u*.5;else if(a==='fill')w.b=.8*(1-u);else if(a==='fill2')w.a=1-u;else w.b=u*.8;if((p.gn=(p.gn||0)+n)>90){p.gn=0;dirt(X,5);SFX.tick&&SFX.tick();w.dg=.16}
      if(u>=1&&p.mode==='dig'){drag=null;SFX.good();if(a==='dig2')fall();else next()}};
    cv.onpointerdown=e=>{if(S.overlay||anim)return;try{cv.setPointerCapture(e.pointerId)}catch(_){}const[X,Y]=pos(e);
      if(p.mode==='tap'&&!p.done){const hole=p.k===7||p.k===8,tx=hole?h2:w.x,ok=Math.abs(X-tx)<DW*.8&&Y>GR-DW*1.35;if(!ok){hint('👆 '+TAP[p.k]);return}SFX.pop();p.mode='say';pzSay(SAY,[ST[p.k][1],ST[p.k][0]],()=>{if(alive())act()})}
      else if(p.mode==='dig'){drag=[X,Y];digAt(60)}
      else if(p.mode==='pull'&&Math.abs(X-w.x)<DW*.75&&Y>GR-DW*1.1){drag=[X,Y,w.y]}};
    cv.onpointermove=e=>{if(!drag)return;const[X,Y]=pos(e);if(p.mode==='dig'){const m=Math.hypot(X-drag[0],Y-drag[1]);drag=[X,Y];if(Y>GR-150)digAt(m)}
      else if(p.mode==='pull'){w.y=Math.max(-DW*.5,Math.min(depthY(),drag[2]+Y-drag[1]));if(w.y<-DW*.3){drag=null;p.mode='wait';w.in=0;const x0=w.x,y0=w.y;w.pic='d1';SFX.whoosh&&SFX.whoosh();go2(800,u=>{w.x=x0+(h1-(PH?125:190)-x0)*u;w.y=y0*(1-u)-Math.sin(u*Math.PI)*46},()=>{w.y=0;w.pic='d0';w.shake=0;w.dark=.18;SFX.good();next()})}}};
    cv.onpointerup=cv.onpointercancel=()=>{if(p.mode==='pull'&&drag){const y0=w.y;go2(260,u=>{w.y=y0+(depthY()-y0)*u})}drag=null};
    const img=(k,X,Y,wd,o)=>{const i=IMG[k];if(!i)return;o=o||{};const h=wd*i.naturalHeight/i.naturalWidth;x.save();x.translate(X,Y);if(o.r)x.rotate(o.r);x.scale(o.f||1,o.q||1);x.shadowColor='rgba(0,0,0,.28)';x.shadowBlur=8;x.shadowOffsetY=4;x.drawImage(i,-wd/2,-h,wd,h);x.restore();return h};
    const em=(t,X,Y,s)=>{x.save();x.font=s+'px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#000';x.fillText(t,X,Y);x.restore()};
    const rx=v=>(PH?.86:1)*(34+v*92),ry=v=>8+v*24;
    const pile=(X,v)=>{if(v<=.02)return;const q=(sx,s)=>{x.save();x.translate(X+sx,GR+6);x.scale(s,s);const g=x.createLinearGradient(0,-46,0,8);g.addColorStop(0,'#a87443');g.addColorStop(1,'#5d3b1e');x.fillStyle=g;x.beginPath();x.moveTo(-62,8);x.bezierCurveTo(-46,-18,-26,-44,0,-46);x.bezierCurveTo(26,-44,42,-16,62,8);x.closePath();x.fill();x.fillStyle='rgba(255,226,180,.25)';[[-18,-22,5],[8,-32,4],[22,-12,6],[-32,-4,4]].forEach(c=>{x.beginPath();x.arc(c[0],c[1],c[2],0,7);x.fill()});x.restore()};q(rx(v)+(PH?26:44),.35+v*.65)};
    const hole=(X,v)=>{if(v<=.02)return;const a=rx(v),b=ry(v);x.save();x.fillStyle='#8b5e34';x.beginPath();x.ellipse(X,GR,a+10,b+7,0,0,7);x.fill();const g=x.createLinearGradient(0,GR-b,0,GR+b);g.addColorStop(0,'#1d0f06');g.addColorStop(1,'#50311a');x.fillStyle=g;x.beginPath();x.ellipse(X,GR,a,b,0,0,7);x.fill();x.restore()};
    /* what stands in a hole is cut by its front edge */
    const inside=(X,v,f)=>{const a=rx(v),b=ry(v);x.save();x.beginPath();x.moveTo(X-a-300,-300);x.lineTo(X-a-300,GR);x.lineTo(X-a,GR);x.ellipse(X,GR,a,b,0,Math.PI,0,true);x.lineTo(X+a+300,GR);x.lineTo(X+a+300,-300);x.closePath();x.clip();f();x.restore()};
    const draw=()=>{x.clearRect(0,0,W,H);const b=IMG.bg;if(b){const k=Math.max(W/b.naturalWidth,H/b.naturalHeight),bw=b.naturalWidth*k,bh=b.naturalHeight*k;x.drawImage(b,(W-bw)/2,H-bh,bw,bh)}
      hole(h1,w.a);hole(h2,w.b);pile(h1,w.a);pile(h2-(PH?0:0),w.b);
      if(w.fr<W+150)img(w.dance?'b3':'b2',w.fr,GR+22+(w.fy||0)-(w.dance?Math.abs(Math.sin(T*6+1))*18:0),PH?112:165);
      const sh=w.shake?Math.sin(T*46)*2.6:0,dg=w.dg>0?Math.sin(T*40)*.1:0,dn=w.dance?Math.abs(Math.sin(T*7))*22:0;
      const pup=()=>img(w.pic,w.x+sh,GR+18+w.y-dn,DW*(w.pic==='d1'?1.15:1),{f:w.f,r:(w.rot||0)+dg});
      if(w.in&&w.y>-10)inside(h1,w.a,pup);else pup();
      if(w.gold>0){const u=Math.min(1,w.gold),t=w.trem?Math.sin(T*34)*3:0;inside(h2,w.b,()=>{[[-46,0],[-18,-14],[14,-10],[44,2]].forEach((c,i)=>em('💎',h2+c[0]*(PH?.8:1)+t,GR+44-u*50+c[1],PH?30:38));if(w.pup<=0&&IMG.crown)img('crown',h2+t,GR+52-u*62,PH?62:82)})}
      if(w.flo>0){const s=Math.min(1,w.flo)*(PH?26:34),F=(X,k)=>[[-46,4],[-22,16],[2,2],[26,15],[50,5]].forEach((c,i)=>{if(s*k>2)em(['🌼','🌷','🌻','🌸','🌼'][i],X+c[0]*(PH?.8:1),GR+c[1]-s*k*.3,s*k)});F(h1,1);F(h2,w.flo2===undefined?1:w.flo2)}
      if(w.out>0){const o=Math.min(1,w.out),pw=DW*.62,X=h2+(PH?-72:-150)*o,dj=w.dig2?Math.sin(T*30)*5:0,Y=GR+22-Math.sin(o*Math.PI)*70-(w.dance?Math.abs(Math.sin(T*8+2))*14:0),k=w.dig2?'d2':'d0',h=img(k,X+dj,Y,pw,{r:w.dig2?Math.sin(T*30)*.08:0})||0;if(IMG.crown&&k==='d0')img('crown',X-pw*.02,Y-h*.86,pw*.52)}
      else if(w.pup>0){const u=w.pup,Y=GR+DW*.62-Math.min(1,u*1.5)*DW*.68-(w.dance?Math.abs(Math.sin(T*8+2))*14:0),pw=DW*.62;inside(h2,w.b,()=>{const h=img('d0',h2,Y+10,pw)||0;if(IMG.crown)img('crown',h2-pw*.02,Y+10-h*.86,pw*.52)})}
      if(w.dark>0){x.fillStyle=`rgba(16,24,70,${w.dark})`;x.fillRect(0,0,W,H)}
      if(p.mode==='dig'&&!drag){const X=hx(ST[p.k][2])+Math.sin(T*4)*48;em('👆',X,GR+34,44)}
      if(p.mode==='pull'&&!drag)em('👆',w.x,GR-20-((T*70)%80),44);
      fx.forEach(f=>{x.globalAlpha=Math.min(1,f.l*2);if(f.t)em(f.t,f.x,f.y,f.s);else{x.fillStyle=f.c;x.beginPath();x.arc(f.x,f.y,f.s,0,7);x.fill()}x.globalAlpha=1})};
    let pr=performance.now();const frame=()=>{if(!alive())return;const n=performance.now(),dt=Math.min(.06,(n-pr)/1000);pr=n;T+=dt;if(anim)anim();if(w.dg>0)w.dg-=dt;
      for(let i=fx.length-1;i>=0;i--){const f=fx[i];f.l-=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;if(f.g)f.vy+=f.g*dt;if(f.l<=0||f.y>H+60)fx.splice(i,1)}
      draw();document.hidden?setTimeout(frame,60):requestAnimationFrame(frame)};
    p.dbg={w,h1,h2,GR,W,H};if(p.done)showEnd();else if(p.mode==='tap')hint('👆 '+TAP[p.k]);else if(p.mode!=='dig'&&p.mode!=='pull'){p.mode='tap';hint('👆 '+TAP[p.k])}
    frame()}
};
})();
