/* CM1 · « Little Dialogues » : 8 unités, 24 leçons. Toujours très facile : des mots en images et de petits dialogues tout faits à répéter (pas de grammaire). Prépare en douceur les thèmes de la 6e. */
(function(E){
function K(id,t,fr,parent,mots,hist,dire,chanson,maison){
  E.lessons[id]={type:'kid',titre:t,fr:fr,parent:parent,
    mots:mots.map(function(m){m=m.split('|');return {en:m[0],fr:m[1],e:m[2],p:m[3]}}),
    histoire:{titre:hist[0],fr:hist[1],lignes:hist.slice(2).map(function(l){return l.split('|')})},
    dire:dire.map(function(d){d=d.split('|');return {en:d[0],p:d[1]}}),
    chanson:{titre:chanson[0],fr:'',air:chanson[1],lignes:chanson.slice(2)},maison:maison}}
function u(n,t,fr,e){return {t:t,fr:fr,e:e,lessons:['cm1_u'+n+'_l1','cm1_u'+n+'_l2','cm1_u'+n+'_l3']}}
E.units.cm1=[u(1,'At School','À l\'école','🏫'),u(2,'At Home','À la maison','🏠'),u(3,'Time and Date','L\'heure et la date','📅'),u(4,'Jobs','Les métiers','👷'),
 u(5,'Clothes and Colours','Les vêtements et les couleurs','👕'),u(6,'Food and Drinks','La nourriture et les boissons','🍲'),u(7,'Health','La santé','🩺'),u(8,'Sports and Games','Les sports et les jeux','⚽')];
E.classes.forEach(function(c){if(c.id==='cm1'){c.titre='Little Dialogues';c.desc='24 leçons : des mots en images et de petits dialogues tout faits à répéter.'}});

/* ---------- Unité 1 : At School ---------- */
K('cm1_u1_l1','Nice to Meet You!','Enchanté !','Aujourd\'hui, votre enfant apprend un petit dialogue pour se présenter. Jouez-le avec lui : vous êtes un nouvel ami.',
 ['Good morning!|Bonjour ! (le matin)|🌅|goud mor-nign','Good afternoon!|Bonjour ! (l\'après-midi)|☀️|goud af-teur-noun','Good evening!|Bonsoir !|🌆|goud iv-nign','Nice to meet you!|Enchanté !|🤝|naïss tou mit you','See you tomorrow!|À demain !|📅|si you tou-mo-ro','Goodbye!|Au revoir !|👋|goud-baï'],
 ['A new pupil','Un nouvel élève','🌅|Tom: Good morning! I\'m Tom. What\'s your name?|Tom : Bonjour ! Je suis Tom. Comment t\'appelles-tu ?','🙂|Jack: Hello! My name is Jack.|Jack : Bonjour ! Je m\'appelle Jack.','🤝|Tom: Nice to meet you, Jack!|Tom : Enchanté, Jack !','😀|Jack: Nice to meet you too!|Jack : Enchanté aussi !','👋|Tom: Goodbye, Jack! See you tomorrow!|Tom : Au revoir, Jack ! À demain !'],
 ['Nice to meet you!|naïss tou mit you','My name is Jack.|maï néïm iz djak','See you tomorrow!|si you tou-mo-ro'],
 ['Hello Song','À chanter en serrant la main de quelqu\'un.','Good morning, good morning, how are you?','I\'m fine, thank you, how about you?','Nice to meet you, nice to meet you too,','Goodbye, goodbye, see you soon!'],
 'À la maison cette semaine : jouez le dialogue « Nice to meet you! » avec votre enfant, puis échangez les rôles.');
K('cm1_u1_l2','In My Pencil Case','Dans ma trousse','Aujourd\'hui, votre enfant apprend le contenu de sa trousse et un petit dialogue pour emprunter un objet.',
 ['pencil case|la trousse|👝|pèn-sil kéïs','pen|le stylo|🖊️|pènn','ruler|la règle|📏|rou-leur','eraser|la gomme|🧽|i-réï-zeur','sharpener|le taille-crayon|✏️|char-peu-neur','scissors|les ciseaux|✂️|si-zeurz'],
 ['Can I borrow…?','Je peux emprunter… ?','📏|Lily: Can I borrow your ruler, please?|Lily : Je peux emprunter ta règle, s\'il te plaît ?','🙂|Tom: Yes, here you are.|Tom : Oui, tiens.','🙏|Lily: Thank you!|Lily : Merci !','🧽|Tom: Can I borrow your eraser?|Tom : Je peux emprunter ta gomme ?','👝|Lily: Sure! It\'s in my pencil case.|Lily : Bien sûr ! Elle est dans ma trousse.'],
 ['Can I borrow your ruler, please?|kann aï bo-ro yor rou-leur, pliz','Here you are.|hir you ar','Thank you!|zènk you'],
 ['Pencil Case Song','À chanter en sortant chaque objet de la trousse.','In my pencil case, what do I see?','A pen, a ruler, look at me!','An eraser, scissors, a sharpener too,','Can I borrow? Here you are, thank you!'],
 'À la maison cette semaine : votre enfant vous demande un objet avec « Can I borrow your…, please? ».');
K('cm1_u1_l3','How Many?','Combien ?','Aujourd\'hui, votre enfant apprend à demander « How many? » (Combien ?) et à répondre avec un nombre.',
 ['How many?|Combien ?|❓|haou mè-ni','books|des livres|📚|bouks','pupils|des élèves|🧑‍🎓|piou-pilz','desks|des tables|🖥️|dèsks','windows|des fenêtres|🪟|win-doz','doors|des portes|🚪|dorz'],
 ['Our classroom','Notre classe','❓|Teacher: How many pupils are there?|La maîtresse : Combien d\'élèves y a-t-il ?','🧑‍🎓|Lily: Twenty-five pupils.|Lily : Vingt-cinq élèves.','❓|Teacher: How many windows?|La maîtresse : Combien de fenêtres ?','🪟|Tom: Four windows.|Tom : Quatre fenêtres.','🚪|Lily: And one door!|Lily : Et une porte !'],
 ['How many pupils?|haou mè-ni piou-pilz','Twenty-five pupils.|twèn-ti faïv piou-pilz','Four windows.|for win-doz'],
 ['How Many?','À chanter en comptant les objets de la classe.','How many books? One, two, three!','How many desks? Count with me!','How many windows? Four, I see,','How many pupils? Twenty-three!'],
 'À la maison cette semaine : demandez « How many…? » (chaises, fenêtres, assiettes). Votre enfant compte et répond.');

/* ---------- Unité 2 : At Home ---------- */
K('cm1_u2_l1','Who Is This?','Qui est-ce ?','Aujourd\'hui, votre enfant apprend un petit dialogue pour présenter sa famille sur une photo.',
 ['Who is this?|Qui est-ce ?|❓|hou iz ziss','my mum|ma maman|👩|maï meum','my dad|mon papa|👨|maï dad','my big brother|mon grand frère|👦|maï big breu-zeur','my little sister|ma petite sœur|👧|maï li-teul sis-teur','my grandma|ma grand-mère|👵|maï grann-ma'],
 ['A family photo','Une photo de famille','❓|Jack: Who is this?|Jack : Qui est-ce ?','👩|Lily: This is my mum.|Lily : C\'est ma maman.','❓|Jack: And who is this?|Jack : Et qui est-ce ?','👦|Lily: This is my big brother, Harry.|Lily : C\'est mon grand frère, Harry.','👧|Lily: And this is my little sister. She is five.|Lily : Et c\'est ma petite sœur. Elle a cinq ans.'],
 ['Who is this?|hou iz ziss','This is my mum.|ziss iz maï meum','She is five.|chi iz faïv'],
 ['Who Is This?','À chanter en montrant une photo de famille.','Who is this? This is my mum,','Who is this? My dad, he\'s fun,','Who is this? My brother so tall,','I love my family, one and all!'],
 'À la maison cette semaine : sortez des photos. Vous demandez « Who is this? », votre enfant répond « This is my… ».');
K('cm1_u2_l2','My House','Ma maison','Aujourd\'hui, votre enfant apprend à faire visiter sa maison avec un petit dialogue.',
 ['living room|le salon|🛋️|li-vign roum','kitchen|la cuisine|🍳|kit-chinn','bedroom|la chambre|🛏️|bèd-roum','bathroom|la salle de bain|🛁|baz-roum','upstairs|en haut, à l\'étage|⬆️|eup-stèrz','downstairs|en bas|⬇️|daoun-stèrz'],
 ['Welcome to my house!','Bienvenue chez moi !','🏠|Tom: Welcome to my house, Jack!|Tom : Bienvenue chez moi, Jack !','🛋️|Tom: This is the living room.|Tom : Voici le salon.','🍳|Jack: And where is the kitchen?|Jack : Et où est la cuisine ?','⬇️|Tom: It\'s downstairs, next to the living room.|Tom : Elle est en bas, à côté du salon.','⬆️|Tom: My bedroom is upstairs. Come and see!|Tom : Ma chambre est en haut. Viens voir !'],
 ['Welcome to my house!|wèl-keum tou maï haouss','Where is the kitchen?|wèr iz ze kit-chinn','My bedroom is upstairs.|maï bèd-roum iz eup-stèrz'],
 ['My House Song','À chanter en montant et descendant les bras.','Upstairs, downstairs, in my house,','Quiet, quiet, like a mouse,','Kitchen, bathroom, living room,','My bedroom is my favourite room!'],
 'À la maison cette semaine : votre enfant vous fait visiter la maison en anglais : « This is the kitchen… ».');
K('cm1_u2_l3','In the Kitchen','Dans la cuisine','Aujourd\'hui, votre enfant apprend des objets de la cuisine et un dialogue pour aider à mettre la table.',
 ['plate|l\'assiette|🍽️|pléït','cup|la tasse|☕|keup','spoon|la cuillère|🥄|spoun','fork|la fourchette|🍴|fork','knife|le couteau|🔪|naïf','fridge|le réfrigérateur|🧊|fridj'],
 ['Setting the table','Mettre la table','🍽️|Mum: Lily, can you help me, please?|Maman : Lily, tu peux m\'aider, s\'il te plaît ?','🙂|Lily: Yes, Mum! What can I do?|Lily : Oui, Maman ! Que puis-je faire ?','🍴|Mum: Put the forks and spoons on the table.|Maman : Mets les fourchettes et les cuillères sur la table.','🧊|Lily: Where is the water?|Lily : Où est l\'eau ?','🧊|Mum: It\'s in the fridge. Thank you, darling!|Maman : Elle est dans le frigo. Merci, ma chérie !'],
 ['Can you help me, please?|kann you hèlp mi, pliz','Yes, Mum!|yès, meum','It\'s in the fridge.|its inn ze fridj'],
 ['Set the Table','À chanter en mettant la table.','A plate for Mum, a plate for Dad,','A cup for me, I\'m very glad,','A knife, a fork, a spoon or two,','Dinner is ready, thank you, thank you!'],
 'À la maison cette semaine : votre enfant met la table en nommant chaque objet en anglais.');

/* ---------- Unité 3 : Time and Date ---------- */
K('cm1_u3_l1','When Is Your Birthday?','Quand est ton anniversaire ?','Aujourd\'hui, votre enfant apprend à dire la date de son anniversaire : « My birthday is in June. ».',
 ['birthday|l\'anniversaire|🎂|beurz-déï','January|janvier|⛄|djè-niou-è-ri','April|avril|🌧️|éï-pril','June|juin|🌞|djounn','September|septembre|🎒|sèp-tèm-beur','November|novembre|🍁|no-vèm-beur'],
 ['Birthdays in class','Les anniversaires de la classe','❓|Lily: When is your birthday, Tom?|Lily : Quand est ton anniversaire, Tom ?','🌞|Tom: My birthday is in June. And you?|Tom : Mon anniversaire est en juin. Et toi ?','🍁|Lily: My birthday is in November.|Lily : Mon anniversaire est en novembre.','🎒|Jack: My birthday is in September, at the start of school!|Jack : Mon anniversaire est en septembre, à la rentrée !','🎂|Tom: Let\'s have a party!|Tom : Faisons une fête !'],
 ['When is your birthday?|wènn iz yor beurz-déï','My birthday is in June.|maï beurz-déï iz inn djounn','Let\'s have a party!|lèts hav eu par-ti'],
 ['Birthday Month Song','Chacun se lève quand on chante son mois.','When is your birthday? Stand up and say,','January, April, June or May,','September, November, any day,','Happy birthday, hip hip hooray!'],
 'À la maison cette semaine : demandez « When is your birthday? » à chacun. Votre enfant répond pour toute la famille.');
K('cm1_u3_l2','What Time Is It?','Quelle heure est-il ?','Aujourd\'hui, votre enfant révise l\'heure et l\'utilise dans un petit dialogue.',
 ['seven o\'clock|sept heures|🕖|sè-veun o-klok','half past eight|huit heures et demie|🕣|haf past éït','ten o\'clock|dix heures|🕙|tènn o-klok','four o\'clock|quatre heures|🕓|for o-klok','late|en retard|🏃|léït','early|en avance, tôt|🐓|eur-li'],
 ['Hurry up!','Dépêche-toi !','❓|Tom: Mum, what time is it?|Tom : Maman, quelle heure est-il ?','🕖|Mum: It\'s seven o\'clock. Get up!|Maman : Il est sept heures. Lève-toi !','🏃|Tom: Oh no! I\'m late!|Tom : Oh non ! Je suis en retard !','🕣|Mum: No, school starts at half past eight.|Maman : Non, l\'école commence à huit heures et demie.','🐓|Tom: Good, I\'m early!|Tom : Super, je suis en avance !'],
 ['What time is it?|wot taïm iz it','It\'s seven o\'clock.|its sè-veun o-klok','I\'m late!|aïm léït'],
 ['The Clock Song','À chanter en balançant les bras.','Seven o\'clock, time to get up,','Eight o\'clock, drink from my cup,','Half past eight, school is here,','Four o\'clock, home, my dear!'],
 'À la maison cette semaine : demandez l\'heure en anglais plusieurs fois par jour. Votre enfant lit l\'horloge.');
K('cm1_u3_l3','My School Day','Ma journée d\'école','Aujourd\'hui, votre enfant raconte sa journée avec de petites phrases toutes faites.',
 ['get up|se lever|⏰|gèt eup','have breakfast|prendre le petit-déjeuner|🥣|hav brèk-feust','go to school|aller à l\'école|🏫|go tou skoul','have lunch|déjeuner|🍛|hav leuntch','do my homework|faire mes devoirs|📝|dou maï hom-weurk','go to bed|aller au lit|🛏️|go tou bèd'],
 ['Lily\'s day','La journée de Lily','⏰|Lily: I get up at six o\'clock.|Lily : Je me lève à six heures.','🥣|Lily: I have breakfast with my family.|Lily : Je prends le petit-déjeuner avec ma famille.','🏫|Lily: I go to school at seven o\'clock.|Lily : Je vais à l\'école à sept heures.','📝|Lily: After school, I do my homework.|Lily : Après l\'école, je fais mes devoirs.','🛏️|Lily: I go to bed at nine o\'clock. Good night!|Lily : Je vais au lit à neuf heures. Bonne nuit !'],
 ['I get up at six o\'clock.|aï gèt eup at siks o-klok','I do my homework.|aï dou maï hom-weurk','I go to bed at nine.|aï go tou bèd at naïn'],
 ['My Day Song','À chanter en mimant chaque action.','I get up, I have breakfast,','I go to school, I run so fast,','I have lunch, I do my homework,','I go to bed, it\'s been a good day\'s work!'],
 'À la maison cette semaine : le soir, votre enfant raconte sa journée avec « I get up… I go to school… ».');

/* ---------- Unité 4 : Jobs ---------- */
K('cm1_u4_l1','What\'s Your Job?','Quel est ton métier ?','Aujourd\'hui, votre enfant apprend un dialogue pour demander le métier de quelqu\'un.',
 ['teacher|le professeur|👩‍🏫|ti-tcheur','engineer|l\'ingénieur|👷|èn-dji-nir','journalist|le journaliste|📰|djeur-neu-list','lawyer|l\'avocat|⚖️|lo-yeur','scientist|le scientifique|🔬|saï-eunn-tist','shopkeeper|le commerçant|🏪|chop-ki-peur'],
 ['Job day','La journée des métiers','❓|Jack: What does your mum do, Lily?|Jack : Que fait ta maman, Lily ?','📰|Lily: She\'s a journalist. She writes for a newspaper.|Lily : Elle est journaliste. Elle écrit pour un journal.','❓|Lily: And your dad?|Lily : Et ton papa ?','👷|Jack: He\'s an engineer. He builds bridges!|Jack : Il est ingénieur. Il construit des ponts !','🔬|Lily: I want to be a scientist!|Lily : Je veux être scientifique !'],
 ['What does your mum do?|wot deuz yor meum dou','She\'s a journalist.|chiz eu djeur-neu-list','I want to be a scientist.|aï wonnt tou bi eu saï-eunn-tist'],
 ['Jobs Rap','À dire en rythme, en claquant des doigts.','Teacher, engineer, journalist too,','Lawyer, scientist, what will you do?','Shopkeeper sells, the engineer builds,','Everyone has very good skills!'],
 'À la maison cette semaine : demandez à votre enfant « What do you want to be? » et parlez de ce métier.');
K('cm1_u4_l2','Tools','Les outils','Aujourd\'hui, votre enfant apprend des outils de travail et qui les utilise.',
 ['hammer|le marteau|🔨|ha-meur','saw|la scie|🪚|so','brush|le pinceau|🖌️|breuch','spade|la pelle|⛏️|spéïd','computer|l\'ordinateur|💻|keum-piou-teur','needle|l\'aiguille|🪡|ni-deul'],
 ['Who uses this?','Qui utilise ça ?','🔨|Tom: Who uses a hammer?|Tom : Qui utilise un marteau ?','👷|Lily: A builder uses a hammer.|Lily : Un maçon utilise un marteau.','🖌️|Tom: Who uses a brush?|Tom : Qui utilise un pinceau ?','🎨|Lily: A painter uses a brush.|Lily : Un peintre utilise un pinceau.','💻|Tom: And my mum uses a computer!|Tom : Et ma maman utilise un ordinateur !'],
 ['Who uses a hammer?|hou you-ziz eu ha-meur','A builder uses a hammer.|eu bil-deur you-ziz eu ha-meur','My mum uses a computer.|maï meum you-ziz eu keum-piou-teur'],
 ['Tool Song','À chanter en mimant chaque outil.','Bang, bang, bang with the hammer,','Zig, zag, zig with the saw,','Brush, brush, brush with the brush,','Tap, tap, tap on the computer!'],
 'À la maison cette semaine : montrez des outils de la maison. Votre enfant dit leur nom et qui les utilise.');
K('cm1_u4_l3','Where Do You Work?','Où travailles-tu ?','Aujourd\'hui, votre enfant apprend un petit dialogue pour demander où travaillent les gens.',
 ['school|l\'école|🏫|skoul','hospital|l\'hôpital|🏥|hos-pi-teul','office|le bureau|🏢|o-fiss','market|le marché|🛒|mar-keut','factory|l\'usine|🏭|fak-teu-ri','police station|le commissariat|🚓|po-liss stéï-cheunn'],
 ['Interview','Interview','🎤|Lily: Excuse me, what\'s your job?|Lily : Excusez-moi, quel est votre métier ?','🧑‍⚕️|Mr Hill: I\'m a nurse.|M. Hill : Je suis infirmier.','❓|Lily: Where do you work?|Lily : Où travaillez-vous ?','🏥|Mr Hill: I work in a hospital.|M. Hill : Je travaille dans un hôpital.','🙏|Lily: Thank you very much!|Lily : Merci beaucoup !'],
 ['What\'s your job?|wots yor djob','Where do you work?|wèr dou you weurk','I work in a hospital.|aï weurk inn eu hos-pi-teul'],
 ['Where Do You Work?','À chanter en se posant les questions à deux.','Where do you work? I work in a school,','Where do you work? At the swimming pool,','Where do you work? In an office, it\'s true,','Where do you work? And what about you?'],
 'À la maison cette semaine : votre enfant joue au journaliste et interviewe un adulte : « What\'s your job? Where do you work? ».');

/* ---------- Unité 5 : Clothes and Colours ---------- */
K('cm1_u5_l1','At the Clothes Shop','Au magasin de vêtements','Aujourd\'hui, votre enfant apprend un petit dialogue pour acheter un vêtement.',
 ['T-shirt|le tee-shirt|👕|ti-cheurt','dress|la robe|👗|drèss','jacket|la veste|🧥|dja-kit','cap|la casquette|🧢|kap','shoes|les chaussures|👟|chouz','size|la taille|📏|saïz'],
 ['Buying a T-shirt','Acheter un tee-shirt','🧑‍💼|Shop assistant: Hello! Can I help you?|Le vendeur : Bonjour ! Je peux vous aider ?','👕|Tom: Yes, please. I want a T-shirt.|Tom : Oui, s\'il vous plaît. Je veux un tee-shirt.','❓|Shop assistant: What colour?|Le vendeur : De quelle couleur ?','🔵|Tom: Blue, please.|Tom : Bleu, s\'il vous plaît.','😀|Shop assistant: Here you are. — Thank you!|Le vendeur : Voilà. — Merci !'],
 ['Can I help you?|kann aï hèlp you','I want a T-shirt.|aï wonnt eu ti-cheurt','Blue, please.|blou, pliz'],
 ['Shopping Song','À chanter en faisant semblant de faire les courses.','Can I help you? Yes, please!','A blue T-shirt, if you please,','A red cap and some new shoes,','Shopping, shopping, what will you choose?'],
 'À la maison cette semaine : jouez au magasin de vêtements avec les habits de la maison. Votre enfant est le client.');
K('cm1_u5_l2','I Like Your Shoes!','J\'aime tes chaussures !','Aujourd\'hui, votre enfant apprend à faire un compliment et à y répondre.',
 ['I like your…|J\'aime ton / ta…|👍|aï laïk yor','beautiful|beau, belle|✨|biou-ti-feul','new|neuf, nouveau|🆕|niou','nice|joli|😊|naïss','Thank you!|Merci !|🙏|zènk you','favourite|préféré|❤️|féï-vreut'],
 ['Compliments','Des compliments','👟|Lily: I like your shoes, Tom!|Lily : J\'aime tes chaussures, Tom !','🆕|Tom: Thank you! They\'re new.|Tom : Merci ! Elles sont neuves.','👗|Tom: Your dress is beautiful!|Tom : Ta robe est belle !','🙏|Lily: Thank you! Pink is my favourite colour.|Lily : Merci ! Le rose est ma couleur préférée.','😊|Tom: Nice!|Tom : Super !'],
 ['I like your shoes!|aï laïk yor chouz','Thank you! They\'re new.|zènk you ! zèr niou','Your dress is beautiful!|yor drèss iz biou-ti-feul'],
 ['Compliment Song','À chanter en se faisant des compliments.','I like your shoes, I like your hat,','I like your T-shirt, I like that!','Thank you, thank you, you\'re so kind,','Nice words make a happy mind!'],
 'À la maison cette semaine : chaque jour, votre enfant fait un compliment en anglais à quelqu\'un de la famille.');
K('cm1_u5_l3','How Much?','Combien ?','Aujourd\'hui, votre enfant apprend à demander un prix au marché, avec un petit dialogue.',
 ['How much is it?|Combien ça coûte ?|💰|haou meutch iz it','five pounds|cinq livres|💷|faïv paoundz','ten pounds|dix livres|💵|tènn paoundz','cheap|pas cher|🙂|tchip','expensive|cher|😮|iks-pèn-siv','I\'ll take it!|Je le prends !|🛍️|aïl téïk it'],
 ['At the market','Au marché','🧢|Jack: Excuse me, how much is this cap?|Jack : Excusez-moi, combien coûte cette casquette ?','💷|Seller: It\'s five pounds.|Le vendeur : Elle coûte cinq livres.','🙂|Jack: That\'s cheap! And this jacket?|Jack : Ce n\'est pas cher ! Et cette veste ?','💵|Seller: It\'s ten pounds.|Le vendeur : Elle coûte dix livres.','🛍️|Jack: OK, I\'ll take the cap. Thank you!|Jack : D\'accord, je prends la casquette. Merci !'],
 ['How much is it?|haou meutch iz it','It\'s five pounds.|its faïv paoundz','I\'ll take it!|aïl téïk it'],
 ['Market Song','À chanter en comptant des pièces imaginaires.','How much is it? How much is it?','Five pounds, five pounds, that\'s a hit!','How much is it? Ten pounds, oh dear,','I\'ll take the cap, thank you, cheers!'],
 'À la maison cette semaine : jouez à la marchande avec des prix en livres. Votre enfant demande « How much is it? ».');

/* ---------- Unité 6 : Food and Drinks ---------- */
K('cm1_u6_l1','At the Restaurant','Au restaurant','Aujourd\'hui, votre enfant apprend à commander au restaurant avec des phrases polies.',
 ['menu|le menu|📋|mè-niou','waiter|le serveur|🤵|wéï-teur','chicken|le poulet|🍗|tchi-kinn','rice|le riz|🍚|raïss','orange juice|le jus d\'orange|🧃|o-rinndj djouss','the bill|l\'addition|🧾|ze bil'],
 ['Ordering food','Commander à manger','📋|Waiter: Good evening! Here is the menu.|Le serveur : Bonsoir ! Voici le menu.','🍗|Lily: I\'d like chicken and rice, please.|Lily : Je voudrais du poulet et du riz, s\'il vous plaît.','🧃|Waiter: And to drink?|Le serveur : Et à boire ?','🧃|Lily: Orange juice, please.|Lily : Un jus d\'orange, s\'il vous plaît.','🧾|Dad: Can we have the bill, please? Thank you!|Papa : L\'addition, s\'il vous plaît ? Merci !'],
 ['I\'d like chicken, please.|aïd laïk tchi-kinn, pliz','Orange juice, please.|o-rinndj djouss, pliz','The bill, please.|ze bil, pliz'],
 ['Restaurant Song','À chanter en jouant au serveur.','Here\'s the menu, what would you like?','Chicken and rice, that sounds right!','Orange juice, a glass for me,','Thank you, waiter, the bill, please!'],
 'À la maison cette semaine : jouez au restaurant. Votre enfant commande avec « I\'d like…, please ».');
K('cm1_u6_l2','Fruit and Vegetables','Fruits et légumes','Aujourd\'hui, votre enfant apprend des fruits et légumes et dit ce qu\'il aime ou n\'aime pas.',
 ['tomatoes|les tomates|🍅|teu-ma-toz','carrots|les carottes|🥕|ka-reuts','onions|les oignons|🧅|eu-nieunz','mangoes|les mangues|🥭|mann-goz','avocados|les avocats|🥑|a-veu-ka-doz','cucumbers|les concombres|🥒|kiou-keum-beurz'],
 ['At the market with Grandma','Au marché avec Mamie','🛒|Grandma: What do you want, Tom?|Mamie : Que veux-tu, Tom ?','🥭|Tom: I want mangoes. I love mangoes!|Tom : Je veux des mangues. J\'adore les mangues !','🥕|Grandma: Do you like carrots?|Mamie : Tu aimes les carottes ?','🙅|Tom: No, I don\'t. But I like tomatoes.|Tom : Non. Mais j\'aime les tomates.','🥑|Grandma: OK, mangoes, tomatoes and avocados!|Mamie : D\'accord, des mangues, des tomates et des avocats !'],
 ['I love mangoes!|aï leuv mann-goz','Do you like carrots?|dou you laïk ka-reuts','No, I don\'t.|no, aï donnt'],
 ['Fruit and Veg Song','À chanter en comptant les fruits et les légumes.','Tomatoes red and carrots long,','Mangoes sweet, sing this song,','Onions, cucumbers, avocados green,','The best market I have ever seen!'],
 'À la maison cette semaine : en cuisinant, votre enfant nomme les fruits et légumes en anglais.');
K('cm1_u6_l3','I\'m Thirsty','J\'ai soif','Aujourd\'hui, votre enfant apprend à demander à boire et à proposer quelque chose.',
 ['water|l\'eau|💧|wo-teur','milk|le lait|🥛|milk','lemonade|la limonade|🍋|lè-meu-néïd','hot chocolate|le chocolat chaud|☕|hot tcho-keu-lit','a glass of…|un verre de…|🥤|eu glass ov','a bottle of…|une bouteille de…|🍾|eu bo-teul ov'],
 ['A hot day','Une journée chaude','🥵|Lily: It\'s hot! I\'m thirsty.|Lily : Il fait chaud ! J\'ai soif.','🥤|Mum: Would you like a glass of water?|Maman : Veux-tu un verre d\'eau ?','🍋|Lily: Can I have a glass of lemonade, please?|Lily : Je peux avoir un verre de limonade, s\'il te plaît ?','💧|Mum: Here you are. And drink some water too!|Maman : Voilà. Et bois aussi de l\'eau !','🙏|Lily: Thank you, Mum!|Lily : Merci, Maman !'],
 ['I\'m thirsty.|aïm zeurs-ti','A glass of water, please.|eu glass ov wo-teur, pliz','Would you like some milk?|woud you laïk seum milk'],
 ['Drink Song','À chanter en faisant semblant de boire.','A glass of water, cool and clear,','A glass of milk, come here, my dear,','Lemonade on a sunny day,','Hot chocolate when it\'s cold and grey!'],
 'À la maison cette semaine : votre enfant demande à boire avec « A glass of…, please ».');

/* ---------- Unité 7 : Health ---------- */
K('cm1_u7_l1','My Body','Mon corps','Aujourd\'hui, votre enfant révise les parties du corps avec des phrases : « I have two hands. ».',
 ['head|la tête|🙂|hèd','shoulders|les épaules|🤷|chol-deurz','knees|les genoux|🦵|niz','back|le dos|🔙|bak','neck|le cou|🦒|nèk','stomach|le ventre|🍔|steu-meuk'],
 ['Simon says','Jacques a dit','🙂|Teacher: Simon says, touch your head!|Le professeur : Jacques a dit, touchez votre tête !','🤷|Teacher: Simon says, touch your shoulders!|Le professeur : Jacques a dit, touchez vos épaules !','🦵|Teacher: Touch your knees!|Le professeur : Touchez vos genoux !','😮|Tom: Oh no! Simon didn\'t say!|Tom : Oh non ! Jacques n\'a pas dit !','😂|Everybody: Tom is out! Ha ha!|Tout le monde : Tom a perdu ! Ha ha !'],
 ['Touch your head!|teutch yor hèd','Simon says!|saï-meunn sèz','Touch your knees!|teutch yor niz'],
 ['Head, Shoulders, Knees and Toes','La chanson traditionnelle, de plus en plus vite.','Head, shoulders, knees and toes, knees and toes,','Head, shoulders, knees and toes, knees and toes,','And eyes and ears and mouth and nose,','Head, shoulders, knees and toes, knees and toes!'],
 'À la maison cette semaine : jouez à « Simon says » en anglais. Celui qui se trompe a perdu !');
K('cm1_u7_l2','At the Doctor\'s','Chez le docteur','Aujourd\'hui, votre enfant apprend un dialogue chez le docteur : « My stomach hurts. ».',
 ['What\'s the matter?|Qu\'est-ce qui ne va pas ?|❓|wots ze ma-teur','My head hurts.|J\'ai mal à la tête.|🤕|maï hèd heurts','My stomach hurts.|J\'ai mal au ventre.|🤢|maï steu-meuk heurts','I have a cough.|Je tousse.|😷|aï hav eu kof','medicine|le médicament|💊|mè-di-sinn','Get well soon!|Guéris vite !|💐|gèt wèl soun'],
 ['I don\'t feel well','Je ne me sens pas bien','👩‍⚕️|Doctor: Hello, Jack. What\'s the matter?|Le docteur : Bonjour, Jack. Qu\'est-ce qui ne va pas ?','🤢|Jack: My stomach hurts.|Jack : J\'ai mal au ventre.','😷|Jack: And I have a cough.|Jack : Et je tousse.','💊|Doctor: Take this medicine and drink water.|Le docteur : Prends ce médicament et bois de l\'eau.','💐|Doctor: Get well soon, Jack!|Le docteur : Guéris vite, Jack !'],
 ['What\'s the matter?|wots ze ma-teur','My stomach hurts.|maï steu-meuk heurts','Get well soon!|gèt wèl soun'],
 ['Get Well Song','À chanter doucement pour un ami malade.','Poor little Jack is sick in bed,','His stomach hurts and so does his head,','Take your medicine, drink and rest,','Get well soon, you\'ll feel the best!'],
 'À la maison cette semaine : jouez au docteur. Votre enfant demande « What\'s the matter? » à son nounours.');
K('cm1_u7_l3','Keep Clean!','Reste propre !','Aujourd\'hui, votre enfant apprend les règles d\'hygiène avec « You must… » (Tu dois…), comme une phrase toute faite.',
 ['wash your hands|lave-toi les mains|🧼|woch yor hèndz','brush your teeth|brosse-toi les dents|🪥|breuch yor tiz','cut your nails|coupe-toi les ongles|💅|keut yor néïlz','take a shower|prends une douche|🚿|téïk eu chaou-eur','comb your hair|coiffe-toi|💇|kom yor hèr','clean clothes|des vêtements propres|👕|klinn klozz'],
 ['Hygiene rules','Les règles d\'hygiène','🧼|Nurse: You must wash your hands before eating.|L\'infirmière : Tu dois te laver les mains avant de manger.','🪥|Nurse: You must brush your teeth every day.|L\'infirmière : Tu dois te brosser les dents chaque jour.','🚿|Nurse: You must take a shower.|L\'infirmière : Tu dois prendre une douche.','💅|Nurse: And you must cut your nails.|L\'infirmière : Et tu dois te couper les ongles.','😀|Lily: OK! I want to be clean and healthy!|Lily : D\'accord ! Je veux être propre et en bonne santé !'],
 ['You must wash your hands.|you meust woch yor hèndz','Brush your teeth!|breuch yor tiz','I want to be healthy.|aï wonnt tou bi hèl-zi'],
 ['Keep Clean Song','À chanter en faisant chaque geste.','Wash your hands, rub, rub, rub,','Take a shower, scrub, scrub, scrub,','Brush your teeth and comb your hair,','Clean and healthy everywhere!'],
 'À la maison cette semaine : votre enfant rappelle les règles en anglais à toute la famille : « You must wash your hands! ».');

/* ---------- Unité 8 : Sports and Games ---------- */
K('cm1_u8_l1','My Favourite Sport','Mon sport préféré','Aujourd\'hui, votre enfant apprend des sports et dit son sport préféré.',
 ['football|le football|⚽|fout-bol','basketball|le basket|🏀|bas-keut-bol','handball|le handball|🤾|hènd-bol','running|la course|🏃|reu-nign','cycling|le vélo|🚴|saï-klign','karate|le karaté|🥋|ka-ra-ti'],
 ['Sports talk','On parle de sport','❓|Lily: What\'s your favourite sport, Jack?|Lily : Quel est ton sport préféré, Jack ?','⚽|Jack: My favourite sport is football.|Jack : Mon sport préféré, c\'est le football.','🥋|Lily: I like karate. I\'m a yellow belt!|Lily : J\'aime le karaté. Je suis ceinture jaune !','🏀|Tom: I play basketball on Saturday.|Tom : Je joue au basket le samedi.','🏅|Jack: Sport is great!|Jack : Le sport, c\'est génial !'],
 ['My favourite sport is football.|maï féï-vreut sport iz fout-bol','I play basketball.|aï pléï bas-keut-bol','Sport is great!|sport iz gréït'],
 ['Sports Song','À chanter en mimant chaque sport.','Kick the ball, it\'s football time,','Bounce the ball, basketball is fine,','Run, run, run, ride my bike,','Karate kick, that\'s what I like!'],
 'À la maison cette semaine : demandez à votre enfant son sport préféré et faites un peu de sport ensemble en anglais.');
K('cm1_u8_l2','A Football Match','Un match de football','Aujourd\'hui, votre enfant apprend les mots du football et commente un petit match.',
 ['goal|le but|🥅|gol','goalkeeper|le gardien|🧤|gol-ki-peur','referee|l\'arbitre|🧑‍⚖️|rè-feu-ri','team|l\'équipe|👕|tim','kick|tirer, frapper|🦵|kik','winner|le gagnant|🏆|wi-neur'],
 ['The big match','Le grand match','⚽|Commentator: Jack has the ball!|Le commentateur : Jack a le ballon !','🦵|Commentator: He kicks… and…|Le commentateur : Il tire… et…','🥅|Commentator: Goal!|Le commentateur : But !','🧑‍⚖️|Commentator: The referee says: end of the match!|Le commentateur : L\'arbitre siffle la fin du match !','🏆|Everybody: The Blue Team is the winner!|Tout le monde : L\'équipe bleue a gagné !'],
 ['Goal!|gol','He kicks the ball!|hi kiks ze bol','We are the winners!|wi ar ze wi-neurz'],
 ['Football Song','À chanter comme des supporters, en tapant dans les mains.','Kick it, kick it, kick the ball,','Pass it, pass it, one and all,','The goalkeeper jumps, the referee blows,','Goal, goal, goal, everybody knows!'],
 'À la maison cette semaine : regardez un match ensemble. Votre enfant crie « Goal! » et commente en anglais.');
K('cm1_u8_l3','Let\'s Play a Game!','Jouons à un jeu !','Aujourd\'hui, votre enfant apprend les jeux de société et des phrases pour jouer : « It\'s your turn! ».',
 ['cards|les cartes|🃏|kardz','dice|les dés|🎲|daïss','chess|les échecs|♟️|tchèss','puzzle|le puzzle|🧩|peu-zeul','It\'s my turn!|C\'est mon tour !|🙋|its maï teurn','I win!|J\'ai gagné !|🏆|aï winn'],
 ['Game night','La soirée jeux','🎲|Dad: Let\'s play a game!|Papa : Jouons à un jeu !','🃏|Lily: Let\'s play cards!|Lily : Jouons aux cartes !','🙋|Tom: It\'s my turn!|Tom : C\'est mon tour !','👉|Lily: No, it\'s your turn, Dad.|Lily : Non, c\'est ton tour, Papa.','🏆|Tom: Yes! I win! Good game, everybody!|Tom : Oui ! J\'ai gagné ! Bien joué, tout le monde !'],
 ['Let\'s play cards!|lèts pléï kardz','It\'s your turn.|its yor teurn','Good game!|goud guéïm'],
 ['Game Night Song','À chanter en lançant un dé imaginaire.','Roll the dice, one, two, three,','It\'s my turn, now look at me!','Cards and chess and puzzles too,','Good game, good game, me and you!'],
 'À la maison cette semaine : organisez une soirée jeux de société en anglais : « It\'s my turn! », « I win! ».');
})(window.ECOLE);
