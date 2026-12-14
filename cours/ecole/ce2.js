/* CE2 · « My World » : 8 unités, 24 leçons. L'enfant pose et répond à des questions simples, et décrit son monde en 2 ou 3 phrases toutes faites. */
(function(E){
function K(id,t,fr,parent,mots,hist,dire,chanson,maison){
  E.lessons[id]={type:'kid',titre:t,fr:fr,parent:parent,
    mots:mots.map(function(m){m=m.split('|');return {en:m[0],fr:m[1],e:m[2],p:m[3]}}),
    histoire:{titre:hist[0],fr:hist[1],lignes:hist.slice(2).map(function(l){return l.split('|')})},
    dire:dire.map(function(d){d=d.split('|');return {en:d[0],p:d[1]}}),
    chanson:{titre:chanson[0],fr:'',air:chanson[1],lignes:chanson.slice(2)},maison:maison}}
function u(n,t,fr,e){return {t:t,fr:fr,e:e,lessons:['ce2_u'+n+'_l1','ce2_u'+n+'_l2','ce2_u'+n+'_l3']}}
E.units.ce2=[u(1,'At School','À l\'école','🏫'),u(2,'At Home','À la maison','🏠'),u(3,'Time and Seasons','Le temps et les saisons','🍂'),u(4,'Jobs and Places','Les métiers et les lieux','🧭'),
 u(5,'Clothes and Shopping','Les vêtements et les courses','🛍️'),u(6,'Food and Drinks','La nourriture et les boissons','🍽️'),u(7,'Health and Nature','La santé et la nature','🌳'),u(8,'Sports and Games','Les sports et les jeux','🏅')];
E.classes.forEach(function(c){if(c.id==='ce2')c.desc='24 leçons : poser des questions, répondre, et décrire son monde en quelques phrases.'});

/* ---------- Unité 1 : At School ---------- */
K('ce2_u1_l1','School Subjects','Les matières','Aujourd\'hui, votre enfant apprend le nom des matières et dit celle qu\'il préfère : « My favourite subject is… ».',
 ['English|l\'anglais|🇬🇧|igng-glich','Maths|les maths|➗|maz','French|le français|🇫🇷|frènntch','Science|les sciences|🔬|saï-eunss','Art|le dessin|🎨|art','Music|la musique|🎵|miou-zik'],
 ['What\'s your favourite subject?','Quelle est ta matière préférée ?','❓|Tom: What\'s your favourite subject, Lily?|Tom : Quelle est ta matière préférée, Lily ?','🎨|Lily: My favourite subject is Art. I love drawing.|Lily : Ma matière préférée, c\'est le dessin. J\'adore dessiner.','➗|Tom: I like Maths. It\'s easy for me.|Tom : J\'aime les maths. C\'est facile pour moi.','🇬🇧|Sam: I like English!|Sam : J\'aime l\'anglais !','🎵|Lily: And we all like Music!|Lily : Et on aime tous la musique !'],
 ['My favourite subject is English.|maï féï-vreut seub-djèkt iz igng-glich','I like Maths.|aï laïk maz','I love drawing.|aï leuv dro-ign'],
 ['My Favourite Subject','À chanter en montrant le cahier de chaque matière.','English, Maths and Science too,','French and Art, there\'s lots to do,','Music, music, sing along,','School is fun, sing this song!'],
 'À la maison cette semaine : demandez à votre enfant « What\'s your favourite subject? » et « Why? ».');
K('ce2_u1_l2','The Alphabet','L\'alphabet','Aujourd\'hui, votre enfant apprend l\'alphabet anglais et à épeler son prénom. Les lettres ne se prononcent pas comme en français !',
 ['A|a (éï)|🅰️|éï','B|b (bi)|🅱️|bi','E|e (i)|📧|i','I|i (aï)|ℹ️|aï','O|o (o)|⭕|o','U|u (you)|⛎|you'],
 ['Spell your name!','Épelle ton prénom !','❓|Teacher: What\'s your name?|La maîtresse : Comment t\'appelles-tu ?','📛|Tom: My name is Tom.|Tom : Je m\'appelle Tom.','🔤|Teacher: How do you spell it?|La maîtresse : Comment ça s\'épelle ?','🔤|Tom: T-O-M.|Tom : T-O-M.','👏|Teacher: Very good, Tom!|La maîtresse : Très bien, Tom !'],
 ['How do you spell it?|haou dou you spèl it','T-O-M.|ti, o, èm','A, B, C!|éï, bi, si'],
 ['The Alphabet Song','La chanson traditionnelle de l\'alphabet.','A, B, C, D, E, F, G,','H, I, J, K, L, M, N, O, P,','Q, R, S, T, U, V, W, X, Y and Z,','Now I know my ABC, next time won\'t you sing with me?'],
 'À la maison cette semaine : votre enfant épelle en anglais le prénom de chaque personne de la famille.');
K('ce2_u1_l3','Numbers to One Hundred','Les nombres jusqu\'à cent','Aujourd\'hui, votre enfant apprend les dizaines : 30, 40, 50… jusqu\'à 100.',
 ['thirty|trente (30)|3️⃣0️⃣|zeur-ti','forty|quarante (40)|4️⃣0️⃣|for-ti','fifty|cinquante (50)|5️⃣0️⃣|fif-ti','sixty|soixante (60)|6️⃣0️⃣|siks-ti','eighty|quatre-vingts (80)|8️⃣0️⃣|éï-ti','one hundred|cent (100)|💯|wann heunn-dreud'],
 ['The big count','Le grand comptage','📚|Teacher: How many books are there in the library?|La maîtresse : Combien de livres y a-t-il dans la bibliothèque ?','🔢|Lily: Ten, twenty, thirty, forty, fifty…|Lily : Dix, vingt, trente, quarante, cinquante…','🔢|Tom: …sixty, seventy, eighty, ninety…|Tom : …soixante, soixante-dix, quatre-vingts, quatre-vingt-dix…','💯|Lily and Tom: One hundred books!|Lily et Tom : Cent livres !','👏|Teacher: Excellent!|La maîtresse : Excellent !'],
 ['Fifty!|fif-ti','One hundred books!|wann heunn-dreud bouks','Ten, twenty, thirty!|tènn, twèn-ti, zeur-ti'],
 ['Count by Tens','À chanter en levant les deux mains à chaque dizaine.','Ten, twenty, thirty, forty,','Fifty, sixty, seventy, eighty,','Ninety, one hundred, hip hip hooray!','Counting by tens, every day!'],
 'À la maison cette semaine : comptez de 10 en 10 jusqu\'à 100 avec votre enfant, en tapant dans les mains.');

/* ---------- Unité 2 : At Home ---------- */
K('ce2_u2_l1','Meet My Family','Voici ma famille','Aujourd\'hui, votre enfant présente sa famille en 2 ou 3 phrases : « I have two brothers. My mum is a teacher. ».',
 ['grandparents|les grands-parents|👴👵|grannd-pè-reunts','son|le fils|👦|seunn','daughter|la fille (de)|👧|do-teur','twins|les jumeaux|👯|twinnz','tall|grand (de taille)|📏|tol','short|petit (de taille)|🧒|chort'],
 ['My family','Ma famille','👨‍👩‍👧‍👦|Lily: There are five people in my family.|Lily : Il y a cinq personnes dans ma famille.','👯|Lily: I have twin brothers, Max and Leo.|Lily : J\'ai des frères jumeaux, Max et Leo.','📏|Lily: My dad is tall.|Lily : Mon papa est grand.','🧒|Lily: My mum is short. She is a nurse.|Lily : Ma maman est petite. Elle est infirmière.','👴👵|Lily: My grandparents live with us.|Lily : Mes grands-parents vivent avec nous.'],
 ['There are five people in my family.|zèr ar faïv pi-peul inn maï fa-mi-li','My dad is tall.|maï dad iz tol','I have two brothers.|aï hav tou breu-zeurz'],
 ['Family Rap','À dire en rythme, en claquant des doigts.','Mum and Dad and sister too,','Grandma, Grandpa, I love you,','Brothers, cousins, aunts and more,','My family, I adore!'],
 'À la maison cette semaine : votre enfant présente votre famille en 3 phrases, comme Lily.');
K('ce2_u2_l2','Daily Chores','Les tâches de la maison','Aujourd\'hui, votre enfant apprend les petites tâches de la maison et dit comment il aide : « I help my mum. ».',
 ['sweep|balayer|🧹|swip','wash the dishes|faire la vaisselle|🍽️|woch ze di-chiz','make my bed|faire mon lit|🛏️|méïk maï bèd','water the plants|arroser les plantes|🪴|wo-teur ze plannts','feed the cat|nourrir le chat|🐈|fid ze katt','tidy my room|ranger ma chambre|🧸|taï-di maï roum'],
 ['Saturday morning','Samedi matin','🧹|Mum: It\'s Saturday. Let\'s clean the house!|Maman : C\'est samedi. Nettoyons la maison !','🛏️|Tom: I make my bed.|Tom : Je fais mon lit.','🪴|Lily: I water the plants.|Lily : J\'arrose les plantes.','🍽️|Dad: I wash the dishes.|Papa : Je fais la vaisselle.','🐈|Tom: And I feed the cat! The house is clean!|Tom : Et je nourris le chat ! La maison est propre !'],
 ['I make my bed.|aï méïk maï bèd','I help my mum.|aï hèlp maï meum','I water the plants.|aï wo-teur ze plannts'],
 ['This Is the Way','Sur l\'air traditionnel « Here We Go Round the Mulberry Bush ».','This is the way we sweep the floor,','Sweep the floor, sweep the floor,','This is the way we sweep the floor,','On a Saturday morning!'],
 'À la maison cette semaine : à chaque petite tâche, votre enfant dit en anglais ce qu\'il fait : « I tidy my room! ».');
K('ce2_u2_l3','My Neighbourhood','Mon quartier','Aujourd\'hui, votre enfant apprend à décrire son quartier : « There is a shop near my house. ».',
 ['street|la rue|🛣️|strit','house|la maison|🏠|haouss','neighbour|le voisin, la voisine|🧑‍🤝‍🧑|néï-beur','near|près de|📍|nir','far|loin|🗺️|far','bridge|le pont|🌉|bridj'],
 ['Where I live','Là où j\'habite','🏠|Tom: I live in a small house.|Tom : J\'habite dans une petite maison.','🛣️|Tom: My street is quiet.|Tom : Ma rue est calme.','📍|Tom: There is a shop near my house.|Tom : Il y a un magasin près de chez moi.','🧑‍🤝‍🧑|Tom: My neighbour is very kind.|Tom : Mon voisin est très gentil.','🗺️|Tom: My school is not far. I walk there.|Tom : Mon école n\'est pas loin. J\'y vais à pied.'],
 ['I live in a small house.|aï liv inn eu smol haouss','There is a shop near my house.|zèr iz eu chop nir maï haouss','My school is not far.|maï skoul iz not far'],
 ['My Street Song','À chanter en marchant comme dans la rue.','Walking down my street today,','I see my neighbour, hip hooray!','A shop, a bridge, a house, a tree,','My neighbourhood is home to me!'],
 'À la maison cette semaine : pendant une promenade, votre enfant décrit le quartier : « There is a… near my house ».');

/* ---------- Unité 3 : Time and Seasons ---------- */
K('ce2_u3_l1','Half Past Seven','Sept heures et demie','Aujourd\'hui, votre enfant apprend à dire « et demie » : « It\'s half past seven ».',
 ['half past one|une heure et demie|🕜|haf past wann','half past two|deux heures et demie|🕝|haf past tou','half past three|trois heures et demie|🕞|haf past zri','half past seven|sept heures et demie|🕢|haf past sè-veun','half past nine|neuf heures et demie|🕤|haf past naïn','clock|l\'horloge|🕰️|klok'],
 ['School time','L\'heure de l\'école','🕢|Mum: It\'s half past seven. Hurry up!|Maman : Il est sept heures et demie. Dépêche-toi !','🏫|Tom: School starts at eight o\'clock.|Tom : L\'école commence à huit heures.','🕛|Lily: Lunch is at twelve o\'clock.|Lily : Le déjeuner est à midi.','🕞|Tom: School ends at half past three.|Tom : L\'école finit à trois heures et demie.','🕤|Mum: Bed time is at half past nine!|Maman : L\'heure du coucher est à neuf heures et demie !'],
 ['It\'s half past seven.|its haf past sè-veun','School starts at eight o\'clock.|skoul starts at éït o-klok','Hurry up!|heu-ri eup'],
 ['Hickory Dickory Dock','La comptine traditionnelle de l\'horloge.','Hickory, dickory, dock,','The mouse ran up the clock,','The clock struck one, the mouse ran down,','Hickory, dickory, dock!'],
 'À la maison cette semaine : quand il est « et demie », demandez « What time is it? » à votre enfant.');
K('ce2_u3_l2','The Seasons','Les saisons','Aujourd\'hui, votre enfant découvre les saisons et la météo de chaque saison dans les pays anglophones.',
 ['spring|le printemps|🌸|sprign','summer|l\'été|☀️|seu-meur','autumn|l\'automne|🍂|o-teum','winter|l\'hiver|❄️|win-teur','snow|la neige|☃️|sno','flowers|les fleurs|🌷|flaou-eurz'],
 ['Seasons in England','Les saisons en Angleterre','🌸|Emma: In spring, there are flowers.|Emma : Au printemps, il y a des fleurs.','☀️|Emma: In summer, it\'s hot. We go to the beach.|Emma : En été, il fait chaud. Nous allons à la plage.','🍂|Emma: In autumn, the leaves fall.|Emma : En automne, les feuilles tombent.','❄️|Emma: In winter, it\'s cold. There is snow!|Emma : En hiver, il fait froid. Il y a de la neige !','☃️|Emma: I make a snowman. What\'s your favourite season?|Emma : Je fais un bonhomme de neige. Quelle est ta saison préférée ?'],
 ['In summer, it\'s hot.|inn seu-meur, its hot','My favourite season is summer.|maï féï-vreut si-zeunn iz seu-meur','In winter, there is snow.|inn win-teur, zèr iz sno'],
 ['The Seasons Song','À chanter en mimant chaque saison.','Spring has flowers, pink and new,','Summer sun is shining through,','Autumn leaves fall to the ground,','Winter snow is all around!'],
 'À la maison cette semaine : demandez à votre enfant « What\'s your favourite season? » et pourquoi.');
K('ce2_u3_l3','My Week','Ma semaine','Aujourd\'hui, votre enfant dit ce qu\'il fait chaque jour : « On Monday, I go to school. ».',
 ['go to school|aller à l\'école|🏫|go tou skoul','play football|jouer au football|⚽|pléï fout-bol','visit Grandma|rendre visite à Mamie|👵|vi-zit grann-ma','go to the park|aller au parc|🏞️|go tou ze park','read books|lire des livres|📚|rid bouks','watch TV|regarder la télé|📺|wotch ti-vi'],
 ['Lily\'s week','La semaine de Lily','🏫|Lily: From Monday to Friday, I go to school.|Lily : Du lundi au vendredi, je vais à l\'école.','📚|Lily: On Wednesday afternoon, I read books.|Lily : Le mercredi après-midi, je lis des livres.','⚽|Lily: On Saturday, I play football.|Lily : Le samedi, je joue au football.','👵|Lily: On Sunday, I visit Grandma.|Lily : Le dimanche, je rends visite à Mamie.','📺|Lily: And every evening, I watch TV for a little time.|Lily : Et chaque soir, je regarde un peu la télé.'],
 ['On Monday, I go to school.|onn meunn-déï, aï go tou skoul','On Saturday, I play football.|onn sa-teur-déï, aï pléï fout-bol','On Sunday, I visit Grandma.|onn seunn-déï, aï vi-zit grann-ma'],
 ['My Week Song','À chanter en comptant les jours sur les doigts.','On Monday I go to school,','On Saturday I swim in the pool,','On Sunday I visit Gran,','Every day, I do what I can!'],
 'À la maison cette semaine : chaque soir, votre enfant dit ce qu\'il a au programme demain : « On Tuesday, I… ».');

/* ---------- Unité 4 : Jobs and Places ---------- */
K('ce2_u4_l1','Where Does She Work?','Où travaille-t-elle ?','Aujourd\'hui, votre enfant apprend à dire où travaillent les gens : « She works in a hospital. ».',
 ['hospital|l\'hôpital|🏥|hos-pi-teul','office|le bureau|🏢|o-fiss','farm|la ferme|🚜|farm','bank|la banque|🏦|bannk','restaurant|le restaurant|🍽️|rès-teu-ronnt','airport|l\'aéroport|🛫|èr-port'],
 ['Jobs and places','Métiers et lieux','🏥|Tom: My aunt is a nurse. She works in a hospital.|Tom : Ma tante est infirmière. Elle travaille dans un hôpital.','🏦|Lily: My dad works in a bank.|Lily : Mon papa travaille dans une banque.','🛫|Sam: My uncle is a pilot. He works at the airport.|Sam : Mon oncle est pilote. Il travaille à l\'aéroport.','🍽️|Tom: My mum is a chef. She works in a restaurant.|Tom : Ma maman est cheffe. Elle travaille dans un restaurant.','🚜|Lily: My grandpa works on a farm.|Lily : Mon grand-père travaille dans une ferme.'],
 ['She works in a hospital.|chi weurks inn eu hos-pi-teul','He works in a bank.|hi weurks inn eu bannk','Where does she work?|wèr deuz chi weurk'],
 ['Where Do They Work?','À chanter en mimant chaque métier.','The nurse works in the hospital,','The pilot flies at the airport,','The chef cooks in the restaurant,','And the farmer works on the farm!'],
 'À la maison cette semaine : votre enfant dit où travaillent les adultes de la famille : « Dad works in… ».');
K('ce2_u4_l2','Directions','Les directions','Aujourd\'hui, votre enfant apprend à indiquer un chemin : « Turn left! Turn right! Go straight on! ».',
 ['turn left|tourner à gauche|⬅️|teurn lèft','turn right|tourner à droite|➡️|teurn raït','go straight on|aller tout droit|⬆️|go stréït onn','stop|s\'arrêter|🛑|stop','map|la carte, le plan|🗺️|map','crossing|le passage piéton|🚸|kro-sign'],
 ['Where is the park?','Où est le parc ?','🗺️|Sam: Excuse me, where is the park?|Sam : Excusez-moi, où est le parc ?','⬆️|Lady: Go straight on.|La dame : Allez tout droit.','⬅️|Lady: Then turn left.|La dame : Puis tournez à gauche.','🚸|Lady: Stop at the crossing and look!|La dame : Arrêtez-vous au passage piéton et regardez !','😀|Sam: Thank you very much!|Sam : Merci beaucoup !'],
 ['Excuse me, where is the park?|iks-kiouz mi, wèr iz ze park','Turn left!|teurn lèft','Go straight on!|go stréït onn'],
 ['Left and Right','À chanter en tournant à gauche et à droite.','Turn left, turn right, go straight on,','Stop and look, then carry on,','At the crossing, look both ways,','Safe and happy, every day!'],
 'À la maison cette semaine : cachez un jouet et guidez votre enfant en anglais : « Go straight on! Turn left! ».');
K('ce2_u4_l3','Transport in the City','Les transports en ville','Aujourd\'hui, votre enfant découvre les transports d\'une grande ville anglaise, comme Londres.',
 ['taxi|le taxi|🚕|tak-si','underground|le métro|🚇|eun-deur-graound','double-decker bus|le bus à deux étages|🚌|deu-beul dè-keur beuss','motorbike|la moto|🏍️|mo-teur-baïk','lorry|le camion|🚚|lo-ri','helicopter|l\'hélicoptère|🚁|hè-li-kop-teur'],
 ['A trip to London','Un voyage à Londres','🚌|Tom: Look! A red double-decker bus!|Tom : Regarde ! Un bus rouge à deux étages !','🚕|Lily: And a black taxi!|Lily : Et un taxi noir !','🚇|Dad: We go by underground. It\'s fast.|Papa : Nous prenons le métro. C\'est rapide.','🚁|Tom: A helicopter in the sky!|Tom : Un hélicoptère dans le ciel !','❤️|Lily: I love London!|Lily : J\'adore Londres !'],
 ['A red double-decker bus!|eu rèd deu-beul dè-keur beuss','We go by underground.|wi go baï eun-deur-graound','I love London!|aï leuv leun-deunn'],
 ['London Song','À chanter comme si on était dans le bus.','Red bus, black taxi, in the town,','Underground goes up and down,','Helicopter in the sky,','London, London, wave goodbye!'],
 'À la maison cette semaine : montrez à votre enfant des images de Londres. Il nomme les transports en anglais.');

/* ---------- Unité 5 : Clothes and Shopping ---------- */
K('ce2_u5_l1','What Are You Wearing?','Que portes-tu ?','Aujourd\'hui, votre enfant apprend à poser la question « What are you wearing? » et à répondre.',
 ['jeans|le jean|👖|djinnz','sweater|le pull|🧶|swè-teur','sandals|les sandales|🩴|sann-deulz','uniform|l\'uniforme|🎽|you-ni-form','pyjamas|le pyjama|🌙|peu-dja-maz','trainers|les baskets|👟|tréï-neurz'],
 ['Clothes for every day','Des habits pour chaque jour','🎽|Tom: At school, I wear a uniform.|Tom : À l\'école, je porte un uniforme.','👖|Lily: On Saturday, I wear jeans and trainers.|Lily : Le samedi, je porte un jean et des baskets.','🩴|Tom: At the beach, I wear sandals.|Tom : À la plage, je porte des sandales.','🌙|Lily: At night, I wear pyjamas.|Lily : La nuit, je porte un pyjama.','❓|Tom: What are you wearing now?|Tom : Que portes-tu maintenant ?'],
 ['What are you wearing?|wot ar you wè-rign','I\'m wearing jeans.|aïm wè-rign djinnz','At night, I wear pyjamas.|at naït, aï wèr peu-dja-maz'],
 ['What Are You Wearing?','À chanter en montrant ses habits.','What are you wearing, wearing today?','I\'m wearing my trainers, let\'s go and play!','What are you wearing, wearing tonight?','I\'m wearing pyjamas, good night, sleep tight!'],
 'À la maison cette semaine : chaque matin, demandez « What are you wearing? ». Votre enfant répond « I\'m wearing… ».');
K('ce2_u5_l2','How Much Is It?','Combien ça coûte ?','Aujourd\'hui, votre enfant apprend à demander un prix : « How much is it? — It\'s five pounds. ».',
 ['How much is it?|Combien ça coûte ?|❓|haou meutch iz it','pound|la livre (monnaie)|💷|paound','cheap|pas cher|👍|tchip','expensive|cher|💎|iks-pèn-siv','price|le prix|🏷️|praïss','money|l\'argent|💰|meu-ni'],
 ['At the toy shop','Au magasin de jouets','🧸|Lily: How much is the teddy?|Lily : Combien coûte le nounours ?','💷|Shopkeeper: It\'s five pounds.|Le vendeur : Il coûte cinq livres.','🚗|Tom: How much is the red car?|Tom : Combien coûte la voiture rouge ?','💎|Shopkeeper: It\'s twenty pounds.|Le vendeur : Elle coûte vingt livres.','👍|Tom: Oh, it\'s expensive! The teddy is cheap.|Tom : Oh, elle est chère ! Le nounours n\'est pas cher.'],
 ['How much is it?|haou meutch iz it','It\'s five pounds.|its faïv paoundz','It\'s expensive!|its iks-pèn-siv'],
 ['Five Little Buns','La comptine traditionnelle de la boulangerie.','Five currant buns in a baker\'s shop,','Round and fat with a cherry on top,','Along came a boy with a penny one day,','Bought a currant bun and took it away!'],
 'À la maison cette semaine : jouez à la marchande avec des étiquettes de prix. Votre enfant demande « How much is it? ».');
K('ce2_u5_l3','In the Bag','Dans le sac','Aujourd\'hui, votre enfant apprend des accessoires et la question « Whose is this? » (À qui est-ce ?).',
 ['bag|le sac|👜|bag','watch|la montre|⌚|wotch','glasses|les lunettes|👓|gla-siz','umbrella|le parapluie|☂️|eum-brè-la','wallet|le portefeuille|👛|wo-leut','keys|les clés|🔑|kiz'],
 ['Whose is this?','À qui est-ce ?','🔑|Mum: Whose keys are these?|Maman : À qui sont ces clés ?','👨|Dad: They\'re my keys!|Papa : Ce sont mes clés !','👓|Lily: Whose glasses are these?|Lily : À qui sont ces lunettes ?','👵|Grandma: They\'re mine, thank you!|Mamie : Ce sont les miennes, merci !','⌚|Tom: And this watch is mine!|Tom : Et cette montre est à moi !'],
 ['Whose is this?|houz iz ziss','It\'s mine!|its maïn','They\'re my keys.|zèr maï kiz'],
 ['Whose Is This?','À chanter en montrant des objets de la famille.','Whose is this? Whose is this?','It\'s my watch, it\'s my watch!','Whose are these? Whose are these?','They\'re my keys, my keys, yes please!'],
 'À la maison cette semaine : montrez des objets de la famille et demandez « Whose is this? ». Votre enfant répond « It\'s Dad\'s! ».');

/* ---------- Unité 6 : Food and Drinks ---------- */
K('ce2_u6_l1','I\'m Hungry!','J\'ai faim !','Aujourd\'hui, votre enfant apprend à dire qu\'il a faim ou soif et à proposer : « Would you like…? ».',
 ['hungry|qui a faim|🤤|heugn-gri','thirsty|qui a soif|🥵|zeurs-ti','Would you like…?|Voudrais-tu… ?|🙋|woud you laïk','Yes, please.|Oui, s\'il te plaît.|👍|yès, pliz','No, thank you.|Non, merci.|🙅|no, zènk you','snack|le goûter|🍪|snak'],
 ['Snack time','L\'heure du goûter','🤤|Tom: Mum, I\'m hungry!|Tom : Maman, j\'ai faim !','🍪|Mum: Would you like a biscuit?|Maman : Voudrais-tu un biscuit ?','👍|Tom: Yes, please!|Tom : Oui, s\'il te plaît !','🥵|Lily: I\'m thirsty. Can I have some water?|Lily : J\'ai soif. Je peux avoir de l\'eau ?','🙅|Mum: Would you like a cake, Lily? — No, thank you.|Maman : Voudrais-tu un gâteau, Lily ? — Non, merci.'],
 ['I\'m hungry!|aïm heugn-gri','Would you like a biscuit?|woud you laïk eu bis-kit','No, thank you.|no, zènk you'],
 ['Polly Put the Kettle On','La comptine traditionnelle de l\'heure du thé.','Polly put the kettle on,','Polly put the kettle on,','Polly put the kettle on,','We\'ll all have tea!'],
 'À la maison cette semaine : au goûter, proposez avec « Would you like…? ». Votre enfant répond « Yes, please » ou « No, thank you ».');
K('ce2_u6_l2','Meals of the Day','Les repas de la journée','Aujourd\'hui, votre enfant apprend les repas et dit ce qu\'il mange : « For lunch, I eat rice and fish. ».',
 ['breakfast|le petit-déjeuner|🥣|brèk-feust','lunch|le déjeuner|🍛|leuntch','dinner|le dîner|🍲|di-neur','soup|la soupe|🍜|soup','meat|la viande|🥩|mit','vegetables|les légumes|🥦|vèdj-teu-beulz'],
 ['Three meals','Trois repas','🥣|Lily: For breakfast, I eat porridge and drink milk.|Lily : Au petit-déjeuner, je mange de la bouillie et je bois du lait.','🍛|Lily: For lunch, I eat rice and fish.|Lily : Au déjeuner, je mange du riz et du poisson.','🍲|Lily: For dinner, I eat soup and vegetables.|Lily : Au dîner, je mange de la soupe et des légumes.','🥩|Tom: I eat meat for dinner.|Tom : Je mange de la viande au dîner.','😋|Tom and Lily: Three meals a day!|Tom et Lily : Trois repas par jour !'],
 ['For lunch, I eat rice.|for leuntch, aï it raïss','For breakfast, I drink milk.|for brèk-feust, aï drignk milk','Three meals a day!|zri milz eu déï'],
 ['Meal Time Song','À chanter avant les repas.','Breakfast in the morning, yum, yum, yum,','Lunch at noon for my tum, tum, tum,','Dinner in the evening, then to bed,','Three good meals keep me well fed!'],
 'À la maison cette semaine : à chaque repas, votre enfant dit « For breakfast / lunch / dinner, I eat… ».');
K('ce2_u6_l3','Let\'s Make a Fruit Salad','Faisons une salade de fruits','Aujourd\'hui, votre enfant suit une petite recette en anglais : « Cut the banana. Mix it. ».',
 ['cut|couper|🔪|keut','mix|mélanger|🥄|miks','put|mettre|👐|pout','bowl|le saladier, le bol|🥣|bôl','pineapple|l\'ananas|🍍|païn-a-peul','mango|la mangue|🥭|mann-go'],
 ['Fruit salad','La salade de fruits','🥣|Mum: Take a big bowl.|Maman : Prends un grand saladier.','🔪|Mum: Cut the banana and the mango.|Maman : Coupe la banane et la mangue.','👐|Lily: I put the pineapple in the bowl.|Lily : Je mets l\'ananas dans le saladier.','🥄|Tom: Now I mix it!|Tom : Maintenant, je mélange !','😋|Mum: It\'s ready. Enjoy!|Maman : C\'est prêt. Bon appétit !'],
 ['Cut the banana.|keut ze ba-na-na','Mix it!|miks it','It\'s ready!|its rè-di'],
 ['Fruit Salad Song','À chanter en faisant les gestes de la recette.','Cut, cut, cut the fruit,','Mango, banana, pineapple too,','Put it in the bowl and mix, mix, mix,','Fruit salad, yummy, quick, quick, quick!'],
 'À la maison cette semaine : préparez une vraie salade de fruits ensemble en donnant les consignes en anglais.');

/* ---------- Unité 7 : Health and Nature ---------- */
K('ce2_u7_l1','Healthy Habits','Les bonnes habitudes','Aujourd\'hui, votre enfant apprend les bonnes habitudes pour être en bonne santé : « I wash my hands before lunch. ».',
 ['wash my hands|me laver les mains|🧼|woch maï hèndz','brush my teeth|me brosser les dents|🪥|breuch maï tiz','sleep well|bien dormir|😴|slip wèl','drink water|boire de l\'eau|💧|drignk wo-teur','eat fruit|manger des fruits|🍎|it frout','do sport|faire du sport|🏃|dou sport'],
 ['Strong and healthy','Fort et en bonne santé','🧼|Tom: I wash my hands before lunch.|Tom : Je me lave les mains avant le déjeuner.','🪥|Lily: I brush my teeth twice a day.|Lily : Je me brosse les dents deux fois par jour.','💧|Tom: I drink water every day.|Tom : Je bois de l\'eau tous les jours.','🏃|Lily: I do sport on Saturday.|Lily : Je fais du sport le samedi.','😴|Tom and Lily: And we sleep well!|Tom et Lily : Et nous dormons bien !'],
 ['I wash my hands before lunch.|aï woch maï hèndz bi-for leuntch','I drink water every day.|aï drignk wo-teur è-vri déï','I sleep well.|aï slip wèl'],
 ['Healthy Habits Song','À chanter en faisant chaque geste.','Wash your hands, brush your teeth,','Drink your water, eat your treat,','Run and jump and sleep at night,','Healthy habits, feel all right!'],
 'À la maison cette semaine : chaque soir, votre enfant dit une bonne habitude qu\'il a eue dans la journée.');
K('ce2_u7_l2','In the Garden','Dans le jardin','Aujourd\'hui, votre enfant apprend les mots de la nature et du jardin.',
 ['tree|l\'arbre|🌳|tri','flower|la fleur|🌻|flaou-eur','grass|l\'herbe|🌿|grass','leaf|la feuille|🍃|lif','butterfly|le papillon|🦋|beu-teur-flaï','bee|l\'abeille|🐝|bi'],
 ['Grandpa\'s garden','Le jardin de Grand-père','🌳|Grandpa: Look at this big tree!|Grand-père : Regarde ce grand arbre !','🌻|Lily: What a beautiful flower!|Lily : Quelle belle fleur !','🦋|Tom: A butterfly! It\'s yellow and black.|Tom : Un papillon ! Il est jaune et noir.','🐝|Grandpa: Be careful, it\'s a bee!|Grand-père : Attention, c\'est une abeille !','🌿|Lily: I love the green grass.|Lily : J\'adore l\'herbe verte.'],
 ['What a beautiful flower!|wot eu biou-ti-feul flaou-eur','A butterfly!|eu beu-teur-flaï','Be careful!|bi kèr-feul'],
 ['Ring-a-Ring o\' Roses','La ronde traditionnelle, à danser en cercle.','Ring-a-ring o\' roses,','A pocket full of posies,','A-tishoo! A-tishoo!','We all fall down!'],
 'À la maison cette semaine : dans un jardin ou un parc, votre enfant nomme en anglais ce qu\'il voit.');
K('ce2_u7_l3','Save the Planet','Protégeons la planète','Aujourd\'hui, votre enfant apprend les gestes pour protéger la nature : « Don\'t throw rubbish! ».',
 ['planet|la planète|🌍|pla-nit','rubbish|les déchets|🗑️|reu-bich','recycle|recycler|♻️|ri-saï-keul','plant a tree|planter un arbre|🌱|plannt eu tri','turn off the light|éteindre la lumière|💡|teurn of ze laït','save water|économiser l\'eau|🚰|séïv wo-teur'],
 ['Planet heroes','Les héros de la planète','🌍|Teacher: Let\'s save the planet!|La maîtresse : Protégeons la planète !','🗑️|Tom: Don\'t throw rubbish on the ground!|Tom : Ne jetez pas les déchets par terre !','♻️|Lily: Recycle bottles and paper.|Lily : Recyclez les bouteilles et le papier.','💡|Sam: Turn off the light!|Sam : Éteignez la lumière !','🌱|Teacher: And plant a tree. Well done, planet heroes!|La maîtresse : Et plantez un arbre. Bravo, les héros de la planète !'],
 ['Let\'s save the planet!|lèts séïv ze pla-nit','Don\'t throw rubbish!|donnt zro reu-bich','Turn off the light!|teurn of ze laït'],
 ['Planet Song','À chanter en faisant le tour de la Terre avec les bras.','Reduce, reuse, recycle too,','Save the water, it\'s up to you,','Plant a tree and turn off the light,','Save our planet, day and night!'],
 'À la maison cette semaine : votre enfant devient « planet hero » : il éteint les lumières et dit « Turn off the light! ».');

/* ---------- Unité 8 : Sports and Games ---------- */
K('ce2_u8_l1','Can You Play Tennis?','Sais-tu jouer au tennis ?','Aujourd\'hui, votre enfant apprend des sports et la question « Can you play…? — Yes, I can / No, I can\'t ».',
 ['tennis|le tennis|🎾|tè-niss','basketball|le basket|🏀|bas-keut-bol','volleyball|le volley|🏐|vo-li-bol','table tennis|le ping-pong|🏓|téï-beul tè-niss','skating|le patin|⛸️|skéï-tign','swimming|la natation|🏊|swi-mign'],
 ['Sports day','La journée du sport','🎾|Tom: Can you play tennis, Lily?|Tom : Sais-tu jouer au tennis, Lily ?','👍|Lily: Yes, I can!|Lily : Oui !','🏀|Lily: Can you play basketball?|Lily : Sais-tu jouer au basket ?','🙅|Tom: No, I can\'t. But I can swim!|Tom : Non. Mais je sais nager !','🏓|Sam: Let\'s play table tennis together!|Sam : Jouons au ping-pong ensemble !'],
 ['Can you play tennis?|kann you pléï tè-niss','Yes, I can!|yès, aï kann','No, I can\'t.|no, aï kannt'],
 ['Sports Song','À chanter en mimant chaque sport.','Can you play tennis? Yes, I can!','Can you play basketball? Yes, I can!','Can you skate? No, I can\'t,','But I can swim like a fish in a tank!'],
 'À la maison cette semaine : demandez « Can you play…? » pour plusieurs sports. Votre enfant répond honnêtement !');
K('ce2_u8_l2','Playground Games','Les jeux de la cour','Aujourd\'hui, votre enfant apprend les jeux de la récréation et la phrase « Let\'s play…! ».',
 ['tag|le jeu du chat (loup)|🏃|tag','hopscotch|la marelle|🔢|hop-skotch','marbles|les billes|🔮|mar-beulz','skipping|la corde à sauter|🪢|ski-pign','hide-and-seek|cache-cache|🙈|haïd-ènd-sik','playground|la cour de récréation|🎠|pléï-graound'],
 ['Break time','La récréation','🎠|Tom: It\'s break time! Let\'s go to the playground!|Tom : C\'est la récré ! Allons dans la cour !','🙈|Lily: Let\'s play hide-and-seek!|Lily : Jouons à cache-cache !','🔢|Sam: No, let\'s play hopscotch.|Sam : Non, jouons à la marelle.','🔮|Tom: I want to play marbles.|Tom : Je veux jouer aux billes.','🏃|Lily: OK, first tag. You\'re it, Tom!|Lily : D\'accord, d\'abord le jeu du chat. C\'est toi le chat, Tom !'],
 ['Let\'s play hide-and-seek!|lèts pléï haïd-ènd-sik','I want to play marbles.|aï wonnt tou pléï mar-beulz','You\'re it!|your it'],
 ['Let\'s Play Song','À chanter pendant la récréation.','Let\'s play tag, run, run, run,','Let\'s play marbles, it\'s so fun,','Hopscotch, skipping, hide and seek,','Playground games every week!'],
 'À la maison cette semaine : jouez à un jeu de la cour (marelle, chat…) en comptant et en parlant en anglais.');
K('ce2_u8_l3','Music and Instruments','La musique et les instruments','Aujourd\'hui, votre enfant apprend les instruments de musique et la phrase « I can play the… ».',
 ['guitar|la guitare|🎸|gui-tar','drum|le tambour|🥁|dreumm','piano|le piano|🎹|pi-a-no','violin|le violon|🎻|vaï-o-linn','trumpet|la trompette|🎺|treumm-pit','saxophone|le saxophone|🎷|sak-seu-fon'],
 ['The school band','L\'orchestre de l\'école','🎸|Tom: I can play the guitar.|Tom : Je sais jouer de la guitare.','🥁|Sam: I can play the drum. Boom, boom!|Sam : Je sais jouer du tambour. Boum, boum !','🎹|Lily: I can play the piano.|Lily : Je sais jouer du piano.','🎺|Teacher: Who can play the trumpet?|Le professeur : Qui sait jouer de la trompette ?','🎵|Everybody: Let\'s play music together!|Tout le monde : Jouons de la musique ensemble !'],
 ['I can play the guitar.|aï kann pléï ze gui-tar','Boom, boom!|boum, boum','Let\'s play music!|lèts pléï miou-zik'],
 ['The Band Song','À chanter en mimant chaque instrument.','Boom, boom, boom goes the big drum,','Strum, strum, strum, the guitar is fun,','Toot, toot, toot goes the trumpet so bright,','Play the piano, morning and night!'],
 'À la maison cette semaine : fabriquez un tambour avec une boîte. Votre enfant joue et dit « I can play the drum! ».');
})(window.ECOLE);
