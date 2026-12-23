/* L'Anglais du Voyageur — Partie 2 : le départ */
(function(V){
/* ---- leçon du coach pour l'étape modèle ---- */
V.e2.lecon=[
 {h:'La situation',p:['Vous arrivez à l\'aéroport, en général **3 heures avant** un vol international. Première étape : le **comptoir d\'enregistrement** (check-in counter) de votre compagnie. Vous y déposez votre valise et vous recevez votre **carte d\'embarquement** (boarding pass).','Bonne nouvelle : l\'agent pose presque toujours **les mêmes questions, dans le même ordre**. Si vous les connaissez, vous ne serez jamais surpris(e).']},
 {h:'Ce que l\'agent va vous demander',p:['• Où vous allez → « Where are you flying to? »','• Vos documents → « May I see your passport? »','• Vos bagages → « How many bags are you checking in? »','• Deux questions de sécurité → « Did you pack your bag yourself? » et « Are you carrying any liquids? »','• Votre place → « Window or aisle? »','Ensuite, il vous donne la carte d\'embarquement et vous indique **l\'heure** et **la porte**. C\'est l\'information la plus importante : écoutez-la bien.']},
 {h:'Les phrases modèles à retenir',p:['**1. Dire où l\'on va : I\'m flying to + ville.**',['I\'m flying to London.','Je vais (en avion) à Londres.'],'**2. Répondre court et juste.** À une question en « Did you…? », on répond « Yes, I did / No, I didn\'t ». À une question en « Are you…? », on répond « Yes, I am / No, I\'m not ».',['Yes, I did.','Oui (je l\'ai fait).'],['No, I\'m not.','Non.'],'**3. Demander poliment : Could you + verbe…, please?**',['Could you repeat that, please?','Pouvez-vous répéter, s\'il vous plaît ?']]},
 {h:'Les pièges des francophones',p:['• **Aisle** se prononce « aïl » : le S est muet.','• On ne dit pas « I go to London » pour un vol, mais **I\'m flying to London**.','• **Luggage** (bagages) ne prend jamais de S : on dit « my luggage », pas « my luggages ».','• « Check in » veut dire **enregistrer** (au comptoir ou à l\'hôtel), pas « vérifier ».']},
 {h:'L\'astuce du coach',p:['Gardez votre **passeport et votre réservation** dans la main avant d\'arriver au comptoir. Souriez, saluez (« Good morning! ») et, si vous ne comprenez pas, faites répéter sans gêne : les agents ont l\'habitude. Et regardez toujours votre carte d\'embarquement : **gate** (porte), **boarding time** (heure d\'embarquement), **seat** (place).']}
];

V.e1={titre:'Avant de partir',ic:'🧳',
 accroche:'Le voyage commence bien avant l\'aéroport : réservation, assurance, valise, carte SIM. Dans cette étape, vous apprenez à gérer vos préparatifs en anglais, au téléphone, par email ou au comptoir d\'une agence.',
 objectif:'Réserver, vérifier vos documents et préparer votre valise sans rien oublier.',
 lecon:[
  {h:'La situation',p:['Avant de partir, vous aurez souvent besoin de l\'anglais : pour **confirmer une réservation** d\'hôtel, poser une question à une compagnie aérienne, vérifier les règles de bagages ou acheter une **assurance voyage** (travel insurance).','Dans la scène de cette étape, vous appelez le service client d\'une compagnie aérienne pour vérifier votre réservation.']},
  {h:'Les phrases modèles à retenir',p:['**1. Pour vérifier : I\'d like to check + chose.**',['I\'d like to check my booking.','Je voudrais vérifier ma réservation.'],'**2. Pour demander une règle : How many… / How much… ?**',['How many bags can I take?','Combien de bagages puis-je prendre ?'],['How much is an extra bag?','Combien coûte un bagage supplémentaire ?'],'**3. Pour épeler son nom** : apprenez l\'alphabet anglais, on vous le demandera toujours.',['Could you spell your last name, please?','Pouvez-vous épeler votre nom de famille ?']]},
  {h:'L\'alphabet qui piège',p:['• **A** se dit « éï », **E** se dit « ii », **I** se dit « aï ».','• **G** se dit « dji », **J** se dit « djéï ».','• **R** se dit « ar », **Y** se dit « waï », **W** se dit « deubeul-you ».','Entraînez-vous à épeler votre nom à voix haute : c\'est la première chose qu\'on vous demande au téléphone.']},
  {h:'L\'astuce du coach',p:['Faites une **liste de bagages** (packing list) la veille : passeport valide, visa, billet, réservation d\'hôtel, assurance, adaptateur de prise, chargeur. Gardez une **copie** de vos documents sur votre téléphone et une copie papier.']}
 ],
 voixA:'af_bella',avA:'👩🏼‍💼',nA:'Service client',
 scene:{lieu:'Au téléphone avec la compagnie aérienne',l:[
  ['A','Good afternoon, Sky Atlantic Airlines. How can I help you?','Bonjour, Sky Atlantic Airlines. Que puis-je pour vous ?'],
  ['V','Hello. I\'d like to check my booking, please.','Bonjour. Je voudrais vérifier ma réservation, s\'il vous plaît.'],
  ['A','Of course. What\'s your booking reference?','Bien sûr. Quelle est votre référence de réservation ?'],
  ['V','It\'s K, T, seven, four, nine, R.','C\'est K, T, 7, 4, 9, R.'],
  ['A','And could you spell your last name, please?','Et pouvez-vous épeler votre nom de famille, s\'il vous plaît ?'],
  ['V','Yes. M, A, R, T, I, N.','Oui. M, A, R, T, I, N.'],
  ['A','Thank you, Mr Martin. You\'re flying to Toronto on the fifth of March.','Merci, monsieur Martin. Vous partez pour Toronto le 5 mars.'],
  ['V','That\'s right. How many bags can I take?','C\'est exact. Combien de bagages puis-je prendre ?'],
  ['A','You can check one bag of twenty-three kilos, and take one carry-on.','Vous pouvez enregistrer un bagage de 23 kilos et prendre un bagage à main.'],
  ['V','How much is an extra bag?','Combien coûte un bagage supplémentaire ?'],
  ['A','It\'s sixty dollars if you pay online before your flight.','C\'est 60 dollars si vous payez en ligne avant votre vol.'],
  ['V','Great. Do I need a visa for Canada?','Parfait. Ai-je besoin d\'un visa pour le Canada ?'],
  ['A','Please check the official website for your nationality. Is there anything else?','Vérifiez sur le site officiel selon votre nationalité. Autre chose ?'],
  ['V','No, that\'s all. Thank you very much!','Non, c\'est tout. Merci beaucoup !']
 ]},
 questions:[
  {q:'What\'s your booking reference?',fr:'Quelle est votre référence de réservation ?',r:'It\'s K, T, seven, four, nine, R.',rfr:'C\'est KT749R.',pr:'its kéï, tii, sèvn, for, naïnn, ar',astuce:'La référence (6 lettres et chiffres) est sur votre email de réservation.'},
  {q:'Could you spell your last name, please?',fr:'Pouvez-vous épeler votre nom de famille ?',r:'Yes. M, A, R, T, I, N.',rfr:'Oui. M, A, R, T, I, N.',pr:'yèss. èm, éï, ar, tii, aï, ènn',astuce:'« Last name » = nom de famille ; « first name » = prénom.'},
  {q:'When are you travelling?',fr:'Quand voyagez-vous ?',r:'On the fifth of March.',rfr:'Le 5 mars.',pr:'onn ze fifs ov martch',astuce:'Pour les dates : on the + numéro (fifth, tenth…) + of + mois.'},
  {q:'Is there anything else?',fr:'Autre chose ?',r:'No, that\'s all. Thank you.',rfr:'Non, c\'est tout. Merci.',pr:'nô, zats ôl. sank you',astuce:'Phrase de fin de conversation, au téléphone comme au guichet.'},
  {q:'Do you have travel insurance?',fr:'Avez-vous une assurance voyage ?',r:'Yes, I do.',rfr:'Oui.',pr:'yèss, aï dou',astuce:'Question en « Do you…? » → « Yes, I do / No, I don\'t ».'},
  {q:'Is your passport valid for six months?',fr:'Votre passeport est-il valable six mois ?',r:'Yes, it\'s valid until 2029.',rfr:'Oui, il est valable jusqu\'en 2029.',pr:'yèss, its va-lid eunn-til twènn-ti twènn-ti naïnn',astuce:'Beaucoup de pays exigent un passeport valable 6 mois après le retour.'}
 ],
 lexique:[
  {g:'Les documents',m:[['passport','pass-pôrt','passeport'],['visa','vii-za','visa'],['valid','va-lid','valable'],['expired','iks-païeurd','expiré'],['booking / reservation','bou-kinng / ré-zeur-véï-cheunn','réservation'],['booking reference','bou-kinng rè-fe-reunns','référence de réservation'],['travel insurance','tra-vel inn-chou-reunns','assurance voyage'],['vaccination certificate','vak-si-néï-cheunn seur-ti-fi-ket','carnet de vaccination']]},
  {g:'La valise',m:[['suitcase','sout-kéïs','valise'],['backpack','bak-pak','sac à dos'],['packing list','pa-kinng list','liste de bagages'],['power adapter','paô-eur a-dap-teur','adaptateur de prise'],['charger','tchar-djeur','chargeur'],['SIM card','sim kard','carte SIM']]}
 ],
 phrases:[
  ['I\'d like to book a flight to New York.','aïd laïk tou bouk e flaït tou niou york','Je voudrais réserver un vol pour New York.'],
  ['I\'d like to check my booking.','aïd laïk tou tchèk maï bou-kinng','Je voudrais vérifier ma réservation.'],
  ['How many bags can I take?','haô mè-ni bagz kann aï téïk','Combien de bagages puis-je prendre ?'],
  ['Do I need a visa?','dou aï niid e vii-za','Ai-je besoin d\'un visa ?'],
  ['Can I change the date?','kann aï tchéïndj ze déït','Puis-je changer la date ?'],
  ['Where can I buy a local SIM card?','wèr kann aï baï e lô-keul sim kard','Où puis-je acheter une carte SIM locale ?']
 ],
 jeu:[
  {a:'Good afternoon, Sky Atlantic Airlines. How can I help you?',fr:'Dites que vous voulez vérifier votre réservation.',k:[['check','booking','reservation','confirm']],m:'Hello. I\'d like to check my booking, please.'},
  {a:'Could you spell your last name, please?',fr:'Épelez votre nom de famille (lettre par lettre).',k:[['yes','sure','m','a','b','c','d','e','s','t','n','o','r','l','i']],m:'Yes. M, A, R, T, I, N.'},
  {a:'You\'re flying to Toronto on the fifth of March.',fr:'Confirmez et demandez combien de bagages vous pouvez prendre.',k:[['how many','bags','luggage','bag']],m:'That\'s right. How many bags can I take?'},
  {a:'You can check one bag of twenty-three kilos.',fr:'Demandez le prix d\'un bagage supplémentaire.',k:[['how much','price','cost'],['bag','extra','another']],m:'How much is an extra bag?'},
  {a:'Is there anything else?',fr:'Dites que c\'est tout, et remerciez.',k:[['that\'s all','that is all','no','thank']],m:'No, that\'s all. Thank you very much!'}
 ],
 quiz:[
  {q:'« Booking reference » veut dire :',o:['la référence de réservation','le numéro de passeport','le numéro de siège'],b:0},
  {q:'On vous dit : « Could you spell your last name? ». On veut :',o:['votre prénom','que vous épeliez votre nom de famille','votre date de naissance'],b:1},
  {q:'Pour demander le prix d\'un bagage en plus, vous dites :',o:['How many is an extra bag?','How much is an extra bag?','Where is an extra bag?'],b:1},
  {q:'Votre passeport « expired » :',o:['il est valable','il est perdu','il n\'est plus valable'],b:2},
  {q:'La lettre « I » se prononce en anglais :',o:['« i »','« aï »','« éï »'],b:1}
 ],
 jeuOk:'Réservation vérifiée !',cert:'Préparatifs : maîtrisés !',
 bilan:['Je sais vérifier une réservation au téléphone','Je sais épeler mon nom en anglais','Je sais demander les règles de bagages','Je connais le vocabulaire des documents de voyage','Je prépare ma valise avec une liste en anglais']
};

V.e3={titre:'Sécurité & embarquement',ic:'🛂',
 accroche:'Après le check-in : le contrôle de sécurité, puis l\'attente à la porte. On vous donne des ordres rapides, et les annonces changent parfois tout : porte modifiée, vol retardé. Ici, vous apprenez à tout comprendre.',
 objectif:'Passer la sécurité sans stress, comprendre les annonces et embarquer à la bonne porte.',
 lecon:[
  {h:'La situation',p:['Au **contrôle de sécurité** (security check), l\'agent ne pose pas de questions : il donne des **ordres courts**. Il faut les comprendre vite : poser vos affaires dans un bac, enlever votre ceinture, passer sous le portique.','Ensuite, à la **porte d\'embarquement** (gate), écoutez les **annonces** : on y apprend les retards, les changements de porte et l\'ordre d\'embarquement.']},
  {h:'Les ordres à reconnaître',p:['En anglais, un ordre commence directement par le verbe, sans « you » :',['Put your bag in the tray.','Mettez votre sac dans le bac.'],['Take off your belt and shoes.','Enlevez votre ceinture et vos chaussures.'],['Step through, please.','Passez, s\'il vous plaît.'],['Raise your arms.','Levez les bras.'],'**« Please »** à la fin rend la phrase polie, mais c\'est toujours un ordre.']},
  {h:'Les annonces',p:['Une annonce suit toujours le même modèle : **nom du vol + destination + information**.',['Flight SA two-one-five to London is now boarding at gate B twelve.','Le vol SA215 pour Londres embarque maintenant porte B12.'],['This flight is delayed by forty minutes.','Ce vol est retardé de 40 minutes.'],['There is a gate change.','Il y a un changement de porte.'],'Retenez trois mots : **boarding** (embarquement), **delayed** (retardé), **gate change** (changement de porte).']},
  {h:'Les pièges des francophones',p:['• **Tray** (bac) se dit « tréï ».','• **Laptop** = ordinateur portable : on vous demande souvent de le sortir du sac.','• « Last call » = **dernier appel** : il faut courir !']},
  {h:'L\'astuce du coach',p:['Vérifiez **l\'écran des départs** (departures board) même après avoir reçu votre carte : la porte peut changer. Et si vous n\'êtes pas sûr(e), montrez votre carte à un agent : « Is this the right gate? »']}
 ],
 voixA:'am_fenrir',avA:'👮🏽‍♂️',nA:'L\'agent de sécurité',
 scene:{lieu:'Contrôle de sécurité, puis porte d\'embarquement',l:[
  ['A','Next, please. Put your bag and your jacket in the tray.','Suivant, s\'il vous plaît. Mettez votre sac et votre veste dans le bac.'],
  ['V','Do I need to take out my laptop?','Dois-je sortir mon ordinateur portable ?'],
  ['A','Yes, laptops in a separate tray. Any liquids?','Oui, les ordinateurs dans un bac séparé. Des liquides ?'],
  ['V','Just this small bottle of perfume.','Juste ce petit flacon de parfum.'],
  ['A','That\'s fine. Take off your belt and step through, please.','C\'est bon. Enlevez votre ceinture et passez, s\'il vous plaît.'],
  ['A','Raise your arms, please. Thank you, you can go.','Levez les bras, s\'il vous plaît. Merci, vous pouvez y aller.'],
  ['V','Thank you. Excuse me, is gate B twelve this way?','Merci. Excusez-moi, la porte B12, c\'est par ici ?'],
  ['A','Yes, straight ahead, then turn left.','Oui, tout droit, puis à gauche.'],
  ['V','Excuse me, is this the flight to London?','Excusez-moi, c\'est bien le vol pour Londres ?'],
  ['A','Yes, but it\'s delayed by forty minutes. Boarding will start at ten o\'clock.','Oui, mais il est retardé de 40 minutes. L\'embarquement commencera à 10 h.'],
  ['V','Thank you. Can I charge my phone somewhere?','Merci. Puis-je charger mon téléphone quelque part ?'],
  ['A','There are charging points next to the window.','Il y a des prises près de la vitre.']
 ]},
 questions:[
  {q:'Put your bag in the tray, please.',fr:'Mettez votre sac dans le bac.',r:'Okay. Do I need to take out my laptop?',rfr:'D\'accord. Dois-je sortir mon ordinateur ?',pr:'ô-kéï. dou aï niid tou téïk aout maï lap-top',astuce:'Sortez aussi les liquides (moins de 100 ml) dans un petit sac transparent.'},
  {q:'Any liquids in your bag?',fr:'Des liquides dans votre sac ?',r:'Just a small bottle of perfume.',rfr:'Juste un petit flacon de parfum.',pr:'djeust e smôl bo-teul ov peur-fioum',astuce:'Si vous n\'en avez pas : « No liquids. »'},
  {q:'Take off your shoes, please.',fr:'Enlevez vos chaussures.',r:'Okay, no problem.',rfr:'D\'accord, pas de problème.',pr:'ô-kéï, nô pro-bleum',astuce:'« Take off » = enlever ; « put on » = remettre.'},
  {q:'Is this your bag?',fr:'C\'est votre sac ?',r:'Yes, it\'s mine.',rfr:'Oui, c\'est le mien.',pr:'yèss, its maïnn',astuce:'Si l\'agent veut fouiller votre sac, restez calme : c\'est un contrôle normal.'},
  {q:'Can I see your boarding pass?',fr:'Puis-je voir votre carte d\'embarquement ?',r:'Here you are.',rfr:'La voici.',pr:'hiir you ar',astuce:'On vous la demandera plusieurs fois : gardez-la à la main.'},
  {q:'This flight is delayed.',fr:'Ce vol est retardé.',r:'How long is the delay?',rfr:'Combien de temps dure le retard ?',pr:'haô lonng iz ze di-léï',astuce:'Demandez aussi : « What time is boarding now? »'}
 ],
 lexique:[
  {g:'Au contrôle',m:[['security check','si-kiou-ri-ti tchèk','contrôle de sécurité'],['tray','tréï','bac'],['laptop','lap-top','ordinateur portable'],['liquids','li-kwidz','liquides'],['belt','bèlt','ceinture (de pantalon)'],['metal detector','mè-tel di-tèk-teur','portique de détection'],['to take off','tou téïk off','enlever']]},
  {g:'À la porte',m:[['gate','guéït','porte d\'embarquement'],['boarding','bôr-dinng','embarquement'],['departures board','di-par-tcheurz bôrd','écran des départs'],['delayed','di-léïd','retardé'],['gate change','guéït tchéïndj','changement de porte'],['last call','last kôl','dernier appel'],['duty-free shop','diou-ti frii chop','boutique hors taxes']]}
 ],
 phrases:[
  ['Do I need to take out my laptop?','dou aï niid tou téïk aout maï lap-top','Dois-je sortir mon ordinateur ?'],
  ['Is this the right gate for London?','iz ziss ze raït guéït for leunn-deunn','Est-ce la bonne porte pour Londres ?'],
  ['How long is the delay?','haô lonng iz ze di-léï','Combien de temps dure le retard ?'],
  ['What time does boarding start?','wott taïm deuz bôr-dinng start','À quelle heure commence l\'embarquement ?'],
  ['Where can I charge my phone?','wèr kann aï tchardj maï fônn','Où puis-je charger mon téléphone ?'],
  ['Where are the toilets, please?','wèr ar ze toï-lets, pliiz','Où sont les toilettes, s\'il vous plaît ?']
 ],
 jeu:[
  {a:'Next, please. Put your bag and your jacket in the tray.',fr:'Demandez si vous devez sortir votre ordinateur.',k:[['laptop','computer']],m:'Do I need to take out my laptop?'},
  {a:'Any liquids?',fr:'Dites que vous avez juste un petit flacon de parfum.',k:[['perfume','bottle','small','no']],m:'Just a small bottle of perfume.'},
  {a:'Is this your bag?',fr:'Répondez que oui, c\'est le vôtre.',k:[['yes','mine','it is']],m:'Yes, it\'s mine.'},
  {a:'Can I see your boarding pass?',fr:'Donnez-la poliment.',k:[['here','sure','yes']],m:'Here you are.'},
  {a:'Your flight is delayed.',fr:'Demandez combien de temps dure le retard.',k:[['how long','what time','delay']],m:'How long is the delay?'},
  {a:'Can I help you?',fr:'Demandez si c\'est la bonne porte pour Londres.',k:[['gate','right','london','flight']],m:'Is this the right gate for London?'}
 ],
 quiz:[
  {q:'L\'agent dit : « Take off your belt ». Vous devez :',o:['remettre votre ceinture','enlever votre ceinture','montrer votre billet'],b:1},
  {q:'« Last call for flight SA215 » veut dire :',o:['le vol est annulé','c\'est le dernier appel pour embarquer','le vol est arrivé'],b:1},
  {q:'Vous voulez savoir combien de temps dure le retard :',o:['How long is the delay?','How much is the delay?','Where is the delay?'],b:0},
  {q:'« There is a gate change » :',o:['la porte a changé','le vol a changé d\'heure','il faut changer d\'avion'],b:0},
  {q:'« Tray » veut dire :',o:['train','bac','billet'],b:1}
 ],
 jeuOk:'Contrôle passé !',cert:'Sécurité & embarquement : maîtrisés !',
 bilan:['Je comprends les ordres au contrôle de sécurité','Je sais dire ce qu\'il y a dans mon sac','Je comprends les annonces : boarding, delayed, gate change','Je sais demander si je suis à la bonne porte','Je sais demander combien de temps dure un retard']
};

V.e4={titre:'Dans l\'avion',ic:'✈️',
 accroche:'Vous êtes à bord. Le personnel vous parle pour votre place, les bagages, le repas, les boissons et le formulaire d\'arrivée. Quelques phrases suffisent pour voyager confortablement… et ne pas rester sans manger !',
 objectif:'Trouver sa place, commander repas et boissons, demander ce dont vous avez besoin à bord.',
 lecon:[
  {h:'La situation',p:['À bord, vous parlez surtout avec le **personnel de cabine** (cabin crew : flight attendants). Ils vous aident à trouver votre **place** (seat), ranger votre bagage dans le **compartiment** (overhead bin), puis ils servent les **repas** (meals) et les **boissons** (drinks).']},
  {h:'Le choix du repas',p:['Pour le repas, on vous propose souvent deux plats : **« Chicken or beef? »** ou **« Chicken or pasta? »**. Répondez simplement avec le plat, puis « please ».',['Chicken, please.','Du poulet, s\'il vous plaît.'],'Pour demander quelque chose, utilisez **Could I have…?** (Pourrais-je avoir…?) : c\'est la formule la plus polie et la plus utile du voyage.',['Could I have some water, please?','Pourrais-je avoir de l\'eau, s\'il vous plaît ?'],['Could I have a blanket, please?','Pourrais-je avoir une couverture ?']]},
  {h:'Ce qu\'on vous dira',p:['• « Please fasten your seatbelt. » → Attachez votre ceinture.','• « Please put your seat in the upright position. » → Redressez votre siège.','• « Would you like something to drink? » → Voulez-vous boire quelque chose ?','• « We will be landing shortly. » → Nous allons bientôt atterrir.']},
  {h:'Les pièges des francophones',p:['• **Seat** (siège, « siit ») et **sit** (s\'asseoir, « sitt ») : la longueur du son change le sens.','• On ne dit pas « I want water » : c\'est trop direct. Dites **« Could I have some water, please? »**']},
  {h:'L\'astuce du coach',p:['Avant d\'atterrir, on vous donne parfois une **carte de débarquement** (landing card / arrival card). Remplissez-la dans l\'avion : nom, numéro de passeport, adresse de séjour. Gardez l\'adresse de votre hôtel notée sur un papier.']}
 ],
 voixA:'af_bella',avA:'👩🏼‍✈️',nA:'L\'hôtesse',
 scene:{lieu:'À bord du vol pour New York',l:[
  ['V','Excuse me, where is seat twenty-four A?','Excusez-moi, où est la place 24A ?'],
  ['A','It\'s on the left, by the window. You can put your bag in the overhead bin.','C\'est à gauche, côté hublot. Vous pouvez mettre votre sac dans le compartiment.'],
  ['A','Please fasten your seatbelt. We are ready for take-off.','Attachez votre ceinture, s\'il vous plaît. Nous sommes prêts à décoller.'],
  ['A','Would you like something to drink?','Voulez-vous boire quelque chose ?'],
  ['V','Could I have some orange juice, please?','Pourrais-je avoir du jus d\'orange, s\'il vous plaît ?'],
  ['A','Of course. And for dinner, chicken or pasta?','Bien sûr. Et pour le dîner, poulet ou pâtes ?'],
  ['V','Chicken, please. Could I also have a blanket? I\'m a bit cold.','Poulet, s\'il vous plaît. Pourrais-je aussi avoir une couverture ? J\'ai un peu froid.'],
  ['A','Sure, I\'ll bring you one.','Bien sûr, je vous en apporte une.'],
  ['V','Excuse me, how long is the flight?','Excusez-moi, combien de temps dure le vol ?'],
  ['A','About eight hours. Here is your arrival card. Please fill it in before landing.','Environ huit heures. Voici votre carte d\'arrivée. Remplissez-la avant l\'atterrissage.'],
  ['V','Thank you. Could I borrow a pen, please?','Merci. Pourrais-je emprunter un stylo, s\'il vous plaît ?'],
  ['A','Here you are. We will be landing shortly.','Tenez. Nous allons bientôt atterrir.']
 ]},
 questions:[
  {q:'Would you like something to drink?',fr:'Voulez-vous boire quelque chose ?',r:'Could I have some water, please?',rfr:'Pourrais-je avoir de l\'eau ?',pr:'koud aï hav seum wô-teur, pliiz',astuce:'Remplacez « water » par juice (jus), coffee, tea…'},
  {q:'Chicken or pasta?',fr:'Poulet ou pâtes ?',r:'Chicken, please.',rfr:'Poulet, s\'il vous plaît.',pr:'tchi-kinn, pliiz',astuce:'Vous ne mangez pas de viande ? « Do you have a vegetarian meal? »'},
  {q:'Please fasten your seatbelt.',fr:'Attachez votre ceinture.',r:'Okay.',rfr:'D\'accord.',pr:'ô-kéï',astuce:'Le voyant « seatbelt » allumé = ceinture obligatoire.'},
  {q:'Can I get you anything else?',fr:'Autre chose ?',r:'Could I have a blanket, please?',rfr:'Pourrais-je avoir une couverture ?',pr:'koud aï hav e blann-kèt, pliiz',astuce:'Aussi : a pillow (oreiller), headphones (écouteurs).'},
  {q:'Please fill in your arrival card.',fr:'Remplissez votre carte d\'arrivée.',r:'Could I borrow a pen, please?',rfr:'Pourrais-je emprunter un stylo ?',pr:'koud aï bo-rô e pènn, pliiz',astuce:'Ayez toujours un stylo dans votre sac à main !'},
  {q:'Could you put your seat up, please?',fr:'Pouvez-vous redresser votre siège ?',r:'Sorry, of course.',rfr:'Pardon, bien sûr.',pr:'so-ri, ov kôrss',astuce:'Au décollage, à l\'atterrissage et pendant les repas, le siège doit être droit.'}
 ],
 lexique:[
  {g:'Dans la cabine',m:[['cabin crew','ka-binn krou','personnel de cabine'],['flight attendant','flaït a-tènn-deunt','hôtesse / steward'],['seatbelt','siit-bèlt','ceinture de sécurité'],['overhead bin','ô-veur-hèd binn','compartiment à bagages'],['tray table','tréï téï-beul','tablette'],['blanket','blann-kèt','couverture'],['pillow','pi-lô','oreiller']]},
  {g:'Le vol',m:[['take-off','téïk-off','décollage'],['landing','lann-dinng','atterrissage'],['turbulence','teur-biou-leunns','turbulences'],['meal','miil','repas'],['arrival card','a-raï-vel kard','carte d\'arrivée'],['to fill in','tou fil inn','remplir (un formulaire)']]}
 ],
 phrases:[
  ['Excuse me, where is my seat?','iks-kiouz mi, wèr iz maï siit','Excusez-moi, où est ma place ?'],
  ['Could I have some water, please?','koud aï hav seum wô-teur, pliiz','Pourrais-je avoir de l\'eau ?'],
  ['Do you have a vegetarian meal?','dou you hav e vè-dji-tè-ri-eunn miil','Avez-vous un repas végétarien ?'],
  ['How long is the flight?','haô lonng iz ze flaït','Combien de temps dure le vol ?'],
  ['Could I change seats?','koud aï tchéïndj siits','Pourrais-je changer de place ?'],
  ['I don\'t feel well.','aï dônt fiil wèl','Je ne me sens pas bien.']
 ],
 jeu:[
  {a:'Hello, welcome on board. Can I help you?',fr:'Demandez où est la place 24A.',k:[['where','seat','24','twenty']],m:'Excuse me, where is seat twenty-four A?'},
  {a:'Would you like something to drink?',fr:'Demandez poliment de l\'eau ou un jus.',k:[['could i have','can i have','please','water','juice','coffee','tea']],m:'Could I have some water, please?'},
  {a:'For dinner, chicken or pasta?',fr:'Choisissez votre plat.',k:[['chicken','pasta','vegetarian']],m:'Chicken, please.'},
  {a:'Can I get you anything else?',fr:'Demandez une couverture.',k:[['blanket','pillow']],m:'Could I have a blanket, please?'},
  {a:'Please fill in your arrival card before landing.',fr:'Demandez à emprunter un stylo.',k:[['pen']],m:'Could I borrow a pen, please?'},
  {a:'Is everything all right?',fr:'Dites que vous ne vous sentez pas bien.',k:[['feel','sick','not well','ill','unwell']],m:'I don\'t feel well.'}
 ],
 quiz:[
  {q:'« Please fasten your seatbelt » :',o:['Enlevez votre ceinture','Attachez votre ceinture','Levez-vous'],b:1},
  {q:'La façon la plus polie de demander de l\'eau :',o:['I want water.','Give me water.','Could I have some water, please?'],b:2},
  {q:'« Overhead bin » est :',o:['le compartiment à bagages','la poubelle','les toilettes'],b:0},
  {q:'« We will be landing shortly » :',o:['nous décollons','nous allons bientôt atterrir','il y a des turbulences'],b:1},
  {q:'Pour remplir un formulaire, on dit :',o:['to fill in','to fill out of','to feel in'],b:0}
 ],
 jeuOk:'Vol confortable !',cert:'À bord : maîtrisé !',
 bilan:['Je sais trouver ma place et ranger mon bagage','Je comprends les consignes de l\'équipage','Je sais commander à boire et choisir mon repas','Je sais demander poliment ce dont j\'ai besoin','Je sais remplir ma carte d\'arrivée']
};
})(window.VOY);
