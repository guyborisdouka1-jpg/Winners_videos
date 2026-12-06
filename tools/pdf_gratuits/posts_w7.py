import json,re
exec(open('posts.py').read().split('P={')[0])
END="""

💬 Commente « **INTÉRESSÉ** » et je te l'envoie en privé 📩

**Coach Winner**
"""
P={
"2026-12-16":("comparatifs","""📏 **« She is more tall than me »… aïe ! Tu sais comparer en anglais ?**

Plus grand, moins cher, le meilleur : la règle est beaucoup plus simple que tu ne crois 😉

✅ -er / -est ou more / the most ?
✅ **Les irréguliers : good, better, the best**
✅ Les 4 erreurs à éviter
✅ Un exercice avec les réponses""","#grammaire #anglais #winnersenglish"),
"2026-12-17":("famille-anglais","""👨‍👩‍👧 **Les fêtes arrivent : sais-tu présenter ta famille en anglais ?**

Oncle, belle-mère, neveu, frères et sœurs… voici tout le vocabulaire en une fiche 🎄

✅ 24 mots de la famille
✅ **La prononciation écrite en français**
✅ Le piège « parents » ≠ « relatives »
✅ Un modèle pour te présenter""","#vocabulaire #anglais #winnersenglish"),
"2026-12-18":("dialogue-taxi","""🚕 **Tu montes dans un taxi à Londres… tu sais quoi dire ?**

Donner l'adresse, demander le prix, payer : un dialogue complet pour ne jamais bloquer 😎

✅ Le dialogue complet, phrase par phrase
✅ **La prononciation écrite en français**
✅ Les mots à retenir (fare, receipt…)
✅ Un petit exercice corrigé""","#voyage #anglais #winnersenglish"),
"2026-12-19":("anglais-uk-us","""🇬🇧🇺🇸 **Flat ou apartment ? Chips ou fries ? Anglais britannique ou américain ?**

Les deux sont corrects… mais certains mots changent complètement 😅

✅ 20 mots UK / US côte à côte
✅ **Le piège des « chips » expliqué**
✅ colour ou color : l'orthographe
✅ La prononciation écrite en français""","#vocabulaire #anglais #winnersenglish"),
"2026-12-20":("quiz-temps","""⏳ **Présent, passé ou futur : fais le test, 15 questions !**

Tu crois maîtriser les temps en anglais ? Vérifie-le en 5 minutes 🎯

✅ 15 questions A, B, C
✅ **Toutes les réponses**
✅ Les explications express
✅ Ton résultat à la fin""","#quiz #anglais #winnersenglish"),
"2026-12-21":("lettre-motivation","""📝 **Une candidature en anglais ? Voici le modèle de lettre de motivation à copier !**

Une « cover letter » courte, claire et professionnelle, prête à adapter 💼

✅ Le modèle complet à copier
✅ **Les 4 parties expliquées**
✅ 10 phrases utiles avec la prononciation
✅ Les erreurs à éviter""","#emploi #anglais #winnersenglish"),
"2026-12-22":("resolutions-2027","""🎯 **Tes résolutions 2027… et si tu les disais en anglais ?**

I'm going to, I'd like to, I hope to : parle de tes projets comme un natif 🚀

✅ 15 phrases pour tes résolutions
✅ **La prononciation écrite en français**
✅ Les 5 façons de parler de tes projets
✅ Un mini-dialogue de Nouvel An""","#motivation #anglais #winnersenglish"),
}
out={d:{"slug":s,"text":B(t+END+h)} for d,(s,t,h) in P.items()}
json.dump(out,open('posts_w7.json','w'),ensure_ascii=False,indent=1)
