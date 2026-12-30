/* the living face of the video call: one picture of a (computer made) person, and over it soft patches from other pictures of the
   same person: the mouth (1 = a little open, 2 = open, o = round) and the eyes (b = closed, l / r = looking aside).
   The mouth follows the voice: the loudness of the sound itself, and the letters that are said at that moment. */
(function(){
/* the shapes of the mouth in a Hebrew text: [shape, length]. m = lips closed, e = a little open, a = open, o = round, - = pause */
function shapes(t){const L=[],P=(s,w)=>L.push([s,w]);const V={'\u05B7':'a','\u05B8':'a','\u05B2':'a','\u05B6':'a','\u05B5':'e','\u05B1':'e','\u05B4':'e','\u05B9':'o','\u05BB':'o','\u05B3':'o'};
  const C=[];for(const ch of String(t)){if(/[\u0591-\u05C7]/.test(ch)){if(C.length)C[C.length-1].n+=ch}else C.push({c:ch,n:''})}
  const nik=/[\u05B1-\u05BB]/.test(t),let_=x=>x&&/[א-ת]/.test(x.c);
  C.forEach((x,i)=>{const c=x.c,nx=C[i+1],pv=C[i-1];
    if(/[.!?]/.test(c)){P('-',2.2);return}if(/[,:–-]/.test(c)){P('-',1);return}if(!/[א-ת]/.test(c)){if(/\d/.test(c)){P('e',.6);P('a',1)}return}
    let v=null;for(const m of x.n)if(V[m])v=V[m];
    if(c==='ו'&&(/[\u05B9\u05BC]/.test(x.n)||(!nik&&let_(pv)))){P('o',1);return}
    if(/[מבפם]/.test(c))P('m',.55);else if(!/[אהע]/.test(c))P(/[שצ]/.test(c)?'o':'e',.4);
    if(v){P(v,1);return}
    if(!nik){if(/[אהע]/.test(c))P('a',.8);else if(c==='י')P('e',.7);else if(let_(nx)&&!/[ויאה]/.test(nx.c))P(i%2?'a':'e',.8)}});
  const all=L.reduce((s,x)=>s+(x[0]==='-'?0:x[1]),0)||1;let k=0;/* the place of every shape inside the sounding part of the sentence, 0..1 */
  return L.filter(x=>x[0]!=='-').map(x=>{const r=[x[0],k/all];k+=x[1];return r})}
const at=(S,q)=>{let r='m';for(const x of S){if(x[1]>q)break;r=x[0]}return r};
/* the loudness of a recording, every 20 ms, and how much of the speech has passed until then */
async function loud(ac,url){const b=await ac.decodeAudioData(await(await fetch(url)).arrayBuffer()),d=b.getChannelData(0),n=Math.round(b.sampleRate*.02),e=[];
  for(let i=0;i+n<=d.length;i+=n){let q=0;for(let j=i;j<i+n;j++)q+=d[j]*d[j];e.push(Math.sqrt(q/n))}
  const s=e.slice().sort((x,y)=>x-y),top=s[Math.floor(s.length*.93)]||1;let c=0;const E=e.map(x=>Math.min(1,x/top)),K=E.map(x=>c+=x>.09?1:0);return{E,K:K.map(x=>x/(c||1))}}

/* F: {pic:'scn/zm-a', mouth:[x,y,w,h], eyes:[x,y,w,h]} - the middle and the size of the patches, as parts of the picture */
window.ZFACE=function(cv,F,alive){const g=cv.getContext('2d'),I={},W={1:0,2:0,o:0,b:0,l:0,r:0},still=matchMedia('(prefers-reduced-motion:reduce)').matches;let base=null,talk=null,mode='idle',nod=0,E=0;
  const patch=(k,R)=>{const m=new Image();m.onload=()=>{const w=cv.width,h=cv.height,c=document.createElement('canvas'),pw=R[2]*w,ph=R[3]*h;c.width=pw;c.height=ph;const x=c.getContext('2d');x.drawImage(m,-(R[0]*w-pw/2),-(R[1]*h-ph/2),w,h);
      x.globalCompositeOperation='destination-in';x.translate(pw/2,ph/2);x.scale(pw/2,ph/2);const q=x.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,'#000');q.addColorStop(.66,'#000');q.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(-1,-1,2,2);
      I[k]=[c,R[0]*w-pw/2,R[1]*h-ph/2]};m.src=F.pic+k+'.jpg'};
  const b=new Image();b.onload=()=>{cv.width=b.naturalWidth;cv.height=b.naturalHeight;base=b;['1','2','o'].forEach(k=>patch(k,F.mouth));['b','l','r'].forEach(k=>patch(k,F.eyes))};b.src=F.pic+'0.jpg';
  let last=performance.now(),blink=last+1500,bl=0,look=last+3500,lookEnd=0,side='l',t0=last;
  const put=(k,a)=>{if(a>.01&&I[k]){g.globalAlpha=Math.min(1,a);g.drawImage(...I[k]);g.globalAlpha=1}};
  const frame=n=>{if(!alive()||!cv.isConnected)return;requestAnimationFrame(frame);const dt=Math.min(60,n-last);last=n;if(!base)return;
    /* mouth */
    let s='m',o=0;if(talk){const r=talk();if(r){s=r[0];o=r[1]}}
    const T={1:0,2:0,o:0};if(o>.02&&s!=='m'){if(s==='o')T.o=Math.min(1,.45+o*.7);else if(s==='e')T[1]=Math.min(1,.4+o*.7);else{T[1]=1;T[2]=Math.max(0,Math.min(1,o*1.5-.3))}}
    const sp=1-Math.exp(-dt/42);for(const k in T)W[k]+=(T[k]-W[k])*sp;E+=((talk?o:0)-E)*(1-Math.exp(-dt/160));
    /* eyes: a blink every few seconds, a short look aside; while thinking the look stays aside for longer */
    if(n>blink){bl=n;blink=n+(Math.random()<.14?260:1900+Math.random()*3600)}
    const bt=n-bl;W.b=bt<60?bt/60:bt<110?1:bt<210?1-(bt-110)/100:0;
    if(n>look){side=Math.random()<.5?'l':'r';lookEnd=n+(mode==='think'?900+Math.random()*900:350+Math.random()*550);look=lookEnd+(mode==='think'?500:mode==='listen'?9000+Math.random()*9000:6000+Math.random()*6000);if(Math.random()<.35)blink=Math.min(blink,n+30)}
    const es=1-Math.exp(-dt/28);for(const k of['l','r'])W[k]+=((n<lookEnd&&side===k?1:0)-W[k])*es;
    /* head: slow breathing movement, small movements with the voice, a nod while listening */
    const w=cv.width,h=cv.height,q=(n-t0)/1000;let dx=0,dy=0,a=0;if(!still){dx=Math.sin(q*.53)*.004+Math.sin(q*1.13+1)*.0022;dy=Math.sin(q*.9)*.0022+E*.0035*Math.sin(q*5.1);a=Math.sin(q*.41+2)*.006+E*.006*Math.sin(q*2.3);
      if(mode==='listen'&&!nod&&Math.random()<dt/5200)nod=n;if(nod){const z=(n-nod)/760;if(z>=1)nod=0;else dy+=Math.sin(z*Math.PI)*.011}}
    g.setTransform(1,0,0,1,0,0);g.translate(w/2+dx*w,h*.8+dy*h);g.rotate(a);g.scale(1.035,1.035);g.translate(-w/2,-h*.8);g.drawImage(base,0,0,w,h);
    put('1',W[1]);put('2',W[2]);put('o',W.o);put('l',W.l);put('r',W.r);put('b',W.b)};
  requestAnimationFrame(frame);
  return{W,mode(m){mode=m;const n=performance.now();if(m==='think')look=Math.min(look,n+150);else if(lookEnd>n)lookEnd=n},
    /* the voice begins: a = the sound element (or null: silent), ms = the length when there is no sound */
    async speak(text,a,ms,ac){const S=shapes(text),t1=performance.now();let L=null;
      talk=()=>{if(!a){const q=(performance.now()-t1)/ms;return q>=1?null:[at(S,q),.62]}
        if(a.paused||!a.currentTime)return null;const t=a.currentTime+.03;
        if(L){const k=Math.min(L.E.length-1,Math.floor(t/.02));return[at(S,L.K[k]),L.E[k]<.09?0:L.E[k]]}
        const D=a.duration;if(!isFinite(D)||!D)return[at(S,(t%3)/3),.6];const q=(t-.12)/Math.max(.3,D-.42);return q<0||q>=1?null:[at(S,q),.62]};
      if(a&&ac&&/^data:/.test(a.src))try{const me=talk;L=await loud(ac,a.src);if(talk!==me)L=null}catch(e){L=null}},
    hush(){talk=null}}};
window.ZFACE.lab={shapes,at,loud};
})();
