/* Examens du programme Beginner English (A1-A2) : mois 1, mois 2, examen final.
   Types de questions : o = choix (a = bonne réponse), t = à écrire (a = réponses acceptées).
   k = point de langue (sert aux commentaires automatiques). */
window.EXAMS = window.EXAMS || {};
window.EXAMS.a1a2 = {
m1: {
  titre: "Examen du mois 1", sous: "Unités 1 à 3 : se présenter, la famille, la routine", duree: 40,
  sections: [
    { id: "v", nom: "Vocabulary", consigne: "Choisissez le bon mot.", items: [
      { q: "My mother's mother is my ___.", o: ["aunt", "grandmother", "sister"], a: "grandmother", k: "la famille" },
      { q: "My father's brother is my ___.", o: ["uncle", "cousin", "nephew"], a: "uncle", k: "la famille" },
      { q: "— How are you? — ___", o: ["I'm fine, thank you.", "I'm twenty.", "I'm from London."], a: "I'm fine, thank you.", k: "les salutations" },
      { q: "In the morning, I ___ up at seven o'clock.", o: ["get", "go", "make"], a: "get", k: "la routine" },
      { q: "I ___ breakfast at half past seven.", o: ["do", "have", "make up"], a: "have", k: "la routine" },
      { q: "She works in a hospital. She is a ___.", o: ["nurse", "teacher", "driver"], a: "nurse", k: "les métiers" },
      { q: "The opposite of « tall » is ___.", o: ["old", "short", "young"], a: "short", k: "les adjectifs" },
      { q: "« Nice to ___ you! »", o: ["see", "meet", "know"], a: "meet", k: "les salutations" },
      { q: "I go to ___ at ten o'clock in the evening.", o: ["bed", "school", "work"], a: "bed", k: "la routine" },
      { q: "My brother's son is my ___.", o: ["niece", "nephew", "cousin"], a: "nephew", k: "la famille" }
    ]},
    { id: "r", nom: "Reading", consigne: "Lisez le texte, puis répondez aux questions.",
      texte: { titre: "My New Neighbour", paras: [
        "Hello! My name is Ryan and I am twenty-five years old. I live in a small flat in Bristol with my cat, Oscar. I am a bus driver, so I always get up very early, at half past five.",
        "Last month, a new neighbour arrived next door. Her name is Grace. She is from Edinburgh and she is a music teacher. She has got two children, a boy and a girl. The boy is eight and the girl is six. They are very friendly.",
        "On weekdays, Grace takes the children to school at eight o'clock. In the evening, she sometimes plays the piano. I never complain, because I love music! On Sundays, we often have tea together in the garden."
      ]},
      items: [
        { q: "Ryan is twenty-five years old.", o: ["True", "False"], a: "True" },
        { q: "What is Ryan's job?", o: ["He is a teacher.", "He is a bus driver.", "He is a doctor."], a: "He is a bus driver." },
        { q: "Ryan gets up at half past six.", o: ["True", "False"], a: "False" },
        { q: "Where is Grace from?", o: ["Bristol", "London", "Edinburgh"], a: "Edinburgh" },
        { q: "How many children has Grace got?", o: ["one", "two", "three"], a: "two" },
        { q: "What do Ryan and Grace often do on Sundays?", o: ["They play the piano.", "They have tea in the garden.", "They go to school."], a: "They have tea in the garden." }
      ]},
    { id: "l", nom: "Listening", consigne: "Écoutez l'audio (vous pouvez l'écouter 2 fois), puis répondez.", audio: "cours/a1a2/audio/Unit02_Lesson1.mp3", script: "Let me tell you about my family. I have got a small family, actually. My mother is a nurse, and she works at the hospital in Kensington. My father is an engineer, and he often travels for work. I have got one sister — her name is Sophie, and she is fifteen years old; she's still in high school. My grandmother lives close to us too. We visit her every weekend, and she always makes us delicious food!", ecoutes: 2,
      items: [
        { q: "The speaker's family is ___.", o: ["big", "small", "very big"], a: "small" },
        { q: "What is the speaker's mother's job?", o: ["a nurse", "a teacher", "an engineer"], a: "a nurse" },
        { q: "The father often ___.", o: ["works at home", "travels for work", "cooks"], a: "travels for work" },
        { q: "What is the sister's name?", o: ["Sophie", "Sarah", "Susan"], a: "Sophie" },
        { q: "How old is the sister?", o: ["thirteen", "fifteen", "fifty"], a: "fifteen" },
        { q: "When does the family visit the grandmother?", o: ["every day", "every weekend", "every month"], a: "every weekend" }
      ]},
    { id: "g", nom: "Grammar", consigne: "Choisissez ou écrivez la bonne forme.", items: [
      { q: "I ___ a student.", o: ["am", "is", "are"], a: "am", k: "le verbe « to be »" },
      { q: "They ___ from Canada.", o: ["is", "are", "am"], a: "are", k: "le verbe « to be »" },
      { q: "___ she your sister?", o: ["Are", "Is", "Do"], a: "Is", k: "les questions avec « to be »" },
      { q: "Where ___ you from?", o: ["is", "are", "do"], a: "are", k: "les questions avec « to be »" },
      { q: "He ___ got two brothers.", o: ["have", "has", "is"], a: "has", k: "« have got / has got »" },
      { q: "We ___ got a big house.", o: ["has", "have", "are"], a: "have", k: "« have got / has got »" },
      { q: "She ___ (work) in a bank. — Écrivez le verbe.", t: 1, a: ["works"], k: "le présent simple (-s à la 3e personne)" },
      { q: "I ___ (not / like) coffee. — Écrivez la forme négative.", t: 1, a: ["don't like", "do not like"], k: "la négation au présent simple" },
      { q: "___ you speak English?", o: ["Do", "Does", "Are"], a: "Do", k: "les questions au présent simple" },
      { q: "Choose the correct sentence.", o: ["I always am tired.", "I am always tired.", "Always I am tired."], a: "I am always tired.", k: "la place des adverbes de fréquence" }
    ]},
    { id: "s", nom: "Speaking", consigne: "Répondez à voix haute à chaque question, comme à l'oral avec l’équipe Winners’. Parlez au moins 30 secondes par question.", items: [
      { q: "Introduce yourself: your name, your age, where you live and what you do.", fr: "Présentez-vous : nom, âge, où vous habitez, ce que vous faites.", kw: [["my name", "i am", "i'm"], ["years old"], ["live"], ["work", "student", "study", "job"]], min: 30 },
      { q: "Talk about your family: who is in your family, and what do they do?", fr: "Parlez de votre famille : qui la compose et ce que font ses membres.", kw: [["mother", "father", "parents"], ["brother", "sister", "children", "son", "daughter"], ["has got", "have got", "have", "has"], ["is a", "works", "work"]], min: 30 },
      { q: "Describe your typical day, from the morning to the evening.", fr: "Décrivez une journée type, du matin au soir.", kw: [["get up", "wake up"], ["breakfast", "lunch", "dinner"], ["always", "usually", "often", "sometimes", "never"], ["go to", "bed", "work", "school"]], min: 30 }
    ]}
  ]
},
m2: {
  titre: "Examen du mois 2", sous: "Unités 4 à 9 : l'heure, les courses, la ville, la météo, les loisirs, le passé", duree: 40,
  sections: [
    { id: "v", nom: "Vocabulary", consigne: "Choisissez le bon mot.", items: [
      { q: "It's 7:30. It's half ___ seven.", o: ["past", "to", "on"], a: "past", k: "l'heure" },
      { q: "You buy bread at the ___.", o: ["bakery", "pharmacy", "bank"], a: "bakery", k: "les magasins" },
      { q: "A ___ of milk.", o: ["bottle", "kilo", "slice"], a: "bottle", k: "les quantités" },
      { q: "It's very cold. It's ___.", o: ["snowing", "sunny", "hot"], a: "snowing", k: "la météo" },
      { q: "Go straight ahead, then turn ___ at the bank.", o: ["left", "under", "over"], a: "left", k: "les directions" },
      { q: "My birthday is ___ the 12th of May.", o: ["in", "on", "at"], a: "on", k: "les dates" },
      { q: "In my free time, I like ___ books.", o: ["reading", "read", "to reading"], a: "reading", k: "les loisirs" },
      { q: "The season after winter is ___.", o: ["autumn", "spring", "summer"], a: "spring", k: "les saisons" },
      { q: "Excuse me, how ___ is this jacket? — It's £40.", o: ["many", "much", "money"], a: "much", k: "les courses" },
      { q: "The supermarket is ___ the bank and the post office.", o: ["between", "behind", "on"], a: "between", k: "les prépositions de lieu" }
    ]},
    { id: "r", nom: "Reading", consigne: "Lisez le texte, puis répondez aux questions.",
      texte: { titre: "A Weekend in York", paras: [
        "Last weekend, Emily visited her friend Tom in York. She took the train on Saturday morning and arrived at ten o'clock. It was sunny but cold, so she wore a warm coat.",
        "First, they walked to the old market. Emily bought some cheese and two kilos of apples. Tom wanted some bread, but there wasn't any left! Then they had lunch in a small café next to the cathedral.",
        "In the afternoon, it started to rain, so they went to a museum. Emily loves history, and she enjoyed the visit very much. On Sunday, she went back home by train. Next month, Tom is going to visit her in Leeds."
      ]},
      items: [
        { q: "Emily travelled to York by train.", o: ["True", "False"], a: "True" },
        { q: "What was the weather like on Saturday morning?", o: ["rainy and warm", "sunny but cold", "snowy"], a: "sunny but cold" },
        { q: "What did Emily buy at the market?", o: ["bread and milk", "cheese and apples", "fish and rice"], a: "cheese and apples" },
        { q: "Tom bought some bread at the market.", o: ["True", "False"], a: "False" },
        { q: "Where did they go in the afternoon?", o: ["to a museum", "to the cinema", "to the park"], a: "to a museum" },
        { q: "Who is going to travel next month?", o: ["Emily", "Tom", "Emily and Tom"], a: "Tom" }
      ]},
    { id: "l", nom: "Listening", consigne: "Écoutez l'audio (vous pouvez l'écouter 2 fois), puis répondez.", audio: "cours/a1a2/audio/Unit09_Lesson1.mp3", script: "Let me tell you about my weekend — it was great! On Saturday, I visited my grandmother in the village; it's about an hour's drive from the city. We cooked together and ate a big meal — she taught me how to make her famous stew, which was delicious. On Sunday, I played football with my friends in the morning, and honestly, we lost the match, but it was still a lot of fun. In the afternoon, I watched a film at home and just relaxed, because I was quite tired after the football match. Looking back, it really was a lovely, balanced weekend.", ecoutes: 2,
      items: [
        { q: "How was the speaker's weekend?", o: ["boring", "great", "difficult"], a: "great" },
        { q: "Who did the speaker visit on Saturday?", o: ["a friend", "a grandmother", "a teacher"], a: "a grandmother" },
        { q: "What did they cook together?", o: ["a stew", "a cake", "a soup"], a: "a stew" },
        { q: "What did the speaker do on Sunday morning?", o: ["played football", "went shopping", "watched a film"], a: "played football" },
        { q: "Did the team win the match?", o: ["Yes, they won.", "No, they lost.", "It was a draw."], a: "No, they lost." },
        { q: "What did the speaker do on Sunday afternoon?", o: ["visited a museum", "watched a film at home", "cooked dinner"], a: "watched a film at home" }
      ]},
    { id: "g", nom: "Grammar", consigne: "Choisissez ou écrivez la bonne forme.", items: [
      { q: "Is there ___ milk in the fridge?", o: ["some", "any", "a"], a: "any", k: "some / any" },
      { q: "How ___ apples do you want?", o: ["much", "many", "lot"], a: "many", k: "how much / how many" },
      { q: "___ the first street on the right. (direction)", o: ["Take", "Taking", "To take"], a: "Take", k: "l'impératif" },
      { q: "I think it ___ rain tomorrow.", o: ["will", "is", "does"], a: "will", k: "« will » pour prédire" },
      { q: "She loves ___ (dance). — Écrivez le verbe.", t: 1, a: ["dancing"], k: "love / like + -ing" },
      { q: "Yesterday, I ___ (visit) my aunt. — Écrivez le verbe au passé.", t: 1, a: ["visited"], k: "le prétérit des verbes réguliers" },
      { q: "Last year, we ___ to London.", o: ["go", "went", "goed"], a: "went", k: "le prétérit des verbes irréguliers" },
      { q: "___ you watch TV last night?", o: ["Do", "Did", "Was"], a: "Did", k: "les questions au prétérit" },
      { q: "He ___ (not / eat) breakfast this morning. — Écrivez la forme négative.", t: 1, a: ["didn't eat", "did not eat"], k: "la négation au prétérit" },
      { q: "The meeting is ___ 9 o'clock.", o: ["at", "on", "in"], a: "at", k: "at / on / in (le temps)" }
    ]},
    { id: "s", nom: "Speaking", consigne: "Répondez à voix haute à chaque question, comme à l'oral avec l’équipe Winners’. Parlez au moins 30 secondes par question.", items: [
      { q: "What did you do last weekend? Give as many details as you can.", fr: "Qu'avez-vous fait le week-end dernier ? Donnez un maximum de détails.", kw: [["last weekend", "saturday", "sunday"], ["went", "visited", "watched", "played", "cooked", "did"], ["with"], ["it was", "was"]], min: 30 },
      { q: "What do you like doing in your free time? Why?", fr: "Qu'aimez-vous faire pendant votre temps libre ? Pourquoi ?", kw: [["like", "love", "enjoy"], ["ing"], ["because"], ["weekend", "evening", "free time"]], min: 30 },
      { q: "Explain how to go from your home to a place near you (a shop, a church, a school…).", fr: "Expliquez comment aller de chez vous à un endroit proche (un magasin, une église, une école…).", kw: [["go straight", "straight"], ["turn left", "turn right", "left", "right"], ["next to", "near", "opposite", "between", "behind"], ["street", "road", "minutes"]], min: 30 }
    ]}
  ]
},
final: {
  titre: "Examen final", sous: "Tout le programme Beginner English (A1-A2)", duree: 90, final: true,
  sections: [
    { id: "v", nom: "Vocabulary", consigne: "Choisissez le bon mot.", items: [
      { q: "My father's sister is my ___.", o: ["aunt", "niece", "cousin"], a: "aunt", k: "la famille" },
      { q: "I usually ___ the bus to work.", o: ["take", "drive", "walk"], a: "take", k: "la routine" },
      { q: "It's 8:45. It's a quarter ___ nine.", o: ["past", "to", "at"], a: "to", k: "l'heure" },
      { q: "You buy medicine at the ___.", o: ["bakery", "pharmacy", "butcher's"], a: "pharmacy", k: "les magasins" },
      { q: "It's raining. Take your ___!", o: ["umbrella", "sunglasses", "swimsuit"], a: "umbrella", k: "la météo" },
      { q: "Turn right ___ the traffic lights.", o: ["at", "in", "on"], a: "at", k: "les directions" },
      { q: "I've got a ___ ache. I ate too much!", o: ["head", "stomach", "tooth"], a: "stomach", k: "la santé" },
      { q: "You need a ___ to travel to another country.", o: ["passport", "ticket office", "suitcase key"], a: "passport", k: "les voyages" },
      { q: "My hobby is ___ photos.", o: ["taking", "making", "doing"], a: "taking", k: "les loisirs" },
      { q: "The opposite of « cheap » is ___.", o: ["expensive", "small", "easy"], a: "expensive", k: "les adjectifs" },
      { q: "On Saturdays, I ___ the housework.", o: ["make", "do", "have"], a: "do", k: "les expressions avec do / make" },
      { q: "A ___ of bread.", o: ["loaf", "bottle", "can"], a: "loaf", k: "les quantités" },
      { q: "It's hot and the sun is shining. It's ___.", o: ["cloudy", "sunny", "windy"], a: "sunny", k: "la météo" },
      { q: "You see a doctor when you are ___.", o: ["hungry", "ill", "late"], a: "ill", k: "la santé" },
      { q: "The train to Leeds leaves from ___ 4.", o: ["platform", "gate", "airport"], a: "platform", k: "les voyages" }
    ]},
    { id: "r", nom: "Reading", consigne: "Lisez le texte, puis répondez aux questions.",
      texte: { titre: "A Letter from Sydney", paras: [
        "Dear Anna,",
        "I'm writing from Sydney! I arrived here two weeks ago with my brother Daniel. The weather is wonderful: it's sunny and warm every day, even in the evening. Yesterday, we visited the famous Opera House and took a boat across the harbour. It was amazing!",
        "Our hotel is near the beach, next to a small supermarket. Every morning, I get up early and go for a swim before breakfast. Daniel never gets up before nine! He prefers to stay up late and watch films.",
        "Last Tuesday, Daniel had a terrible headache, so we went to a pharmacy. The pharmacist said he should drink more water and rest. He felt better the next day.",
        "Next week, we are going to travel to Melbourne by train. I think it will be a long journey, but I'm going to read my books. I will send you some photos soon!",
        "Love, Sarah"
      ]},
      items: [
        { q: "Sarah is in Sydney with her brother.", o: ["True", "False"], a: "True" },
        { q: "How long ago did Sarah arrive in Sydney?", o: ["two days ago", "two weeks ago", "two months ago"], a: "two weeks ago" },
        { q: "What did they do yesterday?", o: ["They went to the beach.", "They visited the Opera House and took a boat.", "They travelled to Melbourne."], a: "They visited the Opera House and took a boat." },
        { q: "Where is their hotel?", o: ["near the beach", "near the station", "in the city centre"], a: "near the beach" },
        { q: "Daniel usually gets up early.", o: ["True", "False"], a: "False" },
        { q: "What was wrong with Daniel last Tuesday?", o: ["He had a headache.", "He had a cold.", "He had a stomach ache."], a: "He had a headache." },
        { q: "What did the pharmacist tell him?", o: ["to take a plane", "to drink more water and rest", "to see a dentist"], a: "to drink more water and rest" },
        { q: "How are they going to travel to Melbourne?", o: ["by plane", "by train", "by car"], a: "by train" }
      ]},
    { id: "l", nom: "Listening", consigne: "Écoutez les deux audios (2 fois chacun maximum), puis répondez.", audios: [
        { audio: "cours/a1a2/audio/Unit03_Lesson2.mp3", script: "Let me compare two different routines. On weekdays, I wake up at six o'clock and go to work by bus. It's always busy — I rarely have time to relax during the week. On the weekend, though, I wake up at nine o'clock, and I really enjoy sleeping in. My friend James has a very different routine. He never works on weekends, so he always relaxes and sometimes visits friends. But he also runs errands on Saturday mornings, like shopping and cleaning. As for chores during the week, he rarely does them — he says he's usually too tired after work. I always wonder: does he ever do chores during the week at all?", titre: "Audio 1 : Two routines", items: [
          { q: "What time does the speaker wake up on weekdays?", o: ["at six o'clock", "at seven o'clock", "at nine o'clock"], a: "at six o'clock" },
          { q: "How does the speaker go to work?", o: ["by car", "by bus", "on foot"], a: "by bus" },
          { q: "What is the name of the speaker's friend?", o: ["John", "James", "Jack"], a: "James" },
          { q: "What does the friend do on Saturday mornings?", o: ["He works.", "He runs errands, like shopping and cleaning.", "He sleeps all morning."], a: "He runs errands, like shopping and cleaning." }
        ]},
        { audio: "cours/a1a2/audio/Unit11_Lesson1.mp3", script: "Attention, passengers. Flight AB204 to Dublin is now boarding at gate twelve; please have your ticket and passport ready, and proceed to the gate immediately. This is also a final call for passenger Wilson, travelling to Dublin on flight AB204 — please proceed to gate twelve immediately, as the gate will close in five minutes. Finally, we apologise for the delay to flight CD310 to Paris; the new departure time is now three thirty. We thank you for your patience and apologise for any inconvenience caused.", titre: "Audio 2 : At the airport", items: [
          { q: "Flight AB204 is going to ___.", o: ["Dublin", "Paris", "London"], a: "Dublin" },
          { q: "Which gate is the flight boarding at?", o: ["gate two", "gate ten", "gate twelve"], a: "gate twelve" },
          { q: "The gate will close in ___.", o: ["five minutes", "fifteen minutes", "fifty minutes"], a: "five minutes" },
          { q: "What is the new departure time of the flight to Paris?", o: ["two thirty", "three thirty", "three thirteen"], a: "three thirty" }
        ]}
      ], ecoutes: 2 },
    { id: "g", nom: "Grammar", consigne: "Choisissez ou écrivez la bonne forme.", items: [
      { q: "My sister ___ a doctor.", o: ["am", "is", "are"], a: "is", k: "le verbe « to be »" },
      { q: "___ they got a car?", o: ["Have", "Has", "Do"], a: "Have", k: "« have got / has got »" },
      { q: "He ___ (play) football every Saturday. — Écrivez le verbe.", t: 1, a: ["plays"], k: "le présent simple (-s à la 3e personne)" },
      { q: "We ___ go to the cinema. (rarement)", o: ["rarely", "rare", "are rarely"], a: "rarely", k: "les adverbes de fréquence" },
      { q: "There aren't ___ eggs in the fridge.", o: ["some", "any", "much"], a: "any", k: "some / any" },
      { q: "How ___ water do you drink every day?", o: ["many", "much", "lot of"], a: "much", k: "how much / how many" },
      { q: "___ the door, please! It's cold.", o: ["Close", "Closing", "Closes"], a: "Close", k: "l'impératif" },
      { q: "I like ___ (cook) for my friends. — Écrivez le verbe.", t: 1, a: ["cooking"], k: "like / love + -ing" },
      { q: "Last summer, we ___ (stay) in a hotel. — Écrivez le verbe au passé.", t: 1, a: ["stayed"], k: "le prétérit des verbes réguliers" },
      { q: "She ___ a new phone yesterday.", o: ["buyed", "bought", "buys"], a: "bought", k: "le prétérit des verbes irréguliers" },
      { q: "___ there many people at the party last night?", o: ["Was", "Were", "Did"], a: "Were", k: "there was / there were" },
      { q: "You have a cold. You ___ stay in bed.", o: ["should", "shoulds", "should to"], a: "should", k: "« should » pour conseiller" },
      { q: "Next year, I ___ visit Canada. (projet décidé)", o: ["am going to", "going to", "go to"], a: "am going to", k: "« going to » pour un projet" },
      { q: "I'm sure you ___ pass your exam!", o: ["will", "are", "do"], a: "will", k: "« will » pour prédire" },
      { q: "Where ___ you go on holiday last year? — Écrivez le mot qui manque.", t: 1, a: ["did"], k: "les questions au prétérit" }
    ]},
    { id: "s", nom: "Speaking", consigne: "Répondez à voix haute à chaque question, comme à l'oral avec l’équipe Winners’. Parlez au moins 40 secondes par question.", items: [
      { q: "Introduce yourself and your family.", fr: "Présentez-vous et présentez votre famille.", kw: [["my name", "i am", "i'm"], ["live"], ["mother", "father", "brother", "sister", "children", "wife", "husband"], ["has got", "have got", "work", "is a"]], min: 40 },
      { q: "Describe your daily routine and your free time.", fr: "Décrivez votre routine quotidienne et votre temps libre.", kw: [["get up", "wake up"], ["always", "usually", "often", "sometimes", "never"], ["like", "love", "enjoy"], ["evening", "weekend", "morning"]], min: 40 },
      { q: "Tell me about a holiday or a special day in the past.", fr: "Racontez-moi des vacances ou une journée spéciale dans le passé.", kw: [["last", "ago", "when i was"], ["went", "visited", "was", "were"], ["saw", "ate", "bought", "took", "had"], ["because", "and then", "then"]], min: 40 },
      { q: "What are your plans for next year? Why do you want to speak English?", fr: "Quels sont vos projets pour l'année prochaine ? Pourquoi voulez-vous parler anglais ?", kw: [["going to", "will", "want to", "would like"], ["next year", "next month", "future"], ["because"], ["english", "work", "travel", "study"]], min: 40 }
    ]}
  ]
}
};
