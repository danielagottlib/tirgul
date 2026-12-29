/* more games for the closed-mouth camera game (cam.js): a race car, a bunny on a train, a fish school and a rocket.
   The camera, the lips and the stopping are all in cam.js; a theme here only says what moves and what is drawn.
   step(E,dt,sp) runs only while the mouth is closed. E = {G,x,W,H,PH,px,IMG,TOT,img,em,bg,pop,R,say,win,lose,tint}
   end(Q,t) draws the story at the end. Q = {x,W,H,PH,F,IMG,N,img,em,cover,h,once,L} */
(function(){
const lim=(v,a,b)=>Math.max(a,Math.min(b,v));
/* a rain of what was collected */
const rain=(Q,t,t0,e)=>{const D=Q.rn||(Q.rn=Array.from({length:Q.N},(q,i)=>({x:Math.random()*Q.W,t:i*.06,y:Q.F+18-Math.random()*26,r:Math.random()*2-1})));D.forEach(q=>{const u=t-t0-q.t;if(u>0)Q.em(e,q.x,Math.min(q.y,-30+u*u*420),30,q.r)})};
const hopY=(t,s,h)=>Math.abs(Math.sin(t*s))*h;
const T={};

/* ---------------- the race car ---------------- */
T.car={name:'מכונית המרוץ',icon:'🏎️',hero:['k4-track.jpg','k4-car0.png'],go1:'המכונית נוסעת',go:'וממשיכים לנסוע!',how:'👆 מזיזים את האצבע או את העכבר למעלה ולמטה: אוספים כוכבים, עוקפים מכוניות ועוקפים את ערמות הצמיגים.',
 gem:'⭐',gems:'כוכבים',goal:'🏁',bonus:'30 שניות מהאף! טורבו!',need:['car0','car1','car2','track','tyre','cup','cap','fire'],
 stages:[['track','יוצאים לדרך'],['track','שעת השקיעה'],['track','מסלול הלילה'],['track','הסיבוב האחרון']],
 lim:(W,H)=>[H*.57,H*.93],off:30,
 init(G,W,H){G.y=G.ty=H*.76;G.D=0;G.n2={star:1.2,tyre:4,car:6,gift:14}},
 step(E,dt,sp){const {G,W,H,PH,px,R}=E,n=G.n2,Y=i=>H*(.61+.15*i),lane=()=>Math.floor(Math.random()*3);if(G.mag>0)sp*=1.7;sp*=1.15;G.D+=sp*dt;const X=W+130,end=G.t>E.TOT-5;
  if(G.t>n.star){n.star=G.t+R(1.5,2.2);const l=G.ln=lane(),k=Math.floor(R(3,6));for(let i=0;i<k;i++)G.ob.push({k:'star',x:X+i*62,y:Y(l)})}
  if(G.t>n.tyre&&!end){n.tyre=G.t+R(3.6,5.2)-G.t/E.TOT;let l=lane();if(l===G.ln)l=(l+1)%3;G.ob.push({k:'tyre',x:X+40,y:Y(l)})}
  if(G.t>n.car&&!end){n.car=G.t+R(5,7.5);let l=lane();if(l===G.ln)l=(l+2)%3;G.ob.push({k:'car',p:Math.random()<.5?'car1':'car2',x:X+60,y:Y(l),v:.5})}
  if(G.t>n.gift&&!end){n.gift=G.t+R(15,22);G.ob.push({k:'gift',x:X,y:Y(lane())})}
  G.ob=G.ob.filter(o=>{if(o.fly){o.x+=o.vx*dt;o.yy=(o.yy||0)+o.vy*dt;o.vy+=700*dt;o.r=(o.r||0)+9*dt;return o.yy<500}
   o.x-=sp*(1-(o.v||0))*dt;const dx=o.x-px,near=Math.abs(o.y-G.y)<H*.075;
   if(G.mag>0&&o.k==='star'&&Math.abs(dx)<240){o.y+=(G.y-o.y)*dt*7}
   if(o.k==='star'&&Math.abs(dx)<PH_(PH,62,95)&&near){E.win(1);E.pop(o.x,o.y-30,'✨',3);return false}
   if(o.k==='gift'&&Math.abs(dx)<100&&near){G.mag=6;E.pop(o.x,o.y-30,'🌟',9);E.say('טורבו! 🚀');SFX.good();return false}
   if(o.k==='tyre'&&Math.abs(dx)<PH_(PH,70,105)&&near){if(G.mag<=0&&!(G.hurt>0)){G.hurt=1.4;E.lose(3)}o.fly=1;o.vx=R(120,260);o.vy=-420;SFX.boing()}
   if(o.k==='car'){if(near&&Math.abs(dx)<PH_(PH,105,165)&&!o.b){o.b=1;if(G.mag<=0&&!(G.hurt>0)){G.hurt=1.1;E.lose(2)}SFX.boing();o.v=1.25;setTimeout(()=>o.v=.5,900)}
     if(!o.ps&&dx<-90){o.ps=1;E.win(3);G.fx.push({x:px+30,y:G.y-130,vx:0,vy:-30,t:'עקפת! 3+',l:1.5,s:PH?26:36,txt:1});SFX.star&&SFX.star()}}
   return o.x>-260&&o.x<W+900})},
 draw(E){const {G,x,W,H,PH,px}=E,Z=y=>.82+.3*lim((y/H-.6)/.32,0,1),s=G.st;E.bg('track',G.D,1);
  const f=1-Math.max(0,G.sw||0);if(s===1)E.tint('rgba(255,120,30,'+.26*f+')');if(s===2)E.tint('rgba(12,18,70,'+.58*f+')');if(s===3)E.tint('rgba(255,225,120,'+.14*f+')');
  const cw=PH?135:205,A=G.ob.map(o=>({y:o.y,f:()=>{const z=Z(o.y);if(o.k==='star')E.em('⭐',o.x,o.y-26,40*z,Math.sin(G.t*3+o.x*.01)*.2);else if(o.k==='gift')E.em('🎁',o.x,o.y-30-hopY(G.t,4,8),56*z);else if(o.k==='tyre')E.img('tyre',o.x,o.y-(PH?42:58)*z+(o.yy||0)+12,(PH?62:86)*z,{r:o.r||0,sh:1});else E.img(o.p,o.x,o.y+10+Math.sin(G.t*22+o.x)*1.2,cw*z,{a:1,sh:1})}}));
  A.push({y:G.y+.1,f:()=>{const z=Z(G.y);if(s===2){const g=x.createLinearGradient(px+cw*.4,0,px+cw*2.4,0);g.addColorStop(0,'rgba(255,244,170,.75)');g.addColorStop(1,'rgba(255,244,170,0)');x.fillStyle=g;x.beginPath();x.moveTo(px+cw*.45*z,G.y-30*z);x.lineTo(px+cw*2.4,G.y-85);x.lineTo(px+cw*2.4,G.y+35);x.fill()}
    if(G.mag>0)for(let i=0;i<6;i++){x.globalAlpha=.75-i*.11;E.em(i%2?'🔥':'💨',px-cw*.6*z-i*26,G.y-26+Math.sin(G.t*16+i)*7,38-i*3)}x.globalAlpha=1;
    E.img('car0',px,G.y+12+Math.sin(G.t*24)*1.4,cw*1.06*z,{a:1,sh:1,r:lim((G.ty-G.y)/700,-.12,.12)+(G.hurt>0?Math.sin(G.hurt*18)*.16:0),gl:G.mag>0?'#ffe45c':0})}});
  A.sort((a,b)=>a.y-b.y).forEach(q=>q.f())},
 end(Q,t){const {x,W,H,PH,F}=Q,Y=H*.8,cw=PH?150:220,fx=W*.6;Q.cover('track');for(let r=0;r<12;r++)for(let c=0;c<3;c++){x.fillStyle=(r+c)%2?'#111':'#fff';x.fillRect(fx+c*18,H*.44+r*H*.047,18,H*.047)}
  const on=t>3;[['cap',W*(PH?.14:.1)],['fire',W*(PH?.86:.9)]].forEach(([k,X],i)=>Q.img(k,X,H*.6-(on?hopY(t+i*.3,6,20):0),PH?70:95));
  const c1=Q.L(-420,W*.26,t/3.6),c2=Q.L(-620,W*.2,t/4.2),cx=Q.L(-160,W*(PH?.55:.52),t/2.6);Q.img('car1',c1,H*.7,cw*.86);Q.img('car0',cx,Y+hopY(t,on?7:20,on?7:2),cw,{r:t<2.6?0:Math.sin(t*7)*.02});Q.img('car2',c2,H*.97,cw*.98);
  if(t<2.4)Q.h('קו הסיום ממש כאן…');else{Q.once('f',()=>SFX.fanfare());if(t<4.2)Q.h('מקום ראשון! 🏁')}
  if(t>3.4){const q=Math.min(1,(t-3.4)/.9),top=Y-cw*.62,w=PH?62:84;Q.img('cup',cx-cw*.02,Q.L(-20,top,q*q),w,{r:q<1?q*6.28:Math.sin(t*4)*.09});if(q>=1){Q.once('c',()=>SFX.boing());Q.h(t<7?'הגביע נחת לגור ישר על הקסדה! 🏆':'טוט טוט! וכל הכוכבים שאספת! ⭐')}}
  if(t>7){Q.once('h',()=>SFX.good());rain(Q,t,7,'⭐')}}};
const PH_=(p,a,b)=>p?a:b;

/* ---------------- the bunny on the moving train ---------------- */
T.train={name:'הארנב על הרכבת',icon:'🐇',hero:['k2-mount.jpg','k4-b0.png'],go1:'הארנב קופץ מקרון לקרון',go:'וממשיכים לקפוץ!',how:'👆 נוגעים במסך – והארנב קופץ גבוה: אוספים גזרים וקופצים מעל הארגזים. אפשר גם עם מקש הרווח.',
 gem:'🥕',gems:'גזרים',goal:'🚂',bonus:'30 שניות מהאף! נעלי קפיצה!',need:['b0','b1','b2','wag','loco','mount','park','jungle','night'],
 stages:[['mount','ההרים'],['park','הפארק'],['jungle','היער'],['night','העיר בלילה']],
 init(G){G.D=0;G.j=0;G.idx=0;G.box=0;G.hint=1},
 geo(E){const w=E.PH?225:310,h=w*185/361;return{w,h,rim:E.H-6-h}},
 tap(E){const G=E.G;if(G.open)return;if(!(G.j>0)){G.j=.001;SFX.whoosh&&SFX.whoosh()}},
 step(E,dt,sp){const {G,W,H,PH,px,R}=E,{w,rim}=this.geo(E);sp*=.92;G.D+=sp*dt;if(G.j>0){G.j+=dt/1.05;if(G.j>=1)G.j=0}
  if(G.hint){G.hint=0;E.say('נוגעים במסך – וקופצים גבוה!')}
  const fr=(G.D+px)/w,hop=Math.pow(Math.cos(Math.PI*fr),2)*(PH?48:62);G.up=G.j>0?Math.sin(Math.PI*G.j)*H*.32:0;G.y=rim+16-hop-G.up;
  const id=Math.floor((G.D+W+w)/w);if(id>G.idx){G.idx=id;const X=id*w+w/2-G.D,r=Math.random();
    if(G.t<E.TOT-5){if(id>4&&!G.box&&r<.42){G.box=1;G.ob.push({k:'box',x:X,y:rim-8});for(let i=-1;i<2;i++)G.ob.push({k:'car',x:X+i*60,y:rim-H*.3+Math.abs(i)*26})}
     else{G.box=0;if(r>.9)G.ob.push({k:'gift',x:X,y:rim-H*.33});else if(r>.45)for(let i=-1;i<2;i++)G.ob.push({k:'car',x:X+w/2+i*56,y:rim-(PH?92:118)+Math.abs(i)*20})}}}
  G.ob=G.ob.filter(o=>{o.x-=sp*dt;const cy=G.y-(PH?58:78),dx=o.x-px,ds=Math.hypot(dx,o.y-cy);
   if(o.fly){o.yy=(o.yy||0)+o.vy*dt;o.vy+=800*dt;o.x+=170*dt;return o.yy<600}
   if(o.k==='car'&&G.mag>0&&ds<250){o.x-=dx*dt*8;o.y-=(o.y-cy)*dt*8}
   if(o.k==='car'&&ds<(PH?74:92)){E.win(1);E.pop(o.x,o.y,'✨',3);return false}
   if(o.k==='gift'&&ds<100){G.mag=7;E.pop(o.x,o.y,'🌟',9);E.say('נעלי קפיצה! 🌈');SFX.good();return false}
   if(o.k==='box'&&!o.ok){if(Math.abs(dx)<34){if(G.up<H*.1){o.fly=1;o.vy=-430;SFX.boing();if(G.mag<=0){G.hurt=1.2;E.lose(3)}}else{o.ok=1;E.win(2);G.fx.push({x:px,y:G.y-(PH?130:170),vx:0,vy:-30,t:'איזו קפיצה! 2+',l:1.4,s:PH?26:36,txt:1})}}}
   return o.x>-200})},
 draw(E){const {G,x,W,H,PH,px}=E,{w,rim}=this.geo(E),S_=this.stages,s=S_[G.st][0];if(G.sw>0&&G.st>0){E.bg(S_[G.st-1][0],G.X,1);E.bg(s,G.X,1-Math.max(0,G.sw))}else E.bg(s,G.X,1);
  /* the little steam clouds that come from the locomotive in front */
  for(let i=0;i<6;i++){const q=((G.D*1.3+i*230)%(W+260)),X=W+80-q;x.globalAlpha=.42;x.fillStyle='#fff';x.beginPath();x.arc(X,46+Math.sin(i*2+G.t)*12-q*.02,24+q*.028,0,7);x.arc(X+28,54+Math.sin(i*2+G.t)*12,18+q*.02,0,7);x.fill()}x.globalAlpha=1;
  G.ob.forEach(o=>{if(o.k==='box')E.em('📦',o.x,o.y+(o.yy||0),PH?62:80,o.fly?(o.yy||0)*.01:0);else if(o.k==='car')E.em('🥕',o.x,o.y+Math.sin(G.t*4+o.x*.02)*4,PH?38:44);else E.em('🎁',o.x,o.y+Math.sin(G.t*4)*8,56)});
  if(G.mag>0){for(let i=0;i<7;i++){x.strokeStyle=['#ff5d5d','#ffa53d','#ffe14d','#5ed66b','#4db8ff','#6d7bff','#c06bff'][i];x.lineWidth=6;x.globalAlpha=.6;x.beginPath();x.moveTo(px-30,G.y-90+i*6);x.quadraticCurveTo(px-120,G.y-60+i*6,px-230,rim+i*6);x.stroke()}x.globalAlpha=1}
  const air=G.up>H*.06||rim+16-G.y>(PH?34:44);if(!(G.hurt>0&&Math.floor(G.hurt*10)%2))E.img(air?'b1':'b0',px,G.y+(air?-4:4),PH?98:132,{a:1,sh:1,r:G.hurt>0?Math.sin(G.hurt*20)*.2:air?-.05:Math.sin(G.D*.05)*.05,gl:G.mag>0?'#ffe45c':0});
  const j=Math.sin(G.D*.09)*1.6;for(let i=Math.floor(G.D/w)-1;i*w-G.D<W+w;i++)E.img('wag',i*w+w/2-G.D,H-4+(i%2?j:-j),w+6,{a:1})},
 key(E){this.tap(E)},
 end(Q,t){const {x,W,H,PH,F}=Q,lw=PH?220:330,ly=H-14,lx=W*(PH?.68:.72),ww=lw*.92,i=Q.IMG.mount;if(i){const w=H*i.naturalWidth/i.naturalHeight,o=Math.min(t,5)*60%w;for(let n=0;n*w-o<W;n++){x.save();x.translate(n*w-o,0);if(n%2){x.translate(w,0);x.scale(-1,1)}x.drawImage(i,0,0,w+1,H);x.restore()}}
  const sh=Math.sin(t*22)*(t<5?1.5:.4),lh=lw*295/321,wh=ww*185/361;const tw=lx-lw/2-ww/2+6;
  const P=[[-60,ly-wh*.9],[tw-ww,ly-wh*.9],[tw,ly-wh*.9],[lx-lw*.28,ly-lh*.86]],n=Math.min(2.999,t/1.1),k=Math.floor(n),q=n-k,on=t>=3.3,bx=on?P[3][0]:Q.L(P[k][0],P[k+1][0],q),by=on?P[3][1]-hopY(t,5,18):Q.L(P[k][1],P[k+1][1],q)-Math.sin(q*Math.PI)*110;
  Q.img('wag',tw-ww,ly+sh,ww);Q.img('wag',tw,ly-sh,ww);Q.img('loco',lx,ly+sh+(t>4?Math.sin(t*10)*2:0),lw);Q.img(on?'b2':'b1',bx,by+8,PH?92:130);
  if(!on)Q.h('עוד קפיצה… ועוד קפיצה…');else if(t<4.6){Q.once('a',()=>SFX.fanfare());Q.h('הארנב הגיע עד הקטר! 🚂')}
  else{Q.once('b',()=>{SFX.good();SFX.whoosh&&setTimeout(()=>SFX.whoosh(),300)});Q.h(t<8?'טוּ־טוּ! מהארובה יוצאים… גזרים! 🥕':'כל הגזרים שאספת! בתיאבון, ארנב!');
   const N=Math.min(60,Math.max(14,Q.N)),cx=lx+lw*.2,cy=ly-lh*1.02;for(let a=0;a<N;a++){const u=t-4.6-a*.09;if(u<0)continue;const vx=((a*37)%100-62)*(PH?2.6:4.6),Y=Math.min(F+22-(a*13)%24,cy-(380+(a*29)%120)*u+430*u*u);Q.em('🥕',cx+vx*Math.min(u,1.9),Y,34,Math.min(u,1.9)*3+a)}
   for(let a=0;a<3;a++){const u=(t*.8+a/3)%1;x.globalAlpha=(1-u)*.7;x.fillStyle='#fff';x.beginPath();x.arc(cx-u*50,cy-u*80,14+u*26,0,7);x.fill()}x.globalAlpha=1}}};

/* ---------------- the fish and its friends ---------------- */
T.fish={name:'הדג והחברים',icon:'🐠',hero:['k2-sea.jpg','k2-f0.png'],go1:'הדג שוחה',go:'וממשיכים לשחות!',how:'👆 מזיזים את האצבע או את העכבר למעלה ולמטה: אוספים צדפים, פוגשים חברים ונזהרים מדג הקוצים.',
 gem:'🐚',gems:'צדפים',goal:'💰',bonus:'30 שניות מהאף! זרם מהיר!',need:['f0','f1','f2','f3','reef','sea','chest'],
 stages:[['reef','השונית'],['reef','יער הים'],['reef','המים העמוקים'],['reef','הדרך לאוצר']],lim:(W,H)=>[80,H-95],
 init(G){G.fr=[];G.tr=[];G.n2={sh:1.2,puf:5,fr:7,gift:15};G.bb=[]},
 step(E,dt,sp){const {G,W,H,PH,px,R}=E,n=G.n2,X=W+90,end=G.t>E.TOT-5;if(G.mag>0)sp*=1.35;G.D=(G.D||0)+sp*dt*.6;G.tr.unshift(G.y);if(G.tr.length>150)G.tr.pop();
  if(G.t>n.sh){n.sh=G.t+R(1.5,2.2);const y=R(110,H-150),k=Math.floor(R(3,6)),a=R(-70,70);for(let i=0;i<k;i++)G.ob.push({k:'sh',x:X+i*60,y:lim(y+Math.sin(i/(k-1)*Math.PI)*a,90,H-90)})}
  if(G.t>n.puf&&!end){n.puf=G.t+R(3.6,5.4)-G.t/E.TOT*1.4;G.ob.push({k:'puf',x:X,y0:R(130,H-170),w:R(0,6),a:R(30,75),v:25})}
  if(G.t>n.fr&&G.fr.length<5){n.fr=G.t+Math.max(6,E.TOT/7);G.ob.push({k:'fr',p:['f1','f2','f1','f2','f1'][G.fr.length],x:X+40,y:R(130,H-160),v:-60})}
  if(G.t>n.gift&&!end){n.gift=G.t+R(15,22);G.ob.push({k:'gift',x:X,y:R(120,H-150)})}
  if(Math.random()<dt*3)G.bb.push({x:R(0,W),y:H+10,s:R(4,12)});G.bb=G.bb.filter(b=>{b.y-=(40+b.s*5)*dt;b.x-=sp*.3*dt;return b.y>-20});
  G.ob=G.ob.filter(o=>{o.x-=(sp+(o.v||0))*dt;if(o.k==='puf')o.y=o.y0+Math.sin(G.t*1.5+o.w)*o.a;const dx=o.x-px,dy=o.y-G.y,ds=Math.hypot(dx,dy);
   if(o.k==='sh'&&G.mag>0&&ds<260){o.x-=dx*dt*7;o.y-=dy*dt*7}
   if(o.k==='sh'&&ds<66){E.win(1);E.pop(o.x,o.y,'✨',3);return false}
   if(o.k==='gift'&&ds<78){G.mag=7;E.pop(o.x,o.y,'🌟',9);E.say('זרם מהיר! 🌊');SFX.good();return false}
   if(o.k==='fr'&&ds<100){G.fr.push(o.p);E.win(5);E.say(['חבר חדש הצטרף!','עוד חבר!','איזו להקה!','עוד דג בא!','להקה שלמה!'][G.fr.length-1]);SFX.good();return false}
   if(o.k==='puf'&&!(G.hurt>0)&&G.mag<=0&&ds<70){G.hurt=1.5;E.lose(3);E.pop(px,G.y,'🫧',5);SFX.boing()}
   return o.x>-200})},
 draw(E){const {G,x,W,H,PH,px}=E,f=1-Math.max(0,G.sw||0),s=G.st;E.bg('reef',G.D||0,1);if(s===1)E.tint('rgba(10,120,60,'+.28*f+')');if(s===2)E.tint('rgba(10,16,90,'+.45*f+')');if(s===3)E.tint('rgba(255,200,60,'+.18*f+')');
  G.bb.forEach(b=>{x.strokeStyle='rgba(255,255,255,.65)';x.lineWidth=2;x.beginPath();x.arc(b.x,b.y,b.s,0,7);x.stroke()});
  G.ob.forEach(o=>{if(o.k==='sh')E.em('🐚',o.x,o.y+Math.sin(G.t*3+o.x*.02)*4,40);else if(o.k==='gift')E.em('🎁',o.x,o.y+Math.sin(G.t*4)*8,54);else if(o.k==='puf')E.em('🐡',o.x,o.y,(PH?62:78)*(1+Math.sin(G.t*4+o.w)*.1));else E.img(o.p,o.x,o.y+Math.sin(G.t*5)*5,PH?92:125,{f:-1,sh:1})});
  const sw=Math.sin(G.wings*8);for(let i=G.fr.length-1;i>=0;i--){const Y=G.tr[Math.min(G.tr.length-1,(i+1)*11)]||G.y,o=i%2?34:-30;E.img(G.fr[i],px-(PH?46:78)*(i+1)*.8-30,Y+o+Math.sin(G.wings*7+i)*5,PH?62:92,{q:1+Math.sin(G.wings*8+i)*.03})}
  if(!(G.hurt>0&&Math.floor(G.hurt*10)%2))E.img('f0',px,G.y+sw*4,PH?118:158,{r:lim((G.ty-G.y)/300,-.35,.35)+(G.hurt>0?Math.sin(G.hurt*22)*.3:0),f:1+sw*.03,sh:1,gl:G.mag>0?'#ffe45c':0})},
 end(Q,t){const {x,W,H,PH,F}=Q,cx=W*(PH?.66:.64),cw=PH?165:230,up=t>5.2?Q.L(0,1,(t-5.2)/1.6):0;Q.cover('reef');
  if(up>0)Q.img('f3',cx,F-cw*.42-up*(PH?100:140)+Math.sin(t*2)*4,PH?120:165,{r:Math.sin(t*1.5)*.05});
  Q.img('chest',cx,F+16,cw,{r:t>2.6&&t<5.2?Math.sin(t*26)*.03:0});
  ['f0','f1','f2','f1','f2'].forEach((k,i)=>{const g=Q.L(-160-i*90,W*(PH?.24:.26)-i*(PH?22:52),(t-i*.15)/2.6),y=H*.34+((i*53)%120)*(PH?.7:1)+Math.sin(t*3+i)*8;Q.img(k,g,y+60,(i?.72:1)*(PH?100:145))});
  if(t>2.6)for(let i=0;i<9;i++){const u=(t*.55+i/9)%1;x.strokeStyle='rgba(255,255,255,'+(1-u)+')';x.lineWidth=2.5;x.beginPath();x.arc(cx+Math.sin(i*4+u*5)*60,F-cw*.5-u*H*.6,5+(i%4)*4,0,7);x.stroke()}
  if(t<2.6)Q.h('הנה תיבת האוצר!');else if(t<5.2){Q.once('a',()=>SFX.whoosh&&SFX.whoosh());Q.h('רגע… התיבה זזה! מי שם בפנים? 🤔')}
  else{Q.once('b',()=>SFX.fanfare());Q.h(t<9?'דג ישנוני עם כובע שינה! 😴':'ששש… לילה טוב, דג! וכל הצדפים שאספת!');Q.em('💤',cx+(PH?56:84),F-cw*.42-up*(PH?190:260)+Math.sin(t*2)*8,34);if(t>9)rain(Q,t,9,'🐚')}}};

/* ---------------- the rocket ---------------- */
T.space={name:'החללית',icon:'🚀',hero:['k4-space.jpg','k4-rok.png'],go1:'החללית טסה',go:'וממשיכים לטוס!',how:'👆 מזיזים את האצבע או את העכבר למעלה ולמטה: אוספים כוכבים ונזהרים מהסלעים.',
 gem:'🌟',gems:'כוכבים',goal:'🌙',bonus:'30 שניות מהאף! מגן אור!',need:['rok','rock','plan','space','mount','cap'],
 stages:[['mount','ממריאים'],['space','החלל'],['space','הערפל הצבעוני'],['space','הדרך לירח']],
 init(G){G.n2={st:1.2,rock:4.5,plan:9,gift:14}},
 step(E,dt,sp){const {G,W,H,PH,R,px}=E,n=G.n2,X=W+100,end=G.t>E.TOT-5;if(G.mag>0)sp*=1.35;
  if(G.t>n.st){n.st=G.t+R(1.5,2.2);const y=R(100,H-130),k=Math.floor(R(3,6)),a=R(-70,70);for(let i=0;i<k;i++)G.ob.push({k:'st',x:X+i*60,y:lim(y+Math.sin(i/(k-1)*Math.PI)*a,80,H-80)})}
  if(G.t>n.rock&&!end){n.rock=G.t+R(3.2,4.8)-G.t/E.TOT*1.3;G.ob.push({k:'rock',x:X,y:R(100,H-120),vy:R(-22,22),s:R(.8,1.25),v:R(10,70),r:R(0,6)})}
  if(G.t>n.plan&&G.st>0){n.plan=G.t+R(14,20);G.ob.unshift({k:'plan',x:W+260,y:R(110,H*.5),s:R(.8,1.3),v:-sp*.6})}
  if(G.t>n.gift&&!end){n.gift=G.t+R(15,22);G.ob.push({k:'gift',x:X,y:R(110,H-130)})}
  G.ob=G.ob.filter(o=>{o.x-=(sp+(o.v||0))*dt;if(o.vy)o.y+=o.vy*dt;const dx=o.x-px,dy=o.y-G.y,ds=Math.hypot(dx,dy);
   if(o.k==='st'&&G.mag>0&&ds<260){o.x-=dx*dt*7;o.y-=dy*dt*7}
   if(o.k==='st'&&ds<68){E.win(1);E.pop(o.x,o.y,'✨',3);return false}
   if(o.k==='gift'&&ds<80){G.mag=7;E.pop(o.x,o.y,'🌟',9);E.say('מגן אור! 🌈');SFX.good();return false}
   if(o.k==='rock'&&ds<(PH?62:80)*o.s){if(G.mag>0){E.win(2);E.pop(o.x,o.y,'💥',4);SFX.pop();return false}if(!(G.hurt>0)){G.hurt=1.5;E.lose(3);SFX.boing();o.v=-sp*1.6;o.vy=dy>0?130:-130}}
   return o.x>-320&&o.x<W+900})},
 draw(E){const {G,x,W,H,PH,px}=E,f=1-Math.max(0,G.sw||0),s=G.st,S_=this.stages;if(G.sw>0&&s>0){E.bg(S_[s-1][0],G.X,1);E.bg(S_[s][0],G.X,1-Math.max(0,G.sw))}else E.bg(S_[s][0],G.X,1);if(s===2)E.tint('rgba(200,40,160,'+.2*f+')');if(s===3)E.tint('rgba(60,140,255,'+.16*f+')');
  if(s>0){x.fillStyle='#fff';for(let i=0;i<26;i++){const X=((i*197-G.X*(1.2+i%3))%(W+40)+W+40)%(W+40)-20;x.globalAlpha=.35+.4*Math.abs(Math.sin(G.t*2+i));x.fillRect(X,(i*83)%(H*.8),14+(i%3)*10,2)}x.globalAlpha=1}
  G.ob.forEach(o=>{if(o.k==='plan')E.img('plan',o.x,o.y,(PH?150:230)*o.s,{r:Math.sin(G.t*.4)*.06});else if(o.k==='st')E.em('🌟',o.x,o.y,40,Math.sin(G.t*3+o.x*.01)*.3);else if(o.k==='gift')E.em('🎁',o.x,o.y+Math.sin(G.t*4)*8,54);else E.img('rock',o.x,o.y,(PH?88:115)*o.s,{r:o.r+G.t*.9})});
  if(G.mag>0){const g=x.createRadialGradient(px,G.y,30,px,G.y,PH?85:120);g.addColorStop(0,'rgba(255,240,130,.05)');g.addColorStop(.85,'rgba(255,240,130,.4)');g.addColorStop(1,'rgba(255,240,130,0)');x.fillStyle=g;x.beginPath();x.arc(px,G.y,PH?85:120,0,7);x.fill()}
  for(let i=0;i<4;i++){const u=(G.wings*2.2+i/4)%1;x.globalAlpha=(1-u)*.55;x.fillStyle=u<.4?'#ffd257':'#fff';x.beginPath();x.arc(px-(PH?70:105)-u*70,G.y+Math.sin(i*3+G.wings*9)*6,8+u*13,0,7);x.fill()}x.globalAlpha=1;
  if(!(G.hurt>0&&Math.floor(G.hurt*10)%2))E.img('rok',px,G.y,PH?150:215,{r:.27+lim((G.ty-G.y)/320,-.4,.4)+(G.hurt>0?Math.sin(G.hurt*20)*.25:0)+Math.sin(G.wings*20)*.008,sh:1})},
 end(Q,t){const {x,W,H,PH,F}=Q,rx=W*(PH?.24:.22),ry=H*.93;Q.cover('space');
  const q=Math.min(1,t/3),X=Q.L(-160,rx,q*1.25),Y=q<.8?Q.L(H*.35,H*.5,q/.8):Q.L(H*.5,ry,(q-.8)/.2),r=q<.8?.27:Q.L(.27,-1.3,(q-.8)/.16);
  const w=PH?150:220,i=Q.IMG.rok;if(i){const h=w*i.naturalHeight/i.naturalWidth;x.save();x.translate(X,Y-(q>=.8?w*.42:h*.5));x.rotate(r);x.drawImage(i,-w/2,-h/2,w,h);x.restore()}
  if(t>2.9&&t<4.2)for(let a=0;a<8;a++){const u=(t-2.9)/1.3;x.globalAlpha=(1-u)*.8;x.fillStyle='#e8e8ee';x.beginPath();x.arc(rx+(a-3.5)*24*(1+u),ry-8-u*18,12+u*16,0,7);x.fill()}x.globalAlpha=1;
  if(t>3.6){const u=Math.min(1,(t-3.6)/1);Q.img('cap',Q.L(rx+20,W*(PH?.5:.42),u),ry-Math.sin(u*Math.PI)*120-(u>=1?hopY(t,3,26):0),PH?88:120)}
  if(t<3)Q.h('נוחתים על הירח…');else if(t<5){Q.once('a',()=>SFX.fanfare());Q.h('נחתנו! שלום, ירח! 🌙')}
  else{Q.once('b',()=>SFX.good());const cx=W*(PH?.62:.7),cy=H*(PH?.32:.42),R=PH?88:125,P=[[-.42,-.35],[.42,-.35]];for(let a=0;a<11;a++){const g=.35+a/10*2.44;P.push([Math.cos(g)*.95,Math.sin(g)*.8])}for(let a=0;a<18;a++)P.push([Math.cos(a/18*6.283)*1.5,Math.sin(a/18*6.283)*1.5]);
   P.forEach((p,a)=>{const u=Math.min(1,Math.max(0,(t-5-a*.11)/.8));if(!u)return;const e=1-Math.pow(1-u,3);Q.em('⭐',Q.L(rx,cx+p[0]*R,e),Q.L(ry-90,cy+p[1]*R,e),(a<2?40:28)*(u<1?1:1+Math.sin(t*4+a)*.1),u*6.28)});Q.h(t<8.6?'הכוכבים שאספת עפים לשמים…':'והם מחייכים אליך! 😊');if(t>8.6)Q.once('c',()=>SFX.star&&SFX.star())}}};

window.CAM_TH=T;
/* the order in the daily programme: another game every two training days ('' = the parrot) */
window.CAM_ROT=['','car','train','fish','space'];
})();
