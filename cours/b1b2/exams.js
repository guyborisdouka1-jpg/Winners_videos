/* Examens du programme Intermediate English (B1-B2) : mois 1, mois 2, examen final. */
window.EXAMS = window.EXAMS || {};
window.EXAMS.b1b2 = {
m1: {
  titre: "Examen du mois 1", sous: "Unités 1 à 4 : identité, opinions, voyages, travail, santé", duree: 45,
  sections: [
    { id: "v", nom: "Vocabulary", consigne: "Choisissez le bon mot.", items: [
      { q: "I completely ___ with you: it's a great idea.", o: ["agree", "accept", "approve"], a: "agree", k: "exprimer son accord" },
      { q: "In my ___, social media should have an age limit.", o: ["opinion", "view point", "thinking"], a: "opinion", k: "donner son opinion" },
      { q: "Before a job interview, you should research the ___.", o: ["company", "salary slip", "boss's family"], a: "company", k: "le travail" },
      { q: "My main ___ is problem-solving.", o: ["strength", "strong", "strongly"], a: "strength", k: "le travail" },
      { q: "Paris is a very popular tourist ___.", o: ["destination", "destiny", "direction"], a: "destination", k: "les voyages" },
      { q: "Drinking enough water is a healthy ___.", o: ["habit", "habitude", "custom"], a: "habit", k: "la santé" },
      { q: "She is very ___: she always tells the truth.", o: ["honest", "honesty", "honestly"], a: "honest", k: "la personnalité" },
      { q: "I see your point, ___ I don't fully agree.", o: ["but", "because", "so"], a: "but", k: "nuancer son opinion" },
      { q: "He has a lot of ___ in sales: ten years.", o: ["experience", "experiment", "expertise of"], a: "experience", k: "le travail" },
      { q: "Getting enough ___ helps you concentrate.", o: ["sleep", "sleeping time of", "asleep"], a: "sleep", k: "la santé" }
    ]},
    { id: "r", nom: "Reading", consigne: "Lisez le texte, puis répondez aux questions.",
      texte: { titre: "A Career Change at Forty", paras: [
        "Two years ago, Rachel Moore was working as an accountant in a large bank in Manchester. She had a good salary, but she felt that something was missing. \"I have always loved cooking,\" she explains, \"but I never thought I could make a living from it.\"",
        "One evening, after a particularly stressful day, she decided to take a risk. She enrolled in an evening cookery course and, six months later, she left her job. Her friends were surprised; some thought it was a mistake. \"If you leave a secure job, you might regret it,\" her brother told her.",
        "Today, Rachel runs a small café near the city centre. She works longer hours than before and earns less money, but she says she has never been happier. \"You don't have to change everything at once,\" she advises. \"But you should listen to what really motivates you.\""
      ]},
      items: [
        { q: "Two years ago, Rachel was an accountant.", o: ["True", "False"], a: "True" },
        { q: "Why did Rachel want to change her job?", o: ["Her salary was too low.", "She felt something was missing.", "The bank closed."], a: "She felt something was missing." },
        { q: "What did she do first?", o: ["She opened a café.", "She took an evening cookery course.", "She moved to London."], a: "She took an evening cookery course." },
        { q: "All her friends supported her decision immediately.", o: ["True", "False"], a: "False" },
        { q: "Compared with her old job, Rachel now…", o: ["works less and earns more.", "works more and earns less.", "works and earns the same."], a: "works more and earns less." },
        { q: "What is Rachel's advice?", o: ["Change everything at once.", "Never take risks.", "Listen to what really motivates you."], a: "Listen to what really motivates you." }
      ]},
    { id: "l", nom: "Listening", consigne: "Écoutez l'audio (vous pouvez l'écouter 2 fois), puis répondez.", audio: "cours/b1b2/audio/Unit03_Lesson1.mp3", script: "Let me tell you about a job interview I had recently. When they asked about my main strengths, I said problem-solving — I have to deal with unexpected issues every day in my current job, and I've learned to stay calm under pressure. When they asked about areas I'm working on, I was honest: public speaking. I don't have to do it often, but when I do, I still get nervous, so I've been taking a course to improve. At the end, they asked whether weekend work, which the role sometimes requires, would be a problem for me. I said not at all — I understand that in this industry, you sometimes have to be flexible.", ecoutes: 2,
      items: [
        { q: "What did the speaker say was their main strength?", o: ["teamwork", "problem-solving", "public speaking"], a: "problem-solving" },
        { q: "In the current job, the speaker has to…", o: ["deal with unexpected issues every day.", "travel abroad every week.", "speak in public every day."], a: "deal with unexpected issues every day." },
        { q: "What area is the speaker working on?", o: ["public speaking", "writing reports", "time management"], a: "public speaking" },
        { q: "What is the speaker doing to improve?", o: ["reading books", "taking a course", "watching videos"], a: "taking a course" },
        { q: "What does the role sometimes require?", o: ["night work", "weekend work", "working from home"], a: "weekend work" },
        { q: "How did the speaker answer about it?", o: ["It would be a problem.", "Not at all, it's fine.", "Only once a month."], a: "Not at all, it's fine." }
      ]},
    { id: "g", nom: "Grammar", consigne: "Choisissez ou écrivez la bonne forme.", items: [
      { q: "I ___ in London since 2020.", o: ["live", "have lived", "am living"], a: "have lived", k: "le present perfect" },
      { q: "Have you ever ___ to Canada?", o: ["be", "been", "went"], a: "been", k: "le present perfect" },
      { q: "She ___ (finish) her report already. — Écrivez la forme au present perfect.", t: 1, a: ["has finished", "has already finished", "'s finished"], k: "le present perfect" },
      { q: "Edinburgh is ___ than Bristol. (old)", o: ["older", "more old", "oldest"], a: "older", k: "les comparatifs" },
      { q: "It's the ___ city I've ever visited. (beautiful)", o: ["more beautiful", "most beautiful", "beautifullest"], a: "most beautiful", k: "les superlatifs" },
      { q: "You ___ wear a uniform: it's the rule.", o: ["must", "should", "don't have to"], a: "must", k: "must / have to / should" },
      { q: "You ___ come early, but it's a good idea.", o: ["mustn't", "don't have to", "have to"], a: "don't have to", k: "must / have to / should" },
      { q: "If it ___ tomorrow, we will stay at home.", o: ["rains", "will rain", "rained"], a: "rains", k: "le first conditional" },
      { q: "I enjoy ___ (swim) in the sea. — Écrivez le verbe.", t: 1, a: ["swimming"], k: "gérondif / infinitif" },
      { q: "She decided ___ a new job.", o: ["to look for", "looking for", "look for"], a: "to look for", k: "gérondif / infinitif" }
    ]},
    { id: "s", nom: "Speaking", consigne: "Répondez à voix haute à chaque question, comme à l'oral avec l’équipe Winners’. Parlez au moins 45 secondes par question.", items: [
      { q: "Tell me about an important experience you have had in your life. What have you learned from it?", fr: "Parlez d'une expérience importante de votre vie. Qu'en avez-vous appris ?", kw: [["i have", "i've", "have been", "have never", "have learned", "have learnt"], ["because"], ["experience", "life", "learned", "learnt"], ["since", "for", "ever", "never", "already"]], min: 45 },
      { q: "Should young people be allowed to use social media before the age of sixteen? Give your opinion and reasons.", fr: "Les jeunes devraient-ils utiliser les réseaux sociaux avant 16 ans ? Donnez votre avis et vos raisons.", kw: [["in my opinion", "i think", "i believe", "personally"], ["because", "since", "as"], ["however", "but", "on the other hand", "although"], ["should", "shouldn't"]], min: 45 },
      { q: "You are in a job interview. Describe your strengths and one thing you are working on.", fr: "Vous êtes en entretien d'embauche. Décrivez vos points forts et un point que vous améliorez.", kw: [["strength", "good at", "skilled"], ["experience", "worked", "job"], ["improve", "working on", "weakness"], ["team", "problem", "organised", "organized", "calm"]], min: 45 }
    ]}
  ]
},
m2: {
  titre: "Examen du mois 2", sous: "Unités 5 à 9 : technologie, environnement, récits, médias, apprentissage", duree: 45,
  sections: [
    { id: "v", nom: "Vocabulary", consigne: "Choisissez le bon mot.", items: [
      { q: "Many tasks are now done by ___ intelligence.", o: ["artificial", "artistic", "artful"], a: "artificial", k: "la technologie" },
      { q: "Recycling helps to reduce ___.", o: ["waste", "wasted", "wasting time"], a: "waste", k: "l'environnement" },
      { q: "Always check the ___ of a news story.", o: ["source", "sauce", "resource"], a: "source", k: "les médias" },
      { q: "Fake news can spread very ___ online.", o: ["quickly", "quick", "quickness"], a: "quickly", k: "les médias" },
      { q: "I learn best with diagrams: I'm a ___ learner.", o: ["visual", "vision", "visible"], a: "visual", k: "l'apprentissage" },
      { q: "Social media can be a double-___ sword.", o: ["edged", "sided", "faced"], a: "edged", k: "les expressions" },
      { q: "Climate ___ is a global problem.", o: ["change", "changing", "exchange"], a: "change", k: "l'environnement" },
      { q: "The ___ of the story was a young journalist.", o: ["main character", "main actor of", "head"], a: "main character", k: "les récits" },
      { q: "Suddenly, the lights went ___.", o: ["out", "off of", "away"], a: "out", k: "les récits" },
      { q: "The government ___ new measures yesterday.", o: ["announced", "advertised", "warned"], a: "announced", k: "les médias" }
    ]},
    { id: "r", nom: "Reading", consigne: "Lisez le texte, puis répondez aux questions.",
      texte: { titre: "The Village That Went Plastic-Free", paras: [
        "When the small village of Ashbury in Devon was named the first plastic-free community in the region, many people were surprised. Just three years earlier, its beaches had been covered in rubbish after every summer weekend.",
        "The project was started by a group of teenagers from the local school. They had watched a documentary about ocean pollution and decided that something had to be done. Their first step was simple: they asked local shops to stop giving out plastic bags. Within six months, all the shops had agreed.",
        "Today, reusable bottles are sold in every café, and a weekly beach clean-up is organised by volunteers. \"People told us we were too young to change anything,\" says Holly, one of the founders. \"We proved them wrong.\" The village is now visited by journalists from all over the country who want to understand how it was done."
      ]},
      items: [
        { q: "Ashbury was the first plastic-free community in the region.", o: ["True", "False"], a: "True" },
        { q: "What was the problem three years earlier?", o: ["There were no tourists.", "The beaches were covered in rubbish.", "The school was closed."], a: "The beaches were covered in rubbish." },
        { q: "Who started the project?", o: ["the mayor", "local teenagers", "journalists"], a: "local teenagers" },
        { q: "What gave them the idea?", o: ["a documentary", "a newspaper article", "a teacher's lesson"], a: "a documentary" },
        { q: "How long did it take for all the shops to agree?", o: ["six weeks", "six months", "three years"], a: "six months" },
        { q: "Why do journalists visit the village?", o: ["to go on holiday", "to understand how it was done", "to clean the beach"], a: "to understand how it was done" }
      ]},
    { id: "l", nom: "Listening", consigne: "Écoutez l'audio (vous pouvez l'écouter 2 fois), puis répondez.", audio: "cours/b1b2/audio/Unit07_Lesson1.mp3", script: "I was walking home from work one evening when I noticed someone waving at me from across the street. At first, I had no idea who it was — but as she got closer, I realised it was my old classmate from primary school, someone I hadn't seen in almost twenty years! We had been standing there talking for nearly ten minutes before we realised we were blocking the entire pavement. Meanwhile, it had started raining quite heavily, so we ran into a nearby café to continue catching up. It turned out she had moved back to the city just the week before, after living abroad for over a decade. We ended up talking for almost three hours — it felt like no time had passed at all.", ecoutes: 2,
      items: [
        { q: "When did the story happen?", o: ["one morning", "one evening", "one weekend"], a: "one evening" },
        { q: "Who was waving at the speaker?", o: ["a colleague", "an old classmate", "a neighbour"], a: "an old classmate" },
        { q: "How long had they not seen each other?", o: ["almost ten years", "almost twenty years", "almost two years"], a: "almost twenty years" },
        { q: "Why did they go into a café?", o: ["It started raining heavily.", "They were hungry.", "The pavement was closed."], a: "It started raining heavily." },
        { q: "Where had she been living?", o: ["in the countryside", "abroad", "in the same street"], a: "abroad" },
        { q: "How long did they talk for?", o: ["almost one hour", "almost three hours", "ten minutes"], a: "almost three hours" }
      ]},
    { id: "g", nom: "Grammar", consigne: "Choisissez ou écrivez la bonne forme.", items: [
      { q: "These phones ___ in China.", o: ["make", "are made", "are making"], a: "are made", k: "la voix passive" },
      { q: "The bridge ___ in 1890.", o: ["was built", "built", "has build"], a: "was built", k: "la voix passive" },
      { q: "The results ___ (announce) tomorrow. — Écrivez la forme passive au futur.", t: 1, a: ["will be announced"], k: "la voix passive" },
      { q: "She said she ___ tired.", o: ["is", "was", "be"], a: "was", k: "le discours indirect" },
      { q: "He told me that he ___ the film the day before.", o: ["saw", "had seen", "has seen"], a: "had seen", k: "le discours indirect" },
      { q: "I ___ dinner when the phone rang.", o: ["was cooking", "cooked", "have cooked"], a: "was cooking", k: "les temps du récit" },
      { q: "When we arrived, the film ___ already ___.", o: ["had / started", "has / started", "was / starting"], a: "had / started", k: "le past perfect" },
      { q: "The journalist ___ that the story was true.", o: ["claimed", "said me", "told"], a: "claimed", k: "les verbes rapporteurs" },
      { q: "That's the teacher ___ helped me.", o: ["who", "which", "whose"], a: "who", k: "les propositions relatives" },
      { q: "This is the book ___ (que) I told you about. — Écrivez le pronom relatif.", t: 1, a: ["that", "which"], k: "les propositions relatives" }
    ]},
    { id: "s", nom: "Speaking", consigne: "Répondez à voix haute à chaque question, comme à l'oral avec l’équipe Winners’. Parlez au moins 45 secondes par question.", items: [
      { q: "Tell me a story about something surprising that happened to you. What were you doing when it happened?", fr: "Racontez une histoire surprenante qui vous est arrivée. Que faisiez-vous quand c'est arrivé ?", kw: [["was", "were"], ["ing"], ["when", "suddenly", "while"], ["had", "then", "after", "finally"]], min: 45 },
      { q: "How is technology changing the way we live and work? Give examples.", fr: "Comment la technologie change-t-elle notre façon de vivre et de travailler ? Donnez des exemples.", kw: [["technology", "phone", "internet", "ai", "computer"], ["is used", "are used", "is done", "are done", "has been", "have been"], ["for example", "for instance", "like"], ["because", "so", "however"]], min: 45 },
      { q: "What can ordinary people do to protect the environment?", fr: "Que peuvent faire les gens ordinaires pour protéger l'environnement ?", kw: [["recycle", "recycling", "plastic", "waste"], ["should", "can", "could"], ["environment", "planet", "pollution"], ["because", "for example", "also"]], min: 45 }
    ]}
  ]
},
final: {
  titre: "Examen final", sous: "Tout le programme Intermediate English (B1-B2)", duree: 90, final: true,
  sections: [
    { id: "v", nom: "Vocabulary", consigne: "Choisissez le bon mot.", items: [
      { q: "I've known her ___ ten years.", o: ["for", "since", "during"], a: "for", k: "for / since" },
      { q: "Could you ___ me a favour?", o: ["do", "make", "give"], a: "do", k: "do / make" },
      { q: "We need to ___ a decision quickly.", o: ["make", "do", "take on"], a: "make", k: "do / make" },
      { q: "He was offered a ___ after only one year.", o: ["promotion", "promise", "prevention"], a: "promotion", k: "le travail" },
      { q: "The company's ___ grew by 20% last year.", o: ["revenue", "revenge", "review"], a: "revenue", k: "les affaires" },
      { q: "We finally ___ even after two difficult years.", o: ["broke", "made", "came"], a: "broke", k: "les affaires" },
      { q: "I get ___ well with my colleagues.", o: ["on", "in", "at"], a: "on", k: "les verbes à particule" },
      { q: "We ___ out of touch after university.", o: ["fell", "went", "ran"], a: "fell", k: "les verbes à particule" },
      { q: "Can you ___ after my cat this weekend?", o: ["look", "take", "care"], a: "look", k: "les verbes à particule" },
      { q: "This article is not ___: the facts are wrong.", o: ["reliable", "reliant", "relaxing"], a: "reliable", k: "les médias" },
      { q: "Wind and solar are ___ energies.", o: ["renewable", "renewed", "remarkable"], a: "renewable", k: "l'environnement" },
      { q: "A ___ is someone who travels to work every day.", o: ["commuter", "computer", "commander"], a: "commuter", k: "la vie quotidienne" },
      { q: "She has a very ___ personality: she loves meeting people.", o: ["outgoing", "outdoor", "outstanding of"], a: "outgoing", k: "la personnalité" },
      { q: "In ___, I'd like to thank everyone for coming.", o: ["conclusion", "conclude", "the end of"], a: "conclusion", k: "structurer un discours" },
      { q: "I'm ___ forward to hearing from you.", o: ["looking", "waiting", "seeing"], a: "looking", k: "les expressions formelles" }
    ]},
    { id: "r", nom: "Reading", consigne: "Lisez le texte, puis répondez aux questions.",
      texte: { titre: "Is Working From Home Here to Stay?", paras: [
        "Before 2020, only a small number of employees in the United Kingdom regularly worked from home. Today, millions of people split their week between the office and their living room. But is this new way of working really better?",
        "Supporters point out that remote workers save time and money because they no longer have to commute. A recent survey found that employees who work from home at least two days a week feel less stressed and are often more productive. Companies, too, can save money on office space.",
        "However, not everyone is convinced. Some managers believe that new employees learn more slowly when they cannot sit next to experienced colleagues. Others worry about loneliness: \"If I had known how isolated I would feel, I would never have asked to work from home full-time,\" admits Daniel, a 29-year-old designer from Leeds.",
        "Most experts agree that the future will be hybrid. \"By 2030, the traditional five-day office week will have become the exception rather than the rule,\" predicts one researcher. The challenge for companies will be to keep the advantages of both worlds."
      ]},
      items: [
        { q: "Before 2020, most UK employees worked from home regularly.", o: ["True", "False"], a: "False" },
        { q: "According to supporters, remote workers…", o: ["spend more on transport.", "save time and money.", "work longer hours."], a: "save time and money." },
        { q: "What did the survey find?", o: ["Remote workers are more stressed.", "Remote workers are often more productive.", "Remote workers earn more."], a: "Remote workers are often more productive." },
        { q: "Why are some managers worried?", o: ["New employees may learn more slowly.", "Offices are too expensive.", "Employees travel too much."], a: "New employees may learn more slowly." },
        { q: "How does Daniel feel about working from home full-time?", o: ["He loves it.", "He regrets it because he feels isolated.", "He has never tried it."], a: "He regrets it because he feels isolated." },
        { q: "Daniel works as a designer in Leeds.", o: ["True", "False"], a: "True" },
        { q: "What do most experts think about the future?", o: ["Everyone will work from home.", "Work will be hybrid.", "Offices will disappear completely."], a: "Work will be hybrid." },
        { q: "What does the researcher predict for 2030?", o: ["The five-day office week will be the exception.", "Remote work will be forbidden.", "Companies will close their offices."], a: "The five-day office week will be the exception." }
      ]},
    { id: "l", nom: "Listening", consigne: "Écoutez les deux audios (2 fois chacun maximum), puis répondez.", audios: [
        { audio: "cours/b1b2/audio/Unit05_Lesson1.mp3", script: "AI has changed the way my company operates quite a lot, actually. A lot of our customer service is now handled by chatbots — they were introduced about two years ago, and the system has been improved constantly since then. Some customers mind talking to a machine at first, but the technology has become so advanced that many don't even realise they're not speaking to a human. Complex issues are still passed on to real staff, though. Am I worried AI will eventually replace human jobs entirely? Not really — I think some roles will definitely be automated, but new jobs are also being created, since someone still has to design, manage, and improve these systems.", titre: "Audio 1 : AI at work", items: [
          { q: "What now handles a lot of the customer service?", o: ["chatbots", "students", "call centres abroad"], a: "chatbots" },
          { q: "When was the system introduced?", o: ["about two months ago", "about two years ago", "last week"], a: "about two years ago" },
          { q: "What happens with complex issues?", o: ["They are ignored.", "They are passed on to real staff.", "Customers must email."], a: "They are passed on to real staff." },
          { q: "What does the speaker think about AI and jobs?", o: ["All jobs will disappear.", "Some roles will be automated, but new jobs are created.", "AI will never change anything."], a: "Some roles will be automated, but new jobs are created." }
        ]},
        { audio: "cours/b1b2/audio/Unit11_Lesson1.mp3", script: "An investor recently asked me about my plans for the next twelve months. By the end of the year, we'll have launched our product in two new markets — we're currently finalising the budget for that expansion. Realistically, we probably won't break even until early next year, but revenue is growing steadily, so we're confident about the direction. As for funding, we will be negotiating with a few potential investors next month. We're hoping to secure enough to cover expenses for at least another year without relying entirely on revenue.", titre: "Audio 2 : Plans for the future", items: [
          { q: "Who asked the speaker about the plans?", o: ["a journalist", "an investor", "a customer"], a: "an investor" },
          { q: "In how many new markets will they launch the product?", o: ["one", "two", "three"], a: "two" },
          { q: "When do they expect to break even?", o: ["this month", "early next year", "in five years"], a: "early next year" },
          { q: "What will they do next month?", o: ["negotiate with potential investors", "close the company", "hire new staff"], a: "negotiate with potential investors" }
        ]}
      ], ecoutes: 2 },
    { id: "g", nom: "Grammar", consigne: "Choisissez ou écrivez la bonne forme.", items: [
      { q: "I ___ my keys. I can't find them anywhere.", o: ["lost", "have lost", "had lost"], a: "have lost", k: "le present perfect" },
      { q: "This is ___ restaurant in town.", o: ["the better", "the best", "the most good"], a: "the best", k: "les superlatifs" },
      { q: "You ___ smoke in the hospital. It's forbidden.", o: ["mustn't", "don't have to", "shouldn't to"], a: "mustn't", k: "les modaux d'obligation" },
      { q: "If you study hard, you ___ the exam.", o: ["pass", "will pass", "would pass"], a: "will pass", k: "le first conditional" },
      { q: "I'm looking forward to ___ you.", o: ["see", "seeing", "to see"], a: "seeing", k: "gérondif / infinitif" },
      { q: "The letters ___ every morning. (deliver, présent passif)", o: ["deliver", "are delivered", "delivered"], a: "are delivered", k: "la voix passive" },
      { q: "She asked me where I ___.", o: ["lived", "do live", "did live"], a: "lived", k: "le discours indirect" },
      { q: "While I ___ (walk) home, I met an old friend. — Écrivez le verbe.", t: 1, a: ["was walking"], k: "le past continuous" },
      { q: "By the time we arrived, they ___ .", o: ["left", "had left", "have left"], a: "had left", k: "le past perfect" },
      { q: "He ___ to have stolen the money.", o: ["denied", "is said", "said"], a: "is said", k: "les structures de reporting" },
      { q: "The man ___ car was stolen called the police.", o: ["who", "whose", "which"], a: "whose", k: "les propositions relatives" },
      { q: "We need to ___ this problem before Friday.", o: ["sort out", "sort", "sort up"], a: "sort out", k: "les verbes à particule" },
      { q: "This time next year, I ___ in Canada.", o: ["will be working", "am working", "work"], a: "will be working", k: "les formes du futur" },
      { q: "If I had known, I ___ you.", o: ["would tell", "would have told", "will tell"], a: "would have told", k: "le third conditional" },
      { q: "If she ___ (leave) earlier, she wouldn't have missed the train. — Écrivez le verbe.", t: 1, a: ["had left"], k: "le third conditional" }
    ]},
    { id: "s", nom: "Speaking", consigne: "Répondez à voix haute à chaque question, comme à l'oral avec l’équipe Winners’. Parlez au moins 60 secondes par question.", items: [
      { q: "Introduce yourself and describe how your English has improved during this programme.", fr: "Présentez-vous et décrivez les progrès de votre anglais pendant ce programme.", kw: [["i have", "i've", "have improved", "have learned", "have learnt"], ["since", "for", "now", "before"], ["better", "more", "confident", "easier"], ["because", "thanks to"]], min: 60 },
      { q: "Is working from home a good thing? Give your opinion, with arguments for and against.", fr: "Le télétravail est-il une bonne chose ? Donnez votre avis, avec des arguments pour et contre.", kw: [["in my opinion", "i think", "i believe", "personally"], ["on the one hand", "on the other hand", "however", "although", "but"], ["because", "since", "as a result"], ["home", "office", "work"]], min: 60 },
      { q: "Tell me about a decision you regret, or a mistake you made. What would you have done differently?", fr: "Parlez d'une décision que vous regrettez ou d'une erreur. Qu'auriez-vous fait autrement ?", kw: [["if i had", "if i'd"], ["would have", "wouldn't have", "could have", "should have"], ["regret", "mistake", "decision"], ["when", "because", "then"]], min: 60 },
      { q: "What are your plans for the next five years?", fr: "Quels sont vos projets pour les cinq prochaines années ?", kw: [["will", "going to", "i'll", "planning", "hope"], ["by", "will have"], ["next", "years", "future"], ["because", "so that", "in order to"]], min: 60 }
    ]}
  ]
}
};
