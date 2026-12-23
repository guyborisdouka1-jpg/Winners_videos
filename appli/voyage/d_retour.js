/* L'Anglais du Voyageur — Partie 4 : le retour + cartes SOS */
(function(V){
V.e13={titre:'Le retour',ic:'🏠',
 accroche:'Dernier jour : vous libérez la chambre, vous réglez la note, vous rentrez à l\'aéroport… et vous repartez avec de beaux souvenirs. Une dernière étape pour finir le voyage en beauté.',
 objectif:'Faire votre check-out, vérifier la facture, rentrer à l\'aéroport et dire au revoir.',
 lecon:[
  {h:'La situation',p:['Le jour du départ, vous rendez la clé à la réception (**check-out**), vous vérifiez la **facture** (bill / invoice), puis vous demandez un **taxi** pour l\'aéroport. Si votre vol est tard, demandez à **laisser vos bagages** à l\'hôtel.']},
  {h:'Les phrases modèles à retenir',p:['**1. Partir : I\'d like to check out, please.**',['I\'d like to check out, please.','Je voudrais régler ma note et partir.'],'**2. Vérifier : What is this charge for?**',['What is this charge for?','À quoi correspond ce montant ?'],'**3. Organiser : Could you call a taxi for me?**',['Could you call a taxi to the airport for me?','Pourriez-vous m\'appeler un taxi pour l\'aéroport ?']]},
  {h:'Dire merci et au revoir',p:['• Thank you for everything. → Merci pour tout.','• I really enjoyed my stay. → J\'ai vraiment apprécié mon séjour.','• I hope to come back soon. → J\'espère revenir bientôt.','Ces phrases laissent une très bonne impression… et parfois un bon souvenir dans le livre d\'or de l\'hôtel !']},
  {h:'L\'astuce du coach',p:['Arrivez à l\'aéroport **3 heures avant** le vol retour, comme à l\'aller. Et gardez un peu de monnaie locale pour le taxi ou un café. Bravo : vous avez fait tout le voyage en anglais !']}
 ],
 voixA:'af_bella',avA:'👩🏼‍💼',nA:'La réceptionniste',
 scene:{lieu:'Réception de l\'hôtel, le dernier jour',l:[
  ['V','Good morning. I\'d like to check out, please. Room four-one-two.','Bonjour. Je voudrais partir, s\'il vous plaît. Chambre 412.'],
  ['A','Good morning, Mr Martin. Here is your bill. Did you use the minibar?','Bonjour, monsieur Martin. Voici votre note. Avez-vous utilisé le minibar ?'],
  ['V','No, I didn\'t. Sorry, what is this charge for?','Non. Pardon, à quoi correspond ce montant ?'],
  ['A','That\'s the city tax, two dollars per night.','C\'est la taxe de séjour, deux dollars par nuit.'],
  ['V','I see. Can I pay by card?','Je vois. Puis-je payer par carte ?'],
  ['A','Of course. Here is your receipt.','Bien sûr. Voici votre reçu.'],
  ['V','My flight is at nine p.m. Can I leave my bags here until five?','Mon vol est à 21 h. Puis-je laisser mes bagages ici jusqu\'à 17 h ?'],
  ['A','No problem. Here is your ticket for the bags.','Pas de problème. Voici votre ticket pour les bagages.'],
  ['V','And could you call a taxi to the airport for me at five?','Et pourriez-vous m\'appeler un taxi pour l\'aéroport à 17 h ?'],
  ['A','Certainly. How was your stay?','Certainement. Comment s\'est passé votre séjour ?'],
  ['V','Wonderful. I really enjoyed it. Thank you for everything!','Merveilleux. J\'ai vraiment apprécié. Merci pour tout !'],
  ['A','You\'re welcome. Have a safe flight home!','Avec plaisir. Bon vol de retour !']
 ]},
 questions:[
  {q:'Did you use the minibar?',fr:'Avez-vous utilisé le minibar ?',r:'No, I didn\'t.',rfr:'Non.',pr:'nô, aï di-deunt',astuce:'Question en « Did you…? » → « Yes, I did / No, I didn\'t ».'},
  {q:'Here is your bill.',fr:'Voici votre note.',r:'Sorry, what is this charge for?',rfr:'Pardon, à quoi correspond ce montant ?',pr:'so-ri, wott iz ziss tchardj for',astuce:'Vérifiez toujours la note avant de payer.'},
  {q:'How was your stay?',fr:'Comment s\'est passé votre séjour ?',r:'Wonderful, thank you.',rfr:'Merveilleux, merci.',pr:'weunn-deur-foul, sank you',astuce:'Aussi : great, very nice, perfect.'},
  {q:'Do you need a taxi?',fr:'Avez-vous besoin d\'un taxi ?',r:'Yes, to the airport at five, please.',rfr:'Oui, pour l\'aéroport à 17 h.',pr:'yèss, tou zi èr-pôrt at faïv, pliiz',astuce:'Réservez le taxi à l\'avance si votre vol est tôt.'},
  {q:'Can I help you with your bags?',fr:'Je peux vous aider avec vos bagages ?',r:'Yes, please. That\'s very kind.',rfr:'Oui, c\'est très gentil.',pr:'yèss, pliiz. zats vè-ri kaïnnd',astuce:'Dans beaucoup d\'hôtels, on donne un petit pourboire au bagagiste.'},
  {q:'Have a safe flight!',fr:'Bon vol !',r:'Thank you. Goodbye!',rfr:'Merci. Au revoir !',pr:'sank you. goud-baï',astuce:'« See you next time! » = à la prochaine !'}
 ],
 lexique:[
  {g:'Le départ',m:[['check-out','tchèk-aout','départ de l\'hôtel'],['bill / invoice','bil / inn-voïss','note / facture'],['charge','tchardj','montant facturé'],['city tax','si-ti taks','taxe de séjour'],['minibar','mi-ni-bar','minibar'],['luggage storage','leu-guidj stô-ridj','consigne à bagages']]},
  {g:'Au revoir',m:[['to enjoy','tou inn-djoï','apprécier'],['stay','stéï','séjour'],['souvenir','sou-ve-niir','souvenir (objet)'],['safe flight','séïf flaït','bon vol'],['to come back','tou keum bak','revenir'],['goodbye','goud-baï','au revoir']]}
 ],
 phrases:[
  ['I\'d like to check out, please.','aïd laïk tou tchèk aout, pliiz','Je voudrais partir (régler la note).'],
  ['What is this charge for?','wott iz ziss tchardj for','À quoi correspond ce montant ?'],
  ['Can I leave my bags here?','kann aï liiv maï bagz hiir','Puis-je laisser mes bagages ici ?'],
  ['Could you call a taxi for me?','koud you kôl e tak-si for mi','Pourriez-vous m\'appeler un taxi ?'],
  ['I really enjoyed my stay.','aï ri-li inn-djoïd maï stéï','J\'ai vraiment apprécié mon séjour.'],
  ['Thank you for everything!','sank you for èv-ri-sinng','Merci pour tout !']
 ],
 jeu:[
  {a:'Good morning! How can I help you?',fr:'Dites que vous voulez faire votre check-out.',k:[['check out','check-out','checkout','leave','pay']],m:'Good morning. I\'d like to check out, please.'},
  {a:'Here is your bill.',fr:'Demandez à quoi correspond un montant.',k:[['what'],['charge','this','for']],m:'Sorry, what is this charge for?'},
  {a:'Anything else?',fr:'Demandez à laisser vos bagages jusqu\'à 17 h.',k:[['leave','keep','store'],['bag','bags','luggage','suitcase']],m:'Can I leave my bags here until five?'},
  {a:'Do you need anything for your trip to the airport?',fr:'Demandez qu\'on vous appelle un taxi.',k:[['taxi','cab']],m:'Could you call a taxi to the airport for me?'},
  {a:'How was your stay?',fr:'Dites que c\'était super et remerciez.',k:[['thank','enjoyed','great','wonderful','nice','good','perfect']],m:'Wonderful. I really enjoyed it. Thank you for everything!'}
 ],
 quiz:[
  {q:'« I\'d like to check out » :',o:['je voudrais vérifier','je voudrais partir et régler ma note','je voudrais arriver'],b:1},
  {q:'« What is this charge for? » :',o:['à quoi correspond ce montant ?','combien je dois ?','où dois-je payer ?'],b:0},
  {q:'« Luggage storage » :',o:['la consigne à bagages','le magasin de valises','le tapis à bagages'],b:0},
  {q:'« Have a safe flight » :',o:['attachez votre ceinture','bon vol','votre vol est annulé'],b:1},
  {q:'« Did you use the minibar? » → réponse correcte :',o:['No, I didn\'t.','No, I don\'t use.','No, I am not.'],b:0}
 ],
 jeuOk:'Voyage terminé en beauté !',cert:'Le retour : maîtrisé !',
 bilan:['Je sais faire mon check-out','Je sais vérifier une facture','Je sais laisser mes bagages et réserver un taxi','Je sais remercier et dire au revoir','J\'ai fait tout mon voyage en anglais !']
};

/* ---- Cartes SOS : à montrer à la personne en face ---- */
V.sos=[
 ['🔁','Could you repeat that, please?','Pouvez-vous répéter, s\'il vous plaît ?'],
 ['🐢','Could you speak more slowly, please?','Pouvez-vous parler plus lentement ?'],
 ['✍️','Could you write it down, please?','Pouvez-vous l\'écrire, s\'il vous plaît ?'],
 ['🗣️','I don\'t speak English very well.','Je ne parle pas très bien anglais.'],
 ['🏨','Please take me to this address.','Emmenez-moi à cette adresse, s\'il vous plaît.'],
 ['🧭','I\'m lost. Can you help me?','Je suis perdu(e). Pouvez-vous m\'aider ?'],
 ['🛂','I lost my passport.','J\'ai perdu mon passeport.'],
 ['📱','My phone was stolen.','On m\'a volé mon téléphone.'],
 ['🩺','I need a doctor.','J\'ai besoin d\'un médecin.'],
 ['🚑','Please call an ambulance!','Appelez une ambulance, s\'il vous plaît !'],
 ['⚠️','I\'m allergic to…','Je suis allergique à…'],
 ['🇫🇷','Does anyone here speak French?','Quelqu\'un parle-t-il français ici ?']
];
})(window.VOY);
