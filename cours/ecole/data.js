/* Anglais scolaire : primaire (CP1 à CM2) et collège (6e…). Leçons modèles. */
window.ECOLE={
classes:[
 {id:'cp1',nom:'CP1',cycle:'Primaire',titre:'My First English',desc:'Les premiers mots d\'anglais, avec des images, des jeux et une chanson.'},
 {id:'cp2',nom:'CP2',cycle:'Primaire',titre:'I Can Say It',desc:'Bientôt disponible'},
 {id:'ce1',nom:'CE1',cycle:'Primaire',titre:'Read & Speak',desc:'Bientôt disponible'},
 {id:'ce2',nom:'CE2',cycle:'Primaire',titre:'My World',desc:'Bientôt disponible'},
 {id:'cm1',nom:'CM1',cycle:'Primaire',titre:'Little Dialogues',desc:'Bientôt disponible'},
 {id:'cm2',nom:'CM2',cycle:'Primaire',titre:'Ready for 6e',desc:'Bientôt disponible'},
 {id:'6e',nom:'6e',cycle:'Collège',titre:'Win in 6e',desc:'Le programme de 6e, leçon par leçon : vocabulaire, grammaire, exercices corrigés et oral.'}
],
units:{
 cp1:[{t:'At School',fr:'À l\'école',e:'🏫',lessons:['cp1_u1_l1']}],
 '6e':[{t:'At School',fr:'À l\'école',e:'🏫',lessons:['6e_u1_l1']}]
},
lessons:{

/* ===================== CP1 · Unité 1 · Leçon 1 ===================== */
cp1_u1_l1:{type:'kid',titre:'Hello, Teacher!',fr:'Bonjour, Maîtresse !',
 parent:'Aujourd\'hui, votre enfant apprend à dire bonjour et au revoir en anglais, et ses premiers mots de l\'école. Asseyez-vous avec lui 10 minutes : lisez la prononciation à voix haute, il répète après vous.',
 mots:[
  {en:'Hello',fr:'Bonjour / Salut',e:'👋',p:'hèlo'},
  {en:'Goodbye',fr:'Au revoir',e:'🙋',p:'goud-baï'},
  {en:'teacher',fr:'le maître, la maîtresse',e:'👩‍🏫',p:'titcheur'},
  {en:'boy',fr:'un garçon',e:'👦',p:'boï'},
  {en:'girl',fr:'une fille',e:'👧',p:'geurl'},
  {en:'school',fr:'l\'école',e:'🏫',p:'skoul'}
 ],
 histoire:{titre:'Tom goes to school',fr:'Tom va à l\'école',lignes:[
  ['🏫','Tom: Hello, teacher!','Tom : Bonjour, maîtresse !'],
  ['👩‍🏫','Teacher: Hello, Tom!','La maîtresse : Bonjour, Tom !'],
  ['👧','Tom: Hello, Lily!','Tom : Salut, Lily !'],
  ['👦','Lily: Hello, Tom!','Lily : Salut, Tom !'],
  ['🙋','Tom and Lily: Goodbye, teacher!','Tom et Lily : Au revoir, maîtresse !']
 ]},
 jeu:[
  {q:'boy',o:['👦','👧','🏫'],a:'👦'},
  {q:'girl',o:['👩‍🏫','👧','👋'],a:'👧'},
  {q:'school',o:['🏫','👦','🙋'],a:'🏫'},
  {q:'teacher',o:['👧','👩‍🏫','🏫'],a:'👩‍🏫'},
  {q:'Hello',o:['👋','🏫','👦'],a:'👋'},
  {q:'Goodbye',o:['👩‍🏫','👧','🙋'],a:'🙋'}
 ],
 dire:[
  {en:'Hello!',p:'hèlo'},
  {en:'Goodbye!',p:'goud-baï'},
  {en:'Hello, teacher!',p:'hèlo, titcheur'}
 ],
 chanson:{titre:'The Hello Song',fr:'La chanson du bonjour',air:'À chanter sur l\'air de « Frère Jacques ».',lignes:[
  'Hello, teacher! Hello, teacher!',
  'Hello, boys! Hello, girls!',
  'Welcome to our school, welcome to our school!',
  'Goodbye, friends! Goodbye, friends!'
 ]},
 retiens:['👋 Hello = Bonjour','🙋 Goodbye = Au revoir','👦 boy = garçon · 👧 girl = fille','👩‍🏫 teacher = maître / maîtresse · 🏫 school = école'],
 maison:'À la maison cette semaine : chaque matin, dites « Hello! » à votre enfant, et chaque soir « Goodbye! » quand il va au lit. Il doit vous répondre en anglais.'
},

/* ===================== 6e · Unité 1 · Leçon 1 ===================== */
'6e_u1_l1':{type:'college',titre:'Nice to meet you!',fr:'Enchanté(e) !',skill:'SPEAKING',
 contexte:'C\'est la rentrée dans un collège de Londres. Pendant la récréation, Emma rencontre un nouvel élève de 6e. Ils se saluent et se présentent pour mieux faire connaissance.',
 bon:{vocab:'Les salutations (greetings)',fonctions:['Saluer, se présenter, prendre congé','Présenter quelqu\'un','Les pronoms sujets et les adjectifs possessifs','Le présent simple de « to be »']},
 dico:[['also','aussi','ol-so'],['friend','ami(e)','frènd'],['new','nouveau','niou'],['from','de (origine)','from'],['classmate','camarade de classe','klass-mèït'],['neighbour','voisin(e)','neï-beur'],['pupil','élève','piou-pil'],['too','aussi (en fin de phrase)','tou']],
 sessions:[
  {titre:'Session 1 · Saluer et se présenter',
   cartes:{vocab:[['🌅','Good morning','Bonjour (le matin)','goud mor-nign'],['☀️','Good afternoon','Bonjour (l\'après-midi)','goud af-teur-noun'],['🌆','Good evening','Bonsoir','goud iv-nign'],['🌙','Good night','Bonne nuit','goud naït'],['👋','Hi! / Hello!','Salut !','haï / hèlo'],['🙋','Goodbye!','Au revoir !','goud-baï'],['🤝','Nice to meet you!','Enchanté(e) !','naïss tou mit you'],['📅','See you tomorrow!','À demain !','si you tou-mo-ro'],['⏳','See you soon!','À bientôt !','si you soun']],
    struct:[['❓','What\'s your name?','Comment t\'appelles-tu ?','wots yor néïm'],['🙂','My name\'s Emma.','Je m\'appelle Emma.','maï néïmz è-ma'],['😊','How are you?','Comment vas-tu ?','haou ar you'],['👍','I\'m fine, thank you.','Je vais bien, merci.','aïm faïn, thènk you']]},
   explore:[
    {k:'table',titre:'Quel bonjour selon l\'heure ?',tete:['Moment de la journée','Heures','On dit'],lignes:[['the morning (le matin)','6 h – 12 h','Good morning (goud mor-nign)'],['the afternoon (l\'après-midi)','12 h – 18 h','Good afternoon (goud af-teur-noun)'],['the evening (le soir)','18 h – minuit','Good evening (goud iv-nign)'],['pour aller dormir','la nuit','Good night (goud naït)']],note:'Entre amis, on dit simplement <b>Hi!</b> (haï) ou <b>Hello!</b> (hèlo).'},
    {k:'dialogue',titre:'Listen and repeat · Écoutez et répétez',lignes:[['Emma','Good morning!'],['Jack','Good morning. How are you?'],['Emma','I\'m fine, thank you. And you?'],['Jack','I\'m well, thanks. What\'s your name?'],['Emma','My name is Emma. And you?'],['Jack','My name\'s Jack.'],['Emma','Nice to meet you, Jack!'],['Jack','Nice to meet you, too!'],['Emma','Goodbye, Jack! See you tomorrow!']]},
    {k:'table',titre:'Le présent simple de « to be » (être)',tete:['Forme pleine','Forme contractée','Sens'],lignes:[['I am','I\'m','je suis'],['You are','You\'re','tu es'],['He is / She is / It is','He\'s / She\'s / It\'s','il est / elle est'],['We are','We\'re','nous sommes'],['You are','You\'re','vous êtes'],['They are','They\'re','ils / elles sont']]}
   ],
   pratique:[
    {k:'qcm',c:'Quelle salutation correspond à l\'heure ?',items:[{q:'🕗 08:00',o:['Good morning','Good afternoon','Good evening'],a:'Good morning'},{q:'🕒 15:30',o:['Good evening','Good afternoon','Good night'],a:'Good afternoon'},{q:'🕣 20:30',o:['Good morning','Good evening','Good afternoon'],a:'Good evening'},{q:'🛏️ 22:00, je vais au lit',o:['Good night','Good morning','Hello'],a:'Good night'}]},
    {k:'trou',c:'Complétez le dialogue.',texte:'Lucy: Good afternoon.\nBen: [1]\nLucy: What\'s your name?\nBen: [2] And you?\nLucy: My name\'s Lucy.\nBen: [3]\nLucy: Nice to meet you, too.',trous:[{o:['Good afternoon.','Good night.','Goodbye.'],a:'Good afternoon.'},{o:['My name\'s Ben.','I\'m fine.','See you soon.'],a:'My name\'s Ben.'},{o:['Nice to meet you!','Good evening!','I am a pupil.'],a:'Nice to meet you!'}]}
   ],
   maison:[
    {k:'mot',c:'Complétez les mots. Exemple : G _ _ D → GOOD',items:[{q:'H _ L L O',a:'HELLO'},{q:'G O O D B _ E',a:'GOODBYE'},{q:'M O R N _ N G',a:'MORNING'},{q:'E V E N I N _',a:'EVENING'}]}
   ],
   retiens:['Saluer : <b>Good morning / Good afternoon / Good evening / Hi / Hello</b>','Se présenter : <b>My name is Emma. / I\'m Emma.</b>','Prendre congé : <b>Goodbye! / See you tomorrow! / See you soon!</b>']
  },
  {titre:'Session 2 · Présenter quelqu\'un',
   cartes:{vocab:[['🧑‍🤝‍🧑','a friend','un(e) ami(e)','eu frènd'],['🏠','a neighbour','un(e) voisin(e)','eu neï-beur'],['🎒','a classmate','un(e) camarade de classe','eu klass-mèït'],['🌍','from','de (origine)','from'],['👨‍🏫','a teacher','un(e) professeur','eu ti-tcheur'],['🏫','a school','une école','eu skoul']],
    struct:[['👉','This is my friend.','Voici mon ami(e).','ziss iz maï frènd'],['👦','What\'s his name? — His name\'s Jack.','Comment s\'appelle-t-il ? — Il s\'appelle Jack.','wots hiz néïm ? hiz néïmz djak'],['👧','What\'s her name? — Her name\'s Lily.','Comment s\'appelle-t-elle ? — Elle s\'appelle Lily.','wots heur néïm ? heur néïmz li-li'],['🌍','Where are you from?','D\'où viens-tu ?','wèr ar you from'],['🏙️','I\'m from London.','Je viens de Londres.','aïm from leun-deun']]},
   explore:[
    {k:'mots',titre:'Look and repeat · Regardez et répétez',items:[['🤝','to shake hands','se serrer la main','tou chéïk hènds'],['🤗','to hug','faire un câlin','tou heug'],['👋','to wave','faire signe de la main','tou wéïv'],['🧑‍🎓','a pupil','un(e) élève','eu piou-pil'],['👦','a boy','un garçon','eu boï'],['👧','a girl','une fille','eu geurl']]},
    {k:'dialogue',titre:'Listen and repeat · Écoutez et répétez',lignes:[['Daniel','Hi, Sophie!'],['Sophie','Hi, Daniel.'],['Daniel','Where are you from?'],['Sophie','I\'m from Manchester.'],['Daniel','This is my neighbour. She\'s from Manchester, too.'],['Sophie','What\'s her name?'],['Daniel','Her name\'s Laura.'],['Sophie','Nice to meet you, Laura!'],['Laura','Nice to meet you, too.']]},
    {k:'table',titre:'Pronoms sujets et adjectifs possessifs',tete:['Pronom sujet','Possessif','Exemple'],lignes:[['I (je)','my (mon, ma)','My name is Emma.'],['You (tu)','your (ton, ta)','What\'s your name?'],['He (il)','his (son, sa — à lui)','His name is Jack.'],['She (elle)','her (son, sa — à elle)','Her name is Lily.'],['It (il, elle — chose / animal)','its','Its name is Max.'],['We (nous)','our (notre)','Our school is big.'],['You (vous)','your (votre)','Your teacher is kind.'],['They (ils, elles)','their (leur)','Their names are Ben and Lucy.']]}
   ],
   pratique:[
    {k:'qcm',c:'Remplacez le mot souligné par le bon pronom.',items:[{q:'<u>Tom</u> is a pupil.',o:['He','She','It'],a:'He'},{q:'<u>Lily</u> is a girl.',o:['He','She','They'],a:'She'},{q:'<u>The pupils</u> are in class.',o:['We','It','They'],a:'They'},{q:'<u>Ben and I</u> speak English.',o:['We','They','You'],a:'We'},{q:'<u>The school</u> is big.',o:['He','It','She'],a:'It'}]},
    {k:'qcm',c:'Choisissez le bon possessif.',items:[{q:'This is Jack. ___ name is Jack.',o:['His','Her','My'],a:'His'},{q:'This is Sophie. ___ name is Sophie.',o:['His','Her','Their'],a:'Her'},{q:'I am Emma. ___ name is Emma.',o:['Your','My','Our'],a:'My'}]}
   ],
   maison:[
    {k:'trou',c:'Complétez avec am, is ou are.',texte:'My name is Emily. I [1] a pupil in a school in London. This [2] Harry. He is my classmate. We [3] in class 6A. Our teacher\'s name [4] Mrs Brown. She [5] very kind.',trous:[{o:['am','is','are'],a:'am'},{o:['am','is','are'],a:'is'},{o:['am','is','are'],a:'are'},{o:['am','is','are'],a:'is'},{o:['am','is','are'],a:'is'}]}
   ],
   retiens:['Présenter quelqu\'un : <b>This is my friend, Laura.</b>','Demander le nom : <b>What\'s his name? / What\'s her name?</b>','Demander l\'origine : <b>Where are you from? — I\'m from London.</b>']
  },
  {titre:'Session 3 · Communication activity',eval:true,
   situation:'Après vos premiers cours d\'anglais, vous rencontrez Ryan, un jeune Canadien en visite dans votre collège. Pour faire connaissance, vous engagez la conversation avec lui. Complétez votre conversation, puis dites-la à voix haute.',
   pratique:[
    {k:'trou',c:'Complétez la conversation avec Ryan.',texte:'Ryan: Good morning.\nYou: Good morning.\nRyan: How are you?\nYou: [1] And you?\nRyan: Fine, thanks.\nYou: [2]\nRyan: My name\'s Ryan. And you?\nYou: [3] Where are you from?\nRyan: [4] Canada.\nYou: Nice to meet you.\nRyan: [5]\nYou: [6]\nRyan: Goodbye and see you soon.',trous:[{o:['I\'m fine, thank you.','My name\'s Ryan.','Good night.'],a:'I\'m fine, thank you.'},{o:['What\'s your name?','Where is he from?','See you tomorrow.'],a:'What\'s your name?'},{o:['My name\'s … (votre prénom).','Her name is Lily.','I\'m from Canada.'],a:'My name\'s … (votre prénom).'},{o:['I\'m from','He is from','My name is'],a:'I\'m from'},{o:['Nice to meet you, too.','Good evening.','I am a pupil.'],a:'Nice to meet you, too.'},{o:['Goodbye, Ryan!','Hello, Ryan!','Good morning!'],a:'Goodbye, Ryan!'}]}
   ],
   dire:[{en:'Good morning! My name is … I am a pupil. Nice to meet you!',p:'goud mor-nign ! maï néïm iz … aï èm eu piou-pil. naïss tou mit you !',libre:true,cles:[['saluer','good morning|good afternoon|good evening|hello|hi'],['dire son nom','my name|i am|i\'m'],['dire qu\'on est élève','pupil|student'],['dire enchanté','nice to meet you']]}],
   retiens:['Je sais <b>saluer</b>, <b>me présenter</b>, <b>présenter quelqu\'un</b> et <b>dire au revoir</b>.','Je sais utiliser <b>I am / you are / he is / she is…</b> et <b>my / your / his / her…</b>']
  }
 ]
}
}};
