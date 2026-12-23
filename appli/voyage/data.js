/* L'Anglais du Voyageur — contenu de l'appli (étape modèle : Aéroport & check-in) */
window.VOY={
etapes:[
 {id:'e1',ic:'🧳',t:'Avant de partir',s:'Papiers, visa, valise, carte SIM'},
 {id:'e2',ic:'🛫',t:'Aéroport & check-in',s:'Enregistrer ses bagages, obtenir sa carte d\'embarquement',open:1},
 {id:'e3',ic:'🛂',t:'Sécurité & embarquement',s:'Contrôle, annonces, porte, retard'},
 {id:'e4',ic:'✈️',t:'Dans l\'avion',s:'Le personnel de bord, les repas, l\'atterrissage'},
 {id:'e5',ic:'🧾',t:'Immigration & douane',s:'L\'entretien à l\'arrivée, sans stress'},
 {id:'e6',ic:'🔁',t:'Correspondance & bagages',s:'Transit, bagage perdu ou abîmé'},
 {id:'e7',ic:'🚕',t:'Transport & directions',s:'Taxi, VTC, bus, demander son chemin'},
 {id:'e8',ic:'🏨',t:'À l\'hôtel',s:'Arrivée, chambre, petits problèmes'},
 {id:'e9',ic:'💳',t:'Argent & paiements',s:'Distributeur, change, carte refusée'},
 {id:'e10',ic:'🍽️',t:'Restaurant & shopping',s:'Commander, payer, essayer, négocier'},
 {id:'e11',ic:'💬',t:'Rencontres & conversations',s:'Se présenter, faire connaissance'},
 {id:'e12',ic:'🚑',t:'Urgences & santé',s:'Pharmacie, médecin, police, objet perdu'},
 {id:'e13',ic:'🏠',t:'Le retour',s:'Check-out, retour à l\'aéroport, bon voyage'}
],
e2:{
 titre:'Aéroport & check-in',
 accroche:'Vous arrivez au comptoir avec votre valise. L\'agent vous regarde et commence à parler… vite. Dans cette étape, vous allez entendre exactement ce qu\'on vous dira, et vous entraîner à répondre — jusqu\'à recevoir votre carte d\'embarquement.',
 objectif:'Passer le check-in seul(e), comprendre chaque question et repartir avec votre carte d\'embarquement.',
 scene:{
  lieu:'Comptoir d\'enregistrement · vol pour Londres',
  roles:{A:'L\'agent',V:'Vous'},
  l:[
   ['A','Good morning! Where are you flying to today?','Bonjour ! Où allez-vous aujourd\'hui ?'],
   ['V','Good morning. I\'m flying to London.','Bonjour. Je vais à Londres.'],
   ['A','May I see your passport and your ticket, please?','Puis-je voir votre passeport et votre billet, s\'il vous plaît ?'],
   ['V','Sure, here you are.','Bien sûr, les voici.'],
   ['A','Thank you. How many bags are you checking in?','Merci. Combien de bagages enregistrez-vous ?'],
   ['V','Just one bag. And I have this carry-on.','Un seul bagage. Et j\'ai ce bagage à main.'],
   ['A','Please put your bag on the scale. It\'s twenty-two kilos. That\'s fine.','Posez votre bagage sur la balance, s\'il vous plaît. Il fait vingt-deux kilos. C\'est bon.'],
   ['A','Did you pack your bag yourself?','Avez-vous fait votre valise vous-même ?'],
   ['V','Yes, I did.','Oui.'],
   ['A','Are you carrying any liquids, batteries or sharp objects?','Transportez-vous des liquides, des batteries ou des objets tranchants ?'],
   ['V','No, I\'m not.','Non.'],
   ['A','Would you like a window seat or an aisle seat?','Voulez-vous une place côté hublot ou côté couloir ?'],
   ['V','A window seat, please.','Côté hublot, s\'il vous plaît.'],
   ['A','Here\'s your boarding pass. You\'re in seat twenty-four A. Boarding starts at nine fifteen, at gate B twelve.','Voici votre carte d\'embarquement. Vous êtes à la place 24A. L\'embarquement commence à 9 h 15, porte B12.'],
   ['V','Sorry, could you repeat the gate, please?','Pardon, pouvez-vous répéter la porte, s\'il vous plaît ?'],
   ['A','Gate B twelve. Go through security, then turn left. Have a nice flight!','Porte B12. Passez la sécurité, puis tournez à gauche. Bon vol !'],
   ['V','Thank you very much!','Merci beaucoup !']
  ]
 },
 questions:[
  {q:'Where are you flying to today?',fr:'Où allez-vous aujourd\'hui ?',r:'I\'m flying to London.',rfr:'Je vais à Londres.',pr:'aïm flaï-inng tou Leunn-deunn',astuce:'Remplacez « London » par votre destination : New York, Toronto, Dubai…'},
  {q:'May I see your passport, please?',fr:'Puis-je voir votre passeport ?',r:'Sure, here you are.',rfr:'Bien sûr, le voici.',pr:'chour, hiir you ar',astuce:'Tendez le passeport en le disant : c\'est poli et naturel.'},
  {q:'How many bags are you checking in?',fr:'Combien de bagages enregistrez-vous ?',r:'Just one bag.',rfr:'Un seul bagage.',pr:'djeust wann bag',astuce:'« Checking in » = mettre en soute. Le petit sac que vous gardez s\'appelle « carry-on ».'},
  {q:'Did you pack your bag yourself?',fr:'Avez-vous fait votre valise vous-même ?',r:'Yes, I did.',rfr:'Oui.',pr:'yèss, aï did',astuce:'Question de sécurité obligatoire : répondez toujours clairement.'},
  {q:'Are you carrying any liquids?',fr:'Avez-vous des liquides ?',r:'No, I\'m not.',rfr:'Non.',pr:'nô, aïm nott',astuce:'Liquides, batteries, briquets : au check-in, on vous le demande souvent.'},
  {q:'Window or aisle?',fr:'Hublot ou couloir ?',r:'A window seat, please.',rfr:'Côté hublot, s\'il vous plaît.',pr:'e winn-dô siit, pliiz',astuce:'« Aisle » se prononce « aïl » : le S ne se prononce pas !'},
  {q:'Your bag is overweight.',fr:'Votre bagage est trop lourd.',r:'How much is the extra fee?',rfr:'Combien coûte le supplément ?',pr:'haô meutch iz zi èkstra fii',astuce:'Vous pouvez aussi demander : « Can I take some things out? » (Je peux retirer des affaires ?)'},
  {q:'Boarding starts at nine fifteen, at gate B twelve.',fr:'L\'embarquement commence à 9 h 15, porte B12.',r:'Sorry, could you repeat the gate, please?',rfr:'Pardon, pouvez-vous répéter la porte ?',pr:'sori, koud you ri-piit ze guéït, pliiz',astuce:'Ne restez jamais dans le doute : faire répéter est normal et poli.'}
 ],
 lexique:[
  {g:'Au comptoir',m:[
   ['check-in counter','tchèk-inn kaonn-teur','comptoir d\'enregistrement'],
   ['passport','pass-pôrt','passeport'],
   ['ticket / booking','tikètt / bou-kinng','billet / réservation'],
   ['boarding pass','bôr-dinng pass','carte d\'embarquement'],
   ['seat','siit','place, siège'],
   ['window seat','winn-dô siit','place côté hublot'],
   ['aisle seat','aïl siit','place côté couloir']]},
  {g:'Les bagages',m:[
   ['checked bag','tchèkt bag','bagage en soute'],
   ['carry-on','ka-ri onn','bagage à main'],
   ['scale','skéïl','balance'],
   ['overweight','ô-veur-wéït','trop lourd, en excédent'],
   ['extra fee','èkstra fii','supplément à payer']]},
  {g:'Après le comptoir',m:[
   ['gate','guéït','porte d\'embarquement'],
   ['boarding time','bôr-dinng taïm','heure d\'embarquement'],
   ['security check','si-kiou-ri-ti tchèk','contrôle de sécurité'],
   ['departures board','di-par-tcheurz bôrd','tableau des départs'],
   ['delayed','di-léïd','retardé'],
   ['cancelled','kann-seuld','annulé']]}
 ],
 phrases:[
  ['I\'d like to check in, please.','aïd laïk tou tchèk inn, pliiz','Je voudrais m\'enregistrer, s\'il vous plaît.'],
  ['Can I take this bag as a carry-on?','kann aï téïk ziss bag az e ka-ri onn','Puis-je garder ce sac en bagage à main ?'],
  ['Is the flight on time?','iz ze flaït onn taïm','Le vol est-il à l\'heure ?'],
  ['Can I sit next to my friend?','kann aï sitt nèkst tou maï frènd','Puis-je m\'asseoir à côté de mon ami(e) ?'],
  ['Could you speak more slowly, please?','koud you spiik môr slô-li, pliiz','Pouvez-vous parler plus lentement ?'],
  ['Where is gate B twelve?','wèr iz guéït bii twèlv','Où est la porte B12 ?']
 ],
 jeu:[
  {a:'Good morning! Where are you flying to today?',fr:'Dites où vous allez.',k:[['flying','going','to'],['london','new york','toronto','paris','dubai','washington','canada','usa','england','america']],min:1,m:'Good morning. I\'m flying to London.'},
  {a:'May I see your passport and your ticket, please?',fr:'Donnez votre passeport poliment.',k:[['here','sure','of course','yes']],m:'Sure, here you are.'},
  {a:'How many bags are you checking in?',fr:'Dites que vous avez un seul bagage.',k:[['one','1','just','only']],m:'Just one bag.'},
  {a:'Did you pack your bag yourself?',fr:'Répondez oui.',k:[['yes','i did','yeah']],m:'Yes, I did.'},
  {a:'Are you carrying any liquids, batteries or sharp objects?',fr:'Répondez non.',k:[['no','not']],m:'No, I\'m not.'},
  {a:'Would you like a window seat or an aisle seat?',fr:'Demandez une place côté hublot.',k:[['window']],m:'A window seat, please.'},
  {a:'Here\'s your boarding pass. Boarding starts at nine fifteen, at gate B twelve.',fr:'Faites répéter la porte.',k:[['repeat','again','sorry','pardon','which gate','what gate']],m:'Sorry, could you repeat the gate, please?'}
 ],
 quiz:[
  {q:'L\'agent vous dit : « How many bags are you checking in? » Il veut savoir…',o:['combien de bagages vous mettez en soute','combien de bagages vous avez perdus','combien de kilos vous pouvez emporter'],b:0},
  {q:'Vous préférez être côté couloir. Vous dites :',o:['A window seat, please.','An aisle seat, please.','A gate seat, please.'],b:1},
  {q:'« Your bag is overweight » veut dire :',o:['Votre bagage est en retard.','Votre bagage est trop lourd.','Votre bagage est abîmé.'],b:1},
  {q:'Sur le tableau, votre vol est « delayed ». Cela veut dire :',o:['annulé','à l\'heure','retardé'],b:2},
  {q:'Vous n\'avez pas compris le numéro de la porte. Vous dites :',o:['Sorry, could you repeat the gate, please?','I don\'t have a gate.','Where are you flying to?'],b:0}
 ],
 bilan:[
  'Je comprends les questions de l\'agent au comptoir',
  'Je sais dire où je vais et combien de bagages j\'enregistre',
  'Je réponds aux questions de sécurité sans hésiter',
  'Je sais choisir ma place : hublot ou couloir',
  'Je sais faire répéter une information importante',
  'Je lis ma carte d\'embarquement : place, heure, porte'
 ]
}
};
