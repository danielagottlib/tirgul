/* "קוראים עם ניקוד": reading games (personal game kind 'nikud'): צירה / סגול (E) against קמץ / פתח (A).
   d.nmode: 't' (the default) = only צירה, 'c' = the two sounds against each other.
   ONLY one letter with its vowel sign (מָ / מֶ): no words and no strings of syllables (Daniela's request).
   voices: tts-nik1.js (Google Hebrew voice, keyed by ttsHash) */
(function(){
/* syllables: [letter with its dots]; the voice gets the syllable with ה at the end (מָה / מֶה) so it is read as a syllable */
const LET=['בּ','גּ','דּ','ל','מ','נ','ס','פּ','ק','ר','שׁ','ט','ז'];
const M={kamatz:'\u05B8',patah:'\u05B7',tsere:'\u05B5',segol:'\u05B6'},AV=['kamatz','patah'],EV=['tsere','segol'];
const rnd=a=>a[Math.floor(Math.random()*a.length)],other=v=>v==='a'?'e':'a';
const put=(l,m)=>l[0]+M[m]+l.slice(1);
const syl=(l,v,m)=>{m=m||rnd(v==='a'?AV:EV);return {l,v,m,t:put(l,m),say:put(l,v==='a'?'kamatz':'segol')+'ה'}};
window.NIK_DATA={LET,syl,all(){const o=[];LET.forEach(l=>['a','e'].forEach(v=>o.push(syl(l,v).say)));return o}};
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
const sockSvg=(c,t)=>`<svg viewBox="0 0 150 170" class="nksock" aria-hidden="true"><path d="M44 14H112V92Q112 104 102 114L64 150Q44 166 24 150Q6 132 26 114L44 98Z" fill="${c[0]}"/><path d="M40 8h76v24H40z" fill="${c[1]}"/><path d="M26 114L48 96Q66 116 60 153Q40 164 24 150Q6 132 26 114Z" fill="${c[1]}" opacity=".55"/></svg><b class="nksl">${t}</b>`;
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
.nkcoast{position:relative;border-radius:24px;overflow:hidden;background:linear-gradient(#a8dcff,#eaf7ff 75%,#a7dd8c 75%)}.nkcoast svg{display:block;width:100%;height:auto;max-height:40vh}
.nkseq{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
.nkwant{text-align:center;font-weight:700;font-size:clamp(20px,3.4vw,28px);margin:0 auto 10px;padding:4px 20px;border-radius:18px;border:4px solid;background:#fff}.nkwant.a{border-color:#ff8a80}.nkwant.e{border-color:#6ec1ff}.nkwant b{font-size:1.3em}
.nkcells{width:100%;max-width:680px;margin:0 auto;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.nkcells.s{grid-template-columns:repeat(3,minmax(0,1fr));max-width:560px}.nkcells .nkpic.ok{transform:scale(1.05)}
.nkcells .nkpic .nkword{font-size:clamp(42px,9vw,76px)}
.nkline{width:100%;box-sizing:border-box;border-radius:24px;padding:14px 10px;background:linear-gradient(#d9f2ff,#f3fbff)}
.nksock{display:block;width:100%;max-width:150px;margin:0 auto}.nksk .nksl{position:absolute;left:52%;top:43%;transform:translate(-50%,-50%);font-size:clamp(38px,8vw,62px);line-height:1.2;color:#1b1b1b;background:rgba(255,255,255,.82);border-radius:14px;padding:0 8px;font-family:'David Libre','Frank Ruhl Libre',David,'Times New Roman',serif}
.nksk{transition:transform .25s,opacity .4s}.nksk.sel{transform:translateY(-10px) scale(1.08);filter:drop-shadow(0 0 10px #ffb300)}.nksk.gone{opacity:.25}
.nkleg.one,.nktwo.one{grid-template-columns:minmax(0,1fr);max-width:320px}.nksw{gap:10px;flex-wrap:wrap}
.nkcells.p{grid-template-columns:repeat(3,minmax(0,1fr));max-width:560px}
.nkshow{position:relative;width:100%;height:min(58vh,480px);border-radius:26px;overflow:hidden;container-type:size;box-shadow:0 10px 30px rgba(0,0,0,.3);user-select:none;touch-action:manipulation}
.nkshow button{user-select:none;-webkit-tap-highlight-color:transparent}
.nkroom{background:linear-gradient(#ffe9b8 0 72%,#c98f52 72%)}.nkocean{background:linear-gradient(#ffd9a0,#ffb3c7 34%,#2f9bd6 34%,#0c4f8a)}.nknight{background:radial-gradient(circle at 50% 70%,#7a3cc9,#2a1052 70%)}.nkdisco{background:#241542}
.nkbit{position:absolute;z-index:6;font-size:clamp(24px,5cqw,40px);font-weight:800;line-height:1;pointer-events:none;animation:nkbit 1.4s ease-out forwards;color:#1769b5;text-shadow:0 0 6px #fff}.nkbit.dot{width:11px;height:11px;border-radius:50%;box-shadow:0 0 10px currentColor}
@keyframes nkbit{from{transform:translate(-50%,-50%) scale(.3)}60%{opacity:1}to{transform:translate(calc(-50% + var(--x)),calc(-50% + var(--y))) rotate(var(--r));opacity:0}}
.nkshow.flash::after{content:'';position:absolute;inset:0;background:#fff;z-index:9;pointer-events:none;animation:nkflash .7s ease-out forwards}@keyframes nkflash{to{opacity:0}}
.nkshow.quake{animation:nkquake .12s linear 8}@keyframes nkquake{25%{transform:translate(-6px,3px) rotate(-.6deg)}75%{transform:translate(6px,-3px) rotate(.6deg)}}
.nkfm{position:absolute!important;top:56%;width:min(34cqw,40cqh);transform:translate(-50%,-50%);z-index:4}.nkin{display:block;transition:transform .3s cubic-bezier(.3,2.2,.5,1);transform-origin:50% 80%}.nkin.jig .nkmon{animation:nkjig .4s}@keyframes nkjig{30%{transform:scale(1.12,.9)}60%{transform:scale(.92,1.1)}}
.nkfm.zoom{animation:nkzoom 4s linear}.nkfm.zoom2{animation:nkzoom 4s linear reverse}
@keyframes nkzoom{0%{left:50%;top:56%;transform:translate(-50%,-50%) rotate(0)}12%{left:86%;top:20%;transform:translate(-50%,-50%) rotate(200deg) scale(.8)}25%{left:14%;top:26%;transform:translate(-50%,-50%) rotate(520deg) scale(.7)}38%{left:80%;top:76%;transform:translate(-50%,-50%) rotate(800deg) scale(.65)}50%{left:22%;top:78%;transform:translate(-50%,-50%) rotate(1080deg) scale(.6)}62%{left:50%;top:14%;transform:translate(-50%,-50%) rotate(1400deg) scale(.55)}75%{left:88%;top:55%;transform:translate(-50%,-50%) rotate(1700deg) scale(.5)}88%{left:14%;top:48%;transform:translate(-50%,-50%) rotate(1980deg) scale(.6)}100%{left:50%;top:56%;transform:translate(-50%,-50%) rotate(2160deg) scale(.8)}}
.nkfm.dizzy{animation:nkdizzy .7s ease-in-out infinite alternate}.nkfm.dizzy .nkin{transform:scale(1)!important}@keyframes nkdizzy{from{transform:translate(-50%,-50%) rotate(-12deg)}to{transform:translate(-50%,-50%) rotate(12deg)}}.nkdz{position:absolute;left:50%;top:-14%;font-size:clamp(44px,12cqw,80px);line-height:1;margin-left:-.5em;animation:pzhop .6s ease-in-out infinite}
.nkboat.big{font-size:clamp(60px,15cqw,120px);top:18%;animation:pzwob 1.6s ease-in-out infinite;transform:none;margin-left:-.5em}.nkrod{position:absolute!important;left:50%;top:62%;transform:translate(-50%,-50%);font-size:clamp(100px,26cqw,190px);line-height:1;transition:transform .15s;z-index:4}
.nkpow{position:absolute;bottom:14px;left:15%;right:15%;height:22px;border-radius:20px;background:rgba(255,255,255,.4);overflow:hidden}.nkpow i{display:block;height:100%;width:0;background:linear-gradient(90deg,#ff5252,#ffd740);transition:width .2s}
.nkwhale{position:absolute;font-size:clamp(130px,42cqw,300px);line-height:1;z-index:5;transform:translate(-50%,-50%)}.nkwhale.leap{animation:nkleap 2.2s ease-in-out both}@keyframes nkleap{0%{left:95%;top:125%;transform:translate(-50%,-50%) rotate(40deg)}50%{left:52%;top:26%;transform:translate(-50%,-50%) rotate(0) scale(1.15)}100%{left:8%;top:125%;transform:translate(-50%,-50%) rotate(-45deg)}}
.nkwhale.rest{left:50%;top:74%;animation:nkbobw 1.4s ease-in-out infinite alternate}@keyframes nkbobw{from{transform:translate(-50%,-46%) rotate(-3deg) scale(.8)}to{transform:translate(-50%,-56%) rotate(3deg) scale(.8)}}
.nkwave{position:absolute;inset:100% 0 auto;height:130%;background:linear-gradient(#d8f4ff,#4fb8e8 30%,#1c6fb0);border-radius:50% 50% 0 0/12% 12% 0 0;z-index:7}.soak .nkwave{animation:nksoak 1.7s ease-in-out}@keyframes nksoak{45%,60%{top:-12%}100%{top:100%}}
.nkjet{position:absolute;left:50%;top:52%;font-size:clamp(26px,7cqw,52px);line-height:1;z-index:4;animation:nkjet 1.8s cubic-bezier(.2,.8,.6,1) forwards}@keyframes nkjet{45%{transform:translate(calc(-50% + var(--x)*.6),-48cqh) rotate(200deg)}100%{transform:translate(calc(-50% + var(--x)),40cqh) rotate(420deg);opacity:.6}}
.nktw{animation:nktw 1.8s ease-in-out infinite alternate}@keyframes nktw{from{opacity:.25}}
.nkflame{transform-origin:0 50px;transform:scale(.35);transition:transform .2s}.burn .nkflame{animation:nkflame .12s linear infinite alternate}@keyframes nkflame{from{transform:scale(1,1)}to{transform:scale(1.15,1.35)}}#nkrk.rumble>g{animation:nkrum .08s linear infinite alternate}#nkrk.rumble .nkflame{animation:nkflame .12s linear infinite alternate}@keyframes nkrum{from{transform:translate(-3px,0)}to{transform:translate(3px,-2px)}}
.nkpad svg{max-height:44vh;overflow:visible}.nklamp{fill:#3c4658;stroke:#fff;stroke-width:2.5}.nklamp.on{fill:#51ff6a;filter:drop-shadow(0 0 6px #51ff6a)}.nkcount{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none}.nkcount b{font-size:clamp(100px,24vw,200px);line-height:1;color:#fff;text-shadow:0 0 24px #ff7a1a,0 6px 0 #e8590c;animation:pzgrow .5s both}.btn.nkbig{font-size:clamp(24px,5vw,34px);animation:pzwob .7s ease-in-out infinite}
.nkgarden{position:relative;height:min(50vh,430px);border-radius:26px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,.3);margin-bottom:12px;touch-action:manipulation}.nkgsvg{position:absolute;inset:0;width:100%;height:100%}
.nkfly2{position:absolute;width:8px;height:8px;border-radius:50%;background:#fffbb0;box-shadow:0 0 12px 5px rgba(255,240,120,.8);animation:nkff 5s ease-in-out infinite}@keyframes nkff{25%{transform:translate(26px,-22px);opacity:.3}50%{transform:translate(-14px,-38px);opacity:1}75%{transform:translate(-30px,8px);opacity:.4}}
.nkstone{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);background:radial-gradient(circle at 40% 25%,#fffef6,#ffeeb8);border:6px solid #ffc933;border-radius:34px;padding:0 34px;box-shadow:0 0 0 5px #8a5a18,0 0 46px 12px rgba(255,232,130,.75);z-index:2}.nkstone .nkword{font-size:clamp(84px,17vw,140px)}#nkhole{display:inline-block}#nkhole.home{animation:pzgrow .7s both}
.nkgarden{width:100%;container-type:size;height:min(56vh,480px);user-select:none}
.nkbigl{position:absolute;left:50%;top:0;transform:translateX(-50%);z-index:2;line-height:1}.nkbigl span{display:block;font:800 min(70cqh,64cqw)/1.02 'David Libre','Frank Ruhl Libre',David,'Times New Roman',serif;color:#e9e2ff;-webkit-text-stroke:min(3cqh,14px) #2a1863;paint-order:stroke fill;filter:drop-shadow(0 8px 10px rgba(0,0,0,.35));transform-origin:50% 90%;animation:nksad 2.6s ease-in-out infinite alternate}@keyframes nksad{from{transform:rotate(-2deg)}to{transform:rotate(2deg) scale(.98)}}
.nkbigl.nope span{animation:nkshk .12s linear 5}
.lit .nkbigl span{color:#ffe14a;-webkit-text-stroke-color:#7a3a00;filter:drop-shadow(0 0 18px #fff3a0) drop-shadow(0 0 44px #ffd021);animation:nkjoy .75s cubic-bezier(.3,1.6,.5,1) 2,nkglow 1.1s ease-in-out 1.5s infinite alternate}@keyframes nkjoy{0%,100%{transform:none}25%{transform:scale(1.1,.86)}55%{transform:translateY(-7cqh) scale(.96,1.08)}}@keyframes nkglow{from{transform:scale(1)}to{transform:scale(1.05)}}
.nkrays{position:absolute;left:50%;top:36%;width:180cqh;height:180cqh;margin:-90cqh 0 0 -90cqh;border-radius:50%;background:repeating-conic-gradient(rgba(255,244,160,.6) 0 12deg,transparent 12deg 30deg);-webkit-mask:radial-gradient(#000 10%,transparent 62%);mask:radial-gradient(#000 10%,transparent 62%);opacity:0;transition:opacity .5s;z-index:1}.lit .nkrays{opacity:1;animation:spin2 14s linear infinite}
.nkslot{position:absolute;left:50%;top:79%;width:min(36cqh,34cqw);height:24cqh;transform:translate(-50%,-50%);border:4px dashed rgba(255,255,255,.75);border-radius:24px;z-index:2;transition:.2s}.nkslot.hot{border-color:#ffe14a;background:rgba(255,225,74,.18);animation:pzwob .6s ease-in-out infinite}.nkslot.over{background:rgba(255,225,74,.6);box-shadow:0 0 34px 8px #ffe14a}.lit .nkslot{opacity:0}
.nkdrag{position:absolute!important;width:min(36cqh,30cqw);transform:translate(-50%,-50%);z-index:4;cursor:grab;touch-action:none;filter:drop-shadow(0 6px 6px rgba(0,0,0,.35))}.nkdrag svg{display:block;width:100%;overflow:visible;pointer-events:none}.nkdrag b{display:block;width:max-content;margin:2px auto 0;background:#fff;border-radius:12px;padding:0 10px;font-size:clamp(15px,3.6cqw,22px)}
.nkdrag.held{cursor:grabbing;z-index:8;scale:1.12}.nkdrag.stand svg{animation:pzwob 1.3s ease-in-out infinite}.nkdrag.back{transition:left .5s,top .5s}.nkdrag.off{opacity:0;transition:opacity .4s;pointer-events:none}
.nkdrag.docked{width:min(30cqh,28cqw);transition:left .35s,top .35s,width .35s;cursor:default}.docked .nklgs,.docked b{display:none!important}.lit .nkdrag.docked{filter:drop-shadow(0 0 12px #fff) drop-shadow(0 0 26px #ffe14a);animation:nksit .55s ease-in-out infinite alternate}@keyframes nksit{to{transform:translate(-50%,-56%) scale(1.06)}}
.nkdrag.run.r0{animation:nkr0 6.5s ease-in-out infinite}.nkdrag.run.r1{animation:nkr1 7s ease-in-out infinite}.nkdrag.run.r2{animation:nkr2 6.5s ease-in-out infinite}.nkdrag.run.r3{animation:nkr3 7.5s ease-in-out infinite}.nkunder{min-height:64px}
.nkear{position:absolute!important;top:10px;left:10px;z-index:3}
.nkdrag.nke{color:#1c8dff}.nkdrag.nka{color:#f0453a}
.nkrun{position:absolute!important;width:clamp(74px,15vw,112px);transform:translate(-50%,-50%);z-index:4}.nkrun svg,.nkjump svg,.nkfall svg,.nkmush svg{display:block;width:100%;overflow:visible}
.nklg{animation:nkleg .26s linear infinite alternate;transform-box:fill-box;transform-origin:50% 0}.nklg.b{animation-direction:alternate-reverse}@keyframes nkleg{from{transform:rotate(24deg)}to{transform:rotate(-24deg)}}
.nkrun.r0{animation:nkr0 5.5s ease-in-out infinite}.nkrun.r1{animation:nkr1 6s ease-in-out infinite}.nkrun.r2{animation:nkr2 5s ease-in-out infinite}.nkrun.r3{animation:nkr3 6.5s ease-in-out infinite}
@keyframes nkr0{0%,100%{left:14%;top:76%}30%{left:26%;top:52%}60%{left:12%;top:30%}80%{left:22%;top:64%}}@keyframes nkr1{0%,100%{left:86%;top:28%}35%{left:78%;top:56%}70%{left:88%;top:80%}}@keyframes nkr2{0%,100%{left:88%;top:78%}40%{left:76%;top:68%}55%{left:80%;top:36%}80%{left:88%;top:52%}}@keyframes nkr3{0%,100%{left:12%;top:32%}30%{left:24%;top:44%}65%{left:14%;top:80%}}
.nkrun.got{animation:none;width:clamp(34px,7vw,52px);transition:left .55s cubic-bezier(.4,1.3,.6,1),top .55s cubic-bezier(.3,-.6,.6,1),width .5s}
.nkmush{position:absolute!important;left:50%;bottom:2%;width:min(52cqw,52cqh);transform:translateX(-50%);z-index:3}.nkmush.sq svg{animation:nksq .45s}.nkmush svg{transform-origin:50% 100%}@keyframes nksq{25%{transform:scale(1.25,.6)}60%{transform:scale(.88,1.18)}}
.nkjump{position:absolute;bottom:42cqh;width:min(22cqw,20cqh);margin-left:calc(min(22cqw,20cqh)/-2);z-index:4;pointer-events:none}.nkjump.hop{animation:nkhopu .8s cubic-bezier(.2,.8,.7,1)}@keyframes nkhopu{45%{transform:translateY(var(--h)) rotate(180deg)}100%{transform:rotate(360deg)}}
.nkjump.moon0,.nkjump.moon1{animation:nkmoonu 2.3s ease-in forwards}.nkjump.moon1{animation-delay:.12s}@keyframes nkmoonu{to{left:82%;bottom:78cqh;transform:rotate(1080deg) scale(.25)}}
.nkfall{position:absolute;width:min(17cqw,17cqh);margin-left:-4%;z-index:5;pointer-events:none;animation:nkfallk 2.6s ease-out both}.nkfall:nth-child(3n){--e:52cqh}.nkfall:nth-child(3n+1){--e:66cqh}.nkfall:nth-child(3n+2){--e:78cqh}.nkfall i{position:absolute;left:0;right:0;text-align:center;bottom:84%;font-style:normal;font-size:min(13cqw,13cqh);line-height:1}.nkfall svg{animation:nkdance2 .5s ease-in-out infinite alternate}@keyframes nkfallk{from{top:-40cqh}to{top:var(--e,64cqh)}}@keyframes nkdance2{from{transform:rotate(-10deg)}to{transform:rotate(10deg) translateY(-8%)}}
.nkskyb{position:absolute;left:0;right:0;bottom:0;height:700%;background:radial-gradient(circle,#fff 1.6px,transparent 2px) 0 0/90px 70px,radial-gradient(circle,#ffe9a8 1.6px,transparent 2px) 40px 30px/130px 110px,linear-gradient(#070321,#1b0f55 38%,#4a4fd0 62%,#7cc7ff 82%,#d9f3ff);animation:nkskyk 6s cubic-bezier(.5,0,.7,1) both}@keyframes nkskyk{to{transform:translateY(85.7%)}}
.nkkm{position:absolute;top:10px;left:50%;transform:translateX(-50%);z-index:7;background:rgba(10,8,40,.75);color:#7dffa0;font-weight:800;font-size:clamp(20px,5cqw,34px);border-radius:16px;padding:4px 18px;white-space:nowrap}
.nkship{position:absolute!important;left:50%;top:52%;height:62cqh;width:35cqh;transform:translate(-50%,-50%);z-index:5;animation:nkshipk .16s linear infinite alternate}.nkship svg{height:100%;width:100%;overflow:visible}@keyframes nkshipk{from{transform:translate(-51.5%,-50%) rotate(-1.2deg)}to{transform:translate(-48.5%,-51%) rotate(1.2deg)}}
.nkpass{position:absolute;line-height:1;margin-left:-.5em;z-index:3;animation:nkpassk 1.5s linear both}@keyframes nkpassk{from{top:-40%}to{top:125%}}
.nkmoon{background:radial-gradient(circle,#fff 1.6px,transparent 2px) 0 0/80px 64px,linear-gradient(#070321,#2a1670)}.nkmoon .nkskyb{display:none}.nkground{position:absolute;left:-12%;right:-12%;bottom:-34%;height:66%;border-radius:50%;background:radial-gradient(circle at 24% 26%,#cfc9b4 0 4%,transparent 4.4%),radial-gradient(circle at 62% 18%,#cfc9b4 0 3%,transparent 3.4%),radial-gradient(circle at 78% 34%,#cfc9b4 0 5%,transparent 5.4%),linear-gradient(#fff9e0,#d8cfae);box-shadow:0 0 40px rgba(255,245,190,.7);z-index:2}
.nkship.land{animation:nklandk 2s ease-out both;height:58cqh;width:33cqh}@keyframes nklandk{from{top:-40%}to{top:50%}}.nkship.land .nkflame{animation:nkland2 2.2s both}@keyframes nkland2{0%,85%{transform:scale(1)}100%{transform:scale(0)}}
.nkearth{position:absolute;right:6%;top:6%;font-size:24cqh;line-height:1}.nkalien{position:absolute!important;bottom:15cqh;margin-left:-.5em;font-size:min(19cqh,14cqw);line-height:1;z-index:4;animation:pzhop .5s ease-in-out infinite}.nkflag{position:absolute;left:76%;bottom:24cqh;font-size:20cqh;line-height:1;margin-left:-.5em;z-index:3}
.nkhat2{position:absolute!important;left:50%;bottom:4%;margin-left:-.5em;font-size:clamp(120px,32cqw,220px);line-height:1;z-index:4}.nkhat2:active{transform:scale(.93)}.nkhat2.shk,.nkbask.shk{animation:nkshk .1s linear infinite}.nkbask.shk{animation-iteration-count:6}@keyframes nkshk{25%{transform:rotate(-9deg)}75%{transform:rotate(9deg)}}.nkhat2.blast{animation:nkblast 1.6s cubic-bezier(.3,0,.6,1)}@keyframes nkblast{40%{transform:translateY(-75cqh) rotate(400deg)}100%{transform:rotate(720deg)}}
.nkout,.nkrabbit{position:absolute;left:50%;bottom:22%;font-size:clamp(44px,12cqw,84px);line-height:1;z-index:3;margin-left:-.5em;animation:nkoutk 1.1s cubic-bezier(.2,1.4,.5,1) both}@keyframes nkoutk{from{transform:scale(0)}to{transform:translate(var(--x),var(--h))}}
.nkout.fl{animation:nkfl 3s ease-in forwards}@keyframes nkfl{40%{transform:translate(calc(var(--x)*.7),-35cqh)}100%{transform:translate(calc(var(--x)*1.6),-110cqh)}}
.nkrabbit{bottom:2%;z-index:5;animation:nkoutk .9s cubic-bezier(.2,1.4,.5,1) both,nkrab .6s ease-in-out infinite alternate}.nkrabbit{--h:0cqh!important}@keyframes nkrab{from{transform:translate(var(--x),0) scale(1.1,.9)}to{transform:translate(var(--x),-32cqh) rotate(10deg)}}
.nkdoor2{position:absolute!important;left:50%;top:50%;transform:translate(-50%,-50%);font-size:clamp(150px,44cqw,290px);line-height:1;animation:pzdoorp 1s ease-in-out infinite alternate}@keyframes pzdoorp{to{transform:translate(-50%,-50%) scale(1.06)}}
.nkcat{position:absolute!important;transform:translate(-50%,-50%);font-size:clamp(84px,22cqw,150px);line-height:1;transition:left .4s cubic-bezier(.4,1.4,.6,1),top .4s;z-index:5}.nkcat span{display:block;animation:pzwob .5s ease-in-out infinite}.nkcat i{position:absolute;right:-12%;bottom:-6%;font-size:.5em;font-style:normal}.nkcat.caught{font-size:clamp(130px,36cqw,240px)}
.nkcop{position:absolute;left:8%;top:80%;transform:translate(-50%,-50%);font-size:clamp(60px,15cqw,110px);line-height:1;transition:left .9s ease-in-out,top .9s ease-in-out;z-index:4}.nkshow.police::before{content:'';position:absolute;inset:0;animation:nkpol .5s steps(1) 10}@keyframes nkpol{0%{background:rgba(255,0,60,.35)}50%{background:rgba(0,90,255,.35)}100%{background:none}}
.nkbask{position:absolute!important;left:50%;top:60%;margin:-.5em 0 0 -.5em;font-size:clamp(130px,38cqw,240px);line-height:1;z-index:4}.nkball{position:absolute;left:50%;top:2%;margin-left:-.5em;font-size:clamp(46px,12cqw,84px);line-height:1;z-index:2}
.nkdisco::before{content:'';position:absolute;inset:-60%;background:repeating-conic-gradient(from 0deg,#ff4fa3 0 20deg,#5b2be0 20deg 40deg,#18c5ff 40deg 60deg,#ffd740 60deg 80deg,#22d17a 80deg 100deg,#ff7043 100deg 120deg);opacity:.22}.nkdisco.on::before{opacity:.75;animation:spin2 7s linear infinite}
.nkocto{position:absolute;left:50%;top:56%;width:0;height:0;z-index:4}.nkob{position:absolute!important;font-size:clamp(120px,34cqw,220px);line-height:1;left:0;top:0;margin:-.5em 0 0 -.5em;animation:pzgrow .9s both,nkdance .5s ease-in-out .9s infinite alternate}@keyframes nkdance{from{transform:rotate(-12deg) scale(1,.94)}to{transform:rotate(12deg) translateY(-6cqh)}}
.nkring{position:absolute;animation:spin2 5s linear infinite}.nkring span{position:absolute;left:0;top:0}.nkring i{display:block;font-style:normal;font-size:clamp(36px,10cqw,70px);line-height:1;margin:-.5em 0 0 -.5em;animation:pzwob .5s ease-in-out infinite}
.nkshow.stagey{background:linear-gradient(90deg,#8b0f2b 0 9%,#b3163a 9% 14%,transparent 14% 86%,#b3163a 86% 91%,#8b0f2b 91%),linear-gradient(#1b1030 0 78%,#7a4a21 78%)}.nkspot{position:absolute;left:50%;top:0;width:70cqw;height:96%;margin-left:-35cqw;background:linear-gradient(rgba(255,246,190,.75),rgba(255,246,190,.12));clip-path:polygon(42% 0,58% 0,100% 100%,0 100%)}.nkcrowd{position:absolute;bottom:2px;left:0;right:0;text-align:center;font-size:clamp(28px,7.5cqw,54px);line-height:1;animation:pzhop .5s ease-in-out infinite;z-index:3;white-space:nowrap}
.nksing{position:absolute;inset:0 0 18%;display:flex;align-items:center;justify-content:center;z-index:4}.nksing .nkword{font-size:clamp(110px,34cqw,210px);background:#fff;border-radius:34px;padding:0 .25em;line-height:1.35;animation:pzgrow .4s both,nkdance .4s ease-in-out .4s infinite alternate}
.nkwow{animation:pzgrow .7s both}
.nkend{display:flex;flex-direction:column;align-items:center;gap:10px;padding:6px 0}
.nkhat{font-size:clamp(110px,24vw,190px);line-height:1;animation:pzwob .7s ease-in-out infinite}
.nkpop{font-size:clamp(90px,19vw,150px);line-height:1}
.nksplash{animation:pzgrow .8s both}
@media(max-width:560px){.nkbigl{top:17%}.nkread{padding:0 14px}.nksea{height:46vh}.nkopt{padding:6px 12px}}
@media(prefers-reduced-motion:reduce){.nkfish{animation:none}}`;
{const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s)}

/* a rocket pointing up, the middle is 0,0 */
const rocket=(cls)=>`<g class="${cls||''}"><g class="nkflame"><path d="M-17 50Q-26 84 0 118Q26 84 17 50Z" fill="#ff7a1a"/><path d="M-9 50Q-13 74 0 94Q13 74 9 50Z" fill="#ffe14a"/></g><path d="M-24 14L-50 54L-22 48ZM24 14L50 54L22 48Z" fill="#e03131" stroke="#a51111" stroke-width="2.5" stroke-linejoin="round"/><path d="M0-82C34-50 34 4 22 50H-22C-34 4-34-50 0-82Z" fill="#fff" stroke="#9fb0c4" stroke-width="3"/><path d="M0-82C16-67 25-48 28-30H-28C-25-48-16-67 0-82Z" fill="#e03131"/><path d="M11-20C15 4 13 30 9 48H19C27 22 29 0 27-20Z" fill="#dbe4ee"/><circle cy="-4" r="18" fill="#1c7ed6" stroke="#ffc933" stroke-width="5"/><text y="4" font-size="25" text-anchor="middle">😃</text><rect x="-22" y="34" width="44" height="9" rx="4" fill="#ffc933"/><path d="M-13 50H13L16 60H-16Z" fill="#5c6b7d"/></g>`;
const RAMP='M745 322C500 322 268 285 196 66';
/* one of the two dots of the צירה: a small round creature with a face, hands and running legs */
const dot=c=>`<svg viewBox="0 0 100 120" aria-hidden="true"><ellipse cx="50" cy="114" rx="28" ry="5" fill="#000" opacity=".25"/><g stroke="#2b2350" stroke-width="7" stroke-linecap="round" fill="none"><path class="nklg" d="M38 84L32 108H24"/><path class="nklg b" d="M62 84L68 108H60"/><path d="M14 56Q0 48 6 34M86 56Q100 48 94 34"/></g><defs><radialGradient id="nkd${c}" cx=".35" cy=".28" r=".85"><stop offset="0" stop-color="${c?'#ffd3ef':'#c9f1ff'}"/><stop offset=".45" stop-color="${c?'#ff6fc0':'#3db7ff'}"/><stop offset="1" stop-color="${c?'#b41f83':'#0b62b8'}"/></radialGradient></defs><circle cx="50" cy="52" r="38" fill="url(#nkd${c})"/><ellipse cx="36" cy="29" rx="11" ry="6" fill="#fff" opacity=".7" transform="rotate(-30 36 29)"/><circle cx="37" cy="49" r="10" fill="#fff"/><circle cx="63" cy="49" r="10" fill="#fff"/><circle cx="39" cy="50" r="5" fill="#1d1740"/><circle cx="65" cy="50" r="5" fill="#1d1740"/><path d="M36 66Q50 82 64 66Z" fill="#5b1137"/><path d="M42 72Q50 78 58 72" fill="#ff8fa3"/></svg>`;
const face=(x,y,k)=>`<g transform="translate(${x},${y}) scale(${k})"><circle cx="-8" cy="-3" r="6.5" fill="#fff"/><circle cx="8" cy="-3" r="6.5" fill="#fff"/><circle cx="-7" cy="-2" r="3.2" fill="#14102e"/><circle cx="9" cy="-2" r="3.2" fill="#14102e"/><path d="M-9 7Q0 18 9 7Z" fill="#5b1137"/></g>`;
const legs=(x,y)=>`<g class="nklgs" stroke="#2b2350" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"><path class="nklg" d="M${x-9} ${y}L${x-12} ${y+17}H${x-18}"/><path class="nklg b" d="M${x+9} ${y}L${x+12} ${y+17}H${x+6}"/></g>`;
const ball=(x,y)=>`<circle cx="${x}" cy="${y}" r="24" fill="currentColor" stroke="#fff" stroke-width="3"/><ellipse cx="${x-9}" cy="${y-14}" rx="7" ry="4" fill="#fff" opacity=".6" transform="rotate(-28 ${x-9} ${y-14})"/>${face(x,y,1)}`;
const body=m=>m==='tsere'?legs(30,58)+legs(100,58)+ball(30,40)+ball(100,40):m==='segol'?legs(65,96)+ball(28,28)+ball(102,28)+ball(65,78)
 :(m==='kamatz'?legs(65,94):legs(35,52)+legs(95,52))+`<path d="${m==='kamatz'?'M22 34H108M65 34V84':'M22 40H108'}" stroke="#fff" stroke-width="36" stroke-linecap="round"/><path d="${m==='kamatz'?'M22 34H108M65 34V84':'M22 40H108'}" stroke="currentColor" stroke-width="30" stroke-linecap="round"/><path d="M24 ${m==='kamatz'?25:31}H70" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/>${face(65,m==='kamatz'?37:41,.95)}`;
const being=m=>`<svg viewBox="0 0 130 118" aria-hidden="true">${body(m)}</svg>`;
const mush=(x,y,s,c)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M-12 0Q-9-22-10-34H10Q9-22 12 0Z" fill="#fff1dc"/><path d="M-40-30Q-34-74 0-74T40-30Q0-20-40-30Z" fill="${c}"/><circle cx="-16" cy="-46" r="6" fill="#fff"/><circle cx="8" cy="-58" r="7" fill="#fff"/><circle cx="23" cy="-40" r="5" fill="#fff"/></g>`;
const tree=(x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M-12 0Q-6-40-9-80H9Q6-40 12 0Z" fill="#4a2f57"/><circle cy="-120" r="54" fill="#2f7d6d"/><circle cx="-36" cy="-90" r="36" fill="#286c60"/><circle cx="38" cy="-92" r="38" fill="#37907b"/><circle cx="-14" cy="-138" r="18" fill="#4fb094" opacity=".6"/></g>`;
const GARDEN=`<svg class="nkgsvg" viewBox="0 0 900 460" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="nkgs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#21145c"/><stop offset=".55" stop-color="#6b3fb5"/><stop offset="1" stop-color="#ff9ec4"/></linearGradient><radialGradient id="nkgm"><stop offset="0" stop-color="#fffbe0"/><stop offset="1" stop-color="#ffe28a"/></radialGradient></defs><rect width="900" height="460" fill="url(#nkgs)"/><circle cx="745" cy="86" r="74" fill="#fff6c0" opacity=".18"/><circle cx="745" cy="86" r="46" fill="url(#nkgm)"/><circle cx="730" cy="76" r="8" fill="#f2cf6a" opacity=".6"/><circle cx="758" cy="102" r="6" fill="#f2cf6a" opacity=".6"/>${[[60,50],[150,110],[240,40],[330,90],[430,34],[540,80],[630,40],[840,150],[90,170],[620,150],[860,40]].map((s,i)=>`<path class="nktw" style="animation-delay:${i*.23}s" transform="translate(${s[0]},${s[1]})" d="M0-9L2-2L9 0L2 2L0 9L-2 2L-9 0L-2-2Z" fill="#fff"/>`).join('')}<path d="M0 330Q160 230 330 310T660 290T900 320V460H0Z" fill="#4b3a92"/><path d="M0 370Q200 300 430 350T900 340V460H0Z" fill="#2c7a69"/>${tree(80,372,1.05)}${tree(835,368,1.15)}${tree(205,350,.6)}${tree(700,346,.55)}<path d="M0 402Q250 360 480 394T900 384V460H0Z" fill="#3fa07a"/><path d="M380 460Q430 415 420 386H500Q500 420 560 460Z" fill="#ffe3b0" opacity=".85"/>${mush(150,420,.9,'#ff5a7a')}${mush(215,436,.55,'#ffa53d')}${mush(760,424,.95,'#b45cff')}${mush(690,440,.5,'#ff5a7a')}${[60,290,330,610,650,850].map((x,i)=>`<g transform="translate(${x},${430+i%3*8})"><path d="M0 0V18" stroke="#1f6b4c" stroke-width="3"/>${[0,72,144,216,288].map(a=>`<circle cx="0" cy="-7" r="5" fill="${['#ffd43b','#ff8fc7','#fff'][i%3]}" transform="rotate(${a})"/>`).join('')}<circle r="4" fill="#ff922b"/></g>`).join('')}</svg>${Array.from({length:9},(x,i)=>`<i class="nkfly2" style="left:${8+i*10.5}%;top:${28+i*37%48}%;animation-delay:-${i*.7}s"></i>`).join('')}`;

const GAMES=[['mon','👾','המפלצות הרעבות','קוראים עוגייה ומאכילים'],['fish','🎣','דיג אותיות','שומעים ותופסים את הדג'],['coast','🎢','רכבת ההרים','קוראים אות ועולים'],
 ['rock','🚀','הטיל לחלל','קוראים אות – והטיל עולה'],['magic','🪄','הניקוד ברח!','שומעים וגוררים את הניקוד'],['spy','🕵️','הבלש','מוצאים את כל ה־A או ה־E'],['sock','🧦','גרביים תואמים','מוצאים שתיים שנשמעות אותו דבר']];
const PROG={mon:'🍪',fish:'🐟',coast:'🚩',rock:'⭐',magic:'✨',spy:'👣',sock:'🧺'};

/* balanced list: half A, half E, never more than two of a kind in a row */
function mix(n){let r,t=0;do{r=shuffle(Array.from({length:n},(x,i)=>i%2?'a':'e'))}while(++t<60&&r.some((v,i)=>i>1&&v===r[i-1]&&v===r[i-2]));return r}
const ts=l=>syl(l,'e','tsere');
function start(d,m){const T=d.nmode!=='c',L0=shuffle(LET);d.nput=false;d.nvo=[];d.nsing=false;d.nm=m;d.nk=0;d.nbusy=false;d.nopen=0;d.nparty=false;d.nplayed=null;S.gkey='mine|'+S.mg;
  if(T){if(m==='mon'||m==='coast'||m==='rock')d.nq=L0.slice(0,10).map(ts);
    if(m==='fish')d.nq=L0.slice(0,8).map((l,i)=>{const a=ts(l);return {a,o:shuffle([a,...[1,2,3].map(k=>ts(L0[(i+k*3)%L0.length]))]),c:shuffle(FC)}});
    if(m==='magic')d.nq=L0.slice(0,8).map(l=>({s:ts(l),o:['tsere']}));
    if(m==='sock')d.nq=[0,1,2].map(r=>({hit:[],sel:null,cells:shuffle([0,1,2].flatMap(k=>[ts(L0[r*3+k]),ts(L0[r*3+k])])),c:Array.from({length:6},()=>rnd(FC))}));
    return}
  if(m==='mon'){const L=shuffle(LET);d.nq=mix(10).map((v,i)=>syl(L[i%L.length],v))}
  if(m==='fish'){const L=shuffle(LET);d.nq=mix(8).map((v,i)=>{const l=L[i],l2=L[(i+4)%L.length],a=syl(l,v);return {a,o:shuffle([a,syl(l,other(v)),syl(l2,v),syl(l2,other(v))]),c:shuffle(FC)}})}
  if(m==='coast'){const L=shuffle(LET);d.nq=mix(10).map((v,i)=>syl(L[i%L.length],v))}
  if(m==='magic'){const L=shuffle(LET);d.nq=mix(8).map((v,i)=>{const s=syl(L[i],v),w=rnd(v==='a'?EV:AV);return {s,o:shuffle([s.m,w])}})}
  if(m==='spy'){d.nq=shuffle(['a','e',rnd(['a','e'])]).map(v=>{const L=shuffle(LET);return {v,hit:[],cells:shuffle([0,1,2,3,4,5].map(i=>syl(L[i],i<3?v:other(v))))}})}
  if(m==='sock'){const L=shuffle(LET);d.nq=[0,1,2].map(r=>{const a=L[r*2],b=L[r*2+1],v=rnd(['a','e']);
    return {hit:[],sel:null,cells:shuffle([[a,'a'],[a,'e'],[b,v]].flatMap(([l,x])=>(x==='a'?AV:EV).map(k=>syl(l,x,k)))),c:Array.from({length:6},()=>rnd(FC))}})}}


window.nikStart=start;
window.renderNikud=function(d,shell){
  loadScriptOnce('tts-nik1.js?v=2',()=>{});
  const T=d.nmode!=='c',col=t=>d.ncol&&!T?paint(t):t;
  if(!d.nm){
    shell(`<div class="card stage"><h2>${esc(d.game.name)}</h2>
      <div class="nksw"><button class="btn ${T?'sun':''}" data-mode="t" type="button" aria-pressed="${T}">אֵ רק צירה</button><button class="btn ${T?'':'sun'}" data-mode="c" type="button" aria-pressed="${!T}">אָ אַ מול אֵ אֶ</button></div>
      ${T?`<div class="nkleg one"><div class="nklc e"><span class="nkbig nke">אֵ</span>צֵירֶה: שתי נקודות מתחת לאות</div></div>`
       :`<div class="nkleg"><div class="nklc a"><span class="nkbig nka">אָ · אַ</span>קָמָץ ופַתָּח<br><b>A</b></div><div class="nklc e"><span class="nkbig nke">אֵ · אֶ</span>צֵירֶה וסֶגּוֹל<br><b>E</b></div></div>
      <div class="nksw"><button class="btn ${d.ncol?'sun':''}" id="nkcol" type="button" aria-pressed="${!!d.ncol}">🎨 עזרה בצבעים: ${d.ncol?'דולקת':'כבויה'}</button></div>`}
      <div class="grid nkgrid">${GAMES.filter(g=>!T||g[0]!=='spy').map(g=>tile(T&&g[0]==='magic'?['magic','🪄','הצירה ברח!','גוררים אותו חזרה וקוראים']:T&&g[0]==='sock'?['sock','🧦','גרביים תואמים','מוצאים שתי אותיות זהות']:g)).join('')}</div></div>`);
    app.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{d.nmode=b.dataset.mode;render()});
    const cb=document.getElementById('nkcol');if(cb)cb.onclick=()=>{d.ncol=!d.ncol;render()};    app.querySelectorAll('[data-nm]').forEach(b=>b.onclick=()=>{start(d,b.dataset.nm);render()});return}
  const G=GAMES.find(g=>g[0]===d.nm),N=d.nq.length,fin=d.nk>=N,q=d.nq[d.nk],m=d.nm;
  const $=id=>document.getElementById(id),all=s=>[...app.querySelectorAll(s)];
  const ok=()=>S.data===d&&d.nm===m;
  const later=(f,ms)=>TIMERS.push(setTimeout(()=>{if(ok())f()},ms));
  const frame=(help,html)=>{shell(`<div class="card stage pzcard"><div class="pztop"><button class="ghost" id="nkback" type="button">→ לכל המשחקים</button><h2 class="pzt">${G[1]} ${T&&m==='magic'?'הצירה ברח!':G[2]}</h2><span class="pzprog">${fin?N:d.nk+1} / ${N}</span></div><p class="muted pzhelp">${help}</p>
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

  /* the child records every letter (like in the other personal games); the recordings are kept only in this page, for the show at the end */
  const rec=(x,cb)=>{d.nbusy=true;const ov=document.createElement('div');ov.className='overlay';
    ov.innerHTML=`<div class="card stage pop-in pzsay"><div class="nkread"><div class="nkword">${col(x.t)}</div></div><div class="row"><button class="btn" id="nksample" type="button">🔊 דוגמה</button></div><p class="muted">קוראים בקול 🗣️</p><div id="nkrec"></div></div>`;
    document.body.appendChild(ov);S.overlay=true;
    const done=()=>{ov.remove();S.overlay=false;if(!ok())return;addStar();cb()},host=ov.querySelector('#nkrec');
    ov.querySelector('#nksample').onclick=()=>saySeq([x.say]);
    if(REC.state==='no'){host.innerHTML='<button class="btn leaf" type="button">⭐ אמרתי!</button>';host.firstChild.onclick=done}
    else recStep(host,done,{onBlob:b=>{if(b&&b.size)d.nvo.push({t:x.t,b})}})};

  /* ---- grand finales: the child sets them off, and at the end there is a show with the child's own recordings ---- */
  const finale=()=>{
    const show=(help,cls,html)=>{frame(help,`<div class="nkshow ${cls}" id="nkshow">${html}</div><div class="nkend" id="nkfoot"></div>`);return $('nkshow')};
    const help=t=>{const p=app.querySelector('.pzhelp');if(p)p.textContent=t};
    let el=null;const lt=(f,ms)=>later(()=>{if(el&&el.isConnected)f()},ms);
    const bits=(x,y,list,n,far)=>{for(let i=0;i<n;i++){const s=document.createElement('span'),a=Math.random()*Math.PI*2,r=(far||190)*(.35+Math.random()*.65),e=list[i%list.length];s.className='nkbit';if(e[0]==='#'){s.classList.add('dot');s.style.background=e}else s.textContent=e;
      s.style.left=x+'%';s.style.top=y+'%';s.style.setProperty('--x',Math.cos(a)*r+'px');s.style.setProperty('--y',Math.sin(a)*r+'px');s.style.setProperty('--r',(Math.random()*720-360)+'deg');el.appendChild(s);setTimeout(()=>s.remove(),1500)}};
    const where=n=>{const a=el.getBoundingClientRect(),b=n.getBoundingClientRect();return [(b.left+b.width/2-a.left)/a.width*100,(b.top+b.height/2-a.top)/a.height*100]};
    const COL=['#ff5252','#ffd740','#69f0ae','#40c4ff','#e040fb','#ffffff'];
    const works=n=>{for(let i=0;i<n;i++)lt(()=>{bits(10+Math.random()*80,10+Math.random()*45,COL,26,170);if(i%2===0)SFX.pop()},i*420)};
    const flash=()=>{el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')};
    const end=(msg,list)=>{works(12);d.nparty=false;party(list);pzCheer();lt(pzTune,2000);help('איזה סיום! 🎆');
      $('nkfoot').innerHTML=`<div class="pzfmsg nkwow">${msg}</div>${d.nvo.length?'<div class="row"><button class="btn coral" id="nkvo" type="button">🎤 ההופעה שלי!</button></div>':''}${again}`;bindAgain();const b=$('nkvo');if(b)b.onclick=()=>concert(b)};
    /* the show: a spotlight, the letters one by one, and the child's voice (the quiet parts of each recording are cut) */
    const playTrim=async b=>{const a=SFX.engine();try{const buf=await a.decodeAudioData(await b.arrayBuffer()),x=buf.getChannelData(0),sr=buf.sampleRate;let mx=0;for(let i=0;i<x.length;i+=4)mx=Math.max(mx,Math.abs(x[i]));const th=Math.max(.02,mx*.12);let i0=0,i1=x.length-1;while(i0<i1&&Math.abs(x[i0])<th)i0++;while(i1>i0&&Math.abs(x[i1])<th)i1--;
      const t0=Math.max(0,i0/sr-.12),len=Math.min(buf.duration-t0,(i1-i0)/sr+.35),s=a.createBufferSource(),g=a.createGain();s.buffer=buf;g.gain.value=1.8;s.connect(g).connect(a.destination);s.start(0,t0,len);await sleep(len*1000+150)}catch(e){await REC.play(b)}};
    const concert=async btn=>{if(d.nsing)return;d.nsing=true;btn.disabled=true;const me=el;el.className='nkshow stagey';el.innerHTML='<div class="nkspot"></div><div class="nkcrowd">👏🙌👏🙌👏🙌👏</div><div class="nksing"></div>';help('🎤 ועכשיו על הבמה – הקול שלך!');me.scrollIntoView({block:'center',behavior:'smooth'});
      for(const v of d.nvo.slice()){if(!me.isConnected||!ok())break;const p=me.querySelector('.nksing');p.innerHTML=`<span class="nkword">${paint(v.t)}</span>`;await playTrim(v.b);if(!me.isConnected)break;bits(50,45,['🎵','🎶','⭐'],8,150);await sleep(180)}
      d.nsing=false;if(!me.isConnected||!ok())return;me.querySelector('.nksing').innerHTML='<span style="font-size:clamp(90px,20vw,150px);line-height:1">🏆</span>';pzCheer();works(8);help('מחיאות כפיים! 👏👏👏');btn.disabled=false};
    let n=0,lock=false;

    if(m==='mon'){const vs=T?['e']:['a','e'];
      el=show(T?'המפלצת אכלה המון! לוחצים על הבטן שלה שוב ושוב… ונזהרים!':'המפלצות אכלו המון! לוחצים על הבטן שלהן שוב ושוב… ונזהרים!','nkroom',vs.map((v,i)=>`<button class="nkbtn nkfm" data-v="${v}" type="button" aria-label="לוחצים על הבטן" style="left:${T?50:i?27:73}%"><span class="nkin">${monster(v,1.3)}</span></button>`).join(''));
      const L=d.nq.map(x=>x.t);
      all('.nkfm').forEach(b=>b.onclick=()=>{if(lock)return;n++;SFX.slurp();const k=1+n*(T?.35:.2);all('.nkfm .nkin').forEach(e=>{e.style.transform=`scale(${k})`;e.classList.remove('jig');void e.offsetWidth;e.classList.add('jig')});
        if(n<4){help(['','עוד קצת… 🎈','היא מתנפחת! עוד! 😮','עוד פעם אחת!!! 😱'][n]);return}
        lock=true;help('אוי אוי אוי… 😱');el.classList.add('quake');lt(()=>{el.classList.remove('quake');flash();SFX.launch();help('וווווּוּוּש! היא ממריאה! 🎈✨');
          all('.nkfm').forEach((e,i)=>{e.classList.add(i?'zoom2':'zoom');for(let t=0;t<26;t++)lt(()=>{const w=where(e);bits(w[0],w[1],['⭐','✨','🌟',...COL],5,120);if(t%7===3)SFX.whoosh()},t*155)});
          lt(()=>{all('.nkfm').forEach(e=>{e.classList.remove('zoom','zoom2');e.classList.add('dizzy');e.insertAdjacentHTML('beforeend','<span class="nkdz">👑</span>');e.onclick=()=>{SFX.boing();const w=where(e);bits(w[0],w[1],['⭐','🍪','🎉'],16,240)}});SFX.fanfare();end(T?'איזו טיסה! המפלצת נחתה, קיבלה כתר – ורוקדת מרוב שמחה! 👑💃':'איזו טיסה! המפלצות נחתו, קיבלו כתרים – ורוקדות מרוב שמחה! 👑💃',['👑','🍪','⭐','🎉'])},4100)},1000)});return}

    if(m==='fish'){el=show('משהו ע־נ־ק־י תפוס בחכה! לוחצים עליה מהר ומושכים!','nkocean',`<span class="nkboat big">⛵</span><button class="nkbtn nkrod" id="nkrod" type="button" aria-label="מושכים בחכה">🎣</button><div class="nkpow"><i></i></div><div class="nkwave"></div>`);
      $('nkrod').onclick=()=>{if(lock)return;n++;SFX.boing();$('nkrod').style.transform=`translate(-50%,-50%) rotate(${n%2?-16:14}deg) scale(${1+n*.07})`;el.querySelector('.nkpow i').style.width=n*100/6+'%';bits(50,66,['💧','💦'],8,130);
        if(n<6){help(['','מושכים! 💪','עוד! הוא חזק! 💪','הסירה רועדת! 🌊','כמעט… 😮','עוד פעם אחת!!!'][n]);if(n>2){el.classList.remove('quake');void el.offsetWidth;el.classList.add('quake')}return}
        lock=true;$('nkrod').remove();el.querySelector('.nkpow').remove();help('זה… זה… לִוְיָתָן!!! 🐋');SFX.whoosh();el.insertAdjacentHTML('beforeend','<span class="nkwhale leap">🐋</span>');
        lt(()=>SFX.fanfare(),500);lt(()=>{SFX.splash();el.classList.remove('quake');void el.offsetWidth;el.classList.add('quake','soak');bits(20,75,['💦','💧'],40,320)},2100);
        lt(()=>{const w=el.querySelector('.nkwhale');w.className='nkwhale rest';for(let t=0;t<26;t++)lt(()=>{const s=document.createElement('span');s.className='nkjet';s.textContent=['💧','🐟','💦','🐠','💧','🐡'][t%6];s.style.setProperty('--x',(Math.random()*300-150)+'px');el.appendChild(s);setTimeout(()=>s.remove(),1900);if(t%7===0)SFX.splash()},t*170);end('שְׁפְּרִיץ!!! הלווייתן הרטיב את כולם – והדגים רוקדים על המזרקה! 💦🐟',['💦','🐋','🐠','💧'])},3300)};return}

    /* the roller coaster keeps its own ending (Daniela likes it): the fast ride down and the loop */
    if(m==='coast'){el=app.querySelector('.nkcoast');app.querySelector('#nkgorow').outerHTML='<div class="nkend" id="nkfoot"></div>';end('ירדנו בטיל – ואפילו עשינו לוּפּ! 🎢🤩',['🎢','🎉','🤩','⭐']);return}
    if(m==='magic'){el=show('הצירות רוצים לשחק! לוחצים על הפטרייה הענקית ומקפיצים אותם!','nkgard',`${GARDEN}<button class="nkbtn nkmush" id="nkmush" type="button" aria-label="לוחצים על הפטרייה"><svg viewBox="-50 -80 100 84">${mush(0,0,1.1,'#ff4d6d')}</svg></button><span class="nkjump" style="left:43%">${dot(0)}</span><span class="nkjump" style="left:57%">${dot(1)}</span>`);
      const hop=k=>all('.nkjump').forEach((e,i)=>{e.style.setProperty('--h',-k+'cqh');e.classList.remove('hop');void e.offsetWidth;e.classList.add('hop');e.style.animationDelay=i*.08+'s'});
      $('nkmush').onclick=()=>{const b=$('nkmush');b.classList.remove('sq');void b.offsetWidth;b.classList.add('sq');SFX.boing();if(lock)return;n++;hop(12+n*11);bits(50,60,['✨','⭐','#ff8fc7','#ffd740'],14+n*5,200);
        if(n<4){help(['','הופּ! עוד! 😄','גבוה יותר! 🤸','עוד קפיצה – עד הירח!!! 🌙'][n]);return}
        lock=true;lt(()=>{SFX.launch();flash();all('.nkjump').forEach((e,i)=>{e.classList.remove('hop');e.classList.add('moon'+i)});help('הם עפים לירח!!! 🌙')},500);
        for(let t=0;t<14;t++)lt(()=>all('.nkjump').forEach(e=>{const w=where(e);bits(w[0],w[1],['✨','⭐','#ffd740'],3,60)}),600+t*130);
        lt(()=>{flash();SFX.fanfare();for(let i=0;i<12;i++){const s=document.createElement('span');s.className='nkfall';s.style.left=5+i*8+'%';s.style.animationDelay=i%5*.35+'s';s.innerHTML=`<i>☂️</i>${dot(i%2)}`;el.appendChild(s)}end('הם קפצו עד הירח – והביאו את כל החברים למסיבה בגן! 🌙🎉',['✨','🌙','⭐','🎉'])},2900)};return}

    if(m==='rock'){const inSky=(e,x,ms,sz,k)=>lt(()=>{const s=document.createElement('span');s.className='nkpass';s.textContent=e;s.style.cssText=`left:${x}%;font-size:${sz}cqh;animation-duration:${k||1.1}s`;el.appendChild(s);setTimeout(()=>s.remove(),2600)},ms);
      el=show('עפים!!! לוחצים על הטיל – טורבו! 🔥','nkfull',`<div class="nkskyb"></div><div class="nkkm" id="nkkm">0 ק״מ</div><button class="nkbtn nkship" id="nkship" type="button" aria-label="טורבו"><svg viewBox="-62 -92 124 220">${rocket('burn')}</svg></button>`);
      SFX.launch();$('nkship').onclick=()=>{SFX.whoosh();const w=where($('nkship'));bits(w[0],w[1]+22,['🔥','#ff7a1a','#ffe14a','⭐'],18,170)};
      [['☁️',20,100,24],['☁️',74,350,30],['🕊️',30,600,12],['☁️',12,850,30],['🎈',78,1100,18],['☁️',62,1350,26],['✈️',24,1700,20],['☁️',84,2000,22],['🌈',22,2300,34],['🛰️',78,3000,18],['⭐',30,3300,10],['☄️',20,3700,20],['⭐',70,3900,12],['🪐',80,4300,30],['⭐',14,4600,12],['🌍',26,4900,34],['⭐',66,5100,14],['☄️',84,5300,20]].forEach(a=>inSky(a[0],a[1],a[2],a[3],1.5));
      const t0=performance.now(),me=el,tick=()=>{if(!me.isConnected)return;const p=Math.min(1,(performance.now()-t0)/6000),k=$('nkkm');if(k)k.textContent=Math.round(384400*p*p*p).toLocaleString('en-US')+' ק״מ';if(p<1)requestAnimationFrame(tick)};tick();
      lt(()=>SFX.whoosh(),1300);lt(()=>SFX.whoosh(),2600);lt(()=>{SFX.siren();help('יצאנו מכדור הארץ! 🌍 הנה הירח!')},3700);
      lt(()=>{flash();SFX.fanfare();el.className='nkshow nkmoon flash';$('nkkm').remove();const s=$('nkship');s.className='nkbtn nkship land';el.insertAdjacentHTML('beforeend',`<span class="nkearth">🌍</span><div class="nkground"></div>${['👽','🛸','👾','👽','🤖'].map((e,i)=>`<button class="nkbtn nkalien" type="button" style="left:${[12,24,38,66,86][i]}%;animation-delay:${i*.12}s">${e}</button>`).join('')}<span class="nkflag">🚩</span>`);
        all('.nkalien').forEach(a=>a.onclick=()=>{SFX.boing();const w=where(a);bits(w[0],w[1],['⭐','💚','✨'],14,150)});end('הגענו לירח!!! כל אות שקראת דחפה את הטיל לכאן! 🚀🌕',['🚀','⭐','👽','🌕'])},6000);return}
    if(m==='spy'){el=show('העקבות מובילים לדלת הזאת… פותחים!','nkroom','<button class="nkbtn nkdoor2" id="nkdoor" type="button" aria-label="פותחים את הדלת">🚪</button>');
      const P=[[18,30],[80,28],[24,72],[78,70],[50,24]];
      $('nkdoor').onclick=()=>{SFX.creak();$('nkdoor').remove();flash();help('זה החתול עם העוגיות! הוא בורח – תופסים אותו! 🏃');el.insertAdjacentHTML('beforeend','<span class="nkcop">🕵️</span><button class="nkbtn nkcat" id="nkcat" type="button" aria-label="תופסים את החתול" style="left:50%;top:50%"><span>🐱</span><i>🍪</i></button>');SFX.siren();
        const c=$('nkcat'),go=()=>{const p=P[(n*2+1)%5];const o=el.querySelector('.nkcop');o.style.left=c.style.left;o.style.top=c.style.top;c.style.left=p[0]+'%';c.style.top=p[1]+'%'};lt(go,350);
        c.onclick=()=>{if(lock)return;n++;const w=where(c);bits(w[0],w[1],['🍪','💨'],12,140);
          if(n<5){SFX.boing();help(['','כמעט! הוא קפץ! 😹','הוא מהיר! עוד! 🏃','נופלות לו עוגיות! 🍪','עוד פעם אחת!'][n]);go();return}
          lock=true;help('תפסנו אותו!!!');flash();SFX.fanfare();c.style.left='50%';c.style.top='46%';c.classList.add('caught');el.querySelector('.nkcop').style.cssText='left:18%;top:62%';el.classList.add('police');for(let i=0;i<8;i++)lt(()=>bits(50,30,['🍪'],16,330),i*260);
          lt(()=>end('התעלומה נפתרה! החתול מחזיר את כל העוגיות – ומחלק לכולם! 🍪😹',['🍪','😹','🥇','🐾']),1500)}};return}

    /* socks */
    el=show('משהו זז בתוך הסל… לוחצים עליו!','nkdisco',`<div class="nkball">🪩</div><button class="nkbtn nkbask" id="nkbask" type="button" aria-label="לוחצים על הסל">🧺</button>`);
    $('nkbask').onclick=()=>{if(lock)return;n++;SFX.boing();const b=$('nkbask');b.classList.remove('shk');void b.offsetWidth;b.classList.add('shk');bits(50,60,['🧦'],8+n*4,240);
      if(n<4){help(['','גרביים עפים! מי שם בפנים? 🧦','משהו גדול… עוד! 😮','הוא יוצא!!! עוד פעם!'][n]);return}
      lock=true;b.remove();flash();SFX.pop();SFX.fanfare();el.classList.add('on');help('תמנון!!! 🐙');
      el.insertAdjacentHTML('beforeend',`<div class="nkocto"><div class="nkring">${Array.from({length:8},(x,i)=>`<span style="transform:rotate(${i*45}deg) translateY(calc(-1 * min(33cqh,30cqw)))"><i>🧦</i></span>`).join('')}</div><button class="nkbtn nkob" id="nkob" type="button" aria-label="התמנון">🐙</button></div>`);
      $('nkob').onclick=()=>{SFX.boing();bits(50,50,['🧦','🎵','⭐'],20,260)};lt(()=>end('זה תמנון! הוא גרב שמונה גרביים – ופתח מסיבת דיסקו! 🐙🪩',['🧦','🐙','🎵','🪩']),900);lt(pzTune,4300)}};

  if(fin&&m!=='coast'&&m!=='rock'){finale();return}

  if(m==='mon'){
    const cnt=v=>d.nq.slice(0,d.nk).filter(x=>x.v===v).length,mon=v=>`<button class="nkbtn" data-v="${v}" type="button" aria-label="${v==='a'?'המפלצת של קמץ ופתח':'המפלצת של צירה וסגול'}">${monster(v,(1+cnt(v)*.045).toFixed(3))}<span class="nktag nk${v}">${v==='a'?'אָ אַ':T?'אֵ':'אֵ אֶ'}</span></button>`;
    frame(T?'נוגעים במפלצת, קוראים לה מה כתוב על העוגייה – והיא אוכלת':'קוראים את העוגייה – ונותנים אותה למפלצת הנכונה',`<div class="nkcookie" id="nkck"><span class="nkword">${col(q.t)}</span></div><div class="nktwo ${T?'one':''}">${T?'':mon('a')}${mon('e')}</div>`);
    all('[data-v]').forEach(b=>b.onclick=()=>{if(!free())return;const v=b.dataset.v;
      if(v!==q.v){no(b);return}
      rec(q,()=>{const c=$('nkck'),r=c.getBoundingClientRect(),t=b.getBoundingClientRect();c.style.transform=`translate(${t.left+t.width/2-r.left-r.width/2}px,${t.top+t.height*.42-r.top-r.height/2}px) scale(.25)`;c.style.opacity='.2';
      later(()=>{b.classList.add('eat');SFX.chomp();later(next,1500)},650)})});
    return}

  if(m==='fish'){
    const pos=[[26,34],[74,36],[27,75],[75,77]],play=()=>saySeq([q.a.say]);
    frame(SFX.muted?'🔇 הצלילים כבויים – לוחצים למעלה על הרמקול כדי להדליק':'מקשיבים – ותופסים את הדג שכתוב עליו מה ששמענו',`<div class="row"><button class="btn sun" id="nkhear" type="button">🔊 שומעים שוב</button></div><div class="nksea"><span class="nkboat">⛵</span>${q.o.map((o,i)=>`<button class="nkbtn nkfish" data-i="${i}" type="button" style="left:${pos[i][0]}%;top:${pos[i][1]}%;animation-delay:-${i}s">${fishSvg(q.c[i],col(o.t))}</button>`).join('')}</div>`);
    $('nkhear').onclick=play;if(d.nplayed!==q){d.nplayed=q;later(()=>{if(d.nq[d.nk]===q&&!d.nbusy)play()},600)}
    all('.nkfish').forEach(b=>b.onclick=()=>{if(!free())return;const o=q.o[+b.dataset.i];
      if(o!==q.a){no(b);d.nbusy=true;later(()=>{b.classList.remove('no');say([q.a.say],300,()=>{d.nbusy=false})},500);return}
      d.nbusy=true;SFX.good();b.classList.add('up');later(()=>rec(q.a,next),1000)});
    return}

  if(m==='coast'){
    const top=fin;
    frame(fin?(top?'הגענו לפסגה! מחזיקים חזק…':'ווווווּוּוּ!!!'):'קוראים את האות עם הניקוד, מקליטים – והרכבת עולה',
     `<div class="nkcoast"><svg viewBox="0 0 800 320" aria-hidden="true">${[[120,60],[330,36],[620,70]].map(p=>`<text x="${p[0]}" y="${p[1]}" font-size="44">☁️</text>`).join('')}<g stroke="#c9a26b" stroke-width="5">${[720,660,600,540,480,430,390].map(x=>`<path d="M${x} 312V${x>690?296:x>640?258:x>430?Math.round(62+(x-450)*.885):x>400?56:78}"/>`).join('')}</g>
      <g fill="none" stroke-linecap="round"><path d="${CLIMB}" stroke="#e8590c" stroke-width="9"/><path d="${RIDE}" stroke="#e8590c" stroke-width="9"/><path d="${CLIMB}" stroke="#fff" stroke-width="2" stroke-dasharray="3 12"/><path d="${RIDE}" stroke="#fff" stroke-width="2" stroke-dasharray="3 12"/></g><path id="nkpath" d="${CLIMB}${RIDE.replace(/^M450 62/,'')}" fill="none"/><path id="nkclimb" d="${CLIMB}" fill="none"/>
      <text x="452" y="40" font-size="34" text-anchor="middle">🚩</text>${cart('😄','#4dabf7')}${cart('🤩','#ffd43b')}${cart('😃','#ff6b6b')}</svg></div>
      ${fin?(top?`<div class="row" id="nkgorow"><button class="btn sun" id="nkgo" type="button">🎢 יורדים!</button></div>`:''):
      `<div class="nkread"><div class="nkword">${col(q.t)}</div></div><div class="row"><button class="btn sun" id="nkread" type="button">🎤 קוראים ועולים!</button></div>`}`);
    const P=$('nkpath'),C=$('nkclimb').getTotalLength(),T=P.getTotalLength(),carts=all('.nkcart'),place=L=>carts.forEach((c,i)=>{const l=Math.max(1,Math.min(T-1,L-i*46)),a=P.getPointAtLength(Math.max(0,l-1)),b=P.getPointAtLength(Math.min(T,l+1));c.setAttribute('transform',`translate(${b.x},${b.y}) rotate(${Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI-180})`)});
    const at=k=>100+(C-100)*k/N;
    const move=(from,to,ms,ease,cb)=>{const t0=performance.now();const step=()=>{if(!ok()||!P.isConnected)return;const p=Math.min(1,(performance.now()-t0)/ms);place(from+(to-from)*ease(p));if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step);later(cb,ms+80)};
    place(at(d.nk));
    if(fin){if(top)$('nkgo').onclick=()=>{if(!free())return;d.nbusy=true;d.nopen=1;$('nkgo').disabled=true;SFX.whoosh();later(()=>SFX.whoosh(),900);later(()=>SFX.whoosh(),1900);move(C,T-2,3600,p=>p*p*(1.6-.6*p),()=>{d.nbusy=false;finale()})};return}
    $('nkread').onclick=()=>{if(!free())return;rec(q,()=>{$('nkread').disabled=true;SFX.roll();move(at(d.nk),at(d.nk+1),900,p=>p*(2-p),next)})};
    return}

  if(m==='rock'){
    frame(fin?'הטיל בסוף המשגר! מוכנים? לוחצים על הכפתור!':'קוראים את האות עם הניקוד, מקליטים – והטיל עולה במשגר',
     `<div class="nkcoast nkpad"><svg viewBox="0 0 800 370" aria-hidden="true"><defs><linearGradient id="nkps" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3a9e"/><stop offset=".6" stop-color="#8f7ae6"/><stop offset="1" stop-color="#ffc59e"/></linearGradient></defs><rect x="-900" width="2600" height="370" fill="url(#nkps)"/><rect x="-900" y="322" width="2600" height="48" fill="#4c8f6b"/>${[[60,40],[330,30],[430,90],[560,40],[690,80],[620,140],[500,170]].map((s,i)=>`<path class="nktw" style="animation-delay:${i*.3}s" transform="translate(${s[0]},${s[1]})" d="M0-9L2-2L9 0L2 2L0 9L-2 2L-9 0L-2-2Z" fill="#fff"/>`).join('')}<text x="90" y="70" font-size="62" text-anchor="middle">🌕</text><path d="M0 330Q200 300 420 326T800 318V370H0Z" fill="#4c8f6b"/><rect x="-900" y="344" width="2600" height="26" fill="#5d6b7a"/>
      <g stroke="#7b8aa0" stroke-width="7" stroke-linecap="round">${[.35,.5,.63,.75,.86,.96].map(k=>`<path class="nkleg2" data-k="${k}"/>`).join('')}</g><path id="nkpath" d="${RAMP}" fill="none" stroke="#e8590c" stroke-width="15" stroke-linecap="round"/><path d="${RAMP}" fill="none" stroke="#ffd43b" stroke-width="4" stroke-dasharray="4 14"/>${Array.from({length:N},(x,i)=>`<circle class="nklamp ${i<d.nk?'on':''}" r="9"/>`).join('')}<g id="nkrk">${rocket()}</g></svg><div class="nkcount" id="nkcount"></div></div>
      ${fin?'<div class="row" id="nkgorow"><button class="btn coral nkbig" id="nkgo" type="button">🚀 משגרים!</button></div>':`<div class="nkread"><div class="nkword">${col(q.t)}</div></div><div class="row"><button class="btn sun" id="nkread" type="button">🎤 קוראים ועולים!</button></div>`}`);
    const P=$('nkpath'),LEN=P.getTotalLength(),R=$('nkrk'),at=k=>60+(LEN-60)*k/N;
    const pt=l=>{const a=P.getPointAtLength(Math.max(0,l-1)),b=P.getPointAtLength(Math.min(LEN,l+1)),h=Math.hypot(b.x-a.x,b.y-a.y)||1;return {x:b.x,y:b.y,tx:(b.x-a.x)/h,ty:(b.y-a.y)/h}};
    const place=(l,over)=>{const c=pt(l),o=over||0;R.setAttribute('transform',`translate(${c.x-c.ty*40+c.tx*o},${c.y+c.tx*40+c.ty*o}) rotate(${Math.atan2(c.ty,c.tx)*180/Math.PI+90}) scale(.82)`)};
    all('.nkleg2').forEach(e=>{const c=pt(LEN*e.dataset.k);e.setAttribute('d',`M${c.x} ${c.y}V350`)});
    all('.nklamp').forEach((e,i)=>{const c=pt(at(i+1));e.setAttribute('cx',c.x+c.ty*20);e.setAttribute('cy',c.y-c.tx*20)});
    const run=(ms,f,cb)=>{const t0=performance.now(),step=()=>{if(!ok()||!P.isConnected)return;const p=Math.min(1,(performance.now()-t0)/ms);f(p);if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step);later(()=>{if(P.isConnected)cb()},ms+80)};
    place(at(d.nk));
    if(fin){$('nkgo').onclick=()=>{if(!free()||d.nopen)return;d.nbusy=true;d.nopen=1;$('nkgorow').style.visibility='hidden';const c=$('nkcount');R.classList.add('rumble');
        ['3','2','1','🚀'].forEach((s,i)=>later(()=>{if(!P.isConnected)return;c.innerHTML=`<b>${s}</b>`;if(i<3)SFX.roll();else{SFX.launch();R.classList.remove('rumble');R.classList.add('burn')}},i*850));
        later(()=>{if(P.isConnected)run(1000,p=>place(LEN,520*p*p),()=>{d.nbusy=false;finale()})},2650)};return}
    $('nkread').onclick=()=>{if(!free())return;rec(q,()=>{$('nkread').disabled=true;SFX.whoosh();R.classList.add('burn');const a=at(d.nk),b=at(d.nk+1);run(1000,p=>place(a+(b-a)*p*(2-p)),()=>{R.classList.remove('burn');all('.nklamp')[d.nk].classList.add('on');SFX.star();later(next,350)})})};
    return}

  if(m==='magic'){
    const s=q.s,play=()=>saySeq([s.say]);
    frame(T?'הצירה ברח מהאות! תופסים אותו, גוררים – ושמים מתחת לאות':SFX.muted?'🔇 הצלילים כבויים – לוחצים למעלה על הרמקול כדי להדליק':'מקשיבים – וגוררים את הניקוד הנכון אל מתחת לאות',
     `<div class="nkgarden" id="nkgarden">${GARDEN}<div class="nkrays"></div><div class="nkbigl" id="nkbigl"><span>${s.l}</span></div><div class="nkslot" id="nkslot"></div>
      ${T?`<div class="nkbtn nkdrag run r${d.nk%4} nke" data-m="tsere" role="button" tabindex="0" aria-label="צירה">${being('tsere')}</div>`:q.o.map((o,i)=>`<div class="nkbtn nkdrag stand nk${EV.includes(o)?'e':'a'}" style="left:${i?84:16}%;top:66%" data-m="${o}" role="button" tabindex="0" aria-label="${o}">${being(o)}<b>${NAME[o]}</b></div>`).join('')}
      ${T?'':'<button class="btn sun nkear" id="nkhear" type="button">🔊 שומעים שוב</button>'}</div><div class="row nkunder" id="nkunder"></div>`);
    const g=$('nkgarden'),slot=$('nkslot'),big=$('nkbigl');
    if(!T){$('nkhear').onclick=()=>{if(free())play()};if(d.nplayed!==q){d.nplayed=q;later(()=>{if(d.nq[d.nk]===q&&!d.nbusy)play()},600)}}
    const pos=(e,x,y)=>{const r=g.getBoundingClientRect();e.style.left=Math.max(4,Math.min(96,(x-r.left)/r.width*100))+'%';e.style.top=Math.max(6,Math.min(94,(y-r.top)/r.height*100))+'%'},mid=e=>{const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]};
    const near=(x,y)=>{const a=slot.getBoundingClientRect(),b=big.getBoundingClientRect(),pad=26;return x>Math.min(a.left,b.left)-pad&&x<Math.max(a.right,b.right)+pad&&y>b.top+b.height*.45&&y<a.bottom+pad*1.6};
    const spark=()=>{const a=mid(slot),r=g.getBoundingClientRect();for(let i=0;i<34;i++){const e=document.createElement('span'),an=Math.random()*6.283,ra=80+Math.random()*190;e.className='nkbit';e.textContent=['✨','⭐','🌟','💛'][i%4];e.style.left=(a[0]-r.left)/r.width*100+'%';e.style.top=(a[1]-r.top)/r.height*100-12+'%';e.style.setProperty('--x',Math.cos(an)*ra+'px');e.style.setProperty('--y',Math.sin(an)*ra+'px');e.style.setProperty('--r','180deg');g.appendChild(e);setTimeout(()=>e.remove(),1500)}};
    all('.nkdrag').forEach(b=>{let on=false,dx=0,dy=0;const home=[b.style.left,b.style.top];
      const dock=()=>{if(b.dataset.m!==s.m){SFX.boing();big.classList.remove('nope');void big.offsetWidth;big.classList.add('nope');b.classList.add('back');b.style.left=home[0];b.style.top=home[1];later(()=>{b.classList.remove('back');if(free()&&d.nq[d.nk]===q)play()},700);return}
        d.nbusy=true;slot.classList.remove('hot');b.classList.remove('run','stand','held');b.classList.add('docked');const c=mid(slot);pos(b,c[0],c[1]);SFX.zip();
        later(()=>{if(!b.isConnected)return;g.classList.add('lit');SFX.star();SFX.good();spark();all('.nkdrag').forEach(e=>{if(e!==b)e.classList.add('off')});
          app.querySelector('.pzhelp').textContent='האות נדלקה! עכשיו קוראים אותה בקול';$('nkunder').innerHTML='<button class="btn sun a-grow" id="nkread" type="button">🎤 קוראים ומקליטים</button>';d.nbusy=false;$('nkread').onclick=()=>{if(free())rec(s,next)}},420)};
      const can=()=>free()&&!g.classList.contains('lit')&&!b.classList.contains('docked')&&!b.classList.contains('back');
      b.onpointerdown=e=>{if(!can())return;e.preventDefault();const c=mid(b);on=true;dx=c[0]-e.clientX;dy=c[1]-e.clientY;b.classList.remove('run');b.classList.add('held');pos(b,c[0],c[1]);slot.classList.add('hot');SFX.pop();try{b.setPointerCapture(e.pointerId)}catch(x){}};
      b.onpointermove=e=>{if(!on)return;const x=e.clientX+dx,y=e.clientY+dy;pos(b,x,y);slot.classList.toggle('over',near(x,y))};
      b.onpointerup=b.onpointercancel=e=>{if(!on)return;on=false;b.classList.remove('held');slot.classList.remove('hot','over');const c=mid(b);if(near(c[0],c[1]))dock();else if(!T){b.classList.add('back');b.style.left=home[0];b.style.top=home[1];later(()=>b.classList.remove('back'),500)}else b.classList.add('stand')};
      b.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&can()){e.preventDefault();dock()}}});
    return}

  if(m==='spy'){
    frame('קוראים כל אות בקול – ונוגעים רק באותיות שנשמעות כמו הסימן שהבלש מחפש',`<div class="nkwant ${q.v}">🕵️ מחפשים 3 אותיות עם <b class="nk${q.v}">${q.v==='a'?'אָ או אַ':'אֵ או אֶ'}</b></div><div class="nkcells p">${q.cells.map((x,i)=>`<button class="nkpic ${q.hit.includes(i)?'ok':''}" data-i="${i}" type="button"><span class="nkword">${q.hit.includes(i)?paint(x.t):col(x.t)}</span></button>`).join('')}</div>`);
    all('.nkpic').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,x=q.cells[i];if(!free()||q.hit.includes(i))return;
      if(x.v!==q.v){no(b);d.nbusy=true;later(()=>say([x.say],300,()=>{d.nbusy=false}),400);return}
      d.nbusy=true;q.hit.push(i);SFX.good();b.classList.add('ok');b.querySelector('.nkword').innerHTML=paint(x.t);later(()=>rec(x,()=>{if(q.hit.length>=3)next();else d.nbusy=false}),600)});
    return}

  /* socks: קמץ sounds like פתח and צירה sounds like סגול, so the two socks with the same letter and sound are a pair */
  frame('קוראים את האותיות שעל הגרביים – ונוגעים בשני גרביים '+(T?'עם אותה אות':'שנשמעים אותו דבר'),`<div class="nkline"><div class="nkcells s">${q.cells.map((x,i)=>`<button class="nkbtn nksk ${q.hit.includes(i)?'gone':''} ${q.sel===i?'sel':''}" data-i="${i}" type="button" ${q.hit.includes(i)?'disabled':''}>${sockSvg(q.c[i],q.hit.includes(i)?paint(x.t):col(x.t))}</button>`).join('')}</div></div>`);
  all('.nksk').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,x=q.cells[i];if(!free()||q.hit.includes(i)||q.sel===i)return;
    if(q.sel===null){q.sel=i;SFX.blip();b.classList.add('sel');return}
    const j=q.sel,y=q.cells[j],o=all('.nksk')[j];d.nbusy=true;q.sel=null;
    if(x.l!==y.l||x.v!==y.v){no(b);no(o);later(()=>say([y.say,x.say],500,()=>{d.nbusy=false;o.classList.remove('sel','no');b.classList.remove('no')}),450);return}
    q.hit.push(i,j);SFX.good();b.classList.add('sel');later(()=>rec(y,()=>{if(q.hit.length>=6)next();else{d.nbusy=false;render()}}),700)});
};
function tile(g){return `<button class="tile" data-nm="${g[0]}" type="button"><span class="big">${g[1]}</span>${g[2]}<span class="sub">${g[3]}</span></button>`}
})();
