/* "ט-כ ו־ד-ג במילה אחת" (personal game kind 'tk'): the front sound and the back sound in the same word, single words only.
   Daniela's rules: NO written words in the games, only a picture and two letters in the order the sounds are said (the first one on the right);
   the child knows only ט and כ, so ת is shown as ט and ק as כ; the voiced words use ד and ג.
   Three games with the same seven words, each one is "effort, effort - and then the prize":
     train  = every word loads a wagon and pushes the train up the mountain; at the top it flies down
     crown  = every word lifts the parrot one branch higher, up to the crown
     fish   = every word feeds the small fish and it grows into a huge one
   State lives in d.tk. Pictures: scn/tk-fish, tk-bear, tk-train (from the site's own pictures); the parrot and the crown are drawn here. */
(function(){
/* the pictures come from tk-pics.js (inside a script), so that an internet filter cannot turn them into white squares */
const TKS={};{const toUrl=(s=>{try{const b=atob(s.split(',')[1]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return URL.createObjectURL(new Blob([a],{type:s.slice(5,s.indexOf(';'))}))}catch(e){return s}});for(const n in window.TK_PICS||{})TKS[n]=toUrl(TK_PICS[n])}
const TP=n=>TKS[n]||'scn/tk-'+n+'.png';
const PARROT=`<svg class="tkpar" viewBox="0 0 200 220" aria-hidden="true"><defs>
<linearGradient id="tkpb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff7a59"/><stop offset=".55" stop-color="#e8303a"/><stop offset="1" stop-color="#b3132e"/></linearGradient>
<linearGradient id="tkpw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd84a"/><stop offset=".38" stop-color="#ffb52e"/><stop offset=".42" stop-color="#35c26b"/><stop offset=".64" stop-color="#1f9d62"/><stop offset=".68" stop-color="#2f8cf0"/><stop offset="1" stop-color="#1b4fb8"/></linearGradient>
<linearGradient id="tkpt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8303a"/><stop offset=".6" stop-color="#2f8cf0"/><stop offset="1" stop-color="#1b4fb8"/></linearGradient>
<radialGradient id="tkpk" cx=".35" cy=".25" r=".9"><stop offset="0" stop-color="#6b6f80"/><stop offset="1" stop-color="#20222e"/></radialGradient></defs>
<g class="tkfar"><path d="M112 96C146 66 176 62 194 74C190 112 164 146 122 150Z" fill="#1b4fb8"/><path d="M112 98C140 78 164 74 180 82C172 110 150 130 120 136Z" fill="#1f9d62"/></g>
<path d="M118 150C140 168 158 190 164 216C146 212 132 202 124 192C126 202 124 212 118 218C104 204 94 180 94 158Z" fill="url(#tkpt)"/>
<path d="M74 34C112 14 146 44 146 98C146 146 128 176 104 178C74 180 56 150 56 112C56 82 52 48 74 34Z" fill="url(#tkpb)"/>
<path d="M66 108C64 140 78 168 100 172C90 150 84 128 84 104Z" fill="#ff9d7a" opacity=".55"/>
<circle cx="80" cy="62" r="28" fill="#fff"/><path d="M62 74q14 8 30 4M60 66q16 8 34 4" stroke="#f0a6a6" stroke-width="2" fill="none"/>
<circle cx="80" cy="56" r="11" fill="#1c1d28"/><circle cx="76" cy="52" r="4" fill="#fff"/><circle class="tklid" cx="80" cy="56" r="12.5" fill="#fff"/>
<g class="tkjaw"><path d="M48 86C46 96 54 104 64 102C68 96 66 88 62 84Z" fill="#2a2c3a"/></g><path d="M64 46C36 40 22 60 28 92C40 90 60 90 66 82C72 72 72 54 64 46Z" fill="url(#tkpk)"/><path d="M40 56C34 62 32 70 32 78" stroke="#9aa0b5" stroke-width="4" stroke-linecap="round" fill="none"/>
<g class="tkwing"><path d="M98 84C132 74 156 100 158 138C158 160 150 178 140 190C134 184 132 178 131 172C126 178 120 180 115 180C114 174 114 170 114 166C106 168 100 166 97 162C84 136 80 98 98 84Z" fill="url(#tkpw)"/><path d="M104 112q20 10 48 6M102 134q22 12 54 6M114 166q4 -14 6 -26M131 172q6 -14 6 -28" stroke="#fff" stroke-opacity=".45" stroke-width="3" fill="none" stroke-linecap="round"/></g>
<path d="M84 176v12M78 190q6 -6 12 0M108 178v10M102 190q6 -6 12 0" stroke="#5b5f70" stroke-width="5" stroke-linecap="round" fill="none"/></svg>`;
const CROWN=`<svg class="tkcrw" viewBox="0 0 200 160" aria-hidden="true"><defs><linearGradient id="tkcg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3a8"/><stop offset=".35" stop-color="#ffd23c"/><stop offset=".7" stop-color="#f0a41c"/><stop offset="1" stop-color="#c97a0c"/></linearGradient><radialGradient id="tkcr" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffb3c4"/><stop offset=".4" stop-color="#ef2f5a"/><stop offset="1" stop-color="#8f0f30"/></radialGradient><radialGradient id="tkcb" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#c6ecff"/><stop offset=".4" stop-color="#2b9df4"/><stop offset="1" stop-color="#0c3f92"/></radialGradient></defs>
<path d="M36 118C40 70 60 60 100 58C140 60 160 70 164 118Z" fill="#b3123c"/><path d="M22 124L10 44L56 84L100 18L144 84L190 44L178 124Q100 142 22 124Z" fill="url(#tkcg)" stroke="#b8720a" stroke-width="3" stroke-linejoin="round"/>
<path d="M22 120Q100 140 178 120L176 146Q100 166 24 146Z" fill="url(#tkcg)" stroke="#b8720a" stroke-width="3"/><path d="M34 126Q100 142 166 126" stroke="#fff6c4" stroke-width="4" fill="none" opacity=".8"/>
<circle cx="10" cy="40" r="9" fill="url(#tkcb)"/><circle cx="100" cy="14" r="11" fill="url(#tkcr)"/><circle cx="190" cy="40" r="9" fill="url(#tkcb)"/><ellipse cx="100" cy="96" rx="13" ry="17" fill="url(#tkcr)"/><circle cx="58" cy="104" r="9" fill="url(#tkcb)"/><circle cx="142" cy="104" r="9" fill="url(#tkcb)"/><circle cx="60" cy="145" r="5" fill="#fff"/><circle cx="100" cy="149" r="6" fill="#fff"/><circle cx="140" cy="145" r="5" fill="#fff"/></svg>`;
const IM=(n,c)=>`<img class="${c||''}" src="${TP(n)}" alt="">`;
/* "small" = a baby bear (pacifier, bonnet, bib, nappy, rattle), "big" = a grown-up bear (hat, glasses, moustache, tie, briefcase) */
const BABY=`<svg class="tkbaby" viewBox="0 0 180 180" aria-hidden="true"><defs><linearGradient id="tkbh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3f6ff"/><stop offset="1" stop-color="#8fd0f5"/></linearGradient><radialGradient id="tkbp" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fff3b0"/><stop offset="1" stop-color="#ffb92e"/></radialGradient></defs>
<g transform="translate(27,48) scale(.72)"><image href="${TP('bear')}" width="180" height="180"/>
<path d="M57 128Q92 142 128 128L124 150Q112 160 106 151Q92 144 78 151Q70 160 60 150Z" fill="#fff" stroke="#c9d6e2" stroke-width="2"/><circle cx="66" cy="135" r="4" fill="#ff9ec1"/><circle cx="119" cy="135" r="4" fill="#ff9ec1"/>
<path d="M62 97Q92 112 122 97Q126 126 92 130Q58 126 62 97Z" fill="#fff8e2" stroke="#ffb92e" stroke-width="3"/><path d="M92 107l3.4 7 7.6 1-5.6 5.3 1.4 7.7-6.8-3.7-6.8 3.7 1.4-7.7-5.6-5.3 7.6-1z" fill="#ffb92e"/>
<path d="M54 50Q56 14 92 13Q128 14 131 50Q92 28 54 50Z" fill="url(#tkbh)" stroke="#5fb2e0" stroke-width="2"/><path d="M52 52q3-9 10-6q4-9 11-5q5-7 12-3q7-5 13 0q7-3 12 4q7-3 11 5q8-2 11 6" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="92" cy="12" r="9" fill="#fff" stroke="#bfe3f7" stroke-width="2"/>
<g class="tkpaci"><ellipse cx="91" cy="82" rx="17" ry="11" fill="#5fd0b0" stroke="#2f9f83" stroke-width="2"/><circle cx="91" cy="82" r="6.5" fill="url(#tkbp)" stroke="#d98e12" stroke-width="1.5"/><path d="M83 88a9 9 0 1 0 16 0" fill="none" stroke="#ffb92e" stroke-width="4"/></g>
<g class="tkrat"><path d="M137 124L150 98" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M137 124L150 98" stroke="#ff7fb0" stroke-width="4" stroke-linecap="round"/><circle cx="155" cy="87" r="14" fill="#ff7fb0" stroke="#d94f86" stroke-width="2"/><path d="M142 84q13 7 26 1" stroke="#fff" stroke-width="4" fill="none"/><circle cx="150" cy="79" r="3" fill="#fff"/></g></g></svg>`;
const DAD=`<svg class="tkdad" viewBox="0 0 180 180" aria-hidden="true"><defs><linearGradient id="tkdh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a6786"/><stop offset="1" stop-color="#2c3550"/></linearGradient><linearGradient id="tkdc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b5713a"/><stop offset="1" stop-color="#7a4520"/></linearGradient></defs>
<g transform="translate(-9,-3) scale(1.1)"><image href="${TP('bear')}" width="180" height="180" y="-6"/>
<path d="M66 93L92 104L118 93L122 103L106 116L92 104L78 116L62 103Z" fill="#fff" stroke="#c7cfdd" stroke-width="2" stroke-linejoin="round"/><path d="M86 103h12l-3 9l8 28l-11 11l-11 -11l8 -28z" fill="#d8344f" stroke="#971d35" stroke-width="2" stroke-linejoin="round"/><path d="M86 122l14 5M83 133l18 6" stroke="#ffb7c3" stroke-width="3"/>
<path d="M60 29Q58 -1 76 0Q92 7 106 0Q124 -1 124 29Z" fill="url(#tkdh)"/><path d="M59 21Q92 32 125 21V30Q92 41 59 30Z" fill="#d8344f"/><path d="M42 33Q92 20 142 33Q132 45 92 42Q52 45 42 33Z" fill="url(#tkdh)" stroke="#222a40" stroke-width="1.5"/>
<g fill="#fff" fill-opacity=".22" stroke="#2a2430" stroke-width="3.5"><circle cx="75" cy="55" r="13"/><circle cx="107" cy="55" r="13"/></g><path d="M88 54q3-4 6 0M62 53L50 49M120 53L132 49" stroke="#2a2430" stroke-width="3.5" fill="none" stroke-linecap="round"/>
<path d="M91 74Q80 67 72 76Q66 82 60 77Q64 90 77 87Q86 85 91 79Q96 85 105 87Q118 90 122 77Q116 82 110 76Q102 67 91 74Z" fill="#5b3417" stroke="#3b200c" stroke-width="1.5"/>
<g><path d="M132 118v-7q0-4 4-4h14q4 0 4 4v7" fill="none" stroke="#5f3518" stroke-width="4"/><rect x="121" y="117" width="44" height="32" rx="5" fill="url(#tkdc)" stroke="#5f3518" stroke-width="2"/><path d="M121 130h44" stroke="#5f3518" stroke-width="2"/><rect x="138" y="126" width="10" height="8" rx="2" fill="#ffd23c" stroke="#b8860b"/></g></g></svg>`;
/* the seven words: [letters in the order of saying], the word for the voice only, the picture */
const W={
 tuki:{c:['ט','כ'],say:'תֻּכִּי',p:PARROT},kater:{c:['כ','ט'],say:'קַטָּר',p:IM('train','tkchug')},keter:{c:['כ','ט'],say:'כֶּתֶר',p:CROWN},
 katan:{c:['כ','ט'],say:'קָטָן',p:BABY},gadol:{c:['ג','ד'],say:'גָּדוֹל',p:DAD},
 dagim:{c:['ד','ג'],say:'דָּגִים',p:`<i class="tkfishes">${IM('fish')}${IM('fish','h2')}${IM('fish','h3')}</i>`},dag:{c:['ד','ג'],say:'דָּג',p:IM('fish','tkswim')}};
window.TK_WORDS=W;
/* level 2: the word comes first and the rest of the sentence is easy (Daniela: "תוכי עף למעלה"). Not written on the screen: a small picture and the voice */
const SEN={tuki:['תֻּכִּי עָף לְמַעְלָה','⬆️'],kater:['קַטָּר נוֹסֵעַ לְמַעְלָה','⛰️'],keter:['כֶּתֶר יָפֶה לְאִמָּא','👩'],katan:['קָטָן וְשָׂמֵחַ','😊'],gadol:['גָּדוֹל וְיָפֶה','🌟'],dagim:['דָּגִים שׁוֹחִים בַּמַּיִם','🌊'],dag:['דָּג אוֹהֵב מַיִם','❤️']};window.TK_SEN=SEN;
const N=7,FRONT='טד';
const LT=k=>`<span class="tklet" dir="rtl">${W[k].c.map(l=>`<b class="${FRONT.includes(l)?'f':'b'}">${l}</b>`).join('')}</span>`;
const order=()=>{let r;do{r=shuffle(Object.keys(W))}while(r.some((k,i)=>i&&((k==='dag'&&r[i-1]==='dagim')||(k==='dagim'&&r[i-1]==='dag'))));return r};

const CSS=`
.tkout{margin:8px auto 0;overflow:hidden;border-radius:26px;box-shadow:0 10px 30px rgba(0,0,0,.28);direction:ltr;position:relative;background:#9fd9ff}
.tks{position:absolute;left:0;top:0;transform-origin:0 0;user-select:none;-webkit-user-select:none;overflow:hidden}.tks>svg.bg{position:absolute;inset:0;width:100%;height:100%}
.tks img,.tksay img,.tkmenu img,.tkmine img{-webkit-user-drag:none;pointer-events:none}
.tkpic{display:flex;align-items:center;justify-content:center;position:relative}.tkpic>svg,.tkpic>img{width:100%;height:100%;object-fit:contain;overflow:visible}
.tkpar .tkwing{transform-origin:104px 92px;animation:tkw 2.4s ease-in-out infinite}@keyframes tkw{0%,60%,100%{transform:none}70%,90%{transform:rotate(-16deg)}80%{transform:rotate(3deg)}}.tkpar .tkfar{opacity:0}
.tkpar .tklid{animation:tkl 3.6s infinite;transform-origin:80px 44px;transform:scaleY(0)}@keyframes tkl{0%,93%,100%{transform:scaleY(0)}96%{transform:scaleY(1)}}
.tkfly .tkwing{animation:tkf .22s ease-in-out infinite alternate!important}.tkfly .tkfar{opacity:1;transform-origin:116px 120px;animation:tkf2 .22s ease-in-out infinite alternate}@keyframes tkf{from{transform:rotate(-105deg) scaleY(1.05)}to{transform:rotate(-20deg)}}@keyframes tkf2{from{transform:rotate(-38deg)}to{transform:rotate(26deg)}}
.tksing .tkjaw{animation:tkj .24s ease-in-out infinite alternate;transform-origin:62px 86px}@keyframes tkj{to{transform:rotate(-24deg) translateY(4px)}}
.tkcrw{animation:tkc 2.2s ease-in-out infinite}@keyframes tkc{50%{filter:brightness(1.18) drop-shadow(0 0 10px #ffe27a)}}
.tkchug{animation:tkch .5s ease-in-out infinite alternate}@keyframes tkch{from{transform:translateY(0) rotate(-1deg)}to{transform:translateY(-3%) rotate(1.5deg)}}
.tkswim{animation:tksw 1.6s ease-in-out infinite alternate}@keyframes tksw{from{transform:translateX(5%) rotate(-5deg)}to{transform:translateX(-5%) rotate(5deg)}}
.tkfishes,.tkpair{position:absolute;inset:0;display:block}.tkfishes img{position:absolute;width:52%;left:0;top:6%;animation:tksw 1.5s ease-in-out infinite alternate}.tkfishes .h2{left:46%;top:26%;filter:hue-rotate(170deg);animation-delay:-.6s}.tkfishes .h3{left:12%;top:50%;filter:hue-rotate(285deg);animation-delay:-1.1s}
.tkpair .bg{position:absolute;height:100%;left:-6%;bottom:0}.tkpair .sm{position:absolute;height:27%;right:-4%;bottom:2%}
.tkpair.big .bg{animation:tkbig 1.5s ease-in-out infinite;transform-origin:50% 100%;filter:drop-shadow(0 0 6px #ffd23c)}.tkpair.big .sm,.tkpair.small .bg{filter:grayscale(1) opacity(.32)}@keyframes tkbig{50%{transform:scale(1.13)}}
.tkpair.small .sm{animation:tksm .7s ease-in-out infinite alternate;filter:drop-shadow(0 0 5px #ffb300)}@keyframes tksm{to{transform:translateY(-26%)}}.tkpair.small::after{content:'';position:absolute;right:-11%;bottom:-5%;width:42%;aspect-ratio:1;border:4px solid #ffb300;border-radius:50%;animation:tkring 1.2s ease-out infinite}@keyframes tkring{from{transform:scale(1.25);opacity:0}40%{opacity:1}to{transform:scale(.95);opacity:.9}}
.tkpaci{animation:tkpc .7s ease-in-out infinite alternate;transform-origin:91px 82px}@keyframes tkpc{to{transform:scale(.86)}}.tkrat{animation:tkrt .45s ease-in-out infinite alternate;transform-origin:137px 124px}@keyframes tkrt{from{transform:rotate(-9deg)}to{transform:rotate(12deg)}}.tkdad{animation:tkdd 2s ease-in-out infinite;transform-origin:50% 100%}@keyframes tkdd{50%{transform:scale(1.05)}}
.tklet{display:inline-flex;gap:.18em;font-weight:800;line-height:1}.tklet b{display:inline-flex;align-items:center;justify-content:center;width:1.5em;height:1.5em;border-radius:.42em;background:#fff;color:#0c8a5c;box-shadow:inset 0 0 0 .09em currentColor}.tklet b.b{color:#7a3fd0}
.tkspot{position:absolute;border:0;padding:0;margin:0;background:none;font:inherit;transform:translate(-50%,-50%);cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;display:flex;flex-direction:column;align-items:center;gap:3px;z-index:6}
.tkspot .tkpic{background:radial-gradient(circle at 34% 28%,#fff,#fff8 40%,#cdefff66);border-radius:50%;padding:15%;box-sizing:border-box;box-shadow:inset 0 0 0 3px #fff,0 4px 10px rgba(0,30,80,.25)}
.tkspot.next{animation:tkn .75s ease-in-out infinite alternate}@keyframes tkn{to{scale:1.12;filter:drop-shadow(0 0 12px #fff27a)}}
.tkspot.wait{pointer-events:none;filter:saturate(.35) opacity(.7)}.tkspot.done{pointer-events:none}
.tka{position:absolute;left:0;top:0;transform-origin:50% 100%;will-change:transform}.tka>svg,.tka>img{width:100%;height:100%;object-fit:contain;overflow:visible;display:block}
.tkcar{position:absolute;inset:auto 0 0;height:52%;border-radius:7px 7px 10px 10px;box-shadow:inset 0 -7px 0 rgba(0,0,0,.18),inset 0 4px 0 rgba(255,255,255,.4)}.tkcar::before,.tkcar::after{content:'';position:absolute;bottom:-7px;width:26%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,#ffd54a 26%,#333c52 30%)}.tkcar::before{left:12%}.tkcar::after{right:12%}
.tka .load{position:absolute;left:6%;right:6%;bottom:34%;aspect-ratio:1;animation:pzgrow .4s both}
.tkbit{position:absolute;line-height:1;z-index:30;pointer-events:none;animation:tkbit 1.2s ease-out forwards}@keyframes tkbit{to{transform:translate(var(--x),var(--y)) rotate(300deg);opacity:0}}
.tkpuff{position:absolute;width:26px;height:26px;border-radius:50%;background:#fff;z-index:9;pointer-events:none;animation:tkpuff 1.3s ease-out forwards}@keyframes tkpuff{from{opacity:.95}to{transform:translate(26px,-70px) scale(2.6);opacity:0}}
.tkdrop{position:absolute;width:13px;height:18px;border-radius:50% 50% 50% 50%/62% 62% 38% 38%;background:linear-gradient(#e4f8ff,#58b9f2);z-index:20;pointer-events:none;animation:tkdrop 1.4s cubic-bezier(.2,.6,.6,1) forwards}@keyframes tkdrop{45%{transform:translate(calc(var(--x)*.6),var(--y));opacity:1}to{transform:translate(var(--x),70px);opacity:0}}
.tkbar{display:flex;justify-content:center;gap:5px;margin:8px 0 0}.tkbar i{width:clamp(16px,4vw,26px);height:clamp(9px,2vw,13px);border-radius:9px;background:#d8cdb4;transition:.4s}.tkbar i.on{background:linear-gradient(90deg,#ffb52e,#ff7a3c);box-shadow:0 0 8px #ffb52e}
.tkfoot{min-height:20px;padding-top:10px;text-align:center}.tkmine{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:0 0 12px}.tkmine button{border:3px solid #ffc933;border-radius:20px;background:#fff;padding:8px 8px 6px;font-size:15px;cursor:pointer}.tkmine .tkpic{width:58px;height:58px;margin-bottom:5px}.tkmine button.on{animation:pzwob .4s infinite;background:#fff6d2}
.tksay{max-width:560px;width:100%}.tksay .tkpic{height:min(33vh,270px);width:min(33vh,270px);margin:6px auto 14px}.tksay .tklet{font-size:min(13vh,92px);display:flex;justify-content:center;gap:.35em;margin:0 0 14px}.tksay .tklet b{animation:tkon 2.6s ease-in-out infinite}.tksay .tklet b:nth-child(2){animation-delay:.7s}@keyframes tkon{0%,30%,100%{transform:none;background:#fff}12%{transform:scale(1.16);background:#fff1a8}}
.tkear{border:3px solid #2f9df0;background:#e6f4ff;color:#0f4f8a;border-radius:30px;font:inherit;font-weight:800;font-size:20px;padding:9px 24px;cursor:pointer;display:inline-flex;align-items:center;gap:8px;margin:0 auto 14px;box-shadow:0 4px 10px rgba(0,0,0,.15)}.tkear.say{animation:tkear .5s ease-in-out infinite alternate}@keyframes tkear{to{transform:scale(1.08);background:#bfe2ff}}.tkear img{width:28px;height:28px}
.tklv{display:flex;justify-content:center;flex-wrap:wrap;gap:12px;margin:0 0 18px}.tklv button{border:3px solid #e5a93a;border-radius:30px;background:#fff;color:#6b4a12;font:inherit;font-weight:800;font-size:19px;padding:9px 22px;cursor:pointer}.tklv button.on{background:#ffc933;box-shadow:0 4px 10px rgba(0,0,0,.2)}.tksen{display:flex;align-items:center;justify-content:center;gap:16px;margin:0 0 14px}.tksen .tklet{font-size:min(9vh,60px,12vw)!important;margin:0!important}.tksen i{font-style:normal;font-size:34px;color:#b98a2c}.tksen>span:last-child{font-size:64px;line-height:1}.tksen>span:last-child img{width:72px;height:72px}.tkmenu{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.tkmenu button{border:4px solid #fff;border-radius:28px;padding:16px 10px 12px;cursor:pointer;font:inherit;font-weight:800;font-size:clamp(18px,2.4vw,24px);color:#fff;text-shadow:0 2px 4px rgba(0,0,0,.45);box-shadow:0 8px 20px rgba(0,0,0,.22)}.tkmenu .tkpic{height:clamp(110px,18vw,180px);margin-bottom:8px;gap:0}.tkmenu .tkpic>*{width:auto;max-width:62%}.tkmenu .tkpic>*+*{height:60%;margin-inline-start:-6%}
@media(max-width:620px){.tkmenu{grid-template-columns:1fr}.tkmenu .tkpic{height:104px}}
@media(prefers-reduced-motion:reduce){.tkpic *{animation:none!important}}`;
{const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s)}
const PW=(k,px)=>`<span class="tkpic" style="width:${px}px;height:${px}px">${W[k].p}</span>`;
const fresh=(g,lv)=>({g,lv:lv||0,o:order(),n:0,got:[],vo:{},busy:false,end:false});
window.tkStart=(d,g)=>{d.tk=fresh(g,d.tkLv)};

/* the story game of level 2 lives in its own file and is loaded only when level 2 is chosen */
const K2=cb=>loadScriptOnce('tk2.js?v=1',cb);
window.renderTK=function(d,shell){
  if(d.k2&&window.renderK2){renderK2(d,shell);return}
  loadScriptOnce('tts-tk.js?v=1',()=>{});['train','bear','fish'].forEach(n=>{new Image().src=TP(n)});
  const p=d.tk;
  if(!p){shell(`<div class="card stage"><h2>${esc(d.game.name)}</h2><div class="tklv">${[['1','מילה אחת'],['2','משפט קצר']].map((x,i)=>`<button type="button" data-lv="${i}" class="${(d.tkLv||0)===i?'on':''}"><b>${x[0]}</b> ${x[1]}</button>`).join('')}</div>${d.tkLv&&window.k2Card?k2Card():''}<div class="tkmenu">
    <button type="button" data-tk="train" style="background:linear-gradient(#59b7ff,#4caf6a)"><span class="tkpic">${W.kater.p}</span>הרכבת מטפסת על ההר</button>
    <button type="button" data-tk="crown" style="background:linear-gradient(#ffb347,#f0637c)"><span class="tkpic">${PARROT}${CROWN}</span>התוכי עף אל הכתר</button>
    <button type="button" data-tk="fish" style="background:linear-gradient(#4cc9f0,#1b5fb8)"><span class="tkpic">${W.dag.p}</span>הדג הקטן נהיה גדול</button></div></div>`);
    app.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{SFX.pop();d.tkLv=+b.dataset.lv;render()});
    if(d.tkLv&&!window.k2Card)K2(()=>{if(S.data===d&&!d.tk&&!d.k2)render()});{const b=document.getElementById('k2card');if(b)b.onclick=()=>{SFX.pop();k2Start(d);render()}}
    app.querySelectorAll('[data-tk]').forEach(b=>b.onclick=()=>{SFX.pop();tkStart(d,b.dataset.tk);render()});return}

  shell(`<div class="card stage"><div class="row" style="justify-content:space-between;margin:0"><button class="btn ghost" id="tkback" type="button">→ לכל המשחקים</button></div><div class="tkbar" id="tkbar">${'<i></i>'.repeat(N)}</div><div class="tkout" id="tkout"><div class="tks" id="tks"></div></div><div class="tkfoot" id="tkfoot"></div></div>`);
  const $=id=>document.getElementById(id),O=$('tkout'),T=$('tks');
  const P=O.parentElement.clientWidth<600,VW=P?420:900,VH=P?540:520;
  T.style.cssText=`width:${VW}px;height:${VH}px`;
  const fit=()=>{if(!O.isConnected)return;const c=getComputedStyle(O.parentElement),w=O.parentElement.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight),k=Math.min(w/VW,Math.max(300,innerHeight*.72)/VH);if(Math.abs((O._k||0)-k)<.002)return;O._k=k;O.style.width=VW*k+'px';O.style.height=VH*k+'px';T.style.transform=`scale(${k})`};
  fit();if(window.ResizeObserver)new ResizeObserver(()=>requestAnimationFrame(fit)).observe(O.parentElement);
  const live=()=>S.data===d&&d.tk===p&&T.isConnected;
  const later=(f,ms)=>TIMERS.push(setTimeout(()=>{if(live())f()},ms)),wait=ms=>new Promise(r=>later(r,ms));
  /* moves by time (not by frames), so a slow computer only shows fewer frames */
  const anim=(ms,f,ease)=>new Promise(r=>{const t0=performance.now(),go=()=>{if(!live())return;const t=Math.min(1,(performance.now()-t0)/ms);f(ease?ease(t):t);if(t<1)(document.hidden?setTimeout(go,60):requestAnimationFrame(go));else r()};go()});
  const io=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,inq=t=>t*t,back=t=>1+2.7*Math.pow(t-1,3)+1.7*Math.pow(t-1,2);
  const add=(html,cls,css)=>{const e=document.createElement('div');e.className=cls;e.style.cssText=css||'';e.innerHTML=html;T.appendChild(e);return e};
  const bits=(x,y,list,n,sz)=>{for(let i=0;i<n;i++){const a=Math.random()*6.283,r=50+Math.random()*150,s=add('','tkbit',`left:${x}px;top:${y}px;font-size:${sz||30}px`);s.textContent=list[i%list.length];s.style.setProperty('--x',Math.cos(a)*r+'px');s.style.setProperty('--y',Math.sin(a)*r+'px');setTimeout(()=>s.remove(),1250)}};
  const bar=()=>[...$('tkbar').children].forEach((e,i)=>e.classList.toggle('on',i<p.n));bar();
  $('tkback').onclick=()=>{if(S.overlay)return;d.tk=null;render()};
  const bg=s=>T.insertAdjacentHTML('afterbegin',`<svg class="bg" viewBox="0 0 ${VW} ${VH}" preserveAspectRatio="none" aria-hidden="true">${s}</svg>`);
  const cloud=(x,y,s)=>`<g transform="translate(${x},${y}) scale(${s})" fill="#fff" opacity=".9"><ellipse cx="0" cy="0" rx="46" ry="18"/><circle cx="-16" cy="-12" r="18"/><circle cx="12" cy="-18" r="23"/></g>`;

  /* the speaking step: a picture, the two letters lighting up in the order of saying, and the recording */
  const speak=(k,cb)=>{const ov=document.createElement('div');ov.className='overlay';
    ov.innerHTML=`<div class="card stage pop-in tksay" style="position:relative"><p class="muted" style="margin:0 0 4px;font-size:19px">שומעים – ואז אומרים</p><div class="tkpic">${W[k].p}</div>${p.lv?`<div class="tksen">${LT(k)}<i>＋</i><span>${SEN[k][1]}</span></div>`:LT(k)}<button class="tkear" type="button">🔊 שומעים שוב</button><div id="tkrec"></div></div>`;
    document.body.appendChild(ov);S.overlay=true;const host=ov.querySelector('#tkrec'),ear=ov.querySelector('.tkear');hear=()=>{if(!host.querySelector('#recMsg,.ears')){saySyl(p.lv?SEN[k][0]:W[k].say);ear.classList.add('say');setTimeout(()=>ear.classList.remove('say'),1600)}};ear.onclick=hear;
    /* the word is said by itself when the picture opens (two letters are not enough to know which word it is); a tap on the picture says it again */
    {const pic=ov.querySelector('.tkpic');pic.style.cursor='pointer';pic.onclick=hear;setTimeout(()=>{if(ov.isConnected)hear()},150)}
    /* the site's voice is cut when the recording starts */
    new MutationObserver(()=>{if(host.querySelector('#recMsg,.ears')){ear.style.visibility='hidden';try{if(window._sylA)window._sylA.pause()}catch(e){}}}).observe(host,{childList:true});
    const fin=()=>{ov.remove();S.overlay=false;if(!live())return;addStar();cb()};
    if(REC.state==='no'){host.innerHTML='<button class="btn leaf" type="button">⭐ אמרתי!</button>';host.firstChild.onclick=fin}
    else recStep(host,fin,{onBlob:b=>{if(b&&b.size)p.vo[k]=b}})};
  const spot=(k,x,y,px,cls)=>{const b=document.createElement('button');b.type='button';b.className='tkspot '+(cls||'');b.setAttribute('aria-label','תמונה');b.style.cssText=`left:${x}px;top:${y}px;font-size:${px*.27}px`;b.innerHTML=PW(k,px)+LT(k);T.appendChild(b);return b};
  const party=list=>{SFX.fanfare();pzRain(list);pzCheer();later(pzTune,1700);for(let q=0;q<8;q++)later(()=>bits(60+Math.random()*(VW-120),60+Math.random()*(VH*.5),['⭐','🎉','✨','🌟'],12),q*420)};
  /* the end: every picture plays the child's own word */
  const finish=()=>{p.end=true;p.busy=false;try{logEv('סיום משחק',titleFor(),'')}catch(e){}const mine=p.o.filter(k=>p.vo[k]);
    $('tkfoot').innerHTML=(mine.length?`<div class="tkmine">${mine.map(k=>`<button type="button" data-k="${k}" aria-label="שומעים את הקול">${PW(k,58)}${LT(k)}</button>`).join('')}</div>`:'')+`<div class="row"><button class="btn sun" id="tkagain" type="button">🔄 עוד פעם</button><button class="btn leaf" id="tkmenu" type="button">משחק אחר</button></div>`;
    let sing=false;$('tkfoot').querySelectorAll('[data-k]').forEach(b=>b.onclick=async()=>{if(sing)return;sing=true;b.classList.add('on');await REC.play(p.vo[b.dataset.k]);b.classList.remove('on');sing=false});
    $('tkagain').onclick=()=>{tkStart(d,p.g);render()};$('tkmenu').onclick=()=>{d.tk=null;render()}};
  ({train,crown,fish})[p.g]();

  /* ---------- the train ---------- */
  function train(){
    const gap=P?53:76,cz=P?50:70,base=VH-62,stX=P?372:812;
    /* from right to left, like reading: flat start, climb, the top, and the wild way down */
    const track=P?`M900 ${base}L330 ${base}C296 ${base} 284 ${base-14} 268 ${base-40}L128 166C112 136 84 136 74 170C56 240 60 ${base} -30 ${base}L-900 ${base}`:`M1700 ${base}L760 ${base}C716 ${base} 696 ${base-14} 668 ${base-42}L372 138C346 108 310 112 292 152C256 250 236 ${base} 96 ${base}L-1100 ${base}`;
    const top=P?[100,143]:[330,120];
    bg(`<defs><linearGradient id="tks1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#58b4f7"/><stop offset="1" stop-color="#e2f6ff"/></linearGradient><linearGradient id="tkm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a98f7c"/><stop offset=".45" stop-color="#7f9f62"/><stop offset="1" stop-color="#4f9a4c"/></linearGradient></defs>
     <rect width="${VW}" height="${VH}" fill="url(#tks1)"/><circle cx="${VW-70}" cy="66" r="36" fill="#ffe066"/><circle cx="${VW-70}" cy="66" r="52" fill="#ffe066" opacity=".3"/>${cloud(VW*.55,60,1)}${cloud(VW*.1,78,.8)}${cloud(VW*.8,150,.6)}
     <path d="M0 ${base-70}Q${VW*.3} ${base-190} ${VW*.6} ${base-60}T${VW} ${base-90}V${VH}H0Z" fill="#9ed58c"/>
     <path d="${track.replace(/^M\S+ \S+L/,'M'+VW+' '+base+'L').replace(/L-\d+ \d+$/,'')}L-30 ${VH}L${VW} ${VH}Z" fill="url(#tkm)"/><path d="M${top[0]-26} ${top[1]+34}Q${top[0]-10} ${top[1]-4} ${top[0]+22} ${top[1]+6}L${top[0]+58} ${top[1]+44}L${top[0]+36} ${top[1]+34}L${top[0]+20} ${top[1]+58}L${top[0]+2} ${top[1]+36}Z" fill="#fff" opacity=".95"/>
     <path d="${track}" fill="none" stroke="#5a4632" stroke-width="13" stroke-dasharray="6 11"/><path id="tktrk" d="${track}" fill="none" stroke="#e9edf4" stroke-width="5"/><path d="${track}" fill="none" stroke="#6c7488" stroke-width="2" transform="translate(0,4)"/>
     <rect x="${stX-44}" y="${base+8}" width="110" height="16" rx="5" fill="#8a5a34"/><path d="M${P?26:60} ${VH-10}q-20 -8 -18 -26q22 2 20 26zm6 0q-4 -22 14 -32q12 18 -10 32z" fill="#2f8f4e"/>`);
    const path=T.querySelector('#tktrk'),L=path.getTotalLength();
    /* length on the track where x is reached (the first time) */
    const at=x=>{let a=0;while(a<L&&path.getPointAtLength(a).x>x)a+=2;return a};
    const s0=at(stX-gap),sT=at(top[0]),step=(sT-s0)/N;
    const engine=add(IM('train'),'tka',`width:${cz*1.5}px;height:${cz*1.5}px;z-index:8`),COL=['#ff6a55','#ffb52e','#35c26b','#2f9df0','#a968f0','#ff7fb0','#19b5a5'];
    const cars=COL.map((c,i)=>{const e=add(`<div class="tkcar" style="background:${c}"></div>`,'tka',`width:${cz}px;height:${cz}px;z-index:7`);return e});
    const load=(i,k)=>{const l=document.createElement('div');l.className='load';l.innerHTML=`<span class="tkpic" style="width:100%;height:100%">${W[k].p}</span>`;cars[i].prepend(l)};
    let s=s0+p.n*step;const put=(e,a,w,h)=>{const q=path.getPointAtLength(Math.max(0,Math.min(L,a))),r=path.getPointAtLength(Math.max(0,Math.min(L-1,a))+1),g=Math.atan2(r.y-q.y,r.x-q.x)*180/Math.PI-180;e.style.transform=`translate(${q.x-w/2}px,${q.y-h}px) rotate(${g}deg)`;return q};
    const place=()=>{const q=put(engine,s,cz*1.5,cz*1.5-(P?4:7));cars.forEach((c,i)=>put(c,s-gap*(i+1)-cz*.2,cz,cz+6));return q};
    for(let i=0;i<p.n;i++)load(i,p.o[i]);place();
    const puff=()=>{const q=path.getPointAtLength(s);const e=add('','tkpuff',`left:${q.x-cz*.45}px;top:${q.y-cz*1.5}px`);setTimeout(()=>e.remove(),1350)};
    const next=()=>{if(p.n>=N){ride();return}p.busy=false;const k=p.o[p.n],b=spot(k,stX,base-(P?168:185),P?88:112,'next');
      b.onclick=()=>{if(p.busy||S.overlay)return;p.busy=true;SFX.pop();speak(k,async()=>{b.classList.remove('next');const y0=parseFloat(b.style.top),x0=stX,i=p.n,cx=()=>path.getPointAtLength(s-gap*(i+1)-cz*.2);const c=cx();SFX.boing();
        await anim(480,t=>{b.style.left=x0+(c.x-x0)*t+'px';b.style.top=y0+(c.y-cz*.8-y0)*t-70*Math.sin(Math.PI*t)+'px';b.style.scale=1-.5*t});b.remove();load(i,k);bits(c.x,c.y-cz,['⭐','✨'],8,22);
        /* a hard push up the hill: a slide back, and then up */
        p.n++;bar();const a=s,z=s0+p.n*step;puff();SFX.whoosh();await anim(260,t=>{s=a-7*t;place()});puff();later(puff,350);later(puff,700);await anim(950,t=>{s=a-7+(z-a+7)*t;place()},io);SFX.good();await wait(250);next()})}};
    const ride=async()=>{p.busy=true;SFX.star();for(let i=0;i<4;i++){await anim(170,t=>{s=sT+Math.sin(t*6.283)*4;place()});puff()}
      SFX.launch();const tail=gap*(N+1)+(P?260:420);await anim(2600,t=>{s=sT+(at(0)-sT+tail)*t;place();if(Math.random()<.16){const q=path.getPointAtLength(s);bits(q.x,q.y-20,['⭐','✨'],2,24)}},inq);
      /* and now a huge parade right across the screen */
      party(['🎉','⭐','🚂','🎈','✨']);[engine,...cars].forEach(e=>e.style.zIndex=15);const big=P?1.55:1.75,G=gap*big,all=G*(N+1.4),pass=async ms=>anim(ms,t=>{const x=VW+80-(VW+all+120)*t;[engine,...cars].forEach((e,i)=>{const w=i?cz:cz*1.5,xx=x+(i?i*G+cz*.45:0),y=VH-18-Math.abs(Math.sin(t*34+i*.9))*20;e.style.transform=`translate(${xx-w/2}px,${y-w}px) scale(${big})`})});
      SFX.whoosh();await pass(5200);await anim(1700,t=>{const x=VW+80-(VW+80-(P?70:120))*t;[engine,...cars].forEach((e,i)=>{const w=i?cz:cz*1.5;e.style.transform=`translate(${x+(i?i*(P?46:98)+(P?4:36):0)-w/2}px,${VH-18-w}px) scale(${P?.92:1.3})`})},t=>1-Math.pow(1-t,3));bits(VW/2,VH*.5,['🎉','⭐'],20);finish()};
    if(p.end){cars.forEach(c=>c.style.display='none');finish()}else next()}

  /* ---------- the parrot and the crown ---------- */
  function crown(){
    const cx=VW/2,y0=VH-78,dy=(VH-210)/(N-1),dx=P?84:150,sz=P?58:68,pz=P?92:112;
    const pos=i=>({x:cx+(i%2?-1:1)*(dx+(P?0:i%3*16)),y:y0-i*dy}),top={x:cx,y:P?66:62};
    bg(`<defs><linearGradient id="tks2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a5cff"/><stop offset=".45" stop-color="#ff9ab8"/><stop offset="1" stop-color="#ffe3a3"/></linearGradient><linearGradient id="tktr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a9713f"/><stop offset=".5" stop-color="#8a5730"/><stop offset="1" stop-color="#5f3a1e"/></linearGradient><radialGradient id="tkgl"><stop offset="0" stop-color="#fff6b8"/><stop offset="1" stop-color="#fff6b8" stop-opacity="0"/></radialGradient></defs>
     <rect width="${VW}" height="${VH}" fill="url(#tks2)"/>${cloud(VW*.12,120,.9)}${cloud(VW*.9,190,.8)}${cloud(VW*.08,300,.6)}<path d="M0 ${VH-60}Q${VW*.25} ${VH-120} ${VW*.5} ${VH-50}T${VW} ${VH-70}V${VH}H0Z" fill="#4fae5c"/><path d="M0 ${VH-26}Q${VW*.5} ${VH-60} ${VW} ${VH-22}V${VH}H0Z" fill="#3a9150"/>
     <path d="M${cx-34} ${VH}Q${cx-16} ${VH-90} ${cx-15} ${VH*.5}L${cx-8} 104H${cx+8}L${cx+15} ${VH*.5}Q${cx+16} ${VH-90} ${cx+38} ${VH}Z" fill="url(#tktr)"/>
     ${Array.from({length:N},(q,i)=>{const o=pos(i),s=i%2?-1:1,y=o.y+sz*.62;return `<path d="M${cx} ${y+26}Q${cx+s*40} ${y+18} ${o.x+s*(P?34:76)} ${y}" stroke="#8a5730" stroke-width="${12-i*.8}" stroke-linecap="round" fill="none"/><g fill="${i%3?'#3fa65a':'#57bd66'}"><ellipse cx="${o.x+s*(P?36:80)}" cy="${y-4}" rx="20" ry="9" transform="rotate(${s*-24} ${o.x+s*(P?36:80)} ${y-4})"/><ellipse cx="${o.x+s*(P?24:62)}" cy="${y+10}" rx="17" ry="8" transform="rotate(${s*20} ${o.x+s*(P?24:62)} ${y+10})"/></g>`}).join('')}
     <circle cx="${cx}" cy="${top.y}" r="100" fill="url(#tkgl)"/><g fill="#fff"><ellipse cx="${cx}" cy="${top.y+42}" rx="82" ry="17"/><circle cx="${cx-38}" cy="${top.y+34}" r="19"/><circle cx="${cx+36}" cy="${top.y+34}" r="21"/><circle cx="${cx}" cy="${top.y+30}" r="20"/></g>`);
    const cr=add(CROWN,'tka',`width:86px;height:70px;left:${top.x-43}px;top:${top.y-36}px;z-index:7`);
    /* the parrot sits on the free side of the trunk, next to the picture he has just reached */
    const seat=i=>i<0?{x:cx-(P?120:230),y:VH-14}:{x:cx-(i%2?-1:1)*(P?52:72),y:pos(i).y+sz*.62+8};
    const bird=add(PARROT,'tka',`width:${pz}px;height:${pz*1.1}px;z-index:9`);let at=seat(p.n-1),flip=1,sc=1,rot=0;
    const put=()=>{bird.style.transform=`translate(${at.x-pz/2}px,${at.y-pz*1.1}px) rotate(${rot}deg) scale(${sc*flip},${sc})`};put();
    /* he looks to the left in the drawing: flipped when he flies to the right */
    const fly=async(z,ms,h)=>{const a={...at};flip=z.x>a.x?-1:1;bird.classList.add('tkfly');SFX.whoosh();await anim(ms,t=>{at={x:a.x+(z.x-a.x)*t,y:a.y+(z.y-a.y)*t-h*Math.sin(Math.PI*t)};rot=Math.sin(t*12)*6;put()},io);rot=0;put();bird.classList.remove('tkfly')};
    const sp=p.o.map((k,i)=>{const o=pos(i);const b=spot(k,o.x,o.y,sz,i<p.n?'done':i===p.n?'next':'wait');b.onclick=()=>say(i);return b});
    const say=i=>{if(i!==p.n||p.busy||S.overlay)return;p.busy=true;SFX.pop();speak(p.o[i],async()=>{sp[i].classList.remove('next');sp[i].classList.add('done');p.n++;bar();const o=pos(i);
      await fly({x:o.x,y:o.y+6},620,46);bits(o.x,o.y,['⭐','✨','🪶'],12,24);SFX.good();sp[i].style.filter='drop-shadow(0 0 8px #ffd23c)';await fly(seat(i),420,24);
      if(p.n>=N){win();return}sp[p.n].classList.remove('wait');sp[p.n].classList.add('next');p.busy=false})};
    const crownOn=()=>{cr.remove();if(bird.querySelector('.on'))return;const c=document.createElement('div');c.className='on';c.style.cssText=`position:absolute;width:50%;left:21%;top:-19%;transform:rotate(-8deg)`;c.innerHTML=CROWN;bird.appendChild(c)};
    const win=async()=>{p.busy=true;SFX.star();await wait(400);
      /* circles around the crown, and it jumps onto his head */
      bird.classList.add('tkfly');SFX.launch();const r=P?120:190,a0={...at};flip=1;await anim(500,t=>{at={x:a0.x+(cx+r-a0.x)*t,y:a0.y+(top.y+70-a0.y)*t};put()},io);
      await anim(1900,t=>{const a=t*12.566;at={x:cx+Math.cos(a)*r,y:top.y+70+Math.sin(a)*34};flip=Math.sin(a)>0?1:-1;put();if(Math.random()<.2)bits(at.x,at.y-50,['✨','⭐'],2,22)});
      const a1={...at};await anim(500,t=>{at={x:a1.x+(cx-a1.x)*t,y:a1.y+(top.y+170-a1.y)*t};put()},io);flip=1;put();
      await anim(620,t=>{cr.style.transform=`translate(${-14*t}px,${-46*Math.sin(Math.PI*t)+36*t}px) rotate(${360*t}deg)`});crownOn();SFX.fanfare();bits(cx,top.y+60,['👑','⭐','✨'],22,30);
      sp.forEach((b,i)=>later(()=>{b.style.transition='all 1s';b.style.opacity=0},i*60));
      const a2={...at};await anim(1300,t=>{sc=1+(P?1.15:1.25)*t;at={x:a2.x+(cx-a2.x)*t,y:a2.y+(VH-24-a2.y)*t};put()},io);
      party(['👑','⭐','🎉','💎','✨']);bird.classList.remove('tkfly');bird.classList.add('tksing');
      /* small parrots fly around the king while he sings and dances */
      const kids=[0,1,2,3,4,5].map(i=>{const e=add(PARROT,'tka tkfly',`width:60px;height:66px;z-index:8;filter:hue-rotate(${[0,95,200,45,270,150][i]}deg)`);return e});
      await anim(6500,t=>{rot=Math.sin(t*44)*7;at={x:cx+Math.sin(t*22)*14,y:VH-24-Math.abs(Math.sin(t*44))*20};put();kids.forEach((e,i)=>{const a=t*13+i*1.047,x=cx+Math.cos(a)*(P?165:330),y=VH*.42+Math.sin(a)*(P?170:150);e.style.transform=`translate(${x-30}px,${y-33}px) scaleX(${Math.sin(a)>0?1:-1})`})});
      rot=0;put();finish()};
    if(p.end){sp.forEach(b=>b.remove());crownOn();sc=P?2.15:2.25;at={x:cx,y:VH-24};put();finish()}}

  /* ---------- the small fish that grows ---------- */
  function fish(){
    const B=P?[[70,86],[210,70],[350,86],[62,252],[358,252],[84,420],[338,420]]:[[110,110],[330,84],[570,84],[790,110],[100,330],[800,330],[640,415]];
    bg(`<defs><linearGradient id="tks3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7be3f7"/><stop offset=".5" stop-color="#2b9fdc"/><stop offset="1" stop-color="#114a8f"/></linearGradient><linearGradient id="tkry" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
     <rect width="${VW}" height="${VH}" fill="url(#tks3)"/>${[.12,.36,.62,.84].map((q,i)=>`<path d="M${VW*q} 0h${40+i*8}L${VW*q+(i-1)*60+90} ${VH*.85}h-120Z" fill="url(#tkry)" opacity=".55"/>`).join('')}
     <path d="M0 ${VH-44}Q${VW*.3} ${VH-76} ${VW*.6} ${VH-40}T${VW} ${VH-52}V${VH}H0Z" fill="#f2d79a"/><path d="M0 ${VH-18}Q${VW*.4} ${VH-40} ${VW} ${VH-14}V${VH}H0Z" fill="#e0bd74"/>
     ${[[.05,'#2fbf7a'],[.13,'#1f9d62'],[.88,'#2fbf7a'],[.95,'#1f9d62']].map(([q,c],i)=>`<path d="M${VW*q} ${VH-30}q-16 -30 0 -56t0 -52t4 -34q18 26 6 52t0 46t2 44Z" fill="${c}"><animateTransform attributeName="transform" type="rotate" values="-4 ${VW*q} ${VH-30};4 ${VW*q} ${VH-30};-4 ${VW*q} ${VH-30}" dur="${3+i*.4}s" repeatCount="indefinite"/></path>`).join('')}
     <g transform="translate(${VW*.24},${VH-34})"><path d="M0 0q-8 -34 -26 -44M0 0q0 -40 -4 -60M0 0q10 -30 26 -46" stroke="#ff7f8f" stroke-width="10" stroke-linecap="round" fill="none"/></g><g transform="translate(${VW*.74},${VH-32})" fill="#ffb14a"><path d="M0 -26l7 17 18 1 -14 12 5 18 -16 -10 -16 10 5 -18 -14 -12 18 -1z"/></g>`);
    const size=n=>(P?52:62)+n*(P?27:43),home={x:VW/2,y:P?275:285};let at={...home},f=1,w=size(p.n),sq=1,rot=0;
    const me=add(IM('fish'),'tka','width:100px;height:100px;transform-origin:50% 50%;z-index:5');const put=()=>{me.style.transform=`translate(${at.x-50}px,${at.y-50}px) rotate(${rot}deg) scale(${w/100*f*sq},${w/100/sq})`};put();
    /* breathing in place while waiting */
    let idle=true;const breathe=()=>{if(!live())return;if(idle){const t=performance.now()/700;at={x:home.x+Math.sin(t*.6)*10,y:home.y+Math.sin(t)*7};put()}if(document.hidden)setTimeout(breathe,300);else requestAnimationFrame(breathe)};
    const move=async(z,ms,e)=>{const a={...at};if(Math.abs(z.x-a.x)>8)f=z.x>a.x?-1:1;await anim(ms,t=>{at={x:a.x+(z.x-a.x)*t,y:a.y+(z.y-a.y)*t};rot=Math.sin(t*16)*4;put()},e||io);rot=0;put()};
    const sp=p.o.map((k,i)=>{if(p.got.includes(i))return null;const b=spot(k,B[i][0],B[i][1],P?78:96,'next');b.style.animationDelay=-i*.23+'s';b.onclick=()=>eat(i);return b});
    const eat=i=>{if(p.busy||S.overlay)return;p.busy=true;SFX.pop();const k=p.o[i];speak(k,async()=>{idle=false;const b=sp[i],[x,y]=B[i];b.classList.remove('next');b.style.zIndex=4;SFX.whoosh();
      const m=x>at.x?-1:1;await move({x:x+m*w*.42,y},620);b.style.transition='all .22s ease-in';b.style.scale=.1;bits(x,y,['🫧','✨'],10,24);SFX.pop();await wait(200);b.remove();
      for(let c=0;c<3;c++){SFX.crack();await anim(150,t=>{sq=1+Math.sin(t*3.14)*.12;put()})}
      p.got.push(i);p.n++;bar();await move(home,560);const a=w,z=size(p.n);SFX.boing();await anim(620,t=>{w=a+(z-a)*t;put()},back);SFX.good();bits(at.x,at.y,['⭐','🫧'],10,26);
      if(p.n>=N){win();return}idle=true;p.busy=false})};
    const spray=n=>{for(let i=0;i<n;i++)later(()=>{const e=add('','tkdrop',`left:${at.x}px;top:${at.y-w*.4}px`);e.style.setProperty('--x',(Math.random()*2-1)*(P?180:360)+'px');e.style.setProperty('--y',-(60+Math.random()*(P?120:140))+'px');setTimeout(()=>e.remove(),1450)},i*28)};
    const win=async()=>{p.busy=true;await wait(500);
      /* a deep breath, and he becomes enormous */
      SFX.star();await anim(700,t=>{sq=1-.14*t;rot=Math.sin(t*50)*3;put()});const a=w,z=P?330:450;SFX.launch();await anim(900,t=>{sq=.86+.14*t;w=a+(z-a)*t;put()},back);rot=0;
      party(['🐟','⭐','🎉','🫧','✨']);spray(70);later(()=>{SFX.whoosh();spray(60)},2300);later(()=>{SFX.whoosh();spray(60)},4400);
      /* the big one jumps, and small fish swim around him: small next to big */
      const kids=Array.from({length:9},(q,i)=>add(IM('fish'),'tka',`width:${P?44:58}px;height:${P?44:58}px;transform-origin:50% 50%;z-index:${i%2?4:9};filter:hue-rotate(${i*43}deg)`));
      const ring=t=>kids.forEach((e,i)=>{const g=t*10+i*.698,x=home.x+Math.cos(g)*(P?180:350),y=home.y+Math.sin(g)*(P?190:165);e.style.transform=`translate(${x-29}px,${y-29}px) scaleX(${Math.sin(g)>0?1:-1})`});
      await anim(6800,t=>{at={x:home.x,y:home.y-Math.abs(Math.sin(t*19))*26};rot=Math.sin(t*19)*8;sq=1+Math.sin(t*38)*.04;put();ring(t)});rot=0;sq=1;at={...home};put();finish()};
    if(p.end){w=P?330:450;put();finish()}else breathe()}
};
})();
