/* which sound is said at every moment of a recording of the site's computer voice (for the lips in the video call).
   The text gives the sounds that may come (Hebrew without nikud: every vowel is possible), the recording itself decides which of
   them was said and when. ZLIP_M = what every sound of this voice looks like (learned from sentences of the same voice). */
(function(){
const DIM=26,VOW='aeiou',isV=p=>VOW.includes(p),MIN=p=>p==='_'?1:isV(p)?4:2;
/* ---------- the sound: 12 numbers for its colour, 1 for its loudness and how they change, every 10 ms ---------- */
const N=512,WIN=400,HOP=160,HAM=Float64Array.from({length:WIN},(_,i)=>.54-.46*Math.cos(2*Math.PI*i/(WIN-1)));
const mel=f=>1127*Math.log(1+f/700),imel=m=>700*(Math.exp(m/1127)-1),NB=24;
const FB=(()=>{const a=mel(80),b=mel(7600),p=Array.from({length:NB+2},(_,i)=>imel(a+(b-a)*i/(NB+1))*N/16000);return Array.from({length:NB},(_,k)=>{const L=[];for(let i=Math.ceil(p[k]);i<p[k+2];i++)L.push([i,i<p[k+1]?(i-p[k])/(p[k+1]-p[k]):(p[k+2]-i)/(p[k+2]-p[k+1])]);return L})})();
function fft(re,im){for(let i=1,j=0;i<N;i++){let b=N>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t}}
  for(let l=2;l<=N;l<<=1){const h=l>>1,w=-2*Math.PI/l;for(let k=0;k<h;k++){const c=Math.cos(w*k),s=Math.sin(w*k);for(let i=k;i<N;i+=l){const j=i+h,x=re[j]*c-im[j]*s,y=re[j]*s+im[j]*c;re[j]=re[i]-x;im[j]=im[i]-y;re[i]+=x;im[i]+=y}}}}
function feats(d){const T=Math.max(1,Math.floor((d.length-WIN)/HOP)+1),R=[],re=new Float64Array(N),im=new Float64Array(N);let mx=-99;
  for(let t=0;t<T;t++){re.fill(0);im.fill(0);let e=0;const o=t*HOP;for(let i=0;i<WIN&&o+i<d.length;i++){const v=d[o+i]-.97*(d[o+i-1]||0);re[i]=v*HAM[i];e+=d[o+i]*d[o+i]}
    fft(re,im);const B=FB.map(L=>{let q=1e-7;for(const[i,w]of L)q+=w*(re[i]*re[i]+im[i]*im[i]);return Math.log(q)}),f=new Float64Array(DIM);
    for(let k=1;k<=12;k++){let q=0;for(let b=0;b<NB;b++)q+=B[b]*Math.cos(Math.PI*k*(b+.5)/NB);f[k-1]=q*Math.sqrt(2/NB)}
    f[12]=Math.log(e+1e-6);mx=Math.max(mx,f[12]);R.push(f)}
  for(const f of R)f[12]=Math.max(-9,f[12]-mx);
  for(let t=0;t<T;t++)for(let k=0;k<13;k++){const g=i=>R[Math.max(0,Math.min(T-1,i))][k];R[t][13+k]=(2*g(t+2)+g(t+1)-g(t-1)-2*g(t-2))/5}
  return R}
async function sound(url){const b=await(await fetch(url)).arrayBuffer();return(await new OfflineAudioContext(1,1,16000).decodeAudioData(b)).getChannelData(0)}

/* ---------- the text: a row of places, in every place the sounds that are possible there: [[sounds, cost], ...] ---------- */
const SIL=[['',0],['_',0]],ANY=[['',3],['a',0],['e',1],['i',3],['o',9],['u',14]];/* o and u are nearly always written with ו */
const CON={'ג':'g','ד':'d','ז':'z','ח':'x','ט':'t','ל':'l','נ':'n','ס':'s','צ':'c','ק':'k','ר':'r','ת':'t','מ':'m','ש':'S','ב':'b','כ':'k','פ':'p'},SOF={'ך':'כ','ם':'מ','ן':'נ','ף':'פ','ץ':'צ'};
/* small words that are always said in the same way */
const DICT={'לא':'lo','אני':'ani','זה':'ze','זאת':'zot','זו':'zo','מה':'ma','של':'Sel','שלי':'Seli','את':'et','על':'al','הוא':'hu','היא':'hi','כל':'kol','גם':'gam','עם':'im','אם':'im','לי':'li','כן':'ken','יש':'yeS','אין':'en','או':'o','אבל':'aval','איך':'ex','איפה':'efo','מי':'mi','טוב':'tov','טובה':'tova','מאוד':'meod','עוד':'od','היום':'hayom','יום':'yom','שלום':'Salom','תודה':'toda','כמה':'kama','לפני':'lifne','אחרי':'axare','עכשיו':'axSav','נעים':'naim','הכל':'hakol','הברה':'havara','הברות':'havarot','ברצף':'beretsef'.replace('ts','c'),'שם':'Sam','פה':'po','אז':'az','כי':'ki','רק':'rak','שאלה':'Seela','בבוקר':'baboker','יפה':'yafe','נחמד':'nexmad','מעניין':'meanyen'};
function fromPhones(s){const L=[[['_',0]]];for(const c of s)L.push(c===' '?SIL:c==='_'?[['_',0]]:[[c,0]]);L.push([['_',0]]);return L}
function lattice(text){const L=[[['_',0],['',0]]],W=String(text).replace(/[׳'"״]/g,'').match(/[א-ת][\u0591-\u05C7א-ת]*|[.,!?:–-]/g)||[];
  for(const w of W){if(!/[א-ת]/.test(w)){L.push([['_',0],['',2]]);continue}
    if(DICT[w]){for(const c of DICT[w])L.push([[c,0]]);L.push(SIL);continue}
    const C=[];for(const ch of w)if(/[א-ת]/.test(ch))C.push({c:SOF[ch]||ch,f:!!SOF[ch],n:''});else C[C.length-1].n+=ch;
    const nik=/[\u05B0-\u05BB]/.test(w);let open=null;/* open = the place of the last vowel, still free */
    C.forEach((x,i)=>{const c=x.c,end=i===C.length-1,first=!i,m=x.n,dag=m.includes('\u05BC');let v=null;
      if(/[\u05B7\u05B8\u05B2]/.test(m))v='a';else if(/[\u05B5\u05B6\u05B1]/.test(m))v='e';else if(m.includes('\u05B4'))v='i';else if(/[\u05B9\u05BA\u05B3]/.test(m))v='o';else if(m.includes('\u05BB'))v='u';
      if(nik){
        if(c==='ו'&&m.includes('\u05B9')&&open===0){L.push([['o',0]]);open=1;return}
        if(c==='ו'&&dag&&!v&&(open===0||first)){L.push([['u',0]]);open=1;return}
        if(c==='א'||c==='ע');else if(c==='ה'){if(!end)L.push([['h',0],['',.5]])}
        else if(c==='י'){if(v||first||m.includes('\u05B0'))L.push([['y',0]]);else L.push([['',0],['y',.5]])}
        else if(c==='ו')L.push([['v',0]]);
        else if(c==='ב')L.push(dag?[['b',0]]:[['v',0]]);else if(c==='כ')L.push(dag?[['k',0]]:[['x',0]]);else if(c==='פ')L.push(dag?[['p',0]]:[['f',0]]);
        else if(c==='ש')L.push(m.includes('\u05C2')?[['s',0]]:[['S',0]]);else L.push([[CON[c],0]]);
        if(end&&v==='a'&&/[חעה]/.test(c)&&m.includes('\u05B7')){const k=L.pop();L.push([['a',0]]);if(c==='ח')L.push(k);open=1;return}
        if(v){L.push([[v,0]]);open=1}else if(m.includes('\u05B0')){L.push([['',0],['e',.5]]);open=1}else open=0;
        return}
      /* without nikud */
      if(c==='ו'){if(first)L.push([['ve',0],['u',0],['va',1],['v',2]]);else{if(open)L.splice(open,1);const nv=C[i+1]&&C[i+1].c==='ו';L.push(nv?[['',2],['v',0],['av',0],['iv',0],['ev',0]]:[['o',0],['u',0],['v',2],['av',1],['iv',1],['ev',1]])}
        if(!end){L.push([['',0],['a',1.5],['e',1.5],['i',1.5]]);open=L.length-1}else open=null;return}
      if((c==='ה'||c==='א')&&end&&!first){if(open)L[open]=ANY.slice(1);open=null;return}
      if(c==='א'||c==='ע');else if(c==='ה')L.push([['h',0],['',.5]]);else if(c==='י')L.push([['',0],['y',0]]);
      else if(c==='ב')L.push([['b',0],['v',first?1:0]]);else if(c==='כ')L.push(x.f?[['x',0]]:[['k',0],['x',first?1:0]]);else if(c==='פ')L.push(x.f?[['f',0]]:[['p',0],['f',first?1:0]]);
      else if(c==='ש')L.push([['S',0],['s',2]]);else L.push([[CON[c],0]]);
      if(end){if(c==='ת'||c==='כ'&&x.f)L.push([['',0],['a',1.5]]);open=null}else{L.push(ANY);open=L.length-1}});
    L.push(SIL)}
  L.push([['_',0],['',0]]);return L}

/* ---------- the best way through the places ---------- */
function align(F,L,M){const S=[];/* states: {p, stay, from:[[state,cost]]} */let ends=[[-1,0]];
  for(const slot of L){const out=[];for(const[ph,cost]of slot){if(!ph){for(const e of ends)out.push([e[0],e[1]+cost]);continue}
      let from=ends.map(e=>[e[0],e[1]+cost]),lst=0;for(const p of ph){const m=MIN(p);for(let k=0;k<m;k++){S.push({p,from,stay:k===m-1,head:!k});lst=S.length-1;from=[[lst,0]]}}out.push([lst,0])}
    const best=new Map();for(const[s,c]of out)if(!best.has(s)||best.get(s)>c)best.set(s,c);ends=[...best]}
  const T=F.length,n=S.length;let a=new Float64Array(n).fill(-1e18),b=new Float64Array(n);const BK=[],P=Object.keys(M),lk={};
  for(let t=0;t<T;t++){const f=F[t];for(const p of P){const g=M[p];let q=g[2];for(let k=0;k<DIM;k++){const z=f[k]-g[0][k];q-=z*z*g[1][k]}lk[p]=q}
    const bk=new Int32Array(n);for(let s=0;s<n;s++){const x=S[s];let v=x.stay?a[s]:-1e18,w=s;for(const[r,c]of x.from){const y=r<0?(t?-1e18:0):a[r];if(y-c>v){v=y-c;w=r}}b[s]=v+(lk[x.p]===undefined?-60:lk[x.p]);bk[s]=w}
    BK.push(bk);[a,b]=[b,a]}
  let s=-1,v=-1e18;for(const[e,c]of ends)if(e>=0&&a[e]-c>v){v=a[e]-c;s=e}
  if(s<0||v<-1e17)return null;const R=[];for(let t=T-1;t>=0;t--){R.push(s);s=BK[t][s]}R.reverse();
  const O=[];let pr=null;R.forEach((s,t)=>{if(pr===null||(s!==pr&&S[s].head))O.push([S[s].p,t,t+1]);else O[O.length-1][2]=t+1;pr=s});return{seg:O,score:v/T}}
/* a model: for every sound [middle, 1/(2*variance), constant] */
function pack(G){const M={};for(const p in G){const[m,v]=G[p];let c=0;const iv=v.map(x=>{c-=.5*Math.log(x);return .5/x});M[p]=[m,iv,c]}return M}
let MM=null;const model=()=>MM||(window.ZLIP_M?MM=pack(ZLIP_M):null);
window.ZLIP={feats,sound,fromPhones,lattice,align,pack,isV,DIM,
  /* the sounds of one recording: [[sound, from, to], ...] in seconds */
  async read(url,text){const M=model();if(!M)return null;const F=feats(await sound(url)),r=align(F,lattice(text),M);return r&&r.seg.map(x=>[x[0],x[1]*.01+.0075,x[2]*.01+.0075])}};
})();
