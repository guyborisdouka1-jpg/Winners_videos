/* CE1 · « Read & Speak » : 8 unités, 24 leçons. L'enfant lit et répète de petites phrases, et répond à des questions simples (Yes, I do / No, I don't…). */
(function(E){
function K(id,t,fr,parent,mots,hist,dire,chanson,maison){
  E.lessons[id]={type:'kid',titre:t,fr:fr,parent:parent,
    mots:mots.map(function(m){m=m.split('|');return {en:m[0],fr:m[1],e:m[2],p:m[3]}}),
    histoire:{titre:hist[0],fr:hist[1],lignes:hist.slice(2).map(function(l){return l.split('|')})},
    dire:dire.map(function(d){d=d.split('|');return {en:d[0],p:d[1]}}),
    chanson:{titre:chanson[0],fr:'',air:chanson[1],lignes:chanson.slice(2)},maison:maison}}
function u(n,t,fr,e){return {t:t,fr:fr,e:e,lessons:['ce1_u'+n+'_l1','ce1_u'+n+'_l2','ce1_u'+n+'_l3']}}
E.units.ce1=[u(1,'At School','À l\'école','🏫'),u(2,'At Home','À la maison','🏠'),u(3,'Time and Dates','L\'heure et les dates','⏰'),u(4,'Jobs and Town','Les métiers et la ville','🏙️'),
 u(5,'Colours, Clothes and Shapes','Couleurs, vêtements et formes','🔷'),u(6,'Food and Drinks','La nourriture et les boissons','🥪'),u(7,'My Body and Health','Mon corps et ma santé','🩺'),u(8,'Play and Animals','Les jeux et les animaux','🐬')];
E.classes.forEach(function(c){if(c.id==='ce1')c.desc='24 leçons : lire et répéter de petites phrases, répondre à des questions simples.'});

/* ---------- Unité 1 : At School ---------- */
K('ce1_u1_l1','Stand Up, Sit Down!','Levez-vous, asseyez-vous !','Aujourd\'hui, votre enfant apprend les consignes de la classe en anglais. Jouez au maître : dites « Stand up! » et il se lève.',
 ['Stand up!|Levez-vous !|🧍|stannd eup','Sit down!|Asseyez-vous !|🪑|sit daoun','Listen!|Écoutez !|👂|li-seunn','Look!|Regardez !|👀|louk','Open your book!|Ouvrez votre livre !|📖|o-peunn yor bouk','Close your book!|Fermez votre livre !|📕|kloz yor bouk'],
 ['In the classroom','Dans la classe','🧍|Teacher: Good morning, class! Stand up, please.|La maîtresse : Bonjour la classe ! Levez-vous, s\'il vous plaît.','🙋|Children: Good morning, Mrs Clark!|Les enfants : Bonjour, Madame Clark !','🪑|Teacher: Sit down, please.|La maîtresse : Asseyez-vous, s\'il vous plaît.','📖|Teacher: Open your book. Look and listen!|La maîtresse : Ouvrez votre livre. Regardez et écoutez !','📕|Teacher: Close your book. Well done!|La maîtresse : Fermez votre livre. Bravo !'],
 ['Stand up, please!|stannd eup, pliz','Open your book!|o-peunn yor bouk','Good morning, Mrs Clark!|goud mor-nign, mi-siz klark'],
 ['Classroom Song','À chanter en faisant chaque geste.','Stand up, sit down, turn around,','Look up, look down, touch the ground,','Open your book, close your book,','Listen, listen, look, look, look!'],
 'À la maison cette semaine : jouez au maître et à l\'élève avec les consignes anglaises. Puis votre enfant fait le maître !');
K('ce1_u1_l2','My Classroom','Ma classe','Aujourd\'hui, votre enfant apprend les objets de la classe et la phrase « This is my… » / « There is a… ».',
 ['desk|le bureau, la table|🖥️|dèsk','board|le tableau|⬛|bord','chair|la chaise|🪑|tchèr','door|la porte|🚪|dor','window|la fenêtre|🪟|win-do','bin|la poubelle|🗑️|binn'],
 ['Our classroom','Notre classe','🏫|Lily: This is my classroom.|Lily : Voici ma classe.','🖥️|Lily: This is my desk.|Lily : Voici ma table.','⬛|Tom: There is a big board.|Tom : Il y a un grand tableau.','🪟|Tom: There is a window.|Tom : Il y a une fenêtre.','🗑️|Lily: And there is a bin. Keep it clean!|Lily : Et il y a une poubelle. Gardons-la propre !'],
 ['This is my desk.|ziss iz maï dèsk','There is a window.|zèr iz eu win-do','Keep it clean!|kip it klinn'],
 ['Our Classroom Song','À chanter en montrant chaque objet de la classe.','This is the door and this is the board,','This is my desk, I\'m never bored,','A chair, a window, a bin for rubbish,','I love my classroom, it\'s so stylish!'],
 'À la maison cette semaine : votre enfant vous décrit sa classe : « There is a board, there is a door… ».');
K('ce1_u1_l3','Thirteen to Twenty','De treize à vingt','Aujourd\'hui, votre enfant apprend à compter de 13 à 20. Attention : de 13 à 19, les nombres finissent par « -teen » (tinn), et 20 se dit « twenty ».',
 ['thirteen|treize (13)|1️⃣3️⃣|zeur-tinn','fourteen|quatorze (14)|1️⃣4️⃣|for-tinn','fifteen|quinze (15)|1️⃣5️⃣|fif-tinn','sixteen|seize (16)|1️⃣6️⃣|siks-tinn','eighteen|dix-huit (18)|1️⃣8️⃣|éï-tinn','twenty|vingt (20)|2️⃣0️⃣|twèn-ti'],
 ['How many pupils?','Combien d\'élèves ?','👩‍🏫|Teacher: How many pupils are here?|La maîtresse : Combien d\'élèves sont là ?','🔢|Tom: Thirteen, fourteen, fifteen…|Tom : Treize, quatorze, quinze…','🔢|Lily: …sixteen, seventeen, eighteen!|Lily : …seize, dix-sept, dix-huit !','👩‍🏫|Teacher: Eighteen pupils. Very good!|La maîtresse : Dix-huit élèves. Très bien !','🎉|Tom: And twenty chairs!|Tom : Et vingt chaises !'],
 ['How many?|haou mè-ni','Eighteen pupils.|éï-tinn piou-pilz','Twenty chairs!|twèn-ti tchèrz'],
 ['The Teen Song','À chanter en tapant dans les mains sur « teen ».','Thirteen, fourteen, fifteen, clap!','Sixteen, seventeen, eighteen, snap!','Nineteen, twenty, now we\'re done,','Counting is so much fun!'],
 'À la maison cette semaine : comptez jusqu\'à 20 en anglais en montant l\'escalier ou en rangeant les jouets.');

/* ---------- Unité 2 : At Home ---------- */
K('ce1_u2_l1','I Have a Sister','J\'ai une sœur','Aujourd\'hui, votre enfant apprend à parler de ses frères et sœurs avec « I have… » et « I don\'t have… ».',
 ['sister|la sœur|👧|sis-teur','brother|le frère|👦|breu-zeur','baby|le bébé|👶|béï-bi','cousin|le cousin, la cousine|🧒|keu-zinn','parents|les parents|👫|pè-reunts','family|la famille|👨‍👩‍👧‍👦|fa-mi-li'],
 ['Brothers and sisters','Frères et sœurs','👧|Tom: Do you have a sister, Sam?|Tom : As-tu une sœur, Sam ?','🙂|Sam: Yes, I do. I have a sister.|Sam : Oui. J\'ai une sœur.','👦|Tom: Do you have a brother?|Tom : As-tu un frère ?','🙅|Sam: No, I don\'t. And you?|Sam : Non. Et toi ?','👶|Tom: I have a sister and a baby brother!|Tom : J\'ai une sœur et un petit frère bébé !'],
 ['I have a sister.|aï hav eu sis-teur','Yes, I do.|yès, aï dou','No, I don\'t.|no, aï donnt'],
 ['My Family Tree','À chanter en comptant sur les doigts.','Mum and Dad, that makes two,','Sister and brother, me and you,','Baby and cousins, one, two, three,','A big, big family tree!'],
 'À la maison cette semaine : demandez « Do you have a brother? ». Votre enfant répond « Yes, I do » ou « No, I don\'t ».');
K('ce1_u2_l2','Where Are You?','Où es-tu ?','Aujourd\'hui, votre enfant apprend les pièces de la maison et la phrase « I\'m in the… » (Je suis dans la…).',
 ['kitchen|la cuisine|🍳|kit-chinn','bathroom|la salle de bain|🛁|baz-roum','living room|le salon|🛋️|li-vign roum','bedroom|la chambre|🛏️|bèd-roum','garden|le jardin|🌳|gar-deunn','toilet|les toilettes|🚽|toï-leut'],
 ['Hide-and-seek at home','Cache-cache à la maison','❓|Mum: Lily, where are you?|Maman : Lily, où es-tu ?','🛏️|Lily: I\'m in the bedroom!|Lily : Je suis dans la chambre !','❓|Mum: Tom, where are you?|Maman : Tom, où es-tu ?','🌳|Tom: I\'m in the garden!|Tom : Je suis dans le jardin !','🍳|Mum: Come to the kitchen. Lunch is ready!|Maman : Venez dans la cuisine. Le déjeuner est prêt !'],
 ['Where are you?|wèr ar you','I\'m in the kitchen.|aïm inn ze kit-chinn','I\'m in the garden!|aïm inn ze gar-deunn'],
 ['Where Are You?','À chanter en jouant à cache-cache.','Where are you? Where are you?','I\'m in the kitchen, peekaboo!','Where are you? Where are you?','I\'m in the garden, I see you!'],
 'À la maison cette semaine : jouez à cache-cache. Celui qui cherche demande « Where are you? », l\'autre répond « I\'m in the… ».');
K('ce1_u2_l3','My Pet','Mon animal de compagnie','Aujourd\'hui, votre enfant apprend les animaux de compagnie et la question « Have you got a pet? ».',
 ['pet|l\'animal de compagnie|🐾|pèt','cat|le chat|🐈|katt','dog|le chien|🐕|dog','rabbit|le lapin|🐇|ra-bit','parrot|le perroquet|🦜|pa-reut','tortoise|la tortue|🐢|tor-teuss'],
 ['Have you got a pet?','As-tu un animal ?','🐾|Lily: Have you got a pet, Tom?|Lily : As-tu un animal, Tom ?','🐕|Tom: Yes, I have a dog. His name is Max.|Tom : Oui, j\'ai un chien. Il s\'appelle Max.','🐇|Lily: I have a rabbit. She is white.|Lily : J\'ai un lapin. Elle est blanche.','🦜|Sam: I have a parrot. It can talk!|Sam : J\'ai un perroquet. Il sait parler !','😀|Tom: Wow! Hello, parrot!|Tom : Waouh ! Bonjour, perroquet !'],
 ['I have a dog.|aï hav eu dog','His name is Max.|hiz néïm iz maks','Have you got a pet?|hav you got eu pèt'],
 ['My Pet Song','À chanter en imitant chaque animal.','I have a cat, meow, meow,','I have a dog, bow-wow-wow,','A rabbit hops, a parrot talks,','A tortoise slowly, slowly walks!'],
 'À la maison cette semaine : votre enfant présente un animal (le vôtre ou un jouet) : « This is my dog. His name is… ».');

/* ---------- Unité 3 : Time and Dates ---------- */
K('ce1_u3_l1','What Time Is It?','Quelle heure est-il ?','Aujourd\'hui, votre enfant apprend à lire les heures pile : « It\'s three o\'clock ». Montrez-lui une horloge.',
 ['one o\'clock|une heure|🕐|wann o-klok','two o\'clock|deux heures|🕑|tou o-klok','three o\'clock|trois heures|🕒|zri o-klok','six o\'clock|six heures|🕕|siks o-klok','nine o\'clock|neuf heures|🕘|naïn o-klok','twelve o\'clock|douze heures, midi|🕛|twèlv o-klok'],
 ['Tick tock!','Tic tac !','❓|Lily: What time is it, Dad?|Lily : Quelle heure est-il, Papa ?','🕖|Dad: It\'s seven o\'clock. Time for school!|Papa : Il est sept heures. C\'est l\'heure de l\'école !','🕛|Tom: It\'s twelve o\'clock. Lunch time!|Tom : Il est midi. C\'est l\'heure du déjeuner !','🕒|Lily: It\'s three o\'clock. Play time!|Lily : Il est trois heures. C\'est l\'heure de jouer !','🕘|Mum: It\'s nine o\'clock. Bed time!|Maman : Il est neuf heures. Au lit !'],
 ['What time is it?|wot taïm iz it','It\'s seven o\'clock.|its sè-veun o-klok','Bed time!|bèd taïm'],
 ['Tick Tock Song','À chanter en balançant les bras comme un pendule.','Tick tock, tick tock, what time is it?','One o\'clock, two o\'clock, sit, sit, sit!','Tick tock, tick tock, what time is it?','Nine o\'clock, bed time, night, night, night!'],
 'À la maison cette semaine : à chaque heure pile, demandez « What time is it? ». Votre enfant regarde l\'horloge et répond.');
K('ce1_u3_l2','The Months of the Year','Les mois de l\'année','Aujourd\'hui, votre enfant découvre les 12 mois de l\'année en chanson. Retrouvez ensemble le mois de son anniversaire.',
 ['January|janvier|❄️|djè-niou-è-ri','March|mars|🌱|martch','May|mai|🌷|méï','July|juillet|🏖️|djou-laï','October|octobre|🍂|ok-to-beur','December|décembre|🎄|di-sèm-beur'],
 ['My birthday month','Le mois de mon anniversaire','🎂|Tom: My birthday is in July.|Tom : Mon anniversaire est en juillet.','🌷|Lily: My birthday is in May.|Lily : Mon anniversaire est en mai.','❄️|Sam: My birthday is in January.|Sam : Mon anniversaire est en janvier.','🎄|Lily: Christmas is in December!|Lily : Noël est en décembre !','📅|Tom: Twelve months in a year!|Tom : Douze mois dans une année !'],
 ['My birthday is in May.|maï beurz-déï iz inn méï','Christmas is in December.|kris-meuss iz inn di-sèm-beur','Twelve months!|twèlv monnz'],
 ['The Months Song','À chanter en levant un doigt par mois.','January, February, March and April,','May and June and July, August,','September, October, November, December,','Twelve months in a year, remember!'],
 'À la maison cette semaine : votre enfant dit le mois de l\'anniversaire de chaque personne de la famille : « Mum\'s birthday is in… ».');
K('ce1_u3_l3','How Old Are You?','Quel âge as-tu ?','Aujourd\'hui, votre enfant apprend à dire son âge : « I\'m seven ». Attention : en anglais, on « est » un âge !',
 ['How old are you?|Quel âge as-tu ?|❓|haou old ar you','I\'m seven.|J\'ai sept ans.|7️⃣|aïm sè-veun','I\'m eight.|J\'ai huit ans.|8️⃣|aïm éït','birthday cake|le gâteau d\'anniversaire|🎂|beurz-déï kéïk','candles|les bougies|🕯️|kann-deulz','present|le cadeau|🎁|prè-zeunt'],
 ['Sam\'s party','La fête de Sam','🎉|Tom: Happy birthday, Sam! How old are you?|Tom : Joyeux anniversaire, Sam ! Quel âge as-tu ?','8️⃣|Sam: I\'m eight today!|Sam : J\'ai huit ans aujourd\'hui !','🎁|Lily: This present is for you.|Lily : Ce cadeau est pour toi.','🙏|Sam: Thank you, Lily!|Sam : Merci, Lily !','🎂|Everybody: Eight candles! Make a wish!|Tout le monde : Huit bougies ! Fais un vœu !'],
 ['How old are you?|haou old ar you','I\'m eight.|aïm éït','This present is for you.|ziss prè-zeunt iz for you'],
 ['How Old Are You?','À chanter en levant les doigts pour montrer son âge.','How old are you? How old are you?','I\'m seven, I\'m seven, how about you?','How old are you? How old are you?','I\'m eight, I\'m eight, and I love you!'],
 'À la maison cette semaine : demandez « How old are you? » à chaque personne. Votre enfant répond aussi pour les autres : « Mum is… ».');

/* ---------- Unité 4 : Jobs and Town ---------- */
K('ce1_u4_l1','What Does He Do?','Que fait-il ?','Aujourd\'hui, votre enfant apprend de nouveaux métiers et la question « What does he do? » (Que fait-il comme métier ?).',
 ['pilot|le pilote|🧑‍✈️|paï-leut','chef|le chef cuisinier|🧑‍🍳|chèf','mechanic|le mécanicien|🔧|mi-ka-nik','footballer|le footballeur|⚽|fout-bo-leur','hairdresser|le coiffeur|💇|hèr-drè-seur','taxi driver|le chauffeur de taxi|🚕|tak-si draï-veur'],
 ['Jobs in my family','Les métiers dans ma famille','❓|Tom: What does your dad do, Lily?|Tom : Que fait ton papa, Lily ?','🧑‍✈️|Lily: He\'s a pilot. He flies planes!|Lily : Il est pilote. Il pilote des avions !','❓|Lily: What does your mum do?|Lily : Que fait ta maman ?','🧑‍🍳|Tom: She\'s a chef. She cooks very well!|Tom : Elle est cheffe. Elle cuisine très bien !','⚽|Sam: My brother is a footballer!|Sam : Mon frère est footballeur !'],
 ['What does he do?|wot deuz hi dou','He\'s a pilot.|hiz eu paï-leut','She\'s a chef.|chiz eu chèf'],
 ['What Does He Do?','À chanter en mimant chaque métier.','What does he do? He flies a plane,','What does she do? She fixes the train,','What does he do? He cuts my hair,','Jobs, jobs, everywhere!'],
 'À la maison cette semaine : demandez « What does Dad do? / What does Mum do? ». Votre enfant répond « He\'s a… / She\'s a… ».');
K('ce1_u4_l2','I Go to School by Bus','Je vais à l\'école en bus','Aujourd\'hui, votre enfant apprend les moyens de transport et la phrase « I go to school by… ».',
 ['car|la voiture|🚗|kar','bus|le bus|🚌|beuss','bike|le vélo|🚲|baïk','plane|l\'avion|✈️|pléïn','train|le train|🚆|tréïn','boat|le bateau|⛵|bot'],
 ['Going to school','Aller à l\'école','🚌|Tom: I go to school by bus.|Tom : Je vais à l\'école en bus.','🚗|Lily: I go to school by car.|Lily : Je vais à l\'école en voiture.','🚶|Sam: I walk to school.|Sam : Je vais à l\'école à pied.','✈️|Tom: My uncle goes to London by plane!|Tom : Mon oncle va à Londres en avion !','⛵|Lily: I want to go by boat!|Lily : Je veux y aller en bateau !'],
 ['I go to school by bus.|aï go tou skoul baï beuss','I walk to school.|aï wok tou skoul','By plane!|baï pléïn'],
 ['The Wheels on the Bus','La chanson traditionnelle, en faisant tourner les mains.','The wheels on the bus go round and round,','Round and round, round and round,','The wheels on the bus go round and round,','All through the town!'],
 'À la maison cette semaine : quand vous voyez un véhicule dans la rue, votre enfant dit son nom en anglais.');
K('ce1_u4_l3','In My Town','Dans ma ville','Aujourd\'hui, votre enfant apprend les lieux de la ville et la phrase « Let\'s go to the… » (Allons au…).',
 ['park|le parc|🏞️|park','hospital|l\'hôpital|🏥|hos-pi-teul','market|le marché|🛒|mar-keut','library|la bibliothèque|📚|laï-brè-ri','zoo|le zoo|🦁|zou','beach|la plage|🏖️|bitch'],
 ['A day in town','Une journée en ville','🏞️|Tom: Let\'s go to the park!|Tom : Allons au parc !','📚|Lily: No, let\'s go to the library. I like books.|Lily : Non, allons à la bibliothèque. J\'aime les livres.','🛒|Mum: First, we go to the market.|Maman : D\'abord, on va au marché.','🦁|Tom: Then can we go to the zoo?|Tom : Après, on peut aller au zoo ?','🏖️|Mum: And on Sunday, the beach!|Maman : Et dimanche, la plage !'],
 ['Let\'s go to the park!|lèts go tou ze park','I like the library.|aï laïk ze laï-brè-ri','The beach!|ze bitch'],
 ['My Town Song','À chanter en marchant sur place.','Let\'s go to the park, let\'s go to the zoo,','Let\'s go to the market, me and you,','The library, the beach, the hospital too,','My town, my town, I love you!'],
 'À la maison cette semaine : quand vous sortez, votre enfant dit le nom anglais des lieux : « The market! The park! ».');

/* ---------- Unité 5 : Colours, Clothes and Shapes ---------- */
K('ce1_u5_l1','A Red Dress','Une robe rouge','Aujourd\'hui, votre enfant apprend à dire la couleur des vêtements : « a red dress », « blue shoes ». En anglais, la couleur vient avant !',
 ['a red dress|une robe rouge|👗|eu rèd drèss','a blue shirt|une chemise bleue|👕|eu blou cheurt','black shoes|des chaussures noires|👞|blak chouz','a yellow hat|un chapeau jaune|👒|eu yè-lo hatt','green socks|des chaussettes vertes|🧦|grinn soks','a white cap|une casquette blanche|🧢|eu waït kap'],
 ['Party clothes','Les habits de fête','👗|Lily: I\'m wearing a red dress.|Lily : Je porte une robe rouge.','👕|Tom: I\'m wearing a blue shirt.|Tom : Je porte une chemise bleue.','👞|Tom: And black shoes.|Tom : Et des chaussures noires.','👒|Lily: I like your yellow hat, Mum!|Lily : J\'aime ton chapeau jaune, Maman !','😀|Mum: Thank you! You look great!|Maman : Merci ! Vous êtes très beaux !'],
 ['A red dress.|eu rèd drèss','I\'m wearing a blue shirt.|aïm wè-rign eu blou cheurt','You look great!|you louk gréït'],
 ['Colours and Clothes','À chanter en montrant ses vêtements.','Red dress, blue shirt, what do you wear?','Yellow hat, white cap, on my hair,','Black shoes, green socks, on my feet,','Colours and clothes, oh so neat!'],
 'À la maison cette semaine : votre enfant décrit ses habits avec la couleur : « a blue T-shirt, black shoes… ».');
K('ce1_u5_l2','It\'s Cold, Put On Your Coat!','Il fait froid, mets ton manteau !','Aujourd\'hui, votre enfant relie la météo et les vêtements : « It\'s hot. Put on your cap! ».',
 ['It\'s hot.|Il fait chaud.|🥵|its hot','It\'s cold.|Il fait froid.|🥶|its kold','It\'s raining.|Il pleut.|🌧️|its réï-nign','umbrella|le parapluie|☂️|eum-brè-la','raincoat|l\'imperméable|🧥|réïn-kot','sunglasses|les lunettes de soleil|🕶️|seunn-gla-siz'],
 ['What\'s the weather?','Quel temps fait-il ?','🥵|Mum: It\'s hot today. Put on your sunglasses!|Maman : Il fait chaud aujourd\'hui. Mets tes lunettes de soleil !','🌧️|Tom: Oh no! It\'s raining.|Tom : Oh non ! Il pleut.','☂️|Mum: Take your umbrella!|Maman : Prends ton parapluie !','🥶|Lily: Brrr! It\'s cold.|Lily : Brrr ! Il fait froid.','🧥|Mum: Put on your raincoat, Lily!|Maman : Mets ton imperméable, Lily !'],
 ['It\'s raining!|its réï-nign','Take your umbrella!|téïk yor eum-brè-la','It\'s hot today.|its hot tou-déï'],
 ['Rain, Rain, Go Away','La comptine traditionnelle, à chanter quand il pleut.','Rain, rain, go away,','Come again another day,','Little children want to play,','Rain, rain, go away!'],
 'À la maison cette semaine : chaque matin, votre enfant regarde la météo et dit quel vêtement il faut mettre.');
K('ce1_u5_l3','Shapes','Les formes','Aujourd\'hui, votre enfant apprend les formes géométriques. Cherchez des formes autour de vous : la fenêtre est un carré !',
 ['circle|le cercle|⚪|seur-keul','square|le carré|🟦|skwèr','triangle|le triangle|🔺|traï-ann-geul','star|l\'étoile|⭐|star','heart|le cœur|❤️|hart','rectangle|le rectangle|▬|rèk-tann-geul'],
 ['Shapes everywhere','Des formes partout','⚪|Lily: The sun is a circle.|Lily : Le soleil est un cercle.','🟦|Tom: The window is a square.|Tom : La fenêtre est un carré.','🔺|Lily: The roof is a triangle.|Lily : Le toit est un triangle.','▬|Tom: The door is a rectangle.|Tom : La porte est un rectangle.','❤️|Lily: And I draw a heart for Mum!|Lily : Et je dessine un cœur pour Maman !'],
 ['It\'s a circle.|its eu seur-keul','The roof is a triangle.|ze rouf iz eu traï-ann-geul','A heart for Mum!|eu hart for meum'],
 ['The Shapes Song','À chanter en dessinant chaque forme dans l\'air avec le doigt.','A circle is round like the sun,','A square has four sides, one by one,','A triangle has three, a star shines bright,','A heart is love, day and night!'],
 'À la maison cette semaine : votre enfant cherche des formes dans la maison et les nomme : « The clock is a circle! ».');

/* ---------- Unité 6 : Food and Drinks ---------- */
K('ce1_u6_l1','Do You Like Pizza?','Tu aimes la pizza ?','Aujourd\'hui, votre enfant apprend à poser la question « Do you like…? » et à répondre « Yes, I do / No, I don\'t ».',
 ['pizza|la pizza|🍕|pit-sa','salad|la salade|🥗|sa-leud','sandwich|le sandwich|🥪|sannd-witch','chips|les frites|🍟|tchips','cake|le gâteau|🍰|kéïk','spaghetti|les spaghettis|🍝|speu-gè-ti'],
 ['What do you like?','Qu\'est-ce que tu aimes ?','🍕|Tom: Do you like pizza, Lily?|Tom : Tu aimes la pizza, Lily ?','😋|Lily: Yes, I do! I love pizza.|Lily : Oui ! J\'adore la pizza.','🥗|Lily: Do you like salad?|Lily : Tu aimes la salade ?','🙅|Tom: No, I don\'t. I like chips!|Tom : Non. J\'aime les frites !','🍰|Tom and Lily: We both like cake!|Tom et Lily : Nous aimons tous les deux le gâteau !'],
 ['Do you like pizza?|dou you laïk pit-sa','Yes, I do!|yès, aï dou','No, I don\'t.|no, aï donnt'],
 ['Do You Like…?','À chanter en levant ou en baissant le pouce.','Do you like pizza? Yes, I do!','Do you like salad? No, I don\'t!','Do you like cake? Yes, I do, I do!','Yummy, yummy, how about you?'],
 'À la maison cette semaine : à table, posez la question « Do you like…? ». Votre enfant répond avec « Yes, I do » ou « No, I don\'t ».');
K('ce1_u6_l2','Healthy Food','La nourriture saine','Aujourd\'hui, votre enfant apprend ce qui est bon pour la santé : « Fruit is good for you! ». Parlez ensemble de ce qu\'il mange.',
 ['vegetables|les légumes|🥦|vèdj-teu-beulz','fruit|les fruits|🍉|frout','water|l\'eau|💧|wo-teur','fish|le poisson|🐟|fich','sweets|les bonbons|🍬|swits','fizzy drinks|les sodas|🥤|fi-zi drignks'],
 ['Good for you!','Bon pour toi !','🥦|Doctor: Vegetables are good for you.|Le docteur : Les légumes sont bons pour toi.','🍉|Doctor: Fruit is good for you.|Le docteur : Les fruits sont bons pour toi.','💧|Doctor: Drink water every day.|Le docteur : Bois de l\'eau chaque jour.','🍬|Doctor: Too many sweets are bad for your teeth.|Le docteur : Trop de bonbons, c\'est mauvais pour les dents.','💪|Tom: I eat fruit and vegetables. I\'m strong!|Tom : Je mange des fruits et des légumes. Je suis fort !'],
 ['Fruit is good for you.|frout iz goud for you','Drink water!|drignk wo-teur','I\'m strong!|aïm strogn'],
 ['Healthy Song','À chanter en montrant ses muscles.','Fruit and vegetables every day,','Drink your water, then go and play,','Not too many sweets for me,','Strong and healthy, one, two, three!'],
 'À la maison cette semaine : votre enfant dit si un aliment est « good for you » ou pas.');
K('ce1_u6_l3','A Picnic','Un pique-nique','Aujourd\'hui, votre enfant prépare un pique-nique en anglais et apprend « Can I have…, please? ».',
 ['picnic|le pique-nique|🧺|pik-nik','sandwiches|les sandwichs|🥪|sannd-wi-tchiz','juice|le jus|🧃|djouss','apples|les pommes|🍎|a-peulz','biscuits|les biscuits|🍪|bis-kits','cheese|le fromage|🧀|tchiz'],
 ['In the park','Au parc','🧺|Dad: Let\'s have a picnic in the park!|Papa : Faisons un pique-nique au parc !','🥪|Lily: Can I have a sandwich, please?|Lily : Je peux avoir un sandwich, s\'il te plaît ?','🧃|Tom: Can I have some juice, please?|Tom : Je peux avoir du jus, s\'il te plaît ?','🍪|Dad: Here are the biscuits!|Papa : Voici les biscuits !','😀|Tom and Lily: This is a great picnic. Thank you, Dad!|Tom et Lily : C\'est un super pique-nique. Merci, Papa !'],
 ['Can I have some juice, please?|kann aï hav seum djouss, pliz','Let\'s have a picnic!|lèts hav eu pik-nik','Thank you, Dad!|zènk you, dad'],
 ['Picnic Song','À chanter en préparant le panier.','Sandwiches, apples, cheese and juice,','Biscuits, biscuits, what\'s the use?','We eat them all in the park,','Picnic, picnic, until it\'s dark!'],
 'À la maison cette semaine : organisez un petit pique-nique (même dans le salon). Votre enfant demande avec « Can I have…, please? ».');

/* ---------- Unité 7 : My Body and Health ---------- */
K('ce1_u7_l1','I\'m Sick','Je suis malade','Aujourd\'hui, votre enfant apprend à dire ce qui ne va pas : « I have a headache » (J\'ai mal à la tête).',
 ['a headache|un mal de tête|🤕|eu hèd-éïk','a cold|un rhume|🤧|eu kold','a fever|de la fièvre|🤒|eu fi-veur','a toothache|un mal de dents|🦷|eu touz-éïk','medicine|le médicament|💊|mè-di-sinn','doctor|le docteur|👩‍⚕️|dok-teur'],
 ['At the doctor\'s','Chez le docteur','👩‍⚕️|Doctor: Hello, Tom. What\'s the matter?|Le docteur : Bonjour, Tom. Qu\'est-ce qui ne va pas ?','🤒|Tom: I have a fever.|Tom : J\'ai de la fièvre.','🤕|Tom: And I have a headache.|Tom : Et j\'ai mal à la tête.','💊|Doctor: Take this medicine and rest.|Le docteur : Prends ce médicament et repose-toi.','🙂|Tom: Thank you, doctor!|Tom : Merci, docteur !'],
 ['I have a headache.|aï hav eu hèd-éïk','I have a cold.|aï hav eu kold','What\'s the matter?|wots ze ma-teur'],
 ['Miss Polly Had a Dolly','La comptine traditionnelle, en jouant au docteur.','Miss Polly had a dolly who was sick, sick, sick,','So she called for the doctor to be quick, quick, quick,','The doctor came with his bag and his hat,','And he knocked at the door with a rat-a-tat-tat!'],
 'À la maison cette semaine : jouez au docteur avec un nounours. Votre enfant demande « What\'s the matter? ».');
K('ce1_u7_l2','Touch Your Toes!','Touche tes orteils !','Aujourd\'hui, votre enfant apprend les mouvements du corps. Faites une petite gymnastique en anglais tous les deux.',
 ['touch|toucher|👆|teutch','clap|taper dans les mains|👏|klap','stamp|taper du pied|🦶|stammp','wave|faire coucou|👋|wéïv','nod|hocher la tête|🙂|nod','turn around|tourner sur soi-même|🔄|teurn eu-raound'],
 ['Gym time','L\'heure de la gym','👆|Teacher: Touch your toes!|Le professeur : Touchez vos orteils !','👏|Teacher: Clap your hands!|Le professeur : Tapez dans vos mains !','🦶|Teacher: Stamp your feet!|Le professeur : Tapez des pieds !','🔄|Teacher: Turn around!|Le professeur : Tournez sur vous-mêmes !','👋|Children: Goodbye, teacher! That was fun!|Les enfants : Au revoir, professeur ! C\'était amusant !'],
 ['Touch your toes!|teutch yor toz','Clap your hands!|klap yor hèndz','Turn around!|teurn eu-raound'],
 ['Teddy Bear, Teddy Bear','La comptine traditionnelle, en faisant chaque geste.','Teddy bear, teddy bear, turn around,','Teddy bear, teddy bear, touch the ground,','Teddy bear, teddy bear, touch your shoe,','Teddy bear, teddy bear, that will do!'],
 'À la maison cette semaine : faites 2 minutes de gym en anglais. Votre enfant donne les ordres à son tour !');
K('ce1_u7_l3','My Five Senses','Mes cinq sens','Aujourd\'hui, votre enfant découvre les cinq sens : « I see with my eyes ».',
 ['see|voir|👀|si','hear|entendre|👂|hir','smell|sentir|👃|smèl','taste|goûter|👅|téïst','touch|toucher|✋|teutch','senses|les sens|🧠|sènn-siz'],
 ['Five senses','Cinq sens','👀|Lily: I see with my eyes.|Lily : Je vois avec mes yeux.','👂|Tom: I hear with my ears.|Tom : J\'entends avec mes oreilles.','👃|Lily: I smell with my nose. Mmm, flowers!|Lily : Je sens avec mon nez. Mmm, des fleurs !','👅|Tom: I taste with my tongue. Yummy!|Tom : Je goûte avec ma langue. Miam !','✋|Lily: I touch with my hands. It\'s soft!|Lily : Je touche avec mes mains. C\'est doux !'],
 ['I see with my eyes.|aï si wiz maï aïz','I hear with my ears.|aï hir wiz maï irz','I touch with my hands.|aï teutch wiz maï hèndz'],
 ['The Senses Song','À chanter en montrant chaque partie du visage.','I see with my eyes, I hear with my ears,','I smell with my nose, the flowers are here,','I taste with my tongue, I touch with my hands,','Five senses, five senses, isn\'t it grand?'],
 'À la maison cette semaine : jouez au jeu des sens. Votre enfant ferme les yeux, touche ou sent un objet, et devine.');

/* ---------- Unité 8 : Play and Animals ---------- */
K('ce1_u8_l1','Where Is My Ball?','Où est mon ballon ?','Aujourd\'hui, votre enfant apprend à dire où sont les choses : « in » (dans), « on » (sur), « under » (sous).',
 ['in|dans|📥|inn','on|sur|🔝|onn','under|sous|⬇️|eun-deur','box|la boîte|📦|boks','ball|le ballon|⚽|bol','bed|le lit|🛏️|bèd'],
 ['Lost toys','Des jouets perdus','❓|Tom: Mum, where is my ball?|Tom : Maman, où est mon ballon ?','⬇️|Mum: It\'s under the bed.|Maman : Il est sous le lit.','❓|Lily: Where is my teddy?|Lily : Où est mon nounours ?','📦|Mum: It\'s in the box.|Maman : Il est dans la boîte.','🔝|Tom: And my car is on the table!|Tom : Et ma voiture est sur la table !'],
 ['Where is my ball?|wèr iz maï bol','It\'s under the bed.|its eun-deur ze bèd','It\'s in the box.|its inn ze boks'],
 ['In, On, Under','À chanter en mettant un jouet dans, sur et sous une boîte.','In, in, in the box,','On, on, on the box,','Under, under, under the box,','Where is my teddy? Look in the box!'],
 'À la maison cette semaine : cachez un jouet. Votre enfant le cherche, puis dit où il était : « It\'s under the chair! ».');
K('ce1_u8_l2','Birds Can Fly','Les oiseaux savent voler','Aujourd\'hui, votre enfant apprend ce que savent faire les animaux : « A bird can fly. A fish can swim. ».',
 ['fly|voler|🦅|flaï','swim|nager|🐟|swim','jump|sauter|🐸|djeump','run|courir|🐆|reunn','climb|grimper|🐒|klaïm','walk|marcher|🐘|wok'],
 ['What can animals do?','Que savent faire les animaux ?','🦅|Lily: A bird can fly.|Lily : Un oiseau sait voler.','🐟|Tom: A fish can swim.|Tom : Un poisson sait nager.','🐸|Lily: A frog can jump.|Lily : Une grenouille sait sauter.','🐒|Tom: A monkey can climb.|Tom : Un singe sait grimper.','🐟|Lily: Can a fish walk? No, it can\'t!|Lily : Un poisson sait-il marcher ? Non !'],
 ['A bird can fly.|eu beurd kann flaï','A fish can swim.|eu fich kann swim','No, it can\'t!|no, it kannt'],
 ['Animal Action Song','À chanter en imitant chaque animal.','Fly like a bird, flap, flap, flap,','Jump like a frog, hop, hop, hop,','Swim like a fish, splash, splash, splash,','Run like a cheetah, dash, dash, dash!'],
 'À la maison cette semaine : demandez « Can a cat fly? ». Votre enfant répond « No, it can\'t! » ou « Yes, it can! ».');
K('ce1_u8_l3','Under the Sea','Sous la mer','Aujourd\'hui, votre enfant découvre les animaux de la mer. Regardez ensemble des images de l\'océan.',
 ['sea|la mer|🌊|si','shark|le requin|🦈|chark','whale|la baleine|🐋|wéïl','dolphin|le dauphin|🐬|dol-finn','octopus|la pieuvre|🐙|ok-teu-peuss','crab|le crabe|🦀|krab'],
 ['A trip on a boat','Une promenade en bateau','🌊|Dad: Look at the sea!|Papa : Regardez la mer !','🐬|Lily: A dolphin! It\'s jumping!|Lily : Un dauphin ! Il saute !','🐋|Tom: A whale! It\'s very big!|Tom : Une baleine ! Elle est très grande !','🦈|Lily: Is that a shark? Help!|Lily : C\'est un requin ? Au secours !','🦀|Dad: No, it\'s a small crab. Don\'t worry!|Papa : Non, c\'est un petit crabe. Ne vous inquiétez pas !'],
 ['Look at the sea!|louk at ze si','A dolphin!|eu dol-finn','A big whale!|eu big wéïl'],
 ['Under the Sea','À chanter en faisant nager les mains comme des poissons.','Under the sea, under the sea,','A dolphin is swimming next to me,','A whale, a shark, an octopus too,','A little crab says « How do you do? »'],
 'À la maison cette semaine : dessinez ensemble la mer et ses animaux. Votre enfant écrit ou dit leur nom en anglais.');
})(window.ECOLE);
