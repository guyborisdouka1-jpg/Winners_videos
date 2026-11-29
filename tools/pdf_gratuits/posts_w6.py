import json,re
exec(open('posts.py').read().split('P={')[0])
END="""

💬 Commente « **INTÉRESSÉ** » et je te l'envoie en privé 📩

**Coach Winner**
"""
P={
"2026-12-09":("past-simple","""📜 **« I didn't went »… toi aussi tu bloques quand il faut parler au passé ?**

Raconter ton week-end, une histoire, ce que tu as fait hier : il te faut le past simple 😉

✅ La règle en 2 minutes (-ed, did, didn't)
✅ **Les 3 façons de prononcer le -ed**
✅ Un exercice avec les réponses
✅ Un petit texte à lire au passé""","#grammaire #anglais #winnersenglish"),
"2026-12-10":("emotions-anglais","""😊 **« I'm boring » ou « I'm bored » ? Attention, ce n'est pas du tout pareil !**

Dire ce que tu ressens en anglais, c'est essentiel pour vraiment communiquer 💬

✅ 24 mots pour parler de tes émotions
✅ **La prononciation écrite en français**
✅ Le grand piège -ed / -ing expliqué
✅ Un petit exercice corrigé""","#vocabulaire #anglais #winnersenglish"),
"2026-12-11":("dialogue-banque","""🏦 **Ouvrir un compte, faire un virement… tu saurais le dire en anglais ?**

À la banque, chaque mot compte. Voici le dialogue complet pour être à l'aise 💳

✅ Un dialogue complet à la banque
✅ La traduction de chaque phrase
✅ **La prononciation écrite en français**
✅ Les mots clés : retrait, solde, frais…""","#anglais #dialogue #winnersenglish"),
"2026-12-12":("nombres-anglais","""💯 **Thirteen ou thirty ? Même les bons élèves se trompent !**

Prix, numéros de téléphone, années… les nombres sont partout en anglais 🔢

✅ **Le piège 13 / 30 et la bonne prononciation**
✅ Hundred, thousand, million
✅ Dire un numéro de téléphone et un prix
✅ Un petit exercice corrigé""","#anglais #prononciation #winnersenglish"),
"2026-12-13":("noel-en-anglais","""🎄 **Cette année, souhaite « Merry Christmas » comme un vrai anglophone !**

Noël approche : apprends les mots de la fête et envoie tes vœux en anglais 🎁

✅ 22 mots de Noël
✅ **La prononciation écrite en français**
✅ Les vœux de Noël et du Nouvel An
✅ Un modèle de carte à copier""","#noel #anglais #winnersenglish"),
"2026-12-14":("remplacer-very","""🚀 **« Very good », « very big »… et si tu parlais comme un natif ?**

Un seul mot fort à la place de « very + adjectif », et ton anglais monte d'un niveau 💪

✅ 16 mots plus forts : huge, starving, delighted…
✅ **La prononciation écrite en français**
✅ La règle d'or à ne pas oublier
✅ Un exercice avec les réponses""","#vocabulaire #anglais #winnersenglish"),
"2026-12-15":("reunion-en-anglais","""👥 **Une réunion en anglais demain ? Pas de panique !**

Donner ton avis, poser une question, conclure : quelques phrases suffisent 💼

✅ 16 phrases pour participer à une réunion
✅ **La prononciation écrite en français**
✅ Les mots clés : agenda, minutes…
✅ Un mini-dialogue de réunion""","#anglais #travail #winnersenglish"),
}
out={d:{"slug":s,"text":B(t+END+h)} for d,(s,t,h) in P.items()}
json.dump(out,open('posts_w6.json','w'),ensure_ascii=False,indent=1)
