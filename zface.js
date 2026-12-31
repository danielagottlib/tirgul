/* the living face of the video call. The person is computer made: one picture, and pictures of the same person with other shapes
   of the mouth. The lips really move: a net of points (zmesh.js) is pulled from shape to shape, and the inside of the mouth and
   the skin are taken from the picture that is nearest to that shape. What to say when comes from the recording itself (zlip.js).
   The rest is small and slow, like a person on a video call: looks at you, blinks, breathes, nods. */
(function(){
/* shapes: how much of every measured shape (1 a little open, 2 open, o round), close = lips pressed, teeth = the lower lip under
   the upper teeth, wide = the corners to the sides; tex = from which picture the skin and the teeth are taken; w = how strong */
const SH={
 _:{1:.12,close:.5,tex:'0',w:1},M:{1:.18,close:1,tex:'0',w:5},F:{1:.75,teeth:1,tex:'1',w:3.4},
 A:{2:1,tex:'2',w:1.7},E:{1:1,wide:.25,tex:'1',w:1.5},I:{1:.72,wide:.7,tex:'1',w:1.5},O:{o:.8,2:.3,tex:'o',w:1.9},U:{o:1.1,tex:'o',w:2},
 S:{1:.55,wide:.3,tex:'1',w:.9},C:{o:.55,1:.4,tex:'o',w:1.3},L:{1:.8,tex:'1',w:.6},K:{1:.6,2:.1,tex:'1',w:.4}};
const OF={m:'M',b:'M',p:'M',f:'F',v:'F',a:'A',e:'E',i:'I',y:'I',o:'O',u:'U',S:'C',s:'S',z:'S',c:'S',l:'L',n:'L',t:'L',d:'L',k:'K',g:'K',x:'K',h:'K',r:'K',_:'_'};
const KEYS=['1','2','o','close','teeth','wide'],TEX=['0','1','2','o'];
/* the shape at the time t: every sound pulls the lips, a little before it is heard and a little after; m/b/p and f/v always win */
function pose(seg,t){const R={};for(const k of KEYS)R[k]=0;const X={0:0,1:0,2:0,o:0};let W=0;
  for(const[p,a,b]of seg){const pre=.075,post=.06;if(b+post<t||a-pre>t)continue;const s=SH[OF[p]]||SH.K,up=Math.min(1,(t-a+pre)/(pre+.02)),dn=Math.min(1,(b+post-t)/(post+.02));let q=Math.max(0,Math.min(up,dn));q=q*q*(3-2*q)*s.w*(p==='_'&&b-a<.09?.3:1);if(q<=0)continue;
    W+=q;for(const k of KEYS)R[k]+=q*(s[k]||0);X[s.tex]+=q}
  if(!W)return null;for(const k of KEYS)R[k]/=W;for(const k in X)X[k]/=W;R.X=X;return R}
/* when there is no recording to look at: the sounds of the text, spread over the time */
function guess(text,sec){if(!window.ZLIP)return[['_',0,sec]];const P=ZLIP.lattice(text).map(s=>s.reduce((a,b)=>b[1]<a[1]?b:a)[0]).join('')||'_',w=[...P].map(p=>ZLIP.isV(p)?1.7:p==='_'?1.4:.9),T=w.reduce((a,b)=>a+b,0);let k=0;return[...P].map((p,i)=>{const a=k/T*sec;k+=w[i];return[p,a,k/T*sec]})}
/* slow, never repeating movement, -1..1 */
const noise=(()=>{const R=Array.from({length:512},()=>Math.random()*2-1);return(t,s)=>{const x=t+s*37.7,i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return R[i&511]*(1-u)+R[(i+1)&511]*u}})();

const VS=`attribute vec2 p,uv;attribute float al;uniform vec2 sz;varying vec2 u,q;varying float a;void main(){u=uv/sz;q=p;a=al;gl_Position=vec4(p.x/sz.x*2.-1.,1.-p.y/sz.y*2.,0,1);}`;
const FS=`precision highp float;varying vec2 u,q;varying float a;uniform sampler2D t;uniform float k;uniform vec2 sz,gz;uniform vec3 e1,e2;
vec2 eye(vec2 x,vec3 e){float d=length((x-e.xy)*vec2(1.,1.25))/e.z;return gz*(1.-smoothstep(.24,.52,d));}
void main(){vec2 x=u*sz,c=u;if(e1.z>0.)c=(x-eye(x,e1)-eye(x,e2))/sz;vec4 o=texture2D(t,c);gl_FragColor=vec4(o.rgb*a*k,a*k);}`;

window.ZFACE=function(cv,F,alive){const Z=window.ZMESH&&ZMESH[F.who],still=matchMedia('(prefers-reduced-motion:reduce)').matches,[w,h]=Z?Z.size:[624,700];cv.width=w;cv.height=h;
  const IM={},gl=cv.getContext('webgl',{alpha:false,antialias:true,preserveDrawingBuffer:true});let T={},ok=false,mode='idle',talk=null,nods=[],E=0;
  const load=k=>new Promise(r=>{const m=new Image();m.onload=()=>{IM[k]=m;r(1)};m.onerror=()=>r(0);m.src=F.pic+k+'.jpg'});
  if(!gl||!Z){const m=new Image();m.src=F.pic+'0.jpg';m.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 16%';cv.replaceWith(m);return{mode(){},speak(){},hush(){},nod(){},ready:async()=>{}}}
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);return x},pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);gl.useProgram(pr);
  const U=n=>gl.getUniformLocation(pr,n),A=n=>gl.getAttribLocation(pr,n),u={sz:U('sz'),k:U('k'),gz:U('gz'),e1:U('e1'),e2:U('e2')},bf=gl.createBuffer(),ib=gl.createBuffer();
  gl.uniform2f(u.sz,w,h);gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);[['p',2,0],['uv',2,8],['al',1,16]].forEach(([n,c,o])=>{gl.enableVertexAttribArray(A(n));gl.vertexAttribPointer(A(n),c,gl.FLOAT,false,20,o)});gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.viewport(0,0,w,h);
  Promise.all(['0','1','2','o','b'].map(load)).then(()=>{if(!IM[0])return;for(const k in IM){const t=T[k]=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,IM[k]);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b)}ok=true});
  const draw=(tex,k,V,I,eyes)=>{if(!T[tex]||k<.004)return;gl.bindTexture(gl.TEXTURE_2D,T[tex]);gl.uniform1f(u.k,k);if(eyes){gl.uniform3f(u.e1,...Z.eyes[0].c,Z.eyes[0].r);gl.uniform3f(u.e2,...Z.eyes[1].c,Z.eyes[1].r)}else{gl.uniform3f(u.e1,0,0,0);gl.uniform3f(u.e2,0,0,0)}gl.bufferData(gl.ARRAY_BUFFER,V,gl.DYNAMIC_DRAW);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,I,gl.DYNAMIC_DRAW);gl.drawElements(gl.TRIANGLES,I.length,gl.UNSIGNED_SHORT,0)};
  /* the whole picture as a net: the head moves, the room stays */
  const GX=30,GY=34,GI=[];for(let j=0;j<GY;j++)for(let i=0;i<GX;i++){const a=j*(GX+1)+i;GI.push(a,a+1,a+GX+1,a+1,a+GX+2,a+GX+1)}const gI=new Uint16Array(GI),gV=new Float32Array((GX+1)*(GY+1)*5);
  const fc=Z.face,hx=fc.c[0],hy=fc.c[1]-fc.h*.06,HR=[fc.w*.80,fc.h*.80],ny=fc.chin+fc.h*.12,sm=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
  const H={x:0,y:0,r:0,yaw:0,pit:0,br:0,brow:0};
  const move=(x,y)=>{const ex=(x-hx)/HR[0],ey=(y-hy)/HR[1],d=Math.hypot(ex,ey),m=1-sm(.78,1.42,d),z=Math.sqrt(Math.max(0,1-Math.min(1,d*d*.8)));
    let X=x,Y=y;if(m>0){const c=Math.cos(H.r),s=Math.sin(H.r),rx=x-hx,ry=y-ny;X+=m*(rx*c-ry*s-rx+H.x+H.yaw*z);Y+=m*(rx*s+ry*c-ry+H.y+H.pit*z)}
    const g=sm(fc.chin,h,y);Y-=g*H.br;if(H.brow)for(const b of Z.brow){const q=((x-b[0])/(fc.w*.17))**2+((y-b[1])/(fc.h*.055))**2;if(q<4)Y-=H.brow*Math.exp(-q)}
    return[X,Y]};
  const grid=()=>{let k=0;for(let j=0;j<=GY;j++)for(let i=0;i<=GX;i++){const x=i/GX*w,y=j/GY*h,edge=!i||!j||i===GX||j===GY,[X,Y]=edge?[x,y]:move(x,y);gV[k++]=X;gV[k++]=Y;gV[k++]=x;gV[k++]=y;gV[k++]=1}return gV};
  /* closed eyes: a soft patch over every eye */
  const EN=14,eI=[];for(let e=0;e<2;e++)for(let j=0;j<EN;j++)for(let i=0;i<EN;i++){const o=e*(EN+1)*(EN+1),a=o+j*(EN+1)+i;eI.push(a,a+1,a+EN+1,a+1,a+EN+2,a+EN+1)}const eIx=new Uint16Array(eI),eV=new Float32Array(2*(EN+1)*(EN+1)*5);
  const lids=q=>{let k=0;const ed=-.62+q*1.3;/* the lid comes down like a curtain */for(const e of Z.eyes)for(let j=0;j<=EN;j++)for(let i=0;i<=EN;i++){const a=i/EN*2-1,b=j/EN*2-1,x=e.c[0]+a*e.r*1.05,y=e.c[1]+b*e.r*.72,[X,Y]=move(x,y);eV[k++]=X;eV[k++]=Y;eV[k++]=x;eV[k++]=y;eV[k++]=(1-sm(.62,1,Math.hypot(a,b)))*(1-sm(ed-.16,ed+.16,b))}return eV};
  /* the net of the lower face */
  const n=Z.al.length,sk=new Uint16Array(Z.skin),ho=new Uint16Array(Z.hole),B=Z.uv[0],V={},P=new Float32Array(n*2),mid=(B[35][1]+B[25][1])/2,cxm=(B[0][0]+B[10][0])/2,hw=Math.abs(B[10][0]-B[0][0])/2;for(const k of TEX)V[k]=new Float32Array(n*5);
  const cur={X:{0:1,1:0,2:0,o:0}};for(const k of KEYS)cur[k]=0;
  const lips=()=>{const c=cur;for(let i=0;i<n;i++){let dx=0,dy=0;for(const k of['1','2','o'])if(c[k]){dx+=Z.d[k][i][0]*c[k];dy+=Z.d[k][i][1]*c[k]}
      const f=Z.al[i],bx=B[i][0],by=B[i][1],mx=(bx-cxm)/hw,near=Math.exp(-(((by-mid)/(hw*.75))**2)-Math.max(0,Math.abs(mx)-.6)**2*2);
      if(c.wide)dx+=c.wide*mx*near*hw*.075*f;
      if(i<40){const low=i<20?i>0&&i<10:i>20&&i<30,inn=i>=20;/* lips together: the lower ones go up to the upper ones */
        if(c.close){const q=c.close;dy*=1-q*.92;dx*=1-q*.15;const lp=by-mid;dy-=q*lp*(inn?.5:.16)}
        if(c.teeth&&low){const up=Z.d[1][inn?60-i:i][1]*c[1],lift=inn?.8:.62;dy=dy*(1-c.teeth*lift)+(inn?up*c.teeth*lift*.9:0)}}
      P[i*2]=bx+dx;P[i*2+1]=by+dy}};
  const net=()=>{for(let i=0;i<n;i++){const[X,Y]=move(P[i*2],P[i*2+1]);for(const k of TEX){const v=V[k],o=i*5;v[o]=X;v[o+1]=Y;v[o+2]=Z.uv[k][i][0];v[o+3]=Z.uv[k][i][1];v[o+4]=Z.al[i]}}};
  /* ---------- behaviour ---------- */
  let last=performance.now(),blink=last+1200,bl=-1e9,sac=last+900,gx=0,gy=0,tx=0,ty=0,away=false;const t0=last;
  const goBlink=n=>{bl=n;blink=n+2400+Math.random()*3600+(Math.random()<.12?-2100:0)};
  const frame=now=>{if(!alive()||!cv.isConnected){const x=gl.getExtension('WEBGL_lose_context');x&&!cv.isConnected&&x.loseContext();return}requestAnimationFrame(frame);if(!ok)return;const dt=Math.min(60,now-last);last=now;step(now,dt)};
  const step=(now,dt)=>{const s=(now-t0)/1000;
    /* the mouth */
    let R=talk?talk():null,sp=!!R;const G=R||{1:0,2:0,o:0,close:0,teeth:0,wide:0,X:{0:1,1:0,2:0,o:0}},r=1-Math.exp(-dt/(sp?17:110));for(const k of KEYS)cur[k]+=(G[k]-cur[k])*r;for(const k of TEX)cur.X[k]+=(G.X[k]-cur.X[k])*r;
    const open=sp?Math.min(1,cur[1]*.5+cur[2]+cur.o*.4):0;E+=(open-E)*(1-Math.exp(-dt/220));
    /* the eyes stay on you; tiny jumps, as in every living eye; while thinking they go down and aside for a moment */
    if(mode==='think'&&!away){away=true;tx=(Math.random()<.5?-1:1)*Z.eyes[0].r*.055;ty=Z.eyes[0].r*.045;goBlink(now);sac=now+1100+Math.random()*900}
    else if(mode!=='think'&&away){away=false;tx=ty=0;goBlink(now);sac=now+900}
    else if(now>sac){const a=Z.eyes[0].r*(away?.012:.016);tx=(away?tx:0)+(Math.random()-.5)*2*a;ty=(away?ty:0)+(Math.random()-.5)*a;sac=now+700+Math.random()*2100}
    const es=1-Math.exp(-dt/16);gx+=(tx-gx)*es;gy+=(ty-gy)*es;
    if(now>blink)goBlink(now);const bt=now-bl,lid=bt<75?sm(0,75,bt):bt<115?1:bt<270?1-sm(115,270,bt):0;
    /* the head */
    if(!still){const k=fc.w/300,am=sp?1.5:mode==='listen'?.8:1;H.x=k*am*(noise(s*.32,1)*2.6+noise(s*.9,2)*.7);H.y=k*am*(noise(s*.27,3)*1.8+noise(s*.8,4)*.5)+E*k*1.1;H.r=am*(noise(s*.22,5)*.0085+noise(s*.7,6)*.002)+(mode==='listen'?.007:0);H.yaw=k*am*noise(s*.24,7)*5;H.pit=k*am*noise(s*.3,8)*3.4+E*k*1.6;H.br=k*(1+Math.sin(s*1.55))*1.3;
      let nd=0;nods=nods.filter(x=>now-x[0]<x[1]);for(const x of nods){const z=(now-x[0])/x[1];nd+=x[2]*Math.sin(Math.PI*z)*Math.sin(Math.PI*Math.min(1,z*1.25))}H.pit+=nd*k*7;H.y+=nd*k*3;
      if(mode==='listen'&&!nods.length&&Math.random()<dt/6500)api.nod(.55);
      const wb=sp?Math.max(0,noise(s*.6,9))*2.2:mode==='listen'?.7:0;H.brow+=(wb*k-H.brow)*(1-Math.exp(-dt/200))}
    gl.uniform2f(u.gz,gx,gy);draw('0',1,grid(),gI,true);
    const X=cur.X,mv=1-X[0]+cur.close+cur[1]+cur[2]+cur.o;if(mv>.01){lips();net();let c=0;for(const k of TEX.slice().sort((a,b)=>X[b]-X[a])){if(X[k]<.02)continue;c+=X[k];draw(k,X[k]/c,V[k],sk)}
      /* inside the mouth: never from the picture with closed lips */
      const O=[['1',X[1]+.001+(X[0]>.5?.2:0)],['2',X[2]],['o',X.o]].sort((a,b)=>b[1]-a[1]);c=0;for(const[k,q]of O){if(q<.02&&c)continue;c+=q;draw(k,c?q/c:1,V[k],ho)}}
    if(lid>.01)draw('b',1,lids(lid),eIx)};
  const CA=new Map();const seg=(text,url)=>{const k=url;if(!CA.has(k)){if(CA.size>30)CA.clear();CA.set(k,window.ZLIP&&/^data:/.test(url)?ZLIP.read(url,text).catch(()=>null):Promise.resolve(null))}return CA.get(k)};
  const api={mode(m){mode=m},nod(q=1){nods.push([performance.now(),520+Math.random()*180,q]);if(Math.random()<.4)goBlink(performance.now())},
    /* reads the recording before it is played, so that the lips are right from the first sound */
    ready:(text,url)=>seg(text,url),
    async speak(text,a,ms){const t1=performance.now();let S=null,D0=0;const me=talk=()=>{if(!a){const q=(performance.now()-t1)/1000;return q>ms/1000?null:pose(S||(S=guess(text,ms/1000)),q)}
        if(a.paused||!a.currentTime)return null;if(!S||S.g){const D=a.duration;if(isFinite(D)&&D&&D!==D0){D0=D;S=guess(text,Math.max(.3,D-.5)).map(x=>[x[0],x[1]+.12,x[2]+.12]);S.g=1}if(!S)return null}return pose(S,a.currentTime-.02)};
      if(a){const r=await seg(text,a._lip||a.src);if(r&&talk===me)S=r}},
    hush(){talk=null},
    /* for tests */_:{step,cur,H,set:f=>talk=f,ok:()=>ok,force:(R,lid)=>{for(const k of KEYS)cur[k]=R[k]||0;cur.X=R.X}}};
  requestAnimationFrame(frame);return api};
window.ZFACE.lab={pose,guess,SH,OF};
})();
