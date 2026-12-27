# Each item: slug, date, title, subtitle, emoji, pages: list of html blocks (2 pages)
exec(open('data.py').read())
def table(rows, cols=3, start=1):
    h='<table>'
    for k,r in enumerate(rows):
        if cols==3: en,pr,fr=r; h+=f'<tr><td class="n">{start+k}</td><td><b>{en}</b><span class="pr">🔊 {pr}</span></td><td class="fr">{fr}</td></tr>'
    return h+'</table>'
pick={0:[0,1,2,3,7],2:[0,1,2,4,8],3:[0,1,4,6,9],6:[0,4,6,7,9],9:[1,4,6,9,2]}
S=[(T[i][0],[T[i][1][j] for j in js]) for i,js in pick.items()]
p1='';p2='';n=1
for k,(t,rows) in enumerate(S):
    blk=f'<h2>{t}</h2>'+table(rows,start=n); n+=len(rows)
    if k<3: p1+=blk
    else: p2+=blk
D=[]
D.append(dict(slug='25-phrases-quotidien',date='2026-11-04',title="25 phrases d'anglais",sub="pour parler au quotidien",emoji='🗣️',
 tip="Lis chaque phrase 3 fois à voix haute en suivant la prononciation en rouge, puis cache l'anglais et retrouve-le à partir du français.",
 p1=p1,p2=p2))
err=[("I have 25 years.","I am 25 (years old).","En anglais, on « est » son âge : verbe <i>to be</i>."),
("I am agree.","I agree.","<i>Agree</i> est déjà un verbe : pas de <i>am</i>."),
("He don't like coffee.","He doesn't like coffee.","Avec he / she / it : <i>doesn't</i>."),
("I am here since Monday.","I have been here since Monday.","Une action qui dure jusqu'à maintenant : <i>have been</i>."),
("Can you explain me?","Can you explain it to me?","On explique <i>quelque chose</i> <b>à</b> quelqu'un."),
("I'm going to the home.","I'm going home.","Pas de <i>to the</i> devant <i>home</i>."),
("She is more tall than me.","She is taller than me.","Adjectif court : on ajoute <i>-er</i>."),
("Informations / advices","Information / advice","Ces mots n'ont pas de pluriel en anglais."),
("I didn't went.","I didn't go.","Après <i>didn't</i>, le verbe reste à la base."),
("Actually, I live in Leeds. (= en ce moment)","Currently, I live in Leeds.","<i>Actually</i> = en réalité ; <i>currently</i> = actuellement."),]
def errt(rows,s):
    h='<table class="err">'
    for k,(w,r,e) in enumerate(rows): h+=f'<tr><td class="n">{s+k}</td><td><span class="bad">❌ {w}</span><span class="good">✅ {r}</span><span class="ex">{e}</span></td></tr>'
    return h+'</table>'
D.append(dict(slug='10-erreurs-francophones',date='2026-11-05',title="Les 10 erreurs",sub="que font tous les francophones en anglais",emoji='❌',
 tip="Ces erreurs viennent du français « traduit mot à mot ». Lis la bonne version à voix haute 3 fois pour remplacer la mauvaise habitude.",
 p1=errt(err[:5],1),p2=errt(err[5:],6)))
voc=[("🖥️","computer","keum-pyou-teur","ordinateur"),("📧","email","î-méïl","courriel"),("📅","meeting","mî-ting","réunion"),("📞","call","kôl","appel"),("📝","report","ri-port","rapport"),("👔","manager","mè-ni-djeur","responsable"),("🤝","colleague","ko-lîg","collègue"),("💼","job","djob","emploi"),("🏢","office","o-fiss","bureau"),("⏰","deadline","dèd-laïn","date limite"),
("📊","project","pro-djèkt","projet"),("💰","salary","sè-la-ri","salaire"),("🧾","invoice","in-voïss","facture"),("📦","delivery","di-li-veu-ri","livraison"),("🛒","customer","keuss-to-meur","client"),("📈","sales","séïlz","ventes"),("🖨️","printer","prin-teur","imprimante"),("📁","file","faïl","dossier / fichier"),("✍️","to sign","tou saïn","signer"),("🗓️","schedule","skè-djoul","emploi du temps"),
("☕","break","bréïk","pause"),("🏖️","holiday","ho-li-déï","congé"),("🤒","sick leave","sik lîv","arrêt maladie"),("📋","task","tâsk","tâche"),("🎯","goal","gol","objectif"),("🧑‍💼","interview","in-teur-vyou","entretien"),("📄","CV / résumé","si-vi","CV"),("🏆","promotion","pro-mo-cheun","promotion"),("👥","team","tîm","équipe"),("💡","idea","aï-dî-eu","idée"),
("🔑","password","pâss-weurd","mot de passe"),("🌐","website","wèb-saït","site web"),("📲","to text","tou tèkst","envoyer un SMS"),("⏳","overtime","o-veur-taïm","heures sup."),("🧮","budget","beu-djit","budget"),("🚚","supplier","seu-plaï-eur","fournisseur"),("🗣️","to negotiate","tou ni-go-chi-éït","négocier"),("✅","approved","eu-prouvd","approuvé"),("❗","urgent","eur-djeunt","urgent"),("👋","to resign","tou ri-zaïn","démissionner")]
def voct(rows):
    h='<div class="voc">'
    for e,en,pr,fr in rows: h+=f'<div><span class="e">{e}</span><b>{en}</b><span class="pr">🔊 {pr}</span><span class="fr">{fr}</span></div>'
    return h+'</div>'
D.append(dict(slug='40-mots-bureau',date='2026-11-06',title="40 mots d'anglais",sub="indispensables au bureau",emoji='💼',
 tip="Colle cette fiche près de ton bureau : chaque jour, apprends 5 mots et utilise-les dans une phrase.",
 p1=voct(voc[:24]),p2=voct(voc[24:])+'<h2>✍️ Utilise-les !</h2><p>Complète : 1. I have a ______ at 10 a.m. (réunion) · 2. Please send me the ______ (facture) · 3. The ______ is Friday (date limite).</p><p class="mu">Réponses : meeting · invoice · deadline</p>'))
less1='''<h2>1️⃣ « I eat » : le present simple</h2><p>Pour ce qui est <b>vrai en général</b>, les <b>habitudes</b>, ce qu'on fait souvent.</p>
<div class="ex2">I <b>eat</b> rice every day. · She <b>works</b> in a bank. · We <b>play</b> football on Sundays.</div>
<p>⚠️ Avec <b>he / she / it</b>, on ajoute <b>-s</b> : he work<b>s</b>, she eat<b>s</b>.<br>Mots-indices : <i>every day, always, usually, often, never</i>.</p>
<h2>2️⃣ « I'm eating » : le present continuous</h2><p>Pour ce qui se passe <b>maintenant</b>, en ce moment.</p>
<div class="ex2">I <b>am eating</b> now. · She <b>is working</b> today. · They <b>are playing</b> right now.</div>
<p>Formule : <b>am / is / are + verbe-ing</b>.<br>Mots-indices : <i>now, right now, at the moment, today, look!</i></p>
<h2>🔎 La différence en une image</h2><table><tr><td>☕ I <b>drink</b> coffee every morning.</td><td class="fr">habitude</td></tr><tr><td>☕ I <b>am drinking</b> coffee now.</td><td class="fr">en ce moment</td></tr></table>'''
less2='''<h2>✍️ À toi de jouer !</h2><p>Choisis la bonne forme :</p><table>
<tr><td class="n">1</td><td>Look! It (rains / is raining).</td></tr><tr><td class="n">2</td><td>Tom (goes / is going) to school every day.</td></tr>
<tr><td class="n">3</td><td>I (watch / am watching) TV right now.</td></tr><tr><td class="n">4</td><td>She always (drinks / is drinking) tea.</td></tr>
<tr><td class="n">5</td><td>We (study / are studying) English at the moment.</td></tr><tr><td class="n">6</td><td>My father (works / is working) in London.</td></tr></table>
<p class="mu">Réponses : 1. is raining · 2. goes · 3. am watching · 4. drinks · 5. are studying · 6. works</p>'''
D.append(dict(slug='present-simple-continuous',date='2026-11-07',title="I eat ou I'm eating ?",sub="la mini-leçon pour ne plus confondre",emoji='📘',
 tip="Retiens la règle : habitude = present simple · maintenant = present continuous.",p1=less1,p2=less2))
dia=[("Waiter","Good evening! A table for two?","goud îv-ning ! eu téï-beul for tou ?","Bonsoir ! Une table pour deux ?"),
("Emma","Yes, please. Can we sit near the window?","yèss plîz. kèn wî sit nîr zeu win-do ?","Oui. Pouvons-nous nous asseoir près de la fenêtre ?"),
("Waiter","Of course. Here is the menu.","ov korss. hîr iz zeu mè-nyou","Bien sûr. Voici le menu."),
("Jack","What do you recommend?","wot dou you rè-ko-mènd ?","Que nous conseillez-vous ?"),
("Waiter","The grilled fish is very good today.","zeu grild fich iz vè-ri goud tou-déï","Le poisson grillé est très bon aujourd'hui."),
("Jack","OK, I'll have the fish, please.","o-kéï, aïl hèv zeu fich, plîz","D'accord, je prends le poisson."),
("Emma","And I'd like a chicken salad.","ènd aïd laïk eu tchi-kin sè-leud","Et je voudrais une salade de poulet."),
("Waiter","Anything to drink?","è-ni-ssing tou drink ?","Quelque chose à boire ?"),
("Emma","Two glasses of orange juice, please.","tou glâ-siz ov o-rindj djouss, plîz","Deux verres de jus d'orange."),
("Jack","Excuse me, can we have the bill?","ex-kyouz mî, kèn wî hèv zeu bil ?","Excusez-moi, l'addition s'il vous plaît ?"),
("Waiter","Here you are. Have a nice evening!","hîr you âr. hèv eu naïss îv-ning !","Voilà. Bonne soirée !")]
def diat(rows):
    h='<table class="dia">'
    for who,en,pr,fr in rows: h+=f'<tr><td class="who">{who}</td><td><b>{en}</b><span class="pr">🔊 {pr}</span><span class="fr2">{fr}</span></td></tr>'
    return h+'</table>'
D.append(dict(slug='dialogue-restaurant',date='2026-11-08',title="Au restaurant",sub="un dialogue complet, avec la prononciation",emoji='🍽️',
 tip="Lis le dialogue à deux : une personne fait Emma et Jack, l'autre fait le serveur. Puis échangez les rôles !",
 p1=diat(dia[:7]),p2=diat(dia[7:])+'<h2>📌 Les mots à retenir</h2><table><tr><td><b>menu</b> = carte</td><td><b>waiter</b> = serveur</td></tr><tr><td><b>bill</b> = addition</td><td><b>I\'ll have…</b> = je prends…</td></tr><tr><td><b>I\'d like…</b> = je voudrais…</td><td><b>to recommend</b> = conseiller</td></tr></table>'))
vb=[("be","was / were","been","être"),("have","had","had","avoir"),("do","did","done","faire"),("go","went","gone","aller"),("say","said","said","dire"),("get","got","got","obtenir"),("make","made","made","fabriquer / faire"),("know","knew","known","savoir"),("think","thought","thought","penser"),("take","took","taken","prendre"),
("see","saw","seen","voir"),("come","came","come","venir"),("give","gave","given","donner"),("find","found","found","trouver"),("tell","told","told","raconter"),("become","became","become","devenir"),("leave","left","left","partir / laisser"),("feel","felt","felt","ressentir"),("bring","brought","brought","apporter"),("begin","began","begun","commencer"),
("keep","kept","kept","garder"),("write","wrote","written","écrire"),("speak","spoke","spoken","parler"),("buy","bought","bought","acheter"),("pay","paid","paid","payer"),("meet","met","met","rencontrer"),("sleep","slept","slept","dormir"),("eat","ate","eaten","manger"),("drink","drank","drunk","boire"),("understand","understood","understood","comprendre")]
def vbt(rows,s):
    h='<table class="vb"><tr><th></th><th>Base</th><th>Passé</th><th>Participe</th><th>Français</th></tr>'
    for k,(a,b,c,d) in enumerate(rows): h+=f'<tr><td class="n">{s+k}</td><td><b>{a}</b></td><td>{b}</td><td>{c}</td><td class="fr">{d}</td></tr>'
    return h+'</table>'
D.append(dict(slug='30-verbes-irreguliers',date='2026-11-09',title="30 verbes irréguliers",sub="les plus utilisés en anglais",emoji='🔁',
 tip="Récite-les par groupes de 5 à voix haute : base – passé – participe. Ex. : go – went – gone.",
 p1=vbt(vb[:18],1),p2=vbt(vb[18:],19)+'<h2>✍️ Mets au passé</h2><p>1. I (go) to London last year. · 2. She (buy) a new phone. · 3. We (eat) pizza yesterday.</p><p class="mu">Réponses : went · bought · ate</p>'))
idi=[("Break the ice","brék zi aïss","Briser la glace","Let's play a game to break the ice."),("It's a piece of cake","its eu pîss ov kéïk","C'est facile","This exercise is a piece of cake!"),("Hit the books","hit zeu bouks","Se mettre à étudier","I have an exam, I need to hit the books."),("Under the weather","eun-deur zeu wè-zeur","Pas en forme","I'm feeling under the weather today."),("Once in a blue moon","weunss in eu blou moun","Très rarement","He calls me once in a blue moon."),("Cost an arm and a leg","kost eun ârm ènd eu lèg","Coûter les yeux de la tête","This car costs an arm and a leg."),("Better late than never","bè-teur léït zèn nè-veur","Mieux vaut tard que jamais","You came! Better late than never."),("Call it a day","kôl it eu déï","Arrêter pour aujourd'hui","It's 8 p.m., let's call it a day."),
("On cloud nine","on klaoud naïn","Aux anges","She got the job, she's on cloud nine!"),("Get the ball rolling","guèt zeu bôl ro-ling","Lancer les choses","Let's get the ball rolling!"),("Keep an eye on","kîp eun aï on","Surveiller","Can you keep an eye on my bag?"),("Spill the beans","spil zeu bînz","Vendre la mèche","Come on, spill the beans!"),("Take it easy","téïk it î-zi","Vas-y doucement / Détends-toi","Take it easy, it's the weekend."),("Speak of the devil","spîk ov zeu dè-veul","Quand on parle du loup…","Speak of the devil, here's Tom!"),("The best of both worlds","zeu bèst ov bos weurldz","Le meilleur des deux mondes","Online classes give you the best of both worlds.")]
def idt(rows,s):
    h='<table>'
    for k,(en,pr,fr,ex) in enumerate(rows): h+=f'<tr><td class="n">{s+k}</td><td><b>{en}</b><span class="pr">🔊 {pr}</span><span class="ex">« {ex} »</span></td><td class="fr">{fr}</td></tr>'
    return h+'</table>'
D.append(dict(slug='15-expressions-natifs',date='2026-11-10',title="15 expressions anglaises",sub="que les natifs adorent",emoji='💬',
 tip="Ces expressions ne se traduisent pas mot à mot ! Apprends le sens et l'exemple ensemble.",p1=idt(idi[:8],1),p2=idt(idi[8:],9)))
# ---------- Semaine 2 : 11 au 17 novembre ----------
quiz=[("« Je suis fatigué » se dit :","I have tired","I am tired","I tired","B"),
("Complète : She ___ English every day.","study","studys","studies","C"),
("« Combien ça coûte ? »","How much is it?","How many is it?","How cost it?","A"),
("Le passé de « buy » :","buyed","bought","brought","B"),
("« J'ai 30 ans »","I have 30 years","I am 30","I make 30 years","B"),
("Complète : I'm good ___ English.","in","at","on","B"),
("« Il pleut »","It rains now","It's raining","It is rain","B"),
("Complète : There ___ two cars.","is","are","have","B"),
("« Je suis d'accord »","I agree","I am agree","I'm agreed","A"),
("Complète : I was born ___ 1995.","on","at","in","C"),
("« Réunion » en anglais :","reunion","meeting","assembly","B"),
("Complète : He ___ like coffee.","don't","doesn't","not","B"),
("« Pouvez-vous répéter ? »","Can you repeat, please?","Can you say again me?","You repeat?","A"),
("Complète : I have lived here ___ 2020.","for","since","from","B"),
("« Actually » veut dire :","actuellement","en réalité","activement","B"),
("Complète : She is ___ than her sister.","more tall","taller","tallest","B"),
("« Je cherche mes clés »","I'm looking for my keys","I search my keys","I look my keys","A"),
("Complète : ___ you like tea?","Do","Are","Does","A"),
("« Un conseil » :","an advice","a piece of advice","one advices","B"),
("Complète : See you ___ Monday!","in","at","on","C")]
def quizt(rows,s):
    h='<table>'
    for k,(q,a,b,c,_) in enumerate(rows): h+=f'<tr><td class="n">{s+k}</td><td><b>{q}</b><span class="fr2">A. {a} &nbsp;·&nbsp; B. {b} &nbsp;·&nbsp; C. {c}</span></td></tr>'
    return h+'</table>'
qans=' · '.join(f'{i+1}. {r[4]}' for i,r in enumerate(quiz))
D.append(dict(slug='quiz-20-questions',date='2026-11-11',title="Quiz : quel est ton niveau ?",sub="20 questions pour tester ton anglais",emoji='🎯',
 tip="Réponds sans regarder les réponses, compte tes points à la fin, puis lis ton résultat. Sois honnête !",
 p1=quizt(quiz[:11],1),p2=quizt(quiz[11:],12)+f'<p class="mu">Réponses : {qans}</p><h2>📊 Ton résultat</h2><table><tr><td><b>0 à 8</b></td><td class="fr">Débutant : les bases d\'abord, tu vas vite progresser 💪</td></tr><tr><td><b>9 à 15</b></td><td class="fr">Intermédiaire : tu comprends, maintenant il faut parler 🗣️</td></tr><tr><td><b>16 à 20</b></td><td class="fr">Avancé : bravo ! Viens pratiquer l\'oral 🔥</td></tr></table>'))
ff=[("actually","ak-tchou-eu-li","en réalité","actuellement = currently"),("library","laï-breu-ri","bibliothèque","librairie = bookshop"),("eventually","i-vèn-tchou-eu-li","finalement","éventuellement = possibly"),("to attend","tou eu-tènd","assister à","attendre = to wait"),("sensible","sèn-si-beul","raisonnable","sensible = sensitive"),("a journey","eu djeur-ni","un voyage","journée = day"),("to pretend","tou pri-tènd","faire semblant","prétendre = to claim"),("a coin","eu koïn","une pièce de monnaie","coin = corner"),("a lecture","eu lèk-tcheur","un cours magistral","lecture = reading"),("a car","eu kâr","une voiture","car (bus) = coach"),
("deception","di-sèp-cheun","tromperie","déception = disappointment"),("to rest","tou rèst","se reposer","rester = to stay"),("a location","eu lo-kéï-cheun","un endroit","location = rental"),("to assist","tou eu-sist","aider","assister = to attend"),("chance","tchânss","hasard / occasion","chance = luck")]
def fft(rows,s):
    h='<table>'
    for k,(en,pr,fr,trap) in enumerate(rows): h+=f'<tr><td class="n">{s+k}</td><td><b>{en}</b><span class="pr">🔊 {pr}</span><span class="ex">⚠️ {trap}</span></td><td class="fr">✅ {fr}</td></tr>'
    return h+'</table>'
D.append(dict(slug='15-faux-amis',date='2026-11-12',title="15 faux amis",sub="les mots anglais qui te piègent",emoji='⚠️',
 tip="Un « faux ami » ressemble à un mot français mais ne veut pas dire la même chose. Lis bien la ligne ⚠️ : c'est le piège à éviter.",
 p1=fft(ff[:8],1),p2=fft(ff[8:],9)+'<h2>✍️ Corrige la phrase</h2><p>1. I went to the <i>librairie</i> to borrow a book. · 2. <i>Actually</i>, I live in Boston (= en ce moment). · 3. I need to <i>rester</i> after work (= me reposer).</p><p class="mu">Réponses : library · Currently · rest</p>'))
iol1='''<h2>⏰ Pour le temps</h2><table>
<tr><td><b>AT</b></td><td>une heure précise : <b>at</b> 7 o'clock, <b>at</b> noon, <b>at</b> night, <b>at</b> the weekend</td></tr>
<tr><td><b>ON</b></td><td>un jour, une date : <b>on</b> Monday, <b>on</b> 14 November, <b>on</b> my birthday</td></tr>
<tr><td><b>IN</b></td><td>un mois, une année, une saison, un moment de la journée : <b>in</b> May, <b>in</b> 2026, <b>in</b> summer, <b>in</b> the morning</td></tr></table>
<h2>📍 Pour le lieu</h2><table>
<tr><td><b>AT</b></td><td>un point précis : <b>at</b> the bus stop, <b>at</b> home, <b>at</b> work, <b>at</b> school</td></tr>
<tr><td><b>ON</b></td><td>une surface : <b>on</b> the table, <b>on</b> the wall, <b>on</b> the bus, <b>on</b> Facebook</td></tr>
<tr><td><b>IN</b></td><td>à l'intérieur, une ville, un pays : <b>in</b> the box, <b>in</b> my bag, <b>in</b> London, <b>in</b> Canada</td></tr></table>
<h2>🔺 L'astuce de la pyramide</h2><div class="ex2"><b>IN</b> = grand (pays, année) → <b>ON</b> = moyen (rue, jour) → <b>AT</b> = petit et précis (adresse, heure)</div>'''
iol2='''<h2>✍️ À toi de jouer : in, on ou at ?</h2><table>
<tr><td class="n">1</td><td>The meeting is ___ 10 a.m.</td></tr><tr><td class="n">2</td><td>I was born ___ 1998.</td></tr>
<tr><td class="n">3</td><td>See you ___ Saturday!</td></tr><tr><td class="n">4</td><td>My keys are ___ the table.</td></tr>
<tr><td class="n">5</td><td>She lives ___ Manchester.</td></tr><tr><td class="n">6</td><td>I'm ___ work right now.</td></tr>
<tr><td class="n">7</td><td>We go to the beach ___ summer.</td></tr><tr><td class="n">8</td><td>I saw it ___ Instagram.</td></tr></table>
<p class="mu">Réponses : 1. at · 2. in · 3. on · 4. on · 5. in · 6. at · 7. in · 8. on</p>'''
D.append(dict(slug='in-on-at',date='2026-11-13',title="IN, ON ou AT ?",sub="la mini-leçon des prépositions",emoji='📍',
 tip="Retiens la pyramide : IN pour le plus grand, ON pour le moyen, AT pour le plus précis.",p1=iol1,p2=iol2))
air=[("Agent","Good morning. Your passport, please.","goud mor-ning. yor pâss-port, plîz","Bonjour. Votre passeport, s'il vous plaît."),
("Sarah","Here you are.","hîr you âr","Le voici."),
("Agent","Where are you flying to today?","wèr âr you flaï-ing tou tou-déï ?","Où allez-vous aujourd'hui ?"),
("Sarah","To New York.","tou nyou york","À New York."),
("Agent","Do you have any bags to check in?","dou you hèv è-ni bègz tou tchèk in ?","Avez-vous des bagages à enregistrer ?"),
("Sarah","Yes, just one suitcase.","yèss, djeust weun sout-kéïss","Oui, une seule valise."),
("Agent","Would you like a window or an aisle seat?","woud you laïk eu win-do or eun aïl sît ?","Côté hublot ou côté couloir ?"),
("Sarah","A window seat, please.","eu win-do sît, plîz","Côté hublot, s'il vous plaît."),
("Agent","Here is your boarding pass. Gate 12.","hîr iz yor bor-ding pâss. guéït twèlv","Voici votre carte d'embarquement. Porte 12."),
("Sarah","What time does boarding start?","wot taïm deuz bor-ding stârt ?","À quelle heure commence l'embarquement ?"),
("Agent","At 9:30. Have a nice flight!","èt naïn ssêr-ti. hèv eu naïss flaït !","À 9 h 30. Bon vol !")]
D.append(dict(slug='dialogue-aeroport',date='2026-11-14',title="À l'aéroport",sub="un dialogue complet, avec la prononciation",emoji='✈️',
 tip="Lis le dialogue à deux : une personne fait Sarah, l'autre fait l'agent. Puis échangez les rôles !",
 p1=diat(air[:7]),p2=diat(air[7:])+'<h2>📌 Les mots à retenir</h2><table><tr><td><b>flight</b> = vol</td><td><b>suitcase</b> = valise</td></tr><tr><td><b>to check in</b> = enregistrer</td><td><b>boarding pass</b> = carte d\'embarquement</td></tr><tr><td><b>gate</b> = porte</td><td><b>aisle seat</b> = siège côté couloir</td></tr><tr><td><b>delayed</b> = en retard</td><td><b>departure / arrival</b> = départ / arrivée</td></tr></table>'))
em1='''<h2>📧 Le modèle à copier</h2><div class="ex2" style="font-size:10.3pt;line-height:1.55">
<b>Subject:</b> Request for information<br><br>Dear Mr Smith,<br><br>I hope you are well.<br>
I am writing to ask for more information about your English courses.<br>
Could you please send me the prices and the schedule?<br><br>
Thank you in advance for your help.<br>I look forward to hearing from you.<br><br>Best regards,<br>Anna Brown</div>
<h2>🧩 Les 3 parties d'un email</h2><table>
<tr><td class="n">1</td><td><b>L'ouverture</b><span class="fr2">Dear Mr / Ms + nom (formel) · Hi Tom (collègue)</span></td></tr>
<tr><td class="n">2</td><td><b>Le message</b><span class="fr2">Pourquoi tu écris, en 2 ou 3 phrases courtes</span></td></tr>
<tr><td class="n">3</td><td><b>La fermeture</b><span class="fr2">Best regards (formel) · Thanks / Cheers (collègue)</span></td></tr></table>'''
emph=[("I am writing to…","J'écris pour…"),("Please find attached…","Veuillez trouver ci-joint…"),("Could you please…?","Pourriez-vous…?"),("I would like to…","Je voudrais…"),("Thank you for your email.","Merci pour votre email."),("Sorry for the late reply.","Désolé pour la réponse tardive."),("Let me know if…","Dites-moi si…"),("I look forward to hearing from you.","Dans l'attente de votre réponse."),("Best regards,","Cordialement,")]
em2='<h2>💬 9 phrases à réutiliser</h2><table>'+''.join(f'<tr><td class="n">{i+1}</td><td><b>{a}</b></td><td class="fr">{b}</td></tr>' for i,(a,b) in enumerate(emph))+'</table><h2>✍️ À toi !</h2><p>Écris un email à ton manager pour demander un jour de congé (<i>a day off</i>) vendredi. Utilise au moins 3 phrases ci-dessus.</p>'
D.append(dict(slug='email-professionnel',date='2026-11-15',title="Écrire un email pro",sub="en anglais, avec le modèle à copier",emoji='📧',
 tip="Un bon email en anglais est court et poli. Copie le modèle, adapte-le à ta situation, et c'est envoyé !",p1=em1,p2=em2))
pv=[("get up","guèt eup","se lever","I get up at 6 every day."),("wake up","wéïk eup","se réveiller","I woke up late today."),("look for","louk for","chercher","I'm looking for my phone."),("find out","faïnd aout","découvrir","I found out the truth."),("give up","guiv eup","abandonner","Never give up!"),("turn on / off","teurn on / of","allumer / éteindre","Turn off the light, please."),("put on","pout on","mettre (un vêtement)","Put on your jacket."),("take off","téïk of","enlever / décoller","The plane takes off at 9."),("pick up","pik eup","ramasser / aller chercher","I'll pick you up at 5."),("call back","kôl bèk","rappeler","Can you call me back?"),
("come back","keum bèk","revenir","I'll come back tomorrow."),("go out","go aout","sortir","Let's go out tonight!"),("sit down","sit daoun","s'asseoir","Please sit down."),("look after","louk âf-teur","s'occuper de","She looks after her son."),("run out of","reun aout ov","ne plus avoir de","We ran out of milk."),("fill in","fil in","remplir (un formulaire)","Fill in this form, please."),("set up","sèt eup","installer / créer","I set up my new phone."),("carry on","kè-ri on","continuer","Carry on, you're doing well!"),("check in","tchèk in","s'enregistrer","We checked in at the hotel."),("hang up","hèng eup","raccrocher","Don't hang up!")]
def pvt(rows,s):
    h='<table>'
    for k,(en,pr,fr,ex) in enumerate(rows): h+=f'<tr><td class="n">{s+k}</td><td><b>{en}</b><span class="pr">🔊 {pr}</span><span class="ex">« {ex} »</span></td><td class="fr">{fr}</td></tr>'
    return h+'</table>'
D.append(dict(slug='20-phrasal-verbs',date='2026-11-16',title="20 phrasal verbs",sub="indispensables au quotidien",emoji='🔗',
 tip="Un phrasal verb = un verbe + une petite particule (up, on, off…) qui change le sens. Apprends-les avec leur exemple !",
 p1=pvt(pv[:10],1),p2=pvt(pv[10:],11)))
tel=[("Hello, this is Anna speaking.","hè-lo, ziss iz è-na spî-king","Allô, c'est Anna."),("Could I speak to Mr Smith, please?","koud aï spîk tou miss-teur smiss, plîz ?","Pourrais-je parler à M. Smith ?"),("Who's calling, please?","houz kô-ling, plîz ?","Qui est à l'appareil ?"),("Hold on, please.","hold on, plîz","Ne quittez pas."),("I'll put you through.","aïl pout you srou","Je vous le passe."),("He's not available right now.","hîz not eu-véï-leu-beul raït nao","Il n'est pas disponible pour le moment."),("Can I take a message?","kèn aï téïk eu mè-sidj ?","Puis-je prendre un message ?"),("Could you call back later?","koud you kôl bèk léï-teur ?","Pouvez-vous rappeler plus tard ?"),("Sorry, I didn't catch that.","so-ri, aï di-deunt kètch zèt","Pardon, je n'ai pas compris."),
("Could you speak more slowly?","koud you spîk mor slo-li ?","Pouvez-vous parler plus lentement ?"),("Can you spell that, please?","kèn you spèl zèt, plîz ?","Pouvez-vous l'épeler ?"),("The line is bad.","zeu laïn iz bèd","La ligne est mauvaise."),("I'll send you a text.","aïl sènd you eu tèkst","Je vous envoie un SMS."),("What's your number?","wots yor neum-beur ?","Quel est votre numéro ?"),("Thanks for calling.","sènks for kô-ling","Merci d'avoir appelé."),("Talk to you soon. Bye!","tôk tou you soun. baï !","À bientôt. Au revoir !")]
def telt(rows,s):
    h='<table>'
    for k,(en,pr,fr) in enumerate(rows): h+=f'<tr><td class="n">{s+k}</td><td><b>{en}</b><span class="pr">🔊 {pr}</span></td><td class="fr">{fr}</td></tr>'
    return h+'</table>'
D.append(dict(slug='telephone-anglais',date='2026-11-17',title="Au téléphone",sub="16 phrases pour appeler en anglais",emoji='📞',
 tip="Au téléphone, on ne voit pas la personne : c'est plus dur ! Garde cette fiche à côté de toi pendant tes appels.",
 p1=telt(tel[:9],1),p2=telt(tel[9:],10)))
# ---- Semaine 3 : 18 → 24 novembre ----
h1='''<h2>❓ Demander l'heure</h2><table><tr><td><b>What time is it?</b><span class="pr">🔊 wot taïm iz it ?</span></td><td class="fr">Quelle heure est-il ?</td></tr>
<tr><td><b>Do you have the time?</b><span class="pr">🔊 dou you hèv zeu taïm ?</span></td><td class="fr">Vous avez l'heure ?</td></tr></table>
<h2>1️⃣ La méthode facile : l'heure + les minutes</h2><div class="ex2">7:15 → <b>seven fifteen</b> (sè-veun fif-tîn) · 9:40 → <b>nine forty</b> (naïn for-ti) · 11:05 → <b>eleven oh five</b> (i-lè-veun o faïv)</div>
<h2>2️⃣ La méthode classique : past et to</h2><table>
<tr><td>🕒 3:00</td><td><b>three o'clock</b><span class="pr">🔊 srî o-klok</span></td><td class="fr">trois heures pile</td></tr>
<tr><td>🕒 3:10</td><td><b>ten past three</b><span class="pr">🔊 tèn pâst srî</span></td><td class="fr">3 h 10 (past = après)</td></tr>
<tr><td>🕒 3:15</td><td><b>a quarter past three</b><span class="pr">🔊 eu kwor-teur pâst srî</span></td><td class="fr">3 h et quart</td></tr>
<tr><td>🕞 3:30</td><td><b>half past three</b><span class="pr">🔊 hâf pâst srî</span></td><td class="fr">3 h et demie</td></tr>
<tr><td>🕓 3:45</td><td><b>a quarter to four</b><span class="pr">🔊 eu kwor-teur tou for</span></td><td class="fr">4 h moins le quart (to = avant)</td></tr>
<tr><td>🕓 3:50</td><td><b>ten to four</b><span class="pr">🔊 tèn tou for</span></td><td class="fr">4 h moins 10</td></tr></table>
<h2>☀️ Le matin ou le soir ?</h2><p><b>a.m.</b> (éï-èm) = de minuit à midi · <b>p.m.</b> (pî-èm) = de midi à minuit<br><b>noon</b> (noun) = midi · <b>midnight</b> (mid-naït) = minuit</p>'''
h2='''<h2>✍️ À toi de jouer : écris l'heure en anglais</h2><table>
<tr><td class="n">1</td><td>8:00</td><td class="n">5</td><td>2:45</td></tr><tr><td class="n">2</td><td>10:30</td><td class="n">6</td><td>6:20</td></tr>
<tr><td class="n">3</td><td>4:15</td><td class="n">7</td><td>9:55</td></tr><tr><td class="n">4</td><td>12:00 (le jour)</td><td class="n">8</td><td>1:05</td></tr></table>
<p class="mu">Réponses : 1. eight o'clock · 2. half past ten · 3. a quarter past four · 4. noon / twelve o'clock · 5. a quarter to three · 6. twenty past six · 7. five to ten · 8. five past one</p>
<h2>💬 Phrases utiles</h2><table>
<tr><td><b>At what time…?</b><span class="pr">🔊 èt wot taïm…?</span></td><td class="fr">À quelle heure… ?</td></tr>
<tr><td><b>I'm on time.</b><span class="pr">🔊 aïm on taïm</span></td><td class="fr">Je suis à l'heure.</td></tr>
<tr><td><b>Sorry, I'm late.</b><span class="pr">🔊 so-ri, aïm léït</span></td><td class="fr">Désolé, je suis en retard.</td></tr>
<tr><td><b>It's early.</b><span class="pr">🔊 its eur-li</span></td><td class="fr">Il est tôt.</td></tr></table>'''
D.append(dict(slug='dire-l-heure',date='2026-11-18',title="Quelle heure est-il ?",sub="dire l'heure en anglais sans se tromper",emoji='⏰',
 tip="Commence par la méthode facile (seven fifteen), puis entraîne-toi avec past et to en regardant ta montre plusieurs fois par jour.",p1=h1,p2=h2))
shop=[("Assistant","Hello! Can I help you?","hè-lo ! kèn aï hèlp you ?","Bonjour ! Je peux vous aider ?"),
("Lucy","Yes, I'm looking for a blue shirt.","yèss, aïm lou-king for eu blou cheurt","Oui, je cherche une chemise bleue."),
("Assistant","What size are you?","wot saïz âr you ?","Quelle taille faites-vous ?"),
("Lucy","Medium, I think.","mî-di-eum, aï sink","Médium, je crois."),
("Assistant","Here you are. The fitting room is over there.","hîr you âr. zeu fi-ting roum iz o-veur zèr","Voici. La cabine d'essayage est là-bas."),
("Lucy","It's a bit too small. Do you have a large?","its eu bit tou smôl. dou you hèv eu lârdj ?","C'est un peu petit. Vous avez du large ?"),
("Assistant","Yes, here it is.","yèss, hîr it iz","Oui, la voici."),
("Lucy","Perfect! How much is it?","peur-fikt ! hao meutch iz it ?","Parfait ! Combien ça coûte ?"),
("Assistant","It's on sale today: twenty pounds.","its on séïl tou-déï : twèn-ti paoundz","Elle est en promo aujourd'hui : 20 livres."),
("Lucy","Great, I'll take it. Can I pay by card?","gréït, aïl téïk it. kèn aï péï baï kârd ?","Super, je la prends. Je peux payer par carte ?"),
("Assistant","Of course. Here's your receipt. Have a nice day!","ov korss. hîrz yor ri-sît. hèv eu naïss déï !","Bien sûr. Voici votre ticket. Bonne journée !")]
D.append(dict(slug='dialogue-magasin',date='2026-11-19',title="Dans un magasin",sub="un dialogue complet, avec la prononciation",emoji='🛍️',
 tip="Lis le dialogue à deux : une personne fait Lucy, l'autre fait le vendeur. Puis remplace « shirt » par « dress », « shoes »… et recommence !",
 p1=diat(shop[:7]),p2=diat(shop[7:])+'<h2>📌 Les mots à retenir</h2><table><tr><td><b>size</b> = taille</td><td><b>fitting room</b> = cabine d\'essayage</td></tr><tr><td><b>too small / too big</b> = trop petit / trop grand</td><td><b>on sale</b> = en promotion</td></tr><tr><td><b>How much is it?</b> = combien ?</td><td><b>receipt</b> = ticket de caisse</td></tr><tr><td><b>I\'ll take it</b> = je le prends</td><td><b>cash / card</b> = espèces / carte</td></tr></table>'))
pron=[("comfortable","kom-for-ta-ble","keumf-teu-beul","On « avale » le milieu : 3 syllabes seulement."),
("vegetable","vé-gé-ta-ble","vèdj-teu-beul","Le 2ᵉ « e » ne se prononce pas."),
("Wednesday","ouèd-nèss-dé","wènz-déï","Le « d » est muet : comme « Wens-day »."),
("island","is-land","aï-leund","Le « s » est muet."),
("receipt","ré-cé-ipt","ri-sît","Le « p » est muet."),
("clothes","klo-tèss","klôdz","Une seule syllabe !"),
("recipe","ré-cipe","rè-si-pi","3 syllabes, le « e » final se prononce."),
("chocolate","cho-co-la-te","tcho-kleut","2 syllabes seulement."),
("women","ou-o-mèn","wi-min","Le « o » se dit « i »."),
("answer","an-sou-eur","ân-seur","Le « w » est muet."),
("knife","k-naïf","naïf","Le « k » devant « n » est toujours muet."),
("listen","lis-tèn","li-seun","Le « t » est muet.")]
def pront(rows,s):
    h='<table class="err">'
    for k,(w,bad,good,e) in enumerate(rows): h+=f'<tr><td class="n">{s+k}</td><td><b style="font-size:13pt">{w}</b><span class="bad">❌ {bad}</span><span class="good">✅ 🔊 {good}</span><span class="ex">{e}</span></td></tr>'
    return h+'</table>'
D.append(dict(slug='12-mots-mal-prononces',date='2026-11-20',title="12 mots anglais",sub="que presque tout le monde prononce mal",emoji='🔊',
 tip="Lis la bonne prononciation (en vert) 5 fois à voix haute. Le secret : en anglais, beaucoup de lettres sont muettes !",
 p1=pront(pron[:6],1),p2=pront(pron[6:],7)))
wg1='''<h2>1️⃣ WILL : décider maintenant, promettre, prévoir</h2><p>Quand tu décides <b>au moment où tu parles</b>, pour une promesse, ou une prévision sans preuve.</p>
<div class="ex2">The phone is ringing. I<b>'ll</b> answer it! · I <b>will</b> call you tomorrow, I promise. · I think it <b>will</b> rain.</div>
<p>Formule : <b>will + verbe</b> (I'll, you'll, she'll…) · Négatif : <b>won't</b> (wont) = will not</p>
<h2>2️⃣ GOING TO : un projet déjà décidé, une preuve</h2><p>Quand c'est <b>déjà prévu</b> avant de parler, ou quand on <b>voit</b> que ça va arriver.</p>
<div class="ex2">I'<b>m going to</b> visit my aunt this weekend. · Look at the clouds! It'<b>s going to</b> rain.</div>
<p>Formule : <b>am / is / are + going to + verbe</b> · 🔊 à l'oral : <i>gonna</i> (go-na)</p>
<h2>🔎 La différence en une image</h2><table><tr><td>🛒 « There's no milk! » — « OK, I<b>'ll</b> buy some. »</td><td class="fr">décision immédiate</td></tr><tr><td>🛒 I<b>'m going to</b> buy milk after work.</td><td class="fr">déjà prévu</td></tr></table>'''
wg2='''<h2>✍️ À toi de jouer : will ou going to ?</h2><table>
<tr><td class="n">1</td><td>« I'm cold. » — « I (will / am going to) close the window. »</td></tr>
<tr><td class="n">2</td><td>We (will / are going to) travel to Boston next month. We have the tickets.</td></tr>
<tr><td class="n">3</td><td>Don't worry, I (will / am going to) help you.</td></tr>
<tr><td class="n">4</td><td>Look! That glass (will / is going to) fall!</td></tr>
<tr><td class="n">5</td><td>I think Chelsea (will / is going to) win the match.</td></tr>
<tr><td class="n">6</td><td>She (will / is going to) start a new job on Monday. She signed the contract.</td></tr></table>
<p class="mu">Réponses : 1. will · 2. are going to · 3. will · 4. is going to · 5. will · 6. is going to</p>'''
D.append(dict(slug='will-going-to',date='2026-11-21',title="Will ou going to ?",sub="la mini-leçon pour parler du futur",emoji='🔮',
 tip="Retiens la règle : décision sur le moment = will · projet déjà décidé = going to.",p1=wg1,p2=wg2))
adj=[("😊","kind","kaïnd","gentil"),("😂","funny","feu-ni","drôle"),("🙈","shy","chaï","timide"),("🤗","friendly","frènd-li","sympathique"),("😴","lazy","léï-zi","paresseux"),("💪","hard-working","hârd-weur-king","travailleur"),("🧠","smart","smârt","intelligent"),("🤞","honest","o-nist","honnête"),("🙏","polite","po-laït","poli"),("😠","rude","roud","impoli"),("🎁","generous","djè-neu-reuss","généreux"),("🙄","selfish","sèl-fich","égoïste"),
("⏳","patient","péï-cheunt","patient"),("😌","calm","kâm","calme"),("🦁","brave","bréïv","courageux"),("😁","cheerful","tchîr-foul","joyeux"),("🐂","stubborn","steu-beurn","têtu"),("🗣️","talkative","tô-keu-tiv","bavard"),("🤝","reliable","ri-laï-eu-beul","fiable"),("👑","bossy","bo-si","autoritaire"),("😎","confident","kon-fi-deunt","sûr de soi"),("😟","nervous","neur-veuss","nerveux"),("🎨","creative","kri-éï-tiv","créatif"),("🧹","tidy","taï-di","ordonné"),
("📏","tall","tôl","grand"),("🔽","short","chort","petit"),("🌿","slim","slim","mince"),("👶","young","yeung","jeune"),("🌹","beautiful","byou-ti-foul","belle"),("🕴️","handsome","hèn-seum","beau (homme)")]
D.append(dict(slug='30-adjectifs-personne',date='2026-11-22',title="30 adjectifs",sub="pour décrire une personne",emoji='🧑',
 tip="Pour chaque mot, pense à une personne que tu connais qui lui correspond : c'est le meilleur moyen de ne plus l'oublier !",
 p1=voct(adj[:24]),p2=voct(adj[24:])+'''<p class="mu">⚠️ <b>handsome</b> se dit plutôt pour un homme, <b>beautiful</b> / <b>pretty</b> pour une femme.</p>
<h2>✍️ Décris quelqu'un !</h2><div class="ex2">My friend Emily is <b>tall</b> and <b>slim</b>. She is <b>kind</b>, <b>funny</b> and very <b>hard-working</b>. But she is a bit <b>stubborn</b>! 😄</div>
<p>À toi : décris ton meilleur ami en 3 phrases, avec au moins 4 adjectifs de la fiche.</p><p class="mu">Astuce : <b>a bit</b> (eu bit) = un peu · <b>very</b> (vè-ri) = très · <b>so</b> (so) = tellement</p>'''))
itv=[("Tell me about yourself.","tèl mî eu-baout yor-sèlf","Parlez-moi de vous.","I'm Daniel. I have a degree in marketing and three years of experience in sales."),
("Why do you want this job?","waï dou you wont ziss djob ?","Pourquoi voulez-vous ce poste ?","Because I love working with customers and I want to grow with your company."),
("What are your strengths?","wot âr yor strèngs ?","Quelles sont vos qualités ?","I'm hard-working, reliable and I learn quickly."),
("What is your main weakness?","wot iz yor méïn wîk-niss ?","Quel est votre principal défaut ?","Sometimes I'm too perfectionist, but I'm learning to manage my time."),
("Where do you see yourself in five years?","wèr dou you sî yor-sèlf in faïv yîrz ?","Où vous voyez-vous dans 5 ans ?","I see myself as a team manager in this company."),
("Why did you leave your last job?","waï did you lîv yor lâst djob ?","Pourquoi avez-vous quitté votre dernier poste ?","I was looking for new challenges."),
("Can you work in a team?","kèn you weurk in eu tîm ?","Savez-vous travailler en équipe ?","Yes, of course. I enjoy sharing ideas with my colleagues."),
("When can you start?","wèn kèn you stârt ?","Quand pouvez-vous commencer ?","I can start next Monday."),
("Do you have any questions?","dou you hèv è-ni kwès-tcheunz ?","Avez-vous des questions ?","Yes. What does a typical day look like in this job?")]
def itvt(rows,s):
    h='<table>'
    for k,(q,pr,fr,a) in enumerate(rows): h+=f'<tr><td class="n">{s+k}</td><td><b>{q}</b><span class="pr">🔊 {pr}</span><span class="fr2">{fr}</span><span class="ex">💬 « {a} »</span></td></tr>'
    return h+'</table>'
D.append(dict(slug='entretien-embauche',date='2026-11-23',title="L'entretien d'embauche",sub="9 questions en anglais + les réponses modèles",emoji='🤝',
 tip="Adapte chaque réponse modèle à TON parcours, écris-la, puis répète-la à voix haute devant un miroir jusqu'à la dire sans lire.",
 p1=itvt(itv[:5],1),p2=itvt(itv[5:],6)+'<h2>⭐ 3 conseils le jour J</h2><p>1. Souris et dis <b>« Nice to meet you »</b> (naïss tou mît you) en serrant la main.<br>2. Réponds en phrases courtes et simples : c\'est mieux qu\'une longue phrase pleine d\'erreurs.<br>3. Tu n\'as pas compris ? Dis <b>« Could you repeat that, please? »</b> (koud you ri-pît zèt, plîz ?)</p>'))
md1='''<h2>🛠️ MAKE = créer, fabriquer, produire</h2><p>Quand on <b>crée quelque chose</b> qui n'existait pas avant.</p>
<div class="ex2"><b>make</b> a cake (un gâteau) · <b>make</b> a mistake (une erreur) · <b>make</b> a decision (une décision) · <b>make</b> money (de l'argent) · <b>make</b> a phone call (un appel) · <b>make</b> friends (se faire des amis) · <b>make</b> a noise (du bruit) · <b>make</b> a plan (un plan) · <b>make</b> the bed (le lit) · <b>make</b> an effort (un effort)</div>
<h2>✅ DO = faire une activité, une tâche</h2><p>Pour le <b>travail</b>, les <b>tâches</b>, les activités en général.</p>
<div class="ex2"><b>do</b> homework (les devoirs) · <b>do</b> the dishes (la vaisselle) · <b>do</b> sport (du sport) · <b>do</b> business (des affaires) · <b>do</b> a favour (un service) · <b>do</b> your best (de ton mieux) · <b>do</b> the shopping (les courses) · <b>do</b> an exercise (un exercice) · <b>do</b> a job (un travail) · <b>do</b> nothing (rien)</div>
<h2>🔊 Prononciation</h2><p><b>make</b> → méïk · made → méïd &nbsp;|&nbsp; <b>do</b> → dou · did → did · done → deun</p>
<h2>🔎 Le piège classique</h2><table><tr><td><span class="bad">❌ I did a mistake.</span><span class="good">✅ I made a mistake.</span></td></tr></table>'''
md2='''<h2>✍️ À toi de jouer : make ou do ?</h2><table>
<tr><td class="n">1</td><td>Can you ___ me a favour?</td></tr><tr><td class="n">2</td><td>I need to ___ a decision today.</td></tr>
<tr><td class="n">3</td><td>She ___ her homework every evening.</td></tr><tr><td class="n">4</td><td>Don't ___ a noise, the baby is sleeping!</td></tr>
<tr><td class="n">5</td><td>I ___ sport three times a week.</td></tr><tr><td class="n">6</td><td>He ___ a lot of money last year.</td></tr>
<tr><td class="n">7</td><td>Who is going to ___ the dishes?</td></tr><tr><td class="n">8</td><td>It's OK to ___ mistakes when you learn.</td></tr></table>
<p class="mu">Réponses : 1. do · 2. make · 3. does · 4. make · 5. do · 6. made · 7. do · 8. make</p>'''
D.append(dict(slug='make-ou-do',date='2026-11-24',title="Make ou Do ?",sub="la règle + 20 expressions à connaître",emoji='🛠️',
 tip="Retiens l'idée : MAKE = je crée quelque chose · DO = je fais une tâche, une activité.",p1=md1,p2=md2))
# ---- Semaine du 25 novembre au 1er décembre 2026 ----
med=[("Doctor","Good morning. Please, have a seat.","goud mor-ning. plîz, hèv eu sît","Bonjour. Asseyez-vous, je vous prie."),
("Sarah","Thank you, doctor.","ssènk you, dok-teur","Merci, docteur."),
("Doctor","What's the problem?","wots zeu pro-bleum ?","Quel est le problème ?"),
("Sarah","I have a headache and a sore throat.","aï hèv eu hè-déïk ènd eu sor ssrôt","J'ai mal à la tête et mal à la gorge."),
("Doctor","How long have you had it?","haou long hèv you hèd it ?","Depuis combien de temps ?"),
("Sarah","Since Monday. I also have a fever.","sinss meun-déï. aï ol-so hèv eu fî-veur","Depuis lundi. J'ai aussi de la fièvre."),
("Doctor","Let me check your temperature.","lèt mî tchèk yor tèm-preu-tcheur","Laissez-moi prendre votre température."),
("Doctor","It's just a bad cold. Nothing serious.","its djeust eu bèd kold. neu-ssing sî-ri-euss","C'est juste un gros rhume. Rien de grave."),
("Sarah","Do I need any medicine?","dou aï nîd è-ni mèd-sinn ?","Ai-je besoin de médicaments ?"),
("Doctor","Take these tablets twice a day, after meals.","téïk zîz tè-bleuts twaïss eu déï, âf-teur mîlz","Prenez ces comprimés deux fois par jour, après les repas."),
("Doctor","And drink a lot of water. Get some rest.","ènd drink eu lot ov wô-teur. guèt seum rèst","Et buvez beaucoup d'eau. Reposez-vous."),
("Sarah","Thank you very much. Goodbye!","ssènk you vè-ri meutch. goud-baï !","Merci beaucoup. Au revoir !")]
D.append(dict(slug='dialogue-medecin',date='2026-11-25',title="Chez le médecin",sub="un dialogue complet, avec la prononciation",emoji='🩺',
 tip="Lis le dialogue à deux : une personne fait Sarah, l'autre fait le médecin. Puis remplace « headache » par « stomachache » (mal au ventre) et recommence !",
 p1=diat(med[:7]),p2=diat(med[7:])+'<h2>📌 Les mots à retenir</h2><table><tr><td><b>headache</b> (hè-déïk) = mal de tête</td><td><b>stomachache</b> (steu-meuk-éïk) = mal au ventre</td></tr><tr><td><b>sore throat</b> (sor ssrôt) = mal de gorge</td><td><b>fever</b> (fî-veur) = fièvre</td></tr><tr><td><b>cough</b> (kof) = toux</td><td><b>a cold</b> (eu kold) = un rhume</td></tr><tr><td><b>tablets</b> (tè-bleuts) = comprimés</td><td><b>prescription</b> (pris-krip-cheun) = ordonnance</td></tr><tr><td><b>I feel sick</b> (aï fîl sik) = je me sens malade</td><td><b>It hurts here</b> (it heurts hîr) = j\'ai mal ici</td></tr></table>'))
cui=[("🔪","knife","naïf","couteau"),("🍴","fork","fork","fourchette"),("🥄","spoon","spoun","cuillère"),("🍽️","plate","pléït","assiette"),("🥣","bowl","bôl","bol"),("🥛","glass","glâss","verre"),("☕","cup","keup","tasse"),("🍳","frying pan","fraï-ing pèn","poêle"),("🍲","pot","pot","marmite"),("🧊","fridge","fridj","frigo"),("🔥","cooker","kou-keur","cuisinière (appareil)"),("♨️","oven","eu-veun","four"),
("🚰","sink","sink","évier"),("🧂","salt","solt","sel"),("🌶️","pepper","pè-peur","poivre / piment"),("🧅","onion","eu-nyeun","oignon"),("🍅","tomato","to-mâ-to","tomate"),("🥔","potato","po-téï-to","pomme de terre"),("🍚","rice","raïss","riz"),("🍗","chicken","tchi-kin","poulet"),("🐟","fish","fich","poisson"),("🥩","meat","mît","viande"),("🫒","oil","oïl","huile"),("🥚","egg","ègg","œuf"),
("✂️","to cut","tou keut","couper"),("🍳","to fry","tou fraï","frire"),("💧","to boil","tou boïl","faire bouillir"),("🥢","to stir","tou steur","remuer"),("🧽","to wash","tou wôch","laver"),("👩‍🍳","to cook","tou kouk","cuisiner")]
D.append(dict(slug='30-mots-cuisine',date='2026-11-26',title="30 mots de la cuisine",sub="ustensiles, aliments et verbes",emoji='🍳',
 tip="Ce soir, en cuisinant, nomme en anglais chaque objet que tu touches : « knife, plate, onion… ». C'est la meilleure façon de les retenir !",
 p1=voct(cui[:24]),p2=voct(cui[24:])+'''<p class="mu">⚠️ Piège : <b>a cooker</b> = la cuisinière (l'appareil) · <b>a cook</b> = le cuisinier (la personne) !</p>
<h2>🍳 Une mini-recette : fried eggs</h2><div class="ex2">Put some <b>oil</b> in the <b>frying pan</b>. Break two <b>eggs</b>. Add <b>salt</b> and <b>pepper</b>. <b>Fry</b> for three minutes. Put the eggs on a <b>plate</b>. Enjoy! 😋</div>
<h2>✍️ Complète !</h2><p>1. I eat soup with a ______ (cuillère) · 2. Put the milk in the ______ (frigo) · 3. ______ the onions (couper) · 4. ______ the water (faire bouillir)</p><p class="mu">Réponses : spoon · fridge · cut · boil</p>'''))
mm1='''<h2>1️⃣ MANY : ce qu'on peut compter</h2><p>Avec un nom au <b>pluriel</b> : des choses qu'on peut compter (1, 2, 3…).</p>
<div class="ex2">How <b>many</b> brothers do you have? · I don't have <b>many</b> friends here. · There aren't <b>many</b> cars today.</div>
<h2>2️⃣ MUCH : ce qu'on ne peut pas compter</h2><p>Avec un nom <b>sans pluriel</b> : l'eau, l'argent, le temps…</p>
<div class="ex2">How <b>much</b> water do you drink? · I don't have <b>much</b> time. · How <b>much</b> is it? (= combien ça coûte ?)</div>
<h2>3️⃣ A LOT OF : marche avec les deux</h2><p>Dans les phrases <b>affirmatives</b>, on dit plutôt <b>a lot of</b>. <i>Much</i> et <i>many</i> s'utilisent surtout dans les <b>questions</b> et les phrases <b>négatives</b>.</p>
<div class="ex2">I have <b>a lot of</b> friends. · She drinks <b>a lot of</b> water.</div>
<p>🔊 <b>many</b> → mè-ni · <b>much</b> → meutch · <b>a lot of</b> → eu lot ov</p>
<h2>⚠️ Les pièges : ces mots ne se comptent pas en anglais</h2><table><tr><td><b>money</b> = argent</td><td><b>bread</b> = pain</td><td><b>information</b> = informations</td></tr><tr><td><b>advice</b> = conseils</td><td><b>homework</b> = devoirs</td><td><b>furniture</b> = meubles</td></tr></table><p class="mu">❌ How many money? → ✅ How much money?</p>'''
mm2='''<h2>✍️ À toi de jouer : much, many ou a lot of ?</h2><table>
<tr><td class="n">1</td><td>How ______ brothers do you have?</td></tr><tr><td class="n">2</td><td>How ______ is this phone?</td></tr>
<tr><td class="n">3</td><td>Sorry, I don't have ______ time today.</td></tr><tr><td class="n">4</td><td>How ______ water do you drink every day?</td></tr>
<tr><td class="n">5</td><td>She doesn't have ______ friends in London.</td></tr><tr><td class="n">6</td><td>We have ______ homework this week!</td></tr>
<tr><td class="n">7</td><td>How ______ eggs do we need for the cake?</td></tr><tr><td class="n">8</td><td>My father drinks ______ coffee.</td></tr></table>
<p class="mu">Réponses : 1. many · 2. much · 3. much · 4. much · 5. many · 6. a lot of · 7. many · 8. a lot of</p>
<h2>🎁 Bonus : a few / a little (un peu, quelques)</h2><div class="ex2"><b>a few</b> friends = quelques amis (on compte) · <b>a little</b> sugar = un peu de sucre (on ne compte pas)</div>
<p class="mu">🔊 a few → eu fyou · a little → eu li-teul</p>'''
D.append(dict(slug='much-many',date='2026-11-27',title="Much ou many ?",sub="la mini-leçon pour dire « beaucoup »",emoji='🔢',
 tip="Pose-toi une seule question : est-ce que je peux compter ? Oui → many · Non → much · Phrase affirmative → a lot of.",p1=mm1,p2=mm2))
dir1=[("Excuse me, where is the bank?","ex-kyouz mî, wèr iz zeu bènk ?","Excusez-moi, où est la banque ?"),
("How can I get to the station?","haou kèn aï guèt tou zeu stéï-cheun ?","Comment aller à la gare ?"),
("Is it far from here?","iz it fâr from hîr ?","C'est loin d'ici ?"),
("Is there a pharmacy near here?","iz zèr eu fâr-meu-si nîr hîr ?","Y a-t-il une pharmacie près d'ici ?"),
("Can you show me on the map?","kèn you cho mî on zeu mèp ?","Pouvez-vous me montrer sur le plan ?")]
dir2=[("Go straight on.","go stréït on","Allez tout droit."),
("Turn left. / Turn right.","teurn lèft / teurn raït","Tournez à gauche. / à droite."),
("Take the second street on the left.","téïk zeu sè-keund strît on zeu lèft","Prenez la 2ᵉ rue à gauche."),
("It's next to the supermarket.","its nèkst tou zeu sou-peur-mâr-kit","C'est à côté du supermarché."),
("It's opposite the church.","its o-peu-zit zeu tcheurtch","C'est en face de l'église."),
("It's between the bank and the hotel.","its bi-twîn zeu bènk ènd zeu ho-tèl","C'est entre la banque et l'hôtel."),
("It's on the corner.","its on zeu kor-neur","C'est au coin de la rue.")]
dir3=[("It's about five minutes on foot.","its eu-baout faïv mi-nits on fout","C'est à environ 5 minutes à pied."),
("You can't miss it!","you kânt miss it !","Vous ne pouvez pas le rater !"),
("Sorry, could you speak more slowly, please?","so-ri, koud you spîk mor slo-li, plîz ?","Pardon, pouvez-vous parler plus lentement ?")]
D.append(dict(slug='demander-son-chemin',date='2026-11-28',title="Demander son chemin",sub="15 phrases pour ne jamais te perdre",emoji='🗺️',
 tip="Apprends d'abord les 5 questions, puis entraîne-toi à comprendre les réponses : gauche, droite, tout droit, à côté de, en face de.",
 p1='<h2>❓ Pour demander</h2>'+table(dir1)+'<h2>➡️ Pour comprendre la réponse</h2>'+table(dir2,start=6),
 p2=table(dir3,start=13)+'''<h2>💬 Mini-dialogue à Londres</h2><div class="ex2">🧳 <b>Tourist:</b> Excuse me, how can I get to the post office?<br>🙋 <b>Man:</b> Go straight on and take the first street on the right. It's next to the bank.<br>🧳 <b>Tourist:</b> Is it far?<br>🙋 <b>Man:</b> No, about three minutes on foot.<br>🧳 <b>Tourist:</b> Thank you so much!</div>
<h2>✍️ Traduis en anglais</h2><p>1. Tournez à droite. · 2. C'est en face de la banque. · 3. C'est loin d'ici ?</p><p class="mu">Réponses : 1. Turn right. · 2. It's opposite the bank. · 3. Is it far from here?</p>'''))
qw=[("What?","wot","quoi ? quel ?","What is your name?"),("Where?","wèr","où ?","Where do you live?"),("When?","wèn","quand ?","When is your birthday?"),
("Who?","hou","qui ?","Who is your teacher?"),("Why?","waï","pourquoi ?","Why are you late? — Because… (bi-koz)"),("How?","haou","comment ?","How are you?"),
("Which?","witch","lequel ? quel ? (choix)","Which colour do you prefer, red or blue?"),("Whose?","houz","à qui ?","Whose bag is this?"),("How much / How many?","haou meutch / haou mè-ni","combien ?","How much is it? · How many children do you have?")]
def qwt(rows):
    h='<table>'
    for k,(w,pr,fr,ex) in enumerate(rows): h+=f'<tr><td class="n">{k+1}</td><td><b>{w}</b><span class="pr">🔊 {pr}</span></td><td class="fr">{fr}</td><td><span class="ex">{ex}</span></td></tr>'
    return h+'</table>'
qw2='''<h2>📌 Les questions avec HOW</h2><table><tr><td><b>How old…?</b> = quel âge</td><td><b>How long…?</b> = combien de temps</td></tr><tr><td><b>How far…?</b> = à quelle distance</td><td><b>How often…?</b> = à quelle fréquence</td></tr></table>'''
qw2b='''<h2>🔎 La structure à retenir</h2><div class="ex2">Mot interrogatif + <b>do / does / did</b> + sujet + verbe → Where <b>do</b> you work? · What <b>does</b> she want?<br>Avec le verbe <b>be</b> : on inverse simplement → Where <b>is</b> the bank? · How old <b>are</b> you?</div>
<table><tr><td><span class="bad">❌ Where you live?</span><span class="good">✅ Where do you live?</span></td><td><span class="bad">❌ What you want?</span><span class="good">✅ What do you want?</span></td></tr></table>'''
qw3='''<h2>✍️ À toi de jouer : trouve le bon mot</h2><table>
<tr><td class="n">1</td><td>______ is your name? — My name is Kevin.</td></tr><tr><td class="n">2</td><td>______ do you live? — In Manchester.</td></tr>
<tr><td class="n">3</td><td>______ are you? — I'm fine, thanks.</td></tr><tr><td class="n">4</td><td>______ is your birthday? — In May.</td></tr>
<tr><td class="n">5</td><td>______ is that man? — He's my uncle.</td></tr><tr><td class="n">6</td><td>______ are you sad? — Because I lost my phone.</td></tr>
<tr><td class="n">7</td><td>______ old are you? — I'm thirty.</td></tr><tr><td class="n">8</td><td>______ shoes are these? — They're Anna's.</td></tr></table>
<p class="mu">Réponses : 1. What · 2. Where · 3. How · 4. When · 5. Who · 6. Why · 7. How · 8. Whose</p>'''
D.append(dict(slug='mots-interrogatifs',date='2026-11-29',title="What, Where, When… ?",sub="les mots pour poser toutes tes questions",emoji='❓',
 tip="Une question en anglais commence presque toujours par l'un de ces mots. Apprends-les par cœur, puis pose 5 questions à un ami aujourd'hui !",
 p1=qwt(qw)+qw2,p2=qw2b+qw3))
days=[("Monday","meun-déï","lundi"),("Tuesday","tyouz-déï","mardi"),("Wednesday","wènz-déï","mercredi"),("Thursday","sseurz-déï","jeudi"),("Friday","fraï-déï","vendredi"),("Saturday","sè-teur-déï","samedi"),("Sunday","seun-déï","dimanche")]
months=[("January","djè-nyou-è-ri"),("February","fè-brou-è-ri"),("March","mârtch"),("April","éï-pril"),("May","méï"),("June","djoun"),("July","djou-laï"),("August","ô-geust"),("September","sèp-tèm-beur"),("October","ok-to-beur"),("November","no-vèm-beur"),("December","di-sèm-beur")]
dt1='<h2>📅 Les 7 jours</h2><table>'+''.join(f'<tr><td><b>{a}</b><span class="pr">🔊 {b}</span></td><td class="fr">{c}</td></tr>' for a,b,c in days)+'</table>'
dt1+='<h2>🗓️ Les 12 mois</h2><table>'+''.join('<tr>'+''.join(f'<td><b>{a}</b><span class="pr">🔊 {b}</span></td>' for a,b in months[i:i+3])+'</tr>' for i in range(0,12,3))+'</table>'
dt1+='<p class="mu">⚠️ En anglais, les jours et les mois prennent <b>toujours une majuscule</b> : Monday, December.</p>'
dt2='''<h2>🥇 Les nombres ordinaux (1er, 2e, 3e…)</h2><table>
<tr><td><b>1st</b> first <span class="pr">🔊 feurst</span></td><td><b>2nd</b> second <span class="pr">🔊 sè-keund</span></td><td><b>3rd</b> third <span class="pr">🔊 sseurd</span></td><td><b>4th</b> fourth <span class="pr">🔊 forss</span></td></tr>
<tr><td><b>5th</b> fifth <span class="pr">🔊 fifs</span></td><td><b>12th</b> twelfth <span class="pr">🔊 twèlfs</span></td><td><b>20th</b> twentieth <span class="pr">🔊 twèn-ti-eus</span></td><td><b>31st</b> thirty-first <span class="pr">🔊 sseur-ti feurst</span></td></tr></table>
<p>Règle : on ajoute <b>-th</b>, sauf pour <b>1st, 2nd, 3rd</b> (et 21st, 22nd, 23rd, 31st).</p>
<h2>🗣️ Dire la date</h2><div class="ex2">✍️ On écrit : <b>1st December</b> ou <b>December 1st</b><br>🗣️ On dit : « <b>the first of December</b> » 🔊 zeu feurst ov di-sèm-beur</div>
<p><b>What's the date today?</b> (wots zeu déït tou-déï ?) — It's the first of December.<br><b>When is your birthday?</b> — It's on the fourteenth of July.</p>
<p>Prépositions : <b>on</b> Monday · <b>on</b> 1st December · <b>in</b> December · <b>in</b> 2026 (twèn-ti twèn-ti siks)</p>
<h2>✍️ Écris ces dates en toutes lettres</h2><p>1. 3/12 · 2. 22/05 · 3. 31/10</p><p class="mu">Réponses : 1. the third of December · 2. the twenty-second of May · 3. the thirty-first of October</p>'''
D.append(dict(slug='dire-la-date',date='2026-11-30',title="Dire la date",sub="jours, mois et nombres ordinaux",emoji='📅',
 tip="Chaque matin, dis la date du jour à voix haute en anglais : « Today is Monday, the first of December ». En une semaine, c'est acquis !",p1=dt1,p2=dt2))
pol=[("Give me water.","Could I have some water, please?","« Could I have… ? » = pourrais-je avoir… ? 🔊 koud aï hèv"),
("I want a coffee.","I'd like a coffee, please.","« I'd like » = je voudrais : bien plus poli que « I want ». 🔊 aïd laïk"),
("Close the door.","Could you close the door, please?","« Could you… ? » transforme un ordre en demande polie."),
("What?","Sorry? / Pardon?","« What? » tout seul paraît impoli. 🔊 so-ri ? / pâr-deun ?"),
("Repeat!","Sorry, could you repeat that, please?","🔊 so-ri, koud you ri-pît zèt, plîz ?"),
("Move!","Excuse me, can I get past?","Pour passer devant quelqu'un. 🔊 ex-kyouz mî, kèn aï guèt pâst ?"),
("Wait.","Just a moment, please.","🔊 djeust eu mo-meunt, plîz"),
("You are wrong.","I'm not sure I agree.","Pour contredire en douceur. 🔊 aïm not chour aï eu-grî"),
("Help me.","Would you mind helping me?","« Would you mind + -ing ? » = ça vous dérangerait de… ? 🔊 woud you maïnd"),
("No.","No, thank you.","Toujours « thank you » après un refus. 🔊 no, ssènk you"),
("I need the bill.","Could we have the bill, please?","🔊 koud wî hèv zeu bil, plîz ?"),
("Bye.","Thanks for your help. Have a nice day!","🔊 ssènks for yor hèlp. hèv eu naïss déï !")]
def polt(rows,s):
    h='<table class="err">'
    for k,(w,r,e) in enumerate(rows): h+=f'<tr><td class="n">{s+k}</td><td><span class="bad" style="text-decoration:none">😬 Trop direct : {w}</span><span class="good">✅ {r}</span><span class="ex">{e}</span></td></tr>'
    return h+'</table>'
D.append(dict(slug='etre-poli-anglais',date='2026-12-01',title="Être poli en anglais",sub="12 phrases trop directes… et la version polie",emoji='🎩',
 tip="En anglais, « please », « could you » et « sorry » sont partout. Une phrase correcte mais trop directe peut paraître impolie : voici comment l'adoucir.",
 p1=polt(pol[:6],1),p2=polt(pol[6:],7)+'<h2>💡 Sorry ou Excuse me ?</h2><div class="ex2"><b>Excuse me</b> = <i>avant</i> de déranger quelqu\'un (pour attirer l\'attention, pour passer).<br><b>Sorry</b> = <i>après</i>, pour s\'excuser (tu as bousculé quelqu\'un, tu es en retard).</div>'))
# ---- Semaine du 2 au 8 décembre 2026 ----
sa1='''<h2>1️⃣ SOME : dans les phrases affirmatives</h2><p><b>Some</b> = « du, de la, des, quelques ». On l'utilise quand on <b>affirme</b> quelque chose.</p>
<div class="ex2">I have <b>some</b> money. · There is <b>some</b> milk in the fridge. · She bought <b>some</b> apples.</div>
<h2>2️⃣ ANY : dans les questions et les négations</h2><p><b>Any</b> = « du, des » dans une <b>question</b>, et « pas de, aucun » dans une phrase <b>négative</b>.</p>
<div class="ex2">Do you have <b>any</b> questions? · There isn't <b>any</b> sugar. · I don't have <b>any</b> brothers.</div>
<h2>3️⃣ L'exception à connaître : offrir et demander poliment</h2><p>Quand on <b>propose</b> ou qu'on <b>demande</b> quelque chose poliment, on garde <b>some</b>, même dans une question.</p>
<div class="ex2">Would you like <b>some</b> tea? (proposer) · Could I have <b>some</b> water, please? (demander)</div>
<p>🔊 <b>some</b> → seum · <b>any</b> → è-ni · <b>Would you like</b> → woud you laïk</p>
<h2>🧩 Les mots de la même famille</h2><table>
<tr><td><b>something</b> <span class="pr">🔊 seum-ssing</span><span class="fr2">quelque chose</span></td><td><b>anything</b> <span class="pr">🔊 è-ni-ssing</span><span class="fr2">quelque chose (?) / rien (–)</span></td></tr>
<tr><td><b>someone</b> <span class="pr">🔊 seum-weun</span><span class="fr2">quelqu'un</span></td><td><b>anyone</b> <span class="pr">🔊 è-ni-weun</span><span class="fr2">quelqu'un (?) / personne (–)</span></td></tr>
<tr><td><b>somewhere</b> <span class="pr">🔊 seum-wèr</span><span class="fr2">quelque part</span></td><td><b>anywhere</b> <span class="pr">🔊 è-ni-wèr</span><span class="fr2">quelque part (?) / nulle part (–)</span></td></tr></table>'''
sa2='''<h2>🔎 Exemples avec la famille SOME / ANY</h2><div class="ex2">I want to eat <b>something</b>. · Is there <b>anything</b> to eat? · I didn't see <b>anyone</b>.<br><b>Someone</b> is at the door! · Let's go <b>somewhere</b> nice. · I can't find my keys <b>anywhere</b>.</div>
<h2>✍️ À toi de jouer : some ou any ?</h2><table>
<tr><td class="n">1</td><td>There is ______ bread on the table.</td></tr><tr><td class="n">2</td><td>Do you have ______ children?</td></tr>
<tr><td class="n">3</td><td>We don't have ______ milk left.</td></tr><tr><td class="n">4</td><td>Would you like ______ coffee?</td></tr>
<tr><td class="n">5</td><td>I bought ______ new shoes yesterday.</td></tr><tr><td class="n">6</td><td>Is there ______ problem?</td></tr>
<tr><td class="n">7</td><td>Could I have ______ water, please?</td></tr><tr><td class="n">8</td><td>She didn't say ______thing.</td></tr></table>
<p class="mu">Réponses : 1. some · 2. any · 3. any · 4. some · 5. some · 6. any · 7. some · 8. anything</p>'''
D.append(dict(slug='some-any',date='2026-12-02',title="Some ou any ?",sub="la mini-leçon pour dire « du, des, quelques »",emoji='🧺',
 tip="La règle de base : phrase affirmative → some · question ou négation → any. Et pour proposer ou demander poliment → some !",p1=sa1,p2=sa2))
hot=[("Receptionist","Good evening. Welcome to the Grand Hotel.","goud îv-ning. wèl-keum tou zeu grènd ho-tèl","Bonsoir. Bienvenue au Grand Hotel."),
("Mark","Hello. I have a reservation. My name is Mark Taylor.","hè-lo. aï hèv eu rè-zeur-véï-cheun. maï néïm iz mârk téï-leur","Bonjour. J'ai une réservation. Je m'appelle Mark Taylor."),
("Receptionist","Yes, Mr Taylor. A single room for three nights?","yèss, miss-teur téï-leur. eu sin-gueul roum for ssrî naïts ?","Oui, M. Taylor. Une chambre simple pour trois nuits ?"),
("Mark","That's right.","zèts raït","C'est exact."),
("Receptionist","Can I see your passport, please?","kèn aï sî yor pâss-port, plîz ?","Puis-je voir votre passeport ?"),
("Mark","Here you are. Is breakfast included?","hîr you âr. iz brèk-feust in-klou-did ?","Le voici. Le petit-déjeuner est-il compris ?"),
("Receptionist","Yes, from 7 to 10 a.m., on the first floor.","yèss, from sè-veun tou tèn éï-èm, on zeu feurst flor","Oui, de 7 h à 10 h, au premier étage."),
("Mark","What's the Wi-Fi password?","wots zeu waï-faï pâss-weurd ?","Quel est le mot de passe du Wi-Fi ?"),
("Receptionist","It's on this card. Here is your key. Room 214.","its on ziss kârd. hîr iz yor kî. roum tou weun for","Il est sur cette carte. Voici votre clé. Chambre 214."),
("Mark","Thank you. What time is check-out?","ssènk you. wot taïm iz tchèk-aout ?","Merci. À quelle heure faut-il libérer la chambre ?"),
("Receptionist","At 11 a.m. Enjoy your stay!","èt i-lè-veun éï-èm. in-djoï yor stéï !","À 11 h. Bon séjour !")]
D.append(dict(slug='dialogue-hotel',date='2026-12-03',title="À l'hôtel",sub="un dialogue complet, avec la prononciation",emoji='🏨',
 tip="Lis le dialogue à deux : une personne fait Mark, l'autre fait la réceptionniste. Puis échangez les rôles et changez le nombre de nuits !",
 p1=diat(hot[:6]),p2=diat(hot[6:])+'<h2>📌 Les mots à retenir</h2><table><tr><td><b>a reservation / a booking</b> = une réservation</td><td><b>a single / double room</b> = chambre simple / double</td></tr><tr><td><b>check-in / check-out</b> = arrivée / départ</td><td><b>the key</b> (kî) = la clé</td></tr><tr><td><b>breakfast included</b> = petit-déj. compris</td><td><b>the lift</b> (lift) = l\'ascenseur</td></tr><tr><td><b>a towel</b> (taou-eul) = une serviette</td><td><b>The air conditioning doesn\'t work.</b> = La clim ne marche pas.</td></tr></table>'))
st1=[("Hi! How's it going?","haï ! haouz it go-ing ?","Salut ! Comment ça va ?"),
("Nice to meet you.","naïss tou mît you","Ravi(e) de te rencontrer."),
("What do you do?","wot dou you dou ?","Qu'est-ce que tu fais dans la vie ?"),
("Where are you from?","wèr âr you from ?","D'où viens-tu ?"),
("How do you know Tom?","haou dou you no tom ?","Comment connais-tu Tom ?"),
("Lovely weather today, isn't it?","leuv-li wè-zeur tou-déï, i-zeunt it ?","Il fait beau aujourd'hui, non ?"),
("What do you do in your free time?","wot dou you dou in yor frî taïm ?","Que fais-tu pendant ton temps libre ?"),
("Did you have a good weekend?","did you hèv eu goud wîk-ènd ?","Tu as passé un bon week-end ?")]
st2=[("Really? That's interesting!","rî-li ? zèts in-trèss-ting !","Vraiment ? C'est intéressant !"),
("Me too! / Me neither.","mî tou ! / mî naï-zeur","Moi aussi ! / Moi non plus."),
("Oh, I see.","o, aï sî","Ah, je vois."),
("It was nice talking to you.","it woz naïss tô-king tou you","C'était sympa de parler avec toi."),
("Let's keep in touch!","lèts kîp in teutch !","Restons en contact !"),
("See you around!","sî you eu-raound !","À un de ces jours !")]
D.append(dict(slug='small-talk',date='2026-12-04',title="Le small talk",sub="14 phrases pour lancer une conversation",emoji='☕',
 tip="Le « small talk », c'est la petite conversation légère : au travail, à une fête, dans une file d'attente. Les anglophones adorent ça !",
 p1='<h2>🚀 Pour lancer la conversation</h2>'+table(st1)+'<h2>👂 Pour réagir et garder le fil</h2>'+table(st2[:3],start=9),
 p2='<h2>👋 Pour terminer poliment</h2>'+table(st2[3:],start=12)+'''<h2>💬 Mini-dialogue à une fête</h2><div class="ex2">🙋‍♀️ <b>Lucy:</b> Hi! I'm Lucy. Nice to meet you.<br>🙋 <b>Ben:</b> Nice to meet you too. I'm Ben. How do you know Tom?<br>🙋‍♀️ <b>Lucy:</b> We work together. What do you do, Ben?<br>🙋 <b>Ben:</b> I'm a nurse. And I love football.<br>🙋‍♀️ <b>Lucy:</b> Really? Me too! Let's keep in touch!</div>
<h2>⚠️ Les sujets à éviter</h2><p>En small talk, on évite l'argent (salaire), la religion et la politique. On préfère : le travail, la météo, le week-end, les loisirs, le sport.</p>
<h2>✍️ Traduis en anglais</h2><p>1. D'où viens-tu ? · 2. Moi aussi ! · 3. C'était sympa de parler avec toi.</p><p class="mu">Réponses : 1. Where are you from? · 2. Me too! · 3. It was nice talking to you.</p>'''))
mai=[("🏠","house","haouss","maison"),("🏢","flat","flèt","appartement"),("🛋️","living room","li-ving roum","salon"),("🛏️","bedroom","bèd-roum","chambre"),("🛁","bathroom","bâss-roum","salle de bain"),("🍳","kitchen","kit-cheun","cuisine"),("🚽","toilet","toï-lit","toilettes"),("🚪","door","dor","porte"),("🪟","window","win-do","fenêtre"),("🧱","wall","wôl","mur"),("🪜","stairs","stèrz","escalier"),("🌳","garden","gâr-deun","jardin"),
("🛋️","sofa","so-feu","canapé"),("🪑","chair","tchèr","chaise"),("🍽️","table","téï-beul","table"),("🛏️","bed","bèd","lit"),("🚿","shower","chaou-eur","douche"),("👔","wardrobe","wor-drob","armoire"),("📺","TV","tî-vî","télé"),("💡","lamp","lèmp","lampe"),("🪞","mirror","mi-reur","miroir"),("🖼️","picture","pik-tcheur","tableau / photo"),("🔑","key","kî","clé"),("❄️","air conditioner","èr keun-di-cheu-neur","climatiseur"),
("🧹","to clean","tou klîn","nettoyer"),("🧺","to tidy up","tou taï-di eup","ranger"),("👕","to do the laundry","tou dou zeu lôn-dri","faire la lessive"),("🛏️","to make the bed","tou méïk zeu bèd","faire le lit"),("🍽️","to do the dishes","tou dou zeu di-chiz","faire la vaisselle"),("😴","to go to bed","tou go tou bèd","aller se coucher")]
D.append(dict(slug='30-mots-maison',date='2026-12-05',title="30 mots de la maison",sub="pièces, meubles et tâches ménagères",emoji='🏠',
 tip="Fais le tour de ta maison et nomme chaque pièce et chaque objet en anglais. Tu peux même coller des petits papiers dessus !",
 p1=voct(mai[:24]),p2=voct(mai[24:])+'''<p class="mu">⚠️ Piège : <b>a flat</b> (UK) = <b>an apartment</b> (US) · <b>the toilet</b> (UK) = <b>the bathroom / restroom</b> (US)</p>
<h2>🏠 Décris ta maison</h2><div class="ex2">I live in a small <b>flat</b>. There are two <b>bedrooms</b>, a <b>living room</b>, a <b>kitchen</b> and a <b>bathroom</b>. My favourite room is the <b>living room</b> because there is a big <b>sofa</b>. 😊</div>
<p>🔊 <b>There is</b> (zèr iz) = il y a (1 chose) · <b>There are</b> (zèr âr) = il y a (plusieurs)</p>
<h2>✍️ Complète !</h2><p>1. I sleep in my ______ (chambre) · 2. Can you ______ (faire la vaisselle)? · 3. Close the ______ (fenêtre), please. · 4. I take a ______ (douche) every morning.</p><p class="mu">Réponses : bedroom · do the dishes · window · shower</p>'''))
qv=[("« Je suis d'accord » :","I am agree","I agree","I'm agreeing","B"),
("« Un conseil » :","an advice","some advices","a piece of advice","C"),
("« Actually » veut dire :","en réalité","actuellement","activement","A"),
("« Une librairie » :","a library","a bookshop","a bookstore and library","B"),
("« Je me suis levé tôt » :","I woke up early","I woked up early","I wake up early","A"),
("« Je fais une erreur » :","I do a mistake","I make a mistake","I have a mistake","B"),
("« J'ai faim » :","I have hunger","I am hungry","I have hungry","B"),
("« Elle a 30 ans » :","She has 30 years","She is 30","She have 30","B"),
("« Sensible » en anglais veut dire :","raisonnable","sensible","sensuel","A"),
("« Assister à une réunion » :","to assist a meeting","to attend a meeting","to watch a meeting","B"),
("« Je suis ici depuis 2 ans » :","I am here since 2 years","I have been here for 2 years","I am here for 2 years","B"),
("« Combien d'argent ? » :","How many money?","How much money?","How lot money?","B"),
("« Il ne travaille pas » :","He don't work","He doesn't works","He doesn't work","C"),
("« Je vais à la maison » :","I go to the home","I'm going home","I'm going to home","B"),
("« Explique-moi » :","Explain me","Explain to me","Explain it me","B")]
qva=' · '.join(f'{i+1}. {r[4]}' for i,r in enumerate(qv))
D.append(dict(slug='quiz-pieges',date='2026-12-06',title="Quiz : les 15 pièges",sub="évites-tu les erreurs des francophones ?",emoji='🧠',
 tip="Pour chaque question, choisis A, B ou C sans regarder les réponses. Compte tes points à la fin, puis relis les explications.",
 p1=quizt(qv[:9],1),p2=quizt(qv[9:],10)+f'''<p class="mu">Réponses : {qva}</p><h2>📊 Ton résultat</h2><table><tr><td><b>0 à 6</b></td><td class="fr">Les pièges du français te jouent des tours : c'est normal, on corrige ça ensemble 💪</td></tr><tr><td><b>7 à 11</b></td><td class="fr">Pas mal ! Encore quelques réflexes à prendre 🔥</td></tr><tr><td><b>12 à 15</b></td><td class="fr">Excellent ! Tu penses déjà en anglais 🏆</td></tr></table>
<h2>💡 Les 3 règles à retenir</h2><div class="ex2">1. On <b>est</b> son âge et sa faim : <i>I am 30 · I am hungry</i>.<br>2. <b>Advice, money, information</b> : pas de pluriel.<br>3. Avec <b>he / she / it</b> : <i>doesn't</i> + verbe sans -s.</div>'''))
rv=[("to wake up","tou wéïk eup","se réveiller","I wake up at 6."),("to get up","tou guèt eup","se lever","I get up at 6:15."),("to take a shower","tou téïk eu chaou-eur","prendre une douche","I take a shower."),("to get dressed","tou guèt drèst","s'habiller","I get dressed quickly."),("to brush my teeth","tou breuch maï tîss","me brosser les dents","I brush my teeth."),("to have breakfast","tou hèv brèk-feust","prendre le petit-déjeuner","I have breakfast at 7."),("to leave home","tou lîv hom","partir de chez moi","I leave home at 7:30."),("to take the bus","tou téïk zeu beuss","prendre le bus","I take the bus to work."),("to start work","tou stârt weurk","commencer le travail","I start work at 8."),("to have lunch","tou hèv leunch","déjeuner","I have lunch at 12:30."),
("to finish work","tou fi-nich weurk","finir le travail","I finish work at 5."),("to come back home","tou keum bèk hom","rentrer à la maison","I come back home at 6."),("to cook dinner","tou kouk di-neur","préparer le dîner","I cook dinner."),("to have dinner","tou hèv di-neur","dîner","We have dinner at 8."),("to watch TV","tou wotch tî-vî","regarder la télé","I watch TV."),("to relax","tou ri-lèks","se détendre","I relax on the sofa."),("to check my phone","tou tchèk maï fon","regarder mon téléphone","I check my phone."),("to read","tou rîd","lire","I read a book."),("to go to bed","tou go tou bèd","aller se coucher","I go to bed at 10."),("to fall asleep","tou fôl eu-slîp","s'endormir","I fall asleep quickly.")]
D.append(dict(slug='routine-20-verbes',date='2026-12-07',title="Ma journée en anglais",sub="20 verbes pour raconter ta routine",emoji='⏰',
 tip="Raconte ta journée à voix haute, du réveil au coucher, avec ces 20 verbes. Et n'oublie pas : avec he / she, on ajoute un -s (she wakes up) !",
 p1=pvt(rv[:11],1),p2=pvt(rv[11:],12)+'''<h2>🗣️ Les mots pour enchaîner</h2><p><b>First</b> (feurst) = d'abord · <b>Then</b> (zèn) = ensuite · <b>After that</b> (âf-teur zèt) = après ça · <b>Finally</b> (faï-neu-li) = enfin</p>
<div class="ex2"><b>First</b>, I wake up at 6. <b>Then</b>, I take a shower and I have breakfast. <b>After that</b>, I take the bus to work. <b>Finally</b>, I go to bed at 10.</div>
<h2>✍️ À toi !</h2><p>Raconte la journée de ta sœur ou de ton frère (attention au -s) : <i>She wakes up at…</i></p>'''))
ms=[("Arriver en retard","Hi Tom, sorry, I'm running 10 minutes late. I'll be there soon.","Salut Tom, désolé, j'ai 10 minutes de retard. J'arrive bientôt."),
("Annuler un rendez-vous","Hello Ms Brown, I'm afraid I have to cancel our meeting tomorrow. I'm very sorry.","Bonjour Mme Brown, je crains de devoir annuler notre réunion de demain. Je suis vraiment désolé(e)."),
("Reporter","Could we move our meeting to Friday at 3 p.m.? Would that work for you?","Pourrait-on déplacer notre réunion à vendredi 15 h ? Cela vous conviendrait-il ?"),
("Confirmer","Hi Anna, just to confirm: we're meeting on Monday at 10 a.m. See you then!","Salut Anna, juste pour confirmer : on se voit lundi à 10 h. À lundi !"),
("Relancer","Hi James, just following up on my last email. Any news?","Salut James, je reviens vers toi au sujet de mon dernier email. Des nouvelles ?"),
("Remercier","Thank you so much for your help today. I really appreciate it.","Merci beaucoup pour ton aide aujourd'hui. Je l'apprécie vraiment."),
("Demander un service","Could you send me the file when you have a moment? Thanks!","Pourrais-tu m'envoyer le fichier quand tu as un moment ? Merci !"),
("Être absent","Hi Sarah, I'm sick today, so I won't come to the office. I'll check my emails.","Salut Sarah, je suis malade aujourd'hui, je ne viendrai pas au bureau. Je regarderai mes emails."),
("Répondre plus tard","Got your message, thanks! I'll get back to you this afternoon.","Bien reçu ton message, merci ! Je te réponds cet après-midi.")]
def mst(rows,s):
    h='<table>'
    for k,(sit,en,fr) in enumerate(rows): h+=f'<tr><td class="n">{s+k}</td><td><span class="pr" style="font-weight:800">{sit}</span><b>{en}</b><span class="fr2">{fr}</span></td></tr>'
    return h+'</table>'
D.append(dict(slug='messages-courts-pro',date='2026-12-08',title="9 messages pros",sub="s'excuser, annuler, relancer… les modèles à copier",emoji='💬',
 tip="Au travail, on écrit beaucoup de petits messages rapides. Copie ces modèles, change juste le nom et l'heure, et c'est envoyé !",
 p1=mst(ms[:5],1),p2=mst(ms[5:],6)+'''<h2>🔊 Les expressions clés à prononcer</h2><table>
<tr><td><b>I'm running late</b><span class="pr">🔊 aïm reu-ning léït</span><span class="fr2">je suis en retard</span></td><td><b>I'm afraid…</b><span class="pr">🔊 aïm eu-fréïd</span><span class="fr2">je crains que… (poli)</span></td></tr>
<tr><td><b>Just following up</b><span class="pr">🔊 djeust fo-lo-ing eup</span><span class="fr2">je reviens vers toi</span></td><td><b>I'll get back to you</b><span class="pr">🔊 aïl guèt bèk tou you</span><span class="fr2">je te recontacte</span></td></tr></table>
<h2>✍️ À toi !</h2><p>Écris un message à ton collègue Mike pour lui dire que tu as 15 minutes de retard.</p><p class="mu">Exemple : Hi Mike, sorry, I'm running 15 minutes late. I'll be there soon.</p>'''))
ps1='''<h2>1️⃣ Verbes réguliers : on ajoute -ed</h2><div class="ex2">work → work<b>ed</b> · play → play<b>ed</b> · watch → watch<b>ed</b><br>live → live<b>d</b> (déjà un -e) · study → stud<b>ied</b> · stop → stop<b>ped</b></div>
<p>🔊 Le <b>-ed</b> se prononce de 3 façons :</p><table>
<tr><td><b>« t »</b> après k, p, s, ch, sh</td><td class="fr">worked (weurkt) · stopped (stopt) · watched (wotcht)</td></tr>
<tr><td><b>« d »</b> après les autres sons</td><td class="fr">played (pléïd) · lived (livd) · called (kôld)</td></tr>
<tr><td><b>« id »</b> seulement après t et d</td><td class="fr">wanted (won-tid) · needed (nî-did)</td></tr></table>
<h2>2️⃣ Verbes irréguliers : à apprendre par cœur</h2><div class="ex2">go → <b>went</b> · see → <b>saw</b> · have → <b>had</b> · buy → <b>bought</b> · eat → <b>ate</b> · come → <b>came</b></div>
<h2>3️⃣ Négation et question : avec DID</h2><table>
<tr><td>➕ I <b>worked</b> yesterday.</td><td class="fr">J'ai travaillé hier.</td></tr>
<tr><td>➖ I <b>didn't work</b> yesterday.</td><td class="fr">Je n'ai pas travaillé hier.</td></tr>
<tr><td>❓ <b>Did</b> you <b>work</b> yesterday?</td><td class="fr">As-tu travaillé hier ?</td></tr></table>
<p>⚠️ Après <b>did / didn't</b>, le verbe revient à la base : <span style="color:#B83A35;text-decoration:line-through">I didn't went</span> → <b>I didn't go</b>.<br>Mots-indices : <i>yesterday, last week, last year, two days ago, in 2020</i>.</p>'''
ps2='''<h2>✍️ À toi de jouer !</h2><p>Mets le verbe au passé :</p><table>
<tr><td class="n">1</td><td>I (visit) my aunt in Boston last summer.</td></tr><tr><td class="n">2</td><td>She (go) to the cinema yesterday.</td></tr>
<tr><td class="n">3</td><td>We (not / watch) the match last night.</td></tr><tr><td class="n">4</td><td>(you / call) Peter this morning?</td></tr>
<tr><td class="n">5</td><td>They (study) English two years ago.</td></tr><tr><td class="n">6</td><td>He (buy) a new car last month.</td></tr>
<tr><td class="n">7</td><td>I (not / eat) breakfast today.</td></tr><tr><td class="n">8</td><td>The film (start) at 8 p.m.</td></tr></table>
<p class="mu">Réponses : 1. visited · 2. went · 3. didn't watch · 4. Did you call · 5. studied · 6. bought · 7. didn't eat · 8. started</p>
<h2>📖 Lis ce petit texte au passé</h2><div class="ex2">Last Saturday, I <b>woke up</b> late. I <b>had</b> breakfast and I <b>called</b> my friend Kate. We <b>went</b> to the market and we <b>bought</b> some fruit. In the evening, we <b>watched</b> a film. I <b>didn't go</b> to bed early! 😄</div>
<h2>🗣️ À toi !</h2><p>Raconte ton dernier week-end en 4 phrases : <i>Last weekend, I…</i></p>'''
D.append(dict(slug='past-simple',date='2026-12-09',title="Parler au passé",sub="la mini-leçon du prétérit (past simple)",emoji='📜',
 tip="Le past simple sert à raconter une action terminée dans le passé : hier, la semaine dernière, en 2020… C'est le temps des histoires !",p1=ps1,p2=ps2))
emo=[("😊","happy","hè-pi","heureux"),("😢","sad","sèd","triste"),("😠","angry","èn-gri","en colère"),("😴","tired","taï-eurd","fatigué"),("😨","scared","skèrd","effrayé"),("🤩","excited","ik-saï-tid","impatient, enthousiaste"),("😬","nervous","neur-veuss","nerveux, stressé"),("😟","worried","weu-rid","inquiet"),("😮","surprised","seur-praïzd","surpris"),("🥱","bored","bord","qui s'ennuie"),("🏅","proud","praoud","fier"),("😒","jealous","djè-leuss","jaloux"),
("🙈","shy","chaï","timide"),("🥺","lonely","lon-li","seul, isolé"),("😌","relaxed","ri-lèkst","détendu"),("🤯","stressed","strèst","stressé"),("😞","disappointed","di-seu-poïn-tid","déçu"),("🙏","grateful","gréït-foul","reconnaissant"),("😕","confused","keun-fyouzd","perdu, confus"),("😳","embarrassed","im-bè-reust","gêné"),("😣","upset","eup-sèt","contrarié, bouleversé"),("🧘","calm","kâm","calme"),("😤","annoyed","eu-noïd","agacé"),("😍","in love","in leuv","amoureux")]
D.append(dict(slug='emotions-anglais',date='2026-12-10',title="Dire ce que tu ressens",sub="24 mots pour parler de tes émotions",emoji='😊',
 tip="Chaque soir, dis en anglais comment tu te sens : « Today, I feel… ». En une semaine, ces mots seront à toi !",
 p1=voct(emo),p2='''<h2>⚠️ Le grand piège : -ED ou -ING ?</h2><table>
<tr><td><b>I'm bored.</b><span class="fr2">Je m'ennuie. (ce que je ressens)</span></td><td><b>It's boring.</b><span class="fr2">C'est ennuyeux. (la cause)</span></td></tr>
<tr><td><b>I'm tired.</b><span class="fr2">Je suis fatigué.</span></td><td><b>It's tiring.</b><span class="fr2">C'est fatigant.</span></td></tr>
<tr><td><b>I'm interested.</b><span class="fr2">Ça m'intéresse.</span></td><td><b>It's interesting.</b><span class="fr2">C'est intéressant.</span></td></tr>
<tr><td><b>I'm excited.</b><span class="fr2">J'ai hâte !</span></td><td><b>It's exciting.</b><span class="fr2">C'est passionnant.</span></td></tr></table>
<p>💡 <b>-ed</b> = ce que tu ressens · <b>-ing</b> = ce qui provoque le sentiment. « I'm boring » veut dire… « je suis ennuyeux » 😅</p>
<h2>🗣️ Les phrases utiles</h2><table>
<tr><td><b>How are you feeling?</b><span class="pr">🔊 haou âr you fî-ling ?</span></td><td class="fr">Comment te sens-tu ?</td></tr>
<tr><td><b>I feel a bit tired.</b><span class="pr">🔊 aï fîl eu bit taï-eurd</span></td><td class="fr">Je me sens un peu fatigué.</td></tr>
<tr><td><b>I'm so happy for you!</b><span class="pr">🔊 aïm so hè-pi for you !</span></td><td class="fr">Je suis si content pour toi !</td></tr>
<tr><td><b>Don't worry!</b><span class="pr">🔊 dont weu-ri !</span></td><td class="fr">Ne t'inquiète pas !</td></tr></table>
<h2>✍️ -ed ou -ing ?</h2><p>1. This film is (bored / boring). · 2. I'm (interested / interesting) in music. · 3. She is (excited / exciting) about her trip.</p><p class="mu">Réponses : boring · interested · excited</p>'''))
bk=[("Clerk","Good morning. How can I help you?","goud mor-ning. haou kèn aï hèlp you ?","Bonjour. Comment puis-je vous aider ?"),
("Sophie","Good morning. I'd like to open a bank account.","goud mor-ning. aïd laïk tou o-peun eu bènk eu-kaount","Bonjour. Je voudrais ouvrir un compte bancaire."),
("Clerk","Of course. A current account or a savings account?","ov korss. eu keu-reunt eu-kaount or eu séï-vingz eu-kaount ?","Bien sûr. Un compte courant ou un compte épargne ?"),
("Sophie","A current account, please. What do you need?","eu keu-reunt eu-kaount, plîz. wot dou you nîd ?","Un compte courant. De quoi avez-vous besoin ?"),
("Clerk","Your passport and a proof of address, like a recent bill.","yor pâss-port ènd eu prouf ov eu-drèss, laïk eu rî-seunt bil","Votre passeport et un justificatif de domicile, comme une facture récente."),
("Sophie","Here they are. When will I get my card?","hîr zéï âr. wèn wil aï guèt maï kârd ?","Les voici. Quand vais-je recevoir ma carte ?"),
("Clerk","In about five working days, with your PIN code.","in eu-baout faïv weur-king déïz, wiz yor pin kod","Dans environ cinq jours ouvrés, avec votre code PIN."),
("Sophie","Can I transfer money online?","kèn aï trèns-feur meu-ni on-laïn ?","Puis-je faire des virements en ligne ?"),
("Clerk","Yes, with our mobile app. I'll help you set it up.","yèss, wiz aour mo-baïl èp. aïl hèlp you sèt it eup","Oui, avec notre appli. Je vais vous aider à l'installer."),
("Sophie","Perfect. Thank you for your help!","peur-fikt. ssènk you for yor hèlp !","Parfait. Merci pour votre aide !"),
("Clerk","You're welcome. Have a nice day!","yor wèl-keum. hèv eu naïss déï !","Je vous en prie. Bonne journée !")]
D.append(dict(slug='dialogue-banque',date='2026-12-11',title="À la banque",sub="un dialogue complet, avec la prononciation",emoji='🏦',
 tip="Lis le dialogue à deux : une personne fait Sophie, l'autre fait l'employé de banque. Puis échangez les rôles !",
 p1=diat(bk[:6]),p2=diat(bk[6:])+'''<h2>📌 Les mots à retenir</h2><table>
<tr><td><b>to withdraw</b> (wiz-drô) = retirer</td><td><b>to deposit</b> (di-po-zit) = déposer</td></tr>
<tr><td><b>a cash machine / ATM</b> (éï-tî-èm) = un distributeur</td><td><b>the balance</b> (bè-leunss) = le solde</td></tr>
<tr><td><b>a transfer</b> (trèns-feur) = un virement</td><td><b>fees</b> (fîz) = les frais</td></tr>
<tr><td><b>a loan</b> (lon) = un prêt</td><td><b>to save money</b> (séïv meu-ni) = économiser</td></tr></table>
<h2>✍️ Traduis en anglais</h2><p>1. Je voudrais retirer de l'argent. · 2. Quel est mon solde ? · 3. Y a-t-il des frais ?</p><p class="mu">Réponses : 1. I'd like to withdraw some money. · 2. What's my balance? · 3. Are there any fees?</p>'''))
nb='''<h2>⚠️ Le piège n°1 : 13 ou 30 ?</h2><p>Tout est dans l'accent : <b>-TEEN</b> se dit long et fort à la fin, <b>-ty</b> est court.</p><table class="vb"><tr><th></th><th>-teen (13 à 19)</th><th>-ty (30 à 90)</th></tr>
<tr><td class="n">3</td><td><b>13</b> thirteen <span class="pr">🔊 seur-TÎN</span></td><td><b>30</b> thirty <span class="pr">🔊 SEUR-ti</span></td></tr>
<tr><td class="n">4</td><td><b>14</b> fourteen <span class="pr">🔊 for-TÎN</span></td><td><b>40</b> forty <span class="pr">🔊 FOR-ti</span></td></tr>
<tr><td class="n">5</td><td><b>15</b> fifteen <span class="pr">🔊 fif-TÎN</span></td><td><b>50</b> fifty <span class="pr">🔊 FIF-ti</span></td></tr>
<tr><td class="n">6</td><td><b>16</b> sixteen <span class="pr">🔊 siks-TÎN</span></td><td><b>60</b> sixty <span class="pr">🔊 SIKS-ti</span></td></tr>
<tr><td class="n">7</td><td><b>17</b> seventeen <span class="pr">🔊 sè-veun-TÎN</span></td><td><b>70</b> seventy <span class="pr">🔊 SÈ-veun-ti</span></td></tr>
<tr><td class="n">8</td><td><b>18</b> eighteen <span class="pr">🔊 éï-TÎN</span></td><td><b>80</b> eighty <span class="pr">🔊 ÉÏ-ti</span></td></tr>
<tr><td class="n">9</td><td><b>19</b> nineteen <span class="pr">🔊 naïn-TÎN</span></td><td><b>90</b> ninety <span class="pr">🔊 NAÏN-ti</span></td></tr></table>
<p>Et aussi : <b>11</b> eleven (i-lè-veun) · <b>12</b> twelve (twèlv) · <b>20</b> twenty (twèn-ti) · <b>21</b> twenty-one</p>
<h2>💯 Les grands nombres</h2><table>
<tr><td><b>100</b> a hundred <span class="pr">🔊 eu heun-dreud</span></td><td><b>1,000</b> a thousand <span class="pr">🔊 eu ssaou-zeund</span></td></tr>
<tr><td><b>250</b> two hundred <u>and</u> fifty <span class="pr">🔊 tou heun-dreud ènd fif-ti</span></td><td><b>1,000,000</b> a million <span class="pr">🔊 eu mi-lyeun</span></td></tr></table>
<p>⚠️ Pas de -s : <b>two hundred</b>, <b>five thousand</b> (jamais <i>two hundreds</i>).</p>'''
nb2='''<h2>🔎 Virgule ou point ? C'est l'inverse du français !</h2><div class="ex2"><b>1,500</b> = mille cinq cents (one thousand five hundred)<br><b>2.5</b> = deux virgule cinq (two <b>point</b> five)</div>
<h2>📞 Dire un numéro de téléphone</h2><p>On dit les chiffres <b>un par un</b>. Le <b>0</b> se dit « oh » (o), et deux chiffres pareils : <b>double</b>.</p>
<div class="ex2">07 55 81 → <b>oh seven, double five, eight one</b><br>🔊 o sè-veun, deu-beul faïv, éït weun</div>
<h2>💷 Dire un prix</h2><table>
<tr><td><b>£4.99</b></td><td class="fr">four ninety-nine / four pounds ninety-nine</td></tr>
<tr><td><b>$25</b></td><td class="fr">twenty-five dollars</td></tr>
<tr><td><b>€3.50</b></td><td class="fr">three euros fifty</td></tr></table>
<h2>📅 Dire une année</h2><p>On coupe en deux : <b>1999</b> = nineteen ninety-nine · <b>2026</b> = twenty twenty-six · <b>2005</b> = two thousand and five</p>
<h2>✍️ Écris en lettres</h2><p>1. 15 · 2. 50 · 3. 300 · 4. 1,200 · 5. 3.5</p><p class="mu">Réponses : 1. fifteen · 2. fifty · 3. three hundred · 4. one thousand two hundred · 5. three point five</p>'''
D.append(dict(slug='nombres-anglais',date='2026-12-12',title="Les nombres en anglais",sub="13 ou 30 ? prix, téléphone, années…",emoji='💯',
 tip="Les nombres sont partout : prix, heures, numéros, dates. Entraîne-toi à lire à voix haute les prix et les numéros que tu vois dans la journée !",p1=nb,p2=nb2))
xm=[("🎄","Christmas tree","kriss-meuss trî","sapin de Noël"),("🎁","present / gift","prè-zeunt / guift","cadeau"),("🎅","Father Christmas","fâ-zeur kriss-meuss","le Père Noël (UK)"),("🎅","Santa Claus","sèn-teu klôz","le Père Noël (US)"),("⭐","star","stâr","étoile"),("🕯️","candle","kèn-deul","bougie"),("✨","decorations","dè-ko-réï-cheunz","décorations"),("💡","lights","laïts","guirlandes lumineuses"),("🔔","bell","bèl","cloche"),("👼","angel","éïn-djeul","ange"),("❄️","snow","sno","neige"),("🦌","reindeer","réïn-dîr","renne"),
("🌙","Christmas Eve","kriss-meuss îv","la veille de Noël (24)"),("☀️","Christmas Day","kriss-meuss déï","le jour de Noël (25)"),("🥂","New Year's Eve","nyou yîrz îv","la Saint-Sylvestre"),("🎆","fireworks","faï-eur-weurks","feux d'artifice"),("💌","card","kârd","carte de vœux"),("🎀","to wrap","tou rèp","emballer"),("🎉","to celebrate","tou sè-li-bréït","fêter"),("🦃","turkey","teur-ki","dinde"),("🎶","carol","kè-reul","chant de Noël"),("👨‍👩‍👧","family","fè-mi-li","famille")]
D.append(dict(slug='noel-en-anglais',date='2026-12-13',title="Noël en anglais",sub="22 mots + les vœux à envoyer",emoji='🎄',
 tip="Cette année, envoie tes vœux de Noël et de Nouvel An en anglais : tes amis vont être surpris ! Les modèles sont en page 2.",
 p1=voct(xm),p2='''<h2>🎉 Les vœux à connaître</h2><table>
<tr><td><b>Merry Christmas!</b><span class="pr">🔊 mè-ri kriss-meuss !</span></td><td class="fr">Joyeux Noël !</td></tr>
<tr><td><b>Happy New Year!</b><span class="pr">🔊 hè-pi nyou yîr !</span></td><td class="fr">Bonne année !</td></tr>
<tr><td><b>Happy holidays! / Season's greetings!</b><span class="pr">🔊 hè-pi ho-li-déïz ! / sî-zeunz grî-tingz !</span></td><td class="fr">Joyeuses fêtes !</td></tr>
<tr><td><b>All the best for 2027!</b><span class="pr">🔊 ôl zeu bèst for twèn-ti twèn-ti sè-veun !</span></td><td class="fr">Tous mes vœux pour 2027 !</td></tr>
<tr><td><b>Thank you for the lovely present.</b><span class="pr">🔊 ssènk you for zeu leuv-li prè-zeunt</span></td><td class="fr">Merci pour ce joli cadeau.</td></tr></table>
<h2>💌 Le modèle de carte à copier</h2><div class="ex2">Dear Emily,<br>Merry Christmas and a Happy New Year! 🎄<br>I hope 2027 brings you joy, good health and success.<br>Thank you for your friendship this year.<br>Lots of love,<br>Your name</div>
<p class="mu">⚠️ « Merry » s'utilise seulement avec Christmas. Pour le Nouvel An, on dit toujours <b>Happy</b> New Year.</p>
<h2>✍️ Traduis en anglais</h2><p>1. Joyeux Noël à toi et à ta famille ! · 2. Bonne année 2027 !</p><p class="mu">Réponses : 1. Merry Christmas to you and your family! · 2. Happy New Year 2027!</p>'''))
vy=[("very good","excellent","èk-seu-leunt","excellent"),("very bad","terrible","tè-ri-beul","horrible"),("very big","huge","hyoudj","énorme"),("very small","tiny","taï-ni","minuscule"),("very tired","exhausted","ig-zôs-tid","épuisé"),("very happy","delighted","di-laï-tid","ravi"),("very hungry","starving","stâr-ving","affamé"),("very cold","freezing","frî-zing","glacial"),("very hot","boiling","boï-ling","brûlant"),("very beautiful","gorgeous","gor-djeuss","magnifique"),
("very funny","hilarious","hi-lè-ri-euss","hilarant"),("very scared","terrified","tè-ri-faïd","terrifié"),("very angry","furious","fyou-ri-euss","furieux"),("very clean","spotless","spot-leuss","impeccable"),("very interesting","fascinating","fè-si-néï-ting","passionnant"),("very tasty","delicious","di-li-cheuss","délicieux")]
def vyt(rows,s):
    h='<table>'
    for k,(a,b,pr,fr) in enumerate(rows): h+=f'<tr><td class="n">{s+k}</td><td><span class="bad">{a}</span><b>{b}</b><span class="pr">🔊 {pr}</span></td><td class="fr">{fr}</td></tr>'
    return h+'</table>'
D.append(dict(slug='remplacer-very',date='2026-12-14',title="Arrête de dire « very »",sub="16 mots plus forts pour parler comme un natif",emoji='🚀',
 tip="« Very good », « very big »… c'est correct, mais ça fait débutant. Remplace « very + adjectif » par UN seul mot fort et ton anglais monte d'un niveau !",
 p1=vyt(vy[:9],1),p2=vyt(vy[9:],10)+'''<h2>⚠️ La règle d'or</h2><p>Ces mots sont déjà « très » forts : on ne dit <b>jamais</b> <span style="color:#B83A35;text-decoration:line-through">very exhausted</span>. Pour insister, on utilise <b>absolutely</b> (èb-seu-lout-li) ou <b>really</b> (rî-li) :</p>
<div class="ex2">The food was <b>absolutely delicious</b>! · I'm <b>really exhausted</b> today.</div>
<h2>✍️ Remplace « very »</h2><p>1. The house is very big. · 2. I'm very hungry. · 3. The film was very funny. · 4. It's very cold today.</p><p class="mu">Réponses : 1. huge · 2. starving · 3. hilarious · 4. freezing</p>'''))
mt1=[("Let's get started.","lèts guèt stâr-tid","Commençons."),("Thank you all for coming.","ssènk you ôl for keu-ming","Merci à tous d'être venus."),("The aim of this meeting is to…","zi éïm ov ziss mî-ting iz tou","Le but de cette réunion est de…")]
mt2=[("In my opinion, …","in maï o-pi-nyeun","À mon avis, …"),("I agree with you.","aï eu-grî wiz you","Je suis d'accord avec toi."),("I'm not sure I agree.","aïm not chour aï eu-grî","Je ne suis pas sûr d'être d'accord."),("That's a good point.","zèts eu goud poïnt","C'est une bonne remarque.")]
mt3=[("Could you repeat that, please?","koud you ri-pît zèt, plîz ?","Pourriez-vous répéter ?"),("What do you mean by…?","wot dou you mîn baï ?","Qu'entendez-vous par… ?"),("Sorry to interrupt, but…","so-ri tou in-teu-reupt, beut","Désolé de vous interrompre, mais…"),("Can I add something?","kèn aï èd seum-ssing ?","Puis-je ajouter quelque chose ?")]
mt4=[("Let's sum up.","lèts seum eup","Résumons."),("So, the next step is…","so, zeu nèkst stèp iz","Donc, la prochaine étape est…"),("Who is going to do this?","hou iz go-ing tou dou ziss ?","Qui va s'en occuper ?"),("Let's meet again next week.","lèts mît eu-guèn nèkst wîk","Revoyons-nous la semaine prochaine."),("Thanks, everyone.","ssènks, è-vri-weun","Merci à tous.")]
D.append(dict(slug='reunion-en-anglais',date='2026-12-15',title="La réunion en anglais",sub="16 phrases pour participer sans stress",emoji='👥',
 tip="En réunion, pas besoin de longs discours : quelques phrases bien choisies suffisent pour donner ton avis, poser une question ou conclure.",
 p1='<h2>🚀 Ouvrir la réunion</h2>'+table(mt1)+'<h2>💬 Donner son avis</h2>'+table(mt2,start=4)+'<h2>❓ Demander, clarifier</h2>'+table(mt3,start=8),
 p2='<h2>✅ Conclure</h2>'+table(mt4,start=12)+'''<h2>📌 Les mots à retenir</h2><table>
<tr><td><b>the agenda</b> (eu-djèn-deu) = l'ordre du jour</td><td><b>the minutes</b> (mi-nits) = le compte rendu</td></tr>
<tr><td><b>to postpone</b> (post-pon) = reporter</td><td><b>a deadline</b> (dèd-laïn) = une date limite</td></tr></table>
<h2>🎬 Mini-dialogue</h2><div class="ex2">👨‍💼 <b>Mr Harris:</b> Let's get started. The aim of this meeting is to plan the new project.<br>👩‍💼 <b>Emily:</b> In my opinion, we need more time.<br>👨 <b>David:</b> I agree with you. Can I add something? The deadline is too short.<br>👨‍💼 <b>Mr Harris:</b> That's a good point. Let's meet again next week. Thanks, everyone.</div>'''))
# ---------- Semaine 7 : 16 au 22 décembre ----------
def cmpt(rows):
    h='<table class="vb"><tr><th>Adjectif</th><th>Comparatif</th><th>Superlatif</th><th>Français</th></tr>'
    for a,b,c,d in rows: h+=f'<tr><td><b>{a}</b></td><td>{b}</td><td>{c}</td><td class="fr">{d}</td></tr>'
    return h+'</table>'
D.append(dict(slug='comparatifs',date='2026-12-16',title="Plus grand, le plus grand",sub="la mini-leçon des comparatifs et superlatifs",emoji='📏',
 tip="Pour comparer en anglais, tout dépend de la longueur de l'adjectif : mot court → -er / -est ; mot long → more / the most. C'est tout !",
 p1='''<h2>1️⃣ Mots courts (1 syllabe) : -er / the -est</h2>'''+cmpt([("tall","taller","the tallest","grand"),("cheap","cheaper","the cheapest","bon marché"),("nice","nicer","the nicest","sympa"),("big","bigger","the biggest","grand, gros"),("hot","hotter","the hottest","chaud")])+
'''<p class="mu">⚠️ Consonne – voyelle – consonne : on double la dernière lettre (big → bi<b>gg</b>er).</p>
<h2>2️⃣ Mots en -y : -ier / the -iest</h2>'''+cmpt([("happy","happier","the happiest","heureux"),("easy","easier","the easiest","facile"),("busy","busier","the busiest","occupé")])+
'''<h2>3️⃣ Mots longs : more / the most</h2>'''+cmpt([("expensive","more expensive","the most expensive","cher"),("beautiful","more beautiful","the most beautiful","beau"),("interesting","more interesting","the most interesting","intéressant")])+
'''<h2>4️⃣ Les irréguliers (à connaître par cœur)</h2>'''+cmpt([("good","better","the best","bon → meilleur"),("bad","worse","the worst","mauvais → pire"),("far","further","the furthest","loin")]),
 p2='''<h2>🔎 Les petits mots qui vont avec</h2><table>
<tr><td><b>than</b><span class="pr">🔊 zèn</span></td><td class="fr">que (comparaison)</td><td>London is <b>bigger than</b> Bristol.</td></tr>
<tr><td><b>as … as</b><span class="pr">🔊 èz … èz</span></td><td class="fr">aussi … que</td><td>Tom is <b>as tall as</b> his father.</td></tr>
<tr><td><b>not as … as</b><span class="pr">🔊 not èz … èz</span></td><td class="fr">moins … que</td><td>This phone is <b>not as expensive as</b> that one.</td></tr>
<tr><td><b>the … in</b></td><td class="fr">le plus … de</td><td>It's <b>the tallest</b> building <b>in</b> the city.</td></tr></table>
<h2>⚠️ Les erreurs à éviter</h2>'''+errt([("She is more tall than me.","She is taller than me.","Mot court : on ajoute -er, sans « more »."),("It's more better.","It's better.","« Better » est déjà un comparatif."),("He is older that me.","He is older than me.","« Que » se dit <i>than</i>, pas <i>that</i>."),("The more beautiful city of the world","The most beautiful city in the world","Superlatif : <i>the most</i> … <i>in</i>.")],1)+
'''<h2>✍️ À toi !</h2><p>1. A car is (fast) ______ than a bike. · 2. This is (good) ______ restaurant in town. · 3. English is (easy) ______ than you think! · 4. It's (expensive) ______ hotel in New York. · 5. Today is (hot) ______ than yesterday.</p>
<p class="mu">Réponses : 1. faster · 2. the best · 3. easier · 4. the most expensive · 5. hotter</p>'''))
fam=[("👩","mother / mum","meu-zeur / meum","mère / maman"),("👨","father / dad","fâ-zeur / dèd","père / papa"),("👫","parents","pè-reunts","les parents (père et mère)"),("👦","son","seun","fils"),("👧","daughter","dô-teur","fille (enfant)"),("🧒","brother","breu-zeur","frère"),("👧","sister","sis-teur","sœur"),("👬","siblings","si-blingz","frères et sœurs"),("🤵","husband","heuz-beund","mari"),("👰","wife","waïf","épouse"),("👵","grandmother","grèn-meu-zeur","grand-mère"),("👴","grandfather","grèn-fâ-zeur","grand-père"),
("👶","grandchildren","grèn-tchil-dreun","petits-enfants"),("🧔","uncle","eun-keul","oncle"),("👩‍🦱","aunt","ânt","tante"),("🧑","cousin","keu-zeun","cousin / cousine"),("👦","nephew","nè-fyou","neveu"),("👧","niece","nîss","nièce"),("👯","twins","twinz","jumeaux"),("👤","only child","on-li tchaïld","enfant unique"),("💍","mother-in-law","meu-zeur in lô","belle-mère (mère du conjoint)"),("🤝","brother-in-law","breu-zeur in lô","beau-frère"),("🏠","stepmother","stèp-meu-zeur","belle-mère (nouvelle femme du père)"),("🌳","relatives","rè-leu-tivz","les proches, la famille")]
D.append(dict(slug='famille-anglais',date='2026-12-17',title="La famille en anglais",sub="24 mots + les phrases pour la présenter",emoji='👨‍👩‍👧',
 tip="Les fêtes, c'est le moment des réunions de famille ! Entraîne-toi à présenter ta famille en anglais avec le modèle de la page 2.",
 p1=voct(fam),p2='''<h2>⚠️ Le piège : parents ≠ parents</h2><p>En anglais, <b>parents</b> = seulement ton père et ta mère. Pour « toute la famille, les proches », on dit <b>relatives</b> (rè-leu-tivz).</p>
<div class="ex2">❌ All my parents came to the wedding. → ✅ All my <b>relatives</b> came to the wedding.</div>
<h2>🗣️ Les phrases utiles</h2>'''+table([("Do you have any brothers or sisters?","dou you hèv è-ni breu-zeurz or sis-teurz ?","As-tu des frères et sœurs ?"),("I'm an only child.","aïm eun on-li tchaïld","Je suis enfant unique."),("I have two older sisters.","aï hèv tou ol-deur sis-teurz","J'ai deux sœurs plus âgées."),("My brother is younger than me.","maï breu-zeur iz yeun-gueur zèn mi","Mon frère est plus jeune que moi."),("How many children do you have?","haou mè-ni tchil-dreun dou you hèv ?","Combien d'enfants as-tu ?"),("We're a big family.","wîr eu big fè-mi-li","Nous sommes une grande famille.")])+
'''<h2>💬 Le modèle pour te présenter</h2><div class="ex2">Hi! My name is Laura. I come from a big family. I have one brother and two sisters. My brother, Ryan, is older than me. I'm married and my husband's name is Mark. We have two children: a son and a daughter.</div>
<h2>✍️ Traduis en anglais</h2><p>1. Ma tante est la sœur de ma mère. · 2. J'ai trois cousins. · 3. Elle est enfant unique.</p><p class="mu">Réponses : 1. My aunt is my mother's sister. · 2. I have three cousins. · 3. She's an only child.</p>'''))
tx=[("Daniel","Hello! Are you free?","hè-lo ! âr you frî ?","Bonjour ! Vous êtes libre ?"),
("Driver","Yes, hop in! Where to?","yèss, hop in ! wèr tou ?","Oui, montez ! Vous allez où ?"),
("Daniel","To the Grand Hotel on Queen Street, please.","tou zeu grènd ho-tèl on kwîn strît, plîz","À l'hôtel Grand, rue Queen, s'il vous plaît."),
("Driver","No problem. Can you put your seatbelt on, please?","no pro-bleum. kèn you pout yor sît-bèlt on, plîz ?","Pas de problème. Pouvez-vous attacher votre ceinture ?"),
("Daniel","Sure. How long will it take?","chour. haou long wil it téïk ?","Bien sûr. Combien de temps ça va prendre ?"),
("Driver","About twenty minutes. The traffic is heavy today.","eu-baout twèn-ti mi-nits. zeu trè-fik iz hè-vi tou-déï","Environ vingt minutes. Il y a beaucoup de circulation aujourd'hui."),
("Daniel","Could you turn on the air conditioning, please?","koud you teurn on zi èr keun-di-cheu-ning, plîz ?","Pourriez-vous mettre la clim, s'il vous plaît ?"),
("Driver","Of course. … Here we are. That's the Grand Hotel.","ov korss. … hîr wi âr. zèts zeu grènd ho-tèl","Bien sûr. … Nous y voilà. C'est l'hôtel Grand."),
("Daniel","Great! How much is it?","gréït ! haou meutch iz it ?","Super ! C'est combien ?"),
("Driver","That's eighteen pounds fifty.","zèts éï-tîn paoundz fif-ti","Ça fait dix-huit livres cinquante."),
("Daniel","Here's twenty. Keep the change!","hîrz twèn-ti. kîp zeu tchéïndj !","Voici vingt. Gardez la monnaie !"),
("Driver","Thank you very much. Have a good stay!","ssènk you vè-ri meutch. hèv eu goud stéï !","Merci beaucoup. Bon séjour !")]
D.append(dict(slug='dialogue-taxi',date='2026-12-18',title="Dans un taxi",sub="un dialogue complet, avec la prononciation",emoji='🚕',
 tip="Lis le dialogue à deux : une personne fait Daniel, l'autre fait le chauffeur. Puis remplace l'adresse par un autre lieu et recommence !",
 p1=diat(tx[:7]),p2=diat(tx[7:])+'''<h2>📌 Les mots à retenir</h2><table>
<tr><td><b>Where to?</b> (wèr tou) = Vous allez où ?</td><td><b>the fare</b> (fèr) = le prix de la course</td></tr>
<tr><td><b>a seatbelt</b> (sît-bèlt) = une ceinture</td><td><b>traffic</b> (trè-fik) = la circulation</td></tr>
<tr><td><b>Keep the change</b> (kîp zeu tchéïndj) = Gardez la monnaie</td><td><b>Can you stop here?</b> (kèn you stop hîr) = Arrêtez-vous ici</td></tr>
<tr><td><b>a receipt</b> (ri-sît) = un reçu</td><td><b>the airport</b> (èr-port) = l'aéroport</td></tr></table>
<h2>✍️ Traduis en anglais</h2><p>1. À l'aéroport, s'il vous plaît. · 2. C'est combien ? · 3. Pouvez-vous vous arrêter ici ? · 4. Puis-je avoir un reçu ?</p><p class="mu">Réponses : 1. To the airport, please. · 2. How much is it? · 3. Can you stop here? · 4. Can I have a receipt, please?</p>'''))
uk=[("appartement","flat","flèt","apartment","eu-pârt-meunt"),("ascenseur","lift","lift","elevator","è-li-véï-teur"),("vacances","holiday","ho-li-déï","vacation","véï-kéï-cheun"),("biscuit","biscuit","bis-kit","cookie","kou-ki"),("frites","chips","tchips","French fries","frèntch fraïz"),("chips (paquet)","crisps","krisps","chips","tchips"),("téléphone portable","mobile phone","mo-baïl fon","cell phone","sèl fon"),("essence","petrol","pè-treul","gas","guèss"),("autoroute","motorway","mo-teur-wéï","highway","haï-wéï"),("métro","underground / tube","eun-deur-graound / tyoub","subway","seub-wéï"),
("pantalon","trousers","traou-zeurz","pants","pènts"),("poubelle, ordures","rubbish","reu-bich","trash","trèch"),("file d'attente","queue","kyou","line","laïn"),("football","football","fout-bôl","soccer","so-keur"),("automne","autumn","ô-teum","fall","fôl"),("bonbons","sweets","swîts","candy","kèn-di"),("film","film","film","movie","mou-vi"),("magasin","shop","chop","store","stor"),("l'addition","the bill","zeu bil","the check","zeu tchèk"),("rez-de-chaussée","ground floor","graound flor","first floor","feurst flor")]
def ukt(rows,s):
    h='<table class="vb"><tr><th></th><th>Français</th><th>🇬🇧 UK</th><th>🇺🇸 US</th></tr>'
    for k,(fr,a,pa,b,pb) in enumerate(rows): h+=f'<tr><td class="n">{s+k}</td><td class="fr">{fr}</td><td><b>{a}</b><span class="pr">🔊 {pa}</span></td><td><b>{b}</b><span class="pr">🔊 {pb}</span></td></tr>'
    return h+'</table>'
D.append(dict(slug='anglais-uk-us',date='2026-12-19',title="Anglais UK ou US ?",sub="20 mots qui changent selon le pays",emoji='🇬🇧',
 tip="Les Britanniques et les Américains se comprennent très bien… mais n'utilisent pas toujours les mêmes mots ! Les deux versions sont correctes : choisis-en une et reste cohérent.",
 p1=ukt(uk[:11],1),p2=ukt(uk[11:],12)+'''<h2>⚠️ Le piège des « chips »</h2><p>À Londres, <b>chips</b> = des frites 🍟. À New York, <b>chips</b> = des chips en paquet. Et au Royaume-Uni, le « first floor » est… le 1er étage, pas le rez-de-chaussée !</p>
<h2>✏️ L'orthographe change aussi</h2><table>
<tr><td>🇬🇧 colo<b>u</b>r, favo<b>u</b>rite</td><td>🇺🇸 color, favorite</td></tr>
<tr><td>🇬🇧 cent<b>re</b>, theat<b>re</b></td><td>🇺🇸 cent<b>er</b>, theat<b>er</b></td></tr>
<tr><td>🇬🇧 organi<b>s</b>e, reali<b>s</b>e</td><td>🇺🇸 organi<b>z</b>e, reali<b>z</b>e</td></tr></table>
<h2>✍️ Version américaine ?</h2><p>1. Let's take the lift. · 2. I'm going on holiday. · 3. Can we have the bill, please?</p><p class="mu">Réponses : 1. Let's take the elevator. · 2. I'm going on vacation. · 3. Can we have the check, please?</p>'''))
qt=[("I ___ to work every day.","go","going","am go","A"),("Look! It ___ .","rains","is raining","rain","B"),("Yesterday, we ___ a film.","watch","watched","have watch","B"),("She ___ TV at the moment.","watches","is watching","watched","B"),("Don't worry, I ___ you tomorrow.","call","will call","called","B"),("Did you ___ Tom last week?","see","saw","seen","A"),("He ___ like coffee.","don't","doesn't","isn't","B"),("Look at those clouds! It ___ rain.","is going to","will to","goes to","A"),
("When I was a child, I ___ in Manchester.","live","lived","was live","B"),("___ you speak English?","Do","Are","Does","A"),("I have lived here ___ 2020.","for","since","during","B"),("We ___ at home last night.","was","were","are","B"),("Have you ever ___ to London?","be","been","went","B"),("What ___ you doing now?","do","are","is","B"),("Next year, I ___ thirty.","am","will be","was","B")]
qta=' · '.join(f'{i+1}. {r[4]}' for i,r in enumerate(qt))
D.append(dict(slug='quiz-temps',date='2026-12-20',title="Quiz : présent, passé ou futur ?",sub="15 questions pour tester tes temps",emoji='⏳',
 tip="Réponds sans regarder la correction, compte tes points, puis lis les explications : c'est là que tu progresses !",
 p1=quizt(qt[:10],1),p2=quizt(qt[10:],11)+f'''<p class="mu">Réponses : {qta}</p>
<h2>💡 Les explications express</h2><table>
<tr><td><b>Habitude</b> (every day)</td><td class="fr">present simple : I <b>go</b>, he <b>doesn't</b> like</td></tr>
<tr><td><b>En ce moment</b> (now, look!)</td><td class="fr">present continuous : it <b>is raining</b></td></tr>
<tr><td><b>Passé terminé</b> (yesterday, last…)</td><td class="fr">past simple : we <b>watched</b>, we <b>were</b> · après <i>did</i> : base (see)</td></tr>
<tr><td><b>Depuis / expérience</b></td><td class="fr">present perfect : I have lived here <b>since</b> 2020 · have you ever <b>been</b></td></tr>
<tr><td><b>Futur</b></td><td class="fr"><b>will</b> (décision, promesse, fait futur) · <b>going to</b> (on voit que ça va arriver)</td></tr></table>
<h2>📊 Ton résultat</h2><table><tr><td><b>0 à 6</b></td><td class="fr">Revois les bases des temps, pas à pas 💪</td></tr><tr><td><b>7 à 11</b></td><td class="fr">Bon niveau : il reste quelques pièges à éviter 🎯</td></tr><tr><td><b>12 à 15</b></td><td class="fr">Excellent ! Maintenant, utilise-les à l'oral 🔥</td></tr></table>'''))
D.append(dict(slug='lettre-motivation',date='2026-12-21',title="La lettre de motivation",sub="en anglais (cover letter), avec le modèle à copier",emoji='📝',
 tip="Une « cover letter » en anglais est courte : 3 à 4 paragraphes, une seule page. On va droit au but et on montre ce qu'on peut apporter à l'entreprise.",
 p1='''<h2>📄 Le modèle à copier</h2><div class="ex2" style="line-height:1.55">Dear Mr Collins,<br><br>
<b>①</b> I am writing to apply for the position of <b>Sales Assistant</b>, which I saw on your website.<br><br>
<b>②</b> I have three years of experience in customer service. In my current job, I help customers every day, I manage orders and I work closely with my team. I am organised, reliable and I enjoy learning new things.<br><br>
<b>③</b> I would love to join Brightway because your company is known for its excellent service. I am sure I can help your team to grow.<br><br>
<b>④</b> Please find my CV attached. I would be happy to meet you for an interview. Thank you for your time and consideration.<br><br>
Yours sincerely,<br>Sarah Mitchell</div>
<h2>🧩 Les 4 parties</h2><table>
<tr><td class="n">①</td><td><b>Le poste</b> : quel poste, où tu as vu l'annonce.</td></tr>
<tr><td class="n">②</td><td><b>Toi</b> : ton expérience et tes qualités (avec des exemples).</td></tr>
<tr><td class="n">③</td><td><b>Eux</b> : pourquoi cette entreprise t'intéresse.</td></tr>
<tr><td class="n">④</td><td><b>La fin</b> : CV joint, disponibilité pour un entretien, remerciements.</td></tr></table>''',
 p2='<h2>💬 10 phrases utiles</h2>'+table([("I am writing to apply for…","aï èm raï-ting tou eu-plaï for","Je vous écris pour postuler à…"),("I have … years of experience in…","aï hèv … yîrz ov ik-spî-ri-euns in","J'ai … ans d'expérience en…"),("I am responsible for…","aï èm ris-pon-si-beul for","Je suis responsable de…"),("I am good at…","aï èm goud èt","Je suis doué(e) pour…"),("I am a quick learner.","aï èm eu kwik leur-neur","J'apprends vite."),("I work well in a team.","aï weurk wèl in eu tîm","Je travaille bien en équipe."),("I am available from…","aï èm eu-véï-leu-beul from","Je suis disponible à partir de…"),("Please find my CV attached.","plîz faïnd maï si-vi eu-tètcht","Veuillez trouver mon CV en pièce jointe."),("I look forward to hearing from you.","aï louk for-weurd tou hî-ring from you","Dans l'attente de votre réponse."),("Yours sincerely,","yorz sin-sîr-li","Veuillez agréer… (formule finale)")])+
'''<h2>⚠️ Les erreurs à éviter</h2><p>❌ « Dear Sir, I am very motivated » sans exemple → ✅ montre un fait concret.<br>❌ « I have the honour to… » (trop formel, traduit du français) → ✅ « I am writing to… »<br>❌ « Dear Mr Collins … Yours faithfully » → ✅ avec un nom : <b>Yours sincerely</b> ; sans nom (Dear Sir or Madam) : <b>Yours faithfully</b>.</p>
<h2>✍️ À toi !</h2><p>Écris ta phrase ① et ta phrase ② avec ton poste rêvé et ton expérience. Garde-la : elle te servira !</p>'''))
rs=[("I want to learn English.","aï wont tou leurn in-glich","Je veux apprendre l'anglais."),("I'm going to save money.","aïm go-ing tou séïv meu-ni","Je vais économiser de l'argent."),("I'd like to travel more.","aïd laïk tou trè-veul mor","J'aimerais voyager plus."),("I hope to find a new job.","aï hop tou faïnd eu nyou djob","J'espère trouver un nouveau travail."),("I'm going to read more books.","aïm go-ing tou rîd mor bouks","Je vais lire plus de livres."),("I will try to exercise every week.","aï wil traï tou èk-seur-saïz è-vri wîk","Je vais essayer de faire du sport chaque semaine."),("I want to spend more time with my family.","aï wont tou spènd mor taïm wiz maï fè-mi-li","Je veux passer plus de temps avec ma famille."),
("I'm going to start my own business.","aïm go-ing tou stârt maï on biz-neuss","Je vais lancer ma propre entreprise."),("I'd like to eat healthier.","aïd laïk tou ît hèl-ssi-eur","J'aimerais manger plus sainement."),("I'm going to stop wasting time on my phone.","aïm go-ing tou stop wéïs-ting taïm on maï fon","Je vais arrêter de perdre du temps sur mon téléphone."),("I hope to pass my exam.","aï hop tou pâss maï ig-zèm","J'espère réussir mon examen."),("I will speak English with confidence.","aï wil spîk in-glich wiz kon-fi-deunss","Je parlerai anglais avec assurance."),("This year, I'm going to be more patient.","ziss yîr, aïm go-ing tou bi mor péï-cheunt","Cette année, je vais être plus patient."),("My goal is to get a promotion.","maï gol iz tou guèt eu pro-mo-cheun","Mon objectif est d'obtenir une promotion."),("Happy New Year! What are your resolutions?","hè-pi nyou yîr ! wot âr yor rè-zeu-lou-cheunz ?","Bonne année ! Quelles sont tes résolutions ?")]
D.append(dict(slug='resolutions-2027',date='2026-12-22',title="Mes résolutions 2027",sub="15 phrases pour parler de tes projets en anglais",emoji='🎯',
 tip="Fin d'année = résolutions ! Choisis 3 phrases qui te ressemblent, écris-les sur un papier et colle-le sur ton miroir. Et la résolution n°1 : parler anglais en 2027 !",
 p1='''<h2>🧩 5 façons de parler de tes projets</h2><table>
<tr><td><b>I want to…</b><span class="pr">🔊 aï wont tou</span></td><td class="fr">Je veux…</td><td><b>I'd like to…</b><span class="pr">🔊 aïd laïk tou</span></td><td class="fr">J'aimerais…</td></tr>
<tr><td><b>I'm going to…</b><span class="pr">🔊 aïm go-ing tou</span></td><td class="fr">Je vais… (c'est décidé)</td><td><b>I hope to…</b><span class="pr">🔊 aï hop tou</span></td><td class="fr">J'espère…</td></tr>
<tr><td><b>I will try to…</b><span class="pr">🔊 aï wil traï tou</span></td><td class="fr">Je vais essayer de…</td><td></td><td></td></tr></table>
<p class="mu">⚠️ Après ces 5 expressions, le verbe reste à la base : I want to <b>learn</b> (jamais <i>to learning</i>).</p>
<h2>🎯 Les phrases</h2>'''+table(rs[:7]),p2=table(rs[7:],start=8)+'''<h2>🎬 Mini-dialogue</h2><div class="ex2">👩 <b>Olivia:</b> Happy New Year, Jack! What are your resolutions for 2027?<br>👨 <b>Jack:</b> I'm going to save money and I'd like to travel more. And you?<br>👩 <b>Olivia:</b> I want to learn English. I hope to speak with confidence by June!<br>👨 <b>Jack:</b> Great idea! Good luck!</div>
<h2>✍️ À toi !</h2><p>Complète tes 3 résolutions : 1. I want to ______ · 2. I'm going to ______ · 3. I'd like to ______</p>'''))
# ---------- Semaine 8 : 23 au 29 décembre ----------
D.append(dict(slug='say-ou-tell',date='2026-12-23',title="Say ou tell ?",sub="la mini-leçon + l'exercice corrigé",emoji='🗣️',
 tip="Les deux veulent dire « dire »… mais ils ne s'utilisent pas pareil ! Retiens la règle d'or : on <b>tell</b> QUELQU'UN, on <b>say</b> QUELQUE CHOSE.",
 p1='''<h2>1️⃣ SAY = dire quelque chose</h2><p><b>say</b> 🔊 <span style="color:#B83A35">séï</span> – <b>said</b> 🔊 <span style="color:#B83A35">sèd</span> – <b>said</b>. On l'utilise pour <b>les mots</b> qu'on prononce.</p>
<div class="ex2">She <b>said</b> “hello”. · What did you <b>say</b>? · He <b>said</b> (that) he was tired.</div>
<p>Si tu ajoutes la personne, il faut <b>to</b> : She said <b>to me</b>… (mais c'est rare).</p>
<h2>2️⃣ TELL = dire À quelqu'un, raconter</h2><p><b>tell</b> 🔊 <span style="color:#B83A35">tèl</span> – <b>told</b> 🔊 <span style="color:#B83A35">told</span> – <b>told</b>. Il est suivi directement de <b>la personne</b>, sans <i>to</i>.</p>
<div class="ex2"><b>Tell me</b> your name. · She <b>told me</b> (that) she was tired. · Can you <b>tell us</b> the way?</div>
<h2>❌ L'erreur n°1</h2><table class="err"><tr><td><span class="bad">❌ He said me the truth.</span><span class="good">✅ He told me the truth.</span><span class="ex">Une personne juste après le verbe → tell.</span></td></tr>
<tr><td><span class="bad">❌ Tell hello to your mum.</span><span class="good">✅ Say hello to your mum.</span><span class="ex">On dit des mots (hello, sorry, thank you) → say.</span></td></tr></table>
<h2>📌 Les expressions à connaître</h2><table>
<tr><td><b>SAY</b> hello / goodbye · yes / no · sorry · thank you · something</td><td class="fr">dire bonjour, au revoir, oui, non, pardon, merci, quelque chose</td></tr>
<tr><td><b>TELL</b> the truth · a lie · a story · a joke · the time · the difference</td><td class="fr">dire la vérité, mentir, raconter une histoire, une blague, lire l'heure, faire la différence</td></tr></table>''',
 p2='''<h2>✍️ À toi de jouer : say ou tell ?</h2><table>
<tr><td class="n">1</td><td>Can you ______ me your name?</td></tr><tr><td class="n">2</td><td>She ______ “good morning” to everyone. (passé)</td></tr>
<tr><td class="n">3</td><td>Don't ______ lies!</td></tr><tr><td class="n">4</td><td>What did he ______ ?</td></tr>
<tr><td class="n">5</td><td>My grandfather ______ us a funny story yesterday.</td></tr><tr><td class="n">6</td><td>I just want to ______ thank you.</td></tr>
<tr><td class="n">7</td><td>He ______ me that he was busy. (passé)</td></tr><tr><td class="n">8</td><td>Please ______ hello to your mother.</td></tr>
<tr><td class="n">9</td><td>Can you ______ the difference between them?</td></tr><tr><td class="n">10</td><td>She ______ that the shop was closed. (passé)</td></tr></table>
<p class="mu">Réponses : 1. tell · 2. said · 3. tell · 4. say · 5. told · 6. say · 7. told · 8. say · 9. tell · 10. said</p>
<h2>🔎 Le résumé en une image</h2><table>
<tr><td>🗣️ <b>say</b> + ce qu'on dit</td><td class="fr">She said <b>“yes”</b>. · He said <b>sorry</b>.</td></tr>
<tr><td>👤 <b>tell</b> + la personne</td><td class="fr">She told <b>me</b>. · Tell <b>him</b> the news.</td></tr></table>
<h2>💬 Traduis en anglais</h2><p>1. Dis-moi la vérité. · 2. Qu'est-ce que tu as dit ? · 3. Il m'a raconté une blague.</p>
<p class="mu">Réponses : 1. Tell me the truth. · 2. What did you say? · 3. He told me a joke.</p>'''))
iv=[("Emily","Hi Ryan! Are you free on Christmas Eve?","haï raï-eunn ! âr you frî on kris-meuss îv ?","Salut Ryan ! Tu es libre le soir du réveillon de Noël ?"),
("Ryan","I think so. Why?","aï ssink so. waï ?","Je pense que oui. Pourquoi ?"),
("Emily","I'm having a small dinner party at my place. Would you like to come?","aïm hè-ving eu smôl di-neur pâr-ti èt maï pléïss. woud you laïk tou keum ?","J'organise un petit dîner chez moi. Tu aimerais venir ?"),
("Ryan","I'd love to! Thanks for inviting me. What time?","aïd leuv tou ! ssènks for in-vaï-ting mi. wot taïm ?","Avec plaisir ! Merci de m'inviter. À quelle heure ?"),
("Emily","Around seven. My address is 14 Rose Street.","eu-raound sè-veun. maï eu-drèss iz for-tîn roz strît","Vers sept heures. Mon adresse, c'est 14 Rose Street."),
("Ryan","Great. Can I bring something?","gréït. kèn aï bring seum-ssing ?","Super. Je peux apporter quelque chose ?"),
("Emily","Maybe a dessert, if you like.","méï-bi eu di-zeurt, if you laïk","Peut-être un dessert, si tu veux."),
("Ryan","No problem. Is Sophie coming too?","no pro-bleum. iz so-fi keu-ming tou ?","Pas de problème. Sophie vient aussi ?"),
("Emily","I invited her, but she can't make it. She's working that night.","aï in-vaï-tid heur, beut chi kânt méïk it. chiz weur-king zèt naït","Je l'ai invitée, mais elle ne peut pas venir. Elle travaille ce soir-là."),
("Ryan","That's a shame. Should I dress up?","zèts eu chéïm. choud aï drèss eup ?","C'est dommage. Je dois m'habiller chic ?"),
("Emily","No, it's casual. Just come as you are!","no, its kè-jou-eul. djeust keum èz you âr !","Non, c'est décontracté. Viens comme tu es !"),
("Ryan","Perfect. See you on Thursday, then!","peur-fikt. sî you on sseurz-déï, zèn !","Parfait. À jeudi, alors !")]
D.append(dict(slug='dialogue-invitation',date='2026-12-24',title="Une invitation",sub="un dialogue complet : inviter, accepter, refuser",emoji='🎉',
 tip="C'est la saison des fêtes ! Lis le dialogue à deux (Emily et Ryan), puis rejoue-le en refusant poliment l'invitation avec les phrases de la page 2.",
 p1=diat(iv[:7]),p2=diat(iv[7:])+'''<h2>📌 Inviter, accepter, refuser</h2><table>
<tr><td>📨 <b>Inviter</b></td><td><b>Would you like to come?</b><span class="pr">🔊 woud you laïk tou keum ?</span><b>Do you want to join us?</b><span class="pr">🔊 dou you wont tou djoïn euss ?</span></td></tr>
<tr><td>✅ <b>Accepter</b></td><td><b>I'd love to!</b><span class="pr">🔊 aïd leuv tou !</span><b>Count me in!</b> (je suis partant)<span class="pr">🔊 kaount mi in !</span></td></tr>
<tr><td>🙏 <b>Refuser poliment</b></td><td><b>I'd love to, but I'm busy.</b><span class="pr">🔊 aïd leuv tou, beut aïm bi-zi</span><b>Sorry, I can't make it. Maybe next time!</b><span class="pr">🔊 so-ri, aï kânt méïk it. méï-bi nèkst taïm !</span></td></tr></table>
<h2>✍️ Traduis en anglais</h2><p>1. Tu es libre samedi ? · 2. Je peux apporter quelque chose ? · 3. Désolé, je ne peux pas venir.</p><p class="mu">Réponses : 1. Are you free on Saturday? · 2. Can I bring something? · 3. Sorry, I can't make it.</p>'''))
vt=[("👕","T-shirt","tî-cheurt","T-shirt"),("👔","shirt","cheurt","chemise"),("🧥","jacket","djè-kit","veste"),("🧥","coat","kot","manteau"),("👖","jeans","djînz","jean"),("👖","trousers","traou-zeurz","pantalon"),("🩳","shorts","chorts","short"),("👗","dress","drèss","robe"),("💃","skirt","skeurt","jupe"),("👚","blouse","blaouz","chemisier"),("🧶","sweater / jumper","swè-teur / djeum-peur","pull"),("🧦","socks","soks","chaussettes"),
("👟","trainers / sneakers","tréï-neurz / snî-keurz","baskets"),("👞","shoes","chouz","chaussures"),("👠","high heels","haï hîlz","talons hauts"),("🩴","sandals","sèn-deulz","sandales"),("🥾","boots","bouts","bottes"),("🧢","cap","kèp","casquette"),("🎩","hat","hèt","chapeau"),("🧣","scarf","skârf","écharpe"),("🧤","gloves","gleuvz","gants"),("👜","handbag","hènd-bèg","sac à main"),("⌚","watch","wotch","montre"),("🕶️","sunglasses","seun-glâ-siz","lunettes de soleil"),
("👙","swimsuit","swim-sout","maillot de bain"),("🩲","underwear","eun-deur-wèr","sous-vêtements"),("🪢","belt","bèlt","ceinture"),("👔","tie","taï","cravate"),("💍","ring","ring","bague"),("🛌","pyjamas","pi-djâ-meuz","pyjama")]
D.append(dict(slug='30-mots-vetements',date='2026-12-25',title="30 mots des vêtements",sub="habits, chaussures et accessoires",emoji='👕',
 tip="Le matin, en t'habillant, nomme en anglais chaque vêtement que tu mets : « T-shirt, jeans, socks… ». En une semaine, tu les connaîtras tous !",
 p1=voct(vt[:24]),p2=voct(vt[24:])+'''<h2>🧩 Les 5 verbes à connaître</h2><table>
<tr><td><b>to wear</b><span class="pr">🔊 tou wèr</span></td><td class="fr">porter</td><td><b>to put on</b><span class="pr">🔊 tou pout on</span></td><td class="fr">mettre</td></tr>
<tr><td><b>to take off</b><span class="pr">🔊 tou téïk of</span></td><td class="fr">enlever</td><td><b>to try on</b><span class="pr">🔊 tou traï on</span></td><td class="fr">essayer</td></tr>
<tr><td><b>to get dressed</b><span class="pr">🔊 tou guèt drèst</span></td><td class="fr">s'habiller</td><td></td><td></td></tr></table>
<h2>⚠️ Le piège du pluriel</h2><p><b>jeans, trousers, shorts, pyjamas, sunglasses</b> sont toujours au pluriel : My jeans <b>are</b> blue. · <b>a pair of</b> trousers (un pantalon). Et <b>clothes</b> 🔊 <span style="color:#B83A35">klôz</span> (les vêtements) n'a pas de singulier !</p>
<h2>✍️ Complète</h2><p>1. It's cold, put on your ______ (manteau). · 2. I'm wearing new ______ (baskets). · 3. Can I try on this ______ (robe)? · 4. Take off your ______ (chaussures), please.</p>
<p class="mu">Réponses : 1. coat · 2. trainers / sneakers · 3. dress · 4. shoes</p>'''))
D.append(dict(slug='since-for-ago',date='2026-12-26',title="Since, for ou ago ?",sub="la mini-leçon pour dire « depuis » et « il y a »",emoji='⏱️',
 tip="Pose-toi une seule question : est-ce une <b>durée</b> (for), un <b>point de départ</b> (since) ou un <b>moment passé</b> (ago) ?",
 p1='''<h2>1️⃣ FOR + une durée</h2><p><b>for</b> 🔊 <span style="color:#B83A35">for</span> = depuis / pendant + <b>combien de temps</b> : for two years, for three hours, for a long time.</p>
<div class="ex2">I have lived here <b>for five years</b>. · She has worked at the bank <b>for six months</b>.</div>
<h2>2️⃣ SINCE + un point de départ</h2><p><b>since</b> 🔊 <span style="color:#B83A35">sinss</span> = depuis + <b>quand ça a commencé</b> : since 2020, since Monday, since 8 a.m., since I was a child.</p>
<div class="ex2">I have lived here <b>since 2021</b>. · He has been ill <b>since Friday</b>.</div>
<h2>3️⃣ AGO = il y a</h2><p><b>ago</b> 🔊 <span style="color:#B83A35">eu-go</span> se place <b>après</b> la durée, avec le <b>past simple</b> (action terminée).</p>
<div class="ex2">I arrived in London <b>three years ago</b>. · She called me <b>ten minutes ago</b>.</div>
<h2>⚠️ Le piège du temps</h2><table class="err"><tr><td><span class="bad">❌ I live here since 2020.</span><span class="good">✅ I have lived here since 2020.</span><span class="ex">Avec for / since (ça continue encore), on utilise le present perfect : have / has + participe.</span></td></tr>
<tr><td><span class="bad">❌ I came here since two years.</span><span class="good">✅ I came here two years ago.</span><span class="ex">« Il y a » + action terminée → ago + past simple.</span></td></tr></table>
<h2>🔎 L'astuce des 3 questions</h2><table>
<tr><td><b>How long?</b> (combien de temps ?)</td><td class="fr">→ <b>for</b> ten years</td></tr><tr><td><b>Since when?</b> (depuis quand ?)</td><td class="fr">→ <b>since</b> 2016</td></tr><tr><td><b>When?</b> (quand ? passé)</td><td class="fr">→ ten years <b>ago</b></td></tr></table>''',
 p2='''<h2>✍️ À toi de jouer : since, for ou ago ?</h2><table>
<tr><td class="n">1</td><td>I have known Tom ______ 2015.</td></tr><tr><td class="n">2</td><td>We have been married ______ ten years.</td></tr>
<tr><td class="n">3</td><td>She left five minutes ______ .</td></tr><tr><td class="n">4</td><td>He has worked here ______ January.</td></tr>
<tr><td class="n">5</td><td>I haven't seen her ______ a long time.</td></tr><tr><td class="n">6</td><td>They moved to Bristol two years ______ .</td></tr>
<tr><td class="n">7</td><td>It has rained ______ this morning.</td></tr><tr><td class="n">8</td><td>I have studied English ______ six months.</td></tr>
<tr><td class="n">9</td><td>My brother called me an hour ______ .</td></tr><tr><td class="n">10</td><td>She has been tired ______ she came back.</td></tr></table>
<p class="mu">Réponses : 1. since · 2. for · 3. ago · 4. since · 5. for · 6. ago · 7. since · 8. for · 9. ago · 10. since</p>
<h2>💬 Les questions à savoir poser</h2><table>
<tr><td><b>How long have you lived here?</b><span class="pr">🔊 haou long hèv you livd hîr ?</span></td><td class="fr">Tu habites ici depuis combien de temps ? – For ten years.</td></tr>
<tr><td><b>When did you start your job?</b><span class="pr">🔊 wèn did you stârt yor djob ?</span></td><td class="fr">Quand as-tu commencé ton travail ? – Two years ago.</td></tr></table>
<h2>✍️ À toi !</h2><p>Écris 3 phrases sur toi : 1. I have lived in my house <b>for</b> … · 2. I have studied English <b>since</b> … · 3. I started my job … <b>ago</b>.</p>'''))
idc=[("Break a leg!","brèïk eu lèg !","Bonne chance ! (avant un examen, un spectacle)","Your exam is today? Break a leg!"),("Learn by heart","leurn baï hârt","Apprendre par cœur","I learnt the poem by heart."),("Give someone a hand","guiv seum-weunn eu hènd","Donner un coup de main","Can you give me a hand with these boxes?"),("Get cold feet","guèt kold fît","Avoir peur au dernier moment","He got cold feet before the wedding."),("Pull someone's leg","poul seum-weunnz lèg","Faire marcher quelqu'un","Relax, I'm just pulling your leg!"),("I'm all ears","aïm ôl îrz","Je suis tout ouïe","Tell me everything, I'm all ears."),("See eye to eye","sî aï tou aï","Être du même avis","We don't always see eye to eye."),("Off the top of my head","of zeu top ov maï hèd","Comme ça, de tête","Off the top of my head, I'd say fifty people."),
("Butterflies in my stomach","beu-teur-flaïz in maï steu-meuk","Avoir le trac","I have butterflies in my stomach before my interview."),("My lips are sealed","maï lips âr sîld","Motus et bouche cousue","Don't worry, my lips are sealed."),("Keep your fingers crossed","kîp yor fin-gueurz krost","Croiser les doigts","I'm keeping my fingers crossed for you!"),("Get it off your chest","guèt it of yor tchèst","Vider son sac","Talk to me, get it off your chest."),("Have a sweet tooth","hèv eu swît touss","Adorer les sucreries","I have a sweet tooth: I love cake!"),("Head over heels","hèd o-veur hîlz","Fou amoureux","He's head over heels in love with her."),("Keep your chin up","kîp yor tchin eup","Garde le moral","Keep your chin up, things will get better.")]
D.append(dict(slug='idioms-corps',date='2026-12-27',title="15 idioms avec le corps",sub="les expressions imagées des natifs",emoji='✋',
 tip="Ces expressions ne se traduisent jamais mot à mot ! « Break a leg » ne veut pas dire « casse-toi une jambe »… Apprends le sens et l'exemple ensemble.",
 p1=idt(idc[:8],1),p2=idt(idc[8:],9)+'''<h2>✍️ Quelle expression ?</h2><p>1. Ton ami passe un examen demain. · 2. Tu promets de garder un secret. · 3. Tu adores le chocolat. · 4. Ton collègue porte des cartons lourds.</p>
<p class="mu">Réponses : 1. Break a leg! · 2. My lips are sealed. · 3. I have a sweet tooth. · 4. Can I give you a hand?</p>'''))
qm=[("« Tu peux me prêter ton stylo ? » Can you ___ me your pen?","borrow","lend","give back","B"),("« Je peux emprunter ta voiture ? » Can I ___ your car?","lend","borrow","rent","B"),("« J'ai perdu mes clés. » I ___ my keys.","lost","loosed","lose","A"),("« Ce pantalon est trop large. » These trousers are too ___ .","lose","loose","lost","B"),("« Ma sœur est plus âgée que moi. » My sister is older ___ me.","then","than","that","B"),("« Il fait trop chaud ! » It's ___ hot!","to","too","two","B"),("« Rappelle-moi de l'appeler. » ___ me to call him.","Remember","Remind","Memory","B"),("« Ils ont volé ma voiture. » They ___ my car.","robbed","stole","stealed","B"),
("« Je regarde la télé. » I'm ___ TV.","looking","seeing","watching","C"),("« Tu m'entends ? » Can you ___ me?","listen","hear","listened","B"),("« Apporte ton livre demain. » ___ your book tomorrow.","Bring","Take","Carry","A"),("« Leur maison est grande. » ___ house is big.","There","Their","They're","B"),("« Il m'a appris l'anglais. » He ___ me English.","learned","taught","studied","B"),("« Pendant les vacances » ___ the holidays","During","While","Since","A"),("« Je suis venu aussi. » I came ___ .","also","too","either","B")]
qma=' · '.join(f'{i+1}. {r[4]}' for i,r in enumerate(qm))
D.append(dict(slug='quiz-mots-jumeaux',date='2026-12-28',title="Quiz : les mots jumeaux",sub="borrow ou lend ? 15 paires qu'on confond",emoji='🔀',
 tip="Ces mots se ressemblent… mais ne veulent pas dire la même chose ! Réponds sans regarder la correction, puis lis les explications.",
 p1=quizt(qm[:9],1),p2=quizt(qm[9:],10)+f'''<p class="mu">Réponses : {qma}</p>
<h2>💡 Les explications express</h2><table>
<tr><td><b>lend</b> / <b>borrow</b></td><td class="fr">prêter (donner) / emprunter (recevoir)</td></tr>
<tr><td><b>lose</b> 🔊 louz / <b>loose</b> 🔊 louss</td><td class="fr">perdre / large, desserré</td></tr>
<tr><td><b>than</b> / <b>then</b></td><td class="fr">que (comparaison) / puis, alors</td></tr>
<tr><td><b>too</b> / <b>to</b> / <b>two</b></td><td class="fr">trop, aussi / à, vers / deux (même son : tou)</td></tr>
<tr><td><b>remind</b> / <b>remember</b></td><td class="fr">rappeler à quelqu'un / se souvenir</td></tr>
<tr><td><b>steal</b> / <b>rob</b></td><td class="fr">voler un objet / voler une personne, une banque</td></tr>
<tr><td><b>watch</b> / <b>look at</b> / <b>see</b></td><td class="fr">regarder (TV, match) / regarder (image) / voir</td></tr>
<tr><td><b>hear</b> / <b>listen to</b></td><td class="fr">entendre / écouter</td></tr>
<tr><td><b>bring</b> / <b>take</b></td><td class="fr">apporter (vers ici) / emporter (vers là-bas)</td></tr>
<tr><td><b>their</b> / <b>there</b> / <b>they're</b></td><td class="fr">leur / là / ils sont (même son : zèr)</td></tr>
<tr><td><b>teach</b> / <b>learn</b></td><td class="fr">enseigner / apprendre</td></tr>
<tr><td><b>during</b> / <b>while</b></td><td class="fr">pendant + nom / pendant que + phrase</td></tr></table>
<h2>📊 Ton résultat</h2><p><b>0 à 7</b> : relis les paires ci-dessus 💪 · <b>8 à 12</b> : bon niveau 🎯 · <b>13 à 15</b> : excellent 🔥</p>'''))
ab=[("ASAP · as soon as possible","éï-sèp · èz soun èz po-si-beul","dès que possible"),("BTW · by the way","baï zeu wéï","au fait"),("FYI · for your information","for yor in-for-méï-cheun","pour info"),("LOL · laughing out loud","lol · lâ-fing aout laoud","MDR (mort de rire)"),("OMG · oh my God","o-èm-dji · o maï god","oh mon Dieu"),("IDK · I don't know","aï dont no","je ne sais pas"),("TBH · to be honest","tou bi o-nist","pour être honnête"),("IMO · in my opinion","in maï o-pi-nyeunn","à mon avis"),("BRB · be right back","bi raït bèk","je reviens tout de suite"),("THX · thanks","ssènks","merci"),
("PLS · please","plîz","s'il te plaît"),("NP · no problem","no pro-bleum","pas de problème"),("TTYL · talk to you later","tôk tou you léï-teur","on se parle plus tard"),("HBD · happy birthday","hè-pi beurss-déï","joyeux anniversaire"),("B4 · 2day · 2moro","bi-for · tou-déï · tou-mo-ro","avant · aujourd'hui · demain"),("U · R · Y","you · âr · waï","tu (you) · es (are) · pourquoi (why)"),("ETA · estimated time of arrival","î-ti-éï · ès-ti-méï-tid taïm ov eu-raï-veul","heure d'arrivée prévue"),("EOD · end of day","î-o-di · ènd ov déï","d'ici la fin de la journée"),("N/A · not applicable","èn-éï · not eu-pli-keu-beul","non applicable, sans objet"),("PS · postscript","pî-èss · post-skript","post-scriptum")]
D.append(dict(slug='abreviations-anglais',date='2026-12-29',title="Les abréviations anglaises",sub="20 abréviations des SMS et des emails (ASAP, BTW…)",emoji='📱',
 tip="Les anglophones écrivent vite ! Apprends à décoder leurs messages… et à choisir les bonnes abréviations : certaines sont pour les amis, d'autres pour le travail.",
 p1='<h2>💬 Entre amis (SMS, WhatsApp)</h2>'+table(ab[:10]),p2=table(ab[10:16],start=11)+'<h2>💼 Au travail (emails)</h2>'+table(ab[16:],start=17)+'''<h2>⚠️ Attention</h2><p><b>LOL, OMG, U, R, 2day</b> : uniquement entre amis ! Dans un email professionnel, garde seulement <b>ASAP, FYI, ETA, EOD, N/A, PS</b>… et écris le reste en entier.</p>
<h2>✍️ Décode ce message</h2><div class="ex2">“Hi Jack! BTW, I'll be late 2moro. My ETA is 6 p.m. Can U call me ASAP? THX, TTYL!”</div>
<p class="mu">Réponse : Salut Jack ! Au fait, je serai en retard demain. J'arrive vers 18 h. Tu peux m'appeler dès que possible ? Merci, on se parle plus tard !</p>'''))
# ---- Semaine du 30 déc. 2026 au 5 janv. 2027 ----
mt=[("☀️","sunny","seu-ni","ensoleillé"),("☁️","cloudy","klaou-di","nuageux"),("🌧️","rainy","réï-ni","pluvieux"),("🌬️","windy","win-di","venteux"),("🌫️","foggy","fo-gui","brumeux"),("⛈️","stormy","stor-mi","orageux"),("🔥","hot","hot","chaud"),("🌡️","warm","worm","doux, tiède"),("🧥","cool","koul","frais"),("🥶","cold","kold","froid"),("💦","humid","hyou-mid","humide"),("🏜️","dry","draï","sec"),
("🌈","a rainbow","eu réïn-bo","un arc-en-ciel"),("⚡","lightning","laït-ning","les éclairs"),("🔊","thunder","sseun-deur","le tonnerre"),("☔","an umbrella","eunn eum-brè-leu","un parapluie"),("🌊","a flood","eu fleud","une inondation"),("❄️","snow","sno","la neige"),("🌦️","a shower","eu chaou-eur","une averse"),("🌅","the sky","zeu skaï","le ciel"),("🌀","a storm","eu storm","une tempête"),("📺","the forecast","zeu for-kâst","la météo (prévisions)"),("🌞","the sun","zeu seunn","le soleil"),("🌡️","a degree","eu di-grî","un degré")]
mp=[("What's the weather like today?","wots zeu wè-zeur laïk tou-déï ?","Quel temps fait-il aujourd'hui ?"),("It's very hot today!","its vè-ri hot tou-déï !","Il fait très chaud aujourd'hui !"),("It's raining cats and dogs!","its réï-ning kèts ènd dogz !","Il pleut des cordes !"),("It's 32 degrees.","its seur-ti-tou di-grîz","Il fait 32 degrés."),("Take an umbrella, it might rain.","téïk eunn eum-brè-leu, it maït réïn","Prends un parapluie, il risque de pleuvoir."),("The forecast says it will be sunny.","zeu for-kâst sèz it wil bi seu-ni","La météo annonce du soleil."),("What a lovely day!","wot eu leuv-li déï !","Quelle belle journée !")]
D.append(dict(slug='meteo-anglais',date='2026-12-30',title="La météo en anglais",sub="24 mots + les phrases pour parler du temps",emoji='🌦️',
 tip="Les anglophones parlent TOUT le temps de la météo : c'est le sujet parfait pour commencer une conversation ! Chaque matin, décris le temps en une phrase.",
 p1='<h2>🌤️ Le temps qu\'il fait (adjectifs)</h2>'+voct(mt[:12])+'<h2>🌈 Les mots de la météo</h2>'+voct(mt[12:]),
 p2='<h2>💬 7 phrases à connaître</h2>'+table(mp)+'''<h2>⚠️ Le piège</h2><table class="err"><tr><td><span class="bad">❌ It makes hot. / It does cold.</span><span class="good">✅ It's hot. / It's cold.</span><span class="ex">En anglais, on dit <b>It is</b> + adjectif (pas « il fait »). Pour la pluie : <b>It's raining</b> (en ce moment).</span></td></tr></table>
<h2>✍️ Traduis en anglais</h2><p>1. Il fait froid. · 2. Il pleut. · 3. Quel temps fait-il ? · 4. Il y a du vent.</p><p class="mu">Réponses : 1. It's cold. · 2. It's raining. · 3. What's the weather like? · 4. It's windy.</p>'''))
D.append(dict(slug='present-perfect',date='2026-12-31',title="Have you ever… ?",sub="la mini-leçon du present perfect",emoji='✨',
 tip="Le present perfect relie le <b>passé</b> au <b>présent</b>. Retiens la formule : <b>have / has + participe passé</b> (3e colonne des verbes irréguliers).",
 p1='''<h2>1️⃣ La formule</h2><div class="ex2">I / you / we / they <b>have</b> (I've) + participe · he / she / it <b>has</b> (she's) + participe</div>
<p>Verbes réguliers : participe en <b>-ed</b> (worked, visited). Irréguliers : la 3e colonne (go → <b>gone</b> / <b>been</b>, see → <b>seen</b>, eat → <b>eaten</b>).</p>
<h2>2️⃣ L'expérience : « déjà », « jamais »</h2><p>Quand ? Peu importe : ce qui compte, c'est l'expérience.</p>
<div class="ex2"><b>Have you ever been</b> to London? 🔊 <span style="color:#B83A35">hèv you è-veur bîn tou leunn-deunn ?</span><br>I<b>'ve never eaten</b> sushi. · She<b>'s visited</b> New York twice.</div>
<h2>3️⃣ Un résultat maintenant</h2><div class="ex2">I<b>'ve lost</b> my keys! (= je ne les ai pas maintenant) · He<b>'s just arrived</b>. (= il vient d'arriver)</div>
<h2>4️⃣ Les mots-indices</h2><table>
<tr><td><b>ever</b> 🔊 è-veur</td><td class="fr">déjà (dans une question)</td></tr><tr><td><b>never</b> 🔊 nè-veur</td><td class="fr">jamais</td></tr>
<tr><td><b>already</b> 🔊 ôl-rè-di</td><td class="fr">déjà</td></tr><tr><td><b>yet</b> 🔊 yèt</td><td class="fr">encore (négation) / déjà (question)</td></tr>
<tr><td><b>just</b> 🔊 djeust</td><td class="fr">venir de</td></tr></table>''',
 p2='''<h2>⚠️ Present perfect ou past simple ?</h2><table class="err">
<tr><td><span class="bad">❌ I have seen him yesterday.</span><span class="good">✅ I saw him yesterday.</span><span class="ex">Avec un moment précis du passé (yesterday, last week, in 2020, ago) → <b>past simple</b>.</span></td></tr>
<tr><td><span class="bad">❌ Did you ever go to Paris?</span><span class="good">✅ Have you ever been to Paris?</span><span class="ex">L'expérience de toute une vie, sans date → <b>present perfect</b>.</span></td></tr></table>
<h2>✍️ À toi de jouer</h2><p>Mets le verbe au present perfect :</p><table>
<tr><td class="n">1</td><td>I ______ (visit) London three times.</td></tr><tr><td class="n">2</td><td>She ______ (never / eat) Indian food.</td></tr>
<tr><td class="n">3</td><td>______ you ever ______ (see) the sea?</td></tr><tr><td class="n">4</td><td>We ______ (just / finish) our homework.</td></tr>
<tr><td class="n">5</td><td>He ______ (lose) his phone.</td></tr><tr><td class="n">6</td><td>I ______ (not / call) Emma yet.</td></tr></table>
<p class="mu">Réponses : 1. have visited · 2. has never eaten · 3. Have … seen · 4. have just finished · 5. has lost · 6. haven't called</p>
<h2>💬 Pose la question !</h2><p>Demande à un ami : <b>Have you ever…</b> flown in a plane? · met a famous person? · cooked for ten people? — Réponses : <b>Yes, I have!</b> / <b>No, I haven't.</b></p>'''))
lo=[("⚽","play football","pléï fout-bôl","jouer au foot"),("🏀","play basketball","pléï bâs-kit-bôl","jouer au basket"),("🎸","play the guitar","pléï zeu gui-târ","jouer de la guitare"),("🎹","play the piano","pléï zeu pi-è-no","jouer du piano"),("🎮","play video games","pléï vi-di-o guéïmz","jouer aux jeux vidéo"),("♟️","play chess","pléï tchèss","jouer aux échecs"),
("🥋","do karate","dou keu-râ-ti","faire du karaté"),("🧘","do yoga","dou yo-gueu","faire du yoga"),("🏋️","do exercise","dou èk-seur-saïz","faire du sport"),("🤸","do gymnastics","dou djim-nès-tiks","faire de la gym"),
("🏊","go swimming","go swi-ming","aller nager"),("🏃","go running","go reu-ning","aller courir"),("🚴","go cycling","go saï-kling","faire du vélo"),("🛍️","go shopping","go cho-ping","faire les magasins"),("💃","go dancing","go dân-sing","aller danser"),("🎣","go fishing","go fi-ching","aller à la pêche"),
("📚","read","rîd","lire"),("🎬","watch films","wotch filmz","regarder des films"),("🍳","cook","kouk","cuisiner"),("✈️","travel","trè-veul","voyager")]
D.append(dict(slug='loisirs-anglais',date='2027-01-01',title="Parler de tes loisirs",sub="20 activités + la règle play, do ou go",emoji='⚽',
 tip="Bonne année ! 🎉 Un nouvel an, c'est l'occasion de parler de ce que tu aimes. Apprends les loisirs avec leur verbe : <b>play</b>, <b>do</b> ou <b>go</b>.",
 p1='''<h2>🔑 La règle play, do ou go</h2><table>
<tr><td><b>PLAY</b> 🔊 pléï</td><td class="fr">sports avec un ballon, jeux, instruments</td></tr>
<tr><td><b>DO</b> 🔊 dou</td><td class="fr">activités individuelles, arts martiaux</td></tr>
<tr><td><b>GO</b> 🔊 go</td><td class="fr">activités en <b>-ing</b> (on « va » faire)</td></tr></table>'''+'<h2>⚽ PLAY</h2>'+voct(lo[:6])+'<h2>🥋 DO</h2>'+voct(lo[6:10])+'<h2>🏊 GO + -ing</h2>'+voct(lo[10:16]),
 p2='<h2>📚 Et sans play / do / go</h2>'+voct(lo[16:])+'''<h2>💬 Les phrases pour en parler</h2><table>
<tr><td><b>What do you do in your free time?</b><span class="pr">🔊 wot dou you dou in yor frî taïm ?</span></td><td class="fr">Que fais-tu pendant ton temps libre ?</td></tr>
<tr><td><b>I love playing football.</b><span class="pr">🔊 aï leuv pléï-ing fout-bôl</span></td><td class="fr">J'adore jouer au foot.</td></tr>
<tr><td><b>I go swimming every Saturday.</b><span class="pr">🔊 aï go swi-ming è-vri sè-teur-déï</span></td><td class="fr">Je vais nager tous les samedis.</td></tr>
<tr><td><b>I'm not really into sport.</b><span class="pr">🔊 aïm not rî-li in-tou sport</span></td><td class="fr">Je ne suis pas trop sport.</td></tr></table>
<p>⚠️ Après <b>love, like, enjoy, hate</b> → verbe en <b>-ing</b> : I enjoy <b>reading</b>.</p>
<h2>✍️ Play, do ou go ?</h2><p>1. ___ tennis · 2. ___ yoga · 3. ___ running · 4. ___ the drums · 5. ___ shopping · 6. ___ judo</p><p class="mu">Réponses : 1. play · 2. do · 3. go · 4. play · 5. go · 6. do</p>'''))
ap=[("Agent","Good morning! Are you Mr Turner?","goud mor-ning ! âr you mis-teur teur-neur ?","Bonjour ! Vous êtes M. Turner ?"),
("Mark","Yes, I'm here to see the flat on Oak Street.","yèss, aïm hîr tou sî zeu flèt onn ok strît","Oui, je viens voir l'appartement de la rue Oak."),
("Agent","Come in. This is the living room. It's bright and quiet.","keum inn. zis iz zeu li-ving roum. its braït ènd kwaï-eut","Entrez. Voici le salon. Il est lumineux et calme."),
("Mark","How many bedrooms are there?","haou mè-ni bèd-roumz âr zèr ?","Il y a combien de chambres ?"),
("Agent","There are two bedrooms and one bathroom.","zèr âr tou bèd-roumz ènd weunn bâss-roum","Il y a deux chambres et une salle de bains."),
("Mark","Is it furnished?","iz it feur-nicht ?","Il est meublé ?"),
("Agent","Yes, there's a bed, a sofa and a fridge.","yèss, zèrz eu bèd, eu so-feu ènd eu fridj","Oui, il y a un lit, un canapé et un frigo."),
("Mark","How much is the rent?","haou meutch iz zeu rènt ?","Le loyer est de combien ?"),
("Agent","It's eight hundred pounds a month, bills included.","its éït heunn-dreud paoundz eu meunss, bilz in-klou-did","800 livres par mois, charges comprises."),
("Mark","Do I need to pay a deposit?","dou aï nîd tou péï eu di-po-zit ?","Je dois payer une caution ?"),
("Agent","Yes, one month's rent. And you sign a one-year contract.","yèss, weunn meunss rènt. ènd you saïn eu weunn-yîr kon-trèkt","Oui, un mois de loyer. Et vous signez un bail d'un an."),
("Mark","Are pets allowed?","âr pèts eu-laoud ?","Les animaux sont acceptés ?"),
("Agent","Sorry, no pets. When would you like to move in?","so-ri, no pèts. wèn woud you laïk tou mouv inn ?","Désolé, pas d'animaux. Quand voulez-vous emménager ?"),
("Mark","Next month, if possible. I'll take it!","nèkst meunss, if po-si-beul. aïl téïk it !","Le mois prochain si possible. Je le prends !")]
D.append(dict(slug='dialogue-appartement',date='2027-01-02',title="Louer un appartement",sub="un dialogue complet, avec la prononciation",emoji='🔑',
 tip="Lis le dialogue à deux : une personne fait Mark, l'autre fait l'agent immobilier. Puis change les détails (3 chambres, 600 livres…) et recommence !",
 p1=diat(ap[:8]),p2=diat(ap[8:])+'''<h2>📌 Les mots à retenir</h2><table>
<tr><td><b>the rent</b> (rènt) = le loyer</td><td><b>a deposit</b> (di-po-zit) = une caution</td></tr>
<tr><td><b>furnished</b> (feur-nicht) = meublé</td><td><b>bills</b> (bilz) = les charges, factures</td></tr>
<tr><td><b>the landlord</b> (lènd-lord) = le propriétaire</td><td><b>to move in</b> (mouv inn) = emménager</td></tr></table>
<h2>✍️ Traduis en anglais</h2><p>1. Le loyer est de combien ? · 2. Il est meublé ? · 3. Je le prends !</p><p class="mu">Réponses : 1. How much is the rent? · 2. Is it furnished? · 3. I'll take it!</p>'''))
gw=[("gonna","go-neu","going to","I'm <b>gonna</b> call you. (je vais t'appeler)"),("wanna","wo-neu","want to / want a","I <b>wanna</b> go home. (je veux rentrer)"),("gotta","go-teu","have got to (= must)","I've <b>gotta</b> go! (je dois y aller)"),("kinda","kaïn-deu","kind of","It's <b>kinda</b> cold. (un peu, plutôt)"),("dunno","deu-no","I don't know","I <b>dunno</b>. (je sais pas)"),("lemme","lè-mi","let me","<b>Lemme</b> see. (laisse-moi voir)"),
("gimme","gui-mi","give me","<b>Gimme</b> a minute! (donne-moi une minute)"),("ya","yeu","you","See <b>ya</b>! (à plus !)"),("y'all","yôl","you all (US, sud)","How are <b>y'all</b>? (vous allez bien ?)"),("ain't","éïnt","am not / isn't / haven't","It <b>ain't</b> easy. (c'est pas facile)"),("whatcha","wo-tcheu","what are you / what have you","<b>Whatcha</b> doing? (tu fais quoi ?)"),("innit","i-nit","isn't it (UK)","Cold today, <b>innit</b>? (hein ?)")]
def gwt(rows,s):
    h='<table>'
    for k,(a,pr,full,ex) in enumerate(rows): h+=f'<tr><td class="n">{s+k}</td><td><b>{a}</b><span class="pr">🔊 {pr}</span></td><td><b style="font-size:10pt;color:#2F3480">= {full}</b><span class="ex">{ex}</span></td></tr>'
    return h+'</table>'
gq=[("« I'm gonna sleep » veut dire…","I want to sleep","I'm going to sleep","I must sleep","B"),("« I gotta work » veut dire…","I must work","I like work","I worked","A"),("« Wanna come? » veut dire…","Do you want to come?","Are you coming?","Did you come?","A"),("« I dunno » veut dire…","I don't know","I don't go","I do now","A"),("« Lemme help » veut dire…","Let me help","Leave me, help","Help me","A"),("« See ya! » veut dire…","See you!","See yes!","Say yes!","A")]
gqa=' · '.join(f'{i+1}. {r[4]}' for i,r in enumerate(gq))
D.append(dict(slug='gonna-wanna-gotta',date='2027-01-03',title="Gonna, wanna, gotta…",sub="12 mots de l'anglais parlé des natifs",emoji='🎧',
 tip="Dans les films, les séries et les chansons, les natifs « avalent » les mots. Apprends à les <b>reconnaître</b> à l'oral… mais garde la forme complète à l'écrit et au travail !",
 p1=gwt(gw[:7],1),p2=gwt(gw[7:],8)+'''<h2>⚠️ Attention</h2><p>Ces formes sont <b>orales et familières</b>. Dans un email, un examen ou un entretien, écris : <b>going to, want to, have to, I don't know</b>.</p>
<h2>🎯 Mini-quiz : que veut dire… ?</h2>'''+quizt(gq,1)+f'<p class="mu">Réponses : {gqa}</p>'))
rc=[("I'm afraid there's a problem with…","aïm eu-fréïd zèrz eu pro-bleum wiz…","Je crains qu'il y ait un problème avec…"),("I'd like to make a complaint.","aïd laïk tou méïk eu keum-pléïnt","J'aimerais faire une réclamation."),("This isn't what I ordered.","zis i-zeunt wot aï or-deurd","Ce n'est pas ce que j'ai commandé."),("It doesn't work.","it deu-zeunt weurk","Ça ne marche pas."),("It's broken / damaged.","its bro-keunn / dè-midjd","C'est cassé / abîmé."),("The room is too noisy.","zeu roum iz tou noï-zi","La chambre est trop bruyante."),("I've been waiting for an hour.","aïv bîn wéï-ting for eunn aou-eur","J'attends depuis une heure."),
("Could you have a look, please?","koud you hèv eu louk, plîz ?","Pourriez-vous regarder, s'il vous plaît ?"),("I'd like a refund.","aïd laïk eu rî-feund","J'aimerais être remboursé."),("Can I exchange it?","kèn aï iks-tchéïndj it ?","Puis-je l'échanger ?"),("Can I speak to the manager?","kèn aï spîk tou zeu mè-ni-djeur ?","Puis-je parler au responsable ?"),("Thank you for sorting it out.","ssènk you for sor-ting it aout","Merci d'avoir réglé le problème.")]
D.append(dict(slug='reclamation-anglais',date='2027-01-04',title="Se plaindre poliment",sub="12 phrases + le modèle d'email de réclamation",emoji='🙋',
 tip="En anglais, on se plaint <b>calmement et poliment</b> : on commence par « I'm afraid… » ou « Excuse me… », jamais par un reproche direct. C'est plus efficace !",
 p1='<h2>🗣️ Signaler le problème</h2>'+table(rc[:7])+'<h2>✅ Demander une solution</h2>'+table(rc[7:],start=8),
 p2='''<h2>📧 Le modèle d'email à copier</h2><div class="ex2" style="font-size:10pt;line-height:1.5"><b>Subject:</b> Complaint – Order no. 4521<br><br>Dear Sir or Madam,<br><br>I am writing to complain about my order no. 4521, which arrived on 3 January.<br>Unfortunately, the phone was <b>damaged</b> and the charger was missing.<br>I would be grateful if you could send me a new phone or give me a full <b>refund</b>.<br>I look forward to hearing from you.<br><br>Yours faithfully,<br>Mark Turner</div>
<h2>📌 Les mots à retenir</h2><table>
<tr><td><b>I am writing to complain about…</b></td><td class="fr">Je vous écris pour me plaindre de…</td></tr>
<tr><td><b>Unfortunately</b> 🔊 eunn-for-tcheu-neut-li</td><td class="fr">Malheureusement</td></tr>
<tr><td><b>I would be grateful if…</b> 🔊 gréït-foul</td><td class="fr">Je vous serais reconnaissant de…</td></tr></table>
<h2>⚠️ Trop direct… et la version polie</h2><table class="err"><tr><td><span class="bad">😠 Your service is bad! Give me my money!</span><span class="good">🙂 I'm not happy with the service. I'd like a refund, please.</span></td></tr></table>'''))
vp=[("I'm waiting ___ the bus.","for","to","after","A"),("Listen ___ me, please!","at","to","—","B"),("It depends ___ the weather.","of","from","on","C"),("She's looking ___ her keys.","for","at","after","A"),("Can you look ___ my dog this weekend? (garder)","for","after","on","B"),("I agree ___ you.","with","to","—","A"),("He's afraid ___ dogs.","from","of","about","B"),("Are you good ___ maths?","in","at","on","B"),
("I'm interested ___ music.","by","for","in","C"),("We arrived ___ London at noon.","to","in","at","B"),("Thank you ___ your help.","for","to","of","A"),("I'm thinking ___ you.","to","about","on","B"),("She's married ___ an engineer.","with","to","—","B"),("Don't laugh ___ me!","at","on","of","A"),("I paid ___ the tickets.","—","for","to","B")]
vpa=' · '.join(f'{i+1}. {r[4]}' for i,r in enumerate(vp))
D.append(dict(slug='quiz-verbes-prepositions',date='2027-01-05',title="Quiz : wait for, listen to…",sub="15 questions sur les verbes à préposition",emoji='🧩',
 tip="En anglais, beaucoup de verbes et d'adjectifs vont avec une préposition précise… souvent différente du français ! Réponds sans regarder, puis apprends les paires.",
 p1=quizt(vp[:9],1),p2=quizt(vp[9:],10)+f'''<p class="mu">Réponses : {vpa}</p>
<h2>💡 Les pièges des francophones</h2><table>
<tr><td><b>depend on</b> 🔊 di-pènd onn</td><td class="fr">dépendre <b>de</b> (pas « of »)</td></tr>
<tr><td><b>married to</b> 🔊 mè-rid tou</td><td class="fr">marié <b>avec</b> (pas « with »)</td></tr>
<tr><td><b>arrive in</b> (ville) / <b>at</b> (lieu)</td><td class="fr">arriver <b>à</b> (jamais « arrive to »)</td></tr>
<tr><td><b>listen to</b> · <b>wait for</b> · <b>pay for</b></td><td class="fr">écouter · attendre · payer (sans préposition en français !)</td></tr></table>
<h2>📊 Ton résultat</h2><p><b>0 à 7</b> : relis les paires 💪 · <b>8 à 12</b> : bon niveau 🎯 · <b>13 à 15</b> : excellent 🔥</p>'''))
mj=[("👩‍⚕️","a doctor","eu dok-teur","un médecin"),("👨‍🏫","a teacher","eu tî-tcheur","un enseignant"),("👩‍⚕️","a nurse","eu neurss","un(e) infirmier(e)"),("👨‍🍳","a cook / a chef","eu kouk / eu chèf","un cuisinier / un chef"),("👮","a police officer","eu po-lîss o-fi-seur","un policier"),("🧑‍⚖️","a lawyer","eu lo-yeur","un avocat"),
("👷","an engineer","eunn èn-dji-nîr","un ingénieur"),("💻","a developer","eu di-vè-leu-peur","un développeur"),("🧾","an accountant","eunn eu-kaoun-teunt","un comptable"),("🏪","a shop assistant","eu chop eu-sis-teunt","un vendeur"),("💇","a hairdresser","eu hèr-drè-seur","un coiffeur"),("🚚","a driver","eu draï-veur","un chauffeur"),
("🔧","a mechanic","eu mi-kè-nik","un mécanicien"),("⚡","an electrician","eunn i-lèk-tri-cheunn","un électricien"),("🪚","a carpenter","eu kâr-peunn-teur","un menuisier"),("💼","a manager","eu mè-ni-djeur","un responsable"),("📞","a receptionist","eu ri-sèp-cheu-nist","un(e) réceptionniste"),("🦷","a dentist","eu dèn-tist","un dentiste"),
("💊","a pharmacist","eu fâr-meu-sist","un pharmacien"),("🎨","a designer","eu di-zaï-neur","un designer, graphiste"),("📰","a journalist","eu djeur-neu-list","un journaliste"),("🌾","a farmer","eu fâr-meur","un agriculteur"),("🎓","a student","eu styou-deunt","un étudiant"),("🧑‍💼","a businessman / -woman","eu biz-niss-mèn / -wou-meunn","un homme / une femme d'affaires")]
D.append(dict(slug='metiers-anglais',date='2027-01-06',title="Les métiers en anglais",sub="24 métiers + « What do you do? »",emoji='👷',
 tip="En anglais, on met toujours <b>a</b> ou <b>an</b> devant un métier : « I'm <b>a</b> teacher », jamais « I'm teacher ». C'est l'erreur n°1 des francophones !",
 p1='<h2>👔 24 métiers à connaître</h2>'+voct(mj[:18]),
 p2=voct(mj[18:])+'''<h2>💬 Parler de ton travail</h2><table>
<tr><td><b>What do you do?</b><span class="pr">🔊 wot dou you dou ?</span></td><td class="fr">Qu'est-ce que tu fais dans la vie ?</td></tr>
<tr><td><b>I'm an accountant.</b><span class="pr">🔊 aïm eunn eu-kaoun-teunt</span></td><td class="fr">Je suis comptable.</td></tr>
<tr><td><b>I work for a bank / in a hospital.</b><span class="pr">🔊 aï weurk for eu bènk / inn eu hos-pi-teul</span></td><td class="fr">Je travaille pour une banque / dans un hôpital.</td></tr>
<tr><td><b>I'm looking for a job.</b><span class="pr">🔊 aïm lou-king for eu djob</span></td><td class="fr">Je cherche un travail.</td></tr>
<tr><td><b>I love my job because…</b><span class="pr">🔊 aï leuv maï djob bi-koz…</span></td><td class="fr">J'adore mon travail parce que…</td></tr></table>
<h2>⚠️ L'erreur à éviter</h2><table class="err"><tr><td><span class="bad">❌ I'm engineer. / What is your job? (trop direct)</span><span class="good">✅ I'm an engineer. / What do you do?</span><span class="ex"><b>an</b> devant un son voyelle : an engineer, an accountant, an electrician.</span></td></tr></table>
<h2>✍️ Traduis en anglais</h2><p>1. Je suis infirmière. · 2. Il est ingénieur. · 3. Elle travaille dans une école.</p><p class="mu">Réponses : 1. I'm a nurse. · 2. He's an engineer. · 3. She works in a school.</p>'''))
D.append(dict(slug='pluriels-irreguliers',date='2027-01-07',title="Les pluriels pièges",sub="child → children : la mini-leçon + exercice",emoji='👨‍👩‍👧',
 tip="La plupart des mots prennent un <b>-s</b> au pluriel. Mais une vingtaine de mots très courants ne suivent pas la règle : ce sont eux qu'on entend tous les jours !",
 p1='''<h2>1️⃣ La règle de base</h2><div class="ex2">a book → two book<b>s</b> · a bus → two bus<b>es</b> · a city → two cit<b>ies</b> · a knife → two kni<b>ves</b></div>
<p>On ajoute <b>-es</b> après s, sh, ch, x, o (box<b>es</b>, potato<b>es</b>) · consonne + y → <b>-ies</b> (bab<b>ies</b>) · souvent f / fe → <b>-ves</b> (lea<b>ves</b>, wi<b>ves</b>).</p>
<h2>2️⃣ Les 12 pluriels irréguliers à connaître</h2><table>
<tr><td><b>a man → men</b><span class="pr">🔊 mèn → mènn</span></td><td class="fr">homme(s)</td><td><b>a woman → women</b><span class="pr">🔊 wou-meunn → wi-minn</span></td><td class="fr">femme(s)</td></tr>
<tr><td><b>a child → children</b><span class="pr">🔊 tchaïld → tchil-dreunn</span></td><td class="fr">enfant(s)</td><td><b>a person → people</b><span class="pr">🔊 peur-seunn → pî-peul</span></td><td class="fr">personne(s)</td></tr>
<tr><td><b>a foot → feet</b><span class="pr">🔊 fout → fît</span></td><td class="fr">pied(s)</td><td><b>a tooth → teeth</b><span class="pr">🔊 touss → tîss</span></td><td class="fr">dent(s)</td></tr>
<tr><td><b>a mouse → mice</b><span class="pr">🔊 maouss → maïss</span></td><td class="fr">souris</td><td><b>a goose → geese</b><span class="pr">🔊 gouss → guîss</span></td><td class="fr">oie(s)</td></tr>
<tr><td><b>a sheep → sheep</b><span class="pr">🔊 chîp</span></td><td class="fr">mouton(s)</td><td><b>a fish → fish</b><span class="pr">🔊 fich</span></td><td class="fr">poisson(s)</td></tr>
<tr><td><b>a deer → deer</b><span class="pr">🔊 dîr</span></td><td class="fr">cerf(s)</td><td><b>an ox → oxen</b><span class="pr">🔊 oks → ok-seunn</span></td><td class="fr">bœuf(s)</td></tr></table>
<h2>3️⃣ Toujours au pluriel</h2><p><b>trousers, jeans, glasses, scissors, clothes</b> → My jeans <b>are</b> new. · Où sont mes lunettes ? → Where <b>are</b> my glasses?</p>''',
 p2='''<h2>⚠️ Les erreurs fréquentes</h2><table class="err">
<tr><td><span class="bad">❌ Many peoples came. / The peoples is nice.</span><span class="good">✅ Many people came. / The people are nice.</span><span class="ex"><b>people</b> est déjà un pluriel : on dit <b>people are</b>, jamais « peoples ».</span></td></tr>
<tr><td><span class="bad">❌ I have two childs.</span><span class="good">✅ I have two children.</span><span class="ex">Prononce bien : <b>tchil-dreunn</b>.</span></td></tr>
<tr><td><span class="bad">❌ The informations are useful.</span><span class="good">✅ The information is useful.</span><span class="ex"><b>information, advice, furniture, news</b> ne prennent jamais de -s : a piece of advice, some news.</span></td></tr></table>
<h2>✍️ À toi de jouer</h2><p>Écris le pluriel :</p><table>
<tr><td class="n">1</td><td>one woman → two ______</td><td class="n">5</td><td>one box → two ______</td></tr>
<tr><td class="n">2</td><td>one tooth → two ______</td><td class="n">6</td><td>one baby → two ______</td></tr>
<tr><td class="n">3</td><td>one sheep → two ______</td><td class="n">7</td><td>one knife → two ______</td></tr>
<tr><td class="n">4</td><td>one foot → two ______</td><td class="n">8</td><td>one person → two ______</td></tr></table>
<p class="mu">Réponses : 1. women · 2. teeth · 3. sheep · 4. feet · 5. boxes · 6. babies · 7. knives · 8. people</p>
<h2>💡 Astuce</h2><p>Retiens-les par paires qui riment : <b>foot → feet, tooth → teeth, goose → geese</b> (le « oo » devient « ee »).</p>'''))
co=[("Barber","Hi there! What can I do for you today?","haï zèr ! wot kèn aï dou for you tou-déï ?","Bonjour ! Qu'est-ce que je peux faire pour vous ?"),
("Ryan","I'd like a haircut, please.","aïd laïk eu hèr-keut, plîz","J'aimerais une coupe, s'il vous plaît."),
("Barber","Sure. How would you like it?","chour. haou woud you laïk it ?","Bien sûr. Comment la voulez-vous ?"),
("Ryan","Short on the sides and a bit longer on top.","chort onn zeu saïdz ènd eu bit lon-gueur onn top","Court sur les côtés et un peu plus long sur le dessus."),
("Barber","Number two on the sides?","neum-beur tou onn zeu saïdz ?","Sabot numéro deux sur les côtés ?"),
("Ryan","Yes, perfect. And just a trim on top.","yèss, peur-fikt. ènd djeust eu trim onn top","Oui, parfait. Et juste rafraîchir le dessus."),
("Barber","Would you like me to trim your beard too?","woud you laïk mi tou trim yor bîrd tou ?","Voulez-vous que je taille aussi votre barbe ?"),
("Ryan","Yes, please. Not too short.","yèss, plîz. not tou chort","Oui, s'il vous plaît. Pas trop court."),
("Barber","Okay. Do you want me to wash your hair?","o-kéï. dou you wont mi tou woch yor hèr ?","D'accord. Voulez-vous que je vous lave les cheveux ?"),
("Ryan","No, thanks. That's fine.","no, ssènks. zèts faïn","Non merci, ça ira."),
("Barber","All done! Have a look in the mirror.","ôl deunn ! hèv eu louk inn zeu mi-reur","C'est fini ! Regardez dans le miroir."),
("Ryan","Wow, it looks great! How much do I owe you?","waou, it louks gréït ! haou meutch dou aï o you ?","Waouh, c'est super ! Je vous dois combien ?"),
("Barber","That's twenty pounds, please.","zèts twèn-ti paoundz, plîz","Ça fait vingt livres, s'il vous plaît."),
("Ryan","Here you are. Keep the change!","hîr you âr. kîp zeu tchéïndj !","Voilà. Gardez la monnaie !")]
D.append(dict(slug='dialogue-coiffeur',date='2027-01-08',title="Chez le coiffeur",sub="un dialogue complet, avec la prononciation",emoji='💇',
 tip="Lis le dialogue à deux : une personne fait Ryan, l'autre fait le coiffeur. Puis change la coupe (very short, just a trim, braids…) et recommence !",
 p1=diat(co[:8]),p2=diat(co[8:])+'''<h2>📌 Les mots à retenir</h2><table>
<tr><td><b>a haircut</b> (hèr-keut) = une coupe</td><td><b>a trim</b> (trim) = rafraîchir, égaliser</td></tr>
<tr><td><b>a fringe</b> 🇬🇧 / <b>bangs</b> 🇺🇸 = une frange</td><td><b>a beard</b> (bîrd) = une barbe</td></tr>
<tr><td><b>braids</b> (bréïdz) = des tresses</td><td><b>to dye</b> (daï) = teindre</td></tr></table>
<h2>⚠️ Le piège</h2><table class="err"><tr><td><span class="bad">❌ I cut my hair yesterday. (= je les ai coupés moi-même)</span><span class="good">✅ I had my hair cut yesterday.</span><span class="ex">Quand quelqu'un le fait pour toi : <b>have + chose + participe</b>. « My hair », jamais « my hairs ».</span></td></tr></table>'''))
av=[("I think…","aï ssink…","Je pense que…"),("In my opinion,…","inn maï o-pi-nieunn","À mon avis,…"),("Personally, I feel…","peur-seu-neu-li, aï fîl…","Personnellement, j'ai l'impression que…"),("As far as I'm concerned,…","az fâr az aïm keunn-seurnd","En ce qui me concerne,…"),("What do you think?","wot dou you ssink ?","Qu'en penses-tu ?"),
("I agree with you.","aï eu-grî wiz you","Je suis d'accord avec toi."),("Exactly! / Absolutely!","ig-zèkt-li ! / èb-seu-lout-li !","Exactement ! / Tout à fait !"),("That's a good point.","zèts eu goud poïnt","C'est un bon argument."),
("I'm not sure about that.","aïm not chour eu-baout zèt","Je n'en suis pas sûr."),("I see what you mean, but…","aï sî wot you mîn, beut…","Je vois ce que tu veux dire, mais…"),("I'm afraid I disagree.","aïm eu-fréïd aï di-seu-grî","Je crains de ne pas être d'accord."),("It depends.","it di-pèndz","Ça dépend."),
("On the one hand… on the other hand…","onn zeu weunn hènd… onn zi eu-zeur hènd","D'un côté… de l'autre…"),("To be honest,…","tou bi o-nist","Pour être honnête,…"),("Let's agree to disagree.","lèts eu-grî tou di-seu-grî","Restons-en là, chacun son avis.")]
D.append(dict(slug='donner-son-avis',date='2027-01-09',title="Donner ton avis",sub="15 phrases pour dire ce que tu penses",emoji='💭',
 tip="En réunion, en cours ou entre amis : savoir dire <b>« je pense que… »</b> et <b>« je ne suis pas d'accord »</b> poliment, c'est ce qui te fait passer de l'écoute à la conversation.",
 p1='<h2>💭 Donner ton avis</h2>'+table(av[:5])+'<h2>👍 Être d\'accord</h2>'+table(av[5:8],start=6)+'<h2>🤔 Ne pas être d\'accord (poliment)</h2>'+table(av[8:12],start=9),
 p2='<h2>⚖️ Nuancer</h2>'+table(av[12:],start=13)+'''<h2>⚠️ Les erreurs des francophones</h2><table class="err">
<tr><td><span class="bad">❌ I am agree. / Are you agree?</span><span class="good">✅ I agree. / Do you agree?</span><span class="ex"><b>agree</b> est un verbe : pas de « am ». Négatif : <b>I don't agree</b>.</span></td></tr>
<tr><td><span class="bad">❌ According to me,…</span><span class="good">✅ In my opinion,… / I think…</span><span class="ex">« According to » s'utilise pour les autres : according to the news, according to Emma.</span></td></tr></table>
<h2>🎬 Mini-dialogue</h2><div class="ex2" style="font-size:10pt;line-height:1.55"><b>Emma:</b> I think English is easier than French. What do you think?<br><b>Jack:</b> I see what you mean, but the pronunciation is really hard!<br><b>Emma:</b> That's a good point. It depends on the person, I guess.</div>
<h2>✍️ Traduis en anglais</h2><p>1. Je suis d'accord avec toi. · 2. À mon avis, c'est une bonne idée. · 3. Ça dépend.</p><p class="mu">Réponses : 1. I agree with you. · 2. In my opinion, it's a good idea. · 3. It depends.</p>'''))
at=[("I have ___ idea!","a","an","the","B"),("She's ___ honest woman.","a","an","—","B"),("He's ___ university student.","a","an","the","A"),("I love ___ music. (en général)","the","a","—","C"),("Can you close ___ door, please?","a","the","—","B"),("I play ___ piano.","the","a","—","A"),("___ sun is very hot today.","A","The","—","B"),("I go to work by ___ bus.","the","a","—","C"),
("She's ___ engineer.","a","an","—","B"),("It's ___ European city.","a","an","the","A"),("I had ___ breakfast at 7.","a","the","—","C"),("He lives in ___ United States.","—","the","a","B"),("I'm reading ___ good book. ___ book is about London.","a / The","the / A","a / A","A"),("I'll be back in ___ hour.","a","an","the","B"),("___ life is beautiful.","The","A","—","C")]
ata=' · '.join(f'{i+1}. {r[4]}' for i,r in enumerate(at))
D.append(dict(slug='quiz-a-an-the',date='2027-01-10',title="Quiz : a, an ou the ?",sub="15 questions sur les articles",emoji='🔤',
 tip="Les articles semblent faciles… mais ils piègent même les bons élèves ! Réponds aux 15 questions sans regarder, puis lis les règles en page 2.",
 p1=quizt(at[:9],1),p2=quizt(at[9:],10)+f'''<p class="mu">Réponses : {ata}</p>
<h2>💡 Les 4 règles à retenir</h2><table>
<tr><td><b>a</b> devant un <b>son</b> consonne</td><td class="fr">a book, a <b>u</b>niversity (you-ni…), a <b>E</b>uropean city</td></tr>
<tr><td><b>an</b> devant un <b>son</b> voyelle</td><td class="fr">an idea, an engineer, an <b>h</b>onest man (h muet), an <b>h</b>our</td></tr>
<tr><td><b>the</b> = chose précise ou unique</td><td class="fr">the door (celle-ci), the sun, the piano (instrument), the USA</td></tr>
<tr><td><b>rien</b> = idée générale</td><td class="fr">I love music. Life is beautiful. by bus, at work, breakfast</td></tr></table>
<h2>📊 Ton résultat</h2><p><b>0 à 7</b> : relis les règles 💪 · <b>8 à 12</b> : bon niveau 🎯 · <b>13 à 15</b> : excellent 🔥</p>'''))
D.append(dict(slug='cv-en-anglais',date='2027-01-11',title="Ton CV en anglais",sub="le modèle + les mots clés",emoji='📄',
 tip="Un CV en anglais (<b>CV</b> 🇬🇧 / <b>résumé</b> 🇺🇸) tient sur <b>1 page</b>, commence par l'expérience la plus récente et utilise des <b>verbes d'action</b> au passé.",
 p1='''<h2>📄 Le modèle à copier</h2><div class="ex2" style="font-size:9.6pt;line-height:1.45;background:#fff;border:2px solid #2F3480">
<b style="font-size:13pt;color:#2F3480">SARAH MITCHELL</b><br>Customer Service Assistant · sarah.mitchell@email.com · +44 7700 900123 · Manchester, UK<br><br>
<b style="color:#B83A35">PROFILE</b><br>Friendly and organised customer service assistant with 3 years of experience. Good at solving problems and working in a team.<br><br>
<b style="color:#B83A35">WORK EXPERIENCE</b><br><b>Customer Service Assistant</b> – City Bank, Manchester (2024 – present)<br>• Answered 50+ customer calls a day<br>• Trained 4 new team members<br>
<b>Sales Assistant</b> – Green Market, Leeds (2022 – 2024)<br>• Managed the till and handled customer complaints<br><br>
<b style="color:#B83A35">EDUCATION</b><br>BA in Business – University of Leeds (2022)<br><br>
<b style="color:#B83A35">SKILLS</b><br>Microsoft Office · Customer care · Teamwork<br><br>
<b style="color:#B83A35">LANGUAGES</b><br>French (native) · English (fluent / B2)</div>
<h2>🧩 Les rubriques</h2><table>
<tr><td><b>Profile / Summary</b></td><td class="fr">Profil (2-3 lignes sur toi)</td><td><b>Work experience</b></td><td class="fr">Expérience professionnelle</td></tr>
<tr><td><b>Education</b></td><td class="fr">Formation, diplômes</td><td><b>Skills</b></td><td class="fr">Compétences</td></tr></table>''',
 p2='''<h2>🚀 12 verbes d'action (au passé)</h2><table>
<tr><td><b>managed</b> 🔊 mè-nidjd</td><td class="fr">ai géré</td><td><b>led</b> 🔊 lèd</td><td class="fr">ai dirigé</td></tr>
<tr><td><b>created</b> 🔊 kri-éï-tid</td><td class="fr">ai créé</td><td><b>improved</b> 🔊 im-prouvd</td><td class="fr">ai amélioré</td></tr>
<tr><td><b>trained</b> 🔊 tréïnd</td><td class="fr">ai formé</td><td><b>organised</b> 🔊 or-gueu-naïzd</td><td class="fr">ai organisé</td></tr>
<tr><td><b>increased</b> 🔊 inn-krîst</td><td class="fr">ai augmenté</td><td><b>handled</b> 🔊 hèn-deuld</td><td class="fr">ai traité, géré</td></tr>
<tr><td><b>supported</b> 🔊 seu-por-tid</td><td class="fr">ai aidé, soutenu</td><td><b>developed</b> 🔊 di-vè-leupt</td><td class="fr">ai développé</td></tr>
<tr><td><b>achieved</b> 🔊 eu-tchîvd</td><td class="fr">ai atteint</td><td><b>launched</b> 🔊 lôntcht</td><td class="fr">ai lancé</td></tr></table>
<h2>🌍 Ton niveau de langue</h2><p><b>native</b> (langue maternelle) · <b>fluent</b> (courant) · <b>intermediate</b> (intermédiaire) · <b>basic</b> (notions)</p>
<h2>⚠️ Les erreurs à éviter</h2><table class="err">
<tr><td><span class="bad">❌ « I am a person very serious and dynamic. »</span><span class="good">✅ Reliable and hard-working assistant…</span><span class="ex">Pas de « I » dans un CV en anglais, et des faits plutôt que des adjectifs.</span></td></tr>
<tr><td><span class="bad">❌ Photo, âge, situation familiale</span><span class="good">✅ Nom, contact, expérience, formation, compétences</span><span class="ex">Au Royaume-Uni et aux États-Unis, on ne met en général <b>ni photo ni date de naissance</b>.</span></td></tr></table>'''))
ia=[("Let sleeping dogs lie.","lèt slî-ping dogz laï","Ne réveille pas le chat qui dort."),("I'm as busy as a bee.","aïm az bi-zi az eu bî","Je suis très occupé."),("Don't let the cat out of the bag!","dount lèt zeu kèt aout ov zeu bèg !","Ne vends pas la mèche !"),("He's a night owl.","hîz eu naït aoul","C'est un oiseau de nuit (il se couche tard)."),("I'm an early bird.","aïm eunn eur-li beurd","Je suis du matin."),("It's the elephant in the room.","its zi è-li-feunt inn zeu roum","C'est le sujet que tout le monde évite."),("Kill two birds with one stone.","kil tou beurdz wiz weunn stoun","Faire d'une pierre deux coups."),
("I could eat a horse!","aï koud ît eu horss !","J'ai une faim de loup !"),("Hold your horses!","hould yor hor-siz !","Doucement ! Pas si vite !"),("When pigs fly!","wèn pigz flaï !","Quand les poules auront des dents !"),("She's a cold fish.","chîz eu kould fich","Elle est froide, distante."),("I've got butterflies in my stomach.","aïv got beu-teur-flaïz inn maï steu-meuk","J'ai le trac."),("He's the black sheep of the family.","hîz zeu blèk chîp ov zeu fè-mi-li","C'est le mouton noir de la famille."),("It's a dog's life.","its eu dogz laïf","C'est une vie de chien."),("Curiosity killed the cat.","kyou-ri-o-si-ti kild zeu kèt","La curiosité est un vilain défaut.")]
D.append(dict(slug='idioms-animaux',date='2027-01-12',title="15 idioms avec les animaux",sub="les expressions imagées des natifs",emoji='🐘',
 tip="Les idioms ne se traduisent <b>jamais mot à mot</b> ! Apprends-les comme un tout, avec leur équivalent français. Choisis-en 3 et place-les dans une conversation cette semaine.",
 p1='<h2>🐾 Les 15 idioms</h2>'+table(ia[:8]),
 p2=table(ia[8:],start=9)+'''<h2>🎬 Mini-dialogue</h2><div class="ex2" style="font-size:10pt;line-height:1.55"><b>Lucy:</b> Are you coming to the party tonight?<br><b>Tom:</b> No, I'm as busy as a bee. And you know I'm an early bird!<br><b>Lucy:</b> Okay. But don't let the cat out of the bag: it's a surprise for Emma!</div>
<h2>✍️ Trouve l'idiom</h2><p>1. J'ai une faim de loup ! · 2. Faire d'une pierre deux coups. · 3. Je suis du matin. · 4. Quand les poules auront des dents !</p><p class="mu">Réponses : 1. I could eat a horse! · 2. Kill two birds with one stone. · 3. I'm an early bird. · 4. When pigs fly!</p>'''))
