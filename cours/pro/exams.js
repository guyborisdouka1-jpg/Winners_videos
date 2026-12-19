/* Examens du programme Professional English : mois 1, mois 2, examen final. */
window.EXAMS = window.EXAMS || {};
window.EXAMS.pro = {
m1: {
  titre: "Examen du mois 1", sous: "Unités 1 à 4 : se présenter au travail, CV, entretien, emails", duree: 45,
  sections: [
    { id: "v", nom: "Vocabulary", consigne: "Choisissez le bon mot.", items: [
      { q: "Our company is ___ in Denver.", o: ["based", "base", "basing"], a: "based", k: "présenter son entreprise" },
      { q: "I'm ___ of customer accounts.", o: ["in charge", "responsible", "the head"], a: "in charge", k: "présenter son poste" },
      { q: "We have about eighty people on our ___.", o: ["staff", "stuff", "stock"], a: "staff", k: "présenter son entreprise" },
      { q: "Please find my CV ___.", o: ["attached", "joined", "included in"], a: "attached", k: "les emails" },
      { q: "A ___ letter explains why you want the job.", o: ["cover", "covering of", "motivation of"], a: "cover", k: "la candidature" },
      { q: "Thank you for your ___ email.", o: ["quick", "fastly", "rapidly"], a: "quick", k: "les emails" },
      { q: "I look forward to ___ from you.", o: ["hearing", "hear", "listen"], a: "hearing", k: "les emails" },
      { q: "In an interview: « What are your main ___? »", o: ["strengths", "forces", "powers"], a: "strengths", k: "l'entretien" },
      { q: "I'm sorry for the ___ in my reply.", o: ["delay", "retard", "late"], a: "delay", k: "s'excuser par écrit" },
      { q: "Just a friendly ___: the report is due on Friday.", o: ["reminder", "remember", "souvenir"], a: "reminder", k: "les relances" }
    ]},
    { id: "r", nom: "Reading", consigne: "Lisez l'email, puis répondez aux questions.",
      texte: { titre: "Email: Application for the Sales Assistant position", paras: [
        "Dear Ms Taylor,",
        "I am writing to apply for the position of Sales Assistant advertised on your website. I have three years of experience in customer service, and I believe I would be a strong addition to your team.",
        "In my current job at Bright Office Ltd, I deal with around forty customers a day, by phone and by email. Last year, I helped our team increase sales by fifteen percent, and I was named Employee of the Month twice. I am also able to use Excel and our customer database confidently.",
        "I am available for an interview from next Monday. Please find my CV attached. I look forward to hearing from you.",
        "Yours sincerely,",
        "Oliver Grant"
      ]},
      items: [
        { q: "Oliver is applying for a Sales Assistant position.", o: ["True", "False"], a: "True" },
        { q: "Where did he see the job advert?", o: ["in a newspaper", "on the company website", "on the radio"], a: "on the company website" },
        { q: "How much experience does he have in customer service?", o: ["one year", "three years", "fifteen years"], a: "three years" },
        { q: "How many customers does he deal with every day?", o: ["about fourteen", "about forty", "about four hundred"], a: "about forty" },
        { q: "What happened last year?", o: ["He changed jobs.", "His team increased sales by 15%.", "He lost a customer."], a: "His team increased sales by 15%." },
        { q: "When can he come to an interview?", o: ["today", "from next Monday", "next month"], a: "from next Monday" }
      ]},
    { id: "l", nom: "Listening", consigne: "Écoutez l'audio (vous pouvez l'écouter 2 fois), puis répondez.", audio: "cours/pro/audio/Unit01_Lesson2.mp3", script: "Thanks for having me on the show. My name is Mark Davidson, and I'm the founder of Greenleaf Office Supplies. People often ask me, what does your company do? Well, we sell eco-friendly office products, like recycled paper, notebooks and desk furniture. Our company is based in Denver, Colorado, and we also have a small warehouse near Chicago. How long have we been in business? Twelve years now. I started the company in my garage with just two employees. Today, we have about eighty people on our staff. Who are our customers? Mostly small and medium-sized businesses, but also schools and local government offices. Our best-selling product is a recycled notebook. We sell around ten thousand every month. And what makes us different? I think it's our customer service. When a client calls, a real person answers the phone. That's very important to us.", ecoutes: 2,
      items: [
        { q: "What is Mark Davidson's position?", o: ["the founder", "a sales assistant", "a customer"], a: "the founder" },
        { q: "What does the company sell?", o: ["computers", "eco-friendly office products", "food"], a: "eco-friendly office products" },
        { q: "Where is the company based?", o: ["Chicago", "Denver", "New York"], a: "Denver" },
        { q: "How long has the company been in business?", o: ["two years", "twelve years", "twenty years"], a: "twelve years" },
        { q: "What is their best-selling product?", o: ["a recycled notebook", "a desk", "a printer"], a: "a recycled notebook" },
        { q: "What makes the company different, according to Mark?", o: ["low prices", "its customer service", "fast delivery"], a: "its customer service" }
      ]},
    { id: "g", nom: "Grammar", consigne: "Choisissez ou écrivez la bonne forme.", items: [
      { q: "I usually ___ reports on Mondays.", o: ["write", "am writing", "writes"], a: "write", k: "présent simple / continu" },
      { q: "This week, I ___ on a new project.", o: ["work", "am working", "works"], a: "am working", k: "présent simple / continu" },
      { q: "What ___ your manager do?", o: ["do", "does", "is"], a: "does", k: "poser des questions" },
      { q: "Where ___ you based?", o: ["do", "are", "does"], a: "are", k: "poser des questions" },
      { q: "Last year, I ___ (manage) a team of five people. — Écrivez le verbe.", t: 1, a: ["managed"], k: "le past simple" },
      { q: "I ___ in this company for three years.", o: ["work", "have worked", "worked"], a: "have worked", k: "le present perfect" },
      { q: "I ___ speak three languages.", o: ["can", "am able", "could to"], a: "can", k: "can / could / be able to" },
      { q: "___ you send me the file, please?", o: ["Could", "Must", "Shall to"], a: "Could", k: "les demandes polies" },
      { q: "I would be grateful ___ you could reply by Friday.", o: ["if", "that", "when"], a: "if", k: "les demandes polies" },
      { q: "The meeting was cancelled. ___, we will meet next week.", o: ["However", "Because", "Although"], a: "However", k: "les mots de liaison" }
    ]},
    { id: "s", nom: "Speaking", consigne: "Répondez à voix haute à chaque question, comme en entretien avec l’équipe Winners’. Parlez au moins 45 secondes par question.", items: [
      { q: "Introduce yourself professionally: your name, your job, your company and your main tasks.", fr: "Présentez-vous professionnellement : nom, poste, entreprise et principales tâches.", kw: [["my name", "i am", "i'm"], ["i work", "work for", "work as", "i'm a", "i am a"], ["company", "based", "business"], ["in charge", "responsible", "i deal", "i manage", "my job"]], min: 45 },
      { q: "Tell me about your professional experience and one achievement you are proud of.", fr: "Parlez de votre expérience professionnelle et d'une réussite dont vous êtes fier.", kw: [["i have worked", "i've worked", "experience", "years"], ["managed", "helped", "increased", "organised", "organized", "led"], ["proud", "achievement", "success"], ["last year", "in 20", "when"]], min: 45 },
      { q: "What are your strengths, and why should we hire you?", fr: "Quels sont vos points forts, et pourquoi devrions-nous vous recruter ?", kw: [["strength", "good at", "skills"], ["can", "able to"], ["because", "since"], ["team", "organised", "organized", "reliable", "hard-working", "customer"]], min: 45 }
    ]}
  ]
},
m2: {
  titre: "Examen du mois 2", sous: "Unités 5 à 9 : téléphone, réunions, service client, chiffres, présentations", duree: 45,
  sections: [
    { id: "v", nom: "Vocabulary", consigne: "Choisissez le bon mot.", items: [
      { q: "Could I ___ a message for him?", o: ["leave", "let", "live"], a: "leave", k: "le téléphone" },
      { q: "Can you ___ on, please? I'll put you through.", o: ["hold", "keep", "stay"], a: "hold", k: "le téléphone" },
      { q: "Sorry, you're ___ up. I can't hear you well.", o: ["breaking", "cutting", "falling"], a: "breaking", k: "les réunions en ligne" },
      { q: "Let's move on to the next item on the ___.", o: ["agenda", "diary", "calendar of"], a: "agenda", k: "les réunions" },
      { q: "I'm afraid I ___ with you on that point.", o: ["disagree", "don't agreed", "am not agree"], a: "disagree", k: "donner son avis" },
      { q: "The customer made a ___ about the late delivery.", o: ["complaint", "complain", "claim of"], a: "complaint", k: "le service client" },
      { q: "We ___ for the inconvenience.", o: ["apologise", "excuse", "sorry"], a: "apologise", k: "le service client" },
      { q: "Sales went ___ by 10% in March.", o: ["up", "on", "over"], a: "up", k: "décrire une évolution" },
      { q: "There was a sharp ___ in prices.", o: ["rise", "raise up", "rising of"], a: "rise", k: "décrire une évolution" },
      { q: "If you look at this ___, you can see the results.", o: ["slide", "slice", "slip"], a: "slide", k: "les présentations" }
    ]},
    { id: "r", nom: "Reading", consigne: "Lisez le texte, puis répondez aux questions.",
      texte: { titre: "Monthly Report: Westfield Coffee Shops", paras: [
        "In April, total sales reached £84,000, an increase of 12% compared with March. The best results came from our new shop in Bristol, which opened at the beginning of the month and sold more than 9,000 drinks in its first three weeks.",
        "However, our shop in Bath had a difficult month. Sales fell by 5% because of road works outside the shop, which made access difficult for customers. The works will finish at the end of May, so we expect sales to recover in June.",
        "Customer satisfaction remained high at 91%, but we received several complaints about waiting times at lunchtime. To solve this problem, we have decided to hire two part-time employees for the busiest hours, starting next week."
      ]},
      items: [
        { q: "Total sales in April were higher than in March.", o: ["True", "False"], a: "True" },
        { q: "By how much did sales increase?", o: ["5%", "12%", "91%"], a: "12%" },
        { q: "Which shop had the best results?", o: ["Bath", "Bristol", "London"], a: "Bristol" },
        { q: "Why did sales fall in Bath?", o: ["because of road works", "because of bad weather", "because the shop closed"], a: "because of road works" },
        { q: "What did customers complain about?", o: ["the prices", "waiting times at lunchtime", "the quality of the coffee"], a: "waiting times at lunchtime" },
        { q: "What has the company decided to do?", o: ["close the Bath shop", "hire two part-time employees", "raise prices"], a: "hire two part-time employees" }
      ]},
    { id: "l", nom: "Listening", consigne: "Écoutez l'audio (vous pouvez l'écouter 2 fois), puis répondez.", audio: "cours/pro/audio/Unit07_Lesson1.mp3", script: "Hello, this is Jennifer Clark from Oakridge Dental Clinic in Denver. I'm calling about our order number four five seven two. We ordered fifty boxes of gloves, size medium, on March third. The parcel arrived yesterday, but unfortunately, you have sent us the wrong size. All the boxes are size large. We have already opened two boxes, and the gloves are too big for my staff. This is the second time this has happened this year, and I'm not very happy about it. We need the medium gloves by Friday at the latest, because we have a lot of patients next week. Could someone call me back today, please? My number is three zero three, five five five, two one eight four. I have also sent you an email with photos of the boxes. Please tell me how you are going to fix this. Thank you.", ecoutes: 2,
      items: [
        { q: "Where does Jennifer Clark work?", o: ["in a hotel", "in a dental clinic", "in a school"], a: "in a dental clinic" },
        { q: "What did they order?", o: ["fifty boxes of gloves", "fifteen boxes of masks", "fifty chairs"], a: "fifty boxes of gloves" },
        { q: "What is the problem?", o: ["The parcel is late.", "They received the wrong size.", "The price is wrong."], a: "They received the wrong size." },
        { q: "Is this the first time this has happened?", o: ["Yes.", "No, it's the second time this year.", "No, it happens every week."], a: "No, it's the second time this year." },
        { q: "When does she need the medium gloves?", o: ["by Friday at the latest", "next month", "tomorrow morning"], a: "by Friday at the latest" },
        { q: "What has she also sent?", o: ["a cheque", "an email with photos", "the gloves back"], a: "an email with photos" }
      ]},
    { id: "g", nom: "Grammar", consigne: "Choisissez ou écrivez la bonne forme.", items: [
      { q: "— The phone is ringing. — OK, I ___ answer it.", o: ["will", "am going", "answer"], a: "will", k: "« will » pour décider sur le moment" },
      { q: "You ___ wear a tie: it's not required.", o: ["mustn't", "don't have to", "have to"], a: "don't have to", k: "must / have to / don't have to" },
      { q: "All employees ___ wear their badge. It's the rule.", o: ["must", "should to", "can"], a: "must", k: "must / have to / don't have to" },
      { q: "This option is ___ than the other one. (cheap)", o: ["cheaper", "more cheap", "cheapest"], a: "cheaper", k: "les comparatifs" },
      { q: "It's the ___ solution for our team. (good)", o: ["better", "best", "goodest"], a: "best", k: "les superlatifs" },
      { q: "We ___ (receive) your complaint yesterday. — Écrivez le verbe.", t: 1, a: ["received"], k: "past simple / present perfect" },
      { q: "I'm sorry, the parcel ___ arrived yet.", o: ["didn't", "hasn't", "wasn't"], a: "hasn't", k: "past simple / present perfect" },
      { q: "Sales ___ steadily since January.", o: ["increased", "have increased", "increase"], a: "have increased", k: "décrire une évolution" },
      { q: "There was a ___ fall in profits. (adjectif de « sharply »)", o: ["sharp", "sharply", "sharpen"], a: "sharp", k: "décrire une évolution" },
      { q: "___, I'd like to talk about our results.", o: ["First of all", "At first of", "Firstly of all"], a: "First of all", k: "structurer une présentation" }
    ]},
    { id: "s", nom: "Speaking", consigne: "Répondez à voix haute à chaque situation, comme au travail. Parlez au moins 45 secondes par situation.", items: [
      { q: "Leave a phone message for a client: say who you are, why you are calling, and ask them to call you back.", fr: "Laissez un message téléphonique à un client : qui vous êtes, pourquoi vous appelez, et demandez-lui de rappeler.", kw: [["this is", "it's", "my name"], ["calling about", "i'm calling", "i am calling"], ["call me back", "call back", "get back to me"], ["number", "thank you", "thanks"]], min: 45 },
      { q: "A customer is angry because their order arrived late. Apologise and propose a solution.", fr: "Un client est mécontent car sa commande est arrivée en retard. Excusez-vous et proposez une solution.", kw: [["sorry", "apologise", "apologize"], ["will", "i'll", "we'll"], ["delivery", "order", "refund", "discount", "replace"], ["understand", "inconvenience", "problem"]], min: 45 },
      { q: "Present the results of your team or company last month, with numbers.", fr: "Présentez les résultats de votre équipe ou de votre entreprise le mois dernier, avec des chiffres.", kw: [["increase", "increased", "rise", "rose", "went up"], ["decrease", "decreased", "fell", "fall", "went down"], ["percent", "per cent", "thousand", "million"], ["first", "then", "finally", "to sum up"]], min: 45 }
    ]}
  ]
},
final: {
  titre: "Examen final", sous: "Tout le programme Professional English", duree: 90, final: true,
  sections: [
    { id: "v", nom: "Vocabulary", consigne: "Choisissez le bon mot.", items: [
      { q: "She ___ the company in 2015.", o: ["founded", "found", "funded"], a: "founded", k: "présenter son entreprise" },
      { q: "We have a ___ in Chicago where we keep our stock.", o: ["warehouse", "wardrobe", "workshop of"], a: "warehouse", k: "présenter son entreprise" },
      { q: "I'm applying for the ___ of Marketing Assistant.", o: ["position", "place of", "post office"], a: "position", k: "la candidature" },
      { q: "Could you ___ me the report by email?", o: ["send", "sent", "say"], a: "send", k: "les emails" },
      { q: "I'll ___ you through to my colleague in sales.", o: ["put", "pass", "give"], a: "put", k: "le téléphone" },
      { q: "Can everyone see my ___? (partager l'écran)", o: ["screen", "scream", "screening"], a: "screen", k: "les réunions en ligne" },
      { q: "We need to ___ a decision before Friday.", o: ["make", "do", "take on"], a: "make", k: "les réunions" },
      { q: "We offer a 10% ___ for large orders.", o: ["discount", "discourse", "deduction of"], a: "discount", k: "la négociation" },
      { q: "That's our best offer. We can't go any ___.", o: ["lower", "less", "down"], a: "lower", k: "la négociation" },
      { q: "Profits ___ by 8% last quarter.", o: ["rose", "raised", "rised"], a: "rose", k: "décrire une évolution" },
      { q: "At my ___ review, I'll ask for a promotion.", o: ["performance", "performing", "perform"], a: "performance", k: "évolution de carrière" },
      { q: "I'm going on a business ___ to Dublin next week.", o: ["trip", "travel", "journey of"], a: "trip", k: "les voyages d'affaires" },
      { q: "Thank you for your ___. (pour avoir patienté)", o: ["patience", "patient", "patiently"], a: "patience", k: "le service client" },
      { q: "Please ___ the form and send it back.", o: ["fill in", "fill on", "full in"], a: "fill in", k: "l'administratif" },
      { q: "The ___ for the project is next Monday.", o: ["deadline", "dead end", "headline"], a: "deadline", k: "l'organisation" }
    ]},
    { id: "r", nom: "Reading", consigne: "Lisez l'email, puis répondez aux questions.",
      texte: { titre: "Email: Your visit to our Dublin office", paras: [
        "Dear Mr Harris,",
        "Thank you for confirming your visit to our Dublin office. We are delighted that you will be joining us next week.",
        "As agreed, you are arriving on Tuesday at 9:40 a.m. on flight EI153. Our driver, Liam, will meet you at the airport and take you directly to the office. On Tuesday afternoon, you are meeting our Head of Sales, Claire Walsh, to discuss the new contract. If we agree on the main points, we will sign the contract on Wednesday morning.",
        "We have booked a room for you at the Riverside Hotel for two nights. Please note that breakfast is included, but dinner is not. On Wednesday evening, our team would like to invite you to dinner at a restaurant near the hotel.",
        "Could you let us know if you have any special dietary requirements? Should you need anything else, please do not hesitate to contact me.",
        "Kind regards,",
        "Sophie Kelly, Office Manager"
      ]},
      items: [
        { q: "Mr Harris is visiting the Dublin office.", o: ["True", "False"], a: "True" },
        { q: "What time does his flight arrive?", o: ["9:14 a.m.", "9:40 a.m.", "4:09 p.m."], a: "9:40 a.m." },
        { q: "Who will meet him at the airport?", o: ["Claire Walsh", "the driver, Liam", "Sophie Kelly"], a: "the driver, Liam" },
        { q: "What is the Tuesday afternoon meeting about?", o: ["a new contract", "a job interview", "a complaint"], a: "a new contract" },
        { q: "When will they sign the contract if they agree?", o: ["on Tuesday evening", "on Wednesday morning", "next month"], a: "on Wednesday morning" },
        { q: "Dinner is included at the hotel.", o: ["True", "False"], a: "False" },
        { q: "What is planned for Wednesday evening?", o: ["a dinner with the team", "a flight home", "a presentation"], a: "a dinner with the team" },
        { q: "What does Sophie ask him to tell her?", o: ["his phone number", "any special dietary requirements", "his flight number"], a: "any special dietary requirements" }
      ]},
    { id: "l", nom: "Listening", consigne: "Écoutez les deux audios (2 fois chacun maximum), puis répondez.", audios: [
        { audio: "cours/pro/audio/Unit05_Lesson1.mp3", script: "Hello Emma, it's Simon Hughes from the London office. It's Tuesday morning, about ten fifteen. I'm calling about the meeting with Bradford Foods next week. The client wants to move it from Thursday to Friday morning, and I need to know if that's OK for you. Could you call me back today, please? My number is oh two oh, seven nine four six, three one eight two. I'll say that again: oh two oh, seven nine four six, three one eight two. I'm in the office until half past five. If I'm not at my desk, just leave a message with Kate on reception, and I'll call you back first thing tomorrow. Also, I'll send you the new agenda by email this afternoon, so please have a quick look at it. Thanks a lot, Emma. Speak to you soon. Bye for now.", titre: "Audio 1 : A phone message", items: [
          { q: "Who is calling?", o: ["Simon Hughes", "Emma", "Kate"], a: "Simon Hughes" },
          { q: "What does the client want to do?", o: ["cancel the meeting", "move the meeting from Thursday to Friday", "move the meeting to Monday"], a: "move the meeting from Thursday to Friday" },
          { q: "Until what time is Simon in the office?", o: ["half past five", "five o'clock", "half past six"], a: "half past five" },
          { q: "What will he send this afternoon?", o: ["the contract", "the new agenda", "the invoice"], a: "the new agenda" }
        ]},
        { audio: "cours/pro/audio/Unit10_Lesson1.mp3", script: "Hi Karen, this is Mike Sullivan from Northfield Office Supplies in Chicago. I'm calling about your order for printer paper and toner. I've looked at your request, and I have a good offer for you. If you order five hundred boxes of paper, we will give you a ten percent discount. If you sign a one-year contract, we'll also deliver for free every month. I know price is important for you, so I'm happy to be flexible. If you pay within thirty days, I can add another two percent. Unfortunately, we can't go lower than that. If you need the paper before the fifteenth, please let me know by Friday. Otherwise, we won't have enough stock. Could you call me back on five five five, two three four, eight nine seven zero? I'm in the office until five p.m. I look forward to working with you. Thanks, Karen. Bye.", titre: "Audio 2 : A negotiation", items: [
          { q: "What is the order for?", o: ["printer paper and toner", "computers", "office chairs"], a: "printer paper and toner" },
          { q: "What discount do they get for 500 boxes?", o: ["5%", "10%", "15%"], a: "10%" },
          { q: "What do they get with a one-year contract?", o: ["free delivery every month", "a free printer", "a lower price"], a: "free delivery every month" },
          { q: "What happens if they pay within thirty days?", o: ["another 2% discount", "free toner", "nothing"], a: "another 2% discount" }
        ]}
      ], ecoutes: 2 },
    { id: "g", nom: "Grammar", consigne: "Choisissez ou écrivez la bonne forme.", items: [
      { q: "At the moment, I ___ a report for my manager.", o: ["write", "am writing", "wrote"], a: "am writing", k: "présent simple / continu" },
      { q: "How long ___ you worked here?", o: ["do", "have", "are"], a: "have", k: "le present perfect" },
      { q: "In 2019, I ___ (join) the company. — Écrivez le verbe.", t: 1, a: ["joined"], k: "le past simple" },
      { q: "I was ___ to finish the project on time.", o: ["able", "can", "could"], a: "able", k: "can / could / be able to" },
      { q: "Would you ___ sending me the invoice?", o: ["mind", "like", "please"], a: "mind", k: "les demandes polies" },
      { q: "The price is high. ___, the quality is excellent.", o: ["However", "Because", "So"], a: "However", k: "les mots de liaison" },
      { q: "— We have no milk. — Oh, I ___ buy some on my way home.", o: ["will", "am going", "buying"], a: "will", k: "« will » pour décider sur le moment" },
      { q: "You ___ be late for a job interview.", o: ["shouldn't", "don't have to", "needn't to"], a: "shouldn't", k: "les modaux" },
      { q: "This supplier is ___ reliable than the other one.", o: ["more", "most", "much"], a: "more", k: "les comparatifs" },
      { q: "I'm sorry, the delivery ___ yet.", o: ["didn't arrive", "hasn't arrived", "doesn't arrive"], a: "hasn't arrived", k: "past simple / present perfect" },
      { q: "Sales ___ (fall) by 3% last month. — Écrivez le verbe.", t: 1, a: ["fell"], k: "décrire une évolution" },
      { q: "If you order today, we ___ deliver tomorrow.", o: ["will", "would", "are"], a: "will", k: "le first conditional" },
      { q: "I would like ___ a team in the future.", o: ["to manage", "managing", "manage"], a: "to manage", k: "parler de ses objectifs" },
      { q: "I ___ Claire on Tuesday at 3 p.m. (rendez-vous prévu)", o: ["meet", "am meeting", "will meeting"], a: "am meeting", k: "le present continuous pour le futur" },
      { q: "Could you tell me what time the meeting ___?", o: ["starts", "does start", "start"], a: "starts", k: "les questions indirectes" }
    ]},
    { id: "s", nom: "Speaking", consigne: "Répondez à voix haute à chaque situation, comme en entretien ou au travail avec l’équipe Winners’. Parlez au moins 60 secondes par situation.", items: [
      { q: "Job interview: introduce yourself, your experience and your biggest achievement.", fr: "Entretien d'embauche : présentez-vous, votre expérience et votre plus grande réussite.", kw: [["my name", "i am", "i'm"], ["i have worked", "i've worked", "experience", "years"], ["managed", "increased", "helped", "led", "organised", "organized"], ["proud", "achievement", "result"]], min: 60 },
      { q: "A client wants a lower price. Negotiate: make an offer with conditions.", fr: "Un client veut un prix plus bas. Négociez : faites une offre avec des conditions.", kw: [["if you", "if we"], ["will", "we'll", "i'll"], ["discount", "price", "percent", "per cent"], ["can't", "cannot", "best offer", "flexible"]], min: 60 },
      { q: "Present a project or a product to your colleagues: introduction, main points and conclusion.", fr: "Présentez un projet ou un produit à vos collègues : introduction, points principaux, conclusion.", kw: [["today", "i'd like to", "i would like to"], ["first", "firstly", "secondly", "next", "then"], ["finally", "to sum up", "in conclusion"], ["questions", "thank you"]], min: 60 },
      { q: "Your manager asks about your goals for the next two years. What are they?", fr: "Votre manager vous demande vos objectifs pour les deux prochaines années. Quels sont-ils ?", kw: [["would like to", "want to", "hope to", "plan to"], ["going to", "will"], ["promotion", "team", "skills", "training", "responsibility", "responsibilities"], ["because", "so that", "in order to"]], min: 60 }
    ]}
  ]
}
};
