import json
def b(s):
    o=''
    for c in s:
        if 'A'<=c<='Z': o+=chr(0x1D5D4+ord(c)-65)
        elif 'a'<=c<='z': o+=chr(0x1D5EE+ord(c)-97)
        elif '0'<=c<='9': o+=chr(0x1D7EC+ord(c)-48)
        else: o+=c
    return o
END="\n\n💬 Commente « 𝗜𝗡𝗧É𝗥𝗘𝗦𝗦É » et je te l'envoie en privé 📩\n\n— "+b("Coach Winner")+"\n"
P=[("meteo-anglais","🌦️ "+b("« Il fait chaud » en anglais, ce n'est PAS « it makes hot » !"),"Mon PDF gratuit du jour :\n✅ 24 mots de la météo : sunny, windy, cloudy…\n✅ 7 phrases pour parler du temps (le sujet préféré des Anglais !)\n✅ L'erreur à ne plus faire\n✅ La prononciation écrite en français","#VocabulaireAnglais #ApprendreLAnglais #WinnersEnglishCenter"),
("present-perfect","✨ "+b("« Have you ever… ? » Tu sais vraiment l'utiliser ?"),"La mini-leçon du present perfect, simple et claire :\n✅ La formule : have / has + participe\n✅ Parler de tes expériences (ever, never, already, just)\n✅ Present perfect ou passé ? Le piège expliqué\n✅ Un exercice corrigé","#Grammaire #AnglaisFacile #WinnersEnglishCenter"),
("loisirs-anglais","⚽ "+b("Play football, do yoga, go swimming… pourquoi 3 verbes différents ?"),"Bonne année ! 🎉 Mon premier cadeau de 2027 :\n✅ 20 loisirs en anglais\n✅ La règle play, do ou go enfin claire\n✅ Les phrases pour parler de ton temps libre\n✅ La prononciation écrite en français","#VocabulaireAnglais #BonneAnnee #WinnersEnglishCenter"),
("dialogue-appartement","🔑 "+b("Louer un appartement en anglais : tu saurais te débrouiller ?"),"Un dialogue complet, comme dans la vraie vie :\n✅ Visiter, poser les bonnes questions\n✅ Le loyer, la caution, les charges\n✅ Les mots clés : landlord, furnished, deposit…\n✅ La prononciation écrite en français","#AnglaisFacile #ApprendreLAnglais #WinnersEnglishCenter"),
("gonna-wanna-gotta","🎧 "+b("Gonna, wanna, gotta… tu comprends les natifs dans les films ?"),"L'anglais parlé qu'on n'apprend pas à l'école :\n✅ 12 mots familiers : dunno, lemme, gimme, innit…\n✅ Leur vraie forme et un exemple pour chacun\n✅ Quand les utiliser… et quand les éviter\n✅ Un mini-quiz corrigé","#AnglaisOral #ApprendreLAnglais #WinnersEnglishCenter"),
("reclamation-anglais","🙋 "+b("Commande abîmée, chambre bruyante… sais-tu te plaindre en anglais ?"),"Se plaindre poliment… et obtenir une solution :\n✅ 12 phrases pour signaler un problème\n✅ Demander un échange ou un remboursement\n✅ Le modèle d'email de réclamation à copier\n✅ La prononciation écrite en français","#AnglaisAuTravail #ApprendreLAnglais #WinnersEnglishCenter"),
("quiz-verbes-prepositions","🧩 "+b("« Depend of » ou « depend on » ? Teste-toi !"),"Un quiz de 15 questions sur les verbes à préposition :\n✅ wait for, listen to, married to…\n✅ Les réponses + les pièges des francophones\n✅ Ton score à la fin","#QuizAnglais #AnglaisFacile #WinnersEnglishCenter")]
D=["2026-12-30","2026-12-31","2027-01-01","2027-01-02","2027-01-03","2027-01-04","2027-01-05"]
out=[dict(slug=s,date=D[i],text=h+"\n\n"+body+END+tags) for i,(s,h,body,tags) in enumerate(P)]
json.dump(out,open('posts_w9.json','w'),ensure_ascii=False,indent=1)
for o in out: assert 'Abidjan' not in o['text'] and 'FCFA' not in o['text']; print(o['date'],len(o['text']))
print(out[0]['text'])
