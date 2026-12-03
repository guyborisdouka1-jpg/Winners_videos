/* Exams for My French Book 2 (Level 2): month 4, month 5, final exam. Instructions in English for English speakers. */
window.EXAMS = window.EXAMS || {};
window.EXAMS.fr2 = {
m1: {
  titre: "Month 1 exam", sous: "Lessons 19 to 24 (month 4): cause and consequence, si / quand, comparing, advice, suggestions", duree: 45,
  sections: [
    { id: "v", nom: "Vocabulary", consigne: "Choose the correct answer.", items: [
      { q: "« À cause de » means…", o: ["because of", "in spite of", "thanks to"], a: "because of", k: "cause and consequence" },
      { q: "« Donc » means…", o: ["so / therefore", "but", "although"], a: "so / therefore", k: "cause and consequence" },
      { q: "« Grâce à » means…", o: ["thanks to", "because of (negative)", "instead of"], a: "thanks to", k: "cause and consequence" },
      { q: "« Moins cher » means…", o: ["cheaper", "more expensive", "as expensive"], a: "cheaper", k: "comparing" },
      { q: "« Le meilleur » means…", o: ["the best", "the better", "the worst"], a: "the best", k: "superlatives" },
      { q: "« Un conseil » is…", o: ["a piece of advice", "a council meeting", "a concert"], a: "a piece of advice", k: "advice" },
      { q: "« Et si on allait au cinéma ? » is…", o: ["a suggestion", "a complaint", "an order"], a: "a suggestion", k: "suggestions" },
      { q: "« Bruyant » means…", o: ["noisy", "quiet", "bright"], a: "noisy", k: "describing places" },
      { q: "« Déménager » means…", o: ["to move house", "to clean", "to travel"], a: "to move house", k: "daily life" },
      { q: "« Abordable » means…", o: ["affordable", "accessible by boat", "boring"], a: "affordable", k: "comparing" }
    ]},
    { id: "r", nom: "Reading", consigne: "Read the text, then answer the questions.",
      texte: { titre: "Un nouveau travail", paras: [
        "Thomas habite à Ottawa. Le mois dernier, il a reçu deux offres de travail. La première entreprise est plus grande et le salaire est plus élevé, mais le bureau est loin de chez lui.",
        "La deuxième entreprise est plus petite, mais elle est à dix minutes à pied de son appartement. En plus, l'ambiance y est meilleure, selon ses amis.",
        "Thomas a demandé conseil à sa sœur. Elle lui a dit : « Si tu choisis la première, tu perdras deux heures par jour dans les transports. À ta place, je choisirais la deuxième. » Finalement, Thomas a suivi son conseil, et il est très content de son choix."
      ]},
      items: [
        { q: "Thomas received two job offers.", o: ["True", "False"], a: "True" },
        { q: "What is the advantage of the first company?", o: ["It is closer.", "The salary is higher.", "The atmosphere is better."], a: "The salary is higher." },
        { q: "How far is the second company from his flat?", o: ["ten minutes on foot", "two hours by bus", "ten minutes by car"], a: "ten minutes on foot" },
        { q: "Who gave Thomas advice?", o: ["his brother", "his sister", "his boss"], a: "his sister" },
        { q: "What did she advise?", o: ["the first company", "the second company", "to stay in his old job"], a: "the second company" },
        { q: "Thomas regrets his choice.", o: ["True", "False"], a: "False" }
      ]},
    { id: "l", nom: "Listening", consigne: "Listen to the audio (2 times maximum), then answer.", audio: "cours/fr2/audio/Lecon21.mp3", script: "J'ai comparé deux appartements cette semaine avant de déménager. Le premier est plus grand, mais aussi plus cher que le second. Le quartier du deuxième appartement est moins bruyant, ce qui est important pour moi. Finalement, j'ai choisi celui qui est aussi confortable, mais plus abordable.", ecoutes: 2,
      items: [
        { q: "What did the speaker compare?", o: ["two flats", "two cars", "two jobs"], a: "two flats" },
        { q: "Why?", o: ["before moving house", "to buy a car", "for a friend"], a: "before moving house" },
        { q: "The first one is…", o: ["bigger but more expensive", "smaller and cheaper", "bigger and cheaper"], a: "bigger but more expensive" },
        { q: "The neighbourhood of the second one is…", o: ["less noisy", "more noisy", "far from everything"], a: "less noisy" },
        { q: "Which one did the speaker choose?", o: ["the first one", "the one that is as comfortable but more affordable", "neither"], a: "the one that is as comfortable but more affordable" },
        { q: "Is a quiet place important for the speaker?", o: ["Yes", "No", "We don't know"], a: "Yes" }
      ]},
    { id: "g", nom: "Grammar", consigne: "Choose or write the correct form.", items: [
      { q: "Je suis fatigué ___ j'ai mal dormi.", o: ["parce que", "donc", "pourtant"], a: "parce que", k: "cause" },
      { q: "Il pleuvait, ___ nous sommes restés à la maison.", o: ["donc", "parce que", "car"], a: "donc", k: "consequence" },
      { q: "Si tu ___ (venir), on ira au restaurant. — Write the present tense.", t: 1, a: ["viens"], k: "si + present" },
      { q: "Quand j'___ le temps, je lirai ce livre.", o: ["aurai", "ai", "avais"], a: "aurai", k: "quand + future" },
      { q: "Paris est ___ grand que Lyon.", o: ["plus", "le plus", "très"], a: "plus", k: "comparatives" },
      { q: "Ce restaurant est ___ que l'autre. (better)", o: ["meilleur", "plus bon", "mieux"], a: "meilleur", k: "comparatives (bon / meilleur)" },
      { q: "C'est ___ film de l'année. (the best)", o: ["le meilleur", "le plus bon", "le mieux"], a: "le meilleur", k: "superlatives" },
      { q: "Tu ___ te reposer. (should)", o: ["devrais", "dois", "devras"], a: "devrais", k: "the conditional for advice" },
      { q: "À ta place, je ___ (prendre) le train. — Write the conditional.", t: 1, a: ["prendrais"], k: "the conditional" },
      { q: "___ on allait à la plage ?", o: ["Et si", "Quand", "Parce que"], a: "Et si", k: "making suggestions" }
    ]},
    { id: "s", nom: "Speaking", consigne: "Answer out loud in French, as in an oral exam with Coach Winner. Speak for at least 45 seconds per question.", items: [
      { q: "Comparez deux villes que vous connaissez : laquelle préférez-vous et pourquoi ?", fr: "Compare two cities you know: which one do you prefer and why?", kw: [["plus", "moins", "aussi"], ["que"], ["je prefere", "j'aime mieux", "meilleur", "meilleure"], ["parce que", "car", "donc"]], min: 45 },
      { q: "Un ami est très stressé par son travail. Donnez-lui des conseils.", fr: "A friend is very stressed by work. Give them some advice.", kw: [["tu devrais", "vous devriez", "a ta place", "a votre place"], ["je", "il faut"], ["repos", "reposer", "vacances", "sport", "dormir", "parler"], ["parce que", "si", "pour"]], min: 45 },
      { q: "Proposez une sortie à un ami pour ce week-end, et organisez-la (où, quand, comment).", fr: "Suggest an outing to a friend this weekend and organise it (where, when, how).", kw: [["et si", "on pourrait", "ca te dit", "tu veux"], ["samedi", "dimanche", "week-end", "heure"], ["cinema", "restaurant", "plage", "parc", "concert"], ["on se retrouve", "rendez-vous", "on va"]], min: 45 }
    ]}
  ]
},
m2: {
  titre: "Month 2 exam", sous: "Lessons 25 to 30 (month 5): appearance, personality, hobbies, outings, press, television", duree: 45,
  sections: [
    { id: "v", nom: "Vocabulary", consigne: "Choose the correct answer.", items: [
      { q: "« Il a les cheveux courts » means…", o: ["He has short hair", "He has long hair", "He has curly hair"], a: "He has short hair", k: "appearance" },
      { q: "« Mince » means…", o: ["slim", "tall", "strong"], a: "slim", k: "appearance" },
      { q: "« Généreux » means…", o: ["generous", "general", "gentle"], a: "generous", k: "personality" },
      { q: "« Timide » means…", o: ["shy", "tired", "funny"], a: "shy", k: "personality" },
      { q: "« Un loisir » is…", o: ["a hobby", "a holiday", "a lesson"], a: "a hobby", k: "hobbies" },
      { q: "« Une sortie » is…", o: ["an outing / a night out", "an exit only", "a sale"], a: "an outing / a night out", k: "outings" },
      { q: "« Un article de presse » is…", o: ["a newspaper article", "a press machine", "a magazine cover"], a: "a newspaper article", k: "the media" },
      { q: "« Une émission » is…", o: ["a TV programme", "an emission of gas", "a mission"], a: "a TV programme", k: "the media" },
      { q: "« Les gros titres » are…", o: ["the headlines", "the big titles of films", "the fat letters"], a: "the headlines", k: "the media" },
      { q: "« Drôle » means…", o: ["funny", "strange only", "sad"], a: "funny", k: "personality" }
    ]},
    { id: "r", nom: "Reading", consigne: "Read the text, then answer the questions.",
      texte: { titre: "Un club de lecture à Bordeaux", paras: [
        "Depuis janvier, la bibliothèque municipale de Bordeaux organise un club de lecture tous les jeudis soir. L'idée vient de Claire Dubois, une bibliothécaire de trente-cinq ans, souriante et très organisée.",
        "Au début, seulement cinq personnes venaient. Aujourd'hui, le club compte plus de quarante membres, de vingt à soixante-dix ans. « Les gens viennent pour parler de livres, mais surtout pour rencontrer d'autres personnes », explique-t-elle.",
        "Le mois prochain, une émission de télévision locale va consacrer un reportage au club. Claire espère que cela donnera envie à d'autres villes de faire la même chose."
      ]},
      items: [
        { q: "The book club meets every Thursday evening.", o: ["True", "False"], a: "True" },
        { q: "Who had the idea?", o: ["a teacher", "a librarian", "a journalist"], a: "a librarian" },
        { q: "How is Claire described?", o: ["smiling and very organised", "shy and quiet", "strict and serious"], a: "smiling and very organised" },
        { q: "How many people came at the beginning?", o: ["five", "fifteen", "forty"], a: "five" },
        { q: "Why do people come, according to Claire?", o: ["only to borrow books", "mostly to meet other people", "to watch TV"], a: "mostly to meet other people" },
        { q: "What will happen next month?", o: ["The club will close.", "A local TV programme will make a report about it.", "Claire will move to Paris."], a: "A local TV programme will make a report about it." }
      ]},
    { id: "l", nom: "Listening", consigne: "Listen to the audio (2 times maximum), then answer.", audio: "cours/fr2/audio/Lecon27.mp3", script: "Le week-end dernier, j'ai enfin pu profiter de mon temps libre après une semaine chargée. J'ai commencé par lire quelques chapitres d'un roman que j'avais laissé de côté. Ensuite, j'ai rejoint des amis pour jouer au football au terrain du quartier. Le soir, on a écouté de la musique ensemble en discutant de nos projets.", ecoutes: 2,
      items: [
        { q: "When did this happen?", o: ["last weekend", "yesterday morning", "next weekend"], a: "last weekend" },
        { q: "How was the speaker's week before?", o: ["busy", "boring", "relaxing"], a: "busy" },
        { q: "What did the speaker do first?", o: ["read a few chapters of a novel", "played football", "went shopping"], a: "read a few chapters of a novel" },
        { q: "Who did the speaker play football with?", o: ["friends", "colleagues", "family"], a: "friends" },
        { q: "Where did they play?", o: ["at the local pitch", "at the stadium", "at the beach"], a: "at the local pitch" },
        { q: "What did they do in the evening?", o: ["listened to music and talked about their plans", "watched a film", "went to a restaurant"], a: "listened to music and talked about their plans" }
      ]},
    { id: "g", nom: "Grammar", consigne: "Choose or write the correct form.", items: [
      { q: "Elle a ___ yeux bleus.", o: ["les", "des", "ses"], a: "les", k: "describing appearance" },
      { q: "Mon frère est grand et ___. (strong)", o: ["fort", "forte", "forts"], a: "fort", k: "adjective agreement" },
      { q: "Ma sœur est très ___. (generous)", o: ["généreuse", "généreux", "généreuses"], a: "généreuse", k: "adjective agreement" },
      { q: "J'aime ___ de la guitare.", o: ["jouer", "joue", "joué"], a: "jouer", k: "aimer + infinitive" },
      { q: "Je joue ___ football et ___ piano.", o: ["au / du", "du / au", "de / à"], a: "au / du", k: "jouer à / jouer de" },
      { q: "On se retrouve ___ huit heures devant le cinéma.", o: ["à", "en", "dans"], a: "à", k: "making arrangements" },
      { q: "L'article ___ j'ai lu parle de l'économie.", o: ["que", "qui", "dont"], a: "que", k: "relative pronouns" },
      { q: "C'est une émission ___ parle de cuisine.", o: ["qui", "que", "où"], a: "qui", k: "relative pronouns" },
      { q: "Hier soir, nous ___ (regarder) un documentaire. — Write the passé composé.", t: 1, a: ["avons regardé", "avons regarde"], k: "the passé composé" },
      { q: "Selon le journal, le président ___ demain. (will arrive)", o: ["arrivera", "arrive hier", "arrivait"], a: "arrivera", k: "the future tense" }
    ]},
    { id: "s", nom: "Speaking", consigne: "Answer out loud in French, as in an oral exam with Coach Winner. Speak for at least 45 seconds per question.", items: [
      { q: "Décrivez une personne importante pour vous : son physique et sa personnalité.", fr: "Describe someone important to you: their appearance and personality.", kw: [["il est", "elle est"], ["grand", "grande", "petit", "petite", "mince", "cheveux", "yeux"], ["gentil", "gentille", "genereux", "genereuse", "drole", "sympathique", "patient", "patiente"], ["parce que", "car", "toujours"]], min: 45 },
      { q: "Quels sont vos loisirs ? Que faites-vous pendant votre temps libre ?", fr: "What are your hobbies? What do you do in your free time?", kw: [["j'aime", "j'adore", "je prefere"], ["jouer", "lire", "regarder", "ecouter", "faire"], ["week-end", "soir", "temps libre", "souvent"], ["avec", "parce que"]], min: 45 },
      { q: "Parlez d'une émission de télévision ou d'un film que vous avez vu récemment. Qu'en pensez-vous ?", fr: "Talk about a TV programme or a film you watched recently. What do you think of it?", kw: [["j'ai vu", "j'ai regarde", "emission", "film", "serie"], ["c'etait", "c'est"], ["a mon avis", "je pense", "je trouve"], ["interessant", "drole", "ennuyeux", "genial", "bien"]], min: 45 }
    ]}
  ]
},
final: {
  titre: "Final exam", sous: "The whole programme My French Book 2 (Level 2)", duree: 90, final: true,
  sections: [
    { id: "v", nom: "Vocabulary", consigne: "Choose the correct answer.", items: [
      { q: "« Par conséquent » means…", o: ["as a result", "on the contrary", "for example"], a: "as a result", k: "linking words" },
      { q: "« Pourtant » means…", o: ["however / yet", "therefore", "because"], a: "however / yet", k: "linking words" },
      { q: "« Le pire » means…", o: ["the worst", "the best", "the father"], a: "the worst", k: "superlatives" },
      { q: "« Vous devriez » means…", o: ["you should", "you must", "you could have"], a: "you should", k: "advice" },
      { q: "« Ça te dit ? » means…", o: ["Do you fancy it?", "Did you say it?", "What did you say?"], a: "Do you fancy it?", k: "suggestions" },
      { q: "« Têtu » means…", o: ["stubborn", "tidy", "tired"], a: "stubborn", k: "personality" },
      { q: "« Le journal télévisé » is…", o: ["the TV news", "a TV journal", "a newspaper"], a: "the TV news", k: "the media" },
      { q: "« Je ne suis pas tout à fait d'accord » means…", o: ["I don't completely agree", "I totally agree", "I'm not ready"], a: "I don't completely agree", k: "agreeing and disagreeing" },
      { q: "« Un débat » is…", o: ["a debate", "a debt", "a beginning"], a: "a debate", k: "debating" },
      { q: "« Un entretien d'embauche » is…", o: ["a job interview", "a maintenance job", "a business trip"], a: "a job interview", k: "work" },
      { q: "« Le parcours professionnel » is…", o: ["your career path", "the way to the office", "a training course"], a: "your career path", k: "work" },
      { q: "« Les points forts » are…", o: ["strengths", "strong points of a building", "weaknesses"], a: "strengths", k: "work" },
      { q: "« En conclusion » means…", o: ["to conclude", "in the beginning", "in confusion"], a: "to conclude", k: "presentations" },
      { q: "« Une réunion » is…", o: ["a meeting", "a reunion only", "a region"], a: "a meeting", k: "work" },
      { q: "« Rejoindre une entreprise » means…", o: ["to join a company", "to rejoin a group of friends", "to leave a company"], a: "to join a company", k: "work" }
    ]},
    { id: "r", nom: "Reading", consigne: "Read the text, then answer the questions.",
      texte: { titre: "Faut-il interdire les téléphones à l'école ?", paras: [
        "Depuis la rentrée, plusieurs écoles de Montréal interdisent les téléphones portables pendant la journée. Cette décision fait débat parmi les parents et les enseignants.",
        "D'un côté, beaucoup d'enseignants sont satisfaits : selon eux, les élèves sont plus attentifs en classe et se parlent davantage pendant les pauses. « Les résultats se sont améliorés en quelques mois », affirme Madame Leblanc, professeure de mathématiques.",
        "D'un autre côté, certains parents ne sont pas d'accord. Ils pensent que leurs enfants devraient pouvoir les appeler en cas de problème. « Si mon fils avait un accident, je voudrais le savoir tout de suite », explique un père.",
        "Pour trouver un compromis, une école propose une solution : les téléphones restent dans un casier et les élèves peuvent les utiliser pendant la pause du midi. Selon la direction, cette solution satisfait presque tout le monde."
      ]},
      items: [
        { q: "Several schools in Montreal ban mobile phones during the day.", o: ["True", "False"], a: "True" },
        { q: "According to many teachers, students are…", o: ["more attentive in class", "more stressed", "less sociable"], a: "more attentive in class" },
        { q: "Who is Madame Leblanc?", o: ["a maths teacher", "a parent", "the head of the school"], a: "a maths teacher" },
        { q: "What does she say?", o: ["Results have improved in a few months.", "Results are worse.", "Nothing has changed."], a: "Results have improved in a few months." },
        { q: "Why are some parents against the ban?", o: ["They want their children to be able to call them in case of a problem.", "Phones are expensive.", "Children need phones for homework."], a: "They want their children to be able to call them in case of a problem." },
        { q: "All the parents agree with the ban.", o: ["True", "False"], a: "False" },
        { q: "What is the compromise proposed by one school?", o: ["Phones stay in a locker and can be used at lunchtime.", "Phones are allowed in class.", "Phones are banned at home too."], a: "Phones stay in a locker and can be used at lunchtime." },
        { q: "According to the management, the solution satisfies…", o: ["almost everyone", "nobody", "only teachers"], a: "almost everyone" }
      ]},
    { id: "l", nom: "Listening", consigne: "Listen to the two audios (2 times each maximum), then answer.", audios: [
        { audio: "cours/fr2/audio/Lecon33.mp3", script: "La semaine dernière, j'ai passé un entretien pour un poste qui m'intéresse beaucoup. Le recruteur m'a d'abord demandé de parler de mon parcours professionnel. Ensuite, il a voulu savoir pourquoi je souhaitais rejoindre son entreprise précisément. J'ai essayé de rester naturel, tout en montrant ma motivation pour le poste.", titre: "Audio 1 : A job interview", items: [
          { q: "When did the interview take place?", o: ["last week", "yesterday", "last year"], a: "last week" },
          { q: "What did the recruiter ask first?", o: ["to talk about the career path", "the salary expected", "the date of birth"], a: "to talk about the career path" },
          { q: "What did he want to know next?", o: ["why the speaker wanted to join the company", "where the speaker lives", "the speaker's hobbies"], a: "why the speaker wanted to join the company" },
          { q: "How did the speaker try to behave?", o: ["natural, while showing motivation", "very formal and cold", "funny"], a: "natural, while showing motivation" }
        ]},
        { audio: "cours/fr2/audio/Lecon31.mp3", script: "Lors de la réunion, mon collègue a proposé de changer complètement notre méthode de travail. Je comprends son point de vue, mais je ne suis pas totalement convaincu par cette idée. D'un côté, ce changement pourrait nous faire gagner du temps. D'un autre côté, l'équipe aurait besoin d'une période d'adaptation assez longue.", titre: "Audio 2 : A meeting", items: [
          { q: "What did the colleague propose?", o: ["to completely change the working method", "to hire new staff", "to move offices"], a: "to completely change the working method" },
          { q: "Is the speaker totally convinced?", o: ["Yes, completely.", "No, not totally.", "The speaker doesn't say."], a: "No, not totally." },
          { q: "What is one advantage of the change?", o: ["saving time", "saving money", "fewer meetings"], a: "saving time" },
          { q: "What is one disadvantage?", o: ["the team would need a long adaptation period", "it costs too much", "it's illegal"], a: "the team would need a long adaptation period" }
        ]}
      ], ecoutes: 2 },
    { id: "g", nom: "Grammar", consigne: "Choose or write the correct form.", items: [
      { q: "Le magasin était fermé, ___ je suis rentré.", o: ["alors", "parce que", "bien que"], a: "alors", k: "consequence" },
      { q: "Si j'avais le temps, je ___ (voyager) plus. — Write the conditional.", t: 1, a: ["voyagerais"], k: "si + imparfait + conditional" },
      { q: "Quand il ___ à Paris, il m'appellera.", o: ["arrivera", "arrive", "arrivait"], a: "arrivera", k: "quand + future" },
      { q: "Elle court ___ vite que moi.", o: ["aussi", "autant", "si bien"], a: "aussi", k: "comparatives" },
      { q: "C'est la ___ solution possible. (worst)", o: ["pire", "plus mauvais", "pis"], a: "pire", k: "superlatives" },
      { q: "Vous ___ arriver en avance à l'entretien. (should)", o: ["devriez", "devez", "deviez"], a: "devriez", k: "the conditional for advice" },
      { q: "Pourquoi ___ aller au parc ? (why not…)", o: ["ne pas", "pas ne", "ne"], a: "ne pas", k: "suggestions" },
      { q: "Mes amies sont très ___. (sporty)", o: ["sportives", "sportifs", "sportive"], a: "sportives", k: "adjective agreement" },
      { q: "Je fais ___ yoga deux fois par semaine.", o: ["du", "de la", "le"], a: "du", k: "faire du / de la" },
      { q: "Le livre ___ je t'ai parlé est sorti.", o: ["dont", "que", "qui"], a: "dont", k: "relative pronouns" },
      { q: "Je ne suis pas d'accord ___ toi.", o: ["avec", "de", "pour"], a: "avec", k: "agreeing and disagreeing" },
      { q: "Il faut que tu ___ ce dossier. (finish – subjunctive)", o: ["finisses", "finis", "finiras"], a: "finisses", k: "il faut que + subjunctive" },
      { q: "Le recruteur m'a demandé pourquoi je ___ ce poste.", o: ["voulais", "veux", "voudrai"], a: "voulais", k: "reported speech" },
      { q: "D'abord, je vais présenter le projet. ___, je parlerai du budget.", o: ["Ensuite", "Pourtant", "Car"], a: "Ensuite", k: "structuring a presentation" },
      { q: "Depuis combien de temps ___ -vous ici ? (travailler)", o: ["travaillez", "avez travaillé", "travaillerez"], a: "travaillez", k: "depuis + present" }
    ]},
    { id: "s", nom: "Speaking", consigne: "Answer out loud in French, as in an oral exam with Coach Winner. Speak for at least 60 seconds per question.", items: [
      { q: "Entretien d'embauche : présentez votre parcours et expliquez pourquoi vous voulez ce poste.", fr: "Job interview: present your career path and explain why you want this job.", kw: [["je m'appelle", "je suis"], ["j'ai travaille", "experience", "ans", "parcours"], ["je voudrais", "je souhaite", "j'aimerais"], ["parce que", "car", "motivation", "entreprise"]], min: 60 },
      { q: "Faut-il interdire les téléphones à l'école ? Donnez votre avis avec des nuances.", fr: "Should phones be banned at school? Give a nuanced opinion.", kw: [["a mon avis", "je pense", "selon moi", "je trouve"], ["d'un cote", "d'un autre cote", "pourtant", "mais", "cependant"], ["parce que", "car", "donc"], ["d'accord", "pas d'accord", "telephone", "ecole"]], min: 60 },
      { q: "Si vous pouviez changer une chose dans votre ville, que feriez-vous ?", fr: "If you could change one thing in your city, what would you do?", kw: [["si je pouvais", "si j'etais", "si"], ["je ferais", "je changerais", "je construirais", "je mettrais", "j'aimerais"], ["ville", "quartier", "rues", "transports", "parcs"], ["parce que", "car", "pour"]], min: 60 },
      { q: "Faites une courte présentation sur un sujet de votre choix : introduction, deux idées, conclusion.", fr: "Give a short presentation on a topic of your choice: introduction, two ideas, conclusion.", kw: [["aujourd'hui", "je vais vous presenter", "je vais parler"], ["d'abord", "premierement", "ensuite", "deuxiemement"], ["enfin", "en conclusion", "pour conclure"], ["merci"]], min: 60 }
    ]}
  ]
}
};
