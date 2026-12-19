/* Examens du programme English From Zero : mois 1, mois 2, examen final. Pas de Listening (pas d'audio dans ce programme). */
window.EXAMS = window.EXAMS || {};
window.EXAMS.zero = {
m1: {
  titre: "Examen du mois 1", sous: "Parties 1 à 3 : saluer, être, avoir, la famille, les nombres", duree: 35,
  sections: [
    { id: "v", nom: "Vocabulary", consigne: "Choisissez la bonne traduction ou le bon mot.", items: [
      { q: "« Bonsoir » se dit…", o: ["Good evening", "Good night", "Good morning"], a: "Good evening", k: "les salutations" },
      { q: "« Merci » se dit…", o: ["Please", "Thank you", "Sorry"], a: "Thank you", k: "les salutations" },
      { q: "15 = ___", o: ["fifty", "fifteen", "five"], a: "fifteen", k: "les nombres" },
      { q: "The colour of the sky is ___.", o: ["blue", "red", "black"], a: "blue", k: "les couleurs" },
      { q: "My mother's son is my ___.", o: ["brother", "sister", "father"], a: "brother", k: "la famille" },
      { q: "« Le grand-père » se dit…", o: ["the grandfather", "the uncle", "the old father"], a: "the grandfather", k: "la famille" },
      { q: "120 = ___", o: ["one hundred and twenty", "twelve", "one hundred and two"], a: "one hundred and twenty", k: "les nombres" },
      { q: "The opposite of « big » is ___.", o: ["small", "tall", "long"], a: "small", k: "les adjectifs" },
      { q: "« Enchanté(e) » se dit…", o: ["Nice to meet you", "See you soon", "Excuse me"], a: "Nice to meet you", k: "les salutations" },
      { q: "How much is it? — It's £5. « £ » se dit…", o: ["pounds", "dollars", "euros"], a: "pounds", k: "les prix" }
    ]},
    { id: "r", nom: "Reading", consigne: "Lisez le texte, puis répondez aux questions.",
      texte: { titre: "Hello, I'm Tom!", paras: [
        "Hello! My name is Tom. I am thirty years old. I am from Leeds, in England. I am a teacher.",
        "I have got a small family. My wife is Kate. She is a nurse. We have got two children: a boy and a girl. Their names are Sam and Lily. Sam is seven and Lily is four.",
        "We have got a red car and a big black dog. His name is Max."
      ]},
      items: [
        { q: "Tom is thirty years old.", o: ["True", "False"], a: "True" },
        { q: "Where is Tom from?", o: ["London", "Leeds", "Liverpool"], a: "Leeds" },
        { q: "What is Tom's job?", o: ["a nurse", "a teacher", "a doctor"], a: "a teacher" },
        { q: "Kate is Tom's ___.", o: ["sister", "wife", "daughter"], a: "wife" },
        { q: "How old is Lily?", o: ["four", "seven", "thirty"], a: "four" },
        { q: "The dog is red.", o: ["True", "False"], a: "False" }
      ]},
    { id: "g", nom: "Grammar", consigne: "Choisissez ou écrivez la bonne forme.", items: [
      { q: "I ___ happy.", o: ["am", "is", "are"], a: "am", k: "le verbe TO BE" },
      { q: "She ___ a student.", o: ["am", "is", "are"], a: "is", k: "le verbe TO BE" },
      { q: "We ___ from France.", o: ["is", "are", "am"], a: "are", k: "le verbe TO BE" },
      { q: "___ apple (une pomme)", o: ["a", "an", "the a"], a: "an", k: "les articles a / an" },
      { q: "one child, two ___", o: ["childs", "children", "childrens"], a: "children", k: "le pluriel" },
      { q: "a ___ car (une voiture rouge)", o: ["red", "reds", "car red"], a: "red", k: "la place de l'adjectif" },
      { q: "___ is my pen. (celui-ci, près de moi)", o: ["This", "These", "Those"], a: "This", k: "this / that / these / those" },
      { q: "John and ___ sister. (sa sœur, à lui)", o: ["his", "her", "their"], a: "his", k: "les possessifs" },
      { q: "He ___ got a car.", o: ["have", "has", "is"], a: "has", k: "le verbe TO HAVE" },
      { q: "Écrivez la forme négative : « I am tired. » → I ___ tired.", t: 1, a: ["am not", "'m not"], k: "la négation de TO BE" }
    ]},
    { id: "s", nom: "Speaking", consigne: "Répondez à voix haute en anglais, comme à l'oral avec l’équipe Winners’. Parlez au moins 20 secondes par question.", items: [
      { q: "Say hello and introduce yourself: your name, your age, where you are from.", fr: "Dites bonjour et présentez-vous : votre nom, votre âge, d'où vous venez.", kw: [["hello", "hi", "good morning", "good afternoon", "good evening"], ["my name", "i am", "i'm"], ["years old"], ["from", "live"]], min: 20 },
      { q: "Talk about your family: who is in your family?", fr: "Parlez de votre famille : qui la compose ?", kw: [["mother", "father", "brother", "sister", "wife", "husband", "children", "son", "daughter"], ["have got", "has got", "have", "has"], ["is", "are"], ["my", "his", "her"]], min: 20 },
      { q: "Describe something you have: your phone, your car or your house (colour, size).", fr: "Décrivez quelque chose que vous avez : votre téléphone, votre voiture ou votre maison (couleur, taille).", kw: [["have got", "have", "has"], ["black", "white", "red", "blue", "green", "grey", "yellow", "brown"], ["big", "small", "new", "old", "beautiful"], ["it is", "it's", "my"]], min: 20 }
    ]}
  ]
},
m2: {
  titre: "Examen du mois 2", sous: "Parties 4 à 6 : l'heure, le présent, CAN, le passé, le futur, comparer", duree: 35,
  sections: [
    { id: "v", nom: "Vocabulary", consigne: "Choisissez la bonne traduction ou le bon mot.", items: [
      { q: "« Mercredi » se dit…", o: ["Wednesday", "Tuesday", "Thursday"], a: "Wednesday", k: "les jours" },
      { q: "The month after June is ___.", o: ["July", "May", "August"], a: "July", k: "les mois" },
      { q: "It's 3:30. It's half ___ three.", o: ["past", "to", "at"], a: "past", k: "l'heure" },
      { q: "« Le petit-déjeuner » se dit…", o: ["breakfast", "lunch", "dinner"], a: "breakfast", k: "la routine" },
      { q: "« Où » se dit…", o: ["Where", "When", "Who"], a: "Where", k: "les mots interrogatifs" },
      { q: "« Pourquoi » se dit…", o: ["Why", "What", "How"], a: "Why", k: "les mots interrogatifs" },
      { q: "a bottle of ___", o: ["water", "bread", "rice"], a: "water", k: "la nourriture" },
      { q: "« Hier » se dit…", o: ["yesterday", "tomorrow", "today"], a: "yesterday", k: "le temps" },
      { q: "« Demain » se dit…", o: ["tomorrow", "yesterday", "tonight"], a: "tomorrow", k: "le temps" },
      { q: "The opposite of « cheap » is ___.", o: ["expensive", "small", "fast"], a: "expensive", k: "comparer" }
    ]},
    { id: "r", nom: "Reading", consigne: "Lisez le texte, puis répondez aux questions.",
      texte: { titre: "Anna's Week", paras: [
        "Anna lives in Dublin. She works in a shop. Every day, she gets up at seven o'clock and she has breakfast with her sister. She goes to work by bus.",
        "Anna can speak English and Spanish, but she can't speak French. On Saturdays, she doesn't work. She goes to the market and buys fruit and vegetables.",
        "Last Sunday, Anna visited her parents. They cooked a big lunch. Next weekend, she is going to visit London with her friend."
      ]},
      items: [
        { q: "Anna lives in Dublin.", o: ["True", "False"], a: "True" },
        { q: "What time does she get up?", o: ["at six o'clock", "at seven o'clock", "at eight o'clock"], a: "at seven o'clock" },
        { q: "How does she go to work?", o: ["by car", "by bus", "on foot"], a: "by bus" },
        { q: "Anna can speak French.", o: ["True", "False"], a: "False" },
        { q: "What did she do last Sunday?", o: ["She worked.", "She visited her parents.", "She went to London."], a: "She visited her parents." },
        { q: "What is she going to do next weekend?", o: ["visit London", "go to the market", "work in the shop"], a: "visit London" }
      ]},
    { id: "g", nom: "Grammar", consigne: "Choisissez ou écrivez la bonne forme.", items: [
      { q: "She ___ in a bank.", o: ["work", "works", "working"], a: "works", k: "le présent simple (-s)" },
      { q: "___ you like coffee?", o: ["Do", "Does", "Are"], a: "Do", k: "les questions avec DO / DOES" },
      { q: "He ___ like fish.", o: ["don't", "doesn't", "isn't"], a: "doesn't", k: "la négation avec DO / DOES" },
      { q: "There ___ two books on the table.", o: ["is", "are", "have"], a: "are", k: "THERE IS / THERE ARE" },
      { q: "I ___ swim. (je sais nager)", o: ["can", "cans", "can to"], a: "can", k: "CAN" },
      { q: "Look! It ___ raining.", o: ["is", "are", "does"], a: "is", k: "le présent continu" },
      { q: "Is there ___ milk? (du lait ?)", o: ["any", "some", "a"], a: "any", k: "SOME / ANY" },
      { q: "Yesterday, I ___ at home.", o: ["was", "were", "am"], a: "was", k: "WAS / WERE" },
      { q: "Écrivez le verbe au passé : « I play » → yesterday, I ___.", t: 1, a: ["played"], k: "le passé en -ED" },
      { q: "My car is ___ than your car. (petit)", o: ["smaller", "more small", "smallest"], a: "smaller", k: "le comparatif" }
    ]},
    { id: "s", nom: "Speaking", consigne: "Répondez à voix haute en anglais, comme à l'oral avec l’équipe Winners’. Parlez au moins 20 secondes par question.", items: [
      { q: "Describe your day: what time do you get up, and what do you do?", fr: "Décrivez votre journée : à quelle heure vous levez-vous, et que faites-vous ?", kw: [["get up", "wake up"], ["o'clock", "half past", "at"], ["work", "school", "breakfast", "lunch"], ["i go", "i have", "i eat", "i work"]], min: 20 },
      { q: "What did you do yesterday?", fr: "Qu'avez-vous fait hier ?", kw: [["yesterday"], ["was", "were"], ["went", "worked", "played", "watched", "visited", "ate", "cooked"], ["i", "with"]], min: 20 },
      { q: "What are you going to do next weekend?", fr: "Qu'allez-vous faire le week-end prochain ?", kw: [["going to", "will"], ["weekend", "saturday", "sunday"], ["visit", "go", "watch", "play", "rest", "see"], ["with", "my"]], min: 20 }
    ]}
  ]
},
final: {
  titre: "Examen final", sous: "Tout le programme English From Zero", duree: 60, final: true,
  sections: [
    { id: "v", nom: "Vocabulary", consigne: "Choisissez la bonne traduction ou le bon mot.", items: [
      { q: "« S'il vous plaît » se dit…", o: ["Please", "Thank you", "Sorry"], a: "Please", k: "les salutations" },
      { q: "« Je ne comprends pas. » se dit…", o: ["I don't understand.", "I don't know.", "I'm not here."], a: "I don't understand.", k: "les phrases de survie" },
      { q: "« L'addition, s'il vous plaît. » se dit…", o: ["The bill, please.", "The menu, please.", "The table, please."], a: "The bill, please.", k: "au restaurant" },
      { q: "« Tournez à gauche » se dit…", o: ["Turn left", "Turn right", "Go straight"], a: "Turn left", k: "demander son chemin" },
      { q: "You wear ___ on your feet.", o: ["shoes", "a hat", "gloves"], a: "shoes", k: "les vêtements" },
      { q: "« La tête » se dit…", o: ["the head", "the hand", "the heart"], a: "the head", k: "le corps" },
      { q: "It's very hot and sunny: it's ___.", o: ["summer", "winter", "snowing"], a: "summer", k: "la météo" },
      { q: "A ___ works in a hospital.", o: ["nurse", "farmer", "pilot"], a: "nurse", k: "les métiers" },
      { q: "I go to work by ___. (en train)", o: ["train", "foot", "walk"], a: "train", k: "les transports" },
      { q: "« Je suis fatigué(e). » se dit…", o: ["I'm tired.", "I'm hungry.", "I'm angry."], a: "I'm tired.", k: "les émotions" },
      { q: "« Le 1er mai » se dit…", o: ["the first of May", "the one of May", "May the one"], a: "the first of May", k: "les dates" },
      { q: "She is from Spain. She is ___.", o: ["Spanish", "Spain", "Spainish"], a: "Spanish", k: "les nationalités" },
      { q: "« Appelez une ambulance ! » se dit…", o: ["Call an ambulance!", "Take an ambulance!", "Go to the ambulance!"], a: "Call an ambulance!", k: "les urgences" },
      { q: "« Combien ça coûte ? » se dit…", o: ["How much is it?", "How many is it?", "What is it?"], a: "How much is it?", k: "au magasin" },
      { q: "My hobby is ___ football.", o: ["playing", "doing", "making"], a: "playing", k: "les loisirs" }
    ]},
    { id: "r", nom: "Reading", consigne: "Lisez le texte, puis répondez aux questions.",
      texte: { titre: "A Message from Emily", paras: [
        "Hi Jack,",
        "I'm in Edinburgh! I arrived on Monday by train. The weather is cold and it's raining, so I bought a warm coat and a hat. My hotel is near the station. There is a nice restaurant next to it.",
        "Yesterday, I visited the castle and I took a lot of photos. In the evening, I had dinner in a small restaurant: the fish was delicious, but it was expensive!",
        "Tomorrow, I'm going to visit a museum. I have never seen the sea in Scotland, so on Friday I will go to the beach. I'm very happy here.",
        "See you soon,",
        "Emily"
      ]},
      items: [
        { q: "Emily is in Edinburgh.", o: ["True", "False"], a: "True" },
        { q: "How did she travel?", o: ["by plane", "by train", "by car"], a: "by train" },
        { q: "What is the weather like?", o: ["hot and sunny", "cold and rainy", "windy and warm"], a: "cold and rainy" },
        { q: "What did she buy?", o: ["a coat and a hat", "shoes", "a camera"], a: "a coat and a hat" },
        { q: "Where is her hotel?", o: ["near the station", "near the beach", "near the castle"], a: "near the station" },
        { q: "What did she do yesterday?", o: ["She visited the castle.", "She went to the beach.", "She visited a museum."], a: "She visited the castle." },
        { q: "The fish was cheap.", o: ["True", "False"], a: "False" },
        { q: "What is she going to do tomorrow?", o: ["visit a museum", "go home", "go to the beach"], a: "visit a museum" }
      ]},
    { id: "g", nom: "Grammar", consigne: "Choisissez ou écrivez la bonne forme.", items: [
      { q: "They ___ my friends.", o: ["is", "are", "am"], a: "are", k: "le verbe TO BE" },
      { q: "I ___ got two sisters.", o: ["have", "has", "am"], a: "have", k: "le verbe TO HAVE" },
      { q: "___ shoes are new. (ces chaussures-ci)", o: ["This", "These", "That"], a: "These", k: "this / that / these / those" },
      { q: "He ___ (live) in London. — Écrivez le verbe.", t: 1, a: ["lives"], k: "le présent simple (-s)" },
      { q: "___ does she work? — In a bank.", o: ["Where", "When", "Who"], a: "Where", k: "les mots interrogatifs" },
      { q: "There ___ a cat in the garden.", o: ["is", "are", "have"], a: "is", k: "THERE IS / THERE ARE" },
      { q: "We ___ watching TV now.", o: ["is", "are", "am"], a: "are", k: "le présent continu" },
      { q: "They ___ at the party last night.", o: ["was", "were", "are"], a: "were", k: "WAS / WERE" },
      { q: "I ___ (go) to the cinema yesterday. — Écrivez le verbe au passé.", t: 1, a: ["went"], k: "les verbes irréguliers" },
      { q: "I think it ___ rain tomorrow.", o: ["will", "is", "does"], a: "will", k: "le futur WILL" },
      { q: "This is the ___ day of my life! (le meilleur)", o: ["best", "better", "goodest"], a: "best", k: "le superlatif" },
      { q: "You ___ see a doctor. (tu devrais)", o: ["should", "can", "are"], a: "should", k: "SHOULD / MUST" },
      { q: "I have ___ been to London. (jamais)", o: ["never", "ever", "not"], a: "never", k: "le present perfect" },
      { q: "Can you ___ me, please? (aider)", o: ["help", "helps", "helping"], a: "help", k: "CAN" },
      { q: "She ___ like coffee. (négation)", o: ["doesn't", "don't", "isn't"], a: "doesn't", k: "la négation avec DO / DOES" }
    ]},
    { id: "s", nom: "Speaking", consigne: "Répondez à voix haute en anglais, comme à l'oral avec l’équipe Winners’. Parlez au moins 30 secondes par question.", items: [
      { q: "Introduce yourself completely: name, age, nationality, family, job.", fr: "Présentez-vous complètement : nom, âge, nationalité, famille, métier.", kw: [["my name", "i am", "i'm"], ["years old"], ["have got", "have", "married", "children", "brother", "sister"], ["work", "job", "student", "teacher", "nurse"]], min: 30 },
      { q: "You are in a restaurant. Order your food and a drink, and ask for the bill.", fr: "Vous êtes au restaurant. Commandez un plat et une boisson, puis demandez l'addition.", kw: [["i would like", "i'd like", "can i have", "could i have"], ["please"], ["bill", "check", "how much"], ["water", "juice", "coffee", "tea", "chicken", "fish", "rice"]], min: 30 },
      { q: "Tell me about your last holiday or your last weekend.", fr: "Parlez de vos dernières vacances ou de votre dernier week-end.", kw: [["last", "yesterday"], ["was", "were"], ["went", "visited", "ate", "saw", "played"], ["with", "and"]], min: 30 },
      { q: "Ask the way to the station, then thank the person.", fr: "Demandez le chemin de la gare, puis remerciez la personne.", kw: [["excuse me"], ["where is", "how can i", "how do i", "the way"], ["station"], ["thank you", "thanks"]], min: 30 }
    ]}
  ]
}
};
