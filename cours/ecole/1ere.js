/* 1ère · « Win in 1ère » — suit le programme officiel de 1ère (10 unités).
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

E.classes.push({id:'1ere',nom:'1ère',cycle:'Lycée',titre:'Win in 1ère',desc:'Le programme de 1ère : speaking, listening, reading, writing, grammaire expliquée en français, lexique complet et préparation au BAC.'});
E.units['1ere']=[
 {t:'Travel and World Tourism',fr:'Voyages et tourisme mondial',e:'✈️',lessons:['1ere_u1_l1','1ere_u1_l2','1ere_u1_l3','1ere_u1_l4','1ere_u1_l5','1ere_u1_l6','1ere_u1_rev']},
 {t:'Natural Resources',fr:'Les ressources naturelles',e:'🌍',lessons:['1ere_u2_l1','1ere_u2_l2','1ere_u2_l3','1ere_u2_l4','1ere_u2_l5','1ere_u2_l6','1ere_u2_rev']}
];

/* ======================= UNIT 1 : TRAVEL AND WORLD TOURISM ======================= */

/* ---------- Lesson 1 · SPEAKING ---------- */
C('1ere_u1_l1',{t:"The tourism industry",fr:"L'industrie du tourisme",skill:'SPEAKING',
 ctx:"Pour la Journée mondiale du tourisme, une ambassade invite les élèves de 1ère de votre lycée à une conférence. Votre classe doit présenter l'industrie du tourisme de votre pays pour donner envie aux visiteurs étrangers de venir.",
 voc:"Le tourisme, les voyageurs, l'hébergement et les services touristiques",
 fonc:["Définir une notion : « X is… / X refers to… »","Présenter les éléments d'un secteur d'activité","Expliquer l'importance d'une chose (thanks to, it provides, it creates…)","Prononcer les mots longs en plaçant bien l'accent tonique"],
 dico:["tourism|le tourisme|tou-ri-zeum","tourist|un(e) touriste|tou-rist","traveller|un voyageur|tra-veu-leur","sightseeing|le tourisme, la visite des sites|saït-si-ing","accommodation|l'hébergement|a-ko-mo-déï-cheunn","resort|un lieu de vacances|ri-zort","guidebook|un guide (livre)|gaïd-bouk","landmark|un monument célèbre|lannd-mark","travel agency|une agence de voyages|tra-veul éï-djenn-si"],
 lex:{cats:[
   ["Les personnes",["a tourist|un(e) touriste","a traveller|un voyageur, une voyageuse","a holidaymaker|un vacancier, une vacancière","a sightseer|un(e) touriste qui visite les sites","a tour guide|un guide touristique","a travel agent|un agent de voyages","a host|un hôte, une hôtesse"]],
   ["Les lieux",["a tourist attraction|une attraction touristique","a landmark|un monument célèbre","a holiday resort|une station de vacances","a national park|un parc national","a beach resort|une station balnéaire","a heritage site|un site du patrimoine","a destination|une destination"]],
   ["L'hébergement et les services",["accommodation|l'hébergement","a hotel|un hôtel","a guesthouse|une maison d'hôtes","lodging|le logement (chez l'habitant)","a package tour|un voyage organisé","a guidebook|un guide (livre)","a travel agency|une agence de voyages","transport|les transports"]],
   ["Le secteur économique",["the tourism industry|l'industrie du tourisme","the travel industry|le secteur des voyages","to attract visitors|attirer des visiteurs","to create jobs|créer des emplois","income|les revenus","foreign currency|les devises étrangères","to promote|promouvoir"]]],
  expr:["Tourism refers to…|Le tourisme désigne…","The tourism industry includes…|L'industrie du tourisme comprend…","It is important because…|C'est important parce que…","Thanks to tourism,…|Grâce au tourisme,…","Our country has a lot to offer.|Notre pays a beaucoup à offrir.","Come and visit us!|Venez nous rendre visite !"],
  phr:["Tourism refers to travelling for pleasure.|Le tourisme désigne le fait de voyager pour le plaisir.","The tourism industry includes hotels, restaurants and transport.|L'industrie du tourisme comprend les hôtels, les restaurants et les transports.","Thanks to tourism, many young people find jobs.|Grâce au tourisme, beaucoup de jeunes trouvent du travail.","A package tour includes transport, accommodation and meals.|Un voyage organisé comprend le transport, l'hébergement et les repas."],
  gram:[["Définir : X is / X refers to + nom ou verbe-ing","Tourism refers to travelling for pleasure.","Le tourisme désigne le fait de voyager pour le plaisir."],["Énumérer : such as / including / like","It includes services such as hotels and restaurants.","Il comprend des services comme les hôtels et les restaurants."],["Expliquer une conséquence : thanks to + nom","Thanks to tourism, the country earns money.","Grâce au tourisme, le pays gagne de l'argent."],["Relier deux idées : not only… but also…","Tourism not only creates jobs but also brings foreign currency.","Le tourisme ne crée pas seulement des emplois, il apporte aussi des devises."]],
  prat:["Traduisez : Le tourisme crée des emplois.|Tourism creates jobs.","Traduisez : Une agence de voyages aide les gens à organiser leurs vacances.|A travel agency helps people plan their holidays.","Donnez le mot anglais : l'hébergement|accommodation","Donnez le mot anglais : un monument célèbre|a landmark"]},
 ses:[
 {t:"Session 1 · Lead-in : le vocabulaire du tourisme",
  v:["🧳|a tourist|un(e) touriste|eu tou-rist","🚶|a traveller|un voyageur|eu tra-veu-leur","🏖️|a holidaymaker|un vacancier|eu ho-li-déï-méï-keur","🗺️|a tour guide|un guide touristique|eu tour gaïd","🏨|accommodation|l'hébergement|a-ko-mo-déï-cheunn","🏝️|a holiday resort|une station de vacances|eu ho-li-déï ri-zort","📘|a guidebook|un guide (livre)|eu gaïd-bouk","🗽|a landmark|un monument célèbre|eu lannd-mark","🎫|a package tour|un voyage organisé|eu pa-kidj tour","🏢|a travel agency|une agence de voyages|eu tra-veul éï-djenn-si"],
  s:["📖|Tourism refers to travelling for pleasure.|Le tourisme désigne le fait de voyager pour le plaisir.|tou-ri-zeum ri-feurz tou tra-veu-ling for plè-jeur","🧩|The tourism industry includes hotels and transport.|L'industrie du tourisme comprend les hôtels et les transports.|ze tou-ri-zeum inn-deus-tri inn-kloudz ho-tèlz ènd trans-port","💡|A tourist stays for a short time; a traveller moves from place to place.|Un touriste reste peu de temps ; un voyageur va de lieu en lieu.|eu tou-rist stéïz for eu chort taïm, eu tra-veu-leur mouvz from pléïs tou pléïs"],
  tab:["L'accent tonique des mots du tourisme",["Mot","Syllabe accentuée","Astuce"],[["TOURism","TOUR","Les mots en -ism : accent au début"],["SIGHTseeing","SIGHT","Mot composé : accent sur le 1er élément"],["accommoDAtion","DA","Les mots en -tion : accent juste avant -tion"],["atTRACtion","TRAC","Même règle : avant -tion"],["HOLidaymaker","HOL","Mot composé : accent sur le 1er élément"],["a TRAVel agency","TRAV","Nom composé : accent sur le 1er nom"]],"Écoutez chaque mot, puis répétez en appuyant plus fort sur la syllabe en majuscules."],
  p:[{k:'qcm',c:"A · Choisissez le mot qui correspond à la définition.",items:[["A person who travels for pleasure and stays a short time","a tourist","a tour guide","a host"],["A book that gives information about a destination","a guidebook","a textbook","a notebook"],["A holiday organised by an agency at one price","a package tour","a landmark","a guesthouse"],["A famous building or place that is easy to recognise","a landmark","a resort","a lodging"],["Someone whose job is to show places of interest to visitors","a tour guide","a traveller","a holidaymaker"],["A company that organises trips for people","a travel agency","a guesthouse","a heritage site"]]},
     {k:'qcm',c:"B · Trouvez le synonyme.",items:[["accommodation","lodging","transport","sightseeing"],["a tourist","a holidaymaker","a tour guide","a host"],["a traveller","a voyager","a landmark","a resort"]]}],
  m:[{k:'mot',c:"Écrivez le mot en anglais (en MAJUSCULES). Exemple : l'hébergement → ACCOMMODATION",items:[["un guide (livre)","GUIDEBOOK"],["une destination","DESTINATION"],["le tourisme","TOURISM"],["un voyageur","TRAVELLER"],["une attraction","ATTRACTION"]]}],
  r:["Vocabulaire : <b>tourist, traveller, holidaymaker, tour guide, accommodation, resort, landmark, package tour, travel agency</b>.","Accent tonique : <b>TOURism, accommoDAtion, atTRACtion</b> (avant -tion)."]},
 {t:"Session 2 · Définir et expliquer l'importance",
  v:["🧩|to include|comprendre, inclure|tou inn-kloud","🔗|to refer to|désigner|tou ri-feur tou","🙏|thanks to|grâce à|zènks tou","💼|to create jobs|créer des emplois|tou kri-éït djobz","💵|foreign currency|les devises étrangères|fo-reunn keu-reunn-si","📣|to promote|promouvoir|tou pro-mot"],
  s:["📖|Ecotourism is a kind of tourism that protects nature.|L'écotourisme est une forme de tourisme qui protège la nature.|i-ko-tou-ri-zeum iz eu kaïnd ov tou-ri-zeum zat pro-tèkts néï-tcheur","📈|Thanks to tourism, our country earns foreign currency.|Grâce au tourisme, notre pays gagne des devises.|zènks tou tou-ri-zeum, a-our keunn-tri eurnz fo-reunn keu-reunn-si","➕|Tourism not only creates jobs but also helps local craftsmen.|Le tourisme ne crée pas seulement des emplois, il aide aussi les artisans locaux.|tou-ri-zeum not onn-li kri-éïts djobz beut ol-so hèlps lo-keul krafts-menn"],
  tab:["Définir et expliquer",["Fonction","Structure","Exemple"],[["Définir","X is… / X refers to…","A resort is a place where people go on holiday."],["Énumérer","X includes… such as…","It includes services such as hotels, restaurants and tour guides."],["Expliquer l'importance","Thanks to X,… / X provides… / X creates…","Thanks to tourism, thousands of people have a job."],["Ajouter une idée","Not only… but also… / Moreover,…","It not only brings money but also promotes our culture."]],"Pour définir une activité, on utilise souvent le verbe en <b>-ing</b> : <b>Tourism refers to travelling…</b>"],
  p:[{k:'qcm',c:"Choisissez la bonne forme.",items:[["Tourism refers to … for pleasure.","travelling","travel","travelled"],["The tourism industry … hotels, restaurants and transport.","includes","include","including"],["… tourism, many young people have a job.","Thanks to","Because","Although"],["Tourism not only creates jobs … brings foreign currency.","but also","and so","or"],["A travel agency is a company … organises trips.","that","what","where"]]},
     {k:'qcm',c:"Quel élément appartient à l'industrie du tourisme ?",items:[["Which one is a service of the tourism industry?","hotels","hospitals","banks"],["Which one helps tourists move around?","transport","accommodation","guidebooks"],["Which one shows tourists places of interest?","tour guides","receptionists","pilots"]]}],
  m:[{k:'trou',c:"Complétez la présentation.",t:"Tourism [1] to travelling for pleasure. The tourism industry [2] many services, such as hotels, restaurants, transport and tour guides. It is very important for our country. [3] tourism, thousands of people find a job. Tourism not only creates jobs [4] also brings foreign currency. Moreover, it [5] our culture abroad.",o:[["refers","says","means to"],["includes","include","including"],["Thanks to","Because","Despite"],["but","and","so"],["promotes","promote","promoting"]]}],
  r:["Définir : <b>X is… / X refers to + verbe-ing</b>.","Expliquer l'importance : <b>thanks to…, it creates…, it provides…, not only… but also…</b>"]},
 {t:"Session 3 · Let's communicate",
  sit:"Pour la Journée mondiale du tourisme, votre classe est invitée à une conférence organisée par une ambassade. Vous présentez la situation de l'industrie du tourisme dans votre pays : dites ce qu'est l'industrie du tourisme, citez quelques éléments de cette industrie dans votre pays et expliquez son importance.",
  d:["Host|Good morning, everybody, and welcome to this World Tourism Day conference.","Student|Thank you. Today, I would like to present the tourism industry in my country.","Host|Please go ahead. First, what is the tourism industry?","Student|The tourism industry refers to all the businesses that provide services to tourists.","Host|What does it include in your country?","Student|It includes hotels, beach resorts, national parks, restaurants, travel agencies and tour guides.","Host|Why is it important?","Student|Thanks to tourism, thousands of young people have a job. It also brings foreign currency and promotes our culture.","Host|Thank you very much. That was excellent!"],
  p:[{k:'trou',c:"Complétez la présentation.",t:"Ladies and gentlemen, good morning. I would like to [1] the tourism industry of my country. The tourism industry [2] all the businesses that provide services to tourists. In my country, it includes beautiful beach [3], national parks, hotels and travel [4]. This industry is very important. Thanks to it, many people [5] a job, and the government earns foreign currency. So, come and visit us!",o:[["present","presenting","presents"],["refers to","refers","refer at"],["resorts","resort","resorting"],["agencies","agency","agents of"],["have","has","having"]]}],
  dire:["The tourism industry refers to all the businesses that provide services to tourists. In my country, it includes hotels, beach resorts, national parks and tour guides. It is important because it creates jobs and brings foreign currency. Come and visit us!","",[["définir l'industrie du tourisme","refers to|tourism industry|tourism is|industry is"],["citer des éléments","hotel|hotels|resort|resorts|park|parks|guide|guides|restaurant|restaurants|agency|agencies|beach|beaches"],["expliquer l'importance","important|job|jobs|money|currency|thanks to|create|creates|bring|brings"],["inviter les visiteurs","come|visit|welcome|discover"]]],
  r:["Je sais <b>présenter l'industrie du tourisme</b> de mon pays : définition, éléments, importance.","Je sais utiliser <b>refers to, includes, thanks to, not only… but also</b>."]}
 ]});

/* ---------- Lesson 2 · LISTENING ---------- */
C('1ere_u1_l2',{t:"The impacts of tourism",fr:"Les effets du tourisme",skill:'LISTENING',
 ctx:"Pour la Journée mondiale du tourisme, les élèves de 1ère assistent à une émission de radio sur les effets du tourisme. Ils prennent des notes pour ensuite écrire un court paragraphe sur le tourisme dans leur région.",
 voc:"Les effets économiques, sociaux, culturels et environnementaux du tourisme",
 fonc:["Comprendre l'idée générale et des détails d'un document audio","Classer des informations (effets positifs et négatifs)","Exprimer des avantages et des inconvénients (on the one hand… on the other hand…)"],
 dico:["impact|effet, impact|imm-pakt","economy|l'économie|i-ko-no-mi","income|les revenus|inn-keum","pollution|la pollution|po-lou-cheunn","crowd|la foule|kraoud","waste|les déchets|wéïst","benefit|un avantage|bè-nè-fit","drawback|un inconvénient|dro-bak"],
 lex:{cats:[
   ["Les effets économiques",["to create jobs|créer des emplois","income|les revenus","the GDP (Gross Domestic Product)|le PIB","foreign currency|les devises","to boost the economy|stimuler l'économie","prices go up|les prix augmentent","seasonal jobs|des emplois saisonniers"]],
   ["Les effets socioculturels",["cultural exchange|l'échange culturel","local customs|les coutumes locales","traditions|les traditions","to lose one's identity|perdre son identité","crime|la délinquance","overcrowding|la surpopulation (des lieux)"]],
   ["Les effets sur l'environnement",["pollution|la pollution","waste|les déchets","litter|les ordures (par terre)","to damage|endommager","to protect|protéger","wildlife|la faune sauvage","natural resources|les ressources naturelles"]],
   ["Les effets sur la santé",["diseases|les maladies","to spread|se propager","a pandemic|une pandémie","health risks|des risques pour la santé"]]],
  expr:["On the one hand,…|D'un côté,…","On the other hand,…|D'un autre côté,…","The main advantage is…|Le principal avantage est…","The main drawback is…|Le principal inconvénient est…","Tourism has both good and bad effects.|Le tourisme a des effets à la fois bons et mauvais.","According to the speaker,…|Selon l'intervenant,…"],
  phr:["Tourism supports millions of jobs around the world.|Le tourisme fait vivre des millions d'emplois dans le monde.","On the other hand, some tourists leave litter on the beaches.|D'un autre côté, certains touristes laissent des déchets sur les plages.","Cultural exchange helps people understand each other.|L'échange culturel aide les gens à se comprendre.","Diseases can spread quickly when people travel.|Les maladies peuvent se propager vite quand les gens voyagent."],
  gram:[["Opposer deux idées : on the one hand… on the other hand…","On the one hand, tourism creates jobs. On the other hand, it pollutes.","D'un côté, le tourisme crée des emplois. De l'autre, il pollue."],["Concession : although / even though + phrase","Although tourism brings money, it damages nature.","Bien que le tourisme rapporte de l'argent, il abîme la nature."],["Cause : because of + nom","Prices go up because of tourists.","Les prix augmentent à cause des touristes."]],
  prat:["Traduisez : Le tourisme a des effets positifs et négatifs.|Tourism has positive and negative effects.","Traduisez : Bien que le tourisme crée des emplois, il pollue.|Although tourism creates jobs, it pollutes.","Donnez le mot anglais : les déchets|waste","Donnez le mot anglais : un inconvénient|a drawback"]},
 ses:[
 {t:"Session 1 · Before listening",
  v:["💼|jobs|les emplois|djobz","💵|income|les revenus|inn-keum","🤝|cultural exchange|l'échange culturel|keul-tcheu-reul iks-tchéïndj","🗑️|litter|les ordures|li-teur","🏭|pollution|la pollution|po-lou-cheunn","👥|overcrowding|la surpopulation|o-veur-kraou-ding","🦠|a disease|une maladie|eu di-ziz","🌿|wildlife|la faune sauvage|waïld-laïf"],
  s:["👍|Tourism brings money to a country.|Le tourisme apporte de l'argent à un pays.|tou-ri-zeum bringz meu-ni tou eu keunn-tri","👎|Tourism can damage the environment.|Le tourisme peut abîmer l'environnement.|tou-ri-zeum kann da-midj zi inn-vaï-reunn-meunt","⚖️|On the one hand… On the other hand…|D'un côté… De l'autre…|onn ze wann hannd… onn zi eu-zeur hannd"],
  p:[{k:'qcm',c:"Lisez cette citation : « Tourism is one of the biggest industries in the world. » Répondez.",items:[["What does the quotation mean?","Tourism is a very important economic activity.","Tourism is a small activity.","Nobody travels any more."],["Which sector is NOT part of tourism?","mining","hotels","transport"]]},
     {k:'qcm',c:"Effet positif ou négatif ?",items:[["Tourism creates jobs for young people.","positive","negative"],["Tourists leave litter on the beach.","negative","positive"],["Visitors discover local traditions.","positive","negative"],["Prices go up in tourist areas.","negative","positive"],["Diseases can spread faster.","negative","positive"]]}],
  r:["Avant d'écouter : je réfléchis au thème et je prévois le vocabulaire (<b>jobs, income, pollution, litter, cultural exchange</b>)."]},
 {t:"Session 2 · Let's listen",
  ec:["Travel Matters — Radio programme","Écoutez l'émission une première fois pour l'idée générale, puis une deuxième fois pour répondre aux questions. Vous pouvez afficher le texte après l'écoute.",[
   "Presenter|Good evening and welcome to Travel Matters. My guest tonight is Dr Rachel Moore, an expert in tourism. Doctor, how important is tourism today?",
   "Dr Moore|It is huge. Tourism is one of the largest economic sectors in the world. It supports about one job in ten, and in some small island countries it represents more than a quarter of their wealth.",
   "Presenter|So the economic impact is positive.",
   "Dr Moore|Mostly, yes. Hotels, restaurants, taxi drivers and craftsmen all earn money. But there is a problem: in busy tourist areas, prices go up, and local families sometimes cannot afford to live there any more.",
   "Presenter|What about culture?",
   "Dr Moore|Tourism encourages cultural exchange. Visitors discover new traditions, and local people are proud to show their heritage. However, some places change their customs just to please tourists, and they slowly lose their identity.",
   "Presenter|And the environment?",
   "Dr Moore|That is the biggest worry. Planes produce pollution, tourists leave litter on beaches, and crowds damage fragile places like coral reefs. Finally, there is health: during a pandemic, travellers can spread diseases very quickly.",
   "Presenter|So, what is the solution?",
   "Dr Moore|Responsible tourism. We must travel, but we must respect nature and local people.",
   "Presenter|Thank you, Dr Moore."]],
  p:[{k:'qcm',c:"A · Écoutez et choisissez l'idée générale.",items:[["The programme is mainly about…","the positive and negative impacts of tourism","the history of planes","how to become a tour guide"]]},
     {k:'qcm',c:"B · Écoutez encore : vrai ou faux ?",items:[["Tourism is one of the largest economic sectors in the world.","True","False"],["Tourism supports about one job in a hundred.","False","True"],["In some small island countries, tourism represents more than a quarter of their wealth.","True","False"],["In busy tourist areas, prices go down.","False","True"],["According to Dr Moore, the environment is the biggest worry.","True","False"]]},
     {k:'qcm',c:"C · Classez chaque effet entendu.",items:[["Craftsmen and taxi drivers earn money.","economic impact","environmental impact","health impact"],["Visitors discover new traditions.","socio-cultural impact","economic impact","health impact"],["Crowds damage coral reefs.","environmental impact","socio-cultural impact","economic impact"],["Travellers can spread diseases.","health impact","economic impact","socio-cultural impact"]]}],
  m:[{k:'trou',c:"Complétez le résumé de l'émission.",t:"Tourism is one of the largest [1] sectors in the world. It supports about one [2] in ten. It encourages cultural [3], but some places lose their [4]. Tourists also leave [5] on beaches. The solution is [6] tourism.",o:[["economic","economy","economist"],["job","jobs","work"],["exchange","exchanges","changing"],["identity","identities","idea"],["litter","litters","letters"],["responsible","responsibility","irresponsible"]]}],
  r:["Écoute : d'abord l'<b>idée générale</b>, puis les <b>détails</b>.","Quatre types d'effets : <b>economic, socio-cultural, environmental, health</b>."]},
 {t:"Session 3 · After listening",
  sit:"Après une conférence sur le tourisme, on vous demande d'écrire puis de présenter un court paragraphe : citez quelques attractions touristiques de votre région, donnez des effets positifs du tourisme et des effets négatifs s'il y en a.",
  tab:["Avantages et inconvénients",["Fonction","Mots utiles","Exemple"],[["Présenter un avantage","The main advantage is… / On the one hand,…","On the one hand, tourism creates jobs."],["Présenter un inconvénient","The main drawback is… / On the other hand,…","On the other hand, it produces a lot of waste."],["Nuancer","Although… / However,…","Although tourism brings money, prices go up."],["Conclure","To conclude, / All in all,…","All in all, we need responsible tourism."]]],
  p:[{k:'qcm',c:"Choisissez le bon mot de liaison.",items:[["… tourism brings money, it damages the environment.","Although","Because","So"],["On the one hand, it creates jobs. On the other …, it pollutes.","hand","side","way"],["Prices go up … tourists.","because of","because","although"],["…, we need responsible tourism.","All in all","Although","Because of"]]}],
  dire:["In my region, there are beautiful beaches and a national park. On the one hand, tourism creates jobs and brings money. On the other hand, some tourists leave litter and prices go up. All in all, we need responsible tourism.","",[["citer des attractions","beach|beaches|park|parks|museum|museums|lake|lakes|mountain|mountains|hotel|hotels|attraction|attractions|waterfall"],["donner un effet positif","job|jobs|money|income|exchange|culture|positive|advantage"],["donner un effet négatif","litter|pollution|waste|prices|damage|negative|drawback|crowd|crowds|disease"],["utiliser un mot de liaison","on the one hand|on the other hand|although|however|all in all|to conclude"]]],
  r:["Je sais <b>présenter les effets positifs et négatifs</b> du tourisme.","Je sais utiliser <b>on the one hand… on the other hand…, although, all in all</b>."]}
 ]});

/* ---------- Lesson 3 · READING 1 ---------- */
C('1ere_u1_l3',{t:"Ecotourism",fr:"L'écotourisme",skill:'READING',
 ctx:"Les élèves de 1ère préparent un débat à la radio locale sur la protection de l'environnement. Ils lisent un texte sur l'écotourisme pour réunir des arguments.",
 voc:"L'écotourisme et la protection de l'environnement",
 fonc:["Associer des paragraphes à leurs titres","Trouver des synonymes dans un texte","Justifier une réponse vrai / faux par le texte","Donner des conseils (should / shouldn't)"],
 dico:["ecotourism|l'écotourisme|i-ko-tou-ri-zeum","environment|l'environnement|inn-vaï-reunn-meunt","wildlife|la faune sauvage|waïld-laïf","to preserve|préserver|tou pri-zeurv","litter|les déchets (par terre)|li-teur","paradox|un paradoxe|pa-ra-doks","community|une communauté|ko-miou-ni-ti","aim|un but|éïm"],
 lex:{cats:[
   ["L'écotourisme",["ecotourism|l'écotourisme","an eco-lodge|un écolodge (hébergement écologique)","a nature trail|un sentier de découverte","endangered species|les espèces menacées","a protected area|une zone protégée","sustainable|durable","responsible|responsable"]],
   ["Protéger la nature",["to preserve|préserver","to protect|protéger","to reduce|réduire","to minimise|réduire au minimum","to respect|respecter","to recycle|recycler","to save energy|économiser l'énergie"]],
   ["Les problèmes",["litter|les déchets","damage|les dégâts","to destroy|détruire","a contradiction|une contradiction","a paradox|un paradoxe","infrastructure|les infrastructures (routes, aéroports)"]],
   ["Les populations locales",["local people|la population locale","a local community|une communauté locale","to benefit from|tirer profit de","to be consulted|être consulté","customs and traditions|les coutumes et les traditions"]]],
  expr:["The main aim of… is to…|Le but principal de… est de…","According to the text,…|Selon le texte,…","The text says that…|Le texte dit que…","As long as…|Tant que…, à condition que…","Tourists should…|Les touristes devraient…","Tourists shouldn't…|Les touristes ne devraient pas…"],
  phr:["The main aim of ecotourism is to protect nature.|Le but principal de l'écotourisme est de protéger la nature.","Tourists shouldn't drop litter.|Les touristes ne devraient pas jeter de déchets.","Local people should benefit from tourism.|La population locale devrait profiter du tourisme.","As long as tourists respect nature, tourism can be good.|Tant que les touristes respectent la nature, le tourisme peut être bon."],
  gram:[["Conseil : should + verbe","Tourists should stay on the paths.","Les touristes devraient rester sur les sentiers."],["Conseil négatif : shouldn't + verbe","They shouldn't feed the animals.","Ils ne devraient pas nourrir les animaux."],["Condition : as long as + présent","As long as we respect nature, we can travel.","Tant que nous respectons la nature, nous pouvons voyager."]],
  prat:["Traduisez : Les touristes ne devraient pas déranger les animaux.|Tourists shouldn't disturb the animals.","Traduisez : Le but de l'écotourisme est de protéger la nature.|The aim of ecotourism is to protect nature.","Donnez le mot anglais : préserver|to preserve","Donnez le mot anglais : la faune sauvage|wildlife"]},
 ses:[
 {t:"Session 1 · Before reading et lecture du texte",
  v:["🌱|ecotourism|l'écotourisme|i-ko-tou-ri-zeum","🛡️|to preserve|préserver|tou pri-zeurv","🐢|endangered species|les espèces menacées|inn-déïnn-djeurd spi-chiz","🛖|an eco-lodge|un écolodge|eunn i-ko lodj","🥾|a nature trail|un sentier de découverte|eu néï-tcheur tréïl","🗑️|litter|les déchets|li-teur","🏘️|a local community|une communauté locale|eu lo-keul ko-miou-ni-ti","❓|a paradox|un paradoxe|eu pa-ra-doks"],
  s:["🎯|The main aim of ecotourism is to protect nature.|Le but principal de l'écotourisme est de protéger la nature.|ze méïnn éïm ov i-ko-tou-ri-zeum iz tou pro-tèkt néï-tcheur","🤔|How can we travel without damaging nature?|Comment voyager sans abîmer la nature ?|haou kann wi tra-veul wi-zaout da-mi-djing néï-tcheur"],
  txt:["Travelling without leaving a mark",[
   "1. Every trip has an effect on the places we visit. Sometimes this effect is good: a new hotel creates jobs. But very often it is bad. When thousands of visitors walk on the same beach every day, they leave plastic bottles, frighten the birds and destroy the plants. So the big question is: how can we keep travelling without harming the planet?",
   "2. Ecotourism is one answer. Its main aim is to reduce the damage that tourism causes to nature and to local people. Eco-travellers are encouraged to think before they act: where will I sleep, what will I eat, how will my visit change this place?",
   "3. In practice, ecotourism follows a few simple rules. Visitors should stay on the paths, take their rubbish home and never feed or disturb wild animals. They should buy food and souvenirs from local producers and respect local customs.",
   "4. However, some critics say that ecotourism is a paradox. To welcome more eco-tourists, a region needs roads, airports and lodges, and building them can damage the very nature that visitors come to see.",
   "5. The answer to this problem is balance. As long as local communities are consulted and benefit from the money, and as long as the number of visitors is limited, ecotourism can really help. It is not perfect, but it is better than mass tourism.",
   "6. Today, ecotourism is growing fast. From the forests of Canada to the Great Barrier Reef in Australia, more and more travellers choose holidays that protect wildlife instead of destroying it."],
   "Texte écrit par Winners' English Center. Touchez un paragraphe pour l'écouter."],
  p:[{k:'qcm',c:"A · Associez chaque paragraphe à son titre.",items:[["Paragraph 1","The impact of tourism on visited places","The practices of ecotourism","The expansion of ecotourism"],["Paragraph 2","The main objective of ecotourism","The paradox of ecotourism","Balance is the answer"],["Paragraph 3","The practices of ecotourism","The main objective of ecotourism","The expansion of ecotourism"],["Paragraph 4","The paradox of ecotourism","The practices of ecotourism","The impact of tourism on visited places"],["Paragraph 5","Balance is the answer","The paradox of ecotourism","The main objective of ecotourism"],["Paragraph 6","The expansion of ecotourism","Balance is the answer","The practices of ecotourism"]]}],
  r:["Associer paragraphes et titres : je cherche l'<b>idée principale</b> de chaque paragraphe (souvent la 1re phrase)."]},
 {t:"Session 2 · Vocabulaire et compréhension",
  p:[{k:'mot',c:"A · Trouvez dans le texte un synonyme (en MAJUSCULES). Le paragraphe est indiqué. Exemple : effect (§1) → IMPACT",items:[["scare (§1)","FRIGHTEN"],["goal (§2)","AIM"],["trash, waste (§3)","RUBBISH"],["contradiction (§4)","PARADOX"],["equilibrium (§5)","BALANCE"],["animals living in nature (§6)","WILDLIFE"]]},
     {k:'qcm',c:"B · Vrai ou faux ? Justifiez avec le texte.",items:[["Tourism always has a good effect on visited places.","False — « very often it is bad »","True — « this effect is good »"],["Ecotourism wants to reduce damage to nature and local people.","True — « its main aim is to reduce the damage »","False — « it is a paradox »"],["Eco-tourists may feed the wild animals.","False — « never feed or disturb wild animals »","True — « buy food from local producers »"],["Building roads for ecotourism can damage nature.","True — « building them can damage the very nature »","False — « it is better than mass tourism »"],["Ecotourism is becoming less popular.","False — « ecotourism is growing fast »","True — « it is not perfect »"]]},
     {k:'qcm',c:"C · Répondez aux questions.",items:[["What may happen when many tourists visit the same beach?","They leave rubbish and destroy plants.","They plant trees.","They build schools."],["Why do some critics call ecotourism a paradox?","Its infrastructure can damage nature.","It is too cheap.","Nobody likes nature."],["When can ecotourism really help?","When local people benefit and visitors are limited.","When there are many airports.","When tourists feed animals."]]}],
  r:["Justifier une réponse : je cite une <b>courte phrase du texte</b> entre guillemets."]},
 {t:"Session 3 · After reading : donner des conseils",
  sit:"Vous participez à un débat à la radio locale sur l'importance de l'écotourisme dans votre région. Avec votre camarade, dites ce qu'est l'écotourisme, citez des comportements que les touristes devraient avoir pour protéger l'environnement, et expliquez les effets possibles de l'écotourisme sur la nature et la population locale.",
  tab:["Donner des conseils : should / shouldn't",["Forme","Structure","Exemple"],[["Affirmative","sujet + should + verbe","Tourists should respect local customs."],["Négative","sujet + shouldn't + verbe","They shouldn't drop litter."],["Question","Should + sujet + verbe ?","Should we feed the monkeys? — No, we shouldn't."]],"<b>should</b> ne prend jamais de -s : <b>he should</b> (pas he shoulds)."],
  p:[{k:'qcm',c:"Should ou shouldn't ?",items:[["Tourists … drop litter on the beach.","shouldn't","should"],["Visitors … stay on the paths.","should","shouldn't"],["We … disturb wild animals.","shouldn't","should"],["Travellers … buy souvenirs from local producers.","should","shouldn't"],["Eco-tourists … waste water and energy.","shouldn't","should"]]}],
  dire:["Ecotourism is a kind of tourism that protects nature and helps local people. Tourists should stay on the paths and take their rubbish home. They shouldn't feed wild animals. As long as local people benefit, ecotourism can be very positive.","",[["définir l'écotourisme","ecotourism is|protect|protects|nature|environment"],["donner un conseil positif","should stay|should respect|should take|should buy|should protect|should"],["donner un conseil négatif","shouldn't|should not"],["parler des effets","local people|community|benefit|job|jobs|money|damage|wildlife"]]],
  r:["Je sais <b>définir l'écotourisme</b> et donner des <b>conseils</b> avec <b>should / shouldn't</b>.","Je sais utiliser <b>as long as</b> pour poser une condition."]}
 ]});

/* ---------- Lesson 4 · READING 2 ---------- */
C('1ere_u1_l4',{t:"On safari",fr:"En safari",skill:'READING',
 ctx:"Le club d'anglais de votre lycée a gagné un concours : un voyage en safari dans un grand parc national. Avant le départ, les élèves lisent un texte sur les safaris pour bien se préparer.",
 voc:"Les safaris, les animaux sauvages et les parcs naturels",
 fonc:["Choisir le meilleur titre d'un texte","Associer des mots du texte à leurs synonymes","Répondre à des questions par des réponses courtes","Écrire un paragraphe pour planifier un voyage"],
 dico:["safari|un safari|sa-fa-ri","habitat|le milieu naturel|ha-bi-tat","game reserve|une réserve animalière|guéïm ri-zeurv","wildlife|la faune sauvage|waïld-laïf","to roam|errer librement|tou rom","hiking|la randonnée|haï-king","picturesque|pittoresque|pik-tcheu-rèsk","binoculars|des jumelles|bi-no-kiou-leurz"],
 lex:{cats:[
   ["Les types de safaris",["a game drive|un safari en véhicule","a walking safari|un safari à pied","a hiking safari|un safari randonnée","a boat safari|un safari en bateau","a photo safari|un safari photo","a private tour|une visite privée"]],
   ["Les animaux sauvages",["a lion|un lion","an elephant|un éléphant","a giraffe|une girafe","a zebra|un zèbre","a buffalo|un buffle","a cheetah|un guépard","a herd|un troupeau","a pride of lions|une troupe de lions"]],
   ["Le parc et le matériel",["a national park|un parc national","a game reserve|une réserve animalière","a ranger|un garde forestier","a jeep with a pop-up roof|une jeep à toit ouvrant","binoculars|des jumelles","a camp|un campement","a scout|un éclaireur"]],
   ["Les actions",["to spot|repérer","to observe|observer","to roam|errer librement","to hang out|traîner, passer du temps","to take photos|prendre des photos","to combine|combiner"]]],
  expr:["The best title is… because…|Le meilleur titre est… parce que…","Unlike a zoo,…|Contrairement à un zoo,…","There is no set place to…|Il n'y a pas d'endroit fixe pour…","It is worth visiting.|Cela vaut la peine d'être visité.","I would like to…|J'aimerais…","I expect to see…|Je m'attends à voir…"],
  phr:["A safari is a trip to observe animals in their natural habitat.|Un safari est un voyage pour observer les animaux dans leur milieu naturel.","Unlike a zoo, the animals roam freely.|Contrairement à un zoo, les animaux se déplacent librement.","I would like to go on a walking safari.|J'aimerais faire un safari à pied.","We will need binoculars to spot the animals.|Nous aurons besoin de jumelles pour repérer les animaux."],
  gram:[["Souhait : I would like to + verbe","I would like to see a lion.","J'aimerais voir un lion."],["Futur : will + verbe","We will leave at six in the morning.","Nous partirons à six heures du matin."],["Comparer : unlike + nom","Unlike a zoo, a park is huge.","Contrairement à un zoo, un parc est immense."]],
  prat:["Traduisez : J'aimerais faire un safari photo.|I would like to go on a photo safari.","Traduisez : Nous observerons les animaux.|We will observe the animals.","Donnez le mot anglais : des jumelles|binoculars","Donnez le mot anglais : repérer|to spot"]},
 ses:[
 {t:"Session 1 · Before reading et lecture du texte",
  v:["🦁|a lion|un lion|eu laï-eunn","🐘|an elephant|un éléphant|eunn è-li-feunt","🦒|a giraffe|une girafe|eu dji-raf","🦓|a zebra|un zèbre|eu zi-bra","🚙|a game drive|un safari en véhicule|eu guéïm draïv","🥾|a walking safari|un safari à pied|eu wo-king sa-fa-ri","🔭|binoculars|des jumelles|bi-no-kiou-leurz","🧑‍✈️|a ranger|un garde forestier|eu réïnn-djeur"],
  s:["🌍|A safari is a trip to observe animals in their natural habitat.|Un safari est un voyage pour observer les animaux dans leur milieu naturel.|eu sa-fa-ri iz eu trip tou ob-zeurv a-ni-meulz inn zèr na-tcheu-reul ha-bi-tat","📸|I would like to take photos of elephants.|J'aimerais prendre des photos d'éléphants.|aï woud laïk tou téïk fo-toz ov è-li-feunts"],
  txt:["My first safari",[
   "A safari is a trip that people take to observe wild animals in their natural habitat. These habitats are usually huge national parks or game reserves, where lions, elephants, giraffes and zebras live and hunt freely. Nobody owns them: they roam wherever they like.",
   "There are different kinds of safaris. The most popular is the game drive. You ride in a jeep with a pop-up roof, and a qualified guide drives you around the park for several hours. Whenever he spots an animal, he stops so that you can take photos through the roof.",
   "A walking safari is more exciting. You explore the park on foot with a guide and an armed ranger. You move slowly and quietly, and you notice small things that you never see from a car: footprints, birds' nests and insects.",
   "Hiking safaris are for sporty travellers. You climb hills and mountains, sleep in a camp and enjoy wonderful views of the plains below.",
   "Last summer, Emily Parker, a student from Manchester, went on her first safari. « On the first morning, we waited for an hour, and then a pride of lions walked past our jeep, » she says. « Unlike in a zoo, there is no fixed place to see the animals. You need patience, good binoculars and a good guide. It was the best experience of my life. »"],
   "Texte écrit par Winners' English Center. Touchez un paragraphe pour l'écouter."],
  p:[{k:'qcm',c:"A · Choisissez le meilleur titre pour le texte.",items:[["The best title is…","Discovering the different kinds of safaris","The history of zoos","How to become a ranger"]]},
     {k:'qcm',c:"B · Qu'est-ce qu'un safari ?",items:[["A safari is…","a trip to observe wild animals in their natural habitat","a visit to a zoo","a sport in the mountains"]]}],
  r:["Choisir le meilleur titre : il doit résumer <b>tout</b> le texte, pas seulement un paragraphe."]},
 {t:"Session 2 · Vocabulaire et compréhension",
  p:[{k:'qcm',c:"A · Trouvez le synonyme du mot tiré du texte.",items:[["habitat (§1)","home, environment","journey","habit"],["roam (§1)","wander","sleep","hunt"],["spots (§2)","notices, sees","paints","stops"],["qualified (§2)","trained, competent","young","rich"],["quietly (§3)","silently","quickly","loudly"],["plains (§4)","flat lands","planes","mountains"]]},
     {k:'qcm',c:"B · Répondez aux questions (réponses courtes).",items:[["Where do safari animals live?","in national parks and game reserves","in zoos","in farms"],["Do the animals have owners?","No, they don't.","Yes, they do."],["How do you take photos during a game drive?","through the pop-up roof","from a helicopter","from the hotel"],["Who goes with you on a walking safari?","a guide and an armed ranger","only your friends","nobody"],["Which safari is for sporty travellers?","the hiking safari","the game drive","the boat safari"],["According to Emily, what do you need on a safari?","patience, good binoculars and a good guide","a lot of money","a car and a map"]]}],
  m:[{k:'trou',c:"Complétez le résumé.",t:"A safari is a trip to [1] wild animals in their natural [2]. The most popular kind is the game [3]. On a walking safari, you explore the park on [4] with a guide and a [5]. Unlike a zoo, there is no fixed place to see the animals, so you need [6].",o:[["observe","hunt","buy"],["habitat","habit","house"],["drive","ride","walk"],["foot","feet","car"],["ranger","hunter","driver"],["patience","money","luck"]]}],
  r:["Synonymes : <b>roam = wander, spot = notice, habitat = home</b>.","Réponses courtes : <b>No, they don't. / Yes, they do.</b>"]},
 {t:"Session 3 · After reading : planifier un safari",
  sit:"Avant votre safari dans un grand parc national, l'organisateur vous demande d'écrire un paragraphe de neuf lignes pour préparer le voyage : dites quel(s) type(s) de safari vous préférez, quelles zones vous aimeriez visiter et quelles activités vous comptez faire.",
  w:{consigne:"Écrivez un paragraphe de 70 à 100 mots : « Planning my safari ».",min:70,max:100,
   etapes:["Commencez par : I would like to go on…","Dites quel type de safari vous préférez et pourquoi.","Citez les zones ou les paysages que vous aimeriez voir (plains, river, hills…).","Donnez 2 ou 3 activités (take photos, observe elephants, sleep in a camp…).","Utilisez « will » pour parler du programme.","Terminez par ce que vous espérez : I hope… / It will be…"],
   cles:[["dire le type de safari","game drive|walking safari|hiking safari|boat safari|photo safari"],["utiliser would like","would like|i'd like"],["citer des zones","plain|plains|river|hill|hills|mountain|mountains|forest|lake|park"],["donner des activités","take photos|observe|see|watch|sleep|camp|spot|walk"],["utiliser will","will"]],
   modele:"I would like to go on a walking safari because I love nature and I want to see small things, like footprints and birds' nests. First, I would like to visit the plains, where giraffes and zebras live. Then, I will walk to the river to watch the elephants drink. In the evening, we will sleep in a camp and listen to the sounds of the night. I will take a lot of photos with my camera and observe the animals with my binoculars. I hope I will spot a pride of lions. It will be an unforgettable experience!"},
  r:["Je sais <b>planifier un voyage</b> avec <b>I would like to…</b> et <b>will</b>."]}
 ]});

/* ---------- Lesson 5 · WRITING ---------- */
C('1ere_u1_l5',{t:"Writing is a process",fr:"Écrire, c'est un processus",skill:'WRITING',
 ctx:"Les élèves de 1ère participent à un concours d'écriture organisé par une ambassade. On leur demande de montrer qu'ils maîtrisent les étapes de l'écriture en racontant leur dernier voyage.",
 voc:"Les étapes de l'écriture (writing steps) et le récit d'un voyage",
 fonc:["Connaître les 5 étapes de l'écriture","Réviser et corriger un texte (revising / editing)","Raconter un voyage au passé (past simple)"],
 dico:["prewriting|la préparation (avant d'écrire)|pri-raï-ting","drafting|le brouillon|draf-ting","revising|la révision|ri-vaï-zing","editing|la correction|è-di-ting","publishing|la publication|peu-bli-ching","draft|un brouillon|draft","outline|un plan|aout-laïn","paragraph|un paragraphe|pa-ra-graf"],
 lex:{cats:[
   ["Les étapes de l'écriture",["prewriting|la préparation : réfléchir, chercher des idées","drafting|la rédaction du brouillon","revising|la révision : ajouter, enlever, déplacer des idées","editing|la correction : grammaire, orthographe, ponctuation","publishing|la publication : rendre son travail"]],
   ["Les outils de l'écrivain",["brainstorming|le remue-méninges","an outline|un plan","a draft|un brouillon","a topic sentence|une phrase d'introduction","a concluding sentence|une phrase de conclusion","a linking word|un mot de liaison"]],
   ["Raconter un voyage",["last summer|l'été dernier","first|d'abord","then|ensuite","after that|après cela","finally|enfin","it was an amazing experience|ce fut une expérience incroyable"]]],
  expr:["First, I brainstorm ideas.|D'abord, je cherche des idées.","Then, I write a draft.|Ensuite, j'écris un brouillon.","After that, I revise and edit my work.|Après cela, je révise et je corrige mon travail.","Finally, I publish it.|Enfin, je le publie.","Let me tell you about…|Laissez-moi vous parler de…","I will never forget…|Je n'oublierai jamais…"],
  phr:["Prewriting includes thinking, taking notes and making an outline.|La préparation comprend la réflexion, la prise de notes et le plan.","During editing, you fix grammar and spelling mistakes.|Pendant la correction, on corrige les fautes de grammaire et d'orthographe.","Last summer, I went to the seaside with my family.|L'été dernier, je suis allé(e) à la mer avec ma famille.","It was the best holiday of my life.|Ce furent les meilleures vacances de ma vie."],
  gram:[["Past simple des verbes réguliers : verbe + -ed","We visited a national park.","Nous avons visité un parc national."],["Past simple des verbes irréguliers (à apprendre)","go → went, see → saw, take → took","aller, voir, prendre"],["Négation : didn't + verbe","We didn't see any lions.","Nous n'avons vu aucun lion."]],
  prat:["Mettez au passé : I see elephants.|I saw elephants.","Mettez au passé : We go to the beach.|We went to the beach.","Donnez le mot anglais : un brouillon|a draft","Donnez le mot anglais : un plan|an outline"]},
 ses:[
 {t:"Session 1 · Les étapes de l'écriture",
  v:["🧠|prewriting|la préparation|pri-raï-ting","📝|drafting|le brouillon|draf-ting","🔁|revising|la révision|ri-vaï-zing","✏️|editing|la correction|è-di-ting","📢|publishing|la publication|peu-bli-ching","🗂️|an outline|un plan|eunn aout-laïn"],
  s:["1️⃣|First, I brainstorm ideas and make an outline.|D'abord, je cherche des idées et je fais un plan.|feurst, aï brèïnn-storm aï-diaz ènd méïk eunn aout-laïn","2️⃣|Then, I write a draft.|Ensuite, j'écris un brouillon.|zènn, aï raït eu draft","3️⃣|After that, I revise and edit my text.|Après cela, je révise et corrige mon texte.|af-teur zat, aï ri-vaïz ènd è-dit maï tèkst"],
  tab:["Les 5 étapes de l'écriture",["Étape","Ce que l'on fait"],[["1. Prewriting","On réfléchit au sujet, on cherche des idées (brainstorming), on prend des notes et on fait un plan."],["2. Drafting","On transforme les idées en phrases et en paragraphes, sans s'arrêter aux fautes."],["3. Revising","On ajoute, on enlève, on déplace ou on change des idées pour améliorer le contenu."],["4. Editing","On corrige la grammaire, l'orthographe, la ponctuation et la construction des phrases."],["5. Publishing","Le texte est prêt : on le remet au professeur, à la classe, à un journal…"]],"Astuce : <b>revising</b> = le fond (les idées) ; <b>editing</b> = la forme (les fautes)."],
  p:[{k:'qcm',c:"A · Associez chaque étape à sa définition.",items:[["The step where you think, take notes and make an outline","prewriting","publishing","editing"],["The step where you first put ideas into sentences and paragraphs","drafting","revising","prewriting"],["The step where you add, cut or move ideas to improve the content","revising","editing","publishing"],["The step where you fix grammar, spelling and punctuation","editing","drafting","prewriting"],["The step where you share your work with the teacher or the class","publishing","revising","drafting"]]},
     {k:'qcm',c:"B · Remettez les étapes dans l'ordre.",items:[["Step 1","prewriting","drafting","editing"],["Step 2","drafting","publishing","revising"],["Step 3","revising","prewriting","publishing"],["Step 4","editing","drafting","prewriting"],["Step 5","publishing","revising","drafting"]]}],
  r:["Les 5 étapes : <b>prewriting → drafting → revising → editing → publishing</b>."]},
 {t:"Session 2 · Revise and edit",
  txt:["A student's draft (with mistakes)",[
   "Last summer, my family and I goes to a national park in the north of the country. It were our first safari.",
   "On the first day, we wake up at five o'clock and we get into a big jeep. The guide was very kind and he know everything about animals.",
   "We seen elephants, zebras and a lot of birds. my little brother was scared when a lion walk past our car.",
   "It was a wonderful experience. I will never forget it"],
   "Ce brouillon contient des fautes de temps, de conjugaison, de majuscule et de ponctuation. Trouvez-les !"],
  p:[{k:'qcm',c:"Editing : choisissez la phrase correcte.",items:[["Sentence 1","Last summer, my family and I went to a national park.","Last summer, my family and I goes to a national park.","Last summer, my family and I go to a national park."],["Sentence 2","It was our first safari.","It were our first safari.","It is our first safari."],["Sentence 3","On the first day, we woke up at five o'clock.","On the first day, we wake up at five o'clock.","On the first day, we waked up at five o'clock."],["Sentence 4","He knew everything about animals.","He know everything about animals.","He knowed everything about animals."],["Sentence 5","We saw elephants and zebras.","We seen elephants and zebras.","We see elephants and zebras yesterday."],["Sentence 6","My little brother was scared when a lion walked past our car.","my little brother was scared when a lion walk past our car.","My little brother were scared when a lion walk past our car."],["Sentence 7","I will never forget it.","I will never forget it","i will never forget it."]]},
     {k:'mot',c:"Écrivez le past simple (en MAJUSCULES).",items:[["go","WENT"],["see","SAW"],["wake up","WOKE UP"],["know","KNEW"],["take","TOOK"],["walk","WALKED"]]}],
  r:["Editing : je vérifie les <b>temps</b>, les <b>accords</b>, les <b>majuscules</b> et la <b>ponctuation</b>.","Verbes irréguliers : <b>go → went, see → saw, wake → woke, know → knew, take → took</b>."]},
 {t:"Session 3 · Let's write",
  sit:"Vous avez participé à un safari. De retour dans votre pays, l'ambassade organise un concours d'écriture et vous demande une rédaction sur votre safari : dites quand vous y êtes allé(e), citez les activités que vous avez faites et donnez votre impression.",
  w:{consigne:"Écrivez une rédaction de 100 à 130 mots : « My safari ». Suivez les 5 étapes : plan, brouillon, révision, correction.",min:100,max:130,
   etapes:["Prewriting : notez quand, où, avec qui, et 3 activités.","Phrase d'introduction : Last… (summer / year / month), I went on a safari…","Racontez 3 activités au past simple avec first, then, after that, finally.","Utilisez au moins 3 verbes irréguliers (went, saw, took, woke up…).","Donnez votre impression : It was… / I felt… / I will never forget…","Relisez : temps, majuscules, ponctuation."],
   cles:[["dire quand","last summer|last year|last month|last holidays|in august|in july|last"],["raconter des activités au passé","went|saw|took|visited|watched|observed|walked|slept|woke"],["utiliser des mots de liaison","first|then|after that|finally"],["donner votre impression","it was|i felt|amazing|wonderful|exciting|unforgettable|never forget"]],
   modele:"Last summer, I went on a safari with my classmates. It was a prize from our English club competition. First, we arrived at the park in the evening and slept in a small camp near a river. The next morning, we woke up very early and got into a big jeep with a pop-up roof. Then, our guide drove us across the plains. We saw giraffes, zebras and a huge herd of elephants. After that, we went on a walking safari with a ranger, and I took a lot of photos. Finally, just before sunset, a pride of lions walked past our jeep. I felt scared and excited at the same time. It was an amazing experience, and I will never forget it."},
  r:["Je sais <b>écrire une rédaction</b> en suivant les 5 étapes.","Je sais <b>raconter un voyage</b> au <b>past simple</b> avec <b>first, then, after that, finally</b>."]}
 ]});

/* ---------- Lesson 6 · LANGUAGE FOCUS ---------- */
C('1ere_u1_l6',{t:"Language focus : tenses, phrasal verbs and relative pronouns",fr:"Grammaire : present perfect, phrasal verbs et pronoms relatifs",skill:'LANGUAGE FOCUS',
 ctx:"Fin de l'unité 1. Avant le devoir, vous revoyez la grammaire de l'unité : le present perfect simple et continu, les phrasal verbs, les pronoms relatifs et les prépositions.",
 voc:"Les phrasal verbs, les pronoms relatifs et les prépositions de temps et de lieu",
 fonc:["Employer le present perfect simple (action terminée) et continu (action qui dure)","Comprendre et utiliser des phrasal verbs courants","Relier deux phrases avec un pronom relatif (who, which, whose, where…)","Utiliser les prépositions for, since, at, in, on"],
 dico:["phrasal verb|verbe à particule|fréï-zeul veurb","relative pronoun|pronom relatif|rè-la-tiv pro-naoun","since|depuis (date)|sinns","for|depuis, pendant (durée)|for","already|déjà|ol-rè-di","yet|encore, déjà (question)|yèt","recently|récemment|ri-seunt-li","ever|déjà (un jour)|è-veur"],
 lex:{cats:[
   ["Les phrasal verbs de l'unité",["to look after|s'occuper de","to take after|ressembler à (un parent)","to give up|abandonner, arrêter","to set off|partir (en voyage)","to check in|s'enregistrer (hôtel, aéroport)","to call off|annuler","to break into|entrer par effraction","to wipe out|anéantir, faire disparaître","to go out with|sortir avec","to get together|se réunir","to turn down|refuser","to come across|tomber sur, rencontrer par hasard"]],
   ["Les pronoms relatifs",["who|qui (personnes, sujet)","whom|que (personnes, complément)","which|qui, que (choses, animaux)","that|qui, que (personnes, choses)","whose|dont (possession)","where|où (lieu)","when|où, quand (temps)","why|pour laquelle (raison)","what|ce qui, ce que"]],
   ["Les mots du present perfect",["for|depuis, pendant (durée)","since|depuis (point de départ)","already|déjà","yet|pas encore / déjà ?","just|venir de","ever|déjà (un jour)","never|jamais","recently|récemment"]]],
  expr:["Have you ever been on a safari?|Avez-vous déjà fait un safari ?","I have never travelled by plane.|Je n'ai jamais voyagé en avion.","We have been waiting for two hours.|Nous attendons depuis deux heures.","She has just checked in.|Elle vient de s'enregistrer.","This is the guide who showed us the lions.|Voici le guide qui nous a montré les lions.","That is the hotel where we stayed.|C'est l'hôtel où nous avons séjourné."],
  phr:["We have visited three national parks.|Nous avons visité trois parcs nationaux.","They have been travelling since Monday.|Ils voyagent depuis lundi.","The flight was called off because of the storm.|Le vol a été annulé à cause de la tempête.","The tourist whose bag was stolen went to the police.|Le touriste dont le sac a été volé est allé à la police."],
  gram:[["Present perfect simple : have/has + participe passé (action terminée, résultat)","We have visited the park twice.","Nous avons visité le parc deux fois."],["Present perfect continu : have/has been + verbe-ing (action commencée dans le passé qui continue)","We have been visiting the park for a week.","Nous visitons le parc depuis une semaine."],["for + durée / since + point de départ","for two hours / since 2020","depuis deux heures / depuis 2020"],["Pronom relatif who (personnes) / which (choses) / whose (possession) / where (lieu)","The girl who won the prize… / The hotel where we slept…","La fille qui a gagné… / L'hôtel où nous avons dormi…"]],
  prat:["Traduisez : Nous attendons depuis une heure.|We have been waiting for an hour.","Traduisez : Avez-vous déjà visité un parc national ?|Have you ever visited a national park?","Donnez le phrasal verb : annuler|call off","Donnez le phrasal verb : s'occuper de|look after"]},
 ses:[
 {t:"Session 1 · Present perfect simple et continu",
  v:["✅|already|déjà|ol-rè-di","⏳|yet|encore, déjà|yèt","🕐|for|depuis (durée)|for","📅|since|depuis (date)|sinns","🆕|just|venir de|djeust","🌍|ever|déjà (un jour)|è-veur"],
  s:["✅|We have visited the park twice.|Nous avons visité le parc deux fois.|wi hav vi-zi-tid ze park twaïs","⏳|We have been walking for three hours.|Nous marchons depuis trois heures.|wi hav binn wo-king for sri a-ourz","❓|Have you ever seen a lion?|As-tu déjà vu un lion ?|hav you è-veur sinn eu laï-eunn"],
  tab:["Present perfect simple ou continu ?",["Temps","Forme","Emploi","Exemple"],[["Present perfect simple","have / has + participe passé","Action terminée qui a un lien avec le présent (résultat, expérience)","I have visited Canada. / She has lost her passport."],["Present perfect continu","have / has been + verbe-ing","Action commencée dans le passé qui dure encore (on insiste sur la durée)","We have been waiting since 8 o'clock."],["for / since","for + durée ; since + point de départ","Dire depuis combien de temps","for three days / since Monday"]],"Comparez : <b>I have read the guidebook</b> (je l'ai fini) ≠ <b>I have been reading the guidebook</b> (je suis en train, depuis un moment)."],
  p:[{k:'qcm',c:"Choisissez le bon temps.",items:[["The tourists … (wait) for the bus since 7 a.m. They are tired.","have been waiting","have waited","waited"],["I … (never / see) an elephant.","have never seen","have never been seeing","never see"],["She … (lose) her passport. She can't travel.","has lost","has been losing","lose"],["They … (climb) the mountain all morning. They are exhausted.","have been climbing","have climbed","climb"],["… you ever … (travel) by plane?","Have / travelled","Have / been travelling","Did / travelled"],["We have lived in this town … 2015.","since","for","during"],["He has been working as a tour guide … ten years.","for","since","from"]]}],
  m:[{k:'trou',c:"Mettez les verbes au bon temps.",t:"Hi Mum! We [1] (arrive) at the camp two days ago. Since then, we [2] (see) giraffes, zebras and buffaloes. Right now I am tired because we [3] (walk) for four hours! Our guide, Mr Hughes, [4] (work) in this park for twenty years. I [5] (take) more than two hundred photos already!",o:[["arrived","have arrived","have been arriving"],["have seen","saw","see"],["have been walking","walked","walk"],["has been working","worked","is working since"],["have taken","took","have been taking"]]}],
  r:["<b>have/has + participe passé</b> = action terminée (résultat, expérience).","<b>have/has been + -ing</b> = action qui dure. <b>for</b> + durée, <b>since</b> + point de départ."]},
 {t:"Session 2 · Phrasal verbs",
  v:["👶|look after|s'occuper de|louk af-teur","👨‍👦|take after|ressembler à|téïk af-teur","🚭|give up|abandonner|guiv eup","🧳|set off|partir|sèt of","🛎️|check in|s'enregistrer|tchèk inn","❌|call off|annuler|kol of","🔓|break into|entrer par effraction|bréïk inn-tou","💥|wipe out|anéantir|waïp aout"],
  s:["❌|The flight was called off because of the storm.|Le vol a été annulé à cause de la tempête.|ze flaït woz kold of bi-koz ov ze storm","🧳|We set off at dawn.|Nous sommes partis à l'aube.|wi sèt of at donn"],
  tab:["Qu'est-ce qu'un phrasal verb ?",["Phrasal verb","Sens","Exemple"],[["look after","s'occuper de","Rangers look after the animals."],["take after","ressembler à (un parent)","She takes after her mother."],["give up","abandonner","Never give up your dreams."],["set off","partir en voyage","We set off early in the morning."],["check in","s'enregistrer","We checked in at the hotel at noon."],["call off","annuler","The trip was called off."],["break into","entrer par effraction","Thieves broke into our room."],["wipe out","anéantir","Hunting nearly wiped out the rhinos."]],"Un phrasal verb = <b>verbe + particule</b> (up, off, out, after, into…). Le sens est souvent <b>différent</b> du verbe seul : <b>give</b> = donner, <b>give up</b> = abandonner."],
  p:[{k:'qcm',c:"A · Choisissez le bon phrasal verb.",items:[["Tour guides must … tourists during expeditions.","look after","take after","break into"],["Never … until you reach your goals.","give up","set off","check in"],["The match was … because of the rain.","called off","looked after","wiped out"],["Thieves … our hotel room and stole our cameras.","broke into","gave up","took after"],["Poaching has nearly … some species.","wiped out","checked in","set off"],["Emma … her father: she loves travelling too.","takes after","looks after","calls off"]]},
     {k:'qcm',c:"B · Trouvez le synonyme.",items:[["get together","meet, gather","refuse","cancel"],["turn down","refuse","appear","succeed"],["come across","meet by chance","discuss","invent"],["call off","cancel","support","increase"],["put up with","tolerate","invent","result"]]}],
  r:["Phrasal verbs : <b>look after, take after, give up, set off, check in, call off, break into, wipe out</b>."]},
 {t:"Session 3 · Relative pronouns et prépositions",
  s:["🧑|The guide who showed us the lions was very kind.|Le guide qui nous a montré les lions était très gentil.|ze gaïd hou chod euss ze laï-eunnz woz vè-ri kaïnd","🏨|This is the hotel where we stayed.|C'est l'hôtel où nous avons séjourné.|zis iz ze ho-tèl wèr wi stéïd","👜|The tourist whose bag was stolen called the police.|Le touriste dont le sac a été volé a appelé la police.|ze tou-rist houz bag woz sto-leunn kold ze po-lis"],
  tab:["Les pronoms relatifs",["Pronom","Emploi","Exemple"],[["who","personnes (sujet)","The girl who won the prize is my cousin."],["whom","personnes (complément, style soutenu)","The woman whom I met in London was a writer."],["which","choses et animaux","The lion which we saw was huge."],["that","personnes, choses, animaux (à la place de who/which)","The book that I bought is a guidebook."],["whose","possession (dont)","This is the man whose car was stolen."],["where","lieu (où)","That is the beach where we swam."],["when","temps (où, quand)","I remember the day when we arrived."],["why","raison","That is the reason why we left early."],["what","ce qui / ce que","I can't see what you are showing."]],"Attention : <b>whose</b> (dont, possession) ≠ <b>who's</b> (who is)."],
  tab2:["Prépositions de temps et de lieu",["Préposition","Emploi","Exemple"],[["at","heure, lieu précis","at 6 o'clock, at the airport"],["on","jour, date, surface","on Monday, on the beach"],["in","mois, année, saison, lieu fermé ou grand","in July, in 2026, in the park, in Canada"],["by","moyen de transport","by plane, by bus (mais on foot)"]]],
  p:[{k:'qcm',c:"A · Choisissez le bon pronom relatif.",items:[["Can you see the tourist … is taking photos?","who","which","where"],["This is the boy … mother is a pilot.","whose","who","whom"],["That is the office … his father works.","where","which","when"],["The safari … we booked was fantastic.","which","who","whose"],["I remember the day … we saw the lions.","when","where","why"],["She is the guide … I met last year.","whom","whose","where"],["Preserving wildlife is the reason … we promote ecotourism.","why","what","when"]]},
     {k:'qcm',c:"B · Choisissez la bonne préposition.",items:[["Our plane lands … 6 o'clock.","at","on","in"],["We arrived … Monday.","on","in","at"],["They travelled … August.","in","on","at"],["We explored the park … foot.","on","by","in"],["She went to London … plane.","by","on","with"]]}],
  m:[{k:'mot',c:"Complétez avec le bon pronom relatif (en MAJUSCULES).",items:[["The hotel ___ we stayed was near the beach.","WHERE"],["The man ___ passport was lost went to the embassy.","WHOSE"],["The ranger ___ drove our jeep was very funny.","WHO"],["The photos ___ I took are beautiful.","WHICH"]]}],
  r:["Pronoms relatifs : <b>who</b> (personnes), <b>which</b> (choses), <b>whose</b> (dont), <b>where</b> (lieu), <b>when</b> (temps), <b>why</b> (raison).","Prépositions : <b>at</b> 6 o'clock, <b>on</b> Monday, <b>in</b> July, <b>by</b> plane, <b>on</b> foot."]}
 ]});

/* ---------- Unit 1 · REVIEW ---------- */
C('1ere_u1_rev',{t:"Unit 1 summary",fr:"Révision de l'unité 1",skill:'UNIT REVIEW',
 ctx:"Fin de l'unité 1 « Travel and World Tourism ». Révisez tout le vocabulaire et la grammaire de l'unité, puis faites votre auto-évaluation avant le devoir.",
 voc:"Tout le vocabulaire de l'unité 1 (tourism industry, impacts, ecotourism, safari, writing steps, phrasal verbs)",
 fonc:["Réviser le vocabulaire du tourisme","Réviser le present perfect simple et continu","Réviser les phrasal verbs et les pronoms relatifs","S'auto-évaluer : Now, I can…"],
 dico:["review|révision|ri-viou","self-evaluation|auto-évaluation|sèlf i-va-liou-éï-cheunn","achievement|réussite, acquis|a-tchiv-meunt","score|score|skor"],
 lex:{cats:[["Les mots-clés de l'unité",["sightseer|un touriste qui visite les sites","holidaymaker|un vacancier","a holiday resort|une station de vacances","a package tour|un voyage organisé","ecotourism|l'écotourisme","wildlife|la faune sauvage","wilderness|la nature sauvage","an expedition|une expédition","hiking|la randonnée","a guidebook|un guide"]]],
  expr:["Tourism refers to…|Le tourisme désigne…","On the one hand… on the other hand…|D'un côté… de l'autre…","Tourists should / shouldn't…|Les touristes devraient / ne devraient pas…","I would like to…|J'aimerais…"],
  phr:["We have been travelling since Monday.|Nous voyageons depuis lundi.","The guide who showed us the park was very kind.|Le guide qui nous a montré le parc était très gentil."],
  gram:[["Present perfect simple / continu","I have visited… / I have been visiting… for a week.","J'ai visité… / Je visite… depuis une semaine."],["Pronoms relatifs","who / which / whose / where","qui / qui, que / dont / où"]],
  prat:["Donnez le phrasal verb : annuler|call off","Complétez : She has been working here … 2019.|since"]},
 ses:[
 {t:"Session 1 · Vocabulaire de l'unité",
  p:[{k:'qcm',c:"A · Associez chaque mot à son synonyme ou sa définition.",items:[["sightseer","holidaymaker","desert","lodging"],["ecotourism","a type of tourism that aims at preserving wildlife","a book for tourists","a place with many hotels"],["excursion","expedition","nature","climbing"],["wildlife","fauna","desert","hotel"],["wilderness","nature, flora and fauna","a package tour","a guidebook"],["hiking","trekking, climbing","swimming","shopping"],["guidebook","a book providing tourist information","a notebook","a passport"],["tour guide","someone who takes tourists to attractions","a travel agent","a pilot"],["holiday resort","a place where many people go on holiday","a zoo","a school"]]},
     {k:'mot',c:"B · Mots cachés : trouvez le mot du tourisme (en MAJUSCULES).",items:[["S _ F _ R I (voir des animaux sauvages)","SAFARI"],["R E S _ R T (lieu de vacances)","RESORT"],["G U _ D E (personne qui guide)","GUIDE"],["T O U R _ S M","TOURISM"],["E C O T O U R _ S M","ECOTOURISM"],["L O D G _ N G (logement)","LODGING"],["H O L _ D A Y M A K E R","HOLIDAYMAKER"]]}],
  r:["Je révise : <b>sightseer, holidaymaker, resort, package tour, ecotourism, wildlife, wilderness, hiking, guidebook</b>."]},
 {t:"Session 2 · Grammaire de l'unité",
  p:[{k:'qcm',c:"A · Choisissez la bonne forme.",items:[["I … my homework yet.","haven't done","haven't been doing","didn't do yet"],["They … very hard recently. They are tired.","have been studying","have studied","studied"],["How many times … Canada?","have you visited","have you been visiting","did you visiting"],["The baby's face is dirty. What … ?","has he been eating","has he eaten","did he eat"],["You … for two hours already.","have been waiting","have waited","waited"],["She … to visit me soon.","has promised","has been promising","promise"]]},
     {k:'qcm',c:"B · Associez le phrasal verb à son synonyme.",items:[["get together","meet, gather","manage","cancel"],["turn down","refuse","increase","succeed"],["come across","meet by chance","support","discuss"],["make up","invent","refuse","appear"],["put up","increase, raise","cancel","meet"],["back up","support","result","invent"],["go over","discuss, review","appear","refuse"],["get by","manage","succeed","invent"],["turn up","appear","refuse","support"],["call off","cancel","discuss","increase"],["end up","result, finish","invent","appear"]]},
     {k:'qcm',c:"C · Choisissez le bon pronom relatif.",items:[["He is the headmaster … punished the boys.","who","whose","what"],["This is the man … car has been stolen.","whose","who","whom"],["Don't drink the tea … she prepared.","that","where","whose"],["Can you bring me … I bought yesterday?","what","whom","who"],["They saw me … I was crossing the street.","when","where","why"],["Preserving wildlife is the reason … we promote ecotourism.","why","who","when"]]}],
  r:["Je révise le <b>present perfect</b>, les <b>phrasal verbs</b> et les <b>pronoms relatifs</b>."]},
 {t:"Session 3 · Let's self-evaluate",
  tab:["Now, I can… (Oui : 3 / Plus ou moins : 2 / Non : 1)",["Now, I can…","Leçon"],[["talk about the tourism industry","Lesson 1"],["talk about the impacts of tourism","Lesson 2"],["talk about ecotourism and safaris","Lessons 3 et 4"],["go through the writing steps","Lesson 5"],["use the present perfect simple and continuous","Lesson 6"],["use phrasal verbs","Lesson 6"],["use relative pronouns and prepositions","Lesson 6"]],"Donnez-vous une note pour chaque ligne. Si vous avez « Non » quelque part, refaites la leçon correspondante avant le devoir."],
  dire:["Now, I can talk about the tourism industry and the impacts of tourism. I can explain what ecotourism is, and I can describe a safari. I can also use the present perfect, phrasal verbs and relative pronouns.","",[["parler du tourisme","tourism|tourist|tourists|industry|impact|impacts"],["parler de l'écotourisme ou d'un safari","ecotourism|safari|wildlife|nature"],["parler de la grammaire","present perfect|phrasal verb|phrasal verbs|relative pronoun|relative pronouns"],["dire ce que vous savez faire","i can|now"]]],
  r:["Je fais mon <b>auto-évaluation</b> : <b>Now, I can…</b>","Prochaine étape : l'unité 2 « Natural resources »."]}
 ]});

/* ======================= UNIT 2 : NATURAL RESOURCES ======================= */

/* ---------- Lesson 1 · SPEAKING ---------- */
C('1ere_u2_l1',{t:"Our natural resources",fr:"Nos ressources naturelles",skill:'SPEAKING',
 ctx:"Le club Environnement de votre lycée organise une exposition sur les ressources naturelles. Chaque groupe doit présenter à l'oral les ressources de son pays, dire à quoi elles servent et comment les protéger.",
 voc:"Les ressources naturelles renouvelables et non renouvelables",
 fonc:["Nommer et classer les ressources naturelles","Dire à quoi sert une ressource (is used to / is used for)","Exprimer l'obligation et le conseil (must, have to, should)"],
 dico:["resource|une ressource|ri-sors","renewable|renouvelable|ri-niou-a-beul","fossil fuel|un combustible fossile|fo-seul fiou-eul","mineral|un minerai|mi-neu-reul","timber|le bois (d'œuvre)|timm-beur","soil|le sol, la terre|soïl","to deplete|épuiser|tou di-plit","to conserve|préserver, économiser|tou konn-seurv"],
 lex:{cats:[
   ["Les ressources renouvelables",["water|l'eau","sunlight|la lumière du soleil","wind|le vent","forests|les forêts","fertile soil|la terre fertile","fish|les poissons","solar energy|l'énergie solaire"]],
   ["Les ressources non renouvelables",["oil|le pétrole","natural gas|le gaz naturel","coal|le charbon","gold|l'or","diamonds|les diamants","iron|le fer","bauxite|la bauxite","manganese|le manganèse"]],
   ["Les usages",["to produce electricity|produire de l'électricité","to build houses|construire des maisons","to make furniture|fabriquer des meubles","to feed people|nourrir la population","to export|exporter","raw materials|les matières premières"]],
   ["La protection",["to conserve|préserver, économiser","to waste|gaspiller","to deplete|épuiser","to run out of|manquer de, ne plus avoir","to replant trees|replanter des arbres","sustainable use|une utilisation durable"]]],
  expr:["Our country is rich in…|Notre pays est riche en…","X is used to + verbe|X sert à…","X is used for + nom / -ing|X est utilisé pour…","We must protect…|Nous devons protéger…","If we don't…, we will…|Si nous ne… pas, nous…","In short,…|En bref,…"],
  phr:["Our country is rich in gold, oil and timber.|Notre pays est riche en or, en pétrole et en bois.","Water is used to produce electricity.|L'eau sert à produire de l'électricité.","Timber is used for making furniture.|Le bois est utilisé pour fabriquer des meubles.","If we don't replant trees, we will run out of forests.|Si nous ne replantons pas d'arbres, nous n'aurons plus de forêts."],
  gram:[["Usage : be used to + verbe / be used for + nom ou -ing","Oil is used to make fuel. / Oil is used for heating.","Le pétrole sert à fabriquer du carburant. / … pour le chauffage."],["Obligation : must / have to + verbe","We must stop wasting water.","Nous devons arrêter de gaspiller l'eau."],["Conseil : should + verbe","People should turn off the lights.","Les gens devraient éteindre la lumière."]],
  prat:["Traduisez : Notre pays est riche en pétrole.|Our country is rich in oil.","Traduisez : Nous devons préserver nos forêts.|We must conserve our forests.","Donnez le mot anglais : renouvelable|renewable","Donnez le mot anglais : le charbon|coal"]},
 ses:[
 {t:"Session 1 · Lead-in : les ressources naturelles",
  v:["💧|water|l'eau|wo-teur","☀️|sunlight|la lumière du soleil|seunn-laït","🌬️|wind|le vent|winnd","🌳|forests|les forêts|fo-rèsts","🛢️|oil|le pétrole|oïl","⛏️|gold|l'or|gold","⚫|coal|le charbon|kol","🪵|timber|le bois|timm-beur","🐟|fish|les poissons|fich","🌱|fertile soil|la terre fertile|feur-taïl soïl"],
  s:["♻️|Water and wind are renewable resources.|L'eau et le vent sont des ressources renouvelables.|wo-teur ènd winnd ar ri-niou-a-beul ri-sor-siz","⛽|Oil and coal are non-renewable.|Le pétrole et le charbon ne sont pas renouvelables.|oïl ènd kol ar nonn ri-niou-a-beul","🇨🇮|Our country is rich in timber and gold.|Notre pays est riche en bois et en or.|a-our keunn-tri iz ritch inn timm-beur ènd gold"],
  tab:["Renouvelable ou non renouvelable ?",["Type","Définition","Exemples"],[["Renewable resources","Elles se renouvellent naturellement, si on les utilise bien.","water, sunlight, wind, forests, fish"],["Non-renewable resources","Elles existent en quantité limitée : un jour, elles s'épuisent.","oil, natural gas, coal, gold, iron, diamonds"]],"Attention : une forêt est renouvelable… seulement si on replante les arbres !"],
  p:[{k:'qcm',c:"A · Renouvelable ou non renouvelable ?",items:[["sunlight","renewable","non-renewable"],["oil","non-renewable","renewable"],["wind","renewable","non-renewable"],["gold","non-renewable","renewable"],["coal","non-renewable","renewable"],["fish","renewable","non-renewable"]]},
     {k:'qcm',c:"B · Choisissez le bon mot.",items:[["Black rock that we burn to produce energy","coal","gold","timber"],["Wood used to build houses and make furniture","timber","oil","iron"],["A yellow metal used to make jewellery","gold","coal","bauxite"],["A liquid used to make petrol","oil","water","gas"]]}],
  r:["<b>Renewable</b> : water, sunlight, wind, forests. <b>Non-renewable</b> : oil, coal, gas, gold, iron."]},
 {t:"Session 2 · Dire à quoi sert une ressource",
  s:["💡|Water is used to produce electricity.|L'eau sert à produire de l'électricité.|wo-teur iz iouzd tou pro-dious i-lèk-tri-si-ti","🪑|Timber is used for making furniture.|Le bois sert à fabriquer des meubles.|timm-beur iz iouzd for méï-king feur-ni-tcheur","⚠️|We must stop wasting water.|Nous devons arrêter de gaspiller l'eau.|wi meust stop wéïs-ting wo-teur"],
  tab:["Dire à quoi sert une ressource",["Structure","Exemple"],[["be used to + verbe","Coal is used to produce energy."],["be used for + nom","Gold is used for jewellery."],["be used for + verbe-ing","Timber is used for building houses."]],"Ne confondez pas avec <b>I used to</b> + verbe (j'avais l'habitude de)."],
  tab2:["Obligation et conseil",["Modal","Sens","Exemple"],[["must","obligation forte (règle, conviction)","We must protect our forests."],["have to","obligation extérieure","Farmers have to water their crops."],["should","conseil","People should save energy."],["mustn't","interdiction","You mustn't cut young trees."]]],
  p:[{k:'qcm',c:"Choisissez la bonne forme.",items:[["Water is used … electricity.","to produce","for produce","producing to"],["Timber is used for … furniture.","making","make","to making"],["Gold is used … jewellery.","for","to","at"],["We … protect our forests: it is our duty.","must","mustn't","don't have"],["You … cut young trees: it is forbidden.","mustn't","must","should"],["People … turn off the lights when they leave.","should","shouldn't","mustn't"]]}],
  r:["<b>be used to + verbe</b> / <b>be used for + nom ou -ing</b>.","<b>must</b> (obligation), <b>mustn't</b> (interdiction), <b>should</b> (conseil)."]},
 {t:"Session 3 · Let's communicate",
  sit:"Pour l'exposition du club Environnement, vous présentez les ressources naturelles de votre pays : citez-en quelques-unes, dites à quoi elles servent et proposez des gestes pour les protéger.",
  d:["Visitor|Hello! What is your stand about?","Student|Hello! It is about the natural resources of our country.","Visitor|Which resources do you have?","Student|Our country is rich in timber, gold, oil and fertile soil.","Visitor|What are they used for?","Student|Timber is used for building houses, and oil is used to make fuel.","Visitor|How can we protect them?","Student|We must replant trees, and people should stop wasting water and energy."],
  p:[{k:'trou',c:"Complétez la présentation.",t:"Good morning. Our country is rich [1] natural resources. We have forests, gold, oil and fertile soil. Timber is used [2] building houses, and oil is used [3] make fuel. But some resources are [4]: one day, they will run out. So we [5] protect them. For example, we should [6] trees and stop wasting water.",o:[["in","of","with"],["for","to","at"],["to","for","of"],["non-renewable","renewable","endless"],["must","mustn't","can't"],["replant","cut","burn"]]}],
  dire:["Our country is rich in natural resources such as timber, gold and oil. Timber is used for building houses and oil is used to make fuel. We must protect these resources: we should replant trees and stop wasting water.","",[["citer des ressources","timber|gold|oil|water|forest|forests|coal|gas|soil|fish|diamonds|iron"],["dire à quoi elles servent","used to|used for|produce|make|build|building"],["proposer un geste","must|should|replant|protect|stop wasting|save|conserve"]]],
  r:["Je sais <b>présenter les ressources naturelles</b> de mon pays et proposer des gestes pour les protéger."]}
 ]});

/* ---------- Lesson 2 · LISTENING ---------- */
C('1ere_u2_l2',{t:"The effects of resource extraction",fr:"Les effets de l'exploitation des ressources",skill:'LISTENING',
 ctx:"Les élèves de 1ère écoutent un reportage sur l'exploitation des mines et du pétrole. Ils doivent relever les effets positifs et négatifs pour préparer un débat en classe.",
 voc:"L'exploitation minière et pétrolière et ses conséquences",
 fonc:["Comprendre un reportage audio : idée générale et détails","Relever des causes et des conséquences","Exprimer la cause et la conséquence (because of, as a result, lead to)"],
 dico:["extraction|l'extraction, l'exploitation|iks-trak-cheunn","mining|l'exploitation minière|maï-ning","mine|une mine|maïnn","oil well|un puits de pétrole|oïl wèl","deforestation|la déforestation|di-fo-rès-téï-cheunn","to pollute|polluer|tou po-lout","wealth|la richesse|wèlz","displaced|déplacé(e)|dis-pléïst"],
 lex:{cats:[
   ["L'exploitation",["resource extraction|l'exploitation des ressources","a mine|une mine","a miner|un mineur","an oil well|un puits de pétrole","to dig|creuser","a mining company|une société minière","illegal gold mining|l'orpaillage clandestin"]],
   ["Les effets positifs",["wealth|la richesse","jobs|les emplois","taxes|les impôts","roads and schools|les routes et les écoles","economic growth|la croissance économique"]],
   ["Les effets négatifs",["deforestation|la déforestation","water pollution|la pollution de l'eau","land degradation|la dégradation des sols","displaced people|les populations déplacées","health problems|les problèmes de santé","conflicts|les conflits"]]],
  expr:["because of + nom|à cause de","As a result,…|En conséquence,…","It leads to…|Cela mène à…","It causes…|Cela provoque…","The main consequence is…|La principale conséquence est…","That is why…|C'est pourquoi…"],
  phr:["Mining creates jobs but pollutes rivers.|L'exploitation minière crée des emplois mais pollue les rivières.","Because of illegal mining, many forests have disappeared.|À cause de l'orpaillage clandestin, beaucoup de forêts ont disparu.","As a result, the farmers have lost their land.|En conséquence, les agriculteurs ont perdu leurs terres.","Oil spills kill fish and birds.|Les marées noires tuent les poissons et les oiseaux."],
  gram:[["Cause : because + phrase / because of + nom","The river is dirty because of the mine.","La rivière est sale à cause de la mine."],["Conséquence : as a result / so / that is why","The soil is polluted. As a result, nothing grows.","Le sol est pollué. En conséquence, rien ne pousse."],["Verbes de conséquence : lead to / cause / result in","Deforestation leads to floods.","La déforestation entraîne des inondations."]],
  prat:["Traduisez : À cause de la mine, la rivière est polluée.|Because of the mine, the river is polluted.","Traduisez : La déforestation entraîne des inondations.|Deforestation leads to floods.","Donnez le mot anglais : une mine|a mine","Donnez le mot anglais : la richesse|wealth"]},
 ses:[
 {t:"Session 1 · Before listening",
  v:["⛏️|a mine|une mine|eu maïnn","👷|a miner|un mineur|eu maï-neur","🛢️|an oil well|un puits de pétrole|eunn oïl wèl","🪓|deforestation|la déforestation|di-fo-rès-téï-cheunn","☠️|water pollution|la pollution de l'eau|wo-teur po-lou-cheunn","🏚️|displaced people|les populations déplacées|dis-pléïst pi-peul","💰|wealth|la richesse|wèlz","🏫|roads and schools|les routes et les écoles|rodz ènd skoulz"],
  s:["➡️|Deforestation leads to floods.|La déforestation entraîne des inondations.|di-fo-rès-téï-cheunn lidz tou fleudz","⚖️|Mining brings wealth, but it pollutes rivers.|Les mines apportent la richesse, mais polluent les rivières.|maï-ning bringz wèlz, beut it po-louts ri-veurz"],
  p:[{k:'qcm',c:"Effet positif ou négatif de l'exploitation des ressources ?",items:[["Thousands of people find a job in the mine.","positive","negative"],["The river becomes dirty.","negative","positive"],["The company builds a road and a school.","positive","negative"],["Farmers lose their land.","negative","positive"],["The government earns taxes.","positive","negative"]]}],
  r:["Avant d'écouter, je prévois le vocabulaire : <b>mine, oil well, deforestation, pollution, wealth, displaced people</b>."]},
 {t:"Session 2 · Let's listen",
  ec:["Green Report — Radio programme","Écoutez le reportage une première fois pour l'idée générale, puis une deuxième fois pour répondre aux questions.",[
   "Presenter|Welcome to Green Report. Today, we are talking about the extraction of natural resources. With me is Mr David Clarke, an environmental engineer. Mr Clarke, is resource extraction good or bad for a country?",
   "Mr Clarke|Both. On the positive side, mines and oil wells create thousands of jobs. Companies pay taxes, and the government can build roads, hospitals and schools. Many countries owe their economic growth to their minerals.",
   "Presenter|And on the negative side?",
   "Mr Clarke|The list is long. To open a mine, companies cut down large areas of forest, so deforestation increases. Chemicals like mercury are used to separate gold from the soil, and they end up in rivers. As a result, fish die and villagers drink polluted water.",
   "Presenter|What about the local people?",
   "Mr Clarke|Sometimes whole villages are displaced because of a new mine. Farmers lose their land, and young people leave school to work in illegal mines, which is very dangerous.",
   "Presenter|Is there a solution?",
   "Mr Clarke|Yes. Governments must control the companies, the land must be restored after mining, and local communities must receive part of the money.",
   "Presenter|Thank you, Mr Clarke."]],
  p:[{k:'qcm',c:"A · Écoutez et choisissez l'idée générale.",items:[["The report is mainly about…","the positive and negative effects of resource extraction","how to become an engineer","the history of gold"]]},
     {k:'qcm',c:"B · Vrai ou faux ?",items:[["Mr Clarke is an environmental engineer.","True","False"],["According to him, resource extraction is only negative.","False","True"],["Companies pay taxes that can build roads and schools.","True","False"],["Mercury is used to separate gold from the soil.","True","False"],["Illegal mines are safe for young people.","False","True"]]},
     {k:'qcm',c:"C · Cause ou conséquence : complétez.",items:[["Companies cut down forests, so…","deforestation increases","fish grow bigger","taxes go down"],["Mercury ends up in rivers. As a result,…","fish die","farmers get rich","new schools open"],["Villages are displaced because of…","a new mine","a new school","a football match"]]}],
  m:[{k:'trou',c:"Complétez les solutions proposées.",t:"Governments [1] control the companies. The land must be [2] after mining. Local communities must [3] part of the money.",o:[["must","mustn't","can't"],["restored","destroyed","sold"],["receive","pay","lose"]]}],
  r:["Cause : <b>because of + nom</b>. Conséquence : <b>as a result, so, lead to</b>."]},
 {t:"Session 3 · After listening",
  sit:"Un débat est organisé en classe : « L'exploitation des ressources naturelles : une chance ou un danger ? ». Présentez un effet positif, un effet négatif et une solution.",
  p:[{k:'qcm',c:"Choisissez le bon mot de liaison.",items:[["The river is polluted … the gold mine.","because of","because","as a result"],["Forests were cut. …, there are more floods.","As a result","Because of","Although"],["Deforestation … floods.","leads to","leads","is leading of"],["Mining brings money, … it pollutes rivers.","but","because","so that"]]}],
  dire:["On the one hand, resource extraction creates jobs and the government can build schools. On the other hand, it leads to deforestation and water pollution. As a result, fish die and farmers lose their land. The government must control the companies.","",[["donner un effet positif","job|jobs|taxes|money|schools|roads|wealth|growth"],["donner un effet négatif","deforestation|pollution|polluted|displaced|lose their land|health"],["utiliser cause et conséquence","because of|as a result|leads to|lead to|causes|that is why"],["proposer une solution","must|should|control|restore|replant|protect"]]],
  r:["Je sais <b>débattre</b> des effets de l'exploitation des ressources avec des mots de <b>cause et de conséquence</b>."]}
 ]});

/* ---------- Lesson 3 · READING 1 ---------- */
C('1ere_u2_l3',{t:"Climate change and natural disasters",fr:"Le changement climatique et les catastrophes naturelles",skill:'READING',
 ctx:"Après de fortes inondations dans plusieurs villes du monde, votre professeur d'anglais vous donne un article sur le changement climatique. Vous devez le comprendre pour rédiger une affiche de sensibilisation.",
 voc:"Le climat, le réchauffement et les catastrophes naturelles",
 fonc:["Repérer les informations importantes d'un article","Comprendre des causes et des conséquences","Utiliser les noms en -tion formés à partir de verbes"],
 dico:["climate change|le changement climatique|klaï-meut tchéïndj","global warming|le réchauffement climatique|glo-beul wor-ming","greenhouse gas|un gaz à effet de serre|grinn-haous gas","flood|une inondation|fleud","drought|une sécheresse|draout","storm|une tempête|storm","heatwave|une canicule|hit-wéïv","emission|une émission|i-mi-cheunn"],
 lex:{cats:[
   ["Le climat",["climate change|le changement climatique","global warming|le réchauffement climatique","greenhouse gases|les gaz à effet de serre","carbon dioxide (CO2)|le dioxyde de carbone","temperature|la température","sea level|le niveau de la mer","to melt|fondre"]],
   ["Les catastrophes naturelles",["a flood|une inondation","a drought|une sécheresse","a storm|une tempête","a hurricane|un ouragan","a heatwave|une canicule","a wildfire|un feu de forêt","a landslide|un glissement de terrain","an earthquake|un tremblement de terre"]],
   ["Les noms en -tion",["pollute → pollution|polluer → la pollution","protect → protection|protéger → la protection","destroy → destruction|détruire → la destruction","produce → production|produire → la production","reduce → reduction|réduire → la réduction","emit → emission|émettre → l'émission"]]],
  expr:["Scientists warn that…|Les scientifiques avertissent que…","It is getting hotter and hotter.|Il fait de plus en plus chaud.","The main cause of… is…|La cause principale de… est…","It is high time we acted.|Il est grand temps d'agir.","Every little gesture counts.|Chaque petit geste compte."],
  phr:["Greenhouse gases trap heat in the atmosphere.|Les gaz à effet de serre retiennent la chaleur dans l'atmosphère.","Floods and droughts are becoming more frequent.|Les inondations et les sécheresses deviennent plus fréquentes.","The ice is melting and the sea level is rising.|La glace fond et le niveau de la mer monte.","It is high time we reduced our emissions.|Il est grand temps de réduire nos émissions."],
  gram:[["Comparatif de progression : more and more / -er and -er","The summers are hotter and hotter.","Les étés sont de plus en plus chauds."],["Nom en -tion à partir d'un verbe","reduce → reduction, protect → protection","réduire → réduction, protéger → protection"],["It is high time + sujet + prétérit","It is high time we changed our habits.","Il est grand temps que nous changions nos habitudes."]],
  prat:["Donnez le nom : pollute|pollution","Donnez le nom : destroy|destruction","Traduisez : Il fait de plus en plus chaud.|It is getting hotter and hotter.","Donnez le mot anglais : une sécheresse|a drought"]},
 ses:[
 {t:"Session 1 · Before reading et lecture du texte",
  v:["🌡️|global warming|le réchauffement climatique|glo-beul wor-ming","🏭|greenhouse gases|les gaz à effet de serre|grinn-haous ga-siz","🌊|a flood|une inondation|eu fleud","🏜️|a drought|une sécheresse|eu draout","🌀|a hurricane|un ouragan|eu heu-ri-keunn","🔥|a wildfire|un feu de forêt|eu waïld-faï-eur","🧊|to melt|fondre|tou mèlt","📈|sea level|le niveau de la mer|si lè-veul"],
  s:["🔥|It is getting hotter and hotter.|Il fait de plus en plus chaud.|it iz guè-ting ho-teur ènd ho-teur","🌊|Floods are becoming more and more frequent.|Les inondations sont de plus en plus fréquentes.|fleudz ar bi-keu-ming mor ènd mor fri-kweunt"],
  txt:["A warmer planet, a more dangerous world",[
   "1. Our planet is getting warmer. Since the beginning of the industrial era, the average temperature of the Earth has risen by more than one degree. This may seem small, but it is enough to change the climate of the whole world.",
   "2. The main cause is human activity. When we burn coal, oil and gas in factories, power stations and cars, we release greenhouse gases such as carbon dioxide. These gases act like a blanket around the Earth: they trap the heat of the sun. The destruction of forests makes the problem worse, because trees absorb carbon dioxide.",
   "3. The consequences are already visible. Heatwaves are longer, droughts destroy crops, and powerful storms and floods hit many cities. In the polar regions, the ice is melting and the sea level is rising, which threatens islands and coastal towns.",
   "4. Poor countries suffer the most, even though they produce the fewest emissions. When the rain does not come, farmers lose their harvest; when a flood comes, families lose their homes.",
   "5. Scientists say that it is not too late. Governments can invest in solar and wind energy, and citizens can save energy, plant trees and use public transport. Every little gesture counts. It is high time we acted."],
   "Texte écrit par Winners' English Center. Touchez un paragraphe pour l'écouter."],
  p:[{k:'qcm',c:"A · Associez chaque paragraphe à son idée principale.",items:[["Paragraph 1","The Earth is getting warmer","The causes of global warming","Solutions exist"],["Paragraph 2","The causes of global warming","The consequences","Poor countries suffer most"],["Paragraph 3","The visible consequences","The causes","Solutions exist"],["Paragraph 4","Poor countries suffer the most","The Earth is getting warmer","The causes"],["Paragraph 5","Solutions still exist","The consequences","The causes"]]}],
  r:["Je repère l'<b>idée principale</b> de chaque paragraphe."]},
 {t:"Session 2 · Vocabulaire et compréhension",
  p:[{k:'mot',c:"A · Trouvez dans le texte le mot de sens proche (en MAJUSCULES).",items:[["increased, gone up (§1)","RISEN"],["free, let out (§2)","RELEASE"],["keep, hold (§2)","TRAP"],["periods without rain (§3)","DROUGHTS"],["endangers, puts at risk (§3)","THREATENS"],["economise (§5)","SAVE"]]},
     {k:'qcm',c:"B · Vrai ou faux ? Justifiez.",items:[["The Earth's temperature has risen by more than one degree.","True — « has risen by more than one degree »","False — « This may seem small »"],["Trees produce carbon dioxide.","False — « trees absorb carbon dioxide »","True — « The destruction of forests »"],["The sea level is going down.","False — « the sea level is rising »","True — « the ice is melting »"],["Poor countries produce the most emissions.","False — « they produce the fewest emissions »","True — « Poor countries suffer the most »"],["According to scientists, it is too late.","False — « it is not too late »","True — « It is high time »"]]},
     {k:'qcm',c:"C · Formez le nom en -tion.",items:[["pollute","pollution","pollutation","polluting"],["destroy","destruction","destroytion","destroyment"],["protect","protection","protectation","protecting"],["reduce","reduction","reducetion","reducing"],["produce","production","producetion","producement"]]}],
  r:["Noms en -tion : <b>pollution, destruction, protection, reduction, production, emission</b>."]},
 {t:"Session 3 · After reading",
  sit:"Votre classe prépare une affiche et un message radio pour sensibiliser les habitants de votre quartier au changement climatique. Expliquez ce qu'est le réchauffement climatique, donnez ses causes, ses conséquences et deux gestes simples.",
  p:[{k:'qcm',c:"Choisissez la bonne forme.",items:[["Summers are getting … .","hotter and hotter","more hot and more hot","the hottest"],["Storms are becoming … dangerous.","more and more","most and most","much and much"],["It is high time we … our habits.","changed","change","will change"],["The … of forests makes the problem worse.","destruction","destroy","destroying of"]]}],
  dire:["Global warming means that the Earth is getting hotter and hotter. It is caused by greenhouse gases from factories and cars. As a result, there are more floods and droughts. We should plant trees and save energy. It is high time we acted!","",[["définir le réchauffement","global warming|climate change|hotter|warmer"],["donner une cause","greenhouse|gases|factories|cars|coal|oil|burn|deforestation"],["donner une conséquence","flood|floods|drought|droughts|storm|storms|heatwave|melting|sea level"],["proposer des gestes","should|plant|save energy|public transport|reduce|it is high time"]]],
  r:["Je sais <b>expliquer le changement climatique</b> : causes, conséquences, gestes."]}
 ]});

/* ---------- Lesson 4 · READING 2 ---------- */
C('1ere_u2_l4',{t:"Environmental sustainability",fr:"Le développement durable",skill:'READING',
 ctx:"Votre lycée lance un projet « École verte ». Les élèves de 1ère lisent un texte sur le développement durable pour proposer des actions concrètes à la direction.",
 voc:"Le développement durable et les gestes écologiques",
 fonc:["Comprendre un texte argumentatif","Former des contraires avec des préfixes (un-, in-, ir-, dis-)","Proposer des actions (Let's…, Why don't we…?)"],
 dico:["sustainable|durable|seus-téï-na-beul","sustainability|la durabilité|seus-téï-na-bi-li-ti","future generations|les générations futures|fiou-tcheur djè-neu-réï-cheunz","to recycle|recycler|tou ri-saï-keul","waste|les déchets, le gaspillage|wéïst","compost|le compost|komm-post","reusable|réutilisable|ri-iou-za-beul","irresponsible|irresponsable|i-ris-ponn-si-beul"],
 lex:{cats:[
   ["Le développement durable",["sustainable development|le développement durable","future generations|les générations futures","to meet our needs|répondre à nos besoins","the three Rs: reduce, reuse, recycle|les 3 R : réduire, réutiliser, recycler","renewable energy|l'énergie renouvelable","a green school|une école verte"]],
   ["Les gestes écologiques",["to sort waste|trier les déchets","to turn off the tap|fermer le robinet","to switch off the lights|éteindre la lumière","to use a reusable bag|utiliser un sac réutilisable","to plant trees|planter des arbres","to make compost|faire du compost"]],
   ["Les contraires avec préfixes",["responsible → irresponsible|responsable → irresponsable","legal → illegal|légal → illégal","possible → impossible|possible → impossible","efficient → inefficient|efficace → inefficace","friendly → unfriendly|amical → hostile","agree → disagree|être d'accord → ne pas être d'accord","polluted → unpolluted|pollué → non pollué"]]],
  expr:["Let's + verbe|Faisons…","Why don't we…?|Pourquoi ne pas… ?","How about + -ing?|Et si on… ?","We could…|Nous pourrions…","It would be a good idea to…|Ce serait une bonne idée de…"],
  phr:["Sustainable development meets our needs without harming future generations.|Le développement durable répond à nos besoins sans nuire aux générations futures.","Let's sort our waste at school.|Trions nos déchets à l'école.","Why don't we plant trees in the schoolyard?|Pourquoi ne pas planter des arbres dans la cour ?","Throwing plastic in the river is irresponsible.|Jeter du plastique dans la rivière est irresponsable."],
  gram:[["Proposer : Let's + verbe","Let's switch off the lights.","Éteignons la lumière."],["Proposer : Why don't we + verbe ? / How about + -ing ?","Why don't we make compost? / How about recycling paper?","Pourquoi ne pas faire du compost ? / Et si on recyclait le papier ?"],["Contraires : un-, in-, im- (devant p, m), il- (devant l), ir- (devant r), dis-","unfriendly, inefficient, impossible, illegal, irresponsible, disagree","hostile, inefficace, impossible, illégal, irresponsable, ne pas être d'accord"]],
  prat:["Donnez le contraire : legal|illegal","Donnez le contraire : responsible|irresponsible","Donnez le contraire : agree|disagree","Traduisez : Pourquoi ne pas planter des arbres ?|Why don't we plant trees?"]},
 ses:[
 {t:"Session 1 · Lecture du texte",
  v:["♻️|to recycle|recycler|tou ri-saï-keul","🗑️|to sort waste|trier les déchets|tou sort wéïst","🚰|to turn off the tap|fermer le robinet|tou teurn of ze tap","💡|to switch off the lights|éteindre la lumière|tou switch of ze laïts","🛍️|a reusable bag|un sac réutilisable|eu ri-iou-za-beul bag","🌱|compost|le compost|komm-post"],
  s:["🌍|Sustainable development meets our needs without harming future generations.|Le développement durable répond à nos besoins sans nuire aux générations futures.|seus-téï-na-beul di-vè-lop-meunt mits a-our nidz wi-zaout har-ming fiou-tcheur djè-neu-réï-cheunz"],
  txt:["Think of tomorrow",[
   "1. Imagine a farmer who cuts down all his trees to sell the wood. This year, he becomes rich. But next year, he has no more trees, the rain washes away his soil, and his children will have nothing. This is exactly what sustainability tries to avoid.",
   "2. Sustainable development means meeting our own needs without preventing future generations from meeting theirs. In other words, we can use the Earth's resources, but we must use them wisely, so that they are still there tomorrow.",
   "3. Sustainability rests on three pillars. The first is environmental: protecting water, soil, forests and wildlife. The second is economic: creating wealth and jobs that last. The third is social: making sure that everybody has access to food, health care and education.",
   "4. Each of us can act. At home, we can turn off the tap, switch off the lights and sort our waste. At school, students can start a recycling club, make compost with food waste and plant trees. It is irresponsible to think that one person cannot make a difference.",
   "5. Living sustainably is not impossible. It simply means thinking of tomorrow every time we make a choice today."],
   "Texte écrit par Winners' English Center. Touchez un paragraphe pour l'écouter."],
  p:[{k:'qcm',c:"A · Choisissez le meilleur titre.",items:[["The best title is…","Sustainability: thinking of tomorrow","How to become a rich farmer","The history of recycling"]]},
     {k:'qcm',c:"B · Répondez aux questions.",items:[["Why does the farmer's example fail?","He uses all his resources and has nothing left.","He plants too many trees.","He sells his farm."],["What is sustainable development?","Meeting our needs without harming future generations","Using all resources as fast as possible","Stopping all economic activity"],["How many pillars does sustainability have?","three","two","five"],["Which pillar is about jobs and wealth?","the economic pillar","the social pillar","the environmental pillar"],["What can students do at school?","start a recycling club and plant trees","cut trees for the classroom","throw waste in the river"]]}],
  r:["Développement durable : <b>3 piliers</b> (environnemental, économique, social)."]},
 {t:"Session 2 · Les contraires avec préfixes",
  tab:["Former des contraires",["Préfixe","Quand ?","Exemples"],[["un-","le plus fréquent","friendly → unfriendly, polluted → unpolluted, able → unable"],["in-","souvent devant des mots d'origine latine","efficient → inefficient, correct → incorrect"],["im-","devant p et m","possible → impossible, mature → immature"],["il-","devant l","legal → illegal, logical → illogical"],["ir-","devant r","responsible → irresponsible, regular → irregular"],["dis-","devant certains verbes et adjectifs","agree → disagree, honest → dishonest, appear → disappear"]]],
  p:[{k:'qcm',c:"Choisissez le bon contraire.",items:[["legal","illegal","unlegal","inlegal"],["responsible","irresponsible","unresponsible","disresponsible"],["possible","impossible","unpossible","inpossible"],["agree","disagree","unagree","inagree"],["efficient","inefficient","unefficient","disefficient"],["friendly","unfriendly","infriendly","disfriendly"],["honest","dishonest","unhonest","inhonest"]]},
     {k:'mot',c:"Écrivez le contraire (en MAJUSCULES).",items:[["regular","IRREGULAR"],["appear","DISAPPEAR"],["logical","ILLOGICAL"],["polluted","UNPOLLUTED"]]}],
  r:["Préfixes de contraire : <b>un-, in-, im-, il-, ir-, dis-</b>."]},
 {t:"Session 3 · Proposer des actions",
  sit:"Votre classe présente à la directrice du lycée le projet « École verte ». Proposez au moins trois actions concrètes pour rendre l'école plus durable.",
  d:["Headmistress|So, what do you suggest for a green school?","Student|Why don't we start a recycling club?","Headmistress|Good idea. What else?","Student|Let's plant trees in the schoolyard and make compost with the canteen waste.","Headmistress|And what about energy?","Student|How about switching off the lights and fans when we leave the classroom?","Headmistress|Excellent. Let's do it!"],
  p:[{k:'qcm',c:"Choisissez la bonne forme.",items:[["Let's … trees in the schoolyard.","plant","planting","to plant"],["Why don't we … a recycling club?","start","starting","to start"],["How about … paper?","recycling","recycle","to recycle"],["We could … compost.","make","making","to make"]]}],
  dire:["Why don't we start a recycling club? Let's plant trees in the schoolyard and make compost. How about switching off the lights when we leave the classroom? It would be a good idea to sort our waste.","",[["proposer avec why don't we","why don't we"],["proposer avec let's","let's|let us"],["proposer avec how about","how about"],["citer des actions","recycle|recycling|plant|trees|compost|switch off|lights|sort|waste|tap"]]],
  r:["Proposer : <b>Let's…, Why don't we…?, How about + -ing?, We could…</b>"]}
 ]});

/* ---------- Lesson 5 · WRITING ---------- */
C('1ere_u2_l5',{t:"Writing a newspaper article",fr:"Écrire un article de journal",skill:'WRITING',
 ctx:"Le journal de votre lycée prépare un numéro spécial sur l'environnement. On vous demande d'écrire un court article sur un problème environnemental de votre région.",
 voc:"Les parties d'un article de journal",
 fonc:["Connaître les parties d'un article (headline, lead, body, conclusion)","Répondre aux 5 W : Who, What, Where, When, Why","Écrire un article court et clair"],
 dico:["headline|le gros titre|hèd-laïnn","lead|le chapeau (1er paragraphe)|lid","body|le corps de l'article|bo-di","reporter|un(e) journaliste|ri-por-teur","source|une source|sors","quote|une citation|kwot","issue|un numéro (de journal) / un problème|i-chou","reader|un(e) lecteur(trice)|ri-deur"],
 lex:{cats:[
   ["Les parties d'un article",["the headline|le gros titre (court et accrocheur)","the byline|le nom de l'auteur","the lead|le chapeau : les informations essentielles","the body|le corps : les détails, les témoignages","the conclusion|la conclusion : l'avenir, les solutions","a photo and a caption|une photo et sa légende"]],
   ["Les 5 W (+ How)",["Who?|Qui ?","What?|Quoi ?","Where?|Où ?","When?|Quand ?","Why?|Pourquoi ?","How?|Comment ?"]],
   ["Les verbes du journaliste",["to report|rapporter, informer","to say / to explain|dire / expliquer","according to|selon","to warn|avertir","to call for|appeler à, réclamer","to reveal|révéler"]]],
  expr:["According to…,|Selon…,","…, said Mr Brown.|…, a déclaré M. Brown.","Residents are worried about…|Les habitants s'inquiètent de…","The authorities have promised to…|Les autorités ont promis de…","Something must be done.|Il faut faire quelque chose."],
  phr:["Plastic waste is blocking the drains of our town.|Les déchets plastiques bouchent les caniveaux de notre ville.","According to the mayor, a cleaning day will be organised.|Selon le maire, une journée de nettoyage sera organisée.","« We are tired of the floods, » said a resident.|« Nous en avons assez des inondations », a déclaré un habitant."],
  gram:[["Headline : phrase courte, souvent au présent, sans article","Plastic Waste Floods Town Centre","Les déchets plastiques inondent le centre-ville"],["Voix passive pour les faits : be + participe passé","A cleaning day will be organised.","Une journée de nettoyage sera organisée."],["Discours rapporté simple : said that…","The mayor said that the town would act.","Le maire a dit que la ville agirait."]],
  prat:["Traduisez : Selon le maire,…|According to the mayor,…","Traduisez : Une journée de nettoyage sera organisée.|A cleaning day will be organised.","Donnez le mot anglais : le gros titre|the headline","Donnez le mot anglais : un journaliste|a reporter"]},
 ses:[
 {t:"Session 1 · Les parties d'un article",
  v:["📰|the headline|le gros titre|ze hèd-laïnn","✍️|the byline|le nom de l'auteur|ze baï-laïnn","📌|the lead|le chapeau|ze lid","📄|the body|le corps de l'article|ze bo-di","💬|a quote|une citation|eu kwot","🖼️|a caption|une légende|eu kap-cheunn"],
  txt:["Example: a school newspaper article",[
   "PLASTIC WASTE FLOODS TOWN CENTRE — by Amy Collins, Year 11",
   "Last Saturday, heavy rain flooded the market area of our town because plastic bottles and bags had blocked the drains. Dozens of shops were damaged.",
   "According to the town engineer, Mr Peter Walsh, more than two tonnes of plastic were removed from the drains on Sunday. « People throw their bags in the street, and when it rains, the water has nowhere to go, » he explained.",
   "Residents are worried. « This is the third flood this year, » said Mrs Lopez, a fruit seller. « I have lost all my goods. »",
   "The town council has promised to put more bins in the streets and to organise a cleaning day every month. Our school club will take part. Something must be done before the next rainy season."],
   "Repérez : le gros titre, le chapeau (les 5 W), le corps avec les citations, et la conclusion."],
  p:[{k:'qcm',c:"A · Associez chaque partie à sa définition.",items:[["the headline","a short title that catches the reader's attention","the name of the writer","a quotation"],["the lead","the first paragraph with the essential facts","the last paragraph","a photo"],["the body","the details, facts and quotes","the title","the name of the writer"],["the conclusion","what will happen next, the solutions","the first paragraph","the title"]]},
     {k:'qcm',c:"B · Les 5 W de l'article : répondez.",items:[["What happened?","a flood","a fire","a football match"],["Where?","in the market area of the town","at school","in the forest"],["When?","last Saturday","last year","this morning"],["Why?","plastic waste had blocked the drains","the river was too small","a dam broke"],["Who gave the facts?","the town engineer, Mr Walsh","the headmaster","a footballer"]]}],
  r:["Un article : <b>headline → lead (5 W) → body (détails, citations) → conclusion</b>."]},
 {t:"Session 2 · Let's write",
  sit:"Le journal de votre lycée vous demande un article sur un problème environnemental de votre ville ou de votre quartier (déchets, inondations, déforestation, pollution de l'eau…).",
  w:{consigne:"Écrivez un article de journal de 100 à 140 mots.",min:100,max:140,
   etapes:["Écrivez un gros titre court et frappant.","Dans le chapeau, répondez aux 5 W : what, where, when, who, why.","Dans le corps, donnez des détails et au moins une citation entre guillemets.","Utilisez « according to » et « said ».","Dans la conclusion, dites ce que les autorités ou les habitants vont faire.","Relisez : temps, majuscules, ponctuation."],
   cles:[["donner les faits","last|yesterday|week|flood|waste|pollution|deforestation|fire|drought"],["utiliser according to","according to"],["citer quelqu'un","said|explained|told"],["parler des conséquences","damaged|lost|destroyed|worried|sick|died"],["proposer des solutions","will|must|promised|should|organise|clean"]],
   modele:"RIVER TURNS BLACK IN GREENHILL — by a Year 11 student. Last week, residents of Greenhill were shocked to see that the river had turned black. Hundreds of dead fish were found on the banks. According to Dr Susan Reed, a local doctor, a factory has been dumping chemicals into the water for months. « Children swim in this river. It is very dangerous for their health, » she explained. Farmers are worried too. « My animals drink this water, » said Mr John Hall. The town council has promised to close the factory until it cleans its waste. Students from our school will organise a campaign to protect the river. Something must be done now, before it is too late."},
  r:["Je sais <b>écrire un article de journal</b> : gros titre, chapeau (5 W), corps avec citations, conclusion."]}
 ]});

/* ---------- Lesson 6 · LANGUAGE FOCUS ---------- */
C('1ere_u2_l6',{t:"Language focus : gerunds, articles and collocations",fr:"Grammaire : gérondif, articles et collocations",skill:'LANGUAGE FOCUS',
 ctx:"Fin de l'unité 2. Vous revoyez la grammaire de l'unité : le gérondif (-ing), les articles (a, an, the, ∅) et les collocations de l'environnement.",
 voc:"Les collocations de l'environnement (make / do / take / protect…)",
 fonc:["Employer le gérondif comme sujet et après une préposition","Choisir le bon article : a, an, the ou aucun","Utiliser les collocations courantes de l'environnement"],
 dico:["gerund|le gérondif (-ing)|djè-reund","article|un article (a, an, the)|ar-ti-keul","collocation|une collocation|ko-lo-kéï-cheunn","definite|défini|dè-fi-nit","indefinite|indéfini|inn-dè-fi-nit","uncountable|indénombrable|eunn-kaoun-ta-beul"],
 lex:{cats:[
   ["Le gérondif",["Recycling is important.|Recycler est important. (sujet)","I am interested in protecting nature.|Je m'intéresse à la protection de la nature. (après préposition)","She enjoys planting trees.|Elle aime planter des arbres. (après certains verbes)","Thank you for coming.|Merci d'être venu."]],
   ["Les collocations",["to take action|agir","to make a difference|faire la différence","to do harm|faire du mal","to raise awareness|sensibiliser","to save energy|économiser l'énergie","to run out of|manquer de","heavy rain|une forte pluie","natural disaster|une catastrophe naturelle","climate change|le changement climatique"]],
   ["Les articles",["a / an|un, une (indéfini, dénombrable singulier)","the|le, la, les (défini, déjà connu ou unique)","∅ (pas d'article)|généralités, indénombrables, pluriels en général"]]],
  expr:["Saving water is everybody's duty.|Économiser l'eau est le devoir de tous.","We must take action now.|Nous devons agir maintenant.","Every gesture can make a difference.|Chaque geste peut faire la différence."],
  phr:["Planting trees helps the planet.|Planter des arbres aide la planète.","The sun is a source of energy.|Le soleil est une source d'énergie.","Water is precious.|L'eau est précieuse.","An earthquake destroyed the town.|Un tremblement de terre a détruit la ville."],
  gram:[["Gérondif sujet : verbe-ing + verbe","Recycling saves resources.","Recycler économise des ressources."],["Après une préposition : préposition + verbe-ing","She is good at organising campaigns.","Elle est douée pour organiser des campagnes."],["Pas d'article pour les généralités","Water is precious. / People need trees.","L'eau est précieuse. / Les gens ont besoin d'arbres."],["the pour ce qui est unique ou connu","The sun, the sea, the river near our school","Le soleil, la mer, la rivière près de notre école"]],
  prat:["Traduisez : Recycler est important.|Recycling is important.","Traduisez : L'eau est précieuse.|Water is precious.","Donnez la collocation : agir|take action","Donnez la collocation : économiser l'énergie|save energy"]},
 ses:[
 {t:"Session 1 · Le gérondif",
  s:["♻️|Recycling saves resources.|Recycler économise des ressources.|ri-saï-kling séïvz ri-sor-siz","🌳|She is interested in protecting nature.|Elle s'intéresse à la protection de la nature.|chi iz inn-très-tid inn pro-tèk-ting néï-tcheur"],
  tab:["Le gérondif (verbe + -ing)",["Emploi","Exemple"],[["Sujet de la phrase","Planting trees is good for the planet."],["Après une préposition (in, at, of, about, for, without…)","They left without switching off the lights."],["Après certains verbes (enjoy, avoid, stop, finish, like, love, hate, mind)","I enjoy walking in the forest."],["Après « look forward to »","We look forward to meeting you."]],"En français on met souvent un <b>infinitif</b> : <b>Recycler est important</b> → <b>Recycling is important</b>."],
  p:[{k:'qcm',c:"Choisissez la bonne forme.",items:[["… water is everybody's duty.","Saving","Save","To saving"],["She is good at … campaigns.","organising","organise","to organise"],["They left without … off the fan.","switching","switch","to switch"],["I enjoy … in the forest.","walking","to walk","walk"],["Stop … plastic in the river!","throwing","throw","to throw"],["We look forward to … the new park.","visiting","visit","visited"]]}],
  r:["Gérondif : <b>sujet</b> (Recycling is…), après une <b>préposition</b>, après <b>enjoy, avoid, stop, finish</b>."]},
 {t:"Session 2 · Les articles",
  tab:["a / an / the / ∅",["Article","Emploi","Exemple"],[["a","dénombrable singulier, devant un son consonne","a flood, a university"],["an","devant un son voyelle","an earthquake, an hour"],["the","chose unique, déjà connue ou précisée","the sun, the river near our school"],["∅ (aucun)","généralités, indénombrables, pluriels en général","Water is precious. Trees give oxygen."]],"Piège : <b>the nature</b> ✗ → <b>nature</b> ✓ ; <b>the people need water</b> ✗ (en général) → <b>people need water</b> ✓."],
  p:[{k:'qcm',c:"Choisissez le bon article (∅ = pas d'article).",items:[["… water is precious.","∅","The","A"],["… earthquake destroyed the town.","An","A","∅"],["… sun is a source of energy.","The","A","∅"],["We must protect … nature.","∅","the","a"],["There is … river near our school. … river is polluted.","a / The","the / A","∅ / A"],["It takes … hour to clean the beach.","an","a","the"]]}],
  r:["<b>a</b> / <b>an</b> (son voyelle), <b>the</b> (unique, connu), <b>∅</b> (généralités : water, nature, people)."]},
 {t:"Session 3 · Les collocations",
  tab:["Les collocations de l'environnement",["Verbe + nom","Sens"],[["take action","agir"],["make a difference","faire la différence"],["do harm / do damage","faire du mal / causer des dégâts"],["raise awareness","sensibiliser"],["save energy / save water","économiser l'énergie / l'eau"],["run out of","manquer de"],["heavy rain","forte pluie"],["natural disaster","catastrophe naturelle"]],"Une collocation est une association de mots <b>fixe</b> : on dit <b>take action</b>, pas <b>make action</b>."],
  p:[{k:'qcm',c:"Choisissez le bon mot.",items:[["We must … action now.","take","make","do"],["Every small gesture can … a difference.","make","do","take"],["Plastic … a lot of harm to sea animals.","does","makes","takes"],["Our club wants to … awareness about climate change.","raise","rise","grow"],["Switch off the lights to … energy.","save","spare","keep"],["Yesterday there was … rain and the streets flooded.","heavy","strong","big"]]}],
  m:[{k:'trou',c:"Complétez le message de sensibilisation.",t:"[1] trees is good for the planet. [2] water is precious, so we must not waste it. Let's [3] action now: every gesture can [4] a difference. Our club wants to [5] awareness in the neighbourhood.",o:[["Planting","Plant","To planting"],["∅","The","A"],["take","make","do"],["make","do","take"],["raise","rise","make"]]}],
  r:["Collocations : <b>take action, make a difference, do harm, raise awareness, save energy, heavy rain</b>."]}
 ]});

/* ---------- Unit 2 · REVIEW ---------- */
C('1ere_u2_rev',{t:"Unit 2 summary",fr:"Révision de l'unité 2",skill:'UNIT REVIEW',
 ctx:"Fin de l'unité 2 « Natural resources ». Révisez le vocabulaire et la grammaire, puis faites votre auto-évaluation.",
 voc:"Tout le vocabulaire de l'unité 2 (ressources, exploitation, climat, développement durable)",
 fonc:["Réviser le vocabulaire des ressources et du climat","Réviser les noms en -tion et les contraires","Réviser le gérondif, les articles et les collocations","S'auto-évaluer : Now, I can…"],
 dico:["review|révision|ri-viou","self-evaluation|auto-évaluation|sèlf i-va-liou-éï-cheunn"],
 lex:{cats:[["Les mots-clés de l'unité",["renewable|renouvelable","non-renewable|non renouvelable","resource extraction|l'exploitation des ressources","deforestation|la déforestation","global warming|le réchauffement climatique","a drought|une sécheresse","a flood|une inondation","sustainable|durable","to recycle|recycler"]]],
  expr:["X is used to / for…|X sert à…","Why don't we…? / Let's…|Pourquoi ne pas… ? / Faisons…","It is high time we acted.|Il est grand temps d'agir."],
  phr:["Recycling saves resources.|Recycler économise des ressources.","Water is precious.|L'eau est précieuse."],
  gram:[["Gérondif sujet","Saving energy is important.","Économiser l'énergie est important."],["Contraires","legal → illegal, responsible → irresponsible","légal → illégal, responsable → irresponsable"]],
  prat:["Donnez le nom : reduce|reduction","Donnez le contraire : possible|impossible"]},
 ses:[
 {t:"Session 1 · Vocabulaire",
  p:[{k:'qcm',c:"A · Choisissez le bon mot.",items:[["A long period without rain","a drought","a flood","a storm"],["Cutting down forests","deforestation","reforestation","recycling"],["A resource that never runs out","renewable","non-renewable","illegal"],["The rise of the Earth's temperature","global warming","sea level","heavy rain"],["Development that protects future generations","sustainable development","resource extraction","mining"]]},
     {k:'mot',c:"B · Donnez le nom en -tion (MAJUSCULES).",items:[["pollute","POLLUTION"],["protect","PROTECTION"],["destroy","DESTRUCTION"],["reduce","REDUCTION"],["produce","PRODUCTION"]]},
     {k:'mot',c:"C · Donnez le contraire (MAJUSCULES).",items:[["legal","ILLEGAL"],["responsible","IRRESPONSIBLE"],["possible","IMPOSSIBLE"],["agree","DISAGREE"],["friendly","UNFRIENDLY"]]}],
  r:["Je révise : <b>renewable, deforestation, drought, flood, global warming, sustainable</b> + noms en <b>-tion</b> + contraires."]},
 {t:"Session 2 · Grammaire",
  p:[{k:'qcm',c:"Choisissez la bonne forme.",items:[["… energy is important.","Saving","Save","The save"],["They are interested in … the forest.","protecting","protect","to protect"],["… nature is beautiful.","∅","The","A"],["We must … action.","take","make","do"],["Timber is used for … houses.","building","build","to build"],["Why don't we … compost?","make","making","to make"],["Deforestation … floods.","leads to","leads","lead of"]]}],
  r:["Je révise le <b>gérondif</b>, les <b>articles</b>, les <b>collocations</b> et <b>used to / used for</b>."]},
 {t:"Session 3 · Let's self-evaluate",
  tab:["Now, I can… (Oui : 3 / Plus ou moins : 2 / Non : 1)",["Now, I can…","Leçon"],[["talk about natural resources","Lesson 1"],["talk about the effects of resource extraction","Lesson 2"],["explain climate change and natural disasters","Lesson 3"],["suggest actions for sustainability","Lesson 4"],["write a newspaper article","Lesson 5"],["use gerunds, articles and collocations","Lesson 6"]],"Si vous avez « Non » quelque part, refaites la leçon avant le devoir."],
  dire:["Now, I can talk about natural resources and the effects of resource extraction. I can explain climate change and suggest actions for sustainable development. I can also use gerunds, articles and collocations.","",[["parler des ressources","resources|resource|timber|oil|gold|water"],["parler du climat","climate|global warming|flood|drought"],["parler du développement durable","sustainable|recycle|recycling|protect"],["dire ce que vous savez faire","i can|now"]]],
  r:["Je fais mon <b>auto-évaluation</b>.","Prochaine étape : l'unité 3 « Deadly viruses and diseases »."]}
 ]});

/* ======================= UNIT 3 : DEADLY VIRUSES AND DISEASES ======================= */

/* ---------- Lesson 1 · SPEAKING ---------- */
C('1ere_u3_l1',{t:"Talking about diseases",fr:"Parler des maladies",skill:'SPEAKING',
 ctx:"Le club Santé de votre lycée organise une journée de prévention. Vous devez présenter à l'oral une maladie courante : ses symptômes, sa transmission et la manière de s'en protéger.",
 voc:"Les maladies, les symptômes et la prévention",
 fonc:["Décrire les symptômes d'une maladie","Expliquer comment une maladie se transmet","Donner des conseils de prévention (should, had better, it is advisable to)"],
 dico:["disease|une maladie|di-ziz","illness|une maladie (état)|il-nèss","symptom|un symptôme|simmp-teum","fever|la fièvre|fi-veur","cough|la toux|kof","headache|un mal de tête|hè-déïk","infection|une infection|inn-fèk-cheunn","vaccine|un vaccin|vak-sinn"],
 lex:{cats:[
   ["Les maladies",["malaria|le paludisme","cholera|le choléra","typhoid fever|la fièvre typhoïde","the flu|la grippe","measles|la rougeole","tuberculosis|la tuberculose","HIV / AIDS|le VIH / le sida","COVID-19|la COVID-19"]],
   ["Les symptômes",["a fever|de la fièvre","a cough|une toux","a headache|un mal de tête","a sore throat|un mal de gorge","diarrhoea|la diarrhée","vomiting|les vomissements","fatigue|la fatigue","a rash|une éruption cutanée"]],
   ["La transmission",["to catch a disease|attraper une maladie","to spread|se propager","contagious|contagieux","a mosquito bite|une piqûre de moustique","dirty water|l'eau sale","contact with a sick person|le contact avec un malade","germs|les microbes"]],
   ["La prévention",["to wash one's hands|se laver les mains","to sleep under a mosquito net|dormir sous une moustiquaire","to get vaccinated|se faire vacciner","to boil water|faire bouillir l'eau","to see a doctor|consulter un médecin","hygiene|l'hygiène"]]],
  expr:["What are the symptoms of…?|Quels sont les symptômes de… ?","It is transmitted by…|Elle se transmet par…","You can catch it by…|On peut l'attraper en…","You had better see a doctor.|Vous feriez mieux de consulter un médecin.","It is advisable to…|Il est conseillé de…","Prevention is better than cure.|Mieux vaut prévenir que guérir."],
  phr:["Malaria is transmitted by mosquito bites.|Le paludisme se transmet par les piqûres de moustiques.","The main symptoms are fever, headache and fatigue.|Les principaux symptômes sont la fièvre, le mal de tête et la fatigue.","You should sleep under a mosquito net.|Vous devriez dormir sous une moustiquaire.","You had better go to the hospital quickly.|Vous feriez mieux d'aller vite à l'hôpital."],
  gram:[["Conseil : should + verbe","You should wash your hands.","Vous devriez vous laver les mains."],["Conseil fort : had better + verbe","You had better see a doctor.","Vous feriez mieux de consulter un médecin."],["Passif : be + participe passé + by","Malaria is transmitted by mosquitoes.","Le paludisme est transmis par les moustiques."]],
  prat:["Traduisez : Le choléra se transmet par l'eau sale.|Cholera is transmitted by dirty water.","Traduisez : Vous feriez mieux de consulter un médecin.|You had better see a doctor.","Donnez le mot anglais : la fièvre|a fever","Donnez le mot anglais : une moustiquaire|a mosquito net"]},
 ses:[
 {t:"Session 1 · Lead-in : maladies et symptômes",
  v:["🤒|a fever|de la fièvre|eu fi-veur","😷|a cough|une toux|eu kof","🤕|a headache|un mal de tête|eu hè-déïk","🗣️|a sore throat|un mal de gorge|eu sor sro-ut","😴|fatigue|la fatigue|fa-tig","🦟|a mosquito bite|une piqûre de moustique|eu meus-ki-to baït","💉|a vaccine|un vaccin|eu vak-sinn","🧼|to wash one's hands|se laver les mains|tou woch wannz hanndz"],
  s:["🤒|What are the symptoms of malaria?|Quels sont les symptômes du paludisme ?|wot ar ze simmp-teumz ov ma-lè-ri-a","🦟|Malaria is transmitted by mosquito bites.|Le paludisme se transmet par les piqûres de moustiques.|ma-lè-ri-a iz trans-mi-tid baï meus-ki-to baïts"],
  tab:["Quelques maladies et leur transmission",["Maladie","Transmission","Prévention"],[["malaria","mosquito bites","sleep under a mosquito net, remove still water"],["cholera / typhoid","dirty water and food","boil water, wash fruit and hands"],["the flu / COVID-19","coughs, sneezes, contact","wash hands, wear a mask, get vaccinated"],["measles","contact with a sick person","get vaccinated"]],"Les informations de santé sont données à titre éducatif : en cas de symptômes, consultez toujours un médecin."],
  p:[{k:'qcm',c:"A · Choisissez le bon mot.",items:[["A high body temperature","a fever","a cough","a rash"],["A pain in the head","a headache","a sore throat","fatigue"],["A product that protects you from a disease","a vaccine","a germ","a bite"],["Small living things that cause diseases","germs","symptoms","vaccines"],["A disease that passes easily from one person to another is…","contagious","healthy","tired"]]},
     {k:'qcm',c:"B · Comment se transmet… ?",items:[["malaria","by mosquito bites","by dirty water","by the sun"],["cholera","by dirty water and food","by mosquito bites","by the wind only"],["the flu","by coughs and contact","by eating fruit","by sleeping"]]}],
  r:["Symptômes : <b>fever, cough, headache, sore throat, fatigue</b>.","Transmission : <b>is transmitted by…</b>"]},
 {t:"Session 2 · Donner des conseils",
  s:["🧼|You should wash your hands with soap.|Vous devriez vous laver les mains avec du savon.|you choud woch yor hanndz wiz sop","🏥|You had better see a doctor.|Vous feriez mieux de consulter un médecin.|you hèd bè-teur si eu dok-teur","🛡️|Prevention is better than cure.|Mieux vaut prévenir que guérir.|pri-vènn-cheunn iz bè-teur zann kiour"],
  tab:["Donner des conseils",["Expression","Force","Exemple"],[["You should…","conseil","You should drink a lot of water."],["You had better (You'd better)…","conseil fort, urgent","You'd better go to hospital now."],["It is advisable to…","conseil formel","It is advisable to boil drinking water."],["You shouldn't / You'd better not…","conseil négatif","You'd better not share your glass."]],"<b>had better</b> + verbe sans « to » : You had better <b>see</b> (pas to see)."],
  p:[{k:'qcm',c:"Choisissez la bonne forme.",items:[["You had better … a doctor.","see","to see","seeing"],["You … share your towel with a sick person.","shouldn't","should","had better"],["It is advisable … drinking water.","to boil","boil","boiling"],["You … wear a mask if you have a cough.","should","shouldn't","had better not"],["Malaria … by mosquitoes.","is transmitted","transmits","is transmit"]]}],
  m:[{k:'trou',c:"Complétez les conseils du club Santé.",t:"Malaria is [1] by mosquito bites. To protect yourself, you [2] sleep under a mosquito net. It is [3] to remove still water around the house. If you have a fever, you had better [4] a doctor quickly. Remember: prevention is better than [5].",o:[["transmitted","transmit","transmitting"],["should","shouldn't","had"],["advisable","advise","advice"],["see","to see","seeing"],["cure","care","disease"]]}],
  r:["Conseils : <b>should, had better + verbe, it is advisable to</b>."]},
 {t:"Session 3 · Let's communicate",
  sit:"Pendant la journée de prévention du club Santé, vous présentez une maladie courante : ses symptômes, sa transmission et au moins deux conseils pour s'en protéger.",
  d:["Pupil|Excuse me, what is your stand about?","Student|It is about malaria. It is one of the most common diseases in tropical countries.","Pupil|What are the symptoms?","Student|The main symptoms are fever, headache, fatigue and sometimes vomiting.","Pupil|How do people catch it?","Student|It is transmitted by the bite of an infected mosquito.","Pupil|How can I protect myself?","Student|You should sleep under a mosquito net and remove still water. And if you have a fever, you had better see a doctor quickly."],
  dire:["Today I am going to talk about malaria. The main symptoms are fever, headache and fatigue. It is transmitted by mosquito bites. To protect yourself, you should sleep under a mosquito net, and if you have a fever, you had better see a doctor.","",[["nommer la maladie","malaria|cholera|typhoid|flu|measles|covid|tuberculosis"],["donner des symptômes","fever|headache|cough|fatigue|vomiting|diarrhoea|sore throat"],["expliquer la transmission","transmitted|catch|mosquito|bite|bites|dirty water|contact"],["donner des conseils","should|had better|advisable|mosquito net|wash|vaccinated|doctor"]]],
  r:["Je sais <b>présenter une maladie</b> : symptômes, transmission, prévention."]}
 ]});

/* ---------- Lesson 2 · LISTENING ---------- */
C('1ere_u3_l2',{t:"Infectious diseases",fr:"Les maladies infectieuses",skill:'LISTENING',
 ctx:"Lors d'une émission de radio sur la santé, un médecin explique comment les maladies infectieuses se propagent. Les élèves de 1ère prennent des notes pour préparer une campagne d'hygiène à l'école.",
 voc:"Les microbes, la contagion et l'hygiène",
 fonc:["Comprendre une interview sur la santé","Distinguer bactéries, virus et parasites","Rapporter des conseils entendus"],
 dico:["infectious|infectieux|inn-fèk-cheus","bacteria|les bactéries|bak-ti-ri-a","virus|un virus|vaï-reus","parasite|un parasite|pa-ra-saït","outbreak|une épidémie (début)|aout-bréïk","epidemic|une épidémie|è-pi-dè-mik","to sneeze|éternuer|tou sniz","immune system|le système immunitaire|i-mioun sis-teum"],
 lex:{cats:[
   ["Les microbes",["bacteria|les bactéries","a virus|un virus","a parasite|un parasite","germs|les microbes","an infection|une infection","the immune system|le système immunitaire"]],
   ["La propagation",["an outbreak|l'apparition d'une épidémie","an epidemic|une épidémie","a pandemic|une pandémie","to spread|se propager","to infect|infecter","droplets|les gouttelettes","to sneeze / to cough|éternuer / tousser","to be quarantined|être mis en quarantaine"]],
   ["Les traitements",["antibiotics|les antibiotiques","medicine|les médicaments","treatment|le traitement","to recover|guérir, se rétablir","to prescribe|prescrire","rest|le repos"]]],
  expr:["According to the doctor,…|Selon le médecin,…","She advised us to…|Elle nous a conseillé de…","She warned that…|Elle a averti que…","It is important to…|Il est important de…"],
  phr:["Antibiotics kill bacteria, but they do not work against viruses.|Les antibiotiques tuent les bactéries, mais ne marchent pas contre les virus.","Viruses spread through droplets when we cough or sneeze.|Les virus se propagent par des gouttelettes quand on tousse ou éternue.","The doctor advised us to wash our hands often.|Le médecin nous a conseillé de nous laver souvent les mains."],
  gram:[["Rapporter un conseil : advise / tell + someone + to + verbe","She advised us to wash our hands.","Elle nous a conseillé de nous laver les mains."],["Rapporter un avertissement : warn that…","He warned that the disease spreads fast.","Il a averti que la maladie se propage vite."]],
  prat:["Traduisez : Elle nous a conseillé de dormir sous une moustiquaire.|She advised us to sleep under a mosquito net.","Donnez le mot anglais : éternuer|to sneeze","Donnez le mot anglais : guérir|to recover"]},
 ses:[
 {t:"Session 1 · Before listening",
  v:["🦠|a virus|un virus|eu vaï-reus","🧫|bacteria|les bactéries|bak-ti-ri-a","🪱|a parasite|un parasite|eu pa-ra-saït","🤧|to sneeze|éternuer|tou sniz","💊|antibiotics|les antibiotiques|ann-ti-baï-o-tiks","🛡️|the immune system|le système immunitaire|zi i-mioun sis-teum"],
  p:[{k:'qcm',c:"Répondez avant d'écouter.",items:[["Which microbe do antibiotics kill?","bacteria","viruses","all microbes"],["When a disease spreads across the whole world, it is…","a pandemic","an outbreak","a symptom"],["What protects our body against germs?","the immune system","the skin only","antibiotics"]]}],
  r:["<b>Bacteria</b> (antibiotiques), <b>viruses</b> (vaccins), <b>parasites</b> (ex. paludisme)."]},
 {t:"Session 2 · Let's listen",
  ec:["Health Today — Radio interview","Écoutez l'interview une première fois pour l'idée générale, puis une deuxième fois pour répondre aux questions.",[
   "Presenter|Good morning and welcome to Health Today. Our guest is Dr Laura Bennett. Doctor, what is an infectious disease?",
   "Dr Bennett|It is a disease caused by germs: bacteria, viruses or parasites. They enter the body and make us sick, and they can pass from one person to another.",
   "Presenter|How do they spread?",
   "Dr Bennett|In many ways. Some spread through droplets when a sick person coughs or sneezes. Others spread through dirty water or food, like cholera. And some, like malaria, are carried by mosquitoes.",
   "Presenter|Can antibiotics cure all of them?",
   "Dr Bennett|No! This is a common mistake. Antibiotics only kill bacteria. They do nothing against viruses such as the flu. Taking them without a prescription is dangerous.",
   "Presenter|What should our listeners do?",
   "Dr Bennett|Wash your hands with soap several times a day, cover your mouth when you cough, drink clean water, and get vaccinated. Vaccines train our immune system to fight the virus.",
   "Presenter|Thank you, Doctor."]],
  p:[{k:'qcm',c:"A · L'idée générale.",items:[["The interview is mainly about…","how infectious diseases spread and how to prevent them","how to become a doctor","a new hospital"]]},
     {k:'qcm',c:"B · Vrai ou faux ?",items:[["Infectious diseases are caused by germs.","True","False"],["Cholera spreads through dirty water or food.","True","False"],["Antibiotics kill viruses such as the flu.","False","True"],["Taking antibiotics without a prescription is dangerous.","True","False"],["Vaccines train our immune system.","True","False"]]},
     {k:'qcm',c:"C · Associez chaque maladie à sa transmission (selon l'interview).",items:[["cholera","dirty water or food","mosquitoes","droplets"],["malaria","mosquitoes","dirty water","droplets"],["the flu","droplets when people cough or sneeze","mosquitoes","dirty food"]]}],
  m:[{k:'trou',c:"Rapportez les conseils du Dr Bennett.",t:"Dr Bennett advised us [1] our hands with soap. She told us to [2] our mouth when we cough. She [3] that taking antibiotics without a prescription is dangerous. She also advised us to get [4].",o:[["to wash","wash","washing"],["cover","covering","covered"],["warned","asked","advised to"],["vaccinated","vaccine","vaccinating"]]}],
  r:["Rapporter : <b>She advised us to…</b>, <b>She warned that…</b>"]},
 {t:"Session 3 · After listening",
  sit:"Votre classe prépare une campagne d'hygiène pour l'école. Présentez à vos camarades ce que vous avez appris : ce qu'est une maladie infectieuse, comment elle se propage et les conseils du médecin.",
  dire:["An infectious disease is caused by germs like bacteria, viruses or parasites. It can spread through droplets, dirty water or mosquitoes. The doctor advised us to wash our hands, to drink clean water and to get vaccinated.","",[["définir","infectious|germs|bacteria|virus|viruses|parasites"],["expliquer la propagation","spread|droplets|dirty water|mosquitoes|cough|sneeze"],["rapporter des conseils","advised|told us|wash|vaccinated|clean water|cover"]]],
  r:["Je sais <b>expliquer</b> comment les maladies se propagent et <b>rapporter</b> des conseils."]}
 ]});

/* ---------- Lesson 3 · READING 1 ---------- */
C('1ere_u3_l3',{t:"Taking precautions",fr:"Prendre des précautions",skill:'READING',
 ctx:"L'infirmière de votre lycée affiche un texte sur les précautions contre les maladies. Les élèves de 1ère le lisent pour préparer des règles d'hygiène pour la classe.",
 voc:"Les précautions et l'hygiène au quotidien",
 fonc:["Comprendre un texte informatif","Identifier des règles et des conseils","Exprimer l'obligation et l'interdiction (must, mustn't, have to, don't have to)"],
 dico:["precaution|une précaution|pri-ko-cheunn","hygiene|l'hygiène|haï-djinn","soap|le savon|sop","hand sanitiser|le gel hydroalcoolique|hannd sa-ni-taï-zeur","to boil|faire bouillir|tou boïl","mask|un masque|mask","still water|l'eau stagnante|stil wo-teur","balanced diet|une alimentation équilibrée|ba-leunnst daï-eut"],
 lex:{cats:[
   ["L'hygiène",["to wash hands with soap|se laver les mains au savon","hand sanitiser|le gel hydroalcoolique","to cover one's mouth|se couvrir la bouche","a tissue|un mouchoir en papier","to throw away|jeter","clean water|l'eau potable"]],
   ["La maison et l'alimentation",["to boil water|faire bouillir l'eau","to wash fruit and vegetables|laver les fruits et légumes","to cook food well|bien cuire les aliments","to remove still water|supprimer l'eau stagnante","a balanced diet|une alimentation équilibrée","to exercise|faire du sport"]],
   ["La santé",["a health centre|un centre de santé","a check-up|un bilan de santé","to get vaccinated|se faire vacciner","self-medication|l'automédication","healthy|en bonne santé, sain"]]],
  expr:["You must…|Vous devez…","You mustn't…|Vous ne devez pas…","You don't have to…|Vous n'êtes pas obligé de…","Make sure that…|Assurez-vous que…","Never forget to…|N'oubliez jamais de…"],
  phr:["You must wash your hands before eating.|Vous devez vous laver les mains avant de manger.","You mustn't drink water from the river.|Vous ne devez pas boire l'eau de la rivière.","You don't have to buy expensive products.|Vous n'êtes pas obligé d'acheter des produits chers.","Make sure that the water is clean.|Assurez-vous que l'eau est propre."],
  gram:[["must : obligation (c'est nécessaire)","You must wash your hands.","Vous devez vous laver les mains."],["mustn't : interdiction","You mustn't share your toothbrush.","Vous ne devez pas partager votre brosse à dents."],["don't have to : absence d'obligation","You don't have to buy sanitiser: soap is enough.","Vous n'êtes pas obligé d'acheter du gel : le savon suffit."]],
  prat:["Traduisez : Vous ne devez pas boire l'eau sale.|You mustn't drink dirty water.","Traduisez : Vous n'êtes pas obligé d'aller à l'hôpital.|You don't have to go to hospital.","Donnez le mot anglais : le savon|soap","Donnez le mot anglais : faire bouillir|to boil"]},
 ses:[
 {t:"Session 1 · Lecture du texte",
  v:["🧼|soap|le savon|sop","🧴|hand sanitiser|le gel hydroalcoolique|hannd sa-ni-taï-zeur","🫖|to boil water|faire bouillir l'eau|tou boïl wo-teur","😷|a mask|un masque|eu mask","🥗|a balanced diet|une alimentation équilibrée|eu ba-leunnst daï-eut","🏃|to exercise|faire du sport|tou èk-seur-saïz"],
  txt:["Five simple habits that save lives",[
   "1. Most infectious diseases do not need expensive treatment to be avoided. Doctors agree that a few simple habits protect us from the majority of germs we meet every day.",
   "2. The first and most important habit is washing your hands. You must wash them with soap and water before eating, after using the toilet and after coming home. Soap is enough: you don't have to buy expensive products.",
   "3. The second habit concerns water and food. You mustn't drink water from rivers or wells without boiling or filtering it. Fruit and vegetables must be washed, and meat must be well cooked.",
   "4. Third, protect yourself from mosquitoes. Sleep under a treated net and remove still water from old tyres, buckets and flower pots, because this is where mosquitoes lay their eggs.",
   "5. Finally, take care of your body. Eat a balanced diet, drink enough clean water, sleep well and exercise. A healthy body has a stronger immune system. And when you are ill, you mustn't take medicine without advice: see a doctor."],
   "Texte écrit par Winners' English Center, à titre éducatif. Touchez un paragraphe pour l'écouter."],
  p:[{k:'qcm',c:"A · Associez chaque paragraphe à son idée.",items:[["Paragraph 1","Simple habits can protect us","Washing hands","Mosquitoes"],["Paragraph 2","Washing hands","Water and food","Taking care of the body"],["Paragraph 3","Water and food","Mosquitoes","Washing hands"],["Paragraph 4","Protecting ourselves from mosquitoes","Water and food","Simple habits"],["Paragraph 5","Taking care of the body","Washing hands","Mosquitoes"]]},
     {k:'qcm',c:"B · Vrai ou faux ?",items:[["We need expensive treatment to avoid most diseases.","False","True"],["Soap is enough to wash hands.","True","False"],["You can drink river water without boiling it.","False","True"],["Mosquitoes lay their eggs in still water.","True","False"],["You can take medicine without advice when you are ill.","False","True"]]}],
  r:["Cinq habitudes : <b>se laver les mains, eau et aliments propres, moustiquaire, alimentation équilibrée, consulter un médecin</b>."]},
 {t:"Session 2 · must / mustn't / don't have to",
  tab:["Obligation, interdiction, absence d'obligation",["Modal","Sens","Exemple"],[["must / have to","obligation","You must wash your hands before eating."],["mustn't","interdiction","You mustn't drink dirty water."],["don't have to","ce n'est pas obligatoire","You don't have to buy sanitiser."]],"Attention : <b>mustn't</b> (interdit) ≠ <b>don't have to</b> (pas obligatoire)."],
  p:[{k:'qcm',c:"must, mustn't ou don't have to ?",items:[["You … wash your hands before eating.","must","mustn't","don't have to"],["You … drink water from the river without boiling it.","mustn't","must","don't have to"],["You … buy expensive products: soap is enough.","don't have to","mustn't","must"],["You … take antibiotics without a prescription.","mustn't","must","don't have to"],["You … go to hospital for a small cough, but see a doctor if it lasts.","don't have to","mustn't","must"]]}],
  m:[{k:'mot',c:"Écrivez le mot du texte (MAJUSCULES).",items:[["you wash your hands with it","SOAP"],["to heat water until it bubbles","BOIL"],["water that does not move","STILL"],["a net against mosquitoes is…","TREATED"]]}],
  r:["<b>must</b> = obligation, <b>mustn't</b> = interdiction, <b>don't have to</b> = pas obligatoire."]},
 {t:"Session 3 · Les règles d'hygiène de la classe",
  sit:"Votre professeur vous demande de proposer cinq règles d'hygiène pour la classe, avec must, mustn't et don't have to.",
  dire:["In our class, we must wash our hands before eating. We mustn't share our water bottles. We must cover our mouth when we cough. We don't have to buy expensive products, because soap is enough.","",[["utiliser must","must"],["utiliser mustn't","mustn't|must not"],["utiliser don't have to","don't have to|do not have to"],["citer des gestes d'hygiène","wash|hands|cover|mouth|cough|soap|share|clean"]]],
  r:["Je sais <b>écrire des règles</b> avec <b>must, mustn't, don't have to</b>."]}
 ]});

/* ---------- Lesson 4 · READING 2 ---------- */
C('1ere_u3_l4',{t:"The deadliest viruses",fr:"Les virus les plus mortels",skill:'READING',
 ctx:"Pour un exposé de SVT en anglais, votre groupe lit un texte sur les virus qui ont marqué l'histoire et sur la manière dont la science les combat.",
 voc:"Les virus, les épidémies et la recherche médicale",
 fonc:["Comprendre un texte historique et scientifique","Comparer avec les superlatifs (the deadliest, the most dangerous)","Donner des chiffres et des dates"],
 dico:["deadly|mortel|dèd-li","outbreak|une épidémie|aout-bréïk","death toll|le nombre de morts|dèz tol","researcher|un chercheur|ri-seur-tcheur","to eradicate|éradiquer|tou i-ra-di-kéït","smallpox|la variole|smol-poks","to mutate|muter|tou miou-téït","cure|un remède|kiour"],
 lex:{cats:[
   ["Les épidémies",["an outbreak|une flambée, une épidémie","a pandemic|une pandémie","the death toll|le nombre de morts","to kill millions|tuer des millions","to mutate|muter","a variant|un variant"]],
   ["La science",["a researcher|un chercheur","a laboratory|un laboratoire","a vaccine|un vaccin","a cure|un remède","to eradicate|éradiquer","a breakthrough|une avancée majeure"]],
   ["Les superlatifs",["the deadliest|le plus mortel","the most dangerous|le plus dangereux","the most contagious|le plus contagieux","the worst|le pire","the biggest|le plus grand"]]],
  expr:["It is one of the deadliest…|C'est l'un des… les plus mortels","In 1918,…|En 1918,…","Millions of people died.|Des millions de personnes sont mortes.","Thanks to vaccines,…|Grâce aux vaccins,…"],
  phr:["Smallpox was eradicated thanks to a worldwide vaccination campaign.|La variole a été éradiquée grâce à une campagne mondiale de vaccination.","The flu pandemic of 1918 was one of the deadliest in history.|La pandémie de grippe de 1918 fut l'une des plus meurtrières de l'histoire.","Viruses can mutate and become more contagious.|Les virus peuvent muter et devenir plus contagieux."],
  gram:[["Superlatif court : the + adj-est","the deadliest, the biggest","le plus mortel, le plus grand"],["Superlatif long : the most + adj","the most dangerous virus","le virus le plus dangereux"],["one of the + superlatif + nom pluriel","one of the deadliest diseases","l'une des maladies les plus mortelles"]],
  prat:["Donnez le superlatif : deadly|the deadliest","Donnez le superlatif : dangerous|the most dangerous","Traduisez : l'une des pires pandémies|one of the worst pandemics"]},
 ses:[
 {t:"Session 1 · Lecture du texte",
  v:["☠️|deadly|mortel|dèd-li","📊|the death toll|le nombre de morts|ze dèz tol","🔬|a researcher|un chercheur|eu ri-seur-tcheur","💉|a vaccine|un vaccin|eu vak-sinn","🧬|to mutate|muter|tou miou-téït","🏆|a breakthrough|une avancée majeure|eu bréïk-srou"],
  txt:["Humans against viruses",[
   "1. Throughout history, viruses have killed more people than all wars together. They are tiny, invisible without a microscope, and they cannot live alone: they need the cells of another living thing to multiply.",
   "2. Smallpox was probably the deadliest of all. For thousands of years it killed and scarred millions of people. But in the eighteenth century, the English doctor Edward Jenner developed the first vaccine. After a huge worldwide campaign, smallpox was officially eradicated in 1980.",
   "3. In 1918, a flu pandemic spread around the world at the end of the First World War. Soldiers carried the virus from country to country, and it infected about a third of the world's population. It was one of the worst pandemics in history.",
   "4. More recently, COVID-19 showed how fast a virus can travel in a connected world. In a few months, it reached every continent. Schools closed, planes stopped flying, and researchers worked day and night.",
   "5. The good news is that science is faster than ever. Thanks to modern laboratories, vaccines that once took ten years to develop can now be ready in months. The fight is not over, because viruses mutate, but humans have never been better prepared."],
   "Texte écrit par Winners' English Center. Touchez un paragraphe pour l'écouter."],
  p:[{k:'qcm',c:"A · Répondez aux questions.",items:[["Why can't viruses live alone?","They need the cells of another living thing.","They need sunlight.","They need water only."],["Who developed the first vaccine?","Edward Jenner","Louis Pasteur","Laura Bennett"],["When was smallpox eradicated?","in 1980","in 1918","in 2020"],["How did the 1918 flu travel?","Soldiers carried it from country to country.","By mosquitoes","By dirty water"],["Why is the fight not over?","because viruses mutate","because there are no laboratories","because vaccines don't work"]]}],
  r:["Dates clés : <b>1796</b> (vaccin de Jenner), <b>1918</b> (grippe), <b>1980</b> (fin de la variole)."]},
 {t:"Session 2 · Vocabulaire et superlatifs",
  tab:["Le superlatif",["Adjectif","Règle","Superlatif"],[["deadly","adjectif court en -y : the + -iest","the deadliest"],["big","court : the + -est (consonne doublée)","the biggest"],["dangerous","long : the most + adj","the most dangerous"],["contagious","long : the most + adj","the most contagious"],["bad","irrégulier","the worst"],["good","irrégulier","the best"]]],
  p:[{k:'qcm',c:"A · Choisissez le superlatif.",items:[["Smallpox was … disease in history.","the deadliest","the most deadly of","the deadlier"],["This is … virus I know.","the most dangerous","the dangerousest","the more dangerous"],["The 1918 flu was one of … pandemics.","the worst","the baddest","the most bad"],["Vaccination is … way to stop viruses.","the best","the goodest","the most good"]]},
     {k:'mot',c:"B · Trouvez le mot du texte (MAJUSCULES).",items:[["very small (§1)","TINY"],["completely destroyed, removed forever (§2)","ERADICATED"],["change their genes (§5)","MUTATE"],["places where scientists work (§5)","LABORATORIES"]]}],
  r:["Superlatifs : <b>the deadliest, the most dangerous, the worst, the best</b>."]},
 {t:"Session 3 · After reading",
  sit:"Votre groupe présente un exposé en anglais : choisissez un virus du texte, dites quand il a frappé, ses conséquences et comment la science l'a combattu.",
  dire:["Smallpox was probably the deadliest virus in history. It killed millions of people. Thanks to the vaccine developed by Edward Jenner and a worldwide campaign, it was eradicated in 1980. Today, science is faster than ever.","",[["nommer un virus","smallpox|flu|covid|virus"],["donner une date","1980|1918|century|2020|years"],["donner des conséquences","killed|millions|deaths|infected|closed"],["expliquer la réponse de la science","vaccine|vaccines|eradicated|researchers|laboratories|science"]]],
  r:["Je sais <b>présenter un virus</b> de l'histoire avec des <b>dates</b> et des <b>superlatifs</b>."]}
 ]});

/* ---------- Lesson 5 · WRITING ---------- */
C('1ere_u3_l5',{t:"Writing an informal email",fr:"Écrire un email informel",skill:'WRITING',
 ctx:"Votre correspondant anglais, Josh, vient d'avoir le paludisme lors d'un voyage et vous écrit. Vous lui répondez par un email amical pour prendre de ses nouvelles et lui donner des conseils.",
 voc:"L'email amical : formules d'ouverture et de fin",
 fonc:["Connaître la structure d'un email informel","Utiliser les formules amicales (Dear…, Hi…, Take care, Best wishes)","Exprimer la sympathie et donner des conseils"],
 dico:["informal|informel|inn-for-meul","greeting|la formule d'appel|gri-ting","sympathy|la compassion|simm-pa-si","get well soon|bon rétablissement|guèt wèl soun","take care|prends soin de toi|téïk kèr","best wishes|amitiés|bèst wi-chiz"],
 lex:{cats:[
   ["La structure",["the subject line|l'objet","the greeting (Hi Josh, / Dear Josh,)|la formule d'appel","the opening|l'introduction","the body|le corps du message","the closing (Take care, Best wishes)|la formule de fin","your first name|votre prénom"]],
   ["Exprimer la sympathie",["I'm sorry to hear that…|Je suis désolé(e) d'apprendre que…","I hope you feel better.|J'espère que tu vas mieux.","Get well soon!|Bon rétablissement !","I was worried about you.|Je m'inquiétais pour toi."]],
   ["Style informel",["contractions (I'm, don't, you'll)|les contractions","Thanks for your email.|Merci pour ton email.","Write back soon!|Réponds-moi vite !","Say hello to your family.|Dis bonjour à ta famille."]]],
  expr:["Hi Josh,|Salut Josh,","Thanks for your email.|Merci pour ton email.","I'm so sorry to hear that…|Je suis vraiment désolé(e) d'apprendre que…","If I were you, I would…|À ta place, je…","Take care and write back soon!|Prends soin de toi et réponds-moi vite !"],
  phr:["I'm so sorry to hear that you caught malaria.|Je suis vraiment désolé(e) d'apprendre que tu as attrapé le paludisme.","If I were you, I would rest a lot.|À ta place, je me reposerais beaucoup.","Get well soon!|Bon rétablissement !"],
  gram:[["Conseil : If I were you, I would + verbe","If I were you, I would drink a lot of water.","À ta place, je boirais beaucoup d'eau."],["Contractions de l'email informel","I'm, you're, don't, can't, I'll","je suis, tu es, ne… pas, ne peux pas, je vais"]],
  prat:["Traduisez : À ta place, je me reposerais.|If I were you, I would rest.","Traduisez : Bon rétablissement !|Get well soon!"]},
 ses:[
 {t:"Session 1 · La structure d'un email informel",
  txt:["Josh's email",[
   "Subject: Back home… but ill!",
   "Hi mate,",
   "How are you? Sorry I didn't write last week. I came back from my trip on Sunday, but on Tuesday I had a terrible headache and a high fever. My mum took me to the doctor, and guess what? I've got malaria! I forgot to take my tablets during the trip, and I didn't use my mosquito net.",
   "I'm a bit better now, but I'm still very tired and I can't go to school this week. I'm so bored!",
   "Write back soon and tell me your news. Josh"],
   "Lisez l'email de Josh : repérez l'objet, la formule d'appel, le corps et la formule de fin."],
  p:[{k:'qcm',c:"A · Comprenez l'email de Josh.",items:[["What happened to Josh?","He caught malaria.","He broke his leg.","He lost his passport."],["What were his symptoms?","a headache and a high fever","a rash and a cough","a sore throat only"],["Why did he get ill?","He didn't take his tablets or use his mosquito net.","He drank dirty water.","He ate bad food."],["How does he feel now?","a bit better but very tired","completely cured","very happy"]]},
     {k:'qcm',c:"B · La structure : associez.",items:[["« Hi mate, »","the greeting","the closing","the subject"],["« Back home… but ill! »","the subject line","the greeting","the body"],["« Write back soon… Josh »","the closing","the opening","the subject"]]}],
  r:["Email informel : <b>objet → Hi… , → corps → Take care / Write back soon → prénom</b>.","Style : <b>contractions</b> (I'm, can't) et ton amical."]},
 {t:"Session 2 · Let's write",
  sit:"Répondez à Josh par un email amical : dites que vous êtes désolé(e), demandez de ses nouvelles, donnez-lui des conseils pour guérir et pour éviter le paludisme à l'avenir, puis terminez amicalement.",
  w:{consigne:"Écrivez un email informel de 90 à 120 mots pour répondre à Josh.",min:90,max:120,
   etapes:["Écrivez un objet : Subject: …","Commencez par : Hi Josh, / Dear Josh,","Remerciez-le et exprimez votre sympathie : I'm so sorry to hear that…","Donnez 2 ou 3 conseils : You should… / If I were you, I would…","Donnez une petite nouvelle de vous.","Terminez : Get well soon! / Take care, / Best wishes, + votre prénom."],
   cles:[["saluer","hi|dear|hello"],["exprimer la sympathie","sorry|hope you|get well|feel better"],["donner des conseils","should|if i were you|would|had better"],["parler de prévention","mosquito net|tablets|still water|doctor|rest|water"],["terminer amicalement","take care|best wishes|write back|see you|love"]],
   modele:"Subject: Get well soon! Hi Josh, thanks for your email. I'm so sorry to hear that you caught malaria! I hope you feel better now. You should rest a lot, drink plenty of water and take all your medicine, even when you feel better. If I were you, I would also eat fruit to get my strength back. Next time you travel, don't forget your tablets, and always sleep under a mosquito net. Here, everything is fine. We had our English test yesterday and I got a good mark! I'll call you at the weekend. Take care and get well soon! Best wishes, Alex"},
  r:["Je sais <b>écrire un email informel</b> pour prendre des nouvelles et donner des conseils."]}
 ]});

/* ---------- Lesson 6 · LANGUAGE FOCUS ---------- */
C('1ere_u3_l6',{t:"Language focus : phrasal verbs with « out », connotation and denotation",fr:"Grammaire : phrasal verbs avec « out », connotation et dénotation",skill:'LANGUAGE FOCUS',
 ctx:"Fin de l'unité 3. Vous revoyez les phrasal verbs avec « out » et apprenez à distinguer le sens premier d'un mot (dénotation) de ce qu'il suggère (connotation).",
 voc:"Les phrasal verbs avec « out » ; connotation positive et négative",
 fonc:["Comprendre et employer des phrasal verbs avec « out »","Distinguer dénotation et connotation","Choisir un mot positif, neutre ou négatif selon le contexte"],
 dico:["connotation|la connotation|ko-no-téï-cheunn","denotation|la dénotation|di-no-téï-cheunn","positive|positif|po-zi-tiv","negative|négatif|nè-ga-tiv","neutral|neutre|niou-treul"],
 lex:{cats:[
   ["Les phrasal verbs avec « out »",["to break out|éclater (épidémie, guerre)","to wipe out|anéantir","to find out|découvrir","to carry out|réaliser, mener (une étude)","to run out of|manquer de","to pass out|s'évanouir","to stay out|rester dehors","to point out|faire remarquer","to work out|trouver (une solution), faire du sport","to die out|disparaître, s'éteindre"]],
   ["Connotation",["slim (+) / thin (neutre) / skinny (−)|mince / maigre / maigrichon","curious (+) / nosy (−)|curieux / indiscret","confident (+) / arrogant (−)|sûr de soi / arrogant","thrifty (+) / stingy (−)|économe / radin","home (+) / house (neutre)|le foyer / la maison"]]],
  expr:["The word… has a positive connotation.|Le mot… a une connotation positive.","It literally means…|Cela veut dire littéralement…","It suggests…|Cela suggère…"],
  phr:["An epidemic of cholera broke out after the floods.|Une épidémie de choléra a éclaté après les inondations.","Researchers carried out a study on malaria.|Des chercheurs ont mené une étude sur le paludisme.","The hospital ran out of medicine.|L'hôpital a manqué de médicaments.","She passed out because of the fever.|Elle s'est évanouie à cause de la fièvre."],
  gram:[["Phrasal verb avec out : verbe + out (+ complément)","The disease broke out in May.","La maladie a éclaté en mai."],["Dénotation = sens du dictionnaire ; connotation = sentiment associé","« home » = a place to live + warmth, family","« home » = un lieu de vie + chaleur, famille"]],
  prat:["Donnez le phrasal verb : découvrir|find out","Donnez le phrasal verb : manquer de|run out of","Donnez le mot positif : skinny → …|slim"]},
 ses:[
 {t:"Session 1 · Phrasal verbs avec « out »",
  v:["💥|break out|éclater|bréïk aout","🔍|find out|découvrir|faïnnd aout","🧪|carry out|réaliser, mener|ka-ri aout","🫙|run out of|manquer de|reunn aout ov","😵|pass out|s'évanouir|pass aout","🦕|die out|disparaître|daï aout"],
  s:["💥|An epidemic broke out after the floods.|Une épidémie a éclaté après les inondations.|eunn è-pi-dè-mik brok aout af-teur ze fleudz","🧪|Researchers carried out a study.|Des chercheurs ont mené une étude.|ri-seur-tcheurz ka-rid aout eu steu-di"],
  p:[{k:'qcm',c:"A · Choisissez le bon phrasal verb.",items:[["A cholera epidemic … after the floods.","broke out","found out","passed out"],["The scientists … a study on the new virus.","carried out","ran out","died out"],["The hospital has … of medicine.","run out","broken out","carried out"],["She … because of the high fever.","passed out","found out","worked out"],["Doctors are trying to … where the disease came from.","find out","break out","die out"],["Smallpox was completely … thanks to vaccination.","wiped out","carried out","passed out"]]},
     {k:'qcm',c:"B · Trouvez le synonyme.",items:[["break out","start suddenly","stop","hide"],["find out","discover","lose","forget"],["carry out","conduct, perform","carry a bag","go outside"],["die out","disappear","grow","appear"]]}],
  r:["Phrasal verbs avec out : <b>break out, wipe out, find out, carry out, run out of, pass out, die out</b>."]},
 {t:"Session 2 · Connotation et dénotation",
  tab:["Denotation vs connotation",["Mot","Dénotation (sens premier)","Connotation"],[["home","a place where you live","positive : warmth, family, safety"],["slim","not fat","positive"],["skinny","very thin","negative"],["curious","wanting to know","positive"],["nosy","wanting to know other people's business","negative"],["thrifty / stingy","careful with money","thrifty + / stingy −"]],"La <b>dénotation</b> est le sens du dictionnaire ; la <b>connotation</b> est l'émotion ou le jugement que le mot suggère."],
  p:[{k:'qcm',c:"Choisissez le mot à connotation POSITIVE.",items:[["not fat","slim","skinny","bony"],["careful with money","thrifty","stingy","mean"],["sure of oneself","confident","arrogant","bossy"],["wanting to learn","curious","nosy","intrusive"],["where you live with your family","home","building","place"]]},
     {k:'qcm',c:"Positif, neutre ou négatif ?",items:[["stingy","negative","positive","neutral"],["house","neutral","negative","positive"],["arrogant","negative","positive","neutral"],["generous","positive","negative","neutral"]]}],
  r:["<b>Dénotation</b> = sens premier. <b>Connotation</b> = positif, neutre ou négatif."]},
 {t:"Session 3 · Réinvestissement",
  p:[{k:'trou',c:"Complétez le bulletin de santé.",t:"Last month, a cholera epidemic [1] out in a small village after heavy floods. Doctors [2] out that the villagers were drinking river water. The health centre quickly [3] out of medicine, and several children [4] out because of the fever. Fortunately, a vaccination campaign was [5] out, and the disease is now under control.",o:[["broke","broken","breaks"],["found","find","founded"],["ran","run","runs"],["passed","pass","past"],["carried","carry","carrying"]]}],
  dire:["Last year, an epidemic broke out in a village. Doctors found out that people were drinking dirty water. They carried out a vaccination campaign, and the disease was wiped out.","",[["utiliser break out","broke out|break out"],["utiliser find out","found out|find out"],["utiliser carry out","carried out|carry out"],["conclure","wiped out|under control|stopped|disappeared"]]],
  r:["Je sais <b>raconter une épidémie</b> avec des <b>phrasal verbs</b>."]}
 ]});

/* ---------- Unit 3 · REVIEW ---------- */
C('1ere_u3_rev',{t:"Unit 3 summary",fr:"Révision de l'unité 3",skill:'UNIT REVIEW',
 ctx:"Fin de l'unité 3 « Deadly viruses and diseases ». Révisez puis faites votre auto-évaluation.",
 voc:"Tout le vocabulaire de l'unité 3 (maladies, symptômes, prévention, virus)",
 fonc:["Réviser le vocabulaire de la santé","Réviser should, had better, must, mustn't, don't have to","Réviser les superlatifs et les phrasal verbs avec out","S'auto-évaluer"],
 dico:["review|révision|ri-viou","self-evaluation|auto-évaluation|sèlf i-va-liou-éï-cheunn"],
 lex:{cats:[["Les mots-clés de l'unité",["a symptom|un symptôme","a fever|de la fièvre","contagious|contagieux","to spread|se propager","a vaccine|un vaccin","antibiotics|les antibiotiques","a mosquito net|une moustiquaire","an outbreak|une épidémie","to eradicate|éradiquer"]]],
  expr:["You had better see a doctor.|Vous feriez mieux de consulter un médecin.","Prevention is better than cure.|Mieux vaut prévenir que guérir."],
  phr:["You mustn't drink dirty water.|Vous ne devez pas boire d'eau sale."],
  gram:[["had better + verbe","You had better rest.","Vous feriez mieux de vous reposer."],["must / mustn't / don't have to","You don't have to buy sanitiser.","Vous n'êtes pas obligé d'acheter du gel."]],
  prat:["Donnez le phrasal verb : éclater|break out","Donnez le superlatif : deadly|the deadliest"]},
 ses:[
 {t:"Session 1 · Vocabulaire",
  p:[{k:'qcm',c:"Choisissez le bon mot.",items:[["A sign of a disease, like fever or cough","a symptom","a vaccine","a germ"],["It passes easily from person to person","contagious","healthy","balanced"],["It protects you against malaria at night","a mosquito net","a mask","soap"],["Medicine that kills bacteria","antibiotics","vaccines","sanitiser"],["To destroy a disease completely","to eradicate","to spread","to infect"]]},
     {k:'mot',c:"Écrivez le mot (MAJUSCULES).",items:[["la fièvre","FEVER"],["la toux","COUGH"],["un vaccin","VACCINE"],["le savon","SOAP"]]}],
  r:["Je révise : <b>symptom, fever, cough, contagious, vaccine, antibiotics, mosquito net</b>."]},
 {t:"Session 2 · Grammaire",
  p:[{k:'qcm',c:"Choisissez la bonne forme.",items:[["You had better … a doctor.","see","to see","seeing"],["You … drink river water without boiling it.","mustn't","don't have to","must"],["You … buy expensive soap.","don't have to","mustn't","must"],["Malaria … by mosquitoes.","is transmitted","transmits","is transmitting by"],["Smallpox was … disease in history.","the deadliest","the most deadly of","deadlier"],["A cholera epidemic … after the floods.","broke out","found out","passed out"],["If I were you, I … rest.","would","will","am"]]}],
  r:["Je révise <b>had better, must, mustn't, don't have to, superlatifs, phrasal verbs avec out</b>."]},
 {t:"Session 3 · Let's self-evaluate",
  tab:["Now, I can… (Oui : 3 / Plus ou moins : 2 / Non : 1)",["Now, I can…","Leçon"],[["talk about diseases and give advice","Lesson 1"],["explain how infectious diseases spread","Lesson 2"],["give rules with must, mustn't, don't have to","Lesson 3"],["present a deadly virus with superlatives","Lesson 4"],["write an informal email","Lesson 5"],["use phrasal verbs with out","Lesson 6"]]],
  dire:["Now, I can talk about diseases, their symptoms and how to prevent them. I can give advice with should and had better, and I can write an informal email to a friend.","",[["parler des maladies","disease|diseases|symptoms|malaria|virus|viruses"],["parler de prévention","prevent|advice|should|had better|vaccine"],["dire ce que vous savez faire","i can|now"]]],
  r:["Je fais mon <b>auto-évaluation</b>.","Prochaine étape : l'unité 4 « Crime and violence »."]}
 ]});

/* ======================= UNIT 4 : CRIME AND VIOLENCE ======================= */

/* ---------- Lesson 1 · SPEAKING ---------- */
C('1ere_u4_l1',{t:"Violence at school",fr:"La violence à l'école",skill:'SPEAKING',
 ctx:"Après une bagarre dans la cour, le conseil des délégués de votre lycée organise une réunion sur la violence à l'école. Chaque délégué doit présenter les formes de violence, leurs causes et des solutions.",
 voc:"Les formes de violence à l'école et les solutions",
 fonc:["Nommer les formes de violence à l'école","Exprimer son opinion et son désaccord poliment","Proposer des solutions"],
 dico:["violence|la violence|vaï-o-lenns","bullying|le harcèlement|bou-li-ing","bully|un harceleur|bou-li","fight|une bagarre|faït","threat|une menace|srèt","victim|une victime|vik-timm","to insult|insulter|tou inn-seult","discipline|la discipline|di-si-plinn"],
 lex:{cats:[
   ["Les formes de violence",["a fight|une bagarre","bullying|le harcèlement","cyberbullying|le cyberharcèlement","verbal abuse|les insultes, la violence verbale","a threat|une menace","racketeering|le racket","vandalism|le vandalisme","corporal punishment|les châtiments corporels"]],
   ["Les personnes",["a bully|un harceleur","a victim|une victime","a witness|un témoin","a school counsellor|un conseiller d'éducation","a class delegate|un délégué de classe","the school authorities|la direction"]],
   ["Les solutions",["to report|signaler","to raise awareness|sensibiliser","to set up a club|créer un club","to punish|punir","dialogue|le dialogue","peer mediation|la médiation par les pairs","school rules|le règlement intérieur"]]],
  expr:["In my opinion,…|À mon avis,…","I agree with you.|Je suis d'accord avec toi.","I'm afraid I disagree.|Je crains de ne pas être d'accord.","That's a good point, but…|C'est juste, mais…","What do you think about…?|Que pensez-vous de… ?","We could… / Why not…?|Nous pourrions… / Pourquoi pas… ?"],
  phr:["Bullying can destroy a student's self-confidence.|Le harcèlement peut détruire la confiance en soi d'un élève.","Victims should report bullying to an adult.|Les victimes devraient signaler le harcèlement à un adulte.","I'm afraid I disagree: punishment alone is not enough.|Je ne suis pas d'accord : la punition seule ne suffit pas.","We could set up a peer mediation club.|Nous pourrions créer un club de médiation."],
  gram:[["Donner son avis : In my opinion / I think + phrase","In my opinion, dialogue is the best solution.","À mon avis, le dialogue est la meilleure solution."],["Désaccord poli : I'm afraid I disagree / I see your point, but…","I see your point, but I don't agree.","Je comprends ton point de vue, mais je ne suis pas d'accord."],["Suggestion : could / Why not + verbe ?","Why not invite a counsellor?","Pourquoi ne pas inviter un conseiller ?"]],
  prat:["Traduisez : À mon avis, le harcèlement est grave.|In my opinion, bullying is serious.","Traduisez : Les victimes devraient le signaler.|Victims should report it.","Donnez le mot anglais : un témoin|a witness","Donnez le mot anglais : une bagarre|a fight"]},
 ses:[
 {t:"Session 1 · Lead-in : les formes de violence",
  v:["👊|a fight|une bagarre|eu faït","😢|bullying|le harcèlement|bou-li-ing","📱|cyberbullying|le cyberharcèlement|saï-beur bou-li-ing","🗯️|verbal abuse|la violence verbale|veur-beul a-biouss","⚠️|a threat|une menace|eu srèt","🧑‍⚖️|a witness|un témoin|eu wit-nèss","🙋|a victim|une victime|eu vik-timm","🤝|peer mediation|la médiation|pir mi-di-éï-cheunn"],
  s:["💬|In my opinion, bullying is a serious problem.|À mon avis, le harcèlement est un grave problème.|inn maï o-pi-nieunn, bou-li-ing iz eu si-ri-euss pro-bleum","📣|Victims should report bullying to an adult.|Les victimes devraient signaler le harcèlement à un adulte.|vik-timmz choud ri-port bou-li-ing tou eunn a-deult"],
  p:[{k:'qcm',c:"Choisissez le mot qui correspond.",items:[["Hurting someone again and again, on purpose","bullying","a fight","a witness"],["Insulting and humiliating someone online","cyberbullying","vandalism","discipline"],["A person who sees a violent act","a witness","a bully","a victim"],["Damaging school property on purpose","vandalism","racketeering","mediation"],["Taking money from a student by force","racketeering","bullying online","a threat"]]}],
  r:["Formes de violence : <b>fight, bullying, cyberbullying, verbal abuse, threat, racketeering, vandalism</b>."]},
 {t:"Session 2 · Donner son avis et débattre",
  tab:["Accord et désaccord",["Fonction","Expressions"],[["Donner son avis","In my opinion,… / I think that… / As far as I'm concerned,…"],["Être d'accord","I agree with you. / You're right. / Exactly!"],["Être en désaccord (poliment)","I'm afraid I disagree. / I see your point, but… / I'm not sure about that."],["Proposer","We could… / Why not…? / What about + -ing?"]]],
  d:["Delegate 1|In my opinion, bullies should be expelled from school.","Delegate 2|I see your point, but I'm afraid I disagree. Punishment alone is not enough.","Delegate 1|So what do you suggest?","Delegate 2|We could set up a peer mediation club, and the victims should feel free to report.","Delegate 1|You're right. Talking is better than fighting."],
  p:[{k:'qcm',c:"Choisissez l'expression qui convient.",items:[["Pour être poliment en désaccord :","I'm afraid I disagree.","Shut up!","You're completely stupid."],["Pour donner son avis :","In my opinion,…","Yesterday,…","Although,…"],["Pour proposer :","Why not invite a counsellor?","I disagree.","You're right."],["Pour être d'accord :","Exactly!","I'm not sure about that.","I see your point, but…"]]}],
  r:["Débattre : <b>In my opinion, I agree, I'm afraid I disagree, I see your point but…</b>"]},
 {t:"Session 3 · Let's communicate",
  sit:"Lors de la réunion du conseil des délégués, vous présentez la violence à l'école : citez des formes de violence, donnez une cause, et proposez au moins deux solutions.",
  dire:["In my opinion, violence at school is a serious problem. There are fights, bullying and cyberbullying. One cause is peer pressure. We could set up a peer mediation club, and victims should report bullying to an adult.","",[["donner son avis","in my opinion|i think|as far as i'm concerned"],["citer des formes de violence","fight|fights|bullying|cyberbullying|insults|threats|racketeering|vandalism"],["donner une cause","cause|because|peer pressure|drugs|films|jealousy"],["proposer des solutions","could|should|club|mediation|report|dialogue|rules|why not"]]],
  r:["Je sais <b>débattre de la violence à l'école</b> et proposer des solutions."]}
 ]});

/* ---------- Lesson 2 · LISTENING ---------- */
C('1ere_u4_l2',{t:"Gender-based violence",fr:"Les violences basées sur le genre",skill:'LISTENING',
 ctx:"À l'occasion de la Journée internationale pour l'élimination de la violence à l'égard des femmes, les élèves de 1ère écoutent une interview radio pour préparer une campagne de sensibilisation.",
 voc:"Les violences basées sur le genre (VBG) : formes, conséquences, aide",
 fonc:["Comprendre une interview sur un sujet de société","Identifier les formes de violence et les aides possibles","Exprimer l'indignation et l'engagement"],
 dico:["gender|le genre|djènn-deur","abuse|les violences, les abus|a-biouss","harassment|le harcèlement|ha-rass-meunt","equality|l'égalité|i-kwo-li-ti","survivor|une survivante, une victime|seur-vaï-veur","helpline|une ligne d'écoute|hèlp-laïnn","consent|le consentement|konn-sènt","to speak up|prendre la parole, dénoncer|tou spik eup"],
 lex:{cats:[
   ["Les formes de violence",["physical violence|la violence physique","psychological violence|la violence psychologique","economic violence|la violence économique","sexual harassment|le harcèlement sexuel","forced marriage|le mariage forcé","domestic violence|la violence conjugale"]],
   ["Les conséquences",["injuries|les blessures","fear|la peur","depression|la dépression","to drop out of school|abandonner l'école","low self-esteem|une faible estime de soi"]],
   ["L'aide et les droits",["to speak up|dénoncer, en parler","a helpline|une ligne d'écoute","a social worker|un travailleur social","the police|la police","gender equality|l'égalité des genres","human rights|les droits humains","to support|soutenir"]]],
  expr:["It is unacceptable that…|Il est inacceptable que…","Nobody deserves to…|Personne ne mérite de…","We must break the silence.|Nous devons briser le silence.","If you are a victim, talk to…|Si vous êtes victime, parlez à…"],
  phr:["Violence is never the victim's fault.|La violence n'est jamais la faute de la victime.","Victims should talk to a trusted adult or call a helpline.|Les victimes devraient parler à un adulte de confiance ou appeler une ligne d'écoute.","Boys and girls have the same rights.|Les garçons et les filles ont les mêmes droits."],
  gram:[["Indignation : It is unacceptable that + phrase","It is unacceptable that girls are forced to marry.","Il est inacceptable que des filles soient forcées à se marier."],["Nobody / No one + verbe au singulier","Nobody deserves to be hurt.","Personne ne mérite d'être blessé."]],
  prat:["Traduisez : La violence n'est jamais la faute de la victime.|Violence is never the victim's fault.","Donnez le mot anglais : une ligne d'écoute|a helpline","Donnez le mot anglais : l'égalité|equality"]},
 ses:[
 {t:"Session 1 · Before listening",
  v:["⚖️|gender equality|l'égalité des genres|djènn-deur i-kwo-li-ti","🚫|abuse|les violences|a-biouss","📞|a helpline|une ligne d'écoute|eu hèlp-laïnn","🗣️|to speak up|dénoncer, en parler|tou spik eup","🤝|to support|soutenir|tou seu-port","🛡️|human rights|les droits humains|hiou-meunn raïts"],
  p:[{k:'qcm',c:"Répondez.",items:[["Gender-based violence is violence against someone…","because of their gender","because of their age only","because of the weather"],["Who can a victim talk to first?","a trusted adult, a teacher or a helpline","nobody","the bully"],["Is violence ever the victim's fault?","No, never.","Yes, sometimes."]]}],
  r:["Les VBG : des violences liées au <b>genre</b>. La victime n'est <b>jamais</b> responsable."]},
 {t:"Session 2 · Let's listen",
  ec:["Youth Voices — Radio interview","Écoutez l'interview une première fois pour l'idée générale, puis une deuxième fois pour répondre aux questions.",[
   "Presenter|Welcome to Youth Voices. Today we are talking about gender-based violence with Ms Grace Taylor, a social worker. Ms Taylor, what is gender-based violence?",
   "Ms Taylor|It is any violence directed at a person because of their gender. Women and girls are the main victims, but boys can be victims too.",
   "Presenter|What forms does it take?",
   "Ms Taylor|It can be physical, like hitting. It can be psychological, like insults and threats. It can be economic, when someone controls all the money of their partner. Forced marriage and sexual harassment are also forms of gender-based violence.",
   "Presenter|What are the consequences for young people?",
   "Ms Taylor|Fear, injuries, depression… Some girls drop out of school. The victims lose their self-esteem. That is why we must break the silence.",
   "Presenter|What would you tell a student who is a victim?",
   "Ms Taylor|It is never your fault. Talk to a trusted adult, a teacher, a school counsellor, or call a helpline. You are not alone, and there are people ready to help you.",
   "Presenter|Thank you, Ms Taylor."]],
  p:[{k:'qcm',c:"A · L'idée générale.",items:[["The interview is mainly about…","the forms and consequences of gender-based violence and how to get help","a football competition","how to become a police officer"]]},
     {k:'qcm',c:"B · Vrai ou faux ?",items:[["Ms Taylor is a social worker.","True","False"],["Only girls can be victims.","False","True"],["Controlling all the money of a partner is economic violence.","True","False"],["Some victims drop out of school.","True","False"],["Ms Taylor says the victim is sometimes responsible.","False","True"]]},
     {k:'qcm',c:"C · Associez chaque exemple à sa forme de violence.",items:[["hitting someone","physical violence","economic violence","psychological violence"],["insults and threats","psychological violence","physical violence","economic violence"],["controlling all the money","economic violence","physical violence","psychological violence"]]}],
  r:["Formes : <b>physical, psychological, economic</b>, harcèlement, mariage forcé.","Conseil : <b>talk to a trusted adult, call a helpline</b>."]},
 {t:"Session 3 · After listening",
  sit:"Votre classe prépare une campagne de sensibilisation pour le lycée. Présentez un message court : ce que sont les VBG, une conséquence, et ce qu'une victime peut faire.",
  dire:["Gender-based violence is violence against a person because of their gender. It can be physical, psychological or economic. It can make victims drop out of school. If you are a victim, it is never your fault: talk to a trusted adult or call a helpline.","",[["définir","gender|violence"],["citer une forme","physical|psychological|economic|harassment|forced marriage|insults"],["donner une conséquence","fear|depression|drop out|injuries|self-esteem"],["dire quoi faire","talk to|helpline|trusted adult|teacher|counsellor|speak up|not your fault"]]],
  r:["Je sais <b>sensibiliser</b> aux violences basées sur le genre et dire où trouver de l'aide."]}
 ]});

/* ---------- Lesson 3 · READING 1 ---------- */
C('1ere_u4_l3',{t:"Hate crimes",fr:"Les crimes de haine",skill:'READING',
 ctx:"Pour un débat sur la tolérance, les élèves de 1ère lisent un article sur les crimes de haine et sur la façon dont certains pays les combattent.",
 voc:"Les crimes de haine, la discrimination et la tolérance",
 fonc:["Comprendre un article sur un sujet de société","Repérer des définitions et des exemples","Exprimer la cause avec « because of » et « due to »"],
 dico:["hate crime|un crime de haine|héït kraïm","prejudice|un préjugé|prè-djou-dis","discrimination|la discrimination|dis-kri-mi-néï-cheunn","race|l'origine, la race|réïss","religion|la religion|ri-li-djeunn","tolerance|la tolérance|to-leu-reunns","law|la loi|lo","offender|un délinquant, un auteur d'infraction|o-fènn-deur"],
 lex:{cats:[
   ["Les crimes de haine",["a hate crime|un crime de haine","prejudice|un préjugé","discrimination|la discrimination","racism|le racisme","to target|viser","an offender|l'auteur d'un délit","graffiti|des graffitis (injurieux)"]],
   ["Les motifs",["race|l'origine","religion|la religion","disability|le handicap","nationality|la nationalité","skin colour|la couleur de peau"]],
   ["La réponse de la société",["a law|une loi","a harsher sentence|une peine plus lourde","to report a crime|signaler un crime","tolerance|la tolérance","respect|le respect","diversity|la diversité"]]],
  expr:["because of + nom|à cause de","due to + nom|en raison de","A hate crime is a crime that…|Un crime de haine est un crime qui…","Nobody should be attacked because of…|Personne ne devrait être attaqué à cause de…"],
  phr:["A hate crime is a crime motivated by prejudice.|Un crime de haine est un crime motivé par un préjugé.","He was attacked because of his religion.|Il a été attaqué à cause de sa religion.","Diversity makes a country stronger.|La diversité rend un pays plus fort."],
  gram:[["because + phrase / because of + nom","She was insulted because of her skin colour.","Elle a été insultée à cause de sa couleur de peau."],["due to + nom (plus formel)","The law was changed due to these attacks.","La loi a été changée en raison de ces attaques."]],
  prat:["Traduisez : Il a été attaqué à cause de sa nationalité.|He was attacked because of his nationality.","Donnez le mot anglais : un préjugé|prejudice","Donnez le mot anglais : la tolérance|tolerance"]},
 ses:[
 {t:"Session 1 · Lecture du texte",
  v:["💢|a hate crime|un crime de haine|eu héït kraïm","🧠|prejudice|un préjugé|prè-djou-dis","🚷|discrimination|la discrimination|dis-kri-mi-néï-cheunn","⚖️|a law|une loi|eu lo","🌈|diversity|la diversité|daï-veur-si-ti","🤝|tolerance|la tolérance|to-leu-reunns"],
  txt:["When hatred becomes a crime",[
   "1. Imagine a young man who is beaten in the street, not because he stole anything, but simply because of the colour of his skin. This is what the law calls a hate crime: a crime motivated by prejudice against a group of people.",
   "2. Hate crimes can target people because of their race, religion, nationality, disability or gender. They take many forms: insults, threats, graffiti on a place of worship, damage to property and, in the worst cases, physical attacks.",
   "3. In the United States, the authorities record thousands of hate crimes every year. After several violent attacks, Congress passed laws that give harsher sentences to offenders when a crime is motivated by hatred. The idea is simple: such crimes hurt not only one victim but a whole community.",
   "4. However, laws are not enough. Many victims never report what happened to them, due to fear or shame. Experts believe that education is the best weapon. When children learn to respect differences at school, they are less likely to become hateful adults.",
   "5. Diversity is a strength. A society where people of different origins and beliefs live together in respect is richer, safer and more creative."],
   "Texte écrit par Winners' English Center. Touchez un paragraphe pour l'écouter."],
  p:[{k:'qcm',c:"A · Répondez aux questions.",items:[["What is a hate crime?","a crime motivated by prejudice against a group","a crime committed at night","a crime against the government"],["Which is NOT a form of hate crime mentioned in the text?","stealing a car","insults","graffiti on a place of worship"],["What did Congress do?","It passed laws with harsher sentences.","It closed schools.","It stopped all trials."],["Why do many victims not report hate crimes?","due to fear or shame","because they are happy","because it is forbidden"],["According to experts, what is the best weapon?","education","prison","money"]]}],
  r:["Un <b>hate crime</b> = un crime motivé par un <b>préjugé</b> (race, religion, nationalité, handicap, genre)."]},
 {t:"Session 2 · Vocabulaire et grammaire",
  p:[{k:'mot',c:"A · Trouvez le mot du texte (MAJUSCULES).",items:[["hit many times (§1)","BEATEN"],["aim at, attack (§2)","TARGET"],["more severe punishments (§3)","HARSHER"],["a feeling of embarrassment (§4)","SHAME"],["a positive quality, a force (§5)","STRENGTH"]]},
     {k:'qcm',c:"B · because, because of ou due to ?",items:[["He was insulted … his religion.","because of","because","so"],["Many victims stay silent … they are afraid.","because","because of","due to"],["The law changed … the attacks.","due to","because","although"],["She was attacked … she was different.","because","because of","due to"]]}],
  r:["<b>because</b> + phrase ; <b>because of / due to</b> + nom."]},
 {t:"Session 3 · After reading",
  sit:"Pendant le débat sur la tolérance, expliquez ce qu'est un crime de haine, donnez un exemple et proposez une solution.",
  dire:["A hate crime is a crime motivated by prejudice. For example, a person can be attacked because of his religion or the colour of his skin. In my opinion, education is the best solution: children must learn to respect differences.","",[["définir","hate crime|prejudice|motivated"],["donner un exemple","because of|religion|race|skin|nationality|disability"],["proposer une solution","education|respect|tolerance|law|report|diversity"]]],
  r:["Je sais <b>expliquer un crime de haine</b> et défendre la <b>tolérance</b>."]}
 ]});

/* ---------- Lesson 4 · READING 2 ---------- */
C('1ere_u4_l4',{t:"Cybercrime",fr:"La cybercriminalité",skill:'READING',
 ctx:"Plusieurs élèves de votre lycée ont été victimes d'arnaques sur internet. Le club Informatique vous demande de lire un article sur la cybercriminalité pour rédiger des conseils de sécurité.",
 voc:"La cybercriminalité et la sécurité en ligne",
 fonc:["Comprendre un article sur la cybercriminalité","Former des mots composés (password, website…)","Donner des conseils de sécurité"],
 dico:["cybercrime|la cybercriminalité|saï-beur-kraïm","scam|une arnaque|skam","scammer|un arnaqueur|ska-meur","password|un mot de passe|pass-weurd","hacker|un pirate informatique|ha-keur","to hack|pirater|tou hak","personal data|les données personnelles|peur-so-neul déï-ta","fake|faux|féïk"],
 lex:{cats:[
   ["La cybercriminalité",["a scam|une arnaque","online fraud|la fraude en ligne","identity theft|l'usurpation d'identité","phishing|l'hameçonnage","a fake account|un faux compte","to hack an account|pirater un compte","a virus / malware|un virus / un logiciel malveillant"]],
   ["Les mots composés",["password|mot de passe","website|site web","smartphone|smartphone","network|réseau","username|nom d'utilisateur","software|logiciel","firewall|pare-feu"]],
   ["Se protéger",["a strong password|un mot de passe robuste","to update|mettre à jour","to block|bloquer","to report|signaler","never share…|ne jamais partager…","two-step verification|la double authentification"]]],
  expr:["Be careful with…|Faites attention à…","Never share your…|Ne partagez jamais votre…","If something looks too good to be true, it probably is.|Si c'est trop beau pour être vrai, c'est sans doute faux.","Report it to…|Signalez-le à…"],
  phr:["Scammers send fake messages to steal money.|Les arnaqueurs envoient de faux messages pour voler de l'argent.","Never share your password with anyone.|Ne partagez jamais votre mot de passe.","Use a strong password with letters, numbers and symbols.|Utilisez un mot de passe robuste avec des lettres, des chiffres et des symboles."],
  gram:[["Nom composé : nom + nom (le 1er précise le 2e)","a password, a website, a phone number","un mot de passe, un site web, un numéro de téléphone"],["Impératif négatif : Never / Don't + verbe","Never click on unknown links.","Ne cliquez jamais sur des liens inconnus."]],
  prat:["Traduisez : Ne partagez jamais votre mot de passe.|Never share your password.","Donnez le mot anglais : une arnaque|a scam","Donnez le mot anglais : pirater|to hack"]},
 ses:[
 {t:"Session 1 · Lecture du texte",
  v:["💻|cybercrime|la cybercriminalité|saï-beur-kraïm","🎣|phishing|l'hameçonnage|fi-ching","🔑|a password|un mot de passe|eu pass-weurd","🕵️|a hacker|un pirate informatique|eu ha-keur","🎭|a fake account|un faux compte|eu féïk a-kaount","🛡️|two-step verification|la double authentification|tou stèp vè-ri-fi-kéï-cheunn"],
  txt:["Crime without borders",[
   "1. Twenty years ago, a thief needed to break into your house to steal your money. Today, he can do it from the other side of the world, with just a smartphone and an internet connection. This is cybercrime, and it is growing fast everywhere.",
   "2. The most common form is the online scam. A message promises you a prize, a job abroad or a scholarship, but first you must pay a small fee or send your personal data. Once you pay, the scammer disappears.",
   "3. Another danger is phishing. You receive an email or a text that looks like it comes from your bank or mobile money company. It asks you to click on a link and type your password. In fact, the website is fake, and the hackers now control your account.",
   "4. Young people are frequent targets because they spend many hours online and often trust strangers. Fake accounts on social networks are used to make friends, gain trust and then ask for money or private photos.",
   "5. Protecting yourself is not difficult. Use strong passwords and never share them. Activate two-step verification. Never click on unknown links, and remember: if something looks too good to be true, it probably is. If you are a victim, report it to the platform and to the police."],
   "Texte écrit par Winners' English Center. Touchez un paragraphe pour l'écouter."],
  p:[{k:'qcm',c:"A · Associez chaque paragraphe à son idée.",items:[["Paragraph 1","Crime has moved online","Online scams","How to protect yourself"],["Paragraph 2","Online scams","Phishing","Young people as targets"],["Paragraph 3","Phishing","Online scams","Crime has moved online"],["Paragraph 4","Young people as targets","Phishing","How to protect yourself"],["Paragraph 5","How to protect yourself","Online scams","Young people as targets"]]},
     {k:'qcm',c:"B · Vrai ou faux ?",items:[["Cybercriminals can steal from far away.","True","False"],["In a scam, you receive your prize after paying a fee.","False","True"],["Phishing uses fake websites to steal passwords.","True","False"],["Young people rarely go online.","False","True"],["You should report cybercrime to the police.","True","False"]]}],
  r:["Cybercriminalité : <b>scam, phishing, fake account, hacking, identity theft</b>."]},
 {t:"Session 2 · Les mots composés",
  tab:["Les noms composés",["Formation","Exemples"],[["nom + nom en un seul mot","password, website, smartphone, software, firewall, username"],["nom + nom en deux mots","phone number, bank account, social network, email address"],["avec un trait d'union","two-step verification, well-known website"]],"Dans un nom composé, c'est le <b>2e mot</b> qui donne le sens principal : a <b>bank account</b> est un <b>compte</b>."],
  p:[{k:'qcm',c:"Complétez le mot composé.",items:[["pass…","word","book","port"],["web…","site","net","phone"],["smart…","phone","word","ware"],["soft…","ware","word","site"],["fire…","wall","work","man"],["user…","name","word","site"]]},
     {k:'mot',c:"Écrivez le mot composé (MAJUSCULES).",items:[["mot de passe","PASSWORD"],["site web","WEBSITE"],["pare-feu","FIREWALL"],["nom d'utilisateur","USERNAME"]]}],
  r:["Mots composés : <b>password, website, smartphone, software, firewall, username</b>."]},
 {t:"Session 3 · Conseils de sécurité",
  sit:"Le club Informatique vous demande un message audio pour les élèves : expliquez deux formes de cybercriminalité et donnez au moins trois conseils de sécurité.",
  dire:["Be careful online! Scammers send fake messages to steal money, and hackers use phishing to steal passwords. Use a strong password and never share it. Never click on unknown links. If you are a victim, report it to the police.","",[["citer des formes","scam|scammers|phishing|hackers|fake|hack"],["conseiller avec never","never share|never click|never send|never"],["donner d'autres conseils","strong password|verification|block|report|update"],["dire quoi faire si on est victime","report|police|platform"]]],
  r:["Je sais <b>donner des conseils de sécurité en ligne</b> à l'impératif."]}
 ]});

/* ---------- Lesson 5 · WRITING ---------- */
C('1ere_u4_l5',{t:"Writing meeting minutes",fr:"Rédiger un compte rendu de réunion",skill:'WRITING',
 ctx:"Vous êtes le secrétaire du conseil des délégués. Après la réunion sur la violence à l'école, vous devez rédiger le compte rendu (meeting minutes) en anglais pour le club d'anglais.",
 voc:"Le compte rendu de réunion",
 fonc:["Connaître la structure d'un compte rendu","Rapporter ce qui a été dit (said, suggested, decided)","Utiliser le passé et la voix passive"],
 dico:["minutes|le compte rendu|mi-nits","agenda|l'ordre du jour|a-djènn-da","chairperson|le/la président(e) de séance|tchèr-peur-seunn","attendees|les participants|a-tènn-diz","apologies|les absents excusés|a-po-lo-djiz","to decide|décider|tou di-saïd","action point|une décision à mettre en œuvre|ak-cheunn poïnt","to adjourn|lever la séance|tou a-djeurn"],
 lex:{cats:[
   ["La structure",["the title and date|le titre et la date","attendees / apologies|présents / absents excusés","the agenda|l'ordre du jour","the discussion|la discussion","decisions and action points|décisions et actions","the time of closing|l'heure de fin","the signature of the secretary|la signature du secrétaire"]],
   ["Rapporter",["X said that…|X a dit que…","X suggested + -ing|X a suggéré de…","X proposed that…|X a proposé que…","It was decided that…|Il a été décidé que…","The meeting was opened at…|La séance a été ouverte à…","The meeting was closed at…|La séance a été levée à…"]]],
  expr:["The meeting was held on…|La réunion s'est tenue le…","The chairperson opened the meeting at…|Le président a ouvert la séance à…","Members agreed that…|Les membres ont convenu que…","The next meeting will take place on…|La prochaine réunion aura lieu le…"],
  phr:["The meeting was held on Monday 12 January in Room 5.|La réunion s'est tenue le lundi 12 janvier en salle 5.","Sarah suggested creating a peer mediation club.|Sarah a suggéré de créer un club de médiation.","It was decided that a poster campaign would start next week.|Il a été décidé qu'une campagne d'affiches commencerait la semaine suivante."],
  gram:[["Voix passive au passé : was / were + participe passé","The meeting was opened at 3 p.m.","La séance a été ouverte à 15 h."],["suggest + -ing","He suggested inviting a counsellor.","Il a suggéré d'inviter un conseiller."],["Discours rapporté : said that + passé","She said that bullying was increasing.","Elle a dit que le harcèlement augmentait."]],
  prat:["Traduisez : La séance a été levée à 17 h.|The meeting was closed at 5 p.m.","Traduisez : Il a suggéré de créer un club.|He suggested creating a club."]},
 ses:[
 {t:"Session 1 · La structure d'un compte rendu",
  txt:["Example: minutes of a class meeting",[
   "MINUTES OF THE CLASS DELEGATES' MEETING — Monday 12 January, Room 5",
   "Attendees: Sarah Miles (chairperson), Daniel Ross (secretary), 14 class delegates. Apologies: Emma Lee.",
   "Agenda: 1. Violence at school. 2. The school cleaning day.",
   "1. Violence at school. The meeting was opened at 3 p.m. by the chairperson. Daniel said that three fights had taken place in the schoolyard the previous week. Emma's replacement suggested creating a peer mediation club. It was decided that a poster campaign against bullying would start on 19 January.",
   "2. The school cleaning day. Members agreed that it would take place on the last Saturday of the month.",
   "The meeting was closed at 4.30 p.m. The next meeting will take place on 26 January. Signed: Daniel Ross, secretary."],
   "Repérez : titre et date, présents et absents, ordre du jour, discussion et décisions, heure de fin, signature."],
  p:[{k:'qcm',c:"Répondez.",items:[["Who was the chairperson?","Sarah Miles","Daniel Ross","Emma Lee"],["Who was absent?","Emma Lee","Sarah Miles","Daniel Ross"],["What was decided about bullying?","A poster campaign would start on 19 January.","The school would close.","Nothing was decided."],["When did the meeting close?","at 4.30 p.m.","at 3 p.m.","at 5 p.m."],["What is « the agenda »?","the list of topics to discuss","the list of absent people","the signature"]]}],
  r:["Compte rendu : <b>titre/date → présents/absents → agenda → discussion/décisions → fin → signature</b>."]},
 {t:"Session 2 · Let's write",
  sit:"Rédigez le compte rendu de la réunion du conseil des délégués sur la violence à l'école : date et lieu, participants, ce qui a été dit, ce qui a été décidé, et l'heure de fin.",
  w:{consigne:"Rédigez un compte rendu de réunion de 90 à 130 mots.",min:90,max:130,
   etapes:["Titre : MINUTES OF… + date et lieu.","Attendees (présents) et Apologies (absents).","Agenda : les points de l'ordre du jour.","Rapportez les interventions : X said that… / X suggested + -ing.","Décisions : It was decided that…","Fin : The meeting was closed at… + signature."],
   cles:[["donner la date et le lieu","monday|tuesday|wednesday|thursday|friday|january|room|held"],["nommer les participants","attendees|chairperson|secretary|delegates|apologies"],["rapporter ce qui a été dit","said that|suggested|proposed|explained"],["indiquer les décisions","it was decided|decided|agreed"],["clore","closed at|next meeting|signed"]],
   modele:"MINUTES OF THE DELEGATES' MEETING held on Friday 16 January in Room 3. Attendees: Paul King (chairperson), Lucy Grant (secretary) and twelve class delegates. Apologies: Ben Wood. Agenda: violence at school. The meeting was opened at 2 p.m. by the chairperson. Lucy said that some students were victims of cyberbullying on a class group. Paul suggested inviting a police officer to talk about online safety. Another delegate proposed that each class should choose a peer mediator. It was decided that a talk on cyberbullying would be organised on 30 January and that posters would be put up in every classroom. The meeting was closed at 3.15 p.m. The next meeting will take place on 6 February. Signed: Lucy Grant, secretary."},
  r:["Je sais <b>rédiger un compte rendu</b> avec <b>said that, suggested + -ing, it was decided that</b>."]}
 ]});

/* ---------- Lesson 6 · LANGUAGE FOCUS ---------- */
C('1ere_u4_l6',{t:"Language focus : the passive voice, prefixes and suffixes",fr:"Grammaire : la voix passive, préfixes et suffixes",skill:'LANGUAGE FOCUS',
 ctx:"Fin de l'unité 4. Vous revoyez la voix passive, très utile pour parler des crimes, et la formation des mots avec préfixes et suffixes.",
 voc:"Le vocabulaire du crime et de la justice ; préfixes et suffixes",
 fonc:["Former et employer la voix passive à différents temps","Transformer une phrase active en phrase passive","Former des mots avec préfixes et suffixes (-er, -ist, -ness, -ful, -less, un-, mis-)"],
 dico:["passive voice|la voix passive|pa-siv voïss","thief|un voleur|sif","robbery|un vol à main armée|ro-beu-ri","arrest|une arrestation|a-rèst","trial|un procès|traï-eul","judge|un juge|djeudj","sentence|une peine|sènn-teunns","prison|la prison|pri-zeunn"],
 lex:{cats:[
   ["Le crime et la justice",["a thief / theft|un voleur / le vol","a burglar / a burglary|un cambrioleur / un cambriolage","a robber / a robbery|un braqueur / un braquage","to arrest|arrêter","a trial|un procès","a judge|un juge","to sentence|condamner","to release|libérer"]],
   ["Préfixes",["un- (unfair, unsafe)|in- / non (injuste, dangereux)","mis- (misbehave, misunderstand)|mal (mal se conduire, mal comprendre)","dis- (dishonest)|mal- (malhonnête)","re- (reopen, rebuild)|re- (rouvrir, reconstruire)"]],
   ["Suffixes",["-er / -ist (robber, journalist)|celui qui fait","-ness (kindness, darkness)|nom de qualité","-ful (peaceful, harmful)|plein de","-less (homeless, careless)|sans","-ment (punishment)|nom d'action"]]],
  expr:["The thief was arrested by the police.|Le voleur a été arrêté par la police.","The case is being investigated.|L'affaire fait l'objet d'une enquête.","He will be judged next month.|Il sera jugé le mois prochain."],
  phr:["Three shops were burgled last night.|Trois magasins ont été cambriolés la nuit dernière.","The suspect has been arrested.|Le suspect a été arrêté.","Violence must be stopped.|La violence doit être stoppée."],
  gram:[["Passif : be (au bon temps) + participe passé (+ by…)","The bank was robbed by two men.","La banque a été braquée par deux hommes."],["Présent : is / are + PP","Many crimes are committed at night.","Beaucoup de crimes sont commis la nuit."],["Present perfect : has / have been + PP","The thief has been caught.","Le voleur a été attrapé."],["Futur / modal : will be / must be + PP","He will be sentenced tomorrow.","Il sera condamné demain."]],
  prat:["Mettez au passif : The police arrested the thief.|The thief was arrested by the police.","Mettez au passif : They will open a new school.|A new school will be opened.","Donnez le nom : kind|kindness","Donnez l'adjectif : care → sans soin|careless"]},
 ses:[
 {t:"Session 1 · La voix passive",
  v:["🦹|a thief|un voleur|eu sif","🏚️|a burglary|un cambriolage|eu beur-gla-ri","🚓|to arrest|arrêter|tou a-rèst","⚖️|a trial|un procès|eu traï-eul","👨‍⚖️|a judge|un juge|eu djeudj","🔒|prison|la prison|pri-zeunn"],
  s:["🚓|The thief was arrested by the police.|Le voleur a été arrêté par la police.|ze sif woz a-rès-tid baï ze po-lis","🏚️|Three shops were burgled last night.|Trois magasins ont été cambriolés hier soir.|sri chops weur beur-gueuld last naït"],
  tab:["La voix passive à tous les temps",["Temps","Forme passive","Exemple"],[["Présent simple","am / is / are + PP","Crimes are committed every day."],["Prétérit","was / were + PP","The bank was robbed yesterday."],["Present perfect","has / have been + PP","The suspect has been arrested."],["Futur","will be + PP","He will be judged next week."],["Modal","must / can / should be + PP","Violence must be stopped."]],"Pour passer de l'actif au passif : le <b>complément</b> devient <b>sujet</b>, on met <b>be</b> au temps du verbe actif + <b>participe passé</b>, et l'ancien sujet devient <b>by…</b> (souvent supprimé)."],
  p:[{k:'qcm',c:"Choisissez la forme passive correcte.",items:[["The police arrested the thief.","The thief was arrested by the police.","The thief arrested by the police.","The thief is arresting by the police."],["Someone has stolen my phone.","My phone has been stolen.","My phone has stolen.","My phone was steal."],["They will judge him next month.","He will be judged next month.","He will judged next month.","He is judge next month."],["People commit many crimes at night.","Many crimes are committed at night.","Many crimes committed at night.","Many crimes are commit at night."],["We must stop violence.","Violence must be stopped.","Violence must stopped.","Violence must be stop."]]}],
  m:[{k:'trou',c:"Complétez l'article avec le passif.",t:"Last night, the Central Bank [1] by three men. Two of them [2] by the police this morning. The third man [3] yet. The money [4] in a car near the station. The robbers [5] next month.",o:[["was robbed","robbed","is rob"],["were arrested","arrested","was arrest"],["hasn't been caught","didn't catch","isn't catching"],["was found","found","is find"],["will be judged","will judge","judged"]]}],
  r:["Passif : <b>be (au bon temps) + participe passé</b> (+ by…)."]},
 {t:"Session 2 · Préfixes et suffixes",
  tab:["Former des mots",["Préfixe / suffixe","Sens","Exemples"],[["un-","contraire","fair → unfair, safe → unsafe"],["mis-","mal, de travers","behave → misbehave, understand → misunderstand"],["re-","à nouveau","open → reopen, build → rebuild"],["-er / -or / -ist","celui qui fait","rob → robber, visit → visitor, journal → journalist"],["-ness","nom de qualité","kind → kindness, happy → happiness"],["-ful","plein de","peace → peaceful, harm → harmful"],["-less","sans","home → homeless, care → careless"],["-ment","nom d'action","punish → punishment, govern → government"]]],
  p:[{k:'qcm',c:"Choisissez le bon mot.",items:[["A person who robs banks is a…","robber","robbery","robless"],["Without a home = …","homeless","homeful","unhome"],["Full of peace = …","peaceful","peaceless","unpeace"],["The noun of « punish » is…","punishment","punishness","punisher"],["Not fair = …","unfair","misfair","fairless"],["To behave badly = to…","misbehave","unbehave","rebehave"],["The noun of « kind » is…","kindness","kindment","kindful"]]},
     {k:'mot',c:"Formez le mot (MAJUSCULES).",items:[["harm + ful","HARMFUL"],["care + less","CARELESS"],["happy + ness","HAPPINESS"],["re + build","REBUILD"]]}],
  r:["Préfixes : <b>un-, mis-, re-, dis-</b>. Suffixes : <b>-er, -ist, -ness, -ful, -less, -ment</b>."]},
 {t:"Session 3 · Réinvestissement",
  sit:"Vous présentez un court bulletin d'information radio sur un fait divers (un cambriolage dans votre quartier) en utilisant la voix passive.",
  dire:["Last night, a supermarket was burgled in our neighbourhood. Money and phones were stolen. Two suspects have been arrested by the police, and they will be judged next month.","",[["utiliser le passif au passé","was burgled|was robbed|were stolen|was broken|was attacked|were taken"],["utiliser le present perfect passif","have been arrested|has been arrested|have been caught|has been caught"],["utiliser le futur passif","will be judged|will be sentenced|will be tried"],["donner le lieu et le moment","last night|yesterday|neighbourhood|street|town"]]],
  r:["Je sais <b>raconter un fait divers</b> avec la <b>voix passive</b>."]}
 ]});

/* ---------- Unit 4 · REVIEW ---------- */
C('1ere_u4_rev',{t:"Unit 4 summary",fr:"Révision de l'unité 4",skill:'UNIT REVIEW',
 ctx:"Fin de l'unité 4 « Crime and violence ». Révisez puis faites votre auto-évaluation.",
 voc:"Tout le vocabulaire de l'unité 4 (violence, crimes, cybercriminalité, justice)",
 fonc:["Réviser le vocabulaire du crime et de la violence","Réviser la voix passive","Réviser les mots composés, préfixes et suffixes","S'auto-évaluer"],
 dico:["review|révision|ri-viou","self-evaluation|auto-évaluation|sèlf i-va-liou-éï-cheunn"],
 lex:{cats:[["Les mots-clés de l'unité",["bullying|le harcèlement","a witness|un témoin","gender equality|l'égalité des genres","a hate crime|un crime de haine","prejudice|un préjugé","a scam|une arnaque","a password|un mot de passe","minutes|le compte rendu","a trial|un procès"]]],
  expr:["In my opinion,… / I'm afraid I disagree.|À mon avis,… / Je ne suis pas d'accord.","It was decided that…|Il a été décidé que…"],
  phr:["The thief has been arrested.|Le voleur a été arrêté."],
  gram:[["Passif","The bank was robbed.","La banque a été braquée."],["suggest + -ing","She suggested calling the police.","Elle a suggéré d'appeler la police."]],
  prat:["Mettez au passif : They stole my bag.|My bag was stolen.","Donnez le contraire : fair|unfair"]},
 ses:[
 {t:"Session 1 · Vocabulaire",
  p:[{k:'qcm',c:"Choisissez le bon mot.",items:[["A person who sees a crime","a witness","a judge","a victim"],["Hurting someone again and again on purpose","bullying","a trial","a scam"],["A crime motivated by prejudice","a hate crime","a burglary","a fight"],["A fake message to steal your password","phishing","a firewall","minutes"],["The written record of a meeting","minutes","an agenda","a sentence"]]},
     {k:'mot',c:"Formez le mot (MAJUSCULES).",items:[["pass + word","PASSWORD"],["home + less","HOMELESS"],["peace + ful","PEACEFUL"],["un + fair","UNFAIR"],["punish + ment","PUNISHMENT"]]}],
  r:["Je révise : <b>bullying, witness, hate crime, scam, phishing, minutes, trial</b>."]},
 {t:"Session 2 · Grammaire",
  p:[{k:'qcm',c:"Choisissez la forme correcte.",items:[["The thief … yesterday.","was arrested","arrested","is arrest"],["My phone … .","has been stolen","has stolen","was steal"],["He … next month.","will be judged","will judge","is judged by next"],["Violence must … .","be stopped","stopped","be stop"],["She suggested … a club.","creating","to create","create"],["He was attacked … his religion.","because of","because","due"],["Never … your password.","share","to share","sharing"]]}],
  r:["Je révise la <b>voix passive</b>, <b>suggest + -ing</b>, <b>because of</b>, l'<b>impératif</b>."]},
 {t:"Session 3 · Let's self-evaluate",
  tab:["Now, I can… (Oui : 3 / Plus ou moins : 2 / Non : 1)",["Now, I can…","Leçon"],[["discuss school violence and give my opinion","Lesson 1"],["talk about gender-based violence and where to find help","Lesson 2"],["explain what a hate crime is","Lesson 3"],["give online safety advice","Lesson 4"],["write meeting minutes","Lesson 5"],["use the passive voice, prefixes and suffixes","Lesson 6"]]],
  dire:["Now, I can discuss violence at school and give my opinion. I can explain hate crimes and cybercrime, and I can give online safety advice. I can also use the passive voice and write meeting minutes.","",[["parler de la violence","violence|bullying|crime|crimes|cybercrime"],["parler de la grammaire","passive|minutes|prefixes|suffixes"],["dire ce que vous savez faire","i can|now"]]],
  r:["Je fais mon <b>auto-évaluation</b>.","Prochaine étape : l'unité 5 « Human rights »."]}
 ]});

/* ======================= UNIT 5 : HUMAN RIGHTS ======================= */

/* ---------- Lesson 1 · SPEAKING ---------- */
C('1ere_u5_l1',{t:"Children's rights",fr:"Les droits de l'enfant",skill:'SPEAKING',
 ctx:"Pour la Journée internationale des droits de l'enfant, le club des droits humains de votre lycée organise une conférence. Vous devez présenter quelques droits de l'enfant et dire comment les faire respecter.",
 voc:"Les droits de l'enfant et leur protection",
 fonc:["Nommer les principaux droits de l'enfant","Exprimer un droit : « Every child has the right to… »","Exprimer le devoir et l'obligation (It is the duty of… to…)"],
 dico:["right|un droit|raït","duty|un devoir|diou-ti","convention|une convention|konn-vènn-cheunn","to protect|protéger|tou pro-tèkt","education|l'éducation|è-djou-kéï-cheunn","health care|les soins de santé|hèlz kèr","abuse|les mauvais traitements|a-biouss","birth certificate|un acte de naissance|beurz seur-ti-fi-keut"],
 lex:{cats:[
   ["Les droits de l'enfant",["the right to education|le droit à l'éducation","the right to health care|le droit à la santé","the right to a name and a nationality|le droit à un nom et une nationalité","the right to play|le droit aux loisirs","the right to be protected|le droit d'être protégé","the right to express oneself|le droit de s'exprimer","the right to live with one's family|le droit de vivre en famille"]],
   ["Les violations",["child labour|le travail des enfants","child abuse|la maltraitance","child trafficking|la traite des enfants","neglect|la négligence","street children|les enfants des rues","early marriage|le mariage précoce"]],
   ["Les acteurs",["parents|les parents","the government|le gouvernement","NGOs|les ONG","UNICEF|l'UNICEF","the Convention on the Rights of the Child|la Convention relative aux droits de l'enfant (1989)"]]],
  expr:["Every child has the right to…|Tout enfant a le droit de / à…","Children are entitled to…|Les enfants ont droit à…","It is the duty of parents to…|Il est du devoir des parents de…","No child should…|Aucun enfant ne devrait…"],
  phr:["Every child has the right to go to school.|Tout enfant a le droit d'aller à l'école.","No child should work in a mine.|Aucun enfant ne devrait travailler dans une mine.","It is the duty of the government to protect children.|Il est du devoir du gouvernement de protéger les enfants.","The Convention on the Rights of the Child was adopted in 1989.|La Convention relative aux droits de l'enfant a été adoptée en 1989."],
  gram:[["have the right to + verbe","Children have the right to play.","Les enfants ont le droit de jouer."],["be entitled to + nom","They are entitled to health care.","Ils ont droit aux soins."],["It is the duty of + X + to + verbe","It is the duty of parents to send their children to school.","Il est du devoir des parents d'envoyer leurs enfants à l'école."]],
  prat:["Traduisez : Tout enfant a le droit d'aller à l'école.|Every child has the right to go to school.","Traduisez : Aucun enfant ne devrait travailler.|No child should work.","Donnez le mot anglais : un devoir|a duty","Donnez le mot anglais : un acte de naissance|a birth certificate"]},
 ses:[
 {t:"Session 1 · Lead-in : les droits de l'enfant",
  v:["🏫|the right to education|le droit à l'éducation|ze raït tou è-djou-kéï-cheunn","🏥|the right to health care|le droit à la santé|ze raït tou hèlz kèr","⚽|the right to play|le droit aux loisirs|ze raït tou pléï","🪪|a birth certificate|un acte de naissance|eu beurz seur-ti-fi-keut","🛡️|to be protected|être protégé|tou bi pro-tèk-tid","🗣️|to express oneself|s'exprimer|tou iks-prèss wann-sèlf","⛏️|child labour|le travail des enfants|tchaïld léï-beur","👨‍👩‍👧|to live with one's family|vivre en famille|tou liv wiz wannz fa-mi-li"],
  s:["📜|Every child has the right to go to school.|Tout enfant a le droit d'aller à l'école.|è-vri tchaïld haz ze raït tou go tou skoul","🚫|No child should work in a mine.|Aucun enfant ne devrait travailler dans une mine.|no tchaïld choud weurk inn eu maïnn"],
  p:[{k:'qcm',c:"A · Droit ou violation ?",items:[["going to school","a right","a violation"],["working in a mine at 10","a violation","a right"],["having a name and a nationality","a right","a violation"],["being beaten every day","a violation","a right"],["playing with friends","a right","a violation"]]},
     {k:'qcm',c:"B · Choisissez le bon droit.",items:[["A child who is sick must receive…","health care","a job","a punishment"],["A child must be registered at birth: he has the right to…","a name and a nationality","a car","a salary"],["The international text on children's rights is…","the Convention on the Rights of the Child","the Olympic Charter","a school timetable"]]}],
  r:["Droits : <b>education, health care, a name, play, protection, expression, family</b>."]},
 {t:"Session 2 · Exprimer un droit et un devoir",
  tab:["Droits et devoirs",["Fonction","Structure","Exemple"],[["Exprimer un droit","have the right to + verbe","Every child has the right to play."],["Exprimer un droit (formel)","be entitled to + nom","Children are entitled to free education."],["Exprimer un devoir","It is the duty of X to + verbe","It is the duty of parents to protect their children."],["Exprimer une interdiction morale","No child should + verbe","No child should be forced to work."]]],
  p:[{k:'qcm',c:"Choisissez la bonne forme.",items:[["Every child … the right to go to school.","has","have","is having"],["Children are entitled … health care.","to","of","for"],["It is the duty … parents to protect their children.","of","for","to"],["No child should … to work.","be forced","forced","force"],["Children have the right … .","to play","playing","of play"]]}],
  r:["<b>have the right to + verbe</b>, <b>be entitled to + nom</b>, <b>It is the duty of… to…</b>"]},
 {t:"Session 3 · Let's communicate",
  sit:"Pendant la conférence du club des droits humains, vous présentez trois droits de l'enfant, une violation fréquente et ce que les parents et le gouvernement doivent faire.",
  dire:["Every child has the right to education, health care and protection. Unfortunately, some children work in fields or in mines. It is the duty of parents and the government to protect them and to send them to school.","",[["citer des droits","right to|education|health|protection|play|name|nationality"],["citer une violation","labour|work|working|abuse|trafficking|street|marriage"],["exprimer un devoir","duty|must|should|protect|send"]]],
  r:["Je sais <b>présenter les droits de l'enfant</b> et dire qui doit les faire respecter."]}
 ]});

/* ---------- Lesson 2 · LISTENING ---------- */
C('1ere_u5_l2',{t:"Women's rights",fr:"Les droits des femmes",skill:'LISTENING',
 ctx:"Pour la Journée internationale des droits des femmes, les élèves de 1ère écoutent une émission sur l'histoire et la situation actuelle des droits des femmes.",
 voc:"Les droits des femmes et l'égalité",
 fonc:["Comprendre une émission historique","Repérer des dates et des étapes","Comparer le passé et le présent (used to / now)"],
 dico:["suffrage|le droit de vote|seu-fridj","equality|l'égalité|i-kwo-li-ti","equal pay|l'égalité salariale|i-kweul péï","to vote|voter|tou vot","discrimination|la discrimination|dis-kri-mi-néï-cheunn","empowerment|l'autonomisation|imm-pa-oueur-meunt"],
 lex:{cats:[
   ["Les droits des femmes",["the right to vote|le droit de vote","equal pay|l'égalité salariale","access to education|l'accès à l'éducation","the right to own land|le droit d'être propriétaire","political representation|la représentation politique","women's empowerment|l'autonomisation des femmes"]],
   ["L'histoire",["the suffragettes|les suffragettes","a campaign|une campagne","to fight for|se battre pour","to win a right|obtenir un droit","a milestone|une étape importante"]],
   ["Aujourd'hui",["the gender pay gap|l'écart salarial entre hommes et femmes","a glass ceiling|un plafond de verre","a female leader|une dirigeante","to break barriers|briser les barrières"]]],
  expr:["In the past, women used to…|Autrefois, les femmes avaient l'habitude de…","Nowadays,…|De nos jours,…","Thanks to the struggle of…|Grâce au combat de…","There is still a long way to go.|Il reste encore beaucoup de chemin à faire."],
  phr:["In the past, women couldn't vote.|Autrefois, les femmes ne pouvaient pas voter.","British women won the right to vote in 1918.|Les Britanniques ont obtenu le droit de vote en 1918.","Nowadays, more and more women are leaders.|De nos jours, de plus en plus de femmes sont dirigeantes.","There is still a long way to go.|Il reste encore beaucoup de chemin à faire."],
  gram:[["used to + verbe : habitude passée (révolue)","Women used to stay at home.","Les femmes restaient à la maison (autrefois)."],["didn't use to + verbe","Girls didn't use to go to university.","Les filles n'allaient pas à l'université."],["Passé ≠ présent : In the past… / Nowadays…","In the past, they couldn't vote. Nowadays, they can.","Autrefois, elles ne pouvaient pas voter. Aujourd'hui, si."]],
  prat:["Traduisez : Autrefois, les femmes ne pouvaient pas voter.|In the past, women couldn't vote.","Traduisez : Il reste beaucoup de chemin à faire.|There is still a long way to go.","Donnez le mot anglais : l'égalité|equality"]},
 ses:[
 {t:"Session 1 · Before listening",
  v:["🗳️|the right to vote|le droit de vote|ze raït tou vot","⚖️|equal pay|l'égalité salariale|i-kweul péï","🎓|access to education|l'accès à l'éducation|ak-sèss tou è-djou-kéï-cheunn","👩‍💼|a female leader|une dirigeante|eu fi-méïl li-deur","🚧|a glass ceiling|un plafond de verre|eu glass si-ling","💪|empowerment|l'autonomisation|imm-pa-oueur-meunt"],
  p:[{k:'qcm',c:"Répondez.",items:[["The suffragettes fought for…","the right to vote","free transport","longer holidays"],["« Equal pay » means…","the same salary for the same work","higher taxes","free schools"],["A « glass ceiling » is…","an invisible barrier to top jobs","a window","a new building"]]}],
  r:["Vocabulaire : <b>right to vote, equal pay, access to education, empowerment, glass ceiling</b>."]},
 {t:"Session 2 · Let's listen",
  ec:["History Hour — Radio programme","Écoutez l'émission une première fois pour l'idée générale, puis une deuxième fois pour répondre aux questions.",[
   "Presenter|Welcome to History Hour. Today's topic is women's rights. I'm with historian Professor Ann Harris. Professor, what was life like for women two hundred years ago?",
   "Prof. Harris|Very difficult. In most countries, women couldn't vote, couldn't own property, and very few girls went to school. A woman used to depend entirely on her father and then on her husband.",
   "Presenter|How did things change?",
   "Prof. Harris|Women organised themselves. In Britain, the suffragettes held marches and campaigns. In 1918, some British women won the right to vote, and in 1928 all women over twenty-one could vote. New Zealand was even earlier, in 1893.",
   "Presenter|And today?",
   "Prof. Harris|Huge progress has been made. Girls go to school and university, and many women are doctors, engineers and presidents. But there is still a long way to go. In many places, women earn less than men for the same job, and some girls are still forced to leave school.",
   "Presenter|What is the key to progress?",
   "Prof. Harris|Education. An educated girl becomes a woman who knows her rights and can defend them.",
   "Presenter|Thank you, Professor."]],
  p:[{k:'qcm',c:"A · L'idée générale.",items:[["The programme is about…","the history and present situation of women's rights","the history of football","how to become a historian"]]},
     {k:'qcm',c:"B · Vrai ou faux ?",items:[["Two hundred years ago, most women couldn't vote.","True","False"],["All British women over 21 could vote in 1918.","False","True"],["New Zealand gave women the vote in 1893.","True","False"],["Today, women always earn the same as men.","False","True"],["According to Prof. Harris, the key to progress is education.","True","False"]]},
     {k:'qcm',c:"C · Associez la date à l'événement.",items:[["1893","New Zealand women win the right to vote","All British women over 21 can vote","Some British women win the right to vote"],["1918","Some British women win the right to vote","New Zealand women win the right to vote","All British women over 21 can vote"],["1928","All British women over 21 can vote","Some British women win the right to vote","New Zealand women win the right to vote"]]}],
  r:["Dates : <b>1893</b> (Nouvelle-Zélande), <b>1918</b> et <b>1928</b> (Royaume-Uni)."]},
 {t:"Session 3 · After listening : hier et aujourd'hui",
  tab:["used to",["Forme","Exemple"],[["used to + verbe","Women used to depend on their husbands."],["didn't use to + verbe","Girls didn't use to go to university."],["Did… use to + verbe ?","Did women use to vote? — No, they didn't."]],"<b>used to</b> décrit une habitude ou une situation du passé qui <b>n'existe plus</b>."],
  p:[{k:'qcm',c:"Choisissez la bonne forme.",items:[["In the past, women … depend on their husbands.","used to","use to","were used to"],["Girls … go to university.","didn't use to","didn't used to","don't use to"],["… women use to vote in 1850?","Did","Were","Do"],["…, many women are leaders.","Nowadays","In the past","Used to"]]}],
  dire:["In the past, women used to depend on their husbands, and they couldn't vote. Thanks to the struggle of the suffragettes, they won the right to vote. Nowadays, many women are leaders, but there is still a long way to go.","",[["parler du passé","in the past|used to|couldn't|could not"],["citer une étape","suffragettes|vote|1918|1928|1893|won"],["parler d'aujourd'hui","nowadays|today|leaders|doctors|engineers|university"],["nuancer","still a long way|earn less|pay gap|but"]]],
  r:["Je sais <b>comparer la situation des femmes hier et aujourd'hui</b> avec <b>used to</b>."]}
 ]});

/* ---------- Lesson 3 · READING 1 ---------- */
C('1ere_u5_l3',{t:"Forced marriage",fr:"Le mariage forcé",skill:'READING',
 ctx:"Le club des droits humains prépare une campagne contre les mariages forcés et précoces. Les élèves de 1ère lisent le témoignage d'une jeune femme qui a échappé à un mariage forcé.",
 voc:"Le mariage forcé et précoce, le consentement",
 fonc:["Comprendre un témoignage","Repérer les sentiments et les étapes d'un récit","Exprimer le regret et le souhait (I wish…, If only…)"],
 dico:["forced marriage|le mariage forcé|forst ma-ridj","early marriage|le mariage précoce|eur-li ma-ridj","consent|le consentement|konn-sènt","bride|la mariée|braïd","to refuse|refuser|tou ri-fiouz","to escape|s'échapper|tou is-kéïp","shelter|un refuge|chèl-teur","dream|un rêve|drim"],
 lex:{cats:[
   ["Le mariage forcé",["a forced marriage|un mariage forcé","an early marriage|un mariage précoce","a bride / a groom|une mariée / un marié","a dowry|une dot","consent|le consentement","to be forced to|être forcé de"]],
   ["Le témoignage",["to be scared|avoir peur","to feel trapped|se sentir piégé(e)","to run away|s'enfuir","a shelter|un refuge","to go back to school|retourner à l'école","to fulfil one's dream|réaliser son rêve"]],
   ["Les sentiments",["fear|la peur","anger|la colère","hope|l'espoir","relief|le soulagement","pride|la fierté","regret|le regret"]]],
  expr:["I wish I had…|J'aurais aimé…","If only…|Si seulement…","I felt trapped.|Je me sentais piégée.","I will never forget…|Je n'oublierai jamais…","Today, I am proud to…|Aujourd'hui, je suis fière de…"],
  phr:["She was only fourteen when her family chose a husband for her.|Elle n'avait que quatorze ans quand sa famille lui a choisi un mari.","A marriage without consent is a violation of human rights.|Un mariage sans consentement est une violation des droits humains.","I wish my parents had listened to me.|J'aurais aimé que mes parents m'écoutent.","Today, she is a nurse and she helps other girls.|Aujourd'hui, elle est infirmière et elle aide d'autres filles."],
  gram:[["I wish + prétérit (souhait sur le présent)","I wish I were at school now.","J'aimerais être à l'école maintenant."],["I wish + past perfect (regret sur le passé)","I wish they had listened to me.","J'aurais aimé qu'ils m'écoutent."],["If only… (plus fort)","If only I could study!","Si seulement je pouvais étudier !"]],
  prat:["Traduisez : J'aurais aimé qu'ils m'écoutent.|I wish they had listened to me.","Traduisez : Un mariage sans consentement est une violation.|A marriage without consent is a violation.","Donnez le mot anglais : un refuge|a shelter"]},
 ses:[
 {t:"Session 1 · Lecture du témoignage",
  v:["💍|a forced marriage|un mariage forcé|eu forst ma-ridj","✋|consent|le consentement|konn-sènt","😨|to feel trapped|se sentir piégée|tou fil trapt","🏃‍♀️|to run away|s'enfuir|tou reunn a-wéï","🏠|a shelter|un refuge|eu chèl-teur","🌟|to fulfil one's dream|réaliser son rêve|tou foul-fil wannz drim"],
  txt:["« I chose my own life »",[
   "1. My name is Hannah. I grew up in a small farming village. I loved school more than anything, and I dreamed of becoming a nurse. I was always the first in my class.",
   "2. When I was fourteen, my father told me that I would marry a man of forty-five. He had already received a dowry. I cried and begged him, but nobody listened. I felt trapped, as if my life had ended before it had even started.",
   "3. My teacher noticed that I was sad. I told her everything. She contacted an organisation that protects girls, and a social worker came to talk to my family. My father was angry at first, but the social worker explained that a marriage without the girl's consent is against the law and against human rights.",
   "4. For a few months, I lived in a shelter, where I could continue my studies. It was hard to be far from my mother, but I felt safe for the first time.",
   "5. Today, I am twenty-three and I am a nurse. My father is proud of me now. I only wish he had listened to me earlier. I speak in schools to tell girls that they have the right to choose their future."],
   "Témoignage fictif écrit par Winners' English Center. Touchez un paragraphe pour l'écouter."],
  p:[{k:'qcm',c:"A · Répondez aux questions.",items:[["What was Hannah's dream?","to become a nurse","to get married","to leave school"],["How old was she when her father chose a husband?","fourteen","twenty-three","forty-five"],["Who helped her first?","her teacher","her husband","her father"],["Why was the marriage illegal?","The girl did not consent.","The man was rich.","The village was small."],["What does Hannah do today?","She is a nurse and speaks in schools.","She is a farmer.","She is a teacher in her village."]]}],
  r:["Un mariage sans <b>consentement</b> est une <b>violation des droits humains</b>."]},
 {t:"Session 2 · Sentiments et regrets",
  p:[{k:'qcm',c:"A · Quel sentiment ?",items:[["« I cried and begged him. » (§2)","fear and sadness","pride","relief"],["« I felt safe for the first time. » (§4)","relief","anger","regret"],["« My father is proud of me now. » (§5)","pride","fear","shame"],["« I only wish he had listened to me earlier. » (§5)","regret","joy","anger"]]},
     {k:'qcm',c:"B · I wish / If only : choisissez.",items:[["(regret sur le passé) I wish they … to me.","had listened","listened","listen"],["(souhait présent) I wish I … at school now.","were","am","will be"],["If only I … study!","could","can","will"],["She wishes she … married so young.","hadn't got","didn't get","doesn't get"]]}],
  r:["Regret : <b>I wish + past perfect</b>. Souhait : <b>I wish + prétérit</b>."]},
 {t:"Session 3 · After reading",
  sit:"Pour la campagne du club, vous racontez l'histoire de Hannah en quelques phrases et vous dites ce qu'une fille menacée de mariage forcé peut faire.",
  dire:["Hannah was only fourteen when her father decided to marry her to an older man. She told her teacher, who contacted an organisation. A marriage without consent is against human rights. Today, Hannah is a nurse. A girl in danger should talk to a teacher or a social worker.","",[["raconter l'histoire","fourteen|father|marry|married|older man"],["dire qui l'a aidée","teacher|organisation|social worker|shelter"],["rappeler le droit","consent|human rights|against the law|illegal"],["donner un conseil","should talk|talk to|teacher|social worker|helpline"]]],
  r:["Je sais <b>raconter un témoignage</b> et rappeler le droit au <b>consentement</b>."]}
 ]});

/* ---------- Lesson 4 · READING 2 ---------- */
C('1ere_u5_l4',{t:"Child labour",fr:"Le travail des enfants",skill:'READING',
 ctx:"Pour un exposé sur les droits de l'enfant, votre groupe lit un article sur le travail des enfants dans le monde : ses causes, ses conséquences et les solutions.",
 voc:"Le travail des enfants : causes, conséquences, solutions",
 fonc:["Comprendre un article argumentatif","Distinguer travail éducatif et travail dangereux","Exprimer la cause et la conséquence (so… that, such… that)"],
 dico:["child labour|le travail des enfants|tchaïld léï-beur","hazardous|dangereux|ha-zeur-deus","plantation|une plantation|plann-téï-cheunn","wage|un salaire|wéïdj","poverty|la pauvreté|po-veur-ti","exploitation|l'exploitation|èks-ploï-téï-cheunn"],
 lex:{cats:[
   ["Le travail des enfants",["child labour|le travail des enfants","hazardous work|un travail dangereux","a plantation|une plantation","a mine|une mine","a domestic worker|un(e) employé(e) de maison","a low wage|un salaire bas","long hours|de longues heures"]],
   ["Causes et conséquences",["poverty|la pauvreté","lack of schools|le manque d'écoles","cheap labour|la main-d'œuvre bon marché","injuries|les blessures","illiteracy|l'analphabétisme","a vicious circle|un cercle vicieux"]],
   ["Solutions",["free education|l'éducation gratuite","school canteens|les cantines scolaires","to fine companies|sanctionner les entreprises","fair trade|le commerce équitable","to raise awareness|sensibiliser"]]],
  expr:["so + adj + that…|si… que…","such + (a) + adj + nom + that…|un(e) tel(le)… que…","As a result,…|En conséquence,…","It is a vicious circle.|C'est un cercle vicieux."],
  phr:["Some families are so poor that their children must work.|Certaines familles sont si pauvres que leurs enfants doivent travailler.","It is such hard work that many children get injured.|C'est un travail si dur que beaucoup d'enfants se blessent.","Helping at home is not child labour.|Aider à la maison n'est pas du travail des enfants."],
  gram:[["so + adjectif + that","The work is so dangerous that children get hurt.","Le travail est si dangereux que des enfants se blessent."],["such + (a) + adjectif + nom + that","It is such a long day that they can't study.","C'est une journée si longue qu'ils ne peuvent pas étudier."]],
  prat:["Traduisez : Ils sont si pauvres qu'ils doivent travailler.|They are so poor that they must work.","Donnez le mot anglais : dangereux (travail)|hazardous","Donnez le mot anglais : un salaire|a wage"]},
 ses:[
 {t:"Session 1 · Lecture du texte",
  v:["⛏️|child labour|le travail des enfants|tchaïld léï-beur","☠️|hazardous work|un travail dangereux|ha-zeur-deus weurk","🌾|a plantation|une plantation|eu plann-téï-cheunn","💵|a low wage|un salaire bas|eu lo wéïdj","🔁|a vicious circle|un cercle vicieux|eu vi-cheus seur-keul","🍲|a school canteen|une cantine scolaire|eu skoul kann-tinn"],
  txt:["Small hands, heavy work",[
   "1. Around the world, about 160 million children work instead of going to school. Some carry heavy loads on building sites, others work on plantations, in mines or in factories, and many girls work as domestic servants for other families.",
   "2. Not all work is bad. Helping parents at home for an hour after school, or selling at the family shop on Saturday, can teach responsibility. Child labour means work that is hazardous, that is too long for a child's age, or that prevents a child from going to school.",
   "3. The main cause is poverty. Some families are so poor that they need every coin their children can earn. In some regions, there are no schools nearby, so parents see no point in education. And some employers prefer children because they are such cheap workers that they never complain.",
   "4. The consequences are terrible. Children get injured, fall sick and grow up without reading or writing. As adults, they can only find low-paid jobs, and their own children will have to work too. It is a vicious circle.",
   "5. Solutions exist. Free education and school canteens encourage parents to send children to school. Governments can fine companies that employ children, and consumers can choose fair trade products. Every child deserves a childhood."],
   "Texte écrit par Winners' English Center. Touchez un paragraphe pour l'écouter."],
  p:[{k:'qcm',c:"A · Répondez aux questions.",items:[["How many children work around the world?","about 160 million","about 16 thousand","about 1 billion"],["Which is NOT child labour according to the text?","helping parents at home for an hour","working in a mine","working ten hours a day"],["What is the main cause of child labour?","poverty","laziness","sport"],["Why do some employers prefer children?","They are cheap and never complain.","They are stronger.","They speak more languages."],["Which solution encourages parents to send children to school?","school canteens","longer working hours","closing schools"]]}],
  r:["Le <b>child labour</b> = travail <b>dangereux</b>, <b>trop long</b>, ou qui <b>empêche d'aller à l'école</b>."]},
 {t:"Session 2 · so… that / such… that",
  tab:["Exprimer une conséquence",["Structure","Exemple"],[["so + adjectif + that","The work is so hard that children get sick."],["so + adverbe + that","They work so long that they are exhausted."],["such + a/an + adjectif + nom + that","It is such a dangerous job that many get hurt."],["such + adjectif + nom pluriel/indénombrable + that","They are such cheap workers that employers prefer them."]]],
  p:[{k:'qcm',c:"so ou such ?",items:[["The families are … poor that children must work.","so","such","such a"],["It is … dangerous work that children get injured.","such","so","such a"],["It is … long day that they can't study.","such a","so","such"],["The mine is … deep that it is very dark.","so","such","such a"],["They are … cheap workers that employers prefer them.","such","so","such a"]]},
     {k:'mot',c:"Trouvez le mot du texte (MAJUSCULES).",items:[["dangerous (§2)","HAZARDOUS"],["fine, penalise (§5)","FINE"],["a circle that repeats badly (§4)","VICIOUS"],["the time of being a child (§5)","CHILDHOOD"]]}],
  r:["<b>so + adj + that</b> / <b>such (a) + adj + nom + that</b>."]},
 {t:"Session 3 · After reading",
  sit:"Pendant l'exposé, présentez le travail des enfants : une définition, une cause, une conséquence et une solution, avec so… that ou such… that.",
  dire:["Child labour is work that is dangerous or that prevents children from going to school. Some families are so poor that their children must work. As a result, these children cannot read or write. Free education and school canteens can help.","",[["définir","child labour|dangerous|hazardous|school"],["donner une cause","poverty|poor|so poor|cheap"],["donner une conséquence","injured|sick|read|write|vicious circle|as a result"],["proposer une solution","free education|canteen|canteens|fine|fair trade|awareness"]]],
  r:["Je sais <b>présenter le travail des enfants</b> : causes, conséquences, solutions."]}
 ]});

/* ---------- Lesson 5 · WRITING ---------- */
C('1ere_u5_l5',{t:"Writing a formal letter",fr:"Écrire une lettre formelle",skill:'WRITING',
 ctx:"Dans votre quartier, des enfants travaillent dans un atelier au lieu d'aller à l'école. Au nom du club des droits humains, vous écrivez une lettre formelle au maire pour lui demander d'agir.",
 voc:"La lettre formelle : structure et formules",
 fonc:["Connaître la structure d'une lettre formelle","Utiliser les formules de politesse (Dear Sir or Madam, Yours faithfully…)","Présenter un problème et faire une demande polie"],
 dico:["formal|formel|for-meul","Dear Sir or Madam|Madame, Monsieur|dir seur or ma-deumm","Yours faithfully|Veuillez agréer… (destinataire inconnu)|yorz féïz-fou-li","Yours sincerely|Veuillez agréer… (destinataire nommé)|yorz sinn-sir-li","request|une demande|ri-kwèst","to look forward to|attendre avec impatience|tou louk for-weurd tou"],
 lex:{cats:[
   ["La structure",["the sender's address|l'adresse de l'expéditeur (en haut à droite)","the date|la date","the recipient's name and address|le nom et l'adresse du destinataire","the greeting|la formule d'appel","the body (3 paragraphs)|le corps (3 paragraphes)","the closing formula|la formule de politesse","the signature and full name|la signature et le nom complet"]],
   ["Les formules",["Dear Sir or Madam,|Madame, Monsieur,","Dear Mr Smith,|Monsieur Smith,","I am writing to…|Je vous écris pour…","I would be grateful if you could…|Je vous serais reconnaissant(e) de bien vouloir…","I look forward to hearing from you.|Dans l'attente de votre réponse.","Yours faithfully, / Yours sincerely,|Veuillez agréer… / Bien cordialement"]]],
  expr:["I am writing to draw your attention to…|Je vous écris pour attirer votre attention sur…","I would like to complain about…|Je souhaite me plaindre de…","Could you please…?|Pourriez-vous… ?","Thank you in advance for your help.|Merci d'avance pour votre aide."],
  phr:["I am writing on behalf of the Human Rights Club of my school.|Je vous écris au nom du club des droits humains de mon lycée.","I would be grateful if you could visit the workshop.|Je vous serais reconnaissant(e) de bien vouloir visiter l'atelier.","I look forward to hearing from you.|Dans l'attente de votre réponse."],
  gram:[["Pas de contractions dans une lettre formelle","I am (pas I'm), do not (pas don't)","je suis, ne… pas"],["Demande polie : I would be grateful if you could + verbe","I would be grateful if you could help us.","Je vous serais reconnaissant(e) de nous aider."],["look forward to + -ing","I look forward to hearing from you.","Dans l'attente de votre réponse."]],
  prat:["Traduisez : Je vous écris pour attirer votre attention sur…|I am writing to draw your attention to…","Donnez la formule de fin quand on ne connaît pas le nom|Yours faithfully","Donnez la formule de fin quand on connaît le nom|Yours sincerely"]},
 ses:[
 {t:"Session 1 · La structure de la lettre formelle",
  tab:["Lettre formelle : les règles",["Élément","Règle"],[["Dear Sir or Madam,","si on ne connaît pas le nom → fin : Yours faithfully,"],["Dear Mr / Mrs / Ms + nom,","si on connaît le nom → fin : Yours sincerely,"],["Paragraphe 1","la raison de la lettre : I am writing to…"],["Paragraphe 2","les faits, les détails"],["Paragraphe 3","la demande : I would be grateful if you could…"],["Style","pas de contractions, vocabulaire soutenu, vouvoiement implicite"]]],
  p:[{k:'qcm',c:"Choisissez la bonne réponse.",items:[["You don't know the name of the person. You start with…","Dear Sir or Madam,","Hi,","Dear friend,"],["If you start with « Dear Sir or Madam », you end with…","Yours faithfully,","Yours sincerely,","Love,"],["If you start with « Dear Mr Brown », you end with…","Yours sincerely,","Yours faithfully,","See you,"],["Which sentence is formal?","I am writing to draw your attention to a serious problem.","Hey, there's a big problem!","What's up, Mr Mayor?"],["In a formal letter, you should write…","I do not","I don't","I dunno"]]}],
  r:["<b>Dear Sir or Madam → Yours faithfully</b> ; <b>Dear Mr X → Yours sincerely</b>. Pas de contractions."]},
 {t:"Session 2 · Let's write",
  sit:"Écrivez au maire de votre ville (Mr Robert Lewis) pour signaler que des enfants travaillent dans un atelier au lieu d'aller à l'école, et demandez-lui d'agir.",
  w:{consigne:"Écrivez une lettre formelle de 110 à 150 mots au maire, Mr Robert Lewis.",min:110,max:150,
   etapes:["Commencez par : Dear Mr Lewis,","Paragraphe 1 : présentez-vous et la raison de votre lettre (I am writing to…).","Paragraphe 2 : décrivez le problème (où, combien d'enfants, conditions).","Paragraphe 3 : faites votre demande (I would be grateful if you could…).","Terminez : I look forward to hearing from you. Yours sincerely, + votre nom.","Pas de contractions !"],
   cles:[["saluer formellement","dear mr lewis|dear sir|dear madam"],["donner la raison","i am writing|on behalf|draw your attention"],["décrire le problème","children|workshop|work|school|hours|dangerous"],["faire une demande polie","would be grateful|could you|i would like"],["terminer formellement","look forward|yours sincerely|yours faithfully"]],
   modele:"Dear Mr Lewis, I am writing on behalf of the Human Rights Club of Hillside High School to draw your attention to a serious problem in our neighbourhood. Every day, about ten children, some of them only nine years old, work in a furniture workshop near the market. They carry heavy wood and use dangerous machines for more than eight hours a day, and none of them goes to school. This situation is a violation of their rights. I would be grateful if you could send an inspector to visit the workshop and help these families to register their children at school. Our club is ready to help. Thank you in advance for your attention. I look forward to hearing from you. Yours sincerely, Alex Morgan, President of the Human Rights Club"},
  r:["Je sais <b>écrire une lettre formelle</b> pour signaler un problème et faire une demande."]}
 ]});

/* ---------- Lesson 6 · LANGUAGE FOCUS ---------- */
C('1ere_u5_l6',{t:"Language focus : comparisons and idioms",fr:"Grammaire : les comparaisons et les expressions idiomatiques",skill:'LANGUAGE FOCUS',
 ctx:"Fin de l'unité 5. Vous revoyez toutes les formes de comparaison et découvrez des expressions idiomatiques liées aux droits et à la justice.",
 voc:"Les comparatifs, superlatifs, égalité, et quelques idiomes",
 fonc:["Comparer : comparatif, superlatif, égalité (as… as)","Utiliser the more… the more…","Comprendre et utiliser des expressions idiomatiques"],
 dico:["comparative|le comparatif|komm-pa-ra-tiv","superlative|le superlatif|sou-peur-la-tiv","idiom|une expression idiomatique|i-di-eumm","equal|égal|i-kweul","fair|juste, équitable|fèr","unfair|injuste|eunn-fèr"],
 lex:{cats:[
   ["Comparer",["taller than|plus grand que","more important than|plus important que","less expensive than|moins cher que","as rich as|aussi riche que","not as… as|pas aussi… que","the same as|le même que","the more…, the more…|plus…, plus…"]],
   ["Idiomes",["to stand up for|défendre","to turn a blind eye to|fermer les yeux sur","to be in the same boat|être dans le même bateau","to speak one's mind|dire ce qu'on pense","a drop in the ocean|une goutte d'eau dans l'océan","to break the ice|briser la glace","to give someone a hand|donner un coup de main"]]],
  expr:["Girls are as intelligent as boys.|Les filles sont aussi intelligentes que les garçons.","The more you learn, the freer you are.|Plus on apprend, plus on est libre.","We must stand up for our rights.|Nous devons défendre nos droits."],
  phr:["Education is more important than money.|L'éducation est plus importante que l'argent.","Women are not paid as much as men.|Les femmes ne sont pas payées autant que les hommes.","We can't turn a blind eye to child labour.|Nous ne pouvons pas fermer les yeux sur le travail des enfants."],
  gram:[["Supériorité : adj-er than / more + adj + than","richer than / more powerful than","plus riche que / plus puissant que"],["Infériorité : less + adj + than / not as… as","less expensive than / not as tall as","moins cher que / pas aussi grand que"],["Égalité : as + adj + as","as strong as","aussi fort que"],["Progression : the + comparatif…, the + comparatif…","The more you read, the more you know.","Plus on lit, plus on sait."]],
  prat:["Traduisez : Les filles sont aussi intelligentes que les garçons.|Girls are as intelligent as boys.","Traduisez : Plus on lit, plus on sait.|The more you read, the more you know.","Donnez l'idiome : défendre|stand up for"]},
 ses:[
 {t:"Session 1 · Les comparaisons",
  s:["⚖️|Girls are as intelligent as boys.|Les filles sont aussi intelligentes que les garçons.|geurlz ar az inn-tè-li-djeunt az boïz","📚|The more you learn, the freer you are.|Plus on apprend, plus on est libre.|ze mor you leurn, ze fri-eur you ar"],
  tab:["Toutes les comparaisons",["Type","Forme","Exemple"],[["Supériorité (court)","adj-er + than","Her brother is taller than her."],["Supériorité (long)","more + adj + than","Education is more important than money."],["Infériorité","less + adj + than / not as… as","This job is less dangerous than mining."],["Égalité","as + adj + as","Girls are as clever as boys."],["Superlatif","the -est / the most","the richest / the most important"],["Progression","the + comp…, the + comp…","The harder you work, the better your results."]]],
  p:[{k:'qcm',c:"Choisissez la bonne forme.",items:[["Education is … than money.","more important","importanter","most important"],["Girls are … intelligent … boys.","as / as","so / than","more / as"],["Women are not paid … much … men.","as / as","so / than","more / that"],["… you read, … you know.","The more / the more","More / more","The most / the most"],["This is … decision of my life.","the most important","the more important","the importantest"],["Mining is … dangerous … farming.","more / than","as / than","most / of"]]}],
  r:["<b>-er than / more… than / less… than / as… as / the more…, the more…</b>"]},
 {t:"Session 2 · Les expressions idiomatiques",
  tab:["Idiomes utiles",["Idiome","Sens","Exemple"],[["stand up for","défendre","We must stand up for children's rights."],["turn a blind eye to","fermer les yeux sur","Some people turn a blind eye to child labour."],["be in the same boat","être dans la même situation","Boys and girls are in the same boat."],["speak one's mind","dire franchement ce qu'on pense","Hannah spoke her mind to her father."],["a drop in the ocean","une goutte d'eau dans l'océan","One school is a drop in the ocean, but it helps."],["give someone a hand","aider quelqu'un","Can you give me a hand with this letter?"]],"Un idiome ne se traduit pas mot à mot : <b>turn a blind eye</b> ne parle pas d'un œil aveugle !"],
  p:[{k:'qcm',c:"Choisissez le sens de l'idiome.",items:[["stand up for","defend","sit down","stand still"],["turn a blind eye to","pretend not to see","become blind","look carefully"],["be in the same boat","be in the same situation","travel by boat","go fishing"],["a drop in the ocean","a very small amount","a lot of water","a swimming lesson"],["give someone a hand","help someone","shake hands","give a present"]]},
     {k:'qcm',c:"Complétez avec le bon idiome.",items:[["We must … our rights.","stand up for","break the ice","turn a blind eye to"],["The police can't … this injustice.","turn a blind eye to","stand up for","give a hand to"],["Could you … me … with my homework?","give / a hand","break / the ice","speak / mind"]]}],
  r:["Idiomes : <b>stand up for, turn a blind eye to, be in the same boat, a drop in the ocean, give someone a hand</b>."]},
 {t:"Session 3 · Réinvestissement",
  sit:"Vous faites un court discours pour le club des droits humains : comparez la situation d'hier et d'aujourd'hui, et utilisez au moins un idiome.",
  dire:["Today, girls are as intelligent as boys, and education is more important than money. The more children go to school, the better our country will be. We must stand up for our rights and never turn a blind eye to injustice.","",[["utiliser as… as","as intelligent as|as clever as|as strong as|as important as|as much as"],["utiliser un comparatif","more important|better|less|richer|than"],["utiliser the more","the more|the better|the harder"],["utiliser un idiome","stand up for|turn a blind eye|same boat|drop in the ocean|give a hand"]]],
  r:["Je sais <b>comparer</b> et utiliser quelques <b>idiomes</b> dans un discours."]}
 ]});

/* ---------- Unit 5 · REVIEW ---------- */
C('1ere_u5_rev',{t:"Unit 5 summary",fr:"Révision de l'unité 5",skill:'UNIT REVIEW',
 ctx:"Fin de l'unité 5 « Human rights ». Révisez puis faites votre auto-évaluation.",
 voc:"Tout le vocabulaire de l'unité 5 (droits de l'enfant, droits des femmes, mariage forcé, travail des enfants)",
 fonc:["Réviser le vocabulaire des droits humains","Réviser used to, I wish, so/such… that","Réviser les comparaisons et les idiomes","S'auto-évaluer"],
 dico:["review|révision|ri-viou","self-evaluation|auto-évaluation|sèlf i-va-liou-éï-cheunn"],
 lex:{cats:[["Les mots-clés de l'unité",["a right|un droit","a duty|un devoir","consent|le consentement","child labour|le travail des enfants","equal pay|l'égalité salariale","the right to vote|le droit de vote","a shelter|un refuge","Yours faithfully|formule de fin formelle"]]],
  expr:["Every child has the right to…|Tout enfant a le droit de…","I wish I had…|J'aurais aimé…"],
  phr:["They are so poor that they must work.|Ils sont si pauvres qu'ils doivent travailler."],
  gram:[["used to","Women used to stay at home.","Les femmes restaient à la maison."],["as… as","as clever as","aussi intelligent que"]],
  prat:["Complétez : It is … a hard job that… (so/such)|such","Donnez l'idiome : défendre|stand up for"]},
 ses:[
 {t:"Session 1 · Vocabulaire",
  p:[{k:'qcm',c:"Choisissez le bon mot.",items:[["Something you are allowed to have or do","a right","a duty","a wage"],["Something you must do","a duty","a right","a dream"],["Agreeing freely to something","consent","a dowry","a shelter"],["Dangerous work done by children","child labour","equal pay","education"],["A safe place for people in danger","a shelter","a plantation","a mine"]]},
     {k:'qcm',c:"Idiomes : choisissez le sens.",items:[["stand up for","defend","sit down","run away"],["turn a blind eye to","ignore on purpose","look at","repair"],["a drop in the ocean","a very small amount","a big wave","a lot of money"]]}],
  r:["Je révise : <b>right, duty, consent, child labour, shelter</b> et les idiomes."]},
 {t:"Session 2 · Grammaire",
  p:[{k:'qcm',c:"Choisissez la forme correcte.",items:[["Women … vote in the past.","couldn't","can't","didn't could"],["Girls … go to university in 1850.","didn't use to","didn't used","don't use to"],["I wish they … to me.","had listened","listen","have listened"],["They are … poor that they work.","so","such","such a"],["It is … a long day that they can't study.","such","so","so a"],["Girls are as clever … boys.","as","than","that"],["… you read, … you know.","The more / the more","More / more","Most / most"]]}],
  r:["Je révise <b>used to, I wish, so/such… that, as… as, the more… the more</b>."]},
 {t:"Session 3 · Let's self-evaluate",
  tab:["Now, I can… (Oui : 3 / Plus ou moins : 2 / Non : 1)",["Now, I can…","Leçon"],[["talk about children's rights","Lesson 1"],["compare women's lives in the past and today","Lesson 2"],["tell a testimony about forced marriage","Lesson 3"],["explain the causes and consequences of child labour","Lesson 4"],["write a formal letter","Lesson 5"],["make comparisons and use idioms","Lesson 6"]]],
  dire:["Now, I can talk about children's rights and women's rights. I can explain the causes of child labour, and I can write a formal letter. I can also make comparisons and use some idioms.","",[["parler des droits","rights|right|children|women"],["parler des écrits","formal letter|letter"],["dire ce que vous savez faire","i can|now"]]],
  r:["Je fais mon <b>auto-évaluation</b>.","Bravo ! Vous avez terminé la première moitié du programme de 1ère."]}
 ]});

})(window.ECOLE);
