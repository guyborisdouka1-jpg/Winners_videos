/* L'Anglais du Voyageur — Partie 3 : sur place */
(function(V){
V.e5={titre:'Immigration & douane',ic:'🧾',
 accroche:'Vous atterrissez. Avant de sortir, un agent de l\'immigration vous pose quelques questions, en face à face. C\'est le moment le plus stressant du voyage. Ici, vous allez l\'avoir vécu plusieurs fois avant le vrai jour.',
 objectif:'Répondre calmement et clairement aux questions de l\'agent d\'immigration, puis passer la douane.',
 lecon:[
  {h:'La situation',p:['À l\'arrivée, vous passez au **contrôle des passeports** (passport control / immigration). L\'agent vérifie votre passeport, votre visa, et pose **4 ou 5 questions courtes**. Il veut savoir **pourquoi** vous venez, **combien de temps** vous restez et **où** vous logez.','Ensuite, vous récupérez votre valise et passez la **douane** (customs), qui peut vous demander ce que vous transportez.']},
  {h:'Les 5 questions presque toujours posées',p:['• What is the purpose of your visit? → Le but de votre visite ?','• How long are you staying? → Combien de temps restez-vous ?','• Where are you staying? → Où logez-vous ?','• Is this your first visit? → C\'est votre première visite ?','• What do you do? → Que faites-vous dans la vie ?','Vos réponses doivent être **les mêmes que sur votre demande de visa**. Restez simple et vrai.']},
  {h:'Les phrases modèles à retenir',p:['**1. Le but du voyage : I\'m here for + nom / I\'m here to + verbe.**',['I\'m here for tourism.','Je suis ici pour le tourisme.'],['I\'m here to visit my brother.','Je suis ici pour rendre visite à mon frère.'],'**2. La durée : for + durée.**',['For two weeks.','Pendant deux semaines.'],'**3. Le logement : I\'m staying at + lieu.**',['I\'m staying at the Park Hotel.','Je loge au Park Hotel.']]},
  {h:'Les pièges des francophones',p:['• On ne dit pas « since two weeks » mais **for two weeks**.','• « What do you do? » ne veut pas dire « que faites-vous maintenant ? » mais **quel est votre métier ?** → « I\'m a teacher. »','• Ne plaisantez jamais avec l\'agent et ne donnez pas trop de détails : **réponse courte, vraie, précise**.']},
  {h:'L\'astuce du coach',p:['Gardez dans une pochette : **passeport, visa, réservation d\'hôtel, billet retour, lettre d\'invitation** si vous en avez une. Si l\'agent demande une preuve, vous la montrez tout de suite : « Here is my hotel booking. »']}
 ],
 voixA:'am_fenrir',avA:'👮🏾‍♂️',nA:'L\'agent d\'immigration',
 scene:{lieu:'Contrôle des passeports · aéroport de New York',l:[
  ['A','Next! Good morning. Passport, please.','Suivant ! Bonjour. Passeport, s\'il vous plaît.'],
  ['V','Good morning, officer. Here you are.','Bonjour, monsieur l\'agent. Le voici.'],
  ['A','What is the purpose of your visit?','Quel est le but de votre visite ?'],
  ['V','I\'m here for tourism.','Je suis ici pour le tourisme.'],
  ['A','How long are you staying?','Combien de temps restez-vous ?'],
  ['V','For two weeks.','Deux semaines.'],
  ['A','Where are you staying?','Où logez-vous ?'],
  ['V','I\'m staying at the Park Hotel, in Manhattan. Here is my booking.','Je loge au Park Hotel, à Manhattan. Voici ma réservation.'],
  ['A','Is this your first visit to the United States?','C\'est votre première visite aux États-Unis ?'],
  ['V','Yes, it is.','Oui.'],
  ['A','What do you do?','Que faites-vous dans la vie ?'],
  ['V','I\'m an accountant.','Je suis comptable.'],
  ['A','Do you have a return ticket?','Avez-vous un billet retour ?'],
  ['V','Yes, I\'m flying back on the twentieth of June.','Oui, je rentre le 20 juin.'],
  ['A','Please look at the camera. Right hand on the scanner. Thank you, enjoy your stay.','Regardez la caméra. Main droite sur le scanner. Merci, bon séjour.'],
  ['V','Thank you very much.','Merci beaucoup.']
 ]},
 questions:[
  {q:'What is the purpose of your visit?',fr:'Quel est le but de votre visite ?',r:'I\'m here for tourism.',rfr:'Je suis ici pour le tourisme.',pr:'aïm hiir for tou-ri-zeum',astuce:'Autres réponses : for business (affaires), to visit my family (famille), to study (études).'},
  {q:'How long are you staying?',fr:'Combien de temps restez-vous ?',r:'For two weeks.',rfr:'Deux semaines.',pr:'for tou wiiks',astuce:'Toujours « for » + durée : for ten days, for a month.'},
  {q:'Where are you staying?',fr:'Où logez-vous ?',r:'I\'m staying at the Park Hotel.',rfr:'Je loge au Park Hotel.',pr:'aïm stéï-inng at ze park hô-tèl',astuce:'Chez quelqu\'un : « I\'m staying with my sister. »'},
  {q:'Is this your first visit?',fr:'C\'est votre première visite ?',r:'Yes, it is.',rfr:'Oui.',pr:'yèss, it iz',astuce:'Sinon : « No, I came here in 2024. »'},
  {q:'What do you do?',fr:'Quel est votre métier ?',r:'I\'m an accountant.',rfr:'Je suis comptable.',pr:'aïm ann a-kaonn-teunt',astuce:'I\'m a teacher, a nurse, a student, a business owner…'},
  {q:'Do you have a return ticket?',fr:'Avez-vous un billet retour ?',r:'Yes, I\'m flying back on June twentieth.',rfr:'Oui, je rentre le 20 juin.',pr:'yèss, aïm flaï-inng bak onn djounn twènn-ti-ess',astuce:'Ayez la réservation sur votre téléphone ou en papier.'},
  {q:'Anything to declare?',fr:'Quelque chose à déclarer ? (douane)',r:'No, nothing to declare.',rfr:'Non, rien à déclarer.',pr:'nô, neu-sinng tou di-klèr',astuce:'Nourriture, grosses sommes d\'argent : déclarez-les, c\'est plus sûr.'}
 ],
 lexique:[
  {g:'L\'immigration',m:[['passport control','pass-pôrt keunn-trôl','contrôle des passeports'],['immigration officer','i-mi-gréï-cheunn o-fi-seur','agent d\'immigration'],['purpose','peur-peuss','but'],['stay','stéï','séjour / rester'],['return ticket','ri-teurn ti-kèt','billet retour'],['invitation letter','inn-vi-téï-cheunn lè-teur','lettre d\'invitation'],['fingerprints','finn-gueur-prints','empreintes digitales']]},
  {g:'Bagages et douane',m:[['baggage claim','ba-guidj kléïm','retrait des bagages'],['carousel','ka-reu-sèl','tapis à bagages'],['customs','keuss-teumz','douane'],['to declare','tou di-klèr','déclarer'],['nothing to declare','neu-sinng tou di-klèr','rien à déclarer'],['exit','èg-zit','sortie']]}
 ],
 phrases:[
  ['I\'m here for tourism.','aïm hiir for tou-ri-zeum','Je suis ici pour le tourisme.'],
  ['I\'m here to visit my family.','aïm hiir tou vi-zit maï fa-mi-li','Je suis ici pour voir ma famille.'],
  ['I\'m staying for ten days.','aïm stéï-inng for tènn déïz','Je reste dix jours.'],
  ['Here is my hotel booking.','hiir iz maï hô-tèl bou-kinng','Voici ma réservation d\'hôtel.'],
  ['Where is the baggage claim?','wèr iz ze ba-guidj kléïm','Où est le retrait des bagages ?'],
  ['I have nothing to declare.','aï hav neu-sinng tou di-klèr','Je n\'ai rien à déclarer.']
 ],
 jeu:[
  {a:'Good morning. Passport, please.',fr:'Saluez et donnez votre passeport.',k:[['here','good morning','hello','sure']],m:'Good morning, officer. Here you are.'},
  {a:'What is the purpose of your visit?',fr:'Dites que vous venez pour le tourisme (ou votre vrai motif).',k:[['tourism','holiday','vacation','visit','business','study','family','work']],m:'I\'m here for tourism.'},
  {a:'How long are you staying?',fr:'Donnez la durée de votre séjour.',k:[['week','weeks','days','day','month','months']],m:'For two weeks.'},
  {a:'Where are you staying?',fr:'Dites où vous logez.',k:[['hotel','staying','with my','at']],m:'I\'m staying at the Park Hotel.'},
  {a:'What do you do?',fr:'Donnez votre métier.',k:[['i\'m','i am','work','student','teacher','accountant','business','nurse','engineer']],m:'I\'m an accountant.'},
  {a:'Do you have a return ticket?',fr:'Répondez oui et donnez la date de retour.',k:[['yes'],['back','return','june','july','on','ticket','flying']],m:'Yes, I\'m flying back on June twentieth.'},
  {a:'Anything to declare?',fr:'Répondez que vous n\'avez rien à déclarer.',k:[['nothing','no']],m:'No, nothing to declare.'}
 ],
 quiz:[
  {q:'« What is the purpose of your visit? » demande :',o:['le but de votre visite','la durée de votre séjour','votre adresse'],b:0},
  {q:'Pour dire « pendant deux semaines » :',o:['since two weeks','for two weeks','during two weeks ago'],b:1},
  {q:'« What do you do? » veut dire :',o:['Que faites-vous ici ?','Quel est votre métier ?','Que voulez-vous ?'],b:1},
  {q:'« Baggage claim » est :',o:['le retrait des bagages','la réclamation','la douane'],b:0},
  {q:'À la douane, « nothing to declare » :',o:['rien à déclarer','tout est déclaré','je dois payer'],b:0}
 ],
 jeuOk:'Bienvenue dans le pays !',cert:'Immigration : maîtrisée !',
 bilan:['Je comprends les 5 questions de l\'agent d\'immigration','Je donne le but, la durée et le lieu de mon séjour','Je dis mon métier en anglais','Je sais montrer mes justificatifs','Je passe la douane : nothing to declare']
};

V.e6={titre:'Correspondance & bagages',ic:'🔁',
 accroche:'Un vol avec escale, une correspondance serrée, une valise qui n\'arrive pas sur le tapis… Ce sont les imprévus les plus fréquents. Avec les bonnes phrases, vous les réglez calmement.',
 objectif:'Trouver sa correspondance et déclarer un bagage perdu ou abîmé.',
 lecon:[
  {h:'La situation',p:['Si votre vol a une **escale** (layover / stopover), vous suivez les panneaux **« Transfers »** ou **« Connecting flights »**. Pas besoin de sortir de l\'aéroport dans la plupart des cas.','Si votre valise n\'arrive pas, allez au bureau **« Lost and found »** ou **« Baggage services »**, avant de sortir de la zone des bagages.']},
  {h:'Les phrases modèles à retenir',p:['**1. Demander son chemin : Where do I go for…?**',['Where do I go for connecting flights?','Où dois-je aller pour les correspondances ?'],'**2. Signaler un problème : My + chose + is + problème.**',['My suitcase is missing.','Ma valise n\'est pas arrivée.'],['My bag is damaged.','Mon sac est abîmé.'],'**3. Décrire sa valise : It\'s a + taille + couleur + suitcase.**',['It\'s a large black suitcase with a red ribbon.','C\'est une grande valise noire avec un ruban rouge.']]},
  {h:'L\'ordre des mots',p:['En anglais, l\'adjectif se place **avant** le nom, et dans cet ordre : **taille → couleur → matière** → nom.',['a small blue bag','un petit sac bleu'],['a big grey suitcase','une grande valise grise']]},
  {h:'L\'astuce du coach',p:['Gardez toujours le **ticket de bagage** (baggage tag) collé sur votre carte d\'embarquement : on vous le demandera. Et mettez un vêtement de rechange dans votre bagage à main.']}
 ],
 voixA:'af_bella',avA:'👩🏽‍💼',nA:'L\'agente des bagages',
 scene:{lieu:'Bureau des bagages · aéroport de Londres',l:[
  ['V','Excuse me, my suitcase didn\'t arrive.','Excusez-moi, ma valise n\'est pas arrivée.'],
  ['A','I\'m sorry to hear that. What was your flight number?','Je suis désolée. Quel était votre numéro de vol ?'],
  ['V','SA two-one-five, from New York.','SA215, en provenance de New York.'],
  ['A','Do you have your baggage tag?','Avez-vous votre ticket de bagage ?'],
  ['V','Yes, here it is, on my boarding pass.','Oui, le voici, sur ma carte d\'embarquement.'],
  ['A','Can you describe your suitcase?','Pouvez-vous décrire votre valise ?'],
  ['V','It\'s a large black suitcase with a red ribbon on the handle.','C\'est une grande valise noire avec un ruban rouge sur la poignée.'],
  ['A','Thank you. It\'s probably still in New York. It should arrive tomorrow.','Merci. Elle est sans doute encore à New York. Elle devrait arriver demain.'],
  ['V','Can you deliver it to my hotel?','Pouvez-vous la livrer à mon hôtel ?'],
  ['A','Yes. Please write your hotel address and your phone number here.','Oui. Écrivez l\'adresse de votre hôtel et votre numéro de téléphone ici.'],
  ['V','Okay. Will I get a reference number?','D\'accord. Vais-je recevoir un numéro de dossier ?'],
  ['A','Yes, here it is. You can track your bag online.','Oui, le voici. Vous pouvez suivre votre bagage en ligne.']
 ]},
 questions:[
  {q:'What was your flight number?',fr:'Quel était votre numéro de vol ?',r:'SA two-one-five, from New York.',rfr:'SA215, de New York.',pr:'èss éï tou wann faïv, from niou york',astuce:'Les numéros se lisent chiffre par chiffre : two-one-five.'},
  {q:'Do you have your baggage tag?',fr:'Avez-vous votre ticket de bagage ?',r:'Yes, here it is.',rfr:'Oui, le voici.',pr:'yèss, hiir it iz',astuce:'Le ticket est souvent collé au dos de la carte d\'embarquement.'},
  {q:'Can you describe your suitcase?',fr:'Pouvez-vous décrire votre valise ?',r:'It\'s a large black suitcase.',rfr:'C\'est une grande valise noire.',pr:'its e lardj blak sout-kéïs',astuce:'Taille + couleur + nom. Ajoutez un détail : with a red ribbon.'},
  {q:'Where are you staying?',fr:'Où logez-vous ?',r:'At the Park Hotel. Here is the address.',rfr:'Au Park Hotel. Voici l\'adresse.',pr:'at ze park hô-tèl. hiir iz zi a-drèss',astuce:'Ayez l\'adresse écrite : c\'est plus rapide que de l\'épeler.'},
  {q:'Are you connecting to another flight?',fr:'Avez-vous une correspondance ?',r:'Yes, I\'m connecting to Toronto.',rfr:'Oui, j\'ai une correspondance pour Toronto.',pr:'yèss, aïm keu-nèk-tinng tou to-ronn-tô',astuce:'Suivez les panneaux « Transfers ».'},
  {q:'Your connection is at gate C four.',fr:'Votre correspondance est porte C4.',r:'How long does it take to get there?',rfr:'Combien de temps faut-il pour y aller ?',pr:'haô lonng deuz it téïk tou guèt zèr',astuce:'Correspondance serrée ? « My connection is very short. Can you help me? »'}
 ],
 lexique:[
  {g:'La correspondance',m:[['connecting flight','keu-nèk-tinng flaït','vol de correspondance'],['layover / stopover','léï-ô-veur / stop-ô-veur','escale'],['transfers','trannss-feurz','correspondances (panneau)'],['to miss a flight','tou miss e flaït','rater un vol'],['to rebook','tou rii-bouk','réserver à nouveau']]},
  {g:'Les bagages',m:[['missing','mi-sinng','manquant'],['lost and found','lost ennd faonnd','objets trouvés'],['damaged','da-midjd','abîmé'],['baggage tag','ba-guidj tag','ticket de bagage'],['handle','hann-deul','poignée'],['to deliver','tou di-li-veur','livrer'],['reference number','rè-fe-reunns neum-beur','numéro de dossier']]}
 ],
 phrases:[
  ['Where do I go for connecting flights?','wèr dou aï gô for keu-nèk-tinng flaïts','Où dois-je aller pour les correspondances ?'],
  ['I missed my connection.','aï mist maï keu-nèk-cheunn','J\'ai raté ma correspondance.'],
  ['My suitcase is missing.','maï sout-kéïs iz mi-sinng','Ma valise n\'est pas arrivée.'],
  ['My bag is damaged.','maï bag iz da-midjd','Mon sac est abîmé.'],
  ['Can you deliver it to my hotel?','kann you di-li-veur it tou maï hô-tèl','Pouvez-vous la livrer à mon hôtel ?'],
  ['When will it arrive?','wènn wil it a-raïv','Quand arrivera-t-elle ?']
 ],
 jeu:[
  {a:'Hello, can I help you?',fr:'Dites que votre valise n\'est pas arrivée.',k:[['suitcase','bag','luggage'],['missing','didn\'t arrive','lost','not arrive','did not arrive']],m:'Excuse me, my suitcase didn\'t arrive.'},
  {a:'Can you describe your suitcase?',fr:'Décrivez-la : taille et couleur.',k:[['black','blue','red','grey','gray','green','brown','white','small','large','big']],m:'It\'s a large black suitcase with a red ribbon.'},
  {a:'It should arrive tomorrow.',fr:'Demandez qu\'on la livre à votre hôtel.',k:[['deliver','send','bring'],['hotel']],m:'Can you deliver it to my hotel?'},
  {a:'You missed your connection, sir.',fr:'Demandez si on peut vous réserver un autre vol.',k:[['another','next','rebook','new'],['flight']],m:'Can you rebook me on the next flight?'},
  {a:'Your connecting flight leaves from gate C four.',fr:'Demandez combien de temps il faut pour y aller.',k:[['how long','how far','how much time']],m:'How long does it take to get there?'}
 ],
 quiz:[
  {q:'« My suitcase is missing » veut dire :',o:['ma valise est abîmée','ma valise n\'est pas arrivée','ma valise est trop lourde'],b:1},
  {q:'La bonne description :',o:['a suitcase black large','a large black suitcase','a black large suitcase'],b:1},
  {q:'« Layover » veut dire :',o:['escale','retard','annulation'],b:0},
  {q:'Pour une correspondance, on suit le panneau :',o:['Exit','Transfers','Customs'],b:1},
  {q:'« I missed my connection » :',o:['j\'ai trouvé ma correspondance','j\'ai raté ma correspondance','ma correspondance est annulée'],b:1}
 ],
 jeuOk:'Problème réglé !',cert:'Correspondances & bagages : maîtrisés !',
 bilan:['Je sais trouver ma correspondance','Je sais signaler une valise perdue ou abîmée','Je sais décrire ma valise (taille, couleur)','Je sais demander qu\'on livre mon bagage à l\'hôtel','Je sais demander un nouveau vol si j\'ai raté ma correspondance']
};

V.e7={titre:'Transport & directions',ic:'🚕',
 accroche:'Sortir de l\'aéroport, prendre un taxi au bon prix, comprendre un chauffeur, trouver le bon bus ou la bonne station : c\'est là que l\'anglais vous fait gagner du temps… et de l\'argent.',
 objectif:'Prendre un taxi ou un transport public, et demander puis comprendre un chemin.',
 lecon:[
  {h:'La situation',p:['À la sortie, vous avez le choix : **taxi** (taxi rank = station de taxis), **VTC** (ride-hailing app), **bus**, **train** ou **métro** (subway aux États-Unis, underground ou tube à Londres).','Avant de monter dans un taxi, **demandez toujours le prix approximatif**.']},
  {h:'Les phrases modèles à retenir',p:['**1. Donner sa destination : Could you take me to + adresse?**',['Could you take me to this address, please?','Pouvez-vous m\'emmener à cette adresse ?'],'**2. Le prix : How much is it to + lieu?**',['How much is it to downtown?','Combien pour aller au centre-ville ?'],'**3. Demander son chemin : How do I get to + lieu?**',['How do I get to the train station?','Comment aller à la gare ?']]},
  {h:'Comprendre les directions',p:['• Go straight → allez tout droit','• Turn left / turn right → tournez à gauche / à droite','• It\'s on your left → c\'est sur votre gauche','• At the corner → au coin','• Next to / opposite → à côté de / en face de','• It\'s a five-minute walk → c\'est à 5 minutes à pied']},
  {h:'Les pièges des francophones',p:['• On ne dit pas « How much does it cost to downtown? » mais **How much is it to downtown?**','• Aux États-Unis, un billet aller-retour = **round-trip ticket** ; au Royaume-Uni = **return ticket**.']},
  {h:'L\'astuce du coach',p:['Gardez l\'adresse de votre hôtel **écrite** sur votre téléphone et sur papier. Montrez-la au chauffeur : « Here is the address. » C\'est la phrase qui évite toutes les erreurs.']}
 ],
 voixA:'am_fenrir',avA:'🧔🏻',nA:'Le chauffeur',
 scene:{lieu:'Station de taxis · sortie de l\'aéroport',l:[
  ['V','Hello. Could you take me to this address, please?','Bonjour. Pouvez-vous m\'emmener à cette adresse ?'],
  ['A','Sure. The Park Hotel, in Manhattan. Get in.','Bien sûr. Le Park Hotel, à Manhattan. Montez.'],
  ['V','How much is it, more or less?','Combien ça coûte, à peu près ?'],
  ['A','About sixty dollars, depending on the traffic.','Environ 60 dollars, selon la circulation.'],
  ['V','Okay. Can I pay by card?','D\'accord. Puis-je payer par carte ?'],
  ['A','Yes, no problem. Is this your first time in New York?','Oui, pas de problème. C\'est votre première fois à New York ?'],
  ['V','Yes, it is. How long does it take?','Oui. Combien de temps faut-il ?'],
  ['A','Around forty-five minutes. There\'s a lot of traffic today.','Environ 45 minutes. Il y a beaucoup de circulation aujourd\'hui.'],
  ['A','Here we are. That\'s sixty-two dollars.','Nous y sommes. Ça fait 62 dollars.'],
  ['V','Here you are. Could I have a receipt, please?','Tenez. Pourrais-je avoir un reçu ?'],
  ['A','Of course. Enjoy your stay!','Bien sûr. Bon séjour !']
 ]},
 questions:[
  {q:'Where to?',fr:'Où allez-vous ?',r:'To the Park Hotel, please. Here is the address.',rfr:'Au Park Hotel. Voici l\'adresse.',pr:'tou ze park hô-tèl, pliiz. hiir iz zi a-drèss',astuce:'« Where to? » est la question classique du chauffeur.'},
  {q:'Cash or card?',fr:'Espèces ou carte ?',r:'Card, please.',rfr:'Par carte.',pr:'kard, pliiz',astuce:'Demandez avant de partir : « Can I pay by card? »'},
  {q:'Where would you like to get off?',fr:'Où voulez-vous descendre ?',r:'Here is fine, thank you.',rfr:'Ici, c\'est bien, merci.',pr:'hiir iz faïnn, sank you',astuce:'Dans un bus : « Can you tell me when to get off? »'},
  {q:'Single or return?',fr:'Aller simple ou aller-retour ?',r:'A return ticket, please.',rfr:'Un aller-retour, s\'il vous plaît.',pr:'e ri-teurn ti-kèt, pliiz',astuce:'Aux États-Unis : « one-way or round-trip? »'},
  {q:'Go straight, then take the second left.',fr:'Allez tout droit, puis la 2e à gauche.',r:'Is it far from here?',rfr:'Est-ce loin d\'ici ?',pr:'iz it far from hiir',astuce:'Réponse fréquente : « It\'s a five-minute walk. »'},
  {q:'Can I help you? You look lost.',fr:'Je peux vous aider ? Vous avez l\'air perdu.',r:'Yes, how do I get to the train station?',rfr:'Oui, comment aller à la gare ?',pr:'yèss, haô dou aï guèt tou ze tréïnn stéï-cheunn',astuce:'Si c\'est compliqué : « Can you show me on the map? »'}
 ],
 lexique:[
  {g:'Les transports',m:[['taxi rank','tak-si rannk','station de taxis'],['bus stop','beuss stop','arrêt de bus'],['subway / underground','seub-wéï / eunn-deur-graonnd','métro (USA / UK)'],['train station','tréïnn stéï-cheunn','gare'],['platform','plat-fôrm','quai'],['one-way ticket','wann-wéï ti-kèt','aller simple'],['round-trip / return ticket','raonnd-trip / ri-teurn ti-kèt','aller-retour'],['fare','fèr','prix du trajet'],['traffic jam','tra-fik djam','embouteillage']]},
  {g:'Les directions',m:[['straight ahead','stréït e-hèd','tout droit'],['turn left','teurn lèft','tournez à gauche'],['turn right','teurn raït','tournez à droite'],['at the corner','at ze kôr-neur','au coin'],['opposite','o-po-zit','en face de'],['next to','nèkst tou','à côté de'],['far / near','far / niir','loin / près']]}
 ],
 phrases:[
  ['Could you take me to this address?','koud you téïk mi tou ziss a-drèss','Pouvez-vous m\'emmener à cette adresse ?'],
  ['How much is it to downtown?','haô meutch iz it tou daonn-taonn','Combien pour aller au centre-ville ?'],
  ['Does this bus go to the city center?','deuz ziss beuss gô tou ze si-ti sènn-teur','Ce bus va-t-il au centre-ville ?'],
  ['How do I get to the train station?','haô dou aï guèt tou ze tréïnn stéï-cheunn','Comment aller à la gare ?'],
  ['Can you show me on the map?','kann you chô mi onn ze map','Pouvez-vous me montrer sur la carte ?'],
  ['Can you stop here, please?','kann you stop hiir, pliiz','Pouvez-vous vous arrêter ici ?']
 ],
 jeu:[
  {a:'Hi! Where to?',fr:'Donnez votre destination et montrez l\'adresse.',k:[['hotel','address','take me','to the']],m:'Could you take me to this address, please?'},
  {a:'Okay, get in.',fr:'Demandez le prix approximatif.',k:[['how much','price','cost']],m:'How much is it, more or less?'},
  {a:'About sixty dollars.',fr:'Demandez si vous pouvez payer par carte.',k:[['card']],m:'Can I pay by card?'},
  {a:'Excuse me, can I help you?',fr:'Demandez comment aller à la gare.',k:[['how do i get','where is','how can i get','way to'],['station','train']],m:'How do I get to the train station?'},
  {a:'Go straight, then turn left at the corner.',fr:'Demandez si c\'est loin.',k:[['far','how long','walk']],m:'Is it far from here?'},
  {a:'Here we are. That\'s sixty-two dollars.',fr:'Payez et demandez un reçu.',k:[['receipt']],m:'Here you are. Could I have a receipt, please?'}
 ],
 quiz:[
  {q:'Pour demander le prix d\'un trajet en taxi :',o:['How much is it to downtown?','How much it costs to downtown?','What price downtown?'],b:0},
  {q:'« Turn right » :',o:['tournez à gauche','allez tout droit','tournez à droite'],b:2},
  {q:'« It\'s a five-minute walk » :',o:['c\'est à 5 minutes à pied','c\'est à 5 km','il faut 5 minutes en taxi'],b:0},
  {q:'À Londres, le métro s\'appelle :',o:['the subway','the underground / the tube','the metro bus'],b:1},
  {q:'« Platform » veut dire :',o:['billet','quai','arrêt de bus'],b:1}
 ],
 jeuOk:'Arrivé(e) à bon port !',cert:'Transports : maîtrisés !',
 bilan:['Je sais prendre un taxi et demander le prix','Je sais demander à payer par carte et avoir un reçu','Je sais acheter un billet (aller simple, aller-retour)','Je sais demander mon chemin','Je comprends les directions : straight, left, right, opposite']
};

V.e8={titre:'À l\'hôtel',ic:'🏨',
 accroche:'L\'arrivée à l\'hôtel, la clé, le wifi, le petit-déjeuner… et parfois une climatisation qui ne marche pas. Avec cette étape, vous gérez tout à la réception comme un habitué.',
 objectif:'Faire votre check-in, poser vos questions et régler un problème dans la chambre.',
 lecon:[
  {h:'La situation',p:['À la **réception** (front desk / reception), vous donnez votre nom et votre réservation. On vous demande votre **passeport** et souvent une **carte bancaire** pour la caution (deposit). On vous donne la **clé** (key card) et les informations : wifi, petit-déjeuner, heure de départ.']},
  {h:'Les phrases modèles à retenir',p:['**1. Arriver : I have a reservation under the name + nom.**',['I have a reservation under the name Martin.','J\'ai une réservation au nom de Martin.'],'**2. Poser une question : What time is + moment?**',['What time is breakfast?','À quelle heure est le petit-déjeuner ?'],['What time is check-out?','À quelle heure faut-il libérer la chambre ?'],'**3. Signaler un problème : The + objet + isn\'t working.**',['The air conditioning isn\'t working.','La climatisation ne fonctionne pas.']]},
  {h:'Les pièges des francophones',p:['• **Check-out** = l\'heure à laquelle on libère la chambre (souvent 11 h ou midi).','• **Elevator** (USA) = **lift** (UK) = ascenseur.','• **First floor** aux États-Unis = rez-de-chaussée ; au Royaume-Uni = 1er étage. Le rez-de-chaussée britannique = **ground floor**.']},
  {h:'L\'astuce du coach',p:['Prenez une **carte de l\'hôtel** (business card) à la réception : elle a l\'adresse. Si vous vous perdez, vous la montrez au chauffeur de taxi.']}
 ],
 voixA:'af_bella',avA:'👩🏼‍💼',nA:'La réceptionniste',
 scene:{lieu:'Réception du Park Hotel',l:[
  ['A','Good evening and welcome to the Park Hotel. How can I help you?','Bonsoir et bienvenue au Park Hotel. Que puis-je pour vous ?'],
  ['V','Good evening. I have a reservation under the name Martin.','Bonsoir. J\'ai une réservation au nom de Martin.'],
  ['A','Yes, Mr Martin, a single room for five nights. May I see your passport and a credit card for the deposit?','Oui, monsieur Martin, une chambre simple pour cinq nuits. Puis-je voir votre passeport et une carte bancaire pour la caution ?'],
  ['V','Here you are. Is breakfast included?','Les voici. Le petit-déjeuner est-il inclus ?'],
  ['A','Yes, it is. Breakfast is from seven to ten, on the ground floor.','Oui. Le petit-déjeuner est de 7 h à 10 h, au rez-de-chaussée.'],
  ['V','What\'s the wifi password?','Quel est le mot de passe du wifi ?'],
  ['A','It\'s on your key card holder. You\'re in room four-one-two, on the fourth floor.','Il est sur la pochette de votre clé. Vous êtes chambre 412, au 4e étage.'],
  ['V','Thank you. What time is check-out?','Merci. À quelle heure faut-il libérer la chambre ?'],
  ['A','Check-out is at eleven a.m.','Le départ est à 11 h.'],
  ['V','Hello, this is room four-one-two. The air conditioning isn\'t working.','Allô, ici la chambre 412. La climatisation ne fonctionne pas.'],
  ['A','I\'m sorry about that. I\'ll send someone up right away.','Je suis désolée. J\'envoie quelqu\'un tout de suite.'],
  ['V','Thank you. Could I also have an extra towel, please?','Merci. Pourrais-je aussi avoir une serviette de plus ?']
 ]},
 questions:[
  {q:'Do you have a reservation?',fr:'Avez-vous une réservation ?',r:'Yes, under the name Martin.',rfr:'Oui, au nom de Martin.',pr:'yèss, eunn-deur ze néïm mar-tinn',astuce:'Préparez l\'email de confirmation sur votre téléphone.'},
  {q:'May I see your passport, please?',fr:'Puis-je voir votre passeport ?',r:'Here you are.',rfr:'Le voici.',pr:'hiir you ar',astuce:'À l\'hôtel aussi, on vous le demande presque toujours.'},
  {q:'We need a card for the deposit.',fr:'Il nous faut une carte pour la caution.',r:'How much is the deposit?',rfr:'De combien est la caution ?',pr:'haô meutch iz ze di-po-zit',astuce:'La caution est rendue au départ si tout va bien.'},
  {q:'How many nights are you staying?',fr:'Combien de nuits restez-vous ?',r:'Five nights.',rfr:'Cinq nuits.',pr:'faïv naïts',astuce:'Hôtel → on compte en nuits (nights), pas en jours.'},
  {q:'How can I help you? (au téléphone)',fr:'Que puis-je pour vous ?',r:'This is room four-one-two. The shower isn\'t working.',rfr:'Ici la chambre 412. La douche ne fonctionne pas.',pr:'ziss iz roum for wann tou. ze chaô-eur iz-eunt weur-kinng',astuce:'Commencez par votre numéro de chambre : « This is room… »'},
  {q:'Would you like a wake-up call?',fr:'Voulez-vous être réveillé par téléphone ?',r:'Yes, at six a.m., please.',rfr:'Oui, à 6 h, s\'il vous plaît.',pr:'yèss, at siks éï-èm, pliiz',astuce:'a.m. = le matin ; p.m. = l\'après-midi / le soir.'}
 ],
 lexique:[
  {g:'À la réception',m:[['front desk / reception','freunt dèsk / ri-sèp-cheunn','réception'],['single / double room','sinn-gueul / deu-beul roum','chambre simple / double'],['key card','kii kard','carte-clé'],['deposit','di-po-zit','caution'],['breakfast included','brèk-feust inn-klou-did','petit-déjeuner inclus'],['check-in / check-out','tchèk-inn / tchèk-aout','arrivée / départ'],['ground floor','graonnd flôr','rez-de-chaussée (UK)'],['elevator / lift','è-li-véï-teur / lift','ascenseur (USA / UK)']]},
  {g:'Dans la chambre',m:[['air conditioning','èr keunn-di-cheu-ninng','climatisation'],['towel','taô-eul','serviette'],['shower','chaô-eur','douche'],['wifi password','waï-faï pass-weurd','mot de passe wifi'],['housekeeping','haous-kii-pinng','service de ménage'],['wake-up call','wéïk-eup kôl','réveil par téléphone'],['isn\'t working','iz-eunt weur-kinng','ne fonctionne pas']]}
 ],
 phrases:[
  ['I have a reservation under the name Martin.','aï hav e ré-zeur-véï-cheunn eunn-deur ze néïm mar-tinn','J\'ai une réservation au nom de Martin.'],
  ['Is breakfast included?','iz brèk-feust inn-klou-did','Le petit-déjeuner est-il inclus ?'],
  ['What\'s the wifi password?','wots ze waï-faï pass-weurd','Quel est le mot de passe wifi ?'],
  ['The air conditioning isn\'t working.','zi èr keunn-di-cheu-ninng iz-eunt weur-kinng','La climatisation ne fonctionne pas.'],
  ['Could I have an extra towel, please?','koud aï hav ann èks-tra taô-eul, pliiz','Pourrais-je avoir une serviette de plus ?'],
  ['Can I leave my bags here after check-out?','kann aï liiv maï bagz hiir af-teur tchèk-aout','Puis-je laisser mes bagages après le départ ?']
 ],
 jeu:[
  {a:'Good evening, welcome to the Park Hotel. How can I help you?',fr:'Dites que vous avez une réservation à votre nom.',k:[['reservation','booking','booked']],m:'Good evening. I have a reservation under the name Martin.'},
  {a:'May I see your passport, please?',fr:'Donnez-le et demandez si le petit-déjeuner est inclus.',k:[['breakfast']],m:'Here you are. Is breakfast included?'},
  {a:'You\'re in room four-one-two.',fr:'Demandez le mot de passe du wifi.',k:[['wifi','wi-fi','password','internet']],m:'What\'s the wifi password?'},
  {a:'Anything else?',fr:'Demandez l\'heure du départ (check-out).',k:[['check-out','checkout','check out','leave'],['time','when']],m:'What time is check-out?'},
  {a:'Reception, how can I help you?',fr:'Dites que la climatisation de la chambre 412 ne marche pas.',k:[['air conditioning','air-conditioning','ac','air conditioner','not working','isn\'t working','doesn\'t work','broken']],m:'This is room four-one-two. The air conditioning isn\'t working.'}
 ],
 quiz:[
  {q:'Pour arriver à l\'hôtel, vous dites :',o:['I have a reservation under the name Martin.','I have a reservation on the name Martin.','I am reservation Martin.'],b:0},
  {q:'« Check-out is at eleven » :',o:['vous devez libérer la chambre à 11 h','le petit-déjeuner est à 11 h','la réception ouvre à 11 h'],b:0},
  {q:'« The shower isn\'t working » :',o:['la douche est sale','la douche ne fonctionne pas','il n\'y a pas de douche'],b:1},
  {q:'Au Royaume-Uni, le rez-de-chaussée est :',o:['the first floor','the ground floor','the main floor'],b:1},
  {q:'« Deposit » à l\'hôtel :',o:['la caution','le dépôt de bagages','le reçu'],b:0}
 ],
 jeuOk:'Bienvenue dans votre chambre !',cert:'Hôtel : maîtrisé !',
 bilan:['Je sais faire mon check-in à la réception','Je sais demander le petit-déjeuner, le wifi, l\'heure de départ','Je sais signaler un problème dans la chambre','Je sais demander une serviette, un réveil, un service','Je connais les différences d\'étages USA / UK']
};

V.e9={titre:'Argent & paiements',ic:'💳',
 accroche:'Retirer de l\'argent, changer des devises, payer par carte… et comprendre ce qui se passe quand la carte est refusée. Cette étape vous évite les mauvaises surprises.',
 objectif:'Changer de l\'argent, retirer, payer et régler un problème de carte.',
 lecon:[
  {h:'La situation',p:['Dans les pays anglophones, on paie beaucoup **par carte** (card) ou **sans contact** (contactless). Gardez quand même un peu d\'**espèces** (cash). Pour changer de l\'argent, allez dans un **bureau de change** (currency exchange) et regardez le **taux** (exchange rate) et la **commission**.']},
  {h:'Les phrases modèles à retenir',p:['**1. Changer : I\'d like to change + somme + into + monnaie.**',['I\'d like to change two hundred euros into dollars.','Je voudrais changer 200 euros en dollars.'],'**2. Demander le taux : What\'s the exchange rate?**',['What\'s the exchange rate today?','Quel est le taux de change aujourd\'hui ?'],'**3. Payer : Can I pay by card / in cash?**',['Can I pay by card?','Puis-je payer par carte ?']]},
  {h:'Lire les grands nombres',p:['• 100 = one hundred ; 250 = two hundred and fifty (UK) / two hundred fifty (USA)','• 1 000 = one thousand ; 1 500 = one thousand five hundred','• $ 9.99 = nine ninety-nine','En anglais, on met un **point** pour les décimales et une **virgule** pour les milliers : $1,250.50.']},
  {h:'L\'astuce du coach',p:['Prévenez votre banque avant de partir que vous utilisez votre carte à l\'étranger. Et notez le **numéro d\'urgence** de votre banque, en cas de carte bloquée ou volée.']}
 ],
 voixA:'am_fenrir',avA:'👨🏻‍💼',nA:'L\'agent de change',
 scene:{lieu:'Bureau de change, puis une boutique',l:[
  ['V','Hello. I\'d like to change two hundred euros into dollars, please.','Bonjour. Je voudrais changer 200 euros en dollars.'],
  ['A','Sure. The exchange rate today is one point zero eight.','Bien sûr. Le taux aujourd\'hui est de 1,08.'],
  ['V','Is there a commission?','Y a-t-il une commission ?'],
  ['A','Yes, three dollars. So you get two hundred and thirteen dollars.','Oui, trois dollars. Vous recevez donc 213 dollars.'],
  ['V','Okay. Could I have some small notes, please?','D\'accord. Pourrais-je avoir des petites coupures ?'],
  ['A','Of course. Here you are, and here is your receipt.','Bien sûr. Les voici, et voici votre reçu.'],
  ['A','That\'s forty-five dollars, please. Cash or card?','Ça fait 45 dollars. Espèces ou carte ?'],
  ['V','Card, please.','Par carte.'],
  ['A','I\'m sorry, your card was declined.','Désolé, votre carte a été refusée.'],
  ['V','Oh, can I try again? If not, I\'ll pay in cash.','Oh, puis-je réessayer ? Sinon, je paie en espèces.'],
  ['A','No problem. It worked this time.','Pas de problème. Ça a marché cette fois.']
 ]},
 questions:[
  {q:'Cash or card?',fr:'Espèces ou carte ?',r:'Card, please.',rfr:'Par carte.',pr:'kard, pliiz',astuce:'Sans contact : « Can I pay contactless? »'},
  {q:'Your card was declined.',fr:'Votre carte a été refusée.',r:'Can I try again?',rfr:'Puis-je réessayer ?',pr:'kann aï traï e-guènn',astuce:'Ça arrive souvent à l\'étranger : gardez une 2e carte ou du cash.'},
  {q:'Enter your PIN, please.',fr:'Tapez votre code.',r:'Okay.',rfr:'D\'accord.',pr:'ô-kéï',astuce:'PIN = code confidentiel : ne le dites jamais à voix haute.'},
  {q:'How would you like your money?',fr:'Comment voulez-vous vos billets ?',r:'Small notes, please.',rfr:'Des petites coupures.',pr:'smôl nôts, pliiz',astuce:'Aux États-Unis, on dit « small bills ».'},
  {q:'Would you like a receipt?',fr:'Voulez-vous un reçu ?',r:'Yes, please.',rfr:'Oui, s\'il vous plaît.',pr:'yèss, pliiz',astuce:'Gardez les reçus pour vérifier vos dépenses.'},
  {q:'Would you like to pay in dollars or in euros?',fr:'Payer en dollars ou en euros ?',r:'In dollars, please.',rfr:'En dollars.',pr:'inn do-leurz, pliiz',astuce:'Payez dans la monnaie locale : c\'est souvent moins cher.'}
 ],
 lexique:[
  {g:'L\'argent',m:[['cash','kach','espèces'],['notes / bills','nôts / bilz','billets (UK / USA)'],['coins','koïnz','pièces'],['change','tchéïndj','monnaie (rendue)'],['currency exchange','keu-reunn-si iks-tchéïndj','bureau de change'],['exchange rate','iks-tchéïndj réït','taux de change'],['commission / fee','ko-mi-cheunn / fii','commission / frais']]},
  {g:'Payer',m:[['ATM / cash machine','éï-tii-èm / kach me-chiinn','distributeur'],['to withdraw','tou wiz-drô','retirer'],['PIN','pinn','code confidentiel'],['card declined','kard di-klaïnd','carte refusée'],['contactless','konn-takt-lèss','sans contact'],['receipt','ri-siit','reçu'],['tip','tip','pourboire']]}
 ],
 phrases:[
  ['Where is the nearest ATM?','wèr iz ze nii-rest éï-tii-èm','Où est le distributeur le plus proche ?'],
  ['I\'d like to change some money.','aïd laïk tou tchéïndj seum meu-ni','Je voudrais changer de l\'argent.'],
  ['What\'s the exchange rate?','wots zi iks-tchéïndj réït','Quel est le taux de change ?'],
  ['Is there a commission?','iz zèr e ko-mi-cheunn','Y a-t-il une commission ?'],
  ['Can I pay by card?','kann aï péï baï kard','Puis-je payer par carte ?'],
  ['My card was declined.','maï kard woz di-klaïnd','Ma carte a été refusée.']
 ],
 jeu:[
  {a:'Hello, how can I help you?',fr:'Dites que vous voulez changer de l\'argent.',k:[['change','exchange'],['money','euros','dollars','pounds']],m:'I\'d like to change two hundred euros into dollars, please.'},
  {a:'The exchange rate is one point zero eight.',fr:'Demandez s\'il y a une commission.',k:[['commission','fee','charge']],m:'Is there a commission?'},
  {a:'How would you like your money?',fr:'Demandez des petites coupures.',k:[['small'],['notes','bills']],m:'Small notes, please.'},
  {a:'That\'s forty-five dollars. Cash or card?',fr:'Choisissez la carte.',k:[['card','contactless']],m:'Card, please.'},
  {a:'I\'m sorry, your card was declined.',fr:'Demandez à réessayer.',k:[['try again','again','another','cash']],m:'Can I try again?'},
  {a:'Excuse me, are you looking for something?',fr:'Demandez où est le distributeur le plus proche.',k:[['atm','cash machine','cash point','bank']],m:'Where is the nearest ATM?'}
 ],
 quiz:[
  {q:'« Your card was declined » :',o:['votre carte a été acceptée','votre carte a été refusée','votre carte est expirée'],b:1},
  {q:'« ATM » est :',o:['un bureau de change','un distributeur automatique','une banque en ligne'],b:1},
  {q:'Pour changer de l\'argent, vous dites :',o:['I\'d like to change some money.','I\'d like to exchange me money.','I want money change.'],b:0},
  {q:'$1,250.50 se lit :',o:['one thousand two hundred fifty dollars and fifty cents','twelve fifty dollars five','one point two five zero dollars'],b:0},
  {q:'« Tip » veut dire :',o:['reçu','pourboire','taxe'],b:1}
 ],
 jeuOk:'Argent géré !',cert:'Argent & paiements : maîtrisés !',
 bilan:['Je sais changer de l\'argent et demander le taux','Je sais retirer au distributeur','Je sais payer par carte ou en espèces','Je sais réagir si ma carte est refusée','Je lis les prix et les grands nombres en anglais']
};

V.e10={titre:'Restaurant & shopping',ic:'🍽️',
 accroche:'Commander un repas, demander l\'addition, essayer un vêtement, demander une autre taille : c\'est l\'anglais de tous les jours en voyage. Et c\'est là que vous vous faites plaisir !',
 objectif:'Commander au restaurant, payer, et faire vos achats en boutique.',
 lecon:[
  {h:'La situation',p:['Au restaurant, le serveur (waiter / waitress) vous installe, vous donne la carte (menu), prend la commande, puis vous apportez l\'addition (the bill au Royaume-Uni, **the check** aux États-Unis). Aux États-Unis, on laisse un **pourboire** (tip) de 15 à 20 %.']},
  {h:'Les phrases modèles à retenir',p:['**1. Commander : I\'d like + plat / I\'ll have + plat.**',['I\'d like the grilled chicken, please.','Je voudrais le poulet grillé, s\'il vous plaît.'],['I\'ll have a bottle of water.','Je vais prendre une bouteille d\'eau.'],'**2. Demander : Can I have the bill, please?**',['Can I have the bill, please?','Puis-je avoir l\'addition ?'],'**3. En boutique : Can I try this on? / Do you have this in + taille / couleur?**',['Can I try this on?','Puis-je essayer ceci ?'],['Do you have this in a medium?','L\'avez-vous en taille M ?']]},
  {h:'Les pièges des francophones',p:['• **Entrée** en anglais américain = le **plat principal** ! L\'entrée française = **starter** (UK) ou **appetizer** (USA).','• On ne dit pas « I want » mais **I\'d like** : plus poli.','• Allergie : **I\'m allergic to peanuts** (arachides), **seafood** (fruits de mer), **milk** (lait).']},
  {h:'L\'astuce du coach',p:['Si vous ne savez pas quoi choisir : **« What do you recommend? »** (Que recommandez-vous ?). C\'est la phrase magique : le serveur vous aide, et vous découvrez les spécialités.']}
 ],
 voixA:'af_bella',avA:'👩🏻‍🍳',nA:'La serveuse',
 scene:{lieu:'Dans un restaurant à Londres',l:[
  ['A','Good evening. Table for one?','Bonsoir. Une table pour une personne ?'],
  ['V','Yes, please. Can I see the menu?','Oui, s\'il vous plaît. Puis-je voir la carte ?'],
  ['A','Here you are. Are you ready to order?','Voici. Êtes-vous prêt à commander ?'],
  ['V','What do you recommend?','Que recommandez-vous ?'],
  ['A','The fish and chips is very popular here.','Le fish and chips est très apprécié ici.'],
  ['V','I\'ll have the fish and chips, please. I\'m allergic to peanuts. Is that okay?','Je vais prendre le fish and chips. Je suis allergique aux arachides. C\'est bon ?'],
  ['A','Yes, there are no peanuts in it. Anything to drink?','Oui, il n\'y a pas d\'arachides dedans. Quelque chose à boire ?'],
  ['V','A bottle of still water, please.','Une bouteille d\'eau plate, s\'il vous plaît.'],
  ['A','How was everything?','Tout s\'est bien passé ?'],
  ['V','It was delicious, thank you. Can I have the bill, please?','C\'était délicieux, merci. Puis-je avoir l\'addition ?'],
  ['A','Of course. That\'s eighteen pounds fifty.','Bien sûr. Ça fait 18,50 livres.'],
  ['V','Here you are. Keep the change.','Tenez. Gardez la monnaie.']
 ]},
 questions:[
  {q:'Table for how many?',fr:'Une table pour combien ?',r:'For two, please.',rfr:'Pour deux.',pr:'for tou, pliiz',astuce:'Seul(e) : « Just me » ou « For one ».'},
  {q:'Are you ready to order?',fr:'Êtes-vous prêt(e) à commander ?',r:'Yes, I\'d like the chicken, please.',rfr:'Oui, je voudrais le poulet.',pr:'yèss, aïd laïk ze tchi-kinn, pliiz',astuce:'Pas prêt(e) ? « Not yet, a few more minutes, please. »'},
  {q:'Anything to drink?',fr:'Quelque chose à boire ?',r:'Just water, please.',rfr:'Juste de l\'eau.',pr:'djeust wô-teur, pliiz',astuce:'Still water = plate ; sparkling water = gazeuse.'},
  {q:'How was everything?',fr:'Tout s\'est bien passé ?',r:'It was delicious, thank you.',rfr:'C\'était délicieux, merci.',pr:'it woz di-li-cheuss, sank you',astuce:'Un compliment fait toujours plaisir.'},
  {q:'Can I help you? (boutique)',fr:'Je peux vous aider ?',r:'Just looking, thanks.',rfr:'Je regarde seulement, merci.',pr:'djeust lou-kinng, sanks',astuce:'Phrase très utile pour regarder tranquillement.'},
  {q:'What size are you?',fr:'Quelle est votre taille ?',r:'Medium, I think.',rfr:'M, je crois.',pr:'mii-di-eum, aï sinnk',astuce:'Small (S), medium (M), large (L).'}
 ],
 lexique:[
  {g:'Au restaurant',m:[['menu','mè-niou','carte / menu'],['waiter / waitress','wéï-teur / wéï-trèss','serveur / serveuse'],['starter / appetizer','star-teur / a-pe-taï-zeur','entrée (UK / USA)'],['main course','méïnn kôrss','plat principal'],['dessert','di-zeurt','dessert'],['still / sparkling water','stil / spar-klinng wô-teur','eau plate / gazeuse'],['bill / check','bil / tchèk','addition (UK / USA)'],['tip','tip','pourboire']]},
  {g:'En boutique',m:[['size','saïz','taille'],['fitting room','fi-tinng roum','cabine d\'essayage'],['to try on','tou traï onn','essayer'],['cheaper','tchii-peur','moins cher'],['discount','diss-kaonnt','réduction'],['cashier','ka-chiir','caissier / caissière'],['refund','rii-feunnd','remboursement']]}
 ],
 phrases:[
  ['Can I see the menu, please?','kann aï sii ze mè-niou, pliiz','Puis-je voir la carte ?'],
  ['What do you recommend?','wott dou you rè-ko-mènnd','Que recommandez-vous ?'],
  ['I\'m allergic to peanuts.','aïm a-leur-djik tou pii-neuts','Je suis allergique aux arachides.'],
  ['Can I have the bill, please?','kann aï hav ze bil, pliiz','Puis-je avoir l\'addition ?'],
  ['Can I try this on?','kann aï traï ziss onn','Puis-je essayer ceci ?'],
  ['Do you have a smaller size?','dou you hav e smô-leur saïz','Avez-vous une taille plus petite ?']
 ],
 jeu:[
  {a:'Good evening. Are you ready to order?',fr:'Demandez ce que le serveur recommande.',k:[['recommend','suggest','best','popular']],m:'What do you recommend?'},
  {a:'The fish and chips is very popular.',fr:'Commandez-le, poliment.',k:[['i\'ll have','i will have','i\'d like','i would like','can i have','please']],m:'I\'ll have the fish and chips, please.'},
  {a:'Do you have any allergies?',fr:'Dites que vous êtes allergique aux arachides.',k:[['allergic'],['peanut','peanuts','nuts','seafood','milk','fish']],m:'I\'m allergic to peanuts.'},
  {a:'How was everything?',fr:'Dites que c\'était délicieux et demandez l\'addition.',k:[['bill','check']],m:'It was delicious. Can I have the bill, please?'},
  {a:'Hi! Can I help you?',fr:'Demandez à essayer ce vêtement.',k:[['try'],['on','this','it']],m:'Can I try this on?'},
  {a:'How does it fit?',fr:'Demandez une taille plus petite.',k:[['smaller','small','size']],m:'It\'s too big. Do you have a smaller size?'}
 ],
 quiz:[
  {q:'Aux États-Unis, « entrée » sur un menu, c\'est :',o:['l\'entrée','le plat principal','le dessert'],b:1},
  {q:'Pour l\'addition au Royaume-Uni :',o:['Can I have the bill, please?','Can I have the addition?','Give me the note.'],b:0},
  {q:'« Just looking, thanks » :',o:['je regarde seulement','je cherche une taille','je veux payer'],b:0},
  {q:'« Sparkling water » :',o:['eau plate','eau gazeuse','eau du robinet'],b:1},
  {q:'« Fitting room » :',o:['salle de sport','cabine d\'essayage','salle de réunion'],b:1}
 ],
 jeuOk:'Bon appétit !',cert:'Restaurant & shopping : maîtrisés !',
 bilan:['Je sais commander au restaurant et demander un conseil','Je sais signaler une allergie','Je sais demander l\'addition et laisser un pourboire','Je sais essayer un vêtement et demander une autre taille','Je connais les différences de menu USA / UK']
};

V.e11={titre:'Rencontres & conversations',ic:'💬',
 accroche:'Un voisin d\'avion, un chauffeur sympa, un collègue de séminaire, un habitant qui vous conseille… Savoir faire la conversation transforme un voyage. Ici, vous apprenez le « small talk ».',
 objectif:'Vous présenter, faire connaissance et tenir une petite conversation.',
 lecon:[
  {h:'La situation',p:['Les anglophones aiment le **small talk** : une conversation légère sur la météo, le voyage, le travail, la ville. Ce n\'est pas indiscret : c\'est une façon d\'être poli et de créer un lien.']},
  {h:'Les phrases modèles à retenir',p:['**1. Se présenter : I\'m + prénom. I\'m from + pays.**',['Hi, I\'m David. I\'m from Côte d\'Ivoire.','Salut, je suis David. Je viens de Côte d\'Ivoire.'],'**2. Retourner la question : And you? / What about you?**',['Where are you from? — I\'m from Canada. And you?','D\'où venez-vous ? — Du Canada. Et vous ?'],'**3. Parler de son voyage : It\'s my first time in + ville.**',['It\'s my first time in London.','C\'est ma première fois à Londres.']]},
  {h:'Les sujets sûrs… et ceux à éviter',p:['• Sûrs : la **météo**, le **voyage**, la **ville**, la **nourriture**, le **sport**, le **travail** en général.','• À éviter avec un inconnu : l\'**argent** (salaire), la **religion**, la **politique**, l\'**âge**.']},
  {h:'Les pièges des francophones',p:['• On ne dit pas « I have 30 years » mais **I\'m 30**.','• « How do you do? » n\'est pas une question : on répond **« How do you do? »** ou « Nice to meet you ».','• « How are you? » appelle une réponse courte : **« Fine, thanks. And you? »**']}
 ],
 voixA:'af_heart',avA:'👩🏼',nA:'Emily, une voyageuse',
 scene:{lieu:'Dans un café, à côté de votre table',l:[
  ['A','Excuse me, is this seat free?','Excusez-moi, cette place est libre ?'],
  ['V','Yes, of course. Please sit down.','Oui, bien sûr. Asseyez-vous.'],
  ['A','Thanks! I\'m Emily, by the way.','Merci ! Je m\'appelle Emily, au fait.'],
  ['V','Nice to meet you, Emily. I\'m David.','Enchanté, Emily. Je suis David.'],
  ['A','Nice to meet you too. Where are you from?','Enchantée aussi. D\'où venez-vous ?'],
  ['V','I\'m from Côte d\'Ivoire, in West Africa. And you?','De Côte d\'Ivoire, en Afrique de l\'Ouest. Et vous ?'],
  ['A','I\'m from Toronto. Are you here on holiday?','De Toronto. Vous êtes ici en vacances ?'],
  ['V','Yes, it\'s my first time in London. It\'s beautiful, but it\'s a bit cold!','Oui, c\'est ma première fois à Londres. C\'est beau, mais il fait un peu froid !'],
  ['A','Ha ha, yes, typical London weather. What do you do?','Ha ha, oui, la météo typique de Londres. Que faites-vous dans la vie ?'],
  ['V','I\'m a teacher. What about you?','Je suis enseignant. Et vous ?'],
  ['A','I work in marketing. Have you tried the museums here?','Je travaille dans le marketing. Avez-vous essayé les musées ici ?'],
  ['V','Not yet. Which one do you recommend?','Pas encore. Lequel recommandez-vous ?'],
  ['A','The British Museum. It\'s free! It was nice talking to you.','Le British Museum. C\'est gratuit ! Ravie d\'avoir discuté avec vous.'],
  ['V','You too. Have a nice day!','Moi aussi. Bonne journée !']
 ]},
 questions:[
  {q:'Where are you from?',fr:'D\'où venez-vous ?',r:'I\'m from Côte d\'Ivoire. And you?',rfr:'Je viens de Côte d\'Ivoire. Et vous ?',pr:'aïm from kôt di-vwar. ennd you',astuce:'Ajoutez « in West Africa » : beaucoup ne savent pas où c\'est.'},
  {q:'Is it your first time here?',fr:'C\'est votre première fois ici ?',r:'Yes, it is. It\'s my first time in London.',rfr:'Oui, c\'est ma première fois à Londres.',pr:'yèss, it iz. its maï feurst taïm inn leunn-deunn',astuce:'Sinon : « No, I came here two years ago. »'},
  {q:'What do you do?',fr:'Que faites-vous dans la vie ?',r:'I\'m a teacher. What about you?',rfr:'Je suis enseignant. Et vous ?',pr:'aïm e tii-tcheur. wott e-baout you',astuce:'Retournez toujours la question : c\'est poli.'},
  {q:'How long are you here for?',fr:'Vous êtes ici pour combien de temps ?',r:'For a week.',rfr:'Une semaine.',pr:'for e wiik',astuce:'« for » + durée, comme à l\'immigration.'},
  {q:'Do you like it here?',fr:'Ça vous plaît ici ?',r:'Yes, I love it! The people are very friendly.',rfr:'Oui, j\'adore ! Les gens sont très sympathiques.',pr:'yèss, aï leuv it. ze pii-peul ar vè-ri frènnd-li',astuce:'Un compliment sur la ville ouvre toutes les portes.'},
  {q:'Can I have your number?',fr:'Je peux avoir votre numéro ?',r:'Sure, let\'s stay in touch.',rfr:'Bien sûr, restons en contact.',pr:'chour, lèts stéï inn teutch',astuce:'Aussi : « Are you on WhatsApp? »'}
 ],
 lexique:[
  {g:'Se présenter',m:[['nice to meet you','naïss tou miit you','enchanté(e)'],['by the way','baï ze wéï','au fait'],['first time','feurst taïm','première fois'],['on holiday / on vacation','onn ho-li-déï / onn véï-kéï-cheunn','en vacances (UK / USA)'],['on business','onn biz-nèss','en voyage d\'affaires'],['hometown','hôm-taonn','ville natale']]},
  {g:'Faire la conversation',m:[['small talk','smôl tôk','conversation légère'],['weather','wè-zeur','météo'],['friendly','frènnd-li','sympathique'],['to recommend','tou rè-ko-mènnd','recommander'],['to stay in touch','tou stéï inn teutch','rester en contact'],['have a nice day','hav e naïss déï','bonne journée']]}
 ],
 phrases:[
  ['Nice to meet you.','naïss tou miit you','Enchanté(e).'],
  ['Where are you from?','wèr ar you from','D\'où venez-vous ?'],
  ['It\'s my first time here.','its maï feurst taïm hiir','C\'est ma première fois ici.'],
  ['What about you?','wott e-baout you','Et vous ?'],
  ['The weather is lovely today, isn\'t it?','ze wè-zeur iz leuv-li tou-déï, iz-eunt it','Il fait beau aujourd\'hui, n\'est-ce pas ?'],
  ['It was nice talking to you.','it woz naïss tô-kinng tou you','Ravi(e) d\'avoir discuté avec vous.']
 ],
 jeu:[
  {a:'Hi! I\'m Emily.',fr:'Répondez « enchanté(e) » et donnez votre prénom.',k:[['nice to meet','pleased to meet','hello','hi'],['i\'m','i am','my name']],m:'Nice to meet you, Emily. I\'m David.'},
  {a:'Where are you from?',fr:'Dites d\'où vous venez et retournez la question.',k:[['from'],['and you','what about you','you']],m:'I\'m from Côte d\'Ivoire. And you?'},
  {a:'Is it your first time in London?',fr:'Répondez que oui.',k:[['yes','first']],m:'Yes, it\'s my first time in London.'},
  {a:'What do you do?',fr:'Donnez votre métier et retournez la question.',k:[['i\'m','i am','i work'],['what about you','and you','you']],m:'I\'m a teacher. What about you?'},
  {a:'Have you visited the museums?',fr:'Dites « pas encore » et demandez lequel elle recommande.',k:[['recommend','which','best']],m:'Not yet. Which one do you recommend?'},
  {a:'Well, it was nice talking to you!',fr:'Répondez poliment et souhaitez une bonne journée.',k:[['you too','nice day','goodbye','bye','same']],m:'You too. Have a nice day!'}
 ],
 quiz:[
  {q:'Pour dire votre âge :',o:['I have 30 years.','I\'m 30.','I am 30 years old have.'],b:1},
  {q:'« Nice to meet you » :',o:['enchanté(e)','bonne journée','à bientôt'],b:0},
  {q:'Un sujet à éviter avec un inconnu :',o:['la météo','le salaire','la nourriture'],b:1},
  {q:'Pour retourner la question :',o:['What about you?','What you?','How you?'],b:0},
  {q:'« On holiday » (UK) :',o:['en vacances','en voyage d\'affaires','un jour férié'],b:0}
 ],
 jeuOk:'Belle rencontre !',cert:'Small talk : maîtrisé !',
 bilan:['Je sais me présenter et dire d\'où je viens','Je sais retourner la question : What about you?','Je sais parler de mon voyage et de la météo','Je sais dire mon métier','Je sais terminer une conversation poliment']
};

V.e12={titre:'Urgences & santé',ic:'🚑',
 accroche:'On espère ne jamais en avoir besoin. Mais un malaise, un passeport perdu ou un vol de téléphone, ça arrive. Ces phrases peuvent tout changer : apprenez-les maintenant, au calme.',
 objectif:'Demander de l\'aide, expliquer un problème de santé et signaler une perte ou un vol.',
 lecon:[
  {h:'Les numéros à connaître',p:['• **911** aux États-Unis et au Canada','• **999** (ou 112) au Royaume-Uni','On vous demandera : **« What\'s your emergency? »** (Quelle est votre urgence ?) puis **« Where are you? »**. Donnez d\'abord le problème, puis l\'adresse.']},
  {h:'Les phrases modèles à retenir',p:['**1. Demander de l\'aide : I need + chose.**',['I need a doctor.','J\'ai besoin d\'un médecin.'],['I need help.','J\'ai besoin d\'aide.'],'**2. Dire où on a mal : I have a + douleur / My + partie du corps + hurts.**',['I have a headache.','J\'ai mal à la tête.'],['My stomach hurts.','J\'ai mal au ventre.'],'**3. Signaler une perte ou un vol : My + objet + was stolen / I lost my + objet.**',['My phone was stolen.','On m\'a volé mon téléphone.'],['I lost my passport.','J\'ai perdu mon passeport.']]},
  {h:'Les maux courants',p:['• a headache → mal de tête ; a stomachache → mal de ventre','• a fever → de la fièvre ; a cough → de la toux','• I feel dizzy → j\'ai des vertiges','• I\'m allergic to… → je suis allergique à…']},
  {h:'L\'astuce du coach',p:['En cas de **passeport perdu**, allez d\'abord à la **police** (police station) pour un **rapport** (police report), puis à l\'**ambassade** de votre pays. Gardez une photo de votre passeport sur votre téléphone : ça accélère tout.']}
 ],
 voixA:'af_bella',avA:'👩🏽‍⚕️',nA:'La pharmacienne',
 scene:{lieu:'Dans une pharmacie, puis au commissariat',l:[
  ['V','Hello. I don\'t feel well. I have a headache and a fever.','Bonjour. Je ne me sens pas bien. J\'ai mal à la tête et de la fièvre.'],
  ['A','I\'m sorry. Since when?','Je suis désolée. Depuis quand ?'],
  ['V','Since yesterday evening.','Depuis hier soir.'],
  ['A','Are you allergic to any medicine?','Êtes-vous allergique à un médicament ?'],
  ['V','No, I\'m not.','Non.'],
  ['A','Take these tablets, two every six hours, with water. If the fever doesn\'t go down, see a doctor.','Prenez ces comprimés, deux toutes les six heures, avec de l\'eau. Si la fièvre ne baisse pas, voyez un médecin.'],
  ['V','Thank you. Where is the nearest hospital, just in case?','Merci. Où est l\'hôpital le plus proche, au cas où ?'],
  ['A','It\'s on Oxford Street, ten minutes from here.','Il est sur Oxford Street, à dix minutes d\'ici.'],
  ['V','Excuse me, officer. My phone was stolen in the subway.','Excusez-moi, monsieur l\'agent. On m\'a volé mon téléphone dans le métro.'],
  ['A','When did it happen?','Quand est-ce arrivé ?'],
  ['V','About an hour ago. I need a police report for my insurance.','Il y a environ une heure. J\'ai besoin d\'un rapport de police pour mon assurance.'],
  ['A','Of course. Please fill in this form.','Bien sûr. Remplissez ce formulaire.']
 ]},
 questions:[
  {q:'What\'s your emergency?',fr:'Quelle est votre urgence ?',r:'I need an ambulance. My friend is unconscious.',rfr:'J\'ai besoin d\'une ambulance. Mon ami est inconscient.',pr:'aï niid ann amm-biou-leunns. maï frènnd iz eunn-konn-cheuss',astuce:'Le problème d\'abord, puis l\'adresse.'},
  {q:'Where are you?',fr:'Où êtes-vous ?',r:'I\'m at the Park Hotel, on Fifth Avenue.',rfr:'Je suis au Park Hotel, sur la 5e Avenue.',pr:'aïm at ze park hô-tèl, onn fifs a-ve-niou',astuce:'Regardez le nom de la rue ou un bâtiment connu.'},
  {q:'What are your symptoms?',fr:'Quels sont vos symptômes ?',r:'I have a headache and a fever.',rfr:'J\'ai mal à la tête et de la fièvre.',pr:'aï hav e hè-déïk ennd e fii-veur',astuce:'Montrez aussi avec la main où vous avez mal.'},
  {q:'Are you allergic to anything?',fr:'Êtes-vous allergique à quelque chose ?',r:'Yes, I\'m allergic to penicillin.',rfr:'Oui, je suis allergique à la pénicilline.',pr:'yèss, aïm a-leur-djik tou pè-ni-si-linn',astuce:'Information vitale : notez vos allergies en anglais sur un papier.'},
  {q:'What happened?',fr:'Que s\'est-il passé ?',r:'My phone was stolen.',rfr:'On m\'a volé mon téléphone.',pr:'maï fônn woz stô-leunn',astuce:'Perdu = lost ; volé = stolen.'},
  {q:'Do you have travel insurance?',fr:'Avez-vous une assurance voyage ?',r:'Yes, here is my insurance card.',rfr:'Oui, voici ma carte d\'assurance.',pr:'yèss, hiir iz maï inn-chou-reunns kard',astuce:'Gardez le numéro d\'assistance de votre assurance sur vous.'}
 ],
 lexique:[
  {g:'La santé',m:[['pharmacy / drugstore','far-ma-si / dreug-stôr','pharmacie (UK / USA)'],['doctor','dok-teur','médecin'],['hospital','hoss-pi-teul','hôpital'],['emergency','i-meur-djeunn-si','urgence'],['headache','hè-déïk','mal de tête'],['fever','fii-veur','fièvre'],['stomachache','steu-mek-éïk','mal de ventre'],['tablets / pills','ta-blets / pilz','comprimés'],['prescription','pri-skrip-cheunn','ordonnance']]},
  {g:'Pertes et vols',m:[['police station','po-liiss stéï-cheunn','commissariat'],['police report','po-liiss ri-pôrt','rapport de police'],['lost','lost','perdu'],['stolen','stô-leunn','volé'],['wallet','wo-let','portefeuille'],['embassy','èm-be-si','ambassade'],['help!','hèlp','au secours !']]}
 ],
 phrases:[
  ['I need a doctor.','aï niid e dok-teur','J\'ai besoin d\'un médecin.'],
  ['Call an ambulance, please!','kôl ann amm-biou-leunns, pliiz','Appelez une ambulance !'],
  ['I have a headache.','aï hav e hè-déïk','J\'ai mal à la tête.'],
  ['Where is the nearest pharmacy?','wèr iz ze nii-rest far-ma-si','Où est la pharmacie la plus proche ?'],
  ['I lost my passport.','aï lost maï pass-pôrt','J\'ai perdu mon passeport.'],
  ['My phone was stolen.','maï fônn woz stô-leunn','On m\'a volé mon téléphone.']
 ],
 jeu:[
  {a:'Hello, how can I help you?',fr:'Dites que vous ne vous sentez pas bien : mal à la tête et fièvre.',k:[['headache','fever','sick','not well','pain','hurts']],m:'I don\'t feel well. I have a headache and a fever.'},
  {a:'Are you allergic to any medicine?',fr:'Répondez non (ou donnez votre allergie).',k:[['no','allergic','not']],m:'No, I\'m not.'},
  {a:'Anything else?',fr:'Demandez où est l\'hôpital le plus proche.',k:[['hospital','doctor','clinic']],m:'Where is the nearest hospital?'},
  {a:'Police. What happened?',fr:'Dites qu\'on vous a volé votre téléphone.',k:[['stolen','stole','lost','thief'],['phone','wallet','bag','passport']],m:'My phone was stolen.'},
  {a:'When did it happen?',fr:'Dites « il y a une heure » et demandez un rapport de police.',k:[['report','ago','hour']],m:'About an hour ago. I need a police report.'},
  {a:'911, what\'s your emergency?',fr:'Demandez une ambulance.',k:[['ambulance','doctor','help']],m:'I need an ambulance, please!'}
 ],
 quiz:[
  {q:'Le numéro d\'urgence aux États-Unis :',o:['112','911','999'],b:1},
  {q:'« I have a headache » :',o:['j\'ai mal au ventre','j\'ai mal à la tête','j\'ai de la fièvre'],b:1},
  {q:'« My wallet was stolen » :',o:['j\'ai perdu mon portefeuille','on m\'a volé mon portefeuille','mon portefeuille est vide'],b:1},
  {q:'« Prescription » veut dire :',o:['ordonnance','prescription de police','pharmacie'],b:0},
  {q:'Passeport perdu : vous allez d\'abord…',o:['à l\'hôtel','à la police, puis à votre ambassade','à l\'aéroport'],b:1}
 ],
 jeuOk:'Vous savez faire face !',cert:'Urgences : maîtrisées !',
 bilan:['Je connais les numéros d\'urgence (911, 999)','Je sais dire où j\'ai mal et mes symptômes','Je sais signaler une allergie','Je sais déclarer une perte ou un vol','Je sais demander un rapport de police']
};
})(window.VOY);
