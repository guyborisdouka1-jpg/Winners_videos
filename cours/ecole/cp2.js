/* CP2 · « I Can Say It » : 8 unités, 24 leçons. Suite du CP1 : de nouveaux mots + de petites phrases toutes faites (It's a…, I have…, I like…).
   Format court : mots "anglais|français|emoji|prononciation", histoire "emoji|Nom: phrase|traduction". */
(function(E){
function K(id,t,fr,parent,mots,hist,dire,chanson,maison){
  E.lessons[id]={type:'kid',titre:t,fr:fr,parent:parent,
    mots:mots.map(function(m){m=m.split('|');return {en:m[0],fr:m[1],e:m[2],p:m[3]}}),
    histoire:{titre:hist[0],fr:hist[1],lignes:hist.slice(2).map(function(l){return l.split('|')})},
    dire:dire.map(function(d){d=d.split('|');return {en:d[0],p:d[1]}}),
    chanson:{titre:chanson[0],fr:'',air:chanson[1],lignes:chanson.slice(2)},maison:maison}}
function u(n,t,fr,e){return {t:t,fr:fr,e:e,lessons:['cp2_u'+n+'_l1','cp2_u'+n+'_l2','cp2_u'+n+'_l3']}}
E.units.cp2=[u(1,'At School','À l\'école','🏫'),u(2,'At Home','À la maison','🏠'),u(3,'Time and Days','Le temps et les jours','📅'),u(4,'Jobs','Les métiers','👩‍⚕️'),
 u(5,'Colours and Clothes','Les couleurs et les vêtements','🎨'),u(6,'Food and Drinks','La nourriture et les boissons','🍎'),u(7,'My Body','Mon corps','🧍'),u(8,'Play and Animals','Les jeux et les animaux','⚽')];
E.classes.forEach(function(c){if(c.id==='cp2')c.desc='24 leçons : de nouveaux mots et de petites phrases (It\'s a…, I have…, I like…).'});

/* ---------- Unité 1 : At School ---------- */
K('cp2_u1_l1','What\'s Your Name?','Comment tu t\'appelles ?','Cette année, votre enfant passe des mots aux petites phrases. Aujourd\'hui : dire son prénom et saluer. Demandez-lui « What\'s your name? » : il répond « My name is… ».',
 ['Hello|Bonjour|👋|hèlo','name|le prénom, le nom|📛|néïm','friend|l\'ami, l\'amie|🧑‍🤝‍🧑|frènd','class|la classe|🏫|klass','yes|oui|✅|yès','no|non|❌|no'],
 ['A new friend','Un nouvel ami','👋|Tom: Hello! What\'s your name?|Tom : Bonjour ! Comment t\'appelles-tu ?','📛|Sam: My name is Sam.|Sam : Je m\'appelle Sam.','🧑‍🤝‍🧑|Tom: I\'m Tom. You are my friend!|Tom : Moi, c\'est Tom. Tu es mon ami !','🏫|Sam: Yes! We are in the same class.|Sam : Oui ! Nous sommes dans la même classe.','😀|Tom and Sam: Hello, friend!|Tom et Sam : Salut, mon ami !'],
 ['What\'s your name?|wots yor néïm','My name is Tom.|maï néïm iz tom','You are my friend.|you ar maï frènd'],
 ['The Name Song','À chanter sur l\'air de « Frère Jacques ».','What\'s your name? What\'s your name?','My name is Tom, my name is Tom!','Nice to meet you, nice to meet you,','Hello, friend! Hello, friend!'],
 'À la maison cette semaine : présentez-vous en anglais à table : « My name is… ». Chacun dit son prénom.');
K('cp2_u1_l2','It\'s a Pencil!','C\'est un crayon !','Aujourd\'hui, votre enfant apprend à dire « It\'s a… » (C\'est un…) avec les objets de l\'école. Montrez-lui un objet et demandez « What is it? ».',
 ['pencil|le crayon|✏️|pèn-sil','book|le livre|📕|bouk','scissors|les ciseaux|✂️|si-zeurz','glue|la colle|🧴|glou','crayon|le crayon de couleur|🖍️|kréï-onn','notebook|le cahier|📓|not-bouk'],
 ['What is it?','Qu\'est-ce que c\'est ?','❓|Teacher: What is it?|La maîtresse : Qu\'est-ce que c\'est ?','✏️|Lily: It\'s a pencil!|Lily : C\'est un crayon !','📓|Teacher: And this?|La maîtresse : Et ça ?','📓|Tom: It\'s a notebook!|Tom : C\'est un cahier !','✂️|Lily: And scissors!|Lily : Et des ciseaux !'],
 ['What is it?|wot iz it','It\'s a pencil.|its eu pèn-sil','It\'s a notebook.|its eu not-bouk'],
 ['What Is It?','À chanter en montrant chaque objet.','What is it? What is it?','It\'s a pencil, it\'s a pencil!','What is it? What is it?','It\'s a book, it\'s a book!'],
 'À la maison cette semaine : montrez des objets de son cartable et demandez « What is it? ». Il répond « It\'s a… ».');
K('cp2_u1_l3','Count to Twelve!','Compte jusqu\'à douze !','Aujourd\'hui, votre enfant compte jusqu\'à 12 et dit « I have… » (J\'ai…). Comptez ensemble ses crayons.',
 ['seven|sept (7)|7️⃣|sè-veun','eight|huit (8)|8️⃣|éït','nine|neuf (9)|9️⃣|naïn','ten|dix (10)|🔟|tènn','eleven|onze (11)|🕚|i-lè-veun','twelve|douze (12)|🕛|twèlv'],
 ['How many?','Combien ?','✏️|Lily: I have ten pencils.|Lily : J\'ai dix crayons.','📕|Tom: I have two books.|Tom : J\'ai deux livres.','🖍️|Lily: I have twelve crayons!|Lily : J\'ai douze crayons de couleur !','😮|Tom: Twelve? Wow!|Tom : Douze ? Waouh !','🔢|Tom and Lily: Ten, eleven, twelve!|Tom et Lily : Dix, onze, douze !'],
 ['I have ten pencils.|aï hav tènn pèn-silz','Eleven, twelve!|i-lè-veun, twèlv','I have two books.|aï hav tou bouks'],
 ['Count to Twelve','À chanter en comptant sur les doigts.','One, two, three, four, five, six,','Seven, eight, nine, ten,','Eleven, twelve, count with me,','Let\'s count again!'],
 'À la maison cette semaine : votre enfant compte ses affaires et dit « I have… » : « I have eight crayons! ».');

/* ---------- Unité 2 : At Home ---------- */
K('cp2_u2_l1','This Is My Family','Voici ma famille','Aujourd\'hui, votre enfant apprend à présenter sa famille avec « This is my… ». Faites-lui présenter les personnes d\'une photo de famille.',
 ['mother|la mère|👩|meu-zeur','father|le père|👨|fa-zeur','grandpa|le grand-père|👴|grann-pa','grandma|la grand-mère|👵|grann-ma','uncle|l\'oncle|🧔|eun-keul','aunt|la tante|👩‍🦱|annt'],
 ['Family photo','La photo de famille','👩|Lily: This is my mother.|Lily : Voici ma mère.','👨|Lily: This is my father.|Lily : Voici mon père.','👴|Lily: This is my grandpa.|Lily : Voici mon grand-père.','🧔|Lily: This is my uncle, Ben.|Lily : Voici mon oncle, Ben.','❤️|Lily: I love my family!|Lily : J\'aime ma famille !'],
 ['This is my mother.|ziss iz maï meu-zeur','This is my grandpa.|ziss iz maï grann-pa','I love my family!|aï leuv maï fa-mi-li'],
 ['My Family Song','À chanter en montrant une photo de famille.','This is my mother, this is my dad,','This is my grandpa, he is never sad,','This is my uncle, this is my aunt,','I love my family, yes I can!'],
 'À la maison cette semaine : votre enfant présente chaque membre de la famille avec « This is my… ».');
K('cp2_u2_l2','In My Bedroom','Dans ma chambre','Aujourd\'hui, votre enfant apprend les objets de sa chambre. Faites le tour de sa chambre : il dit « It\'s my… ».',
 ['bedroom|la chambre|🛏️|bèd-roum','lamp|la lampe|💡|lammp','clock|l\'horloge, le réveil|⏰|klok','pillow|l\'oreiller|🛌|pi-lo','mirror|le miroir|🪞|mi-reur','toy box|le coffre à jouets|🧸|toï boks'],
 ['Tom\'s bedroom','La chambre de Tom','🛏️|Tom: This is my bedroom.|Tom : Voici ma chambre.','💡|Tom: It\'s my lamp.|Tom : C\'est ma lampe.','⏰|Tom: It\'s my clock.|Tom : C\'est mon réveil.','🧸|Tom: It\'s my toy box!|Tom : C\'est mon coffre à jouets !','😴|Tom: I like my bedroom.|Tom : J\'aime ma chambre.'],
 ['This is my bedroom.|ziss iz maï bèd-roum','It\'s my lamp.|its maï lammp','I like my bedroom.|aï laïk maï bèd-roum'],
 ['My Bedroom Song','À chanter doucement avant de dormir.','In my bedroom, there\'s my bed,','A pillow for my sleepy head,','A lamp, a clock, a mirror too,','Good night, bedroom, I love you!'],
 'À la maison cette semaine : le soir, votre enfant dit « Good night, lamp! Good night, clock! » avant de dormir.');
K('cp2_u2_l3','Let\'s Eat!','À table !','Aujourd\'hui, votre enfant apprend les mots du repas à la maison et la formule « Can I have…, please? ».',
 ['table|la table|🍽️|téï-beul','glass|le verre|🥛|glass','knife|le couteau|🔪|naïf','napkin|la serviette de table|🧻|nap-kinn','dinner|le dîner|🍲|di-neur','please|s\'il te plaît|🙏|pliz'],
 ['Dinner time','L\'heure du dîner','🍲|Mum: Dinner time!|Maman : À table !','🥛|Tom: Can I have a glass, please?|Tom : Je peux avoir un verre, s\'il te plaît ?','🙏|Mum: Here you are.|Maman : Voilà.','🧻|Lily: Can I have a napkin, please?|Lily : Je peux avoir une serviette, s\'il te plaît ?','😋|Tom and Lily: Thank you, Mum!|Tom et Lily : Merci, Maman !'],
 ['Can I have a glass, please?|kann aï hav eu glass, pliz','Here you are.|hir you ar','Thank you, Mum!|zènk you, meum'],
 ['Dinner Song','À chanter avant le dîner.','Dinner time, dinner time,','Set the table, it\'s on time!','Can I have a glass, please?','Thank you, thank you, yes please!'],
 'À la maison cette semaine : à table, votre enfant demande avec « Can I have…, please? » et dit « Thank you! ».');

/* ---------- Unité 3 : Time and Days ---------- */
K('cp2_u3_l1','The Days of the Week','Les jours de la semaine','Aujourd\'hui, votre enfant apprend les 7 jours de la semaine en chanson. Chaque matin, demandez-lui « What day is it? ».',
 ['Monday|lundi|1️⃣|meunn-déï','Tuesday|mardi|2️⃣|tiouz-déï','Wednesday|mercredi|3️⃣|ouènz-déï','Thursday|jeudi|4️⃣|zeurz-déï','Friday|vendredi|5️⃣|fraï-déï','Sunday|dimanche|7️⃣|seunn-déï'],
 ['Lily\'s week','La semaine de Lily','🏫|Lily: On Monday, I go to school.|Lily : Le lundi, je vais à l\'école.','📚|Lily: On Wednesday, I read.|Lily : Le mercredi, je lis.','⚽|Lily: On Friday, I play.|Lily : Le vendredi, je joue.','👵|Lily: On Sunday, I see Grandma.|Lily : Le dimanche, je vois Mamie.','📅|Lily: Today is Monday!|Lily : Aujourd\'hui, c\'est lundi !'],
 ['Today is Monday.|tou-déï iz meunn-déï','On Sunday, I play.|onn seunn-déï, aï pléï','What day is it?|wot déï iz it'],
 ['The Days Song','À chanter tous les matins.','Monday, Tuesday, Wednesday too,','Thursday, Friday, school for you!','Saturday, Sunday, time to play,','Seven days, hooray, hooray!'],
 'À la maison cette semaine : chaque matin, votre enfant dit « Today is… » avec le bon jour.');
K('cp2_u3_l2','The Weather','La météo','Aujourd\'hui, votre enfant apprend à dire le temps qu\'il fait : « It\'s sunny! It\'s rainy! ». Regardez par la fenêtre ensemble chaque jour.',
 ['sunny|ensoleillé|☀️|seu-ni','rainy|pluvieux|🌧️|réï-ni','cloudy|nuageux|☁️|claou-di','windy|venteux|🌬️|win-di','hot|chaud|🥵|hot','cold|froid|🥶|kold'],
 ['What\'s the weather like?','Quel temps fait-il ?','☀️|Tom: Look! It\'s sunny today.|Tom : Regarde ! Il fait beau aujourd\'hui.','🥵|Lily: It\'s hot!|Lily : Il fait chaud !','☁️|Tom: Oh, it\'s cloudy now.|Tom : Oh, c\'est nuageux maintenant.','🌧️|Lily: It\'s rainy! Where is my umbrella?|Lily : Il pleut ! Où est mon parapluie ?','🌈|Tom and Lily: A rainbow!|Tom et Lily : Un arc-en-ciel !'],
 ['It\'s sunny.|its seu-ni','It\'s rainy.|its réï-ni','It\'s hot!|its hot'],
 ['The Weather Song','À chanter en regardant le ciel.','What\'s the weather, weather today?','It\'s sunny, it\'s sunny, let\'s go and play!','What\'s the weather, weather today?','It\'s rainy, it\'s rainy, let\'s stay in and play!'],
 'À la maison cette semaine : chaque matin, votre enfant regarde dehors et dit « It\'s sunny! » ou « It\'s rainy! ».');
K('cp2_u3_l3','Morning and Night','Le matin et le soir','Aujourd\'hui, votre enfant apprend les gestes de sa journée : se lever, se laver, manger, dormir.',
 ['wake up|se réveiller|⏰|wéïk eup','wash|se laver|🚿|woch','eat|manger|🍽️|it','go to school|aller à l\'école|🏫|go tou skoul','play|jouer|🧸|pléï','sleep|dormir|😴|slip'],
 ['Tom\'s day','La journée de Tom','⏰|Tom: I wake up.|Tom : Je me réveille.','🚿|Tom: I wash.|Tom : Je me lave.','🍽️|Tom: I eat breakfast.|Tom : Je prends mon petit-déjeuner.','🏫|Tom: I go to school.|Tom : Je vais à l\'école.','😴|Tom: At night, I sleep. Good night!|Tom : Le soir, je dors. Bonne nuit !'],
 ['I wake up.|aï wéïk eup','I go to school.|aï go tou skoul','I sleep.|aï slip'],
 ['My Day Song','À chanter en mimant chaque action.','I wake up, I wake up, stretch, stretch, stretch,','I wash my face, splash, splash, splash,','I go to school, I play all day,','At night I sleep, hooray, hooray!'],
 'À la maison cette semaine : le matin et le soir, votre enfant mime et dit ce qu\'il fait : « I wake up! », « I sleep! ».');

/* ---------- Unité 4 : Jobs ---------- */
K('cp2_u4_l1','He Is a Doctor','Il est docteur','Aujourd\'hui, votre enfant apprend à dire le métier de quelqu\'un : « He is a… / She is a… ».',
 ['doctor|le docteur|👨‍⚕️|dok-teur','dentist|le dentiste|🦷|dènn-tist','baker|le boulanger|🥖|béï-keur','postman|le facteur|📮|post-meunn','cleaner|l\'agent d\'entretien|🧹|kli-neur','soldier|le soldat|💂|sol-djeur'],
 ['Who is he?','Qui est-ce ?','👨‍⚕️|Lily: He is a doctor.|Lily : Il est docteur.','🦷|Tom: She is a dentist.|Tom : Elle est dentiste.','🥖|Lily: He is a baker.|Lily : Il est boulanger.','📮|Tom: He is a postman.|Tom : Il est facteur.','🧹|Lily: He is a cleaner.|Lily : Il est agent d\'entretien.'],
 ['He is a doctor.|hi iz eu dok-teur','She is a dentist.|chi iz eu dènn-tist','He is a baker.|hi iz eu béï-keur'],
 ['Who Are You?','À chanter en mimant chaque métier.','Who are you? I am a baker,','Who are you? I am a doctor,','Who are you? I am a dentist,','Thank you, thank you, everyone!'],
 'À la maison cette semaine : quand vous voyez quelqu\'un travailler, votre enfant dit « He is a… » ou « She is a… ».');
K('cp2_u4_l2','At the Shop','Au magasin','Aujourd\'hui, votre enfant apprend les mots du magasin et la phrase « I want…, please. ».',
 ['shop|le magasin|🏪|chop','shopkeeper|le commerçant|🧑‍💼|chop-ki-peur','money|l\'argent|💰|meu-ni','basket|le panier|🧺|bas-kit','buy|acheter|🛍️|baï','I want|je veux|🙋|aï wonnt'],
 ['Shopping with Mum','Les courses avec Maman','🏪|Mum: Let\'s go to the shop.|Maman : Allons au magasin.','🧺|Tom: I have the basket!|Tom : J\'ai le panier !','🙋|Lily: I want bread, please.|Lily : Je veux du pain, s\'il vous plaît.','🧑‍💼|Shopkeeper: Here you are!|Le commerçant : Voilà !','💰|Mum: Here is the money. Thank you!|Maman : Voici l\'argent. Merci !'],
 ['I want bread, please.|aï wonnt brèd, pliz','Here you are!|hir you ar','Thank you!|zènk you'],
 ['Shopping Song','À chanter en marchant avec un panier.','I go to the shop with my basket,','I want some bread, I want some milk,','Here is my money, here you are,','Thank you, shopkeeper, ta-ra-ra!'],
 'À la maison cette semaine : jouez à la marchande. Votre enfant est le client et dit « I want…, please. ».');
K('cp2_u4_l3','Helping People','Aider les gens','Aujourd\'hui, votre enfant découvre des métiers qui aident les gens et dit ce qu\'il veut faire plus tard.',
 ['firefighter|le pompier|🧑‍🚒|faï-eur-faï-teur','police officer|le policier|👮|po-liss o-fi-seur','nurse|l\'infirmier, l\'infirmière|🧑‍⚕️|neurss','vet|le vétérinaire|🐶|vèt','fire|le feu|🔥|faï-eur','help|aider|🤝|hèlp'],
 ['Heroes','Des héros','🧑‍🚒|Tom: The firefighter stops the fire.|Tom : Le pompier éteint le feu.','👮|Lily: The police officer helps people.|Lily : Le policier aide les gens.','🧑‍⚕️|Tom: The nurse helps sick people.|Tom : L\'infirmière aide les malades.','🐶|Lily: The vet helps animals.|Lily : Le vétérinaire aide les animaux.','🤝|Tom: I want to help people too!|Tom : Moi aussi, je veux aider les gens !'],
 ['I want to be a vet.|aï wonnt tou bi eu vèt','The nurse helps people.|ze neurss hèlps pi-peul','I want to help!|aï wonnt tou hèlp'],
 ['The Helpers Song','À chanter en faisant un geste pour chaque métier.','Firefighter, firefighter, stop the fire,','Police officer, help us, we never tire,','Nurse and vet, you help us too,','Thank you, helpers, we love you!'],
 'À la maison cette semaine : demandez à votre enfant « What do you want to be? ». Il répond « I want to be a… ».');

/* ---------- Unité 5 : Colours and Clothes ---------- */
K('cp2_u5_l1','My Favourite Colour','Ma couleur préférée','Aujourd\'hui, votre enfant révise les couleurs et dit « My favourite colour is… » (Ma couleur préférée est…).',
 ['red|rouge|🔴|rèd','blue|bleu|🔵|blou','green|vert|🟢|grinn','pink|rose|🌸|pignk','orange|orange|🟠|o-rinndj','grey|gris|🌫️|gréï'],
 ['Colours with friends','Les couleurs avec les amis','🔵|Tom: My favourite colour is blue.|Tom : Ma couleur préférée est le bleu.','🌸|Lily: My favourite colour is pink.|Lily : Ma couleur préférée est le rose.','🟢|Sam: I like green.|Sam : J\'aime le vert.','🔴|Tom: I like red too!|Tom : J\'aime aussi le rouge !','🌈|Tom, Lily and Sam: We like colours!|Tom, Lily et Sam : On aime les couleurs !'],
 ['My favourite colour is blue.|maï féï-vreut keu-leur iz blou','I like green.|aï laïk grinn','I like red too.|aï laïk rèd tou'],
 ['My Favourite Colour','À chanter en levant un crayon de sa couleur préférée.','Red, blue, green and pink,','Orange, grey, what do you think?','My favourite colour, can you see?','My favourite colour is for me!'],
 'À la maison cette semaine : demandez à chaque personne de la famille « What\'s your favourite colour? ».');
K('cp2_u5_l2','Get Dressed!','Habille-toi !','Aujourd\'hui, votre enfant apprend de nouveaux vêtements et la phrase « I\'m wearing… » (Je porte…).',
 ['skirt|la jupe|👗|skeurt','coat|le manteau|🧥|kot','boots|les bottes|👢|bouts','gloves|les gants|🧤|gleuvz','scarf|l\'écharpe|🧣|skarf','T-shirt|le tee-shirt|👕|ti-cheurt'],
 ['A cold day','Un jour froid','🥶|Mum: It\'s cold today!|Maman : Il fait froid aujourd\'hui !','🧥|Tom: I\'m wearing my coat.|Tom : Je porte mon manteau.','🧣|Lily: I\'m wearing my scarf.|Lily : Je porte mon écharpe.','🧤|Tom: And my gloves!|Tom : Et mes gants !','👢|Lily: And my red boots!|Lily : Et mes bottes rouges !'],
 ['I\'m wearing my coat.|aïm wè-rign maï kot','My red boots!|maï rèd bouts','A blue T-shirt!|eu blou ti-cheurt'],
 ['Get Dressed Song','À chanter en s\'habillant.','Put on your coat, put on your hat,','Put on your boots, just like that!','Scarf and gloves, it\'s cold outside,','Now we\'re ready, let\'s go outside!'],
 'À la maison cette semaine : le matin, votre enfant dit « I\'m wearing… » en s\'habillant.');
K('cp2_u5_l3','Big and Small','Grand et petit','Aujourd\'hui, votre enfant apprend à décrire avec « big » (grand) et « small » (petit), et d\'autres mots simples.',
 ['big|grand, gros|🐘|big','small|petit|🐭|smol','long|long|🦒|logn','short|court|✂️|chort','new|neuf, nouveau|✨|niou','old|vieux|🧓|old'],
 ['Big and small','Grand et petit','🐘|Tom: The elephant is big.|Tom : L\'éléphant est grand.','🐭|Lily: The mouse is small.|Lily : La souris est petite.','🦒|Tom: The giraffe has a long neck.|Tom : La girafe a un long cou.','👟|Lily: My shoes are new!|Lily : Mes chaussures sont neuves !','🧸|Tom: My teddy is old.|Tom : Mon nounours est vieux.'],
 ['It\'s big!|its big','It\'s small.|its smol','My shoes are new.|maï chouz ar niou'],
 ['Big and Small Song','À chanter en faisant des gestes grands et petits.','Big, big, big like an elephant,','Small, small, small like a mouse,','Long, long, long like a giraffe,','Short, short, short like a little house!'],
 'À la maison cette semaine : montrez deux objets et demandez « Big or small? ». Votre enfant répond en anglais.');

/* ---------- Unité 6 : Food and Drinks ---------- */
K('cp2_u6_l1','I Like Bananas!','J\'aime les bananes !','Aujourd\'hui, votre enfant apprend à dire ce qu\'il aime et n\'aime pas : « I like… / I don\'t like… ».',
 ['bananas|les bananes|🍌|ba-na-naz','apples|les pommes|🍎|a-peulz','grapes|les raisins|🍇|gréïps','strawberries|les fraises|🍓|stro-bè-riz','lemons|les citrons|🍋|lè-meunz','coconuts|les noix de coco|🥥|ko-ko-neuts'],
 ['Yummy or yucky?','Bon ou pas bon ?','🍌|Tom: I like bananas!|Tom : J\'aime les bananes !','🍓|Lily: I like strawberries!|Lily : J\'aime les fraises !','🍋|Tom: I don\'t like lemons. Yuck!|Tom : Je n\'aime pas les citrons. Beurk !','🥥|Lily: I like coconuts.|Lily : J\'aime les noix de coco.','🍇|Tom and Lily: We like grapes!|Tom et Lily : On aime les raisins !'],
 ['I like bananas.|aï laïk ba-na-naz','I don\'t like lemons.|aï donnt laïk lè-meunz','Yummy!|yeu-mi'],
 ['I Like Fruit','À chanter en levant le pouce (j\'aime) ou en le baissant (je n\'aime pas).','I like bananas, yum, yum, yum,','I like apples in my tum,','I don\'t like lemons, yuck, yuck, yuck,','I like grapes, oh what luck!'],
 'À la maison cette semaine : à chaque repas, votre enfant dit « I like… » ou « I don\'t like… ».');
K('cp2_u6_l2','Breakfast Time','L\'heure du petit-déjeuner','Aujourd\'hui, votre enfant apprend les aliments du petit-déjeuner et la phrase « I have… for breakfast ».',
 ['breakfast|le petit-déjeuner|🍳|brèk-feust','bread|le pain|🍞|brèd','butter|le beurre|🧈|beu-teur','egg|l\'œuf|🥚|ègg','porridge|la bouillie|🥣|po-ridj','tea|le thé|🍵|ti'],
 ['Good morning, breakfast!','Bonjour, petit-déjeuner !','🍳|Mum: Breakfast time!|Maman : C\'est l\'heure du petit-déjeuner !','🍞|Tom: I have bread and butter.|Tom : Je prends du pain et du beurre.','🥣|Lily: I have porridge.|Lily : Je prends de la bouillie.','🥚|Dad: I have an egg.|Papa : Je prends un œuf.','🍵|Grandma: And I have tea!|Mamie : Et moi, je prends du thé !'],
 ['I have bread for breakfast.|aï hav brèd for brèk-feust','I have porridge.|aï hav po-ridj','Breakfast time!|brèk-feust taïm'],
 ['Breakfast Song','À chanter le matin.','Breakfast, breakfast, time to eat,','Bread and butter, what a treat!','Porridge, eggs and cups of tea,','Breakfast time for you and me!'],
 'À la maison cette semaine : au petit-déjeuner, votre enfant dit « I have… for breakfast ».');
K('cp2_u6_l3','At the Market','Au marché','Aujourd\'hui, votre enfant apprend les légumes du marché et compte ce qu\'il achète.',
 ['tomato|la tomate|🍅|teu-ma-to','carrot|la carotte|🥕|ka-reut','onion|l\'oignon|🧅|eu-nieunn','potato|la pomme de terre|🥔|peu-téï-to','pepper|le piment, le poivron|🌶️|pè-peur','corn|le maïs|🌽|korn'],
 ['Grandma\'s list','La liste de Mamie','🍅|Grandma: Five tomatoes, please.|Mamie : Cinq tomates, s\'il vous plaît.','🥕|Tom: Three carrots!|Tom : Trois carottes !','🧅|Lily: Two onions!|Lily : Deux oignons !','🌽|Tom: And corn! I like corn.|Tom : Et du maïs ! J\'aime le maïs.','🧺|Grandma: Thank you, children!|Mamie : Merci, les enfants !'],
 ['Five tomatoes, please.|faïv teu-ma-toz, pliz','Three carrots!|zri ka-reuts','I like corn.|aï laïk korn'],
 ['Market Song','À chanter en comptant les légumes.','Tomatoes, carrots, one, two, three,','Onions, potatoes, come and see!','Peppers and corn, red and gold,','At the market, hot and cold!'],
 'À la maison cette semaine : quand vous cuisinez, votre enfant compte les légumes en anglais.');

/* ---------- Unité 7 : My Body ---------- */
K('cp2_u7_l1','I Have Two Eyes','J\'ai deux yeux','Aujourd\'hui, votre enfant révise le visage et le corps avec « I have… » : « I have two eyes ».',
 ['eyes|les yeux|👀|aïz','ears|les oreilles|👂|irz','arms|les bras|💪|armz','legs|les jambes|🦵|lègz','fingers|les doigts|🖐️|fign-geurz','toes|les orteils|🦶|toz'],
 ['My body','Mon corps','👀|Lily: I have two eyes.|Lily : J\'ai deux yeux.','👂|Lily: I have two ears.|Lily : J\'ai deux oreilles.','💪|Tom: I have two arms.|Tom : J\'ai deux bras.','🖐️|Tom: I have ten fingers!|Tom : J\'ai dix doigts !','🦶|Lily: And ten toes!|Lily : Et dix orteils !'],
 ['I have two eyes.|aï hav tou aïz','I have ten fingers.|aï hav tènn fign-geurz','Ten toes!|tènn toz'],
 ['Head, Shoulders, Knees and Toes','La chanson traditionnelle, en touchant chaque partie du corps.','Head, shoulders, knees and toes, knees and toes,','Head, shoulders, knees and toes, knees and toes,','And eyes and ears and mouth and nose,','Head, shoulders, knees and toes, knees and toes!'],
 'À la maison cette semaine : chantez « Head, Shoulders, Knees and Toes » ensemble, de plus en plus vite !');
K('cp2_u7_l2','I Feel Happy','Je me sens content','Aujourd\'hui, votre enfant apprend à dire comment il se sent : « I\'m happy! I\'m sad! ».',
 ['happy|content|😀|ha-pi','sad|triste|😢|sad','angry|en colère|😠|ann-gri','tired|fatigué|🥱|taï-eurd','hungry|qui a faim|🤤|heugn-gri','scared|qui a peur|😨|skèrd'],
 ['How are you?','Comment vas-tu ?','😀|Tom: I\'m happy! It\'s my birthday.|Tom : Je suis content ! C\'est mon anniversaire.','😢|Lily: I\'m sad. My teddy is lost.|Lily : Je suis triste. Mon nounours est perdu.','🥱|Tom: I\'m tired.|Tom : Je suis fatigué.','🤤|Lily: I\'m hungry!|Lily : J\'ai faim !','🤗|Mum: Come here! Big hug!|Maman : Viens ! Un gros câlin !'],
 ['I\'m happy!|aïm ha-pi','I\'m tired.|aïm taï-eurd','I\'m hungry!|aïm heugn-gri'],
 ['If You\'re Happy','La chanson traditionnelle « If you\'re happy and you know it ».','If you\'re happy and you know it, clap your hands,','If you\'re happy and you know it, clap your hands,','If you\'re happy and you know it, and you really want to show it,','If you\'re happy and you know it, clap your hands!'],
 'À la maison cette semaine : chaque soir, demandez « How are you? ». Votre enfant répond « I\'m happy », « I\'m tired »…');
K('cp2_u7_l3','I Brush My Teeth','Je me brosse les dents','Aujourd\'hui, votre enfant apprend les gestes de l\'hygiène avec « I… » : « I brush my teeth ».',
 ['teeth|les dents|🦷|tiz','toothbrush|la brosse à dents|🪥|touz-breuch','comb|le peigne|💇|kom','bath|le bain|🛁|baz','soap|le savon|🧼|sop','towel|la serviette|🧺|taou-eul'],
 ['Bath time','L\'heure du bain','🛁|Mum: Bath time, Tom!|Maman : L\'heure du bain, Tom !','🧼|Tom: I wash with soap.|Tom : Je me lave avec du savon.','🧺|Tom: I dry with a towel.|Tom : Je me sèche avec une serviette.','🪥|Tom: I brush my teeth.|Tom : Je me brosse les dents.','💇|Tom: I comb my hair. I\'m clean!|Tom : Je me coiffe. Je suis propre !'],
 ['I brush my teeth.|aï breuch maï tiz','I wash with soap.|aï woch wiz sop','I\'m clean!|aïm klinn'],
 ['Brush Your Teeth','À chanter pendant le brossage des dents.','Brush, brush, brush your teeth,','Up and down and underneath,','Brush, brush, every day,','Clean white teeth, hip hip hooray!'],
 'À la maison cette semaine : chantez « Brush Your Teeth » à chaque brossage.');

/* ---------- Unité 8 : Play and Animals ---------- */
K('cp2_u8_l1','I Can Run!','Je sais courir !','Aujourd\'hui, votre enfant apprend à dire ce qu\'il sait faire : « I can run! I can swim! ».',
 ['run|courir|🏃|reunn','swim|nager|🏊|swim','climb|grimper|🧗|klaïm','sing|chanter|🎤|signg','skip|sauter à la corde|🪢|skip','ride a bike|faire du vélo|🚲|raïd eu baïk'],
 ['What can you do?','Que sais-tu faire ?','🏃|Tom: I can run fast!|Tom : Je sais courir vite !','🏊|Lily: I can swim!|Lily : Je sais nager !','🧗|Tom: I can climb a tree!|Tom : Je sais grimper à un arbre !','🎤|Lily: I can sing!|Lily : Je sais chanter !','🚲|Tom: Can you ride a bike? Yes, I can!|Tom : Sais-tu faire du vélo ? Oui !'],
 ['I can run!|aï kann reunn','I can swim!|aï kann swim','Yes, I can!|yès, aï kann'],
 ['I Can Song','À chanter en faisant chaque action.','I can run, I can run, run, run, run!','I can swim, I can swim, it\'s so fun!','I can climb, I can sing, I can skip,','I can ride my bike, zip, zip, zip!'],
 'À la maison cette semaine : demandez « Can you…? » (« Can you jump? »). Votre enfant répond « Yes, I can! » et le fait.');
K('cp2_u8_l2','Farm Animals','Les animaux de la ferme','Aujourd\'hui, votre enfant apprend les animaux de la ferme et leurs cris en anglais.',
 ['cow|la vache|🐮|kaou','goat|la chèvre|🐐|got','sheep|le mouton|🐑|chip','pig|le cochon|🐷|pig','hen|la poule|🐔|hènn','horse|le cheval|🐴|horss'],
 ['On the farm','À la ferme','🐮|Farmer: This is my cow. Moo!|Le fermier : Voici ma vache. Meuh !','🐑|Farmer: This is my sheep. Baa!|Le fermier : Voici mon mouton. Bêê !','🐷|Lily: A pig! Oink, oink!|Lily : Un cochon ! Groin, groin !','🐔|Tom: A hen! Cluck, cluck!|Tom : Une poule ! Cot, cot !','🐴|Lily: And a horse! Neigh!|Lily : Et un cheval ! Hiii !'],
 ['This is my cow.|ziss iz maï kaou','A pig! Oink!|eu pig ! oïnk','A big horse!|eu big horss'],
 ['Old MacDonald','La chanson traditionnelle de la ferme.','Old MacDonald had a farm, E-I-E-I-O,','And on that farm he had a cow, E-I-E-I-O,','With a moo moo here and a moo moo there,','Old MacDonald had a farm, E-I-E-I-O!'],
 'À la maison cette semaine : chantez « Old MacDonald » en changeant d\'animal à chaque couplet.');
K('cp2_u8_l3','Wild Animals','Les animaux sauvages','Aujourd\'hui, votre enfant apprend les animaux sauvages et les décrit avec « big » et « small ».',
 ['elephant|l\'éléphant|🐘|è-li-feunt','monkey|le singe|🐒|meugn-ki','giraffe|la girafe|🦒|dji-raf','snake|le serpent|🐍|snéïk','crocodile|le crocodile|🐊|kro-keu-daïl','zebra|le zèbre|🦓|zè-bra'],
 ['At the zoo','Au zoo','🐘|Tom: Look! An elephant. It\'s big!|Tom : Regarde ! Un éléphant. Il est grand !','🐒|Lily: A monkey! It\'s funny.|Lily : Un singe ! Il est drôle.','🦒|Tom: A giraffe. It\'s tall!|Tom : Une girafe. Elle est grande !','🐍|Lily: A snake. It\'s long!|Lily : Un serpent. Il est long !','🐊|Tom: A crocodile! Run!|Tom : Un crocodile ! Cours !'],
 ['An elephant! It\'s big!|eunn è-li-feunt ! its big','A monkey!|eu meugn-ki','A long snake!|eu logn snéïk'],
 ['Walking in the Jungle','À chanter en marchant comme chaque animal.','Walking in the jungle, what do I see?','A big elephant looking at me!','A monkey, a giraffe, a snake so long,','Walking in the jungle, sing this song!'],
 'À la maison cette semaine : jouez aux devinettes. Vous imitez un animal sauvage, votre enfant dit son nom en anglais.');
})(window.ECOLE);
