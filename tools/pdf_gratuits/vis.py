import json,asyncio,os
from playwright.async_api import async_playwright
B={
'25-phrases-quotidien':("25 phrases d'anglais","pour parler au quotidien",["🗣️ Saluer, se présenter","💼 Au travail","✈️ En voyage","🔊 Prononciation en français"]),
'10-erreurs-francophones':("Les 10 erreurs","que font tous les francophones",["❌ « I have 25 years »","❌ « I am agree »","✅ Les bonnes phrases","💡 Expliqué simplement"]),
'40-mots-bureau':("40 mots d'anglais","indispensables au bureau",["📧 Email, meeting…","🧾 Facture, client…","🎯 Objectif, équipe…","🔊 Prononciation en français"]),
'present-simple-continuous':("I eat ou I'm eating ?","la mini-leçon pour ne plus confondre",["📘 La règle en 2 minutes","🔎 Exemples simples","✍️ Exercice + réponses","🎯 Fini les erreurs"]),
'dialogue-restaurant':("Au restaurant","un dialogue complet en anglais",["🍽️ Commander un plat","🥤 Demander à boire","🧾 Demander l'addition","🔊 Prononciation en français"]),
'30-verbes-irreguliers':("30 verbes irréguliers","les plus utilisés en anglais",["🔁 go – went – gone","📋 Tableau clair","🇫🇷 Traduction","✍️ Petit exercice"]),
'15-expressions-natifs':("15 expressions anglaises","que les natifs adorent",["🍰 « A piece of cake »","🧊 « Break the ice »","🌙 « Once in a blue moon »","🔊 Prononciation en français"]),
"quiz-20-questions":("Quiz : quel est ton niveau ?","20 questions pour te tester",["🎯 20 questions A, B, C","✅ Les réponses","📊 Ton niveau à la fin","💪 Débutant à avancé"]),
'15-faux-amis':("15 faux amis","les mots anglais qui te piègent",["⚠️ « Actually » ≠ actuellement","📚 « Library » ≠ librairie","✅ Le vrai sens","🔊 Prononciation en français"]),
'in-on-at':("IN, ON ou AT ?","la mini-leçon des prépositions",["⏰ Pour le temps","📍 Pour le lieu","🔺 L'astuce de la pyramide","✍️ Exercice + réponses"]),
'dialogue-aeroport':("À l'aéroport","un dialogue complet en anglais",["✈️ L'enregistrement","🧳 Les bagages","🎫 La carte d'embarquement","🔊 Prononciation en français"]),
'email-professionnel':("Écrire un email pro","en anglais, avec le modèle",["📧 Le modèle à copier","🧩 Les 3 parties","💬 9 phrases utiles","✍️ À toi d'écrire"]),
'20-phrasal-verbs':("20 phrasal verbs","indispensables au quotidien",["🔗 get up, give up…","💬 Un exemple pour chacun","🇫🇷 Traduction","🔊 Prononciation en français"]),
'telephone-anglais':("Au téléphone","16 phrases pour appeler en anglais",["📞 Se présenter","⏳ « Hold on, please »","📝 Prendre un message","🔊 Prononciation en français"]),
"dire-l-heure":("Quelle heure est-il ?","dire l'heure en anglais",["⏰ What time is it?","🕞 Past et to expliqués","☀️ a.m. ou p.m. ?","✍️ Exercice + réponses"]),
"dialogue-magasin":("Dans un magasin","un dialogue complet en anglais",["🛍️ Demander un article","👕 La taille, la cabine","💳 Payer par carte","🔊 Prononciation en français"]),
"12-mots-mal-prononces":("12 mots anglais","que tout le monde prononce mal",["🔇 Les lettres muettes","❌ Wednesday, island…","✅ La bonne prononciation","💡 Expliqué simplement"]),
"will-going-to":("Will ou going to ?","la mini-leçon du futur",["🔮 La règle en 2 minutes","🔎 Exemples simples","✍️ Exercice + réponses","🎯 Fini les erreurs"]),
"30-adjectifs-personne":("30 adjectifs","pour décrire une personne",["😊 Caractère : kind, shy…","📏 Physique : tall, slim…","✍️ Décris ton ami","🔊 Prononciation en français"]),
"entretien-embauche":("L'entretien d'embauche","en anglais, avec les réponses",["🤝 9 questions classiques","💬 Les réponses modèles","⭐ 3 conseils le jour J","🔊 Prononciation en français"]),
"make-ou-do":("Make ou Do ?","la règle + 20 expressions",["🛠️ Make = créer","✅ Do = faire une tâche","❌ « I did a mistake »","✍️ Exercice + réponses"]),
"dialogue-medecin":("Chez le médecin","un dialogue complet en anglais",["🩺 Expliquer où tu as mal","🤒 Fièvre, toux, rhume…","💊 Comprendre l'ordonnance","🔊 Prononciation en français"]),
"30-mots-cuisine":("30 mots de la cuisine","ustensiles, aliments, verbes",["🔪 knife, fork, spoon…","🍅 Les aliments du quotidien","🍳 Une mini-recette","🔊 Prononciation en français"]),
"much-many":("Much ou many ?","la mini-leçon pour dire « beaucoup »",["🔢 Ce qu'on compte ou pas","💰 How much / How many","⚠️ Les pièges : money, advice","✍️ Exercice + réponses"]),
"demander-son-chemin":("Demander son chemin","15 phrases pour ne pas te perdre",["❓ « How can I get to… ? »","➡️ Gauche, droite, tout droit","💬 Un mini-dialogue","🔊 Prononciation en français"]),
"mots-interrogatifs":("What, Where, When… ?","les mots pour poser tes questions",["❓ Les 9 mots à connaître","📌 How old, how long…","❌ « Where you live? »","✍️ Exercice + réponses"]),
"dire-la-date":("Dire la date","jours, mois et ordinaux",["📅 Jours et mois","🥇 1st, 2nd, 3rd…","🗣️ « The first of December »","🔊 Prononciation en français"]),
"etre-poli-anglais":("Être poli en anglais","12 phrases et leur version polie",["😬 « Give me water »","✅ « Could I have… ? »","💡 Sorry ou Excuse me ?","🔊 Prononciation en français"]),
"some-any":("Some ou any ?","la mini-leçon de « du, des »",["🧺 La règle en 2 minutes","❓ Questions et négations","☕ « Would you like some… ? »","✍️ Exercice + réponses"]),
"dialogue-hotel":("À l'hôtel","un dialogue complet en anglais",["🏨 Arriver à la réception","🔑 La clé, le Wi-Fi…","🍳 Petit-déjeuner compris ?","🔊 Prononciation en français"]),
"small-talk":("Le small talk","14 phrases pour lancer la discussion",["☕ Briser la glace","👂 Réagir : « Me too! »","👋 Terminer poliment","🔊 Prononciation en français"]),
"30-mots-maison":("30 mots de la maison","pièces, meubles, tâches",["🛋️ Les pièces et les meubles","🧹 Les tâches ménagères","🏠 Décris ta maison","🔊 Prononciation en français"]),
"quiz-pieges":("Quiz : 15 pièges","évites-tu ces erreurs ?",["🧠 15 questions A, B, C","❌ Les erreurs des francophones","📊 Ton score à la fin","💡 Les 3 règles à retenir"]),
"routine-20-verbes":("Ma journée en anglais","20 verbes de la routine",["⏰ wake up, get up…","🚌 Aller au travail","🗣️ First, then, finally","🔊 Prononciation en français"]),
"messages-courts-pro":("9 messages pros","les modèles à copier",["⏳ « I'm running late »","❌ Annuler, reporter","📩 Relancer, remercier","🔊 Prononciation en français"]),
"past-simple":("Parler au passé","la mini-leçon du past simple",["📜 worked, played, wanted…","🔊 Les 3 sons du -ed","❓ Did / didn't expliqués","✍️ Exercice + réponses"]),
"emotions-anglais":("Dire ce que tu ressens","24 mots pour tes émotions",["😊 happy, proud, worried…","⚠️ bored ou boring ?","🗣️ « How are you feeling? »","🔊 Prononciation en français"]),
"dialogue-banque":("À la banque","un dialogue complet en anglais",["🏦 Ouvrir un compte","💳 La carte, le code PIN","💸 Virement, retrait, frais","🔊 Prononciation en français"]),
"nombres-anglais":("Les nombres en anglais","13 ou 30 ? prix, téléphone…",["⚠️ thirteen ou thirty ?","💯 hundred, thousand…","📞 Dire un numéro","💷 Les prix et les années"]),
"noel-en-anglais":("Noël en anglais","22 mots + les vœux",["🎄 Le vocabulaire de Noël","🎉 Merry Christmas!","💌 Le modèle de carte","🔊 Prononciation en français"]),
"remplacer-very":("Arrête de dire « very »","16 mots plus forts",["🚀 very big → huge","😋 very tasty → delicious","⚠️ La règle d'or","✍️ Exercice + réponses"]),
"reunion-en-anglais":("La réunion en anglais","16 phrases sans stress",["🚀 Ouvrir la réunion","💬 Donner ton avis","❓ Demander, clarifier","🔊 Prononciation en français"]),
"comparatifs":("Plus grand, le plus grand","comparatifs et superlatifs",["📏 tall → taller → the tallest","💎 more / the most","⭐ good → better → the best","✍️ Exercice + réponses"]),
"famille-anglais":("La famille en anglais","24 mots + les phrases",["👨‍👩‍👧 mother, uncle, niece…","⚠️ parents ≠ relatives","💬 Le modèle pour te présenter","🔊 Prononciation en français"]),
"dialogue-taxi":("Dans un taxi","un dialogue complet en anglais",["🚕 Donner l'adresse","⏱️ Combien de temps ?","💷 Payer la course","🔊 Prononciation en français"]),
"anglais-uk-us":("Anglais UK ou US ?","20 mots qui changent",["🇬🇧 flat · 🇺🇸 apartment","🍟 Le piège des « chips »","✏️ colour ou color ?","🔊 Prononciation en français"]),
"quiz-temps":("Quiz : présent, passé ou futur ?","15 questions sur les temps",["🎯 15 questions A, B, C","✅ Les réponses","💡 Les explications express","📊 Ton résultat à la fin"]),
"lettre-motivation":("La lettre de motivation","en anglais, avec le modèle",["📄 Le modèle à copier","🧩 Les 4 parties","💬 10 phrases utiles","⚠️ Les erreurs à éviter"]),
"resolutions-2027":("Mes résolutions 2027","15 phrases pour tes projets",["🎯 I'm going to…","💭 I'd like to… / I hope to…","🎬 Un mini-dialogue","🔊 Prononciation en français"]),
"say-ou-tell":("Say ou tell ?","la mini-leçon + exercice",["🗣️ say + ce qu'on dit","👤 tell + la personne","❌ « He said me »","✍️ Exercice + réponses"]),
"dialogue-invitation":("Une invitation","un dialogue complet en anglais",["🎉 Inviter un ami","✅ Accepter : « I'd love to! »","🙏 Refuser poliment","🔊 Prononciation en français"]),
"30-mots-vetements":("30 mots des vêtements","habits, chaussures, accessoires",["👕 shirt, dress, jacket…","👟 trainers, boots, socks…","⚠️ Le piège : my jeans are…","🔊 Prononciation en français"]),
"since-for-ago":("Since, for ou ago ?","dire « depuis » et « il y a »",["⏱️ for + une durée","📅 since + un point de départ","⏪ ago = il y a","✍️ Exercice + réponses"]),
"idioms-corps":("15 idioms avec le corps","les expressions des natifs",["🦵 « Break a leg! »","👂 « I'm all ears »","🍬 « A sweet tooth »","🔊 Prononciation en français"]),
"quiz-mots-jumeaux":("Quiz : les mots jumeaux","15 paires qu'on confond",["🔀 borrow ou lend ?","🔑 lose ou loose ?","💡 Les explications","📊 Ton score à la fin"]),
"abreviations-anglais":("Les abréviations anglaises","20 abréviations SMS et emails",["📱 BTW, LOL, IDK…","💼 ASAP, FYI, ETA…","⚠️ Amis ou travail ?","✍️ Décode le message"]),
"meteo-anglais":("La météo en anglais","24 mots + les phrases",["☀️ sunny, cloudy, windy…","☔ « It's raining cats and dogs! »","❌ « It makes hot »","🔊 Prononciation en français"]),
"present-perfect":("Have you ever… ?","la mini-leçon du present perfect",["✨ have / has + participe","🌍 Parler de tes expériences","⚠️ Present perfect ou passé ?","✍️ Exercice + réponses"]),
"loisirs-anglais":("Parler de tes loisirs","20 activités + play, do, go",["⚽ play football","🧘 do yoga","🏊 go swimming","🔊 Prononciation en français"]),
"dialogue-appartement":("Louer un appartement","un dialogue complet en anglais",["🔑 Visiter le logement","💷 Le loyer, la caution","🛋️ Meublé ou pas ?","🔊 Prononciation en français"]),
"gonna-wanna-gotta":("Gonna, wanna, gotta…","l'anglais parlé des natifs",["🎧 12 mots des films et séries","💬 dunno, lemme, gimme…","⚠️ Oral ou écrit ?","🎯 Mini-quiz + réponses"]),
"reclamation-anglais":("Se plaindre poliment","12 phrases + l'email type",["🙋 « I'm afraid there's a problem »","💸 Demander un remboursement","📧 L'email de réclamation","🔊 Prononciation en français"]),
"quiz-verbes-prepositions":("Quiz : wait for, listen to…","15 verbes à préposition",["🧩 15 questions A, B, C","❌ « depend of », « married with »","💡 Les pièges expliqués","📊 Ton score à la fin"]),
"metiers-anglais":("Les métiers en anglais","24 métiers + les phrases",["👷 doctor, engineer, nurse…","💬 « What do you do? »","❌ « I'm teacher »","🔊 Prononciation en français"]),
"pluriels-irreguliers":("Les pluriels pièges","child → children",["👨‍👩‍👧 men, women, people…","🦷 tooth → teeth","❌ « informations »","✍️ Exercice + réponses"]),
"dialogue-coiffeur":("Chez le coiffeur","un dialogue complet en anglais",["💇 Expliquer la coupe","✂️ Court, dégradé, barbe…","💷 Payer et remercier","🔊 Prononciation en français"]),
"donner-son-avis":("Donner ton avis","15 phrases pour dire ce que tu penses",["💭 « In my opinion… »","👍 Être d'accord","🤔 Ne pas être d'accord poliment","❌ « I am agree »"]),
"quiz-a-an-the":("Quiz : a, an ou the ?","15 questions sur les articles",["🔤 15 questions A, B, C","🤔 a university ou an university ?","💡 Les 4 règles","📊 Ton score à la fin"]),
"cv-en-anglais":("Ton CV en anglais","le modèle + les mots clés",["📄 Le modèle à copier","🧩 Les rubriques","🚀 12 verbes d'action","⚠️ Les erreurs à éviter"]),
"idioms-animaux":("15 idioms avec les animaux","les expressions des natifs",["🐘 « The elephant in the room »","🐴 « I could eat a horse! »","🐷 « When pigs fly! »","🔊 Prononciation en français"]),
}
import sys
NEW=sys.argv[1:] or list(B)
T=open('visuel_template.html').read()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1080,'height':1350})
        for s,(t1,t2,li) in [(k,v) for k,v in B.items() if k in NEW]:
            h=T
            import re
            h=re.sub(r'<h1>.*?</h1>',f'<h1>{t1}<br><em>{t2}</em></h1>',h,flags=re.S)
            h=re.sub(r'<div class="cv">.*?</div><div class="pages">',f'<div class="cv" style="padding:0"><img src="cov-{s}.jpg" style="width:100%;height:100%;object-fit:cover;object-position:top;border-radius:0"></div><div class="pages">',h,flags=re.S)
            h=re.sub(r'<ul>.*?</ul>','<ul>'+''.join(f'<li>{x}</li>' for x in li)+'</ul>',h,flags=re.S)
            h=h.replace('src="logo.png"','src="logo.png"')
            if len(t1)>20: h=h.replace('h1{font-size:76px','h1{font-size:66px')
            open(f'v-{s}.html','w').write(h)
            await pg.goto('file://'+os.path.abspath(f'v-{s}.html')); await pg.wait_for_timeout(900)
            await pg.screenshot(path=f'visuel-{s}.jpg',type='jpeg',quality=90)
        await b.close()
asyncio.run(main())
