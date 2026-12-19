/* Exams for My French Book 1 (Level 1): month 1, month 2, final exam. Instructions in English for English speakers. */
window.EXAMS = window.EXAMS || {};
window.EXAMS.fr1 = {
m1: {
  titre: "Month 1 exam", sous: "Lessons 1 to 6: cognates, alphabet, numbers, dates and time, greetings, small talk", duree: 40,
  sections: [
    { id: "v", nom: "Vocabulary", consigne: "Choose the correct answer.", items: [
      { q: "« Bonjour » means…", o: ["Hello / Good morning", "Good night", "Goodbye"], a: "Hello / Good morning", k: "greetings" },
      { q: "« Merci beaucoup » means…", o: ["Thank you very much", "You're welcome", "Excuse me"], a: "Thank you very much", k: "greetings" },
      { q: "17 in French is…", o: ["dix-sept", "soixante-dix", "sept"], a: "dix-sept", k: "numbers" },
      { q: "70 in French is…", o: ["soixante-dix", "soixante", "dix-sept"], a: "soixante-dix", k: "numbers" },
      { q: "The day after « lundi » is…", o: ["mardi", "mercredi", "dimanche"], a: "mardi", k: "days" },
      { q: "« L'hiver » is…", o: ["winter", "summer", "spring"], a: "winter", k: "seasons" },
      { q: "« Il fait chaud » means…", o: ["It's hot", "It's cold", "It's raining"], a: "It's hot", k: "the weather" },
      { q: "« Une librairie » is…", o: ["a bookshop", "a library", "a bakery"], a: "a bookshop", k: "false friends" },
      { q: "« Il est huit heures et demie » means…", o: ["It's 8:30", "It's 8:15", "It's 7:30"], a: "It's 8:30", k: "telling the time" },
      { q: "« À bientôt » means…", o: ["See you soon", "Good luck", "Welcome"], a: "See you soon", k: "greetings" }
    ]},
    { id: "r", nom: "Reading", consigne: "Read the text, then answer the questions.",
      texte: { titre: "Je me présente", paras: [
        "Bonjour ! Je m'appelle Sophie Martin. J'ai vingt-huit ans et j'habite à Montréal, au Canada. Je suis infirmière.",
        "Mon anniversaire est le douze mars. J'aime le printemps parce qu'il fait beau et pas trop chaud.",
        "Le matin, je commence le travail à sept heures. Le samedi, je ne travaille pas : je vais au café avec mes amis."
      ]},
      items: [
        { q: "Sophie is twenty-eight years old.", o: ["True", "False"], a: "True" },
        { q: "Where does Sophie live?", o: ["in Paris", "in Montreal", "in Quebec City"], a: "in Montreal" },
        { q: "What is her job?", o: ["a teacher", "a nurse", "a waitress"], a: "a nurse" },
        { q: "When is her birthday?", o: ["12 March", "2 March", "12 May"], a: "12 March" },
        { q: "Why does she like spring?", o: ["It's nice and not too hot.", "It snows.", "She is on holiday."], a: "It's nice and not too hot." },
        { q: "Sophie works on Saturdays.", o: ["True", "False"], a: "False" }
      ]},
    { id: "l", nom: "Listening", consigne: "Listen to the audio (2 times maximum), then answer.", audio: "cours/fr1/audio/Lecon05.mp3", script: "Bonjour, comment allez-vous ? Enchanté de vous rencontrer. Comment tu t'appelles ? Ça fait longtemps ! Prenez soin de vous. Je suis ravi de vous voir. Comment se passe votre journée ? On se reverra bientôt, j'espère. Passez le bonjour à votre famille. Au plaisir de vous revoir.", ecoutes: 2,
      items: [
        { q: "The first sentence is a…", o: ["greeting", "goodbye", "apology"], a: "greeting" },
        { q: "« Enchanté de vous rencontrer » means…", o: ["Pleased to meet you", "I'm happy to leave", "See you tomorrow"], a: "Pleased to meet you" },
        { q: "« Ça fait longtemps ! » means…", o: ["It's been a long time!", "It's too long!", "It takes time!"], a: "It's been a long time!" },
        { q: "« Prenez soin de vous » means…", o: ["Take care of yourself", "Take a seat", "Take your time"], a: "Take care of yourself" },
        { q: "Which question do you hear?", o: ["Comment se passe votre journée ?", "Quelle heure est-il ?", "Où habitez-vous ?"], a: "Comment se passe votre journée ?" },
        { q: "« Passez le bonjour à votre famille » means…", o: ["Say hello to your family", "Visit your family", "Call your family"], a: "Say hello to your family" }
      ]},
    { id: "g", nom: "Grammar", consigne: "Choose or write the correct form.", items: [
      { q: "Je ___ Sophie.", o: ["m'appelle", "appelle", "s'appelle"], a: "m'appelle", k: "s'appeler" },
      { q: "Vous ___ anglais ?", o: ["êtes", "es", "sont"], a: "êtes", k: "the verb être" },
      { q: "J'___ vingt ans.", o: ["ai", "suis", "as"], a: "ai", k: "the verb avoir (age)" },
      { q: "Il ___ beau aujourd'hui.", o: ["fait", "est", "a"], a: "fait", k: "the weather (il fait)" },
      { q: "___ heure est-il ?", o: ["Quelle", "Quel", "Qu'est"], a: "Quelle", k: "asking the time" },
      { q: "Mon anniversaire est ___ mai.", o: ["en", "le", "à"], a: "en", k: "dates and months" },
      { q: "Write « Comment allez-vous ? » in the informal form: « Comment ___ ? »", t: 1, a: ["vas-tu", "ça va", "tu vas"], k: "tu / vous" },
      { q: "Nous ___ (habiter) à Toronto. — Write the verb.", t: 1, a: ["habitons"], k: "present tense (-er verbs)" },
      { q: "Je ___ du Canada.", o: ["viens", "venir", "vient"], a: "viens", k: "venir de" },
      { q: "C'est ___ amie. (my, feminine noun starting with a vowel)", o: ["mon", "ma", "mes"], a: "mon", k: "possessives" }
    ]},
    { id: "s", nom: "Speaking", consigne: "Answer out loud in French, as in an oral exam with the Winners’ team. Speak for at least 30 seconds per question.", items: [
      { q: "Présentez-vous : votre nom, votre âge, votre pays et votre ville.", fr: "Introduce yourself: name, age, country and city.", kw: [["je m'appelle", "je suis"], ["ans"], ["j'habite", "habite", "je viens"], ["canada", "angleterre", "etats-unis", "ville", "pays"]], min: 30 },
      { q: "Quelle est la date de votre anniversaire ? Quelle saison préférez-vous, et pourquoi ?", fr: "When is your birthday? Which season do you prefer, and why?", kw: [["anniversaire", "le"], ["janvier", "fevrier", "mars", "avril", "mai", "juin", "juillet", "aout", "septembre", "octobre", "novembre", "decembre"], ["printemps", "ete", "automne", "hiver"], ["parce que", "car"]], min: 30 },
      { q: "Quel temps fait-il aujourd'hui ? Racontez votre journée : à quelle heure commencez-vous ?", fr: "What is the weather like today? Talk about your day: what time do you start?", kw: [["il fait", "il pleut", "il neige"], ["heure", "heures"], ["je commence", "je travaille", "je vais"], ["le matin", "le soir", "aujourd'hui"]], min: 30 }
    ]}
  ]
},
m2: {
  titre: "Month 2 exam", sous: "Lessons 7 to 12: home and family, routine, shopping, the market, directions, health", duree: 40,
  sections: [
    { id: "v", nom: "Vocabulary", consigne: "Choose the correct answer.", items: [
      { q: "« La cuisine » is…", o: ["the kitchen", "the bedroom", "the garden"], a: "the kitchen", k: "the home" },
      { q: "« Ma sœur » is…", o: ["my sister", "my mother", "my aunt"], a: "my sister", k: "the family" },
      { q: "« Je me réveille » means…", o: ["I wake up", "I go to bed", "I get dressed"], a: "I wake up", k: "the daily routine" },
      { q: "« Combien ça coûte ? » means…", o: ["How much is it?", "What time is it?", "Where is it?"], a: "How much is it?", k: "shopping" },
      { q: "« Un kilo de pommes » is…", o: ["a kilo of apples", "a kilo of potatoes", "a bag of apples"], a: "a kilo of apples", k: "the market" },
      { q: "« Tournez à droite » means…", o: ["Turn right", "Turn left", "Go straight on"], a: "Turn right", k: "directions" },
      { q: "« J'ai mal à la tête » means…", o: ["I have a headache", "I have a stomach ache", "I'm hungry"], a: "I have a headache", k: "health" },
      { q: "« La pharmacie » is…", o: ["the chemist's", "the farm", "the bakery"], a: "the chemist's", k: "places in town" },
      { q: "« Une taille plus grande » means…", o: ["a bigger size", "a taller person", "a bigger price"], a: "a bigger size", k: "shopping" },
      { q: "« Au secours ! » means…", o: ["Help!", "Hurry up!", "Be careful!"], a: "Help!", k: "emergencies" }
    ]},
    { id: "r", nom: "Reading", consigne: "Read the text, then answer the questions.",
      texte: { titre: "Le samedi de Marc", paras: [
        "Le samedi, Marc se réveille à huit heures. Il prend son petit-déjeuner avec sa femme et ses deux enfants dans la cuisine.",
        "Ensuite, il va au marché. Il achète du pain, un kilo de tomates et du fromage. Le marchand est très gentil : il lui donne une pomme pour sa fille.",
        "L'après-midi, Marc a mal au dos, alors il va à la pharmacie. La pharmacie est à côté de la banque, en face de la poste. Le soir, toute la famille regarde un film à la maison."
      ]},
      items: [
        { q: "Marc wakes up at 8 o'clock on Saturdays.", o: ["True", "False"], a: "True" },
        { q: "How many children does Marc have?", o: ["one", "two", "three"], a: "two" },
        { q: "What does he buy at the market?", o: ["bread, tomatoes and cheese", "meat and fish", "apples and milk"], a: "bread, tomatoes and cheese" },
        { q: "Why does Marc go to the chemist's?", o: ["He has a headache.", "He has backache.", "His daughter is ill."], a: "He has backache." },
        { q: "Where is the chemist's?", o: ["next to the bank", "behind the market", "next to the post office"], a: "next to the bank" },
        { q: "In the evening, the family goes to the cinema.", o: ["True", "False"], a: "False" }
      ]},
    { id: "l", nom: "Listening", consigne: "Listen to the audio (2 times maximum), then answer.", audio: "cours/fr1/audio/Lecon11.mp3", script: "Excusez-moi, je suis perdu. C'est loin d'ici ? Tournez à gauche là-bas. Merci pour votre aide. Bonne route ! C'est à quelle distance ? On peut y aller à pied ? Merci, j'ai bien compris. Je vais suivre le plan. C'est indiqué sur le panneau.", ecoutes: 2,
      items: [
        { q: "In the first sentence, the person is…", o: ["lost", "late", "tired"], a: "lost" },
        { q: "« C'est loin d'ici ? » means…", o: ["Is it far from here?", "Is it near here?", "Is it here?"], a: "Is it far from here?" },
        { q: "Which direction do you hear?", o: ["Tournez à gauche là-bas.", "Tournez à droite ici.", "Continuez tout droit."], a: "Tournez à gauche là-bas." },
        { q: "« On peut y aller à pied ? » means…", o: ["Can we walk there?", "Can we drive there?", "Can we go by bus?"], a: "Can we walk there?" },
        { q: "« Bonne route ! » means…", o: ["Have a good trip!", "Good road!", "Good morning!"], a: "Have a good trip!" },
        { q: "What does the person say they will follow?", o: ["the map", "the bus", "the signs to the station"], a: "the map" }
      ]},
    { id: "g", nom: "Grammar", consigne: "Choose or write the correct form.", items: [
      { q: "Il y a trois chambres ___ ma maison.", o: ["dans", "sur", "à"], a: "dans", k: "prepositions" },
      { q: "Je ___ lève à sept heures.", o: ["me", "se", "te"], a: "me", k: "reflexive verbs" },
      { q: "Elle ___ couche tard.", o: ["se", "me", "s'"], a: "se", k: "reflexive verbs" },
      { q: "Je voudrais ___ pain, s'il vous plaît.", o: ["du", "de la", "des"], a: "du", k: "partitive articles" },
      { q: "Je voudrais ___ eau. (some water)", o: ["de l'", "du", "des"], a: "de l'", k: "partitive articles" },
      { q: "La banque est ___ la poste. (opposite)", o: ["en face de", "à côté", "dans"], a: "en face de", k: "prepositions of place" },
      { q: "Tu ___ (prendre) le bus ? — Write the verb.", t: 1, a: ["prends"], k: "the verb prendre" },
      { q: "J'ai mal ___ ventre.", o: ["au", "à la", "aux"], a: "au", k: "avoir mal à" },
      { q: "___ chaussures sont trop petites. (these)", o: ["Ces", "Cette", "Ce"], a: "Ces", k: "demonstratives" },
      { q: "Allez tout droit, puis ___ à gauche. (turn, vous form)", o: ["tournez", "tourner", "tourne"], a: "tournez", k: "the imperative" }
    ]},
    { id: "s", nom: "Speaking", consigne: "Answer out loud in French, as in an oral exam with the Winners’ team. Speak for at least 30 seconds per question.", items: [
      { q: "Décrivez votre maison et votre famille.", fr: "Describe your home and your family.", kw: [["maison", "appartement"], ["chambre", "cuisine", "salon", "jardin"], ["mere", "pere", "femme", "mari", "enfants", "frere", "soeur"], ["il y a", "j'ai", "nous avons"]], min: 30 },
      { q: "Vous êtes au marché. Demandez des fruits et des légumes, et le prix.", fr: "You are at the market. Ask for fruit and vegetables, and the price.", kw: [["je voudrais", "je veux", "donnez-moi"], ["kilo", "pommes", "tomates", "bananes", "legumes", "fruits"], ["combien", "coute", "prix"], ["s'il vous plait", "merci"]], min: 30 },
      { q: "Expliquez à un touriste comment aller de votre maison à la pharmacie.", fr: "Explain to a tourist how to go from your home to the chemist's.", kw: [["tournez", "allez", "continuez"], ["a gauche", "a droite", "tout droit"], ["a cote", "en face", "pres", "devant", "derriere"], ["pharmacie", "rue", "minutes"]], min: 30 }
    ]}
  ]
},
final: {
  titre: "Final exam", sous: "The whole programme My French Book 1 (Level 1)", duree: 90, final: true,
  sections: [
    { id: "v", nom: "Vocabulary", consigne: "Choose the correct answer.", items: [
      { q: "« Enchanté » means…", o: ["Pleased to meet you", "Enchanted castle", "Thank you"], a: "Pleased to meet you", k: "greetings" },
      { q: "90 in French is…", o: ["quatre-vingt-dix", "neuf-dix", "soixante-dix"], a: "quatre-vingt-dix", k: "numbers" },
      { q: "« Le week-end dernier » means…", o: ["last weekend", "next weekend", "every weekend"], a: "last weekend", k: "time expressions" },
      { q: "« Demain » means…", o: ["tomorrow", "yesterday", "today"], a: "tomorrow", k: "time expressions" },
      { q: "« Il pleut » means…", o: ["It's raining", "It's snowing", "It's windy"], a: "It's raining", k: "the weather" },
      { q: "« Mon frère » is…", o: ["my brother", "my father", "my cousin"], a: "my brother", k: "the family" },
      { q: "« L'addition, s'il vous plaît » means…", o: ["The bill, please", "Addition, please", "The menu, please"], a: "The bill, please", k: "the restaurant" },
      { q: "« J'ai faim » means…", o: ["I'm hungry", "I'm thirsty", "I'm tired"], a: "I'm hungry", k: "feelings" },
      { q: "« Une ordonnance » is…", o: ["a prescription", "an order of food", "an appointment"], a: "a prescription", k: "health" },
      { q: "« Je suis d'accord » means…", o: ["I agree", "I'm ready", "I'm sorry"], a: "I agree", k: "opinions" },
      { q: "« Heureux / heureuse » means…", o: ["happy", "sad", "angry"], a: "happy", k: "feelings" },
      { q: "« Autrefois » means…", o: ["in the past", "in the future", "every day"], a: "in the past", k: "time expressions" },
      { q: "« Un rendez-vous » is…", o: ["an appointment", "a restaurant", "a holiday"], a: "an appointment", k: "daily life" },
      { q: "« À gauche » means…", o: ["on the left", "on the right", "straight on"], a: "on the left", k: "directions" },
      { q: "« Les projets » are…", o: ["plans", "projectors", "problems"], a: "plans", k: "the future" }
    ]},
    { id: "r", nom: "Reading", consigne: "Read the text, then answer the questions.",
      texte: { titre: "Une lettre de Julie", paras: [
        "Chère Emma,",
        "Je suis à Québec depuis deux semaines ! Je travaille dans un hôtel près du vieux port. Mes collègues sont très sympathiques.",
        "Samedi dernier, je suis allée au marché avec mon amie Claire. Nous avons acheté des fruits et nous avons mangé dans un petit restaurant. C'était délicieux !",
        "Quand j'étais petite, je n'aimais pas l'hiver, mais maintenant j'adore la neige. À mon avis, Québec est la plus belle ville du Canada.",
        "Le mois prochain, je vais visiter Montréal. Je pense que ce sera une belle aventure. Et toi, qu'est-ce que tu vas faire cet été ?",
        "Bisous, Julie"
      ]},
      items: [
        { q: "Julie has been in Quebec City for two weeks.", o: ["True", "False"], a: "True" },
        { q: "Where does she work?", o: ["in a hotel", "in a restaurant", "in a shop"], a: "in a hotel" },
        { q: "What did Julie and Claire do last Saturday?", o: ["They went to the market and ate in a restaurant.", "They went skiing.", "They visited Montreal."], a: "They went to the market and ate in a restaurant." },
        { q: "When she was a child, Julie loved winter.", o: ["True", "False"], a: "False" },
        { q: "What does she think of Quebec City?", o: ["It's too cold.", "It's the most beautiful city in Canada.", "It's too big."], a: "It's the most beautiful city in Canada." },
        { q: "What is she going to do next month?", o: ["visit Montreal", "go back home", "change jobs"], a: "visit Montreal" },
        { q: "Her colleagues are…", o: ["very nice", "unfriendly", "always late"], a: "very nice" },
        { q: "What does she ask Emma?", o: ["what she is going to do this summer", "where she works", "when she will visit"], a: "what she is going to do this summer" }
      ]},
    { id: "l", nom: "Listening", consigne: "Listen to the two audios (2 times each maximum), then answer.", audios: [
        { audio: "cours/fr1/audio/Lecon13.mp3", script: "Qu'est-ce que tu as fait hier ? J'ai bien dormi cette nuit. On s'est bien amusés. J'ai oublié mon téléphone. Tu as mangé quelque chose ? On a passé un bon moment. Tout s'est bien passé. Je suis content de cette journée. On a beaucoup ri. C'était une belle soirée.", titre: "Audio 1 : Yesterday", items: [
          { q: "The first question is about…", o: ["what you did yesterday", "what you will do tomorrow", "what you do every day"], a: "what you did yesterday" },
          { q: "« J'ai oublié mon téléphone » means…", o: ["I forgot my phone", "I lost my phone", "I broke my phone"], a: "I forgot my phone" },
          { q: "« On a beaucoup ri » means…", o: ["We laughed a lot", "We cried a lot", "We ran a lot"], a: "We laughed a lot" },
          { q: "How was the evening, according to the last sentence?", o: ["beautiful", "boring", "too long"], a: "beautiful" }
        ]},
        { audio: "cours/fr1/audio/Lecon16.mp3", script: "Qu'est-ce que tu vas faire demain ? J'espère que tout ira bien. On se voit la semaine prochaine. J'ai hâte d'y être. Ça va bientôt changer. On verra ce que ça donne. Je reste optimiste. Les projets avancent bien. Ça promet d'être intéressant. Hâte de voir la suite.", titre: "Audio 2 : The future", items: [
          { q: "The first question is about…", o: ["tomorrow", "yesterday", "last year"], a: "tomorrow" },
          { q: "« On se voit la semaine prochaine » means…", o: ["See you next week", "See you tonight", "See you last week"], a: "See you next week" },
          { q: "« J'ai hâte d'y être » means…", o: ["I can't wait to be there", "I'm in a hurry", "I'm already there"], a: "I can't wait to be there" },
          { q: "« Je reste optimiste » means…", o: ["I stay positive", "I stay at home", "I'm worried"], a: "I stay positive" }
        ]}
      ], ecoutes: 2 },
    { id: "g", nom: "Grammar", consigne: "Choose or write the correct form.", items: [
      { q: "Nous ___ canadiens.", o: ["sommes", "êtes", "sont"], a: "sommes", k: "the verb être" },
      { q: "Ils ___ deux enfants.", o: ["ont", "sont", "avez"], a: "ont", k: "the verb avoir" },
      { q: "Je ___ douche le matin.", o: ["me", "se", "m'"], a: "me", k: "reflexive verbs" },
      { q: "Je voudrais ___ confiture.", o: ["de la", "du", "des"], a: "de la", k: "partitive articles" },
      { q: "Hier, j'___ un film.", o: ["ai regardé", "regarde", "regardais"], a: "ai regardé", k: "the passé composé with avoir" },
      { q: "Hier, elle ___ au cinéma.", o: ["est allée", "a allé", "va"], a: "est allée", k: "the passé composé with être" },
      { q: "Nous ___ (finir) le travail hier soir. — Write the passé composé.", t: 1, a: ["avons fini"], k: "the passé composé" },
      { q: "Quand j'étais petit, je ___ au football tous les jours.", o: ["jouais", "ai joué", "jouerai"], a: "jouais", k: "the imparfait" },
      { q: "Avant, il ___ (habiter) à Paris. — Write the imparfait.", t: 1, a: ["habitait"], k: "the imparfait" },
      { q: "Je pense ___ c'est une bonne idée.", o: ["que", "qui", "de"], a: "que", k: "giving an opinion" },
      { q: "Demain, je ___ voir mes amis. (going to)", o: ["vais", "vas", "va"], a: "vais", k: "the near future (aller + infinitive)" },
      { q: "L'année prochaine, nous ___ en France. (will travel)", o: ["voyagerons", "voyageons", "avons voyagé"], a: "voyagerons", k: "the simple future" },
      { q: "Je n'ai ___ mangé ce matin. (nothing)", o: ["rien", "pas", "jamais de"], a: "rien", k: "negation" },
      { q: "C'est la ___ ville du pays. (most beautiful)", o: ["plus belle", "plus beau", "très belle"], a: "plus belle", k: "superlatives" },
      { q: "Elle est ___ heureuse. (very)", o: ["très", "beaucoup", "trop de"], a: "très", k: "adverbs" }
    ]},
    { id: "s", nom: "Speaking", consigne: "Answer out loud in French, as in an oral exam with the Winners’ team. Speak for at least 45 seconds per question.", items: [
      { q: "Présentez-vous : nom, âge, pays, famille, travail.", fr: "Introduce yourself: name, age, country, family, job.", kw: [["je m'appelle", "je suis"], ["ans"], ["j'habite", "je viens"], ["je travaille", "travail", "enfants", "famille", "mari", "femme"]], min: 45 },
      { q: "Racontez votre week-end dernier.", fr: "Tell me about last weekend.", kw: [["samedi", "dimanche", "week-end", "hier"], ["j'ai", "je suis alle", "je suis allee", "nous avons"], ["mange", "regarde", "visite", "joue", "achete"], ["c'etait", "avec"]], min: 45 },
      { q: "Quand vous étiez enfant, comment était votre vie ? Qu'est-ce que vous aimiez ?", fr: "When you were a child, what was your life like? What did you like?", kw: [["quand j'etais", "j'etais", "enfant", "petit", "petite"], ["j'aimais", "je jouais", "j'allais", "j'habitais"], ["c'etait", "il y avait"], ["avec", "tous les jours", "souvent"]], min: 45 },
      { q: "Quels sont vos projets pour l'année prochaine ? Pourquoi apprenez-vous le français ?", fr: "What are your plans for next year? Why are you learning French?", kw: [["je vais", "je voudrais", "j'espere", "je pense"], ["l'annee prochaine", "bientot", "avenir"], ["parce que", "car", "pour"], ["francais", "travailler", "voyager", "canada", "france"]], min: 45 }
    ]}
  ]
}
};
