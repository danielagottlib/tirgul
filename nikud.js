/* "קוראים עם ניקוד": reading games (personal game kind 'nikud'): צירה / סגול (E) against קמץ / פתח (A).
   In the reading games the word is NOT said before the child answers (that would give it away); the voice says it afterwards.
   voices: tts-nik1.js, tts-nik2.js (Google Hebrew voice, keyed by ttsHash) */
(function(){
/* syllables: [letter with its dots]; the voice gets the syllable with ה at the end (מָה / מֶה) so it is read as a syllable */
const LET=['בּ','גּ','דּ','ל','מ','נ','ס','פּ','ק','ר','שׁ','ט','ז'];
const M={kamatz:'\u05B8',patah:'\u05B7',tsere:'\u05B5',segol:'\u05B6'},AV=['kamatz','patah'],EV=['tsere','segol'];
const rnd=a=>a[Math.floor(Math.random()*a.length)],other=v=>v==='a'?'e':'a';
const put=(l,m)=>l[0]+M[m]+l.slice(1);
const syl=(l,v,m)=>{m=m||rnd(v==='a'?AV:EV);return {l,v,m,t:put(l,m),say:put(l,v==='a'?'kamatz':'segol')+'ה'}};
/* only the vowel is different: [E word, picture, clue, A word, picture, clue] */
const PAIRS=[['סֵפֶר','📖','קוראים בו','סָפַר','🔢','אחת, שתיים, שלוש…'],['גֶּזֶר','🥕','ירק כתום','גָּזַר','✂️','השתמש במספריים'],['רֶכֶב','🚗','נוסעים בו בכביש','רָכַב','🏇','על סוס'],
 ['עָלֶה','🍃','צומח על העץ','עָלָה','🪜','טיפס למעלה'],['לֶחֶם','🍞','אוכלים אותו','לָחַם','⚔️','היה במלחמה'],['שֵׁם','🏷️','יש לכל ילד','שָׁם','👉','לא כאן'],
 ['שֶׁמֶשׁ','☀️','זורחת בשמיים','שַׁמָּשׁ','🕎','הנר שמדליק את כולם'],['עֵז','🐐','חיה עם קרניים','עַז','💪','חזק מאוד'],['עֶצֶם','🦴','הכלב אוהב אותה','עָצַם','😌','סגר עיניים'],
 ['מֶלַח','🧂','שמים קצת באוכל','מַלָּח','⚓','עובד באונייה'],['זָקֵן','👴','איש מבוגר מאוד','זָקָן','🧔','שיער על הפנים'],['יָשֵׁן','😴','לא ער','יָשָׁן','🏚️','לא חדש']];
/* the vowel under the first letter ran away: [word, picture] */
const RUN=[['כֶּלֶב','🐶'],['דֶּלֶת','🚪'],['לֵב','❤️'],['נֵר','🕯️'],['עֵץ','🌳'],['קֶשֶׁת','🌈'],['חֵץ','🏹'],['מֶלֶךְ','🤴'],['רֶגֶל','🦵'],['שֵׁן','🦷'],
 ['דָּג','🐟'],['גָּמָל','🐫'],['סַל','🧺'],['יָד','✋'],['פָּרָה','🐄'],['כַּף','🥄'],['צָב','🐢'],['תַּפּוּחַ','🍎'],['בָּנָנָה','🍌'],['אַף','👃']];
/* he / she: [he reads, she reads, thing, picture] */
const WHO=[['שׁוֹתֶה','שׁוֹתָה','מִיץ','🧃'],['קוֹנֶה','קוֹנָה','גְּלִידָה','🍦'],['רוֹאֶה','רוֹאָה','צִפּוֹר','🐦'],['בּוֹנֶה','בּוֹנָה','מִגְדָּל','🧱'],
 ['עוֹשֶׂה','עוֹשָׂה','צִיּוּר','🖼️'],['רוֹצֶה','רוֹצָה','בָּלוֹן','🎈'],['אוֹפֶה','אוֹפָה','עוּגָה','🎂'],['זוֹכֶה','זוֹכָה','בַּגָּבִיעַ','🏆']];
window.NIK_DATA={LET,PAIRS,RUN,WHO,syl,all(){const o=[];LET.forEach(l=>['a','e'].forEach(v=>o.push(syl(l,v).say)));PAIRS.forEach(p=>o.push(p[0],p[3]));
  const n1=o.length;RUN.forEach(r=>o.push(r[0]));WHO.forEach(w=>o.push(w[0]+' '+w[2],w[1]+' '+w[2]));return {list:o,n1}}};

const vowelOf=c=>/[\u05B7\u05B8\u05B2]/.test(c)?'a':/[\u05B5\u05B6\u05B1]/.test(c)?'e':'';
const paint=t=>String(t).replace(/[א-ת][\u0591-\u05C7]*/g,c=>{const v=vowelOf(c);return v?`<span class="nk${v}">${c}</span>`:c});
/* the vowel sign alone, drawn (fonts draw a lone sign badly) */
const SIGN={kamatz:'<path d="M18 12h44M40 12v24"/>',patah:'<path d="M16 20h48"/>',tsere:'<circle cx="26" cy="20" r="6"/><circle cx="54" cy="20" r="6"/>',segol:'<circle cx="22" cy="12" r="6"/><circle cx="58" cy="12" r="6"/><circle cx="40" cy="32" r="6"/>'};
const NAME={kamatz:'קָמָץ',patah:'פַּתָּח',tsere:'צֵירֶה',segol:'סֶגּוֹל'};
const sign=(m,cls)=>`<svg class="nksign ${cls||''}" viewBox="0 0 80 92" aria-hidden="true"><rect x="14" y="5" width="52" height="42" rx="9" class="nkghost"/><g transform="translate(0,53)" class="nkmark">${SIGN[m]}</g></svg>`;

/* ---- drawings ---- */
const monster=(v,fat,open)=>{const a=v==='a',c=a?['#ff8a80','#e0554d','#ffd0cb']:['#6ec1ff','#2f86d1','#cfe9ff'];
  return `<svg viewBox="0 0 220 230" class="nkmon" aria-hidden="true"><g style="transform:scale(${fat},1);transform-origin:110px 200px">
  ${a?`<path d="M60 50 L44 12 L84 36Z M160 50 L176 12 L136 36Z" fill="${c[1]}"/>`:`<path d="M75 40 Q60 0 40 14 M145 40 Q160 0 180 14" stroke="${c[1]}" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="40" cy="14" r="10" fill="#ffd54a"/><circle cx="180" cy="14" r="10" fill="#ffd54a"/>`}
  <path d="M110 26C175 26 200 80 200 135C200 195 165 214 110 214C55 214 20 195 20 135C20 80 45 26 110 26Z" fill="${c[0]}"/>
  <ellipse cx="110" cy="176" rx="58" ry="34" fill="${c[2]}"/><ellipse cx="66" cy="216" rx="24" ry="11" fill="${c[1]}"/><ellipse cx="154" cy="216" rx="24" ry="11" fill="${c[1]}"/></g>
  <circle cx="78" cy="68" r="19" fill="#fff"/><circle cx="142" cy="68" r="19" fill="#fff"/><circle cx="81" cy="71" r="9" fill="#222"/><circle cx="139" cy="71" r="9" fill="#222"/>
  ${a?`<g class="nkmouth"><ellipse cx="110" cy="117" rx="29" ry="31" fill="#7a1f2b"/><ellipse cx="110" cy="136" rx="17" ry="10" fill="#ff8fa3"/><path d="M95 90h13v10h-13zM112 90h13v10h-13z" fill="#fff"/></g>`
     :`<g class="nkmouth"><path d="M58 104Q110 96 162 104Q156 142 110 142Q64 142 58 104Z" fill="#1f3a6e"/><path d="M68 104Q110 98 152 104L150 113Q110 107 70 113Z" fill="#fff"/><ellipse cx="110" cy="134" rx="24" ry="7" fill="#ff8fa3"/></g>`}
  </svg>`};
const fishSvg=(c,t)=>`<svg viewBox="0 0 200 130" class="nkfsvg" aria-hidden="true"><path d="M150 65L196 28Q184 65 196 102Z" fill="${c[1]}"/><path d="M70 24Q96 -4 122 22Z" fill="${c[1]}"/><ellipse cx="86" cy="66" rx="80" ry="50" fill="${c[0]}"/><ellipse cx="86" cy="86" rx="56" ry="24" fill="#fff" opacity=".35"/><circle cx="32" cy="50" r="10" fill="#fff"/><circle cx="30" cy="51" r="5" fill="#222"/><path d="M12 76Q22 84 32 78" stroke="#333" stroke-width="4" fill="none" stroke-linecap="round"/></svg><b class="nkfl">${t}</b>`;
const FC=[['#ffb347','#e8842a'],['#b39ddb','#7e57c2'],['#81d49b','#3da35d'],['#ffd54a','#e0a800'],['#f8a5c2','#e0608f']];
/* boy with a kippah, girl with a long dress and long sleeves */
const kid=g=>g?`<svg viewBox="0 0 140 220" aria-hidden="true"><path d="M36 62Q24 100 30 124M104 62Q116 100 110 124" stroke="#7a4a21" stroke-width="13" fill="none" stroke-linecap="round"/><circle cx="31" cy="128" r="7" fill="#ff7eb3"/><circle cx="109" cy="128" r="7" fill="#ff7eb3"/>
  <path d="M55 176h12v32H55zM73 176h12v32H73z" fill="#fff"/><path d="M50 206h19v9H48zM71 206h19q3 9 2 9H71z" fill="#8e3b62"/><path d="M52 98h36l24 88H28Z" fill="#c678dd"/><path d="M33 172h74l5 14H28Z" fill="#a94fc4"/>
  <path d="M54 104L30 146M86 104L110 146" stroke="#c678dd" stroke-width="15" stroke-linecap="round"/><circle cx="28" cy="152" r="7" fill="#ffd7b0"/><circle cx="112" cy="152" r="7" fill="#ffd7b0"/><path d="M56 98q14 12 28 0" fill="#fff"/>
  <circle cx="70" cy="58" r="37" fill="#ffd7b0"/><path d="M33 60Q30 16 70 16Q110 16 107 60Q98 36 70 36Q42 36 33 60Z" fill="#7a4a21"/><circle cx="57" cy="62" r="4.5" fill="#333"/><circle cx="83" cy="62" r="4.5" fill="#333"/><path d="M57 75q13 12 26 0" stroke="#b3473f" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="48" cy="72" r="5" fill="#ffb3a7"/><circle cx="92" cy="72" r="5" fill="#ffb3a7"/></svg>`
 :`<svg viewBox="0 0 140 220" aria-hidden="true"><path d="M48 154h19v52H48zM73 154h19v52H73z" fill="#34558b"/><path d="M42 204h26v11H40zM72 204h26q3 11 2 11H72z" fill="#333"/><rect x="42" y="96" width="56" height="64" rx="12" fill="#3fae7c"/><path d="M42 116h56M42 134h56" stroke="#fff" stroke-width="5"/>
  <path d="M48 104L28 146M92 104L112 146" stroke="#3fae7c" stroke-width="15" stroke-linecap="round"/><circle cx="26" cy="152" r="7" fill="#ffd7b0"/><circle cx="114" cy="152" r="7" fill="#ffd7b0"/>
  <circle cx="70" cy="58" r="37" fill="#ffd7b0"/><path d="M34 54Q34 20 70 20Q106 20 106 54Q92 38 70 38Q48 38 34 54Z" fill="#4a2f1a"/><path d="M42 30Q48 10 70 10Q92 10 98 30Q70 20 42 30Z" fill="#1f4e9e"/><path d="M44 29Q70 19 96 29" stroke="#ffd54a" stroke-width="3" fill="none"/>
  <circle cx="57" cy="62" r="4.5" fill="#333"/><circle cx="83" cy="62" r="4.5" fill="#333"/><path d="M57 75q13 12 26 0" stroke="#b3473f" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
/* the roller coaster goes from right to left, like reading */
const CLIMB='M770 300C700 300 690 290 640 230L450 62',RIDE='M450 62C425 40 398 48 384 90C360 175 345 292 275 292C185 292 178 140 245 140C312 140 305 292 200 292C140 292 140 190 98 190C62 190 62 292 24 296';
const cart=(e,c)=>`<g class="nkcart"><rect x="-20" y="-26" width="40" height="20" rx="8" fill="${c}"/><circle cx="-11" cy="-5" r="5" fill="#333"/><circle cx="11" cy="-5" r="5" fill="#333"/><text x="0" y="-25" text-anchor="middle" font-size="26">${e}</text></g>`;

const CSS=`
.nkgrid,.nkleg,.nktwo,.nksea,.nkkids,.nkcoast,.nkmag{width:100%;box-sizing:border-box}.nkgrid{max-width:640px;margin:0 auto;grid-template-columns:repeat(3,minmax(0,1fr))}
.nkleg{display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:640px;margin:10px auto}
.nklc{border-radius:20px;padding:10px;text-align:center;border:4px solid;background:#fff;font-size:18px;font-weight:700}.nklc.a{border-color:#ff8a80;background:#fff4f3}.nklc.e{border-color:#6ec1ff;background:#f1f9ff}
.nklc .nkbig{display:block;font-size:clamp(40px,8vw,62px);font-weight:800;line-height:1.35}
.nka{color:#d6332a}.nke{color:#1769b5}
.nksw{display:flex;justify-content:center;margin:8px 0}
.nkword{font-size:clamp(54px,11vw,96px);font-weight:800;line-height:1.45;text-align:center;font-family:'David Libre','Frank Ruhl Libre',David,'Times New Roman',serif}
.nkread{background:#fff;border:4px solid var(--sun);border-radius:26px;padding:0 26px;width:max-content;max-width:100%;margin:6px auto 12px;box-shadow:0 6px 16px rgba(0,0,0,.12)}
.nkcookie{width:clamp(120px,24vw,170px);height:clamp(120px,24vw,170px);border-radius:50%;margin:4px auto 8px;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 24% 22%,#6b3f1d 0 5%,transparent 6%),radial-gradient(circle at 80% 26%,#6b3f1d 0 5%,transparent 6%),radial-gradient(circle at 16% 66%,#6b3f1d 0 5%,transparent 6%),radial-gradient(circle at 84% 72%,#6b3f1d 0 5%,transparent 6%),radial-gradient(circle at 50% 90%,#6b3f1d 0 4%,transparent 5%),#f0c27b;box-shadow:inset 0 -8px 0 #d59d50,0 8px 16px rgba(0,0,0,.18);transition:transform .6s cubic-bezier(.5,-.2,.6,1),opacity .6s;position:relative;z-index:5}
.nkcookie .nkword{font-size:clamp(54px,10vw,78px);line-height:1.2;color:#3a2108}
.nktwo{display:grid;grid-template-columns:1fr 1fr;gap:14px;max-width:680px;margin:0 auto}
.nkbtn{font-family:inherit;background:none;border:0;padding:0;cursor:pointer;position:relative;color:inherit;touch-action:manipulation}
.nkbtn.no,.nkpic.no,.nkfish.no{animation:shake .35s}
.nkmon{width:100%;max-width:230px;display:block;margin:0 auto;overflow:visible}.nkbtn .nktag{display:inline-block;font-size:clamp(26px,5vw,38px);font-weight:800;background:#fff;border-radius:16px;padding:0 16px;line-height:1.5;box-shadow:0 3px 8px rgba(0,0,0,.15)}
.nkbtn.eat .nkmouth{animation:nkeat .22s ease-in-out 5;transform-box:fill-box;transform-origin:center}@keyframes nkeat{50%{transform:scale(1,.25)}}
.nkbtn.ready .nkmon{animation:pzwob .5s ease-in-out infinite;transform-origin:50% 90%}.nkbtn.burped .nkmouth{transform:scale(1.35);transform-box:fill-box;transform-origin:center}
.nkburp{position:fixed;z-index:60;font-size:44px;font-weight:800;pointer-events:none;animation:nkburp 1.6s ease-out forwards}@keyframes nkburp{to{transform:translate(var(--x),var(--y)) rotate(var(--r)) scale(1.5);opacity:0}}
.nksea{position:relative;width:100%;height:min(56vh,430px);border-radius:24px;overflow:hidden;background:linear-gradient(#bfe9ff 0 14%,#4fb8e8 14%,#1c6fb0)}
.nkfish{position:absolute;width:clamp(112px,25%,190px);transform:translate(-50%,-50%);animation:nkswim 4s ease-in-out infinite alternate}@keyframes nkswim{from{margin-left:-3%}to{margin-left:3%;margin-top:10px}}
.nkfsvg{display:block;width:100%}.nkfl{position:absolute;left:43%;top:47%;transform:translate(-50%,-50%);font-size:clamp(38px,7vw,64px);line-height:1.2;color:#1b1b1b;font-family:'David Libre','Frank Ruhl Libre',David,'Times New Roman',serif}
.nkfish.up{transition:top .9s ease-in,opacity .9s;top:-22%!important;animation:none}.nkfish.up::before{content:'🪝';position:absolute;left:0;top:-34%;font-size:34px}
.nkboat{position:absolute;left:50%;top:0;transform:translateX(-50%);font-size:clamp(34px,7vw,56px);line-height:1;animation:none}
.nkbag{display:flex;gap:4px;justify-content:center;flex-wrap:wrap;font-size:24px;min-height:34px;margin:4px 0}.nkbag span{opacity:.22;filter:grayscale(1)}.nkbag .on{opacity:1;filter:none}
.nksign{width:clamp(84px,17vw,120px)}.nkghost{fill:none;stroke:#b9b2a5;stroke-width:3;stroke-dasharray:6 6}.nkmark{stroke:#222;fill:#222;stroke-width:8;stroke-linecap:round}.nkmark circle{stroke:none}
.nkopt{background:#fff;border:4px solid #d9c8ff;border-radius:24px;padding:8px 22px;font-family:inherit;font-weight:700;font-size:18px;cursor:pointer;color:inherit}.nkopt.no{animation:shake .35s}.nkopt.ok{border-color:#2fb36d;background:#eafaf0}
.nkrow{display:flex;justify-content:center;gap:18px;flex-wrap:wrap}
.nkhole{background:#fff3c4;border-radius:14px;box-shadow:inset 0 -5px 0 #ffd54a}.nkhole.done{animation:pzgrow .6s both;display:inline-block;background:#e2f8ea;box-shadow:inset 0 -5px 0 #2fb36d}
.nkmag{border-radius:24px;padding:8px 10px 14px;background:radial-gradient(circle at 50% 0,#f3e9ff,#e3d2ff)}
.nkem{font-size:clamp(64px,13vw,104px);line-height:1.15;text-align:center;display:block}
.nkpic{background:#fff;border:4px solid var(--line);border-radius:24px;padding:12px 8px;font-family:inherit;color:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px}.nkpic.ok{border-color:#2fb36d;background:#eafaf0}.nkpic small{font-size:clamp(15px,2.4vw,19px);font-weight:600}
.nkpic .nkword{font-size:clamp(36px,7vw,58px);line-height:1.35;min-height:1.35em}
.nkkids{display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:620px;margin:0 auto;border-radius:24px;padding:10px;background:linear-gradient(#d9f2ff 0 70%,#a7dd8c 70%)}
.nkkid svg{height:min(30vh,230px);width:auto;max-width:100%;display:block;margin:0 auto}.nkkid.hop svg,.nkkid.dance svg{animation:pzhop .5s ease-in-out infinite}.nkkid.dance:nth-child(2) svg{animation-delay:.25s}
.nkgifts{min-height:40px;font-size:clamp(24px,4.6vw,36px);line-height:1.15;display:flex;flex-wrap:wrap;justify-content:center}.nkgifts i{font-style:normal;animation:pzin .4s}
.nkcoast{border-radius:24px;overflow:hidden;background:linear-gradient(#a8dcff,#eaf7ff 75%,#a7dd8c 75%)}.nkcoast svg{display:block;width:100%;height:auto;max-height:40vh}
.nkseq{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
.nkend{display:flex;flex-direction:column;align-items:center;gap:10px;padding:6px 0}
.nkhat{font-size:clamp(110px,24vw,190px);line-height:1;animation:pzwob .7s ease-in-out infinite}
.nkpop{font-size:clamp(90px,19vw,150px);line-height:1}
.nksplash{animation:pzgrow .8s both}
@media(max-width:560px){.nkread{padding:0 14px}.nksea{height:46vh}.nkopt{padding:6px 12px}}
@media(prefers-reduced-motion:reduce){.nkfish{animation:none}}`;
{const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s)}

const GAMES=[['mon','👾','המפלצות הרעבות','קוראים עוגייה ומאכילים'],['fish','🎣','דיג צירופים','שומעים ותופסים את הדג'],['coast','🎢','רכבת ההרים','קוראים ברצף ועולים'],
 ['magic','🪄','הניקוד ברח!','מחזירים אותו עם שרביט'],['spy','🕵️','בלש המילים','סֵפֶר או סָפַר?'],['who','👫','הוא או היא?','שׁוֹתֶה או שׁוֹתָה?']];
const PROG={mon:'🍪',fish:'🐟',magic:'✨',spy:'👣',who:'🎁'};

/* balanced list: half A, half E, never more than two of a kind in a row */
function mix(n){let r,t=0;do{r=shuffle(Array.from({length:n},(x,i)=>i%2?'a':'e'))}while(++t<60&&r.some((v,i)=>i>1&&v===r[i-1]&&v===r[i-2]));return r}
function start(d,m){d.nm=m;d.nk=0;d.nbusy=false;d.nopen=0;d.nparty=false;d.nplayed=null;S.gkey='mine|'+S.mg;
  if(m==='mon'){const L=shuffle(LET);d.nq=mix(10).map((v,i)=>syl(L[i%L.length],v))}
  if(m==='fish'){const L=shuffle(LET);d.nq=mix(8).map((v,i)=>{const l=L[i],l2=L[(i+4)%L.length],a=syl(l,v);return {a,o:shuffle([a,syl(l,other(v)),syl(l2,v),syl(l2,other(v))]),c:shuffle(FC)}})}
  if(m==='coast'){const L=shuffle(LET),pick=(i)=>L[i%L.length];
    d.nq=[[['a'],0],[['e'],0],[['a','e'],1],[['e','a'],1],[['a','e'],0],[['e','a','e'],1],[['a','e','a'],0],[['e','a','a','e'],0]].map(([vs,same],i)=>vs.map((v,k)=>syl(same?pick(i):pick(i*2+k),v)))}
  if(m==='magic'){const e=shuffle(RUN.filter(r=>vowelOf(cl(r[0]))==='e')),a=shuffle(RUN.filter(r=>vowelOf(cl(r[0]))==='a'));
    d.nq=mix(8).map(v=>{const r=(v==='a'?a:e).pop(),c=cl(r[0]),m=Object.keys(M).find(k=>c.includes(M[k])),w=rnd(v==='a'?EV:AV);return {r,v,c,m,o:shuffle([m,w])}})}
  if(m==='spy'){const p=shuffle(PAIRS);d.nq=mix(8).map((v,i)=>({p:p[i],v,flip:Math.random()<.5}))}
  if(m==='who'){const w=shuffle(WHO);d.nq=mix(8).map((v,i)=>({w:w[i],v}));d.ngot={a:[],e:[]}}}
const cl=w=>w.match(/^[א-ת][\u0591-\u05C7]*/)[0];

window.nikStart=start;
window.renderNikud=function(d,shell){
  loadScriptOnce('tts-nik1.js?v=1',()=>{});loadScriptOnce('tts-nik2.js?v=1',()=>{});
  const col=t=>d.ncol?paint(t):t;
  if(!d.nm){
    shell(`<div class="card stage"><h2>${esc(d.game.name)}</h2>
      <div class="nkleg"><div class="nklc a"><span class="nkbig nka">אָ · אַ</span>קָמָץ ופַתָּח<br><b>A</b></div><div class="nklc e"><span class="nkbig nke">אֵ · אֶ</span>צֵירֶה וסֶגּוֹל<br><b>E</b></div></div>
      <div class="nksw"><button class="btn ${d.ncol?'sun':''}" id="nkcol" type="button" aria-pressed="${!!d.ncol}">🎨 עזרה בצבעים: ${d.ncol?'דולקת':'כבויה'}</button></div>
      <h3 class="pzh">🔤 קוראים צירופים</h3><div class="grid nkgrid">${GAMES.slice(0,3).map(tile).join('')}</div>
      <h3 class="pzh">📖 קוראים מילים</h3><div class="grid nkgrid">${GAMES.slice(3).map(tile).join('')}</div></div>`);
    document.getElementById('nkcol').onclick=()=>{d.ncol=!d.ncol;render()};
    app.querySelectorAll('[data-nm]').forEach(b=>b.onclick=()=>{start(d,b.dataset.nm);render()});return}
  const G=GAMES.find(g=>g[0]===d.nm),N=d.nq.length,fin=d.nk>=N,q=d.nq[d.nk],m=d.nm;
  const $=id=>document.getElementById(id),all=s=>[...app.querySelectorAll(s)];
  const ok=()=>S.data===d&&d.nm===m;
  const later=(f,ms)=>TIMERS.push(setTimeout(()=>{if(ok())f()},ms));
  const frame=(help,html)=>{shell(`<div class="card stage pzcard"><div class="pztop"><button class="ghost" id="nkback" type="button">→ לכל המשחקים</button><h2 class="pzt">${G[1]} ${G[2]}</h2><span class="pzprog">${fin?N:d.nk+1} / ${N}</span></div><p class="muted pzhelp">${help}</p>
    ${PROG[m]?`<div class="nkbag">${d.nq.map((x,i)=>`<span class="${i<d.nk?'on':''}">${PROG[m]}</span>`).join('')}</div>`:''}${html}</div>`);
    $('nkback').onclick=()=>{d.nm=null;d.nbusy=false;render()}};
  const no=el=>{SFX.bad();el.classList.remove('no');void el.offsetWidth;el.classList.add('no')};
  /* say, then go on: waits for the voice, at least min ms, at most 7 seconds */
  const say=(arr,min,cb)=>{let a=false,b=false,z=false;const go=()=>{if(a&&b&&!z){z=true;cb()}};later(()=>{b=true;go()},min);later(()=>{a=b=true;go()},7000);saySeq(arr,()=>{a=true;if(ok())go()})};
  const next=()=>{d.nbusy=false;d.nk++;render()};
  const party=rain=>{if(d.nparty)return;d.nparty=true;pzRain(rain);later(()=>pzRain(rain),1800);pzTune()};
  const again=`<div class="row"><button class="btn sun" id="nkagain" type="button">🔁 עוד פעם</button><button class="btn" id="nkother" type="button">משחק אחר</button></div>`;
  const bindAgain=()=>{$('nkagain').onclick=()=>{start(d,m);render()};$('nkother').onclick=()=>{d.nm=null;render()}};
  const free=()=>!S.overlay&&!d.nbusy;

  if(m==='mon'){
    const cnt=v=>d.nq.slice(0,d.nk).filter(x=>x.v===v).length,mon=v=>`<button class="nkbtn ${fin&&!(d.nopen&(v==='a'?1:2))?'ready':''} ${fin&&(d.nopen&(v==='a'?1:2))?'burped':''}" data-v="${v}" type="button" aria-label="${v==='a'?'המפלצת של קמץ ופתח':'המפלצת של צירה וסגול'}">${monster(v,(1+cnt(v)*.045).toFixed(3))}<span class="nktag nk${v}">${v==='a'?'אָ אַ':'אֵ אֶ'}</span></button>`;
    const both=d.nopen===3;
    frame(fin?(both?'איזה גרעפס!':'אוי, הן אכלו יותר מדי! נוגעים בכל מפלצת ורואים מה קורה…'):'קוראים בקול את העוגייה – ונותנים אותה למפלצת הנכונה',`${fin?(both?`<div class="nkend"><div class="pzfmsg">גְּרֶפְּס! סליחה… היה כל כך טעים! 😂</div>${again}</div>`:''):`<div class="nkcookie" id="nkck"><span class="nkword">${col(q.t)}</span></div>`}<div class="nktwo">${mon('a')}${mon('e')}</div>`);
    if(both){party(['🍪','😂','💨','🎉']);bindAgain()}
    all('[data-v]').forEach(b=>b.onclick=()=>{if(!free())return;const v=b.dataset.v;
      if(fin){const bit=v==='a'?1:2;if(d.nopen&bit)return;d.nopen|=bit;SFX.burp();const r=b.getBoundingClientRect();
        shuffle(d.nq.filter(x=>x.v===v)).concat(d.nq.filter(x=>x.v===v)).forEach((x,i)=>{const e=document.createElement('span');e.className='nkburp nk'+v;e.textContent=x.t;e.style.left=(r.left+r.width/2)+'px';e.style.top=(r.top+r.height*.45)+'px';e.style.setProperty('--x',(Math.random()*360-180)+'px');e.style.setProperty('--y',(-120-Math.random()*220)+'px');e.style.setProperty('--r',(Math.random()*80-40)+'deg');e.style.animationDelay=i*.07+'s';document.body.appendChild(e);setTimeout(()=>e.remove(),2600)});
        d.nbusy=true;b.classList.remove('ready');b.classList.add('burped');later(()=>{d.nbusy=false;render()},1300);return}
      if(v!==q.v){no(b);return}
      d.nbusy=true;const c=$('nkck'),r=c.getBoundingClientRect(),t=b.getBoundingClientRect();c.style.transform=`translate(${t.left+t.width/2-r.left-r.width/2}px,${t.top+t.height*.42-r.top-r.height/2}px) scale(.25)`;c.style.opacity='.2';
      addStar();later(()=>{b.classList.add('eat');say([q.say],1300,next)},650)});
    return}

  if(m==='fish'){
    if(fin){const op=d.nopen;
      frame(op?'תפסת לִוְיָתָן!':'משהו ענקי מושך את החכה! נוגעים בה ומושכים חזק!',`<div class="nksea" style="display:flex;align-items:center;justify-content:center">${op?`<div class="nkend"><span class="nkpop nksplash">🐋</span><div class="pzfmsg">שְׁפְּרִיץ! הלווייתן השפריץ על כולם מים! 💦</div>${again}</div>`:`<button class="nkbtn nkhat" id="nkrod" type="button" aria-label="מושכים בחכה">🎣</button>`}</div>`);
      if(op){SFX.splash();party(['💦','🐋','🐟','💧']);bindAgain()}else $('nkrod').onclick=()=>{d.nopen=1;render()};return}
    const pos=[[26,34],[74,36],[27,75],[75,77]],play=()=>saySeq([q.a.say]);
    frame(SFX.muted?'🔇 הצלילים כבויים – לוחצים למעלה על הרמקול כדי להדליק':'מקשיבים לצירוף – ותופסים את הדג שכתוב עליו מה ששמענו',`<div class="row"><button class="btn sun" id="nkhear" type="button">🔊 שומעים שוב</button></div><div class="nksea"><span class="nkboat">⛵</span>${q.o.map((o,i)=>`<button class="nkbtn nkfish" data-i="${i}" type="button" style="left:${pos[i][0]}%;top:${pos[i][1]}%;animation-delay:-${i}s">${fishSvg(q.c[i],col(o.t))}</button>`).join('')}</div>`);
    $('nkhear').onclick=play;if(d.nplayed!==q){d.nplayed=q;later(()=>{if(d.nq[d.nk]===q&&!d.nbusy)play()},600)}
    all('.nkfish').forEach(b=>b.onclick=()=>{if(!free())return;const o=q.o[+b.dataset.i];
      if(o!==q.a){no(b);d.nbusy=true;later(()=>{b.classList.remove('no');say([q.a.say],300,()=>{d.nbusy=false})},500);return}
      d.nbusy=true;addStar();b.classList.add('up');later(()=>say([q.a.say],700,next),400)});
    return}

  if(m==='coast'){
    const top=fin&&!d.nopen,done=fin&&d.nopen===2;
    frame(fin?(done?'איזו נסיעה!':top?'הגענו לפסגה! מחזיקים חזק…':'ווווווּוּוּ!!!'):'קוראים בקול את הצירופים, לאט ובלי לעצור. אפשר לבדוק עם הרמקול – ואז עולים',
     `<div class="nkcoast"><svg viewBox="0 0 800 320" aria-hidden="true">${[[120,60],[330,36],[620,70]].map(p=>`<text x="${p[0]}" y="${p[1]}" font-size="44">☁️</text>`).join('')}<g stroke="#c9a26b" stroke-width="5">${[720,660,600,540,480,430,390].map(x=>`<path d="M${x} 312V${x>690?296:x>640?258:x>430?Math.round(62+(x-450)*.885):x>400?56:78}"/>`).join('')}</g>
      <g fill="none" stroke-linecap="round"><path d="${CLIMB}" stroke="#e8590c" stroke-width="9"/><path d="${RIDE}" stroke="#e8590c" stroke-width="9"/><path d="${CLIMB}" stroke="#fff" stroke-width="2" stroke-dasharray="3 12"/><path d="${RIDE}" stroke="#fff" stroke-width="2" stroke-dasharray="3 12"/></g><path id="nkpath" d="${CLIMB}${RIDE.replace(/^M450 62/,'')}" fill="none"/><path id="nkclimb" d="${CLIMB}" fill="none"/>
      <text x="452" y="40" font-size="34" text-anchor="middle">🚩</text>${cart('😄','#4dabf7')}${cart('🤩','#ffd43b')}${cart('😃','#ff6b6b')}</svg></div>
      ${fin?(done?`<div class="nkend"><div class="pzfmsg">ירדנו בטיל – ואפילו עשינו לוּפּ! 🎢🤩</div>${again}</div>`:top?`<div class="row"><button class="btn sun" id="nkgo" type="button">🎢 יורדים!</button></div>`:''):
      `<div class="nkread"><div class="nkseq">${q.map(x=>`<span class="nkword">${col(x.t)}</span>`).join('')}</div></div><div class="row"><button class="btn sun" id="nkread" type="button">✅ קראתי – עולים!</button><button class="btn" id="nkhear" type="button">🔊 בודקים</button></div>`}`);
    const P=$('nkpath'),C=$('nkclimb').getTotalLength(),T=P.getTotalLength(),carts=all('.nkcart'),place=L=>carts.forEach((c,i)=>{const l=Math.max(1,Math.min(T-1,L-i*46)),a=P.getPointAtLength(Math.max(0,l-1)),b=P.getPointAtLength(Math.min(T,l+1));c.setAttribute('transform',`translate(${b.x},${b.y}) rotate(${Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI-180})`)});
    const at=k=>100+(C-100)*k/N;
    const move=(from,to,ms,ease,cb)=>{const t0=performance.now();const step=()=>{if(!ok()||!P.isConnected)return;const p=Math.min(1,(performance.now()-t0)/ms);place(from+(to-from)*ease(p));if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step);later(cb,ms+80)};
    if(done){place(T-2);party(['🎢','🎉','🤩','⭐']);bindAgain();return}
    place(at(d.nk));
    if(fin){if(top)$('nkgo').onclick=()=>{if(!free())return;d.nbusy=true;d.nopen=1;$('nkgo').disabled=true;SFX.whoosh();later(()=>SFX.whoosh(),900);later(()=>SFX.whoosh(),1900);move(C,T-2,3600,p=>p*p*(1.6-.6*p),()=>{d.nbusy=false;d.nopen=2;render()})};return}
    $('nkhear').onclick=()=>{if(free())saySeq(q.map(x=>x.say))};
    $('nkread').onclick=()=>{if(!free())return;d.nbusy=true;addStar();$('nkread').disabled=true;move(at(d.nk),at(d.nk+1),900,p=>p*(2-p),next)};
    return}

  if(m==='magic'){
    if(fin){const op=d.nopen;frame(op?'אברא קדברא!':'כל הניקוד חזר הביתה! נוגעים בכובע ואומרים: אברא קדברא!',`<div class="nkmag"><div class="nkend">${op?`<span class="nkpop"><span class="pzfbig a-bounce">🐇</span></span><span style="font-size:70px;line-height:1">🎩</span><div class="pzfmsg">מהכובע קפץ ארנב! איזה קסם! ✨</div>${again}`:`<button class="nkbtn nkhat" id="nkhat" type="button" aria-label="נוגעים בכובע">🎩</button>`}</div></div>`);
      if(op){party(['🐇','✨','🎩','🕊️']);bindAgain()}else $('nkhat').onclick=()=>{SFX.zip();d.nopen=1;render()};return}
    const w=q.r[0],bare=q.c.replace(M[q.m],''),rest=w.slice(q.c.length);
    frame('הניקוד של האות הצהובה ברח! מסתכלים בתמונה, אומרים את המילה – ובוחרים איזה ניקוד חסר',`<div class="nkmag"><span class="nkem">${q.r[1]}</span><div class="nkread"><div class="nkword"><span class="nkhole" id="nkhole">${bare}</span>${rest}</div></div><div class="nkrow">${q.o.map(o=>`<button class="nkopt" data-m="${o}" type="button">${sign(o,d.ncol?'c'+(AV.includes(o)?'a':'e'):'')}<br>${NAME[o]}</button>`).join('')}</div></div>`);
    all('.nkopt').forEach(b=>b.onclick=()=>{if(!free())return;if(b.dataset.m!==q.m){no(b);return}
      d.nbusy=true;addStar();SFX.zip();b.classList.add('ok');const h=$('nkhole');h.innerHTML=paint(q.c);h.classList.add('done');later(()=>say([w],1300,next),500)});
    return}

  if(m==='spy'){
    if(fin){const op=d.nopen;frame(op?'התעלומה נפתרה!':'עקבות העוגיות מובילות לכאן… מי אכל את העוגיות? פותחים את הארון!',`<div class="nkend">${op?`<div class="pzfrow"><span class="pzfbig a-bounce">🐱</span><span class="pzfbig a-grow">🍪</span></div><div class="pzfmsg">זה החתול! כל השפם שלו מלא פירורים! 😹</div>${again}`:`<button class="nkbtn nkhat" id="nkdoor" type="button" aria-label="פותחים את הארון">🚪</button>`}</div>`);
      if(op){party(['🍪','😹','🔍','🐾']);bindAgain()}else $('nkdoor').onclick=()=>{SFX.creak();d.nopen=1;render()};return}
    const p=q.p,W=v=>v==='e'?p.slice(0,3):p.slice(3),card=v=>`<button class="nkpic" data-v="${v}" type="button"><span class="nkem">${W(v)[1]}</span><small>${W(v)[2]}</small><span class="nkword" aria-hidden="true"></span></button>`;
    frame('קוראים את המילה בקול – ומגלים לאיזו תמונה היא מתאימה. שימו לב לניקוד!',`<div class="nkread"><div class="nkword">${col(W(q.v)[0])}</div></div><div class="nktwo">${(q.flip?['a','e']:['e','a']).map(card).join('')}</div>`);
    all('.nkpic').forEach(b=>b.onclick=()=>{if(!free())return;if(b.dataset.v!==q.v){no(b);return}
      d.nbusy=true;addStar();b.classList.add('ok');all('.nkpic').forEach(x=>x.querySelector('.nkword').innerHTML=paint(W(x.dataset.v)[0]));later(()=>say([W(q.v)[0],W(other(q.v))[0]],2200,next),500)});
    return}

  /* who: he (E at the end) or she (A at the end) */
  const kidB=v=>`<button class="nkbtn nkkid ${fin?'dance':''}" data-v="${v}" type="button" ${fin?'disabled':''} aria-label="${v==='e'?'הוא':'היא'}">${kid(v==='a')}<span class="nktag">${v==='e'?'הוא':'היא'}</span><span class="nkgifts">${d.ngot[v].map(x=>`<i>${x}</i>`).join('')}</span></button>`;
  frame(fin?'כל המתנות חולקו!':'קוראים את המשפט בקול – זה הוא או היא? נוגעים בילד או בילדה',`${fin?`<div class="nkend"><div class="pzfmsg">מסיבת ריקודים! קראת מצוין! 🎵🎉</div></div>`:`<div class="nkread"><div class="nkword" style="font-size:clamp(34px,7vw,64px)">${col(q.w[q.v==='e'?0:1])} ${q.w[2]}</div></div>`}<div class="nkkids">${kidB('e')}${kidB('a')}</div>${fin?again:''}`);
  if(fin){party(['🎵','🎈','🎁','🎉']);bindAgain();return}
  all('[data-v]').forEach(b=>b.onclick=()=>{if(!free())return;if(b.dataset.v!==q.v){no(b);return}
    d.nbusy=true;addStar();b.classList.add('hop');d.ngot[q.v].push(q.w[3]);b.querySelector('.nkgifts').insertAdjacentHTML('beforeend',`<i>${q.w[3]}</i>`);later(()=>say([q.w[q.v==='e'?0:1]+' '+q.w[2]],1500,next),500)});
};
function tile(g){return `<button class="tile" data-nm="${g[0]}" type="button"><span class="big">${g[1]}</span>${g[2]}<span class="sub">${g[3]}</span></button>`}
})();
