/* CM2 · « Ready for 6e » : 8 unités, 24 leçons. Toujours facile : mots en images et phrases toutes faites.
   Chaque unité reprend exactement le thème de l'unité correspondante du livre de 6e, pour que l'enfant y arrive en avance. */
(function(E){
function K(id,t,fr,parent,mots,hist,dire,chanson,maison){
  E.lessons[id]={type:'kid',titre:t,fr:fr,parent:parent,
    mots:mots.map(function(m){m=m.split('|');return {en:m[0],fr:m[1],e:m[2],p:m[3]}}),
    histoire:{titre:hist[0],fr:hist[1],lignes:hist.slice(2).map(function(l){return l.split('|')})},
    dire:dire.map(function(d){d=d.split('|');return {en:d[0],p:d[1]}}),
    chanson:{titre:chanson[0],fr:'',air:chanson[1],lignes:chanson.slice(2)},maison:maison}}
function u(n,t,fr,e){return {t:t,fr:fr,e:e,lessons:['cm2_u'+n+'_l1','cm2_u'+n+'_l2','cm2_u'+n+'_l3']}}
E.units.cm2=[u(1,'At School','À l\'école','🏫'),u(2,'At Home','À la maison','🏠'),u(3,'Time and Date','L\'heure et la date','📅'),u(4,'Jobs and Occupations','Les métiers','👩‍🔧'),
 u(5,'Clothes and Colours','Les vêtements et les couleurs','👗'),u(6,'Food and Drinks','La nourriture et les boissons','🥘'),u(7,'Health and Environment','La santé et l\'environnement','🌍'),u(8,'Sports and Games','Les sports et les jeux','🏆')];
E.classes.forEach(function(c){if(c.id==='cm2')c.desc='24 leçons faciles qui reprennent les 8 thèmes du livre de 6e : votre enfant arrive au collège en avance.'});

/* ---------- Unité 1 : At School ---------- */
K('cm2_u1_l1','All About Me','Tout sur moi','Aujourd\'hui, votre enfant apprend à se présenter en 3 phrases : son nom, son âge, d\'où il vient. C\'est la toute première leçon de 6e !',
 ['My name is…|Je m\'appelle…|📛|maï néïm iz','I\'m eleven.|J\'ai onze ans.|🎂|aïm i-lè-veun','I\'m from…|Je viens de…|🌍|aïm from','I live in…|J\'habite à…|🏠|aï liv inn','I\'m a pupil.|Je suis élève.|🎒|aïm eu piou-pil','How are you?|Comment vas-tu ?|🙂|haou ar you'],
 ['Hello, everybody!','Bonjour, tout le monde !','📛|Emma: Hello, everybody! My name is Emma.|Emma : Bonjour, tout le monde ! Je m\'appelle Emma.','🎂|Emma: I\'m eleven years old.|Emma : J\'ai onze ans.','🌍|Emma: I\'m from Scotland.|Emma : Je viens d\'Écosse.','🏠|Emma: I live in Edinburgh.|Emma : J\'habite à Édimbourg.','🎒|Emma: I\'m a pupil. Nice to meet you!|Emma : Je suis élève. Enchantée !'],
 ['My name is Emma.|maï néïm iz è-ma','I\'m eleven years old.|aïm i-lè-veun yirz old','Nice to meet you!|naïss tou mit you'],
 ['All About Me Rap','À dire en rythme en se montrant du doigt.','My name is Emma, I\'m eleven,','I live in a house that looks like heaven,','I\'m a pupil, I love my school,','Hello, everybody, English is cool!'],
 'À la maison cette semaine : votre enfant se présente en 3 phrases, comme Emma, devant toute la famille.');
K('cm2_u1_l2','In the Classroom','Dans la classe','Aujourd\'hui, votre enfant révise les objets de la classe avec « What is this? — It\'s a… ». C\'est la leçon 2 de la 6e.',
 ['blackboard|le tableau noir|⬛|blak-bord','chalk|la craie|🖍️|tchok','desk|la table-banc|🖥️|dèsk','school bag|le cartable|🎒|skoul bag','exercise book|le cahier|📓|èk-seur-saïz bouk','dictionary|le dictionnaire|📖|dik-cheu-nè-ri'],
 ['What is this?','Qu\'est-ce que c\'est ?','❓|Teacher: What is this?|Le professeur : Qu\'est-ce que c\'est ?','⬛|Jack: It\'s a blackboard.|Jack : C\'est un tableau noir.','❓|Teacher: And what is this?|Le professeur : Et qu\'est-ce que c\'est ?','📖|Lily: It\'s a dictionary.|Lily : C\'est un dictionnaire.','👏|Teacher: Very good! You are ready for secondary school!|Le professeur : Très bien ! Vous êtes prêts pour la 6e !'],
 ['What is this?|wot iz ziss','It\'s a blackboard.|its eu blak-bord','It\'s my school bag.|its maï skoul bag'],
 ['Classroom Things','À chanter en montrant chaque objet.','Blackboard, chalk, a desk for me,','School bag, exercise book, one, two, three,','A dictionary full of words,','We learn and fly like little birds!'],
 'À la maison cette semaine : montrez les affaires d\'école et demandez « What is this? ». Votre enfant répond « It\'s a… ».');
K('cm2_u1_l3','My Phone Number','Mon numéro de téléphone','Aujourd\'hui, votre enfant apprend à dire les nombres un par un, comme pour un numéro de téléphone. C\'est la leçon 3 de la 6e.',
 ['phone|le téléphone|📱|fone','number|le numéro, le nombre|🔢|neum-beur','zero|zéro|0️⃣|zi-ro','twenty|vingt|2️⃣0️⃣|twèn-ti','fifty|cinquante|5️⃣0️⃣|fif-ti','one hundred|cent|💯|wann heunn-dreud'],
 ['Call me!','Appelle-moi !','📱|Jack: What\'s your phone number, Tom?|Jack : Quel est ton numéro de téléphone, Tom ?','🔢|Tom: It\'s zero, seven, three, five, two, eight.|Tom : C\'est zéro, sept, trois, cinq, deux, huit.','✍️|Jack: Zero, seven, three, five, two, eight. OK!|Jack : Zéro, sept, trois, cinq, deux, huit. D\'accord !','📞|Jack: I can call you on Saturday.|Jack : Je peux t\'appeler samedi.','👍|Tom: Great! Bye!|Tom : Super ! Salut !'],
 ['What\'s your phone number?|wots yor fone neum-beur','It\'s zero, seven…|its zi-ro, sè-veun','I can call you.|aï kann kol you'],
 ['Phone Number Song','À chanter en tapant les chiffres sur un téléphone imaginaire.','Zero, one, two, three, four,','Five, six, seven, call me more,','Eight, nine, ten, my number\'s here,','Ring, ring, ring, my friend is near!'],
 'À la maison cette semaine : votre enfant apprend votre numéro de téléphone en anglais, chiffre par chiffre.');

/* ---------- Unité 2 : At Home ---------- */
K('cm2_u2_l1','My Family and Their Ages','Ma famille et leurs âges','Aujourd\'hui, votre enfant présente sa famille et dit l\'âge de chacun : « My brother is fourteen. ».',
 ['father|le père|👨|fa-zeur','mother|la mère|👩|meu-zeur','brother|le frère|👦|breu-zeur','sister|la sœur|👧|sis-teur','uncle|l\'oncle|🧔|eun-keul','aunt|la tante|👩‍🦱|annt'],
 ['How old is your brother?','Quel âge a ton frère ?','❓|Lily: How old is your brother, Sam?|Lily : Quel âge a ton frère, Sam ?','👦|Sam: My brother is fourteen.|Sam : Mon frère a quatorze ans.','👧|Sam: My sister is eight.|Sam : Ma sœur a huit ans.','👨|Sam: My father is forty.|Sam : Mon père a quarante ans.','😀|Lily: You have a big family!|Lily : Tu as une grande famille !'],
 ['How old is your brother?|haou old iz yor breu-zeur','My brother is fourteen.|maï breu-zeur iz for-tinn','I have a big family.|aï hav eu big fa-mi-li'],
 ['How Old?','À chanter en montrant les doigts.','How old is your brother? He is ten,','How old is your sister? Ask again!','How old is your mother? That\'s a secret, my friend,','Families are fun from beginning to end!'],
 'À la maison cette semaine : votre enfant dit l\'âge de chaque personne de la famille en anglais.');
K('cm2_u2_l2','Rooms and Furniture','Les pièces et les meubles','Aujourd\'hui, votre enfant apprend les meubles et dit « There is a sofa in the living room. ».',
 ['sofa|le canapé|🛋️|so-fa','television|la télévision|📺|tè-li-vi-jeunn','fridge|le réfrigérateur|🧊|fridj','wardrobe|l\'armoire|🗄️|word-rob','bed|le lit|🛏️|bèd','mirror|le miroir|🪞|mi-reur'],
 ['A tour of the house','La visite de la maison','🛋️|Tom: There is a sofa in the living room.|Tom : Il y a un canapé dans le salon.','📺|Tom: There is a television, too.|Tom : Il y a aussi une télévision.','🧊|Tom: There is a fridge in the kitchen.|Tom : Il y a un frigo dans la cuisine.','🛏️|Tom: In my bedroom, there is a bed and a wardrobe.|Tom : Dans ma chambre, il y a un lit et une armoire.','🪞|Tom: And there is a mirror in the bathroom!|Tom : Et il y a un miroir dans la salle de bain !'],
 ['There is a sofa.|zèr iz eu so-fa','There is a fridge in the kitchen.|zèr iz eu fridj inn ze kit-chinn','In my bedroom, there is a bed.|inn maï bèd-roum, zèr iz eu bèd'],
 ['There Is a Sofa','À chanter en montrant chaque meuble.','There is a sofa, there is a bed,','There is a pillow for my head,','There is a fridge, there is a TV,','My house is the best place for me!'],
 'À la maison cette semaine : votre enfant fait le tour de la maison et dit « There is a… » dans chaque pièce.');
K('cm2_u2_l3','What Are You Doing?','Que fais-tu ?','Aujourd\'hui, votre enfant dit ce qu\'il fait en ce moment avec des phrases toutes faites : « I\'m cooking! ».',
 ['I\'m cooking.|Je cuisine.|🍳|aïm kou-kign','I\'m reading.|Je lis.|📖|aïm ri-dign','I\'m eating.|Je mange.|🍽️|aïm i-tign','I\'m sleeping.|Je dors.|😴|aïm sli-pign','I\'m washing.|Je lave.|🧽|aïm wo-chign','I\'m playing.|Je joue.|🎮|aïm pléï-ign'],
 ['On the phone','Au téléphone','📱|Grandma: Hello, Lily! What are you doing?|Mamie : Bonjour, Lily ! Que fais-tu ?','📖|Lily: I\'m reading a book.|Lily : Je lis un livre.','❓|Grandma: And what is Tom doing?|Mamie : Et que fait Tom ?','🎮|Lily: He\'s playing a game.|Lily : Il joue à un jeu.','🍳|Lily: And Mum is cooking. Dinner is soon!|Lily : Et Maman cuisine. Le dîner est bientôt prêt !'],
 ['What are you doing?|wot ar you dou-ign','I\'m reading a book.|aïm ri-dign eu bouk','Mum is cooking.|meum iz kou-kign'],
 ['What Are You Doing?','À chanter en mimant chaque action.','What are you doing? I\'m cooking a cake,','What are you doing? I\'m swimming in the lake,','What are you doing? I\'m reading a book,','What are you doing? Come and look!'],
 'À la maison cette semaine : demandez souvent « What are you doing? ». Votre enfant répond « I\'m… ».');

/* ---------- Unité 3 : Time and Date ---------- */
K('cm2_u3_l1','The Date','La date','Aujourd\'hui, votre enfant apprend à dire la date : « the first of May » (le 1er mai).',
 ['first|premier (1er)|🥇|feurst','second|deuxième (2e)|🥈|sè-keund','third|troisième (3e)|🥉|zeurd','today|aujourd\'hui|📅|tou-déï','tomorrow|demain|➡️|tou-mo-ro','yesterday|hier|⬅️|yès-teur-déï'],
 ['What\'s the date today?','Quelle est la date aujourd\'hui ?','📅|Teacher: What\'s the date today?|La maîtresse : Quelle est la date aujourd\'hui ?','🥇|Tom: It\'s the first of May.|Tom : C\'est le 1er mai.','➡️|Teacher: And tomorrow?|La maîtresse : Et demain ?','🥈|Lily: Tomorrow is the second of May.|Lily : Demain, c\'est le 2 mai.','🎂|Tom: And the third of May is my birthday!|Tom : Et le 3 mai, c\'est mon anniversaire !'],
 ['What\'s the date today?|wots ze déït tou-déï','It\'s the first of May.|its ze feurst ov méï','My birthday is on the third of May.|maï beurz-déï iz onn ze zeurd ov méï'],
 ['First, Second, Third','À chanter en levant 1, 2 puis 3 doigts.','First is one, it wins the race,','Second is two, in second place,','Third is three, it\'s on the line,','Every date is very fine!'],
 'À la maison cette semaine : chaque matin, votre enfant dit la date en anglais : « It\'s the… of… ».');
K('cm2_u3_l2','Quarter Past, Quarter To','Et quart, moins le quart','Aujourd\'hui, votre enfant apprend « et quart » et « moins le quart ». C\'est la leçon de l\'heure en 6e, vue en douceur.',
 ['o\'clock|heure(s) pile|🕐|o-klok','quarter past eight|huit heures et quart|🕗|kwor-teur past éït','half past eight|huit heures et demie|🕣|haf past éït','quarter to nine|neuf heures moins le quart|🕘|kwor-teur tou naïn','minute|la minute|⏱️|mi-nit','hour|l\'heure (durée)|⌛|aou-eur'],
 ['Time for the bus','L\'heure du bus','❓|Lily: What time is it, Dad?|Lily : Quelle heure est-il, Papa ?','🕗|Dad: It\'s quarter past eight.|Papa : Il est huit heures et quart.','🚌|Lily: The bus comes at half past eight!|Lily : Le bus passe à huit heures et demie !','⏱️|Dad: You have fifteen minutes. Hurry up!|Papa : Tu as quinze minutes. Dépêche-toi !','🏃|Lily: Bye, Dad!|Lily : Salut, Papa !'],
 ['It\'s quarter past eight.|its kwor-teur past éït','It\'s half past eight.|its haf past éït','Hurry up!|heu-ri eup'],
 ['The Quarter Song','À chanter en montrant les aiguilles avec les bras.','O\'clock at the top, the hands go round,','Quarter past, a quarter around,','Half past, the long hand points down,','Quarter to, almost back to the crown!'],
 'À la maison cette semaine : à « et quart » et « et demie », demandez l\'heure en anglais à votre enfant.');
K('cm2_u3_l3','My School Subjects','Mes matières','Aujourd\'hui, votre enfant découvre les matières du collège en anglais et dit laquelle il préfère.',
 ['Maths|les maths|➗|maz','English|l\'anglais|🇬🇧|igng-glich','History|l\'histoire|📜|his-to-ri','Geography|la géographie|🗺️|dji-o-gra-fi','Science|les sciences|🔬|saï-eunss','P.E.|le sport (EPS)|🏃|pi-i'],
 ['At secondary school','Au collège','🏫|Jack: At secondary school, we have many subjects!|Jack : En 6e, nous avons beaucoup de matières !','📜|Jack: History, Geography, Science…|Jack : Histoire, géographie, sciences…','🇬🇧|Lily: My favourite subject is English.|Lily : Ma matière préférée, c\'est l\'anglais.','➗|Tom: I like Maths. It\'s easy!|Tom : J\'aime les maths. C\'est facile !','🏃|Jack: And I love P.E.!|Jack : Et moi, j\'adore le sport !'],
 ['My favourite subject is English.|maï féï-vreut seub-djèkt iz igng-glich','I like Maths.|aï laïk maz','I love P.E.!|aï leuv pi-i'],
 ['Subjects Song','À chanter en comptant les matières sur les doigts.','Maths and English, History too,','Geography, Science, so much to do,','P.E. makes us strong and fast,','Secondary school will be a blast!'],
 'À la maison cette semaine : parlez du collège avec votre enfant. Il nomme les matières en anglais.');

/* ---------- Unité 4 : Jobs and Occupations ---------- */
K('cm2_u4_l1','My Family\'s Jobs','Les métiers de ma famille','Aujourd\'hui, votre enfant dit le métier des membres de sa famille : « My father is a driver. ».',
 ['driver|le chauffeur|🚕|draï-veur','nurse|l\'infirmier, l\'infirmière|🧑‍⚕️|neurss','farmer|l\'agriculteur|🧑‍🌾|far-meur','tailor|le couturier|🧵|téï-leur','cook|le cuisinier|🧑‍🍳|kouk','accountant|le comptable|🧮|eu-kaoun-teunt'],
 ['Our parents\' jobs','Les métiers de nos parents','🚕|Tom: My father is a driver.|Tom : Mon père est chauffeur.','🧑‍⚕️|Tom: My mother is a nurse.|Tom : Ma mère est infirmière.','🧵|Lily: My aunt is a tailor. She makes dresses.|Lily : Ma tante est couturière. Elle fait des robes.','🧮|Lily: My uncle is an accountant.|Lily : Mon oncle est comptable.','🧑‍🍳|Jack: My grandpa is a cook!|Jack : Mon grand-père est cuisinier !'],
 ['My father is a driver.|maï fa-zeur iz eu draï-veur','My aunt is a tailor.|maï annt iz eu téï-leur','My mother is a nurse.|maï meu-zeur iz eu neurss'],
 ['Family Jobs Song','À chanter en mimant chaque métier.','My father drives, my mother cares,','My aunt makes dresses, my uncle shares,','My grandpa cooks the best rice ever,','Everyone works hard together!'],
 'À la maison cette semaine : votre enfant dit le métier de chaque adulte de la famille en anglais.');
K('cm2_u4_l2','What Do They Use?','Qu\'est-ce qu\'ils utilisent ?','Aujourd\'hui, votre enfant relie chaque métier à son outil : « A farmer uses a hoe. ».',
 ['hoe|la houe, la daba|⛏️|ho','hammer|le marteau|🔨|ha-meur','stethoscope|le stéthoscope|🩺|stè-zeu-skop','sewing machine|la machine à coudre|🧵|so-ign ma-chinn','spanner|la clé (outil)|🔧|spa-neur','scissors|les ciseaux|✂️|si-zeurz'],
 ['Tools and jobs','Outils et métiers','⛏️|Teacher: What does a farmer use?|Le professeur : Qu\'utilise un agriculteur ?','⛏️|Tom: A farmer uses a hoe.|Tom : Un agriculteur utilise une houe.','🩺|Lily: A doctor uses a stethoscope.|Lily : Un docteur utilise un stéthoscope.','🔧|Jack: A mechanic uses a spanner.|Jack : Un mécanicien utilise une clé.','✂️|Lily: And a hairdresser uses scissors!|Lily : Et un coiffeur utilise des ciseaux !'],
 ['A farmer uses a hoe.|eu far-meur you-ziz eu ho','A doctor uses a stethoscope.|eu dok-teur you-ziz eu stè-zeu-skop','What does a mechanic use?|wot deuz eu mi-ka-nik youz'],
 ['Tools Song','À chanter en mimant chaque outil.','The farmer uses a hoe, dig, dig,','The builder uses a hammer, big, big,','The doctor listens, thump, thump, thump,','The mechanic fixes, bump, bump, bump!'],
 'À la maison cette semaine : jouez aux devinettes. Vous dites un outil, votre enfant dit le métier.');
K('cm2_u4_l3','At Work','Au travail','Aujourd\'hui, votre enfant dit où travaillent les gens : « My sister works in a hospital. ».',
 ['hospital|l\'hôpital|🏥|hos-pi-teul','bank|la banque|🏦|bannk','shop|le magasin|🏪|chop','school|l\'école|🏫|skoul','garage|le garage|🚗|ga-radj','field|le champ|🌾|fild'],
 ['Where do they work?','Où travaillent-ils ?','🏥|Lily: My sister works in a hospital.|Lily : Ma sœur travaille dans un hôpital.','🏦|Tom: My uncle works in a bank.|Tom : Mon oncle travaille dans une banque.','🚗|Jack: The mechanic works in a garage.|Jack : Le mécanicien travaille dans un garage.','🌾|Lily: The farmer works in the field.|Lily : L\'agriculteur travaille dans le champ.','🏫|Tom: And our teacher works in our school!|Tom : Et notre maîtresse travaille dans notre école !'],
 ['She works in a hospital.|chi weurks inn eu hos-pi-teul','He works in a bank.|hi weurks inn eu bannk','Where does he work?|wèr deuz hi weurk'],
 ['At Work Song','À chanter en marchant vers le « travail ».','In the hospital, the nurse is there,','In the bank, they count with care,','In the garage, fix the car,','In the field, the farmers are!'],
 'À la maison cette semaine : votre enfant dit où travaille chaque adulte de la famille : « Dad works in… ».');

/* ---------- Unité 5 : Clothes and Colours ---------- */
K('cm2_u5_l1','She Is Wearing a Skirt','Elle porte une jupe','Aujourd\'hui, votre enfant décrit ce que portent les gens : « She is wearing a skirt. ». C\'est la leçon de 6e, en version facile.',
 ['skirt|la jupe|👗|skeurt','shirt|la chemise|👔|cheurt','trousers|le pantalon|👖|traou-zeurz','sandals|les sandales|🩴|sann-deulz','uniform|l\'uniforme|🎽|you-ni-form','tie|la cravate|🪢|taï'],
 ['School photo','La photo de classe','👗|Lily: Look! She is wearing a skirt.|Lily : Regarde ! Elle porte une jupe.','👔|Tom: He is wearing a shirt and a tie.|Tom : Il porte une chemise et une cravate.','🎽|Lily: We are wearing our uniforms.|Lily : Nous portons nos uniformes.','👖|Tom: The teacher is wearing black trousers.|Tom : Le professeur porte un pantalon noir.','📸|Photographer: Smile, everybody!|Le photographe : Souriez, tout le monde !'],
 ['She is wearing a skirt.|chi iz wè-rign eu skeurt','He is wearing a shirt.|hi iz wè-rign eu cheurt','Smile, everybody!|smaïl, è-vri-bo-di'],
 ['What Is She Wearing?','À chanter en montrant les habits des autres.','What is she wearing? A skirt so nice,','What is he wearing? A shirt, look twice,','What are they wearing? Uniforms blue,','What are you wearing? Tell me, do!'],
 'À la maison cette semaine : votre enfant décrit ce que porte chaque personne : « Mum is wearing… ».');
K('cm2_u5_l2','Colours I Like','Les couleurs que j\'aime','Aujourd\'hui, votre enfant dit ce qu\'il aime et n\'aime pas : « I like blue. I don\'t like brown. ».',
 ['I love…|J\'adore…|😍|aï leuv','I like…|J\'aime…|🙂|aï laïk','I don\'t like…|Je n\'aime pas…|😐|aï donnt laïk','I hate…|Je déteste…|😠|aï hèït','purple|violet|🟣|peur-peul','brown|marron|🟤|braoun'],
 ['My favourite colours','Mes couleurs préférées','😍|Lily: I love purple!|Lily : J\'adore le violet !','🙂|Tom: I like blue.|Tom : J\'aime le bleu.','😐|Lily: I don\'t like brown.|Lily : Je n\'aime pas le marron.','😠|Tom: I hate grey. It\'s sad!|Tom : Je déteste le gris. C\'est triste !','🌈|Jack: I like all the colours!|Jack : Moi, j\'aime toutes les couleurs !'],
 ['I love purple!|aï leuv peur-peul','I don\'t like brown.|aï donnt laïk braoun','I like all the colours!|aï laïk ol ze keu-leurz'],
 ['Love and Like','À chanter avec un geste pour chaque sentiment.','I love purple, I like blue,','I don\'t like brown, how about you?','I hate grey, it makes me sad,','Red and yellow make me glad!'],
 'À la maison cette semaine : demandez à chacun « What colour do you like? ». Votre enfant traduit les réponses.');
K('cm2_u5_l3','How Much Is the Cap?','Combien coûte la casquette ?','Aujourd\'hui, votre enfant achète au marché avec des prix : « How much is the cap? — It\'s ten pounds. ».',
 ['cap|la casquette|🧢|kap','trainers|les baskets|👟|tréï-neurz','bag|le sac|👜|bag','watch|la montre|⌚|wotch','sunglasses|les lunettes de soleil|🕶️|seunn-gla-siz','money|l\'argent|💷|meu-ni'],
 ['At Camden Market','Au marché de Camden','🧢|Jack: How much is the cap?|Jack : Combien coûte la casquette ?','🏷️|Seller: It\'s ten pounds.|Le vendeur : Dix livres.','👟|Jack: How much are the trainers?|Jack : Combien coûtent les baskets ?','💷|Seller: They\'re forty pounds.|Le vendeur : Quarante livres.','🙂|Jack: The cap, please. Here is the money.|Jack : La casquette, s\'il vous plaît. Voici l\'argent.'],
 ['How much is the cap?|haou meutch iz ze kap','It\'s ten pounds.|its tènn paoundz','Here is the money.|hir iz ze meu-ni'],
 ['Camden Market Song','À chanter en faisant semblant de payer.','How much is the cap? Ten pounds, please,','How much are the trainers? Forty, if you please,','A bag, a watch, sunglasses too,','Camden Market, I love you!'],
 'À la maison cette semaine : jouez au marché avec des prix en livres. Votre enfant achète et paie en anglais.');

/* ---------- Unité 6 : Food and Drinks ---------- */
K('cm2_u6_l1','What Do You Eat?','Que manges-tu ?','Aujourd\'hui, votre enfant dit ce qu\'il mange à chaque repas : « For breakfast, I eat bread. ».',
 ['breakfast|le petit-déjeuner|🥐|brèk-feust','lunch|le déjeuner|🍛|leuntch','dinner|le dîner|🍲|di-neur','bread|le pain|🍞|brèd','fish|le poisson|🐟|fich','salad|la salade|🥗|sa-leud'],
 ['Three meals','Trois repas','🥐|Tom: For breakfast, I eat bread and drink tea.|Tom : Au petit-déjeuner, je mange du pain et je bois du thé.','🍛|Tom: For lunch, I eat rice and fish.|Tom : Au déjeuner, je mange du riz et du poisson.','🍲|Tom: For dinner, I eat soup.|Tom : Au dîner, je mange de la soupe.','🥗|Lily: I often eat salad. It\'s healthy!|Lily : Je mange souvent de la salade. C\'est sain !','😋|Jack: I always eat breakfast!|Jack : Je prends toujours le petit-déjeuner !'],
 ['For lunch, I eat rice.|for leuntch, aï it raïss','I always eat breakfast.|aï ol-wéïz it brèk-feust','It\'s healthy!|its hèl-zi'],
 ['Three Meals Song','À chanter avant de manger.','Breakfast, breakfast, bread and tea,','Lunch time, rice and fish for me,','Dinner, dinner, soup so hot,','Three good meals, I like a lot!'],
 'À la maison cette semaine : à chaque repas, votre enfant dit en anglais ce qu\'il mange.');
K('cm2_u6_l2','At the Market','Au marché','Aujourd\'hui, votre enfant fait les courses en anglais : « I need some tomatoes, please. ».',
 ['some|du, des, un peu de|🧺|seum','a kilo of|un kilo de|⚖️|eu ki-lo ov','tomatoes|des tomates|🍅|teu-ma-toz','onions|des oignons|🧅|eu-nieunz','potatoes|des pommes de terre|🥔|peu-téï-toz','peppers|des piments|🌶️|pè-peurz'],
 ['Shopping list','La liste de courses','🧺|Mum: Lily, here is the shopping list.|Maman : Lily, voici la liste de courses.','🍅|Lily: Good morning! I need some tomatoes, please.|Lily : Bonjour ! Il me faut des tomates, s\'il vous plaît.','⚖️|Seller: A kilo of tomatoes?|La vendeuse : Un kilo de tomates ?','🧅|Lily: Yes, please. And some onions.|Lily : Oui, s\'il vous plaît. Et des oignons.','😀|Seller: Here you are! — Thank you!|La vendeuse : Voilà ! — Merci !'],
 ['I need some tomatoes, please.|aï nid seum teu-ma-toz, pliz','A kilo of onions.|eu ki-lo ov eu-nieunz','Here you are!|hir you ar'],
 ['Market Day','À chanter en remplissant un panier imaginaire.','Some tomatoes, some potatoes,','A kilo of onions, my mum knows,','Peppers red and peppers green,','The best market you have seen!'],
 'À la maison cette semaine : votre enfant lit la liste de courses en anglais avant d\'aller au marché.');
K('cm2_u6_l3','First, Then, Finally','D\'abord, ensuite, enfin','Aujourd\'hui, votre enfant suit une recette en étapes : « First… Then… Finally… ». C\'est la recette de l\'omelette de 6e !',
 ['first|d\'abord|1️⃣|feurst','then|ensuite|2️⃣|zènn','finally|enfin|🏁|faï-na-li','break the eggs|casser les œufs|🥚|bréïk zi ègz','mix|mélanger|🥣|miks','cook|faire cuire|🍳|kouk'],
 ['Let\'s make an omelette!','Faisons une omelette !','🥚|Dad: First, break the eggs.|Papa : D\'abord, casse les œufs.','🥣|Dad: Then, mix the eggs with a fork.|Papa : Ensuite, mélange les œufs avec une fourchette.','🧂|Lily: Then, add some salt.|Lily : Ensuite, ajoute un peu de sel.','🍳|Dad: Then, cook it in the pan.|Papa : Puis, fais-la cuire dans la poêle.','🏁|Lily: Finally, eat it! Yummy!|Lily : Enfin, mange-la ! Miam !'],
 ['First, break the eggs.|feurst, bréïk zi ègz','Then, mix the eggs.|zènn, miks zi ègz','Finally, eat it!|faï-na-li, it it'],
 ['Omelette Song','À chanter en faisant les gestes de la recette.','First, first, break the eggs,','Then, then, mix, mix, mix,','Then, then, in the pan,','Finally, eat it, yes we can!'],
 'À la maison cette semaine : faites une omelette ensemble. Votre enfant donne les étapes en anglais.');

/* ---------- Unité 7 : Health and Environment ---------- */
K('cm2_u7_l1','Take Care of Your Body','Prends soin de ton corps','Aujourd\'hui, votre enfant apprend les règles d\'hygiène avec « You must… / You mustn\'t… » comme phrases toutes faites.',
 ['You must…|Tu dois…|✅|you meust','You mustn\'t…|Tu ne dois pas…|⛔|you meu-seunt','soap|le savon|🧼|sop','toothbrush|la brosse à dents|🪥|touz-breuch','nails|les ongles|💅|néïlz','sweets|les bonbons|🍬|swits'],
 ['The nurse\'s rules','Les règles de l\'infirmière','🧼|Nurse: You must wash your hands with soap.|L\'infirmière : Tu dois te laver les mains avec du savon.','🪥|Nurse: You must brush your teeth.|L\'infirmière : Tu dois te brosser les dents.','💅|Nurse: You must cut your nails.|L\'infirmière : Tu dois te couper les ongles.','🍬|Nurse: You mustn\'t eat too many sweets.|L\'infirmière : Tu ne dois pas manger trop de bonbons.','😀|Tom: OK, I understand!|Tom : D\'accord, je comprends !'],
 ['You must wash your hands.|you meust woch yor hèndz','You mustn\'t eat too many sweets.|you meu-seunt it tou mè-ni swits','I understand!|aï eun-deur-stannd'],
 ['Must and Mustn\'t','À chanter avec le pouce levé (must) ou baissé (mustn\'t).','You must wash, you must brush,','You must eat, but don\'t rush,','You mustn\'t eat too many sweets,','Clean and healthy, from head to feet!'],
 'À la maison cette semaine : votre enfant rappelle les règles en anglais : « You must wash your hands! ».');
K('cm2_u7_l2','Stop Malaria!','Stop au paludisme !','Aujourd\'hui, votre enfant apprend les conseils pour éviter les moustiques et les maladies : « You should… ».',
 ['mosquito|le moustique|🦟|mos-ki-to','mosquito net|la moustiquaire|🛏️|mos-ki-to nèt','fever|la fièvre|🤒|fi-veur','rubbish|les déchets|🗑️|reu-bich','dirty water|l\'eau sale|💧|deur-ti wo-teur','You should…|Tu devrais…|💡|you choud'],
 ['Good advice','De bons conseils','🦟|Teacher: Mosquitoes can give you malaria.|Le professeur : Les moustiques peuvent donner le paludisme.','🛏️|Teacher: You should sleep under a mosquito net.|Le professeur : Tu devrais dormir sous une moustiquaire.','💧|Teacher: You shouldn\'t leave dirty water near your house.|Le professeur : Tu ne devrais pas laisser d\'eau sale près de chez toi.','🗑️|Lily: We should put rubbish in the bin!|Lily : Nous devrions mettre les déchets à la poubelle !','🤒|Teacher: And if you have a fever, you should see a doctor.|Le professeur : Et si tu as de la fièvre, tu devrais voir un docteur.'],
 ['You should sleep under a mosquito net.|you choud slip eun-deur eu mos-ki-to nèt','Put rubbish in the bin!|pout reu-bich inn ze binn','See a doctor!|si eu dok-teur'],
 ['Stop the Mosquito','À chanter en chassant un moustique imaginaire.','Buzz, buzz, little mosquito,','Under my net, you cannot go!','No dirty water near my door,','Malaria, no more, no more!'],
 'À la maison cette semaine : vérifiez la moustiquaire ensemble. Votre enfant dit « I sleep under a mosquito net. ».');
K('cm2_u7_l3','Clean Water','L\'eau propre','Aujourd\'hui, votre enfant apprend pourquoi il faut boire de l\'eau propre : « We have to drink clean water. ».',
 ['clean water|l\'eau propre|🚰|klinn wo-teur','boil|faire bouillir|🔥|boïl','bottle|la bouteille|🍶|bo-teul','bucket|le seau|🪣|beu-kit','cover|couvrir|🛡️|keu-veur','sick|malade|🤢|sik'],
 ['Water is life','L\'eau, c\'est la vie','🚰|Mum: We have to drink clean water.|Maman : Nous devons boire de l\'eau propre.','🤢|Mum: Dirty water can make you sick.|Maman : L\'eau sale peut te rendre malade.','🔥|Tom: So we boil the water.|Tom : Alors on fait bouillir l\'eau.','🪣|Lily: And we cover the bucket!|Lily : Et on couvre le seau !','💧|Mum: Very good. Water is life!|Maman : Très bien. L\'eau, c\'est la vie !'],
 ['We have to drink clean water.|wi hav tou drignk klinn wo-teur','Cover the bucket!|keu-veur ze beu-kit','Water is life!|wo-teur iz laïf'],
 ['Clean Water Song','À chanter en faisant semblant de boire.','Water, water, clean and clear,','Boil it, cover it, my dear,','Dirty water makes us ill,','Clean water, drink your fill!'],
 'À la maison cette semaine : votre enfant vous aide à couvrir l\'eau et dit « We have to drink clean water. ».');

/* ---------- Unité 8 : Sports and Games ---------- */
K('cm2_u8_l1','I Can Swim, I Can\'t Dance','Je sais nager, je ne sais pas danser','Aujourd\'hui, votre enfant dit ce qu\'il sait faire et ne sait pas faire : « I can swim. I can\'t dance. ».',
 ['I can…|Je sais…|✅|aï kann','I can\'t…|Je ne sais pas…|❌|aï kannt','swim|nager|🏊|swim','dance|danser|💃|dannss','play the drum|jouer du tambour|🥁|pléï ze dreumm','ride a horse|monter à cheval|🏇|raïd eu horss'],
 ['Talent show','Le spectacle des talents','🏊|Tom: I can swim very well.|Tom : Je sais très bien nager.','💃|Tom: But I can\'t dance!|Tom : Mais je ne sais pas danser !','🥁|Lily: I can play the drum.|Lily : Je sais jouer du tambour.','🏇|Jack: Can you ride a horse? — No, I can\'t.|Jack : Sais-tu monter à cheval ? — Non.','🎉|Everybody: We all have talents!|Tout le monde : Nous avons tous des talents !'],
 ['I can swim.|aï kann swim','I can\'t dance.|aï kannt dannss','Can you ride a horse?|kann you raïd eu horss'],
 ['Can You…?','À chanter en se posant des questions à deux.','Can you swim? Yes, I can!','Can you dance? No, I can\'t, I\'m a fan!','Can you play the drum? Boom, boom, yes,','Everybody\'s talent is the best!'],
 'À la maison cette semaine : votre enfant demande « Can you…? » à chaque personne et note les réponses.');
K('cm2_u8_l2','Yesterday\'s Match','Le match d\'hier','Aujourd\'hui, votre enfant apprend à raconter un match avec quelques mots du passé : « We played. We won! ».',
 ['played|a joué, avons joué|⚽|pléïd','won|a gagné, avons gagné|🏆|wonn','lost|a perdu, avons perdu|😞|lost','scored|a marqué|🥅|skord','yesterday|hier|📆|yès-teur-déï','match|le match|🏟️|match'],
 ['Great news!','Bonne nouvelle !','📆|Lily: Yesterday, we played a football match.|Lily : Hier, nous avons joué un match de football.','🥅|Lily: Tom scored a goal!|Lily : Tom a marqué un but !','🏆|Lily: We won two to one!|Lily : Nous avons gagné deux à un !','😞|Jack: The other team lost.|Jack : L\'autre équipe a perdu.','🎉|Tom: It was a great match!|Tom : C\'était un super match !'],
 ['We played a match.|wi pléïd eu match','We won!|wi wonn','I scored a goal!|aï skord eu gol'],
 ['Yesterday\'s Match','À chanter comme des supporters.','Yesterday we played, yesterday we ran,','Tom scored a goal, he\'s our man!','We won the match, two to one,','Yesterday\'s match was so much fun!'],
 'À la maison cette semaine : votre enfant raconte un match ou un jeu d\'hier avec « We played… We won… ».');
K('cm2_u8_l3','Ready for 6e!','Prêt pour la 6e !','Dernière leçon du primaire ! Votre enfant révise les phrases les plus importantes avant la 6e. Bravo à lui… et à vous !',
 ['Hello!|Bonjour !|👋|hèlo','My name is…|Je m\'appelle…|📛|maï néïm iz','Thank you!|Merci !|🙏|zènk you','Please|S\'il vous plaît|🙂|pliz','I don\'t understand.|Je ne comprends pas.|🤔|aï donnt eun-deur-stannd','Can you repeat, please?|Pouvez-vous répéter, s\'il vous plaît ?|🔁|kann you ri-pit, pliz'],
 ['The first day at secondary school','Le premier jour de 6e','🏫|Teacher: Good morning, class! Welcome to secondary school!|Le professeur : Bonjour, la classe ! Bienvenue en 6e !','📛|Tom: Good morning! My name is Tom. I\'m eleven.|Tom : Bonjour ! Je m\'appelle Tom. J\'ai onze ans.','🤔|Lily: Excuse me, I don\'t understand.|Lily : Excusez-moi, je ne comprends pas.','🔁|Lily: Can you repeat, please?|Lily : Pouvez-vous répéter, s\'il vous plaît ?','🎓|Teacher: Of course! Your English is very good!|Le professeur : Bien sûr ! Votre anglais est très bon !'],
 ['I don\'t understand.|aï donnt eun-deur-stannd','Can you repeat, please?|kann you ri-pit, pliz','I\'m ready for secondary school!|aïm rè-di for sè-keunn-deu-ri skoul'],
 ['Ready for 6e','À chanter fièrement, pour fêter la fin du primaire !','Goodbye, primary, hello, new school,','I speak English, isn\'t it cool?','Hello, thank you, please and yes,','I\'m ready now, I\'ll do my best!'],
 'Félicitations ! Votre enfant a terminé l\'anglais du primaire. Cet été, révisez ensemble les phrases de cette leçon : il entrera en 6e en avance et en confiance.');
})(window.ECOLE);
