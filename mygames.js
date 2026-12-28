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
 {id:'tk-words',icon:'🦜',name:'ט-כּ ו־ד-ג במילה אחת',sub:'תוכי · קטר · כתר · קטן · גדול · דגים · דג – מילה אחת, ואחר כך משפט קצר: תוכי עף למעלה',kind:'tk',items:[]},
 {id:'tk-crown',icon:'👑',name:'מי לקח את הכתר? (ט-כּ)',sub:'ט-כּ ו־ד-ג, רמה גבוהה יותר: סיפור ארוך עם משפטים – תוכי מתחבא מאחורי עץ · קטר נוסע מהר',kind:'tkstory',items:[]},
 {id:'ts-police',sec:'🌟 משחקי צ מיוחדים',icon:'🚓',name:'השוטר והגנבים עם צ',sub:'משפטי חזרה: הגנב מציץ מהצד · הכלב רוצה לרוץ · הגנב לא רוצה להיכנס, אבל הוא צריך!',kind:'polts',items:[]},
 {id:'ts-crown',sec:'🌟 משחקי צ מיוחדים',icon:'👑',name:'מי לקח את הכתר? (צ)',sub:'הסיפור עם הדובים והתוכי, במשפטים עם צ: התוכי מציץ מהעץ · הדג מצא אוצר',kind:'tkstory',snd:'ts',items:[]},
 {id:'ts-s-words',sec:'🌟 משחקי צ מיוחדים',icon:'🚂',name:'מילים עם צ ומילים עם ס',sub:'אומרים מילים: ציפור · סוס · וזוגות דומים: סב – צב',kind:'tss',say:1,items:[]},
 {id:'cam-nose',icon:'👃',name:'התוכי מחזיר את הכתר',sub:'משחק מצלמה: פה סגור ונשימה מהאף – התוכי עף. הפה נפתח – הכול נעצר',kind:'camnose',items:[]},
 /* a daily programme: the exercises come in order; block = after how many training days the place of the sound changes */
 {id:'plan-1',icon:'🧩',name:'האימון היומי',sub:'פה סגור ונשימה מהאף · משפטים עם ר · מילים שמתחילות ב־ל',kind:'plan',block:5,items:[],steps:[
  {k:'cam',mins:3,icon:'👃',name:'נושמים מהאף',sub:'הפה סגור – והתוכי עף'},
  {k:'pz',icon:'ר',name:'משפטים עם ר',n:2,rot:[['ר בסוף מילה',['pl-birds','magic','donkey','light','climb']],['ר בתחילת מילה',['roni','robot','run','rocket']],['ר באמצע מילה',['pl-soup','pl-boat','pl-bunny','pl-green']]]},
  {k:'pz',icon:'ל',name:'מילים עם ל',n:2,rot:[['ל בתחילת מילה',['pl-whale','pl-clown','pl-lizard','pl-lego']]]}]},
 {id:'r-police',icon:'🚓',name:'השוטר והגנבים עם ר',sub:'כלב משטרה רץ אחרי הגנב · אני רוצה יותר מהר! · הגנב רוצה לברוח!',kind:'polr',items:[]},
 {id:'yr-words',icon:'🟢',name:'י+ר: ירוק, יורה, ירושלים',sub:'משפטים קצרים וחוזרים במשחקים כיפיים',kind:'yrwords',items:[]},
 {id:'r-special',icon:'🩺',name:'תרגול ספציפי עבור ר',sub:'הרופאה מרפאה · הדובי אוכל רק · האופנוע צריך · זהירות!',kind:'rspecial',items:[]},
 {id:'prosody',icon:'🧩',name:'מילים במורכבות פרוזודית',sub:'קודה אמצעית (פִּטְ·רִיָּה) · צרורות (כְּרוּב)',kind:'prosody',items:[]},
 {id:'r-final',icon:'🔚',name:'ר בסוף מילה – משפטים',sub:'הקוסם אומר · מדליקים אור · ההר · הציפורים · החמור · רק',kind:'rfinal',items:[]},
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
