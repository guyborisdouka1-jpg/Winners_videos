/* Anglais scolaire : primaire (CP1 à CM2) et collège (6e…). Leçons modèles. */
window.ECOLE={
classes:[
 {id:'cp1',nom:'CP1',cycle:'Primaire',titre:'My First English',desc:'24 leçons : les premiers mots d\'anglais, avec des images, des jeux et des chansons.'},
 {id:'cp2',nom:'CP2',cycle:'Primaire',titre:'I Can Say It',desc:'Bientôt disponible'},
 {id:'ce1',nom:'CE1',cycle:'Primaire',titre:'Read & Speak',desc:'Bientôt disponible'},
 {id:'ce2',nom:'CE2',cycle:'Primaire',titre:'My World',desc:'Bientôt disponible'},
 {id:'cm1',nom:'CM1',cycle:'Primaire',titre:'Little Dialogues',desc:'Bientôt disponible'},
 {id:'cm2',nom:'CM2',cycle:'Primaire',titre:'Ready for 6e',desc:'Bientôt disponible'},
 {id:'6e',nom:'6e',cycle:'Collège',titre:'Win in 6e',desc:'24 leçons qui suivent le programme de 6e : vocabulaire, grammaire, exercices corrigés et oral.'}
],
units:{
 cp1:[{t:'At School',fr:'À l\'école',e:'🏫',lessons:['cp1_u1_l1','cp1_u1_l2','cp1_u1_l3']}],
 '6e':[{t:'At School',fr:'À l\'école',e:'🏫',lessons:['6e_u1_l1','6e_u1_l2','6e_u1_l3']}]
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
/* ===================== CP1 · Unité 1 · Leçon 2 ===================== */
,cp1_u1_l2:{type:'kid',titre:'My School Bag',fr:'Mon cartable',
 parent:'Aujourd\'hui, votre enfant apprend le nom des objets de son cartable. Pendant la leçon, sortez son vrai cartable : il montre chaque objet en disant le mot anglais.',
 mots:[
  {en:'bag',fr:'le cartable, le sac',e:'🎒',p:'bag'},
  {en:'book',fr:'le livre',e:'📕',p:'bouk'},
  {en:'pen',fr:'le stylo',e:'🖊️',p:'pènn'},
  {en:'pencil',fr:'le crayon',e:'✏️',p:'pèn-sil'},
  {en:'ruler',fr:'la règle',e:'📏',p:'rou-leur'},
  {en:'eraser',fr:'la gomme',e:'🧽',p:'i-réï-zeur'}
 ],
 histoire:{titre:'Lily\'s school bag',fr:'Le cartable de Lily',lignes:[
  ['🎒','Lily: My bag!','Lily : Mon cartable !'],
  ['📕','Lily: A book!','Lily : Un livre !'],
  ['🖊️','Tom: A pen!','Tom : Un stylo !'],
  ['✏️','Lily: A pencil!','Lily : Un crayon !'],
  ['📏','Tom: A ruler and an eraser!','Tom : Une règle et une gomme !']
 ]},
 jeu:[
  {q:'bag',o:['🎒','📕','✏️'],a:'🎒'},
  {q:'book',o:['📏','📕','🖊️'],a:'📕'},
  {q:'pen',o:['🖊️','🧽','🎒'],a:'🖊️'},
  {q:'pencil',o:['📕','✏️','📏'],a:'✏️'},
  {q:'ruler',o:['📏','🖊️','🧽'],a:'📏'},
  {q:'eraser',o:['🎒','🧽','✏️'],a:'🧽'}
 ],
 dire:[
  {en:'My bag!',p:'maï bag'},
  {en:'A book!',p:'eu bouk'},
  {en:'A pen and a pencil!',p:'eu pènn ènd eu pèn-sil'}
 ],
 chanson:{titre:'The School Bag Song',fr:'La chanson du cartable',air:'À chanter sur l\'air de « Au clair de la lune ».',lignes:[
  'In my bag, my bag, I have a book,',
  'In my bag, my bag, come and have a look!',
  'A pen, a pencil, a ruler too,',
  'An eraser, an eraser, for me and you!'
 ]},
 retiens:['🎒 bag = cartable · 📕 book = livre','🖊️ pen = stylo · ✏️ pencil = crayon','📏 ruler = règle · 🧽 eraser = gomme'],
 maison:'À la maison cette semaine : avant l\'école, faites le cartable ensemble en anglais. Vous dites « Book! », votre enfant met le livre dans le sac.'
}

/* ===================== CP1 · Unité 1 · Leçon 3 ===================== */
,cp1_u1_l3:{type:'kid',titre:'One, Two, Three!',fr:'Un, deux, trois !',
 parent:'Aujourd\'hui, votre enfant apprend à compter de 1 à 6 en anglais. Comptez avec lui sur ses doigts, puis avec ses crayons.',
 mots:[
  {en:'one',fr:'un (1)',e:'1️⃣',p:'wann'},
  {en:'two',fr:'deux (2)',e:'2️⃣',p:'tou'},
  {en:'three',fr:'trois (3)',e:'3️⃣',p:'zri'},
  {en:'four',fr:'quatre (4)',e:'4️⃣',p:'for'},
  {en:'five',fr:'cinq (5)',e:'5️⃣',p:'faïv'},
  {en:'six',fr:'six (6)',e:'6️⃣',p:'siks'}
 ],
 histoire:{titre:'Count with Tom',fr:'Compte avec Tom',lignes:[
  ['✏️','Tom: One pencil.','Tom : Un crayon.'],
  ['📕📕','Lily: Two books.','Lily : Deux livres.'],
  ['🖊️🖊️🖊️','Tom: Three pens.','Tom : Trois stylos.'],
  ['📏📏📏📏','Lily: Four rulers.','Lily : Quatre règles.'],
  ['🖐️','Tom and Lily: One, two, three, four, five!','Tom et Lily : Un, deux, trois, quatre, cinq !']
 ]},
 jeu:[
  {q:'one',o:['1️⃣','3️⃣','5️⃣'],a:'1️⃣'},
  {q:'two',o:['6️⃣','2️⃣','4️⃣'],a:'2️⃣'},
  {q:'three',o:['3️⃣','1️⃣','6️⃣'],a:'3️⃣'},
  {q:'four',o:['2️⃣','5️⃣','4️⃣'],a:'4️⃣'},
  {q:'five',o:['5️⃣','3️⃣','1️⃣'],a:'5️⃣'},
  {q:'six',o:['4️⃣','6️⃣','2️⃣'],a:'6️⃣'}
 ],
 dire:[
  {en:'One, two, three!',p:'wann, tou, zri'},
  {en:'Four, five, six!',p:'for, faïv, siks'},
  {en:'Two pencils!',p:'tou pèn-silz'}
 ],
 chanson:{titre:'The Counting Song',fr:'La chanson pour compter',air:'À chanter en tapant dans les mains à chaque chiffre.',lignes:[
  'One, two, three, clap with me!',
  'Four, five, six, pick up sticks!',
  'One, two, three, four, five, six,',
  'Counting is fun, now we are done!'
 ]},
 retiens:['1️⃣ one · 2️⃣ two · 3️⃣ three','4️⃣ four · 5️⃣ five · 6️⃣ six','✏️✏️ two pencils : avec plusieurs objets, on ajoute un « s »'],
 maison:'À la maison cette semaine : comptez en anglais les marches de l\'escalier, les assiettes sur la table ou les crayons de sa trousse.'
}

/* ===================== 6e · Unité 1 · Leçon 2 ===================== */
,'6e_u1_l2':{type:'college',titre:'I describe my classroom',fr:'Je décris ma classe',skill:'SPEAKING',
 contexte:'Le professeur d\'anglais demande aux élèves de 6e de présenter leur salle de classe à un correspondant anglais, Oliver, qui la découvre en appel vidéo. Les élèves montrent et nomment les objets de la classe.',
 bon:{vocab:'Les objets de la classe (classroom objects)',fonctions:['Parler des objets de la classe','Montrer des choses et des personnes : this, that, these, those','Demander « Qu\'est-ce que c\'est ? » et répondre','Le singulier et le pluriel des noms']},
 dico:[['classroom','salle de classe','klass-roum'],['desk','table-banc, bureau','dèsk'],['chair','chaise','tchèr'],['blackboard','tableau noir','blak-bord'],['chalk','craie','tchok'],['window','fenêtre','win-do'],['door','porte','dor'],['to show','montrer','tou cho']],
 sessions:[
  {titre:'Session 1 · Les objets de la classe',
   cartes:{vocab:[['🪑','a chair','une chaise','eu tchèr'],['🖥️','a desk','une table, un bureau','eu dèsk'],['⬛','a blackboard','un tableau noir','eu blak-bord'],['🖍️','a piece of chalk','un morceau de craie','eu piss ov tchok'],['🚪','a door','une porte','eu dor'],['🪟','a window','une fenêtre','eu win-do'],['📕','a book','un livre','eu bouk'],['🎒','a school bag','un cartable','eu skoul bag']],
    struct:[['❓','What is this?','Qu\'est-ce que c\'est ? (proche)','wot iz ziss'],['👉','It\'s a chair.','C\'est une chaise.','its eu tchèr'],['❓','What are these?','Qu\'est-ce que c\'est ? (pluriel)','wot ar ziz'],['👉','They\'re books.','Ce sont des livres.','zèr bouks']]},
   explore:[
    {k:'dialogue',titre:'Listen and repeat · Écoutez et répétez',lignes:[['Oliver','Hello! What is this?'],['Grace','It\'s a desk.'],['Oliver','And what is that?'],['Grace','That\'s the blackboard.'],['Oliver','What are these?'],['Grace','They\'re chairs.'],['Oliver','Your classroom is very nice!'],['Grace','Thank you, Oliver!']]},
    {k:'table',titre:'Un ou plusieurs : le pluriel',tete:['Singulier (1)','Pluriel (2 et plus)','Règle'],lignes:[['a book','books','on ajoute -s'],['a chair','chairs','on ajoute -s'],['a box','boxes','-x, -s, -ch, -sh → on ajoute -es'],['a piece of chalk','pieces of chalk','on dit « a piece of »'],['a child','children','pluriel irrégulier']]}
   ],
   pratique:[
    {k:'qcm',c:'Choisissez le bon mot.',items:[{q:'🪑 It\'s a …',o:['chair','door','book'],a:'chair'},{q:'🪟 It\'s a …',o:['desk','window','pen'],a:'window'},{q:'⬛ It\'s the …',o:['blackboard','bag','ruler'],a:'blackboard'},{q:'🚪 It\'s a …',o:['window','chalk','door'],a:'door'}]},
    {k:'qcm',c:'Choisissez le bon pluriel.',items:[{q:'one pen → two …',o:['pens','pen','penes'],a:'pens'},{q:'one box → two …',o:['boxs','boxes','box'],a:'boxes'},{q:'one child → two …',o:['childs','childrens','children'],a:'children'}]}
   ],
   maison:[
    {k:'mot',c:'Remettez les lettres dans l\'ordre. Exemple : SKED → DESK',items:[{q:'RAHIC',a:'CHAIR'},{q:'ODRO',a:'DOOR'},{q:'OOKB',a:'BOOK'},{q:'KCLHA',a:'CHALK'}]}
   ],
   retiens:['Les objets de la classe : <b>a desk, a chair, a blackboard, a door, a window…</b>','Demander : <b>What is this? — It\'s a desk.</b>','Au pluriel : <b>What are these? — They\'re chairs.</b>']
  },
  {titre:'Session 2 · Montrer : this, that, these, those',
   cartes:{vocab:[['👇','this','ceci, ce… (près, 1)','ziss'],['👉','that','cela, ce… (loin, 1)','zat'],['👇👇','these','ces… (près, plusieurs)','ziz'],['👉👉','those','ces… (loin, plusieurs)','zoz']],
    struct:[['👇','This is my pen.','Ceci est mon stylo.','ziss iz maï pènn'],['👉','That is the door.','Ça, c\'est la porte.','zat iz ze dor'],['👇👇','These are my books.','Ce sont mes livres (ici).','ziz ar maï bouks'],['👉👉','Those are windows.','Ce sont des fenêtres (là-bas).','zoz ar win-doz'],['👩‍🏫','This is Mrs Clark, our teacher.','Voici Mme Clark, notre professeur.','ziss iz mi-siz klark, a-our ti-tcheur']]},
   explore:[
    {k:'table',titre:'Près ou loin ? Un ou plusieurs ?',tete:['','Près de moi 👇','Loin de moi 👉'],lignes:[['Un seul (1)','this','that'],['Plusieurs (2+)','these','those']],note:'Pour présenter une personne : <b>This is my friend, Henry.</b>'},
    {k:'dialogue',titre:'Listen and repeat · Écoutez et répétez',lignes:[['Henry','Look, this is my new school bag.'],['Chloe','It\'s nice! And what are these?'],['Henry','These are my new books.'],['Chloe','Who is that?'],['Henry','That is Mr Wilson, our English teacher.'],['Chloe','And those boys?'],['Henry','Those are my classmates, Sam and Leo.']]}
   ],
   pratique:[
    {k:'qcm',c:'This, that, these ou those ?',items:[{q:'👇 … is my pen. (près, 1)',o:['This','These','Those'],a:'This'},{q:'👉 … is the blackboard. (loin, 1)',o:['These','That','This'],a:'That'},{q:'👇👇 … are my books. (près, plusieurs)',o:['These','That','Those'],a:'These'},{q:'👉👉 … are the windows. (loin, plusieurs)',o:['This','These','Those'],a:'Those'}]},
    {k:'qcm',c:'Is ou are ?',items:[{q:'This … a chair.',o:['is','are'],a:'is'},{q:'These … rulers.',o:['is','are'],a:'are'},{q:'That … our teacher.',o:['is','are'],a:'is'}]}
   ],
   maison:[
    {k:'trou',c:'Complétez la présentation de la classe.',texte:'Hello! [1] is my classroom. [2] are our desks, here. [3] is the blackboard, over there. And [4] are the windows, over there.',trous:[{o:['This','These','Those'],a:'This'},{o:['These','This','That'],a:'These'},{o:['That','These','Those'],a:'That'},{o:['those','this','that'],a:'those'}]}
   ],
   retiens:['<b>this / these</b> : près de moi · <b>that / those</b> : loin de moi','<b>This is</b> + singulier · <b>These are</b> + pluriel','Présenter : <b>This is Mrs Clark, our teacher.</b>']
  },
  {titre:'Session 3 · Communication activity',eval:true,
   situation:'Votre correspondante anglaise, Amelia, vous appelle en vidéo et veut découvrir votre salle de classe. Vous lui montrez les objets et votre professeur. Complétez la conversation, puis présentez votre classe à voix haute.',
   pratique:[
    {k:'trou',c:'Complétez la conversation avec Amelia.',texte:'Amelia: Hi! Is that your classroom?\nYou: Yes, [1] my classroom.\nAmelia: What is that?\nYou: [2] the blackboard.\nAmelia: And what are these?\nYou: [3] our desks.\nAmelia: Who is that?\nYou: [4] Mrs Clark, our English teacher.\nAmelia: Your classroom is great!\nYou: [5]',trous:[{o:['this is','these are','those are'],a:'this is'},{o:['That\'s','Those are','These'],a:'That\'s'},{o:['They\'re','It\'s','This is'],a:'They\'re'},{o:['That\'s','Those are','They\'re'],a:'That\'s'},{o:['Thank you!','Goodbye, teacher.','What is this?'],a:'Thank you!'}]}
   ],
   dire:[{en:'This is my classroom. This is my desk. That is the blackboard. These are my books.',p:'ziss iz maï klass-roum. ziss iz maï dèsk. zat iz ze blak-bord. ziz ar maï bouks.',libre:true,cles:[['présenter la classe','this is my classroom|my classroom'],['utiliser « this is »','this is'],['utiliser « that is »','that is|that\'s'],['utiliser « these are »','these are']]}],
   retiens:['Je sais <b>nommer les objets de la classe</b>.','Je sais <b>montrer</b> avec <b>this, that, these, those</b>.','Je sais demander : <b>What is this? / What are these?</b>']
  }
 ]
}

/* ===================== 6e · Unité 1 · Leçon 3 ===================== */
,'6e_u1_l3':{type:'college',titre:'Where is my pencil case?',fr:'Où est ma trousse ?',skill:'SPEAKING',
 contexte:'C\'est l\'heure du cours de dessin. Jack ne trouve plus sa trousse. Avec sa voisine, il cherche partout dans la classe : sur la table, sous la chaise, dans le cartable…',
 bon:{vocab:'Les affaires d\'école et les personnes de l\'école',fonctions:['Situer un objet : in, on, under, next to, behind, in front of','Demander « Où est… ? » et répondre','Demander et donner un nombre : How many… ?','Les nombres de 1 à 20']},
 dico:[['pencil case','trousse','pèn-sil kéïs'],['where','où','wèr'],['how many','combien','haou mè-ni'],['there is / there are','il y a','zèr iz / zèr ar'],['headteacher','directeur, directrice','hèd-ti-tcheur'],['to look for','chercher','tou louk for'],['here','ici','hir'],['to find','trouver','tou faïnd']],
 sessions:[
  {titre:'Session 1 · Où est-ce ? Les prépositions de lieu',
   cartes:{vocab:[['📥','in','dans','inn'],['🔝','on','sur','onn'],['⬇️','under','sous','eun-deur'],['↔️','next to','à côté de','nèkst tou'],['🔙','behind','derrière','bi-haïnd'],['⏩','in front of','devant','inn front ov']],
    struct:[['❓','Where is my pencil case?','Où est ma trousse ?','wèr iz maï pèn-sil kéïs'],['📥','It\'s in your bag.','Elle est dans ton cartable.','its inn yor bag'],['❓','Where are my pens?','Où sont mes stylos ?','wèr ar maï pènz'],['🔝','They\'re on the desk.','Ils sont sur la table.','zèr onn ze dèsk']]},
   explore:[
    {k:'dialogue',titre:'Listen and repeat · Écoutez et répétez',lignes:[['Jack','Oh no! Where is my pencil case?'],['Mia','Is it in your bag?'],['Jack','No, it isn\'t.'],['Mia','Is it under your chair?'],['Jack','No, it isn\'t. Where is it?'],['Mia','Look! It\'s on the desk, next to your book.'],['Jack','Oh yes! Thank you, Mia!']]},
    {k:'table',titre:'Où est-ce ?',tete:['Préposition','Exemple','Sens'],lignes:[['in','The pen is in the bag.','Le stylo est dans le cartable.'],['on','The book is on the desk.','Le livre est sur la table.'],['under','The bag is under the chair.','Le cartable est sous la chaise.'],['next to','Mia is next to Jack.','Mia est à côté de Jack.'],['behind','The door is behind me.','La porte est derrière moi.'],['in front of','The teacher is in front of the blackboard.','Le professeur est devant le tableau.']]}
   ],
   pratique:[
    {k:'qcm',c:'Choisissez la bonne préposition.',items:[{q:'🎒📕 The book is … the bag. (dans)',o:['in','on','under'],a:'in'},{q:'🖥️✏️ The pencil is … the desk. (sur)',o:['under','on','behind'],a:'on'},{q:'🪑🎒 The bag is … the chair. (sous)',o:['under','in','next to'],a:'under'},{q:'👦👧 Mia is … Jack. (à côté de)',o:['behind','next to','on'],a:'next to'}]},
    {k:'qcm',c:'Is ou are ?',items:[{q:'Where … my ruler?',o:['is','are'],a:'is'},{q:'Where … my books?',o:['is','are'],a:'are'}]}
   ],
   maison:[
    {k:'trou',c:'Complétez avec in, on ou under.',texte:'My classroom is great. My school bag is [1] my chair. My books are [2] my bag. My pencil case is [3] my desk.',trous:[{o:['under','in','on'],a:'under'},{o:['in','on','under'],a:'in'},{o:['on','in','under'],a:'on'}]}
   ],
   retiens:['Demander : <b>Where is …? / Where are …?</b>','Répondre : <b>It\'s in / on / under / next to / behind / in front of …</b>']
  },
  {titre:'Session 2 · Combien ? Les nombres de 1 à 20',
   cartes:{vocab:[['1️⃣','one, two, three','un, deux, trois','wann, tou, zri'],['4️⃣','four, five, six','quatre, cinq, six','for, faïv, siks'],['7️⃣','seven, eight, nine, ten','sept, huit, neuf, dix','sè-veun, éït, naïn, tènn'],['🔟','eleven, twelve','onze, douze','i-lè-veun, twèlv'],['🔢','thirteen, fourteen, fifteen','treize, quatorze, quinze','zeur-tinn, for-tinn, fif-tinn'],['🔢','sixteen, seventeen','seize, dix-sept','siks-tinn, sè-veun-tinn'],['🔢','eighteen, nineteen, twenty','dix-huit, dix-neuf, vingt','éï-tinn, naïn-tinn, twèn-ti'],['👩‍🏫','the headteacher','le directeur, la directrice','ze hèd-ti-tcheur']],
    struct:[['❓','How many pupils are there?','Combien d\'élèves y a-t-il ?','haou mè-ni piou-pilz ar zèr'],['👥','There are twenty pupils.','Il y a vingt élèves.','zèr ar twèn-ti piou-pilz'],['☝️','There is one teacher.','Il y a un professeur.','zèr iz wann ti-tcheur'],['🔢','What\'s your phone number?','Quel est ton numéro de téléphone ?','wots yor fone neum-beur']]},
   explore:[
    {k:'dialogue',titre:'Listen and repeat · Écoutez et répétez',lignes:[['Mrs Clark','Good morning, class! How many pupils are there today?'],['Ella','There are nineteen pupils, Mrs Clark.'],['Mrs Clark','Nineteen? Where is Harry?'],['Ella','He\'s with the headteacher.'],['Mrs Clark','OK. How many books are there on my desk?'],['Ella','There are twelve books.'],['Mrs Clark','Very good, Ella!']]},
    {k:'table',titre:'There is / There are (il y a)',tete:['','Phrase','Sens'],lignes:[['Un seul','There is one door.','Il y a une porte.'],['Plusieurs','There are two windows.','Il y a deux fenêtres.'],['Question','How many chairs are there?','Combien de chaises y a-t-il ?']]}
   ],
   pratique:[
    {k:'qcm',c:'Choisissez le bon nombre.',items:[{q:'12',o:['twelve','twenty','two'],a:'twelve'},{q:'15',o:['fifty','fifteen','five'],a:'fifteen'},{q:'20',o:['twelve','two','twenty'],a:'twenty'},{q:'13',o:['thirty','three','thirteen'],a:'thirteen'}]},
    {k:'qcm',c:'There is ou There are ?',items:[{q:'… one blackboard.',o:['There is','There are'],a:'There is'},{q:'… thirty chairs.',o:['There is','There are'],a:'There are'},{q:'… two doors.',o:['There is','There are'],a:'There are'}]}
   ],
   maison:[
    {k:'mot',c:'Écrivez le nombre en lettres. Exemple : 3 → THREE',items:[{q:'7',a:'SEVEN'},{q:'10',a:'TEN'},{q:'11',a:'ELEVEN'},{q:'18',a:'EIGHTEEN'}]}
   ],
   retiens:['Les nombres de <b>1 à 20</b> : one, two, three… twenty','Demander : <b>How many … are there?</b>','Répondre : <b>There is one … / There are twenty …</b>']
  },
  {titre:'Session 3 · Communication activity',eval:true,
   situation:'Un nouvel élève, Noah, arrive dans votre classe. Il cherche son cahier et veut connaître la classe. Vous l\'aidez à trouver ses affaires et vous lui dites combien il y a d\'élèves. Complétez la conversation, puis décrivez votre classe à voix haute.',
   pratique:[
    {k:'trou',c:'Complétez la conversation avec Noah.',texte:'Noah: Excuse me, [1] is my exercise book?\nYou: It\'s [2] your desk, next to your bag.\nNoah: Oh, thanks! [3] pupils are there in this class?\nYou: There [4] twenty pupils.\nNoah: And where is the teacher?\nYou: She\'s [5] the blackboard.\nNoah: Thank you very much!',trous:[{o:['where','what','how many'],a:'where'},{o:['on','who','are'],a:'on'},{o:['How many','Where','What'],a:'How many'},{o:['are','is','am'],a:'are'},{o:['in front of','how many','there are'],a:'in front of'}]}
   ],
   dire:[{en:'In my classroom, there are twenty pupils. My bag is under my chair. My book is on my desk.',p:'inn maï klass-roum, zèr ar twèn-ti piou-pilz. maï bag iz eun-deur maï tchèr. maï bouk iz onn maï dèsk.',libre:true,cles:[['dire combien il y a d\'élèves','there are|there is'],['utiliser un nombre','one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20|21|22|23|24|25|26|27|28|29|30'],['situer un objet','under|on|in|next to|behind|in front of'],['parler de vos affaires','my bag|my book|my pen|my pencil|my desk|my chair']]}],
   retiens:['Je sais <b>situer un objet</b> : in, on, under, next to, behind, in front of.','Je sais <b>compter jusqu\'à 20</b> et demander <b>How many…?</b>','Je sais dire <b>There is / There are</b>.']
  }
 ]
}

}};
