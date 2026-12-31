/* closed lips: the sign of the closed-mouth game */
window.LIPS_SVG='<svg class="lipsic" viewBox="0 0 100 62" width="1.35em" height=".84em" style="vertical-align:-.12em;overflow:visible" aria-hidden="true"><defs><linearGradient id="lpA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0788a"/><stop offset="1" stop-color="#cf3f58"/></linearGradient><linearGradient id="lpB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0526a"/><stop offset=".55" stop-color="#f07f92"/><stop offset="1" stop-color="#c9405a"/></linearGradient></defs><path d="M5 31C20 23 33 8 42 9c4 .4 6 4 8 4s4-3.600 8-4c9-1 22 14 37 22-14 1-28 0-36 .6-4 .4-6 2.400-9 2.400s-5-2-9-2.400C33 31 19 32 5 31Z" fill="url(#lpA)"/><path d="M5 31c14 1 28 0 36 .6 4 .4 6 2.400 9 2.400s5-2 9-2.400C67 31 81 32 95 31 83 47 67 56 50 56S17 47 5 31Z" fill="url(#lpB)"/><path d="M5 31c14 1 28 0 36 .6 4 .4 6 2.400 9 2.400s5-2 9-2.400C67 31 81 32 95 31" fill="none" stroke="#7d1b30" stroke-width="2.600" stroke-linecap="round"/><path d="M34 44c10 4 22 4 32 0" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3.600" stroke-linecap="round"/></svg>';
/* personal games, built for specific patients.
   Daniela ticks in the therapist screen which patient sees each game (saved in assign.js).
   kind: how the game plays.
   farm = a farm scene (farm.js, Gemini art): each time the child says the sentence, one more piece of the current
          animal's house flies from the pile of materials (reps times per animal, rounds animals per game);
          at the end a little girl comes and cheers.
          words: two open syllables (פָּרָה), one closed syllable (סוּס) or a closed last syllable (נָמֵר).
   plane = an airplane (rbox.js, Gemini art): the child taps an item and says "<word> <tail>" reps times; the item
          flies into a window; when all windows are full the plane takes off (rounds items per game, max 5 windows).
   mbox = a magic box (rbox.js, Gemini art): the child taps an item, says the word (reps times) and the item flies
          into the box; when all items are in, the box bursts open. */
window.MY_GAMES=[
 {id:'bubbles-seq',icon:'🫧',name:'עושים בועות סבון',sub:'מסדרים את התמונות ומספרים: עכשיו... עכשיו... ובסוף...',kind:'photoseq',ico:'🫧',
  title:'מה עושים קודם?',end:'🫧 יש לנו בועות סבון! 🎉',rain:['🫧','🎉','⭐','🫧'],hints:['עכשיו...','עכשיו...','עכשיו...','עכשיו...','עכשיו...','עכשיו בסוף...'],
  items:[['bub1','עכשיו עושים בועות סבון'],['bub2','עכשיו מכניסים את המקל בשביל שיהיו לנו בועות סבון'],['bub3','עכשיו מסובבים את המקל בשביל בועות הסבון'],
   ['bub4','עכשיו מוציאים את המקל בשביל לעשות בועות סבון'],['bub5','עכשיו לוחצים בשביל לעשות בועות סבון'],['bub6','עכשיו בסוף – יש לנו בועות סבון!']]},
 {id:'house-l',icon:'🏠',name:'בונים בית ל...',sub:'משפט עם ל',kind:'farm',
  frame:'אני בונה בית ל..',reps:5,rounds:4,
  items:[['פרה','cow'],['סוס','horse'],['נמר','tiger'],['פיל','elephant'],['גמל','camel'],['כלב','dog']]},
 {id:'mbox-ri',icon:'✈️',name:'טסים באווירון',sub:'רִ (ר עם חיריק) + באווירון',kind:'plane',reps:2,rounds:5,tail:'בָּאֲוִירוֹן',
  items:[['רִימוֹן','pomegranate'],['רִיבָּה','jam'],['רִיבּוּעַ','square'],['רִצְפָּה','tile'],['רִיקִי','bunny'],['רִיבִי','teddy'],['רִיצְ׳רְץ׳','zipper'],['רִיטָה','kitten'],['רִינִי','penguin']]}
,
 {id:'kim-yi',icon:'🏠',name:'קִים! בואו הביתה',sub:'אידיש: ...קים (בוא)',kind:'come',
  items:[['אוטו','🚗','אוֹטוֹ'],['טאטי','👨','טַאטִי','tati'],['מאמי','👩','מַאמִי'],['מו מו','🐄','מוּ מוּ'],['מה מה','🐑','מֶה מֶה'],['קו קו','🐔','קוּ קוּ'],['לאלי','👶','לָאלִי']]},
 {id:'space',icon:'📦',name:'איפה זה?',sub:'על, מתחת, בין, מאחורי, בתוך',kind:'space',rounds:8,
  items:[['הכלב','🐕'],['החתול','🐈'],['הכדור','⚽'],['הדובי','🧸'],['הארנב','🐇']]},
 {id:'d-adult',icon:'🗣️',name:'ד – תרגול למבוגרים',sub:'מ־נ ו־ל אל ד, שמות עם ד ועם ת / ט',kind:'dadult',items:[]},
 {id:'syl-speech',icon:'🔵',name:'דיבור בצלילים',sub:'כרטיסיות תמונה: הברה אחר הברה',kind:'sylspeech',items:[]},
 {id:'vowel-ae',icon:'✋',name:'תנועות A ו-E',sub:'יד עצור = A · קערה הפוכה = E',kind:'vowelhand',items:[]},
 {id:'sh-practice',sec:'🏆 משחקי ש לאלופים',icon:'🚀',name:'תרגול ש',sub:'משפטים ארוכים ומתארים ומספרים, עם הורדת הקלטות',kind:'shpractice',items:[]},
 {id:'sh-police',sec:'🏆 משחקי ש לאלופים',icon:'🚓',name:'השוטר והגנבים עם ש',sub:'השוטר תפס את הגנב שמחזיק עוגה · מנורה · שעון · גיטרה…',kind:'polsh',items:[]},
 /* one game of the stage ש עם ס, alone: without the stages before it and without the other games of the stage */
 {id:'sh-rhymes',sec:'🏆 משחקי ש לאלופים',icon:'🎶',name:'חרוזים של ס ו־ש',sub:'מוצאים זוגות ואומרים את שתי המילים: סיר – שיר',kind:'direct',snd:'sh',stage:'shs',act:'shmin',items:[]},
 {id:'tk-words',icon:'🦜',name:'ט-כּ ו־ד-ג במילה אחת',sub:'תוכי · קטר · כתר · קטן · גדול · דגים · דג – מילה אחת, ואחר כך משפט קצר: תוכי עף למעלה',kind:'tk',items:[]},
 {id:'tk-crown',icon:'👑',name:'מי לקח את הכתר? (ט-כּ)',sub:'ט-כּ ו־ד-ג, רמה גבוהה יותר: סיפור ארוך עם משפטים – תוכי מתחבא מאחורי עץ · קטר נוסע מהר',kind:'tkstory',items:[]},
 {id:'ts-police',sec:'🌟 משחקי צ מיוחדים',icon:'🚓',name:'השוטר והגנבים עם צ',sub:'משפטי חזרה: הגנב מציץ מהצד · הכלב רוצה לרוץ · הגנב לא רוצה להיכנס, אבל הוא צריך!',kind:'polts',items:[]},
 {id:'ts-crown',sec:'🌟 משחקי צ מיוחדים',icon:'👑',name:'מי לקח את הכתר? (צ)',sub:'הסיפור עם הדובים והתוכי, במשפטים עם צ: התוכי מציץ מהעץ · הדג מצא אוצר',kind:'tkstory',snd:'ts',items:[]},
 {id:'ts-s-words',sec:'🌟 משחקי צ מיוחדים',icon:'🚂',name:'מילים עם צ ומילים עם ס',sub:'אומרים מילים: ציפור · סוס · וזוגות דומים: סב – צב',kind:'tss',say:1,items:[]},
 {id:'cam-nose',icon:window.LIPS_SVG,name:'משחקי פה סגור עם מצלמה',sub:'5 משחקים: תוכי · מכונית מרוץ · ארנב על רכבת · דג · חללית. הפה נפתח – הכול נעצר',kind:'camnose',items:[]},
 /* a daily programme: the exercises come in order; block = after how many training days the place of the sound changes */
 {id:'plan-1',sec:'@ZLU5-HGJR',icon:'🧩',name:'האימון היומי',sub:'פה סגור ונשימה מהאף · משפטים עם ר · מילים שמתחילות ב־ל',kind:'plan',block:5,items:[],steps:[
  {k:'cam',mins:3,icon:window.LIPS_SVG,name:'נושמים מהאף',sub:'הפה סגור'},
  {k:'pz',icon:'ר',name:'משפטים עם ר',n:2,rot:[['ר בסוף מילה',['gur','magic','pl-birds','pl-donkey','pl-light','pl-climb']],['ר בתחילת מילה',['roni','robot','run','pl-rocket']],['ר באמצע מילה',['pl-soup','pl-boat','pl-bunny','pl-green']]]},
  {k:'pz',icon:'ל',name:'מילים עם ל',n:2,rot:[['ל בתחילת מילה',['pl-whale','pl-clown','pl-lizard','pl-lego']]]}]},
 {id:'sfr-1',sec:'@ZLU5-HGJR',icon:'📒',name:'ספרון ההכללה',sub:'נוסיף בכל שבוע 2 מילים קבוע! · ובכל דף הפתעה',kind:'sfr',know:['אוראו','ברוך'],words:['בריף','אפרת','שירו\'ש','אריאל'],items:[]},
 {id:'sfr-2',sec:'@SNL8-4ECV',icon:'📒',name:'ספרון ההכללה',sub:'נוסיף בכל שבוע 2 מילים קבוע! · ובכל דף הפתעה',kind:'sfr',boy:'sfr-boy2.png',hi:'רכק',know:['שוקו','כן'],words:['רוצה','תודה רבה'],items:[]},
 {id:'rk-tiger',sec:'@SNL8-4ECV',icon:'🐯',name:'נמי הנמר תופס גנבים',sub:'ר בתחילת מילה, ק / ג בסוף מילה: רובוט · רימון · תיק · דג – ומשפטים: רימון מתוק · נמי רץ!',kind:'polrk',items:[]},
 {id:'r-police',icon:'🚓',name:'השוטר והגנבים עם ר',sub:'כלב משטרה רץ אחרי הגנב · אני רוצה יותר מהר! · הגנב רוצה לברוח!',kind:'polr',items:[]},
 {id:'yr-words',icon:'🟢',name:'י+ר: ירוק, יורה, ירושלים',sub:'משפטים קצרים וחוזרים במשחקים כיפיים',kind:'yrwords',items:[]},
 {id:'r-special',icon:'🩺',name:'תרגול ספציפי עבור ר',sub:'הרופאה מרפאה · הדובי אוכל רק · האופנוע צריך · זהירות!',kind:'rspecial',items:[]},
 /* the folder "מילים לפי מורכבות הברה" on the home screen (fold:'syl'), not under the personal games. sub2: coda = קודה אמצעית, clu = צרורות. pz = the game in PZ (index.html) */
 {id:'sg-box',fold:'syl',sub2:'two',icon:'📦',name:'אורזים בקופסה',kind:'sylg',sg:'box',items:[]},
 {id:'sg-park',fold:'syl',sub2:'coda',icon:'🎠',name:'הדובי בונה גן שעשועים',kind:'sylg',sg:'park',items:[]},
 {id:'sg-lamp',fold:'syl',sub2:'clu',icon:'🔦',name:'הפנס של השוטר',kind:'sylg',sg:'lamp',items:[]},
 {id:'pz-mush',fold:'syl',sub2:'coda',icon:'🍄',name:'קוטפים פטריות ביער',kind:'pzone',pz:'mush',items:[]},
 {id:'pz-brush',fold:'syl',sub2:'coda',icon:'🪥',name:'מצחצחים שיניים לתנין',kind:'pzone',pz:'brush',items:[]},
 {id:'pz-rain',fold:'syl',sub2:'coda',icon:'☂️',name:'יורד גשם!',kind:'pzone',pz:'rain',items:[]},
 {id:'pz-salad',fold:'syl',sub2:'coda',icon:'🥗',name:'מכינים סלט',kind:'pzone',pz:'salad',items:[]},
 {id:'pz-butter',fold:'syl',sub2:'coda',icon:'🦋',name:'פרפרים בגינה',kind:'pzone',pz:'butter',items:[]},
 {id:'pz-soup',fold:'syl',sub2:'clu',icon:'🍲',name:'מרק של בריאות',kind:'pzone',pz:'soup',items:[]},
 {id:'pz-shake',fold:'syl',sub2:'clu',icon:'🥤',name:'שייק פירות',kind:'pzone',pz:'shake',items:[]},
 {id:'pz-bee',fold:'syl',sub2:'clu',icon:'🐝',name:'הדבורה והפרחים',kind:'pzone',pz:'bee',items:[]},
 {id:'pz-ice',fold:'syl',sub2:'clu',icon:'🍦',name:'מגדל גלידה',kind:'pzone',pz:'ice',items:[]},
 {id:'pz-squirrel',fold:'syl',sub2:'clu',icon:'🐿️',name:'הסנאי אוסף בלוטים',kind:'pzone',pz:'squirrel',items:[]},
 {id:'pz-night',fold:'syl',sub2:'clu',icon:'🌙',name:'לילה טוב',kind:'pzone',pz:'night',items:[]},
 {id:'r-final',icon:'🔚',name:'ר בסוף מילה – משפטים',sub:'הגמד אומר · מדליקים אור · ההר · הציפורים · החמור · רק',kind:'rfinal',items:[]},
 {id:'r-gur',icon:'🐶',name:'הגור חופר בור',sub:'סיפור עם כמה מילים שנגמרות ב־ר: הגור חופר בור · חבר עוזר · הגור סוגר את הבור',kind:'gur',items:[]},
  {id:'r-kpt',icon:'🧵',name:'חסר כפתור!',sub:'סיפור עם כמה מילים שנגמרות ב־ר: התופר סוגר את החור · התופר סוגר את הכפ-תור · העכבר מחזיר כפ-תור',kind:'kpt',items:[]},
 {id:'r-start',icon:'🔝',name:'ר בתחילת מילה – משפטים',sub:'רוני רוצה רימון · רצים · רובוטים · רקטה',kind:'rstart',items:[]},
 {id:'zohar',icon:'✨',name:'זוהרות ומהירות',sub:'מרוץ המכוניות הזוהרות · מדוזות זוהרות',kind:'zohar',items:[]},
 {id:'choc-seq',icon:'🍫',name:'מכינים כפתורי שוקולד',sub:'מסדרים את התמונות ומספרים: בהתחלה... ואז... בסוף...',kind:'photoseq',
  title:'מה עושים קודם?',end:'🍫 כפתורי השוקולד מוכנים! בתיאבון! 🎉',rain:['🍫','🎉','⭐','🍬'],
  items:[['choc1','בהתחלה צריך להכניס ריבוע שוקולד לשקית'],['choc2','ואז צריך לשים את השקית בכוס עם מים חמים'],['choc3','ואז צריך לגזור פינה קטנה בשקית'],
   ['choc4','ואז צריך ללחוץ על השקית ולעשות כפתורי שוקולד'],['choc5','ואז צריך לפזר סוכריות צבעוניות'],['choc6','ואז צריך לשים את הכפתורים במקרר'],
   ['choc7','ואז צריך להוריד את הכפתורים מהנייר ולשים בשקית'],['choc8','בסוף כפתורי השוקולד מוכנים!']]},
 {id:'ts-s',icon:'🐢',name:'צ או ס?',sub:'אבחנה וזוגות מינימליים (סָב – צָב) · משפטים עם צ ו־ס ביחד',kind:'tss',items:[]},
 {id:'nikud',icon:'📖',name:'קוראים אות עם ניקוד',sub:'אות עם צירה · וגם צירה וסגול מול קמץ ופתח',kind:'nikud',items:[]},
 {id:'chr-words',icon:'⬅️',name:'ח+ר: אחורה, מוכרת, חמורים',sub:'לך אחורה · מי אחרון? · סופרים חמורים · המוכרת · מה ברחוב?',kind:'chrwords',items:[]}
];
/* the headings of the personal games, in this order. A game that is not in the list goes under "עוד משחקים אישיים".
   Games of one patient (sec '@code') always stay in their own group, at the top. */
window.MG_SECS=[
 ['🔤 משחקי ר מיוחדים',['r-start','r-final','r-gur','r-kpt','r-police','r-special','mbox-ri','yr-words','chr-words','zohar']],
 ['🏆 משחקי ש לאלופים',['sh-practice','sh-police','sh-rhymes']],
 ['🌟 משחקי צ מיוחדים',['ts-s-words','ts-s','ts-police','ts-crown']],
 ['🦜 משחקים עם ט-כּ ו־ד-ג',['tk-words','tk-crown']],
 ['🏠 משחקים עם ל',['house-l']],
 ['🗣️ תרגול ד',['d-adult']],
 ['✋ תנועות וניקוד',['vowel-ae','nikud']],
 ['🖼️ מסדרים תמונות ומספרים',['bubbles-seq','choc-seq']],
 ['💬 שפה ומילים',['space','kim-yi']],
 ['🔵 דיבור בצלילים',['syl-speech']],
 ['👄 פה סגור',['cam-nose']]];
MG_SECS.forEach(([h,ids],i)=>ids.forEach((id,k)=>{const g=MY_GAMES.find(x=>x.id===id);if(g){if(!g.sec||g.sec[0]!=='@')g.sec=h;g.ord=i*100+k}}));
