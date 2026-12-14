/* 6e · « Win in 6e » : unités 2 et suivantes (l'unité 1 est dans data.js).
   Format court. Cartes : "emoji|anglais|français|prononciation". Dialogues : "Nom|réplique".
   Exercices : la PREMIÈRE option est toujours la bonne réponse (l'appli mélange l'ordre). */
(function(E){
function card(x){return x.split('|')}
function ex(x){
  if(x.k==='qcm')return {k:'qcm',c:x.c,items:x.items.map(function(i){return {q:i[0],o:i.slice(1),a:i[1]}})};
  if(x.k==='trou')return {k:'trou',c:x.c,texte:x.t,trous:x.o.map(function(o){return {o:o,a:o[0]}})};
  if(x.k==='mot')return {k:'mot',c:x.c,items:x.items.map(function(i){return {q:i[0],a:i[1]}})};
}
function S(s){var o={titre:s.t,retiens:s.r};
  if(s.v)o.cartes={vocab:s.v.map(card),struct:s.s.map(card)};
  o.explore=[];if(s.d)o.explore.push({k:'dialogue',titre:'Listen and repeat · Écoutez et répétez',lignes:s.d.map(function(l){return l.split('|')})});
  if(s.tab)o.explore.push({k:'table',titre:s.tab[0],tete:s.tab[1],lignes:s.tab[2],note:s.tab[3]});
  if(!o.explore.length)delete o.explore;
  if(s.p)o.pratique=s.p.map(ex);if(s.m)o.maison=s.m.map(ex);
  if(s.sit){o.eval=true;o.situation=s.sit}
  if(s.dire)o.dire=[{en:s.dire[0],p:s.dire[1],libre:true,cles:s.dire[2]}];
  return o}
function C(id,t,fr,skill,ctx,voc,fonc,dico,ses){E.lessons[id]={type:'college',titre:t,fr:fr,skill:skill,contexte:ctx,bon:{vocab:voc,fonctions:fonc},dico:dico.map(card),sessions:ses.map(S)}}
E.units['6e']=E.units['6e'].concat([
 {t:'At Home',fr:'À la maison',e:'🏠',lessons:['6e_u2_l1','6e_u2_l2','6e_u2_l3']},
 {t:'Time and Date',fr:'L\'heure et la date',e:'📅',lessons:['6e_u3_l1','6e_u3_l2','6e_u3_l3']},
 {t:'Jobs and Occupations',fr:'Les métiers',e:'👩‍⚕️',lessons:['6e_u4_l1','6e_u4_l2','6e_u4_l3']}
]);

/* ======================= UNIT 2 : AT HOME ======================= */
C('6e_u2_l1','Meet my family members!','Voici ma famille !','SPEAKING',
 'Pour un exposé en classe d\'anglais, chaque élève de 6e apporte une photo de famille. Sophie présente sa famille à ses camarades : ses parents, ses frères et sœurs, et l\'âge de chacun.',
 'Les membres de la famille (family members)',['Demander et dire l\'âge','Le présent simple de « to have » (avoir)','Les pluriels irréguliers (child → children…)'],
 ['family|famille|fa-mi-li','parents|parents|pè-reunts','old|âgé, vieux|old','young|jeune|yeung','only|seulement|on-li','also|aussi|ol-so','big|grand(e)|big','small|petit(e)|smol'],
 [
 {t:'Session 1 · La famille et l\'âge',
  v:['👨|father|père|fa-zeur','👩|mother|mère|meu-zeur','👦|brother|frère|breu-zeur','👧|sister|sœur|sis-teur','👴|grandfather|grand-père|grannd-fa-zeur','👵|grandmother|grand-mère|grannd-meu-zeur','👨‍👩‍👧|uncle / aunt|oncle / tante|eun-keul / annt','🧒|cousin|cousin(e)|keu-zinn'],
  s:['❓|How old are you?|Quel âge as-tu ?|haou old ar you','🎂|I\'m eleven years old.|J\'ai onze ans.|aïm i-lè-veun yirz old','❓|How old is your sister?|Quel âge a ta sœur ?|haou old iz yor sis-teur','👧|She is eight.|Elle a huit ans.|chi iz éït'],
  d:['Jack|Is this your family, Sophie?','Sophie|Yes, it is. This is my father and this is my mother.','Jack|Who is this boy?','Sophie|He\'s my brother, Harry.','Jack|How old is he?','Sophie|He\'s fourteen years old.','Jack|And how old are you?','Sophie|I\'m eleven.'],
  tab:['Attention : l\'âge se dit avec « to be »',['Anglais','Français'],[['I am eleven.','J\'ai onze ans.'],['She is eight years old.','Elle a huit ans.'],['How old are you?','Quel âge as-tu ?']],'En anglais, on <b>est</b> un âge : <b>I am 11</b>, jamais « I have 11 ».'],
  p:[{k:'qcm',c:'Qui est-ce ?',items:[['The father of my father is my …','grandfather','uncle','brother'],['The sister of my mother is my …','aunt','cousin','grandmother'],['The son of my uncle is my …','cousin','brother','father'],['My mother\'s mother is my …','grandmother','aunt','sister']]},
     {k:'qcm',c:'Choisissez la bonne réponse.',items:[['How old … you?','are','is','have'],['She … nine years old.','is','has','are'],['I … twelve.','am','have','is']]}],
  m:[{k:'mot',c:'Écrivez le mot de la famille. Exemple : la mère → MOTHER',items:[['le père','FATHER'],['la sœur','SISTER'],['le frère','BROTHER'],['l\'oncle','UNCLE']]}],
  r:['La famille : <b>father, mother, brother, sister, grandfather, grandmother, uncle, aunt, cousin</b>','Demander l\'âge : <b>How old are you? — I\'m eleven (years old).</b>']},
 {t:'Session 2 · « To have » et les pluriels irréguliers',
  v:['👶|a child → children|un enfant → des enfants|eu tchaïld → tchil-dreunn','👨|a man → men|un homme → des hommes|eu mann → mènn','👩|a woman → women|une femme → des femmes|eu wou-meunn → wi-minn','🦷|a tooth → teeth|une dent → des dents|eu touz → tiz','🦶|a foot → feet|un pied → des pieds|eu fout → fit','🧍|a person → people|une personne → des gens|eu peur-seunn → pi-peul'],
  s:['👨‍👩‍👧‍👦|I have two brothers.|J\'ai deux frères.|aï hav tou breu-zeurz','👧|She has a sister.|Elle a une sœur.|chi haz eu sis-teur','❓|Have you got a cousin?|As-tu un cousin ?|hav you got eu keu-zinn','👪|We have three children.|Nous avons trois enfants.|wi hav zri tchil-dreunn'],
  d:['Daniel|How many brothers and sisters have you got, Emily?','Emily|I have one brother and two sisters.','Daniel|Has your brother got children?','Emily|Yes, he has two children, a boy and a girl.','Daniel|So you are an aunt!','Emily|Yes! And you?','Daniel|I have no brothers. I\'m an only child.'],
  tab:['Le présent simple de « to have »',['Sujet','To have','Exemple'],[['I / You / We / They','have','I have a sister.'],['He / She / It','has','He has a dog.'],['Question','Have you got…? / Do you have…?','Have you got a brother?']]],
  p:[{k:'qcm',c:'Have ou has ?',items:[['I … two cousins.','have','has'],['My mother … a sister.','has','have'],['They … three children.','have','has'],['Tom … a big family.','has','have']]},
     {k:'qcm',c:'Choisissez le bon pluriel.',items:[['one child → two …','children','childs','childrens'],['one man → two …','men','mans','mens'],['one woman → two …','women','womans','woman'],['one foot → two …','feet','foots','feets']]}],
  m:[{k:'trou',c:'Complétez avec have ou has.',t:'My name is Oliver. I [1] a big family. My father [2] two brothers. They [3] four children. My sister [4] a cat.',o:[['have','has'],['has','have'],['have','has'],['has','have']]}],
  r:['<b>I / you / we / they have</b> · <b>he / she / it has</b>','Pluriels irréguliers : <b>children, men, women, teeth, feet, people</b>']},
 {t:'Session 3 · Communication activity',
  sit:'Votre nouvelle correspondante, Megan, vous écrit depuis Londres. Elle veut connaître votre famille. Complétez votre conversation en ligne, puis présentez votre famille à voix haute.',
  p:[{k:'trou',c:'Complétez la conversation avec Megan.',t:'Megan: Hi! How old are you?\nYou: [1] eleven years old.\nMegan: Have you got brothers or sisters?\nYou: Yes, I [2] one brother and one sister.\nMegan: How old [3] your brother?\nYou: He [4] fifteen.\nMegan: And your sister?\nYou: She is eight. My parents have three [5].',o:[['I\'m','I have','I is'],['have','has','am'],['is','are','has'],['is','has','have'],['children','childs','child']]}],
  dire:['Hello! My name is Emma. I am eleven years old. I have one brother and two sisters. My brother is fifteen.','èlo ! maï néïm iz è-ma. aï èm i-lè-veun yirz old. aï hav wann breu-zeur ènd tou sis-teurz. maï breu-zeur iz fif-tinn.',[['dire votre âge','years old|i am|i\'m'],['utiliser « have »','i have|i\'ve got|have got'],['nommer un membre de la famille','brother|sister|father|mother|cousin|uncle|aunt|grandmother|grandfather'],['donner l\'âge d\'une autre personne','is one|is two|is three|is four|is five|is six|is seven|is eight|is nine|is ten|is eleven|is twelve|is thirteen|is fourteen|is fifteen|is sixteen|is seventeen|is eighteen|is nineteen|is twenty']]],
  r:['Je sais <b>présenter ma famille</b> et <b>dire l\'âge</b> de chacun.','Je sais utiliser <b>have / has</b> et les <b>pluriels irréguliers</b>.']}
 ]);

C('6e_u2_l2','Discover my house!','Découvre ma maison !','SPEAKING',
 'Liam vient de déménager. Il fait visiter sa nouvelle maison à son ami Noah : les pièces, les meubles et les appareils, et où se trouve chaque chose.',
 'Les pièces de la maison, les meubles et les appareils',['Décrire une maison','Situer des objets : there is / there are + prépositions'],
 ['house|maison|haouss','room|pièce, chambre|roum','upstairs|en haut, à l\'étage|eup-stèrz','downstairs|en bas|daoun-stèrz','furniture|les meubles|feur-ni-tcheur','new|nouveau|niou','nice|joli, agréable|naïss','between|entre|bi-touinn'],
 [
 {t:'Session 1 · Les pièces de la maison',
  v:['🛋️|the living room|le salon|ze li-vign roum','🍳|the kitchen|la cuisine|ze kit-chinn','🛏️|the bedroom|la chambre|ze bèd-roum','🛁|the bathroom|la salle de bain|ze baz-roum','🚽|the toilet|les toilettes|ze toï-leut','🌳|the garden|le jardin|ze gar-deunn'],
  s:['🏠|There is a kitchen.|Il y a une cuisine.|zèr iz eu kit-chinn','🛏️|There are three bedrooms.|Il y a trois chambres.|zèr ar zri bèd-roumz','❓|How many rooms are there?|Combien de pièces y a-t-il ?|haou mè-ni roumz ar zèr','⬆️|The bedrooms are upstairs.|Les chambres sont en haut.|ze bèd-roumz ar eup-stèrz'],
  d:['Liam|Welcome to my new house, Noah!','Noah|Wow, it\'s big! How many rooms are there?','Liam|There are six rooms.','Noah|Where is the living room?','Liam|It\'s downstairs, next to the kitchen.','Noah|And your bedroom?','Liam|It\'s upstairs. There are three bedrooms and a bathroom.'],
  p:[{k:'qcm',c:'Dans quelle pièce ?',items:[['We cook in the …','kitchen','bedroom','garden'],['We sleep in the …','bedroom','kitchen','toilet'],['We watch TV in the …','living room','bathroom','garden'],['We take a shower in the …','bathroom','living room','kitchen']]},
     {k:'qcm',c:'There is ou There are ?',items:[['… a garden.','There is','There are'],['… two bathrooms.','There are','There is'],['… four bedrooms.','There are','There is']]}],
  m:[{k:'mot',c:'Écrivez le nom de la pièce. Exemple : la cuisine → KITCHEN',items:[['la chambre','BEDROOM'],['le jardin','GARDEN'],['la salle de bain','BATHROOM']]}],
  r:['Les pièces : <b>living room, kitchen, bedroom, bathroom, toilet, garden</b>','<b>There is</b> + 1 · <b>There are</b> + plusieurs']},
 {t:'Session 2 · Les meubles et les appareils',
  v:['🛋️|a sofa|un canapé|eu so-fa','📺|a television (TV)|une télévision|eu tè-li-vi-jeunn','🧊|a fridge|un réfrigérateur|eu fridj','🔥|a cooker|une cuisinière|eu kou-keur','🗄️|a wardrobe|une armoire|eu word-rob','🪞|a mirror|un miroir|eu mi-reur'],
  s:['📺|The TV is in front of the sofa.|La télé est devant le canapé.|ze ti-vi iz inn front ov ze so-fa','🧊|The fridge is next to the cooker.|Le frigo est à côté de la cuisinière.|ze fridj iz nèkst tou ze kou-keur','🗄️|The wardrobe is between the bed and the door.|L\'armoire est entre le lit et la porte.|ze word-rob iz bi-touinn ze bèd ènd ze dor','🪞|There is a mirror in the bathroom.|Il y a un miroir dans la salle de bain.|zèr iz eu mi-reur inn ze baz-roum'],
  d:['Noah|What is there in your bedroom?','Liam|There is a bed, a desk and a wardrobe.','Noah|Where is the wardrobe?','Liam|It\'s between the bed and the window.','Noah|Is there a TV in your bedroom?','Liam|No, there isn\'t. The TV is in the living room, in front of the sofa.'],
  tab:['Les prépositions de lieu (rappel)',['Préposition','Sens'],[['in','dans'],['on','sur'],['under','sous'],['next to','à côté de'],['behind','derrière'],['in front of','devant'],['between … and …','entre … et …']]],
  p:[{k:'qcm',c:'Choisissez la bonne préposition.',items:[['The TV is … the sofa. (devant)','in front of','behind','on'],['The milk is … the fridge. (dans)','in','on','under'],['The cat is … the bed. (sous)','under','in','between'],['The lamp is … the bed and the wardrobe. (entre)','between','next','on']]},
     {k:'qcm',c:'Où trouve-t-on… ?',items:[['a fridge','in the kitchen','in the bedroom','in the garden'],['a wardrobe','in the bedroom','in the kitchen','in the toilet'],['a sofa','in the living room','in the bathroom','in the garden']]}],
  m:[{k:'trou',c:'Complétez la description.',t:'In my bedroom, [1] a bed and a desk. My bag is [2] the desk. There [3] two windows. The wardrobe is [4] the bed and the door.',o:[['there is','there are','it is'],['on','between','of'],['are','is','be'],['between','in front','next']]}],
  r:['Meubles et appareils : <b>sofa, TV, fridge, cooker, wardrobe, mirror</b>','Situer : <b>in, on, under, next to, behind, in front of, between … and …</b>']},
 {t:'Session 3 · Communication activity',
  sit:'Votre correspondant écossais, Callum, veut savoir comment est votre maison. Complétez votre conversation, puis décrivez votre maison à voix haute.',
  p:[{k:'trou',c:'Complétez la conversation avec Callum.',t:'Callum: Is your house big?\nYou: Yes. [1] five rooms.\nCallum: [2] is your bedroom?\nYou: It\'s upstairs, next to the bathroom.\nCallum: What is there in the living room?\nYou: There is a sofa and a TV. The TV is [3] the sofa.\nCallum: Is there a garden?\nYou: Yes, [4]. It\'s behind the house.',o:[['There are','There is','It is'],['Where','What','How'],['in front of','between','under'],['there is','there are','it has']]}],
  dire:['My house is big. There are five rooms. There is a kitchen and a living room. My bedroom is upstairs.','maï haouss iz big. zèr ar faïv roumz. zèr iz eu kit-chinn ènd eu li-vign roum. maï bèd-roum iz eup-stèrz.',[['utiliser « there is / there are »','there is|there are|there\'s'],['nommer une pièce','kitchen|living room|bedroom|bathroom|toilet|garden'],['situer quelque chose','upstairs|downstairs|next to|behind|in front of|between|in|on|under'],['dire comment est la maison','big|small|nice|new|beautiful']]],
  r:['Je sais <b>décrire ma maison</b> : les pièces et les meubles.','Je sais <b>situer</b> les objets.']}
 ]);

C('6e_u2_l3','In the kitchen','Dans la cuisine','SPEAKING',
 'C\'est samedi. Toute la famille Brown prépare le déjeuner dans la cuisine. Chacun fait quelque chose en ce moment : Mum coupe les légumes, Dad lave les assiettes, Lucy met la table.',
 'Les ustensiles de cuisine (kitchen utensils)',['Décrire une action en train de se faire : le présent continu (be + V-ing)','Poser des questions sur ce qui se passe maintenant'],
 ['now|maintenant|naou','at the moment|en ce moment|at ze mo-meunt','to cook|cuisiner|tou kouk','to cut|couper|tou keut','to wash|laver|tou woch','to help|aider|tou hèlp','lunch|déjeuner|leuntch','busy|occupé(e)|bi-zi'],
 [
 {t:'Session 1 · Les ustensiles de cuisine',
  v:['🔪|a knife|un couteau|eu naïf','🍴|a fork|une fourchette|eu fork','🥄|a spoon|une cuillère|eu spoun','🍽️|a plate|une assiette|eu pléït','🥣|a bowl|un bol|eu bôl','🍳|a pan|une poêle|eu pann','🫖|a pot|une marmite|eu pott','🥛|a glass|un verre|eu glass'],
  s:['❓|What is this?|Qu\'est-ce que c\'est ?|wot iz ziss','🔪|It\'s a knife.|C\'est un couteau.|its eu naïf','❓|What do we use to eat soup?|Avec quoi mange-t-on la soupe ?|wot dou wi youz tou it soup','🥄|We use a spoon.|On utilise une cuillère.|wi youz eu spoun'],
  d:['Mum|Lucy, can you help me, please?','Lucy|Yes, Mum. What do you need?','Mum|Give me a knife and a bowl, please.','Lucy|Here you are. And the pan?','Mum|The pan is on the cooker. Thank you, darling!'],
  p:[{k:'qcm',c:'Quel ustensile ?',items:[['🔪 We cut with a …','knife','spoon','glass'],['🥛 We drink water in a …','glass','pan','plate'],['🍳 We cook eggs in a …','pan','bowl','fork'],['🥄 We eat soup with a …','spoon','knife','plate']]}],
  m:[{k:'mot',c:'Écrivez le mot anglais. Exemple : une assiette → PLATE',items:[['un couteau','KNIFE'],['une fourchette','FORK'],['un verre','GLASS'],['une poêle','PAN']]}],
  r:['Les ustensiles : <b>knife, fork, spoon, plate, bowl, pan, pot, glass</b>','<b>We use a knife to cut.</b> (On utilise un couteau pour couper.)']},
 {t:'Session 2 · Ce qui se passe en ce moment',
  v:['🔪|cutting|en train de couper|keu-tign','🍳|cooking|en train de cuisiner|kou-kign','🧽|washing|en train de laver|wo-chign','🍽️|setting the table|en train de mettre la table|sè-tign ze téï-beul','🍲|eating|en train de manger|i-tign','🥤|drinking|en train de boire|drign-kign'],
  s:['👩|Mum is cutting vegetables.|Maman coupe des légumes.|meum iz keu-tign vèdj-teu-beulz','❓|What are you doing?|Que fais-tu (en ce moment) ?|wot ar you dou-ign','🧽|I\'m washing the plates.|Je lave les assiettes.|aïm wo-chign ze pléïts','❌|He isn\'t cooking.|Il n\'est pas en train de cuisiner.|hi i-zeunt kou-kign'],
  d:['Grandma|Hello! What are you doing?','Lucy|I\'m setting the table.','Grandma|And what is your mum doing?','Lucy|She\'s cooking rice and fish.','Grandma|Is your dad helping?','Lucy|Yes, he is. He\'s washing the glasses.','Grandma|Great! Lunch is nearly ready!'],
  tab:['Le présent continu : be + verbe-ing',['Sujet','Forme','Exemple'],[['I','am + V-ing','I am eating.'],['He / She / It','is + V-ing','She is cooking.'],['We / You / They','are + V-ing','They are washing.'],['Négation','am / is / are + not','He isn\'t cutting.'],['Question','Am / Is / Are … V-ing?','Are you cooking?']],'Attention : <b>cut → cutting</b>, <b>set → setting</b> (on double la consonne) · <b>make → making</b> (on enlève le e).'],
  p:[{k:'qcm',c:'Choisissez la bonne forme.',items:[['Mum … cooking.','is','are','am'],['I … eating now.','am','is','are'],['They … washing the plates.','are','is','am'],['What … you doing?','are','is','do']]},
     {k:'qcm',c:'Choisissez le bon verbe en -ing.',items:[['cut →','cutting','cuting','cutteing'],['make →','making','makeing','makking'],['wash →','washing','washng','washeing']]}],
  m:[{k:'trou',c:'Complétez au présent continu.',t:'It\'s Sunday. Dad [1] cooking. My brothers [2] playing in the garden. I [3] helping Mum. She [4] cutting tomatoes.',o:[['is','are','am'],['are','is','am'],['am','is','are'],['is','are','am']]}],
  r:['Le présent continu : <b>am / is / are + verbe-ing</b>','Question : <b>What are you doing? — I\'m cooking.</b>']},
 {t:'Session 3 · Communication activity',
  sit:'Votre ami Ethan vous appelle pendant que votre famille prépare le repas. Il veut savoir ce que chacun fait. Complétez votre conversation, puis décrivez à voix haute ce que fait votre famille en ce moment.',
  p:[{k:'trou',c:'Complétez la conversation avec Ethan.',t:'Ethan: Hi! What [1] you doing?\nYou: I\'m in the kitchen. I [2] helping my mum.\nEthan: What is she doing?\nYou: She [3] cooking rice.\nEthan: And your little brother?\nYou: He [4] the table.\nEthan: Is your dad there?\nYou: No, he [5]. He\'s at work.',o:[['are','is','do'],['am','is','are'],['is','are','am'],['is setting','are setting','set'],['isn\'t','aren\'t','not']]}],
  dire:['It\'s lunch time. My mum is cooking. My brother is setting the table. I am washing the glasses.','its leuntch taïm. maï meum iz kou-kign. maï breu-zeur iz sè-tign ze téï-beul. aï èm wo-chign ze gla-siz.',[['utiliser « is + -ing »','is cooking|is cutting|is washing|is setting|is eating|is helping|is making|is drinking'],['parler de vous avec « I am + -ing »','i am|i\'m'],['nommer un membre de la famille','mum|mother|dad|father|brother|sister|grandma'],['nommer un objet ou une action de cuisine','table|glass|plate|knife|spoon|pan|rice|cooking']]],
  r:['Je sais nommer les <b>ustensiles de cuisine</b>.','Je sais dire ce qui se passe <b>en ce moment</b> avec <b>am / is / are + -ing</b>.']}
 ]);

/* ======================= UNIT 3 : TIME AND DATE ======================= */
C('6e_u3_l1','When is your birthday?','Quand est ton anniversaire ?','WRITING',
 'Le professeur d\'anglais prépare un calendrier des anniversaires pour la classe. Chaque élève écrit la date de son anniversaire et le jour de la semaine où il tombe cette année.',
 'Les jours de la semaine, les mois et les nombres ordinaux',['Demander et dire le jour de la semaine','Demander et donner la date'],
 ['birthday|anniversaire|beurz-déï','date|date|déït','week|semaine|wik','month|mois|monnz','year|année|yir','today|aujourd\'hui|tou-déï','tomorrow|demain|tou-mo-ro','calendar|calendrier|ka-linn-deur'],
 [
 {t:'Session 1 · Les jours et les mois',
  v:['1️⃣|Monday|lundi|meunn-déï','2️⃣|Tuesday|mardi|tiouz-déï','3️⃣|Wednesday|mercredi|ouènz-déï','4️⃣|Thursday|jeudi|zeurz-déï','5️⃣|Friday|vendredi|fraï-déï','6️⃣|Saturday|samedi|sa-teur-déï','7️⃣|Sunday|dimanche|seunn-déï','🗓️|January, February, March…|janvier, février, mars…|djè-niou-è-ri, fè-brou-è-ri, martch'],
  s:['❓|What day is it today?|Quel jour sommes-nous ?|wot déï iz it tou-déï','📅|It\'s Monday.|C\'est lundi.|its meunn-déï','❓|When is your birthday?|Quand est ton anniversaire ?|wènn iz yor beurz-déï','🎂|It\'s in May.|C\'est en mai.|its inn méï'],
  d:['Mrs Clark|Good morning, class! What day is it today?','Class|It\'s Wednesday, Mrs Clark.','Mrs Clark|Very good. Ben, when is your birthday?','Ben|My birthday is in July.','Mrs Clark|And you, Chloe?','Chloe|It\'s in December. And my sister\'s birthday is in March.'],
  tab:['Les 12 mois (avec une majuscule !)',['Mois','Prononciation','Mois','Prononciation'],[['January','djè-niou-è-ri','July','djou-laï'],['February','fè-brou-è-ri','August','o-geust'],['March','martch','September','sèp-tèm-beur'],['April','éï-pril','October','ok-to-beur'],['May','méï','November','no-vèm-beur'],['June','djounn','December','di-sèm-beur']],'En anglais, les jours et les mois prennent toujours une <b>majuscule</b> : <b>Monday, May</b>.'],
  p:[{k:'qcm',c:'Quel jour ?',items:[['After Monday comes …','Tuesday','Sunday','Thursday'],['The day before Saturday is …','Friday','Sunday','Wednesday'],['« Dimanche » in English is …','Sunday','Saturday','Monday']]},
     {k:'qcm',c:'Quel mois ?',items:[['The first month is …','January','June','March'],['The month after April is …','May','March','August'],['The last month is …','December','November','October']]}],
  m:[{k:'mot',c:'Écrivez le jour en anglais. Exemple : lundi → MONDAY',items:[['mardi','TUESDAY'],['vendredi','FRIDAY'],['samedi','SATURDAY'],['jeudi','THURSDAY']]}],
  r:['Les jours : <b>Monday … Sunday</b> · Les mois : <b>January … December</b> (avec une majuscule)','<b>What day is it today? — It\'s Monday.</b>']},
 {t:'Session 2 · Les nombres ordinaux et la date',
  v:['🥇|first (1st)|premier|feurst','🥈|second (2nd)|deuxième|sè-keund','🥉|third (3rd)|troisième|zeurd','4️⃣|fourth (4th)|quatrième|forz','5️⃣|fifth (5th)|cinquième|fifz','🔟|tenth (10th)|dixième|tènz','2️⃣0️⃣|twentieth (20th)|vingtième|twèn-ti-iz','2️⃣1️⃣|twenty-first (21st)|vingt et unième|twèn-ti feurst'],
  s:['❓|What\'s the date today?|Quelle est la date aujourd\'hui ?|wots ze déït tou-déï','📅|It\'s the third of May.|C\'est le 3 mai.|its ze zeurd ov méï','🎂|My birthday is on the 12th of June.|Mon anniversaire est le 12 juin.|maï beurz-déï iz onn ze twèlfz ov djounn','✍️|We write: 12th June.|On écrit : 12th June.|wi raït : twèlfz djounn'],
  d:['Ella|When is your birthday, Henry?','Henry|It\'s on the twenty-first of October.','Ella|Oh! That\'s next week!','Henry|Yes! And your birthday?','Ella|My birthday is on the second of February.','Henry|What\'s the date today?','Ella|It\'s the fourteenth of October.'],
  tab:['Les nombres ordinaux',['Nombre','Ordinal','Abréviation'],[['1','first','1st'],['2','second','2nd'],['3','third','3rd'],['4 → 20','fourth … twentieth','4th … 20th'],['21, 22, 23','twenty-first, -second, -third','21st, 22nd, 23rd'],['30, 31','thirtieth, thirty-first','30th, 31st']],'Pour la date, on dit <b>on the 3rd of May</b> (on + the + ordinal + of + mois).'],
  p:[{k:'qcm',c:'Choisissez le bon ordinal.',items:[['1 →','first','one','oneth'],['3 →','third','threeth','three'],['2 →','second','twoth','two'],['5 →','fifth','fiveth','five']]},
     {k:'qcm',c:'Choisissez la bonne préposition.',items:[['My birthday is … May.','in','on','at'],['My birthday is … the 5th of May.','on','in','at'],['Christmas is … the 25th of December.','on','in','of']]}],
  m:[{k:'trou',c:'Complétez.',t:'Today is the [1] of September. My birthday is [2] the 20th of September. It\'s [3] two weeks! My sister\'s birthday is [4] April.',o:[['sixth','six','sixe'],['on','in','at'],['in','on','at'],['in','on','at']]}],
  r:['Les ordinaux : <b>first, second, third, fourth … twentieth, twenty-first</b>','<b>in</b> + mois (in May) · <b>on</b> + date (on the 3rd of May)']},
 {t:'Session 3 · Communication activity',
  sit:'Pour le calendrier des anniversaires de la classe, votre camarade Grace pose des questions à chaque élève. Complétez votre conversation, puis dites la date de votre anniversaire à voix haute.',
  p:[{k:'trou',c:'Complétez la conversation avec Grace.',t:'Grace: Hello! What day is it today?\nYou: It\'s [1].\nGrace: When is your birthday?\nYou: My birthday is [2] the fifth of June.\nGrace: Is it in June or July?\nYou: It\'s [3] June.\nGrace: Thank you! I\'ll write it on the [4].',o:[['Friday','friday','Fifth'],['on','in','at'],['in','on','of'],['calendar','week','day']]}],
  dire:['Hello! Today is Monday. My birthday is on the fifth of June. My brother\'s birthday is in March.','èlo ! tou-déï iz meunn-déï. maï beurz-déï iz onn ze fifz ov djounn. maï breu-zeurz beurz-déï iz inn martch.',[['dire le jour','monday|tuesday|wednesday|thursday|friday|saturday|sunday'],['parler de votre anniversaire','my birthday'],['utiliser un ordinal','first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth'],['nommer un mois','january|february|march|april|may|june|july|august|september|october|november|december']]],
  r:['Je sais dire <b>le jour</b>, <b>le mois</b> et <b>la date</b>.','Je sais utiliser <b>in</b> (mois) et <b>on</b> (date).']}
 ]);

C('6e_u3_l2','What time is it?','Quelle heure est-il ?','WRITING',
 'Ruby écrit à sa correspondante pour lui raconter sa journée d\'élève : à quelle heure elle se lève, va à l\'école, mange et se couche. Elle parle aussi de ce qu\'elle va faire ce week-end.',
 'L\'heure et les activités de la journée',['Demander et dire l\'heure','Parler de ses projets avec « be going to »'],
 ['time|heure, temps|taïm','o\'clock|heure(s) pile|o-klok','half past|et demie|haf past','quarter|quart|kwor-teur','early|tôt|eur-li','late|tard, en retard|léït','every day|chaque jour|è-vri déï','weekend|week-end|wik-ènd'],
 [
 {t:'Session 1 · Dire l\'heure',
  v:['🕖|It\'s seven o\'clock.|Il est 7 h.|its sè-veun o-klok','🕢|It\'s half past seven.|Il est 7 h 30.|its haf past sè-veun','🕗|It\'s a quarter past eight.|Il est 8 h 15.|its eu kwor-teur past éït','🕘|It\'s a quarter to nine.|Il est 8 h 45.|its eu kwor-teur tou naïn','🕙|It\'s ten past ten.|Il est 10 h 10.|its tènn past tènn','🕚|It\'s twenty to eleven.|Il est 10 h 40.|its twèn-ti tou i-lè-veun'],
  s:['❓|What time is it?|Quelle heure est-il ?|wot taïm iz it','🕖|It\'s seven o\'clock.|Il est sept heures.|its sè-veun o-klok','❓|What time do you get up?|À quelle heure te lèves-tu ?|wot taïm dou you gèt eup','⏰|I get up at six.|Je me lève à six heures.|aï gèt eup at siks'],
  d:['Ruby|Mum, what time is it?','Mum|It\'s half past six. Get up, Ruby!','Ruby|Oh no! What time does school start?','Mum|It starts at a quarter to eight.','Ruby|OK! I\'m going to have breakfast now.'],
  tab:['Comment dire l\'heure',['Heure','En anglais'],[['7 h 00','seven o\'clock'],['7 h 05 → 7 h 30','five past seven → half past seven (past = après)'],['7 h 15','a quarter past seven'],['7 h 35 → 7 h 55','twenty-five to eight → five to eight (to = avant)'],['7 h 45','a quarter to eight']],'On peut aussi dire simplement les chiffres : <b>7:45 = seven forty-five</b>.'],
  p:[{k:'qcm',c:'Quelle heure est-il ?',items:[['🕐 1:00','It\'s one o\'clock.','It\'s half past one.','It\'s a quarter to one.'],['3:30','It\'s half past three.','It\'s three o\'clock.','It\'s a quarter past three.'],['6:15','It\'s a quarter past six.','It\'s a quarter to six.','It\'s half past six.'],['8:45','It\'s a quarter to nine.','It\'s a quarter past eight.','It\'s half past eight.']]}],
  m:[{k:'trou',c:'Écrivez l\'heure.',t:'2:00 → It\'s two [1].\n4:30 → It\'s [2] past four.\n9:15 → It\'s a quarter [3] nine.\n11:45 → It\'s a quarter [4] twelve.',o:[['o\'clock','hours','time'],['half','quarter','ten'],['past','to','at'],['to','past','at']]}],
  r:['<b>What time is it? — It\'s seven o\'clock.</b>','<b>past</b> = après · <b>to</b> = avant · <b>half past</b> = et demie · <b>a quarter</b> = un quart']},
 {t:'Session 2 · Ma journée et mes projets (be going to)',
  v:['⏰|to get up|se lever|tou gèt eup','🥣|to have breakfast|prendre le petit-déjeuner|tou hav brèk-feust','🏫|to go to school|aller à l\'école|tou go tou skoul','📚|to do my homework|faire mes devoirs|tou dou maï hom-weurk','📺|to watch TV|regarder la télé|tou wotch ti-vi','🛏️|to go to bed|aller au lit|tou go tou bèd'],
  s:['🔮|I\'m going to visit my grandma.|Je vais rendre visite à ma grand-mère.|aïm go-ign tou vi-zit maï grann-ma','❓|What are you going to do on Saturday?|Que vas-tu faire samedi ?|wot ar you go-ign tou dou onn sa-teur-déï','⚽|We\'re going to play football.|Nous allons jouer au foot.|wir go-ign tou pléï fout-bol','❌|She isn\'t going to watch TV.|Elle ne va pas regarder la télé.|chi i-zeunt go-ign tou wotch ti-vi'],
  d:['Leo|What are you going to do this weekend, Ruby?','Ruby|On Saturday, I\'m going to visit my grandma.','Leo|And on Sunday?','Ruby|I\'m going to do my homework and watch a film.','Leo|Cool! I\'m going to play football with my cousins.'],
  tab:['« Be going to » : parler d\'un projet',['Sujet','Forme','Exemple'],[['I','am going to + verbe','I\'m going to read.'],['He / She / It','is going to + verbe','She\'s going to travel.'],['We / You / They','are going to + verbe','They\'re going to swim.'],['Question','Are you going to …?','Are you going to come?']]],
  p:[{k:'qcm',c:'Choisissez la bonne forme.',items:[['I … going to visit London.','am','is','are'],['My sister … going to cook.','is','am','are'],['We … going to play.','are','is','am'],['What … you going to do?','are','is','do']]},
     {k:'qcm',c:'Remettez la journée dans l\'ordre : que fait-on en premier ?',items:[['En premier, on …','gets up','goes to bed','does homework'],['Le matin, avant l\'école, on …','has breakfast','goes to bed','watches TV at night']]}],
  m:[{k:'trou',c:'Complétez avec be going to.',t:'Next Saturday, I [1] going to visit the zoo. My parents [2] going to come with me. My brother [3] going to stay at home. He [4] going to do his homework.',o:[['am','is','are'],['are','is','am'],['is','are','am'],['is','are','am']]}],
  r:['Les activités : <b>get up, have breakfast, go to school, do my homework, watch TV, go to bed</b>','Projet : <b>I\'m going to + verbe</b> (Je vais…)']},
 {t:'Session 3 · Communication activity',
  sit:'Votre correspondante canadienne, Abigail, veut connaître votre journée d\'élève et vos projets pour les vacances. Complétez votre échange, puis présentez votre journée à voix haute.',
  p:[{k:'trou',c:'Complétez la conversation avec Abigail.',t:'Abigail: What time do you get up?\nYou: I get up [1] six o\'clock.\nAbigail: What time does school start?\nYou: It starts at half [2] seven.\nAbigail: What are you going to do in the holidays?\nYou: I\'m [3] to visit my uncle.\nAbigail: Are you going to travel by plane?\nYou: No, I [4]. We\'re going to take the bus.',o:[['at','in','on'],['past','to','o\'clock'],['going','go','goes'],['\'m not','isn\'t','don\'t']]}],
  dire:['I get up at six o\'clock. School starts at half past seven. On Saturday, I\'m going to play football.','aï gèt eup at siks o-klok. skoul starts at haf past sè-veun. onn sa-teur-déï, aïm go-ign tou pléï fout-bol.',[['donner une heure','o\'clock|half past|quarter|past|to'],['utiliser « at » + heure','at six|at seven|at eight|at five|at nine|at half|at a quarter|at ten'],['parler d\'un projet avec « going to »','going to'],['parler d\'une activité','get up|school|breakfast|homework|football|play|watch|bed|visit']]],
  r:['Je sais <b>dire l\'heure</b> et parler de <b>ma journée</b>.','Je sais parler de mes <b>projets</b> avec <b>be going to</b>.']}
 ]);

C('6e_u3_l3','What do you study at school?','Qu\'étudies-tu à l\'école ?','WRITING',
 'C\'est le début de l\'année. Les élèves de 6e découvrent leur emploi du temps : les matières, les jours et les heures de cours. Ils parlent aussi de ce qu\'ils font souvent pendant les vacances.',
 'Les matières scolaires et les vacances',['Lire un emploi du temps','Les prépositions de temps : at, on, in','Les adverbes de fréquence : always, usually, often, sometimes, never','Demander la fréquence : How often…?'],
 ['subject|matière|seub-djèkt','timetable|emploi du temps|taïm-téï-beul','lesson|cours|lè-seunn','holiday(s)|vacances|ho-li-déï','favourite|préféré(e)|féï-vreut','easy|facile|i-zi','difficult|difficile|di-fi-keult','interesting|intéressant|inn-trè-sting'],
 [
 {t:'Session 1 · Les matières et l\'emploi du temps',
  v:['➗|Maths|les maths|maz','🇬🇧|English|l\'anglais|igng-glich','🇫🇷|French|le français|frènntch','🔬|Science|les sciences|saï-eunss','🌍|Geography|la géographie|dji-o-gra-fi','📜|History|l\'histoire|his-to-ri','🏃|P.E. (sport)|l\'EPS|pi-i','🎨|Art|les arts plastiques|art'],
  s:['❓|What is your favourite subject?|Quelle est ta matière préférée ?|wot iz yor féï-vreut seub-djèkt','➗|My favourite subject is Maths.|Ma matière préférée, ce sont les maths.|maï féï-vreut seub-djèkt iz maz','📅|We have English on Monday.|Nous avons anglais le lundi.|wi hav igng-glich onn meunn-déï','🕗|The lesson starts at eight.|Le cours commence à huit heures.|ze lè-seunn starts at éït'],
  d:['Sam|Look! This is our new timetable.','Mia|What do we have on Monday?','Sam|We have Maths at eight o\'clock and English at ten.','Mia|Great! English is my favourite subject.','Sam|My favourite subject is P.E.','Mia|And when do we have Science?','Sam|On Tuesday, in the afternoon.'],
  tab:['Les prépositions de temps',['Préposition','On l\'utilise avec…','Exemple'],[['at','une heure','at eight o\'clock'],['on','un jour, une date','on Monday, on the 5th of May'],['in','un mois, une année, une saison, une partie de la journée','in May, in 2027, in the morning']]],
  p:[{k:'qcm',c:'At, on ou in ?',items:[['We have Art … Friday.','on','in','at'],['School starts … half past seven.','at','on','in'],['The holidays start … July.','in','on','at'],['I do my homework … the evening.','in','at','on']]},
     {k:'qcm',c:'Quelle matière ?',items:[['We count and calculate in …','Maths','History','Art'],['We study maps and countries in …','Geography','French','P.E.'],['We run and play in …','P.E.','Science','English']]}],
  m:[{k:'mot',c:'Écrivez la matière en anglais. Exemple : les maths → MATHS',items:[['l\'histoire','HISTORY'],['les sciences','SCIENCE'],['l\'anglais','ENGLISH'],['la géographie','GEOGRAPHY']]}],
  r:['Les matières : <b>Maths, English, French, Science, Geography, History, P.E., Art</b>','<b>at</b> + heure · <b>on</b> + jour / date · <b>in</b> + mois / année / moment de la journée']},
 {t:'Session 2 · Souvent ou jamais ? Les adverbes de fréquence',
  v:['💯|always|toujours (100 %)|ol-wéïz','✅|usually|d\'habitude (80 %)|you-jou-eu-li','👍|often|souvent (60 %)|o-feunn','🤏|sometimes|parfois (30 %)|seum-taïmz','❌|never|jamais (0 %)|nè-veur','🏖️|the holidays|les vacances|ze ho-li-déïz'],
  s:['❓|How often do you read?|Tu lis souvent ?|haou o-feunn dou you rid','📚|I often read in the holidays.|Je lis souvent pendant les vacances.|aï o-feunn rid inn ze ho-li-déïz','🏊|She sometimes goes swimming.|Elle va parfois nager.|chi seum-taïmz goz swi-mign','⏰|He is always late!|Il est toujours en retard !|hi iz ol-wéïz léït'],
  d:['Oscar|What do you do in the holidays, Isla?','Isla|I usually visit my grandparents.','Oscar|How often do you go to the beach?','Isla|I sometimes go to the beach with my cousins.','Oscar|Do you do homework in the holidays?','Isla|Never! But I always read books.'],
  tab:['Où placer l\'adverbe ?',['Règle','Exemple'],[['Avant le verbe','I often read. / She never cooks.'],['Après « to be »','He is always late.'],['Question','How often do you …?']]],
  p:[{k:'qcm',c:'Choisissez l\'adverbe qui convient.',items:[['100 % : I … brush my teeth.','always','never','sometimes'],['0 % : She … eats meat. She is vegetarian.','never','always','usually'],['30 % : We … go to the cinema.','sometimes','always','never']]},
     {k:'qcm',c:'Choisissez la phrase correcte.',items:[['Laquelle est correcte ?','I often play football.','I play often football.','Often I football play.'],['Laquelle est correcte ?','He is always happy.','He always is happy.','Always he is happy.']]}],
  m:[{k:'trou',c:'Complétez avec un adverbe.',t:'In the holidays, I [1] get up late (80 %). I [2] go to school (0 %). I [3] play with my friends (60 %), and I [4] help my mum (100 %).',o:[['usually','never','always'],['never','often','usually'],['often','never','always'],['always','never','sometimes']]}],
  r:['<b>always</b> 100 % · <b>usually</b> 80 % · <b>often</b> 60 % · <b>sometimes</b> 30 % · <b>never</b> 0 %','L\'adverbe se place <b>avant le verbe</b>, mais <b>après « be »</b>']},
 {t:'Session 3 · Communication activity',
  sit:'Un nouvel élève, Archie, arrive dans votre classe. Il vous pose des questions sur l\'emploi du temps et vos habitudes. Complétez votre conversation, puis présentez votre emploi du temps à voix haute.',
  p:[{k:'trou',c:'Complétez la conversation avec Archie.',t:'Archie: When do we have English?\nYou: We have English [1] Monday and Thursday.\nArchie: What time does it start?\nYou: It starts [2] nine o\'clock.\nArchie: What\'s your favourite subject?\nYou: My [3] subject is Science.\nArchie: How often do you do homework?\nYou: I [4] do my homework. Every day!',o:[['on','in','at'],['at','on','in'],['favourite','easy','often'],['always','never','sometimes']]}],
  dire:['My favourite subject is English. We have English on Monday at eight o\'clock. I always do my homework.','maï féï-vreut seub-djèkt iz igng-glich. wi hav igng-glich onn meunn-déï at éït o-klok. aï ol-wéïz dou maï hom-weurk.',[['dire votre matière préférée','favourite subject|favourite'],['nommer une matière','maths|english|french|science|geography|history|art|p.e|sport'],['utiliser une préposition de temps','on monday|on tuesday|on wednesday|on thursday|on friday|at eight|at nine|at ten|in the morning|in the afternoon'],['utiliser un adverbe de fréquence','always|usually|often|sometimes|never']]],
  r:['Je sais parler de mon <b>emploi du temps</b> et de mes <b>matières</b>.','Je sais utiliser <b>at / on / in</b> et <b>always … never</b>.']}
 ]);

/* ======================= UNIT 4 : JOBS AND OCCUPATIONS ======================= */
C('6e_u4_l1','What are your family members\' jobs?','Quels sont les métiers de ta famille ?','WRITING',
 'Pour la journée des métiers au collège, chaque élève écrit un petit texte sur le métier de ses parents et des membres de sa famille.',
 'Les métiers (jobs)',['Décrire un métier','Demander le métier de quelqu\'un','Exprimer la possession : le cas possessif (\'s)'],
 ['job|métier, travail|djob','work|travailler|weurk','to help|aider|tou hèlp','sick|malade|sik','people|les gens|pi-peul','to sell|vendre|tou sèl','to build|construire|tou bild','to drive|conduire|tou draïv'],
 [
 {t:'Session 1 · Les métiers',
  v:['👩‍⚕️|a doctor|un médecin|eu dok-teur','🧑‍⚕️|a nurse|un(e) infirmier(ère)|eu neurss','👩‍🏫|a teacher|un professeur|eu ti-tcheur','🧑‍🌾|a farmer|un agriculteur|eu far-meur','🧑‍🍳|a cook|un cuisinier|eu kouk','🚕|a driver|un chauffeur|eu draï-veur','🛒|a shopkeeper|un commerçant|eu chop-ki-peur','👷|a builder|un maçon|eu bil-deur'],
  s:['❓|What does your father do?|Que fait ton père ?|wot deuz yor fa-zeur dou','👨‍⚕️|He\'s a doctor.|Il est médecin.|hiz eu dok-teur','❓|What\'s your mother\'s job?|Quel est le métier de ta mère ?|wots yor meu-zeurz djob','👩‍🏫|She\'s a teacher.|Elle est professeur.|chiz eu ti-tcheur'],
  d:['Freddie|What does your father do, Poppy?','Poppy|He\'s a farmer. He grows vegetables.','Freddie|And your mother?','Poppy|She\'s a nurse. She helps sick people.','Freddie|My father is a driver and my mother is a cook.','Poppy|What do you want to be?','Freddie|I want to be a doctor!'],
  tab:['Attention à l\'article',['Français','Anglais'],[['Il est médecin.','He is a doctor.'],['Elle est infirmière.','She is a nurse.'],['Ils sont fermiers.','They are farmers.']],'En anglais, on met <b>a / an</b> devant le métier : <b>He is a doctor</b>, <b>She is an artist</b>.'],
  p:[{k:'qcm',c:'Qui est-ce ?',items:[['He helps sick people in a hospital. He\'s a …','doctor','farmer','driver'],['She teaches pupils. She\'s a …','teacher','cook','builder'],['He drives a taxi. He\'s a …','driver','nurse','shopkeeper'],['She sells things in a shop. She\'s a …','shopkeeper','farmer','teacher']]}],
  m:[{k:'mot',c:'Écrivez le métier. Exemple : un médecin → DOCTOR',items:[['un agriculteur','FARMER'],['un cuisinier','COOK'],['un infirmier','NURSE'],['un maçon','BUILDER']]}],
  r:['Les métiers : <b>doctor, nurse, teacher, farmer, cook, driver, shopkeeper, builder</b>','<b>What does he do? — He\'s a doctor.</b> (avec <b>a</b> !)']},
 {t:'Session 2 · La possession : le \'s',
  v:['👨|my father\'s car|la voiture de mon père|maï fa-zeurz kar','👩|my mother\'s shop|le magasin de ma mère|maï meu-zeurz chop','👧|Lily\'s bag|le sac de Lily|li-liz bag','👪|my parents\' house|la maison de mes parents|maï pè-reunts haouss','👦|Tom\'s bike|le vélo de Tom|tomz baïk','🧑‍🏫|the teacher\'s desk|le bureau du professeur|ze ti-tcheurz dèsk'],
  s:['❓|Whose car is it?|À qui est cette voiture ?|houz kar iz it','🚗|It\'s my uncle\'s car.|C\'est la voiture de mon oncle.|its maï eun-keulz kar','🏪|My aunt\'s job is shopkeeper.|Le métier de ma tante est commerçante.|maï annts djob iz chop-ki-peur','👪|My parents\' jobs are interesting.|Les métiers de mes parents sont intéressants.|maï pè-reunts djobz ar inn-trè-sting'],
  d:['Mr Wilson|Whose taxi is this?','Arthur|It\'s my father\'s taxi. He\'s a driver.','Mr Wilson|And whose shop is that?','Arthur|That\'s my aunt\'s shop. She sells clothes.','Mr Wilson|Your family works hard!','Arthur|Yes! And my grandparents\' farm is near the river.'],
  tab:['Le cas possessif (\'s)',['Cas','Règle','Exemple'],[['Un possesseur','nom + \'s','my sister\'s room'],['Plusieurs (terminé par s)','nom + \'','my parents\' car'],['Pluriel irrégulier','nom + \'s','the children\'s toys']],'Ordre : <b>le possesseur d\'abord</b> : <b>Tom\'s bike</b> = le vélo de Tom.'],
  p:[{k:'qcm',c:'Choisissez la bonne forme.',items:[['La voiture de mon père = my …','father\'s car','car father\'s','fathers car'],['Le sac de Lily = …','Lily\'s bag','bag\'s Lily','Lily bag\'s'],['La maison de mes parents = my …','parents\' house','parent\'s houses','parents\'s house'],['Les jouets des enfants = the …','children\'s toys','childrens\' toys','children toys\'']]}],
  m:[{k:'trou',c:'Complétez avec le cas possessif.',t:'This is [1] bike. (Tom)\nThat is my [2] office. (mother)\nThese are my [3] books. (brothers)\nIt\'s the [4] desk. (teacher)',o:[['Tom\'s','Toms','Tom'],['mother\'s','mothers','mother'],['brothers\'','brother\'s','brothers\'s'],['teacher\'s','teachers','teacher']]}],
  r:['<b>Tom\'s bike</b> = le vélo de Tom · <b>my parents\' car</b> = la voiture de mes parents','<b>Whose … is it? — It\'s my father\'s.</b>']},
 {t:'Session 3 · Communication activity',
  sit:'Pour la journée des métiers, votre professeur vous demande de présenter les métiers de votre famille à un invité anglais, Mr Hughes. Complétez votre conversation, puis présentez votre famille et leurs métiers à voix haute.',
  p:[{k:'trou',c:'Complétez la conversation avec Mr Hughes.',t:'Mr Hughes: What does your father do?\nYou: He\'s [1] builder.\nMr Hughes: And your mother?\nYou: She\'s a nurse. She [2] sick people.\nMr Hughes: Whose shop is next to the school?\nYou: It\'s my [3] shop. She\'s a shopkeeper.\nMr Hughes: What do you want to be?\nYou: I want to be a [4].',o:[['a','an','the'],['helps','help','helping'],['aunt\'s','aunts','aunt'],['teacher','teach','teaching']]}],
  dire:['My father is a driver. My mother is a teacher. My uncle\'s job is farmer. I want to be a doctor.','maï fa-zeur iz eu draï-veur. maï meu-zeur iz eu ti-tcheur. maï eun-keulz djob iz far-meur. aï wonnt tou bi eu dok-teur.',[['présenter un métier avec « a »','is a|is an|be a|be an'],['nommer un métier','doctor|nurse|teacher|farmer|cook|driver|shopkeeper|builder|pilot|artist|engineer'],['nommer un membre de la famille','father|mother|uncle|aunt|brother|sister|parents'],['dire ce que vous voulez faire','want to be']]],
  r:['Je sais <b>parler des métiers</b> de ma famille.','Je sais exprimer la <b>possession</b> avec <b>\'s</b>.']}
 ]);

C('6e_u4_l2','My father works with a hammer','Mon père travaille avec un marteau','WRITING',
 'Pendant une visite d\'un chantier et d\'un atelier, les élèves découvrent les outils de chaque métier : le marteau du menuisier, la houe du fermier, le stéthoscope du médecin…',
 'Les outils de travail et leur usage',['Exprimer la possession (rappel)','Demander et dire à quoi sert un outil : What does he use…? / He uses … to …'],
 ['tool|outil|toul','to use|utiliser|tou youz','to grow|cultiver, faire pousser|tou gro','to fix|réparer|tou fiks','to cut|couper|tou keut','wood|bois|woud','field|champ|fild','plant|plante|plannt'],
 [
 {t:'Session 1 · Les outils',
  v:['🔨|a hammer|un marteau|eu ha-meur','🪚|a saw|une scie|eu so','🔧|a spanner|une clé (outil)|eu spa-neur','🪓|an axe|une hache|eunn aks','⛏️|a hoe|une houe, une daba|eu ho','🩺|a stethoscope|un stéthoscope|eu stè-zeu-skop','🖌️|a brush|un pinceau|eu breuch','✂️|scissors|des ciseaux|si-zeurz'],
  s:['❓|What does a carpenter use?|Qu\'utilise un menuisier ?|wot deuz eu kar-pinn-teur youz','🔨|He uses a hammer and a saw.|Il utilise un marteau et une scie.|hi you-ziz eu ha-meur ènd eu so','❓|What is a hoe for?|À quoi sert une houe ?|wot iz eu ho for','🌱|It\'s for growing plants.|Elle sert à cultiver les plantes.|its for gro-ign plannts'],
  d:['Mr Evans|Children, this is a carpenter\'s workshop.','Ava|What is that, sir?','Mr Evans|It\'s a saw. The carpenter uses it to cut wood.','Ava|And this tool?','Mr Evans|It\'s a hammer. He uses it to fix chairs and tables.','Ava|My father works with a hammer too. He\'s a builder!'],
  p:[{k:'qcm',c:'Quel outil ?',items:[['We cut wood with a …','saw','stethoscope','brush'],['A doctor uses a …','stethoscope','hoe','hammer'],['A farmer uses a …','hoe','spanner','brush'],['A painter uses a …','brush','saw','hoe']]}],
  m:[{k:'mot',c:'Écrivez le nom de l\'outil. Exemple : un marteau → HAMMER',items:[['une scie','SAW'],['des ciseaux','SCISSORS'],['un pinceau','BRUSH'],['une houe','HOE']]}],
  r:['Les outils : <b>hammer, saw, spanner, axe, hoe, stethoscope, brush, scissors</b>','<b>He uses a saw to cut wood.</b> (to + verbe = pour…)']},
 {t:'Session 2 · Qui utilise quoi ?',
  v:['🪚|a carpenter|un menuisier|eu kar-pinn-teur','🔧|a mechanic|un mécanicien|eu mi-ka-nik','🎨|a painter|un peintre|eu péïn-teur','💇|a hairdresser|un coiffeur|eu hèr-drè-seur','🧵|a tailor|un tailleur, un couturier|eu téï-leur','🧑‍🌾|a farmer|un agriculteur|eu far-meur'],
  s:['❓|What does a mechanic use?|Qu\'utilise un mécanicien ?|wot deuz eu mi-ka-nik youz','🔧|He uses a spanner to fix cars.|Il utilise une clé pour réparer les voitures.|hi you-ziz eu spa-neur tou fiks karz','✂️|The hairdresser\'s scissors are new.|Les ciseaux du coiffeur sont neufs.|ze hèr-drè-seurz si-zeurz ar niou','❓|Does she use a sewing machine?|Utilise-t-elle une machine à coudre ?|deuz chi youz eu so-ign ma-chinn'],
  d:['Harper|Is that your brother\'s workshop?','George|Yes. He\'s a mechanic.','Harper|What does he use?','George|He uses a spanner to fix cars and motorbikes.','Harper|My mother is a tailor. She uses scissors and a sewing machine.','George|Cool! Does she make school uniforms?','Harper|Yes, she does!'],
  tab:['Le présent simple à la 3e personne',['Sujet','Verbe','Exemple'],[['I / You / We / They','use','I use a pen.'],['He / She / It','uses (+ s)','She uses scissors.'],['Question','Does he / she use…?','Does he use a hammer?'],['Réponse courte','Yes, he does. / No, he doesn\'t.','No, she doesn\'t.']]],
  p:[{k:'qcm',c:'Choisissez la bonne forme.',items:[['A tailor … scissors.','uses','use','using'],['Farmers … hoes.','use','uses','is use'],['… a mechanic use a spanner?','Does','Do','Is'],['Yes, he …','does','do','is']]},
     {k:'qcm',c:'Associez le métier et l\'outil.',items:[['a hairdresser →','scissors','a hoe','a saw'],['a carpenter →','a saw','a stethoscope','scissors'],['a mechanic →','a spanner','a brush','a hoe']]}],
  m:[{k:'trou',c:'Complétez.',t:'My uncle is a carpenter. He [1] a saw to cut wood. My aunt is a hairdresser. She [2] scissors. [3] your father use a hammer? Yes, he [4].',o:[['uses','use','using'],['uses','use','is use'],['Does','Do','Is'],['does','do','is']]}],
  r:['Métiers : <b>carpenter, mechanic, painter, hairdresser, tailor, farmer</b>','<b>He / She uses …</b> · <b>Does he use …? — Yes, he does. / No, he doesn\'t.</b>']},
 {t:'Session 3 · Communication activity',
  sit:'Au salon des métiers du collège, une visiteuse anglaise, Mrs Turner, vous pose des questions sur les outils de votre famille. Complétez votre conversation, puis présentez à voix haute le métier et les outils d\'un membre de votre famille.',
  p:[{k:'trou',c:'Complétez la conversation avec Mrs Turner.',t:'Mrs Turner: What does your uncle do?\nYou: He\'s a [1].\nMrs Turner: What does he use?\nYou: He [2] a spanner to fix cars.\nMrs Turner: [3] your mother use a sewing machine?\nYou: Yes, she [4]. She\'s a tailor.',o:[['mechanic','spanner','fix'],['uses','use','using'],['Does','Do','Is'],['does','do','is']]}],
  dire:['My uncle is a carpenter. He uses a hammer and a saw. He uses a saw to cut wood.','maï eun-keul iz eu kar-pinn-teur. hi you-ziz eu ha-meur ènd eu so. hi you-ziz eu so tou keut woud.',[['nommer un métier','carpenter|mechanic|painter|hairdresser|tailor|farmer|doctor|builder|nurse'],['utiliser « uses » (avec s)','uses'],['nommer un outil','hammer|saw|spanner|axe|hoe|stethoscope|brush|scissors|sewing machine'],['dire à quoi sert l\'outil avec « to »','to cut|to fix|to grow|to make|to paint']]],
  r:['Je sais nommer les <b>outils</b> et dire <b>à quoi ils servent</b>.','Je sais utiliser <b>he / she uses</b> et <b>Does he…?</b>']}
 ]);

C('6e_u4_l3','My sister works in a hospital','Ma sœur travaille dans un hôpital','WRITING',
 'Chaque élève écrit une petite carte pour présenter où travaillent les membres de sa famille : à l\'hôpital, à l\'école, au marché, à la banque…',
 'Les lieux de travail (workplaces)',['Demander et dire où quelqu\'un travaille : Where does he work? — He works in / at …'],
 ['workplace|lieu de travail|weurk-pléïss','to work|travailler|tou weurk','office|bureau|o-fiss','near|près de|nir','far from|loin de|far from','city|ville|si-ti','town|ville (petite)|taoun','every morning|chaque matin|è-vri mor-nign'],
 [
 {t:'Session 1 · Les lieux de travail',
  v:['🏥|a hospital|un hôpital|eu hos-pi-teul','🏫|a school|une école|eu skoul','🏦|a bank|une banque|eu bannk','🏪|a shop|un magasin|eu chop','🛒|a market|un marché|eu mar-keut','🏢|an office|un bureau|eunn o-fiss','🍽️|a restaurant|un restaurant|eu rès-teu-ronnt','🚜|a farm|une ferme|eu farm'],
  s:['❓|Where does your sister work?|Où travaille ta sœur ?|wèr deuz yor sis-teur weurk','🏥|She works in a hospital.|Elle travaille dans un hôpital.|chi weurks inn eu hos-pi-teul','❓|Where do you work?|Où travaillez-vous ?|wèr dou you weurk','🏦|I work at the bank.|Je travaille à la banque.|aï weurk at ze bannk'],
  d:['Ivy|Where does your sister work, Jacob?','Jacob|She works in a hospital. She\'s a nurse.','Ivy|Is the hospital near your house?','Jacob|No, it\'s far from my house. She takes the bus every morning.','Ivy|My father works in an office in the city centre.','Jacob|And your mother?','Ivy|She works at the market. She sells fruit.'],
  tab:['In ou at ?',['Préposition','Usage','Exemple'],[['in','à l\'intérieur d\'un bâtiment, une ville','in a hospital, in an office, in London'],['at','un lieu précis, un point','at the bank, at the market, at school'],['on','une ferme (expression)','on a farm']]],
  p:[{k:'qcm',c:'Où travaillent-ils ?',items:[['A nurse works in a …','hospital','bank','farm'],['A teacher works in a …','school','restaurant','market'],['A cook works in a …','restaurant','bank','hospital'],['A farmer works on a …','farm','office','shop']]},
     {k:'qcm',c:'Choisissez la bonne forme.',items:[['Where … your father work?','does','do','is'],['My mother … in an office.','works','work','working'],['They … at the market.','work','works','is work']]}],
  m:[{k:'mot',c:'Écrivez le lieu de travail. Exemple : un hôpital → HOSPITAL',items:[['une banque','BANK'],['un marché','MARKET'],['une ferme','FARM'],['un bureau','OFFICE']]}],
  r:['Lieux : <b>hospital, school, bank, shop, market, office, restaurant, farm</b>','<b>Where does she work? — She works in a hospital.</b>']},
 {t:'Session 2 · Parler du travail de quelqu\'un',
  v:['🌅|in the morning|le matin|inn ze mor-nign','🌇|in the afternoon|l\'après-midi|inn ze af-teur-noun','🌙|at night|la nuit|at naït','🚌|by bus|en bus|baï beuss','🚶|on foot|à pied|onn fout','🚗|by car|en voiture|baï kar'],
  s:['🏥|He works at night.|Il travaille la nuit.|hi weurks at naït','🚌|She goes to work by bus.|Elle va au travail en bus.|chi goz tou weurk baï beuss','❓|What time does he start work?|À quelle heure commence-t-il le travail ?|wot taïm deuz hi start weurk','❌|She doesn\'t work on Sunday.|Elle ne travaille pas le dimanche.|chi deu-zeunt weurk onn seunn-déï'],
  d:['Lucas|Does your mother work in a bank?','Rose|Yes, she does. She starts work at eight o\'clock.','Lucas|How does she go to work?','Rose|She goes by car. And your dad?','Lucas|He\'s a doctor. He works at night in a big hospital.','Rose|Does he work on Sunday?','Lucas|No, he doesn\'t. Sunday is his day off.'],
  tab:['La négation au présent simple',['Sujet','Négation','Exemple'],[['I / You / We / They','don\'t + verbe','I don\'t work on Sunday.'],['He / She / It','doesn\'t + verbe (sans s)','She doesn\'t work at night.']],'Après <b>doesn\'t</b>, le verbe ne prend <b>pas de s</b> : <b>She doesn\'t work</b>.'],
  p:[{k:'qcm',c:'Choisissez la bonne forme.',items:[['She … work on Saturday.','doesn\'t','don\'t','isn\'t'],['They … work at night.','don\'t','doesn\'t','aren\'t'],['He doesn\'t … in a bank.','work','works','working'],['How … she go to work?','does','do','is']]},
     {k:'qcm',c:'Choisissez l\'expression.',items:[['🚌 She goes to work …','by bus','on bus','in bus'],['🚶 He goes to school …','on foot','by foot','in foot'],['🌙 The nurse works …','at night','in night','on night']]}],
  m:[{k:'trou',c:'Complétez.',t:'My uncle works [1] a bank. He goes to work [2] car. He [3] work on Sunday. My aunt works [4] a farm.',o:[['in','on','by'],['by','on','in'],['doesn\'t','don\'t','isn\'t'],['on','in','by']]}],
  r:['<b>in the morning, in the afternoon, at night</b> · <b>by bus, by car, on foot</b>','Négation : <b>He doesn\'t work</b> (pas de s après doesn\'t)']},
 {t:'Session 3 · Communication activity',
  sit:'Votre correspondant irlandais, Finn, vous demande où travaillent les membres de votre famille et comment ils y vont. Complétez votre conversation, puis présentez à voix haute le travail d\'un membre de votre famille.',
  p:[{k:'trou',c:'Complétez la conversation avec Finn.',t:'Finn: Where does your sister work?\nYou: She works [1] a hospital.\nFinn: How does she go to work?\nYou: She goes [2] bus.\nFinn: Does she work on Sunday?\nYou: No, she [3].\nFinn: And your father?\nYou: He [4] at the market. He sells vegetables.',o:[['in','on','by'],['by','on','in'],['doesn\'t','don\'t','isn\'t'],['works','work','working']]}],
  dire:['My sister is a nurse. She works in a hospital. She goes to work by bus. She doesn\'t work on Sunday.','maï sis-teur iz eu neurss. chi weurks inn eu hos-pi-teul. chi goz tou weurk baï beuss. chi deu-zeunt weurk onn seunn-déï.',[['utiliser « works » (avec s)','works'],['nommer un lieu de travail','hospital|school|bank|shop|market|office|restaurant|farm'],['dire comment on va au travail','by bus|by car|on foot|by taxi|by bike'],['utiliser la négation','doesn\'t|does not|don\'t']]],
  r:['Je sais dire <b>où travaille</b> quelqu\'un et <b>comment il y va</b>.','Je sais utiliser <b>works / doesn\'t work</b>.']}
 ]);
})(window.ECOLE);
