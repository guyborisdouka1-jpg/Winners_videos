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
P=[("metiers-anglais","👷 "+b("« I'm teacher » ? Non ! Il manque un petit mot…"),"Mon PDF gratuit du jour :\n✅ 24 métiers en anglais : nurse, engineer, lawyer…\n✅ Répondre à « What do you do? »\n✅ L'erreur n°1 des francophones\n✅ La prononciation écrite en français","#VocabulaireAnglais #ApprendreLAnglais #WinnersEnglishCenter"),
("pluriels-irreguliers","👨‍👩‍👧 "+b("« Two childs » ? « Many peoples » ? Attention aux pièges !"),"La mini-leçon des pluriels irréguliers :\n✅ man → men, tooth → teeth, child → children…\n✅ Les mots qui ne prennent jamais de -s\n✅ Les erreurs les plus fréquentes\n✅ Un exercice corrigé","#Grammaire #AnglaisFacile #WinnersEnglishCenter"),
("dialogue-coiffeur","💇 "+b("Chez le coiffeur à Londres : tu saurais expliquer ta coupe ?"),"Un dialogue complet, comme dans la vraie vie :\n✅ Court sur les côtés, la barbe, le shampoing…\n✅ Les mots clés : haircut, trim, fringe, braids\n✅ Le piège « I had my hair cut »\n✅ La prononciation écrite en français","#AnglaisFacile #ApprendreLAnglais #WinnersEnglishCenter"),
("donner-son-avis","💭 "+b("« I am agree » ? C'est faux ! Voici comment donner ton avis"),"15 phrases pour dire ce que tu penses :\n✅ In my opinion, I think, personally…\n✅ Être d'accord… ou pas, mais poliment\n✅ Les 2 erreurs des francophones\n✅ La prononciation écrite en français","#AnglaisOral #ApprendreLAnglais #WinnersEnglishCenter"),
("quiz-a-an-the","🔤 "+b("« A university » ou « an university » ? Teste-toi !"),"Un quiz de 15 questions sur les articles :\n✅ a, an, the… ou rien du tout ?\n✅ Les réponses + les 4 règles à retenir\n✅ Ton score à la fin","#QuizAnglais #AnglaisFacile #WinnersEnglishCenter"),
("cv-en-anglais","📄 "+b("Ton CV en anglais : le modèle prêt à copier"),"Pour postuler à l'international :\n✅ Un CV modèle complet en anglais\n✅ Les rubriques : profile, skills, education…\n✅ 12 verbes d'action qui font la différence\n✅ Les erreurs à éviter","#AnglaisAuTravail #Emploi #WinnersEnglishCenter"),
("idioms-animaux","🐘 "+b("« I could eat a horse! » Tu manges vraiment un cheval ?"),"15 expressions anglaises avec des animaux :\n✅ When pigs fly, a night owl, the black sheep…\n✅ Leur équivalent en français\n✅ Un mini-dialogue pour les utiliser\n✅ La prononciation écrite en français","#ExpressionsAnglaises #ApprendreLAnglais #WinnersEnglishCenter")]
D=["2027-01-06","2027-01-07","2027-01-08","2027-01-09","2027-01-10","2027-01-11","2027-01-12"]
out=[dict(slug=s,date=D[i],text=h+"\n\n"+body+END+tags) for i,(s,h,body,tags) in enumerate(P)]
json.dump(out,open('posts_w10.json','w'),ensure_ascii=False,indent=1)
for o in out: assert 'Abidjan' not in o['text'] and 'FCFA' not in o['text']; print(o['date'],len(o['text']))
