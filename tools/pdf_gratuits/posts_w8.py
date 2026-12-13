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
P=[("say-ou-tell","🗣️ "+b("Say ou tell ? Les deux veulent dire « dire »… mais pas pareil !"),"Mon PDF gratuit de la semaine :\n✅ La règle d'or en 2 minutes\n✅ L'erreur que tout le monde fait : « He said me »\n✅ Les expressions à connaître (tell the truth, say sorry…)\n✅ Un exercice corrigé pour t'entraîner","#ApprendreLAnglais #Grammaire #WinnersEnglishCenter"),
("dialogue-invitation","🎉 "+b("Invité à une fête en anglais ? Sais-tu répondre ?"),"C'est la saison des fêtes ! Dans ce PDF gratuit :\n✅ Un dialogue complet : inviter, accepter, refuser\n✅ « I'd love to! », « Count me in! »… les phrases des natifs\n✅ Comment refuser poliment sans gêne\n✅ La prononciation écrite en français","#AnglaisFacile #Noel #WinnersEnglishCenter"),
("30-mots-vetements","👕 "+b("Chemise, robe, baskets… tu sais les dire en anglais ?"),"Joyeux Noël ! 🎄 Mon cadeau du jour :\n✅ 30 mots des vêtements et accessoires\n✅ Les 5 verbes : wear, put on, take off…\n✅ Le piège : « my jeans ARE blue »\n✅ La prononciation écrite en français","#VocabulaireAnglais #ApprendreLAnglais #WinnersEnglishCenter"),
("since-for-ago","⏱️ "+b("« Depuis » et « il y a » : since, for ou ago ?"),"La mini-leçon qui règle le problème une fois pour toutes :\n✅ for + une durée, since + un point de départ\n✅ ago = il y a\n✅ L'erreur n°1 : « I live here since 2020 »\n✅ Un exercice corrigé","#Grammaire #AnglaisFacile #WinnersEnglishCenter"),
("idioms-corps","✋ "+b("« Break a leg! » ne veut PAS dire « casse-toi une jambe » 😅"),"15 idioms anglais avec les parties du corps :\n✅ I'm all ears, a sweet tooth, cold feet…\n✅ Le vrai sens + un exemple pour chacun\n✅ La prononciation écrite en français\n✅ Un petit exercice pour les retenir","#ExpressionsAnglaises #ApprendreLAnglais #WinnersEnglishCenter"),
("quiz-mots-jumeaux","🔀 "+b("Borrow ou lend ? Lose ou loose ? Teste-toi !"),"Un quiz de 15 questions sur les mots qu'on confond tout le temps :\n✅ Questions A, B, C\n✅ Les réponses + les explications express\n✅ Ton score à la fin","#QuizAnglais #AnglaisFacile #WinnersEnglishCenter"),
("abreviations-anglais","📱 "+b("ASAP, BTW, FYI… tu comprends tous ces messages ?"),"20 abréviations anglaises des SMS et des emails :\n✅ Entre amis : LOL, IDK, BRB…\n✅ Au travail : ASAP, FYI, ETA…\n✅ Ce qu'il ne faut JAMAIS écrire au bureau\n✅ Un message à décoder","#AnglaisAuTravail #ApprendreLAnglais #WinnersEnglishCenter")]
out=[]
for i,(s,h,body,tags) in enumerate(P):
    out.append(dict(slug=s,date=f"2026-12-{23+i}",text=h+"\n\n"+body+END+tags))
json.dump(out,open('posts_w8.json','w'),ensure_ascii=False,indent=1)
for o in out: assert 'Abidjan' not in o['text']; print(o['date'],len(o['text']))
print(out[0]['text'])
