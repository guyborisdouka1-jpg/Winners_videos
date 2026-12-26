/* 2nde · « Win in 2nde » — suit le programme officiel de 2nde (10 unités).
   Textes, dialogues et exercices écrits par Winners' English Center (aucun texte recopié du manuel).
   Cartes : "emoji|anglais|français|prononciation". Dialogues : "Nom|réplique".
   Exercices : la PREMIÈRE option est toujours la bonne réponse (l'appli mélange l'ordre). */
(function(E){
function card(x){return x.split('|')}
function ex(x){
  if(x.k==='qcm')return {k:'qcm',c:x.c,items:x.items.map(function(i){return {q:i[0],o:i.slice(1),a:i[1]}})};
  if(x.k==='trou')return {k:'trou',c:x.c,texte:x.t,trous:x.o.map(function(o){return {o:o,a:o[0]}})};
  if(x.k==='mot')return {k:'mot',c:x.c,items:x.items.map(function(i){return {q:i[0],a:i[1]}})};
}
function S(s){var o={titre:s.t,retiens:s.r};
  if(s.v)o.cartes={vocab:s.v.map(card),struct:(s.s||[]).map(card)};
  o.explore=[];
  if(s.txt)o.explore.push({k:'texte',titre:s.txt[0],para:s.txt[1],note:s.txt[2]});
  if(s.ec)o.explore.push({k:'ecoute',titre:s.ec[0],consigne:s.ec[1],lignes:s.ec[2].map(function(l){return l.split('|')})});
  if(s.d)o.explore.push({k:'dialogue',titre:'Listen and repeat · Écoutez et répétez',lignes:s.d.map(function(l){return l.split('|')})});
  if(s.tab)o.explore.push({k:'table',titre:s.tab[0],tete:s.tab[1],lignes:s.tab[2],note:s.tab[3]});
  if(s.tab2)o.explore.push({k:'table',titre:s.tab2[0],tete:s.tab2[1],lignes:s.tab2[2],note:s.tab2[3]});
  if(!o.explore.length)delete o.explore;
  if(s.p)o.pratique=s.p.map(ex);if(s.m)o.maison=s.m.map(ex);
  if(s.sit){o.eval=true;o.situation=s.sit}
  if(s.dire)o.dire=[{en:s.dire[0],p:s.dire[1]||'',libre:true,cles:s.dire[2]}];
  if(s.w)o.ecrire=s.w;
  return o}
function C(id,o){E.lessons[id]={type:'college',titre:o.t,fr:o.fr,skill:o.skill,contexte:o.ctx,bon:{vocab:o.voc,fonctions:o.fonc},dico:o.dico.map(card),lex:o.lex,sessions:o.ses.map(S)}}

E.classes.push({id:'2nde',nom:'2nde',cycle:'Lycée',titre:'Win in 2nde',desc:'Le programme de 2nde : reading, speaking, listening, writing, grammaire expliquée en français, lexique complet et préparation au BAC.'});
E.units['2nde']=[
 {t:'People',fr:'Les gens',e:'🧑‍🤝‍🧑',lessons:['2nde_u1_l1','2nde_u1_l2','2nde_u1_l3','2nde_u1_l4','2nde_u1_rev']}
];

/* ======================= UNIT 1 : PEOPLE ======================= */

/* ---------- Lesson 1 · READING ---------- */
C('2nde_u1_l1',{t:'Teenagers under pressure',fr:'Les ados sous pression',skill:'READING',
 ctx:'Pendant une réunion du club d\'anglais de votre lycée, les élèves de 2nde lisent un article sur la délinquance juvénile. Ils veulent en comprendre les causes et les conséquences, puis proposer des solutions lors d\'un débat.',
 voc:'Les problèmes de société (social issues) et la délinquance juvénile',
 fonc:['Comprendre un texte : skimming, scanning et lecture détaillée','Exprimer des faits et des habitudes (le présent simple)','Utiliser les adverbes de fréquence (always, often, never…)'],
 dico:['teenager|adolescent(e)|tinn-éï-djeur','issue|problème, question|i-chou','peer|camarade du même âge|pir','pressure|pression|prè-cheur','crime|délit, crime|kraïm','law|loi|lo','risk|risque|risk','behaviour|comportement|bi-héï-vieur'],
 lex:{cats:[
   ['Les problèmes de société',['juvenile delinquency|la délinquance juvénile','social issue|un problème de société','peer pressure|la pression des camarades','gang|un gang, une bande','theft|le vol','violence|la violence','addiction|la dépendance, l\'addiction','school dropout|le décrochage scolaire','unemployment|le chômage','poverty|la pauvreté']],
   ['Les causes et les conséquences',['cause|une cause','consequence|une conséquence','to lead to|mener à, entraîner','to result in|avoir pour résultat','to be at risk|être en danger','to break the law|enfreindre la loi','to get into trouble|s\'attirer des ennuis','prison|la prison']],
   ['Les solutions',['to prevent|prévenir, empêcher','to raise awareness|sensibiliser','to give advice|donner des conseils','to support|soutenir','a youth club|un club de jeunes','an NGO|une ONG']]],
  expr:['What is the text about?|De quoi parle le texte ?','It is about…|Il s\'agit de…','One of the causes is…|L\'une des causes est…','This can lead to…|Cela peut mener à…','In my opinion,…|À mon avis,…','To solve this problem,…|Pour résoudre ce problème,…'],
  phr:['Many teenagers feel pressure from their friends.|Beaucoup d\'adolescents subissent la pression de leurs amis.','Poverty often leads to crime.|La pauvreté mène souvent à la délinquance.','Parents should talk openly with their children.|Les parents devraient parler ouvertement avec leurs enfants.','Youth clubs keep young people busy.|Les clubs de jeunes occupent les jeunes.'],
  gram:[['Présent simple (faits) : sujet + verbe (+ s à la 3e personne)','Teenagers need attention. / Poverty causes stress.','Les ados ont besoin d\'attention. / La pauvreté cause du stress.'],['Négation : don\'t / doesn\'t + verbe','He doesn\'t listen to his parents.','Il n\'écoute pas ses parents.'],['Question : Do / Does + sujet + verbe ?','Does peer pressure affect you?','La pression des camarades vous affecte-t-elle ?'],['Adverbe de fréquence avant le verbe (après « be »)','They often skip school. / She is always late.','Ils sèchent souvent les cours. / Elle est toujours en retard.']],
  prat:['Traduisez : La pauvreté mène souvent à la délinquance.|Poverty often leads to crime.','Traduisez : Il n\'écoute jamais ses parents.|He never listens to his parents.','Donnez le mot anglais : le décrochage scolaire|school dropout','Donnez le mot anglais : sensibiliser|to raise awareness']},
 ses:[
 {t:'Session 1 · Lead-in et lecture du texte',
  v:['🧑‍🎓|a teenager|un(e) adolescent(e)|tinn-éï-djeur','👥|peer pressure|la pression des camarades|pir prè-cheur','🚨|juvenile delinquency|la délinquance juvénile|djou-vè-naïl di-linn-kwenn-si','👊|violence|la violence|vaï-o-lenns','👜|theft|le vol|zèft','🎒|school dropout|le décrochage scolaire|skoul drop-aout','🔗|addiction|la dépendance|a-dik-cheunn','🏚️|poverty|la pauvreté|po-veur-ti'],
  s:['❓|What is the text about?|De quoi parle le texte ?|wot iz ze tèkst a-baout','📄|It is about juvenile delinquency.|Il parle de la délinquance juvénile.|it iz a-baout djou-vè-naïl di-linn-kwenn-si','➡️|One of the causes is poverty.|L\'une des causes est la pauvreté.|wann ov ze ko-ziz iz po-veur-ti','⚠️|This can lead to prison.|Cela peut mener à la prison.|zis kann lid tou pri-zeunn'],
  txt:['Why do some teenagers go wrong?',[
   'Every year, thousands of young people get into trouble with the law. Some steal phones in the street, some join gangs, and others skip school for weeks. Experts call this problem juvenile delinquency, and it worries parents, teachers and governments all over the world.',
   'There are many causes. Some teenagers grow up in poverty and see crime as an easy way to get money. Others feel lonely because their parents work all day and never have time to talk with them. Peer pressure is also very strong: a boy who wants to fit in with his friends often does what the group does, even when he knows it is wrong.',
   'The consequences are serious. A young offender often drops out of school, loses the trust of his family and sometimes ends up in prison. Later, it is hard for him to find a job.',
   'Fortunately, we can prevent this problem. Parents can listen to their children and spend time with them. Schools can organise clubs and sports activities that keep students busy. Youth associations can raise awareness and give young people a second chance.'],
   'Texte écrit par Winners\' English Center. Touchez un paragraphe pour l\'écouter.'],
  p:[{k:'qcm',c:'A · Skimming : lisez vite le texte et choisissez l\'idée générale.',items:[['The text is about…','the causes, consequences and solutions of juvenile delinquency','the history of prisons','sports activities at school']]},
     {k:'mot',c:'B · Trouvez dans le texte le mot qui a le même sens. Exemple : young people → TEENAGERS',items:[['take (something that is not yours) — §1','STEAL'],['stay away from (school) — §1','SKIP'],['alone and sad — §2','LONELY'],['very important, grave — §3','SERIOUS'],['stop (something) before it happens — §4','PREVENT']]},
     {k:'qcm',c:'C · Scanning : vrai ou faux ? Choisissez la bonne réponse.',items:[['Juvenile delinquency worries people all over the world.','True','False'],['All teenagers who are poor become criminals.','False','True'],['Peer pressure can push a boy to do wrong things.','True','False'],['It is easy for a young offender to find a job later.','False','True'],['Schools can help by organising clubs and sports.','True','False']]}],
  r:['Lire un texte : <b>skimming</b> (lire vite pour l\'idée générale), <b>scanning</b> (chercher une information précise), lecture détaillée.','Vocabulaire : <b>peer pressure, poverty, theft, school dropout, to prevent, to raise awareness</b>.']},
 {t:'Session 2 · Exprimer des faits et des habitudes',
  v:['🔁|always|toujours|ol-wéïz','📈|usually|d\'habitude|you-jou-a-li','🔄|often|souvent|o-feunn','↔️|sometimes|parfois|seum-taïmz','📉|rarely|rarement|rèr-li','🚫|never|jamais|nè-veur'],
  s:['🧑|He often skips school.|Il sèche souvent les cours.|hi o-feunn skips skoul','👧|She never breaks the law.|Elle n\'enfreint jamais la loi.|chi nè-veur bréïks ze lo','❓|Do you often feel pressure?|Ressentez-vous souvent de la pression ?|dou you o-feunn fil prè-cheur','⏰|They are always late.|Ils sont toujours en retard.|zéï ar ol-wéïz léït'],
  tab:['Le présent simple : faits généraux et habitudes',['Forme','Règle','Exemple'],[['Affirmative','sujet + verbe (+ -s / -es avec he, she, it)','Poverty causes crime. She watches TV every day.'],['Négative','don\'t / doesn\'t + verbe sans -s','He doesn\'t listen to his parents.'],['Question','Do / Does + sujet + verbe ?','Does your brother play football?']],'On emploie le présent simple pour les <b>vérités générales</b> (Water boils at 100°C), les <b>faits</b> et les <b>habitudes</b> (I get up at 6).'],
  tab2:['La place des adverbes de fréquence',['Cas','Place','Exemple'],[['Verbe ordinaire','AVANT le verbe','They often play cards.'],['Verbe « to be »','APRÈS « be »','She is always kind.'],['Auxiliaire','entre l\'auxiliaire et le verbe','He doesn\'t usually go out.']]],
  p:[{k:'qcm',c:'Choisissez la bonne forme du verbe.',items:[['Teenagers … attention from their parents.','need','needs','needing'],['Peer pressure … young people.','affects','affect','affecting'],['My cousin … to the youth club every Saturday.','goes','go','going'],['… your friends smoke?','Do','Does','Are'],['He … steal. He is honest.','doesn\'t','don\'t','isn\'t']]},
     {k:'qcm',c:'Où se place l\'adverbe ? Choisissez la bonne phrase.',items:[['(always)','She is always polite.','She always is polite.','Always she is polite.'],['(often)','They often help their neighbours.','They help often their neighbours.','Often they help their neighbours always.'],['(never)','I never skip school.','I skip never school.','I don\'t never skip school.']]}],
  m:[{k:'trou',c:'Complétez le texte avec la bonne forme du verbe.',t:'Jack [1] in a small town. He [2] to school every day, but he [3] like maths. In the evening, he usually [4] football with his friends. His parents [5] that sport keeps him away from trouble.',o:[['lives','live','living'],['goes','go','is going'],['doesn\'t','don\'t','isn\'t'],['plays','play','playing'],['think','thinks','thinking']]}],
  r:['Présent simple : <b>he / she / it + verbe-s</b>, <b>don\'t / doesn\'t</b>, <b>Do / Does…?</b>','Adverbes de fréquence : <b>always, usually, often, sometimes, rarely, never</b> — avant le verbe, après « be ».']},
 {t:'Session 3 · Communication activity',
  sit:'Vous êtes le représentant de l\'ONG « Safe Teens Club ». Une journaliste du journal de l\'école, Grace, vous interroge sur la délinquance juvénile. Complétez l\'interview, puis présentez à voix haute une cause, une conséquence et une solution.',
  p:[{k:'trou',c:'Complétez l\'interview.',t:'Grace: Good morning. What is your NGO about?\nYou: We [1] young people who are at risk.\nGrace: What are the causes of juvenile delinquency?\nYou: One of the causes [2] poverty. Peer pressure is [3] a cause.\nGrace: What are the consequences?\nYou: It can [4] to school dropout and prison.\nGrace: What can we do?\nYou: Parents should [5] to their children, and schools can organise clubs.',o:[['help','helps','helping'],['is','are','be'],['also','too much','never'],['lead','leads','leading'],['listen','listens','to listen']]}],
  dire:['In my opinion, one of the causes of juvenile delinquency is poverty. It can lead to prison and school dropout. To solve this problem, parents should listen to their children.','',[['donner une cause','cause|because of|poverty|peer pressure|lonely|loneliness'],['donner une conséquence','lead to|leads to|result|prison|dropout|drop out|trouble'],['proposer une solution','solve|should|can help|prevent|club|listen|awareness'],['donner votre opinion','in my opinion|i think|i believe|for me']]],
  r:['Je sais <b>parler d\'un problème de société</b> : causes, conséquences, solutions.','Je sais utiliser le <b>présent simple</b> pour les faits et les habitudes.']}
 ]});

/* ---------- Lesson 2 · SPEAKING ---------- */
C('2nde_u1_l2',{t:'What is she like?',fr:'Comment est-elle ?',skill:'SPEAKING',
 ctx:'Votre lycée organise un concours : « Le camarade de l\'année ». Chaque élève doit présenter à l\'oral un(e) camarade : son apparence, son caractère et ce qu\'il ou elle fait en ce moment pour aider les autres.',
 voc:'L\'apparence physique et la personnalité (personal traits)',
 fonc:['Décrire l\'apparence physique et la personnalité d\'une personne','Exprimer des actions en cours (le présent continu)','Prononcer le « -s » final des verbes et des noms : /s/, /z/, /iz/'],
 dico:['look like|ressembler à (apparence)|louk laïk','be like|être (caractère)|bi laïk','height|la taille|haït','hair|les cheveux|hèr','kind|gentil(le)|kaïnd','shy|timide|chaï','honest|honnête|o-nest','lazy|paresseux(se)|léï-zi'],
 lex:{cats:[
   ['La taille et la silhouette',['tall|grand(e)','short|petit(e)','of medium height|de taille moyenne','slim|mince','thin|maigre','overweight|en surpoids','well-built|bien bâti(e)']],
   ['Le visage et les cheveux',['curly hair|cheveux frisés','straight hair|cheveux raides','long / short hair|cheveux longs / courts','bald|chauve','a beard|une barbe','a moustache|une moustache','dark / fair skin|peau foncée / claire','glasses|des lunettes']],
   ['Les qualités',['kind|gentil(le)','generous|généreux(se)','honest|honnête','hard-working|travailleur(se)','friendly|sympathique','patient|patient(e)','brave|courageux(se)','funny|drôle']],
   ['Les défauts',['lazy|paresseux(se)','selfish|égoïste','rude|impoli(e)','shy|timide','bossy|autoritaire','moody|lunatique']]],
  expr:['What does she look like?|À quoi ressemble-t-elle ? (physique)','What is she like?|Comment est-elle ? (caractère)','She is tall and slim.|Elle est grande et mince.','He has got short curly hair.|Il a les cheveux courts et frisés.','He is the kind of person who…|C\'est le genre de personne qui…','I really appreciate her because…|Je l\'apprécie beaucoup parce que…'],
  phr:['My best friend is of medium height with long straight hair.|Mon meilleur ami est de taille moyenne avec de longs cheveux raides.','She is generous: she always shares her lunch.|Elle est généreuse : elle partage toujours son déjeuner.','Right now, he is helping a classmate with maths.|En ce moment, il aide un camarade en maths.','He is never rude to the teachers.|Il n\'est jamais impoli avec les professeurs.'],
  gram:[['Présent continu : be (am/is/are) + verbe-ing','She is reading a book now.','Elle lit un livre maintenant.'],['Négation : be + not + verbe-ing','They aren\'t listening.','Ils n\'écoutent pas.'],['Question : Be + sujet + verbe-ing ?','Are you working at the moment?','Travailles-tu en ce moment ?'],['Présent simple ≠ présent continu','He usually walks to school, but today he is taking the bus.','D\'habitude il va à l\'école à pied, mais aujourd\'hui il prend le bus.']],
  prat:['Traduisez : À quoi ressemble ton frère ?|What does your brother look like?','Traduisez : Elle aide sa mère en ce moment.|She is helping her mother at the moment.','Donnez le contraire de « generous »|selfish','Donnez le contraire de « hard-working »|lazy']},
 ses:[
 {t:'Session 1 · L\'apparence et le caractère',
  v:['🧍|tall|grand(e)|tol','🧒|short|petit(e)|chort','🧑‍🦱|curly hair|cheveux frisés|keur-li hèr','👩|straight hair|cheveux raides|stréït hèr','👨‍🦲|bald|chauve|bold','🧔|a beard|une barbe|eu bird','😊|kind|gentil(le)|kaïnd','💪|hard-working|travailleur(se)|hard-weur-king','😳|shy|timide|chaï','😤|selfish|égoïste|sèl-fich'],
  s:['❓|What does she look like?|À quoi ressemble-t-elle ?|wot deuz chi louk laïk','👩|She is tall with long curly hair.|Elle est grande avec de longs cheveux frisés.|chi iz tol wiz long keur-li hèr','❓|What is he like?|Comment est-il (caractère) ?|wot iz hi laïk','😊|He is kind and hard-working.|Il est gentil et travailleur.|hi iz kaïnd ènd hard-weur-king'],
  d:['Oliver|Who are you going to present for the competition?','Amelia|My classmate, Chloe.','Oliver|What does she look like?','Amelia|She is of medium height, with long straight hair and glasses.','Oliver|And what is she like?','Amelia|She is very kind and generous. She is never rude to anybody.','Oliver|Is she shy?','Amelia|A little, but she is always ready to help.'],
  tab:['« Look like » ou « be like » ?',['Question','Sens','Réponse'],[['What does he look like?','son physique','He is tall and thin.'],['What is he like?','son caractère','He is funny and honest.'],['What does he like?','ce qu\'il aime','He likes music.']],'Ne confondez pas : <b>look like</b> = apparence, <b>be like</b> = caractère, <b>like</b> = aimer.'],
  p:[{k:'qcm',c:'Physique ou caractère ? Choisissez la bonne réponse.',items:[['What does your sister look like?','She is short and slim.','She is very honest.','She likes dancing.'],['What is your teacher like?','He is patient and funny.','He is bald.','He has got a beard.'],['What does your father like?','He likes football.','He is tall.','He is kind.']]},
     {k:'qcm',c:'Trouvez le contraire.',items:[['kind','rude','friendly','generous'],['hard-working','lazy','brave','honest'],['generous','selfish','patient','funny'],['tall','short','slim','bald']]}],
  r:['Physique : <b>tall, short, slim, curly / straight hair, bald, a beard, glasses</b>.','Caractère : <b>kind, generous, honest, hard-working, shy, lazy, selfish, rude</b>.','<b>What does he look like?</b> (physique) ≠ <b>What is he like?</b> (caractère)']},
 {t:'Session 2 · Actions en cours et prononciation du « -s »',
  v:['📖|reading|en train de lire|ri-ding','✍️|writing|en train d\'écrire|raï-ting','🤝|helping|en train d\'aider|hèl-ping','🏃|running|en train de courir|reu-ning','💬|talking|en train de parler|to-king','🎧|listening|en train d\'écouter|lis-se-ning'],
  s:['👀|What is she doing now?|Que fait-elle maintenant ?|wot iz chi dou-ing naou','📖|She is reading in the library.|Elle lit à la bibliothèque.|chi iz ri-ding inn ze laï-bre-ri','❓|Are they listening?|Est-ce qu\'ils écoutent ?|ar zéï lis-se-ning','🚫|He isn\'t working today.|Il ne travaille pas aujourd\'hui.|hi i-zeunt weur-king tou-déï'],
  tab:['Le présent continu : actions en cours (en ce moment)',['Forme','Règle','Exemple'],[['Affirmative','am / is / are + verbe-ing','She is helping her friend.'],['Négative','am / is / are + not + verbe-ing','They aren\'t playing.'],['Question','Am / Is / Are + sujet + verbe-ing ?','Is he studying now?']],'Mots-repères : <b>now, right now, at the moment, today, Look!, Listen!</b>. Orthographe : run → running, write → writing.'],
  tab2:['Prononcer le « -s » final',['Son','Quand ?','Exemples'],[['/s/','après p, t, k, f','works, helps, books'],['/z/','après une voyelle ou b, d, g, l, m, n, r, v','plays, friends, reads'],['/iz/','après s, z, sh, ch, x, ge','watches, classes, washes']]],
  p:[{k:'qcm',c:'Présent simple ou présent continu ?',items:[['Look! Chloe … a classmate.','is helping','helps','help'],['She … her friends every day.','helps','is helping','help'],['Listen! The teacher …','is talking','talks','talk'],['We … to school on Saturdays.','don\'t go','aren\'t going','doesn\'t go'],['At the moment, I … a book.','am reading','read','reads']]},
     {k:'qcm',c:'Comment se prononce le « -s » final ?',items:[['works','/s/','/z/','/iz/'],['plays','/z/','/s/','/iz/'],['watches','/iz/','/s/','/z/'],['books','/s/','/z/','/iz/'],['friends','/z/','/s/','/iz/'],['classes','/iz/','/s/','/z/']]}],
  m:[{k:'trou',c:'Complétez avec le présent simple ou le présent continu.',t:'Chloe usually [1] to school by bus, but today she [2] because the bus is late. Right now, she [3] a young boy to cross the road. She always [4] other people. That is why everybody [5] her.',o:[['goes','is going','go'],['is walking','walks','walk'],['is helping','helps','help'],['helps','is helping','help'],['likes','is liking','like']]}],
  r:['Présent continu : <b>am / is / are + verbe-ing</b> pour une action en cours.','Présent simple = habitude ; présent continu = maintenant.','Le « -s » final : <b>/s/</b> (works), <b>/z/</b> (plays), <b>/iz/</b> (watches).']},
 {t:'Session 3 · Communication activity',
  sit:'C\'est le jour du concours « Le camarade de l\'année ». Présentez votre meilleur(e) ami(e) au jury : son physique, son caractère et ce qu\'il ou elle fait en ce moment pour aider les autres.',
  p:[{k:'trou',c:'Complétez la présentation de Daniel.',t:'I would like to present my friend Daniel. He is tall [1] short curly hair. He is very [2] : he always shares his things. He is never [3] to the teachers. At the moment, he [4] the younger students with their homework. That is why I think he [5] the best classmate of the year.',o:[['with','and','has'],['generous','selfish','lazy'],['rude','kind','honest'],['is helping','helps','help'],['is','are','being']]}],
  dire:['I would like to present my friend Daniel. He is tall with short curly hair. He is kind and generous. At the moment, he is helping the younger students with their homework.','',[['décrire le physique','tall|short|slim|hair|beard|glasses|medium height'],['décrire le caractère','kind|generous|honest|hard-working|friendly|patient|funny|brave'],['utiliser le présent continu','is helping|is working|is studying|is reading|is playing|is teaching|ing'],['présenter la personne','present|my friend|my classmate|his name|her name']]],
  r:['Je sais <b>décrire une personne</b> : physique et caractère.','Je sais utiliser le <b>présent continu</b> et bien prononcer le <b>-s</b> final.']}
 ]});

/* ---------- Lesson 3 · LISTENING ---------- */
C('2nde_u1_l3',{t:'What type of person are you?',fr:'Quel genre de personne êtes-vous ?',skill:'LISTENING',
 ctx:'Dans l\'émission de radio « Teen Talk », une psychologue, Dr Helen Carter, explique les différents types de personnes. Les élèves de votre classe écoutent l\'émission pour mieux se connaître et mieux vivre ensemble.',
 voc:'Les types de personnes (types of people)',
 fonc:['Comprendre un message audio (idée générale et détails)','Utiliser le gérondif (-ing) ou l\'infinitif (to + verbe) après certains verbes','Parler de sa personnalité et de ses goûts'],
 dico:['optimist|optimiste|op-ti-mist','pessimist|pessimiste|pè-si-mist','introvert|introverti(e)|inn-tro-veurt','extrovert|extraverti(e)|èks-tro-veurt','leader|meneur, chef|li-deur','follower|suiveur|fo-lo-weur','bully|harceleur|bou-li','volunteer|bénévole|vo-leunn-tir'],
 lex:{cats:[
   ['Les types de personnes',['an optimist|un(e) optimiste','a pessimist|un(e) pessimiste','an introvert|un(e) introverti(e)','an extrovert|un(e) extraverti(e)','a leader|un meneur, une meneuse','a follower|un suiveur, une suiveuse','a bully|un harceleur','a volunteer|un(e) bénévole','a bookworm|un rat de bibliothèque','a party animal|un fêtard']],
   ['Les verbes + gérondif (-ing)',['enjoy|aimer, apprécier','avoid|éviter','finish|finir','mind|voir un inconvénient à','keep|continuer à','practise|s\'entraîner à']],
   ['Les verbes + infinitif (to)',['want|vouloir','decide|décider','hope|espérer','plan|prévoir','refuse|refuser','learn|apprendre à']],
   ['Les verbes + les deux',['like|aimer','love|adorer','hate|détester','start / begin|commencer']]],
  expr:['I see myself as…|Je me vois comme…','I am more of a(n)…|Je suis plutôt un(e)…','I enjoy spending time with…|J\'aime passer du temps avec…','I avoid…|J\'évite de…','I would like to become…|J\'aimerais devenir…','Nobody is perfect.|Personne n\'est parfait.'],
  phr:['An introvert enjoys reading alone.|Un introverti aime lire seul.','An extrovert loves meeting new people.|Un extraverti adore rencontrer de nouvelles personnes.','I want to become a volunteer.|Je veux devenir bénévole.','We should avoid judging people.|Nous devrions éviter de juger les gens.'],
  gram:[['Verbe + -ing : enjoy, avoid, finish, mind, keep, practise','She enjoys helping others.','Elle aime aider les autres.'],['Verbe + to + base verbale : want, decide, hope, plan, refuse, learn','He wants to be a leader.','Il veut être un meneur.'],['Like / love / hate / start + -ing ou to','I like reading. = I like to read.','J\'aime lire.'],['Après une préposition : toujours -ing','She is good at listening.','Elle sait bien écouter.']],
  prat:['Traduisez : Elle évite de parler en public.|She avoids speaking in public.','Traduisez : Je veux devenir bénévole.|I want to become a volunteer.','Complétez : He enjoys … (play) football.|playing','Complétez : They decided … (help) the poor.|to help']},
 ses:[
 {t:'Session 1 · Écoute : l\'émission « Teen Talk »',
  v:['🌞|an optimist|un(e) optimiste|eunn op-ti-mist','🌧️|a pessimist|un(e) pessimiste|eu pè-si-mist','📚|an introvert|un(e) introverti(e)|eunn inn-tro-veurt','🎉|an extrovert|un(e) extraverti(e)|eunn èks-tro-veurt','👑|a leader|un meneur|eu li-deur','🐑|a follower|un suiveur|eu fo-lo-weur','😠|a bully|un harceleur|eu bou-li','🤲|a volunteer|un(e) bénévole|eu vo-leunn-tir'],
  s:['❓|What type of person are you?|Quel genre de personne es-tu ?|wot taïp ov peur-seunn ar you','🙂|I am more of an introvert.|Je suis plutôt introverti(e).|aï èm mor ov eunn inn-tro-veurt','🌞|She always sees the bright side.|Elle voit toujours le bon côté.|chi ol-wéïz siz ze braït saïd'],
  ec:['Teen Talk — Radio programme','Écoutez l\'émission une première fois pour l\'idée générale, puis une deuxième fois pour répondre aux questions. Vous pouvez afficher le texte après l\'écoute.',[
   'Presenter|Good afternoon and welcome to Teen Talk. Today, Dr Helen Carter is here to talk about personality. Doctor, are there different types of people?',
   'Dr Carter|Yes, there are. Some people are introverts. They enjoy reading or spending time alone, and they avoid big parties. Others are extroverts. They love meeting new people and talking in groups.',
   'Presenter|And what about optimists and pessimists?',
   'Dr Carter|An optimist always sees the bright side of life. A pessimist usually expects the worst. In a team, we also find leaders, who like to make decisions, and followers, who prefer to listen.',
   'Presenter|Is one type better than another?',
   'Dr Carter|No, not at all! Every type is useful. The real problem is bullies, who hurt others. I want to encourage young people to become volunteers and to respect everybody.',
   'Presenter|Thank you, Doctor. That was Teen Talk.']],
  p:[{k:'qcm',c:'A · Écoutez et choisissez l\'idée générale.',items:[['The programme is about…','the different types of people','the dangers of drugs','the history of radio']]},
     {k:'qcm',c:'B · Écoutez encore et choisissez la bonne réponse.',items:[['Who is the guest of the programme?','a psychologist','a football player','a teacher'],['Introverts enjoy…','reading or spending time alone','going to big parties','talking in big groups'],['An optimist…','always sees the bright side of life','usually expects the worst','hurts other people'],['Leaders like…','making decisions','listening only','avoiding people'],['According to Dr Carter, the real problem is…','bullies','introverts','followers']]}],
  r:['Écouter : d\'abord l\'<b>idée générale</b>, puis les <b>détails</b>.','Types de personnes : <b>optimist, pessimist, introvert, extrovert, leader, follower, bully, volunteer</b>.']},
 {t:'Session 2 · Language corner : gérondif ou infinitif ?',
  v:['😊|enjoy + -ing|aimer faire|inn-djoï','🙅|avoid + -ing|éviter de faire|a-void','🏁|finish + -ing|finir de faire|fi-nich','🎯|want + to|vouloir faire|wont','🤞|hope + to|espérer faire|hop','✅|decide + to|décider de faire|di-saïd'],
  s:['📚|She enjoys reading alone.|Elle aime lire seule.|chi inn-djoïz ri-ding a-lon','🎉|He avoids going to parties.|Il évite d\'aller aux fêtes.|hi a-voïdz go-ing tou par-tiz','🎯|I want to become a leader.|Je veux devenir un meneur.|aï wont tou bi-keum eu li-deur','✅|They decided to help.|Ils ont décidé d\'aider.|zéï di-saï-did tou hèlp'],
  tab:['Gérondif (-ing) ou infinitif (to) ?',['Après…','On utilise','Exemple'],[['enjoy, avoid, finish, mind, keep, practise','verbe + -ing','I enjoy meeting people.'],['want, decide, hope, plan, refuse, learn, would like','to + verbe','She wants to help.'],['like, love, hate, start, begin','-ing OU to','I love dancing / to dance.'],['une préposition (at, of, in, about…)','verbe + -ing','He is good at speaking.']]],
  p:[{k:'qcm',c:'Choisissez la bonne forme.',items:[['Introverts enjoy … alone.','reading','to read','read'],['I want … a volunteer.','to become','becoming','become'],['She avoids … in public.','speaking','to speak','speak'],['They decided … the poor.','to help','helping','help'],['He is good at … to people.','listening','to listen','listen'],['We hope … the competition.','to win','winning','win']]}],
  m:[{k:'trou',c:'Complétez le message de Lucy avec la bonne forme.',t:'Hi! My name is Lucy. I am an extrovert: I love [1] new people. I hate [2] alone at home. Next year, I want [3] a volunteer. I would like [4] children. I am good at [5] stories!',o:[['meeting','meet','to meeting'],['staying','stay','stays'],['to become','becoming','become'],['to help','helping','help'],['telling','to tell','tell']]}],
  r:['<b>enjoy / avoid / finish / mind / keep + -ing</b>','<b>want / decide / hope / plan / refuse / would like + to</b>','<b>like / love / hate / start + -ing ou to</b> · après une préposition : <b>-ing</b>.']},
 {t:'Session 3 · Communication activity',
  sit:'Votre classe prépare un « portrait de classe » pour le club d\'anglais. Chacun doit dire quel type de personne il est, ce qu\'il aime faire, ce qu\'il évite et ce qu\'il veut devenir.',
  p:[{k:'trou',c:'Complétez le portrait de Harry.',t:'I am Harry. I think I am more of an [1] : I enjoy [2] alone and I avoid [3] to big parties. But I am also an optimist: I always see the bright [4] of life. Later, I want [5] a doctor.',o:[['introvert','extrovert','bully'],['reading','to read','read'],['going','to go','go'],['side','way','time'],['to become','becoming','become']]}],
  dire:['I am more of an extrovert. I enjoy meeting new people and I avoid staying alone. Later, I want to become a volunteer.','',[['dire votre type de personne','introvert|extrovert|optimist|pessimist|leader|follower|volunteer'],['utiliser un verbe + -ing','enjoy|enjoys|avoid|avoids|finish|love|like|hate|ing'],['utiliser un verbe + to','want to|wants to|would like to|hope to|decide to|plan to'],['parler de l\'avenir','later|become|future|one day']]],
  r:['Je sais <b>comprendre une émission</b> sur les types de personnes.','Je sais choisir entre le <b>gérondif (-ing)</b> et l\'<b>infinitif (to)</b>.']}
 ]});

/* ---------- Lesson 4 · WRITING ---------- */
C('2nde_u1_l4',{t:'A person I admire',fr:'Une personne que j\'admire',skill:'WRITING',
 ctx:'Le magazine de votre lycée lance un concours d\'écriture : « Une personne que j\'admire ». Chaque élève de 2nde doit écrire un paragraphe en anglais pour décrire une personne qu\'il admire : son apparence, son caractère, ses habitudes et pourquoi il l\'admire.',
 voc:'Les verbes à particule (phrasal verbs) pour parler des personnes',
 fonc:['Écrire un paragraphe pour décrire une personne','Organiser un paragraphe : phrase d\'introduction, développement, conclusion','Utiliser les verbes à particule (grow up, look after, look up to…)'],
 dico:['admire|admirer|ad-maï-eur','paragraph|paragraphe|pa-ra-graf','topic sentence|phrase d\'introduction|to-pik sèn-tenns','support|soutenir|seu-port','role model|un modèle|rol mo-deul','proud|fier, fière|praoud','respect|respecter|ris-pèkt','achieve|réussir, accomplir|a-tchiv'],
 lex:{cats:[
   ['Les verbes à particule (phrasal verbs)',['to grow up|grandir','to bring up|élever (un enfant)','to look after|s\'occuper de','to look up to|admirer, prendre pour modèle','to get on with|bien s\'entendre avec','to take after|ressembler à (un parent)','to give up|abandonner, renoncer','to set up|créer, fonder']],
   ['Pour organiser un paragraphe',['a topic sentence|une phrase d\'introduction','supporting sentences|des phrases de développement','a concluding sentence|une phrase de conclusion','first of all|tout d\'abord','moreover|de plus','also|aussi','because|parce que','finally|enfin','that is why|c\'est pourquoi']],
   ['Pour parler d\'une personne admirée',['a role model|un modèle','to admire|admirer','to be proud of|être fier de','to inspire|inspirer','to achieve|réussir, accomplir','a hard worker|un(e) grand(e) travailleur(se)']]],
  expr:['The person I admire most is…|La personne que j\'admire le plus est…','I look up to her because…|Je la prends pour modèle parce que…','She has always been there for me.|Elle a toujours été là pour moi.','She never gives up.|Elle n\'abandonne jamais.','That is why she is my role model.|C\'est pourquoi elle est mon modèle.'],
  phr:['My grandmother brought up six children alone.|Ma grand-mère a élevé seule six enfants.','I take after my father: we are both tall.|Je ressemble à mon père : nous sommes tous les deux grands.','I get on well with my aunt.|Je m\'entends bien avec ma tante.','My uncle set up a small business in his town.|Mon oncle a créé une petite entreprise dans sa ville.'],
  gram:[['Phrasal verb = verbe + particule (up, after, on, off…)','She looks after her little brother.','Elle s\'occupe de son petit frère.'],['Le sens change avec la particule','look at (regarder) / look after (s\'occuper de) / look up to (admirer)','—'],['Au présent simple, le -s va sur le verbe','He gets on with everybody.','Il s\'entend avec tout le monde.']],
  prat:['Traduisez : Elle s\'occupe de ses grands-parents.|She looks after her grandparents.','Traduisez : Je prends mon oncle pour modèle.|I look up to my uncle.','Quel phrasal verb signifie « abandonner » ?|give up','Quel phrasal verb signifie « grandir » ?|grow up']},
 ses:[
 {t:'Session 1 · Les verbes à particule et un paragraphe modèle',
  v:['🌱|to grow up|grandir|tou gro eup','👶|to bring up|élever (un enfant)|tou bring eup','🤱|to look after|s\'occuper de|tou louk af-teur','🙏|to look up to|admirer|tou louk eup tou','🤝|to get on with|bien s\'entendre avec|tou guèt onn wiz','👨‍👦|to take after|ressembler à|tou téïk af-teur','🏳️|to give up|abandonner|tou guiv eup','🏗️|to set up|créer, fonder|tou sèt eup'],
  s:['⭐|The person I admire most is my mother.|La personne que j\'admire le plus est ma mère.|ze peur-seunn aï ad-maï-eur most iz maï meu-zeur','🙏|I look up to her because she never gives up.|Je la prends pour modèle car elle n\'abandonne jamais.|aï louk eup tou heur bi-koz chi nè-veur guivz eup'],
  txt:['Model paragraph: My grandmother, my role model',[
   'The person I admire most is my grandmother, Mrs Rose Bennett. She is short and slim, with white curly hair and a warm smile. She grew up in a poor family, but she never gave up. After her husband died, she brought up five children alone and she also set up a small bakery in her town. Moreover, she is generous and patient: she always looks after her neighbours when they are sick, and she gets on well with everybody. Today, she still gets up at five every morning to work. That is why I look up to her: she is a true role model for me.'],
   'Repérez : la phrase d\'introduction (en premier), les phrases de développement, et la phrase de conclusion (« That is why… »).'],
  p:[{k:'qcm',c:'A · Lisez le paragraphe modèle et choisissez la bonne réponse.',items:[['Who is the writer\'s role model?','his grandmother','his teacher','his neighbour'],['What does she look like?','short and slim, with white curly hair','tall and bald','tall with long straight hair'],['What did she set up?','a small bakery','a school','a hospital'],['Which sentence is the topic sentence?','The person I admire most is my grandmother.','She is short and slim.','That is why I look up to her.']]},
     {k:'qcm',c:'B · Choisissez le bon phrasal verb.',items:[['She … five children alone. (élever)','brought up','gave up','looked at'],['I … my father: we have the same eyes. (ressembler)','take after','look after','get on with'],['He … his little sister when his parents are at work. (s\'occuper de)','looks after','looks up to','sets up'],['Don\'t …! You can do it! (abandonner)','give up','grow up','bring up']]}],
  r:['Phrasal verbs : <b>grow up, bring up, look after, look up to, get on with, take after, give up, set up</b>.']},
 {t:'Session 2 · Writing strategies : construire un paragraphe',
  v:['1️⃣|first of all|tout d\'abord|feurst ov ol','➕|moreover|de plus|mor-o-veur','➕|also|aussi|ol-so','❓|because|parce que|bi-koz','🏁|finally|enfin|faï-na-li','🔚|that is why|c\'est pourquoi|zat iz waï'],
  s:['🟢|The topic sentence gives the main idea.|La phrase d\'introduction donne l\'idée principale.|ze to-pik sèn-tenns guivz ze méïn aï-di-a','🔴|The concluding sentence closes the paragraph.|La phrase de conclusion ferme le paragraphe.|ze kon-klou-ding sèn-tenns klo-ziz ze pa-ra-graf'],
  tab:['Les 3 parties d\'un bon paragraphe',['Partie','Rôle','Exemple'],[['Topic sentence','présenter la personne (idée principale)','The person I admire most is my uncle, Mr James Cole.'],['Supporting sentences (4 à 6)','physique, caractère, habitudes, réussites, avec des exemples','He is tall and well-built. He is honest and hard-working…'],['Concluding sentence','dire pourquoi vous l\'admirez','That is why I look up to him.']],'Écrivez au <b>présent simple</b> pour décrire la personne et ses habitudes, et au <b>passé</b> pour raconter ce qu\'elle a fait (grew up, set up…).'],
  tab2:['Méthode en 5 étapes (avant d\'écrire)',['Étape','À faire'],[['1. Choisir','une personne que vous connaissez bien'],['2. Noter','3 adjectifs pour le physique, 3 pour le caractère'],['3. Trouver','1 ou 2 exemples précis (une habitude, une réussite)'],['4. Relier','vos idées avec first of all, moreover, also, because, that is why'],['5. Relire','majuscules, -s du présent simple, ponctuation, 80 à 120 mots']]],
  p:[{k:'qcm',c:'Choisissez le bon mot de liaison.',items:[['… , she is very generous. (De plus)','Moreover','Because','Finally'],['I admire him … he never gives up. (parce que)','because','moreover','first of all'],['… , she is a true role model. (C\'est pourquoi)','That is why','Also','Because'],['Which sentence is a good concluding sentence?','That is why my uncle is my hero.','My uncle is tall.','He gets up at six.']]}],
  m:[{k:'trou',c:'Remettez le paragraphe en ordre en choisissant les mots qui manquent.',t:'[1] person I admire most is my aunt, Mrs Lucy Hall. She is tall [2] long straight hair. She is kind and patient. [3], she looks after sick children in a hospital. She also [4] well with everybody. [5] I look up to her.',o:[['The','A','That'],['with','and','has'],['Moreover','Because','That is why'],['gets on','gives up','grows up'],['That is why','Because','Moreover']]}],
  r:['Un paragraphe = <b>topic sentence</b> + <b>supporting sentences</b> + <b>concluding sentence</b>.','Mots de liaison : <b>first of all, moreover, also, because, finally, that is why</b>.']},
 {t:'Session 3 · À vous d\'écrire !',
  sit:'Pour le concours d\'écriture du magazine de votre lycée, écrivez un paragraphe de 80 à 120 mots pour décrire une personne que vous admirez : son physique, son caractère, ses habitudes ou ses réussites, et pourquoi vous l\'admirez.',
  w:{consigne:'Écrivez un paragraphe de 80 à 120 mots : « A person I admire ».',min:80,max:120,
   etapes:['Commencez par la phrase d\'introduction : The person I admire most is…','Décrivez son physique (tall, short, slim, curly hair…).','Décrivez son caractère avec 2 ou 3 adjectifs et un exemple.','Parlez de ses habitudes (présent simple) ou de ses réussites (passé : grew up, set up…).','Utilisez au moins un phrasal verb et des mots de liaison.','Terminez par la phrase de conclusion : That is why I look up to…'],
   cles:[['écrire une phrase d\'introduction','admire|role model|the person'],['décrire le physique','tall|short|slim|thin|hair|beard|glasses|medium height|well-built'],['décrire le caractère','kind|generous|honest|hard-working|patient|friendly|brave|funny'],['utiliser un phrasal verb','grow up|grew up|bring up|brought up|look after|looks after|look up to|get on|gets on|take after|give up|gives up|gave up|set up'],['utiliser des mots de liaison','moreover|also|because|first of all|finally|that is why'],['écrire une phrase de conclusion','that is why|this is why|for all these reasons|that\'s why']],
   modele:'The person I admire most is my uncle, Mr James Cole. He is tall and well-built, with short black hair and a beard. First of all, he is honest and hard-working. He grew up in a small village, but he never gave up his dreams. He studied hard and set up a garage in our town. Moreover, he is very generous: he looks after his old parents and he often helps young people to find a job. He also gets on well with everybody in the neighbourhood. That is why I look up to him: he is my role model.'},
  r:['Je sais <b>écrire un paragraphe</b> pour décrire une personne.','Je sais utiliser les <b>phrasal verbs</b> et les <b>mots de liaison</b>.']}
 ]});

/* ---------- UNIT REVIEW 1 ---------- */
C('2nde_u1_rev',{t:'Let\'s consolidate 1',fr:'Révision de l\'unité 1',skill:'UNIT REVIEW',
 ctx:'Fin de l\'unité 1 « People ». Avant le prochain devoir, révisez tout le vocabulaire, la grammaire et la prononciation de l\'unité, puis entraînez-vous avec un petit test de type BAC.',
 voc:'Tout le vocabulaire de l\'unité 1 (social issues, personal traits, types of people, phrasal verbs)',
 fonc:['Réviser le présent simple et le présent continu','Réviser le gérondif et l\'infinitif','Réviser les phrasal verbs et la prononciation du -s final'],
 dico:['review|révision|ri-viou','consolidate|consolider|kon-so-li-déït','test|test, contrôle|tèst','mark|note|mark'],
 lex:{cats:[['Les mots-clés de l\'unité',['peer pressure|la pression des camarades','juvenile delinquency|la délinquance juvénile','to prevent|prévenir','hard-working|travailleur(se)','selfish|égoïste','an introvert|un(e) introverti(e)','a volunteer|un(e) bénévole','to look up to|admirer','to give up|abandonner']]],
  expr:['What does he look like? / What is he like?|Physique / caractère','I enjoy… / I want to…|J\'aime… / Je veux…','That is why…|C\'est pourquoi…'],
  phr:['She usually walks to school, but today she is taking the bus.|D\'habitude elle va à l\'école à pied, mais aujourd\'hui elle prend le bus.'],
  gram:[['Présent simple / présent continu','He often helps / He is helping now.','Il aide souvent / Il aide maintenant.'],['-ing / to','enjoy reading / want to read','aimer lire / vouloir lire']],
  prat:['Donnez le contraire de « lazy »|hard-working','Complétez : She avoids … (go) out at night.|going']},
 ses:[
 {t:'Session 1 · Vocabulaire et prononciation',
  p:[{k:'qcm',c:'A · Choisissez le bon mot.',items:[['A young person who breaks the law is a young…','offender','volunteer','leader'],['Someone who hurts other students is a…','bully','bookworm','follower'],['The opposite of « generous » is…','selfish','honest','patient'],['A person who always sees the bright side is an…','optimist','introvert','extrovert'],['Leaving school too early is…','school dropout','peer pressure','poverty']]},
     {k:'qcm',c:'B · Prononciation : comment se prononce le -s final ?',items:[['helps','/s/','/z/','/iz/'],['lives','/z/','/s/','/iz/'],['washes','/iz/','/s/','/z/'],['students','/s/','/z/','/iz/']]}],
  m:[{k:'mot',c:'C · Écrivez le mot anglais.',items:[['la pauvreté','POVERTY'],['timide','SHY'],['travailleur','HARD-WORKING'],['un(e) bénévole','VOLUNTEER'],['le vol','THEFT']]}],
  r:['Vocabulaire de l\'unité 1 révisé.','Le -s final : <b>/s/, /z/, /iz/</b>.']},
 {t:'Session 2 · Grammaire',
  p:[{k:'qcm',c:'A · Présent simple ou présent continu ?',items:[['Look! The children … in the yard.','are playing','play','plays'],['My brother usually … his homework after dinner.','does','is doing','do'],['Water … at 100°C.','boils','is boiling','boil'],['Be quiet! The baby …','is sleeping','sleeps','sleep']]},
     {k:'qcm',c:'B · Gérondif ou infinitif ?',items:[['She enjoys … to music.','listening','to listen','listen'],['They want … a club.','to set up','setting up','set up'],['He finished … his paragraph.','writing','to write','write'],['I hope … you soon.','to see','seeing','see']]},
     {k:'qcm',c:'C · Phrasal verbs : choisissez le bon.',items:[['She … her grandmother every weekend. (s\'occuper de)','looks after','looks up to','gives up'],['I … my mother: we are both funny. (ressembler à)','take after','set up','grow up'],['Never … your dreams! (abandonner)','give up','bring up','get on']]}],
  r:['Présent simple (habitudes, vérités) / présent continu (maintenant).','<b>enjoy, avoid, finish + -ing</b> · <b>want, hope, decide + to</b>.']},
 {t:'Session 3 · My English test (type BAC)',
  sit:'Petit test de type BAC : lisez le texte, répondez aux questions, puis présentez oralement une personne que vous admirez.',
  txt:['Text: A volunteer in my town',[
   'Ethan is seventeen and he lives in a small town in Wales. Every Saturday, he goes to the youth centre where he helps younger students with their homework. He is patient, friendly and very hard-working. Ethan grew up in a poor family, but he never gave up his studies. Today, he wants to become a teacher. "I enjoy helping others," he says. "Some teenagers feel lonely and get into trouble. I want to show them that there is another way."'],
   'Lisez le texte (touchez-le pour l\'écouter), puis répondez.'],
  p:[{k:'qcm',c:'A · Comprehension : choisissez la bonne réponse.',items:[['The text is about…','a young volunteer','a famous footballer','a school director'],['Where does Ethan help students?','at the youth centre','at the hospital','at the bakery'],['What does Ethan want to become?','a teacher','a doctor','a police officer'],['Find a word in the text that means « alone and sad ».','lonely','patient','friendly']]},
     {k:'trou',c:'B · Language : complétez avec la bonne forme.',t:'Ethan [1] younger students every Saturday. He enjoys [2] others. Right now, he [3] a new homework club. He wants [4] a teacher.',o:[['helps','is helping','help'],['helping','to help','help'],['is preparing','prepares','prepare'],['to become','becoming','become']]}],
  dire:['The person I admire most is Ethan. He is patient and hard-working. He enjoys helping younger students and he wants to become a teacher. That is why I look up to him.','',[['présenter la personne','admire|role model|person'],['décrire le caractère','patient|kind|generous|honest|hard-working|friendly'],['utiliser -ing ou to','enjoy|enjoys|want to|wants to|hope to|would like to|ing'],['conclure','that is why|look up to|because']]],
  r:['Je peux réussir un test sur l\'unité 1 : <b>compréhension, grammaire, expression orale</b>.']}
 ]});


/* ======================= UNIT 2 : HEALTH AND LIFESTYLES ======================= */
E.units['2nde'].push({t:'Health and lifestyles',fr:'La santé et les modes de vie',e:'🍎',lessons:['2nde_u2_l1','2nde_u2_l2','2nde_u2_l3','2nde_u2_l4','2nde_u2_rev']});

C('2nde_u2_l1',{t:'A healthy life, a longer life',fr:'Une vie saine, une vie plus longue',skill:'READING',
 ctx:'Pour la Journée mondiale de la santé, le club santé de votre lycée prépare une exposition. Les élèves de 2nde lisent un article sur les habitudes qui permettent de vivre longtemps et en bonne santé.',
 voc:'La santé et le mode de vie (health and lifestyle)',
 fonc:['Comprendre un article sur la santé','Parler d\'actions terminées dans le passé (le prétérit / past simple)','Prononcer le « -ed » final : /t/, /d/, /id/'],
 dico:['health|la santé|hèlz','healthy|sain(e), en bonne santé|hèl-zi','lifestyle|le mode de vie|laïf-staïl','disease|la maladie|di-ziz','diet|l\'alimentation, le régime|daï-et','exercise|l\'exercice physique|èk-seur-saïz','sleep|le sommeil, dormir|slip','habit|l\'habitude|ha-bit'],
 lex:{cats:[
   ['La santé',['health|la santé','healthy|sain(e)','unhealthy|malsain(e)','a disease|une maladie','an illness|une maladie','to be fit|être en forme','to fall ill|tomber malade','to recover|guérir','a check-up|un bilan de santé']],
   ['Les bonnes habitudes',['a balanced diet|une alimentation équilibrée','to work out|faire du sport','to drink water|boire de l\'eau','to get enough sleep|dormir suffisamment','fruit and vegetables|les fruits et légumes','to wash your hands|se laver les mains','to reduce stress|réduire le stress']],
   ['Les mauvaises habitudes',['junk food|la malbouffe','fizzy drinks|les boissons gazeuses','to smoke|fumer','alcohol|l\'alcool','to stay up late|se coucher tard','to be overweight|être en surpoids','a sedentary lifestyle|un mode de vie sédentaire']]],
  expr:['to keep fit|rester en forme','to be in good health|être en bonne santé','to live longer|vivre plus longtemps','prevention is better than cure|mieux vaut prévenir que guérir','an apple a day keeps the doctor away|une pomme par jour éloigne le médecin'],
  phr:['My grandfather walked five kilometres every day.|Mon grand-père marchait cinq kilomètres chaque jour.','She stopped eating junk food last year.|Elle a arrêté de manger de la malbouffe l\'année dernière.','People who sleep well live longer.|Les gens qui dorment bien vivent plus longtemps.'],
  gram:[['Past simple des verbes réguliers : verbe + -ed','She walked to school yesterday.','Elle est allée à l\'école à pied hier.'],['Verbes irréguliers : forme à apprendre','eat → ate, drink → drank, go → went','manger, boire, aller'],['Négation : didn\'t + base verbale','He didn\'t smoke.','Il ne fumait pas.'],['Question : Did + sujet + base verbale ?','Did you sleep well?','As-tu bien dormi ?']],
  prat:['Traduisez : Elle a arrêté de fumer en 2020.|She stopped smoking in 2020.','Mettez au past simple : I eat fruit.|I ate fruit.','Donnez le contraire de « healthy »|unhealthy']},
 ses:[
 {t:'Session 1 · Lead-in et lecture',
  v:['🥗|a balanced diet|une alimentation équilibrée|eu ba-lennst daï-et','🏃|to work out|faire du sport|tou weurk aout','😴|to get enough sleep|dormir suffisamment|tou guèt i-neuf slip','🍔|junk food|la malbouffe|djeunk foud','🥤|fizzy drinks|les boissons gazeuses|fi-zi drinks','🚬|to smoke|fumer|tou smok','🦠|a disease|une maladie|eu di-ziz','💪|to be fit|être en forme|tou bi fit'],
  s:['❓|What do people do to stay healthy?|Que font les gens pour rester en bonne santé ?|wot dou pi-peul dou tou stéï hèl-zi','🥗|They eat a balanced diet.|Ils mangent équilibré.|zéï it eu ba-lennst daï-et','👴|My grandfather lived to ninety.|Mon grand-père a vécu jusqu\'à 90 ans.|maï grannd-fa-zeur livd tou naïn-ti'],
  txt:['The secrets of a long life',[
   'In some parts of the world, many people live to a hundred. Scientists visited these places and studied the lifestyle of their inhabitants. What did they discover?',
   'First, these people ate simple food: fruit, vegetables, beans and very little meat. They rarely drank fizzy drinks and they never ate junk food. Second, they moved a lot. They did not go to the gym, but they walked every day, worked in their gardens and climbed hills.',
   'The scientists also noticed that these people slept well and did not worry too much. They spent a lot of time with their families and friends, and they laughed often. Very few of them smoked or drank alcohol.',
   'The lesson is clear: a long and healthy life does not depend on expensive medicine. It depends on simple daily habits. As the old saying goes, prevention is better than cure.'],
   'Texte écrit par Winners\' English Center. Touchez un paragraphe pour l\'écouter.'],
  p:[{k:'qcm',c:'A · Skimming : choisissez le meilleur titre pour le texte.',items:[['The best title is…','Simple habits for a long life','Expensive medicine works','Why gyms are important']]},
     {k:'mot',c:'B · Trouvez dans le texte le mot qui a le même sens.',items:[['people who live in a place — §1','INHABITANTS'],['found (something new) — §1','DISCOVER'],['not often — §2','RARELY'],['saw, remarked — §3','NOTICED'],['costly — §4','EXPENSIVE']]},
     {k:'qcm',c:'C · Vrai ou faux ?',items:[['These people ate a lot of meat.','False','True'],['They walked every day.','True','False'],['They went to the gym regularly.','False','True'],['They spent time with family and friends.','True','False'],['A long life depends on expensive medicine.','False','True']]}],
  r:['Vocabulaire : <b>a balanced diet, to work out, junk food, fizzy drinks, to be fit, a disease</b>.','<b>Prevention is better than cure</b> : mieux vaut prévenir que guérir.']},
 {t:'Session 2 · Le past simple et le « -ed » final',
  v:['🚶|walked|a marché|wokt','🍎|ate (eat)|a mangé|éït','🥛|drank (drink)|a bu|drannk','😴|slept (sleep)|a dormi|slèpt','🏃|ran (run)|a couru|rann','🛑|stopped|a arrêté|stopt'],
  s:['⏪|Yesterday, I walked to school.|Hier, je suis allé à l\'école à pied.|yès-teur-déï, aï wokt tou skoul','❓|Did you eat fruit last week?|As-tu mangé des fruits la semaine dernière ?|did you it frout last wik','🚫|He didn\'t smoke.|Il ne fumait pas.|hi di-deunt smok'],
  tab:['Le past simple : actions terminées dans le passé',['Forme','Règle','Exemple'],[['Affirmative (régulier)','verbe + -ed','They walked every day.'],['Affirmative (irrégulier)','forme spéciale','She ate vegetables. He went to the doctor.'],['Négative','didn\'t + base verbale','I didn\'t sleep well.'],['Question','Did + sujet + base verbale ?','Did they smoke?']],'Mots-repères : <b>yesterday, last week, last year, ago, in 2020, when I was a child</b>.'],
  tab2:['Prononcer le « -ed » final',['Son','Quand ?','Exemples'],[['/t/','après p, k, f, s, ch, sh','stopped, walked, washed'],['/d/','après une voyelle ou b, g, l, m, n, r, v','played, lived, cleaned'],['/id/','après t ou d','visited, needed, wanted']]],
  p:[{k:'qcm',c:'Choisissez la bonne forme.',items:[['Last year, my father … smoking.','stopped','stops','stop'],['We … a lot of fruit when we were in the village.','ate','eat','eated'],['… you sleep well last night?','Did','Do','Were'],['She didn\'t … fizzy drinks.','drink','drank','drinks'],['Two years ago, I … to the doctor for a check-up.','went','go','goed']]},
     {k:'qcm',c:'Comment se prononce le « -ed » ?',items:[['walked','/t/','/d/','/id/'],['lived','/d/','/t/','/id/'],['visited','/id/','/t/','/d/'],['stopped','/t/','/d/','/id/'],['needed','/id/','/t/','/d/']]}],
  m:[{k:'trou',c:'Complétez avec le past simple.',t:'When my grandmother was young, she [1] to the market every morning. She [2] fresh vegetables and she never [3] fizzy drinks. She [4] ninety-five years old when she [5].',o:[['walked','walks','walk'],['bought','buyed','buys'],['drank','drink','drinks'],['was','is','were'],['died','dies','die']]}],
  r:['Past simple : <b>verbe-ed</b> (régulier), formes irrégulières (<b>ate, drank, went, slept</b>), <b>didn\'t + base</b>, <b>Did…?</b>','Le « -ed » : <b>/t/</b> (walked), <b>/d/</b> (lived), <b>/id/</b> (visited).']},
 {t:'Session 3 · Communication activity',
  sit:'Pour l\'exposition du club santé, vous interviewez une personne âgée de votre quartier, Mrs Baker, 92 ans, sur ses habitudes quand elle était jeune. Complétez l\'interview, puis racontez à voix haute ce qu\'elle faisait.',
  p:[{k:'trou',c:'Complétez l\'interview.',t:'You: Mrs Baker, what [1] you eat when you were young?\nMrs Baker: I [2] a lot of vegetables and fruit.\nYou: [3] you do sport?\nMrs Baker: Not really, but I [4] everywhere.\nYou: Did you smoke?\nMrs Baker: No, I [5]. Never!',o:[['did','do','were'],['ate','eat','eaten'],['Did','Do','Were'],['walked','walk','walking'],['didn\'t','don\'t','wasn\'t']]}],
  dire:['When Mrs Baker was young, she ate a lot of vegetables. She walked everywhere and she didn\'t smoke. That is why she is still healthy today.','',[['utiliser le past simple','ate|walked|drank|slept|went|lived|worked|was'],['utiliser une négation au passé','didn\'t|did not|never'],['parler d\'une bonne habitude','vegetables|fruit|walk|walked|sport|sleep|slept|water'],['conclure','that is why|so|today|still']]],
  r:['Je sais <b>comprendre un texte sur la santé</b>.','Je sais <b>raconter des actions passées</b> au past simple.']}
 ]});

C('2nde_u2_l2',{t:'What were you doing?',fr:'Que faisiez-vous ?',skill:'SPEAKING',
 ctx:'Lors d\'une campagne de dépistage au lycée, une infirmière pose des questions aux élèves sur leur journée d\'hier et sur leurs habitudes. Elle veut savoir ce qu\'ils faisaient à différents moments pour les conseiller.',
 voc:'Les façons d\'être en bonne santé (ways to be in good health)',
 fonc:['Parler d\'actions en cours dans le passé (le past continuous)','Combiner past simple et past continuous (when / while)','Demander et donner des conseils de santé (should / shouldn\'t)'],
 dico:['nurse|infirmier, infirmière|neurss','advice|des conseils|ad-vaïs','tired|fatigué(e)|taï-eurd','headache|mal de tête|hèd-éïk','while|pendant que|waïl','when|quand|wènn','should|devrait|choud','screen|écran|skrinn'],
 lex:{cats:[
   ['Les problèmes de santé',['a headache|un mal de tête','a stomachache|un mal de ventre','a cold|un rhume','a fever|de la fièvre','a cough|une toux','to feel tired|se sentir fatigué(e)','to feel dizzy|avoir le vertige','stress|le stress']],
   ['Les conseils',['You should…|Tu devrais…','You shouldn\'t…|Tu ne devrais pas…','to take a rest|se reposer','to see a doctor|consulter un médecin','to drink more water|boire plus d\'eau','to turn off your phone|éteindre ton téléphone','to go to bed early|se coucher tôt']]],
  expr:['What\'s the matter?|Qu\'est-ce qui ne va pas ?','I don\'t feel well.|Je ne me sens pas bien.','What were you doing at 10 p.m.?|Que faisais-tu à 22 h ?','You look tired.|Tu as l\'air fatigué(e).','Take care of yourself!|Prends soin de toi !'],
  phr:['I was watching videos when my mother came in.|Je regardais des vidéos quand ma mère est entrée.','While she was running, she felt dizzy.|Pendant qu\'elle courait, elle a eu le vertige.','You shouldn\'t stay up late.|Tu ne devrais pas te coucher tard.'],
  gram:[['Past continuous : was / were + verbe-ing','At 9 p.m., I was studying.','À 21 h, j\'étudiais.'],['Action longue (past continuous) + action courte (past simple)','I was sleeping when the phone rang.','Je dormais quand le téléphone a sonné.'],['While + past continuous','While he was eating, he was watching TV.','Pendant qu\'il mangeait, il regardait la télé.'],['Conseil : should / shouldn\'t + base verbale','You should drink water.','Tu devrais boire de l\'eau.']],
  prat:['Traduisez : Je dormais quand tu as appelé.|I was sleeping when you called.','Traduisez : Tu devrais voir un médecin.|You should see a doctor.','Complétez : They … (play) football at 5 p.m.|were playing']},
 ses:[
 {t:'Session 1 · Problèmes de santé et conseils',
  v:['🤕|a headache|un mal de tête|eu hèd-éïk','🤒|a fever|de la fièvre|eu fi-veur','🤧|a cold|un rhume|eu kold','😩|to feel tired|se sentir fatigué(e)|tou fil taï-eurd','😵|to feel dizzy|avoir le vertige|tou fil di-zi','🛌|to take a rest|se reposer|tou téïk eu rèst','👩‍⚕️|to see a doctor|consulter un médecin|tou si eu dok-teur','📵|to turn off your phone|éteindre ton téléphone|tou teurn of yor fon'],
  s:['❓|What\'s the matter?|Qu\'est-ce qui ne va pas ?|wots ze ma-teur','🤕|I have a headache.|J\'ai mal à la tête.|aï hav eu hèd-éïk','👍|You should take a rest.|Tu devrais te reposer.|you choud téïk eu rèst','👎|You shouldn\'t stay up late.|Tu ne devrais pas te coucher tard.|you chou-deunt stéï eup léït'],
  d:['Nurse|Good morning, Jessica. You look tired. What\'s the matter?','Jessica|I have a headache and I feel dizzy.','Nurse|What were you doing last night at eleven?','Jessica|I was watching videos on my phone.','Nurse|And when did you go to bed?','Jessica|At two in the morning.','Nurse|You shouldn\'t stay up so late. You should turn off your phone at ten and drink more water.'],
  p:[{k:'qcm',c:'Quel conseil donner ?',items:[['I have a fever.','You should see a doctor.','You should eat junk food.','You shouldn\'t drink water.'],['I feel tired every morning.','You should go to bed early.','You should stay up late.','You shouldn\'t sleep.'],['I have a headache after using my phone.','You should turn off your phone.','You should watch more videos.','You should drink fizzy drinks.']]}],
  r:['Problèmes : <b>a headache, a fever, a cold, to feel tired, to feel dizzy</b>.','Conseils : <b>You should… / You shouldn\'t…</b>']},
 {t:'Session 2 · Le past continuous',
  v:['📺|was watching|regardait|woz wo-tching','📚|was studying|étudiait|woz steu-di-ing','🏃|were running|couraient|weur reu-ning','😴|was sleeping|dormait|woz sli-ping','📞|rang (ring)|a sonné|rang','🚪|came in (come)|est entré(e)|kéïm inn'],
  s:['⏰|What were you doing at 9 p.m.?|Que faisais-tu à 21 h ?|wot weur you dou-ing at naïn pi-èm','📺|I was watching TV.|Je regardais la télé.|aï woz wo-tching ti-vi','📞|I was sleeping when the phone rang.|Je dormais quand le téléphone a sonné.|aï woz sli-ping wènn ze fon rang'],
  tab:['Le past continuous : action en cours à un moment du passé',['Forme','Règle','Exemple'],[['Affirmative','was / were + verbe-ing','At 8 p.m., we were eating.'],['Négative','wasn\'t / weren\'t + verbe-ing','She wasn\'t sleeping.'],['Question','Was / Were + sujet + verbe-ing ?','Were you studying?']],'<b>I / he / she / it → was</b> · <b>you / we / they → were</b>.'],
  tab2:['Past continuous + past simple',['Mot','Emploi','Exemple'],[['when','action longue + action courte qui l\'interrompt','I was running when I fell.'],['while','deux actions longues en même temps','While I was cooking, he was cleaning.']]],
  p:[{k:'qcm',c:'Choisissez la bonne forme.',items:[['At 10 p.m., I … my homework.','was doing','did','am doing'],['They … football when it started to rain.','were playing','was playing','played'],['She was sleeping when her mother …','called','was calling','calls'],['While he … , he was listening to music.','was running','ran','runs'],['… you watching TV at midnight?','Were','Was','Did']]}],
  m:[{k:'trou',c:'Complétez l\'histoire.',t:'Yesterday, Ryan [1] in the park when he [2] dizzy. While he [3] on a bench, a nurse [4] to help him. She told him: "You [5] drink more water."',o:[['was running','ran','runs'],['felt','was feeling','feels'],['was resting','rested','rests'],['came','was coming','comes'],['should','shouldn\'t','was']]}],
  r:['Past continuous : <b>was / were + verbe-ing</b>.','<b>when</b> + action courte (past simple) · <b>while</b> + action longue (past continuous).']},
 {t:'Session 3 · Communication activity',
  sit:'Vous êtes l\'infirmier ou l\'infirmière du lycée. Une élève, Megan, se sent mal. Posez-lui des questions sur sa soirée d\'hier, puis donnez-lui des conseils à voix haute.',
  p:[{k:'trou',c:'Complétez la conversation.',t:'You: What\'s the [1], Megan?\nMegan: I feel tired and I have a headache.\nYou: What [2] you doing last night at midnight?\nMegan: I was [3] on my phone.\nYou: You [4] stay up so late. You [5] go to bed early.',o:[['matter','problem of','wrong'],['were','was','did'],['chatting','chat','chatted'],['shouldn\'t','should','don\'t'],['should','shouldn\'t','was']]}],
  dire:['Last night at midnight, I was watching videos when my mother came in. Today I feel tired. I should go to bed early and I shouldn\'t use my phone at night.','',[['utiliser le past continuous','was watching|was studying|was chatting|was playing|was reading|were|was'],['utiliser when ou while','when|while'],['parler d\'un problème de santé','tired|headache|dizzy|fever|cold|sick'],['donner un conseil','should|shouldn\'t|should not']]],
  r:['Je sais <b>dire ce que je faisais</b> (past continuous) et <b>donner des conseils</b> (should).']}
 ]});

C('2nde_u2_l3',{t:'We used to play outside',fr:'Avant, nous jouions dehors',skill:'LISTENING',
 ctx:'À la radio de l\'école, une animatrice compare la vie des jeunes d\'avant et celle des jeunes d\'aujourd\'hui. Un grand-père et une lycéenne parlent de leurs habitudes de vie et de santé.',
 voc:'Le mode de vie d\'hier et d\'aujourd\'hui',
 fonc:['Comprendre une interview à la radio','Parler d\'habitudes passées avec « used to »','Distinguer « used to », « be used to » et « get used to »'],
 dico:['outside|dehors|aout-saïd','nowadays|de nos jours|naou-a-déïz','to be used to|être habitué(e) à|bi youst tou','to get used to|s\'habituer à|guèt youst tou','fresh|frais, fraîche|frèch','active|actif, active|ak-tiv','lazy|paresseux(se)|léï-zi','screen time|temps d\'écran|skrinn taïm'],
 lex:{cats:[
   ['Hier et aujourd\'hui',['in the past|autrefois','nowadays|de nos jours','used to|avoir l\'habitude de (dans le passé)','to be used to + -ing|être habitué(e) à','to get used to + -ing|s\'habituer à','screen time|le temps d\'écran','active|actif','sedentary|sédentaire']],
   ['Les antonymes (contraires)',['healthy ≠ unhealthy|sain ≠ malsain','active ≠ lazy|actif ≠ paresseux','strong ≠ weak|fort ≠ faible','fresh ≠ processed|frais ≠ transformé','early ≠ late|tôt ≠ tard']],
   ['Les adverbes',['slowly|lentement','quickly|rapidement','regularly|régulièrement','badly|mal','well|bien','easily|facilement']]],
  expr:['Times have changed.|Les temps ont changé.','When I was your age,…|Quand j\'avais ton âge,…','I\'m not used to it.|Je n\'y suis pas habitué(e).','You will get used to it.|Tu vas t\'y habituer.'],
  phr:['We used to play outside every evening.|Nous jouions dehors tous les soirs.','Nowadays, children spend hours on screens.|De nos jours, les enfants passent des heures sur les écrans.','I am used to getting up early.|J\'ai l\'habitude de me lever tôt.'],
  gram:[['used to + base verbale : habitude passée terminée','I used to walk to school.','J\'allais à l\'école à pied (avant).'],['didn\'t use to / Did … use to ?','We didn\'t use to have phones.','Nous n\'avions pas de téléphones (avant).'],['be used to + -ing : être habitué','She is used to working late.','Elle a l\'habitude de travailler tard.'],['get used to + -ing : s\'habituer','I am getting used to eating vegetables.','Je m\'habitue à manger des légumes.']],
  prat:['Traduisez : Avant, je jouais dehors.|I used to play outside.','Traduisez : Je suis habitué à me lever tôt.|I am used to getting up early.','Donnez le contraire de « active »|lazy']},
 ses:[
 {t:'Session 1 · Écoute : « Then and now »',
  v:['🌳|outside|dehors|aout-saïd','📱|screen time|le temps d\'écran|skrinn taïm','🏃|active|actif, active|ak-tiv','🛋️|lazy|paresseux(se)|léï-zi','🥬|fresh food|la nourriture fraîche|frèch foud','🕰️|in the past|autrefois|inn ze past','📆|nowadays|de nos jours|naou-a-déïz','🔁|used to|avant (habitude passée)|youst tou'],
  s:['👴|We used to play outside.|Avant, nous jouions dehors.|wi youst tou pléï aout-saïd','📱|Nowadays, teenagers spend hours on screens.|De nos jours, les ados passent des heures sur les écrans.|naou-a-déïz, tinn-éï-djeurz spènd a-ourz onn skrinnz'],
  ec:['Then and now — School radio','Écoutez une première fois pour l\'idée générale, puis une deuxième fois pour répondre. Le texte s\'affiche après l\'écoute.',[
   'Presenter|Welcome to Then and Now. With me today are Mr Walker, who is seventy-eight, and Chloe, who is sixteen. Mr Walker, how did young people live when you were a boy?',
   'Mr Walker|We used to play outside every evening. We didn\'t use to have phones or televisions. We used to walk to school, about five kilometres a day, and we ate fresh food from the farm.',
   'Presenter|Chloe, is your life different?',
   'Chloe|Yes, very! I am used to spending a lot of time on my phone, maybe five hours a day. I take the bus to school and I often eat fast food.',
   'Mr Walker|That is not very healthy, young lady!',
   'Chloe|I know. So now I am getting used to walking in the evening, and I try to eat more vegetables.',
   'Presenter|Good idea! Thank you both.']],
  p:[{k:'qcm',c:'A · Idée générale.',items:[['The programme compares…','young people\'s lives in the past and today','two schools in the same town','two famous doctors']]},
     {k:'qcm',c:'B · Choisissez la bonne réponse.',items:[['How old is Mr Walker?','seventy-eight','sixteen','eighty-seven'],['How did Mr Walker go to school?','He walked.','He took the bus.','He went by car.'],['How many hours a day does Chloe spend on her phone?','about five','about one','about ten'],['What is Chloe getting used to?','walking in the evening','eating fast food','taking the bus']]}],
  r:['Écouter : l\'idée générale, puis les détails.','<b>in the past / nowadays</b>, <b>screen time</b>, <b>active ≠ lazy</b>.']},
 {t:'Session 2 · Language corner : used to, be used to, get used to',
  v:['🔁|used to + base|habitude passée|youst tou','✅|be used to + -ing|être habitué à|bi youst tou','🔄|get used to + -ing|s\'habituer à|guèt youst tou','🐢|slowly|lentement|slo-li','🐇|quickly|rapidement|kwik-li','📅|regularly|régulièrement|rè-guiou-leur-li'],
  s:['👴|I used to walk to school.|J\'allais à l\'école à pied (avant).|aï youst tou wok tou skoul','✅|I am used to getting up early.|J\'ai l\'habitude de me lever tôt.|aï èm youst tou guè-ting eup eur-li','🔄|She is getting used to eating vegetables.|Elle s\'habitue à manger des légumes.|chi iz guè-ting youst tou i-ting vèdj-te-beulz'],
  tab:['Ne pas confondre',['Structure','Sens','Exemple'],[['used to + base verbale','habitude du passé (finie)','We used to play outside.'],['be used to + -ing','être habitué à (maintenant)','I am used to working hard.'],['get used to + -ing','s\'habituer à (changement)','You will get used to running.']]],
  tab2:['Les adverbes de manière : adjectif + -ly',['Adjectif','Adverbe','Exemple'],[['slow','slowly','Eat slowly.'],['quick','quickly','He walks quickly.'],['regular','regularly','Exercise regularly.'],['good','well (irrégulier)','She sleeps well.']]],
  p:[{k:'qcm',c:'Choisissez la bonne forme.',items:[['When I was a child, I … play outside every day.','used to','am used to','get used to'],['My father works at night. He is used to … late.','working','work','worked'],['I moved to a new town. I am getting used to … the bus.','taking','take','took'],['We didn\'t … have phones.','use to','used to','using to'],['Eat … ! Don\'t eat too fast.','slowly','slow','slowness']]}],
  m:[{k:'trou',c:'Complétez.',t:'My grandmother [1] to cook fresh food every day. Now she lives in the city and she is not used to [2] processed food. She is slowly getting used to [3] in a flat. She exercises [4] and she sleeps [5].',o:[['used','use','using'],['eating','eat','ate'],['living','live','lived'],['regularly','regular','regulars'],['well','good','goodly']]}],
  r:['<b>used to + base</b> (passé) · <b>be used to + -ing</b> (habitué) · <b>get used to + -ing</b> (s\'habituer).','Adverbes : <b>slowly, quickly, regularly, well</b>.']},
 {t:'Session 3 · Communication activity',
  sit:'Pour l\'émission « Then and Now », comparez à voix haute votre vie d\'enfant et votre vie d\'aujourd\'hui : ce que vous faisiez avant, ce dont vous avez l\'habitude maintenant, et une bonne habitude à laquelle vous vous habituez.',
  p:[{k:'trou',c:'Complétez la présentation de Leo.',t:'When I was a child, I [1] to play outside every evening. Now I am used to [2] a lot of time on my phone. That is not healthy, so I am getting used to [3] every morning. I also eat [4] fruit than before.',o:[['used','use','am used'],['spending','spend','spent'],['running','run','ran'],['more','most','much']]}],
  dire:['When I was a child, I used to play outside. Now I am used to spending time on my phone, so I am getting used to walking every evening.','',[['utiliser « used to »','used to'],['utiliser « be used to »','am used to|is used to|are used to'],['utiliser « get used to »','getting used to|get used to'],['parler de santé','healthy|walk|walking|sport|vegetables|fruit|sleep']]],
  r:['Je sais <b>comparer le passé et le présent</b> avec <b>used to / be used to / get used to</b>.']}
 ]});

C('2nde_u2_l4',{t:'A letter to a friend',fr:'Une lettre à un(e) ami(e)',skill:'WRITING',
 ctx:'Votre correspondant anglais, Tom, vous écrit qu\'il se sent toujours fatigué et qu\'il mange mal. Vous lui répondez par une lettre amicale (informal letter) pour lui raconter vos nouvelles habitudes et lui donner des conseils.',
 voc:'La lettre informelle (informal letter)',
 fonc:['Écrire une lettre informelle à un(e) ami(e)','Respecter la présentation : adresse, date, salutation, formule finale','Raconter (past simple) et conseiller (should)'],
 dico:['letter|lettre|lè-teur','dear|cher, chère|dir','reply|répondre|ri-plaï','news|des nouvelles|niouz','advice|des conseils|ad-vaïs','best wishes|amitiés|bèst wi-chiz','soon|bientôt|soun','yours|bien à toi|yorz'],
 lex:{cats:[
   ['Les parties de la lettre',['your address|votre adresse (en haut à droite)','the date|la date','Dear Tom,|Cher Tom,','the introduction|l\'introduction','the body|le corps de la lettre','the conclusion|la conclusion','Best wishes,|Amitiés,','Love,|Bisous, (proche)']],
   ['Pour commencer',['Thank you for your letter.|Merci pour ta lettre.','I was happy to hear from you.|J\'étais content(e) d\'avoir de tes nouvelles.','How are you?|Comment vas-tu ?','Sorry I didn\'t write earlier.|Désolé(e) de ne pas avoir écrit plus tôt.']],
   ['Pour finir',['Write back soon!|Réponds-moi vite !','I hope to hear from you soon.|J\'espère avoir de tes nouvelles bientôt.','Take care!|Prends soin de toi !','Say hello to your family.|Dis bonjour à ta famille.']]],
  expr:['Guess what!|Devine quoi !','By the way,…|Au fait,…','If I were you, I would…|Si j\'étais toi, je…','You should really…|Tu devrais vraiment…'],
  phr:['Last month, I stopped drinking fizzy drinks.|Le mois dernier, j\'ai arrêté les boissons gazeuses.','You should go to bed before eleven.|Tu devrais te coucher avant 23 h.','Write back soon and tell me how you feel!|Réponds-moi vite et dis-moi comment tu te sens !'],
  gram:[['Raconter : past simple','I started running last week.','J\'ai commencé à courir la semaine dernière.'],['Conseiller : should / shouldn\'t','You shouldn\'t eat junk food.','Tu ne devrais pas manger de malbouffe.'],['Si j\'étais toi : If I were you, I would…','If I were you, I would sleep more.','Si j\'étais toi, je dormirais plus.']],
  prat:['Comment commencer une lettre à Tom ?|Dear Tom,','Comment dire « Réponds-moi vite ! » ?|Write back soon!','Traduisez : Si j\'étais toi, je ferais du sport.|If I were you, I would do sport.']},
 ses:[
 {t:'Session 1 · Une lettre modèle',
  v:['✉️|a letter|une lettre|eu lè-teur','📍|my address|mon adresse|maï a-drèss','📅|the date|la date|ze déït','👋|Dear…,|Cher… / Chère…,|dir','📰|news|des nouvelles|niouz','💌|Best wishes,|Amitiés,|bèst wi-chiz'],
  s:['🙏|Thank you for your letter.|Merci pour ta lettre.|zank you for yor lè-teur','✍️|Write back soon!|Réponds-moi vite !|raït bak soun'],
  txt:['Model letter',[
   '12 Park Road, Brighton — 3rd March',
   'Dear Tom,',
   'Thank you for your letter. I was sorry to hear that you feel tired all the time. I had the same problem last year, so I changed my habits.',
   'First of all, I stopped drinking fizzy drinks and I started eating fruit every morning. I also joined a football club, and now I train twice a week. Moreover, I turn off my phone at ten every night. Guess what? I feel much better!',
   'If I were you, I would go to bed earlier and I would walk to school. You should also drink more water. You shouldn\'t eat chips every day!',
   'Write back soon and tell me how you feel. Say hello to your parents.',
   'Best wishes,',
   'Sam'],
   'Repérez : l\'adresse et la date, la salutation (Dear Tom,), les paragraphes, la formule finale (Best wishes,) et la signature.'],
  p:[{k:'qcm',c:'A · Lisez la lettre et choisissez la bonne réponse.',items:[['Why does Sam write to Tom?','Tom feels tired all the time.','Tom has a new job.','Tom is coming to visit.'],['What did Sam stop?','drinking fizzy drinks','playing football','eating fruit'],['How often does Sam train?','twice a week','every day','once a month'],['Which is the closing formula?','Best wishes,','Dear Tom,','Guess what?']]}],
  r:['Une lettre informelle : <b>adresse + date</b>, <b>Dear…,</b>, paragraphes, <b>Best wishes, / Love,</b>, signature.']},
 {t:'Session 2 · Writing strategies : la lettre informelle',
  v:['1️⃣|introduction|introduction|inn-tro-deuk-cheunn','2️⃣|body|corps de la lettre|bo-di','3️⃣|conclusion|conclusion|konn-klou-jeunn','👋|greeting|salutation|gri-ting','🔚|closing|formule finale|klo-zing','✒️|signature|signature|sig-na-tcheur'],
  s:['📝|An informal letter is friendly and simple.|Une lettre informelle est amicale et simple.|eunn inn-for-meul lè-teur iz frènd-li ènd sim-peul'],
  tab:['Plan d\'une lettre informelle',['Partie','Contenu','Exemple'],[['En-tête','votre adresse + la date (en haut à droite)','12 Park Road, Brighton — 3rd March'],['Salutation','Dear + prénom,','Dear Tom,'],['Introduction','remercier, réagir à sa lettre','Thank you for your letter.'],['Corps (1 ou 2 paragraphes)','vos nouvelles (past simple) + conseils (should)','Last month, I started running…'],['Conclusion','demander une réponse, saluer la famille','Write back soon!'],['Formule finale + signature','Best wishes, / Love, + prénom','Best wishes, Sam']]],
  p:[{k:'qcm',c:'Choisissez la bonne réponse.',items:[['Where do you write your address?','at the top, on the right','at the bottom, on the left','in the middle'],['How do you greet a friend?','Dear Tom,','Dear Sir,','To whom it may concern,'],['Which sentence is a good ending?','Write back soon!','Yours faithfully,','I am writing to complain.'],['To give advice, you use…','should','used to','didn\'t']]}],
  m:[{k:'trou',c:'Complétez la lettre.',t:'[1] Lucy,\nThank you [2] your letter. Last week, I [3] a new sport: swimming! You [4] try it too. Write [5] soon!\nBest wishes,\nAnna',o:[['Dear','Hello Sir','Yours'],['for','of','to'],['started','start','starting'],['should','shouldn\'t','used to'],['back','again','down']]}],
  r:['Plan : <b>en-tête, Dear…, introduction, corps, conclusion, Best wishes,</b> + signature.']},
 {t:'Session 3 · À vous d\'écrire !',
  sit:'Votre correspondant anglais, Tom, se sent toujours fatigué et mange mal. Écrivez-lui une lettre amicale de 100 à 140 mots : racontez vos nouvelles habitudes (past simple) et donnez-lui des conseils (should / shouldn\'t).',
  w:{consigne:'Écrivez une lettre informelle de 100 à 140 mots à votre ami Tom.',min:100,max:140,
   etapes:['Écrivez votre adresse et la date en haut.','Commencez par « Dear Tom, ».','Remerciez-le pour sa lettre et réagissez à son problème.','Racontez 2 ou 3 habitudes que vous avez changées (past simple : stopped, started, joined…).','Donnez-lui 2 ou 3 conseils avec should / shouldn\'t ou If I were you, I would…','Terminez par « Write back soon! », puis « Best wishes, » et votre prénom.'],
   cles:[['commencer par Dear','dear'],['remercier ou réagir','thank you|thanks|sorry to hear|happy to hear'],['utiliser le past simple','stopped|started|joined|changed|decided|began|went|ate|drank|was'],['donner des conseils','should|shouldn\'t|if i were you'],['parler de santé','tired|sleep|water|fruit|vegetables|sport|exercise|junk food|fizzy'],['terminer la lettre','write back|best wishes|love|take care|hear from you']],
   modele:'14 Queen Street, Leeds — 10th May. Dear Tom, Thank you for your letter. I was sorry to hear that you always feel tired. Last year, I had the same problem, so I decided to change my lifestyle. First, I stopped eating junk food and I started having fruit for breakfast. Then I joined a basketball team and now I train three times a week. I also go to bed before eleven. Now I feel great! If I were you, I would walk to school every day. You should drink more water and you shouldn\'t play video games at night. Write back soon and tell me how you feel. Say hello to your sister. Best wishes, Sam'},
  r:['Je sais <b>écrire une lettre informelle</b> pour raconter et conseiller.']}
 ]});

C('2nde_u2_rev',{t:'Let\'s consolidate 2',fr:'Révision de l\'unité 2',skill:'UNIT REVIEW',
 ctx:'Fin de l\'unité 2 « Health and lifestyles ». Révisez le vocabulaire de la santé, le past simple, le past continuous et « used to », puis entraînez-vous avec un petit test de type BAC.',
 voc:'Tout le vocabulaire de l\'unité 2',
 fonc:['Réviser le past simple et le past continuous','Réviser used to / be used to / get used to','Réviser should et la prononciation du -ed'],
 dico:['review|révision|ri-viou','healthy|sain(e)|hèl-zi','habit|habitude|ha-bit','advice|conseils|ad-vaïs'],
 lex:{cats:[['Les mots-clés de l\'unité',['a balanced diet|une alimentation équilibrée','junk food|la malbouffe','to work out|faire du sport','a headache|un mal de tête','to see a doctor|consulter un médecin','nowadays|de nos jours','screen time|le temps d\'écran']]],
  expr:['prevention is better than cure|mieux vaut prévenir que guérir','You should… / You shouldn\'t…|Tu devrais… / Tu ne devrais pas…'],
  phr:['I was sleeping when the phone rang.|Je dormais quand le téléphone a sonné.'],
  gram:[['Past simple / past continuous','I was eating when he arrived.','Je mangeais quand il est arrivé.'],['used to / be used to','I used to smoke. / I am used to running.','Avant je fumais. / J\'ai l\'habitude de courir.']],
  prat:['Mettez au past simple : She drinks water.|She drank water.']},
 ses:[
 {t:'Session 1 · Vocabulaire et prononciation',
  p:[{k:'qcm',c:'A · Choisissez le bon mot.',items:[['Hamburgers and chips are…','junk food','a balanced diet','fresh food'],['When your head hurts, you have a…','headache','fever','cough'],['Doing sport means…','working out','staying up late','smoking'],['The time you spend on your phone is…','screen time','free time','lunchtime']]},
     {k:'qcm',c:'B · Prononciation du -ed.',items:[['worked','/t/','/d/','/id/'],['played','/d/','/t/','/id/'],['wanted','/id/','/t/','/d/']]}],
  m:[{k:'mot',c:'C · Écrivez le mot anglais.',items:[['la santé','HEALTH'],['une maladie','DISEASE'],['de la fièvre','FEVER'],['de nos jours','NOWADAYS']]}],
  r:['Vocabulaire de l\'unité 2 révisé.']},
 {t:'Session 2 · Grammaire',
  p:[{k:'qcm',c:'A · Past simple ou past continuous ?',items:[['I … TV when my friend called.','was watching','watched','am watching'],['Yesterday, she … to the doctor.','went','was going','goes'],['While they … , it started to rain.','were running','ran','run']]},
     {k:'qcm',c:'B · used to / be used to / get used to',items:[['We … to walk to school.','used','are used','get used'],['He is used to … early.','getting up','get up','got up'],['You will get used to … vegetables.','eating','eat','ate']]},
     {k:'qcm',c:'C · Conseils',items:[['You have a fever. You … see a doctor.','should','shouldn\'t','used to'],['You … stay up late before an exam.','shouldn\'t','should','used to']]}],
  r:['Past simple / past continuous · used to · should.']},
 {t:'Session 3 · My English test (type BAC)',
  sit:'Lisez le texte, répondez aux questions, puis donnez à voix haute trois conseils pour rester en bonne santé.',
  txt:['Text: Olivia\'s new life',[
   'Olivia is a student in Manchester. Two years ago, she used to eat chips and drink fizzy drinks every day. She was always tired and she often had headaches. One day, while she was walking to school, she felt dizzy and fell. Her doctor told her to change her lifestyle. Now Olivia is used to eating fruit and vegetables, she goes swimming twice a week and she sleeps eight hours a night. "I feel like a new person," she says.'],
   'Lisez le texte (touchez-le pour l\'écouter), puis répondez.'],
  p:[{k:'qcm',c:'A · Comprehension',items:[['The text is about…','a girl who changed her lifestyle','a famous swimmer','a doctor in Manchester'],['What happened while Olivia was walking to school?','She felt dizzy and fell.','She met her doctor.','She lost her bag.'],['How often does she go swimming now?','twice a week','every day','never'],['Find a word that means « food like hamburgers and chips » in the lesson: junk …','food','drink','diet']]},
     {k:'trou',c:'B · Language',t:'Olivia [1] to drink fizzy drinks. While she [2] to school, she felt dizzy. Now she is used to [3] fruit. Her friends say she [4] great.',o:[['used','uses','is used'],['was walking','walked','walks'],['eating','eat','ate'],['looks','look','looking']]}],
  dire:['To stay healthy, you should eat fruit and vegetables. You should exercise regularly and you shouldn\'t stay up late.','',[['donner des conseils','should|shouldn\'t'],['parler d\'alimentation','fruit|vegetables|water|diet|junk food'],['parler de sport ou de sommeil','exercise|sport|walk|swim|sleep|bed'],['utiliser un adverbe','regularly|well|early|every day']]],
  r:['Je peux réussir un test sur l\'unité 2.']}
 ]});

/* ======================= UNIT 3 : TECHNOLOGY ======================= */
E.units['2nde'].push({t:'Technology',fr:'La technologie',e:'💻',lessons:['2nde_u3_l1','2nde_u3_l2','2nde_u3_l3','2nde_u3_l4','2nde_u3_rev']});

C('2nde_u3_l1',{t:'Our connected world',fr:'Notre monde connecté',skill:'READING',
 ctx:'Le club informatique de votre lycée prépare un débat : « La technologie : amie ou ennemie ? ». Les élèves de 2nde lisent un article sur l\'importance des appareils technologiques dans notre vie quotidienne.',
 voc:'L\'importance de la technologie (importance of technology devices)',
 fonc:['Comprendre un article sur la technologie','Parler d\'actions récentes avec le present perfect (have / has + participe passé)','Utiliser just, already, yet, ever, never'],
 dico:['device|appareil|di-vaïss','smartphone|smartphone|smart-fon','internet|internet|inn-teur-nèt','computer|ordinateur|komm-piou-teur','useful|utile|ious-feul','to download|télécharger|tou daoun-lod','to connect|connecter|tou ko-nèkt','app|application|ap'],
 lex:{cats:[
   ['Les appareils',['a smartphone|un smartphone','a laptop|un ordinateur portable','a tablet|une tablette','a computer|un ordinateur','a printer|une imprimante','headphones|un casque audio','a charger|un chargeur','a smartwatch|une montre connectée']],
   ['Internet',['the internet|internet','a website|un site web','an app|une application','to download|télécharger','to upload|mettre en ligne','to search|chercher','to log in|se connecter','a password|un mot de passe','social media|les réseaux sociaux']],
   ['Les avantages',['to communicate|communiquer','to learn online|apprendre en ligne','to save time|gagner du temps','to pay by phone|payer par téléphone','useful|utile','fast|rapide']]],
  expr:['to keep in touch|rester en contact','at the click of a button|en un clic','to go online|aller sur internet','Technology has changed our lives.|La technologie a changé nos vies.'],
  phr:['I have just downloaded a new app.|Je viens de télécharger une nouvelle application.','Have you ever used a laptop?|As-tu déjà utilisé un ordinateur portable ?','She hasn\'t paid her bill yet.|Elle n\'a pas encore payé sa facture.'],
  gram:[['Present perfect : have / has + participe passé','Technology has changed our lives.','La technologie a changé nos vies.'],['just = venir de','I have just sent a message.','Je viens d\'envoyer un message.'],['already (déjà) / yet (pas encore, en question : déjà)','She has already finished. / Have you finished yet?','Elle a déjà fini. / As-tu déjà fini ?'],['ever / never','Have you ever used Zoom? — No, never.','As-tu déjà utilisé Zoom ? — Non, jamais.']],
  prat:['Traduisez : Je viens de télécharger une application.|I have just downloaded an app.','Traduisez : As-tu déjà utilisé une tablette ?|Have you ever used a tablet?','Donnez le mot anglais : un mot de passe|password']},
 ses:[
 {t:'Session 1 · Lead-in et lecture',
  v:['📱|a smartphone|un smartphone|eu smart-fon','💻|a laptop|un ordinateur portable|eu lap-top','📲|an app|une application|eunn ap','⬇️|to download|télécharger|tou daoun-lod','🌐|a website|un site web|eu wèb-saït','🔐|a password|un mot de passe|eu pass-weurd','💬|to keep in touch|rester en contact|tou kip inn teutch','💳|to pay by phone|payer par téléphone|tou péï baï fon'],
  s:['❓|How has technology changed our lives?|Comment la technologie a-t-elle changé nos vies ?|haou haz tèk-no-lo-dji tchéïndjd a-our laïvz','📱|We can keep in touch with friends.|Nous pouvons rester en contact avec nos amis.|wi kann kip inn teutch wiz frèndz'],
  txt:['How technology has changed our lives',[
   'Fifty years ago, people wrote letters and waited weeks for an answer. Today, we send a message and get a reply in seconds. Technology has changed the way we live, work and learn.',
   'Smartphones have become our best companions. With a phone, we can call our families abroad, pay for our shopping, listen to music and even follow lessons online. Students who have never been to a big library can now read thousands of books on a tablet.',
   'Computers have also made work faster. Doctors use them to check patients, farmers use apps to know the weather, and small shops sell their products on social media.',
   'However, these devices are only tools. They are useful when we use them well. In the next lesson, we will see that they can also be dangerous.'],
   'Texte écrit par Winners\' English Center. Touchez un paragraphe pour l\'écouter.'],
  p:[{k:'qcm',c:'A · Idée générale.',items:[['The text is mainly about…','how technology has changed our lives','the history of letters','the dangers of video games']]},
     {k:'mot',c:'B · Trouvez le mot qui a le même sens.',items:[['a response — §1','REPLY'],['friends who are always with us — §2','COMPANIONS'],['in another country — §2','ABROAD'],['helpful — §4','USEFUL']]},
     {k:'qcm',c:'C · Vrai ou faux ?',items:[['Fifty years ago, people sent messages in seconds.','False','True'],['With a phone, we can follow lessons online.','True','False'],['Farmers use apps to know the weather.','True','False'],['The writer thinks devices are only tools.','True','False']]}],
  r:['Vocabulaire : <b>smartphone, laptop, app, to download, website, password, to keep in touch</b>.']},
 {t:'Session 2 · Le present perfect (actions récentes)',
  v:['📤|sent (send)|envoyé|sènt','⬇️|downloaded|téléchargé|daoun-lo-did','🔋|charged|chargé|tchardjd','✅|finished|fini|fi-nicht','👀|seen (see)|vu|sinn','✍️|written (write)|écrit|ri-teunn'],
  s:['⏱️|I have just sent you a message.|Je viens de t\'envoyer un message.|aï hav djeust sènt you eu mè-sidj','❓|Have you ever used a tablet?|As-tu déjà utilisé une tablette ?|hav you è-veur youzd eu ta-blet','⏳|I haven\'t finished yet.|Je n\'ai pas encore fini.|aï ha-veunt fi-nicht yèt'],
  tab:['Le present perfect : lien entre le passé et le présent',['Forme','Règle','Exemple'],[['Affirmative','have / has + participe passé','She has downloaded the app.'],['Négative','haven\'t / hasn\'t + participe passé','I haven\'t charged my phone.'],['Question','Have / Has + sujet + participe passé ?','Have you seen my charger?']],'On ne l\'utilise <b>pas</b> avec une date précise (yesterday, in 2020) : là, c\'est le past simple.'],
  tab2:['Les mots du present perfect',['Mot','Sens','Exemple'],[['just','venir de','I have just arrived.'],['already','déjà','He has already paid.'],['yet','pas encore / déjà (question)','Have you finished yet?'],['ever / never','déjà (une fois dans la vie) / jamais','I have never used a laptop.']]],
  p:[{k:'qcm',c:'Choisissez la bonne forme.',items:[['I have just … a message to my mother.','sent','send','sending'],['She … already downloaded the app.','has','have','is'],['Have you … used a smartwatch?','ever','never','yet'],['They haven\'t paid … .','yet','already','just'],['I … my phone yesterday.','charged','have charged','charge']]}],
  m:[{k:'trou',c:'Complétez.',t:'Emma: [1] you finished your homework?\nJake: Yes, I have [2] finished it. And you?\nEmma: Not [3]. My laptop [4] stopped working!\nJake: Oh no! Have you [5] it to the shop?',o:[['Have','Has','Did'],['just','yet','ever'],['yet','already','just'],['has','have','is'],['taken','took','take']]}],
  r:['Present perfect : <b>have / has + participe passé</b>.','<b>just, already, yet, ever, never</b>.']},
 {t:'Session 3 · Communication activity',
  sit:'Pour le débat du club informatique, vous défendez l\'idée que la technologie est utile. Complétez l\'argumentation, puis présentez à voix haute trois avantages de la technologie.',
  p:[{k:'trou',c:'Complétez.',t:'In my opinion, technology [1] changed our lives. Thanks to smartphones, we can [2] in touch with our families. I [3] learned a lot on educational websites. Moreover, my mother [4] just started selling her products [5] social media.',o:[['has','have','is'],['keep','keeps','kept'],['have','has','am'],['has','have','is'],['on','in','at']]}],
  dire:['In my opinion, technology has changed our lives. We can keep in touch with our families and we can learn online. I have just downloaded a very useful app.','',[['donner votre opinion','in my opinion|i think|i believe'],['utiliser le present perfect','has changed|have changed|have just|has just|have learned|have downloaded|have used'],['citer un appareil','phone|smartphone|laptop|computer|tablet|app|internet'],['donner un avantage','keep in touch|learn|save time|pay|communicate|useful']]],
  r:['Je sais <b>parler des avantages de la technologie</b> avec le <b>present perfect</b>.']}
 ]});

C('2nde_u3_l2',{t:'How long have you been online?',fr:'Depuis combien de temps es-tu connecté ?',skill:'SPEAKING',
 ctx:'Un psychologue visite votre lycée pour parler de l\'usage du téléphone. Il demande aux élèves depuis combien de temps ils utilisent les réseaux sociaux et ce qu\'ils font en ligne.',
 voc:'Les usages des appareils technologiques (uses of technology devices)',
 fonc:['Parler d\'actions qui durent (present perfect continuous)','Utiliser for et since','Parler de ses usages du téléphone et d\'internet'],
 dico:['since|depuis (point de départ)|sinns','for|depuis, pendant (durée)|for','online|en ligne|onn-laïn','to chat|discuter en ligne|tou tchat','to post|publier|tou post','to scroll|faire défiler|tou skrol','to play|jouer|tou pléï','hour|heure|a-our'],
 lex:{cats:[
   ['Les usages en ligne',['to chat with friends|discuter avec des amis','to post photos|publier des photos','to watch videos|regarder des vidéos','to play online games|jouer en ligne','to do research|faire des recherches','to follow someone|suivre quelqu\'un','to share|partager','to like|aimer (un post)']],
   ['Le temps',['for two hours|depuis deux heures (durée)','since 8 o\'clock|depuis 8 h (point de départ)','since Monday|depuis lundi','for a long time|depuis longtemps','How long…?|Depuis combien de temps… ?']]],
  expr:['to be addicted to|être accro à','to lose track of time|perdre la notion du temps','to take a break|faire une pause','to switch off|déconnecter, éteindre'],
  phr:['I have been chatting for two hours.|Je discute depuis deux heures.','She has been using Instagram since 2024.|Elle utilise Instagram depuis 2024.','How long have you been waiting?|Depuis combien de temps attends-tu ?'],
  gram:[['Present perfect continuous : have / has been + verbe-ing','I have been studying for an hour.','J\'étudie depuis une heure.'],['for + durée','for three days / for ten minutes','depuis trois jours / dix minutes'],['since + point de départ','since Monday / since 2020 / since 6 p.m.','depuis lundi / 2020 / 18 h'],['Question : How long have you been + -ing ?','How long have you been playing?','Depuis combien de temps joues-tu ?']],
  prat:['Traduisez : Je regarde des vidéos depuis une heure.|I have been watching videos for an hour.','for ou since ? … Monday|since','for ou since ? … two weeks|for']},
 ses:[
 {t:'Session 1 · Les usages du téléphone',
  v:['💬|to chat|discuter en ligne|tou tchat','📸|to post photos|publier des photos|tou post fo-toz','🎮|to play online games|jouer en ligne|tou pléï onn-laïn guéïmz','🔎|to do research|faire des recherches|tou dou ri-seurtch','🔁|to share|partager|tou chèr','📜|to scroll|faire défiler|tou skrol','⏸️|to take a break|faire une pause|tou téïk eu bréïk','😵‍💫|to be addicted to|être accro à|tou bi a-dik-tid tou'],
  s:['❓|What do you do online?|Que fais-tu en ligne ?|wot dou you dou onn-laïn','💬|I chat with my friends.|Je discute avec mes amis.|aï tchat wiz maï frèndz','⏳|How long have you been online?|Depuis combien de temps es-tu connecté(e) ?|haou long hav you binn onn-laïn'],
  d:['Dr Hughes|Hello, Ben. How long have you been using social media?','Ben|Since I was thirteen, so for three years.','Dr Hughes|And what are you doing on your phone now?','Ben|I have been chatting with my cousin since lunchtime.','Dr Hughes|That is a long time! Do you sometimes lose track of time?','Ben|Yes, I do. I think I am a little addicted.','Dr Hughes|You should take a break every hour.'],
  p:[{k:'qcm',c:'Choisissez la bonne réponse.',items:[['Putting a photo on Instagram is…','posting','scrolling','downloading'],['Talking with friends on WhatsApp is…','chatting','printing','charging'],['Ben has been using social media for…','three years','three hours','thirteen years'],['The doctor advises Ben to…','take a break every hour','buy a new phone','play more games']]}],
  r:['Usages : <b>to chat, to post, to share, to scroll, to play online games, to do research</b>.']},
 {t:'Session 2 · Present perfect continuous, for et since',
  v:['⏳|for two hours|depuis deux heures|for tou a-ourz','🕗|since 8 o\'clock|depuis 8 h|sinns éït o-klok','📅|since Monday|depuis lundi|sinns meunn-déï','🗓️|for a week|depuis une semaine|for eu wik','📆|since 2024|depuis 2024|sinns tou-tou-sènn-tchi-fo','🕰️|for a long time|depuis longtemps|for eu long taïm'],
  s:['📱|I have been playing for an hour.|Je joue depuis une heure.|aï hav binn pléï-ing for eunn a-our','💬|She has been chatting since lunchtime.|Elle discute depuis midi.|chi haz binn tcha-ting sinns leuntch-taïm'],
  tab:['Le present perfect continuous : action qui a commencé et continue',['Forme','Règle','Exemple'],[['Affirmative','have / has been + verbe-ing','They have been studying for two hours.'],['Négative','haven\'t / hasn\'t been + verbe-ing','He hasn\'t been sleeping well.'],['Question','How long have / has + sujet + been + -ing ?','How long has she been waiting?']],'En français, on traduit souvent par le <b>présent + depuis</b> : I have been waiting for an hour = J\'attends depuis une heure.'],
  tab2:['For ou since ?',['Mot','Avec…','Exemples'],[['for','une durée','for ten minutes, for two years, for a long time'],['since','un point de départ','since 9 a.m., since Monday, since 2020, since I was a child']]],
  p:[{k:'qcm',c:'For ou since ?',items:[['… three hours','for','since'],['… Tuesday','since','for'],['… 2023','since','for'],['… a long time','for','since'],['… I was ten','since','for']]},
     {k:'qcm',c:'Choisissez la bonne forme.',items:[['I have been … this game since noon.','playing','play','played'],['How long … she been chatting?','has','have','is'],['We have been waiting … twenty minutes.','for','since','during']]}],
  m:[{k:'trou',c:'Complétez.',t:'Dr Hughes: How long [1] you been using your phone today?\nAmy: I have [2] using it since seven o\'clock.\nDr Hughes: So you have been online [3] five hours!\nAmy: Yes. I have been [4] videos all afternoon.',o:[['have','has','did'],['been','be','being'],['for','since','during'],['watching','watch','watched']]}],
  r:['<b>have / has been + -ing</b> · <b>for</b> + durée · <b>since</b> + point de départ.']},
 {t:'Session 3 · Communication activity',
  sit:'Le psychologue vous interroge à votre tour. Dites à voix haute depuis combien de temps vous utilisez votre téléphone, ce que vous faites en ligne et une bonne résolution.',
  p:[{k:'trou',c:'Complétez la réponse de Mia.',t:'I have been [1] a smartphone [2] I was fourteen. Today, I have been chatting with my friends [3] two hours. I think I should [4] a break.',o:[['using','use','used'],['since','for','during'],['for','since','at'],['take','took','taking']]}],
  dire:['I have been using a smartphone since I was thirteen. Today, I have been chatting with my friends for two hours. I should take a break.','',[['utiliser le present perfect continuous','have been|has been'],['utiliser for ou since','for|since'],['parler d\'un usage','chatting|playing|watching|posting|scrolling|using|research'],['prendre une bonne résolution','should|take a break|switch off|stop']]],
  r:['Je sais <b>dire depuis combien de temps</b> je fais quelque chose (for / since).']}
 ]});

C('2nde_u3_l3',{t:'Dangers on the screen',fr:'Les dangers derrière l\'écran',skill:'LISTENING',
 ctx:'Un policier spécialiste de la cybercriminalité intervient à la radio pour avertir les jeunes des dangers d\'internet : arnaques, cyberharcèlement et addiction.',
 voc:'La mauvaise utilisation des appareils et ses dangers (misuse and dangers)',
 fonc:['Comprendre un message de prévention à la radio','Utiliser les prépositions (for, from, in, of, on, to, at, with)','Raconter des faits passés'],
 dico:['danger|danger|déïn-djeur','scam|arnaque|skamm','cyberbullying|cyberharcèlement|saï-beur-bou-li-ing','privacy|vie privée|praï-va-si','stranger|inconnu(e)|stréïn-djeur','fake|faux, fausse|féïk','to hack|pirater|tou hak','to protect|protéger|tou pro-tèkt'],
 lex:{cats:[
   ['Les dangers',['a scam|une arnaque','cyberbullying|le cyberharcèlement','fake news|les fausses informations','a hacker|un pirate informatique','addiction|la dépendance','a stranger|un inconnu','identity theft|le vol d\'identité','to blackmail|faire du chantage']],
   ['Se protéger',['a strong password|un mot de passe solide','to block someone|bloquer quelqu\'un','to report|signaler','to keep personal information private|garder ses infos personnelles privées','to check the source|vérifier la source','to tell an adult|en parler à un adulte']],
   ['Les prépositions',['on the internet|sur internet','at night|la nuit','in the evening|le soir','from a stranger|d\'un inconnu','to a friend|à un ami','with my parents|avec mes parents','for an hour|pendant une heure','of the danger|du danger']]],
  expr:['Think before you click.|Réfléchis avant de cliquer.','Never share your password.|Ne partage jamais ton mot de passe.','Too good to be true.|Trop beau pour être vrai.'],
  phr:['Never send your photos to a stranger.|N\'envoie jamais tes photos à un inconnu.','Last year, a hacker stole my password.|L\'an dernier, un pirate a volé mon mot de passe.','Report the message to an adult.|Signale le message à un adulte.'],
  gram:[['on / in / at (temps)','on Monday, in the evening, at night','lundi, le soir, la nuit'],['from (provenance) / to (destination)','a message from a stranger / to a friend','un message d\'un inconnu / à un ami'],['with (avec) / for (pour, pendant) / of (de)','with my parents / for an hour / afraid of','avec mes parents / pendant une heure / peur de']],
  prat:['Complétez : I received a message … a stranger.|from','Complétez : Don\'t use your phone … night.|at','Traduisez : Ne partage jamais ton mot de passe.|Never share your password.']},
 ses:[
 {t:'Session 1 · Écoute : « Stay safe online »',
  v:['🎣|a scam|une arnaque|eu skamm','😢|cyberbullying|le cyberharcèlement|saï-beur-bou-li-ing','📰|fake news|les fausses informations|féïk niouz','🕵️|a hacker|un pirate informatique|eu ha-keur','👤|a stranger|un(e) inconnu(e)|eu stréïn-djeur','🔒|a strong password|un mot de passe solide|eu strong pass-weurd','🚫|to block someone|bloquer quelqu\'un|tou blok seum-wann','📢|to report|signaler|tou ri-port'],
  s:['⚠️|Think before you click.|Réfléchis avant de cliquer.|zink bi-for you klik','🔒|Never share your password.|Ne partage jamais ton mot de passe.|nè-veur chèr yor pass-weurd'],
  ec:['Stay safe online — Radio message','Écoutez une première fois pour l\'idée générale, puis une deuxième fois pour répondre.',[
   'Presenter|Good evening. Tonight, Officer James Clark from the cybercrime unit is with us. Officer, what are the main dangers on the internet?',
   'Officer Clark|There are three big dangers. First, scams. Last month, a boy received a message from a stranger. It said he had won a new phone. He sent money, and of course he never received the phone.',
   'Officer Clark|Second, cyberbullying. Some students post cruel messages about their classmates. The victims often feel sad and alone.',
   'Officer Clark|Third, addiction. Many teenagers stay on their phones at night and they are tired at school.',
   'Presenter|What is your advice?',
   'Officer Clark|Use a strong password, never share personal information with strangers, block and report bullies, and talk to an adult when you have a problem. And remember: if it is too good to be true, it is a scam!']],
  p:[{k:'qcm',c:'A · Idée générale.',items:[['The message is about…','the dangers of the internet and how to stay safe','how to buy a cheap phone','the history of the police']]},
     {k:'qcm',c:'B · Choisissez la bonne réponse.',items:[['Who is the guest?','a police officer','a teacher','a hacker'],['How many big dangers does he mention?','three','two','five'],['What did the boy send to the stranger?','money','a photo','his phone'],['What should you do with bullies?','block and report them','send them money','share your password'],['When should you talk to an adult?','when you have a problem','never','only at night']]}],
  r:['Dangers : <b>a scam, cyberbullying, fake news, a hacker, a stranger, addiction</b>.','Se protéger : <b>a strong password, to block, to report, to tell an adult</b>.']},
 {t:'Session 2 · Language corner : les prépositions',
  v:['📅|on Monday|lundi|onn meunn-déï','🌆|in the evening|le soir|inn zi iv-ning','🌙|at night|la nuit|at naït','📩|from a stranger|d\'un inconnu|from eu stréïn-djeur','➡️|to a friend|à un ami|tou eu frènd','👨‍👩‍👧|with my parents|avec mes parents|wiz maï pè-reunts'],
  s:['🌙|Don\'t use your phone at night.|N\'utilise pas ton téléphone la nuit.|dont youz yor fon at naït','📩|I received a message from a stranger.|J\'ai reçu un message d\'un inconnu.|aï ri-sivd eu mè-sidj from eu stréïn-djeur'],
  tab:['Les prépositions de temps',['Préposition','Avec…','Exemple'],[['on','les jours, les dates','on Monday, on 12th May'],['in','les mois, années, parties de la journée','in June, in 2025, in the morning'],['at','les heures, la nuit, le week-end (GB)','at 8 o\'clock, at night, at the weekend']]],
  tab2:['Autres prépositions utiles',['Préposition','Sens','Exemple'],[['from','de (provenance)','a message from my uncle'],['to','à, vers','Send it to your teacher.'],['with','avec','I play with my brother.'],['for','pour / pendant','a gift for you / for two hours'],['of','de (appartenance, sujet)','the dangers of the internet'],['about','au sujet de','a video about scams']]],
  p:[{k:'qcm',c:'Choisissez la bonne préposition.',items:[['I never use my phone … night.','at','in','on'],['The exam is … Monday.','on','in','at'],['She was born … 2010.','in','on','at'],['I got an email … my teacher.','from','to','of'],['Talk … an adult when you have a problem.','to','from','of'],['We learned about the dangers … the internet.','of','with','at']]}],
  m:[{k:'trou',c:'Complétez.',t:'[1] Saturday evening, Lily received a strange message [2] an unknown number. She showed it [3] her mother. They blocked the number together and reported it [4] the police [5] the next morning.',o:[['On','In','At'],['from','to','with'],['to','from','of'],['to','at','on'],['in','on','at']]}],
  r:['<b>on</b> + jour · <b>in</b> + mois / année / partie de journée · <b>at</b> + heure / night.','<b>from, to, with, for, of, about</b>.']},
 {t:'Session 3 · Communication activity',
  sit:'Votre petit frère vient d\'avoir son premier téléphone. Donnez-lui à voix haute trois règles pour rester en sécurité sur internet.',
  p:[{k:'trou',c:'Complétez les règles.',t:'Rule 1: Never share your password [1] anybody.\nRule 2: Don\'t answer messages [2] strangers.\nRule 3: Don\'t use your phone [3] night.\nRule 4: If someone bullies you, talk [4] an adult.',o:[['with','of','at'],['from','to','on'],['at','in','on'],['to','with','for']]}],
  dire:['First, never share your password with anybody. Second, don\'t answer messages from strangers. Finally, if you have a problem, talk to an adult.','',[['donner un ordre ou une règle','never|don\'t|do not|always'],['parler d\'un danger','password|stranger|scam|bully|bullying|hacker|fake'],['utiliser des prépositions','with|from|to|at night'],['organiser vos idées','first|second|finally|then']]],
  r:['Je sais <b>parler des dangers d\'internet</b> et <b>donner des conseils de sécurité</b>.']}
 ]});

C('2nde_u3_l4',{t:'An email to a friend',fr:'Un email à un(e) ami(e)',skill:'WRITING',
 ctx:'Votre amie anglaise, Grace, vous écrit qu\'elle vient de recevoir un message suspect lui promettant un gros cadeau. Vous lui répondez par un email informel pour la mettre en garde et lui raconter ce qui vous est arrivé.',
 voc:'L\'email informel (informal email)',
 fonc:['Écrire un email informel','Utiliser l\'objet, la salutation et la formule finale d\'un email','Raconter (past simple) et donner des conseils'],
 dico:['email|email|i-méïl','subject|objet|seub-djèkt','attachment|pièce jointe|a-tatch-ment','reply|réponse, répondre|ri-plaï','link|lien|link','suspicious|suspect(e)|seus-pi-cheus','careful|prudent(e)|kèr-feul','warn|avertir|worn'],
 lex:{cats:[
   ['L\'email',['the subject|l\'objet','Hi Grace,|Salut Grace,','an attachment|une pièce jointe','a link|un lien','to reply|répondre','to forward|transférer','See you soon,|À bientôt,','Cheers,|Salut, (familier)']],
   ['Mettre en garde',['Be careful!|Fais attention !','Don\'t click on the link!|Ne clique pas sur le lien !','It is a scam.|C\'est une arnaque.','Delete it!|Supprime-le !','I warn you…|Je te préviens…']]],
  expr:['Long time no see!|Ça fait longtemps !','I can\'t believe it!|Je n\'arrive pas à y croire !','The same thing happened to me.|La même chose m\'est arrivée.','Let me know!|Tiens-moi au courant !'],
  phr:['Last year, I received the same message.|L\'année dernière, j\'ai reçu le même message.','Please, don\'t click on the link.|S\'il te plaît, ne clique pas sur le lien.','Let me know if you need help.|Dis-moi si tu as besoin d\'aide.'],
  gram:[['Impératif pour mettre en garde','Don\'t click! Delete the message!','Ne clique pas ! Supprime le message !'],['Raconter : past simple','I received a message and I clicked on the link.','J\'ai reçu un message et j\'ai cliqué sur le lien.'],['Conseiller : should','You should report it.','Tu devrais le signaler.']],
  prat:['Comment dire « Fais attention ! » ?|Be careful!','Comment dire « Tiens-moi au courant ! » ?|Let me know!']},
 ses:[
 {t:'Session 1 · Un email modèle',
  v:['📧|an email|un email|eunn i-méïl','🏷️|the subject|l\'objet|ze seub-djèkt','📎|an attachment|une pièce jointe|eunn a-tatch-ment','🔗|a link|un lien|eu link','⚠️|Be careful!|Fais attention !|bi kèr-feul','🗑️|Delete it!|Supprime-le !|di-lit it'],
  s:['👋|Hi Grace,|Salut Grace,|haï gréïss','📣|Let me know!|Tiens-moi au courant !|lèt mi no'],
  txt:['Model email',[
   'Subject: Be careful with that message!',
   'Hi Grace,',
   'Thanks for your email. I was surprised to read that you have won a free laptop! I am sorry, but I think it is a scam.',
   'The same thing happened to me last year. I received a message from an unknown number. It said I had won a phone. I clicked on the link and I gave my name and my address. A week later, a hacker used my email to send messages to all my friends. It was terrible!',
   'So please, don\'t click on the link and don\'t send any money. You should delete the message and block the number. You should also tell your parents.',
   'Let me know what you decide!',
   'Cheers,',
   'Alex'],
   'Repérez : l\'objet (Subject), la salutation (Hi Grace,), les paragraphes, la formule finale (Cheers,) et la signature.'],
  p:[{k:'qcm',c:'A · Lisez l\'email et choisissez la bonne réponse.',items:[['Why does Alex write to Grace?','to warn her about a scam','to invite her to a party','to sell her a laptop'],['What did Alex give last year?','his name and address','his phone','money'],['What did the hacker do?','sent messages to Alex\'s friends','bought a laptop','called the police'],['Which is the closing formula?','Cheers,','Hi Grace,','Subject:']]}],
  r:['Un email informel : <b>Subject</b>, <b>Hi…,</b>, paragraphes, <b>Cheers, / See you soon,</b>, signature.']},
 {t:'Session 2 · Writing strategies : l\'email informel',
  v:['🏷️|subject line|ligne d\'objet|seub-djèkt laïn','👋|greeting|salutation|gri-ting','📝|body|corps du message|bo-di','🔚|closing|formule finale|klo-zing','😊|friendly tone|ton amical|frènd-li tonn','✂️|short paragraphs|paragraphes courts|chort pa-ra-grafs'],
  s:['📧|An informal email is short and friendly.|Un email informel est court et amical.|eunn inn-for-meul i-méïl iz chort ènd frènd-li'],
  tab:['Plan d\'un email informel',['Partie','Contenu','Exemple'],[['Subject','le sujet en quelques mots','Be careful with that message!'],['Greeting','Hi / Hello + prénom,','Hi Grace,'],['Paragraphe 1','réagir à son email','Thanks for your email.'],['Paragraphe 2','raconter votre expérience (past simple)','Last year, I received…'],['Paragraphe 3','mettre en garde, conseiller','Don\'t click… You should…'],['Fin','Let me know! / See you soon, / Cheers, + prénom','Cheers, Alex']],'Différence avec la lettre : pas d\'adresse ni de date en haut, mais un <b>objet</b> (Subject).'],
  p:[{k:'qcm',c:'Choisissez la bonne réponse.',items:[['An email needs…','a subject','your address at the top','a stamp'],['A good subject is…','Be careful with that message!','Dear Sir or Madam','Yours faithfully'],['Which is informal?','Hi Grace,','Dear Madam,','To whom it may concern,'],['To warn someone, you say…','Don\'t click on the link!','Click on the link!','Send money!']]}],
  m:[{k:'trou',c:'Complétez l\'email.',t:'Subject: That strange message\n[1] Ben,\nThanks [2] your email. Please, [3] answer that message! Last month, my cousin [4] the same message and lost his money. Let me [5]!\nCheers,\nSara',o:[['Hi','Dear Sir','Yours'],['for','of','to'],['don\'t','doesn\'t','not'],['received','receives','receive'],['know','knows','knowing']]}],
  r:['Plan : <b>Subject, Hi…, 3 courts paragraphes, Let me know!, Cheers,</b> + prénom.']},
 {t:'Session 3 · À vous d\'écrire !',
  sit:'Votre amie Grace a reçu un message suspect : « You have won a free laptop! Click here. » Écrivez-lui un email informel de 100 à 140 mots pour la mettre en garde, raconter une expérience (vraie ou imaginée) et lui donner des conseils.',
  w:{consigne:'Écrivez un email informel de 100 à 140 mots à Grace.',min:100,max:140,
   etapes:['Écrivez un objet (Subject: …).','Commencez par « Hi Grace, ».','Réagissez à son email : dites-lui que c\'est sûrement une arnaque.','Racontez une expérience au past simple (I received…, I clicked…).','Mettez-la en garde avec l\'impératif (Don\'t click…) et donnez des conseils (You should…).','Terminez par « Let me know! », « Cheers, » et votre prénom.'],
   cles:[['écrire un objet','subject'],['saluer','hi|hello|dear'],['parler d\'arnaque ou de danger','scam|hacker|stranger|link|careful|danger|fake'],['utiliser le past simple','received|clicked|gave|sent|lost|happened|was|stole'],['mettre en garde ou conseiller','don\'t|do not|should|never|delete|block|report'],['terminer l\'email','let me know|cheers|see you|take care|best wishes']],
   modele:'Subject: Don\'t click on that link! Hi Grace, Thanks for your email. I was surprised to hear about your free laptop, but I am sure it is a scam. Last year, my brother received a similar message. He clicked on the link and he gave his bank information. Two days later, someone stole all the money from his account. He was so sad! So please, be careful. Don\'t click on the link and never send your personal information to a stranger. You should delete the message, block the number and tell your parents. You should also change your password. Remember: if it is too good to be true, it is a scam! Let me know what you decide. Cheers, Alex'},
  r:['Je sais <b>écrire un email informel</b> pour mettre en garde un(e) ami(e).']}
 ]});

C('2nde_u3_rev',{t:'Let\'s consolidate 3',fr:'Révision de l\'unité 3',skill:'UNIT REVIEW',
 ctx:'Fin de l\'unité 3 « Technology ». Révisez le vocabulaire de la technologie, le present perfect, le present perfect continuous, for / since et les prépositions, puis faites un petit test de type BAC.',
 voc:'Tout le vocabulaire de l\'unité 3',
 fonc:['Réviser le present perfect (just, already, yet, ever, never)','Réviser le present perfect continuous avec for / since','Réviser les prépositions'],
 dico:['device|appareil|di-vaïss','scam|arnaque|skamm','online|en ligne|onn-laïn','password|mot de passe|pass-weurd'],
 lex:{cats:[['Les mots-clés de l\'unité',['a laptop|un ordinateur portable','to download|télécharger','social media|les réseaux sociaux','a scam|une arnaque','cyberbullying|le cyberharcèlement','a strong password|un mot de passe solide','to report|signaler']]],
  expr:['Think before you click.|Réfléchis avant de cliquer.'],
  phr:['I have been studying for two hours.|J\'étudie depuis deux heures.'],
  gram:[['Present perfect','She has just arrived.','Elle vient d\'arriver.'],['Present perfect continuous + for / since','I have been waiting since 9.','J\'attends depuis 9 h.']],
  prat:['for ou since ? … 2022|since']},
 ses:[
 {t:'Session 1 · Vocabulaire',
  p:[{k:'qcm',c:'A · Choisissez le bon mot.',items:[['A portable computer is a…','laptop','printer','charger'],['To copy a file from the internet to your phone is to…','download','upload','post'],['Sending cruel messages to a classmate online is…','cyberbullying','chatting','sharing'],['A secret word to open your account is a…','password','website','link'],['A message that steals your money is a…','scam','reply','subject']]}],
  m:[{k:'mot',c:'B · Écrivez le mot anglais.',items:[['un appareil','DEVICE'],['une application','APP'],['un inconnu','STRANGER'],['signaler','REPORT']]}],
  r:['Vocabulaire de l\'unité 3 révisé.']},
 {t:'Session 2 · Grammaire',
  p:[{k:'qcm',c:'A · Present perfect ou past simple ?',items:[['I … my phone yesterday.','lost','have lost','lose'],['She has just … a new app.','downloaded','download','downloading'],['Have you … been hacked?','ever','yet','since'],['They haven\'t replied … .','yet','already','just']]},
     {k:'qcm',c:'B · For ou since ? Present perfect continuous',items:[['I have been chatting … two hours.','for','since'],['She has been using Facebook … 2021.','since','for'],['How long … you been waiting?','have','has','did']]},
     {k:'qcm',c:'C · Prépositions',items:[['Don\'t use your phone … night.','at','in','on'],['I got a message … a stranger.','from','to','with'],['The meeting is … Friday.','on','in','at']]}],
  r:['Present perfect · present perfect continuous · for / since · prépositions.']},
 {t:'Session 3 · My English test (type BAC)',
  sit:'Lisez le texte, répondez aux questions, puis donnez à voix haute votre opinion sur l\'usage du téléphone chez les jeunes.',
  txt:['Text: Nathan and his phone',[
   'Nathan is fifteen and he lives in Bristol. He has had a smartphone since he was twelve. At first, he used it to call his parents and to do research for school. But for the past year, he has been spending more than six hours a day on social media. His marks have fallen and he has stopped playing football. Last month, he received a cruel message from a classmate and he felt very sad. His parents have decided to help him: now Nathan switches off his phone at nine every evening, and he has started playing football again.'],
   'Lisez le texte (touchez-le pour l\'écouter), puis répondez.'],
  p:[{k:'qcm',c:'A · Comprehension',items:[['The text is about…','a teenager who spends too much time on his phone','a new smartphone','a football champion'],['Since when has Nathan had a smartphone?','since he was twelve','since last month','for six years'],['What happened last month?','He received a cruel message.','He lost his phone.','He won a match.'],['What does Nathan do at nine every evening now?','He switches off his phone.','He goes to bed.','He plays football.']]},
     {k:'trou',c:'B · Language',t:'Nathan [1] had a phone [2] he was twelve. He [3] been spending six hours a day online [4] a year.',o:[['has','have','is'],['since','for','during'],['has','have','is'],['for','since','at']]}],
  dire:['In my opinion, smartphones are useful, but teenagers should not spend too much time on them. I have been using my phone for two hours today. I should take a break.','',[['donner votre opinion','in my opinion|i think|i believe'],['utiliser le present perfect (continuous)','have been|has been|have used|has had|have had'],['utiliser for ou since','for|since'],['donner un conseil','should|shouldn\'t|take a break|switch off']]],
  r:['Je peux réussir un test sur l\'unité 3.']}
 ]});

})(window.ECOLE);
