/* CP1 · « My First English » : unités 2 à 8 (l'unité 1 est dans data.js).
   Format court : mots "anglais|français|emoji|prononciation", histoire "emoji|Nom: phrase|traduction". */
(function(E){
function K(id,t,fr,parent,mots,hist,dire,chanson,maison){
  E.lessons[id]={type:'kid',titre:t,fr:fr,parent:parent,
    mots:mots.map(function(m){m=m.split('|');return {en:m[0],fr:m[1],e:m[2],p:m[3]}}),
    histoire:{titre:hist[0],fr:hist[1],lignes:hist.slice(2).map(function(l){return l.split('|')})},
    dire:dire.map(function(d){d=d.split('|');return {en:d[0],p:d[1]}}),
    chanson:{titre:chanson[0],fr:'',air:chanson[1],lignes:chanson.slice(2)},maison:maison}}
var U=[
 {t:'At Home',fr:'À la maison',e:'🏠',lessons:['cp1_u2_l1','cp1_u2_l2','cp1_u2_l3']},
 {t:'Time and Days',fr:'Le temps et les jours',e:'📅',lessons:['cp1_u3_l1','cp1_u3_l2','cp1_u3_l3']},
 {t:'Jobs',fr:'Les métiers',e:'👩‍⚕️',lessons:['cp1_u4_l1','cp1_u4_l2','cp1_u4_l3']},
 {t:'Colours and Clothes',fr:'Les couleurs et les vêtements',e:'🎨',lessons:['cp1_u5_l1','cp1_u5_l2','cp1_u5_l3']},
 {t:'Food and Drinks',fr:'La nourriture et les boissons',e:'🍎',lessons:['cp1_u6_l1','cp1_u6_l2','cp1_u6_l3']},
 {t:'My Body',fr:'Mon corps',e:'🧍',lessons:['cp1_u7_l1','cp1_u7_l2','cp1_u7_l3']},
 {t:'Play and Animals',fr:'Les jeux et les animaux',e:'⚽',lessons:['cp1_u8_l1','cp1_u8_l2','cp1_u8_l3']}
];
E.units.cp1=E.units.cp1.concat(U);

/* ---------- Unité 2 : At Home ---------- */
K('cp1_u2_l1','My Family','Ma famille','Aujourd\'hui, votre enfant apprend à nommer les membres de sa famille. Montrez-lui des photos de famille : il dit « Mum! », « Dad! » en montrant chaque personne.',
 ['mum|maman|👩|meum','dad|papa|👨|dad','sister|la sœur|👧|sis-teur','brother|le frère|👦|breu-zeur','baby|le bébé|👶|béï-bi','grandma|la grand-mère|👵|grann-ma'],
 ['Tom\'s family','La famille de Tom','👩|Tom: This is my mum.|Tom : Voici ma maman.','👨|Tom: This is my dad.|Tom : Voici mon papa.','👧|Tom: This is my sister, Lily.|Tom : Voici ma sœur, Lily.','👶|Tom: This is the baby!|Tom : Voici le bébé !','👵|Tom: And this is Grandma!|Tom : Et voici Mamie !'],
 ['Mum!|meum','Dad!|dad','This is my mum.|ziss iz maï meum'],
 ['The Family Song','À chanter sur l\'air de « Frère Jacques ».','Where is Mummy? Where is Mummy?','Here I am! Here I am!','Where is Daddy? Where is Daddy?','Here I am! Here I am!'],
 'À la maison cette semaine : au moment du repas, votre enfant présente chaque personne à table en anglais : « Mum! Dad! Sister! »');
K('cp1_u2_l2','My House','Ma maison','Aujourd\'hui, votre enfant apprend les mots de la maison. Faites le tour de la maison avec lui : il touche la porte et dit « door! », la fenêtre et dit « window! ».',
 ['house|la maison|🏠|haouss','door|la porte|🚪|dor','window|la fenêtre|🪟|win-do','bed|le lit|🛏️|bèd','table|la table|🍽️|téï-beul','chair|la chaise|🪑|tchèr'],
 ['Lily\'s house','La maison de Lily','🏠|Lily: My house!|Lily : Ma maison !','🚪|Lily: A door.|Lily : Une porte.','🪟|Lily: A window.|Lily : Une fenêtre.','🛏️|Tom: A bed!|Tom : Un lit !','🪑|Tom: A table and a chair!|Tom : Une table et une chaise !'],
 ['My house!|maï haouss','A door!|eu dor','A bed!|eu bèd'],
 ['The House Song','À chanter en montrant chaque objet de la maison.','This is my house, my house, my house,','A door, a window, a door, a window,','A table, a chair, a bed for me,','This is my house, come and see!'],
 'À la maison cette semaine : jouez à « Touch the… ». Vous dites « Touch the door! », votre enfant court toucher la porte.');
K('cp1_u2_l3','In the Kitchen','Dans la cuisine','Aujourd\'hui, votre enfant apprend les objets de la cuisine. Mettez la table ensemble en anglais : il pose chaque objet en disant son nom.',
 ['cup|la tasse|☕|keup','plate|l\'assiette|🍽️|pléït','spoon|la cuillère|🥄|spoun','fork|la fourchette|🍴|fork','bowl|le bol|🥣|bôl','pan|la poêle|🍳|pann'],
 ['Breakfast time','L\'heure du petit-déjeuner','🍳|Mum: A pan.|Maman : Une poêle.','🍽️|Lily: A plate.|Lily : Une assiette.','🥄|Tom: A spoon.|Tom : Une cuillère.','🥣|Lily: A bowl.|Lily : Un bol.','☕|Mum: And a cup for Dad!|Maman : Et une tasse pour Papa !'],
 ['A cup!|eu keup','A spoon!|eu spoun','A plate and a fork!|eu pléït ènd eu fork'],
 ['The Kitchen Song','À chanter en tapant doucement sur la table.','Cup, cup, cup, a cup for me,','Plate, plate, plate, for my tea,','Spoon and fork, a bowl, a pan,','In the kitchen with my mum!'],
 'À la maison cette semaine : au petit-déjeuner, demandez « Spoon, please! » et votre enfant vous donne la cuillère.');

/* ---------- Unité 3 : Time and Days ---------- */
K('cp1_u3_l1','Day and Night','Le jour et la nuit','Aujourd\'hui, votre enfant apprend les mots du jour et de la nuit. Le soir, montrez-lui la lune et les étoiles en disant les mots anglais.',
 ['sun|le soleil|☀️|seunn','moon|la lune|🌙|moun','star|l\'étoile|⭐|star','day|le jour|🌞|déï','night|la nuit|🌃|naït','sleep|dormir|😴|slip'],
 ['Good night, Tom!','Bonne nuit, Tom !','☀️|Lily: The sun! It\'s day.|Lily : Le soleil ! C\'est le jour.','🌙|Tom: The moon! It\'s night.|Tom : La lune ! C\'est la nuit.','⭐|Lily: A star!|Lily : Une étoile !','😴|Tom: I sleep.|Tom : Je dors.','🌃|Mum: Good night, Tom!|Maman : Bonne nuit, Tom !'],
 ['Good morning!|goud mor-nign','Good night!|goud naït','The sun!|ze seunn'],
 ['The Star Song','À chanter doucement, comme une berceuse.','Sun in the day, sun in the day,','Moon at night, moon at night,','Little star, little star,','Good night, good night!'],
 'À la maison cette semaine : dites « Good morning! » le matin et « Good night! » le soir. Votre enfant répond en anglais.');
K('cp1_u3_l2','Seven, Eight, Nine, Ten!','Sept, huit, neuf, dix !','Aujourd\'hui, votre enfant apprend à compter de 7 à 10, puis de 1 à 10. Comptez ensemble ses doigts, ses jouets ou les marches.',
 ['seven|sept (7)|7️⃣|sè-veun','eight|huit (8)|8️⃣|éït','nine|neuf (9)|9️⃣|naïn','ten|dix (10)|🔟|tènn','one|un (1)|1️⃣|wann','five|cinq (5)|5️⃣|faïv'],
 ['Ten fingers','Dix doigts','🖐️|Tom: One, two, three, four, five!|Tom : Un, deux, trois, quatre, cinq !','🖐️|Lily: Six, seven, eight, nine, ten!|Lily : Six, sept, huit, neuf, dix !','🙌|Tom: Ten fingers!|Tom : Dix doigts !','⭐|Lily: Seven stars!|Lily : Sept étoiles !','🎈|Tom: Eight balloons!|Tom : Huit ballons !'],
 ['Seven, eight, nine, ten!|sè-veun, éït, naïn, tènn','Ten fingers!|tènn fign-geurz','One to ten!|wann tou tènn'],
 ['The Ten Song','À chanter en levant un doigt à chaque chiffre.','One, two, three, four, five,','Six, seven, eight, nine, ten!','Count with me, count with me,','Let\'s count again!'],
 'À la maison cette semaine : comptez jusqu\'à 10 en anglais avant chaque repas, en levant les doigts.');
K('cp1_u3_l3','Happy Birthday!','Joyeux anniversaire !','Aujourd\'hui, votre enfant apprend les mots de l\'anniversaire. Si un anniversaire arrive dans la famille, il pourra chanter en anglais !',
 ['cake|le gâteau|🎂|kéïk','candle|la bougie|🕯️|kann-deul','gift|le cadeau|🎁|gift','balloon|le ballon de baudruche|🎈|ba-loun','party|la fête|🥳|par-ti','happy|content, joyeux|😀|ha-pi'],
 ['Lily\'s birthday','L\'anniversaire de Lily','🥳|Tom: A party!|Tom : Une fête !','🎂|Mum: A cake!|Maman : Un gâteau !','🕯️|Dad: Six candles!|Papa : Six bougies !','🎁|Tom: A gift for you, Lily!|Tom : Un cadeau pour toi, Lily !','😀|All: Happy birthday, Lily!|Tous : Joyeux anniversaire, Lily !'],
 ['Happy birthday!|ha-pi beurz-déï','A cake!|eu kéïk','A gift for you!|eu gift for you'],
 ['Birthday Song','À chanter sur l\'air de « Joyeux anniversaire » en changeant le prénom.','Happy birthday, happy day,','Cake and candles, hip hip hooray!','Gifts and balloons, a party for you,','Happy birthday, we love you!'],
 'À la maison cette semaine : jouez à la fête d\'anniversaire avec ses jouets. Il dit « Happy birthday, Teddy! » et offre un « gift ».');

/* ---------- Unité 4 : Jobs ---------- */
K('cp1_u4_l1','The Doctor','Le docteur','Aujourd\'hui, votre enfant apprend ses premiers métiers. Demandez-lui : « Qui soigne les malades ? » Il répond « Doctor! ».',
 ['doctor|le docteur|👩‍⚕️|dok-teur','nurse|l\'infirmier, l\'infirmière|🧑‍⚕️|neurss','cook|le cuisinier|🧑‍🍳|kouk','farmer|le fermier|🧑‍🌾|far-meur','driver|le chauffeur|🚕|draï-veur','teacher|le maître, la maîtresse|👩‍🏫|ti-tcheur'],
 ['Who is it?','Qui est-ce ?','👩‍⚕️|Tom: She is a doctor.|Tom : C\'est une docteure.','🧑‍🍳|Lily: He is a cook.|Lily : C\'est un cuisinier.','🧑‍🌾|Tom: He is a farmer.|Tom : C\'est un fermier.','🚕|Lily: She is a driver.|Lily : C\'est une chauffeuse.','👩‍🏫|Tom: And she is my teacher!|Tom : Et c\'est ma maîtresse !'],
 ['A doctor!|eu dok-teur','A farmer!|eu far-meur','She is a nurse.|chi iz eu neurss'],
 ['The Jobs Song','À chanter en mimant chaque métier.','Doctor, doctor, help me please,','Farmer, farmer, plant the trees,','Cook, cook, cook my food,','Driver, driver, drive me to school!'],
 'À la maison cette semaine : jouez aux devinettes. Vous mimez un métier, votre enfant dit le mot anglais.');
K('cp1_u4_l2','Where Do They Work?','Où travaillent-ils ?','Aujourd\'hui, votre enfant apprend les lieux de travail. Quand vous passez devant une école ou un hôpital, demandez-lui le mot anglais.',
 ['hospital|l\'hôpital|🏥|hos-pi-teul','school|l\'école|🏫|skoul','farm|la ferme|🚜|farm','shop|le magasin|🏪|chop','kitchen|la cuisine|🍳|kit-chinn','bus|le bus|🚌|beuss'],
 ['At work','Au travail','🏥|Lily: The doctor is in the hospital.|Lily : Le docteur est à l\'hôpital.','🏫|Tom: The teacher is in the school.|Tom : La maîtresse est à l\'école.','🚜|Lily: The farmer is on the farm.|Lily : Le fermier est à la ferme.','🏪|Tom: Mum is in the shop.|Tom : Maman est au magasin.','🚌|Lily: The driver is in the bus.|Lily : Le chauffeur est dans le bus.'],
 ['The hospital!|ze hos-pi-teul','The farm!|ze farm','A big shop!|eu big chop'],
 ['Where Do You Work?','À chanter en marchant sur place.','Where do you work? At the school!','Where do you work? At the farm!','Hospital, kitchen, shop and bus,','Everybody works for us!'],
 'À la maison cette semaine : quand vous sortez, montrez les lieux et dites leur nom anglais : « shop », « school », « bus ».');
K('cp1_u4_l3','When I Grow Up','Quand je serai grand','Aujourd\'hui, votre enfant apprend d\'autres métiers et dit ce qu\'il veut faire plus tard. Demandez-lui son métier de rêve !',
 ['police officer|le policier|👮|po-liss o-fi-seur','firefighter|le pompier|🧑‍🚒|faï-eur-faï-teur','pilot|le pilote|🧑‍✈️|paï-leut','singer|le chanteur|🧑‍🎤|sign-geur','builder|le maçon|👷|bil-deur','artist|l\'artiste|🧑‍🎨|ar-tist'],
 ['My dream job','Le métier de mes rêves','🧑‍✈️|Tom: I want to be a pilot!|Tom : Je veux être pilote !','🧑‍🎨|Lily: I want to be an artist!|Lily : Je veux être artiste !','👮|Tom: A police officer!|Tom : Un policier !','🧑‍🚒|Lily: A firefighter!|Lily : Une pompière !','😀|Tom and Lily: Great jobs!|Tom et Lily : De super métiers !'],
 ['A pilot!|eu paï-leut','I want to be a doctor.|aï wonnt tou bi eu dok-teur','A singer!|eu sign-geur'],
 ['When I Grow Up','À chanter en faisant un geste pour chaque métier.','When I grow up, what will I be?','A pilot flying high and free,','A singer, a builder, an artist too,','I can be anything, so can you!'],
 'À la maison cette semaine : demandez à votre enfant « What do you want to be? ». Il répond « I want to be a… ».');

/* ---------- Unité 5 : Colours and Clothes ---------- */
K('cp1_u5_l1','Red, Blue, Yellow','Rouge, bleu, jaune','Aujourd\'hui, votre enfant apprend ses premières couleurs. Prenez ses crayons de couleur : il montre chaque couleur en disant le mot.',
 ['red|rouge|🔴|rèd','blue|bleu|🔵|blou','yellow|jaune|🟡|yè-lo','green|vert|🟢|grinn','apple|la pomme|🍎|a-peul','sky|le ciel|🌤️|skaï'],
 ['Colours everywhere','Des couleurs partout','🍎|Lily: A red apple.|Lily : Une pomme rouge.','🌤️|Tom: A blue sky.|Tom : Un ciel bleu.','🟡|Lily: A yellow sun.|Lily : Un soleil jaune.','🌳|Tom: A green tree.|Tom : Un arbre vert.','🌈|Tom and Lily: Colours!|Tom et Lily : Des couleurs !'],
 ['Red!|rèd','Blue and yellow!|blou ènd yè-lo','A green tree!|eu grinn tri'],
 ['The Colour Song','À chanter en montrant chaque couleur.','Red and blue and yellow too,','Green like grass, I love you,','Colours, colours, look and see,','Colours for you and me!'],
 'À la maison cette semaine : jouez à « Find something red! ». Votre enfant cherche un objet de la bonne couleur dans la maison.');
K('cp1_u5_l2','Black, White, Pink','Noir, blanc, rose','Aujourd\'hui, votre enfant apprend d\'autres couleurs. Montrez-lui des vêtements de la maison et demandez « What colour? ».',
 ['black|noir|⚫|blak','white|blanc|⚪|waït','pink|rose|🩷|pignk','orange|orange|🟠|o-rinndj','brown|marron|🟤|braoun','purple|violet|🟣|peur-peul'],
 ['The rainbow','L\'arc-en-ciel','🐈‍⬛|Tom: A black cat.|Tom : Un chat noir.','☁️|Lily: A white cloud.|Lily : Un nuage blanc.','🐷|Tom: A pink pig.|Tom : Un cochon rose.','🍊|Lily: An orange orange!|Lily : Une orange orange !','🍫|Tom: Brown chocolate! Yummy!|Tom : Du chocolat marron ! Miam !'],
 ['Black and white!|blak ènd waït','A pink pig!|eu pignk pig','Orange!|o-rinndj'],
 ['What Colour Is It?','À chanter en levant un crayon de couleur.','What colour is it? Black and white!','What colour is it? Pink and bright!','Orange, brown and purple too,','I know my colours, yes I do!'],
 'À la maison cette semaine : en rangeant le linge, demandez « What colour? ». Votre enfant répond en anglais.');
K('cp1_u5_l3','My Clothes','Mes vêtements','Aujourd\'hui, votre enfant apprend le nom des vêtements. Le matin, en l\'habillant, nommez chaque vêtement en anglais.',
 ['shirt|la chemise|👕|cheurt','dress|la robe|👗|drèss','shoes|les chaussures|👟|chouz','hat|le chapeau|👒|hatt','socks|les chaussettes|🧦|soks','trousers|le pantalon|👖|traou-zeurz'],
 ['Getting dressed','On s\'habille','👕|Tom: My blue shirt.|Tom : Ma chemise bleue.','👖|Tom: My trousers.|Tom : Mon pantalon.','🧦|Tom: My socks and my shoes.|Tom : Mes chaussettes et mes chaussures.','👗|Lily: My pink dress!|Lily : Ma robe rose !','👒|Lily: And my yellow hat!|Lily : Et mon chapeau jaune !'],
 ['My shirt!|maï cheurt','A pink dress!|eu pignk drèss','My shoes!|maï chouz'],
 ['The Clothes Song','À chanter en touchant chaque vêtement.','Put on your shirt, put on your hat,','Put on your socks, just like that!','Trousers, dress and shoes on feet,','Now we\'re ready, how neat!'],
 'À la maison cette semaine : le matin, votre enfant nomme en anglais chaque vêtement qu\'il met.');

/* ---------- Unité 6 : Food and Drinks ---------- */
K('cp1_u6_l1','Yummy Fruit!','Des fruits délicieux !','Aujourd\'hui, votre enfant apprend le nom des fruits. Au marché ou à table, montrez les fruits et dites leur nom anglais.',
 ['banana|la banane|🍌|ba-na-na','apple|la pomme|🍎|a-peul','orange|l\'orange|🍊|o-rinndj','mango|la mangue|🥭|mann-go','pineapple|l\'ananas|🍍|païn-a-peul','watermelon|la pastèque|🍉|wo-teur-mè-leunn'],
 ['At the market','Au marché','🍌|Lily: Bananas!|Lily : Des bananes !','🥭|Tom: Mangoes!|Tom : Des mangues !','🍍|Lily: A pineapple!|Lily : Un ananas !','🍉|Tom: A big watermelon!|Tom : Une grosse pastèque !','😋|Tom and Lily: Yummy!|Tom et Lily : Miam !'],
 ['A banana!|eu ba-na-na','I like mangoes.|aï laïk mann-goz','Yummy!|yeu-mi'],
 ['The Fruit Song','À chanter en se frottant le ventre.','Apple, banana, mango, yum!','Orange, pineapple, in my tum!','Watermelon, big and round,','The best fruit in the town!'],
 'À la maison cette semaine : à chaque fruit mangé, votre enfant dit son nom anglais et « Yummy! ».');
K('cp1_u6_l2','Lunch Time','L\'heure du déjeuner','Aujourd\'hui, votre enfant apprend les aliments du repas. À table, demandez-lui le nom anglais de ce qu\'il y a dans son assiette.',
 ['rice|le riz|🍚|raïss','bread|le pain|🍞|brèd','egg|l\'œuf|🥚|ègg','fish|le poisson|🐟|fich','chicken|le poulet|🍗|tchi-kinn','soup|la soupe|🍲|soup'],
 ['Lunch with Grandma','Le déjeuner chez Mamie','🍚|Grandma: Rice for you, Tom.|Mamie : Du riz pour toi, Tom.','🍗|Tom: And chicken, please!|Tom : Et du poulet, s\'il te plaît !','🐟|Lily: Fish for me, please.|Lily : Du poisson pour moi, s\'il te plaît.','🍞|Grandma: Bread?|Mamie : Du pain ?','😋|Tom and Lily: Yes, please! Thank you, Grandma!|Tom et Lily : Oui, s\'il te plaît ! Merci, Mamie !'],
 ['Rice, please!|raïss, pliz','Thank you!|zènk you','Chicken and rice!|tchi-kinn ènd raïss'],
 ['Lunch Time Song','À chanter avant de manger.','Lunch time, lunch time, let\'s all eat,','Rice and chicken, what a treat!','Fish and bread and soup for me,','Thank you, thank you, yummy!'],
 'À la maison cette semaine : votre enfant demande à manger en anglais avec « please » : « Rice, please! ». Il dit « Thank you! » ensuite.');
K('cp1_u6_l3','I\'m Thirsty!','J\'ai soif !','Aujourd\'hui, votre enfant apprend le nom des boissons et la phrase « I like… ». Demandez-lui ce qu\'il aime boire.',
 ['water|l\'eau|💧|wo-teur','milk|le lait|🥛|milk','juice|le jus|🧃|djouss','tea|le thé|🍵|ti','ice cream|la glace|🍦|aïss krim','I like|j\'aime|❤️|aï laïk'],
 ['A hot day','Une journée chaude','☀️|Tom: It\'s hot! I\'m thirsty.|Tom : Il fait chaud ! J\'ai soif.','💧|Mum: Water, Tom?|Maman : De l\'eau, Tom ?','🧃|Tom: Juice, please!|Tom : Du jus, s\'il te plaît !','🥛|Lily: I like milk.|Lily : J\'aime le lait.','🍦|Tom and Lily: We like ice cream!|Tom et Lily : On aime la glace !'],
 ['Water, please!|wo-teur, pliz','I like juice.|aï laïk djouss','I like milk.|aï laïk milk'],
 ['I Like Song','À chanter en levant le pouce à chaque « I like ».','I like water, I like juice,','I like milk, it\'s good for you!','Tea for Grandma, ice cream for me,','I like, I like, yummy!'],
 'À la maison cette semaine : votre enfant demande à boire en anglais : « Water, please! ».');

/* ---------- Unité 7 : My Body ---------- */
K('cp1_u7_l1','My Face','Mon visage','Aujourd\'hui, votre enfant apprend les parties du visage. Devant un miroir, il touche son nez et dit « nose! ».',
 ['head|la tête|🙂|hèd','eyes|les yeux|👀|aïz','nose|le nez|👃|noz','mouth|la bouche|👄|maouz','ears|les oreilles|👂|irz','hair|les cheveux|💇|hèr'],
 ['In the mirror','Dans le miroir','👀|Lily: My eyes.|Lily : Mes yeux.','👃|Lily: My nose.|Lily : Mon nez.','👄|Lily: My mouth.|Lily : Ma bouche.','👂|Tom: My ears!|Tom : Mes oreilles !','💇|Tom: And my hair!|Tom : Et mes cheveux !'],
 ['My nose!|maï noz','Two eyes!|tou aïz','My head!|maï hèd'],
 ['Touch Your Nose','À chanter en touchant chaque partie du visage.','Touch your head, touch your nose,','Touch your ears, that\'s how it goes!','Eyes and mouth and hair so fine,','This is my face, and it is mine!'],
 'À la maison cette semaine : jouez à « Touch your…! ». Vous dites « Touch your nose! », votre enfant touche son nez.');
K('cp1_u7_l2','Hands and Feet','Les mains et les pieds','Aujourd\'hui, votre enfant apprend les parties du corps. Faites une petite gymnastique : « Clap your hands! », « Stamp your feet! ».',
 ['hand|la main|✋|hènd','foot|le pied|🦶|fout','arm|le bras|💪|arm','leg|la jambe|🦵|lèg','finger|le doigt|☝️|fign-geur','thumb|le pouce|👍|zeumm'],
 ['Let\'s move!','Bougeons !','👏|Teacher: Clap your hands!|La maîtresse : Tapez dans vos mains !','🦶|Teacher: Stamp your feet!|La maîtresse : Tapez des pieds !','💪|Teacher: Move your arms!|La maîtresse : Bougez les bras !','🦵|Teacher: Shake your legs!|La maîtresse : Secouez les jambes !','😀|Tom and Lily: That\'s fun!|Tom et Lily : C\'est amusant !'],
 ['Clap your hands!|klap yor hèndz','My arm!|maï arm','Ten fingers!|tènn fign-geurz'],
 ['Clap Your Hands','À chanter en faisant chaque geste.','Clap, clap, clap your hands,','Stamp, stamp, stamp your feet,','Wave, wave, wave your arms,','Shake your legs to the beat!'],
 'À la maison cette semaine : chaque matin, faites 2 minutes de gymnastique en anglais : « Clap your hands! Stamp your feet! ».');
K('cp1_u7_l3','Wash Your Hands!','Lave-toi les mains !','Aujourd\'hui, votre enfant apprend les mots de l\'hygiène. Avant chaque repas, il dit « Wash your hands! » et va se laver les mains.',
 ['soap|le savon|🧼|sop','water|l\'eau|💧|wo-teur','towel|la serviette|🧺|taou-eul','toothbrush|la brosse à dents|🪥|touz-breuch','wash|laver|🫧|woch','clean|propre|✨|klinn'],
 ['Clean hands','Des mains propres','🧼|Mum: Soap and water.|Maman : Du savon et de l\'eau.','🫧|Tom: I wash my hands.|Tom : Je me lave les mains.','🧺|Tom: A towel.|Tom : Une serviette.','✨|Mum: Clean hands! Good boy!|Maman : Des mains propres ! Bravo !','🪥|Lily: And I brush my teeth!|Lily : Et moi, je me brosse les dents !'],
 ['Wash your hands!|woch yor hèndz','Soap and water!|sop ènd wo-teur','Clean hands!|klinn hèndz'],
 ['The Washing Song','À chanter pendant le lavage des mains (une fois = assez longtemps !).','This is the way we wash our hands,','Wash our hands, wash our hands,','Soap and water, scrub, scrub, scrub,','Now our hands are clean!'],
 'À la maison cette semaine : chantez « The Washing Song » à chaque lavage des mains.');

/* ---------- Unité 8 : Play and Animals ---------- */
K('cp1_u8_l1','Let\'s Play!','On joue !','Aujourd\'hui, votre enfant apprend les mots du sport et du jeu. Dehors, jouez avec un ballon en disant les mots anglais.',
 ['ball|le ballon|⚽|bol','run|courir|🏃|reunn','jump|sauter|🦘|djeump','swim|nager|🏊|swim','dance|danser|💃|dannss','football|le football|🥅|fout-bol'],
 ['At the park','Au parc','⚽|Tom: A ball! Let\'s play!|Tom : Un ballon ! On joue !','🏃|Lily: Run, Tom, run!|Lily : Cours, Tom, cours !','🦘|Tom: I can jump!|Tom : Je sais sauter !','💃|Lily: I can dance!|Lily : Je sais danser !','🥅|Tom: Goal! Football is fun!|Tom : But ! Le foot, c\'est amusant !'],
 ['Let\'s play!|lèts pléï','I can jump!|aï kann djeump','I can run!|aï kann reunn'],
 ['Run, Run, Run','À chanter en faisant chaque action.','Run, run, run, run with me,','Jump, jump, jump, one, two, three!','Swim like a fish, dance like a star,','Play football, here we are!'],
 'À la maison cette semaine : jouez à « Simon says » : « Simon says jump! », votre enfant saute.');
K('cp1_u8_l2','My Toys','Mes jouets','Aujourd\'hui, votre enfant apprend le nom de ses jouets. Pendant qu\'il range ses jouets, il dit leur nom en anglais.',
 ['doll|la poupée|🪆|dol','car|la voiture|🚗|kar','teddy|le nounours|🧸|tè-di','kite|le cerf-volant|🪁|kaït','bike|le vélo|🚲|baïk','puzzle|le puzzle|🧩|peu-zeul'],
 ['The toy box','La boîte à jouets','🧸|Lily: My teddy!|Lily : Mon nounours !','🚗|Tom: My red car!|Tom : Ma voiture rouge !','🪆|Lily: My doll.|Lily : Ma poupée.','🪁|Tom: My kite!|Tom : Mon cerf-volant !','🚲|Tom and Lily: Let\'s play with the bike!|Tom et Lily : Jouons avec le vélo !'],
 ['My teddy!|maï tè-di','A red car!|eu rèd kar','My bike!|maï baïk'],
 ['The Toy Song','À chanter en rangeant les jouets.','Teddy, doll and car and kite,','Bike and puzzle, day and night,','Put my toys back in the box,','Tidy up, tick tock, tick tock!'],
 'À la maison cette semaine : au moment de ranger, vous dites « Teddy in the box! » et votre enfant range le bon jouet.');
K('cp1_u8_l3','Animals','Les animaux','Aujourd\'hui, votre enfant apprend le nom des animaux. Imitez leur cri ensemble : c\'est la leçon préférée des enfants !',
 ['cat|le chat|🐱|katt','dog|le chien|🐶|dog','bird|l\'oiseau|🐦|beurd','fish|le poisson|🐠|fich','cow|la vache|🐮|kaou','lion|le lion|🦁|laï-eunn'],
 ['At the zoo','Au zoo','🦁|Tom: A lion! Roar!|Tom : Un lion ! Roar !','🐮|Lily: A cow! Moo!|Lily : Une vache ! Meuh !','🐶|Tom: A dog! Woof!|Tom : Un chien ! Ouaf !','🐱|Lily: A cat! Meow!|Lily : Un chat ! Miaou !','🐦|Tom and Lily: A bird! Tweet tweet!|Tom et Lily : Un oiseau ! Cui-cui !'],
 ['A cat!|eu katt','A big lion!|eu big laï-eunn','A dog! Woof!|eu dog ! wouf'],
 ['The Animal Song','À chanter en imitant chaque animal.','The cat says meow, the dog says woof,','The cow says moo on the farm roof,','The bird says tweet, the lion roars,','Animals, animals, I love yours!'],
 'À la maison cette semaine : quand vous voyez un animal, votre enfant dit son nom en anglais.');
})(window.ECOLE);
